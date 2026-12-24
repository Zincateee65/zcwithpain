/* ==========================================================================
   Zincate Study Suite — Unified HNUE Vector A4 PDF / Print Export Engine
   - Classic Script (Zero bundler / Zero ES modules / Zero fetch / Offline-safe)
   - Exposed via window.ZincateExamPdfExport
   - Supports ALL subjects in window.QUIZ_SUBJECTS:
       * objective  (COMM004, COMM005 + TF, POLI202 + passage clusters, POLI204)
       * essay      (MATH352A + SVG figures + HTML theory/dialogue solutions)
       * math-proof (MATH211A + vector KaTeX + clean exam sheet)
   - Dedicated hidden <iframe> + native browser vector print (no html2canvas,
     no jsPDF, no window.open, no main-DOM @media print bleed)
   - Layout strictly uses display: block and <table> (zero flex/grid)
   - Exact HNUE typography: 12pt Times New Roman, line-height 1.35, pure black
   ========================================================================== */

(() => {
  'use strict';

  const LETTERS = ['A', 'B', 'C', 'D'];
  const TF_KEYS = ['a', 'b', 'c', 'd'];
  const PRINT_FRAME_ID = 'zincate-print-frame';
  const PRINT_MODAL_ID = 'examPdfModal';

  let modalBound = false;
  let activeContext = null;
  let shuffledCandidate = null;
  let activeSourceMode = 'current';
  let activeContentMode = 'exam-only';
  let activeCleanup = null;
  let activeSavedTitle = null;

  /* -------------------- TEXT, SCORE & MATH HELPERS -------------------- */
  function escapeHtml(str) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.dom && window.Zincate.Utils.dom.escapeHtml;
    if (fn) return fn(str);
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function stripMarkupForLength(str) {
    if (!str) return '';
    return String(str)
      .replace(/\$\$|\$|\\\(|\\\)|\\\[|\\\]/g, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/`/g, '')
      .trim();
  }

  function formatScore(num) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.formatScore;
    if (fn) return fn(num);
    const n = Number(num);
    if (!Number.isFinite(n)) return '0,00';
    return n.toFixed(2).replace('.', ',');
  }

  function sanitizeMathEscapes(text) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.sanitizeMathEscapes;
    if (fn) return fn(text);
    if (!text) return '';
    return String(text)
      .replace(/\t(?=ext\{)/g, '\\t').replace(/\t(?=imes\b)/g, '\\t')
      .replace(/\t(?=riangle\b)/g, '\\t').replace(/\t(?=an\b)/g, '\\t')
      .replace(/\t(?=heta\b)/g, '\\t').replace(/\f(?=rac\{)/g, '\\f');
  }

  function generateExamCode(excludeCode) {
    const excl = excludeCode ? String(excludeCode) : null;
    for (let attempt = 0; attempt < 24; attempt++) {
      const code = String(101 + Math.floor(Math.random() * 899));
      if (code !== excl) return code;
    }
    return String(101 + Math.floor(Math.random() * 899));
  }

  function resolveAssetUrl(src) {
    if (!src) return '';
    const trimmed = String(src).trim();
    if (/^(https?:|data:|file:|blob:)/i.test(trimmed)) return trimmed;
    try {
      return new URL(trimmed, document.baseURI).href;
    } catch (_) {
      return trimmed;
    }
  }

  function collectKatexLinkTags() {
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const tags = [];
    const seen = new Set();
    links.forEach((lk) => {
      const href = lk.getAttribute('href') || lk.href || '';
      if (!/katex/i.test(href)) return;
      const absHref = resolveAssetUrl(href);
      if (seen.has(absHref)) return;
      seen.add(absHref);
      tags.push(`<link rel="stylesheet" href="${escapeHtml(absHref)}" crossorigin="anonymous" />`);
    });
    return tags;
  }

  function renderLatexSegment(tex, displayMode, rawFallback) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (_) {
        // fallback below
      }
    }
    return `<span class="math-fallback">${escapeHtml(rawFallback)}</span>`;
  }

  function maskMathTokens(rawStr) {
    const tokens = [];
    const input = sanitizeMathEscapes(rawStr);
    let out = '';
    let i = 0;
    while (i < input.length) {
      const ch = input[i];
      // Display $$ ... $$
      if (ch === '$' && input[i + 1] === '$' && input[i - 1] !== '\\') {
        const end = input.indexOf('$$', i + 2);
        if (end > i + 2) {
          const inner = input.slice(i + 2, end).trim();
          const rawTok = input.slice(i, end + 2);
          const idx = tokens.length;
          tokens.push({ tex: inner, displayMode: true, raw: rawTok });
          out += `@@ZMATH${idx}@@`;
          i = end + 2;
          continue;
        }
      }
      // Display \[ ... \]
      if (ch === '\\' && input[i + 1] === '[') {
        const end = input.indexOf('\\]', i + 2);
        if (end > i + 2) {
          const inner = input.slice(i + 2, end).trim();
          const rawTok = input.slice(i, end + 2);
          const idx = tokens.length;
          tokens.push({ tex: inner, displayMode: true, raw: rawTok });
          out += `@@ZMATH${idx}@@`;
          i = end + 2;
          continue;
        }
      }
      // Inline \( ... \)
      if (ch === '\\' && input[i + 1] === '(') {
        const end = input.indexOf('\\)', i + 2);
        if (end > i + 2) {
          const inner = input.slice(i + 2, end).trim();
          const rawTok = input.slice(i, end + 2);
          const idx = tokens.length;
          tokens.push({ tex: inner, displayMode: false, raw: rawTok });
          out += `@@ZMATH${idx}@@`;
          i = end + 2;
          continue;
        }
      }
      // Inline $ ... $ (skip currency like "$100" followed by space/punctuation)
      if (ch === '$' && input[i - 1] !== '\\' && input[i + 1] && !/\s/.test(input[i + 1])) {
        let end = -1;
        let j = i + 1;
        while (j < input.length) {
          if (input[j] === '\n') break;
          if (input[j] === '$' && input[j - 1] !== '\\' && !/\s/.test(input[j - 1])) {
            end = j;
            break;
          }
          j++;
        }
        if (end > i + 1) {
          const inner = input.slice(i + 1, end);
          const rawTok = input.slice(i, end + 1);
          const idx = tokens.length;
          tokens.push({ tex: inner, displayMode: false, raw: rawTok });
          out += `@@ZMATH${idx}@@`;
          i = end + 1;
          continue;
        }
      }
      out += ch;
      i++;
    }
    return { masked: out, tokens };
  }

  function restoreMathTokens(html, tokens) {
    if (!tokens || !tokens.length) return html;
    return html.replace(/@@ZMATH(\d+)@@/g, (_, idxStr) => {
      const tok = tokens[Number(idxStr)];
      if (!tok) return '';
      return renderLatexSegment(tok.tex, tok.displayMode, tok.raw);
    });
  }

  function formatInlinePlainMasked(str) {
    let s = escapeHtml(str);
    // Clause refs like `(1)` -> bold in Times New Roman (no backticks or monospace)
    s = s.replace(/`(\(\d{1,2}\))`/g, '<strong class="clause-ref">$1</strong>');
    // Any remaining inline backticks (e.g. `1911–1945`) -> clean plain text
    s = s.replace(/`([^`]+)`/g, '$1');
    // Bold **...**
    s = s.replace(/\*\*([^\n*](?:[^\n]*?[^\n*])?)\*\*/g, '<strong>$1</strong>');
    // Italic *...* (single asterisks not adjacent to another asterisk)
    s = s.replace(/(^|[^*])\*([^\s*](?:[^\n*]*?[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');
    // Preserve explicit line breaks
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  function formatPrintText(raw) {
    if (!raw) return '';
    const { masked, tokens } = maskMathTokens(raw);
    return restoreMathTokens(formatInlinePlainMasked(masked), tokens);
  }

  function isPipeTableRow(line) {
    const t = String(line || '').trim();
    return t.startsWith('|') && t.includes('|', 1);
  }

  function isPipeTableSeparator(line) {
    const t = String(line || '').trim().replace(/^\||\|$/g, '');
    if (!t.includes('-')) return false;
    return t.split('|').every((cell) => /^:?-{2,}:?$/.test(cell.trim()));
  }

  function splitPipeTableCells(line) {
    let t = String(line || '').trim();
    if (t.startsWith('|')) t = t.slice(1);
    if (t.endsWith('|')) t = t.slice(0, -1);
    return t.split('|').map((c) => c.trim());
  }

  // Parses plain paragraphs + Markdown pipe tables inside MCQ context/scenario blocks
  function formatRichBlock(raw, leadPrefixHtml) {
    if (!raw) return leadPrefixHtml ? `<div class="ctx-para">${leadPrefixHtml}</div>` : '';
    const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur) {
        i++;
        continue;
      }
      if (isPipeTableRow(cur) && i + 1 < lines.length && isPipeTableSeparator(lines[i + 1])) {
        const headerCells = splitPipeTableCells(cur);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && isPipeTableRow(lines[i])) {
          bodyRows.push(splitPipeTableCells(lines[i]));
          i++;
        }
        const thHtml = headerCells.map((c) => `<th>${formatPrintText(c)}</th>`).join('');
        const trHtml = bodyRows.map((row) => `<tr>${row.map((c) => `<td>${formatPrintText(c)}</td>`).join('')}</tr>`).join('');
        blocks.push({
          type: 'table',
          html: `<table class="ctx-table"><thead><tr>${thHtml}</tr></thead><tbody>${trHtml}</tbody></table>`
        });
        continue;
      }
      blocks.push({
        type: 'para',
        html: formatPrintText(cur)
      });
      i++;
    }

    if (!blocks.length) {
      return leadPrefixHtml ? `<div class="ctx-para">${leadPrefixHtml}</div>` : '';
    }

    if (leadPrefixHtml) {
      if (blocks[0].type === 'para') {
        blocks[0].html = leadPrefixHtml + blocks[0].html;
      } else {
        blocks.unshift({ type: 'lead', html: leadPrefixHtml });
      }
    }

    return blocks.map((b) => {
      if (b.type === 'table') return b.html;
      if (b.type === 'lead') return `<div class="ctx-para ctx-lead">${b.html}</div>`;
      return `<div class="ctx-para">${b.html}</div>`;
    }).join('\n  ');
  }

  // Safely compile math tokens inside already-structured HTML snippets (used for essay theory/Q4)
  function compileMathInHtml(htmlStr) {
    if (!htmlStr) return '';
    const { masked, tokens } = maskMathTokens(htmlStr);
    // Rewrite relative src="..." attributes on embedded images to absolute URLs
    const fixedImgs = masked.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/gi, (_, pre, src, post) => {
      return pre + escapeHtml(resolveAssetUrl(src)) + post;
    });
    return restoreMathTokens(fixedImgs, tokens);
  }

  function formatPassageText(raw) {
    let s = formatPrintText(raw);
    // Bold numbered passage markers (1), (2), ... cleanly without breaking quotes
    s = s.replace(/(^|[\s\u00A0])(\(\d{1,2}\))(?=\s)/g, '$1<strong class="clause-num">$2</strong>');
    return s;
  }

  function formatSourceLine(cluster) {
    const raw = (cluster.source || '').trim();
    if (raw) {
      return /^nguồn\s*:/i.test(raw) ? raw : `Nguồn: ${raw}`;
    }
    const parts = [];
    if (cluster.sourceTitle) parts.push(cluster.sourceTitle.trim());
    const meta = [];
    if (cluster.sourceOrg) meta.push(cluster.sourceOrg.trim());
    if (cluster.sourceDate) meta.push(cluster.sourceDate.trim());
    if (meta.length) parts.push(`(${meta.join(', ')})`);
    return parts.length ? `Nguồn: ${parts.join(' ')}` : '';
  }

  function splitReadableLinesMasked(maskedStr) {
    const rawLines = maskedStr.split(/\n+/).map((x) => x.trim()).filter(Boolean);
    const out = [];
    rawLines.forEach((line) => {
      const safe = line.replace(/\b(VD|Ch|tr|St|PGS|GS|NXB|ĐHSP)\./gi, '$1@@DOT@@');
      const chunks = safe.split(/(?<=\.)\s+(?=[A-ZÀ-ỸĐ\*]|@@ZMATH)/);
      chunks.forEach((c) => {
        const clean = c.replace(/@@DOT@@/g, '.').trim();
        if (clean) out.push(clean);
      });
    });
    return out;
  }

  // Render math-proof statements & solutions with (a), (b), (c)... using a borderless 2-col <table>
  function formatMathSubpartsBlock(input, opts) {
    const splitLines = Boolean(opts && opts.splitLines);
    if (Array.isArray(input)) {
      const lines = input.map((x) => String(x || '').trim()).filter(Boolean);
      if (!lines.length) return '';
      return lines.map((ln) => `<div class="sol-line">${formatPrintText(ln)}</div>`).join('');
    }
    const raw = String(input == null ? '' : input).trim();
    if (!raw) return '';

    const { masked, tokens } = maskMathTokens(raw);
    const markerRe = /(?:^|[\s:;])\(([a-d]|[1-4]|i{1,3}|iv)\)\s+/g;
    const matches = [];
    let m;
    while ((m = markerRe.exec(masked)) !== null) {
      const markerStart = m.index + (m[0].startsWith('(') ? 0 : 1);
      matches.push({ idx: markerStart, label: `(${m[1]})`, contentStart: m.index + m[0].length });
    }

    if (matches.length >= 2) {
      const lead = masked.slice(0, matches[0].idx).trim();
      const rows = matches.map((cur, i) => {
        const end = i + 1 < matches.length ? matches[i + 1].idx : masked.length;
        const body = masked.slice(cur.contentStart, end).trim().replace(/;\s*$/, '');
        const subLines = splitLines ? splitReadableLinesMasked(body) : [body];
        const bodyHtml = subLines.length > 1
          ? subLines.map((ln) => `<div class="sol-line">${restoreMathTokens(formatInlinePlainMasked(ln), tokens)}</div>`).join('')
          : restoreMathTokens(formatInlinePlainMasked(body), tokens);
        return `<tr><td class="sub-key">${escapeHtml(cur.label)}</td><td class="sub-val">${bodyHtml}</td></tr>`;
      }).join('');
      const leadHtml = lead ? `<div class="stmt-lead">${restoreMathTokens(formatInlinePlainMasked(lead), tokens)}</div>` : '';
      return `${leadHtml}<table class="sub-table"><tbody>${rows}</tbody></table>`;
    }

    if (splitLines) {
      const lines = splitReadableLinesMasked(masked);
      if (lines.length > 1) {
        return lines.map((ln) => `<div class="sol-line">${restoreMathTokens(formatInlinePlainMasked(ln), tokens)}</div>`).join('');
      }
    }

    const paras = masked.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    if (paras.length > 1) {
      return paras.map((p) => `<div class="stmt-para">${restoreMathTokens(formatInlinePlainMasked(p), tokens)}</div>`).join('');
    }
    return `<div class="stmt-para">${restoreMathTokens(formatInlinePlainMasked(masked), tokens)}</div>`;
  }

  function formatRubricLine(r) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.formatRubricLine;
    if (fn) return fn(r);
    const raw = String(r || '');
    const m = raw.match(/^(.*?)\s*\(([^()]*\bđiểm\b[^()]*)\)\s*\.?\s*$/i);
    if (!m) return escapeHtml(raw);
    return `<span class="mp-rubric-desc">${escapeHtml(m[1].trim())}</span><span class="mp-rubric-pts">${escapeHtml(m[2].trim())}</span>`;
  }

  /* -------------------- UNIFIED DATASET NORMALIZER -------------------- */
  function resolveMcqOptions(item) {
    const q = item && item.q ? item.q : item;
    if (item && Array.isArray(item.displayOptions) && item.displayOptions.length === 4) {
      const cIdx = typeof item.correctIdx === 'number' && item.correctIdx >= 0 && item.correctIdx < 4
        ? item.correctIdx
        : (Array.isArray(item.optOrder) ? item.optOrder.indexOf(q.answer) : q.answer);
      return {
        options: item.displayOptions.map((o) => String(o)),
        correctIdx: cIdx >= 0 && cIdx < 4 ? cIdx : 0
      };
    }
    const opts = q && Array.isArray(q.options) ? q.options.map((o) => String(o)) : ['', '', '', ''];
    const cIdx = q && typeof q.answer === 'number' && q.answer >= 0 && q.answer < 4 ? q.answer : 0;
    return { options: opts, correctIdx: cIdx };
  }

  function buildDataset(subject, examData) {
    const subj = subject || {};
    const data = examData || {};
    const format = subj.subjectFormat || 'objective';
    const cfg = subj.examConfig || {};
    const subjectCode = String(subj.code || 'HNUE').trim();
    const subjectTitle = String(subj.title || subj.shortTitle || 'Học phần').trim();
    const examCode = data.examCode ? String(data.examCode) : generateExamCode();
    const durationMin = Number(data.durationMin) > 0
      ? Math.round(Number(data.durationMin))
      : (Number(cfg.durationMin) > 0 ? Math.round(Number(cfg.durationMin)) : 60);
    const materialsNote = subj.examMaterialsNote
      || 'Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.';

    const base = {
      format,
      subjectId: subj.id || '',
      subjectCode,
      subjectTitle,
      examCode,
      durationMin,
      materialsNote,
      maxScore: Number(data.totalPoints || cfg.maxScore || 10),
      examTitle: data.title || '',
      examMode: data.mode || '',
      tfScoringScale: Array.isArray(cfg.tfScoringScale) ? cfg.tfScoringScale : null
    };

    if (format === 'essay') {
      const questions = (Array.isArray(data.questions) ? data.questions : []).map((q, idx) => ({
        number: q.number || idx + 1,
        points: Number(q.points || 0),
        part: q.part || '',
        promptHtml: q.promptHtml || sanitizeMathEscapes(q.prompt || ''),
        statementText: q.statementText ? sanitizeMathEscapes(q.statementText) : '',
        figureUrl: q.figure ? resolveAssetUrl(q.figure) : '',
        figureCaption: q.figureCaption || '',
        rubricLines: Array.isArray(q.rubricLines) ? q.rubricLines : [],
        answerHtml: q.answerHtml || '',
        exampleHtml: q.exampleHtml || '',
        steps: Array.isArray(q.steps) ? q.steps : [],
        extensionHtml: q.extensionHtml || ''
      }));
      const totalPts = questions.reduce((s, q) => s + q.points, 0) || base.maxScore;
      return Object.assign(base, { maxScore: totalPts, questions });
    }

    if (format === 'math-proof') {
      const questions = (Array.isArray(data.questions) ? data.questions : []).map((q, idx) => ({
        number: q.number || idx + 1,
        label: q.label || `Câu ${q.number || idx + 1}`,
        points: Number(q.points || 0),
        statement: q.statement || '',
        solutionHint: q.solutionHint || '',
        rubric: Array.isArray(q.rubric) ? q.rubric : []
      }));
      const totalPts = questions.reduce((s, q) => s + q.points, 0) || base.maxScore;
      return Object.assign(base, { maxScore: totalPts, questions });
    }

    // Objective format (MCQ, True/False 4-statement groups, Passage Clusters)
    const list = Array.isArray(data.items) ? data.items : [];
    const mcqs = [];
    const tfGroups = [];
    const clusters = [];
    const clusterById = new Map();

    list.forEach((item) => {
      const q = item && item.q ? item.q : item;
      if (!q) return;

      if (q.type === 'true_false_group' && Array.isArray(q.statements)) {
        tfGroups.push({
          type: 'true_false_group',
          number: 0,
          context: q.context || '',
          tasks: Array.isArray(q.tasks) ? q.tasks : [],
          prompt: q.prompt || q.question || 'Xác định tính Đúng hoặc Sai của các nhận định sau:',
          statements: q.statements.map((st, idx) => ({
            key: String(st.key || st.id || TF_KEYS[idx] || (idx + 1)).toLowerCase(),
            text: st.text || '',
            answer: Boolean(st.answer),
            explanation: st.explanation || '',
            correction: st.correction || ''
          })),
          takeaway: q.takeaway || ''
        });
        return;
      }

      const { options, correctIdx } = resolveMcqOptions(item);
      const cleanMcq = {
        type: q.type === 'passage_mcq' ? 'passage_mcq' : 'mcq',
        number: 0,
        context: q.context || '',
        question: q.question || '',
        options,
        correctIdx,
        correctLetter: LETTERS[correctIdx] || 'A',
        explanation: q.explanation || ''
      };

      if (q.type === 'passage_mcq') {
        const clKey = q.clusterId || q.passage || `cluster-${clusters.length + 1}`;
        let group = clusterById.get(clKey);
        if (!group) {
          group = {
            passage: q.passage || '',
            source: q.clusterSource || '',
            sourceTitle: q.clusterSourceTitle || '',
            sourceOrg: q.clusterSourceOrg || '',
            sourceDate: q.clusterSourceDate || '',
            startNum: 0,
            endNum: 0,
            questions: []
          };
          clusterById.set(clKey, group);
          clusters.push(group);
        }
        group.questions.push(cleanMcq);
      } else {
        mcqs.push(cleanMcq);
      }
    });

    const allMcqs = [];
    const allItems = [];
    let num = 1;

    mcqs.forEach((m) => {
      m.number = num++;
      allMcqs.push(m);
      allItems.push(m);
    });

    clusters.forEach((cl) => {
      cl.startNum = num;
      cl.questions.forEach((m) => {
        m.number = num++;
        allMcqs.push(m);
        allItems.push(m);
      });
      cl.endNum = num - 1;
    });

    tfGroups.forEach((tf) => {
      tf.number = num++;
      allItems.push(tf);
    });

    return Object.assign(base, {
      mcqs,
      clusters,
      tfGroups,
      allMcqs,
      allItems,
      hasMultipleParts: (tfGroups.length > 0 && mcqs.length > 0) || (clusters.length > 0 && mcqs.length > 0)
    });
  }

  /* -------------------- HTML RENDERERS BY QUESTION FORMAT -------------------- */
  function renderOptionsBlock(options) {
    const cleanLens = options.map((o) => stripMarkupForLength(o).length);
    const maxLen = Math.max.apply(null, cleanLens);

    if (maxLen <= 22) {
      const cells = options.map((opt, idx) => {
        return `<td class="opt-cell-4"><span class="opt-inline-wrap"><strong class="opt-inline-key">${LETTERS[idx]}.</strong> ${formatPrintText(opt)}</span></td>`;
      }).join('');
      return `<table class="opts-table opts-4col"><tbody><tr>${cells}</tr></tbody></table>`;
    }

    if (maxLen <= 44) {
      const row1 = `<tr>
        <td class="opt-key-2">${LETTERS[0]}.</td><td class="opt-val-2">${formatPrintText(options[0])}</td>
        <td class="opt-key-2 opt-col-gap">${LETTERS[1]}.</td><td class="opt-val-2">${formatPrintText(options[1])}</td>
      </tr>`;
      const row2 = `<tr>
        <td class="opt-key-2">${LETTERS[2]}.</td><td class="opt-val-2">${formatPrintText(options[2])}</td>
        <td class="opt-key-2 opt-col-gap">${LETTERS[3]}.</td><td class="opt-val-2">${formatPrintText(options[3])}</td>
      </tr>`;
      return `<table class="opts-table opts-2col"><tbody>${row1}${row2}</tbody></table>`;
    }

    // Pure display:block hanging-indent lines directly inside .q-mcq (no wrapper div, no <table>)
    // so .q-stem { break-after: avoid; } binds directly to option A in Chromium
    return options.map((opt, idx) => {
      return `<div class="q-opt"><span class="q-opt-key">${LETTERS[idx]}.</span>${formatPrintText(opt)}</div>`;
    }).join('\n  ');
  }

  function renderMcqBlock(q) {
    const hasContext = Boolean(q.context && String(q.context).trim());
    const totalPlainChars = stripMarkupForLength(q.question).length
      + q.options.reduce((s, o) => s + stripMarkupForLength(o).length, 0);
    const isCompact = !hasContext && totalPlainChars < 220;
    const cls = isCompact ? 'q-item q-mcq q-mcq--compact' : 'q-item q-mcq';
    const lead = `<strong>Câu ${q.number}:</strong> `;

    if (hasContext) {
      return `<div class="${cls}">
  <div class="q-context">${formatRichBlock(q.context, lead)}</div>
  <div class="q-stem">${formatPrintText(q.question)}</div>
  ${renderOptionsBlock(q.options)}
</div>`;
    }

    return `<div class="${cls}">
  <div class="q-stem">${lead}${formatPrintText(q.question)}</div>
  ${renderOptionsBlock(q.options)}
</div>`;
  }

  function renderTrueFalseBlock(tf) {
    const hasContext = Boolean(tf.context);
    const leadHtml = hasContext
      ? `<div class="tf-context"><strong>Câu ${tf.number}:</strong> ${formatPrintText(tf.context)}</div>`
      : '';
    const resolveTask = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.richText && window.Zincate.Utils.richText.resolveStimulusTaskItem;
    const tasksHtml = tf.tasks.length
      ? tf.tasks.map((t, i) => {
          const item = typeof resolveTask === 'function'
            ? resolveTask(t, i, tf)
            : (t && typeof t === 'object'
              ? { mode: t.label ? 'badge' : 'plain', label: t.label || null, indexText: String(i + 1), listStyle: t.listStyle || 'bullet', text: String(t.text || '') }
              : { mode: 'index', label: null, indexText: String(i + 1), text: String(t || '') });
          if (item.mode === 'badge' && item.label) {
            return `<div class="tf-task tf-task--labeled"><span class="tf-task-bullet-print">–</span><strong class="tf-task-label-print">${escapeHtml(item.label)}:</strong> ${formatPrintText(item.text)}</div>`;
          }
          if (item.mode === 'plain' && item.listStyle !== 'numbered') {
            return `<div class="tf-task tf-task--plain"><span class="tf-task-bullet-print">–</span>${formatPrintText(item.text)}</div>`;
          }
          return `<div class="tf-task"><span class="tf-task-num">${escapeHtml(item.indexText || String(i + 1))}.</span>${formatPrintText(item.text)}</div>`;
        }).join('\n  ')
      : '';
    const promptHtml = hasContext
      ? `<div class="tf-prompt">${formatPrintText(tf.prompt)}</div>`
      : `<div class="tf-prompt"><strong>Câu ${tf.number}:</strong> ${formatPrintText(tf.prompt)}</div>`;
    const stmtsHtml = tf.statements.map((st) =>
      `<div class="tf-stmt"><span class="tf-stmt-key">${escapeHtml(st.key)})</span>${formatPrintText(st.text)}</div>`
    ).join('\n  ');
    return `<div class="tf-item">
  ${leadHtml}
  ${tasksHtml}
  ${promptHtml}
  ${stmtsHtml}
</div>`;
  }

  function renderObjectiveBody(dataset) {
    const sections = [];

    if (dataset.tfGroups.length > 0 && dataset.mcqs.length > 0) {
      const p1End = dataset.mcqs.length;
      const p1Pts = dataset.subjectCode === 'COMM005' ? ' (7,0 điểm)' : '';
      sections.push(`<div class="section-header"><div class="part-heading">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (Câu 1 – Câu ${p1End}${p1Pts})</div></div>`);
    }

    sections.push(dataset.mcqs.map(renderMcqBlock).join('\n'));

    dataset.clusters.forEach((cl) => {
      const srcLine = formatSourceLine(cl);
      const qHtml = cl.questions.map(renderMcqBlock).join('\n');
      sections.push(`<div class="cluster-block">
  <div class="cluster-lead">Đọc đoạn trích sau và trả lời các câu hỏi từ Câu ${cl.startNum} đến Câu ${cl.endNum}:</div>
  <div class="passage-box">
    <div class="passage-text">${formatPassageText(cl.passage)}</div>
    ${srcLine ? `<div class="passage-source">${formatPrintText(srcLine)}</div>` : ''}
  </div>
  ${qHtml}
</div>`);
    });

    if (dataset.tfGroups.length > 0) {
      const firstTf = dataset.tfGroups[0].number;
      const lastTf = dataset.tfGroups[dataset.tfGroups.length - 1].number;
      const p2Pts = dataset.subjectCode === 'COMM005' ? ' (3,0 điểm)' : '';
      sections.push(`<div class="section-header">
  <div class="part-heading">PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (Câu ${firstTf} – Câu ${lastTf}${p2Pts})</div>
  <div class="part-note"><em>Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn <strong>Đúng</strong> hoặc <strong>Sai</strong>.</em></div>
</div>`);
      sections.push(dataset.tfGroups.map(renderTrueFalseBlock).join('\n'));
    }

    return sections.join('\n');
  }

  function renderEssayQuestionPrompt(q) {
    if (q.statementText) {
      const directive = q.promptHtml ? q.promptHtml.split(/<br\s*\/?>\s*<br\s*\/?>/i)[0] : '';
      const dirClean = compileMathInHtml(directive);
      const stmtClean = compileMathInHtml(q.statementText);
      return `${dirClean}<div class="print-q-statement">${stmtClean}</div>`;
    }
    const raw = q.promptHtml || '';
    if (/<br\s*\/?>\s*<br\s*\/?>/i.test(raw)) {
      const parts = raw.split(/<br\s*\/?>\s*<br\s*\/?>/i);
      return `${compileMathInHtml(parts[0])}<div class="print-q-statement">${compileMathInHtml(parts.slice(1).join('<br>'))}</div>`;
    }
    return compileMathInHtml(raw);
  }

  function renderEssayBody(dataset) {
    const part1 = dataset.questions.filter((q) => q.number <= 3);
    const part2 = dataset.questions.filter((q) => q.number > 3);
    const sections = [];

    if (part1.length) {
      const p1Pts = part1.reduce((s, q) => s + q.points, 0);
      if (part2.length) {
        sections.push(`<div class="part-heading">PHẦN I. LÝ THUYẾT CHUNG (${formatScore(p1Pts)} điểm)</div>`);
      }
      part1.forEach((q) => {
        sections.push(`<div class="q-item essay-q-item">
  <div class="q-stem"><strong>Câu ${q.number} (${formatScore(q.points)} điểm):</strong> ${renderEssayQuestionPrompt(q)}</div>
</div>`);
      });
    }

    if (part2.length) {
      const p2Pts = part2.reduce((s, q) => s + q.points, 0);
      sections.push(`<div class="part-heading">PHẦN II. THỰC HÀNH SƯ PHẠM — DÀNH CHO HỆ CLC (${formatScore(p2Pts)} điểm)</div>`);
      part2.forEach((q) => {
        const figHtml = q.figureUrl
          ? `<div class="print-figure"><img src="${escapeHtml(q.figureUrl)}" alt="Hình minh họa Câu ${q.number}" />${q.figureCaption ? `<div class="print-fig-caption">${compileMathInHtml(q.figureCaption)}</div>` : ''}</div>`
          : '';
        sections.push(`<div class="q-item essay-q-item">
  <div class="q-stem"><strong>Câu ${q.number} (${formatScore(q.points)} điểm):</strong> ${renderEssayQuestionPrompt(q)}</div>
  ${figHtml}
</div>`);
      });
    }

    return sections.join('\n');
  }

  function renderMathProofBody(dataset) {
    return dataset.questions.map((q) => {
      return `<div class="q-item mp-q-item">
  <div class="mp-q-head"><strong>${escapeHtml(q.label)} (${formatScore(q.points)} điểm):</strong></div>
  <div class="mp-q-body">${formatMathSubpartsBlock(q.statement)}</div>
</div>`;
    }).join('\n');
  }

  /* -------------------- BACK MATTER: ANSWER KEY, RUBRIC & SOLUTIONS -------------------- */
  function renderObjectiveBackMatter(dataset, includeExp) {
    const parts = [];
    parts.push(`<h1 class="ak-heading">ĐÁP ÁN ĐỀ THI ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
    parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng số: ${dataset.allItems.length} câu</div>`);

    // Compact 4-column MCQ grid
    if (dataset.allMcqs.length) {
      const total = dataset.allMcqs.length;
      const cols = 4;
      const rowsPerCol = Math.ceil(total / cols);
      const headerCells = [];
      for (let c = 0; c < cols; c++) {
        headerCells.push('<th class="ak-th ak-num">Câu</th><th class="ak-th ak-ans">Đáp án</th>');
      }
      const bodyRows = [];
      for (let r = 0; r < rowsPerCol; r++) {
        const cells = [];
        for (let c = 0; c < cols; c++) {
          const q = dataset.allMcqs[c * rowsPerCol + r];
          if (q) {
            cells.push(`<td class="ak-td ak-num">${q.number}</td><td class="ak-td ak-ans">${q.correctLetter}</td>`);
          } else {
            cells.push('<td class="ak-td ak-num"></td><td class="ak-td ak-ans"></td>');
          }
        }
        bodyRows.push(`<tr>${cells.join('')}</tr>`);
      }
      if (dataset.tfGroups.length) {
        parts.push('<div class="ak-sub-heading">Phần I. Bảng đáp án trắc nghiệm nhiều lựa chọn</div>');
      }
      parts.push(`<table class="ak-table"><thead><tr>${headerCells.join('')}</tr></thead><tbody>${bodyRows.join('')}</tbody></table>`);
    }

    // True/False inline answer key (no table)
    if (dataset.tfGroups.length) {
      parts.push('<div class="ak-sub-heading">Phần II. Đáp án câu hỏi Đúng / Sai</div>');
      const tfRows = dataset.tfGroups.map((tf) => {
        const items = tf.statements.map((st) => `<strong>${escapeHtml(st.key)})</strong> ${st.answer ? 'Đ' : 'S'}`).join(' &ndash; ');
        return `<div class="ak-tf-row"><strong>Câu ${tf.number}:</strong> ${items}</div>`;
      }).join('\n');
      const scaleNote = dataset.tfScoringScale
        ? `<div class="ak-note"><em>Thang điểm lũy tiến Bộ GD&amp;ĐT mỗi câu: 1 ý đúng = ${formatScore(dataset.tfScoringScale[1])}đ; 2 ý = ${formatScore(dataset.tfScoringScale[2])}đ; 3 ý = ${formatScore(dataset.tfScoringScale[3])}đ; 4 ý = ${formatScore(dataset.tfScoringScale[4])}đ.</em></div>`
        : '';
      parts.push(`<div class="ak-tf-list">\n${tfRows}\n</div>${scaleNote}`);
    }

    // Explanations
    if (includeExp) {
      parts.push('<div class="exp-section"><h2 class="exp-heading">GIẢI THÍCH CHI TIẾT</h2>');
      dataset.allMcqs.forEach((q) => {
        const expText = q.explanation ? formatPrintText(q.explanation) : '<em>(Không có giải thích bổ sung.)</em>';
        parts.push(`<div class="exp-item"><strong>Câu ${q.number} (${q.correctLetter}):</strong> ${expText}</div>`);
      });
      dataset.tfGroups.forEach((tf) => {
        parts.push(`<div class="exp-tf-group">
  <div class="exp-tf-head"><strong>Câu ${tf.number} (Đúng / Sai):</strong></div>
  ${tf.statements.map((st) => `<div class="exp-item exp-tf-line"><strong>${escapeHtml(st.key)}) [${st.answer ? 'Đúng' : 'Sai'}]:</strong> ${formatPrintText(st.explanation || '')}${!st.answer && st.correction ? ` <em>(Sửa đúng: ${formatPrintText(st.correction)})</em>` : ''}</div>`).join('')}
  ${tf.takeaway ? `<div class="exp-takeaway"><strong>Ghi nhớ:</strong> ${formatPrintText(tf.takeaway)}</div>` : ''}
</div>`);
      });
      parts.push('</div>');
    }

    return parts.join('\n');
  }

  function renderEssayBackMatter(dataset, includeExp) {
    const parts = [];
    parts.push(`<h1 class="ak-heading">THANG ĐIỂM &amp; BAREM ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
    parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng điểm: ${formatScore(dataset.maxScore)} điểm</div>`);

    // Summary score table
    const sumRows = dataset.questions.map((q) => {
      const rubHtml = q.rubricLines.length
        ? `<ul class="rubric-ul">${q.rubricLines.map((ln) => `<li>${compileMathInHtml(ln)}</li>`).join('')}</ul>`
        : '<em>Chấm theo mức độ đầy đủ, chính xác của nội dung và ví dụ minh họa.</em>';
      return `<tr>
  <td class="ak-td" style="width:14%; font-weight:bold;">Câu ${q.number}</td>
  <td class="ak-td" style="width:14%; font-weight:bold;">${formatScore(q.points)} điểm</td>
  <td class="ak-td" style="text-align:left; vertical-align:top;">${rubHtml}</td>
</tr>`;
    }).join('');
    parts.push(`<table class="ak-table">
  <thead><tr><th class="ak-th" style="width:14%;">Câu</th><th class="ak-th" style="width:14%;">Điểm</th><th class="ak-th" style="text-align:left;">Tóm tắt yêu cầu &amp; Barem chấm</th></tr></thead>
  <tbody>${sumRows}</tbody>
</table>`);

    if (includeExp) {
      parts.push('<div class="exp-section"><h2 class="exp-heading">HƯỚNG DẪN ĐÁP ÁN CHI TIẾT</h2>');
      dataset.questions.forEach((q) => {
        const inner = [];
        if (q.answerHtml) {
          inner.push(`<div class="essay-ans-body">${compileMathInHtml(q.answerHtml)}</div>`);
        }
        if (q.exampleHtml) {
          inner.push(`<div class="essay-ans-example"><strong>Ví dụ minh họa:</strong>${compileMathInHtml(q.exampleHtml)}</div>`);
        }
        if (q.steps.length) {
          q.steps.forEach((st) => {
            inner.push(`<div class="essay-ans-step"><div class="essay-ans-step-label"><strong>${escapeHtml(st.label)}</strong></div><div class="essay-ans-step-body">${compileMathInHtml(st.content || '')}</div></div>`);
          });
        }
        if (q.extensionHtml) {
          inner.push(`<div class="essay-ans-example"><strong>Mở rộng sư phạm:</strong> ${compileMathInHtml(q.extensionHtml)}</div>`);
        }
        if (!inner.length) {
          inner.push('<div class="exp-item"><em>(Chưa có hướng dẫn chi tiết cho câu này.)</em></div>');
        }
        parts.push(`<div class="essay-sol-block">
  <div class="essay-sol-head"><strong>Câu ${q.number} (${formatScore(q.points)} điểm)</strong></div>
  ${inner.join('\n')}
</div>`);
      });
      parts.push('</div>');
    }

    return parts.join('\n');
  }

  function renderMathProofBackMatter(dataset, includeExp) {
    const parts = [];
    parts.push(`<h1 class="ak-heading">THANG ĐIỂM &amp; BAREM ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
    parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng điểm: ${formatScore(dataset.maxScore)} điểm</div>`);

    const sumRows = dataset.questions.map((q) => {
      const rubHtml = q.rubric.length
        ? `<ul class="rubric-ul">${q.rubric.map((r) => `<li>${formatRubricLine(r)}</li>`).join('')}</ul>`
        : '<em>Chấm theo tính chặt chẽ và đầy đủ của các bước chứng minh.</em>';
      return `<tr>
  <td class="ak-td" style="width:14%; font-weight:bold;">${escapeHtml(q.label)}</td>
  <td class="ak-td" style="width:14%; font-weight:bold;">${formatScore(q.points)} điểm</td>
  <td class="ak-td" style="text-align:left; vertical-align:top;">${rubHtml}</td>
</tr>`;
    }).join('');
    parts.push(`<table class="ak-table">
  <thead><tr><th class="ak-th" style="width:14%;">Câu</th><th class="ak-th" style="width:14%;">Điểm</th><th class="ak-th" style="text-align:left;">Tóm tắt Barem chấm điểm</th></tr></thead>
  <tbody>${sumRows}</tbody>
</table>`);

    if (includeExp) {
      parts.push('<div class="exp-section"><h2 class="exp-heading">HƯỚNG DẪN GIẢI CHI TIẾT</h2>');
      dataset.questions.forEach((q) => {
        const solHtml = q.solutionHint
          ? `<div class="mp-sol-body">${formatMathSubpartsBlock(q.solutionHint, { splitLines: true })}</div>`
          : '<em>(Không có hướng dẫn giải bổ sung.)</em>';
        parts.push(`<div class="mp-sol-block">
  <div class="mp-sol-head"><strong>${escapeHtml(q.label)} (${formatScore(q.points)} điểm):</strong></div>
  ${solHtml}
</div>`);
      });
      parts.push('</div>');
    }

    return parts.join('\n');
  }

  /* -------------------- SELF-CONTAINED PRINT CSS (NO FLEX/GRID) -------------------- */
  function buildPrintStyles() {
    // Unified 12pt Times New Roman with compact HNUE university-exam density
    const bodyPt = '12pt';
    const footerPt = '10pt';
    const orgPt = '11pt';
    const examTitlePt = '12pt';
    const examCoursePt = '11.5pt';
    const examMetaPt = '11pt';
    const partNotePt = '11pt';
    const smallNotePt = '10.5pt';
    const akHeadingPt = '12.5pt';
    const akSubPt = '11pt';
    const akSubHeadPt = '11pt';
    const akTablePt = '10.5pt';
    const akTfRowPt = '11pt';
    const akNotePt = '10pt';
    const expHeadPt = '11.5pt';
    const expBodyPt = '10.5pt';
    const expTakePt = '10pt';
    const qMarginBot = '5pt';
    const tfMarginBot = '7pt';
    const tfTaskIndent = '18pt';
    const tfStmtIndent = '20pt';
    const tfStmtMargin = '1.5pt';
    const optInlineIndent = '16pt';
    const optKey2W = '17pt';
    const optColGapW = '27pt';
    const optKey1W = '20pt';
    return `
@page {
  size: A4 portrait;
  margin: 1.3cm 1.4cm 1.5cm 1.8cm;
  @top-left { content: none; }
  @top-right { content: none; }
  @bottom-center {
    content: "Trang " counter(page) " / " counter(pages);
    font-family: "Times New Roman", Times, "Liberation Serif", serif;
    font-size: ${footerPt};
    color: #000000;
  }
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background: #ffffff !important;
  color: #000000 !important;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt};
  line-height: 1.28;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.exam-doc {
  display: block;
  width: 100%;
  background: #ffffff;
  color: #000000;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt};
  line-height: 1.28;
}

table {
  border-collapse: collapse;
  width: 100%;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt};
  color: #000000;
}

/* KaTeX optical harmony for vector black print */
.katex {
  font-size: 1.04em !important;
  color: #000000 !important;
  line-height: 1.25;
}

.katex-display {
  margin: 4pt 0 !important;
}

/* HNUE Two-Column Header */
.header-table {
  width: 100%;
  border: 0;
  margin: 0 0 4pt;
  table-layout: fixed;
}

.header-left {
  width: 43%;
  text-align: center;
  vertical-align: top;
  padding: 0 4pt 0 0;
}

.header-right {
  width: 57%;
  text-align: center;
  vertical-align: top;
  padding: 0 0 0 4pt;
}

.org-top {
  font-size: ${orgPt};
  font-weight: normal;
  text-transform: uppercase;
  line-height: 1.25;
}

.org-main {
  font-size: ${orgPt};
  font-weight: bold;
  text-transform: uppercase;
  line-height: 1.25;
}

.org-rule {
  width: 38%;
  border-bottom: 0.75pt solid #000000;
  margin: 3pt auto 0;
  height: 0;
}

.exam-title {
  font-size: ${examTitlePt};
  font-weight: bold;
  text-transform: uppercase;
  line-height: 1.25;
}

.exam-course {
  font-size: ${examCoursePt};
  font-weight: bold;
  line-height: 1.3;
  margin-top: 1pt;
}

.exam-time {
  font-size: ${examMetaPt};
  font-weight: normal;
  line-height: 1.3;
  margin-top: 1pt;
}

.exam-code-box {
  display: inline-block;
  font-size: ${examMetaPt};
  font-weight: bold;
  border: 0.9pt solid #000000;
  padding: 1.5pt 9pt;
  margin-top: 3pt;
  line-height: 1.25;
}

/* Candidate Info Line */
.candidate-bar {
  display: block;
  border-bottom: 0.75pt solid #000000;
  padding: 3pt 0 4pt;
  margin: 1pt 0 7pt;
}

.candidate-table {
  width: 100%;
  border: 0;
  font-size: ${bodyPt};
  line-height: 1.25;
}

.candidate-table td {
  padding: 0;
  vertical-align: bottom;
  white-space: nowrap;
}

.cand-dots {
  width: 100%;
  border-bottom: 0.65pt dotted #000000;
  height: 11pt;
}

.cand-gap { width: 8pt; }
.cand-name-fill { width: 46%; }
.cand-id-fill { width: 20%; }
.cand-room-fill { width: 10%; }

/* Section / Part Headings (single non-chained block) */
.section-header {
  display: block;
  margin: 7pt 0 4pt;
  break-inside: avoid;
  page-break-inside: avoid;
  break-after: avoid;
  page-break-after: avoid;
}

.part-heading {
  display: block;
  font-size: ${bodyPt};
  font-weight: bold;
  text-transform: uppercase;
  margin: 0 0 2pt;
  padding-bottom: 1.5pt;
  border-bottom: 0.6pt solid #000000;
}

.part-note {
  display: block;
  font-size: ${partNotePt};
  margin: 0;
  text-align: justify;
  line-height: 1.25;
}

/* Question Items */
.q-item {
  display: block;
  margin: 0 0 ${qMarginBot};
}

.q-mcq {
  display: block;
  margin: 0 0 ${qMarginBot};
  break-inside: auto;
  page-break-inside: auto;
}

.q-mcq--compact {
  break-inside: avoid;
  page-break-inside: avoid;
}

.q-context {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  margin: 0 0 2pt;
  break-inside: auto;
  page-break-inside: auto;
  orphans: 3;
  widows: 3;
}

.ctx-para {
  display: block;
  margin: 0 0 2pt;
  orphans: 3;
  widows: 3;
}

.ctx-lead {
  break-after: avoid;
  page-break-after: avoid;
}

.ctx-table {
  width: 100%;
  border-collapse: collapse;
  margin: 3pt 0 4pt;
  font-size: 11pt;
  line-height: 1.25;
  break-inside: auto;
  page-break-inside: auto;
}

.ctx-table thead {
  display: table-header-group;
}

.ctx-table tr {
  break-inside: avoid;
  page-break-inside: avoid;
}

.ctx-table th,
.ctx-table td {
  border: 0.6pt solid #000000;
  padding: 2.5pt 4pt;
  vertical-align: top;
  text-align: left;
  color: #000000;
}

.ctx-table th {
  background: #f2f2f2 !important;
  font-weight: bold;
  text-align: center;
}

.essay-q-item {
  margin: 0 0 8pt;
}

.mp-q-item {
  margin: 0 0 10pt;
}

.q-stem, .mp-q-head, .stmt-para, .stmt-lead {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  -webkit-hyphens: none;
  margin: 0 0 2pt;
}

.q-stem, .mp-q-head {
  break-inside: avoid;
  page-break-inside: avoid;
  break-after: avoid;
  page-break-after: avoid;
}

.print-q-statement {
  display: block;
  border: 0.6pt solid #000000;
  padding: 5pt 8pt;
  margin: 4pt 0 2pt;
  text-align: justify;
  hyphens: none;
  break-inside: avoid;
  page-break-inside: avoid;
}

.print-figure {
  display: block;
  text-align: center;
  margin: 6pt auto 2pt;
  break-inside: avoid;
  page-break-inside: avoid;
}

.print-figure img {
  max-width: 78%;
  max-height: 6.2cm;
  width: auto;
  height: auto;
  display: inline-block;
  border: 0.5pt solid #888888;
  padding: 3pt;
  background: #ffffff;
}

.print-fig-caption {
  font-size: 10.5pt;
  font-style: italic;
  margin-top: 2pt;
  text-align: center;
}

.q-stem strong, .clause-ref, .clause-num {
  font-weight: bold;
}

/* Math sub-parts table (a), (b), (c)... (zero flex/grid) */
.sub-table {
  width: 100%;
  border: 0;
  margin: 2pt 0 0;
}

.sub-table td {
  padding: 1.5pt 0;
  vertical-align: top;
  font-size: ${bodyPt};
  line-height: 1.28;
  color: #000000;
}

.sub-key {
  width: 24pt;
  font-weight: bold;
  white-space: nowrap;
  padding-right: 4pt !important;
}

.sub-val {
  text-align: justify;
  hyphens: none;
  -webkit-hyphens: none;
}

.sol-line {
  display: block;
  margin: 0 0 2.5pt;
  text-align: justify;
  hyphens: none;
}

/* Smart Options: table for 4-col / 2-col, pure block for 1-col */
.opts-table {
  width: 100%;
  border: 0;
  margin: 2pt 0 0;
  font-size: ${bodyPt};
  line-height: 1.28;
  break-inside: auto;
  page-break-inside: auto;
}

.opts-table tr {
  break-inside: avoid;
  page-break-inside: avoid;
}

.opts-table td {
  padding: 0.5pt 0;
  vertical-align: top;
  font-size: ${bodyPt};
  line-height: 1.28;
  color: #000000;
}

.opts-4col { table-layout: fixed; }

.opt-cell-4 {
  width: 25%;
  padding: 0.5pt 4pt 0.5pt 0 !important;
  text-align: left;
  hyphens: none;
}

.opt-inline-wrap {
  display: block;
  padding-left: ${optInlineIndent};
  text-indent: -${optInlineIndent};
}

.opt-inline-key { font-weight: bold; }

.opts-2col { table-layout: fixed; }

.opt-key-2 {
  width: ${optKey2W};
  font-weight: bold;
  white-space: nowrap;
  padding-right: 2pt !important;
}

.opt-col-gap {
  padding-left: 10pt !important;
  width: ${optColGapW};
}

.opt-val-2 {
  text-align: justify;
  hyphens: none;
  padding-right: 4pt !important;
}

.q-opt {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  -webkit-hyphens: none;
  padding-left: ${optKey1W};
  text-indent: -${optKey1W};
  margin: 1.5pt 0;
  break-inside: avoid;
  page-break-inside: avoid;
}

.q-opt-key {
  display: inline-block;
  width: ${optKey1W};
  text-indent: 0;
  font-weight: bold;
}

/* True / False 4-statement Groups (flowable across pages, no giant avoid box) */
.tf-item {
  display: block;
  margin: 0 0 ${tfMarginBot};
}

.tf-context {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  margin: 0 0 1.5pt;
  orphans: 3;
  widows: 3;
}

.tf-task {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  -webkit-hyphens: none;
  padding-left: ${tfTaskIndent};
  text-indent: -${tfTaskIndent};
  margin: 1pt 0;
  break-inside: avoid;
  page-break-inside: avoid;
}

.tf-task-num,
.tf-task-bullet-print {
  display: inline-block;
  width: ${tfTaskIndent};
  text-indent: 0;
  font-weight: bold;
}

.tf-task-label-print {
  font-weight: bold;
}

.tf-prompt {
  display: block;
  font-size: ${bodyPt};
  font-weight: bold;
  font-style: italic;
  line-height: 1.28;
  margin: 2pt 0 2pt;
  text-align: justify;
  break-after: avoid;
  page-break-after: avoid;
}

.tf-stmt {
  display: block;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  -webkit-hyphens: none;
  padding-left: ${tfStmtIndent};
  text-indent: -${tfStmtIndent};
  margin: ${tfStmtMargin} 0;
  break-inside: avoid;
  page-break-inside: avoid;
}

.tf-stmt-key {
  display: inline-block;
  width: ${tfStmtIndent};
  text-indent: 0;
  font-weight: bold;
}

/* Passage Clusters (POLI202 — soft break allowed inside long passages) */
.cluster-block {
  display: block;
  margin-top: 6pt;
}

.cluster-lead {
  display: block;
  font-size: ${bodyPt};
  font-weight: bold;
  font-style: italic;
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  margin: 6pt 0 3pt;
  break-after: avoid;
  page-break-after: avoid;
}

.passage-box {
  display: block;
  border: 0.75pt solid #000000;
  padding: 6pt 8pt;
  margin: 2pt 0 5pt;
  background: #ffffff;
  color: #000000;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  orphans: 3;
  widows: 3;
}

.passage-text {
  display: block;
  margin: 0;
  font-size: ${bodyPt};
  line-height: 1.28;
  text-align: justify;
  hyphens: none;
  orphans: 3;
  widows: 3;
}

.passage-source {
  display: block;
  margin-top: 3pt;
  font-size: ${smallNotePt};
  font-style: italic;
  text-align: right;
  line-height: 1.25;
}

/* Exam End Footer */
.exam-end-block {
  display: block;
  text-align: center;
  margin-top: 12pt;
  break-inside: avoid;
  page-break-inside: avoid;
}

.exam-end-mark {
  font-size: ${bodyPt};
  font-weight: bold;
  letter-spacing: 0.4pt;
}

.exam-end-note {
  font-size: ${smallNotePt};
  font-style: italic;
  margin-top: 3pt;
}

/* Back Matter: Answer Key / Rubric / Detailed Solutions */
.answer-key-page {
  display: block;
  page-break-before: always;
  break-before: page;
  color: #000000;
  background: #ffffff;
}

.ak-heading {
  font-size: ${akHeadingPt};
  font-weight: bold;
  text-align: center;
  text-transform: uppercase;
  margin: 0 0 4pt;
  line-height: 1.3;
  break-after: avoid;
  page-break-after: avoid;
}

.ak-sub {
  font-size: ${akSubPt};
  font-style: italic;
  text-align: center;
  margin: 0 0 10pt;
  break-after: avoid;
  page-break-after: avoid;
}

.ak-sub-heading {
  font-size: ${akSubHeadPt};
  font-weight: bold;
  margin: 8pt 0 4pt;
  break-after: avoid;
  page-break-after: avoid;
}

.ak-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 0 10pt;
  table-layout: fixed;
  font-size: ${akTablePt};
  break-inside: avoid;
  page-break-inside: avoid;
}

.ak-th, .ak-td {
  border: 0.75pt solid #000000;
  padding: 3.5pt 5pt;
  text-align: center;
  vertical-align: middle;
  line-height: 1.28;
  color: #000000;
}

.ak-th {
  background: #f2f2f2 !important;
  font-weight: bold;
}

.ak-num { width: 10%; }
.ak-ans { width: 15%; font-weight: bold; }

.ak-tf-list {
  display: block;
  margin: 0 0 8pt;
  break-inside: avoid;
  page-break-inside: avoid;
}

.ak-tf-row {
  display: block;
  font-size: ${akTfRowPt};
  line-height: 1.4;
  margin: 2pt 0;
}

.ak-note {
  font-size: ${akNotePt};
  margin: 0 0 10pt;
  text-align: justify;
}

.rubric-ul {
  margin: 0;
  padding-left: 14pt;
  font-size: 11pt;
  line-height: 1.32;
}

.rubric-ul li {
  margin: 1.5pt 0;
  text-align: justify;
}

.exp-section {
  display: block;
  margin-top: 12pt;
}

.exp-heading {
  font-size: ${expHeadPt};
  font-weight: bold;
  text-transform: uppercase;
  border-bottom: 0.75pt solid #000000;
  padding-bottom: 3pt;
  margin: 0 0 8pt;
  break-after: avoid;
  page-break-after: avoid;
}

.exp-item {
  display: block;
  font-size: ${expBodyPt};
  line-height: 1.35;
  text-align: justify;
  hyphens: none;
  margin: 0 0 5pt;
  break-inside: avoid;
  page-break-inside: avoid;
}

.exp-tf-group {
  display: block;
  margin: 0 0 8pt;
  padding-top: 4pt;
  border-top: 0.5pt dashed #666666;
}

.exp-tf-head {
  font-size: ${expBodyPt};
  margin: 0 0 3pt;
  break-after: avoid;
  page-break-after: avoid;
}

.exp-tf-line {
  padding-left: 10pt;
  margin: 0 0 2.5pt;
}

.exp-takeaway {
  font-size: ${expTakePt};
  font-style: italic;
  margin: 3pt 0 0 10pt;
  text-align: justify;
}

/* Essay & Math-Proof detailed solutions (normalize any embedded HTML to pure block print) */
.essay-sol-block, .mp-sol-block {
  display: block;
  margin: 0 0 10pt;
  padding-bottom: 6pt;
  border-bottom: 0.5pt dashed #666666;
  font-size: 11pt;
  line-height: 1.35;
}

.essay-sol-head, .mp-sol-head {
  font-size: 11.5pt;
  margin: 0 0 3pt;
  break-after: avoid;
  page-break-after: avoid;
}

.essay-ans-body ul, .essay-ans-example ul {
  margin: 2pt 0 4pt;
  padding-left: 16pt;
}

.essay-ans-body li, .essay-ans-example li {
  margin: 1.5pt 0;
  text-align: justify;
}

.essay-ans-example {
  margin-top: 4pt;
  padding: 4pt 7pt;
  border-left: 1.5pt solid #000000;
  font-size: 11pt;
  text-align: justify;
}

.essay-ans-step {
  margin: 4pt 0;
  break-inside: avoid;
  page-break-inside: avoid;
}

.essay-ans-step-label {
  font-size: 11pt;
  margin-bottom: 2pt;
}

/* Flatten web dialogue flexboxes from practical_q4.js into pure block print */
.essay-dlg, .essay-dlg-row {
  display: block !important;
  margin: 2pt 0 !important;
  padding: 0 !important;
  background: transparent !important;
  border: 0 !important;
}

.dlg-role {
  display: inline !important;
  font-weight: bold !important;
  color: #000000 !important;
  background: transparent !important;
  border: 0 !important;
  padding: 0 4pt 0 0 !important;
}

.dlg-role::after {
  content: ":";
}

.dlg-msg {
  display: inline !important;
  color: #000000 !important;
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
  text-align: justify;
}

.mp-sol-body .sub-table td,
.mp-sol-body .stmt-para,
.mp-sol-body .stmt-lead,
.mp-sol-body .sol-line {
  font-size: 11pt;
  line-height: 1.35;
}

@media print {
  html, body {
    background: #ffffff !important;
    color: #000000 !important;
  }
  .q-mcq--compact,
  .q-stem,
  .q-opt,
  .opts-table tr,
  .ctx-table tr,
  .tf-task,
  .tf-stmt,
  .sub-table tr,
  .print-q-statement,
  .print-figure,
  .exam-end-block,
  .ak-table,
  .exp-item {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .section-header,
  .cluster-lead,
  .tf-prompt,
  .q-stem,
  .mp-q-head,
  .ak-heading,
  .ak-sub-heading,
  .exp-heading,
  .exp-tf-head,
  .essay-sol-head,
  .mp-sol-head {
    break-after: avoid;
    page-break-after: avoid;
  }
}
`;
  }

  function buildPrintHtml(dataset, opts) {
    const mode = (opts && opts.mode) || 'exam-only';
    const docTitle = `De_thi_${dataset.subjectCode}_Ma_${dataset.examCode}`;
    const katexLinks = collectKatexLinkTags().join('\n');
    const baseHref = escapeHtml(document.baseURI || '');

    let bodyHtml = '';
    if (dataset.format === 'essay') {
      bodyHtml = renderEssayBody(dataset);
    } else if (dataset.format === 'math-proof') {
      bodyHtml = renderMathProofBody(dataset);
    } else {
      bodyHtml = renderObjectiveBody(dataset);
    }

    let backMatterHtml = '';
    if (mode === 'exam-with-key' || mode === 'exam-with-explanations') {
      const includeExp = mode === 'exam-with-explanations';
      let innerBack = '';
      if (dataset.format === 'essay') {
        innerBack = renderEssayBackMatter(dataset, includeExp);
      } else if (dataset.format === 'math-proof') {
        innerBack = renderMathProofBackMatter(dataset, includeExp);
      } else {
        innerBack = renderObjectiveBackMatter(dataset, includeExp);
      }
      backMatterHtml = `<div class="answer-key-page">\n${innerBack}\n</div>`;
    }

    return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
${baseHref ? `<base href="${baseHref}" />` : ''}
<title>${escapeHtml(docTitle)}</title>
${katexLinks}
<style>${buildPrintStyles()}</style>
</head>
<body>
<div class="exam-doc">
  <table class="header-table">
    <tbody>
      <tr>
        <td class="header-left">
          <div class="org-top">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
          <div class="org-main">TRƯỜNG ĐẠI HỌC SƯ PHẠM HÀ NỘI</div>
          <div class="org-rule"></div>
        </td>
        <td class="header-right">
          <div class="exam-title">ĐỀ THI KẾT THÚC HỌC PHẦN</div>
          <div class="exam-course">Học phần: ${escapeHtml(dataset.subjectTitle)} (${escapeHtml(dataset.subjectCode)})</div>
          <div class="exam-time">Thời gian làm bài: ${dataset.durationMin} phút <em>(không kể thời gian phát đề)</em></div>
          <div class="exam-code-box">Mã đề thi: ${escapeHtml(dataset.examCode)}</div>
        </td>
      </tr>
    </tbody>
  </table>

  <div class="candidate-bar">
    <table class="candidate-table">
      <tbody>
        <tr>
          <td style="width:1%;">Họ và tên thí sinh:&nbsp;</td>
          <td class="cand-name-fill"><div class="cand-dots"></div></td>
          <td class="cand-gap">&nbsp;</td>
          <td style="width:1%;">Mã SV:&nbsp;</td>
          <td class="cand-id-fill"><div class="cand-dots"></div></td>
          <td class="cand-gap">&nbsp;</td>
          <td style="width:1%;">Phòng thi:&nbsp;</td>
          <td class="cand-room-fill"><div class="cand-dots"></div></td>
        </tr>
      </tbody>
    </table>
  </div>

  ${bodyHtml}

  <div class="exam-end-block">
    <div class="exam-end-mark">---------- HẾT ----------</div>
    <div class="exam-end-note">(${escapeHtml(dataset.materialsNote)})</div>
  </div>

  ${backMatterHtml}
</div>
</body>
</html>`;
  }

  /* -------------------- HIDDEN IFRAME VECTOR PRINT PIPELINE -------------------- */
  function removeExistingPrintFrame() {
    const old = document.getElementById(PRINT_FRAME_ID);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function waitWithTimeout(promise, ms) {
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      const timer = setTimeout(finish, ms);
      if (promise && typeof promise.then === 'function') {
        promise.then(() => { clearTimeout(timer); finish(); }, () => { clearTimeout(timer); finish(); });
      } else {
        clearTimeout(timer);
        finish();
      }
    });
  }

  function waitForIframeAssets(doc) {
    const tasks = [];

    // 1. Wait for stylesheets (e.g. KaTeX CSS) with max 1200ms timeout
    Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).forEach((lk) => {
      if (lk.sheet) return;
      const p = new Promise((resolve) => {
        lk.addEventListener('load', resolve, { once: true });
        lk.addEventListener('error', resolve, { once: true });
      });
      tasks.push(waitWithTimeout(p, 1200));
    });

    // 2. Wait for embedded SVG/raster images (e.g. MATH352A Q4 figures) with max 1200ms timeout
    Array.from(doc.querySelectorAll('img')).forEach((img) => {
      if (img.complete && img.naturalWidth > 0) return;
      const p = new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      });
      tasks.push(waitWithTimeout(p, 1200));
    });

    // 3. Wait for fonts (KaTeX vector math fonts + serif) with strict 300ms fallback
    if (doc.fonts && doc.fonts.ready) {
      tasks.push(waitWithTimeout(doc.fonts.ready, 300));
    }

    return Promise.all(tasks);
  }

  function printDataset(dataset, opts) {
    if (!dataset) return false;
    const count = dataset.format === 'objective'
      ? (dataset.allItems || []).length
      : (dataset.questions || []).length;
    if (!count) return false;

    const docTitle = `De_thi_${dataset.subjectCode}_Ma_${dataset.examCode}`;
    const originalTitle = (activeCleanup && activeSavedTitle !== null && document.title.startsWith('De_thi_'))
      ? activeSavedTitle
      : document.title;
    if (typeof activeCleanup === 'function') {
      activeCleanup(true);
    }
    activeSavedTitle = originalTitle;
    removeExistingPrintFrame();
    const html = buildPrintHtml(dataset, opts);

    const iframe = document.createElement('iframe');
    iframe.id = PRINT_FRAME_ID;
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.visibility = 'hidden';
    document.body.appendChild(iframe);

    const win = iframe.contentWindow;
    const doc = iframe.contentDocument || (win && win.document);
    if (!win || !doc) {
      removeExistingPrintFrame();
      return false;
    }

    let cleaned = false;
    let hardTimer = null;
    let softTimer = null;

    const onAfterPrint = () => cleanup(false);
    const cleanup = (skipTitleRestore) => {
      if (cleaned) return;
      cleaned = true;
      if (hardTimer) { clearTimeout(hardTimer); hardTimer = null; }
      if (softTimer) { clearTimeout(softTimer); softTimer = null; }
      try { win.removeEventListener('afterprint', onAfterPrint); } catch (_) {}
      window.removeEventListener('afterprint', onAfterPrint);
      if (activeCleanup === cleanup) {
        activeCleanup = null;
        if (!skipTitleRestore) activeSavedTitle = null;
      }
      if (!skipTitleRestore) {
        document.title = originalTitle;
      }
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    };
    activeCleanup = cleanup;

    try { win.addEventListener('afterprint', onAfterPrint, { once: true }); } catch (_) {}
    window.addEventListener('afterprint', onAfterPrint, { once: true });

    doc.open();
    doc.write(html);
    doc.close();

    // Update titles immediately so Save-as-PDF suggests a clean filename
    document.title = docTitle;
    try { doc.title = docTitle; } catch (_) {}

    // Fallback auto-render pass if any uncompiled math remains (e.g. legacy HTML strings)
    if (typeof window.renderMathInElement === 'function' && !doc.querySelector('.katex') && /\$|\\\(/.test(doc.body.textContent || '')) {
      try {
        window.renderMathInElement(doc.body, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false,
          strict: 'ignore'
        });
      } catch (_) {}
    }

    hardTimer = setTimeout(() => cleanup(false), 60000);

    waitForIframeAssets(doc).then(() => {
      if (cleaned) return;
      // Extra micro-wait if fonts loaded after stylesheet
      const postFont = (doc.fonts && doc.fonts.ready) ? waitWithTimeout(doc.fonts.ready, 300) : Promise.resolve();
      postFont.then(() => {
        if (cleaned) return;
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (cleaned) return;
            try {
              win.focus();
              win.print();
            } catch (err) {
              console.error('Zincate PDF print failed:', err);
            } finally {
              softTimer = setTimeout(() => cleanup(false), 1500);
            }
          }, 60);
        });
      });
    });

    return true;
  }

  /* -------------------- UNIFIED MODAL CONTROLLER -------------------- */
  function describeSubjectExam(subject) {
    const cfg = (subject && subject.examConfig) || {};
    const fmt = (subject && subject.subjectFormat) || 'objective';
    if (fmt === 'essay') {
      return `Tự luận ${cfg.durationMin || 90} phút • ${cfg.totalItems || 4} câu (${formatScore(cfg.totalPoints || cfg.maxScore || 10)}đ)`;
    }
    if (fmt === 'math-proof') {
      return `Chứng minh ${cfg.durationMin || 120} phút • ${cfg.totalItems || 4} câu (${formatScore(cfg.maxScore || 10)}đ)`;
    }
    const parts = Array.isArray(cfg.parts) ? cfg.parts : [];
    if (parts.length > 1) {
      const label = parts.map((p) => {
        if (p.type === 'passage_cluster') return '1 chùm 4 câu';
        if (p.type === 'true_false_group') return `${p.count} Đ/S`;
        return `${p.count} MCQ`;
      }).join(' + ');
      return `${label} (${cfg.totalItems || ''} câu • ${cfg.durationMin || 60} phút)`;
    }
    return `${cfg.totalItems || 50} câu MCQ • ${cfg.durationMin || 60} phút`;
  }

  function syncModalUI() {
    const modal = document.getElementById(PRINT_MODAL_ID);
    if (!modal || !activeContext) return;
    const subj = activeContext.subject || {};
    const fmt = subj.subjectFormat || 'objective';
    const isObjective = fmt === 'objective';
    const hasCurrent = Boolean(activeContext.hasActiveExam);
    const canShuffle = typeof activeContext.generateNewExamData === 'function';

    const titleEl = document.getElementById('examPdfModalTitle');
    if (titleEl) titleEl.textContent = `In / Xuất PDF Đề thi ${subj.code || ''}`.trim();

    const metaEl = document.getElementById('examPdfMeta');
    if (metaEl) {
      metaEl.textContent = '';
      const s1 = document.createElement('span');
      const b1 = document.createElement('strong');
      b1.textContent = 'Cấu trúc: ';
      s1.append(b1, describeSubjectExam(subj));
      const sep = document.createElement('span');
      sep.className = 'print-meta-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '•';
      const s2 = document.createElement('span');
      const b2 = document.createElement('strong');
      b2.textContent = 'Chuẩn in: ';
      s2.append(b2, 'A4 • 12pt Times New Roman');
      metaEl.append(s1, sep, s2);
    }

    const radioCurrent = document.getElementById('examPdfSrcCurrent');
    const radioShuffle = document.getElementById('examPdfSrcShuffle');
    const cardCurrent = document.getElementById('examPdfSrcCurrentCard');
    const cardShuffle = document.getElementById('examPdfSrcShuffleCard');
    const badgeCurrent = document.getElementById('examPdfCurrentCode');
    const badgeShuffle = document.getElementById('examPdfShuffleCode');
    const descCurrent = document.getElementById('examPdfCurrentDesc');
    const descShuffle = document.getElementById('examPdfShuffleDesc');
    const rerollBtn = document.getElementById('btnExamPdfReroll');

    if (radioCurrent) {
      radioCurrent.disabled = !hasCurrent;
      radioCurrent.checked = hasCurrent && activeSourceMode === 'current';
    }
    if (radioShuffle) {
      radioShuffle.disabled = !canShuffle;
      radioShuffle.checked = canShuffle && activeSourceMode === 'shuffle';
    }
    if (cardCurrent) {
      cardCurrent.classList.toggle('is-disabled', !hasCurrent);
      cardCurrent.classList.toggle('is-selected', hasCurrent && activeSourceMode === 'current');
    }
    if (cardShuffle) {
      cardShuffle.hidden = !canShuffle;
      cardShuffle.classList.toggle('is-selected', canShuffle && activeSourceMode === 'shuffle');
    }

    if (badgeCurrent) {
      if (hasCurrent) {
        const cur = activeContext.getCurrentExamData ? activeContext.getCurrentExamData() : null;
        badgeCurrent.textContent = cur && cur.examCode ? `Mã ${cur.examCode}` : 'Đề hiện tại';
      } else {
        badgeCurrent.textContent = 'Chưa có đề';
      }
    }
    if (descCurrent) {
      descCurrent.textContent = hasCurrent
        ? 'Giữ nguyên chính xác nội dung & thứ tự câu hỏi đang hiển thị.'
        : 'Chưa có đề đang làm — hãy chọn "Trộn / Sinh mã đề mới" để xuất đề chuẩn.';
    }
    if (descShuffle) {
      descShuffle.textContent = isObjective
        ? 'Rút lại đề mới đúng ma trận môn học, đảo thứ tự câu & phương án A–D và tự ánh xạ đáp án đúng.'
        : 'Rút tổ hợp đề mới đúng ma trận điểm của học phần kèm mã đề 3 chữ số riêng.';
    }
    if (badgeShuffle) {
      badgeShuffle.textContent = shuffledCandidate && shuffledCandidate.examCode
        ? `Mã ${shuffledCandidate.examCode}`
        : 'Mã mới';
    }
    if (rerollBtn) {
      rerollBtn.hidden = !canShuffle || activeSourceMode !== 'shuffle';
    }

    const keyLabel = document.getElementById('examPdfModeKeyLabel');
    const keyDesc = document.getElementById('examPdfModeKeyDesc');
    const expLabel = document.getElementById('examPdfModeExpLabel');
    const expDesc = document.getElementById('examPdfModeExpDesc');
    if (keyLabel) keyLabel.textContent = isObjective ? 'Đề thi + Bảng đáp án' : 'Đề thi + Thang điểm / Barem';
    if (keyDesc) {
      keyDesc.textContent = isObjective
        ? 'Tách sang trang mới với bảng đáp án gọn theo Mã đề để chấm nhanh.'
        : 'Tách sang trang mới với bảng tóm tắt thang điểm & barem chấm từng câu.';
    }
    if (expLabel) expLabel.textContent = isObjective ? 'Đề thi + Đáp án & Giải thích chi tiết' : 'Đề thi + Đáp án & Lời giải chi tiết';
    if (expDesc) {
      expDesc.textContent = isObjective
        ? 'Kèm bảng đáp án nhanh và giải thích chi tiết từng câu (10,5pt) để tự ôn tập.'
        : 'Kèm thang điểm và hướng dẫn giải mẫu chi tiết từng câu (11pt) để tự ôn tập.';
    }

    modal.querySelectorAll('input[name="examPdfContentMode"]').forEach((inp) => {
      inp.checked = inp.value === activeContentMode;
      const card = inp.closest('.print-radio-card');
      if (card) card.classList.toggle('is-selected', inp.checked);
    });
  }

  function rollNewCandidate(excludeCode) {
    if (!activeContext || typeof activeContext.generateNewExamData !== 'function') {
      shuffledCandidate = null;
      return;
    }
    shuffledCandidate = activeContext.generateNewExamData(excludeCode);
  }

  function bindModalEvents() {
    if (modalBound) return;
    const modal = document.getElementById(PRINT_MODAL_ID);
    if (!modal) return;
    modalBound = true;

    modal.querySelectorAll('input[name="examPdfSource"]').forEach((inp) => {
      inp.addEventListener('change', () => {
        if (!inp.checked || inp.disabled) return;
        activeSourceMode = inp.value;
        if (activeSourceMode === 'shuffle' && !shuffledCandidate) {
          rollNewCandidate();
        }
        syncModalUI();
      });
    });

    modal.querySelectorAll('input[name="examPdfContentMode"]').forEach((inp) => {
      inp.addEventListener('change', () => {
        if (!inp.checked) return;
        activeContentMode = inp.value;
        syncModalUI();
      });
    });

    const rerollBtn = document.getElementById('btnExamPdfReroll');
    if (rerollBtn) {
      rerollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const prevCode = shuffledCandidate && shuffledCandidate.examCode;
        rollNewCandidate(prevCode);
        activeSourceMode = 'shuffle';
        syncModalUI();
      });
    }

    const execBtn = document.getElementById('btnExamPdfExecute');
    if (execBtn) {
      execBtn.addEventListener('click', () => {
        if (!activeContext) return;
        const chosen = activeSourceMode === 'current' && activeContext.hasActiveExam
          ? activeContext.getCurrentExamData()
          : (shuffledCandidate || (activeContext.generateNewExamData && activeContext.generateNewExamData()));

        const dataset = chosen ? buildDataset(activeContext.subject, chosen) : null;
        const hasContent = dataset && (
          dataset.format === 'objective'
            ? dataset.allItems.length > 0
            : dataset.questions.length > 0
        );
        if (!hasContent) {
          if (typeof activeContext.onToast === 'function') {
            activeContext.onToast('Chưa đủ dữ liệu đề thi để xuất PDF!');
          }
          return;
        }

        const mode = activeContentMode;
        if (typeof activeContext.closeModalFn === 'function') {
          activeContext.closeModalFn();
        }
        printDataset(dataset, { mode });
      });
    }
  }

  function openModal(context) {
    activeContext = context || {};
    bindModalEvents();

    const canShuffle = typeof activeContext.generateNewExamData === 'function';
    activeSourceMode = activeContext.hasActiveExam ? 'current' : (canShuffle ? 'shuffle' : 'current');
    activeContentMode = 'exam-only';
    const curCode = (activeContext.hasActiveExam && activeContext.getCurrentExamData)
      ? (activeContext.getCurrentExamData() || {}).examCode
      : null;
    if (canShuffle) {
      rollNewCandidate(curCode);
    } else {
      shuffledCandidate = null;
    }
    syncModalUI();

    if (typeof activeContext.openModalFn === 'function') {
      activeContext.openModalFn();
    }
  }

  const pdfExportApi = {
    generateExamCode,
    buildDataset,
    buildPrintHtml,
    printDataset,
    openModal
  };
  window.ZincateExamPdfExport = pdfExportApi;
  if (window.Zincate && window.Zincate.register) {
    window.Zincate.register('Services.export', pdfExportApi);
  }
})();

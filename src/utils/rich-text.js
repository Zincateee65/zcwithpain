/* ==========================================================================
   Zincate Safe Rich Text, Math (LaTeX / KaTeX), Markdown Table & Clause Renderer
   STRICT ZERO innerHTML policy.
   ========================================================================== */
(function () {
  'use strict';

  const { el } = window.Zincate.Utils.dom;

  /* -------------------- SAFE RICH TEXT, MATH (LaTeX), TABLE & CLAUSE RENDERERS (ZERO innerHTML) -------------------- */
  function createMathNode(tex, isDisplay, rawFallback) {
    const node = el(isDisplay ? 'div' : 'span', isDisplay ? 'math-block' : 'math-inline');
    node.dataset.tex = tex;
    node.textContent = rawFallback !== undefined ? rawFallback : (isDisplay ? `$$${tex}$$` : `$${tex}$`);
    return node;
  }

  function renderMathIn(rootEl) {
    if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
    const katexLib = window.katex;
    if (!katexLib || typeof katexLib.render !== 'function') return;
    const nodes = rootEl.querySelectorAll('.math-inline[data-tex], .math-block[data-tex]');
    nodes.forEach((node) => {
      if (node.dataset.mathRendered === '1') return;
      const tex = node.dataset.tex;
      const isDisplay = node.classList.contains('math-block');
      try {
        katexLib.render(tex, node, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
          trust: false
        });
        node.dataset.mathRendered = '1';
        node.classList.remove('math-error');
      } catch (_err) {
        node.textContent = isDisplay ? `$$${tex}$$` : `$${tex}$`;
        node.classList.add('math-error');
      }
    });
  }

  function isEscapedAt(str, idx) {
    let count = 0;
    let j = idx - 1;
    while (j >= 0 && str[j] === '\\') {
      count++;
      j--;
    }
    return count % 2 === 1;
  }

  function findClosingDollar(str, startIdx) {
    // Reject if opening '$' is immediately followed by whitespace or another '$'
    const first = str[startIdx + 1];
    if (first === undefined || first === '$' || /\s/.test(first)) return -1;

    for (let j = startIdx + 1; j < str.length; j++) {
      // Do not span across blank line paragraph boundary
      if (str[j] === '\n' && str[j + 1] === '\n') return -1;
      if (str[j] === '$' && !isEscapedAt(str, j)) {
        // Closing '$' must not be preceded by whitespace (avoids "50$ và 100$")
        if (/\s/.test(str[j - 1])) return -1;
        // Closing '$' must not be immediately followed by a digit (avoids "$100 and $200")
        const after = str[j + 1];
        if (after !== undefined && /[0-9]/.test(after)) return -1;
        const inner = str.slice(startIdx + 1, j);
        if (!inner.trim()) return -1;
        // Reject currency + prose spans like "$100 và 50$" or "$50 to 100$"
        if (/^\d[\d.,]*\s+[A-Za-zÀ-ỹ]/.test(inner.trim()) && !/[=+<>\\^_{}*/()]/.test(inner)) return -1;
        return j;
      }
    }
    return -1;
  }

  function findClosingDelimiter(str, startIdx, closeStr) {
    let j = startIdx;
    while (j <= str.length - closeStr.length) {
      if (str.startsWith(closeStr, j) && !isEscapedAt(str, j)) {
        return j;
      }
      j++;
    }
    return -1;
  }

  function findMatchingBeginEnd(str, startIdx, envName) {
    const tokenRe = /\\(begin|end)\{([A-Za-z*]+)\}/g;
    tokenRe.lastIndex = startIdx;
    let depth = 0;
    let m;
    while ((m = tokenRe.exec(str)) !== null) {
      if (m[2] === envName) {
        depth += m[1] === 'begin' ? 1 : -1;
        if (depth === 0) {
          return tokenRe.lastIndex;
        }
      } else {
        // Track nested environments of any name safely
        if (m[1] === 'begin') depth++;
        else if (depth > 0) depth--;
      }
    }
    return -1;
  }

  function appendRichText(container, text) {
    const str = String(text || '');
    if (!str) return;

    let i = 0;
    let buf = '';
    const flushBuf = () => {
      if (buf) {
        container.appendChild(document.createTextNode(buf));
        buf = '';
      }
    };

    while (i < str.length) {
      const ch = str[i];

      // 1. Escaped literal dollar outside math/code: \$
      if (ch === '\\' && str[i + 1] === '$') {
        buf += '$';
        i += 2;
        continue;
      }

      // 2. Inline code: `...` (highest priority — protects everything inside)
      if (ch === '`') {
        const end = str.indexOf('`', i + 1);
        const nl = str.indexOf('\n', i + 1);
        if (end > i + 1 && (nl === -1 || end < nl)) {
          flushBuf();
          container.appendChild(el('code', 'inline-code', str.slice(i + 1, end)));
          i = end + 1;
          continue;
        }
      }

      // 3. Inline LaTeX math: \( ... \)
      if (ch === '\\' && str[i + 1] === '(') {
        const end = findClosingDelimiter(str, i + 2, '\\)');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 4. Display LaTeX math appearing inline: \[ ... \]
      if (ch === '\\' && str[i + 1] === '[') {
        const end = findClosingDelimiter(str, i + 2, '\\]');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 5. Display/inline $$ ... $$
      if (ch === '$' && str[i + 1] === '$' && !isEscapedAt(str, i)) {
        const end = findClosingDelimiter(str, i + 2, '$$');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 6. Inline math $ ... $ (protected from *, _, ^, \ parsing; avoids currency)
      if (ch === '$' && !isEscapedAt(str, i)) {
        const end = findClosingDollar(str, i);
        if (end > i + 1) {
          const inner = str.slice(i + 1, end);
          flushBuf();
          container.appendChild(createMathNode(inner, false, str.slice(i, end + 1)));
          i = end + 1;
          continue;
        }
      }

      // 7. Inline bold **...** (does not cross line breaks)
      if (ch === '*' && str[i + 1] === '*') {
        let end = -1;
        let j = i + 2;
        while (j < str.length - 1) {
          if (str[j] === '\n') break;
          if (str[j] === '*' && str[j + 1] === '*' && !isEscapedAt(str, j)) {
            end = j;
            break;
          }
          j++;
        }
        if (end > i + 2) {
          const inner = str.slice(i + 2, end);
          flushBuf();
          const strong = document.createElement('strong');
          appendRichText(strong, inner);
          container.appendChild(strong);
          i = end + 2;
          continue;
        }
      }

      // 8. Inline italic *...* (only outside math/code, length > 2, non-whitespace edges)
      if (ch === '*' && str[i + 1] !== '*' && str[i + 1] !== undefined && !/\s/.test(str[i + 1])) {
        let end = -1;
        let j = i + 1;
        while (j < str.length) {
          if (str[j] === '\n') break;
          if (str[j] === '*' && !isEscapedAt(str, j) && !/\s/.test(str[j - 1])) {
            end = j;
            break;
          }
          j++;
        }
        if (end > i + 1) {
          const inner = str.slice(i + 1, end);
          flushBuf();
          const em = document.createElement('em');
          appendRichText(em, inner);
          container.appendChild(em);
          i = end + 1;
          continue;
        }
      }

      buf += ch;
      i++;
    }

    flushBuf();
  }

  function splitTableRowCells(line) {
    const raw = String(line || '');
    const tokens = [];
    let current = '';
    let inBacktick = false;
    let inDollar = false;
    let inParenMath = false;
    let inBracketMath = false;
    let envDepth = 0;

    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      const next = raw[i + 1];

      if (ch === '\\') {
        if (!inBacktick && next === '|') {
          current += '|';
          i++;
          continue;
        }
        if (!inBacktick && !inDollar && next === '(') {
          inParenMath = true;
          current += '\\(';
          i++;
          continue;
        }
        if (!inBacktick && inParenMath && next === ')') {
          inParenMath = false;
          current += '\\)';
          i++;
          continue;
        }
        if (!inBacktick && !inDollar && next === '[') {
          inBracketMath = true;
          current += '\\[';
          i++;
          continue;
        }
        if (!inBacktick && inBracketMath && next === ']') {
          inBracketMath = false;
          current += '\\]';
          i++;
          continue;
        }
        if (!inBacktick && raw.startsWith('\\begin{', i)) {
          envDepth++;
          current += '\\begin{';
          i += 6;
          continue;
        }
        if (!inBacktick && envDepth > 0 && raw.startsWith('\\end{', i)) {
          envDepth--;
          current += '\\end{';
          i += 4;
          continue;
        }
        current += ch;
        if (next !== undefined) {
          current += next;
          i++;
        }
        continue;
      }

      if (ch === '`') {
        inBacktick = !inBacktick;
        current += ch;
        continue;
      }

      if (!inBacktick && !inParenMath && !inBracketMath && ch === '$') {
        if (next === '$') {
          inDollar = !inDollar;
          current += '$$';
          i++;
          continue;
        }
        inDollar = !inDollar;
        current += ch;
        continue;
      }

      if (ch === '|' && !inBacktick && !inDollar && !inParenMath && !inBracketMath && envDepth === 0) {
        tokens.push(current);
        current = '';
        continue;
      }

      current += ch;
    }
    tokens.push(current);

    if (tokens.length > 1 && tokens[0].trim() === '' && raw.trimStart().startsWith('|')) {
      tokens.shift();
    }
    if (tokens.length > 1 && tokens[tokens.length - 1].trim() === '' && raw.trimEnd().endsWith('|')) {
      tokens.pop();
    }

    return tokens.map((c) => c.trim());
  }

  function isTableSeparatorLine(line) {
    const trimmed = String(line || '').trim();
    if (!trimmed) return false;
    const cells = splitTableRowCells(trimmed);
    if (!cells.length) return false;
    const hasPipe = trimmed.includes('|');
    if (!hasPipe && cells.length === 1 && !/^:?-{3,}:?$/.test(cells[0])) return false;
    return cells.every((c) => /^:?-{1,}:?$/.test(c));
  }

  function parseTableAlignment(sepCell) {
    const t = String(sepCell || '').trim();
    const left = t.startsWith(':');
    const right = t.endsWith(':');
    if (left && right) return 'center';
    if (right) return 'right';
    return 'left';
  }

  function appendTableCellContent(cellEl, text) {
    const parts = String(text || '').split(/<br\s*\/?>/i);
    parts.forEach((part, idx) => {
      if (idx > 0) cellEl.appendChild(document.createElement('br'));
      appendRichText(cellEl, part);
    });
  }

  function buildMarkdownTable(tableLines) {
    const wrap = el('div', 'data-table-wrap');
    const table = el('table', 'data-table compact');
    const headers = splitTableRowCells(tableLines[0]);
    const sepCells = splitTableRowCells(tableLines[1]);
    const colCount = headers.length;
    const aligns = Array.from({ length: colCount }, (_, idx) => parseTableAlignment(sepCells[idx] || '---'));

    const thead = document.createElement('thead');
    const hRow = document.createElement('tr');
    headers.forEach((hText, idx) => {
      const th = document.createElement('th');
      th.scope = 'col';
      const align = aligns[idx] || 'left';
      if (align !== 'left') th.style.textAlign = align;
      appendTableCellContent(th, hText);
      hRow.appendChild(th);
    });
    thead.appendChild(hRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (let r = 2; r < tableLines.length; r++) {
      const rowCells = splitTableRowCells(tableLines[r]);
      const tr = document.createElement('tr');
      for (let c = 0; c < colCount; c++) {
        const td = document.createElement('td');
        const align = aligns[c] || 'left';
        if (align !== 'left') td.style.textAlign = align;
        appendTableCellContent(td, c < rowCells.length ? rowCells[c] : '');
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function parseRichBlocks(text) {
    const normalized = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const lines = normalized.split('\n');
    const blocks = [];
    let paraLines = [];

    const flushPara = () => {
      if (paraLines.length) {
        const joined = paraLines.join('\n').trim();
        if (joined) blocks.push({ type: 'para', text: joined });
        paraLines = [];
      }
    };

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        flushPara();
        i++;
        continue;
      }

      // 1a. Block math: $$ ... $$
      if (trimmed.startsWith('$$')) {
        flushPara();
        if (trimmed.length > 4 && trimmed.endsWith('$$')) {
          const inner = trimmed.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw: trimmed });
          i++;
          continue;
        }
        const rawLines = [line];
        let j = i + 1;
        let closed = false;
        while (j < lines.length) {
          rawLines.push(lines[j]);
          if (lines[j].trim().endsWith('$$')) {
            closed = true;
            j++;
            break;
          }
          j++;
        }
        if (closed) {
          const raw = rawLines.join('\n').trim();
          const inner = raw.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw });
          i = j;
          continue;
        }
      }

      // 1b. Block math: \[ ... \]
      if (trimmed.startsWith('\\[')) {
        flushPara();
        if (trimmed.length > 4 && trimmed.endsWith('\\]')) {
          const inner = trimmed.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw: trimmed });
          i++;
          continue;
        }
        const rawLines = [line];
        let j = i + 1;
        let closed = false;
        while (j < lines.length) {
          rawLines.push(lines[j]);
          if (lines[j].trim().endsWith('\\]')) {
            closed = true;
            j++;
            break;
          }
          j++;
        }
        if (closed) {
          const raw = rawLines.join('\n').trim();
          const inner = raw.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw });
          i = j;
          continue;
        }
      }

      // 1c. Block math: \begin{env} ... \end{env} (with nesting support)
      const beginMatch = trimmed.match(/^\\begin\{([A-Za-z*]+)\}/);
      if (beginMatch) {
        const restText = lines.slice(i).join('\n');
        const offsetInRest = restText.indexOf(trimmed);
        const endPos = findMatchingBeginEnd(restText, offsetInRest, beginMatch[1]);
        if (endPos !== -1) {
          flushPara();
          const rawBlock = restText.slice(offsetInRest, endPos).trim();
          const linesConsumed = restText.slice(0, endPos).split('\n').length;
          blocks.push({ type: 'math-block', tex: rawBlock, raw: rawBlock });
          const trailing = restText.slice(endPos).split('\n')[0].trim();
          if (trailing) {
            paraLines.push(trailing);
          }
          i += linesConsumed;
          continue;
        }
      }

      // 2. GFM Markdown Table (header + separator + data rows)
      if (i + 1 < lines.length && lines[i + 1].trim() && isTableSeparatorLine(lines[i + 1])) {
        const hCells = splitTableRowCells(line);
        const sCells = splitTableRowCells(lines[i + 1]);
        if (hCells.length >= 1 && hCells.length === sCells.length) {
          flushPara();
          const tableLines = [line, lines[i + 1]];
          let j = i + 2;
          while (j < lines.length) {
            const dTrim = lines[j].trim();
            if (!dTrim || !dTrim.includes('|')) break;
            if (dTrim.startsWith('$$') || dTrim.startsWith('\\[') || /^\\begin\{[A-Za-z*]+\}/.test(dTrim)) break;
            tableLines.push(lines[j]);
            j++;
          }
          blocks.push({ type: 'table', lines: tableLines });
          i = j;
          continue;
        }
      }

      // 3. Unordered Markdown list (- item or * item)
      const listMatch = line.match(/^\s*[-*]\s+(.+)$/);
      if (listMatch) {
        flushPara();
        const items = [];
        let j = i;
        while (j < lines.length) {
          const m = lines[j].match(/^\s*[-*]\s+(.+)$/);
          if (!m) break;
          items.push(m[1]);
          j++;
        }
        blocks.push({ type: 'list', items });
        i = j;
        continue;
      }

      paraLines.push(line);
      i++;
    }

    flushPara();
    return blocks;
  }

  function appendRichContent(container, text) {
    const str = String(text || '');
    if (!str.trim()) return;
    const blocks = parseRichBlocks(str);
    blocks.forEach((block) => {
      if (block.type === 'math-block') {
        container.appendChild(createMathNode(block.tex, true, block.raw));
      } else if (block.type === 'table') {
        container.appendChild(buildMarkdownTable(block.lines));
      } else if (block.type === 'list') {
        const ul = el('ul', 'q-context-list');
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendRichText(li, itemText);
          ul.appendChild(li);
        });
        container.appendChild(ul);
      } else {
        const p = el('p', 'q-context-para');
        appendRichText(p, block.text);
        container.appendChild(p);
      }
    });
  }

  function buildPassageSourceElement(q) {
    const hasStructured = Boolean(q && (q.clusterSourceTitle || q.clusterSourceOrg || q.clusterSourceDate || q.clusterSourceUrl));
    if (!hasStructured && !(q && q.clusterSource)) return null;

    const srcEl = el('div', 'passage-source');
    if (hasStructured) {
      if (q.clusterSourceTitle) {
        srcEl.appendChild(el('div', 'passage-source-title', q.clusterSourceTitle));
      }
      const metaParts = [];
      if (q.clusterSourceOrg) metaParts.push(q.clusterSourceOrg);
      if (q.clusterSourceDate) metaParts.push(q.clusterSourceDate);
      if (metaParts.length || q.clusterSourceUrl) {
        const metaRow = el('div', 'passage-source-meta');
        if (metaParts.length) {
          metaRow.appendChild(el('span', 'passage-source-org', metaParts.join(' • ')));
        }
        if (q.clusterSourceUrl && /^https:\/\//i.test(q.clusterSourceUrl)) {
          const a = document.createElement('a');
          a.className = 'passage-source-link';
          a.href = q.clusterSourceUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = 'Xem nguồn gốc ↗';
          metaRow.appendChild(a);
        }
        srcEl.appendChild(metaRow);
      }
    } else {
      appendRichText(srcEl, q.clusterSource);
    }
    return srcEl;
  }

  // Safely parses numbered segments (1), (2), ..., (n) into interactive <span class="clause-seg" data-clause="k">
  // while preserving Markdown tables, block math, and lists inside passageText.
  function appendPassageWithClauses(container, passageText, evidenceClauses, reveal) {
    const evidenceSet = new Set(Array.isArray(evidenceClauses) ? evidenceClauses.map(Number) : []);
    const blocks = parseRichBlocks(passageText);

    blocks.forEach((block) => {
      if (block.type === 'math-block') {
        container.appendChild(createMathNode(block.tex, true, block.raw));
        return;
      }
      if (block.type === 'table') {
        container.appendChild(buildMarkdownTable(block.lines));
        return;
      }
      if (block.type === 'list') {
        const ul = el('ul', 'q-context-list');
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendRichText(li, itemText);
          ul.appendChild(li);
        });
        container.appendChild(ul);
        return;
      }

      const para = block.text;
      const pEl = el('p', 'passage-paragraph');
      const matches = [...para.matchAll(/\((\d+)\)\s*/g)];

      if (!matches.length) {
        appendRichText(pEl, para.trim());
        container.appendChild(pEl);
        return;
      }

      if (matches[0].index > 0) {
        appendRichText(pEl, para.slice(0, matches[0].index));
      }

      for (let i = 0; i < matches.length; i++) {
        const m = matches[i];
        const clauseNum = Number(m[1]);
        const bodyStart = m.index + m[0].length;
        const nextStart = i + 1 < matches.length ? matches[i + 1].index : para.length;
        const clauseBody = para.slice(bodyStart, nextStart);

        const segSpan = el('span', 'clause-seg');
        segSpan.dataset.clause = String(clauseNum);
        const isEvidence = Boolean(reveal && evidenceSet.has(clauseNum));
        if (isEvidence) {
          segSpan.classList.add('is-evidence');
        }

        segSpan.appendChild(el('span', 'clause-badge', `(${clauseNum})`));
        appendRichText(segSpan, clauseBody);

        if (isEvidence) {
          segSpan.appendChild(el('span', 'clause-evidence-tag', 'Căn cứ đáp án'));
        }

        pEl.appendChild(segSpan);
      }

      container.appendChild(pEl);
    });
  }

  function extractReferencedClauseNumbers(text) {
    const nums = new Set();
    const str = String(text || '');
    for (const m of str.matchAll(/(?:nhận định|câu|mốc)\s*\((\d+)\)/gi)) {
      nums.add(Number(m[1]));
    }
    return Array.from(nums);
  }

  function setPassageHoverHighlight(stageEl, clauseNums, active) {
    if (!stageEl || !clauseNums.length) return;
    const panel = stageEl.querySelector('.passage-panel');
    if (!panel) return;
    clauseNums.forEach((num) => {
      const seg = panel.querySelector(`.clause-seg[data-clause="${num}"]`);
      if (!seg) return;
      seg.classList.toggle('is-hover-ref', active);
      if (active && panel.scrollHeight > panel.clientHeight) {
        const segTop = seg.offsetTop - panel.offsetTop;
        if (segTop < panel.scrollTop || segTop > panel.scrollTop + panel.clientHeight - 60) {
          panel.scrollTo({ top: Math.max(0, segTop - 64), behavior: 'smooth' });
        }
      }
    });
  }



  function stripTrailingColon(str) {
    return String(str || '').trim().replace(/[:：]\s*$/, '').trim();
  }

  function extractLeadingBoldLabel(str) {
    const trimmed = String(str || '').trim();
    if (!trimmed) return null;

    // Markdown bold at start: **Label:** text OR **Label**: text
    let m = trimmed.match(/^\*\*([^*\n]{1,72}?)\s*[:：]\s*\*\*\s*([\s\S]+)$/);
    if (!m) {
      m = trimmed.match(/^\*\*([^*\n]{1,72}?)\*\*\s*[:：]\s*([\s\S]+)$/);
    }
    // HTML <strong> / <b> at start: <strong>Label:</strong> text OR <strong>Label</strong>: text
    if (!m) {
      m = trimmed.match(/^<(?:strong|b)>([^<\n]{1,72}?)\s*[:：]\s*<\/(?:strong|b)>\s*([\s\S]+)$/i);
    }
    if (!m) {
      m = trimmed.match(/^<(?:strong|b)>([^<\n]{1,72}?)<\/(?:strong|b)>\s*[:：]\s*([\s\S]+)$/i);
    }
    if (!m) return null;

    const label = stripTrailingColon(m[1]);
    const text = String(m[2] || '').trim();
    if (!label || !text) return null;
    return { label, text };
  }

  function resolveStimulusTaskItem(rawItem, idx, question) {
    // Priority 1: Explicit object { label, text } (also accepts badge/title, content)
    if (rawItem && typeof rawItem === 'object') {
      const text = String(rawItem.text !== undefined ? rawItem.text : (rawItem.content || '')).trim();
      const hasExplicitLabel =
        Object.prototype.hasOwnProperty.call(rawItem, 'label') ||
        Object.prototype.hasOwnProperty.call(rawItem, 'badge') ||
        Object.prototype.hasOwnProperty.call(rawItem, 'title');

      if (hasExplicitLabel) {
        const rawLabel = rawItem.label !== undefined
          ? rawItem.label
          : (rawItem.badge !== undefined ? rawItem.badge : rawItem.title);
        if (rawLabel === null || String(rawLabel).trim() === '') {
          return {
            mode: 'plain',
            label: null,
            indexText: String(idx + 1),
            listStyle: rawItem.listStyle || (question && question.taskListStyle) || 'bullet',
            text
          };
        }
        const label = stripTrailingColon(rawLabel);
        if (label) {
          return { mode: 'badge', label, indexText: String(idx + 1), text };
        }
      }

      const parsedFromObj = extractLeadingBoldLabel(text);
      if (parsedFromObj) {
        return { mode: 'badge', label: parsedFromObj.label, indexText: String(idx + 1), text: parsedFromObj.text };
      }
      if (question && typeof question.taskLabelPrefix === 'string' && question.taskLabelPrefix.trim()) {
        return { mode: 'badge', label: `${question.taskLabelPrefix.trim()} ${idx + 1}`, indexText: String(idx + 1), text };
      }
      return {
        mode: (question && question.taskListStyle === 'bullet') ? 'plain' : 'index',
        label: null,
        indexText: String(idx + 1),
        listStyle: (question && question.taskListStyle) || 'numbered',
        text
      };
    }

    // Priority 2: Auto-detect leading bold title with colon in plain string
    const str = String(rawItem || '').trim();
    const parsed = extractLeadingBoldLabel(str);
    if (parsed) {
      return { mode: 'badge', label: parsed.label, indexText: String(idx + 1), text: parsed.text };
    }

    // Priority 3: Question-level shared label prefix (optional) or neutral fallback
    if (question && typeof question.taskLabelPrefix === 'string' && question.taskLabelPrefix.trim()) {
      return { mode: 'badge', label: `${question.taskLabelPrefix.trim()} ${idx + 1}`, indexText: String(idx + 1), text: str };
    }

    return {
      mode: (question && question.taskListStyle === 'bullet') ? 'plain' : 'index',
      label: null,
      indexText: String(idx + 1),
      listStyle: (question && question.taskListStyle) || 'numbered',
      text: str
    };
  }

  window.Zincate.register('Utils.richText', {
    createMathNode,
    renderMathIn,
    isEscapedAt,
    findClosingDollar,
    findClosingDelimiter,
    findMatchingBeginEnd,
    appendRichText,
    splitTableRowCells,
    isTableSeparatorLine,
    parseTableAlignment,
    appendTableCellContent,
    buildMarkdownTable,
    parseRichBlocks,
    appendRichContent,
    buildPassageSourceElement,
    appendPassageWithClauses,
    extractReferencedClauseNumbers,
    setPassageHoverHighlight,
    extractLeadingBoldLabel,
    resolveStimulusTaskItem
  });
})();

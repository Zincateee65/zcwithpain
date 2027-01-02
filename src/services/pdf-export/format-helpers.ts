/* ==========================================================================
   Zincate PDF Export — Shared Text, KaTeX, Table & URL Formatting Helpers
   ========================================================================== */
import type { SubjectMeta } from '../../types/schema';

export const LETTERS = ['A', 'B', 'C', 'D'] as const;
export const TF_KEYS = ['a', 'b', 'c', 'd'] as const;

interface ZincateHelperWindow {
  Zincate?: {
    Utils?: {
      dom?: { escapeHtml?: (str: unknown) => string };
      format?: {
        formatScore?: (num: unknown) => string;
        sanitizeMathEscapes?: (text: unknown) => string;
        formatRubricLine?: (r: unknown) => string;
      };
      richText?: {
        resolveStimulusTaskItem?: (t: unknown, i: number, tf: unknown) => {
          mode: string;
          label: string | null;
          indexText: string;
          listStyle?: string;
          text: string;
        };
      };
    };
  };
  katex?: {
    renderToString?: (tex: string, opts: Record<string, unknown>) => string;
  };
}

const gw = (typeof window !== 'undefined' ? window : globalThis) as unknown as ZincateHelperWindow;

export function escapeHtml(str: unknown): string {
  const fn = gw.Zincate?.Utils?.dom?.escapeHtml;
  if (fn) return fn(str);
  return String(str === null || str === undefined ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function stripMarkupForLength(str: unknown): string {
  if (!str) return '';
  return String(str)
    .replace(/\$\$|\$|\\\(|\\\)|\\\[|\\\]/g, '')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/`/g, '')
    .trim();
}

export function formatScore(num: unknown): string {
  const fn = gw.Zincate?.Utils?.format?.formatScore;
  if (fn) return fn(num);
  const n = Number(num);
  if (!Number.isFinite(n)) return '0,00';
  return n.toFixed(2).replace('.', ',');
}

export function sanitizeMathEscapes(text: unknown): string {
  const fn = gw.Zincate?.Utils?.format?.sanitizeMathEscapes;
  if (fn) return fn(text);
  if (!text) return '';
  return String(text)
    .replace(/\t(?=ext\{)/g, '\\t').replace(/\t(?=imes\b)/g, '\\t')
    .replace(/\t(?=riangle\b)/g, '\\t').replace(/\t(?=an\b)/g, '\\t')
    .replace(/\t(?=heta\b)/g, '\\t').replace(/\f(?=rac\{)/g, '\\f');
}

export function generateExamCode(excludeCode?: string | null): string {
  const excl = excludeCode ? String(excludeCode) : null;
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = String(101 + Math.floor(Math.random() * 899));
    if (code !== excl) return code;
  }
  return String(101 + Math.floor(Math.random() * 899));
}

export function resolveAssetUrl(src: string): string {
  if (!src) return '';
  const trimmed = String(src).trim();
  if (/^(https?:|data:|file:|blob:)/i.test(trimmed)) return trimmed;
  try {
    return new URL(trimmed, document.baseURI).href;
  } catch {
    return trimmed;
  }
}

export function collectKatexLinkTags(): string[] {
  const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
  const tags: string[] = [];
  const seen = new Set<string>();
  links.forEach((lk) => {
    const href = lk.getAttribute('href') || (lk as HTMLLinkElement).href || '';
    if (!/katex/i.test(href)) return;
    const absHref = resolveAssetUrl(href);
    if (seen.has(absHref)) return;
    seen.add(absHref);
    tags.push(`<link rel="stylesheet" href="${escapeHtml(absHref)}" crossorigin="anonymous" />`);
  });
  return tags;
}

export function renderLatexSegment(tex: string, displayMode: boolean, rawFallback: string): string {
  if (gw.katex && typeof gw.katex.renderToString === 'function') {
    try {
      return gw.katex.renderToString(tex, {
        displayMode: Boolean(displayMode),
        throwOnError: false,
        strict: 'ignore'
      });
    } catch {
      // fallback below
    }
  }
  return `<span class="math-fallback">${escapeHtml(rawFallback)}</span>`;
}

export interface MathToken {
  tex: string;
  displayMode: boolean;
  raw: string;
}

export function maskMathTokens(rawStr: unknown): { masked: string; tokens: MathToken[] } {
  const tokens: MathToken[] = [];
  const input = sanitizeMathEscapes(rawStr);
  let out = '';
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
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

export function restoreMathTokens(html: string, tokens: MathToken[]): string {
  if (!tokens || !tokens.length) return html;
  return html.replace(/@@ZMATH(\d+)@@/g, (_, idxStr) => {
    const tok = tokens[Number(idxStr)];
    if (!tok) return '';
    return renderLatexSegment(tok.tex, tok.displayMode, tok.raw);
  });
}

export function formatInlinePlainMasked(str: string): string {
  let s = escapeHtml(str);
  s = s.replace(/`(\(\d{1,2}\))`/g, '<strong class="clause-ref">$1</strong>');
  s = s.replace(/`([^`]+)`/g, '$1');
  s = s.replace(/\*\*([^\n*](?:[^\n]*?[^\n*])?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^\s*](?:[^\n*]*?[^\s*])?)\*(?!\*)/g, '$1<em>$2</em>');
  s = s.replace(/\n/g, '<br>');
  return s;
}

export function formatPrintText(raw: unknown): string {
  if (!raw) return '';
  const { masked, tokens } = maskMathTokens(raw);
  return restoreMathTokens(formatInlinePlainMasked(masked), tokens);
}

function isPipeTableRow(line: string): boolean {
  const t = String(line || '').trim();
  return t.startsWith('|') && t.includes('|', 1);
}

function isPipeTableSeparator(line: string): boolean {
  const t = String(line || '').trim().replace(/^\||\|$/g, '');
  if (!t.includes('-')) return false;
  return t.split('|').every((cell) => /^:?-{2,}:?$/.test(cell.trim()));
}

function splitPipeTableCells(line: string): string[] {
  let t = String(line || '').trim();
  if (t.startsWith('|')) t = t.slice(1);
  if (t.endsWith('|')) t = t.slice(0, -1);
  return t.split('|').map((c) => c.trim());
}

export function formatRichBlock(raw: unknown, leadPrefixHtml?: string): string {
  if (!raw) return leadPrefixHtml ? `<div class="ctx-para">${leadPrefixHtml}</div>` : '';
  const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
  const blocks: { type: string; html: string }[] = [];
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
      const bodyRows: string[][] = [];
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
    blocks.push({ type: 'para', html: formatPrintText(cur) });
    i++;
  }

  if (!blocks.length) {
    return leadPrefixHtml ? `<div class="ctx-para">${leadPrefixHtml}</div>` : '';
  }

  if (leadPrefixHtml) {
    if (blocks[0].type === 'para') blocks[0].html = leadPrefixHtml + blocks[0].html;
    else blocks.unshift({ type: 'lead', html: leadPrefixHtml });
  }

  return blocks.map((b) => {
    if (b.type === 'table') return b.html;
    if (b.type === 'lead') return `<div class="ctx-para ctx-lead">${b.html}</div>`;
    return `<div class="ctx-para">${b.html}</div>`;
  }).join('\n  ');
}

export function compileMathInHtml(htmlStr: unknown): string {
  if (!htmlStr) return '';
  const { masked, tokens } = maskMathTokens(htmlStr);
  const fixedImgs = masked.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/gi, (_, pre, src, post) => {
    return pre + escapeHtml(resolveAssetUrl(src)) + post;
  });
  return restoreMathTokens(fixedImgs, tokens);
}

export function formatPassageText(raw: unknown): string {
  let s = formatPrintText(raw);
  s = s.replace(/(^|[\s\u00A0])(\(\d{1,2}\))(?=\s)/g, '$1<strong class="clause-num">$2</strong>');
  return s;
}

export function formatSourceLine(cluster: {
  source?: string;
  sourceTitle?: string;
  sourceOrg?: string;
  sourceDate?: string;
}): string {
  const raw = (cluster.source || '').trim();
  if (raw) {
    return /^nguồn\s*:/i.test(raw) ? raw : `Nguồn: ${raw}`;
  }
  const parts: string[] = [];
  if (cluster.sourceTitle) parts.push(cluster.sourceTitle.trim());
  const meta: string[] = [];
  if (cluster.sourceOrg) meta.push(cluster.sourceOrg.trim());
  if (cluster.sourceDate) meta.push(cluster.sourceDate.trim());
  if (meta.length) parts.push(`(${meta.join(', ')})`);
  return parts.length ? `Nguồn: ${parts.join(' ')}` : '';
}

function splitReadableLinesMasked(maskedStr: string): string[] {
  const rawLines = maskedStr.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  const out: string[] = [];
  rawLines.forEach((line) => {
    const safe = line.replace(/\b(VD|Ch|tr|St|PGS|GS|NXB|ĐHSP)\./gi, '$1@@DOT@@');
    const chunks = safe.split(/(?<=\.)\s+(?=[A-ZÀ-ỸĐ*]|@@ZMATH)/);
    chunks.forEach((c) => {
      const clean = c.replace(/@@DOT@@/g, '.').trim();
      if (clean) out.push(clean);
    });
  });
  return out;
}

export function formatMathSubpartsBlock(input: unknown, opts?: { splitLines?: boolean }): string {
  const splitLines = Boolean(opts?.splitLines);
  if (Array.isArray(input)) {
    const lines = input.map((x) => String(x || '').trim()).filter(Boolean);
    if (!lines.length) return '';
    return lines.map((ln) => `<div class="sol-line">${formatPrintText(ln)}</div>`).join('');
  }
  const raw = String(input == null ? '' : input).trim();
  if (!raw) return '';

  const { masked, tokens } = maskMathTokens(raw);
  const markerRe = /(?:^|[\s:;])\(([a-d]|[1-4]|i{1,3}|iv)\)\s+/g;
  const matches: { idx: number; label: string; contentStart: number }[] = [];
  let m: RegExpExecArray | null;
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

export function formatRubricLine(r: unknown): string {
  if (r && typeof r === 'object') {
    const obj = r as { part?: string; pts?: number; criteria?: string; desc?: string; text?: string };
    const partHtml = obj.part ? `<strong>${escapeHtml(String(obj.part).trim())}:</strong> ` : '';
    const descHtml = formatPrintText(obj.criteria || obj.desc || obj.text || '');
    const pts = obj.pts !== undefined && obj.pts !== null ? `${formatScore(obj.pts)} điểm` : '';
    if (!pts) return `${partHtml}${descHtml}`;
    return `<span class="mp-rubric-desc">${partHtml}${descHtml}</span> <span class="mp-rubric-pts">(${escapeHtml(pts)})</span>`;
  }
  const raw = String(r || '');
  const m = raw.match(/^(.*?)\s*\(([^()]*\bđiểm\b[^()]*)\)\s*\.?\s*$/i);
  if (!m) return formatPrintText(raw);
  return `<span class="mp-rubric-desc">${formatPrintText(m[1].trim())}</span> <span class="mp-rubric-pts">(${escapeHtml(m[2].trim())})</span>`;
}

export function resolveStimulusTaskItem(t: unknown, i: number, tf: unknown) {
  const fn = gw.Zincate?.Utils?.richText?.resolveStimulusTaskItem;
  if (fn) return fn(t, i, tf);
  if (t && typeof t === 'object') {
    const obj = t as { label?: string | null; listStyle?: string; text?: string };
    return {
      mode: obj.label ? 'badge' : 'plain',
      label: obj.label || null,
      indexText: String(i + 1),
      listStyle: obj.listStyle || 'bullet',
      text: String(obj.text || '')
    };
  }
  return { mode: 'index', label: null, indexText: String(i + 1), listStyle: 'numbered', text: String(t || '') };
}

export function buildDatasetBase(subject: Partial<SubjectMeta> | undefined, examData: Record<string, unknown> | undefined) {
  const subj = subject || {};
  const data = examData || {};
  const format = subj.format || 'objective';
  const cfg = subj.examConfig || { durationMin: 60, totalItems: 50, totalCommands: 50, unitLabel: 'câu' };
  const subjectCode = String(subj.code || 'HNUE').trim();
  const subjectTitle = String(subj.title || subj.shortTitle || 'Học phần').trim();
  const examCode = data.examCode ? String(data.examCode) : generateExamCode();
  const durationMin = Number(data.durationMin) > 0
    ? Math.round(Number(data.durationMin))
    : (Number(cfg.durationMin) > 0 ? Math.round(Number(cfg.durationMin)) : 60);
  const materialsNote = subj.examMaterialsNote
    || 'Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.';

  return {
    format,
    subjectId: subj.id || '',
    subjectCode,
    subjectTitle,
    examCode,
    durationMin,
    materialsNote,
    maxScore: Number(data.totalPoints || cfg.totalPoints || cfg.maxScore || 10),
    examTitle: String(data.title || ''),
    examMode: String(data.mode || ''),
    tfScoringScale: Array.isArray(cfg.tfScoringScale) ? cfg.tfScoringScale : null
  };
}

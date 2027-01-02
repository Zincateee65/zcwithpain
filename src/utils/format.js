/* ==========================================================================
   Zincate Shared Formatting Utilities
   Consolidates duplicate formatScore, formatTime, stripVietnamese,
   sanitizeMathEscapes, and formatRubricLine across the codebase.
   ========================================================================== */
(function () {
  'use strict';

  const domUtils = () => (window.Zincate && window.Zincate.Utils && window.Zincate.Utils.dom) || null;

  function fallbackEscapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatScore(num) {
    return Number(num || 0).toFixed(2).replace('.', ',');
  }

  function formatTime(sec) {
    const safeSec = Math.max(0, Number(sec) || 0);
    const m = Math.floor(safeSec / 60);
    const s = Math.floor(safeSec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stripVietnamese(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function sanitizeMathEscapes(text) {
    if (!text) return '';
    return String(text)
      .replace(/\t(?=ext\{)/g, '\\t')
      .replace(/\t(?=imes\b)/g, '\\t')
      .replace(/\t(?=riangle\b)/g, '\\t')
      .replace(/\t(?=an\b)/g, '\\t')
      .replace(/\t(?=heta\b)/g, '\\t')
      .replace(/\f(?=rac\{)/g, '\\f');
  }

  function formatRubricLine(r) {
    const esc = (domUtils() && domUtils().escapeHtml) ? domUtils().escapeHtml : fallbackEscapeHtml;
    if (r && typeof r === 'object') {
      const part = r.part ? `${String(r.part).trim()}: ` : '';
      const desc = String(r.criteria || r.desc || r.text || '').trim();
      const body = `${part}${desc}`;
      const pts = r.pts !== undefined && r.pts !== null ? `${formatScore(r.pts)} điểm` : '';
      if (!pts) return esc(body);
      return `<span class="mp-rubric-desc">${esc(body)}</span><span class="mp-rubric-pts">${esc(pts)}</span>`;
    }
    const raw = String(r || '');
    const m = raw.match(/^(.*?)\s*\(([^()]*\bđiểm\b[^()]*)\)\s*\.?\s*$/i);
    if (!m) return esc(raw);
    return `<span class="mp-rubric-desc">${esc(m[1].trim())}</span><span class="mp-rubric-pts">${esc(m[2].trim())}</span>`;
  }

  window.Zincate.register('Utils.format', {
    formatScore,
    formatTime,
    stripVietnamese,
    sanitizeMathEscapes,
    formatRubricLine
  });
})();

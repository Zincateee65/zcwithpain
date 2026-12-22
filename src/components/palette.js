/* ==========================================================================
   Zincate Question Navigation Palette Component (Flat + Grouped Sections)
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS } = window.Zincate.Config;
  const { el } = window.Zincate.Utils.dom;
  const {
    isTrueFalseItem, isPassageItem, isTrueFalseRevealed, isClusterRevealed,
    getItemCommandCount, getItemAnsweredCommandCount, getItemCorrectCommandCount, isItemFullyAnswered
  } = window.Zincate.Services.data;

  function buildPaletteButton(index, stateInfo, onClick) {
    const { isCurrent, isFlagged, status, subProgress } = stateInfo;
    const btn = el('button', 'pal-btn');
    btn.type = 'button';
    if (isCurrent) {
      btn.classList.add('current');
      btn.setAttribute('aria-current', 'step');
    }
    if (status === 'answered') btn.classList.add('answered');
    if (status === 'partial') btn.classList.add('partial');
    if (status === 'correct') btn.classList.add('correct');
    if (status === 'wrong') btn.classList.add('wrong');

    btn.appendChild(el('span', 'pal-num', String(index + 1)));

    let markChar = '';
    let statusLabel = 'Chưa trả lời';
    if (status === 'correct') {
      markChar = subProgress || '✓';
      statusLabel = 'Trả lời đúng';
    } else if (status === 'partial') {
      markChar = subProgress || '◐';
      statusLabel = `Đạt một phần (${subProgress || ''})`;
    } else if (status === 'wrong') {
      markChar = subProgress || '✕';
      statusLabel = 'Trả lời sai';
    } else if (status === 'answered') {
      markChar = subProgress || '•';
      statusLabel = 'Đã chọn đáp án';
    }

    if (markChar) {
      const markEl = el('span', 'pal-mark', markChar);
      markEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(markEl);
    }

    if (isFlagged) {
      const flagEl = el('span', 'pal-flag', '⚑');
      flagEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(flagEl);
    }

    const labelParts = [`Câu ${index + 1}`, statusLabel];
    if (isCurrent) labelParts.push('Đang xem');
    if (isFlagged) labelParts.push('Đã gắn cờ xem lại');
    btn.setAttribute('aria-label', labelParts.join(', '));

    btn.addEventListener('click', onClick);
    return btn;
  }

  function getPaletteItemStatus(item, ansVal, isReveal) {
    if (isTrueFalseItem(item)) {
      const total = getItemCommandCount(item);
      const answered = getItemAnsweredCommandCount(item, ansVal);
      if (isReveal) {
        const right = getItemCorrectCommandCount(item, ansVal);
        if (answered === 0 && right === 0) return { status: 'wrong', subProgress: `0/${total}` };
        if (right === total) return { status: 'correct', subProgress: `${right}/${total}` };
        if (right === 0) return { status: 'wrong', subProgress: `0/${total}` };
        return { status: 'partial', subProgress: `${right}/${total}` };
      }
      if (answered === 0) return { status: 'unanswered', subProgress: '' };
      if (answered < total) return { status: 'partial', subProgress: `${answered}/${total}` };
      return { status: 'answered', subProgress: `${answered}/${total}` };
    }

    const hasC = typeof ansVal === 'number';
    if (isReveal && hasC) {
      return { status: ansVal === item.correctIdx ? 'correct' : 'wrong', subProgress: '' };
    }
    return { status: hasC ? 'answered' : 'unanswered', subProgress: '' };
  }

  function renderPalette(containerEl, cfg) {
    const { items, currentIndex, answers, flagged, instant, submitted, isExamGrid, sections, onSelect } = cfg;
    containerEl.textContent = '';

    const renderRange = (startIdx, endIdx, gridParent) => {
      for (let i = startIdx; i < endIdx; i++) {
        const item = items[i];
        if (!item) continue;
        const ansVal = answers[item.q.id];
        const isReveal = isTrueFalseItem(item)
          ? isTrueFalseRevealed(item, ansVal, instant, submitted)
          : (isPassageItem(item)
            ? isClusterRevealed(items, item, answers, instant, submitted)
            : Boolean(submitted || (instant && typeof ansVal === 'number')));
        const st = getPaletteItemStatus(item, ansVal, isReveal);
        const btn = buildPaletteButton(i, {
          isCurrent: i === currentIndex,
          isFlagged: flagged.has(item.q.id),
          status: st.status,
          subProgress: st.subProgress
        }, () => onSelect(i));
        gridParent.appendChild(btn);
      }
    };

    if (Array.isArray(sections) && sections.length > 1) {
      let cursor = 0;
      sections.forEach((sec) => {
        const end = Math.min(items.length, cursor + sec.count);
        if (end <= cursor) return;
        const secBox = el('div', 'palette-section');
        secBox.appendChild(el('div', 'palette-section-title', sec.label));
        const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
        renderRange(cursor, end, grid);
        secBox.appendChild(grid);
        containerEl.appendChild(secBox);
        cursor = end;
      });
      if (cursor < items.length) {
        const secBox = el('div', 'palette-section');
        const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
        renderRange(cursor, items.length, grid);
        secBox.appendChild(grid);
        containerEl.appendChild(secBox);
      }
      return;
    }

    const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
    renderRange(0, items.length, grid);
    containerEl.appendChild(grid);
  }


  window.Zincate.register('Components.palette', {
    buildPaletteButton,
    getPaletteItemStatus,
    renderPalette
  });

})();

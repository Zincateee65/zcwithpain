/* ==========================================================================
   Zincate Accessible Modal & Pre-Submit Dialog Component
   ========================================================================== */
(function () {
  'use strict';

  const S = window.Zincate.State;
  const { $, el, getFocusableElements } = window.Zincate.Utils.dom;
  const { isTrueFalseItem, getItemCommandCount, getItemAnsweredCommandCount, isItemFullyAnswered } = window.Zincate.Services.data;
  const renderExamCurrent = (...a) => window.Zincate.Features.exam.ui.renderExamCurrent(...a);
  const renderPracticeCurrent = (...a) => window.Zincate.Features.practice.ui.renderPracticeCurrent(...a);

  function openSubmitCheckDialog(cfg) {
    const { modeTitle, items, answers, flagged, onJump, onConfirm } = cfg;
    const total = items.length;
    const incompleteEntries = [];
    const flaggedIndices = [];

    items.forEach((it, idx) => {
      const ans = answers[it.q.id];
      const totalCmd = getItemCommandCount(it);
      const ansCmd = getItemAnsweredCommandCount(it, ans);
      if (ansCmd < totalCmd) {
        incompleteEntries.push({
          idx,
          isTF: isTrueFalseItem(it),
          missingCmds: totalCmd - ansCmd,
          totalCmd
        });
      }
      if (flagged.has(it.q.id)) flaggedIndices.push(idx);
    });

    const completedCount = total - incompleteEntries.length;
    $('confirmSubmitTitle').textContent = modeTitle || 'Kiểm tra trước khi nộp bài';

    const body = $('confirmSubmitBody');
    body.textContent = '';

    const summaryP = el('p', '');
    summaryP.style.marginTop = '0';
    if (incompleteEntries.length > 0) {
      summaryP.textContent = `Bạn đã hoàn thành ${completedCount}/${total} câu — còn ${incompleteEntries.length} câu bỏ trống hoặc chưa chọn đủ ý. Nhấn vào số câu bên dưới để quay lại bổ sung:`;
    } else if (flaggedIndices.length > 0) {
      summaryP.textContent = `Bạn đã trả lời đủ ${total}/${total} câu, nhưng còn ${flaggedIndices.length} câu đang gắn cờ xem lại:`;
    } else {
      summaryP.textContent = `Bạn đã hoàn thành đầy đủ ${total}/${total} câu hỏi và không còn câu nào gắn cờ. Bạn có chắc chắn muốn nộp bài để chấm điểm ngay?`;
    }
    body.appendChild(summaryP);

    if (incompleteEntries.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu chưa hoàn thành (${incompleteEntries.length} câu):`));
      const chips = el('div', 'jump-chips');
      incompleteEntries.forEach((entry) => {
        const label = entry.isTF && entry.missingCmds < entry.totalCmd
          ? `Câu ${entry.idx + 1} (thiếu ${entry.missingCmds}/${entry.totalCmd} ý)`
          : `Câu ${entry.idx + 1}`;
        const chip = el('button', 'jump-chip', label);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới ${label}`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(entry.idx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    if (flaggedIndices.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu gắn cờ xem lại (${flaggedIndices.length} câu):`));
      const chips = el('div', 'jump-chips');
      flaggedIndices.forEach((qIdx) => {
        const chip = el('button', 'jump-chip', `⚑ Câu ${qIdx + 1}`);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới câu ${qIdx + 1} đang gắn cờ xem lại`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(qIdx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    S.ui.pendingSubmitAction = onConfirm;
    openModal('confirmSubmitModal');
  }


  function openConfirmModal(cfg) {
    const opts = cfg || {};
    const titleEl = $('appConfirmTitle');
    const bodyEl = $('appConfirmBody');
    const cancelBtn = $('btnAppConfirmCancel');
    const okBtn = $('btnAppConfirmOk');
    if (!titleEl || !bodyEl || !cancelBtn || !okBtn) {
      if (window.confirm(opts.message || 'Xác nhận thao tác?')) {
        if (typeof opts.onConfirm === 'function') opts.onConfirm();
      }
      return;
    }

    titleEl.textContent = opts.title || 'Xác nhận thao tác';
    bodyEl.textContent = '';
    const msgP = el('p', 'modal-confirm-msg', opts.message || 'Bạn có chắc chắn muốn tiếp tục?');
    bodyEl.appendChild(msgP);

    cancelBtn.textContent = opts.cancelLabel || 'Hủy';
    okBtn.textContent = opts.confirmLabel || 'Xác nhận';
    okBtn.className = opts.danger === false ? 'btn btn-primary' : 'btn btn-danger';

    S.ui.pendingConfirmAction = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;
    openModal('appConfirmModal');
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;
    S.ui.lastFocusedElement = document.activeElement;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.openModalEl === 'function') {
      window.ZINCATE_MOTION.openModalEl(modal);
    } else {
      modal.classList.remove('is-closing');
      modal.hidden = false;
      modal.classList.add('is-open');
    }
    S.ui.activeModalId = id;
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeModal(id, skipRestoreFocus) {
    const modal = $(id);
    if (!modal || (modal.hidden && !modal.classList.contains('is-open') && !modal.classList.contains('is-closing'))) return;
    if (id === 'appConfirmModal') S.ui.pendingConfirmAction = null;
    const prevFocus = S.ui.lastFocusedElement;
    if (S.ui.activeModalId === id) S.ui.activeModalId = null;
    const restoreFocus = () => {
      if (!skipRestoreFocus && prevFocus && typeof prevFocus.focus === 'function' && S.ui.activeModalId !== id) {
        prevFocus.focus();
      }
    };
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.closeModalEl === 'function') {
      window.ZINCATE_MOTION.closeModalEl(modal, restoreFocus);
    } else {
      modal.classList.remove('is-open', 'is-closing');
      modal.hidden = true;
      restoreFocus();
    }
  }


  window.Zincate.register('Components.modal', {
    openModal,
    closeModal,
    openSubmitCheckDialog,
    openConfirmModal
  });

})();

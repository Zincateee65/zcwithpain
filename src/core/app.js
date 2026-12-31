/* ==========================================================================
   Zincate Core Application Bootstrap & Global Event Wiring
   STRICT ZERO innerHTML policy.
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, getFocusableElements, announceSR } = window.Zincate.Utils.dom;
  const { renderMathIn } = window.Zincate.Utils.richText;
  const { SUBJECTS, isEssaySubject, isMathProofSubject, isTrueFalseItem, isPassageItem, isClusterComplete } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const toast = () => window.Zincate.Components.toast;
  const modal = () => window.Zincate.Components.modal;
  const subjectList = () => window.Zincate.Features.subjects.list;
  const subjectDashboard = () => window.Zincate.Features.subjects.dashboard;
  const practiceEngine = () => window.Zincate.Features.practice.engine;
  const practiceUi = () => window.Zincate.Features.practice.ui;
  const examEngine = () => window.Zincate.Features.exam.engine;
  const examUi = () => window.Zincate.Features.exam.ui;
  const reviewUi = () => window.Zincate.Features.review;
  const previewUi = () => window.Zincate.Features.preview;

  function applyTheme(theme, opts) {
    const isDark = theme === 'dark';
    const commitTheme = () => {
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      const moon = $('iconMoon');
      const sun = $('iconSun');
      if (moon && sun) {
        moon.hidden = false;
        sun.hidden = false;
      }
      const toggleBtn = $('btnThemeToggle');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isDark));
        toggleBtn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối');
      }
      S.globalSettings.theme = isDark ? 'dark' : 'light';
      storage().saveGlobalSettings();
    };
    if (opts && opts.animate && window.ZINCATE_THEME && typeof window.ZINCATE_THEME.transitionTheme === 'function') {
      window.ZINCATE_THEME.transitionTheme(commitTheme, { animate: true, toTheme: isDark ? 'dark' : 'light' });
    } else if (opts && opts.animate && window.ZINCATE_ATMOSPHERE && typeof window.ZINCATE_ATMOSPHERE.transitionTheme === 'function') {
      window.ZINCATE_ATMOSPHERE.transitionTheme(commitTheme, { animate: true, toTheme: isDark ? 'dark' : 'light' });
    } else if (opts && opts.animate && window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.transitionTheme === 'function') {
      window.ZINCATE_MOTION.transitionTheme(commitTheme, { animate: true });
    } else {
      commitTheme();
    }
  }

  function applyFontScale(scale, showFeedback) {
    const clamped = Math.max(0.84, Math.min(1.40, Number(Number(scale || 1).toFixed(2))));
    const pct = Math.round(clamped * 100);
    document.documentElement.style.setProperty('--quiz-font-scale', clamped);
    document.documentElement.style.setProperty('--font-scale', clamped);
    S.globalSettings.fontScale = clamped;
    storage().saveGlobalSettings();
    const resetBtn = $('btnFontReset');
    if (resetBtn) {
      resetBtn.textContent = clamped === 1 ? 'A' : `${pct}%`;
      resetBtn.title = `Cỡ chữ hiện tại: ${pct}% (bấm để đặt lại 100%)`;
      resetBtn.classList.toggle('is-scaled', clamped !== 1);
    }
    const decBtn = $('btnFontDec');
    const incBtn = $('btnFontInc');
    if (decBtn) decBtn.disabled = clamped <= 0.84;
    if (incBtn) incBtn.disabled = clamped >= 1.40;
    announceSR(`Tỉ lệ cỡ chữ: ${pct}%`);
    if (showFeedback && typeof toast().showToast === 'function') {
      toast().showToast(`Cỡ chữ: ${pct}%`, 'info');
    }
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncAllSegmentedIndicators === 'function') {
      window.requestAnimationFrame(() => window.ZINCATE_MOTION.syncAllSegmentedIndicators(true, true));
    }
  }


  function closestFromEvent(e, selector) {
    const t = e && e.target;
    const elem = t && t.nodeType === 1 ? t : (t ? t.parentElement : null);
    return elem && typeof elem.closest === 'function' ? elem.closest(selector) : null;
  }

  function bindEvents() {
    $('brandHome').addEventListener('click', () => {
      if (S.activeSubjectId && !S.isPreviewMode) {
        router().navigateHash(`#/${S.activeSubjectId}`);
      } else {
        router().navigateHash('#/');
      }
    });

    $('btnBackToSubjects').addEventListener('click', () => router().navigateHash('#/'));

    const lobbyFilterGroup = $('lobbyStatusFilter');
    if (lobbyFilterGroup) {
      lobbyFilterGroup.addEventListener('click', (e) => {
        const btn = closestFromEvent(e, '.seg-btn');
        if (!btn || !btn.dataset.lfilter) return;
        if (btn.dataset.lfilter === S.ui.lobbyFilter) return;
        S.ui.lobbyFilter = btn.dataset.lfilter;
        subjectList().renderSubjectsLobby({ fromFilter: true, animateCards: true });
      });
    }

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!S.activeSubjectId) return;
        const targetView = btn.dataset.view;
        router().navigateHash(targetView === 'dashboard' ? `#/${S.activeSubjectId}` : `#/${S.activeSubjectId}/${targetView}`);
      });
    });

    $('dashStartExam').addEventListener('click', () => S.activeSubjectId && router().navigateHash(`#/${S.activeSubjectId}/exam`));
    $('dashStartPractice').addEventListener('click', () => S.activeSubjectId && router().navigateHash(`#/${S.activeSubjectId}/practice`));
    $('dashReviewWrong').addEventListener('click', () => {
      if (!S.activeSubjectId) return;
      S.ui.reviewTab = 'wrong';
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b.dataset.rtab === 'wrong';
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      router().navigateHash(`#/${S.activeSubjectId}/review`);
    });

    $('btnClearHistory').addEventListener('click', () => {
      if (!S.activeSubjectId) return;
      modal().openConfirmModal({
        title: 'Xóa lịch sử thi thử',
        message: 'Xóa toàn bộ lịch sử các lần thi thử của môn này?',
        confirmLabel: 'Xóa lịch sử',
        onConfirm: () => {
          S.subjectState.examHistory = [];
          storage().saveSubjectState(S.activeSubjectId, S.subjectState);
          subjectDashboard().renderDashboard();
        }
      });
    });

    $('filterTopic').addEventListener('change', (e) => {
      practiceUi().populateSubFilter(e.target.value);
      practiceUi().updatePracticeMatchCount();
    });
    ['filterSub', 'filterType', 'filterDifficulty', 'filterCognitive', 'filterTag', 'filterStatus'].forEach((id) => {
      const node = $(id);
      if (node) node.addEventListener('change', () => practiceUi().updatePracticeMatchCount());
    });
    const filterSearchEl = $('filterSearch');
    if (filterSearchEl) {
      let pracSearchTimer = null;
      filterSearchEl.addEventListener('input', () => {
        if (pracSearchTimer) clearTimeout(pracSearchTimer);
        pracSearchTimer = setTimeout(() => {
          pracSearchTimer = null;
          practiceUi().updatePracticeMatchCount();
        }, 120);
      });
    }
    $('chkInstantFeedback').addEventListener('change', (e) => {
      S.subjectState.settings.instantFeedback = e.target.checked;
      storage().saveSubjectState(S.activeSubjectId, S.subjectState);
    });
    $('chkShufflePractice').addEventListener('change', (e) => {
      S.subjectState.settings.shufflePractice = e.target.checked;
      storage().saveSubjectState(S.activeSubjectId, S.subjectState);
    });

    $('btnStartPracticeSession').addEventListener('click', () => practiceEngine().startPracticeSession());
    $('btnPracResetFilter').addEventListener('click', () => {
      S.practice.active = false;
      router().updateMainSplitContainer(false);
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      practiceUi().updatePracticeMatchCount();
      storage().saveSessionDrafts();
    });
    $('btnPracSubmitBatch').addEventListener('click', () => practiceEngine().requestSubmitPracticeBatch());
    $('btnPracPrev').addEventListener('click', () => {
      if (S.practice.index > 0) {
        S.practice.index--;
        practiceUi().renderPracticeCurrent();
        storage().saveSessionDrafts();
        announceSR(`Câu ${S.practice.index + 1}`);
      }
    });
    $('btnPracNext').addEventListener('click', () => {
      if (S.practice.index < S.practice.items.length - 1) {
        S.practice.index++;
        practiceUi().renderPracticeCurrent();
        storage().saveSessionDrafts();
        announceSR(`Câu ${S.practice.index + 1}`);
      }
    });
    $('btnPracStar').addEventListener('click', () => {
      const item = S.practice.items[S.practice.index];
      if (!item) return;
      storage().toggleStar(item.q.id);
      practiceUi().renderPracticeCurrent();
    });
    $('btnPracFlag').addEventListener('click', () => {
      const item = S.practice.items[S.practice.index];
      if (!item) return;
      if (S.practice.flagged.has(item.q.id)) {
        S.practice.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ');
      } else {
        S.practice.flagged.add(item.q.id);
        announceSR('Đã gắn cờ câu hỏi');
      }
      practiceUi().renderPracticeCurrent();
      storage().saveSessionDrafts();
    });

    $('btnBeginExam').addEventListener('click', () => examEngine().beginMockExam());
    const setupPrintBtn = $('btnExamSetupPrintPdf');
    if (setupPrintBtn) setupPrintBtn.addEventListener('click', () => examUi().openObjectivePrintDialog());
    const activePrintBtn = $('btnExamActivePrintPdf');
    if (activePrintBtn) activePrintBtn.addEventListener('click', () => examUi().openObjectivePrintDialog());
    $('btnSubmitExam').addEventListener('click', () => examEngine().requestFinishMockExam());
    $('btnSubmitExamSide').addEventListener('click', () => examEngine().requestFinishMockExam());
    $('btnExamPrev').addEventListener('click', () => {
      if (S.exam.index > 0) {
        S.exam.index--;
        examUi().renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Câu ${S.exam.index + 1}`);
      }
    });
    $('btnExamNext').addEventListener('click', () => {
      if (S.exam.index < S.exam.items.length - 1) {
        S.exam.index++;
        examUi().renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Câu ${S.exam.index + 1}`);
      }
    });
    $('btnExamStar').addEventListener('click', () => {
      const item = S.exam.items[S.exam.index];
      if (!item) return;
      storage().toggleStar(item.q.id);
      examUi().renderExamCurrent();
    });
    $('btnExamFlag').addEventListener('click', () => {
      const item = S.exam.items[S.exam.index];
      if (!item) return;
      if (S.exam.flagged.has(item.q.id)) {
        S.exam.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ xem lại');
      } else {
        S.exam.flagged.add(item.q.id);
        announceSR('Đã gắn cờ xem lại');
      }
      examUi().renderExamCurrent();
      storage().saveSessionDrafts();
    });
    $('examReviewFilter').addEventListener('click', (e) => {
      const btn = closestFromEvent(e, '.seg-btn');
      if (!btn) return;
      S.exam.reviewFilter = btn.dataset.rfilter;
      $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('examReviewFilter'));
      }
      examUi().renderExamReviewList();
      storage().saveSessionDrafts();
    });

    $('reviewTabSwitch').addEventListener('click', (e) => {
      const btn = closestFromEvent(e, '.seg-btn');
      if (!btn) return;
      S.ui.reviewTab = btn.dataset.rtab;
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('reviewTabSwitch'));
      }
      reviewUi().renderReviewView();
    });
    $('reviewTopicFilter').addEventListener('change', () => reviewUi().renderReviewView());
    const reviewSearchEl = $('reviewSearchInput');
    if (reviewSearchEl) {
      let revSearchTimer = null;
      reviewSearchEl.addEventListener('input', () => {
        if (revSearchTimer) clearTimeout(revSearchTimer);
        revSearchTimer = setTimeout(() => {
          revSearchTimer = null;
          reviewUi().renderReviewView();
        }, 150);
      });
    }
    $('btnPracticeReviewSet').addEventListener('click', () => {
      const ids = reviewUi().getReviewPoolIds();
      if (!ids.length) { toast().showToast('Danh sách trống!'); return; }
      const qs = ids.map((id) => S.activeBank.qMap.get(id)).filter(Boolean);
      practiceEngine().startPracticeSession(qs, S.ui.reviewTab === 'wrong' ? 'Ôn lại câu làm sai' : 'Ôn lại câu đánh dấu sao');
      router().navigateHash(`#/${S.activeSubjectId}/practice`);
    });
    $('btnClearReviewSet').addEventListener('click', () => {
      const label = S.ui.reviewTab === 'wrong' ? 'câu làm sai' : 'câu đánh dấu sao';
      modal().openConfirmModal({
        title: 'Xóa danh sách ôn tập',
        message: `Xóa toàn bộ danh sách ${label}?`,
        confirmLabel: 'Xóa danh sách',
        onConfirm: () => {
          if (S.ui.reviewTab === 'wrong') S.subjectState.wrongPool = [];
          else S.subjectState.starred = [];
          storage().saveSubjectState(S.activeSubjectId, S.subjectState);
          router().updateNavBadge();
          reviewUi().renderReviewView();
        }
      });
    });

    // Preview Controls (Zero localStorage writes)
    $('previewModeSwitch').addEventListener('click', (e) => {
      const btn = closestFromEvent(e, '.seg-btn');
      if (!btn) return;
      S.preview.mode = btn.dataset.pmode;
      S.preview.submitted = false;
      S.preview.answers = {};
      previewUi().renderPreviewView();
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('previewModeSwitch'));
      }
    });
    $('btnPreviewSubmit').addEventListener('click', () => {
      S.preview.submitted = true;
      previewUi().renderPreviewView();
    });
    $('btnPreviewReset').addEventListener('click', () => {
      S.preview.submitted = false;
      S.preview.answers = {};
      previewUi().renderPreviewView();
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('previewModeSwitch'));
      }
      toast().showToast('Đã đặt lại mẫu xem trước');
    });
    $('btnPreviewExit').addEventListener('click', () => router().navigateHash('#/'));
    $('btnPreviewPrev').addEventListener('click', () => {
      if (S.preview.index > 0) {
        S.preview.index--;
        previewUi().renderPreviewView();
      }
    });
    $('btnPreviewNext').addEventListener('click', () => {
      if (S.preview.index < S.preview.items.length - 1) {
        S.preview.index++;
        previewUi().renderPreviewView();
      }
    });

    // Global Appearance & Modals
    $('btnThemeToggle').addEventListener('click', () => applyTheme(S.globalSettings.theme === 'dark' ? 'light' : 'dark', { animate: true }));
    $('btnFontDec').addEventListener('click', () => applyFontScale(S.globalSettings.fontScale - 0.08, true));
    $('btnFontReset').addEventListener('click', () => applyFontScale(1, true));
    $('btnFontInc').addEventListener('click', () => applyFontScale(S.globalSettings.fontScale + 0.08, true));

    $('btnConfirmSubmitNow').addEventListener('click', () => {
      const fn = S.ui.pendingSubmitAction;
      S.ui.pendingSubmitAction = null;
      modal().closeModal('confirmSubmitModal', true);
      if (typeof fn === 'function') fn();
    });

    const appConfirmOkBtn = $('btnAppConfirmOk');
    if (appConfirmOkBtn) {
      appConfirmOkBtn.addEventListener('click', () => {
        const fn = S.ui.pendingConfirmAction;
        S.ui.pendingConfirmAction = null;
        modal().closeModal('appConfirmModal', true);
        if (typeof fn === 'function') fn();
      });
    }

    $('btnBackupModal').addEventListener('click', () => modal().openModal('backupModal'));
    $('btnShortcuts').addEventListener('click', () => modal().openModal('shortcutsModal'));
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => modal().closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) modal().closeModal(bg.id);
      });
    });

    $('btnExportJson').addEventListener('click', () => storage().exportProgressJson());
    $('btnTriggerImport').addEventListener('click', () => $('inputImportJson').click());
    $('inputImportJson').addEventListener('change', (e) => {
      storage().importProgressJson(e.target.files[0]);
      e.target.value = '';
    });

    $('btnResetCurrentSubject').addEventListener('click', () => {
      if (!S.activeSubjectId) return;
      const targetId = S.activeSubjectId;
      const targetSubject = S.activeSubject;
      const code = targetSubject.code;
      modal().closeModal('backupModal', true);
      modal().openConfirmModal({
        title: `Đặt lại tiến độ ${code}`,
        message: `Xóa toàn bộ tiến độ học tập của môn ${code}?`,
        confirmLabel: 'Đặt lại tiến độ',
        onConfirm: () => {
          examEngine().pauseExamTimer();
          if (window.ZINCATE_ESSAY && typeof window.ZINCATE_ESSAY.stopTimer === 'function') {
            window.ZINCATE_ESSAY.stopTimer();
          }
          if (window.ZINCATE_MATH_PROOF && typeof window.ZINCATE_MATH_PROOF.stopTimer === 'function') {
            window.ZINCATE_MATH_PROOF.stopTimer();
          }
          storage().clearSubjectData(targetId);

          if (isEssaySubject(targetSubject) && window.ZINCATE_ESSAY) {
            if (typeof window.ZINCATE_ESSAY.resetRuntime === 'function') window.ZINCATE_ESSAY.resetRuntime();
            window.ZINCATE_ESSAY.saveEssayState(targetId, window.ZINCATE_ESSAY.defaultEssayState());
            window.ZINCATE_ESSAY.activate(targetSubject);
          } else if (isMathProofSubject(targetSubject) && window.ZINCATE_MATH_PROOF) {
            if (typeof window.ZINCATE_MATH_PROOF.resetRuntime === 'function') window.ZINCATE_MATH_PROOF.resetRuntime();
            window.ZINCATE_MATH_PROOF.saveState(targetId, window.ZINCATE_MATH_PROOF.defaultState());
            window.ZINCATE_MATH_PROOF.activate(targetSubject);
          } else {
            S.resetRuntimeSessions();
            S.subjectState = S.defaultSubjectState();
            storage().saveSubjectState(targetId, S.subjectState);
          }
          router().updateNavBadge();
          router().handleHashChange();
          toast().showToast(`Đã đặt lại tiến độ môn ${code}.`);
        }
      });
    });

    $('btnResetAllData').addEventListener('click', () => {
      modal().closeModal('backupModal', true);
      modal().openConfirmModal({
        title: 'Đặt lại toàn bộ tiến độ',
        message: 'Bạn có chắc chắn muốn xóa toàn bộ tiến độ của TẤT CẢ các môn học?',
        confirmLabel: 'Xóa toàn bộ',
        onConfirm: () => {
          examEngine().pauseExamTimer();
          if (window.ZINCATE_ESSAY) {
            if (typeof window.ZINCATE_ESSAY.resetRuntime === 'function') window.ZINCATE_ESSAY.resetRuntime();
            else if (typeof window.ZINCATE_ESSAY.stopTimer === 'function') window.ZINCATE_ESSAY.stopTimer();
          }
          if (window.ZINCATE_MATH_PROOF) {
            if (typeof window.ZINCATE_MATH_PROOF.resetRuntime === 'function') window.ZINCATE_MATH_PROOF.resetRuntime();
            else if (typeof window.ZINCATE_MATH_PROOF.stopTimer === 'function') window.ZINCATE_MATH_PROOF.stopTimer();
          }
          S.resetRuntimeSessions();
          S.subjectState = S.defaultSubjectState();
          S.activeSubjectId = null;
          S.activeSubject = null;
          S.activeBank = null;
          SUBJECTS.forEach((subj) => {
            storage().clearSubjectData(subj.id);
          });
          router().updateNavBadge();
          router().navigateHash('#/', { immediate: true });
          toast().showToast('Đã đặt lại toàn bộ tiến độ tất cả các môn.');
        }
      });
    });

    // Global Hash Router Listener
    window.addEventListener('hashchange', () => {
      if (S.router.suppressHashCount > 0 || S.router.suppressNextHashAvalanche) {
        if (S.router.suppressHashCount > 0) S.router.suppressHashCount--;
        if (!S.router.suppressHashCount) S.router.suppressNextHashAvalanche = false;
        router().handleHashChange();
        return;
      }
      const prevRoute = { view: S.currentRouteView, subjectId: S.activeSubjectId };
      const fx = window.ZINCATE_THEME || window.ZINCATE_ATMOSPHERE;
      if (fx && typeof fx.isRouteTransitionBusy === 'function' && fx.isRouteTransitionBusy() &&
          typeof fx.cancelRouteTransition === 'function') {
        fx.cancelRouteTransition({ commitPending: false });
      }
      router().handleHashChange();
      if (S.router.hasInitializedRoute &&
          (S.currentRouteView !== prevRoute.view || S.activeSubjectId !== prevRoute.subjectId) &&
          fx && typeof fx.canRunRouteTransition === 'function' && fx.canRunRouteTransition() &&
          typeof fx.runRouteReveal === 'function') {
        const direction = router().getRouteDirection(prevRoute, { view: S.currentRouteView, subjectId: S.activeSubjectId });
        fx.runRouteReveal({ direction });
      }
    });

    // Global Keyboard Navigation, Modal Focus Trap & Quiz Shortcuts
    document.addEventListener('keydown', (e) => {
      if (S.ui.activeModalId) {
        if (e.key === 'Escape') {
          e.preventDefault();
          modal().closeModal(S.ui.activeModalId);
          return;
        }
        if (e.key === 'Tab') {
          const modal = $(S.ui.activeModalId);
          const focusables = getFocusableElements(modal);
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      const tag = ((e.target && e.target.tagName) || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === '?') {
        e.preventDefault();
        modal().openModal('shortcutsModal');
        return;
      }

      if (S.activeSubject && isEssaySubject(S.activeSubject) && window.ZINCATE_ESSAY) {
        if (window.ZINCATE_ESSAY.handleKeydown(e, S.currentRouteView)) return;
      }
      if (S.activeSubject && isMathProofSubject(S.activeSubject) && window.ZINCATE_MATH_PROOF) {
        if (window.ZINCATE_MATH_PROOF.handleKeydown(e, S.currentRouteView)) return;
      }

      const inPractice = S.currentRouteView === 'practice' && S.practice.active;
      const inExam = S.currentRouteView === 'exam' && S.exam.status === 'active';
      const inPreview = S.currentRouteView === 'preview';
      if (!inPractice && !inExam && !inPreview) return;

      const currentItem = inPractice
        ? S.practice.items[S.practice.index]
        : (inExam ? S.exam.items[S.exam.index] : S.preview.items[S.preview.index]);

      const key = e.key.toLowerCase();

      // Numeric/Letter shortcuts apply only to MCQ / Passage MCQ items
      if (currentItem && !isTrueFalseItem(currentItem)) {
        let optIdx = -1;
        if (key === '1' || key === 'a') optIdx = 0;
        else if (key === '2' || key === 'b') optIdx = 1;
        else if (key === '3' || key === 'c') optIdx = 2;
        else if (key === '4' || key === 'd') optIdx = 3;

        if (optIdx !== -1) {
          e.preventDefault();
          if (inPractice) practiceEngine().handlePracticeChooseMcq(optIdx);
          else if (inExam) {
            S.exam.answers[currentItem.q.id] = optIdx;
            examUi().renderExamCurrent();
            storage().saveSessionDrafts();
            announceSR(`Đã chọn phương án ${LETTERS[optIdx]} cho câu ${S.exam.index + 1}`);
          } else if (inPreview && !S.preview.submitted) {
            const blocked = S.preview.mode === 'instant' && (
              isPassageItem(currentItem)
                ? isClusterComplete(S.preview.items, currentItem.q.clusterId, S.preview.answers)
                : typeof S.preview.answers[currentItem.q.id] === 'number'
            );
            if (!blocked) {
              S.preview.answers[currentItem.q.id] = optIdx;
              previewUi().renderPreviewView();
            }
          }
          return;
        }
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (inPractice && S.practice.index > 0) {
          S.practice.index--;
          practiceUi().renderPracticeCurrent();
          storage().saveSessionDrafts();
          announceSR(`Câu ${S.practice.index + 1}`);
        } else if (inExam && S.exam.index > 0) {
          S.exam.index--;
          examUi().renderExamCurrent();
          storage().saveSessionDrafts();
          announceSR(`Câu ${S.exam.index + 1}`);
        } else if (inPreview && S.preview.index > 0) {
          S.preview.index--;
          previewUi().renderPreviewView();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (inPractice && S.practice.index < S.practice.items.length - 1) {
          S.practice.index++;
          practiceUi().renderPracticeCurrent();
          storage().saveSessionDrafts();
          announceSR(`Câu ${S.practice.index + 1}`);
        } else if (inExam && S.exam.index < S.exam.items.length - 1) {
          S.exam.index++;
          examUi().renderExamCurrent();
          storage().saveSessionDrafts();
          announceSR(`Câu ${S.exam.index + 1}`);
        } else if (inPreview && S.preview.index < S.preview.items.length - 1) {
          S.preview.index++;
          previewUi().renderPreviewView();
        }
      } else if (key === 's' && !inPreview) {
        e.preventDefault();
        if (inPractice) $('btnPracStar').click();
        else if (inExam) $('btnExamStar').click();
      } else if (key === 'f' && !inPreview) {
        e.preventDefault();
        if (inPractice) $('btnPracFlag').click();
        else if (inExam) $('btnExamFlag').click();
      }
    });
  }

  function init() {
    storage().initStorage();
    if (window.ZINCATE_ESSAY) {
      window.ZINCATE_ESSAY.initHost({
        navigateHash: router().navigateHash,
        showToast: toast().showToast,
        updateNavBadge: router().updateNavBadge,
        openModal: modal().openModal,
        closeModal: modal().closeModal,
        openConfirmModal: modal().openConfirmModal
      });
    }
    if (window.ZINCATE_MATH_PROOF) {
      window.ZINCATE_MATH_PROOF.initHost({
        navigateHash: router().navigateHash,
        showToast: toast().showToast,
        updateNavBadge: router().updateNavBadge,
        openModal: modal().openModal,
        closeModal: modal().closeModal,
        openConfirmModal: modal().openConfirmModal
      });
    }
    applyTheme(S.globalSettings.theme);
    applyFontScale(S.globalSettings.fontScale);
    bindEvents();

    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    router().handleHashChange();
    window.requestAnimationFrame(() => {
      S.router.hasInitializedRoute = true;
    });

    console.info(
      '%c ZINCATE %c Multi-Subject Study Suite • COMM004 / COMM005 / POLI202 / POLI204 / MATH352A / MATH211A',
      'background:#1E3A5F;color:#FBF9F5;font-weight:700;padding:2px 6px;border-radius:3px;',
      'color:#64748B;font-weight:500;'
    );
  }

  window.Zincate.register('Core.app', {
    applyTheme,
    applyFontScale,
    bindEvents,
    init
  });

  init();

  window.addEventListener('load', () => {
    renderMathIn(document.getElementById('appRoot'));
  });

})();

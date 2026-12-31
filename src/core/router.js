/* ==========================================================================
   Zincate Core Hash Router & Subject Context Switcher
   Exposes window.ZINCATE_ROUTER = { navigateHash } for backward compatibility.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.Zincate.State;
  const { $, el } = window.Zincate.Utils.dom;
  const { SUBJECT_MAP, isSubjectReady, isSubjectDataLoaded, ensureSubjectDataLoaded, loadPreviewSamples, getPreviewSamples, hasPreviewSamples } = window.Zincate.Services.data;
  let routeLoadSeq = 0;
  const registry = () => window.Zincate.Core.engineRegistry;
  const toast = () => window.Zincate.Components.toast;
  const subjectList = () => window.Zincate.Features.subjects.list;
  const previewUi = () => window.Zincate.Features.preview;

  function toggleEssayDomMode(isEssay) {
    document.body.classList.toggle('is-essay-mode', Boolean(isEssay));
    const pairs = [
      ['view-dashboard', 'essayDashboardRoot'],
      ['view-practice', 'essayPracticeRoot'],
      ['view-exam', 'essayExamRoot'],
      ['view-review', 'essayReviewRoot']
    ];
    pairs.forEach(([viewId, rootId]) => {
      const viewEl = $(viewId);
      const essayRoot = $(rootId);
      if (!viewEl || !essayRoot) return;
      Array.from(viewEl.children).forEach((child) => {
        if (child.id === rootId) {
          child.hidden = !isEssay;
        } else {
          if (isEssay) {
            if (!child.dataset.objWasHidden) {
              child.dataset.objWasHidden = child.hidden ? '1' : '0';
            }
            child.hidden = true;
          } else {
            if (child.dataset.objWasHidden === '0') child.hidden = false;
            delete child.dataset.objWasHidden;
          }
        }
      });
    });
  }

  function updateNavBadge() {
    const badge = $('navReviewBadge');
    if (!badge) return;
    let total = 0;
    if (S.activeSubjectId && S.activeSubject) {
      total = registry().getEngineForSubject(S.activeSubject).getNavBadgeCount(S.activeSubject);
    }
    if (total > 0) {
      badge.textContent = String(total);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  function parseRouteFromHash(hashStr) {
    const raw = (hashStr || '#/').replace(/^#/, '');
    const clean = raw.replace(/^\/+|\/+$/g, '');
    if (!clean) return { view: 'subjects' };

    const parts = clean.split('/');
    if (parts[0] === 'preview' && parts[1]) {
      return { view: 'preview', subjectId: parts[1] };
    }

    const subjId = parts[0];
    const subView = parts[1] || 'dashboard';
    return { view: subView, subjectId: subjId };
  }

  function parseHashRoute() {
    return parseRouteFromHash(window.location.hash || '#/');
  }

  function isValidRouteTarget(parsed) {
    if (!parsed) return false;
    if (parsed.view === 'subjects') return true;
    if (parsed.view === 'preview') {
      const subj = SUBJECT_MAP.get(parsed.subjectId);
      return Boolean(subj && (hasPreviewSamples(parsed.subjectId) || !window.QUIZ_PREVIEW_SAMPLES));
    }
    const subj = SUBJECT_MAP.get(parsed.subjectId);
    const validSubViews = ['dashboard', 'practice', 'exam', 'review'];
    return Boolean(subj && validSubViews.includes(parsed.view) && isSubjectReady(subj));
  }

  function getRouteDirection(fromParsed, toParsed) {
    const depth = {
      subjects: 0,
      dashboard: 1,
      practice: 2,
      exam: 2,
      review: 2,
      preview: 2
    };
    const tabOrder = {
      dashboard: 0,
      practice: 1,
      exam: 2,
      review: 3,
      preview: 4
    };
    const fRank = Object.prototype.hasOwnProperty.call(depth, fromParsed && fromParsed.view) ? depth[fromParsed.view] : 0;
    const tRank = Object.prototype.hasOwnProperty.call(depth, toParsed && toParsed.view) ? depth[toParsed.view] : 0;
    if (tRank > fRank) return 'forward';
    if (tRank < fRank) return 'reverse';
    const fTab = Object.prototype.hasOwnProperty.call(tabOrder, fromParsed && fromParsed.view) ? tabOrder[fromParsed.view] : 0;
    const tTab = Object.prototype.hasOwnProperty.call(tabOrder, toParsed && toParsed.view) ? tabOrder[toParsed.view] : 0;
    if (tTab < fTab) return 'reverse';
    return 'forward';
  }

  function navigateHash(hashStr, opts) {
    const target = hashStr.startsWith('#') ? hashStr : `#${hashStr}`;
    const from = parseRouteFromHash(window.location.hash || '#/');
    const to = parseRouteFromHash(target);

    function commitNow() {
      if (window.location.hash === target) {
        handleHashChange();
      } else {
        S.router.suppressHashCount = (S.router.suppressHashCount || 0) + 1;
        S.router.suppressNextHashTransition = true;
        window.location.hash = target;
        window.setTimeout(() => {
          if (S.router.suppressHashCount > 0) S.router.suppressHashCount--;
          if (!S.router.suppressHashCount) S.router.suppressNextHashTransition = false;
        }, 160);
      }
    }

    const isSameRoute = from.view === to.view && (from.subjectId || null) === (to.subjectId || null);
    if ((opts && opts.immediate) || isSameRoute || !isValidRouteTarget(to)) {
      commitNow();
      return;
    }

    if (to.subjectId && to.view !== 'subjects' && to.view !== 'preview') {
      ensureSubjectDataLoaded(to.subjectId).catch(() => {});
    }

    const fx = window.ZINCATE_THEME || window.ZINCATE_ATMOSPHERE;
    if (fx && typeof fx.isRouteTransitionBusy === 'function' && fx.isRouteTransitionBusy()) {
      if (typeof fx.cancelRouteTransition === 'function') {
        fx.cancelRouteTransition({ commitPending: false });
      }
      commitNow();
      return;
    }
    if (fx && typeof fx.canRunRouteTransition === 'function' && fx.canRunRouteTransition() &&
        typeof fx.runRouteTransition === 'function') {
      const direction = getRouteDirection(from, to);
      const started = fx.runRouteTransition({
        direction,
        fromView: from.view,
        toView: to.view,
        onCover: commitNow
      });
      if (started) return;
    }

    commitNow();
  }

  function updateShellChrome(mode, subjectObj) {
    const brandHome = $('brandHome');
    const brandCourse = $('brandCourse');
    const brandSub = $('brandSub');
    const backBtn = $('btnBackToSubjects');
    const mainNav = $('mainNav');
    const navExamLabel = $('navExamLabel');
    const footerCourse = $('footerCourseLabel');
    const footerCourseSep = $('footerCourseSep');
    const resetSubBtn = $('btnResetCurrentSubject');

    if (mode === 'subjects') {
      document.title = 'Zincate · Thư viện ôn tập đa môn học';
      brandCourse.textContent = 'Thư viện ôn tập';
      brandSub.textContent = 'Hệ thống luyện thi đa môn học';
      brandHome.setAttribute('aria-label', 'Thư viện ôn tập đa môn học Zincate');
      backBtn.hidden = true;
      mainNav.hidden = true;
      if (footerCourse) {
        footerCourse.textContent = '';
        footerCourse.hidden = true;
      }
      if (footerCourseSep) footerCourseSep.hidden = true;
      if (resetSubBtn) resetSubBtn.hidden = true;
      toggleEssayDomMode(false);
      updateMainSplitContainer(false);
      return;
    }

    if (mode === 'preview' && subjectObj) {
      document.title = `Zincate · Xem trước ${subjectObj.code}`;
      brandCourse.textContent = `${subjectObj.code} (Demo)`;
      brandSub.textContent = `${subjectObj.title} • Xem trước UI/UX`;
      brandHome.setAttribute('aria-label', 'Về Thư viện chọn môn Zincate');
      backBtn.hidden = false;
      mainNav.hidden = true;
      if (footerCourse) {
        footerCourse.textContent = `Xem trước ${subjectObj.code}`;
        footerCourse.hidden = false;
      }
      if (footerCourseSep) footerCourseSep.hidden = false;
      if (resetSubBtn) resetSubBtn.hidden = true;
      return;
    }

    if (subjectObj) {
      document.title = `Zincate • ${subjectObj.title} (${subjectObj.code})`;
      brandCourse.textContent = subjectObj.code;
      brandSub.textContent = `${subjectObj.shortTitle} • ${subjectObj.subtitle}`;
      brandHome.setAttribute('aria-label', `Về trang tổng quan ${subjectObj.title} (${subjectObj.code})`);
      backBtn.hidden = false;
      mainNav.hidden = false;
      const navPracticeLabel = $('navPracticeLabel');
      const navReviewLabel = $('navReviewLabel');
      const labels = subjectObj.navLabels || {};
      const engine = registry().getEngineForSubject(subjectObj);
      if (navPracticeLabel) navPracticeLabel.textContent = labels.practice || 'Luyện theo Chương';
      navExamLabel.textContent = labels.exam || `Thi thử ${(subjectObj.examConfig && subjectObj.examConfig.totalItems) || 50} câu`;
      if (navReviewLabel) navReviewLabel.textContent = labels.review || 'Câu sai & Sao';
      toggleEssayDomMode(Boolean(engine && engine.usesCustomDom));
      if (footerCourse) {
        footerCourse.textContent = `${subjectObj.shortTitle} (${subjectObj.code})`;
        footerCourse.hidden = false;
      }
      if (footerCourseSep) footerCourseSep.hidden = false;
      if (resetSubBtn) {
        resetSubBtn.hidden = false;
        resetSubBtn.textContent = `Đặt lại tiến độ môn ${subjectObj.code}`;
      }
    }
  }

  function updateMainSplitContainer(hasSplit) {
    const mainEl = $('appRoot');
    if (mainEl) mainEl.classList.toggle('has-split-view', Boolean(hasSplit));
  }

  function deactivateCurrentSubject() {
    if (S.activeSubjectId && S.activeSubject && !S.isPreviewMode) {
      registry().getEngineForSubject(S.activeSubject).deactivate(S.activeSubject);
    }
    S.activeSubjectId = null;
    S.activeSubject = null;
    S.activeBank = null;
    S.resetRuntimeSessions();
  }

  function renderLoadErrorView(title, message, onRetry, showBackButton) {
    const viewEl = $('view-loading');
    if (!viewEl) return;
    viewEl.textContent = '';

    const shell = el('div', 'subject-loading-shell');
    const card = el('div', 'loading-status-card loading-error-card');
    card.setAttribute('role', 'alert');

    const copy = el('div', 'loading-status-copy');
    const meta = el('div', 'loading-status-meta');
    meta.appendChild(el('span', 'pill pill-neutral', 'Lỗi kết nối'));
    copy.appendChild(meta);
    copy.appendChild(el('h1', 'loading-status-title', title));
    copy.appendChild(el('p', 'muted loading-status-sub', message));

    const actions = el('div', 'loading-error-actions');
    const retryBtn = el('button', 'btn btn-primary', 'Thử lại');
    retryBtn.type = 'button';
    retryBtn.addEventListener('click', () => {
      if (typeof onRetry === 'function') onRetry();
    });
    actions.appendChild(retryBtn);

    if (showBackButton !== false) {
      const backBtn = el('button', 'btn btn-secondary', '← Về chọn môn');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () => navigateHash('#/', { immediate: true }));
      actions.appendChild(backBtn);
    }

    copy.appendChild(actions);
    card.appendChild(copy);
    shell.appendChild(card);
    viewEl.appendChild(shell);
    viewEl.setAttribute('aria-busy', 'false');
    activateViewSection('loading');
  }

  function renderSubjectLoadingView(subj) {
    const viewEl = $('view-loading');
    if (!viewEl) return;
    viewEl.textContent = '';

    const shell = el('div', 'subject-loading-shell');
    const statusCard = el('div', 'loading-status-card');
    statusCard.setAttribute('role', 'status');
    statusCard.setAttribute('aria-live', 'polite');

    const spinner = el('span', 'loading-spinner');
    spinner.setAttribute('aria-hidden', 'true');
    statusCard.appendChild(spinner);

    const copy = el('div', 'loading-status-copy');
    const topRow = el('div', 'loading-status-meta');
    topRow.appendChild(el('span', 'pill pill-neutral', subj.code));
    topRow.appendChild(el('span', 'loading-status-eyebrow', 'Đang tải dữ liệu học phần'));
    copy.appendChild(topRow);
    copy.appendChild(el('h1', 'loading-status-title', `Đang mở ${subj.title}...`));
    copy.appendChild(el('p', 'muted loading-status-sub', 'Đang nạp ngân hàng câu hỏi, ma trận đề thi và tài nguyên học liệu. Vui lòng chờ giây lát.'));
    statusCard.appendChild(copy);
    shell.appendChild(statusCard);

    const heroSkel = el('div', 'skeleton-hero-card');
    heroSkel.setAttribute('aria-hidden', 'true');
    const heroLeft = el('div', 'skeleton-hero-left');
    heroLeft.appendChild(el('div', 'skeleton-line is-eyebrow'));
    heroLeft.appendChild(el('div', 'skeleton-line is-title'));
    heroLeft.appendChild(el('div', 'skeleton-line is-title-short'));
    const btnRow = el('div', 'skeleton-btn-row');
    btnRow.appendChild(el('div', 'skeleton-pill is-lg'));
    btnRow.appendChild(el('div', 'skeleton-pill is-md'));
    heroLeft.appendChild(btnRow);
    heroSkel.appendChild(heroLeft);

    const heroRight = el('div', 'skeleton-hero-stats');
    for (let i = 0; i < 4; i++) {
      heroRight.appendChild(el('div', 'skeleton-stat'));
    }
    heroSkel.appendChild(heroRight);
    shell.appendChild(heroSkel);

    const gridSkel = el('div', 'skeleton-topics-grid');
    gridSkel.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) {
      const card = el('div', 'skeleton-topic-card');
      card.appendChild(el('div', 'skeleton-line is-chip'));
      card.appendChild(el('div', 'skeleton-line is-card-title'));
      card.appendChild(el('div', 'skeleton-line is-body'));
      card.appendChild(el('div', 'skeleton-line is-body-short'));
      gridSkel.appendChild(card);
    }
    shell.appendChild(gridSkel);

    viewEl.appendChild(shell);
  }

  function activateSubjectContext(subjectId) {
    const subj = SUBJECT_MAP.get(subjectId);
    if (!subj) return;
    const engine = registry().getEngineForSubject(subj);
    if (S.activeSubjectId === subjectId && S.activeSubject && (S.activeBank || engine.usesCustomDom)) return;

    deactivateCurrentSubject();

    S.activeSubjectId = subjectId;
    S.activeSubject = subj;
    S.isPreviewMode = false;
    engine.activate(subj);
    updateNavBadge();
  }

  function deactivateToLobby() {
    deactivateCurrentSubject();
    S.isPreviewMode = false;
    updateNavBadge();
  }

  function activateViewSection(viewName) {
    const activeEl = document.activeElement;
    const prevViewEl = activeEl && typeof activeEl.closest === 'function' ? activeEl.closest('.view') : null;
    S.currentRouteView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const isAct = b.dataset.view === viewName;
      b.classList.toggle('active', isAct);
      if (isAct) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');
    if (prevViewEl && prevViewEl !== target) {
      const appRoot = $('appRoot');
      if (appRoot && typeof appRoot.focus === 'function') {
        appRoot.focus({ preventScroll: true });
      }
    }
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncFocusMode === 'function') {
      window.ZINCATE_MOTION.syncFocusMode(viewName);
    }
  }

  function finishSubjectRoute(subj, viewName) {
    const loadingView = $('view-loading');
    if (loadingView) loadingView.setAttribute('aria-busy', 'false');
    activateSubjectContext(subj.id);
    updateShellChrome('subject', subj);
    activateViewSection(viewName);
    registry().getEngineForSubject(subj).renderView(subj, viewName);
    window.scrollTo({ top: 0 });
  }

  function handleHashChange() {
    const seq = ++routeLoadSeq;
    const parsed = parseHashRoute();

    if (parsed.view === 'subjects') {
      deactivateToLobby();
      updateShellChrome('subjects', null);
      activateViewSection('subjects');
      subjectList().renderSubjectsLobby();
      window.scrollTo({ top: 0 });
      return;
    }

    if (parsed.view === 'preview') {
      const subj = SUBJECT_MAP.get(parsed.subjectId);
      if (!subj) {
        toast().showToast('Không tìm thấy học phần xem trước.');
        navigateHash('#/', { immediate: true });
        return;
      }
      const startPreview = () => {
        const samples = getPreviewSamples(parsed.subjectId);
        if (!samples.length) {
          toast().showToast('Không tìm thấy mẫu xem trước cho học phần này.');
          navigateHash('#/', { immediate: true });
          return;
        }
        deactivateCurrentSubject();
        S.isPreviewMode = true;
        toggleEssayDomMode(false);
        updateMainSplitContainer(false);
        updateNavBadge();
        updateShellChrome('preview', subj);
        activateViewSection('preview');
        previewUi().initPreviewSession(subj, samples);
        window.scrollTo({ top: 0 });
      };

      if (hasPreviewSamples(parsed.subjectId)) {
        startPreview();
      } else {
        loadPreviewSamples()
          .then(() => {
            if (seq !== routeLoadSeq) return;
            startPreview();
          })
          .catch((err) => {
            if (seq !== routeLoadSeq) return;
            renderLoadErrorView(
              'Không thể tải mẫu xem trước',
              (err && err.message) || 'Lỗi mạng khi tải preview_samples.json.',
              () => handleHashChange(),
              true
            );
          });
      }
      return;
    }

    const subj = SUBJECT_MAP.get(parsed.subjectId);
    const validSubViews = ['dashboard', 'practice', 'exam', 'review'];
    if (!subj || !validSubViews.includes(parsed.view)) {
      toast().showToast('Đường dẫn môn học không hợp lệ.');
      navigateHash('#/', { immediate: true });
      return;
    }

    if (!isSubjectReady(subj)) {
      toast().showToast(`Học phần ${subj.code} đang chờ nạp ngân hàng câu hỏi. Hãy dùng chế độ Xem trước UI/UX!`);
      navigateHash('#/', { immediate: true });
      return;
    }

    if (isSubjectDataLoaded(subj.id)) {
      finishSubjectRoute(subj, parsed.view);
      return;
    }

    deactivateCurrentSubject();
    S.isPreviewMode = false;
    updateShellChrome('subject', subj);
    updateMainSplitContainer(false);
    const loadingView = $('view-loading');
    if (loadingView) loadingView.setAttribute('aria-busy', 'true');
    renderSubjectLoadingView(subj);
    activateViewSection('loading');
    window.scrollTo({ top: 0 });

    ensureSubjectDataLoaded(subj.id)
      .then(() => {
        if (seq !== routeLoadSeq) return;
        finishSubjectRoute(subj, parsed.view);
      })
      .catch((err) => {
        if (seq !== routeLoadSeq) return;
        renderLoadErrorView(
          `Không thể tải học phần ${subj.code}`,
          `Lỗi khi nạp dữ liệu ${subj.title}: ${(err && err.message) || 'Mất kết nối mạng'}.`,
          () => {
            const retrySeq = ++routeLoadSeq;
            if (loadingView) loadingView.setAttribute('aria-busy', 'true');
            renderSubjectLoadingView(subj);
            activateViewSection('loading');
            ensureSubjectDataLoaded(subj.id, { force: true })
              .then(() => {
                if (retrySeq !== routeLoadSeq) return;
                finishSubjectRoute(subj, parsed.view);
              })
              .catch(() => {
                if (retrySeq !== routeLoadSeq) return;
                toast().showToast('Tải lại không thành công. Vui lòng kiểm tra kết nối mạng.');
                renderLoadErrorView(
                  `Không thể tải học phần ${subj.code}`,
                  'Vẫn chưa thể nạp ngân hàng câu hỏi. Hãy kiểm tra kết nối rồi bấm Thử lại.',
                  () => handleHashChange(),
                  true
                );
              });
          },
          true
        );
      });
  }

  window.Zincate.register('Core.router', {
    toggleEssayDomMode,
    updateNavBadge,
    parseRouteFromHash,
    parseHashRoute,
    isValidRouteTarget,
    getRouteDirection,
    navigateHash,
    updateShellChrome,
    updateMainSplitContainer,
    activateSubjectContext,
    deactivateCurrentSubject,
    deactivateToLobby,
    renderSubjectLoadingView,
    renderLoadErrorView,
    activateViewSection,
    handleHashChange
  });

  window.ZINCATE_ROUTER = { navigateHash };
})();

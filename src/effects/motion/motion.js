/* ==========================================================================
   Zincate — Unified Motion & Micro-interactions Controller (Phase 1)
   Pure IIFE, zero dependencies, exposes window.ZINCATE_MOTION.
   - Manages visibilitychange ambient pause
   - Sticky header .is-scrolled toggle (passive scroll + rAF)
   - View Transitions API theme switching with cross-fade fallback
   - Sliding pill indicator for .segmented / .seg-control
   - One-time stats stagger & card filter stagger
   - Cancellable dropdown/drawer open & close (no max-height)
   - Snowflake button spin pulse
   ========================================================================== */
(function () {
  'use strict';

  var lobbyStatsDone = false;
  var themeSwitchRaf = null;
  var themeSwitchFallback = null;
  var segResizeTimer = null;
  var segMutRaf = null;
  var scrollRaf = null;
  var lastScrolled = null;
  var dropdownTimers = typeof WeakMap === 'function' ? new WeakMap() : null;
  var dropdownFallbackTimers = [];
  var stageStateMap = typeof WeakMap === 'function' ? new WeakMap() : null;
  var stageStateFallback = [];
  var spinTimer = null;
  var heroAmbientBound = false;
  var heroObserver = null;
  var heroVisible = true;
  var parallaxRaf = null;
  var pCurX = 0;
  var pCurY = 0;
  var pTgtX = 0;
  var pTgtY = 0;
  var heroElRef = null;

  var REDUCED_MOTION_KEY = 'zincate_v3_reduced_motion';
  var LEGACY_REDUCED_MOTION_KEY = 'zincate-reduced-motion';

  function getStorageSvc() {
    return window.Zincate && window.Zincate.Services && window.Zincate.Services.storage;
  }

  function readStoredReducedMotion() {
    var st = getStorageSvc();
    if (st && typeof st.getReducedMotion === 'function') return st.getReducedMotion();
    try {
      var v3 = window.localStorage.getItem(REDUCED_MOTION_KEY);
      if (v3 === '1' || v3 === '0') return v3 === '1';
      var leg = window.localStorage.getItem(LEGACY_REDUCED_MOTION_KEY);
      if (leg === '1' || leg === '0') return leg === '1';
      if (typeof window.matchMedia === 'function') {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
      return false;
    } catch (e) { return false; }
  }

  // Only reduce motion when user explicitly opts in via the in-app toggle
  function prefersReducedMotion() {
    return document.documentElement.classList.contains('motion-reduced');
  }

  function applyReducedMotion(enabled, persist) {
    var on = Boolean(enabled);
    document.documentElement.classList.toggle('motion-reduced', on);
    if (persist) {
      var st = getStorageSvc();
      if (st && typeof st.setReducedMotion === 'function') {
        st.setReducedMotion(on);
      } else {
        try { window.localStorage.setItem(REDUCED_MOTION_KEY, on ? '1' : '0'); } catch (e) {}
      }
    }
    if (on) {
      resetHeroParallax(true);
    }
    syncAllSegmentedIndicators(true, false);
    try {
      window.dispatchEvent(new CustomEvent('zincate:motion-change', { detail: { reduced: on } }));
    } catch (e) {}
    return on;
  }

  if (readStoredReducedMotion()) {
    document.documentElement.classList.add('motion-reduced');
  }

  function clearThemeSwitching() {
    if (themeSwitchRaf !== null) {
      window.cancelAnimationFrame(themeSwitchRaf);
      themeSwitchRaf = null;
    }
    if (themeSwitchFallback !== null) {
      window.clearTimeout(themeSwitchFallback);
      themeSwitchFallback = null;
    }
    document.documentElement.classList.remove('theme-switching');
  }

  /* ----------------------------------------------------------------------
     1. VISIBILITY / TAB BATTERY GUARD
     ---------------------------------------------------------------------- */
  function syncVisibilityPause() {
    var hidden = Boolean(document.hidden);
    document.documentElement.classList.toggle('motion-paused', hidden);
    if (hidden && document.documentElement.classList.contains('theme-switching')) {
      clearThemeSwitching();
    }
  }

  /* ----------------------------------------------------------------------
     2. STICKY HEADER SCROLL STATE
     ---------------------------------------------------------------------- */
  function isAnyRouteBusy() {
    return Boolean(
      (window.ZINCATE_THEME && typeof window.ZINCATE_THEME.isRouteTransitionBusy === 'function' && window.ZINCATE_THEME.isRouteTransitionBusy()) ||
      (window.ZINCATE_ATMOSPHERE && typeof window.ZINCATE_ATMOSPHERE.isRouteTransitionBusy === 'function' && window.ZINCATE_ATMOSPHERE.isRouteTransitionBusy())
    );
  }

  function getActiveHeroEl() {
    if (document.body && document.body.classList.contains('theme-xmas')) {
      var xh = document.getElementById('xmasHeroPanorama');
      if (xh && !xh.hidden) return xh;
    }
    if (document.body && document.body.classList.contains('atmo-active')) {
      var ah = document.getElementById('atmoHeroPanorama');
      if (ah) return ah;
    }
    return document.getElementById('atmoHeroPanorama') || document.getElementById('xmasHeroPanorama') || document.querySelector('[data-zincate-hero]');
  }

  function getScrollThreshold() {
    var lobbyView = document.getElementById('view-subjects');
    if (lobbyView && lobbyView.classList.contains('active')) {
      var hero = getActiveHeroEl() || lobbyView.querySelector('.lobby-masthead');
      if (hero && hero.offsetHeight > 0) {
        return Math.min(120, Math.max(24, Math.round(hero.offsetHeight * 0.32)));
      }
    }
    return 24;
  }

  function updateStickyHeader() {
    scrollRaf = null;
    var topbar = document.querySelector('.topbar');
    if (!topbar) return;
    var scrolled = window.scrollY > getScrollThreshold();
    if (scrolled !== lastScrolled) {
      lastScrolled = scrolled;
      topbar.classList.toggle('is-scrolled', scrolled);
    }
  }

  function scheduleStickyUpdate() {
    if (scrollRaf !== null) return;
    scrollRaf = window.requestAnimationFrame(updateStickyHeader);
  }

  function initStickyHeader() {
    window.addEventListener('scroll', scheduleStickyUpdate, { passive: true });
    window.addEventListener('resize', scheduleStickyUpdate, { passive: true });
    window.addEventListener('hashchange', function () {
      lastScrolled = null;
      if (isAnyRouteBusy()) {
        Promise.resolve().then(updateStickyHeader);
      } else {
        window.setTimeout(scheduleStickyUpdate, 80);
      }
    });
    updateStickyHeader();
  }

  /* ----------------------------------------------------------------------
     3. INSTANT THEME SWAP (zero repaint storm; Hero SVG & icon stay smooth)
     ---------------------------------------------------------------------- */
  function transitionTheme(applyFn, opts) {
    if (typeof applyFn !== 'function') return;
    var root = document.documentElement;
    clearThemeSwitching();
    root.classList.add('theme-switching');
    applyFn();
    // Commit new instant UI colors in this frame while Hero SVG opacity & toggle icon transition smoothly
    void root.offsetHeight;
    themeSwitchRaf = window.requestAnimationFrame(clearThemeSwitching);
    themeSwitchFallback = window.setTimeout(clearThemeSwitching, 120);
  }

  /* ----------------------------------------------------------------------
     4. SLIDING PILL INDICATOR (.segmented / .seg-control)
     ---------------------------------------------------------------------- */
  function syncSegmentedIndicator(container, opts) {
    if (!container || container.nodeType !== 1) return;
    var buttons = Array.prototype.slice.call(container.querySelectorAll('.seg-btn'));
    var activeBtn = container.querySelector('.seg-btn.active');

    if (!activeBtn || buttons.length === 0 || activeBtn.offsetWidth === 0 || activeBtn.offsetHeight === 0) {
      container.classList.remove('has-seg-indicator');
      return;
    }

    var ind = container.querySelector(':scope > .seg-indicator');
    var wasReady = Boolean(ind && ind.classList.contains('is-ready'));
    if (!ind) {
      ind = document.createElement('span');
      ind.className = 'seg-indicator';
      ind.setAttribute('aria-hidden', 'true');
      container.insertBefore(ind, container.firstChild);
    }

    var forceResize = Boolean(opts && opts.recomputeBase);
    var baseW = parseFloat(ind.dataset.baseWidth || '0');
    var baseH = parseFloat(ind.dataset.baseHeight || '0');
    var activeH = activeBtn.offsetHeight;

    if (!baseW || forceResize || Math.abs(activeH - baseH) > 1) {
      var totalW = 0;
      var visibleCount = 0;
      for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].offsetWidth > 0) {
          totalW += buttons[i].offsetWidth;
          visibleCount++;
        }
      }
      baseW = visibleCount > 0 ? Math.max(24, totalW / visibleCount) : activeBtn.offsetWidth;
      baseH = activeH;
      ind.dataset.baseWidth = String(baseW);
      ind.dataset.baseHeight = String(baseH);
      ind.style.width = baseW.toFixed(2) + 'px';
      ind.style.height = baseH + 'px';
    }

    var x = activeBtn.offsetLeft;
    var y = activeBtn.offsetTop;
    var scaleX = activeBtn.offsetWidth / baseW;
    var transformVal = 'translate3d(' + x + 'px, ' + y + 'px, 0) scaleX(' + scaleX.toFixed(4) + ')';
    if (ind.style.transform === transformVal && wasReady && !forceResize) {
      container.classList.add('has-seg-indicator');
      return;
    }
    var instant = Boolean(opts && opts.instant) || !wasReady || prefersReducedMotion();

    if (instant) {
      ind.classList.add('is-instant');
      ind.style.transform = transformVal;
      ind.classList.add('is-ready');
      container.classList.add('has-seg-indicator');
      // Double rAF so first paint commits before re-enabling transitions
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          ind.classList.remove('is-instant');
        });
      });
    } else {
      ind.classList.remove('is-instant');
      ind.style.transform = transformVal;
      ind.classList.add('is-ready');
      container.classList.add('has-seg-indicator');
    }
  }

  function syncAllSegmentedIndicators(instant, recomputeBase) {
    var groups = document.querySelectorAll('.segmented, .seg-control');
    for (var i = 0; i < groups.length; i++) {
      syncSegmentedIndicator(groups[i], { instant: Boolean(instant), recomputeBase: Boolean(recomputeBase) });
    }
  }

  function bindSegmentedObservers() {
    window.addEventListener('resize', function () {
      if (segResizeTimer !== null) window.clearTimeout(segResizeTimer);
      segResizeTimer = window.setTimeout(function () {
        segResizeTimer = null;
        syncAllSegmentedIndicators(true, true);
      }, 120);
    }, { passive: true });

    window.addEventListener('hashchange', function () {
      if (isAnyRouteBusy()) {
        Promise.resolve().then(function () {
          syncAllSegmentedIndicators(true, true);
        });
      } else {
        window.setTimeout(function () {
          syncAllSegmentedIndicators(true, true);
        }, 60);
      }
    });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () {
        syncAllSegmentedIndicators(true, true);
      });
    }

    var appRoot = document.getElementById('appRoot');
    if (appRoot && typeof MutationObserver === 'function') {
      var obs = new MutationObserver(function (mutations) {
        var changedGroups = [];
        var needsInitScan = false;
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (m.type === 'childList') {
            needsInitScan = true;
            continue;
          }
          if (m.type === 'attributes') {
            var t = m.target;
            if (!t || t.nodeType !== 1) continue;
            if (t.classList.contains('seg-indicator')) continue;
            if (t.classList.contains('seg-btn')) {
              var grp = t.closest ? t.closest('.segmented, .seg-control') : null;
              if (grp && changedGroups.indexOf(grp) === -1) changedGroups.push(grp);
              continue;
            }
            if (m.attributeName === 'hidden' || t.classList.contains('view')) {
              needsInitScan = true;
            }
          }
        }
        if (!needsInitScan && changedGroups.length === 0) return;
        if (segMutRaf !== null) return;
        segMutRaf = window.requestAnimationFrame(function () {
          segMutRaf = null;
          if (needsInitScan) {
            var groups = document.querySelectorAll('.segmented, .seg-control');
            for (var j = 0; j < groups.length; j++) {
              var ind = groups[j].querySelector(':scope > .seg-indicator');
              var ready = Boolean(ind && ind.classList.contains('is-ready') && groups[j].classList.contains('has-seg-indicator'));
              if (!ready) {
                syncSegmentedIndicator(groups[j], { instant: true, recomputeBase: true });
              }
            }
          }
          for (var k = 0; k < changedGroups.length; k++) {
            var g = changedGroups[k];
            var gInd = g.querySelector(':scope > .seg-indicator');
            var gReady = Boolean(gInd && gInd.classList.contains('is-ready') && g.classList.contains('has-seg-indicator'));
            syncSegmentedIndicator(g, { instant: !gReady, recomputeBase: !gReady });
          }
        });
      });
      obs.observe(appRoot, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'hidden']
      });
    }
  }

  /* ----------------------------------------------------------------------
     5. STATS ROW STAGGER (ONCE) & COURSE CARD FILTER STAGGER
     ---------------------------------------------------------------------- */
  function attachOneShotAnimationCleanup(el, cls, timeoutMs) {
    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      el.classList.remove(cls);
      el.removeEventListener('animationend', cleanup);
    }
    el.addEventListener('animationend', cleanup);
    window.setTimeout(cleanup, timeoutMs);
  }

  function animateLobbyStatsOnce(statsEl) {
    if (!statsEl || lobbyStatsDone) return;
    lobbyStatsDone = true;
    if (prefersReducedMotion()) return;
    var cells = statsEl.querySelectorAll('.kpi-cell');
    for (var i = 0; i < cells.length; i++) {
      cells[i].style.setProperty('--stagger-i', String(i));
      cells[i].classList.add('motion-stagger-enter');
      attachOneShotAnimationCleanup(cells[i], 'motion-stagger-enter', 420 + i * 60);
    }
  }

  function animateCardEntrance(gridEl) {
    if (!gridEl || prefersReducedMotion()) return;
    var cards = gridEl.querySelectorAll('.subject-card');
    for (var i = 0; i < cards.length; i++) {
      var idx = Math.min(i, 8);
      cards[i].style.setProperty('--stagger-i', String(idx));
      cards[i].classList.add('motion-card-enter');
      attachOneShotAnimationCleanup(cards[i], 'motion-card-enter', 420 + idx * 40);
    }
  }

  /* ----------------------------------------------------------------------
     6. CANCELLABLE DROPDOWN & DRAWER TRANSITIONS (no max-height)
     ---------------------------------------------------------------------- */
  function getDropTimer(el) {
    if (dropdownTimers) return dropdownTimers.get(el) || null;
    for (var i = 0; i < dropdownFallbackTimers.length; i++) {
      if (dropdownFallbackTimers[i].el === el) return dropdownFallbackTimers[i].id;
    }
    return null;
  }

  function setDropTimer(el, id) {
    if (dropdownTimers) {
      if (id === null) dropdownTimers.delete(el);
      else dropdownTimers.set(el, id);
      return;
    }
    for (var i = dropdownFallbackTimers.length - 1; i >= 0; i--) {
      if (dropdownFallbackTimers[i].el === el) dropdownFallbackTimers.splice(i, 1);
    }
    if (id !== null) dropdownFallbackTimers.push({ el: el, id: id });
  }

  function clearDropTimer(el) {
    var existing = getDropTimer(el);
    if (existing !== null) {
      window.clearTimeout(existing);
      setDropTimer(el, null);
    }
  }

  function openDropdown(el) {
    if (!el) return;
    clearDropTimer(el);
    el.classList.remove('is-closing');
    el.hidden = false;
    if (prefersReducedMotion()) {
      el.classList.add('is-open');
      return;
    }
    // Commit hidden=false initial frame before transitioning to .is-open
    void el.offsetWidth;
    el.classList.add('is-open');
  }

  function closeDropdown(el, onComplete) {
    if (!el) return;
    clearDropTimer(el);
    if (el.hidden && !el.classList.contains('is-open') && !el.classList.contains('is-closing')) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    if (prefersReducedMotion()) {
      el.classList.remove('is-open', 'is-closing');
      el.hidden = true;
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    el.classList.remove('is-open');
    el.classList.add('is-closing');
    var tid = window.setTimeout(function () {
      setDropTimer(el, null);
      el.classList.remove('is-closing');
      el.hidden = true;
      if (typeof onComplete === 'function') onComplete();
    }, 195);
    setDropTimer(el, tid);
  }

  /* ----------------------------------------------------------------------
     7. SNOWFLAKE BUTTON SPIN PULSE
     ---------------------------------------------------------------------- */
  function pulseSnowSpin(btnEl) {
    if (!btnEl || prefersReducedMotion()) return;
    if (spinTimer !== null) {
      window.clearTimeout(spinTimer);
      spinTimer = null;
    }
    btnEl.classList.remove('is-spinning');
    void btnEl.offsetWidth;
    btnEl.classList.add('is-spinning');
    function done() {
      btnEl.classList.remove('is-spinning');
      btnEl.removeEventListener('animationend', done);
      if (spinTimer !== null) {
        window.clearTimeout(spinTimer);
        spinTimer = null;
      }
    }
    btnEl.addEventListener('animationend', done);
    spinTimer = window.setTimeout(done, 460);
  }

  /* ----------------------------------------------------------------------
     8. PHASE 2 — FOCUS MODE, QUESTION SLIDE, PROGRESS, REVEAL & MODALS
     ---------------------------------------------------------------------- */
  function syncFocusMode(viewName) {
    if (!document.body) return;
    var activeName = viewName;
    if (!activeName) {
      var activeEl = document.querySelector('.view.active');
      if (activeEl && activeEl.id) {
        activeName = activeEl.id.replace(/^view-/, '');
      } else {
        var h = (window.location.hash || '').toLowerCase();
        if (h.indexOf('/practice') !== -1) activeName = 'practice';
        else if (h.indexOf('/exam') !== -1) activeName = 'exam';
        else if (h.indexOf('/review') !== -1) activeName = 'review';
        else if (h.indexOf('/preview') !== -1) activeName = 'preview';
        else activeName = 'subjects';
      }
    }
    var inFocus = activeName === 'practice' || activeName === 'exam' || activeName === 'review' || activeName === 'preview';
    document.body.classList.toggle('motion-focus-mode', inFocus);
  }

  function getStageMeta(stageEl) {
    if (stageStateMap) return stageStateMap.get(stageEl) || null;
    for (var i = 0; i < stageStateFallback.length; i++) {
      if (stageStateFallback[i].el === stageEl) return stageStateFallback[i].meta;
    }
    return null;
  }

  function setStageMeta(stageEl, meta) {
    if (stageStateMap) {
      if (meta === null) stageStateMap.delete(stageEl);
      else stageStateMap.set(stageEl, meta);
      return;
    }
    for (var i = stageStateFallback.length - 1; i >= 0; i--) {
      if (stageStateFallback[i].el === stageEl) stageStateFallback.splice(i, 1);
    }
    if (meta !== null) stageStateFallback.push({ el: stageEl, meta: meta });
  }

  function resetQuestionStage(stageEl) {
    if (!stageEl) return;
    setStageMeta(stageEl, null);
  }

  function animateQuestionTransition(stageEl, targetEl, meta) {
    if (!stageEl || !targetEl || !meta) return;
    var prev = getStageMeta(stageEl);
    setStageMeta(stageEl, {
      index: meta.index,
      qId: meta.qId,
      clusterId: meta.clusterId || null
    });
    if (prefersReducedMotion()) return;
    if (prev && prev.qId === meta.qId && prev.index === meta.index) return;
    if (meta.clusterOnly && prev && prev.clusterId && prev.clusterId === meta.clusterId) return;

    var cls = 'motion-q-enter';
    if (prev) {
      if (meta.index > prev.index) cls = 'motion-q-next';
      else if (meta.index < prev.index) cls = 'motion-q-prev';
    }
    targetEl.classList.remove('motion-q-next', 'motion-q-prev', 'motion-q-enter');
    void targetEl.offsetWidth;
    targetEl.classList.add(cls);
    attachOneShotAnimationCleanup(targetEl, cls, 280);
  }

  function setProgress(fillEl, ratio) {
    if (!fillEl) return;
    var clamped = Math.max(0, Math.min(1, Number(ratio) || 0));
    fillEl.classList.add('is-scaled');
    fillEl.style.setProperty('--progress-ratio', clamped.toFixed(4));
  }

  function revealGrid(wrapEl) {
    if (!wrapEl) return;
    if (prefersReducedMotion()) {
      wrapEl.classList.add('is-open');
      return;
    }
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        wrapEl.classList.add('is-open');
      });
    });
  }

  function openModalEl(modalEl) {
    openDropdown(modalEl);
  }

  function closeModalEl(modalEl, onDone) {
    closeDropdown(modalEl, onDone);
  }

  /* ----------------------------------------------------------------------
     9. PHASE 3 — HERO INTERSECTION OBSERVER & DESKTOP MICRO-PARALLAX
     ---------------------------------------------------------------------- */
  function isFinePointerDesktop() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function canRunHeroParallax() {
    var b = document.body;
    if (!heroVisible || document.hidden || prefersReducedMotion() || !isFinePointerDesktop() || !b || b.classList.contains('motion-focus-mode')) {
      return false;
    }
    var isAtmo = b.classList.contains('atmo-active') && !b.classList.contains('atmo-mode-static');
    var isXmas = b.classList.contains('theme-xmas') && !b.classList.contains('xmas-mode-static');
    return isAtmo || isXmas;
  }

  function applyParallaxVars(heroEl, x, y) {
    if (!heroEl) return;
    heroEl.style.setProperty('--px-far-x', (x * -3.5).toFixed(2) + 'px');
    heroEl.style.setProperty('--px-far-y', (y * -2.0).toFixed(2) + 'px');
    heroEl.style.setProperty('--px-near-x', (x * 7.5).toFixed(2) + 'px');
    heroEl.style.setProperty('--px-near-y', (y * 4.0).toFixed(2) + 'px');
  }

  function resetHeroParallax(immediate) {
    pTgtX = 0;
    pTgtY = 0;
    if (immediate) {
      if (parallaxRaf !== null) {
        window.cancelAnimationFrame(parallaxRaf);
        parallaxRaf = null;
      }
      pCurX = 0;
      pCurY = 0;
      if (heroElRef) {
        heroElRef.classList.remove('is-parallax-active');
        heroElRef.style.setProperty('--px-far-x', '0px');
        heroElRef.style.setProperty('--px-far-y', '0px');
        heroElRef.style.setProperty('--px-near-x', '0px');
        heroElRef.style.setProperty('--px-near-y', '0px');
      }
    } else {
      startParallaxLoop();
    }
  }

  function tickParallax() {
    parallaxRaf = null;
    if (!heroElRef) return;
    if (document.hidden || prefersReducedMotion() || !isFinePointerDesktop()) {
      resetHeroParallax(true);
      return;
    }
    pCurX += (pTgtX - pCurX) * 0.08;
    pCurY += (pTgtY - pCurY) * 0.08;
    if (Math.abs(pTgtX - pCurX) < 0.002 && Math.abs(pTgtY - pCurY) < 0.002) {
      pCurX = pTgtX;
      pCurY = pTgtY;
      applyParallaxVars(heroElRef, pCurX, pCurY);
      heroElRef.classList.remove('is-parallax-active');
      return;
    }
    heroElRef.classList.add('is-parallax-active');
    applyParallaxVars(heroElRef, pCurX, pCurY);
    parallaxRaf = window.requestAnimationFrame(tickParallax);
  }

  function startParallaxLoop() {
    if (parallaxRaf !== null || !heroElRef) return;
    heroElRef.classList.add('is-parallax-active');
    parallaxRaf = window.requestAnimationFrame(tickParallax);
  }

  function initHeroAmbient() {
    var heroEl = getActiveHeroEl();
    if (!heroEl) return;
    heroElRef = heroEl;
    heroAmbientBound = true;

    if (typeof IntersectionObserver === 'function') {
      if (heroObserver) {
        try { heroObserver.disconnect(); } catch (e) {}
      }
      heroObserver = new IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        var entry = entries[0];
        heroVisible = Boolean(entry.isIntersecting);
        heroEl.classList.toggle('is-hero-offscreen', !heroVisible);
        if (!heroVisible) {
          resetHeroParallax(true);
        }
      }, { threshold: 0.02, rootMargin: '40px 0px' });
      heroObserver.observe(heroEl);
    }

    if (heroEl.dataset.motionParallaxBound === '1') return;
    heroEl.dataset.motionParallaxBound = '1';

    heroEl.addEventListener('pointermove', function (ev) {
      if (ev.pointerType && ev.pointerType !== 'mouse') return;
      if (!canRunHeroParallax()) return;
      var rect = heroEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      var nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      var ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
      pTgtX = Math.max(-1, Math.min(1, nx));
      pTgtY = Math.max(-1, Math.min(1, ny));
      startParallaxLoop();
    }, { passive: true });

    heroEl.addEventListener('pointerleave', function () {
      resetHeroParallax(false);
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) resetHeroParallax(true);
    });
  }

  /* ----------------------------------------------------------------------
     INIT
     ---------------------------------------------------------------------- */
  function init() {
    syncVisibilityPause();
    syncFocusMode();
    document.addEventListener('visibilitychange', syncVisibilityPause);
    window.addEventListener('hashchange', function () {
      if (isAnyRouteBusy()) {
        Promise.resolve().then(function () { syncFocusMode(); });
      } else {
        window.setTimeout(function () { syncFocusMode(); }, 40);
      }
    });
    initStickyHeader();
    bindSegmentedObservers();
    window.requestAnimationFrame(function () {
      syncAllSegmentedIndicators(true, true);
      initHeroAmbient();
    });
  }

  const motionApi = {
    prefersReducedMotion: prefersReducedMotion,
    isReducedMotion: prefersReducedMotion,
    setReducedMotion: applyReducedMotion,
    transitionTheme: transitionTheme,
    syncSegmentedIndicator: syncSegmentedIndicator,
    syncAllSegmentedIndicators: syncAllSegmentedIndicators,
    animateLobbyStatsOnce: animateLobbyStatsOnce,
    animateCardEntrance: animateCardEntrance,
    openDropdown: openDropdown,
    closeDropdown: closeDropdown,
    pulseSnowSpin: pulseSnowSpin,
    updateStickyHeader: updateStickyHeader,
    syncFocusMode: syncFocusMode,
    animateQuestionTransition: animateQuestionTransition,
    resetQuestionStage: resetQuestionStage,
    setProgress: setProgress,
    revealGrid: revealGrid,
    openModalEl: openModalEl,
    closeModalEl: closeModalEl,
    cleanupOnce: attachOneShotAnimationCleanup,
    initHeroAmbient: initHeroAmbient
  };
  window.ZINCATE_MOTION = motionApi;
  if (window.Zincate && window.Zincate.register) {
    window.Zincate.register('Effects.motion', motionApi);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

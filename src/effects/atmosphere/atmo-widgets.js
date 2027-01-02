/* ==========================================================================
   Zincate Atmosphere — Theme Gallery Selector & Lobby Hero Mounting (v3)
   Pure DOM / SVG DOM (zero innerHTML, zero external raster assets).
   Preserves ZINCATE_THEME facade, keyboard navigation, ARIA states & focus.
   ========================================================================== */
(function (global) {
  'use strict';

  var NS = global.Zincate && global.Zincate.Effects && global.Zincate.Effects.atmosphere;
  if (!NS || !NS.config) return;
  var C = NS.config;
  var S = C.state;
  var H = C.helpers;
  var MODE_META = C.MODE_META;

  function createAtmosphereIcon(size) {
    var sz = String(size || 18);
    var svg = H.svgEl('svg', {
      viewBox: '0 0 20 20',
      width: sz,
      height: sz,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.7',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    H.svgEl('circle', { cx: '10', cy: '10', r: '7' }, svg);
    H.svgEl('path', { d: 'M10 3 A7 7 0 0 0 10 17 Z', fill: 'currentColor', stroke: 'none', opacity: '0.82' }, svg);
    H.svgEl('path', { d: 'M12.5 7.5l.6 1.2 1.2.6-1.2.6-.6 1.2-.6-1.2-1.2-.6 1.2-.6.6-1.2z', fill: 'currentColor', stroke: 'none' }, svg);
    return svg;
  }

  function createSnowflakeMenuIcon(size) {
    var sz = String(size || 18);
    var svg = H.svgEl('svg', {
      viewBox: '0 0 20 20',
      width: sz,
      height: sz,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.6',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    H.svgEl('path', { d: 'M10 2.5v15M3.5 6.2l13 7.6M16.5 6.2l-13 7.6' }, svg);
    H.svgEl('path', { d: 'M8 4.4L10 6l2-1.6M8 15.6L10 14l2 1.6' }, svg);
    return svg;
  }

  function createOffMenuIcon(size) {
    var sz = String(size || 18);
    var svg = H.svgEl('svg', {
      viewBox: '0 0 20 20',
      width: sz,
      height: sz,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.7',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    H.svgEl('circle', { cx: '10', cy: '10', r: '6.8', opacity: '0.68' }, svg);
    H.svgEl('line', { x1: '5.5', y1: '14.5', x2: '14.5', y2: '5.5', opacity: '0.68' }, svg);
    return svg;
  }

  function addGrad(defs, id, x1, y1, x2, y2, stops) {
    var g = H.svgEl('linearGradient', { id: id, x1: x1, y1: y1, x2: x2, y2: y2 }, defs);
    for (var i = 0; i < stops.length; i++) {
      H.svgEl('stop', {
        offset: stops[i][0],
        'stop-color': stops[i][1],
        'stop-opacity': stops[i][2] !== undefined ? String(stops[i][2]) : '1'
      }, g);
    }
    return g;
  }

  function addRadialGrad(defs, id, cx, cy, r, stops) {
    var g = H.svgEl('radialGradient', {
      id: id,
      cx: cx !== undefined ? String(cx) : '50%',
      cy: cy !== undefined ? String(cy) : '50%',
      r: r !== undefined ? String(r) : '50%'
    }, defs);
    for (var i = 0; i < stops.length; i++) {
      H.svgEl('stop', {
        offset: stops[i][0],
        'stop-color': stops[i][1],
        'stop-opacity': stops[i][2] !== undefined ? String(stops[i][2]) : '1'
      }, g);
    }
    return g;
  }

  /* Pure-DOM SVG ID namespacer so real Hero SVGs never collide with live DOM IDs */
  function namespaceSvgIds(svg, prefix, stripFilters) {
    if (!svg) return svg;
    svg.removeAttribute('id');
    var scrims = svg.querySelectorAll('.atmo-desktop-scrim');
    for (var sc = 0; sc < scrims.length; sc++) {
      if (scrims[sc].parentNode) scrims[sc].parentNode.removeChild(scrims[sc]);
    }
    var idNodes = svg.querySelectorAll('[id]');
    var map = {};
    for (var i = 0; i < idNodes.length; i++) {
      var oldId = idNodes[i].getAttribute('id');
      if (oldId) {
        var newId = prefix + oldId;
        map[oldId] = newId;
        idNodes[i].setAttribute('id', newId);
      }
    }
    var urlAttrs = ['fill', 'stroke', 'clip-path', 'mask', 'filter'];
    var all = svg.querySelectorAll('*');
    for (var j = 0; j < all.length; j++) {
      var el = all[j];
      for (var k = 0; k < urlAttrs.length; k++) {
        var attr = urlAttrs[k];
        var val = el.getAttribute(attr);
        if (!val || val.indexOf('url(#') === -1) continue;
        if (stripFilters && attr === 'filter') {
          el.removeAttribute('filter');
          continue;
        }
        var next = val.replace(/url\(#([^)]+)\)/g, function (m, ref) {
          return map[ref] ? ('url(#' + map[ref] + ')') : m;
        });
        if (next !== val) el.setAttribute(attr, next);
      }
    }
    return svg;
  }

  /* Real production Hero SVG previews for Atmo card (auto-switches Light <-> Dark via CSS) */
  function buildAtmoPreviewSvg() {
    var stage = document.createElement('div');
    stage.className = 'atmo-pack-stage';
    var sc = NS.scenes || (global.Zincate && global.Zincate.Effects &&
      global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.scenes);
    if (sc && typeof sc.createLightHeroSvg === 'function' && typeof sc.createDarkHeroSvg === 'function') {
      var ltSvg = sc.createLightHeroSvg({ idPrefix: 'atmoPvLt_', viewBox: '610 -8 650 364' });
      namespaceSvgIds(ltSvg, 'pvAtmoLt_', false);
      ltSvg.setAttribute('class', 'atmo-pack-svg atmo-pv-light');
      ltSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      stage.appendChild(ltSvg);

      var dkSvg = sc.createDarkHeroSvg({ idPrefix: 'atmoPvDk_', viewBox: '610 -8 650 364' });
      namespaceSvgIds(dkSvg, 'pvAtmoDk_', false);
      dkSvg.setAttribute('class', 'atmo-pack-svg atmo-pv-dark');
      dkSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      stage.appendChild(dkSvg);
    }
    return stage;
  }

  /* Hydrate real Xmas Hero SVGs lazily once seasonal.scenes is registered */
  function hydrateXmasPreview(stage) {
    if (!stage || stage.getAttribute('data-xmas-preview') === 'ready') return;
    var xSc = global.Zincate && global.Zincate.Effects &&
      global.Zincate.Effects.seasonal && global.Zincate.Effects.seasonal.scenes;
    if (!xSc || typeof xSc.createLightHeroSvg !== 'function' || typeof xSc.createDarkHeroSvg !== 'function') return;
    try {
      var ltSvg = xSc.createLightHeroSvg();
      if (ltSvg) {
        namespaceSvgIds(ltSvg, 'xmasPvLt_', true);
        ltSvg.setAttribute('viewBox', '615 6 640 350');
        ltSvg.setAttribute('class', 'atmo-pack-svg atmo-pv-light');
        ltSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      }
      var dkSvg = xSc.createDarkHeroSvg();
      if (dkSvg) {
        namespaceSvgIds(dkSvg, 'xmasPvDk_', true);
        dkSvg.setAttribute('viewBox', '505 8 680 348');
        dkSvg.setAttribute('class', 'atmo-pack-svg atmo-pv-dark');
        dkSvg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      }
      if (ltSvg || dkSvg) {
        stage.textContent = '';
        if (ltSvg) stage.appendChild(ltSvg);
        if (dkSvg) stage.appendChild(dkSvg);
        stage.setAttribute('data-xmas-preview', 'ready');
      }
    } catch (e) { /* keep fallback silently */ }
  }

  /* Real production Hero SVG previews for Xmas card (lazy-hydrated with graceful fallback) */
  function buildXmasPreviewSvg() {
    var stage = document.createElement('div');
    stage.className = 'atmo-pack-stage';
    stage.setAttribute('data-xmas-preview', 'pending');
    hydrateXmasPreview(stage);
    if (stage.getAttribute('data-xmas-preview') !== 'ready') {
      // Minimal fallback replaced automatically when xmas-scenes.js registers
      var svg = H.svgEl('svg', {
        'class': 'atmo-pack-svg',
        viewBox: '0 0 160 100',
        preserveAspectRatio: 'xMidYMid slice',
        'aria-hidden': 'true',
        focusable: 'false'
      });
      H.svgEl('rect', { x: 0, y: 0, width: 160, height: 100, fill: '#122638' }, svg);
      H.svgEl('path', { d: 'M0 72 Q50 56 100 68 Q130 60 160 66 L160 100 L0 100 Z', fill: '#e6eff6' }, svg);
      H.svgEl('polygon', { points: '80,26 56,74 104,74', fill: '#15523b' }, svg);
      stage.appendChild(svg);
      global.setTimeout(function () { hydrateXmasPreview(stage); }, 0);
    }
    return stage;
  }

  function getThemeMgr() {
    return global.ZINCATE_THEME || null;
  }

  function closeMenu(returnFocus) {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    S.toggleBtnEl.setAttribute('aria-expanded', 'false');
    var motion = global.ZINCATE_MOTION;
    if (motion && typeof motion.closeDropdown === 'function') {
      motion.closeDropdown(S.modeMenuEl, function () {
        if (returnFocus && S.toggleBtnEl.getAttribute('aria-expanded') !== 'true') {
          S.toggleBtnEl.focus();
        }
      });
    } else {
      S.modeMenuEl.classList.remove('is-open', 'is-closing');
      S.modeMenuEl.hidden = true;
      if (returnFocus) S.toggleBtnEl.focus();
    }
  }

  function hasSeenThemeHint() {
    var storageSvc = global.Zincate && global.Zincate.Services && global.Zincate.Services.storage;
    if (storageSvc && typeof storageSvc.getThemeHintSeen === 'function') {
      return storageSvc.getThemeHintSeen();
    }
    return H.safeGetLocal(C.THEME_HINT_SEEN_KEY) === '1';
  }

  function syncThemeHintPosition() {
    if (!S.themeHintEl || S.themeHintEl.hidden || !S.toggleWrapEl || !S.toggleBtnEl) return;
    var wrapRect = S.toggleWrapEl.getBoundingClientRect();
    var vw = global.innerWidth || document.documentElement.clientWidth || 1280;
    var hintWidth = Math.min(276, vw - 24);
    S.themeHintEl.style.width = hintWidth + 'px';

    var desiredLeft = vw > 640
      ? (wrapRect.right + 6 - hintWidth)
      : (wrapRect.left + wrapRect.width / 2 - hintWidth / 2);
    var clampedLeft = Math.max(12, Math.min(vw - 12 - hintWidth, desiredLeft));

    S.themeHintEl.style.left = Math.round(clampedLeft - wrapRect.left) + 'px';
    S.themeHintEl.style.right = 'auto';

    var arrowEl = S.themeHintEl.querySelector('.atmo-theme-hint-arrow');
    if (arrowEl) {
      var btnCenterX = wrapRect.left + wrapRect.width / 2;
      var arrowLeft = Math.max(16, Math.min(hintWidth - 26, Math.round(btnCenterX - clampedLeft - 5)));
      arrowEl.style.left = arrowLeft + 'px';
    }
  }

  function dismissThemeHint(persist) {
    if (S.themeHintTimer) {
      global.clearTimeout(S.themeHintTimer);
      S.themeHintTimer = null;
    }
    if (persist !== false) {
      var storageSvc = global.Zincate && global.Zincate.Services && global.Zincate.Services.storage;
      if (storageSvc && typeof storageSvc.setThemeHintSeen === 'function') {
        storageSvc.setThemeHintSeen(true);
      } else {
        H.safeSetLocal(C.THEME_HINT_SEEN_KEY, '1');
      }
    }
    if (S.toggleBtnEl) {
      S.toggleBtnEl.classList.remove('has-theme-hint');
    }
    if (!S.themeHintEl) return;
    var el = S.themeHintEl;
    S.themeHintEl = null;
    if (H.isReducedMotionActive()) {
      if (el.parentNode) el.parentNode.removeChild(el);
      return;
    }
    el.classList.remove('is-open');
    el.classList.add('is-closing');
    global.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 180);
  }

  function injectThemeHint() {
    if (hasSeenThemeHint() || !S.toggleWrapEl || !S.toggleBtnEl || document.getElementById('atmoThemeHint')) {
      return;
    }
    S.toggleBtnEl.classList.add('has-theme-hint');

    var hint = document.createElement('div');
    hint.id = 'atmoThemeHint';
    hint.className = 'atmo-theme-hint';
    hint.setAttribute('role', 'status');
    hint.setAttribute('aria-live', 'polite');
    hint.setAttribute('aria-label', 'Thông báo đổi giao diện');
    hint.hidden = true;

    var arrow = document.createElement('span');
    arrow.className = 'atmo-theme-hint-arrow';
    arrow.setAttribute('aria-hidden', 'true');

    var bodyBtn = document.createElement('button');
    bodyBtn.type = 'button';
    bodyBtn.className = 'atmo-theme-hint-body';

    var title = document.createElement('span');
    title.className = 'atmo-theme-hint-title';
    title.textContent = 'Đổi giao diện tại đây';

    var desc = document.createElement('span');
    desc.className = 'atmo-theme-hint-desc';
    desc.textContent = 'Nhấn để chọn chủ đề Atmo, Giáng sinh hoặc tắt hiệu ứng.';

    bodyBtn.appendChild(title);
    bodyBtn.appendChild(desc);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'atmo-theme-hint-close';
    closeBtn.setAttribute('aria-label', 'Đóng thông báo đổi giao diện');
    closeBtn.setAttribute('title', 'Đóng');
    closeBtn.textContent = '✕';

    bodyBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      dismissThemeHint(true);
      openMenu();
    });

    closeBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      dismissThemeHint(true);
      if (S.toggleBtnEl) S.toggleBtnEl.focus();
    });

    hint.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        dismissThemeHint(true);
        if (S.toggleBtnEl) S.toggleBtnEl.focus();
      }
    });

    hint.appendChild(arrow);
    hint.appendChild(bodyBtn);
    hint.appendChild(closeBtn);

    S.toggleWrapEl.appendChild(hint);
    S.themeHintEl = hint;

    S.themeHintTimer = global.setTimeout(function () {
      S.themeHintTimer = null;
      if (hasSeenThemeHint() || !S.themeHintEl || H.isPrinting() ||
          (S.toggleBtnEl && S.toggleBtnEl.getAttribute('aria-expanded') === 'true')) {
        return;
      }
      S.themeHintEl.hidden = false;
      syncThemeHintPosition();
      if (H.isReducedMotionActive()) {
        if (S.themeHintEl) S.themeHintEl.classList.add('is-open');
      } else {
        global.requestAnimationFrame(function () {
          global.requestAnimationFrame(function () {
            if (S.themeHintEl) S.themeHintEl.classList.add('is-open');
          });
        });
      }
    }, 500);
  }

  function openMenu() {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    dismissThemeHint(true);
    var pendingXmas = S.modeMenuEl.querySelector('.atmo-pack-stage[data-xmas-preview="pending"]');
    if (pendingXmas) hydrateXmasPreview(pendingXmas);
    syncMenuState();
    // Dynamically anchor popover directly beneath toggle button on narrow mobile screens
    if ((global.innerWidth || 1280) <= 640 && typeof S.toggleBtnEl.getBoundingClientRect === 'function') {
      var rect = S.toggleBtnEl.getBoundingClientRect();
      var topPx = Math.max(56, Math.round(rect.bottom + 8));
      S.modeMenuEl.style.setProperty('--atmo-menu-top', topPx + 'px');
    } else {
      S.modeMenuEl.style.removeProperty('--atmo-menu-top');
    }
    var motion = global.ZINCATE_MOTION;
    if (motion && typeof motion.openDropdown === 'function') {
      motion.openDropdown(S.modeMenuEl);
    } else {
      S.modeMenuEl.classList.remove('is-closing');
      S.modeMenuEl.hidden = false;
      S.modeMenuEl.classList.add('is-open');
    }
    S.toggleBtnEl.setAttribute('aria-expanded', 'true');
    var active = S.modeMenuEl.querySelector('.atmo-pack-card[aria-checked="true"]') ||
                 S.modeMenuEl.querySelector('.atmo-mode-option');
    if (active) active.focus();
  }

  function syncMenuState() {
    var tm = getThemeMgr();
    var activePack = tm ? tm.getPack() : 'atmosphere';
    var activeMode = tm ? tm.getMode() : S.mode;
    var meta = MODE_META[activeMode] || MODE_META.full;
    var packLabel = activePack === 'xmas' ? 'Giáng sinh' : 'Khí quyển';

    if (S.toggleBtnEl) {
      var wantIcon = activeMode === 'off' ? 'off' : activePack;
      if (S.toggleBtnEl.getAttribute('data-icon-kind') !== wantIcon) {
        S.toggleBtnEl.setAttribute('data-icon-kind', wantIcon);
        S.toggleBtnEl.textContent = '';
        if (wantIcon === 'xmas') S.toggleBtnEl.appendChild(createSnowflakeMenuIcon(18));
        else if (wantIcon === 'off') S.toggleBtnEl.appendChild(createOffMenuIcon(18));
        else S.toggleBtnEl.appendChild(createAtmosphereIcon(18));
      }
      var titleText = activeMode === 'off'
        ? 'Chủ đề giao diện: Đang tắt (Gốc)'
        : ('Chủ đề: ' + packLabel + ' • ' + meta.label);
      S.toggleBtnEl.setAttribute('title', titleText);
      S.toggleBtnEl.setAttribute('aria-label', 'Chọn chủ đề giao diện (' + titleText + ')');
    }
    if (S.modeMenuEl) {
      var pOpts = S.modeMenuEl.querySelectorAll('.atmo-mode-option[data-theme-pack]');
      for (var p = 0; p < pOpts.length; p++) {
        var pOpt = pOpts[p];
        var pSel = pOpt.getAttribute('data-theme-pack') === activePack && activeMode !== 'off';
        pOpt.setAttribute('aria-checked', pSel ? 'true' : 'false');
        var pChk = pOpt.querySelector('.atmo-mode-check');
        if (pChk) pChk.textContent = pSel ? '✓' : '';
        var pBadge = pOpt.querySelector('.atmo-pack-badge');
        if (pBadge) pBadge.textContent = pSel ? 'Đang sử dụng' : '';
      }
      var opts = S.modeMenuEl.querySelectorAll('.atmo-mode-option[data-atmo-mode]');
      for (var i = 0; i < opts.length; i++) {
        var opt = opts[i];
        var val = opt.getAttribute('data-atmo-mode');
        var isSel = val === activeMode;
        opt.setAttribute('aria-checked', isSel ? 'true' : 'false');
      }
      var redOpt = S.modeMenuEl.querySelector('.atmo-mode-option[data-motion-toggle="reduced"]');
      if (redOpt) {
        var redOn = H.isInAppReducedMotion();
        redOpt.setAttribute('aria-checked', redOn ? 'true' : 'false');
      }
    }
  }

  function injectModeControl() {
    if (document.getElementById('atmoToggleWrap')) {
      S.toggleWrapEl = document.getElementById('atmoToggleWrap');
      S.toggleBtnEl = document.getElementById('atmoToggleBtn');
      S.modeMenuEl = document.getElementById('atmoModeMenu');
      syncMenuState();
      return;
    }

    var themeBtn = document.getElementById('btnThemeToggle');
    var parent = themeBtn ? themeBtn.parentNode : document.querySelector('.topbar-actions');
    if (!parent) return;

    var wrap = document.createElement('div');
    wrap.id = 'atmoToggleWrap';
    wrap.className = 'atmo-toggle-wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'atmoToggleBtn';
    btn.className = 'icon-btn atmo-toggle-btn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'atmoModeMenu');
    btn.appendChild(createAtmosphereIcon(18));

    var menu = document.createElement('div');
    menu.id = 'atmoModeMenu';
    menu.className = 'atmo-mode-menu atmo-theme-gallery';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Chủ đề & hiệu ứng giao diện');
    menu.hidden = true;

    // 1. Gallery Header
    var head = document.createElement('div');
    head.className = 'atmo-gallery-head';
    var headEyebrow = document.createElement('span');
    headEyebrow.className = 'atmo-mode-section-label atmo-gallery-eyebrow';
    headEyebrow.textContent = 'Giao diện';
    var headSub = document.createElement('span');
    headSub.className = 'atmo-gallery-sub';
    headSub.textContent = 'Chọn không gian học tập';
    head.appendChild(headEyebrow);
    head.appendChild(headSub);
    menu.appendChild(head);

    // 2. 2-Card Theme Pack Preview Grid
    var grid = document.createElement('div');
    grid.className = 'atmo-pack-grid';
    var packs = [
      { key: 'atmosphere', title: 'Atmo', sub: 'Nhà kính · Đài thiên văn', buildArt: buildAtmoPreviewSvg },
      { key: 'xmas', title: 'Xmas', sub: 'Làng tuyết · Đêm Noel', buildArt: buildXmasPreviewSvg }
    ];
    for (var pk = 0; pk < packs.length; pk++) {
      (function (item) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'atmo-mode-option atmo-pack-card';
        card.setAttribute('role', 'menuitemradio');
        card.setAttribute('data-theme-pack', item.key);
        card.setAttribute('aria-checked', 'false');

        var artWrap = document.createElement('span');
        artWrap.className = 'atmo-pack-art';
        artWrap.appendChild(item.buildArt());

        var badge = document.createElement('span');
        badge.className = 'atmo-pack-badge';
        badge.setAttribute('aria-hidden', 'true');
        artWrap.appendChild(badge);

        var chk = document.createElement('span');
        chk.className = 'atmo-mode-check atmo-pack-check';
        chk.setAttribute('aria-hidden', 'true');
        artWrap.appendChild(chk);

        var meta = document.createElement('span');
        meta.className = 'atmo-pack-meta';
        var tMain = document.createElement('span');
        tMain.className = 'atmo-pack-title';
        tMain.textContent = item.title;
        var tSub = document.createElement('span');
        tSub.className = 'atmo-pack-caption';
        tSub.textContent = item.sub;
        meta.appendChild(tMain);
        meta.appendChild(tSub);

        card.appendChild(artWrap);
        card.appendChild(meta);
        card.addEventListener('click', function () {
          var tm = getThemeMgr();
          if (tm && typeof tm.setPack === 'function') tm.setPack(item.key, true);
          closeMenu(true);
        });
        grid.appendChild(card);
      })(packs[pk]);
    }
    menu.appendChild(grid);

    var divPack = document.createElement('div');
    divPack.className = 'atmo-mode-divider';
    divPack.setAttribute('role', 'separator');
    menu.appendChild(divPack);

    // 3. Intensity Segmented Controls (Đầy đủ / Tĩnh / Tắt)
    var intGroup = document.createElement('div');
    intGroup.className = 'atmo-intensity-group';
    var modeLabel = document.createElement('div');
    modeLabel.className = 'atmo-mode-section-label';
    modeLabel.textContent = 'Mức hiệu ứng';
    intGroup.appendChild(modeLabel);

    var segRow = document.createElement('div');
    segRow.className = 'atmo-intensity-row';
    var keys = ['full', 'static', 'off'];
    for (var i = 0; i < keys.length; i++) {
      (function (key) {
        var opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'atmo-mode-option atmo-intensity-btn';
        opt.setAttribute('role', 'menuitemradio');
        opt.setAttribute('data-atmo-mode', key);
        opt.setAttribute('aria-checked', key === S.mode ? 'true' : 'false');
        opt.setAttribute('title', MODE_META[key].sub);
        opt.textContent = MODE_META[key].label;

        opt.addEventListener('click', function () {
          var tm = getThemeMgr();
          if (tm && typeof tm.setMode === 'function') {
            tm.setMode(key, true);
          } else if (NS.controller && typeof NS.controller.setMode === 'function') {
            NS.controller.setMode(key, true);
          }
          closeMenu(true);
        });
        segRow.appendChild(opt);
      })(keys[i]);
    }
    intGroup.appendChild(segRow);
    menu.appendChild(intGroup);

    var divider = document.createElement('div');
    divider.className = 'atmo-mode-divider';
    divider.setAttribute('role', 'separator');
    menu.appendChild(divider);

    // 4. Separate Accessibility Switch: Reduced Motion
    var redBtn = document.createElement('button');
    redBtn.type = 'button';
    redBtn.className = 'atmo-mode-option atmo-motion-row';
    redBtn.setAttribute('role', 'menuitemcheckbox');
    redBtn.setAttribute('data-motion-toggle', 'reduced');
    redBtn.setAttribute('aria-checked', H.isInAppReducedMotion() ? 'true' : 'false');

    var redTextBox = document.createElement('span');
    redTextBox.className = 'atmo-motion-copy';
    var redMain = document.createElement('span');
    redMain.className = 'atmo-motion-label';
    redMain.textContent = 'Giảm chuyển động';
    var redSub = document.createElement('span');
    redSub.className = 'atmo-mode-option-sub';
    redSub.textContent = 'Tắt hiệu ứng động & chuyển cảnh';
    redTextBox.appendChild(redMain);
    redTextBox.appendChild(redSub);

    var swTrack = document.createElement('span');
    swTrack.className = 'atmo-switch-track';
    swTrack.setAttribute('aria-hidden', 'true');
    var swThumb = document.createElement('span');
    swThumb.className = 'atmo-switch-thumb';
    swTrack.appendChild(swThumb);

    redBtn.appendChild(redTextBox);
    redBtn.appendChild(swTrack);
    redBtn.addEventListener('click', function () {
      var nextVal = !H.isInAppReducedMotion();
      if (global.ZINCATE_MOTION && typeof global.ZINCATE_MOTION.setReducedMotion === 'function') {
        global.ZINCATE_MOTION.setReducedMotion(nextVal, true);
      } else {
        document.documentElement.classList.toggle('motion-reduced', nextVal);
      }
      syncMenuState();
      H.announce(nextVal ? 'Đã bật giảm chuyển động' : 'Đã tắt giảm chuyển động');
    });
    menu.appendChild(redBtn);

    wrap.appendChild(btn);
    wrap.appendChild(menu);

    if (themeBtn && themeBtn.nextSibling) {
      parent.insertBefore(wrap, themeBtn.nextSibling);
    } else {
      parent.appendChild(wrap);
    }

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu(false);
      else openMenu();
    });

    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        openMenu();
      }
    });

    menu.addEventListener('keydown', function (ev) {
      var items = Array.prototype.slice.call(menu.querySelectorAll('.atmo-mode-option'));
      var idx = items.indexOf(document.activeElement);
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeMenu(true);
      } else if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
        var cur = items[idx];
        if (!cur) return;
        var delta = ev.key === 'ArrowRight' ? 1 : -1;
        if (cur.hasAttribute('data-theme-pack')) {
          ev.preventDefault();
          var pItems = Array.prototype.slice.call(menu.querySelectorAll('.atmo-pack-card'));
          var pi = pItems.indexOf(cur);
          pItems[(pi + delta + pItems.length) % pItems.length].focus();
        } else if (cur.hasAttribute('data-atmo-mode')) {
          ev.preventDefault();
          var mItems = Array.prototype.slice.call(menu.querySelectorAll('.atmo-intensity-btn'));
          var mi = mItems.indexOf(cur);
          mItems[(mi + delta + mItems.length) % mItems.length].focus();
        }
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        items[0].focus();
      } else if (ev.key === 'End') {
        ev.preventDefault();
        items[items.length - 1].focus();
      }
    });

    document.addEventListener('click', function (ev) {
      if (btn.getAttribute('aria-expanded') === 'true' && !wrap.contains(ev.target)) {
        closeMenu(false);
      }
    });

    S.toggleWrapEl = wrap;
    S.toggleBtnEl = btn;
    S.modeMenuEl = menu;
    syncMenuState();
    injectThemeHint();
  }

  function syncHeroCopy() {
    var isDark = H.readThemeMode();
    if (S.heroTitleEl) {
      S.heroTitleEl.textContent = 'Một học kì toàn A!';
    }
    if (S.heroSubEl) {
      S.heroSubEl.textContent = isDark
        ? 'Chọn học phần để luyện tập & thi thử chuẩn ma trận — giữ sự tĩnh lặng và tập trung khi ôn luyện buổi tối.'
        : 'Chọn học phần để luyện tập & thi thử chuẩn ma trận — không gian sáng dịu cho mùa thi cuối kỳ.';
    }
  }

  function injectHeroPanorama() {
    var masthead = document.querySelector('#view-subjects .lobby-masthead');
    if (!masthead) return;

    var existing = document.getElementById('atmoHeroContainer');
    if (existing && existing.parentNode === masthead) {
      S.heroContainerEl = existing;
      S.heroPanoramaEl = document.getElementById('atmoHeroPanorama');
      S.heroLightSvgEl = document.getElementById('atmoHeroSvgLightBg') || document.getElementById('atmoHeroSvgLight');
      S.heroDarkSvgEl = document.getElementById('atmoHeroSvgDarkBg') || document.getElementById('atmoHeroSvgDark');
      S.heroCopyEl = existing.querySelector('.atmo-hero-copy');
      S.heroTitleEl = existing.querySelector('.atmo-hero-title');
      S.heroSubEl = existing.querySelector('.atmo-hero-sub');
      syncHeroCopy();
      if (NS.scenes) {
        NS.scenes.syncHeroViewBox({
          lightSvg: S.heroLightSvgEl,
          darkSvg: S.heroDarkSvgEl,
          isDark: H.readThemeMode()
        });
      }
      return;
    }
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    var kpiStrip = document.getElementById('lobbyStats');

    var container = document.createElement('div');
    container.id = 'atmoHeroContainer';

    var panorama = document.createElement('div');
    panorama.id = 'atmoHeroPanorama';
    panorama.className = 'atmo-hero-panorama';
    panorama.setAttribute('data-zincate-hero', 'atmosphere');

    var copy = document.createElement('div');
    copy.className = 'atmo-hero-copy';

    var eyebrow = document.createElement('div');
    eyebrow.className = 'atmo-hero-eyebrow';
    eyebrow.textContent = 'Thư viện ôn tập đa môn học • Zincate Edition';

    var title = document.createElement('h1');
    title.className = 'atmo-hero-title';

    var sub = document.createElement('p');
    sub.className = 'atmo-hero-sub';

    copy.appendChild(eyebrow);
    copy.appendChild(title);
    copy.appendChild(sub);
    panorama.appendChild(copy);
    container.appendChild(panorama);

    if (kpiStrip && kpiStrip.parentNode === masthead) {
      masthead.insertBefore(container, kpiStrip);
    } else {
      masthead.insertBefore(container, masthead.firstChild);
    }

    S.heroContainerEl = container;
    S.heroPanoramaEl = panorama;
    S.heroCopyEl = copy;
    S.heroTitleEl = title;
    S.heroSubEl = sub;

    if (NS.scenes && typeof NS.scenes.mountPreviewHero === 'function') {
      var mounted = NS.scenes.mountPreviewHero(panorama, {
        lightId: 'atmoHeroSvgLight',
        darkId: 'atmoHeroSvgDark',
        isDark: H.readThemeMode()
      });
      if (mounted) {
        S.heroLightSvgEl = mounted.lightSvg;
        S.heroDarkSvgEl = mounted.darkSvg;
      }
    }

    syncHeroCopy();
  }


  /* ----------------------------------------------------------------------
     PARITY 1:1 UI DECORATIONS (ZERO innerHTML — PURE DOM / SVG DOM)
     1. Logo Z Ornament (Light dewdrop+sprout / Dark 4-point star + orbit)
     2. Topbar Bottom Decor (Light vine+dew / Dark 2px aurora hairline + stars)
     3. Subject Cards Rim & Corner Accents (6 subtle curated variants)
     4. Dashboard Progress Widget (Light Terrarium / Dark Constellation Orrery)
     5. Footer Scene (Light greenhouse hills / Dark alpine dome + airglow)
     ---------------------------------------------------------------------- */

  function getActiveSubjectId() {
    var h = (global.location.hash || '').replace(/^#\/?/, '');
    var seg = h.split('/')[0];
    return seg || '';
  }

  function addStar4(parent, cx, cy, outerR, innerR, fill, extraAttrs) {
    var d =
      'M' + cx + ' ' + (cy - outerR) +
      ' Q' + (cx + innerR) + ' ' + (cy - innerR) + ' ' + (cx + outerR) + ' ' + cy +
      ' Q' + (cx + innerR) + ' ' + (cy + innerR) + ' ' + cx + ' ' + (cy + outerR) +
      ' Q' + (cx - innerR) + ' ' + (cy + innerR) + ' ' + (cx - outerR) + ' ' + cy +
      ' Q' + (cx - innerR) + ' ' + (cy - innerR) + ' ' + cx + ' ' + (cy - outerR) + ' Z';
    var attrs = { d: d, fill: fill };
    if (extraAttrs) {
      for (var k in extraAttrs) {
        if (Object.prototype.hasOwnProperty.call(extraAttrs, k)) attrs[k] = extraAttrs[k];
      }
    }
    return H.svgEl('path', attrs, parent);
  }

  function injectLogoOrnament() {
    var logo = document.querySelector('.brand-logo');
    if (!logo) return;
    var existing = document.getElementById('atmoLogoOrnament');
    if (existing) {
      S.logoOrnamentEl = existing;
      return;
    }

    var wrap = document.createElement('span');
    wrap.id = 'atmoLogoOrnament';
    wrap.className = 'atmo-logo-ornament';
    wrap.setAttribute('aria-hidden', 'true');

    // Light: glossy layered botanical sprout + crystal dewdrop
    var ltSvg = H.svgEl('svg', {
      'class': 'atmo-decor-light atmo-logo-svg',
      viewBox: '0 0 30 26',
      width: '30',
      height: '26',
      preserveAspectRatio: 'xMidYMid meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var ltDefs = H.svgEl('defs', {}, ltSvg);
    addGrad(ltDefs, 'atmoLogoLeafL', 0, 0, 1, 1, [['0%', '#4E8E72'], ['100%', '#1B433E']]);
    addGrad(ltDefs, 'atmoLogoLeafR', 0, 0, 1, 1, [['0%', '#7FB392'], ['55%', '#4E8E72'], ['100%', '#2D6A56']]);
    addRadialGrad(ltDefs, 'atmoLogoDew', '38%', '34%', '65%', [
      ['0%', '#FFFFFF', 0.98],
      ['48%', '#EAF2F1', 0.92],
      ['100%', '#8DB8B3', 0.88]
    ]);
    // Back sprout leaf
    H.svgEl('path', {
      d: 'M13 21 C9.5 14.5, 5.5 11.5, 2 12.2 C4.2 16.4, 7.6 20, 13 21 Z',
      fill: 'url(#atmoLogoLeafL)',
      stroke: '#1B433E',
      'stroke-width': '0.7'
    }, ltSvg);
    // Main glossy sprout leaf
    H.svgEl('path', {
      d: 'M13 21 C13.5 12.5, 18.8 7, 25.5 6.8 C22.5 13.4, 18.2 18, 13 21 Z',
      fill: 'url(#atmoLogoLeafR)',
      stroke: '#1B433E',
      'stroke-width': '0.7'
    }, ltSvg);
    // Glossy vein highlight
    H.svgEl('path', {
      d: 'M14.2 19.2 Q18 14 23 9.2',
      fill: 'none',
      stroke: '#CFE8DA',
      'stroke-width': '0.75',
      'stroke-linecap': 'round',
      opacity: '0.78'
    }, ltSvg);
    // Crystal dewdrop perched on leaf corner
    H.svgEl('path', {
      d: 'M20.2 12.8 C22.6 15.8, 23.1 18.6, 20.2 20.4 C17.3 18.6, 17.8 15.8, 20.2 12.8 Z',
      fill: 'url(#atmoLogoDew)',
      stroke: '#2D6A56',
      'stroke-width': '0.65'
    }, ltSvg);
    H.svgEl('circle', { cx: '19.3', cy: '16.5', r: '1.05', fill: '#FFFFFF', opacity: '0.95' }, ltSvg);
    wrap.appendChild(ltSvg);

    // Dark: moonlight-silver crescent moon, 4-point star & subtle orbital arc (pure astronomy)
    var dkSvg = H.svgEl('svg', {
      'class': 'atmo-decor-dark atmo-logo-svg',
      viewBox: '0 0 30 26',
      width: '30',
      height: '26',
      preserveAspectRatio: 'xMidYMid meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var dkDefs = H.svgEl('defs', {}, dkSvg);
    addGrad(dkDefs, 'atmoLogoMoon', 0, 0, 1, 1, [['0%', '#ffffff'], ['45%', '#eceefa'], ['100%', '#8eb2c6']]);
    addRadialGrad(dkDefs, 'atmoLogoGlow', '50%', '50%', '50%', [
      ['0%', '#bdd2df', 0.42],
      ['60%', '#4a758d', 0.16],
      ['100%', '#7fa1b3', 0]
    ]);
    H.svgEl('circle', { cx: '14', cy: '13', r: '11.5', fill: 'url(#atmoLogoGlow)' }, dkSvg);
    // Delicate silver orbital meridian arc
    H.svgEl('path', {
      'class': 'atmo-logo-orbit',
      d: 'M4.5 18.5 A12 12 0 0 1 20.5 4.8',
      fill: 'none',
      stroke: '#8eb2c6',
      'stroke-width': '0.95',
      'stroke-dasharray': '2 2.2',
      opacity: '0.78'
    }, dkSvg);
    // True silver crescent moon
    H.svgEl('path', {
      d: 'M15.8 5.2 A7.6 7.6 0 1 0 21.8 17.6 A6.0 6.0 0 1 1 15.8 5.2 Z',
      fill: 'url(#atmoLogoMoon)',
      stroke: '#4a758d',
      'stroke-width': '0.55'
    }, dkSvg);
    // Crisp starlet beside crescent
    addStar4(dkSvg, 21.6, 9.0, 4.2, 0.9, '#f4f8fc', { stroke: '#7fa1b3', 'stroke-width': '0.4' });
    H.svgEl('circle', { cx: '21.6', cy: '9.0', r: '0.95', fill: '#ebd092' }, dkSvg);
    H.svgEl('circle', { cx: '25.2', cy: '13.8', r: '1.0', fill: '#5ce0b0', opacity: '0.94' }, dkSvg);
    wrap.appendChild(dkSvg);

    logo.appendChild(wrap);
    S.logoOrnamentEl = wrap;
  }

  /* ----------------------------------------------------------------------
     PURE ASTRONOMICAL HELPER: 5 Lunar Phases (Moonlight Silver)
     ---------------------------------------------------------------------- */
  function addMoonPhase(parent, cx, cy, r, phaseIdx, strokeColor) {
    // phaseIdx: 0=new, 1=waxing crescent, 2=first quarter, 3=waxing gibbous, 4=full
    var lit = '#f4f8fc';
    var dark = '#0e151d';
    var st = strokeColor || '#7fa1b3';
    H.svgEl('circle', { cx: cx, cy: cy, r: r, fill: dark, stroke: st, 'stroke-width': '0.75' }, parent);
    if (phaseIdx === 4) {
      H.svgEl('circle', { cx: cx, cy: cy, r: (r - 0.5).toFixed(2), fill: lit }, parent);
    } else if (phaseIdx === 2) {
      H.svgEl('path', {
        d: 'M' + cx + ' ' + (cy - r + 0.3) + ' A' + (r - 0.3) + ' ' + (r - 0.3) + ' 0 0 1 ' + cx + ' ' + (cy + r - 0.3) + ' Z',
        fill: lit
      }, parent);
    } else if (phaseIdx === 1) {
      H.svgEl('path', {
        d: 'M' + cx + ' ' + (cy - r + 0.3) + ' A' + (r - 0.3) + ' ' + (r - 0.3) + ' 0 0 1 ' + cx + ' ' + (cy + r - 0.3) +
           ' A' + (r * 0.48).toFixed(2) + ' ' + (r - 0.3) + ' 0 0 0 ' + cx + ' ' + (cy - r + 0.3) + ' Z',
        fill: lit
      }, parent);
    } else if (phaseIdx === 3) {
      H.svgEl('path', {
        d: 'M' + cx + ' ' + (cy - r + 0.3) + ' A' + (r - 0.3) + ' ' + (r - 0.3) + ' 0 0 1 ' + cx + ' ' + (cy + r - 0.3) +
           ' A' + (r * 0.48).toFixed(2) + ' ' + (r - 0.3) + ' 0 0 1 ' + cx + ' ' + (cy - r + 0.3) + ' Z',
        fill: lit
      }, parent);
    }
  }

  /* ----------------------------------------------------------------------
     TOPBAR DECOR — CELESTIAL MERIDIAN & CONSTELLATIONS (DARK)
                    BOTANICAL CANOPY, DRAPED VINE & TERRARIUM LANTERN (LIGHT)
     ---------------------------------------------------------------------- */
  function buildDarkAstrolabeCornerBracket(side) {
    var isRight = side === 'right';
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-bracket is-' + side,
      viewBox: '0 0 54 24',
      width: '54',
      height: '24',
      preserveAspectRatio: isRight ? 'xMaxYMin meet' : 'xMinYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var g = H.svgEl('g', isRight ? { transform: 'translate(54 0) scale(-1 1)' } : {}, svg);
    H.svgEl('path', {
      d: 'M1 21 V1.5 H48',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '1.0', opacity: '0.72'
    }, g);
    H.svgEl('path', {
      d: 'M1 18 A16.5 16.5 0 0 0 17.5 1.5',
      fill: 'none', stroke: '#dce6ed', 'stroke-width': '0.9', opacity: '0.80'
    }, g);
    H.svgEl('path', {
      d: 'M1 12.5 A11 11 0 0 0 12 1.5',
      fill: 'none', stroke: '#59859d', 'stroke-width': '0.75', 'stroke-dasharray': '1.6 2.1', opacity: '0.74'
    }, g);
    // Azimuth tick pips
    var ticks = [
      [5, 17, 6.2, 14.8],
      [9.4, 14.5, 10.9, 12.8],
      [13, 11, 14.6, 9.6],
      [15.6, 6.8, 17.6, 5.9]
    ];
    for (var t = 0; t < ticks.length; t++) {
      H.svgEl('line', {
        x1: ticks[t][0], y1: ticks[t][1], x2: ticks[t][2], y2: ticks[t][3],
        stroke: '#dce6ed', 'stroke-width': '0.65', opacity: '0.72'
      }, g);
    }
    // Crisp Polaris 4-point silver star + tiny starlight companion
    addStar4(g, 8.2, 8.0, 3.8, 0.85, '#f4f8fc', { opacity: '0.98' });
    H.svgEl('circle', { cx: '8.2', cy: '8.0', r: '0.95', fill: '#ffffff' }, g);
    H.svgEl('circle', { cx: '26', cy: '7.5', r: '1.1', fill: '#ebd092', opacity: '0.90' }, g);
    H.svgEl('circle', { cx: '36', cy: '5.5', r: '0.85', fill: '#5ce0b0', opacity: '0.82' }, g);
    return svg;
  }

  function buildDarkTopbarSpanSvg() {
    var tileW = 360;
    var tiles = 8;
    var totalW = tileW * tiles;
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-span-svg atmo-topbar-span-dark',
      width: String(totalW),
      height: '28',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, 'atmoTbDkStarGlow', '50%', '50%', '50%', [
      ['0%', '#ffffff', 0.94],
      ['40%', '#bdd2df', 0.42],
      ['76%', '#365f75', 0.16],
      ['100%', '#365f75', 0]
    ]);

    for (var i = 0; i < tiles; i++) {
      var tx = i * tileW;
      var g = H.svgEl('g', { transform: 'translate(' + tx + ' 0)' }, svg);
      // Graceful celestial meridian arcs
      H.svgEl('path', {
        d: 'M0 1.5 Q180 22 360 1.5',
        fill: 'none', stroke: '#7a98ab', 'stroke-width': '0.95', opacity: '0.58'
      }, g);
      H.svgEl('path', {
        d: 'M0 3.5 Q180 14 360 3.5',
        fill: 'none', stroke: '#bdd2df', 'stroke-width': '0.6', 'stroke-dasharray': '1.8 4.2', opacity: '0.44'
      }, g);

      // Right Ascension degree ticks along upper edge
      for (var mx = 24; mx < 360; mx += 24) {
        var isMajor = mx === 72 || mx === 180 || mx === 288;
        H.svgEl('line', {
          x1: mx, y1: '1', x2: mx, y2: isMajor ? '6.2' : '3.6',
          stroke: isMajor ? '#dce6ed' : '#718da1',
          'stroke-width': isMajor ? '0.85' : '0.55',
          opacity: isMajor ? '0.72' : '0.42'
        }, g);
      }

      // Real constellation chain: left Cassiopeia W, right Cygnus/Lyra cross
      H.svgEl('polyline', {
        points: '44,8.5 64,13.5 84,8.0 104,14.5 124,9.5',
        fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.65', opacity: '0.54'
      }, g);
      var cass = [[44, 8.5, 1.3], [64, 13.5, 1.6], [84, 8.0, 1.9], [104, 14.5, 1.4], [124, 9.5, 1.6]];
      for (var ci = 0; ci < cass.length; ci++) {
        H.svgEl('circle', { cx: cass[ci][0], cy: cass[ci][1], r: cass[ci][2], fill: ci === 2 ? '#ffffff' : '#dce6ed', opacity: '0.92' }, g);
      }

      H.svgEl('polyline', {
        points: '238,10.5 262,14.0 286,9.5 312,13.0',
        fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.65', opacity: '0.52'
      }, g);
      H.svgEl('line', { x1: '262', y1: '14.0', x2: '262', y2: '7.0', stroke: '#bdd2df', 'stroke-width': '0.55', opacity: '0.48' }, g);
      var cyg = [[238, 10.5, 1.4], [262, 14.0, 1.8], [262, 7.0, 1.2], [286, 9.5, 1.7], [312, 13.0, 1.3]];
      for (var gi = 0; gi < cyg.length; gi++) {
        H.svgEl('circle', { cx: cyg[gi][0], cy: cyg[gi][1], r: cyg[gi][2], fill: gi === 1 ? '#ffffff' : '#dce6ed', opacity: '0.90' }, g);
      }

      // 5 Mini Silver Lunar Phases arcing across the nadir center
      var moonPts = [[148, 15.0, 0], [164, 17.5, 1], [180, 18.2, 4], [196, 17.5, 3], [212, 15.0, 2]];
      for (var mp = 0; mp < moonPts.length; mp++) {
        var mm = moonPts[mp];
        if (mp === 2) {
          H.svgEl('circle', { cx: mm[0], cy: mm[1], r: '7.6', fill: 'url(#atmoTbDkStarGlow)', 'class': 'atmo-eclipse-nadir' }, g);
        }
        addMoonPhase(g, mm[0], mm[1], mp === 2 ? 3.5 : 2.6, mm[2], '#7fa1b3');
      }

      // Twinkling 4-point silver & warm-gold stars
      var stars = [
        { x: 24, y: 12.0, r: 2.3, c: '#f4f8fc', cls: 'atmo-bokeh-1' },
        { x: 136, y: 9.0, r: 2.5, c: '#ebd092', cls: 'atmo-bokeh-2' },
        { x: 224, y: 9.0, r: 2.5, c: '#5ce0b0', cls: 'atmo-bokeh-1' },
        { x: 336, y: 12.0, r: 2.3, c: '#f4f8fc', cls: 'atmo-bokeh-3' }
      ];
      for (var s = 0; s < stars.length; s++) {
        var st = stars[s];
        var sg = H.svgEl('g', { 'class': st.cls }, g);
        addStar4(sg, st.x, st.y, st.r, st.r * 0.24, st.c, { opacity: '0.94' });
        H.svgEl('circle', { cx: st.x, cy: st.y, r: '0.65', fill: '#ffffff' }, sg);
      }
    }
    return svg;
  }

  /* Dark corner pendant: Hanging Astrolabe & Starlight Crystal Prism (84x90) */
  function buildDarkObservatoryPendantSvg(side) {
    var isRight = side === 'right';
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-pendant is-' + side,
      viewBox: '0 0 84 90',
      width: '84',
      height: '90',
      preserveAspectRatio: isRight ? 'xMaxYMin meet' : 'xMinYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    var p = 'atmoDkPend_' + side + '_';
    addRadialGrad(defs, p + 'glow', '50%', '50%', '50%', [
      ['0%', '#e9f0f4', 0.85],
      ['38%', '#8eb2c6', 0.38],
      ['74%', '#365f75', 0.16],
      ['100%', '#365f75', 0]
    ]);
    addGrad(defs, p + 'prism', 0, 0, 1, 1, [
      ['0%', '#f6f4ff'],
      ['48%', '#8eb2c6'],
      ['100%', '#3d6980']
    ]);

    var sway = H.svgEl('g', { 'class': 'atmo-pendant-sway ' + (isRight ? 'atmo-sway-right' : 'atmo-sway-left') }, svg);
    // Fine silver hanging chain anchored at (42, 0)
    H.svgEl('line', { x1: '42', y1: '0', x2: '42', y2: '24', stroke: '#a8bccb', 'stroke-width': '1.25', 'stroke-dasharray': '2.4 1.6' }, sway);
    H.svgEl('circle', { cx: '42', cy: '25', r: '2.6', fill: '#19222b', stroke: '#dce6ed', 'stroke-width': '1.1' }, sway);
    // Secondary starlet drop chain on inner side
    var sx = isRight ? 20 : 64;
    H.svgEl('path', {
      d: 'M42 4 Q' + ((42 + sx) * 0.5) + ' 20 ' + sx + ' 34',
      fill: 'none', stroke: '#7a98ab', 'stroke-width': '0.9', opacity: '0.72'
    }, sway);
    addStar4(sway, sx, 38, 4.8, 1.0, '#e4e9ed', { opacity: '0.92' });
    H.svgEl('circle', { cx: sx, cy: '38', r: '1.1', fill: '#ffffff' }, sway);

    // Soft glow behind astrolabe ring
    H.svgEl('circle', { cx: '42', cy: '48', r: '26', fill: 'url(#' + p + 'glow)', 'class': 'atmo-bokeh-2' }, sway);
    // Outer calibrated silver celestial ring
    H.svgEl('circle', { cx: '42', cy: '48', r: '20', fill: 'rgba(13, 14, 22, 0.72)', stroke: '#8eb2c6', 'stroke-width': '1.4' }, sway);
    H.svgEl('ellipse', { cx: '42', cy: '48', rx: '20', ry: '7', transform: 'rotate(-24 42 48)', fill: 'none', stroke: '#dce6ed', 'stroke-width': '0.95', opacity: '0.82' }, sway);
    H.svgEl('ellipse', { cx: '42', cy: '48', rx: '20', ry: '7', transform: 'rotate(24 42 48)', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', opacity: '0.72' }, sway);
    // Crescent moon nested inside ring
    H.svgEl('path', {
      d: 'M45 36 A12 12 0 1 0 52 54 A9.2 9.2 0 1 1 45 36 Z',
      fill: '#e6edf2', opacity: '0.92'
    }, sway);
    // 4-point star at moon heart
    addStar4(sway, 47, 46, 5.2, 1.0, '#5ce0b0', { stroke: '#ffffff', 'stroke-width': '0.4' });
    // Faceted crystal prism hanging below astrolabe
    H.svgEl('line', { x1: '42', y1: '68', x2: '42', y2: '72', stroke: '#dce6ed', 'stroke-width': '1.0' }, sway);
    H.svgEl('polygon', {
      points: '42,71 48,79 42,88 36,79',
      fill: 'url(#' + p + 'prism)', stroke: '#dce6ed', 'stroke-width': '0.85', 'stroke-linejoin': 'round'
    }, sway);
    H.svgEl('polygon', { points: '42,71 48,79 42,79', fill: '#ffffff', opacity: '0.40' }, sway);
    return svg;
  }

  /* Helper: Morning Glory (Hoa bìm bịp) trumpet flower & heart-shaped leaf */
  function addMorningGloryLeaf(parent, x, y, rotDeg, scale, fill, veinFill) {
    var g = H.svgEl('g', {
      transform: 'translate(' + x + ' ' + y + ') rotate(' + rotDeg + ') scale(' + scale + ')'
    }, parent);
    // Classic heart-shaped morning glory leaf
    H.svgEl('path', {
      d: 'M0 -5 C4.5 -8.5, 11 -5, 10 1 C9 6.5, 3.5 9.5, 0 12 C-3.5 9.5, -9 6.5, -10 1 C-11 -5, -4.5 -8.5, 0 -5 Z',
      fill: fill,
      stroke: '#163834',
      'stroke-width': '0.65'
    }, g);
    // Delicate central & side leaf veins
    H.svgEl('path', {
      d: 'M0 -4 V9.5 M0 0.5 L4.8 -1.5 M0 0.5 L-4.8 -1.5 M0 4.5 L3.6 3 M0 4.5 L-3.6 3',
      fill: 'none',
      stroke: veinFill || '#9ACCB0',
      'stroke-width': '0.55',
      'stroke-linecap': 'round',
      opacity: '0.55'
    }, g);
    return g;
  }

  function addMorningGloryBloom(parent, x, y, rotDeg, scale, palette) {
    // palette: 'blue' (vivid sky-indigo morning glory) or 'violet' (soft lavender-periwinkle)
    var isViolet = palette === 'violet';
    var outerC = isViolet ? '#7F6BE0' : '#5273E8';
    var midC = isViolet ? '#A898F5' : '#85A3FA';
    var rimC = isViolet ? '#4C3B9E' : '#2D48A8';
    var starC = '#FFFDF5';
    var throatC = '#F6D26B';

    var g = H.svgEl('g', {
      transform: 'translate(' + x + ' ' + y + ') rotate(' + rotDeg + ') scale(' + scale + ')'
    }, parent);
    // Green calyx behind trumpet
    H.svgEl('path', {
      d: 'M-2.2 -7.5 L0 -10.5 L2.2 -7.5 Z',
      fill: '#2D6A56'
    }, g);
    // 5-lobed ruffled pentagonal trumpet corolla
    H.svgEl('path', {
      d: 'M0 -8.2 C3.8 -8.6, 7.6 -6.2, 8.2 -2.2 C9.2 1.8, 6.8 6.4, 3.2 7.6 C1.2 8.4, -1.2 8.4, -3.2 7.6 C-6.8 6.4, -9.2 1.8, -8.2 -2.2 C-7.6 -6.2, -3.8 -8.6, 0 -8.2 Z',
      fill: outerC,
      stroke: rimC,
      'stroke-width': '0.65'
    }, g);
    // Luminous inner gradient-like ring
    H.svgEl('circle', { cx: '0', cy: '0', r: '5.5', fill: midC, opacity: '0.65' }, g);
    // Characteristic 5-pointed white morning glory star rays
    var rays = [
      'M0 0 L0 -7.2', 'M0 0 L6.8 -2.2', 'M0 0 L4.2 6.0',
      'M0 0 L-4.2 6.0', 'M0 0 L-6.8 -2.2'
    ];
    for (var r = 0; r < rays.length; r++) {
      H.svgEl('path', {
        d: rays[r],
        stroke: starC,
        'stroke-width': '1.65',
        'stroke-linecap': 'round',
        opacity: '0.86'
      }, g);
    }
    // White-cream trumpet throat & golden stamen center
    H.svgEl('circle', { cx: '0', cy: '0', r: '2.7', fill: starC }, g);
    H.svgEl('circle', { cx: '0', cy: '0', r: '1.35', fill: throatC }, g);
    return g;
  }

  function addMorningGloryBud(parent, x, y, rotDeg, scale, palette) {
    var col = palette === 'violet' ? '#7F6BE0' : '#5273E8';
    var hi = palette === 'violet' ? '#C4B8FF' : '#B4CAFF';
    var g = H.svgEl('g', {
      transform: 'translate(' + x + ' ' + y + ') rotate(' + rotDeg + ') scale(' + scale + ')'
    }, parent);
    // Calyx cup
    H.svgEl('path', { d: 'M-2.2 -3 L0 -6 L2.2 -3 L1.6 0.5 L-1.6 0.5 Z', fill: '#2D6A56' }, g);
    // Twisted pointed morning glory bud
    H.svgEl('path', {
      d: 'M-2.4 -1 C-3 3, -1.5 6.8, 0 8.8 C1.5 6.8, 3 3, 2.4 -1 Z',
      fill: col, stroke: '#2D48A8', 'stroke-width': '0.55'
    }, g);
    H.svgEl('path', {
      d: 'M-0.8 0.5 Q0.8 3.5 -0.2 7.2',
      fill: 'none', stroke: hi, 'stroke-width': '0.8', 'stroke-linecap': 'round', opacity: '0.85'
    }, g);
    return g;
  }

  function buildLightTopbarCanopySvg() {
    var tileW = 240;
    var tiles = 10;
    var totalW = tileW * tiles;
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-canopy-svg',
      width: String(totalW),
      height: '20',
      viewBox: '0 0 ' + totalW + ' 26',
      preserveAspectRatio: 'xMinYMin slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    for (var i = 0; i < tiles; i++) {
      var tx = i * tileW;
      var g = H.svgEl('g', { transform: 'translate(' + tx + ' 0)' }, svg);
      // Twining dark-green vine stems hugging topbar top edge
      H.svgEl('path', {
        d: 'M0 4 C34 11, 72 1, 114 8 C154 14, 198 2, 240 4',
        fill: 'none', stroke: '#1B433E', 'stroke-width': '2.1', 'stroke-linecap': 'round'
      }, g);
      H.svgEl('path', {
        d: 'M0 7 C42 2, 86 12, 132 5 C176 0, 210 11, 240 7',
        fill: 'none', stroke: '#2D6A56', 'stroke-width': '1.35', 'stroke-linecap': 'round', opacity: '0.88'
      }, g);

      // Rich layered heart-shaped morning glory leaves (back dark -> mid -> sunlit front)
      addMorningGloryLeaf(g, 14, 6, -38, 0.92, '#1B433E', '#5D9B7E');
      addMorningGloryLeaf(g, 44, 8, 28, 0.88, '#2D6A56', '#7FB392');
      addMorningGloryLeaf(g, 76, 5, -24, 0.96, '#1B433E', '#5D9B7E');
      addMorningGloryLeaf(g, 108, 9, 34, 0.86, '#4E8E72', '#B2DEC5');
      addMorningGloryLeaf(g, 142, 6, -30, 0.94, '#2D6A56', '#7FB392');
      addMorningGloryLeaf(g, 174, 9, 24, 0.90, '#1B433E', '#5D9B7E');
      addMorningGloryLeaf(g, 208, 6, -34, 0.92, '#4E8E72', '#B2DEC5');
      addMorningGloryLeaf(g, 232, 8, 32, 0.80, '#2D6A56', '#7FB392');

      // Secondary sunlit smaller leaves for lush depth
      addMorningGloryLeaf(g, 28, 10, 48, 0.62, '#7FB392', '#D8F2E3');
      addMorningGloryLeaf(g, 92, 9, -46, 0.64, '#7FB392', '#D8F2E3');
      addMorningGloryLeaf(g, 158, 10, 44, 0.66, '#7FB392', '#D8F2E3');
      addMorningGloryLeaf(g, 220, 10, -42, 0.60, '#7FB392', '#D8F2E3');

      // Delicate curling vine tendrils
      H.svgEl('path', {
        d: 'M58 10 C61 16, 55 19, 59 22 C62 24, 65 21, 63 19',
        fill: 'none', stroke: '#4E8E72', 'stroke-width': '0.9', 'stroke-linecap': 'round'
      }, g);
      H.svgEl('path', {
        d: 'M186 10 C183 16, 189 19, 185 22 C182 24, 179 21, 181 19',
        fill: 'none', stroke: '#4E8E72', 'stroke-width': '0.9', 'stroke-linecap': 'round'
      }, g);

      // Vibrant Morning Glory blossoms & buds nestled along the top vine
      addMorningGloryBloom(g, 32, 9, -12, 0.88, 'blue');
      addMorningGloryBud(g, 64, 12, 18, 0.85, 'violet');
      addMorningGloryBloom(g, 122, 10, 14, 0.92, 'violet');
      addMorningGloryBud(g, 162, 12, -16, 0.82, 'blue');
      addMorningGloryBloom(g, 196, 9, -10, 0.86, 'blue');
    }
    return svg;
  }

  function buildLightTopbarSpanSvg() {
    var tileW = 240;
    var tiles = 10;
    var totalW = tileW * tiles;
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-span-svg',
      width: String(totalW),
      height: '28',
      viewBox: '0 0 ' + totalW + ' 36',
      preserveAspectRatio: 'xMinYMin slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoTbLtDrop', 0, 0, 0, 1, [
      ['0%', '#FFFFFF', 0.96],
      ['58%', '#EAF2F1', 0.90],
      ['100%', '#8DB8B5', 0.88]
    ]);

    for (var i = 0; i < tiles; i++) {
      var tx = i * tileW;
      var g = H.svgEl('g', { transform: 'translate(' + tx + ' 0)' }, svg);
      // Graceful twining double morning-glory vine draped under topbar edge
      H.svgEl('path', {
        d: 'M0 2 Q60 15 120 3 Q180 15 240 2',
        fill: 'none', stroke: '#1B433E', 'stroke-width': '1.65', 'stroke-linecap': 'round'
      }, g);
      H.svgEl('path', {
        d: 'M0 3.2 Q60 12.5 120 4.5 Q180 12.5 240 3.2',
        fill: 'none', stroke: '#4E8E72', 'stroke-width': '0.95', 'stroke-linecap': 'round', opacity: '0.82'
      }, g);

      // Heart-shaped leaves paired organically along the draped vine
      addMorningGloryLeaf(g, 24, 6, -34, 0.68, '#2D6A56', '#7FB392');
      addMorningGloryLeaf(g, 48, 10, 26, 0.74, '#4E8E72', '#B2DEC5');
      addMorningGloryLeaf(g, 82, 9, -28, 0.72, '#1B433E', '#7FB392');
      addMorningGloryLeaf(g, 118, 5, 22, 0.64, '#7FB392', '#D8F2E3');
      addMorningGloryLeaf(g, 150, 9, -24, 0.74, '#2D6A56', '#7FB392');
      addMorningGloryLeaf(g, 194, 10, 32, 0.72, '#4E8E72', '#B2DEC5');
      addMorningGloryLeaf(g, 224, 6, -30, 0.66, '#1B433E', '#7FB392');

      // Delicate curling tendrils hanging off the swag
      H.svgEl('path', {
        d: 'M98 8 C96 15, 102 18, 99 22 C97 24, 94 22, 96 20',
        fill: 'none', stroke: '#2D6A56', 'stroke-width': '0.85', 'stroke-linecap': 'round'
      }, g);
      H.svgEl('path', {
        d: 'M136 6 C139 13, 134 17, 137 21 C139 23, 142 21, 140 19',
        fill: 'none', stroke: '#4E8E72', 'stroke-width': '0.85', 'stroke-linecap': 'round'
      }, g);

      // Blooming Morning Glory flowers & twisted buds along each swag
      addMorningGloryBloom(g, 62, 16, -10, 0.88, 'blue');
      addMorningGloryBud(g, 36, 14, 16, 0.82, 'violet');
      addMorningGloryBloom(g, 178, 16, 12, 0.90, 'violet');
      addMorningGloryBud(g, 208, 14, -18, 0.82, 'blue');

      // Sparkling crystal raindrops hanging from vine nodes
      var drops = [[14, 15], [118, 16], [146, 19]];
      for (var d = 0; d < drops.length; d++) {
        var dx = drops[d][0];
        var dy = drops[d][1];
        H.svgEl('line', {
          x1: dx, y1: dy - 8, x2: dx, y2: dy - 4,
          stroke: '#4E8E72', 'stroke-width': '0.6', opacity: '0.55'
        }, g);
        H.svgEl('path', {
          d: 'M' + dx + ' ' + (dy - 4.5) +
             ' C' + (dx + 2.4) + ' ' + (dy - 1.2) + ', ' + (dx + 2.6) + ' ' + (dy + 1.4) + ', ' + dx + ' ' + (dy + 2.4) +
             ' C' + (dx - 2.6) + ' ' + (dy + 1.4) + ', ' + (dx - 2.4) + ' ' + (dy - 1.2) + ', ' + dx + ' ' + (dy - 4.5) + ' Z',
          fill: 'url(#atmoTbLtDrop)',
          stroke: '#5C8A87',
          'stroke-width': '0.55'
        }, g);
        H.svgEl('circle', { cx: dx - 0.7, cy: dy - 0.4, r: '0.75', fill: '#FFFFFF' }, g);
      }
    }
    return svg;
  }

  function buildLightVineCornerPendantSvg(side) {
    var isRight = side === 'right';
    var svg = H.svgEl('svg', {
      'class': 'atmo-topbar-pendant is-' + side,
      viewBox: '0 0 84 90',
      width: '84',
      height: '90',
      preserveAspectRatio: isRight ? 'xMaxYMin meet' : 'xMinYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    var p = 'atmoLtPend_' + side + '_';
    addGrad(defs, p + 'drop', 0, 0, 0, 1, [
      ['0%', '#FFFFFF', 0.96],
      ['58%', '#E6F5F3', 0.92],
      ['100%', '#82B5AE', 0.88]
    ]);
    addRadialGrad(defs, p + 'lampGlow', '50%', '50%', '50%', [
      ['0%', '#FFF8DD', 0.95],
      ['42%', '#F6C86E', 0.56],
      ['78%', '#F6C86E', 0.16],
      ['100%', '#F6C86E', 0]
    ]);
    addGrad(defs, p + 'glass', 0, 0, 1, 1, [
      ['0%', '#FFFFFF', 0.62],
      ['48%', '#DFF4F1', 0.42],
      ['100%', '#9ACBC4', 0.52]
    ]);

    var sway = H.svgEl('g', { 'class': 'atmo-pendant-sway ' + (isRight ? 'atmo-sway-right' : 'atmo-sway-left') }, svg);
    var inner = H.svgEl('g', isRight ? { transform: 'translate(84 0) scale(-1 1)' } : {}, sway);

    // Wrought-iron conservatory hook & chain centered at (42, 0)
    H.svgEl('line', { x1: '42', y1: '0', x2: '42', y2: '21', stroke: '#355c54', 'stroke-width': '1.6' }, inner);
    H.svgEl('circle', { cx: '42', cy: '22', r: '2.8', fill: 'none', stroke: '#2c4f48', 'stroke-width': '1.2' }, inner);

    // Twining greenery draping around the Terrarium lantern
    H.svgEl('path', {
      d: 'M42 12 C28 16, 16 26, 18 44 C19 56, 12 64, 15 74',
      fill: 'none', stroke: '#1B433E', 'stroke-width': '1.7', 'stroke-linecap': 'round'
    }, inner);
    H.svgEl('path', {
      d: 'M42 14 C56 16, 66 26, 64 42 C63 52, 68 58, 65 65',
      fill: 'none', stroke: '#2D6A56', 'stroke-width': '1.4', 'stroke-linecap': 'round'
    }, inner);

    addMorningGloryLeaf(inner, 24, 22, -38, 0.72, '#1B433E', '#7FB392');
    addMorningGloryLeaf(inner, 60, 22, 36, 0.68, '#2D6A56', '#9ACCB0');
    addMorningGloryLeaf(inner, 18, 42, -48, 0.66, '#4E8E72', '#C2E8D2');
    addMorningGloryLeaf(inner, 64, 40, 44, 0.62, '#2D6A56', '#9ACCB0');
    addMorningGloryLeaf(inner, 16, 60, -28, 0.54, '#7FB392', '#DDF5E7');

    // Warm Terrarium Lantern Halo
    H.svgEl('circle', { cx: '42', cy: '49', r: '26', fill: 'url(#' + p + 'lampGlow)', 'class': 'atmo-lantern-glow' }, inner);
    // Brass cap & hanger frame
    H.svgEl('path', { d: 'M32 30 L42 23 L52 30 Z', fill: '#9f7c46', stroke: '#5c421e', 'stroke-width': '0.9' }, inner);
    // Glass bell-jar lantern globe
    H.svgEl('path', {
      d: 'M27 38 C27 30, 57 30, 57 38 L55 60 C55 66, 29 66, 29 60 Z',
      fill: 'url(#' + p + 'glass)', stroke: '#3f766f', 'stroke-width': '1.3'
    }, inner);
    // Tiny moss bed + sprout + warm glowing candle inside Terrarium
    H.svgEl('path', { d: 'M30 57 Q42 52 54 57 L53 62 Q42 66 31 62 Z', fill: '#35735c' }, inner);
    H.svgEl('ellipse', { cx: '42', cy: '48', rx: '4.6', ry: '6.8', fill: '#fff3c8', opacity: '0.90' }, inner);
    H.svgEl('path', { d: 'M42 42 C44.5 45.8, 44.5 49, 42 51 C39.5 49, 39.5 45.8, 42 42 Z', fill: '#f5b038' }, inner);
    H.svgEl('circle', { cx: '42', cy: '47.5', r: '1.6', fill: '#ffffff' }, inner);
    // Small curved glass reflection
    H.svgEl('path', { d: 'M31 38 C31 34, 34 32, 37 32', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.8', 'stroke-linecap': 'round', opacity: '0.82' }, inner);
    // Brass base saucer
    H.svgEl('rect', { x: '28', y: '62', width: '28', height: '4.5', rx: '2', fill: '#9f7c46', stroke: '#5c421e', 'stroke-width': '0.85' }, inner);

    // Small blooming botanical flowers hugging the sides
    addMorningGloryBloom(inner, 22, 32, -16, 0.72, 'blue');
    addMorningGloryBud(inner, 64, 52, 18, 0.72, 'violet');

    // Sparkling crystal raindrop hanging below the lantern base
    H.svgEl('line', { x1: '42', y1: '66.5', x2: '42', y2: '72', stroke: '#5C8A87', 'stroke-width': '0.8', opacity: '0.68' }, inner);
    H.svgEl('path', {
      d: 'M42 71.5 C46 77, 46.2 81, 42 83 C37.8 81, 38 77, 42 71.5 Z',
      fill: 'url(#' + p + 'drop)', stroke: '#4d827e', 'stroke-width': '0.7'
    }, inner);
    H.svgEl('circle', { cx: '40.8', cy: '77.6', r: '1.05', fill: '#FFFFFF' }, inner);
    return svg;
  }

  function injectTopbarDecor() {
    var topbar = document.querySelector('.topbar');
    if (!topbar) return;
    var existing = document.getElementById('atmoTopbarDecor');
    if (existing) {
      S.topbarDecorEl = existing;
      return;
    }

    var wrap = document.createElement('div');
    wrap.id = 'atmoTopbarDecor';
    wrap.className = 'atmo-topbar-decor';
    wrap.setAttribute('aria-hidden', 'true');

    // --- LIGHT MODE: Botanical Vine Canopy + Draped Blossoms Span + 2 Terrarium Lantern Corners ---
    var ltLayer = document.createElement('div');
    ltLayer.className = 'atmo-decor-light atmo-topbar-layer';

    var ltCanopy = document.createElement('div');
    ltCanopy.className = 'atmo-topbar-canopy';
    ltCanopy.appendChild(buildLightTopbarCanopySvg());
    ltLayer.appendChild(ltCanopy);

    var ltSpan = document.createElement('div');
    ltSpan.className = 'atmo-topbar-span';
    ltSpan.appendChild(buildLightTopbarSpanSvg());
    ltLayer.appendChild(ltSpan);

    ltLayer.appendChild(buildLightVineCornerPendantSvg('left'));
    ltLayer.appendChild(buildLightVineCornerPendantSvg('right'));
    wrap.appendChild(ltLayer);

    // --- DARK MODE: Moonlight-Silver Celestial Frame + Star-Chart Meridian Span + 2 Astrolabe Pendants ---
    var dkLayer = document.createElement('div');
    dkLayer.className = 'atmo-decor-dark atmo-topbar-layer';

    var dkTopRule = document.createElement('div');
    dkTopRule.className = 'atmo-topbar-brass-top';
    dkLayer.appendChild(dkTopRule);

    var dkBotRule = document.createElement('div');
    dkBotRule.className = 'atmo-topbar-brass-bot';
    dkLayer.appendChild(dkBotRule);

    dkLayer.appendChild(buildDarkAstrolabeCornerBracket('left'));
    dkLayer.appendChild(buildDarkAstrolabeCornerBracket('right'));

    var dkSpan = document.createElement('div');
    dkSpan.className = 'atmo-topbar-span is-dark-span';
    dkSpan.appendChild(buildDarkTopbarSpanSvg());
    dkLayer.appendChild(dkSpan);

    dkLayer.appendChild(buildDarkObservatoryPendantSvg('left'));
    dkLayer.appendChild(buildDarkObservatoryPendantSvg('right'));
    wrap.appendChild(dkLayer);

    topbar.appendChild(wrap);
    S.topbarDecorEl = wrap;
  }

  var _cardRimSeq = 0;
  function createCardRimSvg() {
    var uid = 'atmoRimPat_' + (++_cardRimSeq) + '_';
    var svg = H.svgEl('svg', {
      'class': 'atmo-card-rim',
      width: '100%',
      height: '26',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    // Light frosted-jade eaves gradient anchored at y=0
    addGrad(defs, uid + 'ltGrad', 0, 0, 0, 1, [
      ['0%', '#eef7f5'],
      ['65%', '#e6f3ef'],
      ['100%', '#dfeeea']
    ]);
    // Dark midnight observatory cornice gradient anchored at y=0
    addGrad(defs, uid + 'dkGrad', 0, 0, 0, 1, [
      ['0%', '#1e2b38'],
      ['100%', '#131b23']
    ]);

    // Light pattern: lush conservatory trailing vine molding flush to y=0
    var ltPat = H.svgEl('pattern', {
      id: uid + 'lt',
      width: '220',
      height: '26',
      patternUnits: 'userSpaceOnUse'
    }, defs);
    // Full-coverage translucent glass eaves backing anchored at y=0
    H.svgEl('path', {
      d: 'M0 0 L220 0 L220 15 C200 19, 182 21, 160 17 C132 13, 106 21, 80 18 C54 15, 26 21, 0 16 Z',
      fill: 'url(#' + uid + 'ltGrad)'
    }, ltPat);
    // Bottom rim stroke only (no harsh top stroke)
    H.svgEl('path', {
      d: 'M0 16 C26 21, 54 15, 80 18 C106 21, 132 13, 160 17 C182 21, 200 19, 220 15',
      fill: 'none',
      stroke: '#6f9f96',
      'stroke-width': '1.0'
    }, ltPat);
    // Twining dark-pine stem undulating along eaves
    H.svgEl('path', {
      d: 'M0 12 C28 6, 60 16, 92 9 C126 5, 158 15, 190 9 C204 6, 214 9, 220 12',
      fill: 'none',
      stroke: '#1e4d42',
      'stroke-width': '1.6',
      'stroke-linecap': 'round'
    }, ltPat);
    // Layered glossy heart-shaped conservatory leaves
    var ltLeaves = [
      [18, 10, -28, 0.46, '#235a4c'],
      [48, 13, 32, 0.42, '#3a7f6b'],
      [84, 9, -22, 0.48, '#1b473e'],
      [118, 8, 26, 0.44, '#4c947d'],
      [152, 12, -34, 0.44, '#2a6958'],
      [186, 9, 22, 0.46, '#1f5346']
    ];
    for (var li = 0; li < ltLeaves.length; li++) {
      var lf = ltLeaves[li];
      addMorningGloryLeaf(ltPat, lf[0], lf[1], lf[2], lf[3], lf[4], '#bfe3d0');
    }
    // Miniature Morning Glory blossom buds
    addMorningGloryBud(ltPat, 64, 14, 24, 0.56, 'blue');
    addMorningGloryBud(ltPat, 168, 14, -26, 0.54, 'violet');
    // 3D crystal dewdrops glistening on the glass lip
    var ltDrops = [[32, 15.2, 2.3], [104, 14.0, 2.0], [136, 14.8, 2.5], [204, 15.2, 2.1]];
    for (var di = 0; di < ltDrops.length; di++) {
      var dr = ltDrops[di];
      H.svgEl('ellipse', {
        cx: dr[0], cy: dr[1], rx: dr[2], ry: (dr[2] * 0.78).toFixed(2),
        fill: '#ffffff', stroke: '#4d827e', 'stroke-width': '0.65', opacity: '0.94'
      }, ltPat);
      H.svgEl('circle', { cx: (dr[0] - dr[2] * 0.3).toFixed(1), cy: (dr[1] - dr[2] * 0.25).toFixed(1), r: '0.75', fill: '#dffaf8' }, ltPat);
    }

    // Dark pattern: moonlight-silver observatory cornice flush to y=0
    var dkPat = H.svgEl('pattern', {
      id: uid + 'dk',
      width: '220',
      height: '26',
      patternUnits: 'userSpaceOnUse'
    }, defs);
    // Full-coverage sculpted observatory dome cornice anchored at y=0
    H.svgEl('path', {
      d: 'M0 0 L220 0 L220 15 C202 18, 184 18, 165 15 C146 19, 128 22, 110 22 C92 22, 74 19, 55 15 C36 18, 18 18, 0 15 Z',
      fill: 'url(#' + uid + 'dkGrad)'
    }, dkPat);
    // Moonlight silver scalloped bottom stroke only
    H.svgEl('path', {
      d: 'M0 15 C18 18, 36 18, 55 15 C74 19, 92 22, 110 22 C128 22, 146 19, 165 15 C184 18, 202 18, 220 15',
      fill: 'none',
      stroke: '#6b8aa0',
      'stroke-width': '1.05'
    }, dkPat);
    // Inner orbital silver filigree arcs
    H.svgEl('path', {
      d: 'M4 11 C22 14, 38 14, 55 11 C75 15, 92 17.5, 110 17.5 C128 17.5, 145 15, 165 11 C182 14, 198 14, 216 11',
      fill: 'none',
      stroke: '#c4d4df',
      'stroke-width': '0.72',
      opacity: '0.58'
    }, dkPat);
    // Subtle upper hairline accent
    H.svgEl('line', { x1: '0', y1: '4.5', x2: '220', y2: '4.5', stroke: '#4a758d', 'stroke-width': '0.8', opacity: '0.45' }, dkPat);
    // Tiny starlight bead rivets
    var rivets = [18, 36, 55, 76, 93, 127, 144, 165, 184, 202];
    for (var ri = 0; ri < rivets.length; ri++) {
      var rx = rivets[ri];
      var isMajor = rx === 55 || rx === 165;
      H.svgEl('circle', {
        cx: rx, cy: isMajor ? '11.2' : '9.6', r: isMajor ? '1.6' : '0.95',
        fill: isMajor ? '#e4e9ed' : '#7fa1b3', opacity: isMajor ? '0.92' : '0.68'
      }, dkPat);
    }
    // Center 4-point silver-white star keystone crest
    addStar4(dkPat, 110, 12.5, 5.2, 1.2, '#e9f0f4', { stroke: '#365f75', 'stroke-width': '0.45' });
    H.svgEl('circle', { cx: '110', cy: '12.5', r: '1.2', fill: '#ffffff' }, dkPat);

    H.svgEl('rect', { 'class': 'atmo-decor-light', x: '0', y: '0', width: '100%', height: '26', fill: 'url(#' + uid + 'lt)' }, svg);
    H.svgEl('rect', { 'class': 'atmo-decor-dark', x: '0', y: '0', width: '100%', height: '26', fill: 'url(#' + uid + 'dk)' }, svg);
    return svg;
  }

  var _cardCharmSeq = 0;
  function createCardCharmSvg(variantIdx) {
    var uid = 'atmoCharm_' + (++_cardCharmSeq) + '_';
    var idx = variantIdx % 6;
    var svg = H.svgEl('svg', {
      'class': 'atmo-card-accent atmo-card-charm',
      viewBox: '0 0 48 74',
      width: '46',
      height: '72',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, uid + 'gold', 0, 0, 1, 1, [['0%', '#fff3c8'], ['42%', '#e2bc6e'], ['100%', '#8d6628']]);
    addGrad(defs, uid + 'brass', 0, 0, 1, 0, [['0%', '#f2d38a'], ['52%', '#b88d48'], ['100%', '#6d4e1f']]);
    addGrad(defs, uid + 'clay', 0, 0, 1, 0, [['0%', '#d98c64'], ['52%', '#b66944'], ['100%', '#7c3f24']]);
    addGrad(defs, uid + 'crystal', 0, 0, 1, 1, [['0%', '#eef6ff'], ['42%', '#9ec4e8'], ['100%', '#36547e']]);
    addRadialGrad(defs, uid + 'glowAmber', '50%', '50%', '50%', [['0%', '#fff8dc', 0.96], ['44%', '#f5c56b', 0.56], ['100%', '#f5c56b', 0]]);
    addRadialGrad(defs, uid + 'glowGold', '50%', '50%', '50%', [['0%', '#fff6d8', 0.94], ['48%', '#f2cf7e', 0.42], ['100%', '#f2cf7e', 0]]);

    // ---------------- LIGHT: 6 Full-Color Sculpted Botanical Conservatory Charms ----------------
    var ltG = H.svgEl('g', { 'class': 'atmo-decor-light' }, svg);
    // Natural woven twine hanging cord
    H.svgEl('line', { x1: '24', y1: '0', x2: '24', y2: '23', stroke: '#8c6e4e', 'stroke-width': '1.6' }, ltG);
    H.svgEl('circle', { cx: '24', cy: '23', r: '2.2', fill: 'none', stroke: '#73583a', 'stroke-width': '1.1' }, ltG);

    if (idx === 0) {
      // 0: Mini Terracotta Hanging Pot with Trailing Ivy
      H.svgEl('line', { x1: '24', y1: '23', x2: '13', y2: '37', stroke: '#9e7f5c', 'stroke-width': '1.0' }, ltG);
      H.svgEl('line', { x1: '24', y1: '23', x2: '35', y2: '37', stroke: '#9e7f5c', 'stroke-width': '1.0' }, ltG);
      H.svgEl('polygon', { points: '12,38 36,38 32,55 16,55', fill: 'url(#' + uid + 'clay)', stroke: '#6c341d', 'stroke-width': '1.0' }, ltG);
      H.svgEl('rect', { x: '10', y: '34.5', width: '28', height: '4.5', rx: '1.8', fill: 'url(#' + uid + 'clay)', stroke: '#6c341d', 'stroke-width': '0.9' }, ltG);
      addMorningGloryLeaf(ltG, 16, 33, -38, 0.56, '#235e4c', '#98cfb4');
      addMorningGloryLeaf(ltG, 29, 32, 34, 0.58, '#388169', '#bfe3d0');
      addMorningGloryLeaf(ltG, 23, 30, -4, 0.52, '#4e9b80', '#d8f2e4');
      // Trailing ivy vine
      H.svgEl('path', { d: 'M18 39 C12 46, 13 56, 10 64 M31 39 C36 47, 34 54, 37 61', fill: 'none', stroke: '#1f5444', 'stroke-width': '1.2', 'stroke-linecap': 'round' }, ltG);
      addMorningGloryLeaf(ltG, 11, 52, -45, 0.38, '#2d755e', '#bfe3d0');
      addMorningGloryLeaf(ltG, 10, 62, -20, 0.34, '#4e9b80', '#d8f2e4');
      addMorningGloryLeaf(ltG, 36, 54, 38, 0.36, '#388169', '#bfe3d0');
    } else if (idx === 1) {
      // 1: Blooming Sky-Blue & Violet Morning Glory Bell Cluster
      H.svgEl('path', { d: 'M24 23 C20 30, 15 36, 15 44 M24 23 C28 31, 34 38, 33 48', fill: 'none', stroke: '#1f5444', 'stroke-width': '1.4', 'stroke-linecap': 'round' }, ltG);
      addMorningGloryLeaf(ltG, 20, 32, -42, 0.58, '#235e4c', '#a9d8c0');
      addMorningGloryLeaf(ltG, 31, 34, 36, 0.52, '#3d866f', '#cdebe0');
      addMorningGloryBloom(ltG, 16, 46, -16, 1.02, 'blue');
      addMorningGloryBloom(ltG, 32, 50, 18, 0.92, 'violet');
      addMorningGloryBud(ltG, 24, 60, 4, 0.85, 'blue');
    } else if (idx === 2) {
      // 2: Glass Dewdrop Terrarium Bauble with Tiny Emerald Fern
      H.svgEl('rect', { x: '20', y: '24', width: '8', height: '4', rx: '1.2', fill: 'url(#' + uid + 'brass)', stroke: '#6c4d1e', 'stroke-width': '0.7' }, ltG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '16.5', fill: 'rgba(222, 246, 244, 0.72)', stroke: '#4c8682', 'stroke-width': '1.2' }, ltG);
      // Tiny moss floor
      H.svgEl('path', { d: 'M10.5 52 Q24 46 37.5 52 A16.5 16.5 0 0 1 10.5 52 Z', fill: '#3f7e68' }, ltG);
      H.svgEl('path', { d: 'M24 52 C20 44, 17 38, 17 35 M24 52 C27 44, 31 39, 32 36 M24 52 V34', fill: 'none', stroke: '#1b5041', 'stroke-width': '1.5', 'stroke-linecap': 'round' }, ltG);
      addMorningGloryLeaf(ltG, 17, 41, -38, 0.34, '#2c755e', '#c2e8d4');
      addMorningGloryLeaf(ltG, 31, 42, 36, 0.34, '#4e9b80', '#d8f2e4');
      addMorningGloryLeaf(ltG, 24, 35, 0, 0.30, '#6db594', '#eefcf5');
      // Curved glass specular highlight
      H.svgEl('path', { d: 'M13.5 41 A12 12 0 0 1 20 33', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.1', 'stroke-linecap': 'round', opacity: '0.86' }, ltG);
    } else if (idx === 3) {
      // 3: Miniature Antique Brass Greenhouse Storm Lantern
      H.svgEl('circle', { cx: '24', cy: '46', r: '16', fill: 'url(#' + uid + 'glowAmber)', opacity: '0.68' }, ltG);
      H.svgEl('path', { d: 'M17 34 C17 24, 31 24, 31 34', fill: 'none', stroke: '#7a5620', 'stroke-width': '1.5' }, ltG);
      H.svgEl('path', { d: 'M14 34 L24 27 L34 34 Z', fill: 'url(#' + uid + 'brass)', stroke: '#6c4d1e', 'stroke-width': '0.9' }, ltG);
      H.svgEl('rect', { x: '15.5', y: '34', width: '17', height: '21', rx: '3', fill: '#fff5d4', stroke: '#9c7232', 'stroke-width': '1.2' }, ltG);
      H.svgEl('path', { d: 'M24 39 C27 43, 27 47, 24 49.5 C21 47, 21 43, 24 39 Z', fill: '#f5a623' }, ltG);
      H.svgEl('path', { d: 'M24 42 C25.5 44.5, 25.5 46.5, 24 47.8 C22.5 46.5, 22.5 44.5, 24 42 Z', fill: '#ffffff' }, ltG);
      H.svgEl('rect', { x: '13', y: '54', width: '22', height: '6', rx: '2', fill: 'url(#' + uid + 'brass)', stroke: '#6c4d1e', 'stroke-width': '0.9' }, ltG);
    } else if (idx === 4) {
      // 4: Pressed Monstera Leaf in Octagonal Brass & Glass Frame
      H.svgEl('polygon', {
        points: '16,28 32,28 39,35 39,53 32,60 16,60 9,53 9,35',
        fill: 'rgba(244, 252, 250, 0.84)', stroke: '#b88d48', 'stroke-width': '2.0', 'stroke-linejoin': 'round'
      }, ltG);
      H.svgEl('path', {
        d: 'M24 55 C16 50, 13 42, 16 35 C19 32, 22 33, 24 36 C26 33, 29 32, 32 35 C35 42, 32 50, 24 55 Z',
        fill: '#2c6d59', stroke: '#184235', 'stroke-width': '0.7'
      }, ltG);
      H.svgEl('path', { d: 'M24 54 V36 M24 42 L18 39 M24 42 L30 39 M24 48 L19 46 M24 48 L29 46', fill: 'none', stroke: '#bfe5d2', 'stroke-width': '0.85', 'stroke-linecap': 'round' }, ltG);
      H.svgEl('line', { x1: '13', y1: '36', x2: '20', y2: '30', stroke: '#ffffff', 'stroke-width': '1.6', opacity: '0.72' }, ltG);
    } else {
      // 5: Crystal Rain-Chime with Dewdrop Beads & Blossom
      addMorningGloryBloom(ltG, 24, 30, 0, 0.72, 'violet');
      H.svgEl('line', { x1: '24', y1: '36', x2: '24', y2: '48', stroke: '#6c9c96', 'stroke-width': '1.0' }, ltG);
      H.svgEl('circle', { cx: '24', cy: '40', r: '2.6', fill: '#e8faf8', stroke: '#4d827e', 'stroke-width': '0.7' }, ltG);
      H.svgEl('path', {
        d: 'M24 45 C31 54, 32 61, 24 65 C16 61, 17 54, 24 45 Z',
        fill: 'url(#' + uid + 'crystal)', stroke: '#3f767c', 'stroke-width': '1.0'
      }, ltG);
      H.svgEl('path', { d: 'M20 53 L24 49 L25 58 Z', fill: '#ffffff', opacity: '0.68' }, ltG);
      H.svgEl('circle', { cx: '20.6', cy: '55', r: '1.5', fill: '#ffffff' }, ltG);
    }

    // ---------------- DARK: 6 Pure Astronomical Talismans (Obsidian / Silver / Astral Violet) ----------------
    var dkG = H.svgEl('g', { 'class': 'atmo-decor-dark' }, svg);
    addGrad(defs, uid + 'silver', 0, 0, 1, 1, [['0%', '#ffffff'], ['46%', '#e0e3f2'], ['100%', '#7696aa']]);
    addGrad(defs, uid + 'nebula', 0, 0, 1, 1, [['0%', '#e4e9ed'], ['50%', '#7fa1b3'], ['100%', '#3b677e']]);
    addRadialGrad(defs, uid + 'glowIce', '50%', '50%', '50%', [['0%', '#ffffff', 0.94], ['46%', '#8eb2c6', 0.42], ['100%', '#365f75', 0]]);
    // Fine moonlight-silver hanging chain
    H.svgEl('line', { x1: '24', y1: '0', x2: '24', y2: '24', stroke: '#8eb2c6', 'stroke-width': '1.3', 'stroke-dasharray': '2.4 1.6' }, dkG);
    H.svgEl('circle', { cx: '24', cy: '24', r: '2.3', fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.1' }, dkG);

    if (idx === 0) {
      // 0: Silver Crescent Moon & Polaris Star
      H.svgEl('circle', { cx: '24', cy: '45', r: '19', fill: 'url(#' + uid + 'glowIce)', opacity: '0.42' }, dkG);
      H.svgEl('path', {
        d: 'M28.5 29 A16.5 16.5 0 1 0 37 54 A12.8 12.8 0 1 1 28.5 29 Z',
        fill: 'url(#' + uid + 'silver)', stroke: '#365f75', 'stroke-width': '0.9'
      }, dkG);
      H.svgEl('path', { d: 'M23 33 A13 13 0 0 0 13 48', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.1', 'stroke-linecap': 'round', opacity: '0.72' }, dkG);
      addStar4(dkG, 30.8, 42, 7.2, 1.45, '#e9f0f4', { stroke: '#59859d', 'stroke-width': '0.45' });
      H.svgEl('circle', { cx: '30.8', cy: '42', r: '1.3', fill: '#fff4d4' }, dkG);
    } else if (idx === 1) {
      // 1: Silver-Violet Armillary Sphere
      H.svgEl('circle', { cx: '24', cy: '45', r: '17', fill: 'url(#' + uid + 'glowIce)', opacity: '0.30' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '15', fill: 'none', stroke: 'url(#' + uid + 'silver)', 'stroke-width': '2.1' }, dkG);
      H.svgEl('ellipse', { cx: '24', cy: '45', rx: '15', ry: '5.5', transform: 'rotate(-28 24 45)', fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.3' }, dkG);
      H.svgEl('ellipse', { cx: '24', cy: '45', rx: '15', ry: '5.5', transform: 'rotate(28 24 45)', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '1.05', opacity: '0.84' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '6.0', fill: '#19222b', stroke: '#8eb2c6', 'stroke-width': '1.1' }, dkG);
      addStar4(dkG, 24, 45, 4.4, 0.9, '#e4e9ed', {});
    } else if (idx === 2) {
      // 2: Ringed Planet (Saturn) in Silver & Astral Violet
      H.svgEl('circle', { cx: '24', cy: '45', r: '18', fill: 'url(#' + uid + 'glowIce)', opacity: '0.32' }, dkG);
      H.svgEl('path', { d: 'M5 45 A19 5.6 0 0 1 43 45', transform: 'rotate(-20 24 45)', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '2.0', opacity: '0.56' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '11.0', fill: 'url(#' + uid + 'nebula)', stroke: '#365f75', 'stroke-width': '0.9' }, dkG);
      H.svgEl('path', { d: 'M14 42 Q24 45 34 41', fill: 'none', stroke: '#e9f0f4', 'stroke-width': '1.0', opacity: '0.45' }, dkG);
      H.svgEl('path', { d: 'M5 45 A19 5.6 0 0 0 43 45', transform: 'rotate(-20 24 45)', fill: 'none', stroke: '#e4e9ed', 'stroke-width': '2.2', opacity: '0.95' }, dkG);
      H.svgEl('circle', { cx: '36', cy: '36', r: '1.6', fill: '#7cc2a4' }, dkG);
    } else if (idx === 3) {
      // 3: Total Solar Eclipse with Silver Corona & Diamond Ring
      H.svgEl('circle', { cx: '24', cy: '45', r: '20', fill: 'url(#' + uid + 'glowIce)', opacity: '0.48' }, dkG);
      for (var ri = 0; ri < 8; ri++) {
        var rAng = ri * 45;
        H.svgEl('polygon', {
          points: '24,27 26.4,37 21.6,37',
          transform: 'rotate(' + rAng + ' 24 45)',
          fill: ri % 2 === 0 ? '#e4e9ed' : '#7fa1b3'
        }, dkG);
      }
      H.svgEl('circle', { cx: '24', cy: '45', r: '10.6', fill: '#0d0e16', stroke: '#e4e9ed', 'stroke-width': '1.5' }, dkG);
      addStar4(dkG, 31.4, 37.8, 5.4, 0.9, '#ffffff', { opacity: '0.98' });
      H.svgEl('circle', { cx: '31.4', cy: '37.8', r: '1.3', fill: '#fff4d4' }, dkG);
    } else if (idx === 4) {
      // 4: Astral Observatory Compass
      H.svgEl('circle', { cx: '24', cy: '45', r: '16', fill: '#19222b', stroke: 'url(#' + uid + 'silver)', 'stroke-width': '2.4' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '12.6', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.7', 'stroke-dasharray': '1.8 2.2' }, dkG);
      H.svgEl('polygon', { points: '24,30 27.2,45 20.8,45', fill: '#e4e9ed' }, dkG);
      H.svgEl('polygon', { points: '24,60 27.2,45 20.8,45', fill: '#4a758d' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '45', r: '2.6', fill: '#19222b', stroke: '#e4e9ed', 'stroke-width': '1.1' }, dkG);
      addStar4(dkG, 24, 65, 4.0, 0.85, '#8eb2c6', {});
    } else {
      // 5: Nebula Crystal Prism Pendant
      H.svgEl('circle', { cx: '24', cy: '46', r: '18', fill: 'url(#' + uid + 'glowIce)', opacity: '0.32' }, dkG);
      H.svgEl('polygon', {
        points: '24,26 35,44 24,65 13,44',
        fill: 'url(#' + uid + 'nebula)', stroke: '#e4e9ed', 'stroke-width': '1.2', 'stroke-linejoin': 'round'
      }, dkG);
      H.svgEl('polygon', { points: '24,26 35,44 24,44', fill: '#ffffff', opacity: '0.36' }, dkG);
      H.svgEl('polygon', { points: '24,44 35,44 24,65', fill: '#19232c', opacity: '0.42' }, dkG);
      H.svgEl('path', { d: 'M13 44 H35 M19 34 L24 26 L29 34', fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.1' }, dkG);
      H.svgEl('circle', { cx: '24', cy: '44', r: '2.0', fill: '#ffffff', opacity: '0.9' }, dkG);
    }

    return svg;
  }

  var _atmoBlockSeq = 0;
  function nextAtmoBlockUid(prefix) {
    return prefix + (++_atmoBlockSeq) + '_';
  }

  function prepCardSceneSvg(svg, prefix, cls, viewBox, par) {
    if (!svg) return null;
    namespaceSvgIds(svg, prefix, true);
    svg.setAttribute('class', cls);
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('preserveAspectRatio', par || 'xMaxYMid slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    // Remove heavy duplicate flying actors / scrims from cropped background card slice
    var drop = svg.querySelectorAll('.atmo-desktop-scrim, .atmo-life-butterfly, .atmo-life-dragonfly, .atmo-life-ufo, .atmo-shoot-streak');
    for (var i = 0; i < drop.length; i++) {
      if (drop[i].parentNode) drop[i].parentNode.removeChild(drop[i]);
    }
    return svg;
  }

  function createHeroCardArt() {
    var uid = nextAtmoBlockUid('atmoHc_');
    var wrap = document.createElement('div');
    wrap.className = 'atmo-block-art atmo-hero-art';
    wrap.setAttribute('aria-hidden', 'true');

    var sc = NS.scenes || (global.Zincate && global.Zincate.Effects &&
      global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.scenes);
    if (sc && typeof sc.createLightHeroSvg === 'function' && typeof sc.createDarkHeroSvg === 'function') {
      var ltScene = prepCardSceneSvg(
        sc.createLightHeroSvg({ idPrefix: uid + 'srcLt_' }),
        uid + 'lt_',
        'atmo-decor-light atmo-card-scene-svg is-hero',
        '560 0 800 380',
        'xMaxYMax slice'
      );
      if (ltScene) wrap.appendChild(ltScene);

      var dkScene = prepCardSceneSvg(
        sc.createDarkHeroSvg({ idPrefix: uid + 'srcDk_' }),
        uid + 'dk_',
        'atmo-decor-dark atmo-card-scene-svg is-hero',
        '540 0 820 380',
        'xMaxYMax slice'
      );
      if (dkScene) wrap.appendChild(dkScene);
    }

    // Crisp foreground corner craft matching Light (Morning Glory vine + dew) & Dark (Obsidian/Brass Astrolabe)
    var fg = H.svgEl('svg', {
      'class': 'atmo-art-fg',
      viewBox: '0 0 240 160',
      preserveAspectRatio: 'xMaxYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, fg);
    addRadialGrad(defs, uid + 'glowIce', '50%', '50%', '50%', [
      ['0%', '#e4e9ed', 0.42],
      ['48%', '#7fa1b3', 0.16],
      ['100%', '#365f75', 0]
    ]);
    var lt = H.svgEl('g', { 'class': 'atmo-decor-light' }, fg);
    H.svgEl('path', {
      d: 'M240 4 Q182 18 124 60 M214 10 Q176 40 156 84',
      fill: 'none', stroke: '#235a4c', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.72'
    }, lt);
    addMorningGloryLeaf(lt, 212, 18, -32, 0.72, '#235a4c', '#bfe3d0');
    addMorningGloryLeaf(lt, 178, 30, -48, 0.64, '#388169', '#cdebe0');
    addMorningGloryLeaf(lt, 190, 48, 36, 0.58, '#2d725b', '#bfe3d0');
    addMorningGloryBloom(lt, 162, 44, -18, 0.78, 'blue');
    addMorningGloryBloom(lt, 200, 62, 18, 0.68, 'violet');
    addMorningGloryBud(lt, 138, 60, -28, 0.70, 'blue');
    H.svgEl('line', { x1: '124', y1: '60', x2: '124', y2: '78', stroke: '#4e8a84', 'stroke-width': '0.8', opacity: '0.68' }, lt);
    H.svgEl('path', { d: 'M124 76 C127.5 81 128 85 124 87 C120 85 120.5 81 124 76 Z', fill: '#f4fcfb', stroke: '#4d827e', 'stroke-width': '0.75' }, lt);

    var dk = H.svgEl('g', { 'class': 'atmo-decor-dark' }, fg);
    H.svgEl('circle', { cx: '234', cy: '6', r: '116', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', opacity: '0.32' }, dk);
    H.svgEl('circle', { cx: '234', cy: '6', r: '88', fill: 'none', stroke: '#c7a87e', 'stroke-width': '0.85', 'stroke-dasharray': '3.5 5', opacity: '0.50' }, dk);
    H.svgEl('circle', { cx: '234', cy: '6', r: '60', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.75', opacity: '0.34' }, dk);
    H.svgEl('ellipse', { cx: '198', cy: '38', rx: '44', ry: '15', transform: 'rotate(-28 198 38)', fill: 'none', stroke: '#c7a87e', 'stroke-width': '0.8', opacity: '0.48' }, dk);
    H.svgEl('path', { d: 'M126 42 L162 56 L192 32 L218 68', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.7', opacity: '0.40' }, dk);
    H.svgEl('circle', { cx: '192', cy: '32', r: '18', fill: 'url(#' + uid + 'glowIce)', 'class': 'atmo-card-twinkle' }, dk);
    addStar4(dk, 192, 32, 7.6, 1.5, '#e4e9ed', { stroke: '#7fa1b3', 'stroke-width': '0.4', 'class': 'atmo-card-twinkle' });
    H.svgEl('circle', { cx: '192', cy: '32', r: '1.5', fill: '#f0d8a8' }, dk);
    H.svgEl('circle', { cx: '162', cy: '56', r: '2.2', fill: '#8eb2c6', opacity: '0.84' }, dk);
    H.svgEl('circle', { cx: '126', cy: '42', r: '1.8', fill: '#c7a87e', opacity: '0.78' }, dk);
    H.svgEl('circle', { cx: '218', cy: '68', r: '1.9', fill: '#7cc2a4', opacity: '0.76' }, dk);
    H.svgEl('path', { d: 'M208 82 A9 9 0 1 0 218 93 A7.2 7.2 0 1 1 208 82 Z', fill: '#c7a87e', opacity: '0.78' }, dk);
    wrap.appendChild(fg);
    return wrap;
  }

  function createResumeBannerArt() {
    var uid = nextAtmoBlockUid('atmoRs_');
    var wrap = document.createElement('div');
    wrap.className = 'atmo-block-art atmo-resume-art';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = H.svgEl('svg', {
      'class': 'atmo-resume-svg',
      viewBox: '0 0 720 100',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, uid + 'aurCyan', '50%', '50%', '50%', [
      ['0%', 'rgba(58, 178, 214, 0.22)', 1],
      ['60%', 'rgba(54, 95, 117, 0.08)', 1],
      ['100%', 'rgba(23, 30, 37, 0)', 1]
    ]);
    addRadialGrad(defs, uid + 'aurTeal', '50%', '50%', '50%', [
      ['0%', 'rgba(124, 194, 164, 0.16)', 1],
      ['65%', 'rgba(31, 40, 49, 0.04)', 1],
      ['100%', 'rgba(23, 30, 37, 0)', 1]
    ]);

    // Light: Conservatory glasshouse arch + Morning Glory flowering vine + dewdrops
    var lt = H.svgEl('g', { 'class': 'atmo-decor-light' }, svg);
    H.svgEl('path', { d: 'M0 100 Q360 -26 720 100', fill: 'none', stroke: '#4a8b74', 'stroke-width': '0.9', opacity: '0.20' }, lt);
    H.svgEl('path', { d: 'M140 100 Q360 12 580 100', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.2', opacity: '0.46' }, lt);
    H.svgEl('path', { d: 'M720 8 Q640 24 560 54 M662 14 Q628 42 610 74', fill: 'none', stroke: '#235a4c', 'stroke-width': '1.4', 'stroke-linecap': 'round', opacity: '0.58' }, lt);
    addMorningGloryLeaf(lt, 676, 20, -34, 0.62, '#235a4c', '#bfe3d0');
    addMorningGloryLeaf(lt, 636, 30, -48, 0.56, '#388169', '#cdebe0');
    addMorningGloryLeaf(lt, 624, 58, 36, 0.50, '#2d725b', '#bfe3d0');
    addMorningGloryBloom(lt, 594, 42, -16, 0.72, 'blue');
    addMorningGloryBloom(lt, 650, 56, 18, 0.62, 'violet');
    addMorningGloryBud(lt, 562, 56, -24, 0.58, 'blue');
    // Left bottom fern tuck
    H.svgEl('path', { d: 'M0 96 Q48 64 98 52', fill: 'none', stroke: '#2d725b', 'stroke-width': '1.1', opacity: '0.36' }, lt);
    addMorningGloryLeaf(lt, 34, 78, -28, 0.44, '#3a826c', '#cdebe0');
    addMorningGloryLeaf(lt, 68, 62, 24, 0.38, '#2d725b', '#bfe3d0');
    // Crystal dewdrops along center glass
    var drops = [[218, 22, 2.8], [326, 62, 2.4], [438, 28, 3.0], [504, 74, 2.2]];
    for (var di = 0; di < drops.length; di++) {
      var dr = drops[di];
      H.svgEl('ellipse', { cx: dr[0], cy: dr[1], rx: dr[2], ry: (dr[2] * 1.25).toFixed(1), fill: '#ffffff', 'fill-opacity': '0.68', stroke: '#4a8b74', 'stroke-width': '0.65' }, lt);
      H.svgEl('circle', { cx: dr[0] - 0.8, cy: dr[1] - 1, r: '0.8', fill: '#ffffff' }, lt);
    }

    // Dark: Harmonized Alpine Obsidian Slate Aurora + 5-Phase Lunar Progression + Constellation
    var dk = H.svgEl('g', { 'class': 'atmo-decor-dark' }, svg);
    H.svgEl('ellipse', { cx: '580', cy: '38', rx: '210', ry: '68', fill: 'url(#' + uid + 'aurCyan)', 'class': 'atmo-card-aurora-breath' }, dk);
    H.svgEl('ellipse', { cx: '180', cy: '86', rx: '190', ry: '58', fill: 'url(#' + uid + 'aurTeal)', 'class': 'atmo-card-aurora-breath' }, dk);
    // Faint orbital meridian arcs
    H.svgEl('ellipse', { cx: '360', cy: '132', rx: '400', ry: '98', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.75', opacity: '0.26' }, dk);
    H.svgEl('ellipse', { cx: '420', cy: '-26', rx: '340', ry: '86', fill: 'none', stroke: '#c7a87e', 'stroke-width': '0.7', 'stroke-dasharray': '3 5', opacity: '0.36' }, dk);
    // 5-phase lunar progression arc on right
    H.svgEl('path', { d: 'M514 68 Q604 18 692 52', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.7', 'stroke-dasharray': '2 3.5', opacity: '0.42' }, dk);
    var phases = [[526, 62, 5.0, 0], [566, 42, 5.5, 1], [608, 34, 6.2, 2], [648, 38, 5.5, 3], [684, 50, 5.8, 4]];
    for (var pi = 0; pi < phases.length; pi++) {
      addMoonPhase(dk, phases[pi][0], phases[pi][1], phases[pi][2], phases[pi][3], '#8eb2c6');
    }
    // Left constellation line + Polaris star
    H.svgEl('path', { d: 'M24 78 L78 48 L138 60 L194 26 L248 42', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.65', opacity: '0.34' }, dk);
    addStar4(dk, 194, 26, 5.6, 1.15, '#e4e9ed', { 'class': 'atmo-card-twinkle' });
    H.svgEl('circle', { cx: '194', cy: '26', r: '1.2', fill: '#c7a87e' }, dk);
    H.svgEl('circle', { cx: '78', cy: '48', r: '1.7', fill: '#8eb2c6', opacity: '0.76' }, dk);
    H.svgEl('circle', { cx: '138', cy: '60', r: '1.4', fill: '#7cc2a4', opacity: '0.68' }, dk);
    H.svgEl('circle', { cx: '248', cy: '42', r: '1.6', fill: '#c7a87e', opacity: '0.74' }, dk);
    addStar4(dk, 456, 24, 4.4, 0.9, '#c7a87e', { 'class': 'atmo-card-twinkle' });

    wrap.appendChild(svg);
    return wrap;
  }

  function createTopicCardArt(idx) {
    var variant = ((idx % 6) + 6) % 6;
    var uid = nextAtmoBlockUid('atmoTp_');
    var wrap = document.createElement('div');
    wrap.className = 'atmo-block-art atmo-topic-art';
    wrap.setAttribute('data-vignette', String(variant));
    wrap.setAttribute('aria-hidden', 'true');

    var svg = H.svgEl('svg', {
      'class': 'atmo-topic-svg',
      viewBox: '0 0 112 112',
      preserveAspectRatio: 'xMaxYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, uid + 'glowAmber', '50%', '50%', '50%', [['0%', '#fff4c8', 0.85], ['50%', '#e8b454', 0.25], ['100%', '#e8b454', 0]]);
    addRadialGrad(defs, uid + 'glowIce', '50%', '50%', '50%', [['0%', '#e4e9ed', 0.44], ['52%', '#7fa1b3', 0.16], ['100%', '#25313c', 0]]);

    var lt = H.svgEl('g', { 'class': 'atmo-decor-light' }, svg);
    var dk = H.svgEl('g', { 'class': 'atmo-decor-dark' }, svg);

    if (variant === 0) {
      // Light: Monstera leaf & crystal dewdrop / Dark: Lunar phases & silver crescent
      H.svgEl('path', { d: 'M108 6 Q76 16 56 44', fill: 'none', stroke: '#235a4c', 'stroke-width': '1.2', opacity: '0.58' }, lt);
      H.svgEl('path', { d: 'M60 44 C46 32 48 16 66 12 C84 10 96 24 88 40 C80 54 68 52 60 44 Z', fill: '#2d725b', 'fill-opacity': '0.32', stroke: '#1d4f3f', 'stroke-width': '0.8' }, lt);
      H.svgEl('path', { d: 'M64 42 Q74 28 84 16 M68 32 L60 24 M74 28 L82 32', fill: 'none', stroke: '#bfe3d4', 'stroke-width': '0.85' }, lt);
      H.svgEl('path', { d: 'M48 56 C52 62 52 66 48 68 C44 66 44 62 48 56 Z', fill: '#ffffff', stroke: '#3c836b', 'stroke-width': '0.75' }, lt);

      H.svgEl('circle', { cx: '78', cy: '32', r: '26', fill: 'url(#' + uid + 'glowIce)' }, dk);
      H.svgEl('path', { d: 'M42 44 A42 42 0 0 1 98 16', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.75', 'stroke-dasharray': '2.5 3.5', opacity: '0.45' }, dk);
      H.svgEl('path', { d: 'M78 14 A18 18 0 1 0 88 44 A14 14 0 1 1 78 14 Z', fill: '#e4e9ed', stroke: '#5c8198', 'stroke-width': '0.7', opacity: '0.88' }, dk);
      addMoonPhase(dk, 50, 34, 4.4, 1, '#8eb2c6');
      addMoonPhase(dk, 62, 54, 3.8, 3, '#c7a87e');
      addStar4(dk, 86, 30, 4.6, 0.9, '#c7a87e', { 'class': 'atmo-card-twinkle' });
    } else if (variant === 1) {
      // Light: Morning Glory trumpet cluster / Dark: Brass-silver armillary sphere
      H.svgEl('path', { d: 'M110 8 Q78 24 52 50', fill: 'none', stroke: '#235a4c', 'stroke-width': '1.2', opacity: '0.60' }, lt);
      addMorningGloryLeaf(lt, 86, 20, -34, 0.56, '#235a4c', '#bfe3d0');
      addMorningGloryBloom(lt, 68, 36, -16, 0.78, 'blue');
      addMorningGloryBloom(lt, 88, 48, 22, 0.62, 'violet');

      H.svgEl('circle', { cx: '78', cy: '36', r: '24', fill: 'url(#' + uid + 'glowIce)', opacity: '0.55' }, dk);
      H.svgEl('circle', { cx: '78', cy: '36', r: '20', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '1.2', opacity: '0.72' }, dk);
      H.svgEl('ellipse', { cx: '78', cy: '36', rx: '20', ry: '7', transform: 'rotate(-28 78 36)', fill: 'none', stroke: '#c7a87e', 'stroke-width': '1.05', opacity: '0.78' }, dk);
      H.svgEl('ellipse', { cx: '78', cy: '36', rx: '20', ry: '7', transform: 'rotate(28 78 36)', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.9', opacity: '0.58' }, dk);
      H.svgEl('circle', { cx: '78', cy: '36', r: '4.5', fill: '#171e25', stroke: '#c7a87e', 'stroke-width': '1.0' }, dk);
      addStar4(dk, 78, 36, 3.8, 0.8, '#e4e9ed', {});
    } else if (variant === 2) {
      // Light: Mini glass cloche terrarium sprout / Dark: Ringed Saturn & orbital arc
      H.svgEl('path', { d: 'M62 56 V36 C62 20 70 14 78 14 C86 14 94 20 94 36 V56 Z', fill: '#e6f6f3', 'fill-opacity': '0.68', stroke: '#4d827e', 'stroke-width': '1.0' }, lt);
      H.svgEl('circle', { cx: '78', cy: '11', r: '2.5', fill: '#ffffff', stroke: '#4d827e', 'stroke-width': '0.8' }, lt);
      H.svgEl('rect', { x: '58', y: '55', width: '40', height: '5', rx: '2.5', fill: '#8c6240' }, lt);
      H.svgEl('path', { d: 'M78 52 V34', stroke: '#235a4c', 'stroke-width': '1.4' }, lt);
      addMorningGloryLeaf(lt, 70, 42, -32, 0.34, '#2d725b', '#bfe3d0');
      addMorningGloryLeaf(lt, 86, 40, 32, 0.34, '#3d8a72', '#cdebe0');

      H.svgEl('circle', { cx: '78', cy: '36', r: '22', fill: 'url(#' + uid + 'glowIce)', opacity: '0.45' }, dk);
      H.svgEl('ellipse', { cx: '78', cy: '36', rx: '26', ry: '7.5', transform: 'rotate(-20 78 36)', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '1.4', opacity: '0.48' }, dk);
      H.svgEl('circle', { cx: '78', cy: '36', r: '12', fill: '#2c414f', stroke: '#8eb2c6', 'stroke-width': '0.9' }, dk);
      H.svgEl('path', { d: 'M67 34 Q78 38 89 33', fill: 'none', stroke: '#c7a87e', 'stroke-width': '0.9', opacity: '0.62' }, dk);
      H.svgEl('path', { d: 'M53 41 A26 7.5 0 0 0 103 31', transform: 'rotate(-20 78 36)', fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.5', opacity: '0.86' }, dk);
      H.svgEl('circle', { cx: '96', cy: '22', r: '1.8', fill: '#7cc2a4' }, dk);
    } else if (variant === 3) {
      // Light: Botanical fern & delicate butterfly / Dark: Constellation chart & Polaris star
      H.svgEl('path', { d: 'M106 10 Q80 30 62 62', fill: 'none', stroke: '#2d725b', 'stroke-width': '1.1', opacity: '0.58' }, lt);
      addMorningGloryLeaf(lt, 90, 22, -26, 0.44, '#388169', '#cdebe0');
      addMorningGloryLeaf(lt, 76, 42, 34, 0.40, '#2d725b', '#bfe3d0');
      H.svgEl('path', { d: 'M64 26 C52 16 46 28 58 34 C50 38 56 48 64 38 C72 48 78 38 70 34 C82 28 76 16 64 26 Z', fill: '#7fa8d4', 'fill-opacity': '0.72', stroke: '#3f5f82', 'stroke-width': '0.6' }, lt);

      H.svgEl('circle', { cx: '92', cy: '18', r: '44', fill: 'none', stroke: '#364756', 'stroke-width': '0.8', 'stroke-dasharray': '2.5 3' }, dk);
      H.svgEl('path', { d: 'M48 36 L68 24 L84 42 L98 22', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.9', opacity: '0.62' }, dk);
      addStar4(dk, 68, 24, 6.2, 1.3, '#e4e9ed', { 'class': 'atmo-card-twinkle' });
      addStar4(dk, 98, 22, 4.6, 0.9, '#c7a87e', {});
      H.svgEl('circle', { cx: '84', cy: '42', r: '2.2', fill: '#7cc2a4', opacity: '0.86' }, dk);
      H.svgEl('circle', { cx: '48', cy: '36', r: '1.8', fill: '#8eb2c6', opacity: '0.78' }, dk);
    } else if (variant === 4) {
      // Light: Antique brass greenhouse storm lantern / Dark: Refractor telescope & horizon arc
      H.svgEl('circle', { cx: '78', cy: '38', r: '18', fill: 'url(#' + uid + 'glowAmber)', opacity: '0.62' }, lt);
      H.svgEl('path', { d: 'M68 26 L78 18 L88 26 Z', fill: '#b88d48', stroke: '#6c4d1e', 'stroke-width': '0.8' }, lt);
      H.svgEl('rect', { x: '69', y: '26', width: '18', height: '22', rx: '3', fill: '#fff5d4', stroke: '#9c7232', 'stroke-width': '1.0' }, lt);
      H.svgEl('path', { d: 'M78 32 C81 36 81 40 78 42 C75 40 75 36 78 32 Z', fill: '#f5a623' }, lt);
      H.svgEl('rect', { x: '66', y: '47', width: '24', height: '5', rx: '2', fill: '#b88d48' }, lt);

      H.svgEl('path', { d: 'M46 58 Q78 44 108 58', fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', opacity: '0.46' }, dk);
      H.svgEl('line', { x1: '76', y1: '40', x2: '68', y2: '56', stroke: '#c7a87e', 'stroke-width': '1.2' }, dk);
      H.svgEl('line', { x1: '76', y1: '40', x2: '84', y2: '56', stroke: '#c7a87e', 'stroke-width': '1.2' }, dk);
      H.svgEl('rect', { x: '58', y: '30', width: '34', height: '7', rx: '2.5', transform: 'rotate(-26 75 34)', fill: '#e4e9ed', stroke: '#365f75', 'stroke-width': '0.8' }, dk);
      H.svgEl('rect', { x: '86', y: '21', width: '6', height: '10', rx: '1', transform: 'rotate(-26 89 26)', fill: '#c7a87e' }, dk);
      addStar4(dk, 98, 14, 4.4, 0.9, '#c7a87e', { 'class': 'atmo-card-twinkle' });
    } else {
      // Light: Eucalyptus & crystal rain-chime prism / Dark: Total solar eclipse silver corona
      H.svgEl('line', { x1: '78', y1: '4', x2: '78', y2: '28', stroke: '#4d827e', 'stroke-width': '0.9' }, lt);
      addMorningGloryLeaf(lt, 66, 20, -34, 0.44, '#388169', '#cdebe0');
      addMorningGloryLeaf(lt, 90, 22, 34, 0.42, '#2d725b', '#bfe3d0');
      H.svgEl('path', { d: 'M78 28 C86 38 87 48 78 54 C69 48 70 38 78 28 Z', fill: '#d6f2f0', stroke: '#3f767c', 'stroke-width': '0.95' }, lt);
      H.svgEl('circle', { cx: '75', cy: '41', r: '1.8', fill: '#ffffff' }, lt);

      H.svgEl('circle', { cx: '78', cy: '36', r: '24', fill: 'url(#' + uid + 'glowIce)', opacity: '0.68' }, dk);
      for (var ri = 0; ri < 8; ri++) {
        H.svgEl('polygon', {
          points: '78,16 80.5,27 75.5,27',
          transform: 'rotate(' + (ri * 45) + ' 78 36)',
          fill: ri % 2 === 0 ? '#e4e9ed' : '#7fa1b3',
          opacity: '0.78'
        }, dk);
      }
      H.svgEl('circle', { cx: '78', cy: '36', r: '11', fill: '#10151a', stroke: '#e4e9ed', 'stroke-width': '1.4' }, dk);
      addStar4(dk, 86, 28, 5.4, 1.0, '#ffffff', { 'class': 'atmo-card-twinkle' });
    }

    svg.appendChild(lt);
    svg.appendChild(dk);
    wrap.appendChild(svg);
    return wrap;
  }

  function createSubjectScene(idx) {
    var variant = ((idx % 6) + 6) % 6;
    var uid = nextAtmoBlockUid('atmoSs_');
    var wrap = document.createElement('div');
    wrap.className = 'atmo-subject-scene';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = H.svgEl('svg', {
      'class': 'atmo-subject-scene-svg',
      viewBox: '0 0 320 120',
      preserveAspectRatio: 'xMidYMax slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, uid + 'aur', '50%', '50%', '50%', [
      ['0%', 'rgba(58, 178, 214, 0.14)', 1],
      ['58%', 'rgba(124, 194, 164, 0.06)', 1],
      ['100%', 'rgba(23, 30, 37, 0)', 1]
    ]);

    // Light: Conservatory glass mullions, raindrops & botanical lower-right silhouette
    var lt = H.svgEl('g', { 'class': 'atmo-decor-light' }, svg);
    H.svgEl('path', { d: 'M-20 120 Q160 12 340 120', fill: 'none', stroke: '#3a7a6a', 'stroke-width': '0.9', opacity: '0.14' }, lt);
    H.svgEl('path', { d: 'M320 116 Q256 76 196 98 M304 120 Q272 64 252 34', fill: 'none', stroke: '#2d725b', 'stroke-width': '1.2', opacity: '0.24' }, lt);
    addMorningGloryLeaf(lt, 274, 72, -32, 0.56, '#2d725b', '#cdebe0');
    addMorningGloryLeaf(lt, 232, 92, -46, 0.48, '#3d8a72', '#d8f2e4');
    H.svgEl('ellipse', { cx: String(92 + variant * 28), cy: '78', rx: '2.4', ry: '3.2', fill: '#ffffff', 'fill-opacity': '0.68', stroke: '#4a8b74', 'stroke-width': '0.6' }, lt);

    // Dark: Harmonized Alpine Obsidian Slate horizon, aurora mist & meridian curve
    var dk = H.svgEl('g', { 'class': 'atmo-decor-dark' }, svg);
    H.svgEl('ellipse', { cx: String(110 + variant * 32), cy: '68', rx: '140', ry: '44', fill: 'url(#' + uid + 'aur)' }, dk);
    H.svgEl('path', {
      d: 'M0 102 L48 84 L96 96 L154 74 L214 92 L268 78 L320 90 L320 120 L0 120 Z',
      fill: '#10151a', opacity: '0.54'
    }, dk);
    H.svgEl('path', {
      d: 'M0 102 L48 84 L96 96 L154 74 L214 92 L268 78 L320 90',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', opacity: '0.26'
    }, dk);
    H.svgEl('circle', { cx: '286', cy: '108', r: '64', fill: 'none', stroke: '#c7a87e', 'stroke-width': '0.75', 'stroke-dasharray': '3 4', opacity: '0.28' }, dk);
    H.svgEl('circle', { cx: String(56 + variant * 36), cy: '52', r: '1.3', fill: '#e4e9ed', opacity: '0.56' }, dk);
    H.svgEl('circle', { cx: '264', cy: '48', r: '1.6', fill: '#c7a87e', opacity: '0.62' }, dk);

    svg.appendChild(lt);
    svg.appendChild(dk);
    wrap.appendChild(svg);
    return wrap;
  }

  function decorateSubjectCards() {
    if (S.suspended || S.mode === 'off') return;
    var grid = document.getElementById('subjectsGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.subject-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card.querySelector(':scope > .atmo-subject-scene')) {
        card.insertBefore(createSubjectScene(i), card.firstChild);
      }
      if (!card.querySelector('.atmo-card-rim')) {
        card.insertBefore(createCardRimSvg(), card.firstChild);
      }
      if (!card.querySelector('.atmo-card-accent')) {
        card.insertBefore(createCardCharmSvg(i), card.firstChild);
      }
    }
  }

  function decorateDashboardBlocks() {
    if (S.suspended || S.mode === 'off') return;
    var heroes = document.querySelectorAll('.hero-card');
    for (var h = 0; h < heroes.length; h++) {
      if (!heroes[h].querySelector(':scope > .atmo-block-art')) {
        heroes[h].insertBefore(createHeroCardArt(), heroes[h].firstChild);
      }
    }
    var resumes = document.querySelectorAll('.resume-banner, .resume-session-banner');
    for (var r = 0; r < resumes.length; r++) {
      if (!resumes[r].querySelector(':scope > .atmo-block-art')) {
        resumes[r].insertBefore(createResumeBannerArt(), resumes[r].firstChild);
      }
    }
    var topics = document.querySelectorAll('.topic-card');
    for (var t = 0; t < topics.length; t++) {
      if (!topics[t].querySelector(':scope > .atmo-block-art')) {
        topics[t].insertBefore(createTopicCardArt(t), topics[t].firstChild);
      }
    }
  }

  /* ----------------------------------------------------------------------
     DASHBOARD PROGRESS WIDGET (100% REAL DATA — SYMMETRIC TO XMAS TREE)
     Light: Glass Terrarium / Conservatory Plant (10 growth stages)
     Dark:  Constellation Star Chart / Orrery (10 illuminated stars + aurora)
     ---------------------------------------------------------------------- */
  function readRealDashboardProgress() {
    var subjId = getActiveSubjectId();
    if (!subjId) return null;

    var dataSvc = global.Zincate && global.Zincate.Services && global.Zincate.Services.data;
    var registry = global.Zincate && global.Zincate.Core && global.Zincate.Core.engineRegistry;
    var subj = dataSvc && typeof dataSvc.getSubjectById === 'function'
      ? dataSvc.getSubjectById(subjId)
      : null;

    if (subj && registry && typeof registry.getEngineForSubject === 'function') {
      try {
        var engine = registry.getEngineForSubject(subj);
        if (engine && typeof engine.getDashboardProgress === 'function') {
          var metric = engine.getDashboardProgress(subj);
          if (metric && metric.total > 0) return metric;
        }
      } catch (e) { /* fallback to DOM */ }
    }

    var tile = document.querySelector('#dashboardStats .stat-tile');
    if (tile) {
      var valText = (tile.querySelector('.stat-value') || {}).textContent || '';
      var m = valText.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) {
        var done = parseInt(m[1], 10);
        var total = parseInt(m[2], 10);
        return {
          done: done, total: total,
          pct: total ? Math.round((done / total) * 100) : 0,
          label: 'Tiến độ ngân hàng'
        };
      }
    }
    return null;
  }

  function createTerrariumProgressSvg(pct) {
    var stages = Math.min(10, Math.floor(Math.max(0, pct) / 10));
    var bloom = pct >= 100;
    var svg = H.svgEl('svg', {
      'class': 'atmo-decor-light atmo-prog-svg',
      viewBox: '0 0 148 158',
      width: '132',
      height: '142',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoTerGlass', 0, 0, 1, 1, [['0%', '#ffffff', 0.45], ['50%', '#d2ecea', 0.14], ['100%', '#8cbab8', 0.24]]);
    addGrad(defs, 'atmoTerSoil', 0, 0, 0, 1, [['0%', '#5a4638', 1], ['100%', '#36271e', 1]]);

    // Shadow & brass/wood base
    H.svgEl('ellipse', { cx: '74', cy: '147', rx: '48', ry: '6.5', fill: 'rgba(19, 42, 44, 0.22)' }, svg);
    H.svgEl('rect', { x: '30', y: '134', width: '88', height: '11', rx: '5', fill: '#7e5a3c', stroke: '#4d3523', 'stroke-width': '1.2' }, svg);
    // Glass cloche dome
    H.svgEl('path', {
      d: 'M34 134 V74 C34 40, 52 20, 74 20 C96 20, 114 40, 114 74 V134 Z',
      fill: 'url(#atmoTerGlass)', stroke: '#4e8080', 'stroke-width': '1.6'
    }, svg);
    // Top glass knob
    H.svgEl('circle', { cx: '74', cy: '15', r: '5', fill: '#e6f6f6', stroke: '#4e8080', 'stroke-width': '1.2' }, svg);
    // Layered soil / charcoal drainage / pebble bed inside glass cloche
    H.svgEl('path', { d: 'M36 133 V125 Q74 120 112 125 V133 Z', fill: '#2c302e' }, svg);
    H.svgEl('path', { d: 'M36 126 V118 Q74 110 112 118 V126 Z', fill: 'url(#atmoTerSoil)' }, svg);
    H.svgEl('path', { d: 'M36 120 Q56 112 74 115 Q92 112 112 120 Q74 125 36 120 Z', fill: '#2e6f56', opacity: '0.92' }, svg);
    H.svgEl('ellipse', { cx: '52', cy: '126', rx: '4.5', ry: '2.5', fill: '#97a8a4', opacity: '0.88' }, svg);
    H.svgEl('ellipse', { cx: '66', cy: '129', rx: '3.2', ry: '1.9', fill: '#7e918d', opacity: '0.82' }, svg);
    H.svgEl('ellipse', { cx: '94', cy: '127', rx: '5', ry: '2.4', fill: '#889996', opacity: '0.85' }, svg);

    // Main central stem (grows taller with stages)
    var stemTopY = Math.max(46, 114 - stages * 6.5);
    H.svgEl('path', {
      d: 'M74 122 Q72 ' + Math.round((122 + stemTopY) * 0.5) + ' 74 ' + stemTopY,
      fill: 'none', stroke: stages > 0 ? '#1f5e4e' : '#58706a', 'stroke-width': '2.4', 'stroke-linecap': 'round'
    }, svg);

    // 10 progressive botanical leaves & buds
    var fronds = [
      { d: 'M74 114 C60 112, 50 105, 45 98 C56 98, 66 104, 74 114 Z', c: '#266b5b' },
      { d: 'M74 112 C88 110, 98 102, 103 95 C92 96, 82 102, 74 112 Z', c: '#2d7a67' },
      { d: 'M74 102 C56 96, 46 86, 42 76 C54 78, 66 88, 74 102 Z', c: '#358974' },
      { d: 'M74 100 C92 94, 102 84, 106 74 C94 76, 82 86, 74 100 Z', c: '#267362' },
      { d: 'M74 88 C58 82, 49 72, 48 61 C59 64, 68 74, 74 88 Z', c: '#3d9881' },
      { d: 'M74 86 C90 80, 99 70, 100 59 C89 62, 80 72, 74 86 Z', c: '#2d826e' },
      { d: 'M74 74 C62 66, 56 56, 57 46 C66 50, 72 60, 74 74 Z', c: '#48a890' },
      { d: 'M74 72 C86 64, 92 54, 91 44 C82 48, 76 58, 74 72 Z', c: '#39967f' },
      { cx: 59, cy: 52, r: 4.2, bud: true, c: '#f2b880' },
      { cx: 89, cy: 50, r: 4.2, bud: true, c: '#f2b880' }
    ];
    for (var fi = 0; fi < fronds.length; fi++) {
      var fr = fronds[fi];
      var unlocked = fi < stages;
      if (fr.bud) {
        H.svgEl('circle', {
          cx: fr.cx, cy: fr.cy, r: unlocked ? fr.r : 2.6,
          fill: unlocked ? fr.c : '#8da3a0',
          opacity: unlocked ? '0.96' : '0.32'
        }, svg);
      } else {
        H.svgEl('path', {
          d: fr.d,
          fill: unlocked ? fr.c : '#9eb3b0',
          opacity: unlocked ? '0.95' : '0.24'
        }, svg);
      }
    }

    // Crown blossom at 100%
    if (bloom) {
      H.svgEl('circle', { cx: '74', cy: '40', r: '14', fill: '#ffe5a8', opacity: '0.42', 'class': 'atmo-prog-halo' }, svg);
      var petals = [[74, 31], [82, 37], [79, 46], [69, 46], [66, 37]];
      for (var p = 0; p < petals.length; p++) {
        H.svgEl('circle', { cx: petals[p][0], cy: petals[p][1], r: '5.2', fill: '#fff4d6', stroke: '#d49a52', 'stroke-width': '0.9' }, svg);
      }
      H.svgEl('circle', { cx: '74', cy: '39', r: '4.2', fill: '#f2b84b' }, svg);
    } else {
      H.svgEl('circle', { cx: '74', cy: stemTopY, r: '3.2', fill: stages > 0 ? '#78c4af' : '#96a8a6', opacity: '0.78' }, svg);
    }

    // Glass dome specular highlight & dewdrops
    H.svgEl('path', { d: 'M43 78 C43 52, 54 34, 68 27', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0.68' }, svg);
    H.svgEl('circle', { cx: '104', cy: '56', r: '2.0', fill: '#ffffff', opacity: '0.82' }, svg);
    H.svgEl('circle', { cx: '99', cy: '66', r: '1.3', fill: '#ffffff', opacity: '0.72' }, svg);
    return svg;
  }

  function createConstellationProgressSvg(pct) {
    var lit = Math.min(10, Math.floor(Math.max(0, pct) / 10));
    var complete = pct >= 100;
    var svg = H.svgEl('svg', {
      'class': 'atmo-decor-dark atmo-prog-svg',
      viewBox: '0 0 148 158',
      width: '132',
      height: '142',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoOrrAur', 0, 1, 1, 0, [
      ['0%', '#1ee8a0', 0.88], ['38%', '#5a869e', 0.90], ['74%', '#8eb2c6', 0.86], ['100%', '#e4e9ed', 0.92]
    ]);
    addRadialGrad(defs, 'atmoOrrSpace', '50%', '36%', '64%', [
      ['0%', '#253240', 1], ['65%', '#141b22', 1], ['100%', '#07070c', 1]
    ]);

    // Silver-slate Observatory Orrery pedestal & outer astronomical rings
    H.svgEl('ellipse', { cx: '74', cy: '148', rx: '42', ry: '6', fill: 'rgba(0,0,0,0.52)' }, svg);
    H.svgEl('path', { d: 'M54 146 Q74 138 94 146 Z', fill: '#2a2e44', stroke: '#7fa1b3', 'stroke-width': '0.9' }, svg);
    H.svgEl('rect', { x: '71', y: '128', width: '6', height: '14', fill: '#1f2234' }, svg);
    H.svgEl('circle', { cx: '74', cy: '74', r: '54', fill: 'url(#atmoOrrSpace)', stroke: '#8eb2c6', 'stroke-width': '1.8' }, svg);
    H.svgEl('circle', { cx: '74', cy: '74', r: '46', fill: 'none', stroke: '#364756', 'stroke-width': '0.9', 'stroke-dasharray': '3 3' }, svg);
    H.svgEl('ellipse', { cx: '74', cy: '74', rx: '46', ry: '17', transform: 'rotate(-22 74 74)', fill: 'none', stroke: '#c4d4df', 'stroke-width': '0.9', opacity: '0.46' }, svg);

    // Emerald -> Arctic Blue -> Violet Aurora ring glow (intensifies with progress)
    if (lit > 0) {
      H.svgEl('circle', {
        cx: '74', cy: '74', r: '50',
        fill: 'none', stroke: 'url(#atmoOrrAur)',
        'stroke-width': complete ? '4.8' : '3.0',
        opacity: String((0.30 + (lit / 10) * 0.68).toFixed(2)),
        'class': complete ? 'atmo-prog-halo' : 'atmo-orrery-spin'
      }, svg);
    }

    // 10 constellation star nodes
    var nodes = [
      [42, 92], [54, 82], [66, 90], [78, 76], [92, 84],
      [104, 68], [92, 54], [76, 56], [62, 46], [48, 58]
    ];
    for (var e = 0; e < nodes.length - 1; e++) {
      var edgeLit = (e + 1) < lit;
      H.svgEl('line', {
        x1: nodes[e][0], y1: nodes[e][1],
        x2: nodes[e + 1][0], y2: nodes[e + 1][1],
        stroke: edgeLit ? '#bdd2df' : '#32364d',
        'stroke-width': edgeLit ? '1.35' : '0.8',
        opacity: edgeLit ? '0.88' : '0.44'
      }, svg);
    }
    if (complete) {
      H.svgEl('line', {
        x1: nodes[9][0], y1: nodes[9][1], x2: nodes[0][0], y2: nodes[0][1],
        stroke: '#7cc2a4', 'stroke-width': '1.3', opacity: '0.88'
      }, svg);
    }

    for (var ni = 0; ni < nodes.length; ni++) {
      var nx = nodes[ni][0];
      var ny = nodes[ni][1];
      var isLit = ni < lit;
      var col = ni % 3 === 0 ? '#e9f0f4' : (ni % 3 === 1 ? '#8eb2c6' : '#7cc2a4');
      if (isLit) {
        H.svgEl('circle', { cx: nx, cy: ny, r: '7.4', fill: col, opacity: '0.28' }, svg);
        H.svgEl('path', {
          d: 'M' + nx + ' ' + (ny - 4.4) + ' Q' + (nx + 1.1) + ' ' + (ny - 1.1) + ' ' + (nx + 4.4) + ' ' + ny +
             ' Q' + (nx + 1.1) + ' ' + (ny + 1.1) + ' ' + nx + ' ' + (ny + 4.4) +
             ' Q' + (nx - 1.1) + ' ' + (ny + 1.1) + ' ' + (nx - 4.4) + ' ' + ny +
             ' Q' + (nx - 1.1) + ' ' + (ny - 1.1) + ' ' + nx + ' ' + (ny - 4.4) + ' Z',
          fill: col
        }, svg);
        H.svgEl('circle', { cx: nx, cy: ny, r: '1.3', fill: ni === 0 ? '#fff4d4' : '#ffffff' }, svg);
      } else {
        H.svgEl('circle', { cx: nx, cy: ny, r: '2.5', fill: '#3d415c', opacity: '0.72' }, svg);
      }
    }

    // Center Polaris star at 100%
    if (complete) {
      H.svgEl('circle', { cx: '74', cy: '74', r: '13', fill: '#8fd0ff', opacity: '0.32' }, svg);
      H.svgEl('path', {
        d: 'M74 61 Q76.2 71.8 87 74 Q76.2 76.2 74 87 Q71.8 76.2 61 74 Q71.8 71.8 74 61 Z',
        fill: '#ffffff', stroke: '#8fd0ff', 'stroke-width': '0.8'
      }, svg);
    }
    return svg;
  }

  function syncDashboardAtmoProgress() {
    // Handled natively by React <SubjectProgressDiorama /> — clean up any legacy DOM node
    var existing = document.getElementById('atmoProgressWidget');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
  }

  /* ----------------------------------------------------------------------
     FOOTER DIORAMA — 3-PIECE NON-DISTORTING STAGE (ABOVE FOOTER)
     Dark (96px):  Cosmic Observatory Ridge (0% snow, 0% pines, 0% brown-gold)
                   - Span: smooth nocturnal highland ridge + moonlight rim + faint aurora horizon mist
                   - Left: Parabolic Radio Telescope Dish + blinking beacon + Ursa Minor (Polaris)
                   - Center: Modern Open Observatory Dome with refractor telescope, tiny warm windows
                     & 5-phase Silver Lunar Arc above
                   - Right: Armillary / Meridian Tower + Ringed Saturn & Crescent Moonlet + Lyra
     Light (92px): Conservatory Rainy Sill
                   - Span: wet mossy green-stone sill with tiny flowers & puddle rain ripples
                   - Left: Terracotta Fern & String-of-Pearls pot, Ceramic Hydrangea pot,
                     Brass Watering Can (with falling droplet), & Mini Glass Cloche sprout
                   - Center: Cold-Frame Glass Greenhouse Arch glowing warmly inside + trailing ivy
                   - Right: Breathing Ginger Cat curled by Warm Storm Lantern, Botanical Notebooks
                     + Steaming Teacup, & Lush Monstera deliciosa pot
     ---------------------------------------------------------------------- */

  function buildDarkFooterSpanSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-span-svg',
      width: '100%',
      height: '96',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoDkHorMist', 0, 0, 0, 1, [
      ['0%', '#09090d', 0],
      ['46%', '#18212a', 0.24],
      ['76%', '#222e3a', 0.44],
      ['100%', '#0d0e16', 0.96]
    ]);
    addGrad(defs, 'atmoDkAuroraSill', 0, 0, 1, 0, [
      ['0%', '#365f75', 0.14],
      ['28%', '#6a92a8', 0.18],
      ['52%', '#1ee8a0', 0.16],
      ['76%', '#59859d', 0.18],
      ['100%', '#3a667d', 0.14]
    ]);
    var pat = H.svgEl('pattern', {
      id: 'atmoDkRidgePat',
      width: '320',
      height: '96',
      patternUnits: 'userSpaceOnUse'
    }, defs);
    // Faint vertical celestial meridian ticks
    var mXs = [40, 120, 200, 280];
    for (var mi = 0; mi < mXs.length; mi++) {
      H.svgEl('line', {
        x1: mXs[mi], y1: '24', x2: mXs[mi], y2: '78',
        stroke: '#7a98ab', 'stroke-width': '0.5', 'stroke-dasharray': '1.5 5', opacity: '0.22'
      }, pat);
    }
    // Delicate distant stars above ridge
    var microStars = [
      [22, 38, 0.85, '#dce6ed'], [68, 28, 1.05, '#8eb2c6'], [114, 44, 0.75, '#bdd2df'],
      [158, 30, 0.95, '#ffffff'], [208, 42, 0.80, '#7cc2a4'], [254, 24, 1.0, '#dce6ed'],
      [296, 36, 0.80, '#8eb2c6']
    ];
    for (var si = 0; si < microStars.length; si++) {
      var ms = microStars[si];
      H.svgEl('circle', { cx: ms[0], cy: ms[1], r: ms[2], fill: ms[3], opacity: '0.68' }, pat);
    }
    // Far highland observatory ridge (y: 66..96)
    H.svgEl('path', {
      d: 'M0 78 Q48 66 96 74 Q160 62 224 72 Q278 65 320 78 L320 96 L0 96 Z',
      fill: '#0e151d', opacity: '0.96'
    }, pat);
    // Moonlight-silver ridge rim highlight
    H.svgEl('path', {
      d: 'M0 78 Q48 66 96 74 Q160 62 224 72 Q278 65 320 78',
      fill: 'none', stroke: '#7a98ab', 'stroke-width': '0.9', opacity: '0.42'
    }, pat);
    // Foreground darker obsidian plateau base (y: 80..96)
    H.svgEl('path', {
      d: 'M0 84 Q80 76 160 82 Q240 76 320 84 L320 96 L0 96 Z',
      fill: '#0b0c13'
    }, pat);
    H.svgEl('line', { x1: '0', y1: '95.2', x2: '320', y2: '95.2', stroke: '#7fa1b3', 'stroke-width': '0.9', opacity: '0.40' }, pat);

    H.svgEl('rect', { x: '0', y: '0', width: '100%', height: '96', fill: 'url(#atmoDkHorMist)' }, svg);
    H.svgEl('rect', { x: '0', y: '56', width: '100%', height: '24', fill: 'url(#atmoDkAuroraSill)', opacity: '0.52' }, svg);
    H.svgEl('rect', { x: '0', y: '0', width: '100%', height: '96', fill: 'url(#atmoDkRidgePat)' }, svg);
    return svg;
  }

  function buildDarkFooterCenterSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-center is-observatory',
      viewBox: '0 0 440 96',
      width: '440',
      height: '96',
      preserveAspectRatio: 'xMidYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, 'atmoFtDomeHalo', '50%', '50%', '50%', [
      ['0%', '#7fa1b3', 0.30],
      ['48%', '#20e6a4', 0.12],
      ['78%', '#365f75', 0.10],
      ['100%', '#09090d', 0]
    ]);
    addGrad(defs, 'atmoFtDomeShell', 0, 0, 1, 1, [
      ['0%', '#333652'],
      ['46%', '#1d1f30'],
      ['100%', '#0d0e16']
    ]);
    addGrad(defs, 'atmoFtDomeBase', 0, 0, 0, 1, [
      ['0%', '#1c2630'],
      ['100%', '#11171d']
    ]);
    addGrad(defs, 'atmoFtBeam', 0, 1, 1, 0, [
      ['0%', '#e4e9ed', 0.34],
      ['55%', '#7fa1b3', 0.14],
      ['100%', '#7fa1b3', 0]
    ]);

    // Soft atmospheric aura behind Observatory Dome
    H.svgEl('ellipse', { cx: '220', cy: '60', rx: '150', ry: '42', fill: 'url(#atmoFtDomeHalo)' }, svg);

    // 5-Phase Silver Lunar Arc curving gracefully above the dome
    H.svgEl('path', {
      d: 'M72 48 A164 68 0 0 1 368 48',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', 'stroke-dasharray': '2.5 3.8', opacity: '0.52'
    }, svg);
    var arcMoons = [
      [112, 26, 5.2, 0], [160, 13, 5.8, 1], [220, 8, 6.8, 4], [280, 13, 5.8, 3], [328, 26, 5.2, 2]
    ];
    for (var mi = 0; mi < arcMoons.length; mi++) {
      var am = arcMoons[mi];
      if (mi === 2) {
        H.svgEl('circle', { cx: am[0], cy: am[1], r: '13', fill: '#e4e9ed', opacity: '0.18', 'class': 'atmo-dome-star-pulse' }, svg);
      }
      addMoonPhase(svg, am[0], am[1], am[2], am[3], '#8eb2c6');
    }

    // Subtle refractor starlight sightline beam angling up-right
    H.svgEl('polygon', {
      points: '234,39 240,44 358,2 342,0',
      fill: 'url(#atmoFtBeam)', opacity: '0.60'
    }, svg);

    // Rocky observatory summit terrace under the dome (y: 78..96)
    H.svgEl('path', {
      d: 'M122 96 Q150 76 196 76 L244 76 Q290 76 318 96 Z',
      fill: '#10111a', stroke: '#4a758d', 'stroke-width': '0.75', 'stroke-opacity': '0.45'
    }, svg);

    // Left & Right Low Research Annex Wings
    H.svgEl('rect', { x: '150', y: '72', width: '34', height: '24', rx: '2', fill: 'url(#atmoFtDomeBase)', stroke: '#6b8aa0', 'stroke-width': '0.9' }, svg);
    H.svgEl('rect', { x: '256', y: '72', width: '34', height: '24', rx: '2', fill: 'url(#atmoFtDomeBase)', stroke: '#6b8aa0', 'stroke-width': '0.9' }, svg);
    // Warm tiny observatory research windows (restrained accent!)
    H.svgEl('rect', { x: '160', y: '78', width: '6', height: '8', rx: '1', fill: '#f4cb7e', opacity: '0.88' }, svg);
    H.svgEl('rect', { x: '171', y: '78', width: '6', height: '8', rx: '1', fill: '#f4cb7e', opacity: '0.72' }, svg);
    H.svgEl('rect', { x: '264', y: '78', width: '6', height: '8', rx: '1', fill: '#f4cb7e', opacity: '0.80' }, svg);
    H.svgEl('rect', { x: '275', y: '78', width: '6', height: '8', rx: '1', fill: '#f4cb7e', opacity: '0.90' }, svg);

    // Main Observatory Drum Cylinder
    H.svgEl('rect', { x: '182', y: '58', width: '76', height: '38', fill: 'url(#atmoFtDomeBase)', stroke: '#7a98ab', 'stroke-width': '1.0' }, svg);
    // Horizontal moonlight ring trim around drum collar
    H.svgEl('rect', { x: '179', y: '55', width: '82', height: '5', rx: '2', fill: '#1b2530', stroke: '#8eb2c6', 'stroke-width': '0.9' }, svg);
    // Entry door & narrow arched observation window
    H.svgEl('path', { d: 'M213 96 V82 A7 7 0 0 1 227 82 V96 Z', fill: '#09090f', stroke: '#6b8aa0', 'stroke-width': '0.85' }, svg);
    H.svgEl('rect', { x: '192', y: '68', width: '7', height: '10', rx: '1.2', fill: '#f4cb7e', opacity: '0.90' }, svg);
    H.svgEl('rect', { x: '241', y: '68', width: '7', height: '10', rx: '1.2', fill: '#f4cb7e', opacity: '0.78' }, svg);

    // Modern Hemispherical Observatory Dome Shell (y: 26..56, zero clipping!)
    H.svgEl('path', {
      d: 'M182 56 A38 30 0 0 1 258 56 Z',
      fill: 'url(#atmoFtDomeShell)', stroke: '#8eb2c6', 'stroke-width': '1.2'
    }, svg);
    // Moonlight highlight rib along left dome curve
    H.svgEl('path', {
      d: 'M189 54 A31 24 0 0 1 214 29',
      fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.68'
    }, svg);
    // Open shutter slit
    H.svgEl('path', {
      d: 'M222 26 Q234 32 238 55 L228 55 Q224 36 216 27 Z',
      fill: '#0b1015', stroke: '#7a98ab', 'stroke-width': '0.7'
    }, svg);
    // Refracting Telescope Tube emerging cleanly from open dome slit
    H.svgEl('line', { x1: '226', y1: '47', x2: '243', y2: '35', stroke: '#e4e9ed', 'stroke-width': '4.2', 'stroke-linecap': 'round' }, svg);
    H.svgEl('line', { x1: '226', y1: '47', x2: '243', y2: '35', stroke: '#365f75', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.72' }, svg);
    H.svgEl('circle', { cx: '243.5', cy: '34.5', r: '1.8', fill: '#ffffff' }, svg);

    // Tiny decorative flanking stars
    addStar4(svg, 64, 58, 3.6, 0.8, '#f4f8fc', { 'class': 'atmo-dome-star-pulse' });
    addStar4(svg, 376, 56, 4.0, 0.85, '#ebd092', { 'class': 'atmo-bokeh-2' });
    H.svgEl('circle', { cx: '138', cy: '44', r: '1.4', fill: '#92b3c6', opacity: '0.88' }, svg);
    H.svgEl('circle', { cx: '304', cy: '42', r: '1.4', fill: '#5ce0b0', opacity: '0.88' }, svg);
    return svg;
  }

  function buildDarkFooterLeftSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-corner is-left is-celestial',
      viewBox: '0 0 250 96',
      width: '250',
      height: '96',
      preserveAspectRatio: 'xMinYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    // Ursa Minor / Polaris constellation above radio dish
    H.svgEl('polyline', {
      points: '34,26 58,18 82,22 104,16 124,24 140,14 152,26 124,24',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.8', opacity: '0.62'
    }, svg);
    var uNodes = [
      [34, 26, 4.2, '#ffffff', true],
      [58, 18, 1.8, '#e4e9ed', false],
      [82, 22, 1.6, '#8eb2c6', false],
      [104, 16, 2.0, '#dce6ed', false],
      [124, 24, 1.7, '#bdd2df', false],
      [140, 14, 2.1, '#e4e9ed', false],
      [152, 26, 1.8, '#8eb2c6', false]
    ];
    for (var ui = 0; ui < uNodes.length; ui++) {
      var un = uNodes[ui];
      if (un[4]) {
        H.svgEl('circle', { cx: un[0], cy: un[1], r: '9', fill: '#8eb2c6', opacity: '0.24', 'class': 'atmo-dome-star-pulse' }, svg);
        addStar4(svg, un[0], un[1], un[2], 0.9, un[3], {});
      } else {
        H.svgEl('circle', { cx: un[0], cy: un[1], r: un[2], fill: un[3], opacity: '0.92' }, svg);
      }
    }

    // Rocky cliff ledge supporting the Radio Telescope
    H.svgEl('path', {
      d: 'M0 96 L0 74 Q42 68 88 76 Q128 84 166 96 Z',
      fill: '#0e151d', stroke: '#6b8aa0', 'stroke-width': '0.8', 'stroke-opacity': '0.48'
    }, svg);

    // Parabolic Radio Telescope Dish (x: 42..118, y: 30..82)
    // Concrete/steel pedestal truss
    H.svgEl('polygon', { points: '70,84 88,84 83,66 75,66', fill: '#1c2630', stroke: '#7a98ab', 'stroke-width': '0.9' }, svg);
    H.svgEl('rect', { x: '66', y: '82', width: '26', height: '5', rx: '1.5', fill: '#1b2530', stroke: '#8eb2c6', 'stroke-width': '0.8' }, svg);
    // Dish tilted smoothly up-right
    var dishG = H.svgEl('g', { transform: 'translate(79 58) rotate(-32)' }, svg);
    H.svgEl('path', {
      d: 'M-26 -2 C-20 14, 20 14, 26 -2 L22 -4 C16 8, -16 8, -22 -4 Z',
      fill: '#dce6ed', stroke: '#365f75', 'stroke-width': '1.0'
    }, dishG);
    H.svgEl('path', {
      d: 'M-24 -2 C-18 -8, 18 -8, 24 -2',
      fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.85', opacity: '0.68'
    }, dishG);
    // Tripod receiver boom
    H.svgEl('line', { x1: '-18', y1: '2', x2: '0', y2: '-22', stroke: '#8eb2c6', 'stroke-width': '1.0' }, dishG);
    H.svgEl('line', { x1: '18', y1: '2', x2: '0', y2: '-22', stroke: '#8eb2c6', 'stroke-width': '1.0' }, dishG);
    H.svgEl('line', { x1: '0', y1: '8', x2: '0', y2: '-22', stroke: '#6b8aa0', 'stroke-width': '0.8' }, dishG);
    // Blinking emerald radio beacon at focus tip
    H.svgEl('circle', { cx: '0', cy: '-23', r: '5.5', fill: '#5ce0b0', opacity: '0.52', 'class': 'atmo-radio-beacon' }, dishG);
    H.svgEl('circle', { cx: '0', cy: '-23', r: '2.0', fill: '#ffffff' }, dishG);

    // Distant second mini dish silhouette on far left for scale depth
    H.svgEl('line', { x1: '26', y1: '76', x2: '26', y2: '66', stroke: '#4a758d', 'stroke-width': '2.2' }, svg);
    H.svgEl('path', { d: 'M17 64 Q26 70 35 62', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '1.8', 'stroke-linecap': 'round' }, svg);
    return svg;
  }

  function buildDarkFooterRightSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-corner is-right is-celestial',
      viewBox: '0 0 250 96',
      width: '250',
      height: '96',
      preserveAspectRatio: 'xMaxYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, 'atmoFtPlanetGlow', '50%', '50%', '50%', [
      ['0%', '#bdd2df', 0.34],
      ['56%', '#365f75', 0.16],
      ['100%', '#09090d', 0]
    ]);
    addGrad(defs, 'atmoFtPlanetBody', 0, 0, 1, 1, [
      ['0%', '#e4e9ed'], ['48%', '#7298ad'], ['100%', '#2e4e61']
    ]);

    // Lyra constellation + Vega bright star
    H.svgEl('polyline', {
      points: '64,20 82,28 96,42 82,48 68,36 82,28',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.75', opacity: '0.58'
    }, svg);
    H.svgEl('circle', { cx: '64', cy: '20', r: '6', fill: '#e4e9ed', opacity: '0.24', 'class': 'atmo-dome-star-pulse' }, svg);
    addStar4(svg, 64, 20, 3.6, 0.8, '#ffffff', {});
    H.svgEl('circle', { cx: '82', cy: '28', r: '1.6', fill: '#8eb2c6' }, svg);
    H.svgEl('circle', { cx: '96', cy: '42', r: '1.8', fill: '#7cc2a4' }, svg);
    H.svgEl('circle', { cx: '82', cy: '48', r: '1.6', fill: '#dce6ed' }, svg);
    H.svgEl('circle', { cx: '68', cy: '36', r: '1.5', fill: '#8eb2c6' }, svg);

    // Sweeping orbital ephemeris trajectory arc
    H.svgEl('path', {
      d: 'M18 68 Q128 8 238 56',
      fill: 'none', stroke: '#7fa1b3', 'stroke-width': '0.85', 'stroke-dasharray': '2.6 3.4', opacity: '0.54'
    }, svg);

    // Ringed Saturn + Crescent Moonlet hanging gracefully in right sky
    var pG = H.svgEl('g', { transform: 'translate(148 34)' }, svg);
    H.svgEl('circle', { cx: '0', cy: '0', r: '26', fill: 'url(#atmoFtPlanetGlow)' }, pG);
    H.svgEl('path', {
      d: 'M-26 0 A26 7 0 0 1 26 0',
      transform: 'rotate(-16)',
      fill: 'none', stroke: '#bdd2df', 'stroke-width': '1.6', opacity: '0.52'
    }, pG);
    H.svgEl('circle', { cx: '0', cy: '0', r: '11.4', fill: 'url(#atmoFtPlanetBody)', stroke: '#8eb2c6', 'stroke-width': '0.75' }, pG);
    H.svgEl('path', {
      d: 'M-26 0 A26 7 0 0 0 26 0',
      transform: 'rotate(-16)',
      fill: 'none', stroke: '#e4e9ed', 'stroke-width': '1.9', opacity: '0.92'
    }, pG);
    H.svgEl('path', {
      d: 'M-21 0 A21 5.2 0 0 0 21 0',
      transform: 'rotate(-16)',
      fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.85', opacity: '0.76'
    }, pG);

    // Rocky right highland ledge with sleek Silver Armillary / Meridian Pedestal
    H.svgEl('path', {
      d: 'M250 96 L250 72 Q208 66 164 78 Q128 86 96 96 Z',
      fill: '#0e151d', stroke: '#6b8aa0', 'stroke-width': '0.8', 'stroke-opacity': '0.48'
    }, svg);
    var armX = 204;
    H.svgEl('rect', { x: armX - 10, y: '74', width: '20', height: '5', rx: '1.2', fill: '#1b2530', stroke: '#8eb2c6', 'stroke-width': '0.8' }, svg);
    H.svgEl('rect', { x: armX - 3, y: '56', width: '6', height: '18', fill: '#1c2630', stroke: '#7a98ab', 'stroke-width': '0.7' }, svg);
    H.svgEl('circle', { cx: armX, cy: '44', r: '12', fill: 'none', stroke: '#dce6ed', 'stroke-width': '1.2' }, svg);
    H.svgEl('ellipse', { cx: armX, cy: '44', rx: '12', ry: '4.4', transform: 'rotate(-24 ' + armX + ' 44)', fill: 'none', stroke: '#8eb2c6', 'stroke-width': '0.9' }, svg);
    H.svgEl('circle', { cx: armX, cy: '44', r: '3.6', fill: '#19222b', stroke: '#bdd2df', 'stroke-width': '0.85' }, svg);
    H.svgEl('circle', { cx: armX, cy: '44', r: '1.2', fill: '#ffffff' }, svg);

    addStar4(svg, 224, 20, 3.8, 0.85, '#e4e9ed', { 'class': 'atmo-bokeh-1' });
    return svg;
  }

  function buildLightFooterSpanSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-span-svg',
      width: '100%',
      height: '92',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    var pat = H.svgEl('pattern', {
      id: 'atmoLtStoneSillPat',
      width: '240',
      height: '92',
      patternUnits: 'userSpaceOnUse'
    }, defs);
    // Wet ashlar greenhouse stone sill blocks resting cleanly along y: 72..92
    H.svgEl('rect', { x: '0', y: '72', width: '76', height: '20', fill: '#c8d8d4', stroke: '#85a49d', 'stroke-width': '0.9' }, pat);
    H.svgEl('rect', { x: '76', y: '72', width: '88', height: '20', fill: '#b3c7c2', stroke: '#85a49d', 'stroke-width': '0.9' }, pat);
    H.svgEl('rect', { x: '164', y: '72', width: '76', height: '20', fill: '#c2d3cf', stroke: '#85a49d', 'stroke-width': '0.9' }, pat);
    // Glossy rain-wet top bevel highlight
    H.svgEl('line', { x1: '0', y1: '72.6', x2: '240', y2: '72.6', stroke: '#f0f8f7', 'stroke-width': '1.6' }, pat);

    // Organic creeping moss clusters & tiny white greenhouse blossoms
    H.svgEl('path', { d: 'M14 74 Q26 66 40 70 Q50 67 60 74 Q42 78 22 77 Z', fill: '#286652', opacity: '0.88' }, pat);
    H.svgEl('path', { d: 'M22 73 Q32 68 46 72 Q35 75 22 73 Z', fill: '#6db08d', opacity: '0.76' }, pat);
    H.svgEl('path', { d: 'M152 74 Q166 65 182 70 Q194 67 204 74 Q186 79 162 77 Z', fill: '#357a62', opacity: '0.86' }, pat);
    H.svgEl('path', { d: 'M162 73 Q174 68 188 72 Q178 75 162 73 Z', fill: '#7ec09c', opacity: '0.78' }, pat);
    // Tiny white spring buds rising from moss
    H.svgEl('line', { x1: '34', y1: '70', x2: '32', y2: '63', stroke: '#2d6a56', 'stroke-width': '1.0' }, pat);
    H.svgEl('circle', { cx: '32', cy: '62', r: '2.2', fill: '#fffdf7', stroke: '#6d9b8f', 'stroke-width': '0.5' }, pat);
    H.svgEl('circle', { cx: '32', cy: '62', r: '0.9', fill: '#f2c66b' }, pat);
    H.svgEl('line', { x1: '176', y1: '69', x2: '178', y2: '62', stroke: '#2d6a56', 'stroke-width': '1.0' }, pat);
    H.svgEl('circle', { cx: '178', cy: '61', r: '2.0', fill: '#fffdf7', stroke: '#6d9b8f', 'stroke-width': '0.5' }, pat);
    H.svgEl('circle', { cx: '178', cy: '61', r: '0.8', fill: '#f2c66b' }, pat);

    // Rainwater puddle on stone sill with expanding concentric ripples
    H.svgEl('ellipse', { cx: '112', cy: '81', rx: '26', ry: '4.5', fill: '#e8f6f5', opacity: '0.52' }, pat);
    H.svgEl('ellipse', { 'class': 'atmo-sill-ripple', cx: '104', cy: '81', rx: '9', ry: '2.2', fill: 'none', stroke: '#ffffff', 'stroke-width': '0.9' }, pat);
    H.svgEl('ellipse', { 'class': 'atmo-sill-ripple is-r2', cx: '122', cy: '81.5', rx: '7.5', ry: '1.9', fill: 'none', stroke: '#ffffff', 'stroke-width': '0.8' }, pat);

    // Sparkling raindrops beaded on stone
    var drops = [[78, 79, 2.2], [140, 80, 1.8], [218, 79, 2.1], [54, 83, 1.6]];
    for (var d = 0; d < drops.length; d++) {
      H.svgEl('ellipse', {
        cx: drops[d][0], cy: drops[d][1], rx: drops[d][2], ry: drops[d][2] * 0.72,
        fill: '#f0fbfa', stroke: '#5d8a84', 'stroke-width': '0.55', opacity: '0.92'
      }, pat);
      H.svgEl('circle', { cx: drops[d][0] - 0.6, cy: drops[d][1] - 0.4, r: '0.65', fill: '#FFFFFF' }, pat);
    }

    H.svgEl('rect', { x: '0', y: '0', width: '100%', height: '92', fill: 'url(#atmoLtStoneSillPat)' }, svg);
    return svg;
  }

  /* Light Center Diorama: Cold-frame Conservatory Glass Arch glowing warmly in rain (300x92) */
  function buildLightFooterCenterSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-center is-conservatory',
      viewBox: '0 0 300 92',
      width: '300',
      height: '92',
      preserveAspectRatio: 'xMidYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addRadialGrad(defs, 'atmoLtArchGlow', '50%', '62%', '54%', [
      ['0%', '#fff3c8', 0.88],
      ['44%', '#f5ca72', 0.42],
      ['100%', '#f5ca72', 0]
    ]);
    addGrad(defs, 'atmoLtArchGlass', 0, 0, 0, 1, [
      ['0%', '#e8f7f5', 0.68],
      ['56%', '#cfe9e4', 0.42],
      ['100%', '#98c7be', 0.48]
    ]);

    // Ground shadow on sill
    H.svgEl('ellipse', { cx: '150', cy: '83', rx: '86', ry: '5', fill: '#193d37', opacity: '0.24' }, svg);
    // Warm golden glow radiating from inside the cold-frame greenhouse arch
    H.svgEl('ellipse', { cx: '150', cy: '56', rx: '72', ry: '34', fill: 'url(#atmoLtArchGlow)', 'class': 'atmo-lantern-glow' }, svg);

    // Cold-frame greenhouse glass dome (y: 18..82)
    H.svgEl('path', {
      d: 'M78 82 V52 C78 26, 110 14, 150 14 C190 14, 222 26, 222 52 V82 Z',
      fill: 'url(#atmoLtArchGlass)', stroke: '#2c5c52', 'stroke-width': '1.6'
    }, svg);
    // Interior warm hanging fairy-bulb string glow
    H.svgEl('path', { d: 'M94 36 Q150 48 206 36', fill: 'none', stroke: '#6c5a3c', 'stroke-width': '0.9', opacity: '0.68' }, svg);
    var bulbs = [[112, 41], [131, 44], [150, 45], [169, 44], [188, 41]];
    for (var bi = 0; bi < bulbs.length; bi++) {
      H.svgEl('circle', { cx: bulbs[bi][0], cy: bulbs[bi][1], r: '4.5', fill: '#f6c86e', opacity: '0.42' }, svg);
      H.svgEl('circle', { cx: bulbs[bi][0], cy: bulbs[bi][1], r: '1.8', fill: '#fff8de' }, svg);
    }
    // Silhouetted potted seedlings sheltering inside the warm glasshouse
    H.svgEl('polygon', { points: '108,82 110,70 124,70 126,82', fill: '#9f6142' }, svg);
    H.svgEl('path', { d: 'M117 70 C110 62, 108 56, 112 52 C116 56, 117 62, 117 70 Z', fill: '#2c6c56' }, svg);
    H.svgEl('path', { d: 'M117 70 C124 61, 126 55, 122 52 C118 56, 117 62, 117 70 Z', fill: '#3f8a6e' }, svg);
    H.svgEl('polygon', { points: '141,82 143,68 157,68 159,82', fill: '#8a5236' }, svg);
    H.svgEl('path', { d: 'M150 68 C142 58, 144 50, 150 48 C156 50, 158 58, 150 68 Z', fill: '#235e4b' }, svg);
    H.svgEl('polygon', { points: '174,82 176,71 190,71 192,82', fill: '#5a7e7d' }, svg);
    H.svgEl('path', { d: 'M183 71 C177 63, 179 56, 184 54 C189 58, 189 65, 183 71 Z', fill: '#3f8a6e' }, svg);

    // Conservatory dark-green wrought-iron mullions
    H.svgEl('line', { x1: '106', y1: '24', x2: '106', y2: '82', stroke: '#2c5c52', 'stroke-width': '1.2' }, svg);
    H.svgEl('line', { x1: '150', y1: '14', x2: '150', y2: '82', stroke: '#2c5c52', 'stroke-width': '1.4' }, svg);
    H.svgEl('line', { x1: '194', y1: '24', x2: '194', y2: '82', stroke: '#2c5c52', 'stroke-width': '1.2' }, svg);
    H.svgEl('line', { x1: '78', y1: '52', x2: '222', y2: '52', stroke: '#2c5c52', 'stroke-width': '1.2' }, svg);
    // Low brick/wood curb base
    H.svgEl('rect', { x: '74', y: '78', width: '152', height: '6', rx: '1.5', fill: '#3c5f57', stroke: '#1f3e37', 'stroke-width': '0.9' }, svg);
    // Diagonal specular glass sheen
    H.svgEl('polygon', { points: '96,26 118,20 100,76 86,76', fill: '#ffffff', opacity: '0.28' }, svg);

    // Trailing ivy vine draping across top-left roof of the cold frame
    H.svgEl('path', { d: 'M82 32 C98 18, 118 14, 134 15', fill: 'none', stroke: '#1b433e', 'stroke-width': '1.6', 'stroke-linecap': 'round' }, svg);
    addMorningGloryLeaf(svg, 88, 28, -42, 0.56, '#235e4c', '#a9d8c0');
    addMorningGloryLeaf(svg, 108, 18, -18, 0.52, '#3d866f', '#cdebe0');
    addMorningGloryLeaf(svg, 126, 15, 22, 0.46, '#6db08d', '#e4f8ee');
    addMorningGloryBloom(svg, 100, 21, -12, 0.68, 'blue');
    // Tiny crystal roof-edge crest finial
    H.svgEl('circle', { cx: '150', cy: '11', r: '3.0', fill: '#eaf6f4', stroke: '#2c5c52', 'stroke-width': '0.9' }, svg);
    return svg;
  }

  function buildLightFooterLeftSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-corner is-left',
      viewBox: '0 0 260 92',
      width: '260',
      height: '92',
      preserveAspectRatio: 'xMinYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoLtClay', 0, 0, 1, 0, [['0%', '#d68862'], ['55%', '#b86d48'], ['100%', '#87482c']]);
    addGrad(defs, 'atmoLtBrassCan', 0, 0, 1, 0, [['0%', '#ecc888'], ['48%', '#c89854'], ['100%', '#87602a']]);

    // Ground contact shadows on wet sill (y: 82)
    H.svgEl('ellipse', { cx: '46', cy: '83', rx: '24', ry: '3.8', fill: '#193d37', opacity: '0.26' }, svg);
    H.svgEl('ellipse', { cx: '104', cy: '83', rx: '19', ry: '3.2', fill: '#193d37', opacity: '0.24' }, svg);
    H.svgEl('ellipse', { cx: '166', cy: '83', rx: '22', ry: '3.6', fill: '#193d37', opacity: '0.24' }, svg);
    H.svgEl('ellipse', { cx: '228', cy: '83', rx: '18', ry: '3.2', fill: '#193d37', opacity: '0.22' }, svg);

    // 1. Tall Terracotta Pot with Lush Layered Boston Fern + Trailing String-of-Pearls
    H.svgEl('path', { d: 'M46 56 C32 38, 16 30, 6 34 C16 40, 28 46, 42 56 Z', fill: '#184239' }, svg);
    H.svgEl('path', { d: 'M46 56 C60 36, 76 28, 86 32 C76 39, 62 46, 50 56 Z', fill: '#184239' }, svg);
    H.svgEl('path', { d: 'M46 56 C36 30, 24 16, 16 12 C21 28, 32 42, 43 56 Z', fill: '#286452' }, svg);
    H.svgEl('path', { d: 'M46 56 C56 30, 68 16, 76 12 C71 28, 60 42, 49 56 Z', fill: '#2d705c' }, svg);
    H.svgEl('path', { d: 'M46 56 C43 28, 45 12, 48 6 C52 18, 52 36, 48 56 Z', fill: '#4c9477' }, svg);
    H.svgEl('path', { d: 'M45 56 C34 42, 22 36, 14 40 C24 46, 35 50, 44 56 Z', fill: '#5ca385' }, svg);
    H.svgEl('path', { d: 'M47 56 C58 42, 70 36, 78 40 C68 46, 57 50, 48 56 Z', fill: '#7ebda0' }, svg);
    H.svgEl('polygon', { points: '28,58 64,58 58,83 34,83', fill: 'url(#atmoLtClay)', stroke: '#7a4026', 'stroke-width': '0.9' }, svg);
    H.svgEl('rect', { x: '25', y: '53', width: '42', height: '6', rx: '2', fill: 'url(#atmoLtClay)', stroke: '#7a4026', 'stroke-width': '0.9' }, svg);
    // String-of-pearls draping softly over pot lip
    H.svgEl('path', { d: 'M32 58 Q28 68 25 78 M37 59 Q34 70 33 80', fill: 'none', stroke: '#3a7a62', 'stroke-width': '0.8' }, svg);
    var pearls = [[30, 63], [27, 69], [25, 75], [35, 65], [34, 72], [33, 78]];
    for (var pi = 0; pi < pearls.length; pi++) {
      H.svgEl('circle', { cx: pearls[pi][0], cy: pearls[pi][1], r: '2.1', fill: '#72b890', stroke: '#235643', 'stroke-width': '0.45' }, svg);
    }

    // 2. Ceramic Teal Bowl with Rosette Succulent & Soft Blossom
    var outerPetals = [
      'M104 62 C92 56, 85 48, 88 43 C95 45, 99 52, 104 62 Z',
      'M104 62 C116 56, 123 48, 120 43 C113 45, 109 52, 104 62 Z',
      'M104 62 C95 50, 94 38, 100 35 C104 40, 105 50, 104 62 Z',
      'M104 62 C113 50, 114 38, 108 35 C104 40, 103 50, 104 62 Z'
    ];
    for (var op = 0; op < outerPetals.length; op++) {
      H.svgEl('path', { d: outerPetals[op], fill: op < 2 ? '#2c6b58' : '#4f967a', stroke: '#1b433e', 'stroke-width': '0.55' }, svg);
    }
    H.svgEl('path', { d: 'M104 60 C97 52, 98 44, 104 41 C110 44, 111 52, 104 60 Z', fill: '#88c6a6', stroke: '#2c6b58', 'stroke-width': '0.55' }, svg);
    H.svgEl('circle', { cx: '104', cy: '54', r: '3.2', fill: '#d2ebd9' }, svg);
    H.svgEl('polygon', { points: '87,64 121,64 116,83 92,83', fill: '#5b8287', stroke: '#335256', 'stroke-width': '0.9' }, svg);
    H.svgEl('rect', { x: '84.5', y: '60', width: '39', height: '5', rx: '2', fill: '#6d9499', stroke: '#335256', 'stroke-width': '0.9' }, svg);

    // 3. Antique Brass Watering Can (x: 136..206)
    H.svgEl('path', { d: 'M152 57 C136 55, 135 79, 152 77', fill: 'none', stroke: '#87602a', 'stroke-width': '2.6', 'stroke-linecap': 'round' }, svg);
    H.svgEl('path', { d: 'M152 57 C138 56, 137 77, 152 76', fill: 'none', stroke: '#ecc888', 'stroke-width': '1.0', 'stroke-linecap': 'round' }, svg);
    H.svgEl('path', { d: 'M153 53 C157 40, 173 40, 178 52', fill: 'none', stroke: '#a87c3e', 'stroke-width': '2.0', 'stroke-linecap': 'round' }, svg);
    H.svgEl('path', { d: 'M180 74 L204 48 L206 50 L181 78 Z', fill: 'url(#atmoLtBrassCan)', stroke: '#7a5624', 'stroke-width': '0.8' }, svg);
    H.svgEl('ellipse', { cx: '207.5', cy: '47.5', rx: '3.2', ry: '5.5', transform: 'rotate(-42 207.5 47.5)', fill: '#ecc888', stroke: '#7a5624', 'stroke-width': '0.8' }, svg);
    // Single glistening water drop perched under spout rose
    H.svgEl('path', { d: 'M210 53 C212 56, 212 58, 210 59 C208 58, 208 56, 210 53 Z', fill: '#e8faf9', stroke: '#4d827e', 'stroke-width': '0.5' }, svg);
    H.svgEl('polygon', { points: '153,53 180,53 183,83 150,83', fill: 'url(#atmoLtBrassCan)', stroke: '#7a5624', 'stroke-width': '0.9' }, svg);
    H.svgEl('path', { d: 'M153 53 H168 Q170 58 164 59 H153 Z', fill: '#ecc888', stroke: '#7a5624', 'stroke-width': '0.7' }, svg);
    H.svgEl('line', { x1: '160', y1: '60', x2: '159', y2: '80', stroke: '#fff6de', 'stroke-width': '1.3', 'stroke-linecap': 'round', opacity: '0.68' }, svg);

    // 4. Mini Glass Cloche sheltering a tiny green sprout
    H.svgEl('rect', { x: '214', y: '78', width: '28', height: '5', rx: '2', fill: '#7c5838', stroke: '#4c3420', 'stroke-width': '0.7' }, svg);
    H.svgEl('path', { d: 'M216 78 V62 C216 50, 222 44, 228 44 C234 44, 240 50, 240 62 V78 Z', fill: 'rgba(232, 248, 246, 0.62)', stroke: '#4f8882', 'stroke-width': '1.1' }, svg);
    H.svgEl('circle', { cx: '228', cy: '41', r: '2.4', fill: '#e8f7f5', stroke: '#4f8882', 'stroke-width': '0.8' }, svg);
    H.svgEl('path', { d: 'M228 77 V62', stroke: '#2c6c56', 'stroke-width': '1.5' }, svg);
    H.svgEl('path', { d: 'M228 65 C222 62, 221 56, 226 56 C228 58, 228 62, 228 65 Z', fill: '#4fa07f' }, svg);
    H.svgEl('path', { d: 'M228 63 C234 60, 235 54, 230 54 C228 56, 228 60, 228 63 Z', fill: '#78be9b' }, svg);
    H.svgEl('path', { d: 'M219 64 C219 55, 222 49, 226 47', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.4', 'stroke-linecap': 'round', opacity: '0.78' }, svg);
    return svg;
  }

  function buildLightFooterRightSvg() {
    var svg = H.svgEl('svg', {
      'class': 'atmo-footer-corner is-right',
      viewBox: '0 0 270 92',
      width: '270',
      height: '92',
      preserveAspectRatio: 'xMaxYMax meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = H.svgEl('defs', {}, svg);
    addGrad(defs, 'atmoLtClayR', 0, 0, 1, 0, [['0%', '#d68862'], ['55%', '#b86d48'], ['100%', '#87482c']]);
    addRadialGrad(defs, 'atmoLtStormGlow', '50%', '50%', '50%', [
      ['0%', '#fff8de', 0.94],
      ['36%', '#f5c56b', 0.52],
      ['70%', '#f5c56b', 0.16],
      ['100%', '#f5c56b', 0]
    ]);
    addGrad(defs, 'atmoLtCatBody', 0, 0, 1, 1, [['0%', '#f5c47c'], ['48%', '#e0984b'], ['100%', '#bd7230']]);
    addGrad(defs, 'atmoLtCatHead', 0, 0, 1, 1, [['0%', '#f9d192'], ['55%', '#e7a357'], ['100%', '#c87d37']]);
    addGrad(defs, 'atmoLtCatTail', 0, 0, 1, 0, [['0%', '#d4873e'], ['62%', '#eca95f'], ['100%', '#f7ce8c']]);

    // Ground contact shadows on wet sill (y: 83)
    H.svgEl('ellipse', { cx: '34', cy: '83', rx: '22', ry: '3.2', fill: '#193d37', opacity: '0.24' }, svg);
    H.svgEl('ellipse', { cx: '94', cy: '83', rx: '28', ry: '3.6', fill: '#193d37', opacity: '0.24' }, svg);
    H.svgEl('ellipse', { cx: '148', cy: '83', rx: '14', ry: '3.0', fill: '#193d37', opacity: '0.24' }, svg);
    H.svgEl('ellipse', { cx: '214', cy: '83', rx: '26', ry: '3.8', fill: '#193d37', opacity: '0.26' }, svg);

    // 1. Stack of 2 Botanical Field Notebooks + Steaming Teacup (x: 12..54)
    H.svgEl('rect', { x: '12', y: '74', width: '40', height: '8', rx: '1.5', fill: '#2c5c52', stroke: '#193a32', 'stroke-width': '0.8' }, svg);
    H.svgEl('rect', { x: '15', y: '76', width: '34', height: '3.5', fill: '#f4efe2' }, svg);
    H.svgEl('rect', { x: '16', y: '67', width: '34', height: '7', rx: '1.5', fill: '#b86d48', stroke: '#7a4026', 'stroke-width': '0.8' }, svg);
    H.svgEl('rect', { x: '19', y: '69', width: '28', height: '3', fill: '#f7f1e5' }, svg);
    // Tiny porcelain teacup + subtle rising steam wisps
    H.svgEl('path', { d: 'M26 57 H40 V65 C40 67, 26 67, 26 65 Z', fill: '#f8f5ee', stroke: '#8c8376', 'stroke-width': '0.8' }, svg);
    H.svgEl('path', { d: 'M40 59 C44 59, 44 64, 40 64', fill: 'none', stroke: '#8c8376', 'stroke-width': '0.9' }, svg);
    H.svgEl('path', { 'class': 'atmo-tea-steam', d: 'M30 54 Q28 49 31 45 M36 54 Q38 49 35 45', fill: 'none', stroke: '#f0f8f7', 'stroke-width': '1.0', 'stroke-linecap': 'round', opacity: '0.78' }, svg);

    // Warm golden aura from Storm Lantern illuminating the sleeping cat & Monstera
    H.svgEl('circle', { 'class': 'atmo-lantern-glow', cx: '148', cy: '63', r: '38', fill: 'url(#atmoLtStormGlow)' }, svg);

    // 2. Sleeping Ginger Cat curled up warmly (x: 64..122, breathing gently)
    var catG = H.svgEl('g', { 'class': 'atmo-footer-cat atmo-cat-breath', transform: 'translate(32 17)' }, svg);
    H.svgEl('path', {
      d: 'M36 62.5 C34.5 52, 43.5 41.5, 58.5 41.5 C71 41.5, 81.5 47.5, 84.5 57.5 C86 62.5, 82 65.5, 74 65.8 L44 65.8 C38.5 65.8, 36.6 64.5, 36 62.5 Z',
      fill: 'url(#atmoLtCatBody)', stroke: '#8a4e1d', 'stroke-width': '0.8'
    }, catG);
    H.svgEl('path', { d: 'M59 64.8 C62 58.5, 71 57, 79 61 C79 64.5, 73 65.6, 59 64.8 Z', fill: '#fff3dc', opacity: '0.92' }, catG);
    H.svgEl('path', { d: 'M46 44.5 C48.5 46.5, 49.2 50.5, 47.2 53.5 C45.8 50.5, 45.2 47.2, 46 44.5 Z', fill: '#a85b20', opacity: '0.68' }, catG);
    H.svgEl('path', { d: 'M53.5 42.2 C56.4 45, 57.2 49.5, 54.8 53.2 C53.2 49.5, 52.6 45.5, 53.5 42.2 Z', fill: '#a85b20', opacity: '0.72' }, catG);
    H.svgEl('path', { d: 'M61.5 42.2 C64.2 44.8, 64.8 48.8, 62.6 52 C61.2 48.8, 60.8 45.2, 61.5 42.2 Z', fill: '#a85b20', opacity: '0.68' }, catG);
    H.svgEl('path', { d: 'M56 42.6 C66 42.4, 75.5 46.2, 81 52.2', fill: 'none', stroke: '#ffe7ae', 'stroke-width': '1.05', 'stroke-linecap': 'round', opacity: '0.74' }, catG);
    H.svgEl('path', {
      d: 'M38.5 57.8 C34.8 59.2, 34.4 63.6, 39.2 65.4 C45.5 67.2, 56.5 67.2, 64.8 65.6 C67.6 65.0, 68.0 62.2, 64.6 61.6 C58.2 60.6, 48.2 61.2, 42.6 59.4 C40.8 58.8, 39.8 57.6, 38.5 57.8 Z',
      fill: 'url(#atmoLtCatTail)', stroke: '#8a4e1d', 'stroke-width': '0.75', 'stroke-linejoin': 'round'
    }, catG);
    H.svgEl('path', { d: 'M44.2 60.4 Q45.6 63.4 43.8 66.0 M51.5 61.2 Q52.8 63.8 51.2 66.2', fill: 'none', stroke: '#a85b20', 'stroke-width': '1.2', 'stroke-linecap': 'round', opacity: '0.64' }, catG);
    H.svgEl('path', { d: 'M58.4 61.4 C61.8 61.3, 66.6 61.9, 67.1 63.6 C67.4 65.0, 63.8 66.0, 59.0 66.1 C57.8 64.6, 57.6 62.8, 58.4 61.4 Z', fill: '#fff3dc', opacity: '0.95' }, catG);
    H.svgEl('path', { d: 'M65.8 51.5 C64.8 46.2, 67.2 42.2, 70.2 42.8 C72.4 43.3, 74.2 46.8, 74.8 49.6 Z', fill: '#df9548', stroke: '#8a4e1d', 'stroke-width': '0.75', 'stroke-linejoin': 'round' }, catG);
    H.svgEl('path', { d: 'M67.6 49.5 C67.2 46.4, 68.5 44.4, 70 44.8 C71.3 45.2, 72.4 47.4, 72.8 49 Z', fill: '#f6bea8', opacity: '0.88' }, catG);
    H.svgEl('path', { d: 'M78.2 49.2 C79.8 45.2, 82.8 42.6, 85.2 43.6 C87.2 44.5, 87.2 48.8, 85.4 52.8 Z', fill: '#e59f52', stroke: '#8a4e1d', 'stroke-width': '0.75', 'stroke-linejoin': 'round' }, catG);
    H.svgEl('path', { d: 'M80 49.5 C81.1 46.8, 82.8 45.2, 84.2 45.8 C85.2 46.4, 85.1 48.6, 84 51 Z', fill: '#f6bea8', opacity: '0.88' }, catG);
    H.svgEl('path', { d: 'M64.8 56.8 C64.6 50.8, 69.8 47.4, 76.2 47.6 C82.6 47.8, 87.2 51.4, 87 57.2 C86.8 61.8, 82.2 64.6, 75.8 64.6 C69.4 64.6, 65 61.6, 64.8 56.8 Z', fill: 'url(#atmoLtCatHead)', stroke: '#8a4e1d', 'stroke-width': '0.8' }, catG);
    H.svgEl('ellipse', { cx: '76.2', cy: '60.4', rx: '6.2', ry: '3.6', fill: '#fff4df', opacity: '0.92' }, catG);
    H.svgEl('path', { d: 'M74.2 48.2 L74.6 51.2 M76.4 48 L76.4 51.5 M78.6 48.3 L78.2 51.2', stroke: '#a85b20', 'stroke-width': '0.85', 'stroke-linecap': 'round', opacity: '0.62' }, catG);
    H.svgEl('ellipse', { cx: '69.4', cy: '59.2', rx: '2.1', ry: '1.2', fill: '#f29b82', opacity: '0.42' }, catG);
    H.svgEl('ellipse', { cx: '83.0', cy: '59.2', rx: '2.1', ry: '1.2', fill: '#f29b82', opacity: '0.42' }, catG);
    H.svgEl('path', { d: 'M69.4 56.6 Q71.8 58.6 74.1 56.5 M78.5 56.5 Q80.8 58.6 83.1 56.6', fill: 'none', stroke: '#5a3114', 'stroke-width': '1.0', 'stroke-linecap': 'round' }, catG);
    H.svgEl('ellipse', { cx: '76.3', cy: '58.9', rx: '1.25', ry: '0.85', fill: '#d97b72' }, catG);
    H.svgEl('path', { d: 'M74.3 60.4 Q75.3 61.5 76.3 60.2 Q77.3 61.5 78.3 60.4', fill: 'none', stroke: '#7a421d', 'stroke-width': '0.75', 'stroke-linecap': 'round' }, catG);
    H.svgEl('path', { d: 'M67.2 58.6 L62.2 57.6 M67.2 60.1 L62.4 60.5 M85.2 58.6 L90.2 57.6 M85.2 60.1 L90.0 60.5', stroke: '#8a4e1d', 'stroke-width': '0.5', 'stroke-linecap': 'round', opacity: '0.58' }, catG);
    H.svgEl('ellipse', { cx: '71.4', cy: '64.6', rx: '3.6', ry: '2.0', fill: '#fff4df', stroke: '#9e612b', 'stroke-width': '0.65' }, catG);
    H.svgEl('ellipse', { cx: '80.8', cy: '64.6', rx: '3.8', ry: '2.0', fill: '#fff4df', stroke: '#9e612b', 'stroke-width': '0.65' }, catG);

    // 3. Brass Storm Lantern (x: 133..163)
    var lanG = H.svgEl('g', { transform: 'translate(33 17)' }, svg);
    H.svgEl('path', { d: 'M106 36 C106 25, 124 25, 124 36', fill: 'none', stroke: '#8a632c', 'stroke-width': '1.3' }, lanG);
    H.svgEl('path', { d: 'M105 58 C100 50, 100 42, 107 37 M125 58 C130 50, 130 42, 123 37', fill: 'none', stroke: '#a87d3e', 'stroke-width': '1.5' }, lanG);
    H.svgEl('ellipse', { cx: '115', cy: '48', rx: '8.5', ry: '10', fill: '#fff4d2', stroke: '#c99a58', 'stroke-width': '0.9' }, lanG);
    H.svgEl('ellipse', { cx: '115', cy: '48.5', rx: '4.4', ry: '5.8', fill: '#f5c56b', opacity: '0.82' }, lanG);
    H.svgEl('path', { d: 'M115 44 C116.8 46.8, 116.8 49.5, 115 51 C113.2 49.5, 113.2 46.8, 115 44 Z', fill: '#ffffff' }, lanG);
    H.svgEl('path', { d: 'M105 38 Q115 31 125 38 Z', fill: '#c99a58', stroke: '#6e5024', 'stroke-width': '0.85' }, lanG);
    H.svgEl('rect', { x: '112', y: '31.5', width: '6', height: '3.2', rx: '1', fill: '#8a632c' }, lanG);
    H.svgEl('path', { d: 'M103 65 L106 57.5 H124 L127 65 Z', fill: '#c99a58', stroke: '#6e5024', 'stroke-width': '0.9' }, lanG);
    H.svgEl('rect', { x: '102', y: '64', width: '26', height: '2.5', rx: '1', fill: '#8a632c' }, lanG);

    // 4. Lush Monstera deliciosa in Terracotta Pot (x: 174..258)
    var monG = H.svgEl('g', { transform: 'translate(38 17)' }, svg);
    H.svgEl('path', { d: 'M176 44 Q164 26 152 14 M176 44 Q178 18 176 6 M176 44 Q192 26 204 14', fill: 'none', stroke: '#1b433e', 'stroke-width': '1.9' }, monG);
    H.svgEl('path', {
      d: 'M152 18 C138 12, 130 22, 135 32 L143 29 L138 37 C144 43, 156 40, 162 32 C164 24, 159 17, 152 18 Z',
      fill: '#1b433e', stroke: '#122e2b', 'stroke-width': '0.6'
    }, monG);
    H.svgEl('path', {
      d: 'M176 -4 C162 -2, 156 9, 158 20 L167 16 L160 25 C165 34, 174 37, 184 33 L179 26 L189 29 C197 22, 196 8, 187 1 L180 7 L184 -2 C182 -3.5, 179 -4, 176 -4 Z',
      fill: '#2d6a56', stroke: '#1b433e', 'stroke-width': '0.75'
    }, monG);
    H.svgEl('path', { d: 'M176 -1 V32', fill: 'none', stroke: '#88c6a6', 'stroke-width': '0.9', opacity: '0.72' }, monG);
    H.svgEl('path', {
      d: 'M206 10 C217 12, 224 24, 217 34 L209 31 L213 38 C205 42, 194 40, 190 31 C188 22, 196 10, 206 10 Z',
      fill: '#4e8e72', stroke: '#1b433e', 'stroke-width': '0.7'
    }, monG);
    H.svgEl('path', {
      d: 'M164 34 C153 32, 146 40, 153 47 C160 50, 170 47, 174 40 C172 36, 168 34, 164 34 Z',
      fill: '#7fb392', stroke: '#2d6a56', 'stroke-width': '0.6'
    }, monG);
    H.svgEl('circle', { cx: '160', cy: '40', r: '1.8', fill: '#eaf8f7', stroke: '#2d6a56', 'stroke-width': '0.45' }, monG);
    H.svgEl('polygon', { points: '156,43 196,43 191,66 161,66', fill: 'url(#atmoLtClayR)', stroke: '#7a4026', 'stroke-width': '0.9' }, monG);
    H.svgEl('rect', { x: '153', y: '38', width: '46', height: '6', rx: '2', fill: 'url(#atmoLtClayR)', stroke: '#7a4026', 'stroke-width': '0.9' }, monG);
    return svg;
  }

  function injectFooterScene() {
    var footer = document.querySelector('.site-footer');
    if (!footer) return;
    var existing = document.getElementById('atmoFooterScene');
    if (existing) {
      S.footerSceneEl = existing;
      return;
    }

    var scene = document.createElement('div');
    scene.id = 'atmoFooterScene';
    scene.className = 'atmo-footer-scene atmo-footer-diorama';
    scene.setAttribute('aria-hidden', 'true');

    // --- LIGHT MODE: Conservatory Wet Stone Sill + Cold-Frame Arch + Corner Dioramas (92px) ---
    var ltLayer = document.createElement('div');
    ltLayer.className = 'atmo-decor-light atmo-footer-layer';

    var ltSpan = document.createElement('div');
    ltSpan.className = 'atmo-footer-span';
    ltSpan.appendChild(buildLightFooterSpanSvg());
    ltLayer.appendChild(ltSpan);

    ltLayer.appendChild(buildLightFooterCenterSvg());
    ltLayer.appendChild(buildLightFooterLeftSvg());
    ltLayer.appendChild(buildLightFooterRightSvg());
    scene.appendChild(ltLayer);

    // --- DARK MODE: Cosmic Observatory Ridge + Dome + Radio Dish + Armillary & Saturn (96px) ---
    var dkLayer = document.createElement('div');
    dkLayer.className = 'atmo-decor-dark atmo-footer-layer';

    var dkSpan = document.createElement('div');
    dkSpan.className = 'atmo-footer-span';
    dkSpan.appendChild(buildDarkFooterSpanSvg());
    dkLayer.appendChild(dkSpan);

    dkLayer.appendChild(buildDarkFooterCenterSvg());
    dkLayer.appendChild(buildDarkFooterLeftSvg());
    dkLayer.appendChild(buildDarkFooterRightSvg());
    scene.appendChild(dkLayer);

    footer.insertBefore(scene, footer.firstChild);
    S.footerSceneEl = scene;
  }

  function syncDecorVisibility() {
    var hide = Boolean(S.suspended || S.mode === 'off');
    if (S.logoOrnamentEl) S.logoOrnamentEl.hidden = hide;
    if (S.topbarDecorEl) S.topbarDecorEl.hidden = hide;
    if (S.footerSceneEl) S.footerSceneEl.hidden = hide;
    if (!hide) {
      decorateSubjectCards();
      decorateDashboardBlocks();
    }
    syncDashboardAtmoProgress();
  }

  var api = {
    createAtmosphereIcon: createAtmosphereIcon,
    openMenu: openMenu,
    closeMenu: closeMenu,
    syncMenuState: syncMenuState,
    syncThemeHintPosition: syncThemeHintPosition,
    dismissThemeHint: dismissThemeHint,
    injectModeControl: injectModeControl,
    injectHeroPanorama: injectHeroPanorama,
    syncHeroCopy: syncHeroCopy,
    injectLogoOrnament: injectLogoOrnament,
    injectTopbarDecor: injectTopbarDecor,
    decorateSubjectCards: decorateSubjectCards,
    decorateDashboardBlocks: decorateDashboardBlocks,
    syncDashboardAtmoProgress: syncDashboardAtmoProgress,
    injectFooterScene: injectFooterScene,
    syncDecorVisibility: syncDecorVisibility
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.widgets', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);

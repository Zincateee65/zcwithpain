/* ==========================================================================
   Zincate Seasonal Effects — Interactive Widgets (Countdown, Ornaments, Progress Tree, Gift Box & Mode Menu)
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var C = NS.config;
  var H = NS.helpers;
  var svgEl = H.svgEl;
  var announce = H.announce;
  var getActiveSubjectId = H.getActiveSubjectId;
  var getActiveViewId = H.getActiveViewId;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isInAppReducedMotion = H.isInAppReducedMotion;
  var MODE_META = C.MODE_META;
  var ORNAMENT_BY_CODE = C.ORNAMENT_BY_CODE;

  function injectHeroPanorama() {
    var masthead = document.querySelector('#view-subjects .lobby-masthead');
    if (!masthead) return;

    var existing = document.getElementById('xmasHeroPanorama');
    if (existing && existing.parentNode === masthead) {
      S.heroPanoramaEl = existing;
      S.heroLightSvgEl = document.getElementById('xmasHeroSvgLight');
      S.heroDarkSvgEl = document.getElementById('xmasHeroSvgDark');
      NS.scenes.syncHeroViewBox();
      return;
    }
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    var kpiStrip = document.getElementById('lobbyStats');

    var container = document.createElement('div');
    container.id = 'xmasHeroPanorama';

    var panorama = document.createElement('div');
    panorama.className = 'xmas-hero-panorama';
    S.heroLightSvgEl = NS.scenes.createLightHeroSvg();
    S.heroDarkSvgEl = NS.scenes.createDarkHeroSvg();
    panorama.appendChild(S.heroLightSvgEl);
    panorama.appendChild(S.heroDarkSvgEl);

    var copy = document.createElement('div');
    copy.className = 'xmas-hero-copy';

    var eyebrow = document.createElement('div');
    eyebrow.className = 'xmas-hero-eyebrow';
    eyebrow.textContent = 'Thư viện ôn tập đa môn học • Zincate Edition';

    var h1 = document.createElement('h1');
    h1.className = 'xmas-hero-greeting';
    h1.textContent = 'Một học kì toàn A!';

    var sub = document.createElement('p');
    sub.className = 'xmas-hero-sub';
    sub.textContent = 'Chọn học phần để luyện tập & thi thử chuẩn ma trận — chúc mùa thi kết thúc học phần thật vững vàng.';

    copy.appendChild(eyebrow);
    copy.appendChild(h1);
    copy.appendChild(sub);
    panorama.appendChild(copy);

    container.appendChild(panorama);

    if (kpiStrip && kpiStrip.parentNode === masthead) {
      masthead.insertBefore(container, kpiStrip);
    } else {
      masthead.insertBefore(container, masthead.firstChild);
    }
    S.heroPanoramaEl = container;
    NS.scenes.syncHeroViewBox();
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.initHeroAmbient === 'function') {
      window.ZINCATE_MOTION.initHeroAmbient();
    }
  }

  /* ----------------------------------------------------------------------
     5. SUBJECT CARD SNOW CAPS (NON-DISTORTING PATTERN) & 6 HANGING ORNAMENTS
     ---------------------------------------------------------------------- */
  var _xmasSnowCapSeq = 0;
  function createCardSnowCapSvg() {
    var patId = 'xmasCardSnowPat_' + (++_xmasSnowCapSeq);
    var svg = svgEl('svg', {
      'class': 'xmas-card-snow',
      width: '100%',
      height: '26',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = svgEl('defs');
    var pat = svgEl('pattern', {
      id: patId,
      width: '220',
      height: '26',
      patternUnits: 'userSpaceOnUse'
    });
    // Full-coverage snow blanket flush to y=0
    pat.appendChild(svgEl('path', {
      d: 'M0 0 L220 0 L220 13 C202 13, 194 21, 178 21 C162 21, 154 13, 136 13 C118 13, 110 22, 94 22 C78 22, 70 13, 52 13 C34 13, 26 20, 12 20 C5 20, 2 16, 0 15 Z',
      fill: 'var(--xmas-snow)'
    }));
    // Soft snow depth contour along lower ridge
    pat.appendChild(svgEl('path', {
      d: 'M0 11 C24 14, 42 9, 64 11 C88 13, 108 18, 132 10 C156 12, 174 17, 196 11 C208 9, 214 10, 220 10 L220 13 C202 13, 194 21, 178 21 C162 21, 154 13, 136 13 C118 13, 110 22, 94 22 C78 22, 70 13, 52 13 C34 13, 26 20, 12 20 C5 20, 2 16, 0 15 Z',
      fill: 'var(--xmas-snow-mid)',
      opacity: '0.55'
    }));
    // Crisp scalloped bottom rim stroke only (no hard top line)
    pat.appendChild(svgEl('path', {
      d: 'M0 15 C2 16, 5 20, 12 20 C26 20, 34 13, 52 13 C70 13, 78 22, 94 22 C110 22, 118 13, 136 13 C154 13, 162 21, 178 21 C194 21, 202 13, 220 13',
      fill: 'none',
      stroke: 'var(--xmas-snow-rim)',
      'stroke-width': '1.05'
    }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    svg.appendChild(svgEl('rect', {
      x: '0', y: '0', width: '100%', height: '26',
      fill: 'url(#' + patId + ')'
    }));
    return svg;
  }

  function appendOrnNodes(parent, list) {
    for (var i = 0; i < list.length; i++) {
      parent.appendChild(svgEl(list[i][0], list[i][1]));
    }
  }

  function createOrnamentSvg(kind) {
    var svg = svgEl('svg', {
      'class': 'xmas-card-ornament',
      viewBox: '0 0 46 70',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.appendChild(svgEl('line', { x1: '23', y1: '0', x2: '23', y2: '22', stroke: 'var(--xmas-accent)', 'stroke-width': '1.8' }));
    if (kind === 'bell') {
      appendOrnNodes(svg, [
        ['path', { d: 'M23 20 C16 12 9 17 17 22 M23 20 C30 12 37 17 29 22', fill: '#C82534', stroke: '#780D18', 'stroke-width': '0.8' }],
        ['circle', { cx: '23', cy: '20.5', r: '2.5', fill: '#E63946' }],
        ['path', { d: 'M23 26 C14 26 11 36 10 44 C9 49 5 52 5 54 L41 54 C41 52 37 49 36 44 C35 36 32 26 23 26 Z', fill: '#F2BF4A', stroke: '#8F6112', 'stroke-width': '1.2' }],
        ['rect', { x: '6', y: '50', width: '34', height: '4', rx: '2', fill: '#D9A441', stroke: '#8F6112', 'stroke-width': '0.8' }],
        ['path', { d: 'M16 32 C15 38 14 43 12.5 47', fill: 'none', stroke: '#FFFDF0', 'stroke-width': '2', 'stroke-linecap': 'round', opacity: '0.72' }],
        ['circle', { cx: '23', cy: '57.5', r: '4', fill: '#9E1B24', stroke: '#5E0E14', 'stroke-width': '0.8' }]
      ]);
    } else if (kind === 'stocking') {
      appendOrnNodes(svg, [
        ['rect', { x: '13', y: '21', width: '20', height: '7', rx: '3', fill: '#FFFFFF', stroke: '#B6C8DA', 'stroke-width': '1' }],
        ['path', { d: 'M15 28 H31 V44 C31 49 30 52 24 55 L14 60 C9 62 6 58 8 52 C9.5 47.5 15 47 15 42 Z', fill: '#C82534', stroke: '#780D18', 'stroke-width': '1.2' }],
        ['path', { d: 'M10 53 Q15 55 18 59', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3', 'stroke-linecap': 'round', opacity: '0.9' }],
        ['circle', { cx: '23', cy: '36', r: '2.2', fill: '#F4CE74' }]
      ]);
    } else if (kind === 'candycane') {
      appendOrnNodes(svg, [
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '9', 'stroke-linecap': 'round' }],
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#96A8BA', 'stroke-width': '10.4', 'stroke-linecap': 'round', opacity: '0.28' }],
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '8.6', 'stroke-linecap': 'round' }],
        ['path', { d: 'M15 29 L20 25 M23 22 L28 27 M27 33 L35 30 M27 42 L35 39 M27 51 L35 48', stroke: '#C82534', 'stroke-width': '3.6', 'stroke-linecap': 'round' }],
        ['path', { d: 'M23 22 C18 16 14 20 20 23 M23 22 C28 16 32 20 26 23', fill: '#14563B' }]
      ]);
    } else if (kind === 'snowman') {
      appendOrnNodes(svg, [
        ['circle', { cx: '23', cy: '48', r: '12', fill: '#FFFFFF', stroke: '#9AB2C9', 'stroke-width': '1.2' }],
        ['circle', { cx: '23', cy: '32', r: '8.5', fill: '#FFFFFF', stroke: '#9AB2C9', 'stroke-width': '1.2' }],
        ['rect', { x: '15', y: '38.5', width: '16', height: '3.8', rx: '1.9', fill: '#C82534' }],
        ['path', { d: 'M26 42 L30 50 L27 51 L24 42 Z', fill: '#9E1B24' }],
        ['circle', { cx: '20', cy: '30.5', r: '1.2', fill: '#1E293B' }],
        ['circle', { cx: '26', cy: '30.5', r: '1.2', fill: '#1E293B' }],
        ['path', { d: 'M23 32 L29 33.4 L23 34.6 Z', fill: '#EA7A2A' }],
        ['circle', { cx: '23', cy: '46', r: '1.3', fill: '#1E293B' }],
        ['circle', { cx: '23', cy: '51.5', r: '1.3', fill: '#1E293B' }],
        ['path', { d: 'M16 26 C17 19 29 19 30 26 Z', fill: '#C82534' }],
        ['rect', { x: '14.5', y: '24.2', width: '17', height: '3', rx: '1.5', fill: '#FFFFFF' }]
      ]);
    } else if (kind === 'gift') {
      appendOrnNodes(svg, [
        ['rect', { x: '9', y: '30', width: '28', height: '26', rx: '3', fill: '#C82534', stroke: '#780D18', 'stroke-width': '1.1' }],
        ['rect', { x: '20', y: '30', width: '6', height: '26', fill: '#F4CE74' }],
        ['rect', { x: '9', y: '40.5', width: '28', height: '5.5', fill: '#F4CE74' }],
        ['rect', { x: '7', y: '26', width: '32', height: '7', rx: '2', fill: '#DE3542', stroke: '#780D18', 'stroke-width': '1' }],
        ['rect', { x: '20', y: '26', width: '6', height: '7', fill: '#FFE08C' }],
        ['path', { d: 'M23 26 C16 18 11 22 20 26 M23 26 C30 18 35 22 26 26', fill: 'none', stroke: '#F4CE74', 'stroke-width': '2.6', 'stroke-linecap': 'round' }]
      ]);
    } else {
      appendOrnNodes(svg, [
        ['path', { d: 'M23 21 L27.6 31.8 L39.2 32.6 L30.3 40.3 L33.1 51.8 L23 45.6 L12.9 51.8 L15.7 40.3 L6.8 32.6 L18.4 31.8 Z', fill: '#F2BF4A', stroke: '#9A6914', 'stroke-width': '1.3', 'stroke-linejoin': 'round' }],
        ['path', { d: 'M23 26 L26 33 L32.5 34 L27.4 38.5 L28.8 45 L23 41.5 Z', fill: '#FFF2B2', opacity: '0.52' }]
      ]);
    }
    return svg;
  }

  var _xmasBlockSeq = 0;
  function nextXmasBlockUid(prefix) {
    return prefix + (++_xmasBlockSeq) + '_';
  }

  function namespaceXmasSvgIds(svg, prefix, stripFilters) {
    if (!svg) return svg;
    svg.removeAttribute('id');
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

  function prepXmasCardSceneSvg(svg, prefix, cls, viewBox) {
    if (!svg) return null;
    namespaceXmasSvgIds(svg, prefix, true);
    svg.setAttribute('class', cls);
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('preserveAspectRatio', 'xMaxYMax slice');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    // Remove heavy animated sky actors from cropped card backdrop
    var drop = svg.querySelectorAll('.xmas-sleigh-route, .xmas-bird-flock, .xmas-snow-shed');
    for (var i = 0; i < drop.length; i++) {
      if (drop[i].parentNode) drop[i].parentNode.removeChild(drop[i]);
    }
    return svg;
  }

  function addXmasStar(parent, cx, cy, r, fill, cls) {
    var ir = r * 0.28;
    var attrs = {
      d: 'M' + cx + ' ' + (cy - r) +
         ' L' + (cx + ir) + ' ' + (cy - ir) +
         ' L' + (cx + r) + ' ' + cy +
         ' L' + (cx + ir) + ' ' + (cy + ir) +
         ' L' + cx + ' ' + (cy + r) +
         ' L' + (cx - ir) + ' ' + (cy + ir) +
         ' L' + (cx - r) + ' ' + cy +
         ' L' + (cx - ir) + ' ' + (cy - ir) + ' Z',
      fill: fill
    };
    if (cls) attrs['class'] = cls;
    parent.appendChild(svgEl('path', attrs));
  }

  function addMiniSnowflake(parent, cx, cy, r, color, opacity) {
    var g = svgEl('g', { stroke: color, 'stroke-width': '0.9', 'stroke-linecap': 'round', opacity: String(opacity || 0.56) });
    for (var i = 0; i < 3; i++) {
      var a = (i * Math.PI) / 3;
      var dx = Math.cos(a) * r;
      var dy = Math.sin(a) * r;
      g.appendChild(svgEl('line', {
        x1: (cx - dx).toFixed(1), y1: (cy - dy).toFixed(1),
        x2: (cx + dx).toFixed(1), y2: (cy + dy).toFixed(1)
      }));
    }
    parent.appendChild(g);
  }

  function createHeroCardArt() {
    var uid = nextXmasBlockUid('xmasHc_');
    var wrap = document.createElement('div');
    wrap.className = 'xmas-block-art xmas-hero-art';
    wrap.setAttribute('aria-hidden', 'true');

    if (NS.scenes && typeof NS.scenes.createLightHeroSvg === 'function' && typeof NS.scenes.createDarkHeroSvg === 'function') {
      try {
        var ltScene = prepXmasCardSceneSvg(
          NS.scenes.createLightHeroSvg(),
          uid + 'lt_',
          'xmas-decor-light xmas-card-scene-svg is-hero',
          '560 12 720 340'
        );
        if (ltScene) wrap.appendChild(ltScene);
      } catch (e) { /* keep fg art */ }
      try {
        var dkScene = prepXmasCardSceneSvg(
          NS.scenes.createDarkHeroSvg(),
          uid + 'dk_',
          'xmas-decor-dark xmas-card-scene-svg is-hero',
          '480 10 760 340'
        );
        if (dkScene) wrap.appendChild(dkScene);
      } catch (e) { /* keep fg art */ }
    }

    // Crisp foreground festive bough + bauble (Light) & twinkling fairy-light garland (Dark)
    var fg = svgEl('svg', {
      'class': 'xmas-art-fg',
      viewBox: '0 0 260 150',
      preserveAspectRatio: 'xMaxYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = svgEl('defs');
    var gGold = svgEl('radialGradient', { id: uid + 'bGold', cx: '50%', cy: '50%', r: '50%' });
    gGold.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#fff3c4', 'stop-opacity': '0.96' }));
    gGold.appendChild(svgEl('stop', { offset: '45%', 'stop-color': '#ffd166', 'stop-opacity': '0.36' }));
    gGold.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#ffd166', 'stop-opacity': '0' }));
    defs.appendChild(gGold);
    fg.appendChild(defs);

    var lt = svgEl('g', { 'class': 'xmas-decor-light' });
    lt.appendChild(svgEl('path', { d: 'M260 4 Q196 14 134 48 M224 12 Q184 40 162 72 M198 20 Q160 18 128 12', fill: 'none', stroke: '#14563b', 'stroke-width': '2.1', 'stroke-linecap': 'round', opacity: '0.72' }));
    lt.appendChild(svgEl('path', { d: 'M240 12 L222 30 M214 20 L196 38 M188 28 L170 46 M162 34 L144 50', fill: 'none', stroke: '#2d7a58', 'stroke-width': '1.3', 'stroke-linecap': 'round', opacity: '0.68' }));
    // Gold ribbon bow + suspended ruby ornament
    lt.appendChild(svgEl('path', { d: 'M198 18 C186 8 180 18 194 22 M198 18 C210 8 216 18 202 22', fill: '#d9a441', stroke: '#8c6216', 'stroke-width': '0.7' }));
    lt.appendChild(svgEl('line', { x1: '198', y1: '22', x2: '198', y2: '56', stroke: '#c8912e', 'stroke-width': '1.1' }));
    lt.appendChild(svgEl('circle', { cx: '198', cy: '68', r: '13', fill: '#c82534', stroke: '#780d18', 'stroke-width': '1.1', opacity: '0.92' }));
    lt.appendChild(svgEl('circle', { cx: '194', cy: '63', r: '3.2', fill: '#ffd1d6', opacity: '0.68' }));
    addXmasStar(lt, 198, 68, 5.4, '#f4ce74');
    // Holly berry trio
    lt.appendChild(svgEl('circle', { cx: '164', cy: '32', r: '3.4', fill: '#c82534' }));
    lt.appendChild(svgEl('circle', { cx: '170', cy: '37', r: '2.9', fill: '#de3542' }));
    lt.appendChild(svgEl('circle', { cx: '161', cy: '39', r: '2.7', fill: '#a81e2a' }));
    addMiniSnowflake(lt, 118, 28, 7, '#88b5d8', 0.48);
    fg.appendChild(lt);

    var dk = svgEl('g', { 'class': 'xmas-decor-dark' });
    dk.appendChild(svgEl('path', { d: 'M260 4 Q196 14 134 48 M224 12 Q184 40 162 72', fill: 'none', stroke: '#8dc0e8', 'stroke-width': '1.7', 'stroke-linecap': 'round', opacity: '0.56' }));
    // Draped golden fairy-light garland
    dk.appendChild(svgEl('path', { d: 'M88 4 Q138 30 184 12 Q222 34 260 12', fill: 'none', stroke: '#f2c45a', 'stroke-width': '1.0', opacity: '0.64' }));
    var bulbs = [[116, 17, '#ffd166', 'f1'], [148, 21, '#ff7a85', 'f2'], [184, 12, '#ffd166', 'f3'], [216, 22, '#76f2b4', 'f1'], [246, 17, '#ffd166', 'f2']];
    for (var bi = 0; bi < bulbs.length; bi++) {
      var b = bulbs[bi];
      dk.appendChild(svgEl('circle', { cx: b[0], cy: b[1], r: '9.5', fill: 'url(#' + uid + 'bGold)', 'class': 'xmas-bulb-twinkle ' + b[3] }));
      dk.appendChild(svgEl('circle', { cx: b[0], cy: b[1], r: '2.8', fill: b[2], 'class': 'xmas-bulb-twinkle ' + b[3] }));
    }
    dk.appendChild(svgEl('line', { x1: '198', y1: '18', x2: '198', y2: '54', stroke: '#f2c45a', 'stroke-width': '1.1' }));
    dk.appendChild(svgEl('circle', { cx: '198', cy: '66', r: '20', fill: 'url(#' + uid + 'bGold)', opacity: '0.52' }));
    dk.appendChild(svgEl('circle', { cx: '198', cy: '66', r: '12.5', fill: '#9e1b24', stroke: '#f2c45a', 'stroke-width': '1.2' }));
    addXmasStar(dk, 198, 66, 6.2, '#ffe49c', 'xmas-star-glint');
    addMiniSnowflake(dk, 128, 64, 7.5, '#b8dcf8', 0.42);
    fg.appendChild(dk);

    wrap.appendChild(fg);
    return wrap;
  }

  function createResumeBannerArt() {
    var uid = nextXmasBlockUid('xmasRs_');
    var wrap = document.createElement('div');
    wrap.className = 'xmas-block-art xmas-resume-art';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      'class': 'xmas-resume-svg',
      viewBox: '0 0 720 100',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = svgEl('defs');
    var gBokeh = svgEl('radialGradient', { id: uid + 'bok', cx: '50%', cy: '50%', r: '50%' });
    gBokeh.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#fff3c4', 'stop-opacity': '0.94' }));
    gBokeh.appendChild(svgEl('stop', { offset: '45%', 'stop-color': '#ffd166', 'stop-opacity': '0.32' }));
    gBokeh.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#ffd166', 'stop-opacity': '0' }));
    defs.appendChild(gBokeh);
    svg.appendChild(defs);

    var lt = svgEl('g', { 'class': 'xmas-decor-light' });
    // Scalloped snow rim across top
    lt.appendChild(svgEl('path', {
      d: 'M0 0 H720 V6 Q675 15 640 6 Q595 18 552 6 Q504 14 468 6 Q420 17 378 6 Q326 14 282 6 Q230 18 184 6 Q132 14 90 6 Q44 16 0 7 Z',
      fill: '#dbeefa', opacity: '0.72'
    }));
    // Right evergreen pine sprig + ruby holly & gold bow
    lt.appendChild(svgEl('path', { d: 'M720 8 Q656 20 596 44 M682 14 Q648 38 628 66', fill: 'none', stroke: '#14563b', 'stroke-width': '1.8', 'stroke-linecap': 'round', opacity: '0.62' }));
    lt.appendChild(svgEl('circle', { cx: '656', cy: '28', r: '3.2', fill: '#c82534' }));
    lt.appendChild(svgEl('circle', { cx: '662', cy: '32', r: '2.7', fill: '#de3542' }));
    lt.appendChild(svgEl('circle', { cx: '653', cy: '34', r: '2.6', fill: '#a81e2a' }));
    lt.appendChild(svgEl('path', { d: 'M628 24 C618 16 614 24 624 28 M628 24 C638 16 642 24 632 28', fill: '#d9a441', opacity: '0.88' }));
    addMiniSnowflake(lt, 180, 32, 6, '#88b5d8', 0.42);
    addMiniSnowflake(lt, 430, 62, 7, '#88b5d8', 0.36);
    addMiniSnowflake(lt, 558, 28, 5.5, '#88b5d8', 0.44);
    svg.appendChild(lt);

    var dk = svgEl('g', { 'class': 'xmas-decor-dark' });
    // Draped golden fairy-light strand across top with twinkling bulbs
    dk.appendChild(svgEl('path', { d: 'M0 6 Q90 22 180 6 Q270 24 360 6 Q450 22 540 6 Q630 24 720 6', fill: 'none', stroke: '#f2c45a', 'stroke-width': '0.9', opacity: '0.54' }));
    var strand = [[90, 14, '#ffd166', 'f1'], [180, 6, '#ff7a85', 'f2'], [270, 15, '#ffd166', 'f3'], [360, 6, '#76f2b4', 'f1'], [450, 14, '#ffd166', 'f2'], [540, 6, '#ff7a85', 'f3'], [630, 15, '#ffd166', 'f1']];
    for (var s = 0; s < strand.length; s++) {
      var st = strand[s];
      dk.appendChild(svgEl('circle', { cx: st[0], cy: st[1], r: '10', fill: 'url(#' + uid + 'bok)', 'class': 'xmas-bulb-twinkle ' + st[3] }));
      dk.appendChild(svgEl('circle', { cx: st[0], cy: st[1], r: '2.6', fill: st[2], 'class': 'xmas-bulb-twinkle ' + st[3] }));
    }
    dk.appendChild(svgEl('path', { d: 'M720 12 Q656 26 594 52', fill: 'none', stroke: '#8dc0e8', 'stroke-width': '1.4', 'stroke-linecap': 'round', opacity: '0.48' }));
    addMiniSnowflake(dk, 560, 64, 7.5, '#b8dcf8', 0.36);
    addXmasStar(dk, 676, 46, 7.0, '#ffe49c', 'xmas-star-glint');
    addXmasStar(dk, 636, 62, 4.4, '#ffd166');
    svg.appendChild(dk);

    wrap.appendChild(svg);
    return wrap;
  }

  function createTopicCardArt(idx) {
    var variant = ((idx % 6) + 6) % 6;
    var uid = nextXmasBlockUid('xmasTp_');
    var wrap = document.createElement('div');
    wrap.className = 'xmas-block-art xmas-topic-art';
    wrap.setAttribute('data-vignette', String(variant));
    wrap.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      'class': 'xmas-topic-svg',
      viewBox: '0 0 110 110',
      preserveAspectRatio: 'xMaxYMin meet',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = svgEl('defs');
    var gGlow = svgEl('radialGradient', { id: uid + 'gl', cx: '50%', cy: '50%', r: '50%' });
    gGlow.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#fff4c8', 'stop-opacity': '0.9' }));
    gGlow.appendChild(svgEl('stop', { offset: '50%', 'stop-color': '#ffd166', 'stop-opacity': '0.28' }));
    gGlow.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#ffd166', 'stop-opacity': '0' }));
    defs.appendChild(gGlow);
    svg.appendChild(defs);

    if (variant === 0) {
      // 0: Evergreen Holly & Golden Bell
      svg.appendChild(svgEl('path', { d: 'M76 26 C64 14 52 20 56 30 C64 30 70 28 76 26 Z', fill: '#14563b', opacity: '0.84' }));
      svg.appendChild(svgEl('path', { d: 'M76 26 C88 14 100 20 96 30 C88 30 82 28 76 26 Z', fill: '#1e6e4d', opacity: '0.84' }));
      svg.appendChild(svgEl('circle', { cx: '76', cy: '26', r: '3.2', fill: '#c82534' }));
      svg.appendChild(svgEl('path', { d: 'M76 30 C65 30 62 42 60 52 H92 C90 42 87 30 76 30 Z', fill: '#e8b84f', stroke: '#8f6112', 'stroke-width': '1.0' }));
      svg.appendChild(svgEl('circle', { cx: '76', cy: '55', r: '3.2', fill: '#9e1b24' }));
    } else if (variant === 1) {
      // 1: Snow-Capped Alpine Pines & Guiding Star
      svg.appendChild(svgEl('circle', { cx: '76', cy: '18', r: '12', fill: 'url(#' + uid + 'gl)', 'class': 'xmas-star-glint' }));
      addXmasStar(svg, 76, 18, 6.2, '#f2bf4a', 'xmas-star-glint');
      svg.appendChild(svgEl('polygon', { points: '76,26 56,56 96,56', fill: '#14563b', opacity: '0.86' }));
      svg.appendChild(svgEl('polygon', { points: '76,26 66,41 86,41', fill: '#f4f9ff', opacity: '0.88' }));
      svg.appendChild(svgEl('polygon', { points: '92,36 78,60 106,60', fill: '#1a6b49', opacity: '0.72' }));
    } else if (variant === 2) {
      // 2: Ribbon-Wrapped Holiday Gift Box & Sparkles
      svg.appendChild(svgEl('rect', { x: '62', y: '34', width: '28', height: '24', rx: '3', fill: '#c82534', stroke: '#780d18', 'stroke-width': '0.9' }));
      svg.appendChild(svgEl('rect', { x: '73', y: '34', width: '6', height: '24', fill: '#f4ce74' }));
      svg.appendChild(svgEl('rect', { x: '62', y: '43', width: '28', height: '5.5', fill: '#f4ce74' }));
      svg.appendChild(svgEl('rect', { x: '59', y: '29', width: '34', height: '7', rx: '2', fill: '#de3542', stroke: '#780d18', 'stroke-width': '0.8' }));
      svg.appendChild(svgEl('path', { d: 'M76 29 C68 20 62 24 72 29 M76 29 C84 20 90 24 80 29', fill: 'none', stroke: '#f4ce74', 'stroke-width': '2.4', 'stroke-linecap': 'round' }));
      addXmasStar(svg, 52, 24, 4.4, '#f4ce74', 'xmas-star-glint');
    } else if (variant === 3) {
      // 3: Nordic 6-Point Frost Snowflake & Icicle
      svg.appendChild(svgEl('circle', { cx: '76', cy: '36', r: '18', fill: 'url(#' + uid + 'gl)', opacity: '0.28' }));
      addMiniSnowflake(svg, 76, 36, 17, '#9ec4e8', 0.88);
      addMiniSnowflake(svg, 52, 22, 7.5, '#b8dcf8', 0.68);
      svg.appendChild(svgEl('circle', { cx: '76', cy: '36', r: '3.0', fill: '#c82534' }));
    } else if (variant === 4) {
      // 4: Striped Candy Cane & Pine Sprig Bow
      svg.appendChild(svgEl('path', { d: 'M68 32 C68 20 82 20 82 30 V58', fill: 'none', stroke: '#ffffff', 'stroke-width': '8', 'stroke-linecap': 'round' }));
      svg.appendChild(svgEl('path', { d: 'M68 32 C68 20 82 20 82 30 V58', fill: 'none', stroke: '#9ab2c9', 'stroke-width': '9', 'stroke-linecap': 'round', opacity: '0.28' }));
      svg.appendChild(svgEl('path', { d: 'M68 32 C68 20 82 20 82 30 V58', fill: 'none', stroke: '#ffffff', 'stroke-width': '7.6', 'stroke-linecap': 'round' }));
      svg.appendChild(svgEl('path', { d: 'M66 28 L72 24 M74 21 L80 26 M78 34 L86 30 M78 44 L86 40 M78 53 L86 49', stroke: '#c82534', 'stroke-width': '3.0', 'stroke-linecap': 'round' }));
      svg.appendChild(svgEl('path', { d: 'M75 23 C68 17 64 21 71 25 M75 23 C82 17 86 21 79 25', fill: '#14563b' }));
    } else {
      // 5: Cozy Holiday Storm Lantern with Warm Candlelight
      svg.appendChild(svgEl('circle', { cx: '76', cy: '40', r: '20', fill: 'url(#' + uid + 'gl)', opacity: '0.78' }));
      svg.appendChild(svgEl('path', { d: 'M66 26 L76 18 L86 26 Z', fill: '#c8912e', stroke: '#7c5814', 'stroke-width': '0.9' }));
      svg.appendChild(svgEl('rect', { x: '67', y: '26', width: '18', height: '24', rx: '3', fill: '#fff5d4', stroke: '#9e6f1c', 'stroke-width': '1.0' }));
      svg.appendChild(svgEl('path', { d: 'M76 32 C79.5 37 79.5 41 76 44 C72.5 41 72.5 37 76 32 Z', fill: '#f59e0b' }));
      svg.appendChild(svgEl('rect', { x: '64', y: '49', width: '24', height: '5.5', rx: '2', fill: '#c8912e' }));
    }

    wrap.appendChild(svg);
    return wrap;
  }

  function createSubjectScene(idx) {
    var variant = ((idx % 6) + 6) % 6;
    var wrap = document.createElement('div');
    wrap.className = 'xmas-subject-scene';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      'class': 'xmas-subject-scene-svg',
      viewBox: '0 0 320 96',
      preserveAspectRatio: 'xMidYMax slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    var lt = svgEl('g', { 'class': 'xmas-decor-light' });
    lt.appendChild(svgEl('path', { d: 'M0 78 Q86 58 184 74 T320 66 L320 96 L0 96 Z', fill: '#dbeaf6', opacity: '0.46' }));
    lt.appendChild(svgEl('polygon', { points: '276,42 264,74 288,74', fill: '#14563b', opacity: '0.26' }));
    lt.appendChild(svgEl('polygon', { points: '296,50 286,76 306,76', fill: '#1a6b49', opacity: '0.22' }));
    addMiniSnowflake(lt, 48 + variant * 32, 34, 8, '#88b5d8', 0.34);
    svg.appendChild(lt);

    var dk = svgEl('g', { 'class': 'xmas-decor-dark' });
    dk.appendChild(svgEl('path', { d: 'M0 76 Q86 56 184 72 T320 64 L320 96 L0 96 Z', fill: '#0b1a2a', opacity: '0.56' }));
    dk.appendChild(svgEl('polygon', { points: '276,42 264,74 288,74', fill: '#125241', opacity: '0.44' }));
    dk.appendChild(svgEl('polygon', { points: '296,50 286,76 306,76', fill: '#176b46', opacity: '0.38' }));
    dk.appendChild(svgEl('circle', { cx: String(56 + variant * 36), cy: '44', r: '14', fill: '#ffd77a', opacity: '0.08' }));
    dk.appendChild(svgEl('circle', { cx: String(56 + variant * 36), cy: '44', r: '2.2', fill: '#ffe49c', opacity: '0.52' }));
    addMiniSnowflake(dk, 210, 32, 7.5, '#b8dcf8', 0.28);
    svg.appendChild(dk);

    wrap.appendChild(svg);
    return wrap;
  }

  function decorateSubjectCards() {
    var grid = document.getElementById('subjectsGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.subject-card');
    var fallbackOrder = ['bell', 'stocking', 'candycane', 'snowman', 'gift', 'star'];

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card.querySelector(':scope > .xmas-subject-scene')) {
        card.insertBefore(createSubjectScene(i), card.firstChild);
      }
      if (!card.querySelector('.xmas-card-snow')) {
        card.insertBefore(createCardSnowCapSvg(), card.firstChild);
      }
      if (!card.querySelector('.xmas-card-ornament')) {
        var codeEl = card.querySelector('.subject-code-pill');
        var code = codeEl ? codeEl.textContent.trim().toUpperCase() : '';
        var kind = ORNAMENT_BY_CODE[code] || fallbackOrder[i % fallbackOrder.length];
        card.insertBefore(createOrnamentSvg(kind), card.firstChild);
      }
    }
  }

  function decorateDashboardBlocks() {
    var heroes = document.querySelectorAll('.hero-card');
    for (var h = 0; h < heroes.length; h++) {
      if (!heroes[h].querySelector(':scope > .xmas-block-art')) {
        heroes[h].insertBefore(createHeroCardArt(), heroes[h].firstChild);
      }
    }
    var resumes = document.querySelectorAll('.resume-banner, .resume-session-banner');
    for (var r = 0; r < resumes.length; r++) {
      if (!resumes[r].querySelector(':scope > .xmas-block-art')) {
        resumes[r].insertBefore(createResumeBannerArt(), resumes[r].firstChild);
      }
    }
    var topics = document.querySelectorAll('.topic-card');
    for (var t = 0; t < topics.length; t++) {
      if (!topics[t].querySelector(':scope > .xmas-block-art')) {
        topics[t].insertBefore(createTopicCardArt(t), topics[t].firstChild);
      }
    }
  }

  /* ----------------------------------------------------------------------
     6. DASHBOARD PROGRESS CHRISTMAS TREE (100% Real Data)
     ---------------------------------------------------------------------- */
  function readRealDashboardProgress() {
    var subjId = getActiveSubjectId();
    if (!subjId) return null;

    var dataSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.data;
    var registry = window.Zincate && window.Zincate.Core && window.Zincate.Core.engineRegistry;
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
      } catch (e) {
        // fallback to DOM
      }
    }

    // Objective MCQ/TF subjects: read directly from rendered #dashboardStats so it matches 100%
    var tile = document.querySelector('#dashboardStats .stat-tile');
    if (tile) {
      var valText = (tile.querySelector('.stat-value') || {}).textContent || '';
      var m = valText.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) {
        var done = parseInt(m[1], 10);
        var total = parseInt(m[2], 10);
        return {
          done: done,
          total: total,
          pct: total ? Math.round((done / total) * 100) : 0,
          label: 'Tiến độ ngân hàng'
        };
      }
    }
    return null;
  }

  function createProgressTreeSvg(pct) {
    var litCount = Math.min(10, Math.floor(Math.max(0, pct) / 10));
    var starLit = pct >= 100;
    var bulbs = [
      { cx: 56, cy: 108, c: '#FF6B73' },
      { cx: 74, cy: 112, c: '#FFE07D' },
      { cx: 92, cy: 108, c: '#76F2B4' },
      { cx: 48, cy: 126, c: '#FFE07D' },
      { cx: 74, cy: 128, c: '#FF6B73' },
      { cx: 100, cy: 126, c: '#FFE07D' },
      { cx: 58, cy: 84, c: '#76F2B4' },
      { cx: 88, cy: 84, c: '#FF6B73' },
      { cx: 68, cy: 60, c: '#FFE07D' },
      { cx: 80, cy: 62, c: '#FFF2B2' }
    ];
    var svg = svgEl('svg', { viewBox: '0 0 148 158', width: '132', height: '142', 'aria-hidden': 'true' });
    appendOrnNodes(svg, [
      ['ellipse', { cx: '74', cy: '146', rx: '46', ry: '7', fill: 'rgba(0,0,0,0.28)' }],
      ['rect', { x: '65', y: '132', width: '18', height: '16', rx: '2', fill: '#5A331C' }],
      ['path', { d: 'M74 74 L24 134 Q74 143 124 134 Z', fill: '#104D34' }],
      ['path', { d: 'M74 48 L36 102 Q74 111 112 102 Z', fill: '#176B46' }],
      ['path', { d: 'M74 28 L49 70 Q74 77 99 70 Z', fill: '#23885B' }],
      ['path', { d: 'M36 128 Q74 138 112 128', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3.2', 'stroke-linecap': 'round', opacity: '0.88' }],
      ['path', { d: 'M46 97 Q74 106 102 97', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.6', 'stroke-linecap': 'round', opacity: '0.90' }]
    ]);
    for (var i = 0; i < bulbs.length; i++) {
      var b = bulbs[i];
      if (i < litCount) {
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '8', fill: b.c, opacity: '0.34' }));
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '4.2', fill: b.c }));
      } else {
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '3.4', fill: '#355246', opacity: '0.8' }));
      }
    }
    if (starLit) {
      svg.appendChild(svgEl('circle', { cx: '74', cy: '22', r: '18', fill: '#FFD27A', opacity: '0.52', 'class': 'xmas-topper-halo' }));
      svg.appendChild(svgEl('path', { d: 'M74 6 L78.4 16.5 L89.6 17 L81 24.4 L83.8 35.6 L74 29.4 L64.2 35.6 L67 24.4 L58.4 17 L69.6 16.5 Z', fill: '#FFE285', stroke: '#B77D16', 'stroke-width': '1' }));
    } else {
      svg.appendChild(svgEl('path', { d: 'M74 9 L77.5 17.5 L86.6 18 L79.8 24 L82 33 L74 28 L66 33 L68.2 24 L61.4 18 L70.5 17.5 Z', fill: '#6E7B78', opacity: '0.48', stroke: '#4D5C58', 'stroke-width': '1' }));
    }
    return svg;
  }

  function syncDashboardProgressTree() {
    // Handled natively by React <SubjectProgressDiorama /> — clean up any legacy DOM node
    var existing = document.getElementById('xmasProgressTree');
    if (existing) existing.remove();
  }

  /* ----------------------------------------------------------------------
     7. EXAM RESULT GIFT-BOX REVEAL
     ---------------------------------------------------------------------- */
  function attachGiftRevealIfNeeded() {
    var resultView = document.getElementById('examResultView');
    if (!resultView || resultView.hidden || S.mode !== 'full') return;
    var gauge = document.querySelector('#examResultHero .score-gauge');
    if (!gauge || gauge.getAttribute('data-xmas-gift') === 'done') return;

    gauge.setAttribute('data-xmas-gift', 'done');
    var overlay = document.createElement('div');
    overlay.className = 'xmas-gift-overlay';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xmas-gift-trigger';
    btn.setAttribute('aria-label', 'Mở hộp quà xem điểm thi');

    var svg = svgEl('svg', { viewBox: '0 0 96 86', width: '84', height: '76', 'aria-hidden': 'true' });
    var lidG = svgEl('g', { 'class': 'xmas-gift-lid' });
    appendOrnNodes(lidG, [
      ['rect', { x: '10', y: '20', width: '76', height: '16', rx: '4', fill: '#D12D39', stroke: '#7A0F17', 'stroke-width': '2' }],
      ['rect', { x: '42', y: '20', width: '12', height: '16', fill: '#F4CE74' }],
      ['path', { d: 'M48 20 C34 4 22 14 44 20 M48 20 C62 4 74 14 52 20', fill: 'none', stroke: '#F4CE74', 'stroke-width': '5', 'stroke-linecap': 'round' }]
    ]);
    svg.appendChild(lidG);
    appendOrnNodes(svg, [
      ['rect', { x: '16', y: '36', width: '64', height: '44', rx: '5', fill: '#9E1B24', stroke: '#7A0F17', 'stroke-width': '2' }],
      ['rect', { x: '42', y: '36', width: '12', height: '44', fill: '#F4CE74' }],
      ['rect', { x: '16', y: '54', width: '64', height: '10', fill: '#F4CE74' }]
    ]);

    var label = document.createElement('span');
    label.textContent = 'Mở quà xem điểm';
    btn.appendChild(svg);
    btn.appendChild(label);
    overlay.appendChild(btn);
    gauge.appendChild(overlay);

    var opened = false;
    function openGift() {
      if (opened) return;
      opened = true;
      if (S.giftAutoTimer) {
        window.clearTimeout(S.giftAutoTimer);
        S.giftAutoTimer = null;
      }
      overlay.classList.add('is-opening');
      window.setTimeout(function () {
        overlay.classList.add('is-opened');
        NS.confetti.launchConfetti();
      }, 280);
      window.setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 900);
    }

    btn.addEventListener('click', openGift);
    S.giftAutoTimer = window.setTimeout(openGift, 1400);
  }

  /* ----------------------------------------------------------------------
     8. FOOTER SCENE (SNOW BANK, SNOWY PINES, SNOWMAN & GIFTS)
     ---------------------------------------------------------------------- */

  function closeMenu(returnFocus) {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    S.toggleBtnEl.setAttribute('aria-expanded', 'false');
    var motion = window.ZINCATE_MOTION;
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

  function openMenu() {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    var motion = window.ZINCATE_MOTION;
    if (motion && typeof motion.openDropdown === 'function') {
      motion.openDropdown(S.modeMenuEl);
    } else {
      S.modeMenuEl.classList.remove('is-closing');
      S.modeMenuEl.hidden = false;
      S.modeMenuEl.classList.add('is-open');
    }
    S.toggleBtnEl.setAttribute('aria-expanded', 'true');
    var active = S.modeMenuEl.querySelector('[aria-checked="true"]') || S.modeMenuEl.querySelector('.xmas-mode-option');
    if (active) active.focus();
  }

  function syncMenuState() {
    if (S.toggleBtnEl) {
      var m = MODE_META[S.mode];
      S.toggleBtnEl.setAttribute('title', 'Giao diện Giáng sinh: ' + m.label);
      S.toggleBtnEl.setAttribute('aria-label', 'Chọn mức hiệu ứng Giáng sinh (hiện tại: ' + m.label + ')');
    }
    if (S.modeMenuEl) {
      var opts = S.modeMenuEl.querySelectorAll('.xmas-mode-option[data-xmas-mode]');
      for (var i = 0; i < opts.length; i++) {
        var opt = opts[i];
        var val = opt.getAttribute('data-xmas-mode');
        var isSel = val === S.mode;
        opt.setAttribute('aria-checked', isSel ? 'true' : 'false');
        var chk = opt.querySelector('.xmas-mode-check');
        if (chk) chk.textContent = isSel ? '✓' : '';
      }
      var redOpt = S.modeMenuEl.querySelector('.xmas-mode-option[data-motion-toggle="reduced"]');
      if (redOpt) {
        var redOn = isInAppReducedMotion();
        redOpt.setAttribute('aria-checked', redOn ? 'true' : 'false');
        var redChk = redOpt.querySelector('.xmas-mode-check');
        if (redChk) redChk.textContent = redOn ? '✓' : '';
      }
    }
  }

  function injectModeControl() {
    if ((window.Zincate && window.Zincate.Effects && (window.Zincate.Effects.atmosphere || window.Zincate.Effects.themeManager)) ||
        document.getElementById('atmoToggleWrap')) {
      return;
    }
    if (document.getElementById('xmasToggleWrap')) {
      S.toggleWrapEl = document.getElementById('xmasToggleWrap');
      S.toggleBtnEl = document.getElementById('xmasToggleBtn');
      S.modeMenuEl = document.getElementById('xmasModeMenu');
      syncMenuState();
      return;
    }

    var themeBtn = document.getElementById('btnThemeToggle') || document.getElementById('themeToggle');
    var parent = themeBtn ? themeBtn.parentNode : document.querySelector('.topbar-actions');
    if (!parent) return;

    var wrap = document.createElement('div');
    wrap.id = 'xmasToggleWrap';
    wrap.className = 'xmas-toggle-wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'xmasToggleBtn';
    btn.className = 'icon-btn xmas-toggle-btn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'xmasModeMenu');
    btn.appendChild(NS.scenes.createSnowflakeIcon(17));

    var menu = document.createElement('div');
    menu.id = 'xmasModeMenu';
    menu.className = 'xmas-mode-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Chế độ Giáng sinh');
    menu.hidden = true;

    var keys = ['full', 'static', 'off'];
    for (var i = 0; i < keys.length; i++) {
      (function (key) {
        var opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'xmas-mode-option';
        opt.setAttribute('role', 'menuitemradio');
        opt.setAttribute('data-xmas-mode', key);
        opt.setAttribute('aria-checked', key === S.mode ? 'true' : 'false');

        var textBox = document.createElement('span');
        var main = document.createElement('span');
        main.textContent = MODE_META[key].label;
        var sub = document.createElement('span');
        sub.className = 'xmas-mode-option-sub';
        sub.textContent = MODE_META[key].sub;
        textBox.appendChild(main);
        textBox.appendChild(sub);

        var chk = document.createElement('span');
        chk.className = 'xmas-mode-check';
        chk.setAttribute('aria-hidden', 'true');
        chk.textContent = key === S.mode ? '✓' : '';

        opt.appendChild(textBox);
        opt.appendChild(chk);
        opt.addEventListener('click', function () {
          NS.controller.setMode(key, true);
          closeMenu(true);
        });
        menu.appendChild(opt);
      })(keys[i]);
    }

    var divider = document.createElement('div');
    divider.className = 'xmas-mode-divider';
    divider.setAttribute('role', 'separator');
    menu.appendChild(divider);

    var redBtn = document.createElement('button');
    redBtn.type = 'button';
    redBtn.className = 'xmas-mode-option';
    redBtn.setAttribute('role', 'menuitemcheckbox');
    redBtn.setAttribute('data-motion-toggle', 'reduced');
    redBtn.setAttribute('aria-checked', isInAppReducedMotion() ? 'true' : 'false');

    var redTextBox = document.createElement('span');
    var redMain = document.createElement('span');
    redMain.textContent = 'Giảm chuyển động';
    var redSub = document.createElement('span');
    redSub.className = 'xmas-mode-option-sub';
    redSub.textContent = 'Tắt hoạt ảnh UI & cảnh nền';
    redTextBox.appendChild(redMain);
    redTextBox.appendChild(redSub);

    var redChk = document.createElement('span');
    redChk.className = 'xmas-mode-check';
    redChk.setAttribute('aria-hidden', 'true');
    redChk.textContent = isInAppReducedMotion() ? '✓' : '';

    redBtn.appendChild(redTextBox);
    redBtn.appendChild(redChk);
    redBtn.addEventListener('click', function () {
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.setReducedMotion === 'function') {
        var nextOn = !isInAppReducedMotion();
        window.ZINCATE_MOTION.setReducedMotion(nextOn, true);
        syncMenuState();
        NS.snowfall.syncSnowLoop();
        announce('Giảm chuyển động: ' + (nextOn ? 'Bật' : 'Tắt'));
      }
      closeMenu(true);
    });
    menu.appendChild(redBtn);

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (btn.getAttribute('aria-expanded') !== 'true') openMenu();
      else closeMenu(false);
    });

    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        openMenu();
      }
    });

    menu.addEventListener('keydown', function (ev) {
      var items = Array.prototype.slice.call(menu.querySelectorAll('.xmas-mode-option'));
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

    wrap.appendChild(btn);
    wrap.appendChild(menu);

    if (themeBtn && themeBtn.nextSibling) {
      parent.insertBefore(wrap, themeBtn.nextSibling);
    } else {
      parent.appendChild(wrap);
    }
    S.toggleWrapEl = wrap;
    S.toggleBtnEl = btn;
    S.modeMenuEl = menu;
    syncMenuState();
  }


  window.Zincate.register('Effects.seasonal.widgets', {
    injectHeroPanorama,
    decorateSubjectCards,
    decorateDashboardBlocks,
    readRealDashboardProgress,
    createProgressTreeSvg,
    syncDashboardProgressTree,
    attachGiftRevealIfNeeded,
    closeMenu,
    openMenu,
    syncMenuState,
    injectModeControl
  });

})();

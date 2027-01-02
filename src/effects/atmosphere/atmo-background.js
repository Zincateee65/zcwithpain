/* ==========================================================================
   Zincate Atmosphere — Page-Level Light/Dark Background Layer (v2)
   Classic Script + IIFE (zero ES modules, zero innerHTML, zero npm deps).
   Pure CSS/DOM + inline SVG silhouettes mounted at body.firstChild
   (`#atmoPageBackdrop`, z-index: 0, strictly behind .main-container z:2).
   Zero RAF loop — slow GPU-only transform/opacity CSS drift paused automatically
   in static, off, quiet, study, reduced-motion, tab-hidden, and print modes.
   ========================================================================== */
(function (global) {
  'use strict';

  var BACKDROP_ID = 'atmoPageBackdrop';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var state = {
    el: null,
    grainUrl: '',
    initialized: false
  };

  function el(tag, cls, parent) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgEl(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) &&
            attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  /* Generate subtle 128x128 organic paper/mist grain once (zero runtime SVG filter!) */
  function buildGrainDataUrl() {
    if (state.grainUrl) return state.grainUrl;
    try {
      var c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      var cx = c.getContext('2d');
      var img = cx.createImageData(128, 128);
      var d = img.data;
      var seed = 13379;
      for (var i = 0; i < d.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        var v = 116 + ((seed >>> 24) & 31);
        d[i] = v;
        d[i + 1] = v + 2;
        d[i + 2] = v + 4;
        d[i + 3] = 11;
      }
      cx.putImageData(img, 0, 0);
      state.grainUrl = c.toDataURL('image/png');
      return state.grainUrl;
    } catch (e) {
      return '';
    }
  }

  function buildLightHorizonSvg() {
    var svg = svgEl('svg', {
      'class': 'atmo-bg-horizon atmo-bg-horizon-light',
      viewBox: '0 0 1440 200',
      preserveAspectRatio: 'xMidYMax slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svgEl('path', {
      d: 'M 0 124 C 210 88, 390 112, 620 80 C 840 50, 1080 92, 1290 70 C 1365 62, 1410 68, 1440 78 L 1440 200 L 0 200 Z',
      fill: '#729796',
      opacity: '0.32'
    }, svg);
    svgEl('path', {
      d: 'M 0 152 C 180 122, 420 142, 690 114 C 940 88, 1180 128, 1440 104 L 1440 200 L 0 200 Z',
      fill: '#476d6c',
      opacity: '0.36'
    }, svg);
    return svg;
  }

  function buildDarkHorizonSvg() {
    var svg = svgEl('svg', {
      'class': 'atmo-bg-horizon atmo-bg-horizon-dark',
      viewBox: '0 0 1440 200',
      preserveAspectRatio: 'xMidYMax slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svgEl('path', {
      d: 'M 0 132 L 140 112 L 265 128 L 420 94 L 570 122 L 735 86 L 905 114 L 1060 84 L 1225 110 L 1360 90 L 1440 106 L 1440 200 L 0 200 Z',
      fill: '#0d141c',
      opacity: '0.72'
    }, svg);
    svgEl('path', {
      d: 'M 0 132 L 140 112 L 265 128 L 420 94 L 570 122 L 735 86 L 905 114 L 1060 84 L 1225 110 L 1360 90 L 1440 106',
      fill: 'none',
      stroke: '#7898ad',
      'stroke-width': '1.0',
      opacity: '0.30'
    }, svg);
    svgEl('path', {
      d: 'M 0 158 L 195 136 L 345 150 L 515 124 L 690 146 L 860 122 L 1030 142 L 1195 120 L 1350 140 L 1440 132 L 1440 200 L 0 200 Z',
      fill: '#080d13',
      opacity: '0.90'
    }, svg);
    return svg;
  }

  function init() {
    if (state.initialized && state.el && state.el.parentNode) return state.el;
    var existing = document.getElementById(BACKDROP_ID);
    if (existing) {
      state.el = existing;
      state.initialized = true;
      return existing;
    }

    var root = el('div', 'atmo-page-backdrop');
    root.id = BACKDROP_ID;
    root.setAttribute('aria-hidden', 'true');
    root.setAttribute('data-atmo-profile', 'full');

    var grainUrl = buildGrainDataUrl();
    if (grainUrl) {
      root.style.setProperty('--atmo-grain-url', 'url("' + grainUrl + '")');
      if (document.documentElement && document.documentElement.style) {
        document.documentElement.style.setProperty('--atmo-grain-url', 'url("' + grainUrl + '")');
      }
    }

    // Light Theme — Misty Conservatory Atmospheric Layers
    var lightWrap = el('div', 'atmo-bg-layer atmo-bg-light', root);
    el('div', 'atmo-bg-veil atmo-bg-veil-1', lightWrap);
    el('div', 'atmo-bg-veil atmo-bg-veil-2', lightWrap);
    el('div', 'atmo-bg-veil atmo-bg-veil-3', lightWrap);
    el('div', 'atmo-bg-shaft atmo-bg-shaft-1', lightWrap);
    el('div', 'atmo-bg-shaft atmo-bg-shaft-2', lightWrap);
    el('div', 'atmo-bg-vignette atmo-bg-vignette-light', lightWrap);
    el('div', 'atmo-bg-grain', lightWrap);
    lightWrap.appendChild(buildLightHorizonSvg());

    // Dark Theme — Alpine Observatory Night Airglow & Silky Outer Aurora Ribbons
    var darkWrap = el('div', 'atmo-bg-layer atmo-bg-dark', root);
    el('div', 'atmo-bg-night-airglow', darkWrap);
    el('div', 'atmo-bg-aurora atmo-bg-aurora-1', darkWrap);
    el('div', 'atmo-bg-aurora atmo-bg-aurora-2', darkWrap);
    el('div', 'atmo-bg-aurora atmo-bg-aurora-3', darkWrap);
    el('div', 'atmo-bg-vignette atmo-bg-vignette-dark', darkWrap);
    el('div', 'atmo-bg-grain', darkWrap);
    darkWrap.appendChild(buildDarkHorizonSvg());

    var body = document.body;
    if (body) {
      var ambientCv = document.getElementById('atmoAmbientCanvas');
      if (ambientCv && ambientCv.parentNode === body) {
        body.insertBefore(root, ambientCv);
      } else if (body.firstChild) {
        body.insertBefore(root, body.firstChild);
      } else {
        body.appendChild(root);
      }
    }

    state.el = root;
    state.initialized = true;
    return root;
  }

  function syncState(patch) {
    if (!state.el) init();
    if (!state.el) return;
    var p = patch || {};
    var profile = p.profile || 'full';
    var hidden = Boolean(p.suspended || p.mode === 'off' || p.printing || profile === 'off');
    state.el.setAttribute('data-atmo-profile', profile);
    state.el.setAttribute('data-atmo-hidden', hidden ? 'true' : 'false');
    state.el.setAttribute('data-atmo-static', (p.mode === 'static' || p.reducedMotion || p.tabHidden) ? 'true' : 'false');
  }

  function destroy() {
    if (state.el && state.el.parentNode) {
      state.el.parentNode.removeChild(state.el);
    }
    if (document.documentElement && document.documentElement.style) {
      document.documentElement.style.removeProperty('--atmo-grain-url');
    }
    state.el = null;
    state.initialized = false;
  }

  var api = {
    BACKDROP_ID: BACKDROP_ID,
    init: init,
    syncState: syncState,
    destroy: destroy
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.background', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);

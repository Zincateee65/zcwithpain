/* ==========================================================================
   Zincate Atmosphere — Production Static SVG Scene Builders (Phase 3 + 4)
   Pure SVG DOM via document.createElementNS (zero innerHTML, zero ES modules,
   zero fetch). Static geometry with outer anchor / inner motion <g> wrappers
   for selective CSS transform/opacity choreography.
   ========================================================================== */
(function (global) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* Shared Open Soaring Pavilion geometry (Round 5 Light A ★ & Dark A ★) */
  var ARCH_P0 = [510, -12];
  var ARCH_P1 = [745, -10];
  var ARCH_P2 = [1020, 22];
  var ARCH_P3 = [1226, 148];

  function archPt(t) {
    var u = 1 - t;
    var x = u * u * u * ARCH_P0[0] +
            3 * u * u * t * ARCH_P1[0] +
            3 * u * t * t * ARCH_P2[0] +
            t * t * t * ARCH_P3[0];
    var y = u * u * u * ARCH_P0[1] +
            3 * u * u * t * ARCH_P1[1] +
            3 * u * t * t * ARCH_P2[1] +
            t * t * t * ARCH_P3[1];
    return [x, y];
  }

  var VIEWBOXES = {
    light: {
      desktop: '0 -10 1260 370',
      tablet: '565 -10 695 368',
      mobile: '620 -10 640 368'
    },
    dark: {
      desktop: '0 -10 1260 370',
      tablet: '565 -10 695 368',
      mobile: '620 -10 640 368'
    }
  };

  /* ----------------------------------------------------------------------
     PURE SVG DOM & RNG HELPERS
     ---------------------------------------------------------------------- */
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

  function addStops(grad, stops) {
    for (var i = 0; i < stops.length; i++) {
      svgEl('stop', stops[i], grad);
    }
  }

  function addLinGrad(defs, id, x1, y1, x2, y2, stops) {
    var g = svgEl('linearGradient', { id: id, x1: x1, y1: y1, x2: x2, y2: y2 }, defs);
    addStops(g, stops);
    return g;
  }

  function addRadGrad(defs, id, cx, cy, r, stops) {
    var g = svgEl('radialGradient', { id: id, cx: cx, cy: cy, r: r }, defs);
    addStops(g, stops);
    return g;
  }

  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* ----------------------------------------------------------------------
     SHARED OPEN PAVILION ARCHITECTURE (LIGHT <-> DARK)
     ---------------------------------------------------------------------- */
  function appendTerraceLayer(parent, mode, idP) {
    var isDark = mode === 'dark';
    var g = svgEl('g', { 'class': 'atmo-layer-terrace' }, parent);

    // Low open stone parapet overlooking distant valley (y = 265..286)
    var parapet = svgEl('g', { 'class': 'atmo-parapet' }, g);
    var coping = isDark ? '#22303d' : '#89a3a3';
    var copingHi = isDark ? '#9eb9cc' : '#d9e5e4';
    var railBody = isDark ? '#121a22' : '#6c8888';

    svgEl('rect', {
      x: '480', y: '279', width: '752', height: '8',
      fill: isDark ? '#111e30' : '#7b9796', opacity: isDark ? '0.95' : '0.72'
    }, parapet);
    for (var bx = 560; bx <= 1200; bx += 42) {
      svgEl('rect', {
        x: bx, y: '268', width: '3', height: '12',
        fill: railBody, opacity: isDark ? '0.72' : '0.52'
      }, parapet);
    }
    svgEl('rect', {
      x: '480', y: '265', width: '752', height: '4.5', rx: '1.2', fill: coping
    }, parapet);
    svgEl('line', {
      x1: '480', y1: '265.5', x2: '1232', y2: '265.5',
      stroke: copingHi, 'stroke-width': '1.0', opacity: isDark ? '0.45' : '0.68'
    }, parapet);

    // Continuous receding stone veranda / observatory terrace deck (y = 286..364)
    var floor = svgEl('g', { 'class': 'atmo-floor' }, g);
    svgEl('rect', {
      x: '0', y: '286', width: '1260', height: '78',
      fill: 'url(#' + idP + 'floor)'
    }, floor);

    var tileXs = [440, 580, 710, 835, 960, 1085, 1210];
    for (var i = 0; i < tileXs.length; i++) {
      var xBot = tileXs[i];
      var xTop = 960 + (xBot - 960) * 0.56;
      svgEl('line', {
        x1: xTop.toFixed(1), y1: '286', x2: xBot, y2: '364',
        stroke: isDark ? '#273a52' : '#96aeac', 'stroke-width': '1.0',
        opacity: xBot < 590 ? '0.22' : (isDark ? '0.45' : '0.42')
      }, floor);
    }
    svgEl('line', {
      x1: '0', y1: '318', x2: '1260', y2: '318',
      stroke: isDark ? '#24354c' : '#9ab2b0', 'stroke-width': '0.9',
      opacity: isDark ? '0.36' : '0.34'
    }, floor);

    if (!isDark) {
      svgEl('ellipse', {
        cx: '965', cy: '326', rx: '275', ry: '34',
        fill: '#dfe9e6', 'fill-opacity': '0.28',
        stroke: '#a87d62', 'stroke-width': '1.6', opacity: '0.46'
      }, floor);
      svgEl('ellipse', {
        cx: '965', cy: '326', rx: '266', ry: '32',
        fill: 'none', stroke: '#5d8480', 'stroke-width': '0.9', opacity: '0.40'
      }, floor);
      svgEl('ellipse', { cx: '910', cy: '324', rx: '120', ry: '12', fill: '#f4f9f7', opacity: '0.22' }, floor);
      svgEl('ellipse', { cx: '1108', cy: '326', rx: '74', ry: '10', fill: '#e6b973', opacity: '0.14' }, floor);
    } else {
      svgEl('ellipse', {
        cx: '965', cy: '326', rx: '275', ry: '34',
        fill: '#0c1219', 'fill-opacity': '0.42',
        stroke: '#9a8b70', 'stroke-width': '1.3', opacity: '0.48'
      }, floor);
      for (var d = 195; d <= 345; d += 15) {
        var rad = (d * Math.PI) / 180;
        svgEl('line', {
          x1: (965 + 266 * Math.cos(rad)).toFixed(1),
          y1: (326 + 32.8 * Math.sin(rad)).toFixed(1),
          x2: (965 + 275 * Math.cos(rad)).toFixed(1),
          y2: (326 + 34 * Math.sin(rad)).toFixed(1),
          stroke: '#b6c8d6',
          'stroke-width': d % 45 === 0 ? '1.2' : '0.75',
          opacity: '0.46'
        }, floor);
      }
      svgEl('ellipse', { cx: '945', cy: '322', rx: '140', ry: '16', fill: '#2a6b86', opacity: '0.13' }, floor);
      svgEl('ellipse', { cx: '742', cy: '326', rx: '78', ry: '12', fill: '#dfa252', opacity: '0.15' }, floor);
      svgEl('ellipse', { cx: '1188', cy: '320', rx: '48', ry: '9', fill: '#dfa252', opacity: '0.09' }, floor);
    }
    return g;
  }

  function appendDomeLayer(parent, mode, idP, opts) {
    var part = (opts && opts.part) || 'all';
    var isDark = mode === 'dark';
    var g = svgEl('g', { 'class': 'atmo-layer-dome' + (part === 'bg' ? ' atmo-layer-dome-bg' : '') }, parent);

    var primaryD = 'M 510 -12 C 745 -10, 1020 22, 1226 148';
    var secondaryD = 'M 625 -12 C 830 8, 1060 44, 1240 176';

    if (part === 'bg') {
      if (!isDark) {
        var canopyBg = svgEl('g', { 'class': 'atmo-glass-canopy' }, g);
        svgEl('path', {
          d: 'M 510 -12 L 1264 -12 L 1264 166 L 1226 148 C 1020 22, 745 -10, 510 -12 Z',
          fill: 'url(#' + idP + 'canopyGlass)', opacity: '0.46'
        }, canopyBg);
      }
      return g;
    }

    if (isDark) {
      var shutter = svgEl('g', { 'class': 'atmo-dome-shutter' }, g);
      svgEl('path', {
        d: 'M 1030 -12 C 1108 18, 1178 68, 1236 148 L 1264 182 L 1264 -12 Z',
        fill: 'url(#' + idP + 'shutterWing)', opacity: '0.94'
      }, shutter);
      svgEl('path', {
        d: 'M 1030 -12 C 1108 18, 1178 68, 1236 148',
        fill: 'none', stroke: '#8eb2c6', 'stroke-width': '1.8', opacity: '0.68'
      }, shutter);
      svgEl('path', {
        d: 'M 1033 -12 C 1110 18, 1180 68, 1239 148',
        fill: 'none', stroke: '#cddce8', 'stroke-width': '0.9', opacity: '0.48'
      }, shutter);
      svgEl('path', {
        d: 'M 1110 -12 C 1164 20, 1212 62, 1256 124',
        fill: 'none', stroke: '#2c4463', 'stroke-width': '1.0', opacity: '0.55'
      }, shutter);
    } else if (part === 'all') {
      var canopy = svgEl('g', { 'class': 'atmo-glass-canopy' }, g);
      svgEl('path', {
        d: 'M 510 -12 L 1264 -12 L 1264 166 L 1226 148 C 1020 22, 745 -10, 510 -12 Z',
        fill: 'url(#' + idP + 'canopyGlass)', opacity: '0.46'
      }, canopy);
    }

    // 3 slender skylight ribs confined strictly between y = -14 and vault arch
    var ribs = svgEl('g', { 'class': 'atmo-dome-ribs' }, g);
    var ribTs = [0.28, 0.54, 0.78];
    for (var i = 0; i < ribTs.length; i++) {
      var pt = archPt(ribTs[i]);
      var topX = pt[0] - 46;
      svgEl('path', {
        d: 'M ' + topX.toFixed(1) + ' -14 Q ' + ((topX + pt[0]) * 0.5 - 8).toFixed(1) + ' ' +
           (pt[1] * 0.42).toFixed(1) + ' ' + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1),
        fill: 'none',
        stroke: isDark ? '#3a4e5e' : '#587878',
        'stroke-width': '2.0',
        opacity: isDark ? '0.62' : '0.56'
      }, ribs);
      svgEl('circle', {
        cx: pt[0].toFixed(1), cy: pt[1].toFixed(1), r: '2.6',
        fill: isDark ? '#c4d5e2' : '#dfe9e7',
        stroke: isDark ? '#0e141c' : '#426161', 'stroke-width': '0.9'
      }, ribs);
    }

    // Sweeping vault arch beams
    var arch = svgEl('g', { 'class': 'atmo-vault-arch' }, g);
    svgEl('path', {
      d: secondaryD, fill: 'none',
      stroke: isDark ? '#212c38' : '#6f8f8f', 'stroke-width': '3.5',
      opacity: isDark ? '0.72' : '0.48'
    }, arch);
    svgEl('path', {
      d: primaryD, fill: 'none',
      stroke: isDark ? '#090e14' : '#314f50', 'stroke-width': '11', 'stroke-linecap': 'round'
    }, arch);
    svgEl('path', {
      d: primaryD, fill: 'none',
      stroke: isDark ? '#212f3d' : '#4d7070', 'stroke-width': '7.2', 'stroke-linecap': 'round'
    }, arch);
    svgEl('path', {
      d: primaryD, fill: 'none',
      stroke: isDark ? '#cddce8' : '#e4eeec', 'stroke-width': '1.4',
      transform: 'translate(-1, -1.6)', opacity: isDark ? '0.76' : '0.78'
    }, arch);

    // Far-right grounded architectural stone/steel pier
    var pier = svgEl('g', { 'class': 'atmo-pier' }, g);
    svgEl('rect', {
      x: '1222', y: '140', width: '44', height: '224',
      fill: isDark ? '#121a22' : '#4a6869'
    }, pier);
    svgEl('rect', {
      x: '1222', y: '140', width: '10', height: '224',
      fill: isDark ? '#1c2834' : '#739190', opacity: '0.68'
    }, pier);
    svgEl('line', {
      x1: '1222', y1: '140', x2: '1222', y2: '364',
      stroke: isDark ? '#8eb2c6' : '#d8e6e4', 'stroke-width': '1.1',
      opacity: isDark ? '0.46' : '0.68'
    }, pier);
    svgEl('polygon', {
      points: '1210,144 1264,144 1264,158 1222,158',
      fill: isDark ? '#1d2834' : '#3a5758'
    }, pier);
    svgEl('line', {
      x1: '1210', y1: '145', x2: '1262', y2: '145',
      stroke: isDark ? '#c4d5e2' : '#c9dcdc', 'stroke-width': '1.1', opacity: '0.68'
    }, pier);

    // Crystal dewdrops along conservatory canopy arch rib (Light mode)
    if (!isDark) {
      var dewTs = [0.22, 0.42, 0.62, 0.86];
      var dewG = svgEl('g', { 'class': 'atmo-arch-dewdrops', opacity: '0.88' }, g);
      for (var dw = 0; dw < dewTs.length; dw++) {
        var dp = archPt(dewTs[dw]);
        svgEl('path', {
          d: 'M ' + dp[0].toFixed(1) + ' ' + (dp[1] + 4).toFixed(1) +
             ' C ' + (dp[0] + 2.6).toFixed(1) + ' ' + (dp[1] + 8.6).toFixed(1) + ', ' +
             (dp[0] + 2.8).toFixed(1) + ' ' + (dp[1] + 12.2).toFixed(1) + ', ' +
             dp[0].toFixed(1) + ' ' + (dp[1] + 13.4).toFixed(1) +
             ' C ' + (dp[0] - 2.8).toFixed(1) + ' ' + (dp[1] + 12.2).toFixed(1) + ', ' +
             (dp[0] - 2.6).toFixed(1) + ' ' + (dp[1] + 8.6).toFixed(1) + ', ' +
             dp[0].toFixed(1) + ' ' + (dp[1] + 4).toFixed(1) + ' Z',
          fill: '#e3f4f2', 'fill-opacity': '0.82',
          stroke: '#6fa29d', 'stroke-width': '0.65'
        }, dewG);
        svgEl('circle', { cx: (dp[0] - 0.8).toFixed(1), cy: (dp[1] + 9.2).toFixed(1), r: '0.9', fill: '#ffffff' }, dewG);
      }
    }

    return g;
  }

  /* ----------------------------------------------------------------------
     BOTANICAL, MATERIALITY & MICRO-LIFE HELPERS
     ---------------------------------------------------------------------- */
  function drawPot(parent, cx, bottomY, topW, botW, h, fillTop, fillBody, rimFill, bandColor) {
    var g = svgEl('g', { 'class': 'atmo-pot' }, parent);
    svgEl('ellipse', { cx: cx + 6, cy: bottomY + 2, rx: botW * 0.94, ry: '5.5', fill: '#193234', opacity: '0.24' }, g);
    var yTop = bottomY - h;
    svgEl('path', {
      d: 'M ' + (cx - topW / 2) + ' ' + yTop + ' L ' + (cx + topW / 2) + ' ' + yTop +
         ' L ' + (cx + botW / 2) + ' ' + bottomY + ' Q ' + cx + ' ' + (bottomY + 4) + ' ' + (cx - botW / 2) + ' ' + bottomY + ' Z',
      fill: fillBody
    }, g);
    if (bandColor) {
      var bw = topW * 0.92;
      svgEl('rect', { x: cx - bw / 2, y: yTop + h * 0.34, width: bw, height: 4.5, rx: '1', fill: bandColor, opacity: '0.68' }, g);
    }
    var flutes = [-0.24, 0, 0.24];
    for (var i = 0; i < flutes.length; i++) {
      svgEl('line', {
        x1: cx + topW * flutes[i], y1: yTop + 4,
        x2: cx + botW * flutes[i], y2: bottomY - 2,
        stroke: '#162d2e', 'stroke-width': '0.75', opacity: '0.14'
      }, g);
    }
    svgEl('path', {
      d: 'M ' + (cx - topW / 2 + 5) + ' ' + (yTop + 3) + ' L ' + (cx - topW * 0.14) + ' ' + (yTop + 3) +
         ' L ' + (cx - botW * 0.18) + ' ' + (bottomY - 2) + ' L ' + (cx - botW / 2 + 4) + ' ' + (bottomY - 2) + ' Z',
      fill: '#f4f8f5', opacity: '0.18'
    }, g);
    svgEl('rect', { x: cx - topW / 2 - 3, y: yTop - 6, width: topW + 6, height: 8, rx: 3, fill: rimFill || fillTop }, g);
    svgEl('line', { x1: cx - topW / 2 - 1, y1: yTop - 5, x2: cx + topW / 2 + 1, y2: yTop - 5, stroke: '#f7faf7', 'stroke-width': '0.9', opacity: '0.38' }, g);
    return g;
  }

  function drawFenestratedLeaf(parent, x, y, scale, rotDeg, fill, veinColor, slitBg) {
    var g = svgEl('g', {
      transform: 'translate(' + x + ' ' + y + ') rotate(' + rotDeg + ') scale(' + scale + ')'
    }, parent);
    var leafPath =
      'M 0 0 C -14 -8, -28 -20, -30 -38 L -18 -35 L -28 -47 ' +
      'C -26 -62, -16 -74, -10 -78 L -12 -64 L -4 -82 ' +
      'C 0 -86, 4 -86, 8 -80 L 6 -66 L 14 -76 ' +
      'C 24 -66, 30 -52, 30 -38 L 18 -35 L 28 -28 ' +
      'C 26 -14, 14 -6, 0 0 Z';
    svgEl('path', { d: leafPath, fill: fill }, g);
    svgEl('path', {
      d: 'M 0 0 C -14 -8, -28 -20, -30 -38 L -18 -35 L -28 -47 C -26 -62, -16 -74, -10 -78 L -12 -64 L -4 -82 L 0 -84 Z',
      fill: '#ffffff', opacity: '0.09'
    }, g);
    svgEl('ellipse', { cx: '-11', cy: '-42', rx: '3.2', ry: '1.6', transform: 'rotate(-22 -11 -42)', fill: slitBg, opacity: '0.72' }, g);
    svgEl('ellipse', { cx: '11', cy: '-45', rx: '3.2', ry: '1.6', transform: 'rotate(20 11 -45)', fill: slitBg, opacity: '0.72' }, g);
    svgEl('path', {
      d: 'M 0 -2 Q -1 -42 1 -80 M -1 -22 Q -12 -28 -20 -33 M 0 -30 Q 12 -36 20 -42 M 0 -52 Q -9 -56 -16 -62 M 0 -56 Q 10 -60 15 -66',
      fill: 'none', stroke: veinColor, 'stroke-width': '1.2', 'stroke-linecap': 'round', opacity: '0.62'
    }, g);
    return g;
  }

  function drawPalmFrond(parent, x, y, len, angleDeg, bend, leafletCount, color, stemColor) {
    var rad = (angleDeg * Math.PI) / 180;
    var ex = x + Math.cos(rad) * len;
    var ey = y + Math.sin(rad) * len;
    var cx = (x + ex) * 0.5 + Math.cos(rad - Math.PI / 2) * bend;
    var cy = (y + ey) * 0.5 + Math.sin(rad - Math.PI / 2) * bend;
    var g = svgEl('g', {}, parent);
    svgEl('path', {
      d: 'M ' + x + ' ' + y + ' Q ' + cx + ' ' + cy + ' ' + ex + ' ' + ey,
      fill: 'none', stroke: stemColor, 'stroke-width': '2', 'stroke-linecap': 'round'
    }, g);
    for (var i = 2; i <= leafletCount; i++) {
      var t = i / leafletCount;
      var inv = 1 - t;
      var px = inv * inv * x + 2 * inv * t * cx + t * t * ex;
      var py = inv * inv * y + 2 * inv * t * cy + t * t * ey;
      var tx = 2 * inv * (cx - x) + 2 * t * (ex - cx);
      var ty = 2 * inv * (cy - y) + 2 * t * (ey - cy);
      var ang = Math.atan2(ty, tx);
      var lfLen = Math.max(6, (1 - Math.abs(t - 0.52) * 1.45) * (len * 0.30));
      for (var side = -1; side <= 1; side += 2) {
        var la = ang + side * 0.92;
        var lx = px + Math.cos(la) * lfLen;
        var ly = py + Math.sin(la) * lfLen;
        var c1x = px + Math.cos(la - side * 0.25) * (lfLen * 0.52);
        var c1y = py + Math.sin(la - side * 0.25) * (lfLen * 0.52);
        var c2x = px + Math.cos(la + side * 0.12) * (lfLen * 0.55);
        var c2y = py + Math.sin(la + side * 0.12) * (lfLen * 0.55);
        svgEl('path', {
          d: 'M ' + px.toFixed(1) + ' ' + py.toFixed(1) + ' Q ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' +
             lx.toFixed(1) + ' ' + ly.toFixed(1) + ' Q ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' +
             px.toFixed(1) + ' ' + py.toFixed(1) + ' Z',
          fill: color, opacity: '0.94'
        }, g);
      }
    }
    return g;
  }

  function drawFernCluster(parent, x, y, scale, toneLight, toneDark) {
    var g = svgEl('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + scale + ')' }, parent);
    var fronds = [
      { len: 50, ang: -138, bend: -10, n: 10, c: toneDark },
      { len: 62, ang: -112, bend: -8, n: 11, c: toneDark },
      { len: 56, ang: -82, bend: 8, n: 11, c: toneLight },
      { len: 60, ang: -56, bend: 12, n: 10, c: toneLight },
      { len: 44, ang: -28, bend: 8, n: 8, c: toneDark }
    ];
    for (var i = 0; i < fronds.length; i++) {
      drawPalmFrond(g, 0, 0, fronds[i].len, fronds[i].ang, fronds[i].bend, fronds[i].n, fronds[i].c, toneDark);
    }
    return g;
  }

  function drawMutedStrelitzia(parent, x, y, scale, rotDeg) {
    var g = svgEl('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + rotDeg + ') scale(' + scale + ')' }, parent);
    svgEl('path', { d: 'M 0 38 Q -4 14 2 -4', fill: 'none', stroke: '#2c584c', 'stroke-width': '2.8', 'stroke-linecap': 'round' }, g);
    svgEl('path', { d: 'M -8 -2 Q 8 -6 22 -14 Q 10 2 -6 4 Z', fill: '#4b6482', stroke: '#33465d', 'stroke-width': '0.5' }, g);
    svgEl('path', { d: 'M -2 -3 L 3 -21 L 8 -4 Z', fill: '#c98259' }, g);
    svgEl('path', { d: 'M 4 -5 L 12 -22 L 14 -7 Z', fill: '#d9a878' }, g);
    svgEl('path', { d: 'M 9 -7 L 19 -18 L 17 -9 Z', fill: '#b8704a' }, g);
    return g;
  }

  function drawFlowerCluster(parent, x, y, scale, cMain, cHi, cCenter) {
    var g = svgEl('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + scale + ')' }, parent);
    var pts = [[0, 0], [-7, -3], [7, -2], [-4, -8], [4, -9], [0, -13]];
    for (var i = 0; i < pts.length; i++) {
      svgEl('circle', { cx: pts[i][0], cy: pts[i][1], r: '4.5', fill: i % 2 === 0 ? cMain : cHi }, g);
      svgEl('circle', { cx: pts[i][0], cy: pts[i][1], r: '1.2', fill: cCenter || '#f5efe0' }, g);
    }
    return g;
  }

  function drawHangingPlanter(parent, x, anchorY, cordLen, potW, potH, strands, leafDark, leafLight, blossomColor, cls) {
    var outer = svgEl('g', {
      'class': 'atmo-hanging-planter' + (cls ? ' ' + cls : ''),
      'data-pivot-x': x.toFixed(1),
      'data-pivot-y': anchorY.toFixed(1),
      transform: 'translate(' + x.toFixed(1) + ' ' + anchorY.toFixed(1) + ')'
    }, parent);
    var g = svgEl('g', { 'class': 'atmo-hanging-sway' }, outer);
    var potY = cordLen;
    svgEl('circle', { cx: 0, cy: 0, r: '3.0', fill: '#94744c', stroke: '#4d3a24', 'stroke-width': '0.7' }, g);
    svgEl('line', { x1: 0, y1: 0, x2: -potW * 0.42, y2: potY, stroke: '#6c5840', 'stroke-width': '1.25' }, g);
    svgEl('line', { x1: 0, y1: 0, x2: potW * 0.42, y2: potY, stroke: '#6c5840', 'stroke-width': '1.25' }, g);
    svgEl('path', {
      d: 'M ' + (-potW / 2) + ' ' + potY + ' L ' + (potW / 2) + ' ' + potY +
         ' C ' + (potW * 0.46) + ' ' + (potY + potH) + ', ' + (-potW * 0.46) + ' ' + (potY + potH) + ', ' + (-potW / 2) + ' ' + potY + ' Z',
      fill: '#9c6e58', stroke: '#6e4a3a', 'stroke-width': '0.9'
    }, g);
    svgEl('rect', { x: -potW / 2 - 2, y: potY - 2, width: potW + 4, height: 4.5, rx: 2, fill: '#b38b59', stroke: '#6b5130', 'stroke-width': '0.6' }, g);
    for (var s = 0; s < strands.length; s++) {
      var st = strands[s];
      var sx = st.dx, sy = potY + 3, ex = sx + st.sway, ey = sy + st.len, cx = sx + st.curve, cy = sy + st.len * 0.48;
      svgEl('path', {
        d: 'M ' + sx + ' ' + sy + ' Q ' + cx + ' ' + cy + ' ' + ex + ' ' + ey,
        fill: 'none', stroke: leafDark, 'stroke-width': '1.3', opacity: '0.84'
      }, g);
      var steps = Math.max(3, Math.floor(st.len / 13));
      for (var k = 1; k <= steps; k++) {
        var t = k / steps, inv = 1 - t;
        var lx = inv * inv * sx + 2 * inv * t * cx + t * t * ex;
        var ly = inv * inv * sy + 2 * inv * t * cy + t * t * ey;
        var sz = (1 - t * 0.34) * 7.6;
        var lRot = (k % 2 === 0 ? 1 : -1) * (28 + (k % 3) * 8);
        svgEl('path', {
          d: 'M 0 0 C -4.2 3, -5.2 8, 0 12.2 C 5.2 8, 4.2 3, 0 0 Z',
          transform: 'translate(' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ') rotate(' + lRot + ') scale(' + (sz / 10).toFixed(2) + ')',
          fill: k % 3 === 0 ? leafLight : leafDark
        }, g);
        if (blossomColor && k === steps) {
          svgEl('circle', { cx: lx.toFixed(1), cy: (ly + 5).toFixed(1), r: '2.6', fill: blossomColor }, g);
          svgEl('circle', { cx: (lx + 1.2).toFixed(1), cy: (ly + 4).toFixed(1), r: '1.0', fill: '#f2dfe1' }, g);
        }
      }
    }
    return outer;
  }

  function drawElongatedLeafCluster(parent, x, y, scale, fillMid, fillDark, fillHi) {
    var g = svgEl('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + scale + ')' }, parent);
    var leaves = [
      { ang: -56, len: 64, w: 18, c: fillDark },
      { ang: -30, len: 78, w: 20, c: fillMid },
      { ang: -8, len: 72, w: 18, c: fillHi },
      { ang: 16, len: 76, w: 19, c: fillMid },
      { ang: 38, len: 58, w: 17, c: fillDark }
    ];
    for (var i = 0; i < leaves.length; i++) {
      var lf = leaves[i];
      var lg = svgEl('g', { transform: 'rotate(' + lf.ang + ')' }, g);
      svgEl('line', { x1: 0, y1: 0, x2: 0, y2: -lf.len * 0.35, stroke: fillDark, 'stroke-width': '2.2' }, lg);
      svgEl('path', {
        d: 'M 0 ' + (-lf.len * 0.25) + ' C ' + (-lf.w) + ' ' + (-lf.len * 0.45) + ', ' +
           (-lf.w * 0.85) + ' ' + (-lf.len * 0.82) + ', 0 ' + (-lf.len) +
           ' C ' + (lf.w * 0.85) + ' ' + (-lf.len * 0.82) + ', ' + lf.w + ' ' + (-lf.len * 0.45) + ', 0 ' + (-lf.len * 0.25) + ' Z',
        fill: lf.c
      }, lg);
      svgEl('line', { x1: 0, y1: -lf.len * 0.25, x2: 0, y2: -lf.len * 0.94, stroke: '#d6ebe2', 'stroke-width': '0.85', opacity: '0.42' }, lg);
    }
    return g;
  }

  function drawStormLantern(parent, x, baseY, scale, haloId) {
    var g = svgEl('g', {
      'class': 'atmo-lantern',
      transform: 'translate(' + x + ' ' + baseY + ') scale(' + scale + ')'
    }, parent);
    svgEl('circle', { 'class': 'atmo-lantern-halo', cx: '0', cy: '-14', r: '36', fill: 'url(#' + haloId + ')' }, g);
    svgEl('rect', { x: '-7', y: '-3', width: '14', height: '3', rx: '1', fill: '#5d472c' }, g);
    svgEl('path', { d: 'M -6 -3 L -5 -22 L 5 -22 L 6 -3 Z', fill: '#f2dba4', stroke: '#7a5c34', 'stroke-width': '1.0' }, g);
    svgEl('line', { x1: '0', y1: '-22', x2: '0', y2: '-3', stroke: '#7a5c34', 'stroke-width': '0.7', opacity: '0.65' }, g);
    svgEl('ellipse', { 'class': 'atmo-lantern-flame', cx: '0', cy: '-12', rx: '2.5', ry: '4.5', fill: '#fff8e0' }, g);
    svgEl('path', { d: 'M -7 -22 L 0 -29 L 7 -22 Z', fill: '#6e5230' }, g);
    svgEl('path', { d: 'M -4 -28 Q 0 -34 4 -28', fill: 'none', stroke: '#8a693d', 'stroke-width': '1.1' }, g);
    return g;
  }

  function drawAgedWateringCan(parent, x, y, scale) {
    var g = svgEl('g', { 'class': 'atmo-watering-can', transform: 'translate(' + x + ' ' + y + ') scale(' + scale + ')' }, parent);
    svgEl('ellipse', { cx: '0', cy: '1', rx: '11', ry: '2.4', fill: '#2a4040', opacity: '0.22' }, g);
    svgEl('path', { d: 'M -8 -16 L -19 -28 M -19 -28 L -22 -25', fill: 'none', stroke: '#8a6638', 'stroke-width': '2.3', 'stroke-linecap': 'round' }, g);
    svgEl('ellipse', { cx: '-22', cy: '-25', rx: '2.2', ry: '3.0', transform: 'rotate(-36 -22 -25)', fill: '#b58c52' }, g);
    svgEl('path', { d: 'M 7 -15 C 15 -20, 16 -4, 7 -3', fill: 'none', stroke: '#9c7542', 'stroke-width': '2.0' }, g);
    svgEl('rect', { x: '-8', y: '-18', width: '16', height: '18', rx: '2', fill: '#b58c52', stroke: '#70532c', 'stroke-width': '0.8' }, g);
    svgEl('rect', { x: '-5', y: '-17', width: '4', height: '16', fill: '#e8d09f', opacity: '0.42' }, g);
    return g;
  }

  function appendRainLayer(parent, seed, countStreaks, countDrops, trailCount) {
    var g = svgEl('g', { 'class': 'atmo-layer-rain' }, parent);
    var rng = createRng(seed);

    var streaks = svgEl('g', { 'class': 'atmo-rain-streaks' }, g);
    for (var i = 0; i < countStreaks; i++) {
      var x = 560 + rng() * 680;
      var y = 8 + rng() * 240;
      var far = i % 2 === 0;
      var len = far ? (26 + rng() * 20) : (42 + rng() * 26);
      svgEl('line', {
        'class': far ? 'atmo-rain-far' : 'atmo-rain-near',
        x1: x.toFixed(1), y1: y.toFixed(1),
        x2: (x - len * 0.24).toFixed(1), y2: (y + len).toFixed(1),
        stroke: far ? '#66878f' : '#4a7078',
        'stroke-width': far ? '0.9' : '1.2',
        'stroke-linecap': 'round',
        opacity: far ? '0.14' : '0.24'
      }, streaks);
    }

    var trails = svgEl('g', { 'class': 'atmo-rain-trails' }, g);
    for (var t = 0; t < trailCount; t++) {
      var tx = 700 + t * 190 + rng() * 40;
      var ty = 32 + rng() * 62;
      var tl = 32 + rng() * 24;
      svgEl('path', {
        d: 'M ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ' Q ' + (tx - 2.2).toFixed(1) + ' ' + (ty + tl * 0.5).toFixed(1) + ' ' + (tx + 1).toFixed(1) + ' ' + (ty + tl).toFixed(1),
        fill: 'none', stroke: '#f4faf8', 'stroke-width': '1.4', 'stroke-linecap': 'round', opacity: '0.46'
      }, trails);
    }

    var drops = svgEl('g', { 'class': 'atmo-rain-drops' }, g);
    for (var d = 0; d < countDrops; d++) {
      var dx = 640 + rng() * 560;
      var dy = 26 + rng() * 98;
      var r = 1.8 + rng() * 2.0;
      svgEl('ellipse', {
        'class': 'atmo-drop',
        cx: dx.toFixed(1), cy: dy.toFixed(1), rx: (r * 0.82).toFixed(1), ry: (r * 1.12).toFixed(1),
        fill: '#f2f9f8', opacity: '0.68', stroke: '#6d9196', 'stroke-width': '0.5'
      }, drops);
      svgEl('circle', {
        cx: (dx - r * 0.25).toFixed(1), cy: (dy - r * 0.35).toFixed(1),
        r: (r * 0.26).toFixed(1), fill: '#ffffff', opacity: '0.90'
      }, drops);
    }
    return g;
  }

  /* Micro-life: Butterfly with outer static anchor + inner flight/pose/wing-flap wrappers */
  function appendButterfly(parent, opts) {
    var outer = svgEl('g', {
      'class': 'atmo-life-butterfly' + (opts.cls ? ' ' + opts.cls : ''),
      'data-anchor-x': String(opts.x),
      'data-anchor-y': String(opts.y),
      transform: 'translate(' + opts.x + ' ' + opts.y + ')'
    }, parent);
    var flight = svgEl('g', { 'class': 'atmo-bf-flight' }, outer);
    var g = svgEl('g', {
      'class': 'atmo-bf-pose',
      transform: 'rotate(' + (opts.rotDeg || 0) + ') scale(' + (opts.scale || 1) + ')'
    }, flight);
    var sp = opts.spread || 1;

    var lw = svgEl('g', { 'class': 'atmo-wing-l', transform: 'scale(' + sp + ', 1)' }, g);
    var lwFlap = svgEl('g', { 'class': 'atmo-wing-flap-l' }, lw);
    svgEl('path', { d: 'M -1.5 -1 C -9 -14, -25 -15, -24 -4 C -23 3, -12 5, -1.5 2 Z', fill: opts.primaryFill, stroke: opts.veinColor, 'stroke-width': '0.8' }, lwFlap);
    svgEl('path', { d: 'M -1.5 2 C -10 2, -19 9, -15 16 C -11 21, -3 15, -1.5 7 Z', fill: opts.accentFill, stroke: opts.veinColor, 'stroke-width': '0.7' }, lwFlap);
    svgEl('path', { d: 'M -4 -1 Q -14 -7 -20 -6 M -4 1 Q -13 0 -17 2 M -4 4 Q -11 9 -12 13', fill: 'none', stroke: opts.veinColor, 'stroke-width': '0.5', opacity: '0.62' }, lwFlap);

    var rw = svgEl('g', { 'class': 'atmo-wing-r', transform: 'scale(' + (sp * 0.86) + ', 1)' }, g);
    var rwFlap = svgEl('g', { 'class': 'atmo-wing-flap-r' }, rw);
    svgEl('path', { d: 'M 1.5 -1 C 9 -14, 25 -15, 24 -4 C 23 3, 12 5, 1.5 2 Z', fill: opts.primaryFill, stroke: opts.veinColor, 'stroke-width': '0.8' }, rwFlap);
    svgEl('path', { d: 'M 1.5 2 C 10 2, 19 9, 15 16 C 11 21, 3 15, 1.5 7 Z', fill: opts.accentFill, stroke: opts.veinColor, 'stroke-width': '0.7' }, rwFlap);
    svgEl('path', { d: 'M 4 -1 Q 14 -7 20 -6 M 4 1 Q 13 0 17 2 M 4 4 Q 11 9 12 13', fill: 'none', stroke: opts.veinColor, 'stroke-width': '0.5', opacity: '0.62' }, rwFlap);

    var body = svgEl('g', { 'class': 'atmo-body' }, g);
    svgEl('ellipse', { cx: '0', cy: '1', rx: '1.6', ry: '4.3', fill: '#3d3127' }, body);
    svgEl('ellipse', { cx: '0', cy: '8.2', rx: '1.1', ry: '4.5', fill: '#4e3f33' }, body);
    svgEl('circle', { cx: '0', cy: '-4.2', r: '1.4', fill: '#332921' }, body);
    svgEl('path', { d: 'M -0.6 -5.2 Q -3.5 -10 -6.2 -11 M 0.6 -5.2 Q 3.5 -10 6.2 -11', fill: 'none', stroke: '#42362c', 'stroke-width': '0.65', 'stroke-linecap': 'round' }, body);
    return outer;
  }

  /* Micro-life: Glass Dragonfly with outer anchor + inner flight/pose/shimmer wrappers */
  function appendDragonfly(parent, x, y, scale, rotDeg) {
    var outer = svgEl('g', {
      'class': 'atmo-life-dragonfly',
      'data-anchor-x': String(x),
      'data-anchor-y': String(y),
      transform: 'translate(' + x + ' ' + y + ')'
    }, parent);
    var flight = svgEl('g', { 'class': 'atmo-df-flight' }, outer);
    var g = svgEl('g', {
      'class': 'atmo-df-pose',
      transform: 'rotate(' + (rotDeg || -22) + ') scale(' + (scale || 1) + ')'
    }, flight);

    var wl = svgEl('g', { 'class': 'atmo-df-wings-l' }, g);
    var wlShim = svgEl('g', { 'class': 'atmo-df-shimmer-l' }, wl);
    svgEl('path', { d: 'M -1 -1 C -10 -11, -24 -13, -27 -6 C -28 -2, -16 0, -1 1 Z', fill: '#cde2e4', 'fill-opacity': '0.66', stroke: '#457678', 'stroke-width': '0.6' }, wlShim);
    svgEl('path', { d: 'M -1 1 C -10 1, -22 3, -24 8 C -23 11, -11 7, -1 2 Z', fill: '#cde2e4', 'fill-opacity': '0.66', stroke: '#457678', 'stroke-width': '0.6' }, wlShim);
    svgEl('path', { d: 'M -4 -2 Q -14 -7 -23 -6', fill: 'none', stroke: '#f5fbfa', 'stroke-width': '0.8', opacity: '0.82' }, wlShim);

    var wr = svgEl('g', { 'class': 'atmo-df-wings-r' }, g);
    var wrShim = svgEl('g', { 'class': 'atmo-df-shimmer-r' }, wr);
    svgEl('path', { d: 'M 1 -1 C 10 -12, 26 -14, 30 -7 C 31 -3, 18 0, 1 1 Z', fill: '#dfeff0', 'fill-opacity': '0.66', stroke: '#457678', 'stroke-width': '0.6' }, wrShim);
    svgEl('path', { d: 'M 1 1 C 11 0, 25 2, 27 8 C 27 12, 13 8, 1 2 Z', fill: '#dfeff0', 'fill-opacity': '0.66', stroke: '#457678', 'stroke-width': '0.6' }, wrShim);
    svgEl('path', { d: 'M 4 -2 Q 16 -8 26 -7', fill: 'none', stroke: '#f5fbfa', 'stroke-width': '0.8', opacity: '0.82' }, wrShim);

    var body = svgEl('g', { 'class': 'atmo-df-body' }, g);
    svgEl('path', { d: 'M -1.1 2 L -0.7 28 Q 0 30 0.7 28 L 1.1 2 Z', fill: '#34787a' }, body);
    var segYs = [7, 12, 17, 22];
    for (var s = 0; s < segYs.length; s++) {
      svgEl('line', { x1: '-0.95', y1: segYs[s], x2: '0.95', y2: segYs[s], stroke: '#88bdbd', 'stroke-width': '0.65', opacity: '0.86' }, body);
    }
    svgEl('ellipse', { cx: '0', cy: '0', rx: '2.0', ry: '4.1', fill: '#285e60' }, body);
    svgEl('circle', { cx: '0', cy: '-5.0', r: '1.8', fill: '#1e494b' }, body);
    return outer;
  }

  /* Micro-life: Distant UFO with outer anchor + inner flight/pose wrappers */
  function appendDistantUfo(parent, x, y, scale, rotDeg, idP) {
    var outer = svgEl('g', {
      'class': 'atmo-life-ufo',
      'data-anchor-x': String(x),
      'data-anchor-y': String(y),
      transform: 'translate(' + x + ' ' + y + ')'
    }, parent);
    var flight = svgEl('g', { 'class': 'atmo-ufo-flight' }, outer);
    var g = svgEl('g', {
      'class': 'atmo-ufo-pose',
      transform: 'rotate(' + (rotDeg || -2.0) + ') scale(' + (scale || 1) + ')'
    }, flight);

    var beamG = svgEl('g', { 'class': 'atmo-ufo-beam' }, g);
    svgEl('polygon', { points: '-8,4 8,4 19,32 -19,32', fill: 'url(#' + idP + 'ufoBeamGrad)', opacity: '0.38' }, beamG);

    var glowG = svgEl('g', { 'class': 'atmo-ufo-glow' }, g);
    svgEl('ellipse', { cx: '0', cy: '1', rx: '25', ry: '8', fill: '#88b6d9', opacity: '0.10' }, glowG);

    var bellyG = svgEl('g', { 'class': 'atmo-ufo-underbelly' }, g);
    svgEl('path', {
      d: 'M -23 1 C -19 7.8, 19 7.8, 23 1 L 24 -0.5 L -24 -0.5 Z',
      fill: '#2d445c', stroke: '#6282a3', 'stroke-width': '0.6'
    }, bellyG);

    var hullG = svgEl('g', { 'class': 'atmo-ufo-hull' }, g);
    svgEl('ellipse', {
      cx: '0', cy: '0', rx: '24', ry: '5.5',
      fill: 'url(#' + idP + 'ufoHullGrad)', stroke: '#9ab6d1', 'stroke-width': '0.6'
    }, hullG);

    var cabinG = svgEl('g', { 'class': 'atmo-ufo-cabin' }, g);
    svgEl('path', {
      d: 'M -10.5 -1.4 C -9.6 -9.6, 9.6 -9.6, 10.5 -1.4 Q 0 1.4 -10.5 -1.4 Z',
      fill: 'url(#' + idP + 'ufoDomeGrad)', stroke: '#b8d4ec', 'stroke-width': '0.55'
    }, cabinG);
    svgEl('path', {
      d: 'M -6.2 -3.8 C -4.6 -7.0, 0.2 -7.4, 2.4 -5.8',
      fill: 'none', stroke: '#ebf4fc', 'stroke-width': '0.85', 'stroke-linecap': 'round', opacity: '0.72'
    }, cabinG);

    var lightsG = svgEl('g', { 'class': 'atmo-ufo-lights' }, g);
    var lights = [-15, -7.5, 0, 7.5, 15];
    for (var i = 0; i < lights.length; i++) {
      var lx = lights[i];
      svgEl('ellipse', {
        cx: lx, cy: (2.6 + (1 - Math.abs(lx) / 18) * 1.1).toFixed(1),
        rx: '1.5', ry: '0.85',
        fill: i === 2 ? '#efe2c0' : '#cde4f5',
        opacity: i === 2 ? '0.92' : '0.74'
      }, lightsG);
    }
    return outer;
  }

  /* ----------------------------------------------------------------------
     LIGHT HERO — MISTY VERANDA PAVILION (Round 5 Light A ★)
     ---------------------------------------------------------------------- */
  function buildLightHeroSvg(opts, part) {
    var o = opts || {};
    var p = part || 'all';
    var idP = o.idPrefix || (p === 'bg' ? 'atmoLtBg_' : (p === 'fg' ? 'atmoLtFg_' : 'atmoLt_'));
    var cls = 'atmo-hero-svg atmo-hero-light' + (p === 'bg' ? ' atmo-hero-bg' : (p === 'fg' ? ' atmo-hero-fg' : ''));
    var svg = svgEl('svg', {
      id: o.id || (p === 'bg' ? 'atmoHeroSvgLightBg' : (p === 'fg' ? 'atmoHeroSvgLightFg' : 'atmoHeroSvgLight')),
      'class': cls,
      viewBox: o.viewBox || VIEWBOXES.light.desktop,
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    var defs = svgEl('defs', {}, svg);
    if (p !== 'fg') {
      addLinGrad(defs, idP + 'sky', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#87a5ac' },
        { offset: '52%', 'stop-color': '#b6cbce' },
        { offset: '100%', 'stop-color': '#e2ebe8' }
      ]);
      addLinGrad(defs, idP + 'canopyGlass', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#f5faf8', 'stop-opacity': '0.44' },
        { offset: '100%', 'stop-color': '#a8c2c4', 'stop-opacity': '0.16' }
      ]);
      addLinGrad(defs, idP + 'shaft', '0', '0', '0.35', '1', [
        { offset: '0%', 'stop-color': '#f7faf7', 'stop-opacity': '0.26' },
        { offset: '60%', 'stop-color': '#edf3f0', 'stop-opacity': '0.10' },
        { offset: '100%', 'stop-color': '#e2ebe8', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'mistBloom', '76%', '18%', '52%', [
        { offset: '0%', 'stop-color': '#f8faf5', 'stop-opacity': '0.58' },
        { offset: '55%', 'stop-color': '#dfe9e6', 'stop-opacity': '0.16' },
        { offset: '100%', 'stop-color': '#dfe9e6', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'glassSheenGrad', '0', '0', '1', '1', [
        { offset: '0%', 'stop-color': '#f4fbfb', 'stop-opacity': '0' },
        { offset: '44%', 'stop-color': '#f4fbfb', 'stop-opacity': '0.16' },
        { offset: '58%', 'stop-color': '#ffffff', 'stop-opacity': '0.07' },
        { offset: '100%', 'stop-color': '#f4fbfb', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'glassFog', '85%', '12%', '54%', [
        { offset: '0%', 'stop-color': '#eaf4f4', 'stop-opacity': '0.28' },
        { offset: '60%', 'stop-color': '#d9eaea', 'stop-opacity': '0.10' },
        { offset: '100%', 'stop-color': '#d9eaea', 'stop-opacity': '0' }
      ]);
    }
    if (p !== 'bg') {
      addLinGrad(defs, idP + 'floor', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#b9cbc8' },
        { offset: '46%', 'stop-color': '#cbd8d5' },
        { offset: '100%', 'stop-color': '#d7e2df' }
      ]);
      addRadGrad(defs, idP + 'lanternHalo', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#f7ce7e', 'stop-opacity': '0.68' },
        { offset: '48%', 'stop-color': '#ebb968', 'stop-opacity': '0.26' },
        { offset: '100%', 'stop-color': '#e6b973', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'scrim', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#ecf3f3', 'stop-opacity': '0.97' },
        { offset: '56%', 'stop-color': '#ecf3f3', 'stop-opacity': '0.90' },
        { offset: '82%', 'stop-color': '#e5eded', 'stop-opacity': '0.38' },
        { offset: '100%', 'stop-color': '#e5eded', 'stop-opacity': '0' }
      ]);
    }

    if (p !== 'fg') {
      // 1. Sky layer (outside glass)
      var sky = svgEl('g', { 'class': 'atmo-layer-sky' }, svg);
      svgEl('rect', { x: '0', y: '-20', width: '1260', height: '390', fill: 'url(#' + idP + 'sky)' }, sky);
      svgEl('ellipse', { cx: '955', cy: '74', rx: '420', ry: '148', fill: 'url(#' + idP + 'mistBloom)' }, sky);

      var clouds = svgEl('g', { 'class': 'atmo-clouds' }, sky);
      svgEl('path', {
        d: 'M 420 68 Q 540 24 670 56 Q 790 22 920 58 Q 1030 34 1140 68 L 420 72 Z',
        fill: '#eff5f3', opacity: '0.30'
      }, clouds);

      var farHills = svgEl('g', { 'class': 'atmo-far-hills' }, sky);
      svgEl('path', {
        d: 'M 0 198 C 190 162, 360 184, 540 162 C 710 142, 870 118, 1040 146 C 1145 162, 1210 140, 1265 154 L 1265 290 L 0 290 Z',
        fill: '#9ab2b4', opacity: '0.52'
      }, farHills);
      svgEl('path', {
        d: 'M 0 228 C 180 198, 360 214, 540 192 C 670 176, 800 156, 945 186 C 1070 162, 1175 158, 1265 190 L 1265 290 L 0 290 Z',
        fill: '#739292', opacity: '0.56'
      }, farHills);
      svgEl('path', {
        d: 'M 0 256 C 180 232, 380 242, 560 222 C 690 206, 810 216, 925 232 C 1045 204, 1150 202, 1265 224 L 1265 292 L 0 292 Z',
        fill: '#4e706e', opacity: '0.48'
      }, farHills);
      var cyp = [[728, 224, 0.92], [744, 228, 0.72], [1110, 214, 0.96], [1128, 218, 0.76], [858, 226, 0.70]];
      for (var cp = 0; cp < cyp.length; cp++) {
        var cx = cyp[cp][0], cy = cyp[cp][1], cs = cyp[cp][2];
        svgEl('path', {
          d: 'M ' + cx + ' ' + (cy - 42 * cs) + ' Q ' + (cx + 7 * cs) + ' ' + (cy - 18 * cs) + ' ' + (cx + 5 * cs) + ' ' + cy +
             ' L ' + (cx - 5 * cs) + ' ' + cy + ' Q ' + (cx - 7 * cs) + ' ' + (cy - 18 * cs) + ' ' + cx + ' ' + (cy - 42 * cs) + ' Z',
          fill: '#3c5d5b', opacity: '0.44'
        }, farHills);
      }

      var pond = svgEl('g', { 'class': 'atmo-valley-pond' }, sky);
      svgEl('ellipse', { cx: '920', cy: '258', rx: '138', ry: '10', fill: '#d6e3e3', opacity: '0.42' }, pond);
      svgEl('line', { x1: '868', y1: '257', x2: '942', y2: '257', stroke: '#f0f7f6', 'stroke-width': '0.9', opacity: '0.52' }, pond);

      var shafts = svgEl('g', { 'class': 'atmo-light-shafts' }, sky);
      svgEl('polygon', { points: '710,-10 855,-10 715,360 565,360', fill: 'url(#' + idP + 'shaft)' }, shafts);
      svgEl('polygon', { points: '945,-10 1075,-10 955,360 830,360', fill: 'url(#' + idP + 'shaft)', opacity: '0.84' }, shafts);

      var sunbreak = svgEl('g', { 'class': 'atmo-rain-sunbreak' }, sky);
      svgEl('polygon', {
        points: '640,-10 790,-10 645,366 495,366',
        fill: 'url(#' + idP + 'shaft)', opacity: '0.72'
      }, sunbreak);

      var ripples = svgEl('g', { 'class': 'atmo-pond-ripples' }, pond);
      svgEl('ellipse', { 'class': 'atmo-pond-ripple atmo-pr-1', cx: '892', cy: '258', rx: '14', ry: '2.4', fill: 'none', stroke: '#f4fbf9', 'stroke-width': '0.9', opacity: '0.55' }, ripples);
      svgEl('ellipse', { 'class': 'atmo-pond-ripple atmo-pr-2', cx: '944', cy: '259', rx: '16', ry: '2.6', fill: 'none', stroke: '#f4fbf9', 'stroke-width': '0.85', opacity: '0.48' }, ripples);
      svgEl('ellipse', { 'class': 'atmo-pond-ripple atmo-pr-3', cx: '918', cy: '256', rx: '12', ry: '2.1', fill: 'none', stroke: '#f4fbf9', 'stroke-width': '0.8', opacity: '0.42' }, ripples);

      // 2. Dense rain shower backdrop layer (strictly behind glass & plants)
      appendRainLayer(svg, 9101, 26, 12, 4);

      if (p === 'bg') {
        appendDomeLayer(svg, 'light', idP, { part: 'bg' });
      }
    }

    if (p !== 'bg') {
      // 3. Terrace layer (low parapet + receding veranda deck)
      appendTerraceLayer(svg, 'light', idP);

      // 4. Midground botanicals & veranda table
      var plants = svgEl('g', { 'class': 'atmo-layer-plants' }, svg);

      var fernG = svgEl('g', { 'class': 'atmo-plant-fern' }, plants);
      svgEl('rect', { x: '634', y: '274', width: '68', height: '18', rx: '2', fill: '#aebfbb', stroke: '#849a97', 'stroke-width': '0.7' }, fernG);
      drawFernCluster(fernG, 668, 272, 0.72, '#7a9a72', '#567856');

      var palmG = svgEl('g', { 'class': 'atmo-plant-palm' }, plants);
      var palmRoot = svgEl('g', { 'data-pivot-x': '954', 'data-pivot-y': '268', transform: 'translate(954 268)' }, palmG);
      var palmSway = svgEl('g', { 'class': 'atmo-foliage-sway' }, palmRoot);
      drawPalmFrond(palmSway, -4, 0, 146, -120, -18, 13, '#387264', '#214d43');
      drawPalmFrond(palmSway, 0, 0, 164, -93, -10, 15, '#24574c', '#183f37');
      drawPalmFrond(palmSway, 4, 0, 148, -63, 16, 13, '#3f7b6b', '#214d43');
      drawPalmFrond(palmSway, 6, 0, 118, -36, 16, 10, '#5b9180', '#2b5e50');
      drawMutedStrelitzia(palmSway, 20, -28, 1.02, 16);
      drawMutedStrelitzia(palmSway, -18, -22, 0.84, -22);
      drawPot(palmG, 954, 304, 48, 32, 36, '#aa7159', '#9d644c', '#b98169', '#7d4c38');

      var monG = svgEl('g', { 'class': 'atmo-plant-monstera' }, plants);
      svgEl('path', {
        d: 'M 754 278 Q 736 244 714 226 M 760 278 Q 756 228 754 198 M 764 278 Q 790 238 812 218 M 758 278 Q 728 252 698 248',
        fill: 'none', stroke: '#1d453d', 'stroke-width': '3.3', 'stroke-linecap': 'round'
      }, monG);
      drawFenestratedLeaf(monG, 712, 228, 0.78, -34, '#2f665a', '#6f9e8e', '#c9dbda');
      drawFenestratedLeaf(monG, 754, 200, 0.94, -4, '#1e4b42', '#649686', '#cedfdf');
      drawFenestratedLeaf(monG, 812, 220, 0.80, 30, '#367063', '#7aa999', '#ccdede');
      drawFenestratedLeaf(monG, 696, 250, 0.56, -54, '#417a6c', '#84b2a2', '#d2e2e2');
      drawFlowerCluster(monG, 782, 276, 1.02, '#6d85a3', '#91a8c4', '#e8eef5');
      drawFlowerCluster(monG, 736, 279, 0.80, '#7c94b0', '#9db4cf', '#eef2f7');
      drawPot(monG, 758, 324, 58, 42, 46, '#5a787d', '#4a686d', '#6b888d', '#385257');

      var tableG = svgEl('g', { 'class': 'atmo-veranda-table' }, plants);
      svgEl('ellipse', { cx: '1142', cy: '332', rx: '68', ry: '6.8', fill: '#193234', opacity: '0.24' }, tableG);
      svgEl('rect', { x: '1082', y: '298', width: '120', height: '8', rx: '2', fill: '#7d563c' }, tableG);
      svgEl('line', { x1: '1084', y1: '299', x2: '1200', y2: '299', stroke: '#b88f6d', 'stroke-width': '1.0', opacity: '0.62' }, tableG);
      svgEl('rect', { x: '1094', y: '306', width: '8', height: '24', fill: '#5a3d2a' }, tableG);
      svgEl('rect', { x: '1180', y: '306', width: '8', height: '24', fill: '#5a3d2a' }, tableG);
      drawElongatedLeafCluster(tableG, 1146, 266, 0.78, '#366858', '#224a3e', '#568877');
      drawFlowerCluster(tableG, 1142, 248, 0.92, '#b5737c', '#cf99a0', '#f0dec0');
      drawPot(tableG, 1146, 298, 38, 26, 30, '#e6e0d4', '#dfd8cb', '#eee9df', '#a67b56');
      svgEl('rect', { x: '1166', y: '290', width: '8.5', height: '8', rx: '1.5', fill: '#d8cfc0', stroke: '#8c7d6b', 'stroke-width': '0.6' }, tableG);
      svgEl('path', {
        'class': 'atmo-tea-steam',
        d: 'M 1168 287 Q 1167 282 1170 278 M 1172 287 Q 1173 283 1171 279',
        fill: 'none', stroke: '#f5f8f6', 'stroke-width': '0.9', opacity: '0.60', 'stroke-linecap': 'round'
      }, tableG);
      drawAgedWateringCan(tableG, 1188, 298, 0.78);
      drawStormLantern(tableG, 1106, 298, 0.96, idP + 'lanternHalo');

      // 5. Soaring canopy dome & grounded right pier
      appendDomeLayer(svg, 'light', idP, { part: p === 'fg' ? 'fg' : 'all' });

      // 6. Hanging planters
      var hanging = svgEl('g', { 'class': 'atmo-layer-hanging' }, svg);
      var h1 = archPt(0.32);
      var h2 = archPt(0.77);
      drawHangingPlanter(hanging, h1[0], h1[1], 56, 27, 14, [
        { dx: -7, sway: -9, curve: -11, len: 42 },
        { dx: 1, sway: 4, curve: -3, len: 54 },
        { dx: 7, sway: 10, curve: 11, len: 38 }
      ], '#346657', '#66947f', '#c4868c', 'atmo-hanging-1');
      drawHangingPlanter(hanging, h2[0], h2[1], 28, 30, 15, [
        { dx: -8, sway: -10, curve: -12, len: 44 },
        { dx: 0, sway: 4, curve: 5, len: 56 },
        { dx: 8, sway: 10, curve: 12, len: 40 }
      ], '#2d5c4e', '#5d8b76', '#c4868c', 'atmo-hanging-2');

      // 7. Micro-life layer
      var life = svgEl('g', { 'class': 'atmo-life-layer' }, svg);
      var btG = svgEl('g', { 'class': 'atmo-life-butterflies' }, life);
      appendButterfly(btG, {
        x: 876, y: 136, scale: 0.80, rotDeg: -14, cls: 'atmo-life-butterfly-1',
        primaryFill: '#e8cf97', accentFill: '#c79658', veinColor: '#4f3e2e', spread: 0.96
      });
      appendButterfly(btG, {
        x: 1018, y: 244, scale: 0.64, rotDeg: 18, cls: 'atmo-life-butterfly-2',
        primaryFill: '#9dbad1', accentFill: '#dcc4b2', veinColor: '#3f4f63', spread: 0.92
      });
      appendDragonfly(life, 1164, 174, 0.78, -22);

      // 8. Foreground corner leaf framing
      var fg = svgEl('g', { 'class': 'atmo-layer-foreground' }, svg);
      drawFenestratedLeaf(fg, 1246, 358, 0.84, -36, '#163831', '#4c7b6d', '#cadad8');
    }

    if (p !== 'fg') {
      // 8a. Conservatory glass plane sheen & subtle edge condensation (behind live droplets)
      var glassPlane = svgEl('g', { 'class': 'atmo-glass-plane', 'aria-hidden': 'true' }, svg);
      svgEl('polygon', {
        points: '760,-10 925,-10 695,282 548,282',
        fill: 'url(#' + idP + 'glassSheenGrad)', opacity: '0.85'
      }, glassPlane);
      svgEl('polygon', {
        points: '1020,-10 1110,-10 945,282 868,282',
        fill: 'url(#' + idP + 'glassSheenGrad)', opacity: '0.52'
      }, glassPlane);
      svgEl('ellipse', { 'class': 'atmo-glass-fog', cx: '1065', cy: '72', rx: '215', ry: '105', fill: 'url(#' + idP + 'glassFog)' }, glassPlane);

      // 8b. Static/Fallback SVG glass condensation droplets & wet trails
      var condG = svgEl('g', { 'class': 'atmo-glass-condensation-svg atmo-static-only-glass', 'aria-hidden': 'true' }, svg);
      var trails = [
        [742, 22, 108], [918, 12, 134], [1088, 34, 152], [1192, 68, 122]
      ];
      for (var tr = 0; tr < trails.length; tr++) {
        var tx = trails[tr][0], ty = trails[tr][1], tlen = trails[tr][2];
        svgEl('path', {
          d: 'M ' + tx + ' ' + ty + ' Q ' + (tx - 3) + ' ' + (ty + tlen * 0.4) + ' ' + (tx + 2) + ' ' + (ty + tlen),
          fill: 'none', stroke: '#eef8f8', 'stroke-width': '1.6', opacity: '0.26', 'stroke-linecap': 'round'
        }, condG);
        svgEl('path', {
          d: 'M ' + (tx + 1.2) + ' ' + ty + ' Q ' + (tx - 1.8) + ' ' + (ty + tlen * 0.4) + ' ' + (tx + 3.2) + ' ' + (ty + tlen),
          fill: 'none', stroke: '#3c6669', 'stroke-width': '0.8', opacity: '0.20', 'stroke-linecap': 'round'
        }, condG);
      }
      var svgDrops = [
        [682, 54, 3.0], [728, 36, 4.2], [744, 130, 5.2], [786, 68, 2.8], [824, 24, 3.8],
        [858, 92, 3.4], [920, 146, 5.6], [948, 42, 3.1], [992, 86, 4.4], [1032, 30, 2.9],
        [1066, 118, 3.8], [1090, 186, 5.8], [1124, 62, 4.6], [1156, 112, 3.2], [1188, 22, 4.0],
        [1194, 190, 5.0], [1214, 96, 3.5], [1234, 142, 4.2]
      ];
      for (var di = 0; di < svgDrops.length; di++) {
        var dx = svgDrops[di][0], dy = svgDrops[di][1], dr = svgDrops[di][2];
        var dg = svgEl('g', { 'class': 'atmo-svg-drop' }, condG);
        svgEl('ellipse', { cx: (dx + 0.6).toFixed(1), cy: (dy + dr * 0.48).toFixed(1), rx: (dr * 0.92).toFixed(1), ry: (dr * 0.56).toFixed(1), fill: '#18383c', opacity: '0.22' }, dg);
        svgEl('path', {
          d: 'M ' + dx + ' ' + (dy - dr * 1.15).toFixed(1) +
             ' C ' + (dx + dr * 0.72).toFixed(1) + ' ' + (dy - dr * 0.42).toFixed(1) + ', ' +
             (dx + dr * 1.02).toFixed(1) + ' ' + (dy + dr * 0.34).toFixed(1) + ', ' +
             dx + ' ' + (dy + dr * 0.96).toFixed(1) +
             ' C ' + (dx - dr * 1.02).toFixed(1) + ' ' + (dy + dr * 0.34).toFixed(1) + ', ' +
             (dx - dr * 0.72).toFixed(1) + ' ' + (dy - dr * 0.42).toFixed(1) + ', ' +
             dx + ' ' + (dy - dr * 1.15).toFixed(1) + ' Z',
          fill: '#d9ecec', 'fill-opacity': '0.32',
          stroke: '#3f6c70', 'stroke-width': '0.7', 'stroke-opacity': '0.42'
        }, dg);
        svgEl('ellipse', { cx: dx, cy: (dy + dr * 0.44).toFixed(1), rx: (dr * 0.56).toFixed(1), ry: (dr * 0.24).toFixed(1), fill: '#f8ffff', opacity: '0.72' }, dg);
        svgEl('circle', { cx: (dx - dr * 0.34).toFixed(1), cy: (dy - dr * 0.22).toFixed(1), r: (dr * 0.24).toFixed(1), fill: '#ffffff', opacity: '0.92' }, dg);
      }
    }

    if (p !== 'bg') {
      // 9. Left text-safe scrim (sits cleanly over canvas on desktop!)
      svgEl('rect', {
        'class': 'atmo-layer-scrim atmo-desktop-scrim',
        x: '0', y: '-20', width: '675', height: '390',
        fill: 'url(#' + idP + 'scrim)'
      }, svg);
    }

    return svg;
  }

  function createLightHeroSvg(opts) {
    return buildLightHeroSvg(opts, 'all');
  }

  function createLightHeroLayers(opts) {
    var o = opts || {};
    var base = o.idPrefix || 'atmoLt_';
    return {
      bgSvg: buildLightHeroSvg({ id: o.bgId || 'atmoHeroSvgLightBg', idPrefix: base + 'bg_', viewBox: o.viewBox }, 'bg'),
      fgSvg: buildLightHeroSvg({ id: o.fgId || 'atmoHeroSvgLightFg', idPrefix: base + 'fg_', viewBox: o.viewBox }, 'fg')
    };
  }

  /* ----------------------------------------------------------------------
     DARK HERO — ALPINE OBSERVATORY TERRACE (Round 5 Dark A ★)
     ---------------------------------------------------------------------- */
  function appendStarField(parent, seed, count) {
    var rng = createRng(seed);
    var colors = ['#dceeff', '#f4f8ff', '#a8d2f4', '#f2dfba'];
    for (var i = 0; i < count; i++) {
      var x = 556 + rng() * 665;
      var y = 10 + rng() * 206;
      var magRoll = rng();
      var r = magRoll < 0.82 ? (0.45 + rng() * 0.45) : (magRoll < 0.96 ? (0.85 + rng() * 0.35) : (1.15 + rng() * 0.35));
      var baseOp = magRoll < 0.82 ? (0.20 + rng() * 0.28) : (0.50 + rng() * 0.36);
      var tier = (i % 3) + 1;
      svgEl('circle', {
        'class': 'atmo-star atmo-star-t' + tier,
        cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2),
        fill: colors[i % colors.length],
        opacity: baseOp.toFixed(2)
      }, parent);
    }
    // 4 delicate 4-point diamond anchor stars (restrained, high elegance)
    var flares = [
      [732, 34, 3.6, '#f2dfa8'], [834, 88, 3.8, '#a8d2f5'],
      [942, 44, 4.4, '#eef7ff'], [1148, 58, 4.0, '#b6daf5']
    ];
    for (var f = 0; f < flares.length; f++) {
      var fx = flares[f][0], fy = flares[f][1], fr = flares[f][2], fc = flares[f][3];
      var fg = svgEl('g', { 'class': 'atmo-star-flare atmo-star-t' + ((f % 2) + 1) }, parent);
      svgEl('circle', { cx: fx, cy: fy, r: (fr * 1.65).toFixed(1), fill: fc, opacity: '0.13' }, fg);
      svgEl('path', {
        d: 'M ' + fx + ' ' + (fy - fr) +
           ' L ' + (fx + fr * 0.22).toFixed(1) + ' ' + (fy - fr * 0.22).toFixed(1) +
           ' L ' + (fx + fr) + ' ' + fy +
           ' L ' + (fx + fr * 0.22).toFixed(1) + ' ' + (fy + fr * 0.22).toFixed(1) +
           ' L ' + fx + ' ' + (fy + fr) +
           ' L ' + (fx - fr * 0.22).toFixed(1) + ' ' + (fy + fr * 0.22).toFixed(1) +
           ' L ' + (fx - fr) + ' ' + fy +
           ' L ' + (fx - fr * 0.22).toFixed(1) + ' ' + (fy - fr * 0.22).toFixed(1) + ' Z',
        fill: fc, opacity: '0.88'
      }, fg);
    }
  }

  function appendConstellation(parent, pts, edges, opacity, cls) {
    var g = svgEl('g', { 'class': 'atmo-constellation' + (cls ? ' ' + cls : ''), opacity: opacity }, parent);
    for (var e = 0; e < edges.length; e++) {
      var p1 = pts[edges[e][0]], p2 = pts[edges[e][1]];
      svgEl('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: '#8faec9', 'stroke-width': '0.75' }, g);
    }
    for (var i = 0; i < pts.length; i++) {
      svgEl('circle', { cx: pts[i][0], cy: pts[i][1], r: '2.8', fill: '#c8def2', opacity: '0.26' }, g);
      svgEl('circle', { cx: pts[i][0], cy: pts[i][1], r: '1.5', fill: '#f0f6fc' }, g);
    }
    return g;
  }

  function appendCrescentMoon(parent, defs, cx, cy, r, idP) {
    var maskId = idP + 'moonMask';
    var m = svgEl('mask', {
      id: maskId, maskUnits: 'userSpaceOnUse',
      x: cx - r - 4, y: cy - r - 4, width: (r + 4) * 2, height: (r + 4) * 2
    }, defs);
    svgEl('circle', { cx: cx, cy: cy, r: r, fill: '#ffffff' }, m);
    svgEl('circle', { cx: cx + r * 0.42, cy: cy - r * 0.14, r: (r * 0.88).toFixed(1), fill: '#000000' }, m);

    var g = svgEl('g', { 'class': 'atmo-moon' }, parent);
    svgEl('circle', { cx: cx, cy: cy, r: (r * 2.8).toFixed(1), fill: 'url(#' + idP + 'moonHalo)' }, g);
    svgEl('circle', { cx: cx, cy: cy, r: r, fill: '#f2f8ff', mask: 'url(#' + maskId + ')' }, g);
    svgEl('path', {
      d: 'M ' + (cx - r * 0.20) + ' ' + (cy - r * 0.86) + ' A ' + r + ' ' + r + ' 0 0 0 ' + (cx - r * 0.04) + ' ' + (cy + r * 0.90),
      fill: 'none', stroke: '#ffffff', 'stroke-width': '0.95', opacity: '0.88'
    }, g);
    return g;
  }

  function appendMutedSaturn(parent, cx, cy, r) {
    var g = svgEl('g', { 'class': 'atmo-saturn', transform: 'translate(' + cx + ' ' + cy + ') rotate(-18)' }, parent);
    svgEl('path', {
      d: 'M ' + (-r * 2.2) + ' 0 A ' + (r * 2.2) + ' ' + (r * 0.56) + ' 0 0 1 ' + (r * 2.2) + ' 0',
      fill: 'none', stroke: '#b59e76', 'stroke-width': '1.8', opacity: '0.52'
    }, g);
    svgEl('circle', { cx: '0', cy: '0', r: r, fill: '#e2c48c' }, g);
    svgEl('path', {
      d: 'M ' + (-r * 0.9) + ' -1.5 Q 0 0.8 ' + (r * 0.9) + ' -1.5',
      fill: 'none', stroke: '#b58c52', 'stroke-width': '1.1', opacity: '0.72'
    }, g);
    svgEl('path', {
      d: 'M ' + (-r * 2.2) + ' 0 A ' + (r * 2.2) + ' ' + (r * 0.56) + ' 0 0 0 ' + (r * 2.2) + ' 0',
      fill: 'none', stroke: '#f5ebd4', 'stroke-width': '2.0', opacity: '0.90'
    }, g);
    return g;
  }

  function appendBronzeArmillarySphere(parent, x, baseY, scale) {
    var g = svgEl('g', { 'class': 'atmo-armillary', transform: 'translate(' + x + ' ' + baseY + ') scale(' + scale + ')' }, parent);
    svgEl('ellipse', { cx: '0', cy: '1.5', rx: '19', ry: '3.5', fill: '#020205', opacity: '0.54' }, g);
    svgEl('rect', { x: '-14', y: '-6', width: '28', height: '6', rx: '1.5', fill: '#141c24', stroke: '#c8a46c', 'stroke-width': '0.75' }, g);
    svgEl('rect', { x: '-4', y: '-52', width: '8', height: '46', fill: '#1d2833' }, g);
    svgEl('rect', { x: '-6.5', y: '-32', width: '13', height: '3', rx: '1', fill: '#d4ae72' }, g);
    svgEl('path', { d: 'M -9 -52 L 9 -52 L 0 -61 Z', fill: '#a88754' }, g);
    var sy = -76;
    svgEl('circle', { cx: '0', cy: sy, r: '15.5', fill: 'none', stroke: '#e6c892', 'stroke-width': '1.8', opacity: '0.90' }, g);
    svgEl('ellipse', { cx: '0', cy: sy, rx: '15.5', ry: '5.6', transform: 'rotate(-24 0 ' + sy + ')', fill: 'none', stroke: '#f5e2ba', 'stroke-width': '1.2', opacity: '0.88' }, g);
    svgEl('ellipse', { cx: '0', cy: sy, rx: '5.6', ry: '15.5', transform: 'rotate(-24 0 ' + sy + ')', fill: 'none', stroke: '#cfa668', 'stroke-width': '1.0', opacity: '0.80' }, g);
    svgEl('line', { x1: '-11', y1: sy + 13, x2: '11', y2: sy - 13, stroke: '#f2f7fc', 'stroke-width': '0.9' }, g);
    svgEl('circle', { cx: '0', cy: sy, r: '6.2', fill: '#1c2d3a', stroke: '#e6c892', 'stroke-width': '0.85' }, g);
    svgEl('circle', { cx: '-1.8', cy: sy - 1.8, r: '0.9', fill: '#ffffff' }, g);
    svgEl('circle', { cx: '2.2', cy: sy + 1.2, r: '0.75', fill: '#58e0b2' }, g);
    return g;
    svgEl('circle', { 'class': 'atmo-armillary-glint', cx: '0', cy: '-42', r: '2.4', fill: '#f2cf7e', opacity: '0.68' }, g);
  }

  function appendAstronomerDesk(parent, x, baseY, scale, idP) {
    var g = svgEl('g', { 'class': 'atmo-desk', transform: 'translate(' + x + ' ' + baseY + ') scale(' + (scale || 1) + ')' }, parent);
    svgEl('ellipse', { cx: '0', cy: '1.5', rx: '36', ry: '5.8', fill: '#020205', opacity: '0.58' }, g);
    svgEl('rect', { x: '-22', y: '-8', width: '44', height: '8', rx: '2', fill: '#141c24', stroke: '#c8a46c', 'stroke-width': '0.75' }, g);
    svgEl('rect', { x: '-5', y: '-66', width: '10', height: '58', fill: '#1c2631' }, g);
    svgEl('polygon', { points: '-36,-62 30,-74 38,-66 -28,-54', fill: '#141c24', stroke: '#c8a46c', 'stroke-width': '1.0' }, g);
    svgEl('polygon', { points: '-29,-63 -2,-68 4,-62 -23,-57', fill: '#ede6d6', opacity: '0.92' }, g);
    svgEl('polygon', { points: '0,-68.5 25,-73 31,-67 6,-62.5', fill: '#1d2d3b', opacity: '0.92' }, g);
    svgEl('ellipse', { cx: '15', cy: '-68', rx: '8', ry: '2.2', fill: 'none', stroke: '#e0c58e', 'stroke-width': '0.7', opacity: '0.86' }, g);

    var lamp = svgEl('g', { 'class': 'atmo-desk-lamp' }, g);
    svgEl('polygon', { points: '16,-94 -38,-48 36,-48 22,-94', fill: 'url(#' + idP + 'lampCone)', opacity: '0.90' }, lamp);
    svgEl('ellipse', { cx: '0', cy: '-62', rx: '44', ry: '26', fill: 'url(#' + idP + 'deskHalo)' }, lamp);
    svgEl('path', { d: 'M 24 -70 C 31 -84, 26 -96, 14 -94', fill: 'none', stroke: '#d8b478', 'stroke-width': '2.1', 'stroke-linecap': 'round' }, lamp);
    svgEl('path', { d: 'M 8 -95 L 22 -91 L 19 -86 L 10 -89 Z', fill: '#e2c288', stroke: '#6e5632', 'stroke-width': '0.6' }, lamp);
    svgEl('circle', { cx: '14', cy: '-89', r: '3.0', fill: '#fff1cc' }, lamp);
    return g;
  }

  function appendTelescopeLayer(parent, baseX, baseY, tubeAngleDeg, idP) {
    var g = svgEl('g', { 'class': 'atmo-layer-telescope' }, parent);
    var pivotX = baseX;
    var pivotY = baseY - 118;

    // Grounded mount & equatorial head
    var mount = svgEl('g', { 'class': 'atmo-tele-mount' }, g);
    svgEl('ellipse', { cx: baseX + 8, cy: baseY + 3, rx: '74', ry: '8.5', fill: '#020205', opacity: '0.62' }, mount);
    svgEl('ellipse', { cx: baseX, cy: baseY + 1, rx: '62', ry: '6.5', fill: '#121922', stroke: '#4a5f70', 'stroke-width': '0.85', opacity: '0.72' }, mount);
    svgEl('path', {
      d: 'M ' + (pivotX - 4) + ' ' + (pivotY + 18) + ' L ' + (baseX - 48) + ' ' + baseY +
         ' M ' + (pivotX + 4) + ' ' + (pivotY + 18) + ' L ' + (baseX + 52) + ' ' + baseY,
      stroke: '#1c2632', 'stroke-width': '7.6', 'stroke-linecap': 'round'
    }, mount);
    svgEl('path', {
      d: 'M ' + (pivotX - 4) + ' ' + (pivotY + 18) + ' L ' + (baseX - 48) + ' ' + baseY +
         ' M ' + (pivotX + 4) + ' ' + (pivotY + 18) + ' L ' + (baseX + 52) + ' ' + baseY,
      stroke: '#8fa8bc', 'stroke-width': '1.6', 'stroke-linecap': 'round', opacity: '0.68'
    }, mount);
    svgEl('line', { x1: pivotX, y1: pivotY + 20, x2: baseX + 4, y2: baseY + 1, stroke: '#121922', 'stroke-width': '6.0', 'stroke-linecap': 'round' }, mount);
    svgEl('polygon', {
      points: (baseX - 28) + ',' + (baseY - 42) + ' ' + (baseX + 32) + ',' + (baseY - 42) + ' ' + (baseX + 26) + ',' + (baseY - 36) + ' ' + (baseX - 22) + ',' + (baseY - 36),
      fill: '#1c2632', stroke: '#8fa8bc', 'stroke-width': '0.8'
    }, mount);
    var feet = [baseX - 48, baseX + 4, baseX + 52];
    for (var f = 0; f < feet.length; f++) {
      svgEl('rect', { x: feet[f] - 6, y: baseY - 4, width: '12', height: '4.5', rx: '1.5', fill: '#d4ae72' }, mount);
    }
    svgEl('circle', { cx: pivotX, cy: pivotY + 12, r: '14', fill: '#1c2632', stroke: '#b8cad8', 'stroke-width': '1.2' }, mount);
    svgEl('circle', { cx: pivotX, cy: pivotY + 12, r: '8', fill: 'none', stroke: '#e8f0f6', 'stroke-width': '0.7', opacity: '0.60' }, mount);
    svgEl('line', { x1: pivotX, y1: pivotY + 14, x2: pivotX + 16, y2: pivotY + 46, stroke: '#8fa8bc', 'stroke-width': '2.8', 'stroke-linecap': 'round' }, mount);
    svgEl('rect', {
      x: pivotX + 7, y: pivotY + 34, width: '15', height: '9', rx: '2',
      transform: 'rotate(-26 ' + (pivotX + 14.5) + ' ' + (pivotY + 38.5) + ')',
      fill: '#1c2632', stroke: '#b8cad8', 'stroke-width': '0.8'
    }, mount);
    svgEl('circle', { cx: pivotX, cy: pivotY, r: '9.5', fill: '#1c2632', stroke: '#b8cad8', 'stroke-width': '1.2' }, mount);

    // Pivot wrapper for subtle Phase 4 slewing around exact axle
    var pivot = svgEl('g', {
      'class': 'atmo-tele-pivot',
      'data-pivot-x': String(pivotX),
      'data-pivot-y': String(pivotY),
      transform: 'translate(' + pivotX + ' ' + pivotY + ')'
    }, g);

    var slew = svgEl('g', { 'class': 'atmo-tele-slew' }, pivot);
    var tube = svgEl('g', {
      'class': 'atmo-tele-tube',
      transform: 'rotate(' + tubeAngleDeg + ')'
    }, slew);
    svgEl('rect', { x: '-22', y: '-14', width: '44', height: '28', rx: '3', fill: '#1c2632', stroke: '#8fa8bc', 'stroke-width': '0.8' }, tube);
    svgEl('path', { d: 'M -86 -14.5 L 58 -10.5 L 58 10.5 L -86 14.5 Z', fill: 'url(#' + idP + 'teleTubeGrad)', stroke: '#2d3a47', 'stroke-width': '0.8' }, tube);
    svgEl('line', { x1: '-84', y1: '-8.2', x2: '56', y2: '-5.8', stroke: '#f4f8fc', 'stroke-width': '2.0', opacity: '0.86' }, tube);
    svgEl('rect', { x: '-16', y: '-15', width: '6', height: '30', fill: '#d4ae72', stroke: '#785c32', 'stroke-width': '0.55' }, tube);
    svgEl('rect', { x: '16', y: '-14', width: '6', height: '28', fill: '#d4ae72', stroke: '#785c32', 'stroke-width': '0.55' }, tube);
    svgEl('rect', { x: '-110', y: '-17', width: '25', height: '34', rx: '2', fill: 'url(#' + idP + 'teleTubeGrad)', stroke: '#2d3a47', 'stroke-width': '0.8' }, tube);
    svgEl('rect', { x: '-112', y: '-17.5', width: '5.5', height: '35', rx: '1', fill: '#c8d6e2', stroke: '#4a5f70', 'stroke-width': '0.55' }, tube);
    svgEl('ellipse', { cx: '-112', cy: '0', rx: '3.6', ry: '15.6', fill: '#060a10', stroke: '#8cd6f8', 'stroke-width': '0.9' }, tube);
    svgEl('ellipse', { cx: '-112.5', cy: '-5', rx: '1.3', ry: '5.6', fill: '#8cd6f8', opacity: '0.55' }, tube);
    svgEl('rect', { x: '12', y: '-22', width: '4', height: '10', fill: '#a88754' }, tube);
    svgEl('rect', { x: '-10', y: '-25', width: '42', height: '5.5', rx: '1.8', fill: '#c4d4e0', stroke: '#4a5f70', 'stroke-width': '0.55' }, tube);
    svgEl('rect', { x: '58', y: '-6.5', width: '16', height: '13', rx: '1.5', fill: '#c8a46c' }, tube);
    svgEl('rect', { x: '74', y: '-4.2', width: '12', height: '8.4', rx: '1', fill: '#121922' }, tube);
    svgEl('rect', { x: '78', y: '-15', width: '7', height: '12', rx: '1.5', fill: '#121922', stroke: '#d4ae72', 'stroke-width': '0.7' }, tube);
    svgEl('circle', { cx: '66', cy: '9', r: '3.2', fill: '#e8d2a2', stroke: '#6e5632', 'stroke-width': '0.55' }, tube);

    return g;
  }

  function buildDarkHeroSvg(opts, part) {
    var o = opts || {};
    var p = part || 'all';
    var idP = o.idPrefix || (p === 'bg' ? 'atmoDkBg_' : (p === 'fg' ? 'atmoDkFg_' : 'atmoDk_'));
    var cls = 'atmo-hero-svg atmo-hero-dark' + (p === 'bg' ? ' atmo-hero-bg' : (p === 'fg' ? ' atmo-hero-fg' : ''));
    var svg = svgEl('svg', {
      id: o.id || (p === 'bg' ? 'atmoHeroSvgDarkBg' : (p === 'fg' ? 'atmoHeroSvgDarkFg' : 'atmoHeroSvgDark')),
      'class': cls,
      viewBox: o.viewBox || VIEWBOXES.dark.desktop,
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    var defs = svgEl('defs', {}, svg);
    if (p !== 'fg') {
      addLinGrad(defs, idP + 'sky', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#04070c' },
        { offset: '48%', 'stop-color': '#080e16' },
        { offset: '84%', 'stop-color': '#0e1722' },
        { offset: '100%', 'stop-color': '#13202e' }
      ]);
      addLinGrad(defs, idP + 'horizonHaze', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#1b4254', 'stop-opacity': '0' },
        { offset: '62%', 'stop-color': '#225468', 'stop-opacity': '0.14' },
        { offset: '100%', 'stop-color': '#13202e', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'moonHalo', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#f0f7ff', 'stop-opacity': '0.42' },
        { offset: '48%', 'stop-color': '#7bc4e6', 'stop-opacity': '0.14' },
        { offset: '100%', 'stop-color': '#080e16', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'nebPlum', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#2f7a98', 'stop-opacity': '0.24' },
        { offset: '60%', 'stop-color': '#1e4b68', 'stop-opacity': '0.12' },
        { offset: '100%', 'stop-color': '#080e16', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'nebTeal', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#2c8f9e', 'stop-opacity': '0.22' },
        { offset: '60%', 'stop-color': '#1d4468', 'stop-opacity': '0.10' },
        { offset: '100%', 'stop-color': '#080e16', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'nebOchre', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#36cf9e', 'stop-opacity': '0.12' },
        { offset: '100%', 'stop-color': '#080e16', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'ufoHullGrad', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#c7d9ea' },
        { offset: '48%', 'stop-color': '#6f8ca8' },
        { offset: '100%', 'stop-color': '#364d66' }
      ]);
      addRadGrad(defs, idP + 'ufoDomeGrad', '40%', '30%', '68%', [
        { offset: '0%', 'stop-color': '#d6ecf7', 'stop-opacity': '0.94' },
        { offset: '55%', 'stop-color': '#629bc0', 'stop-opacity': '0.88' },
        { offset: '100%', 'stop-color': '#264969', 'stop-opacity': '0.92' }
      ]);
      addLinGrad(defs, idP + 'ufoBeamGrad', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#b8dcf5', 'stop-opacity': '0.06' },
        { offset: '100%', 'stop-color': '#b8dcf5', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'auroraTeal', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#3b7fb0', 'stop-opacity': '0' },
        { offset: '34%', 'stop-color': '#2cd8a4', 'stop-opacity': '0.28' },
        { offset: '68%', 'stop-color': '#4cc2e6', 'stop-opacity': '0.20' },
        { offset: '100%', 'stop-color': '#3b7fb0', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'auroraBlue', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#1f5a84', 'stop-opacity': '0' },
        { offset: '38%', 'stop-color': '#4cc2e6', 'stop-opacity': '0.20' },
        { offset: '74%', 'stop-color': '#2cd8a4', 'stop-opacity': '0.16' },
        { offset: '100%', 'stop-color': '#3b7fb0', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'auroraPlum', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#28648e', 'stop-opacity': '0' },
        { offset: '42%', 'stop-color': '#3b7fb0', 'stop-opacity': '0.22' },
        { offset: '78%', 'stop-color': '#8ce0f0', 'stop-opacity': '0.14' },
        { offset: '100%', 'stop-color': '#4cc2e6', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'shootGrad', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#dceafa', 'stop-opacity': '0' },
        { offset: '72%', 'stop-color': '#b8dcf5', 'stop-opacity': '0.62' },
        { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '0.96' }
      ]);
      addLinGrad(defs, idP + 'shootGoldGrad', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#9fc9e8', 'stop-opacity': '0' },
        { offset: '62%', 'stop-color': '#f2ca78', 'stop-opacity': '0.68' },
        { offset: '100%', 'stop-color': '#fffbef', 'stop-opacity': '0.98' }
      ]);
    }
    if (p !== 'bg') {
      addLinGrad(defs, idP + 'floor', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#101720' },
        { offset: '46%', 'stop-color': '#090e14' },
        { offset: '100%', 'stop-color': '#06090e' }
      ]);
      addLinGrad(defs, idP + 'shutterWing', '0', '0', '1', '1', [
        { offset: '0%', 'stop-color': '#0c121a' },
        { offset: '60%', 'stop-color': '#18232f' },
        { offset: '100%', 'stop-color': '#090d14' }
      ]);
      addLinGrad(defs, idP + 'lampCone', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#f0c87d', 'stop-opacity': '0.44' },
        { offset: '100%', 'stop-color': '#d99c4e', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'deskHalo', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#e8b666', 'stop-opacity': '0.28' },
        { offset: '100%', 'stop-color': '#d99c4e', 'stop-opacity': '0' }
      ]);
      addRadGrad(defs, idP + 'lanternHalo', '50%', '50%', '50%', [
        { offset: '0%', 'stop-color': '#ecc072', 'stop-opacity': '0.48' },
        { offset: '55%', 'stop-color': '#d99c4e', 'stop-opacity': '0.16' },
        { offset: '100%', 'stop-color': '#d99c4e', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'scrim', '0', '0', '1', '0', [
        { offset: '0%', 'stop-color': '#060a0f', 'stop-opacity': '0.96' },
        { offset: '56%', 'stop-color': '#060a0f', 'stop-opacity': '0.86' },
        { offset: '82%', 'stop-color': '#060a0f', 'stop-opacity': '0.34' },
        { offset: '100%', 'stop-color': '#060a0f', 'stop-opacity': '0' }
      ]);
      addLinGrad(defs, idP + 'teleTubeGrad', '0', '0', '0', '1', [
        { offset: '0%', 'stop-color': '#f2f6fa' },
        { offset: '42%', 'stop-color': '#bccad6' },
        { offset: '82%', 'stop-color': '#647687' },
        { offset: '100%', 'stop-color': '#2d3a47' }
      ]);
    }

    if (p !== 'fg') {
      // 1. Sky layer (outside observatory dome)
      var sky = svgEl('g', { 'class': 'atmo-layer-sky' }, svg);
      svgEl('rect', { x: '0', y: '-20', width: '1260', height: '390', fill: 'url(#' + idP + 'sky)' }, sky);

      var aurora = svgEl('g', { 'class': 'atmo-aurora-veil' }, sky);
      svgEl('path', {
        'class': 'atmo-aurora-1',
        d: 'M 540 132 C 690 78, 860 156, 1020 82 C 1110 42, 1185 72, 1264 48 L 1264 114 C 1175 132, 1098 102, 1012 142 C 858 214, 686 138, 540 184 Z',
        fill: 'url(#' + idP + 'auroraTeal)'
      }, aurora);
      svgEl('path', {
        'class': 'atmo-aurora-2',
        d: 'M 610 102 C 760 44, 918 118, 1084 52 C 1158 24, 1218 46, 1264 34 L 1264 88 C 1208 98, 1148 76, 1076 106 C 912 172, 756 96, 610 144 Z',
        fill: 'url(#' + idP + 'auroraPlum)'
      }, aurora);
      svgEl('path', {
        'class': 'atmo-aurora-3',
        d: 'M 580 152 C 730 108, 895 168, 1055 112 C 1140 84, 1210 98, 1264 82 L 1264 134 C 1190 148, 1125 128, 1042 158 C 885 212, 720 158, 580 194 Z',
        fill: 'url(#' + idP + 'auroraBlue)'
      }, aurora);

      var nebula = svgEl('g', { 'class': 'atmo-nebula' }, sky);
      svgEl('ellipse', { cx: '820', cy: '146', rx: '220', ry: '95', transform: 'rotate(-24 820 146)', fill: 'url(#' + idP + 'nebPlum)' }, nebula);
      svgEl('ellipse', { cx: '970', cy: '98', rx: '210', ry: '88', transform: 'rotate(-22 970 98)', fill: 'url(#' + idP + 'nebTeal)' }, nebula);
      svgEl('ellipse', { cx: '900', cy: '176', rx: '140', ry: '52', transform: 'rotate(-26 900 176)', fill: 'url(#' + idP + 'nebOchre)' }, nebula);

      var mtns = svgEl('g', { 'class': 'atmo-far-mountains' }, sky);
      svgEl('path', {
        d: 'M 0 224 L 180 200 L 340 218 L 520 192 L 660 212 L 775 184 L 885 204 L 1015 178 L 1135 202 L 1265 186 L 1265 290 L 0 290 Z',
        fill: '#0c131b', opacity: '0.90'
      }, mtns);
      svgEl('path', {
        d: 'M 660 212 L 775 184 L 885 204 L 1015 178 L 1135 202 L 1240 190',
        fill: 'none', stroke: '#6f96b0', 'stroke-width': '1.0', opacity: '0.44'
      }, mtns);
      svgEl('rect', { x: '480', y: '148', width: '784', height: '108', fill: 'url(#' + idP + 'horizonHaze)' }, mtns);
      svgEl('rect', { x: '520', y: '216', width: '740', height: '48', fill: '#1f485c', opacity: '0.06' }, mtns);
      svgEl('path', {
        d: 'M 0 246 L 200 228 L 380 242 L 560 222 L 720 238 L 860 218 L 990 236 L 1120 218 L 1265 234 L 1265 292 L 0 292 Z',
        fill: '#070c12', opacity: '0.96'
      }, mtns);

      var vLightsG = svgEl('g', { 'class': 'atmo-valley-lights' }, sky);
      var vLights = [[816, 250, 1.5], [824, 252, 1.1], [1072, 248, 1.4]];
      for (var vl = 0; vl < vLights.length; vl++) {
        svgEl('circle', { cx: vLights[vl][0], cy: vLights[vl][1], r: (vLights[vl][2] * 3.5).toFixed(1), fill: '#dfa75c', opacity: '0.24' }, vLightsG);
        svgEl('circle', { cx: vLights[vl][0], cy: vLights[vl][1], r: vLights[vl][2], fill: '#f2cb8d', opacity: '0.88' }, vLightsG);
      }

      // 2. Stars, moon, Saturn, constellations & 3 SVG shooting stars
      var starsG = svgEl('g', { 'class': 'atmo-layer-stars' }, svg);
      appendStarField(starsG, 9501, 46);
      appendCrescentMoon(starsG, defs, 768, 86, 14, idP);
      appendMutedSaturn(starsG, 1112, 136, 6.2);
      appendConstellation(starsG, [[890, 128], [932, 108], [976, 124], [964, 158], [920, 162]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], 0.48, 'atmo-const-primary');
      appendConstellation(starsG, [[696, 142], [728, 128], [756, 144]], [[0, 1], [1, 2]], 0.28, 'atmo-const-secondary');
      appendConstellation(starsG, [[1052, 86], [1078, 102], [1106, 90], [1132, 108], [1156, 92]], [[0, 1], [1, 2], [2, 3], [3, 4]], 0.34, 'atmo-const-tertiary');

      var shootG = svgEl('g', { 'class': 'atmo-shooting-star atmo-static-only-shoot' }, starsG);
      var shoot1 = svgEl('g', { 'class': 'atmo-shoot-streak atmo-shoot-1' }, shootG);
      svgEl('line', { x1: '868', y1: '36', x2: '986', y2: '72', stroke: 'url(#' + idP + 'shootGrad)', 'stroke-width': '1.9', 'stroke-linecap': 'round' }, shoot1);
      svgEl('circle', { cx: '986', cy: '72', r: '2.1', fill: '#ffffff' }, shoot1);

      var shoot2 = svgEl('g', { 'class': 'atmo-shoot-streak atmo-shoot-2' }, shootG);
      svgEl('line', { x1: '1044', y1: '24', x2: '1166', y2: '66', stroke: 'url(#' + idP + 'shootGoldGrad)', 'stroke-width': '2.3', 'stroke-linecap': 'round' }, shoot2);
      svgEl('circle', { cx: '1166', cy: '66', r: '2.5', fill: '#fffbef' }, shoot2);

      var shoot3 = svgEl('g', { 'class': 'atmo-shoot-streak atmo-shoot-3' }, shootG);
      svgEl('line', { x1: '702', y1: '68', x2: '802', y2: '100', stroke: 'url(#' + idP + 'shootGrad)', 'stroke-width': '1.5', 'stroke-linecap': 'round' }, shoot3);
      svgEl('circle', { cx: '802', cy: '100', r: '1.7', fill: '#eef7ff' }, shoot3);

      // 3. Distant UFO (behind dome shutter & telescope!)
      appendDistantUfo(svg, 1038, 78, 0.80, -2.0, idP);
    }

    if (p !== 'bg') {
      // 4. Terrace layer (low stone parapet + obsidian deck)
      appendTerraceLayer(svg, 'dark', idP);

      // 5. Soaring arch, retracted steel shutter wing, right pier & terrace lantern
      var dome = appendDomeLayer(svg, 'dark', idP, { part: p === 'fg' ? 'fg' : 'all' });
      drawStormLantern(dome, 1168, 265, 0.84, idP + 'lanternHalo');

      // 6. Console instruments
      var consoleG = svgEl('g', { 'class': 'atmo-layer-console' }, svg);
      appendBronzeArmillarySphere(consoleG, 842, 304, 0.96);
      appendAstronomerDesk(consoleG, 740, 322, 0.98, idP);

      // 7. Hero Equatorial Refractor Telescope
      appendTelescopeLayer(svg, 978, 328, 28, idP);

      // 8. Foreground terrace rail corner
      var fg = svgEl('g', { 'class': 'atmo-layer-foreground' }, svg);
      svgEl('path', { d: 'M 1184 364 C 1200 342, 1228 328, 1264 326', fill: 'none', stroke: '#1b242e', 'stroke-width': '4.5' }, fg);
      svgEl('path', { d: 'M 1184 362 C 1200 340, 1228 326, 1264 324', fill: 'none', stroke: '#a8bccb', 'stroke-width': '1.2', opacity: '0.62' }, fg);

      // 9. Left text-safe scrim (sits cleanly above comet canvas!)
      svgEl('rect', {
        'class': 'atmo-layer-scrim atmo-desktop-scrim',
        x: '0', y: '-20', width: '675', height: '390',
        fill: 'url(#' + idP + 'scrim)'
      }, svg);
    }

    return svg;
  }

  function createDarkHeroSvg(opts) {
    return buildDarkHeroSvg(opts, 'all');
  }

  function createDarkHeroLayers(opts) {
    var o = opts || {};
    var base = o.idPrefix || 'atmoDk_';
    return {
      bgSvg: buildDarkHeroSvg({ id: o.bgId || 'atmoHeroSvgDarkBg', idPrefix: base + 'bg_', viewBox: o.viewBox }, 'bg'),
      fgSvg: buildDarkHeroSvg({ id: o.fgId || 'atmoHeroSvgDarkFg', idPrefix: base + 'fg_', viewBox: o.viewBox }, 'fg')
    };
  }

  /* ----------------------------------------------------------------------
     RESPONSIVE VIEWBOX SYNC & LAYERED HERO MOUNT
     ---------------------------------------------------------------------- */
  function getHeroViewBox(mode, viewportWidth) {
    var w = typeof viewportWidth === 'number' ? viewportWidth : (global.innerWidth || 1440);
    var map = mode === 'dark' ? VIEWBOXES.dark : VIEWBOXES.light;
    if (w <= 640) return map.mobile;
    if (w <= 1024) return map.tablet;
    return map.desktop;
  }

  function syncSvgList(nodes, active, vb) {
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el) continue;
      if (el.getAttribute('data-scene-active') !== active) el.setAttribute('data-scene-active', active);
      if (el.getAttribute('viewBox') !== vb) el.setAttribute('viewBox', vb);
    }
  }

  function syncHeroViewBox(opts) {
    var o = opts || {};
    var isDark = typeof o.isDark === 'boolean'
      ? o.isDark
      : (document.documentElement.getAttribute('data-theme') === 'dark');
    var width = typeof o.viewportWidth === 'number' ? o.viewportWidth : (global.innerWidth || 1440);

    var lightNodes = document.querySelectorAll('.atmo-hero-light');
    var darkNodes = document.querySelectorAll('.atmo-hero-dark');
    syncSvgList(lightNodes.length ? lightNodes : (o.lightSvg ? [o.lightSvg] : []), isDark ? 'false' : 'true', getHeroViewBox('light', width));
    syncSvgList(darkNodes.length ? darkNodes : (o.darkSvg ? [o.darkSvg] : []), isDark ? 'true' : 'false', getHeroViewBox('dark', width));
  }

  function mountPreviewHero(container, opts) {
    if (!container) return null;
    var o = opts || {};
    var lightBgId = o.lightBgId || 'atmoHeroSvgLightBg';
    var lightFgId = o.lightFgId || 'atmoHeroSvgLightFg';
    var darkBgId = o.darkBgId || 'atmoHeroSvgDarkBg';
    var darkFgId = o.darkFgId || 'atmoHeroSvgDarkFg';

    var lightBg = document.getElementById(lightBgId);
    var lightFg = document.getElementById(lightFgId);
    var darkBg = document.getElementById(darkBgId);
    var darkFg = document.getElementById(darkFgId);
    var copyEl = container.querySelector('.atmo-hero-copy');

    if (!lightBg || !lightFg) {
      var lt = createLightHeroLayers({ bgId: lightBgId, fgId: lightFgId, idPrefix: o.lightIdPrefix || 'atmoLt_' });
      lightBg = lt.bgSvg;
      lightFg = lt.fgSvg;
    }
    if (!darkBg || !darkFg) {
      var dk = createDarkHeroLayers({ bgId: darkBgId, fgId: darkFgId, idPrefix: o.darkIdPrefix || 'atmoDk_' });
      darkBg = dk.bgSvg;
      darkFg = dk.fgSvg;
    }

    // Order: lightBg, darkBg (z:1) -> [#atmoHeroCanvas z:2 inserted here] -> lightFg, darkFg (z:3) -> copy (z:4)
    if (lightBg.parentNode !== container) container.insertBefore(lightBg, copyEl || container.firstChild);
    if (darkBg.parentNode !== container) container.insertBefore(darkBg, copyEl || lightBg.nextSibling);
    if (lightFg.parentNode !== container) container.insertBefore(lightFg, copyEl || null);
    if (darkFg.parentNode !== container) container.insertBefore(darkFg, copyEl || null);

    syncHeroViewBox({
      lightSvg: lightBg,
      darkSvg: darkBg,
      isDark: Boolean(o.isDark),
      viewportWidth: o.viewportWidth
    });

    return { lightSvg: lightBg, darkSvg: darkBg, lightBgSvg: lightBg, lightFgSvg: lightFg, darkBgSvg: darkBg, darkFgSvg: darkFg };
  }

  var api = {
    SVG_NS: SVG_NS,
    ARCH: { P0: ARCH_P0, P1: ARCH_P1, P2: ARCH_P2, P3: ARCH_P3, archPt: archPt },
    VIEWBOXES: VIEWBOXES,
    svgEl: svgEl,
    createLightHeroSvg: createLightHeroSvg,
    createDarkHeroSvg: createDarkHeroSvg,
    createLightHeroLayers: createLightHeroLayers,
    createDarkHeroLayers: createDarkHeroLayers,
    getHeroViewBox: getHeroViewBox,
    syncHeroViewBox: syncHeroViewBox,
    mountPreviewHero: mountPreviewHero
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.scenes', api);
  } else {
    global.Zincate = global.Zincate || {};
    global.Zincate.Effects = global.Zincate.Effects || {};
    global.Zincate.Effects.atmosphere = global.Zincate.Effects.atmosphere || {};
    global.Zincate.Effects.atmosphere.scenes = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);

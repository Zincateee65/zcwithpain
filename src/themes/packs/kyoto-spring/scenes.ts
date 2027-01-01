/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Unified Scene Exports: 100% Pure Handcrafted Vector SVG (Zero Raster Images)
   Round 2 Creative Chrome & Architectural Diorama:
   - Re-exports createKyotoLightHeroSvg & createKyotoDarkHeroSvg
   - Gallery 16:10 Preview Builder (uses the exact Hero SVG builders)
   - Brand Logo Ornament (#kyotoLogoOrnament)
   - Architectural Topbar Decor (Sakura canopy + Fūrin/Crane | Gold cord + Chochin)
   - Subject Card Sculpted Eaves Rim (26px, unique pattern IDs per card)
   - Subject Card 6 Dual-Mode Hanging Charms (44x68px, rich gradients)
   - Subject Card 6 Hanko Seal Watermarks (.kyoto-card-hanko)
   - 3-Piece Non-Distorting Elevated Footer Panorama Diorama (96px tall)
   - Zero `innerHTML`, zero SVG <filter>, zero emojis anywhere.
   ========================================================================== */

import { getKyotoHeroViewBox } from './config';
import { kyotoSprites } from './sprites';
import {
  addLinearGrad,
  addRadialGrad,
  appendSakuraBlossom,
  appendTaperedBranch,
  appendWatercolorBush,
  el
} from './svg-helpers';
import { createKyotoLightHeroLayers, createKyotoLightHeroSvg } from './kyoto-hero-light';
import { createKyotoDarkHeroLayers, createKyotoDarkHeroSvg } from './kyoto-hero-dark';

export {
  createKyotoLightHeroSvg,
  createKyotoDarkHeroSvg,
  createKyotoLightHeroLayers,
  createKyotoDarkHeroLayers
};

/**
 * Syncs responsive viewBox, preserveAspectRatio & active visibility across
 * all split Hero SVG layers (bg, mid, fg) so Canvas overlays stay aligned.
 */
export function syncKyotoHeroViewBox(opts?: { isDark?: boolean; viewportWidth?: number }): void {
  const isDark = typeof opts?.isDark === 'boolean'
    ? opts.isDark
    : (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark');
  const vb = getKyotoHeroViewBox(opts?.viewportWidth);

  const syncList = (selector: string, active: string) => {
    document.querySelectorAll(selector).forEach((node) => {
      if (node.getAttribute('data-scene-active') !== active) {
        node.setAttribute('data-scene-active', active);
      }
      if (node.getAttribute('viewBox') !== vb.str) {
        node.setAttribute('viewBox', vb.str);
      }
      if (node.getAttribute('preserveAspectRatio') !== vb.par) {
        node.setAttribute('preserveAspectRatio', vb.par);
      }
    });
  };
  syncList('.kyoto-hero-svg-light', isDark ? 'false' : 'true');
  syncList('.kyoto-hero-svg-dark', isDark ? 'true' : 'false');
}

let cachedGrainUrl = '';
function buildWashiGrainDataUrl(): string {
  if (cachedGrainUrl) return cachedGrainUrl;
  try {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const cx = c.getContext('2d');
    if (!cx) return '';
    const img = cx.createImageData(128, 128);
    const d = img.data;
    let seed = 202705;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = 132 + ((seed >>> 24) & 31);
      d[i] = v + 2;
      d[i + 1] = v;
      d[i + 2] = v - 3;
      d[i + 3] = 10;
    }
    cx.putImageData(img, 0, 0);
    cachedGrainUrl = c.toDataURL('image/png');
    return cachedGrainUrl;
  } catch {
    return '';
  }
}

function buildLightBackdropHorizonSvg(): SVGSVGElement {
  const svg = el('svg', {
    class: 'kyoto-bg-horizon kyoto-bg-horizon-light',
    viewBox: '0 0 1440 210',
    preserveAspectRatio: 'xMidYMax slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addLinearGrad(defs, 'kyBgLtFar', '0%', '0%', '0%', '100%', [
    ['0%', '#c4d8d2', 0.42],
    ['100%', '#e8f0eb', 0.14]
  ]);
  addLinearGrad(defs, 'kyBgLtMid', '0%', '0%', '0%', '100%', [
    ['0%', '#a8c2b9', 0.36],
    ['100%', '#d5e4de', 0.18]
  ]);
  addLinearGrad(defs, 'kyBgLtBlush', '0%', '0%', '0%', '100%', [
    ['0%', '#f4cdd9', 0.34],
    ['100%', '#f9e8ee', 0]
  ]);
  svg.appendChild(defs);

  // Distant rolling misty hills
  svg.appendChild(el('path', {
    d: 'M0 118 C210 82 390 108 620 74 C860 44 1110 92 1320 68 C1385 60 1418 68 1440 78 L1440 210 L0 210 Z',
    fill: 'url(#kyBgLtFar)'
  }));
  // Subtle distant 5-tier pagoda silhouette tucked on far right hillside
  const px = 1288;
  svg.appendChild(el('rect', { x: px - 2, y: 36, width: 4, height: 14, fill: '#96aaa8', opacity: 0.45 }));
  [48, 56, 65, 75, 86].forEach((py, idx) => {
    const hw = 10 + idx * 3;
    svg.appendChild(el('path', {
      d: `M${px - hw} ${py + 4} Q${px} ${py - 2} ${px + hw} ${py + 4} L${px + hw - 2} ${py + 8} L${px - hw + 2} ${py + 8} Z`,
      fill: '#8fa3a1',
      opacity: 0.36
    }));
  });
  // Soft sakura mist band along midground valley
  svg.appendChild(el('path', {
    d: 'M0 138 Q160 112 310 132 Q500 104 710 136 Q980 114 1210 134 Q1340 122 1440 132 L1440 210 L0 210 Z',
    fill: 'url(#kyBgLtBlush)'
  }));
  // Mid foreground muted sage-jade ridge
  svg.appendChild(el('path', {
    d: 'M0 156 C180 126 420 148 690 118 C940 94 1180 136 1440 112 L1440 210 L0 210 Z',
    fill: 'url(#kyBgLtMid)'
  }));
  return svg;
}

function buildDarkBackdropHorizonSvg(): SVGSVGElement {
  const svg = el('svg', {
    class: 'kyoto-bg-horizon kyoto-bg-horizon-dark',
    viewBox: '0 0 1440 210',
    preserveAspectRatio: 'xMidYMax slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  svg.appendChild(el('path', {
    d: 'M0 126 Q180 94 370 116 Q590 78 820 110 Q1060 72 1260 102 Q1360 90 1440 106 L1440 210 L0 210 Z',
    fill: '#131d36',
    opacity: 0.72
  }));
  svg.appendChild(el('path', {
    d: 'M0 126 Q180 94 370 116 Q590 78 820 110 Q1060 72 1260 102 Q1360 90 1440 106',
    fill: 'none',
    stroke: '#6480b8',
    'stroke-width': 1.0,
    opacity: 0.24
  }));
  // Soft warm amber reflection band far at bottom edge
  svg.appendChild(el('path', {
    d: 'M0 154 Q260 132 540 150 Q860 126 1160 148 Q1310 136 1440 144 L1440 210 L0 210 Z',
    fill: '#0b1222',
    opacity: 0.88
  }));
  return svg;
}

function buildLightCornerBlossom(side: 'left' | 'right'): SVGSVGElement {
  const svg = el('svg', {
    class: `kyoto-bg-corner is-${side} kyoto-decor-light`,
    viewBox: '0 0 180 120',
    preserveAspectRatio: side === 'left' ? 'xMinYMin meet' : 'xMaxYMin meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const g = el('g', side === 'right' ? { transform: 'translate(180 0) scale(-1 1)' } : undefined);
  appendTaperedBranch(g, 'M-6 20 C36 28 74 44 128 32 C142 28 154 24 162 18 L162 16 C150 21 138 25 126 27 C72 38 36 20 -6 10 Z', '#7d5b4f', { stroke: '#604238', strokeWidth: 0.4, strokeOpacity: 0.28 });
  [
    [22, 24, 9.5], [52, 34, 8.2], [86, 36, 7.2], [118, 28, 6.2], [44, 16, 6.0], [148, 20, 5.2]
  ].forEach(([x, y, r], i) => {
    appendSakuraBlossom(g, x, y, r, {
      fill: i % 2 === 0 ? '#ffe5ee' : '#f7c2d3',
      innerFill: '#e084a2',
      stroke: '#aa667a',
      strokeWidth: 0.35,
      strokeOpacity: 0.26,
      rotation: i * 31,
      opacity: 0.56
    });
  });
  svg.appendChild(g);
  return svg;
}

let cardUidCounter = 0;

/* --------------------------------------------------------------------------
   1. GALLERY 16:10 PREVIEW SVG (Uses the real handcrafted Hero SVG builders)
   -------------------------------------------------------------------------- */
export function createKyotoPreviewSvg(isDark: boolean, opts?: { idPrefix?: string }): SVGSVGElement {
  const prefix = opts?.idPrefix || (isDark ? 'kyPrevDk_' : 'kyPrevLt_');
  const svg = isDark
    ? createKyotoDarkHeroSvg({ idPrefix: prefix })
    : createKyotoLightHeroSvg({ idPrefix: prefix });

  svg.setAttribute('class', 'tg-scene-svg');
  svg.setAttribute('viewBox', isDark ? '678 0 672 420' : '692 0 672 420');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  return svg;
}

/* --------------------------------------------------------------------------
   2. FULL-PAGE AMBIENT BACKDROP (#kyotoPageBackdrop, z-index: 0)
   True Washi mulberry fiber texture + layered watercolor washes + shafts + horizon SVGs.
   -------------------------------------------------------------------------- */
export function createPageBackdrop(): HTMLDivElement {
  const backdrop = document.createElement('div');
  backdrop.id = 'kyotoPageBackdrop';
  backdrop.className = 'kyoto-page-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('data-kyoto-static', 'false');
  backdrop.setAttribute('data-kyoto-quiet', 'false');

  const ltWashi = kyotoSprites.getWashiTextureDataUrl(false);
  const dkWashi = kyotoSprites.getWashiTextureDataUrl(true);
  if (ltWashi) backdrop.style.setProperty('--kyoto-washi-light-url', `url("${ltWashi}")`);
  if (dkWashi) backdrop.style.setProperty('--kyoto-washi-dark-url', `url("${dkWashi}")`);
  const grainUrl = buildWashiGrainDataUrl();
  if (grainUrl) backdrop.style.setProperty('--kyoto-grain-url', `url("${grainUrl}")`);

  // Light Layer — Kozo Washi & Spring Mineral (Directional L2 Composition)
  const ltWrap = document.createElement('div');
  ltWrap.className = 'kyoto-bg-layer kyoto-bg-light';
  [
    'kyoto-bg-atmosphere',
    'kyoto-bg-directional',
    'kyoto-bg-shaft kyoto-bg-shaft-1',
    'kyoto-bg-shaft kyoto-bg-shaft-2',
    'kyoto-backdrop-mist',
    'kyoto-bg-vignette kyoto-bg-vignette-light',
    'kyoto-bg-grain'
  ].forEach((cls) => {
    const d = document.createElement('div');
    d.className = cls;
    ltWrap.appendChild(d);
  });
  ltWrap.appendChild(buildLightCornerBlossom('left'));
  ltWrap.appendChild(buildLightCornerBlossom('right'));
  ltWrap.appendChild(buildLightBackdropHorizonSvg());

  // Dark Layer — Indigo Lacquer & Moonlit Ink (Directional D2 Composition)
  const dkWrap = document.createElement('div');
  dkWrap.className = 'kyoto-bg-layer kyoto-bg-dark';
  [
    'kyoto-bg-atmosphere',
    'kyoto-bg-directional',
    'kyoto-backdrop-mist',
    'kyoto-bg-vignette kyoto-bg-vignette-dark',
    'kyoto-bg-grain'
  ].forEach((cls) => {
    const d = document.createElement('div');
    d.className = cls;
    dkWrap.appendChild(d);
  });
  dkWrap.appendChild(buildDarkBackdropHorizonSvg());

  backdrop.appendChild(ltWrap);
  backdrop.appendChild(dkWrap);
  return backdrop;
}

/* --------------------------------------------------------------------------
   3. BRAND LOGO ORNAMENT (#kyotoLogoOrnament, 30x26)
   Modeled on `.atmo-logo-ornament` — sakura + matcha (Light) / crescent + chochin (Dark)
   -------------------------------------------------------------------------- */
export function createLogoOrnament(): HTMLSpanElement {
  const wrap = document.createElement('span');
  wrap.id = 'kyotoLogoOrnament';
  wrap.className = 'kyoto-logo-ornament';
  wrap.setAttribute('aria-hidden', 'true');

  // Light: sakura blossom + twin matcha leaves + golden dewdrop
  const lt = el('svg', {
    class: 'kyoto-decor-light kyoto-logo-svg',
    viewBox: '0 0 32 28',
    width: 30,
    height: 26,
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const ltDefs = el('defs');
  addLinearGrad(ltDefs, 'kyLogoLeafL', '0%', '0%', '100%', '100%', [['0%', '#4d8d70'], ['100%', '#235140']]);
  addLinearGrad(ltDefs, 'kyLogoLeafR', '0%', '0%', '100%', '100%', [['0%', '#7eb38e'], ['100%', '#2d6a4f']]);
  addRadialGrad(ltDefs, 'kyLogoDew', '36%', '32%', '65%', [['0%', '#fffdf2'], ['62%', '#f5d278'], ['100%', '#c98a2e']]);
  lt.appendChild(ltDefs);

  lt.appendChild(el('path', { d: 'M14 21 C9 15 4 13 2 15 C4 19 8 22 14 21 Z', fill: 'url(#kyLogoLeafL)', stroke: '#1e4236', 'stroke-width': 0.5 }));
  lt.appendChild(el('path', { d: 'M17 20 C22 14 27 12 30 14 C28 18 23 21 17 20 Z', fill: 'url(#kyLogoLeafR)', stroke: '#1e4236', 'stroke-width': 0.5 }));
  appendSakuraBlossom(lt, 15.5, 11.5, 7.6, {
    fill: '#ffe4ee',
    innerFill: '#e67d9c',
    stroke: '#a84c68',
    strokeWidth: 0.52,
    strokeOpacity: 0.72,
    stamenGlow: true,
    rotation: 12
  });
  lt.appendChild(el('circle', { cx: 23.5, cy: 19.5, r: 2.3, fill: 'url(#kyLogoDew)' }));
  wrap.appendChild(lt);

  // Dark: golden crescent moon + mini glowing Chochin lantern
  const dk = el('svg', {
    class: 'kyoto-decor-dark kyoto-logo-svg',
    viewBox: '0 0 32 28',
    width: 30,
    height: 26,
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const dkDefs = el('defs');
  addRadialGrad(dkDefs, 'kyLogoGlow', '50%', '50%', '50%', [['0%', '#ffe49c', 0.78], ['52%', '#e68c44', 0.25], ['100%', '#e68c44', 0]]);
  dk.appendChild(dkDefs);

  dk.appendChild(el('circle', { cx: 19, cy: 15, r: 11, fill: 'url(#kyLogoGlow)' }));
  dk.appendChild(el('path', { d: 'M12 4 A8.5 8.5 0 1 0 17 19.5 A6.6 6.6 0 1 1 12 4 Z', fill: '#fff3c8', stroke: '#e8b45a', 'stroke-width': 0.6 }));
  dk.appendChild(el('line', { x1: 23, y1: 5, x2: 23, y2: 10, stroke: '#e8b45a', 'stroke-width': 0.9 }));
  dk.appendChild(el('rect', { x: 20, y: 9.5, width: 6, height: 1.8, rx: 0.6, fill: '#2c1e1e' }));
  dk.appendChild(el('ellipse', { cx: 23, cy: 16, rx: 4.5, ry: 5.8, fill: '#e68542', stroke: '#f6cb78', 'stroke-width': 0.65 }));
  dk.appendChild(el('ellipse', { cx: 23, cy: 15.6, rx: 2.2, ry: 3.6, fill: '#fff2c2', opacity: 0.85 }));
  dk.appendChild(el('rect', { x: 20.4, y: 21.2, width: 5.2, height: 1.6, rx: 0.5, fill: '#2c1e1e' }));
  wrap.appendChild(dk);

  return wrap;
}

/* --------------------------------------------------------------------------
   4. ARCHITECTURAL KUMIKO TOPBAR TRACERY (Kyoto Design System 2.0)
   Sleek, restrained inside-topbar hairlines & geometric Kumiko corner joinery
   that never hang down over the Hero panorama or crowd navigation controls.
   -------------------------------------------------------------------------- */
function buildMinimalKumikoCorner(side: 'left' | 'right', isDark: boolean): SVGSVGElement {
  const svg = el('svg', {
    class: `kyoto-topbar-corner is-${side} ${isDark ? 'is-dark' : 'is-light'}`,
    viewBox: '0 0 84 44',
    preserveAspectRatio: side === 'left' ? 'xMinYMin meet' : 'xMaxYMin meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const strokeMain = isDark ? '#C7A56C' : '#B98A46';
  const strokeAccent = isDark ? '#9EA8BF' : '#B96C56';
  const g = el('g', side === 'right' ? { transform: 'translate(84 0) scale(-1 1)' } : undefined);

  // Subtle stepped Kumiko framing lines tucked cleanly into upper corners
  g.appendChild(el('path', {
    d: 'M0 0 L72 0 L72 3 L10 3 L10 32 L0 32 Z',
    fill: strokeMain,
    opacity: isDark ? 0.08 : 0.07
  }));
  g.appendChild(el('path', {
    d: 'M4 0 L4 36 M0 10 L64 10 M4 22 L28 3 M18 0 L4 16',
    fill: 'none',
    stroke: strokeMain,
    'stroke-width': 0.85,
    opacity: isDark ? 0.42 : 0.38
  }));
  // Tiny geometric accent diamond node
  g.appendChild(el('path', {
    d: 'M10 7.2 L12.8 10 L10 12.8 L7.2 10 Z',
    fill: strokeAccent,
    opacity: isDark ? 0.68 : 0.62
  }));

  svg.appendChild(g);
  return svg;
}

export function createTopbarDecor(): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.id = 'kyotoTopbarDecor';
  wrap.className = 'kyoto-topbar-decor';
  wrap.setAttribute('aria-hidden', 'true');

  const lineTop = document.createElement('div');
  lineTop.className = 'kyoto-topbar-line-top';
  const lineBot = document.createElement('div');
  lineBot.className = 'kyoto-topbar-line-bot';
  wrap.appendChild(lineTop);
  wrap.appendChild(lineBot);

  const lightLayer = document.createElement('div');
  lightLayer.className = 'kyoto-topbar-layer kyoto-decor-light';
  lightLayer.appendChild(buildMinimalKumikoCorner('left', false));
  lightLayer.appendChild(buildMinimalKumikoCorner('right', false));

  const darkLayer = document.createElement('div');
  darkLayer.className = 'kyoto-topbar-layer kyoto-decor-dark';
  darkLayer.appendChild(buildMinimalKumikoCorner('left', true));
  darkLayer.appendChild(buildMinimalKumikoCorner('right', true));

  wrap.appendChild(lightLayer);
  wrap.appendChild(darkLayer);
  return wrap;
}

/* --------------------------------------------------------------------------
   5. SUBJECT CARD NON-DISTORTING CROWN RIM (24px tall, patternUnits="userSpaceOnUse")
   Parity with Xmas `.xmas-card-snow` & Atmo `.atmo-card-rim` — zero distortion!
   Light: Layered Kozo Washi cornice + embossed Seigaiha + cherry sprig + buds
   Dark:  Midnight Indigo Lacquer cornice + woven Asanoha + Kintsugi gold seam
          + moonlight-silver rivets + warm lantern-gold keystone crest
   -------------------------------------------------------------------------- */
function buildCardRimSvg(): SVGSVGElement {
  const uid = `kyRimPat_${++cardUidCounter}_`;
  const svg = el('svg', {
    class: 'kyoto-card-rim-svg',
    width: '100%',
    height: 24,
    'aria-hidden': 'true',
    focusable: 'false'
  });

  const defs = el('defs');

  // Light cornice gradient: translucent ivory-cream Kozo Washi flush at y=0
  addLinearGrad(defs, `${uid}ltGrad`, '0%', '0%', '0%', '100%', [
    ['0%', '#FCF8F1'],
    ['62%', '#F4EADD'],
    ['100%', '#E9DAC6']
  ]);
  // Dark cornice gradient: midnight indigo lacquer flush at y=0
  addLinearGrad(defs, `${uid}dkGrad`, '0%', '0%', '0%', '100%', [
    ['0%', '#1E2D4E'],
    ['65%', '#15213B'],
    ['100%', '#0F182D']
  ]);

  // --- LIGHT PATTERN (220x24 non-distorting tile) ---
  const ltPat = el('pattern', {
    id: `${uid}lt`,
    width: 220,
    height: 24,
    patternUnits: 'userSpaceOnUse'
  });
  // Full-coverage scalloped Kozo Washi cornice band flush to y=0
  ltPat.appendChild(el('path', {
    d: 'M0 0 L220 0 L220 14 C198 18 180 20 156 15.5 C132 11.5 110 20.5 84 16 C58 11.5 34 20 14 15.5 C6 14 2 14.2 0 14 Z',
    fill: `url(#${uid}ltGrad)`
  }));
  // Subtle embossed Seigaiha silk arcs nestled inside the cornice
  [22, 66, 110, 154, 198].forEach((cx) => {
    [10, 6.5].forEach((r, ri) => {
      ltPat.appendChild(el('path', {
        d: `M${cx - r} 14.5 A${r} ${r} 0 0 1 ${cx + r} 14.5`,
        fill: 'none',
        stroke: ri === 0 ? 'rgba(185, 138, 70, 0.24)' : 'rgba(185, 78, 62, 0.16)',
        'stroke-width': 0.72
      }));
    });
  });
  // Delicate antique-gold scalloped bottom hairline
  ltPat.appendChild(el('path', {
    d: 'M0 14 C2 14.2 6 14 14 15.5 C34 20 58 11.5 84 16 C110 20.5 132 11.5 156 15.5 C180 20 198 18 220 14',
    fill: 'none',
    stroke: '#AC7C38',
    'stroke-width': 1.08,
    opacity: 0.78
  }));
  // Top vermilion mineral hairline inlay
  ltPat.appendChild(el('line', {
    x1: 0, y1: 1.2, x2: 220, y2: 1.2,
    stroke: '#B94E3E', 'stroke-width': 1.8, opacity: 0.56
  }));
  // Trailing watercolor cherry sprig + sage leaves + pink sakura blossom & buds
  ltPat.appendChild(el('path', {
    d: 'M0 8.5 C26 11.5 54 6 88 10.5 C124 14.5 156 7 192 10.5 C206 11.8 214 10 220 8.5',
    fill: 'none',
    stroke: '#6B4B3F',
    'stroke-width': 1.25,
    'stroke-linecap': 'round',
    opacity: 0.72
  }));
  [[40, 8.2, -26], [108, 11.5, 22], [176, 8.6, -24]].forEach(([lx, ly, rot]) => {
    ltPat.appendChild(el('ellipse', {
      cx: lx, cy: ly, rx: 4.8, ry: 2.0,
      transform: `rotate(${rot} ${lx} ${ly})`,
      fill: '#7F9E8B', opacity: 0.72
    }));
  });
  appendSakuraBlossom(ltPat, 22, 10.2, 4.4, {
    fill: '#FFECF2', innerFill: '#DF7F9E', stroke: '#9F5268', strokeWidth: 0.34, strokeOpacity: 0.44, rotation: 16
  });
  appendSakuraBlossom(ltPat, 146, 10.5, 3.8, {
    fill: '#FFD8E5', innerFill: '#D96F90', stroke: '#9F5268', strokeWidth: 0.3, strokeOpacity: 0.42, rotation: 40
  });
  [[74, 11.5], [198, 10.8]].forEach(([bx, by]) => {
    ltPat.appendChild(el('ellipse', { cx: bx, cy: by, rx: 2.0, ry: 1.3, transform: `rotate(-18 ${bx} ${by})`, fill: '#E89AB4', opacity: 0.88 }));
  });
  defs.appendChild(ltPat);

  // --- DARK PATTERN (220x24 non-distorting tile) ---
  const dkPat = el('pattern', {
    id: `${uid}dk`,
    width: 220,
    height: 24,
    patternUnits: 'userSpaceOnUse'
  });
  // Sculpted indigo lacquer cornice flush to y=0
  dkPat.appendChild(el('path', {
    d: 'M0 0 L220 0 L220 14.5 C200 18 182 18.5 162 15 C142 19 126 21.5 110 21.5 C94 21.5 78 19 58 15 C38 18.5 20 18 0 14.5 Z',
    fill: `url(#${uid}dkGrad)`
  }));
  // Subtle woven Asanoha geometric diamond lattice
  for (let ax = 0; ax < 220; ax += 22) {
    dkPat.appendChild(el('path', {
      d: `M${ax} 12 L${ax + 11} 3 L${ax + 22} 12 L${ax + 11} 17 Z M${ax + 11} 3 L${ax + 11} 17`,
      fill: 'none',
      stroke: 'rgba(199, 165, 108, 0.14)',
      'stroke-width': 0.55
    }));
  }
  // Top antique-gold lacquer edge rail
  dkPat.appendChild(el('line', {
    x1: 0, y1: 1.2, x2: 220, y2: 1.2,
    stroke: '#C7A56C', 'stroke-width': 1.7, opacity: 0.64
  }));
  // Kintsugi antique-gold scalloped bottom seam
  dkPat.appendChild(el('path', {
    d: 'M0 14.5 C20 18 38 18.5 58 15 C78 19 94 21.5 110 21.5 C126 21.5 142 19 162 15 C182 18.5 200 18 220 14.5',
    fill: 'none',
    stroke: '#C7A56C',
    'stroke-width': 1.05,
    opacity: 0.68
  }));
  // Inner moonlight-silver orbital filigree line
  dkPat.appendChild(el('path', {
    d: 'M4 10.8 C22 13.5 38 13.5 58 10.8 C78 14.2 94 16.4 110 16.4 C126 16.4 142 14.2 162 10.8 C182 13.5 198 13.5 216 10.8',
    fill: 'none',
    stroke: '#9EA8BF',
    'stroke-width': 0.62,
    opacity: 0.44
  }));
  // Starlight rivets along lacquer rim
  [18, 38, 58, 82, 138, 162, 182, 202].forEach((rx) => {
    const major = rx === 58 || rx === 162;
    dkPat.appendChild(el('circle', {
      cx: rx, cy: major ? 10.8 : 9.4, r: major ? 1.45 : 0.9,
      fill: major ? '#F2ECE2' : '#9EA8BF', opacity: major ? 0.88 : 0.56
    }));
  });
  // Center miniature glowing lantern-gold diamond keystone crest
  dkPat.appendChild(el('path', {
    d: 'M110 7.2 L114.6 12.2 L110 17.2 L105.4 12.2 Z',
    fill: '#D89B57', stroke: '#FFF0C6', 'stroke-width': 0.5
  }));
  dkPat.appendChild(el('circle', { cx: 110, cy: 12.2, r: 1.35, fill: '#FFF6D8' }));
  defs.appendChild(dkPat);

  svg.appendChild(defs);
  svg.appendChild(el('rect', { class: 'kyoto-decor-light', x: 0, y: 0, width: '100%', height: 24, fill: `url(#${uid}lt)` }));
  svg.appendChild(el('rect', { class: 'kyoto-decor-dark', x: 0, y: 0, width: '100%', height: 24, fill: `url(#${uid}dk)` }));
  return svg;
}

export function createSubjectCardRim(): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.className = 'kyoto-card-rim';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.appendChild(buildCardRimSvg());
  return wrap;
}

const ORNAMENT_VARIANT_BY_CODE: Record<string, number> = {
  COMM004: 0, // Ema / Midnight Gold Ema
  COMM005: 1, // Glass Fūrin / Glowing Chōchin
  POLI202: 2, // Red Daruma / Pink-Gold Lotus Lantern
  POLI204: 3, // Mt. Fuji Sensu Fan / Indigo Silk Omamori
  MATH352A: 4, // Golden Origami Crane / Kumiko Andon Lantern
  MATH211A: 5  // Silk Omamori / Crescent Moon + Sakura Drop
};

/* --------------------------------------------------------------------------
   6. SUBJECT CARD 6 FULL-COLOR DUAL-MODE HANGING CHARMS (42x64px)
   Light: 0 Ema | 1 Fūrin | 2 Daruma | 3 Fuji Sensu Fan | 4 Gold Crane | 5 Silk Omamori
   Dark:  0 Midnight Ema | 1 Chochin | 2 Lotus Lantern | 3 Indigo Omamori | 4 Andon | 5 Crescent+Sakura
   -------------------------------------------------------------------------- */
export function createSubjectCardOrnament(indexOrCode: number | string): HTMLSpanElement {
  const uid = ++cardUidCounter;
  const wrap = document.createElement('span');
  wrap.className = 'kyoto-card-ornament';
  wrap.setAttribute('aria-hidden', 'true');

  const svg = el('svg', {
    viewBox: '0 0 48 74',
    width: 42,
    height: 64,
    'aria-hidden': 'true',
    focusable: 'false'
  });

  const defs = el('defs');
  const p = `kyCh_${uid}_`;
  addLinearGrad(defs, `${p}wood`, '0%', '0%', '100%', '100%', [['0%', '#fae8cb'], ['100%', '#e0c092']]);
  addLinearGrad(defs, `${p}gold`, '0%', '0%', '100%', '100%', [['0%', '#fff2ba'], ['55%', '#e6b856'], ['100%', '#bc862e']]);
  addLinearGrad(defs, `${p}red`, '0%', '0%', '100%', '100%', [['0%', '#e25b4b'], ['58%', '#c1332c'], ['100%', '#8b1f1c']]);
  addLinearGrad(defs, `${p}indigo`, '0%', '0%', '100%', '100%', [['0%', '#28385c'], ['100%', '#151f38']]);
  addRadialGrad(defs, `${p}glass`, '34%', '28%', '68%', [['0%', '#ffffff', 0.94], ['55%', '#d7eef6', 0.58], ['100%', '#9bc0d4', 0.68]]);
  addRadialGrad(defs, `${p}halo`, '50%', '50%', '50%', [['0%', '#ffe8a8', 0.68], ['48%', '#e68c44', 0.22], ['100%', '#e68c44', 0]]);
  svg.appendChild(defs);

  const variant = typeof indexOrCode === 'string'
    ? (ORNAMENT_VARIANT_BY_CODE[indexOrCode.trim().toUpperCase()] ?? 0)
    : (((indexOrCode % 6) + 6) % 6);

  // Common braided silk hanging cord + gold bead knot
  svg.appendChild(el('line', { x1: 24, y1: 0, x2: 24, y2: 15, stroke: 'var(--kyoto-vermilion)', 'stroke-width': 1.35, opacity: 0.9 }));
  svg.appendChild(el('circle', { cx: 24, cy: 11.5, r: 2.2, fill: `url(#${p}gold)`, stroke: 'var(--kyoto-branch)', 'stroke-width': 0.55 }));

  // ---- LIGHT MODE CHARM ----
  const lt = el('g', { class: 'kyoto-decor-light' });
  if (variant === 0) {
    // Ema votive wooden plaque with mini Torii & sakura stamp
    lt.appendChild(el('path', { d: 'M8 24 L24 15 L40 24 L38.5 47 L9.5 47 Z', fill: `url(#${p}wood)`, stroke: '#a9804e', 'stroke-width': 1.15, 'stroke-linejoin': 'round' }));
    lt.appendChild(el('circle', { cx: 24, cy: 20, r: 1.5, fill: '#b8332c' }));
    // Mini Torii stamp
    lt.appendChild(el('rect', { x: 18, y: 29, width: 2.2, height: 11, fill: '#c43131' }));
    lt.appendChild(el('rect', { x: 27.8, y: 29, width: 2.2, height: 11, fill: '#c43131' }));
    lt.appendChild(el('path', { d: 'M14 27 Q24 29.5 34 27 L33 29.5 Q24 31.5 15 29.5 Z', fill: '#c43131' }));
    appendSakuraBlossom(lt, 33, 39, 3.6, { fill: '#ffe6ee', innerFill: '#e67d9c', stroke: '#9f5268', strokeWidth: 0.35, strokeOpacity: 0.55 });
    lt.appendChild(el('line', { x1: 24, y1: 47, x2: 24, y2: 60, stroke: '#c43131', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));
    lt.appendChild(el('circle', { cx: 24, cy: 49, r: 1.6, fill: `url(#${p}gold)` }));
  } else if (variant === 1) {
    // Glass Fūrin wind chime with tanzaku paper strip
    lt.appendChild(el('path', { d: 'M13 28 C13 18.5 17.8 14.5 24 14.5 C30.2 14.5 35 18.5 35 28 C35 33.5 32.5 36.5 29.5 38 L18.5 38 C15.5 36.5 13 33.5 13 28 Z', fill: `url(#${p}glass)`, stroke: '#6d8a9a', 'stroke-width': 1.0 }));
    lt.appendChild(el('path', { d: 'M17 23 C17 19 19.5 17 22 17', fill: 'none', stroke: '#ffffff', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
    appendSakuraBlossom(lt, 26, 28, 4.2, { fill: '#f8b9ce', stroke: '#b85a77', strokeWidth: 0.38, strokeOpacity: 0.55 });
    lt.appendChild(el('line', { x1: 24, y1: 37, x2: 24, y2: 44, stroke: '#9f4038', 'stroke-width': 0.9 }));
    lt.appendChild(el('path', { d: 'M19 44 L29 44 L26.5 67 L17 65 Z', fill: '#fff6e2', stroke: '#c89e62', 'stroke-width': 0.85, 'stroke-linejoin': 'round' }));
    lt.appendChild(el('line', { x1: 21, y1: 52, x2: 25.5, y2: 52, stroke: '#d8a556', 'stroke-width': 0.9 }));
    lt.appendChild(el('line', { x1: 20, y1: 58, x2: 24.5, y2: 58, stroke: '#d8a556', 'stroke-width': 0.9 }));
  } else if (variant === 2) {
    // Cheerful Red Daruma charm
    lt.appendChild(el('path', { d: 'M12 38 C10.5 25 14.5 16 24 16 C33.5 16 37.5 25 36 38 C35 44.5 30.5 47 24 47 C17.5 47 13 44.5 12 38 Z', fill: `url(#${p}red)`, stroke: '#7a1c19', 'stroke-width': 1.0 }));
    lt.appendChild(el('ellipse', { cx: 24, cy: 27.5, rx: 8.2, ry: 5.5, fill: `url(#${p}wood)`, stroke: '#e0ad4f', 'stroke-width': 0.9 }));
    lt.appendChild(el('circle', { cx: 20.5, cy: 27.5, r: 1.8, fill: '#1d2320' }));
    lt.appendChild(el('circle', { cx: 27.5, cy: 27.5, r: 1.8, fill: '#ffffff', stroke: '#1d2320', 'stroke-width': 0.7 }));
    lt.appendChild(el('path', { d: 'M18.5 39 Q24 36 29.5 39 M24 36 L24 43', fill: 'none', stroke: '#f0c464', 'stroke-width': 1.3, 'stroke-linecap': 'round' }));
    lt.appendChild(el('line', { x1: 24, y1: 47, x2: 24, y2: 60, stroke: '#c98a2e', 'stroke-width': 1.9, 'stroke-linecap': 'round' }));
  } else if (variant === 3) {
    // Mt. Fuji Sensu Folding Fan
    lt.appendChild(el('path', { d: 'M24 43 L6 24 C12 16 18 14.5 24 14.5 C30 14.5 36 16 42 24 Z', fill: '#fceaf0', stroke: '#b85a77', 'stroke-width': 1.05, 'stroke-linejoin': 'round' }));
    lt.appendChild(el('path', { d: 'M15 33 L24 20 L33 33 Z', fill: '#8ba8b8', opacity: 0.86 }));
    lt.appendChild(el('path', { d: 'M20.5 25 L24 20 L27.5 25 L25.5 24 L24 25.5 L22.5 24 Z', fill: '#ffffff' }));
    lt.appendChild(el('circle', { cx: 33, cy: 21, r: 2.8, fill: '#d6473b', opacity: 0.9 }));
    lt.appendChild(el('circle', { cx: 24, cy: 43, r: 2.2, fill: `url(#${p}gold)` }));
    lt.appendChild(el('line', { x1: 24, y1: 45, x2: 24, y2: 58, stroke: '#c43131', 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
  } else if (variant === 4) {
    // Golden Origami Orizuru Crane
    lt.appendChild(el('polygon', { points: '5,29 19,25 24,15 30,27 43,22 33,34 24,41 15,34', fill: `url(#${p}gold)`, stroke: '#8c6222', 'stroke-width': 0.9, 'stroke-linejoin': 'round' }));
    lt.appendChild(el('polygon', { points: '19,25 30,27 24,41', fill: '#fff4c8', opacity: 0.44 }));
    lt.appendChild(el('line', { x1: 24, y1: 41, x2: 24, y2: 55, stroke: '#c43131', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
    lt.appendChild(el('circle', { cx: 24, cy: 56.5, r: 2.0, fill: `url(#${p}gold)` }));
  } else {
    // Embroidered Silk Omamori Lucky Amulet
    lt.appendChild(el('path', { d: 'M14 23 L19 15 L29 15 L34 23 L34 47 C34 49 32 50 30 50 L18 50 C16 50 14 49 14 47 Z', fill: `url(#${p}red)`, stroke: '#e0ad4f', 'stroke-width': 1.05, 'stroke-linejoin': 'round' }));
    lt.appendChild(el('rect', { x: 18, y: 24, width: 12, height: 19, rx: 1.5, fill: `url(#${p}wood)`, opacity: 0.92 }));
    appendSakuraBlossom(lt, 24, 33.5, 4.4, { fill: '#ffd8e6', innerFill: '#d96f90', stroke: '#9f4e68', strokeWidth: 0.35, strokeOpacity: 0.6 });
    lt.appendChild(el('line', { x1: 24, y1: 50, x2: 24, y2: 61, stroke: '#e0ad4f', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  }
  svg.appendChild(lt);

  // ---- DARK MODE TALISMAN ----
  const dk = el('g', { class: 'kyoto-decor-dark' });
  if (variant === 0) {
    // Midnight Gold-Inlaid Ema Plaque
    dk.appendChild(el('path', { d: 'M8 24 L24 15 L40 24 L38.5 47 L9.5 47 Z', fill: '#222d48', stroke: '#e8b45a', 'stroke-width': 1.15, 'stroke-linejoin': 'round' }));
    dk.appendChild(el('path', { d: 'M21 25 A6.2 6.2 0 1 0 25 38 A4.8 4.8 0 1 1 21 25 Z', fill: '#fff1be' }));
    dk.appendChild(el('circle', { cx: 30, cy: 29, r: 1.4, fill: '#f4a8be' }));
    dk.appendChild(el('line', { x1: 24, y1: 47, x2: 24, y2: 60, stroke: '#e8b45a', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));
  } else if (variant === 1) {
    // Glowing Chochin Paper Lantern
    dk.appendChild(el('circle', { cx: 24, cy: 32, r: 18, fill: `url(#${p}halo)` }));
    dk.appendChild(el('rect', { x: 18, y: 16, width: 12, height: 3, rx: 1, fill: '#281a1b', stroke: '#e8b45a', 'stroke-width': 0.6 }));
    dk.appendChild(el('ellipse', { cx: 24, cy: 31, rx: 10.2, ry: 12.6, fill: '#e68c44', stroke: '#f6cf7e', 'stroke-width': 0.85 }));
    dk.appendChild(el('ellipse', { cx: 24, cy: 30.5, rx: 4.8, ry: 7.6, fill: '#fff2c2', opacity: 0.8 }));
    [25, 31, 37].forEach((y) => dk.appendChild(el('path', { d: `M14.5 ${y} Q24 ${y + 1.8} 33.5 ${y}`, fill: 'none', stroke: '#5e231c', 'stroke-width': 0.7, opacity: 0.45 })));
    dk.appendChild(el('rect', { x: 18.5, y: 42.8, width: 11, height: 2.8, rx: 0.9, fill: '#281a1b', stroke: '#e8b45a', 'stroke-width': 0.6 }));
    dk.appendChild(el('line', { x1: 24, y1: 45.6, x2: 24, y2: 61, stroke: '#df6c67', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));
  } else if (variant === 2) {
    // Floating Pink-Gold Lotus Lantern Pendant
    dk.appendChild(el('circle', { cx: 24, cy: 33, r: 17, fill: `url(#${p}halo)` }));
    dk.appendChild(el('path', { d: 'M24 39 C15 37 9 31 11 25 C16 26 21 31 24 39 Z M24 39 C33 37 39 31 37 25 C32 26 27 31 24 39 Z', fill: '#e38ca6', stroke: '#ffe6c4', 'stroke-width': 0.55 }));
    dk.appendChild(el('path', { d: 'M24 39 C19 32 19 23 24 18 C29 23 29 32 24 39 Z', fill: '#f6b8cb', stroke: '#ffeac8', 'stroke-width': 0.55 }));
    dk.appendChild(el('circle', { cx: 24, cy: 31, r: 3.4, fill: '#fff8d4' }));
    dk.appendChild(el('line', { x1: 24, y1: 40, x2: 24, y2: 56, stroke: '#e8b45a', 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
  } else if (variant === 3) {
    // Indigo Silk Omamori with Gold Crest
    dk.appendChild(el('path', { d: 'M14 23 L19 15 L29 15 L34 23 L34 47 C34 49 32 50 30 50 L18 50 C16 50 14 49 14 47 Z', fill: `url(#${p}indigo)`, stroke: '#e8b45a', 'stroke-width': 1.05, 'stroke-linejoin': 'round' }));
    dk.appendChild(el('circle', { cx: 24, cy: 33.5, r: 6.2, fill: 'none', stroke: '#e8b45a', 'stroke-width': 0.9 }));
    dk.appendChild(el('circle', { cx: 24, cy: 33.5, r: 2.4, fill: '#f2a4b8' }));
    dk.appendChild(el('line', { x1: 24, y1: 50, x2: 24, y2: 61, stroke: '#e8b45a', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  } else if (variant === 4) {
    // Mini Wooden Kumiko Andon Lantern
    dk.appendChild(el('circle', { cx: 24, cy: 32, r: 17, fill: `url(#${p}halo)` }));
    dk.appendChild(el('rect', { x: 14.5, y: 18, width: 19, height: 3, rx: 0.8, fill: '#3d281e', stroke: '#e8b45a', 'stroke-width': 0.6 }));
    dk.appendChild(el('rect', { x: 16, y: 21, width: 16, height: 22, fill: '#ffd884', stroke: '#3d281e', 'stroke-width': 1.0 }));
    dk.appendChild(el('line', { x1: 24, y1: 21, x2: 24, y2: 43, stroke: '#4d3022', 'stroke-width': 1.0 }));
    dk.appendChild(el('line', { x1: 16, y1: 32, x2: 32, y2: 32, stroke: '#4d3022', 'stroke-width': 1.0 }));
    dk.appendChild(el('rect', { x: 14.5, y: 43, width: 19, height: 3, rx: 0.8, fill: '#3d281e', stroke: '#e8b45a', 'stroke-width': 0.6 }));
    dk.appendChild(el('line', { x1: 24, y1: 46, x2: 24, y2: 59, stroke: '#e8b45a', 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
  } else {
    // Crescent Moon + Sakura Drop
    dk.appendChild(el('path', { d: 'M21 17 A9.5 9.5 0 1 0 27 35 A7.4 7.4 0 1 1 21 17 Z', fill: '#fff3c8', stroke: '#e8b45a', 'stroke-width': 0.7 }));
    appendSakuraBlossom(dk, 28, 31, 6.2, { fill: '#f2b0c6', innerFill: '#c66886', stroke: '#ffe6b8', strokeWidth: 0.45, strokeOpacity: 0.72, stamenGlow: true });
    dk.appendChild(el('line', { x1: 24, y1: 39, x2: 24, y2: 56, stroke: '#e8b45a', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
    dk.appendChild(el('circle', { cx: 24, cy: 57, r: 2.0, fill: '#df6c67' }));
  }
  svg.appendChild(dk);

  wrap.appendChild(svg);
  return wrap;
}

/* --------------------------------------------------------------------------
   7. SUBJECT CARD HANKO SEAL WATERMARK (.kyoto-card-hanko, 38x38)
   6 crisp geometric crests stamped gently in bottom-right corner
   -------------------------------------------------------------------------- */
export function createSubjectCardHanko(index: number): HTMLSpanElement {
  const wrap = document.createElement('span');
  wrap.className = 'kyoto-card-hanko';
  wrap.setAttribute('aria-hidden', 'true');

  const svg = el('svg', {
    viewBox: '0 0 40 40',
    width: 34,
    height: 34,
    'aria-hidden': 'true',
    focusable: 'false'
  });

  // Outer carved Hanko square frame
  svg.appendChild(
    el('rect', {
      x: 3,
      y: 3,
      width: 34,
      height: 34,
      rx: 5.5,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2.0
    })
  );

  const crest = ((index % 6) + 6) % 6;
  if (crest === 0) {
    // Sakura crest
    for (let i = 0; i < 5; i++) {
      svg.appendChild(el('ellipse', { cx: 20, cy: 13.5, rx: 3.1, ry: 5.2, transform: `rotate(${i * 72} 20 20)`, fill: 'currentColor' }));
    }
    svg.appendChild(el('circle', { cx: 20, cy: 20, r: 2.2, fill: 'var(--surface)' }));
  } else if (crest === 1) {
    // Seigaiha wave crest
    [13, 9, 5].forEach((r) => {
      svg.appendChild(el('path', { d: `M${20 - r} 26 A${r} ${r} 0 0 1 ${20 + r} 26`, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.1, 'stroke-linecap': 'round' }));
    });
  } else if (crest === 2) {
    // Torii crest
    svg.appendChild(el('path', { d: 'M9 13 Q20 16 31 13', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
    svg.appendChild(el('line', { x1: 11, y1: 19, x2: 29, y2: 19, stroke: 'currentColor', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));
    svg.appendChild(el('line', { x1: 14, y1: 14.5, x2: 14, y2: 30, stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
    svg.appendChild(el('line', { x1: 26, y1: 14.5, x2: 26, y2: 30, stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
  } else if (crest === 3) {
    // Crane diamond crest
    svg.appendChild(el('path', { d: 'M9 21 L20 12 L31 19 L20 29 Z', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.0, 'stroke-linejoin': 'round' }));
    svg.appendChild(el('path', { d: 'M14 21 L20 25 L26 20', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
  } else if (crest === 4) {
    // Crescent moon crest
    svg.appendChild(el('path', { d: 'M21 10 A10 10 0 1 0 26 29 A7.5 7.5 0 1 1 21 10 Z', fill: 'currentColor' }));
  } else {
    // Bamboo leaf crest
    svg.appendChild(el('path', { d: 'M20 9 L20 31', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
    svg.appendChild(el('path', { d: 'M20 18 C14 14 11 15 9 19 C13 20 17 20 20 18 Z', fill: 'currentColor' }));
    svg.appendChild(el('path', { d: 'M20 23 C26 19 29 20 31 24 C27 25 23 25 20 23 Z', fill: 'currentColor' }));
  }

  wrap.appendChild(svg);
  return wrap;
}

/* --------------------------------------------------------------------------
   8. 3-PIECE NON-DISTORTING ELEVATED FOOTER PANORAMA DIORAMA (#kyotoFooterScene)
   Modeled on `.atmo-footer-scene`: span + left + center + right (96px tall)
   -------------------------------------------------------------------------- */
function buildLightFooterSpan(): SVGSVGElement {
  const svg = el('svg', {
    class: 'kyoto-footer-span-svg',
    viewBox: '0 0 1440 96',
    preserveAspectRatio: 'xMidYMax slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addLinearGrad(defs, 'kyFtLt_hillFar', '0%', '0%', '0%', '100%', [['0%', '#c5d9d1', 0.68], ['100%', '#e7efe8', 0.25]]);
  addLinearGrad(defs, 'kyFtLt_hillMid', '0%', '0%', '0%', '100%', [['0%', '#9bb9ae', 0.72], ['100%', '#cadcd4', 0.45]]);
  addLinearGrad(defs, 'kyFtLt_pond', '0%', '0%', '0%', '100%', [['0%', '#b0d0c9', 0.85], ['100%', '#7ea7a2', 0.96]]);
  svg.appendChild(defs);

  svg.appendChild(el('path', { d: 'M0 56 Q180 28 380 48 Q620 22 860 44 Q1120 22 1440 48 L1440 96 L0 96 Z', fill: 'url(#kyFtLt_hillFar)' }));
  svg.appendChild(el('path', { d: 'M0 64 Q240 44 480 58 Q740 40 980 56 Q1220 42 1440 60 L1440 96 L0 96 Z', fill: 'url(#kyFtLt_hillMid)' }));
  svg.appendChild(el('path', { d: 'M0 66 Q360 58 720 66 Q1080 73 1440 64 L1440 96 L0 96 Z', fill: 'url(#kyFtLt_pond)' }));

  ['M160 72 Q220 70 280 72', 'M480 76 Q550 74 620 76', 'M910 73 Q980 71 1050 73', 'M1210 76 Q1270 74 1330 76'].forEach((d) => {
    svg.appendChild(el('path', { d, fill: 'none', stroke: '#eef7f4', 'stroke-width': 1.0, opacity: 0.56, 'stroke-linecap': 'round' }));
  });
  [210, 390, 560, 880, 1080, 1260].forEach((x, idx) => {
    const y = 74 + (idx % 2) * 3.5;
    svg.appendChild(el('ellipse', { cx: x, cy: y, rx: 3.8, ry: 1.5, transform: `rotate(${idx % 2 === 0 ? -12 : 14} ${x} ${y})`, fill: '#ffe0eb', opacity: 0.88 }));
  });
  svg.appendChild(el('path', { d: 'M0 84 Q220 79 440 83 T880 82 T1440 83 L1440 96 L0 96 Z', fill: '#EFE5D6' }));
  return svg;
}

function buildLightFooterLeft(): SVGSVGElement {
  // Mossy stone lantern (Tōrō) + bamboo Shishi-odoshi water spout + weeping sakura
  const svg = el('svg', {
    class: 'kyoto-footer-corner is-left',
    viewBox: '0 0 260 96',
    preserveAspectRatio: 'xMinYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  appendWatercolorBush(svg, 46, 82, 34, 16, 1.2);
  appendWatercolorBush(svg, 118, 84, 28, 12, 2.8, { shadow: '#7b946a', mid: '#abc092', highlight: '#d4dfbc', flowerDot: '#ffe0ea' });

  // Stone lantern (Yukimi-dōrō)
  svg.appendChild(el('rect', { x: 64, y: 66, width: 10, height: 18, rx: 1, fill: '#9ca29a', stroke: '#5d635c', 'stroke-width': 0.7 }));
  svg.appendChild(el('rect', { x: 58, y: 55, width: 22, height: 12, rx: 1, fill: '#b2b7af', stroke: '#5d635c', 'stroke-width': 0.7 }));
  svg.appendChild(el('rect', { x: 64, y: 58, width: 10, height: 6, fill: '#ffe4a2', opacity: 0.85 }));
  svg.appendChild(el('path', { d: 'M51 55 Q69 44 87 55 L83 58 L55 58 Z', fill: '#868e86', stroke: '#565c55', 'stroke-width': 0.7 }));
  svg.appendChild(el('circle', { cx: 69, cy: 48, r: 2.2, fill: '#a6ada5' }));

  // Bamboo Shishi-odoshi spout & falling water ribbon
  svg.appendChild(el('rect', { x: 100, y: 62, width: 4.5, height: 22, fill: '#8aa46e', stroke: '#4d613b', 'stroke-width': 0.5 }));
  svg.appendChild(el('path', { d: 'M86 64 L118 68 L117 72 L85 68 Z', fill: '#a4bc82', stroke: '#4d613b', 'stroke-width': 0.55 }));
  svg.appendChild(el('path', { d: 'M117 71 Q119 77 118 84', fill: 'none', stroke: '#dff3f0', 'stroke-width': 1.5, opacity: 0.85, 'stroke-linecap': 'round' }));

  // Weeping sakura branch curling gently from left edge
  appendTaperedBranch(svg, 'M-4 32 C38 22 76 28 118 16 L118 14 C75 24 38 17 -4 24 Z', '#5a3d33', { stroke: '#3f2a22', strokeWidth: 0.35, strokeOpacity: 0.5 });
  [[24, 24, 5.4], [52, 22, 4.8], [84, 22, 4.4], [112, 16, 3.8]].forEach(([bx, by, br], i) => {
    appendSakuraBlossom(svg, bx, by, br, { fill: i % 2 === 0 ? '#ffe5ee' : '#f7c0d2', innerFill: '#df7b9b', stroke: '#8c5364', strokeWidth: 0.34, strokeOpacity: 0.45, rotation: i * 27 });
  });
  return svg;
}

function buildLightFooterCenter(): SVGSVGElement {
  // Miniature arched red Taiko-bashi bridge + mirrored reflection + 2 Koi + distant Mt. Fuji
  const svg = el('svg', {
    class: 'kyoto-footer-center',
    viewBox: '0 0 380 96',
    preserveAspectRatio: 'xMidYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });

  // Distant miniature Mt. Fuji peeking behind bridge
  svg.appendChild(el('path', { d: 'M122 66 C148 52 170 32 184 16 C189 14 195 14 200 16 C214 32 236 52 262 66 Z', fill: '#a9c1cd', opacity: 0.78 }));
  svg.appendChild(el('path', { d: 'M184 16 C189 14 195 14 200 16 L216 33 L206 30 L199 35 L192 29 L185 35 L178 30 L168 33 Z', fill: '#fffdf9', opacity: 0.92 }));

  // Soft bushes at both bridge abutments
  appendWatercolorBush(svg, 98, 70, 28, 12, 1.5);
  appendWatercolorBush(svg, 284, 70, 28, 12, 3.2);

  // Inverted soft reflection of mini bridge on pond
  svg.appendChild(el('path', { d: 'M118 72 Q190 92 262 72', fill: 'none', stroke: '#c85846', 'stroke-width': 3.5, opacity: 0.32 }));

  // Miniature red Taiko-bashi bridge
  svg.appendChild(el('path', { d: 'M112 68 Q190 42 268 68 L266 74 Q190 49 114 74 Z', fill: '#d67856', stroke: '#7d2f28', 'stroke-width': 0.7 }));
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const x = 118 + t * 144;
    const y = 66 - Math.sin(t * Math.PI) * 14;
    svg.appendChild(el('rect', { x: x - 1.2, y: y - 10, width: 2.4, height: 11, fill: '#c44536' }));
    if (i % 4 === 0) svg.appendChild(el('circle', { cx: x, cy: y - 11.5, r: 1.8, fill: '#e0ad4f' }));
  }
  svg.appendChild(el('path', { d: 'M114 56 Q190 30 266 56', fill: 'none', stroke: '#c84234', 'stroke-width': 3.0, 'stroke-linecap': 'round' }));
  svg.appendChild(el('path', { d: 'M116 55.6 Q190 30 264 55.6', fill: 'none', stroke: '#fff2cc', 'stroke-width': 0.85, opacity: 0.7 }));

  // 2 tiny animated Koi gliding underneath
  svg.appendChild(el('path', { d: 'M158 77 C163 75 168 75 171 77 C168 79 163 79 158 77 Z', fill: '#fff8ed', class: 'kyoto-koi-1' }));
  svg.appendChild(el('circle', { cx: 165, cy: 77, r: 1.4, fill: '#e05336', class: 'kyoto-koi-1' }));
  svg.appendChild(el('path', { d: 'M212 79 C216 77 221 77 224 79 C221 81 216 81 212 79 Z', fill: '#f2a44c', class: 'kyoto-koi-2' }));
  return svg;
}

function buildLightFooterRight(): SVGSVGElement {
  // Engawa tea corner: Matcha bowl, Kyusu teapot, yellow Ume bonsai, tiny sleeping calico kitten on zabuton
  const svg = el('svg', {
    class: 'kyoto-footer-corner is-right',
    viewBox: '0 0 260 96',
    preserveAspectRatio: 'xMaxYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });

  // Mini cedar Engawa ledge corner
  svg.appendChild(el('polygon', { points: '70,84 114,66 260,66 260,84', fill: '#d6a878', stroke: '#5c3c27', 'stroke-width': 0.8 }));
  svg.appendChild(el('line', { x1: 74, y1: 83.5, x2: 260, y2: 66.5, stroke: '#fff0cc', 'stroke-width': 1.0, opacity: 0.7 }));

  // Tiny Matcha bowl & Kyusu teapot
  svg.appendChild(el('path', { d: 'M122 68 C122 73 125 75 130 75 C135 75 138 73 138 68 Z', fill: '#e6dcc8', stroke: '#553a2f', 'stroke-width': 0.7 }));
  svg.appendChild(el('ellipse', { cx: 130, cy: 68, rx: 7.5, ry: 2.3, fill: '#7ca352' }));
  svg.appendChild(el('ellipse', { cx: 152, cy: 70, rx: 6.8, ry: 5.2, fill: '#b8764c', stroke: '#553a2f', 'stroke-width': 0.7 }));
  svg.appendChild(el('path', { d: 'M147 67 C147 61 157 61 157 67', fill: 'none', stroke: '#6c472d', 'stroke-width': 1.2 }));

  // Miniature Ume bonsai
  svg.appendChild(el('rect', { x: 168, y: 69, width: 22, height: 6, rx: 1, fill: '#45484d' }));
  appendTaperedBranch(svg, 'M178 69 C176 58 182 50 174 44 L176 42 C185 48 180 57 181 69 Z', '#55382c');
  [[174, 43], [182, 46], [170, 50], [186, 52]].forEach(([x, y]) => {
    appendSakuraBlossom(svg, x, y, 3.6, { fill: '#fce38a', innerFill: '#d98a36', stroke: '#7a5230', strokeWidth: 0.35, strokeOpacity: 0.5 });
  });

  // Tiny sleeping calico kitten on square vermilion zabuton
  svg.appendChild(el('polygon', { points: '202,74 224,68 248,74 226,82', fill: '#c63d34', stroke: '#701b18', 'stroke-width': 0.75 }));
  svg.appendChild(el('ellipse', { cx: 225, cy: 72, rx: 13, ry: 7.5, fill: '#fffaf2', stroke: '#553a2f', 'stroke-width': 0.72 }));
  svg.appendChild(el('ellipse', { cx: 229, cy: 69.5, rx: 5.2, ry: 3.4, fill: '#df8d44' }));
  svg.appendChild(el('ellipse', { cx: 234, cy: 71.5, rx: 3.6, ry: 2.8, fill: '#433938' }));
  svg.appendChild(el('circle', { cx: 217, cy: 71, r: 5.2, fill: '#fffaf2', stroke: '#553a2f', 'stroke-width': 0.7 }));
  svg.appendChild(el('path', { d: 'M213 67 L214 63 L217 66 Z M218 66 L221 63 L222 67 Z', fill: '#df8d44' }));
  return svg;
}

function buildDarkFooterSpan(): SVGSVGElement {
  const svg = el('svg', {
    class: 'kyoto-footer-span-svg',
    viewBox: '0 0 1440 96',
    preserveAspectRatio: 'xMidYMax slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addLinearGrad(defs, 'kyFtDk_lake', '0%', '0%', '0%', '100%', [['0%', '#182442', 0.88], ['100%', '#0a0f1c', 1]]);
  addRadialGrad(defs, 'kyFtDk_firefly', '50%', '50%', '50%', [['0%', '#fff3c4', 0.92], ['48%', '#e8b45a', 0.3], ['100%', '#e8b45a', 0]]);
  svg.appendChild(defs);

  [[120, 16], [300, 22], [540, 14], [910, 16], [1160, 18], [1340, 24]].forEach(([x, y], i) => {
    svg.appendChild(el('circle', { cx: x, cy: y, r: i % 2 === 0 ? 1.2 : 0.9, fill: '#fff3cf', opacity: 0.65, class: `kyoto-star-${(i % 3) + 1}` }));
  });
  svg.appendChild(el('path', { d: 'M0 58 Q220 28 460 48 Q720 26 980 46 Q1220 28 1440 48 L1440 96 L0 96 Z', fill: '#19223c', opacity: 0.84 }));
  svg.appendChild(el('path', { d: 'M0 62 Q360 56 720 62 Q1080 68 1440 60 L1440 96 L0 96 Z', fill: 'url(#kyFtDk_lake)' }));
  ['M180 70 Q240 69 300 70', 'M520 74 Q580 73 640 74', 'M920 71 Q980 70 1040 71', 'M1210 73 Q1265 72 1320 73'].forEach((d, idx) => {
    svg.appendChild(el('path', { d, fill: 'none', stroke: '#5872a4', 'stroke-width': 0.95, opacity: 0.34, 'stroke-linecap': 'round', class: `kyoto-water-shimmer-${(idx % 2) + 1}` }));
  });
  [[140, 38], [410, 42], [1030, 38], [1310, 42]].forEach(([x, y], i) => {
    svg.appendChild(el('circle', { cx: x, cy: y, r: 7.5, fill: 'url(#kyFtDk_firefly)', class: i % 2 === 0 ? 'kyoto-lantern-glow' : 'kyoto-lantern-glow-alt' }));
    svg.appendChild(el('circle', { cx: x, cy: y, r: 1.4, fill: '#fff5d0', opacity: 0.92 }));
  });
  svg.appendChild(el('path', { d: 'M0 84 Q240 79 480 84 T960 83 T1440 84 L1440 96 L0 96 Z', fill: '#0E1629' }));
  return svg;
}

function buildDarkFooterLeft(): SVGSVGElement {
  // Glowing waterfront Torii gate + stone path lanterns + reflection
  const svg = el('svg', {
    class: 'kyoto-footer-corner is-left',
    viewBox: '0 0 250 96',
    preserveAspectRatio: 'xMinYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, 'kyFtDkL_glow', '50%', '50%', '50%', [['0%', '#ffe49c', 0.65], ['50%', '#e68c44', 0.22], ['100%', '#e68c44', 0]]);
  svg.appendChild(defs);

  // Soft amber reflection on dark lake
  svg.appendChild(el('path', { d: 'M58 76 Q82 86 106 76', fill: 'none', stroke: '#e8984c', 'stroke-width': 2.2, opacity: 0.36 }));
  // Waterfront vermilion Torii gate
  svg.appendChild(el('rect', { x: 64, y: 38, width: 4.5, height: 34, fill: '#b83c32' }));
  svg.appendChild(el('rect', { x: 96, y: 38, width: 4.5, height: 34, fill: '#b83c32' }));
  svg.appendChild(el('rect', { x: 54, y: 44, width: 56, height: 4, fill: '#c84539' }));
  svg.appendChild(el('path', { d: 'M46 34 Q82 40 118 34 L115 39 Q82 44 49 39 Z', fill: '#2c3448', stroke: '#e8b45a', 'stroke-width': 0.5 }));
  // Hanging tiny glowing lantern in center of Torii
  svg.appendChild(el('circle', { cx: 82, cy: 52, r: 10, fill: 'url(#kyFtDkL_glow)', class: 'kyoto-lantern-glow' }));
  svg.appendChild(el('ellipse', { cx: 82, cy: 52, rx: 3.4, ry: 4.6, fill: '#f2a452' }));
  // Small glowing path lantern right of Torii
  svg.appendChild(el('rect', { x: 132, y: 63, width: 6, height: 12, fill: '#4f5666' }));
  svg.appendChild(el('circle', { cx: 135, cy: 61, r: 8, fill: 'url(#kyFtDkL_glow)', class: 'kyoto-lantern-glow-alt' }));
  svg.appendChild(el('rect', { x: 132.5, y: 58, width: 5, height: 5, fill: '#ffdf92' }));
  svg.appendChild(el('path', { d: 'M127 58 L135 53 L143 58 Z', fill: '#333b4d' }));
  return svg;
}

function buildDarkFooterCenter(): SVGSVGElement {
  // Waterfront Kyoto temple pavilion + glowing Shoji + Chochin + 2 lotus lanterns
  const svg = el('svg', {
    class: 'kyoto-footer-center',
    viewBox: '0 0 420 96',
    preserveAspectRatio: 'xMidYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, 'kyFtDkC_glow', '50%', '50%', '50%', [['0%', '#ffe49c', 0.72], ['48%', '#e68c44', 0.24], ['100%', '#e68c44', 0]]);
  addRadialGrad(defs, 'kyFtDkC_lotus', '50%', '50%', '50%', [['0%', '#fff0c2', 0.8], ['48%', '#e896b0', 0.28], ['100%', '#e896b0', 0]]);
  svg.appendChild(defs);

  // Wavy amber lake reflections beneath pavilion
  svg.appendChild(el('path', { d: 'M162 72 Q210 74 258 72 M174 78 Q210 80 246 78 M188 84 Q210 85 232 84', fill: 'none', stroke: '#f0b862', 'stroke-width': 2.0, opacity: 0.48, 'stroke-linecap': 'round', class: 'kyoto-water-shimmer-1' }));

  // Stilts & deck
  for (let x = 148; x <= 272; x += 24) svg.appendChild(el('rect', { x, y: 60, width: 3.5, height: 14, fill: '#2c1e1d' }));
  svg.appendChild(el('rect', { x: 138, y: 56, width: 144, height: 5, fill: '#52382b' }));
  // Glowing Shoji facade
  svg.appendChild(el('rect', { x: 152, y: 38, width: 116, height: 20, fill: '#3a2620' }));
  [164, 198, 232].forEach((x) => svg.appendChild(el('rect', { x, y: 42, width: 22, height: 14, fill: '#f6c86e', opacity: 0.9 })));
  // Curved Irimoya roof with moonlight ridge highlight
  svg.appendChild(el('path', { d: 'M130 40 Q176 26 210 14 Q244 26 290 40 L282 44 L138 44 Z', fill: '#2b3650', stroke: '#151c2e', 'stroke-width': 0.8 }));
  svg.appendChild(el('path', { d: 'M210 14 Q244 26 288 39', fill: 'none', stroke: '#b8cceb', 'stroke-width': 1.1, opacity: 0.56 }));
  // 4 Chochin lanterns under eaves
  [154, 190, 230, 266].forEach((cx, i) => {
    svg.appendChild(el('circle', { cx, cy: 46, r: 10, fill: 'url(#kyFtDkC_glow)', class: i % 2 === 0 ? 'kyoto-lantern-glow' : 'kyoto-lantern-glow-alt' }));
    svg.appendChild(el('ellipse', { cx, cy: 46, rx: 3.2, ry: 4.5, fill: '#f08246' }));
  });
  // 2 radiant floating lotus lanterns flanking pavilion
  [[88, 76, 'kyoto-float-1'], [332, 74, 'kyoto-float-2']].forEach(([x, y, cls]) => {
    const lg = el('g', { transform: `translate(${x} ${y})` });
    const inner = el('g', { class: cls as string });
    inner.appendChild(el('circle', { cx: 0, cy: -1, r: 15, fill: 'url(#kyFtDkC_lotus)' }));
    inner.appendChild(el('ellipse', { cx: 0, cy: 3.5, rx: 14, ry: 2.8, fill: 'none', stroke: '#e8b45a', 'stroke-width': 0.75, opacity: 0.45 }));
    inner.appendChild(el('path', { d: 'M-8 2 L-4 -4 L0 -6.5 L4 -4 L8 2 Z', fill: '#eba0b8' }));
    inner.appendChild(el('circle', { cx: 0, cy: -1.5, r: 2.0, fill: '#fff4c8' }));
    lg.appendChild(inner);
    svg.appendChild(lg);
  });
  return svg;
}

function buildDarkFooterRight(): SVGSVGElement {
  // Wooden lakeside pier + rising sky lanterns + Andon lamp + red Daruma
  const svg = el('svg', {
    class: 'kyoto-footer-corner is-right',
    viewBox: '0 0 250 96',
    preserveAspectRatio: 'xMaxYMax meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, 'kyFtDkR_glow', '50%', '50%', '50%', [['0%', '#ffe8a8', 0.72], ['48%', '#e68c44', 0.22], ['100%', '#e68c44', 0]]);
  svg.appendChild(defs);

  // Rising sky lanterns
  [[146, 28, 0.85, 'kyoto-sky-lantern-1'], [182, 18, 0.72, 'kyoto-sky-lantern-2']].forEach(([cx, cy, s, cls]) => {
    const lg = el('g', { class: cls as string });
    lg.appendChild(el('circle', { cx, cy, r: 12 * (s as number), fill: 'url(#kyFtDkR_glow)' }));
    lg.appendChild(el('rect', { x: (cx as number) - 4 * (s as number), y: (cy as number) - 5 * (s as number), width: 8 * (s as number), height: 9 * (s as number), rx: 1.5, fill: '#f5a852' }));
    lg.appendChild(el('circle', { cx, cy: (cy as number) + 1, r: 2.0 * (s as number), fill: '#fff8d4' }));
    svg.appendChild(lg);
  });

  // Wooden lakeside pier deck
  svg.appendChild(el('polygon', { points: '96,84 128,70 250,70 250,84', fill: '#4c3226', stroke: '#151013', 'stroke-width': 0.8 }));
  svg.appendChild(el('line', { x1: 100, y1: 83, x2: 250, y2: 70.5, stroke: '#f2b65a', 'stroke-width': 0.9, opacity: 0.56 }));
  // Glowing wooden Andon lamp
  svg.appendChild(el('circle', { cx: 176, cy: 56, r: 16, fill: 'url(#kyFtDkR_glow)', class: 'kyoto-lantern-glow' }));
  svg.appendChild(el('rect', { x: 167, y: 46, width: 18, height: 22, fill: '#ffd884', stroke: '#3d281e', 'stroke-width': 1.0 }));
  svg.appendChild(el('line', { x1: 176, y1: 46, x2: 176, y2: 68, stroke: '#4d3022', 'stroke-width': 0.9 }));
  svg.appendChild(el('line', { x1: 167, y1: 57, x2: 185, y2: 57, stroke: '#4d3022', 'stroke-width': 0.9 }));
  // Tiny cheerful red Daruma doll beside Andon
  svg.appendChild(el('ellipse', { cx: 214, cy: 62, rx: 10, ry: 11, fill: '#c93832', stroke: '#221414', 'stroke-width': 0.8 }));
  svg.appendChild(el('ellipse', { cx: 214, cy: 58, rx: 6, ry: 4, fill: '#f6ebd4' }));
  svg.appendChild(el('circle', { cx: 211.5, cy: 58, r: 1.2, fill: '#1b1718' }));
  svg.appendChild(el('circle', { cx: 216.5, cy: 58, r: 1.2, fill: '#ffffff', stroke: '#1b1718', 'stroke-width': 0.5 }));
  return svg;
}

export function createFooterDiorama(): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.id = 'kyotoFooterScene';
  wrap.className = 'kyoto-footer-scene';
  wrap.setAttribute('aria-hidden', 'true');

  // Light 3-piece non-distorting diorama layer
  const ltLayer = document.createElement('div');
  ltLayer.className = 'kyoto-footer-layer kyoto-decor-light';
  ltLayer.appendChild(buildLightFooterSpan());
  ltLayer.appendChild(buildLightFooterLeft());
  ltLayer.appendChild(buildLightFooterCenter());
  ltLayer.appendChild(buildLightFooterRight());

  // Dark 3-piece non-distorting diorama layer
  const dkLayer = document.createElement('div');
  dkLayer.className = 'kyoto-footer-layer kyoto-decor-dark';
  dkLayer.appendChild(buildDarkFooterSpan());
  dkLayer.appendChild(buildDarkFooterLeft());
  dkLayer.appendChild(buildDarkFooterCenter());
  dkLayer.appendChild(buildDarkFooterRight());

  wrap.appendChild(ltLayer);
  wrap.appendChild(dkLayer);
  return wrap;
}

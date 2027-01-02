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
   4. KYOTO 5-LAYER ENVIRONMENTAL TOPBAR (Light: Sakura & Furin / Dark: Moonlit Festival)
   - Layer 1: Continuous non-repeating 1920px procedural sakura canopy along top edge
   - Layer 2: Draped festival cord below topbar with Furin wind chimes & Tanzaku (Light)
              or glowing amber mini-Chochin lanterns & fireflies (Dark)
   - Layer 3: Sculpted left/right corner hanging focal clusters (Paper lantern + branch)
   - Layer 4: Brand logo ornament (#kyotoLogoOrnament)
   - Layer 5: Themed topbar buttons, active tabs, dividers & hairline chrome (chrome.css)
   -------------------------------------------------------------------------- */
function createTopbarRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function appendTinySakura(
  parent: SVGElement,
  cx: number,
  cy: number,
  r: number,
  rot: number,
  fill: string,
  innerFill: string,
  stroke: string,
  isDark: boolean
): void {
  const g = el('g', { transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})` });
  for (let p = 0; p < 5; p++) {
    const a = p * 72;
    g.appendChild(
      el('path', {
        d: `M0 0 C${(-r * 0.42).toFixed(2)} ${(-r * 0.46).toFixed(2)}, ${(-r * 0.46).toFixed(2)} ${(-r * 0.94).toFixed(2)}, ${(-r * 0.14).toFixed(2)} ${(-r * 1.02).toFixed(2)} L0 ${(-r * 0.84).toFixed(2)} L${(r * 0.14).toFixed(2)} ${(-r * 1.02).toFixed(2)} C${(r * 0.46).toFixed(2)} ${(-r * 0.94).toFixed(2)}, ${(r * 0.42).toFixed(2)} ${(-r * 0.46).toFixed(2)}, 0 0 Z`,
        fill,
        stroke,
        'stroke-width': isDark ? 0.52 : 0.42,
        'stroke-opacity': isDark ? 0.85 : 0.65,
        transform: `rotate(${a})`
      })
    );
  }
  g.appendChild(el('circle', { cx: 0, cy: 0, r: (r * 0.28).toFixed(2), fill: innerFill }));
  if (isDark) {
    g.appendChild(el('circle', { cx: 0, cy: 0, r: (r * 0.13).toFixed(2), fill: '#fff3c4' }));
  }
  parent.appendChild(g);
}

function appendBud(parent: SVGElement, x: number, y: number, ang: number, scale: number, isDark: boolean): void {
  const g = el('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${scale.toFixed(2)})` });
  g.appendChild(
    el('path', {
      d: 'M0 0 C-2.4 -1.8, -2.6 -6.2, 0 -8.2 C2.6 -6.2, 2.4 -1.8, 0 0 Z',
      fill: isDark ? '#c6cfe4' : '#f29cb6',
      stroke: isDark ? '#d4a853' : '#9c435d',
      'stroke-width': 0.55
    })
  );
  g.appendChild(
    el('path', {
      d: 'M-1.9 -1.2 Q0 1.4 1.9 -1.2',
      fill: isDark ? '#2d3b5c' : '#4a7d5e'
    })
  );
  parent.appendChild(g);
}

function appendSpringLeaf(parent: SVGElement, x: number, y: number, ang: number, scale: number, isDark: boolean): void {
  const g = el('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${scale.toFixed(2)})` });
  g.appendChild(
    el('path', {
      d: 'M0 0 C-2.8 -3.2, -2.4 -8.2, 0 -11.5 C2.4 -8.2, 2.8 -3.2, 0 0 Z',
      fill: isDark ? '#2b3d5c' : '#5d9b76',
      stroke: isDark ? '#c7a56c' : '#2c5c44',
      'stroke-width': 0.5,
      opacity: isDark ? 0.85 : 0.92
    })
  );
  g.appendChild(
    el('line', {
      x1: 0,
      y1: -1,
      x2: 0,
      y2: -9.5,
      stroke: isDark ? '#e6c57a' : '#b7dec2',
      'stroke-width': 0.45,
      opacity: 0.72
    })
  );
  parent.appendChild(g);
}

/** Layer 1: Continuous 1920px procedural sakura canopy along top edge (zero repeating seams). */
function buildTopbarCanopySvg(isDark: boolean): SVGSVGElement {
  const rng = createTopbarRng(isDark ? 20270119 : 20270107);
  const svg = el('svg', {
    class: `kyoto-topbar-canopy-svg ${isDark ? 'is-dark' : 'is-light'}`,
    viewBox: '0 0 1920 36',
    preserveAspectRatio: 'xMidYMin slice',
    fill: 'none',
    'aria-hidden': 'true',
    focusable: 'false'
  });

  const defs = el('defs');
  if (isDark) {
    addLinearGrad(defs, 'kyTbCanopyWashD', '0%', '0%', '0%', '100%', [
      ['0%', '#091020', 0.72],
      ['65%', '#131d36', 0.28],
      ['100%', '#131d36', 0]
    ]);
  } else {
    addLinearGrad(defs, 'kyTbCanopyWashL', '0%', '0%', '0%', '100%', [
      ['0%', '#f6d5e0', 0.62],
      ['58%', '#fbe8ef', 0.22],
      ['100%', '#fbe8ef', 0]
    ]);
  }
  svg.appendChild(defs);

  // Soft continuous top-edge botanical wash so the canopy reads thick & uninterrupted
  svg.appendChild(
    el('rect', {
      x: 0,
      y: 0,
      width: 1920,
      height: 15,
      fill: isDark ? 'url(#kyTbCanopyWashD)' : 'url(#kyTbCanopyWashL)'
    })
  );

  const gBack = el('g');
  const gBranch = el('g');
  const gFront = el('g');

  // Continuous gnarled main cherrywood bough + secondary weaving twig across full 1920px
  let mainD = 'M-10 3.2';
  let subD = 'M-10 7.6';
  let rimD = 'M-10 2.2';
  for (let x = 0; x <= 1940; x += 56) {
    const cy1 = 1.2 + rng() * 8.2;
    const cy2 = 2.2 + rng() * 9.0;
    const nx = x + 56;
    const ny = 2.6 + rng() * 6.4;
    mainD += ` C${x + 19} ${cy1.toFixed(1)}, ${x + 38} ${cy2.toFixed(1)}, ${nx} ${ny.toFixed(1)}`;
    subD += ` C${x + 16} ${(cy2 + 2.6).toFixed(1)}, ${x + 40} ${(cy1 + 1.8).toFixed(1)}, ${nx} ${(ny + 2.6).toFixed(1)}`;
    rimD += ` C${x + 19} ${(cy1 - 0.85).toFixed(1)}, ${x + 38} ${(cy2 - 0.85).toFixed(1)}, ${nx} ${(ny - 0.85).toFixed(1)}`;
  }

  gBranch.appendChild(
    el('path', {
      d: mainD,
      stroke: isDark ? '#151e34' : '#4b2a21',
      'stroke-width': isDark ? 3.8 : 4.0,
      'stroke-linecap': 'round'
    })
  );
  gBranch.appendChild(
    el('path', {
      d: subD,
      stroke: isDark ? '#2c3d62' : '#734435',
      'stroke-width': 2.1,
      'stroke-linecap': 'round',
      opacity: 0.94
    })
  );
  gBranch.appendChild(
    el('path', {
      d: rimD,
      stroke: isDark ? '#e2bc6d' : '#c68d72',
      'stroke-width': isDark ? 1.15 : 0.95,
      'stroke-linecap': 'round',
      opacity: isDark ? 0.82 : 0.62
    })
  );

  // Dense, organic, non-repeating clusters of twigs, spring leaves, buds & 3-tier sakura blossoms
  const lightPalette = [
    { fill: '#f6a8c0', inner: '#c94c6f', stroke: '#9b3d59' },
    { fill: '#ffd4e3', inner: '#de6589', stroke: '#ab4a68' },
    { fill: '#fff0f5', inner: '#e26f90', stroke: '#b35370' },
    { fill: '#f9bed0', inner: '#d2567a', stroke: '#9e405d' }
  ];
  const darkPalette = [
    { fill: '#b8c5e2', inner: '#e6ae4c', stroke: '#d6b064' },
    { fill: '#dfe6f7', inner: '#f7c564', stroke: '#e8c474' },
    { fill: '#97a6c8', inner: '#d99e44', stroke: '#c7a25c' }
  ];

  let x = 12;
  while (x < 1912) {
    const step = 21 + rng() * 17;
    const yBase = 2.6 + rng() * 8.2;

    // Offshoot twig
    if (rng() > 0.28) {
      const dir = rng() > 0.5 ? 1 : -1;
      const tx = x + dir * (13 + rng() * 16);
      const ty = Math.min(21, yBase + 6.5 + rng() * 6.5);
      gBranch.appendChild(
        el('path', {
          d: `M${x.toFixed(1)} ${yBase.toFixed(1)} Q${((x + tx) * 0.5).toFixed(1)} ${(yBase + 4.2).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`,
          stroke: isDark ? '#32456c' : '#6b3e30',
          'stroke-width': 1.3,
          'stroke-linecap': 'round'
        })
      );
      if (isDark) {
        gBranch.appendChild(
          el('path', {
            d: `M${x.toFixed(1)} ${(yBase - 0.6).toFixed(1)} Q${((x + tx) * 0.5).toFixed(1)} ${(yBase + 3.4).toFixed(1)} ${tx.toFixed(1)} ${(ty - 0.6).toFixed(1)}`,
            stroke: '#deb868',
            'stroke-width': 0.6,
            opacity: 0.68
          })
        );
      }
      if (rng() > 0.36) {
        appendBud(gFront, tx, ty, dir > 0 ? 126 + rng() * 28 : -126 - rng() * 28, 0.82 + rng() * 0.32, isDark);
      }
    }

    // Back-layer matcha leaves (denser in Light for crisp spring contrast)
    if (rng() > (isDark ? 0.42 : 0.22)) {
      appendSpringLeaf(gBack, x + (rng() - 0.5) * 14, yBase + 2.2, (rng() - 0.5) * 120 + 180, 0.82 + rng() * 0.38, isDark);
    }

    // Back-layer blossom
    const palB = isDark
      ? darkPalette[Math.floor(rng() * darkPalette.length)]
      : lightPalette[Math.floor(rng() * lightPalette.length)];
    appendTinySakura(
      gBack,
      x + (rng() - 0.5) * 10,
      yBase + (rng() - 0.3) * 4.5,
      5.0 + rng() * 2.6,
      rng() * 72,
      palB.fill,
      palB.inner,
      palB.stroke,
      isDark
    );

    // Front-layer focal blossom
    if (rng() > 0.16) {
      const palF = isDark
        ? darkPalette[Math.floor(rng() * darkPalette.length)]
        : lightPalette[Math.floor(rng() * lightPalette.length)];
      const fx = x + (rng() - 0.5) * 16;
      const fy = Math.min(19.5, yBase + 2.4 + rng() * 7.2);
      appendTinySakura(
        gFront,
        fx,
        fy,
        5.8 + rng() * 3.2,
        rng() * 72,
        palF.fill,
        palF.inner,
        palF.stroke,
        isDark
      );
    }

    // Occasional floating golden firefly in Dark mode
    if (isDark && rng() > 0.72) {
      const ffx = x + (rng() - 0.5) * 20;
      const ffy = 7 + rng() * 14;
      const ff = el('g', { class: `kyoto-tb-firefly kyoto-tb-ff-${(Math.floor(rng() * 3) % 3) + 1}` });
      ff.appendChild(el('circle', { cx: ffx.toFixed(1), cy: ffy.toFixed(1), r: 4.8, fill: '#f6c360', opacity: 0.30 }));
      ff.appendChild(el('circle', { cx: ffx.toFixed(1), cy: ffy.toFixed(1), r: 1.5, fill: '#fff5cf' }));
      gFront.appendChild(ff);
    }

    x += step;
  }

  svg.appendChild(gBack);
  svg.appendChild(gBranch);
  svg.appendChild(gFront);
  return svg;
}

/** Layer 2: Draped festival cord below topbar — Furin & Tanzaku (Light) / Mini Chochin & Fireflies (Dark). */
function buildTopbarSpanSvg(isDark: boolean): SVGSVGElement {
  const rng = createTopbarRng(isDark ? 20270229 : 20270209);
  const svg = el('svg', {
    class: `kyoto-topbar-span-svg ${isDark ? 'is-dark' : 'is-light'}`,
    viewBox: '0 0 1920 48',
    preserveAspectRatio: 'xMidYMin slice',
    fill: 'none',
    'aria-hidden': 'true',
    focusable: 'false'
  });

  const defs = el('defs');
  if (isDark) {
    addLinearGrad(defs, 'kyTbUnderGlow', '0%', '0%', '0%', '100%', [
      ['0%', '#f5ae4b', 0.22],
      ['48%', '#d87828', 0.08],
      ['100%', '#d87828', 0]
    ]);
    addRadialGrad(defs, 'kyTbMiniGlow', '50%', '50%', '50%', [
      ['0%', '#fff2c2', 0.96],
      ['38%', '#f29e3d', 0.54],
      ['74%', '#c85a1c', 0.18],
      ['100%', '#c85a1c', 0]
    ]);
    addRadialGrad(defs, 'kyTbMiniBody', '50%', '46%', '56%', [
      ['0%', '#fff8dc', 1],
      ['46%', '#f5b24e', 1],
      ['86%', '#c85c22', 1],
      ['100%', '#7a2f12', 1]
    ]);
  } else {
    addLinearGrad(defs, 'kyTbFurinGlass', '15%', '0%', '85%', '100%', [
      ['0%', '#ffffff', 0.96],
      ['40%', '#c4ece6', 0.92],
      ['80%', '#f5b8cd', 0.94],
      ['100%', '#de8ea9', 0.96]
    ]);
    addLinearGrad(defs, 'kyTbTanzakuCream', '0%', '0%', '0%', '100%', [
      ['0%', '#fffaf0', 0.98],
      ['100%', '#f2d9be', 0.96]
    ]);
    addLinearGrad(defs, 'kyTbTanzakuPink', '0%', '0%', '0%', '100%', [
      ['0%', '#ffe8f0', 0.98],
      ['100%', '#f2b1c6', 0.96]
    ]);
    addLinearGrad(defs, 'kyTbTanzakuMatcha', '0%', '0%', '0%', '100%', [
      ['0%', '#eef7ef', 0.98],
      ['100%', '#c7e0ca', 0.96]
    ]);
  }
  svg.appendChild(defs);

  // Dark mode: subtle warm amber light reflection cast along underside of topbar
  if (isDark) {
    svg.appendChild(el('rect', { x: 0, y: 0, width: 1920, height: 11, fill: 'url(#kyTbUnderGlow)' }));
  }

  // Scalloped asymmetric festival cord across 1920px (12 organic swags, varying dip 11..15.5px)
  const swagCount = 12;
  const swagW = 1920 / swagCount;
  const anchors: Array<{ x: number; y: number }> = [];
  const dips: Array<{ x: number; y: number }> = [];
  let cordD = 'M0 2';
  let hiD = 'M0 1.2';

  for (let i = 0; i < swagCount; i++) {
    const x0 = i * swagW;
    const x1 = (i + 1) * swagW;
    const xm = (x0 + x1) * 0.5 + (rng() - 0.5) * 14;
    const dip = 11.2 + rng() * 4.2;
    cordD += ` Q${xm.toFixed(1)} ${(dip * 1.42).toFixed(1)} ${x1.toFixed(1)} 2`;
    hiD += ` Q${xm.toFixed(1)} ${(dip * 1.42 - 0.9).toFixed(1)} ${x1.toFixed(1)} 1.2`;
    anchors.push({ x: x0, y: 2 });
    dips.push({ x: xm, y: dip * 0.76 });
  }

  if (isDark) {
    svg.appendChild(
      el('path', {
        d: cordD,
        stroke: '#f0a244',
        'stroke-width': 6.5,
        opacity: 0.11,
        'stroke-linecap': 'round'
      })
    );
  }

  svg.appendChild(
    el('path', {
      d: cordD,
      stroke: isDark ? '#2b395a' : '#b83c2e',
      'stroke-width': isDark ? 2.0 : 2.1,
      'stroke-linecap': 'round'
    })
  );
  svg.appendChild(
    el('path', {
      d: hiD,
      stroke: isDark ? '#e0b760' : '#f2bd90',
      'stroke-width': 0.9,
      'stroke-dasharray': isDark ? '5 4' : 'none',
      opacity: isDark ? 0.78 : 0.72,
      'stroke-linecap': 'round'
    })
  );

  // Knot / resting sakura petals along the cord
  for (let i = 1; i < anchors.length; i++) {
    const a = anchors[i];
    if (isDark) {
      svg.appendChild(el('circle', { cx: a.x.toFixed(1), cy: 2.5, r: 2.3, fill: '#e0b760', stroke: '#1f2942', 'stroke-width': 0.65 }));
    } else {
      svg.appendChild(el('circle', { cx: a.x.toFixed(1), cy: 2.5, r: 2.5, fill: '#c84234', stroke: '#edd088', 'stroke-width': 0.75 }));
      // Perched sakura petal on cord
      const px = a.x + (i % 2 === 0 ? -18 : 14) + (rng() - 0.5) * 12;
      const py = 5.2 + rng() * 3.8;
      svg.appendChild(
        el('path', {
          d: `M${px.toFixed(1)} ${py.toFixed(1)} C${(px + 3.8).toFixed(1)} ${(py - 2.8).toFixed(1)}, ${(px + 7.6).toFixed(1)} ${(py - 1.4).toFixed(1)}, ${(px + 8.0).toFixed(1)} ${(py + 1.4).toFixed(1)} C${(px + 5.2).toFixed(1)} ${(py + 3.2).toFixed(1)}, ${(px + 2.0).toFixed(1)} ${(py + 2.5).toFixed(1)}, ${px.toFixed(1)} ${py.toFixed(1)} Z`,
          fill: i % 2 === 0 ? '#ffd0e1' : '#fff0f6',
          stroke: '#b85a77',
          'stroke-width': 0.48
        })
      );
    }
  }

  // Hanging charms at swag midpoints (skip extreme edges where corner pendants live)
  for (let i = 0; i < dips.length; i++) {
    const d = dips[i];
    if (d.x < 96 || d.x > 1824) continue;
    const phaseCls = `kyoto-tb-sway-${(i % 3) + 1}`;
    const host = el('g', { transform: `translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})` });
    const swayG = el('g', { class: `kyoto-tb-charm ${phaseCls}` });

    if (isDark) {
      if (i % 2 === 0) {
        // Miniature glowing amber Chochin lantern (enlarged ~1.18x for luminous presence)
        const breathCls = `kyoto-tb-breathe-${(i % 3) + 1}`;
        swayG.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 5.5, stroke: '#e0b760', 'stroke-width': 1.0 }));
        swayG.appendChild(
          el('circle', {
            cx: 0,
            cy: 13.5,
            r: 17,
            fill: 'url(#kyTbMiniGlow)',
            class: breathCls
          })
        );
        swayG.appendChild(el('rect', { x: -4.0, y: 5.2, width: 8.0, height: 2.0, rx: 0.7, fill: '#101626', stroke: '#e0b760', 'stroke-width': 0.55 }));
        swayG.appendChild(
          el('ellipse', {
            cx: 0,
            cy: 13.5,
            rx: 6.3,
            ry: 7.4,
            fill: 'url(#kyTbMiniBody)',
            stroke: '#f4cc7c',
            'stroke-width': 0.65
          })
        );
        swayG.appendChild(el('path', { d: 'M-5.7 10.6 Q0 12.2 5.7 10.6 M-6.1 13.8 Q0 15.4 6.1 13.8 M-5.4 16.9 Q0 18.2 5.4 16.9', stroke: '#6c2a10', 'stroke-width': 0.5, opacity: 0.58 }));
        swayG.appendChild(el('rect', { x: -3.5, y: 20.2, width: 7.0, height: 1.8, rx: 0.6, fill: '#101626', stroke: '#e0b760', 'stroke-width': 0.55 }));
        swayG.appendChild(el('line', { x1: 0, y1: 22.0, x2: 0, y2: 27.5, stroke: '#e2b154', 'stroke-width': 1.25, 'stroke-linecap': 'round' }));
      } else {
        // Antique-gold knot + silk tassel + orbiting firefly
        swayG.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 6.5, stroke: '#d8b266', 'stroke-width': 0.95 }));
        swayG.appendChild(el('circle', { cx: 0, cy: 7.8, r: 2.4, fill: '#ecc472', stroke: '#3a2c16', 'stroke-width': 0.5 }));
        swayG.appendChild(el('path', { d: 'M-1.7 10 L0 19 L1.7 10 Z', fill: '#d29c46', opacity: 0.92 }));
        const ff = el('g', { class: `kyoto-tb-firefly kyoto-tb-ff-${(i % 3) + 1}` });
        ff.appendChild(el('circle', { cx: 12, cy: 11, r: 4.8, fill: '#f6c360', opacity: 0.34 }));
        ff.appendChild(el('circle', { cx: 12, cy: 11, r: 1.5, fill: '#fff8d4' }));
        swayG.appendChild(ff);
      }
    } else {
      if (i % 2 === 0) {
        // Enlarged glass Furin wind chime + vivid Tanzaku paper strip
        swayG.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 4.6, stroke: '#b83c2e', 'stroke-width': 1.05 }));
        swayG.appendChild(
          el('path', {
            d: 'M-7.4 13.2 C-7.4 6.8, -4.1 4.2, 0 4.2 C4.1 4.2, 7.4 6.8, 7.4 13.2 Q0 15.0 -7.4 13.2 Z',
            fill: 'url(#kyTbFurinGlass)',
            stroke: '#708e8c',
            'stroke-width': 0.85
          })
        );
        // Painted sakura motif inside glass + crisp specular arc
        swayG.appendChild(el('circle', { cx: 2.0, cy: 9.6, r: 1.8, fill: '#e66c90', opacity: 0.82 }));
        swayG.appendChild(el('circle', { cx: 3.4, cy: 10.6, r: 1.1, fill: '#f7a5bd', opacity: 0.85 }));
        swayG.appendChild(el('path', { d: 'M-4.6 10.8 C-4.4 7.8, -2.6 6.2, -1.0 5.9', stroke: '#ffffff', 'stroke-width': 1.4, 'stroke-linecap': 'round', opacity: 0.95 }));
        // Clapper string + colored Tanzaku paper strip
        swayG.appendChild(el('line', { x1: 0, y1: 13.8, x2: 0, y2: 17.5, stroke: '#b83c2e', 'stroke-width': 0.85 }));
        const tanzakuFill =
          i % 6 === 0 ? 'url(#kyTbTanzakuCream)' : i % 6 === 2 ? 'url(#kyTbTanzakuPink)' : 'url(#kyTbTanzakuMatcha)';
        swayG.appendChild(
          el('rect', {
            x: -3.2,
            y: 17.2,
            width: 6.4,
            height: 14.5,
            rx: 0.8,
            fill: tanzakuFill,
            stroke: '#a87c60',
            'stroke-width': 0.65
          })
        );
        // Delicate ink brushwork + vermilion hanko seal on tanzaku
        swayG.appendChild(el('line', { x1: 0, y1: 19.6, x2: 0, y2: 26.8, stroke: '#5c4238', 'stroke-width': 0.72, 'stroke-dasharray': '2.0 1.4', opacity: 0.78 }));
        swayG.appendChild(el('rect', { x: -1.4, y: 28.0, width: 2.8, height: 2.1, rx: 0.35, fill: '#c84234', opacity: 0.9 }));
      } else {
        // Hanging sakura cluster + vermilion mizuhiki knot + bud + occasional drifting petal
        swayG.appendChild(el('line', { x1: 0, y1: 0, x2: 0, y2: 5.5, stroke: '#b83c2e', 'stroke-width': 0.95 }));
        swayG.appendChild(el('circle', { cx: 0, cy: 5.8, r: 1.9, fill: '#c84234', stroke: '#edd088', 'stroke-width': 0.55 }));
        appendSpringLeaf(swayG, -2.5, 11, -135, 0.72, false);
        appendTinySakura(swayG, 0, 11.2, 6.2, i * 23, '#ffd2e2', '#d45276', '#9e3e5b', false);
        appendTinySakura(swayG, 5.4, 15.8, 4.2, i * 37, '#fff2f7', '#e67494', '#b25270', false);
        appendBud(swayG, -4.4, 17.5, -150, 0.85, false);
        if (i === 3 || i === 9) {
          const drift = el('path', {
            class: i === 3 ? 'kyoto-tb-petal-drift is-a' : 'kyoto-tb-petal-drift is-b',
            d: 'M-2.6 15 C0.8 12.2, 4.4 13.4, 4.6 16.4 C2.2 18.2, -0.8 17.4, -2.6 15 Z',
            fill: '#ffc8dc',
            stroke: '#b85a77',
            'stroke-width': 0.42
          });
          swayG.appendChild(drift);
        }
      }
    }

    host.appendChild(swayG);
    svg.appendChild(host);
  }

  return svg;
}

/** Layer 3: Sculpted Corner Hanging Focal Cluster (84x108) — Paper Lantern + Sakura Branch tucked cleanly in outer margin. */
function buildTopbarCornerPendantSvg(side: 'left' | 'right', isDark: boolean): SVGSVGElement {
  const isRight = side === 'right';
  const uid = `kyTbP_${isDark ? 'd' : 'l'}_${side}_`;
  const svg = el('svg', {
    class: `kyoto-topbar-pendant is-${side} ${isDark ? 'is-dark' : 'is-light'}`,
    viewBox: '0 0 84 108',
    width: 84,
    height: 108,
    preserveAspectRatio: isRight ? 'xMaxYMin meet' : 'xMinYMin meet',
    fill: 'none',
    'aria-hidden': 'true',
    focusable: 'false'
  });

  const defs = el('defs');
  if (isDark) {
    addRadialGrad(defs, uid + 'halo', '50%', '50%', '50%', [
      ['0%', '#ffefba', 0.90],
      ['36%', '#f29f3e', 0.48],
      ['68%', '#c2521a', 0.18],
      ['100%', '#c2521a', 0]
    ]);
    addRadialGrad(defs, uid + 'body', '50%', '46%', '56%', [
      ['0%', '#fff9de', 1],
      ['38%', '#fac460', 1],
      ['76%', '#da7028', 1],
      ['100%', '#782a10', 1]
    ]);
  } else {
    addRadialGrad(defs, uid + 'halo', '50%', '50%', '50%', [
      ['0%', '#fff6f2', 0.78],
      ['52%', '#f9c2d6', 0.36],
      ['100%', '#f9c2d6', 0]
    ]);
    addRadialGrad(defs, uid + 'body', '42%', '38%', '60%', [
      ['0%', '#ffffff', 1],
      ['40%', '#ffedf4', 1],
      ['76%', '#f5b8cd', 1],
      ['100%', '#d4849e', 1]
    ]);
  }
  svg.appendChild(defs);

  const sway = el('g', {
    class: `kyoto-pendant-sway ${isRight ? 'kyoto-sway-right' : 'kyoto-sway-left'}`
  });
  const inner = el('g', isRight ? { transform: 'translate(84 0) scale(-1 1)' } : undefined);

  // Curved cherrywood branch framing the corner & embracing the lantern (lantern centered at cx=33)
  inner.appendChild(
    el('path', {
      d: 'M-4 3 C14 3, 28 9, 41 17 C53 24, 65 21, 76 12',
      stroke: isDark ? '#182238' : '#4e2b22',
      'stroke-width': 3.4,
      'stroke-linecap': 'round'
    })
  );
  inner.appendChild(
    el('path', {
      d: 'M10 7 C6 22, 8 39, 14 54 C17 62, 15 70, 11 76',
      stroke: isDark ? '#2a3a5e' : '#6c4032',
      'stroke-width': 2.1,
      'stroke-linecap': 'round'
    })
  );
  if (isDark) {
    inner.appendChild(
      el('path', {
        d: 'M-4 2.2 C14 2.2, 28 8.2, 41 16.2 C53 23.2, 65 20.2, 76 11.2',
        stroke: '#e2bc6d',
        'stroke-width': 1.0,
        opacity: 0.78,
        'stroke-linecap': 'round'
      })
    );
  }

  // Hanging brass/vermilion silk cord & bail handle centered at cx=34
  const cx = 34;
  inner.appendChild(el('line', { x1: cx, y1: 0, x2: cx, y2: 19, stroke: isDark ? '#e0b760' : '#b83c2e', 'stroke-width': 1.7 }));
  inner.appendChild(el('path', { d: `M${cx - 6.5} 23 A6.5 6.5 0 0 1 ${cx + 6.5} 23`, stroke: isDark ? '#ecc778' : '#c08c44', 'stroke-width': 1.4, fill: 'none' }));

  // Ambient halo behind lantern
  inner.appendChild(
    el('circle', {
      cx,
      cy: 47,
      r: isDark ? 32 : 26,
      fill: `url(#${uid}halo)`,
      class: isDark ? 'kyoto-tb-breathe-1' : undefined
    })
  );

  // Top carved lacquer collar
  inner.appendChild(
    el('rect', {
      x: cx - 11.5,
      y: 22,
      width: 23,
      height: 5.0,
      rx: 2.1,
      fill: isDark ? '#0e1422' : '#7a2b22',
      stroke: isDark ? '#e0b760' : '#dfb062',
      'stroke-width': 1.0
    })
  );

  // Sculpted Chochin lantern body
  inner.appendChild(
    el('ellipse', {
      cx,
      cy: 47,
      rx: 17.5,
      ry: 21.5,
      fill: `url(#${uid}body)`,
      stroke: isDark ? '#f4cc7c' : '#b8627d',
      'stroke-width': 1.1
    })
  );

  // Horizontal bamboo ribs following lantern curvature
  const ribYs = [33, 40, 47, 54, 61];
  for (let r = 0; r < ribYs.length; r++) {
    const ry = ribYs[r];
    const halfW = Math.sqrt(Math.max(0.05, 1 - Math.pow((ry - 47) / 21.5, 2))) * 17.2;
    inner.appendChild(
      el('path', {
        d: `M${(cx - halfW).toFixed(1)} ${ry} Q${cx} ${(ry + 3.0).toFixed(1)} ${(cx + halfW).toFixed(1)} ${ry}`,
        stroke: isDark ? '#6a280e' : '#aa5872',
        'stroke-width': 0.85,
        opacity: isDark ? 0.58 : 0.48
      })
    );
  }

  // Warm wick core (Dark) or painted sakura crest (Light)
  if (isDark) {
    inner.appendChild(el('ellipse', { cx, cy: 48, rx: 6.2, ry: 10.2, fill: '#fff8dc', opacity: 0.62, class: 'kyoto-tb-breathe-2' }));
  } else {
    appendTinySakura(inner, cx, 46.5, 5.4, 16, '#f49bb7', '#c24365', '#993a56', false);
  }

  // Bottom carved collar
  inner.appendChild(
    el('rect', {
      x: cx - 10,
      y: 66.5,
      width: 20,
      height: 4.8,
      rx: 1.9,
      fill: isDark ? '#0e1422' : '#7a2b22',
      stroke: isDark ? '#e0b760' : '#dfb062',
      'stroke-width': 1.0
    })
  );

  // Silk tassel hanging below collar
  inner.appendChild(el('circle', { cx, cy: 74.2, r: 2.6, fill: isDark ? '#ecc472' : '#c84234', stroke: isDark ? '#4a3214' : '#edd088', 'stroke-width': 0.75 }));
  inner.appendChild(
    el('path', {
      d: `M${cx - 1.8} 76.6 L${cx - 3.6} 96 Q${cx} 99 ${cx + 3.6} 96 L${cx + 1.8} 76.6 Z`,
      fill: isDark ? '#d09a42' : '#c23f32',
      opacity: 0.94
    })
  );
  inner.appendChild(
    el('path', {
      d: `M${cx - 0.6} 77.6 L${cx - 0.9} 95 M${cx + 0.7} 77.6 L${cx + 1.0} 95`,
      stroke: isDark ? '#f8dc92' : '#f4be90',
      'stroke-width': 0.65,
      opacity: 0.80
    })
  );

  // Embracing sakura blossoms, spring leaves & buds hugging the lantern
  appendSpringLeaf(inner, 18, 14, -46, 0.96, isDark);
  appendSpringLeaf(inner, 57, 21, 44, 0.88, isDark);
  appendSpringLeaf(inner, 12, 42, -70, 0.86, isDark);

  appendTinySakura(inner, 19, 20, 7.8, -14, isDark ? '#dfe6f7' : '#fff1f6', isDark ? '#f7c564' : '#de6387', isDark ? '#e6c070' : '#a84564', isDark);
  appendTinySakura(inner, 11, 35, 6.4, 24, isDark ? '#b8c5e2' : '#fbc8da', isDark ? '#e6ae4c' : '#cf5277', isDark ? '#d4ae60' : '#9c3e5b', isDark);
  appendTinySakura(inner, 58, 19, 6.8, 10, isDark ? '#dfe6f7' : '#ffd8e6', isDark ? '#f7c564' : '#de6387', isDark ? '#e6c070' : '#a84564', isDark);
  appendTinySakura(inner, 49, 26, 4.6, -24, isDark ? '#b8c5e2' : '#fff2f7', isDark ? '#e6ae4c' : '#e67494', isDark ? '#d4ae60' : '#b25270', isDark);
  appendBud(inner, 12, 66, 162, 0.94, isDark);
  appendBud(inner, 66, 14, 70, 0.86, isDark);

  if (isDark) {
    const ffs = [
      { x: 14, y: 56, c: 'kyoto-tb-ff-1' },
      { x: 60, y: 45, c: 'kyoto-tb-ff-2' },
      { x: 54, y: 76, c: 'kyoto-tb-ff-3' }
    ];
    for (const f of ffs) {
      const g = el('g', { class: `kyoto-tb-firefly ${f.c}` });
      g.appendChild(el('circle', { cx: f.x, cy: f.y, r: 5.5, fill: '#f6c360', opacity: 0.34 }));
      g.appendChild(el('circle', { cx: f.x, cy: f.y, r: 1.65, fill: '#fff8d4' }));
      inner.appendChild(g);
    }
  } else {
    // Light mode: tiny gold temple bell charm tucked on the inner branch
    inner.appendChild(el('line', { x1: 60, y1: 22, x2: 60, y2: 31, stroke: '#b83c2e', 'stroke-width': 0.9 }));
    inner.appendChild(el('circle', { cx: 60, cy: 33.8, r: 3.3, fill: '#f4d07c', stroke: '#966824', 'stroke-width': 0.7 }));
    inner.appendChild(el('line', { x1: 57.6, y1: 35.0, x2: 62.4, y2: 35.0, stroke: '#845618', 'stroke-width': 0.65 }));
  }

  sway.appendChild(inner);
  svg.appendChild(sway);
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

  // Light Mode Layer: Sakura canopy + Red cord with Furin & Tanzaku + 2 Paper Lantern corners
  const lightLayer = document.createElement('div');
  lightLayer.className = 'kyoto-topbar-layer kyoto-decor-light';

  const ltCanopy = document.createElement('div');
  ltCanopy.className = 'kyoto-topbar-canopy';
  ltCanopy.appendChild(buildTopbarCanopySvg(false));
  lightLayer.appendChild(ltCanopy);

  const ltSpan = document.createElement('div');
  ltSpan.className = 'kyoto-topbar-span';
  ltSpan.appendChild(buildTopbarSpanSvg(false));
  lightLayer.appendChild(ltSpan);

  lightLayer.appendChild(buildTopbarCornerPendantSvg('left', false));
  lightLayer.appendChild(buildTopbarCornerPendantSvg('right', false));

  // Dark Mode Layer: Moonlit gold-rimmed sakura canopy + Glowing Chochin cord + 2 Festival Lantern corners
  const darkLayer = document.createElement('div');
  darkLayer.className = 'kyoto-topbar-layer kyoto-decor-dark';

  const dkCanopy = document.createElement('div');
  dkCanopy.className = 'kyoto-topbar-canopy is-dark';
  dkCanopy.appendChild(buildTopbarCanopySvg(true));
  darkLayer.appendChild(dkCanopy);

  const dkSpan = document.createElement('div');
  dkSpan.className = 'kyoto-topbar-span is-dark';
  dkSpan.appendChild(buildTopbarSpanSvg(true));
  darkLayer.appendChild(dkSpan);

  darkLayer.appendChild(buildTopbarCornerPendantSvg('left', true));
  darkLayer.appendChild(buildTopbarCornerPendantSvg('right', true));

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

/* --------------------------------------------------------------------------
   8. BLOCK & CARD ART DIORAMAS (HERO, RESUME, 6 TOPIC VIGNETTES, SUBJECT)
   Harnesses real painterly WebP artworks via CSS vars (--kyoto-art-*-url)
   layered with crisp pure-DOM SVG cultural craftsmanship (zero <filter>).
   -------------------------------------------------------------------------- */
let kyBlockUidSeq = 0;

function nextKyUid(prefix: string): string {
  return `${prefix}${++kyBlockUidSeq}_`;
}

function appendMicroSakura(
  parent: SVGElement,
  cx: number,
  cy: number,
  r: number,
  fill: string,
  innerFill: string,
  rot = 0,
  opacity = 0.9
): void {
  appendSakuraBlossom(parent, cx, cy, r, {
    fill,
    innerFill,
    stroke: '#aa667a',
    strokeWidth: 0.45,
    strokeOpacity: 0.34,
    rotation: rot,
    opacity
  });
}

function appendGoldDiamond(parent: SVGElement, cx: number, cy: number, r: number, fill: string, opacity = 0.85): void {
  parent.appendChild(el('path', {
    d: `M${cx} ${cy - r} L${cx + r * 0.72} ${cy} L${cx} ${cy + r} L${cx - r * 0.72} ${cy} Z`,
    fill,
    opacity
  }));
}

function appendSparkStar(parent: SVGElement, cx: number, cy: number, r: number, fill: string, opacity = 0.85): void {
  const ir = r * 0.24;
  parent.appendChild(el('path', {
    d: `M${cx} ${cy - r} Q${cx + ir} ${cy - ir} ${cx + r} ${cy} Q${cx + ir} ${cy + ir} ${cx} ${cy + r} Q${cx - ir} ${cy + ir} ${cx - r} ${cy} Q${cx - ir} ${cy - ir} ${cx} ${cy - r} Z`,
    fill,
    opacity
  }));
}

export function createKyotoHeroCardArt(): HTMLDivElement {
  const uid = nextKyUid('kyHeroCard_');
  const wrap = document.createElement('div');
  wrap.className = 'kyoto-block-art kyoto-hero-art';
  wrap.setAttribute('aria-hidden', 'true');

  const backdrop = document.createElement('div');
  backdrop.className = 'kyoto-art-backdrop is-hero';
  wrap.appendChild(backdrop);

  const svg = el('svg', {
    class: 'kyoto-art-fg',
    viewBox: '0 0 260 180',
    preserveAspectRatio: 'xMaxYMin meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, `${uid}lanGlow`, '50%', '50%', '50%', [
    ['0%', '#fff5c8', 0.88],
    ['42%', '#e99d4a', 0.34],
    ['100%', '#e99d4a', 0]
  ]);
  addLinearGrad(defs, `${uid}lanBody`, '0%', '0%', '0%', '100%', [
    ['0%', '#f6b868'],
    ['55%', '#dc6e44'],
    ['100%', '#a83c2c']
  ]);
  svg.appendChild(defs);

  // Light: Gilded Fusuma/Kumiko arch + articulated sakura bough + drifting petals
  const lt = el('g', { class: 'kyoto-decor-light' });
  lt.appendChild(el('path', {
    d: 'M86 6 H254 V154',
    fill: 'none',
    stroke: '#b98a46',
    'stroke-width': 1.2,
    opacity: 0.72
  }));
  lt.appendChild(el('path', {
    d: 'M118 12 H248 V126 M148 6 L254 112 M186 6 L254 74 M218 6 L254 42',
    fill: 'none',
    stroke: '#b98a46',
    'stroke-width': 0.72,
    opacity: 0.38
  }));
  appendTaperedBranch(
    lt,
    'M260 22 C218 28 178 44 134 72 C146 60 182 40 220 26 C236 20 250 18 260 16 Z',
    '#734e41',
    { stroke: '#523429', strokeWidth: 0.45, strokeOpacity: 0.38 }
  );
  appendTaperedBranch(
    lt,
    'M208 42 C192 58 178 72 162 86 C174 72 186 58 202 44 Z',
    '#7d5648'
  );
  [
    [226, 28, 9.2, 12], [202, 36, 8.2, 48], [176, 52, 7.6, 24],
    [152, 66, 6.8, 70], [190, 62, 6.2, 15], [166, 80, 5.4, 96]
  ].forEach(([cx, cy, r, rot], i) => {
    appendMicroSakura(lt, cx, cy, r, i % 2 === 0 ? '#ffe6ef' : '#f7bfd0', '#de7a98', rot, 0.90);
  });
  // Drifting loose petals
  const petals = el('g', { class: 'kyoto-petal-drift' });
  [
    [122, 92, -24], [142, 118, 30], [212, 98, -14], [104, 54, 18]
  ].forEach(([px, py, rot]) => {
    petals.appendChild(el('ellipse', {
      cx: px, cy: py, rx: 4.2, ry: 2.2,
      transform: `rotate(${rot} ${px} ${py})`,
      fill: '#f7c2d2', opacity: 0.78
    }));
  });
  lt.appendChild(petals);
  appendGoldDiamond(lt, 240, 20, 6.2, '#b94e3e', 0.78);
  svg.appendChild(lt);

  // Dark: Antique-gold Kumiko frame + glowing Chōchin lantern + swaying tassel + embers
  const dk = el('g', { class: 'kyoto-decor-dark' });
  dk.appendChild(el('path', {
    d: 'M82 6 H254 V156',
    fill: 'none',
    stroke: '#c7a56c',
    'stroke-width': 1.25,
    opacity: 0.78
  }));
  dk.appendChild(el('path', {
    d: 'M116 12 H248 V128 M152 6 L254 108 M192 6 L254 68',
    fill: 'none',
    stroke: '#c7a56c',
    'stroke-width': 0.72,
    opacity: 0.42
  }));
  // Hanging Chōchin lantern with swaying tassel
  dk.appendChild(el('line', { x1: 214, y1: 6, x2: 214, y2: 34, stroke: '#d89b57', 'stroke-width': 1.25, opacity: 0.88 }));
  dk.appendChild(el('circle', { cx: 214, cy: 56, r: 34, fill: `url(#${uid}lanGlow)`, class: 'kyoto-lantern-glow' }));
  dk.appendChild(el('ellipse', { cx: 214, cy: 56, rx: 14, ry: 18, fill: `url(#${uid}lanBody)`, stroke: '#5d261a', 'stroke-width': 1.0 }));
  [47, 56, 65].forEach((ry) => {
    dk.appendChild(el('path', { d: `M201 ${ry} Q214 ${ry + 3} 227 ${ry}`, fill: 'none', stroke: '#762e1e', 'stroke-width': 0.7, opacity: 0.56 }));
  });
  dk.appendChild(el('rect', { x: 207, y: 36, width: 14, height: 4, rx: 1.5, fill: '#2c1b15', stroke: '#c7a56c', 'stroke-width': 0.6 }));
  dk.appendChild(el('rect', { x: 207, y: 72, width: 14, height: 4, rx: 1.5, fill: '#2c1b15', stroke: '#c7a56c', 'stroke-width': 0.6 }));
  const tassel = el('g', { class: 'kyoto-tassel-sway', style: 'transform-origin: 214px 76px;' });
  tassel.appendChild(el('line', { x1: 214, y1: 76, x2: 214, y2: 98, stroke: '#d89b57', 'stroke-width': 1.5 }));
  tassel.appendChild(el('path', { d: 'M210 98 L218 98 L216 110 L212 110 Z', fill: '#d89b57', opacity: 0.86 }));
  dk.appendChild(tassel);
  // Subtle moon-tinted night sakura accent
  appendMicroSakura(dk, 174, 34, 6.2, '#e2a4b8', '#b86c86', 22, 0.54);
  appendMicroSakura(dk, 158, 46, 4.8, '#e2a4b8', '#b86c86', 64, 0.44);
  const embers = el('g', { class: 'kyoto-ember-float' });
  [
    [134, 88, 2.0], [164, 112, 1.6], [190, 82, 1.8], [238, 96, 1.9], [146, 28, 1.5]
  ].forEach(([ex, ey, er]) => {
    embers.appendChild(el('circle', { cx: ex, cy: ey, r: er, fill: '#f6d690', opacity: 0.82 }));
  });
  appendSparkStar(embers, 178, 20, 6.4, '#f6d690', 0.86);
  dk.appendChild(embers);
  appendGoldDiamond(dk, 240, 20, 6.0, '#f2cf86', 0.86);
  svg.appendChild(dk);

  wrap.appendChild(svg);
  return wrap;
}

export function createKyotoResumeArt(): HTMLDivElement {
  const uid = nextKyUid('kyRes_');
  const wrap = document.createElement('div');
  wrap.className = 'kyoto-block-art kyoto-resume-art';
  wrap.setAttribute('aria-hidden', 'true');

  const backdrop = document.createElement('div');
  backdrop.className = 'kyoto-art-backdrop is-resume';
  wrap.appendChild(backdrop);

  const svg = el('svg', {
    class: 'kyoto-art-fg',
    viewBox: '0 0 240 96',
    preserveAspectRatio: 'xMaxYMid slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, `${uid}glow`, '50%', '50%', '50%', [
    ['0%', '#fff5c8', 0.88],
    ['48%', '#e99d4a', 0.30],
    ['100%', '#e99d4a', 0]
  ]);
  svg.appendChild(defs);

  // Light: trailing botanical sakura branch + red-gold Mizuhiki knot + drifting petals
  const lt = el('g', { class: 'kyoto-decor-light' });
  appendTaperedBranch(
    lt,
    'M240 12 C196 16 154 30 112 52 C132 38 172 22 214 14 Z',
    '#734e41',
    { stroke: '#523429', strokeWidth: 0.4, strokeOpacity: 0.35 }
  );
  [
    [196, 18, 7.6, 14], [172, 26, 6.8, 52], [142, 38, 6.4, 28], [120, 48, 5.2, 82]
  ].forEach(([cx, cy, r, rot], i) => {
    appendMicroSakura(lt, cx, cy, r, i % 2 === 0 ? '#ffe5ee' : '#f7bfd0', '#de7a98', rot, 0.90);
  });
  // Mizuhiki decorative crimson-gold ribbon knot
  lt.appendChild(el('path', {
    d: 'M210 38 C198 28 190 42 204 46 C218 50 226 36 210 38 Z',
    fill: 'none', stroke: '#b94e3e', 'stroke-width': 1.5, opacity: 0.78
  }));
  lt.appendChild(el('path', {
    d: 'M208 42 C202 36 202 48 214 48',
    fill: 'none', stroke: '#b98a46', 'stroke-width': 1.2, opacity: 0.85
  }));
  lt.appendChild(el('ellipse', { cx: 88, cy: 64, rx: 3.8, ry: 1.9, transform: 'rotate(-22 88 64)', fill: '#f4bac9', opacity: 0.78, class: 'kyoto-petal-drift' }));
  svg.appendChild(lt);

  // Dark: glowing Chōchin lantern + crescent moon + rising embers
  const dk = el('g', { class: 'kyoto-decor-dark' });
  dk.appendChild(el('path', { d: 'M126 12 Q180 6 238 14', fill: 'none', stroke: '#c7a56c', 'stroke-width': 0.8, opacity: 0.42 }));
  dk.appendChild(el('circle', { cx: 196, cy: 48, r: 28, fill: `url(#${uid}glow)`, class: 'kyoto-lantern-glow' }));
  dk.appendChild(el('line', { x1: 196, y1: 10, x2: 196, y2: 30, stroke: '#d89b57', 'stroke-width': 1.1 }));
  dk.appendChild(el('ellipse', { cx: 196, cy: 46, rx: 11, ry: 14, fill: '#e88b48', stroke: '#622719', 'stroke-width': 0.9 }));
  dk.appendChild(el('path', { d: 'M186 42 Q196 44 206 42 M186 49 Q196 51 206 49', fill: 'none', stroke: '#7c2e1c', 'stroke-width': 0.65, opacity: 0.56 }));
  dk.appendChild(el('rect', { x: 190, y: 29, width: 12, height: 3.5, rx: 1, fill: '#2a1a14' }));
  dk.appendChild(el('rect', { x: 190, y: 59, width: 12, height: 3.5, rx: 1, fill: '#2a1a14' }));
  const t2 = el('g', { class: 'kyoto-tassel-sway', style: 'transform-origin: 196px 62px;' });
  t2.appendChild(el('line', { x1: 196, y1: 62, x2: 196, y2: 78, stroke: '#d89b57', 'stroke-width': 1.2 }));
  t2.appendChild(el('circle', { cx: 196, cy: 79, r: 2.2, fill: '#f4cf86' }));
  dk.appendChild(t2);
  dk.appendChild(el('path', { d: 'M146 22 A11 11 0 1 0 158 36 A8.6 8.6 0 1 1 146 22 Z', fill: '#f4dca6', opacity: 0.72 }));
  const dkEmbers = el('g', { class: 'kyoto-ember-float' });
  dkEmbers.appendChild(el('circle', { cx: 112, cy: 62, r: 1.8, fill: '#f6d690', opacity: 0.76 }));
  dkEmbers.appendChild(el('circle', { cx: 162, cy: 68, r: 1.5, fill: '#f6d690', opacity: 0.66 }));
  dkEmbers.appendChild(el('circle', { cx: 224, cy: 32, r: 1.6, fill: '#f6d690', opacity: 0.70 }));
  appendSparkStar(dkEmbers, 128, 28, 5.0, '#f6d690', 0.78);
  dk.appendChild(dkEmbers);
  svg.appendChild(dk);

  wrap.appendChild(svg);
  return wrap;
}

export function createKyotoTopicArt(idx: number): HTMLDivElement {
  const variant = ((idx % 6) + 6) % 6;
  const uid = nextKyUid('kyTop_');
  const wrap = document.createElement('div');
  wrap.className = 'kyoto-block-art kyoto-topic-art';
  wrap.setAttribute('data-vignette', String(variant));
  wrap.setAttribute('aria-hidden', 'true');

  const svg = el('svg', {
    class: 'kyoto-topic-svg',
    viewBox: '0 0 108 108',
    preserveAspectRatio: 'xMaxYMin meet',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const defs = el('defs');
  addRadialGrad(defs, `${uid}glow`, '50%', '50%', '50%', [
    ['0%', '#ffe8a8', 0.78],
    ['52%', '#d89b57', 0.24],
    ['100%', '#d89b57', 0]
  ]);
  svg.appendChild(defs);

  // Subtle Kumiko corner rail for cohesive framing
  const lt = el('g', { class: 'kyoto-decor-light' });
  const dk = el('g', { class: 'kyoto-decor-dark' });
  lt.appendChild(el('path', { d: 'M32 6 H102 V76', fill: 'none', stroke: '#b98a46', 'stroke-width': 0.9, opacity: 0.56 }));
  dk.appendChild(el('path', { d: 'M32 6 H102 V76', fill: 'none', stroke: '#c7a56c', 'stroke-width': 0.95, opacity: 0.58 }));

  if (variant === 0) {
    // 0: Sakura Bough & Petals (Light) / Floating Lotus Tōrō Lantern (Dark)
    appendTaperedBranch(lt, 'M108 18 Q78 28 48 56 Q62 40 94 20 Z', '#785446');
    appendMicroSakura(lt, 82, 28, 8.2, '#ffe6ef', '#de7a98', 18);
    appendMicroSakura(lt, 62, 42, 6.4, '#f7bfd0', '#d87290', 64);
    lt.appendChild(el('ellipse', { cx: 48, cy: 64, rx: 3.4, ry: 1.7, transform: 'rotate(-28 48 64)', fill: '#f3bac9', opacity: 0.8 }));

    dk.appendChild(el('circle', { cx: 70, cy: 48, r: 24, fill: `url(#${uid}glow)`, class: 'kyoto-lantern-glow' }));
    dk.appendChild(el('ellipse', { cx: 70, cy: 60, rx: 22, ry: 5.5, fill: 'none', stroke: '#c7a56c', 'stroke-width': 0.75, opacity: 0.48 }));
    dk.appendChild(el('path', { d: 'M52 56 Q60 36 70 46 Q80 36 88 56 Q70 64 52 56 Z', fill: '#f0b2b8', opacity: 0.80 }));
    dk.appendChild(el('path', { d: 'M60 55 Q65 36 70 43 Q75 36 80 55 Q70 61 60 55 Z', fill: '#ffe5d4', opacity: 0.90 }));
    dk.appendChild(el('path', { d: 'M70 28 C73 34 73 39 70 42 C67 39 67 34 70 28 Z', fill: '#fff2b6' }));
  } else if (variant === 1) {
    // 1: Golden Origami Crane Orizuru (Light) / Crescent Moon & Gold Firework Burst (Dark)
    lt.appendChild(el('path', { d: 'M24 58 Q52 46 82 54', fill: 'none', stroke: '#b98a46', 'stroke-width': 0.9, 'stroke-dasharray': '3 3', opacity: 0.56 }));
    lt.appendChild(el('polygon', { points: '48,46 72,22 76,46', fill: '#e8c170', stroke: '#9b7028', 'stroke-width': 0.7 }));
    lt.appendChild(el('polygon', { points: '76,46 98,30 82,56', fill: '#d6a44e', stroke: '#9b7028', 'stroke-width': 0.7 }));
    lt.appendChild(el('polygon', { points: '56,48 76,46 82,56 64,58', fill: '#f5dca2', stroke: '#9b7028', 'stroke-width': 0.65 }));
    lt.appendChild(el('polygon', { points: '56,48 44,34 40,38 52,50', fill: '#b94e3e' }));

    dk.appendChild(el('circle', { cx: 74, cy: 38, r: 22, fill: `url(#${uid}glow)`, opacity: 0.55 }));
    dk.appendChild(el('path', { d: 'M62 24 A14 14 0 1 0 76 42 A10.8 10.8 0 1 1 62 24 Z', fill: '#f4dca6', opacity: 0.92 }));
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      const x1 = 80 + Math.cos(ang) * 7;
      const y1 = 44 + Math.sin(ang) * 7;
      const x2 = 80 + Math.cos(ang) * 16;
      const y2 = 44 + Math.sin(ang) * 16;
      dk.appendChild(el('line', { x1, y1, x2, y2, stroke: a % 2 === 0 ? '#f6d690' : '#e6a2b4', 'stroke-width': 1.1, 'stroke-linecap': 'round', opacity: 0.78 }));
    }
    appendSparkStar(dk, 80, 44, 5.2, '#fff2c4', 0.92);
  } else if (variant === 2) {
    // 2: Uji Folding Fan Sensu with Seigaiha Waves (Light) / Hanging Chōchin Lantern (Dark)
    lt.appendChild(el('path', { d: 'M72 64 L40 34 A36 36 0 0 1 98 28 Z', fill: '#f7e6ce', stroke: '#b98a46', 'stroke-width': 1.0 }));
    lt.appendChild(el('path', { d: 'M52 44 A22 22 0 0 1 88 38', fill: 'none', stroke: '#b94e3e', 'stroke-width': 1.1, opacity: 0.68 }));
    lt.appendChild(el('path', { d: 'M58 50 A14 14 0 0 1 80 46', fill: 'none', stroke: '#466959', 'stroke-width': 0.9, opacity: 0.68 }));
    lt.appendChild(el('line', { x1: 72, y1: 64, x2: 52, y2: 34, stroke: '#9b7028', 'stroke-width': 0.6, opacity: 0.55 }));
    lt.appendChild(el('line', { x1: 72, y1: 64, x2: 68, y2: 26, stroke: '#9b7028', 'stroke-width': 0.6, opacity: 0.55 }));
    lt.appendChild(el('line', { x1: 72, y1: 64, x2: 84, y2: 26, stroke: '#9b7028', 'stroke-width': 0.6, opacity: 0.55 }));

    dk.appendChild(el('circle', { cx: 74, cy: 44, r: 22, fill: `url(#${uid}glow)`, class: 'kyoto-lantern-glow' }));
    dk.appendChild(el('line', { x1: 74, y1: 6, x2: 74, y2: 24, stroke: '#d89b57', 'stroke-width': 1.0 }));
    dk.appendChild(el('ellipse', { cx: 74, cy: 42, rx: 12, ry: 16, fill: '#dc7346', stroke: '#622819', 'stroke-width': 0.9 }));
    dk.appendChild(el('path', { d: 'M63 36 H85 M62 42 H86 M63 48 H85', stroke: '#7c2e1c', 'stroke-width': 0.65, opacity: 0.58 }));
    dk.appendChild(el('rect', { x: 68, y: 24, width: 12, height: 3, rx: 1, fill: '#2a1a14' }));
    dk.appendChild(el('rect', { x: 68, y: 57, width: 12, height: 3, rx: 1, fill: '#2a1a14' }));
    dk.appendChild(el('line', { x1: 74, y1: 60, x2: 74, y2: 72, stroke: '#d89b57', 'stroke-width': 1.1 }));
  } else if (variant === 3) {
    // 3: Miniature Crimson Torii & Pine Sprig (Light) / 5-Tier Pagoda Silhouette (Dark)
    lt.appendChild(el('path', { d: 'M46 28 H96 L92 33 H50 Z M52 38 H90 V42 H52 Z', fill: '#b94e3e' }));
    lt.appendChild(el('rect', { x: 56, y: 33, width: 4.5, height: 34, fill: '#b94e3e' }));
    lt.appendChild(el('rect', { x: 81.5, y: 33, width: 4.5, height: 34, fill: '#b94e3e' }));
    lt.appendChild(el('rect', { x: 69, y: 33, width: 4, height: 9, fill: '#b98a46' }));
    lt.appendChild(el('path', { d: 'M42 64 Q60 52 80 62', fill: '#6c917d', opacity: 0.56 }));

    dk.appendChild(el('circle', { cx: 82, cy: 26, r: 10, fill: '#f6e2b0', opacity: 0.24 }));
    dk.appendChild(el('circle', { cx: 82, cy: 26, r: 5.5, fill: '#f6e2b0', opacity: 0.68 }));
    dk.appendChild(el('line', { x1: 64, y1: 18, x2: 64, y2: 28, stroke: '#c7a56c', 'stroke-width': 1.2 }));
    [28, 36, 44, 53, 62].forEach((py, i) => {
      const hw = 7 + i * 3;
      dk.appendChild(el('path', {
        d: `M${64 - hw} ${py + 3} Q64 ${py - 2} ${64 + hw} ${py + 3} L${64 + hw - 2} ${py + 6} L${64 - hw + 2} ${py + 6} Z`,
        fill: '#2b3b5f',
        stroke: '#c7a56c',
        'stroke-width': 0.7
      }));
    });
    appendSparkStar(dk, 46, 30, 4.4, '#f6d690', 0.85);
  } else if (variant === 4) {
    // 4: Bamboo Leaf & Matcha Ripple (Light) / Koi Pond Moonlight Ripples (Dark)
    lt.appendChild(el('path', { d: 'M96 14 Q76 34 62 64', fill: 'none', stroke: '#466959', 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
    lt.appendChild(el('path', { d: 'M78 30 C64 26 52 34 48 44 C60 44 72 38 78 30 Z', fill: '#6c917d', opacity: 0.82 }));
    lt.appendChild(el('path', { d: 'M74 42 C82 52 94 52 100 44 C90 40 80 40 74 42 Z', fill: '#4e7562', opacity: 0.72 }));
    lt.appendChild(el('ellipse', { cx: 68, cy: 64, rx: 22, ry: 5, fill: 'none', stroke: '#81a69b', 'stroke-width': 0.85, opacity: 0.56 }));

    dk.appendChild(el('ellipse', { cx: 70, cy: 52, rx: 26, ry: 9, fill: 'none', stroke: '#c7a56c', 'stroke-width': 0.75, opacity: 0.42 }));
    dk.appendChild(el('ellipse', { cx: 70, cy: 52, rx: 16, ry: 5.5, fill: 'none', stroke: '#8fa6cc', 'stroke-width': 0.7, opacity: 0.52 }));
    dk.appendChild(el('path', { d: 'M52 46 Q68 34 86 48 Q70 54 52 46 Z', fill: '#e69454', opacity: 0.84 }));
    dk.appendChild(el('path', { d: 'M84 48 L94 42 L92 54 Z', fill: '#f2b878', opacity: 0.74 }));
    dk.appendChild(el('circle', { cx: 62, cy: 45, r: 1.3, fill: '#fff5d8' }));
    appendSparkStar(dk, 54, 24, 4.6, '#f6d690', 0.8);
  } else {
    // 5: Red-Gold Mizuhiki Knot & Plum Blossom (Light) / Fūrin Wind Chime & Fireflies (Dark)
    lt.appendChild(el('path', { d: 'M50 38 C38 22 66 18 72 36 C78 54 96 42 84 26', fill: 'none', stroke: '#b94e3e', 'stroke-width': 1.5, opacity: 0.82 }));
    lt.appendChild(el('path', { d: 'M54 42 C46 56 72 58 76 42 C80 28 92 48 82 54', fill: 'none', stroke: '#b98a46', 'stroke-width': 1.2, opacity: 0.82 }));
    appendMicroSakura(lt, 70, 38, 7.6, '#ffe5ee', '#b94e3e', 14);

    dk.appendChild(el('circle', { cx: 74, cy: 36, r: 18, fill: `url(#${uid}glow)`, opacity: 0.35 }));
    dk.appendChild(el('path', { d: 'M60 38 C60 22 88 22 88 38 Z', fill: '#9db4d8', fillOpacity: 0.38, stroke: '#c7a56c', 'stroke-width': 1.0 }));
    dk.appendChild(el('line', { x1: 74, y1: 38, x2: 74, y2: 50, stroke: '#d89b57', 'stroke-width': 0.9 }));
    dk.appendChild(el('rect', { x: 69, y: 50, width: 10, height: 22, rx: 1, fill: '#f2cf86', fillOpacity: 0.85, stroke: '#a07234', 'stroke-width': 0.7 }));
    dk.appendChild(el('circle', { cx: 52, cy: 48, r: 2.0, fill: '#f6d690', opacity: 0.85 }));
    dk.appendChild(el('circle', { cx: 92, cy: 56, r: 1.7, fill: '#f6d690', opacity: 0.76 }));
  }

  svg.appendChild(lt);
  svg.appendChild(dk);
  wrap.appendChild(svg);
  return wrap;
}

export function createKyotoSubjectScene(idx: number): HTMLDivElement {
  const variant = ((idx % 6) + 6) % 6;
  const wrap = document.createElement('div');
  wrap.className = 'kyoto-subject-scene';
  wrap.setAttribute('aria-hidden', 'true');

  const backdrop = document.createElement('div');
  backdrop.className = 'kyoto-art-backdrop is-subject';
  backdrop.setAttribute('data-slice', String(variant));
  wrap.appendChild(backdrop);

  const svg = el('svg', {
    class: 'kyoto-subject-scene-svg',
    viewBox: '0 0 320 96',
    preserveAspectRatio: 'xMidYMax slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
  const lt = el('g', { class: 'kyoto-decor-light' });
  const dk = el('g', { class: 'kyoto-decor-dark' });

  // Delicate diagonal Kintsugi gold vein (varied angle per subject card)
  const vx = 40 + variant * 38;
  lt.appendChild(el('path', {
    d: `M${vx} 96 Q${vx + 36} 66 ${vx + 72} 42 T${vx + 132} 14`,
    fill: 'none', stroke: '#b98a46', 'stroke-width': 0.9, opacity: 0.24
  }));
  dk.appendChild(el('path', {
    d: `M${vx} 96 Q${vx + 36} 66 ${vx + 72} 42 T${vx + 132} 14`,
    fill: 'none', stroke: '#d8a65a', 'stroke-width': 0.95, opacity: 0.30
  }));

  // Seigaiha wave crest anchoring lower edge
  [0, 64, 128, 192, 256, 320].forEach((wx) => {
    lt.appendChild(el('path', { d: `M${wx - 32} 96 A32 24 0 0 1 ${wx + 32} 96`, fill: 'none', stroke: '#b98a46', 'stroke-width': 0.75, opacity: 0.18 }));
    dk.appendChild(el('path', { d: `M${wx - 32} 96 A32 24 0 0 1 ${wx + 32} 96`, fill: 'none', stroke: '#c7a56c', 'stroke-width': 0.8, opacity: 0.24 }));
  });

  svg.appendChild(lt);
  svg.appendChild(dk);
  wrap.appendChild(svg);
  return wrap;
}

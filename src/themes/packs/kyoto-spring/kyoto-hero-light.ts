/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   LIGHT MODE MASTER HERO SVG — "Sáng Mùng 1: Hiên Trà Kyoto & Khai Bút"
   Round 2 Master Redesign (faithful to watercolor reference artwork):
   - Continuous S-curving reflective watercolor garden stream flowing seamlessly
     under the 3/4-perspective Taiko-bashi red bridge & along the Engawa deck
   - Real clipped mirrored bridge & sakura reflections broken by soft ripples
   - Layered mossy watercolor bush banks & rounded garden stones (zero cut-offs!)
   - Endearing anatomical sleeping calico cat curled on a perspective square
     vermilion brocade zabuton cushion with gold damask pattern & 4 corner tassels
   - Zero static raster images, zero SVG <filter>, zero innerHTML, zero emoji.
   - Left 42% (x: 0..590) kept serene & uncluttered for Hero typography.
   ========================================================================== */

import { LIGHT_STREAM_PATH_D } from './config';
import {
  addLinearGrad,
  addRadialGrad,
  appendBotanicalSakuraBough,
  appendContactShadow,
  appendSakuraBlossom,
  appendSakuraCanopyCluster,
  appendTaperedBranch,
  appendWatercolorBush,
  el
} from './svg-helpers';

const INK_FAR = '#8fa4aa';
const INK_MID = '#765548';
const INK_NEAR = '#553a2f';
const INK_SOFT = '#836456';
const INK_SLATE = '#5c6b73';
const INK_CRIMSON = '#7d2f28';

function buildDefs(defs: SVGDefsElement, p: string): void {
  // 6-Strata Warm Sakura Morning Sky (Kyoto Sakura Garden watercolor depth)
  addLinearGrad(defs, `${p}sky`, '0%', '0%', '100%', '100%', [
    ['0%', '#f7cfb8'],
    ['24%', '#fde2cc'],
    ['50%', '#fcf0e2'],
    ['76%', '#f5eee4'],
    ['100%', '#eaf0ea']
  ]);
  addRadialGrad(defs, `${p}washiBlushWash`, '78%', '22%', '50%', [
    ['0%', '#f8c6d8', 0.38],
    ['52%', '#fbe0e7', 0.18],
    ['100%', '#fbf4ea', 0]
  ]);
  addRadialGrad(defs, `${p}washiSageWash`, '24%', '66%', '50%', [
    ['0%', '#c4dbd2', 0.40],
    ['54%', '#ddece5', 0.20],
    ['100%', '#f5f2e8', 0]
  ]);
  addRadialGrad(defs, `${p}washiTurquoiseWash`, '54%', '74%', '46%', [
    ['0%', '#b9dcdc', 0.32],
    ['58%', '#dceceb', 0.14],
    ['100%', '#f5f2e8', 0]
  ]);

  // Cohesive Painterly Calico Cat Fur Gradients (shared identity with Dark!)
  addLinearGrad(defs, `${p}catCream`, '0%', '0%', '100%', '100%', [
    ['0%', '#fffdf8'],
    ['58%', '#f4ebe0'],
    ['100%', '#e0d3c2']
  ]);
  addLinearGrad(defs, `${p}catGinger`, '0%', '0%', '100%', '100%', [
    ['0%', '#f0a65a'],
    ['56%', '#dc883f'],
    ['100%', '#b8682b']
  ]);
  addLinearGrad(defs, `${p}catCharcoal`, '0%', '0%', '100%', '100%', [
    ['0%', '#564c4d'],
    ['58%', '#3d3536'],
    ['100%', '#282224']
  ]);
  addLinearGrad(defs, `${p}catEarPink`, '0%', '0%', '0%', '100%', [
    ['0%', '#f9c8cc'],
    ['100%', '#df9ca6']
  ]);
  addRadialGrad(defs, `${p}dawnSun`, '50%', '50%', '50%', [
    ['0%', '#fffdf5', 0.92],
    ['42%', '#ffe9ce', 0.38],
    ['100%', '#ffe7cf', 0]
  ]);
  addRadialGrad(defs, `${p}morningBloom`, '38%', '24%', '64%', [
    ['0%', '#fff8de', 0.62],
    ['46%', '#ffe3ba', 0.28],
    ['100%', '#ffe3ba', 0]
  ]);
  addLinearGrad(defs, `${p}sunbeamWash`, '0%', '0%', '100%', '100%', [
    ['0%', '#fff6d8', 0],
    ['24%', '#fff8e2', 0.16],
    ['56%', '#ffeabd', 0.11],
    ['100%', '#ffeabd', 0]
  ]);
  addLinearGrad(defs, `${p}mistWashFar`, '0%', '0%', '0%', '100%', [
    ['0%', '#fbf4e8', 0],
    ['48%', '#f9efe0', 0.72],
    ['100%', '#f7f2e7', 0]
  ]);
  addLinearGrad(defs, `${p}mistWashMid`, '0%', '0%', '0%', '100%', [
    ['0%', '#fcf6ec', 0],
    ['50%', '#f7ece0', 0.48],
    ['100%', '#f7efe3', 0]
  ]);
  addLinearGrad(defs, `${p}roofSunRim`, '0%', '0%', '100%', '100%', [
    ['0%', '#fffdf0', 0.92],
    ['56%', '#ffe1a2', 0.56],
    ['100%', '#ffe1a2', 0]
  ]);
  addLinearGrad(defs, `${p}pondSunSheen`, '0%', '0%', '100%', '35%', [
    ['0%', '#fff7da', 0],
    ['38%', '#fff9e6', 0.42],
    ['60%', '#ffe9b8', 0.36],
    ['100%', '#ffe9b8', 0]
  ]);
  addLinearGrad(defs, `${p}woodSheen`, '0%', '0%', '100%', '100%', [
    ['0%', '#fff5d8', 0],
    ['46%', '#fff2d0', 0.28],
    ['76%', '#ffe4b4', 0.14],
    ['100%', '#ffe4b4', 0]
  ]);

  // Distant Misty Hills & Mt. Fuji
  addLinearGrad(defs, `${p}hillFar`, '0%', '0%', '0%', '100%', [
    ['0%', '#c7d9d3', 0.66],
    ['68%', '#dce8e1', 0.42],
    ['100%', '#f6f2e9', 0]
  ]);
  addLinearGrad(defs, `${p}hillMid`, '0%', '0%', '0%', '100%', [
    ['0%', '#aac5ba', 0.72],
    ['64%', '#cce0d7', 0.44],
    ['100%', '#f8f4ec', 0]
  ]);
  addLinearGrad(defs, `${p}fujiSlope`, '0%', '0%', '0%', '100%', [
    ['0%', '#98b4c2'],
    ['50%', '#bdd2da'],
    ['100%', '#eceee9']
  ]);
  addLinearGrad(defs, `${p}fujiSnow`, '0%', '0%', '100%', '100%', [
    ['0%', '#fffdfb'],
    ['62%', '#f2f6f9'],
    ['100%', '#dce5ee']
  ]);

  // Continuous S-curving reflective garden stream (melts from pale ivory lake into sky-teal foreground)
  addLinearGrad(defs, `${p}lakeBase`, '0%', '0%', '0%', '100%', [
    ['0%', '#edf1ea', 0.85],
    ['52%', '#f4f2eb', 0.94],
    ['100%', '#fbf7ef', 1]
  ]);
  addLinearGrad(defs, `${p}streamWater`, '18%', '0%', '72%', '100%', [
    ['0%', '#dce8e3', 0.68],
    ['26%', '#b5d1cc', 0.94],
    ['56%', '#8cb5b2', 0.98],
    ['84%', '#78a3a2', 1],
    ['100%', '#9ec1bd', 0.96]
  ]);
  addLinearGrad(defs, `${p}streamSkyMirror`, '0%', '0%', '0%', '100%', [
    ['0%', '#fff8ec', 0.62],
    ['44%', '#eef4f1', 0.34],
    ['100%', '#a8cac6', 0]
  ]);
  addLinearGrad(defs, `${p}mossBank`, '0%', '0%', '0%', '100%', [
    ['0%', '#c2cfa4'],
    ['54%', '#96af7c'],
    ['100%', '#738b60']
  ]);

  // Vermilion Architecture (Torii, Pagoda, Taiko-bashi Bridge)
  addLinearGrad(defs, `${p}vermilion`, '0%', '0%', '0%', '100%', [
    ['0%', '#e26852'],
    ['55%', '#c74837'],
    ['100%', '#9c3027']
  ]);
  addLinearGrad(defs, `${p}bridgeDeck`, '0%', '0%', '100%', '0%', [
    ['0%', '#d97654'],
    ['48%', '#e48d68'],
    ['100%', '#c55b42']
  ]);
  addLinearGrad(defs, `${p}pagodaRoof`, '0%', '0%', '0%', '100%', [
    ['0%', '#6f858d'],
    ['55%', '#566a74'],
    ['100%', '#3f5059']
  ]);

  // Engawa Cedar Deck, Chabudai & Eaves
  addLinearGrad(defs, `${p}engawaWood`, '0%', '0%', '100%', '100%', [
    ['0%', '#e9c499'],
    ['48%', '#d4a574'],
    ['100%', '#b88456']
  ]);
  addLinearGrad(defs, `${p}tableTop`, '0%', '0%', '100%', '100%', [
    ['0%', '#d19e6b'],
    ['52%', '#b98253'],
    ['100%', '#99653d']
  ]);
  addLinearGrad(defs, `${p}tableSide`, '0%', '0%', '0%', '100%', [
    ['0%', '#8f5d3a'],
    ['100%', '#6b4127']
  ]);
  addLinearGrad(defs, `${p}eavesWood`, '0%', '0%', '100%', '100%', [
    ['0%', '#845a40'],
    ['56%', '#6b4732'],
    ['100%', '#523424']
  ]);
  addLinearGrad(defs, `${p}shojiPaper`, '0%', '0%', '100%', '0%', [
    ['0%', '#fffaf0'],
    ['100%', '#f1e3cc']
  ]);

  // Props (Scroll, Square Zabuton, Glass Furin, Gold Cranes, Matcha)
  addLinearGrad(defs, `${p}scrollPaper`, '0%', '0%', '100%', '100%', [
    ['0%', '#fffdf7'],
    ['60%', '#faefd9'],
    ['100%', '#eddbb8']
  ]);
  addLinearGrad(defs, `${p}zabutonTop`, '0%', '0%', '100%', '100%', [
    ['0%', '#e05f50'],
    ['48%', '#c63d34'],
    ['100%', '#992823']
  ]);
  addLinearGrad(defs, `${p}zabutonSide`, '0%', '0%', '0%', '100%', [
    ['0%', '#9f2a24'],
    ['100%', '#741b18']
  ]);
  addRadialGrad(defs, `${p}furinGlass`, '34%', '28%', '66%', [
    ['0%', '#ffffff', 0.92],
    ['52%', '#d9edf5', 0.44],
    ['100%', '#a4c6d7', 0.56]
  ]);
  addLinearGrad(defs, `${p}goldPaper`, '0%', '0%', '100%', '100%', [
    ['0%', '#fff2ba'],
    ['52%', '#e6b856'],
    ['100%', '#ba8730']
  ]);
  addLinearGrad(defs, `${p}matchaTea`, '0%', '0%', '100%', '100%', [
    ['0%', '#9ec26f'],
    ['65%', '#6b954a'],
    ['100%', '#4d7335']
  ]);

  // Clip path for the continuous S-curving garden stream (real mirrored reflections stay inside water!)
  const streamClip = el('clipPath', { id: `${p}streamClip` });
  streamClip.appendChild(
    el('path', {
      d: STREAM_POLYGON_PATH
    })
  );
  defs.appendChild(streamClip);
}

// Continuous S-curve stream shared with Canvas Path2D clip (single source of truth)
const STREAM_POLYGON_PATH = LIGHT_STREAM_PATH_D;

/* --------------------------------------------------------------------------
   LAYER 1: Dawn Sky, Morning Bloom, Sunbeams, Soft Kumo Clouds & Mt. Fuji
   -------------------------------------------------------------------------- */
function buildLayer1SkyAndMountains(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-layer-sky' });

  g.appendChild(el('rect', { x: 0, y: 0, width: 1400, height: 420, fill: `url(#${p}sky)` }));
  // Multi-layer wet-on-wet Washi watercolor diffusion washes (blush + sage + pale turquoise)
  g.appendChild(el('ellipse', { cx: 1120, cy: 108, rx: 460, ry: 185, fill: `url(#${p}washiBlushWash)` }));
  g.appendChild(el('ellipse', { cx: 290, cy: 274, rx: 470, ry: 165, fill: `url(#${p}washiSageWash)` }));
  g.appendChild(el('ellipse', { cx: 740, cy: 318, rx: 420, ry: 140, fill: `url(#${p}washiTurquoiseWash)` }));

  // Soft morning sun aura, luminous dawn sun disc & golden-apricot atmospheric bloom
  g.appendChild(el('circle', { cx: 810, cy: 108, r: 255, fill: `url(#${p}dawnSun)`, class: 'kyoto-glint-soft' }));
  g.appendChild(el('circle', { cx: 742, cy: 112, r: 34, fill: '#fffdf2', opacity: 0.72, class: 'kyoto-glint-soft' }));
  g.appendChild(el('ellipse', { cx: 660, cy: 64, rx: 430, ry: 142, fill: `url(#${p}morningBloom)`, class: 'kyoto-glint-soft' }));

  // 3 soft diagonal morning sunbeam shafts
  const beams = el('g', { class: 'kyoto-sunbeam-drift', style: 'pointer-events: none;' });
  beams.appendChild(el('polygon', { points: '610,0 708,0 988,342 842,342', fill: `url(#${p}sunbeamWash)`, opacity: 0.9 }));
  beams.appendChild(el('polygon', { points: '762,0 844,0 1185,375 1066,375', fill: `url(#${p}sunbeamWash)`, opacity: 0.76 }));
  beams.appendChild(el('polygon', { points: '940,0 1002,0 1320,330 1236,330', fill: `url(#${p}sunbeamWash)`, opacity: 0.58 }));
  g.appendChild(beams);

  // Cloud 1 & 2 (soft kumo ribbons)
  const cloud1 = el('g', { class: 'kyoto-cloud-drift-1' });
  cloud1.appendChild(
    el('path', {
      d: 'M18 112 C42 102 74 103 96 108 C118 93 156 91 182 101 C210 95 246 99 270 110 C254 118 216 120 186 117 C158 124 116 122 88 117 C60 121 32 118 18 112 Z',
      fill: '#fffaf2',
      'fill-opacity': 0.86,
      stroke: '#e3cbb9',
      'stroke-width': 0.65,
      'stroke-opacity': 0.14,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(cloud1);

  const cloud2 = el('g', { class: 'kyoto-cloud-drift-2' });
  cloud2.appendChild(
    el('path', {
      d: 'M335 86 C370 76 414 76 452 81 C480 66 528 63 560 74 C592 69 628 74 662 86 C636 94 594 94 562 90 C526 99 480 98 444 93 C402 98 362 94 335 86 Z',
      fill: '#fff9f0',
      'fill-opacity': 0.8,
      stroke: '#e1c5b2',
      'stroke-width': 0.6,
      'stroke-opacity': 0.14,
      'stroke-linejoin': 'round'
    })
  );
  cloud2.appendChild(
    el('path', {
      d: 'M755 58 C776 50 804 50 826 56 C844 46 874 48 898 58 C880 66 852 66 830 63 C806 70 776 66 755 58 Z',
      fill: '#fffbf4',
      'fill-opacity': 0.84
    })
  );
  g.appendChild(cloud2);

  // Distant misty jade-sage hills spanning left horizon & wrapping smoothly toward the garden
  g.appendChild(
    el('path', {
      d: 'M0 244 Q118 228 242 238 Q368 214 488 226 Q590 236 690 254 L690 296 L0 296 Z',
      fill: `url(#${p}hillFar)`
    })
  );
  g.appendChild(
    el('path', {
      d: 'M0 264 Q142 248 282 258 Q418 238 548 256 Q625 268 696 276 L696 308 L0 308 Z',
      fill: `url(#${p}hillMid)`
    })
  );

  // Soft pink spring blush hints along distant far-left shore (echoing Ref 03)
  g.appendChild(
    el('path', {
      d: 'M0 264 Q60 250 128 260 Q186 244 252 264 L252 278 L0 278 Z',
      fill: '#f4cad6',
      opacity: 0.56
    })
  );
  g.appendChild(
    el('path', {
      d: 'M340 258 Q412 244 492 258 Q540 246 592 266 L592 280 L340 280 Z',
      fill: '#f2c8d4',
      opacity: 0.48
    })
  );

  // Continuous luminous lake expanse across left half, feathering smoothly into stream bank
  g.appendChild(el('rect', { x: 0, y: 278, width: 920, height: 142, fill: `url(#${p}lakeBase)` }));

  // Secondary misty peak left of Mt. Fuji
  g.appendChild(
    el('path', {
      d: 'M748 252 Q816 208 872 172 Q918 196 975 240 L975 270 L748 270 Z',
      fill: '#c7d8dc',
      stroke: INK_FAR,
      'stroke-width': 0.6,
      'stroke-opacity': 0.14,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M850 187 L872 172 L894 186 L882 190 L872 182 L860 191 Z',
      fill: '#f9fbfd',
      opacity: 0.88
    })
  );

  // Snow-capped Mt. Fuji (airy atmospheric ink)
  g.appendChild(
    el('path', {
      d: 'M858 260 C924 234 986 182 1036 124 C1048 119 1064 119 1076 124 C1126 180 1184 230 1244 260 Z',
      fill: `url(#${p}fujiSlope)`,
      stroke: INK_FAR,
      'stroke-width': 0.72,
      'stroke-opacity': 0.2,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M880 248 C942 220 994 174 1036 124 C1042 121 1049 120 1054 120 L1026 170 L958 238 Z',
      fill: '#fff1dc',
      opacity: 0.22
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1036 124 C1048 119 1064 119 1076 124 L1120 170 L1102 165 L1091 180 L1076 166 L1063 182 L1051 167 L1035 179 L1022 164 L1002 171 Z',
      fill: `url(#${p}fujiSnow)`,
      stroke: '#9cb0b8',
      'stroke-width': 0.6,
      'stroke-opacity': 0.16,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1056 123 L1063 173 M1071 126 L1088 170 M1040 127 L1026 163',
      fill: 'none',
      stroke: '#c2d3dc',
      'stroke-width': 0.75,
      'stroke-linecap': 'round',
      opacity: 0.42
    })
  );

  // Feathered watercolor haze separating distant peaks from shrine shore
  g.appendChild(
    el('path', {
      d: 'M590 222 Q790 208 995 224 Q1190 212 1380 228 L1380 284 L590 284 Z',
      fill: `url(#${p}mistWashFar)`
    })
  );
  g.appendChild(
    el('path', {
      d: 'M640 246 Q840 228 1040 244 Q1200 234 1360 248 L1360 280 L640 280 Z',
      fill: '#f9f1e4',
      opacity: 0.56
    })
  );

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 2: Torii Gate, 5-Story Pagoda (Gojū-no-tō) & Organic Sakura Trees
   -------------------------------------------------------------------------- */
function buildToriiGate(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-torii' });

  appendContactShadow(g, 1009, 266, 10, 2.8, '#665b52', 0.24);
  appendContactShadow(g, 1059, 266, 10, 2.8, '#665b52', 0.24);

  g.appendChild(el('rect', { x: 1002, y: 252, width: 13, height: 14, rx: 1.5, fill: '#75706a', stroke: INK_MID, 'stroke-width': 0.68, 'stroke-opacity': 0.62 }));
  g.appendChild(el('rect', { x: 1052, y: 252, width: 13, height: 14, rx: 1.5, fill: '#75706a', stroke: INK_MID, 'stroke-width': 0.68, 'stroke-opacity': 0.62 }));

  g.appendChild(el('path', { d: 'M1005 196 L1013 196 L1014 254 L1003 254 Z', fill: `url(#${p}vermilion)`, stroke: INK_MID, 'stroke-width': 0.72, 'stroke-opacity': 0.64 }));
  g.appendChild(el('path', { d: 'M1054 196 L1062 196 L1064 254 L1053 254 Z', fill: `url(#${p}vermilion)`, stroke: INK_MID, 'stroke-width': 0.72, 'stroke-opacity': 0.64 }));
  g.appendChild(el('line', { x1: 1006, y1: 200, x2: 1005, y2: 251, stroke: '#f29a82', 'stroke-width': 0.85, opacity: 0.45 }));
  g.appendChild(el('line', { x1: 1055, y1: 200, x2: 1054, y2: 251, stroke: '#f29a82', 'stroke-width': 0.85, opacity: 0.45 }));

  g.appendChild(el('rect', { x: 988, y: 208, width: 91, height: 7.5, rx: 1.2, fill: `url(#${p}vermilion)`, stroke: INK_MID, 'stroke-width': 0.72, 'stroke-opacity': 0.66 }));
  g.appendChild(el('rect', { x: 1001, y: 206.5, width: 16, height: 3, fill: '#473e3c' }));
  g.appendChild(el('rect', { x: 1050, y: 206.5, width: 16, height: 3, fill: '#473e3c' }));

  g.appendChild(el('rect', { x: 1028, y: 197, width: 11, height: 16, rx: 1, fill: '#332c2b', stroke: '#d6a858', 'stroke-width': 0.95 }));
  g.appendChild(el('line', { x1: 1033.5, y1: 201, x2: 1033.5, y2: 209, stroke: '#ecc878', 'stroke-width': 0.95 }));

  g.appendChild(el('path', { d: 'M978 192 Q1033 200 1089 192 L1085 199 Q1033 205 982 199 Z', fill: `url(#${p}vermilion)`, stroke: INK_MID, 'stroke-width': 0.72, 'stroke-opacity': 0.68, 'stroke-linejoin': 'round' }));
  g.appendChild(el('path', { d: 'M972 185 Q1033 194 1095 185 L1091 192 Q1033 200 976 192 Z', fill: '#41494e', stroke: INK_SLATE, 'stroke-width': 0.74, 'stroke-opacity': 0.68, 'stroke-linejoin': 'round' }));
  g.appendChild(el('path', { d: 'M974 185.5 Q1033 194 1092 185.5', fill: 'none', stroke: `url(#${p}roofSunRim)`, 'stroke-width': 1.5, 'stroke-linecap': 'round' }));

  return g;
}

function buildFiveStoryPagoda(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-pagoda' });
  const cx = 1192;

  g.appendChild(el('line', { x1: cx, y1: 116, x2: cx, y2: 153, stroke: '#626c68', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));
  [124, 128, 132, 136, 140, 144].forEach((y) => {
    g.appendChild(el('line', { x1: cx - 3.2, y1: y, x2: cx + 3.2, y2: y, stroke: '#525b58', 'stroke-width': 0.85, opacity: 0.75 }));
  });
  g.appendChild(el('circle', { cx, cy: 117, r: 2.0, fill: '#c8a252', stroke: INK_MID, 'stroke-width': 0.52, 'stroke-opacity': 0.62 }));

  const tiers = [
    { y: 152, roofW: 32, wallW: 16, h: 14 },
    { y: 172, roofW: 40, wallW: 21, h: 15 },
    { y: 194, roofW: 48, wallW: 26, h: 16 },
    { y: 217, roofW: 56, wallW: 32, h: 17 },
    { y: 241, roofW: 64, wallW: 38, h: 19 }
  ];

  tiers.forEach((t) => {
    g.appendChild(el('rect', { x: cx - t.wallW, y: t.y + 7, width: t.wallW * 2, height: t.h, fill: '#be4e3f', stroke: INK_MID, 'stroke-width': 0.65, 'stroke-opacity': 0.64 }));
    g.appendChild(el('rect', { x: cx - t.wallW + 2, y: t.y + 9, width: t.wallW * 2 - 4, height: t.h * 0.48, fill: '#f7eee0', opacity: 0.88 }));
    [-0.5, 0, 0.5].forEach((ratio) => {
      const px = cx + t.wallW * ratio;
      g.appendChild(el('line', { x1: px, y1: t.y + 7, x2: px, y2: t.y + 7 + t.h, stroke: '#813329', 'stroke-width': 0.85, opacity: 0.8 }));
    });
    const rx = t.roofW;
    const roofPath = `M${cx - rx} ${t.y + 8} Q${cx - rx * 0.55} ${t.y + 5} ${cx} ${t.y - 3} Q${cx + rx * 0.55} ${t.y + 5} ${cx + rx} ${t.y + 8} Q${cx + rx * 0.72} ${t.y + 13} ${cx + rx * 0.58} ${t.y + 12} L${cx - rx * 0.58} ${t.y + 12} Q${cx - rx * 0.72} ${t.y + 13} ${cx - rx} ${t.y + 8} Z`;
    g.appendChild(el('path', { d: roofPath, fill: `url(#${p}pagodaRoof)`, stroke: INK_SLATE, 'stroke-width': 0.74, 'stroke-opacity': 0.66, 'stroke-linejoin': 'round' }));
    g.appendChild(el('path', { d: `M${cx - rx + 2} ${t.y + 7.4} Q${cx - rx * 0.52} ${t.y + 4.4} ${cx} ${t.y - 2.4} Q${cx + rx * 0.35} ${t.y + 2.4} ${cx + rx * 0.52} ${t.y + 4.6}`, fill: 'none', stroke: `url(#${p}roofSunRim)`, 'stroke-width': 1.45, 'stroke-linecap': 'round' }));
    g.appendChild(el('path', { d: `M${cx - rx * 0.72} ${t.y + 7} Q${cx} ${t.y + 1} ${cx + rx * 0.72} ${t.y + 7}`, fill: 'none', stroke: '#a8bcc4', 'stroke-width': 0.62, opacity: 0.58 }));
  });

  appendContactShadow(g, cx, 274, 48, 3.8, '#5f5b54', 0.22);
  g.appendChild(el('rect', { x: cx - 44, y: 266, width: 88, height: 8, rx: 1.5, fill: '#817d77', stroke: INK_MID, 'stroke-width': 0.68, 'stroke-opacity': 0.62 }));

  return g;
}

function buildMidgroundSakuraTrees(): SVGGElement {
  const g = el('g', { class: 'kyoto-midground-trees' });

  // Soft far pine & shrub grove around Torii/Pagoda
  appendWatercolorBush(g, 956, 250, 36, 16, 2.2, { shadow: '#8ea383', mid: '#abc09d', highlight: '#ccd9b8', stroke: '#6f8564' });
  appendWatercolorBush(g, 1118, 254, 42, 18, 3.8, { shadow: '#889e7c', mid: '#a7bc98', highlight: '#c9d7b6', stroke: '#6f8564' });

  // Right sakura behind Pagoda
  const rightTree = el('g', { class: 'kyoto-tree-sway-2' });
  appendTaperedBranch(
    rightTree,
    'M1304 274 C1297 248 1290 227 1274 205 L1270 207 C1282 227 1288 248 1291 274 Z',
    '#6d4b41',
    { stroke: INK_MID, strokeWidth: 0.64, strokeOpacity: 0.52, highlightD: 'M1294 271 C1290 248 1284 228 1273 208', highlightStroke: '#9c7361', highlightWidth: 0.9, highlightOpacity: 0.44 }
  );
  appendTaperedBranch(
    rightTree,
    'M1289 234 C1306 218 1320 206 1335 198 L1333 195 C1316 203 1301 214 1286 230 Z',
    '#6d4b41',
    { stroke: INK_MID, strokeWidth: 0.52, strokeOpacity: 0.48 }
  );
  appendSakuraCanopyCluster(rightTree, 1288, 200, 50, 35, 4.1, '#8d5d66', 7, { depth: 'mid', budCount: 3, loosePetals: 2 });
  appendSakuraCanopyCluster(rightTree, 1326, 176, 40, 29, 5.2, '#8d5d66', 5, { depth: 'mid', budCount: 2, loosePetals: 2 });
  appendSakuraCanopyCluster(rightTree, 1236, 224, 34, 24, 2.7, '#8d5d66', 5, { depth: 'far', budCount: 1, loosePetals: 1 });
  g.appendChild(rightTree);

  // Mid-distance sakura blush behind bridge, left valley transition & right of Torii
  appendSakuraCanopyCluster(g, 1138, 244, 42, 26, 6.4, '#9a6b73', 5, { depth: 'far', budCount: 2, loosePetals: 1 });
  appendSakuraCanopyCluster(g, 832, 228, 46, 26, 1.9, '#9c6e78', 4, { depth: 'far', budCount: 1, loosePetals: 1 });
  appendSakuraCanopyCluster(g, 616, 236, 40, 22, 4.8, '#9e707a', 3, { depth: 'far', budCount: 1, loosePetals: 1 });

  // Main iconic sakura tree left of the red Taiko-bashi bridge
  const leftTree = el('g', { class: 'kyoto-tree-sway-1' });
  appendContactShadow(leftTree, 718, 286, 20, 4.6, '#5a634c', 0.28);
  appendTaperedBranch(
    leftTree,
    'M726 287 C729 267 735 248 745 228 C751 216 763 206 776 198 L773 195 C757 202 746 211 739 221 C733 206 722 194 707 185 L704 188 C716 198 726 211 731 227 C723 245 714 266 707 287 Z',
    '#634338',
    { stroke: INK_MID, strokeWidth: 0.72, strokeOpacity: 0.62, highlightD: 'M714 281 C721 260 729 238 736 222', highlightStroke: '#9d725d', highlightWidth: 1.25, highlightOpacity: 0.48 }
  );
  appendTaperedBranch(leftTree, 'M739 219 C757 212 775 213 794 220 L794 218 C775 210 756 208 738 214 Z', '#634338', { stroke: INK_MID, strokeWidth: 0.5, strokeOpacity: 0.46 });
  appendTaperedBranch(leftTree, 'M727 213 C707 208 689 211 672 219 L673 221 C690 214 708 212 728 217 Z', '#634338', { stroke: INK_MID, strokeWidth: 0.5, strokeOpacity: 0.46 });
  appendTaperedBranch(leftTree, 'M737 200 C738 183 745 169 755 158 L753 157 C742 167 734 182 733 200 Z', '#634338', { stroke: INK_MID, strokeWidth: 0.46, strokeOpacity: 0.44 });
  appendSakuraCanopyCluster(leftTree, 694, 206, 54, 33, 1.1, '#8a5962', 7, { depth: 'mid', budCount: 3, loosePetals: 3 });
  appendSakuraCanopyCluster(leftTree, 774, 210, 50, 31, 2.3, '#8a5962', 6, { depth: 'mid', budCount: 3, loosePetals: 2 });
  appendSakuraCanopyCluster(leftTree, 738, 170, 58, 36, 3.5, '#8a5962', 8, { depth: 'mid', budCount: 3, loosePetals: 3 });
  g.appendChild(leftTree);

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 3: Continuous S-Curving Reflective Stream, Real Bridge Reflection,
            Mossy Watercolor Banks, 3 Koi & 3/4-Perspective Taiko-bashi Bridge
   -------------------------------------------------------------------------- */
function buildKoiFish(
  bodyColor: string,
  spotColor: string,
  x: number,
  y: number,
  scale: number,
  rot: number,
  cls: string
): SVGGElement {
  const wrap = el('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${scale})` });

  const rippleWrap = el('g', { class: 'kyoto-ripple-pulse', fill: 'none', stroke: '#f3fbf8', 'stroke-linecap': 'round' });
  rippleWrap.appendChild(el('ellipse', { cx: -2, cy: 1.5, rx: 24, ry: 8.5, 'stroke-width': 0.85, opacity: 0.46 }));
  rippleWrap.appendChild(el('ellipse', { cx: -3, cy: 1.8, rx: 33, ry: 12, 'stroke-width': 0.55, opacity: 0.26 }));
  wrap.appendChild(rippleWrap);

  const g = el('g', { class: cls });
  g.appendChild(el('ellipse', { cx: 1, cy: 3.4, rx: 12.5, ry: 4.0, fill: '#3f6a6a', opacity: 0.26 }));
  g.appendChild(
    el('path', {
      d: 'M2 -2 C-1 -7 -5 -8 -7 -5 C-5 -3 -2 -2 0 -1 Z M2 2 C-1 7 -5 8 -7 5 C-5 3 -2 2 0 1 Z',
      fill: bodyColor,
      opacity: 0.9,
      stroke: INK_SOFT,
      'stroke-width': 0.42,
      'stroke-opacity': 0.48
    })
  );
  g.appendChild(
    el('path', {
      d: 'M12 0 C9 -4.5 2 -5 -6 -2.6 C-11 -1 -14 0 -17 1.6 C-14 3 -10 3.2 -5 2.4 C2 4.5 9 4.2 12 0 Z',
      fill: bodyColor,
      stroke: INK_MID,
      'stroke-width': 0.62,
      'stroke-opacity': 0.58,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M-15 1.4 C-19 -2.5 -22 -3.2 -23 -0.8 C-21 1.2 -21 2.2 -23 4.2 C-20 5.4 -17 3.8 -15 1.4 Z',
      fill: spotColor,
      opacity: 0.9,
      stroke: INK_SOFT,
      'stroke-width': 0.42,
      'stroke-opacity': 0.48
    })
  );
  g.appendChild(el('ellipse', { cx: 5.2, cy: -0.4, rx: 3.4, ry: 2.1, fill: spotColor }));
  g.appendChild(el('ellipse', { cx: -3.2, cy: 0.5, rx: 2.8, ry: 1.7, fill: spotColor }));
  g.appendChild(el('path', { d: 'M-3 -1.2 Q3 -2.6 8.5 -1.1', fill: 'none', stroke: '#ffffff', 'stroke-width': 0.72, opacity: 0.62 }));
  g.appendChild(el('circle', { cx: 9.2, cy: -1.1, r: 0.72, fill: '#2c2220' }));

  wrap.appendChild(g);
  return wrap;
}

function buildBridgeArchGeometry(
  parent: SVGElement,
  p: string,
  isReflection: boolean
): void {
  const opScale = isReflection ? 0.44 : 1;

  // Back railing arch (gives authentic 3/4 bridge depth!)
  parent.appendChild(
    el('path', {
      d: 'M782 276 Q924 222 1068 274',
      fill: 'none',
      stroke: isReflection ? '#b24b3c' : '#a83c30',
      'stroke-width': 4.4,
      'stroke-linecap': 'round',
      opacity: opScale
    })
  );
  parent.appendChild(
    el('path', {
      d: 'M782 287 Q924 236 1068 285',
      fill: 'none',
      stroke: isReflection ? '#b24b3c' : '#a83c30',
      'stroke-width': 2.2,
      opacity: opScale
    })
  );
  // Subtle back balusters
  for (let i = 1; i < 11; i++) {
    const t = i / 11;
    const x = 786 + t * 278;
    const yTop = 275 - Math.sin(t * Math.PI) * 26;
    parent.appendChild(
      el('rect', {
        x: x - 1.2,
        y: yTop,
        width: 2.4,
        height: 20,
        fill: '#9f3428',
        opacity: (isReflection ? 0.25 : 0.72)
      })
    );
  }

  // Dark underside structural arch shadow
  parent.appendChild(
    el('path', {
      d: 'M766 308 Q922 246 1084 306 L1076 315 Q922 258 774 316 Z',
      fill: '#782a22',
      stroke: isReflection ? 'none' : INK_CRIMSON,
      'stroke-width': 0.72,
      'stroke-opacity': 0.65,
      opacity: opScale
    })
  );

  // Curved slatted wooden walkway deck visible between front & back rails (3/4 perspective)
  parent.appendChild(
    el('path', {
      d: 'M762 299 Q922 238 1086 297 L1082 308 Q922 248 766 310 Z',
      fill: isReflection ? '#c86a52' : `url(#${p}bridgeDeck)`,
      stroke: isReflection ? 'none' : INK_CRIMSON,
      'stroke-width': 0.78,
      'stroke-opacity': 0.7,
      'stroke-linejoin': 'round',
      opacity: opScale
    })
  );
  // Visible curved wooden plank slats across walkway
  for (let i = 1; i <= 18; i++) {
    const t = i / 19;
    const x = 768 + t * 310;
    const yTop = 297 - Math.sin(t * Math.PI) * 29;
    parent.appendChild(
      el('line', {
        x1: x,
        y1: yTop,
        x2: x + 2,
        y2: yTop + 10.5,
        stroke: '#7e3628',
        'stroke-width': 0.85,
        opacity: isReflection ? 0.2 : 0.62
      })
    );
  }

  // Front railing vertical balusters & posts
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const x = 766 + t * 316;
    const deckY = 299 - Math.sin(t * Math.PI) * 30;
    const isPost = i === 0 || i === 4 || i === 7 || i === 10 || i === 14;
    const topY = deckY - (isPost ? 28 : 22);

    parent.appendChild(
      el('rect', {
        x: x - (isPost ? 2.6 : 1.3),
        y: topY,
        width: isPost ? 5.2 : 2.6,
        height: deckY - topY + 2,
        fill: `url(#${p}vermilion)`,
        stroke: isReflection ? 'none' : INK_CRIMSON,
        'stroke-width': isPost ? 0.72 : 0.5,
        'stroke-opacity': 0.66,
        opacity: opScale
      })
    );

    if (isPost) {
      parent.appendChild(
        el('path', {
          d: `M${x - 3.6} ${topY} C${x - 3.8} ${topY - 4.8} ${x - 1.4} ${topY - 7.4} ${x} ${topY - 8.6} C${x + 1.4} ${topY - 7.4} ${x + 3.8} ${topY - 4.8} ${x + 3.6} ${topY} Z`,
          fill: isReflection ? '#c99c4d' : '#dba94f',
          stroke: isReflection ? 'none' : INK_MID,
          'stroke-width': 0.65,
          'stroke-opacity': 0.68,
          opacity: opScale
        })
      );
      if (!isReflection) {
        parent.appendChild(el('ellipse', { cx: x - 1.2, cy: topY - 4.2, rx: 1.0, ry: 2.0, fill: '#fff4cf', opacity: 0.78 }));
      }
    }
  }

  // Front curved vermilion top handrail & mid-rail
  parent.appendChild(
    el('path', {
      d: 'M762 273 Q922 213 1086 271 L1086 277.5 Q922 220 762 279 Z',
      fill: `url(#${p}vermilion)`,
      stroke: isReflection ? 'none' : INK_CRIMSON,
      'stroke-width': 0.78,
      'stroke-opacity': 0.7,
      'stroke-linejoin': 'round',
      opacity: opScale
    })
  );
  if (!isReflection) {
    parent.appendChild(
      el('path', {
        d: 'M766 273.5 Q922 214.5 1082 271.5',
        fill: 'none',
        stroke: `url(#${p}roofSunRim)`,
        'stroke-width': 1.5,
        'stroke-linecap': 'round'
      })
    );
  }
  parent.appendChild(
    el('path', {
      d: 'M764 285 Q922 227 1084 283 L1084 287.5 Q922 232 764 289.5 Z',
      fill: '#d25644',
      stroke: isReflection ? 'none' : INK_CRIMSON,
      'stroke-width': 0.68,
      'stroke-opacity': 0.62,
      opacity: opScale
    })
  );
}

function buildLayer3StreamAndBridge(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-layer-pond-bridge' });

  // Atmospheric mist wash separating shrine shore from garden stream
  g.appendChild(
    el('path', {
      d: 'M610 258 Q870 244 1140 262 L1140 296 L610 296 Z',
      fill: `url(#${p}mistWashMid)`
    })
  );

  // Lush continuous mossy shoreline grass bases BEFORE stream so stream carves cleanly through
  g.appendChild(
    el('path', {
      d: 'M592 318 C628 272 708 258 808 266 C838 268 852 278 832 292 C780 318 712 346 664 420 L592 420 Z',
      fill: `url(#${p}mossBank)`,
      opacity: 0.9
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1006 276 C1062 256 1142 254 1228 270 L1200 326 C1130 328 1068 326 1018 308 Z',
      fill: `url(#${p}mossBank)`,
      opacity: 0.88
    })
  );

  // Soft transition mist at stream entry (x: 610..735) so left calm lake flows naturally into the garden
  g.appendChild(
    el('path', {
      d: 'M560 288 C620 278 680 286 730 322 L680 420 L560 420 Z',
      fill: '#f4f2eb',
      opacity: 0.92
    })
  );

  // ---- CONTINUOUS S-CURVING WATERCOLOR STREAM ----
  g.appendChild(
    el('path', {
      d: STREAM_POLYGON_PATH,
      fill: `url(#${p}streamWater)`
    })
  );

  // ---- CLIPPED WATER INTERIOR: REAL MIRRORED REFLECTIONS + SKY SHEEN + RIPPLES ----
  const waterInterior = el('g', { 'clip-path': `url(#${p}streamClip)` });

  // Soft dawn sky mirror wash brightening center stream bend
  waterInterior.appendChild(
    el('ellipse', {
      cx: 902,
      cy: 332,
      rx: 138,
      ry: 58,
      fill: `url(#${p}streamSkyMirror)`
    })
  );

  // Sunlit sheen bands gliding across stream
  const sheen = el('g', { class: 'kyoto-water-shimmer-1', style: 'pointer-events: none;' });
  sheen.appendChild(el('ellipse', { cx: 888, cy: 356, rx: 122, ry: 22, transform: 'rotate(-14 888 356)', fill: `url(#${p}pondSunSheen)`, opacity: 0.7 }));
  sheen.appendChild(el('ellipse', { cx: 794, cy: 392, rx: 86, ry: 14, transform: 'rotate(-10 794 392)', fill: `url(#${p}pondSunSheen)`, opacity: 0.5 }));
  waterInterior.appendChild(sheen);

  // Reflected soft blush sakura cloud on water left side
  waterInterior.appendChild(
    el('ellipse', {
      cx: 760,
      cy: 368,
      rx: 68,
      ry: 24,
      fill: '#f5cfd8',
      opacity: 0.28
    })
  );

  // ACTUAL INVERTED MIRROR REFLECTION of the Taiko-bashi red bridge clipped inside water!
  const reflGroup = el('g', {
    transform: 'translate(0 606) scale(1 -0.82)',
    class: 'kyoto-water-shimmer-2'
  });
  buildBridgeArchGeometry(reflGroup, p, true);
  waterInterior.appendChild(reflGroup);

  // Soft horizontal translucent ripple strips slicing across the mirrored bridge reflection
  [
    ['M764 316 Q846 312 940 318', 2.4, 0.36],
    ['M808 332 Q896 327 988 334', 2.8, 0.42],
    ['M784 348 Q868 344 962 350', 2.5, 0.38],
    ['M758 366 Q848 361 936 368', 2.2, 0.34],
    ['M738 386 Q822 382 894 388', 2.0, 0.3]
  ].forEach(([d, sw, op]) => {
    waterInterior.appendChild(
      el('path', {
        d: d as string,
        fill: 'none',
        stroke: '#edf6f4',
        'stroke-width': sw as number,
        opacity: op as number,
        'stroke-linecap': 'round'
      })
    );
  });

  // Lily pads & floating petals inside stream
  [
    [796, 336, 12, 4.8],
    [822, 342, 9.5, 3.8],
    [958, 338, 11.5, 4.5],
    [986, 326, 8.8, 3.6],
    [852, 382, 10.5, 4.2]
  ].forEach(([cx, cy, rx, ry]) => {
    appendContactShadow(waterInterior, cx + 0.5, cy + 1.8, rx * 0.96, ry * 0.85, '#476a68', 0.22);
    waterInterior.appendChild(
      el('path', {
        d: `M${cx} ${cy} L${cx + rx * 0.85} ${cy - ry * 0.35} A${rx} ${ry} 0 1 0 ${cx + rx * 0.92} ${cy + ry * 0.28} Z`,
        fill: '#75a370',
        stroke: '#446347',
        'stroke-width': 0.58,
        'stroke-opacity': 0.56
      })
    );
  });

  [
    [786, 324], [848, 360], [926, 328], [886, 380], [968, 344], [744, 396]
  ].forEach(([px, py], i) => {
    waterInterior.appendChild(
      el('ellipse', {
        cx: px,
        cy: py,
        rx: 2.8,
        ry: 1.35,
        transform: `rotate(${i % 2 === 0 ? -18 : 22} ${px} ${py})`,
        fill: '#ffe1eb',
        opacity: 0.9
      })
    );
  });

  // 3 Animated Koi Fish (hidden in live full mode when articulated Canvas Koi swim)
  const staticKoi = el('g', { class: 'kyoto-static-only' });
  staticKoi.appendChild(buildKoiFish('#fffaf2', '#e05336', 844, 364, 0.94, -18, 'kyoto-koi-1'));
  staticKoi.appendChild(buildKoiFish('#f4a246', '#d6472c', 918, 356, 0.86, 16, 'kyoto-koi-2'));
  staticKoi.appendChild(buildKoiFish('#fff8ed', '#eb6d3b', 972, 314, 0.72, -10, 'kyoto-koi-3'));
  waterInterior.appendChild(staticKoi);

  g.appendChild(waterInterior);

  // Subtle shoreline watercolor rim softening edge of stream
  g.appendChild(
    el('path', {
      d: 'M682 418 C694 386 710 355 732 331 C760 302 800 286 856 274',
      fill: 'none',
      stroke: '#6c8a72',
      'stroke-width': 1.2,
      opacity: 0.28,
      'stroke-linecap': 'round'
    })
  );

  // Soft mossy watercolor bushes framing BOTH banks of the stream (eliminates harsh edges!)
  appendWatercolorBush(g, 712, 304, 34, 18, 1.4, { flowerDot: '#ffe0ea' });
  appendWatercolorBush(g, 764, 286, 30, 15, 2.9, { flowerDot: '#fff3c4' });
  appendWatercolorBush(g, 668, 336, 26, 16, 4.3, { shadow: '#809b6e', mid: '#abc292', highlight: '#d2ddba', flowerDot: '#ffdde8' });
  appendWatercolorBush(g, 1086, 282, 34, 16, 5.1, { flowerDot: '#ffe0ea' });
  appendWatercolorBush(g, 1134, 294, 30, 16, 6.3, { shadow: '#839d71', mid: '#a8bf8f', highlight: '#cdd9b4' });

  // Natural mossy garden boulders nestled along left & right stream curves
  const stones: Array<[number, number, number, number, string]> = [
    [728, 326, 19, 9.0, '#9fa69e'],
    [754, 312, 14, 7.2, '#8d958c'],
    [780, 300, 15, 7.0, '#a6aea5'],
    [704, 346, 18, 8.6, '#8d958c'],
    [1048, 300, 17, 7.8, '#939b92'],
    [1078, 308, 20, 8.8, '#858e86'],
    [762, 392, 22, 9.5, '#8f988f']
  ];
  stones.forEach(([cx, cy, rx, ry, fill]) => {
    appendContactShadow(g, cx + 1, cy + ry * 0.45, rx, ry * 0.65, '#4b6c6a', 0.3);
    g.appendChild(el('ellipse', { cx, cy, rx, ry, fill, stroke: INK_MID, 'stroke-width': 0.62, 'stroke-opacity': 0.46 }));
    g.appendChild(el('ellipse', { cx: cx - rx * 0.22, cy: cy - ry * 0.24, rx: rx * 0.45, ry: ry * 0.32, fill: '#e0e6dc', opacity: 0.56 }));
  });

  // ---- REAL 3/4-PERSPECTIVE TAIKO-BASHI ARCHED VERMILION BRIDGE ----
  const bridge = el('g', { class: 'kyoto-taiko-bridge' });
  appendContactShadow(bridge, 774, 308, 20, 5.0, '#536252', 0.3);
  appendContactShadow(bridge, 1076, 308, 20, 5.0, '#536252', 0.3);
  buildBridgeArchGeometry(bridge, p, false);
  g.appendChild(bridge);

  // Living micro-details: pond-bank swaying reeds & irises reacting to spring breeze
  const reedLeft = el('g', { class: 'kyoto-reed-sway-1', style: 'transform-origin: 734px 394px;' });
  [
    'M730 394 Q726 375 721 359',
    'M734 394 Q735 371 739 352',
    'M739 395 Q743 378 749 364'
  ].forEach((d, idx) => {
    reedLeft.appendChild(el('path', {
      d, fill: 'none', stroke: idx === 1 ? '#5b7c68' : '#73947d',
      'stroke-width': idx === 1 ? 1.7 : 1.35, 'stroke-linecap': 'round', opacity: 0.86
    }));
  });
  reedLeft.appendChild(el('ellipse', { cx: 739.5, cy: 351, rx: 3.1, ry: 2.0, transform: 'rotate(-22 739.5 351)', fill: '#a592c4', opacity: 0.88 }));
  g.appendChild(reedLeft);

  const reedRight = el('g', { class: 'kyoto-reed-sway-2', style: 'transform-origin: 1028px 362px;' });
  [
    'M1024 362 Q1020 347 1016 335',
    'M1029 363 Q1031 344 1036 330',
    'M1034 363 Q1039 349 1044 339'
  ].forEach((d, idx) => {
    reedRight.appendChild(el('path', {
      d, fill: 'none', stroke: idx === 1 ? '#587864' : '#789882',
      'stroke-width': idx === 1 ? 1.55 : 1.25, 'stroke-linecap': 'round', opacity: 0.82
    }));
  });
  g.appendChild(reedRight);

  // Perched pastel butterfly resting on sakura foliage with natural periodic wing fold
  const bf = el('g', { transform: 'translate(714 218) rotate(-14)' });
  const bfWingL = el('path', {
    class: 'kyoto-perched-bf-wing-l',
    style: 'transform-origin: 0px 0px;',
    d: 'M0 0 C-7 -9 -14 -7 -11 0 C-13 5 -7 9 0 3 Z',
    fill: '#fde6ec', stroke: '#c9879b', 'stroke-width': 0.55, opacity: 0.92
  });
  const bfWingR = el('path', {
    class: 'kyoto-perched-bf-wing-r',
    style: 'transform-origin: 0px 0px;',
    d: 'M0 0 C7 -9 14 -7 11 0 C13 5 7 9 0 3 Z',
    fill: '#f9d4df', stroke: '#c9879b', 'stroke-width': 0.55, opacity: 0.92
  });
  bf.appendChild(bfWingL);
  bf.appendChild(bfWingR);
  bf.appendChild(el('line', { x1: 0, y1: -3.2, x2: 0, y2: 4.2, stroke: '#5d4347', 'stroke-width': 1.0, 'stroke-linecap': 'round' }));
  g.appendChild(bf);

  return g;
}

/**
 * Foreground lower-left sakura blossom branches framing the edge & stream
 * (placed in fgSvg z:5 so Canvas water FX, Koi & petals pass naturally behind them).
 */
function buildForegroundLeftSakuraFrame(): SVGGElement {
  const g = el('g', { class: 'kyoto-fg-sakura-frame' });

  // Soft far-left bottom botanical sakura framing bough
  appendBotanicalSakuraBough(g, {
    theme: 'light',
    primaryOriginX: -6,
    primaryOriginY: 420,
    primaryD: 'M-8 422 C18 394 48 370 92 352 L94 355 C54 374 26 398 8 422 Z',
    primaryHighlightD: 'M-2 418 C22 392 50 370 90 353',
    backWashes: [
      { cx: 34, cy: 396, rx: 56, ry: 34, seed: 2.4, blossoms: 5 },
      { cx: 102, cy: 404, rx: 46, ry: 28, seed: 5.7, blossoms: 4 }
    ],
    secondaries: [
      {
        d: 'M42 384 C62 372 84 366 108 364 L108 366 C86 369 65 375 45 387 Z',
        originX: 44,
        originY: 385,
        phaseClass: 'is-a',
        twigs: [
          {
            d: 'M78 369 C92 362 108 358 122 356 L122 358 C109 360 94 364 80 371 Z',
            originX: 79,
            originY: 370,
            leaves: [{ x: 104, y: 362, len: 11, rot: -18 }],
            blossoms: [
              { x: 94, y: 366, r: 5.8, kind: 'angled', rot: -16 },
              { x: 116, y: 358, r: 5.2, kind: 'profile', rot: 20, pdx: -4, pdy: 4 },
              { x: 126, y: 364, r: 2.4, kind: 'bud', rot: 28, pdx: -6, pdy: -3 }
            ]
          }
        ]
      }
    ],
    mainBlossoms: [
      { x: 24, y: 390, r: 6.4, kind: 'full', rot: 12 },
      { x: 56, y: 370, r: 6.0, kind: 'angled', rot: -20 },
      { x: 86, y: 356, r: 5.4, kind: 'full', rot: 34 }
    ],
    loosePetals: [
      [134, 344, 3.0, 1.4, -22],
      [152, 372, 2.8, 1.3, 18]
    ]
  });

  // Foreground low cherry blossom bough gracefully anchoring bottom-left edge of stream
  appendBotanicalSakuraBough(g, {
    theme: 'light',
    primaryOriginX: 628,
    primaryOriginY: 420,
    primaryD: 'M622 422 C636 392 652 372 680 350 L683 353 C657 375 644 396 634 422 Z',
    primaryHighlightD: 'M628 418 C640 391 654 372 679 353',
    backWashes: [
      { cx: 588, cy: 372, rx: 42, ry: 26, seed: 7.1, blossoms: 5 },
      { cx: 646, cy: 344, rx: 46, ry: 28, seed: 8.2, blossoms: 6 },
      { cx: 704, cy: 366, rx: 36, ry: 22, seed: 9.3, blossoms: 4 }
    ],
    secondaries: [
      {
        d: 'M650 388 C626 375 600 368 574 366 L574 368 C598 371 624 378 647 391 Z',
        originX: 649,
        originY: 389,
        phaseClass: 'is-b',
        twigs: [
          {
            d: 'M612 372 C598 362 584 356 568 354 L568 356 C583 359 596 365 609 374 Z',
            originX: 610,
            originY: 373,
            leaves: [{ x: 586, y: 362, len: 10, rot: -156 }],
            blossoms: [
              { x: 572, y: 356, r: 5.4, kind: 'profile', rot: -26, pdx: 5, pdy: 4 },
              { x: 594, y: 368, r: 6.2, kind: 'full', rot: 14 },
              { x: 562, y: 368, r: 2.3, kind: 'bud', rot: -35, pdx: 7, pdy: -2 }
            ]
          }
        ]
      },
      {
        d: 'M660 372 C676 360 696 354 720 352 L720 354 C697 357 679 363 663 375 Z',
        originX: 662,
        originY: 373,
        phaseClass: 'is-a',
        twigs: [
          {
            d: 'M692 358 C706 364 718 370 728 378 L726 379 C716 372 704 366 690 360 Z',
            originX: 691,
            originY: 359,
            leaves: [{ x: 706, y: 356, len: 10, rot: 22 }],
            blossoms: [
              { x: 706, y: 366, r: 5.6, kind: 'angled', rot: 18 },
              { x: 722, y: 354, r: 5.0, kind: 'profile', rot: 34, pdx: -4, pdy: 4 },
              { x: 728, y: 374, r: 2.2, kind: 'bud', rot: 42, pdx: -6, pdy: -4 }
            ]
          }
        ]
      }
    ],
    mainLeaves: [
      { x: 652, y: 354, len: 12, rot: -48 },
      { x: 636, y: 348, len: 11, rot: -132 }
    ],
    mainBlossoms: [
      { x: 644, y: 348, r: 6.4, kind: 'full', rot: 22 },
      { x: 668, y: 344, r: 5.8, kind: 'angled', rot: -12 },
      { x: 682, y: 352, r: 5.4, kind: 'full', rot: 46 },
      { x: 626, y: 364, r: 5.8, kind: 'angled', rot: 16 }
    ],
    loosePetals: [
      [564, 344, 3.0, 1.4, -28],
      [738, 342, 2.8, 1.3, 24]
    ]
  });

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 4: Engawa Cedar Veranda, Chabudai (6 Props) & Redesigned Sleeping
            Calico Cat on Square Perspective Vermilion Brocade Zabuton
   -------------------------------------------------------------------------- */
function buildChabudaiAndProps(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-chabudai' });

  g.appendChild(el('polygon', { points: '968,387 1152,415 1346,345 1176,321', fill: '#754d32', opacity: 0.24 }));
  appendContactShadow(g, 985, 388, 12, 3.6, '#5c3b24', 0.34);
  appendContactShadow(g, 1142, 414, 14, 4.0, '#5c3b24', 0.34);
  appendContactShadow(g, 1162, 356, 10, 3.0, '#5c3b24', 0.28);
  appendContactShadow(g, 1316, 378, 12, 3.4, '#5c3b24', 0.32);

  g.appendChild(el('polygon', { points: '1158,326 1168,326 1166,356 1158,356', fill: '#6c4228', stroke: INK_NEAR, 'stroke-width': 0.9 }));
  g.appendChild(el('polygon', { points: '1312,334 1323,334 1320,378 1311,378', fill: '#6c4228', stroke: INK_NEAR, 'stroke-width': 0.9 }));
  g.appendChild(el('polygon', { points: '978,342 992,344 990,388 979,386', fill: `url(#${p}tableSide)`, stroke: INK_NEAR, 'stroke-width': 0.95 }));
  g.appendChild(el('polygon', { points: '1134,376 1150,376 1148,414 1136,414', fill: `url(#${p}tableSide)`, stroke: INK_NEAR, 'stroke-width': 0.95 }));

  g.appendChild(el('polygon', { points: '974,335 1142,374 1142,385 974,345', fill: '#8f5d39', stroke: INK_NEAR, 'stroke-width': 0.95, 'stroke-linejoin': 'round' }));
  g.appendChild(el('polygon', { points: '1142,374 1332,315 1332,326 1142,385', fill: '#74482a', stroke: INK_NEAR, 'stroke-width': 0.95, 'stroke-linejoin': 'round' }));

  g.appendChild(el('polygon', { points: '966,331 1152,292 1338,312 1142,372', fill: `url(#${p}tableTop)`, stroke: INK_NEAR, 'stroke-width': 1.08, 'stroke-linejoin': 'round' }));
  g.appendChild(el('polygon', { points: '966,331 1152,292 1218,299 1034,347', fill: `url(#${p}woodSheen)`, opacity: 0.72 }));
  g.appendChild(el('line', { x1: 969, y1: 331, x2: 1151, y2: 293, stroke: '#f8dfc0', 'stroke-width': 1.15, opacity: 0.68 }));
  g.appendChild(el('polygon', { points: '966,331 1142,372 1142,379 966,337', fill: '#9f6a42', stroke: INK_NEAR, 'stroke-width': 0.92 }));
  g.appendChild(el('polygon', { points: '1142,372 1338,312 1338,319 1142,379', fill: '#855533', stroke: INK_NEAR, 'stroke-width': 0.92 }));

  // Prop 1: Kakizome Scroll, Inkstone & Brush
  appendContactShadow(g, 1185, 329, 54, 12, '#69442a', 0.2, -14);
  g.appendChild(el('polygon', { points: '1118,327 1192,306 1254,321 1178,346', fill: `url(#${p}scrollPaper)`, stroke: INK_NEAR, 'stroke-width': 0.88, 'stroke-linejoin': 'round' }));
  g.appendChild(el('path', { d: 'M1168 320 Q1178 318 1188 322 M1176 315 L1173 330 M1194 324 Q1204 322 1212 325', fill: 'none', stroke: '#5a4e46', 'stroke-width': 0.95, 'stroke-linecap': 'round', opacity: 0.34 }));
  appendContactShadow(g, 1224, 317, 36, 4.5, '#613c24', 0.28, 13);
  g.appendChild(el('path', { d: 'M1188 302 L1258 318 C1262 320 1261 326 1256 326 L1186 309 C1183 307 1184 302 1188 302 Z', fill: '#c84539', stroke: INK_NEAR, 'stroke-width': 0.85 }));
  g.appendChild(el('ellipse', { cx: 1259, cy: 322, rx: 2.8, ry: 4.0, fill: '#dfb35c', stroke: INK_NEAR, 'stroke-width': 0.7 }));
  appendContactShadow(g, 1148, 340, 36, 4.8, '#613c24', 0.3, 15);
  g.appendChild(el('path', { d: 'M1112 324 L1182 343 C1186 345 1185 351 1180 351 L1110 331 C1107 329 1108 324 1112 324 Z', fill: '#c84539', stroke: INK_NEAR, 'stroke-width': 0.85 }));
  g.appendChild(el('ellipse', { cx: 1183, cy: 347, rx: 2.8, ry: 4.2, fill: '#dfb35c', stroke: INK_NEAR, 'stroke-width': 0.7 }));

  appendContactShadow(g, 1110, 348, 28, 7.2, '#5c3b23', 0.34, 8);
  g.appendChild(el('polygon', { points: '1082,337 1110,331 1138,342 1112,350', fill: '#2e3236', stroke: '#1d2024', 'stroke-width': 0.9, 'stroke-linejoin': 'round' }));
  g.appendChild(el('polygon', { points: '1082,337 1112,350 1112,355 1082,342', fill: '#1e2124', stroke: '#141719', 'stroke-width': 0.8 }));
  g.appendChild(el('ellipse', { cx: 1109, cy: 340, rx: 11, ry: 4.2, fill: '#17191c' }));
  g.appendChild(el('path', { d: 'M1102 339 Q1109 337 1115 339', fill: 'none', stroke: '#8c98a4', 'stroke-width': 0.9, opacity: 0.72 }));
  g.appendChild(el('line', { x1: 1126, y1: 338, x2: 1168, y2: 353, stroke: '#6c4932', 'stroke-width': 2.8, 'stroke-linecap': 'round' }));
  g.appendChild(el('path', { d: 'M1125 337.5 L1116 334.5 L1123 340.2 Z', fill: '#1e2024' }));

  // Prop 2: Steaming Matcha Tea Bowl
  appendContactShadow(g, 1056, 333, 20, 6.2, '#5c3b23', 0.34);
  g.appendChild(el('ellipse', { cx: 1054, cy: 330, rx: 18, ry: 7.2, fill: '#865738', stroke: INK_NEAR, 'stroke-width': 0.88 }));
  g.appendChild(el('path', { d: 'M1038 317 C1038 327 1044 332 1054 332 C1064 332 1070 327 1070 317 Z', fill: '#e6dcc8', stroke: INK_NEAR, 'stroke-width': 0.92 }));
  g.appendChild(el('ellipse', { cx: 1054, cy: 317, rx: 15.5, ry: 5.5, fill: `url(#${p}matchaTea)`, stroke: INK_NEAR, 'stroke-width': 0.78 }));
  g.appendChild(el('ellipse', { cx: 1051, cy: 316, rx: 7.5, ry: 2.2, fill: '#cde3a4', opacity: 0.58 }));
  g.appendChild(el('path', { d: 'M1040 318 C1041 323 1043 326 1046 328', fill: 'none', stroke: '#fffaf0', 'stroke-width': 1.0, opacity: 0.62, 'stroke-linecap': 'round' }));
  const steam = el('g', { fill: 'none', stroke: '#ffffff', 'stroke-linecap': 'round' });
  steam.appendChild(el('path', { d: 'M1048 312 C1044 301 1053 292 1048 280', 'stroke-width': 1.6, opacity: 0.72, class: 'kyoto-steam-1' }));
  steam.appendChild(el('path', { d: 'M1055 311 C1060 299 1051 288 1056 276', 'stroke-width': 1.8, opacity: 0.68, class: 'kyoto-steam-2' }));
  steam.appendChild(el('path', { d: 'M1061 313 C1058 303 1065 295 1061 285', 'stroke-width': 1.3, opacity: 0.58, class: 'kyoto-steam-3' }));
  g.appendChild(steam);

  // Prop 3: Bamboo Whisk (Chasen)
  appendContactShadow(g, 1083, 322, 6.5, 2.2, '#5c3b23', 0.3);
  g.appendChild(el('path', { d: 'M1079 321 L1085 321 L1087 308 C1089 302 1089 298 1082 298 C1075 298 1075 302 1077 308 Z', fill: '#dfc189', stroke: INK_NEAR, 'stroke-width': 0.82 }));
  [1078.5, 1080.5, 1082.5, 1084.5].forEach((tx) => {
    g.appendChild(el('line', { x1: tx, y1: 299, x2: tx, y2: 311, stroke: '#8c663b', 'stroke-width': 0.52 }));
  });
  g.appendChild(el('rect', { x: 1079, y: 315, width: 6, height: 6.5, rx: 1, fill: '#c8a368', stroke: INK_NEAR, 'stroke-width': 0.68 }));

  // Prop 4: Wagashi Sweets Plate + Kyusu Teapot
  appendContactShadow(g, 1128, 318, 20, 6.5, '#5c3b23', 0.32);
  g.appendChild(el('ellipse', { cx: 1126, cy: 315, rx: 18, ry: 7.5, fill: '#f2e8da', stroke: INK_NEAR, 'stroke-width': 0.85 }));
  g.appendChild(el('circle', { cx: 1120, cy: 313, r: 4.4, fill: '#f4a4bb', stroke: INK_NEAR, 'stroke-width': 0.68 }));
  g.appendChild(el('circle', { cx: 1131, cy: 313.5, r: 4.2, fill: '#fff8ec', stroke: INK_NEAR, 'stroke-width': 0.68 }));
  g.appendChild(el('circle', { cx: 1125.5, cy: 310, r: 4.0, fill: '#f7d983', stroke: INK_NEAR, 'stroke-width': 0.68 }));

  appendContactShadow(g, 1166, 309, 15, 4.8, '#5c3b23', 0.32);
  g.appendChild(el('ellipse', { cx: 1164, cy: 300, rx: 13.5, ry: 10.5, fill: '#b8764c', stroke: INK_NEAR, 'stroke-width': 0.92 }));
  g.appendChild(el('path', { d: 'M1151 299 L1143 294 L1145 301 L1152 303 Z', fill: '#a96840', stroke: INK_NEAR, 'stroke-width': 0.8 }));
  g.appendChild(el('ellipse', { cx: 1164, cy: 291, rx: 7.2, ry: 2.6, fill: '#cb885b', stroke: INK_NEAR, 'stroke-width': 0.72 }));
  g.appendChild(el('circle', { cx: 1164, cy: 288.5, r: 2.1, fill: '#a2603a', stroke: INK_NEAR, 'stroke-width': 0.68 }));
  g.appendChild(el('path', { d: 'M1153 296 C1154 291 1158 289 1162 289', fill: 'none', stroke: '#f7dcc0', 'stroke-width': 1.15, opacity: 0.62, 'stroke-linecap': 'round' }));
  g.appendChild(el('path', { d: 'M1156 292 C1155 279 1173 279 1172 292', fill: 'none', stroke: '#6e472d', 'stroke-width': 2.0, 'stroke-linecap': 'round' }));

  // Prop 5: Yellow Ume Bonsai
  const bonsai = el('g', { class: 'kyoto-bonsai' });
  appendContactShadow(bonsai, 1236, 314, 34, 6.8, '#533520', 0.36);
  bonsai.appendChild(el('polygon', { points: '1200,298 1242,292 1272,302 1230,309', fill: '#4d5054', stroke: INK_NEAR, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }));
  bonsai.appendChild(el('polygon', { points: '1200,298 1230,309 1230,318 1203,307', fill: '#3a3d42', stroke: INK_NEAR, 'stroke-width': 0.88 }));
  bonsai.appendChild(el('polygon', { points: '1230,309 1272,302 1269,311 1230,318', fill: '#2e3136', stroke: INK_NEAR, 'stroke-width': 0.88 }));
  bonsai.appendChild(el('ellipse', { cx: 1236, cy: 299, rx: 22, ry: 5.2, fill: '#7c9964', stroke: '#4c613d', 'stroke-width': 0.65 }));
  appendTaperedBranch(
    bonsai,
    'M1233 299 C1229 285 1241 276 1231 264 C1220 253 1204 256 1196 248 L1197 246 C1207 253 1223 249 1236 262 C1247 275 1237 285 1240 299 Z',
    '#583b2e',
    { stroke: INK_NEAR, strokeWidth: 0.68, strokeOpacity: 0.72, highlightD: 'M1234 296 C1232 284 1241 276 1232 265', highlightStroke: '#9c725c', highlightWidth: 0.9, highlightOpacity: 0.45 }
  );
  appendTaperedBranch(bonsai, 'M1233 266 C1248 258 1264 261 1276 254 L1275 252 C1263 258 1247 254 1232 263 Z', '#583b2e', { stroke: INK_NEAR, strokeWidth: 0.55, strokeOpacity: 0.6 });
  appendTaperedBranch(bonsai, 'M1232 276 C1220 272 1208 274 1198 268 L1199 266 C1209 271 1221 269 1233 273 Z', '#583b2e', { stroke: INK_NEAR, strokeWidth: 0.52, strokeOpacity: 0.58 });
  appendTaperedBranch(bonsai, 'M1237 260 C1240 247 1248 239 1258 234 L1257 232 C1246 237 1237 246 1234 259 Z', '#583b2e', { stroke: INK_NEAR, strokeWidth: 0.52, strokeOpacity: 0.58 });
  [
    [1198, 248, 5.2], [1212, 242, 4.8], [1228, 246, 5.5], [1246, 238, 5.2],
    [1262, 242, 4.8], [1274, 254, 5.2], [1256, 258, 5.0], [1202, 268, 4.6],
    [1220, 264, 5.0], [1242, 272, 4.5], [1266, 270, 4.4]
  ].forEach(([bx, by, br], idx) => {
    appendSakuraBlossom(bonsai, bx, by, br, {
      fill: idx % 2 === 0 ? '#fce38a' : '#f7cd63',
      innerFill: '#d98a36',
      stroke: '#7a5230',
      strokeWidth: 0.48,
      strokeOpacity: 0.48,
      stamenGlow: idx % 3 === 0,
      rotation: idx * 29
    });
  });
  g.appendChild(bonsai);

  return g;
}

/* Redesigned Square Perspective Vermilion Brocade Zabuton + Sleeping Calico Cat */
function buildSleepingCalicoCat(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-sleeping-cat-wrap' });

  // Grounded AO shadow beneath the square zabuton cushion
  g.appendChild(
    el('polygon', {
      points: '1178,386 1272,354 1368,378 1280,418',
      fill: '#5c3a22',
      opacity: 0.28
    })
  );

  // Perspective SQUARE plump vermilion brocade zabuton cushion (4 corner pinches + side thickness!)
  g.appendChild(
    el('path', {
      d: 'M1182 378 Q1230 398 1276 410 Q1322 396 1364 374 L1366 382 Q1322 405 1276 417 Q1228 405 1180 385 Z',
      fill: `url(#${p}zabutonSide)`,
      stroke: INK_NEAR,
      'stroke-width': 0.95,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1182 376 C1214 358 1244 348 1274 342 C1308 350 1338 360 1364 372 C1336 388 1306 399 1276 408 C1240 398 1208 388 1182 376 Z',
      fill: `url(#${p}zabutonTop)`,
      stroke: INK_NEAR,
      'stroke-width': 1.0,
      'stroke-linejoin': 'round'
    })
  );
  // Subtle quilted gold brocade damask border & corner seam creases
  g.appendChild(
    el('path', {
      d: 'M1195 376 C1222 362 1248 354 1274 349 C1302 356 1326 364 1350 373 C1326 385 1300 394 1275 401 C1244 393 1218 385 1195 376 Z',
      fill: 'none',
      stroke: '#ecc66d',
      'stroke-width': 0.9,
      'stroke-dasharray': '3 2.5',
      opacity: 0.72
    })
  );
  // Tiny gold floral brocade motifs along front-left lip
  [[1226, 389], [1248, 396], [1298, 394], [1322, 385]].forEach(([fx, fy]) => {
    g.appendChild(el('circle', { cx: fx, cy: fy, r: 2.2, fill: 'none', stroke: '#f0ce79', 'stroke-width': 0.85, opacity: 0.72 }));
    g.appendChild(el('circle', { cx: fx, cy: fy, r: 0.85, fill: '#f6d88b', opacity: 0.8 }));
  });
  // Soft corner fabric creases
  g.appendChild(el('path', { d: 'M1185 376 Q1198 377 1206 374 M1360 372 Q1348 374 1340 371 M1276 406 Q1275 397 1273 392', fill: 'none', stroke: '#7a1c19', 'stroke-width': 0.85, opacity: 0.55, 'stroke-linecap': 'round' }));
  // 4 golden silk corner tassels
  [
    'M1182 379 L1172 385 L1176 389 L1185 383 Z',
    'M1274 342 L1274 334 L1279 335 L1278 343 Z',
    'M1364 373 L1374 379 L1370 384 L1360 377 Z',
    'M1276 409 L1276 419 L1282 418 L1280 409 Z'
  ].forEach((d) => {
    g.appendChild(el('path', { d, fill: '#e6b852', stroke: INK_NEAR, 'stroke-width': 0.65, 'stroke-linejoin': 'round' }));
  });

  // Soft cushion indentation contact shadow beneath curled cat
  appendContactShadow(g, 1272, 381, 56, 13, '#5f1513', 0.44, -4);

  // ---- ANATOMICAL SLEEPING CALICO CAT (Full Redraw — shared identity w/ Dark!) ----
  const cat = el('g', {
    class: 'kyoto-cat-breathe',
    style: 'transform-origin: 1272px 380px;'
  });

  // Plush curled croissant body arching naturally with soft sepia contour
  cat.appendChild(
    el('path', {
      d: 'M1222 369 C1222 351 1236 338 1258 335 C1281 332 1305 337 1319 348 C1331 358 1331 372 1319 381 C1307 390 1279 392 1252 388 C1232 385 1222 377 1222 369 Z',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.62,
      'stroke-opacity': 0.62,
      'stroke-linejoin': 'round'
    })
  );
  // Subtle rounded hip/belly volume shading
  cat.appendChild(
    el('path', {
      d: 'M1248 380 C1268 388 1296 388 1314 378',
      fill: 'none',
      stroke: '#c9b7a2',
      'stroke-width': 1.2,
      opacity: 0.45,
      'stroke-linecap': 'round'
    })
  );

  // Cohesive painterly calico patches (warm ginger & espresso-charcoal)
  cat.appendChild(
    el('path', {
      d: 'M1261 336 C1279 333 1297 336 1307 347 C1298 357 1282 359 1268 353 C1260 349 1258 341 1261 336 Z',
      fill: `url(#${p}catGinger)`
    })
  );
  cat.appendChild(
    el('path', {
      d: 'M1289 343 C1306 343 1320 351 1324 363 C1314 369 1300 369 1292 361 C1286 355 1285 347 1289 343 Z',
      fill: `url(#${p}catCharcoal)`
    })
  );
  cat.appendChild(
    el('path', {
      d: 'M1248 346 C1256 340 1266 342 1270 350 C1265 358 1254 359 1247 354 Z',
      fill: `url(#${p}catGinger)`,
      opacity: 0.92
    })
  );
  // Delicate tabby warmth strokes inside ginger patch
  cat.appendChild(
    el('path', {
      d: 'M1274 340 Q1282 345.5 1288 340.5 M1278 346.5 Q1286 351.5 1293 346.5',
      fill: 'none',
      stroke: '#b56326',
      'stroke-width': 0.82,
      opacity: 0.42,
      'stroke-linecap': 'round'
    })
  );

  // Independent fluffy curled tail tip for lazy subtle motion
  const tail = el('g', {
    class: 'kyoto-cat-tail-tip',
    style: 'transform-origin: 1318px 368px;'
  });
  tail.appendChild(
    el('path', {
      d: 'M1320 365 C1329 374 1322 386 1304 389 C1288 391 1274 389 1272 384 C1271 380 1278 378 1286 379 C1299 381 1313 376 1315 367 Z',
      fill: `url(#${p}catCharcoal)`,
      stroke: INK_NEAR,
      'stroke-width': 0.58,
      'stroke-opacity': 0.6,
      'stroke-linejoin': 'round'
    })
  );
  tail.appendChild(el('ellipse', { cx: 1308, cy: 382, rx: 5.2, ry: 3.1, transform: 'rotate(-20 1308 382)', fill: `url(#${p}catGinger)` }));
  tail.appendChild(el('ellipse', { cx: 1277, cy: 384, rx: 4.6, ry: 2.6, fill: `url(#${p}catCream)` }));
  cat.appendChild(tail);

  // Soft pillowy cheeks & balanced rounded feline head
  cat.appendChild(
    el('path', {
      d: 'M1221 368 C1221 357.5 1230 349.5 1242 349.5 C1255 349.5 1263 357.5 1263 368 C1263 377 1255 383 1242 383 C1229 383 1221 377 1221 368 Z',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.60,
      'stroke-opacity': 0.62
    })
  );
  cat.appendChild(el('path', { d: 'M1240 350.2 C1251 350.8 1260 356 1262 365 C1254 366 1246 361 1240 350.2 Z', fill: `url(#${p}catGinger)` }));
  cat.appendChild(el('path', { d: 'M1224 361 C1226 355 1231 351 1237 351 C1235 358 1230 362 1224 361 Z', fill: `url(#${p}catCharcoal)` }));

  // Dainty ears — left ear has subtle sleeping twitch
  const earL = el('g', {
    class: 'kyoto-cat-ear-twitch-light',
    style: 'transform-origin: 1232px 353px;'
  });
  earL.appendChild(
    el('path', {
      d: 'M1225 357 Q1222 345.5 1225 341.8 Q1232 345 1238 351 Z',
      fill: `url(#${p}catCharcoal)`,
      stroke: INK_NEAR,
      'stroke-width': 0.6,
      'stroke-opacity': 0.62,
      'stroke-linejoin': 'round'
    })
  );
  earL.appendChild(el('path', { d: 'M1227 354 Q1226 347 1228 345.5 Q1232 348 1235 351 Z', fill: `url(#${p}catEarPink)`, opacity: 0.86 }));
  cat.appendChild(earL);

  const earR = el('g', {
    class: 'kyoto-cat-ear-twitch-light-r',
    style: 'transform-origin: 1253px 353px;'
  });
  earR.appendChild(
    el('path', {
      d: 'M1247 352 Q1254 344.8 1260 344 Q1261 351 1258 359 Z',
      fill: `url(#${p}catGinger)`,
      stroke: INK_NEAR,
      'stroke-width': 0.6,
      'stroke-opacity': 0.62,
      'stroke-linejoin': 'round'
    })
  );
  earR.appendChild(el('path', { d: 'M1250 352 Q1255 347 1257.5 347.5 Q1258 352 1255.5 356 Z', fill: `url(#${p}catEarPink)`, opacity: 0.86 }));
  cat.appendChild(earR);

  // Warm golden morning rim highlight sweeping across crown & arched spine
  cat.appendChild(
    el('path', {
      d: 'M1228 357 C1234 351 1242 349 1250 350 M1256 338 C1276 332.5 1300 335 1316 345',
      fill: 'none',
      stroke: '#fff7e0',
      'stroke-width': 1.45,
      'stroke-linecap': 'round',
      opacity: 0.86
    })
  );

  // Soft rosy sleeping cheeks
  cat.appendChild(el('ellipse', { cx: 1230, cy: 372, rx: 4.2, ry: 2.0, fill: '#f6b8c0', opacity: 0.46 }));
  cat.appendChild(el('ellipse', { cx: 1253, cy: 372, rx: 4.2, ry: 2.0, fill: '#f6b8c0', opacity: 0.46 }));

  // Peaceful downward-curved closed eyelids w/ rare drowsy flutter
  const lids = el('g', {
    class: 'kyoto-cat-eyelid-flutter',
    style: 'transform-origin: 1242px 369px;'
  });
  lids.appendChild(el('path', { d: 'M1231 367 Q1235.5 371 1240 367', fill: 'none', stroke: '#4a352c', 'stroke-width': 1.1, 'stroke-linecap': 'round' }));
  lids.appendChild(el('path', { d: 'M1245 367 Q1249.5 371 1254 367', fill: 'none', stroke: '#4a352c', 'stroke-width': 1.1, 'stroke-linecap': 'round' }));
  cat.appendChild(lids);

  // Tiny triangular pink nose & serene smile
  cat.appendChild(el('polygon', { points: '1241,370.5 1244,370.5 1242.5,372.6', fill: '#e08993' }));
  cat.appendChild(el('path', { d: 'M1239 374 Q1241 376 1242.5 373.5 Q1244 376 1246 374', fill: 'none', stroke: '#6c4f44', 'stroke-width': 0.78, 'stroke-linecap': 'round' }));

  // Delicate whiskers with rare dreaming quiver
  cat.appendChild(
    el('path', {
      class: 'kyoto-cat-whisker-quiver',
      style: 'transform-origin: 1242px 371px;',
      d: 'M1226 370 L1215 367.5 M1225 373.5 L1215 375 M1258 370 L1268 367.5 M1259 373.5 L1268 375',
      stroke: INK_SOFT,
      'stroke-width': 0.6,
      'stroke-opacity': 0.66,
      'stroke-linecap': 'round'
    })
  );

  // Tucked plush white paws under chin
  cat.appendChild(el('ellipse', { cx: 1233, cy: 381.5, rx: 7.4, ry: 4.0, fill: `url(#${p}catCream)`, stroke: INK_NEAR, 'stroke-width': 0.56, 'stroke-opacity': 0.58 }));
  cat.appendChild(el('ellipse', { cx: 1249, cy: 382.5, rx: 7.4, ry: 4.0, fill: `url(#${p}catCream)`, stroke: INK_NEAR, 'stroke-width': 0.56, 'stroke-opacity': 0.58 }));
  cat.appendChild(el('path', { d: 'M1231 382.5 L1231 384.5 M1235 382.5 L1235 384.5 M1247 383.5 L1247 385.5 M1251 383.5 L1251 385.5', stroke: '#b89f90', 'stroke-width': 0.62, 'stroke-linecap': 'round' }));

  g.appendChild(cat);
  return g;
}

function buildLayer4EngawaTableCat(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-layer-engawa' });

  g.appendChild(
    el('polygon', {
      points: '858,420 1335,268 1400,274 1400,420',
      fill: `url(#${p}engawaWood)`,
      stroke: INK_NEAR,
      'stroke-width': 1.05,
      'stroke-linejoin': 'round'
    })
  );
  // Subtle deck continuation edge along far-bottom so stream frames snugly against cedar boards
  g.appendChild(
    el('polygon', {
      points: '858,420 1335,268 1335,277 886,420',
      fill: '#a67346',
      stroke: INK_NEAR,
      'stroke-width': 0.85
    })
  );
  g.appendChild(
    el('polygon', {
      points: '888,420 1070,350 1300,278 1400,286 1400,354 1120,420',
      fill: `url(#${p}woodSheen)`,
      opacity: 0.74
    })
  );
  g.appendChild(el('line', { x1: 862, y1: 418.5, x2: 1334, y2: 268.5, stroke: '#fff0cc', 'stroke-width': 1.35, opacity: 0.68 }));

  [
    [914, 420, 1348, 279],
    [978, 420, 1362, 290],
    [1048, 420, 1378, 302],
    [1128, 420, 1396, 316],
    [1214, 420, 1400, 338],
    [1306, 420, 1400, 368]
  ].forEach(([x1, y1, x2, y2]) => {
    g.appendChild(el('line', { x1, y1, x2, y2, stroke: '#8a5d3a', 'stroke-width': 0.88, opacity: 0.56 }));
  });

  // Open cedar Engawa veranda deck (right-side Shoji door & tall pillar removed for open Washi horizon!)
  g.appendChild(buildChabudaiAndProps(p));
  g.appendChild(buildSleepingCalicoCat(p));

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 5: Upper-Right Wooden Eaves, Tapered Sakura Bough, Fūrin & 3 Cranes
   -------------------------------------------------------------------------- */
function buildOrigamiCrane(p: string, x: number, y: number, scale: number, rot: number, threadH: number): SVGGElement {
  const g = el('g', { transform: `translate(${x} ${y})` });
  g.appendChild(el('line', { x1: 0, y1: -threadH, x2: 0, y2: -3, stroke: '#b68e4d', 'stroke-width': 0.8, opacity: 0.78 }));

  const crane = el('g', { transform: `rotate(${rot}) scale(${scale})` });
  crane.appendChild(el('polygon', { points: '-2,-2 -13,-14 3,-5', fill: '#d9a446', stroke: INK_NEAR, 'stroke-width': 0.72, 'stroke-opacity': 0.78, 'stroke-linejoin': 'round' }));
  crane.appendChild(el('polygon', { points: '-9,1 0,-5 10,1 0,6', fill: `url(#${p}goldPaper)`, stroke: INK_NEAR, 'stroke-width': 0.72, 'stroke-opacity': 0.8, 'stroke-linejoin': 'round' }));
  crane.appendChild(el('polygon', { points: '-1,-1 15,-12 7,2', fill: '#f9e18c', stroke: INK_NEAR, 'stroke-width': 0.72, 'stroke-opacity': 0.8, 'stroke-linejoin': 'round' }));
  crane.appendChild(el('line', { x1: -1, y1: -1, x2: 14, y2: -11, stroke: '#fffbe6', 'stroke-width': 0.9, opacity: 0.85 }));
  crane.appendChild(el('polygon', { points: '-8,1 -16,-7 -19,-4 -14,-2 -6,3', fill: '#e6b856', stroke: INK_NEAR, 'stroke-width': 0.68, 'stroke-linejoin': 'round' }));
  crane.appendChild(el('polygon', { points: '8,1 18,-6 11,4', fill: '#cfa042', stroke: INK_NEAR, 'stroke-width': 0.68, 'stroke-linejoin': 'round' }));
  g.appendChild(crane);
  return g;
}

function buildLayer5EavesAndHanging(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-layer-eaves' });

  // Open overhanging botanical watercolor sakura bough extending from upper-right edge
  // Multi-tier elastic wind hierarchy (primary -> secondary -> terminal twigs)
  appendBotanicalSakuraBough(g, {
    theme: 'light',
    primaryOriginX: 1408,
    primaryOriginY: 32,
    primaryD: 'M1412 38 C1338 48 1240 58 1164 68 C1048 80 912 76 824 91 C784 97 748 96 714 82 L715 80 C750 92 786 92 823 86 C911 70 1044 72 1162 59 C1238 48 1336 36 1412 22 Z',
    primaryHighlightD: 'M1402 28 C1332 42 1236 52 1162 63 C1046 75 912 72 824 87',
    backWashes: [
      { cx: 1326, cy: 38, rx: 66, ry: 32, seed: 3.3, blossoms: 6 },
      { cx: 1212, cy: 62, rx: 56, ry: 26, seed: 6.2, blossoms: 5 },
      { cx: 1020, cy: 76, rx: 54, ry: 26, seed: 1.7, blossoms: 5 },
      { cx: 836, cy: 78, rx: 52, ry: 25, seed: 4.5, blossoms: 4 }
    ],
    secondaries: [
      {
        d: 'M1187 66 C1156 87 1127 107 1090 120 L1089 118 C1125 104 1153 84 1182 64 Z',
        originX: 1185,
        originY: 65,
        highlightD: 'M1184 64 C1154 84 1126 104 1092 117',
        phaseClass: 'is-a',
        clusterWashes: [{ cx: 1138, cy: 102, rx: 38, ry: 22, seed: 2.9, blossoms: 4 }],
        twigs: [
          {
            d: 'M1135 95 C1153 109 1169 123 1184 136 L1182 137 C1167 125 1151 111 1132 97 Z',
            originX: 1134,
            originY: 96,
            leaves: [{ x: 1164, y: 120, len: 11, rot: 46 }],
            blossoms: [
              { x: 1168, y: 118, r: 6.2, kind: 'full', rot: 22 },
              { x: 1184, y: 134, r: 5.4, kind: 'profile', rot: 36, pdx: -4, pdy: -5 },
              { x: 1192, y: 142, r: 2.4, kind: 'bud', rot: 42, pdx: -6, pdy: -4 }
            ]
          }
        ]
      },
      {
        d: 'M1046 75 C1023 93 1005 105 978 116 L977 114 C1003 102 1021 90 1042 73 Z',
        originX: 1044,
        originY: 74,
        phaseClass: 'is-b',
        twigs: [
          {
            d: 'M1012 96 C1004 108 996 116 984 122 L983 120 C994 114 1001 106 1009 94 Z',
            originX: 1010,
            originY: 95,
            leaves: [{ x: 1022, y: 88, len: 10, rot: -140 }],
            blossoms: [
              { x: 988, y: 108, r: 6.0, kind: 'angled', rot: -18 },
              { x: 974, y: 116, r: 5.2, kind: 'profile', rot: -26, pdx: 4, pdy: -4 },
              { x: 1016, y: 88, r: 6.6, kind: 'full', rot: 12 }
            ]
          }
        ]
      },
      {
        d: 'M930 80 C908 97 891 113 870 128 L869 126 C888 110 904 94 926 78 Z',
        originX: 928,
        originY: 79,
        phaseClass: 'is-a',
        twigs: [
          {
            d: 'M869 83 C842 66 820 50 794 42 L795 40 C822 48 845 63 872 80 Z',
            originX: 870,
            originY: 81,
            leaves: [{ x: 832, y: 64, len: 11, rot: -152 }],
            blossoms: [
              { x: 806, y: 48, r: 6.2, kind: 'angled', rot: -24 },
              { x: 828, y: 62, r: 6.8, kind: 'full', rot: 26 },
              { x: 792, y: 42, r: 2.5, kind: 'bud', rot: -38, pdx: 5, pdy: 2 }
            ]
          }
        ]
      },
      {
        d: 'M1316 44 C1292 66 1268 82 1240 94 L1239 92 C1266 79 1289 62 1312 40 Z',
        originX: 1314,
        originY: 42,
        phaseClass: 'is-b',
        twigs: [
          {
            d: 'M1276 74 C1268 88 1258 96 1246 102 L1245 100 C1256 94 1265 86 1273 72 Z',
            originX: 1274,
            originY: 73,
            leaves: [{ x: 1296, y: 58, len: 12, rot: 24 }],
            blossoms: [
              { x: 1246, y: 76, r: 6.6, kind: 'full', rot: 16 },
              { x: 1292, y: 56, r: 7.0, kind: 'full', rot: 38 },
              { x: 1268, y: 88, r: 5.2, kind: 'profile', rot: 28, pdx: -3, pdy: -6 }
            ]
          }
        ]
      }
    ],
    mainLeaves: [
      { x: 764, y: 88, len: 11, rot: -158 },
      { x: 960, y: 74, len: 12, rot: -36 },
      { x: 1222, y: 56, len: 11, rot: -144 }
    ],
    mainBlossoms: [
      { x: 720, y: 82, r: 2.5, kind: 'bud', rot: -42, pdx: 5, pdy: -2 },
      { x: 736, y: 86, r: 5.8, kind: 'profile', rot: -20, pdx: 4, pdy: -4 },
      { x: 762, y: 92, r: 6.8, kind: 'full', rot: 18 },
      { x: 786, y: 78, r: 6.2, kind: 'angled', rot: -14 },
      { x: 852, y: 82, r: 7.8, kind: 'full', rot: 34 },
      { x: 886, y: 74, r: 7.0, kind: 'full', rot: 6 },
      { x: 878, y: 114, r: 6.0, kind: 'angled', rot: 22 },
      { x: 906, y: 98, r: 6.6, kind: 'full', rot: 48 },
      { x: 944, y: 76, r: 7.4, kind: 'full', rot: 14 },
      { x: 1054, y: 72, r: 7.8, kind: 'full', rot: 28 },
      { x: 1104, y: 112, r: 6.2, kind: 'angled', rot: -18 },
      { x: 1132, y: 94, r: 7.0, kind: 'full', rot: 42 },
      { x: 1208, y: 86, r: 7.2, kind: 'full', rot: 12 },
      { x: 1338, y: 42, r: 7.4, kind: 'full', rot: 24 },
      { x: 1378, y: 30, r: 6.8, kind: 'angled', rot: -8 },
      { x: 1036, y: 96, r: 2.4, kind: 'bud', rot: 28, pdx: -4, pdy: -5 },
      { x: 916, y: 114, r: 2.3, kind: 'bud', rot: -26, pdx: 3, pdy: -6 }
    ],
    loosePetals: [
      [744, 116, 3.4, 1.6, -24],
      [838, 126, 3.0, 1.4, 18],
      [1012, 128, 3.2, 1.5, -32],
      [1156, 148, 2.8, 1.3, 26]
    ]
  });

  // Glass Wind Chime (Fūrin) hanging directly from the sakura bough
  const furin = el('g', { class: 'kyoto-chime-sway', style: 'transform-origin: 935px 72px;' });
  furin.appendChild(el('line', { x1: 935, y1: 72, x2: 935, y2: 88, stroke: '#9f4038', 'stroke-width': 1.1 }));
  furin.appendChild(el('path', { d: 'M921 102 C921 90 927 86 935 86 C943 86 949 90 949 102 C949 109 945 114 942 115 L928 115 C925 114 921 109 921 102 Z', fill: `url(#${p}furinGlass)`, stroke: '#6c8491', 'stroke-width': 0.92 }));
  furin.appendChild(el('path', { d: 'M925.5 96 C925.5 90.5 929 88.5 933 88.5', fill: 'none', stroke: '#ffffff', 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: 0.92 }));
  furin.appendChild(el('path', { d: 'M944 93 C946.5 97 946.5 103 944.5 107', fill: 'none', stroke: '#fff7e0', 'stroke-width': 0.95, 'stroke-linecap': 'round', opacity: 0.58 }));
  appendSakuraBlossom(furin, 938, 102, 4.2, { fill: '#f9b8cd', stroke: '#a05d72', strokeWidth: 0.38, strokeOpacity: 0.45 });
  furin.appendChild(el('ellipse', { cx: 935, cy: 115, rx: 7.2, ry: 2.2, fill: 'none', stroke: '#6c8491', 'stroke-width': 0.82 }));
  furin.appendChild(el('line', { x1: 935, y1: 108, x2: 935, y2: 126, stroke: '#8c6b58', 'stroke-width': 0.82 }));
  furin.appendChild(el('circle', { cx: 935, cy: 113, r: 2.1, fill: '#d87c8a' }));
  furin.appendChild(el('path', { d: 'M930 125 L940 125 C941 139 938 150 934 162 L924 159 C928 148 931 138 930 125 Z', fill: '#fff5df', stroke: INK_SOFT, 'stroke-width': 0.78, 'stroke-opacity': 0.68, 'stroke-linejoin': 'round' }));
  furin.appendChild(el('path', { d: 'M931 136 Q935 134 938 136 M929 146 Q933 144 936 146', fill: 'none', stroke: '#d8a556', 'stroke-width': 0.8 }));
  g.appendChild(furin);

  // Crimson Agemaki knot & tassel hanging directly from the sakura bough
  const tassel = el('g', { class: 'kyoto-tassel-sway', style: 'transform-origin: 1080px 66px;' });
  tassel.appendChild(el('line', { x1: 1080, y1: 66, x2: 1080, y2: 86, stroke: '#b8322c', 'stroke-width': 1.7 }));
  tassel.appendChild(el('circle', { cx: 1075.5, cy: 90, r: 3.8, fill: 'none', stroke: '#c43630', 'stroke-width': 1.9 }));
  tassel.appendChild(el('circle', { cx: 1084.5, cy: 90, r: 3.8, fill: 'none', stroke: '#c43630', 'stroke-width': 1.9 }));
  tassel.appendChild(el('circle', { cx: 1080, cy: 90, r: 3.2, fill: '#d8453c', stroke: INK_NEAR, 'stroke-width': 0.7 }));
  tassel.appendChild(el('rect', { x: 1077, y: 97, width: 6, height: 4.5, rx: 1.5, fill: '#e5b85c', stroke: INK_NEAR, 'stroke-width': 0.65 }));
  tassel.appendChild(el('line', { x1: 1078, y1: 98.2, x2: 1082, y2: 98.2, stroke: '#fff6d6', 'stroke-width': 0.8, opacity: 0.8 }));
  tassel.appendChild(el('path', { d: 'M1077 101.5 L1083 101.5 L1086 134 C1082 138 1078 138 1074 134 Z', fill: '#c83b33', stroke: INK_NEAR, 'stroke-width': 0.78 }));
  [1078, 1080, 1082].forEach((tx) => {
    tassel.appendChild(el('line', { x1: tx, y1: 104, x2: tx, y2: 133, stroke: '#93221d', 'stroke-width': 0.6, opacity: 0.65 }));
  });
  g.appendChild(tassel);

  // 3 Golden Origami Cranes hanging gracefully from the upper-right sakura bough
  const cranes = el('g', { class: 'kyoto-crane-sway', style: 'transform-origin: 1240px 58px;' });
  cranes.appendChild(buildOrigamiCrane(p, 1212, 114, 0.92, -6, 52));
  cranes.appendChild(buildOrigamiCrane(p, 1266, 102, 0.86, 8, 48));
  cranes.appendChild(buildOrigamiCrane(p, 1236, 148, 0.96, -3, 86));
  g.appendChild(cranes);

  return g;
}

/* --------------------------------------------------------------------------
   PUBLIC BUILDERS: Combined SVG (Gallery Preview) + 3 Depth Layers (Live Hero)
   -------------------------------------------------------------------------- */
function makeLightSvgShell(className: string): SVGSVGElement {
  return el('svg', {
    class: className,
    viewBox: '0 0 1400 420',
    preserveAspectRatio: 'xMaxYMid slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
}

export function createKyotoLightHeroSvg(opts?: { idPrefix?: string }): SVGSVGElement {
  const p = opts?.idPrefix || 'kyHeroLt_';
  const svg = makeLightSvgShell('kyoto-hero-svg kyoto-hero-svg-light');

  const defs = el('defs');
  buildDefs(defs, p);
  svg.appendChild(defs);

  svg.appendChild(buildLayer1SkyAndMountains(p));
  const layer2 = el('g', { class: 'kyoto-layer-midground' });
  layer2.appendChild(buildToriiGate(p));
  layer2.appendChild(buildFiveStoryPagoda(p));
  layer2.appendChild(buildMidgroundSakuraTrees());
  svg.appendChild(layer2);
  svg.appendChild(buildLayer3StreamAndBridge(p));
  svg.appendChild(buildForegroundLeftSakuraFrame());
  svg.appendChild(buildLayer4EngawaTableCat(p));
  svg.appendChild(buildLayer5EavesAndHanging(p));

  return svg;
}

/**
 * 3-layer split for depth-interleaved Canvas FX:
 *   bgSvg (z:1) -> #kyotoHeroSkyCanvas (z:2) -> midSvg (z:3) ->
 *   #kyotoHeroWaterCanvas (z:4) -> fgSvg (z:5) -> scrim (z:6) -> copy (z:7)
 */
export function createKyotoLightHeroLayers(opts?: { idPrefix?: string }): {
  bgSvg: SVGSVGElement;
  midSvg: SVGSVGElement;
  fgSvg: SVGSVGElement;
} {
  const base = opts?.idPrefix || 'kyHeroLt_';

  const bgSvg = makeLightSvgShell('kyoto-hero-svg kyoto-hero-svg-light kyoto-hero-bg');
  const bgP = `${base}bg_`;
  const bgDefs = el('defs');
  buildDefs(bgDefs, bgP);
  bgSvg.appendChild(bgDefs);
  bgSvg.appendChild(buildLayer1SkyAndMountains(bgP));

  const midSvg = makeLightSvgShell('kyoto-hero-svg kyoto-hero-svg-light kyoto-hero-mid');
  const midP = `${base}mid_`;
  const midDefs = el('defs');
  buildDefs(midDefs, midP);
  midSvg.appendChild(midDefs);
  const layer2 = el('g', { class: 'kyoto-layer-midground' });
  layer2.appendChild(buildToriiGate(midP));
  layer2.appendChild(buildFiveStoryPagoda(midP));
  layer2.appendChild(buildMidgroundSakuraTrees());
  midSvg.appendChild(layer2);
  midSvg.appendChild(buildLayer3StreamAndBridge(midP));

  const fgSvg = makeLightSvgShell('kyoto-hero-svg kyoto-hero-svg-light kyoto-hero-fg');
  const fgP = `${base}fg_`;
  const fgDefs = el('defs');
  buildDefs(fgDefs, fgP);
  fgSvg.appendChild(fgDefs);
  fgSvg.appendChild(buildForegroundLeftSakuraFrame());
  fgSvg.appendChild(buildLayer4EngawaTableCat(fgP));
  fgSvg.appendChild(buildLayer5EavesAndHanging(fgP));

  return { bgSvg, midSvg, fgSvg };
}

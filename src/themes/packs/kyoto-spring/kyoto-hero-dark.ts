/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   DARK MODE MASTER HERO SVG — "Đêm Giao Thừa: Đền Đèn Lồng & Hồ Hoa Đăng"
   - 100% handcrafted multi-layered vector SVG (viewBox="0 0 1400 420")
   - Atmospheric twilight indigo night style:
     * Depth-based 3-tier night ink (haze-soft far -> subtle mid -> crisp near)
     * Wide moonlight haze & indigo mist washes separating mountains & temple
     * Broken wavy liquid light reflections beneath temple & Chochin lanterns
     * Warm amber light spill from Shoji door & Andon lamp across balcony/desk
     * Amber rim light on sitting calico cat, handrail, desk, teacup & Daruma
     * Grounded AO contact shadows & foreground night sakura twig framing
   - Zero static raster images, zero SVG <filter>, zero innerHTML, zero emoji.
   - Left 40% (x: 0..560) kept serene & uncluttered for Hero typography.
   ========================================================================== */

import { DARK_DISTANT_SHORE_LIGHTS } from './config';
import {
  addLinearGrad,
  addRadialGrad,
  appendBotanicalSakuraBough,
  appendContactShadow,
  el
} from './svg-helpers';

const INK_FAR = '#222b47';
const INK_MID = '#1a2138';
const INK_NEAR = '#111626';

function buildDefs(defs: SVGDefsElement, p: string): void {
  // 6-Strata Deep Indigo Night Sky (Kyoto Night Festival Washi watercolor depth)
  addLinearGrad(defs, `${p}nightSky`, '0%', '0%', '100%', '100%', [
    ['0%', '#070b1a'],
    ['26%', '#101730'],
    ['54%', '#192142'],
    ['78%', '#23284b'],
    ['100%', '#171e3a']
  ]);
  addRadialGrad(defs, `${p}washiPlumWash`, '28%', '32%', '58%', [
    ['0%', '#3d335c', 0.34],
    ['48%', '#282d52', 0.18],
    ['100%', '#121830', 0]
  ]);
  addRadialGrad(defs, `${p}washiAmberAura`, '78%', '68%', '52%', [
    ['0%', '#e09142', 0.28],
    ['46%', '#7c4648', 0.14],
    ['100%', '#1a203c', 0]
  ]);
  addLinearGrad(defs, `${p}horizonSmokeWash`, '0%', '0%', '0%', '100%', [
    ['0%', '#2a375c', 0],
    ['45%', '#36466d', 0.34],
    ['100%', '#1b2644', 0]
  ]);

  // Deep reflective indigo-teal lake
  addLinearGrad(defs, `${p}nightLake`, '0%', '0%', '0%', '100%', [
    ['0%', '#1e2d4f'],
    ['32%', '#141f3b'],
    ['68%', '#0d162c'],
    ['100%', '#080d1d']
  ]);

  // Painterly Lotus Petal Gradients (backlit candlelight)
  addLinearGrad(defs, `${p}lotusOuter`, '0%', '100%', '0%', '0%', [
    ['0%', '#a84d6c'],
    ['52%', '#de86a2'],
    ['100%', '#f9cddb']
  ]);
  addLinearGrad(defs, `${p}lotusMid`, '0%', '100%', '0%', '0%', [
    ['0%', '#c96f86'],
    ['50%', '#f2b1c2'],
    ['100%', '#ffebe2']
  ]);
  addLinearGrad(defs, `${p}lotusCore`, '0%', '100%', '0%', '0%', [
    ['0%', '#f0b65c'],
    ['58%', '#ffe3a6'],
    ['100%', '#fffaf0']
  ]);

  // Cohesive Painterly Calico Cat Fur Gradients (shared palette with Light!)
  addLinearGrad(defs, `${p}catCream`, '0%', '0%', '100%', '100%', [
    ['0%', '#fcf7ef'],
    ['58%', '#ede3d4'],
    ['100%', '#d8cbb8']
  ]);
  addLinearGrad(defs, `${p}catGinger`, '0%', '0%', '100%', '100%', [
    ['0%', '#eca256'],
    ['55%', '#d9843b'],
    ['100%', '#b56327']
  ]);
  addLinearGrad(defs, `${p}catCharcoal`, '0%', '0%', '100%', '100%', [
    ['0%', '#4d4447'],
    ['58%', '#332c30'],
    ['100%', '#211c20']
  ]);
  addLinearGrad(defs, `${p}catEarPink`, '0%', '0%', '0%', '100%', [
    ['0%', '#f2b6be'],
    ['100%', '#cf8b94']
  ]);

  // Distant mountain layers
  addLinearGrad(defs, `${p}mtnFar`, '0%', '0%', '0%', '100%', [
    ['0%', '#273051'],
    ['100%', '#171e35']
  ]);
  addLinearGrad(defs, `${p}mtnNear`, '0%', '0%', '0%', '100%', [
    ['0%', '#1e2742'],
    ['100%', '#12192c']
  ]);

  // Atmospheric moon haze & night mist wash separating depth planes
  addRadialGrad(defs, `${p}moonHaze`, '50%', '50%', '50%', [
    ['0%', '#e8eeff', 0.24],
    ['42%', '#8ca4d8', 0.14],
    ['100%', '#253159', 0]
  ]);
  addLinearGrad(defs, `${p}nightMistWash`, '0%', '0%', '0%', '100%', [
    ['0%', '#263258', 0],
    ['50%', '#2a375c', 0.44],
    ['100%', '#1a2642', 0]
  ]);
  addLinearGrad(defs, `${p}moonRoofRim`, '0%', '0%', '100%', '100%', [
    ['0%', '#cfdcf7', 0.68],
    ['58%', '#9eb4de', 0.32],
    ['100%', '#9eb4de', 0]
  ]);

  // Moon, Lantern, Andon, Shoji spill & Lotus warm radial halos
  addRadialGrad(defs, `${p}moonGlow`, '50%', '50%', '50%', [
    ['0%', '#fff6d6', 0.66],
    ['42%', '#f0c46c', 0.24],
    ['100%', '#f0c46c', 0]
  ]);
  addRadialGrad(defs, `${p}skyLanternGlow`, '50%', '50%', '50%', [
    ['0%', '#fff0bd', 0.85],
    ['45%', '#f29a4b', 0.34],
    ['100%', '#f29a4b', 0]
  ]);
  addRadialGrad(defs, `${p}chochinHalo`, '50%', '50%', '50%', [
    ['0%', '#ffe49c', 0.7],
    ['45%', '#e67d3e', 0.26],
    ['100%', '#e67d3e', 0]
  ]);
  addRadialGrad(defs, `${p}templeLanternBounce`, '50%', '50%', '50%', [
    ['0%', '#ffce78', 0.34],
    ['55%', '#d97a36', 0.14],
    ['100%', '#d97a36', 0]
  ]);
  addRadialGrad(defs, `${p}lotusGlow`, '50%', '50%', '50%', [
    ['0%', '#fff0c2', 0.76],
    ['48%', '#ec9bb2', 0.28],
    ['100%', '#ec9bb2', 0]
  ]);
  addRadialGrad(defs, `${p}andonPool`, '50%', '50%', '50%', [
    ['0%', '#fff3c4', 0.58],
    ['48%', '#eab254', 0.22],
    ['100%', '#eab254', 0]
  ]);
  addLinearGrad(defs, `${p}shojiFloorSpill`, '100%', '20%', '0%', '85%', [
    ['0%', '#ffd784', 0.44],
    ['42%', '#e69f4c', 0.20],
    ['100%', '#e69f4c', 0]
  ]);
  addRadialGrad(defs, `${p}andonDeskSpill`, '50%', '48%', '54%', [
    ['0%', '#fff2c2', 0.64],
    ['46%', '#f0b150', 0.28],
    ['100%', '#f0b150', 0]
  ]);

  // Temple & Balcony Architecture Gradients
  addLinearGrad(defs, `${p}templeRoof`, '0%', '0%', '0%', '100%', [
    ['0%', '#3e4c69'],
    ['55%', '#29334c'],
    ['100%', '#1a2135']
  ]);
  addLinearGrad(defs, `${p}shojiWarm`, '0%', '0%', '0%', '100%', [
    ['0%', '#fff0bd'],
    ['52%', '#f5c268'],
    ['100%', '#d98c40']
  ]);
  addRadialGrad(defs, `${p}shojiInnerGlow`, '50%', '50%', '58%', [
    ['0%', '#fffbe0', 0.92],
    ['55%', '#ffd984', 0.42],
    ['100%', '#e89844', 0]
  ]);
  addLinearGrad(defs, `${p}balconyWood`, '0%', '0%', '100%', '100%', [
    ['0%', '#6f4b37'],
    ['55%', '#513527'],
    ['100%', '#37231a']
  ]);
  addLinearGrad(defs, `${p}deskTop`, '0%', '0%', '100%', '100%', [
    ['0%', '#926344'],
    ['55%', '#704932'],
    ['100%', '#4d3022']
  ]);
  addLinearGrad(defs, `${p}eavesDark`, '0%', '0%', '0%', '100%', [
    ['0%', '#3d2b25'],
    ['55%', '#2b1e1c'],
    ['100%', '#1b1316']
  ]);
  addLinearGrad(defs, `${p}darumaRed`, '0%', '0%', '100%', '100%', [
    ['0%', '#e25144'],
    ['58%', '#ba312b'],
    ['100%', '#821c1b']
  ]);
}

/* --------------------------------------------------------------------------
   LAYER 1: Night Sky, Moon Haze, Stars, Crescent Moon, Sky Lanterns & Fireworks
   -------------------------------------------------------------------------- */
function buildFireworkBurst(
  cx: number,
  cy: number,
  r: number,
  rays: number,
  color: string,
  cls: string
): SVGGElement {
  const g = el('g', { class: cls });
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    const inner = r * 0.22;
    const outer = r * (i % 2 === 0 ? 1.0 : 0.74);
    const x1 = cx + Math.cos(a) * inner;
    const y1 = cy + Math.sin(a) * inner;
    const x2 = cx + Math.cos(a) * outer;
    const y2 = cy + Math.sin(a) * outer;
    const mx = cx + Math.cos(a) * (outer * 0.65);
    const my = cy + Math.sin(a) * (outer * 0.65) + 2.5;
    g.appendChild(
      el('path', {
        d: `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: 'none',
        stroke: color,
        'stroke-width': i % 2 === 0 ? 0.95 : 0.65,
        'stroke-linecap': 'round',
        opacity: i % 2 === 0 ? 0.85 : 0.62
      })
    );
    if (i % 2 === 0) {
      g.appendChild(el('circle', { cx: x2.toFixed(1), cy: y2.toFixed(1), r: 1.0, fill: '#fff8de', opacity: 0.9 }));
    }
  }
  g.appendChild(el('circle', { cx, cy, r: 2.2, fill: '#fff8de', opacity: 0.8 }));
  return g;
}

function buildLayer1NightSky(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-dark-sky' });

  // Sky base + 6-strata organic indigo-dyed Washi watercolor washes (no flat slab!)
  g.appendChild(el('rect', { x: 0, y: 0, width: 1400, height: 265, fill: `url(#${p}nightSky)` }));
  g.appendChild(el('ellipse', { cx: 340, cy: 102, rx: 520, ry: 195, fill: `url(#${p}washiPlumWash)` }));
  g.appendChild(el('ellipse', { cx: 1040, cy: 212, rx: 520, ry: 175, fill: `url(#${p}washiAmberAura)` }));
  g.appendChild(el('rect', { x: 0, y: 158, width: 1400, height: 108, fill: `url(#${p}horizonSmokeWash)` }));

  // Wide atmospheric silver-indigo moonlight zenith haze
  g.appendChild(el('ellipse', { cx: 1004, cy: 92, rx: 380, ry: 165, fill: `url(#${p}moonHaze)` }));

  // 3 Layered drifting translucent watercolor night cloud banks with silver moonlit rims
  const c1 = el('g', { class: 'kyoto-cloud-drift-1' });
  c1.appendChild(
    el('path', {
      d: 'M120 132 C164 118 228 118 278 128 C318 112 384 114 432 130 C392 140 318 142 268 136 C214 144 156 140 120 132 Z',
      fill: '#242e52',
      opacity: 0.36
    })
  );
  c1.appendChild(
    el('path', {
      d: 'M606 116 C642 100 692 100 732 110 C768 96 820 102 856 118 C816 128 758 128 720 122 C678 130 632 126 606 116 Z',
      fill: '#2a355c',
      opacity: 0.46
    })
  );
  c1.appendChild(
    el('path', {
      d: 'M642 104 C676 98 708 100 732 108 C768 97 808 101 838 112',
      fill: 'none',
      stroke: '#b6c9f0',
      'stroke-width': 0.9,
      opacity: 0.24,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(c1);

  const c2 = el('g', { class: 'kyoto-cloud-drift-2' });
  c2.appendChild(
    el('path', {
      d: 'M920 82 C956 68 1012 68 1054 80 C1088 68 1138 74 1172 88 C1132 98 1078 98 1040 92 C994 100 948 94 920 82 Z',
      fill: '#29335a',
      opacity: 0.42
    })
  );
  c2.appendChild(
    el('path', {
      d: 'M952 72 C990 66 1026 68 1054 78 C1088 68 1126 72 1154 82',
      fill: 'none',
      stroke: '#d2dff9',
      'stroke-width': 0.95,
      opacity: 0.30,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(c2);

  // 28 Twinkling stars across the indigo night sky
  const stars: Array<[number, number, number, string, boolean?]> = [
    [95, 42, 1.0, 'kyoto-star-1'],
    [168, 78, 1.2, 'kyoto-star-2'],
    [245, 36, 1.1, 'kyoto-star-3'],
    [320, 68, 1.0, 'kyoto-star-1'],
    [412, 46, 1.3, 'kyoto-star-2'],
    [486, 86, 1.0, 'kyoto-star-3'],
    [556, 38, 1.2, 'kyoto-star-1'],
    [622, 62, 1.1, 'kyoto-star-2'],
    [684, 34, 1.5, 'kyoto-star-3', true],
    [734, 76, 1.1, 'kyoto-star-1'],
    [776, 48, 1.3, 'kyoto-star-2'],
    [814, 108, 1.2, 'kyoto-star-3'],
    [848, 36, 1.8, 'kyoto-star-1', true],
    [886, 68, 1.1, 'kyoto-star-2'],
    [918, 44, 1.3, 'kyoto-star-3'],
    [952, 58, 1.0, 'kyoto-star-1'],
    [974, 114, 1.2, 'kyoto-star-2'],
    [1044, 46, 1.4, 'kyoto-star-3', true],
    [1082, 64, 1.1, 'kyoto-star-1'],
    [1126, 42, 1.2, 'kyoto-star-2'],
    [1168, 78, 1.0, 'kyoto-star-3'],
    [1212, 54, 1.3, 'kyoto-star-1'],
    [1258, 92, 1.1, 'kyoto-star-2'],
    [1288, 66, 1.2, 'kyoto-star-3'],
    [286, 118, 0.95, 'kyoto-star-2'],
    [452, 112, 0.95, 'kyoto-star-1'],
    [648, 96, 1.0, 'kyoto-star-3'],
    [762, 128, 1.0, 'kyoto-star-2']
  ];
  stars.forEach(([cx, cy, r, cls, sparkle]) => {
    if (sparkle) {
      const s = r * 2.4;
      g.appendChild(
        el('path', {
          d: `M${cx} ${cy - s} Q${cx + 0.6} ${cy - 0.6} ${cx + s} ${cy} Q${cx + 0.6} ${cy + 0.6} ${cx} ${cy + s} Q${cx - 0.6} ${cy + 0.6} ${cx - s} ${cy} Q${cx - 0.6} ${cy - 0.6} ${cx} ${cy - s} Z`,
          fill: '#fff6d6',
          class: cls
        })
      );
    } else {
      g.appendChild(el('circle', { cx, cy, r, fill: '#fff3cf', class: cls }));
    }
  });

  // Ivory-Gold Crescent Moon (x: 1010, y: 92) + soft radial aura
  g.appendChild(
    el('circle', {
      cx: 1010,
      cy: 92,
      r: 40,
      fill: `url(#${p}moonGlow)`,
      class: 'kyoto-lantern-glow'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1016 78 C1006 78 998 86 998 96 C998 106 1006 114 1016 114 C1021 114 1025 112 1028 109 C1021 110 1013 105 1013 96 C1013 87 1020 81 1027 81 C1024 79 1020 78 1016 78 Z',
      fill: '#fff5d1',
      stroke: '#e8c474',
      'stroke-width': 0.55,
      'stroke-opacity': 0.6
    })
  );

  // 3 Grand Static-Fallback Fireworks (Chrysanthemum / Peony / Willow — hidden in live full mode)
  const staticFw = el('g', { class: 'kyoto-static-only' });
  staticFw.appendChild(buildFireworkBurst(1148, 108, 68, 28, '#f8dc8c', 'kyoto-fw-1'));
  staticFw.appendChild(buildFireworkBurst(844, 96, 54, 24, '#f2a4be', 'kyoto-fw-2'));
  staticFw.appendChild(buildFireworkBurst(1254, 146, 42, 18, '#ffd482', 'kyoto-fw-3'));
  g.appendChild(staticFw);

  // 7 Floating Sky Lanterns (hidden in live full mode when Canvas Lanterns run)
  const staticLanterns = el('g', { class: 'kyoto-static-only' });
  const skyLanterns: Array<[number, number, number, string]> = [
    [926, 108, 0.72, 'kyoto-sky-lantern-1'],
    [958, 124, 0.85, 'kyoto-sky-lantern-2'],
    [1048, 144, 1.15, 'kyoto-sky-lantern-1'],
    [1024, 168, 0.82, 'kyoto-sky-lantern-2'],
    [1078, 174, 0.78, 'kyoto-sky-lantern-1'],
    [1198, 114, 0.86, 'kyoto-sky-lantern-2'],
    [1234, 138, 0.74, 'kyoto-sky-lantern-1']
  ];
  skyLanterns.forEach(([cx, cy, s, cls]) => {
    const lg = el('g', { class: cls });
    lg.appendChild(el('circle', { cx, cy, r: 14.5 * s, fill: `url(#${p}skyLanternGlow)` }));
    lg.appendChild(
      el('path', {
        d: `M${cx - 4.2 * s} ${cy + 5 * s} L${cx - 5.2 * s} ${cy - 4.5 * s} Q${cx} ${cy - 8.2 * s} ${cx + 5.2 * s} ${cy - 4.5 * s} L${cx + 4.2 * s} ${cy + 5 * s} Z`,
        fill: '#f5a552',
        stroke: '#c45b2c',
        'stroke-width': 0.52,
        'stroke-opacity': 0.65
      })
    );
    lg.appendChild(el('ellipse', { cx, cy: cy + 3.6 * s, rx: 2.6 * s, ry: 1.5 * s, fill: '#fff8d4' }));
    staticLanterns.appendChild(lg);
  });
  g.appendChild(staticLanterns);

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 2: Night Mountains, Mist Wash & Deep Reflective Moonlit Lake
   -------------------------------------------------------------------------- */
function buildLayer2MountainsAndLake(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-dark-mountains-lake' });

  // Soft dark distant mountain silhouettes (3 layered ridges for rich atmospheric depth)
  g.appendChild(
    el('path', {
      d: 'M0 198 Q92 174 202 188 Q318 164 446 184 Q568 158 700 192 Q790 176 870 218 L870 256 L0 256 Z',
      fill: '#1e2745',
      opacity: 0.78
    })
  );
  g.appendChild(
    el('path', {
      d: 'M0 210 Q145 186 290 198 Q440 176 585 206 Q715 184 845 218 L845 256 L0 256 Z',
      fill: `url(#${p}mtnFar)`
    })
  );
  g.appendChild(
    el('path', {
      d: 'M0 226 Q170 212 330 224 Q485 206 635 232 Q740 242 820 254 L820 264 L0 264 Z',
      fill: `url(#${p}mtnNear)`
    })
  );
  // Faint distant left-shore warm village lantern specks for balanced panorama depth
  DARK_DISTANT_SHORE_LIGHTS.forEach(([sx, sy, str]) => {
    g.appendChild(el('circle', { cx: sx, cy: sy, r: 4.2 * str, fill: `url(#${p}skyLanternGlow)`, opacity: 0.55 }));
    g.appendChild(el('circle', { cx: sx, cy: sy, r: 1.15, fill: '#ffe6a2', opacity: str * 0.9 }));
  });

  // Dark pine grove silhouette behind right temple corridor (faint haze stroke)
  g.appendChild(
    el('path', {
      d: 'M1160 252 Q1200 202 1245 210 Q1282 178 1335 196 L1335 262 L1160 262 Z',
      fill: '#172336',
      stroke: INK_FAR,
      'stroke-width': 0.7,
      'stroke-opacity': 0.16
    })
  );

  // Twilight indigo mist wash ribbon separating mountains from waterfront temple
  g.appendChild(
    el('path', {
      d: 'M0 224 Q340 208 680 224 Q1020 210 1380 228 L1380 266 L0 266 Z',
      fill: `url(#${p}nightMistWash)`
    })
  );

  // Deep indigo lake surface (y: 252..420)
  g.appendChild(el('rect', { x: 0, y: 252, width: 1400, height: 168, fill: `url(#${p}nightLake)` }));

  // Subtle indigo-violet moonlight sheen gliding across left lake expanse
  const moonLakeGlow = el('g', { class: 'kyoto-water-shimmer-1', opacity: 0.44 });
  moonLakeGlow.appendChild(el('ellipse', { cx: 310, cy: 312, rx: 190, ry: 18, fill: '#4e69a0', opacity: 0.3 }));
  moonLakeGlow.appendChild(el('ellipse', { cx: 480, cy: 288, rx: 145, ry: 12, fill: '#5b78b2', opacity: 0.24 }));
  moonLakeGlow.appendChild(el('ellipse', { cx: 220, cy: 368, rx: 160, ry: 14, fill: '#3e5488', opacity: 0.22 }));
  g.appendChild(moonLakeGlow);

  // Subtle moonlit horizontal lake wave ripples
  const lakeWaves = el('g', { fill: 'none', stroke: '#6079a8', 'stroke-linecap': 'round' });
  [
    ['M80 296 Q145 293 210 296', 1.0, 'kyoto-water-shimmer-1'],
    ['M290 322 Q360 319 435 322', 1.05, 'kyoto-water-shimmer-2'],
    ['M160 356 Q235 353 310 356', 0.95, 'kyoto-water-shimmer-2'],
    ['M445 342 Q505 339 565 342', 1.05, 'kyoto-water-shimmer-1'],
    ['M340 384 Q420 380 495 384', 1.15, 'kyoto-water-shimmer-1']
  ].forEach(([d, sw, cls]) => {
    lakeWaves.appendChild(el('path', { d: d as string, 'stroke-width': sw as number, opacity: 0.32, class: cls as string }));
  });
  g.appendChild(lakeWaves);

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 3: Waterfront Kyoto Temple, 12 Chochin Lanterns & Wavy Reflections
   -------------------------------------------------------------------------- */
function appendChochinLantern(parent: SVGElement, p: string, cx: number, cy: number, scale: number, cls: string): void {
  const g = el('g');
  // Breathing warm halo + soft amber bounce grazing eaves above
  g.appendChild(
    el('circle', {
      cx,
      cy,
      r: 20 * scale,
      fill: `url(#${p}chochinHalo)`,
      class: cls
    })
  );
  g.appendChild(el('line', { x1: cx, y1: cy - 11 * scale, x2: cx, y2: cy - 7 * scale, stroke: '#2c2224', 'stroke-width': 0.95 }));
  g.appendChild(el('rect', { x: cx - 3.2 * scale, y: cy - 7.5 * scale, width: 6.4 * scale, height: 2.2 * scale, rx: 0.8, fill: '#21191d' }));
  g.appendChild(
    el('ellipse', {
      cx,
      cy,
      rx: 5.2 * scale,
      ry: 7.2 * scale,
      fill: '#f07943',
      stroke: INK_MID,
      'stroke-width': 0.7,
      'stroke-opacity': 0.72
    })
  );
  g.appendChild(el('ellipse', { cx, cy: cy - 0.5 * scale, rx: 3.1 * scale, ry: 4.8 * scale, fill: '#ffe39a', opacity: 0.92 }));
  g.appendChild(el('rect', { x: cx - 2.8 * scale, y: cy + 6.4 * scale, width: 5.6 * scale, height: 2.0 * scale, rx: 0.7, fill: '#21191d' }));
  parent.appendChild(g);
}

/**
 * Draws an organic wavy tapered horizontal water reflection ribbon under a
 * glowing lantern or Shoji window (never a flat hard-edged rectangle).
 */
function appendWavyReflectionColumn(
  parent: SVGElement,
  cx: number,
  topY: number,
  baseW: number,
  tiers: number,
  color: string,
  cls: string
): void {
  const g = el('g', { class: cls, fill: 'none', stroke: color, 'stroke-linecap': 'round' });
  for (let i = 0; i < tiers; i++) {
    const t = i / Math.max(1, tiers - 1);
    const y = topY + i * 7.8;
    const w = baseW * (1 - t * 0.42) * (0.85 + 0.25 * Math.sin(i * 2.1 + cx * 0.05));
    const sway = Math.sin(i * 1.7 + cx * 0.03) * 5.5;
    const op = (0.48 - t * 0.30).toFixed(2);
    const sw = (3.4 - t * 1.7).toFixed(2);
    g.appendChild(
      el('path', {
        d: `M${(cx - w * 0.5 + sway).toFixed(1)} ${y.toFixed(1)} Q${(cx + sway * 0.3).toFixed(1)} ${(y + 1.6).toFixed(1)} ${(cx + w * 0.5 + sway).toFixed(1)} ${y.toFixed(1)}`,
        'stroke-width': sw,
        opacity: op
      })
    );
    // Subtle secondary broken droplet streak
    if (i % 2 === 0 && i < tiers - 1) {
      const off = (i % 4 === 0 ? -1 : 1) * (w * 0.34);
      g.appendChild(
        el('path', {
          d: `M${(cx + off - 9).toFixed(1)} ${(y + 3.8).toFixed(1)} Q${(cx + off).toFixed(1)} ${(y + 4.8).toFixed(1)} ${(cx + off + 9).toFixed(1)} ${(y + 3.8).toFixed(1)}`,
          'stroke-width': '1.6',
          opacity: (0.28 - t * 0.16).toFixed(2)
        })
      );
    }
  }
  parent.appendChild(g);
}

function buildLayer3TempleComplex(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-dark-temple' });

  // ---- LIQUID WAVY LAKE REFLECTIONS BENEATH TEMPLE, SHOJI & LANTERNS ----
  // Dark inverted architectural temple & roof silhouette beneath the warm ribbons
  g.appendChild(
    el('path', {
      d: 'M638 274 L1312 274 L1304 316 Q1180 322 1086 320 L1076 346 Q946 356 812 346 L798 320 Q710 318 648 312 Z',
      fill: '#090f20',
      opacity: 0.62
    })
  );
  // Inverted faint stilt reflection pillars
  [688, 740, 828, 882, 948, 1010, 1064, 1112, 1168, 1226].forEach((rx) => {
    g.appendChild(
      el('rect', {
        x: rx - 2,
        y: 276,
        width: 4,
        height: 26,
        fill: '#1b2640',
        opacity: 0.48
      })
    );
  });
  // Broken organic wavy reflection columns (rich multi-tier gold/amber/coral)
  appendWavyReflectionColumn(g, 688, 286, 46, 5, '#e8984c', 'kyoto-water-shimmer-1');
  appendWavyReflectionColumn(g, 762, 288, 56, 5, '#f0b862', 'kyoto-water-shimmer-2');
  appendWavyReflectionColumn(g, 855, 290, 92, 8, '#f6cb72', 'kyoto-water-shimmer-1');
  appendWavyReflectionColumn(g, 922, 292, 74, 7, '#f0b058', 'kyoto-water-shimmer-2');
  appendWavyReflectionColumn(g, 988, 290, 82, 8, '#f5c76e', 'kyoto-water-shimmer-1');
  appendWavyReflectionColumn(g, 1054, 288, 54, 5, '#ea9e4e', 'kyoto-water-shimmer-2');
  appendWavyReflectionColumn(g, 1112, 288, 46, 5, '#e89c4c', 'kyoto-water-shimmer-1');
  appendWavyReflectionColumn(g, 1168, 288, 48, 5, '#e69549', 'kyoto-water-shimmer-2');
  appendWavyReflectionColumn(g, 1226, 286, 44, 5, '#e38c46', 'kyoto-water-shimmer-1');

  // ---- LEFT WATERFRONT PAVILION & CORRIDOR ----
  for (let x = 648; x <= 824; x += 22) {
    g.appendChild(el('rect', { x, y: 256, width: 3.4, height: 22, fill: '#312321', stroke: INK_MID, 'stroke-width': 0.65, 'stroke-opacity': 0.72 }));
  }
  g.appendChild(el('rect', { x: 642, y: 251, width: 192, height: 6, fill: '#4e3529', stroke: INK_MID, 'stroke-width': 0.72 }));
  g.appendChild(el('rect', { x: 642, y: 243, width: 192, height: 3, fill: '#5d4032', stroke: INK_MID, 'stroke-width': 0.62 }));
  g.appendChild(el('rect', { x: 650, y: 224, width: 180, height: 27, fill: '#362624', stroke: INK_MID, 'stroke-width': 0.7 }));
  g.appendChild(el('rect', { x: 660, y: 230, width: 28, height: 15, fill: `url(#${p}shojiWarm)`, opacity: 0.78 }));
  g.appendChild(el('rect', { x: 706, y: 230, width: 32, height: 15, fill: `url(#${p}shojiWarm)`, opacity: 0.74 }));
  g.appendChild(el('rect', { x: 756, y: 230, width: 36, height: 15, fill: `url(#${p}shojiWarm)`, opacity: 0.8 }));
  g.appendChild(
    el('path', {
      d: 'M624 226 Q660 218 688 202 Q718 218 752 226 L746 232 L630 232 Z',
      fill: `url(#${p}templeRoof)`,
      stroke: INK_MID,
      'stroke-width': 0.78,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M688 202.5 Q716 217 750 225',
      fill: 'none',
      stroke: `url(#${p}moonRoofRim)`,
      'stroke-width': 1.15,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M728 228 L840 220 L840 230 L728 234 Z',
      fill: `url(#${p}templeRoof)`,
      stroke: INK_MID,
      'stroke-width': 0.72
    })
  );

  // ---- RIGHT WATERFRONT CORRIDOR ----
  for (let x = 1072; x <= 1296; x += 24) {
    g.appendChild(el('rect', { x, y: 256, width: 3.8, height: 24, fill: '#312321', stroke: INK_MID, 'stroke-width': 0.65, 'stroke-opacity': 0.72 }));
  }
  g.appendChild(el('rect', { x: 1062, y: 250, width: 252, height: 7, fill: '#52382b', stroke: INK_MID, 'stroke-width': 0.72 }));
  g.appendChild(el('rect', { x: 1062, y: 241, width: 252, height: 3.5, fill: '#654636', stroke: INK_MID, 'stroke-width': 0.62 }));
  g.appendChild(el('rect', { x: 1066, y: 218, width: 244, height: 32, fill: '#2c2020', stroke: INK_MID, 'stroke-width': 0.7 }));
  for (let x = 1084; x <= 1284; x += 40) {
    g.appendChild(el('rect', { x, y: 218, width: 4.5, height: 34, fill: '#5a3d2e', stroke: INK_MID, 'stroke-width': 0.65 }));
  }
  g.appendChild(
    el('path', {
      d: 'M1056 220 L1315 212 L1315 224 L1056 228 Z',
      fill: `url(#${p}templeRoof)`,
      stroke: INK_MID,
      'stroke-width': 0.75
    })
  );
  g.appendChild(
    el('path', {
      d: 'M1066 214 L1315 204 L1315 214 L1066 220 Z',
      fill: '#232c42',
      stroke: INK_MID,
      'stroke-width': 0.7
    })
  );

  // ---- MAIN KYOTO WATERFRONT TEMPLE HALL ----
  for (let x = 808; x <= 1072; x += 26) {
    g.appendChild(el('rect', { x, y: 256, width: 4.5, height: 28, fill: '#332421', stroke: INK_MID, 'stroke-width': 0.7 }));
  }
  g.appendChild(el('rect', { x: 798, y: 251, width: 292, height: 7.5, fill: '#5b3f30', stroke: INK_MID, 'stroke-width': 0.78 }));
  g.appendChild(el('rect', { x: 798, y: 241, width: 292, height: 3.8, fill: '#6e4c3a', stroke: INK_MID, 'stroke-width': 0.65 }));

  // Warm amber bounce-light grazing wooden pillars & eaves above Chochin lanterns
  g.appendChild(
    el('ellipse', {
      cx: 944,
      cy: 222,
      rx: 156,
      ry: 34,
      fill: `url(#${p}templeLanternBounce)`
    })
  );
  g.appendChild(
    el('rect', {
      x: 816,
      y: 198,
      width: 256,
      height: 54,
      fill: '#3c2822',
      stroke: INK_MID,
      'stroke-width': 0.82
    })
  );
  const shojiWindows: Array<[number, number, number, number]> = [
    [834, 210, 42, 34],
    [892, 206, 50, 42],
    [958, 210, 46, 34],
    [1018, 210, 38, 34]
  ];
  shojiWindows.forEach(([x, y, w, h]) => {
    // Soft exterior spill halo radiating outward from glowing interior room
    g.appendChild(
      el('ellipse', {
        cx: x + w * 0.5,
        cy: y + h * 0.5,
        rx: w * 0.95,
        ry: h * 0.92,
        fill: `url(#${p}shojiInnerGlow)`,
        opacity: 0.48
      })
    );
    g.appendChild(el('rect', { x, y, width: w, height: h, fill: `url(#${p}shojiWarm)`, stroke: INK_MID, 'stroke-width': 0.75 }));
    g.appendChild(
      el('ellipse', {
        cx: x + w * 0.5,
        cy: y + h * 0.44,
        rx: w * 0.42,
        ry: h * 0.42,
        fill: `url(#${p}shojiInnerGlow)`,
        opacity: 0.72
      })
    );
    g.appendChild(el('line', { x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + h, stroke: '#5a3824', 'stroke-width': 0.82 }));
    g.appendChild(el('line', { x1: x, y1: y + h * 0.35, x2: x + w, y2: y + h * 0.35, stroke: '#5a3824', 'stroke-width': 0.78 }));
    g.appendChild(el('line', { x1: x, y1: y + h * 0.7, x2: x + w, y2: y + h * 0.7, stroke: '#5a3824', 'stroke-width': 0.78 }));
  });

  [822, 882, 948, 1010, 1064].forEach((px) => {
    g.appendChild(el('rect', { x: px, y: 198, width: 6.5, height: 54, fill: '#6c4533', stroke: INK_MID, 'stroke-width': 0.7 }));
  });

  // Lower main curved eaves roof (hisashi)
  g.appendChild(
    el('path', {
      d: 'M786 202 Q858 192 946 184 Q1034 192 1106 202 L1096 212 Q1026 205 946 200 Q866 205 796 212 Z',
      fill: `url(#${p}templeRoof)`,
      stroke: INK_MID,
      'stroke-width': 0.82,
      'stroke-linejoin': 'round'
    })
  );
  // Warm amber under-eave glow rim along hisashi bottom edge
  g.appendChild(
    el('path', {
      d: 'M798 211 Q866 204 946 199 Q1026 204 1094 211',
      fill: 'none',
      stroke: '#f0b65e',
      'stroke-width': 0.9,
      opacity: 0.48
    })
  );

  // Upper grand Irimoya curved tiled roof + cool silver-blue moonRoofRim
  g.appendChild(
    el('path', {
      d: 'M798 188 Q872 172 910 138 L992 130 Q1030 172 1094 188 Q1038 196 946 192 Q854 196 798 188 Z',
      fill: `url(#${p}templeRoof)`,
      stroke: INK_MID,
      'stroke-width': 0.85,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('path', {
      d: 'M906 138 Q951 135 996 130 L994 136 Q951 141 908 143 Z',
      fill: '#5a6b8a',
      stroke: INK_MID,
      'stroke-width': 0.78
    })
  );
  // Cool moonlight rim highlight tracing ridge & right slope toward crescent moon
  g.appendChild(
    el('path', {
      d: 'M908 137.5 Q951 134.5 994 129.8 Q1032 171 1092 187.5',
      fill: 'none',
      stroke: `url(#${p}moonRoofRim)`,
      'stroke-width': 1.55,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    })
  );
  [848, 876, 904, 932, 960, 988, 1016, 1044].forEach((rx) => {
    const topX = 914 + ((rx - 848) / 196) * 76;
    g.appendChild(el('line', { x1: topX, y1: 138, x2: rx, y2: 188, stroke: '#1b2236', 'stroke-width': 0.75, opacity: 0.55 }));
  });
  // Central entrance dormer gable (chidori-hafu) with moonlight highlight
  g.appendChild(
    el('path', {
      d: 'M884 196 Q916 174 948 196 L942 202 Q916 184 890 202 Z',
      fill: '#465470',
      stroke: INK_MID,
      'stroke-width': 0.78
    })
  );
  g.appendChild(
    el('path', {
      d: 'M887 195 Q916 175 945 195',
      fill: 'none',
      stroke: '#c6d6f5',
      'stroke-width': 0.9,
      opacity: 0.48
    })
  );

  // Subtle tokyō eaves brackets beneath hisashi roof
  for (let bx = 814; bx <= 1076; bx += 22) {
    g.appendChild(el('rect', { x: bx, y: 199, width: 5, height: 5.5, fill: '#4d3225', stroke: INK_MID, 'stroke-width': 0.5 }));
  }

  // Central wooden staircase descending to water pier with dual handrails
  g.appendChild(
    el('polygon', {
      points: '896,246 936,246 922,282 882,282',
      fill: '#5e4132',
      stroke: INK_MID,
      'stroke-width': 0.8,
      'stroke-linejoin': 'round'
    })
  );
  for (let s = 1; s <= 5; s++) {
    const y = 246 + s * 6.5;
    const xL = 896 - s * 2.5;
    g.appendChild(el('line', { x1: xL, y1: y, x2: xL + 40, y2: y, stroke: '#322019', 'stroke-width': 0.9 }));
  }
  g.appendChild(el('line', { x1: 896, y1: 238, x2: 881, y2: 274, stroke: '#7a523c', 'stroke-width': 2.1, 'stroke-linecap': 'round' }));
  g.appendChild(el('line', { x1: 936, y1: 238, x2: 921, y2: 274, stroke: '#7a523c', 'stroke-width': 2.1, 'stroke-linecap': 'round' }));

  // ---- 12 RED-GOLD PAPER CHOCHIN LANTERNS ALONG TEMPLE & CORRIDORS ----
  const lanterns: Array<[number, number, number, string]> = [
    [684, 236, 0.72, 'kyoto-lantern-glow'],
    [736, 236, 0.72, 'kyoto-lantern-glow-alt'],
    [786, 236, 0.76, 'kyoto-lantern-glow'],
    [828, 214, 0.96, 'kyoto-lantern-glow-alt'],
    [872, 214, 0.98, 'kyoto-lantern-glow'],
    [956, 213, 1.02, 'kyoto-lantern-glow-alt'],
    [1008, 212, 1.06, 'kyoto-lantern-glow'],
    [1054, 214, 0.98, 'kyoto-lantern-glow-alt'],
    [1108, 234, 0.80, 'kyoto-lantern-glow'],
    [1164, 234, 0.80, 'kyoto-lantern-glow-alt'],
    [1220, 234, 0.80, 'kyoto-lantern-glow'],
    [1276, 234, 0.80, 'kyoto-lantern-glow-alt']
  ];
  lanterns.forEach(([cx, cy, s, cls]) => {
    appendChochinLantern(g, p, cx, cy, s, cls);
  });

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 4: 5 Layered Buoyant Lotus Water Lanterns (3 Botanical Petal Tiers)
   -------------------------------------------------------------------------- */
function buildLotusLantern(
  p: string,
  cx: number,
  cy: number,
  scale: number,
  floatCls: string,
  tiltDeg = 0
): SVGGElement {
  const wrap = el('g', { transform: `translate(${cx} ${cy})` });
  const g = el('g', { class: floatCls, style: 'transform-origin: 0px 2px;' });
  const inner = el('g', tiltDeg ? { transform: `rotate(${tiltDeg})` } : undefined);

  // Soft warm water-surface light pool reflected beneath floating lotus
  inner.appendChild(
    el('ellipse', {
      cx: 0,
      cy: 7.2 * scale,
      rx: 32 * scale,
      ry: 9.5 * scale,
      fill: `url(#${p}lotusGlow)`,
      opacity: 0.68
    })
  );

  // 3 broken organic ripple arcs around lotus lantern
  const ripples = el('g', { fill: 'none', 'stroke-linecap': 'round', class: 'kyoto-ripple-pulse' });
  ripples.appendChild(
    el('path', {
      d: `M${(-24 * scale).toFixed(1)} ${(5.2 * scale).toFixed(1)} Q${(-6 * scale).toFixed(1)} ${(11.2 * scale).toFixed(1)} ${(18 * scale).toFixed(1)} ${(7.6 * scale).toFixed(1)}`,
      stroke: '#f4cc84',
      'stroke-width': 0.85,
      opacity: 0.46
    })
  );
  ripples.appendChild(
    el('path', {
      d: `M${(-20 * scale).toFixed(1)} ${(2.4 * scale).toFixed(1)} Q0 ${(-1.8 * scale).toFixed(1)} ${(26 * scale).toFixed(1)} ${(3.8 * scale).toFixed(1)}`,
      stroke: '#e8b07e',
      'stroke-width': 0.65,
      opacity: 0.30
    })
  );
  ripples.appendChild(
    el('path', {
      d: `M${(-38 * scale).toFixed(1)} ${(6.6 * scale).toFixed(1)} Q0 ${(17.2 * scale).toFixed(1)} ${(36 * scale).toFixed(1)} ${(7.2 * scale).toFixed(1)}`,
      stroke: '#d89b6a',
      'stroke-width': 0.6,
      opacity: 0.22
    })
  );
  inner.appendChild(ripples);

  // Soft warm radial backlit halo
  inner.appendChild(el('circle', { cx: 0, cy: -2 * scale, r: 24 * scale, fill: `url(#${p}lotusGlow)`, opacity: 0.85 }));

  // Dark-emerald lotus pad resting beneath wooden float base
  inner.appendChild(
    el('path', {
      d: `M${(-16 * scale).toFixed(1)} ${(4.6 * scale).toFixed(1)} C${(-19 * scale).toFixed(1)} ${(8.6 * scale).toFixed(1)} ${(18 * scale).toFixed(1)} ${(9.8 * scale).toFixed(1)} ${(18 * scale).toFixed(1)} ${(4.4 * scale).toFixed(1)} C${(15 * scale).toFixed(1)} ${(1.8 * scale).toFixed(1)} ${(-13 * scale).toFixed(1)} ${(1.8 * scale).toFixed(1)} ${(-16 * scale).toFixed(1)} ${(4.6 * scale).toFixed(1)} Z`,
      fill: '#1b3532',
      stroke: '#44685e',
      'stroke-width': 0.45,
      'stroke-opacity': 0.46
    })
  );
  inner.appendChild(el('ellipse', { cx: 0, cy: 3.8 * scale, rx: 12.2 * scale, ry: 3.4 * scale, fill: '#452e24', opacity: 0.92 }));

  // Tier 1: 8 wide outer recumbent cupped rose-pink petals resting low on water
  const outerSpecs: Array<[number, number, number]> = [
    [-16.5, -3.4, -76], [16.5, -3.4, 76],
    [-13.8, -6.2, -52], [13.8, -6.2, 52],
    [-8.6, -8.8, -28], [8.6, -8.8, 28],
    [-4.2, -2.0, -102], [4.2, -2.0, 102]
  ];
  outerSpecs.forEach(([tx, ty, _deg], idx) => {
    const sx = tx * scale;
    const sy = ty * scale;
    const w = 4.6 * scale;
    const d = `M${(tx * 0.25 * scale).toFixed(1)} ${(3.4 * scale).toFixed(1)} C${(sx * 0.68 - w * 0.5).toFixed(1)} ${(sy * 0.2 + 2 * scale).toFixed(1)} ${(sx * 1.05).toFixed(1)} ${(sy * 0.72).toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx * 0.68 + w * 0.5).toFixed(1)} ${(sy * 1.15).toFixed(1)} ${(tx * 0.2 * scale + w * 0.3).toFixed(1)} ${(2.4 * scale).toFixed(1)} 0 ${(3.4 * scale).toFixed(1)} Z`;
    inner.appendChild(
      el('path', {
        d,
        fill: `url(#${p}lotusOuter)`,
        stroke: '#ffdce8',
        'stroke-width': 0.48,
        'stroke-opacity': idx < 6 ? 0.68 : 0.48,
        'stroke-linejoin': 'round'
      })
    );
  });

  // Tier 2: 6 mid-cupped translucent blush-peach petals angled softly upward
  [-11.2, -6.2, -1.6, 1.6, 6.2, 11.2].forEach((tx, idx) => {
    const h = (idx === 2 || idx === 3 ? -14.2 : idx === 1 || idx === 4 ? -12.6 : -9.4) * scale;
    const sx = tx * scale;
    const w = 3.8 * scale;
    inner.appendChild(
      el('path', {
        d: `M${(sx * 0.2).toFixed(1)} ${(2.8 * scale).toFixed(1)} C${(sx - w).toFixed(1)} ${(h * 0.42).toFixed(1)} ${(sx * 1.05).toFixed(1)} ${(h * 0.92).toFixed(1)} ${sx.toFixed(1)} ${h.toFixed(1)} C${(sx * 0.92 + w * 0.85).toFixed(1)} ${(h * 0.62).toFixed(1)} ${(sx * 0.25 + w * 0.45).toFixed(1)} ${(2.2 * scale).toFixed(1)} 0 ${(2.8 * scale).toFixed(1)} Z`,
        fill: `url(#${p}lotusMid)`,
        stroke: '#fff2e4',
        'stroke-width': 0.46,
        'stroke-opacity': 0.72,
        'stroke-linejoin': 'round'
      })
    );
  });

  // Tier 3: 4 inner golden-ivory core petals embracing flickering candle wick
  [-4.6, -1.5, 1.5, 4.6].forEach((tx, idx) => {
    const sx = tx * scale;
    const h = (idx === 1 || idx === 2 ? -10.8 : -8.4) * scale;
    inner.appendChild(
      el('path', {
        d: `M${(sx * 0.15).toFixed(1)} ${(2.0 * scale).toFixed(1)} Q${(sx * 1.25).toFixed(1)} ${(h * 0.55).toFixed(1)} ${(sx * 0.55).toFixed(1)} ${h.toFixed(1)} Q0 ${(h * 0.5).toFixed(1)} 0 ${(2.0 * scale).toFixed(1)} Z`,
        fill: `url(#${p}lotusCore)`,
        opacity: 0.95
      })
    );
  });

  // Subtle flickering candle flame core + golden stamen dots
  const flameG = el('g', { class: 'kyoto-lantern-glow' });
  flameG.appendChild(el('circle', { cx: 0, cy: -3.2 * scale, r: 4.8 * scale, fill: '#ffe79c', opacity: 0.46 }));
  flameG.appendChild(el('path', { d: `M0 ${(-7.6 * scale).toFixed(1)} Q${(2.6 * scale).toFixed(1)} ${(-3.4 * scale).toFixed(1)} 0 ${(-1.4 * scale).toFixed(1)} Q${(-2.6 * scale).toFixed(1)} ${(-3.4 * scale).toFixed(1)} 0 ${(-7.6 * scale).toFixed(1)} Z`, fill: '#fffdf2' }));
  inner.appendChild(flameG);
  [-2.6, 0, 2.6].forEach((dx, i) => {
    inner.appendChild(el('circle', { cx: dx * scale, cy: (i === 1 ? -1.4 : -0.8) * scale, r: Math.max(0.7, 0.95 * scale), fill: '#f6cb64' }));
  });

  g.appendChild(inner);
  wrap.appendChild(g);
  return wrap;
}

function buildLayer4LotusLanterns(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-dark-lotuses' });

  g.appendChild(buildLotusLantern(p, 520, 286, 0.44, 'kyoto-lotus-bob-1', -2));
  g.appendChild(buildLotusLantern(p, 558, 298, 0.50, 'kyoto-lotus-bob-2', 2));
  g.appendChild(buildLotusLantern(p, 428, 326, 0.66, 'kyoto-lotus-bob-3', -1.5));
  g.appendChild(buildLotusLantern(p, 628, 344, 0.96, 'kyoto-lotus-bob-4', 1.8));
  g.appendChild(buildLotusLantern(p, 694, 376, 1.16, 'kyoto-lotus-bob-5', -1.2));

  return g;
}

/* --------------------------------------------------------------------------
   LAYER 5: Engawa Balcony, Calico Cat (Full Anatomical Redraw), Desk & Bough
   -------------------------------------------------------------------------- */
function buildSittingCalicoCat(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-balcony-cat' });

  // Soft AO contact shadow where cat sits squarely on top of veranda handrail
  appendContactShadow(g, 996, 345, 25, 4.4, '#1e110d', 0.56, -11);

  // Sinuous plush ringed calico tail draping naturally down past handrail
  const tail = el('g', {
    class: 'kyoto-tail-sway',
    style: 'transform-origin: 1011px 338px;'
  });
  tail.appendChild(
    el('path', {
      d: 'M1008 336 C1021 344 1026 361 1019 376 C1015 385 1004 388 996 382 C993 379 995 374 1000 375 C1007 376 1012 371 1014 363 C1015 353 1012 345 1005 340 Z',
      fill: `url(#${p}catCharcoal)`,
      stroke: INK_NEAR,
      'stroke-width': 0.62,
      'stroke-opacity': 0.66,
      'stroke-linejoin': 'round'
    })
  );
  // Natural ginger band & soft cream tip
  tail.appendChild(
    el('path', {
      d: 'M1016.5 350 C1020.5 358 1019.5 367 1014 374',
      fill: 'none',
      stroke: `url(#${p}catGinger)`,
      'stroke-width': 3.8,
      'stroke-linecap': 'round'
    })
  );
  tail.appendChild(el('ellipse', { cx: 999.5, cy: 378.8, rx: 3.4, ry: 2.3, transform: 'rotate(-16 999.5 378.8)', fill: `url(#${p}catCream)` }));
  // Warm amber lantern rim highlight along right edge of tail
  tail.appendChild(
    el('path', {
      d: 'M1013 340 C1023 351 1024.5 366 1016 379',
      fill: 'none',
      stroke: '#ffe09b',
      'stroke-width': 1.25,
      opacity: 0.78,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(tail);

  // Breathing torso wrapper (natural curved feline spine, rounded haunch, slender chest)
  const torso = el('g', {
    class: 'kyoto-cat-breathe',
    style: 'transform-origin: 998px 344px;'
  });
  // Main sitting silhouette (fine low-contrast watercolor contour)
  torso.appendChild(
    el('path', {
      d: 'M980 344 C976 333 978 317 983 305 C986 297 990 291 996 289 C1003 287 1011 292 1015 302 C1021 316 1022 330 1015 341 C1009 349 990 349 980 344 Z',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.65,
      'stroke-opacity': 0.68,
      'stroke-linejoin': 'round'
    })
  );
  // Subtle rounded thigh/haunch contour for real feline volume
  torso.appendChild(
    el('path', {
      d: 'M996 316 C1004 313 1015 320 1016 333 C1016 341 1010 346 1001 346',
      fill: 'none',
      stroke: '#c8b8a4',
      'stroke-width': 0.9,
      opacity: 0.45,
      'stroke-linecap': 'round'
    })
  );
  // Organic cohesive calico coat patches (ginger saddle + espresso-charcoal haunch)
  torso.appendChild(
    el('path', {
      d: 'M993 297 C1004 294 1014 302 1016.5 314 C1008 320 997 318 992 308 Z',
      fill: `url(#${p}catGinger)`
    })
  );
  torso.appendChild(
    el('path', {
      d: 'M1001 317 C1012 314 1020.5 322 1019 335 C1010 340 1000 335 998 325 Z',
      fill: `url(#${p}catCharcoal)`
    })
  );
  torso.appendChild(
    el('path', {
      d: 'M991 333 C997 330 1003 335 1002.5 343 C996 346 989 342 991 333 Z',
      fill: `url(#${p}catGinger)`,
      opacity: 0.92
    })
  );

  // Slender refined front forelegs planted squarely on wooden rail
  torso.appendChild(
    el('path', {
      d: 'M983 313 C980.5 324 978.5 335 977.5 345.5 L984.5 346.5 C986.5 337 988.5 326 990 316 Z',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.62,
      'stroke-opacity': 0.66,
      'stroke-linejoin': 'round'
    })
  );
  torso.appendChild(
    el('path', {
      d: 'M989 321 C990.5 330 989.5 338 986.5 345',
      fill: 'none',
      stroke: '#b6a593',
      'stroke-width': 0.65,
      opacity: 0.52
    })
  );

  // Warm amber rim light tracing right spine facing Andon lamp
  torso.appendChild(
    el('path', {
      d: 'M1004 291 C1011 295 1017 305 1019 318 C1020.5 328 1019 336 1016 341',
      fill: 'none',
      stroke: '#ffe09c',
      'stroke-width': 1.55,
      'stroke-linecap': 'round',
      opacity: 0.88
    })
  );
  // Subtle cool moonlit highlight along left chest edge
  torso.appendChild(
    el('path', {
      d: 'M982 308 C979 318 978 329 978.5 339',
      fill: 'none',
      stroke: '#c8d9f8',
      'stroke-width': 0.8,
      opacity: 0.42,
      'stroke-linecap': 'round'
    })
  );

  // Neat tiny front paws resting firmly on rail
  torso.appendChild(el('ellipse', { cx: 980.8, cy: 345.6, rx: 5.0, ry: 2.8, fill: `url(#${p}catCream)`, stroke: INK_NEAR, 'stroke-width': 0.58, 'stroke-opacity': 0.64 }));
  torso.appendChild(el('ellipse', { cx: 989.2, cy: 346.6, rx: 4.6, ry: 2.6, fill: `url(#${p}catCream)`, stroke: INK_NEAR, 'stroke-width': 0.58, 'stroke-opacity': 0.64 }));
  g.appendChild(torso);

  // Independent head group for gentle curious lakeside head tilt
  const head = el('g', {
    class: 'kyoto-cat-head-dark',
    style: 'transform-origin: 989px 294px;'
  });
  // Soft cheek ruff & graceful rounded feline head turned 3/4 toward temple
  head.appendChild(
    el('path', {
      d: 'M972.5 286 C971.5 277.5 977.5 271.5 986 271 C994.5 270.8 1001 277 1001.2 285.5 C1001.2 293.5 995 299 986.2 299 C979 299 973.5 293.5 972.5 286 Z',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.64,
      'stroke-opacity': 0.68
    })
  );
  // Natural ginger forehead patch + delicate cheek muzzle
  head.appendChild(
    el('path', {
      d: 'M978 272 C986 270.8 994 274.5 997.5 282.5 C990 285 981 282 978 272 Z',
      fill: `url(#${p}catGinger)`
    })
  );
  head.appendChild(
    el('path', {
      d: 'M973 285.5 L969 289 L973.8 291.8',
      fill: `url(#${p}catCream)`,
      stroke: INK_NEAR,
      'stroke-width': 0.56,
      'stroke-opacity': 0.64,
      'stroke-linejoin': 'round'
    })
  );
  // Tiny nose speck + subtle profile eye glinting gently toward lanterns
  head.appendChild(el('circle', { cx: 970.0, cy: 289.2, r: 0.9, fill: '#d6828b' }));
  const eyeGrp = el('g', { class: 'kyoto-cat-eye-blink', style: 'transform-origin: 976.8px 284.2px;' });
  eyeGrp.appendChild(el('ellipse', { cx: 976.8, cy: 284.2, rx: 1.55, ry: 2.05, fill: '#2c2224' }));
  eyeGrp.appendChild(el('circle', { cx: 976.3, cy: 283.4, r: 0.58, fill: '#fff4cf' }));
  head.appendChild(eyeGrp);

  // Independent animated left ear (ginger) for natural occasional ear flick
  const earL = el('g', {
    class: 'kyoto-cat-ear-twitch',
    style: 'transform-origin: 980px 274px;'
  });
  earL.appendChild(
    el('path', {
      d: 'M974.8 276 Q972.2 265.5 974.5 261.2 Q980.2 264.5 984.6 272 Z',
      fill: `url(#${p}catGinger)`,
      stroke: INK_NEAR,
      'stroke-width': 0.62,
      'stroke-opacity': 0.68,
      'stroke-linejoin': 'round'
    })
  );
  earL.appendChild(el('path', { d: 'M976.2 273 Q975.8 267.2 976.8 265.5 Q980 267.8 982 271.5 Z', fill: `url(#${p}catEarPink)`, opacity: 0.78 }));
  head.appendChild(earL);

  // Right ear (espresso-charcoal with warm amber lantern rim & delayed counter-flick)
  const earR = el('g', {
    class: 'kyoto-cat-ear-twitch-r',
    style: 'transform-origin: 993px 272px;'
  });
  earR.appendChild(
    el('path', {
      d: 'M988.2 272 Q993 263.5 998.2 261.2 Q1000.4 267.5 998.4 277 Z',
      fill: `url(#${p}catCharcoal)`,
      stroke: INK_NEAR,
      'stroke-width': 0.62,
      'stroke-opacity': 0.68,
      'stroke-linejoin': 'round'
    })
  );
  earR.appendChild(el('path', { d: 'M997.8 263 Q1000.4 269.5 998.8 277', fill: 'none', stroke: '#ffe09c', 'stroke-width': 1.3, 'stroke-linecap': 'round', opacity: 0.85 }));
  head.appendChild(earR);

  // Subtle moonlight rim grazing left profile cheek & delicate whiskers
  head.appendChild(
    el('path', {
      d: 'M974 264 Q972 270 974 276 M972.2 281 L969.5 288.2',
      fill: 'none',
      stroke: '#c8d8f5',
      'stroke-width': 0.72,
      opacity: 0.45,
      'stroke-linecap': 'round'
    })
  );
  head.appendChild(el('path', { d: 'M970 289.2 L960.5 288.0 M970 291.6 L961.5 293.8', stroke: '#ebe2d8', 'stroke-width': 0.56, 'stroke-linecap': 'round', opacity: 0.80 }));
  g.appendChild(head);

  return g;
}

function buildNightStudyDesk(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-night-desk' });

  // Grounded AO contact shadows beneath desk legs
  appendContactShadow(g, 1090, 419, 13, 3.5, '#190f0c', 0.56);
  appendContactShadow(g, 1261, 419, 15, 3.8, '#190f0c', 0.56);

  // Desk legs
  g.appendChild(el('polygon', { points: '1084,380 1098,382 1096,420 1084,420', fill: '#3f281d', stroke: INK_NEAR, 'stroke-width': 1.0 }));
  g.appendChild(el('polygon', { points: '1254,404 1270,404 1268,420 1254,420', fill: '#382218', stroke: INK_NEAR, 'stroke-width': 1.0 }));

  // Desk apron & tabletop in 3D perspective
  g.appendChild(
    el('polygon', {
      points: '1068,368 1262,416 1262,420 1068,380',
      fill: '#4c3022',
      stroke: INK_NEAR,
      'stroke-width': 1.0
    })
  );
  g.appendChild(
    el('polygon', {
      points: '1066,362 1246,320 1396,350 1262,412',
      fill: `url(#${p}deskTop)`,
      stroke: INK_NEAR,
      'stroke-width': 1.15,
      'stroke-linejoin': 'round'
    })
  );
  // Tabletop beveled front thickness
  g.appendChild(
    el('polygon', {
      points: '1066,362 1262,412 1262,419 1066,369',
      fill: '#603d2a',
      stroke: INK_NEAR,
      'stroke-width': 0.95
    })
  );
  g.appendChild(
    el('polygon', {
      points: '1262,412 1396,350 1396,357 1262,419',
      fill: '#482d1f',
      stroke: INK_NEAR,
      'stroke-width': 0.95
    })
  );

  // Warm directional Andon light spill across the desktop & open book
  g.appendChild(
    el('ellipse', {
      cx: 1248,
      cy: 358,
      rx: 124,
      ry: 48,
      fill: `url(#${p}andonDeskSpill)`,
      class: 'kyoto-lantern-glow'
    })
  );
  // Amber rim highlight along front desktop bevel edge
  g.appendChild(
    el('path', {
      d: 'M1160 340 L1246 320 L1384 348',
      fill: 'none',
      stroke: '#f2b65a',
      'stroke-width': 1.25,
      opacity: 0.72,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(
    el('line', {
      x1: 1262,
      y1: 412,
      x2: 1394,
      y2: 351,
      stroke: '#ffdc91',
      'stroke-width': 1.2,
      opacity: 0.62
    })
  );

  // ---- PROP 1: Open Book bathed in golden Andon light ----
  const book = el('g');
  appendContactShadow(book, 1246, 378, 60, 14, '#24140e', 0.44, -8);
  book.appendChild(
    el('polygon', {
      points: '1182,366 1248,348 1310,368 1242,394',
      fill: '#4b3328',
      stroke: INK_NEAR,
      'stroke-width': 0.95,
      'stroke-linejoin': 'round'
    })
  );
  book.appendChild(
    el('path', {
      d: 'M1185 364 Q1214 352 1245 352 L1278 368 Q1246 372 1218 384 Z',
      fill: '#f9efd8',
      stroke: '#6c523c',
      'stroke-width': 0.85
    })
  );
  book.appendChild(
    el('path', {
      d: 'M1245 352 Q1272 344 1304 363 L1274 382 Q1254 374 1236 378 Z',
      fill: '#fff7e4',
      stroke: '#6c523c',
      'stroke-width': 0.85
    })
  );
  book.appendChild(el('line', { x1: 1245, y1: 352, x2: 1274, y2: 374, stroke: '#8c6d52', 'stroke-width': 1.0 }));
  [
    [1202, 366, 1232, 358],
    [1210, 371, 1240, 363],
    [1218, 376, 1248, 368],
    [1254, 356, 1284, 364],
    [1248, 362, 1278, 370]
  ].forEach(([x1, y1, x2, y2]) => {
    book.appendChild(el('line', { x1, y1, x2, y2, stroke: '#9f876e', 'stroke-width': 0.72, opacity: 0.7 }));
  });
  g.appendChild(book);

  // ---- PROP 2: Wooden Andon Table Lamp with lattice frame & glowing washi panels ----
  const andon = el('g');
  andon.appendChild(el('circle', { cx: 1248, cy: 316, r: 52, fill: `url(#${p}andonPool)`, class: 'kyoto-lantern-glow' }));
  appendContactShadow(andon, 1248, 342, 26, 6.2, '#24140e', 0.48);
  andon.appendChild(el('rect', { x: 1226, y: 334, width: 44, height: 6.5, rx: 1.2, fill: '#4e3123', stroke: INK_NEAR, 'stroke-width': 0.9 }));
  andon.appendChild(el('rect', { x: 1231, y: 294, width: 34, height: 40, fill: `url(#${p}shojiWarm)`, stroke: INK_NEAR, 'stroke-width': 0.9 }));
  [1242, 1254].forEach((x) => {
    andon.appendChild(el('line', { x1: x, y1: 294, x2: x, y2: 334, stroke: '#4d3022', 'stroke-width': 1.15 }));
  });
  [304, 314, 324].forEach((y) => {
    andon.appendChild(el('line', { x1: 1231, y1: y, x2: 1265, y2: y, stroke: '#4d3022', 'stroke-width': 1.05 }));
  });
  andon.appendChild(el('rect', { x: 1228, y: 289, width: 40, height: 5.5, rx: 1, fill: '#573728', stroke: INK_NEAR, 'stroke-width': 0.9 }));
  andon.appendChild(el('path', { d: 'M1238 289 L1248 282 L1258 289', fill: 'none', stroke: '#6c4532', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  g.appendChild(andon);

  // ---- PROP 3: Hot Teacup with Rising White Steam Wisps & Amber Rim ----
  appendContactShadow(g, 1152, 371, 15.5, 4.6, '#24140e', 0.44);
  g.appendChild(el('ellipse', { cx: 1152, cy: 368, rx: 13.5, ry: 5.2, fill: '#462c21', stroke: INK_NEAR, 'stroke-width': 0.85 }));
  g.appendChild(
    el('path', {
      d: 'M1141 356 C1141 364 1145 369 1152 369 C1159 369 1163 364 1163 356 Z',
      fill: '#dfd3be',
      stroke: INK_NEAR,
      'stroke-width': 0.9
    })
  );
  g.appendChild(el('ellipse', { cx: 1152, cy: 356, rx: 11, ry: 3.8, fill: '#7e6d4a', stroke: INK_NEAR, 'stroke-width': 0.72 }));
  // Amber teacup rim highlight facing Andon
  g.appendChild(el('path', { d: 'M1154 353.2 Q1160 353.8 1162.5 356.2', fill: 'none', stroke: '#ffdc91', 'stroke-width': 1.25, opacity: 0.8, 'stroke-linecap': 'round' }));
  const steam = el('g', { fill: 'none', stroke: '#f5f0e6', 'stroke-linecap': 'round' });
  steam.appendChild(el('path', { d: 'M1149 351 C1145 340 1154 330 1149 318', 'stroke-width': 1.7, opacity: 0.62, class: 'kyoto-steam-1' }));
  steam.appendChild(el('path', { d: 'M1155 349 C1160 338 1152 328 1156 318', 'stroke-width': 1.3, opacity: 0.48, class: 'kyoto-steam-2' }));
  g.appendChild(steam);

  // ---- PROP 4: Red Daruma Doll with AO Shadow & Amber Shoulder Rim ----
  const daruma = el('g');
  appendContactShadow(daruma, 1330, 357, 22, 6.2, '#1f120c', 0.48);
  daruma.appendChild(
    el('path', {
      d: 'M1308 345 C1306 326 1314 313 1330 313 C1346 313 1354 326 1352 345 C1351 354 1342 358 1330 358 C1318 358 1309 354 1308 345 Z',
      fill: `url(#${p}darumaRed)`,
      stroke: INK_NEAR,
      'stroke-width': 1.05
    })
  );
  // Warm amber rim light tracing left shoulder facing Andon
  daruma.appendChild(
    el('path', {
      d: 'M1310 342 C1308 329 1314 318 1323 315',
      fill: 'none',
      stroke: '#ffdc91',
      'stroke-width': 1.45,
      opacity: 0.78,
      'stroke-linecap': 'round'
    })
  );
  daruma.appendChild(
    el('ellipse', {
      cx: 1330,
      cy: 330,
      rx: 13.5,
      ry: 9.2,
      fill: '#f7ebd4',
      stroke: '#e0ad4f',
      'stroke-width': 1.1
    })
  );
  daruma.appendChild(el('path', { d: 'M1319 326 Q1324 322 1329 326 M1331 326 Q1336 322 1341 326', fill: 'none', stroke: '#231d1e', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  daruma.appendChild(el('circle', { cx: 1324.5, cy: 330.5, r: 3.0, fill: '#ffffff', stroke: '#231d1e', 'stroke-width': 0.9 }));
  daruma.appendChild(el('circle', { cx: 1324.5, cy: 330.5, r: 1.7, fill: '#1b1718' }));
  daruma.appendChild(el('circle', { cx: 1335.5, cy: 330.5, r: 3.0, fill: '#ffffff', stroke: '#231d1e', 'stroke-width': 0.9 }));
  daruma.appendChild(el('circle', { cx: 1335.5, cy: 330.5, r: 1.5, fill: '#1b1718' }));
  daruma.appendChild(el('path', { d: 'M1321 335 Q1330 332 1339 335', fill: 'none', stroke: '#231d1e', 'stroke-width': 1.4, 'stroke-linecap': 'round' }));
  daruma.appendChild(el('path', { d: 'M1322 346 Q1330 343 1338 346 M1330 342 L1330 353 M1325 350 L1335 350', fill: 'none', stroke: '#f0c464', 'stroke-width': 1.25, 'stroke-linecap': 'round' }));
  g.appendChild(daruma);

  return g;
}

function buildNightForegroundCherryTwig(): SVGGElement {
  const g = el('g');
  appendBotanicalSakuraBough(g, {
    theme: 'dark',
    primaryOriginX: 1408,
    primaryOriginY: 36,
    primaryD: 'M1412 42 C1344 50 1266 58 1194 70 C1136 80 1090 96 1044 93 L1045 90 C1090 92 1134 74 1192 62 C1264 49 1342 40 1412 30 Z',
    primaryHighlightD: 'M1402 33 C1338 43 1264 52 1192 65 C1136 76 1092 91 1048 90',
    backWashes: [
      { cx: 1326, cy: 48, rx: 54, ry: 26, seed: 3.4, blossoms: 4 },
      { cx: 1188, cy: 76, rx: 48, ry: 24, seed: 7.2, blossoms: 3 }
    ],
    secondaries: [
      {
        d: 'M1268 58 C1242 82 1216 100 1186 112 L1185 110 C1214 97 1238 78 1264 55 Z',
        originX: 1266,
        originY: 57,
        highlightD: 'M1265 56 C1240 79 1216 97 1188 109',
        phaseClass: 'is-a',
        twigs: [
          {
            d: 'M1224 91 C1218 104 1206 114 1194 120 L1193 118 C1205 111 1215 102 1221 89 Z',
            originX: 1222,
            originY: 90,
            leaves: [{ x: 1202, y: 110, len: 10, rot: 145 }],
            blossoms: [
              { x: 1192, y: 114, r: 5.0, kind: 'profile', rot: 22, pdx: 3, pdy: -6 },
              { x: 1214, y: 98, r: 5.6, kind: 'angled', rot: -16 },
              { x: 1178, y: 112, r: 2.2, kind: 'bud', rot: -32, pdx: 7, pdy: -3 }
            ]
          }
        ]
      },
      {
        d: 'M1344 48 C1324 68 1300 84 1272 93 L1271 91 C1298 81 1321 65 1341 45 Z',
        originX: 1342,
        originY: 46,
        phaseClass: 'is-b',
        twigs: [
          {
            d: 'M1308 75 C1304 88 1296 96 1286 102 L1285 100 C1294 94 1301 86 1305 74 Z',
            originX: 1306,
            originY: 75,
            leaves: [{ x: 1316, y: 66, len: 9, rot: 28 }],
            blossoms: [
              { x: 1294, y: 86, r: 5.2, kind: 'full', rot: 18 },
              { x: 1278, y: 94, r: 4.8, kind: 'angled', rot: 28 },
              { x: 1308, y: 92, r: 2.1, kind: 'bud', rot: 35, pdx: -4, pdy: -6 }
            ]
          }
        ]
      }
    ],
    mainLeaves: [
      { x: 1128, y: 74, len: 10, rot: -135 },
      { x: 1244, y: 58, len: 11, rot: -42 }
    ],
    mainBlossoms: [
      { x: 1052, y: 92, r: 4.8, kind: 'profile', rot: -20, pdx: 5, pdy: -4 },
      { x: 1084, y: 88, r: 5.8, kind: 'full', rot: 14 },
      { x: 1114, y: 80, r: 5.4, kind: 'angled', rot: -18 },
      { x: 1152, y: 74, r: 6.2, kind: 'full', rot: 42 },
      { x: 1204, y: 64, r: 5.8, kind: 'full', rot: 8 },
      { x: 1236, y: 60, r: 6.0, kind: 'angled', rot: 22 },
      { x: 1280, y: 56, r: 5.6, kind: 'full', rot: -12 },
      { x: 1316, y: 50, r: 6.2, kind: 'full', rot: 30 },
      { x: 1358, y: 44, r: 5.6, kind: 'angled', rot: -8 },
      { x: 1388, y: 36, r: 5.4, kind: 'full', rot: 18 },
      { x: 1068, y: 98, r: 2.2, kind: 'bud', rot: -40, pdx: 4, pdy: -5 }
    ],
    loosePetals: [
      [1082, 118, 2.8, 1.3, -24],
      [1146, 124, 2.6, 1.2, 20],
      [1246, 98, 2.5, 1.2, -16]
    ]
  });
  return g;
}

function buildLayer5BalconyCatDesk(p: string): SVGGElement {
  const g = el('g', { class: 'kyoto-dark-balcony' });

  // ---- PERSPECTIVE ENGAWA BALCONY FLOOR & RAILING ----
  g.appendChild(
    el('polygon', {
      points: '890,420 1335,282 1400,288 1400,420',
      fill: `url(#${p}balconyWood)`,
      stroke: INK_NEAR,
      'stroke-width': 1.1
    })
  );
  // Warm amber light spill cast from glowing right Shoji door across balcony floor
  g.appendChild(
    el('polygon', {
      points: '970,420 1335,282 1400,288 1400,378 1185,420',
      fill: `url(#${p}shojiFloorSpill)`
    })
  );
  [
    [958, 420, 1348, 294],
    [1040, 420, 1368, 308],
    [1135, 420, 1392, 326]
  ].forEach(([x1, y1, x2, y2]) => {
    g.appendChild(el('line', { x1, y1, x2, y2, stroke: '#2a1a14', 'stroke-width': 0.9, opacity: 0.66 }));
  });

  // Balcony railing vertical posts receding along diagonal
  const railPosts: Array<[number, number, number]> = [
    [774, 392, 36],
    [926, 360, 44],
    [1066, 330, 50],
    [1194, 303, 52],
    [1294, 282, 54]
  ];
  railPosts.forEach(([x, yTop, h]) => {
    g.appendChild(
      el('rect', {
        x: x - 5,
        y: yTop,
        width: 10,
        height: h,
        fill: '#5c3c2d',
        stroke: INK_NEAR,
        'stroke-width': 0.95
      })
    );
  });

  // Lower horizontal rail beam
  g.appendChild(
    el('polygon', {
      points: '760,420 1334,296 1334,306 802,420',
      fill: '#543628',
      stroke: INK_NEAR,
      'stroke-width': 0.95
    })
  );
  // Top handrail beam + warm amber bevel highlight
  g.appendChild(
    el('polygon', {
      points: '616,420 1334,268 1334,280 670,420',
      fill: '#6f4a37',
      stroke: INK_NEAR,
      'stroke-width': 1.1,
      'stroke-linejoin': 'round'
    })
  );
  g.appendChild(
    el('line', {
      x1: 628,
      y1: 417.5,
      x2: 1332,
      y2: 268.8,
      stroke: '#f2b65a',
      'stroke-width': 1.4,
      opacity: 0.72
    })
  );

  // ---- OPEN LAKESIDE VERANDA TERRACE (bulky Shoji door & roof slab removed for open Washi sky!) ----
  // Soft corner railing cap post grounding the right end cleanly without boxing in the sky
  g.appendChild(
    el('rect', {
      x: 1326,
      y: 262,
      width: 14,
      height: 28,
      rx: 2,
      fill: '#5a3a2b',
      stroke: INK_NEAR,
      'stroke-width': 0.95
    })
  );
  g.appendChild(
    el('rect', {
      x: 1324,
      y: 259,
      width: 18,
      height: 5,
      rx: 1.5,
      fill: '#754e38',
      stroke: INK_NEAR,
      'stroke-width': 0.85
    })
  );
  g.appendChild(
    el('line', {
      x1: 1326,
      y1: 260,
      x2: 1340,
      y2: 260,
      stroke: '#f5c46c',
      'stroke-width': 1.0,
      opacity: 0.65
    })
  );

  // ---- SITTING CALICO CAT ON BALCONY RAILING ----
  g.appendChild(buildSittingCalicoCat(p));

  // ---- NIGHT STUDY DESK WITH OPEN BOOK, ANDON LAMP, TEACUP & DARUMA ----
  g.appendChild(buildNightStudyDesk(p));

  // ---- OPEN UPPER-RIGHT NIGHT CHERRY BOUGH + SINGLE DELICATE HANGING LANTERN ----
  g.appendChild(buildNightForegroundCherryTwig());

  const cornerLantern = el('g', {
    class: 'kyoto-chime-sway',
    style: 'transform-origin: 1318px 50px;'
  });
  cornerLantern.appendChild(el('circle', { cx: 1318, cy: 102, r: 34, fill: `url(#${p}chochinHalo)`, class: 'kyoto-lantern-glow' }));
  cornerLantern.appendChild(el('line', { x1: 1318, y1: 50, x2: 1318, y2: 80, stroke: '#c9a062', 'stroke-width': 1.0, opacity: 0.8 }));
  cornerLantern.appendChild(el('rect', { x: 1311, y: 79, width: 14, height: 3.5, rx: 1, fill: '#281b1c', stroke: '#e8b45a', 'stroke-width': 0.55 }));
  cornerLantern.appendChild(el('ellipse', { cx: 1318, cy: 99, rx: 11.5, ry: 17, fill: '#eb8846', stroke: '#3a1f1e', 'stroke-width': 0.85 }));
  [90, 99, 108].forEach((ry) => {
    cornerLantern.appendChild(el('path', { d: `M1307.5 ${ry} Q1318 ${ry + 2.4} 1328.5 ${ry}`, fill: 'none', stroke: '#5e231c', 'stroke-width': 0.7, opacity: 0.42 }));
  });
  cornerLantern.appendChild(el('ellipse', { cx: 1318, cy: 98, rx: 5.5, ry: 10, fill: '#fff1be', opacity: 0.78 }));
  cornerLantern.appendChild(el('rect', { x: 1312, y: 115, width: 12, height: 3, rx: 1, fill: '#281b1c', stroke: '#e8b45a', 'stroke-width': 0.55 }));
  cornerLantern.appendChild(el('line', { x1: 1318, y1: 118, x2: 1318, y2: 134, stroke: '#df6c67', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  cornerLantern.appendChild(el('circle', { cx: 1318, cy: 121, r: 1.7, fill: '#e8b45a' }));
  g.appendChild(cornerLantern);

  // ---- SUBTLE FOREGROUND DARK BOTANICAL SILHOUETTE (BOTTOM-LEFT CORNER, REF 01) ----
  const leftFoliage = el('g', { class: 'kyoto-dark-left-foliage', opacity: 0.92 });
  leftFoliage.appendChild(
    el('path', {
      d: 'M-6 422 L-6 346 C22 356 42 372 62 396 C78 384 106 382 132 400 C148 394 166 402 178 422 Z',
      fill: '#0c1222'
    })
  );
  leftFoliage.appendChild(
    el('path', {
      d: 'M4 374 C24 358 44 354 58 364 C44 374 28 378 14 382 Z',
      fill: '#18243c',
      opacity: 0.82
    })
  );
  leftFoliage.appendChild(
    el('path', {
      d: 'M42 392 C66 376 86 376 102 388 C86 396 66 398 48 402 Z',
      fill: '#152036',
      opacity: 0.85
    })
  );
  leftFoliage.appendChild(
    el('path', {
      d: 'M24 358 Q40 356 56 363 M66 378 Q82 378 98 386',
      fill: 'none',
      stroke: '#5b7aa8',
      'stroke-width': 0.9,
      opacity: 0.34,
      'stroke-linecap': 'round'
    })
  );
  g.appendChild(leftFoliage);

  return g;
}

/* --------------------------------------------------------------------------
   PUBLIC BUILDERS: Combined SVG (Gallery Preview) + 3 Depth Layers (Live Hero)
   -------------------------------------------------------------------------- */
function makeDarkSvgShell(className: string): SVGSVGElement {
  return el('svg', {
    class: className,
    viewBox: '0 0 1400 420',
    preserveAspectRatio: 'xMaxYMid slice',
    'aria-hidden': 'true',
    focusable: 'false'
  });
}

export function createKyotoDarkHeroSvg(opts?: { idPrefix?: string }): SVGSVGElement {
  const p = opts?.idPrefix || 'kyHeroDk_';
  const svg = makeDarkSvgShell('kyoto-hero-svg kyoto-hero-svg-dark');

  const defs = el('defs');
  buildDefs(defs, p);
  svg.appendChild(defs);

  svg.appendChild(buildLayer1NightSky(p));
  svg.appendChild(buildLayer2MountainsAndLake(p));
  svg.appendChild(buildLayer3TempleComplex(p));
  svg.appendChild(buildLayer4LotusLanterns(p));
  svg.appendChild(buildLayer5BalconyCatDesk(p));

  return svg;
}

export interface KyotoHeroLayerSet {
  bgSvg: SVGSVGElement;
  midSvg: SVGSVGElement;
  fgSvg: SVGSVGElement;
}

/**
 * 3-layer split for depth-interleaved Canvas FX:
 *   bgSvg (z:1) -> #kyotoHeroSkyCanvas (z:2) -> midSvg (z:3) ->
 *   #kyotoHeroWaterCanvas (z:4) -> fgSvg (z:5) -> scrim (z:6) -> copy (z:7)
 */
export function createKyotoDarkHeroLayers(opts?: { idPrefix?: string }): KyotoHeroLayerSet {
  const base = opts?.idPrefix || 'kyHeroDk_';

  const bgSvg = makeDarkSvgShell('kyoto-hero-svg kyoto-hero-svg-dark kyoto-hero-bg');
  const bgP = `${base}bg_`;
  const bgDefs = el('defs');
  buildDefs(bgDefs, bgP);
  bgSvg.appendChild(bgDefs);
  bgSvg.appendChild(buildLayer1NightSky(bgP));
  bgSvg.appendChild(buildLayer2MountainsAndLake(bgP));

  const midSvg = makeDarkSvgShell('kyoto-hero-svg kyoto-hero-svg-dark kyoto-hero-mid');
  const midP = `${base}mid_`;
  const midDefs = el('defs');
  buildDefs(midDefs, midP);
  midSvg.appendChild(midDefs);
  midSvg.appendChild(buildLayer3TempleComplex(midP));

  const fgSvg = makeDarkSvgShell('kyoto-hero-svg kyoto-hero-svg-dark kyoto-hero-fg');
  const fgP = `${base}fg_`;
  const fgDefs = el('defs');
  buildDefs(fgDefs, fgP);
  fgSvg.appendChild(fgDefs);
  fgSvg.appendChild(buildLayer4LotusLanterns(fgP));
  fgSvg.appendChild(buildLayer5BalconyCatDesk(fgP));

  return { bgSvg, midSvg, fgSvg };
}

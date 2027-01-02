/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Shared Pure-DOM SVG Vector Helpers (Zero innerHTML, Zero Emojis, Zero Filters)
   - Painterly Storybook Ink & Watercolor primitives using pure SVG gradients
     and layered opacity (never <filter>, so 16:10 gallery previews stay crisp)
   - Depth-aware ink opacity, ambient occlusion contact shadows, tapered organic
     branches, refined 5-petal sakura blossoms, watercolor bushes & canopies
   ========================================================================== */

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function el<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number | undefined>
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined) continue;
      node.setAttribute(k, String(v));
    }
  }
  return node;
}

export function addLinearGrad(
  defs: SVGDefsElement,
  id: string,
  x1: string,
  y1: string,
  x2: string,
  y2: string,
  stops: Array<[string, string, number?]>
): void {
  const g = el('linearGradient', { id, x1, y1, x2, y2 });
  stops.forEach(([offset, color, opacity]) => {
    const s = el('stop', { offset, 'stop-color': color });
    if (typeof opacity === 'number') s.setAttribute('stop-opacity', String(opacity));
    g.appendChild(s);
  });
  defs.appendChild(g);
}

export function addRadialGrad(
  defs: SVGDefsElement,
  id: string,
  cx: string,
  cy: string,
  r: string,
  stops: Array<[string, string, number?]>,
  fx?: string,
  fy?: string
): void {
  const attrs: Record<string, string> = { id, cx, cy, r };
  if (fx) attrs.fx = fx;
  if (fy) attrs.fy = fy;
  const g = el('radialGradient', attrs);
  stops.forEach(([offset, color, opacity]) => {
    const s = el('stop', { offset, 'stop-color': color });
    if (typeof opacity === 'number') s.setAttribute('stop-opacity', String(opacity));
    g.appendChild(s);
  });
  defs.appendChild(g);
}

/**
 * Draws a soft 2-ring ambient occlusion contact shadow (outer penumbra + tight
 * darker contact core) without any SVG blur filter.
 */
export function appendContactShadow(
  parent: SVGElement,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  opacity = 0.28,
  rotation?: number
): SVGGElement {
  const g = el(
    'g',
    rotation ? { transform: `rotate(${rotation.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})` } : undefined
  );
  g.appendChild(
    el('ellipse', {
      cx: cx.toFixed(1),
      cy: cy.toFixed(1),
      rx: (rx * 1.18).toFixed(1),
      ry: (ry * 1.18).toFixed(1),
      fill,
      opacity: (opacity * 0.42).toFixed(3)
    })
  );
  g.appendChild(
    el('ellipse', {
      cx: cx.toFixed(1),
      cy: (cy - ry * 0.08).toFixed(1),
      rx: (rx * 0.78).toFixed(1),
      ry: (ry * 0.72).toFixed(1),
      fill,
      opacity: (opacity * 0.85).toFixed(3)
    })
  );
  parent.appendChild(g);
  return g;
}

/**
 * Draws an organic filled tapered branch silhouette with optional bark rim
 * highlight and depth-aware outline opacity.
 */
export function appendTaperedBranch(
  parent: SVGElement,
  d: string,
  fill: string,
  opts?: {
    stroke?: string;
    strokeWidth?: number;
    strokeOpacity?: number;
    highlightD?: string;
    highlightStroke?: string;
    highlightWidth?: number;
    highlightOpacity?: number;
  }
): SVGGElement {
  const g = el('g');
  const attrs: Record<string, string | number> = {
    d,
    fill,
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round'
  };
  if (opts?.stroke) {
    attrs.stroke = opts.stroke;
    attrs['stroke-width'] = opts.strokeWidth ?? 0.75;
    attrs['stroke-opacity'] = opts.strokeOpacity ?? 0.62;
  }
  g.appendChild(el('path', attrs));

  if (opts?.highlightD) {
    g.appendChild(
      el('path', {
        d: opts.highlightD,
        fill: 'none',
        stroke: opts.highlightStroke ?? '#9c735e',
        'stroke-width': opts.highlightWidth ?? 1.1,
        'stroke-opacity': opts.highlightOpacity ?? 0.48,
        'stroke-linecap': 'round'
      })
    );
  }

  parent.appendChild(g);
  return g;
}

/**
 * Draw a soft botanical 5-petal sakura blossom with notched petals, subtle
 * depth-aware ink outline, inner blush wash, and a 4-dot golden stamen cluster.
 */
export function appendSakuraBlossom(
  parent: SVGElement,
  cx: number,
  cy: number,
  radius: number,
  opts?: {
    fill?: string;
    innerFill?: string;
    stroke?: string;
    strokeWidth?: number;
    strokeOpacity?: number;
    stamenGlow?: boolean;
    rotation?: number;
    opacity?: number;
  }
): SVGGElement {
  const fill = opts?.fill ?? '#ffd7e4';
  const innerFill = opts?.innerFill ?? '#f39bb5';
  const stroke = opts?.stroke ?? '#7a4b49';
  const sw = opts?.strokeWidth ?? 0.52;
  const strokeOpacity = opts?.strokeOpacity ?? 0.42;
  const rot = opts?.rotation ?? 0;

  const g = el('g', {
    transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`
  });
  if (typeof opts?.opacity === 'number') {
    g.setAttribute('opacity', String(opts.opacity));
  }

  for (let i = 0; i < 5; i++) {
    const deg = i * 72;
    const r = radius;
    const w = r * 0.5;
    const d = `M0 0 C${(-w).toFixed(2)} ${(-r * 0.34).toFixed(2)} ${(-w * 0.96).toFixed(2)} ${(-r * 0.88).toFixed(2)} ${(-w * 0.22).toFixed(2)} ${(-r).toFixed(2)} Q0 ${(-r * 0.84).toFixed(2)} ${(w * 0.22).toFixed(2)} ${(-r).toFixed(2)} C${(w * 0.96).toFixed(2)} ${(-r * 0.88).toFixed(2)} ${w.toFixed(2)} ${(-r * 0.34).toFixed(2)} 0 0 Z`;
    g.appendChild(
      el('path', {
        d,
        transform: `rotate(${deg})`,
        fill,
        stroke,
        'stroke-width': sw,
        'stroke-opacity': strokeOpacity,
        'stroke-linejoin': 'round'
      })
    );
  }

  g.appendChild(
    el('circle', {
      cx: 0,
      cy: 0,
      r: (radius * 0.31).toFixed(2),
      fill: innerFill,
      opacity: 0.42
    })
  );
  g.appendChild(
    el('circle', {
      cx: 0,
      cy: 0,
      r: (radius * 0.16).toFixed(2),
      fill: innerFill,
      opacity: 0.68
    })
  );

  const sr = Math.max(0.45, radius * 0.085);
  const sDist = radius * 0.22;
  if (opts?.stamenGlow) {
    g.appendChild(
      el('circle', {
        cx: 0,
        cy: 0,
        r: (radius * 0.28).toFixed(2),
        fill: '#ffe6a3',
        opacity: 0.35
      })
    );
  }
  const stamenCount = radius >= 4.2 ? 4 : 3;
  for (let s = 0; s < stamenCount; s++) {
    const a = (s / stamenCount) * Math.PI * 2 + 0.35;
    g.appendChild(
      el('circle', {
        cx: (Math.cos(a) * sDist).toFixed(2),
        cy: (Math.sin(a) * sDist).toFixed(2),
        r: sr.toFixed(2),
        fill: '#f6d272',
        opacity: 0.92
      })
    );
  }
  g.appendChild(
    el('circle', {
      cx: 0,
      cy: 0,
      r: (radius * 0.09).toFixed(2),
      fill: '#f0b84b'
    })
  );

  parent.appendChild(g);
  return g;
}

/**
 * Generates an organic asymmetric cloud-like canopy path using varied lobed arcs.
 */
export function buildScallopedCanopyPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  lobes: number,
  seed: number
): string {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const asym = 1 + 0.14 * Math.cos(a + seed * 0.6);
    const jitter = (0.82 + 0.26 * Math.sin(i * 2.3 + seed)) * asym;
    const x = cx + Math.cos(a) * rx * jitter;
    const y = cy + Math.sin(a) * ry * jitter;
    pts.push([x, y]);
  }

  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % pts.length];
    const mx = (p0[0] + p1[0]) / 2;
    const my = (p0[1] + p1[1]) / 2;
    const dx = mx - cx;
    const dy = my - cy;
    const bump = 1.2 + 0.12 * Math.cos(i * 1.7 + seed);
    const ctrlX = cx + dx * bump;
    const ctrlY = cy + dy * bump;
    if (i === 0) {
      d += `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} `;
    }
    d += `Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} `;
  }
  return `${d}Z`;
}

/**
 * Draws a soft mossy watercolor shrub/bush mound used to feather stream banks,
 * pagoda foundations, and stone edges with zero harsh cartoon outlines.
 */
export function appendWatercolorBush(
  parent: SVGElement,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  palette?: {
    shadow?: string;
    mid?: string;
    highlight?: string;
    stroke?: string;
    flowerDot?: string;
  }
): SVGGElement {
  const pal = {
    shadow: palette?.shadow ?? '#7b946a',
    mid: palette?.mid ?? '#a4b988',
    highlight: palette?.highlight ?? '#ced9b2',
    stroke: palette?.stroke ?? '#627955',
    flowerDot: palette?.flowerDot
  };

  const g = el('g');

  // Outer soft watercolor wash halo
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx + 1.5, cy + 3.0, rx * 1.06, ry * 0.96, 10, seed),
      fill: pal.shadow,
      opacity: 0.72
    })
  );
  // Core shrub body with very light depth-softened contour
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx, cy, rx * 0.95, ry * 0.88, 9, seed + 1.3),
      fill: pal.mid,
      stroke: pal.stroke,
      'stroke-width': 0.55,
      'stroke-opacity': 0.22,
      'stroke-linejoin': 'round'
    })
  );
  // Sunlit moss-gold top crown
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx - rx * 0.16, cy - ry * 0.22, rx * 0.58, ry * 0.48, 8, seed + 2.7),
      fill: pal.highlight,
      opacity: 0.78
    })
  );
  // Delicate botanical flecks & optional fallen petals or spring buds
  for (let i = 0; i < 4; i++) {
    const a = seed * 1.1 + i * 1.55;
    const fx = cx + Math.cos(a) * rx * (0.28 + (i % 2) * 0.26);
    const fy = cy - ry * 0.1 + Math.sin(a) * ry * 0.34;
    g.appendChild(
      el('circle', {
        cx: fx.toFixed(1),
        cy: fy.toFixed(1),
        r: (pal.flowerDot ? 1.55 : 1.1).toFixed(1),
        fill: pal.flowerDot ?? '#e8eed2',
        opacity: pal.flowerDot ? 0.78 : 0.62
      })
    );
  }

  parent.appendChild(g);
  return g;
}

export interface SakuraCanopyOptions {
  depth?: 'far' | 'mid' | 'near';
  strokeOpacity?: number;
  budCount?: number;
  loosePetals?: number;
  palette?: {
    shadow: string;
    mid: string;
    highlight: string;
    blossomLight?: string;
    blossomDeep?: string;
    inner?: string;
    bud?: string;
  };
}

/**
 * Draws an asymmetric 3-tier watercolor sakura foliage cluster (outer soft
 * watercolor wash -> mid cloud -> sunlit crown) with ultra-light outer ink
 * opacity (0.14–0.28), delicate 5-petal blossoms, buds, and drifting petals.
 */
export function appendSakuraCanopyCluster(
  parent: SVGElement,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number,
  inkStroke = '#8a5962',
  blossomCount = 7,
  opts?: SakuraCanopyOptions
): SVGGElement {
  const depth = opts?.depth ?? 'mid';
  const defaultStrokeOp = depth === 'far' ? 0.14 : depth === 'near' ? 0.28 : 0.22;
  const strokeOp = opts?.strokeOpacity ?? defaultStrokeOp;
  const sw = depth === 'far' ? 0.48 : depth === 'near' ? 0.62 : 0.55;
  const budCount = opts?.budCount ?? (depth === 'far' ? 1 : depth === 'near' ? 4 : 3);
  const loosePetals = opts?.loosePetals ?? (depth === 'far' ? 0 : depth === 'near' ? 4 : 2);

  const pal = opts?.palette ?? {
    shadow: '#e4a8bc',
    mid: '#f8cad9',
    highlight: '#ffeff4',
    blossomLight: '#fff6f9',
    blossomDeep: '#ffd5e4',
    inner: '#e58aa6',
    bud: '#ec8eac'
  };

  const g = el('g');

  // Tier 0: Soft unstroked watercolor bleed halo so canopy melts into sky
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx + 2, cy + 3, rx * 1.1, ry * 1.04, 13, seed - 0.8),
      fill: pal.mid,
      opacity: depth === 'far' ? 0.26 : 0.34
    })
  );

  // Tier 1: Under-shadow foliage mass with ultra-soft watercolor ink contour
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx + 3.2, cy + 4.8, rx * 1.03, ry * 0.95, 12, seed),
      fill: pal.shadow,
      stroke: inkStroke,
      'stroke-width': sw,
      'stroke-opacity': strokeOp,
      'stroke-linejoin': 'round'
    })
  );

  // Tier 2: Asymmetric mid-tone blossom cloud
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx - rx * 0.04, cy - 1.2, rx * 0.93, ry * 0.85, 11, seed + 1.4),
      fill: pal.mid,
      stroke: pal.inner ?? '#c88097',
      'stroke-width': (sw * 0.72).toFixed(2),
      'stroke-opacity': (strokeOp * 0.58).toFixed(2),
      'stroke-linejoin': 'round'
    })
  );

  // Tier 3: Sunlit highlight crown biased upper-left
  g.appendChild(
    el('path', {
      d: buildScallopedCanopyPath(cx - rx * 0.18, cy - ry * 0.22, rx * 0.64, ry * 0.54, 9, seed + 2.8),
      fill: pal.highlight,
      opacity: depth === 'far' ? 0.76 : 0.92
    })
  );
  if (depth !== 'far') {
    g.appendChild(
      el('path', {
        d: buildScallopedCanopyPath(cx - rx * 0.28, cy - ry * 0.36, rx * 0.34, ry * 0.25, 7, seed + 4.1),
        fill: '#fffaf5',
        opacity: 0.72
      })
    );
  }

  // Individual 5-petal blossoms clustered organically inside & near canopy edges
  for (let i = 0; i < blossomCount; i++) {
    const angle = (i / Math.max(1, blossomCount)) * Math.PI * 2 + seed * 0.73;
    const dist = 0.22 + 0.52 * ((Math.sin(i * 3.1 + seed) + 1) / 2);
    const bx = cx + Math.cos(angle) * rx * dist;
    const by = cy + Math.sin(angle) * ry * dist;
    const br = (depth === 'near' ? 3.9 : 3.2) + ((i * 7 + Math.round(seed * 10)) % 3) * 0.95;
    appendSakuraBlossom(g, bx, by, br, {
      fill: i % 2 === 0 ? (pal.blossomLight ?? '#fff6f9') : (pal.blossomDeep ?? '#ffd5e4'),
      innerFill: pal.inner ?? '#e58aa6',
      stroke: inkStroke,
      strokeWidth: depth === 'near' ? 0.42 : 0.34,
      strokeOpacity: Math.min(0.42, strokeOp * 1.4),
      stamenGlow: depth === 'near' && i % 3 === 0,
      rotation: (i * 37 + seed * 29) % 72
    });
  }

  // Unopened pink bud clusters along canopy rim
  for (let b = 0; b < budCount; b++) {
    const a = seed * 1.3 + b * 2.15 + 0.4;
    const ux = cx + Math.cos(a) * rx * 0.85;
    const uy = cy + Math.sin(a) * ry * 0.82;
    g.appendChild(
      el('ellipse', {
        cx: ux.toFixed(1),
        cy: uy.toFixed(1),
        rx: 2.15,
        ry: 1.45,
        transform: `rotate(${((a * 57) % 180).toFixed(0)} ${ux.toFixed(1)} ${uy.toFixed(1)})`,
        fill: pal.bud ?? '#ec8eac',
        opacity: 0.86
      })
    );
  }

  // Soft sunlit stamen & white petal flecks
  if (depth !== 'far') {
    for (let k = 0; k < 4; k++) {
      const a = seed + k * 1.9 - 1.1;
      g.appendChild(
        el('circle', {
          cx: (cx + Math.cos(a) * rx * 0.46).toFixed(1),
          cy: (cy - ry * 0.14 + Math.sin(a) * ry * 0.38).toFixed(1),
          r: k % 2 === 0 ? 1.0 : 1.3,
          fill: k % 2 === 0 ? '#f6d272' : '#fff7fa',
          opacity: 0.72
        })
      );
    }
  }

  // Detached drifting petals floating just outside canopy silhouette
  for (let p = 0; p < loosePetals; p++) {
    const a = seed * 0.9 + p * 1.68 + 0.8;
    const dist = 1.08 + 0.24 * ((Math.cos(p * 2.7 + seed) + 1) / 2);
    const px = cx + Math.cos(a) * rx * dist - (p % 2 === 0 ? 4 : -2);
    const py = cy + Math.sin(a) * ry * dist + 4;
    g.appendChild(
      el('ellipse', {
        cx: px.toFixed(1),
        cy: py.toFixed(1),
        rx: (2.6 + (p % 2) * 0.85).toFixed(1),
        ry: (1.2 + (p % 2) * 0.35).toFixed(1),
        transform: `rotate(${(-28 + p * 34).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})`,
        fill: p % 2 === 0 ? '#ffe9f0' : '#f8c0d2',
        opacity: 0.88
      })
    );
  }

  parent.appendChild(g);
  return g;
}

/**
 * Draws a 3/4 tilted or side-profile cupped sakura flower with delicate calyx
 * sepal and curved pedicel stem so branches never look like flat stamped stickers.
 */
export function appendSakuraBlossomAngled(
  parent: SVGElement,
  cx: number,
  cy: number,
  radius: number,
  opts?: {
    variant?: 'angled' | 'profile';
    fill?: string;
    shadeFill?: string;
    innerFill?: string;
    stroke?: string;
    calyxFill?: string;
    rotation?: number;
    opacity?: number;
    pedicelDx?: number;
    pedicelDy?: number;
  }
): SVGGElement {
  const variant = opts?.variant ?? 'angled';
  const fill = opts?.fill ?? '#ffe3ee';
  const shadeFill = opts?.shadeFill ?? '#f3b4ca';
  const innerFill = opts?.innerFill ?? '#df7898';
  const stroke = opts?.stroke ?? '#7d4d54';
  const calyxFill = opts?.calyxFill ?? '#7c534d';
  const rot = opts?.rotation ?? 0;

  const g = el('g', {
    transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`
  });
  if (typeof opts?.opacity === 'number') g.setAttribute('opacity', String(opts.opacity));

  if (opts?.pedicelDx || opts?.pedicelDy) {
    const pdx = opts.pedicelDx ?? 0;
    const pdy = opts.pedicelDy ?? -radius * 1.1;
    g.appendChild(
      el('path', {
        d: `M${pdx.toFixed(1)} ${pdy.toFixed(1)} Q${(pdx * 0.45).toFixed(1)} ${(pdy * 0.72).toFixed(1)} 0 ${(radius * 0.2).toFixed(1)}`,
        fill: 'none',
        stroke: calyxFill,
        'stroke-width': 0.7,
        'stroke-linecap': 'round',
        opacity: 0.78
      })
    );
  }

  if (variant === 'profile') {
    // Cupped side-profile blossom with calyx cradle
    const r = radius;
    g.appendChild(
      el('path', {
        d: `M${(-r * 0.22).toFixed(1)} ${(r * 0.22).toFixed(1)} C${(-r * 0.72).toFixed(1)} ${(r * 0.08).toFixed(1)} ${(-r * 0.85).toFixed(1)} ${(-r * 0.56).toFixed(1)} ${(-r * 0.36).toFixed(1)} ${(-r * 0.92).toFixed(1)} C${(-r * 0.1).toFixed(1)} ${(-r * 0.74).toFixed(1)} ${(r * 0.1).toFixed(1)} ${(-r * 0.1).toFixed(1)} 0 ${(r * 0.2).toFixed(1)} Z`,
        fill: shadeFill,
        stroke,
        'stroke-width': 0.42,
        'stroke-opacity': 0.4
      })
    );
    g.appendChild(
      el('path', {
        d: `M${(r * 0.05).toFixed(1)} ${(r * 0.22).toFixed(1)} C${(r * 0.72).toFixed(1)} ${(r * 0.05).toFixed(1)} ${(r * 0.88).toFixed(1)} ${(-r * 0.6).toFixed(1)} ${(r * 0.32).toFixed(1)} ${(-r * 0.95).toFixed(1)} C${(r * 0.06).toFixed(1)} ${(-r * 0.72).toFixed(1)} ${(-r * 0.04).toFixed(1)} ${(-r * 0.1).toFixed(1)} 0 ${(r * 0.2).toFixed(1)} Z`,
        fill,
        stroke,
        'stroke-width': 0.44,
        'stroke-opacity': 0.42
      })
    );
    // Middle petal edge peeking above cup
    g.appendChild(
      el('path', {
        d: `M${(-r * 0.3).toFixed(1)} ${(-r * 0.25).toFixed(1)} Q0 ${(-r * 1.05).toFixed(1)} ${(r * 0.32).toFixed(1)} ${(-r * 0.25).toFixed(1)} Z`,
        fill,
        stroke,
        'stroke-width': 0.36,
        'stroke-opacity': 0.34
      })
    );
    // Tiny stamen filaments projecting upward
    [-0.18, 0, 0.18].forEach((fx) => {
      g.appendChild(
        el('line', {
          x1: (fx * r * 0.5).toFixed(1),
          y1: 0,
          x2: (fx * r * 1.25).toFixed(1),
          y2: (-r * 0.62).toFixed(1),
          stroke: '#f5ce6b',
          'stroke-width': 0.55,
          opacity: 0.9
        })
      );
      g.appendChild(
        el('circle', {
          cx: (fx * r * 1.25).toFixed(1),
          cy: (-r * 0.62).toFixed(1),
          r: Math.max(0.45, r * 0.09).toFixed(2),
          fill: '#f0b84b'
        })
      );
    });
    // Sepal calyx cradle at base
    g.appendChild(
      el('path', {
        d: `M${(-r * 0.34).toFixed(1)} ${(r * 0.14).toFixed(1)} Q0 ${(r * 0.44).toFixed(1)} ${(r * 0.34).toFixed(1)} ${(r * 0.14).toFixed(1)} L${(r * 0.12).toFixed(1)} ${(r * 0.32).toFixed(1)} L${(-r * 0.12).toFixed(1)} ${(r * 0.32).toFixed(1)} Z`,
        fill: calyxFill,
        opacity: 0.88
      })
    );
  } else {
    // 3/4 foreshortened open blossom
    g.appendChild(
      el('g', { transform: 'scale(1 0.68)' })
    );
    const tilted = g.lastChild as SVGGElement;
    appendSakuraBlossom(tilted, 0, 0, radius, {
      fill,
      innerFill,
      stroke,
      strokeWidth: 0.44,
      strokeOpacity: 0.38,
      stamenGlow: true,
      rotation: 18
    });
  }

  parent.appendChild(g);
  return g;
}

/**
 * Draws a slender tender young sakura spring leaf with center midrib vein.
 */
export function appendSakuraSpringLeaf(
  parent: SVGElement,
  x: number,
  y: number,
  len: number,
  rot: number,
  theme: 'light' | 'dark' = 'light'
): SVGGElement {
  const g = el('g', {
    transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`
  });
  const fill = theme === 'dark' ? '#3d5250' : '#85ab7c';
  const tipFill = theme === 'dark' ? '#634f56' : '#c09c7b';
  const vein = theme === 'dark' ? '#7a9694' : '#d8e8c6';

  g.appendChild(
    el('path', {
      d: `M0 0 C${(len * 0.25).toFixed(1)} ${(-len * 0.30).toFixed(1)} ${(len * 0.72).toFixed(1)} ${(-len * 0.24).toFixed(1)} ${len.toFixed(1)} 0 C${(len * 0.72).toFixed(1)} ${(len * 0.24).toFixed(1)} ${(len * 0.25).toFixed(1)} ${(len * 0.30).toFixed(1)} 0 0 Z`,
      fill,
      stroke: theme === 'dark' ? '#1c262a' : '#53704d',
      'stroke-width': 0.42,
      'stroke-opacity': theme === 'dark' ? 0.55 : 0.36
    })
  );
  // Subtle bronze-pink tip flush characteristic of young sakura shoots
  g.appendChild(
    el('path', {
      d: `M${(len * 0.62).toFixed(1)} ${(-len * 0.14).toFixed(1)} Q${(len * 0.85).toFixed(1)} ${(-len * 0.08).toFixed(1)} ${len.toFixed(1)} 0 Q${(len * 0.85).toFixed(1)} ${(len * 0.08).toFixed(1)} ${(len * 0.62).toFixed(1)} ${(len * 0.14).toFixed(1)} Z`,
      fill: tipFill,
      opacity: 0.44
    })
  );
  g.appendChild(
    el('path', {
      d: `M1 0 Q${(len * 0.5).toFixed(1)} ${(-len * 0.04).toFixed(1)} ${(len * 0.92).toFixed(1)} 0`,
      fill: 'none',
      stroke: vein,
      'stroke-width': 0.45,
      opacity: 0.56
    })
  );

  parent.appendChild(g);
  return g;
}

export interface BotanicalTwigSpec {
  d: string;
  originX: number;
  originY: number;
  phaseClass?: string;
  blossoms: Array<{
    x: number;
    y: number;
    r: number;
    kind: 'full' | 'angled' | 'profile' | 'bud';
    rot?: number;
    pdx?: number;
    pdy?: number;
  }>;
  leaves?: Array<{ x: number; y: number; len: number; rot: number }>;
}

export interface BotanicalSecondarySpec {
  d: string;
  originX: number;
  originY: number;
  highlightD?: string;
  phaseClass?: string;
  twigs: BotanicalTwigSpec[];
  clusterWashes?: Array<{ cx: number; cy: number; rx: number; ry: number; seed: number; blossoms: number }>;
}

export interface BotanicalSakuraBoughSpec {
  theme: 'light' | 'dark';
  primaryD: string;
  primaryHighlightD?: string;
  primaryOriginX: number;
  primaryOriginY: number;
  backWashes?: Array<{ cx: number; cy: number; rx: number; ry: number; seed: number; blossoms: number }>;
  secondaries: BotanicalSecondarySpec[];
  mainBlossoms?: BotanicalTwigSpec['blossoms'];
  mainLeaves?: BotanicalTwigSpec['leaves'];
  loosePetals?: Array<[number, number, number, number, number]>;
}

/**
 * Constructs a multi-tier botanical sakura bough with elastic nested wind-sway
 * hierarchy (primary -> secondary -> terminal twig) mixing full 5-petal flowers,
 * 3/4 angled blossoms, side-profile cups, rose buds on pedicels & young leaves.
 */
export function appendBotanicalSakuraBough(
  parent: SVGElement,
  spec: BotanicalSakuraBoughSpec
): SVGGElement {
  const isDark = spec.theme === 'dark';
  const barkFill = isDark ? '#271e29' : '#5e3d33';
  const barkStroke = isDark ? '#121524' : '#4a2e25';
  const barkHi = isDark ? '#cba486' : '#a87d63';
  const barkHiOp = isDark ? 0.34 : 0.48;
  const inkFlower = isDark ? '#8a5d76' : '#804d56';
  const calyxFill = isDark ? '#583742' : '#7b5049';

  const canopyPal = isDark
    ? {
        shadow: '#3e2c48',
        mid: '#68445f',
        highlight: '#a66d85',
        blossomLight: '#ecc0cd',
        blossomDeep: '#c88fa5',
        inner: '#8f4d68',
        bud: '#b86e86'
      }
    : undefined;

  const pickFlowerColors = (idx: number): { fill: string; shade: string; inner: string; stroke: string } => {
    if (isDark) {
      const warm = idx % 2 === 0;
      return {
        fill: warm ? '#f0c0c4' : '#d8bad0',
        shade: warm ? '#c78c98' : '#a584a4',
        inner: warm ? '#b25e74' : '#82577a',
        stroke: warm ? '#ffd89e' : '#cbd9f5'
      };
    }
    const mode = idx % 3;
    return {
      fill: mode === 0 ? '#fff4f8' : mode === 1 ? '#ffdce8' : '#f9c0d4',
      shade: mode === 0 ? '#f6bfd2' : '#ea9cb8',
      inner: '#dc7496',
      stroke: inkFlower
    };
  };

  const renderBlossomItems = (
    target: SVGElement,
    items: BotanicalTwigSpec['blossoms'] | undefined,
    seedOffset: number
  ) => {
    if (!items) return;
    items.forEach((b, i) => {
      const c = pickFlowerColors(i + seedOffset);
      if (b.kind === 'bud') {
        if (b.pdx || b.pdy) {
          target.appendChild(
            el('path', {
              d: `M${(b.x + (b.pdx ?? 0)).toFixed(1)} ${(b.y + (b.pdy ?? -5)).toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
              fill: 'none',
              stroke: calyxFill,
              'stroke-width': 0.72,
              opacity: 0.76
            })
          );
        }
        target.appendChild(
          el('ellipse', {
            cx: b.x.toFixed(1),
            cy: b.y.toFixed(1),
            rx: (b.r * 0.85).toFixed(1),
            ry: (b.r * 1.15).toFixed(1),
            transform: `rotate(${(b.rot ?? -22).toFixed(0)} ${b.x.toFixed(1)} ${b.y.toFixed(1)})`,
            fill: isDark ? '#c66f86' : '#ed86a8',
            stroke: calyxFill,
            'stroke-width': 0.36,
            'stroke-opacity': 0.45
          })
        );
        target.appendChild(
          el('circle', {
            cx: b.x.toFixed(1),
            cy: (b.y + b.r * 0.65).toFixed(1),
            r: Math.max(0.8, b.r * 0.34).toFixed(1),
            fill: calyxFill
          })
        );
      } else if (b.kind === 'angled' || b.kind === 'profile') {
        appendSakuraBlossomAngled(target, b.x, b.y, b.r, {
          variant: b.kind,
          fill: c.fill,
          shadeFill: c.shade,
          innerFill: c.inner,
          stroke: c.stroke,
          calyxFill,
          rotation: b.rot ?? 0,
          pedicelDx: b.pdx,
          pedicelDy: b.pdy,
          opacity: isDark ? 0.92 : 0.98
        });
      } else {
        appendSakuraBlossom(target, b.x, b.y, b.r, {
          fill: c.fill,
          innerFill: c.inner,
          stroke: c.stroke,
          strokeWidth: isDark ? 0.4 : 0.44,
          strokeOpacity: isDark ? 0.42 : 0.38,
          stamenGlow: i % 3 === 0,
          rotation: b.rot ?? ((i * 33) % 72),
          opacity: isDark ? 0.92 : 0.98
        });
      }
    });
  };

  const primary = el('g', {
    class: 'kyoto-bough-primary',
    style: `transform-origin: ${spec.primaryOriginX}px ${spec.primaryOriginY}px;`
  });

  // Soft behind-branch watercolor canopy washes for lush depth
  if (spec.backWashes) {
    spec.backWashes.forEach((w) => {
      const washWrap = el('g', { opacity: isDark ? 0.48 : 0.72 });
      appendSakuraCanopyCluster(washWrap, w.cx, w.cy, w.rx, w.ry, w.seed, inkFlower, w.blossoms, {
        depth: 'far',
        budCount: 2,
        loosePetals: 2,
        palette: canopyPal
      });
      primary.appendChild(washWrap);
    });
  }

  // Primary gnarled limb silhouette
  appendTaperedBranch(primary, spec.primaryD, barkFill, {
    stroke: barkStroke,
    strokeWidth: isDark ? 0.62 : 0.68,
    strokeOpacity: isDark ? 0.72 : 0.64,
    highlightD: spec.primaryHighlightD,
    highlightStroke: barkHi,
    highlightWidth: isDark ? 0.95 : 1.15,
    highlightOpacity: barkHiOp
  });

  // Nested secondary limbs + terminal twigs with independent elastic sway
  spec.secondaries.forEach((sec, sIdx) => {
    const secG = el('g', {
      class: sec.phaseClass ? `kyoto-bough-secondary ${sec.phaseClass}` : 'kyoto-bough-secondary',
      style: `transform-origin: ${sec.originX}px ${sec.originY}px;`
    });

    if (sec.clusterWashes) {
      sec.clusterWashes.forEach((cw) => {
        const wG = el('g', { opacity: isDark ? 0.50 : 0.78 });
        appendSakuraCanopyCluster(wG, cw.cx, cw.cy, cw.rx, cw.ry, cw.seed, inkFlower, cw.blossoms, {
          depth: 'mid',
          budCount: 2,
          loosePetals: 2,
          palette: canopyPal
        });
        secG.appendChild(wG);
      });
    }

    appendTaperedBranch(secG, sec.d, barkFill, {
      stroke: barkStroke,
      strokeWidth: 0.5,
      strokeOpacity: isDark ? 0.66 : 0.56,
      highlightD: sec.highlightD,
      highlightStroke: barkHi,
      highlightWidth: 0.75,
      highlightOpacity: barkHiOp * 0.85
    });

    sec.twigs.forEach((tw, tIdx) => {
      const twG = el('g', {
        class: tw.phaseClass ? `kyoto-bough-twig ${tw.phaseClass}` : 'kyoto-bough-twig',
        style: `transform-origin: ${tw.originX}px ${tw.originY}px;`
      });
      appendTaperedBranch(twG, tw.d, barkFill, {
        stroke: barkStroke,
        strokeWidth: 0.36,
        strokeOpacity: 0.48
      });
      if (tw.leaves) {
        tw.leaves.forEach((lf) => appendSakuraSpringLeaf(twG, lf.x, lf.y, lf.len, lf.rot, spec.theme));
      }
      renderBlossomItems(twG, tw.blossoms, sIdx * 5 + tIdx * 3);
      secG.appendChild(twG);
    });

    primary.appendChild(secG);
  });

  if (spec.mainLeaves) {
    spec.mainLeaves.forEach((lf) => appendSakuraSpringLeaf(primary, lf.x, lf.y, lf.len, lf.rot, spec.theme));
  }
  renderBlossomItems(primary, spec.mainBlossoms, 11);

  if (spec.loosePetals) {
    spec.loosePetals.forEach(([px, py, rx, ry, rot], i) => {
      primary.appendChild(
        el('ellipse', {
          cx: px,
          cy: py,
          rx,
          ry,
          transform: `rotate(${rot} ${px} ${py})`,
          fill: isDark ? (i % 2 === 0 ? '#dec2d2' : '#f0c0ba') : (i % 2 === 0 ? '#ffe8f0' : '#f8bbd0'),
          opacity: isDark ? 0.72 : 0.88
        })
      );
    });
  }

  parent.appendChild(primary);
  return primary;
}

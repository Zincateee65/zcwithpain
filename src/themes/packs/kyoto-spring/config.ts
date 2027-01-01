/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Shared Configuration, ViewBox Coordinate Mapping & Adaptive Quality Tiers
   - Single source of truth for SVG viewBoxes, stream clip path, lotus/temple
     reflection anchors, and adaptive high/mid/low quality budgets.
   ========================================================================== */

export type KyotoQualityTier = 'high' | 'mid' | 'low';

export interface KyotoViewBoxSpec {
  id: 'desktop' | 'tablet' | 'mobile';
  x: number;
  y: number;
  w: number;
  h: number;
  str: string;
  par: 'xMaxYMid slice' | 'xMidYMid slice';
}

export interface ViewBoxTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
}

export const KYOTO_SCENE_W = 1400;
export const KYOTO_SCENE_H = 420;
export const LAKE_HORIZON_Y = 252;

export const KYOTO_VIEWBOXES: Record<'desktop' | 'tablet' | 'mobile', KyotoViewBoxSpec> = {
  desktop: {
    id: 'desktop',
    x: 0,
    y: 0,
    w: 1400,
    h: 420,
    str: '0 0 1400 420',
    par: 'xMaxYMid slice'
  },
  tablet: {
    id: 'tablet',
    x: 420,
    y: 0,
    w: 980,
    h: 420,
    str: '420 0 980 420',
    par: 'xMaxYMid slice'
  },
  mobile: {
    id: 'mobile',
    x: 620,
    y: 0,
    w: 780,
    h: 420,
    str: '620 0 780 420',
    par: 'xMidYMid slice'
  }
};

export function getKyotoHeroViewBox(viewportWidth?: number): KyotoViewBoxSpec {
  const vw = typeof viewportWidth === 'number'
    ? viewportWidth
    : (typeof window !== 'undefined' ? window.innerWidth : 1440);
  if (vw <= 640) return KYOTO_VIEWBOXES.mobile;
  if (vw <= 1024) return KYOTO_VIEWBOXES.tablet;
  return KYOTO_VIEWBOXES.desktop;
}

/**
 * Exact replica of SVG `preserveAspectRatio` slice scaling so Canvas 2D
 * coordinates in the 1400x420 scene align to sub-pixel accuracy with SVG layers.
 */
export function computeViewBoxTransform(
  vb: KyotoViewBoxSpec,
  canvasCssW: number,
  canvasCssH: number
): ViewBoxTransform {
  const scaleX = canvasCssW / vb.w;
  const scaleY = canvasCssH / vb.h;
  const scale = Math.max(scaleX, scaleY);
  const renderedW = vb.w * scale;
  const renderedH = vb.h * scale;
  const alignX = vb.par.startsWith('xMax') ? 1 : 0.5;
  const offsetX = (canvasCssW - renderedW) * alignX - vb.x * scale;
  const offsetY = (canvasCssH - renderedH) * 0.5 - vb.y * scale;
  return { scale, offsetX, offsetY };
}

export interface KyotoTierConfig {
  dprCap: number;
  dark: {
    maxLanterns: number;
    maxFireworkParticles: number;
    maxRipples: number;
    maxFireflies: number;
    bgLanterns: number;
    bgParticles: number;
    maxShimmerGlints: number;
  };
  light: {
    heroPetals: number;
    butterflies: number;
    dragonflies: number;
    birds: number;
    koi: number;
    ripples: number;
    pollen: number;
    bgParticles: number;
    floatingPetals: number;
  };
}

export const KYOTO_TIER_ORDER: KyotoQualityTier[] = ['high', 'mid', 'low'];

export const KYOTO_TIERS: Record<KyotoQualityTier, KyotoTierConfig> = {
  high: {
    dprCap: 1.5,
    dark: {
      maxLanterns: 15,
      maxFireworkParticles: 76,
      maxRipples: 14,
      maxFireflies: 18,
      bgLanterns: 30,
      bgParticles: 28,
      maxShimmerGlints: 24
    },
    light: {
      heroPetals: 66,
      butterflies: 4,
      dragonflies: 3,
      birds: 3,
      koi: 4,
      ripples: 14,
      pollen: 22,
      bgParticles: 74,
      floatingPetals: 16
    }
  },
  mid: {
    dprCap: 1.25,
    dark: {
      maxLanterns: 11,
      maxFireworkParticles: 56,
      maxRipples: 10,
      maxFireflies: 12,
      bgLanterns: 20,
      bgParticles: 20,
      maxShimmerGlints: 16
    },
    light: {
      heroPetals: 46,
      butterflies: 3,
      dragonflies: 2,
      birds: 2,
      koi: 3,
      ripples: 10,
      pollen: 14,
      bgParticles: 50,
      floatingPetals: 10
    }
  },
  low: {
    dprCap: 1.0,
    dark: {
      maxLanterns: 7,
      maxFireworkParticles: 36,
      maxRipples: 6,
      maxFireflies: 8,
      bgLanterns: 12,
      bgParticles: 12,
      maxShimmerGlints: 10
    },
    light: {
      heroPetals: 28,
      butterflies: 2,
      dragonflies: 1,
      birds: 1,
      koi: 2,
      ripples: 6,
      pollen: 8,
      bgParticles: 34,
      floatingPetals: 7
    }
  }
};

export function detectInitialKyotoTier(): KyotoQualityTier {
  if (typeof window === 'undefined') return 'high';
  const w = window.innerWidth || 1280;
  const nav = window.navigator as Navigator & { deviceMemory?: number };
  const mem = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 8;
  if (w <= 640 || mem <= 2 || cores <= 2) return 'low';
  if (w <= 1024 || mem <= 4 || cores <= 4) return 'mid';
  return 'high';
}

/* --------------------------------------------------------------------------
   SHARED SCENE ANCHORS (EXACT MATCH WITH HERO SVGS)
   -------------------------------------------------------------------------- */

/** Dark Hero: 5 floating lotus lanterns [cx, cy, scale] */
export const DARK_LOTUS_ANCHORS: ReadonlyArray<[number, number, number]> = [
  [520, 286, 0.42],
  [558, 298, 0.48],
  [428, 326, 0.62],
  [628, 344, 0.94],
  [694, 376, 1.15]
];

/** Dark Hero: temple Chochin lantern & Shoji window reflection columns */
export interface TempleReflectionAnchor {
  x: number;
  baseW: number;
  tiers: number;
  color: string;
  phase: number;
  strength: number;
}

export const DARK_TEMPLE_REFLECTION_ANCHORS: ReadonlyArray<TempleReflectionAnchor> = [
  { x: 688, baseW: 42, tiers: 5, color: '#e8984c', phase: 0.4, strength: 0.52 },
  { x: 762, baseW: 52, tiers: 5, color: '#f0b862', phase: 1.7, strength: 0.56 },
  { x: 855, baseW: 84, tiers: 8, color: '#f6cb72', phase: 0.9, strength: 0.72 },
  { x: 922, baseW: 68, tiers: 7, color: '#f0b058', phase: 2.3, strength: 0.68 },
  { x: 988, baseW: 78, tiers: 8, color: '#f5c76e', phase: 3.6, strength: 0.72 },
  { x: 1054, baseW: 50, tiers: 5, color: '#ea9e4e', phase: 4.5, strength: 0.58 },
  { x: 1112, baseW: 42, tiers: 5, color: '#e89c4c', phase: 5.1, strength: 0.48 },
  { x: 1168, baseW: 44, tiers: 5, color: '#e69549', phase: 2.9, strength: 0.48 },
  { x: 1226, baseW: 40, tiers: 5, color: '#e38c46', phase: 1.2, strength: 0.44 },
  { x: 1276, baseW: 34, tiers: 4, color: '#df8542', phase: 4.0, strength: 0.40 }
];

/** Dark Hero: distant far-left village shore lantern specks for balanced coverage */
export const DARK_DISTANT_SHORE_LIGHTS: ReadonlyArray<[number, number, number]> = [
  [216, 250, 0.72],
  [242, 249, 0.55],
  [298, 251, 0.64],
  [352, 250, 0.80],
  [394, 248, 0.58],
  [448, 250, 0.68]
];

/** Light Hero: continuous S-curving garden stream path (shared by SVG & Canvas Path2D) */
export const LIGHT_STREAM_PATH_D =
  'M678 420 ' +
  'C690 388 706 356 728 332 ' +
  'C756 302 798 286 854 274 ' +
  'C920 260 980 256 1044 264 ' +
  'C1074 268 1096 278 1106 292 ' +
  'C1098 310 1074 328 1034 344 ' +
  'C982 366 936 384 878 420 Z';

/** Light Hero: bridge mirrored reflection region inside stream */
export const LIGHT_BRIDGE_REFLECTION_BOUNDS = {
  cx: 922,
  topY: 298,
  botY: 368,
  halfW: 148
};

/** Light Hero: sakura canopy & air-entry spawn zones [xMin, xMax, yMin, yMax] */
export const LIGHT_PETAL_SPAWN_ZONES: ReadonlyArray<[number, number, number, number]> = [
  [720, 1280, 18, 130],   // upper overhanging sakura bough
  [650, 815, 145, 225],   // iconic midground left sakura tree
  [1215, 1365, 155, 225], // right pagoda sakura tree
  [560, 720, 310, 360],   // lower-left foreground branch
  [120, 680, -14, 34]     // upper-left gentle air-entry drift zone
];

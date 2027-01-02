/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Creative Motion Engine
   1. Full-Screen Route Transition:
      - Light Mode: TWIN SLIDING JAPANESE SHŌJI PAPER DOORS
        Continuous Sumi-e Mt. Fuji & sakura mural spanning both halves,
        Hinoki frames, Kumiko lattice, koshi-ita kickboard, Hikite pulls,
        golden seam glow, releasing 2-depth 3D-fluttering sakura petals
      - Dark Mode:  Delegated to `LanternGuide` (Chōchin Kyoto Night Pass)
   2. In-Place Light <-> Dark Theme Morph Transition:
      - Strictly separate from Route Transition (never fires full-screen canvas)
      - 350ms Hero SVG crossfade + dawn/dusk morph veil sweep
      - Single-flight cancel-and-retarget spam-click safety
   ========================================================================== */
import type { RouteTransitionOptions } from '../../types';
import { kyotoSprites } from './sprites';
import { LanternGuide } from './lantern-guide';

export type KyotoRouteState =
  | 'IDLE'
  | 'APPROACHING'
  | 'COVERING'
  | 'ROUTE_COMMIT'
  | 'RELEASING';

const ROUTE_CANVAS_ID = 'kyotoRouteCanvas';
const MORPH_VEIL_ID = 'kyotoThemeMorphVeil';
const MORPH_MS = 350;
const PULSE_MS = 320;

const COV_W = 32;
const COV_H = 18;
const COV_TOTAL = COV_W * COV_H;
const COVERAGE_THRESHOLD = 98.0;
const TWO_PI = Math.PI * 2;

const MAX_PETALS = 60;
const MAX_SPARKLES = 28;

interface PetalItem {
  xFrac: number;
  yFrac: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  tiltPhase: number;
  tiltSpeed: number;
  alpha: number;
  spriteIdx: number;
  depth: 0 | 1;
}

interface SparkleItem {
  xFrac: number;
  yFrac: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  alpha: number;
  tintIdx: number;
}

export interface KyotoRouteTransitionParams {
  opts: RouteTransitionOptions;
  isDark: boolean;
  mode: 'full' | 'static';
  quiet: boolean;
  reducedMotion: boolean;
  onStart?: () => void;
  onEnd?: () => void;
}

export interface KyotoThemeMorphParams {
  applyFn: () => void;
  toDark: boolean;
  animate: boolean;
  mode: 'full' | 'static';
  quiet: boolean;
  reducedMotion: boolean;
  syncHeroActiveScene: (isDark: boolean) => void;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeOffscreen(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export class KyotoTransitionController {
  private lantern = new LanternGuide();
  private routeCanvas: HTMLCanvasElement | null = null;
  private routeCtx: CanvasRenderingContext2D | null = null;
  private covCanvas: HTMLCanvasElement | null = null;
  private covCtx: CanvasRenderingContext2D | null = null;

  private viewW = 0;
  private viewH = 0;

  private state: KyotoRouteState = 'IDLE';
  private rafId = 0;
  private safetyTimer: number | null = null;
  private lastTs = 0;
  private elapsedMs = 0;
  private totalDurMs = 1020;
  private commitMinMs = 428;
  private commitMaxMs = 551;
  private postCommitFrames = 0;
  private committed = false;
  private runSeed = 2027;
  private lastCoveragePct = 0;
  private pendingCommit: (() => void) | null = null;
  private onEndCb: (() => void) | null = null;

  // Theme morph state (strictly separate from route transition)
  private morphBusy = false;
  private morphVeil: HTMLDivElement | null = null;
  private morphTimer: number | null = null;
  private pulseTimer: number | null = null;
  private syncHeroRef: ((isDark: boolean) => void) | null = null;

  // Sprite caches (Light Mode only; Dark Mode sprites are owned by LanternGuide)
  private warmupScheduled = false;
  private lightSpritesBuilt = false;

  // Light Mode: Twin Sliding Japanese Shōji Doors + Sakura Petals
  private spShojiLeft: HTMLCanvasElement | null = null;
  private spShojiRight: HTMLCanvasElement | null = null;
  private spSakuraPetals: HTMLCanvasElement[] = [];
  private spGoldDust: HTMLCanvasElement | null = null;

  // Pre-allocated object pools (zero hot-loop allocations)
  private readonly petals: PetalItem[] = [];
  private readonly sparkles: SparkleItem[] = [];

  private activePetalCount = 0;
  private activeSparkleCount = 0;

  constructor() {
    for (let i = 0; i < MAX_PETALS; i++) {
      this.petals.push({
        xFrac: 0, yFrac: 0, vx: 0, vy: 0, size: 18, rot: 0, vRot: 1,
        tiltPhase: 0, tiltSpeed: 2, alpha: 0.85, spriteIdx: 0, depth: 0
      });
    }
    for (let i = 0; i < MAX_SPARKLES; i++) {
      this.sparkles.push({ xFrac: 0, yFrac: 0, vx: 0, vy: 0, size: 10, phase: 0, alpha: 0.6, tintIdx: 0 });
    }
  }

  getRouteState(): KyotoRouteState {
    return this.state;
  }

  isRouteBusy(): boolean {
    return this.state !== 'IDLE' || this.lantern.busy;
  }

  resize(): void {
    if (this.isRouteBusy()) {
      this.resizeRouteCanvas();
    }
  }

  isThemeBusy(): boolean {
    return this.morphBusy;
  }

  scheduleSpriteWarmup(isDark: boolean): void {
    if (this.warmupScheduled || typeof window === 'undefined') return;
    this.warmupScheduled = true;

    const run = () => {
      try {
        if (!isDark) {
          this.ensureLightSprites();
        }
      } catch {
        /* ignore warmup failures */
      }
    };

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(run, { timeout: 1400 });
    } else {
      window.setTimeout(run, 420);
    }
  }

  /* ------------------------------------------------------------------------
     1. LIGHT MODE OFF-SCREEN SPRITES — TWIN SLIDING SHŌJI PAPER DOORS
     ------------------------------------------------------------------------ */
  private buildShojiDoorPair(): [HTMLCanvasElement, HTMLCanvasElement] {
    const halfW = 640;
    const fullW = halfW * 2;
    const h = 720;

    const mural = makeOffscreen(fullW, h);
    const mc = mural.getContext('2d');
    if (mc) {
      const bg = mc.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#fcf3e6');
      bg.addColorStop(0.45, '#fbf0e2');
      bg.addColorStop(0.76, '#f6e7dc');
      bg.addColorStop(1.0, '#efe1ce');
      mc.fillStyle = bg;
      mc.fillRect(0, 0, fullW, h);

      const bloom = mc.createRadialGradient(halfW, h * 0.34, 24, halfW, h * 0.34, 420);
      bloom.addColorStop(0.0, 'rgba(255, 248, 224, 0.85)');
      bloom.addColorStop(0.55, 'rgba(255, 224, 198, 0.32)');
      bloom.addColorStop(1.0, 'rgba(255, 224, 198, 0)');
      mc.fillStyle = bloom;
      mc.fillRect(0, 0, fullW, h);

      const rng = makeRng(4419);
      mc.strokeStyle = 'rgba(182, 146, 114, 0.16)';
      mc.lineWidth = 1.0;
      for (let i = 0; i < 180; i++) {
        const fx = rng() * fullW;
        const fy = rng() * h;
        const len = 10 + rng() * 24;
        const a = (rng() - 0.5) * 1.3;
        mc.beginPath();
        mc.moveTo(fx, fy);
        mc.lineTo(fx + Math.cos(a) * len, fy + Math.sin(a) * len);
        mc.stroke();
      }

      const fujiGrad = mc.createLinearGradient(0, h * 0.36, 0, h * 0.72);
      fujiGrad.addColorStop(0.0, 'rgba(120, 144, 160, 0.36)');
      fujiGrad.addColorStop(0.6, 'rgba(154, 178, 186, 0.18)');
      fujiGrad.addColorStop(1.0, 'rgba(246, 232, 218, 0)');
      mc.fillStyle = fujiGrad;
      mc.beginPath();
      mc.moveTo(halfW - 310, h * 0.72);
      mc.quadraticCurveTo(halfW - 140, h * 0.58, halfW - 36, h * 0.38);
      mc.lineTo(halfW + 36, h * 0.38);
      mc.quadraticCurveTo(halfW + 140, h * 0.58, halfW + 310, h * 0.72);
      mc.closePath();
      mc.fill();

      mc.fillStyle = 'rgba(255, 253, 248, 0.68)';
      mc.beginPath();
      mc.moveTo(halfW - 36, h * 0.38);
      mc.lineTo(halfW + 36, h * 0.38);
      mc.lineTo(halfW + 84, h * 0.49);
      mc.lineTo(halfW + 42, h * 0.47);
      mc.lineTo(halfW + 18, h * 0.51);
      mc.lineTo(halfW, h * 0.46);
      mc.lineTo(halfW - 22, h * 0.51);
      mc.lineTo(halfW - 46, h * 0.47);
      mc.lineTo(halfW - 84, h * 0.49);
      mc.closePath();
      mc.fill();

      mc.save();
      mc.strokeStyle = 'rgba(72, 48, 40, 0.42)';
      mc.lineCap = 'round';
      mc.lineJoin = 'round';
      mc.lineWidth = 14;
      mc.beginPath();
      mc.moveTo(fullW + 18, h * 0.16);
      mc.bezierCurveTo(fullW * 0.76, h * 0.24, fullW * 0.56, h * 0.14, fullW * 0.34, h * 0.27);
      mc.stroke();

      mc.lineWidth = 6.5;
      mc.beginPath();
      mc.moveTo(fullW * 0.66, h * 0.19);
      mc.quadraticCurveTo(fullW * 0.58, h * 0.29, fullW * 0.48, h * 0.34);
      mc.moveTo(fullW * 0.46, h * 0.21);
      mc.quadraticCurveTo(fullW * 0.36, h * 0.15, fullW * 0.24, h * 0.19);
      mc.moveTo(fullW * 0.78, h * 0.21);
      mc.quadraticCurveTo(fullW * 0.72, h * 0.33, fullW * 0.64, h * 0.38);
      mc.stroke();

      const clusterCenters: Array<[number, number, number]> = [
        [fullW * 0.88, h * 0.19, 68],
        [fullW * 0.74, h * 0.23, 58],
        [fullW * 0.63, h * 0.20, 62],
        [fullW * 0.53, h * 0.22, 54],
        [fullW * 0.44, h * 0.24, 58],
        [fullW * 0.34, h * 0.26, 48],
        [fullW * 0.26, h * 0.20, 38],
        [fullW * 0.66, h * 0.35, 42],
        [fullW * 0.49, h * 0.33, 36]
      ];
      for (const [cx, cy, r] of clusterCenters) {
        const pg = mc.createRadialGradient(cx, cy, 4, cx, cy, r);
        pg.addColorStop(0.0, 'rgba(255, 224, 236, 0.52)');
        pg.addColorStop(0.55, 'rgba(242, 178, 198, 0.34)');
        pg.addColorStop(1.0, 'rgba(242, 178, 198, 0)');
        mc.fillStyle = pg;
        mc.beginPath();
        mc.arc(cx, cy, r, 0, TWO_PI);
        mc.fill();
      }
      mc.restore();
    }

    const buildLeaf = (side: 'left' | 'right'): HTMLCanvasElement => {
      const c = makeOffscreen(halfW, h);
      const cx = c.getContext('2d');
      if (!cx) return c;

      const srcX = side === 'left' ? 0 : halfW;
      cx.drawImage(mural, srcX, 0, halfW, h, 0, 0, halfW, h);

      const frameOuter = 18;
      const kickH = 112;
      const paperTop = frameOuter;
      const paperBot = h - kickH;

      cx.strokeStyle = 'rgba(138, 96, 62, 0.55)';
      cx.lineWidth = 4.2;
      for (let i = 1; i <= 3; i++) {
        const lx = Math.round((halfW / 4) * i);
        cx.beginPath();
        cx.moveTo(lx, paperTop);
        cx.lineTo(lx, paperBot);
        cx.stroke();
      }
      for (let r = 1; r <= 4; r++) {
        const ly = Math.round(paperTop + ((paperBot - paperTop) / 5) * r);
        cx.beginPath();
        cx.moveTo(frameOuter, ly);
        cx.lineTo(halfW - frameOuter, ly);
        cx.stroke();
      }

      cx.strokeStyle = 'rgba(255, 240, 214, 0.34)';
      cx.lineWidth = 1.2;
      for (let i = 1; i <= 3; i++) {
        const lx = Math.round((halfW / 4) * i) + 2;
        cx.beginPath();
        cx.moveTo(lx, paperTop);
        cx.lineTo(lx, paperBot);
        cx.stroke();
      }

      const kb = cx.createLinearGradient(0, paperBot, 0, h);
      kb.addColorStop(0.0, '#a6764c');
      kb.addColorStop(0.12, '#91633d');
      kb.addColorStop(0.88, '#7a5131');
      kb.addColorStop(1.0, '#5e3b22');
      cx.fillStyle = kb;
      cx.fillRect(0, paperBot, halfW, kickH);

      cx.strokeStyle = 'rgba(66, 38, 22, 0.32)';
      cx.lineWidth = 1.5;
      for (let y = paperBot + 18; y < h - 12; y += 22) {
        cx.beginPath();
        cx.moveTo(frameOuter, y);
        cx.lineTo(halfW - frameOuter, y);
        cx.stroke();
      }

      cx.fillStyle = '#8b5e3c';
      cx.fillRect(0, 0, halfW, frameOuter);
      cx.fillRect(0, h - frameOuter, halfW, frameOuter);
      cx.fillRect(0, 0, frameOuter, h);
      cx.fillRect(halfW - frameOuter, 0, frameOuter, h);

      const seamX = side === 'left' ? halfW - 1 : 0;
      cx.fillStyle = 'rgba(240, 200, 130, 0.42)';
      cx.fillRect(seamX, 0, side === 'left' ? -2.5 : 2.5, h);

      const pullX = side === 'left' ? halfW - 58 : 58;
      const pullY = h * 0.54;
      const pg = cx.createRadialGradient(pullX - 3, pullY - 3, 2, pullX, pullY, 20);
      pg.addColorStop(0.0, '#5c412c');
      pg.addColorStop(0.72, '#34241a');
      pg.addColorStop(1.0, '#211610');
      cx.fillStyle = pg;
      cx.beginPath();
      cx.arc(pullX, pullY, 17, 0, TWO_PI);
      cx.fill();
      cx.strokeStyle = '#d4a652';
      cx.lineWidth = 2.6;
      cx.stroke();
      cx.strokeStyle = 'rgba(255, 240, 198, 0.5)';
      cx.lineWidth = 1.0;
      cx.beginPath();
      cx.arc(pullX, pullY, 13, 0, TWO_PI);
      cx.stroke();

      return c;
    };

    return [buildLeaf('left'), buildLeaf('right')];
  }

  private buildSakuraPetalSprite(kind: number): HTMLCanvasElement {
    const c = makeOffscreen(64, 64);
    const cx = c.getContext('2d');
    if (!cx) return c;

    const palettes: Array<[string, string, string]> = [
      ['#fff5f8', '#ffd7e5', '#e88aa8'],
      ['#ffeaf1', '#f7b9ce', '#d86d8e'],
      ['#ffdbe8', '#ee9eb8', '#c65a7b'],
      ['#fff8ef', '#f9d4be', '#df9f6c']
    ];
    const [tipCol, midCol, baseCol] = palettes[kind % palettes.length];

    cx.save();
    cx.translate(32, 34);

    const sh = cx.createRadialGradient(2, 4, 2, 2, 4, 24);
    sh.addColorStop(0, 'rgba(126, 62, 82, 0.16)');
    sh.addColorStop(1, 'rgba(126, 62, 82, 0)');
    cx.fillStyle = sh;
    cx.beginPath();
    cx.ellipse(2, 4, 20, 16, 0, 0, TWO_PI);
    cx.fill();

    cx.beginPath();
    cx.moveTo(0, 18);
    cx.bezierCurveTo(-18, 8, -22, -14, -6, -24);
    cx.quadraticCurveTo(0, -17, 6, -24);
    cx.bezierCurveTo(22, -14, 18, 8, 0, 18);
    cx.closePath();

    const pg = cx.createLinearGradient(0, -24, 0, 18);
    pg.addColorStop(0.0, tipCol);
    pg.addColorStop(0.55, midCol);
    pg.addColorStop(1.0, baseCol);
    cx.fillStyle = pg;
    cx.fill();

    cx.strokeStyle = 'rgba(148, 76, 98, 0.34)';
    cx.lineWidth = 1.0;
    cx.stroke();
    cx.restore();
    return c;
  }

  private buildSparkleSprite(coreRgb: string, haloRgb: string): HTMLCanvasElement {
    const c = makeOffscreen(32, 32);
    const cx = c.getContext('2d');
    if (!cx) return c;
    cx.save();
    cx.translate(16, 16);
    const g = cx.createRadialGradient(0, 0, 0, 0, 0, 14);
    g.addColorStop(0, `rgba(${coreRgb}, 0.96)`);
    g.addColorStop(0.38, `rgba(${haloRgb}, 0.52)`);
    g.addColorStop(1, `rgba(${haloRgb}, 0)`);
    cx.fillStyle = g;
    cx.fillRect(-16, -16, 32, 32);
    cx.fillStyle = `rgba(${coreRgb}, 0.96)`;
    cx.beginPath();
    cx.moveTo(0, -9);
    cx.quadraticCurveTo(1.6, -1.6, 9, 0);
    cx.quadraticCurveTo(1.6, 1.6, 0, 9);
    cx.quadraticCurveTo(-1.6, 1.6, -9, 0);
    cx.quadraticCurveTo(-1.6, -1.6, 0, -9);
    cx.closePath();
    cx.fill();
    cx.restore();
    return c;
  }

  private ensureLightSprites(): void {
    if (this.lightSpritesBuilt && this.spShojiLeft && this.spShojiRight) return;
    const [leftDoor, rightDoor] = this.buildShojiDoorPair();
    this.spShojiLeft = leftDoor;
    this.spShojiRight = rightDoor;
    this.spSakuraPetals = [0, 1, 2, 3].map((k) => this.buildSakuraPetalSprite(k));
    this.spGoldDust = this.buildSparkleSprite('255, 250, 224', '238, 194, 104');
    this.lightSpritesBuilt = true;
  }

  /* ------------------------------------------------------------------------
     2. LIGHT MODE CANVAS SETUP, POOLS & 32x18 COVERAGE GATE
     ------------------------------------------------------------------------ */
  private ensureRouteCanvas(): boolean {
    if (!document.body) return false;
    if (!this.routeCanvas || !this.routeCanvas.parentNode) {
      const existing = document.getElementById(ROUTE_CANVAS_ID) as HTMLCanvasElement | null;
      if (existing) {
        this.routeCanvas = existing;
      } else {
        const c = document.createElement('canvas');
        c.id = ROUTE_CANVAS_ID;
        c.className = 'kyoto-route-canvas';
        c.setAttribute('aria-hidden', 'true');
        document.body.appendChild(c);
        this.routeCanvas = c;
      }
      this.routeCtx = this.routeCanvas.getContext('2d');
    }
    if (!this.covCanvas) {
      this.covCanvas = makeOffscreen(COV_W, COV_H);
      this.covCtx = this.covCanvas.getContext('2d', { willReadFrequently: true });
    }
    return Boolean(this.routeCanvas && this.routeCtx);
  }

  private resizeRouteCanvas(): void {
    if (!this.routeCanvas || !this.routeCtx) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const dpr = Math.min(window.devicePixelRatio || 1, vw <= 640 ? 1.25 : 1.5);
    this.viewW = vw;
    this.viewH = vh;
    this.routeCanvas.width = Math.round(vw * dpr);
    this.routeCanvas.height = Math.round(vh * dpr);
    this.routeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private resetLightPools(rng: () => number): void {
    const isMobile = this.viewW <= 640;

    this.activePetalCount = isMobile ? 34 : 60;
    for (let i = 0; i < this.activePetalCount; i++) {
      const pt = this.petals[i];
      const depth: 0 | 1 = i < Math.floor(this.activePetalCount * 0.52) ? 0 : 1;
      pt.xFrac = 0.34 + rng() * 0.32;
      pt.yFrac = 0.06 + rng() * 0.88;
      const spread = rng() < 0.5 ? -1 : 1;
      pt.vx = spread * (0.28 + rng() * 0.68) * (depth === 1 ? 1.18 : 0.80);
      pt.vy = 0.10 + rng() * 0.28;
      pt.size = depth === 1 ? 24 + rng() * 18 : 13 + rng() * 11;
      pt.rot = rng() * TWO_PI;
      pt.vRot = (rng() - 0.5) * 5.6;
      pt.tiltPhase = rng() * TWO_PI;
      pt.tiltSpeed = 3.2 + rng() * 3.8;
      pt.alpha = depth === 1 ? 0.94 : 0.70;
      pt.spriteIdx = i % 6;
      pt.depth = depth;
    }

    this.activeSparkleCount = isMobile ? 16 : 26;
    for (let i = 0; i < this.activeSparkleCount; i++) {
      const sp = this.sparkles[i];
      sp.xFrac = 0.1 + rng() * 0.8;
      sp.yFrac = 0.1 + rng() * 0.8;
      sp.vx = (rng() - 0.5) * 0.18;
      sp.vy = (rng() - 0.5) * 0.12;
      sp.size = 10 + rng() * 13;
      sp.phase = rng() * TWO_PI;
      sp.alpha = 0.48 + rng() * 0.44;
      sp.tintIdx = 0;
    }
  }

  private measureMaskCoverage(): number {
    if (!this.covCtx) return 0;
    const data = this.covCtx.getImageData(0, 0, COV_W, COV_H).data;
    let opaque = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] >= 232) opaque++;
    }
    return (opaque / COV_TOTAL) * 100;
  }

  /* ------------------------------------------------------------------------
     3. LIGHT MODE RENDERER — TWIN SLIDING JAPANESE SHŌJI PAPER DOORS
     ------------------------------------------------------------------------ */
  private renderLightShojiFrame(ctx: CanvasRenderingContext2D, p: number, tSec: number, checkCov: boolean): void {
    const w = this.viewW;
    const h = this.viewH;
    const halfW = Math.ceil(w * 0.5) + 2;

    let openFrac: number;
    if (p < 0.38) {
      openFrac = 1 - easeOutCubic(p / 0.38);
    } else if (p < 0.52) {
      openFrac = 0;
    } else {
      openFrac = easeInOutCubic((p - 0.52) / 0.48);
    }

    const slideDist = openFrac * (halfW + 18);
    const leftX = -slideDist;
    const rightX = w * 0.5 + slideDist;

    if (checkCov && this.covCtx) {
      this.covCtx.clearRect(0, 0, COV_W, COV_H);
      this.covCtx.save();
      this.covCtx.scale(COV_W / w, COV_H / h);
      this.covCtx.fillStyle = '#000000';
      this.covCtx.fillRect(leftX, 0, halfW, h);
      this.covCtx.fillRect(rightX, 0, halfW, h);
      this.covCtx.restore();
      this.lastCoveragePct = this.measureMaskCoverage();
    }

    const backdropAlpha = Math.sin(clamp01(p) * Math.PI) * 0.34;
    if (backdropAlpha > 0.01) {
      ctx.fillStyle = `rgba(42, 28, 18, ${backdropAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    if (this.spShojiLeft && this.spShojiRight) {
      if (openFrac > 0.005) {
        const edgeGradL = ctx.createLinearGradient(leftX + halfW, 0, leftX + halfW + 28, 0);
        edgeGradL.addColorStop(0, 'rgba(34, 22, 14, 0.34)');
        edgeGradL.addColorStop(1, 'rgba(34, 22, 14, 0)');
        ctx.fillStyle = edgeGradL;
        ctx.fillRect(leftX + halfW, 0, 28, h);

        const edgeGradR = ctx.createLinearGradient(rightX - 28, 0, rightX, 0);
        edgeGradR.addColorStop(0, 'rgba(34, 22, 14, 0)');
        edgeGradR.addColorStop(1, 'rgba(34, 22, 14, 0.34)');
        ctx.fillStyle = edgeGradR;
        ctx.fillRect(rightX - 28, 0, 28, h);
      }

      ctx.drawImage(this.spShojiLeft, leftX, 0, halfW, h);
      ctx.drawImage(this.spShojiRight, rightX - 1, 0, halfW + 1, h);
    } else {
      ctx.fillStyle = '#faf0e2';
      ctx.fillRect(leftX, 0, halfW, h);
      ctx.fillRect(rightX, 0, halfW, h);
    }

    if (p >= 0.34 && p <= 0.56) {
      const seamEnv = Math.sin(((p - 0.34) / 0.22) * Math.PI);
      const seamG = ctx.createLinearGradient(w * 0.5 - 32, 0, w * 0.5 + 32, 0);
      seamG.addColorStop(0.0, 'rgba(255, 240, 198, 0)');
      seamG.addColorStop(0.5, `rgba(255, 244, 206, ${(0.56 * seamEnv).toFixed(3)})`);
      seamG.addColorStop(1.0, 'rgba(255, 240, 198, 0)');
      ctx.fillStyle = seamG;
      ctx.fillRect(w * 0.5 - 32, 0, 64, h);

      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.globalAlpha = seamEnv * 0.85;
      ctx.rotate(Math.PI * 0.25);
      ctx.fillStyle = '#c43131';
      ctx.fillRect(-14, -14, 28, 28);
      ctx.strokeStyle = '#f6d88c';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-10, -10, 20, 20);
      ctx.restore();
    }

    if (p >= 0.46) {
      kyotoSprites.ensureLight();
      const rp = clamp01((p - 0.46) / 0.54);
      const env = Math.sin(rp * Math.PI);

      if (kyotoSprites.mistWisp) {
        const mw = w * 0.42;
        const mh = h * 0.24;
        for (let i = 0; i < 4; i++) {
          const dir = i % 2 === 0 ? -1 : 1;
          const mx = w * (0.5 + dir * (0.08 + rp * 0.36));
          const my = h * (0.24 + i * 0.18);
          ctx.globalAlpha = env * 0.42;
          ctx.drawImage(kyotoSprites.mistWisp, mx - mw * 0.5, my - mh * 0.5, mw, mh);
        }
      }

      const glintSp = kyotoSprites.goldLeafMote || this.spGoldDust;
      if (glintSp) {
        for (let i = 0; i < this.activeSparkleCount; i++) {
          const sp = this.sparkles[i];
          const x = (sp.xFrac + sp.vx * rp) * w;
          const y = (sp.yFrac + sp.vy * rp + Math.sin(tSec * 3.0 + sp.phase) * 0.025) * h;
          const sz = sp.size * (0.7 + 0.35 * Math.sin(tSec * 6.0 + sp.phase));
          ctx.globalAlpha = sp.alpha * env;
          ctx.drawImage(glintSp, x - sz * 0.5, y - sz * 0.5, sz, sz);
        }
      }

      const petalBank = kyotoSprites.sakuraPetals.length >= 6 ? kyotoSprites.sakuraPetals : this.spSakuraPetals;
      if (petalBank.length > 0) {
        for (let depth = 0; depth <= 1; depth++) {
          for (let i = 0; i < this.activePetalCount; i++) {
            const pt = this.petals[i];
            if (pt.depth !== depth) continue;
            const x = (pt.xFrac + pt.vx * rp) * w;
            const y = (pt.yFrac + pt.vy * rp + Math.sin(tSec * 3.4 + pt.tiltPhase) * 0.03) * h;
            if (x < -64 || x > w + 64 || y < -64 || y > h + 64) continue;
            const tilt = 0.34 + 0.66 * Math.abs(Math.cos(tSec * pt.tiltSpeed + pt.tiltPhase));
            const sz = pt.size;
            ctx.save();
            ctx.globalAlpha = pt.alpha * env;
            ctx.translate(x, y);
            ctx.rotate(pt.rot + rp * pt.vRot);
            ctx.scale(1, tilt);
            ctx.drawImage(petalBank[pt.spriteIdx % petalBank.length], -sz * 0.5, -sz * 0.5, sz, sz);
            ctx.restore();
          }
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  /* ------------------------------------------------------------------------
     4. ROUTE STATE MACHINE LIFECYCLE
     ------------------------------------------------------------------------ */
  private commitRouteOnce(): void {
    if (this.committed) return;
    this.committed = true;
    this.postCommitFrames = 2;
    const cb = this.pendingCommit;
    this.pendingCommit = null;
    if (cb) {
      try {
        cb();
      } catch {
        /* keep UI stable */
      }
    }
  }

  private tickRoute = (ts: number): void => {
    this.rafId = 0;
    if (this.state === 'IDLE' || !this.routeCtx || !this.routeCanvas) return;

    if (document.hidden) {
      this.finishRoute(true);
      return;
    }

    const rawDtMs = this.lastTs ? ts - this.lastTs : 16.67;
    this.lastTs = ts;
    const stepMs = this.postCommitFrames > 0
      ? ((this.postCommitFrames -= 1), Math.min(18, Math.max(8, rawDtMs)))
      : Math.min(34, Math.max(4, rawDtMs));

    this.elapsedMs += stepMs;
    if (this.elapsedMs >= this.totalDurMs) {
      this.finishRoute(true);
      return;
    }

    const p = clamp01(this.elapsedMs / this.totalDurMs);
    const tSec = this.elapsedMs * 0.001;
    const shouldCheckCov = !this.committed && this.elapsedMs >= this.commitMinMs;

    this.routeCtx.clearRect(0, 0, this.viewW, this.viewH);
    this.renderLightShojiFrame(this.routeCtx, p, tSec, shouldCheckCov);

    if (p < 0.22) {
      this.state = 'APPROACHING';
    } else if (!this.committed) {
      this.state = 'COVERING';
      if (shouldCheckCov && (this.lastCoveragePct >= COVERAGE_THRESHOLD || this.elapsedMs >= this.commitMaxMs)) {
        this.state = 'ROUTE_COMMIT';
        this.commitRouteOnce();
      }
    } else {
      this.state = p < 0.60 ? 'ROUTE_COMMIT' : 'RELEASING';
    }

    this.rafId = window.requestAnimationFrame(this.tickRoute);
  };

  private finishRoute(commitPending: boolean): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.safetyTimer !== null) {
      window.clearTimeout(this.safetyTimer);
      this.safetyTimer = null;
    }
    if (commitPending) {
      this.commitRouteOnce();
    } else {
      this.pendingCommit = null;
    }

    if (this.routeCtx && this.routeCanvas) {
      this.routeCtx.clearRect(0, 0, this.viewW, this.viewH);
      this.routeCanvas.classList.remove('is-active');
    }
    if (this.routeCanvas && this.routeCanvas.parentNode) {
      this.routeCanvas.parentNode.removeChild(this.routeCanvas);
    }
    this.routeCanvas = null;
    this.routeCtx = null;

    this.state = 'IDLE';
    if (document.body) {
      document.body.classList.remove('kyoto-route-busy');
    }

    const endCb = this.onEndCb;
    this.onEndCb = null;
    window.requestAnimationFrame(() => {
      if (this.state !== 'IDLE') return;
      try {
        endCb?.();
      } catch {
        /* ignore */
      }
      try {
        window.dispatchEvent(new CustomEvent('zincate:route-transition-end'));
      } catch {
        /* ignore */
      }
    });
  }

  runRouteTransition(params: KyotoRouteTransitionParams): boolean {
    const { opts, isDark, mode, reducedMotion, onStart, onEnd } = params;
    const onCover = opts.onCover;

    if (mode !== 'full' || reducedMotion || document.hidden) {
      onCover?.();
      return false;
    }

    if (isDark) {
      if (this.state !== 'IDLE') this.cancelRouteTransition({ commitPending: true });
      if (!this.lantern.busy) onStart?.();
      return this.lantern.run(onCover, opts.direction === 'reverse', onEnd);
    }
    this.lantern.cancel(true);

    if (this.state !== 'IDLE') {
      this.cancelRouteTransition({ commitPending: true });
    }

    if (!this.ensureRouteCanvas()) {
      onCover?.();
      return false;
    }

    this.runSeed = (this.runSeed * 1664525 + 1013904223) >>> 0;
    this.ensureLightSprites();
    this.resizeRouteCanvas();
    const rng = makeRng(this.runSeed ^ Math.floor(performance.now()));
    this.resetLightPools(rng);

    this.totalDurMs = 1020;
    this.commitMinMs = Math.round(this.totalDurMs * 0.42);
    this.commitMaxMs = Math.round(this.totalDurMs * 0.54);
    this.elapsedMs = 14;
    this.postCommitFrames = 0;
    this.committed = false;
    this.lastCoveragePct = 0;
    this.pendingCommit = onCover || null;
    this.onEndCb = onEnd || null;
    this.state = 'APPROACHING';

    if (document.body) {
      document.body.classList.add('kyoto-route-busy');
    }
    onStart?.();

    this.routeCanvas!.classList.add('is-active');
    this.lastTs = performance.now();

    this.safetyTimer = window.setTimeout(() => {
      this.safetyTimer = null;
      if (this.state !== 'IDLE') this.finishRoute(true);
    }, this.totalDurMs + 600);

    this.rafId = window.requestAnimationFrame(this.tickRoute);
    return true;
  }

  cancelRouteTransition(opts?: { commitPending?: boolean }): void {
    const commitPending = Boolean(opts?.commitPending);
    this.lantern.cancel(commitPending);
    if (this.state === 'IDLE') {
      if (commitPending && this.pendingCommit) {
        this.commitRouteOnce();
      }
      return;
    }
    this.finishRoute(commitPending);
  }

  /* ------------------------------------------------------------------------
     5. IN-PLACE LIGHT <-> DARK THEME MORPH (STRICTLY SEPARATE!)
     Single-flight cancel-and-retarget spam-click safety
     ------------------------------------------------------------------------ */
  private ensureMorphVeil(): HTMLDivElement | null {
    if (this.morphVeil && this.morphVeil.parentNode) return this.morphVeil;
    const existing = document.getElementById(MORPH_VEIL_ID) as HTMLDivElement | null;
    if (existing) {
      this.morphVeil = existing;
      return this.morphVeil;
    }
    if (!document.body) return null;
    const el = document.createElement('div');
    el.id = MORPH_VEIL_ID;
    el.className = 'kyoto-theme-morph-veil';
    el.setAttribute('aria-hidden', 'true');
    el.hidden = true;
    document.body.appendChild(el);
    this.morphVeil = el;
    return this.morphVeil;
  }

  private clearMorphVisuals(): void {
    if (document.body) {
      document.body.classList.remove('kyoto-theme-morphing');
      document.body.removeAttribute('data-kyoto-morph-dir');
    }
    if (this.morphVeil) {
      this.morphVeil.classList.remove('is-sweeping', 'is-to-dark', 'is-to-light');
      this.morphVeil.hidden = true;
    }
    this.morphBusy = false;
  }

  private pulseThemeToggleBtn(): void {
    const btn = document.getElementById('btnThemeToggle');
    if (!btn) return;
    if (this.pulseTimer !== null) {
      window.clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
    btn.classList.remove('is-kyoto-pulsing');
    void (btn as HTMLElement).offsetWidth;
    btn.classList.add('is-kyoto-pulsing');
    this.pulseTimer = window.setTimeout(() => {
      this.pulseTimer = null;
      btn.classList.remove('is-kyoto-pulsing');
    }, PULSE_MS);
  }

  private finishMorph(): void {
    if (this.morphTimer !== null) {
      window.clearTimeout(this.morphTimer);
      this.morphTimer = null;
    }
    this.clearMorphVisuals();
  }

  transitionTheme(params: KyotoThemeMorphParams): boolean {
    const { applyFn, toDark, animate, mode, quiet, reducedMotion, syncHeroActiveScene } = params;
    this.syncHeroRef = syncHeroActiveScene;

    const canMorph =
      animate &&
      mode === 'full' &&
      !quiet &&
      !reducedMotion &&
      !document.hidden &&
      !this.isRouteBusy();

    if (!canMorph) {
      this.finishMorph();
      try {
        applyFn();
      } catch {
        /* keep UI stable */
      }
      syncHeroActiveScene(toDark);
      return false;
    }

    if (this.morphBusy && this.morphTimer !== null) {
      window.clearTimeout(this.morphTimer);
      this.morphTimer = null;
    }

    this.morphBusy = true;
    this.pulseThemeToggleBtn();

    if (document.body) {
      document.body.setAttribute('data-kyoto-morph-dir', toDark ? 'to-dark' : 'to-light');
      document.body.classList.add('kyoto-theme-morphing');
    }

    const veil = this.ensureMorphVeil();
    if (veil) {
      veil.classList.remove('is-sweeping', 'is-to-dark', 'is-to-light');
      veil.hidden = false;
      void veil.offsetWidth;
      veil.classList.add('is-sweeping', toDark ? 'is-to-dark' : 'is-to-light');
    }

    try {
      void (document.body && document.body.offsetWidth);
      applyFn();
      syncHeroActiveScene(toDark);
    } catch {
      this.finishMorph();
      return false;
    }

    this.morphTimer = window.setTimeout(() => {
      this.finishMorph();
    }, MORPH_MS + 30);

    return true;
  }

  onVisibilityHidden(): void {
    if (this.state !== 'IDLE' || this.lantern.busy) {
      this.cancelRouteTransition({ commitPending: true });
    }
    if (this.morphBusy) {
      this.finishMorph();
      if (this.syncHeroRef) {
        this.syncHeroRef(document.documentElement.getAttribute('data-theme') === 'dark');
      }
    }
  }

  destroy(): void {
    this.cancelRouteTransition({ commitPending: true });
    this.lantern.destroy();
    this.finishMorph();
    if (this.pulseTimer !== null) {
      window.clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
    if (this.morphVeil && this.morphVeil.parentNode) {
      this.morphVeil.parentNode.removeChild(this.morphVeil);
    }
    this.morphVeil = null;
    this.covCanvas = null;
    this.covCtx = null;
    this.syncHeroRef = null;
    this.warmupScheduled = false;
  }
}

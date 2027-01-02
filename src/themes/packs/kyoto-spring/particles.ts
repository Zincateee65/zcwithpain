/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút — Unified Motion Engine (v3)
   SINGLE requestAnimationFrame loop (`activeLoops === 1`) driving:
     1. #kyotoAmbientCanvas (z-index: 1, full-page margin-weighted atmosphere)
        - Light: fluttering notched sakura petals + sunlit golden bokeh
        - Dark:  warm rising fireflies + rose/gold embers + gentle glints
     2. #kyotoHeroSkyCanvas (z-index: 2, inside .kyoto-hero-stage)
        - Dark:  multi-stage Fireworks + far/mid Sky Lanterns + shore flickers
        - Light: morning mist + distant spring birds + pollen + far/mid petals
     3. #kyotoHeroWaterCanvas (z-index: 4, inside .kyoto-hero-stage)
        - Dark:  synchronized lake reflections, staggered ripples, shimmer,
                 subsurface glow, near-depth sky lanterns & fireflies
        - Light: caustics, bridge/sakura sheen, articulated Koi, ripples,
                 floating petals, butterflies, dragonflies & foreground petals
   Features:
     - IntersectionObserver + scroll bounds skips offscreen hero rendering
     - 3-tier adaptive quality (high / mid / low) with rolling p95 step-down
     - Zero per-frame object allocations & zero ctx.shadowBlur
     - Strict pause on static, quiet, reduced-motion, tab-hidden & print
   ========================================================================== */
import {
  computeViewBoxTransform,
  detectInitialKyotoTier,
  getKyotoHeroViewBox,
  KYOTO_TIER_ORDER,
  KYOTO_TIERS,
  type KyotoQualityTier
} from './config';
import { DarkHeroRenderer } from './dark-hero-renderer';
import { KyotoEnvironmentState } from './environment';
import { LightHeroRenderer } from './light-hero-renderer';
import { kyotoSprites } from './sprites';

export interface KyotoParticleState {
  isDark: boolean;
  mode: 'full' | 'static';
  quiet: boolean;
  reducedMotion: boolean;
  tabHidden: boolean;
  printing: boolean;
}

interface BgParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  tiltSpeed: number;
  alpha: number;
  depth: 0 | 1 | 2;
  kind: 'petal' | 'dust' | 'firefly' | 'spark' | 'glint';
  spriteIdx: number;
}

interface BgLantern {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: 0 | 1 | 2;
  variant: 0 | 1 | 2;
  phase: number;
  swayAmp: number;
  flickerPhase: number;
  flickerSpeed: number;
  alpha: number;
  tilt: number;
}

interface BurstParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  spriteIdx: number;
  isPetal: boolean;
}

const TWO_PI = Math.PI * 2;
const MAX_BG_PARTICLES = 78;
const MAX_BG_LANTERNS = 38;
const MAX_BURST_PARTICLES = 44;
const FRAME_WINDOW = 60;
const STARTUP_IGNORE_FRAMES = 16;
const WARMUP_FRAMES = 48;
const STEPDOWN_P95_MS = 24;
const STEPDOWN_COOLDOWN_MS = 4500;
const MAX_DT_SEC = 0.05;

export class KyotoParticleEngine {
  private bgCanvas: HTMLCanvasElement | null = null;
  private bgCtx: CanvasRenderingContext2D | null = null;

  private heroStageEl: HTMLElement | null = null;
  private skyCanvas: HTMLCanvasElement | null = null;
  private skyCtx: CanvasRenderingContext2D | null = null;
  private waterCanvas: HTMLCanvasElement | null = null;
  private waterCtx: CanvasRenderingContext2D | null = null;

  private observer: IntersectionObserver | null = null;
  private scrollRaf = 0;
  private heroOffscreen = false;

  private rafId = 0;
  private activeLoops = 0;
  private lastTs = 0;

  private width = 1280;
  private height = 720;
  private heroW = 1200;
  private heroH = 360;
  private dpr = 1;
  private qualityTier: KyotoQualityTier = 'high';

  private bgParticles: BgParticle[] = [];
  private bgLanterns: BgLantern[] = [];
  private burstPool: BurstParticle[] = [];
  private activeBurstCount = 0;

  private env = new KyotoEnvironmentState();
  private lastGustState = false;
  private darkHero = new DarkHeroRenderer();
  private lightHero = new LightHeroRenderer();

  private frameSamples = new Float32Array(FRAME_WINDOW);
  private frameSortBuf = new Float32Array(FRAME_WINDOW);
  private frameSampleHead = 0;
  private frameSampleCount = 0;
  private totalFrames = 0;
  private lastStepDownMs = 0;
  private stepDownCount = 0;

  private state: KyotoParticleState = {
    isDark: false,
    mode: 'full',
    quiet: false,
    reducedMotion: false,
    tabHidden: false,
    printing: false
  };

  constructor() {
    for (let i = 0; i < MAX_BG_PARTICLES; i++) {
      this.bgParticles.push({
        x: 0, y: 0, vx: 0, vy: 0, size: 10, rot: 0, vRot: 0,
        phase: 0, tiltSpeed: 2, alpha: 0.6, depth: 1, kind: 'petal', spriteIdx: 0
      });
    }
    for (let i = 0; i < MAX_BG_LANTERNS; i++) {
      this.bgLanterns.push({
        x: 0, y: 0, vx: 0, vy: -16, size: 32, depth: 0, variant: (i % 3) as 0 | 1 | 2,
        phase: 0, swayAmp: 9, flickerPhase: 0, flickerSpeed: 2.6, alpha: 0.6, tilt: 0
      });
    }
    for (let i = 0; i < MAX_BURST_PARTICLES; i++) {
      this.burstPool.push({
        active: false, x: 0, y: 0, vx: 0, vy: 0, size: 12,
        rot: 0, vRot: 0, life: 0, maxLife: 1.4, spriteIdx: 0, isPetal: true
      });
    }
  }

  init(initialState: KyotoParticleState): void {
    this.state = { ...initialState };
    this.qualityTier = detectInitialKyotoTier();
    kyotoSprites.ensureDark();
    kyotoSprites.ensureLight();
    this.ensureBgCanvas();
    this.resize();
    this.reseedBgPool();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.syncLoop();
  }

  /**
   * Mounts #kyotoHeroSkyCanvas (z:2) and #kyotoHeroWaterCanvas (z:4) inside
   * the hero artwork stage so Canvas FX interleave seamlessly with bg/mid/fg SVGs.
   */
  attachHero(stageEl: HTMLElement | null): void {
    if (!stageEl) {
      this.detachHero();
      return;
    }
    this.heroStageEl = stageEl;

    // Sky canvas (z:2) inserted directly before midSvg
    let sky = document.getElementById('kyotoHeroSkyCanvas') as HTMLCanvasElement | null;
    if (!sky || sky.parentNode !== stageEl) {
      if (sky && sky.parentNode) sky.parentNode.removeChild(sky);
      sky = document.createElement('canvas');
      sky.id = 'kyotoHeroSkyCanvas';
      sky.className = 'kyoto-hero-canvas kyoto-hero-canvas-sky';
      sky.setAttribute('aria-hidden', 'true');
      const midMarker = stageEl.querySelector('.kyoto-hero-mid');
      stageEl.insertBefore(sky, midMarker || null);
    }
    this.skyCanvas = sky;
    this.skyCtx = sky.getContext('2d', { alpha: true });

    // Water/wildlife canvas (z:4) inserted directly before fgSvg
    let water = document.getElementById('kyotoHeroWaterCanvas') as HTMLCanvasElement | null;
    if (!water || water.parentNode !== stageEl) {
      if (water && water.parentNode) water.parentNode.removeChild(water);
      water = document.createElement('canvas');
      water.id = 'kyotoHeroWaterCanvas';
      water.className = 'kyoto-hero-canvas kyoto-hero-canvas-water';
      water.setAttribute('aria-hidden', 'true');
      const fgMarker = stageEl.querySelector('.kyoto-hero-fg');
      stageEl.insertBefore(water, fgMarker || null);
    }
    this.waterCanvas = water;
    this.waterCtx = water.getContext('2d', { alpha: true });

    this.resizeHeroCanvases();
    this.updateHeroBounds();
    this.attachIntersectionObserver();
    this.syncCanvasVisibility();
    this.syncLoop();
  }

  private detachHero(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.heroStageEl) {
      this.heroStageEl.classList.remove('kyoto-gust-active');
    }
    this.lastGustState = false;
    this.heroStageEl = null;
    this.skyCanvas = null;
    this.skyCtx = null;
    this.waterCanvas = null;
    this.waterCtx = null;
    this.heroOffscreen = true;
  }

  private attachIntersectionObserver(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (!this.heroStageEl || typeof window.IntersectionObserver !== 'function') {
      this.updateHeroBounds();
      return;
    }
    this.observer = new window.IntersectionObserver(
      () => {
        const wasOff = this.heroOffscreen;
        this.updateHeroBounds();
        if (wasOff !== this.heroOffscreen) {
          if (this.heroOffscreen) {
            this.clearHeroCanvases();
          } else {
            this.resizeHeroCanvases();
          }
        }
      },
      { threshold: [0, 0.02] }
    );
    this.observer.observe(this.heroStageEl);
  }

  private updateHeroBounds(): void {
    if (!this.heroStageEl || !this.heroStageEl.isConnected) {
      this.heroOffscreen = true;
      return;
    }
    const r = this.heroStageEl.getBoundingClientRect();
    this.heroOffscreen = r.width <= 0 || r.height <= 0 || r.bottom <= 8 || r.top >= this.height - 8;
  }

  private onScroll = (): void => {
    if (this.scrollRaf) return;
    this.scrollRaf = window.requestAnimationFrame(() => {
      this.scrollRaf = 0;
      const wasOff = this.heroOffscreen;
      this.updateHeroBounds();
      if (wasOff !== this.heroOffscreen) {
        if (this.heroOffscreen) this.clearHeroCanvases();
        else this.resizeHeroCanvases();
      }
    });
  };

  private ensureBgCanvas(): void {
    if (this.bgCanvas && this.bgCanvas.isConnected) return;
    const existing = document.getElementById('kyotoAmbientCanvas') as HTMLCanvasElement | null;
    if (existing) {
      this.bgCanvas = existing;
      this.bgCtx = existing.getContext('2d', { alpha: true });
      return;
    }
    const c = document.createElement('canvas');
    c.id = 'kyotoAmbientCanvas';
    c.className = 'kyoto-ambient-canvas';
    c.setAttribute('aria-hidden', 'true');
    const backdrop = document.getElementById('kyotoPageBackdrop');
    if (backdrop && backdrop.parentNode === document.body) {
      document.body.insertBefore(c, backdrop.nextSibling);
    } else {
      document.body.appendChild(c);
    }
    this.bgCanvas = c;
    this.bgCtx = c.getContext('2d', { alpha: true });
  }

  resize(): void {
    const tier = KYOTO_TIERS[this.qualityTier];
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    this.dpr = Math.min(window.devicePixelRatio || 1, tier.dprCap);
    this.width = vw;
    this.height = vh;

    if (this.bgCanvas && this.bgCtx) {
      const pxW = Math.round(vw * this.dpr);
      const pxH = Math.round(vh * this.dpr);
      if (this.bgCanvas.width !== pxW || this.bgCanvas.height !== pxH) {
        this.bgCanvas.width = pxW;
        this.bgCanvas.height = pxH;
      }
      this.bgCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    this.resizeHeroCanvases();
    this.updateHeroBounds();
  }

  private resizeHeroCanvases(): void {
    if (!this.heroStageEl) return;
    const rect = this.heroStageEl.getBoundingClientRect();
    const cw = Math.max(0, Math.round(rect.width || this.heroStageEl.clientWidth));
    const ch = Math.max(0, Math.round(rect.height || this.heroStageEl.clientHeight));
    if (cw <= 10 || ch <= 10) return;

    this.heroW = cw;
    this.heroH = ch;
    const pxW = Math.round(cw * this.dpr);
    const pxH = Math.round(ch * this.dpr);

    [
      [this.skyCanvas, this.skyCtx],
      [this.waterCanvas, this.waterCtx]
    ].forEach(([cv, cx]) => {
      if (!cv || !cx) return;
      const canvas = cv as HTMLCanvasElement;
      const ctx = cx as CanvasRenderingContext2D;
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    });
  }

  syncState(next: Partial<KyotoParticleState>): void {
    const prevDark = this.state.isDark;
    this.state = { ...this.state, ...next };
    if (prevDark !== this.state.isDark) {
      this.reseedBgPool();
      this.clearHeroCanvases();
    }
    this.syncCanvasVisibility();
    this.syncLoop();
  }

  private syncCanvasVisibility(): void {
    const hideAll =
      this.state.mode !== 'full' ||
      this.state.quiet ||
      this.state.reducedMotion ||
      this.state.printing;
    const op = hideAll ? '0' : '1';
    if (this.bgCanvas) this.bgCanvas.style.opacity = op;
    if (this.skyCanvas) this.skyCanvas.style.opacity = op;
    if (this.waterCanvas) this.waterCanvas.style.opacity = op;
  }

  private isActive(): boolean {
    return (
      this.state.mode === 'full' &&
      !this.state.quiet &&
      !this.state.reducedMotion &&
      !this.state.tabHidden &&
      !this.state.printing
    );
  }

  private reseedBgPool(): void {
    const petalTotal = this.bgParticles.length;
    for (let i = 0; i < petalTotal; i++) {
      this.respawnBgParticle(this.bgParticles[i], true, i, petalTotal);
    }
    const lanTotal = this.bgLanterns.length;
    for (let i = 0; i < lanTotal; i++) {
      this.respawnBgLantern(this.bgLanterns[i], true, i, lanTotal);
    }
  }

  private respawnBgLantern(lt: BgLantern, scatterY: boolean, slotIdx: number, slotTotal: number): void {
    const w = Math.max(this.width, 320);
    const h = Math.max(this.height, 320);
    const roll = (slotIdx % 100) / 100;
    const depth: 0 | 1 | 2 = roll < 0.52 ? 0 : roll < 0.88 ? 1 : 2;
    lt.depth = depth;

    const cols = w < 640 ? 4 : 9;
    const col = slotIdx % cols;
    // Near lanterns placed strictly inside outer margins so reading area stays uncluttered
    if (depth === 2 && w >= 900) {
      lt.x = slotIdx % 2 === 0 ? Math.random() * w * 0.16 : w * (0.84 + Math.random() * 0.16);
    } else {
      lt.x = ((col + 0.14 + Math.random() * 0.72) / cols) * w;
    }

    if (scatterY) {
      const gy = (slotIdx * 0.61803398875 + Math.random() * 0.14) % 1;
      lt.y = gy * (h + 80) - 40;
    } else {
      lt.y = h + 32 + Math.random() * 48;
    }

    if (depth === 0) {
      lt.size = 28 + Math.random() * 8;
      lt.vy = -(10 + Math.random() * 7);
      lt.swayAmp = 5 + Math.random() * 5;
      lt.alpha = 0.62 + Math.random() * 0.18;
    } else if (depth === 1) {
      lt.size = 44 + Math.random() * 14;
      lt.vy = -(18 + Math.random() * 10);
      lt.swayAmp = 8 + Math.random() * 7;
      lt.alpha = 0.80 + Math.random() * 0.14;
    } else {
      lt.size = 64 + Math.random() * 16;
      lt.vy = -(28 + Math.random() * 10);
      lt.swayAmp = 11 + Math.random() * 8;
      lt.alpha = 0.88 + Math.random() * 0.10;
    }
    lt.variant = Math.floor(Math.random() * 3) as 0 | 1 | 2;

    lt.vx = (Math.random() - 0.5) * 6;
    lt.phase = Math.random() * TWO_PI + (slotIdx / Math.max(1, slotTotal)) * TWO_PI;
    lt.flickerPhase = Math.random() * TWO_PI;
    lt.flickerSpeed = 2.2 + Math.random() * 2.1;
    lt.tilt = 0;
  }

  private respawnBgParticle(pt: BgParticle, scatterY: boolean, slotIdx = 0, slotTotal = MAX_BG_PARTICLES): void {
    const w = Math.max(this.width, 320);
    const h = Math.max(this.height, 320);
    const cols = w < 640 ? 4 : 10;
    const col = slotIdx % cols;
    const stratX = ((col + 0.15 + Math.random() * 0.70) / cols) * w;

    if (this.state.isDark) {
      const r = Math.random();
      const kind: BgParticle['kind'] = r < 0.62 ? 'firefly' : r < 0.86 ? 'spark' : 'glint';
      pt.kind = kind;
      pt.depth = 1;
      pt.x = stratX;
      pt.y = scatterY ? ((slotIdx * 0.61803398875 + Math.random() * 0.14) % 1) * h : h + 14 + Math.random() * 36;
      pt.phase = Math.random() * TWO_PI;
      pt.rot = 0;
      pt.vRot = 0;
      pt.tiltSpeed = 0;
      if (kind === 'glint') {
        pt.vx = (Math.random() - 0.5) * 5;
        pt.vy = -(2 + Math.random() * 3.5);
        pt.size = 4 + Math.random() * 5;
        pt.alpha = 0.24 + Math.random() * 0.24;
        pt.spriteIdx = 0;
      } else {
        pt.vx = (Math.random() - 0.5) * 10;
        pt.vy = -(6 + Math.random() * 11);
        pt.size = kind === 'firefly' ? 11 + Math.random() * 9 : 7 + Math.random() * 6;
        pt.alpha = 0.34 + Math.random() * 0.38;
        pt.spriteIdx = Math.random() < 0.72 ? 0 : 2;
      }
      return;
    }

    // Light Mode: Full-Viewport 3-Depth Sakura Petal Rain (Xmas-parity coverage!)
    const roll = Math.random();
    const depth: 0 | 1 | 2 = roll < 0.42 ? 0 : roll < 0.82 ? 1 : 2;
    pt.depth = depth;
    const isDust = depth !== 2 && Math.random() < 0.12;
    pt.kind = isDust ? 'dust' : 'petal';

    if (depth === 2 && w >= 900) {
      // Near large petals biased strictly to outer margins for unobstructed reading
      pt.x = Math.random() < 0.5 ? Math.random() * w * 0.19 : w * (0.81 + Math.random() * 0.19);
    } else {
      pt.x = stratX;
    }

    if (scatterY) {
      const gy = (slotIdx * 0.61803398875 + Math.random() * 0.14) % 1;
      pt.y = gy * h;
    } else {
      pt.y = -24 - Math.random() * 64;
    }

    if (isDust) {
      pt.size = 7 + Math.random() * 6;
      pt.vx = -(6 + Math.random() * 8);
      pt.vy = 9 + Math.random() * 10;
      pt.alpha = 0.30 + Math.random() * 0.24;
    } else if (depth === 0) {
      pt.size = 14 + Math.random() * 5;
      pt.vx = -(12 + Math.random() * 10);
      pt.vy = 14 + Math.random() * 10;
      pt.alpha = 0.68 + Math.random() * 0.16;
    } else if (depth === 1) {
      pt.size = 22 + Math.random() * 8;
      pt.vx = -(20 + Math.random() * 14);
      pt.vy = 24 + Math.random() * 14;
      pt.alpha = 0.86 + Math.random() * 0.10;
    } else {
      pt.size = 32 + Math.random() * 10;
      pt.vx = -(28 + Math.random() * 18);
      pt.vy = 34 + Math.random() * 16;
      pt.alpha = 0.88 + Math.random() * 0.10;
    }

    pt.rot = Math.random() * TWO_PI;
    pt.vRot = (Math.random() - 0.5) * 2.4;
    pt.phase = Math.random() * TWO_PI + (slotIdx / Math.max(1, slotTotal)) * TWO_PI;
    pt.tiltSpeed = 1.9 + Math.random() * 2.4;
    pt.spriteIdx = Math.floor(Math.random() * 6);
  }

  celebrate(): void {
    if (this.state.mode !== 'full' || this.state.reducedMotion || this.state.tabHidden || this.state.printing) {
      return;
    }
    this.ensureBgCanvas();
    if (this.bgCanvas) this.bgCanvas.style.opacity = '1';
    const cx = this.width * 0.5;
    const cy = Math.min(this.height * 0.34, 260);

    let active = 0;
    for (let i = 0; i < MAX_BURST_PARTICLES; i++) {
      const b = this.burstPool[i];
      const angle = (TWO_PI * i) / MAX_BURST_PARTICLES + (Math.random() - 0.5) * 0.28;
      const speed = 90 + Math.random() * 190;
      b.active = true;
      b.x = cx + (Math.random() - 0.5) * 56;
      b.y = cy + (Math.random() - 0.5) * 28;
      b.vx = Math.cos(angle) * speed;
      b.vy = Math.sin(angle) * speed - 64;
      b.size = 11 + Math.random() * 9;
      b.rot = Math.random() * TWO_PI;
      b.vRot = (Math.random() - 0.5) * 5;
      b.life = 0;
      b.maxLife = 1.15 + Math.random() * 0.65;
      b.spriteIdx = this.state.isDark ? (i % 2 === 0 ? 0 : 2) : i % 4;
      b.isPetal = !this.state.isDark || i % 2 === 0;
      active++;
    }
    this.activeBurstCount = active;
    this.syncLoop();
  }

  private clearHeroCanvases(): void {
    if (this.skyCtx) this.skyCtx.clearRect(0, 0, this.heroW, this.heroH);
    if (this.waterCtx) this.waterCtx.clearRect(0, 0, this.heroW, this.heroH);
  }

  private recordFrameSample(dtMs: number): void {
    this.totalFrames++;
    if (this.totalFrames <= STARTUP_IGNORE_FRAMES) return;
    this.frameSamples[this.frameSampleHead] = dtMs;
    this.frameSampleHead = (this.frameSampleHead + 1) % FRAME_WINDOW;
    if (this.frameSampleCount < FRAME_WINDOW) this.frameSampleCount++;

    if (this.totalFrames >= WARMUP_FRAMES && this.totalFrames % 30 === 0 && this.frameSampleCount >= 48 && this.qualityTier !== 'low') {
      const now = performance.now();
      if (now - this.lastStepDownMs < STEPDOWN_COOLDOWN_MS) return;
      const n = this.frameSampleCount;
      this.frameSortBuf.set(this.frameSamples.subarray(0, n));
      const sorted = this.frameSortBuf.subarray(0, n);
      sorted.sort();
      const p95 = sorted[Math.min(n - 1, Math.floor(n * 0.95))];
      if (p95 > STEPDOWN_P95_MS) {
        const idx = KYOTO_TIER_ORDER.indexOf(this.qualityTier);
        if (idx >= 0 && idx < KYOTO_TIER_ORDER.length - 1) {
          this.qualityTier = KYOTO_TIER_ORDER[idx + 1];
          this.stepDownCount++;
          this.lastStepDownMs = now;
          this.resize();
        }
      }
    }
  }

  private syncLoop(): void {
    const shouldRun = this.isActive() || this.activeBurstCount > 0;
    if (shouldRun && !this.rafId) {
      this.activeLoops = 1;
      this.lastTs = performance.now();
      this.rafId = window.requestAnimationFrame(this.tick);
    } else if (!shouldRun && this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      this.activeLoops = 0;
      if (this.bgCtx) this.bgCtx.clearRect(0, 0, this.width, this.height);
      this.clearHeroCanvases();
    }
  }

  private tick = (now: number): void => {
    this.rafId = 0;
    const rawDtMs = now - this.lastTs;
    this.lastTs = now;
    if (rawDtMs > 0 && rawDtMs < 250) {
      this.recordFrameSample(rawDtMs);
    }
    const dt = Math.min(MAX_DT_SEC, Math.max(0.001, rawDtMs / 1000));
    const tier = KYOTO_TIERS[this.qualityTier];
    const active = this.isActive();

    // Update unified wind/gust clock ONCE per frame before Surface 1 & Surface 2
    if (active) {
      this.env.update(dt, this.state.isDark);
    }

    // ---- SURFACE 1: Full-page signature rain (Sakura Petal Rain / Floating Lantern Rain) ----
    if (this.bgCtx && this.bgCanvas) {
      const ctx = this.bgCtx;
      ctx.clearRect(0, 0, this.width, this.height);

      if (active) {
        const w = this.width;
        const h = this.height;
        const windBoost = this.env.baseWindX * 0.42;

        if (this.state.isDark) {
          // 1A. Full-Viewport Floating Lantern Rain (3 depth layers, center-reading attenuated)
          const lanMax = Math.min(tier.dark.bgLanterns, this.bgLanterns.length);
          for (let i = 0; i < lanMax; i++) {
            const lt = this.bgLanterns[i];
            lt.phase += dt * 0.72;
            lt.flickerPhase += dt * lt.flickerSpeed;

            const depthWind = lt.depth === 0 ? 0.45 : lt.depth === 1 ? 0.85 : 1.25;
            const targetVx = windBoost * depthWind + Math.cos(lt.phase) * lt.swayAmp;
            lt.vx += (targetVx - lt.vx) * Math.min(1, dt * 1.4);
            lt.x += lt.vx * dt;
            lt.y += lt.vy * dt;

            const targetTilt = Math.max(-0.15, Math.min(0.15, lt.vx * 0.009));
            lt.tilt += (targetTilt - lt.tilt) * Math.min(1, dt * 2.4);

            if (lt.y < -56 || lt.x < -64 || lt.x > w + 64) {
              this.respawnBgLantern(lt, false, i, lanMax);
              continue;
            }

            // Smooth cosine center-reading attenuation keeps study cards crisp
            let centerAtten = 1;
            if (w >= 900) {
              const nx = lt.x / w;
              const minC = lt.depth === 2 ? 0.0 : 0.34;
              if (nx >= 0.20 && nx <= 0.80) {
                centerAtten = minC;
              } else if (nx > 0.10 && nx < 0.20) {
                const tL = (nx - 0.10) / 0.10;
                centerAtten = 1 - (1 - minC) * (0.5 - 0.5 * Math.cos(tL * Math.PI));
              } else if (nx > 0.80 && nx < 0.90) {
                const tR = (nx - 0.80) / 0.10;
                centerAtten = minC + (1 - minC) * (0.5 - 0.5 * Math.cos(tR * Math.PI));
              }
            }
            if (centerAtten <= 0.02) continue;

            const altNorm = Math.max(0, Math.min(1, (h + 40 - lt.y) / (h + 80)));
            const fadeIn = altNorm < 0.10 ? altNorm / 0.10 : 1;
            const fadeOut = altNorm > 0.88 ? Math.max(0, (1 - altNorm) / 0.12) : 1;
            const flicker = 0.86 + 0.14 * Math.sin(lt.flickerPhase);
            const altShrink = 1 - altNorm * 0.18;
            const sp = kyotoSprites.skyLanterns[lt.depth * 3 + lt.variant] || kyotoSprites.skyLanterns[lt.depth];
            if (sp) {
              const drawW = lt.size * altShrink;
              const drawH = drawW * (sp.height / sp.width);
              ctx.save();
              ctx.globalAlpha = lt.alpha * centerAtten * fadeIn * fadeOut * flicker;
              ctx.translate(lt.x, lt.y);
              ctx.rotate(lt.tilt);
              ctx.drawImage(sp, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
              ctx.restore();
            }
          }
        }

        // 1B. Full-Viewport Sakura Petal Rain (Light) OR Fireflies & Embers (Dark)
        const bgMax = this.state.isDark ? tier.dark.bgParticles : tier.light.bgParticles;
        const numPetals = kyotoSprites.sakuraPetals.length || 1;
        for (let i = 0; i < bgMax && i < this.bgParticles.length; i++) {
          const pt = this.bgParticles[i];
          pt.phase += dt * 1.4;
          if (this.state.isDark) {
            pt.x += (pt.vx + windBoost * 0.35 + Math.sin(pt.phase) * 9) * dt;
            pt.y += pt.vy * dt;
            if (pt.y < -20 || pt.x < -28 || pt.x > w + 28) {
              this.respawnBgParticle(pt, false, i, bgMax);
              continue;
            }
            const pulse = 0.48 + 0.52 * Math.sin(pt.phase * 1.7);
            if (pt.kind === 'glint') {
              ctx.globalAlpha = pt.alpha * pulse * 0.72;
              ctx.fillStyle = '#ffe8a8';
              ctx.beginPath();
              ctx.ellipse(pt.x, pt.y, pt.size, 0.9, 0, 0, TWO_PI);
              ctx.fill();
            } else {
              const sp = kyotoSprites.sparkGlows[pt.spriteIdx] || kyotoSprites.sparkGlows[0];
              if (sp) {
                ctx.globalAlpha = pt.alpha * pulse;
                ctx.drawImage(sp, pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);
              }
            }
          } else {
            const dMul = pt.depth === 0 ? 0.55 : pt.depth === 1 ? 0.95 : 1.35;
            pt.x += (pt.vx + windBoost * dMul + Math.sin(pt.phase) * 15 * dMul) * dt;
            pt.y += (pt.vy + this.env.gustIntensity * 4 * dMul) * dt;
            pt.rot += (pt.vRot + this.env.gustIntensity * 1.1) * dt;
            if (pt.y > h + 30 || pt.x < -36) {
              this.respawnBgParticle(pt, false, i, bgMax);
              continue;
            }

            // Smooth cosine center-reading attenuation keeping cards super legible
            let centerAtten = 1;
            if (w >= 900) {
              const nx = pt.x / w;
              const minC = pt.depth === 2 ? 0.14 : 0.38;
              if (nx >= 0.22 && nx <= 0.78) {
                centerAtten = minC;
              } else if (nx > 0.10 && nx < 0.22) {
                const tL = (nx - 0.10) / 0.12;
                centerAtten = 1 - (1 - minC) * (0.5 - 0.5 * Math.cos(tL * Math.PI));
              } else if (nx > 0.78 && nx < 0.90) {
                const tR = (nx - 0.78) / 0.12;
                centerAtten = minC + (1 - minC) * (0.5 - 0.5 * Math.cos(tR * Math.PI));
              }
            }

            if (pt.kind === 'petal') {
              const sp = kyotoSprites.sakuraPetals[pt.spriteIdx % numPetals];
              if (sp) {
                const tilt = 0.34 + 0.66 * Math.abs(Math.cos(pt.phase * pt.tiltSpeed));
                ctx.save();
                ctx.globalAlpha = pt.alpha * centerAtten;
                ctx.translate(pt.x, pt.y);
                ctx.rotate(pt.rot);
                ctx.scale(1, tilt);
                ctx.drawImage(sp, -pt.size * 0.5, -pt.size * 0.5, pt.size, pt.size);
                ctx.restore();
              }
            } else if (kyotoSprites.pollenGlow) {
              ctx.globalAlpha = pt.alpha * centerAtten * (0.62 + 0.38 * Math.sin(pt.phase * 2.1));
              ctx.drawImage(kyotoSprites.pollenGlow, pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);
            }
          }
        }
      }

      if (this.activeBurstCount > 0) {
        let remaining = 0;
        for (let i = 0; i < MAX_BURST_PARTICLES; i++) {
          const b = this.burstPool[i];
          if (!b.active) continue;
          b.life += dt;
          if (b.life >= b.maxLife) {
            b.active = false;
            continue;
          }
          remaining++;
          b.vy += 170 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.rot += b.vRot * dt;
          ctx.globalAlpha = (1 - b.life / b.maxLife) * 0.92;
          if (b.isPetal) {
            const sp = kyotoSprites.sakuraPetals[b.spriteIdx % kyotoSprites.sakuraPetals.length];
            if (sp) {
              ctx.save();
              ctx.translate(b.x, b.y);
              ctx.rotate(b.rot);
              ctx.drawImage(sp, -b.size * 0.5, -b.size * 0.5, b.size, b.size);
              ctx.restore();
            }
          } else {
            const sp = kyotoSprites.sparkGlows[b.spriteIdx % kyotoSprites.sparkGlows.length];
            if (sp) {
              ctx.drawImage(sp, b.x - b.size * 0.5, b.y - b.size * 0.5, b.size, b.size);
            }
          }
        }
        this.activeBurstCount = remaining;
      }

      ctx.globalAlpha = 1;
    }

    // ---- SURFACE 2A & 2B: Depth-interleaved Hero Sky & Water Canvases ----
    if (active && !this.heroOffscreen && this.skyCtx && this.waterCtx && this.heroW > 20 && this.heroH > 20) {
      const vb = getKyotoHeroViewBox(this.width);
      const tr = computeViewBoxTransform(vb, this.heroW, this.heroH);

      this.skyCtx.clearRect(0, 0, this.heroW, this.heroH);
      this.waterCtx.clearRect(0, 0, this.heroW, this.heroH);

      if (this.state.isDark) {
        this.darkHero.update(dt, tier.dark, this.env);
        this.darkHero.renderSky(this.skyCtx, tr, tier.dark, this.env);
        this.darkHero.renderWater(this.waterCtx, tr, tier.dark, this.env);
      } else {
        this.lightHero.update(dt, tier.light, this.env);
        this.lightHero.renderSky(this.skyCtx, tr, tier.light, this.env);
        this.lightHero.renderWater(this.waterCtx, tr, tier.light, this.env);
      }
      if (this.heroStageEl && this.env.gustActive !== this.lastGustState) {
        this.lastGustState = this.env.gustActive;
        this.heroStageEl.classList.toggle('kyoto-gust-active', this.lastGustState);
      }
    }

    if (active || this.activeBurstCount > 0) {
      this.rafId = window.requestAnimationFrame(this.tick);
    } else {
      this.activeLoops = 0;
    }
  };

  getDebugStats(): Record<string, unknown> {
    let avgMs = 0;
    let p95Ms = 0;
    if (this.frameSampleCount > 0) {
      let sum = 0;
      const arr = Array.from(this.frameSamples.subarray(0, this.frameSampleCount));
      for (let i = 0; i < arr.length; i++) sum += arr[i];
      arr.sort((a, b) => a - b);
      avgMs = Number((sum / arr.length).toFixed(2));
      p95Ms = Number(arr[Math.min(arr.length - 1, Math.floor(arr.length * 0.95))].toFixed(2));
    }
    return {
      activeLoops: this.activeLoops,
      qualityTier: this.qualityTier,
      stepDownCount: this.stepDownCount,
      heroOffscreen: this.heroOffscreen,
      dpr: this.dpr,
      avgFrameMs: avgMs,
      p95FrameMs: p95Ms,
      mode: this.state.mode,
      isDark: this.state.isDark,
      quiet: this.state.quiet,
      windStrength: Number(this.env.windStrength.toFixed(2)),
      gustActive: this.env.gustActive,
      activeLights: this.env.lightCount,
      darkActors: this.darkHero.getActiveActorSummary(),
      lightActors: this.lightHero.getActiveActorSummary()
    };
  }

  destroy(): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.activeLoops = 0;
    if (this.scrollRaf) {
      window.cancelAnimationFrame(this.scrollRaf);
      this.scrollRaf = 0;
    }
    window.removeEventListener('scroll', this.onScroll);
    this.detachHero();
    if (this.bgCanvas && this.bgCanvas.parentNode) {
      this.bgCanvas.parentNode.removeChild(this.bgCanvas);
    }
    this.bgCanvas = null;
    this.bgCtx = null;
    this.activeBurstCount = 0;
  }
}

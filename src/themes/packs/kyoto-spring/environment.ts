/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Shared Living Environment Physics, Light Registry & Causal Event Bus
   - Single source of truth for ambient wind, periodic traveling wind gusts,
     unified light sources (fireworks + sky lanterns -> lake reflections),
     and causal event ring buffers (petal touchdowns -> ripples & floaters).
   - 100% pre-allocated buffers — ZERO per-frame heap allocations.
   ========================================================================== */

export type KyotoLightColorKind = 'gold' | 'rose';
export type KyotoRippleColorKind = 'gold' | 'rose' | 'moon' | 'day';

export interface KyotoLightEntry {
  active: boolean;
  x: number;
  y: number;
  radius: number;
  intensity: number;
  colorKind: KyotoLightColorKind;
  isLantern: boolean;
  depth: number;
  phase: number;
}

export interface KyotoRippleEvent {
  x: number;
  y: number;
  maxRx: number;
  peakAlpha: number;
  colorKind: KyotoRippleColorKind;
}

export interface KyotoPetalLandingEvent {
  x: number;
  y: number;
  spriteIdx: number;
  rot: number;
}

const MAX_LIGHTS = 14;
const MAX_RIPPLE_EVENTS = 16;
const MAX_LANDING_EVENTS = 12;
const SCENE_RIGHT = 1440;
const SCENE_LEFT = -140;

export class KyotoEnvironmentState {
  elapsed = 0;
  baseWindX = -16;
  windStrength = 0.25;

  // Periodic traveling wind gust wave (sweeps right -> left across 1400px scene)
  gustActive = false;
  gustWaveX = SCENE_LEFT - 200;
  gustIntensity = 0;
  gustCooldown = 3.2; // first soft gust arrives early so choreography is perceptible
  justStartedGust = false;

  // Unified light source registry (fireworks + sky lanterns -> water reflections)
  readonly lights: KyotoLightEntry[] = [];
  lightCount = 0;

  // Pre-allocated causal event queues
  private readonly rippleQueue: KyotoRippleEvent[] = [];
  private rippleCount = 0;
  private readonly landingQueue: KyotoPetalLandingEvent[] = [];
  private landingCount = 0;

  private rngState = 20270917;

  constructor() {
    for (let i = 0; i < MAX_LIGHTS; i++) {
      this.lights.push({
        active: false, x: 0, y: 0, radius: 40, intensity: 0,
        colorKind: 'gold', isLantern: false, depth: 1, phase: 0
      });
    }
    for (let i = 0; i < MAX_RIPPLE_EVENTS; i++) {
      this.rippleQueue.push({ x: 0, y: 0, maxRx: 20, peakAlpha: 0.34, colorKind: 'day' });
    }
    for (let i = 0; i < MAX_LANDING_EVENTS; i++) {
      this.landingQueue.push({ x: 0, y: 0, spriteIdx: 0, rot: 0 });
    }
  }

  private rand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  update(dt: number, isDark: boolean): void {
    this.elapsed += dt;
    this.justStartedGust = false;

    // Gentle multi-harmonic ambient breeze (calm drift at night, leftward spring breeze by day)
    if (isDark) {
      this.baseWindX =
        Math.sin(this.elapsed * 0.23) * 4.5 +
        Math.sin(this.elapsed * 0.59 + 1.2) * 2.5 -
        1.2;
    } else {
      this.baseWindX =
        -16.0 +
        Math.sin(this.elapsed * 0.31) * 6.5 +
        Math.sin(this.elapsed * 0.77 + 0.8) * 3.5;
    }

    // Traveling gust wave choreography (every 6.5–11.0s)
    if (this.gustActive) {
      const gustSpeed = isDark ? 185 : 275;
      this.gustWaveX -= gustSpeed * dt;
      // Smooth envelope over travel span
      const travelSpan = SCENE_RIGHT - SCENE_LEFT;
      const norm = Math.max(0, Math.min(1, (SCENE_RIGHT - this.gustWaveX) / travelSpan));
      this.gustIntensity = Math.sin(norm * Math.PI) * (isDark ? 0.65 : 1.0);
      if (this.gustWaveX <= SCENE_LEFT) {
        this.gustActive = false;
        this.gustIntensity = 0;
        this.gustCooldown = 6.5 + this.rand() * 4.5;
      }
    } else {
      this.gustIntensity = 0;
      this.gustCooldown -= dt;
      if (this.gustCooldown <= 0) {
        this.gustActive = true;
        this.gustWaveX = SCENE_RIGHT + 60;
        this.justStartedGust = true;
      }
    }

    const absBase = Math.min(1, Math.abs(this.baseWindX) / 28);
    this.windStrength = Math.min(1, absBase * 0.55 + this.gustIntensity * 0.65);

    this.clearLights();
  }

  /** Local horizontal wind impulse at scene coordinate x (includes traveling gust pulse). */
  windAtX(x: number, isDark = false): number {
    if (!this.gustActive) return this.baseWindX;
    const dx = Math.abs(x - this.gustWaveX);
    const radius = 210;
    if (dx >= radius) return this.baseWindX;
    const bell = Math.cos((dx / radius) * Math.PI * 0.5);
    const boost = bell * bell * this.gustIntensity * (isDark ? -14 : -34);
    return this.baseWindX + boost;
  }

  /** Returns 0..1 local gust factor near a branch or lantern coordinate. */
  gustFactorAtX(x: number): number {
    if (!this.gustActive) return 0;
    const dx = Math.abs(x - this.gustWaveX);
    const radius = 190;
    if (dx >= radius) return 0;
    const bell = Math.cos((dx / radius) * Math.PI * 0.5);
    return bell * bell * this.gustIntensity;
  }

  clearLights(): void {
    for (let i = 0; i < this.lightCount; i++) {
      this.lights[i].active = false;
    }
    this.lightCount = 0;
  }

  registerLight(
    x: number,
    y: number,
    radius: number,
    intensity: number,
    colorKind: KyotoLightColorKind,
    isLantern: boolean,
    depth = 1,
    phase = 0
  ): void {
    if (this.lightCount >= MAX_LIGHTS || intensity <= 0.02) return;
    const slot = this.lights[this.lightCount++];
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.radius = radius;
    slot.intensity = intensity;
    slot.colorKind = colorKind;
    slot.isLantern = isLantern;
    slot.depth = depth;
    slot.phase = phase;
  }

  pushRipple(
    x: number,
    y: number,
    maxRx: number,
    peakAlpha: number,
    colorKind: KyotoRippleColorKind
  ): void {
    if (this.rippleCount >= MAX_RIPPLE_EVENTS) return;
    const ev = this.rippleQueue[this.rippleCount++];
    ev.x = x;
    ev.y = y;
    ev.maxRx = maxRx;
    ev.peakAlpha = peakAlpha;
    ev.colorKind = colorKind;
  }

  drainRipples(cb: (ev: KyotoRippleEvent) => void): void {
    for (let i = 0; i < this.rippleCount; i++) {
      cb(this.rippleQueue[i]);
    }
    this.rippleCount = 0;
  }

  pushPetalLanding(x: number, y: number, spriteIdx: number, rot: number): void {
    if (this.landingCount >= MAX_LANDING_EVENTS) return;
    const ev = this.landingQueue[this.landingCount++];
    ev.x = x;
    ev.y = y;
    ev.spriteIdx = spriteIdx;
    ev.rot = rot;
  }

  drainPetalLandings(cb: (ev: KyotoPetalLandingEvent) => void): void {
    for (let i = 0; i < this.landingCount; i++) {
      cb(this.landingQueue[i]);
    }
    this.landingCount = 0;
  }
}

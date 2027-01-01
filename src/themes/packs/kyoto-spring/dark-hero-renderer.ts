/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   DARK MODE HERO CANVAS RENDERER — Living Night Environment
   - Coupled to shared KyotoEnvironmentState:
     1. Fireworks (5 types) & 3-depth buoyant Sky Lanterns register directly
        into env.lights -> Water Layer reads unified registry for live synced
        broken wavy reflections!
     2. Sky lanterns drift with real wind acceleration, drag & lagged tilt.
     3. Water wave distortion & shimmer respond smoothly to env.windStrength.
     4. Subtle moonlit night-sakura petals detach from upper-right cherry bough.
   - ZERO per-frame allocations & ZERO `ctx.shadowBlur`.
   ========================================================================== */
import {
  DARK_DISTANT_SHORE_LIGHTS,
  DARK_LOTUS_ANCHORS,
  DARK_TEMPLE_REFLECTION_ANCHORS,
  KYOTO_SCENE_H,
  KYOTO_SCENE_W,
  LAKE_HORIZON_Y,
  type KyotoTierConfig,
  type ViewBoxTransform
} from './config';
import type { KyotoEnvironmentState } from './environment';
import { kyotoSprites } from './sprites';

const TWO_PI = Math.PI * 2;
const MAX_ROCKETS = 4;
const MAX_FW_PARTICLES = 260;
const MAX_BURST_LIGHTS = 6;
const MAX_LANTERNS = 16;
const MAX_RIPPLES = 16;
const MAX_FIREFLIES = 18;
const MAX_SHIMMERS = 24;
const MAX_NIGHT_PETALS = 6;
const TRAIL_LEN = 10;

type FireworkKind = 'chrysanthemum' | 'peony' | 'willow' | 'glitter' | 'grand' | 'distant';

interface FireworkRocket {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  kind: FireworkKind;
  colorIdx: number;
  trailX: Float32Array;
  trailY: Float32Array;
  trailHead: number;
  trailCount: number;
  age: number;
}

interface FireworkParticle {
  active: boolean;
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  drag: number;
  gravity: number;
  life: number;
  maxLife: number;
  size: number;
  colorIdx: number;
  kind: FireworkKind;
  glitterPhase: number;
}

interface BurstLight {
  active: boolean;
  x: number;
  y: number;
  radius: number;
  intensity: number;
  colorKind: 'gold' | 'rose';
}

interface SkyLantern {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  depth: 0 | 1 | 2;
  variant: 0 | 1 | 2;
  age: number;
  maxAge: number;
  phase: number;
  swayAmp: number;
  flickerPhase: number;
  flickerSpeed: number;
  alpha: number;
  tilt: number;
}

interface WaterRipple {
  active: boolean;
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  life: number;
  maxLife: number;
  colorKind: 'gold' | 'rose' | 'moon';
  peakAlpha: number;
}

interface Firefly {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  phase: number;
  blinkPhase: number;
  blinkSpeed: number;
  size: number;
}

interface ShimmerGlint {
  x: number;
  y: number;
  len: number;
  vx: number;
  phase: number;
  speed: number;
  alpha: number;
  warm: boolean;
}

interface NightPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  phase: number;
  size: number;
  alpha: number;
}

const SPARK_HEX = ['#ffe8a8', '#f5a856', '#f4a8be', '#df96d4', '#fff8e2'];

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class DarkHeroRenderer {
  private rng = makeRng(20270101);
  private rockets: FireworkRocket[] = [];
  private particles: FireworkParticle[] = [];
  private burstLights: BurstLight[] = [];
  private lanterns: SkyLantern[] = [];
  private ripples: WaterRipple[] = [];
  private fireflies: Firefly[] = [];
  private shimmers: ShimmerGlint[] = [];
  private nightPetals: NightPetal[] = [];

  private nextMajorLaunch = 0.85;
  private nextDistantLaunch = 3.1;
  private nextRippleSpawn = 0.4;
  private seeded = false;

  constructor() {
    for (let i = 0; i < MAX_ROCKETS; i++) {
      this.rockets.push({
        active: false, x: 0, y: 0, vx: 0, vy: 0, targetY: 90,
        kind: 'chrysanthemum', colorIdx: 0,
        trailX: new Float32Array(TRAIL_LEN),
        trailY: new Float32Array(TRAIL_LEN),
        trailHead: 0, trailCount: 0, age: 0
      });
    }
    for (let i = 0; i < MAX_FW_PARTICLES; i++) {
      this.particles.push({
        active: false, x: 0, y: 0, prevX: 0, prevY: 0, vx: 0, vy: 0,
        drag: 0.96, gravity: 24, life: 0, maxLife: 1.8, size: 1.6,
        colorIdx: 0, kind: 'chrysanthemum', glitterPhase: 0
      });
    }
    for (let i = 0; i < MAX_BURST_LIGHTS; i++) {
      this.burstLights.push({ active: false, x: 0, y: 0, radius: 40, intensity: 0, colorKind: 'gold' });
    }
    for (let i = 0; i < MAX_LANTERNS; i++) {
      this.lanterns.push({
        active: false, x: 0, y: 0, vx: 0, vy: -8, scale: 0.6,
        depth: 1, variant: (i % 3) as 0 | 1 | 2, age: 0, maxAge: 18, phase: 0, swayAmp: 12,
        flickerPhase: 0, flickerSpeed: 3, alpha: 0, tilt: 0
      });
    }
    for (let i = 0; i < MAX_RIPPLES; i++) {
      this.ripples.push({
        active: false, x: 0, y: 0, rx: 4, maxRx: 34, life: 0, maxLife: 4,
        colorKind: 'gold', peakAlpha: 0.4
      });
    }
    for (let i = 0; i < MAX_FIREFLIES; i++) {
      this.fireflies.push({
        baseX: 0, baseY: 0, x: 0, y: 0, ampX: 16, ampY: 9,
        freqX: 0.5, freqY: 0.7, phase: 0, blinkPhase: 0, blinkSpeed: 1.6, size: 9
      });
    }
    for (let i = 0; i < MAX_SHIMMERS; i++) {
      this.shimmers.push({
        x: 0, y: 0, len: 18, vx: 3, phase: 0, speed: 1.4, alpha: 0.3, warm: true
      });
    }
    for (let i = 0; i < MAX_NIGHT_PETALS; i++) {
      this.nightPetals.push({
        x: 1120 + i * 38, y: 78 + (i % 3) * 28, vx: -10, vy: 8,
        rot: i * 1.1, vRot: 1.1, phase: i * 1.5, size: 6.5, alpha: 0.62
      });
    }
  }

  ensureSeeded(tier: KyotoTierConfig['dark']): void {
    if (this.seeded) return;
    this.seeded = true;
    kyotoSprites.ensureDark();
    kyotoSprites.ensureLight(); // reuse painted petal sprites softly in night sky

    // Stratified 15-slot festival distribution (5 far, 7 mid, 3 near — balanced open sky!)
    const initialSlots: Array<[0 | 1 | 2, number, number]> = [
      [0, 500, 148], [0, 648, 96],  [0, 818, 158], [0, 1024, 114], [0, 1218, 146],
      [1, 560, 182], [1, 696, 124], [1, 822, 178], [1, 938, 122],  [1, 1058, 154], [1, 1188, 118], [1, 1304, 176],
      [2, 628, 198], [2, 892, 188], [2, 1254, 182]
    ];
    for (let i = 0; i < this.lanterns.length; i++) {
      const [depth, x, y] = initialSlots[i % initialSlots.length];
      this.spawnLantern(this.lanterns[i], depth, x, y, true, (i % 3) as 0 | 1 | 2);
    }

    for (let i = 0; i < this.fireflies.length; i++) {
      const f = this.fireflies[i];
      const onLeft = i < 4;
      f.baseX = onLeft ? 60 + this.rng() * 190 : 480 + this.rng() * 780;
      f.baseY = onLeft ? 280 + this.rng() * 105 : 225 + this.rng() * 145;
      f.x = f.baseX;
      f.y = f.baseY;
      f.ampX = 12 + this.rng() * 20;
      f.ampY = 6 + this.rng() * 12;
      f.freqX = 0.35 + this.rng() * 0.42;
      f.freqY = 0.45 + this.rng() * 0.55;
      f.phase = this.rng() * TWO_PI;
      f.blinkPhase = this.rng() * TWO_PI;
      f.blinkSpeed = 1.1 + this.rng() * 1.4;
      f.size = 7 + this.rng() * 6;
    }

    for (let i = 0; i < this.shimmers.length; i++) {
      const s = this.shimmers[i];
      s.x = 60 + this.rng() * 1180;
      s.y = 266 + this.rng() * 142;
      s.len = 12 + this.rng() * 26;
      s.vx = (this.rng() < 0.5 ? 1 : -1) * (2.5 + this.rng() * 4.5);
      s.phase = this.rng() * TWO_PI;
      s.speed = 1.2 + this.rng() * 1.8;
      s.alpha = 0.16 + this.rng() * 0.24;
      s.warm = s.x > 520 || this.rng() < 0.28;
    }

    const count = Math.min(tier.maxRipples, 5);
    for (let i = 0; i < count; i++) {
      const anchor = DARK_LOTUS_ANCHORS[i % DARK_LOTUS_ANCHORS.length];
      this.spawnRipple(anchor[0], anchor[1] + 5 * anchor[2], 32 * anchor[2], 'gold', 0.42, true);
    }

    this.launchRocket(false);
    this.launchRocket(true);
    this.nextMajorLaunch = 0.45;
    this.nextDistantLaunch = 2.6;
  }

  private spawnLantern(
    lt: SkyLantern,
    depth: 0 | 1 | 2,
    fixedX?: number,
    fixedY?: number,
    preWarmed = false,
    forcedVariant?: 0 | 1 | 2
  ): void {
    lt.active = true;
    lt.depth = depth;
    lt.variant = typeof forcedVariant === 'number'
      ? forcedVariant
      : (Math.floor(this.rng() * 3) as 0 | 1 | 2);
    lt.x = typeof fixedX === 'number'
      ? fixedX
      : (depth === 0 ? 420 + this.rng() * 900 : depth === 1 ? 520 + this.rng() * 820 : 580 + this.rng() * 720);
    lt.y = typeof fixedY === 'number' ? fixedY : 235 + this.rng() * 28;
    lt.vx = (this.rng() - 0.5) * 4.5;

    if (depth === 0) {
      // Far: 44x58 sprite * 0.46-0.64 -> drawW 20-28 (visible body ~12-16px!)
      lt.scale = 0.46 + this.rng() * 0.18;
      lt.vy = -(4.4 + this.rng() * 3.0);
      lt.maxAge = 22 + this.rng() * 6;
      lt.swayAmp = 5 + this.rng() * 6;
    } else if (depth === 1) {
      // Mid: 68x90 sprite * 0.56-0.74 -> drawW 38-50 (visible body ~22-29px!)
      lt.scale = 0.56 + this.rng() * 0.18;
      lt.vy = -(6.4 + this.rng() * 3.2);
      lt.maxAge = 18 + this.rng() * 5;
      lt.swayAmp = 8 + this.rng() * 8;
    } else {
      // Near: 96x128 sprite * 0.58-0.74 -> drawW 56-71 (visible body ~32-41px!)
      lt.scale = 0.58 + this.rng() * 0.16;
      lt.vy = -(8.2 + this.rng() * 3.2);
      lt.maxAge = 15 + this.rng() * 4;
      lt.swayAmp = 11 + this.rng() * 9;
    }

    lt.age = preWarmed ? lt.maxAge * (0.20 + this.rng() * 0.42) : 0;
    lt.phase = this.rng() * TWO_PI;
    lt.flickerPhase = this.rng() * TWO_PI;
    lt.flickerSpeed = 2.4 + this.rng() * 2.1;
    lt.alpha = preWarmed ? 0.88 : 0;
    lt.tilt = 0;
  }

  private spawnRipple(
    x: number,
    y: number,
    maxRx: number,
    colorKind: 'gold' | 'rose' | 'moon',
    peakAlpha: number,
    preWarmed = false
  ): void {
    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i];
      if (!rp.active) {
        rp.active = true;
        rp.x = x;
        rp.y = y;
        rp.maxRx = maxRx;
        rp.maxLife = 3.2 + this.rng() * 2.4;
        rp.life = preWarmed ? rp.maxLife * this.rng() * 0.7 : 0;
        rp.rx = 4 + (rp.life / rp.maxLife) * maxRx;
        rp.colorKind = colorKind;
        rp.peakAlpha = peakAlpha;
        return;
      }
    }
  }

  private launchRocket(distant = false): void {
    for (let i = 0; i < this.rockets.length; i++) {
      const rk = this.rockets[i];
      if (rk.active) continue;

      rk.active = true;
      if (distant) {
        rk.kind = 'distant';
        rk.x = this.rng() < 0.55 ? 460 + this.rng() * 320 : 940 + this.rng() * 180;
        rk.targetY = 64 + this.rng() * 62;
        rk.colorIdx = this.rng() < 0.55 ? 0 : 2;
      } else {
        const roll = this.rng();
        // 3-Tier Hanabi hierarchy: Medium Aerial (chrysanthemum/peony/willow/glitter) + Large Foreground Grand Brocade (22%)
        rk.kind =
          roll < 0.22 ? 'grand'
          : roll < 0.48 ? 'chrysanthemum'
          : roll < 0.68 ? 'peony'
          : roll < 0.86 ? 'willow'
          : 'glitter';
        // Clear open sky above temple & left of upper-right cherry bough overhang!
        rk.x = rk.kind === 'grand' ? 680 + this.rng() * 340 : 610 + this.rng() * 450;
        rk.targetY = rk.kind === 'grand' ? 46 + this.rng() * 44 : 56 + this.rng() * 66;
        rk.colorIdx =
          rk.kind === 'grand' ? (this.rng() < 0.65 ? 0 : 1)
          : rk.kind === 'peony' ? (this.rng() < 0.68 ? 2 : 3)
          : rk.kind === 'glitter' ? 0
          : (this.rng() < 0.7 ? 0 : 1);
      }

      rk.y = 248;
      const distY = rk.y - rk.targetY;
      const flightSec = distant ? 0.88 + this.rng() * 0.24 : 0.62 + this.rng() * 0.22;
      rk.vx = (this.rng() - 0.5) * 32;
      rk.vy = -(distY / flightSec) - 24;
      rk.trailHead = 0;
      rk.trailCount = 0;
      rk.age = 0;
      return;
    }
  }

  private explodeRocket(rk: FireworkRocket, maxParticlesPerBurst: number): void {
    const isDistant = rk.kind === 'distant';
    const isGrand = rk.kind === 'grand';
    const count = isDistant
      ? Math.max(18, Math.round(maxParticlesPerBurst * 0.44))
      : isGrand
        ? Math.min(82, Math.round(maxParticlesPerBurst * 1.28))
        : Math.max(44, maxParticlesPerBurst - Math.floor(this.rng() * 10));

    for (let i = 0; i < this.burstLights.length; i++) {
      const l = this.burstLights[i];
      if (!l.active || l.intensity < 0.08) {
        l.active = true;
        l.x = rk.x;
        l.y = rk.y;
        l.radius = isDistant ? 62 : isGrand ? 176 : rk.kind === 'willow' ? 142 : rk.kind === 'chrysanthemum' ? 136 : 118;
        l.intensity = isDistant ? 0.68 : 1.0;
        l.colorKind = rk.colorIdx === 2 || rk.colorIdx === 3 ? 'rose' : 'gold';
        break;
      }
    }

    this.spawnRipple(
      rk.x,
      276 + this.rng() * 34,
      isDistant ? 28 : 54,
      rk.colorIdx === 2 || rk.colorIdx === 3 ? 'rose' : 'gold',
      isDistant ? 0.28 : 0.46
    );

    let spawned = 0;
    for (let i = 0; i < this.particles.length && spawned < count; i++) {
      const p = this.particles[i];
      if (p.active) continue;

      const angle = (spawned / count) * TWO_PI + (this.rng() - 0.5) * 0.14;
      const dualRing = rk.kind === 'chrysanthemum' && spawned % 3 === 0;
      const ringBias = dualRing ? 0.56 : 0.92 + this.rng() * 0.16;
      let speed = 0;
      let drag = 0.96;
      let gravity = 24;
      let maxLife = 2.0;
      let size = 1.9;
      let colorIdx = rk.colorIdx;

      if (rk.kind === 'grand') {
        // Large foreground multi-ring brocade/kamuro with outer willow drape & inner pearl ring
        const innerRing = spawned % 4 === 0;
        const midRing = spawned % 4 === 1;
        const ringScale = innerRing ? 0.44 : midRing ? 0.78 : 1.14 + this.rng() * 0.16;
        speed = (96 + this.rng() * 52) * ringScale;
        drag = innerRing ? 0.952 : 0.964;
        gravity = innerRing ? 18 : 38;
        maxLife = innerRing ? 1.85 + this.rng() * 0.45 : 2.65 + this.rng() * 0.65;
        size = innerRing ? 2.1 : 2.6 + this.rng() * 1.0;
        colorIdx = innerRing ? 4 : (spawned % 3 === 0 ? 1 : 0);
      } else if (rk.kind === 'chrysanthemum') {
        speed = (84 + this.rng() * 54) * ringBias;
        drag = 0.966;
        gravity = 24;
        maxLife = 2.0 + this.rng() * 0.7;
        size = dualRing ? 2.1 : 2.3 + this.rng() * 0.85;
        colorIdx = dualRing ? 4 : rk.colorIdx;
      } else if (rk.kind === 'peony') {
        speed = (72 + this.rng() * 46) * (0.52 + this.rng() * 0.52);
        drag = 0.948;
        gravity = 20;
        maxLife = 1.85 + this.rng() * 0.65;
        size = 2.6 + this.rng() * 1.05;
        colorIdx = spawned % 5 === 0 ? 4 : (spawned % 2 === 0 ? 2 : 3);
      } else if (rk.kind === 'willow') {
        speed = (62 + this.rng() * 46) * ringBias;
        drag = 0.958;
        gravity = 46;
        maxLife = 2.6 + this.rng() * 0.7;
        size = 1.9 + this.rng() * 0.75;
        colorIdx = spawned % 4 === 0 ? 4 : spawned % 2 === 0 ? 0 : 1;
      } else if (rk.kind === 'glitter') {
        speed = (74 + this.rng() * 42) * (0.64 + this.rng() * 0.44);
        drag = 0.952;
        gravity = 22;
        maxLife = 2.1 + this.rng() * 0.65;
        size = 2.2 + this.rng() * 0.9;
        colorIdx = spawned % 3 === 0 ? 3 : spawned % 2 === 0 ? 0 : 4;
      } else {
        speed = (42 + this.rng() * 26) * ringBias;
        drag = 0.955;
        gravity = 16;
        maxLife = 1.5 + this.rng() * 0.5;
        size = 1.6 + this.rng() * 0.6;
      }

      p.active = true;
      p.x = rk.x;
      p.y = rk.y;
      p.prevX = rk.x;
      p.prevY = rk.y;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.drag = drag;
      p.gravity = gravity;
      p.life = 0;
      p.maxLife = maxLife;
      p.size = size + 0.55;
      p.colorIdx = colorIdx;
      p.kind = rk.kind;
      p.glitterPhase = this.rng() * TWO_PI;
      spawned++;
    }
  }

  update(dt: number, tier: KyotoTierConfig['dark'], env: KyotoEnvironmentState): void {
    this.ensureSeeded(tier);

    // 1. Grand asynchronous Hanabi festival pacing (3.4–6.2s, 25% twin salvo)
    this.nextMajorLaunch -= dt;
    if (this.nextMajorLaunch <= 0) {
      this.launchRocket(false);
      this.nextMajorLaunch = this.rng() < 0.28 ? 0.55 + this.rng() * 0.40 : (this.rng() < 0.30 ? 5.6 + this.rng() * 2.4 : 3.2 + this.rng() * 2.4);
    }
    this.nextDistantLaunch -= dt;
    if (this.nextDistantLaunch <= 0) {
      this.launchRocket(true);
      this.nextDistantLaunch = 4.8 + this.rng() * 3.0;
    }

    // 2. Rockets + gentle wind drift
    for (let i = 0; i < this.rockets.length; i++) {
      const rk = this.rockets[i];
      if (!rk.active) continue;
      rk.age += dt;
      rk.trailX[rk.trailHead] = rk.x;
      rk.trailY[rk.trailHead] = rk.y;
      rk.trailHead = (rk.trailHead + 1) % TRAIL_LEN;
      if (rk.trailCount < TRAIL_LEN) rk.trailCount++;

      rk.vx += env.windAtX(rk.x, true) * 0.22 * dt;
      rk.vy += 42 * dt;
      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;

      if (rk.y <= rk.targetY || rk.vy >= 10 || rk.age > 1.8) {
        rk.active = false;
        this.explodeRocket(rk, tier.maxFireworkParticles);
      }
    }

    // 3. Firework sparks with wind & drag
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        continue;
      }
      p.prevX = p.x;
      p.prevY = p.y;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx = p.vx * damp + env.windAtX(p.x, true) * 0.14 * dt;
      p.vy = p.vy * damp + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    // 4. Register active burst lights into unified environment registry!
    for (let i = 0; i < this.burstLights.length; i++) {
      const l = this.burstLights[i];
      if (!l.active) continue;
      l.intensity -= dt * 0.56;
      l.radius += dt * 16;
      if (l.intensity <= 0.01) {
        l.active = false;
        l.intensity = 0;
        continue;
      }
      env.registerLight(l.x, l.y, l.radius, l.intensity, l.colorKind, false, 1, 0);
    }

    // 5. Buoyant 3-depth sky lanterns with subtle choreographed festival wave
    const activeMax = tier.maxLanterns;
    const festivalWave = 0.5 + 0.5 * Math.sin(env.elapsed * 0.14);
    for (let i = 0; i < this.lanterns.length; i++) {
      const lt = this.lanterns[i];
      if (i >= activeMax) {
        lt.active = false;
        continue;
      }
      const wantedDepth: 0 | 1 | 2 = i < 5 ? 0 : i < 12 ? 1 : 2;
      if (!lt.active) {
        this.spawnLantern(lt, wantedDepth);
      }
      lt.age += dt;
      lt.phase += dt * 0.85;
      lt.flickerPhase += dt * lt.flickerSpeed;

      const targetVx = env.windAtX(lt.x, true) * (0.45 + lt.depth * 0.25) + Math.cos(lt.phase) * lt.swayAmp * 0.48;
      lt.vx += (targetVx - lt.vx) * Math.min(1, dt * 1.4);
      lt.x += lt.vx * dt;
      lt.y += lt.vy * (0.90 + festivalWave * 0.22) * dt;

      const targetTilt = Math.max(-0.15, Math.min(0.15, lt.vx * 0.011));
      lt.tilt += (targetTilt - lt.tilt) * Math.min(1, dt * 2.6);

      const t = lt.age / lt.maxAge;
      const fadeIn = t < 0.14 ? t / 0.14 : 1;
      const fadeOut = t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
      const depthAlpha = lt.depth === 0 ? 0.72 : lt.depth === 1 ? 0.92 : 0.98;
      const leftAtten = lt.x < 460 ? 0.52 : 1.0;
      const flicker = 0.88 + 0.12 * Math.sin(lt.flickerPhase) * Math.cos(lt.flickerPhase * 0.57);
      lt.alpha = fadeIn * fadeOut * depthAlpha * leftAtten * flicker;

      if (lt.depth >= 1) {
        const altFactor = Math.max(0.32, 1 - Math.max(0, 220 - lt.y) / 290);
        env.registerLight(lt.x, lt.y, 20 + lt.scale * 34, lt.alpha * altFactor, lt.variant === 2 ? 'rose' : 'gold', true, lt.depth, lt.phase);
      }

      if (lt.age >= lt.maxAge || lt.y < -42) {
        this.spawnLantern(lt, wantedDepth);
      }
    }

    // 6. Subtle moonlit night sakura petals detaching from upper-right cherry bough
    for (let i = 0; i < this.nightPetals.length; i++) {
      const np = this.nightPetals[i];
      np.phase += dt * 1.3;
      const windX = env.windAtX(np.x, true) * 0.9 - 6;
      np.vx += (windX + Math.sin(np.phase) * 7 - np.vx) * Math.min(1, dt * 1.6);
      np.x += np.vx * dt;
      np.y += (np.vy + Math.cos(np.phase) * 3) * dt;
      np.rot += np.vRot * dt;
      if (np.y > 246 || np.x < 780) {
        np.x = 1090 + this.rng() * 290;
        np.y = 42 + this.rng() * 44;
        np.vy = 7 + this.rng() * 6;
      }
    }

    // 7. Staggered ripples
    this.nextRippleSpawn -= dt;
    if (this.nextRippleSpawn <= 0) {
      this.nextRippleSpawn = 0.55 + this.rng() * 0.85;
      if (this.rng() < 0.65) {
        const anchor = DARK_LOTUS_ANCHORS[Math.floor(this.rng() * DARK_LOTUS_ANCHORS.length)];
        this.spawnRipple(
          anchor[0] + (this.rng() - 0.5) * 14,
          anchor[1] + 5 * anchor[2],
          26 * anchor[2] + this.rng() * 14,
          'gold',
          0.38
        );
      } else {
        this.spawnRipple(
          140 + this.rng() * 680,
          282 + this.rng() * 116,
          24 + this.rng() * 26,
          this.rng() < 0.55 ? 'moon' : 'gold',
          0.26
        );
      }
    }

    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i];
      if (!rp.active) continue;
      rp.life += dt;
      if (rp.life >= rp.maxLife) {
        rp.active = false;
        continue;
      }
      rp.rx = 5 + Math.pow(rp.life / rp.maxLife, 0.78) * rp.maxRx;
    }

    // 8. Fireflies & shimmer glints
    const ffMax = tier.maxFireflies;
    for (let i = 0; i < ffMax && i < this.fireflies.length; i++) {
      const f = this.fireflies[i];
      f.phase += dt * f.freqX;
      f.blinkPhase += dt * f.blinkSpeed;
      f.x = f.baseX + Math.sin(f.phase) * f.ampX;
      f.y = f.baseY + Math.cos(f.phase * (f.freqY / f.freqX)) * f.ampY;
    }

    const smMax = tier.maxShimmerGlints;
    for (let i = 0; i < smMax && i < this.shimmers.length; i++) {
      const s = this.shimmers[i];
      s.phase += dt * s.speed;
      s.x += (s.vx + env.baseWindX * 0.15) * dt;
      if (s.x < 20) s.x = 1280;
      if (s.x > 1300) s.x = 40;
    }
  }

  renderSky(
    ctx: CanvasRenderingContext2D,
    tr: ViewBoxTransform,
    tier: KyotoTierConfig['dark'],
    env: KyotoEnvironmentState
  ): void {
    kyotoSprites.ensureDark();
    const elapsed = env.elapsed;

    ctx.save();
    ctx.translate(tr.offsetX, tr.offsetY);
    ctx.scale(tr.scale, tr.scale);
    ctx.beginPath();
    ctx.rect(0, 0, KYOTO_SCENE_W, LAKE_HORIZON_Y + 2);
    ctx.clip();

    this.drawLanternsByDepth(ctx, 0, tier.maxLanterns);

    // Firework ambient glow halos from unified light registry
    for (let i = 0; i < env.lightCount; i++) {
      const l = env.lights[i];
      if (!l.active || l.isLantern || l.intensity <= 0.04) continue;
      const sprite = l.colorKind === 'rose' ? kyotoSprites.sparkGlows[2] : kyotoSprites.sparkGlows[0];
      if (!sprite) continue;
      ctx.globalAlpha = l.intensity * 0.24;
      const d = l.radius * 2.2;
      ctx.drawImage(sprite, l.x - d * 0.5, l.y - d * 0.5, d, d);
    }

    // Rockets & launch trails
    for (let i = 0; i < this.rockets.length; i++) {
      const rk = this.rockets[i];
      if (!rk.active) continue;
      if (rk.trailCount > 1) {
        ctx.lineCap = 'round';
        for (let k = 1; k < rk.trailCount; k++) {
          const idx0 = (rk.trailHead - k - 1 + TRAIL_LEN * 2) % TRAIL_LEN;
          const idx1 = (rk.trailHead - k + TRAIL_LEN * 2) % TRAIL_LEN;
          const frac = 1 - k / rk.trailCount;
          ctx.globalAlpha = frac * 0.72;
          ctx.strokeStyle = '#ffdf9a';
          ctx.lineWidth = frac * (rk.kind === 'distant' ? 1.1 : 1.7);
          ctx.beginPath();
          ctx.moveTo(rk.trailX[idx0], rk.trailY[idx0]);
          ctx.lineTo(rk.trailX[idx1], rk.trailY[idx1]);
          ctx.stroke();
        }
      }
      const headSp = kyotoSprites.sparkGlows[4];
      if (headSp) {
        ctx.globalAlpha = 0.96;
        const sz = rk.kind === 'distant' ? 8 : 13;
        ctx.drawImage(headSp, rk.x - sz * 0.5, rk.y - sz * 0.5, sz, sz);
      }
    }

    // Firework burst particles
    ctx.lineCap = 'round';
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      const t = p.life / p.maxLife;
      const fade = Math.pow(1 - t, 1.35);
      let twinkle = 1;
      if (p.kind === 'glitter' || p.kind === 'willow') {
        twinkle = t > 0.42 ? 0.38 + 0.62 * Math.abs(Math.sin(elapsed * 18 + p.glitterPhase)) : 1;
      }
      const a = fade * twinkle * (p.kind === 'distant' ? 0.68 : 0.95);
      if (a <= 0.02) continue;

      const dx = p.x - p.prevX;
      const dy = p.y - p.prevY;
      const trailMul = p.kind === 'willow' ? 6.4 : p.kind === 'chrysanthemum' ? 4.6 : 2.8;
      ctx.globalAlpha = a * 0.82;
      ctx.strokeStyle = SPARK_HEX[p.colorIdx] || '#ffe8a8';
      ctx.lineWidth = Math.max(0.85, p.size * (1 - t * 0.42));
      ctx.beginPath();
      ctx.moveTo(p.x - dx * trailMul, p.y - dy * trailMul);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      const sp = kyotoSprites.sparkGlows[p.colorIdx] || kyotoSprites.sparkGlows[0];
      if (sp) {
        const gs = (p.size * 5.2) * (1 - t * 0.28);
        ctx.globalAlpha = a * 0.90;
        ctx.drawImage(sp, p.x - gs * 0.5, p.y - gs * 0.5, gs, gs);
      }
    }

    // Midground sky lanterns
    this.drawLanternsByDepth(ctx, 1, tier.maxLanterns);

    // Subtle moonlit drifting night petals
    const petalSp = kyotoSprites.sakuraPetals[1];
    if (petalSp) {
      for (let i = 0; i < this.nightPetals.length; i++) {
        const np = this.nightPetals[i];
        ctx.save();
        ctx.globalAlpha = np.alpha;
        ctx.translate(np.x, np.y);
        ctx.rotate(np.rot);
        ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(np.phase * 1.4)));
        ctx.drawImage(petalSp, -np.size * 0.5, -np.size * 0.5, np.size, np.size);
        ctx.restore();
      }
    }

    // Distant left-shore warm lantern flickers
    const shoreGlow = kyotoSprites.sparkGlows[1];
    if (shoreGlow) {
      for (let i = 0; i < DARK_DISTANT_SHORE_LIGHTS.length; i++) {
        const [sx, sy, str] = DARK_DISTANT_SHORE_LIGHTS[i];
        const pulse = 0.68 + 0.32 * Math.sin(elapsed * 2.1 + i * 1.9);
        ctx.globalAlpha = str * pulse * 0.65;
        ctx.drawImage(shoreGlow, sx - 6, sy - 6, 12, 12);
      }
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  renderWater(
    ctx: CanvasRenderingContext2D,
    tr: ViewBoxTransform,
    tier: KyotoTierConfig['dark'],
    env: KyotoEnvironmentState
  ): void {
    kyotoSprites.ensureDark();
    const elapsed = env.elapsed;
    const waveMul = 1 + env.windStrength * 0.55;

    ctx.save();
    ctx.translate(tr.offsetX, tr.offsetY);
    ctx.scale(tr.scale, tr.scale);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, LAKE_HORIZON_Y, KYOTO_SCENE_W, KYOTO_SCENE_H - LAKE_HORIZON_Y);
    ctx.clip();

    const goldHalo = kyotoSprites.waterHaloGold;
    const roseHalo = kyotoSprites.waterHaloRose;
    const indigoHalo = kyotoSprites.waterHaloIndigo;

    if (indigoHalo) {
      const mPulse = 0.52 + 0.14 * Math.sin(elapsed * 0.9);
      ctx.globalAlpha = mPulse;
      ctx.drawImage(indigoHalo, 110, 272, 420, 74);
      ctx.globalAlpha = mPulse * 0.72;
      ctx.drawImage(indigoHalo, 220, 326, 360, 68);
    }

    if (goldHalo) {
      ctx.globalAlpha = 0.36 + 0.08 * Math.sin(elapsed * 1.6);
      ctx.drawImage(goldHalo, 680, 266, 560, 72);
      for (let i = 0; i < DARK_LOTUS_ANCHORS.length; i++) {
        const [lx, ly, ls] = DARK_LOTUS_ANCHORS[i];
        const pulse = 0.42 + 0.16 * Math.sin(elapsed * 2.2 + i * 1.3);
        ctx.globalAlpha = pulse;
        ctx.drawImage(goldHalo, lx - 40 * ls, ly - 2 * ls, 80 * ls, 26 * ls);
        if (roseHalo) {
          ctx.globalAlpha = pulse * 0.52;
          ctx.drawImage(roseHalo, lx - 30 * ls, ly + 1 * ls, 60 * ls, 18 * ls);
        }
      }
    }

    // Animated temple & Chochin reflections (wave amplitude reacts to wind!)
    ctx.lineCap = 'round';
    for (let i = 0; i < DARK_TEMPLE_REFLECTION_ANCHORS.length; i++) {
      const a = DARK_TEMPLE_REFLECTION_ANCHORS[i];
      ctx.strokeStyle = a.color;
      const breath = 0.80 + 0.20 * Math.sin(elapsed * 2.1 + a.phase);
      for (let t = 0; t < a.tiers; t++) {
        const ratio = t / Math.max(1, a.tiers - 1);
        const y = 278 + t * 8.4;
        const wave = Math.sin(elapsed * 2.4 + t * 1.5 + a.phase) * (3.5 + ratio * 4.5) * waveMul;
        const w = a.baseW * (1 - ratio * 0.36) * (0.82 + 0.22 * Math.sin(elapsed * 1.8 + t * 2.1 + a.phase));
        ctx.globalAlpha = a.strength * (1 - ratio * 0.58) * breath;
        ctx.lineWidth = Math.max(1.1, 3.0 - ratio * 1.5);
        ctx.beginPath();
        ctx.moveTo(a.x - w * 0.5 + wave, y);
        ctx.quadraticCurveTo(a.x + wave * 0.3, y + 1.2, a.x + w * 0.5 + wave, y);
        ctx.stroke();
      }
    }

    for (let i = 0; i < DARK_DISTANT_SHORE_LIGHTS.length; i++) {
      const [sx, , str] = DARK_DISTANT_SHORE_LIGHTS[i];
      const wave = Math.sin(elapsed * 1.9 + i * 2.1) * 2.5 * waveMul;
      ctx.strokeStyle = '#e8b468';
      ctx.globalAlpha = str * 0.32;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx - 5 + wave, 264);
      ctx.lineTo(sx + 5 + wave, 264);
      ctx.stroke();
      ctx.globalAlpha = str * 0.18;
      ctx.beginPath();
      ctx.moveTo(sx - 3 - wave, 272);
      ctx.lineTo(sx + 3 - wave, 272);
      ctx.stroke();
    }

    // Unified Light Registry reflections (both Sky Lanterns & Fireworks!)
    for (let i = 0; i < env.lightCount; i++) {
      const l = env.lights[i];
      if (!l.active || l.intensity <= 0.04) continue;

      if (l.isLantern) {
        const strength = l.intensity * (l.depth === 0 ? 0.30 : l.depth === 1 ? 0.46 : 0.62);
        const startY = 264 + (l.depth === 2 ? 12 : 4);
        const bands = l.depth === 2 ? 7 : 5;
        if (goldHalo) {
          ctx.globalAlpha = strength * 0.48;
          ctx.drawImage(goldHalo, l.x - l.radius * 1.4, startY - 6, l.radius * 2.8, 36 + l.depth * 14);
        }
        ctx.strokeStyle = '#ffce72';
        for (let b = 0; b < bands; b++) {
          const bf = b / bands;
          const y = startY + b * (9 + l.depth * 1.8);
          const wave = Math.sin(elapsed * 2.6 + b * 1.7 + l.phase) * (3 + bf * 5) * waveMul;
          const bw = l.radius * (1 - bf * 0.38) * (0.76 + 0.3 * Math.sin(b * 2.4 + elapsed * 2));
          ctx.globalAlpha = strength * (1 - bf * 0.64);
          ctx.lineWidth = Math.max(1.0, 2.4 - bf * 1.1);
          ctx.beginPath();
          ctx.moveTo(l.x - bw * 0.5 + wave, y);
          ctx.lineTo(l.x + bw * 0.5 + wave, y);
          ctx.stroke();
        }
      } else {
        const halo = l.colorKind === 'rose' ? roseHalo : goldHalo;
        const colHex = l.colorKind === 'rose' ? '#f5a8c0' : '#ffdf92';
        if (halo) {
          ctx.globalAlpha = l.intensity * 0.54;
          const hw = l.radius * 3.1;
          ctx.drawImage(halo, l.x - hw * 0.5, 258, hw, 108);
        }
        ctx.strokeStyle = colHex;
        for (let b = 0; b < 9; b++) {
          const bf = b / 8;
          const y = 266 + b * 12.5;
          const wave = Math.sin(elapsed * 4.2 + b * 1.8 + l.x * 0.03) * (6 + bf * 12) * waveMul;
          const bw = (l.radius * 1.45) * (1 - bf * 0.35) * (0.70 + 0.35 * Math.cos(b * 2.3 + elapsed * 3.2));
          ctx.globalAlpha = l.intensity * (1 - bf * 0.58) * 0.68;
          ctx.lineWidth = Math.max(1.2, 3.2 - bf * 1.6);
          ctx.beginPath();
          ctx.moveTo(l.x - bw * 0.5 + wave, y);
          ctx.quadraticCurveTo(l.x + wave * 0.3, y + 1.6, l.x + bw * 0.5 + wave, y);
          ctx.stroke();
        }
      }
    }

    // Staggered organic ripples
    for (let i = 0; i < this.ripples.length; i++) {
      const rp = this.ripples[i];
      if (!rp.active) continue;
      const prog = rp.life / rp.maxLife;
      const alpha = Math.sin(prog * Math.PI) * rp.peakAlpha;
      if (alpha <= 0.02) continue;
      const ry = rp.rx * 0.28;
      ctx.strokeStyle = rp.colorKind === 'rose' ? '#f0b6c8' : rp.colorKind === 'moon' ? '#92b2e0' : '#f4cc84';
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.05 - prog * 0.45;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.rx, ry, 0, 0.12 * Math.PI, 0.92 * Math.PI);
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.58;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.rx * 0.92, ry * 0.92, 0, 1.18 * Math.PI, 1.84 * Math.PI);
      ctx.stroke();
    }

    // Shimmer glints
    const smMax = tier.maxShimmerGlints;
    for (let i = 0; i < smMax && i < this.shimmers.length; i++) {
      const s = this.shimmers[i];
      const pulse = 0.25 + 0.75 * Math.sin(s.phase) * Math.sin(s.phase);
      ctx.globalAlpha = s.alpha * pulse;
      ctx.strokeStyle = s.warm ? '#ffdf96' : '#a8c2f0';
      ctx.lineWidth = s.y > 330 ? 1.4 : 0.95;
      ctx.beginPath();
      ctx.moveTo(s.x - s.len * 0.5, s.y);
      ctx.lineTo(s.x + s.len * 0.5, s.y);
      ctx.stroke();
    }

    ctx.restore();

    // Unclipped near-depth lanterns & fireflies
    this.drawLanternsByDepth(ctx, 2, tier.maxLanterns);

    const ffSp = kyotoSprites.fireflyGlow;
    if (ffSp) {
      const ffMax = tier.maxFireflies;
      for (let i = 0; i < ffMax && i < this.fireflies.length; i++) {
        const f = this.fireflies[i];
        const glow = 0.24 + 0.76 * (0.5 + 0.5 * Math.sin(f.blinkPhase));
        ctx.globalAlpha = glow * 0.88;
        ctx.drawImage(ffSp, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  private drawLanternsByDepth(ctx: CanvasRenderingContext2D, depth: 0 | 1 | 2, maxLanterns: number): void {
    for (let i = 0; i < maxLanterns && i < this.lanterns.length; i++) {
      const lt = this.lanterns[i];
      if (!lt.active || lt.depth !== depth || lt.alpha <= 0.02) continue;
      const sp = kyotoSprites.skyLanterns[depth * 3 + lt.variant] || kyotoSprites.skyLanterns[depth];
      if (!sp) continue;
      const altShrink = 1 - Math.max(0, 240 - lt.y) / 280 * 0.16;
      const drawW = sp.width * lt.scale * altShrink;
      const drawH = sp.height * lt.scale * altShrink;
      ctx.save();
      ctx.globalAlpha = lt.alpha;
      ctx.translate(lt.x, lt.y);
      ctx.rotate(lt.tilt);
      ctx.drawImage(sp, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      ctx.restore();
    }
  }

  getActiveActorSummary(): { lanterns: number; fireworkParticles: number } {
    let lanterns = 0;
    let fireworkParticles = 0;
    for (let i = 0; i < this.lanterns.length; i++) if (this.lanterns[i].active) lanterns++;
    for (let i = 0; i < this.particles.length; i++) if (this.particles[i].active) fireworkParticles++;
    return { lanterns, fireworkParticles };
  }
}

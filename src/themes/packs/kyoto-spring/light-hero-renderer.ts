/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   LIGHT MODE HERO CANVAS RENDERER — Living Spring Ecosystem
   - Coupled to shared KyotoEnvironmentState (wind, gusts, causal events):
     1. Gust waves physically shake sakura petals loose from exact branches
     2. Airborne petals land on stream -> spawn ripple + floating surface petal
     3. Organic waypoint-steering Koi (turn-rate inertia + tail-flick ripples)
     4. Blossom-seeking painted butterflies riding light spring breeze
     5. Dart-and-hover dragonflies occasionally skimming stream for ripples
     6. Underwater caustics, shimmer, mist, distant birds & sunlit pollen
   - ZERO per-frame allocations & ZERO `ctx.shadowBlur`.
   ========================================================================== */
import {
  KYOTO_SCENE_H,
  KYOTO_SCENE_W,
  LIGHT_BRIDGE_REFLECTION_BOUNDS,
  LIGHT_PETAL_SPAWN_ZONES,
  LIGHT_STREAM_PATH_D,
  type KyotoTierConfig,
  type ViewBoxTransform
} from './config';
import type { KyotoEnvironmentState } from './environment';
import { kyotoSprites } from './sprites';

const TWO_PI = Math.PI * 2;
const MAX_PETALS = 70;
const MAX_BUTTERFLIES = 4;
const MAX_DRAGONFLIES = 3;
const MAX_BIRDS = 3;
const MAX_KOI = 4;
const MAX_RIPPLES = 18;
const MAX_POLLEN = 24;
const MAX_FLOATING_PETALS = 18;

// Exact blossom cluster hubs for butterflies to visit & linger around
const BLOSSOM_HUBS: ReadonlyArray<[number, number]> = [
  [742, 162],
  [688, 206],
  [778, 198],
  [986, 108],
  [1128, 98],
  [1268, 186],
  [648, 338]
];

// Safe navigable stream waypoints for organic steering Koi
const KOI_WAYPOINTS: ReadonlyArray<[number, number]> = [
  [782, 392],
  [828, 368],
  [868, 348],
  [916, 332],
  [964, 314],
  [1002, 298],
  [948, 356],
  [856, 384]
];

interface HeroPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  drag: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  swayAmp: number;
  tiltSpeed: number;
  alpha: number;
  depth: 0 | 1 | 2;
  spriteIdx: number;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  pauseTimer: number;
  flapPhase: number;
  flapSpeed: number;
  scale: number;
  paletteIdx: number;
  heading: number;
}

interface Dragonfly {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  state: 'dart' | 'hover';
  timer: number;
  buzzPhase: number;
  scale: number;
  paletteIdx: number;
  heading: number;
  skimCooldown: number;
}

interface SpringBird {
  x: number;
  y: number;
  vx: number;
  scale: number;
  wingPhase: number;
  wingSpeed: number;
  alpha: number;
}

interface KoiActor {
  x: number;
  y: number;
  speed: number;
  targetSpeed: number;
  heading: number;
  targetX: number;
  targetY: number;
  turnRate: number;
  scale: number;
  palette: 'kohaku' | 'yamabuki';
  rippleCooldown: number;
  tailPhase: number;
  pauseTimer: number;
}

interface WaterRipple {
  active: boolean;
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  life: number;
  maxLife: number;
  peakAlpha: number;
}

interface FloatingPetal {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  spriteIdx: number;
  alpha: number;
  age: number;
  maxAge: number;
}

interface PollenMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  size: number;
  alpha: number;
}

interface MistWisp {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  alpha: number;
}

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= TWO_PI;
  while (a < -Math.PI) a += TWO_PI;
  return a;
}

export class LightHeroRenderer {
  private rng = makeRng(20270315);
  private streamPath: Path2D | null = null;

  private petals: HeroPetal[] = [];
  private butterflies: Butterfly[] = [];
  private dragonflies: Dragonfly[] = [];
  private birds: SpringBird[] = [];
  private kois: KoiActor[] = [];
  private ripples: WaterRipple[] = [];
  private floatingPetals: FloatingPetal[] = [];
  private pollen: PollenMote[] = [];
  private mist: MistWisp[] = [];

  private lastGustZoneMask = 0;
  private seeded = false;

  constructor() {
    for (let i = 0; i < MAX_PETALS; i++) {
      this.petals.push({
        x: 0, y: 0, vx: -18, vy: 18, drag: 0.96, size: 10, rot: 0, vRot: 1,
        phase: 0, swayAmp: 12, tiltSpeed: 2, alpha: 0.85, depth: 1, spriteIdx: 0
      });
    }
    for (let i = 0; i < MAX_BUTTERFLIES; i++) {
      this.butterflies.push({
        x: 880, y: 180, vx: 0, vy: 0, targetX: 980, targetY: 160,
        pauseTimer: 0, flapPhase: 0, flapSpeed: 9.5, scale: 0.56,
        paletteIdx: i % 3, heading: 0
      });
    }
    for (let i = 0; i < MAX_DRAGONFLIES; i++) {
      this.dragonflies.push({
        x: 860, y: 290, targetX: 940, targetY: 280, state: 'hover',
        timer: 1.0, buzzPhase: 0, scale: 0.82, paletteIdx: i % 2, heading: 0,
        skimCooldown: 1.8 + i
      });
    }
    for (let i = 0; i < MAX_BIRDS; i++) {
      this.birds.push({
        x: 520 + i * 160, y: 68 + i * 18, vx: 12, scale: 0.72,
        wingPhase: i * 2.1, wingSpeed: 3.1, alpha: 0.42
      });
    }
    for (let i = 0; i < MAX_KOI; i++) {
      this.kois.push({
        x: 860, y: 350, speed: 14, targetSpeed: 15, heading: 0,
        targetX: 920, targetY: 330, turnRate: 0.9, scale: 0.85,
        palette: i % 2 === 0 ? 'kohaku' : 'yamabuki',
        rippleCooldown: 1.2 + i * 0.8, tailPhase: i * 1.4, pauseTimer: 0
      });
    }
    for (let i = 0; i < MAX_RIPPLES; i++) {
      this.ripples.push({
        active: false, x: 0, y: 0, rx: 4, maxRx: 24, life: 0, maxLife: 3.0, peakAlpha: 0.38
      });
    }
    for (let i = 0; i < MAX_FLOATING_PETALS; i++) {
      this.floatingPetals.push({
        active: false, x: 820, y: 350, vx: -5, vy: 3, rot: 0, spriteIdx: i % 4,
        alpha: 0.84, age: 0, maxAge: 14
      });
    }
    for (let i = 0; i < MAX_POLLEN; i++) {
      this.pollen.push({
        x: 0, y: 0, vx: -8, vy: 2, phase: 0, size: 7, alpha: 0.4
      });
    }
    for (let i = 0; i < 3; i++) {
      this.mist.push({
        x: 200 + i * 420, y: 212 + i * 14, w: 320, h: 78, vx: 6 + i * 2.5, alpha: 0.44
      });
    }
  }

  ensureSeeded(): void {
    if (this.seeded) return;
    this.seeded = true;
    kyotoSprites.ensureLight();
    if (typeof Path2D !== 'undefined' && !this.streamPath) {
      this.streamPath = new Path2D(LIGHT_STREAM_PATH_D);
    }

    for (let i = 0; i < this.petals.length; i++) {
      this.respawnPetal(this.petals[i], true, i);
    }

    const bfStarts: Array<[number, number]> = [
      [742, 162],
      [964, 134],
      [1112, 188],
      [664, 294]
    ];
    for (let i = 0; i < this.butterflies.length; i++) {
      const bf = this.butterflies[i];
      bf.x = bfStarts[i][0];
      bf.y = bfStarts[i][1];
      this.pickButterflyTarget(bf);
      bf.flapPhase = this.rng() * TWO_PI;
      bf.flapSpeed = 8.2 + this.rng() * 3.1;
      bf.scale = i === 0 ? 0.62 : i === 3 ? 0.56 : 0.48 + this.rng() * 0.14;
    }

    const dfStarts: Array<[number, number]> = [
      [818, 286],
      [978, 272],
      [888, 336]
    ];
    for (let i = 0; i < this.dragonflies.length; i++) {
      const df = this.dragonflies[i];
      df.x = dfStarts[i][0];
      df.y = dfStarts[i][1];
      df.state = i % 2 === 0 ? 'hover' : 'dart';
      df.timer = 0.6 + this.rng() * 1.4;
      df.buzzPhase = this.rng() * TWO_PI;
      df.scale = 0.80 + this.rng() * 0.18;
      this.pickDragonflyTarget(df);
    }

    const birdStarts: Array<[number, number, number]> = [
      [590, 74, 0.72],
      [626, 86, 0.58],
      [895, 64, 0.64]
    ];
    for (let i = 0; i < this.birds.length; i++) {
      const b = this.birds[i];
      b.x = birdStarts[i][0];
      b.y = birdStarts[i][1];
      b.scale = birdStarts[i][2];
      b.vx = 10 + this.rng() * 6;
      b.wingPhase = i * 1.8;
      b.wingSpeed = 2.6 + this.rng() * 1.1;
      b.alpha = 0.34 + this.rng() * 0.18;
    }

    // 4 Organic steering Koi inside the S-curving stream
    const koiStarts: Array<[number, number, number, number, 'kohaku' | 'yamabuki']> = [
      [836, 368, -0.4, 0.92, 'kohaku'],
      [928, 344, 2.7, 0.84, 'yamabuki'],
      [984, 306, 2.2, 0.72, 'kohaku'],
      [786, 388, -0.7, 0.78, 'yamabuki']
    ];
    for (let i = 0; i < this.kois.length; i++) {
      const k = this.kois[i];
      const [kx, ky, hd, sc, pal] = koiStarts[i];
      k.x = kx;
      k.y = ky;
      k.heading = hd;
      k.scale = sc;
      k.palette = pal;
      k.speed = 11 + this.rng() * 6;
      k.targetSpeed = k.speed;
      k.turnRate = 0.85 + this.rng() * 0.45;
      k.rippleCooldown = 0.9 + i * 0.9;
      this.pickKoiTarget(k);
    }

    // Pre-seed 6 gently floating surface petals along stream
    for (let i = 0; i < 6; i++) {
      const fp = this.floatingPetals[i];
      fp.active = true;
      fp.x = 760 + this.rng() * 240;
      fp.y = 308 + this.rng() * 84;
      fp.vx = -(3.2 + this.rng() * 3.4);
      fp.vy = 2.0 + this.rng() * 2.2;
      fp.rot = this.rng() * TWO_PI;
      fp.spriteIdx = i % 4;
      fp.age = this.rng() * 8;
      fp.maxAge = 12 + this.rng() * 7;
      fp.alpha = 0.84;
    }

    for (let i = 0; i < this.pollen.length; i++) {
      const pm = this.pollen[i];
      pm.x = 180 + this.rng() * 1160;
      pm.y = 30 + this.rng() * 340;
      pm.vx = -(4 + this.rng() * 9);
      pm.vy = -2 + this.rng() * 6;
      pm.phase = this.rng() * TWO_PI;
      pm.size = 5 + this.rng() * 6.5;
      pm.alpha = 0.24 + this.rng() * 0.34;
    }

    this.spawnRipple(844, 366, 22, 0.34, true);
    this.spawnRipple(932, 344, 20, 0.30, true);
    this.spawnRipple(796, 336, 18, 0.28, true);
  }

  private respawnPetal(p: HeroPetal, scatter: boolean, idx: number, forcedZoneIdx?: number): void {
    const depthRoll = idx % 20;
    const depth: 0 | 1 | 2 = depthRoll < 7 ? 0 : depthRoll < 16 ? 1 : 2;
    p.depth = depth;

    if (scatter) {
      p.x = 20 + this.rng() * 1360;
      p.y = -10 + this.rng() * 415;
    } else {
      const zIdx = typeof forcedZoneIdx === 'number'
        ? forcedZoneIdx
        : Math.floor(this.rng() * LIGHT_PETAL_SPAWN_ZONES.length);
      const zone = LIGHT_PETAL_SPAWN_ZONES[zIdx];
      p.x = zone[0] + this.rng() * (zone[1] - zone[0]);
      p.y = zone[2] + this.rng() * (zone[3] - zone[2]);
    }

    if (depth === 0) {
      // Background: ~0.5%–0.85% of hero width (~8–13px visible!)
      p.size = 9.5 + this.rng() * 5.5;
      p.vx = -(12 + this.rng() * 10);
      p.vy = 10 + this.rng() * 9;
      p.alpha = 0.70 + this.rng() * 0.16;
      p.swayAmp = 8 + this.rng() * 7;
    } else if (depth === 1) {
      // Midground primary rain: ~0.95%–1.5% of hero width (~14–21px visible!)
      p.size = 16.5 + this.rng() * 8.5;
      p.vx = -(20 + this.rng() * 15);
      p.vy = 15 + this.rng() * 13;
      p.alpha = 0.90 + this.rng() * 0.08;
      p.swayAmp = 14 + this.rng() * 12;
    } else {
      // Foreground close petals: ~1.5%–2.1% of hero width (~21–30px visible!)
      p.size = 25 + this.rng() * 10.0;
      p.vx = -(28 + this.rng() * 20);
      p.vy = 20 + this.rng() * 16;
      p.alpha = 0.90 + this.rng() * 0.08;
      p.swayAmp = 18 + this.rng() * 14;
    }

    p.drag = 0.94 + this.rng() * 0.03;
    p.rot = this.rng() * TWO_PI;
    p.vRot = (this.rng() - 0.5) * 2.8;
    p.phase = this.rng() * TWO_PI;
    p.tiltSpeed = 1.8 + this.rng() * 2.4;
    p.spriteIdx = Math.floor(this.rng() * 6);
  }

  private pickButterflyTarget(bf: Butterfly): void {
    // Steer toward real sakura blossom hubs with soft organic offset (never over left copy!)
    const hub = BLOSSOM_HUBS[Math.floor(this.rng() * BLOSSOM_HUBS.length)];
    bf.targetX = Math.max(560, Math.min(1290, hub[0] + (this.rng() - 0.5) * 110));
    bf.targetY = Math.max(72, Math.min(350, hub[1] + (this.rng() - 0.5) * 76));
  }

  private pickDragonflyTarget(df: Dragonfly): void {
    df.targetX = 695 + this.rng() * 380;
    df.targetY = 238 + this.rng() * 136;
  }

  private pickKoiTarget(k: KoiActor): void {
    const wp = KOI_WAYPOINTS[Math.floor(this.rng() * KOI_WAYPOINTS.length)];
    k.targetX = wp[0] + (this.rng() - 0.5) * 26;
    k.targetY = wp[1] + (this.rng() - 0.5) * 14;
    k.targetSpeed = 10 + this.rng() * 11;
  }

  private spawnRipple(x: number, y: number, maxRx: number, peakAlpha: number, preWarmed = false): void {
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) {
        r.active = true;
        r.x = x;
        r.y = y;
        r.maxRx = maxRx;
        r.maxLife = 2.6 + this.rng() * 1.9;
        r.life = preWarmed ? r.maxLife * this.rng() * 0.65 : 0;
        r.rx = 3 + (r.life / r.maxLife) * maxRx;
        r.peakAlpha = peakAlpha;
        return;
      }
    }
  }

  private spawnFloatingPetal(x: number, y: number, spriteIdx: number, rot: number): void {
    for (let i = 0; i < this.floatingPetals.length; i++) {
      const fp = this.floatingPetals[i];
      if (!fp.active) {
        fp.active = true;
        fp.x = x;
        fp.y = y;
        fp.vx = -(3.4 + this.rng() * 2.8);
        fp.vy = 2.2 + this.rng() * 2.0;
        fp.rot = rot;
        fp.spriteIdx = spriteIdx;
        fp.alpha = 0.88;
        fp.age = 0;
        fp.maxAge = 11 + this.rng() * 7;
        return;
      }
    }
  }

  update(dt: number, tier: KyotoTierConfig['light'], env: KyotoEnvironmentState): void {
    this.ensureSeeded();
    const elapsed = env.elapsed;

    // 1. Causal wind-gust shedding: when gust crosses a sakura zone, shed petals cleanly from that branch!
    if (env.justStartedGust) this.lastGustZoneMask = 0;
    if (env.gustActive) {
      for (let z = 0; z < LIGHT_PETAL_SPAWN_ZONES.length; z++) {
        const bit = 1 << z;
        const zone = LIGHT_PETAL_SPAWN_ZONES[z];
        const midX = (zone[0] + zone[1]) * 0.5;
        if ((this.lastGustZoneMask & bit) === 0 && env.gustWaveX <= midX + 36) {
          this.lastGustZoneMask |= bit;
          // Detach 8 petals sequentially from each shaken sakura canopy zone!
          let shed = 0;
          for (let i = 0; i < this.petals.length && shed < 8; i++) {
            const p = this.petals[i];
            if (p.x < 180 || p.y > 370) {
              this.respawnPetal(p, false, i, z);
              p.vx -= 16 + this.rng() * 16;
              p.vRot *= 1.6;
              shed++;
            }
          }
        }
      }
    }

    // 2. Drifting morning mist reacts softly to wind
    for (let i = 0; i < this.mist.length; i++) {
      const m = this.mist[i];
      m.x += (m.vx + env.baseWindX * 0.14) * dt;
      if (m.x > KYOTO_SCENE_W + m.w * 0.6) m.x = -m.w * 0.6;
      if (m.x < -m.w * 0.6) m.x = KYOTO_SCENE_W + m.w * 0.6;
    }

    // 3. Airborne 3-depth sakura petals with shared wind, drag & continuous stream touchdown!
    const petalCount = Math.min(tier.heroPetals, this.petals.length);
    for (let i = 0; i < petalCount; i++) {
      const p = this.petals[i];
      const depthMul = p.depth === 0 ? 0.55 : p.depth === 1 ? 0.95 : 1.32;
      const localWind = env.windAtX(p.x, false) * depthMul;
      p.phase += dt * 1.6;

      // Smooth steering toward local wind with air inertia/drag
      p.vx += (localWind + Math.sin(p.phase) * p.swayAmp - p.vx) * Math.min(1, dt * 1.8);
      p.x += p.vx * dt;
      p.y += (p.vy + Math.cos(p.phase * 0.9) * 5.8 - Math.abs(localWind) * 0.08) * dt;
      p.rot += (p.vRot + env.gustFactorAtX(p.x) * 1.8) * dt;

      // Physical petal landing into stream -> emits causal ripple + converts to floating surface petal!
      if (
        p.depth === 1 &&
        p.y > 296 && p.y < 394 &&
        p.x > 742 && p.x < 1038 &&
        this.rng() < dt * 0.9
      ) {
        env.pushRipple(p.x, p.y, 16 + this.rng() * 9, 0.36, 'day');
        env.pushPetalLanding(p.x, p.y, p.spriteIdx, p.rot);
        this.respawnPetal(p, false, i);
        continue;
      }

      if (p.x < -30 || p.y > KYOTO_SCENE_H + 24) {
        this.respawnPetal(p, false, i);
      }
    }

    // 4. Blossom-seeking painted pastel butterflies riding spring breeze
    const bfCount = Math.min(tier.butterflies, this.butterflies.length);
    for (let i = 0; i < bfCount; i++) {
      const bf = this.butterflies[i];
      const breeze = env.windAtX(bf.x, false) * 0.16;
      if (bf.pauseTimer > 0) {
        bf.pauseTimer -= dt;
        bf.flapPhase += dt * (bf.flapSpeed * 0.48);
        bf.y += Math.sin(elapsed * 3.1 + i) * 4.5 * dt;
        bf.x += breeze * 0.35 * dt;
        continue;
      }
      bf.flapPhase += dt * bf.flapSpeed;
      const dx = bf.targetX - bf.x;
      const dy = bf.targetY - bf.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) {
        bf.pauseTimer = this.rng() < 0.62 ? 0.9 + this.rng() * 1.4 : 0;
        this.pickButterflyTarget(bf);
      } else {
        const speed = 32 + Math.sin(bf.flapPhase * 0.38) * 11;
        const steerX = (dx / dist) * speed + breeze;
        const steerY = (dy / dist) * speed + Math.sin(bf.flapPhase * 0.85) * 13;
        bf.vx += (steerX - bf.vx) * Math.min(1, dt * 2.2);
        bf.vy += (steerY - bf.vy) * Math.min(1, dt * 2.2);
        bf.x += bf.vx * dt;
        bf.y += bf.vy * dt;
        bf.heading = Math.atan2(bf.vy, bf.vx);
      }
    }

    // 5. Dart-and-hover dragonflies (occasionally skimming low enough to emit a tiny water ripple!)
    const dfCount = Math.min(tier.dragonflies, this.dragonflies.length);
    for (let i = 0; i < dfCount; i++) {
      const df = this.dragonflies[i];
      df.buzzPhase += dt * 44;
      df.timer -= dt;
      df.skimCooldown -= dt;
      if (df.state === 'hover') {
        df.y += Math.sin(elapsed * 4.4 + i * 2) * 3.0 * dt;
        df.x += env.gustFactorAtX(df.x) * -8 * dt;
        if (df.y > 312 && df.skimCooldown <= 0) {
          df.skimCooldown = 3.2 + this.rng() * 2.6;
          env.pushRipple(df.x, df.y + 8, 12, 0.28, 'day');
        }
        if (df.timer <= 0) {
          df.state = 'dart';
          df.timer = 0.45 + this.rng() * 0.45;
          this.pickDragonflyTarget(df);
        }
      } else {
        const dx = df.targetX - df.x;
        const dy = df.targetY - df.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 10 || df.timer <= 0) {
          df.state = 'hover';
          df.timer = 1.2 + this.rng() * 1.6;
        } else {
          const speed = 108 + dist * 0.58;
          df.x += (dx / dist) * speed * dt;
          df.y += (dy / dist) * speed * dt;
          df.heading = Math.atan2(dy, dx);
        }
      }
    }

    // 6. Distant spring birds riding ambient breeze
    const birdCount = Math.min(tier.birds, this.birds.length);
    for (let i = 0; i < birdCount; i++) {
      const b = this.birds[i];
      b.x += b.vx * dt;
      b.wingPhase += dt * b.wingSpeed;
      b.y += Math.sin(elapsed * 0.8 + i * 2) * 2.5 * dt;
      if (b.x > KYOTO_SCENE_W + 40) {
        b.x = 420 + this.rng() * 120;
        b.y = 54 + this.rng() * 64;
      }
    }

    // 7. Organic waypoint-steering Koi (smooth turning inertia + tail-flick ripples!)
    const koiCount = Math.min(tier.koi, this.kois.length);
    for (let i = 0; i < koiCount; i++) {
      const k = this.kois[i];
      if (k.pauseTimer > 0) {
        k.pauseTimer -= dt;
        k.speed += (4 - k.speed) * Math.min(1, dt * 2.0);
      } else {
        const dx = k.targetX - k.x;
        const dy = k.targetY - k.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 18) {
          if (this.rng() < 0.30) {
            k.pauseTimer = 0.6 + this.rng() * 1.0;
          }
          this.pickKoiTarget(k);
        }
        const desiredHeading = Math.atan2(dy, dx);
        const diff = wrapAngle(desiredHeading - k.heading);
        const maxTurn = k.turnRate * dt;
        k.heading += Math.max(-maxTurn, Math.min(maxTurn, diff));
        k.speed += (k.targetSpeed - k.speed) * Math.min(1, dt * 1.5);
      }

      k.x += Math.cos(k.heading) * k.speed * dt;
      k.y += Math.sin(k.heading) * k.speed * dt;
      k.tailPhase += dt * (2.6 + k.speed * 0.22);

      // Clamp softly inside navigable stream corridor
      if (k.x < 746 || k.x > 1030 || k.y < 292 || k.y > 400) {
        this.pickKoiTarget(k);
      }

      k.rippleCooldown -= dt;
      if (k.rippleCooldown <= 0) {
        k.rippleCooldown = 2.0 + this.rng() * 1.8;
        env.pushRipple(k.x, k.y + 1, 18 * k.scale, 0.28, 'day');
      }
    }

    // 8. Drain causal petal landings & ripples from shared event bus!
    env.drainPetalLandings((lp) => {
      this.spawnFloatingPetal(lp.x, lp.y, lp.spriteIdx, lp.rot);
    });
    env.drainRipples((rp) => {
      if (rp.colorKind === 'day') {
        this.spawnRipple(rp.x, rp.y, rp.maxRx, rp.peakAlpha);
      }
    });

    // 9. Floating surface petals drifting slowly with stream current + gentle wind
    for (let i = 0; i < this.floatingPetals.length; i++) {
      const fp = this.floatingPetals[i];
      if (!fp.active) continue;
      fp.age += dt;
      const windPush = env.windAtX(fp.x, false) * 0.10;
      fp.x += (fp.vx + windPush + Math.sin(elapsed + i) * 1.6) * dt;
      fp.y += fp.vy * dt;
      fp.rot += 0.15 * dt;
      if (fp.age >= fp.maxAge || fp.y > 416 || fp.x < 684) {
        fp.active = false;
      }
    }

    // 10. Staggered ripples
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) continue;
      r.life += dt;
      if (r.life >= r.maxLife) {
        r.active = false;
        continue;
      }
      r.rx = 3 + Math.pow(r.life / r.maxLife, 0.78) * r.maxRx;
    }

    // 11. Sunlit golden pollen motes driven by local wind
    const pCount = Math.min(tier.pollen, this.pollen.length);
    for (let i = 0; i < pCount; i++) {
      const pm = this.pollen[i];
      pm.phase += dt * 1.3;
      const localW = env.windAtX(pm.x, false) * 0.34;
      pm.x += (pm.vx + localW + Math.sin(pm.phase) * 5) * dt;
      pm.y += (pm.vy + Math.cos(pm.phase * 1.2) * 3.5) * dt;
      if (pm.x < -12) pm.x = KYOTO_SCENE_W + 10;
      if (pm.y < 10) pm.y = 320;
      if (pm.y > 380) pm.y = 40;
    }
  }

  renderSky(
    ctx: CanvasRenderingContext2D,
    tr: ViewBoxTransform,
    tier: KyotoTierConfig['light'],
    env: KyotoEnvironmentState
  ): void {
    kyotoSprites.ensureLight();
    ctx.save();
    ctx.translate(tr.offsetX, tr.offsetY);
    ctx.scale(tr.scale, tr.scale);

    // 1. Soft drifting morning mist wisps
    if (kyotoSprites.mistWisp) {
      for (let i = 0; i < this.mist.length; i++) {
        const m = this.mist[i];
        ctx.globalAlpha = m.alpha;
        ctx.drawImage(kyotoSprites.mistWisp, m.x - m.w * 0.5, m.y - m.h * 0.5, m.w, m.h);
      }
    }

    // 2. Distant gliding spring birds
    const birdCount = Math.min(tier.birds, this.birds.length);
    ctx.strokeStyle = '#6c7a82';
    ctx.lineCap = 'round';
    for (let i = 0; i < birdCount; i++) {
      const b = this.birds[i];
      const flap = Math.sin(b.wingPhase) * 4.2 * b.scale;
      const span = 8.5 * b.scale;
      ctx.globalAlpha = b.alpha;
      ctx.lineWidth = Math.max(0.8, 1.3 * b.scale);
      ctx.beginPath();
      ctx.moveTo(b.x - span, b.y - flap * 0.4);
      ctx.quadraticCurveTo(b.x - span * 0.45, b.y - 3.5 * b.scale - flap, b.x, b.y);
      ctx.quadraticCurveTo(b.x + span * 0.45, b.y - 3.5 * b.scale - flap, b.x + span, b.y - flap * 0.4);
      ctx.stroke();
    }

    // 3. Soft golden sunlit pollen motes
    if (kyotoSprites.pollenGlow) {
      const pCount = Math.min(tier.pollen, this.pollen.length);
      for (let i = 0; i < pCount; i++) {
        const pm = this.pollen[i];
        const pulse = 0.52 + 0.48 * Math.sin(pm.phase * 1.9 + env.windStrength);
        ctx.globalAlpha = pm.alpha * pulse;
        ctx.drawImage(kyotoSprites.pollenGlow, pm.x - pm.size * 0.5, pm.y - pm.size * 0.5, pm.size, pm.size);
      }
    }

    // 4. Far (depth 0) & Mid (depth 1) sakura petals
    this.drawPetalsByDepth(ctx, 0, tier.heroPetals);
    this.drawPetalsByDepth(ctx, 1, tier.heroPetals);

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  renderWater(
    ctx: CanvasRenderingContext2D,
    tr: ViewBoxTransform,
    tier: KyotoTierConfig['light'],
    env: KyotoEnvironmentState
  ): void {
    kyotoSprites.ensureLight();
    const elapsed = env.elapsed;
    const waveMul = 1 + env.windStrength * 0.65;

    ctx.save();
    ctx.translate(tr.offsetX, tr.offsetY);
    ctx.scale(tr.scale, tr.scale);

    // ---- PART A: Subtle sunlit shimmer across open left lake expanse ----
    ctx.save();
    ctx.strokeStyle = '#fff9ea';
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const lx = 85 + i * 70 + Math.sin(elapsed * 0.8 + i) * 18 * waveMul;
      const ly = 300 + (i % 4) * 26;
      const lw = 34 + (i % 3) * 20;
      ctx.lineWidth = i % 2 === 0 ? 2.1 : 1.4;
      ctx.globalAlpha = 0.24 + 0.18 * Math.sin(elapsed * 1.5 + i * 1.7);
      ctx.beginPath();
      ctx.moveTo(lx - lw * 0.5, ly);
      ctx.lineTo(lx + lw * 0.5, ly);
      ctx.stroke();
    }
    ctx.restore();

    // ---- PART B: Clipped S-curving garden stream ----
    if (this.streamPath) {
      ctx.save();
      ctx.clip(this.streamPath);

      const cGlow = kyotoSprites.causticGlow;
      if (cGlow) {
        for (let i = 0; i < 12; i++) {
          const cx = 752 + ((i * 39 + Math.sin(elapsed * (0.65 * waveMul) + i * 1.3) * 16) % 280);
          const cy = 296 + ((i * 23 + Math.cos(elapsed * 0.55 + i * 1.9) * 10) % 108);
          const cw = 40 + (i % 3) * 18;
          const ch = 14 + (i % 2) * 6;
          ctx.globalAlpha = 0.22 + 0.14 * Math.sin(elapsed * 1.7 + i * 2.2);
          ctx.drawImage(cGlow, cx - cw * 0.5, cy - ch * 0.5, cw, ch);
        }
      }

      // Animated wave-broken vermilion bridge & pink sakura blush reflections
      const rb = LIGHT_BRIDGE_REFLECTION_BOUNDS;
      ctx.lineCap = 'round';
      for (let b = 0; b < 6; b++) {
        const bf = b / 5;
        const y = rb.topY + 12 + b * 10.5;
        const wave = Math.sin(elapsed * (2.0 * waveMul) + b * 1.6) * (4.5 + bf * 4) * waveMul;
        const w = (rb.halfW * 1.35) * (1 - bf * 0.28);
        ctx.strokeStyle = b % 2 === 0 ? '#d86d58' : '#f2c4d4';
        ctx.globalAlpha = (0.18 - bf * 0.08) * (0.8 + 0.2 * Math.sin(elapsed * 1.8 + b));
        ctx.lineWidth = 2.6 - bf * 0.9;
        ctx.beginPath();
        ctx.moveTo(rb.cx - w * 0.5 + wave, y);
        ctx.quadraticCurveTo(rb.cx + wave * 0.4, y + 1.4, rb.cx + w * 0.5 + wave, y);
        ctx.stroke();
      }

      // Articulated steering Koi fish
      const koiCount = Math.min(tier.koi, this.kois.length);
      for (let i = 0; i < koiCount; i++) {
        this.drawArticulatedKoi(ctx, this.kois[i]);
      }

      // Causal & staggered daytime water ripples
      for (let i = 0; i < this.ripples.length; i++) {
        const r = this.ripples[i];
        if (!r.active) continue;
        const prog = r.life / r.maxLife;
        const a = Math.sin(prog * Math.PI) * r.peakAlpha;
        if (a <= 0.02) continue;
        ctx.globalAlpha = a;
        ctx.strokeStyle = '#f5fcf9';
        ctx.lineWidth = 1.0 - prog * 0.42;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.rx, r.rx * 0.34, 0, 0, TWO_PI);
        ctx.stroke();
      }

      // Floating surface petals landed from branches!
      for (let i = 0; i < this.floatingPetals.length; i++) {
        const fp = this.floatingPetals[i];
        if (!fp.active) continue;
        const sp = kyotoSprites.sakuraPetals[fp.spriteIdx];
        if (!sp) continue;
        const lifeT = fp.age / fp.maxAge;
        const fade = lifeT < 0.12 ? lifeT / 0.12 : lifeT > 0.82 ? (1 - lifeT) / 0.18 : 1;
        ctx.save();
        ctx.globalAlpha = fp.alpha * fade;
        ctx.translate(fp.x, fp.y);
        ctx.rotate(fp.rot);
        ctx.scale(1, 0.56);
        ctx.drawImage(sp, -6.75, -6.75, 13.5, 13.5);
        ctx.restore();
      }

      // Sunlit dancing sparkles along stream curve
      ctx.fillStyle = '#fffdf0';
      for (let i = 0; i < 8; i++) {
        const sx = 785 + ((i * 33 + Math.sin(elapsed * 0.9 + i * 2.1) * 14) % 210);
        const sy = 310 + ((i * 19 + Math.cos(elapsed * 0.7 + i * 1.4) * 12) % 86);
        const spark = Math.max(0, Math.sin(elapsed * 3.4 + i * 2.3));
        if (spark < 0.3) continue;
        ctx.globalAlpha = spark * 0.78;
        ctx.beginPath();
        ctx.ellipse(sx, sy, 3.6 * spark, 1.0, -0.18, 0, TWO_PI);
        ctx.fill();
      }

      ctx.restore();
    }

    // ---- PART C: Unclipped spring wildlife & foreground petals ----
    const bfCount = Math.min(tier.butterflies, this.butterflies.length);
    for (let i = 0; i < bfCount; i++) {
      this.drawButterfly(ctx, this.butterflies[i]);
    }

    const dfCount = Math.min(tier.dragonflies, this.dragonflies.length);
    for (let i = 0; i < dfCount; i++) {
      this.drawDragonfly(ctx, this.dragonflies[i]);
    }

    this.drawPetalsByDepth(ctx, 2, tier.heroPetals);

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  private drawPetalsByDepth(ctx: CanvasRenderingContext2D, depth: 0 | 1 | 2, maxPetals: number): void {
    const numSprites = kyotoSprites.sakuraPetals.length || 1;
    for (let i = 0; i < maxPetals && i < this.petals.length; i++) {
      const p = this.petals[i];
      if (p.depth !== depth) continue;
      const sp = kyotoSprites.sakuraPetals[p.spriteIdx % numSprites];
      if (!sp) continue;
      const tilt = 0.34 + 0.66 * Math.abs(Math.cos(p.phase * p.tiltSpeed));
      // Smooth reading-zone attenuation behind left hero headline copy
      const copyAtten = p.x < 490 && p.y > 85 && p.y < 295 ? (p.depth === 2 ? 0.44 : 0.62) : 1.0;
      ctx.save();
      ctx.globalAlpha = p.alpha * copyAtten;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, tilt);
      ctx.drawImage(sp, -p.size * 0.5, -p.size * 0.5, p.size, p.size);
      ctx.restore();
    }
  }

  private drawButterfly(ctx: CanvasRenderingContext2D, bf: Butterfly): void {
    const wing = kyotoSprites.butterflyWings[bf.paletteIdx];
    if (!wing) return;
    const flapScale = 0.22 + 0.78 * Math.abs(Math.cos(bf.flapPhase));
    const drawW = 28 * bf.scale;
    const drawH = 42 * bf.scale;

    ctx.save();
    ctx.translate(bf.x, bf.y);
    ctx.rotate(Math.sin(bf.heading) * 0.28 + Math.PI * 0.08 * (Math.cos(bf.heading) >= 0 ? 1 : -1));
    ctx.globalAlpha = 0.94;

    ctx.save();
    ctx.scale(flapScale, 1);
    ctx.drawImage(wing, -2 * bf.scale, -drawH * 0.5, drawW, drawH);
    ctx.restore();

    ctx.save();
    ctx.scale(-flapScale, 1);
    ctx.drawImage(wing, -2 * bf.scale, -drawH * 0.5, drawW, drawH);
    ctx.restore();

    ctx.fillStyle = '#5c4138';
    ctx.beginPath();
    ctx.ellipse(0, 1 * bf.scale, 1.4 * bf.scale, 7.2 * bf.scale, 0, 0, TWO_PI);
    ctx.fill();
    ctx.restore();
  }

  private drawDragonfly(ctx: CanvasRenderingContext2D, df: Dragonfly): void {
    const wing = kyotoSprites.dragonflyWings[df.paletteIdx];
    if (!wing) return;
    const bodyCol = df.paletteIdx === 0 ? '#3f8a8e' : '#9c7844';
    const wingFlutter = Math.sin(df.buzzPhase) * 0.16;
    const s = df.scale;

    ctx.save();
    ctx.translate(df.x, df.y);
    ctx.rotate(df.heading);

    const drawWingPair = (offsetX: number, wScale: number, angleBase: number) => {
      ctx.save();
      ctx.translate(offsetX * s, 0);
      ctx.globalAlpha = 0.74;
      ctx.save();
      ctx.rotate(-angleBase + wingFlutter);
      ctx.drawImage(wing, -1 * s, -6 * s, 26 * s * wScale, 11 * s);
      ctx.restore();
      ctx.save();
      ctx.rotate(angleBase - wingFlutter);
      ctx.scale(1, -1);
      ctx.drawImage(wing, -1 * s, -6 * s, 26 * s * wScale, 11 * s);
      ctx.restore();
      ctx.restore();
    };
    drawWingPair(2, 1.0, 1.18);
    drawWingPair(-1.5, 0.88, 1.42);

    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = bodyCol;
    ctx.lineWidth = 2.0 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-19 * s, 0);
    ctx.lineTo(4 * s, 0);
    ctx.stroke();

    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.ellipse(4 * s, 0, 3.6 * s, 2.2 * s, 0, 0, TWO_PI);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(8.2 * s, 0, 1.9 * s, 0, TWO_PI);
    ctx.fill();
    ctx.restore();
  }

  private drawArticulatedKoi(ctx: CanvasRenderingContext2D, k: KoiActor): void {
    const s = k.scale;
    const bodyCol = k.palette === 'kohaku' ? '#fffaf2' : '#f4a84c';
    const spotCol = k.palette === 'kohaku' ? '#df5336' : '#d6522e';
    const wag = Math.sin(k.tailPhase) * 3.8 * s;

    ctx.save();
    ctx.translate(k.x, k.y);
    ctx.rotate(k.heading);

    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#3b6464';
    ctx.beginPath();
    ctx.ellipse(0, 3.6 * s, 12.5 * s, 4.0 * s, 0, 0, TWO_PI);
    ctx.fill();

    ctx.globalAlpha = 0.84;
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(2 * s, -2 * s);
    ctx.quadraticCurveTo(-2 * s, -8 * s, -6.5 * s, -5 * s);
    ctx.quadraticCurveTo(-3 * s, -2 * s, 0, -1 * s);
    ctx.moveTo(2 * s, 2 * s);
    ctx.quadraticCurveTo(-2 * s, 8 * s, -6.5 * s, 5 * s);
    ctx.quadraticCurveTo(-3 * s, 2 * s, 0, 1 * s);
    ctx.fill();

    ctx.fillStyle = spotCol;
    ctx.beginPath();
    ctx.moveTo(-12 * s, wag * 0.45);
    ctx.quadraticCurveTo(-18 * s, wag - 4.2 * s, -21 * s, wag - 1.2 * s);
    ctx.quadraticCurveTo(-18 * s, wag + 0.2 * s, -21 * s, wag + 3.2 * s);
    ctx.quadraticCurveTo(-17 * s, wag + 4.8 * s, -12 * s, wag * 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = 0.94;
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(11 * s, 0);
    ctx.bezierCurveTo(8 * s, -4.8 * s, 0, -4.6 * s, -7 * s, -2.0 * s + wag * 0.2);
    ctx.quadraticCurveTo(-11 * s, wag * 0.35, -13 * s, wag * 0.45);
    ctx.quadraticCurveTo(-11 * s, 2.0 * s + wag * 0.35, -7 * s, 2.4 * s + wag * 0.2);
    ctx.bezierCurveTo(0, 4.6 * s, 8 * s, 4.8 * s, 11 * s, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = spotCol;
    ctx.beginPath();
    ctx.ellipse(4.4 * s, -0.4 * s, 3.6 * s, 2.2 * s, 0.2, 0, TWO_PI);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-3.6 * s, 0.5 * s + wag * 0.14, 2.9 * s, 1.8 * s, -0.2, 0, TWO_PI);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 0.8 * s;
    ctx.beginPath();
    ctx.moveTo(-2 * s, -1.2 * s);
    ctx.quadraticCurveTo(3 * s, -2.4 * s, 8 * s, -0.8 * s);
    ctx.stroke();
    ctx.restore();
  }

  getActiveActorSummary(): { petals: number; butterflies: number; dragonflies: number; koi: number } {
    return {
      petals: this.petals.length,
      butterflies: this.butterflies.length,
      dragonflies: this.dragonflies.length,
      koi: this.kois.length
    };
  }
}

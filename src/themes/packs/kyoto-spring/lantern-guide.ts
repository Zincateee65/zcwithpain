/* ==========================================================================
   Kyoto Dark Route Transition — "Lồng đèn rơi, đốt trang giấy" (Round 3)
   Uses CSS View Transitions (`document.startViewTransition`) so the REAL old UI
   (`::view-transition-old(root)`) acts as the sheet of paper burning away to
   reveal the live new page (`::view-transition-new(root)`) underneath.
   A live `<canvas>` (`view-transition-name: kyoto-fire-layer`) renders ABOVE
   the old page snapshot using the exact same multi-octave noise field as the
   `clip-path: path(evenodd, ...)` cutout so feathered scorch, crinkled Sumi
   char, glowing ember pockets, and licking flame tongues align pixel-for-pixel.
   ========================================================================== */

const TOTAL_MS = 1400;
const APPEAR_END_MS = 150;
const IMPACT_MS = 350;
const FALL_END_MS = 450;
const HOLE_START_MS = 515;
const BURN_END_MS = 1275;
const MAX_CONTENT_WAIT_MS = 260;
const SAFETY_MS = 2400;

const STYLE_ID = 'kyoto-burn-vt-style';
const VERTS_DESKTOP = 144;
const VERTS_MOBILE = 96;
const MAX_SPARKS = 56;
const MAX_ASH = 44;

const TWO_PI = Math.PI * 2;
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (v: number): number => {
  const u = 1 - clamp01(v);
  return 1 - u * u * u;
};
const easeInOutCubic = (v: number): number => {
  const x = clamp01(v);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const smoothstep = (v: number): number => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void | Promise<void>) => ViewTransitionLike;
};

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hot: number;
  wobble: number;
}

interface AshFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  size: number;
  glow: boolean;
}

interface ArtBank {
  chochin: HTMLCanvasElement;
  glowAmber: HTMLCanvasElement;
  glowFirelight: HTMLCanvasElement;
  glowRim: HTMLCanvasElement;
  scorchStamp: HTMLCanvasElement;
  flameOuter: HTMLCanvasElement;
  flameCore: HTMLCanvasElement;
  sparkRed: HTMLCanvasElement;
  sparkGold: HTMLCanvasElement;
  ashDark: HTMLCanvasElement;
  ashGlow: HTMLCanvasElement;
}

function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function radialSprite(size: number, stops: Array<[number, string]>): HTMLCanvasElement {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  const r = size * 0.5;
  const grd = g.createRadialGradient(r, r, 0, r, r, r);
  for (const [o, col] of stops) grd.addColorStop(o, col);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

/** High-craft physical Japanese Chōchin lantern sprite: bamboo frame, ribbed washi, glowing amber base. */
function buildChochinSprite(): HTMLCanvasElement {
  const c = makeCanvas(160, 220);
  const g = c.getContext('2d')!;
  const cx = 80;
  const cy = 108;
  const rx = 34;
  const ry = 48;

  const halo = g.createRadialGradient(cx, cy + 12, 8, cx, cy + 6, 78);
  halo.addColorStop(0.0, 'rgba(255, 226, 152, 0.48)');
  halo.addColorStop(0.45, 'rgba(232, 134, 42, 0.22)');
  halo.addColorStop(1.0, 'rgba(232, 134, 42, 0)');
  g.fillStyle = halo;
  g.fillRect(0, 0, 160, 220);

  // Curved iron/bamboo bail handle
  g.strokeStyle = '#c89b4b';
  g.lineWidth = 2.8;
  g.beginPath();
  g.arc(cx, cy - ry - 4, 15, Math.PI, 0);
  g.stroke();

  g.strokeStyle = '#e5be6e';
  g.lineWidth = 2.0;
  g.beginPath();
  g.arc(cx, cy - ry - 20, 4, 0, TWO_PI);
  g.stroke();

  // Sculpted ribbed washi body
  g.save();
  g.beginPath();
  g.ellipse(cx, cy, rx, ry, 0, 0, TWO_PI);
  g.clip();

  const bodyGrad = g.createRadialGradient(cx, cy + 14, 3, cx, cy + 6, ry * 1.18);
  bodyGrad.addColorStop(0.0, '#fff9e2');
  bodyGrad.addColorStop(0.22, '#ffda84');
  bodyGrad.addColorStop(0.54, '#e68c32');
  bodyGrad.addColorStop(0.84, '#9c4518');
  bodyGrad.addColorStop(1.0, '#4a1e0c');
  g.fillStyle = bodyGrad;
  g.fillRect(cx - rx - 4, cy - ry - 4, (rx + 4) * 2, (ry + 4) * 2);

  g.strokeStyle = 'rgba(92, 42, 16, 0.20)';
  g.lineWidth = 1.0;
  for (const sx of [-18, 0, 18]) {
    g.beginPath();
    g.moveTo(cx + sx, cy - ry);
    g.quadraticCurveTo(cx + sx * 1.35, cy, cx + sx, cy + ry);
    g.stroke();
  }

  for (let i = -3; i <= 3; i++) {
    const yOff = cy + i * 12.5;
    const curve = 4.5 + Math.abs(i) * 0.4;
    g.strokeStyle = 'rgba(54, 22, 10, 0.52)';
    g.lineWidth = 1.65;
    g.beginPath();
    g.moveTo(cx - rx - 3, yOff - 2);
    g.quadraticCurveTo(cx, yOff + curve, cx + rx + 3, yOff - 2);
    g.stroke();

    g.strokeStyle = 'rgba(255, 228, 162, 0.24)';
    g.lineWidth = 0.9;
    g.beginPath();
    g.moveTo(cx - rx - 2, yOff - 0.5);
    g.quadraticCurveTo(cx, yOff + curve + 1.5, cx + rx + 2, yOff - 0.5);
    g.stroke();
  }

  const wick = g.createRadialGradient(cx, cy + 16, 1, cx, cy + 16, 20);
  wick.addColorStop(0.0, 'rgba(255, 252, 236, 0.96)');
  wick.addColorStop(0.42, 'rgba(255, 204, 106, 0.64)');
  wick.addColorStop(1.0, 'rgba(255, 168, 56, 0)');
  g.fillStyle = wick;
  g.fillRect(cx - 22, cy - 6, 44, 44);
  g.restore();

  g.strokeStyle = 'rgba(243, 206, 128, 0.56)';
  g.lineWidth = 1.25;
  g.beginPath();
  g.ellipse(cx, cy, rx, ry, 0, 0, TWO_PI);
  g.stroke();

  const drawCollar = (yTop: number, wCap: number, hCap: number) => {
    g.fillStyle = '#090b14';
    g.beginPath();
    g.roundRect(cx - wCap * 0.5, yTop, wCap, hCap, 3.5);
    g.fill();
    g.strokeStyle = '#d4a853';
    g.lineWidth = 1.6;
    g.stroke();
  };
  drawCollar(cy - ry - 5, 36, 10);
  drawCollar(cy + ry - 5, 32, 9);

  g.strokeStyle = '#d4a853';
  g.lineWidth = 1.8;
  g.beginPath();
  g.arc(cx, cy + ry + 7, 3.5, 0, TWO_PI);
  g.stroke();

  return c;
}

/** Organic curling flame tongue sprite with richer amber/vermilion/antique-gold body. */
function buildFlameSprite(isCore: boolean): HTMLCanvasElement {
  const c = makeCanvas(72, 112);
  const g = c.getContext('2d')!;
  const cx = 36;
  const baseY = 98;

  g.save();
  g.beginPath();
  g.moveTo(cx, baseY);
  if (isCore) {
    g.bezierCurveTo(cx - 15, baseY - 14, cx - 12, baseY - 46, cx + 2, baseY - 72);
    g.bezierCurveTo(cx + 12, baseY - 44, cx + 15, baseY - 14, cx, baseY);
  } else {
    g.bezierCurveTo(cx - 28, baseY - 18, cx - 22, baseY - 62, cx - 4, baseY - 94);
    g.bezierCurveTo(cx + 18, baseY - 64, cx + 28, baseY - 18, cx, baseY);
  }
  g.closePath();

  const grd = g.createLinearGradient(cx, baseY, cx, baseY - (isCore ? 74 : 96));
  if (isCore) {
    grd.addColorStop(0.0, 'rgba(255, 252, 232, 0.98)');
    grd.addColorStop(0.42, 'rgba(255, 214, 114, 0.90)');
    grd.addColorStop(0.82, 'rgba(242, 134, 38, 0.36)');
    grd.addColorStop(1.0, 'rgba(232, 98, 22, 0)');
  } else {
    grd.addColorStop(0.0, 'rgba(236, 78, 16, 0.92)');
    grd.addColorStop(0.35, 'rgba(246, 148, 42, 0.78)');
    grd.addColorStop(0.72, 'rgba(218, 86, 18, 0.32)');
    grd.addColorStop(1.0, 'rgba(168, 38, 10, 0)');
  }
  g.fillStyle = grd;
  g.fill();
  g.restore();
  return c;
}

function buildAshSprite(glow: boolean): HTMLCanvasElement {
  const c = makeCanvas(32, 32);
  const g = c.getContext('2d')!;
  g.translate(16, 16);
  g.beginPath();
  g.moveTo(-11, -3);
  g.lineTo(-3, -10);
  g.lineTo(9, -6);
  g.lineTo(12, 4);
  g.lineTo(2, 10);
  g.lineTo(-9, 5);
  g.closePath();
  g.fillStyle = glow ? '#1c100e' : '#08070c';
  g.fill();
  if (glow) {
    g.strokeStyle = 'rgba(248, 134, 42, 0.90)';
    g.lineWidth = 1.8;
    g.stroke();
  } else {
    g.strokeStyle = 'rgba(78, 68, 74, 0.38)';
    g.lineWidth = 1.0;
    g.stroke();
  }
  return c;
}

function ensureStyleTag(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;
  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = `
@keyframes kyoto-burn-hold { from { opacity: 1; } to { opacity: 1; } }
html.kyoto-burn-vt::view-transition-group(root) { animation: none; }
html.kyoto-burn-vt::view-transition-image-pair(root) { isolation: auto; }
html.kyoto-burn-vt::view-transition-new(root) {
  animation: kyoto-burn-hold 5s linear both;
  z-index: 1;
  mix-blend-mode: normal;
}
html.kyoto-burn-vt::view-transition-old(root) {
  animation: kyoto-burn-hold 5s linear both;
  z-index: 2;
  mix-blend-mode: normal;
  clip-path: var(--kyoto-burn-clip, none);
}
html.kyoto-burn-vt::view-transition-group(kyoto-fire-layer) {
  animation: none;
  z-index: 10;
}
html.kyoto-burn-vt::view-transition-old(kyoto-fire-layer) { display: none; }
html.kyoto-burn-vt::view-transition-new(kyoto-fire-layer) {
  animation: kyoto-burn-hold 5s linear both;
  mix-blend-mode: normal;
}
`;
  document.head.appendChild(st);
}

function isElementVisible(el: Element | null, vh: number): DOMRect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width <= 1 || r.height <= 1) return null;
  if (r.bottom <= 0 || r.top >= vh) return null;
  const cs = window.getComputedStyle(el);
  if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.05) {
    return null;
  }
  return r;
}

function hasVisibleLoadingState(vh: number): boolean {
  const candidates = document.querySelectorAll(
    '[aria-busy="true"], [data-loading="true"], .loading-box, .loading-skeleton, .skeleton, .spinner'
  );
  for (let i = 0; i < candidates.length; i++) {
    if (isElementVisible(candidates[i], vh)) return true;
  }
  return false;
}

function isDestinationReady(reverse: boolean, vh: number): boolean {
  if (reverse) {
    const cards = document.querySelectorAll('.subject-card');
    for (let i = 0; i < cards.length; i++) {
      if (isElementVisible(cards[i], vh)) return true;
    }
    return false;
  }
  if (hasVisibleLoadingState(vh)) return false;
  const headings = document.querySelectorAll('h1, h2');
  for (let i = 0; i < headings.length; i++) {
    const n = headings[i];
    const r = isElementVisible(n, vh);
    if (!r || r.width < 50 || r.top < 40) continue;
    const txt = (n.textContent || '').trim().toLowerCase();
    if (!txt || txt.startsWith('đang tải') || txt.startsWith('loading')) continue;
    return true;
  }
  return false;
}

function findBackButton(vh: number): Element | null {
  const direct = document.querySelector('#btnBackLobby, [data-action="back"], .btn-back-lobby');
  if (direct && isElementVisible(direct, vh)) return direct;
  const buttons = document.querySelectorAll('button, a, [role="button"]');
  for (let i = 0; i < buttons.length; i++) {
    const b = buttons[i];
    if (!isElementVisible(b, vh)) continue;
    const txt = (b.textContent || '').trim().toLowerCase();
    if (txt.includes('chọn môn') || txt.includes('quay lại')) return b;
  }
  return null;
}

export class LanternGuide {
  busy = false;

  private canvas: HTMLCanvasElement | null = null;
  private g: CanvasRenderingContext2D | null = null;
  private vt: ViewTransitionLike | null = null;

  private raf = 0;
  private safety = 0;
  private startTime = 0;
  private lastNow = 0;
  private runId = 0;

  private pending: (() => void) | null = null;
  private done: (() => void) | null = null;

  private w = 0;
  private h = 0;
  private maxCornerDist = 0;
  private hitX = 0;
  private hitY = 0;
  private dropStartY = 0;
  private tipDir: 1 | -1 = 1;
  private seed = 1.37;

  private targetRect: DOMRect | null = null;
  private clickedCard: { el: Element; at: number } | null = null;
  private clickedBack: { el: Element; at: number } | null = null;

  // Pre-allocated contour buffers (zero rAF allocations)
  private vertCount = VERTS_DESKTOP;
  private readonly holeX = new Float32Array(VERTS_DESKTOP);
  private readonly holeY = new Float32Array(VERTS_DESKTOP);
  private readonly charX = new Float32Array(VERTS_DESKTOP);
  private readonly charY = new Float32Array(VERTS_DESKTOP);
  private readonly scorch1X = new Float32Array(VERTS_DESKTOP);
  private readonly scorch1Y = new Float32Array(VERTS_DESKTOP);
  private readonly scorch2X = new Float32Array(VERTS_DESKTOP);
  private readonly scorch2Y = new Float32Array(VERTS_DESKTOP);
  private readonly scorch3X = new Float32Array(VERTS_DESKTOP);
  private readonly scorch3Y = new Float32Array(VERTS_DESKTOP);
  private readonly emberHot = new Float32Array(VERTS_DESKTOP);
  private readonly pathParts: string[] = new Array(VERTS_DESKTOP);

  // Pre-allocated particle pools
  private readonly sparks: Spark[] = [];
  private sparkCursor = 0;
  private sparkTimer = 0;
  private readonly ash: AshFlake[] = [];
  private ashCursor = 0;
  private ashTimer = 0;

  private art: ArtBank | null = null;

  private onClick = (e: Event): void => {
    const target = e.target as Element | null;
    if (!target) return;
    const card = target.closest?.('.subject-card');
    if (card) {
      this.clickedCard = { el: card, at: performance.now() };
      return;
    }
    const btn = target.closest?.('button, a, [role="button"]');
    if (btn) {
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (
        btn.id === 'btnBackLobby' ||
        btn.getAttribute('data-action') === 'back' ||
        txt.includes('chọn môn') ||
        txt.includes('quay lại')
      ) {
        this.clickedBack = { el: btn, at: performance.now() };
      }
    }
  };

  private onResize = (): void => {
    this.cancel(true);
  };

  private onVisibility = (): void => {
    if (document.hidden) this.cancel(true);
  };

  constructor() {
    for (let i = 0; i < MAX_SPARKS; i++) {
      this.sparks.push({ x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, life: 1, maxLife: 1, size: 6, hot: 1, wobble: i });
    }
    for (let i = 0; i < MAX_ASH; i++) {
      this.ash.push({ x: 0, y: 0, vx: 0, vy: 0, rot: 0, vRot: 0, life: 1, maxLife: 1, size: 10, glow: false });
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('click', this.onClick, true);
    }
  }

  private ensureArt(): ArtBank {
    if (this.art) return this.art;
    this.art = {
      chochin: buildChochinSprite(),
      glowAmber: radialSprite(224, [
        [0.0, 'rgba(255, 246, 214, 0.96)'],
        [0.18, 'rgba(255, 198, 102, 0.72)'],
        [0.46, 'rgba(232, 128, 38, 0.30)'],
        [1.0, 'rgba(180, 74, 18, 0)'],
      ]),
      glowFirelight: radialSprite(256, [
        [0.0, 'rgba(255, 192, 88, 0.48)'],
        [0.36, 'rgba(232, 118, 36, 0.24)'],
        [0.72, 'rgba(164, 62, 18, 0.08)'],
        [1.0, 'rgba(40, 14, 8, 0)'],
      ]),
      glowRim: radialSprite(96, [
        [0.0, 'rgba(255, 224, 142, 0.82)'],
        [0.34, 'rgba(242, 120, 32, 0.44)'],
        [0.70, 'rgba(188, 52, 14, 0.14)'],
        [1.0, 'rgba(120, 24, 6, 0)'],
      ]),
      scorchStamp: radialSprite(160, [
        [0.0, 'rgba(22, 9, 4, 0.62)'],
        [0.32, 'rgba(62, 26, 8, 0.40)'],
        [0.64, 'rgba(116, 52, 16, 0.17)'],
        [1.0, 'rgba(116, 52, 16, 0)'],
      ]),
      flameOuter: buildFlameSprite(false),
      flameCore: buildFlameSprite(true),
      sparkRed: radialSprite(28, [
        [0.0, 'rgba(255, 224, 162, 1)'],
        [0.32, 'rgba(255, 104, 34, 0.90)'],
        [1.0, 'rgba(180, 32, 8, 0)'],
      ]),
      sparkGold: radialSprite(28, [
        [0.0, 'rgba(255, 250, 222, 1)'],
        [0.36, 'rgba(248, 188, 78, 0.86)'],
        [1.0, 'rgba(214, 118, 28, 0)'],
      ]),
      ashDark: buildAshSprite(false),
      ashGlow: buildAshSprite(true),
    };
    return this.art;
  }

  run(onCover: (() => void) | undefined, reverse: boolean, done?: () => void): boolean {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onCover?.();
      done?.();
      return false;
    }

    const doc = document as DocWithVT;
    if (typeof doc.startViewTransition !== 'function' || !document.body) {
      onCover?.();
      done?.();
      return false;
    }

    if (this.busy) {
      this.cancel(true);
    }

    ensureStyleTag();
    this.ensureArt();

    const w = (this.w = window.innerWidth || 1280);
    const h = (this.h = window.innerHeight || 720);
    const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.25 : 1.5);
    this.vertCount = w < 700 ? VERTS_MOBILE : VERTS_DESKTOP;

    const now = performance.now();
    let targetEl: Element | null = null;
    if (reverse) {
      targetEl =
        this.clickedBack && now - this.clickedBack.at < 550
          ? this.clickedBack.el
          : findBackButton(h);
    } else {
      targetEl =
        this.clickedCard && now - this.clickedCard.at < 550
          ? this.clickedCard.el
          : null;
    }
    this.clickedCard = null;
    this.clickedBack = null;

    const tr = isElementVisible(targetEl, h);
    this.targetRect = tr;
    if (tr) {
      this.hitX = tr.left + tr.width * 0.5;
      this.hitY = tr.top + tr.height * (reverse ? 0.55 : 0.48);
    } else if (reverse) {
      this.hitX = Math.min(w * 0.25, 160);
      this.hitY = Math.min(h * 0.22, 130);
    } else {
      this.hitX = w * 0.42;
      this.hitY = h * 0.44;
    }

    this.dropStartY = Math.max(-44, this.hitY - Math.min(h * 0.28, 170));
    this.tipDir = this.hitX <= w * 0.5 ? 1 : -1;
    this.seed = ((this.seed * 1.6180339 + (now % 97) * 0.031) % 6.283) + 0.4;

    this.maxCornerDist = Math.max(
      Math.hypot(this.hitX, this.hitY),
      Math.hypot(w - this.hitX, this.hitY),
      Math.hypot(this.hitX, h - this.hitY),
      Math.hypot(w - this.hitX, h - this.hitY)
    );

    for (let i = 0; i < MAX_SPARKS; i++) this.sparks[i].life = 1;
    for (let i = 0; i < MAX_ASH; i++) this.ash[i].life = 1;
    this.sparkCursor = this.ashCursor = 0;
    this.sparkTimer = this.ashTimer = 0;

    const canvas = document.createElement('canvas');
    const g = canvas.getContext('2d');
    if (!g) {
      onCover?.();
      done?.();
      return false;
    }
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.setAttribute('aria-hidden', 'true');
    canvas.dataset.kyotoLantern = '';
    canvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;z-index:99999;pointer-events:none;touch-action:none;view-transition-name:kyoto-fire-layer;';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    document.body.appendChild(canvas);
    document.body.classList.add('kyoto-route-busy');

    this.canvas = canvas;
    this.g = g;
    this.pending = onCover || null;
    this.done = done || null;
    this.busy = true;
    this.startTime = now;
    this.lastNow = now;
    const myRunId = ++this.runId;

    document.documentElement.classList.add('kyoto-burn-vt');
    document.documentElement.style.setProperty('--kyoto-burn-clip', 'none');

    try {
      const vt = doc.startViewTransition(async () => {
        if (this.runId !== myRunId) return;
        this.commit();
        const waitStart = performance.now();
        while (this.runId === myRunId && !isDestinationReady(reverse, h)) {
          if (performance.now() - waitStart >= MAX_CONTENT_WAIT_MS) break;
          await new Promise<void>((resolve) => window.setTimeout(resolve, 16));
        }
      });
      this.vt = vt;
      vt.finished.catch(() => {
        /* ignore skipTransition rejection */
      });
    } catch {
      this.cancel(true);
      return false;
    }

    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.safety = window.setTimeout(() => this.cancel(true), SAFETY_MS);
    this.raf = requestAnimationFrame(this.tick);
    return true;
  }

  private commit(): void {
    const fn = this.pending;
    this.pending = null;
    if (fn) {
      try {
        fn();
      } catch {
        /* keep UI stable */
      }
    }
  }

  /** Computes organic non-circular multi-octave burn front + 4 graduated scorch/char rings. */
  private computeBurnContour(burnP: number, tSec: number): void {
    const n = this.vertCount;
    const cx = this.hitX;
    const cy = this.hitY;
    const s = this.seed;
    const spillAngle = this.tipDir > 0 ? 0.18 : Math.PI - 0.18;

    // Dramatic S-curve pacing:
    //   600ms (burnP ~ 0.11) -> ~55px jagged hole
    //   850ms (burnP ~ 0.44) -> ~42% viewport (peak half-burned drama!)
    //  1100ms (burnP ~ 0.77) -> ~82% viewport (corners still curling & burning!)
    //  1275ms (burnP = 1.00) -> clears farthest corner cleanly
    let baseR: number;
    if (burnP < 0.12) {
      baseR = 8 + easeOutCubic(burnP / 0.12) * 44;
    } else {
      const u = (burnP - 0.12) / 0.88;
      baseR = 52 + Math.pow(u, 1.82) * (this.maxCornerDist * 1.18);
    }

    const asymEnv = 1 - smoothstep(clamp01((burnP - 0.88) / 0.12)) * 0.42;
    const charW = 8 + Math.min(13, baseR * 0.045);
    const sc1W = 10 + Math.min(16, baseR * 0.055);
    const sc2W = 14 + Math.min(24, baseR * 0.075);
    const sc3W = 20 + Math.min(34, baseR * 0.095);

    for (let i = 0; i < n; i++) {
      const a = (i / n) * TWO_PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);

      // Buoyancy (climbs upward faster) + oil-spill bias
      const upward = Math.max(0, -sa) * 0.25 * asymEnv;
      const oilBias = Math.max(0, Math.cos(a - spillAngle)) * 0.18 * asymEnv;

      // 6-octave organic jagged noise (lobes + bays + crinkled carbon teeth)
      const n1 = Math.sin(a * 2 + s + burnP * 1.5) * 0.17;
      const n2 = Math.cos(a * 3 - s * 1.3 + tSec * 0.85) * 0.14;
      const n3 = Math.sin(a * 5 + s * 2.1 - burnP * 2.4) * 0.09;
      const n4 = Math.cos(a * 9 - s * 0.7 + tSec * 1.4) * 0.052;
      const n5 = Math.sin(a * 17 + s * 3.2) * 0.024;
      const n6 = Math.cos(a * 27 - s * 1.9) * 0.012;

      const mult = Math.max(0.42, 1 + upward + oilBias + (n1 + n2 + n3 + n4 + n5 + n6) * asymEnv);
      const rHole = baseR * mult;

      // Independent ragged thicknesses for Sumi char & 3-tier feathered scorch
      const cNoise = 0.55 + 0.45 * Math.sin(a * 11 + s * 1.7) + 0.22 * Math.cos(a * 19 - s);
      const sNoise = 0.55 + 0.45 * Math.cos(a * 6 - s * 1.2) + Math.max(0, -sa) * 0.65;

      const rChar = rHole + charW * cNoise;
      const rSc1 = rChar + sc1W * sNoise;
      const rSc2 = rSc1 + sc2W * (0.7 + 0.3 * Math.sin(a * 4 + s));
      const rSc3 = rSc2 + sc3W * (0.65 + 0.35 * Math.cos(a * 3 - s * 0.6));

      this.holeX[i] = cx + ca * rHole;
      this.holeY[i] = cy + sa * rHole;
      this.charX[i] = cx + ca * rChar;
      this.charY[i] = cy + sa * rChar;
      this.scorch1X[i] = cx + ca * rSc1;
      this.scorch1Y[i] = cy + sa * rSc1;
      this.scorch2X[i] = cx + ca * rSc2;
      this.scorch2Y[i] = cy + sa * rSc2;
      this.scorch3X[i] = cx + ca * rSc3;
      this.scorch3Y[i] = cy + sa * rSc3;

      const hot =
        0.54 +
        0.34 * Math.sin(a * 7 + tSec * 8.2 + s) +
        0.24 * Math.cos(a * 13 - tSec * 12.4) +
        Math.max(0, -sa) * 0.18;
      this.emberHot[i] = clamp01(hot);
    }
  }

  private applyHoleClip(openAll: boolean): void {
    if (openAll) {
      document.documentElement.style.setProperty('--kyoto-burn-clip', 'polygon(0 0, 0 0, 0 0)');
      return;
    }
    const n = this.vertCount;
    for (let i = 0; i < n; i++) {
      this.pathParts[i] = `${i === 0 ? 'M' : 'L'}${this.holeX[i].toFixed(1)} ${this.holeY[i].toFixed(1)}`;
    }
    const holeD = this.pathParts.slice(0, n).join(' ') + ' Z';
    document.documentElement.style.setProperty(
      '--kyoto-burn-clip',
      `path(evenodd, "M0 0 H${this.w} V${this.h} H0 Z ${holeD}")`
    );
  }

  private spawnSpark(x: number, y: number, seed: number): void {
    const sp = this.sparks[this.sparkCursor];
    this.sparkCursor = (this.sparkCursor + 1) % MAX_SPARKS;
    const r1 = Math.abs((Math.sin(seed * 12.9898) * 43758.5453) % 1);
    const r2 = Math.abs((Math.sin(seed * 78.233) * 43758.5453) % 1);
    sp.x = sp.px = x + (r1 - 0.5) * 16;
    sp.y = sp.py = y + (r2 - 0.5) * 12;
    sp.vx = (r1 - 0.5) * 76;
    sp.vy = -64 - r2 * 115;
    sp.life = 0;
    sp.maxLife = 0.36 + r1 * 0.44;
    sp.size = 5.5 + r2 * 8.5;
    sp.hot = r1;
    sp.wobble = seed * 3.1;
  }

  private spawnAsh(x: number, y: number, seed: number): void {
    const a = this.ash[this.ashCursor];
    this.ashCursor = (this.ashCursor + 1) % MAX_ASH;
    const r1 = Math.abs((Math.sin(seed * 41.31) * 19384.2) % 1);
    const r2 = Math.abs((Math.sin(seed * 91.17) * 28411.7) % 1);
    a.x = x + (r1 - 0.5) * 20;
    a.y = y + (r2 - 0.5) * 14;
    a.vx = (r1 - 0.5) * 48;
    a.vy = -34 - r2 * 72;
    a.rot = r1 * TWO_PI;
    a.vRot = (r2 - 0.5) * 5.6;
    a.life = 0;
    a.maxLife = 0.52 + r1 * 0.50;
    a.size = 8 + r2 * 12;
    a.glow = r1 > 0.54;
  }

  private traceClosed(g: CanvasRenderingContext2D, xs: Float32Array, ys: Float32Array, n: number): void {
    g.beginPath();
    g.moveTo(xs[0], ys[0]);
    for (let i = 1; i < n; i++) g.lineTo(xs[i], ys[i]);
    g.closePath();
  }

  private traceSmoothClosed(g: CanvasRenderingContext2D, xs: Float32Array, ys: Float32Array, n: number): void {
    g.beginPath();
    const m0x = (xs[n - 1] + xs[0]) * 0.5;
    const m0y = (ys[n - 1] + ys[0]) * 0.5;
    g.moveTo(m0x, m0y);
    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      const mx = (xs[i] + xs[next]) * 0.5;
      const my = (ys[i] + ys[next]) * 0.5;
      g.quadraticCurveTo(xs[i], ys[i], mx, my);
    }
    g.closePath();
  }

  /** Renders the falling, bouncing, tipping Chōchin lantern & translucent glistening lamp oil (0–610ms). */
  private drawLanternAndOil(
    g: CanvasRenderingContext2D,
    t: number,
    tSec: number,
    art: ArtBank
  ): void {
    if (t > 630) return;

    const { hitX, hitY, dropStartY, tipDir } = this;
    const isNarrow = this.w < 700;
    const bodyW = isNarrow ? 64 : 84;
    const bodyH = bodyW * (220 / 160);

    // 1. Card / "Chọn môn" button tactile amber rim feedback (0–190ms)
    if (this.targetRect && t < 200) {
      const r = this.targetRect;
      const env = Math.sin(clamp01(t / 200) * Math.PI);
      g.save();
      g.globalAlpha = env * 0.94;
      g.strokeStyle = '#f3cc7a';
      g.lineWidth = 2.2;
      g.beginPath();
      g.roundRect(r.left - 1, r.top - 1, r.width + 2, r.height + 2, 14);
      g.stroke();

      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = env * 0.24;
      const gr = Math.max(r.width, r.height) * 0.55;
      g.drawImage(art.glowAmber, hitX - gr, hitY - gr, gr * 2, gr * 2);
      g.restore();
    }

    // 2. Translucent glossy lamp oil spill soaking into paper (365–590ms) — never an opaque mud blob!
    if (t >= 365 && t < 595) {
      const oilIn = easeOutCubic(clamp01((t - 365) / 145));
      const oilFade = t > 515 ? 1 - clamp01((t - 515) / 80) : 1;
      const ox = hitX + tipDir * (12 + oilIn * 22);
      const oy = hitY + 10;
      const rx = 20 + oilIn * (isNarrow ? 52 : 70);
      const ry = 12 + oilIn * (isNarrow ? 26 : 34);

      g.save();
      g.beginPath();
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * TWO_PI;
        const wob = 1 + 0.16 * Math.sin(a * 3 + this.seed) + 0.10 * Math.cos(a * 5 - this.seed);
        const px = ox + Math.cos(a) * rx * wob;
        const py = oy + Math.sin(a) * ry * wob;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();

      // Feathered translucent soaked-paper oil stain (NO hard vector outline!)
      const og = g.createRadialGradient(ox - tipDir * 8, oy - 3, 2, ox, oy, rx * 1.12);
      og.addColorStop(0.0, `rgba(18, 8, 4, ${(0.64 * oilIn * oilFade).toFixed(3)})`);
      og.addColorStop(0.48, `rgba(74, 34, 10, ${(0.40 * oilIn * oilFade).toFixed(3)})`);
      og.addColorStop(0.80, `rgba(138, 68, 18, ${(0.18 * oilIn * oilFade).toFixed(3)})`);
      og.addColorStop(1.0, 'rgba(138, 68, 18, 0)');
      g.fillStyle = og;
      g.fill();

      // Soft warm specular sheen & ignition shimmer across soaked oil
      g.globalCompositeOperation = 'lighter';
      const glowR = rx * 1.40;
      g.globalAlpha = oilIn * oilFade * 0.52;
      g.drawImage(art.glowAmber, ox - glowR, oy - glowR * 0.70, glowR * 2, glowR * 1.40);
      const specR = rx * 0.52;
      g.globalAlpha = oilIn * oilFade * 0.36;
      g.drawImage(art.glowRim, ox + tipDir * 10 - specR, oy - 4 - specR * 0.6, specR * 2, specR * 1.2);
      g.restore();
    }

    // 3. Soft feathered scorch stain before hole breaks open (435–555ms)
    if (t >= 435 && t < 555) {
      const scP = smoothstep(clamp01((t - 435) / 90));
      const scFade = t > 515 ? 1 - clamp01((t - 515) / 40) : 1;
      const sr = 20 + scP * 48;
      g.save();
      g.globalAlpha = scP * scFade * 0.90;
      const sg = g.createRadialGradient(hitX, hitY, 2, hitX, hitY, sr);
      sg.addColorStop(0.0, 'rgba(8, 7, 11, 0.96)');
      sg.addColorStop(0.36, 'rgba(42, 18, 7, 0.76)');
      sg.addColorStop(0.70, 'rgba(98, 46, 14, 0.34)');
      sg.addColorStop(1.0, 'rgba(98, 46, 14, 0)');
      g.fillStyle = sg;
      g.fillRect(hitX - sr, hitY - sr, sr * 2, sr * 2);
      g.restore();
    }

    // 4. Sculpted Chōchin lantern kinematics
    let lx = hitX;
    let ly = dropStartY;
    let angle = 0;
    let scale = 1;
    let alpha = 1;

    if (t < APPEAR_END_MS) {
      const ap = easeOutCubic(t / APPEAR_END_MS);
      alpha = ap;
      scale = 0.74 + ap * 0.26;
      ly = dropStartY - (1 - ap) * 18 + Math.sin(tSec * 9) * 2.5;
      angle = Math.sin(tSec * 7.5) * 0.08;
    } else if (t < IMPACT_MS) {
      const fp = clamp01((t - APPEAR_END_MS) / (IMPACT_MS - APPEAR_END_MS));
      const fall = fp * fp;
      lx = hitX + Math.sin(fp * Math.PI * 1.4) * 14 * tipDir;
      ly = dropStartY + (hitY - dropStartY) * fall;
      angle = tipDir * (0.06 + fp * 0.26) + Math.sin(fp * Math.PI * 2) * 0.08;
    } else if (t < FALL_END_MS) {
      const bp = clamp01((t - IMPACT_MS) / (FALL_END_MS - IMPACT_MS));
      const bounce = Math.sin(bp * Math.PI) * 18 * (1 - bp * 0.45);
      lx = hitX + tipDir * easeOutCubic(bp) * 18;
      ly = hitY - bounce;
      angle = tipDir * (0.32 + easeOutCubic(bp) * 1.05);
    } else {
      const cp = clamp01((t - FALL_END_MS) / 165);
      lx = hitX + tipDir * (18 + cp * 10);
      ly = hitY + cp * 4;
      angle = tipDir * (1.37 + cp * 0.14);
      alpha = 1 - smoothstep(cp);
      scale = 1 - cp * 0.14;
    }

    if (alpha > 0.01) {
      const gr = bodyW * 1.5;
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = alpha * 0.58;
      g.drawImage(art.glowAmber, lx - gr, ly - gr, gr * 2, gr * 2);
      g.restore();

      g.save();
      g.globalAlpha = alpha;
      g.translate(lx, ly);
      g.rotate(angle);
      g.scale(scale, scale);
      g.drawImage(art.chochin, -bodyW * 0.5, -bodyH * 0.5, bodyW, bodyH);

      const tY = bodyH * 0.25;
      const tLen = bodyH * 0.15;
      const sway = Math.sin(tSec * 12) * 0.22 - angle * 0.35;
      const tx = Math.sin(sway) * tLen;
      const ty = tY + Math.cos(sway) * tLen;
      g.strokeStyle = '#d4a853';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(0, tY);
      g.quadraticCurveTo(tx * 0.4, tY + tLen * 0.55, tx, ty);
      g.stroke();
      g.restore();
    }

    // Lively ignition flames erupting from spilled oil (410–565ms)
    if (t >= 410 && t < 570) {
      const fEnv = Math.sin(clamp01((t - 410) / 160) * Math.PI);
      g.save();
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 8; i++) {
        const fx = hitX + tipDir * (i * 7 - 12) + Math.sin(tSec * 16 + i) * 6;
        const fy = hitY + 5 + (i % 3) * 4;
        const fh = (24 + (i % 3) * 16) * (0.75 + 0.35 * Math.sin(tSec * 20 + i * 2));
        const fw = fh * 0.58;
        g.globalAlpha = fEnv * 0.88;
        g.drawImage(art.flameOuter, fx - fw * 0.5, fy - fh, fw, fh);
        g.drawImage(art.flameCore, fx - fw * 0.36, fy - fh * 0.82, fw * 0.72, fh * 0.82);
      }
      g.restore();
    }
  }

  /** Renders feathered 3-tier scorched paper -> crinkled Sumi char -> glowing ember rim -> rich flame clusters. */
  private drawBurningFront(
    g: CanvasRenderingContext2D,
    burnP: number,
    tSec: number,
    extinguish: number,
    art: ArtBank
  ): void {
    const n = this.vertCount;
    const {
      w, h, holeX, holeY, charX, charY,
      scorch1X, scorch1Y, scorch2X, scorch2Y, scorch3X, scorch3Y, emberHot,
    } = this;
    const fireAlpha = 1 - extinguish;

    // ------------------------------------------------------------------
    // 1. Clip to REMAINING OLD PAPER (outside hole)
    // ------------------------------------------------------------------
    g.save();
    g.beginPath();
    g.rect(0, 0, w, h);
    g.moveTo(holeX[0], holeY[0]);
    for (let i = 1; i < n; i++) g.lineTo(holeX[i], holeY[i]);
    g.closePath();
    g.clip('evenodd');

    // 1a. Warm flickering firelight washing across remaining old cards & text
    if (fireAlpha > 0.02) {
      g.save();
      g.globalCompositeOperation = 'lighter';
      const step = Math.max(4, Math.floor(n / 18));
      for (let i = 0; i < n; i += step) {
        const x = charX[i];
        const y = charY[i];
        if (x < -160 || x > w + 160 || y < -160 || y > h + 160) continue;
        const r = (105 + emberHot[i] * 95) * (0.86 + 0.14 * Math.sin(tSec * 15 + i));
        g.globalAlpha = (0.24 + emberHot[i] * 0.28) * fireAlpha;
        g.drawImage(art.glowFirelight, x - r, y - r, r * 2, r * 2);
      }
      g.restore();
    }

    // 1b. Seamless soft heat-scorch halo stamped along the outer char rim (ZERO polygonal banding!)
    const stampStep = Math.max(2, Math.floor(n / 48));
    for (let i = 0; i < n; i += stampStep) {
      const sx = scorch1X[i];
      const sy = scorch1Y[i];
      if (sx < -120 || sx > w + 120 || sy < -120 || sy > h + 120) continue;
      const sr = (36 + emberHot[i] * 40) * (0.85 + clamp01(burnP * 1.4) * 0.35);
      g.globalAlpha = (0.48 + emberHot[i] * 0.26) * (1 - extinguish * 0.45);
      g.drawImage(art.scorchStamp, sx - sr, sy - sr, sr * 2, sr * 2);
    }

    // Smooth curved inner toasted sepia shoulder
    g.globalAlpha = 0.46 * (1 - extinguish * 0.4);
    g.fillStyle = '#2b1206';
    this.traceSmoothClosed(g, scorch1X, scorch1Y, n);
    g.fill();

    // 1c. Crinkled matte Sumi-ink carbonized char lip right behind the glowing ember line
    g.globalAlpha = 0.94 * (1 - extinguish * 0.28);
    g.fillStyle = '#07060b';
    this.traceClosed(g, charX, charY, n);
    g.fill();

    g.restore(); // End outside-hole clip

    // ------------------------------------------------------------------
    // 2. Curled paper lip drop shadow over the newly revealed page
    // ------------------------------------------------------------------
    g.save();
    g.globalAlpha = 0.42 * (1 - extinguish);
    g.strokeStyle = '#04060c';
    g.lineWidth = 7;
    g.lineJoin = 'round';
    this.traceClosed(g, holeX, holeY, n);
    g.stroke();
    g.restore();

    // ------------------------------------------------------------------
    // 3. Multi-tone Incandescent Ember Rim + Local Glowing Coal Pockets + Flame Clusters
    // ------------------------------------------------------------------
    if (fireAlpha > 0.02) {
      g.save();
      g.lineCap = 'round';
      g.lineJoin = 'round';

      // Glowing ambient ember halos along active rim segments
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i += 2) {
        const x = holeX[i];
        const y = holeY[i];
        if (x < -40 || x > w + 40 || y < -40 || y > h + 40) continue;
        const hot = emberHot[i] * fireAlpha;
        if (hot < 0.28) continue;
        const r = 14 + hot * 24;
        g.globalAlpha = hot * 0.44;
        g.drawImage(art.glowRim, x - r, y - r, r * 2, r * 2);
      }

      // Crisp incandescent coal edge (deep crimson -> burnt amber -> white-gold hot spots)
      g.globalCompositeOperation = 'source-over';
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const x0 = holeX[i];
        const y0 = holeY[i];
        const x1 = holeX[j];
        const y1 = holeY[j];
        if (
          (x0 < -40 && x1 < -40) ||
          (x0 > w + 40 && x1 > w + 40) ||
          (y0 < -40 && y1 < -40) ||
          (y0 > h + 40 && y1 > h + 40)
        ) {
          continue;
        }
        const hot = emberHot[i] * fireAlpha;
        g.strokeStyle = `rgba(196, 52, 12, ${(0.58 + hot * 0.40).toFixed(3)})`;
        g.lineWidth = 3.8 + hot * 4.2;
        g.beginPath();
        g.moveTo(x0, y0);
        g.lineTo(x1, y1);
        g.stroke();

        if (hot > 0.26) {
          g.strokeStyle =
            hot > 0.66
              ? `rgba(255, 240, 186, ${(hot * 0.96).toFixed(3)})`
              : `rgba(248, 162, 54, ${(hot * 0.90).toFixed(3)})`;
          g.lineWidth = 1.4 + hot * 2.0;
          g.beginPath();
          g.moveTo(x0, y0);
          g.lineTo(x1, y1);
          g.stroke();
        }
      }

      // Organic, varied licking flame clusters (low wide base + tall wind-bent curling tongues)
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i += 2) {
        const fx = holeX[i];
        const fy = holeY[i];
        if (fx < -65 || fx > w + 65 || fy < -65 || fy > h + 65) continue;
        const hot = emberHot[i];
        if (hot < 0.34) continue;

        // Outward normal from hole center so low licking flames hug the paper edge naturally
        const dx = fx - this.hitX;
        const dy = fy - this.hitY;
        const len = Math.hypot(dx, dy) || 1;
        const nx = dx / len;
        const ny = dy / len;

        const flicker = 0.62 + 0.40 * Math.sin(tSec * 19 + i * 2.3) + 0.20 * Math.cos(tSec * 33 - i * 1.4);
        const burst = Math.sin(i * 0.73 + this.seed * 2) > -0.15 ? 1.0 : 0.58;
        const fH = (18 + hot * 46) * flicker * burst * (0.68 + clamp01(burnP * 2.2) * 0.42);
        const fW = fH * (0.56 + 0.16 * Math.abs(Math.sin(i * 1.9)));
        // Blend upward buoyancy with slight outward curl & wind sway
        const lean = nx * 0.28 + Math.sin(tSec * 13 + i * 1.6) * 0.26;

        // Low warm hugging ember flame base
        g.save();
        g.translate(fx + nx * 2, fy + ny * 2 + 2);
        g.rotate(lean * 1.15);
        g.globalAlpha = (0.48 + hot * 0.36) * fireAlpha;
        g.drawImage(art.flameOuter, -fW * 0.64, -fH * 0.72, fW * 1.28, fH * 0.76);
        g.restore();

        // Main curling tongue (only on hotter pockets so spacing looks organic, not uniform!)
        if (hot > 0.44) {
          g.save();
          g.translate(fx, fy + 3);
          g.rotate(lean * 0.82);
          g.globalAlpha = (0.58 + hot * 0.38) * fireAlpha;
          g.drawImage(art.flameOuter, -fW * 0.5, -fH, fW, fH);
          if (hot > 0.56) {
            g.globalAlpha = (0.52 + hot * 0.46) * fireAlpha;
            g.drawImage(art.flameCore, -fW * 0.35, -fH * 0.82, fW * 0.70, fH * 0.82);
          }
          g.restore();
        }
      }
      g.restore();
    }
  }

  private drawParticles(g: CanvasRenderingContext2D, dtSec: number, tSec: number, art: ArtBank): void {
    // 1. Tumbling Sumi charred ash flakes
    for (let i = 0; i < MAX_ASH; i++) {
      const a = this.ash[i];
      if (a.life >= 1) continue;
      a.life += dtSec / a.maxLife;
      if (a.life >= 1) continue;
      a.x += (a.vx + Math.sin(tSec * 4.5 + i) * 24) * dtSec;
      a.y += a.vy * dtSec;
      a.rot += a.vRot * dtSec;

      const env = Math.sin(a.life * Math.PI);
      const sz = a.size * (0.75 + 0.25 * (1 - a.life));
      g.save();
      g.globalAlpha = env * 0.90;
      g.translate(a.x, a.y);
      g.rotate(a.rot);
      g.scale(1, 0.48 + 0.52 * Math.abs(Math.cos(a.rot * 1.4)));
      g.drawImage(a.glow ? art.ashGlow : art.ashDark, -sz * 0.5, -sz * 0.5, sz, sz);
      g.restore();
    }

    // 2. Rising glowing red & antique-gold embers with tiny motion streaks
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.lineCap = 'round';
    for (let i = 0; i < MAX_SPARKS; i++) {
      const sp = this.sparks[i];
      if (sp.life >= 1) continue;
      sp.life += dtSec / sp.maxLife;
      if (sp.life >= 1) continue;
      sp.px = sp.x;
      sp.py = sp.y;
      sp.x += (sp.vx + Math.sin(tSec * 8.5 + sp.wobble) * 32) * dtSec;
      sp.y += sp.vy * dtSec;
      sp.vx *= 0.98;

      const env = Math.sin(sp.life * Math.PI);
      const sz = sp.size * (1 - sp.life * 0.40);

      // Tiny glowing ember streak
      g.strokeStyle = sp.hot > 0.45 ? `rgba(255, 214, 118, ${(env * 0.72).toFixed(3)})` : `rgba(248, 108, 36, ${(env * 0.72).toFixed(3)})`;
      g.lineWidth = Math.max(1.1, sz * 0.22);
      g.beginPath();
      g.moveTo(sp.px, sp.py);
      g.lineTo(sp.x, sp.y);
      g.stroke();

      g.globalAlpha = env * 0.96;
      g.drawImage(sp.hot > 0.45 ? art.sparkGold : art.sparkRed, sp.x - sz * 0.5, sp.y - sz * 0.5, sz, sz);
    }
    g.restore();
  }

  private tick = (now: number): void => {
    const g = this.g;
    const art = this.art;
    if (!this.busy || !g || !art) return;

    if (document.hidden) {
      this.cancel(true);
      return;
    }

    const t = Math.max(0, now - this.startTime);
    const dtSec = Math.min(0.05, Math.max(0.001, (now - this.lastNow) * 0.001));
    this.lastNow = now;
    const tSec = t * 0.001;
    const { w, h } = this;

    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    g.clearRect(0, 0, w, h);

    if (t < 630) {
      this.drawLanternAndOil(g, t, tSec, art);
    }

    if (t >= 395 && t < HOLE_START_MS) {
      this.sparkTimer += dtSec;
      if (this.sparkTimer >= 0.020) {
        this.sparkTimer = 0;
        this.spawnSpark(this.hitX + this.tipDir * 12, this.hitY, t);
      }
    }

    if (t >= HOLE_START_MS) {
      const burnP = clamp01((t - HOLE_START_MS) / (BURN_END_MS - HOLE_START_MS));
      const extinguish = t >= BURN_END_MS ? easeInOutCubic((t - BURN_END_MS) / (TOTAL_MS - BURN_END_MS)) : 0;

      if (t < BURN_END_MS + 45) {
        this.computeBurnContour(burnP, tSec);
        this.applyHoleClip(false);
        this.drawBurningFront(g, burnP, tSec, extinguish, art);

        // Spawn lively rising embers & charred ash along visible burn vertices
        this.sparkTimer += dtSec;
        if (this.sparkTimer >= 0.015 && extinguish < 0.65) {
          this.sparkTimer = 0;
          for (let k = 0; k < 2; k++) {
            const idx = Math.floor((t * 0.41 + k * 31) % this.vertCount);
            const sx = this.holeX[idx];
            const sy = this.holeY[idx];
            if (sx >= -20 && sx <= w + 20 && sy >= -20 && sy <= h + 20) {
              this.spawnSpark(sx, sy, t + idx + k * 7);
            }
          }
        }
        this.ashTimer += dtSec;
        if (this.ashTimer >= 0.020 && extinguish < 0.82) {
          this.ashTimer = 0;
          const idx = Math.floor((t * 0.27 + 19) % this.vertCount);
          const ax = this.holeX[idx];
          const ay = this.holeY[idx];
          if (ax >= -20 && ax <= w + 20 && ay >= -20 && ay <= h + 20) {
            this.spawnAsh(ax, ay, t + idx * 3);
          }
        }
      } else {
        this.applyHoleClip(true);
      }
    }

    this.drawParticles(g, dtSec, tSec, art);

    if (!this.busy) return;
    if (t >= TOTAL_MS) {
      this.cancel(false);
    } else {
      this.raf = requestAnimationFrame(this.tick);
    }
  };

  cancel(commit: boolean): void {
    this.runId++;
    if (commit) this.commit();
    this.pending = null;
    if (!this.busy) return;
    this.busy = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    clearTimeout(this.safety);
    this.safety = 0;
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibility);

    try {
      this.vt?.skipTransition();
    } catch {
      /* ignore */
    }
    this.vt = null;

    document.documentElement?.classList.remove('kyoto-burn-vt');
    document.documentElement?.style.removeProperty('--kyoto-burn-clip');
    this.canvas?.remove();
    this.canvas = null;
    this.g = null;
    this.targetRect = null;
    document.body?.classList.remove('kyoto-route-busy');

    const done = this.done;
    this.done = null;
    try {
      done?.();
    } catch {
      /* ignore */
    }
    try {
      window.dispatchEvent(new CustomEvent('zincate:route-transition-end'));
    } catch {
      /* ignore */
    }
  }

  destroy(): void {
    this.cancel(true);
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.onClick, true);
    }
    this.art = null;
  }
}

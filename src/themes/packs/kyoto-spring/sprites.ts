/* ==========================================================================
   Zincate Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   Pre-Rendered Offscreen Sprite Bank
   - Zero `ctx.shadowBlur` inside rAF loops.
   - Lazy build & cache of watercolor/painterly Dark & Light sprites.
   ========================================================================== */

const TWO_PI = Math.PI * 2;

function makeOffscreen(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export class KyotoSpriteBank {
  private darkBuilt = false;
  private lightBuilt = false;

  // Dark Mode sprites (3 depths x 3 distinct lantern silhouettes = 9 cached sprites)
  skyLanterns: HTMLCanvasElement[] = []; // indexed [depth * 3 + variant], also [0..2] kept compatible
  sparkGlows: HTMLCanvasElement[] = []; // 0: champagneGold, 1: warmAmber, 2: pastelRose, 3: plumPink, 4: ivoryCore
  waterHaloGold: HTMLCanvasElement | null = null;
  waterHaloRose: HTMLCanvasElement | null = null;
  waterHaloIndigo: HTMLCanvasElement | null = null;
  fireflyGlow: HTMLCanvasElement | null = null;

  // Light Mode sprites
  sakuraPetals: HTMLCanvasElement[] = [];
  butterflyWings: HTMLCanvasElement[] = []; // right half wing; renderer mirrors left half
  dragonflyWings: HTMLCanvasElement[] = []; // 0: turquoise tint, 1: amber tint
  pollenGlow: HTMLCanvasElement | null = null;
  mistWisp: HTMLCanvasElement | null = null;
  causticGlow: HTMLCanvasElement | null = null;

  // Shared Washi mulberry paper textures, gold-leaf mote & Sumi-e ink wash blot sprites
  private washiLightUrl = '';
  private washiDarkUrl = '';
  goldLeafMote: HTMLCanvasElement | null = null;
  inkBlots: HTMLCanvasElement[] = [];

  ensureDark(): void {
    if (this.darkBuilt) return;
    // 3 depths x 3 distinct handmade paper lantern variants (high-fill 58% W x 66% H)
    this.skyLanterns = [
      this.buildSkyLanternSprite(44, 58, 'far', 0),
      this.buildSkyLanternSprite(44, 58, 'far', 1),
      this.buildSkyLanternSprite(44, 58, 'far', 2),
      this.buildSkyLanternSprite(68, 90, 'mid', 0),
      this.buildSkyLanternSprite(68, 90, 'mid', 1),
      this.buildSkyLanternSprite(68, 90, 'mid', 2),
      this.buildSkyLanternSprite(96, 128, 'near', 0),
      this.buildSkyLanternSprite(96, 128, 'near', 1),
      this.buildSkyLanternSprite(96, 128, 'near', 2)
    ];

    const sparkPalettes: Array<[string, string]> = [
      ['255, 248, 214', '242, 200, 108'], // 0: champagne gold
      ['255, 232, 180', '238, 146, 62'],  // 1: warm amber
      ['255, 232, 240', '235, 142, 174'], // 2: pastel rose
      ['248, 216, 238', '198, 118, 186'], // 3: plum pink
      ['255, 253, 240', '255, 242, 206']  // 4: ivory core
    ];
    this.sparkGlows = sparkPalettes.map(([core, halo]) => this.buildRadialGlow(32, core, halo, 0.96, 0.44));

    this.waterHaloGold = this.buildEllipticalGlow(72, 28, '255, 224, 148', '234, 152, 66', 0.46);
    this.waterHaloRose = this.buildEllipticalGlow(72, 28, '255, 208, 226', '224, 126, 158', 0.42);
    this.waterHaloIndigo = this.buildEllipticalGlow(96, 34, '164, 194, 244', '74, 106, 172', 0.24);
    this.fireflyGlow = this.buildRadialGlow(28, '255, 248, 212', '238, 178, 72', 0.95, 0.42);
    if (!this.goldLeafMote) this.goldLeafMote = this.buildGoldLeafSprite(24);
    this.ensureInkBlots();
    this.darkBuilt = true;
  }

  ensureInkBlots(): void {
    if (this.inkBlots.length > 0) return;
    this.inkBlots = [
      this.buildInkBlotSprite(256, 4021),
      this.buildInkBlotSprite(256, 8813),
      this.buildInkBlotSprite(256, 1297)
    ];
  }

  /**
   * Generates a cached 256x256 tileable Japanese Washi mulberry paper texture
   * with organic watercolor washes, 260 curved kozo fibers & fine tooth grain.
   */
  getWashiTextureDataUrl(isDark: boolean): string {
    if (isDark && this.washiDarkUrl) return this.washiDarkUrl;
    if (!isDark && this.washiLightUrl) return this.washiLightUrl;
    try {
      const sz = 256;
      const c = makeOffscreen(sz, sz);
      const cx = c.getContext('2d');
      if (!cx) return '';

      let seed = isDark ? 918273 : 543219;
      const rnd = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      // 1. Subtle watercolor cloud washes for organic non-uniform paper tone
      const washCount = 9;
      for (let i = 0; i < washCount; i++) {
        const wx = rnd() * sz;
        const wy = rnd() * sz;
        const wr = 42 + rnd() * 72;
        const col = isDark
          ? (i % 3 === 0 ? '88, 106, 158' : i % 3 === 1 ? '44, 58, 96' : '152, 118, 88')
          : (i % 3 === 0 ? '248, 224, 212' : i % 3 === 1 ? '236, 226, 206' : '246, 218, 228');
        const op = isDark ? 0.055 : 0.085;
        // Wrap around edges so tiling is seamless
        for (const ox of [-sz, 0, sz]) {
          for (const oy of [-sz, 0, sz]) {
            const x = wx + ox;
            const y = wy + oy;
            if (x + wr < 0 || x - wr > sz || y + wr < 0 || y - wr > sz) continue;
            const g = cx.createRadialGradient(x, y, 2, x, y, wr);
            g.addColorStop(0, `rgba(${col}, ${op})`);
            g.addColorStop(0.6, `rgba(${col}, ${(op * 0.45).toFixed(3)})`);
            g.addColorStop(1, `rgba(${col}, 0)`);
            cx.fillStyle = g;
            cx.beginPath();
            cx.arc(x, y, wr, 0, TWO_PI);
            cx.fill();
          }
        }
      }

      // 2. Micro-grain organic paper tooth
      const img = cx.getImageData(0, 0, sz, sz);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const n = (rnd() - 0.5) * (isDark ? 16 : 18);
        if (isDark) {
          d[i] = Math.min(255, Math.max(0, d[i] + 150 + n));
          d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + 164 + n));
          d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + 205 + n));
          d[i + 3] = Math.min(255, d[i + 3] + Math.round(rnd() * 14));
        } else {
          d[i] = Math.min(255, Math.max(0, d[i] + 178 + n));
          d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + 156 + n));
          d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + 132 + n));
          d[i + 3] = Math.min(255, d[i + 3] + Math.round(rnd() * 15));
        }
      }
      cx.putImageData(img, 0, 0);

      // 3. 260 delicate curved translucent kozo / mulberry paper fibers (seamless wrap)
      cx.lineCap = 'round';
      for (let i = 0; i < 260; i++) {
        const fx = rnd() * sz;
        const fy = rnd() * sz;
        const len = 8 + rnd() * 26;
        const ang = rnd() * TWO_PI;
        const bend = (rnd() - 0.5) * len * 0.45;
        const ex = Math.cos(ang) * len;
        const ey = Math.sin(ang) * len;
        const cpx = ex * 0.5 - Math.sin(ang) * bend;
        const cpy = ey * 0.5 + Math.cos(ang) * bend;

        const isHighlight = rnd() < 0.42;
        if (isDark) {
          cx.strokeStyle = isHighlight
            ? `rgba(218, 228, 255, ${(0.045 + rnd() * 0.055).toFixed(3)})`
            : `rgba(232, 198, 134, ${(0.035 + rnd() * 0.045).toFixed(3)})`;
        } else {
          cx.strokeStyle = isHighlight
            ? `rgba(255, 252, 245, ${(0.22 + rnd() * 0.24).toFixed(3)})`
            : `rgba(176, 146, 118, ${(0.075 + rnd() * 0.075).toFixed(3)})`;
        }
        cx.lineWidth = 0.45 + rnd() * 0.55;

        for (const ox of [-sz, 0, sz]) {
          for (const oy of [-sz, 0, sz]) {
            const sx = fx + ox;
            const sy = fy + oy;
            if (sx < -40 || sx > sz + 40 || sy < -40 || sy > sz + 40) continue;
            cx.beginPath();
            cx.moveTo(sx, sy);
            cx.quadraticCurveTo(sx + cpx, sy + cpy, sx + ex, sy + ey);
            cx.stroke();
          }
        }
      }

      const url = c.toDataURL('image/png');
      if (isDark) this.washiDarkUrl = url;
      else this.washiLightUrl = url;
      return url;
    } catch {
      return '';
    }
  }

  private buildInkBlotSprite(size: number, seedInit: number): HTMLCanvasElement {
    const c = makeOffscreen(size, size);
    const cx = c.getContext('2d');
    if (!cx) return c;
    let s = seedInit >>> 0;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const mid = size * 0.5;
    // Layered silky Sumi-e indigo ink clouds — monotonic dark-indigo alpha falloff (zero ring edges!)
    for (let i = 0; i < 11; i++) {
      const ang = (i / 11) * TWO_PI + rnd() * 0.65;
      const dist = i === 0 ? 0 : size * (0.08 + rnd() * 0.17);
      const bx = mid + Math.cos(ang) * dist;
      const by = mid + Math.sin(ang) * dist;
      const br = size * (i === 0 ? 0.36 : 0.16 + rnd() * 0.13);
      const g = cx.createRadialGradient(bx, by, 0, bx, by, br);
      const col = i % 3 === 0 ? '8, 12, 26' : i % 3 === 1 ? '11, 17, 36' : '15, 22, 46';
      g.addColorStop(0.0, `rgba(${col}, 0.68)`);
      g.addColorStop(0.38, `rgba(${col}, 0.44)`);
      g.addColorStop(0.72, `rgba(${col}, 0.14)`);
      g.addColorStop(1.0, `rgba(${col}, 0)`);
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(bx, by, br, 0, TWO_PI);
      cx.fill();
    }
    return c;
  }

  ensureLight(): void {
    if (this.lightBuilt) return;
    this.sakuraPetals = [
      this.buildPetalVariant(0), // front ivory-blush notched
      this.buildPetalVariant(1), // front sakura-pink
      this.buildPetalVariant(2), // 3/4 angled crescent blush
      this.buildPetalVariant(3), // folded/cupped rose with crease
      this.buildPetalVariant(4), // slender side-profile peach
      this.buildPetalVariant(5)  // small pale-ivory rounded bud petal
    ];

    this.butterflyWings = [
      this.buildButterflyWingHalf('#fff6da', '#f2cb7a', '#9c6c38'), // cream-gold swallowtail
      this.buildButterflyWingHalf('#ffeef5', '#ea9cb8', '#8f4d66'), // sakura-blush
      this.buildButterflyWingHalf('#edf8ff', '#8bc4dd', '#446d86')  // pale-sky
    ];

    this.dragonflyWings = [
      this.buildDragonflyWing('rgba(202, 244, 244, 0.72)', 'rgba(92, 166, 174, 0.46)'),
      this.buildDragonflyWing('rgba(255, 240, 212, 0.70)', 'rgba(188, 146, 86, 0.44)')
    ];

    this.pollenGlow = this.buildRadialGlow(24, '255, 250, 224', '244, 212, 126', 0.88, 0.36);
    if (!this.goldLeafMote) this.goldLeafMote = this.buildGoldLeafSprite(24);
    this.mistWisp = this.buildMistWisp(240, 68);
    this.causticGlow = this.buildEllipticalGlow(64, 26, '244, 255, 250', '166, 226, 220', 0.34);
    this.lightBuilt = true;
  }

  private buildGoldLeafSprite(size: number): HTMLCanvasElement {
    const c = makeOffscreen(size, size);
    const cx = c.getContext('2d');
    if (!cx) return c;
    const h = size * 0.5;
    const halo = cx.createRadialGradient(h, h, 0, h, h, h);
    halo.addColorStop(0.0, 'rgba(255, 246, 200, 0.88)');
    halo.addColorStop(0.35, 'rgba(236, 188, 92, 0.34)');
    halo.addColorStop(1.0, 'rgba(236, 188, 92, 0)');
    cx.fillStyle = halo;
    cx.fillRect(0, 0, size, size);

    cx.save();
    cx.translate(h, h);
    cx.rotate(0.45);
    const fg = cx.createLinearGradient(-4, -3, 4, 3);
    fg.addColorStop(0, '#fff7cf');
    fg.addColorStop(0.55, '#ecc15f');
    fg.addColorStop(1, '#c58c30');
    cx.fillStyle = fg;
    cx.beginPath();
    cx.moveTo(-4.2, -1.6);
    cx.lineTo(1.2, -4.0);
    cx.lineTo(4.4, 1.4);
    cx.lineTo(-1.8, 3.6);
    cx.closePath();
    cx.fill();
    cx.restore();
    return c;
  }

  private buildRadialGlow(
    size: number,
    coreRgb: string,
    haloRgb: string,
    coreAlpha: number,
    midAlpha: number
  ): HTMLCanvasElement {
    const c = makeOffscreen(size, size);
    const cx = c.getContext('2d');
    if (!cx) return c;
    const h = size * 0.5;
    const g = cx.createRadialGradient(h, h, 0, h, h, h);
    g.addColorStop(0, `rgba(${coreRgb}, ${coreAlpha})`);
    g.addColorStop(0.28, `rgba(${haloRgb}, ${midAlpha})`);
    g.addColorStop(0.66, `rgba(${haloRgb}, ${(midAlpha * 0.24).toFixed(3)})`);
    g.addColorStop(1, `rgba(${haloRgb}, 0)`);
    cx.fillStyle = g;
    cx.fillRect(0, 0, size, size);
    return c;
  }

  private buildEllipticalGlow(
    w: number,
    h: number,
    coreRgb: string,
    haloRgb: string,
    peakAlpha: number
  ): HTMLCanvasElement {
    const c = makeOffscreen(w, h);
    const cx = c.getContext('2d');
    if (!cx) return c;
    cx.save();
    cx.translate(w * 0.5, h * 0.5);
    cx.scale(w * 0.5, h * 0.5);
    const g = cx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${coreRgb}, ${peakAlpha})`);
    g.addColorStop(0.45, `rgba(${haloRgb}, ${(peakAlpha * 0.45).toFixed(3)})`);
    g.addColorStop(1, `rgba(${haloRgb}, 0)`);
    cx.fillStyle = g;
    cx.beginPath();
    cx.arc(0, 0, 1, 0, TWO_PI);
    cx.fill();
    cx.restore();
    return c;
  }

  private buildSkyLanternSprite(
    w: number,
    h: number,
    depth: 'far' | 'mid' | 'near',
    variant: 0 | 1 | 2 = 0
  ): HTMLCanvasElement {
    const c = makeOffscreen(w, h);
    const cx = c.getContext('2d');
    if (!cx) return c;

    const midX = w * 0.5;
    const midY = h * 0.52;
    const glowR = w * 0.48;

    // Soft restrained outer halo (warm amber / saffron / rose-gold)
    const halo = cx.createRadialGradient(midX, midY, 1, midX, midY, glowR);
    const glowOp = depth === 'far' ? 0.46 : depth === 'mid' ? 0.50 : 0.56;
    const haloRgb = variant === 2 ? '242, 162, 146' : variant === 1 ? '240, 144, 58' : '244, 174, 78';
    halo.addColorStop(0.0, `rgba(255, 240, 194, ${glowOp})`);
    halo.addColorStop(0.42, `rgba(${haloRgb}, ${(glowOp * 0.42).toFixed(3)})`);
    halo.addColorStop(0.76, `rgba(210, 102, 48, ${(glowOp * 0.12).toFixed(3)})`);
    halo.addColorStop(1.0, 'rgba(210, 102, 48, 0)');
    cx.fillStyle = halo;
    cx.fillRect(0, 0, w, h);

    // High-fill paper lantern body (~58% width x ~66% height -> crisp readable craft!)
    const bw = w * (variant === 1 ? 0.52 : variant === 2 ? 0.60 : 0.58);
    const bh = h * (variant === 1 ? 0.70 : 0.66);
    const topY = midY - bh * 0.52;
    const botY = midY + bh * 0.48;

    cx.beginPath();
    if (variant === 1) {
      // Variant 1: Tall ceremonial Chōchin oval paper lantern
      cx.moveTo(midX - bw * 0.34, botY);
      cx.bezierCurveTo(midX - bw * 0.62, midY + bh * 0.24, midX - bw * 0.62, topY + bh * 0.22, midX - bw * 0.34, topY);
      cx.lineTo(midX + bw * 0.34, topY);
      cx.bezierCurveTo(midX + bw * 0.62, topY + bh * 0.22, midX + bw * 0.62, midY + bh * 0.24, midX + bw * 0.34, botY);
    } else if (variant === 2) {
      // Variant 2: Rounded rose-gold festival paper lantern
      cx.moveTo(midX - bw * 0.36, botY);
      cx.bezierCurveTo(midX - bw * 0.68, midY + bh * 0.18, midX - bw * 0.68, topY + bh * 0.20, midX - bw * 0.38, topY + bh * 0.04);
      cx.quadraticCurveTo(midX, topY - bh * 0.14, midX + bw * 0.38, topY + bh * 0.04);
      cx.bezierCurveTo(midX + bw * 0.68, topY + bh * 0.20, midX + bw * 0.68, midY + bh * 0.18, midX + bw * 0.36, botY);
    } else {
      // Variant 0: Classic tapered Kōmō-tōrō sky lantern
      cx.moveTo(midX - bw * 0.34, botY);
      cx.bezierCurveTo(midX - bw * 0.56, midY + bh * 0.12, midX - bw * 0.68, topY + bh * 0.28, midX - bw * 0.46, topY + bh * 0.06);
      cx.quadraticCurveTo(midX, topY - bh * 0.18, midX + bw * 0.46, topY + bh * 0.06);
      cx.bezierCurveTo(midX + bw * 0.68, topY + bh * 0.28, midX + bw * 0.56, midY + bh * 0.12, midX + bw * 0.34, botY);
    }
    cx.closePath();

    // Rich vertical translucent paper shading
    const bodyGrad = cx.createLinearGradient(0, topY - bh * 0.08, 0, botY);
    if (variant === 2) {
      bodyGrad.addColorStop(0.0, '#7D353C');
      bodyGrad.addColorStop(0.24, '#BD5E5F');
      bodyGrad.addColorStop(0.58, '#EFA084');
      bodyGrad.addColorStop(0.84, '#FFD6A6');
      bodyGrad.addColorStop(1.0, '#FFF4D8');
    } else if (variant === 1) {
      bodyGrad.addColorStop(0.0, '#8A2F1C');
      bodyGrad.addColorStop(0.22, '#CC5828');
      bodyGrad.addColorStop(0.56, '#F29A3E');
      bodyGrad.addColorStop(0.84, '#FFD57C');
      bodyGrad.addColorStop(1.0, '#FFF2C4');
    } else {
      bodyGrad.addColorStop(0.0, '#87361E');
      bodyGrad.addColorStop(0.24, '#C9622B');
      bodyGrad.addColorStop(0.56, '#F2A84B');
      bodyGrad.addColorStop(0.84, '#FFDC88');
      bodyGrad.addColorStop(1.0, '#FFF6CE');
    }
    cx.fillStyle = bodyGrad;
    cx.fill();

    // Cylindrical edge shadow for true 3D paper volume
    const sideShade = cx.createLinearGradient(midX - bw * 0.62, midY, midX + bw * 0.62, midY);
    sideShade.addColorStop(0.0, 'rgba(72, 22, 12, 0.42)');
    sideShade.addColorStop(0.26, 'rgba(72, 22, 12, 0)');
    sideShade.addColorStop(0.74, 'rgba(72, 22, 12, 0)');
    sideShade.addColorStop(1.0, 'rgba(72, 22, 12, 0.42)');
    cx.fillStyle = sideShade;
    cx.fill();

    // Outer delicate dark paper seam
    cx.strokeStyle = 'rgba(78, 28, 16, 0.54)';
    cx.lineWidth = depth === 'near' ? 1.15 : depth === 'mid' ? 0.85 : 0.6;
    cx.stroke();

    // Visible bamboo frame ribs across all depths so lanterns never read as plain dots
    cx.strokeStyle = 'rgba(98, 36, 18, 0.36)';
    cx.lineWidth = depth === 'near' ? 0.95 : depth === 'mid' ? 0.72 : 0.5;
    if (variant === 1) {
      // Horizontal Chōchin bamboo rings
      [0.24, 0.44, 0.64, 0.82].forEach((rf) => {
        const ry = topY + bh * rf;
        const hw = bw * (0.48 + Math.sin(rf * Math.PI) * 0.11);
        cx.beginPath();
        cx.moveTo(midX - hw, ry);
        cx.quadraticCurveTo(midX, ry + bh * 0.045, midX + hw, ry);
        cx.stroke();
      });
      // Lacquer top & bottom collars
      cx.fillStyle = 'rgba(42, 22, 20, 0.86)';
      cx.fillRect(midX - bw * 0.34, topY - 1.5, bw * 0.68, depth === 'near' ? 4.2 : 2.8);
      cx.fillRect(midX - bw * 0.34, botY - (depth === 'near' ? 3.2 : 2.0), bw * 0.68, depth === 'near' ? 4.2 : 2.8);
    } else {
      // Vertical curved bamboo frame ribs
      const ribFracs = depth === 'far' ? [-0.20, 0.20] : [-0.28, 0, 0.28];
      ribFracs.forEach((frac) => {
        cx.beginPath();
        cx.moveTo(midX + bw * frac * 0.72, botY);
        cx.quadraticCurveTo(midX + bw * frac * 1.18, midY, midX + bw * frac * 0.82, topY + bh * 0.03);
        cx.stroke();
      });
      if (depth !== 'far') {
        // Horizontal paper waist band
        cx.strokeStyle = 'rgba(110, 42, 20, 0.30)';
        cx.beginPath();
        cx.moveTo(midX - bw * 0.54, midY - bh * 0.02);
        cx.quadraticCurveTo(midX, midY + bh * 0.06, midX + bw * 0.54, midY - bh * 0.02);
        cx.stroke();
      }
      // Subtle top ring & dark bottom candle rim
      cx.strokeStyle = 'rgba(72, 28, 16, 0.62)';
      cx.lineWidth = depth === 'near' ? 1.2 : 0.8;
      cx.beginPath();
      cx.ellipse(midX, topY + bh * 0.03, bw * 0.24, bh * 0.035, 0, 0, TWO_PI);
      cx.stroke();

      cx.fillStyle = 'rgba(54, 22, 14, 0.78)';
      cx.fillRect(midX - bw * 0.35, botY - (depth === 'near' ? 2.4 : 1.5), bw * 0.70, depth === 'near' ? 3.2 : 2.2);
    }

    // Bright incandescent candle core inside lower paper aperture
    const flameY = botY - bh * 0.22;
    const flame = cx.createRadialGradient(midX, flameY, 0.4, midX, flameY, bw * 0.46);
    flame.addColorStop(0.0, 'rgba(255, 255, 248, 0.96)');
    flame.addColorStop(0.38, 'rgba(255, 240, 178, 0.78)');
    flame.addColorStop(1.0, 'rgba(255, 214, 118, 0)');
    cx.fillStyle = flame;
    cx.beginPath();
    cx.arc(midX, flameY, bw * 0.46, 0, TWO_PI);
    cx.fill();

    return c;
  }

  private buildPetalVariant(variant: number): HTMLCanvasElement {
    // High-resolution 64x64 sprite with ~84% fill so silhouettes read boldly!
    const c = makeOffscreen(64, 64);
    const cx = c.getContext('2d');
    if (!cx) return c;
    cx.save();
    cx.translate(32, 33);

    if (variant === 0 || variant === 1) {
      // Classic front-facing notched sakura petals (rich blush contrast on Washi!)
      const [tip, mid, base] = variant === 0
        ? ['#FFECF3', '#F49BBC', '#D1507B']
        : ['#FFD7E6', '#EB82AA', '#BE3F6A'];
      cx.beginPath();
      cx.moveTo(0, 21);
      cx.bezierCurveTo(-20, 9.5, -24, -14, -6.5, -26.5);
      cx.quadraticCurveTo(0, -18, 6.5, -26.5);
      cx.bezierCurveTo(24, -14, 20, 9.5, 0, 21);
      cx.closePath();

      const g = cx.createLinearGradient(0, -26, 0, 20);
      g.addColorStop(0, tip);
      g.addColorStop(0.55, mid);
      g.addColorStop(1, base);
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = 'rgba(132, 46, 74, 0.56)';
      cx.lineWidth = 1.15;
      cx.stroke();

      cx.strokeStyle = 'rgba(255, 255, 255, 0.64)';
      cx.lineWidth = 0.9;
      cx.beginPath();
      cx.moveTo(0, 14);
      cx.quadraticCurveTo(1.8, -3, 0, -15);
      cx.stroke();
    } else if (variant === 2) {
      // 3/4 angled curved crescent blush petal
      cx.beginPath();
      cx.moveTo(-3, 22);
      cx.bezierCurveTo(-21, 7, -16, -19, 4.5, -25.5);
      cx.quadraticCurveTo(6.5, -16.5, 13, -21);
      cx.bezierCurveTo(21.5, -7, 12.5, 12, -3, 22);
      cx.closePath();

      const g = cx.createLinearGradient(-12, -24, 12, 20);
      g.addColorStop(0, '#FFE9F1');
      g.addColorStop(0.54, '#EC8CAD');
      g.addColorStop(1, '#C2466F');
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = 'rgba(130, 44, 72, 0.54)';
      cx.lineWidth = 1.1;
      cx.stroke();

      cx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
      cx.lineWidth = 0.85;
      cx.beginPath();
      cx.moveTo(-1.5, 14.5);
      cx.quadraticCurveTo(5.5, -3, 4.2, -17);
      cx.stroke();
    } else if (variant === 3) {
      // Folded/cupped rose petal with distinct inner curl & crease shadow
      cx.beginPath();
      cx.moveTo(0, 20.5);
      cx.bezierCurveTo(-18.5, 8.5, -20, -16, -4.5, -24);
      cx.quadraticCurveTo(1.5, -16, 8, -22);
      cx.bezierCurveTo(17.5, -11.5, 16, 8.5, 0, 20.5);
      cx.closePath();

      const g = cx.createLinearGradient(-14, -20, 14, 18);
      g.addColorStop(0, '#FFE8F0');
      g.addColorStop(0.52, '#EE9BB8');
      g.addColorStop(1, '#C35276');
      cx.fillStyle = g;
      cx.fill();

      cx.fillStyle = 'rgba(255, 246, 250, 0.64)';
      cx.beginPath();
      cx.moveTo(0, 16);
      cx.bezierCurveTo(-6, 3, -3, -14.5, 6, -20.5);
      cx.bezierCurveTo(13, -8.5, 9.5, 7, 0, 16);
      cx.closePath();
      cx.fill();

      cx.strokeStyle = 'rgba(136, 54, 80, 0.36)';
      cx.lineWidth = 0.9;
      cx.beginPath();
      cx.moveTo(0, 16);
      cx.quadraticCurveTo(-2, -3, 4.5, -19.5);
      cx.stroke();
    } else if (variant === 4) {
      // Slender wind-swept side-profile peach-blush petal
      cx.beginPath();
      cx.moveTo(-22, 10.5);
      cx.bezierCurveTo(-6, -13, 15, -16, 24, -3);
      cx.bezierCurveTo(16, 9, -6, 13.5, -22, 10.5);
      cx.closePath();

      const g = cx.createLinearGradient(-22, 0, 24, -6);
      g.addColorStop(0, '#D47656');
      g.addColorStop(0.50, '#F4BCA6');
      g.addColorStop(1, '#FFF1EA');
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = 'rgba(148, 72, 56, 0.44)';
      cx.lineWidth = 0.95;
      cx.stroke();
    } else {
      // Rounded delicate ivory-sakura bud petal
      cx.beginPath();
      cx.moveTo(0, 17.5);
      cx.bezierCurveTo(-15.5, 8, -16.5, -12, -3.2, -19.5);
      cx.quadraticCurveTo(0, -15, 3.2, -19.5);
      cx.bezierCurveTo(16.5, -12, 15.5, 8, 0, 17.5);
      cx.closePath();

      const g = cx.createLinearGradient(0, -19, 0, 17);
      g.addColorStop(0, '#FFEBF3');
      g.addColorStop(0.58, '#F29FBD');
      g.addColorStop(1, '#CC5A80');
      cx.fillStyle = g;
      cx.fill();
      cx.strokeStyle = 'rgba(134, 52, 78, 0.52)';
      cx.lineWidth = 1.05;
      cx.stroke();
    }

    cx.restore();
    return c;
  }

  private buildButterflyWingHalf(tipCol: string, mainCol: string, rimCol: string): HTMLCanvasElement {
    // Draws RIGHT wing anchored at (4, 24) inside a 32x48 canvas
    const c = makeOffscreen(32, 48);
    const cx = c.getContext('2d');
    if (!cx) return c;

    cx.save();
    cx.translate(3, 24);

    // Forewing (upper large sweeping wing)
    const fg = cx.createLinearGradient(0, -18, 26, 2);
    fg.addColorStop(0, tipCol);
    fg.addColorStop(0.58, mainCol);
    fg.addColorStop(1, rimCol);
    cx.beginPath();
    cx.moveTo(0, -1);
    cx.bezierCurveTo(8, -16, 24, -20, 26, -8);
    cx.bezierCurveTo(27, -1, 16, 4, 0, 2);
    cx.closePath();
    cx.fillStyle = fg;
    cx.fill();
    cx.strokeStyle = rimCol;
    cx.globalAlpha = 0.58;
    cx.lineWidth = 0.85;
    cx.stroke();

    // Hindwing (lower scalloped rounded wing)
    cx.globalAlpha = 1;
    const hg = cx.createLinearGradient(0, 0, 18, 18);
    hg.addColorStop(0, tipCol);
    hg.addColorStop(0.68, mainCol);
    hg.addColorStop(1, rimCol);
    cx.beginPath();
    cx.moveTo(0, 1);
    cx.bezierCurveTo(10, 0, 19, 6, 15, 14);
    cx.bezierCurveTo(11, 20, 3, 18, 0, 6);
    cx.closePath();
    cx.fillStyle = hg;
    cx.fill();
    cx.strokeStyle = rimCol;
    cx.globalAlpha = 0.52;
    cx.lineWidth = 0.75;
    cx.stroke();

    // Delicate inner pearlescent spot highlights
    cx.globalAlpha = 0.72;
    cx.fillStyle = '#ffffff';
    cx.beginPath();
    cx.ellipse(16, -9, 3.2, 1.9, -0.35, 0, TWO_PI);
    cx.fill();
    cx.beginPath();
    cx.ellipse(9, 10, 2.0, 1.3, 0.4, 0, TWO_PI);
    cx.fill();
    cx.restore();
    return c;
  }

  private buildDragonflyWing(fillRgba: string, veinRgba: string): HTMLCanvasElement {
    // Draws single slender translucent wing anchored at (2, 8)
    const c = makeOffscreen(36, 16);
    const cx = c.getContext('2d');
    if (!cx) return c;
    cx.save();
    cx.translate(2, 8);
    cx.beginPath();
    cx.moveTo(0, 0);
    cx.bezierCurveTo(8, -6.5, 24, -6.2, 32, -1);
    cx.bezierCurveTo(33, 2.5, 20, 5.8, 0, 1.5);
    cx.closePath();
    cx.fillStyle = fillRgba;
    cx.fill();
    cx.strokeStyle = veinRgba;
    cx.lineWidth = 0.65;
    cx.stroke();
    // Subtle central vein
    cx.beginPath();
    cx.moveTo(2, 0.4);
    cx.quadraticCurveTo(15, -2.0, 28, -0.8);
    cx.stroke();
    cx.restore();
    return c;
  }

  private buildMistWisp(w: number, h: number): HTMLCanvasElement {
    const c = makeOffscreen(w, h);
    const cx = c.getContext('2d');
    if (!cx) return c;
    const blobs: Array<[number, number, number, number, number]> = [
      [0.24, 0.56, 0.24, 0.36, 0.36],
      [0.46, 0.48, 0.32, 0.42, 0.42],
      [0.68, 0.54, 0.26, 0.36, 0.34]
    ];
    for (const [bx, by, rx, ry, op] of blobs) {
      cx.save();
      cx.translate(w * bx, h * by);
      cx.scale(w * rx, h * ry);
      const g = cx.createRadialGradient(0, 0, 0.05, 0, 0, 1);
      g.addColorStop(0, `rgba(255, 250, 242, ${op})`);
      g.addColorStop(0.62, `rgba(255, 240, 232, ${(op * 0.36).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 240, 232, 0)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(0, 0, 1, 0, TWO_PI);
      cx.fill();
      cx.restore();
    }
    return c;
  }
}

export const kyotoSprites = new KyotoSpriteBank();

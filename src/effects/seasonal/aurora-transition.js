/* ==========================================================================
   Zincate Seasonal Effects — Dark Mode WebGL 1 Volumetric Aurora Transition
   "Bay xuyên cửa sổ lên trời cao ngắm Cực Quang 3D"
   - Pure WebGL 1 GLSL Classic Script (zero external libraries)
   - 32-step volumetric raymarching + Interleaved Gradient Noise dithering
   - 3 depth-layered folding vertical aurora curtains + fine vertical rays
   - Altitude spectral grading (emerald -> teal -> arctic blue -> violet)
     with delicate lower-fringe N2 magenta emission + ACES Filmic Tone Mapping
   - 3D 4-pane walnut wooden window & crimson velvet curtains matching Dark Mode banner
   - Smooth CSS fallback if WebGL 1 is unavailable or context is lost
   - Idle 0% GPU: stops rAF, clears buffer, display:none, pointer-events:none
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate && window.Zincate.Effects && window.Zincate.Effects.seasonal;
  if (!NS) return;
  var S = NS.state;

  var FULL_DURATION_MS = 1960;
  var REVEAL_DURATION_MS = 920;
  var ROUTE_COMMIT_MS = 980; // Exact 50% midpoint under 100% sky/aurora coverage

  var CANVAS_ID = 'xmasAuroraCanvas';
  var FALLBACK_ID = 'xmasAuroraFallback';
  var ZOOM_CLASS = 'xmas-aurora-zoom';

  var canvas = null;
  var fallbackEl = null;
  var gl = null;
  var program = null;
  var vbo = null;
  var uniforms = null;
  var backend = 'none'; // 'none' | 'webgl1' | 'css'
  var initTried = false;
  var contextLost = false;
  var curW = 0;
  var curH = 0;
  var curDpr = 1;
  var activeMode = 'full';
  var activeDir = 1;
  var activeSeed = 1.0;

  /* ----------------------------------------------------------------------
     GLSL SHADERS (STRICT WebGL 1 / GLSL ES 1.00)
     ---------------------------------------------------------------------- */
  var VERT_SRC = [
    'attribute vec2 aPos;',
    'void main() {',
    '  gl_Position = vec4(aPos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAG_SRC = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    '',
    'uniform vec2 uRes;',
    'uniform float uTime;',
    'uniform float uProgress;',
    'uniform float uDir;',
    'uniform float uSeed;',
    '',
    'float sat(float x) { return clamp(x, 0.0, 1.0); }',
    'float easeInCubic(float x) { return x * x * x; }',
    'float easeOutCubic(float x) { float inv = 1.0 - x; return 1.0 - inv * inv * inv; }',
    'float easeInOutCubic(float x) {',
    '  return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5;',
    '}',
    '',
    '// Interleaved Gradient Noise (eliminates horizontal raymarch banding)',
    'float ignNoise(vec2 p) {',
    '  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));',
    '}',
    '',
    'float hash12(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * 0.1031);',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.x + p3.y) * p3.z);',
    '}',
    '',
    'vec2 hash22(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.xx + p3.yz) * p3.zy);',
    '}',
    '',
    'float vnoise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(',
    '    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),',
    '    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),',
    '    u.y',
    '  );',
    '}',
    '',
    '// Compact 3-octave FBM for sweeping S-curve folds',
    'float fbm3(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.5;',
    '  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);',
    '  for (int i = 0; i < 3; i++) {',
    '    v += a * vnoise(p);',
    '    p = m * p * 2.03 + vec2(17.1, 31.7);',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    '',
    '// ACES Filmic Tone Mapping (mandatory for luminous, glare-free Dark Mode)',
    'vec3 acesToneMap(vec3 x) {',
    '  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);',
    '}',
    '',
    '// Multi-layer crisp 3D starfield (steady pinpricks + gentle bright twinkle)',
    'vec3 renderStars(vec3 rd, float t) {',
    '  vec3 col = vec3(0.0);',
    '  float skyVis = smoothstep(-0.02, 0.24, rd.y);',
    '  if (skyVis <= 0.001) return col;',
    '',
    '  vec2 sp = rd.xz / (max(rd.y, 0.08) + 0.28);',
    '',
    '  // Layer 1: Dense small steady stars',
    '  vec2 g1 = sp * 78.0;',
    '  vec2 i1 = floor(g1);',
    '  vec2 f1 = fract(g1) - 0.5;',
    '  vec2 r1 = hash22(i1 + vec2(uSeed * 3.1, 11.7));',
    '  if (r1.x > 0.80) {',
    '    vec2 o1 = (r1 - 0.5) * 0.55;',
    '    float d1 = length(f1 - o1);',
    '    float s1 = smoothstep(0.085, 0.0, d1);',
    '    float tint = fract(r1.y * 13.7);',
    '    vec3 c1 = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.93, 0.80), tint);',
    '    col += c1 * s1 * (0.28 + 0.42 * r1.y);',
    '  }',
    '',
    '  // Layer 2: Larger bright twinkling stars',
    '  vec2 g2 = sp * 28.0 + vec2(5.4, -2.1);',
    '  vec2 i2 = floor(g2);',
    '  vec2 f2 = fract(g2) - 0.5;',
    '  vec2 r2 = hash22(i2 + vec2(23.1, uSeed * 5.3));',
    '  if (r2.x > 0.88) {',
    '    vec2 o2 = (r2 - 0.5) * 0.50;',
    '    float d2 = length(f2 - o2);',
    '    float tw = 0.72 + 0.28 * sin(t * (2.1 + r2.y * 2.5) + r2.x * 40.0);',
    '    float core = smoothstep(0.070, 0.0, d2);',
    '    float halo = exp(-d2 * 18.0) * 0.24;',
    '    vec3 c2 = mix(vec3(0.80, 0.92, 1.0), vec3(1.0, 0.95, 0.84), fract(r2.y * 7.3));',
    '    col += c2 * (core + halo) * tw * 1.15;',
    '  }',
    '',
    '  return col * skyVis;',
    '}',
    '',
    '// Slender diagonal shooting star during Beat 3 sky pan',
    'vec3 renderShootingStar(vec3 rd, float p) {',
    '  float u = (p - 0.52) / 0.16;',
    '  if (u <= 0.0 || u >= 1.0) return vec3(0.0);',
    '  vec2 skyUv = rd.xy / max(rd.z, 0.25);',
    '  vec2 dir = normalize(vec2(0.84, -0.44) * vec2(uDir, 1.0));',
    '  vec2 startPos = vec2(-0.56 * uDir, 0.44);',
    '  vec2 head = startPos + dir * (u * 0.95);',
    '  vec2 rel = skyUv - head;',
    '  float along = dot(rel, -dir);',
    '  float perp = abs(dot(rel, vec2(-dir.y, dir.x)));',
    '  float tailLen = 0.18;',
    '  float tailMask = smoothstep(tailLen, 0.0, along) * smoothstep(-0.008, 0.0, along);',
    '  float width = mix(0.0018, 0.0048, smoothstep(tailLen, 0.0, along));',
    '  float streak = exp(-perp / width) * tailMask;',
    '  float headGlow = exp(-length(rel) * 145.0) * 1.4;',
    '  float fade = sin(u * 3.14159265);',
    '  return vec3(0.86, 0.97, 1.0) * (streak * 0.95 + headGlow) * fade;',
    '}',
    '',
    '// Evaluate one folding 3D aurora curtain sheet at horizontal world pos (p)',
    '// Returns vec2(density, rayStrength)',
    'vec2 evalCurtain(vec2 p, float zCenter, float amp, float freq, float drift, float phase, float widthBase, float h) {',
    '  // Low-frequency sweeping S-curve + folding pleats',
    '  float warp = fbm3(vec2(p.x * 0.24 + drift * 0.14 + phase, p.y * 0.14 + drift * 0.05));',
    '  float curve = zCenter',
    '    + sin(p.x * freq + drift * 0.42 + phase) * amp',
    '    + cos(p.x * (freq * 1.85) - drift * 0.28 + phase * 1.7) * (amp * 0.36)',
    '    + (warp - 0.5) * 1.35;',
    '',
    '  float dist = abs(p.y - curve);',
    '',
    '  // Slight perspective thickness thickening toward upper curtain altitude',
    '  float w = widthBase * (1.0 + h * 0.55);',
    '  float sheet = exp(-(dist * dist) / (w * w));',
    '',
    '  // High-frequency fine vertical striations dancing along the curtain length',
    '  float arcX = p.x * 1.0 + (p.y - curve) * 0.35;',
    '  float r1 = vnoise(vec2(arcX * 5.8 + drift * 0.55, phase * 3.1 + drift * 0.18));',
    '  float r2 = vnoise(vec2(arcX * 14.5 - drift * 0.92, phase * 7.3 + 2.1));',
    '  float r3 = sin(arcX * 22.0 + drift * 2.4 + r1 * 5.2) * 0.5 + 0.5;',
    '  float rays = mix(0.28, 1.38, pow(sat(r1 * 0.52 + r2 * 0.30 + r3 * 0.18), 1.65));',
    '',
    '  // Macro intensity breathing along the ribbon so bright pockets & folds stand out',
    '  float macro = 0.45 + 0.85 * smoothstep(0.18, 0.84, vnoise(vec2(p.x * 0.55 - drift * 0.16, phase * 2.0)));',
    '',
    '  return vec2(sheet * rays * macro, rays * macro);',
    '}',
    '',
    '// Snowy pine horizon & subtle cabin roof silhouette with emerald aurora bounce',
    'vec4 renderHorizon(vec3 rd, float yaw, float auroraGlow) {',
    '  // Soft rolling mountain silhouettes',
    '  float ax = rd.x + yaw * 0.35;',
    '  float mtnFar = 0.015 + 0.048 * sin(ax * 4.1 + 1.2) + 0.025 * sin(ax * 9.5 - 0.5);',
    '  float mtnMid = -0.025 + 0.038 * sin(ax * 5.6 - 0.7) + 0.018 * cos(ax * 12.2 + 2.1);',
    '',
    '  // Jagged evergreen spruce treeline',
    '  float treeX = ax * 36.0;',
    '  float cell = floor(treeX);',
    '  float f = abs(fract(treeX) - 0.5) * 2.0;',
    '  float th = hash12(vec2(cell, 4.7));',
    '  float tHeight = 0.035 + th * 0.068;',
    '  float ridge = -0.055 + tHeight * max(0.0, 1.0 - f * (1.25 + th * 0.35));',
    '  // Second subtle sawtooth tier on each spruce',
    '  float tier = -0.055 + (tHeight * 0.65) * max(0.0, 1.0 - f * 0.90);',
    '  float trees = max(ridge, tier);',
    '',
    '  vec3 bounce = vec3(0.06, 0.34, 0.27) * auroraGlow;',
    '  vec3 col = vec3(0.0);',
    '  float a = 0.0;',
    '',
    '  if (rd.y < mtnFar) {',
    '    float snowRim = smoothstep(mtnFar - 0.020, mtnFar, rd.y);',
    '    col = mix(vec3(0.024, 0.050, 0.088), vec3(0.11, 0.22, 0.30) + bounce * 0.55, snowRim);',
    '    a = 1.0;',
    '  }',
    '  if (rd.y < mtnMid) {',
    '    float snowRim2 = smoothstep(mtnMid - 0.024, mtnMid, rd.y);',
    '    col = mix(vec3(0.016, 0.036, 0.066), vec3(0.15, 0.28, 0.34) + bounce * 0.85, snowRim2);',
    '    a = 1.0;',
    '  }',
    '  if (rd.y < trees) {',
    '    float snowTip = smoothstep(trees - 0.010, trees, rd.y);',
    '    col = mix(vec3(0.008, 0.022, 0.032), vec3(0.08, 0.22, 0.20) + bounce * 0.70, snowTip * 0.85);',
    '    a = 1.0;',
    '  }',
    '',
    '  // Soft ground snow blanket below treeline',
    '  if (rd.y < -0.056) {',
    '    float snowSlope = smoothstep(-0.056, -0.22, rd.y);',
    '    col = mix(vec3(0.06, 0.14, 0.20) + bounce * 0.55, vec3(0.02, 0.045, 0.075), snowSlope);',
    '    a = 1.0;',
    '  }',
    '',
    '  // Soft dark roof/chimney silhouette right at very bottom edge during window launch',
    '  float roof = -0.24 - 0.06 * abs(ax - 0.25);',
    '  if (rd.y < roof) {',
    '    col = mix(vec3(0.028, 0.016, 0.018), col, smoothstep(roof - 0.015, roof, rd.y) * 0.2);',
    '    a = 1.0;',
    '  }',
    '',
    '  return vec4(col, a);',
    '}',
    '',
    '// 3D Wooden 4-Pane Window & Crimson Velvet Curtains matching Zincate Dark Mode Banner',
    'vec4 renderWindowFrame(vec2 ndc, float aspect, float zWin, float glassGlint, float sway) {',
    '  // Offset slightly into upper pane as we zoom close so camera passes cleanly through glass!',
    '  float passShift = sat((1.0 - zWin) * 1.1);',
    '  vec2 paneOff = vec2(0.24, 0.18) * passShift;',
    '  vec2 wp = (ndc * zWin) + paneOff;',
    '',
    '  // Window opening bounds in window-plane space (generous on both 16:9 and 9:16)',
    '  vec2 winHalf = aspect < 0.8 ? vec2(0.68, 0.50) : vec2(0.58, 0.52);',
    '  float frameW = 0.088;',
    '  float muntinW = 0.032;',
    '',
    '  vec2 aw = abs(wp);',
    '  bool insideOpening = (aw.x < winHalf.x && aw.y < winHalf.y);',
    '',
    '  vec3 outCol = vec3(0.0);',
    '  float outAlpha = 0.0;',
    '',
    '  // Faint frosty diagonal glint across glass while passing through',
    '  if (insideOpening) {',
    '    // Corner frost accents matching Zincate window',
    '    float cx = smoothstep(winHalf.x - 0.14, winHalf.x, aw.x);',
    '    float cy = smoothstep(winHalf.y - 0.14, winHalf.y, aw.y);',
    '    float frost = cx * cy * 0.20;',
    '    outCol = vec3(0.72, 0.86, 0.96);',
    '    outAlpha = frost;',
    '',
    '    // Snowy drift sitting gently on the bottom window sill',
    '    float sillSnowY = -winHalf.y + 0.055 + 0.018 * sin(wp.x * 11.0 + 0.6) + 0.010 * cos(wp.x * 23.0);',
    '    if (wp.y < sillSnowY) {',
    '      float topEdge = smoothstep(sillSnowY, sillSnowY - 0.012, wp.y);',
    '      vec3 sCol = mix(vec3(0.52, 0.66, 0.78), vec3(0.76, 0.87, 0.96), smoothstep(-winHalf.y, sillSnowY, wp.y));',
    '      outCol = mix(outCol, sCol, topEdge);',
    '      outAlpha = max(outAlpha, topEdge * 0.96);',
    '    }',
    '',
    '    // Wooden 4-pane cross muntins (#452418 + subtle #855138 bevel)',
    '    float mx = abs(wp.x);',
    '    float my = abs(wp.y);',
    '    if (mx < muntinW || my < muntinW) {',
    '      vec3 wood = vec3(0.24, 0.125, 0.082);',
    '      float bev = (mx < muntinW && wp.x < -muntinW * 0.55) || (my < muntinW && wp.y > muntinW * 0.55) ? 1.0 : 0.0;',
    '      wood = mix(wood, vec3(0.42, 0.24, 0.16), bev * 0.65);',
    '      outCol = wood;',
    '      outAlpha = 1.0;',
    '    }',
    '',
    '    // Glass breach sheen',
    '    if (glassGlint > 0.01) {',
    '      float streak = exp(-abs(ndc.x * 0.8 + ndc.y - (glassGlint * 3.0 - 1.5)) * 7.0);',
    '      outCol = mix(outCol, vec3(0.68, 0.92, 0.96), streak * 0.22);',
    '      outAlpha = max(outAlpha, streak * 0.16 * glassGlint);',
    '    }',
    '    return vec4(outCol, outAlpha);',
    '  }',
    '',
    '  // Warm dark room interior wall outside window (#1E1216 -> #2B181C)',
    '  vec3 wallCol = mix(vec3(0.08, 0.048, 0.062), vec3(0.15, 0.088, 0.105), sat(wp.y * 0.6 + 0.5));',
    '  outCol = wallCol;',
    '  outAlpha = 1.0;',
    '',
    '  // Outer walnut wooden window frame (#4D291C + #7A4832 inner bevel)',
    '  vec2 fOuter = winHalf + vec2(frameW);',
    '  if (aw.x < fOuter.x && aw.y < fOuter.y) {',
    '    float innerRim = (aw.x < winHalf.x + 0.016 || aw.y < winHalf.y + 0.016) ? 1.0 : 0.0;',
    '    float outerRim = (aw.x > fOuter.x - 0.014 || aw.y > fOuter.y - 0.014) ? 1.0 : 0.0;',
    '    vec3 fCol = vec3(0.28, 0.145, 0.095);',
    '    fCol = mix(fCol, vec3(0.46, 0.265, 0.175), innerRim * 0.85);',
    '    fCol *= (1.0 - outerRim * 0.38);',
    '    outCol = fCol;',
    '  }',
    '',
    '  // Deeper bottom wooden windowsill ledge',
    '  if (wp.y < -winHalf.y && wp.y > -winHalf.y - frameW - 0.05 && aw.x < fOuter.x + 0.06) {',
    '    float topLip = smoothstep(-winHalf.y - 0.025, -winHalf.y, wp.y);',
    '    outCol = mix(vec3(0.20, 0.105, 0.072), vec3(0.48, 0.28, 0.185), topLip);',
    '  }',
    '',
    '  // Draped Crimson Velvet Curtains on left & right (matching Zincate Dark Mode banner)',
    '  float rodY = fOuter.y + 0.10;',
    '  float cInnerEdge = winHalf.x - 0.01 + 0.065 * smoothstep(rodY - 0.10, -winHalf.y, wp.y);',
    '  cInnerEdge += sin(wp.y * 5.0 + sway) * 0.014;',
    '  float cOuterEdge = fOuter.x + 0.32;',
    '  if (aw.x > cInnerEdge && aw.x < cOuterEdge && wp.y < rodY && wp.y > -fOuter.y - 0.16) {',
    '    float foldU = (aw.x - cInnerEdge) / max(0.05, cOuterEdge - cInnerEdge);',
    '    float pleat = sin(foldU * 22.0 + sin(wp.y * 3.5) * 0.4) * 0.5 + 0.5;',
    '    vec3 velvetDark = vec3(0.24, 0.038, 0.058);',
    '    vec3 velvetMid = vec3(0.50, 0.095, 0.130);',
    '    vec3 velvetHi = vec3(0.62, 0.145, 0.180);',
    '    vec3 cCol = mix(velvetDark, velvetMid, pleat);',
    '    cCol = mix(cCol, velvetHi, pow(pleat, 3.0) * 0.45);',
    '    // Antique gold trim along inner curtain edge (#D9A441)',
    '    float goldTrim = smoothstep(0.022, 0.0, abs(aw.x - cInnerEdge));',
    '    cCol = mix(cCol, vec3(0.84, 0.64, 0.26), goldTrim);',
    '    // Tie-back cord near lower third',
    '    float tieY = -0.18;',
    '    if (abs(wp.y - tieY) < 0.016) {',
    '      cCol = mix(cCol, vec3(0.86, 0.66, 0.28), 0.90);',
    '    }',
    '    outCol = cCol;',
    '  }',
    '',
    '  // Brass curtain rod across top (#C7963B)',
    '  if (abs(wp.y - rodY) < 0.020 && aw.x < fOuter.x + 0.36) {',
    '    float shine = 1.0 - abs(wp.y - (rodY + 0.005)) / 0.025;',
    '    outCol = mix(vec3(0.46, 0.32, 0.09), vec3(0.86, 0.68, 0.30), sat(shine));',
    '  }',
    '',
    '  return vec4(outCol, outAlpha);',
    '}',
    '',
    'void main() {',
    '  float p = sat(uProgress);',
    '  float aspect = uRes.x / max(1.0, uRes.y);',
    '  vec2 ndc = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;',
    '  vec2 screen = vec2(ndc.x * aspect, ndc.y);',
    '',
    '  // ---------- 4-BEAT CAMERA CHOREOGRAPHY ----------',
    '  float winActive = 0.0;',
    '  float zWin = 1.25;',
    '  float glassGlint = 0.0;',
    '  float overlayAlpha = 1.0;',
    '  float pitch = 0.08;',
    '  float yaw = -0.05 * uDir;',
    '',
    '  if (p < 0.26) {',
    '    // Beat 1: Approach & fly through 4-pane window',
    '    float u = p / 0.26;',
    '    overlayAlpha = smoothstep(0.0, 0.085, p);',
    '    zWin = mix(1.30, 0.07, easeInCubic(u));',
    '    winActive = 1.0 - smoothstep(0.88, 1.0, u);',
    '    glassGlint = sin(sat((u - 0.52) / 0.36) * 3.14159265);',
    '    pitch = mix(0.08, 0.14, easeInCubic(u));',
    '    yaw = mix(-0.04, 0.0, u) * uDir;',
    '  } else if (p < 0.50) {',
    '    // Beat 2: Pitch camera skyward above snowy pines into full aurora dome',
    '    float u = (p - 0.26) / 0.24;',
    '    pitch = mix(0.14, 0.72, easeInOutCubic(u));',
    '    yaw = mix(0.0, 0.10, u) * uDir;',
    '  } else if (p < 0.74) {',
    '    // Beat 3: Smooth horizontal pan beneath towering 3D aurora + shooting star',
    '    float u = (p - 0.50) / 0.24;',
    '    pitch = mix(0.72, 0.67, easeInOutCubic(u));',
    '    yaw = mix(0.10, 0.34, easeInOutCubic(u)) * uDir;',
    '  } else {',
    '    // Beat 4: Pitch down & glide back through window into new Zincate view',
    '    float u = (p - 0.74) / 0.26;',
    '    float pitchU = sat(u / 0.64);',
    '    pitch = mix(0.67, 0.08, easeInOutCubic(pitchU));',
    '    yaw = mix(0.34, -0.04, u) * uDir;',
    '    float winIn = sat((u - 0.30) / 0.70);',
    '    zWin = mix(0.07, 1.30, easeOutCubic(winIn));',
    '    winActive = smoothstep(0.0, 0.14, winIn);',
    '    overlayAlpha = 1.0 - smoothstep(0.89, 1.0, p);',
    '  }',
    '',
    '  // Construct 3D camera ray direction (forward = +Z, up = +Y)',
    '  vec3 rd = normalize(vec3(screen.x * 0.88, screen.y * 0.88, 1.25));',
    '  float cp = cos(pitch), sp = sin(pitch);',
    '  rd = vec3(rd.x, rd.y * cp + rd.z * sp, -rd.y * sp + rd.z * cp);',
    '  float cy = cos(yaw), sy = sin(yaw);',
    '  rd = vec3(rd.x * cy + rd.z * sy, rd.y, -rd.x * sy + rd.z * cy);',
    '',
    '  // ---------- NIGHT SKY GRADIENT (#050C17 -> #0A1829) ----------',
    '  float zenithT = sat(rd.y * 1.18 + 0.08);',
    '  vec3 skyCol = mix(vec3(0.039, 0.094, 0.161), vec3(0.018, 0.042, 0.085), zenithT);',
    '  // Subtle polar horizon atmospheric sheen',
    '  skyCol += vec3(0.014, 0.052, 0.072) * exp(-abs(rd.y - 0.10) * 5.2);',
    '',
    '  // Crisp multi-layer starfield + Beat 3 shooting star',
    '  float tAnim = uTime * 0.55 + uSeed * 1.7;',
    '  vec3 stars = renderStars(rd, uTime);',
    '  vec3 meteor = renderShootingStar(rd, p);',
    '',
    '  // ---------- 32-STEP VOLUMETRIC AURORA RAYMARCHING ----------',
    '  float ign = ignNoise(gl_FragCoord.xy);',
    '  vec3 auroraAccum = vec3(0.0);',
    '  float transmittance = 1.0;',
    '  float skyGate = smoothstep(-0.02, 0.16, rd.y);',
    '',
    '  if (skyGate > 0.002) {',
    '    // Altitude spectral emission palette',
    '    vec3 cPink   = vec3(0.86, 0.22, 0.54); // Delicate N2 bottom fringe',
    '    vec3 cGreen  = vec3(0.11, 0.92, 0.61); // #1CE89B luminous emerald',
    '    vec3 cTeal   = vec3(0.07, 0.62, 0.60); // #129E9A teal cyan',
    '    vec3 cBlue   = vec3(0.10, 0.40, 0.62); // #1A669E arctic blue',
    '    vec3 cViolet = vec3(0.42, 0.21, 0.69); // #6B35B0 night violet',
    '    vec3 cIndigo = vec3(0.17, 0.11, 0.33); // #2B1B54 deep polar fade',
    '',
    '    vec2 camXZ = vec2(uDir * p * 1.4, p * 0.6);',
    '',
    '    for (int i = 0; i < 32; i++) {',
    '      float h = (float(i) + ign) / 32.0;',
    '      float yPlane = mix(0.88, 3.35, h);',
    '      float rayT = yPlane / max(rd.y, 0.075);',
    '      // Damp extreme horizon stretch cleanly',
    '      float distFade = exp(-rayT * 0.055);',
    '      vec2 xz = camXZ + rd.xz * rayT;',
    '',
    '      // 3 distinct depth-layered folding vertical curtains',
    '      vec2 k1 = evalCurtain(xz, 2.75, 0.95, 0.52, tAnim, 0.4, 0.40, h);',
    '      vec2 k2 = evalCurtain(xz, 5.45, 1.35, 0.38, tAnim * 0.72, 2.7, 0.52, h);',
    '      vec2 k3 = evalCurtain(xz, 9.10, 1.65, 0.27, tAnim * 0.48, 5.1, 0.85, h);',
    '',
    '      float densRaw = k1.x * 1.15 + k2.x * 0.72 + k3.x * 0.42;',
    '      float rayPow = max(k1.y, k2.y * 0.82);',
    '',
    '      // Sharp glowing bottom edge + long dancing vertical ray falloff',
    '      float sharpBase = smoothstep(0.0, 0.072, h);',
    '      float tallFalloff = exp(-h * mix(3.85, 1.48, sat(rayPow * 0.82)));',
    '      float vProfile = sharpBase * tallFalloff;',
    '',
    '      float stepDens = densRaw * vProfile * distFade;',
    '',
    '      // Spectral altitude color grading',
    '      vec3 emitCol = mix(cGreen, cTeal, smoothstep(0.08, 0.30, h));',
    '      emitCol = mix(emitCol, cBlue, smoothstep(0.28, 0.56, h));',
    '      emitCol = mix(emitCol, cViolet, smoothstep(0.50, 0.80, h));',
    '      emitCol = mix(emitCol, cIndigo, smoothstep(0.76, 1.0, h));',
    '',
    '      // Delicate magenta-pink N2 fringe strictly at the intense bottom rim',
    '      float fringe = (1.0 - smoothstep(0.015, 0.095, h)) * smoothstep(0.45, 1.15, k1.y);',
    '      emitCol = mix(emitCol, cPink, fringe * 0.52);',
    '',
    '      float contrib = stepDens * 0.145;',
    '      auroraAccum += emitCol * contrib * transmittance;',
    '      transmittance *= exp(-contrib * 0.58);',
    '    }',
    '',
    '    auroraAccum *= skyGate;',
    '  }',
    '',
    '  // Combine starry sky + attenuated stars/meteor + volumetric aurora',
    '  float starDim = mix(0.26, 1.0, transmittance);',
    '  vec3 hdrCol = skyCol + (stars + meteor) * starDim + auroraAccum * 1.42;',
    '',
    '  // ---------- HORIZON SNOWY PINES & CABIN SILHOUETTE ----------',
    '  float auroraBounce = sat(length(auroraAccum) * 0.85);',
    '  vec4 hor = renderHorizon(rd, yaw, auroraBounce);',
    '  hdrCol = mix(hdrCol, hor.rgb, hor.a);',
    '',
    '  // ---------- ACES FILMIC TONE MAPPING & SOFT DARK-MODE GAMMA ----------',
    '  vec3 col = acesToneMap(hdrCol * 1.06);',
    '  col = pow(col, vec3(0.95));',
    '',
    '  // ---------- 3D WOODEN WINDOW & RED VELVET CURTAINS ----------',
    '  if (winActive > 0.005) {',
    '    vec4 win = renderWindowFrame(ndc, aspect, zWin, glassGlint, uTime * 1.4);',
    '    col = mix(col, win.rgb, win.a * winActive);',
    '  }',
    '',
    '  gl_FragColor = vec4(col, overlayAlpha);',
    '}'
  ].join('\n');

  /* ----------------------------------------------------------------------
     DOM & WEBGL 1 INITIALIZATION
     ---------------------------------------------------------------------- */
  function compileShader(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      if (window.console && typeof window.console.warn === 'function') {
        window.console.warn('Aurora shader compile error:', gl.getShaderInfoLog(sh));
      }
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function ensureCanvasElement() {
    if (canvas && canvas.parentNode) return canvas;
    canvas = document.getElementById(CANVAS_ID);
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = CANVAS_ID;
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
    }
    return canvas;
  }

  function ensureFallbackElement() {
    if (fallbackEl && fallbackEl.parentNode) return fallbackEl;
    fallbackEl = document.getElementById(FALLBACK_ID);
    if (!fallbackEl) {
      fallbackEl = document.createElement('div');
      fallbackEl.id = FALLBACK_ID;
      fallbackEl.className = 'xmas-aurora-fallback';
      fallbackEl.setAttribute('aria-hidden', 'true');
      fallbackEl.innerHTML =
        '<div class="aurora-fb-sky"></div>' +
        '<div class="aurora-fb-ribbon aurora-fb-r1"></div>' +
        '<div class="aurora-fb-ribbon aurora-fb-r2"></div>' +
        '<div class="aurora-fb-stars"></div>';
      document.body.appendChild(fallbackEl);
    }
    return fallbackEl;
  }

  function initWebGL() {
    if (initTried) return backend === 'webgl1';
    initTried = true;

    try {
      ensureCanvasElement();
      var ctxOpts = {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        premultipliedAlpha: false,
        powerPreference: 'high-performance'
      };
      gl = canvas.getContext('webgl', ctxOpts) || canvas.getContext('experimental-webgl', ctxOpts);
      if (!gl) {
        backend = 'css';
        return false;
      }

      canvas.addEventListener('webglcontextlost', function (ev) {
        ev.preventDefault();
        contextLost = true;
        backend = 'css';
      }, false);
      canvas.addEventListener('webglcontextrestored', function () {
        contextLost = false;
        initTried = false;
        backend = 'none';
      }, false);

      var vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      var fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) {
        gl = null;
        backend = 'css';
        return false;
      }

      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        if (window.console && typeof window.console.warn === 'function') {
          window.console.warn('Aurora program link error:', gl.getProgramInfoLog(program));
        }
        gl.deleteProgram(program);
        program = null;
        gl = null;
        backend = 'css';
        return false;
      }

      vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );

      var aPosLoc = gl.getAttribLocation(program, 'aPos');
      gl.enableVertexAttribArray(aPosLoc);
      gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

      uniforms = {
        uRes: gl.getUniformLocation(program, 'uRes'),
        uTime: gl.getUniformLocation(program, 'uTime'),
        uProgress: gl.getUniformLocation(program, 'uProgress'),
        uDir: gl.getUniformLocation(program, 'uDir'),
        uSeed: gl.getUniformLocation(program, 'uSeed')
      };

      backend = 'webgl1';
      resize();
      return true;
    } catch (err) {
      gl = null;
      backend = 'css';
      return false;
    }
  }

  function getDprCap() {
    var tier = S && S.qualityTier;
    if (tier === 'low') return 1.0;
    if (tier === 'medium') return 1.25;
    return 1.35;
  }

  function resize() {
    curW = Math.max(1, window.innerWidth || 1280);
    curH = Math.max(1, window.innerHeight || 720);
    curDpr = Math.min(window.devicePixelRatio || 1, getDprCap());
    if (canvas && gl && !contextLost) {
      canvas.width = Math.max(1, Math.floor(curW * curDpr));
      canvas.height = Math.max(1, Math.floor(curH * curDpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  function setUiZoom(scale) {
    var root = document.getElementById('appRoot');
    if (!root || !document.body) return;
    if (scale === null) {
      document.body.classList.remove(ZOOM_CLASS);
      root.style.removeProperty('--aurora-ui-scale');
    } else {
      document.body.classList.add(ZOOM_CLASS);
      root.style.setProperty('--aurora-ui-scale', scale.toFixed(4));
    }
  }

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

  function updateUiZoomForProgress(p) {
    if (activeMode === 'reveal') {
      if (p > 0.78) {
        var uR = (p - 0.78) / 0.22;
        var sR = 1.06 - 0.06 * (1 - Math.pow(1 - uR, 3));
        setUiZoom(sR);
      } else {
        setUiZoom(1.06);
      }
      return;
    }
    if (p < 0.26) {
      var uIn = p / 0.26;
      setUiZoom(1.0 + 0.08 * (uIn * uIn));
    } else if (p < 0.78) {
      setUiZoom(1.06);
    } else {
      var uOut = (p - 0.78) / 0.22;
      setUiZoom(1.06 - 0.06 * (1 - Math.pow(1 - uOut, 3)));
    }
  }

  /* ----------------------------------------------------------------------
     PUBLIC LIFECYCLE API
     ---------------------------------------------------------------------- */
  function warmup() {
    initWebGL();
  }

  function start(modeName, direction, seed) {
    activeMode = modeName === 'reveal' ? 'reveal' : 'full';
    activeDir = direction === -1 ? -1 : 1;
    activeSeed = ((Math.abs(seed || 1) % 1000) / 100.0) + 1.0;

    var hasGl = !contextLost && initWebGL();
    if (hasGl) {
      resize();
      canvas.classList.add('is-active');
      if (fallbackEl) fallbackEl.classList.remove('is-active');
    } else {
      ensureFallbackElement();
      fallbackEl.classList.add('is-active');
      if (canvas) canvas.classList.remove('is-active');
    }
    updateUiZoomForProgress(activeMode === 'reveal' ? 0.54 : 0.0);
    return true;
  }

  function render(elapsedMs, totalDurMs) {
    var rawP = clamp01(elapsedMs / Math.max(1, totalDurMs));
    var p = activeMode === 'reveal' ? (0.54 + rawP * 0.46) : rawP;

    updateUiZoomForProgress(p);

    if (backend === 'webgl1' && gl && program && !contextLost) {
      gl.useProgram(program);
      gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
      gl.uniform1f(uniforms.uTime, elapsedMs * 0.001);
      gl.uniform1f(uniforms.uProgress, p);
      gl.uniform1f(uniforms.uDir, activeDir);
      gl.uniform1f(uniforms.uSeed, activeSeed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return;
    }

    // Smooth CSS fallback when WebGL 1 is unavailable
    if (fallbackEl) {
      var alpha = 1;
      if (p < 0.14) alpha = p / 0.14;
      else if (p > 0.84) alpha = (1 - p) / 0.16;
      fallbackEl.style.opacity = clamp01(alpha).toFixed(3);
      fallbackEl.style.setProperty('--aurora-fb-p', p.toFixed(4));
    }
  }

  function stop() {
    if (gl && !contextLost) {
      try {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      } catch (e) { /* ignore */ }
    }
    if (canvas) {
      canvas.classList.remove('is-active');
    }
    if (fallbackEl) {
      fallbackEl.classList.remove('is-active');
      fallbackEl.style.removeProperty('opacity');
      fallbackEl.style.removeProperty('--aurora-fb-p');
    }
    setUiZoom(null);
  }

  function getDuration(modeName) {
    return modeName === 'reveal' ? REVEAL_DURATION_MS : FULL_DURATION_MS;
  }

  function getRouteCommitMs() {
    return ROUTE_COMMIT_MS;
  }

  function getStateAt(elapsedMs, modeName) {
    if (modeName === 'reveal') return 'RELEASING';
    var p = elapsedMs / FULL_DURATION_MS;
    if (p < 0.26) return 'COLLAPSING';
    if (p < 0.50) return 'COVERING';
    if (p < 0.58) return 'ROUTE_COMMIT';
    return 'RELEASING';
  }

  function getInfo() {
    return {
      backend: backend,
      dpr: curDpr,
      canvasPx: canvas ? (canvas.width + 'x' + canvas.height) : '0x0'
    };
  }

  function forceFallbackForTest(enabled) {
    if (enabled) {
      contextLost = true;
      backend = 'css';
    } else {
      contextLost = false;
      initTried = false;
      backend = 'none';
      initWebGL();
    }
  }

  window.Zincate.register('Effects.seasonal.auroraTransition', {
    warmup: warmup,
    start: start,
    render: render,
    stop: stop,
    resize: resize,
    getDuration: getDuration,
    getRouteCommitMs: getRouteCommitMs,
    getStateAt: getStateAt,
    getInfo: getInfo,
    forceFallbackForTest: forceFallbackForTest
  });
})();

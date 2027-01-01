/* ==========================================================================
   Zincate Theme Gallery — Lazy Real-Artwork SVG Preview Builder
   Dynamically imports each theme's REAL Hero Scene SVG builder ONLY when
   the Theme Gallery modal opens (zero Clean-mode bundle impact), crops to
   a curated 16:10 viewBox, and scopes every SVG ID via pure DOM rewriting
   so previews never collide with live Hero Banner SVGs.
   ========================================================================== */
import type { ThemeMode } from '../types/schema';

interface AtmoScenesApi {
  createLightHeroSvg: (opts?: Record<string, unknown>) => SVGSVGElement;
  createDarkHeroSvg: (opts?: Record<string, unknown>) => SVGSVGElement;
}

interface XmasScenesApi {
  createLightHeroSvg: () => SVGSVGElement;
  createDarkHeroSvg: () => SVGSVGElement;
}

interface SceneWindow {
  Zincate?: {
    Effects?: {
      atmosphere?: { scenes?: AtmoScenesApi };
      seasonal?: { scenes?: XmasScenesApi };
    };
  };
}

interface KyotoScenesApi {
  createKyotoLightHeroSvg: (opts?: { idPrefix?: string }) => SVGSVGElement;
  createKyotoDarkHeroSvg: (opts?: { idPrefix?: string }) => SVGSVGElement;
}

let atmoScenesPromise: Promise<AtmoScenesApi | null> | null = null;
let xmasScenesPromise: Promise<XmasScenesApi | null> | null = null;
let kyotoScenesPromise: Promise<KyotoScenesApi | null> | null = null;

function ensureAtmoScenes(): Promise<AtmoScenesApi | null> {
  if (!atmoScenesPromise) {
    atmoScenesPromise = import('../effects/atmosphere/atmo-scenes.js')
      .then(() => (window as unknown as SceneWindow).Zincate?.Effects?.atmosphere?.scenes || null)
      .catch(() => null);
  }
  return atmoScenesPromise;
}

function ensureXmasScenes(): Promise<XmasScenesApi | null> {
  if (!xmasScenesPromise) {
    xmasScenesPromise = import('../effects/seasonal/xmas-config.js')
      .then(() => import('../effects/seasonal/xmas-scenes.js'))
      .then(() => (window as unknown as SceneWindow).Zincate?.Effects?.seasonal?.scenes || null)
      .catch(() => null);
  }
  return xmasScenesPromise;
}

function ensureKyotoScenes(): Promise<KyotoScenesApi | null> {
  if (!kyotoScenesPromise) {
    kyotoScenesPromise = import('./packs/kyoto-spring/scenes')
      .then((mod) => ({
        createKyotoLightHeroSvg: mod.createKyotoLightHeroSvg,
        createKyotoDarkHeroSvg: mod.createKyotoDarkHeroSvg
      }))
      .catch(() => null);
  }
  return kyotoScenesPromise;
}

const URL_REF_ATTRS = ['fill', 'stroke', 'clip-path', 'filter', 'mask', 'marker-start', 'marker-mid', 'marker-end'];
const HREF_ATTRS = ['href', 'xlink:href'];

function scopeSvgIds(svg: SVGSVGElement, prefix: string): void {
  const idMap = new Map<string, string>();
  const all = [svg, ...Array.from(svg.querySelectorAll('*'))];

  // 1. Rename every element id deterministically
  all.forEach((node) => {
    const rawId = node.getAttribute('id');
    if (rawId) {
      const nextId = rawId.startsWith(prefix) ? rawId : `${prefix}${rawId}`;
      idMap.set(rawId, nextId);
      node.setAttribute('id', nextId);
    }
  });

  if (idMap.size === 0) return;

  const replaceUrlRefs = (val: string): string =>
    val.replace(/url\(#([^)\s]+)\)/g, (match, refId: string) => {
      const mapped = idMap.get(refId);
      return mapped ? `url(#${mapped})` : match;
    });

  // 2. Rewrite all url(#id) and #id attribute references
  all.forEach((node) => {
    for (const attr of URL_REF_ATTRS) {
      const val = node.getAttribute(attr);
      if (val && val.includes('url(#')) {
        node.setAttribute(attr, replaceUrlRefs(val));
      }
    }
    const style = node.getAttribute('style');
    if (style && style.includes('url(#')) {
      node.setAttribute('style', replaceUrlRefs(style));
    }
    for (const attr of HREF_ATTRS) {
      const val = node.getAttribute(attr);
      if (val && val.startsWith('#')) {
        const mapped = idMap.get(val.slice(1));
        if (mapped) node.setAttribute(attr, `#${mapped}`);
      }
    }
  });
}

function finalizePreviewSvg(svg: SVGSVGElement, viewBox: string, prefix: string): SVGSVGElement {
  svg.removeAttribute('id');
  svg.setAttribute('class', 'tg-scene-svg');
  svg.setAttribute('data-tg-static', 'true');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.removeAttribute('data-scene-active');
  // Strip expensive SVG filter attributes (blur/drop-shadow) so gallery thumbnails stay instant & static
  svg.querySelectorAll('[filter]').forEach((node) => node.removeAttribute('filter'));
  scopeSvgIds(svg, prefix);
  return svg;
}

export async function buildThemePreviewSvg(
  packId: 'atmosphere' | 'xmas' | 'kyoto-spring',
  colorMode: ThemeMode
): Promise<SVGSVGElement | null> {
  if (packId === 'kyoto-spring') {
    const api = await ensureKyotoScenes();
    if (!api) return null;
    const isDark = colorMode === 'dark';
    const prefix = isDark ? 'tgPrevKyotoDk_' : 'tgPrevKyotoLt_';
    const rawSvg = isDark
      ? api.createKyotoDarkHeroSvg({ idPrefix: prefix })
      : api.createKyotoLightHeroSvg({ idPrefix: prefix });
    // Curated 16:10 crop (672x420) centered on the Kyoto temple/bridge/cat/desk composition
    return finalizePreviewSvg(rawSvg, isDark ? '678 0 672 420' : '692 0 672 420', prefix);
  }

  if (packId === 'atmosphere') {
    const api = await ensureAtmoScenes();
    if (!api) return null;
    const isDark = colorMode === 'dark';
    const prefix = isDark ? 'tgPrevAtmoDk_' : 'tgPrevAtmoLt_';
    const rawSvg = isDark
      ? api.createDarkHeroSvg({ idPrefix: prefix })
      : api.createLightHeroSvg({ idPrefix: prefix });
    // Remove desktop left text-scrim so the 16:10 thumbnail stays crisp edge-to-edge
    rawSvg.querySelectorAll('.atmo-layer-scrim').forEach((n) => n.parentNode?.removeChild(n));
    return finalizePreviewSvg(rawSvg, '605 -6 592 370', prefix);
  }

  const api = await ensureXmasScenes();
  if (!api) return null;
  if (colorMode === 'dark') {
    const rawSvg = api.createDarkHeroSvg();
    return finalizePreviewSvg(rawSvg, '534 10 554 346', 'tgPrevXmasDk_');
  }

  const rawSvg = api.createLightHeroSvg();
  // Remove left text-wash overlay so the snowy village scene fills cleanly
  rawSvg.querySelectorAll('rect[fill="url(#dlTextWash)"]').forEach((n) => n.parentNode?.removeChild(n));
  return finalizePreviewSvg(rawSvg, '612 6 568 355', 'tgPrevXmasLt_');
}

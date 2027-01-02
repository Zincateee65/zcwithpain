/* ==========================================================================
   Zincate Lazy Theme Pack: Xuân Kyoto & Khai Bút (`kyoto-spring`)
   - 100% handcrafted layered SVG Hero Panorama (zero static raster images),
     CSS, living SVG animations, UI chrome & 60fps particle/transition engine
     bundled strictly inside this lazy chunk (zero core bundle impact).
   - ZERO MutationObservers — driven purely by ThemeHostContext / syncDom.
   - Strict mount() / unmount() lifecycle cleanup with zero leaked nodes,
     listeners, rAF loops, or body classes.
   - Quiet Study Mode automatically pauses/hides ambient particles & motion
     in practice, exam, and review views.
   ========================================================================== */
import './kyoto-spring.css';
import kyotoHeroLightUrl from './assets/kyoto-hero-light.webp';
import kyotoHeroDarkUrl from './assets/kyoto-hero-dark.webp';

import {
  createFooterDiorama,
  createKyotoDarkHeroLayers,
  createKyotoHeroCardArt,
  createKyotoLightHeroLayers,
  createKyotoResumeArt,
  createKyotoSubjectScene,
  createKyotoTopicArt,
  createLogoOrnament,
  createPageBackdrop,
  createSubjectCardHanko,
  createSubjectCardOrnament,
  createSubjectCardRim,
  createTopbarDecor,
  syncKyotoHeroViewBox
} from './scenes';
import { KyotoParticleEngine } from './particles';
import { kyotoSprites } from './sprites';
import { KyotoTransitionController } from './transitions';
import { isAmbientPausedByFocus, type RouteTransitionOptions, type ThemeHostContext, type ThemeHostSnapshot, type ThemeRuntimeModule } from '../../types';

const SVG_NS = 'http://www.w3.org/2000/svg';

let mounted = false;
let currentSnap: ThemeHostSnapshot | null = null;
let cleanupFns: Array<() => void> = [];
let pendingSyncRaf = 0;
let resizeTimer: number | null = null;
let browserPrinting = false;

const particles = new KyotoParticleEngine();
const transitions = new KyotoTransitionController();

function isQuietFocus(snap: ThemeHostSnapshot | null): boolean {
  return isAmbientPausedByFocus(snap);
}

function syncHeroActiveScene(isDark: boolean): void {
  syncKyotoHeroViewBox({ isDark });
}

function createEyebrowBlossomSvg(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'kyoto-hero-eyebrow-svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  [0, 72, 144, 216, 288].forEach((deg) => {
    const petal = document.createElementNS(SVG_NS, 'ellipse');
    petal.setAttribute('cx', '8');
    petal.setAttribute('cy', '4.6');
    petal.setAttribute('rx', '1.9');
    petal.setAttribute('ry', '2.8');
    petal.setAttribute('transform', `rotate(${deg} 8 8)`);
    petal.setAttribute('fill', 'currentColor');
    svg.appendChild(petal);
  });
  const core = document.createElementNS(SVG_NS, 'circle');
  core.setAttribute('cx', '8');
  core.setAttribute('cy', '8');
  core.setAttribute('r', '1.5');
  core.setAttribute('fill', 'currentColor');
  core.setAttribute('opacity', '0.4');
  svg.appendChild(core);
  return svg;
}

function injectPageBackdrop(): void {
  if (!document.body) return;
  if (document.getElementById('kyotoPageBackdrop')) return;
  document.body.insertBefore(createPageBackdrop(), document.body.firstChild);
}

function injectHeroPanorama(isDark: boolean): void {
  const masthead = document.querySelector('#view-subjects .lobby-masthead');
  if (!masthead) return;

  const existing = document.getElementById('kyotoHeroContainer');
  const existingStage = document.getElementById('kyotoHeroStage');
  if (existing && existing.parentNode === masthead && existingStage) {
    syncHeroActiveScene(isDark);
    particles.attachHero(existingStage);
    return;
  }
  if (existing && existing.parentNode) {
    existing.parentNode.removeChild(existing);
  }

  const container = document.createElement('div');
  container.id = 'kyotoHeroContainer';

  const panorama = document.createElement('div');
  panorama.id = 'kyotoHeroPanorama';
  panorama.className = 'kyoto-hero-panorama';
  panorama.setAttribute('data-zincate-hero', 'kyoto-spring');

  // Dedicated stage container guarantees exact shared bounds on desktop, tablet & stacked mobile
  const stage = document.createElement('div');
  stage.id = 'kyotoHeroStage';
  stage.className = 'kyoto-hero-stage';
  stage.setAttribute('aria-hidden', 'true');

  // 7-Layer Interleaved Architecture:
  //   z:1 bgSvg -> z:2 #kyotoHeroSkyCanvas -> z:3 midSvg ->
  //   z:4 #kyotoHeroWaterCanvas -> z:5 fgSvg -> z:6 scrim -> z:7 copy
  const lightLayers = createKyotoLightHeroLayers({ idPrefix: 'kyHeroLt_' });
  const darkLayers = createKyotoDarkHeroLayers({ idPrefix: 'kyHeroDk_' });

  stage.appendChild(lightLayers.bgSvg);
  stage.appendChild(darkLayers.bgSvg);
  stage.appendChild(lightLayers.midSvg);
  stage.appendChild(darkLayers.midSvg);
  stage.appendChild(lightLayers.fgSvg);
  stage.appendChild(darkLayers.fgSvg);
  const washiGrain = document.createElement('div');
  washiGrain.className = 'kyoto-hero-washi-grain';
  washiGrain.setAttribute('aria-hidden', 'true');
  stage.appendChild(washiGrain);
  panorama.appendChild(stage);

  // Layer 6: Soft left scrim ensuring WCAG AA+ contrast for left 40% text zone
  const scrim = document.createElement('div');
  scrim.className = 'kyoto-hero-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  panorama.appendChild(scrim);

  // Layer 7: Clean editorial Hero copy
  const copy = document.createElement('div');
  copy.className = 'kyoto-hero-copy';

  const eyebrow = document.createElement('div');
  eyebrow.className = 'kyoto-hero-eyebrow';
  eyebrow.appendChild(createEyebrowBlossomSvg());
  const eyebrowText = document.createElement('span');
  eyebrowText.textContent = 'Thư viện ôn tập đa môn học • Zincate Edition';
  eyebrow.appendChild(eyebrowText);

  const title = document.createElement('h1');
  title.className = 'kyoto-hero-title';
  title.textContent = 'Một học kì toàn A!';

  const sub = document.createElement('p');
  sub.className = 'kyoto-hero-sub';
  sub.textContent =
    'Chọn học phần để luyện tập theo chuyên đề, làm đề thi thử chuẩn ma trận và xuất đề PDF A4.';

  copy.appendChild(eyebrow);
  copy.appendChild(title);
  copy.appendChild(sub);
  panorama.appendChild(copy);
  container.appendChild(panorama);

  const kpiStrip = document.getElementById('lobbyStats');
  if (kpiStrip && kpiStrip.parentNode === masthead) {
    masthead.insertBefore(container, kpiStrip);
  } else {
    masthead.insertBefore(container, masthead.firstChild);
  }

  syncKyotoHeroViewBox({ isDark });
  particles.attachHero(stage);
}

function injectLogoOrnament(): void {
  const logo = document.querySelector('.brand-logo');
  if (!logo) return;
  if (document.getElementById('kyotoLogoOrnament')) return;
  logo.appendChild(createLogoOrnament());
}

function injectTopbarDecor(): void {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;
  if (document.getElementById('kyotoTopbarDecor')) return;
  topbar.insertBefore(createTopbarDecor(), topbar.firstChild);
}

function decorateSubjectCards(): void {
  const cards = document.querySelectorAll('#subjectsGrid .subject-card');
  cards.forEach((card, idx) => {
    if (!card.querySelector(':scope > .kyoto-subject-scene')) {
      card.insertBefore(createKyotoSubjectScene(idx), card.firstChild);
    }
    if (!card.querySelector('.kyoto-card-rim')) {
      card.insertBefore(createSubjectCardRim(), card.firstChild);
    }
    if (!card.querySelector('.kyoto-card-ornament')) {
      const codeEl = card.querySelector('.subject-code-pill');
      const code = codeEl?.textContent?.trim().toUpperCase() || '';
      card.appendChild(createSubjectCardOrnament(code || idx));
    }
    if (!card.querySelector('.kyoto-card-hanko')) {
      card.appendChild(createSubjectCardHanko(idx));
    }
  });
}

function decorateDashboardBlocks(): void {
  document.querySelectorAll('.hero-card').forEach((card) => {
    if (!card.querySelector(':scope > .kyoto-block-art')) {
      card.insertBefore(createKyotoHeroCardArt(), card.firstChild);
    }
  });
  document.querySelectorAll('.resume-banner, .resume-session-banner').forEach((banner) => {
    if (!banner.querySelector(':scope > .kyoto-block-art')) {
      banner.insertBefore(createKyotoResumeArt(), banner.firstChild);
    }
  });
  document.querySelectorAll('.topic-card').forEach((card, idx) => {
    if (!card.querySelector(':scope > .kyoto-block-art')) {
      card.insertBefore(createKyotoTopicArt(idx), card.firstChild);
    }
  });
}

function injectFooterScene(): void {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  if (document.getElementById('kyotoFooterScene')) return;
  footer.insertBefore(createFooterDiorama(), footer.firstChild);
}

function removeKyotoDomAndClasses(): void {
  const ids = [
    'kyotoPageBackdrop',
    'kyotoAmbientCanvas',
    'kyotoHeroSkyCanvas',
    'kyotoHeroWaterCanvas',
    'kyotoRouteCanvas',
    'kyotoThemeVeil',
    'kyotoThemeMorphVeil',
    'kyotoHeroContainer',
    'kyotoHeroPanorama',
    'kyotoLogoOrnament',
    'kyotoTopbarDecor',
    'kyotoFooterScene'
  ];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });

  document.querySelectorAll('.kyoto-card-rim, .kyoto-card-ornament, .kyoto-card-hanko, .kyoto-block-art, .kyoto-subject-scene, .kyoto-theme-morph-veil').forEach((node) => {
    if (node.parentNode) node.parentNode.removeChild(node);
  });

  const rootStyle = document.documentElement?.style;
  if (rootStyle) {
    rootStyle.removeProperty('--kyoto-washi-light-url');
    rootStyle.removeProperty('--kyoto-washi-dark-url');
    rootStyle.removeProperty('--kyoto-art-light-url');
    rootStyle.removeProperty('--kyoto-art-dark-url');
  }

  if (document.body) {
    document.body.classList.remove(
      'theme-kyoto',
      'kyoto-mode-full',
      'kyoto-mode-static',
      'kyoto-study-quiet',
      'kyoto-route-busy',
      'kyoto-theme-morphing'
    );
    document.body.removeAttribute('data-kyoto-morph-dir');
  }
}

function syncState(snap: ThemeHostSnapshot): void {
  const mode: 'full' | 'static' = snap.themeMode === 'static' ? 'static' : 'full';
  const quiet = isQuietFocus(snap);
  const isDark = snap.colorMode === 'dark';

  if (document.body) {
    document.body.classList.add('theme-kyoto');
    document.body.classList.toggle('kyoto-mode-full', mode === 'full');
    document.body.classList.toggle('kyoto-mode-static', mode === 'static');
    document.body.classList.toggle('kyoto-study-quiet', quiet);
  }

  injectPageBackdrop();
  const backdrop = document.getElementById('kyotoPageBackdrop');
  if (backdrop) {
    backdrop.setAttribute('data-kyoto-static', (mode === 'static' || snap.reducedMotion || document.hidden) ? 'true' : 'false');
    backdrop.setAttribute('data-kyoto-quiet', quiet ? 'true' : 'false');
  }
  injectLogoOrnament();
  injectTopbarDecor();
  injectFooterScene();
  if (snap.routeView === 'subjects') {
    injectHeroPanorama(isDark);
    decorateSubjectCards();
  } else {
    syncHeroActiveScene(isDark);
    particles.attachHero(null);
  }
  decorateDashboardBlocks();

  particles.syncState({
    isDark,
    mode,
    quiet: quiet || transitions.isRouteBusy(),
    reducedMotion: snap.reducedMotion,
    tabHidden: Boolean(document.hidden),
    printing: browserPrinting
  });
}

function scheduleSync(snap: ThemeHostSnapshot): void {
  currentSnap = snap;
  if (!mounted) return;
  if (pendingSyncRaf) window.cancelAnimationFrame(pendingSyncRaf);
  pendingSyncRaf = window.requestAnimationFrame(() => {
    pendingSyncRaf = 0;
    if (!mounted || !currentSnap) return;
    syncState(currentSnap);
  });
}

const kyotoSpringPack: ThemeRuntimeModule = {
  mount(host: ThemeHostContext) {
    if (mounted) {
      kyotoSpringPack.unmount();
    }
    mounted = true;
    browserPrinting = false;
    currentSnap = host.getSnapshot();

    const ltWashi = kyotoSprites.getWashiTextureDataUrl(false);
    const dkWashi = kyotoSprites.getWashiTextureDataUrl(true);
    if (document.documentElement?.style) {
      if (ltWashi) document.documentElement.style.setProperty('--kyoto-washi-light-url', `url("${ltWashi}")`);
      if (dkWashi) document.documentElement.style.setProperty('--kyoto-washi-dark-url', `url("${dkWashi}")`);
      document.documentElement.style.setProperty('--kyoto-art-light-url', `url("${kyotoHeroLightUrl}")`);
      document.documentElement.style.setProperty('--kyoto-art-dark-url', `url("${kyotoHeroDarkUrl}")`);
    }

    const mode: 'full' | 'static' = currentSnap.themeMode === 'static' ? 'static' : 'full';
    particles.init({
      isDark: currentSnap.colorMode === 'dark',
      mode,
      quiet: isQuietFocus(currentSnap),
      reducedMotion: currentSnap.reducedMotion,
      tabHidden: Boolean(document.hidden),
      printing: false
    });

    syncState(currentSnap);

    if (mode === 'full' && !currentSnap.reducedMotion) {
      transitions.scheduleSpriteWarmup(currentSnap.colorMode === 'dark');
    }

    const onVisibility = () => {
      if (document.hidden) {
        transitions.onVisibilityHidden();
      }
      if (currentSnap) syncState(currentSnap);
    };

    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        if (!mounted) return;
        syncKyotoHeroViewBox({ isDark: Boolean(currentSnap?.colorMode === 'dark') });
        particles.resize();
        transitions.resize();
      }, 120);
    };

    (window as unknown as { __KYOTO_DEBUG__?: () => Record<string, unknown> }).__KYOTO_DEBUG__ = () =>
      particles.getDebugStats();

    const onBeforePrint = () => {
      browserPrinting = true;
      transitions.cancelRouteTransition({ commitPending: true });
      if (currentSnap) syncState(currentSnap);
    };

    const onAfterPrint = () => {
      browserPrinting = false;
      if (currentSnap) syncState(currentSnap);
    };

    const onRouteEnd = () => {
      if (currentSnap) scheduleSync(currentSnap);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    window.addEventListener('zincate:route-transition-end', onRouteEnd);

    cleanupFns = [
      () => document.removeEventListener('visibilitychange', onVisibility),
      () => window.removeEventListener('resize', onResize),
      () => window.removeEventListener('beforeprint', onBeforePrint),
      () => window.removeEventListener('afterprint', onAfterPrint),
      () => window.removeEventListener('zincate:route-transition-end', onRouteEnd)
    ];
  },

  update(snapshot: ThemeHostSnapshot) {
    scheduleSync(snapshot);
  },

  syncDom(snapshot: ThemeHostSnapshot) {
    currentSnap = snapshot;
    if (!mounted) return;
    if (pendingSyncRaf) {
      window.cancelAnimationFrame(pendingSyncRaf);
      pendingSyncRaf = 0;
    }
    syncState(snapshot);
  },

  unmount() {
    mounted = false;
    currentSnap = null;
    browserPrinting = false;
    if (pendingSyncRaf) {
      window.cancelAnimationFrame(pendingSyncRaf);
      pendingSyncRaf = 0;
    }
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    cleanupFns.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
    cleanupFns = [];

    transitions.destroy();
    particles.destroy();
    delete (window as unknown as { __KYOTO_DEBUG__?: () => Record<string, unknown> }).__KYOTO_DEBUG__;
    removeKyotoDomAndClasses();
  },

  transitionTheme(applyFn, opts) {
    const snap = currentSnap;
    const toDark =
      typeof opts?.toTheme === 'string'
        ? opts.toTheme === 'dark'
        : snap
          ? snap.colorMode !== 'dark'
          : true;
    const animate = opts?.animate !== false;
    const mode: 'full' | 'static' = snap?.themeMode === 'static' ? 'static' : 'full';
    const quiet = isQuietFocus(snap);
    const reducedMotion = Boolean(snap?.reducedMotion);

    return transitions.transitionTheme({
      applyFn,
      toDark,
      animate,
      mode,
      quiet,
      reducedMotion,
      syncHeroActiveScene
    });
  },

  runRouteTransition(opts: RouteTransitionOptions) {
    const snap = currentSnap;
    const mode: 'full' | 'static' = snap?.themeMode === 'static' ? 'static' : 'full';
    const quiet = isQuietFocus(snap);
    return transitions.runRouteTransition({
      opts,
      isDark: Boolean(snap?.colorMode === 'dark'),
      mode,
      quiet,
      reducedMotion: Boolean(snap?.reducedMotion),
      onStart: () => {
        particles.syncState({ quiet: true });
      },
      onEnd: () => {
        if (currentSnap) syncState(currentSnap);
      }
    });
  },

  isRouteTransitionBusy() {
    return transitions.isRouteBusy();
  },

  cancelRouteTransition(opts) {
    transitions.cancelRouteTransition(opts);
  },

  celebrate() {
    particles.celebrate();
  }
};

export default kyotoSpringPack;

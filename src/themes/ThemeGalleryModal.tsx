/* ==========================================================================
   Zincate Theme Gallery Modal (Redesigned — Minimal, Visual-First)
   - 1-row header: Title + Sáng | Tối segmented switch + ✕
   - 3-col grid (2-col tablet/mobile): full-bleed 16:10 real Hero Scene SVG
     (or crisp Clean mini-UI), circular ✓ badge, 2-line left-aligned footer.
   - 1-row slim footer bar: Động | Tĩnh segmented + pill switch Chuyển cảnh mượt.
   ========================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../app/AppContext';
import { Modal } from '../components/Modal';
import { getThemePacks } from './registry';
import type { ThemeMode } from '../types/schema';

const SunIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="10" cy="10" r="3.4" />
    <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7L14 6M6 14l-1.3 1.3" />
  </svg>
);

const MoonIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15.8 12.6A6.4 6.4 0 0 1 7.4 4.2a6.4 6.4 0 1 0 8.4 8.4z" />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.2 8.4l3 3 6.6-6.8" />
  </svg>
);

const CleanMiniPreview: React.FC<{ colorMode: ThemeMode }> = ({ colorMode }) => (
  <div className={`tg-clean-ui${colorMode === 'dark' ? ' is-dark' : ''}`} aria-hidden="true">
    <div className="tg-clean-topbar">
      <span className="tg-clean-logo" />
      <span className="tg-clean-nav" />
      <span className="tg-clean-dot" />
    </div>
    <div className="tg-clean-card">
      <span className="tg-clean-chip" />
      <span className="tg-clean-line is-long" />
      <span className="tg-clean-line is-mid" />
      <div className="tg-clean-options">
        <span className="tg-clean-opt is-active" />
        <span className="tg-clean-opt" />
      </div>
    </div>
  </div>
);

const LiveScenePreview: React.FC<{
  packId: 'atmosphere' | 'xmas' | 'kyoto-spring';
  colorMode: ThemeMode;
  active: boolean;
}> = ({ packId, colorMode, active }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    setReady(false);

    import('./theme-previews')
      .then((mod) => mod.buildThemePreviewSvg(packId, colorMode))
      .then((svg) => {
        if (cancelled || !hostRef.current || !svg) return;
        hostRef.current.replaceChildren(svg);
        setReady(true);
      })
      .catch(() => { /* keep placeholder surface */ });

    return () => {
      cancelled = true;
    };
  }, [packId, colorMode, active]);

  return (
    <div className={`tg-scene-stage is-${packId} is-${colorMode}${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <div className="tg-scene-host" ref={hostRef} />
    </div>
  );
};

export const ThemeGalleryModal: React.FC = () => {
  const {
    themeGalleryOpen,
    closeThemeGallery,
    theme,
    setTheme,
    themePack,
    themeMode,
    pageTransitions,
    reducedMotion,
    loadingThemePackId,
    selectThemePack,
    setThemeMode,
    setPageTransitions
  } = useApp();

  const packs = getThemePacks();
  const isCleanActive = themePack === 'clean' || themeMode === 'off';
  const isDynamic = !isCleanActive && themeMode === 'full' && !reducedMotion;
  const canToggleTransition = isDynamic;

  const headerActions = (
    <div className="tg-mode-toggle" role="group" aria-label="Chế độ màu Sáng / Tối">
      <button
        type="button"
        className={`tg-mode-btn${theme === 'light' ? ' is-active' : ''}`}
        aria-pressed={theme === 'light'}
        onClick={() => setTheme('light', true)}
      >
        <SunIcon />
        <span>Sáng</span>
      </button>
      <button
        type="button"
        className={`tg-mode-btn${theme === 'dark' ? ' is-active' : ''}`}
        aria-pressed={theme === 'dark'}
        onClick={() => setTheme('dark', true)}
      >
        <MoonIcon />
        <span>Tối</span>
      </button>
    </div>
  );

  return (
    <Modal
      open={themeGalleryOpen}
      onClose={closeThemeGallery}
      titleId="themeGalleryTitle"
      title="Chủ đề giao diện"
      headerActions={headerActions}
      id="themeGalleryModal"
      cardClassName="theme-gallery-card"
    >
      <div className="tg-grid" role="radiogroup" aria-label="Chọn chủ đề giao diện">
        {packs.map((pack) => {
          const isSelected = pack.id === 'clean'
            ? isCleanActive
            : themePack === pack.id && themeMode !== 'off';
          const isLoading = loadingThemePackId === pack.id;
          const subtitle = theme === 'dark' ? pack.darkTagline : pack.lightTagline;

          return (
            <button
              key={pack.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`tg-card${isSelected ? ' is-selected' : ''}${isLoading ? ' is-loading' : ''}`}
              data-theme-pack-card={pack.id}
              onClick={() => selectThemePack(pack.id)}
            >
              <div className="tg-thumb">
                {pack.id === 'clean' ? (
                  <CleanMiniPreview colorMode={theme} />
                ) : (
                  <LiveScenePreview
                    packId={pack.id as 'atmosphere' | 'xmas' | 'kyoto-spring'}
                    colorMode={theme}
                    active={themeGalleryOpen}
                  />
                )}
                {isSelected ? (
                  <span className="tg-check-badge" aria-hidden="true">
                    <CheckIcon />
                  </span>
                ) : null}
                {isLoading ? (
                  <span className="tg-card-loading" aria-live="polite">
                    <span className="tg-spinner" aria-hidden="true" />
                  </span>
                ) : null}
              </div>

              <div className="tg-card-foot">
                <span className="tg-card-title">{pack.name}</span>
                <span className="tg-card-sub">{subtitle}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className={`tg-footer-bar${isCleanActive ? ' is-dimmed' : ''}`} aria-disabled={isCleanActive}>
        <div className="tg-footer-group">
          <span className="tg-footer-label">Hiệu ứng nền</span>
          <div className="tg-seg" role="radiogroup" aria-label="Hiệu ứng nền">
            <button
              type="button"
              role="radio"
              aria-checked={isDynamic}
              disabled={isCleanActive}
              className={`tg-seg-btn${isDynamic ? ' is-active' : ''}`}
              onClick={() => setThemeMode('full')}
            >
              Động
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={!isCleanActive && !isDynamic}
              disabled={isCleanActive}
              className={`tg-seg-btn${!isCleanActive && !isDynamic ? ' is-active' : ''}`}
              onClick={() => setThemeMode('static')}
            >
              Tĩnh
            </button>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={canToggleTransition && pageTransitions}
          disabled={!canToggleTransition}
          className="tg-switch-row"
          onClick={() => setPageTransitions(!pageTransitions)}
        >
          <span className="tg-footer-label">Chuyển cảnh mượt</span>
          <span
            className={`tg-switch-track${canToggleTransition && pageTransitions ? ' is-on' : ''}`}
            aria-hidden="true"
          >
            <span className="tg-switch-thumb" />
          </span>
        </button>
      </div>
    </Modal>
  );
};

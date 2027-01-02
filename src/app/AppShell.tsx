/* ==========================================================================
   Zincate AppShell — Topbar (with Mobile Utilities ⋯), Dynamic Nav,
   Persistent .view sections, Lazy Engines, Footer, Modals & Toasts.
   ========================================================================== */
import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from './AppContext';
import { LobbyView } from '../components/LobbyView';
import { LoadingSkeleton, LoadErrorCard } from '../components/LoadingSkeleton';
import { BackupModal } from '../components/BackupModal';
import { ShortcutsModal } from '../components/ShortcutsModal';
import { ConfirmModal } from '../components/ConfirmModal';
import { ExamPdfModal } from '../components/ExamPdfModal';
import { ToastContainer } from '../components/ToastContainer';
import { ThemeGalleryModal } from '../themes/ThemeGalleryModal';
import { getThemeHintSeen, setThemeHintSeen } from '../services/storage-service';
import { engineRegistry } from '../core/engine-registry';

const ObjectiveEngine = React.lazy(() => import('../engines/objective/ObjectiveEngine'));
const EssayEngine = React.lazy(() => import('../engines/essay/EssayEngine'));
const MathProofEngine = React.lazy(() => import('../engines/math-proof/MathProofEngine'));
const PreviewView = React.lazy(() => import('../engines/objective/PreviewView'));
const ShareView = React.lazy(() => import('../components/ShareView'));

export const AppShell: React.FC = () => {
  const {
    catalogReady,
    catalogError,
    retryCatalog,
    routeView,
    activeSubject,
    loadingSubject,
    loadError,
    theme,
    fontScale,
    toggleTheme,
    setFontScale,
    navigateHash,
    stateVersion,
    toasts,
    srStatus,
    openBackupModal,
    openShortcutsModal,
    openThemeGallery,
    themeGalleryOpen,
    backupOpen,
    shortcutsOpen,
    confirmConfig,
    examPdfConfig
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showThemeHint, setShowThemeHint] = useState<boolean>(() => !getThemeHintSeen());
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  const dismissThemeHint = () => {
    setShowThemeHint(false);
    setThemeHintSeen(true);
  };

  // Auto-dismiss first-visit theme hint after 7s or on Escape
  useEffect(() => {
    if (!showThemeHint) return;
    const timer = window.setTimeout(() => {
      dismissThemeHint();
    }, 7000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissThemeHint();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
    };
  }, [showThemeHint]);

  // Close mobile utilities menu on outside click / Esc
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onDocDown = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  // Global '?' shortcut to open Shortcuts Modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (backupOpen || shortcutsOpen || confirmConfig || examPdfConfig || themeGalleryOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;
      if (e.key === '?') {
        e.preventDefault();
        openShortcutsModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [backupOpen, shortcutsOpen, confirmConfig, examPdfConfig, themeGalleryOpen, openShortcutsModal]);

  const inSubject = Boolean(activeSubject && routeView !== 'subjects' && routeView !== 'preview');
  const isCustomDom = Boolean(activeSubject && engineRegistry.getEngineForSubject(activeSubject).usesCustomDom);

  const navBadge = useMemo(() => {
    void stateVersion;
    if (!activeSubject || !inSubject) return 0;
    return engineRegistry.getEngineForSubject(activeSubject).getNavBadgeCount(activeSubject);
  }, [activeSubject, inSubject, stateVersion]);

  const navLabels = activeSubject?.navLabels || {
    practice: 'Luyện theo Chương',
    exam: 'Thi thử',
    review: 'Câu sai & Sao'
  };

  const pct = Math.round(fontScale * 100);
  const isDark = theme === 'dark';

  const renderActiveEngine = (targetSubView: 'dashboard' | 'practice' | 'exam' | 'review') => {
    if (!activeSubject || routeView !== targetSubView) return null;
    const fmt = activeSubject.format || 'objective';
    const fallback = <LoadingSkeleton code={activeSubject.code} title={`Đang mở ${activeSubject.title}...`} />;
    if (fmt === 'essay') {
      return (
        <Suspense fallback={fallback}>
          <EssayEngine subject={activeSubject} view={targetSubView} />
        </Suspense>
      );
    }
    if (fmt === 'math-proof') {
      return (
        <Suspense fallback={fallback}>
          <MathProofEngine subject={activeSubject} view={targetSubView} />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={fallback}>
        <ObjectiveEngine subject={activeSubject} view={targetSubView} />
      </Suspense>
    );
  };

  return (
    <>
      <a className="skip-link" href="#appRoot">Bỏ qua điều hướng đến nội dung chính</a>

      <header className="topbar" role="banner">
        <div className="topbar-inner">
          <div className="topbar-left">
            <button
              type="button"
              className="brand"
              id="brandHome"
              aria-label="Về Thư viện ôn tập đa môn học Zincate"
              onClick={() => navigateHash(activeSubject && routeView !== 'preview' ? `#/${activeSubject.id}` : '#/')}
            >
              <span className="brand-logo" aria-hidden="true">
                <svg viewBox="0 0 36 36" width="34" height="34">
                  <rect x="2" y="2" width="32" height="32" rx="8" fill="currentColor" />
                  <path d="M10.5 11.5h15L11 24.5h14.5" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="25.5" cy="24.5" r="2.1" fill="#d4954a" />
                </svg>
              </span>
              <span className="brand-text">
                <span className="brand-title">
                  <span className="brand-name">Zincate</span>
                  <span className="brand-sep" aria-hidden="true">·</span>
                  <span className="brand-course" id="brandCourse">
                    {activeSubject ? activeSubject.code : 'Thư viện ôn tập'}
                  </span>
                </span>
                <span className="brand-sub" id="brandSub">
                  {activeSubject ? activeSubject.title : 'Hệ thống luyện thi đa môn học'}
                </span>
              </span>
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm topbar-back-btn"
              id="btnBackToSubjects"
              hidden={!activeSubject}
              onClick={() => navigateHash('#/')}
            >
              ← Chọn môn
            </button>
          </div>

          <nav className="main-nav" id="mainNav" aria-label="Điều hướng môn học" hidden={!inSubject}>
            {([
              { id: 'dashboard' as const, label: 'Tổng quan', hash: activeSubject ? `#/${activeSubject.id}` : '#/' },
              { id: 'practice' as const, label: navLabels.practice, hash: activeSubject ? `#/${activeSubject.id}/practice` : '#/' },
              { id: 'exam' as const, label: navLabels.exam, hash: activeSubject ? `#/${activeSubject.id}/exam` : '#/' },
              { id: 'review' as const, label: navLabels.review, hash: activeSubject ? `#/${activeSubject.id}/review` : '#/' }
            ]).map((item) => {
              const isAct = routeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-btn${isAct ? ' active' : ''}`}
                  data-view={item.id}
                  aria-current={isAct ? 'page' : undefined}
                  onClick={() => navigateHash(item.hash)}
                >
                  {item.id === 'dashboard' ? (
                    <svg className="ui-icon" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
                      <rect x="3" y="3" width="6" height="6" rx="1.5" />
                      <rect x="11" y="3" width="6" height="6" rx="1.5" />
                      <rect x="3" y="11" width="6" height="6" rx="1.5" />
                      <rect x="11" y="11" width="6" height="6" rx="1.5" />
                    </svg>
                  ) : item.id === 'practice' ? (
                    <svg className="ui-icon" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
                      <path d="M4 4.5h12M4 10h8M4 15.5h6" />
                      <path d="M13.5 13.5l3-3 1.5 1.5-3 3H13.5v-1.5z" />
                    </svg>
                  ) : item.id === 'exam' ? (
                    <svg className="ui-icon" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
                      <circle cx="10" cy="10.5" r="6.5" />
                      <path d="M10 7v3.8l2.5 1.5M8 2.5h4" />
                    </svg>
                  ) : (
                    <svg className="ui-icon" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true">
                      <path d="M10 3.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L10 14l-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L10 3.2z" />
                    </svg>
                  )}
                  <span>{item.label}</span>
                  {item.id === 'review' && navBadge > 0 ? (
                    <span className="nav-badge" id="navReviewBadge">{navBadge}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="topbar-actions">
            {/* Desktop utility buttons (> 640px) */}
            <div className="topbar-utilities-desktop">
              <div className="font-controls" role="group" aria-label="Điều chỉnh cỡ chữ câu hỏi">
                <button
                  type="button"
                  className="icon-btn"
                  id="btnFontDec"
                  title="Giảm cỡ chữ"
                  aria-label="Giảm cỡ chữ câu hỏi"
                  disabled={fontScale <= 0.84}
                  onClick={() => setFontScale(fontScale - 0.08, true)}
                >
                  A−
                </button>
                <button
                  type="button"
                  className={`icon-btn${fontScale !== 1 ? ' is-scaled' : ''}`}
                  id="btnFontReset"
                  title={`Cỡ chữ hiện tại: ${pct}% (bấm để đặt lại 100%)`}
                  aria-label="Đặt lại cỡ chữ mặc định"
                  onClick={() => setFontScale(1, true)}
                >
                  {fontScale === 1 ? 'A' : `${pct}%`}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  id="btnFontInc"
                  title="Tăng cỡ chữ"
                  aria-label="Tăng cỡ chữ câu hỏi"
                  disabled={fontScale >= 1.4}
                  onClick={() => setFontScale(fontScale + 0.08, true)}
                >
                  A+
                </button>
              </div>
              <span className="topbar-divider" aria-hidden="true" />
              <button
                type="button"
                className="icon-btn"
                id="btnBackupModal"
                title="Sao lưu / Khôi phục tiến độ (.json)"
                aria-label="Sao lưu hoặc khôi phục tiến độ"
                onClick={openBackupModal}
              >
                <svg className="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <path d="M4 13.5v2a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-2" />
                  <path d="M10 3.5v9M6.8 9.5L10 12.7l3.2-3.2" />
                </svg>
              </button>
              <button
                type="button"
                className="icon-btn"
                id="btnShortcuts"
                title="Phím tắt bàn phím (?)"
                aria-label="Xem danh sách phím tắt bàn phím"
                onClick={openShortcutsModal}
              >
                <svg className="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
                  <path d="M5.5 8h1.5M9.2 8h1.6M13 8h1.5M5.5 11.8h9" />
                </svg>
              </button>
            </div>

            {/* Theme Gallery Trigger (icon-only + first-visit hint) + Dark/Light toggle */}
            <div className="topbar-theme-group">
              <div className="topbar-theme-btn-wrap">
                <button
                  type="button"
                  className="icon-btn"
                  id="btnThemeGallery"
                  title="Chủ đề giao diện"
                  aria-label="Mở thư viện chủ đề giao diện"
                  aria-haspopup="dialog"
                  aria-expanded={themeGalleryOpen}
                  aria-describedby={showThemeHint ? 'themeFirstVisitHint' : undefined}
                  onClick={() => {
                    if (showThemeHint) dismissThemeHint();
                    openThemeGallery();
                  }}
                >
                  <svg className="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <path d="M10 2.5a7.5 7.5 0 1 0 0 15h1.2a2.1 2.1 0 0 0 1.5-3.6l-.5-.5a1.5 1.5 0 0 1 1.1-2.5h1.2A3 3 0 0 0 17.5 8 5.5 5.5 0 0 0 10 2.5z" />
                    <circle cx="7.2" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
                    <circle cx="11.5" cy="6.2" r="1.1" fill="currentColor" stroke="none" />
                    <circle cx="6.2" cy="11.4" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </button>
                {showThemeHint && routeView === 'subjects' ? (
                  <div className="tg-first-hint" id="themeFirstVisitHint" role="status">
                    <span>Bạn có thể đổi chủ đề giao diện ở đây</span>
                    <button
                      type="button"
                      className="tg-first-hint-close"
                      aria-label="Đóng gợi ý"
                      onClick={dismissThemeHint}
                    >
                      ✕
                    </button>
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                className="icon-btn"
                id="btnThemeToggle"
                title="Chuyển chế độ Sáng / Tối"
                aria-label={isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
                aria-pressed={isDark}
                onClick={toggleTheme}
              >
                <svg className="ui-icon" id="iconMoon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <path d="M15.8 12.6A6.5 6.5 0 0 1 7.4 4.2a6.5 6.5 0 1 0 8.4 8.4z" />
                </svg>
                <svg className="ui-icon" id="iconSun" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <circle cx="10" cy="10" r="3.6" />
                  <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" />
                </svg>
              </button>
            </div>

            {/* Mobile Utilities popover (<= 640px) */}
            <div className="topbar-utilities-mobile" ref={mobileMenuRef}>
              <button
                type="button"
                className="icon-btn"
                id="btnMobileUtilities"
                aria-label="Mở menu tiện ích"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobileUtilitiesPopover"
                title="Tiện ích"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <span aria-hidden="true">⋯</span>
              </button>
              {mobileMenuOpen ? (
                <div className="mobile-utilities-popover" id="mobileUtilitiesPopover" role="menu">
                  <div className="mobile-util-section">
                    <span className="mobile-util-label">Cỡ chữ ({pct}%)</span>
                    <div className="mobile-util-row">
                      <button type="button" className="btn btn-secondary btn-sm" disabled={fontScale <= 0.84} onClick={() => setFontScale(fontScale - 0.08, true)}>A−</button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFontScale(1, true)}>100%</button>
                      <button type="button" className="btn btn-secondary btn-sm" disabled={fontScale >= 1.4} onClick={() => setFontScale(fontScale + 0.08, true)}>A+</button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mobile-util-item"
                    role="menuitem"
                    onClick={() => { setMobileMenuOpen(false); openBackupModal(); }}
                  >
                    Sao lưu &amp; Khôi phục (.json)
                  </button>
                  <button
                    type="button"
                    className="mobile-util-item"
                    role="menuitem"
                    onClick={() => { setMobileMenuOpen(false); openShortcutsModal(); }}
                  >
                    Phím tắt bàn phím (?)
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div id="srStatus" className="sr-only" aria-live="polite" aria-atomic="true">{srStatus}</div>

      <main className={`main-container${isCustomDom && inSubject ? ' is-essay-mode' : ''}`} id="appRoot" tabIndex={-1}>
        <section className={`view${routeView === 'subjects' ? ' active' : ''}`} id="view-subjects" aria-label="Thư viện chọn môn ôn tập">
          {catalogError ? (
            <LoadErrorCard
              title="Không thể tải danh mục học phần"
              message={catalogError}
              onRetry={retryCatalog}
            />
          ) : !catalogReady ? (
            <LoadingSkeleton title="Đang khởi tạo thư viện môn học..." subtitle="Đang tải danh mục catalog.json..." />
          ) : (
            <LobbyView />
          )}
        </section>

        <section className={`view${routeView === 'dashboard' ? ' active' : ''}`} id="view-dashboard" aria-label="Trang tổng quan học phần">
          {renderActiveEngine('dashboard')}
        </section>

        <section className={`view${routeView === 'practice' ? ' active' : ''}`} id="view-practice" aria-label="Luyện tập theo Chương">
          {renderActiveEngine('practice')}
        </section>

        <section className={`view${routeView === 'exam' ? ' active' : ''}`} id="view-exam" aria-label="Thi thử chuẩn Ma trận">
          {renderActiveEngine('exam')}
        </section>

        <section className={`view${routeView === 'review' ? ' active' : ''}`} id="view-review" aria-label="Ôn tập câu sai và câu đánh dấu">
          {renderActiveEngine('review')}
        </section>

        <section className={`view${routeView === 'preview' ? ' active' : ''}`} id="view-preview" aria-label="Xem trước giao diện dạng câu hỏi">
          {routeView === 'preview' && activeSubject ? (
            <Suspense fallback={<LoadingSkeleton code={activeSubject.code} title="Đang mở chế độ xem trước..." />}>
              <PreviewView subject={activeSubject} />
            </Suspense>
          ) : null}
        </section>

        <section className={`view${routeView === 'share' ? ' active' : ''}`} id="view-share" aria-label="Nội dung được chia sẻ">
          {routeView === 'share' ? (
            <Suspense fallback={<LoadingSkeleton title="Đang mở liên kết chia sẻ..." />}>
              <ShareView />
            </Suspense>
          ) : null}
        </section>

        <section className={`view${routeView === 'loading' ? ' active' : ''}`} id="view-loading" aria-label="Đang tải dữ liệu học phần" aria-busy={Boolean(!loadError)}>
          {loadError ? (
            <LoadErrorCard
              title={loadError.title}
              message={loadError.message}
              onRetry={loadError.retry}
              onBack={loadError.showBack ? () => navigateHash('#/') : undefined}
            />
          ) : (
            <LoadingSkeleton
              code={loadingSubject?.code}
              title={loadingSubject ? `Đang mở ${loadingSubject.title}...` : 'Đang tải dữ liệu học phần...'}
            />
          )}
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="site-footer-inner">
          <div className="site-footer-brand">
            <span className="footer-monogram" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="currentColor" />
                <path d="M7 7.8h10L7.2 16.2H17" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <circle cx="17" cy="16.2" r="1.4" fill="#d4954a" />
              </svg>
            </span>
            <strong>Zincate</strong>
            {activeSubject ? (
              <>
                <span className="site-footer-sep" aria-hidden="true">•</span>
                <span>{activeSubject.code}</span>
              </>
            ) : null}
          </div>
          <div className="site-footer-meta">
            <span>© 2026 Zincate</span>
          </div>
        </div>
      </footer>

      <BackupModal />
      <ShortcutsModal />
      <ConfirmModal />
      <ExamPdfModal />
      <ThemeGalleryModal />
      <ToastContainer toasts={toasts} />
    </>
  );
};

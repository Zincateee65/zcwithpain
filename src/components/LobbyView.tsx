/* ==========================================================================
   Zincate Subject Hub (LobbyView)
   Balanced 4-cell KPI strip with smart quick-launch tile, dynamic group filter
   counts, and synchronous DOM reconciliation for Theme Packs.
   ========================================================================== */
import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { SubjectCard } from './SubjectCard';
import { useApp } from '../app/AppContext';
import { isSubjectReady } from '../services/data-service';
import { engineRegistry } from '../core/engine-registry';
import { themeManager } from '../themes/ThemeManager';
import type { LobbySubjectSummary, SubjectDraftSummary, SubjectMeta } from '../types/schema';

type GroupFilter = 'all' | 'general' | 'major';

interface LobbyStats {
  readyCount: number;
  totalItems: number;
  doneItems: number;
  pct: number;
  generalCount: number;
  majorCount: number;
  totalChapters: number;
  totalReviewCount: number;
  topReviewSubject: SubjectMeta | null;
  activeDraft: { subject: SubjectMeta; draft: SubjectDraftSummary } | null;
  firstReadySubject: SubjectMeta | null;
  summaries: Record<string, LobbySubjectSummary>;
}

const EMPTY_LOBBY_STATS: LobbyStats = {
  readyCount: 0,
  totalItems: 0,
  doneItems: 0,
  pct: 0,
  generalCount: 0,
  majorCount: 0,
  totalChapters: 0,
  totalReviewCount: 0,
  topReviewSubject: null,
  activeDraft: null,
  firstReadySubject: null,
  summaries: {}
};

export const LobbyView: React.FC = () => {
  const { subjects, navigateHash, stateVersion, routeView, themePack, themeMode, theme } = useApp();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const mastheadRef = useRef<HTMLDivElement | null>(null);
  const lastStatsRef = useRef<LobbyStats | null>(null);

  useLayoutEffect(() => {
    if (mastheadRef.current && routeView === 'subjects') {
      themeManager.reconcileDom();
    }
  }, [routeView, groupFilter, subjects.length, themePack, themeMode, theme]);

  const stats = useMemo<LobbyStats>(() => {
    if (routeView !== 'subjects') {
      return lastStatsRef.current ?? EMPTY_LOBBY_STATS;
    }
    void stateVersion;
    let readyCount = 0;
    let totalItems = 0;
    let doneItems = 0;
    let generalCount = 0;
    let majorCount = 0;
    let totalChapters = 0;
    let totalReviewCount = 0;
    let topReviewCount = 0;
    let topReviewSubject: SubjectMeta | null = null;
    let activeDraft: { subject: SubjectMeta; draft: SubjectDraftSummary } | null = null;
    let firstReadySubject: SubjectMeta | null = null;
    const summaries: Record<string, LobbySubjectSummary> = {};

    subjects.forEach((s) => {
      const ready = isSubjectReady(s);
      if (ready) {
        readyCount++;
        if (!firstReadySubject) firstReadySubject = s;
        totalChapters += Array.isArray(s.topics) ? s.topics.length : 0;
      }
      if (s.group === 'major') majorCount++;
      else generalCount++;

      const engine = engineRegistry.getEngineForSubject(s);
      const sum = engine.getLobbySummary(s);
      summaries[s.id] = sum;
      totalItems += sum.totalItems;
      doneItems += sum.completedItems;

      if (ready && !activeDraft && sum.draft && sum.draft.totalCount > 0) {
        activeDraft = { subject: s, draft: sum.draft };
      }

      if (ready) {
        const badge = engine.getNavBadgeCount(s);
        totalReviewCount += badge;
        if (badge > topReviewCount) {
          topReviewCount = badge;
          topReviewSubject = s;
        }
      }
    });

    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
    const nextStats: LobbyStats = {
      readyCount,
      totalItems,
      doneItems,
      pct,
      generalCount,
      majorCount,
      totalChapters,
      totalReviewCount,
      topReviewSubject: topReviewSubject as SubjectMeta | null,
      activeDraft: activeDraft as { subject: SubjectMeta; draft: SubjectDraftSummary } | null,
      firstReadySubject: firstReadySubject as SubjectMeta | null,
      summaries
    };
    lastStatsRef.current = nextStats;
    return nextStats;
  }, [subjects, stateVersion, routeView]);

  const filteredSubjects = useMemo(() => {
    if (groupFilter === 'all') return subjects;
    return subjects.filter((s) => (s.group === 'major' ? 'major' : 'general') === groupFilter);
  }, [subjects, groupFilter]);

  const quickAction = useMemo(() => {
    if (stats.activeDraft) {
      return {
        title: `Tiếp tục ${stats.activeDraft.subject.code}`,
        sub: `Đang làm dở ${stats.activeDraft.draft.answeredCount}/${stats.activeDraft.draft.totalCount} câu`,
        route: stats.activeDraft.draft.route
      };
    }
    if (stats.totalReviewCount > 0 && stats.topReviewSubject) {
      return {
        title: `${stats.totalReviewCount} mục cần ôn`,
        sub: `Câu sai & sao • ${stats.topReviewSubject.code}`,
        route: `#/${stats.topReviewSubject.id}/review`
      };
    }
    if (stats.firstReadySubject) {
      const chCount = Array.isArray(stats.firstReadySubject.topics) ? stats.firstReadySubject.topics.length : 0;
      return {
        title: 'Bắt đầu ôn',
        sub: chCount > 0 ? `${stats.firstReadySubject.code} • ${chCount} chương` : stats.firstReadySubject.code,
        route: `#/${stats.firstReadySubject.id}`
      };
    }
    return null;
  }, [stats]);

  return (
    <>
      <div className="lobby-masthead" ref={mastheadRef}>
        <div className="lobby-masthead-top">
          <div className="lobby-masthead-copy">
            <div className="hero-meta-row">
              <div className="hero-eyebrow">Thư viện ôn tập đa môn học • Zincate Edition</div>
            </div>
            <h1>Một học kì toàn A!</h1>
            <p className="muted lobby-lead">Chọn học phần để luyện tập theo chuyên đề, làm đề thi thử chuẩn ma trận và xuất đề PDF A4.</p>
          </div>
        </div>
        <div className="lobby-kpi-strip" id="lobbyStats">
          <div className="kpi-cell">
            <span className="kpi-value">{stats.readyCount} / {subjects.length}</span>
            <span className="kpi-label">Học phần sẵn sàng</span>
          </div>
          <div className="kpi-cell">
            <span className="kpi-value">{stats.totalItems.toLocaleString('vi-VN')}</span>
            <span className="kpi-label">Câu hỏi &amp; bài học</span>
          </div>
          <div className="kpi-cell">
            <span className="kpi-value">{stats.doneItems.toLocaleString('vi-VN')}</span>
            <span className="kpi-label">Đã hoàn thành ({stats.pct}%)</span>
            <div className="kpi-mini-progress" aria-hidden="true">
              <div className="kpi-mini-progress-fill" style={{ width: `${stats.pct}%` }} />
            </div>
          </div>
          {quickAction ? (
            <button
              type="button"
              className="kpi-cell kpi-cell-action"
              onClick={() => navigateHash(quickAction.route)}
            >
              <span className="kpi-value kpi-action-value">
                <svg className="kpi-action-icon" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 2.5l1.8 4.4 4.7 1.3-3.6 3.1 1 4.7L10 13.5 6.1 16l1-4.7-3.6-3.1 4.7-1.3L10 2.5z" />
                </svg>
                <span className="kpi-action-title">{quickAction.title}</span>
                <span className="kpi-action-arrow" aria-hidden="true">→</span>
              </span>
              <span className="kpi-label kpi-action-sub">{quickAction.sub}</span>
            </button>
          ) : (
            <div className="kpi-cell">
              <span className="kpi-value">{stats.totalChapters}</span>
              <span className="kpi-label">Chương học sẵn có</span>
            </div>
          )}
        </div>
      </div>

      <div className="section-header lobby-section-header">
        <div>
          <h2>Danh mục Học phần</h2>
        </div>
        <div className="segmented" id="lobbyStatusFilter" role="group" aria-label="Lọc học phần theo nhóm môn">
          {([
            { id: 'all' as const, label: `Tất cả (${subjects.length})` },
            { id: 'general' as const, label: `Môn chung (${stats.generalCount})` },
            { id: 'major' as const, label: `Chuyên ngành (${stats.majorCount})` }
          ]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`seg-btn${groupFilter === tab.id ? ' active' : ''}`}
              data-lfilter={tab.id}
              aria-pressed={groupFilter === tab.id}
              onClick={() => setGroupFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="subjects-grid" id="subjectsGrid">
        {filteredSubjects.map((subj) => (
          <SubjectCard
            key={subj.id}
            subject={subj}
            summary={stats.summaries[subj.id]}
            onOpen={navigateHash}
          />
        ))}
      </div>
    </>
  );
};

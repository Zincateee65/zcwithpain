/* ==========================================================================
   Zincate Subject Card (Lobby Grid Item)
   Compact, balanced heights, single-row header, flat syllabus & clean CTA.
   ========================================================================== */
import React from 'react';
import { hasPreviewSamples, isSubjectOfflineCached, isSubjectReady } from '../services/data-service';
import { engineRegistry } from '../core/engine-registry';
import type { LobbySubjectSummary, SubjectMeta } from '../types/schema';

function SubjectIcon({ name }: { name?: string }) {
  switch (name) {
    case 'curriculum':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M9 7h7M9 11h5" />
        </svg>
      );
    case 'assessment':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case 'book':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v15a1.5 1.5 0 0 0-1.5-1.5H2z" />
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v15a1.5 1.5 0 0 1 1.5-1.5H22z" />
        </svg>
      );
    case 'pen':
    case 'math-pedagogy':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'star':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3z" />
        </svg>
      );
    case 'history':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case 'algebra':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M14 17.5h7M17.5 14v7" />
        </svg>
      );
    default:
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      );
  }
}

export interface SubjectCardProps {
  subject: SubjectMeta;
  summary?: LobbySubjectSummary;
  onOpen: (hash: string) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = React.memo(({ subject, summary: summaryProp, onOpen }) => {
  const ready = isSubjectReady(subject);
  const summary = summaryProp ?? engineRegistry.getEngineForSubject(subject).getLobbySummary(subject);
  const topics = Array.isArray(subject.topics) ? subject.topics : [];
  const visibleTopics = topics.slice(0, 3);
  const hiddenCount = Math.max(0, topics.length - 3);

  const ec = subject.examConfig;
  const examSpecVal = ec?.scoringUnit === 'command' && ec.totalCommands
    ? `${ec.totalCommands} lệnh`
    : `${ec?.totalItems || 0} ${ec?.unitLabel === 'câu tự luận' ? 'câu TL' : (ec?.unitLabel || 'câu')}`;
  const durationVal = `${ec?.durationMin || 60} phút`;
  const structureVal = topics.length > 0
    ? `${topics.length} chương`
    : `${(ec?.parts || []).length} phần`;

  const progressTotal = summary.totalItems;
  const progressDone = summary.completedItems;
  const progressPct = progressTotal > 0 ? Math.round((progressDone / progressTotal) * 100) : 0;

  const hasActiveDraft = Boolean(ready && summary.draft && summary.draft.totalCount > 0);
  const ctaRoute = hasActiveDraft ? summary.draft!.route : `#/${subject.id}`;
  const ctaLabel = hasActiveDraft
    ? `Tiếp tục (${summary.draft!.answeredCount}/${summary.draft!.totalCount}) →`
    : 'Vào ôn tập →';

  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  const offlineReady = isSubjectOfflineCached(subject.id);

  return (
    <article
      className={`subject-card${ready ? ' is-ready' : ' is-planned'}`}
      data-subject-id={subject.id}
      style={{ '--subject-accent': subject.accentVar || 'var(--primary)' } as React.CSSProperties}
    >
      <div className="subject-card-head">
        <div className="subject-head-left">
          <span className="subject-icon-badge" aria-hidden="true">
            <SubjectIcon name={subject.icon} />
          </span>
          <span className="subject-code-pill">{subject.code}</span>
          <span className={`subject-status-indicator ${ready ? 'is-ready' : 'is-soon'}`}>
            <span className="subject-status-dot" aria-hidden="true" />
            <span>
              {ready
                ? (isOffline ? (offlineReady ? 'Sẵn sàng ngoại tuyến' : 'Cần mạng lần đầu') : 'Sẵn sàng')
                : 'Chờ dữ liệu'}
            </span>
          </span>
        </div>
      </div>

      <h3 className="subject-title">{subject.title}</h3>

      <div className="subject-spec-grid">
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{examSpecVal}</span>
          <span className="subject-spec-lbl">Đề chuẩn</span>
        </div>
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{durationVal}</span>
          <span className="subject-spec-lbl">Thời lượng</span>
        </div>
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{structureVal}</span>
          <span className="subject-spec-lbl">Cấu trúc</span>
        </div>
      </div>

      <div className="subject-progress-wrap">
        <div className="subject-progress-header">
          <span className="subject-progress-label">Đã luyện</span>
          <span className="subject-progress-value">{progressDone}/{progressTotal} câu ({progressPct}%)</span>
        </div>
        <div
          className="progress-track subject-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
          aria-label={`Tiến độ ${subject.code}`}
        >
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {topics.length > 0 ? (
        <div className="syllabus-block">
          <ul className="syllabus-list">
            {visibleTopics.map((t, idx) => (
              <li key={t.id} className="syllabus-row">
                <span className="syllabus-num">{t.indexNum || String(idx + 1).padStart(2, '0')}</span>
                <span className="syllabus-name" title={t.title}>{t.shortTitle || t.title}</span>
              </li>
            ))}
          </ul>
          {hiddenCount > 0 ? (
            <div className="syllabus-more">+{hiddenCount} chương khác</div>
          ) : null}
        </div>
      ) : null}

      <div className="subject-card-actions">
        {ready ? (
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => onOpen(ctaRoute)}
          >
            {ctaLabel}
          </button>
        ) : null}
        {hasPreviewSamples(subject.id) ? (
          <button
            type="button"
            className="btn btn-secondary btn-block btn-sm"
            onClick={() => onOpen(`#/preview/${subject.id}`)}
          >
            Xem trước UI/UX
          </button>
        ) : null}
      </div>
    </article>
  );
});

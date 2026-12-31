/* ==========================================================================
   Zincate Subject Card (Lobby Grid Item)
   ========================================================================== */
import React, { useState } from 'react';
import { hasPreviewSamples, isSubjectReady } from '../services/data-service';
import { engineRegistry } from '../core/engine-registry';
import type { SubjectMeta } from '../types/schema';

function SubjectIcon({ name }: { name?: string }) {
  switch (name) {
    case 'curriculum':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M9 7h7M9 11h5" />
        </svg>
      );
    case 'assessment':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case 'star':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3z" />
        </svg>
      );
    case 'history':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case 'math-pedagogy':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M4 19h16M4 15l4-4 4 3 6-7" />
          <circle cx="18" cy="7" r="1.8" />
        </svg>
      );
    case 'algebra':
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M14 17.5h7M17.5 14v7" />
        </svg>
      );
    default:
      return (
        <svg className="ui-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      );
  }
}

export interface SubjectCardProps {
  subject: SubjectMeta;
  onOpen: (hash: string) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onOpen }) => {
  const [expanded, setExpanded] = useState(false);
  const ready = isSubjectReady(subject);
  const engine = engineRegistry.getEngineForSubject(subject);
  const summary = engine.getLobbySummary(subject);
  const topics = Array.isArray(subject.topics) ? subject.topics : [];
  const visibleTopics = expanded ? topics : topics.slice(0, 3);
  const hiddenCount = Math.max(0, topics.length - 3);
  const parts = subject.examConfig?.parts || [];
  const structText = parts.length > 1
    ? parts.map((p) => `${p.count} ${p.type === 'true_false_group' ? 'Đ/S' : (p.type === 'passage_cluster' ? 'Chùm' : 'MCQ')}`).join(' + ')
    : `${subject.examConfig?.totalItems || summary.totalItems} ${subject.examConfig?.unitLabel || 'câu'}`;

  return (
    <article
      className={`subject-card${ready ? ' is-ready' : ' is-planned'}`}
      data-subject-id={subject.id}
      style={{ '--subject-accent': subject.accentVar || 'var(--primary)' } as React.CSSProperties}
    >
      <div className="subject-card-top">
        <div className="subject-card-id-row">
          <span className="subject-icon-box" aria-hidden="true">
            <SubjectIcon name={subject.icon} />
          </span>
          <div className="subject-code-wrap">
            <span className="subject-code-pill">{subject.code}</span>
            <span className={`pill ${ready ? 'pill-status-ready' : 'pill-status-planned'}`}>
              {ready ? 'Sẵn sàng' : 'Chờ dữ liệu'}
            </span>
          </div>
        </div>
        <h3 className="subject-card-title">{subject.title}</h3>
        <p className="subject-card-sub">{subject.subtitle}</p>
      </div>

      <div className="subject-spec-grid">
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{summary.totalItems}</span>
          <span className="subject-spec-lbl">Đề chuẩn</span>
        </div>
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{subject.examConfig?.durationMin || 60}p</span>
          <span className="subject-spec-lbl">Thời lượng</span>
        </div>
        <div className="subject-spec-cell">
          <span className="subject-spec-val">{structText}</span>
          <span className="subject-spec-lbl">Cấu trúc</span>
        </div>
      </div>

      {summary.draft ? (
        <button
          type="button"
          className="subject-draft-alert"
          onClick={() => onOpen(summary.draft!.route)}
        >
          <span>{summary.draft.label}</span>
          <span aria-hidden="true">→</span>
        </button>
      ) : null}

      <div className="subject-progress-wrap">
        <div className="progress-meta-row">
          <span className="progress-meta-label">{summary.progressLabel}</span>
          <span className="progress-meta-sub">{summary.metaLabel}</span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={summary.progressPct} aria-label={`Tiến độ ${subject.code}`}>
          <div className="progress-fill" style={{ width: `${summary.progressPct}%` }} />
        </div>
      </div>

      {topics.length > 0 ? (
        <div className="syllabus-block">
          <ul className="syllabus-list">
            {visibleTopics.map((t) => (
              <li key={t.id} className={`syllabus-row${t.focusArea && /trọng tâm/i.test(t.weightLabel || '') ? ' is-focus' : ''}`}>
                <span className="syllabus-row-main">
                  <span className="syllabus-num">{t.indexNum || t.code}</span>
                  <span className="syllabus-name">{t.shortTitle || t.title}</span>
                </span>
                {t.weightLabel ? <span className="syllabus-focus-badge">{t.weightLabel}</span> : null}
              </li>
            ))}
          </ul>
          {hiddenCount > 0 ? (
            <button
              type="button"
              className="syllabus-expand-btn"
              aria-expanded={expanded}
              onClick={() => setExpanded((e) => !e)}
            >
              <span>{expanded ? 'Thu gọn danh sách chương' : `Xem thêm ${hiddenCount} chương khác`}</span>
              <span aria-hidden="true">{expanded ? '▲' : '▼'}</span>
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="subject-card-actions">
        {ready ? (
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => onOpen(`#/${subject.id}`)}
          >
            Vào học phần {subject.code} →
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
};

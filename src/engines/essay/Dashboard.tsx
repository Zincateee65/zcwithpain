/* ==========================================================================
   Zincate Essay Dashboard (React — Zero hardcoded subject code / count)
   ========================================================================== */
import React, { useLayoutEffect } from 'react';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import { SubjectProgressDiorama } from '../../components/SubjectProgressDiorama';
import { readSubjectSessionRaw, writeSubjectStateRaw } from '../../services/storage-service';
import { computeEssaySummary, type EssayExamDraft } from './essay-logic';
import type { EssayBank, EssaySubjectState, SubjectMeta } from '../../types/schema';

export interface EssayDashboardProps {
  subject: SubjectMeta;
  bank: EssayBank;
  state: EssaySubjectState;
  onOpenChapter: (chapter: number) => void;
  onOpenQ4: () => void;
}

export const EssayDashboard: React.FC<EssayDashboardProps> = ({
  subject,
  bank,
  state,
  onOpenChapter,
  onOpenQ4
}) => {
  const { navigateHash, stateVersion, openConfirmModal, bumpStateVersion, themePack, themeMode, theme } = useApp();
  void stateVersion;
  const draft = readSubjectSessionRaw(subject.id) as EssayExamDraft | null;
  const sum = computeEssaySummary(subject, bank, state, draft);
  const pct = sum.theoryTotal ? Math.round((sum.masteredCount / sum.theoryTotal) * 100) : 0;
  const q4Pct = sum.q4Total ? Math.round((sum.q4DoneCount / sum.q4Total) * 100) : 0;

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [subject.id, bank.chapters.length, sum.draftLabel, themePack, themeMode, theme]);

  return (
    <div id="essayDashboardRoot" className="essay-view-root">
      {sum.draftLabel ? (
        <div className="resume-banner" id="resumeSessionBanner">
          <div className="resume-banner-info">
            <strong>{sum.draftLabel}</strong>
            <span className="muted">Dàn ý bài thi đã được tự động lưu nháp.</span>
          </div>
          <div className="resume-banner-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
              Tiếp tục ngay →
            </button>
          </div>
        </div>
      ) : null}
      <div className="hero-card">
        <div className="hero-left">
          <div className="hero-meta-row">
            <div className="hero-eyebrow">{`${subject.code} • Tự luận • ${subject.examConfig?.durationMin || 90} phút`}</div>
          </div>
          <h1>{subject.title}</h1>
          <div className="hero-cta">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
              Thi thử đề chuẩn ({subject.examConfig?.durationMin || 90}p)
            </button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigateHash(`#/${subject.id}/practice`)}>
              Ôn {sum.theoryTotal} câu Lý thuyết
            </button>
            <button type="button" className="btn btn-outline btn-lg" onClick={onOpenQ4}>
              Phòng luyện Câu 4 ({sum.q4DoneCount}/{sum.q4Total})
            </button>
          </div>
        </div>
        <div className="hero-stats" id="dashboardStats">
          <div className="stat-tile">
            <span className="stat-label">Lý thuyết đã vững</span>
            <span className="stat-value">{sum.masteredCount} / {sum.theoryTotal}</span>
            <span className="stat-sub">{pct}% nắm vững</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Đang nhớ khung</span>
            <span className="stat-value">{sum.frameCount}</span>
            <span className="stat-sub">Cần ôn thêm chi tiết</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Thực hành Câu 4</span>
            <span className="stat-value">{sum.q4DoneCount} / {sum.q4Total}</span>
            <span className="stat-sub">{q4Pct}% đã luyện</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Đánh dấu sao</span>
            <span className="stat-value">{sum.starredCount}</span>
            <span className="stat-sub">{state.examHistory.length} lượt thi thử</span>
          </div>
        </div>
      </div>

      <SubjectProgressDiorama done={sum.masteredCount} total={sum.theoryTotal} unit="câu" />

      <div className="section-header">
        <div>
          <h2>Các Chương Lý thuyết &amp; Trọng tâm</h2>
        </div>
      </div>

      <div className="topics-grid" data-count={bank.chapters.length}>
        {bank.chapters.map((ch) => {
          const qs = bank.theory.filter((q) => q.chapter === ch.id);
          const mastered = qs.filter((q) => state.mastery[q.id] === 'mastered').length;
          const chPct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
          return (
            <article key={ch.id} className="topic-card" style={{ '--topic-bar': `var(--ch${((Number(ch.id) - 1) % 6) + 1})` } as React.CSSProperties}>
              <div className="topic-card-top">
                <div className="topic-head-id">
                  <span className="topic-index">0{ch.id}</span>
                  <span className="topic-code">Chương {ch.id}</span>
                </div>
                <span className="pill pill-neutral">{qs.length} câu</span>
              </div>
              <h3 className="topic-title">{ch.title}</h3>
              <div className="progress-meta-row">
                <span className="progress-meta-label">Đã vững: {mastered}/{qs.length} ({chPct}%)</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${chPct}%` }} />
              </div>
              <button type="button" className="btn btn-secondary btn-sm btn-block" onClick={() => onOpenChapter(Number(ch.id))}>
                Ôn Chương {ch.id} →
              </button>
            </article>
          );
        })}
      </div>

      <div className="dashboard-bottom mt-16">
        <div className="panel">
          <div className="panel-header">
            <h3>Lịch sử Thi thử gần đây</h3>
            {state.examHistory.length > 0 ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => openConfirmModal({
                  title: 'Xóa lịch sử thi thử',
                  message: `Xóa toàn bộ lịch sử thi thử của môn ${subject.code}?`,
                  confirmLabel: 'Xóa lịch sử',
                  onConfirm: () => {
                    writeSubjectStateRaw(subject.id, { ...state, examHistory: [] }, { allowPreview: true });
                    bumpStateVersion();
                  }
                })}
              >
                Xóa lịch sử
              </button>
            ) : null}
          </div>
          {state.examHistory.length === 0 ? (
            <p className="muted">Chưa có lượt thi thử tự luận nào.</p>
          ) : (
            <div className="history-list">
              {state.examHistory.slice(0, 10).map((h, i) => {
                const rec = h as { title?: string; score?: number; examCode?: string; durationSec?: number };
                return (
                  <div key={i} className="history-row">
                    <div>
                      <strong>{typeof rec.score === 'number' ? `${rec.score.toFixed(2).replace('.', ',')} / 10,00đ` : 'Đã hoàn thành'}</strong>
                      <span className="muted"> • {rec.title || 'Đề tự luận'}</span>
                      {rec.examCode ? <span className="pill pill-neutral">Mã {rec.examCode}</span> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Kho đề thi thật tham khảo ({bank.pastExams.length} đề)</h3>
          </div>
          {bank.pastExams.length === 0 ? (
            <p className="muted">Chưa có đề thi thật trong học phần này.</p>
          ) : (
            <div className="history-list">
              {bank.pastExams.map((ex) => (
                <div key={ex.id} className="history-row">
                  <strong>{ex.title}</strong>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
                    Mở trong phòng thi →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

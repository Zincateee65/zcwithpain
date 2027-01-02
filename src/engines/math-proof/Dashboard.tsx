/* ==========================================================================
   Zincate Math Proof Dashboard (React — 5 Pillars, dynamic chapters)
   ========================================================================== */
import React, { useLayoutEffect } from 'react';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import { MathText } from '../../components/MathText';
import { SubjectProgressDiorama } from '../../components/SubjectProgressDiorama';
import { readSubjectSessionRaw, writeSubjectStateRaw } from '../../services/storage-service';
import { computeMathProofSummary, type MathProofExamDraft } from './math-proof-logic';
import type { MathProofBank, MathProofSubjectState, SubjectMeta } from '../../types/schema';

export type PillarId = 'concepts' | 'algorithms' | 'examples' | 'calc' | 'proof';

export const MathProofDashboard: React.FC<{
  subject: SubjectMeta;
  bank: MathProofBank;
  state: MathProofSubjectState;
  onOpenPillar: (pillar: PillarId, chapter?: number | 'all') => void;
}> = ({ subject, bank, state, onOpenPillar }) => {
  const { navigateHash, stateVersion, openConfirmModal, bumpStateVersion, themePack, themeMode, theme } = useApp();
  void stateVersion;
  const draft = readSubjectSessionRaw(subject.id) as MathProofExamDraft | null;
  const sum = computeMathProofSummary(subject, bank, state, draft);
  const pct = sum.totalItems ? Math.round((sum.masteredTotal / sum.totalItems) * 100) : 0;

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [subject.id, subject.topics.length, sum.draftLabel, themePack, themeMode, theme]);

  const pillars: Array<{ id: PillarId; title: string; count: number; done: number }> = [
    { id: 'concepts', title: 'Khái niệm & Định lí', count: bank.concepts.length, done: Object.values(state.conceptStatus).filter((v) => v === 'mastered').length },
    { id: 'algorithms', title: 'Thuật toán & Quy trình', count: bank.algorithms.length, done: Object.values(state.algoStatus).filter((v) => v === 'mastered').length },
    { id: 'examples', title: 'Ví dụ & Phản ví dụ', count: bank.examples.length, done: Object.values(state.exampleStatus).filter((v) => v === 'mastered').length },
    { id: 'calc', title: 'Bài tập Tính toán', count: bank.calcExercises.length, done: bank.calcExercises.filter((e) => state.exStatus[e.id] === 'mastered').length },
    { id: 'proof', title: 'Bài tập Chứng minh', count: bank.proofExercises.length, done: bank.proofExercises.filter((e) => state.exStatus[e.id] === 'mastered').length }
  ];

  return (
    <div id="essayDashboardRoot" className="mp-view-root">
      {sum.draftLabel ? (
        <div className="resume-banner" id="resumeSessionBanner">
          <div className="resume-banner-info">
            <strong>{sum.draftLabel}</strong>
            <span className="muted">Nháp bài thi và Rubric đã được tự động lưu.</span>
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
            <div className="hero-eyebrow">{`${subject.code} • Chứng minh • ${subject.examConfig?.durationMin || 120} phút`}</div>
          </div>
          <h1>{subject.title}</h1>
          <div className="hero-cta">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
              Thi thử đề chuẩn ({subject.examConfig?.durationMin || 120}p)
            </button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => onOpenPillar('concepts', 'all')}>
              Vào 5 Trụ cột ôn tập
            </button>
          </div>
        </div>
        <div className="hero-stats" id="dashboardStats">
          <div className="stat-tile">
            <span className="stat-label">Mục đã thành thạo</span>
            <span className="stat-value">{sum.masteredTotal} / {sum.totalItems}</span>
            <span className="stat-sub">{pct}% toàn bộ 5 trụ cột</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Bài CM &amp; Tính toán</span>
            <span className="stat-value">{sum.masteredEx} / {sum.exTotal}</span>
            <span className="stat-sub">Đã tự giải vững</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Kho đề thi thật</span>
            <span className="stat-value">{bank.pastExams.length}</span>
            <span className="stat-sub">{bank.examBank.length} câu thi lớn</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Đánh dấu sao</span>
            <span className="stat-value">{sum.starredCount}</span>
            <span className="stat-sub">{state.examHistory.length} lượt thi thử</span>
          </div>
        </div>
      </div>

      <SubjectProgressDiorama done={sum.masteredTotal} total={sum.totalItems} unit="mục" />

      <div className="section-header">
        <h2>5 Trụ cột Học tập</h2>
      </div>
      <div className="topics-grid" data-count={5}>
        {pillars.map((p, idx) => {
          const pp = p.count ? Math.round((p.done / p.count) * 100) : 0;
          return (
            <article key={p.id} className="topic-card" style={{ '--topic-bar': `var(--ch${idx + 1})` } as React.CSSProperties}>
              <div className="topic-card-top">
                <span className="topic-index">0{idx + 1}</span>
                <span className="pill pill-neutral">{p.count} mục</span>
              </div>
              <h3 className="topic-title">{p.title}</h3>
              <div className="progress-meta-row">
                <span className="progress-meta-label">Thành thạo: {p.done}/{p.count} ({pp}%)</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pp}%` }} />
              </div>
              <button type="button" className="btn btn-secondary btn-sm btn-block" onClick={() => onOpenPillar(p.id, 'all')}>
                Mở {p.title} →
              </button>
            </article>
          );
        })}
      </div>

      <div className="section-header">
        <h2>Phạm vi theo Chương ({subject.topics.length} chương)</h2>
      </div>
      <div className="topics-grid" data-count={subject.topics.length}>
        {subject.topics.map((t) => {
          const chNum = parseInt(String(t.id).replace(/\D/g, ''), 10) || 1;
          return (
            <article key={t.id} className="topic-card" style={{ '--topic-bar': t.colorVar || t.color || 'var(--primary)' } as React.CSSProperties}>
              <div className="topic-card-top">
                <span className="topic-index">{t.indexNum || `0${chNum}`}</span>
                <span className="topic-code">{t.code}</span>
              </div>
              <h3 className="topic-title">{t.title}</h3>
              {t.description ? <div className="muted"><MathText text={t.description} inline /></div> : null}
              <button type="button" className="btn btn-outline btn-sm btn-block" onClick={() => onOpenPillar('proof', chNum)}>
                Luyện {t.code} →
              </button>
            </article>
          );
        })}
      </div>

      <div className="panel mt-16">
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
          <p className="muted">Chưa có lượt thi thử nào.</p>
        ) : (
          <div className="history-list">
            {state.examHistory.slice(0, 10).map((h, i) => {
              const rec = h as { title?: string; score?: number; examCode?: string };
              return (
                <div key={i} className="history-row">
                  <div>
                    <strong>{typeof rec.score === 'number' ? `${rec.score.toFixed(2).replace('.', ',')} / 10,00đ` : 'Đã hoàn thành'}</strong>
                    <span className="muted"> • {rec.title || 'Đề thi thử'}</span>
                    {rec.examCode ? <span className="pill pill-neutral">Mã {rec.examCode}</span> : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

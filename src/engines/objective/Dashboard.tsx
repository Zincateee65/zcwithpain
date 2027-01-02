/* ==========================================================================
   Zincate Objective Dashboard (React)
   - Synced with active-session-store v3 for Resume Banner
   - Redesigned Chapter Practice Cards: inline header + exam weight badge,
     2-line clamped summary + sub-topic chips, accuracy & wrong-count telemetry,
     chapter-colored progress bar, and primary + quick wrong-drill CTAs.
   ========================================================================== */
import React, { useLayoutEffect, useMemo } from 'react';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import { getSubjectBank } from '../../services/data-service';
import { loadSubjectSessionRaw, loadSubjectState, saveSubjectState } from '../../services/storage-service';
import {
  clearActivePracticeSession,
  countSessionAnswered,
  isPracticeDraftFullyAnswered,
  loadActiveExamSession,
  loadActivePracticeSession,
  rehydrateObjectiveItems
} from '../../services/active-session-store';
import { computeRemainingSec } from '../../utils/exam-timer';
import { SubjectProgressDiorama } from '../../components/SubjectProgressDiorama';
import type { SubjectMeta } from '../../types/schema';

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');
const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export interface DashboardProps {
  subject: SubjectMeta;
  onStartTopicPractice: (topicId: string) => void;
  onStartTopicWrongPractice?: (topicId: string) => void;
  onStartQuickExam?: (minutes: 10 | 15) => void;
  onOpenReviewTab: (tab: 'wrong' | 'starred') => void;
}

export const ObjectiveDashboard: React.FC<DashboardProps> = ({
  subject,
  onStartTopicPractice,
  onStartTopicWrongPractice,
  onStartQuickExam,
  onOpenReviewTab
}) => {
  const { navigateHash, stateVersion, bumpStateVersion, openConfirmModal, themePack, themeMode, theme } = useApp();
  const bank = getSubjectBank(subject.id);

  const data = useMemo(() => {
    void stateVersion;
    const st = loadSubjectState(subject.id);
    const total = bank ? bank.allQuestions.length : (subject.bankSummary?.totalQuestions || 0);
    const doneIds = bank ? Object.keys(st.progress).filter((id) => bank.qMap.has(id)) : Object.keys(st.progress);
    const done = doneIds.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const correct = doneIds.filter((id) => st.progress[id]?.isCorrect).length;
    const acc = done ? Math.round((correct / done) * 100) : 0;
    const fullHistory = st.examHistory.filter((h) => !h.isQuickExam);
    const bestScore = fullHistory.length
      ? Math.max(...fullHistory.map((h) => Number(h.score) || 0))
      : null;

    // Prefer v3 active-session-store, fallback to legacy session raw
    let draftBanner: { label: string; hash: string } | null = null;
    const v3Exam = loadActiveExamSession(subject.id);
    const v3Prac = loadActivePracticeSession(subject.id);
    if (v3Exam && v3Exam.questionIds.length > 0) {
      const answered = countSessionAnswered(v3Exam.answers);
      const rem = typeof v3Exam.endsAtMs === 'number'
        ? computeRemainingSec(v3Exam.endsAtMs)
        : (v3Exam.remainingSec || 0);
      draftBanner = {
        label: `Đang thi thử dở: ${answered}/${v3Exam.questionIds.length} câu${v3Exam.durationSec ? ` • Còn ${fmtTime(rem)}` : ''}`,
        hash: `#/${subject.id}/exam`
      };
    } else if (v3Prac && !v3Prac.submitted && v3Prac.questionIds.length > 0) {
      const rehydrated = bank ? rehydrateObjectiveItems(v3Prac.itemRefs, v3Prac.questionIds, bank) : [];
      if (v3Prac.instant && rehydrated.length > 0 && isPracticeDraftFullyAnswered(v3Prac, rehydrated)) {
        clearActivePracticeSession(subject.id);
      } else {
        const answered = countSessionAnswered(v3Prac.answers);
        draftBanner = {
          label: `Đang luyện tập dở: ${v3Prac.title} (Câu ${v3Prac.currentIndex + 1}/${v3Prac.questionIds.length} · đã làm ${answered} câu)`,
          hash: `#/${subject.id}/practice`
        };
      }
    } else {
      const sess = loadSubjectSessionRaw(subject.id) as {
        exam?: { status?: string; items?: unknown[]; answers?: Record<string, unknown>; remainingSec?: number; durationSec?: number };
        practice?: { active?: boolean; submitted?: boolean; items?: unknown[]; answers?: Record<string, unknown> };
      } | null;
      if (sess?.exam?.status === 'active' && Array.isArray(sess.exam.items) && sess.exam.items.length > 0) {
        draftBanner = {
          label: `Đang thi thử dở: ${Object.keys(sess.exam.answers || {}).length}/${sess.exam.items.length} câu${sess.exam.durationSec ? ` • Còn ${fmtTime(sess.exam.remainingSec || 0)}` : ''}`,
          hash: `#/${subject.id}/exam`
        };
      } else if (sess?.practice?.active && !sess.practice.submitted && Array.isArray(sess.practice.items) && sess.practice.items.length > 0) {
        draftBanner = {
          label: `Đang luyện tập dở: ${Object.keys(sess.practice.answers || {}).length}/${sess.practice.items.length} câu`,
          hash: `#/${subject.id}/practice`
        };
      }
    }

    // Misconception diagnosis counts
    const miscCounts = new Map<string, number>();
    let totalAttempts = 0;
    Object.values(st.progress).forEach((p) => {
      totalAttempts += p.attempts || 0;
    });
    const getMiscLabel = (window as unknown as {
      Zincate?: { Config?: { getMisconceptionLabel?: (k: string, fb?: string) => string }; };
    }).Zincate?.Config?.getMisconceptionLabel;
    const normMisc = (window as unknown as {
      Zincate?: { Config?: { normalizeMisconceptionKey?: (k: string) => string } };
    }).Zincate?.Config?.normalizeMisconceptionKey;

    if (bank) {
      st.wrongPool.forEach((qid) => {
        const q = bank.qMap.get(qid);
        const prog = st.progress[qid];
        if (!q || !prog || typeof prog.lastChoiceOrig !== 'number') return;
        const arr = (q.misconceptionTags || q.misconceptions) as Array<string | null> | undefined;
        const rawTag = arr?.[prog.lastChoiceOrig];
        if (rawTag && rawTag !== 'TỐI_ƯU') {
          const key = normMisc ? normMisc(rawTag) : rawTag;
          miscCounts.set(key, (miscCounts.get(key) || 0) + 1);
        }
      });
    }
    const topMisc = Array.from(miscCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k, count]) => ({ key: k, label: getMiscLabel ? getMiscLabel(k, k) : k, count }));

    return { st, total, done, pct, acc, bestScore, draftBanner, totalAttempts, topMisc };
  }, [bank, subject, stateVersion]);

  const topics = bank ? bank.topics : [];
  const cfg = subject.examConfig;
  const totalExamCount = topics.reduce((s, t) => s + (t.examCount || 0), 0) || cfg.totalItems;
  const wrongPoolSet = useMemo(() => new Set(data.st.wrongPool), [data.st.wrongPool]);

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [subject.id, data.draftBanner?.hash, topics.length, themePack, themeMode, theme]);

  return (
    <>
      {data.draftBanner ? (
        <div className="resume-banner" id="resumeSessionBanner">
          <div className="resume-banner-info">
            <strong>{data.draftBanner.label}</strong>
            <span className="muted">Bạn có phiên làm bài chưa hoàn tất đã được tự động lưu nháp.</span>
          </div>
          <div className="resume-banner-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => navigateHash(data.draftBanner!.hash)}>
              Tiếp tục ngay →
            </button>
          </div>
        </div>
      ) : null}

      <div className="hero-card" id="subjectHeroCard">
        <div className="hero-left">
          <div className="hero-meta-row">
            <div className="hero-eyebrow">{`${subject.code} • ${cfg.totalItems} câu • ${cfg.durationMin} phút`}</div>
          </div>
          <h1>{subject.title}</h1>
          <div className="hero-cta">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
              Thi thử đề chuẩn ({cfg.durationMin}p)
            </button>
            {onStartQuickExam ? (
              <div className="quick-exam-btn-group" role="group" aria-label="Thi thử nhanh">
                <button type="button" className="btn btn-secondary btn-lg" onClick={() => onStartQuickExam(10)}>
                  Thi nhanh 10p
                </button>
                <button type="button" className="btn btn-secondary btn-lg" onClick={() => onStartQuickExam(15)}>
                  Thi nhanh 15p
                </button>
              </div>
            ) : null}
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigateHash(`#/${subject.id}/practice`)}>
              Luyện tập theo Chương
            </button>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => onOpenReviewTab('wrong')}>
              Ôn câu sai ({data.st.wrongPool.length})
            </button>
          </div>
        </div>
        <div className="hero-stats" id="dashboardStats">
          <div className="stat-tile">
            <span className="stat-label">Tiến độ ngân hàng</span>
            <span className="stat-value">{data.done} / {data.total}</span>
            <span className="stat-sub">{data.pct}% đã luyện</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Độ chính xác</span>
            <span className="stat-value">{data.acc}%</span>
            <span className="stat-sub">{data.st.wrongPool.length} câu cần ôn lại</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Điểm cao nhất</span>
            <span className="stat-value">{data.bestScore !== null ? `${fmtScore(data.bestScore)}đ` : '—'}</span>
            <span className="stat-sub">
              {data.st.examHistory.filter((h) => !h.isQuickExam).length} đề chuẩn
              {data.st.examHistory.some((h) => h.isQuickExam)
                ? ` · ${data.st.examHistory.filter((h) => h.isQuickExam).length} thi nhanh`
                : ''}
            </span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Đánh dấu sao</span>
            <span className="stat-value">{data.st.starred.length}</span>
            <span className="stat-sub">Câu cần lưu ý</span>
          </div>
        </div>
      </div>

      <SubjectProgressDiorama done={data.done} total={data.total} unit="câu" />

      <div className="section-header">
        <div>
          <h2>Các Chương theo Ma trận Đề thi</h2>
        </div>
      </div>

      <div className="topics-grid" id="topicsGrid" data-count={topics.length}>
        {topics.map((t) => {
          const tTotal = t.questions.length;
          const tDoneQs = t.questions.filter((q) => Boolean(data.st.progress[q.id]));
          const tDone = tDoneQs.length;
          const tCorrect = tDoneQs.filter((q) => data.st.progress[q.id]?.isCorrect).length;
          const tWrong = t.questions.filter((q) => wrongPoolSet.has(q.id)).length;
          const tPct = tTotal ? Math.round((tDone / tTotal) * 100) : 0;
          const tAcc = tDone ? Math.round((tCorrect / tDone) * 100) : null;
          const accTone = tAcc === null
            ? 'is-idle'
            : (tAcc >= 80 ? 'is-high' : (tAcc >= 55 ? 'is-mid' : 'is-low'));

          const subLabels = Object.values(t.subs || {}).filter(Boolean);
          const visibleSubs = subLabels.slice(0, 3).map((lbl) => {
            const clean = String(lbl).trim();
            return {
              full: clean,
              short: clean.length > 26 ? `${clean.slice(0, 24).trim()}…` : clean
            };
          });
          const extraSubs = Math.max(0, subLabels.length - visibleSubs.length);
          const examBadgeText = t.weightLabel || `${t.examCount || 0} ${cfg.unitLabel} / đề`;

          return (
            <article
              key={t.id}
              className="topic-card topic-card-v2"
              style={{ '--topic-bar': t.colorVar || t.color || 'var(--primary)' } as React.CSSProperties}
            >
              <div className="topic-card-top">
                <div className="topic-head-inline">
                  <span className="topic-index">{t.indexNum || t.code}</span>
                  <span className="topic-code">{t.code}</span>
                </div>
                <span className="topic-exam-badge" title="Tỉ trọng trong đề thi chuẩn">
                  {examBadgeText}
                </span>
              </div>

              <h3 className="topic-title">{t.title}</h3>

              {visibleSubs.length > 0 ? (
                <div className="topic-sub-chips" aria-label="Nhóm kiến thức chính">
                  {visibleSubs.map((sub, idx) => (
                    <span key={idx} className="topic-sub-chip" title={sub.full}>
                      {sub.short}
                    </span>
                  ))}
                  {extraSubs > 0 ? (
                    <span className="topic-sub-chip is-more">+{extraSubs} nhóm</span>
                  ) : null}
                </div>
              ) : null}

              <div className="topic-progress-panel">
                <div className="topic-progress-head">
                  <span className="topic-big-pct">{tPct}%</span>
                  <div className="topic-progress-right">
                    <span className="topic-done-stat">Đã luyện <strong>{tDone}/{tTotal}</strong></span>
                    <span className={`topic-acc-pill ${accTone}`}>
                      {tAcc !== null ? `Đúng ${tAcc}%` : 'Chưa luyện'}
                    </span>
                  </div>
                </div>
                <div
                  className="progress-track topic-progress-track"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={tPct}
                  aria-label={`Tiến độ ${t.code}: ${tPct}%`}
                >
                  <div className="progress-fill" style={{ width: `${tPct}%` }} />
                </div>
              </div>

              <div className="topic-card-actions">
                <button
                  type="button"
                  className="btn btn-sm topic-cta-primary"
                  onClick={() => onStartTopicPractice(t.id)}
                >
                  <span>Luyện {t.code}</span>
                  <span className="topic-cta-arrow" aria-hidden="true">→</span>
                </button>
                {tWrong > 0 && onStartTopicWrongPractice ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm topic-cta-wrong"
                    title={`Luyện lại ${tWrong} câu đã làm sai trong ${t.code}`}
                    onClick={() => onStartTopicWrongPractice(t.id)}
                  >
                    Ôn sai ({tWrong})
                  </button>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      <div className="dashboard-bottom">
        <div className="panel">
          <div className="panel-header">
            <h3>Lịch sử Thi thử gần đây</h3>
            {data.st.examHistory.length > 0 ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => openConfirmModal({
                  title: 'Xóa lịch sử thi thử',
                  message: `Xóa toàn bộ lịch sử thi thử của môn ${subject.code}?`,
                  confirmLabel: 'Xóa lịch sử',
                  onConfirm: () => {
                    const next = loadSubjectState(subject.id);
                    next.examHistory = [];
                    saveSubjectState(subject.id, next);
                    bumpStateVersion();
                  }
                })}
              >
                Xóa lịch sử
              </button>
            ) : null}
          </div>
          {data.st.examHistory.length === 0 ? (
            <p className="muted">Chưa có lượt thi thử nào. Hãy bắt đầu đề thi đầu tiên!</p>
          ) : (
            <div className="history-list">
              {data.st.examHistory.slice(0, 10).map((h, i) => (
                <div key={i} className="history-row">
                  <div>
                    <strong>{fmtScore(Number(h.score) || 0)} / {fmtScore(Number(h.maxScore || cfg.maxScore))}đ</strong>
                    <span className="muted"> • {h.correct ?? 0}/{h.total ?? cfg.totalCommands} {cfg.unitLabel}</span>
                    {h.isQuickExam ? (
                      <span className="pill pill-accent">Thi nhanh{h.quickDurationMin ? ` ${h.quickDurationMin}p` : ''}</span>
                    ) : null}
                    {h.examCode ? <span className="pill pill-neutral">Mã {h.examCode}</span> : null}
                  </div>
                  <span className="muted">
                    {h.durationSec ? fmtTime(h.durationSec) : 'Tự do'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Cơ cấu Ma trận Đề thi ({fmtScore(cfg.maxScore || 10)} điểm)</h3>
          </div>
          <div className="data-table-wrap">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th scope="col">Chương</th>
                  <th scope="col">Trọng tâm kiến thức</th>
                  <th scope="col" className="num">Số {cfg.unitLabel}</th>
                  <th scope="col" className="num">Điểm</th>
                </tr>
              </thead>
              <tbody>
                {topics.map((t) => {
                  const pts = typeof t.examPoints === 'number'
                    ? t.examPoints
                    : Math.round(((t.examCount || 0) * (cfg.pointsPerUnit || 0.2)) * 100) / 100;
                  return (
                    <tr key={t.id}>
                      <td><strong>{t.code}</strong></td>
                      <td>{t.focusArea || t.shortTitle}</td>
                      <td className="num">{t.examCount || 0}</td>
                      <td className="num">{fmtScore(pts)}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={2}>Tổng đề thi chuẩn ({cfg.durationMin} phút)</th>
                  <th className="num">{totalExamCount}</th>
                  <th className="num">{fmtScore(cfg.maxScore || 10)}</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div className="panel psychometrics-panel">
        <div className="panel-header">
          <div>
            <h3>Phân tích tâm trắc học &amp; Chẩn đoán ngộ nhận</h3>
          </div>
          <span className="pill pill-neutral">{data.totalAttempts} lượt thực nghiệm</span>
        </div>
        {data.topMisc.length === 0 ? (
          <p className="muted">Hoàn thành thêm các câu hỏi vận dụng để hệ thống tổng hợp nhóm ngộ nhận thường gặp của bạn.</p>
        ) : (
          <ul className="misc-diagnosis-list">
            {data.topMisc.map((m) => (
              <li key={m.key} className="misc-diagnosis-row">
                <span className="misc-tag-pill">{m.label}</span>
                <strong>{m.count} câu</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

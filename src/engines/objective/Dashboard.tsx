/* ==========================================================================
   Zincate Objective Dashboard (React)
   ========================================================================== */
import React, { useMemo } from 'react';
import { useApp } from '../../app/AppContext';
import { getSubjectBank } from '../../services/data-service';
import { loadSubjectSessionRaw, loadSubjectState, saveSubjectState } from '../../services/storage-service';
import type { SubjectMeta } from '../../types/schema';

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');
const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export interface DashboardProps {
  subject: SubjectMeta;
  onStartTopicPractice: (topicId: string) => void;
  onOpenReviewTab: (tab: 'wrong' | 'starred') => void;
}

export const ObjectiveDashboard: React.FC<DashboardProps> = ({
  subject,
  onStartTopicPractice,
  onOpenReviewTab
}) => {
  const { navigateHash, stateVersion, bumpStateVersion, openConfirmModal } = useApp();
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
    const bestScore = st.examHistory.length
      ? Math.max(...st.examHistory.map((h) => Number(h.score) || 0))
      : null;

    const sess = loadSubjectSessionRaw(subject.id) as {
      exam?: { status?: string; items?: unknown[]; answers?: Record<string, unknown>; remainingSec?: number; durationSec?: number };
      practice?: { active?: boolean; submitted?: boolean; items?: unknown[]; answers?: Record<string, unknown> };
    } | null;
    let draftBanner: { label: string; hash: string } | null = null;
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
            <div className="hero-eyebrow">{subject.eyebrow || `Học phần ${subject.code} • Thang 10,0 điểm`}</div>
          </div>
          <h1>{subject.heroTitle || subject.title}</h1>
          <div className="hero-cta">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => navigateHash(`#/${subject.id}/exam`)}>
              Thi thử đề chuẩn ({cfg.durationMin}p)
            </button>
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
            <span className="stat-sub">{data.st.examHistory.length} lượt thi thử</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Đánh dấu sao</span>
            <span className="stat-value">{data.st.starred.length}</span>
            <span className="stat-sub">Câu cần lưu ý</span>
          </div>
        </div>
      </div>

      <div className="section-header">
        <div>
          <h2>Các Chương theo Ma trận Đề thi</h2>
        </div>
      </div>

      <div className="topics-grid" id="topicsGrid" data-count={topics.length}>
        {topics.map((t) => {
          const tTotal = t.questions.length;
          const tDone = t.questions.filter((q) => Boolean(data.st.progress[q.id])).length;
          const tPct = tTotal ? Math.round((tDone / tTotal) * 100) : 0;
          return (
            <article
              key={t.id}
              className="topic-card"
              style={{ '--topic-bar': t.colorVar || t.color || 'var(--primary)' } as React.CSSProperties}
            >
              <div className="topic-card-top">
                <div className="topic-head-id">
                  <span className="topic-index">{t.indexNum || t.code}</span>
                  <span className="topic-code">{t.code}</span>
                </div>
                {t.weightLabel ? <span className="pill pill-neutral">{t.weightLabel}</span> : null}
              </div>
              <h3 className="topic-title">{t.title}</h3>
              {t.description ? <p className="muted topic-desc">{t.description}</p> : null}
              <div className="progress-meta-row">
                <span className="progress-meta-label">Đã luyện: {tDone}/{tTotal} ({tPct}%)</span>
                <span className="progress-meta-sub">{t.examCount || 0} {cfg.unitLabel} / đề</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${tPct}%` }} />
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm btn-block"
                onClick={() => onStartTopicPractice(t.id)}
              >
                Luyện {t.code} →
              </button>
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

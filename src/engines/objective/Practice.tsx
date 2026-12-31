/* ==========================================================================
   Zincate Objective Practice View (React)
   2-Tier Mobile Filter:
     Tier 1 (always visible above the fold): Chương, Số câu, 2 toggles, CTA
     Tier 2 (collapsible accordion w/ badge): Search, Sub, Type, Diff, Cog, Tag, Status
   Full keyboard shortcuts: 1-4 / A-D, ← / →, S, F
   ========================================================================== */
import React, { useEffect, useMemo, useState } from 'react';
import { Palette } from '../../components/Palette';
import { QuestionCard } from './QuestionCard';
import { useApp } from '../../app/AppContext';
import {
  calcItemScore,
  getItemCorrectCommandCount,
  getItemCommandCount,
  getItemMaxScore,
  getSubjectBank,
  isClusterComplete,
  isItemFullyAnswered,
  isPassageItem,
  isTrueFalseItem
} from '../../services/data-service';
import {
  loadSubjectState,
  recordQuestionAttempt,
  saveSubjectState,
  writeSubjectSessionRaw
} from '../../services/storage-service';
import {
  LETTERS,
  buildPracticeSessionItems,
  filterObjectiveQuestions,
  type ObjectiveSessionItem,
  type PracticeFilterCriteria
} from './objective-logic';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');

export interface PracticeSessionState {
  active: boolean;
  items: ObjectiveSessionItem[];
  index: number;
  answers: Record<string, unknown>;
  flagged: Set<string>;
  instant: boolean;
  submitted: boolean;
  title: string;
}

export interface ObjectivePracticeProps {
  subject: SubjectMeta;
  session: PracticeSessionState;
  setSession: React.Dispatch<React.SetStateAction<PracticeSessionState>>;
  initialTopic?: string | null;
  onConsumeInitialTopic?: () => void;
  externalCustomSet?: { questions: NormalizedObjectiveQuestion[]; title: string } | null;
  onConsumeCustomSet?: () => void;
}

const DEFAULT_FILTERS: PracticeFilterCriteria = {
  topic: 'all',
  sub: 'all',
  type: 'all',
  difficulty: 'all',
  cognitive: 'all',
  tag: 'all',
  status: 'all',
  search: ''
};

export const ObjectivePractice: React.FC<ObjectivePracticeProps> = ({
  subject,
  session,
  setSession,
  initialTopic,
  onConsumeInitialTopic,
  externalCustomSet,
  onConsumeCustomSet
}) => {
  const { readingLayout, setReadingLayout, showToast, announceSR, bumpStateVersion, openConfirmModal } = useApp();
  const bank = getSubjectBank(subject.id);

  const [filters, setFilters] = useState<PracticeFilterCriteria>(DEFAULT_FILTERS);
  const [limit, setLimit] = useState('20');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const initialSt = useMemo(() => loadSubjectState(subject.id), [subject.id]);
  const [instantFeedback, setInstantFeedback] = useState(initialSt.settings.instantFeedback);
  const [shufflePractice, setShufflePractice] = useState(initialSt.settings.shufflePractice);

  // Apply topic pre-filter from Dashboard
  useEffect(() => {
    if (!initialTopic) return;
    setFilters({ ...DEFAULT_FILTERS, topic: initialTopic });
    setSession((s) => ({ ...s, active: false }));
    onConsumeInitialTopic?.();
  }, [initialTopic, onConsumeInitialTopic, setSession]);

  // Launch custom review practice set
  useEffect(() => {
    if (!externalCustomSet || !externalCustomSet.questions.length) return;
    const st = loadSubjectState(subject.id);
    const items = buildPracticeSessionItems(externalCustomSet.questions, st, {
      statusVal: 'all',
      limitVal: 'all',
      shouldShuffle: shufflePractice,
      isCustomSet: true
    });
    setSession({
      active: true,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title: externalCustomSet.title
    });
    onConsumeCustomSet?.();
  }, [externalCustomSet, instantFeedback, onConsumeCustomSet, setSession, shufflePractice, subject.id]);

  // Persist session draft when session changes
  useEffect(() => {
    if (!session.active) return;
    writeSubjectSessionRaw(subject.id, {
      practice: {
        active: session.active,
        items: session.items,
        index: session.index,
        answers: session.answers,
        flagged: Array.from(session.flagged),
        instant: session.instant,
        submitted: session.submitted,
        title: session.title
      }
    });
  }, [session, subject.id]);

  const currentSt = loadSubjectState(subject.id);
  const matched = useMemo(
    () => filterObjectiveQuestions(bank, currentSt, filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bank, filters, session.active]
  );

  const advancedActiveCount = useMemo(() => {
    let n = 0;
    if (filters.search.trim()) n++;
    if (filters.sub !== 'all') n++;
    if (filters.type !== 'all') n++;
    if (filters.difficulty !== 'all') n++;
    if (filters.cognitive !== 'all') n++;
    if (filters.tag !== 'all') n++;
    if (filters.status !== 'all') n++;
    return n;
  }, [filters]);

  const subOptions = useMemo(() => {
    if (!bank) return [];
    const list = filters.topic === 'all' ? bank.topics : bank.topics.filter((t) => t.id === filters.topic);
    const out: Array<{ value: string; label: string }> = [];
    list.forEach((t) => {
      Object.entries(t.subs || {}).forEach(([k, lbl]) => {
        const cnt = t.questions.filter((q) => q.sub === k).length;
        out.push({
          value: `${t.id}::${k}`,
          label: filters.topic === 'all' ? `[${t.code}] ${lbl} (${cnt})` : `${lbl} (${cnt} câu)`
        });
      });
    });
    return out;
  }, [bank, filters.topic]);

  const startSession = () => {
    if (!matched.length) {
      showToast('Không có câu hỏi nào phù hợp bộ lọc.', 'warning');
      return;
    }
    const st = loadSubjectState(subject.id);
    const items = buildPracticeSessionItems(matched, st, {
      statusVal: filters.status,
      limitVal: limit,
      shouldShuffle: shufflePractice
    });
    const topicObj = bank?.topicMap.get(filters.topic);
    const title = topicObj ? `${topicObj.code} — ${topicObj.shortTitle}` : 'Luyện tập tổng hợp';
    setSession({
      active: true,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title
    });
    showToast(`Bắt đầu phiên luyện ${items.length} câu!`);
  };

  const commitQuestionProgress = (item: ObjectiveSessionItem, ansVal: unknown) => {
    const st = loadSubjectState(subject.id);
    recordQuestionAttempt(st, item, ansVal);
    saveSubjectState(subject.id, st);
    bumpStateVersion();
  };

  const handleChooseMcq = (displayIdx: number, targetIndex?: number) => {
    const idx = typeof targetIndex === 'number' ? targetIndex : session.index;
    const item = session.items[idx];
    if (!item || isTrueFalseItem(item) || session.submitted) return;
    if (session.instant) {
      if (isPassageItem(item)) {
        if (isClusterComplete(session.items, item.q.clusterId || '', session.answers)) return;
      } else if (typeof session.answers[item.q.id] === 'number') {
        return;
      }
    }
    const nextAnswers = { ...session.answers, [item.q.id]: displayIdx };
    setSession((prev) => ({ ...prev, index: idx, answers: { ...prev.answers, [item.q.id]: displayIdx } }));
    if (session.instant) {
      if (isPassageItem(item)) {
        if (isClusterComplete(session.items, item.q.clusterId || '', nextAnswers)) {
          session.items
            .filter((it) => it.q.clusterId === item.q.clusterId)
            .forEach((sib) => commitQuestionProgress(sib, nextAnswers[sib.q.id]));
        }
      } else {
        commitQuestionProgress(item, displayIdx);
      }
    }
    announceSR(`Đã chọn đáp án ${LETTERS[displayIdx] || displayIdx + 1}`);
  };

  const handleChooseTF = (stKey: string, boolVal: boolean) => {
    const item = session.items[session.index];
    if (!item || session.submitted) return;
    const curMap = (session.answers[item.q.id] && typeof session.answers[item.q.id] === 'object')
      ? { ...(session.answers[item.q.id] as Record<string, boolean>) }
      : {};
    if (session.instant && isItemFullyAnswered(item, curMap)) return;
    curMap[stKey] = boolVal;
    setSession((prev) => ({ ...prev, answers: { ...prev.answers, [item.q.id]: curMap } }));
    if (session.instant && isItemFullyAnswered(item, curMap)) {
      commitQuestionProgress(item, curMap);
    }
  };

  const toggleStar = () => {
    const item = session.items[session.index];
    if (!item) return;
    const st = loadSubjectState(subject.id);
    const i = st.starred.indexOf(item.q.id);
    if (i >= 0) {
      st.starred.splice(i, 1);
      announceSR('Đã bỏ đánh dấu sao');
    } else {
      st.starred.push(item.q.id);
      announceSR('Đã đánh dấu sao');
    }
    saveSubjectState(subject.id, st);
    bumpStateVersion();
  };

  const toggleFlag = () => {
    const item = session.items[session.index];
    if (!item) return;
    setSession((prev) => {
      const next = new Set(prev.flagged);
      if (next.has(item.q.id)) next.delete(item.q.id);
      else next.add(item.q.id);
      return { ...prev, flagged: next };
    });
  };

  const submitBatch = () => {
    openConfirmModal({
      title: 'Nộp bài phiên luyện tập',
      message: `Chấm điểm và lưu kết quả cho ${session.items.length} câu hỏi trong phiên này?`,
      confirmLabel: 'Nộp bài & Chấm điểm',
      onConfirm: () => {
        session.items.forEach((it) => {
          if (isItemFullyAnswered(it, session.answers[it.q.id])) {
            commitQuestionProgress(it, session.answers[it.q.id]);
          }
        });
        setSession((prev) => ({ ...prev, submitted: true }));
      }
    });
  };

  // Keyboard shortcuts
  useEffect(() => {
    if (!session.active) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;
      if (document.querySelector('.modal-backdrop')) return;

      const key = e.key.toLowerCase();
      const currentItem = session.items[session.index];
      if (currentItem && !isTrueFalseItem(currentItem)) {
        const idx = key === '1' || key === 'a' ? 0
          : key === '2' || key === 'b' ? 1
            : key === '3' || key === 'c' ? 2
              : key === '4' || key === 'd' ? 3 : -1;
        if (idx !== -1) {
          e.preventDefault();
          handleChooseMcq(idx);
          return;
        }
      }
      if (e.key === 'ArrowLeft' && session.index > 0) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }));
      } else if (e.key === 'ArrowRight' && session.index < session.items.length - 1) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.min(p.items.length - 1, p.index + 1) }));
      } else if (key === 's') {
        e.preventDefault();
        toggleStar();
      } else if (key === 'f') {
        e.preventDefault();
        toggleFlag();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!session.active) {
    const qTypes = Array.isArray(subject.questionTypes) ? subject.questionTypes : ['mcq'];
    return (
      <div className="panel filter-panel" id="practiceFilterPanel">
        <div className="filter-header">
          <div>
            <h2>Luyện tập theo Chương &amp; Nhóm kiến thức</h2>
            <p className="muted" id="practiceMatchCount">
              Tìm thấy <strong>{matched.length}</strong> câu hỏi phù hợp với bộ lọc hiện tại.
            </p>
          </div>
          <div className="filter-toggles">
            <label className="toggle-chip" htmlFor="chkInstantFeedback">
              <input
                type="checkbox"
                id="chkInstantFeedback"
                checked={instantFeedback}
                onChange={(e) => {
                  setInstantFeedback(e.target.checked);
                  const st = loadSubjectState(subject.id);
                  st.settings.instantFeedback = e.target.checked;
                  saveSubjectState(subject.id, st);
                }}
              />
              <span>Xem đáp án ngay</span>
            </label>
            <label className="toggle-chip" htmlFor="chkShufflePractice">
              <input
                type="checkbox"
                id="chkShufflePractice"
                checked={shufflePractice}
                onChange={(e) => {
                  setShufflePractice(e.target.checked);
                  const st = loadSubjectState(subject.id);
                  st.settings.shufflePractice = e.target.checked;
                  saveSubjectState(subject.id, st);
                }}
              />
              <span>Xáo câu &amp; đáp án</span>
            </label>
          </div>
        </div>

        {/* TIER 1: Quick Filter Bar (always visible above the fold on 375x812) */}
        <div className="practice-quick-bar">
          <div className="field">
            <label htmlFor="filterTopic">Chương</label>
            <select
              id="filterTopic"
              value={filters.topic}
              onChange={(e) => setFilters((f) => ({ ...f, topic: e.target.value, sub: 'all' }))}
            >
              <option value="all">Tất cả {bank?.topics.length || 0} Chương ({bank?.allQuestions.length || 0} câu)</option>
              {bank?.topics.map((t) => (
                <option key={t.id} value={t.id}>{t.code} — {t.shortTitle} ({t.questions.length} câu)</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="filterLimit">Số câu / phiên</label>
            <select id="filterLimit" value={limit} onChange={(e) => setLimit(e.target.value)}>
              <option value="10">10 câu</option>
              <option value="20">20 câu</option>
              <option value="30">30 câu</option>
              <option value="50">50 câu</option>
              <option value="all">Tất cả khớp lọc</option>
            </select>
          </div>
          <div className="field field-action">
            <button
              type="button"
              className="btn btn-primary btn-block"
              id="btnStartPracticeSession"
              onClick={startSession}
            >
              Bắt đầu phiên luyện
            </button>
          </div>
        </div>

        {/* TIER 2: Collapsible Advanced Filters Accordion with Active Count Badge */}
        <div className="practice-advanced-wrap">
          <button
            type="button"
            className="practice-advanced-toggle"
            aria-expanded={advancedOpen}
            aria-controls="practiceAdvancedDrawer"
            onClick={() => setAdvancedOpen((v) => !v)}
          >
            <span>
              Bộ lọc nâng cao
              {advancedActiveCount > 0 ? <span className="filter-count-badge">{advancedActiveCount}</span> : null}
            </span>
            <span aria-hidden="true">{advancedOpen ? '▲' : '▼'}</span>
          </button>

          {advancedOpen ? (
            <div className="filter-grid practice-advanced-drawer" id="practiceAdvancedDrawer">
              <div className="field field-search">
                <label htmlFor="filterSearch">Tìm theo từ khóa</label>
                <input
                  type="search"
                  id="filterSearch"
                  className="text-input"
                  placeholder="Nhập từ khóa câu hỏi, đáp án..."
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="filterSub">Nhóm kiến thức</label>
                <select id="filterSub" value={filters.sub} onChange={(e) => setFilters((f) => ({ ...f, sub: e.target.value }))}>
                  <option value="all">Tất cả nhóm kiến thức</option>
                  {subOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              {qTypes.length > 1 ? (
                <div className="field">
                  <label htmlFor="filterType">Dạng câu hỏi</label>
                  <select id="filterType" value={filters.type} onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}>
                    <option value="all">Tất cả dạng câu hỏi</option>
                    {qTypes.map((tp) => {
                      const val = tp === 'passage_cluster' ? 'passage_mcq' : tp;
                      const lbl = tp === 'passage_cluster' ? 'Chùm ngữ liệu' : (tp === 'true_false_group' ? 'Đúng/Sai 4 ý' : 'Trắc nghiệm MCQ');
                      return <option key={val} value={val}>{lbl}</option>;
                    })}
                  </select>
                </div>
              ) : null}
              <div className="field">
                <label htmlFor="filterDifficulty">Độ khó</label>
                <select id="filterDifficulty" value={filters.difficulty} onChange={(e) => setFilters((f) => ({ ...f, difficulty: e.target.value }))}>
                  <option value="all">Tất cả độ khó</option>
                  <option value="1">Mức 1 — Cơ bản</option>
                  <option value="2">Mức 2 — Trung bình</option>
                  <option value="3">Mức 3 — Nâng cao</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterCognitive">Mức độ nhận thức</label>
                <select id="filterCognitive" value={filters.cognitive} onChange={(e) => setFilters((f) => ({ ...f, cognitive: e.target.value }))}>
                  <option value="all">Tất cả mức nhận thức</option>
                  <option value="nhan-biet">Nhận biết</option>
                  <option value="thong-hieu">Thông hiểu</option>
                  <option value="van-dung">Vận dụng</option>
                  <option value="van-dung-cao">Vận dụng cao</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterTag">Nhãn chuyên đề</label>
                <select id="filterTag" value={filters.tag} onChange={(e) => setFilters((f) => ({ ...f, tag: e.target.value }))}>
                  <option value="all">Tất cả nhãn chuyên đề</option>
                  {Object.entries(subject.tagLabels || {}).map(([k, lbl]) => (
                    <option key={k} value={k}>{lbl}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterStatus">Trạng thái học</label>
                <select id="filterStatus" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
                  <option value="all">Tất cả câu</option>
                  <option value="unanswered">Chưa làm</option>
                  <option value="wrong">Đã làm sai</option>
                  <option value="starred">Đã đánh dấu sao</option>
                </select>
              </div>
              {advancedActiveCount > 0 ? (
                <div className="field field-action">
                  <button
                    type="button"
                    className="btn btn-secondary btn-block"
                    onClick={() => setFilters((f) => ({ ...DEFAULT_FILTERS, topic: f.topic }))}
                  >
                    Xóa lọc nâng cao
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  const total = session.items.length;
  const currentItem = session.items[session.index];
  const answeredCount = session.items.filter((it) => isItemFullyAnswered(it, session.answers[it.q.id])).length;
  const pct = total ? Math.round((answeredCount / total) * 100) : 0;
  const isStarred = currentItem ? currentSt.starred.includes(currentItem.q.id) : false;
  const isFlagged = currentItem ? session.flagged.has(currentItem.q.id) : false;

  let batchSummary: { score: number; maxScore: number; right: number; cmds: number } | null = null;
  if (session.submitted) {
    let score = 0; let maxScore = 0; let right = 0; let cmds = 0;
    session.items.forEach((it) => {
      score += calcItemScore(it, session.answers[it.q.id], subject);
      maxScore += getItemMaxScore(it, subject);
      right += getItemCorrectCommandCount(it, session.answers[it.q.id]);
      cmds += getItemCommandCount(it);
    });
    batchSummary = { score, maxScore, right, cmds };
  }

  return (
    <div className="quiz-layout" id="practiceWorkspace">
      <div className="quiz-main">
        <div className="quiz-session-bar">
          <div className="session-info">
            <span className="pill pill-neutral">{session.title}</span>
            <span className="muted">Câu {session.index + 1} / {total} • Đã làm {answeredCount}/{total}</span>
          </div>
          <div className="session-actions">
            {!session.instant && !session.submitted ? (
              <button type="button" className="btn btn-outline btn-sm" onClick={submitBatch}>
                Nộp bài &amp; Chấm điểm
              </button>
            ) : null}
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSession((p) => ({ ...p, active: false }))}>
              Đổi bộ lọc
            </button>
          </div>
        </div>

        <div className="session-progress-wrap">
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answeredCount}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {batchSummary ? (
          <div className="result-banner">
            <strong>
              Kết quả phiên luyện: {batchSummary.right}/{batchSummary.cmds} {subject.examConfig.unitLabel} đúng ({fmtScore(batchSummary.score)} / {fmtScore(batchSummary.maxScore)}đ)
            </strong>
          </div>
        ) : null}

        <div className="question-stage" id="pracQuestionStage">
          <QuestionCard
            items={session.items}
            index={session.index}
            answers={session.answers}
            instantMode={session.instant}
            submitted={session.submitted}
            subject={subject}
            readingLayout={readingLayout}
            onChangeReadingLayout={setReadingLayout}
            onJump={(idx) => setSession((p) => ({ ...p, index: idx }))}
            onChooseMcq={handleChooseMcq}
            onChooseTF={handleChooseTF}
          />
        </div>

        <div className="quiz-nav-footer">
          <div className="footer-nav-pair">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={session.index === 0}
              onClick={() => setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }))}
            >
              ← Câu trước
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={session.index === total - 1}
              onClick={() => setSession((p) => ({ ...p, index: Math.min(total - 1, p.index + 1) }))}
            >
              Câu tiếp →
            </button>
          </div>
          <div className="footer-mid">
            <button type="button" className="btn btn-ghost btn-sm" aria-pressed={isStarred} onClick={toggleStar}>
              {isStarred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" aria-pressed={isFlagged} onClick={toggleFlag}>
              {isFlagged ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ'}
            </button>
          </div>
        </div>
      </div>

      <aside className="quiz-sidebar" aria-label="Bảng điều hướng câu hỏi luyện tập">
        <div className="panel sticky-sidebar">
          <div className="sidebar-head">
            <h3>Bảng câu hỏi</h3>
            <span className="muted">{answeredCount}/{total} đã làm</span>
          </div>
          <Palette
            items={session.items}
            currentIndex={session.index}
            answers={session.answers}
            flagged={session.flagged}
            instant={session.instant}
            submitted={session.submitted}
            onSelect={(i) => setSession((p) => ({ ...p, index: i }))}
          />
          <div className="palette-legend">
            <span><i className="dot dot-current" aria-hidden="true" />Đang xem</span>
            <span><i className="dot dot-correct" aria-hidden="true" />✓ Đúng</span>
            <span><i className="dot dot-partial" aria-hidden="true" />◐ Đúng một phần</span>
            <span><i className="dot dot-wrong" aria-hidden="true" />✕ Sai</span>
            <span><i className="dot dot-answered" aria-hidden="true" />• Đã chọn</span>
            <span><i className="dot dot-flag" aria-hidden="true" />⚑ Gắn cờ</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

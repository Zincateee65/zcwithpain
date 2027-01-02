/* ==========================================================================
   Zincate Objective QuestionCard (React — ZERO .innerHTML)
   - Clean 1-row header: Câu X/N · truncated Chương · Bài · max 1 level badge + ★ / ⚑
   - Clean .option-btn: ONLY 32x32 keycap + raw option.text + eliminate / status pill
   - 3-Tab "Chẩn đoán & Giải thích" panel + 💡 Ghi nhớ nhanh + "+ Nhắc lại sau 3 câu"
   - Full compatibility: MCQ, True/False 4-statement group, Context, Passage Split-Reading, KaTeX
   - Strict Exam Mode safety: hides all colors, diagnosis & requeue until submitted
   ========================================================================== */
import React, { useEffect, useMemo, useState } from 'react';
import { MathText } from '../../components/MathText';
import { AnnotatableText } from '../../components/AnnotatableText';
import { loadPreferredHighlightColor, type AnnotationTarget, type BrushTool, type HighlightColorKey, type TextAnnotation } from '../../utils/annotations';
import {
  getItemCorrectCommandCount,
  getSubLabel,
  getTagLabel,
  isClusterComplete,
  isClusterRevealed,
  isPassageItem,
  isTrueFalseItem,
  isTrueFalseRevealed
} from '../../services/data-service';
import { copyQuestionText, formatObjectiveQuestionForReport } from '../../utils/copy-question';
import type { ReadingLayout, SubjectMeta, TrueFalseTaskItem } from '../../types/schema';
import { LETTERS, getSessionItemKey, type ObjectiveSessionItem } from './objective-logic';

type DiagnosisTab = 'quick' | 'full' | 'breakdown';

const COGNITIVE_BADGE: Record<string, { label: string; cls: string }> = {
  'nhan-biet': { label: 'Nhận biết', cls: 'pill-diff-1' },
  'thong-hieu': { label: 'Thông hiểu', cls: 'pill-diff-2' },
  'van-dung': { label: 'Vận dụng', cls: 'pill-diff-3' },
  'van-dung-cao': { label: 'Vận dụng cao', cls: 'pill-diff-3' }
};

const DIFF_FALLBACK_BADGE: Record<number, { label: string; cls: string }> = {
  1: { label: 'Cơ bản', cls: 'pill-diff-1' },
  2: { label: 'Trung bình', cls: 'pill-diff-2' },
  3: { label: 'Vận dụng', cls: 'pill-diff-3' }
};

function getMisconceptionDisplay(key: string | null | undefined): string | null {
  if (!key) return null;
  const trimmed = String(key).trim();
  if (!trimmed || trimmed === 'TỐI_ƯU' || trimmed === 'optimal') return null;
  const fn = (window as unknown as {
    Zincate?: { Config?: { getMisconceptionLabel?: (k: string, fb?: string) => string } };
  }).Zincate?.Config?.getMisconceptionLabel;
  return fn ? fn(trimmed, trimmed) : trimmed;
}

function getLevelBadge(cognitiveLevel: string | undefined, difficulty: number | undefined): { label: string; cls: string } {
  if (cognitiveLevel && COGNITIVE_BADGE[cognitiveLevel]) {
    return COGNITIVE_BADGE[cognitiveLevel];
  }
  return DIFF_FALLBACK_BADGE[Number(difficulty) || 1] || DIFF_FALLBACK_BADGE[1];
}

function getShortKeywordPill(tagLabel: string, subLabel: string): string | null {
  const candidate = (tagLabel || subLabel || '').trim();
  if (!candidate) return null;
  return candidate.length > 36 ? `${candidate.slice(0, 34).trim()}…` : candidate;
}

interface TaskAnnContext {
  annotations: readonly TextAnnotation[];
  enabled: boolean;
  brushTool: BrushTool;
  onAddAnnotation?: (input: Omit<TextAnnotation, 'id'>) => void;
  onUpdateAnnotation?: (id: string, patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>) => void;
  onRemoveAnnotation?: (id: string) => void;
  onRemoveAnnotationsInRange?: (target: AnnotationTarget, start: number, end: number) => void;
}

function renderTaskItem(task: TrueFalseTaskItem, idx: number, annCtx: TaskAnnContext): React.ReactNode {
  const renderTaskBody = (txt: string) => (
    <AnnotatableText
      target={`task-${idx}`}
      inline
      annotations={annCtx.annotations}
      enabled={annCtx.enabled}
      brushTool={annCtx.brushTool}
      onAddAnnotation={annCtx.onAddAnnotation}
      onUpdateAnnotation={annCtx.onUpdateAnnotation}
      onRemoveAnnotation={annCtx.onRemoveAnnotation}
      onRemoveInRange={annCtx.onRemoveAnnotationsInRange}
      text={txt}
      className="tf-task-text"
    />
  );

  if (typeof task === 'string') {
    return (
      <li key={idx} className="tf-task-item tf-task-item--plain">
        <span className="tf-task-bullet" aria-hidden="true" data-no-annotate="true" />
        {renderTaskBody(task)}
      </li>
    );
  }
  const hasLabel = Boolean(task.label && String(task.label).trim());
  const isIndex = task.listStyle === 'index';
  return (
    <li
      key={idx}
      className={`tf-task-item ${hasLabel ? 'tf-task-item--badge' : (isIndex ? 'tf-task-item--index' : 'tf-task-item--plain')}`}
    >
      {hasLabel ? (
        <span className="tf-task-label" data-no-annotate="true">{task.label}</span>
      ) : isIndex ? (
        <span className="tf-task-index" data-no-annotate="true">{idx + 1}</span>
      ) : (
        <span className="tf-task-bullet" aria-hidden="true" data-no-annotate="true" />
      )}
      {renderTaskBody(task.text)}
    </li>
  );
}

export interface QuestionCardProps {
  items: ObjectiveSessionItem[];
  index: number;
  answers: Record<string, unknown>;
  instantMode: boolean;
  submitted: boolean;
  subject: SubjectMeta;
  readingLayout: ReadingLayout;
  isExamMode?: boolean;
  isStarred?: boolean;
  isFlagged?: boolean;
  eliminatedIndices?: number[];
  isRequeuedDone?: boolean;
  annotations?: TextAnnotation[];
  onAddAnnotation?: (input: Omit<TextAnnotation, 'id'>) => void;
  onUpdateAnnotation?: (id: string, patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>) => void;
  onRemoveAnnotation?: (id: string) => void;
  onRemoveAnnotationsInRange?: (target: AnnotationTarget, start: number, end: number) => void;
  onClearAnnotations?: (target?: AnnotationTarget) => void;
  onToggleStar?: () => void;
  onToggleFlag?: () => void;
  onShareQuestion?: () => void;
  onToggleEliminate?: (displayIdx: number) => void;
  onRequeueWrong?: () => void;
  onChangeReadingLayout: (layout: ReadingLayout) => void;
  onJump: (targetIndex: number) => void;
  onChooseMcq: (displayIdx: number, targetIndex?: number) => void;
  onChooseTF: (stKey: string, boolVal: boolean) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = React.memo(({
  items,
  index,
  answers,
  instantMode,
  submitted,
  subject,
  readingLayout,
  isExamMode = false,
  isStarred = false,
  isFlagged = false,
  eliminatedIndices = [],
  isRequeuedDone = false,
  annotations = [],
  onAddAnnotation,
  onUpdateAnnotation,
  onRemoveAnnotation,
  onRemoveAnnotationsInRange,
  onClearAnnotations,
  onToggleStar,
  onToggleFlag,
  onShareQuestion,
  onToggleEliminate,
  onRequeueWrong,
  onChangeReadingLayout,
  onJump,
  onChooseMcq,
  onChooseTF
}) => {
  const [activeClause, setActiveClause] = useState<number | null>(null);
  const [brushTool, setBrushTool] = useState<BrushTool>('none');
  const [preferredColor, setPreferredColor] = useState<HighlightColorKey>(() => loadPreferredHighlightColor());

  useEffect(() => {
    const onColorSync = (e: Event) => {
      const detail = (e as CustomEvent<HighlightColorKey>).detail;
      if (detail) setPreferredColor(detail);
    };
    window.addEventListener('zincate:hl-color-change', onColorSync);
    return () => window.removeEventListener('zincate:hl-color-change', onColorSync);
  }, []);

  useEffect(() => {
    if (brushTool === 'none') return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBrushTool('none');
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [brushTool]);
  const item = items[index];
  const itemKey = getSessionItemKey(item);
  const q = item?.q;

  const rawOptionFeedback = useMemo(() => {
    if (!q) return null;
    const arr = Array.isArray(q.optionRationales)
      ? q.optionRationales
      : (Array.isArray(q.optionFeedback) ? q.optionFeedback : null);
    if (!arr || !arr.some((s) => typeof s === 'string' && s.trim().length > 0)) return null;
    return arr;
  }, [q]);

  const rawMisconceptions = useMemo(() => {
    if (!q) return null;
    const arr = Array.isArray(q.misconceptionTags)
      ? q.misconceptionTags
      : (Array.isArray(q.misconceptions) ? q.misconceptions : null);
    return arr && arr.length ? arr : null;
  }, [q]);

  const hasOptionFeedback = Boolean(rawOptionFeedback);
  const [diagTab, setDiagTab] = useState<DiagnosisTab>(hasOptionFeedback ? 'quick' : 'full');

  // Reset clause highlight & default diagnosis tab whenever switching questions
  useEffect(() => {
    setActiveClause(null);
    setDiagTab(hasOptionFeedback ? 'quick' : 'full');
  }, [itemKey, hasOptionFeedback]);

  if (!item || !q) return null;

  const ans = answers[itemKey];
  const isTF = isTrueFalseItem(item);
  const isPassage = isPassageItem(item);
  const topicMeta = subject.topics.find((t) => t.id === q.topic);
  const subLabel = getSubLabel(q.topic || '', q.sub || '', subject);
  const tagLabel = getTagLabel(q.tag || '', subject);
  const levelBadge = getLevelBadge(q.cognitiveLevel, q.difficulty);

  // Strict Exam Mode guard: never reveal answers/colors/diagnosis before submission
  const revealed = isExamMode
    ? submitted
    : (submitted || (
      instantMode && (
        isTF
          ? isTrueFalseRevealed(item, ans, instantMode, submitted)
          : (isPassage
            ? isClusterRevealed(items, item, answers, instantMode, submitted)
            : typeof ans === 'number')
      )
    ));

  const isSplitEligible = isPassage || (isTF && Boolean(q.context));
  const useSplit = isSplitEligible && readingLayout === 'split';
  const topicSubText = [topicMeta?.code, subLabel].filter(Boolean).join(' · ');
  const eliminatedSet = new Set(eliminatedIndices);
  const canAnnotate = Boolean(onAddAnnotation);
  const hasAnyAnns = annotations.length > 0;

  const [copiedReport, setCopiedReport] = useState(false);

  const handleCopyReport = async () => {
    const txt = formatObjectiveQuestionForReport(subject, item, revealed);
    const ok = await copyQuestionText(txt);
    if (ok) {
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 1800);
    }
  };

  const renderMetaHeader = () => (
    <div className="q-meta-row" data-no-annotate="true">
      <div className="q-meta-left">
        <span className="q-number-pill">Câu {index + 1} / {items.length}</span>
        {topicSubText ? (
          <span className="pill pill-neutral q-topic-pill" title={topicSubText}>
            {topicSubText}
          </span>
        ) : null}
        <span className={`pill q-level-pill ${levelBadge.cls}`}>{levelBadge.label}</span>
        {item.isRequeued ? (
          <span className="pill q-requeue-pill" title="Câu hỏi được hẹn nhắc lại trong phiên">
            ↺ Ôn lại
          </span>
        ) : null}
      </div>
      <div className="q-meta-right">
        {isSplitEligible ? (
          <div className="layout-switcher" role="group" aria-label="Bố cục đọc đề">
            <button
              type="button"
              className={`layout-switch-btn${readingLayout === 'split' ? ' active' : ''}`}
              aria-pressed={readingLayout === 'split'}
              onClick={() => onChangeReadingLayout('split')}
            >
              Chia đôi
            </button>
            <button
              type="button"
              className={`layout-switch-btn${readingLayout === 'vertical' ? ' active' : ''}`}
              aria-pressed={readingLayout === 'vertical'}
              onClick={() => onChangeReadingLayout('vertical')}
            >
              Xếp dọc
            </button>
          </div>
        ) : null}
        {canAnnotate ? (
          <div className="q-brush-group" role="group" aria-label="Công cụ bút đánh dấu nhanh">
            <button
              type="button"
              className={`q-icon-btn q-brush-btn${brushTool === 'highlight' ? ' is-active' : ''}`}
              aria-pressed={brushTool === 'highlight'}
              aria-label="Bút Highlight nhanh"
              title={brushTool === 'highlight'
                ? 'Đang bật Bút Highlight — kéo quét để tô ngay (bấm lại hoặc Esc để tắt)'
                : 'Bút Highlight nhanh — kéo quét để tô ngay không bị menu trình duyệt che'}
              onClick={() => setBrushTool((cur) => (cur === 'highlight' ? 'none' : 'highlight'))}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 11l-6 6v3h9l3-3" />
                <path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
              </svg>
              <span className={`q-brush-dot color-${preferredColor}`} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`q-icon-btn q-brush-btn${brushTool === 'underline' ? ' is-active' : ''}`}
              aria-pressed={brushTool === 'underline'}
              aria-label="Bút Gạch chân nhanh"
              title={brushTool === 'underline'
                ? 'Đang bật Bút Gạch chân — kéo quét để gạch ngay (bấm lại hoặc Esc để tắt)'
                : 'Bút Gạch chân nhanh — kéo quét để gạch ngay không bị menu trình duyệt che'}
              onClick={() => setBrushTool((cur) => (cur === 'underline' ? 'none' : 'underline'))}
            >
              <span className={`ann-u-glyph color-${preferredColor}`} aria-hidden="true">U</span>
            </button>
            {hasAnyAnns && onClearAnnotations ? (
              <button
                type="button"
                className="q-icon-btn q-eraser-btn"
                aria-label="Xóa toàn bộ đánh dấu câu này"
                title="Xóa toàn bộ đánh dấu câu này"
                onClick={() => onClearAnnotations()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.4 2.8c.8-.8 2-.8 2.8 0L21 7.6c.8.8.8 2 0 2.8L11.4 20" />
                  <path d="M6.5 11.5L12.5 17.5" />
                </svg>
              </button>
            ) : null}
          </div>
        ) : null}
        {(!isExamMode || submitted) ? (
          <button
            type="button"
            className={`q-icon-btn q-copy-btn${copiedReport ? ' is-active' : ''}`}
            aria-label="Sao chép câu hỏi kèm mã câu để báo lỗi"
            title={copiedReport ? 'Đã sao chép câu hỏi & mã câu!' : `Sao chép câu hỏi & mã ${q.id} (báo lỗi đề)`}
            onClick={() => void handleCopyReport()}
          >
            {copiedReport ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        ) : null}
        {onShareQuestion && (!isExamMode || submitted) ? (
          <button
            type="button"
            className="q-icon-btn q-share-btn"
            aria-label="Chia sẻ câu hỏi này"
            title="Chia sẻ câu hỏi này"
            onClick={onShareQuestion}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
        ) : null}
        {onToggleStar ? (
          <button
            type="button"
            className={`q-icon-btn q-star-btn${isStarred ? ' is-active' : ''}`}
            aria-pressed={isStarred}
            aria-label={isStarred ? 'Bỏ đánh dấu sao' : 'Đánh dấu sao'}
            title={isStarred ? 'Bỏ đánh dấu sao (S)' : 'Đánh dấu sao (S)'}
            onClick={onToggleStar}
          >
            <span aria-hidden="true">{isStarred ? '★' : '☆'}</span>
          </button>
        ) : null}
        {onToggleFlag ? (
          <button
            type="button"
            className={`q-icon-btn q-flag-btn${isFlagged ? ' is-active' : ''}`}
            aria-pressed={isFlagged}
            aria-label={isFlagged ? 'Bỏ gắn cờ' : 'Gắn cờ xem lại'}
            title={isFlagged ? 'Bỏ gắn cờ (F)' : 'Gắn cờ xem lại (F)'}
            onClick={onToggleFlag}
          >
            <span aria-hidden="true">⚑</span>
          </button>
        ) : null}
      </div>
    </div>
  );

  const renderClusterTabs = () => {
    if (!isPassage || !q.clusterId) return null;
    const siblingIndices = items
      .map((it, idx) => (it.q.clusterId === q.clusterId ? idx : -1))
      .filter((idx) => idx !== -1);
    if (siblingIndices.length <= 1) return null;
    const clusterDone = isClusterComplete(items, q.clusterId, answers);
    return (
      <div className="cluster-nav-bar" role="tablist" aria-label="Các câu trong chùm ngữ liệu" data-no-annotate="true">
        <span className="cluster-nav-label">
          Chùm ngữ liệu ({siblingIndices.length} câu){clusterDone && instantMode && !isExamMode ? ' • Đã mở đáp án' : ''}
        </span>
        <div className="cluster-tab-list">
          {siblingIndices.map((idx, pos) => {
            const sibItem = items[idx];
            const sibAns = answers[getSessionItemKey(sibItem)];
            const isAct = idx === index;
            const answered = typeof sibAns === 'number';
            let statusCls = '';
            if (revealed) {
              statusCls = getItemCorrectCommandCount(sibItem, sibAns) > 0 ? ' is-correct' : ' is-wrong';
            } else if (answered) {
              statusCls = ' is-answered';
            }
            return (
              <button
                key={`${getSessionItemKey(sibItem)}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isAct}
                className={`cluster-tab-btn${isAct ? ' active' : ''}${statusCls}`}
                onClick={() => onJump(idx)}
              >
                Câu {idx + 1} <small>({pos + 1}/{siblingIndices.length})</small>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderPassagePane = () => {
    if (!isPassage) return null;
    const passageText = q.passage || q.context || '';
    const srcText = String(q.clusterSource || q.source || '');
    return (
      <div className="passage-panel">
        <div className="passage-head" data-no-annotate="true">
          <div>
            <span className="passage-eyebrow">Ngữ liệu đọc hiểu</span>
            {q.clusterTitle ? <h4 className="passage-title">{q.clusterTitle}</h4> : null}
          </div>
        </div>
        <div className="passage-body">
          <AnnotatableText
            target="context"
            annotations={annotations}
            enabled={canAnnotate}
            brushTool={brushTool}
            onAddAnnotation={onAddAnnotation}
            onUpdateAnnotation={onUpdateAnnotation}
            onRemoveAnnotation={onRemoveAnnotation}
            onRemoveInRange={onRemoveAnnotationsInRange}
            text={passageText}
            enableClauses
            activeClause={activeClause}
            onClauseHover={setActiveClause}
            onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
          />
        </div>
        {srcText ? (
          <div className="passage-source" data-no-annotate="true">
            Nguồn: {srcText}
          </div>
        ) : null}
      </div>
    );
  };

  const renderContextBox = () => {
    if (isPassage || !q.context) return null;
    return (
      <div className="question-context-box">
        <div className="context-box-head" data-no-annotate="true">
          <div className="context-eyebrow">Tình huống / Ngữ cảnh</div>
        </div>
        <AnnotatableText
          target="context"
          annotations={annotations}
          enabled={canAnnotate}
          brushTool={brushTool}
          onAddAnnotation={onAddAnnotation}
          onUpdateAnnotation={onUpdateAnnotation}
          onRemoveAnnotation={onRemoveAnnotation}
          onRemoveInRange={onRemoveAnnotationsInRange}
          text={q.context}
          className="context-body"
        />
        {Array.isArray(q.tasks) && q.tasks.length > 0 ? (
          <ul className="tf-tasks-list">
            {q.tasks.map((t, ti) => renderTaskItem(t, ti, {
              annotations,
              enabled: canAnnotate,
              brushTool,
              onAddAnnotation,
              onUpdateAnnotation,
              onRemoveAnnotation,
              onRemoveAnnotationsInRange
            }))}
          </ul>
        ) : null}
      </div>
    );
  };

  const renderDiagnosisPanel = (opts: string[], optOrder: number[], correctIdx: number, chosenIdx: number) => {
    const isCorrect = chosenIdx === correctIdx;
    const isWrong = chosenIdx !== -1 && chosenIdx !== correctIdx;
    const origChosen = chosenIdx >= 0 ? optOrder[chosenIdx] : -1;
    const origCorrect = correctIdx >= 0 ? optOrder[correctIdx] : -1;

    const chosenRationale = origChosen >= 0 && rawOptionFeedback && typeof rawOptionFeedback[origChosen] === 'string'
      ? rawOptionFeedback[origChosen]
      : '';
    const chosenMisc = origChosen >= 0 && rawMisconceptions
      ? getMisconceptionDisplay(rawMisconceptions[origChosen])
      : null;

    const correctRationale = origCorrect >= 0 && rawOptionFeedback && typeof rawOptionFeedback[origCorrect] === 'string'
      ? rawOptionFeedback[origCorrect]
      : (q.explanation || '');

    const keywordPill = getShortKeywordPill(tagLabel, subLabel);
    const sourceText = String(q.source || q.reference || q.clusterSource || '').trim();
    const canRequeue = !isExamMode && isWrong && Boolean(onRequeueWrong);
    const showFooter = Boolean(q.takeaway) || canRequeue;

    return (
      <section className="diagnosis-panel" aria-label="Chẩn đoán và Giải thích">
        <div className="diag-tabs" role="tablist" aria-label="Chế độ xem giải thích">
          <button
            type="button"
            role="tab"
            aria-selected={diagTab === 'quick'}
            className={`diag-tab-btn${diagTab === 'quick' ? ' is-active' : ''}`}
            onClick={() => setDiagTab('quick')}
          >
            Chẩn đoán nhanh
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={diagTab === 'full'}
            className={`diag-tab-btn${diagTab === 'full' ? ' is-active' : ''}`}
            onClick={() => setDiagTab('full')}
          >
            Giải thích đầy đủ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={diagTab === 'breakdown'}
            className={`diag-tab-btn${diagTab === 'breakdown' ? ' is-active' : ''}`}
            onClick={() => setDiagTab('breakdown')}
          >
            Phân tích 4 đáp án
          </button>
        </div>

        <div className="diag-body" role="tabpanel">
          {diagTab === 'quick' ? (
            isWrong ? (
              <div className="diag-compare-grid">
                <div className="diag-card is-wrong">
                  <div className="diag-card-head">
                    <span className="diag-card-title">
                      ✕ Bẫy bạn vừa gặp (Câu {LETTERS[chosenIdx] || chosenIdx + 1})
                    </span>
                    {chosenMisc ? (
                      <span className="diag-pill is-wrong">{chosenMisc}</span>
                    ) : null}
                  </div>
                  <div className="diag-card-text">
                    {chosenRationale ? (
                      <MathText text={chosenRationale} />
                    ) : (
                      <span>Phương án bạn chọn chưa đáp ứng đúng yêu cầu trọng tâm của câu hỏi. Xem thêm mục Giải thích đầy đủ.</span>
                    )}
                  </div>
                </div>

                <div className="diag-card is-correct">
                  <div className="diag-card-head">
                    <span className="diag-card-title">
                      ✓ Cốt lõi đáp án đúng (Câu {LETTERS[correctIdx] || correctIdx + 1})
                    </span>
                    {keywordPill ? (
                      <span className="diag-pill is-correct">{keywordPill}</span>
                    ) : null}
                  </div>
                  <div className="diag-card-text">
                    {correctRationale ? (
                      <MathText text={correctRationale} />
                    ) : (
                      <span>Đáp án chính xác là phương án {LETTERS[correctIdx]}.</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="diag-card is-correct is-single">
                <div className="diag-card-head">
                  <span className="diag-card-title">
                    {isCorrect
                      ? `✓ Chính xác! (Đáp án ${LETTERS[correctIdx] || correctIdx + 1})`
                      : `✓ Cốt lõi đáp án đúng (Câu ${LETTERS[correctIdx] || correctIdx + 1})`}
                  </span>
                  {keywordPill ? (
                    <span className="diag-pill is-correct">{keywordPill}</span>
                  ) : null}
                </div>
                <div className="diag-card-text">
                  {correctRationale ? (
                    <MathText text={correctRationale} />
                  ) : (
                    <span>Bạn đã nắm chắc kiến thức cốt lõi của câu hỏi này.</span>
                  )}
                </div>
              </div>
            )
          ) : null}

          {diagTab === 'full' ? (
            <div className="diag-full-wrap">
              {q.explanation ? (
                <MathText text={q.explanation} className="diag-full-body" />
              ) : (
                <p className="muted">Chưa có giải thích giáo trình chi tiết cho câu hỏi này.</p>
              )}
              {(sourceText || q.id) ? (
                <div className="diag-source-bar">
                  <span className="diag-source-left">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                    <strong className="diag-source-label">Nguồn:</strong>
                    <span>{sourceText || `${subject.code} — ${subject.title}`}</span>
                  </span>
                  <span className="diag-source-right">
                    {q.id ? <code className="diag-qid-code">{q.id}</code> : null}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm diag-copy-report-btn"
                      onClick={() => void handleCopyReport()}
                    >
                      {copiedReport ? '✓ Đã sao chép' : 'Sao chép báo lỗi đề'}
                    </button>
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}

          {diagTab === 'breakdown' ? (
            <ul className="diag-breakdown-list">
              {opts.map((optText, di) => {
                const origIdx = optOrder[di];
                const isOptCorrect = di === correctIdx;
                const isOptUserWrong = di === chosenIdx && !isOptCorrect;
                const fbText = rawOptionFeedback && typeof rawOptionFeedback[origIdx] === 'string'
                  ? rawOptionFeedback[origIdx]
                  : '';
                const miscLabel = rawMisconceptions ? getMisconceptionDisplay(rawMisconceptions[origIdx]) : null;
                const rowCls = [
                  'diag-breakdown-row',
                  isOptCorrect ? 'is-correct' : '',
                  isOptUserWrong ? 'is-user-wrong' : ''
                ].filter(Boolean).join(' ');

                return (
                  <li key={`${itemKey}-bd-${di}`} className={rowCls}>
                    <div className="diag-bd-head">
                      <span className="diag-bd-key">{LETTERS[di] || di + 1}</span>
                      {isOptCorrect ? (
                        <span className="diag-pill is-correct">✓ Đúng</span>
                      ) : (
                        <span className={`diag-pill ${isOptUserWrong ? 'is-wrong' : 'is-neutral'}`}>
                          {miscLabel || 'Phương án nhiễu'}
                        </span>
                      )}
                      {isOptUserWrong ? (
                        <span className="diag-pill is-wrong-outline">Bạn đã chọn</span>
                      ) : null}
                    </div>
                    <div className="diag-bd-text">
                      {fbText ? (
                        <MathText text={fbText} inline />
                      ) : (
                        <MathText text={optText} inline />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {showFooter ? (
          <div className="diag-footer">
            {q.takeaway ? (
              <div className="diag-takeaway">
                <span className="diag-takeaway-label">💡 Ghi nhớ nhanh:</span>{' '}
                <MathText text={q.takeaway} inline />
              </div>
            ) : <div />}
            {canRequeue ? (
              <button
                type="button"
                className={`diag-requeue-btn${isRequeuedDone ? ' is-done' : ''}`}
                disabled={isRequeuedDone}
                onClick={onRequeueWrong}
              >
                {isRequeuedDone ? '✓ Đã hẹn nhắc lại' : '+ Nhắc lại sau 3 câu'}
              </button>
            ) : null}
          </div>
        ) : null}
      </section>
    );
  };

  const renderMcqBody = () => {
    const opts = item.displayOptions || q.options || [];
    const correctIdx = typeof item.correctIdx === 'number'
      ? item.correctIdx
      : (typeof q.answer === 'number' ? q.answer : -1);
    const chosenIdx = typeof ans === 'number' ? ans : -1;
    const locked = revealed;
    const optOrder = Array.isArray(item.optOrder) ? item.optOrder : opts.map((_, i) => i);

    return (
      <div className="mcq-block">
        <div className="q-prompt-wrap">
          <AnnotatableText
            target="prompt"
            annotations={annotations}
            enabled={canAnnotate}
            brushTool={brushTool}
            onAddAnnotation={onAddAnnotation}
            onUpdateAnnotation={onUpdateAnnotation}
            onRemoveAnnotation={onRemoveAnnotation}
            onRemoveInRange={onRemoveAnnotationsInRange}
            text={q.question || q.prompt || ''}
            className="question-stem q-prompt"
            highlightClauseRefs={isPassage}
            activeClause={activeClause}
            onClauseHover={setActiveClause}
            onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
          />
        </div>
        <div className="options-list" role="radiogroup" aria-label="Các phương án trả lời">
          {opts.map((optText, di) => {
            const isSelected = chosenIdx === di;
            const isCorrect = di === correctIdx;
            const isEliminated = !revealed && eliminatedSet.has(di);
            const cls = ['option-btn'];

            if (revealed) {
              if (isCorrect) cls.push('correct', 'is-correct');
              else if (isSelected) cls.push('wrong', 'is-wrong');
              else cls.push('is-muted');
            } else {
              if (isSelected) cls.push('selected', 'is-selected');
              if (isEliminated) cls.push('is-eliminated');
            }
            if (locked) cls.push('is-locked');

            let statusPill: React.ReactNode = null;
            if (revealed) {
              if (isCorrect) {
                statusPill = (
                  <span className="opt-status-pill is-correct" data-no-annotate="true">
                    {isSelected ? '✓ Bạn chọn đúng' : '✓ Đáp án đúng'}
                  </span>
                );
              } else if (isSelected) {
                statusPill = (
                  <span className="opt-status-pill is-wrong" data-no-annotate="true">
                    ✕ Bạn đã chọn
                  </span>
                );
              }
            }

            return (
              <div key={`${itemKey}-opt-${di}`} className={`option-item${!revealed && onToggleEliminate ? ' has-elim' : ''}`}>
                <div
                  role="radio"
                  tabIndex={locked ? -1 : 0}
                  aria-checked={isSelected}
                  aria-disabled={locked || undefined}
                  className={cls.join(' ')}
                  onClick={() => {
                    if (locked) return;
                    if (brushTool !== 'none') return;
                    const sel = window.getSelection();
                    if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
                    onChooseMcq(di, index);
                  }}
                  onKeyDown={(e) => {
                    if (locked || brushTool !== 'none') return;
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onChooseMcq(di, index);
                    }
                  }}
                  onContextMenu={(e) => {
                    if (!revealed && onToggleEliminate) {
                      e.preventDefault();
                      onToggleEliminate(di);
                    }
                  }}
                >
                  <span className="option-letter opt-key" data-no-annotate="true">{LETTERS[di] || di + 1}</span>
                  <AnnotatableText
                    target={`option-${optOrder[di] ?? di}`}
                    inline
                    annotations={annotations}
                    enabled={canAnnotate}
                    brushTool={brushTool}
                    onAddAnnotation={onAddAnnotation}
                    onUpdateAnnotation={onUpdateAnnotation}
                    onRemoveAnnotation={onRemoveAnnotation}
                    onRemoveInRange={onRemoveAnnotationsInRange}
                    text={optText}
                    className="option-text opt-body"
                    highlightClauseRefs={isPassage}
                    activeClause={activeClause}
                    onClauseHover={setActiveClause}
                    onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
                  />
                  {statusPill}
                </div>
                {!revealed && onToggleEliminate ? (
                  <button
                    type="button"
                    data-no-annotate="true"
                    className={`opt-elim-btn${isEliminated ? ' is-active' : ''}`}
                    aria-pressed={isEliminated}
                    aria-label={`${isEliminated ? 'Bỏ gạch loại trừ' : 'Gạch loại trừ'} phương án ${LETTERS[di] || di + 1}`}
                    title={`Gạch loại trừ phương án ${LETTERS[di] || di + 1} (Shift+${di + 1} hoặc chuột phải)`}
                    onClick={() => onToggleEliminate(di)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <line x1="5.6" y1="18.4" x2="18.4" y2="5.6" />
                    </svg>
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        {revealed ? renderDiagnosisPanel(opts, optOrder, correctIdx, chosenIdx) : null}
      </div>
    );
  };

  const renderTrueFalseBody = () => {
    const statements = q.statements || [];
    const ansMap = (ans && typeof ans === 'object' ? ans : {}) as Record<string, boolean>;
    const locked = revealed;
    const correctCount = revealed ? getItemCorrectCommandCount(item, ans) : 0;
    const isAllCorrect = revealed && correctCount === statements.length;
    const canRequeue = revealed && !isExamMode && !isAllCorrect && Boolean(onRequeueWrong);

    return (
      <div className="tf-block">
        <div className="q-prompt-wrap">
          <AnnotatableText
            target="prompt"
            annotations={annotations}
            enabled={canAnnotate}
            brushTool={brushTool}
            onAddAnnotation={onAddAnnotation}
            onUpdateAnnotation={onUpdateAnnotation}
            onRemoveAnnotation={onRemoveAnnotation}
            onRemoveInRange={onRemoveAnnotationsInRange}
            text={q.prompt || q.question || 'Xét tính Đúng / Sai của từng nhận định sau:'}
            className="question-stem q-prompt"
          />
        </div>
        <div className="tf-statements-list">
          {statements.map((st, stIdx) => {
            const val = ansMap[st.key];
            const hasVal = typeof val === 'boolean';
            const isOk = revealed && val === st.answer;
            const rowCls = ['tf-row'];
            if (revealed) rowCls.push(isOk ? 'tf-correct' : 'tf-wrong');
            else if (hasVal) rowCls.push('tf-selected');

            const trueCls = ['tf-choice-btn'];
            const falseCls = ['tf-choice-btn'];
            if (revealed) {
              if (st.answer === true) trueCls.push('is-right');
              else if (val === true) trueCls.push('is-wrong');
              if (st.answer === false) falseCls.push('is-right');
              else if (val === false) falseCls.push('is-wrong');
            } else {
              if (val === true) trueCls.push('is-chosen');
              if (val === false) falseCls.push('is-chosen');
            }

            const stMisc = revealed ? getMisconceptionDisplay(st.misconception || st.misconceptionTag) : null;

            return (
              <div key={st.key} className={rowCls.join(' ')}>
                <div className="tf-row-main">
                  <div className="tf-row-left">
                    <span className="tf-letter" data-no-annotate="true">{st.key}</span>
                    <div className="tf-text">
                      <AnnotatableText
                        target={`tf-${stIdx}`}
                        inline
                        annotations={annotations}
                        enabled={canAnnotate}
                        brushTool={brushTool}
                        onAddAnnotation={onAddAnnotation}
                        onUpdateAnnotation={onUpdateAnnotation}
                        onRemoveAnnotation={onRemoveAnnotation}
                        onRemoveInRange={onRemoveAnnotationsInRange}
                        text={st.text}
                      />
                    </div>
                  </div>
                  <div className="tf-toggle-group" role="group" aria-label={`Nhận định ${st.key}`} data-no-annotate="true">
                    <button
                      type="button"
                      className={trueCls.join(' ')}
                      aria-pressed={val === true}
                      disabled={locked}
                      onClick={() => onChooseTF(st.key, true)}
                    >
                      Đúng
                    </button>
                    <button
                      type="button"
                      className={falseCls.join(' ')}
                      aria-pressed={val === false}
                      disabled={locked}
                      onClick={() => onChooseTF(st.key, false)}
                    >
                      Sai
                    </button>
                  </div>
                </div>
                {revealed ? (
                  <div className="tf-row-feedback">
                    <div className="tf-fb-status-row">
                      <span className={`tf-fb-badge ${isOk ? 'good' : (hasVal ? 'bad' : 'neutral')}`}>
                        {isOk ? '✓ Chính xác' : (hasVal ? '✕ Chưa đúng' : '• Chưa chọn')} · Đáp án: {st.answer ? 'Đúng' : 'Sai'}
                      </span>
                      {stMisc ? <span className="diag-pill is-wrong">{stMisc}</span> : null}
                    </div>
                    {st.explanation ? <MathText text={st.explanation} className="tf-fb-explanation" /> : null}
                    {st.answer === false && st.correction ? (
                      <div className="tf-fb-correction">
                        <strong>Sửa lại cho đúng: </strong>
                        <MathText text={st.correction} inline />
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {revealed ? (
          <section className="diagnosis-panel" aria-label="Tổng kết câu Đúng/Sai">
            <div className="diag-body">
              <div className={`diag-card ${isAllCorrect ? 'is-correct' : 'is-wrong'} is-single`}>
                <div className="diag-card-head">
                  <span className="diag-card-title">
                    {isAllCorrect
                      ? `✓ Chính xác hoàn toàn (${correctCount}/${statements.length} mệnh đề)`
                      : `Kết quả câu Đúng/Sai: đúng ${correctCount}/${statements.length} mệnh đề`}
                  </span>
                </div>
              </div>
              {(q.source || q.id) ? (
                <div className="diag-source-bar">
                  <span className="diag-source-left">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                    <strong className="diag-source-label">Nguồn:</strong>
                    <span>{q.source || `${subject.code} — ${subject.title}`}</span>
                  </span>
                  <span className="diag-source-right">
                    {q.id ? <code className="diag-qid-code">{q.id}</code> : null}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm diag-copy-report-btn"
                      onClick={() => void handleCopyReport()}
                    >
                      {copiedReport ? '✓ Đã sao chép' : 'Sao chép báo lỗi đề'}
                    </button>
                  </span>
                </div>
              ) : null}
            </div>
            {(q.takeaway || canRequeue) ? (
              <div className="diag-footer">
                {q.takeaway ? (
                  <div className="diag-takeaway">
                    <span className="diag-takeaway-label">💡 Ghi nhớ nhanh:</span>{' '}
                    <MathText text={q.takeaway} inline />
                  </div>
                ) : <div />}
                {canRequeue ? (
                  <button
                    type="button"
                    className={`diag-requeue-btn${isRequeuedDone ? ' is-done' : ''}`}
                    disabled={isRequeuedDone}
                    onClick={onRequeueWrong}
                  >
                    {isRequeuedDone ? '✓ Đã hẹn nhắc lại' : '+ Nhắc lại sau 3 câu'}
                  </button>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    );
  };

  return (
    <article className={`question-card ${useSplit ? 'is-split-layout' : 'is-stacked-layout'}${brushTool !== 'none' ? ` is-brush-active is-brush-${brushTool}` : ''}`}>
      {renderMetaHeader()}
      {renderClusterTabs()}
      {useSplit ? (
        <div className="split-reading-grid">
          <div className="split-reading-left">
            {isPassage ? renderPassagePane() : renderContextBox()}
          </div>
          <div className="split-reading-right">
            {isTF ? renderTrueFalseBody() : renderMcqBody()}
          </div>
        </div>
      ) : (
        <div className="stacked-reading-flow">
          {isPassage ? renderPassagePane() : renderContextBox()}
          {isTF ? renderTrueFalseBody() : renderMcqBody()}
        </div>
      )}
    </article>
  );
});
QuestionCard.displayName = 'QuestionCard';

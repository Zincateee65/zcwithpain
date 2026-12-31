/* ==========================================================================
   Zincate Objective QuestionCard (React — ZERO .innerHTML)
   Supports Standalone MCQ, True/False 4-Statement Group, and Passage Cluster
   Split-Reading with interactive numbered clause highlighting.
   ========================================================================== */
import React, { useEffect, useState } from 'react';
import { MathText } from '../../components/MathText';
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
import type { ReadingLayout, SubjectMeta } from '../../types/schema';
import { LETTERS, type ObjectiveSessionItem } from './objective-logic';

const DIFF_LABELS: Record<number, { label: string; cls: string }> = {
  1: { label: 'Mức 1 · Cơ bản', cls: 'pill-diff-1' },
  2: { label: 'Mức 2 · Trung bình', cls: 'pill-diff-2' },
  3: { label: 'Mức 3 · Vận dụng', cls: 'pill-diff-3' }
};

function getMisconceptionDisplay(key: string): string {
  const fn = (window as unknown as {
    Zincate?: { Config?: { getMisconceptionLabel?: (k: string, fb?: string) => string } };
  }).Zincate?.Config?.getMisconceptionLabel;
  return fn ? fn(key, key) : key;
}

export interface QuestionCardProps {
  items: ObjectiveSessionItem[];
  index: number;
  answers: Record<string, unknown>;
  instantMode: boolean;
  submitted: boolean;
  subject: SubjectMeta;
  readingLayout: ReadingLayout;
  onChangeReadingLayout: (layout: ReadingLayout) => void;
  onJump: (targetIndex: number) => void;
  onChooseMcq: (displayIdx: number, targetIndex?: number) => void;
  onChooseTF: (stKey: string, boolVal: boolean) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  items,
  index,
  answers,
  instantMode,
  submitted,
  subject,
  readingLayout,
  onChangeReadingLayout,
  onJump,
  onChooseMcq,
  onChooseTF
}) => {
  const [activeClause, setActiveClause] = useState<number | null>(null);
  const item = items[index];

  useEffect(() => {
    setActiveClause(null);
  }, [item?.q.id]);

  if (!item) return null;
  const q = item.q;
  const ans = answers[q.id];
  const isTF = isTrueFalseItem(item);
  const isPassage = isPassageItem(item);
  const diffMeta = DIFF_LABELS[Number(q.difficulty) || 1] || DIFF_LABELS[1];
  const topicMeta = subject.topics.find((t) => t.id === q.topic);
  const subLabel = getSubLabel(q.topic || '', q.sub || '', subject);
  const tagLabel = getTagLabel(q.tag || '', subject);

  const revealed = submitted || (
    instantMode && (
      isTF
        ? isTrueFalseRevealed(item, ans, instantMode, submitted)
        : (isPassage
          ? isClusterRevealed(items, item, answers, instantMode, submitted)
          : typeof ans === 'number')
    )
  );

  const isSplitEligible = isPassage || (isTF && Boolean(q.context));
  const useSplit = isSplitEligible && readingLayout === 'split';

  const renderMetaHeader = () => (
    <div className="q-meta-row">
      <div className="q-meta-left">
        <span className="q-number-pill">Câu {index + 1} / {items.length}</span>
        {topicMeta ? <span className="pill pill-neutral">{topicMeta.code}</span> : null}
        {subLabel ? <span className="pill pill-neutral">{subLabel}</span> : null}
        {tagLabel && tagLabel !== subLabel ? <span className="pill pill-tag">{tagLabel}</span> : null}
        <span className={`pill ${diffMeta.cls}`}>{diffMeta.label}</span>
      </div>
      {isSplitEligible ? (
        <div className="layout-switch-group" role="group" aria-label="Bố cục đọc đề">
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
      <div className="cluster-nav-bar" role="tablist" aria-label="Các câu trong chùm ngữ liệu">
        <span className="cluster-nav-label">
          Chùm ngữ liệu ({siblingIndices.length} câu){clusterDone && instantMode ? ' • Đã mở đáp án' : ''}
        </span>
        <div className="cluster-tab-list">
          {siblingIndices.map((idx, pos) => {
            const sibItem = items[idx];
            const sibAns = answers[sibItem.q.id];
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
                key={sibItem.q.id}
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
    return (
      <div className="passage-panel">
        <div className="passage-panel-head">
          <span className="passage-panel-eyebrow">Ngữ liệu đọc hiểu</span>
          {q.clusterTitle ? <h4 className="passage-panel-title">{q.clusterTitle}</h4> : null}
        </div>
        <div className="passage-panel-body">
          <MathText
            text={passageText}
            enableClauses
            activeClause={activeClause}
            onClauseHover={setActiveClause}
            onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
          />
        </div>
        {q.passageSource || q.source ? (
          <div className="passage-panel-source">
            Nguồn: {String(q.passageSource || q.source)}
          </div>
        ) : null}
      </div>
    );
  };

  const renderContextBox = () => {
    if (isPassage || !q.context) return null;
    return (
      <div className="question-context-box">
        <div className="context-eyebrow">Tình huống / Ngữ cảnh</div>
        <MathText text={q.context} className="context-body" />
      </div>
    );
  };

  const renderMcqBody = () => {
    const opts = item.displayOptions || q.options || [];
    const correctIdx = typeof item.correctIdx === 'number' ? item.correctIdx : (typeof q.answer === 'number' ? q.answer : -1);
    const chosenIdx = typeof ans === 'number' ? ans : -1;
    const locked = revealed;
    const rawOpts = Array.isArray(q.optionRationales) ? q.optionRationales : (Array.isArray(q.optionFeedback) ? q.optionFeedback : null);
    const rawMisc = Array.isArray(q.misconceptionTags) ? q.misconceptionTags : (Array.isArray(q.misconceptions) ? q.misconceptions : null);
    const optOrder = Array.isArray(item.optOrder) ? item.optOrder : opts.map((_, i) => i);

    return (
      <div className="mcq-block">
        <MathText
          text={q.question || q.prompt || ''}
          className="question-stem"
          highlightClauseRefs={isPassage}
          activeClause={activeClause}
          onClauseHover={setActiveClause}
          onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
        />
        <div className="options-list" role="radiogroup" aria-label="Các phương án trả lời">
          {opts.map((optText, di) => {
            const isSelected = chosenIdx === di;
            const isCorrect = di === correctIdx;
            const cls = ['option-btn'];
            if (revealed) {
              if (isCorrect) cls.push('is-correct');
              else if (isSelected) cls.push('is-wrong');
              else cls.push('is-muted');
            } else if (isSelected) {
              cls.push('is-selected');
            }
            const origIdx = optOrder[di];
            const rationale = revealed && rawOpts && typeof rawOpts[origIdx] === 'string' ? rawOpts[origIdx] : null;
            const miscTag = revealed && rawMisc && typeof rawMisc[origIdx] === 'string' && rawMisc[origIdx] && rawMisc[origIdx] !== 'TỐI_ƯU'
              ? getMisconceptionDisplay(rawMisc[origIdx] as string)
              : null;

            return (
              <button
                key={`${q.id}-opt-${di}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={cls.join(' ')}
                disabled={locked}
                onClick={() => onChooseMcq(di, index)}
              >
                <span className="opt-key">{LETTERS[di] || di + 1}</span>
                <span className="opt-body">
                  <MathText
                    text={optText}
                    inline
                    highlightClauseRefs={isPassage}
                    activeClause={activeClause}
                    onClauseHover={setActiveClause}
                    onClauseClick={(n) => setActiveClause((cur) => (cur === n ? null : n))}
                  />
                  {revealed && (rationale || miscTag) ? (
                    <span className="opt-rationale">
                      {miscTag ? <span className="misc-tag-pill">{miscTag}</span> : null}
                      {rationale ? <MathText text={rationale} inline /> : null}
                    </span>
                  ) : null}
                </span>
                {revealed && isCorrect ? <span className="opt-status-icon" aria-label="Đáp án đúng">✓</span> : null}
                {revealed && isSelected && !isCorrect ? <span className="opt-status-icon" aria-label="Đáp án sai">✕</span> : null}
              </button>
            );
          })}
        </div>

        {revealed ? (
          <div className={`feedback-box ${chosenIdx === correctIdx ? 'is-correct' : 'is-wrong'}`}>
            <div className="feedback-head">
              <strong>
                {chosenIdx === correctIdx
                  ? `✓ Chính xác! Đáp án đúng là ${LETTERS[correctIdx]}`
                  : chosenIdx === -1
                    ? `• Chưa chọn đáp án. Đáp án đúng là ${LETTERS[correctIdx]}`
                    : `✕ Chưa đúng. Đáp án đúng là ${LETTERS[correctIdx]}`}
              </strong>
            </div>
            {q.explanation ? <MathText text={q.explanation} className="feedback-body" /> : null}
            {q.takeaway ? (
              <div className="takeaway-box">
                <strong>Ghi nhớ nhanh: </strong>
                <MathText text={q.takeaway} inline />
              </div>
            ) : null}
            {q.source || q.reference ? (
              <div className="feedback-source">
                Nguồn: {String(q.source || q.reference)}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  };

  const renderTrueFalseBody = () => {
    const statements = q.statements || [];
    const ansMap = (ans && typeof ans === 'object' ? ans : {}) as Record<string, boolean>;
    const locked = revealed;
    const correctCount = revealed ? getItemCorrectCommandCount(item, ans) : 0;

    return (
      <div className="tf-block">
        <MathText text={q.prompt || q.question || 'Xét tính Đúng / Sai của từng nhận định sau:'} className="question-stem" />
        <div className="tf-statements-list">
          {statements.map((st) => {
            const val = ansMap[st.key];
            const hasVal = typeof val === 'boolean';
            const isOk = revealed && val === st.answer;
            const rowCls = ['tf-statement-row'];
            if (revealed) rowCls.push(isOk ? 'is-correct' : 'is-wrong');
            return (
              <div key={st.key} className={rowCls.join(' ')}>
                <div className="tf-statement-main">
                  <span className="tf-key-badge">{st.key})</span>
                  <MathText text={st.text} className="tf-statement-text" inline />
                </div>
                <div className="tf-choice-group" role="group" aria-label={`Nhận định ${st.key}`}>
                  <button
                    type="button"
                    className={`tf-choice-btn${val === true ? ' is-selected' : ''}${revealed && st.answer === true ? ' is-truth' : ''}`}
                    aria-pressed={val === true}
                    disabled={locked}
                    onClick={() => onChooseTF(st.key, true)}
                  >
                    <span>Đúng</span>
                  </button>
                  <button
                    type="button"
                    className={`tf-choice-btn${val === false ? ' is-selected' : ''}${revealed && st.answer === false ? ' is-truth' : ''}`}
                    aria-pressed={val === false}
                    disabled={locked}
                    onClick={() => onChooseTF(st.key, false)}
                  >
                    <span>Sai</span>
                  </button>
                </div>
                {revealed ? (
                  <div className="tf-statement-feedback">
                    <span className={`tf-verdict ${isOk ? 'is-correct' : 'is-wrong'}`}>
                      {isOk ? '✓ Chính xác' : (hasVal ? '✕ Chưa đúng' : '• Chưa chọn')} · Đáp án: <strong>{st.answer ? 'Đúng' : 'Sai'}</strong>
                    </span>
                    {st.explanation ? <MathText text={st.explanation} className="tf-exp" /> : null}
                    {st.answer === false && st.correction ? (
                      <div className="tf-correction">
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
          <div className={`feedback-box ${correctCount === statements.length ? 'is-correct' : (correctCount > 0 ? 'is-partial' : 'is-wrong')}`}>
            <div className="feedback-head">
              <strong>Kết quả câu Đúng/Sai: đúng {correctCount}/{statements.length} mệnh đề</strong>
            </div>
            {q.takeaway ? (
              <div className="takeaway-box">
                <strong>Ghi nhớ nhanh: </strong>
                <MathText text={q.takeaway} inline />
              </div>
            ) : null}
            {q.source ? <div className="feedback-source">Nguồn: {q.source}</div> : null}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <article className={`question-card${useSplit ? ' is-split-layout' : ''}`}>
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
        <>
          {isPassage ? renderPassagePane() : renderContextBox()}
          {isTF ? renderTrueFalseBody() : renderMcqBody()}
        </>
      )}
    </article>
  );
};

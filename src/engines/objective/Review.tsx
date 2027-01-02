/* ==========================================================================
   Zincate Objective Review View (Wrong & Starred Pool)
   - Progressive loading (20 cards per batch via IntersectionObserver)
   - Hidden-by-default answers for active recall (click to self-test, reveal
     per card, or toggle "Hiện tất cả đáp án")
   - Star toggle & clear empty-state actions
   ========================================================================== */
import React, { useCallback, useMemo, useState } from 'react';
import { QuestionCard } from './QuestionCard';
import { useApp } from '../../app/AppContext';
import { useProgressiveList } from '../../hooks/useProgressiveList';
import { getSubjectBank } from '../../services/data-service';
import { loadSubjectState, saveSubjectState } from '../../services/storage-service';
import { buildSessionItem, matchesSearchQuery, stripVietnamese, type ObjectiveSessionItem } from './objective-logic';
import {
  buildSharedPracticeListPayload,
  encodeSharePayload
} from '../../services/share-codec';
import { ShareButton, buildQuestionShareLink, type ShareLinkResult } from '../../components/ShareButton';
import type { NormalizedObjectiveQuestion, ReadingLayout, SubjectMeta } from '../../types/schema';

const EMPTY_ANSWERS: Record<string, unknown> = {};
const NOOP = () => {};

interface ReviewCardRowProps {
  sessionItems: ObjectiveSessionItem[];
  index: number;
  qid: string;
  currentAns: unknown;
  isRevealed: boolean;
  showRevealBar: boolean;
  hasTrialAns: boolean;
  isStarred: boolean;
  subject: SubjectMeta;
  onChangeReadingLayout: (layout: ReadingLayout) => void;
  onToggleStar: (qid: string) => void;
  onGetShareLink: (qid: string) => ShareLinkResult;
  onToggleReveal: (qid: string) => void;
  onResetTrial: (qid: string) => void;
  onChooseMcq: (qid: string, di: number) => void;
  onChooseTF: (qid: string, stKey: string, boolVal: boolean) => void;
}

const ReviewCardRow: React.FC<ReviewCardRowProps> = React.memo(({
  sessionItems,
  index,
  qid,
  currentAns,
  isRevealed,
  showRevealBar,
  hasTrialAns,
  isStarred,
  subject,
  onChangeReadingLayout,
  onToggleStar,
  onGetShareLink,
  onToggleReveal,
  onResetTrial,
  onChooseMcq,
  onChooseTF
}) => {
  const answersObj = useMemo<Record<string, unknown>>(
    () => (currentAns !== undefined ? { [qid]: currentAns } : EMPTY_ANSWERS),
    [qid, currentAns]
  );

  const handleToggleStar = useCallback(() => onToggleStar(qid), [onToggleStar, qid]);
  const handleShare = useCallback(() => onGetShareLink(qid), [onGetShareLink, qid]);
  const handleChooseMcq = useCallback((di: number) => {
    if (isRevealed) return;
    onChooseMcq(qid, di);
  }, [isRevealed, onChooseMcq, qid]);
  const handleChooseTF = useCallback((stKey: string, boolVal: boolean) => {
    if (isRevealed) return;
    onChooseTF(qid, stKey, boolVal);
  }, [isRevealed, onChooseTF, qid]);

  return (
    <div className="review-card-shell">
      <QuestionCard
        items={sessionItems}
        index={index}
        answers={answersObj}
        instantMode={!isRevealed}
        submitted={isRevealed}
        isStarred={isStarred}
        onToggleStar={handleToggleStar}
        getShareLink={handleShare}
        subject={subject}
        readingLayout="vertical"
        onChangeReadingLayout={onChangeReadingLayout}
        onJump={NOOP}
        onChooseMcq={handleChooseMcq}
        onChooseTF={handleChooseTF}
      />
      {showRevealBar ? (
        <div className="review-card-reveal-bar">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-expanded={isRevealed}
            onClick={() => onToggleReveal(qid)}
          >
            {isRevealed ? 'Ẩn đáp án & giải thích' : 'Hiện đáp án & giải thích'}
          </button>
          {hasTrialAns ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onResetTrial(qid)}
            >
              Làm lại câu này
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
ReviewCardRow.displayName = 'ReviewCardRow';

export interface ObjectiveReviewProps {
  subject: SubjectMeta;
  activeTab: 'wrong' | 'starred';
  setActiveTab: (tab: 'wrong' | 'starred') => void;
  onPracticeSet: (questions: NormalizedObjectiveQuestion[], title: string) => void;
}

export const ObjectiveReview: React.FC<ObjectiveReviewProps> = ({
  subject,
  activeTab,
  setActiveTab,
  onPracticeSet
}) => {
  const {
    readingLayout,
    setReadingLayout,
    stateVersion,
    bumpStateVersion,
    openConfirmModal,
    showToast,
    navigateHash
  } = useApp();
  const bank = getSubjectBank(subject.id);
  const [topicFilter, setTopicFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const [trialAnswers, setTrialAnswers] = useState<Record<string, unknown>>({});

  const { st, wrongCount, starCount, items } = useMemo(() => {
    void stateVersion;
    const s = loadSubjectState(subject.id);
    const idList = activeTab === 'wrong' ? s.wrongPool : s.starred;
    const normQ = stripVietnamese(search.trim());
    const qs = idList
      .map((id) => bank?.qMap.get(id))
      .filter((q): q is NormalizedObjectiveQuestion => Boolean(q))
      .filter((q) => (topicFilter === 'all' || q.topic === topicFilter))
      .filter((q) => matchesSearchQuery(q, normQ));
    return {
      st: s,
      wrongCount: s.wrongPool.length,
      starCount: s.starred.length,
      items: qs
    };
  }, [activeTab, bank, search, subject.id, topicFilter, stateVersion]);

  const sessionItems = useMemo(() => items.map((q) => buildSessionItem(q, false)), [items]);
  const progressive = useProgressiveList(
    sessionItems,
    20,
    20,
    `${subject.id}:${activeTab}:${topicFilter}:${search}`
  );

  const toggleRevealCard = useCallback((qid: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else next.add(qid);
      return next;
    });
  }, []);

  const resetTrialCard = useCallback((qid: string) => {
    setTrialAnswers((prev) => {
      if (!(qid in prev)) return prev;
      const next = { ...prev };
      delete next[qid];
      return next;
    });
    setRevealedIds((prev) => {
      if (!prev.has(qid)) return prev;
      const next = new Set(prev);
      next.delete(qid);
      return next;
    });
  }, []);

  const toggleStar = useCallback((qid: string) => {
    const next = loadSubjectState(subject.id);
    const i = next.starred.indexOf(qid);
    if (i >= 0) next.starred.splice(i, 1);
    else next.starred.push(qid);
    saveSubjectState(subject.id, next);
    bumpStateVersion();
  }, [bumpStateVersion, subject.id]);

  const buildQuestionShare = useCallback(
    (qid: string): ShareLinkResult => buildQuestionShareLink(subject, qid),
    [subject]
  );

  const handleChooseMcq = useCallback((qid: string, di: number) => {
    setTrialAnswers((prev) => ({ ...prev, [qid]: di }));
  }, []);

  const handleChooseTF = useCallback((qid: string, stKey: string, boolVal: boolean) => {
    setTrialAnswers((prev) => {
      const curMap = (prev[qid] && typeof prev[qid] === 'object')
        ? { ...(prev[qid] as Record<string, boolean>) }
        : {};
      curMap[stKey] = boolVal;
      return { ...prev, [qid]: curMap };
    });
  }, []);

  const buildListShare = (): ShareLinkResult => {
    if (!items.length) return null;
    const title = activeTab === 'wrong' ? `Câu làm sai · ${subject.code}` : `Đánh dấu sao · ${subject.code}`;
    const enc = encodeSharePayload(buildSharedPracticeListPayload(subject.id, title, items.map((q) => q.id)));
    if (!enc.ok) {
      return { error: `Danh sách quá lớn (${items.length} câu, tối đa ~${enc.maxApproxItems} câu/link). Hãy lọc theo chương trước khi chia sẻ.` };
    }
    return {
      url: enc.url,
      title,
      text: `Luyện tập cùng ${items.length} câu hỏi.`
    };
  };

  const clearCurrent = () => {
    if (!items.length) return;
    openConfirmModal({
      title: activeTab === 'wrong' ? 'Xóa danh sách câu sai' : 'Xóa đánh dấu sao',
      message: `Xóa toàn bộ ${activeTab === 'wrong' ? wrongCount : starCount} câu trong tab hiện tại?`,
      confirmLabel: 'Xóa danh sách',
      onConfirm: () => {
        const next = loadSubjectState(subject.id);
        if (activeTab === 'wrong') next.wrongPool = [];
        else next.starred = [];
        saveSubjectState(subject.id, next);
        bumpStateVersion();
        showToast('Đã xóa danh sách.');
      }
    });
  };

  const hasFilter = topicFilter !== 'all' || search.trim().length > 0;

  return (
    <div className="panel">
      <div className="panel-header wrap-gap">
        <div>
          <h2>Kho Ôn tập Cá nhân</h2>
        </div>
        <div className="segmented" role="group" aria-label="Chọn danh sách ôn tập">
          <button
            type="button"
            className={`seg-btn${activeTab === 'wrong' ? ' active' : ''}`}
            aria-pressed={activeTab === 'wrong'}
            onClick={() => setActiveTab('wrong')}
          >
            Câu làm sai ({wrongCount})
          </button>
          <button
            type="button"
            className={`seg-btn${activeTab === 'starred' ? ' active' : ''}`}
            aria-pressed={activeTab === 'starred'}
            onClick={() => setActiveTab('starred')}
          >
            Đánh dấu sao ({starCount})
          </button>
        </div>
      </div>

      <div className="review-toolbar">
        <div className="review-filter-field">
          <label htmlFor="reviewTopicFilter" className="sr-only">Lọc theo Chương</label>
          <select id="reviewTopicFilter" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
            <option value="all">Tất cả {bank?.topics.length || 0} Chương</option>
            {bank?.topics.map((t) => (
              <option key={t.id} value={t.id}>{t.code} — {t.shortTitle}</option>
            ))}
          </select>
        </div>
        <div className="review-search-field">
          <label htmlFor="reviewSearchInput" className="sr-only">Tìm theo từ khóa</label>
          <input
            type="search"
            id="reviewSearchInput"
            className="text-input"
            placeholder="Tìm theo từ khóa trong danh sách..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="review-toolbar-actions">
          {sessionItems.length > 0 ? (
            <button
              type="button"
              className={`btn ${revealAll ? 'btn-secondary' : 'btn-outline'} btn-sm`}
              aria-pressed={revealAll}
              onClick={() => setRevealAll((v) => !v)}
            >
              {revealAll ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án'}
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-primary"
            disabled={!items.length}
            onClick={() => onPracticeSet(items, activeTab === 'wrong' ? 'Ôn lại câu làm sai' : 'Ôn lại câu đánh dấu sao')}
          >
            Luyện lại ({items.length})
          </button>
          <ShareButton
            className="btn btn-secondary btn-sm"
            disabled={!items.length}
            label={`Chia sẻ (${items.length})`}
            getShareLink={buildListShare}
          />
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={!items.length}
            onClick={clearCurrent}
          >
            Xóa danh sách
          </button>
        </div>
      </div>

      {!sessionItems.length ? (
        <div className="empty-state-box mt-16">
          <p className="muted">
            {hasFilter
              ? 'Không có câu hỏi nào khớp với bộ lọc hiện tại.'
              : (activeTab === 'wrong'
                ? 'Tuyệt vời! Bạn hiện chưa có câu nào làm sai.'
                : 'Chưa có câu hỏi nào được đánh dấu sao.')}
          </p>
          <div className="empty-state-actions">
            {hasFilter ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => { setTopicFilter('all'); setSearch(''); }}
              >
                Xóa bộ lọc
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => navigateHash(`#/${subject.id}/practice`)}
              >
                Vào luyện tập ngay →
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="review-meta-count muted">
            Đang hiển thị {progressive.visibleCount} / {progressive.totalCount} câu
            {!revealAll ? ' · Bấm chọn phương án để tự kiểm tra hoặc nhấn "Hiện đáp án"' : ''}
          </div>
          <div className="review-cards-list">
            {progressive.visibleItems.map((it, idx) => {
              const qid = it.q.id;
              const isRevealed = revealAll || revealedIds.has(qid);
              const prog = st.progress[qid];
              const savedAns = prog?.type === 'true_false_group' ? prog.lastChoiceTF : prog?.lastChoiceOrig;
              const hasTrialAns = trialAnswers[qid] !== undefined;
              const currentAns = hasTrialAns
                ? trialAnswers[qid]
                : (isRevealed ? savedAns : undefined);
              const isStar = st.starred.includes(qid);

              return (
                <ReviewCardRow
                  key={qid}
                  sessionItems={sessionItems}
                  index={idx}
                  qid={qid}
                  currentAns={currentAns}
                  isRevealed={isRevealed}
                  showRevealBar={!revealAll}
                  hasTrialAns={hasTrialAns}
                  isStarred={isStar}
                  subject={subject}
                  onChangeReadingLayout={setReadingLayout}
                  onToggleStar={toggleStar}
                  onGetShareLink={buildQuestionShare}
                  onToggleReveal={toggleRevealCard}
                  onResetTrial={resetTrialCard}
                  onChooseMcq={handleChooseMcq}
                  onChooseTF={handleChooseTF}
                />
              );
            })}
          </div>
          {progressive.hasMore ? (
            <div className="progressive-load-more" ref={progressive.sentinelRef}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={progressive.loadMore}
              >
                Tải thêm {Math.min(20, progressive.totalCount - progressive.visibleCount)} câu ({progressive.totalCount - progressive.visibleCount} câu còn lại)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};

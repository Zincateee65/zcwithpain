/* ==========================================================================
   Zincate Objective Review View (Wrong & Starred Pool)
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { QuestionCard } from './QuestionCard';
import { useApp } from '../../app/AppContext';
import { getSubjectBank } from '../../services/data-service';
import { loadSubjectState, saveSubjectState } from '../../services/storage-service';
import { buildSessionItem, matchesSearchQuery, stripVietnamese } from './objective-logic';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';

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
  const { readingLayout, setReadingLayout, stateVersion, bumpStateVersion, openConfirmModal, showToast } = useApp();
  const bank = getSubjectBank(subject.id);
  const [topicFilter, setTopicFilter] = useState('all');
  const [search, setSearch] = useState('');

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
          <button
            type="button"
            className="btn btn-primary"
            disabled={!items.length}
            onClick={() => onPracticeSet(items, activeTab === 'wrong' ? 'Ôn lại câu làm sai' : 'Ôn lại câu đánh dấu sao')}
          >
            Luyện lại ({items.length})
          </button>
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
        <p className="muted mt-16">
          {activeTab === 'wrong'
            ? 'Tuyệt vời! Bạn hiện chưa có câu nào làm sai trong bộ lọc này.'
            : 'Chưa có câu hỏi nào được đánh dấu sao.'}
        </p>
      ) : (
        <div className="review-cards-list">
          {sessionItems.map((it, idx) => {
            const prog = st.progress[it.q.id];
            const ansVal = prog?.type === 'true_false_group' ? prog.lastChoiceTF : prog?.lastChoiceOrig;
            return (
              <QuestionCard
                key={it.q.id}
                items={sessionItems}
                index={idx}
                answers={ansVal !== undefined ? { [it.q.id]: ansVal } : {}}
                instantMode={false}
                submitted
                subject={subject}
                readingLayout="vertical"
                onChangeReadingLayout={setReadingLayout}
                onJump={() => {}}
                onChooseMcq={() => {}}
                onChooseTF={() => {}}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

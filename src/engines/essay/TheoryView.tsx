/* ==========================================================================
   Zincate Essay TheoryView (React — ZERO .innerHTML)
   Supports Active Recall (R), Cloze (C), Answer Mode Quick/Outline (D),
   Mastery rating (1/2/3), Star (S), and Personal Notes.
   ========================================================================== */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MathText, SafeStructuredContent } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { copyQuestionText, formatEssayTheoryForReport } from '../../utils/copy-question';
import type { EssayBank, EssaySubjectState, SubjectMeta } from '../../types/schema';

export interface TheoryViewProps {
  subject?: SubjectMeta;
  bank: EssayBank;
  state: EssaySubjectState;
  initialChapter: number | 'all';
  initialItemId?: string | null;
  onConsumeInitialItem?: () => void;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
  onSwitchToQ4: () => void;
}

export const TheoryView: React.FC<TheoryViewProps> = ({
  subject,
  bank,
  state,
  initialChapter,
  initialItemId,
  onConsumeInitialItem,
  onUpdateState,
  onSwitchToQ4
}) => {
  const { showToast } = useApp();
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapter);
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'none' | 'frame' | 'mastered' | 'starred'>('all');
  const [search, setSearch] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setChapterFilter(initialChapter);
    if (!initialItemId) setActiveIdx(0);
  }, [initialChapter, initialItemId]);

  useEffect(() => {
    if (!initialItemId) return;
    const pool = initialChapter === 'all' ? bank.theory : bank.theory.filter((it) => it.chapter === initialChapter);
    const idx = pool.findIndex((it) => it.id === initialItemId);
    if (idx >= 0) {
      setMasteryFilter('all');
      setSearch('');
      setActiveIdx(idx);
    }
    onConsumeInitialItem?.();
  }, [initialItemId, initialChapter, bank.theory, onConsumeInitialItem]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bank.theory.filter((item) => {
      if (chapterFilter !== 'all' && item.chapter !== chapterFilter) return false;
      const m = state.mastery[item.id] || 'none';
      if (masteryFilter === 'starred' && !state.starred.includes(item.id)) return false;
      if (masteryFilter !== 'all' && masteryFilter !== 'starred' && m !== masteryFilter) return false;
      if (q) {
        const hay = `${item.id} ${item.title} ${item.body || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bank.theory, chapterFilter, masteryFilter, search, state.mastery, state.starred]);

  const safeIdx = filtered.length ? Math.min(activeIdx, filtered.length - 1) : 0;
  const current = filtered[safeIdx] || null;
  const prefs = state.prefs;

  useEffect(() => {
    setRevealed(false);
  }, [current?.id, prefs.activeRecall]);

  const setMastery = (level: 'none' | 'frame' | 'mastered') => {
    if (!current) return;
    onUpdateState((prev) => ({
      ...prev,
      mastery: { ...prev.mastery, [current.id]: level }
    }));
  };

  const toggleStar = () => {
    if (!current) return;
    onUpdateState((prev) => {
      const has = prev.starred.includes(current.id);
      return {
        ...prev,
        starred: has ? prev.starred.filter((x) => x !== current.id) : [...prev.starred, current.id]
      };
    });
  };

  // Keyboard shortcuts: 1/2/3 mastery, R reveal, C cloze, D mode, S star, ←/→ nav
  const onKeyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  onKeyRef.current = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    const tag = target?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;
    if (document.querySelector('.modal-backdrop')) return;
    const key = e.key.toLowerCase();
    if (key === '1') { e.preventDefault(); setMastery('none'); }
    else if (key === '2') { e.preventDefault(); setMastery('frame'); }
    else if (key === '3') { e.preventDefault(); setMastery('mastered'); }
    else if (key === 'r') {
      e.preventDefault();
      if (prefs.activeRecall) setRevealed((v) => !v);
      else onUpdateState((p) => ({ ...p, prefs: { ...p.prefs, activeRecall: true } }));
    } else if (key === 'c') {
      e.preventDefault();
      onUpdateState((p) => ({ ...p, prefs: { ...p.prefs, cloze: !p.prefs.cloze } }));
    } else if (key === 'd') {
      e.preventDefault();
      onUpdateState((p) => ({
        ...p,
        prefs: { ...p.prefs, answerMode: p.prefs.answerMode === 'quick' ? 'essay' : 'quick' }
      }));
    } else if (key === 's') {
      e.preventDefault();
      toggleStar();
    } else if (e.key === 'ArrowLeft' && safeIdx > 0) {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'ArrowRight' && safeIdx < filtered.length - 1) {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    }
  };

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKeyRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const curMastery = current ? (state.mastery[current.id] || 'none') : 'none';
  const curStarred = current ? state.starred.includes(current.id) : false;
  const hideAnswer = prefs.activeRecall && !revealed;

  return (
    <div id="essayPracticeRoot" className="essay-view-root">
      <div className="panel essay-toolbar-panel">
        <div className="essay-toolbar-top">
          <div className="segmented" role="group" aria-label="Chuyển khu vực ôn tập">
            <button type="button" className="seg-btn active" aria-pressed="true">
              Lý thuyết ({bank.theory.length})
            </button>
            <button type="button" className="seg-btn" aria-pressed="false" onClick={onSwitchToQ4}>
              Thực hành Câu 4 ({bank.practical.length})
            </button>
          </div>
          <div className="filter-toggles">
            <button
              type="button"
              className={`toggle-chip-btn${prefs.activeRecall ? ' active' : ''}`}
              aria-pressed={prefs.activeRecall}
              onClick={() => onUpdateState((p) => ({ ...p, prefs: { ...p.prefs, activeRecall: !p.prefs.activeRecall } }))}
            >
              Active Recall (R)
            </button>
            <button
              type="button"
              className={`toggle-chip-btn${prefs.cloze ? ' active' : ''}`}
              aria-pressed={prefs.cloze}
              onClick={() => onUpdateState((p) => ({ ...p, prefs: { ...p.prefs, cloze: !p.prefs.cloze } }))}
            >
              Che từ khóa (C)
            </button>
            <button
              type="button"
              className="toggle-chip-btn"
              onClick={() => onUpdateState((p) => ({ ...p, prefs: { ...p.prefs, answerMode: p.prefs.answerMode === 'quick' ? 'essay' : 'quick' } }))}
            >
              {prefs.answerMode === 'quick' ? 'Gạch ý nhanh (D)' : 'Chuẩn đề cương (D)'}
            </button>
          </div>
        </div>

        <div className="essay-filter-row">
          <select value={String(chapterFilter)} onChange={(e) => { setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value)); setActiveIdx(0); }}>
            <option value="all">Tất cả {bank.chapters.length} Chương</option>
            {bank.chapters.map((ch) => <option key={ch.id} value={ch.id}>Chương {ch.id}: {ch.title}</option>)}
          </select>
          <select value={masteryFilter} onChange={(e) => { setMasteryFilter(e.target.value as typeof masteryFilter); setActiveIdx(0); }}>
            <option value="all">Tất cả mức độ</option>
            <option value="none">Chưa nắm</option>
            <option value="frame">Nhớ khung</option>
            <option value="mastered">Đã vững</option>
            <option value="starred">Đánh dấu sao</option>
          </select>
          <input
            type="search"
            className="text-input"
            placeholder="Tìm câu lý thuyết..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setActiveIdx(0); }}
          />
        </div>
      </div>

      {!current ? (
        <div className="panel"><p className="muted">Không có câu lý thuyết nào khớp bộ lọc.</p></div>
      ) : (
        <div className="essay-workspace-grid">
          <aside className="essay-side-col panel">
            <div className="sidebar-head">
              <h3>Danh sách ({filtered.length})</h3>
            </div>
            <div className="essay-palette-grid">
              {filtered.map((q, idx) => {
                const m = state.mastery[q.id] || 'none';
                const star = state.starred.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`essay-pal-btn${idx === safeIdx ? ' is-current' : ''} is-${m}`}
                    aria-label={`${q.id} ${m}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    {idx + 1}{star ? '★' : ''}
                  </button>
                );
              })}
            </div>
          </aside>

          <article className="panel essay-main-card">
            <div className="q-meta-row">
              <div className="q-meta-left">
                <span className="pill pill-neutral">Chương {current.chapter}</span>
                <span className="pill pill-neutral">{current.id}</span>
                <span className="pill pill-tag">{current.examSlot === 'q1' ? 'Câu 1 (2đ)' : 'Câu 2–3 (3đ)'}</span>
              </div>
              <div className="q-meta-right">
                {subject ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      void copyQuestionText(formatEssayTheoryForReport(subject, current)).then((ok) => {
                        if (ok) showToast(`Đã sao chép mã câu ${current.id}!`);
                      });
                    }}
                  >
                    Sao chép mã
                  </button>
                ) : null}
                <button type="button" className="btn btn-ghost btn-sm" aria-pressed={curStarred} onClick={toggleStar}>
                  {curStarred ? '★ Đã gắn sao' : '☆ Gắn sao'}
                </button>
              </div>
            </div>

            <h2 className="essay-q-title">
              <MathText text={current.title} inline />
            </h2>

            {hideAnswer ? (
              <div className="essay-recall-gate">
                <p className="muted">Hãy tự nhắc lại khung ý chính trước khi mở đáp án.</p>
                <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)}>
                  Hiện đáp án (R)
                </button>
              </div>
            ) : (
              <div className="essay-answer-body">
                <SafeStructuredContent
                  html={prefs.answerMode === 'quick' ? current.body : (current.essay || current.body)}
                  className="essay-structured-html"
                  clozeMode={prefs.cloze}
                />
                {current.example ? (
                  <div className="essay-example-box">
                    <h4>Ví dụ minh họa</h4>
                    <SafeStructuredContent html={current.example} className="essay-structured-html" clozeMode={prefs.cloze} />
                  </div>
                ) : null}
              </div>
            )}

            <div className="essay-mastery-bar">
              <span className="muted">Tự đánh giá mức độ:</span>
              <div className="segmented" role="group" aria-label="Đánh giá mức độ nắm vững">
                <button type="button" className={`seg-btn${curMastery === 'none' ? ' active' : ''}`} onClick={() => setMastery('none')}>1 · Chưa nắm</button>
                <button type="button" className={`seg-btn${curMastery === 'frame' ? ' active' : ''}`} onClick={() => setMastery('frame')}>2 · Nhớ khung</button>
                <button type="button" className={`seg-btn${curMastery === 'mastered' ? ' active' : ''}`} onClick={() => setMastery('mastered')}>3 · Đã vững</button>
              </div>
            </div>

            <div className="essay-note-box">
              <label htmlFor={`note-${current.id}`}>Ghi chú cá nhân</label>
              <textarea
                id={`note-${current.id}`}
                rows={3}
                className="text-input"
                placeholder="Ghi mẹo nhớ, ví dụ riêng..."
                value={state.notes[current.id] || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateState((prev) => ({
                    ...prev,
                    notes: { ...prev.notes, [current.id]: val }
                  }));
                }}
              />
            </div>

            <div className="quiz-nav-footer">
              <div className="footer-nav-pair">
                <button type="button" className="btn btn-secondary" disabled={safeIdx === 0} onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}>← Câu trước</button>
                <button type="button" className="btn btn-primary" disabled={safeIdx >= filtered.length - 1} onClick={() => setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))}>Câu tiếp →</button>
              </div>
              <span className="muted">{safeIdx + 1} / {filtered.length}</span>
            </div>
          </article>
        </div>
      )}
    </div>
  );
};

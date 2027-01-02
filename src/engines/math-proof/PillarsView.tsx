/* ==========================================================================
   Zincate Math Proof PillarsView (5 Pillars, Card/List, ZERO .innerHTML)
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { MathText } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { useProgressiveList } from '../../hooks/useProgressiveList';
import { copyQuestionText, formatMathProofForReport } from '../../utils/copy-question';
import type { PillarId } from './Dashboard';
import type { MathExerciseItem, MathProofBank, MathProofSubjectState, SubjectMeta } from '../../types/schema';

export const MathProofPillarsView: React.FC<{
  subject: SubjectMeta;
  bank: MathProofBank;
  state: MathProofSubjectState;
  activePillar: PillarId;
  setActivePillar: (p: PillarId) => void;
  chapterFilter: number | 'all';
  setChapterFilter: (c: number | 'all') => void;
  onUpdateState: (updater: (prev: MathProofSubjectState) => MathProofSubjectState) => void;
}> = ({
  subject,
  bank,
  state,
  activePillar,
  setActivePillar,
  chapterFilter,
  setChapterFilter,
  onUpdateState
}) => {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [openSolutions, setOpenSolutions] = useState<Set<string>>(() => new Set());

  const chapterOptions = useMemo(() => {
    return subject.topics.map((t) => ({
      num: parseInt(String(t.id).replace(/\D/g, ''), 10) || 1,
      label: `${t.code}: ${t.shortTitle || t.title}`
    }));
  }, [subject.topics]);

  const toggleSol = (id: string) => {
    setOpenSolutions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStar = (id: string) => {
    onUpdateState((p) => {
      const has = p.starred.includes(id);
      return { ...p, starred: has ? p.starred.filter((x) => x !== id) : [...p.starred, id] };
    });
  };

  const normQ = search.trim().toLowerCase();
  const match = (ch: number, txt: string) => {
    if (chapterFilter !== 'all' && ch !== chapterFilter) return false;
    if (normQ && !txt.toLowerCase().includes(normQ)) return false;
    return true;
  };

  const renderExtras = (item: Record<string, unknown>) => {
    const tn = item.thinkingNote;
    const ext = item.extension;
    const alt = item.altMethod as { title?: string; lines?: string | string[] } | undefined;
    const toStr = (v: unknown) => Array.isArray(v) ? v.join('\n') : (typeof v === 'string' ? v : '');
    return (
      <>
        {tn ? (
          <div className="mp-callout is-thinking">
            <strong>Ý tưởng &amp; Hướng tư duy</strong>
            <MathText text={toStr(tn)} />
          </div>
        ) : null}
        {alt?.lines ? (
          <div className="mp-callout is-alt">
            <strong>{alt.title || 'Cách giải khác'}</strong>
            <MathText text={toStr(alt.lines)} />
          </div>
        ) : null}
        {ext ? (
          <div className="mp-callout is-ext">
            <strong>Mở rộng &amp; Liên hệ</strong>
            <MathText text={toStr(ext)} />
          </div>
        ) : null}
      </>
    );
  };

  const filteredConcepts = useMemo(
    () => (activePillar === 'concepts' ? bank.concepts.filter((c) => match(c.chapter, `${c.id} ${c.title} ${c.statement}`)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activePillar, bank.concepts, chapterFilter, normQ]
  );
  const filteredAlgos = useMemo(
    () => (activePillar === 'algorithms' ? bank.algorithms.filter((a) => match(a.chapter, `${a.id} ${a.title} ${a.whenToUse}`)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activePillar, bank.algorithms, chapterFilter, normQ]
  );
  const filteredExamples = useMemo(
    () => (activePillar === 'examples' ? bank.examples.filter((ex) => match(ex.chapter, `${ex.id} ${ex.title} ${ex.prompt}`)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activePillar, bank.examples, chapterFilter, normQ]
  );
  const filteredExercises = useMemo(() => {
    const src = activePillar === 'calc' ? bank.calcExercises : (activePillar === 'proof' ? bank.proofExercises : []);
    return src.filter((ex) => match(ex.chapter, `${ex.id} ${ex.title || ''} ${ex.statement}`));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePillar, bank.calcExercises, bank.proofExercises, chapterFilter, normQ]);

  const activeListCount = activePillar === 'concepts'
    ? filteredConcepts.length
    : activePillar === 'algorithms'
      ? filteredAlgos.length
      : activePillar === 'examples'
        ? filteredExamples.length
        : filteredExercises.length;

  const progConcepts = useProgressiveList(filteredConcepts, 12, 12, `${activePillar}:${chapterFilter}:${normQ}`);
  const progAlgos = useProgressiveList(filteredAlgos, 12, 12, `${activePillar}:${chapterFilter}:${normQ}`);
  const progExamples = useProgressiveList(filteredExamples, 12, 12, `${activePillar}:${chapterFilter}:${normQ}`);
  const progExercises = useProgressiveList(filteredExercises, 12, 12, `${activePillar}:${chapterFilter}:${normQ}`);

  const renderExerciseList = () => {
    if (!filteredExercises.length) return <p className="muted">Không có bài tập nào khớp bộ lọc.</p>;
    return (
      <>
        <div className="mp-cards-stack">
          {progExercises.visibleItems.map((ex) => {
          const st = state.exStatus[ex.id] || '';
          const starred = state.starred.includes(ex.id);
          const open = openSolutions.has(ex.id);
          return (
            <article key={ex.id} className="panel mp-card">
              <div className="q-meta-row">
                <div className="q-meta-left">
                  <span className="pill pill-neutral">Ch.{ex.chapter}</span>
                  <span className="pill pill-neutral">{ex.id}</span>
                  <span className="pill pill-tag">{ex.difficulty}</span>
                </div>
                <div className="q-meta-right">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      void copyQuestionText(formatMathProofForReport(subject, ex)).then((ok) => {
                        if (ok) showToast(`Đã sao chép mã ${ex.id}!`);
                      });
                    }}
                  >
                    Sao chép mã
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" aria-pressed={starred} onClick={() => toggleStar(ex.id)}>
                    {starred ? '★' : '☆'}
                  </button>
                </div>
              </div>
              {ex.title ? <h3 className="mp-card-title"><MathText text={String(ex.title)} inline /></h3> : null}
              <div className="mp-ex-statement"><MathText text={ex.statement} /></div>
              <div className="mp-card-actions">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleSol(ex.id)}>
                  {open ? 'Ẩn lời giải chi tiết' : 'Xem lời giải & rubric'}
                </button>
                <div className="segmented" role="group">
                  {(['stuck', 'review', 'mastered'] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`seg-btn${st === val ? ' active' : ''}`}
                      onClick={() => onUpdateState((p) => ({ ...p, exStatus: { ...p.exStatus, [ex.id]: val } }))}
                    >
                      {val === 'stuck' ? 'Kẹt' : (val === 'review' ? 'Cần ôn' : 'Vững')}
                    </button>
                  ))}
                </div>
              </div>
              {open ? (
                <div className="mp-solution-panel">
                  {ex.solutionSteps.map((s, si) => (
                    <div key={si} className="mp-sol-step">
                      <strong>{s.label}:</strong>
                      <MathText text={Array.isArray(s.content) ? s.content.join('\n') : s.content} />
                    </div>
                  ))}
                  {renderExtras(ex)}
                  {ex.rubric.length ? (
                    <div className="mp-rubric-box">
                      <strong>Thang điểm / Rubric:</strong>
                      <ul>
                        {ex.rubric.map((r, ri) => (
                          <li key={ri}>
                            <MathText text={typeof r === 'string' ? r : `${r.pts ? `(${r.pts}đ) ` : ''}${r.desc || r.text || ''}`} inline />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
        </div>
        {progExercises.hasMore ? (
          <div className="progressive-load-more" ref={progExercises.sentinelRef}>
            <button type="button" className="btn btn-secondary" onClick={progExercises.loadMore}>
              Tải thêm ({progExercises.totalCount - progExercises.visibleCount} bài còn lại)
            </button>
          </div>
        ) : null}
      </>
    );
  };

  return (
    <div id="essayPracticeRoot" className="mp-view-root">
      <div className="panel essay-toolbar-panel">
        <div className="segmented mp-pillar-tabs" role="group" aria-label="Chọn trụ cột">
          {([
            { id: 'concepts' as const, label: `Khái niệm (${bank.concepts.length})` },
            { id: 'algorithms' as const, label: `Thuật toán (${bank.algorithms.length})` },
            { id: 'examples' as const, label: `Ví dụ (${bank.examples.length})` },
            { id: 'calc' as const, label: `Tính toán (${bank.calcExercises.length})` },
            { id: 'proof' as const, label: `Chứng minh (${bank.proofExercises.length})` }
          ]).map((t) => (
            <button
              key={t.id}
              type="button"
              className={`seg-btn${activePillar === t.id ? ' active' : ''}`}
              aria-pressed={activePillar === t.id}
              onClick={() => setActivePillar(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="essay-filter-row">
          <select value={String(chapterFilter)} onChange={(e) => setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
            <option value="all">Tất cả {chapterOptions.length} Chương</option>
            {chapterOptions.map((c) => <option key={c.num} value={c.num}>{c.label}</option>)}
          </select>
          <input
            type="search"
            className="text-input"
            placeholder="Tìm định lí, thuật toán, bài chứng minh..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {activePillar === 'concepts' ? (
        <>
          <div className="mp-cards-stack">
            {progConcepts.visibleItems.map((c) => {
              const st = state.conceptStatus[c.id] || '';
              return (
                <article key={c.id} className="panel mp-card">
                  <div className="q-meta-row">
                    <div className="q-meta-left">
                      <span className="pill pill-neutral">Ch.{c.chapter}</span>
                      <span className="pill pill-tag">{c.type}</span>
                      <span className="muted"><MathText text={c.textbookRef} inline /></span>
                    </div>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleStar(c.id)}>
                      {state.starred.includes(c.id) ? '★' : '☆'}
                    </button>
                  </div>
                  <h3 className="mp-card-title"><MathText text={c.title} inline /></h3>
                  <div className="mp-subbody"><MathText text={c.statement} /></div>
                  <div className="mp-callout">
                    <strong className="mp-callout-title">Trực giác &amp; Ý nghĩa</strong>
                    <MathText text={c.intuition} />
                  </div>
                  {renderExtras(c)}
                  <div className="mp-card-actions">
                    <div className="segmented" role="group">
                      <button type="button" className={`seg-btn${st === 'review' ? ' active' : ''}`} onClick={() => onUpdateState((p) => ({ ...p, conceptStatus: { ...p.conceptStatus, [c.id]: 'review' } }))}>Cần ôn</button>
                      <button type="button" className={`seg-btn${st === 'mastered' ? ' active' : ''}`} onClick={() => onUpdateState((p) => ({ ...p, conceptStatus: { ...p.conceptStatus, [c.id]: 'mastered' } }))}>Đã vững</button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {progConcepts.hasMore ? (
            <div className="progressive-load-more" ref={progConcepts.sentinelRef}>
              <button type="button" className="btn btn-secondary" onClick={progConcepts.loadMore}>
                Tải thêm ({progConcepts.totalCount - progConcepts.visibleCount} mục còn lại)
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      {activePillar === 'algorithms' ? (
        <>
          <div className="mp-cards-stack">
            {progAlgos.visibleItems.map((a) => (
              <article key={a.id} className="panel mp-card">
                <div className="q-meta-row">
                  <span className="pill pill-neutral">Ch.{a.chapter} · Thuật toán</span>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleStar(a.id)}>
                    {state.starred.includes(a.id) ? '★' : '☆'}
                  </button>
                </div>
                <h3 className="mp-algo-title"><MathText text={a.title} inline /></h3>
                <p><strong>Khi nào dùng:</strong> <MathText text={a.whenToUse} inline /></p>
                <ol>
                  {a.steps.map((s, si) => <li key={si}><MathText text={s} inline /></li>)}
                </ol>
                <div className="mp-callout">
                  <strong className="mp-callout-title">Ví dụ mẫu</strong>
                  <MathText text={a.workedExample.problem} />
                  <MathText text={a.workedExample.solutionLines.join('\n')} />
                </div>
                <div className="mp-callout is-ext">
                  <strong className="mp-callout-title">Lỗi thường gặp</strong>
                  <MathText text={a.commonMistakes} />
                </div>
                {renderExtras(a)}
              </article>
            ))}
          </div>
          {progAlgos.hasMore ? (
            <div className="progressive-load-more" ref={progAlgos.sentinelRef}>
              <button type="button" className="btn btn-secondary" onClick={progAlgos.loadMore}>
                Tải thêm ({progAlgos.totalCount - progAlgos.visibleCount} mục còn lại)
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      {activePillar === 'examples' ? (
        <>
          <div className="mp-cards-stack">
            {progExamples.visibleItems.map((ex) => (
              <article key={ex.id} className="panel mp-card">
                <div className="q-meta-row">
                  <span className="pill pill-neutral">Ch.{ex.chapter} · Ví dụ</span>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleStar(ex.id)}>
                    {state.starred.includes(ex.id) ? '★' : '☆'}
                  </button>
                </div>
                <h3 className="mp-card-title"><MathText text={ex.title} inline /></h3>
                <MathText text={ex.prompt} />
                <div className="mp-callout">
                  <strong className="mp-callout-title">Ví dụ / Phản ví dụ</strong>
                  <MathText text={Array.isArray(ex.example) ? ex.example.join('\n') : ex.example} />
                </div>
                <div className="mp-sol-step">
                  <strong className="mp-callout-title">Chứng minh / Kiểm tra</strong>
                  <MathText text={Array.isArray(ex.proof) ? ex.proof.join('\n') : ex.proof} />
                </div>
                {renderExtras(ex)}
              </article>
            ))}
          </div>
          {progExamples.hasMore ? (
            <div className="progressive-load-more" ref={progExamples.sentinelRef}>
              <button type="button" className="btn btn-secondary" onClick={progExamples.loadMore}>
                Tải thêm ({progExamples.totalCount - progExamples.visibleCount} mục còn lại)
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      {activePillar === 'calc' ? renderExerciseList() : null}
      {activePillar === 'proof' ? renderExerciseList() : null}
      {activeListCount === 0 && activePillar !== 'calc' && activePillar !== 'proof' ? (
        <div className="panel empty-state-box">
          <p className="muted">Không có mục nào khớp với bộ lọc hiện tại.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setChapterFilter('all'); setSearch(''); }}>
            Xóa bộ lọc
          </button>
        </div>
      ) : null}
    </div>
  );
};

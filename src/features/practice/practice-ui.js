/* ==========================================================================
   Zincate Feature — Practice UI Renderer
   Filter dropdowns, match counts, question stage binding & practice palette.
   ========================================================================== */
(function () {
  'use strict';

  const { TYPE_LABELS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, el, announceSR } = window.Zincate.Utils.dom;
  const { formatScore } = window.Zincate.Utils.format;
  const { isTrueFalseItem, isItemFullyAnswered, isClusterRevealed, isTrueFalseRevealed, calcItemScore, getItemMaxScore, getTagLabel } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const questionCard = () => window.Zincate.Components.questionCard;
  const palette = () => window.Zincate.Components.palette;
  const practiceEngine = () => window.Zincate.Features.practice.engine;

  function initFilterOptions() {
    if (!S.activeSubject || !S.activeBank) return;
    const topics = S.activeBank.topics;
    const allQs = S.activeBank.allQuestions;

    const topicSelect = $('filterTopic');
    const revSelect = $('reviewTopicFilter');
    topicSelect.textContent = '';
    revSelect.textContent = '';

    topicSelect.appendChild(new Option(`Tất cả ${topics.length} Chương (${allQs.length} câu)`, 'all'));
    revSelect.appendChild(new Option(`Tất cả ${topics.length} Chương`, 'all'));

    topics.forEach((t) => {
      topicSelect.appendChild(new Option(`${t.code} — ${t.shortTitle} (${t.questions.length} câu)`, t.id));
      revSelect.appendChild(new Option(`${t.code} — ${t.shortTitle}`, t.id));
    });

    // Dynamic Tags per subject
    const tagSelect = $('filterTag');
    tagSelect.textContent = '';
    tagSelect.appendChild(new Option('Tất cả nhãn chuyên đề', 'all'));
    Object.entries(S.activeSubject.tagLabels || {}).forEach(([k, label]) => {
      tagSelect.appendChild(new Option(label, k));
    });

    // Dynamic Question Types per subject
    const typeField = $('filterTypeField');
    const typeSelect = $('filterType');
    typeSelect.textContent = '';
    typeSelect.appendChild(new Option('Tất cả dạng câu hỏi', 'all'));
    const qTypes = Array.isArray(S.activeSubject.questionTypes) ? S.activeSubject.questionTypes : ['mcq'];
    if (qTypes.length > 1) {
      typeField.hidden = false;
      qTypes.forEach((tp) => {
        const mappedType = tp === 'passage_cluster' ? 'passage_mcq' : tp;
        const label = tp === 'passage_cluster' ? 'Chùm ngữ liệu đánh số' : (TYPE_LABELS[mappedType] || tp);
        typeSelect.appendChild(new Option(label, mappedType));
      });
    } else {
      typeField.hidden = true;
    }

    populateSubFilter('all');
    const pracSearch = $('filterSearch');
    if (pracSearch) pracSearch.value = '';
    const revSearch = $('reviewSearchInput');
    if (revSearch) revSearch.value = '';
    $('chkInstantFeedback').checked = S.subjectState.settings.instantFeedback;
    $('chkShufflePractice').checked = S.subjectState.settings.shufflePractice;
  }

  function populateSubFilter(topicId) {
    if (!S.activeBank) return;
    const subSelect = $('filterSub');
    subSelect.textContent = '';
    subSelect.appendChild(new Option('Tất cả nhóm kiến thức', 'all'));

    const list = topicId === 'all' ? S.activeBank.topics : S.activeBank.topics.filter((t) => t.id === topicId);
    list.forEach((t) => {
      Object.entries(t.subs).forEach(([key, label]) => {
        const cnt = t.questions.filter((q) => q.sub === key).length;
        const text = topicId === 'all' ? `[${t.code}] ${label} (${cnt})` : `${label} (${cnt} câu)`;
        subSelect.appendChild(new Option(text, `${t.id}::${key}`));
      });
    });
  }


  function updatePracticeMatchCount() {
    const matched = practiceEngine().getFilteredPracticeQuestions();
    $('practiceMatchCount').textContent = `Tìm thấy ${matched.length} câu hỏi phù hợp với bộ lọc hiện tại.`;
  }


  function renderPracticeCurrent(motionHint) {
    const item = S.practice.items[S.practice.index];
    if (!item) return;

    const total = S.practice.items.length;
    const answeredCnt = S.practice.items.filter((it) => isItemFullyAnswered(it, S.practice.answers[it.q.id])).length;

    $('pracSessionLabel').textContent = S.practice.title;
    $('pracProgressText').textContent = `Câu ${S.practice.index + 1} / ${total} • Đã làm ${answeredCnt}/${total}`;
    $('btnPracSubmitBatch').hidden = S.practice.instant || S.practice.submitted;

    const progBar = $('pracProgressBar');
    const progFill = $('pracProgressFill');
    if (progBar && progFill) {
      const ratio = total ? answeredCnt / total : 0;
      const pct = Math.round(ratio * 100);
      progBar.setAttribute('aria-valuemax', String(total));
      progBar.setAttribute('aria-valuenow', String(answeredCnt));
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.setProgress === 'function') {
        window.ZINCATE_MOTION.setProgress(progFill, ratio);
      } else {
        progFill.style.width = `${pct}%`;
      }
    }

    questionCard().renderQuestionStage($('pracQuestionStage'), {
      items: S.practice.items,
      index: S.practice.index,
      answers: S.practice.answers,
      instantMode: S.practice.instant,
      submitted: S.practice.submitted,
      subject: S.activeSubject,
      layoutEl: $('practiceWorkspace'),
      motionHint: motionHint || null,
      onJump: (idx) => {
        S.practice.index = idx;
        renderPracticeCurrent();
        storage().saveSessionDrafts();
        announceSR(`Chuyển đến câu ${idx + 1}`);
      },
      onChooseMcq: (displayIdx, targetIdx) => practiceEngine().handlePracticeChooseMcq(displayIdx, targetIdx),
      onChooseTF: (stKey, boolVal) => practiceEngine().handlePracticeChooseTF(stKey, boolVal)
    });

    $('btnPracPrev').disabled = S.practice.index === 0;
    $('btnPracNext').disabled = S.practice.index === total - 1;

    const starred = storage().isStarred(item.q.id);
    $('btnPracStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnPracStar').setAttribute('aria-pressed', String(starred));

    const flagged = S.practice.flagged.has(item.q.id);
    $('btnPracFlag').textContent = flagged ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ';
    $('btnPracFlag').setAttribute('aria-pressed', String(flagged));

    renderPracticePalette();
  }


  function renderPracticePalette() {
    const answeredCnt = S.practice.items.filter((it) => isItemFullyAnswered(it, S.practice.answers[it.q.id])).length;
    $('pracPaletteStat').textContent = `${answeredCnt}/${S.practice.items.length} đã làm`;

    palette().renderPalette($('pracPalette'), {
      items: S.practice.items,
      currentIndex: S.practice.index,
      answers: S.practice.answers,
      flagged: S.practice.flagged,
      instant: S.practice.instant,
      submitted: S.practice.submitted,
      isExamGrid: false,
      sections: null,
      onSelect: (i) => {
        S.practice.index = i;
        renderPracticeCurrent();
        storage().saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      }
    });
  }


  window.Zincate.register('Features.practice.ui', {
    initFilterOptions,
    populateSubFilter,
    updatePracticeMatchCount,
    renderPracticeCurrent,
    renderPracticePalette
  });
})();

/* ==========================================================================
   Zincate Feature — Practice Business Logic Engine
   Filtering, smart weighted selection, cluster grouping, answer handling & batch grading.
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, el, announceSR } = window.Zincate.Utils.dom;
  const { formatScore, stripVietnamese } = window.Zincate.Utils.format;
  const { createFreshSeed, mulberry32, shuffle, weightedOrder, buildSessionItem } = window.Zincate.Utils.random;
  const {
    isTrueFalseItem, isPassageItem, getItemCommandCount, getItemAnsweredCommandCount,
    getClusterSiblings, isClusterComplete, isItemFullyAnswered, getItemCorrectCommandCount,
    calcItemScore, getItemMaxScore, getSubLabel, getTagLabel
  } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const modal = () => window.Zincate.Components.modal;
  const toast = () => window.Zincate.Components.toast;
  const practiceUi = () => window.Zincate.Features.practice.ui;

  function matchesSearchQuery(q, normQuery) {
    if (!normQuery) return true;
    const parts = [
      q.id,
      q.question,
      q.prompt,
      q.context,
      q.passage,
      q.clusterTitle,
      q.explanation
    ];
    if (Array.isArray(q.options)) parts.push(q.options.join(' '));
    if (Array.isArray(q.statements)) parts.push(q.statements.map((st) => st.text || '').join(' '));
    return stripVietnamese(parts.filter(Boolean).join(' ')).includes(normQuery);
  }

  function getFilteredPracticeQuestions() {
    if (!S.activeBank) return [];
    const topicVal = $('filterTopic').value;
    const subVal = $('filterSub').value;
    const typeVal = $('filterType') ? $('filterType').value : 'all';
    const diffVal = $('filterDifficulty').value;
    const cogVal = $('filterCognitive') ? $('filterCognitive').value : 'all';
    const tagVal = $('filterTag').value;
    const statusVal = $('filterStatus').value;
    const searchEl = $('filterSearch');
    const normQuery = searchEl ? stripVietnamese(searchEl.value.trim()) : '';

    return S.activeBank.allQuestions.filter((q) => {
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      if (subVal !== 'all') {
        const [tId, sKey] = subVal.split('::');
        if (q.topic !== tId || q.sub !== sKey) return false;
      }
      if (typeVal !== 'all' && q.type !== typeVal) return false;
      if (diffVal !== 'all' && String(q.difficulty) !== diffVal) return false;
      if (cogVal !== 'all' && q.cognitiveLevel !== cogVal) return false;
      if (tagVal !== 'all' && q.tag !== tagVal) return false;
      if (statusVal === 'unanswered' && S.subjectState.progress[q.id]) return false;
      if (statusVal === 'wrong' && !S.subjectState.wrongPool.includes(q.id)) return false;
      if (statusVal === 'starred' && !S.subjectState.starred.includes(q.id)) return false;
      if (!matchesSearchQuery(q, normQuery)) return false;
      return true;
    });
  }


  function getQuestionCorrectCount(prog) {
    if (!prog) return 0;
    if (typeof prog.correctCount === 'number') return Math.max(0, prog.correctCount);
    return Math.max(0, (prog.attempts || 0) - (prog.wrongCount || 0));
  }

  function groupPracticeUnits(list) {
    const units = [];
    const clusterBucket = new Map();
    list.forEach((q) => {
      if (q.clusterId) {
        if (!clusterBucket.has(q.clusterId)) {
          const arr = [];
          clusterBucket.set(q.clusterId, arr);
          units.push({ isCluster: true, clusterId: q.clusterId, items: arr });
        }
        clusterBucket.get(q.clusterId).push(q);
      } else {
        units.push({ isCluster: false, clusterId: null, items: [q] });
      }
    });
    units.forEach((u) => {
      if (u.isCluster) {
        u.items.sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
      }
    });
    return units;
  }

  // Group passage clusters together so shuffling never tears a cluster apart
  function orderPracticeListKeepingClusters(list, shouldShuffle, rng = Math.random) {
    const units = groupPracticeUnits(list);
    const orderedUnits = shouldShuffle ? shuffle(units, rng) : units;
    const flat = [];
    orderedUnits.forEach((u) => {
      flat.push(...u.items);
    });
    return flat;
  }

  function sliceUnitsToLimit(units, limit) {
    const picked = [];
    let total = 0;
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (total + u.items.length <= limit) {
        picked.push(u);
        total += u.items.length;
        if (total >= limit) break;
      }
    }
    if (!picked.length && units.length) {
      picked.push(units[0]);
    }
    const flat = [];
    picked.forEach((u) => {
      flat.push(...u.items);
    });
    return flat;
  }

  function calcPracticeQuestionWeight(q, now) {
    const prog = S.subjectState.progress[q.id];
    const inWrongPool = S.subjectState.wrongPool.includes(q.id);
    if (!prog) return 0.85;
    const daysSince = prog.updatedAt ? Math.max(0, (now - prog.updatedAt) / 86400000) : 0;
    if (inWrongPool || prog.isCorrect === false) {
      return 1.0 + Math.min(0.4, (prog.wrongCount || 1) * 0.1) + Math.min(0.25, daysSince * 0.03);
    }
    const cc = Math.max(1, getQuestionCorrectCount(prog));
    const base = Math.max(0.05, 0.25 / (1 + cc));
    const timeRecovery = Math.min(0.12, daysSince * 0.008);
    return base + timeRecovery;
  }

  function calcPracticeUnitWeight(unit, now) {
    const ws = unit.items.map((q) => calcPracticeQuestionWeight(q, now));
    if (ws.length === 1) return ws[0];
    let sum = 0;
    let max = ws[0];
    for (let i = 0; i < ws.length; i++) {
      sum += ws[i];
      if (ws[i] > max) max = ws[i];
    }
    const avg = sum / ws.length;
    return 0.5 * avg + 0.5 * max;
  }

  function selectSmartPracticeQuestions(list, limit, rng) {
    const units = groupPracticeUnits(list).map((u) => ({
      ...u,
      unseenCount: u.items.filter((q) => !S.subjectState.progress[q.id]).length
    }));
    if (limit >= list.length) {
      const flatAll = [];
      shuffle(units, rng).forEach((u) => {
        flatAll.push(...u.items);
      });
      return flatAll;
    }

    const totalUnseen = list.filter((q) => !S.subjectState.progress[q.id]).length;
    const minNewTarget = Math.min(15, limit, totalUnseen);

    const pickedUnits = [];
    const pickedSet = new Set();
    let pickedTotalCount = 0;
    let pickedNewCount = 0;

    // Step 1: Guarantee at least minNewTarget unseen questions (keeping clusters intact)
    if (minNewTarget > 0) {
      const unseenUnits = shuffle(units.filter((u) => u.unseenCount > 0), rng);
      for (let i = 0; i < unseenUnits.length; i++) {
        if (pickedNewCount >= minNewTarget) break;
        const u = unseenUnits[i];
        if (pickedTotalCount + u.items.length > limit) continue;
        pickedUnits.push(u);
        pickedSet.add(u);
        pickedTotalCount += u.items.length;
        pickedNewCount += u.unseenCount;
      }
      if (!pickedUnits.length && unseenUnits.length) {
        const u = unseenUnits[0];
        pickedUnits.push(u);
        pickedSet.add(u);
        pickedTotalCount += u.items.length;
        pickedNewCount += u.unseenCount;
      }
    }

    // Step 2: Fill remaining slots with weighted random sampling (down-weighting mastered items)
    if (pickedTotalCount < limit) {
      const now = Date.now();
      const remaining = units.filter((u) => !pickedSet.has(u));
      const weighted = weightedOrder(remaining, (u) => calcPracticeUnitWeight(u, now), rng);
      for (let i = 0; i < weighted.length; i++) {
        if (pickedTotalCount >= limit) break;
        const u = weighted[i];
        if (pickedTotalCount + u.items.length > limit) continue;
        pickedUnits.push(u);
        pickedSet.add(u);
        pickedTotalCount += u.items.length;
        pickedNewCount += u.unseenCount;
      }
      if (!pickedUnits.length && weighted.length) {
        pickedUnits.push(weighted[0]);
      }
    }

    // Step 3: Interleave picked units naturally and flatten
    const finalUnits = shuffle(pickedUnits, rng);
    const flat = [];
    finalUnits.forEach((u) => {
      flat.push(...u.items);
    });
    return flat;
  }

  function startPracticeSession(customQuestions, customTitle) {
    let list = customQuestions ? customQuestions.slice() : getFilteredPracticeQuestions();
    if (!list.length) {
      toast().showToast('Không có câu hỏi nào phù hợp bộ lọc. Hãy thử điều chỉnh lại!');
      return;
    }

    const shouldShuffle = $('chkShufflePractice').checked;
    const practiceRng = mulberry32(createFreshSeed(false));
    const statusVal = $('filterStatus') ? $('filterStatus').value : 'all';
    const limitVal = $('filterLimit') ? $('filterLimit').value : 'all';

    if (customQuestions) {
      list = orderPracticeListKeepingClusters(list, shouldShuffle, practiceRng);
    } else if (statusVal === 'all' && shouldShuffle) {
      const limit = limitVal === 'all'
        ? list.length
        : Math.min(parseInt(limitVal, 10) || list.length, list.length);
      list = selectSmartPracticeQuestions(list, limit, practiceRng);
    } else {
      const units = groupPracticeUnits(list);
      const orderedUnits = shouldShuffle ? shuffle(units, practiceRng) : units;
      if (limitVal !== 'all') {
        const limit = Math.min(parseInt(limitVal, 10) || list.length, list.length);
        list = sliceUnitsToLimit(orderedUnits, limit);
      } else {
        const flat = [];
        orderedUnits.forEach((u) => {
          flat.push(...u.items);
        });
        list = flat;
      }
    }

    S.practice.active = true;
    S.practice.items = list.map((q) => buildSessionItem(q, shouldShuffle, practiceRng));
    S.practice.index = 0;
    S.practice.answers = {};
    S.practice.flagged = new Set();
    S.practice.instant = $('chkInstantFeedback').checked;
    S.practice.submitted = false;
    S.practice.title = customTitle || buildPracticeTitle();

    $('practiceFilterPanel').hidden = true;
    $('practiceWorkspace').hidden = false;
    $('pracSummaryBanner').hidden = true;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('pracQuestionStage'));
    }
    practiceUi().renderPracticeCurrent();
    storage().saveSessionDrafts();

    const newCount = list.filter((q) => !S.subjectState.progress[q.id]).length;
    const reviewCount = list.length - newCount;
    if (newCount > 0 && reviewCount > 0) {
      toast().showToast(`Bắt đầu phiên ${list.length} câu (${newCount} câu mới, ${reviewCount} câu ôn lại)`);
    } else if (newCount > 0) {
      toast().showToast(`Bắt đầu phiên ${list.length} câu (${newCount} câu mới)`);
    } else {
      toast().showToast(`Bắt đầu phiên ${list.length} câu (${reviewCount} câu ôn lại)`);
    }
  }

  function buildPracticeTitle() {
    const topicVal = $('filterTopic').value;
    const subVal = $('filterSub').value;
    if (subVal !== 'all') {
      const [tId, sKey] = subVal.split('::');
      const t = S.activeBank && S.activeBank.topicMap.get(tId);
      return t ? `${t.code} — ${getSubLabel(tId, sKey)}` : 'Luyện tập';
    }
    if (topicVal === 'all') return 'Luyện tập tổng hợp';
    const t = S.activeBank && S.activeBank.topicMap.get(topicVal);
    return t ? `${t.code} — ${t.shortTitle}` : 'Luyện tập';
  }


  function handlePracticeChooseMcq(displayIdx, targetIndex) {
    const useIdx = typeof targetIndex === 'number' ? targetIndex : S.practice.index;
    const item = S.practice.items[useIdx];
    if (!item || isTrueFalseItem(item) || S.practice.submitted) return;

    S.practice.index = useIdx;

    if (isPassageItem(item)) {
      if (S.practice.instant && isClusterComplete(S.practice.items, item.q.clusterId, S.practice.answers)) return;
      S.practice.answers[item.q.id] = displayIdx;

      const siblings = getClusterSiblings(S.practice.items, item.q.clusterId);
      const answeredInCluster = siblings.filter(({ it }) => typeof S.practice.answers[it.q.id] === 'number').length;

      const clusterJustDone = S.practice.instant && answeredInCluster === siblings.length;
      if (clusterJustDone) {
        let clusterRight = 0;
        siblings.forEach(({ it }) => {
          const ans = S.practice.answers[it.q.id];
          storage().recordAnswer(it, ans);
          if (ans === it.correctIdx) clusterRight++;
        });
        announceSR(`Đã hoàn thành cả ${siblings.length} câu trong chùm! Đạt ${clusterRight} trên ${siblings.length} câu đúng.`);
      } else {
        announceSR(`Đã chọn phương án ${LETTERS[displayIdx]} cho câu ${useIdx + 1} (${answeredInCluster} trên ${siblings.length} câu trong chùm).`);
      }
      practiceUi().renderPracticeCurrent(clusterJustDone ? { justAnsweredMcqIdx: displayIdx, justAnsweredCluster: true } : null);
      storage().saveSessionDrafts();
      return;
    }

    if (S.practice.instant && typeof S.practice.answers[item.q.id] === 'number') return;

    S.practice.answers[item.q.id] = displayIdx;
    if (S.practice.instant) {
      storage().recordAnswer(item, displayIdx);
      const isRight = displayIdx === item.correctIdx;
      announceSR(isRight
        ? `Bạn chọn ${LETTERS[displayIdx]}. Chính xác!`
        : `Bạn chọn ${LETTERS[displayIdx]}. Chưa đúng, đáp án đúng là ${LETTERS[item.correctIdx]}.`);
    } else {
      announceSR(`Đã chọn phương án ${LETTERS[displayIdx]} cho câu ${useIdx + 1}`);
    }
    practiceUi().renderPracticeCurrent(S.practice.instant ? { justAnsweredMcqIdx: displayIdx } : null);
    storage().saveSessionDrafts();
  }

  function handlePracticeChooseTF(stKey, boolVal) {
    const item = S.practice.items[S.practice.index];
    if (!item || !isTrueFalseItem(item) || S.practice.submitted) return;
    const prev = (S.practice.answers[item.q.id] && typeof S.practice.answers[item.q.id] === 'object')
      ? { ...S.practice.answers[item.q.id] }
      : {};
    if (S.practice.instant && isItemFullyAnswered(item, prev)) return;

    prev[stKey] = boolVal;
    S.practice.answers[item.q.id] = prev;

    const totalCmds = getItemCommandCount(item);
    const answeredCmds = getItemAnsweredCommandCount(item, prev);

    const tfJustDone = S.practice.instant && answeredCmds === totalCmds;
    if (tfJustDone) {
      storage().recordAnswer(item, prev);
      const rightCmds = getItemCorrectCommandCount(item, prev);
      announceSR(`Đã hoàn thành đủ ${totalCmds} ý! Đạt ${rightCmds} trên ${totalCmds} lệnh đúng.`);
    } else {
      announceSR(`Ý ${stKey}: đã chọn ${boolVal ? 'Đúng' : 'Sai'} (${answeredCmds} trên ${totalCmds} ý).`);
    }

    practiceUi().renderPracticeCurrent(tfJustDone ? { justAnsweredTF: { key: stKey, val: boolVal } } : null);
    storage().saveSessionDrafts();
  }

  function requestSubmitPracticeBatch() {
    if (S.practice.submitted) return;
    modal().openSubmitCheckDialog({
      modeTitle: 'Nộp phiên luyện tập & chấm điểm',
      items: S.practice.items,
      answers: S.practice.answers,
      flagged: S.practice.flagged,
      onJump: (idx) => {
        S.practice.index = idx;
        practiceUi().renderPracticeCurrent();
        storage().saveSessionDrafts();
      },
      onConfirm: finalizePracticeBatch
    });
  }

  function finalizePracticeBatch() {
    S.practice.submitted = true;
    let rightUnits = 0;
    let totalUnits = 0;
    let answeredItems = 0;

    S.practice.items.forEach((item) => {
      const ans = S.practice.answers[item.q.id];
      const uCount = getItemCommandCount(item);
      totalUnits += uCount;
      if (getItemAnsweredCommandCount(item, ans) > 0) {
        answeredItems++;
        storage().recordAnswer(item, ans);
        rightUnits += getItemCorrectCommandCount(item, ans);
      }
    });

    const totalItems = S.practice.items.length;
    const pct = totalUnits ? Math.round((rightUnits / totalUnits) * 100) : 0;
    const unitLabel = S.activeSubject ? S.activeSubject.examConfig.unitLabel : 'câu';
    const banner = $('pracSummaryBanner');
    banner.hidden = false;
    banner.textContent = '';

    const left = el('div');
    left.appendChild(el('strong', '', `Kết quả phiên luyện tập: ${rightUnits} / ${totalUnits} ${unitLabel} đúng (${pct}%)`));
    left.appendChild(el('div', 'muted', `Đã trả lời ${answeredItems}/${totalItems} câu. Nhấn từng số câu ở bảng bên để xem giải thích & nguồn trích dẫn.`));

    const newBtn = el('button', 'btn btn-primary btn-sm', 'Luyện phiên mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      S.practice.active = false;
      router().updateMainSplitContainer(false);
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      practiceUi().updatePracticeMatchCount();
      storage().saveSessionDrafts();
    });

    banner.append(left, newBtn);
    practiceUi().renderPracticeCurrent();
    storage().saveSessionDrafts();
    toast().showToast(`Đã nộp phiên luyện tập: ${rightUnits}/${totalUnits} ${unitLabel} đúng!`);
    try {
      window.dispatchEvent(new CustomEvent('zincate:assessment-completed', {
        detail: { source: 'practice-batch', pct }
      }));
    } catch (e) { /* ignore */ }
  }


  window.Zincate.register('Features.practice.engine', {
    getFilteredPracticeQuestions,
    getQuestionCorrectCount,
    groupPracticeUnits,
    orderPracticeListKeepingClusters,
    sliceUnitsToLimit,
    calcPracticeQuestionWeight,
    calcPracticeUnitWeight,
    selectSmartPracticeQuestions,
    buildPracticeTitle,
    startPracticeSession,
    handlePracticeChooseMcq,
    handlePracticeChooseTF,
    requestSubmitPracticeBatch,
    finalizePracticeBatch
  });
})();

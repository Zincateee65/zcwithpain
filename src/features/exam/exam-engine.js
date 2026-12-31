/* ==========================================================================
   Zincate Feature — Mock Exam Business Logic Engine
   Matrix-weighted exam generator, recency/mastery balancing, countdown timer & grading.
   ========================================================================== */
(function () {
  'use strict';

  const { MAX_RECENT_EXAM_IDS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, announceSR } = window.Zincate.Utils.dom;
  const { formatScore, formatTime } = window.Zincate.Utils.format;
  const { createFreshSeed, mulberry32, shuffle, weightedOrder, weightedSampleWithoutReplacement, buildSessionItem } = window.Zincate.Utils.random;
  const { isTrueFalseItem, getItemCommandCount, getItemAnsweredCommandCount, getItemCorrectCommandCount, isItemFullyAnswered, getItemMaxScore, calcItemScore } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const modal = () => window.Zincate.Components.modal;
  const toast = () => window.Zincate.Components.toast;
  const examUi = () => window.Zincate.Features.exam.ui;
  const practiceEngine = () => window.Zincate.Features.practice.engine;

  function pauseExamTimer() {
    if (S.exam.timerId) {
      clearInterval(S.exam.timerId);
      S.exam.timerId = null;
      storage().saveSessionDrafts();
    }
  }


  function recordRecentExamIds(pickedQuestions) {
    if (S.isPreviewMode || !S.activeSubjectId || !Array.isArray(pickedQuestions) || !pickedQuestions.length) return;
    const newIds = [];
    const seen = new Set();
    pickedQuestions.forEach((q) => {
      if (!q) return;
      if (q.id && !seen.has(q.id)) {
        seen.add(q.id);
        newIds.push(q.id);
      }
      if (q.clusterId && !seen.has(q.clusterId)) {
        seen.add(q.clusterId);
        newIds.push(q.clusterId);
      }
    });
    const prev = Array.isArray(S.subjectState.recentExamIds) ? S.subjectState.recentExamIds : [];
    const merged = prev.filter((id) => !seen.has(id)).concat(newIds);
    S.subjectState.recentExamIds = merged.slice(-MAX_RECENT_EXAM_IDS);
    storage().saveSubjectState(S.activeSubjectId, S.subjectState);
  }

  function buildExamSelectionContext(rng) {
    const recentIds = Array.isArray(S.subjectState.recentExamIds) ? S.subjectState.recentExamIds : [];
    const recentLen = recentIds.length;
    const recentPosMap = new Map();
    for (let i = 0; i < recentLen; i++) {
      recentPosMap.set(recentIds[i], i);
    }

    const cfg = S.activeSubject && S.activeSubject.examConfig ? S.activeSubject.examConfig : {};
    const parts = Array.isArray(cfg.parts) ? cfg.parts : [];
    const clusterIdSlots = parts.reduce(
      (sum, part) => sum + (part.type === 'passage_cluster' ? (part.clusterCount || 1) : 0),
      0
    );
    const examSpan = Math.max(10, (cfg.totalItems || 40) + clusterIdSlots);

    function recencyMultiplier(pos, isCluster) {
      if (pos === undefined || pos < 0) return 1.0;
      const examsAgo = Math.floor((recentLen - 1 - pos) / examSpan);
      if (isCluster) {
        if (examsAgo === 0) return 0.02;
        if (examsAgo === 1) return 0.12;
        if (examsAgo === 2) return 0.35;
        return 0.60;
      }
      if (examsAgo === 0) return 0.05;
      if (examsAgo === 1) return 0.15;
      if (examsAgo === 2) return 0.35;
      return 0.60;
    }

    function masteryMultiplier(q) {
      const prog = S.subjectState.progress[q.id];
      if (!prog) return 1.15;
      if (S.subjectState.wrongPool.includes(q.id) || prog.isCorrect === false) return 1.25;
      const cc = Math.max(1, practiceEngine().getQuestionCorrectCount(prog));
      return Math.max(0.35, 1.0 / (1 + 0.35 * (cc - 1)));
    }

    function getQuestionWeight(q) {
      return Math.max(0.01, recencyMultiplier(recentPosMap.get(q.id), false) * masteryMultiplier(q));
    }

    function getClusterWeight(cl) {
      const clQs = S.activeBank ? S.activeBank.allQuestions.filter((q) => q.clusterId === cl.id) : [];
      let maxPos = recentPosMap.has(cl.id) ? recentPosMap.get(cl.id) : -1;
      let masterySum = 0;
      clQs.forEach((q) => {
        const qp = recentPosMap.get(q.id);
        if (qp !== undefined && qp > maxPos) maxPos = qp;
        masterySum += masteryMultiplier(q);
      });
      const avgMastery = clQs.length ? (masterySum / clQs.length) : 1.0;
      return Math.max(0.005, recencyMultiplier(maxPos, true) * avgMastery);
    }

    return {
      rng,
      getQuestionWeight,
      getClusterWeight
    };
  }

  function pickRoundRobinBySub(candidates, subKeys, targetCount, usedIds, examCtx) {
    const picked = [];
    if (targetCount <= 0 || !candidates.length) return picked;

    const rng = (examCtx && typeof examCtx.rng === 'function') ? examCtx.rng : Math.random;
    const buckets = new Map();
    subKeys.forEach((k) => buckets.set(k, []));
    candidates.forEach((q) => {
      if (usedIds.has(q.id)) return;
      if (!buckets.has(q.sub)) buckets.set(q.sub, []);
      buckets.get(q.sub).push(q);
    });

    // Order each bucket so arr.pop() yields highest-weight (fresh / non-recent) questions first
    buckets.forEach((arr, key) => {
      if (!arr.length) return;
      if (examCtx && typeof examCtx.getQuestionWeight === 'function') {
        buckets.set(key, weightedOrder(arr, examCtx.getQuestionWeight, rng).reverse());
      } else {
        buckets.set(key, shuffle(arr, rng));
      }
    });

    const order = shuffle(Array.from(buckets.keys()), rng);
    let madeProgress = true;
    while (picked.length < targetCount && madeProgress) {
      madeProgress = false;
      for (const sKey of order) {
        if (picked.length >= targetCount) break;
        const arr = buckets.get(sKey);
        if (arr && arr.length > 0) {
          const q = arr.pop();
          if (!usedIds.has(q.id)) {
            usedIds.add(q.id);
            picked.push(q);
            madeProgress = true;
          }
        }
      }
    }
    return picked;
  }

  function pickMcqsForTopic(topic, count, mixMode, usedIds, examCtx) {
    const pool = topic.questions.filter((q) => q.type === 'mcq');
    const subKeys = Object.keys(topic.subs || {});
    const quotasMap = S.activeSubject && S.activeSubject.examConfig && S.activeSubject.examConfig.diffQuotas;

    if (mixMode === 'random') {
      return pickRoundRobinBySub(pool, subKeys, count, usedIds, examCtx);
    }

    const qm = quotasMap && quotasMap[mixMode] && quotasMap[mixMode][topic.id];
    const n1 = qm ? qm[1] : (mixMode === 'hard' ? 0 : Math.round(count * 0.3));
    const n3 = qm ? qm[3] : (mixMode === 'hard' ? Math.round(count * 0.4) : Math.round(count * 0.2));
    const n2 = qm ? qm[2] : Math.max(0, count - n1 - n3);

    const d1 = pool.filter((q) => q.difficulty === 1);
    const d2 = pool.filter((q) => q.difficulty === 2);
    const d3 = pool.filter((q) => q.difficulty === 3);

    const chosen = [
      ...pickRoundRobinBySub(d1, subKeys, n1, usedIds, examCtx),
      ...pickRoundRobinBySub(d2, subKeys, n2, usedIds, examCtx),
      ...pickRoundRobinBySub(d3, subKeys, n3, usedIds, examCtx)
    ];

    if (chosen.length < count) {
      chosen.push(...pickRoundRobinBySub(pool, subKeys, count - chosen.length, usedIds, examCtx));
    }
    return chosen;
  }

  function randomIntInclusive(min, max, rng) {
    const lo = Math.ceil(min);
    const hi = Math.floor(max);
    if (hi <= lo) return lo;
    const r = typeof rng === 'function' ? rng() : Math.random();
    return lo + Math.floor(r * (hi - lo + 1));
  }

  function allocateDifficultyCounts(count, ratios, rng) {
    const result = { 1: 0, 2: 0, 3: 0 };
    if (count <= 0) return result;
    const safeRatios = [
      Math.max(0, ratios[0] || 0),
      Math.max(0, ratios[1] || 0),
      Math.max(0, ratios[2] || 0)
    ];
    const sumR = safeRatios[0] + safeRatios[1] + safeRatios[2];
    const norm = sumR > 0 ? safeRatios.map((x) => x / sumR) : [1 / 3, 1 / 3, 1 / 3];
    const exact = norm.map((x) => x * count);
    const floors = exact.map((x) => Math.floor(x));
    result[1] = floors[0];
    result[2] = floors[1];
    result[3] = floors[2];
    let rem = count - (floors[0] + floors[1] + floors[2]);
    if (rem > 0) {
      const rfn = typeof rng === 'function' ? rng : Math.random;
      const fracEntries = [1, 2, 3]
        .filter((d) => norm[d - 1] > 0)
        .map((d) => ({ d, score: (exact[d - 1] - floors[d - 1]) + rfn() * 0.35 }))
        .sort((a, b) => b.score - a.score);
      for (let i = 0; i < rem && fracEntries.length > 0; i++) {
        result[fracEntries[i % fracEntries.length].d]++;
      }
    }
    return result;
  }

  function pickMcqsForDynamicSub(pool, count, mixMode, isFocus, disallowVd, usedIds, examCtx, rng) {
    if (count <= 0 || !pool.length) return [];
    const avail = pool.filter((q) => !usedIds.has(q.id) && (!disallowVd || q.difficulty !== 3));
    if (!avail.length) return [];

    let picked = [];
    if (mixMode === 'random') {
      picked = weightedSampleWithoutReplacement(avail, count, examCtx.getQuestionWeight, rng);
    } else {
      let ratios;
      if (disallowVd) {
        ratios = mixMode === 'hard' ? [0.25, 0.75, 0] : [0.55, 0.45, 0];
      } else if (!isFocus) {
        ratios = mixMode === 'hard' ? [0.15, 0.55, 0.30] : [0.45, 0.45, 0.10];
      } else {
        ratios = mixMode === 'hard' ? [0.0, 0.35, 0.65] : [0.15, 0.50, 0.35];
      }
      const quotas = allocateDifficultyCounts(count, ratios, rng);
      const localUsed = new Set();
      [1, 2, 3].forEach((d) => {
        if (quotas[d] <= 0) return;
        const bucket = avail.filter((q) => q.difficulty === d && !localUsed.has(q.id));
        weightedSampleWithoutReplacement(bucket, quotas[d], examCtx.getQuestionWeight, rng).forEach((q) => {
          localUsed.add(q.id);
          picked.push(q);
        });
      });
      if (picked.length < count) {
        const rest = avail.filter((q) => !localUsed.has(q.id));
        const orderedRest = mixMode === 'hard'
          ? [3, 2, 1].flatMap((d) => weightedSampleWithoutReplacement(rest.filter((q) => q.difficulty === d), rest.length, examCtx.getQuestionWeight, rng))
          : weightedSampleWithoutReplacement(rest, count - picked.length, examCtx.getQuestionWeight, rng);
        orderedRest.slice(0, count - picked.length).forEach((q) => {
          localUsed.add(q.id);
          picked.push(q);
        });
      }
    }

    picked.forEach((q) => usedIds.add(q.id));
    return picked;
  }

  function computeDynamicSubQuotas(dm, totalTarget, rng) {
    const rfn = typeof rng === 'function' ? rng : Math.random;
    const nonFocus = (dm.nonFocusSubs || []).map((entry) => ({
      topic: entry.topic,
      sub: entry.sub,
      min: entry.min || 0,
      max: typeof entry.max === 'number' ? entry.max : 2,
      count: randomIntInclusive(entry.min || 0, typeof entry.max === 'number' ? entry.max : 2, rfn),
      isFocus: false
    }));

    let nonFocusTotal = nonFocus.reduce((sum, item) => sum + item.count, 0);
    const maxNonFocus = typeof dm.maxNonFocusTotal === 'number' ? dm.maxNonFocusTotal : Infinity;
    while (nonFocusTotal > maxNonFocus) {
      const reducible = nonFocus.filter((item) => item.count > item.min);
      if (!reducible.length) break;
      const idx = Math.floor(rfn() * reducible.length);
      reducible[idx].count--;
      nonFocusTotal--;
    }

    const focus = (dm.focusSubs || []).map((entry) => ({
      topic: entry.topic,
      sub: entry.sub,
      min: entry.min || 0,
      max: typeof entry.max === 'number' ? entry.max : totalTarget,
      weight: typeof entry.weight === 'number' && entry.weight > 0 ? entry.weight : 1.0,
      count: entry.min || 0,
      isFocus: true
    }));

    let rem = totalTarget - nonFocusTotal - focus.reduce((sum, item) => sum + item.count, 0);
    while (rem > 0) {
      const eligible = focus.filter((item) => item.count < item.max);
      if (!eligible.length) break;
      const weightSum = eligible.reduce((sum, item) => sum + item.weight, 0);
      let pickVal = rfn() * weightSum;
      let chosen = eligible[eligible.length - 1];
      for (let i = 0; i < eligible.length; i++) {
        pickVal -= eligible[i].weight;
        if (pickVal <= 0) {
          chosen = eligible[i];
          break;
        }
      }
      chosen.count++;
      rem--;
    }

    return [...focus, ...nonFocus];
  }

  function assembleExamQuestions(mixMode, seed) {
    const cfg = S.activeSubject.examConfig;
    const parts = cfg.parts || [];
    const usedIds = new Set();
    const usedSeed = typeof seed === 'number' ? (seed >>> 0) : createFreshSeed(true);
    const rng = mulberry32(usedSeed);
    const examCtx = buildExamSelectionContext(rng);
    const dm = cfg.dynamicMatrix || null;
    const noVdSet = new Set(dm && Array.isArray(dm.noVdTopics) ? dm.noVdTopics : []);

    // Multi-part exam (e.g. COMM005: 35 MCQ + 3 TF; POLI202: 32 MCQ + 2 Passage Clusters)
    if (parts.length > 1) {
      const assembled = [];
      parts.forEach((part) => {
        if (part.type === 'mcq') {
          let partPicked = [];
          if (dm) {
            const quotas = computeDynamicSubQuotas(dm, part.count, rng);
            quotas.forEach((entry) => {
              const topicObj = S.activeBank.topicMap.get(entry.topic);
              const pool = topicObj
                ? topicObj.questions.filter((q) => q.type === 'mcq' && q.sub === entry.sub)
                : [];
              partPicked.push(
                ...pickMcqsForDynamicSub(
                  pool,
                  entry.count,
                  mixMode,
                  entry.isFocus,
                  noVdSet.has(entry.topic),
                  usedIds,
                  examCtx,
                  rng
                )
              );
            });
          } else {
            S.activeBank.topics.forEach((t) => {
              const targetMcq = typeof t.examMcqCount === 'number'
                ? t.examMcqCount
                : Math.round((t.examCount / cfg.totalCommands) * part.count);
              partPicked.push(...pickMcqsForTopic(t, targetMcq, mixMode, usedIds, examCtx));
            });
          }
          if (partPicked.length < part.count) {
            const allMcqPool = S.activeBank.allQuestions.filter(
              (q) => q.type === 'mcq' && !usedIds.has(q.id) && !(noVdSet.has(q.topic) && q.difficulty === 3)
            );
            partPicked.push(...weightedSampleWithoutReplacement(
              allMcqPool,
              part.count - partPicked.length,
              examCtx.getQuestionWeight,
              rng
            ));
          }
          partPicked = shuffle(partPicked.slice(0, part.count), rng);
          partPicked.forEach((q) => usedIds.add(q.id));
          assembled.push(...partPicked);
        } else if (part.type === 'true_false_group') {
          const tfPicked = [];
          S.activeBank.topics.forEach((t) => {
            const targetTf = typeof t.examTfCount === 'number' ? t.examTfCount : 0;
            const tfPool = t.questions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
            weightedSampleWithoutReplacement(tfPool, targetTf, examCtx.getQuestionWeight, rng).forEach((q) => {
              usedIds.add(q.id);
              tfPicked.push(q);
            });
          });
          if (tfPicked.length < part.count) {
            const restTf = S.activeBank.allQuestions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
            weightedSampleWithoutReplacement(
              restTf,
              part.count - tfPicked.length,
              examCtx.getQuestionWeight,
              rng
            ).forEach((q) => {
              usedIds.add(q.id);
              tfPicked.push(q);
            });
          }
          assembled.push(...shuffle(tfPicked.slice(0, part.count), rng));
        } else if (part.type === 'passage_cluster') {
          const allowedTopics = dm && Array.isArray(dm.allowedClusterTopics)
            ? new Set(dm.allowedClusterTopics)
            : null;
          const clusters = Array.from(S.activeBank.clusterMap.values()).filter(
            (cl) => !usedIds.has(cl.id) && (!allowedTopics || allowedTopics.has(cl.topic))
          );
          const chosenCl = weightedSampleWithoutReplacement(
            clusters,
            part.clusterCount || 1,
            examCtx.getClusterWeight,
            rng
          );
          chosenCl.forEach((cl) => {
            usedIds.add(cl.id);
            const clQs = S.activeBank.allQuestions
              .filter((q) => q.clusterId === cl.id)
              .sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
            clQs.forEach((q) => usedIds.add(q.id));
            assembled.push(...clQs);
          });
        }
      });
      return assembled;
    }

    // Standard single-part MCQ matrix (COMM004, POLI204)
    const pickedAll = [];
    S.activeBank.topics.forEach((t) => {
      pickedAll.push(...pickMcqsForTopic(t, t.examCount, mixMode, usedIds, examCtx));
    });
    return shuffle(pickedAll, rng);
  }

  function beginMockExam() {
    if (!S.activeSubject || !S.activeBank) return;
    const minutes = parseInt($('examDurationSelect').value, 10);
    const mixMode = $('examDifficultyMix').value;

    const seed = createFreshSeed(true);
    const pickedAll = assembleExamQuestions(mixMode, seed);
    if (!pickedAll.length) {
      toast().showToast('Ngân hàng câu hỏi chưa được nạp đủ để tạo đề!');
      return;
    }

    const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
    S.exam.status = 'active';
    S.exam.seed = seed;
    S.exam.examCode = examUi().isObjectivePrintAvailable() ? window.ZincateExamPdfExport.generateExamCode() : null;
    S.exam.items = pickedAll.map((q) => buildSessionItem(q, true, optRng));
    S.exam.index = 0;
    S.exam.answers = {};
    S.exam.flagged = new Set();
    S.exam.durationSec = minutes * 60;
    S.exam.remainingSec = minutes * 60;
    S.exam.startedAt = Date.now();
    S.exam.reviewFilter = 'all';
    S.exam.lastResult = null;

    recordRecentExamIds(pickedAll);

    $('examSetupView').hidden = true;
    $('examResultView').hidden = true;
    $('examActiveView').hidden = false;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('examQuestionStage'));
    }

    startExamTimer();
    examUi().renderExamCurrent();
    storage().saveSessionDrafts();
    toast().showToast(`Bắt đầu đề thi thử ${S.exam.items.length} câu (thang ${formatScore(S.activeSubject.examConfig.maxScore)}đ)!`);
    announceSR(`Đã bắt đầu đề thi thử ${S.exam.items.length} câu.`);
  }

  function startExamTimer() {
    if (S.exam.timerId) clearInterval(S.exam.timerId);
    const timerBox = $('examTimerBox');
    const display = $('examTimerDisplay');
    timerBox.classList.remove('warning');

    if (S.exam.durationSec === 0) {
      display.textContent = 'Không giới hạn';
      return;
    }

    if (S.exam.remainingSec <= 300) timerBox.classList.add('warning');
    display.textContent = formatTime(S.exam.remainingSec);

    S.exam.timerId = setInterval(() => {
      S.exam.remainingSec--;
      display.textContent = formatTime(S.exam.remainingSec);
      if (S.exam.remainingSec <= 300) timerBox.classList.add('warning');
      storage().saveSessionDrafts();

      if (S.exam.remainingSec <= 0) {
        clearInterval(S.exam.timerId);
        S.exam.timerId = null;
        modal().closeModal('confirmSubmitModal');
        toast().showToast('Hết giờ làm bài! Hệ thống tự động nộp bài.');
        finalizeMockExam();
      }
    }, 1000);
  }


  function requestFinishMockExam() {
    if (S.exam.status !== 'active') return;
    modal().openSubmitCheckDialog({
      modeTitle: 'Kiểm tra bài thi thử trước khi nộp',
      items: S.exam.items,
      answers: S.exam.answers,
      flagged: S.exam.flagged,
      onJump: (idx) => {
        S.exam.index = idx;
        examUi().renderExamCurrent();
        storage().saveSessionDrafts();
      },
      onConfirm: finalizeMockExam
    });
  }

  function finalizeMockExam() {
    if (S.exam.timerId) {
      clearInterval(S.exam.timerId);
      S.exam.timerId = null;
    }

    const cfg = S.activeSubject.examConfig;
    const durationUsedSec = S.exam.durationSec > 0
      ? Math.max(1, S.exam.durationSec - S.exam.remainingSec)
      : Math.round((Date.now() - (S.exam.startedAt || Date.now())) / 1000);

    let correctUnits = 0;
    let totalUnits = 0;
    let answeredUnits = 0;
    let totalScore = 0;
    const byTopic = {};
    const bySub = {};

    S.activeBank.topics.forEach((t) => {
      byTopic[t.id] = { topicId: t.id, correct: 0, total: 0, earnedPts: 0, maxPts: 0 };
      Object.keys(t.subs).forEach((sKey) => {
        bySub[`${t.id}::${sKey}`] = { topicId: t.id, sub: sKey, correct: 0, total: 0 };
      });
    });

    S.exam.items.forEach((item) => {
      const q = item.q;
      const ans = S.exam.answers[q.id];
      const uTotal = getItemCommandCount(item);
      const uAnswered = getItemAnsweredCommandCount(item, ans);
      const uCorrect = getItemCorrectCommandCount(item, ans);
      const itemPts = calcItemScore(item, ans, S.activeSubject);
      const itemMaxPts = getItemMaxScore(item, S.activeSubject);

      totalUnits += uTotal;
      answeredUnits += uAnswered;
      correctUnits += uCorrect;
      totalScore += itemPts;

      if (byTopic[q.topic]) {
        byTopic[q.topic].total += uTotal;
        byTopic[q.topic].correct += uCorrect;
        byTopic[q.topic].earnedPts = Math.round((byTopic[q.topic].earnedPts + itemPts) * 100) / 100;
        byTopic[q.topic].maxPts = Math.round((byTopic[q.topic].maxPts + itemMaxPts) * 100) / 100;
      }
      const subKey = `${q.topic}::${q.sub}`;
      if (bySub[subKey]) {
        bySub[subKey].total += uTotal;
        bySub[subKey].correct += uCorrect;
      }

      if (uAnswered > 0) {
        storage().recordAnswer(item, ans);
      } else if (!S.subjectState.wrongPool.includes(q.id)) {
        S.subjectState.wrongPool.push(q.id);
      }
    });

    const score = Math.round(totalScore * 100) / 100;
    const result = {
      date: Date.now(),
      score,
      correctCount: correctUnits,
      answeredCount: answeredUnits,
      total: totalUnits,
      totalItems: S.exam.items.length,
      unitLabel: cfg.unitLabel,
      durationUsedSec,
      breakdown: Object.values(byTopic),
      subBreakdown: Object.values(bySub).filter((s) => s.total > 0)
    };

    S.subjectState.examHistory.unshift(result);
    if (S.subjectState.examHistory.length > 30) S.subjectState.examHistory = S.subjectState.examHistory.slice(0, 30);
    storage().saveSubjectState(S.activeSubjectId, S.subjectState);
    router().updateNavBadge();

    S.exam.status = 'result';
    S.exam.lastResult = result;
    storage().saveSessionDrafts();
    router().updateMainSplitContainer(false);
    examUi().renderExamResult();
    window.scrollTo({ top: 0 });
    announceSR(`Đã nộp bài thi thử. Đạt ${formatScore(score)} trên ${formatScore(cfg.maxScore)} điểm.`);
    try {
      window.dispatchEvent(new CustomEvent('zincate:assessment-completed', {
        detail: { source: 'mock-exam', score }
      }));
    } catch (e) { /* ignore */ }
  }


  window.Zincate.register('Features.exam.engine', {
    pauseExamTimer,
    recordRecentExamIds,
    buildExamSelectionContext,
    pickRoundRobinBySub,
    pickMcqsForTopic,
    assembleExamQuestions,
    beginMockExam,
    startExamTimer,
    requestFinishMockExam,
    finalizeMockExam
  });
})();

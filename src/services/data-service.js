/* ==========================================================================
   Zincate Data Service
   Subject registry, question-bank normalizer, item predicates & scoring math.
   ========================================================================== */
(function () {
  'use strict';

  const { TF_KEYS } = window.Zincate.Config;
  const S = window.Zincate.State;

  const SUBJECTS = Array.isArray(window.QUIZ_SUBJECTS) ? window.QUIZ_SUBJECTS : [];
  const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));
  const BANK_CACHE = new Map();
  const LOADED_SCRIPTS = new Map();
  const LOADED_SUBJECTS = new Set();
  const SUBJECT_LOAD_PROMISES = new Map();

  function loadScriptOnce(src) {
    if (LOADED_SCRIPTS.has(src)) return LOADED_SCRIPTS.get(src);
    const p = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve(src);
      s.onerror = () => {
        LOADED_SCRIPTS.delete(src);
        s.remove();
        reject(new Error(`Failed to load script: ${src}`));
      };
      document.head.appendChild(s);
    });
    LOADED_SCRIPTS.set(src, p);
    return p;
  }

  function isSubjectDataLoaded(subjectId) {
    if (LOADED_SUBJECTS.has(subjectId)) return true;
    const subject = SUBJECT_MAP.get(subjectId);
    if (!subject) return false;
    if (isEssaySubject(subject)) {
      const d = window.QUIZ_DATA && window.QUIZ_DATA[subject.id];
      return Boolean(d && Array.isArray(d.theory) && d.theory.length > 0);
    }
    if (isMathProofSubject(subject)) {
      const d = window.QUIZ_DATA && window.QUIZ_DATA[subject.id];
      return Boolean(
        d &&
        Array.isArray(d.concepts) && d.concepts.length > 0 &&
        Array.isArray(d.calcExercises) && d.calcExercises.length > 0 &&
        Array.isArray(d.proofExercises) && d.proofExercises.length > 0
      );
    }
    return collectRawSubjectItems(subject).length > 0;
  }

  function ensureSubjectDataLoaded(subjectId) {
    const subject = SUBJECT_MAP.get(subjectId);
    if (!subject) return Promise.resolve(false);
    if (isSubjectDataLoaded(subjectId)) {
      LOADED_SUBJECTS.add(subjectId);
      return Promise.resolve(true);
    }
    if (SUBJECT_LOAD_PROMISES.has(subjectId)) {
      return SUBJECT_LOAD_PROMISES.get(subjectId);
    }
    if (!Array.isArray(subject.dataScripts) || !subject.dataScripts.length) {
      return Promise.resolve(false);
    }
    const loadPromise = Promise.all(subject.dataScripts.map(loadScriptOnce))
      .then(() => {
        LOADED_SUBJECTS.add(subjectId);
        BANK_CACHE.delete(subjectId);
        return true;
      })
      .catch((err) => {
        SUBJECT_LOAD_PROMISES.delete(subjectId);
        throw err;
      });
    SUBJECT_LOAD_PROMISES.set(subjectId, loadPromise);
    return loadPromise;
  }

  function collectRawSubjectItems(subject) {
    const raw = [];
    const dataBucket = window.QUIZ_DATA && window.QUIZ_DATA[subject.id];
    if (Array.isArray(dataBucket)) {
      raw.push(...dataBucket);
    } else if (dataBucket && typeof dataBucket === 'object') {
      subject.topics.forEach((t) => {
        if (Array.isArray(dataBucket[t.id])) {
          dataBucket[t.id].forEach((q) => raw.push({ ...q, topic: q.topic || t.id }));
        }
      });
    }

    if (!raw.length) {
      subject.topics.forEach((t) => {
        if (t.globalVar && Array.isArray(window[t.globalVar])) {
          window[t.globalVar].forEach((q) => raw.push({ ...q, topic: t.id }));
        }
      });
    }
    return raw;
  }

  function normalizeQuestionList(rawList, subject) {
    const items = [];
    const qMap = new Map();
    const clusterMap = new Map();
    const topicBuckets = new Map();
    subject.topics.forEach((t) => topicBuckets.set(t.id, []));

    rawList.forEach((entry) => {
      if (!entry || !entry.id) return;
      if (entry.type === 'passage_cluster' && Array.isArray(entry.questions)) {
        const clusterObj = {
          ...entry,
          type: 'passage_cluster',
          topic: entry.topic || (subject.topics[0] && subject.topics[0].id) || 'chuong1',
          topics: Array.isArray(entry.topics) && entry.topics.length ? entry.topics : [entry.topic || 'chuong1']
        };
        clusterMap.set(clusterObj.id, clusterObj);
        const totalInCluster = entry.questions.length;
        entry.questions.forEach((subQ, idx) => {
          const normalizedSub = {
            ...subQ,
            type: 'passage_mcq',
            topic: subQ.topic || clusterObj.topic,
            sub: subQ.sub || clusterObj.sub || '',
            difficulty: Number(subQ.difficulty || clusterObj.difficulty || 2),
            tag: subQ.tag || clusterObj.tag || 'chum-ngu-lieu',
            clusterId: clusterObj.id,
            clusterIndex: idx,
            clusterSize: totalInCluster,
            clusterTitle: clusterObj.title || '',
            passage: clusterObj.passage || '',
            clusterSource: clusterObj.source || '',
            clusterSourceTitle: clusterObj.sourceTitle || '',
            clusterSourceOrg: clusterObj.sourceOrg || '',
            clusterSourceDate: clusterObj.sourceDate || '',
            clusterSourceUrl: clusterObj.sourceUrl || '',
            clusterTopics: clusterObj.topics,
            takeaway: subQ.takeaway || clusterObj.takeaway || ''
          };
          items.push(normalizedSub);
          qMap.set(normalizedSub.id, normalizedSub);
          if (topicBuckets.has(normalizedSub.topic)) {
            topicBuckets.get(normalizedSub.topic).push(normalizedSub);
          }
        });
        return;
      }

      if ((entry.type === 'true_false_group' || entry.type === 'true_false') && Array.isArray(entry.statements)) {
        const normalizedTF = {
          ...entry,
          originalType: entry.type,
          type: 'true_false_group',
          prompt: entry.prompt || entry.question || 'Xác định tính Đúng hoặc Sai cho từng nhận định:',
          topic: entry.topic || (subject.topics[0] && subject.topics[0].id) || 'chuong1',
          difficulty: Number(entry.difficulty || 3),
          cognitiveLevel: entry.cognitiveLevel || 'van-dung',
          statements: entry.statements.map((st, idx) => ({
            id: st.id || st.key || TF_KEYS[idx] || String(idx + 1),
            key: st.key || st.id || TF_KEYS[idx] || String(idx + 1),
            text: st.text || '',
            answer: Boolean(st.answer),
            cognitiveLevel: st.cognitiveLevel || '',
            explanation: st.explanation || '',
            correction: st.correction || '',
            misconception: st.misconceptionTag || st.misconception || ''
          }))
        };
        items.push(normalizedTF);
        qMap.set(normalizedTF.id, normalizedTF);
        if (topicBuckets.has(normalizedTF.topic)) {
          topicBuckets.get(normalizedTF.topic).push(normalizedTF);
        }
        return;
      }

      // Default: MCQ
      const normalizedMcq = {
        ...entry,
        type: 'mcq',
        topic: entry.topic || (subject.topics[0] && subject.topics[0].id) || 'chuong1',
        difficulty: Number(entry.difficulty || 1),
        cognitiveLevel: entry.cognitiveLevel || (entry.difficulty === 1 ? 'nhan-biet' : (entry.difficulty === 2 ? 'thong-hieu' : 'van-dung')),
        optionRationales: Array.isArray(entry.optionRationales) ? entry.optionRationales : (Array.isArray(entry.optionFeedback) ? entry.optionFeedback : null),
        misconceptionTags: Array.isArray(entry.misconceptionTags) ? entry.misconceptionTags : (Array.isArray(entry.misconceptions) ? entry.misconceptions : null)
      };
      items.push(normalizedMcq);
      qMap.set(normalizedMcq.id, normalizedMcq);
      if (topicBuckets.has(normalizedMcq.topic)) {
        topicBuckets.get(normalizedMcq.topic).push(normalizedMcq);
      }
    });

    const topics = subject.topics.map((t) => ({
      ...t,
      questions: topicBuckets.get(t.id) || []
    }));

    return {
      topics,
      topicMap: new Map(topics.map((t) => [t.id, t])),
      allQuestions: items,
      qMap,
      clusterMap
    };
  }

  function getSubjectBank(subjectId) {
    const subject = SUBJECT_MAP.get(subjectId);
    if (!subject) return null;
    if (!isSubjectDataLoaded(subjectId)) return null;
    if (!BANK_CACHE.has(subjectId)) {
      const raw = collectRawSubjectItems(subject);
      BANK_CACHE.set(subjectId, normalizeQuestionList(raw, subject));
    }
    return BANK_CACHE.get(subjectId);
  }

  function isEssaySubject(subject) {
    return Boolean(subject && subject.subjectFormat === 'essay');
  }

  function isMathProofSubject(subject) {
    return Boolean(subject && subject.subjectFormat === 'math-proof');
  }

  function isCustomEngineSubject(subject) {
    return isEssaySubject(subject) || isMathProofSubject(subject);
  }


  function isSubjectReady(subject) {
    if (!subject || subject.status !== 'ready') return false;
    if (Array.isArray(subject.dataScripts) && subject.dataScripts.length > 0) {
      return true;
    }
    return isSubjectDataLoaded(subject.id);
  }


  function isTrueFalseItem(item) {
    return Boolean(item && item.q && item.q.type === 'true_false_group');
  }

  function isPassageItem(item) {
    return Boolean(item && item.q && item.q.type === 'passage_mcq');
  }

  function getItemCommandCount(item) {
    if (!item || !item.q) return 0;
    if (item.q.type === 'true_false_group') {
      return Array.isArray(item.q.statements) ? item.q.statements.length : 4;
    }
    return 1;
  }

  function getItemAnsweredCommandCount(item, ansVal) {
    if (!item || !item.q) return 0;
    if (item.q.type === 'true_false_group') {
      if (!ansVal || typeof ansVal !== 'object') return 0;
      return item.q.statements.filter((st) => typeof ansVal[st.key] === 'boolean').length;
    }
    return typeof ansVal === 'number' ? 1 : 0;
  }

  function isItemFullyAnswered(item, ansVal) {
    return getItemAnsweredCommandCount(item, ansVal) === getItemCommandCount(item);
  }

  function getItemCorrectCommandCount(item, ansVal) {
    if (!item || !item.q) return 0;
    if (item.q.type === 'true_false_group') {
      if (!ansVal || typeof ansVal !== 'object') return 0;
      return item.q.statements.reduce((sum, st) => (
        ansVal[st.key] === st.answer ? sum + 1 : sum
      ), 0);
    }
    return typeof ansVal === 'number' && ansVal === item.correctIdx ? 1 : 0;
  }

  function getClusterSiblings(items, clusterId) {
    if (!Array.isArray(items) || !clusterId) return [];
    const siblings = [];
    items.forEach((it, idx) => {
      if (it && it.q && it.q.clusterId === clusterId) {
        siblings.push({ it, idx });
      }
    });
    return siblings;
  }

  function isClusterComplete(items, clusterId, answers) {
    const siblings = getClusterSiblings(items, clusterId);
    if (!siblings.length) return false;
    return siblings.every(({ it }) => typeof (answers && answers[it.q.id]) === 'number');
  }

  function isClusterRevealed(items, item, answers, instantMode, submitted) {
    if (submitted) return true;
    if (!instantMode || !item || !item.q || !item.q.clusterId) return false;
    return isClusterComplete(items, item.q.clusterId, answers);
  }

  function isTrueFalseRevealed(item, ansVal, instantMode, submitted) {
    if (submitted) return true;
    if (!instantMode) return false;
    return isItemFullyAnswered(item, ansVal);
  }

  function getSubjectPointsPerUnit(subject) {
    if (subject && subject.examConfig && typeof subject.examConfig.pointsPerUnit === 'number') {
      return subject.examConfig.pointsPerUnit;
    }
    return 0.2;
  }

  function calcScoreFromUnits(correctUnits, subject) {
    const ppu = getSubjectPointsPerUnit(subject || S.activeSubject);
    return Math.round(correctUnits * ppu * 100) / 100;
  }

  function getItemMaxScore(item, subject) {
    const subj = subject || S.activeSubject;
    const cfg = subj && subj.examConfig ? subj.examConfig : {};
    if (item && item.q && item.q.type === 'true_false_group') {
      if (Array.isArray(cfg.tfScoringScale) && cfg.tfScoringScale.length > 0) {
        return Math.round(Number(cfg.tfScoringScale[cfg.tfScoringScale.length - 1] || 0) * 100) / 100;
      }
      return Math.round(getItemCommandCount(item) * getSubjectPointsPerUnit(subj) * 100) / 100;
    }
    const mcqPts = typeof cfg.mcqPoints === 'number' ? cfg.mcqPoints : getSubjectPointsPerUnit(subj);
    return Math.round(mcqPts * 100) / 100;
  }

  function calcItemScore(item, ansVal, subject) {
    const subj = subject || S.activeSubject;
    const cfg = subj && subj.examConfig ? subj.examConfig : {};
    const correctCmds = getItemCorrectCommandCount(item, ansVal);
    if (item && item.q && item.q.type === 'true_false_group') {
      if (Array.isArray(cfg.tfScoringScale) && cfg.tfScoringScale.length > 0) {
        const idx = Math.max(0, Math.min(correctCmds, cfg.tfScoringScale.length - 1));
        return Math.round(Number(cfg.tfScoringScale[idx] || 0) * 100) / 100;
      }
      return Math.round(correctCmds * getSubjectPointsPerUnit(subj) * 100) / 100;
    }
    const mcqPts = typeof cfg.mcqPoints === 'number' ? cfg.mcqPoints : getSubjectPointsPerUnit(subj);
    return correctCmds > 0 ? Math.round(mcqPts * 100) / 100 : 0;
  }


  function getSubLabel(topicId, subKey, subjectObj) {
    const subj = subjectObj || S.activeSubject;
    if (!subj) return subKey || '';
    const t = subj.topics.find((x) => x.id === topicId);
    if (t && t.subs && t.subs[subKey]) return t.subs[subKey];
    return subKey || '';
  }

  function getTagLabel(tagKey, subjectObj) {
    const subj = subjectObj || S.activeSubject;
    if (subj && subj.tagLabels && subj.tagLabels[tagKey]) return subj.tagLabels[tagKey];
    return tagKey || '';
  }


  window.Zincate.register('Services.data', {
    SUBJECTS,
    SUBJECT_MAP,
    BANK_CACHE,
    collectRawSubjectItems,
    normalizeQuestionList,
    isSubjectDataLoaded,
    ensureSubjectDataLoaded,
    getSubjectBank,
    isEssaySubject,
    isMathProofSubject,
    isCustomEngineSubject,
    isSubjectReady,
    isTrueFalseItem,
    isPassageItem,
    getItemCommandCount,
    getItemAnsweredCommandCount,
    isItemFullyAnswered,
    getItemCorrectCommandCount,
    getClusterSiblings,
    isClusterComplete,
    isClusterRevealed,
    isTrueFalseRevealed,
    getSubjectPointsPerUnit,
    calcScoreFromUnits,
    getItemMaxScore,
    calcItemScore,
    getSubLabel,
    getTagLabel
  });
})();

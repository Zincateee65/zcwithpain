/* ==========================================================================
   Zincate Multi-Subject Study Suite (Vanilla ES6+, XSS-safe DOM rendering)
   - Supports file:// and GitHub Pages (zero fetch, zero bundler, zero import)
   - Zero innerHTML usage: strictly document.createElement + textContent
   - Separate localStorage per subject + global theme/fontScale + legacy migration
   - Engines for: mcq, true_false_group (4 statements), passage_cluster (Split-Reading)
   - Isolated UI/UX Preview Mode (#/preview/<subjectId>) with zero localStorage writes
   ========================================================================== */

(() => {
  'use strict';

  const GLOBAL_STORAGE_KEY = 'zincate_quiz_global_v1';
  const MAX_RECENT_EXAM_IDS = 200;
  let runtimeSeedSeq = 0;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TF_KEYS = ['a', 'b', 'c', 'd'];

  const DIFF_LABELS = {
    1: 'Độ khó 1 — Cơ bản',
    2: 'Độ khó 2 — Trung bình',
    3: 'Độ khó 3 — Nâng cao'
  };

  const COGNITIVE_LABELS = {
    'nhan-biet': 'Nhận biết',
    'thong-hieu': 'Thông hiểu',
    'van-dung': 'Vận dụng'
  };

  const TYPE_LABELS = {
    mcq: 'Trắc nghiệm 4 phương án',
    true_false: 'Đúng/Sai (4 nhận định)',
    true_false_group: 'Đúng/Sai tình huống (4 nhận định)',
    passage_mcq: 'Chùm ngữ liệu (MCQ 4 phương án)'
  };

  const CLUSTER_ROLE_LABELS = {
    'dien-giai': 'Tầng 1 · Diễn giải',
    'anh-xa': 'Tầng 2 · Ánh xạ lí luận',
    'truy-xuat': 'Tầng 3 · Truy xuất tọa độ',
    'khai-quat': 'Tầng 4 · Khái quát toàn bài',
    'nen-tang-ly-luan': 'Tầng 1 · Nền tảng lí luận',
    'ban-chat-dong-luc': 'Tầng 2 · Bản chất & Động lực',
    'van-dung-sang-tao': 'Tầng 3 · Vận dụng sáng tạo',
    'phan-bien-tong-hop': 'Tầng 4 · Phản biện tổng hợp'
  };

  const MISCONCEPTION_LABELS = {
    'concept-confusion': 'Nhầm lẫn khái niệm',
    'reversal': 'Đảo ngược quan hệ',
    'classification-error': 'Nhầm lẫn phân loại',
    'sequence-error': 'Sai trình tự quy trình',
    'subject-confusion': 'Sai chủ thể đánh giá',
    'timing-error': 'Sai thời điểm thực hiện',
    'scope-confusion': 'Sai phạm vi áp dụng',
    'partial-truth': 'Đúng một phần / thiếu điều kiện',
    'contextual-misapplication': 'Sai điều kiện bối cảnh',
    'threshold-error': 'Sai ngưỡng / quy định số liệu',
    'TỐI_ƯU': 'Tối ưu nhất',
    'SAI_CẤP_ĐỘ': 'Sai cấp độ quản lý',
    'NGƯỢC_QUY_TRÌNH': 'Ngược / lệch quy trình',
    'ĐÚNG_NHƯNG_THIẾU_ĐIỀU_KIỆN': 'Đúng hướng nhưng thiếu điều kiện',
    'NHẦM_KHÁI_NIỆM': 'Nhầm khái niệm / mô hình',
    'GIẢI_PHÁP_BỀ_MẶT': 'Giải pháp bề mặt',
    'CẮT_GIẢM_CƠ_HỌC': 'Cắt giảm cơ học',
    'SAI_THẨM_QUYỀN': 'Sai thẩm quyền',
    'NHẦM_CẤP_HỌC': 'Nhầm quy định cấp học',
    'NHẦM_MỐC_QUY_ĐỊNH': 'Nhầm mốc quy định',
    'NHẦM_CẤP_QUẢN_LÝ': 'Nhầm cấp quản lý',
    'NHẦM_LOẠI_HÌNH_VÀ_NỘI_DUNG': 'Nhầm loại hình & nội dung',
    'NHẦM_MỤC_TIÊU_HOẠT_ĐỘNG': 'Nhầm mục tiêu hoạt động',
    'ĐÚNG_NHƯNG_PHỤ': 'Đúng nhưng là ý phụ',
    'LÁNG_GIỀNG_KHÁI_NIỆM': 'Láng giềng khái niệm',
    'HOÁN_ĐỔI_THUỘC_TÍNH': 'Hoán đổi thuộc tính',
    'ĐÁNH_ĐỒNG_PHẠM_VI': 'Đánh đồng phạm vi',
    'ĐẢO_NGƯỢC_NHÂN_QUẢ': 'Đảo ngược nhân quả',
    'LỆCH_BẢN_CHẤT_ĐỐI_TƯỢNG': 'Lệch bản chất đối tượng',
    'THIẾU_ĐIỀU_KIỆN_CỐT_LÕI': 'Thiếu điều kiện cốt lõi',
    'NHẦM_PHƯƠNG_PHÁP_VÀ_SẢN_PHẨM': 'Nhầm phương pháp & sản phẩm',
    'THIẾU_PHƯƠNG_PHÁP_QUAN_SÁT': 'Thiếu phương pháp quan sát'
  };

  /* -------------------- SUBJECT REGISTRY & BANK NORMALIZER -------------------- */
  const SUBJECTS = Array.isArray(window.QUIZ_SUBJECTS) ? window.QUIZ_SUBJECTS : [];
  const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));
  const BANK_CACHE = new Map();

  function stateStorageKey(subjectId) {
    return `zincate_quiz_${subjectId}_state_v1`;
  }

  function sessionStorageKey(subjectId) {
    return `zincate_quiz_${subjectId}_session_v1`;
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

  function toggleEssayDomMode(isEssay) {
    document.body.classList.toggle('is-essay-mode', Boolean(isEssay));
    const pairs = [
      ['view-dashboard', 'essayDashboardRoot'],
      ['view-practice', 'essayPracticeRoot'],
      ['view-exam', 'essayExamRoot'],
      ['view-review', 'essayReviewRoot']
    ];
    pairs.forEach(([viewId, rootId]) => {
      const viewEl = $(viewId);
      const essayRoot = $(rootId);
      if (!viewEl || !essayRoot) return;
      Array.from(viewEl.children).forEach((child) => {
        if (child.id === rootId) {
          child.hidden = !isEssay;
        } else {
          if (isEssay) {
            if (!child.dataset.objWasHidden) {
              child.dataset.objWasHidden = child.hidden ? '1' : '0';
            }
            child.hidden = true;
          } else {
            if (child.dataset.objWasHidden === '0') child.hidden = false;
            delete child.dataset.objWasHidden;
          }
        }
      });
    });
  }

  function isSubjectReady(subject) {
    if (!subject || subject.status !== 'ready') return false;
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
    const bank = getSubjectBank(subject.id);
    return Boolean(bank && bank.allQuestions.length > 0);
  }

  /* -------------------- GLOBAL & SUBJECT STORAGE + MIGRATION -------------------- */
  function defaultGlobalSettings() {
    return {
      theme: 'light',
      fontScale: 1,
      readingLayout: 'split'
    };
  }

  function defaultSubjectState() {
    return {
      version: 2,
      settings: {
        instantFeedback: true,
        shufflePractice: true
      },
      progress: {},
      starred: [],
      wrongPool: [],
      examHistory: [],
      examGenCounter: 0,
      recentExamIds: []
    };
  }

  function loadGlobalSettings() {
    try {
      const raw = localStorage.getItem(GLOBAL_STORAGE_KEY);
      if (!raw) return defaultGlobalSettings();
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaultGlobalSettings(),
        ...(parsed || {})
      };
      merged.readingLayout = merged.readingLayout === 'vertical' ? 'vertical' : 'split';
      return merged;
    } catch {
      return defaultGlobalSettings();
    }
  }

  function saveGlobalSettings() {
    try {
      localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(globalSettings));
    } catch (e) {
      console.warn('Could not save global settings', e);
    }
  }

  function normalizeSubjectStateObj(parsed) {
    const base = defaultSubjectState();
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      version: 2,
      settings: {
        instantFeedback: parsed.settings && typeof parsed.settings.instantFeedback === 'boolean'
          ? parsed.settings.instantFeedback
          : base.settings.instantFeedback,
        shufflePractice: parsed.settings && typeof parsed.settings.shufflePractice === 'boolean'
          ? parsed.settings.shufflePractice
          : base.settings.shufflePractice
      },
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
      starred: Array.isArray(parsed.starred) ? parsed.starred : [],
      wrongPool: Array.isArray(parsed.wrongPool) ? parsed.wrongPool : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      examGenCounter: Number.isInteger(parsed.examGenCounter) && parsed.examGenCounter >= 0
        ? parsed.examGenCounter
        : base.examGenCounter,
      recentExamIds: Array.isArray(parsed.recentExamIds)
        ? parsed.recentExamIds.filter((id) => typeof id === 'string' && id.length > 0).slice(-MAX_RECENT_EXAM_IDS)
        : []
    };
  }

  function migrateLegacyData() {
    SUBJECTS.forEach((subject) => {
      if (subject.legacyStorageKey) {
        const targetKey = stateStorageKey(subject.id);
        try {
          if (!localStorage.getItem(targetKey)) {
            const legacyRaw = localStorage.getItem(subject.legacyStorageKey);
            if (legacyRaw) {
              const legacyParsed = JSON.parse(legacyRaw);
              if (legacyParsed && typeof legacyParsed === 'object') {
                const migrated = normalizeSubjectStateObj(legacyParsed);
                localStorage.setItem(targetKey, JSON.stringify(migrated));

                if (!localStorage.getItem(GLOBAL_STORAGE_KEY) && legacyParsed.settings) {
                  const seededGlobal = {
                    theme: legacyParsed.settings.theme === 'dark' ? 'dark' : 'light',
                    fontScale: typeof legacyParsed.settings.fontScale === 'number' ? legacyParsed.settings.fontScale : 1
                  };
                  localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(seededGlobal));
                }
              }
            }
          }
        } catch (e) {
          console.warn('Legacy state migration skipped', e);
        }
      }

      if (subject.legacySessionKey) {
        const targetSession = sessionStorageKey(subject.id);
        try {
          if (!localStorage.getItem(targetSession)) {
            const legacySess = localStorage.getItem(subject.legacySessionKey);
            if (legacySess) {
              localStorage.setItem(targetSession, legacySess);
            }
          }
        } catch (e) {
          console.warn('Legacy session migration skipped', e);
        }
      }
    });
  }

  migrateLegacyData();
  let globalSettings = loadGlobalSettings();

  function loadSubjectState(subjectId) {
    try {
      const saved = localStorage.getItem(stateStorageKey(subjectId));
      if (!saved) return defaultSubjectState();
      return normalizeSubjectStateObj(JSON.parse(saved));
    } catch {
      return defaultSubjectState();
    }
  }

  function saveSubjectState(subjectId, subjectState) {
    if (!subjectId || isPreviewMode) return;
    try {
      localStorage.setItem(stateStorageKey(subjectId), JSON.stringify(subjectState));
    } catch (e) {
      console.warn('Could not save subject state', e);
    }
  }

  function loadSubjectSessionRaw(subjectId) {
    try {
      const raw = localStorage.getItem(sessionStorageKey(subjectId));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /* -------------------- ACTIVE RUNTIME CONTEXT -------------------- */
  let currentRouteView = 'subjects'; // 'subjects' | 'dashboard' | 'practice' | 'exam' | 'review' | 'preview'
  let activeSubjectId = null;
  let activeSubject = null;
  let activeBank = null; // { topics, topicMap, allQuestions, qMap, clusterMap }
  let state = defaultSubjectState();
  let isPreviewMode = false;

  const practice = {
    active: false,
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    instant: true,
    submitted: false,
    title: 'Phiên luyện tập'
  };

  const exam = {
    status: 'setup', // 'setup' | 'active' | 'result'
    examCode: null,
    seed: null,
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    durationSec: 60 * 60,
    remainingSec: 60 * 60,
    startedAt: null,
    timerId: null,
    reviewFilter: 'all',
    lastResult: null
  };

  const preview = {
    subjectId: null,
    subject: null,
    mode: 'instant', // 'instant' | 'exam'
    submitted: false,
    items: [],
    clusters: [],
    activeClusterId: null,
    index: 0,
    answers: {}
  };

  let reviewTab = 'wrong';
  let lobbyFilter = 'all';
  const expandedSyllabus = new Set();
  let pendingSubmitAction = null;
  let activeModalId = null;
  let lastFocusedElement = null;
  let mobilePassageCollapsed = false;

  /* -------------------- ITEM TYPE & SCORING HELPERS -------------------- */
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
    const ppu = getSubjectPointsPerUnit(subject || activeSubject);
    return Math.round(correctUnits * ppu * 100) / 100;
  }

  function getItemMaxScore(item, subject) {
    const subj = subject || activeSubject;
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
    const subj = subject || activeSubject;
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

  function formatScore(num) {
    return Number(num || 0).toFixed(2).replace('.', ',');
  }

  function formatTime(sec) {
    if (sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /* -------------------- HELPERS & SAFE DOM -------------------- */
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function createFreshSeed(bumpExamCounter = false) {
    let c0 = 0;
    let c1 = 0;
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(2);
      crypto.getRandomValues(buf);
      c0 = buf[0] >>> 0;
      c1 = buf[1] >>> 0;
    } else {
      c0 = Math.floor(Math.random() * 0x100000000) >>> 0;
      c1 = Math.floor(Math.random() * 0x100000000) >>> 0;
    }

    const nowMs = Date.now();
    const nowLo = nowMs >>> 0;
    const nowHi = Math.floor(nowMs / 0x100000000) >>> 0;
    const perfUs = (typeof performance !== 'undefined' && typeof performance.now === 'function')
      ? (Math.round(performance.now() * 1000) >>> 0)
      : 0;
    runtimeSeedSeq = (runtimeSeedSeq + 1) >>> 0;

    if (bumpExamCounter && activeSubjectId && !isPreviewMode) {
      state.examGenCounter = (Number.isInteger(state.examGenCounter) ? state.examGenCounter : 0) + 1;
      saveSubjectState(activeSubjectId, state);
    }
    const counter = (state && Number.isInteger(state.examGenCounter) ? state.examGenCounter : 0) >>> 0;

    let h = (c0 ^ 0x9e3779b1) >>> 0;
    const words = [c1, nowLo, nowHi, perfUs, runtimeSeedSeq, counter];
    for (let i = 0; i < words.length; i++) {
      h = Math.imul(h ^ words[i], 0x85ebca6b) >>> 0;
      h ^= h >>> 13;
    }
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return h || 1;
  }

  function mulberry32(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng = Math.random) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function weightedOrder(items, getWeight, rng = Math.random) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    if (!Array.isArray(items) || items.length <= 1) return Array.isArray(items) ? items.slice() : [];
    const keyed = items.map((item) => {
      const w = Math.max(1e-6, Number(getWeight(item)) || 1e-6);
      const u = Math.max(1e-12, rand());
      return { item, key: Math.log(u) / w };
    });
    keyed.sort((a, b) => b.key - a.key);
    return keyed.map((entry) => entry.item);
  }

  function weightedSampleWithoutReplacement(items, count, getWeight, rng = Math.random) {
    if (count <= 0 || !Array.isArray(items) || !items.length) return [];
    return weightedOrder(items, getWeight, rng).slice(0, count);
  }

  function buildSessionItem(q, shouldShuffleOptions, rng = Math.random) {
    if (q.type === 'true_false_group') {
      return { q };
    }
    const order = shouldShuffleOptions ? shuffle([0, 1, 2, 3], rng) : [0, 1, 2, 3];
    const correctIdx = order.indexOf(q.answer);
    return {
      q,
      optOrder: order,
      displayOptions: order.map((origIdx) => q.options[origIdx]),
      correctIdx: correctIdx === -1 ? q.answer : correctIdx
    };
  }

  function announceSR(msg) {
    const sr = $('srStatus');
    if (!sr) return;
    sr.textContent = '';
    setTimeout(() => {
      sr.textContent = msg;
    }, 30);
  }

  function showToast(msg) {
    const container = $('toastContainer');
    if (!container) return;
    const toast = el('div', 'toast', msg);
    container.appendChild(toast);
    const motion = window.ZINCATE_MOTION;
    if (motion && !motion.prefersReducedMotion()) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => toast.classList.add('is-visible'));
      });
    } else {
      toast.classList.add('is-visible');
    }
    setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function getSubLabel(topicId, subKey, subjectObj) {
    const subj = subjectObj || activeSubject;
    if (!subj) return subKey || '';
    const t = subj.topics.find((x) => x.id === topicId);
    if (t && t.subs && t.subs[subKey]) return t.subs[subKey];
    return subKey || '';
  }

  function getTagLabel(tagKey, subjectObj) {
    const subj = subjectObj || activeSubject;
    if (subj && subj.tagLabels && subj.tagLabels[tagKey]) return subj.tagLabels[tagKey];
    return tagKey || '';
  }

  function createSvgIcon(pathDefs, size = 16) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ui-icon');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('aria-hidden', 'true');
    pathDefs.forEach((d) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  /* -------------------- SAFE RICH TEXT, MATH (LaTeX), TABLE & CLAUSE RENDERERS (ZERO innerHTML) -------------------- */
  function createMathNode(tex, isDisplay, rawFallback) {
    const node = el(isDisplay ? 'div' : 'span', isDisplay ? 'math-block' : 'math-inline');
    node.dataset.tex = tex;
    node.textContent = rawFallback !== undefined ? rawFallback : (isDisplay ? `$$${tex}$$` : `$${tex}$`);
    return node;
  }

  function renderMathIn(rootEl) {
    if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
    const katexLib = window.katex;
    if (!katexLib || typeof katexLib.render !== 'function') return;
    const nodes = rootEl.querySelectorAll('.math-inline[data-tex], .math-block[data-tex]');
    nodes.forEach((node) => {
      if (node.dataset.mathRendered === '1') return;
      const tex = node.dataset.tex;
      const isDisplay = node.classList.contains('math-block');
      try {
        katexLib.render(tex, node, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
          trust: false
        });
        node.dataset.mathRendered = '1';
        node.classList.remove('math-error');
      } catch (_err) {
        node.textContent = isDisplay ? `$$${tex}$$` : `$${tex}$`;
        node.classList.add('math-error');
      }
    });
  }

  function isEscapedAt(str, idx) {
    let count = 0;
    let j = idx - 1;
    while (j >= 0 && str[j] === '\\') {
      count++;
      j--;
    }
    return count % 2 === 1;
  }

  function findClosingDollar(str, startIdx) {
    // Reject if opening '$' is immediately followed by whitespace or another '$'
    const first = str[startIdx + 1];
    if (first === undefined || first === '$' || /\s/.test(first)) return -1;

    for (let j = startIdx + 1; j < str.length; j++) {
      // Do not span across blank line paragraph boundary
      if (str[j] === '\n' && str[j + 1] === '\n') return -1;
      if (str[j] === '$' && !isEscapedAt(str, j)) {
        // Closing '$' must not be preceded by whitespace (avoids "50$ và 100$")
        if (/\s/.test(str[j - 1])) return -1;
        // Closing '$' must not be immediately followed by a digit (avoids "$100 and $200")
        const after = str[j + 1];
        if (after !== undefined && /[0-9]/.test(after)) return -1;
        const inner = str.slice(startIdx + 1, j);
        if (!inner.trim()) return -1;
        // Reject currency + prose spans like "$100 và 50$" or "$50 to 100$"
        if (/^\d[\d.,]*\s+[A-Za-zÀ-ỹ]/.test(inner.trim()) && !/[=+<>\\^_{}*/()]/.test(inner)) return -1;
        return j;
      }
    }
    return -1;
  }

  function findClosingDelimiter(str, startIdx, closeStr) {
    let j = startIdx;
    while (j <= str.length - closeStr.length) {
      if (str.startsWith(closeStr, j) && !isEscapedAt(str, j)) {
        return j;
      }
      j++;
    }
    return -1;
  }

  function findMatchingBeginEnd(str, startIdx, envName) {
    const tokenRe = /\\(begin|end)\{([A-Za-z*]+)\}/g;
    tokenRe.lastIndex = startIdx;
    let depth = 0;
    let m;
    while ((m = tokenRe.exec(str)) !== null) {
      if (m[2] === envName) {
        depth += m[1] === 'begin' ? 1 : -1;
        if (depth === 0) {
          return tokenRe.lastIndex;
        }
      } else {
        // Track nested environments of any name safely
        if (m[1] === 'begin') depth++;
        else if (depth > 0) depth--;
      }
    }
    return -1;
  }

  function appendRichText(container, text) {
    const str = String(text || '');
    if (!str) return;

    let i = 0;
    let buf = '';
    const flushBuf = () => {
      if (buf) {
        container.appendChild(document.createTextNode(buf));
        buf = '';
      }
    };

    while (i < str.length) {
      const ch = str[i];

      // 1. Escaped literal dollar outside math/code: \$
      if (ch === '\\' && str[i + 1] === '$') {
        buf += '$';
        i += 2;
        continue;
      }

      // 2. Inline code: `...` (highest priority — protects everything inside)
      if (ch === '`') {
        const end = str.indexOf('`', i + 1);
        const nl = str.indexOf('\n', i + 1);
        if (end > i + 1 && (nl === -1 || end < nl)) {
          flushBuf();
          container.appendChild(el('code', 'inline-code', str.slice(i + 1, end)));
          i = end + 1;
          continue;
        }
      }

      // 3. Inline LaTeX math: \( ... \)
      if (ch === '\\' && str[i + 1] === '(') {
        const end = findClosingDelimiter(str, i + 2, '\\)');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 4. Display LaTeX math appearing inline: \[ ... \]
      if (ch === '\\' && str[i + 1] === '[') {
        const end = findClosingDelimiter(str, i + 2, '\\]');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 5. Display/inline $$ ... $$
      if (ch === '$' && str[i + 1] === '$' && !isEscapedAt(str, i)) {
        const end = findClosingDelimiter(str, i + 2, '$$');
        if (end > i + 2) {
          const inner = str.slice(i + 2, end).trim();
          if (inner) {
            flushBuf();
            container.appendChild(createMathNode(inner, false, str.slice(i, end + 2)));
            i = end + 2;
            continue;
          }
        }
      }

      // 6. Inline math $ ... $ (protected from *, _, ^, \ parsing; avoids currency)
      if (ch === '$' && !isEscapedAt(str, i)) {
        const end = findClosingDollar(str, i);
        if (end > i + 1) {
          const inner = str.slice(i + 1, end);
          flushBuf();
          container.appendChild(createMathNode(inner, false, str.slice(i, end + 1)));
          i = end + 1;
          continue;
        }
      }

      // 7. Inline bold **...** (does not cross line breaks)
      if (ch === '*' && str[i + 1] === '*') {
        let end = -1;
        let j = i + 2;
        while (j < str.length - 1) {
          if (str[j] === '\n') break;
          if (str[j] === '*' && str[j + 1] === '*' && !isEscapedAt(str, j)) {
            end = j;
            break;
          }
          j++;
        }
        if (end > i + 2) {
          const inner = str.slice(i + 2, end);
          flushBuf();
          const strong = document.createElement('strong');
          appendRichText(strong, inner);
          container.appendChild(strong);
          i = end + 2;
          continue;
        }
      }

      // 8. Inline italic *...* (only outside math/code, length > 2, non-whitespace edges)
      if (ch === '*' && str[i + 1] !== '*' && str[i + 1] !== undefined && !/\s/.test(str[i + 1])) {
        let end = -1;
        let j = i + 1;
        while (j < str.length) {
          if (str[j] === '\n') break;
          if (str[j] === '*' && !isEscapedAt(str, j) && !/\s/.test(str[j - 1])) {
            end = j;
            break;
          }
          j++;
        }
        if (end > i + 1) {
          const inner = str.slice(i + 1, end);
          flushBuf();
          const em = document.createElement('em');
          appendRichText(em, inner);
          container.appendChild(em);
          i = end + 1;
          continue;
        }
      }

      buf += ch;
      i++;
    }

    flushBuf();
  }

  function splitTableRowCells(line) {
    const raw = String(line || '');
    const tokens = [];
    let current = '';
    let inBacktick = false;
    let inDollar = false;
    let inParenMath = false;
    let inBracketMath = false;
    let envDepth = 0;

    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      const next = raw[i + 1];

      if (ch === '\\') {
        if (!inBacktick && next === '|') {
          current += '|';
          i++;
          continue;
        }
        if (!inBacktick && !inDollar && next === '(') {
          inParenMath = true;
          current += '\\(';
          i++;
          continue;
        }
        if (!inBacktick && inParenMath && next === ')') {
          inParenMath = false;
          current += '\\)';
          i++;
          continue;
        }
        if (!inBacktick && !inDollar && next === '[') {
          inBracketMath = true;
          current += '\\[';
          i++;
          continue;
        }
        if (!inBacktick && inBracketMath && next === ']') {
          inBracketMath = false;
          current += '\\]';
          i++;
          continue;
        }
        if (!inBacktick && raw.startsWith('\\begin{', i)) {
          envDepth++;
          current += '\\begin{';
          i += 6;
          continue;
        }
        if (!inBacktick && envDepth > 0 && raw.startsWith('\\end{', i)) {
          envDepth--;
          current += '\\end{';
          i += 4;
          continue;
        }
        current += ch;
        if (next !== undefined) {
          current += next;
          i++;
        }
        continue;
      }

      if (ch === '`') {
        inBacktick = !inBacktick;
        current += ch;
        continue;
      }

      if (!inBacktick && !inParenMath && !inBracketMath && ch === '$') {
        if (next === '$') {
          inDollar = !inDollar;
          current += '$$';
          i++;
          continue;
        }
        inDollar = !inDollar;
        current += ch;
        continue;
      }

      if (ch === '|' && !inBacktick && !inDollar && !inParenMath && !inBracketMath && envDepth === 0) {
        tokens.push(current);
        current = '';
        continue;
      }

      current += ch;
    }
    tokens.push(current);

    if (tokens.length > 1 && tokens[0].trim() === '' && raw.trimStart().startsWith('|')) {
      tokens.shift();
    }
    if (tokens.length > 1 && tokens[tokens.length - 1].trim() === '' && raw.trimEnd().endsWith('|')) {
      tokens.pop();
    }

    return tokens.map((c) => c.trim());
  }

  function isTableSeparatorLine(line) {
    const trimmed = String(line || '').trim();
    if (!trimmed) return false;
    const cells = splitTableRowCells(trimmed);
    if (!cells.length) return false;
    const hasPipe = trimmed.includes('|');
    if (!hasPipe && cells.length === 1 && !/^:?-{3,}:?$/.test(cells[0])) return false;
    return cells.every((c) => /^:?-{1,}:?$/.test(c));
  }

  function parseTableAlignment(sepCell) {
    const t = String(sepCell || '').trim();
    const left = t.startsWith(':');
    const right = t.endsWith(':');
    if (left && right) return 'center';
    if (right) return 'right';
    return 'left';
  }

  function appendTableCellContent(cellEl, text) {
    const parts = String(text || '').split(/<br\s*\/?>/i);
    parts.forEach((part, idx) => {
      if (idx > 0) cellEl.appendChild(document.createElement('br'));
      appendRichText(cellEl, part);
    });
  }

  function buildMarkdownTable(tableLines) {
    const wrap = el('div', 'data-table-wrap');
    const table = el('table', 'data-table compact');
    const headers = splitTableRowCells(tableLines[0]);
    const sepCells = splitTableRowCells(tableLines[1]);
    const colCount = headers.length;
    const aligns = Array.from({ length: colCount }, (_, idx) => parseTableAlignment(sepCells[idx] || '---'));

    const thead = document.createElement('thead');
    const hRow = document.createElement('tr');
    headers.forEach((hText, idx) => {
      const th = document.createElement('th');
      th.scope = 'col';
      const align = aligns[idx] || 'left';
      if (align !== 'left') th.style.textAlign = align;
      appendTableCellContent(th, hText);
      hRow.appendChild(th);
    });
    thead.appendChild(hRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (let r = 2; r < tableLines.length; r++) {
      const rowCells = splitTableRowCells(tableLines[r]);
      const tr = document.createElement('tr');
      for (let c = 0; c < colCount; c++) {
        const td = document.createElement('td');
        const align = aligns[c] || 'left';
        if (align !== 'left') td.style.textAlign = align;
        appendTableCellContent(td, c < rowCells.length ? rowCells[c] : '');
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function parseRichBlocks(text) {
    const normalized = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const lines = normalized.split('\n');
    const blocks = [];
    let paraLines = [];

    const flushPara = () => {
      if (paraLines.length) {
        const joined = paraLines.join('\n').trim();
        if (joined) blocks.push({ type: 'para', text: joined });
        paraLines = [];
      }
    };

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        flushPara();
        i++;
        continue;
      }

      // 1a. Block math: $$ ... $$
      if (trimmed.startsWith('$$')) {
        flushPara();
        if (trimmed.length > 4 && trimmed.endsWith('$$')) {
          const inner = trimmed.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw: trimmed });
          i++;
          continue;
        }
        const rawLines = [line];
        let j = i + 1;
        let closed = false;
        while (j < lines.length) {
          rawLines.push(lines[j]);
          if (lines[j].trim().endsWith('$$')) {
            closed = true;
            j++;
            break;
          }
          j++;
        }
        if (closed) {
          const raw = rawLines.join('\n').trim();
          const inner = raw.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw });
          i = j;
          continue;
        }
      }

      // 1b. Block math: \[ ... \]
      if (trimmed.startsWith('\\[')) {
        flushPara();
        if (trimmed.length > 4 && trimmed.endsWith('\\]')) {
          const inner = trimmed.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw: trimmed });
          i++;
          continue;
        }
        const rawLines = [line];
        let j = i + 1;
        let closed = false;
        while (j < lines.length) {
          rawLines.push(lines[j]);
          if (lines[j].trim().endsWith('\\]')) {
            closed = true;
            j++;
            break;
          }
          j++;
        }
        if (closed) {
          const raw = rawLines.join('\n').trim();
          const inner = raw.slice(2, -2).trim();
          blocks.push({ type: 'math-block', tex: inner, raw });
          i = j;
          continue;
        }
      }

      // 1c. Block math: \begin{env} ... \end{env} (with nesting support)
      const beginMatch = trimmed.match(/^\\begin\{([A-Za-z*]+)\}/);
      if (beginMatch) {
        const restText = lines.slice(i).join('\n');
        const offsetInRest = restText.indexOf(trimmed);
        const endPos = findMatchingBeginEnd(restText, offsetInRest, beginMatch[1]);
        if (endPos !== -1) {
          flushPara();
          const rawBlock = restText.slice(offsetInRest, endPos).trim();
          const linesConsumed = restText.slice(0, endPos).split('\n').length;
          blocks.push({ type: 'math-block', tex: rawBlock, raw: rawBlock });
          const trailing = restText.slice(endPos).split('\n')[0].trim();
          if (trailing) {
            paraLines.push(trailing);
          }
          i += linesConsumed;
          continue;
        }
      }

      // 2. GFM Markdown Table (header + separator + data rows)
      if (i + 1 < lines.length && lines[i + 1].trim() && isTableSeparatorLine(lines[i + 1])) {
        const hCells = splitTableRowCells(line);
        const sCells = splitTableRowCells(lines[i + 1]);
        if (hCells.length >= 1 && hCells.length === sCells.length) {
          flushPara();
          const tableLines = [line, lines[i + 1]];
          let j = i + 2;
          while (j < lines.length) {
            const dTrim = lines[j].trim();
            if (!dTrim || !dTrim.includes('|')) break;
            if (dTrim.startsWith('$$') || dTrim.startsWith('\\[') || /^\\begin\{[A-Za-z*]+\}/.test(dTrim)) break;
            tableLines.push(lines[j]);
            j++;
          }
          blocks.push({ type: 'table', lines: tableLines });
          i = j;
          continue;
        }
      }

      // 3. Unordered Markdown list (- item or * item)
      const listMatch = line.match(/^\s*[-*]\s+(.+)$/);
      if (listMatch) {
        flushPara();
        const items = [];
        let j = i;
        while (j < lines.length) {
          const m = lines[j].match(/^\s*[-*]\s+(.+)$/);
          if (!m) break;
          items.push(m[1]);
          j++;
        }
        blocks.push({ type: 'list', items });
        i = j;
        continue;
      }

      paraLines.push(line);
      i++;
    }

    flushPara();
    return blocks;
  }

  function appendRichContent(container, text) {
    const str = String(text || '');
    if (!str.trim()) return;
    const blocks = parseRichBlocks(str);
    blocks.forEach((block) => {
      if (block.type === 'math-block') {
        container.appendChild(createMathNode(block.tex, true, block.raw));
      } else if (block.type === 'table') {
        container.appendChild(buildMarkdownTable(block.lines));
      } else if (block.type === 'list') {
        const ul = el('ul', 'q-context-list');
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendRichText(li, itemText);
          ul.appendChild(li);
        });
        container.appendChild(ul);
      } else {
        const p = el('p', 'q-context-para');
        appendRichText(p, block.text);
        container.appendChild(p);
      }
    });
  }

  function buildPassageSourceElement(q) {
    const hasStructured = Boolean(q && (q.clusterSourceTitle || q.clusterSourceOrg || q.clusterSourceDate || q.clusterSourceUrl));
    if (!hasStructured && !(q && q.clusterSource)) return null;

    const srcEl = el('div', 'passage-source');
    if (hasStructured) {
      if (q.clusterSourceTitle) {
        srcEl.appendChild(el('div', 'passage-source-title', q.clusterSourceTitle));
      }
      const metaParts = [];
      if (q.clusterSourceOrg) metaParts.push(q.clusterSourceOrg);
      if (q.clusterSourceDate) metaParts.push(q.clusterSourceDate);
      if (metaParts.length || q.clusterSourceUrl) {
        const metaRow = el('div', 'passage-source-meta');
        if (metaParts.length) {
          metaRow.appendChild(el('span', 'passage-source-org', metaParts.join(' • ')));
        }
        if (q.clusterSourceUrl && /^https:\/\//i.test(q.clusterSourceUrl)) {
          const a = document.createElement('a');
          a.className = 'passage-source-link';
          a.href = q.clusterSourceUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = 'Xem nguồn gốc ↗';
          metaRow.appendChild(a);
        }
        srcEl.appendChild(metaRow);
      }
    } else {
      appendRichText(srcEl, q.clusterSource);
    }
    return srcEl;
  }

  // Safely parses numbered segments (1), (2), ..., (n) into interactive <span class="clause-seg" data-clause="k">
  // while preserving Markdown tables, block math, and lists inside passageText.
  function appendPassageWithClauses(container, passageText, evidenceClauses, reveal) {
    const evidenceSet = new Set(Array.isArray(evidenceClauses) ? evidenceClauses.map(Number) : []);
    const blocks = parseRichBlocks(passageText);

    blocks.forEach((block) => {
      if (block.type === 'math-block') {
        container.appendChild(createMathNode(block.tex, true, block.raw));
        return;
      }
      if (block.type === 'table') {
        container.appendChild(buildMarkdownTable(block.lines));
        return;
      }
      if (block.type === 'list') {
        const ul = el('ul', 'q-context-list');
        block.items.forEach((itemText) => {
          const li = document.createElement('li');
          appendRichText(li, itemText);
          ul.appendChild(li);
        });
        container.appendChild(ul);
        return;
      }

      const para = block.text;
      const pEl = el('p', 'passage-paragraph');
      const matches = [...para.matchAll(/\((\d+)\)\s*/g)];

      if (!matches.length) {
        appendRichText(pEl, para.trim());
        container.appendChild(pEl);
        return;
      }

      if (matches[0].index > 0) {
        appendRichText(pEl, para.slice(0, matches[0].index));
      }

      for (let i = 0; i < matches.length; i++) {
        const m = matches[i];
        const clauseNum = Number(m[1]);
        const bodyStart = m.index + m[0].length;
        const nextStart = i + 1 < matches.length ? matches[i + 1].index : para.length;
        const clauseBody = para.slice(bodyStart, nextStart);

        const segSpan = el('span', 'clause-seg');
        segSpan.dataset.clause = String(clauseNum);
        const isEvidence = Boolean(reveal && evidenceSet.has(clauseNum));
        if (isEvidence) {
          segSpan.classList.add('is-evidence');
        }

        segSpan.appendChild(el('span', 'clause-badge', `(${clauseNum})`));
        appendRichText(segSpan, clauseBody);

        if (isEvidence) {
          segSpan.appendChild(el('span', 'clause-evidence-tag', 'Căn cứ đáp án'));
        }

        pEl.appendChild(segSpan);
      }

      container.appendChild(pEl);
    });
  }

  function extractReferencedClauseNumbers(text) {
    const nums = new Set();
    const str = String(text || '');
    for (const m of str.matchAll(/(?:nhận định|câu|mốc)\s*\((\d+)\)/gi)) {
      nums.add(Number(m[1]));
    }
    return Array.from(nums);
  }

  function setPassageHoverHighlight(stageEl, clauseNums, active) {
    if (!stageEl || !clauseNums.length) return;
    const panel = stageEl.querySelector('.passage-panel');
    if (!panel) return;
    clauseNums.forEach((num) => {
      const seg = panel.querySelector(`.clause-seg[data-clause="${num}"]`);
      if (!seg) return;
      seg.classList.toggle('is-hover-ref', active);
      if (active && panel.scrollHeight > panel.clientHeight) {
        const segTop = seg.offsetTop - panel.offsetTop;
        if (segTop < panel.scrollTop || segTop > panel.scrollTop + panel.clientHeight - 60) {
          panel.scrollTo({ top: Math.max(0, segTop - 64), behavior: 'smooth' });
        }
      }
    });
  }

  /* -------------------- ACTIVE SESSION DRAFT PERSISTENCE -------------------- */
  function serializeItems(items) {
    return items.map((it) => ({
      id: it.q.id,
      optOrder: Array.isArray(it.optOrder) ? it.optOrder : undefined
    }));
  }

  function deserializeItems(rawList, bank) {
    if (!Array.isArray(rawList) || !bank) return [];
    const out = [];
    rawList.forEach((entry) => {
      if (!entry || !bank.qMap.has(entry.id)) return;
      const q = bank.qMap.get(entry.id);
      if (q.type === 'true_false_group') {
        out.push({ q });
        return;
      }
      const order = Array.isArray(entry.optOrder) && entry.optOrder.length === 4
        ? entry.optOrder.slice()
        : [0, 1, 2, 3];
      const correctIdx = order.indexOf(q.answer);
      if (correctIdx === -1) return;
      out.push({
        q,
        optOrder: order,
        displayOptions: order.map((origIdx) => q.options[origIdx]),
        correctIdx
      });
    });
    return out;
  }

  function resetRuntimeSessions() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }
    practice.active = false;
    practice.items = [];
    practice.index = 0;
    practice.answers = {};
    practice.flagged = new Set();
    practice.submitted = false;

    const defaultDurMin = activeSubject && activeSubject.examConfig ? activeSubject.examConfig.durationMin : 60;
    exam.status = 'setup';
    exam.examCode = null;
    exam.seed = null;
    exam.items = [];
    exam.index = 0;
    exam.answers = {};
    exam.flagged = new Set();
    exam.durationSec = defaultDurMin * 60;
    exam.remainingSec = defaultDurMin * 60;
    exam.startedAt = null;
    exam.reviewFilter = 'all';
    exam.lastResult = null;
  }

  function saveSessionDrafts() {
    if (!activeSubjectId || isPreviewMode) return;
    try {
      const payload = {
        currentView: ['dashboard', 'practice', 'exam', 'review'].includes(currentRouteView) ? currentRouteView : 'dashboard',
        savedAt: Date.now(),
        practice: practice.active ? {
          active: true,
          items: serializeItems(practice.items),
          index: practice.index,
          answers: practice.answers,
          flagged: Array.from(practice.flagged),
          instant: practice.instant,
          submitted: practice.submitted,
          title: practice.title
        } : null,
        exam: exam.status !== 'setup' ? {
          status: exam.status,
          examCode: exam.examCode,
          seed: exam.seed,
          items: serializeItems(exam.items),
          index: exam.index,
          answers: exam.answers,
          flagged: Array.from(exam.flagged),
          durationSec: exam.durationSec,
          remainingSec: exam.remainingSec,
          startedAt: exam.startedAt,
          reviewFilter: exam.reviewFilter,
          lastResult: exam.lastResult
        } : null
      };
      localStorage.setItem(sessionStorageKey(activeSubjectId), JSON.stringify(payload));
    } catch (e) {
      console.warn('Could not save active session draft', e);
    }
  }

  function restoreSessionDrafts(subjectId, bank) {
    resetRuntimeSessions();
    const parsed = loadSubjectSessionRaw(subjectId);
    if (!parsed || typeof parsed !== 'object') return;

    if (parsed.practice && parsed.practice.active) {
      const items = deserializeItems(parsed.practice.items, bank);
      if (items.length > 0) {
        practice.active = true;
        practice.items = items;
        practice.index = Math.min(Math.max(0, parsed.practice.index || 0), items.length - 1);
        practice.answers = parsed.practice.answers || {};
        practice.flagged = new Set(Array.isArray(parsed.practice.flagged) ? parsed.practice.flagged : []);
        practice.instant = Boolean(parsed.practice.instant);
        practice.submitted = Boolean(parsed.practice.submitted);
        practice.title = parsed.practice.title || 'Phiên luyện tập';
      }
    }

    if (parsed.exam && (parsed.exam.status === 'active' || parsed.exam.status === 'result')) {
      const items = deserializeItems(parsed.exam.items, bank);
      if (items.length > 0) {
        exam.status = parsed.exam.status;
        exam.examCode = parsed.exam.examCode || null;
        exam.seed = typeof parsed.exam.seed === 'number' ? parsed.exam.seed : null;
        exam.items = items;
        exam.index = Math.min(Math.max(0, parsed.exam.index || 0), items.length - 1);
        exam.answers = parsed.exam.answers || {};
        exam.flagged = new Set(Array.isArray(parsed.exam.flagged) ? parsed.exam.flagged : []);
        exam.durationSec = Number(parsed.exam.durationSec) || 0;
        exam.remainingSec = typeof parsed.exam.remainingSec === 'number' ? parsed.exam.remainingSec : exam.durationSec;
        exam.startedAt = parsed.exam.startedAt || Date.now();
        exam.reviewFilter = parsed.exam.reviewFilter || 'all';
        exam.lastResult = parsed.exam.lastResult || null;
      }
    }
  }

  function pauseExamTimer() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
      saveSessionDrafts();
    }
  }

  /* -------------------- PROGRESS TRACKING -------------------- */
  function recordAnswer(item, answerVal) {
    if (isPreviewMode || !activeSubjectId) return;
    const q = item.q;
    const prev = state.progress[q.id] || { attempts: 0, wrongCount: 0 };

    if (q.type === 'true_false_group') {
      if (!answerVal || typeof answerVal !== 'object') return;
      const totalCmds = getItemCommandCount(item);
      const correctCmds = getItemCorrectCommandCount(item, answerVal);
      const isFullyRight = correctCmds === totalCmds;
      const prevStStats = (prev.statementStats && typeof prev.statementStats === 'object') ? { ...prev.statementStats } : {};
      q.statements.forEach((st) => {
        if (typeof answerVal[st.key] === 'boolean') {
          const cur = prevStStats[st.key] || { attempts: 0, correct: 0 };
          prevStStats[st.key] = {
            attempts: cur.attempts + 1,
            correct: cur.correct + (answerVal[st.key] === st.answer ? 1 : 0)
          };
        }
      });

      state.progress[q.id] = {
        type: 'true_false_group',
        lastChoiceTF: { ...answerVal },
        correctCommands: correctCmds,
        totalCommands: totalCmds,
        isCorrect: isFullyRight,
        attempts: prev.attempts + 1,
        correctCount: (prev.correctCount || 0) + (isFullyRight ? 1 : 0),
        wrongCount: prev.wrongCount + (isFullyRight ? 0 : 1),
        statementStats: prevStStats,
        updatedAt: Date.now()
      };

      if (!isFullyRight) {
        if (!state.wrongPool.includes(q.id)) state.wrongPool.push(q.id);
      } else {
        const idx = state.wrongPool.indexOf(q.id);
        if (idx !== -1) state.wrongPool.splice(idx, 1);
      }
    } else {
      if (typeof answerVal !== 'number') return;
      const isCorrect = answerVal === item.correctIdx;
      const origChoice = item.optOrder[answerVal];

      const prevOptCounts = Array.isArray(prev.optionCounts) && prev.optionCounts.length === 4
        ? [...prev.optionCounts]
        : [0, 0, 0, 0];
      if (origChoice >= 0 && origChoice < 4) prevOptCounts[origChoice] += 1;

      state.progress[q.id] = {
        lastChoiceOrig: origChoice,
        isCorrect,
        attempts: prev.attempts + 1,
        correctCount: (prev.correctCount || 0) + (isCorrect ? 1 : 0),
        wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
        optionCounts: prevOptCounts,
        updatedAt: Date.now()
      };

      if (!isCorrect) {
        if (!state.wrongPool.includes(q.id)) state.wrongPool.push(q.id);
      } else {
        const idx = state.wrongPool.indexOf(q.id);
        if (idx !== -1) state.wrongPool.splice(idx, 1);
      }
    }

    saveSubjectState(activeSubjectId, state);
    updateNavBadge();
  }

  function toggleStar(qId) {
    if (isPreviewMode || !activeSubjectId) return;
    const idx = state.starred.indexOf(qId);
    if (idx === -1) {
      state.starred.push(qId);
      showToast('Đã thêm vào danh sách câu đánh dấu sao');
      announceSR('Đã đánh dấu sao câu hỏi');
    } else {
      state.starred.splice(idx, 1);
      showToast('Đã bỏ đánh dấu sao');
      announceSR('Đã bỏ đánh dấu sao câu hỏi');
    }
    saveSubjectState(activeSubjectId, state);
    updateNavBadge();
  }

  function isStarred(qId) {
    return state.starred.includes(qId);
  }

  function updateNavBadge() {
    const badge = $('navReviewBadge');
    if (!badge) return;
    let total = 0;
    if (activeSubjectId) {
      if (isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
        total = window.ZINCATE_ESSAY.getNavBadgeCount(activeSubjectId);
      } else if (isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
        total = window.ZINCATE_MATH_PROOF.getNavBadgeCount(activeSubjectId);
      } else {
        total = state.wrongPool.length;
      }
    }
    if (total > 0) {
      badge.textContent = String(total);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  /* -------------------- HASH ROUTING & SUBJECT SWITCHING -------------------- */
  function parseHashRoute() {
    const raw = (window.location.hash || '#/').replace(/^#/, '');
    const clean = raw.replace(/^\/+|\/+$/g, '');
    if (!clean) return { view: 'subjects' };

    const parts = clean.split('/');
    if (parts[0] === 'preview' && parts[1]) {
      return { view: 'preview', subjectId: parts[1] };
    }

    const subjId = parts[0];
    const subView = parts[1] || 'dashboard';
    return { view: subView, subjectId: subjId };
  }

  function navigateHash(hashStr) {
    const target = hashStr.startsWith('#') ? hashStr : `#${hashStr}`;
    if (window.location.hash === target) {
      handleHashChange();
    } else {
      window.location.hash = target;
    }
  }

  function updateShellChrome(mode, subjectObj) {
    const brandHome = $('brandHome');
    const brandCourse = $('brandCourse');
    const brandSub = $('brandSub');
    const backBtn = $('btnBackToSubjects');
    const mainNav = $('mainNav');
    const navExamLabel = $('navExamLabel');
    const footerCourse = $('footerCourseLabel');
    const footerCourseSep = $('footerCourseSep');
    const resetSubBtn = $('btnResetCurrentSubject');

    if (mode === 'subjects') {
      document.title = 'Zincate · Thư viện ôn tập đa môn học';
      brandCourse.textContent = 'Thư viện ôn tập';
      brandSub.textContent = 'Hệ thống luyện thi đa môn học';
      brandHome.setAttribute('aria-label', 'Thư viện ôn tập đa môn học Zincate');
      backBtn.hidden = true;
      mainNav.hidden = true;
      if (footerCourse) {
        footerCourse.textContent = '';
        footerCourse.hidden = true;
      }
      if (footerCourseSep) footerCourseSep.hidden = true;
      if (resetSubBtn) resetSubBtn.hidden = true;
      toggleEssayDomMode(false);
      updateMainSplitContainer(false);
      return;
    }

    if (mode === 'preview' && subjectObj) {
      document.title = `Zincate · Xem trước ${subjectObj.code}`;
      brandCourse.textContent = `${subjectObj.code} (Demo)`;
      brandSub.textContent = `${subjectObj.title} • Xem trước UI/UX`;
      brandHome.setAttribute('aria-label', 'Về Thư viện chọn môn Zincate');
      backBtn.hidden = false;
      mainNav.hidden = true;
      if (footerCourse) {
        footerCourse.textContent = `Xem trước ${subjectObj.code}`;
        footerCourse.hidden = false;
      }
      if (footerCourseSep) footerCourseSep.hidden = false;
      if (resetSubBtn) resetSubBtn.hidden = true;
      return;
    }

    if (subjectObj) {
      document.title = `Zincate • ${subjectObj.title} (${subjectObj.code})`;
      brandCourse.textContent = subjectObj.code;
      brandSub.textContent = `${subjectObj.shortTitle} • ${subjectObj.subtitle}`;
      brandHome.setAttribute('aria-label', `Về trang tổng quan ${subjectObj.title} (${subjectObj.code})`);
      backBtn.hidden = false;
      mainNav.hidden = false;
      const navPracticeLabel = $('navPracticeLabel');
      const navReviewLabel = $('navReviewLabel');
      if (isEssaySubject(subjectObj)) {
        if (navPracticeLabel) navPracticeLabel.textContent = 'Ôn theo Chương';
        navExamLabel.textContent = 'Thi thử 90p (CLC)';
        if (navReviewLabel) navReviewLabel.textContent = 'Cần ôn & Sao';
        toggleEssayDomMode(true);
      } else if (isMathProofSubject(subjectObj)) {
        if (navPracticeLabel) navPracticeLabel.textContent = 'Ôn tập & Luyện CM';
        navExamLabel.textContent = 'Thi thử 120p (CLC)';
        if (navReviewLabel) navReviewLabel.textContent = 'Cần ôn & Sao';
        toggleEssayDomMode(true);
      } else {
        if (navPracticeLabel) navPracticeLabel.textContent = 'Luyện theo Chương';
        navExamLabel.textContent = `Thi thử ${subjectObj.examConfig.totalItems} câu`;
        if (navReviewLabel) navReviewLabel.textContent = 'Câu sai & Sao';
        toggleEssayDomMode(false);
      }
      if (footerCourse) {
        footerCourse.textContent = `${subjectObj.shortTitle} (${subjectObj.code})`;
        footerCourse.hidden = false;
      }
      if (footerCourseSep) footerCourseSep.hidden = false;
      if (resetSubBtn) {
        resetSubBtn.hidden = false;
        resetSubBtn.textContent = `Đặt lại tiến độ môn ${subjectObj.code}`;
      }
    }
  }

  function updateMainSplitContainer(hasSplit) {
    const mainEl = $('appRoot');
    if (mainEl) mainEl.classList.toggle('has-split-view', Boolean(hasSplit));
  }

  function activateSubjectContext(subjectId) {
    if (activeSubjectId === subjectId && activeSubject && (activeBank || isCustomEngineSubject(activeSubject))) return;

    if (activeSubjectId && !isPreviewMode) {
      if (isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
        window.ZINCATE_ESSAY.deactivate();
      } else if (isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
        window.ZINCATE_MATH_PROOF.deactivate();
      } else {
        pauseExamTimer();
        saveSubjectState(activeSubjectId, state);
        saveSessionDrafts();
      }
    }

    const subj = SUBJECT_MAP.get(subjectId);
    activeSubjectId = subjectId;
    activeSubject = subj;
    isPreviewMode = false;
    if (isEssaySubject(subj)) {
      activeBank = null;
      if (window.ZINCATE_ESSAY) window.ZINCATE_ESSAY.activate(subj);
      updateNavBadge();
      return;
    }
    if (isMathProofSubject(subj)) {
      activeBank = null;
      if (window.ZINCATE_MATH_PROOF) window.ZINCATE_MATH_PROOF.activate(subj);
      updateNavBadge();
      return;
    }
    const bank = getSubjectBank(subjectId);
    activeBank = bank;
    state = loadSubjectState(subjectId);
    restoreSessionDrafts(subjectId, bank);
    initFilterOptions();
    updateNavBadge();
  }

  function deactivateToLobby() {
    if (activeSubjectId && !isPreviewMode) {
      if (isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
        window.ZINCATE_ESSAY.deactivate();
      } else if (isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
        window.ZINCATE_MATH_PROOF.deactivate();
      } else {
        pauseExamTimer();
        saveSubjectState(activeSubjectId, state);
        saveSessionDrafts();
      }
    }
    isPreviewMode = false;
    activeSubjectId = null;
    activeSubject = null;
    activeBank = null;
    resetRuntimeSessions();
    updateNavBadge();
  }

  function activateViewSection(viewName) {
    currentRouteView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const isAct = b.dataset.view === viewName;
      b.classList.toggle('active', isAct);
      if (isAct) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncFocusMode === 'function') {
      window.ZINCATE_MOTION.syncFocusMode(viewName);
    }
  }

  function handleHashChange() {
    const parsed = parseHashRoute();

    if (parsed.view === 'subjects') {
      deactivateToLobby();
      updateShellChrome('subjects', null);
      activateViewSection('subjects');
      renderSubjectsLobby();
      window.scrollTo({ top: 0 });
      return;
    }

    if (parsed.view === 'preview') {
      const subj = SUBJECT_MAP.get(parsed.subjectId);
      const samples = window.QUIZ_PREVIEW_SAMPLES && window.QUIZ_PREVIEW_SAMPLES[parsed.subjectId];
      if (!subj || !Array.isArray(samples) || !samples.length) {
        showToast('Không tìm thấy mẫu xem trước cho học phần này.');
        navigateHash('#/');
        return;
      }
      if (activeSubjectId) {
        pauseExamTimer();
        saveSubjectState(activeSubjectId, state);
        saveSessionDrafts();
      }
      activeSubjectId = null;
      activeSubject = null;
      activeBank = null;
      isPreviewMode = true;
      updateShellChrome('preview', subj);
      activateViewSection('preview');
      initPreviewSession(subj, samples);
      window.scrollTo({ top: 0 });
      return;
    }

    const subj = SUBJECT_MAP.get(parsed.subjectId);
    const validSubViews = ['dashboard', 'practice', 'exam', 'review'];
    if (!subj || !validSubViews.includes(parsed.view)) {
      showToast('Đường dẫn môn học không hợp lệ.');
      navigateHash('#/');
      return;
    }

    if (!isSubjectReady(subj)) {
      showToast(`Học phần ${subj.code} đang chờ nạp ngân hàng câu hỏi. Hãy dùng chế độ Xem trước UI/UX!`);
      navigateHash('#/');
      return;
    }

    activateSubjectContext(subj.id);
    updateShellChrome('subject', subj);
    activateViewSection(parsed.view);

    if (isEssaySubject(subj) && window.ZINCATE_ESSAY) {
      updateMainSplitContainer(false);
      window.ZINCATE_ESSAY.renderCurrentView(parsed.view);
      window.scrollTo({ top: 0 });
      return;
    }
    if (isMathProofSubject(subj) && window.ZINCATE_MATH_PROOF) {
      updateMainSplitContainer(false);
      window.ZINCATE_MATH_PROOF.renderCurrentView(parsed.view);
      window.scrollTo({ top: 0 });
      return;
    }

    if (parsed.view !== 'exam') {
      pauseExamTimer();
    }

    if (parsed.view === 'dashboard') {
      updateMainSplitContainer(false);
      renderDashboard();
    } else if (parsed.view === 'practice') {
      if (practice.active) {
        $('practiceFilterPanel').hidden = true;
        $('practiceWorkspace').hidden = false;
        renderPracticeCurrent();
      } else {
        updateMainSplitContainer(false);
        $('practiceFilterPanel').hidden = false;
        $('practiceWorkspace').hidden = true;
        updatePracticeMatchCount();
      }
    } else if (parsed.view === 'exam') {
      if (exam.status === 'active') {
        $('examSetupView').hidden = true;
        $('examResultView').hidden = true;
        $('examActiveView').hidden = false;
        startExamTimer();
        renderExamCurrent();
      } else if (exam.status === 'result' && exam.lastResult) {
        updateMainSplitContainer(false);
        renderExamResult();
      } else {
        updateMainSplitContainer(false);
        renderExamSetup();
      }
    } else if (parsed.view === 'review') {
      updateMainSplitContainer(false);
      renderReviewView();
    }

    saveSessionDrafts();
    window.scrollTo({ top: 0 });
  }

  /* -------------------- VIEW 0: SUBJECT HUB (LOBBY) -------------------- */
  function getSubjectIcon(subjectId) {
    if (subjectId === 'dggd') {
      return createSvgIcon([
        'M4.5 5.5h11M4.5 10h11M4.5 14.5h6',
        'M13 14.5l1.8 1.8 3.2-3.4'
      ], 18);
    }
    if (subjectId === 'tthcm') {
      return createSvgIcon([
        'M2.5 4.5c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.2c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.5z',
        'M10 6.6v11'
      ], 18);
    }
    if (subjectId === 'lsd') {
      return createSvgIcon([
        'M10 2.6l2.1 4.4 4.8.7-3.5 3.4.8 4.8L10 13.6l-4.2 2.3.8-4.8-3.5-3.4 4.8-.7L10 2.6z'
      ], 18);
    }
    if (subjectId === 'math211a') {
      return createSvgIcon([
        'M4 4h12v12H4z',
        'M7 13l3-6 3 6',
        'M8 11h4'
      ], 18);
    }
    if (subjectId === 'ppdh1') {
      return createSvgIcon([
        'M4 15.5l3.5-1 8-8-2.5-2.5-8 8-1 3.5z',
        'M11.5 5.5l2.5 2.5'
      ], 18);
    }
    return createSvgIcon([
      'M4 5.5h12M4 10h12M4 14.5h8',
      'M14.5 13.5l2 2-2 2'
    ], 18);
  }

  function getSubjectSessionSummary(subjectId) {
    const sess = loadSubjectSessionRaw(subjectId);
    if (!sess) return null;
    if (sess.exam && sess.exam.status === 'active' && Array.isArray(sess.exam.items) && sess.exam.items.length) {
      const answered = Object.keys(sess.exam.answers || {}).length;
      const rem = typeof sess.exam.remainingSec === 'number' ? sess.exam.remainingSec : 0;
      const dur = Number(sess.exam.durationSec) || 0;
      return {
        kind: 'exam',
        route: `#/${subjectId}/exam`,
        label: `Đang thi thử dở: ${answered}/${sess.exam.items.length} câu${dur > 0 ? ` • Còn ${formatTime(rem)}` : ''}`
      };
    }
    if (sess.practice && sess.practice.active && !sess.practice.submitted && Array.isArray(sess.practice.items) && sess.practice.items.length) {
      const answered = Object.keys(sess.practice.answers || {}).length;
      return {
        kind: 'practice',
        route: `#/${subjectId}/practice`,
        label: `Đang luyện tập dở: ${answered}/${sess.practice.items.length} câu`
      };
    }
    return null;
  }

  function renderSubjectsLobby(opts) {
    let readyCount = 0;
    let soonCount = 0;
    let totalBankQuestions = 0;
    let totalAnswered = 0;
    let activeDrafts = 0;

    SUBJECTS.forEach((subj) => {
      if (isEssaySubject(subj) && window.ZINCATE_ESSAY) {
        const es = window.ZINCATE_ESSAY.getLobbySummary(subj.id);
        totalBankQuestions += es.theoryTotal + es.q4Total;
        if (isSubjectReady(subj)) readyCount++;
        else soonCount++;
        totalAnswered += es.masteredCount + es.q4DoneCount;
        if (es.draftLabel) activeDrafts++;
        return;
      }
      if (isMathProofSubject(subj) && window.ZINCATE_MATH_PROOF) {
        const ms = window.ZINCATE_MATH_PROOF.getLobbySummary(subj.id);
        totalBankQuestions += ms.totalItems;
        if (isSubjectReady(subj)) readyCount++;
        else soonCount++;
        totalAnswered += ms.masteredEx + ms.masteredConcepts;
        if (ms.draftLabel) activeDrafts++;
        return;
      }
      const bank = getSubjectBank(subj.id);
      const count = bank ? bank.allQuestions.length : 0;
      totalBankQuestions += count;
      if (isSubjectReady(subj)) readyCount++;
      else soonCount++;

      const st = loadSubjectState(subj.id);
      if (bank) {
        totalAnswered += Object.keys(st.progress).filter((id) => bank.qMap.has(id)).length;
      }
      if (getSubjectSessionSummary(subj.id)) activeDrafts++;
    });

    const statsEl = $('lobbyStats');
    statsEl.textContent = '';
    const lobbyTiles = [
      { label: 'Học phần sẵn sàng', val: `${readyCount} / ${SUBJECTS.length}`, color: 'var(--success)' },
      { label: 'Câu hỏi đã nạp', val: String(totalBankQuestions), color: 'var(--primary-text)' },
      { label: 'Tổng câu đã luyện', val: String(totalAnswered), color: '' },
      { label: 'Bài đang làm dở', val: String(activeDrafts), color: activeDrafts ? 'var(--warning)' : '' }
    ];
    lobbyTiles.forEach((t) => {
      const tile = el('div', 'kpi-cell');
      tile.appendChild(el('span', 'kpi-label', t.label));
      const v = el('span', 'kpi-value', t.val);
      if (t.color) v.style.color = t.color;
      tile.appendChild(v);
      statsEl.appendChild(tile);
    });
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.animateLobbyStatsOnce === 'function') {
      window.ZINCATE_MOTION.animateLobbyStatsOnce(statsEl);
    }

    const isMajorSubject = (subj) => String((subj && subj.code) || '').trim().toUpperCase().startsWith('MATH');
    const majorCount = SUBJECTS.filter(isMajorSubject).length;
    const generalCount = SUBJECTS.length - majorCount;

    const filterGroup = $('lobbyStatusFilter');
    if (filterGroup) {
      const allBtn = filterGroup.querySelector('[data-lfilter="all"]');
      const generalBtn = filterGroup.querySelector('[data-lfilter="general"]');
      const majorBtn = filterGroup.querySelector('[data-lfilter="major"]');
      if (allBtn) allBtn.textContent = `Tất cả (${SUBJECTS.length})`;
      if (generalBtn) generalBtn.textContent = `Môn chung (${generalCount})`;
      if (majorBtn) majorBtn.textContent = `Chuyên ngành (${majorCount})`;
      filterGroup.querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b.dataset.lfilter === lobbyFilter;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator(filterGroup, { instant: !(opts && opts.fromFilter) });
      }
    }

    const visibleSubjects = SUBJECTS.filter((subj) => {
      if (lobbyFilter === 'major') return isMajorSubject(subj);
      if (lobbyFilter === 'general') return !isMajorSubject(subj);
      return true;
    });

    const grid = $('subjectsGrid');
    grid.textContent = '';

    visibleSubjects.forEach((subj) => {
      const ready = isSubjectReady(subj);
      const essayMode = isEssaySubject(subj) && Boolean(window.ZINCATE_ESSAY);
      const mathProofMode = isMathProofSubject(subj) && Boolean(window.ZINCATE_MATH_PROOF);
      const customMode = essayMode || mathProofMode;
      const essaySum = essayMode ? window.ZINCATE_ESSAY.getLobbySummary(subj.id) : null;
      const mpSum = mathProofMode ? window.ZINCATE_MATH_PROOF.getLobbySummary(subj.id) : null;
      const bank = customMode ? null : getSubjectBank(subj.id);
      const bankCount = bank ? bank.allQuestions.length : 0;
      const subjState = customMode ? null : loadSubjectState(subj.id);
      const draft = ready
        ? (essayMode
            ? (essaySum.draftLabel ? { kind: 'exam', route: `#/${subj.id}/exam`, label: essaySum.draftLabel } : null)
            : (mathProofMode
                ? (mpSum.draftLabel ? { kind: 'exam', route: `#/${subj.id}/exam`, label: mpSum.draftLabel } : null)
                : getSubjectSessionSummary(subj.id)))
        : null;
      const cfg = subj.examConfig;

      const card = el('article', 'subject-card');
      card.style.setProperty('--subject-accent', subj.accentVar || subj.accent);

      // Header: Icon + Code + Single-line Status Pill
      const head = el('div', 'subject-card-head');
      const headLeft = el('div', 'subject-head-left');
      const iconBox = el('span', 'subject-icon-badge');
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.appendChild(getSubjectIcon(subj.id));
      headLeft.appendChild(iconBox);
      headLeft.appendChild(el('span', 'subject-code-pill', subj.code));
      head.appendChild(headLeft);

      const statusPill = el('span', `subject-status-pill ${ready ? 'is-ready' : 'is-soon'}`);
      const statusDot = el('span', 'subject-status-dot');
      statusDot.setAttribute('aria-hidden', 'true');
      statusPill.appendChild(statusDot);
      statusPill.appendChild(document.createTextNode(ready ? 'Sẵn sàng' : 'Sắp ra mắt'));
      head.appendChild(statusPill);
      card.appendChild(head);

      // Title
      card.appendChild(el('h3', 'subject-title', subj.title));

      // 3-Cell Exam Spec Micro-Grid
      const specGrid = el('div', 'subject-spec-grid');
      [
        { val: `${cfg.totalCommands} ${cfg.unitLabel}`, lbl: 'Đề chuẩn' },
        { val: `${cfg.durationMin} phút`, lbl: 'Thời lượng' },
        { val: `${subj.topics.length} Chương`, lbl: 'Cấu trúc' }
      ].forEach((cellData) => {
        const cell = el('div', 'subject-spec-cell');
        cell.appendChild(el('span', 'subject-spec-val', cellData.val));
        cell.appendChild(el('span', 'subject-spec-lbl', cellData.lbl));
        specGrid.appendChild(cell);
      });
      card.appendChild(specGrid);

      // Ready Essay Subject: Draft Banner + Essay Progress Meter
      if (ready && essayMode && essaySum) {
        if (draft) {
          const alertEl = el('div', 'subject-draft-alert');
          alertEl.appendChild(createSvgIcon([
            'M10 4.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z',
            'M10 7v3.2l2.2 1.3'
          ], 15));
          alertEl.appendChild(document.createTextNode(draft.label));
          card.appendChild(alertEl);
        }
        const pct = essaySum.theoryTotal ? Math.round((essaySum.masteredCount / essaySum.theoryTotal) * 100) : 0;
        const progWrap = el('div', 'subject-progress-wrap');
        const metrics = el('div', 'topic-metrics');
        metrics.appendChild(el('span', '', `Đã vững: ${essaySum.masteredCount}/${essaySum.theoryTotal} • Câu 4: ${essaySum.q4DoneCount}/${essaySum.q4Total}`));
        metrics.appendChild(el('span', '', essaySum.bestScore !== null ? `Cao nhất: ${formatScore(essaySum.bestScore)}đ` : `${essaySum.starredCount} sao • ${essaySum.frameCount} nhớ khung`));
        progWrap.appendChild(metrics);

        const track = el('div', 'progress-track');
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', `Tiến độ học phần ${subj.code}`);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(essaySum.theoryTotal));
        track.setAttribute('aria-valuenow', String(essaySum.masteredCount));
        const fill = el('div', 'progress-fill');
        fill.style.width = `${pct}%`;
        fill.style.background = subj.accentVar || subj.accent;
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

      // Ready Math Proof Subject: Draft Banner + Progress Meter
      if (ready && mathProofMode && mpSum) {
        if (draft) {
          const alertEl = el('div', 'subject-draft-alert');
          alertEl.appendChild(createSvgIcon([
            'M10 4.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z',
            'M10 7v3.2l2.2 1.3'
          ], 15));
          alertEl.appendChild(document.createTextNode(draft.label));
          card.appendChild(alertEl);
        }
        const pct = mpSum.exTotal ? Math.round((mpSum.masteredEx / mpSum.exTotal) * 100) : 0;
        const progWrap = el('div', 'subject-progress-wrap');
        const metrics = el('div', 'topic-metrics');
        metrics.appendChild(el('span', '', `Bài CM vững: ${mpSum.masteredEx}/${mpSum.exTotal} • Định lí: ${mpSum.masteredConcepts}/${mpSum.conceptTotal}`));
        metrics.appendChild(el('span', '', mpSum.bestScore !== null ? `Cao nhất: ${formatScore(mpSum.bestScore)}đ` : `${mpSum.starredCount} sao`));
        progWrap.appendChild(metrics);
        const track = el('div', 'progress-track');
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', `Tiến độ học phần ${subj.code}`);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(mpSum.exTotal));
        track.setAttribute('aria-valuenow', String(mpSum.masteredEx));
        const fill = el('div', 'progress-fill');
        fill.style.width = `${pct}%`;
        fill.style.background = subj.accentVar || subj.accent;
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

      // Ready Subject: Draft Banner + Progress Meter
      if (ready && bank) {
        const done = Object.keys(subjState.progress).filter((id) => bank.qMap.has(id)).length;
        const pct = bankCount ? Math.round((done / bankCount) * 100) : 0;
        const bestExam = subjState.examHistory.length
          ? Math.max(...subjState.examHistory.map((h) => h.score))
          : null;

        if (draft) {
          const alertEl = el('div', 'subject-draft-alert');
          alertEl.appendChild(createSvgIcon([
            'M10 4.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z',
            'M10 7v3.2l2.2 1.3'
          ], 15));
          alertEl.appendChild(document.createTextNode(draft.label));
          card.appendChild(alertEl);
        }

        const progWrap = el('div', 'subject-progress-wrap');
        const metrics = el('div', 'topic-metrics');
        metrics.appendChild(el('span', '', `Đã luyện: ${done}/${bankCount} (${pct}%)`));
        metrics.appendChild(el('span', '', bestExam !== null ? `Cao nhất: ${formatScore(bestExam)}đ` : `${subjState.wrongPool.length} sai • ${subjState.starred.length} sao`));
        progWrap.appendChild(metrics);

        const track = el('div', 'progress-track');
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', `Tiến độ học phần ${subj.code}`);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(bankCount));
        track.setAttribute('aria-valuenow', String(done));
        const fill = el('div', 'progress-fill');
        fill.style.width = `${pct}%`;
        fill.style.background = subj.accentVar || subj.accent;
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

      // Syllabus Index List (with collapsible disclosure for >3 chapters)
      const sylBlock = el('div', 'syllabus-block');
      const isExpanded = expandedSyllabus.has(subj.id);
      const visibleTopics = subj.topics.length > 3 && !isExpanded
        ? subj.topics.slice(0, 3)
        : subj.topics;

      const sylList = el('ul', 'syllabus-list');
      visibleTopics.forEach((t) => {
        const li = el('li', 'syllabus-row' + (t.highDifficultyFocus ? ' is-focus' : ''));
        li.title = `${t.code}: ${t.title}`;
        const rowMain = el('div', 'syllabus-row-main');
        rowMain.appendChild(el('span', 'syllabus-num', t.indexNum || t.code));
        rowMain.appendChild(el('span', 'syllabus-name', t.shortTitle || t.title));
        li.appendChild(rowMain);

        if (t.highDifficultyFocus) {
          li.appendChild(el('span', 'syllabus-focus-badge', 'Trọng tâm'));
        }
        sylList.appendChild(li);
      });
      sylBlock.appendChild(sylList);

      if (subj.topics.length > 3) {
        const hiddenTopics = subj.topics.slice(3);
        const hiddenCodes = hiddenTopics.map((t) => t.code.replace('Chương ', '')).join(', ');
        const expBtn = el('button', 'syllabus-expand-btn');
        expBtn.type = 'button';
        expBtn.setAttribute('aria-expanded', String(isExpanded));
        expBtn.appendChild(el('span', '', isExpanded ? 'Thu gọn danh sách chương' : `+${hiddenTopics.length} chương nữa (${hiddenCodes})`));
        expBtn.appendChild(el('span', '', isExpanded ? '▴' : '▾'));
        expBtn.addEventListener('click', () => {
          if (expandedSyllabus.has(subj.id)) expandedSyllabus.delete(subj.id);
          else expandedSyllabus.add(subj.id);
          renderSubjectsLobby();
        });
        sylBlock.appendChild(expBtn);

        const focusList = subj.topics.filter((t) => t.highDifficultyFocus).map((t) => t.code.replace('Chương ', ''));
        if (focusList.length) {
          sylBlock.appendChild(el('div', 'subject-focus-summary', `Trọng tâm câu khó: Chương ${focusList.join(', ')}`));
        }
      }
      card.appendChild(sylBlock);

      // Card Actions Footer
      const actions = el('div', 'subject-card-actions');
      if (ready) {
        const row = el('div', 'subject-card-footer-row');
        const mainBtn = el('button', 'btn btn-primary', draft ? 'Tiếp tục làm bài →' : 'Vào ôn tập →');
        mainBtn.type = 'button';
        mainBtn.addEventListener('click', () => {
          navigateHash(draft ? draft.route : `#/${subj.id}`);
        });
        row.appendChild(mainBtn);

        const quickBtn = el('button', 'btn btn-secondary', draft ? 'Tổng quan' : 'Thi thử');
        quickBtn.type = 'button';
        quickBtn.addEventListener('click', () => {
          navigateHash(draft ? `#/${subj.id}` : `#/${subj.id}/exam`);
        });
        row.appendChild(quickBtn);
        actions.appendChild(row);
      } else {
        const hasPreview = Boolean(window.QUIZ_PREVIEW_SAMPLES && window.QUIZ_PREVIEW_SAMPLES[subj.id] && window.QUIZ_PREVIEW_SAMPLES[subj.id].length);
        if (hasPreview) {
          const demoBtn = el('button', 'btn btn-primary btn-block');
          demoBtn.type = 'button';
          demoBtn.appendChild(createSvgIcon([
            'M2.5 10s2.8-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.8 4.5-7.5 4.5S2.5 10 2.5 10z',
            'M10 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'
          ], 16));
          demoBtn.appendChild(document.createTextNode(subj.id === 'dggd' ? 'Xem trước Đúng/Sai (Demo) →' : 'Xem trước Split-Reading (Demo) →'));
          demoBtn.addEventListener('click', () => navigateHash(`#/preview/${subj.id}`));
          actions.appendChild(demoBtn);
        }
      }
      card.appendChild(actions);

      grid.appendChild(card);
    });
    if (opts && opts.animateCards && window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.animateCardEntrance === 'function') {
      window.ZINCATE_MOTION.animateCardEntrance(grid);
    }
  }

  /* -------------------- QUESTION CARD RENDERERS (MCQ + T/F + SPLIT-READING) -------------------- */
  function createCheckIcon(animate) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'motion-check-svg' + (animate ? ' is-animating' : ''));
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('class', 'motion-check-path');
    path.setAttribute('d', 'M3 8.5l3.2 3.2L13 4.8');
    svg.appendChild(path);
    return svg;
  }

  function wrapRevealGrid(childEl, animate) {
    if (!animate || !window.ZINCATE_MOTION || typeof window.ZINCATE_MOTION.revealGrid !== 'function') {
      return childEl;
    }
    const wrap = el('div', 'motion-reveal-grid');
    const inner = el('div', 'motion-reveal-inner');
    inner.appendChild(childEl);
    wrap.appendChild(inner);
    window.ZINCATE_MOTION.revealGrid(wrap);
    return wrap;
  }

  function buildQuestionCardElement(item, opts) {
    if (isTrueFalseItem(item)) {
      return buildTrueFalseCardElement(item, opts);
    }

    const {
      number,
      total,
      selectedChoice,
      reveal,
      readOnly,
      onChoose,
      onOptionHoverClause
    } = opts;

    const q = item.q;
    const subj = opts.subject || activeSubject;
    const topic = subj ? subj.topics.find((t) => t.id === q.topic) : null;
    const frag = document.createDocumentFragment();

    const hideHints = Boolean(opts.hideHints && !reveal);

    // 1. Metadata bar (hide chapter/sub/tag/difficulty/ID hints during active mock exam)
    const metaBar = el('div', 'q-meta');
    const metaLeft = el('div', 'q-meta-left');
    metaLeft.appendChild(el('span', 'q-number', `Câu ${number}${total ? ' / ' + total : ''}`));
    if (hideHints) {
      if (q.type === 'passage_mcq') {
        metaLeft.appendChild(el('span', 'pill pill-neutral', 'Chùm ngữ liệu'));
      }
      metaBar.appendChild(metaLeft);
    } else {
      if (topic) metaLeft.appendChild(el('span', 'pill pill-accent', topic.code));
      if (q.clusterRole && CLUSTER_ROLE_LABELS[q.clusterRole]) {
        metaLeft.appendChild(el('span', 'pill pill-tag', CLUSTER_ROLE_LABELS[q.clusterRole]));
      }
      if (q.cognitiveLevel && COGNITIVE_LABELS[q.cognitiveLevel]) {
        metaLeft.appendChild(el('span', 'pill pill-cog', COGNITIVE_LABELS[q.cognitiveLevel]));
      }
      metaLeft.appendChild(el('span', `pill pill-diff-${q.difficulty}`, DIFF_LABELS[q.difficulty] || `Độ khó ${q.difficulty}`));
      if (q.sub) metaLeft.appendChild(el('span', 'pill pill-neutral', getSubLabel(q.topic, q.sub, subj)));
      if (q.questionSetId) metaLeft.appendChild(el('span', 'pill pill-tag', 'Câu hỏi chùm'));
      if (q.tag && !q.clusterRole) metaLeft.appendChild(el('span', 'pill pill-tag', getTagLabel(q.tag, subj)));

      metaBar.appendChild(metaLeft);
      metaBar.appendChild(el('span', 'q-id-tag', q.id));
    }
    frag.appendChild(metaBar);

    // 2. Optional situational/document context box
    if (q.context && String(q.context).trim() !== '') {
      const ctxBox = el('div', 'q-context-box');
      const ctxHead = el('div', 'q-context-head');
      ctxHead.appendChild(createSvgIcon([
        'M6 2.5h5.5L15.5 6.5v11a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z',
        'M11.5 2.5v4h4',
        'M7.5 10h5',
        'M7.5 13h5'
      ], 16));
      ctxHead.appendChild(el('span', 'q-context-label', q.questionSetTitle || 'Ngữ cảnh / Tình huống sư phạm'));
      ctxBox.appendChild(ctxHead);

      const ctxBody = el('div', 'q-context-text');
      appendRichContent(ctxBody, q.context);
      ctxBox.appendChild(ctxBody);
      frag.appendChild(ctxBox);
    }

    // 3. Question prompt
    const promptEl = el('div', 'q-prompt');
    appendRichContent(promptEl, q.question);
    frag.appendChild(promptEl);

    // 4. Options list (non-color status tags + ARIA states + optional clause linking)
    const hasSelected = typeof selectedChoice === 'number';
    const isCorrect = hasSelected && selectedChoice === item.correctIdx;

    const optList = el('div', 'options-list');
    optList.setAttribute('role', 'group');
    optList.setAttribute('aria-label', `Các phương án trả lời cho câu ${number}`);

    item.displayOptions.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const classes = ['option-btn'];
      let statusTag = null;

      if (reveal) {
        if (idx === item.correctIdx) {
          classes.push('correct');
          const animateCheck = typeof opts.justAnsweredIdx === 'number' && opts.justAnsweredIdx === idx;
          statusTag = el('span', 'option-status-tag tag-correct');
          statusTag.appendChild(createCheckIcon(animateCheck));
          statusTag.appendChild(document.createTextNode(hasSelected && idx === selectedChoice ? 'Đáp án đúng (Bạn chọn)' : 'Đáp án đúng'));
        } else if (hasSelected && idx === selectedChoice) {
          classes.push('wrong');
          statusTag = el('span', 'option-status-tag tag-wrong', '✕ Chưa đúng (Bạn chọn)');
        }
      } else if (hasSelected && idx === selectedChoice) {
        classes.push('selected');
        statusTag = el('span', 'option-status-tag tag-selected', '● Đã chọn');
      }

      btn.className = classes.join(' ');
      if (reveal && typeof opts.justAnsweredIdx === 'number' && idx === opts.justAnsweredIdx && window.ZINCATE_MOTION) {
        if (idx === item.correctIdx) {
          btn.classList.add('motion-answer-correct');
          if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
            window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-correct', 480);
          }
        } else {
          btn.classList.add('motion-answer-wrong');
          if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
            window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-wrong', 300);
          }
        }
      }
      if (!readOnly) {
        btn.setAttribute('aria-pressed', String(hasSelected && idx === selectedChoice));
      } else {
        btn.disabled = true;
      }

      btn.appendChild(el('span', 'option-letter', LETTERS[idx]));

      const contentCol = el('span', 'option-content');
      const textSpan = el('span', 'option-text');
      appendRichText(textSpan, optText);
      contentCol.appendChild(textSpan);
      if (statusTag) contentCol.appendChild(statusTag);
      btn.appendChild(contentCol);

      if (!readOnly && typeof onChoose === 'function') {
        btn.addEventListener('click', () => onChoose(idx));
      }

      if (typeof onOptionHoverClause === 'function') {
        const refClauses = extractReferencedClauseNumbers(optText);
        if (refClauses.length) {
          btn.addEventListener('mouseenter', () => onOptionHoverClause(refClauses, true));
          btn.addEventListener('mouseleave', () => onOptionHoverClause(refClauses, false));
          btn.addEventListener('focus', () => onOptionHoverClause(refClauses, true));
          btn.addEventListener('blur', () => onOptionHoverClause(refClauses, false));
        }
      }

      optList.appendChild(btn);
    });
    frag.appendChild(optList);

    // 5. Explanation & Source Citation
    if (reveal) {
      const expBox = el('div', 'explanation-box' + (hasSelected ? (isCorrect ? ' exp-correct' : ' exp-wrong') : ''));
      const statusTitle = hasSelected
        ? (isCorrect
          ? `✓ Chính xác! Đáp án đúng là ${LETTERS[item.correctIdx]}`
          : `✕ Chưa đúng (bạn chọn ${LETTERS[selectedChoice]}). Đáp án đúng là ${LETTERS[item.correctIdx]}`)
        : `ⓘ Chưa trả lời — Đáp án đúng là ${LETTERS[item.correctIdx]}`;

      expBox.appendChild(el('div', 'explanation-title', statusTitle));
      const expBody = el('div', 'explanation-body');
      appendRichContent(expBody, q.explanation || '');
      expBox.appendChild(expBody);

      const rationales = Array.isArray(q.optionRationales) && q.optionRationales.length === 4
        ? q.optionRationales
        : (Array.isArray(q.optionFeedback) && q.optionFeedback.length === 4 ? q.optionFeedback : null);
      const miscTags = Array.isArray(q.misconceptionTags) && q.misconceptionTags.length === 4
        ? q.misconceptionTags
        : (Array.isArray(q.misconceptions) && q.misconceptions.length === 4 ? q.misconceptions : null);

      // Diagnostic Misconception Feedback when learner answers incorrectly
      if (hasSelected && !isCorrect && rationales) {
        const selOrigIdx = Array.isArray(item.optOrder) ? item.optOrder[selectedChoice] : selectedChoice;
        const ansOrigIdx = Array.isArray(item.optOrder) ? item.optOrder[item.correctIdx] : item.correctIdx;
        const selTag = miscTags ? miscTags[selOrigIdx] : null;
        const selTagLabel = selTag && MISCONCEPTION_LABELS[selTag] ? MISCONCEPTION_LABELS[selTag] : 'Ngộ nhận khái niệm / bối cảnh';

        const diagBox = el('div', 'diagnostic-box');
        diagBox.appendChild(el('div', 'diagnostic-title', `Chẩn đoán lỗi sai • Dạng ngộ nhận: ${selTagLabel}`));
        const diagList = el('ul', 'diagnostic-list');

        if (rationales[selOrigIdx]) {
          const li1 = document.createElement('li');
          li1.appendChild(el('strong', '', `Phương án ${LETTERS[selectedChoice]} bạn chọn chưa phù hợp vì: `));
          appendRichText(li1, rationales[selOrigIdx]);
          diagList.appendChild(li1);
        }
        if (rationales[ansOrigIdx]) {
          const li2 = document.createElement('li');
          li2.appendChild(el('strong', '', `Vì sao phương án ${LETTERS[item.correctIdx]} đúng: `));
          appendRichText(li2, rationales[ansOrigIdx]);
          diagList.appendChild(li2);
        }
        const reviewArea = topic ? `${topic.code}${q.sub ? ' — ' + getSubLabel(q.topic, q.sub, subj) : ''}` : '';
        if (reviewArea) {
          const li3 = document.createElement('li');
          li3.appendChild(el('strong', '', 'Nội dung cần ôn tập: '));
          li3.appendChild(document.createTextNode(reviewArea));
          diagList.appendChild(li3);
        }
        diagBox.appendChild(diagList);
        expBox.appendChild(diagBox);
      }

      if (rationales) {
        const fbWrap = el('div', 'option-feedback-wrap');
        fbWrap.appendChild(el('div', 'option-feedback-heading', 'Phân tích từng phương án (A / B / C / D)'));
        const fbList = el('ul', 'option-feedback-list');

        for (let displayIdx = 0; displayIdx < 4; displayIdx++) {
          const origIdx = Array.isArray(item.optOrder) ? item.optOrder[displayIdx] : displayIdx;
          const fbText = rationales[origIdx];
          if (!fbText) continue;

          const isOptCorrect = displayIdx === item.correctIdx;
          const isOptUserWrong = hasSelected && displayIdx === selectedChoice && !isOptCorrect;
          const fbItem = el('li', 'opt-fb-item' + (isOptCorrect ? ' is-correct' : (isOptUserWrong ? ' is-user-wrong' : '')));

          const fbHead = el('div', 'opt-fb-head');
          fbHead.appendChild(el('span', 'opt-fb-letter', LETTERS[displayIdx]));

          const rawTag = miscTags ? miscTags[origIdx] : null;
          const tagLabel = isOptCorrect
            ? 'Đáp án đúng'
            : (rawTag && MISCONCEPTION_LABELS[rawTag] ? MISCONCEPTION_LABELS[rawTag] : 'Phương án nhiễu');
          fbHead.appendChild(el('span', 'opt-fb-tag', isOptUserWrong ? `${tagLabel} • Bạn chọn` : tagLabel));
          fbItem.appendChild(fbHead);

          const fbBody = el('div', 'opt-fb-text');
          appendRichText(fbBody, fbText);
          fbItem.appendChild(fbBody);

          fbList.appendChild(fbItem);
        }
        fbWrap.appendChild(fbList);
        expBox.appendChild(fbWrap);
      }

      if (q.evidenceClauses && q.evidenceClauses.length) {
        const evRow = el('div', 'evidence-jump-row');
        evRow.appendChild(el('span', 'evidence-jump-label', 'Căn cứ ngữ liệu:'));
        q.evidenceClauses.forEach((cNum) => {
          const chip = el('button', 'evidence-jump-chip', `(${cNum})`);
          chip.type = 'button';
          chip.setAttribute('aria-label', `Xem nhận định (${cNum}) trong ngữ liệu`);
          if (typeof opts.onJumpClause === 'function') {
            chip.addEventListener('click', () => opts.onJumpClause(cNum));
          }
          evRow.appendChild(chip);
        });
        expBox.appendChild(evRow);
      }

      if (q.takeaway) {
        const takeawayBox = el('div', 'q-takeaway-box');
        takeawayBox.appendChild(el('span', 'q-takeaway-label', 'Ghi nhớ cốt lõi'));
        const takeawayText = el('div', 'q-takeaway-text');
        appendRichText(takeawayText, q.takeaway);
        takeawayBox.appendChild(takeawayText);
        expBox.appendChild(takeawayBox);
      }

      if (q.source || q.reference) {
        const sourceDisplay = q.reference
          ? `${q.reference}${q.source === 'pdf-500' ? ' (Nguồn: Ngân hàng 500 câu)' : (q.source === 'generated' ? ' (Biên soạn trọng tâm)' : '')}`
          : q.source;
        const srcWrap = el('div', 'explanation-source');
        srcWrap.appendChild(createSvgIcon([
          'M2.5 4.2c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.6c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.2z',
          'M10 6.3v11.4'
        ], 15));
        srcWrap.appendChild(el('span', 'explanation-source-label', 'Nguồn tham chiếu:'));
        srcWrap.appendChild(el('span', '', sourceDisplay));
        expBox.appendChild(srcWrap);
      }
      frag.appendChild(wrapRevealGrid(expBox, Boolean(opts.animateExplanation)));
    }

    return frag;
  }

  function buildTrueFalseCardElement(item, opts) {
    const {
      number,
      total,
      selectedMap,
      instantMode,
      revealAll,
      readOnly,
      omitContext,
      subject,
      onChooseTF
    } = opts;

    const q = item.q;
    const subj = subject || activeSubject;
    const topic = subj ? subj.topics.find((t) => t.id === q.topic) : null;
    const ppu = getSubjectPointsPerUnit(subj);
    const ansObj = selectedMap && typeof selectedMap === 'object' ? selectedMap : {};
    const totalStatements = q.statements.length;
    const answeredCount = q.statements.filter((st) => typeof ansObj[st.key] === 'boolean').length;
    const correctCount = q.statements.filter((st) => ansObj[st.key] === st.answer).length;
    const allAnswered = answeredCount === totalStatements;

    const frag = document.createDocumentFragment();

    // 1. Metadata bar
    const metaBar = el('div', 'q-meta');
    const metaLeft = el('div', 'q-meta-left');
    metaLeft.appendChild(el('span', 'q-number', `Câu ${number}${total ? ' / ' + total : ''}`));
    if (topic) metaLeft.appendChild(el('span', 'pill pill-accent', topic.code));
    metaLeft.appendChild(el('span', 'pill pill-tag', 'Đúng/Sai (4 nhận định)'));
    if (q.cognitiveLevel && COGNITIVE_LABELS[q.cognitiveLevel]) {
      metaLeft.appendChild(el('span', 'pill pill-cog', COGNITIVE_LABELS[q.cognitiveLevel]));
    }
    metaLeft.appendChild(el('span', `pill pill-diff-${q.difficulty}`, DIFF_LABELS[q.difficulty] || `Độ khó ${q.difficulty}`));
    if (q.sub) metaLeft.appendChild(el('span', 'pill pill-neutral', getSubLabel(q.topic, q.sub, subj)));
    metaBar.appendChild(metaLeft);
    metaBar.appendChild(el('span', 'q-id-tag', q.id));
    frag.appendChild(metaBar);

    // 2. Case Dossier + Tasks list (rendered inside card when Vertical / Review mode)
    if (!omitContext) {
      const ctxBox = el('div', 'q-context-box');
      const ctxHead = el('div', 'q-context-head');
      ctxHead.appendChild(createSvgIcon([
        'M6 2.5h5.5L15.5 6.5v11a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z',
        'M11.5 2.5v4h4',
        'M7.5 10h5',
        'M7.5 13h5'
      ], 16));
      ctxHead.appendChild(el('span', 'q-context-label', 'Tình huống sư phạm & Nhiệm vụ'));
      ctxBox.appendChild(ctxHead);

      const ctxBody = el('div', 'q-context-text');
      appendRichContent(ctxBody, q.context || '');
      ctxBox.appendChild(ctxBody);

      if (Array.isArray(q.tasks) && q.tasks.length) {
        const taskList = el('ul', 'tf-tasks-list');
        q.tasks.forEach((taskText, idx) => {
          const li = el('li', 'tf-task-item');
          li.appendChild(el('span', 'tf-task-label', `Nhiệm vụ ${idx + 1}`));
          const span = el('span', '');
          appendRichText(span, taskText);
          li.appendChild(span);
          taskList.appendChild(li);
        });
        ctxBox.appendChild(taskList);
      }
      frag.appendChild(ctxBox);
    }

    // 3. Prompt + Step Dots & Completion Indicator (Reveal only when all 4 statements are selected)
    const unitReveal = Boolean(revealAll || (instantMode && allAnswered));
    const headerMeta = el('div', 'tf-header-meta');
    const promptEl = el('div', 'q-prompt tf-prompt');
    appendRichText(promptEl, q.prompt || 'Xác định tính Đúng hoặc Sai cho các nhận định sau:');
    headerMeta.appendChild(promptEl);

    const progWrap = el('div', 'tf-progress-wrap');
    const dotsWrap = el('div', 'tf-step-dots');
    dotsWrap.setAttribute('aria-hidden', 'true');
    q.statements.forEach((st) => {
      const userVal = ansObj[st.key];
      const hasVal = typeof userVal === 'boolean';
      const dot = el('span', 'tf-step-dot', st.key);
      if (unitReveal) {
        dot.classList.add(hasVal && userVal === st.answer ? 'is-right' : 'is-wrong');
      } else if (hasVal) {
        dot.classList.add('is-chosen');
      }
      dotsWrap.appendChild(dot);
    });
    progWrap.appendChild(dotsWrap);

    const tfEarnedPts = calcItemScore(item, ansObj, subj);
    const statusText = unitReveal
      ? `✓ Kết quả: ${correctCount}/${totalStatements} ý đúng (+${formatScore(tfEarnedPts)}đ)`
      : (instantMode
        ? `Đã chọn ${answeredCount}/${totalStatements} ý • Chọn đủ 4 ý để xem đáp án`
        : `Đã chọn ${answeredCount}/${totalStatements} ý`);
    const pillEl = el('span', 'tf-progress-pill' + (allAnswered && !unitReveal ? ' is-done' : ''), statusText);
    progWrap.appendChild(pillEl);
    headerMeta.appendChild(progWrap);
    frag.appendChild(headerMeta);

    // 4. Four Statement Rows (a, b, c, d)
    const listEl = el('div', 'tf-statements-list');
    q.statements.forEach((st) => {
      const userChoice = ansObj[st.key];
      const hasRowChoice = typeof userChoice === 'boolean';
      const rowReveal = unitReveal;
      const rowLocked = Boolean(readOnly || unitReveal);
      const rowCorrect = hasRowChoice && userChoice === st.answer;

      const row = el('div', 'tf-row');
      if (rowReveal) {
        if (hasRowChoice) row.classList.add(rowCorrect ? 'tf-correct' : 'tf-wrong');
      } else if (hasRowChoice) {
        row.classList.add('tf-selected');
      }

      const rowMain = el('div', 'tf-row-main');
      const left = el('div', 'tf-row-left');
      left.appendChild(el('span', 'tf-letter', `${st.key})`));
      const stText = el('div', 'tf-text');
      appendRichText(stText, st.text);
      left.appendChild(stText);

      const toggleGrp = el('div', 'tf-toggle-group');
      toggleGrp.setAttribute('role', 'group');
      toggleGrp.setAttribute('aria-label', `Chọn Đúng hoặc Sai cho ý ${st.key}`);

      [
        { val: true, label: '✓ Đúng' },
        { val: false, label: '✕ Sai' }
      ].forEach((opt) => {
        const btn = el('button', 'tf-choice-btn', opt.label);
        btn.type = 'button';
        const isChosen = hasRowChoice && userChoice === opt.val;
        btn.setAttribute('aria-pressed', String(isChosen));

        if (rowReveal) {
          if (st.answer === opt.val) {
            btn.classList.add('is-right');
          } else if (isChosen && st.answer !== opt.val) {
            btn.classList.add('is-wrong');
          }
          if (opts.justAnsweredTF && opts.justAnsweredTF.key === st.key && opt.val === userChoice && window.ZINCATE_MOTION) {
            if (rowCorrect) {
              btn.classList.add('motion-answer-correct');
              if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
                window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-correct', 480);
              }
            } else {
              btn.classList.add('motion-answer-wrong');
              if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
                window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-wrong', 300);
              }
            }
          }
        } else if (isChosen) {
          btn.classList.add('is-chosen');
        }

        if (rowLocked) {
          btn.disabled = true;
        } else if (typeof onChooseTF === 'function') {
          btn.addEventListener('click', () => onChooseTF(st.key, opt.val));
        }
        toggleGrp.appendChild(btn);
      });

      rowMain.append(left, toggleGrp);
      row.appendChild(rowMain);

      if (rowReveal) {
        const fb = el('div', 'tf-row-feedback');
        const statusRow = el('div', 'tf-fb-status-row');
        const answerLabel = st.answer ? 'Đúng' : 'Sai';

        const hasProgressiveScale = Boolean(subj && subj.examConfig && Array.isArray(subj.examConfig.tfScoringScale));
        if (!hasRowChoice) {
          statusRow.appendChild(el('span', 'tf-fb-badge neutral', `ⓘ Chưa chọn • Đáp án: ${answerLabel}`));
        } else if (rowCorrect) {
          const goodBadge = el('span', 'tf-fb-badge good');
          goodBadge.appendChild(createCheckIcon(Boolean(opts.justAnsweredTF)));
          goodBadge.appendChild(document.createTextNode(hasProgressiveScale ? `Chính xác • Đáp án: ${answerLabel}` : `Chính xác (+${formatScore(ppu)}đ)`));
          statusRow.appendChild(goodBadge);
        } else {
          statusRow.appendChild(el('span', 'tf-fb-badge bad', `✕ Chưa đúng • Đáp án: ${answerLabel}`));
        }

        if (st.cognitiveLevel && COGNITIVE_LABELS[st.cognitiveLevel]) {
          statusRow.appendChild(el('span', 'tf-cog-pill', COGNITIVE_LABELS[st.cognitiveLevel]));
        }
        if (st.misconception) {
          const mLabel = MISCONCEPTION_LABELS[st.misconception] || st.misconception;
          statusRow.appendChild(el('span', 'opt-fb-tag', mLabel));
        }
        fb.appendChild(statusRow);

        if (st.explanation) {
          const expP = el('div', 'tf-fb-explanation');
          appendRichText(expP, st.explanation);
          fb.appendChild(expP);
        }
        if (!st.answer && st.correction) {
          const corrBox = el('div', 'tf-fb-correction');
          corrBox.appendChild(el('span', 'tf-fb-correction-label', 'Sửa thành nhận định đúng:'));
          const corrSpan = document.createElement('span');
          appendRichText(corrSpan, st.correction);
          corrBox.appendChild(corrSpan);
          fb.appendChild(corrBox);
        }
        row.appendChild(wrapRevealGrid(fb, Boolean(opts.justAnsweredTF)));
      }

      listEl.appendChild(row);
    });
    frag.appendChild(listEl);

    // 5. Overall Summary + Takeaway + Source when all 4 rows revealed or full reveal
    if (unitReveal) {
      const sumBox = el('div', 'tf-summary-bar');
      const tfMaxPts = getItemMaxScore(item, subj);
      sumBox.appendChild(el(
        'div',
        'tf-summary-title',
        `Tổng kết câu Đúng/Sai: ${correctCount}/${totalStatements} nhận định đúng (${formatScore(tfEarnedPts)} / ${formatScore(tfMaxPts)} điểm)`
      ));

      if (q.evidenceClauses && q.evidenceClauses.length) {
        const evRow = el('div', 'evidence-jump-row');
        evRow.appendChild(el('span', 'evidence-jump-label', 'Căn cứ ngữ liệu:'));
        q.evidenceClauses.forEach((cNum) => {
          const chip = el('button', 'evidence-jump-chip', `(${cNum})`);
          chip.type = 'button';
          chip.setAttribute('aria-label', `Xem nhận định (${cNum}) trong ngữ liệu`);
          if (typeof opts.onJumpClause === 'function') {
            chip.addEventListener('click', () => opts.onJumpClause(cNum));
          }
          evRow.appendChild(chip);
        });
        sumBox.appendChild(evRow);
      }

      if (q.takeaway) {
        const takeawayBox = el('div', 'q-takeaway-box');
        takeawayBox.appendChild(el('span', 'q-takeaway-label', 'Ghi nhớ cốt lõi'));
        const takeawayText = el('div', 'q-takeaway-text');
        appendRichText(takeawayText, q.takeaway);
        takeawayBox.appendChild(takeawayText);
        sumBox.appendChild(takeawayBox);
      }

      if (q.source) {
        const srcWrap = el('div', 'explanation-source');
        srcWrap.appendChild(createSvgIcon([
          'M2.5 4.2c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.6c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.2z',
          'M10 6.3v11.4'
        ], 15));
        srcWrap.appendChild(el('span', 'explanation-source-label', 'Nguồn tham chiếu:'));
        srcWrap.appendChild(el('span', '', q.source));
        sumBox.appendChild(srcWrap);
      }

      frag.appendChild(wrapRevealGrid(sumBox, Boolean(opts.justAnsweredTF)));
    }

    return frag;
  }

  /* -------------------- DUAL LAYOUT ENGINE (SPLIT vs VERTICAL PAPER MODE) -------------------- */
  function setReadingLayout(mode) {
    const next = mode === 'vertical' ? 'vertical' : 'split';
    if (globalSettings.readingLayout === next) return;
    globalSettings.readingLayout = next;
    saveGlobalSettings();

    if (currentRouteView === 'practice' && practice.active) renderPracticeCurrent();
    else if (currentRouteView === 'exam' && exam.status === 'active') renderExamCurrent();
    else if (currentRouteView === 'preview') renderPreviewView();

    announceSR(next === 'vertical' ? 'Đã chuyển sang chế độ xem dọc như bài thi giấy' : 'Đã chuyển sang chế độ chia 2 cột');
  }

  function buildLayoutModeSwitcher() {
    const currentLayout = globalSettings.readingLayout === 'vertical' ? 'vertical' : 'split';
    const wrap = el('div', 'layout-switcher');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Chọn chế độ hiển thị bố cục');

    const modes = [
      {
        id: 'split',
        label: 'Chia 2 cột',
        title: 'Ghim ngữ liệu/tình huống ở cột trái, câu hỏi ở cột phải',
        icon: ['M3 4.5h14v11H3z', 'M9.5 4.5v11']
      },
      {
        id: 'vertical',
        label: 'Xem dọc',
        title: 'Hiển thị dọc liên mạch như bài thi giấy',
        icon: ['M4 3.5h12v5H4z', 'M4 11.5h12v5H4z']
      }
    ];

    modes.forEach((m) => {
      const isAct = currentLayout === m.id;
      const btn = el('button', 'layout-switch-btn' + (isAct ? ' active' : ''));
      btn.type = 'button';
      btn.dataset.layout = m.id;
      btn.title = m.title;
      btn.setAttribute('aria-pressed', String(isAct));
      btn.appendChild(createSvgIcon(m.icon, 15));
      btn.appendChild(el('span', '', m.label));
      btn.addEventListener('click', () => setReadingLayout(m.id));
      wrap.appendChild(btn);
    });

    return wrap;
  }

  function scrollAndHighlightClause(stageRoot, clauseNum) {
    if (!stageRoot) return;
    const panel = stageRoot.querySelector('.passage-panel');
    if (!panel) return;
    if (panel.classList.contains('is-collapsed')) {
      mobilePassageCollapsed = false;
      panel.classList.remove('is-collapsed');
    }
    const seg = panel.querySelector(`.clause-seg[data-clause="${clauseNum}"]`);
    if (!seg) return;
    panel.querySelectorAll('.clause-seg.is-hover-ref').forEach((s) => s.classList.remove('is-hover-ref'));
    seg.classList.add('is-hover-ref');
    if (panel.scrollHeight > panel.clientHeight) {
      const segTop = seg.offsetTop - panel.offsetTop;
      panel.scrollTo({ top: Math.max(0, segTop - 56), behavior: 'smooth' });
    } else {
      seg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderQuestionStage(stageEl, options) {
    const {
      items,
      index,
      answers,
      instantMode,
      submitted,
      subject,
      layoutEl,
      hideHints,
      motionHint,
      onJump,
      onChooseMcq,
      onChooseTF
    } = options;
    const motion = window.ZINCATE_MOTION;
    const mHint = motionHint || null;

    const item = items[index];
    if (!item || !stageEl) return;

    stageEl.textContent = '';

    const layoutMode = globalSettings.readingLayout === 'vertical' ? 'vertical' : 'split';
    const isTF = isTrueFalseItem(item);
    const isPassage = isPassageItem(item);
    const useSplit = (isTF || isPassage) && layoutMode === 'split';

    if (layoutEl) {
      layoutEl.classList.toggle('has-split-view', useSplit);
    }
    updateMainSplitContainer(useSplit);

    // 1. Standalone MCQ (COMM004 / COMM005 Part I / POLI202 Part 1)
    if (!isTF && !isPassage) {
      const cardEl = el('article', 'question-card');
      const ansVal = answers[item.q.id];
      const hasChosen = typeof ansVal === 'number';
      const reveal = submitted || (instantMode && hasChosen);
      cardEl.appendChild(buildQuestionCardElement(item, {
        number: index + 1,
        total: items.length,
        selectedChoice: ansVal,
        reveal,
        readOnly: reveal,
        hideHints,
        subject,
        justAnsweredIdx: mHint && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
        animateExplanation: Boolean(mHint && typeof mHint.justAnsweredMcqIdx === 'number' && reveal),
        onChoose: onChooseMcq
      }));
      stageEl.appendChild(cardEl);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: null });
      }
      renderMathIn(stageEl);
      return;
    }

    // 2. True/False Group (COMM005 Part II) — Split OR Vertical Paper Mode
    if (isTF) {
      const q = item.q;
      const ansVal = answers[q.id];

      const modeBar = el('div', 'stage-mode-bar');
      const modeLeft = el('div', 'stage-mode-label');
      modeLeft.appendChild(el('span', 'pill pill-neutral', layoutMode === 'split' ? 'Chế độ Chia 2 cột: Ghim tình huống' : 'Chế độ Xem dọc: Bài thi giấy'));
      modeBar.appendChild(modeLeft);
      modeBar.appendChild(buildLayoutModeSwitcher());
      stageEl.appendChild(modeBar);

      if (layoutMode === 'vertical') {
        const cardEl = el('article', 'question-card paper-mode-card');
        cardEl.appendChild(buildTrueFalseCardElement(item, {
          number: index + 1,
          total: items.length,
          selectedMap: ansVal,
          instantMode,
          revealAll: submitted,
          readOnly: submitted,
          omitContext: false,
          subject,
          justAnsweredTF: mHint ? mHint.justAnsweredTF : undefined,
          onChooseTF
        }));
        stageEl.appendChild(cardEl);
        if (motion && typeof motion.animateQuestionTransition === 'function') {
          motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: null });
        }
        renderMathIn(stageEl);
        return;
      }

      // Split True/False: Sticky Left Case Dossier + Right 4 Statements Card
      const splitWrap = el('div', 'split-reading-stage tf-split-stage');

      const dossierPanel = el('aside', 'passage-panel tf-dossier-panel' + (mobilePassageCollapsed ? ' is-collapsed' : ''));
      dossierPanel.setAttribute('aria-label', 'Tình huống sư phạm và nhiệm vụ');

      const toggleBtn = el('button', 'passage-toggle-bar');
      toggleBtn.type = 'button';
      toggleBtn.setAttribute('aria-expanded', String(!mobilePassageCollapsed));
      toggleBtn.appendChild(el('span', '', mobilePassageCollapsed ? '▸ Mở Tình huống sư phạm để đối chiếu' : '▾ Thu gọn Tình huống sư phạm'));
      toggleBtn.appendChild(el('span', 'pill pill-neutral', `Câu ${index + 1}`));
      toggleBtn.addEventListener('click', () => {
        mobilePassageCollapsed = !mobilePassageCollapsed;
        dossierPanel.classList.toggle('is-collapsed', mobilePassageCollapsed);
        toggleBtn.setAttribute('aria-expanded', String(!mobilePassageCollapsed));
        toggleBtn.firstChild.textContent = mobilePassageCollapsed ? '▸ Mở Tình huống sư phạm để đối chiếu' : '▾ Thu gọn Tình huống sư phạm';
      });
      dossierPanel.appendChild(toggleBtn);

      const dHead = el('div', 'passage-head');
      const dHeadText = el('div');
      dHeadText.appendChild(el('div', 'passage-eyebrow', 'Tình huống sư phạm & Nhiệm vụ'));
      dHeadText.appendChild(el('h3', 'passage-title', `Bối cảnh câu ${index + 1} (${q.id})`));
      dHead.appendChild(dHeadText);
      dossierPanel.appendChild(dHead);

      const dBody = el('div', 'passage-body');
      const ctxText = el('div', 'q-context-text');
      appendRichContent(ctxText, q.context || '');
      dBody.appendChild(ctxText);

      if (Array.isArray(q.tasks) && q.tasks.length) {
        const taskList = el('ul', 'tf-tasks-list');
        q.tasks.forEach((taskText, idx) => {
          const li = el('li', 'tf-task-item');
          li.appendChild(el('span', 'tf-task-label', `Nhiệm vụ ${idx + 1}`));
          const span = el('span', '');
          appendRichText(span, taskText);
          li.appendChild(span);
          taskList.appendChild(li);
        });
        dBody.appendChild(taskList);
      }
      dossierPanel.appendChild(dBody);

      if (q.source) {
        const srcEl = el('div', 'passage-source');
        appendRichText(srcEl, q.source);
        dossierPanel.appendChild(srcEl);
      }

      const rightCol = el('div', 'split-question-col');
      const cardEl = el('article', 'question-card');
      cardEl.appendChild(buildTrueFalseCardElement(item, {
        number: index + 1,
        total: items.length,
        selectedMap: ansVal,
        instantMode,
        revealAll: submitted,
        readOnly: submitted,
        omitContext: true,
        subject,
        justAnsweredTF: mHint ? mHint.justAnsweredTF : undefined,
        onChooseTF
      }));
      rightCol.appendChild(cardEl);

      splitWrap.append(dossierPanel, rightCol);
      stageEl.appendChild(splitWrap);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, splitWrap, { index, qId: item.q.id, clusterId: null });
      }
      renderMathIn(stageEl);
      return;
    }

    // 3. Passage Cluster (POLI202) — Split OR Vertical Paper Mode (all 4 questions stacked)
    const q = item.q;
    const ansVal = answers[q.id];
    const clusterSiblings = getClusterSiblings(items, q.clusterId);
    const clusterAnsweredCount = clusterSiblings.filter(({ it }) => typeof answers[it.q.id] === 'number').length;
    const reveal = isClusterRevealed(items, item, answers, instantMode, submitted);
    const clusterTotal = clusterSiblings.length;
    const ppu = getSubjectPointsPerUnit(subject || activeSubject);

    const buildClusterProgressStrip = () => {
      if (clusterTotal <= 1 || (!instantMode && !submitted)) {
        const info = el('div', 'cluster-progress-bar');
        info.appendChild(el('span', 'cluster-progress-text', `Chùm ngữ liệu (${clusterTotal} câu hỏi độc lập)`));
        return info;
      }
      const progBar = el('div', 'cluster-progress-bar');
      const clusterCorrect = clusterSiblings.filter(({ it }) => answers[it.q.id] === it.correctIdx).length;
      const msg = reveal
        ? `Kết quả chùm: ${clusterCorrect}/${clusterTotal} câu đúng (+${formatScore(clusterCorrect * ppu)}đ)`
        : `Tiến độ chùm: ${clusterAnsweredCount}/${clusterTotal} câu đã chọn — Chọn đủ cả ${clusterTotal} câu để mở đáp án`;
      progBar.appendChild(el('span', 'cluster-progress-text' + (reveal ? ' is-complete' : ''), msg));

      const segBar = el('div', 'cluster-seg-bar');
      segBar.setAttribute('aria-hidden', 'true');
      clusterSiblings.forEach(({ it }) => {
        const sAns = answers[it.q.id];
        const sHas = typeof sAns === 'number';
        const seg = el('span', 'cluster-seg-pill');
        if (reveal) {
          seg.classList.add(sHas && sAns === it.correctIdx ? 'is-right' : 'is-wrong');
        } else if (sHas) {
          seg.classList.add('is-chosen');
        }
        segBar.appendChild(seg);
      });
      progBar.appendChild(segBar);
      return progBar;
    };

    if (layoutMode === 'vertical') {
      const paperWrap = el('div', 'paper-cluster-stage');

      const topBar = el('div', 'stage-mode-bar');
      topBar.appendChild(buildClusterProgressStrip());
      topBar.appendChild(buildLayoutModeSwitcher());
      paperWrap.appendChild(topBar);

      // Gather evidence clauses across active question (or union of revealed cluster if needed)
      const activeEvidence = reveal ? q.evidenceClauses : [];
      const passagePanel = el('section', 'passage-panel is-paper-mode');
      passagePanel.setAttribute('aria-label', 'Ngữ liệu chùm câu hỏi');

      const pHead = el('div', 'passage-head');
      const pHeadText = el('div');
      pHeadText.appendChild(el('div', 'passage-eyebrow', 'Ngữ liệu chùm đánh số • Đề giấy'));
      pHeadText.appendChild(el('h3', 'passage-title', q.clusterTitle || 'Văn bản ngữ liệu'));
      pHead.appendChild(pHeadText);
      passagePanel.appendChild(pHead);

      const pBody = el('div', 'passage-body');
      appendPassageWithClauses(pBody, q.passage, activeEvidence, reveal);
      passagePanel.appendChild(pBody);

      const paperSrc = buildPassageSourceElement(q);
      if (paperSrc) {
        passagePanel.appendChild(paperSrc);
      }
      paperWrap.appendChild(passagePanel);

      const qListWrap = el('div', 'paper-cluster-questions');
      clusterSiblings.forEach(({ it, idx }) => {
        const sibAns = answers[it.q.id];
        const cardEl = el('article', 'question-card paper-question-card' + (idx === index ? ' is-active-paper-q' : ''));
        cardEl.appendChild(buildQuestionCardElement(it, {
          number: idx + 1,
          total: items.length,
          selectedChoice: sibAns,
          reveal,
          readOnly: reveal,
          hideHints,
          subject,
          justAnsweredIdx: mHint && mHint.justAnsweredCluster && idx === index && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
          animateExplanation: Boolean(mHint && mHint.justAnsweredCluster && reveal),
          onChoose: (optIdx) => onChooseMcq(optIdx, idx),
          onOptionHoverClause: (clauseNums, isHover) => setPassageHoverHighlight(paperWrap, clauseNums, isHover),
          onJumpClause: (cNum) => scrollAndHighlightClause(paperWrap, cNum)
        }));
        qListWrap.appendChild(cardEl);
      });
      paperWrap.appendChild(qListWrap);

      stageEl.appendChild(paperWrap);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, paperWrap, { index, qId: item.q.id, clusterId: q.clusterId, clusterOnly: true });
      }
      renderMathIn(stageEl);
      return;
    }

    // Split Passage Cluster Mode (Sticky Left Passage + Right Tabs & Single Card)
    const splitWrap = el('div', 'split-reading-stage');

    const passagePanel = el('aside', 'passage-panel' + (mobilePassageCollapsed ? ' is-collapsed' : ''));
    passagePanel.setAttribute('aria-label', 'Ngữ liệu chùm câu hỏi');

    const toggleBtn = el('button', 'passage-toggle-bar');
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', String(!mobilePassageCollapsed));
    toggleBtn.appendChild(el('span', '', mobilePassageCollapsed ? '▸ Mở Ngữ liệu chùm để đối chiếu' : '▾ Thu gọn Ngữ liệu chùm'));
    toggleBtn.appendChild(el('span', 'pill pill-neutral', `Câu ${index + 1}`));
    toggleBtn.addEventListener('click', () => {
      mobilePassageCollapsed = !mobilePassageCollapsed;
      passagePanel.classList.toggle('is-collapsed', mobilePassageCollapsed);
      toggleBtn.setAttribute('aria-expanded', String(!mobilePassageCollapsed));
      toggleBtn.firstChild.textContent = mobilePassageCollapsed ? '▸ Mở Ngữ liệu chùm để đối chiếu' : '▾ Thu gọn Ngữ liệu chùm';
    });
    passagePanel.appendChild(toggleBtn);

    const pHead = el('div', 'passage-head');
    const pHeadText = el('div');
    pHeadText.appendChild(el('div', 'passage-eyebrow', 'Ngữ liệu chùm đánh số'));
    pHeadText.appendChild(el('h3', 'passage-title', q.clusterTitle || 'Văn bản ngữ liệu'));
    pHead.appendChild(pHeadText);
    passagePanel.appendChild(pHead);

    const pBody = el('div', 'passage-body');
    appendPassageWithClauses(pBody, q.passage, q.evidenceClauses, reveal);
    passagePanel.appendChild(pBody);

    const splitSrc = buildPassageSourceElement(q);
    if (splitSrc) {
      passagePanel.appendChild(splitSrc);
    }

    const rightCol = el('div', 'split-question-col');

    const modeBar = el('div', 'stage-mode-bar');
    modeBar.appendChild(buildClusterProgressStrip());
    modeBar.appendChild(buildLayoutModeSwitcher());
    rightCol.appendChild(modeBar);

    if (clusterSiblings.length > 1) {
      const tabsWrap = el('div', 'cluster-tabs');
      tabsWrap.setAttribute('role', 'tablist');
      tabsWrap.setAttribute('aria-label', 'Các câu hỏi trong chùm ngữ liệu');

      clusterSiblings.forEach(({ it, idx }) => {
        const sibAns = answers[it.q.id];
        const sibHas = typeof sibAns === 'number';

        const tabBtn = el('button', 'cluster-tab-btn');
        tabBtn.type = 'button';
        tabBtn.setAttribute('role', 'tab');
        tabBtn.setAttribute('aria-selected', String(idx === index));
        if (idx === index) tabBtn.classList.add('active');

        let mark = '';
        if (reveal) {
          const isOk = sibHas && sibAns === it.correctIdx;
          tabBtn.classList.add(isOk ? 'is-correct' : 'is-wrong');
          mark = isOk ? ' ✓' : ' ✕';
        } else if (sibHas) {
          tabBtn.classList.add('is-answered');
          mark = ' •';
        }

        tabBtn.textContent = `Câu ${idx + 1}${mark}`;
        tabBtn.addEventListener('click', () => {
          if (typeof onJump === 'function') onJump(idx);
        });
        tabsWrap.appendChild(tabBtn);
      });
      rightCol.appendChild(tabsWrap);
    }

    const cardEl = el('article', 'question-card');
    cardEl.appendChild(buildQuestionCardElement(item, {
      number: index + 1,
      total: items.length,
      selectedChoice: ansVal,
      reveal,
      readOnly: reveal,
      hideHints,
      subject,
      justAnsweredIdx: mHint && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
      animateExplanation: Boolean(mHint && mHint.justAnsweredCluster && reveal),
      onChoose: onChooseMcq,
      onOptionHoverClause: (clauseNums, isHover) => setPassageHoverHighlight(splitWrap, clauseNums, isHover),
      onJumpClause: (cNum) => scrollAndHighlightClause(splitWrap, cNum)
    }));

    rightCol.appendChild(cardEl);
    splitWrap.append(passagePanel, rightCol);
    stageEl.appendChild(splitWrap);
    if (motion && typeof motion.animateQuestionTransition === 'function') {
      motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: q.clusterId });
    }
    renderMathIn(stageEl);
  }

  /* -------------------- PALETTE HELPERS (FLAT + GROUPED SECTIONS) -------------------- */
  function buildPaletteButton(index, stateInfo, onClick) {
    const { isCurrent, isFlagged, status, subProgress } = stateInfo;
    const btn = el('button', 'pal-btn');
    btn.type = 'button';
    if (isCurrent) {
      btn.classList.add('current');
      btn.setAttribute('aria-current', 'step');
    }
    if (status === 'answered') btn.classList.add('answered');
    if (status === 'partial') btn.classList.add('partial');
    if (status === 'correct') btn.classList.add('correct');
    if (status === 'wrong') btn.classList.add('wrong');

    btn.appendChild(el('span', 'pal-num', String(index + 1)));

    let markChar = '';
    let statusLabel = 'Chưa trả lời';
    if (status === 'correct') {
      markChar = subProgress || '✓';
      statusLabel = 'Trả lời đúng';
    } else if (status === 'partial') {
      markChar = subProgress || '◐';
      statusLabel = `Đạt một phần (${subProgress || ''})`;
    } else if (status === 'wrong') {
      markChar = subProgress || '✕';
      statusLabel = 'Trả lời sai';
    } else if (status === 'answered') {
      markChar = subProgress || '•';
      statusLabel = 'Đã chọn đáp án';
    }

    if (markChar) {
      const markEl = el('span', 'pal-mark', markChar);
      markEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(markEl);
    }

    if (isFlagged) {
      const flagEl = el('span', 'pal-flag', '⚑');
      flagEl.setAttribute('aria-hidden', 'true');
      btn.appendChild(flagEl);
    }

    const labelParts = [`Câu ${index + 1}`, statusLabel];
    if (isCurrent) labelParts.push('Đang xem');
    if (isFlagged) labelParts.push('Đã gắn cờ xem lại');
    btn.setAttribute('aria-label', labelParts.join(', '));

    btn.addEventListener('click', onClick);
    return btn;
  }

  function getPaletteItemStatus(item, ansVal, isReveal) {
    if (isTrueFalseItem(item)) {
      const total = getItemCommandCount(item);
      const answered = getItemAnsweredCommandCount(item, ansVal);
      if (isReveal) {
        const right = getItemCorrectCommandCount(item, ansVal);
        if (answered === 0 && right === 0) return { status: 'wrong', subProgress: `0/${total}` };
        if (right === total) return { status: 'correct', subProgress: `${right}/${total}` };
        if (right === 0) return { status: 'wrong', subProgress: `0/${total}` };
        return { status: 'partial', subProgress: `${right}/${total}` };
      }
      if (answered === 0) return { status: 'unanswered', subProgress: '' };
      if (answered < total) return { status: 'partial', subProgress: `${answered}/${total}` };
      return { status: 'answered', subProgress: `${answered}/${total}` };
    }

    const hasC = typeof ansVal === 'number';
    if (isReveal && hasC) {
      return { status: ansVal === item.correctIdx ? 'correct' : 'wrong', subProgress: '' };
    }
    return { status: hasC ? 'answered' : 'unanswered', subProgress: '' };
  }

  function renderPalette(containerEl, cfg) {
    const { items, currentIndex, answers, flagged, instant, submitted, isExamGrid, sections, onSelect } = cfg;
    containerEl.textContent = '';

    const renderRange = (startIdx, endIdx, gridParent) => {
      for (let i = startIdx; i < endIdx; i++) {
        const item = items[i];
        if (!item) continue;
        const ansVal = answers[item.q.id];
        const isReveal = isTrueFalseItem(item)
          ? isTrueFalseRevealed(item, ansVal, instant, submitted)
          : (isPassageItem(item)
            ? isClusterRevealed(items, item, answers, instant, submitted)
            : Boolean(submitted || (instant && typeof ansVal === 'number')));
        const st = getPaletteItemStatus(item, ansVal, isReveal);
        const btn = buildPaletteButton(i, {
          isCurrent: i === currentIndex,
          isFlagged: flagged.has(item.q.id),
          status: st.status,
          subProgress: st.subProgress
        }, () => onSelect(i));
        gridParent.appendChild(btn);
      }
    };

    if (Array.isArray(sections) && sections.length > 1) {
      let cursor = 0;
      sections.forEach((sec) => {
        const end = Math.min(items.length, cursor + sec.count);
        if (end <= cursor) return;
        const secBox = el('div', 'palette-section');
        secBox.appendChild(el('div', 'palette-section-title', sec.label));
        const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
        renderRange(cursor, end, grid);
        secBox.appendChild(grid);
        containerEl.appendChild(secBox);
        cursor = end;
      });
      if (cursor < items.length) {
        const secBox = el('div', 'palette-section');
        const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
        renderRange(cursor, items.length, grid);
        secBox.appendChild(grid);
        containerEl.appendChild(secBox);
      }
      return;
    }

    const grid = el('div', 'palette-grid' + (isExamGrid ? ' exam-palette' : ''));
    renderRange(0, items.length, grid);
    containerEl.appendChild(grid);
  }

  /* -------------------- SUBJECT DASHBOARD RENDER -------------------- */
  function renderResumeBanner() {
    const banner = $('resumeSessionBanner');
    if (!banner) return;
    banner.textContent = '';

    if (exam.status === 'active' && exam.items.length > 0) {
      banner.hidden = false;
      const answered = exam.items.filter((it) => isItemFullyAnswered(it, exam.answers[it.q.id])).length;
      const timeStr = exam.durationSec > 0 ? ` • Còn ${formatTime(exam.remainingSec)}` : '';
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', `Đang có bài Thi thử ${exam.items.length} câu chưa nộp`));
      info.appendChild(el('span', 'muted', `Đã hoàn thành ${answered}/${exam.items.length} câu (đang ở câu ${exam.index + 1})${timeStr}`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục làm bài thi →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => navigateHash(`#/${activeSubjectId}/exam`));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    if (practice.active && !practice.submitted && practice.items.length > 0) {
      banner.hidden = false;
      const answered = practice.items.filter((it) => isItemFullyAnswered(it, practice.answers[it.q.id])).length;
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', `Phiên luyện tập đang mở: ${practice.title}`));
      info.appendChild(el('span', 'muted', `Đã hoàn thành ${answered}/${practice.items.length} câu (đang ở câu ${practice.index + 1})`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục luyện tập →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => navigateHash(`#/${activeSubjectId}/practice`));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    banner.hidden = true;
  }

  function renderDashboard() {
    if (!activeSubject || !activeBank) return;
    renderResumeBanner();

    const subj = activeSubject;
    const topics = activeBank.topics;
    const allQs = activeBank.allQuestions;
    const qMap = activeBank.qMap;
    const cfg = subj.examConfig;

    const heroCard = $('subjectHeroCard');
    if (heroCard) heroCard.style.borderTopColor = subj.accentVar || subj.accent;

    $('dashEyebrow').textContent = subj.eyebrow;
    $('dashTitle').textContent = subj.heroTitle;
    $('dashStartExamLabel').textContent = `Thi thử đề chuẩn ${cfg.totalItems} câu`;
    $('dashChaptersHeading').textContent = `${topics.length} Chương theo Ma trận Đề thi ${subj.code}`;
    $('dashMatrixHeading').textContent = `Cơ cấu Ma trận Đề thi ${subj.code} (${formatScore(cfg.maxScore)} điểm)`;

    const totalBank = allQs.length;
    const answeredIds = Object.keys(state.progress).filter((id) => qMap.has(id));
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => state.progress[id].isCorrect).length;
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const pctDone = totalBank ? Math.round((answeredCount / totalBank) * 100) : 0;
    const bestExam = state.examHistory.length
      ? Math.max(...state.examHistory.map((h) => h.score))
      : null;
    const avgExam = state.examHistory.length
      ? state.examHistory.reduce((acc, h) => acc + h.score, 0) / state.examHistory.length
      : null;

    const statsEl = $('dashboardStats');
    statsEl.textContent = '';
    const tiles = [
      { label: 'Tiến độ ngân hàng', val: `${answeredCount} / ${totalBank}`, sub: `Hoàn thành ${pctDone}%`, color: '' },
      { label: 'Tỉ lệ làm đúng', val: `${accuracy}%`, sub: `${correctCount} câu đúng gần nhất`, color: 'var(--success)' },
      { label: 'Điểm thi cao nhất / TB', val: bestExam !== null ? `${formatScore(bestExam)} / ${formatScore(avgExam)}` : '—', sub: `${state.examHistory.length} lần thi thử`, color: 'var(--primary-text)' },
      { label: 'Câu cần ôn / Đánh dấu', val: `${state.wrongPool.length} / ${state.starred.length}`, color: 'var(--warning)' }
    ];
    tiles.forEach((t) => {
      const tile = el('div', 'stat-tile');
      tile.appendChild(el('span', 'stat-label', t.label));
      const v = el('span', 'stat-value', t.val);
      if (t.color) v.style.color = t.color;
      tile.appendChild(v);
      if (t.sub) tile.appendChild(el('span', 'stat-sub', t.sub));
      statsEl.appendChild(tile);
    });

    // Chapter Cards
    const grid = $('topicsGrid');
    grid.textContent = '';
    grid.dataset.count = String(topics.length);
    topics.forEach((t) => {
      const qs = t.questions;
      const total = qs.length;
      let done = 0, right = 0, wrong = 0, stars = 0;
      qs.forEach((q) => {
        if (state.starred.includes(q.id)) stars++;
        if (state.wrongPool.includes(q.id)) wrong++;
        const p = state.progress[q.id];
        if (p) {
          done++;
          if (p.isCorrect) right++;
        }
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      const acc = done ? Math.round((right / done) * 100) : 0;

      const card = el('article', 'topic-card');
      card.style.setProperty('--topic-bar', t.colorVar || t.color);

      const top = el('div', 'topic-card-top');
      const left = el('div');
      left.appendChild(el('div', 'topic-index', t.indexNum || ''));
      const codeRow = el('div');
      codeRow.appendChild(el('span', 'topic-code', t.code));
      if (t.highDifficultyFocus) {
        codeRow.appendChild(el('span', 'topic-focus-pill', `★ ${t.highDifficultyNote || 'Trọng tâm câu khó'}`));
      }
      left.appendChild(codeRow);
      left.appendChild(el('h3', '', t.title));
      top.appendChild(left);
      top.appendChild(el('span', 'topic-weight', `${t.examCount} ${cfg.unitLabel} • ${formatScore(t.examPoints)}đ`));
      card.appendChild(top);

      const progBox = el('div', 'topic-progress-box');
      const metrics = el('div', 'topic-metrics');
      metrics.style.marginBottom = '6px';
      metrics.appendChild(el('span', '', `Đã làm: ${done}/${total} (${pct}%)`));
      metrics.appendChild(el('span', '', `Đúng: ${done ? acc + '%' : '—'}`));
      progBox.appendChild(metrics);

      const track = el('div', 'progress-track');
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', `Tiến độ ${t.code}`);
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', String(total));
      track.setAttribute('aria-valuenow', String(done));
      const fill = el('div', 'progress-fill');
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      progBox.appendChild(track);
      card.appendChild(progBox);

      const footer = el('div', 'topic-card-footer');
      const subUnit = subj.subUnitLabel || 'nhóm';
      footer.appendChild(el('span', 'topic-footer-meta', `${Object.keys(t.subs).length} ${subUnit} • ${wrong} sai • ${stars} sao`));

      const btn = el('button', 'btn btn-secondary btn-sm', 'Luyện ngay →');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Luyện ngay ${t.code}: ${t.title}`);
      btn.addEventListener('click', () => {
        $('filterTopic').value = t.id;
        populateSubFilter(t.id);
        $('filterSub').value = 'all';
        if ($('filterType')) $('filterType').value = 'all';
        $('filterDifficulty').value = 'all';
        if ($('filterCognitive')) $('filterCognitive').value = 'all';
        $('filterTag').value = 'all';
        $('filterStatus').value = 'all';
        startPracticeSession();
        navigateHash(`#/${subj.id}/practice`);
      });
      footer.appendChild(btn);
      card.appendChild(footer);

      grid.appendChild(card);
    });

    // Matrix Proportional Bar Visual + Summary Table
    const totalUnits = cfg.totalCommands || cfg.totalItems;
    const barVis = $('matrixBarVisual');
    if (barVis) {
      barVis.textContent = '';
      const strip = el('div', 'matrix-strip');
      const legend = el('div', 'matrix-legend');
      topics.forEach((t) => {
        const pct = totalUnits ? Math.round((t.examCount / totalUnits) * 100) : 0;
        const seg = el('div', 'matrix-seg');
        seg.style.width = `${pct}%`;
        seg.style.setProperty('--seg-color', t.colorVar || t.color);
        strip.appendChild(seg);

        const legItem = el('span', 'matrix-legend-item');
        const dot = el('span', 'matrix-dot');
        dot.style.background = t.colorVar || t.color;
        legItem.appendChild(dot);
        legItem.appendChild(document.createTextNode(`${t.code}: ${t.examCount} ${cfg.unitLabel} (${pct}%)`));
        legend.appendChild(legItem);
      });
      barVis.append(strip, legend);
    }

    $('matrixColUnitHeader').textContent = `Số ${cfg.unitLabel}`;
    $('matrixTotalLabel').textContent = `Tổng đề thi chuẩn (${cfg.durationMin} phút)`;
    $('matrixTotalCount').textContent = String(totalUnits);
    $('matrixTotalPoints').textContent = formatScore(cfg.maxScore);

    const tbody = $('matrixSummaryBody');
    tbody.textContent = '';
    topics.forEach((t) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.textContent = t.code;
      const td2 = document.createElement('td');
      td2.textContent = t.focusArea;
      const td3 = el('td', 'num', String(t.examCount));
      const td4 = el('td', 'num', formatScore(t.examPoints));
      tr.append(td1, td2, td3, td4);
      tbody.appendChild(tr);
    });

    // Exam History
    const histEl = $('examHistoryList');
    const clearBtn = $('btnClearHistory');
    histEl.textContent = '';
    if (!state.examHistory.length) {
      clearBtn.hidden = true;
      histEl.appendChild(el('div', 'empty-state', 'Chưa có lịch sử thi thử.'));
    } else {
      clearBtn.hidden = false;
      state.examHistory.slice(0, 6).forEach((h) => {
        const dt = new Date(h.date);
        const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
        const row = el('div', 'history-item');
        const info = el('div');
        info.appendChild(el('strong', '', `${h.correctCount}/${h.total} ${h.unitLabel || cfg.unitLabel} đúng`));
        info.appendChild(el('div', 'history-meta', `${dateStr} • Làm trong ${formatTime(h.durationUsedSec || 0)}`));
        row.appendChild(info);
        row.appendChild(el('div', 'history-score', `${formatScore(h.score)} / ${formatScore(cfg.maxScore)}đ`));
        histEl.appendChild(row);
      });
    }

    renderPsychometricsPanel();
  }

  function renderPsychometricsPanel() {
    const body = $('psychometricsBody');
    const badge = $('psychoSampleBadge');
    if (!body || !activeBank || !activeSubject) return;
    body.textContent = '';

    const allQs = activeBank.allQuestions;
    let totalAttempts = 0;
    let attemptedItems = 0;
    let totalCorrectAttempts = 0;
    const misconceptionCounts = new Map();
    const misconceptionQuestionIds = new Map();
    const itemEmpirical = [];

    allQs.forEach((q) => {
      const p = state.progress[q.id];
      if (!p || !p.attempts) return;
      attemptedItems += 1;
      totalAttempts += p.attempts;
      const rightCnt = typeof p.correctCount === 'number'
        ? p.correctCount
        : Math.max(0, p.attempts - (p.wrongCount || 0));
      totalCorrectAttempts += rightCnt;
      const pVal = p.attempts > 0 ? rightCnt / p.attempts : 0;

      if (q.type === 'mcq' && Array.isArray(p.optionCounts) && Array.isArray(q.misconceptionTags)) {
        p.optionCounts.forEach((cnt, optIdx) => {
          if (cnt > 0 && optIdx !== q.answer && q.misconceptionTags[optIdx]) {
            const tag = q.misconceptionTags[optIdx];
            misconceptionCounts.set(tag, (misconceptionCounts.get(tag) || 0) + cnt);
            if (!misconceptionQuestionIds.has(tag)) misconceptionQuestionIds.set(tag, new Set());
            misconceptionQuestionIds.get(tag).add(q.id);
          }
        });
      }

      itemEmpirical.push({
        q,
        attempts: p.attempts,
        correctRate: pVal,
        wrongCount: p.wrongCount || 0
      });
    });

    if (badge) {
      badge.textContent = `${totalAttempts} lượt thực nghiệm (${attemptedItems}/${allQs.length} câu)`;
    }

    if (totalAttempts === 0) {
      body.appendChild(el('div', 'empty-state', 'Chưa có dữ liệu thực nghiệm.'));
      return;
    }

    const grid = el('div', 'psycho-grid');

    // Card 1: Real empirical accuracy & cognitive distribution of attempted items
    const card1 = el('div', 'psycho-card');
    card1.appendChild(el('h4', '', 'Tỉ lệ trả lời đúng thực tế'));
    const avgPct = Math.round((totalCorrectAttempts / totalAttempts) * 100);
    card1.appendChild(el('p', '', `Đạt ${avgPct}% trên tổng số ${totalAttempts} lượt trả lời (${attemptedItems} câu đã thử sức).`));
    const needWatch = itemEmpirical.filter((x) => x.correctRate < 0.6).length;
    card1.appendChild(el('p', 'psycho-note', `Số câu có tỉ lệ đúng < 60%: ${needWatch} câu.`));
    grid.appendChild(card1);

    // Card 2: Recurring Misconceptions with targeted practice buttons
    const card2 = el('div', 'psycho-card');
    card2.appendChild(el('h4', '', 'Các dạng ngộ nhận thường gặp'));
    const sortedMisc = Array.from(misconceptionCounts.entries()).sort((a, b) => b[1] - a[1]);
    if (!sortedMisc.length) {
      card2.appendChild(el('p', 'psycho-note', 'Chưa ghi nhận lỗi ngộ nhận lặp lại ở các câu MCQ đã làm.'));
    } else {
      const chipsWrap = el('div', 'misconception-chips');
      sortedMisc.slice(0, 6).forEach(([tag, cnt]) => {
        const chip = el('button', 'misconception-chip');
        chip.type = 'button';
        chip.appendChild(el('span', '', MISCONCEPTION_LABELS[tag] || tag));
        chip.appendChild(el('span', 'misconception-chip-count', `×${cnt}`));
        chip.setAttribute('aria-label', `Luyện các câu liên quan đến lỗi ${MISCONCEPTION_LABELS[tag] || tag}`);
        chip.addEventListener('click', () => {
          const ids = misconceptionQuestionIds.get(tag);
          const pool = allQs.filter((q) => ids && ids.has(q.id));
          if (pool.length) {
            startPracticeSession(pool, `Luyện khắc phục lỗi: ${MISCONCEPTION_LABELS[tag] || tag}`);
            navigateHash(`#/${activeSubjectId}/practice`);
          }
        });
        chipsWrap.appendChild(chip);
      });
      card2.appendChild(chipsWrap);
    }
    grid.appendChild(card2);

    body.appendChild(grid);
  }

  /* -------------------- MODE 1: PRACTICE -------------------- */
  function initFilterOptions() {
    if (!activeSubject || !activeBank) return;
    const topics = activeBank.topics;
    const allQs = activeBank.allQuestions;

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
    Object.entries(activeSubject.tagLabels || {}).forEach(([k, label]) => {
      tagSelect.appendChild(new Option(label, k));
    });

    // Dynamic Question Types per subject
    const typeField = $('filterTypeField');
    const typeSelect = $('filterType');
    typeSelect.textContent = '';
    typeSelect.appendChild(new Option('Tất cả dạng câu hỏi', 'all'));
    const qTypes = Array.isArray(activeSubject.questionTypes) ? activeSubject.questionTypes : ['mcq'];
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
    $('chkInstantFeedback').checked = state.settings.instantFeedback;
    $('chkShufflePractice').checked = state.settings.shufflePractice;
  }

  function populateSubFilter(topicId) {
    if (!activeBank) return;
    const subSelect = $('filterSub');
    subSelect.textContent = '';
    subSelect.appendChild(new Option('Tất cả nhóm kiến thức', 'all'));

    const list = topicId === 'all' ? activeBank.topics : activeBank.topics.filter((t) => t.id === topicId);
    list.forEach((t) => {
      Object.entries(t.subs).forEach(([key, label]) => {
        const cnt = t.questions.filter((q) => q.sub === key).length;
        const text = topicId === 'all' ? `[${t.code}] ${label} (${cnt})` : `${label} (${cnt} câu)`;
        subSelect.appendChild(new Option(text, `${t.id}::${key}`));
      });
    });
  }

  function getFilteredPracticeQuestions() {
    if (!activeBank) return [];
    const topicVal = $('filterTopic').value;
    const subVal = $('filterSub').value;
    const typeVal = $('filterType') ? $('filterType').value : 'all';
    const diffVal = $('filterDifficulty').value;
    const cogVal = $('filterCognitive') ? $('filterCognitive').value : 'all';
    const tagVal = $('filterTag').value;
    const statusVal = $('filterStatus').value;

    return activeBank.allQuestions.filter((q) => {
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      if (subVal !== 'all') {
        const [tId, sKey] = subVal.split('::');
        if (q.topic !== tId || q.sub !== sKey) return false;
      }
      if (typeVal !== 'all' && q.type !== typeVal) return false;
      if (diffVal !== 'all' && String(q.difficulty) !== diffVal) return false;
      if (cogVal !== 'all' && q.cognitiveLevel !== cogVal) return false;
      if (tagVal !== 'all' && q.tag !== tagVal) return false;
      if (statusVal === 'unanswered' && state.progress[q.id]) return false;
      if (statusVal === 'wrong' && !state.wrongPool.includes(q.id)) return false;
      if (statusVal === 'starred' && !state.starred.includes(q.id)) return false;
      return true;
    });
  }

  function updatePracticeMatchCount() {
    const matched = getFilteredPracticeQuestions();
    $('practiceMatchCount').textContent = `Tìm thấy ${matched.length} câu hỏi phù hợp với bộ lọc hiện tại.`;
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
    const prog = state.progress[q.id];
    const inWrongPool = state.wrongPool.includes(q.id);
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
      unseenCount: u.items.filter((q) => !state.progress[q.id]).length
    }));
    if (limit >= list.length) {
      const flatAll = [];
      shuffle(units, rng).forEach((u) => {
        flatAll.push(...u.items);
      });
      return flatAll;
    }

    const totalUnseen = list.filter((q) => !state.progress[q.id]).length;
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
      showToast('Không có câu hỏi nào phù hợp bộ lọc. Hãy thử điều chỉnh lại!');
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

    practice.active = true;
    practice.items = list.map((q) => buildSessionItem(q, shouldShuffle, practiceRng));
    practice.index = 0;
    practice.answers = {};
    practice.flagged = new Set();
    practice.instant = $('chkInstantFeedback').checked;
    practice.submitted = false;
    practice.title = customTitle || buildPracticeTitle();

    $('practiceFilterPanel').hidden = true;
    $('practiceWorkspace').hidden = false;
    $('pracSummaryBanner').hidden = true;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('pracQuestionStage'));
    }
    renderPracticeCurrent();
    saveSessionDrafts();

    const newCount = list.filter((q) => !state.progress[q.id]).length;
    const reviewCount = list.length - newCount;
    if (newCount > 0 && reviewCount > 0) {
      showToast(`Bắt đầu phiên ${list.length} câu (${newCount} câu mới, ${reviewCount} câu ôn lại)`);
    } else if (newCount > 0) {
      showToast(`Bắt đầu phiên ${list.length} câu (${newCount} câu mới)`);
    } else {
      showToast(`Bắt đầu phiên ${list.length} câu (${reviewCount} câu ôn lại)`);
    }
  }

  function buildPracticeTitle() {
    const topicVal = $('filterTopic').value;
    const subVal = $('filterSub').value;
    if (subVal !== 'all') {
      const [tId, sKey] = subVal.split('::');
      const t = activeBank && activeBank.topicMap.get(tId);
      return t ? `${t.code} — ${getSubLabel(tId, sKey)}` : 'Luyện tập';
    }
    if (topicVal === 'all') return 'Luyện tập tổng hợp';
    const t = activeBank && activeBank.topicMap.get(topicVal);
    return t ? `${t.code} — ${t.shortTitle}` : 'Luyện tập';
  }

  function renderPracticeCurrent(motionHint) {
    const item = practice.items[practice.index];
    if (!item) return;

    const total = practice.items.length;
    const answeredCnt = practice.items.filter((it) => isItemFullyAnswered(it, practice.answers[it.q.id])).length;

    $('pracSessionLabel').textContent = practice.title;
    $('pracProgressText').textContent = `Câu ${practice.index + 1} / ${total} • Đã làm ${answeredCnt}/${total}`;
    $('btnPracSubmitBatch').hidden = practice.instant || practice.submitted;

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

    renderQuestionStage($('pracQuestionStage'), {
      items: practice.items,
      index: practice.index,
      answers: practice.answers,
      instantMode: practice.instant,
      submitted: practice.submitted,
      subject: activeSubject,
      layoutEl: $('practiceWorkspace'),
      motionHint: motionHint || null,
      onJump: (idx) => {
        practice.index = idx;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${idx + 1}`);
      },
      onChooseMcq: handlePracticeChooseMcq,
      onChooseTF: handlePracticeChooseTF
    });

    $('btnPracPrev').disabled = practice.index === 0;
    $('btnPracNext').disabled = practice.index === total - 1;

    const starred = isStarred(item.q.id);
    $('btnPracStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnPracStar').setAttribute('aria-pressed', String(starred));

    const flagged = practice.flagged.has(item.q.id);
    $('btnPracFlag').textContent = flagged ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ';
    $('btnPracFlag').setAttribute('aria-pressed', String(flagged));

    renderPracticePalette();
  }

  function handlePracticeChooseMcq(displayIdx, targetIndex) {
    const useIdx = typeof targetIndex === 'number' ? targetIndex : practice.index;
    const item = practice.items[useIdx];
    if (!item || isTrueFalseItem(item) || practice.submitted) return;

    practice.index = useIdx;

    if (isPassageItem(item)) {
      if (practice.instant && isClusterComplete(practice.items, item.q.clusterId, practice.answers)) return;
      practice.answers[item.q.id] = displayIdx;

      const siblings = getClusterSiblings(practice.items, item.q.clusterId);
      const answeredInCluster = siblings.filter(({ it }) => typeof practice.answers[it.q.id] === 'number').length;

      const clusterJustDone = practice.instant && answeredInCluster === siblings.length;
      if (clusterJustDone) {
        let clusterRight = 0;
        siblings.forEach(({ it }) => {
          const ans = practice.answers[it.q.id];
          recordAnswer(it, ans);
          if (ans === it.correctIdx) clusterRight++;
        });
        announceSR(`Đã hoàn thành cả ${siblings.length} câu trong chùm! Đạt ${clusterRight} trên ${siblings.length} câu đúng.`);
      } else {
        announceSR(`Đã chọn phương án ${LETTERS[displayIdx]} cho câu ${useIdx + 1} (${answeredInCluster} trên ${siblings.length} câu trong chùm).`);
      }
      renderPracticeCurrent(clusterJustDone ? { justAnsweredMcqIdx: displayIdx, justAnsweredCluster: true } : null);
      saveSessionDrafts();
      return;
    }

    if (practice.instant && typeof practice.answers[item.q.id] === 'number') return;

    practice.answers[item.q.id] = displayIdx;
    if (practice.instant) {
      recordAnswer(item, displayIdx);
      const isRight = displayIdx === item.correctIdx;
      announceSR(isRight
        ? `Bạn chọn ${LETTERS[displayIdx]}. Chính xác!`
        : `Bạn chọn ${LETTERS[displayIdx]}. Chưa đúng, đáp án đúng là ${LETTERS[item.correctIdx]}.`);
    } else {
      announceSR(`Đã chọn phương án ${LETTERS[displayIdx]} cho câu ${useIdx + 1}`);
    }
    renderPracticeCurrent(practice.instant ? { justAnsweredMcqIdx: displayIdx } : null);
    saveSessionDrafts();
  }

  function handlePracticeChooseTF(stKey, boolVal) {
    const item = practice.items[practice.index];
    if (!item || !isTrueFalseItem(item) || practice.submitted) return;
    const prev = (practice.answers[item.q.id] && typeof practice.answers[item.q.id] === 'object')
      ? { ...practice.answers[item.q.id] }
      : {};
    if (practice.instant && isItemFullyAnswered(item, prev)) return;

    prev[stKey] = boolVal;
    practice.answers[item.q.id] = prev;

    const totalCmds = getItemCommandCount(item);
    const answeredCmds = getItemAnsweredCommandCount(item, prev);

    const tfJustDone = practice.instant && answeredCmds === totalCmds;
    if (tfJustDone) {
      recordAnswer(item, prev);
      const rightCmds = getItemCorrectCommandCount(item, prev);
      announceSR(`Đã hoàn thành đủ ${totalCmds} ý! Đạt ${rightCmds} trên ${totalCmds} lệnh đúng.`);
    } else {
      announceSR(`Ý ${stKey}: đã chọn ${boolVal ? 'Đúng' : 'Sai'} (${answeredCmds} trên ${totalCmds} ý).`);
    }

    renderPracticeCurrent(tfJustDone ? { justAnsweredTF: { key: stKey, val: boolVal } } : null);
    saveSessionDrafts();
  }

  function requestSubmitPracticeBatch() {
    if (practice.submitted) return;
    openSubmitCheckDialog({
      modeTitle: 'Nộp phiên luyện tập & chấm điểm',
      items: practice.items,
      answers: practice.answers,
      flagged: practice.flagged,
      onJump: (idx) => {
        practice.index = idx;
        renderPracticeCurrent();
        saveSessionDrafts();
      },
      onConfirm: finalizePracticeBatch
    });
  }

  function finalizePracticeBatch() {
    practice.submitted = true;
    let rightUnits = 0;
    let totalUnits = 0;
    let answeredItems = 0;

    practice.items.forEach((item) => {
      const ans = practice.answers[item.q.id];
      const uCount = getItemCommandCount(item);
      totalUnits += uCount;
      if (getItemAnsweredCommandCount(item, ans) > 0) {
        answeredItems++;
        recordAnswer(item, ans);
        rightUnits += getItemCorrectCommandCount(item, ans);
      }
    });

    const totalItems = practice.items.length;
    const pct = totalUnits ? Math.round((rightUnits / totalUnits) * 100) : 0;
    const unitLabel = activeSubject ? activeSubject.examConfig.unitLabel : 'câu';
    const banner = $('pracSummaryBanner');
    banner.hidden = false;
    banner.textContent = '';

    const left = el('div');
    left.appendChild(el('strong', '', `Kết quả phiên luyện tập: ${rightUnits} / ${totalUnits} ${unitLabel} đúng (${pct}%)`));
    left.appendChild(el('div', 'muted', `Đã trả lời ${answeredItems}/${totalItems} câu. Nhấn từng số câu ở bảng bên để xem giải thích & nguồn trích dẫn.`));

    const newBtn = el('button', 'btn btn-primary btn-sm', 'Luyện phiên mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      practice.active = false;
      updateMainSplitContainer(false);
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      updatePracticeMatchCount();
      saveSessionDrafts();
    });

    banner.append(left, newBtn);
    renderPracticeCurrent();
    saveSessionDrafts();
    showToast(`Đã nộp phiên luyện tập: ${rightUnits}/${totalUnits} ${unitLabel} đúng!`);
  }

  function renderPracticePalette() {
    const answeredCnt = practice.items.filter((it) => isItemFullyAnswered(it, practice.answers[it.q.id])).length;
    $('pracPaletteStat').textContent = `${answeredCnt}/${practice.items.length} đã làm`;

    renderPalette($('pracPalette'), {
      items: practice.items,
      currentIndex: practice.index,
      answers: practice.answers,
      flagged: practice.flagged,
      instant: practice.instant,
      submitted: practice.submitted,
      isExamGrid: false,
      sections: null,
      onSelect: (i) => {
        practice.index = i;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      }
    });
  }

  /* -------------------- MODE 2: MOCK EXAM (MULTI-SUBJECT ENGINE) -------------------- */
  function isObjectivePrintAvailable() {
    return Boolean(activeSubject && !isCustomEngineSubject(activeSubject) && window.ZincateExamPdfExport);
  }

  function createPrinterIconSvg(size) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'ui-icon');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', String(size || 16));
    svg.setAttribute('height', String(size || 16));
    svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M5 7V3.5h10V7M5 14H3.5A1.5 1.5 0 0 1 2 12.5v-4A1.5 1.5 0 0 1 3.5 7h13A1.5 1.5 0 0 1 18 8.5v4a1.5 1.5 0 0 1-1.5 1.5H15');
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('x', '5');
    r.setAttribute('y', '12');
    r.setAttribute('width', '10');
    r.setAttribute('height', '5');
    r.setAttribute('rx', '0.8');
    svg.append(p, r);
    return svg;
  }

  function openObjectivePrintDialog() {
    if (!isObjectivePrintAvailable()) return;
    const hasActiveExam = exam.status !== 'setup' && Array.isArray(exam.items) && exam.items.length > 0;
    if (hasActiveExam && !exam.examCode) {
      exam.examCode = window.ZincateExamPdfExport.generateExamCode();
      saveSessionDrafts();
    }
    const defaultDurMin = (activeSubject.examConfig && activeSubject.examConfig.durationMin) || 60;
    window.ZincateExamPdfExport.openModal({
      subject: activeSubject,
      hasActiveExam,
      getCurrentExamData: () => ({
        examCode: exam.examCode || window.ZincateExamPdfExport.generateExamCode(),
        durationMin: exam.durationSec > 0 ? Math.round(exam.durationSec / 60) : defaultDurMin,
        items: exam.items
      }),
      generateNewExamData: (excludeCode) => {
        const seed = createFreshSeed(true);
        const picked = assembleExamQuestions('matrix', seed);
        const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
        const shuffledItems = picked.map((q) => buildSessionItem(q, true, optRng));
        recordRecentExamIds(picked);
        return {
          examCode: window.ZincateExamPdfExport.generateExamCode(excludeCode),
          seed,
          durationMin: defaultDurMin,
          items: shuffledItems
        };
      },
      openModalFn: () => openModal('examPdfModal'),
      closeModalFn: () => closeModal('examPdfModal'),
      onToast: showToast
    });
  }

  function renderExamSetup() {
    if (!activeSubject || !activeBank) return;
    $('examSetupView').hidden = false;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = true;
    const setupPrintBtn = $('btnExamSetupPrintPdf');
    if (setupPrintBtn) setupPrintBtn.hidden = !isObjectivePrintAvailable();

    const cfg = activeSubject.examConfig;
    $('examSetupPill').textContent = `Đề thi thử ngẫu nhiên chuẩn Ma trận ${activeSubject.code}`;
    $('examSetupTitle').textContent = `Thi thử ${activeSubject.shortTitle} — ${cfg.totalItems} câu (${cfg.totalCommands} ${cfg.unitLabel} • ${formatScore(cfg.maxScore)}đ)`;
    $('examSetupLead').textContent = cfg.setupDescription;

    const durSelect = $('examDurationSelect');
    durSelect.textContent = '';
    (cfg.durationOptions || [45, 60, 75, 0]).forEach((m) => {
      const text = m === 0
        ? 'Không giới hạn thời gian'
        : (m === cfg.durationMin ? `${m} phút (Chuẩn ${activeSubject.code})` : `${m} phút`);
      const opt = new Option(text, String(m));
      if (m === cfg.durationMin) opt.selected = true;
      durSelect.appendChild(opt);
    });

    const wrap = $('examMatrixPreview');
    wrap.textContent = '';
    wrap.dataset.count = String(activeBank.topics.length);
    activeBank.topics.forEach((t) => {
      const card = el('div', 'matrix-mini-card');
      card.style.setProperty('--topic-bar', t.colorVar || t.color);
      card.appendChild(el('strong', '', `${t.code} • ${t.shortTitle}`));
      card.appendChild(el('span', '', `${t.examCount} ${cfg.unitLabel} (${formatScore(t.examPoints)}đ) • Kho: ${t.questions.length} câu`));
      wrap.appendChild(card);
    });
  }

  function recordRecentExamIds(pickedQuestions) {
    if (isPreviewMode || !activeSubjectId || !Array.isArray(pickedQuestions) || !pickedQuestions.length) return;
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
    const prev = Array.isArray(state.recentExamIds) ? state.recentExamIds : [];
    const merged = prev.filter((id) => !seen.has(id)).concat(newIds);
    state.recentExamIds = merged.slice(-MAX_RECENT_EXAM_IDS);
    saveSubjectState(activeSubjectId, state);
  }

  function buildExamSelectionContext(rng) {
    const recentIds = Array.isArray(state.recentExamIds) ? state.recentExamIds : [];
    const recentLen = recentIds.length;
    const recentPosMap = new Map();
    for (let i = 0; i < recentLen; i++) {
      recentPosMap.set(recentIds[i], i);
    }

    const cfg = activeSubject && activeSubject.examConfig ? activeSubject.examConfig : {};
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
      const prog = state.progress[q.id];
      if (!prog) return 1.15;
      if (state.wrongPool.includes(q.id) || prog.isCorrect === false) return 1.25;
      const cc = Math.max(1, getQuestionCorrectCount(prog));
      return Math.max(0.35, 1.0 / (1 + 0.35 * (cc - 1)));
    }

    function getQuestionWeight(q) {
      return Math.max(0.01, recencyMultiplier(recentPosMap.get(q.id), false) * masteryMultiplier(q));
    }

    function getClusterWeight(cl) {
      const clQs = activeBank ? activeBank.allQuestions.filter((q) => q.clusterId === cl.id) : [];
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
    const quotasMap = activeSubject && activeSubject.examConfig && activeSubject.examConfig.diffQuotas;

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

  function assembleExamQuestions(mixMode, seed) {
    const cfg = activeSubject.examConfig;
    const parts = cfg.parts || [];
    const usedIds = new Set();
    const usedSeed = typeof seed === 'number' ? (seed >>> 0) : createFreshSeed(true);
    const rng = mulberry32(usedSeed);
    const examCtx = buildExamSelectionContext(rng);

    // Multi-part exam (e.g. COMM005: 35 MCQ + 3 TF; POLI202: 32 MCQ + 2 Passage Clusters)
    if (parts.length > 1) {
      const assembled = [];
      parts.forEach((part) => {
        if (part.type === 'mcq') {
          let partPicked = [];
          activeBank.topics.forEach((t) => {
            const targetMcq = typeof t.examMcqCount === 'number'
              ? t.examMcqCount
              : Math.round((t.examCount / cfg.totalCommands) * part.count);
            partPicked.push(...pickMcqsForTopic(t, targetMcq, mixMode, usedIds, examCtx));
          });
          if (partPicked.length < part.count) {
            const allMcqPool = activeBank.allQuestions.filter((q) => q.type === 'mcq' && !usedIds.has(q.id));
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
          activeBank.topics.forEach((t) => {
            const targetTf = typeof t.examTfCount === 'number' ? t.examTfCount : 0;
            const tfPool = t.questions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
            weightedSampleWithoutReplacement(tfPool, targetTf, examCtx.getQuestionWeight, rng).forEach((q) => {
              usedIds.add(q.id);
              tfPicked.push(q);
            });
          });
          if (tfPicked.length < part.count) {
            const restTf = activeBank.allQuestions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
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
          const clusters = Array.from(activeBank.clusterMap.values()).filter((cl) => !usedIds.has(cl.id));
          const chosenCl = weightedSampleWithoutReplacement(
            clusters,
            part.clusterCount || 1,
            examCtx.getClusterWeight,
            rng
          );
          chosenCl.forEach((cl) => {
            usedIds.add(cl.id);
            const clQs = activeBank.allQuestions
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
    activeBank.topics.forEach((t) => {
      pickedAll.push(...pickMcqsForTopic(t, t.examCount, mixMode, usedIds, examCtx));
    });
    return shuffle(pickedAll, rng);
  }

  function beginMockExam() {
    if (!activeSubject || !activeBank) return;
    const minutes = parseInt($('examDurationSelect').value, 10);
    const mixMode = $('examDifficultyMix').value;

    const seed = createFreshSeed(true);
    const pickedAll = assembleExamQuestions(mixMode, seed);
    if (!pickedAll.length) {
      showToast('Ngân hàng câu hỏi chưa được nạp đủ để tạo đề!');
      return;
    }

    const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
    exam.status = 'active';
    exam.seed = seed;
    exam.examCode = isObjectivePrintAvailable() ? window.ZincateExamPdfExport.generateExamCode() : null;
    exam.items = pickedAll.map((q) => buildSessionItem(q, true, optRng));
    exam.index = 0;
    exam.answers = {};
    exam.flagged = new Set();
    exam.durationSec = minutes * 60;
    exam.remainingSec = minutes * 60;
    exam.startedAt = Date.now();
    exam.reviewFilter = 'all';
    exam.lastResult = null;

    recordRecentExamIds(pickedAll);

    $('examSetupView').hidden = true;
    $('examResultView').hidden = true;
    $('examActiveView').hidden = false;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('examQuestionStage'));
    }

    startExamTimer();
    renderExamCurrent();
    saveSessionDrafts();
    showToast(`Bắt đầu đề thi thử ${exam.items.length} câu (thang ${formatScore(activeSubject.examConfig.maxScore)}đ)!`);
    announceSR(`Đã bắt đầu đề thi thử ${exam.items.length} câu.`);
  }

  function startExamTimer() {
    if (exam.timerId) clearInterval(exam.timerId);
    const timerBox = $('examTimerBox');
    const display = $('examTimerDisplay');
    timerBox.classList.remove('warning');

    if (exam.durationSec === 0) {
      display.textContent = 'Không giới hạn';
      return;
    }

    if (exam.remainingSec <= 300) timerBox.classList.add('warning');
    display.textContent = formatTime(exam.remainingSec);

    exam.timerId = setInterval(() => {
      exam.remainingSec--;
      display.textContent = formatTime(exam.remainingSec);
      if (exam.remainingSec <= 300) timerBox.classList.add('warning');
      saveSessionDrafts();

      if (exam.remainingSec <= 0) {
        clearInterval(exam.timerId);
        exam.timerId = null;
        closeModal('confirmSubmitModal');
        showToast('Hết giờ làm bài! Hệ thống tự động nộp bài.');
        finalizeMockExam();
      }
    }, 1000);
  }

  function renderExamCurrent() {
    const item = exam.items[exam.index];
    if (!item || !activeSubject) return;

    const total = exam.items.length;
    const answeredCount = exam.items.filter((it) => isItemFullyAnswered(it, exam.answers[it.q.id])).length;

    $('examAnsweredCount').textContent = `${answeredCount} / ${total} câu`;
    $('examPaletteHeading').textContent = `Bảng số câu (${total})`;
    $('examFlagCount').textContent = `${exam.flagged.size} gắn cờ`;
    const activePrintBtn = $('btnExamActivePrintPdf');
    if (activePrintBtn) activePrintBtn.hidden = !isObjectivePrintAvailable();

    const progBar = $('examProgressBar');
    const progFill = $('examProgressFill');
    if (progBar && progFill) {
      const ratio = total ? answeredCount / total : 0;
      const pct = Math.round(ratio * 100);
      progBar.setAttribute('aria-valuemax', String(total));
      progBar.setAttribute('aria-valuenow', String(answeredCount));
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.setProgress === 'function') {
        window.ZINCATE_MOTION.setProgress(progFill, ratio);
      } else {
        progFill.style.width = `${pct}%`;
      }
    }

    renderQuestionStage($('examQuestionStage'), {
      items: exam.items,
      index: exam.index,
      answers: exam.answers,
      instantMode: false,
      submitted: false,
      hideHints: true,
      subject: activeSubject,
      layoutEl: $('examActiveView'),
      onJump: (idx) => {
        exam.index = idx;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${idx + 1}`);
      },
      onChooseMcq: (idx, targetIndex) => {
        const useIdx = typeof targetIndex === 'number' ? targetIndex : exam.index;
        const targetItem = exam.items[useIdx];
        if (!targetItem) return;
        exam.index = useIdx;
        exam.answers[targetItem.q.id] = idx;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Đã chọn phương án ${LETTERS[idx]} cho câu ${useIdx + 1}`);
      },
      onChooseTF: (stKey, boolVal) => {
        const prev = (exam.answers[item.q.id] && typeof exam.answers[item.q.id] === 'object')
          ? { ...exam.answers[item.q.id] }
          : {};
        prev[stKey] = boolVal;
        exam.answers[item.q.id] = prev;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Ý ${stKey}: đã chọn ${boolVal ? 'Đúng' : 'Sai'} cho câu ${exam.index + 1}`);
      }
    });

    $('btnExamPrev').disabled = exam.index === 0;
    $('btnExamNext').disabled = exam.index === total - 1;

    const starred = isStarred(item.q.id);
    $('btnExamStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnExamStar').setAttribute('aria-pressed', String(starred));

    const flagged = exam.flagged.has(item.q.id);
    $('btnExamFlag').textContent = flagged ? '⚑ Đã gắn cờ xem lại' : '⚑ Gắn cờ xem lại';
    $('btnExamFlag').setAttribute('aria-pressed', String(flagged));

    const sections = activeSubject.examConfig.parts && activeSubject.examConfig.parts.length > 1
      ? activeSubject.examConfig.parts.map((p) => ({ label: p.shortLabel || p.label, count: p.count }))
      : null;

    renderPalette($('examPalette'), {
      items: exam.items,
      currentIndex: exam.index,
      answers: exam.answers,
      flagged: exam.flagged,
      instant: false,
      submitted: false,
      isExamGrid: true,
      sections,
      onSelect: (i) => {
        exam.index = i;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      }
    });
  }

  /* -------------------- ACCESSIBLE PRE-SUBMIT CHECK DIALOG -------------------- */
  function openSubmitCheckDialog(cfg) {
    const { modeTitle, items, answers, flagged, onJump, onConfirm } = cfg;
    const total = items.length;
    const incompleteEntries = [];
    const flaggedIndices = [];

    items.forEach((it, idx) => {
      const ans = answers[it.q.id];
      const totalCmd = getItemCommandCount(it);
      const ansCmd = getItemAnsweredCommandCount(it, ans);
      if (ansCmd < totalCmd) {
        incompleteEntries.push({
          idx,
          isTF: isTrueFalseItem(it),
          missingCmds: totalCmd - ansCmd,
          totalCmd
        });
      }
      if (flagged.has(it.q.id)) flaggedIndices.push(idx);
    });

    const completedCount = total - incompleteEntries.length;
    $('confirmSubmitTitle').textContent = modeTitle || 'Kiểm tra trước khi nộp bài';

    const body = $('confirmSubmitBody');
    body.textContent = '';

    const summaryP = el('p', '');
    summaryP.style.marginTop = '0';
    if (incompleteEntries.length > 0) {
      summaryP.textContent = `Bạn đã hoàn thành ${completedCount}/${total} câu — còn ${incompleteEntries.length} câu bỏ trống hoặc chưa chọn đủ ý. Nhấn vào số câu bên dưới để quay lại bổ sung:`;
    } else if (flaggedIndices.length > 0) {
      summaryP.textContent = `Bạn đã trả lời đủ ${total}/${total} câu, nhưng còn ${flaggedIndices.length} câu đang gắn cờ xem lại:`;
    } else {
      summaryP.textContent = `Bạn đã hoàn thành đầy đủ ${total}/${total} câu hỏi và không còn câu nào gắn cờ. Bạn có chắc chắn muốn nộp bài để chấm điểm ngay?`;
    }
    body.appendChild(summaryP);

    if (incompleteEntries.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu chưa hoàn thành (${incompleteEntries.length} câu):`));
      const chips = el('div', 'jump-chips');
      incompleteEntries.forEach((entry) => {
        const label = entry.isTF && entry.missingCmds < entry.totalCmd
          ? `Câu ${entry.idx + 1} (thiếu ${entry.missingCmds}/${entry.totalCmd} ý)`
          : `Câu ${entry.idx + 1}`;
        const chip = el('button', 'jump-chip', label);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới ${label}`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(entry.idx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    if (flaggedIndices.length > 0) {
      const grp = el('div', 'submit-check-group');
      grp.appendChild(el('h4', '', `Câu gắn cờ xem lại (${flaggedIndices.length} câu):`));
      const chips = el('div', 'jump-chips');
      flaggedIndices.forEach((qIdx) => {
        const chip = el('button', 'jump-chip', `⚑ Câu ${qIdx + 1}`);
        chip.type = 'button';
        chip.setAttribute('aria-label', `Chuyển tới câu ${qIdx + 1} đang gắn cờ xem lại`);
        chip.addEventListener('click', () => {
          closeModal('confirmSubmitModal', true);
          onJump(qIdx);
        });
        chips.appendChild(chip);
      });
      grp.appendChild(chips);
      body.appendChild(grp);
    }

    pendingSubmitAction = onConfirm;
    openModal('confirmSubmitModal');
  }

  function requestFinishMockExam() {
    if (exam.status !== 'active') return;
    openSubmitCheckDialog({
      modeTitle: 'Kiểm tra bài thi thử trước khi nộp',
      items: exam.items,
      answers: exam.answers,
      flagged: exam.flagged,
      onJump: (idx) => {
        exam.index = idx;
        renderExamCurrent();
        saveSessionDrafts();
      },
      onConfirm: finalizeMockExam
    });
  }

  function finalizeMockExam() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }

    const cfg = activeSubject.examConfig;
    const durationUsedSec = exam.durationSec > 0
      ? Math.max(1, exam.durationSec - exam.remainingSec)
      : Math.round((Date.now() - (exam.startedAt || Date.now())) / 1000);

    let correctUnits = 0;
    let totalUnits = 0;
    let answeredUnits = 0;
    let totalScore = 0;
    const byTopic = {};
    const bySub = {};

    activeBank.topics.forEach((t) => {
      byTopic[t.id] = { topicId: t.id, correct: 0, total: 0, earnedPts: 0, maxPts: 0 };
      Object.keys(t.subs).forEach((sKey) => {
        bySub[`${t.id}::${sKey}`] = { topicId: t.id, sub: sKey, correct: 0, total: 0 };
      });
    });

    exam.items.forEach((item) => {
      const q = item.q;
      const ans = exam.answers[q.id];
      const uTotal = getItemCommandCount(item);
      const uAnswered = getItemAnsweredCommandCount(item, ans);
      const uCorrect = getItemCorrectCommandCount(item, ans);
      const itemPts = calcItemScore(item, ans, activeSubject);
      const itemMaxPts = getItemMaxScore(item, activeSubject);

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
        recordAnswer(item, ans);
      } else if (!state.wrongPool.includes(q.id)) {
        state.wrongPool.push(q.id);
      }
    });

    const score = Math.round(totalScore * 100) / 100;
    const result = {
      date: Date.now(),
      score,
      correctCount: correctUnits,
      answeredCount: answeredUnits,
      total: totalUnits,
      totalItems: exam.items.length,
      unitLabel: cfg.unitLabel,
      durationUsedSec,
      breakdown: Object.values(byTopic),
      subBreakdown: Object.values(bySub).filter((s) => s.total > 0)
    };

    state.examHistory.unshift(result);
    if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
    saveSubjectState(activeSubjectId, state);
    updateNavBadge();

    exam.status = 'result';
    exam.lastResult = result;
    saveSessionDrafts();
    updateMainSplitContainer(false);
    renderExamResult();
    window.scrollTo({ top: 0 });
    announceSR(`Đã nộp bài thi thử. Đạt ${formatScore(score)} trên ${formatScore(cfg.maxScore)} điểm.`);
  }

  function renderExamResult() {
    $('examSetupView').hidden = true;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = false;
    updateMainSplitContainer(false);

    const res = exam.lastResult;
    if (!res || !activeSubject) {
      renderExamSetup();
      return;
    }

    const cfg = activeSubject.examConfig;
    const unitLabel = res.unitLabel || cfg.unitLabel;
    const pct = res.total ? Math.round((res.correctCount / res.total) * 100) : 0;
    const answered = typeof res.answeredCount === 'number' ? res.answeredCount : 0;
    const blankCount = Math.max(0, res.total - answered);
    const wrongCount = Math.max(0, answered - res.correctCount);

    let rankText = 'Cần ôn củng cố nền tảng theo Chương';
    if (res.score >= 9.0) rankText = `Xuất sắc — Nắm vững toàn bộ ma trận ${activeSubject.code}!`;
    else if (res.score >= 8.0) rankText = 'Giỏi — Nền tảng vững, rà thêm câu vận dụng tình huống';
    else if (res.score >= 6.5) rankText = 'Khá — Cần luyện thêm các nhóm kiến thức còn hổng';
    else if (res.score >= 5.0) rankText = 'Đạt yêu cầu — Hãy củng cố thêm phần lý thuyết & trọng tâm';

    const hero = $('examResultHero');
    hero.textContent = '';
    if (window.ZINCATE_MOTION && !window.ZINCATE_MOTION.prefersReducedMotion()) {
      hero.classList.remove('motion-result-enter');
      void hero.offsetWidth;
      hero.classList.add('motion-result-enter');
      if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
        window.ZINCATE_MOTION.cleanupOnce(hero, 'motion-result-enter', 480);
      }
    }

    const left = el('div');
    left.appendChild(el('span', 'pill pill-accent', `Kết quả Thi thử Chuẩn Ma trận (${res.total} ${unitLabel} — ${formatScore(cfg.maxScore)}đ)`));
    const h2 = el('h2', '', rankText);
    h2.style.margin = '8px 0 4px';
    left.appendChild(h2);
    const p = el('p', 'muted', `Đúng ${res.correctCount}/${res.total} ${unitLabel} (${pct}%) • Sai: ${wrongCount} • Bỏ trống: ${blankCount} • Thời gian: ${formatTime(res.durationUsedSec)}`);
    p.style.margin = '0 0 8px';
    left.appendChild(p);
    left.appendChild(el('div', 'result-brand-stamp', `Phiếu kết quả ${activeSubject.code} • Zincate Edition`));

    const btnRow = el('div');
    btnRow.style.display = 'flex';
    btnRow.style.gap = '10px';
    btnRow.style.flexWrap = 'wrap';
    const newBtn = el('button', 'btn btn-primary', 'Làm đề thi thử mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      exam.status = 'setup';
      exam.items = [];
      exam.lastResult = null;
      saveSessionDrafts();
      renderExamSetup();
    });
    const backBtn = el('button', 'btn btn-secondary', '← Về Tổng quan');
    backBtn.type = 'button';
    backBtn.addEventListener('click', () => navigateHash(`#/${activeSubjectId}`));
    btnRow.append(newBtn, backBtn);
    if (isObjectivePrintAvailable()) {
      const printResBtn = el('button', 'btn btn-secondary');
      printResBtn.type = 'button';
      printResBtn.id = 'btnExamResultPrintPdf';
      printResBtn.appendChild(createPrinterIconSvg(16));
      printResBtn.appendChild(el('span', '', 'In / Xuất PDF đề thi'));
      printResBtn.addEventListener('click', openObjectivePrintDialog);
      btnRow.appendChild(printResBtn);
    }
    left.appendChild(btnRow);

    const gauge = el('div', 'score-gauge');
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    const ratioScore = Math.max(0, Math.min(1, res.score / cfg.maxScore));
    const dashOffset = circumference * (1 - ratioScore);
    let gaugeColor = 'var(--danger-solid)';
    if (res.score >= 8.0) gaugeColor = 'var(--success-solid)';
    else if (res.score >= 5.0) gaugeColor = 'var(--warning-solid)';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'score-gauge-svg');
    svg.setAttribute('viewBox', '0 0 152 152');
    svg.setAttribute('width', '152');
    svg.setAttribute('height', '152');
    svg.setAttribute('aria-hidden', 'true');

    const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bgCircle.setAttribute('class', 'score-gauge-bg');
    bgCircle.setAttribute('cx', '76');
    bgCircle.setAttribute('cy', '76');
    bgCircle.setAttribute('r', String(radius));

    const arcCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    arcCircle.setAttribute('class', 'score-gauge-arc');
    arcCircle.setAttribute('cx', '76');
    arcCircle.setAttribute('cy', '76');
    arcCircle.setAttribute('r', String(radius));
    arcCircle.style.stroke = gaugeColor;
    arcCircle.style.strokeDasharray = `${circumference.toFixed(2)}`;
    arcCircle.style.strokeDashoffset = `${dashOffset.toFixed(2)}`;

    svg.append(bgCircle, arcCircle);

    const center = el('div', 'score-gauge-center');
    const bigScore = el('div', 'score-big', formatScore(res.score));
    bigScore.style.color = gaugeColor;
    center.appendChild(bigScore);
    center.appendChild(el('div', 'score-sub', `/ ${formatScore(cfg.maxScore)} điểm`));

    gauge.append(svg, center);
    hero.append(left, gauge);

    const allFilterBtn = $('examReviewFilter').querySelector('[data-rfilter="all"]');
    if (allFilterBtn) allFilterBtn.textContent = `Tất cả (${exam.items.length})`;
    $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
      const isAct = b.dataset.rfilter === exam.reviewFilter;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    const bdWrap = $('examTopicBreakdown');
    bdWrap.textContent = '';
    const subBreakdownList = Array.isArray(res.subBreakdown) ? res.subBreakdown : [];

    res.breakdown.forEach((b) => {
      const t = activeBank.topicMap.get(b.topicId);
      if (!t || b.total === 0) return;
      const ratio = b.total ? Math.round((b.correct / b.total) * 100) : 0;
      const pts = typeof b.earnedPts === 'number' ? b.earnedPts : calcScoreFromUnits(b.correct, activeSubject);
      const maxPts = typeof b.maxPts === 'number' ? b.maxPts : calcScoreFromUnits(b.total, activeSubject);

      const chapterCard = el('div', 'breakdown-chapter-card');
      chapterCard.style.setProperty('--topic-bar', t.colorVar || t.color);

      const row = el('div', 'breakdown-row');
      const col1 = el('div');
      col1.appendChild(el('strong', '', `${t.code}: ${t.shortTitle}`));
      const badgeWrap = el('div');
      badgeWrap.style.marginTop = '4px';

      let badgeClass = 'pill pill-status-good';
      let badgeText = '✓ Vững';
      let barColor = 'var(--success-solid)';
      if (ratio < 60) {
        barColor = 'var(--danger-solid)';
        badgeClass = 'pill pill-status-bad';
        badgeText = '✕ Cần ôn gấp';
      } else if (ratio < 85) {
        barColor = 'var(--warning-solid)';
        badgeClass = 'pill pill-status-warn';
        badgeText = '! Cần rèn thêm';
      }
      badgeWrap.appendChild(el('span', badgeClass, badgeText));
      col1.appendChild(badgeWrap);

      const bar = el('div', 'breakdown-bar');
      const barFill = el('div', 'breakdown-bar-fill');
      barFill.style.width = `${ratio}%`;
      barFill.style.background = barColor;
      bar.appendChild(barFill);

      const col3 = el('div');
      col3.style.textAlign = 'right';
      col3.appendChild(el('strong', '', `${b.correct}/${b.total} ${unitLabel} (${ratio}%)`));
      const ptsEl = el('div', 'muted', `${formatScore(pts)} / ${formatScore(maxPts)}đ`);
      ptsEl.style.fontSize = '0.8125rem';
      col3.appendChild(ptsEl);

      const col4 = el('div');
      const trainBtn = el('button', 'btn btn-outline btn-sm', 'Luyện Chương');
      trainBtn.type = 'button';
      trainBtn.addEventListener('click', () => {
        $('filterTopic').value = t.id;
        populateSubFilter(t.id);
        $('filterSub').value = 'all';
        if ($('filterType')) $('filterType').value = 'all';
        $('filterDifficulty').value = 'all';
        if ($('filterCognitive')) $('filterCognitive').value = 'all';
        $('filterTag').value = 'all';
        $('filterStatus').value = 'all';
        startPracticeSession();
        navigateHash(`#/${activeSubjectId}/practice`);
      });
      col4.appendChild(trainBtn);

      row.append(col1, bar, col3, col4);
      chapterCard.appendChild(row);

      const topicSubs = subBreakdownList.filter((s) => s.topicId === t.id);
      if (topicSubs.length > 0) {
        const subGrid = el('div', 'sub-breakdown-grid');
        topicSubs.forEach((s) => {
          const sRatio = s.total ? Math.round((s.correct / s.total) * 100) : 0;
          const sClass = sRatio < 60 ? 'bad' : (sRatio < 85 ? 'warn' : 'good');
          const sLabel = getSubLabel(t.id, s.sub);

          const chipBtn = el('button', 'sub-breakdown-chip');
          chipBtn.type = 'button';
          chipBtn.setAttribute('aria-label', `Luyện nhóm ${sLabel} (${s.correct}/${s.total} ${unitLabel} đúng)`);
          chipBtn.appendChild(el('span', 'sub-chip-name', sLabel));
          chipBtn.appendChild(el('span', `sub-chip-stat ${sClass}`, `${s.correct}/${s.total} (${sRatio}%)`));
          chipBtn.addEventListener('click', () => {
            $('filterTopic').value = t.id;
            populateSubFilter(t.id);
            $('filterSub').value = `${t.id}::${s.sub}`;
            if ($('filterType')) $('filterType').value = 'all';
            $('filterDifficulty').value = 'all';
            if ($('filterCognitive')) $('filterCognitive').value = 'all';
            $('filterTag').value = 'all';
            $('filterStatus').value = 'all';
            startPracticeSession();
            navigateHash(`#/${activeSubjectId}/practice`);
          });
          subGrid.appendChild(chipBtn);
        });
        chapterCard.appendChild(subGrid);
      }

      bdWrap.appendChild(chapterCard);
    });

    renderExamReviewList();
  }

  function renderReviewPassageDetails(q) {
    const details = el('details', 'review-passage-box');
    const summary = el('summary', '', `Xem ngữ liệu gốc của chùm${q.clusterTitle ? ': ' + q.clusterTitle : ''}`);
    details.appendChild(summary);
    const body = el('div', 'passage-body');
    appendPassageWithClauses(body, q.passage, q.evidenceClauses, true);
    renderMathIn(body);
    details.appendChild(body);
    const revSrc = buildPassageSourceElement(q);
    if (revSrc) {
      details.appendChild(revSrc);
    }
    return details;
  }

  function renderExamReviewList() {
    const f = exam.reviewFilter;
    const filtered = exam.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (f === 'wrong') {
          return getItemCorrectCommandCount(item, exam.answers[item.q.id]) < getItemCommandCount(item);
        }
        if (f === 'flagged') return exam.flagged.has(item.q.id);
        return true;
      });

    const container = $('examReviewList');
    container.textContent = '';
    if (!filtered.length) {
      container.appendChild(el('div', 'empty-state', 'Không có câu hỏi nào trong mục lọc này.'));
      return;
    }

    filtered.forEach(({ item, idx }) => {
      const box = el('div', 'review-item-card');
      if (isPassageItem(item)) {
        box.appendChild(renderReviewPassageDetails(item.q));
      }
      if (isTrueFalseItem(item)) {
        box.appendChild(buildTrueFalseCardElement(item, {
          number: idx + 1,
          total: exam.items.length,
          selectedMap: exam.answers[item.q.id],
          instantMode: false,
          revealAll: true,
          readOnly: true,
          subject: activeSubject
        }));
      } else {
        box.appendChild(buildQuestionCardElement(item, {
          number: idx + 1,
          total: exam.items.length,
          selectedChoice: exam.answers[item.q.id],
          reveal: true,
          readOnly: true,
          subject: activeSubject
        }));
      }
      renderMathIn(box);
      container.appendChild(box);
    });
  }

  /* -------------------- MODE 3: REVIEW (WRONG & STARRED) -------------------- */
  function getReviewPoolIds() {
    if (!activeBank) return [];
    const topicVal = $('reviewTopicFilter').value;
    const rawIds = reviewTab === 'wrong' ? state.wrongPool : state.starred;
    return rawIds.filter((id) => {
      const q = activeBank.qMap.get(id);
      if (!q) return false;
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      return true;
    });
  }

  function renderReviewView() {
    if (!activeBank) return;
    $('countWrongTab').textContent = String(state.wrongPool.length);
    $('countStarTab').textContent = String(state.starred.length);

    const ids = getReviewPoolIds();
    const container = $('reviewItemsContainer');
    container.textContent = '';

    if (!ids.length) {
      container.appendChild(el('div', 'empty-state',
        reviewTab === 'wrong'
          ? 'Tuyệt vời! Hiện không có câu làm sai nào trong mục này.'
          : 'Chưa có câu hỏi nào được đánh dấu sao. Nhấn "☆ Đánh dấu sao" (hoặc phím S) khi luyện tập.'
      ));
      return;
    }

    ids.forEach((id, idx) => {
      const q = activeBank.qMap.get(id);
      const item = buildSessionItem(q, false);
      const prog = state.progress[id];
      const box = el('div', 'review-item-card');

      if (isPassageItem(item)) {
        box.appendChild(renderReviewPassageDetails(q));
      }

      if (isTrueFalseItem(item)) {
        box.appendChild(buildTrueFalseCardElement(item, {
          number: idx + 1,
          total: ids.length,
          selectedMap: prog ? prog.lastChoiceTF : undefined,
          instantMode: false,
          revealAll: true,
          readOnly: true,
          subject: activeSubject
        }));
      } else {
        box.appendChild(buildQuestionCardElement(item, {
          number: idx + 1,
          total: ids.length,
          selectedChoice: prog ? prog.lastChoiceOrig : undefined,
          reveal: true,
          readOnly: true,
          subject: activeSubject
        }));
      }

      const actRow = el('div');
      actRow.style.marginTop = '12px';
      actRow.style.display = 'flex';
      actRow.style.justifyContent = 'flex-end';
      const rmBtn = el('button', 'btn btn-ghost btn-sm', reviewTab === 'wrong' ? '✓ Đánh dấu đã nắm vững' : '✕ Bỏ đánh dấu sao');
      rmBtn.type = 'button';
      rmBtn.addEventListener('click', () => {
        if (reviewTab === 'wrong') {
          state.wrongPool = state.wrongPool.filter((x) => x !== id);
          showToast('Đã chuyển câu ra khỏi danh sách làm sai');
        } else {
          state.starred = state.starred.filter((x) => x !== id);
          showToast('Đã bỏ đánh dấu sao');
        }
        saveSubjectState(activeSubjectId, state);
        updateNavBadge();
        renderReviewView();
      });
      actRow.appendChild(rmBtn);
      box.appendChild(actRow);
      renderMathIn(box);
      container.appendChild(box);
    });
  }

  /* -------------------- VIEW 5: PREVIEW UI/UX SAMPLES (ISOLATED IN-MEMORY) -------------------- */
  function initPreviewSession(subj, rawSamples) {
    const normalized = normalizeQuestionList(rawSamples, subj);
    preview.subjectId = subj.id;
    preview.subject = subj;
    preview.mode = 'instant';
    preview.submitted = false;
    preview.items = normalized.allQuestions.map((q) => buildSessionItem(q, false));
    preview.clusters = Array.from(normalized.clusterMap.values());
    preview.activeClusterId = preview.clusters.length ? preview.clusters[0].id : null;
    preview.index = 0;
    preview.answers = {};

    $('previewSubjectBadge').textContent = `${subj.code} • ${subj.title}`;
    $('previewTitle').textContent = subj.id === 'dggd'
      ? 'Xem trước: Câu hỏi Đúng/Sai tình huống sư phạm (4 lệnh / câu)'
      : 'Xem trước: Chùm câu hỏi gắn ngữ liệu đánh số (Split-Reading)';
    $('previewDesc').textContent = subj.id === 'dggd'
      ? 'Chọn đủ cả 4 ý a–d để hệ thống tự động chấm và mở đáp án (hoặc chuyển sang Giả lập Thi thử).'
      : 'Chọn đủ cả 4 câu trong chùm để hệ thống mở đáp án & căn cứ ngữ liệu; di chuột/focus vào "Nhận định (k)" để xem định vị câu.';

    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('previewStage'));
    }
    renderPreviewView();
  }

  function renderPreviewView(motionHint) {
    if (!preview.subject || !preview.items.length) return;

    // Sync mode buttons
    $('previewModeSwitch').querySelectorAll('.seg-btn').forEach((b) => {
      const isAct = b.dataset.pmode === preview.mode;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    $('btnPreviewSubmit').hidden = preview.mode !== 'exam' || preview.submitted;

    // Cluster switcher if multiple clusters (POLI202)
    const clBar = $('previewClusterBar');
    if (preview.clusters.length > 1) {
      clBar.hidden = false;
      clBar.textContent = '';
      clBar.appendChild(el('span', 'muted', 'Chọn chùm mẫu:'));
      preview.clusters.forEach((cl, idx) => {
        const currentItem = preview.items[preview.index];
        const isCurrentCluster = currentItem && currentItem.q.clusterId === cl.id;
        const btn = el('button', `btn btn-sm ${isCurrentCluster ? 'btn-primary' : 'btn-secondary'}`, cl.title || `Chùm ${idx + 1}`);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          const targetIdx = preview.items.findIndex((it) => it.q.clusterId === cl.id);
          if (targetIdx !== -1) {
            preview.index = targetIdx;
            renderPreviewView();
          }
        });
        clBar.appendChild(btn);
      });
    } else {
      clBar.hidden = true;
    }

    // Summary banner when submitted in exam simulation mode
    const sumBanner = $('previewSummaryBanner');
    if (preview.mode === 'exam' && preview.submitted) {
      let rightUnits = 0;
      let totalUnits = 0;
      let pts = 0;
      let maxPts = 0;
      preview.items.forEach((it) => {
        totalUnits += getItemCommandCount(it);
        rightUnits += getItemCorrectCommandCount(it, preview.answers[it.q.id]);
        pts += calcItemScore(it, preview.answers[it.q.id], preview.subject);
        maxPts += getItemMaxScore(it, preview.subject);
      });
      pts = Math.round(pts * 100) / 100;
      maxPts = Math.round(maxPts * 100) / 100;
      const uLabel = preview.subject.examConfig.unitLabel;
      sumBanner.hidden = false;
      sumBanner.textContent = '';
      const left = el('div');
      left.appendChild(el('strong', '', `Kết quả chấm mẫu (${preview.subject.code}): ${rightUnits}/${totalUnits} ${uLabel} đúng (${formatScore(pts)} / ${formatScore(maxPts)}đ)`));
      left.appendChild(el('div', 'muted', 'Dữ liệu chỉ hiển thị tạm thời trên giao diện và không lưu vào localStorage.'));
      sumBanner.appendChild(left);
    } else {
      sumBanner.hidden = true;
    }

    // Render Stage
    renderQuestionStage($('previewStage'), {
      items: preview.items,
      index: preview.index,
      answers: preview.answers,
      instantMode: preview.mode === 'instant',
      submitted: preview.submitted,
      subject: preview.subject,
      layoutEl: null,
      motionHint: motionHint || null,
      onJump: (idx) => {
        preview.index = idx;
        renderPreviewView();
      },
      onChooseMcq: (displayIdx, targetIndex) => {
        const useIdx = typeof targetIndex === 'number' ? targetIndex : preview.index;
        const item = preview.items[useIdx];
        if (!item || preview.submitted) return;
        if (preview.mode === 'instant') {
          if (isPassageItem(item)) {
            if (isClusterComplete(preview.items, item.q.clusterId, preview.answers)) return;
          } else if (typeof preview.answers[item.q.id] === 'number') {
            return;
          }
        }
        preview.index = useIdx;
        preview.answers[item.q.id] = displayIdx;
        let hint = null;
        if (preview.mode === 'instant') {
          if (isPassageItem(item)) {
            if (isClusterComplete(preview.items, item.q.clusterId, preview.answers)) {
              hint = { justAnsweredMcqIdx: displayIdx, justAnsweredCluster: true };
            }
          } else {
            hint = { justAnsweredMcqIdx: displayIdx };
          }
        }
        renderPreviewView(hint);
      },
      onChooseTF: (stKey, boolVal) => {
        const item = preview.items[preview.index];
        if (!item || preview.submitted) return;
        const prev = (preview.answers[item.q.id] && typeof preview.answers[item.q.id] === 'object')
          ? { ...preview.answers[item.q.id] }
          : {};
        if (preview.mode === 'instant' && isItemFullyAnswered(item, prev)) return;
        prev[stKey] = boolVal;
        preview.answers[item.q.id] = prev;
        const tfDone = preview.mode === 'instant' && isItemFullyAnswered(item, prev);
        renderPreviewView(tfDone ? { justAnsweredTF: { key: stKey, val: boolVal } } : null);
      }
    });

    const footerNav = $('previewFooterNav');
    if (preview.items.length > 1) {
      footerNav.hidden = false;
      $('btnPreviewPrev').disabled = preview.index === 0;
      $('btnPreviewNext').disabled = preview.index === preview.items.length - 1;
      $('previewProgressText').textContent = `Mẫu ${preview.index + 1} / ${preview.items.length}`;
    } else {
      footerNav.hidden = true;
    }
  }

  /* -------------------- THEME, FONT, ACCESSIBLE MODALS, BACKUP -------------------- */
  function applyTheme(theme, opts) {
    const isDark = theme === 'dark';
    const commitTheme = () => {
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      const moon = $('iconMoon');
      const sun = $('iconSun');
      if (moon && sun) {
        moon.hidden = false;
        sun.hidden = false;
      }
      const toggleBtn = $('btnThemeToggle');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isDark));
        toggleBtn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối');
      }
      globalSettings.theme = isDark ? 'dark' : 'light';
      saveGlobalSettings();
    };
    if (opts && opts.animate && window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.transitionTheme === 'function') {
      window.ZINCATE_MOTION.transitionTheme(commitTheme, { animate: true });
    } else {
      commitTheme();
    }
  }

  function applyFontScale(scale, showFeedback) {
    const clamped = Math.max(0.84, Math.min(1.40, Number(Number(scale || 1).toFixed(2))));
    const pct = Math.round(clamped * 100);
    document.documentElement.style.setProperty('--quiz-font-scale', clamped);
    document.documentElement.style.setProperty('--font-scale', clamped);
    globalSettings.fontScale = clamped;
    saveGlobalSettings();
    const resetBtn = $('btnFontReset');
    if (resetBtn) {
      resetBtn.textContent = clamped === 1 ? 'A' : `${pct}%`;
      resetBtn.title = `Cỡ chữ hiện tại: ${pct}% (bấm để đặt lại 100%)`;
      resetBtn.classList.toggle('is-scaled', clamped !== 1);
    }
    const decBtn = $('btnFontDec');
    const incBtn = $('btnFontInc');
    if (decBtn) decBtn.disabled = clamped <= 0.84;
    if (incBtn) incBtn.disabled = clamped >= 1.40;
    announceSR(`Tỉ lệ cỡ chữ: ${pct}%`);
    if (showFeedback && typeof showToast === 'function') {
      showToast(`Cỡ chữ: ${pct}%`, 'info');
    }
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncAllSegmentedIndicators === 'function') {
      window.requestAnimationFrame(() => window.ZINCATE_MOTION.syncAllSegmentedIndicators(true, true));
    }
  }

  function getFocusableElements(root) {
    if (!root) return [];
    return Array.from(
      root.querySelectorAll('button:not([disabled]), [href], input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((elNode) => !elNode.hidden && elNode.offsetParent !== null);
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.openModalEl === 'function') {
      window.ZINCATE_MOTION.openModalEl(modal);
    } else {
      modal.hidden = false;
    }
    activeModalId = id;
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeModal(id, skipRestoreFocus) {
    const modal = $(id);
    if (!modal || (modal.hidden && !modal.classList.contains('is-open') && !modal.classList.contains('is-closing'))) return;
    const prevFocus = lastFocusedElement;
    if (activeModalId === id) activeModalId = null;
    const restoreFocus = () => {
      if (!skipRestoreFocus && prevFocus && typeof prevFocus.focus === 'function' && activeModalId !== id) {
        prevFocus.focus();
      }
    };
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.closeModalEl === 'function') {
      window.ZINCATE_MOTION.closeModalEl(modal, restoreFocus);
    } else {
      modal.hidden = true;
      restoreFocus();
    }
  }

  function exportProgressJson() {
    if (activeSubjectId && !isPreviewMode && !isCustomEngineSubject(activeSubject)) {
      saveSubjectState(activeSubjectId, state);
    }
    const subjectsData = {};
    SUBJECTS.forEach((subj) => {
      if (isEssaySubject(subj) && window.ZINCATE_ESSAY) {
        subjectsData[subj.id] = window.ZINCATE_ESSAY.loadEssayState(subj.id);
      } else if (isMathProofSubject(subj) && window.ZINCATE_MATH_PROOF) {
        subjectsData[subj.id] = window.ZINCATE_MATH_PROOF.loadState(subj.id);
      } else {
        subjectsData[subj.id] = loadSubjectState(subj.id);
      }
    });
    const payload = {
      format: 'zincate-multi-quiz-v2',
      author: 'Zincate',
      exportedAt: new Date().toISOString(),
      global: globalSettings,
      subjects: subjectsData
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `zincate-study-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã xuất tệp sao lưu toàn bộ môn học (.json)!');
  }

  function importProgressJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');

        if (parsed.format === 'zincate-multi-quiz-v2' && parsed.subjects && typeof parsed.subjects === 'object') {
          if (parsed.global && typeof parsed.global === 'object') {
            globalSettings = {
              theme: parsed.global.theme === 'dark' ? 'dark' : 'light',
              fontScale: typeof parsed.global.fontScale === 'number' ? parsed.global.fontScale : 1
            };
            saveGlobalSettings();
          }
          SUBJECTS.forEach((subj) => {
            if (parsed.subjects[subj.id]) {
              if (isEssaySubject(subj) && window.ZINCATE_ESSAY) {
                const norm = window.ZINCATE_ESSAY.normalizeEssayState(parsed.subjects[subj.id]);
                localStorage.setItem(stateStorageKey(subj.id), JSON.stringify(norm));
              } else if (isMathProofSubject(subj) && window.ZINCATE_MATH_PROOF) {
                const norm = window.ZINCATE_MATH_PROOF.normalizeState(parsed.subjects[subj.id]);
                localStorage.setItem(stateStorageKey(subj.id), JSON.stringify(norm));
              } else {
                const norm = normalizeSubjectStateObj(parsed.subjects[subj.id]);
                localStorage.setItem(stateStorageKey(subj.id), JSON.stringify(norm));
              }
            }
          });
        } else if (window.ZINCATE_ESSAY && (parsed.format === 'zincate-ppdh-toan1' || (parsed.status && typeof parsed.status === 'object' && !parsed.progress))) {
          const norm = window.ZINCATE_ESSAY.normalizeEssayState(parsed);
          localStorage.setItem(stateStorageKey('ppdh1'), JSON.stringify(norm));
        } else if (typeof parsed.progress === 'object') {
          // Legacy single-subject COMM004 backup
          const norm = normalizeSubjectStateObj(parsed);
          localStorage.setItem(stateStorageKey('ptctnt'), JSON.stringify(norm));
          if (parsed.settings) {
            applyTheme(parsed.settings.theme || 'light');
            if (typeof parsed.settings.fontScale === 'number') applyFontScale(parsed.settings.fontScale);
          }
        } else {
          throw new Error('Invalid format');
        }

        if (activeSubjectId) {
          if (isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
            window.ZINCATE_ESSAY.activate(activeSubject);
          } else if (isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
            window.ZINCATE_MATH_PROOF.activate(activeSubject);
          } else {
            state = loadSubjectState(activeSubjectId);
          }
          updateNavBadge();
        }
        applyTheme(globalSettings.theme);
        applyFontScale(globalSettings.fontScale);
        handleHashChange();
        closeModal('backupModal');
        showToast('Đã khôi phục tiến độ học tập thành công!');
      } catch {
        showToast('Tệp JSON không hợp lệ hoặc bị hỏng!');
      }
    };
    reader.readAsText(file);
  }

  /* -------------------- EVENT WIRING -------------------- */
  function bindEvents() {
    $('brandHome').addEventListener('click', () => {
      if (activeSubjectId && !isPreviewMode) {
        navigateHash(`#/${activeSubjectId}`);
      } else {
        navigateHash('#/');
      }
    });

    $('btnBackToSubjects').addEventListener('click', () => navigateHash('#/'));

    const lobbyFilterGroup = $('lobbyStatusFilter');
    if (lobbyFilterGroup) {
      lobbyFilterGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('.seg-btn');
        if (!btn || !btn.dataset.lfilter) return;
        if (btn.dataset.lfilter === lobbyFilter) return;
        lobbyFilter = btn.dataset.lfilter;
        renderSubjectsLobby({ fromFilter: true, animateCards: true });
      });
    }

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!activeSubjectId) return;
        const targetView = btn.dataset.view;
        navigateHash(targetView === 'dashboard' ? `#/${activeSubjectId}` : `#/${activeSubjectId}/${targetView}`);
      });
    });

    $('dashStartExam').addEventListener('click', () => activeSubjectId && navigateHash(`#/${activeSubjectId}/exam`));
    $('dashStartPractice').addEventListener('click', () => activeSubjectId && navigateHash(`#/${activeSubjectId}/practice`));
    $('dashReviewWrong').addEventListener('click', () => {
      if (!activeSubjectId) return;
      reviewTab = 'wrong';
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b.dataset.rtab === 'wrong';
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      navigateHash(`#/${activeSubjectId}/review`);
    });

    $('btnClearHistory').addEventListener('click', () => {
      if (!activeSubjectId || !window.confirm('Xóa toàn bộ lịch sử các lần thi thử của môn này?')) return;
      state.examHistory = [];
      saveSubjectState(activeSubjectId, state);
      renderDashboard();
    });

    $('filterTopic').addEventListener('change', (e) => {
      populateSubFilter(e.target.value);
      updatePracticeMatchCount();
    });
    ['filterSub', 'filterType', 'filterDifficulty', 'filterCognitive', 'filterTag', 'filterStatus'].forEach((id) => {
      const node = $(id);
      if (node) node.addEventListener('change', updatePracticeMatchCount);
    });
    $('chkInstantFeedback').addEventListener('change', (e) => {
      state.settings.instantFeedback = e.target.checked;
      saveSubjectState(activeSubjectId, state);
    });
    $('chkShufflePractice').addEventListener('change', (e) => {
      state.settings.shufflePractice = e.target.checked;
      saveSubjectState(activeSubjectId, state);
    });

    $('btnStartPracticeSession').addEventListener('click', () => startPracticeSession());
    $('btnPracResetFilter').addEventListener('click', () => {
      practice.active = false;
      updateMainSplitContainer(false);
      $('practiceWorkspace').hidden = true;
      $('practiceFilterPanel').hidden = false;
      updatePracticeMatchCount();
      saveSessionDrafts();
    });
    $('btnPracSubmitBatch').addEventListener('click', requestSubmitPracticeBatch);
    $('btnPracPrev').addEventListener('click', () => {
      if (practice.index > 0) {
        practice.index--;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${practice.index + 1}`);
      }
    });
    $('btnPracNext').addEventListener('click', () => {
      if (practice.index < practice.items.length - 1) {
        practice.index++;
        renderPracticeCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${practice.index + 1}`);
      }
    });
    $('btnPracStar').addEventListener('click', () => {
      const item = practice.items[practice.index];
      if (!item) return;
      toggleStar(item.q.id);
      renderPracticeCurrent();
    });
    $('btnPracFlag').addEventListener('click', () => {
      const item = practice.items[practice.index];
      if (!item) return;
      if (practice.flagged.has(item.q.id)) {
        practice.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ');
      } else {
        practice.flagged.add(item.q.id);
        announceSR('Đã gắn cờ câu hỏi');
      }
      renderPracticeCurrent();
      saveSessionDrafts();
    });

    $('btnBeginExam').addEventListener('click', beginMockExam);
    const setupPrintBtn = $('btnExamSetupPrintPdf');
    if (setupPrintBtn) setupPrintBtn.addEventListener('click', openObjectivePrintDialog);
    const activePrintBtn = $('btnExamActivePrintPdf');
    if (activePrintBtn) activePrintBtn.addEventListener('click', openObjectivePrintDialog);
    $('btnSubmitExam').addEventListener('click', requestFinishMockExam);
    $('btnSubmitExamSide').addEventListener('click', requestFinishMockExam);
    $('btnExamPrev').addEventListener('click', () => {
      if (exam.index > 0) {
        exam.index--;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${exam.index + 1}`);
      }
    });
    $('btnExamNext').addEventListener('click', () => {
      if (exam.index < exam.items.length - 1) {
        exam.index++;
        renderExamCurrent();
        saveSessionDrafts();
        announceSR(`Câu ${exam.index + 1}`);
      }
    });
    $('btnExamStar').addEventListener('click', () => {
      const item = exam.items[exam.index];
      if (!item) return;
      toggleStar(item.q.id);
      renderExamCurrent();
    });
    $('btnExamFlag').addEventListener('click', () => {
      const item = exam.items[exam.index];
      if (!item) return;
      if (exam.flagged.has(item.q.id)) {
        exam.flagged.delete(item.q.id);
        announceSR('Đã bỏ gắn cờ xem lại');
      } else {
        exam.flagged.add(item.q.id);
        announceSR('Đã gắn cờ xem lại');
      }
      renderExamCurrent();
      saveSessionDrafts();
    });
    $('examReviewFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      exam.reviewFilter = btn.dataset.rfilter;
      $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('examReviewFilter'));
      }
      renderExamReviewList();
      saveSessionDrafts();
    });

    $('reviewTabSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      reviewTab = btn.dataset.rtab;
      $('reviewTabSwitch').querySelectorAll('.seg-btn').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('reviewTabSwitch'));
      }
      renderReviewView();
    });
    $('reviewTopicFilter').addEventListener('change', renderReviewView);
    $('btnPracticeReviewSet').addEventListener('click', () => {
      const ids = getReviewPoolIds();
      if (!ids.length) { showToast('Danh sách trống!'); return; }
      const qs = ids.map((id) => activeBank.qMap.get(id)).filter(Boolean);
      startPracticeSession(qs, reviewTab === 'wrong' ? 'Ôn lại câu làm sai' : 'Ôn lại câu đánh dấu sao');
      navigateHash(`#/${activeSubjectId}/practice`);
    });
    $('btnClearReviewSet').addEventListener('click', () => {
      const label = reviewTab === 'wrong' ? 'câu làm sai' : 'câu đánh dấu sao';
      if (!window.confirm(`Xóa toàn bộ danh sách ${label}?`)) return;
      if (reviewTab === 'wrong') state.wrongPool = [];
      else state.starred = [];
      saveSubjectState(activeSubjectId, state);
      updateNavBadge();
      renderReviewView();
    });

    // Preview Controls (Zero localStorage writes)
    $('previewModeSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      preview.mode = btn.dataset.pmode;
      preview.submitted = false;
      preview.answers = {};
      renderPreviewView();
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('previewModeSwitch'));
      }
    });
    $('btnPreviewSubmit').addEventListener('click', () => {
      preview.submitted = true;
      renderPreviewView();
    });
    $('btnPreviewReset').addEventListener('click', () => {
      preview.submitted = false;
      preview.answers = {};
      renderPreviewView();
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator($('previewModeSwitch'));
      }
      showToast('Đã đặt lại mẫu xem trước');
    });
    $('btnPreviewExit').addEventListener('click', () => navigateHash('#/'));
    $('btnPreviewPrev').addEventListener('click', () => {
      if (preview.index > 0) {
        preview.index--;
        renderPreviewView();
      }
    });
    $('btnPreviewNext').addEventListener('click', () => {
      if (preview.index < preview.items.length - 1) {
        preview.index++;
        renderPreviewView();
      }
    });

    // Global Appearance & Modals
    $('btnThemeToggle').addEventListener('click', () => applyTheme(globalSettings.theme === 'dark' ? 'light' : 'dark', { animate: true }));
    $('btnFontDec').addEventListener('click', () => applyFontScale(globalSettings.fontScale - 0.08, true));
    $('btnFontReset').addEventListener('click', () => applyFontScale(1, true));
    $('btnFontInc').addEventListener('click', () => applyFontScale(globalSettings.fontScale + 0.08, true));

    $('btnConfirmSubmitNow').addEventListener('click', () => {
      const fn = pendingSubmitAction;
      pendingSubmitAction = null;
      closeModal('confirmSubmitModal', true);
      if (typeof fn === 'function') fn();
    });

    $('btnBackupModal').addEventListener('click', () => openModal('backupModal'));
    $('btnShortcuts').addEventListener('click', () => openModal('shortcutsModal'));
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) closeModal(bg.id);
      });
    });

    $('btnExportJson').addEventListener('click', exportProgressJson);
    $('btnTriggerImport').addEventListener('click', () => $('inputImportJson').click());
    $('inputImportJson').addEventListener('change', (e) => {
      importProgressJson(e.target.files[0]);
      e.target.value = '';
    });

    $('btnResetCurrentSubject').addEventListener('click', () => {
      if (!activeSubjectId) return;
      if (!window.confirm(`Xóa toàn bộ tiến độ học tập của môn ${activeSubject.code}?`)) return;
      if (isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
        window.ZINCATE_ESSAY.stopTimer();
        localStorage.removeItem(sessionStorageKey(activeSubjectId));
        window.ZINCATE_ESSAY.saveEssayState(activeSubjectId, window.ZINCATE_ESSAY.defaultEssayState());
        window.ZINCATE_ESSAY.activate(activeSubject);
        updateNavBadge();
        closeModal('backupModal');
        handleHashChange();
        showToast(`Đã xóa tiến độ môn ${activeSubject.code}.`);
        return;
      }
      if (isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
        window.ZINCATE_MATH_PROOF.stopTimer();
        localStorage.removeItem(sessionStorageKey(activeSubjectId));
        window.ZINCATE_MATH_PROOF.saveState(activeSubjectId, window.ZINCATE_MATH_PROOF.defaultState());
        window.ZINCATE_MATH_PROOF.activate(activeSubject);
        updateNavBadge();
        closeModal('backupModal');
        handleHashChange();
        showToast(`Đã đặt lại tiến độ môn ${activeSubject.code}.`);
        return;
      }
      if (exam.timerId) clearInterval(exam.timerId);
      resetRuntimeSessions();
      localStorage.removeItem(sessionStorageKey(activeSubjectId));
      state = defaultSubjectState();
      saveSubjectState(activeSubjectId, state);
      updateNavBadge();
      closeModal('backupModal');
      handleHashChange();
      showToast(`Đã đặt lại tiến độ môn ${activeSubject.code}.`);
    });

    $('btnResetAllData').addEventListener('click', () => {
      if (!window.confirm('Bạn có chắc chắn muốn xóa toàn bộ tiến độ của TẤT CẢ các môn học?')) return;
      if (exam.timerId) clearInterval(exam.timerId);
      resetRuntimeSessions();
      SUBJECTS.forEach((subj) => {
        localStorage.removeItem(stateStorageKey(subj.id));
        localStorage.removeItem(sessionStorageKey(subj.id));
      });
      state = defaultSubjectState();
      updateNavBadge();
      closeModal('backupModal');
      navigateHash('#/');
      showToast('Đã đặt lại toàn bộ tiến độ tất cả các môn.');
    });

    // Global Hash Router Listener
    window.addEventListener('hashchange', handleHashChange);

    // Global Keyboard Navigation, Modal Focus Trap & Quiz Shortcuts
    document.addEventListener('keydown', (e) => {
      if (activeModalId) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(activeModalId);
          return;
        }
        if (e.key === 'Tab') {
          const modal = $(activeModalId);
          const focusables = getFocusableElements(modal);
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      const tag = ((e.target && e.target.tagName) || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === '?') {
        e.preventDefault();
        openModal('shortcutsModal');
        return;
      }

      if (activeSubject && isEssaySubject(activeSubject) && window.ZINCATE_ESSAY) {
        if (window.ZINCATE_ESSAY.handleKeydown(e, currentRouteView)) return;
      }
      if (activeSubject && isMathProofSubject(activeSubject) && window.ZINCATE_MATH_PROOF) {
        if (window.ZINCATE_MATH_PROOF.handleKeydown(e, currentRouteView)) return;
      }

      const inPractice = currentRouteView === 'practice' && practice.active;
      const inExam = currentRouteView === 'exam' && exam.status === 'active';
      const inPreview = currentRouteView === 'preview';
      if (!inPractice && !inExam && !inPreview) return;

      const currentItem = inPractice
        ? practice.items[practice.index]
        : (inExam ? exam.items[exam.index] : preview.items[preview.index]);

      const key = e.key.toLowerCase();

      // Numeric/Letter shortcuts apply only to MCQ / Passage MCQ items
      if (currentItem && !isTrueFalseItem(currentItem)) {
        let optIdx = -1;
        if (key === '1' || key === 'a') optIdx = 0;
        else if (key === '2' || key === 'b') optIdx = 1;
        else if (key === '3' || key === 'c') optIdx = 2;
        else if (key === '4' || key === 'd') optIdx = 3;

        if (optIdx !== -1) {
          e.preventDefault();
          if (inPractice) handlePracticeChooseMcq(optIdx);
          else if (inExam) {
            exam.answers[currentItem.q.id] = optIdx;
            renderExamCurrent();
            saveSessionDrafts();
            announceSR(`Đã chọn phương án ${LETTERS[optIdx]} cho câu ${exam.index + 1}`);
          } else if (inPreview && !preview.submitted) {
            const blocked = preview.mode === 'instant' && (
              isPassageItem(currentItem)
                ? isClusterComplete(preview.items, currentItem.q.clusterId, preview.answers)
                : typeof preview.answers[currentItem.q.id] === 'number'
            );
            if (!blocked) {
              preview.answers[currentItem.q.id] = optIdx;
              renderPreviewView();
            }
          }
          return;
        }
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (inPractice && practice.index > 0) {
          practice.index--;
          renderPracticeCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${practice.index + 1}`);
        } else if (inExam && exam.index > 0) {
          exam.index--;
          renderExamCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${exam.index + 1}`);
        } else if (inPreview && preview.index > 0) {
          preview.index--;
          renderPreviewView();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (inPractice && practice.index < practice.items.length - 1) {
          practice.index++;
          renderPracticeCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${practice.index + 1}`);
        } else if (inExam && exam.index < exam.items.length - 1) {
          exam.index++;
          renderExamCurrent();
          saveSessionDrafts();
          announceSR(`Câu ${exam.index + 1}`);
        } else if (inPreview && preview.index < preview.items.length - 1) {
          preview.index++;
          renderPreviewView();
        }
      } else if (key === 's' && !inPreview) {
        e.preventDefault();
        if (inPractice) $('btnPracStar').click();
        else if (inExam) $('btnExamStar').click();
      } else if (key === 'f' && !inPreview) {
        e.preventDefault();
        if (inPractice) $('btnPracFlag').click();
        else if (inExam) $('btnExamFlag').click();
      }
    });
  }

  function init() {
    if (window.ZINCATE_ESSAY) {
      window.ZINCATE_ESSAY.initHost({
        navigateHash,
        showToast,
        updateNavBadge,
        openModal,
        closeModal
      });
    }
    if (window.ZINCATE_MATH_PROOF) {
      window.ZINCATE_MATH_PROOF.initHost({
        navigateHash,
        showToast,
        updateNavBadge,
        openModal,
        closeModal
      });
    }
    applyTheme(globalSettings.theme);
    applyFontScale(globalSettings.fontScale);
    bindEvents();

    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    handleHashChange();

    console.info(
      '%c ZINCATE %c Multi-Subject Study Suite • COMM004 / COMM005 / POLI202',
      'background:#1E3A5F;color:#FBF9F5;font-weight:700;padding:2px 6px;border-radius:3px;',
      'color:#64748B;font-weight:500;'
    );
  }

  init();

  window.addEventListener('load', () => {
    renderMathIn(document.getElementById('appRoot'));
  });
})();

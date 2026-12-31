(function () {
  'use strict';

  const MATH_DOMAINS = ['Đại số – Giải tích', 'Hình học', 'Xác suất – Thống kê'];
  const CLUSTER_LABELS = {
    activities: 'Hoạt động & Đánh giá',
    problem_solving: 'PH&GQVĐ & Hợp tác',
    typical_situations: 'Tình huống điển hình',
    programmed_diff: 'Chương trình hóa & Phân hóa'
  };
  const MASTERY_META = {
    none: { label: 'Chưa thuộc', cls: 'is-none' },
    frame: { label: 'Nhớ khung', cls: 'is-frame' },
    mastered: { label: 'Đã vững', cls: 'is-mastered' }
  };

  let hostCallbacks = {
    navigateHash: null,
    showToast: null,
    updateNavBadge: null,
    openModal: null,
    closeModal: null,
    openConfirmModal: null
  };

  function confirmAction(opts) {
    if (typeof hostCallbacks.openConfirmModal === 'function') {
      hostCallbacks.openConfirmModal(opts);
      return;
    }
    if (window.confirm(opts.message || 'Xác nhận thao tác?')) {
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
    }
  }

  let activeSubject = null;
  let essayState = null;

  // Ephemeral UI state for Practice & Review & Exam
  let pracTab = 'theory'; // 'theory' | 'practical'
  let pracSearch = '';
  let pracChapter = 'all';
  let pracStatus = 'all';
  let pracSlot = 'all';
  let pracOnlyStar = false;
  let pracOnlyNotes = false;
  let activeTheoryId = null;
  let recallRevealed = false;

  let q4TypeFilter = 'all';
  let q4TrackFilter = 'all';
  let q4DomainFilter = 'all';
  let q4DiffFilter = 'all';
  let q4RealWorldOnly = false;
  let dashTableCh = 'all';
  let dashTableSearch = '';
  let activeQ4Id = null;
  let q4RevealedSteps = 0; // 0..4 when step-by-step recall is active
  let q4StepRecall = true;

  let reviewTab = 'unmastered'; // 'unmastered' | 'starred' | 'notes'

  let examModeTab = 'clc'; // 'clc' | 'past' | 'custom'
  let examSourceFilter = 'clc-moderate'; // 'clc-moderate' | 'clc' | 'all' | 'realworld'
  let selectedPastExamId = 'exam-k74-clc';
  let customPreset = '2q-theory'; // '2q-theory' | '2q-q4' | '3q-mix'
  let customDurationMin = 45;

  let examSession = null; // { status: 'active' | 'grading', mode, title, meta, durationSec, remainingSec, elapsedSec, questions: [...], drafts: {}, scores: {}, q4Checks: {}, savedToHistory: false, startedAt }
  let examTimerId = null;

  /* -------------------- HELPERS -------------------- */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.dom && window.Zincate.Utils.dom.escapeHtml;
    if (fn) return fn(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function stripVietnamese(str) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.stripVietnamese;
    if (fn) return fn(str);
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  }

  function formatTime(sec) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.formatTime;
    if (fn) return fn(sec);
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function formatScore(val) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.formatScore;
    if (fn) return fn(val);
    return Number(val || 0).toFixed(2).replace('.', ',');
  }

  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false,
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
        });
      } catch (err) {
        // Ignore KaTeX render errors
      }
    }
  }

  function getSubjectData(subjectId) {
    const dataSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.data;
    const raw = (dataSvc && typeof dataSvc.getRawSubjectData === 'function' ? dataSvc.getRawSubjectData(subjectId) : null)
      || (window.QUIZ_DATA && window.QUIZ_DATA[subjectId]);
    return {
      theory: (raw && Array.isArray(raw.theory)) ? raw.theory : [],
      practical: (raw && Array.isArray(raw.practical)) ? raw.practical : [],
      pastExams: (raw && Array.isArray(raw.pastExams)) ? raw.pastExams : []
    };
  }

  function toast(msg) {
    if (typeof hostCallbacks.showToast === 'function') hostCallbacks.showToast(msg);
  }

  function renderFigureHtml(p) {
    if (!p || !p.figure) return '';
    return `<figure class="essay-figure-box"><img src="${escapeHtml(p.figure)}" alt="${escapeHtml(p.title || 'Hình minh họa bài toán')}" loading="lazy" />${p.figureCaption ? `<figcaption>${p.figureCaption}</figcaption>` : ''}</figure>`;
  }

  function findPracticalByRef(subjectId, refId) {
    if (!refId) return null;
    const data = getSubjectData(subjectId);
    return data.practical.find((p) => p.id === refId) || null;
  }

  /* -------------------- STORAGE & NORMALIZATION -------------------- */
  function getStorageFacade() {
    return window.Zincate && window.Zincate.Services && window.Zincate.Services.storage
      ? window.Zincate.Services.storage
      : null;
  }

  function stateKey(subjectId) {
    const facade = getStorageFacade();
    return facade && typeof facade.stateStorageKey === 'function'
      ? facade.stateStorageKey(subjectId)
      : `zincate_v3_state_${subjectId}`;
  }

  function sessionKey(subjectId) {
    const facade = getStorageFacade();
    return facade && typeof facade.sessionStorageKey === 'function'
      ? facade.sessionStorageKey(subjectId)
      : `zincate_v3_session_${subjectId}`;
  }

  function defaultEssayState() {
    return {
      version: 2,
      format: 'essay',
      mastery: {},
      starred: [],
      notes: {},
      practicalDone: {},
      practicalNotes: {},
      prefs: {
        answerMode: 'quick',
        activeRecall: false,
        cloze: false,
        showExample: true
      },
      examHistory: []
    };
  }

  function normalizeEssayState(parsed) {
    const base = defaultEssayState();
    if (!parsed || typeof parsed !== 'object') return base;

    // Support legacy standalone HTML backup (zincate-ppdh-toan1)
    if (parsed.status && typeof parsed.status === 'object' && !parsed.mastery) {
      Object.entries(parsed.status).forEach(([k, v]) => {
        if (v === 'mastered' || v === 'frame' || v === 'none') base.mastery[k] = v;
        else if (v === 2 || v === 'done') base.mastery[k] = 'mastered';
        else if (v === 1 || v === 'learning') base.mastery[k] = 'frame';
      });
    }
    if (parsed.mastery && typeof parsed.mastery === 'object') {
      Object.entries(parsed.mastery).forEach(([k, v]) => {
        if (v === 'mastered' || v === 'frame' || v === 'none') base.mastery[k] = v;
      });
    }
    if (Array.isArray(parsed.starred)) {
      base.starred = Array.from(new Set(parsed.starred.map(String)));
    } else if (parsed.starred && typeof parsed.starred === 'object') {
      base.starred = Object.keys(parsed.starred).filter((k) => parsed.starred[k]);
    }
    if (parsed.notes && typeof parsed.notes === 'object') {
      Object.entries(parsed.notes).forEach(([k, v]) => {
        if (typeof v === 'string' && v.trim()) base.notes[k] = v;
      });
    }
    if (parsed.practicalDone && typeof parsed.practicalDone === 'object') {
      Object.entries(parsed.practicalDone).forEach(([k, v]) => {
        if (v) base.practicalDone[k] = true;
      });
    }
    if (parsed.practicalNotes && typeof parsed.practicalNotes === 'object') {
      Object.entries(parsed.practicalNotes).forEach(([k, v]) => {
        if (typeof v === 'string' && v.trim()) base.practicalNotes[k] = v;
      });
    }
    if (parsed.prefs && typeof parsed.prefs === 'object') {
      base.prefs.answerMode = parsed.prefs.answerMode === 'essay' ? 'essay' : 'quick';
      base.prefs.activeRecall = Boolean(parsed.prefs.activeRecall);
      base.prefs.cloze = Boolean(parsed.prefs.cloze);
      base.prefs.showExample = parsed.prefs.showExample !== false;
    }
    if (Array.isArray(parsed.examHistory)) {
      base.examHistory = parsed.examHistory.slice(0, 60);
    }
    return base;
  }

  function loadEssayState(subjectId) {
    try {
      const facade = getStorageFacade();
      if (facade && typeof facade.readSubjectStateRaw === 'function') {
        const parsed = facade.readSubjectStateRaw(subjectId);
        return parsed ? normalizeEssayState(parsed) : defaultEssayState();
      }
      const raw = localStorage.getItem(stateKey(subjectId));
      if (!raw) return defaultEssayState();
      return normalizeEssayState(JSON.parse(raw));
    } catch {
      return defaultEssayState();
    }
  }

  function saveEssayState(subjectId, st) {
    try {
      const facade = getStorageFacade();
      if (facade && typeof facade.writeSubjectStateRaw === 'function') {
        facade.writeSubjectStateRaw(subjectId, st);
        return;
      }
      localStorage.setItem(stateKey(subjectId), JSON.stringify(st));
    } catch {
      // Ignore quota error
    }
  }

  function saveEssaySessionDraft(subjectId) {
    if (!subjectId) return;
    try {
      const facade = getStorageFacade();
      if (examSession && (examSession.status === 'active' || examSession.status === 'grading')) {
        const payload = {
          format: 'essay',
          exam: examSession
        };
        if (facade && typeof facade.writeSubjectSessionRaw === 'function') {
          facade.writeSubjectSessionRaw(subjectId, payload);
        } else {
          localStorage.setItem(sessionKey(subjectId), JSON.stringify(payload));
        }
      } else {
        if (facade && typeof facade.clearSubjectSession === 'function') {
          facade.clearSubjectSession(subjectId);
        } else {
          localStorage.removeItem(sessionKey(subjectId));
        }
      }
    } catch {
      // Ignore storage error
    }
  }

  function loadEssaySessionDraft(subjectId) {
    try {
      const facade = getStorageFacade();
      const parsed = facade && typeof facade.readSubjectSessionRaw === 'function'
        ? facade.readSubjectSessionRaw(subjectId)
        : (() => {
          const raw = localStorage.getItem(sessionKey(subjectId));
          return raw ? JSON.parse(raw) : null;
        })();
      if (parsed && parsed.format === 'essay' && parsed.exam) return parsed.exam;
      return null;
    } catch {
      return null;
    }
  }

  function getLobbySummary(subjectId) {
    const data = getSubjectData(subjectId);
    const st = loadEssayState(subjectId);
    let theoryTotal = data.theory.length;
    let q4Total = data.practical.length;
    let masteredCount = 0;
    let frameCount = 0;
    let q4DoneCount = 0;

    if (theoryTotal > 0) {
      masteredCount = data.theory.filter((q) => st.mastery[q.id] === 'mastered').length;
      frameCount = data.theory.filter((q) => st.mastery[q.id] === 'frame').length;
      q4DoneCount = data.practical.filter((p) => st.practicalDone[p.id]).length;
    } else {
      const dataSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.data;
      const reg = dataSvc && typeof dataSvc.getSubjectById === 'function'
        ? dataSvc.getSubjectById(subjectId)
        : (Array.isArray(window.QUIZ_SUBJECTS) ? window.QUIZ_SUBJECTS.find((s) => s.id === subjectId) : null);
      const sum = (reg && reg.bankSummary) || {};
      theoryTotal = sum.theoryTotal || 0;
      q4Total = sum.q4Total || 0;
      const masteryVals = Object.values(st.mastery || {});
      masteredCount = masteryVals.filter((v) => v === 'mastered').length;
      frameCount = masteryVals.filter((v) => v === 'frame').length;
      q4DoneCount = Object.values(st.practicalDone || {}).filter(Boolean).length;
    }
    const bestScore = st.examHistory.length
      ? Math.max(...st.examHistory.map((h) => Number(h.score) || 0))
      : null;
    const draft = loadEssaySessionDraft(subjectId);
    let draftLabel = null;
    if (draft && draft.status === 'active') {
      const filled = Object.values(draft.drafts || {}).filter((v) => String(v || '').trim().length > 0).length;
      draftLabel = `Đang thi tự luận dở: ${filled}/${draft.questions.length} câu${draft.durationSec > 0 ? ` • Còn ${formatTime(draft.remainingSec)}` : ''}`;
    } else if (draft && draft.status === 'grading') {
      draftLabel = `Có bài thi tự luận chờ tự chấm điểm (${draft.title})`;
    }
    return {
      theoryTotal,
      q4Total,
      masteredCount,
      frameCount,
      q4DoneCount,
      starredCount: st.starred.length,
      unmasteredCount: theoryTotal - masteredCount,
      bestScore,
      draftLabel
    };
  }

  /* -------------------- CLC MATRIX GENERATOR -------------------- */
  function pickRandom(arr) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.random && window.Zincate.Utils.random.pickRandom;
    if (fn) return fn(arr);
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.random && window.Zincate.Utils.random.shuffle;
    if (fn) return fn(arr);
    const a = (arr || []).slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function generateClcMatrixExam(subjectId, sourceFilter) {
    const data = getSubjectData(subjectId || 'ppdh1');
    const q1Pool = data.theory.filter((q) => q.examSlot === 'q1');
    const q23Pool = data.theory.filter((q) => q.examSlot === 'q23');

    const q1 = pickRandom(q1Pool);
    const q2 = pickRandom(q23Pool);
    const q3Candidates = q23Pool.filter((q) => q.id !== q2.id && q.cluster !== q2.cluster);
    const q3 = pickRandom(q3Candidates.length ? q3Candidates : q23Pool.filter((q) => q.id !== q2.id));

    const domains = shuffle(MATH_DOMAINS);
    const domain2 = domains[0];
    const domain3 = domains[1];

    // Filter practical Q4 pool
    let q4Pool = data.practical.slice();
    if (sourceFilter === 'clc-moderate') {
      q4Pool = q4Pool.filter((p) => p.difficulty !== 'advanced');
    } else if (sourceFilter === 'clc') {
      q4Pool = q4Pool.filter((p) => p.track === 'CLC');
    } else if (sourceFilter === 'realworld') {
      q4Pool = q4Pool.filter((p) => p.isRealWorld);
    }
    if (!q4Pool.length) q4Pool = data.practical.slice();

    const polyaPool = q4Pool.filter((p) => p.type === 'polya');
    const intelPool = q4Pool.filter((p) => p.type === 'intellectual');
    let q4 = null;
    if (polyaPool.length && intelPool.length) {
      q4 = Math.random() < 0.75 ? pickRandom(polyaPool) : pickRandom(intelPool);
    } else {
      q4 = pickRandom(q4Pool);
    }

    const q2Prompt = q2.requiresDomain
      ? `${q2.title}. Lấy ví dụ minh họa thuộc mạch kiến thức ${domain2}${q2.title.includes('Toán THPT') ? '' : ' (Toán THPT)'}.`
      : `${q2.title} (Liên hệ minh họa thuộc mạch kiến thức ${domain2}).`;
    const q3Prompt = q3.requiresDomain
      ? `${q3.title}. Lấy ví dụ minh họa thuộc mạch kiến thức ${domain3}${q3.title.includes('Toán THPT') ? '' : ' (Toán THPT)'}.`
      : `${q3.title} (Liên hệ minh họa thuộc mạch kiến thức ${domain3}).`;
    const q4Directive = q4.type === 'polya'
      ? 'Hướng dẫn học sinh giải bài toán sau theo phương pháp 4 bước của G. Polya:'
      : 'Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán sau:';

    return {
      id: `clc-${Date.now()}`,
      mode: 'clc',
      title: 'Đề thi thử chuẩn Ma trận cuối kỳ (Hệ CLC)',
      meta: `Nguồn Câu 4: ${sourceFilter === 'clc-moderate' ? 'Chuẩn CLC — Mức vừa' : sourceFilter === 'clc' ? 'Chuẩn CLC (đầy đủ)' : sourceFilter === 'realworld' ? 'Chỉ bài thực tiễn' : 'Tổng hợp CLC + A + K Việt hóa'}`,
      durationSec: 90 * 60,
      questions: [
        {
          number: 1,
          points: 2.0,
          slot: 'q1',
          part: 'Phần I — Lý thuyết chung (8,0 điểm)',
          prompt: q1.title + '.',
          theoryRef: q1.id,
          cluster: null,
          domain: null
        },
        {
          number: 2,
          points: 3.0,
          slot: 'q2',
          part: 'Phần I — Lý thuyết chung (8,0 điểm)',
          prompt: q2Prompt,
          theoryRef: q2.id,
          cluster: q2.cluster,
          domain: domain2
        },
        {
          number: 3,
          points: 3.0,
          slot: 'q3',
          part: 'Phần I — Lý thuyết chung (8,0 điểm)',
          prompt: q3Prompt,
          theoryRef: q3.id,
          cluster: q3.cluster,
          domain: domain3
        },
        {
          number: 4,
          points: 2.0,
          slot: 'q4',
          part: 'Phần II — Thực hành sư phạm (2,0 điểm · Hệ CLC)',
          prompt: `${q4Directive}<br><br>${q4.statement}`,
          practicalRef: q4.id,
          q4Type: q4.type,
          domain: q4.domain
        }
      ]
    };
  }

  function generateCustomExam(subjectId, preset, durationMin) {
    const full = generateClcMatrixExam(subjectId, 'all');
    let qs = [];
    let title = 'Đề luyện nhanh tùy chọn';
    if (preset === '2q-theory') {
      qs = [full.questions[0], full.questions[1]];
      qs[0].number = 1;
      qs[1].number = 2;
      title = 'Luyện nhanh 2 câu Lý thuyết (Câu 1 + Câu 2)';
    } else if (preset === '2q-q4') {
      qs = [full.questions[1], full.questions[3]];
      qs[0].number = 1;
      qs[1].number = 2;
      title = 'Luyện nhanh 2 câu (Lý thuyết 3đ + Thực hành Câu 4)';
    } else {
      qs = [full.questions[0], full.questions[1], full.questions[3]];
      qs[0].number = 1;
      qs[1].number = 2;
      qs[2].number = 3;
      title = 'Luyện nhanh 3 câu (Câu 1 + Câu 2 + Câu 4)';
    }
    return {
      id: `custom-${Date.now()}`,
      mode: 'custom',
      title,
      meta: durationMin > 0 ? `Thời lượng ${durationMin} phút` : 'Không giới hạn thời gian',
      durationSec: durationMin > 0 ? durationMin * 60 : 0,
      questions: qs
    };
  }

  /* -------------------- TIMER -------------------- */
  function stopTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (!examSession || examSession.status !== 'active') return;
    examTimerId = setInterval(() => {
      if (!examSession || examSession.status !== 'active') {
        stopTimer();
        return;
      }
      examSession.elapsedSec = (examSession.elapsedSec || 0) + 1;
      if (examSession.durationSec > 0) {
        examSession.remainingSec = Math.max(0, examSession.remainingSec - 1);
        const timerEl = $('essayExamTimerDisplay');
        if (timerEl) {
          timerEl.textContent = formatTime(examSession.remainingSec);
          timerEl.classList.toggle('is-danger', examSession.remainingSec <= 300);
        }
        if (examSession.remainingSec === 0) {
          stopTimer();
          toast('Đã hết thời gian làm bài! Chuyển sang màn hình Tự chấm điểm theo Barem.');
          enterGradingPhase();
        }
      } else {
        const timerEl = $('essayExamTimerDisplay');
        if (timerEl) timerEl.textContent = formatTime(examSession.elapsedSec);
      }
      if (activeSubject) saveEssaySessionDraft(activeSubject.id);
    }, 1000);
  }

  /* -------------------- CONTEXT LIFECYCLE -------------------- */
  function initHost(callbacks) {
    hostCallbacks = Object.assign(hostCallbacks, callbacks || {});
  }

  function activate(subjectObj) {
    activeSubject = subjectObj;
    essayState = loadEssayState(subjectObj.id);
    const data = getSubjectData(subjectObj.id);
    if (!activeTheoryId && data.theory.length) activeTheoryId = data.theory[0].id;
    if (!activeQ4Id && data.practical.length) activeQ4Id = data.practical[0].id;
    examSession = loadEssaySessionDraft(subjectObj.id);
  }

  function deactivate() {
    stopTimer();
    if (activeSubject && essayState) {
      saveEssayState(activeSubject.id, essayState);
      saveEssaySessionDraft(activeSubject.id);
    }
    activeSubject = null;
    examSession = null;
  }

  function resetRuntime() {
    stopTimer();
    examSession = null;
    essayState = defaultEssayState();
    activeSubject = null;
  }

  function getNavBadgeCount(subjectId) {
    const data = getSubjectData(subjectId);
    const st = loadEssayState(subjectId);
    return data.theory.filter((q) => st.mastery[q.id] !== 'mastered').length;
  }

  function persistState() {
    if (!activeSubject || !essayState) return;
    saveEssayState(activeSubject.id, essayState);
    if (typeof hostCallbacks.updateNavBadge === 'function') hostCallbacks.updateNavBadge();
  }

  /* -------------------- CLOZE TRANSFORM -------------------- */
  function applyClozeHtml(htmlStr, enabled) {
    if (!enabled) return htmlStr;
    return String(htmlStr || '').replace(/<strong>([\s\S]*?)<\/strong>/gi, (match, inner) => {
      return `<span class="essay-cloze" tabindex="0" role="button" aria-label="Bấm để lật từ khóa">${inner}</span>`;
    });
  }

  function bindClozeClicks(container) {
    if (!container) return;
    container.querySelectorAll('.essay-cloze').forEach((span) => {
      const toggle = () => span.classList.toggle('is-revealed');
      span.addEventListener('click', toggle);
      span.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  /* -------------------- PRINT OFFICIAL HNUE EXAM SHEET -------------------- */
  function sanitizePrintMath(text) {
    const fn = window.Zincate && window.Zincate.Utils && window.Zincate.Utils.format && window.Zincate.Utils.format.sanitizeMathEscapes;
    if (fn) return fn(text);
    if (!text) return '';
    return String(text)
      .replace(/\t(?=ext\{)/g, '\\t').replace(/\t(?=imes\b)/g, '\\t')
      .replace(/\t(?=riangle\b)/g, '\\t').replace(/\t(?=an\b)/g, '\\t')
      .replace(/\t(?=heta\b)/g, '\\t').replace(/\f(?=rac\{)/g, '\\f');
  }


  function enrichEssayExamForPrint(examObj, fallbackCode) {
    if (!examObj || !activeSubject) return null;
    const data = getSubjectData(activeSubject.id);
    const theoryMap = new Map(data.theory.map((t) => [t.id, t]));
    const practicalMap = new Map(data.practical.map((p) => [p.id, p]));
    const durMin = examObj.durationSec > 0 ? Math.round(examObj.durationSec / 60) : 90;
    const code = examObj.examCode || fallbackCode || (window.ZincateExamPdfExport ? window.ZincateExamPdfExport.generateExamCode() : '101');
    const questions = (examObj.questions || []).map((q) => {
      const tq = q.theoryRef && theoryMap.has(q.theoryRef) ? theoryMap.get(q.theoryRef) : null;
      const pq = q.practicalRef && practicalMap.has(q.practicalRef) ? practicalMap.get(q.practicalRef) : null;
      let rubricLines = [];
      let answerHtml = '';
      let exampleHtml = '';
      let steps = [];
      let extensionHtml = '';
      if (tq) {
        answerHtml = tq.essay || tq.body || '';
        exampleHtml = tq.example || '';
        if (q.points === 3.0) {
          rubricLines = [
            'Lý thuyết chính xác, đủ ý theo chuẩn giáo trình (1,5 điểm).',
            `Ví dụ minh họa đúng mạch kiến thức${q.domain ? ` ${q.domain}` : ''} và phân tích thuyết phục (1,5 điểm).`
          ];
        } else {
          rubricLines = [`Trình bày đầy đủ, chính xác các ý trọng tâm theo đề cương (${formatScore(q.points)} điểm).`];
        }
      } else if (pq) {
        rubricLines = Array.isArray(pq.rubric) ? pq.rubric.slice() : [];
        steps = (pq.pedagogicalGuide && Array.isArray(pq.pedagogicalGuide.steps)) ? pq.pedagogicalGuide.steps : [];
        extensionHtml = (pq.pedagogicalGuide && pq.pedagogicalGuide.extension) || '';
      }
      const promptHtml = pq && pq.statement
        ? (pq.type === 'polya'
          ? 'Hướng dẫn học sinh giải bài toán sau theo phương pháp 4 bước của G. Polya:'
          : 'Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán sau:')
        : sanitizePrintMath(q.prompt || '');
      return {
        number: q.number,
        points: q.points,
        part: q.part || '',
        promptHtml,
        statementText: pq && pq.statement ? sanitizePrintMath(pq.statement) : '',
        figure: pq && pq.figure ? pq.figure : '',
        figureCaption: pq && pq.figureCaption ? pq.figureCaption : '',
        rubricLines,
        answerHtml,
        exampleHtml,
        steps,
        extensionHtml
      };
    });
    return {
      examCode: code,
      durationMin: durMin,
      mode: examObj.mode || 'clc',
      title: examObj.title || '',
      totalPoints: questions.reduce((s, q) => s + Number(q.points || 0), 0) || 10,
      questions
    };
  }

  function printExamSheet(examObj, opts) {
    if (!examObj || !activeSubject || !window.ZincateExamPdfExport) return;
    if (!examObj.examCode) {
      examObj.examCode = window.ZincateExamPdfExport.generateExamCode();
      if (examSession === examObj) saveEssaySessionDraft(activeSubject.id);
    }
    const canReroll = !(opts && opts.canReroll === false);
    window.ZincateExamPdfExport.openModal({
      subject: activeSubject,
      hasActiveExam: true,
      getCurrentExamData: () => enrichEssayExamForPrint(examObj, examObj.examCode),
      generateNewExamData: canReroll
        ? (excludeCode) => {
            const bp = generateClcMatrixExam(activeSubject.id, examSourceFilter);
            bp.examCode = window.ZincateExamPdfExport.generateExamCode(excludeCode);
            return enrichEssayExamForPrint(bp, bp.examCode);
          }
        : null,
      openModalFn: () => {
        if (typeof hostCallbacks.openModal === 'function') hostCallbacks.openModal('examPdfModal');
      },
      closeModalFn: () => {
        if (typeof hostCallbacks.closeModal === 'function') hostCallbacks.closeModal('examPdfModal');
      },
      onToast: toast
    });
  }

  /* ==================== VIEW 1: DASHBOARD ==================== */
  function renderDashboard() {
    const root = $('essayDashboardRoot');
    if (!root || !activeSubject) return;
    const data = getSubjectData(activeSubject.id);
    const total = data.theory.length;
    const mastered = data.theory.filter((q) => essayState.mastery[q.id] === 'mastered').length;
    const frame = data.theory.filter((q) => essayState.mastery[q.id] === 'frame').length;
    const none = total - mastered - frame;
    const pctDone = total ? Math.round((mastered / total) * 100) : 0;
    const starCount = essayState.starred.length;
    const noteCount = Object.keys(essayState.notes).length;
    const q4Done = data.practical.filter((p) => essayState.practicalDone[p.id]).length;

    const bestExam = essayState.examHistory.length
      ? Math.max(...essayState.examHistory.map((h) => Number(h.score) || 0))
      : null;
    const avgExam = essayState.examHistory.length
      ? essayState.examHistory.reduce((acc, h) => acc + (Number(h.score) || 0), 0) / essayState.examHistory.length
      : null;

    // Resume Banner (if active or grading essay exam draft exists)
    let resumeBannerHtml = '';
    if (examSession && (examSession.status === 'active' || examSession.status === 'grading')) {
      const filled = Object.values(examSession.drafts || {}).filter((v) => String(v || '').trim().length > 0).length;
      const bannerTitle = examSession.status === 'active'
        ? `Bạn đang làm dở: ${escapeHtml(examSession.title)}`
        : `Bạn có bài thi chờ tự chấm điểm: ${escapeHtml(examSession.title)}`;
      const bannerSub = examSession.status === 'active'
        ? `Đã soạn nháp ${filled}/${examSession.questions.length} câu${examSession.durationSec > 0 ? ` • Còn ${formatTime(examSession.remainingSec)}` : ''}.`
        : 'Mở lại để đối chiếu đáp án và lưu điểm tự chấm vào Lịch sử.';
      resumeBannerHtml = `
        <div class="resume-banner">
          <div class="resume-banner-copy">
            <strong>${bannerTitle}</strong>
            <span class="muted">${bannerSub}</span>
          </div>
          <div class="resume-banner-actions">
            <button type="button" class="btn btn-primary btn-sm" id="essayResumeExamBtn">Tiếp tục ngay →</button>
          </div>
        </div>
      `;
    }

    // 6 Chapter Cards matching objective .topic-card DOM 1-to-1
    const chCardsHtml = activeSubject.topics.map((ch, idx) => {
      const chNum = idx + 1;
      const chQs = data.theory.filter((q) => q.chapter === chNum);
      const chMast = chQs.filter((q) => essayState.mastery[q.id] === 'mastered').length;
      const chFrame = chQs.filter((q) => essayState.mastery[q.id] === 'frame').length;
      const chNone = chQs.length - chMast - chFrame;
      const chStars = chQs.filter((q) => essayState.starred.includes(q.id)).length;
      const chNotes = chQs.filter((q) => Boolean(essayState.notes[q.id])).length;
      const pct = chQs.length ? Math.round((chMast / chQs.length) * 100) : 0;

      return `
        <article class="topic-card" style="--topic-bar:${ch.colorVar || ch.color}">
          <div class="topic-card-top">
            <div class="topic-head-id">
              <div class="topic-index">${escapeHtml(ch.indexNum || String(chNum).padStart(2, '0'))}</div>
              <span class="topic-code">${escapeHtml(ch.code)}</span>
            </div>
            <span class="topic-weight">${escapeHtml(ch.weightLabel || `${chQs.length} câu`)}</span>
          </div>
          <h3 class="topic-title">${escapeHtml(ch.title)}</h3>
          <div class="topic-progress-box">
            <div class="topic-metrics" style="margin-bottom:6px;">
              <span>Đã vững: ${chMast}/${chQs.length} (${pct}%)</span>
              <span>Nhớ khung: ${chFrame}</span>
            </div>
            <div class="progress-track" role="progressbar" aria-label="Tiến độ ${escapeHtml(ch.code)}" aria-valuemin="0" aria-valuemax="${chQs.length}" aria-valuenow="${chMast}">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="topic-card-footer">
            <span class="topic-footer-meta">${chNone} chưa thuộc • ${chStars} sao • ${chNotes} ghi chú</span>
            <button type="button" class="btn btn-secondary btn-sm essay-jump-ch" data-ch="${chNum}" aria-label="Ôn ngay ${escapeHtml(ch.code)}: ${escapeHtml(ch.title)}">Ôn ngay →</button>
          </div>
        </article>
      `;
    }).join('');

    // Exam History matching objective .history-list / .history-item
    const historyHtml = essayState.examHistory.length
      ? essayState.examHistory.slice(0, 6).map((h) => {
          const dt = new Date(h.date);
          const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
          return `
            <div class="history-item">
              <div>
                <strong>${escapeHtml(h.title)}</strong>
                <div class="history-meta">${dateStr}${h.breakdown ? ` • ${escapeHtml(h.breakdown)}` : ''}</div>
              </div>
              <div class="history-score">${formatScore(h.score)} / ${formatScore(h.maxScore || 10)}đ</div>
            </div>
          `;
        }).join('')
      : '<div class="empty-state">Chưa có lịch sử thi thử.</div>';

    // Matrix Proportional Bar Visual + Summary Table (2 - 3 - 3 - 2 = 10 pts)
    const matrixRows = [
      { label: 'Câu 1', focus: 'Lý thuyết nền tảng chung (Pool q1: Ch.1, 2, 3, 6)', count: 1, pts: 2.0, pct: 20, color: 'var(--ch1)' },
      { label: 'Câu 2', focus: 'Lý thuyết chuyên sâu + Ví dụ Toán THPT (Mạch 1)', count: 1, pts: 3.0, pct: 30, color: 'var(--ch2)' },
      { label: 'Câu 3', focus: 'Lý thuyết chuyên sâu khác cụm + Ví dụ (Mạch 2)', count: 1, pts: 3.0, pct: 30, color: 'var(--ch3)' },
      { label: 'Câu 4', focus: 'Thực hành sư phạm CLC (~75% Polya, ~25% HĐTT)', count: 1, pts: 2.0, pct: 20, color: 'var(--ch4)' }
    ];

    const matrixBarHtml = `
      <div class="matrix-strip">
        ${matrixRows.map((m) => `<div class="matrix-seg" style="width:${m.pct}%;--seg-color:${m.color}"></div>`).join('')}
      </div>
      <div class="matrix-legend">
        ${matrixRows.map((m) => `<span class="matrix-legend-item"><span class="matrix-dot" style="background:${m.color}"></span>${m.label}: ${formatScore(m.pts)}đ (${m.pct}%)</span>`).join('')}
      </div>
    `;

    const matrixTableRowsHtml = matrixRows.map((m) => `
      <tr>
        <td>${m.label}</td>
        <td>${m.focus}</td>
        <td class="num">${m.count}</td>
        <td class="num">${formatScore(m.pts)}</td>
      </tr>
    `).join('');

    // Full 41-question Distribution Table (with quick chapter filter & search)
    const dashQueryNorm = stripVietnamese(dashTableSearch.trim());
    const filteredTableQs = data.theory.filter((q) => {
      if (dashTableCh !== 'all' && String(q.chapter) !== String(dashTableCh)) return false;
      if (dashQueryNorm && !stripVietnamese(`${q.id} ${q.title}`).includes(dashQueryNorm)) return false;
      return true;
    });
    const tableRowsHtml = filteredTableQs.map((q) => {
      const st = essayState.mastery[q.id] || 'none';
      const meta = MASTERY_META[st];
      const isStar = essayState.starred.includes(q.id);
      const slotLabel = q.examSlot === 'q1' ? 'Câu 1 (2đ)' : 'Câu 2–3 (3đ)';
      const clusterLabel = q.cluster ? (CLUSTER_LABELS[q.cluster] || q.cluster) : 'Nền tảng chung';
      return `
        <tr>
          <td><span class="essay-code-chip">${escapeHtml(q.id)}</span>${isStar ? ' <span class="essay-star-mini" title="Đã đánh dấu sao">★</span>' : ''}</td>
          <td>Ch.${q.chapter}</td>
          <td class="essay-table-title">${escapeHtml(q.title)}</td>
          <td><span class="essay-slot-badge ${q.examSlot === 'q1' ? 'is-q1' : 'is-q23'}">${slotLabel}</span></td>
          <td class="muted">${escapeHtml(clusterLabel)}</td>
          <td><span class="essay-status-pill ${meta.cls}">${meta.label}</span></td>
          <td class="num"><button type="button" class="btn btn-ghost btn-sm essay-open-q" data-qid="${escapeHtml(q.id)}">Ôn →</button></td>
        </tr>
      `;
    }).join('');

    root.innerHTML = `
      ${resumeBannerHtml}

      <div class="hero-card" style="border-top-color:var(--primary)">
        <div class="hero-left">
          <div class="hero-meta-row">
            <div class="hero-eyebrow">MATH352A • Tự luận 90 phút • Chuẩn Ma trận CLC (2–3–3–2)</div>
          </div>
          <h1>${escapeHtml(activeSubject.title)}</h1>
          <div class="hero-cta">
            <button type="button" class="btn btn-primary btn-lg" id="essayDashGoExam">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <circle cx="10" cy="10.5" r="6.5" />
                <path d="M10 7v3.8l2.5 1.5M8 2.5h4" />
              </svg>
              <span>Thi thử 90p (CLC)</span>
            </button>
            <button type="button" class="btn btn-secondary btn-lg" id="essayDashGoTheory">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M4 4.5h12M4 10h8M4 15.5h6" />
                <path d="M13.5 13.5l3-3 1.5 1.5-3 3H13.5v-1.5z" />
              </svg>
              <span>Ôn 41 câu Lý thuyết</span>
            </button>
            <button type="button" class="btn btn-outline btn-lg" id="essayDashGoQ4">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M4 15.5l3.5-1 8-8-2.5-2.5-8 8-1 3.5z" />
                <path d="M11.5 5.5l2.5 2.5" />
              </svg>
              <span>Phòng luyện Câu 4 (${q4Done}/${data.practical.length})</span>
            </button>
          </div>
        </div>

        <div class="hero-stats">
          <div class="stat-tile">
            <span class="stat-label">Đã vững lý thuyết</span>
            <span class="stat-value" style="color:var(--success)">${mastered} / ${total}</span>
            <span class="stat-sub">Hoàn thành ${pctDone}%</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Nhớ khung / Chưa thuộc</span>
            <span class="stat-value" style="color:var(--warning)">${frame} / ${none}</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Điểm thi cao nhất / TB</span>
            <span class="stat-value" style="color:var(--primary-text)">${bestExam !== null ? `${formatScore(bestExam)} / ${formatScore(avgExam)}` : '—'}</span>
            <span class="stat-sub">${essayState.examHistory.length} lần thi thử</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Sao, Ghi chú &amp; Câu 4</span>
            <span class="stat-value">${starCount} ★ / ${q4Done} C4</span>
            <span class="stat-sub">${noteCount} ghi chú • Câu 4: ${q4Done}/${data.practical.length} bài</span>
          </div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2>6 Chương theo Giáo trình mới (NXB ĐHSP)</h2>
        </div>
      </div>

      <div class="topics-grid" data-count="6">${chCardsHtml}</div>

      <div class="dashboard-bottom">
        <div class="panel">
          <div class="panel-header">
            <h3>Lịch sử Thi thử gần đây</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="essayBtnClearHistory" ${essayState.examHistory.length ? '' : 'hidden'}>Xóa lịch sử</button>
          </div>
          <div class="history-list">${historyHtml}</div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3>Cơ cấu Ma trận Đề thi cuối kỳ CLC (10,0 điểm)</h3>
          </div>
          <div class="matrix-bar-visual" aria-hidden="true">${matrixBarHtml}</div>
          <div class="data-table-wrap">
            <table class="data-table compact">
              <thead>
                <tr>
                  <th scope="col">Phần / Câu</th>
                  <th scope="col">Trọng tâm kiến thức</th>
                  <th scope="col" class="num">Số câu</th>
                  <th scope="col" class="num">Điểm</th>
                </tr>
              </thead>
              <tbody>${matrixTableRowsHtml}</tbody>
              <tfoot>
                <tr>
                  <th scope="row" colspan="2">Tổng đề thi chuẩn Hệ CLC (90 phút)</th>
                  <th class="num">4</th>
                  <th class="num">10,00</th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h3>Bảng phân bổ 41 câu Lý thuyết theo Chương &amp; Ma trận</h3>
          </div>
          <span class="pill pill-neutral">Hiển thị ${filteredTableQs.length} / ${total} câu</span>
        </div>
        <div class="essay-dash-table-tools">
          <div class="seg-control seg-sm" role="group" aria-label="Lọc nhanh bảng 41 câu theo chương">
            <button type="button" class="seg-btn ${dashTableCh === 'all' ? 'active' : ''}" data-dch="all">Tất cả (${total})</button>
            ${[1, 2, 3, 4, 5, 6].map((c) => `<button type="button" class="seg-btn ${String(dashTableCh) === String(c) ? 'active' : ''}" data-dch="${c}">Ch.${c}</button>`).join('')}
          </div>
          <input type="search" id="essayDashTableSearch" class="essay-input essay-dash-search" placeholder="Lọc nhanh theo mã hoặc tên câu..." value="${escapeHtml(dashTableSearch)}" />
        </div>
        <div class="data-table-wrap essay-matrix-scroll">
          <table class="data-table compact">
            <thead>
              <tr>
                <th scope="col">Mã</th>
                <th scope="col">Chương</th>
                <th scope="col">Nội dung câu hỏi</th>
                <th scope="col">Vai trò đề</th>
                <th scope="col">Cụm chuyên đề</th>
                <th scope="col">Mức độ</th>
                <th scope="col" class="num">Thao tác</th>
              </tr>
            </thead>
            <tbody>${tableRowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    const resumeBtn = $('essayResumeExamBtn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => hostCallbacks.navigateHash(`#/${activeSubject.id}/exam`));
    }

    $('essayDashGoExam').addEventListener('click', () => hostCallbacks.navigateHash(`#/${activeSubject.id}/exam`));
    $('essayDashGoTheory').addEventListener('click', () => {
      pracTab = 'theory';
      hostCallbacks.navigateHash(`#/${activeSubject.id}/practice`);
    });
    $('essayDashGoQ4').addEventListener('click', () => {
      pracTab = 'practical';
      hostCallbacks.navigateHash(`#/${activeSubject.id}/practice`);
    });

    root.querySelectorAll('.essay-jump-ch').forEach((btn) => {
      btn.addEventListener('click', () => {
        pracTab = 'theory';
        pracChapter = btn.dataset.ch;
        pracStatus = 'all';
        pracSlot = 'all';
        pracSearch = '';
        pracOnlyStar = false;
        pracOnlyNotes = false;
        const firstInCh = data.theory.find((q) => String(q.chapter) === pracChapter);
        if (firstInCh) activeTheoryId = firstInCh.id;
        hostCallbacks.navigateHash(`#/${activeSubject.id}/practice`);
      });
    });

    root.querySelectorAll('.essay-open-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        pracTab = 'theory';
        pracChapter = 'all';
        pracStatus = 'all';
        pracSlot = 'all';
        pracSearch = '';
        pracOnlyStar = false;
        pracOnlyNotes = false;
        activeTheoryId = btn.dataset.qid;
        recallRevealed = false;
        hostCallbacks.navigateHash(`#/${activeSubject.id}/practice`);
      });
    });

    root.querySelectorAll('[data-dch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dashTableCh = btn.dataset.dch;
        renderDashboard();
      });
    });
    const dSearch = $('essayDashTableSearch');
    if (dSearch) {
      dSearch.addEventListener('input', (e) => {
        dashTableSearch = e.target.value;
        renderDashboard();
        const again = $('essayDashTableSearch');
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      });
    }

    const clearBtn = $('essayBtnClearHistory');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        confirmAction({
          title: 'Xóa lịch sử thi thử',
          message: 'Xóa toàn bộ lịch sử thi thử của môn này?',
          confirmLabel: 'Xóa lịch sử',
          onConfirm: () => {
            essayState.examHistory = [];
            persistState();
            renderDashboard();
          }
        });
      });
    }
  }

  /* ==================== VIEW 2: PRACTICE (2 TABS) ==================== */
  function getFilteredTheory() {
    const data = getSubjectData(activeSubject.id);
    const qNorm = stripVietnamese(pracSearch.trim());
    return data.theory.filter((q) => {
      if (pracChapter !== 'all' && String(q.chapter) !== String(pracChapter)) return false;
      const st = essayState.mastery[q.id] || 'none';
      if (pracStatus !== 'all' && st !== pracStatus) return false;
      if (pracSlot !== 'all' && q.examSlot !== pracSlot) return false;
      if (pracOnlyStar && !essayState.starred.includes(q.id)) return false;
      if (pracOnlyNotes && !essayState.notes[q.id]) return false;
      if (qNorm) {
        const hay = stripVietnamese(`${q.id} ${q.title} ${q.frame} ${q.gtRef || ''}`);
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function getFilteredQ4() {
    const data = getSubjectData(activeSubject.id);
    return data.practical.filter((p) => {
      if (q4TypeFilter !== 'all' && p.type !== q4TypeFilter) return false;
      if (q4TrackFilter !== 'all' && p.track !== q4TrackFilter) return false;
      if (q4DomainFilter !== 'all' && p.domain !== q4DomainFilter) return false;
      if (q4DiffFilter !== 'all' && (p.difficulty || 'moderate') !== q4DiffFilter) return false;
      if (q4RealWorldOnly && !p.isRealWorld) return false;
      return true;
    });
  }

  function renderPractice() {
    const root = $('essayPracticeRoot');
    if (!root || !activeSubject) return;
    const data = getSubjectData(activeSubject.id);
    const q4DoneCount = data.practical.filter((p) => essayState.practicalDone[p.id]).length;

    root.innerHTML = `
      <div class="essay-subtab-bar">
        <div class="seg-control" role="tablist" aria-label="Chế độ ôn tập tự luận">
          <button type="button" class="seg-btn ${pracTab === 'theory' ? 'active' : ''}" id="essayTabTheory" role="tab" aria-selected="${pracTab === 'theory'}">
            41 Câu Lý thuyết theo Chương
          </button>
          <button type="button" class="seg-btn ${pracTab === 'practical' ? 'active' : ''}" id="essayTabQ4" role="tab" aria-selected="${pracTab === 'practical'}">
            Phòng luyện Câu 4 (${q4DoneCount}/${data.practical.length})
          </button>
        </div>
      </div>
      <div id="essayPracBody"></div>
    `;

    $('essayTabTheory').addEventListener('click', () => {
      pracTab = 'theory';
      renderPractice();
    });
    $('essayTabQ4').addEventListener('click', () => {
      pracTab = 'practical';
      renderPractice();
    });

    if (pracTab === 'theory') renderPracticeTheory();
    else renderPracticeQ4();
  }

  function renderPracticeTheory() {
    const container = $('essayPracBody');
    if (!container) return;
    const data = getSubjectData(activeSubject.id);
    const list = getFilteredTheory();
    if (list.length && !list.some((q) => q.id === activeTheoryId)) {
      activeTheoryId = list[0].id;
      recallRevealed = false;
    }
    const curIdx = list.findIndex((q) => q.id === activeTheoryId);
    const cur = curIdx >= 0 ? list[curIdx] : null;
    const prefs = essayState.prefs;

    const paletteHtml = data.theory.map((q) => {
      const st = essayState.mastery[q.id] || 'none';
      const inList = list.some((x) => x.id === q.id);
      const isAct = cur && cur.id === q.id;
      const isStar = essayState.starred.includes(q.id);
      return `<button type="button" class="essay-pal-btn is-${st} ${isAct ? 'is-active' : ''} ${!inList ? 'is-dim' : ''}" data-qid="${escapeHtml(q.id)}" title="Câu ${escapeHtml(q.id)}: ${escapeHtml(q.title)}">
        <span>${escapeHtml(q.id)}</span>
        ${isStar ? '<span class="pal-star-dot">★</span>' : ''}
      </button>`;
    }).join('');

    let cardHtml = '';
    if (!cur) {
      cardHtml = `<div class="panel"><p class="empty-msg">Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy thử bỏ bớt điều kiện lọc.</p></div>`;
    } else {
      const curStatus = essayState.mastery[cur.id] || 'none';
      const isStar = essayState.starred.includes(cur.id);
      const noteVal = essayState.notes[cur.id] || '';
      const rawAns = prefs.answerMode === 'essay' ? (cur.essay || cur.body) : cur.body;
      const renderedAns = applyClozeHtml(rawAns, prefs.cloze);
      const isBlurred = prefs.activeRecall && !recallRevealed;

      cardHtml = `
        <article class="panel essay-study-card">
          <div class="essay-card-meta">
            <span class="essay-code-chip">Câu ${escapeHtml(cur.id)}</span>
            <span class="essay-meta-pill">Chương ${cur.chapter}</span>
            ${cur.oldId ? `<span class="essay-meta-pill is-warn" title="Số thứ tự trong Giáo trình cũ">GT cũ: ${escapeHtml(cur.oldId)}</span>` : ''}
            ${cur.gtRef ? `<span class="essay-meta-pill">${escapeHtml(cur.gtRef)}</span>` : ''}
            <span class="essay-slot-badge ${cur.examSlot === 'q1' ? 'is-q1' : 'is-q23'}">${cur.examSlot === 'q1' ? 'Ma trận: Câu 1 (2đ)' : 'Ma trận: Câu 2–3 (3đ)'}</span>
            ${cur.cluster ? `<span class="essay-meta-pill">${escapeHtml(CLUSTER_LABELS[cur.cluster] || cur.cluster)}</span>` : ''}
            <button type="button" class="btn btn-ghost btn-sm essay-star-btn ${isStar ? 'is-starred' : ''}" id="essayBtnStar" title="Đánh dấu sao (S)">
              ${isStar ? '★ Đã gắn sao' : '☆ Đánh dấu sao'}
            </button>
          </div>

          <h2 class="essay-q-title">${escapeHtml(cur.title)}</h2>

          ${cur.frame ? `
            <div class="essay-frame-box">
              <div class="essay-box-label">Khung dàn ý nhớ nhanh</div>
              <div class="essay-frame-text">${cur.frame}</div>
            </div>
          ` : ''}

          <div class="essay-mode-toolbar">
            <div class="seg-control seg-sm" role="group" aria-label="Chế độ hiển thị đáp án">
              <button type="button" class="seg-btn ${prefs.answerMode === 'quick' ? 'active' : ''}" id="essayModeQuick">Gạch ý nhanh</button>
              <button type="button" class="seg-btn ${prefs.answerMode === 'essay' ? 'active' : ''}" id="essayModeFull">Chuẩn đề cương (Bài thi)</button>
            </div>
            <div class="essay-tool-toggles">
              <button type="button" class="btn btn-sm ${prefs.activeRecall ? 'btn-primary' : 'btn-secondary'}" id="essayToggleRecall" title="Phím tắt R">
                ${prefs.activeRecall ? '👁 Active Recall: BẬT' : 'Active Recall'}
              </button>
              <button type="button" class="btn btn-sm ${prefs.cloze ? 'btn-primary' : 'btn-secondary'}" id="essayToggleCloze" title="Phím tắt C">
                ${prefs.cloze ? '🔤 Che từ khóa: BẬT' : 'Che từ khóa (Cloze)'}
              </button>
              <button type="button" class="btn btn-sm ${prefs.showExample ? 'btn-secondary' : 'btn-ghost'}" id="essayToggleExample">
                ${prefs.showExample ? 'Ẩn ví dụ THPT' : 'Hiện ví dụ THPT'}
              </button>
            </div>
          </div>

          <div class="essay-answer-wrap ${isBlurred ? 'is-blurred' : ''}" id="essayAnswerWrap">
            ${isBlurred ? `
              <div class="essay-recall-veil">
                <p>Hãy tự nhẩm dàn ý chính trong đầu trước khi lật đáp án!</p>
                <button type="button" class="btn btn-primary" id="essayBtnRevealAns">Lật đáp án (Phím R)</button>
              </div>
            ` : ''}
            <div class="essay-answer-content">${renderedAns}</div>
            ${prefs.showExample && cur.example ? `
              <div class="essay-example-box">
                <div class="essay-box-label">Ví dụ minh họa Toán THPT</div>
                <div class="essay-example-content">${applyClozeHtml(cur.example, prefs.cloze)}</div>
              </div>
            ` : ''}
          </div>

          <div class="essay-notes-box">
            <label for="essayNoteInput" class="essay-box-label">Ghi chú tự học cá nhân (tự động lưu)</label>
            <textarea id="essayNoteInput" class="essay-textarea" rows="2" placeholder="Ghi lại mẹo nhớ, ví dụ Toán THPT tự soạn hoặc lỗi hay quên...">${escapeHtml(noteVal)}</textarea>
          </div>

          <div class="essay-card-footer">
            <div class="essay-mastery-group" role="group" aria-label="Đánh giá mức độ thuộc">
              <button type="button" class="btn btn-sm essay-m-btn is-none ${curStatus === 'none' ? 'active' : ''}" data-m="none">1 · Chưa thuộc</button>
              <button type="button" class="btn btn-sm essay-m-btn is-frame ${curStatus === 'frame' ? 'active' : ''}" data-m="frame">2 · Nhớ khung</button>
              <button type="button" class="btn btn-sm essay-m-btn is-mastered ${curStatus === 'mastered' ? 'active' : ''}" data-m="mastered">3 · Đã vững</button>
            </div>
            <div class="essay-nav-arrows">
              <button type="button" class="btn btn-secondary btn-sm" id="essayBtnPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Câu trước</button>
              <span class="muted">${curIdx + 1} / ${list.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="essayBtnNext" ${curIdx >= list.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
            </div>
          </div>
        </article>
      `;
    }

    container.innerHTML = `
      <div class="panel essay-filter-bar">
        <div class="essay-filter-grid">
          <input type="search" id="essaySearchInput" class="essay-input" placeholder="Tìm không dấu (VD: polya, phan nhanh, dinh li...)" value="${escapeHtml(pracSearch)}" />
          <select id="essayFilterChapter" class="essay-select" aria-label="Lọc theo chương">
            <option value="all" ${pracChapter === 'all' ? 'selected' : ''}>Tất cả 6 chương</option>
            ${activeSubject.topics.map((t, i) => `<option value="${i + 1}" ${String(pracChapter) === String(i + 1) ? 'selected' : ''}>${escapeHtml(t.code)}: ${escapeHtml(t.shortTitle)}</option>`).join('')}
          </select>
          <select id="essayFilterStatus" class="essay-select" aria-label="Lọc theo trạng thái">
            <option value="all" ${pracStatus === 'all' ? 'selected' : ''}>Mọi trạng thái</option>
            <option value="none" ${pracStatus === 'none' ? 'selected' : ''}>Chưa thuộc</option>
            <option value="frame" ${pracStatus === 'frame' ? 'selected' : ''}>Đang nhớ khung</option>
            <option value="mastered" ${pracStatus === 'mastered' ? 'selected' : ''}>Đã vững</option>
          </select>
          <select id="essayFilterSlot" class="essay-select" aria-label="Lọc theo vai trò ma trận">
            <option value="all" ${pracSlot === 'all' ? 'selected' : ''}>Mọi vị trí đề</option>
            <option value="q1" ${pracSlot === 'q1' ? 'selected' : ''}>Pool Câu 1 (2đ)</option>
            <option value="q23" ${pracSlot === 'q23' ? 'selected' : ''}>Pool Câu 2–3 (3đ)</option>
          </select>
        </div>
        <div class="essay-filter-checks">
          <label class="essay-check"><input type="checkbox" id="essayChkStar" ${pracOnlyStar ? 'checked' : ''} /> Chỉ câu đánh dấu sao</label>
          <label class="essay-check"><input type="checkbox" id="essayChkNotes" ${pracOnlyNotes ? 'checked' : ''} /> Chỉ câu có ghi chú</label>
          <span class="muted">Khớp ${list.length} / ${data.theory.length} câu</span>
        </div>
      </div>

      <div class="essay-workspace-grid">
        <div class="essay-main-col">${cardHtml}</div>
        <aside class="essay-side-col">
          <div class="panel essay-palette-card">
            <div class="essay-palette-head">
              <strong>Bảng điều hướng 41 câu</strong>
              <span class="muted">Phím: 1/2/3 · R · C · D · S</span>
            </div>
            <div class="essay-palette-grid">${paletteHtml}</div>
            <div class="essay-palette-legend">
              <span><i class="dot-mastered"></i> Vững</span>
              <span><i class="dot-frame"></i> Nhớ khung</span>
              <span><i class="dot-none"></i> Chưa thuộc</span>
            </div>
          </div>
        </aside>
      </div>
    `;

    // Bind filter events
    const searchEl = $('essaySearchInput');
    searchEl.addEventListener('input', (e) => {
      pracSearch = e.target.value;
      renderPracticeTheory();
      const again = $('essaySearchInput');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
    $('essayFilterChapter').addEventListener('change', (e) => { pracChapter = e.target.value; renderPracticeTheory(); });
    $('essayFilterStatus').addEventListener('change', (e) => { pracStatus = e.target.value; renderPracticeTheory(); });
    $('essayFilterSlot').addEventListener('change', (e) => { pracSlot = e.target.value; renderPracticeTheory(); });
    $('essayChkStar').addEventListener('change', (e) => { pracOnlyStar = e.target.checked; renderPracticeTheory(); });
    $('essayChkNotes').addEventListener('change', (e) => { pracOnlyNotes = e.target.checked; renderPracticeTheory(); });

    container.querySelectorAll('.essay-pal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTheoryId = btn.dataset.qid;
        recallRevealed = false;
        if (!list.some((x) => x.id === activeTheoryId)) {
          pracChapter = 'all';
          pracStatus = 'all';
          pracSlot = 'all';
          pracSearch = '';
          pracOnlyStar = false;
          pracOnlyNotes = false;
        }
        renderPracticeTheory();
      });
    });

    if (cur) {
      $('essayBtnStar').addEventListener('click', () => {
        toggleTheoryStar(cur.id);
        renderPracticeTheory();
      });
      $('essayModeQuick').addEventListener('click', () => {
        essayState.prefs.answerMode = 'quick';
        persistState();
        renderPracticeTheory();
      });
      $('essayModeFull').addEventListener('click', () => {
        essayState.prefs.answerMode = 'essay';
        persistState();
        renderPracticeTheory();
      });
      $('essayToggleRecall').addEventListener('click', () => {
        essayState.prefs.activeRecall = !essayState.prefs.activeRecall;
        recallRevealed = false;
        persistState();
        renderPracticeTheory();
      });
      $('essayToggleCloze').addEventListener('click', () => {
        essayState.prefs.cloze = !essayState.prefs.cloze;
        persistState();
        renderPracticeTheory();
      });
      $('essayToggleExample').addEventListener('click', () => {
        essayState.prefs.showExample = !essayState.prefs.showExample;
        persistState();
        renderPracticeTheory();
      });
      const revBtn = $('essayBtnRevealAns');
      if (revBtn) {
        revBtn.addEventListener('click', () => {
          recallRevealed = true;
          renderPracticeTheory();
        });
      }
      $('essayNoteInput').addEventListener('input', (e) => {
        const v = e.target.value;
        if (v.trim()) essayState.notes[cur.id] = v;
        else delete essayState.notes[cur.id];
        persistState();
      });
      container.querySelectorAll('.essay-m-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          essayState.mastery[cur.id] = btn.dataset.m;
          persistState();
          renderPracticeTheory();
        });
      });
      $('essayBtnPrev').addEventListener('click', () => {
        if (curIdx > 0) {
          activeTheoryId = list[curIdx - 1].id;
          recallRevealed = false;
          renderPracticeTheory();
        }
      });
      $('essayBtnNext').addEventListener('click', () => {
        if (curIdx < list.length - 1) {
          activeTheoryId = list[curIdx + 1].id;
          recallRevealed = false;
          renderPracticeTheory();
        }
      });
    }

    bindClozeClicks(container);
    renderMath(container);
  }

  function renderPracticeQ4() {
    const container = $('essayPracBody');
    if (!container) return;
    const data = getSubjectData(activeSubject.id);
    const list = getFilteredQ4();
    if (list.length && !list.some((p) => p.id === activeQ4Id)) {
      activeQ4Id = list[0].id;
      q4RevealedSteps = 0;
    }
    const curIdx = list.findIndex((p) => p.id === activeQ4Id);
    const cur = curIdx >= 0 ? list[curIdx] : null;

    const paletteHtml = data.practical.map((p, idx) => {
      const done = Boolean(essayState.practicalDone[p.id]);
      const inList = list.some((x) => x.id === p.id);
      const isAct = cur && cur.id === p.id;
      return `<button type="button" class="essay-pal-btn ${done ? 'is-mastered' : 'is-none'} ${isAct ? 'is-active' : ''} ${!inList ? 'is-dim' : ''}" data-pid="${escapeHtml(p.id)}" title="${escapeHtml(p.title)}">
        <span>B${idx + 1}</span>
      </button>`;
    }).join('');

    let cardHtml = '';
    if (!cur) {
      cardHtml = `<div class="panel"><p class="empty-msg">Không có bài toán Câu 4 nào khớp bộ lọc hiện tại.</p></div>`;
    } else {
      const done = Boolean(essayState.practicalDone[cur.id]);
      const noteVal = essayState.practicalNotes[cur.id] || '';
      const steps = (cur.pedagogicalGuide && cur.pedagogicalGuide.steps) || [];
      const stepsHtml = steps.map((st, idx) => {
        const visible = !q4StepRecall || idx < q4RevealedSteps;
        return `
          <div class="essay-step-card ${visible ? 'is-open' : 'is-locked'}">
            <div class="essay-step-head">
              <strong>${escapeHtml(st.label)}</strong>
              ${!visible ? `<button type="button" class="btn btn-primary btn-sm essay-reveal-step" data-step="${idx + 1}">Lật bước ${idx + 1}</button>` : '<span class="essay-step-ok">Đã mở</span>'}
            </div>
            ${visible ? `<div class="essay-step-body">${st.content}</div>` : `<div class="essay-step-locked-hint">Tự vạch dàn ý sư phạm cho bước này trước khi lật đáp án.</div>`}
          </div>
        `;
      }).join('');

      const allOpen = !q4StepRecall || q4RevealedSteps >= steps.length;

      cardHtml = `
        <article class="panel essay-study-card">
          <div class="essay-card-meta">
            <span class="essay-code-chip">${escapeHtml(cur.id.toUpperCase())}</span>
            <span class="essay-slot-badge ${cur.type === 'polya' ? 'is-q23' : 'is-q1'}">${cur.type === 'polya' ? 'Polya 4 bước' : 'Hoạt động trí tuệ chung'}</span>
            <span class="essay-meta-pill">Hệ ${escapeHtml(cur.track)}</span>
            <span class="essay-meta-pill">${escapeHtml(cur.domain)}</span>
            <span class="essay-meta-pill ${cur.difficulty === 'advanced' ? 'is-warn' : 'is-real'}">${cur.difficulty === 'advanced' ? 'Nâng cao' : 'Mức vừa'}</span>
            ${cur.isRealWorld ? '<span class="essay-meta-pill">Thực tiễn</span>' : ''}
            ${cur.figure ? '<span class="essay-meta-pill is-fig">Có hình minh họa</span>' : ''}
          </div>
          <div class="muted" style="font-size:0.86rem;margin-bottom:6px;">Nguồn: ${escapeHtml(cur.source)}</div>
          <h2 class="essay-q-title">${escapeHtml(cur.title)}</h2>

          <div class="essay-statement-box">${cur.statement}${renderFigureHtml(cur)}</div>

          <div class="essay-mode-toolbar">
            <div class="essay-tool-toggles">
              <button type="button" class="btn btn-sm ${q4StepRecall ? 'btn-primary' : 'btn-secondary'}" id="q4ToggleStepRecall">
                ${q4StepRecall ? 'Active Recall từng bước: BẬT' : 'Active Recall từng bước: TẮT'}
              </button>
              <button type="button" class="btn btn-sm btn-secondary" id="q4BtnNextStep" ${allOpen ? 'disabled' : ''}>
                Lật bước tiếp theo (${Math.min(q4RevealedSteps + 1, steps.length)}/${steps.length})
              </button>
              <button type="button" class="btn btn-sm btn-ghost" id="q4BtnRevealAll">${allOpen ? 'Thu gọn tất cả' : 'Mở tất cả'}</button>
            </div>
          </div>

          <div class="essay-steps-list">${stepsHtml}</div>

          ${allOpen && cur.pedagogicalGuide && cur.pedagogicalGuide.extension ? `
            <div class="essay-example-box">
              <div class="essay-box-label">Ghi chú mở rộng &amp; khai thác sư phạm</div>
              <div>${cur.pedagogicalGuide.extension}</div>
            </div>
          ` : ''}

          <div class="essay-frame-box" style="margin-top:14px;">
            <div class="essay-box-label">Barem chấm điểm Câu 4 (2,0 điểm = 4 × 0,5đ)</div>
            <ul class="essay-rubric-ul">
              ${(cur.rubric || []).map((r) => `<li>${r}</li>`).join('')}
            </ul>
          </div>

          <div class="essay-notes-box">
            <label for="q4NoteInput" class="essay-box-label">Ghi chú luyện bài Câu 4</label>
            <textarea id="q4NoteInput" class="essay-textarea" rows="2" placeholder="Ghi lại ý tưởng gợi mở, sai lầm cần tránh hoặc cách giải 2...">${escapeHtml(noteVal)}</textarea>
          </div>

          <div class="essay-card-footer">
            <button type="button" class="btn ${done ? 'btn-primary' : 'btn-secondary'}" id="q4BtnToggleDone">
              ${done ? '✓ Đã luyện bài này' : 'Đánh dấu đã luyện xong'}
            </button>
            <div class="essay-nav-arrows">
              <button type="button" class="btn btn-secondary btn-sm" id="q4BtnPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Bài trước</button>
              <span class="muted">${curIdx + 1} / ${list.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="q4BtnNext" ${curIdx >= list.length - 1 ? 'disabled' : ''}>Bài tiếp →</button>
            </div>
          </div>
        </article>
      `;
    }

    container.innerHTML = `
      <div class="panel essay-filter-bar">
        <div class="essay-filter-grid">
          <select id="q4FilterType" class="essay-select" aria-label="Lọc theo dạng bài">
            <option value="all" ${q4TypeFilter === 'all' ? 'selected' : ''}>Tất cả dạng (Polya &amp; HĐTT)</option>
            <option value="polya" ${q4TypeFilter === 'polya' ? 'selected' : ''}>Polya 4 bước</option>
            <option value="intellectual" ${q4TypeFilter === 'intellectual' ? 'selected' : ''}>Phân tích hoạt động trí tuệ</option>
          </select>
          <select id="q4FilterTrack" class="essay-select" aria-label="Lọc theo hệ đào tạo">
            <option value="all" ${q4TrackFilter === 'all' ? 'selected' : ''}>Mọi hệ (CLC · A · K-VI)</option>
            <option value="CLC" ${q4TrackFilter === 'CLC' ? 'selected' : ''}>Chuẩn hệ CLC</option>
            <option value="A" ${q4TrackFilter === 'A' ? 'selected' : ''}>Hệ A</option>
            <option value="K-VI" ${q4TrackFilter === 'K-VI' ? 'selected' : ''}>Hệ K (Việt hóa)</option>
          </select>
          <select id="q4FilterDomain" class="essay-select" aria-label="Lọc theo mạch kiến thức">
            <option value="all" ${q4DomainFilter === 'all' ? 'selected' : ''}>Mọi mạch kiến thức</option>
            ${MATH_DOMAINS.map((d) => `<option value="${escapeHtml(d)}" ${q4DomainFilter === d ? 'selected' : ''}>${escapeHtml(d)}</option>`).join('')}
          </select>
          <select id="q4FilterDiff" class="essay-select" aria-label="Lọc theo mức độ">
            <option value="all" ${q4DiffFilter === 'all' ? 'selected' : ''}>Mọi mức độ (Mức vừa &amp; Nâng cao)</option>
            <option value="moderate" ${q4DiffFilter === 'moderate' ? 'selected' : ''}>Mức vừa chuẩn thi (Khuyên dùng)</option>
            <option value="advanced" ${q4DiffFilter === 'advanced' ? 'selected' : ''}>Nâng cao (Đề CLC khó)</option>
          </select>
          <label class="essay-check"><input type="checkbox" id="q4ChkReal" ${q4RealWorldOnly ? 'checked' : ''} /> Chỉ bài toán thực tiễn</label>
        </div>
      </div>

      <div class="essay-workspace-grid">
        <div class="essay-main-col">${cardHtml}</div>
        <aside class="essay-side-col">
          <div class="panel essay-palette-card">
            <div class="essay-palette-head">
              <strong>Ngân hàng ${data.practical.length} bài Câu 4</strong>
              <span class="muted">Bấm chọn nhanh</span>
            </div>
            <div class="essay-palette-grid">${paletteHtml}</div>
          </div>
        </aside>
      </div>
    `;

    $('q4FilterType').addEventListener('change', (e) => { q4TypeFilter = e.target.value; renderPracticeQ4(); });
    $('q4FilterTrack').addEventListener('change', (e) => { q4TrackFilter = e.target.value; renderPracticeQ4(); });
    $('q4FilterDomain').addEventListener('change', (e) => { q4DomainFilter = e.target.value; renderPracticeQ4(); });
    $('q4FilterDiff').addEventListener('change', (e) => { q4DiffFilter = e.target.value; renderPracticeQ4(); });
    $('q4ChkReal').addEventListener('change', (e) => { q4RealWorldOnly = e.target.checked; renderPracticeQ4(); });

    container.querySelectorAll('.essay-pal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeQ4Id = btn.dataset.pid;
        q4RevealedSteps = 0;
        if (!list.some((x) => x.id === activeQ4Id)) {
          q4TypeFilter = 'all';
          q4TrackFilter = 'all';
          q4DomainFilter = 'all';
          q4DiffFilter = 'all';
          q4RealWorldOnly = false;
        }
        renderPracticeQ4();
      });
    });

    if (cur) {
      $('q4ToggleStepRecall').addEventListener('click', () => {
        q4StepRecall = !q4StepRecall;
        q4RevealedSteps = 0;
        renderPracticeQ4();
      });
      $('q4BtnNextStep').addEventListener('click', () => {
        const maxSteps = (cur.pedagogicalGuide && cur.pedagogicalGuide.steps.length) || 4;
        if (q4RevealedSteps < maxSteps) {
          q4RevealedSteps++;
          renderPracticeQ4();
        }
      });
      $('q4BtnRevealAll').addEventListener('click', () => {
        const maxSteps = (cur.pedagogicalGuide && cur.pedagogicalGuide.steps.length) || 4;
        if (!q4StepRecall || q4RevealedSteps >= maxSteps) {
          q4StepRecall = true;
          q4RevealedSteps = 0;
        } else {
          q4RevealedSteps = maxSteps;
        }
        renderPracticeQ4();
      });
      container.querySelectorAll('.essay-reveal-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          q4RevealedSteps = Math.max(q4RevealedSteps, Number(btn.dataset.step));
          renderPracticeQ4();
        });
      });
      $('q4NoteInput').addEventListener('input', (e) => {
        const v = e.target.value;
        if (v.trim()) essayState.practicalNotes[cur.id] = v;
        else delete essayState.practicalNotes[cur.id];
        persistState();
      });
      $('q4BtnToggleDone').addEventListener('click', () => {
        if (essayState.practicalDone[cur.id]) delete essayState.practicalDone[cur.id];
        else essayState.practicalDone[cur.id] = true;
        persistState();
        renderPractice();
      });
      $('q4BtnPrev').addEventListener('click', () => {
        if (curIdx > 0) { activeQ4Id = list[curIdx - 1].id; q4RevealedSteps = 0; renderPracticeQ4(); }
      });
      $('q4BtnNext').addEventListener('click', () => {
        if (curIdx < list.length - 1) { activeQ4Id = list[curIdx + 1].id; q4RevealedSteps = 0; renderPracticeQ4(); }
      });
    }

    renderMath(container);
  }

  function toggleTheoryStar(qid) {
    const idx = essayState.starred.indexOf(qid);
    if (idx >= 0) essayState.starred.splice(idx, 1);
    else essayState.starred.push(qid);
    persistState();
  }

  /* ==================== VIEW 3: EXAM (3 MODES + RUBRIC SELF-GRADING) ==================== */
  function startNewExamSession(examBlueprint) {
    const scores = {};
    const q4Checks = {};
    examBlueprint.questions.forEach((q) => {
      if (q.points === 3.0) {
        scores[q.number] = { theory: 0, example: 0 };
      } else if (q.practicalRef) {
        q4Checks[q.number] = [false, false, false, false];
        scores[q.number] = { total: 0 };
      } else {
        scores[q.number] = { total: 0 };
      }
    });

    examSession = {
      status: 'active',
      id: examBlueprint.id,
      examCode: examBlueprint.examCode || (window.ZincateExamPdfExport ? window.ZincateExamPdfExport.generateExamCode() : null),
      mode: examBlueprint.mode,
      title: examBlueprint.title,
      meta: examBlueprint.meta || '',
      durationSec: examBlueprint.durationSec,
      remainingSec: examBlueprint.durationSec,
      elapsedSec: 0,
      questions: examBlueprint.questions,
      drafts: {},
      scores,
      q4Checks,
      gradingAnswerMode: 'quick',
      savedToHistory: false,
      startedAt: new Date().toISOString()
    };
    saveEssaySessionDraft(activeSubject.id);
    startTimer();
    renderExam();
  }

  function enterGradingPhase() {
    stopTimer();
    if (!examSession) return;
    examSession.status = 'grading';
    saveEssaySessionDraft(activeSubject.id);
    renderExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      window.dispatchEvent(new CustomEvent('zincate:assessment-completed', {
        detail: { source: 'essay-exam' }
      }));
    } catch (e) { /* ignore */ }
  }

  function computeGradingTotals() {
    if (!examSession) return { total: 0, max: 10, parts: [] };
    let total = 0;
    let max = 0;
    const parts = [];
    examSession.questions.forEach((q) => {
      max += q.points;
      const sc = examSession.scores[q.number] || {};
      let qScore = 0;
      if (q.points === 3.0) {
        qScore = Number(sc.theory || 0) + Number(sc.example || 0);
      } else if (q.practicalRef) {
        const checks = examSession.q4Checks[q.number] || [];
        qScore = checks.filter(Boolean).length * 0.5;
      } else {
        qScore = Number(sc.total || 0);
      }
      total += qScore;
      parts.push(`C${q.number}: ${formatScore(qScore)}/${formatScore(q.points)}`);
    });
    return { total: Math.round(total * 100) / 100, max, parts };
  }

  function renderExam() {
    const root = $('essayExamRoot');
    if (!root || !activeSubject) return;

    if (examSession && examSession.status === 'active') {
      renderExamActive(root);
      return;
    }
    if (examSession && examSession.status === 'grading') {
      renderExamGrading(root);
      return;
    }
    renderExamSetup(root);
  }

  function renderExamSetup(root) {
    const data = getSubjectData(activeSubject.id);
    const pastCardsHtml = data.pastExams.map((ex) => `
      <label class="essay-past-card ${selectedPastExamId === ex.id ? 'is-selected' : ''}">
        <input type="radio" name="pastExamPick" value="${escapeHtml(ex.id)}" ${selectedPastExamId === ex.id ? 'checked' : ''} />
        <div>
          <div class="essay-past-head">
            <strong>${escapeHtml(ex.title)}</strong>
            <span class="essay-meta-pill">${escapeHtml(ex.term)}</span>
          </div>
          <p class="muted" style="font-size:0.86rem;margin:4px 0 0;">${escapeHtml(ex.sourceNote)}</p>
        </div>
      </label>
    `).join('');

    root.innerHTML = `
      <div class="panel">
        <div class="section-head">
          <div>
            <h2>Phòng Thi thử Tự luận chuẩn Ma trận CLC</h2>
          </div>
        </div>

        <div class="seg-control" style="margin:14px 0 18px;" role="tablist">
          <button type="button" class="seg-btn ${examModeTab === 'clc' ? 'active' : ''}" data-emode="clc">1 · Sinh đề Ma trận CLC (90p)</button>
          <button type="button" class="seg-btn ${examModeTab === 'past' ? 'active' : ''}" data-emode="past">2 · Đề thi thật K70–K74 (${data.pastExams.length} đề)</button>
          <button type="button" class="seg-btn ${examModeTab === 'custom' ? 'active' : ''}" data-emode="custom">3 · Luyện nhanh tùy chọn</button>
        </div>

        ${examModeTab === 'clc' ? `
          <div class="essay-setup-box">
            <h3>Cấu trúc đề sinh tự động chuẩn Ma trận cuối kỳ Hệ CLC (4 câu · 10,0 điểm · 90 phút)</h3>
            <ul class="essay-spec-ul">
              <li><strong>Câu 1 (2,0đ):</strong> Lý thuyết nền tảng từ pool <code>q1</code> (Chương 1, 2, 3, 6).</li>
              <li><strong>Câu 2 (3,0đ) &amp; Câu 3 (3,0đ):</strong> Lý thuyết chuyên sâu + Ví dụ Toán THPT từ pool <code>q23</code>, đảm bảo <strong>khác cụm chuyên đề</strong> và tự động gắn <strong>2 mạch kiến thức khác nhau</strong> (Đại số – Giải tích / Hình học / Xác suất – Thống kê).</li>
              <li><strong>Câu 4 (2,0đ — Phần riêng CLC):</strong> Thực hành sư phạm (~75% Polya 4 bước, ~25% Phân tích hoạt động trí tuệ chung).</li>
            </ul>
            <div class="essay-form-row">
              <label for="essaySourceFilter"><strong>Nguồn lọc bài toán Câu 4:</strong></label>
              <select id="essaySourceFilter" class="essay-select">
                <option value="clc-moderate" ${examSourceFilter === 'clc-moderate' ? 'selected' : ''}>Mức vừa chuẩn thi — Khuyên dùng (${data.practical.filter((p) => p.difficulty !== 'advanced').length} bài vừa sức)</option>
                <option value="clc" ${examSourceFilter === 'clc' ? 'selected' : ''}>Chuẩn hệ CLC đầy đủ (gồm cả câu nâng cao K70–K74)</option>
                <option value="all" ${examSourceFilter === 'all' ? 'selected' : ''}>Tổng hợp toàn bộ CLC + Hệ A + Hệ K Việt hóa (${data.practical.length} bài)</option>
                <option value="realworld" ${examSourceFilter === 'realworld' ? 'selected' : ''}>Chỉ bài toán thực tiễn / mô hình hóa (${data.practical.filter((p) => p.isRealWorld).length} bài)</option>
              </select>
            </div>
            <div class="hero-cta" style="margin-top:16px;">
              <button type="button" class="btn btn-primary" id="essayStartClcBtn">Sinh đề chuẩn CLC &amp; Bắt đầu (90 phút)</button>
              <button type="button" class="btn btn-secondary" id="essayPrintClcBtn">In / Xuất PDF đề thi</button>
            </div>
          </div>
        ` : ''}

        ${examModeTab === 'past' ? `
          <div class="essay-setup-box">
            <h3>Kho ${data.pastExams.length} đề thi cuối kỳ thật (Khoa Toán – Tin, ĐHSP Hà Nội)</h3>
            <div class="essay-past-grid">${pastCardsHtml}</div>
            <div class="hero-cta" style="margin-top:16px;">
              <button type="button" class="btn btn-primary" id="essayStartPastBtn">Bắt đầu làm đề đã chọn (90 phút)</button>
              <button type="button" class="btn btn-secondary" id="essayPrintPastBtn">In / Xuất PDF đề đã chọn</button>
            </div>
          </div>
        ` : ''}

        ${examModeTab === 'custom' ? `
          <div class="essay-setup-box">
            <h3>Luyện nhanh tùy chọn</h3>
            <div class="essay-form-row">
              <label for="essayCustomPreset"><strong>Tổ hợp câu hỏi:</strong></label>
              <select id="essayCustomPreset" class="essay-select">
                <option value="2q-theory" ${customPreset === '2q-theory' ? 'selected' : ''}>2 câu Lý thuyết (Câu 1 · 2đ + Câu 2 · 3đ = 5đ)</option>
                <option value="2q-q4" ${customPreset === '2q-q4' ? 'selected' : ''}>2 câu Trọng tâm (Lý thuyết 3đ + Câu 4 · 2đ = 5đ)</option>
                <option value="3q-mix" ${customPreset === '3q-mix' ? 'selected' : ''}>3 câu Tổng hợp (Câu 1 · 2đ + Câu 2 · 3đ + Câu 4 · 2đ = 7đ)</option>
              </select>
            </div>
            <div class="essay-form-row">
              <label for="essayCustomDur"><strong>Thời gian làm bài:</strong></label>
              <select id="essayCustomDur" class="essay-select">
                <option value="30" ${customDurationMin === 30 ? 'selected' : ''}>30 phút</option>
                <option value="45" ${customDurationMin === 45 ? 'selected' : ''}>45 phút</option>
                <option value="60" ${customDurationMin === 60 ? 'selected' : ''}>60 phút</option>
                <option value="0" ${customDurationMin === 0 ? 'selected' : ''}>Không giới hạn thời gian</option>
              </select>
            </div>
            <div style="margin-top:16px;">
              <button type="button" class="btn btn-primary" id="essayStartCustomBtn">Bắt đầu luyện nhanh</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    root.querySelectorAll('[data-emode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        examModeTab = btn.dataset.emode;
        renderExamSetup(root);
      });
    });

    if (examModeTab === 'clc') {
      $('essaySourceFilter').addEventListener('change', (e) => { examSourceFilter = e.target.value; });
      $('essayStartClcBtn').addEventListener('click', () => {
        const bp = generateClcMatrixExam(activeSubject.id, examSourceFilter);
        startNewExamSession(bp);
      });
      $('essayPrintClcBtn').addEventListener('click', () => {
        const bp = generateClcMatrixExam(activeSubject.id, examSourceFilter);
        printExamSheet(bp, { canReroll: true });
      });
    } else if (examModeTab === 'past') {
      root.querySelectorAll('input[name="pastExamPick"]').forEach((r) => {
        r.addEventListener('change', (e) => {
          selectedPastExamId = e.target.value;
          renderExamSetup(root);
        });
      });
      $('essayStartPastBtn').addEventListener('click', () => {
        const ex = data.pastExams.find((x) => x.id === selectedPastExamId) || data.pastExams[0];
        if (!ex) return;
        startNewExamSession({
          id: ex.id,
          mode: 'past',
          title: ex.title,
          meta: ex.sourceNote,
          durationSec: (ex.durationMinutes || 90) * 60,
          questions: ex.questions.map((q) => Object.assign({}, q))
        });
      });
      $('essayPrintPastBtn').addEventListener('click', () => {
        const ex = data.pastExams.find((x) => x.id === selectedPastExamId) || data.pastExams[0];
        if (!ex) return;
        printExamSheet({
          id: ex.id,
          mode: 'past',
          title: ex.title,
          meta: ex.sourceNote,
          durationSec: (ex.durationMinutes || 90) * 60,
          questions: ex.questions.map((q) => Object.assign({}, q))
        }, { canReroll: true });
      });
    } else {
      $('essayCustomPreset').addEventListener('change', (e) => { customPreset = e.target.value; });
      $('essayCustomDur').addEventListener('change', (e) => { customDurationMin = Number(e.target.value); });
      $('essayStartCustomBtn').addEventListener('click', () => {
        const bp = generateCustomExam(activeSubject.id, customPreset, customDurationMin);
        startNewExamSession(bp);
      });
    }
  }

  function renderExamActive(root) {
    const timeText = examSession.durationSec > 0
      ? formatTime(examSession.remainingSec)
      : formatTime(examSession.elapsedSec || 0);

    const qCardsHtml = examSession.questions.map((q) => {
      const draftVal = examSession.drafts[q.number] || '';
      return `
        <article class="panel essay-exam-qcard">
          <div class="essay-card-meta">
            <span class="essay-code-chip">Câu ${q.number}</span>
            <span class="essay-slot-badge ${q.points >= 3 ? 'is-q23' : 'is-q1'}">${formatScore(q.points)} điểm</span>
            ${q.domain ? `<span class="essay-meta-pill">Mạch: ${escapeHtml(q.domain)}</span>` : ''}
            ${q.part ? `<span class="muted" style="font-size:0.84rem;">${escapeHtml(q.part)}</span>` : ''}
          </div>
          <div class="essay-exam-prompt">${q.prompt}${q.practicalRef ? renderFigureHtml(findPracticalByRef(activeSubject.id, q.practicalRef)) : ''}</div>
          ${q.altTrackANote ? `<div class="essay-alt-note">Tham khảo đề Hệ A cùng mã: ${q.altTrackANote}</div>` : ''}
          <label class="essay-box-label" for="essayDraft_${q.number}">Dàn ý nháp / Bài làm của bạn (tự động lưu)</label>
          <textarea id="essayDraft_${q.number}" class="essay-textarea essay-draft-input" data-qnum="${q.number}" rows="5" placeholder="Gõ dàn ý các luận điểm chính, ví dụ Toán THPT hoặc các bước giải Polya...">${escapeHtml(draftVal)}</textarea>
        </article>
      `;
    }).join('');

    root.innerHTML = `
      <div class="essay-exam-sticky-bar">
        <div>
          <strong>${escapeHtml(examSession.title)}</strong>
          <div class="muted" style="font-size:0.84rem;">${escapeHtml(examSession.meta)}</div>
        </div>
        <div class="essay-exam-bar-right">
          <div class="essay-timer-pill">
            <span>${examSession.durationSec > 0 ? 'Còn lại:' : 'Đã làm:'}</span>
            <strong id="essayExamTimerDisplay">${timeText}</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="essayBtnPrintActive">In / Xuất PDF đề</button>
          <button type="button" class="btn btn-primary btn-sm" id="essayBtnFinishExam">Nộp bài &amp; Tự chấm</button>
          <button type="button" class="btn btn-ghost btn-sm" id="essayBtnCancelExam">Hủy đề</button>
        </div>
      </div>

      <div class="essay-exam-list">${qCardsHtml}</div>
    `;

    root.querySelectorAll('.essay-draft-input').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        examSession.drafts[e.target.dataset.qnum] = e.target.value;
        saveEssaySessionDraft(activeSubject.id);
      });
    });

    $('essayBtnPrintActive').addEventListener('click', () => printExamSheet(examSession));
    $('essayBtnFinishExam').addEventListener('click', () => {
      confirmAction({
        title: 'Nộp bài thi tự luận',
        message: 'Bạn muốn nộp bài và chuyển sang màn hình đối chiếu đáp án + tự chấm theo Barem?',
        confirmLabel: 'Nộp bài',
        danger: false,
        onConfirm: () => enterGradingPhase()
      });
    });
    $('essayBtnCancelExam').addEventListener('click', () => {
      confirmAction({
        title: 'Hủy bỏ đề thi',
        message: 'Hủy bỏ đề thi hiện tại?',
        confirmLabel: 'Hủy đề',
        onConfirm: () => {
          stopTimer();
          examSession = null;
          saveEssaySessionDraft(activeSubject.id);
          renderExam();
        }
      });
    });

    renderMath(root);
  }

  function renderExamGrading(root) {
    const data = getSubjectData(activeSubject.id);
    const theoryMap = new Map(data.theory.map((q) => [q.id, q]));
    const practicalMap = new Map(data.practical.map((p) => [p.id, p]));
    const totals = computeGradingTotals();
    const pct10 = totals.max ? (totals.total / totals.max) * 10 : 0;
    const rankLabel = pct10 >= 8.5 ? 'Xuất sắc (A)' : pct10 >= 8.0 ? 'Giỏi (B+)' : pct10 >= 7.0 ? 'Khá (B)' : pct10 >= 5.5 ? 'Trung bình (C)' : 'Cần ôn lại';

    const itemsHtml = examSession.questions.map((q) => {
      const draft = examSession.drafts[q.number] || '';
      const sc = examSession.scores[q.number] || {};
      let answerHtml = '';
      let rubricCtrlHtml = '';

      if (q.theoryRef && theoryMap.has(q.theoryRef)) {
        const tq = theoryMap.get(q.theoryRef);
        const ansBody = examSession.gradingAnswerMode === 'essay' ? (tq.essay || tq.body) : tq.body;
        answerHtml = `
          <div class="essay-box-label">Đáp án chuẩn (Câu ${escapeHtml(tq.id)} — ${examSession.gradingAnswerMode === 'essay' ? 'Chuẩn đề cương' : 'Gạch ý nhanh'})</div>
          <div class="essay-answer-content">${ansBody}</div>
          ${tq.example ? `<div class="essay-example-box" style="margin-top:10px;"><div class="essay-box-label">Ví dụ minh họa tham khảo</div>${tq.example}</div>` : ''}
        `;

        if (q.points === 3.0) {
          rubricCtrlHtml = `
            <div class="essay-rubric-grid">
              <div class="essay-rubric-row">
                <label>Lý thuyết chuẩn xác (0 – 1,5đ): <strong>${formatScore(sc.theory || 0)}đ</strong></label>
                <input type="range" min="0" max="1.5" step="0.25" value="${sc.theory || 0}" class="essay-score-range" data-qnum="${q.number}" data-field="theory" />
              </div>
              <div class="essay-rubric-row">
                <label>Ví dụ minh họa đúng mạch ${escapeHtml(q.domain || 'Toán THPT')} (0 – 1,5đ): <strong>${formatScore(sc.example || 0)}đ</strong></label>
                <input type="range" min="0" max="1.5" step="0.25" value="${sc.example || 0}" class="essay-score-range" data-qnum="${q.number}" data-field="example" />
              </div>
            </div>
          `;
        } else {
          rubricCtrlHtml = `
            <div class="essay-rubric-row">
              <label>Điểm tự chấm Câu ${q.number} (0 – ${formatScore(q.points)}đ): <strong>${formatScore(sc.total || 0)}đ</strong></label>
              <input type="range" min="0" max="${q.points}" step="0.25" value="${sc.total || 0}" class="essay-score-range" data-qnum="${q.number}" data-field="total" />
            </div>
          `;
        }
      } else if (q.practicalRef && practicalMap.has(q.practicalRef)) {
        const pq = practicalMap.get(q.practicalRef);
        const checks = examSession.q4Checks[q.number] || [false, false, false, false];
        answerHtml = `
          <div class="essay-box-label">Đáp án sư phạm Câu 4 (${escapeHtml(pq.source)})</div>
          ${(pq.pedagogicalGuide.steps || []).map((st) => `
            <div class="essay-step-card is-open" style="margin-bottom:8px;">
              <strong>${escapeHtml(st.label)}</strong>
              <div class="essay-step-body">${st.content}</div>
            </div>
          `).join('')}
        `;
        rubricCtrlHtml = `
          <div class="essay-q4-checks">
            <div class="essay-box-label">Checklist Barem Câu 4 (mỗi tiêu chí đạt = +0,5đ · Đang đạt: ${formatScore(checks.filter(Boolean).length * 0.5)}đ)</div>
            ${(pq.rubric || []).map((r, i) => `
              <label class="essay-check-row">
                <input type="checkbox" class="essay-q4-chk" data-qnum="${q.number}" data-idx="${i}" ${checks[i] ? 'checked' : ''} />
                <span>${r}</span>
              </label>
            `).join('')}
          </div>
        `;
      }

      return `
        <article class="panel essay-grading-card">
          <div class="essay-card-meta">
            <span class="essay-code-chip">Câu ${q.number}</span>
            <span class="essay-slot-badge ${q.points >= 3 ? 'is-q23' : 'is-q1'}">Tối đa ${formatScore(q.points)}đ</span>
            ${q.domain ? `<span class="essay-meta-pill">${escapeHtml(q.domain)}</span>` : ''}
          </div>
          <div class="essay-exam-prompt">${q.prompt}${q.practicalRef ? renderFigureHtml(findPracticalByRef(activeSubject.id, q.practicalRef)) : ''}</div>

          <div class="essay-compare-grid">
            <div class="essay-draft-review">
              <div class="essay-box-label">Dàn ý / Bài làm của bạn</div>
              <div class="essay-draft-text">${draft.trim() ? escapeHtml(draft).replace(/\n/g, '<br>') : '<em class="muted">(Bạn chưa nhập nháp câu này — tự đối chiếu với vở viết tay)</em>'}</div>
            </div>
            <div class="essay-official-review">${answerHtml}</div>
          </div>

          <div class="essay-rubric-box">${rubricCtrlHtml}</div>
        </article>
      `;
    }).join('');

    root.innerHTML = `
      <div class="panel essay-grading-summary">
        <div>
          <div class="hero-eyebrow">Tự chấm điểm theo Barem chuẩn ĐHSP</div>
          <h2>${escapeHtml(examSession.title)}</h2>
          <div class="muted">${totals.parts.join(' • ')}</div>
        </div>
        <div class="essay-score-hero">
          <div class="essay-score-big">${formatScore(totals.total)} / ${formatScore(totals.max)}đ</div>
          <div class="essay-rank-pill">${rankLabel}</div>
        </div>
      </div>

      <div class="essay-grading-toolbar">
        <div class="seg-control seg-sm">
          <button type="button" class="seg-btn ${examSession.gradingAnswerMode === 'quick' ? 'active' : ''}" id="essayGradeQuick">Đáp án: Gạch ý nhanh</button>
          <button type="button" class="seg-btn ${examSession.gradingAnswerMode === 'essay' ? 'active' : ''}" id="essayGradeFull">Đáp án: Chuẩn đề cương</button>
        </div>
        <div class="essay-tool-toggles">
          <button type="button" class="btn btn-primary btn-sm" id="essayBtnSaveResult" ${examSession.savedToHistory ? 'disabled' : ''}>
            ${examSession.savedToHistory ? '✓ Đã lưu vào Lịch sử' : 'Lưu kết quả vào Lịch sử'}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="essayBtnPrintGrading">In / Xuất PDF đề</button>
          <button type="button" class="btn btn-secondary btn-sm" id="essayBtnNewExam">Tạo đề mới</button>
        </div>
      </div>

      <div class="essay-exam-list">${itemsHtml}</div>
    `;

    $('essayGradeQuick').addEventListener('click', () => {
      examSession.gradingAnswerMode = 'quick';
      saveEssaySessionDraft(activeSubject.id);
      renderExamGrading(root);
    });
    $('essayGradeFull').addEventListener('click', () => {
      examSession.gradingAnswerMode = 'essay';
      saveEssaySessionDraft(activeSubject.id);
      renderExamGrading(root);
    });

    root.querySelectorAll('.essay-score-range').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const qnum = e.target.dataset.qnum;
        const field = e.target.dataset.field;
        if (!examSession.scores[qnum]) examSession.scores[qnum] = {};
        examSession.scores[qnum][field] = Number(e.target.value);
        examSession.savedToHistory = false;
        saveEssaySessionDraft(activeSubject.id);
        renderExamGrading(root);
      });
    });

    root.querySelectorAll('.essay-q4-chk').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const qnum = e.target.dataset.qnum;
        const idx = Number(e.target.dataset.idx);
        if (!examSession.q4Checks[qnum]) examSession.q4Checks[qnum] = [false, false, false, false];
        examSession.q4Checks[qnum][idx] = e.target.checked;
        examSession.savedToHistory = false;
        saveEssaySessionDraft(activeSubject.id);
        renderExamGrading(root);
      });
    });

    $('essayBtnSaveResult').addEventListener('click', () => {
      const t = computeGradingTotals();
      essayState.examHistory.unshift({
        id: examSession.id,
        date: new Date().toISOString(),
        mode: examSession.mode,
        title: examSession.title,
        score: t.total,
        maxScore: t.max,
        breakdown: t.parts.join(' | ')
      });
      essayState.examHistory = essayState.examHistory.slice(0, 50);
      examSession.savedToHistory = true;
      persistState();
      saveEssaySessionDraft(activeSubject.id);
      toast(`Đã lưu kết quả ${formatScore(t.total)}/${formatScore(t.max)}đ vào Lịch sử!`);
      renderExamGrading(root);
    });

    $('essayBtnPrintGrading').addEventListener('click', () => printExamSheet(examSession));
    $('essayBtnNewExam').addEventListener('click', () => {
      examSession = null;
      saveEssaySessionDraft(activeSubject.id);
      renderExam();
    });

    renderMath(root);
  }

  /* ==================== VIEW 4: REVIEW VAULT ==================== */
  function renderReview() {
    const root = $('essayReviewRoot');
    if (!root || !activeSubject) return;
    const data = getSubjectData(activeSubject.id);
    const unmastered = data.theory.filter((q) => essayState.mastery[q.id] !== 'mastered');
    const starred = data.theory.filter((q) => essayState.starred.includes(q.id));
    const withNotes = data.theory.filter((q) => Boolean(essayState.notes[q.id]));

    const pool = reviewTab === 'starred' ? starred : reviewTab === 'notes' ? withNotes : unmastered;

    const cardsHtml = pool.length
      ? pool.map((q) => {
          const st = essayState.mastery[q.id] || 'none';
          const meta = MASTERY_META[st];
          const note = essayState.notes[q.id] || '';
          return `
            <article class="panel essay-review-item">
              <div class="essay-card-meta">
                <span class="essay-code-chip">Câu ${escapeHtml(q.id)}</span>
                <span class="essay-meta-pill">Chương ${q.chapter}</span>
                <span class="essay-status-pill ${meta.cls}">${meta.label}</span>
                ${essayState.starred.includes(q.id) ? '<span class="essay-star-mini">★ Sao</span>' : ''}
              </div>
              <h3 style="margin:6px 0 8px;font-size:1.05rem;">${escapeHtml(q.title)}</h3>
              ${note ? `<div class="essay-review-note"><strong>Ghi chú:</strong> ${escapeHtml(note)}</div>` : ''}
              <div style="margin-top:10px;">
                <button type="button" class="btn btn-primary btn-sm essay-rev-jump" data-qid="${escapeHtml(q.id)}">Mở ôn ngay →</button>
              </div>
            </article>
          `;
        }).join('')
      : `<div class="panel"><p class="empty-msg">Tuyệt vời! Danh mục này hiện đang trống.</p></div>`;

    root.innerHTML = `
      <div class="section-head" style="margin-bottom:16px;">
        <div>
          <h2>Kho Cần ôn, Đánh dấu sao &amp; Ghi chú</h2>
        </div>
        <div class="seg-control">
          <button type="button" class="seg-btn ${reviewTab === 'unmastered' ? 'active' : ''}" data-rtab="unmastered">Chưa vững (${unmastered.length})</button>
          <button type="button" class="seg-btn ${reviewTab === 'starred' ? 'active' : ''}" data-rtab="starred">Đánh dấu sao (${starred.length})</button>
          <button type="button" class="seg-btn ${reviewTab === 'notes' ? 'active' : ''}" data-rtab="notes">Có ghi chú (${withNotes.length})</button>
        </div>
      </div>
      <div class="essay-review-list">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-rtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        reviewTab = btn.dataset.rtab;
        renderReview();
      });
    });

    root.querySelectorAll('.essay-rev-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        pracTab = 'theory';
        pracChapter = 'all';
        pracStatus = 'all';
        pracSlot = 'all';
        pracSearch = '';
        pracOnlyStar = false;
        pracOnlyNotes = false;
        activeTheoryId = btn.dataset.qid;
        recallRevealed = false;
        hostCallbacks.navigateHash(`#/${activeSubject.id}/practice`);
      });
    });
  }

  /* ==================== KEYBOARD SHORTCUTS ==================== */
  function handleKeydown(e, currentRouteView) {
    if (!activeSubject || currentRouteView !== 'practice') return false;
    const key = e.key.toLowerCase();

    if (pracTab === 'theory') {
      const list = getFilteredTheory();
      const idx = list.findIndex((q) => q.id === activeTheoryId);
      const cur = idx >= 0 ? list[idx] : null;
      if (!cur) return false;

      if (key === '1' || key === '2' || key === '3') {
        e.preventDefault();
        essayState.mastery[cur.id] = key === '1' ? 'none' : key === '2' ? 'frame' : 'mastered';
        persistState();
        renderPracticeTheory();
        return true;
      }
      if (key === 's') {
        e.preventDefault();
        toggleTheoryStar(cur.id);
        renderPracticeTheory();
        return true;
      }
      if (key === 'r') {
        e.preventDefault();
        if (essayState.prefs.activeRecall && !recallRevealed) {
          recallRevealed = true;
        } else {
          essayState.prefs.activeRecall = !essayState.prefs.activeRecall;
          recallRevealed = false;
          persistState();
        }
        renderPracticeTheory();
        return true;
      }
      if (key === 'c') {
        e.preventDefault();
        essayState.prefs.cloze = !essayState.prefs.cloze;
        persistState();
        renderPracticeTheory();
        return true;
      }
      if (key === 'd') {
        e.preventDefault();
        essayState.prefs.answerMode = essayState.prefs.answerMode === 'essay' ? 'quick' : 'essay';
        persistState();
        renderPracticeTheory();
        return true;
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        activeTheoryId = list[idx - 1].id;
        recallRevealed = false;
        renderPracticeTheory();
        return true;
      }
      if (e.key === 'ArrowRight' && idx < list.length - 1) {
        e.preventDefault();
        activeTheoryId = list[idx + 1].id;
        recallRevealed = false;
        renderPracticeTheory();
        return true;
      }
    } else if (pracTab === 'practical') {
      const list = getFilteredQ4();
      const idx = list.findIndex((p) => p.id === activeQ4Id);
      const cur = idx >= 0 ? list[idx] : null;
      if (!cur) return false;
      if (key === 'r') {
        e.preventDefault();
        const maxSteps = (cur.pedagogicalGuide && cur.pedagogicalGuide.steps.length) || 4;
        if (q4RevealedSteps < maxSteps) {
          q4RevealedSteps++;
          renderPracticeQ4();
        }
        return true;
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        activeQ4Id = list[idx - 1].id;
        q4RevealedSteps = 0;
        renderPracticeQ4();
        return true;
      }
      if (e.key === 'ArrowRight' && idx < list.length - 1) {
        e.preventDefault();
        activeQ4Id = list[idx + 1].id;
        q4RevealedSteps = 0;
        renderPracticeQ4();
        return true;
      }
    }
    return false;
  }

  function renderCurrentView(viewName) {
    if (viewName !== 'exam') stopTimer();
    else if (examSession && examSession.status === 'active') startTimer();

    if (viewName === 'dashboard') renderDashboard();
    else if (viewName === 'practice') renderPractice();
    else if (viewName === 'exam') renderExam();
    else if (viewName === 'review') renderReview();
  }

  const essayApi = {
    initHost,
    activate,
    deactivate,
    loadEssayState,
    saveEssayState,
    normalizeEssayState,
    defaultEssayState,
    getLobbySummary,
    getNavBadgeCount,
    generateClcMatrixExam,
    renderCurrentView,
    handleKeydown,
    stopTimer,
    resetRuntime
  };
  window.ZINCATE_ESSAY = essayApi;
  if (window.Zincate && window.Zincate.register) {
    window.Zincate.register('Features.essay', essayApi);
  }
})();

/* ==========================================================
   Zincate Study Suite — Math Proof Engine (MATH211A — K75 CLC)
   5-Pillar Architecture:
     1. Khái niệm & Định lí (concepts)
     2. Thuật toán & Quy trình (algorithms)
     3. Ví dụ & Phản ví dụ (examples)
     4. Bài tập Tính toán (calcExercises)
     5. Bài tập Chứng minh (proofExercises)
   Classic Script (no bundler, no ES modules, no fetch)
   Exposes: window.ZINCATE_MATH_PROOF
   ========================================================== */
(function () {
  'use strict';

  const STATE_KEY_PREFIX = 'zincate_quiz_state_v2_';
  const SESSION_KEY_PREFIX = 'zincate_quiz_session_v2_';

  const CHAPTER_META = {
    1: {
      indexNum: '01',
      roman: 'I',
      code: 'CHƯƠNG I',
      short: 'Chương I',
      title: 'Tập hợp – Logic – Quan hệ – Ánh xạ',
      note: 'Quan hệ tương đương, tập thương, ánh xạ, phân tách chính tắc và phép toán hai ngôi.',
      colorVar: 'var(--ch1)'
    },
    2: {
      indexNum: '02',
      roman: 'II',
      code: 'CHƯƠNG II',
      short: 'Chương II',
      title: 'Nửa nhóm và Nhóm',
      note: 'Nhóm con, cyclic, chuẩn tắc, Lagrange, đẳng cấu, tâm Z(G) và nhóm đối xứng S_n.',
      colorVar: 'var(--ch2)'
    },
    3: {
      indexNum: '03',
      roman: 'III',
      code: 'CHƯƠNG III',
      short: 'Chương III',
      title: 'Vành và Trường',
      note: 'Miền nguyên, ước của 0, phần tử khả nghịch, ideal nguyên tố/cực đại, CRT và vành thỏa mãn $a^2 = a$.',
      colorVar: 'var(--ch3)'
    },
    5: {
      indexNum: '05',
      roman: 'V',
      code: 'CHƯƠNG V',
      short: 'Chương V',
      title: 'Một vài lớp vành đặc biệt',
      note: 'Trường ⊊ ED ⊊ PID ⊊ UFD ⊊ Miền nguyên, chuẩn N(α) và phản ví dụ kinh điển (V §1 Noether tham khảo nhẹ).',
      colorVar: 'var(--ch4)'
    },
    6: {
      indexNum: '06',
      roman: 'VI',
      code: 'CHƯƠNG VI',
      short: 'Chương VI',
      title: 'Đa thức',
      note: 'Vành đa thức A[x], Định lí Bézout, Bổ đề Gauss, Eisenstein, phân tích trên Q, R, C.',
      colorVar: 'var(--ch5, var(--primary))'
    }
  };
  const CHAPTER_ORDER = [1, 2, 3, 5, 6];

  const PILLAR_META = [
    { key: 'concepts', num: '1', label: 'Khái niệm & Định lí', short: 'Định nghĩa & Định lí', color: 'var(--ch1)' },
    { key: 'algorithms', num: '2', label: 'Thuật toán & Quy trình', short: 'Thuật toán giải mẫu', color: 'var(--ch2)' },
    { key: 'examples', num: '3', label: 'Ví dụ & Phản ví dụ', short: 'Ví dụ & Phản ví dụ', color: 'var(--ch3)' },
    { key: 'calc', num: '4', label: 'Bài tập Tính toán', short: 'Bài tập Tính toán', color: 'var(--ch4)' },
    { key: 'proof', num: '5', label: 'Bài tập Chứng minh', short: 'Bài tập Chứng minh', color: 'var(--primary)' }
  ];

  let host = {
    navigateHash: function () {},
    showToast: function () {},
    updateNavBadge: function () {}
  };

  let activeSubject = null;
  let activeSubjectId = null;
  let state = null;
  let currentView = 'dashboard';

  // Practice UI state — 5 clean pillars
  let practiceTab = 'concepts'; // 'concepts' | 'algorithms' | 'examples' | 'calc' | 'proof'
  let sharedChapterFilter = 'all'; // 'all' | '1' | '2' | '3' | '5' | '6'
  let sharedSearch = '';
  let proofDiffFilter = 'all'; // 'all' | 'standard' | 'clc'
  let autoShowSolution = false; // toggle: Luôn mở sẵn lời giải
  let openSolutions = {}; // exId -> boolean
  let openExamples = {}; // exmId -> boolean
  let openAllExamples = false;
  let previewNoteMap = {}; // exId -> boolean

  let selectedConceptId = null;
  let selectedAlgoId = null;
  let selectedExampleId = null;
  let exampleKindFilter = 'all'; // 'all' | 'basic' | 'counterexample'
  let refViewMode = 'focus'; // 'focus' | 'list'

  let selectedCalcId = null;
  let selectedProofId = null;

  // Exam UI state
  let examSession = null;
  let examTimerId = null;
  let examModeTab = 'generate'; // 'generate' | 'past'
  let selectedPastExamId = null;

  // Review UI state
  let reviewFilter = 'all'; // 'all' | 'stuck' | 'starred' | 'noted'

  function $(id) {
    return document.getElementById(id);
  }

  function stateKey(subjectId) {
    return STATE_KEY_PREFIX + subjectId;
  }

  function sessionKey(subjectId) {
    return SESSION_KEY_PREFIX + subjectId;
  }

  function getBank(subjectId) {
    const d = (window.QUIZ_DATA && window.QUIZ_DATA[subjectId]) || {};
    return {
      concepts: Array.isArray(d.concepts) ? d.concepts : [],
      algorithms: Array.isArray(d.algorithms) ? d.algorithms : [],
      examples: Array.isArray(d.examples) ? d.examples : [],
      calcExercises: Array.isArray(d.calcExercises) ? d.calcExercises : [],
      proofExercises: Array.isArray(d.proofExercises) ? d.proofExercises : [],
      pastExams: Array.isArray(d.pastExams) ? d.pastExams : [],
      examBank: Array.isArray(d.examBank) ? d.examBank : []
    };
  }

  function defaultState() {
    return {
      format: 'zincate-math-proof-v1',
      conceptStatus: {}, // id -> 'mastered' | 'review'
      algoStatus: {},    // id -> 'mastered' | 'review'
      exampleStatus: {}, // id -> 'mastered' | 'review'
      exStatus: {},      // exId (calc or proof) -> 'stuck' | 'review' | 'mastered'
      starred: [],
      notes: {},
      examHistory: []
    };
  }

  function normalizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.conceptStatus && typeof raw.conceptStatus === 'object') base.conceptStatus = Object.assign({}, raw.conceptStatus);
    if (raw.algoStatus && typeof raw.algoStatus === 'object') base.algoStatus = Object.assign({}, raw.algoStatus);
    if (raw.exampleStatus && typeof raw.exampleStatus === 'object') base.exampleStatus = Object.assign({}, raw.exampleStatus);
    if (raw.exStatus && typeof raw.exStatus === 'object') base.exStatus = Object.assign({}, raw.exStatus);
    if (Array.isArray(raw.starred)) base.starred = Array.from(new Set(raw.starred.filter((x) => typeof x === 'string')));
    if (raw.notes && typeof raw.notes === 'object') base.notes = Object.assign({}, raw.notes);
    if (Array.isArray(raw.examHistory)) base.examHistory = raw.examHistory.slice(0, 60);
    return base;
  }

  function loadState(subjectId) {
    try {
      const raw = localStorage.getItem(stateKey(subjectId));
      if (!raw) return defaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(subjectId, st) {
    try {
      localStorage.setItem(stateKey(subjectId), JSON.stringify(normalizeState(st)));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function loadSession(subjectId) {
    try {
      const raw = localStorage.getItem(sessionKey(subjectId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(subjectId, sess) {
    try {
      if (!sess) localStorage.removeItem(sessionKey(subjectId));
      else localStorage.setItem(sessionKey(subjectId), JSON.stringify(sess));
    } catch (e) {
      // ignore
    }
  }

  function persist() {
    if (activeSubjectId && state) {
      saveState(activeSubjectId, state);
      host.updateNavBadge();
    }
  }

  function stripVietnamese(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRichText(str) {
    let html = escapeHtml(str);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function formatScore(num) {
    return Number(num || 0).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1').replace('.', ',');
  }

  // Safely split multi-part statements or multi-sentence proofs OUTSIDE $...$/$$...$$
  // so neither questions nor answers are ever crammed onto a single wall-of-text line.
  function splitReadableLines(maskedStr) {
    const rawLines = maskedStr.split(/\n+/).map((x) => x.trim()).filter(Boolean);
    const out = [];
    rawLines.forEach((line) => {
      // Split sentences on ". " followed by uppercase Vietnamese/Latin letter, bold **, or @@MATH token
      // (protecting abbreviations like "VD.", "Ch.", "tr.")
      const safe = line.replace(/\b(VD|Ch|tr|St|PGS|GS|NXB|ĐHSP)\./gi, '$1@@DOT@@');
      const chunks = safe.split(/(?<=\.)\s+(?=[A-ZÀ-ỸĐ\*]|@@MATH)/);
      chunks.forEach((c) => {
        const clean = c.replace(/@@DOT@@/g, '.').trim();
        if (clean) out.push(clean);
      });
    });
    return out;
  }

  function formatMathBlock(input, opts) {
    const splitSentences = Boolean(opts && opts.splitLines);
    if (Array.isArray(input)) {
      const lines = input.map((x) => String(x || '').trim()).filter(Boolean);
      if (!lines.length) return '';
      return `<div class="mp-sol-lines">${lines.map((ln) => `<div class="mp-sol-line">${formatRichText(ln)}</div>`).join('')}</div>`;
    }
    const raw = String(input == null ? '' : input).trim();
    if (!raw) return '';
    const mathTokens = [];
    const masked = raw.replace(/\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])+?\$/g, (m) => {
      const idx = mathTokens.length;
      mathTokens.push(m);
      return `@@MATH${idx}@@`;
    });
    const restore = (s) => s.replace(/@@MATH(\d+)@@/g, (_, i) => mathTokens[Number(i)]);

    const markerRe = /(?:^|[\s:;])\(([a-d]|[1-4]|i{1,3}|iv)\)\s+/g;
    const matches = [];
    let m;
    while ((m = markerRe.exec(masked)) !== null) {
      const markerStart = m.index + (m[0].startsWith('(') ? 0 : 1);
      matches.push({ idx: markerStart, label: `(${m[1]})`, contentStart: m.index + m[0].length });
    }

    if (matches.length >= 2) {
      const lead = masked.slice(0, matches[0].idx).trim();
      const parts = matches.map((cur, i) => {
        const end = i + 1 < matches.length ? matches[i + 1].idx : masked.length;
        const body = masked.slice(cur.contentStart, end).trim().replace(/;\s*$/, '');
        const subLines = splitSentences ? splitReadableLines(body) : [body];
        const bodyHtml = subLines.length > 1
          ? `<div class="mp-sol-lines">${subLines.map((ln) => `<div class="mp-sol-line">${formatRichText(restore(ln))}</div>`).join('')}</div>`
          : formatRichText(restore(body));
        return `<div class="mp-subitem"><span class="mp-sublabel">${escapeHtml(cur.label)}</span><div class="mp-subbody">${bodyHtml}</div></div>`;
      });
      const leadHtml = lead ? `<p class="mp-stmt-lead">${formatRichText(restore(lead))}</p>` : '';
      return `${leadHtml}<div class="mp-sublist">${parts.join('')}</div>`;
    }

    if (splitSentences) {
      const lines = splitReadableLines(masked);
      if (lines.length > 1) {
        return `<div class="mp-sol-lines">${lines.map((ln) => `<div class="mp-sol-line">${formatRichText(restore(ln))}</div>`).join('')}</div>`;
      }
    }

    const paras = raw.split(/\n+/).filter((p) => p.trim());
    if (paras.length > 1) {
      return paras.map((p) => `<p class="mp-stmt-para">${formatRichText(p.trim())}</p>`).join('');
    }
    return `<p class="mp-stmt-para">${formatRichText(raw)}</p>`;
  }

  function formatRubricLine(r) {
    if (typeof r === 'string') return formatRichText(r);
    if (!r || typeof r !== 'object') return '';
    const text = r.criteria ? `${r.part ? `**${r.part}:** ` : ''}${r.criteria}` : (r.item || '');
    const ptsStr = r.pts != null ? ` (${formatScore(r.pts)}đ)` : '';
    return formatRichText(`${text}${ptsStr}`);
  }

  function stepContentToText(content) {
    if (Array.isArray(content)) return content.map((x) => String(x || '').trim()).filter(Boolean).join('\n');
    return String(content == null ? '' : content);
  }

  function renderThinkingBox(item) {
    if (!item || !item.thinkingNote) return '';
    return `
      <div class="mp-callout is-thinking">
        <div class="essay-box-label">Phân tích tư duy ngược (Tại sao chọn hướng này?)</div>
        <div>${formatMathBlock(item.thinkingNote, { splitLines: true })}</div>
      </div>
    `;
  }

  function renderAltMethodBox(item) {
    if (!item || !item.altMethod) return '';
    const am = item.altMethod;
    const title = (am && typeof am === 'object' && !Array.isArray(am) && am.title)
      ? `Cách 2 (So sánh nhanh): ${am.title}`
      : 'Cách 2 (So sánh nhanh)';
    const body = (am && typeof am === 'object' && !Array.isArray(am))
      ? (am.lines || am.content || '')
      : am;
    if (!body || (Array.isArray(body) && !body.length)) return '';
    return `
      <div class="mp-callout is-alt">
        <div class="essay-box-label">${formatRichText(title)}</div>
        <div>${formatMathBlock(body, { splitLines: true })}</div>
      </div>
    `;
  }

  function renderExtensionBox(item) {
    if (!item || !item.extension) return '';
    return `
      <div class="mp-callout is-extension">
        <div class="essay-box-label">Mở rộng / Biến thể đề thi</div>
        <div>${formatMathBlock(item.extension, { splitLines: true })}</div>
      </div>
    `;
  }

  // KaTeX renderer with defer-load queue + retry
  const pendingMathContainers = new Set();
  let mathRetryTimer = null;
  let mathLoadBound = false;

  function applyKatexNow(container) {
    if (!container || typeof window.renderMathInElement !== 'function') return false;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  function flushPendingMath() {
    if (typeof window.renderMathInElement !== 'function') return false;
    pendingMathContainers.forEach((el) => {
      if (el && el.isConnected) applyKatexNow(el);
    });
    pendingMathContainers.clear();
    if (mathRetryTimer) {
      clearInterval(mathRetryTimer);
      mathRetryTimer = null;
    }
    return true;
  }

  function renderMath(container) {
    if (!container) return;
    if (applyKatexNow(container)) return;
    pendingMathContainers.add(container);
    if (!mathLoadBound && typeof window.addEventListener === 'function') {
      mathLoadBound = true;
      window.addEventListener('load', flushPendingMath, { once: true });
    }
    if (!mathRetryTimer && typeof setInterval === 'function') {
      let attempts = 0;
      mathRetryTimer = setInterval(() => {
        attempts++;
        if (flushPendingMath() || attempts >= 24) {
          clearInterval(mathRetryTimer);
          mathRetryTimer = null;
        }
      }, 250);
    }
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  function isStarred(id) {
    return Boolean(state && state.starred.includes(id));
  }

  function toggleStar(id) {
    if (!state) return;
    const idx = state.starred.indexOf(id);
    if (idx >= 0) state.starred.splice(idx, 1);
    else state.starred.push(id);
    persist();
  }

  function getExStatus(id) {
    return (state && state.exStatus[id]) || 'unseen';
  }

  function setExStatus(id, st) {
    if (!state) return;
    state.exStatus[id] = st;
    persist();
  }

  /* ==========================================================
     CLC 120-MIN EXAM GENERATOR (4 QUESTIONS — 10 POINTS)
     Q1 (2đ): calcExercises | Q2 (2đ): examples | Q3 & Q4 (3đ+3đ): proofExercises
     ========================================================== */
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function scaleRubric(rubric, targetPts) {
    if (!Array.isArray(rubric) || !rubric.length) return [];
    const total = rubric.reduce((acc, r) => acc + Number(r && r.pts ? r.pts : 0), 0);
    if (total <= 0 || Math.abs(total - targetPts) < 0.01) {
      return rubric.map((r) => Object.assign({}, r));
    }
    const scaled = rubric.map((r) => {
      const raw = (Number(r.pts || 0) / total) * targetPts;
      return Object.assign({}, r, { pts: Math.max(0.25, Math.round(raw * 4) / 4) });
    });
    const newSum = scaled.reduce((acc, r) => acc + r.pts, 0);
    const diff = Math.round((targetPts - newSum) * 4) / 4;
    if (Math.abs(diff) >= 0.25 && scaled.length) {
      scaled[scaled.length - 1].pts = Math.max(0.25, Number((scaled[scaled.length - 1].pts + diff).toFixed(2)));
    }
    return scaled;
  }

  function buildExamQuestion(item, number, category, points) {
    return {
      number,
      exerciseId: item.id,
      category,
      chapter: item.chapter,
      points,
      title: item.title,
      statement: item.statement,
      solutionHint: (item.solutionSteps || []).map((s) => `**${s.label}:**\n${stepContentToText(s.content)}`).join('\n\n'),
      rubric: scaleRubric(item.rubric || [], points)
    };
  }

  function formatChaptersBadge(q) {
    const roman = { 1: 'I', 2: 'II', 3: 'III', 5: 'V', 6: 'VI' };
    if (Array.isArray(q.chapters) && q.chapters.length > 1) {
      return `Liên chương: Ch. ${q.chapters.map((c) => roman[c] || c).join(' + ')}`;
    }
    if (q.chapter) {
      return CHAPTER_META[q.chapter] ? CHAPTER_META[q.chapter].short : `Chương ${q.chapter}`;
    }
    return '';
  }

  function generateClcExam(bankOrExercises) {
    const bank = Array.isArray(bankOrExercises)
      ? getBank(activeSubjectId || 'math211a')
      : (bankOrExercises || getBank(activeSubjectId || 'math211a'));

    const examBank = Array.isArray(bank.examBank) ? bank.examBank : [];
    const chosen = [];

    if (examBank.length >= 4) {
      // Ma trận chuẩn đề cuối kì K72–K74 (4 câu lớn nhiều ý liên hoàn & liên chương · 10,0 điểm · 120 phút)
      const slotSpecs = [
        { slot: 1, points: 2.0, category: 'exam_s1_foundation' },
        { slot: 2, points: 3.0, category: 'exam_s2_group' },
        { slot: 3, points: 3.0, category: 'exam_s3_ring_ideal_ed' },
        { slot: 4, points: 2.0, category: 'exam_s4_poly_field' }
      ];
      slotSpecs.forEach((spec, idx) => {
        const pool = shuffleArr(examBank.filter((q) => q.slot === spec.slot));
        const picked = pool[0];
        if (picked) {
          chosen.push({
            number: idx + 1,
            exerciseId: picked.id,
            slot: picked.slot,
            category: spec.category,
            chapter: picked.chapter,
            chapters: Array.isArray(picked.chapters) ? picked.chapters.slice() : [picked.chapter],
            source: picked.source || '',
            points: spec.points,
            title: picked.title,
            statement: picked.statement,
            solutionHint: picked.solutionHint || '',
            rubric: scaleRubric(picked.rubric || [], spec.points)
          });
        }
      });
    } else {
      // Fallback an toàn nếu môn học khác chưa khai báo examBank riêng
      const calcList = bank.calcExercises || [];
      const proofList = bank.proofExercises || [];
      const allPool = [...calcList, ...proofList];
      const usedIds = new Set();
      const Q1_IDS = new Set(['ex-algo-01', 'ex-algo-02', 'ex-calc-01', 'ex-calc-03', 'ex-calc-04', 'ex-calc-11', 'ex-calc-12', 'ex-calc-13', 'ex-calc-14']);
      const q1 = shuffleArr(allPool.filter((e) => Q1_IDS.has(e.id)))[0] || shuffleArr(calcList)[0];
      if (q1) { usedIds.add(q1.id); chosen.push(buildExamQuestion(q1, 1, 'ch1_zn_foundation', 2.0)); }
      const q2 = shuffleArr(proofList.filter((e) => e.chapter === 2 && !String(e.id || '').startsWith('ex-warm-') && !usedIds.has(e.id)))[0];
      if (q2) { usedIds.add(q2.id); chosen.push(buildExamQuestion(q2, 2, 'ch2_group', 3.0)); }
      const q3 = shuffleArr(proofList.filter((e) => (e.chapter === 3 || e.chapter === 5) && !usedIds.has(e.id)))[0];
      if (q3) { usedIds.add(q3.id); chosen.push(buildExamQuestion(q3, 3, 'ch3_5_ring_ideal_ed', 3.0)); }
      const q4 = shuffleArr(proofList.filter((e) => e.chapter === 6 && !usedIds.has(e.id)))[0];
      if (q4) { usedIds.add(q4.id); chosen.push(buildExamQuestion(q4, 4, 'ch6_poly_classification', 2.0)); }
    }

    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    return {
      id: `clc-gen-${Date.now()}`,
      mode: 'generated',
      title: `Đề thi thử chuẩn K72–K74 (120 phút) — ${stamp}`,
      term: 'Sinh tự động chuẩn Ma trận K72–K74 ĐHSP',
      durationMin: 120,
      totalPoints: chosen.reduce((acc, q) => acc + q.points, 0),
      questions: chosen
    };
  }

  /* ==========================================================
     HOST INTEGRATION API
     ========================================================== */
  function initHost(callbacks) {
    host = Object.assign(host, callbacks || {});
  }

  function activate(subject) {
    stopTimer();
    activeSubject = subject;
    activeSubjectId = subject.id;
    state = loadState(subject.id);
    examSession = loadSession(subject.id);
    const bank = getBank(subject.id);
    if (!selectedCalcId && bank.calcExercises.length) selectedCalcId = bank.calcExercises[0].id;
    if (!selectedProofId && bank.proofExercises.length) selectedProofId = bank.proofExercises[0].id;
    if (!selectedPastExamId && bank.pastExams.length) selectedPastExamId = bank.pastExams[0].id;
  }

  function deactivate() {
    stopTimer();
    if (activeSubjectId && state) saveState(activeSubjectId, state);
    if (activeSubjectId && examSession) saveSession(activeSubjectId, examSession);
  }

  function stopTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function getNavBadgeCount(subjectId) {
    const st = loadState(subjectId);
    const bank = getBank(subjectId);
    let count = 0;
    const allEx = bank.calcExercises.concat(bank.proofExercises);
    allEx.forEach((ex) => {
      const s = st.exStatus[ex.id];
      if (s === 'stuck' || s === 'review' || st.starred.includes(ex.id)) count++;
    });
    bank.concepts.forEach((c) => {
      if (st.conceptStatus[c.id] === 'review' || st.starred.includes(c.id)) count++;
    });
    bank.algorithms.forEach((a) => {
      if (st.algoStatus[a.id] === 'review' || st.starred.includes(a.id)) count++;
    });
    bank.examples.forEach((e) => {
      if (st.exampleStatus[e.id] === 'review' || st.starred.includes(e.id)) count++;
    });
    return count;
  }

  function getLobbySummary(subjectId) {
    const st = loadState(subjectId);
    const bank = getBank(subjectId);
    const sess = loadSession(subjectId);
    const allEx = bank.calcExercises.concat(bank.proofExercises);
    const exTotal = allEx.length;
    const conceptTotal = bank.concepts.length;
    const totalItems = conceptTotal + bank.algorithms.length + bank.examples.length + exTotal;
    const masteredEx = allEx.filter((e) => st.exStatus[e.id] === 'mastered').length;
    const masteredConcepts = bank.concepts.filter((c) => st.conceptStatus[c.id] === 'mastered').length;
    const masteredAlgos = bank.algorithms.filter((a) => st.algoStatus[a.id] === 'mastered').length;
    const masteredExamples = bank.examples.filter((e) => st.exampleStatus[e.id] === 'mastered').length;
    const bestScore = st.examHistory.length
      ? Math.max.apply(null, st.examHistory.map((h) => Number(h.score || 0)))
      : null;
    return {
      totalItems,
      exTotal,
      conceptTotal,
      masteredEx,
      masteredConcepts,
      masteredTotal: masteredEx + masteredConcepts + masteredAlgos + masteredExamples,
      starredCount: st.starred.length,
      bestScore,
      draftLabel: sess && !sess.submitted ? `Đang làm dở: ${sess.title}` : null
    };
  }

  /* ==========================================================
     RENDER DISPATCHER
     ========================================================== */
  function renderCurrentView(view) {
    currentView = view || 'dashboard';
    if (!activeSubjectId) return;
    if (currentView !== 'exam') stopTimer();
    if (currentView === 'dashboard') renderDashboard();
    else if (currentView === 'practice') renderPractice();
    else if (currentView === 'exam') renderExam();
    else if (currentView === 'review') renderReview();
  }

  /* ==========================================================
     VIEW 1: DASHBOARD (Unified Zincate .hero-card + .topics-grid + 5 Pillars)
     ========================================================== */
  function renderDashboard() {
    const root = $('essayDashboardRoot');
    if (!root) return;
    const bank = getBank(activeSubjectId);

    const cDone = bank.concepts.filter((c) => state.conceptStatus[c.id] === 'mastered').length;
    const aDone = bank.algorithms.filter((a) => state.algoStatus[a.id] === 'mastered').length;
    const eDone = bank.examples.filter((e) => state.exampleStatus[e.id] === 'mastered').length;
    const calcDone = bank.calcExercises.filter((e) => getExStatus(e.id) === 'mastered').length;
    const proofDone = bank.proofExercises.filter((e) => getExStatus(e.id) === 'mastered').length;

    const allEx = bank.calcExercises.concat(bank.proofExercises);
    const exTotal = allEx.length;
    const exDone = calcDone + proofDone;
    const stuckEx = allEx.filter((e) => getExStatus(e.id) === 'stuck').length;
    const theoryTotal = bank.concepts.length + bank.algorithms.length + bank.examples.length;
    const theoryDone = cDone + aDone + eDone;

    const bestScore = state.examHistory.length
      ? Math.max.apply(null, state.examHistory.map((h) => Number(h.score || 0)))
      : null;
    const avgScore = state.examHistory.length
      ? state.examHistory.reduce((acc, h) => acc + Number(h.score || 0), 0) / state.examHistory.length
      : null;

    const resumeBannerHtml = examSession && !examSession.submitted
      ? `
        <div class="resume-banner">
          <div>
            <strong>Bạn đang có đề thi thử làm dở:</strong> ${escapeHtml(examSession.title)} • Còn ${formatTimer(examSession.remainingSec)}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="mpDashResumeExam">Tiếp tục làm bài →</button>
        </div>
      `
      : '';

    const chapterCardsHtml = CHAPTER_ORDER.map((ch) => {
      const meta = CHAPTER_META[ch];
      const chConcepts = bank.concepts.filter((c) => c.chapter === ch);
      const chAlgos = bank.algorithms.filter((a) => a.chapter === ch);
      const chExms = bank.examples.filter((e) => e.chapter === ch);
      const chEx = allEx.filter((e) => e.chapter === ch);
      const chExDone = chEx.filter((e) => getExStatus(e.id) === 'mastered').length;
      const pct = chEx.length ? Math.round((chExDone / chEx.length) * 100) : 0;
      return `
        <article class="topic-card" style="--topic-bar:${meta.colorVar}">
          <div class="topic-card-top">
            <div>
              <div class="topic-index">${meta.indexNum}</div>
              <div><span class="topic-code">${meta.code}</span></div>
              <h3>${escapeHtml(meta.title)}</h3>
            </div>
            <span class="topic-weight">${chConcepts.length} ĐL • ${chEx.length} BT</span>
          </div>
          <p class="topic-desc">${escapeHtml(meta.note)}</p>
          <div class="topic-progress-box">
            <div class="topic-metrics" style="margin-bottom:6px;">
              <span>Bài tập vững: ${chExDone}/${chEx.length} (${pct}%)</span>
              <span>${chAlgos.length} thuật toán • ${chExms.length} ví dụ</span>
            </div>
            <div class="progress-track" role="progressbar" aria-label="Tiến độ ${meta.short}" aria-valuemin="0" aria-valuemax="${chEx.length}" aria-valuenow="${chExDone}">
              <div class="progress-fill" style="width:${pct}%;background:${meta.colorVar}"></div>
            </div>
          </div>
          <div class="topic-card-footer">
            <span class="topic-footer-meta">${chConcepts.length} khái niệm &amp; định lí</span>
            <button type="button" class="btn btn-secondary btn-sm mp-jump-ch" data-ch="${ch}">Ôn ngay →</button>
          </div>
        </article>
      `;
    }).join('');

    const pillarStats = [
      { key: 'concepts', num: '1', title: 'Khái niệm & Định lí', done: cDone, total: bank.concepts.length, color: 'var(--ch1)' },
      { key: 'algorithms', num: '2', title: 'Thuật toán & Quy trình', done: aDone, total: bank.algorithms.length, color: 'var(--ch2)' },
      { key: 'examples', num: '3', title: 'Ví dụ & Phản ví dụ', done: eDone, total: bank.examples.length, color: 'var(--ch3)' },
      { key: 'calc', num: '4', title: 'Bài tập Tính toán', done: calcDone, total: bank.calcExercises.length, color: 'var(--ch4)' },
      { key: 'proof', num: '5', title: 'Bài tập Chứng minh', done: proofDone, total: bank.proofExercises.length, color: 'var(--primary)' }
    ];

    const pillarRowsHtml = pillarStats.map((p) => {
      const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
      return `
        <button type="button" class="mp-skill-row" data-pillar="${p.key}">
          <div class="mp-skill-top">
            <strong>${p.num} · ${escapeHtml(p.title)}</strong>
            <span class="muted">${p.done}/${p.total} (${pct}%) →</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${p.color}"></div>
          </div>
        </button>
      `;
    }).join('');

    const historyHtml = state.examHistory.length
      ? `<div class="history-list">${state.examHistory.slice(0, 6).map((h) => {
          const dt = new Date(h.date);
          const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
          return `
            <div class="history-item">
              <div>
                <strong>${escapeHtml(h.title)}</strong>
                <div class="history-meta">${dateStr} • ${h.mode === 'past' ? 'Đề thi thật' : 'Sinh chuẩn K75 CLC'}</div>
              </div>
              <div class="history-score">${formatScore(h.score)} / ${formatScore(h.totalPoints || 10)}đ</div>
            </div>
          `;
        }).join('')}</div>`
      : '<div class="empty-state">Chưa có bài thi thử nào. Hãy thử sức với đề chuẩn Ma trận K75 CLC (120 phút · 4 câu · 10 điểm) hoặc kho 9 đề thi thật!</div>';

    root.innerHTML = `
      ${resumeBannerHtml}

      <div class="hero-card" style="border-top-color:var(--primary)">
        <div class="hero-left">
          <div class="hero-meta-row">
            <div class="hero-eyebrow">MATH211A • Chứng minh 120 phút • 5 Trụ cột Ôn thi K75 CLC</div>
            <span class="author-seal-badge">
              <span class="author-seal-mark" aria-hidden="true">Z</span>
              <span>Biên soạn bởi Zincate</span>
            </span>
          </div>
          <h1>${escapeHtml(activeSubject ? activeSubject.title : 'Cấu trúc đại số cơ bản')}</h1>
          <p class="hero-lead">
            Tổ chức gọn theo <strong>5 trụ cột ôn thi</strong> cho 5 chương (I, II, III, V, VI — bỏ Ch.IV): <strong>${bank.concepts.length} Khái niệm &amp; Định lí</strong>, <strong>${bank.algorithms.length} Thuật toán</strong>, <strong>${bank.examples.length} Ví dụ &amp; Phản ví dụ</strong>, <strong>${bank.calcExercises.length} Bài tính toán</strong>, <strong>${bank.proofExercises.length} Bài chứng minh</strong> và <strong>${bank.pastExams.length} đề thi thật K71–K75</strong>.
          </p>
          <div class="hero-cta">
            <button type="button" class="btn btn-primary btn-lg" id="mpDashGoExam">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <circle cx="10" cy="10.5" r="6.5" />
                <path d="M10 7v3.8l2.5 1.5M8 2.5h4" />
              </svg>
              <span>Thi thử 120p (CLC)</span>
            </button>
            <button type="button" class="btn btn-secondary btn-lg" id="mpDashGoConcepts">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M4 4.5h12M4 10h8M4 15.5h6" />
              </svg>
              <span>1 · Khái niệm &amp; Định lí</span>
            </button>
            <button type="button" class="btn btn-outline btn-lg" id="mpDashGoProof">
              <svg class="ui-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M4 15.5l3.5-1 8-8-2.5-2.5-8 8-1 3.5z" />
                <path d="M11.5 5.5l2.5 2.5" />
              </svg>
              <span>5 · Luyện Chứng minh (${proofDone}/${bank.proofExercises.length})</span>
            </button>
          </div>
        </div>

        <div class="hero-stats">
          <div class="stat-tile">
            <span class="stat-label">Lý thuyết, Thuật toán &amp; Ví dụ</span>
            <span class="stat-value" style="color:var(--success)">${theoryDone} / ${theoryTotal}</span>
            <span class="stat-sub">${cDone}/${bank.concepts.length} ĐL • ${aDone}/${bank.algorithms.length} TT • ${eDone}/${bank.examples.length} VD</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Bài tập Tính toán &amp; CM</span>
            <span class="stat-value" style="color:var(--warning)">${exDone} / ${exTotal}</span>
            <span class="stat-sub">${calcDone}/${bank.calcExercises.length} tính toán • ${proofDone}/${bank.proofExercises.length} chứng minh</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Điểm thi cao nhất / TB</span>
            <span class="stat-value" style="color:var(--primary-text)">${bestScore !== null ? `${formatScore(bestScore)} / ${formatScore(avgScore)}` : '—'}</span>
            <span class="stat-sub">${state.examHistory.length} lần tự chấm barem (hệ 10)</span>
          </div>
          <div class="stat-tile">
            <span class="stat-label">Cần ôn &amp; Đánh dấu sao</span>
            <span class="stat-value">${state.starred.length} ★ / ${stuckEx} !</span>
            <span class="stat-sub">${stuckEx} bài chưa làm được</span>
          </div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2>Phạm vi 5 Chương K75 CLC (Bỏ Chương IV)</h2>
          <p class="muted">Chọn từng Chương để mở thẳng kiến thức và bài tập của chương đó.</p>
        </div>
        <div class="section-meta muted">5 Trụ cột ôn thi chuẩn hóa • Biên soạn bởi Zincate</div>
      </div>

      <div class="topics-grid" data-count="5">${chapterCardsHtml}</div>

      <div class="grid-2" style="margin-top:20px;">
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>Tiến độ 5 Trụ cột Ôn thi MATH211A</h3>
              <p class="muted" style="margin:4px 0 0;font-size:0.86rem;">Nhấn vào từng trụ cột để mở thẳng tab ôn tập tương ứng</p>
            </div>
          </div>
          <div class="mp-skill-stack">${pillarRowsHtml}</div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>Lịch sử Thi thử 120 phút</h3>
              <p class="muted" style="margin:4px 0 0;font-size:0.86rem;">Tự chấm theo Barem chuẩn ĐHSP &amp; lưu cục bộ</p>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="mpDashGoExam2">Mở phòng thi →</button>
          </div>
          ${historyHtml}
        </div>
      </div>
    `;

    const resumeBtn = $('mpDashResumeExam');
    if (resumeBtn) resumeBtn.addEventListener('click', () => host.navigateHash(`#/${activeSubjectId}/exam`));
    $('mpDashGoExam').addEventListener('click', () => host.navigateHash(`#/${activeSubjectId}/exam`));
    $('mpDashGoExam2').addEventListener('click', () => host.navigateHash(`#/${activeSubjectId}/exam`));
    $('mpDashGoConcepts').addEventListener('click', () => {
      practiceTab = 'concepts';
      sharedChapterFilter = 'all';
      host.navigateHash(`#/${activeSubjectId}/practice`);
    });
    $('mpDashGoProof').addEventListener('click', () => {
      practiceTab = 'proof';
      sharedChapterFilter = 'all';
      host.navigateHash(`#/${activeSubjectId}/practice`);
    });

    root.querySelectorAll('.mp-jump-ch').forEach((btn) => {
      btn.addEventListener('click', () => {
        sharedChapterFilter = btn.getAttribute('data-ch');
        practiceTab = 'concepts';
        host.navigateHash(`#/${activeSubjectId}/practice`);
      });
    });

    root.querySelectorAll('.mp-skill-row[data-pillar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        practiceTab = btn.getAttribute('data-pillar');
        sharedChapterFilter = 'all';
        host.navigateHash(`#/${activeSubjectId}/practice`);
      });
    });

    renderMath(root);
  }

  /* ==========================================================
     VIEW 2: PRACTICE — 5 CLEAN PILLAR TABS
     ========================================================== */
  function renderPractice() {
    const root = $('essayPracticeRoot');
    if (!root) return;
    const bank = getBank(activeSubjectId);

    const tabCounts = {
      concepts: bank.concepts.length,
      algorithms: bank.algorithms.length,
      examples: bank.examples.length,
      calc: bank.calcExercises.length,
      proof: bank.proofExercises.length
    };

    root.innerHTML = `
      <div class="essay-subtab-bar">
        <div class="seg-control mp-five-tabs" role="tablist" aria-label="5 trụ cột ôn tập MATH211A">
          ${PILLAR_META.map((p) => `
            <button type="button" class="seg-btn ${practiceTab === p.key ? 'active' : ''}" data-ptab="${p.key}" role="tab" aria-selected="${practiceTab === p.key}">
              ${p.num} · ${p.label} (${tabCounts[p.key]})
            </button>
          `).join('')}
        </div>
      </div>
      <div id="mpPracticeContent"></div>
    `;

    root.querySelectorAll('.seg-btn[data-ptab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        practiceTab = btn.getAttribute('data-ptab');
        renderPractice();
      });
    });

    const contentEl = $('mpPracticeContent');
    if (practiceTab === 'concepts') renderConceptsPillar(contentEl, bank.concepts);
    else if (practiceTab === 'algorithms') renderAlgorithmsPillar(contentEl, bank.algorithms);
    else if (practiceTab === 'examples') renderExamplesPillar(contentEl, bank.examples);
    else if (practiceTab === 'calc') renderExercisePillar(contentEl, bank.calcExercises, 'calc');
    else renderExercisePillar(contentEl, bank.proofExercises, 'proof');
  }

  // Shared minimal toolbar: ONLY 1 Chapter filter + 1 Search input (+ optional extra right controls)
  function renderMinimalFilterBar(placeholder, countText, extraHtml) {
    return `
      <div class="panel essay-filter-bar">
        <div class="mp-clean-toolbar">
          <div class="seg-control mp-ch-pills" role="group" aria-label="Lọc theo chương">
            <button type="button" class="seg-btn ${sharedChapterFilter === 'all' ? 'active' : ''}" data-chf="all">Tất cả</button>
            ${CHAPTER_ORDER.map((ch) => `<button type="button" class="seg-btn ${String(sharedChapterFilter) === String(ch) ? 'active' : ''}" data-chf="${ch}">Ch.${CHAPTER_META[ch].roman}</button>`).join('')}
          </div>
          <input type="search" id="mpSharedSearch" class="essay-input mp-search-grow" placeholder="${escapeHtml(placeholder)}" value="${escapeHtml(sharedSearch)}" />
          <span class="muted" style="font-size:0.84rem;white-space:nowrap;">${countText}</span>
        </div>
        ${extraHtml ? `<div class="mp-toolbar-extra">${extraHtml}</div>` : ''}
      </div>
    `;
  }

  function bindMinimalFilterBar(container, rerenderFn) {
    container.querySelectorAll('.seg-btn[data-chf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sharedChapterFilter = btn.getAttribute('data-chf');
        rerenderFn();
      });
    });
    const inp = $('mpSharedSearch');
    if (inp) {
      inp.addEventListener('input', (e) => {
        sharedSearch = e.target.value;
        rerenderFn();
        const fresh = $('mpSharedSearch');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
  }

  /* ---------- SHARED QUICK-LOOKUP RIGHT SIDEBAR (UNIFIED ACROSS TABS 1-3) ---------- */
  function renderQuickLookupSidebar(opts) {
    const { heading, items, currentId, getStatus, getTitle, legendDoneLabel } = opts;
    return `
      <aside class="essay-sidebar" aria-label="${escapeHtml(heading)}">
        <div class="panel sticky-sidebar mp-quick-sidebar">
          <div class="sidebar-head">
            <h3>${escapeHtml(heading)}</h3>
            <span class="muted" style="font-size:0.78rem;">Phím: ← / → • S</span>
          </div>
          <div class="essay-palette-grid">
            ${items.map((item, idx) => {
              const st = getStatus(item.id);
              const isCur = item.id === currentId;
              const star = isStarred(item.id);
              const cls = ['essay-pal-btn'];
              if (isCur) cls.push('is-current');
              if (st === 'mastered') cls.push('is-mastered');
              else if (st === 'review') cls.push('is-frame');
              const plainTitle = String(getTitle(item) || '').replace(/\$[^$]*\$/g, '').replace(/\s+/g, ' ').trim();
              return `
                <button type="button" class="${cls.join(' ')}" data-qid="${escapeHtml(item.id)}" title="${escapeHtml(`${idx + 1}. ${plainTitle}`)}">
                  ${idx + 1}${star ? '<span class="mp-pal-star">★</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="mp-quick-toc-label">Mục lục truy vấn nhanh</div>
          <div class="mp-quick-toc">
            ${items.map((item, idx) => {
              const st = getStatus(item.id);
              const isCur = item.id === currentId;
              const ch = CHAPTER_META[item.chapter];
              return `
                <button type="button" class="mp-quick-toc-row ${isCur ? 'is-current' : ''} ${st === 'mastered' ? 'is-mastered' : ''}" data-qid="${escapeHtml(item.id)}">
                  <span class="mp-toc-num">${idx + 1}</span>
                  <span class="mp-toc-ch">${ch ? ch.roman : ''}</span>
                  <span class="mp-toc-text">${formatRichText(getTitle(item))}</span>
                  ${st === 'mastered' ? '<span class="mp-toc-check" aria-hidden="true">✓</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="essay-palette-legend">
            <span><i class="dot dot-mastered"></i>${escapeHtml(legendDoneLabel || 'Đã vững')}</span>
            <span><i class="dot dot-none"></i>Chưa học</span>
          </div>
        </div>
      </aside>
    `;
  }

  function renderViewModeToggle() {
    return `
      <div class="seg-control mp-view-toggle" role="group" aria-label="Chế độ hiển thị">
        <button type="button" class="seg-btn ${refViewMode === 'focus' ? 'active' : ''}" data-vmode="focus">Từng mục</button>
        <button type="button" class="seg-btn ${refViewMode === 'list' ? 'active' : ''}" data-vmode="list">Toàn bộ danh sách</button>
      </div>
    `;
  }

  /* ---------- TAB 1: KHÁI NIỆM & ĐỊNH LÍ ---------- */
  function renderConceptsPillar(container, concepts) {
    const qNorm = stripVietnamese(sharedSearch.trim());
    const filtered = concepts.filter((c) => {
      if (sharedChapterFilter !== 'all' && String(c.chapter) !== String(sharedChapterFilter)) return false;
      if (qNorm && !stripVietnamese(`${c.title} ${c.statement} ${c.intuition || ''} ${stepContentToText(c.keyProofIdea)} ${stepContentToText(c.counterexample)} ${stepContentToText(c.extension)} ${c.textbookRef || ''}`).includes(qNorm)) return false;
      return true;
    });

    if (!filtered.length) {
      container.innerHTML = `
        ${renderMinimalFilterBar('Tìm nhanh định nghĩa, định lí (VD: Lagrange, nhóm con, PID, Eisenstein...)', `0 / ${concepts.length} mục`, renderViewModeToggle())}
        <div class="panel"><div class="empty-state">Không có khái niệm hoặc định lí nào khớp bộ lọc.</div></div>
      `;
      bindMinimalFilterBar(container, () => renderConceptsPillar(container, concepts));
      container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => { refViewMode = b.getAttribute('data-vmode'); renderConceptsPillar(container, concepts); }));
      return;
    }

    if (!selectedConceptId || !filtered.some((c) => c.id === selectedConceptId)) {
      selectedConceptId = filtered[0].id;
    }
    const curIdx = filtered.findIndex((c) => c.id === selectedConceptId);
    const renderConceptCard = (c, idx, isFocus) => {
      const meta = CHAPTER_META[c.chapter];
      const st = state.conceptStatus[c.id] || 'unseen';
      const starred = isStarred(c.id);
      const typeLabel = c.type === 'definition' ? 'Định nghĩa cơ bản' : (c.type === 'hierarchy' ? 'Sơ đồ bao hàm' : 'Định lí cốt lõi');
      return `
        <article class="panel essay-card mp-theory-card" id="mp-card-${escapeHtml(c.id)}" style="border-top:3px solid ${meta.colorVar}">
          <div class="mp-outline-item-head">
            <div class="essay-card-meta" style="margin:0;">
              <span class="essay-code-chip">Mục ${idx + 1} / ${filtered.length}</span>
              <span class="essay-meta-pill">${meta.short}</span>
              <span class="essay-slot-badge ${c.type === 'definition' ? 'is-q1' : 'is-q23'}">${typeLabel}</span>
              <span class="essay-meta-pill">${escapeHtml(c.textbookRef || meta.short)}</span>
            </div>
            <div class="mp-outline-item-actions">
              <button type="button" class="btn btn-ghost btn-sm mp-star-toggle ${starred ? 'is-starred' : ''}" data-id="${escapeHtml(c.id)}" title="Đánh dấu sao (S)">${starred ? '★ Đã sao' : '☆ Đánh dấu sao'}</button>
              <button type="button" class="btn btn-sm ${st === 'mastered' ? 'btn-primary' : 'btn-secondary'} mp-c-done" data-id="${escapeHtml(c.id)}">
                ${st === 'mastered' ? '✓ Đã nắm vững' : 'Đánh dấu đã vững'}
              </button>
            </div>
          </div>

          <h3 class="essay-q-title">${formatRichText(c.title)}</h3>
          <div class="mp-ex-statement">${formatMathBlock(c.statement)}</div>

          <div class="mp-visual-grid">
            ${c.intuition ? `
              <div class="mp-callout is-info">
                <div class="essay-box-label">Trực giác &amp; Hình dung bản chất</div>
                <div>${formatMathBlock(c.intuition)}</div>
              </div>
            ` : ''}
            ${c.keyProofIdea ? `
              <div class="mp-callout is-proof">
                <div class="essay-box-label">Ý tưởng chứng minh &amp; Cách vận dụng khi thi</div>
                <div>${formatMathBlock(c.keyProofIdea, { splitLines: true })}</div>
              </div>
            ` : ''}
            ${c.counterexample ? `
              <div class="mp-callout is-warn">
                <div class="essay-box-label">Ví dụ minh họa / Phản ví dụ cảnh báo</div>
                <div>${formatMathBlock(c.counterexample, { splitLines: true })}</div>
              </div>
            ` : ''}
            ${renderExtensionBox(c)}
          </div>

          ${isFocus ? `
            <div class="essay-nav-footer">
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Mục trước</button>
              <span class="muted" style="font-size:0.84rem;">${curIdx + 1} / ${filtered.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefNext" ${curIdx >= filtered.length - 1 ? 'disabled' : ''}>Mục tiếp →</button>
            </div>
          ` : ''}
        </article>
      `;
    };

    const mainHtml = refViewMode === 'focus'
      ? renderConceptCard(filtered[curIdx], curIdx, true)
      : `<div class="mp-concepts-body" style="margin-top:0;">${filtered.map((c, idx) => renderConceptCard(c, idx, false)).join('')}</div>`;

    container.innerHTML = `
      ${renderMinimalFilterBar('Tìm nhanh định nghĩa, định lí (VD: Lagrange, nhóm con, PID, Eisenstein...)', `${filtered.length} / ${concepts.length} mục`, renderViewModeToggle())}
      <div class="essay-workspace-grid">
        <div class="essay-main-col">${mainHtml}</div>
        ${renderQuickLookupSidebar({
          heading: `Bảng ${filtered.length} khái niệm & định lí`,
          items: filtered,
          currentId: selectedConceptId,
          getStatus: (id) => state.conceptStatus[id] || 'unseen',
          getTitle: (c) => c.title,
          legendDoneLabel: 'Đã nắm vững'
        })}
      </div>
    `;

    bindMinimalFilterBar(container, () => renderConceptsPillar(container, concepts));
    container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => {
      refViewMode = b.getAttribute('data-vmode');
      renderConceptsPillar(container, concepts);
    }));
    container.querySelectorAll('[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedConceptId = btn.getAttribute('data-qid');
        if (refViewMode === 'list') {
          const target = $('mp-card-' + selectedConceptId);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          container.querySelectorAll('[data-qid]').forEach((x) => x.classList.toggle('is-current', x.getAttribute('data-qid') === selectedConceptId));
        } else {
          renderConceptsPillar(container, concepts);
        }
      });
    });
    const prevBtn = $('mpRefPrev');
    const nextBtn = $('mpRefNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (curIdx > 0) { selectedConceptId = filtered[curIdx - 1].id; renderConceptsPillar(container, concepts); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (curIdx < filtered.length - 1) { selectedConceptId = filtered[curIdx + 1].id; renderConceptsPillar(container, concepts); } });

    container.querySelectorAll('.mp-star-toggle').forEach((btn) => {
      btn.addEventListener('click', () => { toggleStar(btn.getAttribute('data-id')); renderConceptsPillar(container, concepts); });
    });
    container.querySelectorAll('.mp-c-done').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        state.conceptStatus[id] = state.conceptStatus[id] === 'mastered' ? 'review' : 'mastered';
        persist();
        renderConceptsPillar(container, concepts);
      });
    });
    renderMath(container);
  }

  /* ---------- TAB 2: THUẬT TOÁN & QUY TRÌNH ---------- */
  function renderAlgorithmsPillar(container, algorithms) {
    const qNorm = stripVietnamese(sharedSearch.trim());
    const filtered = algorithms.filter((a) => {
      if (sharedChapterFilter !== 'all' && String(a.chapter) !== String(sharedChapterFilter)) return false;
      if (qNorm && !stripVietnamese(`${a.title} ${a.whenToUse} ${(a.steps || []).join(' ')} ${stepContentToText(a.thinkingNote)} ${stepContentToText(a.extension)}`).includes(qNorm)) return false;
      return true;
    });

    if (!filtered.length) {
      container.innerHTML = `
        ${renderMinimalFilterBar('Tìm quy trình chứng minh (VD: nhóm con, đẳng cấu, Euclid, Eisenstein, CRT...)', `0 / ${algorithms.length} quy trình`, renderViewModeToggle())}
        <div class="panel"><div class="empty-state">Không có thuật toán nào khớp bộ lọc.</div></div>
      `;
      bindMinimalFilterBar(container, () => renderAlgorithmsPillar(container, algorithms));
      container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => { refViewMode = b.getAttribute('data-vmode'); renderAlgorithmsPillar(container, algorithms); }));
      return;
    }

    if (!selectedAlgoId || !filtered.some((a) => a.id === selectedAlgoId)) {
      selectedAlgoId = filtered[0].id;
    }
    const curIdx = filtered.findIndex((a) => a.id === selectedAlgoId);

    const renderAlgoCard = (a, idx, isFocus) => {
      const st = state.algoStatus[a.id] || 'unseen';
      const starred = isStarred(a.id);
      const meta = CHAPTER_META[a.chapter];
      return `
        <article class="panel mp-algo-card" id="mp-card-${escapeHtml(a.id)}" style="border-left:3px solid ${meta.colorVar}">
          <div class="mp-outline-item-head">
            <div class="essay-card-meta" style="margin:0;">
              <span class="essay-code-chip">Thuật toán ${idx + 1} / ${filtered.length}</span>
              <span class="essay-meta-pill">${meta.short}</span>
            </div>
            <div class="mp-outline-item-actions">
              <button type="button" class="btn btn-ghost btn-sm mp-star-toggle ${starred ? 'is-starred' : ''}" data-id="${escapeHtml(a.id)}">${starred ? '★ Đã sao' : '☆ Đánh dấu sao'}</button>
              <button type="button" class="btn btn-sm ${st === 'mastered' ? 'btn-primary' : 'btn-secondary'} mp-a-done" data-id="${escapeHtml(a.id)}">
                ${st === 'mastered' ? '✓ Đã thuộc quy trình' : 'Đánh dấu đã thuộc'}
              </button>
            </div>
          </div>

          <h3 class="mp-algo-title">${formatRichText(a.title)}</h3>
          <div class="mp-callout is-info">
            <div class="essay-box-label">Khi nào dùng</div>
            <div>${formatRichText(a.whenToUse)}</div>
          </div>

          <div class="mp-algo-steps">
            ${(a.steps || []).map((s, sIdx) => `
              <div class="mp-subitem">
                <span class="mp-sublabel">B${sIdx + 1}</span>
                <div class="mp-subbody">${formatRichText(String(s || '').replace(/^Bước\s*\d+\s*/i, ''))}</div>
              </div>
            `).join('')}
          </div>

          ${a.workedExample ? `
            <div class="mp-callout is-proof mp-worked-example-card">
              <div class="essay-box-label">
                <span class="mp-callout-badge">Bài toán minh họa</span>
              </div>
              <div class="mp-worked-problem">
                <div class="mp-worked-subhead">Đề bài</div>
                <div>${formatMathBlock(a.workedExample.problem || a.workedExample.title || '')}</div>
              </div>
              <div class="mp-worked-solution">
                <div class="mp-worked-subhead">Lời giải từng bước</div>
                ${formatMathBlock(a.workedExample.solutionLines || a.workedExample.content, { splitLines: true })}
              </div>
            </div>
          ` : ''}

          ${renderThinkingBox(a)}
          ${a.commonMistakes ? `
            <div class="mp-callout is-warn">
              <div class="essay-box-label">Lỗi hay mất điểm</div>
              <div>${formatRichText(a.commonMistakes)}</div>
            </div>
          ` : ''}
          ${renderExtensionBox(a)}

          ${isFocus ? `
            <div class="essay-nav-footer">
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Thuật toán trước</button>
              <span class="muted" style="font-size:0.84rem;">${curIdx + 1} / ${filtered.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefNext" ${curIdx >= filtered.length - 1 ? 'disabled' : ''}>Thuật toán tiếp →</button>
            </div>
          ` : ''}
        </article>
      `;
    };

    const mainHtml = refViewMode === 'focus'
      ? renderAlgoCard(filtered[curIdx], curIdx, true)
      : `<div class="mp-concepts-body" style="margin-top:0;">${filtered.map((a, idx) => renderAlgoCard(a, idx, false)).join('')}</div>`;

    container.innerHTML = `
      ${renderMinimalFilterBar('Tìm quy trình chứng minh (VD: nhóm con, đẳng cấu, Euclid, Eisenstein, CRT...)', `${filtered.length} / ${algorithms.length} quy trình`, renderViewModeToggle())}
      <div class="essay-workspace-grid">
        <div class="essay-main-col">${mainHtml}</div>
        ${renderQuickLookupSidebar({
          heading: `Bảng ${filtered.length} thuật toán giải mẫu`,
          items: filtered,
          currentId: selectedAlgoId,
          getStatus: (id) => state.algoStatus[id] || 'unseen',
          getTitle: (a) => a.title,
          legendDoneLabel: 'Đã thuộc'
        })}
      </div>
    `;

    bindMinimalFilterBar(container, () => renderAlgorithmsPillar(container, algorithms));
    container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => {
      refViewMode = b.getAttribute('data-vmode');
      renderAlgorithmsPillar(container, algorithms);
    }));
    container.querySelectorAll('[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedAlgoId = btn.getAttribute('data-qid');
        if (refViewMode === 'list') {
          const target = $('mp-card-' + selectedAlgoId);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          container.querySelectorAll('[data-qid]').forEach((x) => x.classList.toggle('is-current', x.getAttribute('data-qid') === selectedAlgoId));
        } else {
          renderAlgorithmsPillar(container, algorithms);
        }
      });
    });
    const prevBtn = $('mpRefPrev');
    const nextBtn = $('mpRefNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (curIdx > 0) { selectedAlgoId = filtered[curIdx - 1].id; renderAlgorithmsPillar(container, algorithms); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (curIdx < filtered.length - 1) { selectedAlgoId = filtered[curIdx + 1].id; renderAlgorithmsPillar(container, algorithms); } });

    container.querySelectorAll('.mp-star-toggle').forEach((btn) => {
      btn.addEventListener('click', () => { toggleStar(btn.getAttribute('data-id')); renderAlgorithmsPillar(container, algorithms); });
    });
    container.querySelectorAll('.mp-a-done').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        state.algoStatus[id] = state.algoStatus[id] === 'mastered' ? 'review' : 'mastered';
        persist();
        renderAlgorithmsPillar(container, algorithms);
      });
    });
    renderMath(container);
  }

  /* ---------- TAB 3: VÍ DỤ & PHẢN VÍ DỤ ---------- */
  function renderExamplesPillar(container, examples) {
    const qNorm = stripVietnamese(sharedSearch.trim());
    const filtered = examples.filter((e) => {
      if (sharedChapterFilter !== 'all' && String(e.chapter) !== String(sharedChapterFilter)) return false;
      if (exampleKindFilter !== 'all' && (e.kind || 'counterexample') !== exampleKindFilter) return false;
      if (qNorm && !stripVietnamese(`${e.title} ${e.prompt} ${stepContentToText(e.example)} ${stepContentToText(e.proof)} ${stepContentToText(e.thinkingNote)} ${stepContentToText(e.extension)}`).includes(qNorm)) return false;
      return true;
    });

    const basicCount = examples.filter((e) => e.kind === 'basic').length;
    const counterCount = examples.length - basicCount;

    const extraToolbar = `
      <div class="seg-control mp-ch-pills" role="group" aria-label="Phân loại ví dụ">
        <button type="button" class="seg-btn ${exampleKindFilter === 'all' ? 'active' : ''}" data-ekind="all">Tất cả (${examples.length})</button>
        <button type="button" class="seg-btn ${exampleKindFilter === 'basic' ? 'active' : ''}" data-ekind="basic">Ví dụ cơ bản (${basicCount})</button>
        <button type="button" class="seg-btn ${exampleKindFilter === 'counterexample' ? 'active' : ''}" data-ekind="counterexample">Phản ví dụ &amp; Bẫy (${counterCount})</button>
      </div>
      <label class="essay-check">
        <input type="checkbox" id="mpToggleAllExm" ${openAllExamples ? 'checked' : ''} />
        Hiện sẵn ví dụ &amp; chứng minh
      </label>
      ${renderViewModeToggle()}
    `;

    if (!filtered.length) {
      container.innerHTML = `
        ${renderMinimalFilterBar('Tìm nhanh ví dụ (VD: Euclid, đặc số p, cyclic, Z[i√5], Z[x], S_3...)', `0 / ${examples.length} ví dụ`, extraToolbar)}
        <div class="panel"><div class="empty-state">Không có ví dụ hoặc phản ví dụ nào khớp bộ lọc.</div></div>
      `;
      bindMinimalFilterBar(container, () => renderExamplesPillar(container, examples));
      container.querySelectorAll('[data-ekind]').forEach((b) => b.addEventListener('click', () => { exampleKindFilter = b.getAttribute('data-ekind'); renderExamplesPillar(container, examples); }));
      container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => { refViewMode = b.getAttribute('data-vmode'); renderExamplesPillar(container, examples); }));
      return;
    }

    if (!selectedExampleId || !filtered.some((e) => e.id === selectedExampleId)) {
      selectedExampleId = filtered[0].id;
    }
    const curIdx = filtered.findIndex((e) => e.id === selectedExampleId);

    const renderExmCard = (e, idx, isFocus) => {
      const st = state.exampleStatus[e.id] || 'unseen';
      const starred = isStarred(e.id);
      const isOpen = openAllExamples || Boolean(openExamples[e.id]);
      const meta = CHAPTER_META[e.chapter];
      const isBasic = e.kind === 'basic';
      return `
        <article class="panel mp-example-card" id="mp-card-${escapeHtml(e.id)}" style="border-top:3px solid ${meta.colorVar}">
          <div class="mp-outline-item-head">
            <div class="essay-card-meta" style="margin:0;">
              <span class="essay-code-chip">Ví dụ ${idx + 1} / ${filtered.length}</span>
              <span class="essay-meta-pill">${meta.short}</span>
              <span class="essay-slot-badge ${isBasic ? 'is-q1' : 'is-q23'}">${isBasic ? 'Ví dụ cơ bản' : 'Phản ví dụ & Bẫy'}</span>
            </div>
            <div class="mp-outline-item-actions">
              <button type="button" class="btn btn-ghost btn-sm mp-star-toggle ${starred ? 'is-starred' : ''}" data-id="${escapeHtml(e.id)}">${starred ? '★ Đã sao' : '☆ Đánh dấu sao'}</button>
              <button type="button" class="btn btn-sm ${st === 'mastered' ? 'btn-primary' : 'btn-secondary'} mp-e-done" data-id="${escapeHtml(e.id)}">
                ${st === 'mastered' ? '✓ Đã nhớ' : 'Đánh dấu đã nhớ'}
              </button>
            </div>
          </div>

          <h3 class="essay-q-title">${formatRichText(e.title)}</h3>
          <div class="mp-ex-statement">${formatMathBlock(e.prompt)}</div>

          <div class="mp-exm-answer-box">
            <button type="button" class="btn ${isOpen ? 'btn-secondary' : 'btn-primary'} btn-sm mp-exm-toggle" data-id="${escapeHtml(e.id)}">
              ${isOpen ? 'Ẩn Ví dụ chuẩn & Giải thích' : 'Hiện Ví dụ chuẩn & Giải thích (R)'}
            </button>
            ${isOpen ? `
              <div class="mp-callout is-info" style="margin-top:8px;">
                <div class="essay-box-label">Ví dụ chuẩn</div>
                <div>${formatMathBlock(e.example, { splitLines: true })}</div>
              </div>
              <div class="mp-callout is-proof" style="margin-top:8px;">
                <div class="essay-box-label">Chứng minh / Giải thích vắn tắt</div>
                <div>${formatMathBlock(e.proof, { splitLines: true })}</div>
              </div>
              ${e.thinkingNote ? `<div style="margin-top:8px;">${renderThinkingBox(e)}</div>` : ''}
              ${e.extension ? `<div style="margin-top:8px;">${renderExtensionBox(e)}</div>` : ''}
            ` : ''}
          </div>

          ${isFocus ? `
            <div class="essay-nav-footer">
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Ví dụ trước</button>
              <span class="muted" style="font-size:0.84rem;">${curIdx + 1} / ${filtered.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="mpRefNext" ${curIdx >= filtered.length - 1 ? 'disabled' : ''}>Ví dụ tiếp →</button>
            </div>
          ` : ''}
        </article>
      `;
    };

    const mainHtml = refViewMode === 'focus'
      ? renderExmCard(filtered[curIdx], curIdx, true)
      : `<div class="mp-concepts-body" style="margin-top:0;">${filtered.map((e, idx) => renderExmCard(e, idx, false)).join('')}</div>`;

    container.innerHTML = `
      ${renderMinimalFilterBar('Tìm nhanh ví dụ (VD: Euclid, đặc số p, cyclic, Z[i√5], Z[x], S_3...)', `${filtered.length} / ${examples.length} ví dụ`, extraToolbar)}
      <div class="essay-workspace-grid">
        <div class="essay-main-col">${mainHtml}</div>
        ${renderQuickLookupSidebar({
          heading: `Bảng ${filtered.length} ví dụ & phản ví dụ`,
          items: filtered,
          currentId: selectedExampleId,
          getStatus: (id) => state.exampleStatus[id] || 'unseen',
          getTitle: (e) => e.title,
          legendDoneLabel: 'Đã nhớ'
        })}
      </div>
    `;

    bindMinimalFilterBar(container, () => renderExamplesPillar(container, examples));
    container.querySelectorAll('[data-ekind]').forEach((b) => b.addEventListener('click', () => {
      exampleKindFilter = b.getAttribute('data-ekind');
      renderExamplesPillar(container, examples);
    }));
    container.querySelectorAll('[data-vmode]').forEach((b) => b.addEventListener('click', () => {
      refViewMode = b.getAttribute('data-vmode');
      renderExamplesPillar(container, examples);
    }));
    $('mpToggleAllExm').addEventListener('change', (ev) => {
      openAllExamples = ev.target.checked;
      renderExamplesPillar(container, examples);
    });
    container.querySelectorAll('[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedExampleId = btn.getAttribute('data-qid');
        if (refViewMode === 'list') {
          const target = $('mp-card-' + selectedExampleId);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          container.querySelectorAll('[data-qid]').forEach((x) => x.classList.toggle('is-current', x.getAttribute('data-qid') === selectedExampleId));
        } else {
          renderExamplesPillar(container, examples);
        }
      });
    });
    const prevBtn = $('mpRefPrev');
    const nextBtn = $('mpRefNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (curIdx > 0) { selectedExampleId = filtered[curIdx - 1].id; renderExamplesPillar(container, examples); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (curIdx < filtered.length - 1) { selectedExampleId = filtered[curIdx + 1].id; renderExamplesPillar(container, examples); } });

    container.querySelectorAll('.mp-exm-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (openAllExamples) {
          openAllExamples = false;
          examples.forEach((x) => { openExamples[x.id] = x.id !== id; });
        } else {
          openExamples[id] = !openExamples[id];
        }
        renderExamplesPillar(container, examples);
      });
    });
    container.querySelectorAll('.mp-star-toggle').forEach((btn) => {
      btn.addEventListener('click', () => { toggleStar(btn.getAttribute('data-id')); renderExamplesPillar(container, examples); });
    });
    container.querySelectorAll('.mp-e-done').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        state.exampleStatus[id] = state.exampleStatus[id] === 'mastered' ? 'review' : 'mastered';
        persist();
        renderExamplesPillar(container, examples);
      });
    });
    renderMath(container);
  }

  /* ---------- TAB 4 (TÍNH TOÁN) & TAB 5 (CHỨNG MINH): ZERO HINTS, DIRECT SOLUTION ---------- */
  function renderExercisePillar(container, exercises, mode) {
    const isProof = mode === 'proof';
    const qNorm = stripVietnamese(sharedSearch.trim());
    const filtered = exercises.filter((ex) => {
      if (sharedChapterFilter !== 'all' && String(ex.chapter) !== String(sharedChapterFilter)) return false;
      if (isProof && proofDiffFilter !== 'all' && ex.difficulty !== proofDiffFilter) return false;
      if (qNorm && !stripVietnamese(`${ex.title} ${ex.statement} ${ex.source || ''} ${stepContentToText(ex.thinkingNote)} ${stepContentToText(ex.extension)}`).includes(qNorm)) return false;
      return true;
    });

    const filteredIds = new Set(filtered.map((e) => e.id));
    let curId = isProof ? selectedProofId : selectedCalcId;
    if (filtered.length && !filteredIds.has(curId)) {
      curId = filtered[0].id;
      if (isProof) selectedProofId = curId;
      else selectedCalcId = curId;
    }
    const cur = filtered.find((e) => e.id === curId) || null;
    const curIdx = cur ? filtered.findIndex((e) => e.id === cur.id) : -1;

    const paletteHtml = exercises.map((ex, idx) => {
      const st = getExStatus(ex.id);
      const palCls = st === 'mastered' ? 'is-mastered' : (st === 'review' ? 'is-frame' : (st === 'stuck' ? 'is-stuck' : 'is-none'));
      const isAct = cur && cur.id === ex.id;
      const inList = filteredIds.has(ex.id);
      const starMark = isStarred(ex.id) ? '★' : '';
      return `<button type="button" class="essay-pal-btn ${palCls} ${isAct ? 'is-active' : ''} ${!inList ? 'is-dim' : ''}" data-exid="${escapeHtml(ex.id)}" title="Bài ${idx + 1} (${CHAPTER_META[ex.chapter].short}): ${escapeHtml(ex.title)}">${idx + 1}${starMark ? `<span class="mp-pal-star">${starMark}</span>` : ''}</button>`;
    }).join('');

    let cardHtml = '';
    if (!cur) {
      cardHtml = `<div class="panel"><div class="empty-state">Không có bài tập nào khớp bộ lọc hiện tại.</div></div>`;
    } else {
      const globalIdx = exercises.findIndex((e) => e.id === cur.id) + 1;
      const st = getExStatus(cur.id);
      const starred = isStarred(cur.id);
      const showSol = autoShowSolution || Boolean(openSolutions[cur.id]);
      const noteVal = state.notes[cur.id] || '';
      const previewOn = Boolean(previewNoteMap[cur.id]);

      const solutionHtml = showSol
        ? `
          <div class="mp-recall-stack">
            ${renderThinkingBox(cur)}
            ${(cur.solutionSteps || []).map((step, i) => `
              <div class="mp-callout is-proof">
                <div class="essay-box-label">${(cur.solutionSteps.length > 1 && !/^Bước\s*\d+/i.test(step.label || '')) ? `Bước ${i + 1}: ` : ''}${formatRichText(step.label)}</div>
                <div>${formatMathBlock(step.content, { splitLines: true })}</div>
              </div>
            `).join('')}
            ${renderAltMethodBox(cur)}
            ${cur.commonMistakes ? `
              <div class="mp-callout is-warn">
                <div class="essay-box-label">Lỗi sai cần tránh</div>
                <div>${formatRichText(cur.commonMistakes)}</div>
              </div>
            ` : ''}
            ${renderExtensionBox(cur)}
          </div>
        `
        : '';

      cardHtml = `
        <article class="panel essay-study-card">
          <div class="essay-card-meta">
            <span class="essay-code-chip">Bài ${globalIdx}</span>
            <span class="essay-meta-pill">${CHAPTER_META[cur.chapter].short}</span>
            ${isProof ? `<span class="essay-slot-badge ${cur.difficulty === 'clc' ? 'is-warn' : 'is-q1'}">${cur.difficulty === 'clc' ? 'Nâng cao CLC' : 'Chuẩn'}</span>` : '<span class="essay-slot-badge is-q23">Tính toán</span>'}
            ${cur.source ? `<span class="essay-meta-pill">Nguồn: ${escapeHtml(cur.source)}</span>` : ''}
            <button type="button" class="btn btn-ghost btn-sm essay-star-btn ${starred ? 'is-starred' : ''}" id="mpExStarBtn" title="Đánh dấu sao (S)">
              ${starred ? '★ Đã gắn sao' : '☆ Đánh dấu sao'}
            </button>
          </div>

          <h2 class="essay-q-title">${formatRichText(cur.title)}</h2>
          <div class="mp-ex-statement">${formatMathBlock(cur.statement)}</div>

          <div class="essay-mode-toolbar">
            <div class="essay-tool-toggles">
              <button type="button" class="btn btn-sm ${showSol ? 'btn-secondary' : 'btn-primary'}" id="mpBtnToggleSol">
                ${showSol ? 'Ẩn Lời giải (R)' : 'Hiện Lời giải (R)'}
              </button>
            </div>
            <label class="essay-check" style="margin:0;">
              <input type="checkbox" id="mpChkAutoSol" ${autoShowSolution ? 'checked' : ''} />
              Luôn mở sẵn lời giải
            </label>
          </div>

          ${solutionHtml}

          <div class="essay-notes-box">
            <div class="mp-scratchpad-head">
              <label for="mpNoteInput" class="essay-box-label" style="margin:0;">Nháp lời giải / Ghi chú cá nhân (tự động lưu)</label>
              <button type="button" class="btn btn-ghost btn-sm" id="mpTogglePreviewNote">${previewOn ? 'Chỉnh sửa' : 'Xem trước KaTeX'}</button>
            </div>
            ${previewOn
              ? `<div class="mp-note-preview">${noteVal ? formatRichText(noteVal) : '<span class="muted">Chưa có ghi chú nào.</span>'}</div>`
              : `<textarea id="mpNoteInput" class="essay-textarea" rows="3" placeholder="Viết nhanh hướng giải hoặc ghi chú, hỗ trợ LaTeX $...$">${escapeHtml(noteVal)}</textarea>`}
          </div>

          <div class="essay-card-footer">
            <div class="essay-mastery-group" role="group" aria-label="Tự đánh giá bài tập">
              <button type="button" class="btn btn-sm essay-m-btn is-none ${st === 'stuck' ? 'active' : ''}" data-exst="stuck">1 · Chưa làm được</button>
              <button type="button" class="btn btn-sm essay-m-btn is-frame ${st === 'review' ? 'active' : ''}" data-exst="review">2 · Cần xem lại</button>
              <button type="button" class="btn btn-sm essay-m-btn is-mastered ${st === 'mastered' ? 'active' : ''}" data-exst="mastered">3 · Đã làm thành thạo</button>
            </div>
            <div class="essay-nav-arrows">
              <button type="button" class="btn btn-secondary btn-sm" id="mpExPrev" ${curIdx <= 0 ? 'disabled' : ''}>← Trước</button>
              <span class="muted" style="font-size:0.84rem;">${curIdx + 1} / ${filtered.length}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="mpExNext" ${curIdx >= filtered.length - 1 ? 'disabled' : ''}>Tiếp →</button>
            </div>
          </div>
        </article>
      `;
    }

    const extraToolbar = isProof
      ? `
        <div class="seg-control" role="group" aria-label="Lọc độ khó bài chứng minh">
          <button type="button" class="seg-btn ${proofDiffFilter === 'all' ? 'active' : ''}" data-pdiff="all">Tất cả</button>
          <button type="button" class="seg-btn ${proofDiffFilter === 'standard' ? 'active' : ''}" data-pdiff="standard">Chuẩn</button>
          <button type="button" class="seg-btn ${proofDiffFilter === 'clc' ? 'active' : ''}" data-pdiff="clc">Nâng cao CLC</button>
        </div>
      `
      : '';

    container.innerHTML = `
      ${renderMinimalFilterBar(
        isProof ? 'Tìm bài chứng minh (VD: đẳng cấu, Euclid, PID, ideal cực đại, nhóm chuẩn tắc...)' : 'Tìm bài tính toán (VD: cấp phần tử, S_6, Z_15, phân tích đa thức...)',
        `${filtered.length} / ${exercises.length} bài`,
        extraToolbar
      )}
      <div class="essay-workspace-grid" style="margin-top:16px;">
        <div class="essay-main-col">${cardHtml}</div>
        <aside class="essay-side-col">
          <div class="panel essay-palette-card">
            <div class="essay-palette-head">
              <strong>Bảng ${exercises.length} bài ${isProof ? 'chứng minh' : 'tính toán'}</strong>
              <span class="muted" style="font-size:0.78rem;">Phím: ←/→ · 1/2/3 · R · S</span>
            </div>
            <div class="essay-palette-grid">${paletteHtml}</div>
            <div class="essay-palette-legend">
              <span><i class="dot-mastered"></i> Thành thạo</span>
              <span><i class="dot-frame"></i> Xem lại</span>
              <span><i class="dot-stuck"></i> Chưa làm được</span>
              <span><i class="dot-none"></i> Chưa làm</span>
            </div>
          </div>
        </aside>
      </div>
    `;

    bindMinimalFilterBar(container, () => renderExercisePillar(container, exercises, mode));
    if (isProof) {
      container.querySelectorAll('.seg-btn[data-pdiff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          proofDiffFilter = btn.getAttribute('data-pdiff');
          renderExercisePillar(container, exercises, mode);
        });
      });
    }

    container.querySelectorAll('.essay-pal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-exid');
        if (isProof) selectedProofId = id;
        else selectedCalcId = id;
        if (!filteredIds.has(id)) {
          sharedChapterFilter = 'all';
          sharedSearch = '';
          if (isProof) proofDiffFilter = 'all';
        }
        renderExercisePillar(container, exercises, mode);
      });
    });

    if (cur) {
      $('mpExStarBtn').addEventListener('click', () => {
        toggleStar(cur.id);
        renderExercisePillar(container, exercises, mode);
      });
      $('mpBtnToggleSol').addEventListener('click', () => {
        if (autoShowSolution) {
          autoShowSolution = false;
          openSolutions[cur.id] = false;
        } else {
          openSolutions[cur.id] = !openSolutions[cur.id];
        }
        renderExercisePillar(container, exercises, mode);
      });
      $('mpChkAutoSol').addEventListener('change', (ev) => {
        autoShowSolution = ev.target.checked;
        renderExercisePillar(container, exercises, mode);
      });
      $('mpTogglePreviewNote').addEventListener('click', () => {
        previewNoteMap[cur.id] = !previewNoteMap[cur.id];
        renderExercisePillar(container, exercises, mode);
      });
      const noteInput = $('mpNoteInput');
      if (noteInput) {
        noteInput.addEventListener('input', (e) => {
          const v = e.target.value;
          if (v.trim()) state.notes[cur.id] = v;
          else delete state.notes[cur.id];
          persist();
        });
      }
      container.querySelectorAll('.essay-m-btn[data-exst]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setExStatus(cur.id, btn.getAttribute('data-exst'));
          host.showToast('Đã cập nhật trạng thái luyện tập.');
          renderExercisePillar(container, exercises, mode);
        });
      });
      $('mpExPrev').addEventListener('click', () => {
        if (curIdx > 0) {
          const prevId = filtered[curIdx - 1].id;
          if (isProof) selectedProofId = prevId; else selectedCalcId = prevId;
          renderExercisePillar(container, exercises, mode);
        }
      });
      $('mpExNext').addEventListener('click', () => {
        if (curIdx < filtered.length - 1) {
          const nextId = filtered[curIdx + 1].id;
          if (isProof) selectedProofId = nextId; else selectedCalcId = nextId;
          renderExercisePillar(container, exercises, mode);
        }
      });
    }

    renderMath(container);
  }

  /* ==========================================================
     VIEW 3: EXAM 120 MINUTES (4-Question Matrix + 9 Past Exams + A4 Print)
     ========================================================== */
  function startExamSession(examObj) {
    stopTimer();
    examSession = {
      id: examObj.id,
      mode: examObj.mode || 'past',
      title: examObj.title,
      term: examObj.term || 'Đề thi thật ĐHSP Hà Nội',
      durationMin: examObj.durationMin || 120,
      totalPoints: examObj.totalPoints || 10,
      remainingSec: (examObj.durationMin || 120) * 60,
      startedAt: Date.now(),
      submitted: false,
      paused: false,
      answers: {},
      scores: {},
      questions: examObj.questions
    };
    saveSession(activeSubjectId, examSession);
    renderExam();
    startExamTimer();
  }

  function startExamTimer() {
    stopTimer();
    if (!examSession || examSession.submitted || examSession.paused) return;
    examTimerId = setInterval(() => {
      if (!examSession || examSession.submitted || examSession.paused) {
        stopTimer();
        return;
      }
      examSession.remainingSec = Math.max(0, examSession.remainingSec - 1);
      const timerEl = $('mpExamTimerText');
      if (timerEl) timerEl.textContent = formatTimer(examSession.remainingSec);
      if (examSession.remainingSec % 10 === 0) saveSession(activeSubjectId, examSession);
      if (examSession.remainingSec <= 0) {
        stopTimer();
        examSession.submitted = true;
        saveSession(activeSubjectId, examSession);
        host.showToast('Hết giờ làm bài 120 phút! Hãy tự chấm theo Barem.');
        renderExam();
      }
    }, 1000);
  }

  function buildPrintDocumentHtml(examObj, opts) {
    const includeAnswers = Boolean(opts && opts.includeAnswers);
    const includeRubric = Boolean(opts && opts.includeRubric);
    const durationMin = examObj.durationMin || 120;
    const questions = Array.isArray(examObj.questions) ? examObj.questions : [];

    const questionsHtml = questions.map((q, qIdx) => {
      const label = q.label || `Câu ${q.number || qIdx + 1}`;
      return `
        <div class="mp-print-q">
          <div class="mp-print-q-head"><strong>${escapeHtml(label)} (${formatScore(q.points)} điểm).</strong></div>
          <div class="mp-print-q-stmt">${formatMathBlock(q.statement)}</div>
        </div>
      `;
    }).join('');

    let keySectionHtml = '';
    if (includeAnswers || includeRubric) {
      const keyTitle = includeAnswers && includeRubric
        ? 'HƯỚNG DẪN GIẢI &amp; BAREM CHẤM ĐIỂM'
        : (includeAnswers ? 'HƯỚNG DẪN GIẢI &amp; ĐÁP ÁN THAM KHẢO' : 'BAREM CHẤM ĐIỂM');

      const keyItems = questions.map((q, qIdx) => {
        const label = q.label || `Câu ${q.number || qIdx + 1}`;
        const solHtml = includeAnswers && q.solutionHint
          ? `<div style="margin-top:4pt;">${formatMathBlock(q.solutionHint, { splitLines: true })}</div>`
          : '';
        const rubHtml = includeRubric && Array.isArray(q.rubric) && q.rubric.length
          ? `<ul class="mp-print-rubric-ul">${q.rubric.map((r) => `<li>${formatRubricLine(r)}</li>`).join('')}</ul>`
          : '';
        return `
          <div class="mp-print-q">
            <div class="mp-print-q-head"><strong>${escapeHtml(label)} (${formatScore(q.points)} điểm).</strong></div>
            ${solHtml}
            ${rubHtml}
          </div>
        `;
      }).join('');

      keySectionHtml = `
        <div class="mp-print-key-section">
          <div class="mp-print-key-title">${keyTitle}</div>
          ${keyItems}
        </div>
      `;
    }

    return `
      <div class="mp-print-header">
        <div>
          <div class="mp-print-org-top">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
          <div class="mp-print-org-main">TRƯỜNG ĐẠI HỌC SƯ PHẠM HÀ NỘI</div>
          <div class="mp-print-org-sub">KHOA TOÁN – TIN • HỆ CLC</div>
          <div class="mp-print-org-line"></div>
        </div>
        <div>
          <div class="mp-print-title-main">ĐỀ THI KẾT THÚC HỌC PHẦN</div>
          <div class="mp-print-title-course">Cấu trúc đại số cơ bản (MATH211A)</div>
          <div class="mp-print-title-time">Thời gian làm bài: ${durationMin} phút (không kể thời gian phát đề)</div>
        </div>
      </div>
      <hr class="mp-print-rule" />
      <div class="mp-print-sub">${escapeHtml(examObj.title || 'Đề thi thử MATH211A — K75 CLC')}</div>
      <div class="mp-print-body">${questionsHtml}</div>
      <div class="mp-print-footer">
        <div class="mp-print-end-mark">---------------- HẾT ----------------</div>
        <div class="mp-print-end-note">(Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.)</div>
      </div>
      ${keySectionHtml}
    `;
  }

  function executePrintSheet(examObj, opts) {
    let sheet = $('mpPrintSheet');
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'mpPrintSheet';
      sheet.className = 'mp-print-sheet';
      document.body.appendChild(sheet);
    }
    sheet.innerHTML = buildPrintDocumentHtml(examObj, opts);
    renderMath(sheet);

    const cleanup = () => {
      document.body.classList.remove('is-printing-mp');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup, { once: true });
    document.body.classList.add('is-printing-mp');

    requestAnimationFrame(() => {
      setTimeout(() => {
        try {
          window.print();
        } finally {
          // Fallback cleanup in case afterprint doesn't fire in some environments
          setTimeout(cleanup, 1200);
        }
      }, 180);
    });
  }

  function printExamSheet(examObj, opts) {
    if (!examObj || !Array.isArray(examObj.questions) || !examObj.questions.length) return;
    const canReroll = Boolean(opts && opts.canReroll && typeof opts.onReroll === 'function');
    let currentExam = examObj;
    let includeAnswers = Boolean(opts && opts.includeAnswers);
    let includeRubric = Boolean(opts && opts.includeRubric);

    const oldModal = $('mpPrintModal');
    if (oldModal) oldModal.remove();

    const modal = document.createElement('div');
    modal.id = 'mpPrintModal';
    modal.className = 'mp-print-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Xem trước bản in PDF A4');

    const closeModal = () => {
      document.removeEventListener('keydown', onEsc);
      modal.remove();
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onEsc);

    function renderModalBody() {
      modal.innerHTML = `
        <div class="mp-print-modal-bar">
          <div class="mp-print-modal-opts">
            <strong>Xem trước bản in A4</strong>
            <label class="essay-check" style="margin:0;">
              <input type="checkbox" id="mpPrintChkAns" ${includeAnswers ? 'checked' : ''} />
              Kèm Đáp án &amp; Gợi ý giải
            </label>
            <label class="essay-check" style="margin:0;">
              <input type="checkbox" id="mpPrintChkRubric" ${includeRubric ? 'checked' : ''} />
              Kèm Barem chấm điểm
            </label>
          </div>
          <div class="mp-print-modal-actions">
            ${canReroll ? '<button type="button" class="btn btn-secondary btn-sm" id="mpPrintReroll">Sinh đề khác</button>' : ''}
            <button type="button" class="btn btn-primary btn-sm" id="mpPrintConfirm">In / Lưu PDF A4</button>
            <button type="button" class="btn btn-ghost btn-sm" id="mpPrintClose">Đóng (Esc)</button>
          </div>
        </div>
        <div class="mp-print-modal-scroll">
          <div class="mp-print-paper" id="mpPrintPaperPreview">
            ${buildPrintDocumentHtml(currentExam, { includeAnswers, includeRubric })}
          </div>
        </div>
      `;

      const paperEl = modal.querySelector('#mpPrintPaperPreview');
      renderMath(paperEl);

      modal.querySelector('#mpPrintChkAns').addEventListener('change', (e) => {
        includeAnswers = e.target.checked;
        renderModalBody();
      });
      modal.querySelector('#mpPrintChkRubric').addEventListener('change', (e) => {
        includeRubric = e.target.checked;
        renderModalBody();
      });
      const rerollBtn = modal.querySelector('#mpPrintReroll');
      if (rerollBtn) {
        rerollBtn.addEventListener('click', () => {
          currentExam = opts.onReroll();
          renderModalBody();
        });
      }
      modal.querySelector('#mpPrintConfirm').addEventListener('click', () => {
        executePrintSheet(currentExam, { includeAnswers, includeRubric });
      });
      modal.querySelector('#mpPrintClose').addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.body.appendChild(modal);
    renderModalBody();
  }

  function renderExam() {
    const root = $('essayExamRoot');
    if (!root) return;
    const bank = getBank(activeSubjectId);

    if (examSession) {
      renderActiveExam(root);
      return;
    }

    const pastCardsHtml = bank.pastExams.map((pe) => `
      <label class="essay-past-card ${selectedPastExamId === pe.id ? 'is-selected' : ''}">
        <input type="radio" name="mpPastPick" value="${escapeHtml(pe.id)}" ${selectedPastExamId === pe.id ? 'checked' : ''} />
        <div>
          <div class="essay-past-head">
            <strong>${escapeHtml(pe.title)}</strong>
            <span class="essay-meta-pill">${escapeHtml(pe.term || 'ĐHSP HN')}</span>
          </div>
          <p class="muted" style="font-size:0.85rem;margin:4px 0 0;">${escapeHtml(pe.notes || `${pe.questions.length} câu • ${pe.durationMin || 120} phút`)}</p>
        </div>
      </label>
    `).join('');

    const historyHtml = state.examHistory.length
      ? `<div class="history-list">${state.examHistory.slice(0, 12).map((h) => {
          const dt = new Date(h.date);
          const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
          return `
            <div class="history-item">
              <div>
                <strong>${escapeHtml(h.title)}</strong>
                <div class="history-meta">${dateStr} • ${h.mode === 'past' ? 'Đề thi thật' : 'Sinh chuẩn K75 CLC'}</div>
              </div>
              <div class="history-score">${formatScore(h.score)} / ${formatScore(h.totalPoints || 10)}đ</div>
            </div>
          `;
        }).join('')}</div>`
      : '<div class="empty-state">Chưa có lịch sử tự chấm đề thi nào.</div>';

    root.innerHTML = `
      <div class="panel">
        <div class="section-head">
          <div>
            <h2>Phòng Thi thử Chứng minh chuẩn Ma trận K75 CLC</h2>
            <p class="muted">Hỗ trợ bấm giờ 120 phút, nháp lời giải KaTeX, in đề PDF chuẩn A4 ĐHSP và tự chấm theo Barem 10 điểm.</p>
          </div>
        </div>

        <div class="seg-control" style="margin:14px 0 18px;" role="tablist">
          <button type="button" class="seg-btn ${examModeTab === 'generate' ? 'active' : ''}" id="mpExamTabGen">1 · Sinh đề Ma trận CLC (120p)</button>
          <button type="button" class="seg-btn ${examModeTab === 'past' ? 'active' : ''}" id="mpExamTabPast">2 · Kho Đề thi thật K71–K75 (${bank.pastExams.length} đề)</button>
        </div>

        ${examModeTab === 'generate' ? `
          <div class="essay-setup-box">
            <h3>Cấu trúc đề sinh tự động chuẩn Ma trận cuối kỳ K72–K74 ĐHSP (4 câu · 10,0 điểm · 120 phút)</h3>
            <ul>
              <li><strong>Câu 1 (2,0 điểm) — Nền tảng Ch. I &amp; Số học đồng dư $\mathbb{Z}_n / S_n$:</strong> Quan hệ tương đương, phép toán hai ngôi, ước của $0$, phần tử khả nghịch, phần tử sinh và đồng cấu trên $\mathbb{Z}_n$.</li>
              <li><strong>Câu 2 (3,0 điểm) — Trọng tâm Ch. II (Nhóm tổng hợp):</strong> Nhóm ma trận trong $GL_2(\mathbb{R})$, nhóm $\Omega / \Omega_n$, nhóm $S_n$, nhóm con chuẩn tắc &amp; Định lí đẳng cấu (loại bỏ các bài khởi động ngắn).</li>
              <li><strong>Câu 3 (3,0 điểm) — Trọng tâm Ch. III &amp; V (Vành – Ideal – ED/PID/UFD):</strong> Vành số bậc hai $\mathbb{Z}[i], \mathbb{Z}[\sqrt{d}], \mathbb{Z}[i\sqrt{d}]$, ideal nguyên tố/cực đại, vành thương &amp; chứng minh/bác bỏ vành Euclid.</li>
              <li><strong>Câu 4 (2,0 điểm) — Trọng tâm Ch. VI (Đa thức &amp; Phân loại):</strong> Tiêu chuẩn Eisenstein, phân tích nhân tử trên $\mathbb{Q}[x], \mathbb{R}[x], \mathbb{C}[x]$, ideal cực đại và trường thương $\mathbb{Q}[x]/(p(x))$.</li>
            </ul>
            <p class="muted" style="font-size:0.84rem;margin:10px 0 0;">Rút từ <strong>Kho ${bank.examBank.length || 24} câu thi lớn chuyên biệt</strong> (8–12 câu/slot &rarr; 8.640 tổ hợp đề): 100% câu hỏi đều có <strong>3–4 ý liên hoàn (a)–(d) và tính liên chương</strong> như đề thi thật K72–K74; không bốc bài tập lẻ 1 ý và không có câu ví dụ rời rạc.</p>
            <div class="hero-cta" style="margin-top:16px;">
              <button type="button" class="btn btn-primary" id="mpBtnStartGenExam">Sinh đề chuẩn K72–K74 &amp; Bắt đầu (120 phút)</button>
              <button type="button" class="btn btn-secondary" id="mpBtnGenAndPrint">Sinh đề &amp; In PDF A4 ngay</button>
            </div>
          </div>
        ` : `
          <div class="essay-setup-box">
            <h3>Chọn một đề thi thật K71–K75 đã số hóa chuẩn KaTeX</h3>
            <div class="essay-past-grid">${pastCardsHtml}</div>
            <div class="hero-cta" style="margin-top:16px;">
              <button type="button" class="btn btn-primary" id="mpBtnStartPastExam">Bắt đầu làm đề đã chọn</button>
              <button type="button" class="btn btn-secondary" id="mpBtnPrintPastExam">In PDF A4 đề đã chọn</button>
            </div>
          </div>
        `}
      </div>

      <div class="panel" style="margin-top:18px;">
        <div class="panel-header">
          <h3>Lịch sử Thi thử &amp; Tự chấm Barem</h3>
        </div>
        ${historyHtml}
      </div>
    `;

    $('mpExamTabGen').addEventListener('click', () => { examModeTab = 'generate'; renderExam(); });
    $('mpExamTabPast').addEventListener('click', () => { examModeTab = 'past'; renderExam(); });

    if (examModeTab === 'generate') {
      $('mpBtnStartGenExam').addEventListener('click', () => startExamSession(generateClcExam(bank)));
      $('mpBtnGenAndPrint').addEventListener('click', () => printExamSheet(generateClcExam(bank), { canReroll: true, onReroll: () => generateClcExam(bank) }));
    } else {
      root.querySelectorAll('input[name="mpPastPick"]').forEach((inp) => {
        inp.addEventListener('change', () => { selectedPastExamId = inp.value; renderExam(); });
      });
      $('mpBtnStartPastExam').addEventListener('click', () => {
        const pe = bank.pastExams.find((x) => x.id === selectedPastExamId) || bank.pastExams[0];
        if (pe) startExamSession(Object.assign({ mode: 'past' }, pe));
      });
      $('mpBtnPrintPastExam').addEventListener('click', () => {
        const pe = bank.pastExams.find((x) => x.id === selectedPastExamId) || bank.pastExams[0];
        if (pe) printExamSheet(pe);
      });
    }
    renderMath(root);
  }

  function renderActiveExam(root) {
    const sess = examSession;
    const isSubmitted = Boolean(sess.submitted);
    const totalSelfScore = sess.questions.reduce((acc, q, idx) => acc + Number(sess.scores[q.number || (idx + 1)] || 0), 0);

    root.innerHTML = `
      <div class="panel essay-exam-bar">
        <div>
          <span class="essay-slot-badge is-q1">${sess.mode === 'past' ? 'Đề thi thật ĐHSP' : 'Đề sinh chuẩn K75 CLC'}</span>
          <h3 style="margin:6px 0 0;">${escapeHtml(sess.title)}</h3>
        </div>
        <div class="mp-exam-controls">
          <div class="mp-timer-box ${sess.remainingSec <= 600 && !isSubmitted ? 'is-low' : ''}">
            <span id="mpExamTimerText">${isSubmitted ? 'Đã nộp bài' : formatTimer(sess.remainingSec)}</span>
          </div>
          ${!isSubmitted ? `
            <button type="button" class="btn btn-secondary btn-sm" id="mpExamTogglePause">${sess.paused ? 'Tiếp tục giờ' : 'Tạm dừng'}</button>
            <button type="button" class="btn btn-primary btn-sm" id="mpExamSubmit">Nộp bài &amp; Tự chấm</button>
          ` : `
            <button type="button" class="btn btn-primary btn-sm" id="mpExamSaveHistory">Lưu điểm (${formatScore(totalSelfScore)} / ${formatScore(sess.totalPoints)}đ)</button>
          `}
          <button type="button" class="btn btn-secondary btn-sm" id="mpExamPrint">In PDF A4</button>
          <button type="button" class="btn btn-ghost btn-sm" id="mpExamExit">Thoát đề</button>
        </div>
      </div>

      <div class="mp-exam-q-list">
        ${sess.questions.map((q, qIdx) => {
          const qKey = q.number || (qIdx + 1);
          const qLabel = q.label || `Câu ${qKey}`;
          const ansVal = sess.answers[qKey] || '';
          const curScore = sess.scores[qKey] != null ? sess.scores[qKey] : '';
          return `
            <article class="panel essay-study-card">
              <div class="essay-card-meta">
                <span class="essay-code-chip">${escapeHtml(qLabel)} (${formatScore(q.points)} điểm)</span>
              </div>
              <div class="mp-ex-statement">${formatMathBlock(q.statement)}</div>
              <div class="essay-notes-box" style="margin-top:8px;">
                <label class="essay-box-label">Dàn ý / Lời giải nháp (tự động lưu)</label>
                <textarea class="essay-textarea mp-exam-ans" data-qnum="${qKey}" rows="4" placeholder="Ghi nhanh hướng chứng minh hoặc kết quả tính toán...">${escapeHtml(ansVal)}</textarea>
              </div>
              ${isSubmitted ? `
                <div class="mp-callout is-proof" style="margin-top:10px;">
                  <div class="essay-box-label">Lời giải &amp; Barem chuẩn</div>
                  <div>${formatMathBlock(q.solutionHint || '', { splitLines: true })}</div>
                  ${q.rubric && q.rubric.length ? `
                    <ul class="mp-rubric-list" style="margin-top:8px;">
                      ${q.rubric.map((r) => `<li>${formatRubricLine(r)}</li>`).join('')}
                    </ul>
                  ` : ''}
                  <div class="mp-grade-input-row">
                    <label><strong>Điểm tự chấm ${escapeHtml(qLabel)}</strong> (tối đa ${formatScore(q.points)}đ):</label>
                    <input type="number" class="essay-input mp-score-input" data-qnum="${qKey}" min="0" max="${q.points}" step="0.25" value="${escapeHtml(curScore)}" placeholder="0 - ${q.points}" />
                  </div>
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;

    root.querySelectorAll('.mp-exam-ans').forEach((ta) => {
      ta.addEventListener('input', () => {
        sess.answers[ta.getAttribute('data-qnum')] = ta.value;
        saveSession(activeSubjectId, sess);
      });
    });

    if (!isSubmitted) {
      $('mpExamTogglePause').addEventListener('click', () => {
        sess.paused = !sess.paused;
        saveSession(activeSubjectId, sess);
        if (sess.paused) stopTimer(); else startExamTimer();
        renderExam();
      });
      $('mpExamSubmit').addEventListener('click', () => {
        stopTimer();
        sess.submitted = true;
        saveSession(activeSubjectId, sess);
        renderExam();
      });
    } else {
      root.querySelectorAll('.mp-score-input').forEach((inp) => {
        inp.addEventListener('input', () => {
          const qnum = inp.getAttribute('data-qnum');
          const maxPts = Number(inp.getAttribute('max') || 10);
          let val = parseFloat(inp.value);
          if (isNaN(val)) val = 0;
          val = Math.max(0, Math.min(maxPts, val));
          sess.scores[qnum] = val;
          saveSession(activeSubjectId, sess);
          const total = sess.questions.reduce((acc, q, idx) => acc + Number(sess.scores[q.number || (idx + 1)] || 0), 0);
          const saveBtn = $('mpExamSaveHistory');
          if (saveBtn) saveBtn.textContent = `Lưu điểm (${formatScore(total)} / ${formatScore(sess.totalPoints)}đ)`;
        });
      });

      $('mpExamSaveHistory').addEventListener('click', () => {
        const total = sess.questions.reduce((acc, q, idx) => acc + Number(sess.scores[q.number || (idx + 1)] || 0), 0);
        state.examHistory.unshift({
          id: sess.id,
          title: sess.title,
          mode: sess.mode,
          score: Number(total.toFixed(2)),
          totalPoints: sess.totalPoints,
          date: new Date().toISOString()
        });
        persist();
        examSession = null;
        saveSession(activeSubjectId, null);
        host.showToast(`Đã lưu kết quả ${formatScore(total)}/${formatScore(sess.totalPoints)} điểm vào lịch sử.`);
        renderExam();
      });
    }

    $('mpExamPrint').addEventListener('click', () => printExamSheet(sess));
    $('mpExamExit').addEventListener('click', () => {
      stopTimer();
      examSession = null;
      saveSession(activeSubjectId, null);
      renderExam();
    });

    if (!isSubmitted && !sess.paused) startExamTimer();
    renderMath(root);
  }

  /* ==========================================================
     VIEW 4: REVIEW & STARRED (Across all 5 Pillars)
     ========================================================== */
  function renderReview() {
    const root = $('essayReviewRoot');
    if (!root) return;
    const bank = getBank(activeSubjectId);

    const items = [];
    const pushIf = (pillar, code, ch, id, title, st, isStuck, note) => {
      const starred = isStarred(id);
      const hasNote = Boolean(note && note.trim());
      if (isStuck || st === 'review' || starred || hasNote) {
        items.push({
          pillar,
          code,
          chapter: ch,
          id,
          title,
          isStuck,
          statusLabel: isStuck ? 'Chưa làm được' : (st === 'review' ? 'Cần xem lại' : 'Đánh dấu sao'),
          statusCls: isStuck ? 'is-none' : 'is-frame',
          starred,
          note: note || ''
        });
      }
    };

    bank.concepts.forEach((c, i) => pushIf('concepts', `ĐL ${i + 1}`, c.chapter, c.id, c.title, state.conceptStatus[c.id], false, ''));
    bank.algorithms.forEach((a, i) => pushIf('algorithms', `TT ${i + 1}`, a.chapter, a.id, a.title, state.algoStatus[a.id], false, ''));
    bank.examples.forEach((e, i) => pushIf('examples', `VD ${i + 1}`, e.chapter, e.id, e.title, state.exampleStatus[e.id], false, ''));
    bank.calcExercises.forEach((ex, i) => {
      const st = getExStatus(ex.id);
      pushIf('calc', `Tính ${i + 1}`, ex.chapter, ex.id, ex.title, st, st === 'stuck', state.notes[ex.id]);
    });
    bank.proofExercises.forEach((ex, i) => {
      const st = getExStatus(ex.id);
      pushIf('proof', `CM ${i + 1}`, ex.chapter, ex.id, ex.title, st, st === 'stuck', state.notes[ex.id]);
    });

    const filtered = items.filter((it) => {
      if (reviewFilter === 'stuck') return it.isStuck;
      if (reviewFilter === 'starred') return it.starred;
      if (reviewFilter === 'noted') return Boolean(it.note);
      return true;
    });

    const pillarLabelMap = {
      concepts: '1 · Khái niệm & ĐL',
      algorithms: '2 · Thuật toán',
      examples: '3 · Ví dụ / Phản VD',
      calc: '4 · Tính toán',
      proof: '5 · Chứng minh'
    };

    const rowsHtml = filtered.map((it) => `
      <tr>
        <td><span class="essay-code-chip">${it.code}</span>${it.starred ? ' <span class="essay-star-mini">★</span>' : ''}</td>
        <td>${CHAPTER_META[it.chapter].short}</td>
        <td class="essay-table-title">
          ${formatRichText(it.title)}
          ${it.note ? `<div class="muted" style="font-size:0.82rem;margin-top:3px;">Ghi chú: ${escapeHtml(it.note.slice(0, 90))}${it.note.length > 90 ? '…' : ''}</div>` : ''}
        </td>
        <td><span class="essay-meta-pill">${pillarLabelMap[it.pillar]}</span></td>
        <td><span class="essay-status-pill ${it.statusCls}">${it.statusLabel}</span></td>
        <td class="num"><button type="button" class="btn btn-ghost btn-sm mp-open-rev" data-pillar="${it.pillar}" data-id="${escapeHtml(it.id)}">Ôn ngay →</button></td>
      </tr>
    `).join('');

    root.innerHTML = `
      <div class="section-header">
        <div>
          <h2>Cần ôn &amp; Đánh dấu sao</h2>
          <p class="muted">Gom toàn bộ mục chưa làm được, cần xem lại, gắn sao và có ghi chú trên cả 5 trụ cột ôn thi.</p>
        </div>
        <div class="section-meta muted">${filtered.length} / ${items.length} mục</div>
      </div>

      <div class="panel">
        <div class="seg-control" style="margin-bottom:16px;" role="group" aria-label="Lọc danh sách cần ôn">
          <button type="button" class="seg-btn ${reviewFilter === 'all' ? 'active' : ''}" data-rf="all">Tất cả (${items.length})</button>
          <button type="button" class="seg-btn ${reviewFilter === 'stuck' ? 'active' : ''}" data-rf="stuck">Chưa làm được</button>
          <button type="button" class="seg-btn ${reviewFilter === 'starred' ? 'active' : ''}" data-rf="starred">Đánh dấu sao</button>
          <button type="button" class="seg-btn ${reviewFilter === 'noted' ? 'active' : ''}" data-rf="noted">Có ghi chú</button>
        </div>

        ${filtered.length ? `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Chương</th>
                  <th>Nội dung</th>
                  <th>Trụ cột</th>
                  <th>Trạng thái</th>
                  <th class="num">Thao tác</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        ` : '<div class="empty-state">Danh mục này đang trống. Hãy gắn sao hoặc đánh dấu bài chưa làm được trong 5 tab ôn tập!</div>'}
      </div>
    `;

    root.querySelectorAll('.seg-btn[data-rf]').forEach((btn) => {
      btn.addEventListener('click', () => { reviewFilter = btn.getAttribute('data-rf'); renderReview(); });
    });

    root.querySelectorAll('.mp-open-rev').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-pillar');
        const id = btn.getAttribute('data-id');
        practiceTab = p;
        sharedChapterFilter = 'all';
        sharedSearch = '';
        if (p === 'calc') selectedCalcId = id;
        if (p === 'proof') { proofDiffFilter = 'all'; selectedProofId = id; }
        host.navigateHash(`#/${activeSubjectId}/practice`);
      });
    });

    renderMath(root);
  }

  /* ==========================================================
     KEYBOARD SHORTCUTS (←/→, 1/2/3, R, S on Calc & Proof tabs)
     ========================================================== */
  function handleKeydown(e, view) {
    if (view !== 'practice') return false;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return false;
    const key = e.key.toLowerCase();
    if (practiceTab === 'concepts' || practiceTab === 'algorithms' || practiceTab === 'examples') {
      const curId = practiceTab === 'concepts' ? selectedConceptId : (practiceTab === 'algorithms' ? selectedAlgoId : selectedExampleId);
      if (key === 's' && curId) { toggleStar(curId); renderPractice(); return true; }
      if (key === 'r' && practiceTab === 'examples') {
        const btn = document.querySelector('.mp-exm-toggle');
        if (btn) { btn.click(); return true; }
      }
      if (e.key === 'ArrowLeft') { const b = $('mpRefPrev'); if (b && !b.disabled) { b.click(); return true; } }
      if (e.key === 'ArrowRight') { const b = $('mpRefNext'); if (b && !b.disabled) { b.click(); return true; } }
      return false;
    }

    const curId = practiceTab === 'calc' ? selectedCalcId : selectedProofId;
    if (!curId) return false;

    if (key === '1') { setExStatus(curId, 'stuck'); renderPractice(); return true; }
    if (key === '2') { setExStatus(curId, 'review'); renderPractice(); return true; }
    if (key === '3') { setExStatus(curId, 'mastered'); renderPractice(); return true; }
    if (key === 's') { toggleStar(curId); renderPractice(); return true; }
    if (key === 'r') {
      const btn = $('mpBtnToggleSol');
      if (btn) { btn.click(); return true; }
    }
    if (e.key === 'ArrowLeft') { const b = $('mpExPrev'); if (b && !b.disabled) { b.click(); return true; } }
    if (e.key === 'ArrowRight') { const b = $('mpExNext'); if (b && !b.disabled) { b.click(); return true; } }
    return false;
  }

  window.ZINCATE_MATH_PROOF = {
    initHost,
    activate,
    deactivate,
    renderCurrentView,
    getNavBadgeCount,
    getLobbySummary,
    loadState,
    saveState,
    normalizeState,
    defaultState,
    stopTimer,
    handleKeydown,
    generateClcExam
  };
})();

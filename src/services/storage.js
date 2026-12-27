/* ==========================================================================
   Zincate Storage & Progress Persistence Service
   Per-subject localStorage, session drafts, legacy migration & JSON backup/restore.
   ========================================================================== */
(function () {
  'use strict';

  const { GLOBAL_STORAGE_KEY, MAX_RECENT_EXAM_IDS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { defaultGlobalSettings, defaultSubjectState } = S;
  const dataSvc = () => window.Zincate.Services.data;
  const router = () => window.Zincate.Core.router;
  const app = () => window.Zincate.Core.app;
  const toast = () => window.Zincate.Components.toast;
  const practiceUi = () => window.Zincate.Features.practice.ui;
  const SUBJECTS = dataSvc().SUBJECTS;
  const { isEssaySubject, isMathProofSubject, isCustomEngineSubject, isTrueFalseItem, getItemCommandCount, isItemFullyAnswered, getItemCorrectCommandCount, getSubjectBank } = dataSvc();
  const { announceSR } = window.Zincate.Utils.dom;
  const { shuffle } = window.Zincate.Utils.random;
  const modal = () => window.Zincate.Components.modal;

  function initStorage() {
    migrateLegacyData();
    S.globalSettings = loadGlobalSettings();
  }

  function stateStorageKey(subjectId) {
    return `zincate_quiz_${subjectId}_state_v1`;
  }

  function sessionStorageKey(subjectId) {
    return `zincate_quiz_${subjectId}_session_v1`;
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
      localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(S.globalSettings));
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
    if (!subjectId || S.isPreviewMode) return;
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

  function saveSessionDrafts() {
    if (!S.activeSubjectId || S.isPreviewMode) return;
    try {
      const payload = {
        currentView: ['dashboard', 'practice', 'exam', 'review'].includes(S.currentRouteView) ? S.currentRouteView : 'dashboard',
        savedAt: Date.now(),
        practice: S.practice.active ? {
          active: true,
          items: serializeItems(S.practice.items),
          index: S.practice.index,
          answers: S.practice.answers,
          flagged: Array.from(S.practice.flagged),
          instant: S.practice.instant,
          submitted: S.practice.submitted,
          title: S.practice.title
        } : null,
        exam: S.exam.status !== 'setup' ? {
          status: S.exam.status,
          examCode: S.exam.examCode,
          seed: S.exam.seed,
          items: serializeItems(S.exam.items),
          index: S.exam.index,
          answers: S.exam.answers,
          flagged: Array.from(S.exam.flagged),
          durationSec: S.exam.durationSec,
          remainingSec: S.exam.remainingSec,
          startedAt: S.exam.startedAt,
          reviewFilter: S.exam.reviewFilter,
          lastResult: S.exam.lastResult
        } : null
      };
      localStorage.setItem(sessionStorageKey(S.activeSubjectId), JSON.stringify(payload));
    } catch (e) {
      console.warn('Could not save active session draft', e);
    }
  }

  function restoreSessionDrafts(subjectId, bank) {
    S.resetRuntimeSessions();
    const parsed = loadSubjectSessionRaw(subjectId);
    if (!parsed || typeof parsed !== 'object') return;

    if (parsed.practice && parsed.practice.active) {
      const items = deserializeItems(parsed.practice.items, bank);
      if (items.length > 0) {
        S.practice.active = true;
        S.practice.items = items;
        S.practice.index = Math.min(Math.max(0, parsed.practice.index || 0), items.length - 1);
        S.practice.answers = parsed.practice.answers || {};
        S.practice.flagged = new Set(Array.isArray(parsed.practice.flagged) ? parsed.practice.flagged : []);
        S.practice.instant = Boolean(parsed.practice.instant);
        S.practice.submitted = Boolean(parsed.practice.submitted);
        S.practice.title = parsed.practice.title || 'Phiên luyện tập';
      }
    }

    if (parsed.exam && (parsed.exam.status === 'active' || parsed.exam.status === 'result')) {
      const items = deserializeItems(parsed.exam.items, bank);
      if (items.length > 0) {
        S.exam.status = parsed.exam.status;
        S.exam.examCode = parsed.exam.examCode || null;
        S.exam.seed = typeof parsed.exam.seed === 'number' ? parsed.exam.seed : null;
        S.exam.items = items;
        S.exam.index = Math.min(Math.max(0, parsed.exam.index || 0), items.length - 1);
        S.exam.answers = parsed.exam.answers || {};
        S.exam.flagged = new Set(Array.isArray(parsed.exam.flagged) ? parsed.exam.flagged : []);
        S.exam.durationSec = Number(parsed.exam.durationSec) || 0;
        S.exam.remainingSec = typeof parsed.exam.remainingSec === 'number' ? parsed.exam.remainingSec : S.exam.durationSec;
        S.exam.startedAt = parsed.exam.startedAt || Date.now();
        S.exam.reviewFilter = parsed.exam.reviewFilter || 'all';
        S.exam.lastResult = parsed.exam.lastResult || null;
      }
    }
  }


  function recordAnswer(item, answerVal) {
    if (S.isPreviewMode || !S.activeSubjectId) return;
    const q = item.q;
    const prev = S.subjectState.progress[q.id] || { attempts: 0, wrongCount: 0 };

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

      S.subjectState.progress[q.id] = {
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
        if (!S.subjectState.wrongPool.includes(q.id)) S.subjectState.wrongPool.push(q.id);
      } else {
        const idx = S.subjectState.wrongPool.indexOf(q.id);
        if (idx !== -1) S.subjectState.wrongPool.splice(idx, 1);
      }
    } else {
      if (typeof answerVal !== 'number') return;
      const isCorrect = answerVal === item.correctIdx;
      const origChoice = item.optOrder[answerVal];

      const prevOptCounts = Array.isArray(prev.optionCounts) && prev.optionCounts.length === 4
        ? [...prev.optionCounts]
        : [0, 0, 0, 0];
      if (origChoice >= 0 && origChoice < 4) prevOptCounts[origChoice] += 1;

      S.subjectState.progress[q.id] = {
        lastChoiceOrig: origChoice,
        isCorrect,
        attempts: prev.attempts + 1,
        correctCount: (prev.correctCount || 0) + (isCorrect ? 1 : 0),
        wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
        optionCounts: prevOptCounts,
        updatedAt: Date.now()
      };

      if (!isCorrect) {
        if (!S.subjectState.wrongPool.includes(q.id)) S.subjectState.wrongPool.push(q.id);
      } else {
        const idx = S.subjectState.wrongPool.indexOf(q.id);
        if (idx !== -1) S.subjectState.wrongPool.splice(idx, 1);
      }
    }

    saveSubjectState(S.activeSubjectId, S.subjectState);
    if (router()) router().updateNavBadge();
  }

  function toggleStar(qId) {
    if (S.isPreviewMode || !S.activeSubjectId) return;
    const idx = S.subjectState.starred.indexOf(qId);
    if (idx === -1) {
      S.subjectState.starred.push(qId);
      toast().showToast('Đã thêm vào danh sách câu đánh dấu sao');
      announceSR('Đã đánh dấu sao câu hỏi');
    } else {
      S.subjectState.starred.splice(idx, 1);
      toast().showToast('Đã bỏ đánh dấu sao');
      announceSR('Đã bỏ đánh dấu sao câu hỏi');
    }
    saveSubjectState(S.activeSubjectId, S.subjectState);
    if (router()) router().updateNavBadge();
  }

  function isStarred(qId) {
    return S.subjectState.starred.includes(qId);
  }


  function exportProgressJson() {
    if (S.activeSubjectId && !S.isPreviewMode && !isCustomEngineSubject(S.activeSubject)) {
      saveSubjectState(S.activeSubjectId, S.subjectState);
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
    const themeMgr = window.ZINCATE_THEME || null;
    let themePack = null;
    let atmosphereMode = null;
    try {
      themePack = (themeMgr && typeof themeMgr.getPack === 'function')
        ? themeMgr.getPack()
        : localStorage.getItem('zincate_theme_pack_v1');
      atmosphereMode = (themeMgr && typeof themeMgr.getMode === 'function')
        ? themeMgr.getMode()
        : localStorage.getItem('zincate_atmosphere_mode_v1');
    } catch { /* ignore storage errors */ }

    const globalExport = {
      ...S.globalSettings,
      ...(themePack === 'atmosphere' || themePack === 'xmas' ? { themePack } : {}),
      ...(atmosphereMode === 'full' || atmosphereMode === 'static' || atmosphereMode === 'off' ? { atmosphereMode } : {})
    };

    const payload = {
      format: 'zincate-multi-quiz-v2',
      author: 'Zincate',
      exportedAt: new Date().toISOString(),
      global: globalExport,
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
    toast().showToast('Đã xuất tệp sao lưu toàn bộ môn học (.json)!');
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
            S.globalSettings = {
              theme: parsed.global.theme === 'dark' ? 'dark' : 'light',
              fontScale: typeof parsed.global.fontScale === 'number' ? parsed.global.fontScale : 1,
              readingLayout: parsed.global.readingLayout === 'vertical' ? 'vertical' : 'split'
            };
            saveGlobalSettings();

            const nextPack = (parsed.global.themePack === 'atmosphere' || parsed.global.themePack === 'xmas')
              ? parsed.global.themePack
              : null;
            const nextMode = (parsed.global.atmosphereMode === 'full' || parsed.global.atmosphereMode === 'static' || parsed.global.atmosphereMode === 'off')
              ? parsed.global.atmosphereMode
              : null;
            if (nextPack || nextMode) {
              const tm = window.ZINCATE_THEME || null;
              if (tm && typeof tm.applySelection === 'function') {
                tm.applySelection(
                  nextPack || (typeof tm.getPack === 'function' ? tm.getPack() : 'atmosphere'),
                  nextMode || (typeof tm.getMode === 'function' ? tm.getMode() : 'full'),
                  true
                );
              } else {
                try {
                  if (nextPack) localStorage.setItem('zincate_theme_pack_v1', nextPack);
                  if (nextMode) localStorage.setItem('zincate_atmosphere_mode_v1', nextMode);
                } catch { /* ignore storage errors */ }
              }
            }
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
            app().applyTheme(parsed.settings.theme || 'light');
            if (typeof parsed.settings.fontScale === 'number') app().applyFontScale(parsed.settings.fontScale);
          }
        } else {
          throw new Error('Invalid format');
        }

        if (S.activeSubjectId) {
          if (isEssaySubject(S.activeSubject) && window.ZINCATE_ESSAY) {
            window.ZINCATE_ESSAY.activate(S.activeSubject);
          } else if (isMathProofSubject(S.activeSubject) && window.ZINCATE_MATH_PROOF) {
            window.ZINCATE_MATH_PROOF.activate(S.activeSubject);
          } else {
            S.subjectState = loadSubjectState(S.activeSubjectId);
          }
          router().updateNavBadge();
        }
        app().applyTheme(S.globalSettings.theme);
        app().applyFontScale(S.globalSettings.fontScale);
        router().handleHashChange();
        modal().closeModal('backupModal');
        toast().showToast('Đã khôi phục tiến độ học tập thành công!');
      } catch {
        toast().showToast('Tệp JSON không hợp lệ hoặc bị hỏng!');
      }
    };
    reader.readAsText(file);
  }


  window.Zincate.register('Services.storage', {
    initStorage,
    stateStorageKey,
    sessionStorageKey,
    loadGlobalSettings,
    saveGlobalSettings,
    normalizeSubjectStateObj,
    migrateLegacyData,
    loadSubjectState,
    saveSubjectState,
    loadSubjectSessionRaw,
    serializeItems,
    deserializeItems,
    saveSessionDrafts,
    restoreSessionDrafts,
    recordAnswer,
    toggleStar,
    isStarred,
    exportProgressJson,
    importProgressJson
  });
})();

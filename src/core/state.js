/* ==========================================================================
   Zincate Centralized Runtime State
   Single source of truth for active subject, view, sessions, and UI state.
   IMPORTANT: Always access mutable primitive fields through Zincate.State.<field>.
   ========================================================================== */
(function () {
  'use strict';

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

  const State = {
    globalSettings: defaultGlobalSettings(),
    currentRouteView: 'subjects', // 'subjects' | 'dashboard' | 'practice' | 'exam' | 'review' | 'preview'
    activeSubjectId: null,
    activeSubject: null,
    activeBank: null, // { topics, topicMap, allQuestions, qMap, clusterMap }
    subjectState: defaultSubjectState(),
    isPreviewMode: false,

    practice: {
      active: false,
      items: [],
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: true,
      submitted: false,
      title: 'Phiên luyện tập'
    },

    exam: {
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
    },

    preview: {
      subjectId: null,
      subject: null,
      mode: 'instant', // 'instant' | 'exam'
      submitted: false,
      items: [],
      clusters: [],
      activeClusterId: null,
      index: 0,
      answers: {}
    },

    ui: {
      reviewTab: 'wrong',
      lobbyFilter: 'all',
      expandedSyllabus: new Set(),
      pendingSubmitAction: null,
      pendingConfirmAction: null,
      activeModalId: null,
      lastFocusedElement: null,
      mobilePassageCollapsed: false
    },

    router: {
      suppressHashCount: 0,
      suppressNextHashTransition: false,
      hasInitializedRoute: false
    },

    defaultGlobalSettings,
    defaultSubjectState,

    resetRuntimeSessions() {
      State.practice.active = false;
      State.practice.items = [];
      State.practice.index = 0;
      State.practice.answers = {};
      State.practice.flagged = new Set();
      State.practice.instant = true;
      State.practice.submitted = false;
      State.practice.title = 'Phiên luyện tập';

      if (State.exam.timerId) {
        clearInterval(State.exam.timerId);
        State.exam.timerId = null;
      }
      const defaultDurMin = (State.activeSubject && State.activeSubject.examConfig && Number(State.activeSubject.examConfig.durationMin)) || 60;
      State.exam.status = 'setup';
      State.exam.examCode = null;
      State.exam.seed = null;
      State.exam.items = [];
      State.exam.index = 0;
      State.exam.answers = {};
      State.exam.flagged = new Set();
      State.exam.durationSec = defaultDurMin * 60;
      State.exam.remainingSec = defaultDurMin * 60;
      State.exam.startedAt = null;
      State.exam.reviewFilter = 'all';
      State.exam.lastResult = null;
    }
  };

  window.Zincate.register('State', State);
})();

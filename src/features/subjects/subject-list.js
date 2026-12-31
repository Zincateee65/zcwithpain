/* ==========================================================================
   Zincate Feature — Subject Hub (Lobby)
   Renders the multi-subject library grid, KPI strip, and group filter.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.Zincate.State;
  const { $, el, createSvgIcon } = window.Zincate.Utils.dom;
  const { formatScore, formatTime } = window.Zincate.Utils.format;
  const { SUBJECTS, isEssaySubject, isMathProofSubject, isCustomEngineSubject, isSubjectReady, getSubjectBank } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;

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
    const sess = storage().loadSubjectSessionRaw(subjectId);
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
    const subjectCache = new Map();

    SUBJECTS.forEach((subj) => {
      const ready = isSubjectReady(subj);
      if (ready) readyCount++;
      else soonCount++;

      if (isEssaySubject(subj) && window.ZINCATE_ESSAY) {
        const es = window.ZINCATE_ESSAY.getLobbySummary(subj.id);
        totalBankQuestions += es.theoryTotal + es.q4Total;
        totalAnswered += es.masteredCount + es.q4DoneCount;
        const draft = ready && es.draftLabel ? { kind: 'exam', route: `#/${subj.id}/exam`, label: es.draftLabel } : null;
        if (es.draftLabel) activeDrafts++;
        subjectCache.set(subj.id, { ready, essayMode: true, mathProofMode: false, customMode: true, essaySum: es, mpSum: null, bank: null, bankCount: 0, subjState: null, draft });
        return;
      }
      if (isMathProofSubject(subj) && window.ZINCATE_MATH_PROOF) {
        const ms = window.ZINCATE_MATH_PROOF.getLobbySummary(subj.id);
        totalBankQuestions += ms.totalItems;
        totalAnswered += ms.masteredEx + ms.masteredConcepts;
        const draft = ready && ms.draftLabel ? { kind: 'exam', route: `#/${subj.id}/exam`, label: ms.draftLabel } : null;
        if (ms.draftLabel) activeDrafts++;
        subjectCache.set(subj.id, { ready, essayMode: false, mathProofMode: true, customMode: true, essaySum: null, mpSum: ms, bank: null, bankCount: 0, subjState: null, draft });
        return;
      }
      const bank = getSubjectBank(subj.id);
      const bankCount = bank
        ? bank.allQuestions.length
        : ((subj.bankSummary && subj.bankSummary.totalQuestions) || 0);
      totalBankQuestions += bankCount;

      const subjState = storage().loadSubjectState(subj.id);
      if (bank) {
        totalAnswered += Object.keys(subjState.progress).filter((id) => bank.qMap.has(id)).length;
      } else {
        totalAnswered += Math.min(bankCount, Object.keys(subjState.progress || {}).length);
      }
      const draft = getSubjectSessionSummary(subj.id);
      if (draft) activeDrafts++;
      subjectCache.set(subj.id, { ready, essayMode: false, mathProofMode: false, customMode: false, essaySum: null, mpSum: null, bank, bankCount, subjState, draft: ready ? draft : null });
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
        const isAct = b.dataset.lfilter === S.ui.lobbyFilter;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-pressed', String(isAct));
      });
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncSegmentedIndicator === 'function') {
        window.ZINCATE_MOTION.syncSegmentedIndicator(filterGroup, { instant: !(opts && opts.fromFilter) });
      }
    }

    const visibleSubjects = SUBJECTS.filter((subj) => {
      if (S.ui.lobbyFilter === 'major') return isMajorSubject(subj);
      if (S.ui.lobbyFilter === 'general') return !isMajorSubject(subj);
      return true;
    });

    const grid = $('subjectsGrid');
    grid.textContent = '';

    visibleSubjects.forEach((subj) => {
      const cached = subjectCache.get(subj.id);
      const { ready, essayMode, mathProofMode, customMode, essaySum, mpSum, bank, bankCount, subjState, draft } = cached;
      const cfg = subj.examConfig;

      const card = el('article', 'subject-card');
      card.style.setProperty('--subject-accent', subj.accentVar || subj.accent);
      if (ready && window.Zincate.Services.data && typeof window.Zincate.Services.data.ensureSubjectDataLoaded === 'function') {
        card.addEventListener('pointerenter', () => {
          window.Zincate.Services.data.ensureSubjectDataLoaded(subj.id).catch(() => {});
        }, { once: true });
      }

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
        fill.style.setProperty('--progress-accent', subj.accentVar || subj.accent);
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
        fill.style.setProperty('--progress-accent', subj.accentVar || subj.accent);
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

      // Ready Subject: Draft Banner + Progress Meter
      if (ready && !customMode) {
        const done = bank
          ? Object.keys(subjState.progress).filter((id) => bank.qMap.has(id)).length
          : Math.min(bankCount, Object.keys(subjState.progress || {}).length);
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
        fill.style.setProperty('--progress-accent', subj.accentVar || subj.accent);
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

      // Syllabus Index List (with collapsible disclosure for >3 chapters)
      const sylBlock = el('div', 'syllabus-block');
      const isExpanded = S.ui.expandedSyllabus.has(subj.id);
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
          if (S.ui.expandedSyllabus.has(subj.id)) S.ui.expandedSyllabus.delete(subj.id);
          else S.ui.expandedSyllabus.add(subj.id);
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
          router().navigateHash(draft ? draft.route : `#/${subj.id}`);
        });
        row.appendChild(mainBtn);

        const quickBtn = el('button', 'btn btn-secondary', draft ? 'Tổng quan' : 'Thi thử');
        quickBtn.type = 'button';
        quickBtn.addEventListener('click', () => {
          router().navigateHash(draft ? `#/${subj.id}` : `#/${subj.id}/exam`);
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
          demoBtn.addEventListener('click', () => router().navigateHash(`#/preview/${subj.id}`));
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


  window.Zincate.register('Features.subjects.list', {
    getSubjectIcon,
    getSubjectSessionSummary,
    renderSubjectsLobby
  });
})();

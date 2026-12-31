/* ==========================================================================
   Zincate Feature — Subject Hub (Lobby)
   Renders the multi-subject library grid, KPI strip, and group filter.
   100% metadata-driven via catalog.json & SubjectEngine Plugin Registry.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.Zincate.State;
  const { $, el, createSvgIcon } = window.Zincate.Utils.dom;
  const dataSvc = () => window.Zincate.Services.data;
  const registry = () => window.Zincate.Core.engineRegistry;
  const router = () => window.Zincate.Core.router;

  function getSubjectIcon(iconKey) {
    if (iconKey === 'assessment') {
      return createSvgIcon([
        'M4.5 5.5h11M4.5 10h11M4.5 14.5h6',
        'M13 14.5l1.8 1.8 3.2-3.4'
      ], 18);
    }
    if (iconKey === 'book') {
      return createSvgIcon([
        'M2.5 4.5c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.2c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.5z',
        'M10 6.6v11'
      ], 18);
    }
    if (iconKey === 'star') {
      return createSvgIcon([
        'M10 2.6l2.1 4.4 4.8.7-3.5 3.4.8 4.8L10 13.6l-4.2 2.3.8-4.8-3.5-3.4 4.8-.7L10 2.6z'
      ], 18);
    }
    if (iconKey === 'algebra') {
      return createSvgIcon([
        'M4 4h12v12H4z',
        'M7 13l3-6 3 6',
        'M8 11h4'
      ], 18);
    }
    if (iconKey === 'pen') {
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
    const subj = dataSvc().getSubjectById(subjectId);
    if (!subj) return null;
    return registry().getEngineForSubject(subj).getLobbySummary(subj).draft;
  }

  function renderSubjectsLobby(opts) {
    const subjects = dataSvc().getSubjects();
    let readyCount = 0;
    let totalBankQuestions = 0;
    let totalAnswered = 0;
    let activeDrafts = 0;
    const summaryCache = new Map();

    subjects.forEach((subj) => {
      const ready = dataSvc().isSubjectReady(subj);
      if (ready) readyCount++;
      const summary = registry().getEngineForSubject(subj).getLobbySummary(subj);
      totalBankQuestions += summary.totalItems;
      totalAnswered += summary.completedItems;
      if (summary.draft) activeDrafts++;
      summaryCache.set(subj.id, { ready, summary });
    });

    const statsEl = $('lobbyStats');
    statsEl.textContent = '';
    const lobbyTiles = [
      { label: 'Học phần sẵn sàng', val: `${readyCount} / ${subjects.length}`, color: 'var(--success)' },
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

    const isMajorSubject = (subj) => subj.group === 'major';
    const majorCount = subjects.filter(isMajorSubject).length;
    const generalCount = subjects.length - majorCount;

    const filterGroup = $('lobbyStatusFilter');
    if (filterGroup) {
      const allBtn = filterGroup.querySelector('[data-lfilter="all"]');
      const generalBtn = filterGroup.querySelector('[data-lfilter="general"]');
      const majorBtn = filterGroup.querySelector('[data-lfilter="major"]');
      if (allBtn) allBtn.textContent = `Tất cả (${subjects.length})`;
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

    const visibleSubjects = subjects.filter((subj) => {
      if (S.ui.lobbyFilter === 'major') return isMajorSubject(subj);
      if (S.ui.lobbyFilter === 'general') return !isMajorSubject(subj);
      return true;
    });

    const grid = $('subjectsGrid');
    grid.textContent = '';

    visibleSubjects.forEach((subj) => {
      const cached = summaryCache.get(subj.id);
      const { ready, summary } = cached;
      const draft = ready ? summary.draft : null;
      const cfg = subj.examConfig;

      const card = el('article', 'subject-card');
      card.style.setProperty('--subject-accent', subj.accentVar || subj.accent || 'var(--primary)');
      if (ready && typeof dataSvc().ensureSubjectDataLoaded === 'function') {
        card.addEventListener('pointerenter', () => {
          dataSvc().ensureSubjectDataLoaded(subj.id).catch(() => {});
        }, { once: true });
      }

      const head = el('div', 'subject-card-head');
      const headLeft = el('div', 'subject-head-left');
      const iconBox = el('span', 'subject-icon-badge');
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.appendChild(getSubjectIcon(subj.icon));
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

      card.appendChild(el('h3', 'subject-title', subj.title));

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

      if (ready) {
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
        metrics.appendChild(el('span', '', summary.progressLabel));
        metrics.appendChild(el('span', '', summary.metaLabel));
        progWrap.appendChild(metrics);

        const track = el('div', 'progress-track');
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', `Tiến độ học phần ${subj.code}`);
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(summary.progressMax));
        track.setAttribute('aria-valuenow', String(summary.progressCurrent));
        const fill = el('div', 'progress-fill');
        fill.style.width = `${summary.progressPct}%`;
        fill.style.setProperty('--progress-accent', subj.accentVar || subj.accent || 'var(--primary)');
        track.appendChild(fill);
        progWrap.appendChild(track);
        card.appendChild(progWrap);
      }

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
        const hasPreview = dataSvc().hasPreviewSamples(subj.id);
        if (hasPreview) {
          const demoBtn = el('button', 'btn btn-primary btn-block');
          demoBtn.type = 'button';
          demoBtn.appendChild(createSvgIcon([
            'M2.5 10s2.8-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.8 4.5-7.5 4.5S2.5 10 2.5 10z',
            'M10 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'
          ], 16));
          demoBtn.appendChild(document.createTextNode('Xem trước giao diện (Demo) →'));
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

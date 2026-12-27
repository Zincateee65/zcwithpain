/* ==========================================================================
   Zincate Seasonal Effects — Interactive Widgets (Countdown, Ornaments, Progress Tree, Gift Box & Mode Menu)
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var C = NS.config;
  var H = NS.helpers;
  var svgEl = H.svgEl;
  var announce = H.announce;
  var getActiveSubjectId = H.getActiveSubjectId;
  var getActiveViewId = H.getActiveViewId;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isInAppReducedMotion = H.isInAppReducedMotion;
  var EXAM_SCHEDULE = C.EXAM_SCHEDULE;
  var MODE_META = C.MODE_META;
  var ORNAMENT_BY_CODE = C.ORNAMENT_BY_CODE;

  function computeExamCountdown() {
    var now = Date.now();
    var nextIdx = -1;
    var activeIdx = -1;
    for (var i = 0; i < EXAM_SCHEDULE.length; i++) {
      var sMs = Date.parse(EXAM_SCHEDULE[i].start);
      var eMs = Date.parse(EXAM_SCHEDULE[i].end);
      if (now >= sMs && now <= eMs) {
        activeIdx = i;
        break;
      }
      if (now < sMs && nextIdx === -1) {
        nextIdx = i;
      }
    }

    var pillText = '';
    if (activeIdx !== -1) {
      var ae = EXAM_SCHEDULE[activeIdx];
      pillText = 'Đang thi: ' + ae.name + ' (' + ae.displayTime + ')';
    } else if (nextIdx !== -1) {
      var ne = EXAM_SCHEDULE[nextIdx];
      var diffMs = Date.parse(ne.start) - now;
      var totalMin = Math.max(0, Math.floor(diffMs / 60000));
      var days = Math.floor(totalMin / 1440);
      var hours = Math.floor((totalMin % 1440) / 60);
      var mins = totalMin % 60;
      var prefix = days > 0
        ? ('Còn ' + days + ' ngày ' + hours + ' giờ')
        : ('Còn ' + hours + ' giờ ' + mins + ' phút');
      pillText = prefix + ' • ' + ne.name + ' (' + ne.displayTime + ')';
    } else {
      pillText = 'Đã hoàn thành 7 môn thi! Chúc mừng năm mới 2027!';
    }

    return { pillText: pillText, activeIdx: activeIdx, nextIdx: nextIdx, now: now };
  }

  function renderExamCountdown() {
    var textEl = document.getElementById('xmasExamCountdownText');
    var listEl = document.getElementById('xmasScheduleList');
    if (!textEl && !listEl) return;

    var info = computeExamCountdown();
    if (textEl) textEl.textContent = info.pillText;

    if (listEl) {
      var doneFlags = [];
      for (var d = 0; d < EXAM_SCHEDULE.length; d++) {
        doneFlags.push(info.now > Date.parse(EXAM_SCHEDULE[d].end) ? '1' : '0');
      }
      var sig = info.activeIdx + '|' + info.nextIdx + '|' + doneFlags.join('');
      if (listEl.dataset.scheduleSig !== sig || listEl.children.length === 0) {
        listEl.dataset.scheduleSig = sig;
        listEl.textContent = '';
        for (var i = 0; i < EXAM_SCHEDULE.length; i++) {
          var ex = EXAM_SCHEDULE[i];
          var eMs = Date.parse(ex.end);
          var isDone = info.now > eMs;
          var isActive = i === info.activeIdx;
          var isNext = i === info.nextIdx;

          var li = document.createElement('li');
          li.className = 'xmas-schedule-item' + (isNext || isActive ? ' is-next' : '') + (isDone ? ' is-done' : '');

          var infoDiv = document.createElement('div');
          infoDiv.className = 'xmas-schedule-info';

          var nameSpan = document.createElement('span');
          nameSpan.className = 'xmas-schedule-name';
          if (ex.subjectId) {
            var a = document.createElement('a');
            a.href = '#/' + ex.subjectId;
            a.textContent = ex.name;
            (function (subjRoute) {
              a.addEventListener('click', function (ev) {
                if (window.ZINCATE_ROUTER && typeof window.ZINCATE_ROUTER.navigateHash === 'function') {
                  ev.preventDefault();
                  window.ZINCATE_ROUTER.navigateHash(subjRoute);
                }
              });
            })('#/' + ex.subjectId);
            nameSpan.appendChild(a);
          } else {
            nameSpan.textContent = ex.name;
          }
          var timeSpan = document.createElement('span');
          timeSpan.className = 'xmas-schedule-time';
          timeSpan.textContent = ex.displayTime;

          infoDiv.appendChild(nameSpan);
          infoDiv.appendChild(timeSpan);

          var badge = document.createElement('span');
          badge.className = 'xmas-schedule-badge';
          if (isDone) badge.textContent = 'Đã thi';
          else if (isActive) badge.textContent = 'Đang thi';
          else if (isNext) badge.textContent = 'Môn tiếp theo';
          else {
            var dLeft = Math.max(0, Math.ceil((Date.parse(ex.start) - info.now) / 86400000));
            badge.textContent = 'Còn ' + dLeft + ' ngày';
          }

          li.appendChild(infoDiv);
          li.appendChild(badge);
          listEl.appendChild(li);
        }
      }
    }
  }

  function injectHeroPanorama() {
    if (document.getElementById('xmasHeroPanorama')) {
      S.heroPanoramaEl = document.getElementById('xmasHeroPanorama');
      S.heroLightSvgEl = document.getElementById('xmasHeroSvgLight');
      S.heroDarkSvgEl = document.getElementById('xmasHeroSvgDark');
      renderExamCountdown();
      NS.scenes.syncHeroViewBox();
      return;
    }

    var masthead = document.querySelector('#view-subjects .lobby-masthead');
    if (!masthead) return;
    var kpiStrip = document.getElementById('lobbyStats');

    var container = document.createElement('div');
    container.id = 'xmasHeroPanorama';

    var panorama = document.createElement('div');
    panorama.className = 'xmas-hero-panorama';
    S.heroLightSvgEl = NS.scenes.createLightHeroSvg();
    S.heroDarkSvgEl = NS.scenes.createDarkHeroSvg();
    panorama.appendChild(S.heroLightSvgEl);
    panorama.appendChild(S.heroDarkSvgEl);

    var copy = document.createElement('div');
    copy.className = 'xmas-hero-copy';

    var eyebrow = document.createElement('div');
    eyebrow.className = 'xmas-hero-eyebrow';
    eyebrow.textContent = 'Thư viện ôn tập đa môn học • Zincate Edition';

    var h1 = document.createElement('h1');
    h1.className = 'xmas-hero-greeting';
    h1.textContent = 'Một học kì toàn A!';

    var sub = document.createElement('p');
    sub.className = 'xmas-hero-sub';
    sub.textContent = 'Chọn học phần để luyện tập & thi thử chuẩn ma trận — chúc mùa thi kết thúc học phần thật vững vàng.';

    var cdWrap = document.createElement('div');
    cdWrap.className = 'xmas-exam-countdown';

    var cdRow = document.createElement('div');
    cdRow.className = 'xmas-countdown-row';

    var pill = document.createElement('div');
    pill.className = 'xmas-countdown-pill';
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-live', 'polite');

    var calSvg = svgEl('svg', {
      viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none',
      stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round',
      'stroke-linejoin': 'round', 'aria-hidden': 'true'
    });
    calSvg.appendChild(svgEl('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }));
    calSvg.appendChild(svgEl('line', { x1: '16', y1: '2', x2: '16', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '8', y1: '2', x2: '8', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '3', y1: '10', x2: '21', y2: '10' }));

    var cdText = document.createElement('span');
    cdText.id = 'xmasExamCountdownText';
    pill.appendChild(calSvg);
    pill.appendChild(cdText);

    var toggleSched = document.createElement('button');
    toggleSched.type = 'button';
    toggleSched.id = 'xmasScheduleToggle';
    toggleSched.className = 'xmas-schedule-toggle';
    toggleSched.setAttribute('aria-expanded', 'false');
    toggleSched.setAttribute('aria-controls', 'xmasScheduleDrawer');

    var toggleSchedLabel = document.createElement('span');
    toggleSchedLabel.className = 'xmas-schedule-toggle-label';
    toggleSchedLabel.textContent = 'Lịch thi (7 môn)';

    var toggleSchedChevron = svgEl('svg', {
      'class': 'xmas-schedule-chevron',
      viewBox: '0 0 16 16',
      width: '14',
      height: '14',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    toggleSchedChevron.appendChild(svgEl('path', { d: 'M4 6l4 4 4-4' }));

    toggleSched.appendChild(toggleSchedLabel);
    toggleSched.appendChild(toggleSchedChevron);

    cdRow.appendChild(pill);
    cdRow.appendChild(toggleSched);
    cdWrap.appendChild(cdRow);

    copy.appendChild(eyebrow);
    copy.appendChild(h1);
    copy.appendChild(sub);
    copy.appendChild(cdWrap);
    panorama.appendChild(copy);

    var drawer = document.createElement('div');
    drawer.id = 'xmasScheduleDrawer';
    drawer.className = 'xmas-schedule-drawer';
    drawer.hidden = true;

    var dHead = document.createElement('div');
    dHead.className = 'xmas-schedule-head';
    var dTitle = document.createElement('strong');
    dTitle.textContent = 'Lịch thi kết thúc học phần';
    var dClose = document.createElement('button');
    dClose.type = 'button';
    dClose.className = 'btn btn-ghost btn-sm';
    dClose.textContent = 'Thu gọn';
    function setScheduleDrawerOpen(nextOpen, returnFocus) {
      toggleSched.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      toggleSchedLabel.textContent = nextOpen ? 'Ẩn lịch thi' : 'Lịch thi (7 môn)';
      var motion = window.ZINCATE_MOTION;
      if (nextOpen) {
        if (motion && typeof motion.openDropdown === 'function') motion.openDropdown(drawer);
        else {
          drawer.classList.remove('is-closing');
          drawer.hidden = false;
          drawer.classList.add('is-open');
        }
      } else {
        if (motion && typeof motion.closeDropdown === 'function') {
          motion.closeDropdown(drawer, function () {
            if (returnFocus) toggleSched.focus();
          });
        } else {
          drawer.classList.remove('is-open', 'is-closing');
          drawer.hidden = true;
          if (returnFocus) toggleSched.focus();
        }
      }
    }

    dClose.addEventListener('click', function () {
      setScheduleDrawerOpen(false, true);
    });
    dHead.appendChild(dTitle);
    dHead.appendChild(dClose);

    var list = document.createElement('ul');
    list.id = 'xmasScheduleList';
    list.className = 'xmas-schedule-list';

    drawer.appendChild(dHead);
    drawer.appendChild(list);

    toggleSched.addEventListener('click', function () {
      var isOpen = toggleSched.getAttribute('aria-expanded') === 'true';
      setScheduleDrawerOpen(!isOpen, false);
    });

    container.appendChild(panorama);
    container.appendChild(drawer);

    if (kpiStrip && kpiStrip.parentNode === masthead) {
      masthead.insertBefore(container, kpiStrip);
    } else {
      masthead.insertBefore(container, masthead.firstChild);
    }
    S.heroPanoramaEl = container;
    NS.scenes.syncHeroViewBox();
    renderExamCountdown();
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.initHeroAmbient === 'function') {
      window.ZINCATE_MOTION.initHeroAmbient();
    }
  }

  /* ----------------------------------------------------------------------
     5. SUBJECT CARD SNOW CAPS (NON-DISTORTING PATTERN) & 6 HANGING ORNAMENTS
     ---------------------------------------------------------------------- */
  var _xmasSnowCapSeq = 0;
  function createCardSnowCapSvg() {
    var patId = 'xmasCardSnowPat_' + (++_xmasSnowCapSeq);
    var svg = svgEl('svg', {
      'class': 'xmas-card-snow',
      width: '100%',
      height: '22',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var defs = svgEl('defs');
    var pat = svgEl('pattern', {
      id: patId,
      width: '220',
      height: '22',
      patternUnits: 'userSpaceOnUse'
    });
    pat.appendChild(svgEl('path', {
      d: 'M0 12 C24 4 46 6 70 10 C96 14 120 3 148 7 C174 11 198 4 220 12 L220 16 C204 16 196 20 182 20 C166 20 158 13 140 13 C122 13 114 20 98 20 C82 20 74 13 56 13 C38 13 28 19 14 19 C6 19 2 16 0 16 Z',
      fill: 'var(--xmas-snow)',
      stroke: 'var(--xmas-snow-rim)',
      'stroke-width': '1.0'
    }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    svg.appendChild(svgEl('rect', {
      x: '0', y: '0', width: '100%', height: '22',
      fill: 'url(#' + patId + ')'
    }));
    return svg;
  }

  function appendOrnNodes(parent, list) {
    for (var i = 0; i < list.length; i++) {
      parent.appendChild(svgEl(list[i][0], list[i][1]));
    }
  }

  function createOrnamentSvg(kind) {
    var svg = svgEl('svg', {
      'class': 'xmas-card-ornament',
      viewBox: '0 0 46 70',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.appendChild(svgEl('line', { x1: '23', y1: '0', x2: '23', y2: '22', stroke: 'var(--xmas-accent)', 'stroke-width': '1.8' }));
    if (kind === 'bell') {
      appendOrnNodes(svg, [
        ['path', { d: 'M23 20 C16 12 9 17 17 22 M23 20 C30 12 37 17 29 22', fill: '#C82534', stroke: '#780D18', 'stroke-width': '0.8' }],
        ['circle', { cx: '23', cy: '20.5', r: '2.5', fill: '#E63946' }],
        ['path', { d: 'M23 26 C14 26 11 36 10 44 C9 49 5 52 5 54 L41 54 C41 52 37 49 36 44 C35 36 32 26 23 26 Z', fill: '#F2BF4A', stroke: '#8F6112', 'stroke-width': '1.2' }],
        ['rect', { x: '6', y: '50', width: '34', height: '4', rx: '2', fill: '#D9A441', stroke: '#8F6112', 'stroke-width': '0.8' }],
        ['path', { d: 'M16 32 C15 38 14 43 12.5 47', fill: 'none', stroke: '#FFFDF0', 'stroke-width': '2', 'stroke-linecap': 'round', opacity: '0.72' }],
        ['circle', { cx: '23', cy: '57.5', r: '4', fill: '#9E1B24', stroke: '#5E0E14', 'stroke-width': '0.8' }]
      ]);
    } else if (kind === 'stocking') {
      appendOrnNodes(svg, [
        ['rect', { x: '13', y: '21', width: '20', height: '7', rx: '3', fill: '#FFFFFF', stroke: '#B6C8DA', 'stroke-width': '1' }],
        ['path', { d: 'M15 28 H31 V44 C31 49 30 52 24 55 L14 60 C9 62 6 58 8 52 C9.5 47.5 15 47 15 42 Z', fill: '#C82534', stroke: '#780D18', 'stroke-width': '1.2' }],
        ['path', { d: 'M10 53 Q15 55 18 59', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3', 'stroke-linecap': 'round', opacity: '0.9' }],
        ['circle', { cx: '23', cy: '36', r: '2.2', fill: '#F4CE74' }]
      ]);
    } else if (kind === 'candycane') {
      appendOrnNodes(svg, [
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '9', 'stroke-linecap': 'round' }],
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#96A8BA', 'stroke-width': '10.4', 'stroke-linecap': 'round', opacity: '0.28' }],
        ['path', { d: 'M17 34 C17 21 31 21 31 32 L31 58', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '8.6', 'stroke-linecap': 'round' }],
        ['path', { d: 'M15 29 L20 25 M23 22 L28 27 M27 33 L35 30 M27 42 L35 39 M27 51 L35 48', stroke: '#C82534', 'stroke-width': '3.6', 'stroke-linecap': 'round' }],
        ['path', { d: 'M23 22 C18 16 14 20 20 23 M23 22 C28 16 32 20 26 23', fill: '#14563B' }]
      ]);
    } else if (kind === 'snowman') {
      appendOrnNodes(svg, [
        ['circle', { cx: '23', cy: '48', r: '12', fill: '#FFFFFF', stroke: '#9AB2C9', 'stroke-width': '1.2' }],
        ['circle', { cx: '23', cy: '32', r: '8.5', fill: '#FFFFFF', stroke: '#9AB2C9', 'stroke-width': '1.2' }],
        ['rect', { x: '15', y: '38.5', width: '16', height: '3.8', rx: '1.9', fill: '#C82534' }],
        ['path', { d: 'M26 42 L30 50 L27 51 L24 42 Z', fill: '#9E1B24' }],
        ['circle', { cx: '20', cy: '30.5', r: '1.2', fill: '#1E293B' }],
        ['circle', { cx: '26', cy: '30.5', r: '1.2', fill: '#1E293B' }],
        ['path', { d: 'M23 32 L29 33.4 L23 34.6 Z', fill: '#EA7A2A' }],
        ['circle', { cx: '23', cy: '46', r: '1.3', fill: '#1E293B' }],
        ['circle', { cx: '23', cy: '51.5', r: '1.3', fill: '#1E293B' }],
        ['path', { d: 'M16 26 C17 19 29 19 30 26 Z', fill: '#C82534' }],
        ['rect', { x: '14.5', y: '24.2', width: '17', height: '3', rx: '1.5', fill: '#FFFFFF' }]
      ]);
    } else if (kind === 'gift') {
      appendOrnNodes(svg, [
        ['rect', { x: '9', y: '30', width: '28', height: '26', rx: '3', fill: '#C82534', stroke: '#780D18', 'stroke-width': '1.1' }],
        ['rect', { x: '20', y: '30', width: '6', height: '26', fill: '#F4CE74' }],
        ['rect', { x: '9', y: '40.5', width: '28', height: '5.5', fill: '#F4CE74' }],
        ['rect', { x: '7', y: '26', width: '32', height: '7', rx: '2', fill: '#DE3542', stroke: '#780D18', 'stroke-width': '1' }],
        ['rect', { x: '20', y: '26', width: '6', height: '7', fill: '#FFE08C' }],
        ['path', { d: 'M23 26 C16 18 11 22 20 26 M23 26 C30 18 35 22 26 26', fill: 'none', stroke: '#F4CE74', 'stroke-width': '2.6', 'stroke-linecap': 'round' }]
      ]);
    } else {
      appendOrnNodes(svg, [
        ['path', { d: 'M23 21 L27.6 31.8 L39.2 32.6 L30.3 40.3 L33.1 51.8 L23 45.6 L12.9 51.8 L15.7 40.3 L6.8 32.6 L18.4 31.8 Z', fill: '#F2BF4A', stroke: '#9A6914', 'stroke-width': '1.3', 'stroke-linejoin': 'round' }],
        ['path', { d: 'M23 26 L26 33 L32.5 34 L27.4 38.5 L28.8 45 L23 41.5 Z', fill: '#FFF2B2', opacity: '0.52' }]
      ]);
    }
    return svg;
  }

  function decorateSubjectCards() {
    var grid = document.getElementById('subjectsGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.subject-card');
    var fallbackOrder = ['bell', 'stocking', 'candycane', 'snowman', 'gift', 'star'];

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card.querySelector('.xmas-card-snow')) {
        card.insertBefore(createCardSnowCapSvg(), card.firstChild);
      }
      if (!card.querySelector('.xmas-card-ornament')) {
        var codeEl = card.querySelector('.subject-code-pill');
        var code = codeEl ? codeEl.textContent.trim().toUpperCase() : '';
        var kind = ORNAMENT_BY_CODE[code] || fallbackOrder[i % fallbackOrder.length];
        card.insertBefore(createOrnamentSvg(kind), card.firstChild);
      }
    }
  }

  /* ----------------------------------------------------------------------
     6. DASHBOARD PROGRESS CHRISTMAS TREE (100% Real Data)
     ---------------------------------------------------------------------- */
  function readRealDashboardProgress() {
    var subjId = getActiveSubjectId();
    if (!subjId) return null;

    if (subjId === 'ppdh1' && window.ZINCATE_ESSAY && typeof window.ZINCATE_ESSAY.getLobbySummary === 'function') {
      var es = window.ZINCATE_ESSAY.getLobbySummary(subjId);
      var t = es.theoryTotal || 0;
      var d = es.masteredCount || 0;
      return {
        done: d,
        total: t,
        pct: t ? Math.round((d / t) * 100) : 0,
        label: 'Lý thuyết đã vững'
      };
    }

    if (subjId === 'math211a' && window.ZINCATE_MATH_PROOF && typeof window.ZINCATE_MATH_PROOF.getLobbySummary === 'function') {
      var ms = window.ZINCATE_MATH_PROOF.getLobbySummary(subjId);
      var mt = ms.totalItems || 0;
      var md = ms.masteredTotal || 0;
      return {
        done: md,
        total: mt,
        pct: mt ? Math.round((md / mt) * 100) : 0,
        label: 'Mục đã thành thạo'
      };
    }

    // Objective MCQ/TF subjects: read directly from rendered #dashboardStats so it matches 100%
    var tile = document.querySelector('#dashboardStats .stat-tile');
    if (tile) {
      var valText = (tile.querySelector('.stat-value') || {}).textContent || '';
      var m = valText.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) {
        var done = parseInt(m[1], 10);
        var total = parseInt(m[2], 10);
        return {
          done: done,
          total: total,
          pct: total ? Math.round((done / total) * 100) : 0,
          label: 'Tiến độ ngân hàng'
        };
      }
    }

    // Fallback to localStorage state directly
    try {
      var raw = window.localStorage.getItem('zincate_quiz_' + subjId + '_state_v1');
      if (raw) {
        var st = JSON.parse(raw);
        var ans = st && st.progress ? Object.keys(st.progress).length : 0;
        var bankTotal = (window.QUIZ_DATA && window.QUIZ_DATA[subjId]) ? window.QUIZ_DATA[subjId].length : 0;
        if (bankTotal > 0) {
          return {
            done: Math.min(ans, bankTotal),
            total: bankTotal,
            pct: Math.round((Math.min(ans, bankTotal) / bankTotal) * 100),
            label: 'Tiến độ ngân hàng'
          };
        }
      }
    } catch (e) {
      // ignore
    }
    return null;
  }

  function createProgressTreeSvg(pct) {
    var litCount = Math.min(10, Math.floor(Math.max(0, pct) / 10));
    var starLit = pct >= 100;
    var bulbs = [
      { cx: 56, cy: 108, c: '#FF6B73' },
      { cx: 74, cy: 112, c: '#FFE07D' },
      { cx: 92, cy: 108, c: '#76F2B4' },
      { cx: 48, cy: 126, c: '#FFE07D' },
      { cx: 74, cy: 128, c: '#FF6B73' },
      { cx: 100, cy: 126, c: '#FFE07D' },
      { cx: 58, cy: 84, c: '#76F2B4' },
      { cx: 88, cy: 84, c: '#FF6B73' },
      { cx: 68, cy: 60, c: '#FFE07D' },
      { cx: 80, cy: 62, c: '#FFF2B2' }
    ];
    var svg = svgEl('svg', { viewBox: '0 0 148 158', width: '132', height: '142', 'aria-hidden': 'true' });
    appendOrnNodes(svg, [
      ['ellipse', { cx: '74', cy: '146', rx: '46', ry: '7', fill: 'rgba(0,0,0,0.28)' }],
      ['rect', { x: '65', y: '132', width: '18', height: '16', rx: '2', fill: '#5A331C' }],
      ['path', { d: 'M74 74 L24 134 Q74 143 124 134 Z', fill: '#104D34' }],
      ['path', { d: 'M74 48 L36 102 Q74 111 112 102 Z', fill: '#176B46' }],
      ['path', { d: 'M74 28 L49 70 Q74 77 99 70 Z', fill: '#23885B' }],
      ['path', { d: 'M36 128 Q74 138 112 128', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3.2', 'stroke-linecap': 'round', opacity: '0.88' }],
      ['path', { d: 'M46 97 Q74 106 102 97', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.6', 'stroke-linecap': 'round', opacity: '0.90' }]
    ]);
    for (var i = 0; i < bulbs.length; i++) {
      var b = bulbs[i];
      if (i < litCount) {
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '8', fill: b.c, opacity: '0.34' }));
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '4.2', fill: b.c }));
      } else {
        svg.appendChild(svgEl('circle', { cx: b.cx, cy: b.cy, r: '3.4', fill: '#355246', opacity: '0.8' }));
      }
    }
    if (starLit) {
      svg.appendChild(svgEl('circle', { cx: '74', cy: '22', r: '18', fill: '#FFD27A', opacity: '0.52', 'class': 'xmas-topper-halo' }));
      svg.appendChild(svgEl('path', { d: 'M74 6 L78.4 16.5 L89.6 17 L81 24.4 L83.8 35.6 L74 29.4 L64.2 35.6 L67 24.4 L58.4 17 L69.6 16.5 Z', fill: '#FFE285', stroke: '#B77D16', 'stroke-width': '1' }));
    } else {
      svg.appendChild(svgEl('path', { d: 'M74 9 L77.5 17.5 L86.6 18 L79.8 24 L82 33 L74 28 L66 33 L68.2 24 L61.4 18 L70.5 17.5 Z', fill: '#6E7B78', opacity: '0.48', stroke: '#4D5C58', 'stroke-width': '1' }));
    }
    return svg;
  }

  function syncDashboardProgressTree() {
    var existing = document.getElementById('xmasProgressTree');
    if (getActiveViewId() !== 'view-dashboard' || S.mode === 'off') {
      if (existing) existing.remove();
      return;
    }
    var prog = readRealDashboardProgress();
    if (!prog) return;

    var essayRoot = document.getElementById('essayDashboardRoot');
    var useEssay = essayRoot && !essayRoot.hidden;
    var container = useEssay ? essayRoot : document.getElementById('view-dashboard');
    var anchorHero = container ? container.querySelector('.hero-card') : null;
    if (!container || !anchorHero) return;

    var insertParent = anchorHero.parentNode || container;
    var sig = getActiveSubjectId() + ':' + prog.done + '/' + prog.total + ':' + S.mode;
    if (existing && existing.dataset.ptreeSig === sig && existing.parentNode === insertParent && anchorHero.nextSibling === existing) {
      return;
    }

    var card = existing || document.createElement('div');
    card.id = 'xmasProgressTree';
    card.className = 'xmas-progress-tree-card';
    card.dataset.ptreeSig = sig;
    card.textContent = '';

    var vis = document.createElement('div');
    vis.className = 'xmas-ptree-visual';
    vis.appendChild(createProgressTreeSvg(prog.pct));

    var copy = document.createElement('div');
    copy.className = 'xmas-ptree-copy';

    var eye = document.createElement('span');
    eye.className = 'xmas-ptree-eyebrow';
    eye.textContent = 'Cây thông tiến độ ôn tập';

    var title = document.createElement('h3');
    title.className = 'xmas-ptree-title';
    title.textContent = prog.pct >= 100
      ? 'Hoàn thành 100% — Ngôi sao đỉnh đã sáng rực!'
      : ('Đã hoàn thành ' + prog.pct + '% (' + prog.done + ' / ' + prog.total + ')');

    var meta = document.createElement('p');
    meta.className = 'xmas-ptree-meta';
    var lit = Math.min(10, Math.floor(Math.max(0, prog.pct) / 10));
    meta.textContent = prog.label + ' • Đã thắp sáng ' + lit + ' / 10 bóng đèn Giáng sinh (mỗi 10% sáng thêm 1 bóng, đạt 100% sáng ngôi sao).';

    var track = document.createElement('div');
    track.className = 'progress-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', 'Tiến độ thắp sáng cây thông');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(prog.pct));
    var fill = document.createElement('div');
    fill.className = 'progress-fill';
    fill.style.width = prog.pct + '%';
    track.appendChild(fill);

    copy.appendChild(eye);
    copy.appendChild(title);
    copy.appendChild(meta);
    copy.appendChild(track);

    card.appendChild(vis);
    card.appendChild(copy);

    if (anchorHero.nextSibling !== card) {
      if (anchorHero.nextSibling) insertParent.insertBefore(card, anchorHero.nextSibling);
      else insertParent.appendChild(card);
    }
  }

  /* ----------------------------------------------------------------------
     7. EXAM RESULT GIFT-BOX REVEAL
     ---------------------------------------------------------------------- */
  function attachGiftRevealIfNeeded() {
    var resultView = document.getElementById('examResultView');
    if (!resultView || resultView.hidden || S.mode !== 'full') return;
    var gauge = document.querySelector('#examResultHero .score-gauge');
    if (!gauge || gauge.getAttribute('data-xmas-gift') === 'done') return;

    gauge.setAttribute('data-xmas-gift', 'done');
    var overlay = document.createElement('div');
    overlay.className = 'xmas-gift-overlay';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xmas-gift-trigger';
    btn.setAttribute('aria-label', 'Mở hộp quà xem điểm thi');

    var svg = svgEl('svg', { viewBox: '0 0 96 86', width: '84', height: '76', 'aria-hidden': 'true' });
    var lidG = svgEl('g', { 'class': 'xmas-gift-lid' });
    appendOrnNodes(lidG, [
      ['rect', { x: '10', y: '20', width: '76', height: '16', rx: '4', fill: '#D12D39', stroke: '#7A0F17', 'stroke-width': '2' }],
      ['rect', { x: '42', y: '20', width: '12', height: '16', fill: '#F4CE74' }],
      ['path', { d: 'M48 20 C34 4 22 14 44 20 M48 20 C62 4 74 14 52 20', fill: 'none', stroke: '#F4CE74', 'stroke-width': '5', 'stroke-linecap': 'round' }]
    ]);
    svg.appendChild(lidG);
    appendOrnNodes(svg, [
      ['rect', { x: '16', y: '36', width: '64', height: '44', rx: '5', fill: '#9E1B24', stroke: '#7A0F17', 'stroke-width': '2' }],
      ['rect', { x: '42', y: '36', width: '12', height: '44', fill: '#F4CE74' }],
      ['rect', { x: '16', y: '54', width: '64', height: '10', fill: '#F4CE74' }]
    ]);

    var label = document.createElement('span');
    label.textContent = 'Mở quà xem điểm';
    btn.appendChild(svg);
    btn.appendChild(label);
    overlay.appendChild(btn);
    gauge.appendChild(overlay);

    var opened = false;
    function openGift() {
      if (opened) return;
      opened = true;
      if (S.giftAutoTimer) {
        window.clearTimeout(S.giftAutoTimer);
        S.giftAutoTimer = null;
      }
      overlay.classList.add('is-opening');
      window.setTimeout(function () {
        overlay.classList.add('is-opened');
        NS.confetti.launchConfetti();
      }, 280);
      window.setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 900);
    }

    btn.addEventListener('click', openGift);
    S.giftAutoTimer = window.setTimeout(openGift, 1400);
  }

  /* ----------------------------------------------------------------------
     8. FOOTER SCENE (SNOW BANK, SNOWY PINES, SNOWMAN & GIFTS)
     ---------------------------------------------------------------------- */

  function closeMenu(returnFocus) {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    S.toggleBtnEl.setAttribute('aria-expanded', 'false');
    var motion = window.ZINCATE_MOTION;
    if (motion && typeof motion.closeDropdown === 'function') {
      motion.closeDropdown(S.modeMenuEl, function () {
        if (returnFocus && S.toggleBtnEl.getAttribute('aria-expanded') !== 'true') {
          S.toggleBtnEl.focus();
        }
      });
    } else {
      S.modeMenuEl.classList.remove('is-open', 'is-closing');
      S.modeMenuEl.hidden = true;
      if (returnFocus) S.toggleBtnEl.focus();
    }
  }

  function openMenu() {
    if (!S.modeMenuEl || !S.toggleBtnEl) return;
    var motion = window.ZINCATE_MOTION;
    if (motion && typeof motion.openDropdown === 'function') {
      motion.openDropdown(S.modeMenuEl);
    } else {
      S.modeMenuEl.classList.remove('is-closing');
      S.modeMenuEl.hidden = false;
      S.modeMenuEl.classList.add('is-open');
    }
    S.toggleBtnEl.setAttribute('aria-expanded', 'true');
    var active = S.modeMenuEl.querySelector('[aria-checked="true"]') || S.modeMenuEl.querySelector('.xmas-mode-option');
    if (active) active.focus();
  }

  function syncMenuState() {
    if (S.toggleBtnEl) {
      var m = MODE_META[S.mode];
      S.toggleBtnEl.setAttribute('title', 'Giao diện Giáng sinh: ' + m.label);
      S.toggleBtnEl.setAttribute('aria-label', 'Chọn mức hiệu ứng Giáng sinh (hiện tại: ' + m.label + ')');
    }
    if (S.modeMenuEl) {
      var opts = S.modeMenuEl.querySelectorAll('.xmas-mode-option[data-xmas-mode]');
      for (var i = 0; i < opts.length; i++) {
        var opt = opts[i];
        var val = opt.getAttribute('data-xmas-mode');
        var isSel = val === S.mode;
        opt.setAttribute('aria-checked', isSel ? 'true' : 'false');
        var chk = opt.querySelector('.xmas-mode-check');
        if (chk) chk.textContent = isSel ? '✓' : '';
      }
      var redOpt = S.modeMenuEl.querySelector('.xmas-mode-option[data-motion-toggle="reduced"]');
      if (redOpt) {
        var redOn = isInAppReducedMotion();
        redOpt.setAttribute('aria-checked', redOn ? 'true' : 'false');
        var redChk = redOpt.querySelector('.xmas-mode-check');
        if (redChk) redChk.textContent = redOn ? '✓' : '';
      }
    }
  }

  function injectModeControl() {
    if ((window.Zincate && window.Zincate.Effects && (window.Zincate.Effects.atmosphere || window.Zincate.Effects.themeManager)) ||
        document.getElementById('atmoToggleWrap')) {
      return;
    }
    if (document.getElementById('xmasToggleWrap')) {
      S.toggleWrapEl = document.getElementById('xmasToggleWrap');
      S.toggleBtnEl = document.getElementById('xmasToggleBtn');
      S.modeMenuEl = document.getElementById('xmasModeMenu');
      syncMenuState();
      return;
    }

    var themeBtn = document.getElementById('btnThemeToggle') || document.getElementById('themeToggle');
    var parent = themeBtn ? themeBtn.parentNode : document.querySelector('.topbar-actions');
    if (!parent) return;

    var wrap = document.createElement('div');
    wrap.id = 'xmasToggleWrap';
    wrap.className = 'xmas-toggle-wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'xmasToggleBtn';
    btn.className = 'icon-btn xmas-toggle-btn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'xmasModeMenu');
    btn.appendChild(NS.scenes.createSnowflakeIcon(17));

    var menu = document.createElement('div');
    menu.id = 'xmasModeMenu';
    menu.className = 'xmas-mode-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Chế độ Giáng sinh');
    menu.hidden = true;

    var keys = ['full', 'static', 'off'];
    for (var i = 0; i < keys.length; i++) {
      (function (key) {
        var opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'xmas-mode-option';
        opt.setAttribute('role', 'menuitemradio');
        opt.setAttribute('data-xmas-mode', key);
        opt.setAttribute('aria-checked', key === S.mode ? 'true' : 'false');

        var textBox = document.createElement('span');
        var main = document.createElement('span');
        main.textContent = MODE_META[key].label;
        var sub = document.createElement('span');
        sub.className = 'xmas-mode-option-sub';
        sub.textContent = MODE_META[key].sub;
        textBox.appendChild(main);
        textBox.appendChild(sub);

        var chk = document.createElement('span');
        chk.className = 'xmas-mode-check';
        chk.setAttribute('aria-hidden', 'true');
        chk.textContent = key === S.mode ? '✓' : '';

        opt.appendChild(textBox);
        opt.appendChild(chk);
        opt.addEventListener('click', function () {
          NS.controller.setMode(key, true);
          closeMenu(true);
        });
        menu.appendChild(opt);
      })(keys[i]);
    }

    var divider = document.createElement('div');
    divider.className = 'xmas-mode-divider';
    divider.setAttribute('role', 'separator');
    menu.appendChild(divider);

    var redBtn = document.createElement('button');
    redBtn.type = 'button';
    redBtn.className = 'xmas-mode-option';
    redBtn.setAttribute('role', 'menuitemcheckbox');
    redBtn.setAttribute('data-motion-toggle', 'reduced');
    redBtn.setAttribute('aria-checked', isInAppReducedMotion() ? 'true' : 'false');

    var redTextBox = document.createElement('span');
    var redMain = document.createElement('span');
    redMain.textContent = 'Giảm chuyển động';
    var redSub = document.createElement('span');
    redSub.className = 'xmas-mode-option-sub';
    redSub.textContent = 'Tắt hoạt ảnh UI & cảnh nền';
    redTextBox.appendChild(redMain);
    redTextBox.appendChild(redSub);

    var redChk = document.createElement('span');
    redChk.className = 'xmas-mode-check';
    redChk.setAttribute('aria-hidden', 'true');
    redChk.textContent = isInAppReducedMotion() ? '✓' : '';

    redBtn.appendChild(redTextBox);
    redBtn.appendChild(redChk);
    redBtn.addEventListener('click', function () {
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.setReducedMotion === 'function') {
        var nextOn = !isInAppReducedMotion();
        window.ZINCATE_MOTION.setReducedMotion(nextOn, true);
        syncMenuState();
        NS.snowfall.syncSnowLoop();
        announce('Giảm chuyển động: ' + (nextOn ? 'Bật' : 'Tắt'));
      }
      closeMenu(true);
    });
    menu.appendChild(redBtn);

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (btn.getAttribute('aria-expanded') !== 'true') openMenu();
      else closeMenu(false);
    });

    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        openMenu();
      }
    });

    menu.addEventListener('keydown', function (ev) {
      var items = Array.prototype.slice.call(menu.querySelectorAll('.xmas-mode-option'));
      var idx = items.indexOf(document.activeElement);
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeMenu(true);
      } else if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        items[0].focus();
      } else if (ev.key === 'End') {
        ev.preventDefault();
        items[items.length - 1].focus();
      }
    });

    document.addEventListener('click', function (ev) {
      if (btn.getAttribute('aria-expanded') === 'true' && !wrap.contains(ev.target)) {
        closeMenu(false);
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(menu);

    if (themeBtn && themeBtn.nextSibling) {
      parent.insertBefore(wrap, themeBtn.nextSibling);
    } else {
      parent.appendChild(wrap);
    }
    S.toggleWrapEl = wrap;
    S.toggleBtnEl = btn;
    S.modeMenuEl = menu;
    syncMenuState();
  }


  window.Zincate.register('Effects.seasonal.widgets', {
    computeExamCountdown,
    renderExamCountdown,
    injectHeroPanorama,
    decorateSubjectCards,
    readRealDashboardProgress,
    createProgressTreeSvg,
    syncDashboardProgressTree,
    attachGiftRevealIfNeeded,
    closeMenu,
    openMenu,
    syncMenuState,
    injectModeControl
  });

})();

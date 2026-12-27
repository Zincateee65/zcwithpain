/* ==========================================================================
   Zincate — Neutral Lobby Exam Schedule & Countdown Widget
   Migrated out of seasonal widgets so it works identically across
   Atmosphere full / static / off modes. Pure DOM (zero innerHTML).
   ========================================================================== */
(function (global) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* Personal Exam Schedule (exact timestamps in Asia/Ho_Chi_Minh +07:00) */
  var EXAM_SCHEDULE = [
    {
      subjectId: 'ppdh1',
      code: 'MATH352A',
      shortName: 'PPDH Toán 1',
      shortTime: '29/12 • 09:30',
      name: 'Lý luận và Phương pháp dạy học bộ môn Toán 1',
      displayTime: 'Thứ 3, 29/12 • 09:30 – 11:00',
      start: '2026-12-29T09:30:00+07:00',
      end: '2026-12-29T11:00:00+07:00'
    },
    {
      subjectId: 'math211a',
      code: 'MATH211A',
      shortName: 'Đại số cơ bản',
      shortTime: '30/12 • 07:30',
      name: 'Cấu trúc đại số cơ bản',
      displayTime: 'Thứ 4, 30/12 • 07:30 – 09:00',
      start: '2026-12-30T07:30:00+07:00',
      end: '2026-12-30T09:00:00+07:00'
    },
    {
      subjectId: 'dggd',
      code: 'COMM005',
      shortName: 'Đánh giá GD',
      shortTime: '30/12 • 13:30',
      name: 'Đánh giá trong giáo dục',
      displayTime: 'Thứ 4, 30/12 • 13:30 – 15:00',
      start: '2026-12-30T13:30:00+07:00',
      end: '2026-12-30T15:00:00+07:00'
    },
    {
      subjectId: 'lsd',
      code: 'POLI204',
      shortName: 'Lịch sử Đảng',
      shortTime: '30/12 • 15:30',
      name: 'Lịch sử Đảng Cộng sản Việt Nam',
      displayTime: 'Thứ 4, 30/12 • 15:30 – 17:00',
      start: '2026-12-30T15:30:00+07:00',
      end: '2026-12-30T17:00:00+07:00'
    },
    {
      subjectId: 'ptctnt',
      code: 'COMM004',
      shortName: 'PTCT nhà trường',
      shortTime: '04/01 • 13:30',
      name: 'Phát triển chương trình nhà trường',
      displayTime: 'Thứ 2, 04/01/2027 • 13:30 – 15:00',
      start: '2027-01-04T13:30:00+07:00',
      end: '2027-01-04T15:00:00+07:00'
    },
    {
      subjectId: 'tthcm',
      code: 'POLI202',
      shortName: 'Tư tưởng HCM',
      shortTime: '05/01 • 15:30',
      name: 'Tư tưởng Hồ Chí Minh',
      displayTime: 'Thứ 3, 05/01/2027 • 15:30 – 17:00',
      start: '2027-01-05T15:30:00+07:00',
      end: '2027-01-05T17:00:00+07:00'
    },
    {
      subjectId: null,
      code: 'Giải tích',
      shortName: 'Giải tích 1',
      shortTime: '08/01 • 07:30',
      name: 'Giải tích thực một biến',
      displayTime: 'Thứ 6, 08/01/2027 • 07:30 – 09:00',
      start: '2027-01-08T07:30:00+07:00',
      end: '2027-01-08T09:00:00+07:00'
    }
  ];

  var refs = {
    wrapEl: null,
    drawerEl: null,
    toggleBtn: null,
    toggleLabel: null,
    countdownText: null,
    listEl: null,
    built: false
  };

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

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
      pillText = 'Đang thi: ' + (ae.shortName || ae.name) + ' (' + (ae.shortTime || ae.displayTime) + ')';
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
      pillText = prefix + ' • ' + (ne.shortName || ne.name) + ' (' + (ne.shortTime || ne.displayTime) + ')';
    } else {
      pillText = 'Đã hoàn thành 7 môn thi! Chúc mừng năm mới 2027!';
    }

    return { pillText: pillText, activeIdx: activeIdx, nextIdx: nextIdx, now: now };
  }

  function setDrawerOpen(nextOpen, returnFocus) {
    if (!refs.toggleBtn || !refs.drawerEl || !refs.toggleLabel) return;
    refs.toggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    refs.toggleLabel.textContent = nextOpen ? 'Ẩn lịch thi' : 'Lịch thi (7 môn)';
    var motion = global.ZINCATE_MOTION;
    if (nextOpen) {
      if (motion && typeof motion.openDropdown === 'function') {
        motion.openDropdown(refs.drawerEl);
      } else {
        refs.drawerEl.classList.remove('is-closing');
        refs.drawerEl.hidden = false;
        refs.drawerEl.classList.add('is-open');
      }
    } else {
      if (motion && typeof motion.closeDropdown === 'function') {
        motion.closeDropdown(refs.drawerEl, function () {
          if (returnFocus) refs.toggleBtn.focus();
        });
      } else {
        refs.drawerEl.classList.remove('is-open', 'is-closing');
        refs.drawerEl.hidden = true;
        if (returnFocus) refs.toggleBtn.focus();
      }
    }
  }

  function ensureBuilt() {
    if (refs.built && refs.wrapEl && refs.drawerEl) return;

    var wrap = document.createElement('div');
    wrap.className = 'lobby-exam-countdown';
    wrap.id = 'lobbyExamCountdown';

    var row = document.createElement('div');
    row.className = 'lobby-countdown-row';

    var pill = document.createElement('div');
    pill.className = 'lobby-countdown-pill';
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-live', 'polite');

    var calSvg = svgEl('svg', {
      viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none',
      stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round',
      'stroke-linejoin': 'round', 'aria-hidden': 'true'
    });
    calSvg.appendChild(svgEl('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }));
    calSvg.appendChild(svgEl('line', { x1: '16', y1: '2', x2: '16', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '8', y1: '2', x2: '8', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '3', y1: '10', x2: '21', y2: '10' }));

    var cdText = document.createElement('span');
    cdText.id = 'lobbyExamCountdownText';
    pill.appendChild(calSvg);
    pill.appendChild(cdText);

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'lobbyScheduleToggle';
    toggle.className = 'lobby-schedule-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'lobbyScheduleDrawer');

    var toggleLabel = document.createElement('span');
    toggleLabel.className = 'lobby-schedule-toggle-label';
    toggleLabel.textContent = 'Lịch thi (7 môn)';

    var chevron = svgEl('svg', {
      'class': 'lobby-schedule-chevron',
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
    chevron.appendChild(svgEl('path', { d: 'M4 6l4 4 4-4' }));

    toggle.appendChild(toggleLabel);
    toggle.appendChild(chevron);

    row.appendChild(pill);
    row.appendChild(toggle);
    wrap.appendChild(row);

    var drawer = document.createElement('div');
    drawer.id = 'lobbyScheduleDrawer';
    drawer.className = 'lobby-schedule-drawer';
    drawer.hidden = true;

    var dHead = document.createElement('div');
    dHead.className = 'lobby-schedule-head';

    var dTitle = document.createElement('strong');
    dTitle.textContent = 'Lịch thi kết thúc học phần';

    var dClose = document.createElement('button');
    dClose.type = 'button';
    dClose.className = 'btn btn-ghost btn-sm';
    dClose.textContent = 'Thu gọn';
    dClose.addEventListener('click', function () {
      setDrawerOpen(false, true);
    });

    dHead.appendChild(dTitle);
    dHead.appendChild(dClose);

    var list = document.createElement('ul');
    list.id = 'lobbyScheduleList';
    list.className = 'lobby-schedule-list';

    drawer.appendChild(dHead);
    drawer.appendChild(list);

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen, false);
    });

    refs.wrapEl = wrap;
    refs.drawerEl = drawer;
    refs.toggleBtn = toggle;
    refs.toggleLabel = toggleLabel;
    refs.countdownText = cdText;
    refs.listEl = list;
    refs.built = true;
  }

  function renderExamCountdown() {
    var textEl = refs.countdownText || document.getElementById('lobbyExamCountdownText');
    var listEl = refs.listEl || document.getElementById('lobbyScheduleList');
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
          li.className = 'lobby-schedule-item' +
            (isNext || isActive ? ' is-next' : '') +
            (isDone ? ' is-done' : '');

          var infoDiv = document.createElement('div');
          infoDiv.className = 'lobby-schedule-info';

          var nameSpan = document.createElement('span');
          nameSpan.className = 'lobby-schedule-name';
          if (ex.subjectId) {
            var a = document.createElement('a');
            a.href = '#/' + ex.subjectId;
            a.textContent = ex.name;
            (function (subjRoute) {
              a.addEventListener('click', function (ev) {
                if (global.ZINCATE_ROUTER && typeof global.ZINCATE_ROUTER.navigateHash === 'function') {
                  ev.preventDefault();
                  setDrawerOpen(false, false);
                  global.ZINCATE_ROUTER.navigateHash(subjRoute);
                }
              });
            })('#/' + ex.subjectId);
            nameSpan.appendChild(a);
          } else {
            nameSpan.textContent = ex.name;
          }

          var timeSpan = document.createElement('span');
          timeSpan.className = 'lobby-schedule-time';
          timeSpan.textContent = ex.displayTime;

          infoDiv.appendChild(nameSpan);
          infoDiv.appendChild(timeSpan);

          var badge = document.createElement('span');
          badge.className = 'lobby-schedule-badge';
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

  function mountScheduleWidget(copyHost, drawerHost) {
    ensureBuilt();
    if (copyHost && refs.wrapEl.parentNode !== copyHost) {
      copyHost.appendChild(refs.wrapEl);
    }
    if (drawerHost && refs.drawerEl.parentNode !== drawerHost) {
      drawerHost.appendChild(refs.drawerEl);
    }
    renderExamCountdown();
    return { wrapEl: refs.wrapEl, drawerEl: refs.drawerEl };
  }

  var api = {
    EXAM_SCHEDULE: EXAM_SCHEDULE,
    computeExamCountdown: computeExamCountdown,
    renderExamCountdown: renderExamCountdown,
    mountScheduleWidget: mountScheduleWidget,
    setDrawerOpen: setDrawerOpen
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Features.subjects.schedule', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);

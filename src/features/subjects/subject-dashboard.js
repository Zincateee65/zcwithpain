/* ==========================================================================
   Zincate Feature — Subject Dashboard & Psychometrics Panel
   ========================================================================== */
(function () {
  'use strict';

  const { normalizeMisconceptionKey, getMisconceptionLabel } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, el } = window.Zincate.Utils.dom;
  const { formatScore, formatTime } = window.Zincate.Utils.format;
  const { getItemCommandCount, getItemAnsweredCommandCount, isItemFullyAnswered, getTagLabel } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const practiceEngine = () => window.Zincate.Features.practice.engine;
  const practiceUi = () => window.Zincate.Features.practice.ui;

  function renderResumeBanner() {
    const banner = $('resumeSessionBanner');
    if (!banner) return;
    banner.textContent = '';

    if (S.exam.status === 'active' && S.exam.items.length > 0) {
      banner.hidden = false;
      const answered = S.exam.items.filter((it) => isItemFullyAnswered(it, S.exam.answers[it.q.id])).length;
      const timeStr = S.exam.durationSec > 0 ? ` • Còn ${formatTime(S.exam.remainingSec)}` : '';
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', `Đang có bài Thi thử ${S.exam.items.length} câu chưa nộp`));
      info.appendChild(el('span', 'muted', `Đã hoàn thành ${answered}/${S.exam.items.length} câu (đang ở câu ${S.exam.index + 1})${timeStr}`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục làm bài thi →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => router().navigateHash(`#/${S.activeSubjectId}/exam`));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    if (S.practice.active && !S.practice.submitted && S.practice.items.length > 0) {
      banner.hidden = false;
      const answered = S.practice.items.filter((it) => isItemFullyAnswered(it, S.practice.answers[it.q.id])).length;
      const info = el('div', 'resume-banner-info');
      info.appendChild(el('strong', '', `Phiên luyện tập đang mở: ${S.practice.title}`));
      info.appendChild(el('span', 'muted', `Đã hoàn thành ${answered}/${S.practice.items.length} câu (đang ở câu ${S.practice.index + 1})`));

      const acts = el('div', 'resume-banner-actions');
      const resumeBtn = el('button', 'btn btn-primary btn-sm', 'Tiếp tục luyện tập →');
      resumeBtn.type = 'button';
      resumeBtn.addEventListener('click', () => router().navigateHash(`#/${S.activeSubjectId}/practice`));
      acts.appendChild(resumeBtn);

      banner.append(info, acts);
      return;
    }

    banner.hidden = true;
  }

  function renderDashboard() {
    if (!S.activeSubject || !S.activeBank) return;
    renderResumeBanner();

    const subj = S.activeSubject;
    const topics = S.activeBank.topics;
    const allQs = S.activeBank.allQuestions;
    const qMap = S.activeBank.qMap;
    const cfg = subj.examConfig;

    const heroCard = $('subjectHeroCard');
    if (heroCard) heroCard.style.borderTopColor = subj.accentVar || subj.accent;

    $('dashEyebrow').textContent = subj.eyebrow;
    $('dashTitle').textContent = subj.heroTitle;
    $('dashStartExamLabel').textContent = `Thi thử đề chuẩn ${cfg.totalItems} câu`;
    $('dashChaptersHeading').textContent = `${topics.length} Chương theo Ma trận Đề thi ${subj.code}`;
    $('dashMatrixHeading').textContent = `Cơ cấu Ma trận Đề thi ${subj.code} (${formatScore(cfg.maxScore)} điểm)`;

    const totalBank = allQs.length;
    const answeredIds = Object.keys(S.subjectState.progress).filter((id) => qMap.has(id));
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => S.subjectState.progress[id].isCorrect).length;
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const pctDone = totalBank ? Math.round((answeredCount / totalBank) * 100) : 0;
    const bestExam = S.subjectState.examHistory.length
      ? Math.max(...S.subjectState.examHistory.map((h) => h.score))
      : null;
    const avgExam = S.subjectState.examHistory.length
      ? S.subjectState.examHistory.reduce((acc, h) => acc + h.score, 0) / S.subjectState.examHistory.length
      : null;

    const statsEl = $('dashboardStats');
    statsEl.textContent = '';
    const tiles = [
      { label: 'Tiến độ ngân hàng', val: `${answeredCount} / ${totalBank}`, sub: `Hoàn thành ${pctDone}%`, color: '' },
      { label: 'Tỉ lệ làm đúng', val: `${accuracy}%`, sub: `${correctCount} câu đúng gần nhất`, color: 'var(--success)' },
      { label: 'Điểm thi cao nhất / TB', val: bestExam !== null ? `${formatScore(bestExam)} / ${formatScore(avgExam)}` : '—', sub: `${S.subjectState.examHistory.length} lần thi thử`, color: 'var(--primary-text)' },
      { label: 'Câu cần ôn / Đánh dấu', val: `${S.subjectState.wrongPool.length} / ${S.subjectState.starred.length}`, color: 'var(--warning)' }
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
        if (S.subjectState.starred.includes(q.id)) stars++;
        if (S.subjectState.wrongPool.includes(q.id)) wrong++;
        const p = S.subjectState.progress[q.id];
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
      const headId = el('div', 'topic-head-id');
      headId.appendChild(el('div', 'topic-index', t.indexNum || ''));
      headId.appendChild(el('span', 'topic-code', t.code));
      top.appendChild(headId);
      top.appendChild(el('span', 'topic-weight', t.examRangeLabel || `${t.examCount} ${cfg.unitLabel} • ${formatScore(t.examPoints)}đ`));
      card.appendChild(top);
      if (t.highDifficultyFocus) {
        const focusRow = el('div', 'topic-focus-row');
        focusRow.appendChild(el('span', 'topic-focus-pill', `★ ${t.highDifficultyNote || 'Trọng tâm câu khó'}`));
        card.appendChild(focusRow);
      }
      card.appendChild(el('h3', 'topic-title', t.title));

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
        practiceUi().populateSubFilter(t.id);
        $('filterSub').value = 'all';
        if ($('filterType')) $('filterType').value = 'all';
        $('filterDifficulty').value = 'all';
        if ($('filterCognitive')) $('filterCognitive').value = 'all';
        $('filterTag').value = 'all';
        $('filterStatus').value = 'all';
        practiceEngine().startPracticeSession();
        router().navigateHash(`#/${subj.id}/practice`);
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
        const legText = t.examRangeShort
          ? `${t.code}: ${t.examRangeShort}`
          : `${t.code}: ${t.examCount} ${cfg.unitLabel} (${pct}%)`;
        legItem.appendChild(document.createTextNode(legText));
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
      const td3 = el('td', 'num', t.examRangeShort || String(t.examCount));
      const td4 = el('td', 'num', t.examPointsRangeLabel || formatScore(t.examPoints));
      tr.append(td1, td2, td3, td4);
      tbody.appendChild(tr);
    });

    // Exam History
    const histEl = $('examHistoryList');
    const clearBtn = $('btnClearHistory');
    histEl.textContent = '';
    if (!S.subjectState.examHistory.length) {
      clearBtn.hidden = true;
      histEl.appendChild(el('div', 'empty-state', 'Chưa có lịch sử thi thử.'));
    } else {
      clearBtn.hidden = false;
      S.subjectState.examHistory.slice(0, 6).forEach((h) => {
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
    if (!body || !S.activeBank || !S.activeSubject) return;
    body.textContent = '';

    const allQs = S.activeBank.allQuestions;
    let totalAttempts = 0;
    let attemptedItems = 0;
    let totalCorrectAttempts = 0;
    const misconceptionCounts = new Map();
    const misconceptionQuestionIds = new Map();
    const itemEmpirical = [];

    allQs.forEach((q) => {
      const p = S.subjectState.progress[q.id];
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
            const tag = normalizeMisconceptionKey(q.misconceptionTags[optIdx]);
            if (!tag) return;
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
        const label = getMisconceptionLabel(tag, tag);
        chip.appendChild(el('span', '', label));
        chip.appendChild(el('span', 'misconception-chip-count', `×${cnt}`));
        chip.setAttribute('aria-label', `Luyện các câu liên quan đến lỗi ${label}`);
        chip.addEventListener('click', () => {
          const ids = misconceptionQuestionIds.get(tag);
          const pool = allQs.filter((q) => ids && ids.has(q.id));
          if (pool.length) {
            practiceEngine().startPracticeSession(pool, `Luyện khắc phục lỗi: ${label}`);
            router().navigateHash(`#/${S.activeSubjectId}/practice`);
          }
        });
        chipsWrap.appendChild(chip);
      });
      card2.appendChild(chipsWrap);
    }
    grid.appendChild(card2);

    body.appendChild(grid);
  }


  window.Zincate.register('Features.subjects.dashboard', {
    renderResumeBanner,
    renderDashboard,
    renderPsychometricsPanel
  });
})();

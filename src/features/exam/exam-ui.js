/* ==========================================================================
   Zincate Feature — Mock Exam UI Renderer
   Setup preview, active exam bar/stage/palette, score gauge, topic breakdown & detailed review.
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS, DIFF_LABELS, COGNITIVE_LABELS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, el, createPrinterIconSvg, announceSR } = window.Zincate.Utils.dom;
  const { formatScore, formatTime } = window.Zincate.Utils.format;
  const { createFreshSeed, mulberry32, buildSessionItem } = window.Zincate.Utils.random;
  const { renderMathIn, appendRichText, appendRichContent, buildPassageSourceElement, appendPassageWithClauses } = window.Zincate.Utils.richText;
  const { isTrueFalseItem, isPassageItem, getItemCommandCount, getItemCorrectCommandCount, isItemFullyAnswered, calcScoreFromUnits, getItemMaxScore, calcItemScore, getSubLabel, getTagLabel } = window.Zincate.Services.data;
  const registry = () => window.Zincate.Core.engineRegistry;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const modal = () => window.Zincate.Components.modal;
  const toast = () => window.Zincate.Components.toast;
  const palette = () => window.Zincate.Components.palette;
  const questionCard = () => window.Zincate.Components.questionCard;
  const practiceUi = () => window.Zincate.Features.practice.ui;
  const practiceEngine = () => window.Zincate.Features.practice.engine;
  const examEngine = () => window.Zincate.Features.exam.engine;

  function isObjectivePrintAvailable() {
    return Boolean(S.activeSubject && registry().getEngineForSubject(S.activeSubject).id === 'objective' && window.ZincateExamPdfExport);
  }

  function openObjectivePrintDialog() {
    if (!isObjectivePrintAvailable()) return;
    const hasActiveExam = S.exam.status !== 'setup' && Array.isArray(S.exam.items) && S.exam.items.length > 0;
    if (hasActiveExam && !S.exam.examCode) {
      S.exam.examCode = window.ZincateExamPdfExport.generateExamCode();
      storage().saveSessionDrafts();
    }
    const defaultDurMin = (S.activeSubject.examConfig && S.activeSubject.examConfig.durationMin) || 60;
    window.ZincateExamPdfExport.openModal({
      subject: S.activeSubject,
      hasActiveExam,
      getCurrentExamData: () => ({
        examCode: S.exam.examCode || window.ZincateExamPdfExport.generateExamCode(),
        durationMin: S.exam.durationSec > 0 ? Math.round(S.exam.durationSec / 60) : defaultDurMin,
        items: S.exam.items
      }),
      generateNewExamData: (excludeCode) => {
        const seed = createFreshSeed(true);
        const picked = examEngine().assembleExamQuestions('matrix', seed);
        const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
        const shuffledItems = picked.map((q) => buildSessionItem(q, true, optRng));
        examEngine().recordRecentExamIds(picked);
        return {
          examCode: window.ZincateExamPdfExport.generateExamCode(excludeCode),
          seed,
          durationMin: defaultDurMin,
          items: shuffledItems
        };
      },
      openModalFn: () => modal().openModal('examPdfModal'),
      closeModalFn: () => modal().closeModal('examPdfModal'),
      onToast: (msg) => toast().showToast(msg)
    });
  }

  function renderExamSetup() {
    if (!S.activeSubject || !S.activeBank) return;
    $('examSetupView').hidden = false;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = true;
    const setupPrintBtn = $('btnExamSetupPrintPdf');
    if (setupPrintBtn) setupPrintBtn.hidden = !isObjectivePrintAvailable();

    const cfg = S.activeSubject.examConfig;
    $('examSetupPill').textContent = `Đề thi thử ngẫu nhiên chuẩn Ma trận ${S.activeSubject.code}`;
    $('examSetupTitle').textContent = `Thi thử ${S.activeSubject.shortTitle} — ${cfg.totalItems} câu (${cfg.totalCommands} ${cfg.unitLabel} • ${formatScore(cfg.maxScore)}đ)`;
    $('examSetupLead').textContent = cfg.setupDescription;

    const durSelect = $('examDurationSelect');
    durSelect.textContent = '';
    (cfg.durationOptions || [45, 60, 75, 0]).forEach((m) => {
      const text = m === 0
        ? 'Không giới hạn thời gian'
        : (m === cfg.durationMin ? `${m} phút (Chuẩn ${S.activeSubject.code})` : `${m} phút`);
      const opt = new Option(text, String(m));
      if (m === cfg.durationMin) opt.selected = true;
      durSelect.appendChild(opt);
    });

    const wrap = $('examMatrixPreview');
    wrap.textContent = '';
    wrap.dataset.count = String(S.activeBank.topics.length);
    S.activeBank.topics.forEach((t) => {
      const card = el('div', 'matrix-mini-card');
      card.style.setProperty('--topic-bar', t.colorVar || t.color);
      card.appendChild(el('strong', '', `${t.code} • ${t.shortTitle}`));
      const rangeText = t.examRangeLabel
        ? `${t.examRangeLabel} • Kho: ${t.questions.length} câu`
        : `${t.examCount} ${cfg.unitLabel} (${formatScore(t.examPoints)}đ) • Kho: ${t.questions.length} câu`;
      card.appendChild(el('span', '', rangeText));
      wrap.appendChild(card);
    });
  }


  function renderExamCurrent() {
    const item = S.exam.items[S.exam.index];
    if (!item || !S.activeSubject) return;

    const total = S.exam.items.length;
    const answeredCount = S.exam.items.filter((it) => isItemFullyAnswered(it, S.exam.answers[it.q.id])).length;

    $('examAnsweredCount').textContent = `${answeredCount} / ${total} câu`;
    $('examPaletteHeading').textContent = `Bảng số câu (${total})`;
    $('examFlagCount').textContent = `${S.exam.flagged.size} gắn cờ`;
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

    questionCard().renderQuestionStage($('examQuestionStage'), {
      items: S.exam.items,
      index: S.exam.index,
      answers: S.exam.answers,
      instantMode: false,
      submitted: false,
      hideHints: true,
      subject: S.activeSubject,
      layoutEl: $('examActiveView'),
      onJump: (idx) => {
        S.exam.index = idx;
        renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Chuyển đến câu ${idx + 1}`);
      },
      onChooseMcq: (idx, targetIndex) => {
        const useIdx = typeof targetIndex === 'number' ? targetIndex : S.exam.index;
        const targetItem = S.exam.items[useIdx];
        if (!targetItem) return;
        S.exam.index = useIdx;
        S.exam.answers[targetItem.q.id] = idx;
        renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Đã chọn phương án ${LETTERS[idx]} cho câu ${useIdx + 1}`);
      },
      onChooseTF: (stKey, boolVal) => {
        const prev = (S.exam.answers[item.q.id] && typeof S.exam.answers[item.q.id] === 'object')
          ? { ...S.exam.answers[item.q.id] }
          : {};
        prev[stKey] = boolVal;
        S.exam.answers[item.q.id] = prev;
        renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Ý ${stKey}: đã chọn ${boolVal ? 'Đúng' : 'Sai'} cho câu ${S.exam.index + 1}`);
      }
    });

    $('btnExamPrev').disabled = S.exam.index === 0;
    $('btnExamNext').disabled = S.exam.index === total - 1;

    const starred = storage().isStarred(item.q.id);
    $('btnExamStar').textContent = starred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao';
    $('btnExamStar').setAttribute('aria-pressed', String(starred));

    const flagged = S.exam.flagged.has(item.q.id);
    $('btnExamFlag').textContent = flagged ? '⚑ Đã gắn cờ xem lại' : '⚑ Gắn cờ xem lại';
    $('btnExamFlag').setAttribute('aria-pressed', String(flagged));

    const sections = S.activeSubject.examConfig.parts && S.activeSubject.examConfig.parts.length > 1
      ? S.activeSubject.examConfig.parts.map((p) => ({ label: p.shortLabel || p.label, count: p.count }))
      : null;

    palette().renderPalette($('examPalette'), {
      items: S.exam.items,
      currentIndex: S.exam.index,
      answers: S.exam.answers,
      flagged: S.exam.flagged,
      instant: false,
      submitted: false,
      isExamGrid: true,
      sections,
      onSelect: (i) => {
        S.exam.index = i;
        renderExamCurrent();
        storage().saveSessionDrafts();
        announceSR(`Chuyển đến câu ${i + 1}`);
      }
    });
  }


  function renderExamResult() {
    $('examSetupView').hidden = true;
    $('examActiveView').hidden = true;
    $('examResultView').hidden = false;
    router().updateMainSplitContainer(false);

    const res = S.exam.lastResult;
    if (!res || !S.activeSubject) {
      renderExamSetup();
      return;
    }

    const cfg = S.activeSubject.examConfig;
    const unitLabel = res.unitLabel || cfg.unitLabel;
    const pct = res.total ? Math.round((res.correctCount / res.total) * 100) : 0;
    const answered = typeof res.answeredCount === 'number' ? res.answeredCount : 0;
    const blankCount = Math.max(0, res.total - answered);
    const wrongCount = Math.max(0, answered - res.correctCount);

    let rankText = 'Cần ôn củng cố nền tảng theo Chương';
    if (res.score >= 9.0) rankText = `Xuất sắc — Nắm vững toàn bộ ma trận ${S.activeSubject.code}!`;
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
    left.appendChild(el('div', 'result-brand-stamp', `Phiếu kết quả ${S.activeSubject.code} • Zincate Edition`));

    const btnRow = el('div');
    btnRow.style.display = 'flex';
    btnRow.style.gap = '10px';
    btnRow.style.flexWrap = 'wrap';
    const newBtn = el('button', 'btn btn-primary', 'Làm đề thi thử mới');
    newBtn.type = 'button';
    newBtn.addEventListener('click', () => {
      S.exam.status = 'setup';
      S.exam.items = [];
      S.exam.lastResult = null;
      storage().saveSessionDrafts();
      renderExamSetup();
    });
    const backBtn = el('button', 'btn btn-secondary', '← Về Tổng quan');
    backBtn.type = 'button';
    backBtn.addEventListener('click', () => router().navigateHash(`#/${S.activeSubjectId}`));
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
    if (allFilterBtn) allFilterBtn.textContent = `Tất cả (${S.exam.items.length})`;
    $('examReviewFilter').querySelectorAll('.seg-btn').forEach((b) => {
      const isAct = b.dataset.rfilter === S.exam.reviewFilter;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    const bdWrap = $('examTopicBreakdown');
    bdWrap.textContent = '';
    const subBreakdownList = Array.isArray(res.subBreakdown) ? res.subBreakdown : [];

    res.breakdown.forEach((b) => {
      const t = S.activeBank.topicMap.get(b.topicId);
      if (!t || b.total === 0) return;
      const ratio = b.total ? Math.round((b.correct / b.total) * 100) : 0;
      const pts = typeof b.earnedPts === 'number' ? b.earnedPts : calcScoreFromUnits(b.correct, S.activeSubject);
      const maxPts = typeof b.maxPts === 'number' ? b.maxPts : calcScoreFromUnits(b.total, S.activeSubject);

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
        practiceUi().populateSubFilter(t.id);
        $('filterSub').value = 'all';
        if ($('filterType')) $('filterType').value = 'all';
        $('filterDifficulty').value = 'all';
        if ($('filterCognitive')) $('filterCognitive').value = 'all';
        $('filterTag').value = 'all';
        $('filterStatus').value = 'all';
        practiceEngine().startPracticeSession();
        router().navigateHash(`#/${S.activeSubjectId}/practice`);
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
            practiceUi().populateSubFilter(t.id);
            $('filterSub').value = `${t.id}::${s.sub}`;
            if ($('filterType')) $('filterType').value = 'all';
            $('filterDifficulty').value = 'all';
            if ($('filterCognitive')) $('filterCognitive').value = 'all';
            $('filterTag').value = 'all';
            $('filterStatus').value = 'all';
            practiceEngine().startPracticeSession();
            router().navigateHash(`#/${S.activeSubjectId}/practice`);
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
    const f = S.exam.reviewFilter;
    const filtered = S.exam.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (f === 'wrong') {
          return getItemCorrectCommandCount(item, S.exam.answers[item.q.id]) < getItemCommandCount(item);
        }
        if (f === 'flagged') return S.exam.flagged.has(item.q.id);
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
        box.appendChild(questionCard().buildTrueFalseCardElement(item, {
          number: idx + 1,
          total: S.exam.items.length,
          selectedMap: S.exam.answers[item.q.id],
          instantMode: false,
          revealAll: true,
          readOnly: true,
          subject: S.activeSubject
        }));
      } else {
        box.appendChild(questionCard().buildQuestionCardElement(item, {
          number: idx + 1,
          total: S.exam.items.length,
          selectedChoice: S.exam.answers[item.q.id],
          reveal: true,
          readOnly: true,
          subject: S.activeSubject
        }));
      }
      renderMathIn(box);
      container.appendChild(box);
    });
  }


  window.Zincate.register('Features.exam.ui', {
    isObjectivePrintAvailable,
    openObjectivePrintDialog,
    renderExamSetup,
    renderExamCurrent,
    renderExamResult,
    renderReviewPassageDetails,
    renderExamReviewList
  });
})();

/* ==========================================================================
   Zincate Feature — Isolated UI/UX Preview Mode
   Zero localStorage writes.
   ========================================================================== */
(function () {
  'use strict';

  const S = window.Zincate.State;
  const { $, el } = window.Zincate.Utils.dom;
  const { formatScore } = window.Zincate.Utils.format;
  const { buildSessionItem } = window.Zincate.Utils.random;
  const { normalizeQuestionList, isTrueFalseItem, isPassageItem, isClusterComplete, getItemCommandCount, getItemCorrectCommandCount, isItemFullyAnswered, isClusterRevealed, isTrueFalseRevealed, calcItemScore, getItemMaxScore } = window.Zincate.Services.data;
  const questionCard = () => window.Zincate.Components.questionCard;
  const router = () => window.Zincate.Core.router;

  function initPreviewSession(subj, rawSamples) {
    const normalized = normalizeQuestionList(rawSamples, subj);
    S.preview.subjectId = subj.id;
    S.preview.subject = subj;
    S.preview.mode = 'instant';
    S.preview.submitted = false;
    S.preview.items = normalized.allQuestions.map((q) => buildSessionItem(q, false));
    S.preview.clusters = Array.from(normalized.clusterMap.values());
    S.preview.activeClusterId = S.preview.clusters.length ? S.preview.clusters[0].id : null;
    S.preview.index = 0;
    S.preview.answers = {};

    $('previewSubjectBadge').textContent = `${subj.code} • ${subj.title}`;
    $('previewTitle').textContent = subj.id === 'dggd'
      ? 'Xem trước: Câu hỏi Đúng/Sai tình huống sư phạm (4 lệnh / câu)'
      : 'Xem trước: Chùm câu hỏi gắn ngữ liệu đánh số (Split-Reading)';
    $('previewDesc').textContent = subj.id === 'dggd'
      ? 'Chọn đủ cả 4 ý a–d để hệ thống tự động chấm và mở đáp án (hoặc chuyển sang Giả lập Thi thử).'
      : 'Chọn đủ cả 4 câu trong chùm để hệ thống mở đáp án & căn cứ ngữ liệu; di chuột/focus vào "Nhận định (k)" để xem định vị câu.';

    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.resetQuestionStage === 'function') {
      window.ZINCATE_MOTION.resetQuestionStage($('previewStage'));
    }
    renderPreviewView();
  }

  function renderPreviewView(motionHint) {
    if (!S.preview.subject || !S.preview.items.length) return;

    // Sync mode buttons
    $('previewModeSwitch').querySelectorAll('.seg-btn').forEach((b) => {
      const isAct = b.dataset.pmode === S.preview.mode;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', String(isAct));
    });

    $('btnPreviewSubmit').hidden = S.preview.mode !== 'exam' || S.preview.submitted;

    // Cluster switcher if multiple clusters (POLI202)
    const clBar = $('previewClusterBar');
    if (S.preview.clusters.length > 1) {
      clBar.hidden = false;
      clBar.textContent = '';
      clBar.appendChild(el('span', 'muted', 'Chọn chùm mẫu:'));
      S.preview.clusters.forEach((cl, idx) => {
        const currentItem = S.preview.items[S.preview.index];
        const isCurrentCluster = currentItem && currentItem.q.clusterId === cl.id;
        const btn = el('button', `btn btn-sm ${isCurrentCluster ? 'btn-primary' : 'btn-secondary'}`, cl.title || `Chùm ${idx + 1}`);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          const targetIdx = S.preview.items.findIndex((it) => it.q.clusterId === cl.id);
          if (targetIdx !== -1) {
            S.preview.index = targetIdx;
            renderPreviewView();
          }
        });
        clBar.appendChild(btn);
      });
    } else {
      clBar.hidden = true;
    }

    // Summary banner when submitted in exam simulation mode
    const sumBanner = $('previewSummaryBanner');
    if (S.preview.mode === 'exam' && S.preview.submitted) {
      let rightUnits = 0;
      let totalUnits = 0;
      let pts = 0;
      let maxPts = 0;
      S.preview.items.forEach((it) => {
        totalUnits += getItemCommandCount(it);
        rightUnits += getItemCorrectCommandCount(it, S.preview.answers[it.q.id]);
        pts += calcItemScore(it, S.preview.answers[it.q.id], S.preview.subject);
        maxPts += getItemMaxScore(it, S.preview.subject);
      });
      pts = Math.round(pts * 100) / 100;
      maxPts = Math.round(maxPts * 100) / 100;
      const uLabel = S.preview.subject.examConfig.unitLabel;
      sumBanner.hidden = false;
      sumBanner.textContent = '';
      const left = el('div');
      left.appendChild(el('strong', '', `Kết quả chấm mẫu (${S.preview.subject.code}): ${rightUnits}/${totalUnits} ${uLabel} đúng (${formatScore(pts)} / ${formatScore(maxPts)}đ)`));
      left.appendChild(el('div', 'muted', 'Dữ liệu chỉ hiển thị tạm thời trên giao diện và không lưu vào localStorage.'));
      sumBanner.appendChild(left);
    } else {
      sumBanner.hidden = true;
    }

    // Render Stage
    questionCard().renderQuestionStage($('previewStage'), {
      items: S.preview.items,
      index: S.preview.index,
      answers: S.preview.answers,
      instantMode: S.preview.mode === 'instant',
      submitted: S.preview.submitted,
      subject: S.preview.subject,
      layoutEl: null,
      motionHint: motionHint || null,
      onJump: (idx) => {
        S.preview.index = idx;
        renderPreviewView();
      },
      onChooseMcq: (displayIdx, targetIndex) => {
        const useIdx = typeof targetIndex === 'number' ? targetIndex : S.preview.index;
        const item = S.preview.items[useIdx];
        if (!item || S.preview.submitted) return;
        if (S.preview.mode === 'instant') {
          if (isPassageItem(item)) {
            if (isClusterComplete(S.preview.items, item.q.clusterId, S.preview.answers)) return;
          } else if (typeof S.preview.answers[item.q.id] === 'number') {
            return;
          }
        }
        S.preview.index = useIdx;
        S.preview.answers[item.q.id] = displayIdx;
        let hint = null;
        if (S.preview.mode === 'instant') {
          if (isPassageItem(item)) {
            if (isClusterComplete(S.preview.items, item.q.clusterId, S.preview.answers)) {
              hint = { justAnsweredMcqIdx: displayIdx, justAnsweredCluster: true };
            }
          } else {
            hint = { justAnsweredMcqIdx: displayIdx };
          }
        }
        renderPreviewView(hint);
      },
      onChooseTF: (stKey, boolVal) => {
        const item = S.preview.items[S.preview.index];
        if (!item || S.preview.submitted) return;
        const prev = (S.preview.answers[item.q.id] && typeof S.preview.answers[item.q.id] === 'object')
          ? { ...S.preview.answers[item.q.id] }
          : {};
        if (S.preview.mode === 'instant' && isItemFullyAnswered(item, prev)) return;
        prev[stKey] = boolVal;
        S.preview.answers[item.q.id] = prev;
        const tfDone = S.preview.mode === 'instant' && isItemFullyAnswered(item, prev);
        renderPreviewView(tfDone ? { justAnsweredTF: { key: stKey, val: boolVal } } : null);
      }
    });

    const footerNav = $('previewFooterNav');
    if (S.preview.items.length > 1) {
      footerNav.hidden = false;
      $('btnPreviewPrev').disabled = S.preview.index === 0;
      $('btnPreviewNext').disabled = S.preview.index === S.preview.items.length - 1;
      $('previewProgressText').textContent = `Mẫu ${S.preview.index + 1} / ${S.preview.items.length}`;
    } else {
      footerNav.hidden = true;
    }
  }


  window.Zincate.register('Features.preview', {
    initPreviewSession,
    renderPreviewView
  });
})();

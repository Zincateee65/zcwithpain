/* ==========================================================================
   Zincate Question Card & Dual-Layout Split-Reading Stage Component
   Supports: MCQ, True/False 4-Statement Group, and Passage Cluster (Split / Vertical Paper Mode).
   STRICT ZERO innerHTML policy.
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS, DIFF_LABELS, COGNITIVE_LABELS, CLUSTER_ROLE_LABELS, MISCONCEPTION_LABELS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { el, createCheckIcon, createSvgIcon, announceSR } = window.Zincate.Utils.dom;
  const { formatScore } = window.Zincate.Utils.format;
  const { renderMathIn, appendRichText, appendRichContent, buildPassageSourceElement, appendPassageWithClauses, extractReferencedClauseNumbers, setPassageHoverHighlight, resolveStimulusTaskItem } = window.Zincate.Utils.richText;
  const {
    isTrueFalseItem, isPassageItem, getItemCommandCount, getItemAnsweredCommandCount,
    isItemFullyAnswered, getItemCorrectCommandCount, getClusterSiblings, isClusterComplete,
    isClusterRevealed, isTrueFalseRevealed, getSubjectPointsPerUnit, calcItemScore, getItemMaxScore, getSubLabel, getTagLabel
  } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const practiceUi = () => window.Zincate.Features.practice.ui;
  const examUi = () => window.Zincate.Features.exam.ui;
  const previewUi = () => window.Zincate.Features.preview;

  function wrapRevealGrid(childEl, animate) {
    if (!animate || !window.ZINCATE_MOTION || typeof window.ZINCATE_MOTION.revealGrid !== 'function') {
      return childEl;
    }
    const wrap = el('div', 'motion-reveal-grid');
    const inner = el('div', 'motion-reveal-inner');
    inner.appendChild(childEl);
    wrap.appendChild(inner);
    window.ZINCATE_MOTION.revealGrid(wrap);
    return wrap;
  }


  function getStimulusHeaderLabel(q, resolvedTasks) {
    if (q && typeof q.contextLabel === 'string' && q.contextLabel.trim()) {
      return q.contextLabel.trim();
    }
    const hasExplicitTaskLabel = Array.isArray(resolvedTasks) && resolvedTasks.some(
      (t) => t.mode === 'badge' && /^nhi[eệ]m\s+v[uụ]\b/i.test(t.label || '')
    );
    return hasExplicitTaskLabel ? 'Tình huống sư phạm & Nhiệm vụ' : 'Tình huống & Ngữ liệu đánh giá';
  }

  function buildStimulusTaskList(q) {
    if (!q || !Array.isArray(q.tasks) || !q.tasks.length) return { listEl: null, resolved: [] };
    const resolved = q.tasks.map((raw, idx) => resolveStimulusTaskItem(raw, idx, q));
    const badgeItems = resolved.filter((r) => r.mode === 'badge' && r.label);
    const hasBadges = badgeItems.length > 0;

    const taskList = el('ul', 'tf-tasks-list' + (hasBadges ? ' has-badges' : ' is-neutral-list'));
    if (hasBadges) {
      const maxLen = badgeItems.reduce((m, r) => Math.max(m, r.label.length), 0);
      const colEm = Math.min(14.5, Math.max(6.8, Number((maxLen * 0.52 + 1.8).toFixed(2))));
      taskList.style.setProperty('--tf-label-col', `${colEm}em`);
    }

    resolved.forEach((entry) => {
      let itemCls = 'tf-task-item';
      if (entry.mode === 'badge') {
        itemCls += ' tf-task-item--badge';
      } else if (entry.mode === 'plain' && entry.listStyle !== 'numbered') {
        itemCls += ' tf-task-item--plain';
      } else {
        itemCls += ' tf-task-item--index';
      }

      const li = el('li', itemCls);
      if (entry.mode === 'badge') {
        li.appendChild(el('span', 'tf-task-label', entry.label));
      } else if (entry.mode === 'plain' && entry.listStyle !== 'numbered') {
        const dot = el('span', 'tf-task-bullet');
        dot.setAttribute('aria-hidden', 'true');
        li.appendChild(dot);
      } else {
        const idxEl = el('span', 'tf-task-index', entry.indexText);
        idxEl.setAttribute('aria-hidden', 'true');
        li.appendChild(idxEl);
      }

      const textSpan = el('span', 'tf-task-text');
      appendRichText(textSpan, entry.text);
      li.appendChild(textSpan);
      taskList.appendChild(li);
    });

    return { listEl: taskList, resolved };
  }

  function buildQuestionCardElement(item, opts) {
    if (isTrueFalseItem(item)) {
      return buildTrueFalseCardElement(item, opts);
    }

    const {
      number,
      total,
      selectedChoice,
      reveal,
      readOnly,
      onChoose,
      onOptionHoverClause
    } = opts;

    const q = item.q;
    const subj = opts.subject || S.activeSubject;
    const topic = subj ? subj.topics.find((t) => t.id === q.topic) : null;
    const frag = document.createDocumentFragment();

    const hideHints = Boolean(opts.hideHints && !reveal);

    // 1. Metadata bar (hide chapter/sub/tag/difficulty/ID hints during active mock exam)
    const metaBar = el('div', 'q-meta');
    const metaLeft = el('div', 'q-meta-left');
    metaLeft.appendChild(el('span', 'q-number', `Câu ${number}${total ? ' / ' + total : ''}`));
    if (hideHints) {
      if (q.type === 'passage_mcq') {
        metaLeft.appendChild(el('span', 'pill pill-neutral', 'Chùm ngữ liệu'));
      }
      metaBar.appendChild(metaLeft);
    } else {
      if (topic) metaLeft.appendChild(el('span', 'pill pill-accent', topic.code));
      if (q.clusterRole && CLUSTER_ROLE_LABELS[q.clusterRole]) {
        metaLeft.appendChild(el('span', 'pill pill-tag', CLUSTER_ROLE_LABELS[q.clusterRole]));
      }
      if (q.cognitiveLevel && COGNITIVE_LABELS[q.cognitiveLevel]) {
        metaLeft.appendChild(el('span', 'pill pill-cog', COGNITIVE_LABELS[q.cognitiveLevel]));
      }
      metaLeft.appendChild(el('span', `pill pill-diff-${q.difficulty}`, DIFF_LABELS[q.difficulty] || `Độ khó ${q.difficulty}`));
      if (q.sub) metaLeft.appendChild(el('span', 'pill pill-neutral', getSubLabel(q.topic, q.sub, subj)));
      if (q.questionSetId) metaLeft.appendChild(el('span', 'pill pill-tag', 'Câu hỏi chùm'));
      if (q.tag && !q.clusterRole) metaLeft.appendChild(el('span', 'pill pill-tag', getTagLabel(q.tag, subj)));

      metaBar.appendChild(metaLeft);
      metaBar.appendChild(el('span', 'q-id-tag', q.id));
    }
    frag.appendChild(metaBar);

    // 2. Optional situational/document context box
    if (q.context && String(q.context).trim() !== '') {
      const ctxBox = el('div', 'q-context-box');
      const ctxHead = el('div', 'q-context-head');
      ctxHead.appendChild(createSvgIcon([
        'M6 2.5h5.5L15.5 6.5v11a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z',
        'M11.5 2.5v4h4',
        'M7.5 10h5',
        'M7.5 13h5'
      ], 16));
      ctxHead.appendChild(el('span', 'q-context-label', q.questionSetTitle || 'Ngữ cảnh / Tình huống sư phạm'));
      ctxBox.appendChild(ctxHead);

      const ctxBody = el('div', 'q-context-text');
      appendRichContent(ctxBody, q.context);
      ctxBox.appendChild(ctxBody);
      if (Array.isArray(q.tasks) && q.tasks.length) {
        const { listEl } = buildStimulusTaskList(q);
        if (listEl) ctxBox.appendChild(listEl);
      }
      frag.appendChild(ctxBox);
    }

    // 3. Question prompt
    const promptEl = el('div', 'q-prompt');
    appendRichContent(promptEl, q.question);
    frag.appendChild(promptEl);

    // 4. Options list (non-color status tags + ARIA states + optional clause linking)
    const hasSelected = typeof selectedChoice === 'number';
    const isCorrect = hasSelected && selectedChoice === item.correctIdx;

    const optList = el('div', 'options-list');
    optList.setAttribute('role', 'group');
    optList.setAttribute('aria-label', `Các phương án trả lời cho câu ${number}`);

    item.displayOptions.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const classes = ['option-btn'];
      let statusTag = null;

      if (reveal) {
        if (idx === item.correctIdx) {
          classes.push('correct');
          const animateCheck = typeof opts.justAnsweredIdx === 'number' && opts.justAnsweredIdx === idx;
          statusTag = el('span', 'option-status-tag tag-correct');
          statusTag.appendChild(createCheckIcon(animateCheck));
          statusTag.appendChild(document.createTextNode(hasSelected && idx === selectedChoice ? 'Đáp án đúng (Bạn chọn)' : 'Đáp án đúng'));
        } else if (hasSelected && idx === selectedChoice) {
          classes.push('wrong');
          statusTag = el('span', 'option-status-tag tag-wrong', '✕ Chưa đúng (Bạn chọn)');
        }
      } else if (hasSelected && idx === selectedChoice) {
        classes.push('selected');
        statusTag = el('span', 'option-status-tag tag-selected', '● Đã chọn');
      }

      btn.className = classes.join(' ');
      if (reveal && typeof opts.justAnsweredIdx === 'number' && idx === opts.justAnsweredIdx && window.ZINCATE_MOTION) {
        if (idx === item.correctIdx) {
          btn.classList.add('motion-answer-correct');
          if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
            window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-correct', 480);
          }
        } else {
          btn.classList.add('motion-answer-wrong');
          if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
            window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-wrong', 300);
          }
        }
      }
      if (!readOnly) {
        btn.setAttribute('aria-pressed', String(hasSelected && idx === selectedChoice));
      } else {
        btn.disabled = true;
      }

      btn.appendChild(el('span', 'option-letter', LETTERS[idx]));

      const contentCol = el('span', 'option-content');
      const textSpan = el('span', 'option-text');
      appendRichText(textSpan, optText);
      contentCol.appendChild(textSpan);
      if (statusTag) contentCol.appendChild(statusTag);
      btn.appendChild(contentCol);

      if (!readOnly && typeof onChoose === 'function') {
        btn.addEventListener('click', () => onChoose(idx));
      }

      if (typeof onOptionHoverClause === 'function') {
        const refClauses = extractReferencedClauseNumbers(optText);
        if (refClauses.length) {
          btn.addEventListener('mouseenter', () => onOptionHoverClause(refClauses, true));
          btn.addEventListener('mouseleave', () => onOptionHoverClause(refClauses, false));
          btn.addEventListener('focus', () => onOptionHoverClause(refClauses, true));
          btn.addEventListener('blur', () => onOptionHoverClause(refClauses, false));
        }
      }

      optList.appendChild(btn);
    });
    frag.appendChild(optList);

    // 5. Explanation & Source Citation
    if (reveal) {
      const expBox = el('div', 'explanation-box' + (hasSelected ? (isCorrect ? ' exp-correct' : ' exp-wrong') : ''));
      const statusTitle = hasSelected
        ? (isCorrect
          ? `✓ Chính xác! Đáp án đúng là ${LETTERS[item.correctIdx]}`
          : `✕ Chưa đúng (bạn chọn ${LETTERS[selectedChoice]}). Đáp án đúng là ${LETTERS[item.correctIdx]}`)
        : `ⓘ Chưa trả lời — Đáp án đúng là ${LETTERS[item.correctIdx]}`;

      expBox.appendChild(el('div', 'explanation-title', statusTitle));
      const expBody = el('div', 'explanation-body');
      appendRichContent(expBody, q.explanation || '');
      expBox.appendChild(expBody);

      const rationales = Array.isArray(q.optionRationales) && q.optionRationales.length === 4
        ? q.optionRationales
        : (Array.isArray(q.optionFeedback) && q.optionFeedback.length === 4 ? q.optionFeedback : null);
      const miscTags = Array.isArray(q.misconceptionTags) && q.misconceptionTags.length === 4
        ? q.misconceptionTags
        : (Array.isArray(q.misconceptions) && q.misconceptions.length === 4 ? q.misconceptions : null);

      // Diagnostic Misconception Feedback when learner answers incorrectly
      if (hasSelected && !isCorrect && rationales) {
        const selOrigIdx = Array.isArray(item.optOrder) ? item.optOrder[selectedChoice] : selectedChoice;
        const ansOrigIdx = Array.isArray(item.optOrder) ? item.optOrder[item.correctIdx] : item.correctIdx;
        const selTag = miscTags ? miscTags[selOrigIdx] : null;
        const selTagLabel = selTag && MISCONCEPTION_LABELS[selTag] ? MISCONCEPTION_LABELS[selTag] : 'Ngộ nhận khái niệm / bối cảnh';

        const diagBox = el('div', 'diagnostic-box');
        diagBox.appendChild(el('div', 'diagnostic-title', `Chẩn đoán lỗi sai • Dạng ngộ nhận: ${selTagLabel}`));
        const diagList = el('ul', 'diagnostic-list');

        if (rationales[selOrigIdx]) {
          const li1 = document.createElement('li');
          li1.appendChild(el('strong', '', `Phương án ${LETTERS[selectedChoice]} bạn chọn chưa phù hợp vì: `));
          appendRichText(li1, rationales[selOrigIdx]);
          diagList.appendChild(li1);
        }
        if (rationales[ansOrigIdx]) {
          const li2 = document.createElement('li');
          li2.appendChild(el('strong', '', `Vì sao phương án ${LETTERS[item.correctIdx]} đúng: `));
          appendRichText(li2, rationales[ansOrigIdx]);
          diagList.appendChild(li2);
        }
        const reviewArea = topic ? `${topic.code}${q.sub ? ' — ' + getSubLabel(q.topic, q.sub, subj) : ''}` : '';
        if (reviewArea) {
          const li3 = document.createElement('li');
          li3.appendChild(el('strong', '', 'Nội dung cần ôn tập: '));
          li3.appendChild(document.createTextNode(reviewArea));
          diagList.appendChild(li3);
        }
        diagBox.appendChild(diagList);
        expBox.appendChild(diagBox);
      }

      if (rationales) {
        const fbWrap = el('div', 'option-feedback-wrap');
        fbWrap.appendChild(el('div', 'option-feedback-heading', 'Phân tích từng phương án (A / B / C / D)'));
        const fbList = el('ul', 'option-feedback-list');

        for (let displayIdx = 0; displayIdx < 4; displayIdx++) {
          const origIdx = Array.isArray(item.optOrder) ? item.optOrder[displayIdx] : displayIdx;
          const fbText = rationales[origIdx];
          if (!fbText) continue;

          const isOptCorrect = displayIdx === item.correctIdx;
          const isOptUserWrong = hasSelected && displayIdx === selectedChoice && !isOptCorrect;
          const fbItem = el('li', 'opt-fb-item' + (isOptCorrect ? ' is-correct' : (isOptUserWrong ? ' is-user-wrong' : '')));

          const fbHead = el('div', 'opt-fb-head');
          fbHead.appendChild(el('span', 'opt-fb-letter', LETTERS[displayIdx]));

          const rawTag = miscTags ? miscTags[origIdx] : null;
          const tagLabel = isOptCorrect
            ? 'Đáp án đúng'
            : (rawTag && MISCONCEPTION_LABELS[rawTag] ? MISCONCEPTION_LABELS[rawTag] : 'Phương án nhiễu');
          fbHead.appendChild(el('span', 'opt-fb-tag', isOptUserWrong ? `${tagLabel} • Bạn chọn` : tagLabel));
          fbItem.appendChild(fbHead);

          const fbBody = el('div', 'opt-fb-text');
          appendRichText(fbBody, fbText);
          fbItem.appendChild(fbBody);

          fbList.appendChild(fbItem);
        }
        fbWrap.appendChild(fbList);
        expBox.appendChild(fbWrap);
      }

      if (q.evidenceClauses && q.evidenceClauses.length) {
        const evRow = el('div', 'evidence-jump-row');
        evRow.appendChild(el('span', 'evidence-jump-label', 'Căn cứ ngữ liệu:'));
        q.evidenceClauses.forEach((cNum) => {
          const chip = el('button', 'evidence-jump-chip', `(${cNum})`);
          chip.type = 'button';
          chip.setAttribute('aria-label', `Xem nhận định (${cNum}) trong ngữ liệu`);
          if (typeof opts.onJumpClause === 'function') {
            chip.addEventListener('click', () => opts.onJumpClause(cNum));
          }
          evRow.appendChild(chip);
        });
        expBox.appendChild(evRow);
      }

      if (q.takeaway) {
        const takeawayBox = el('div', 'q-takeaway-box');
        takeawayBox.appendChild(el('span', 'q-takeaway-label', 'Ghi nhớ cốt lõi'));
        const takeawayText = el('div', 'q-takeaway-text');
        appendRichText(takeawayText, q.takeaway);
        takeawayBox.appendChild(takeawayText);
        expBox.appendChild(takeawayBox);
      }

      if (q.source || q.reference) {
        let sourceSuffix = '';
        if (q.source === 'pdf-500') sourceSuffix = ' (Nguồn: Ngân hàng 500 câu)';
        else if (q.source === 'generated') sourceSuffix = ' (Biên soạn trọng tâm)';
        else if (q.source === 'legacy') sourceSuffix = ' (Nguồn: Ngân hàng bổ sung)';
        else if (q.source === 'Sách trắc nghiệm tư tưởng hồ chí minh' && !/Sách Hệ thống câu hỏi trắc nghiệm/i.test(q.reference || '')) {
          sourceSuffix = ' (Nguồn: Sách trắc nghiệm Tư tưởng Hồ Chí Minh)';
        }
        const sourceDisplay = q.reference
          ? `${q.reference}${sourceSuffix}`
          : q.source;
        const srcWrap = el('div', 'explanation-source');
        srcWrap.appendChild(createSvgIcon([
          'M2.5 4.2c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.6c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.2z',
          'M10 6.3v11.4'
        ], 15));
        srcWrap.appendChild(el('span', 'explanation-source-label', 'Nguồn tham chiếu:'));
        srcWrap.appendChild(el('span', '', sourceDisplay));
        expBox.appendChild(srcWrap);
      }
      frag.appendChild(wrapRevealGrid(expBox, Boolean(opts.animateExplanation)));
    }

    return frag;
  }

  function buildTrueFalseCardElement(item, opts) {
    const {
      number,
      total,
      selectedMap,
      instantMode,
      revealAll,
      readOnly,
      omitContext,
      subject,
      onChooseTF
    } = opts;

    const q = item.q;
    const subj = subject || S.activeSubject;
    const topic = subj ? subj.topics.find((t) => t.id === q.topic) : null;
    const ppu = getSubjectPointsPerUnit(subj);
    const ansObj = selectedMap && typeof selectedMap === 'object' ? selectedMap : {};
    const totalStatements = q.statements.length;
    const answeredCount = q.statements.filter((st) => typeof ansObj[st.key] === 'boolean').length;
    const correctCount = q.statements.filter((st) => ansObj[st.key] === st.answer).length;
    const allAnswered = answeredCount === totalStatements;

    const frag = document.createDocumentFragment();

    // 1. Metadata bar
    const metaBar = el('div', 'q-meta');
    const metaLeft = el('div', 'q-meta-left');
    metaLeft.appendChild(el('span', 'q-number', `Câu ${number}${total ? ' / ' + total : ''}`));
    if (topic) metaLeft.appendChild(el('span', 'pill pill-accent', topic.code));
    metaLeft.appendChild(el('span', 'pill pill-tag', 'Đúng/Sai (4 nhận định)'));
    if (q.cognitiveLevel && COGNITIVE_LABELS[q.cognitiveLevel]) {
      metaLeft.appendChild(el('span', 'pill pill-cog', COGNITIVE_LABELS[q.cognitiveLevel]));
    }
    metaLeft.appendChild(el('span', `pill pill-diff-${q.difficulty}`, DIFF_LABELS[q.difficulty] || `Độ khó ${q.difficulty}`));
    if (q.sub) metaLeft.appendChild(el('span', 'pill pill-neutral', getSubLabel(q.topic, q.sub, subj)));
    metaBar.appendChild(metaLeft);
    metaBar.appendChild(el('span', 'q-id-tag', q.id));
    frag.appendChild(metaBar);

    // 2. Case Dossier + Tasks list (rendered inside card when Vertical / Review mode)
    if (!omitContext) {
      const ctxBox = el('div', 'q-context-box');
      const ctxHead = el('div', 'q-context-head');
      ctxHead.appendChild(createSvgIcon([
        'M6 2.5h5.5L15.5 6.5v11a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z',
        'M11.5 2.5v4h4',
        'M7.5 10h5',
        'M7.5 13h5'
      ], 16));
      const { listEl: cardTaskList, resolved: cardResolvedTasks } = buildStimulusTaskList(q);
      ctxHead.appendChild(el('span', 'q-context-label', getStimulusHeaderLabel(q, cardResolvedTasks)));
      ctxBox.appendChild(ctxHead);

      const ctxBody = el('div', 'q-context-text');
      appendRichContent(ctxBody, q.context || '');
      ctxBox.appendChild(ctxBody);

      if (cardTaskList) {
        ctxBox.appendChild(cardTaskList);
      }
      frag.appendChild(ctxBox);
    }

    // 3. Prompt + Step Dots & Completion Indicator (Reveal only when all 4 statements are selected)
    const unitReveal = Boolean(revealAll || (instantMode && allAnswered));
    const headerMeta = el('div', 'tf-header-meta');
    const promptEl = el('div', 'q-prompt tf-prompt');
    appendRichText(promptEl, q.prompt || 'Xác định tính Đúng hoặc Sai cho các nhận định sau:');
    headerMeta.appendChild(promptEl);

    const progWrap = el('div', 'tf-progress-wrap');
    const dotsWrap = el('div', 'tf-step-dots');
    dotsWrap.setAttribute('aria-hidden', 'true');
    q.statements.forEach((st) => {
      const userVal = ansObj[st.key];
      const hasVal = typeof userVal === 'boolean';
      const dot = el('span', 'tf-step-dot', st.key);
      if (unitReveal) {
        dot.classList.add(hasVal && userVal === st.answer ? 'is-right' : 'is-wrong');
      } else if (hasVal) {
        dot.classList.add('is-chosen');
      }
      dotsWrap.appendChild(dot);
    });
    progWrap.appendChild(dotsWrap);

    const tfEarnedPts = calcItemScore(item, ansObj, subj);
    const statusText = unitReveal
      ? `✓ Kết quả: ${correctCount}/${totalStatements} ý đúng (+${formatScore(tfEarnedPts)}đ)`
      : (instantMode
        ? `Đã chọn ${answeredCount}/${totalStatements} ý • Chọn đủ 4 ý để xem đáp án`
        : `Đã chọn ${answeredCount}/${totalStatements} ý`);
    const pillEl = el('span', 'tf-progress-pill' + (allAnswered && !unitReveal ? ' is-done' : ''), statusText);
    progWrap.appendChild(pillEl);
    headerMeta.appendChild(progWrap);
    frag.appendChild(headerMeta);

    // 4. Four Statement Rows (a, b, c, d)
    const listEl = el('div', 'tf-statements-list');
    q.statements.forEach((st) => {
      const userChoice = ansObj[st.key];
      const hasRowChoice = typeof userChoice === 'boolean';
      const rowReveal = unitReveal;
      const rowLocked = Boolean(readOnly || unitReveal);
      const rowCorrect = hasRowChoice && userChoice === st.answer;

      const row = el('div', 'tf-row');
      if (rowReveal) {
        if (hasRowChoice) row.classList.add(rowCorrect ? 'tf-correct' : 'tf-wrong');
      } else if (hasRowChoice) {
        row.classList.add('tf-selected');
      }

      const rowMain = el('div', 'tf-row-main');
      const left = el('div', 'tf-row-left');
      left.appendChild(el('span', 'tf-letter', `${st.key})`));
      const stText = el('div', 'tf-text');
      appendRichText(stText, st.text);
      left.appendChild(stText);

      const toggleGrp = el('div', 'tf-toggle-group');
      toggleGrp.setAttribute('role', 'group');
      toggleGrp.setAttribute('aria-label', `Chọn Đúng hoặc Sai cho ý ${st.key}`);

      [
        { val: true, label: '✓ Đúng' },
        { val: false, label: '✕ Sai' }
      ].forEach((opt) => {
        const btn = el('button', 'tf-choice-btn', opt.label);
        btn.type = 'button';
        const isChosen = hasRowChoice && userChoice === opt.val;
        btn.setAttribute('aria-pressed', String(isChosen));

        if (rowReveal) {
          if (st.answer === opt.val) {
            btn.classList.add('is-right');
          } else if (isChosen && st.answer !== opt.val) {
            btn.classList.add('is-wrong');
          }
          if (opts.justAnsweredTF && opts.justAnsweredTF.key === st.key && opt.val === userChoice && window.ZINCATE_MOTION) {
            if (rowCorrect) {
              btn.classList.add('motion-answer-correct');
              if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
                window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-correct', 480);
              }
            } else {
              btn.classList.add('motion-answer-wrong');
              if (typeof window.ZINCATE_MOTION.cleanupOnce === 'function') {
                window.ZINCATE_MOTION.cleanupOnce(btn, 'motion-answer-wrong', 300);
              }
            }
          }
        } else if (isChosen) {
          btn.classList.add('is-chosen');
        }

        if (rowLocked) {
          btn.disabled = true;
        } else if (typeof onChooseTF === 'function') {
          btn.addEventListener('click', () => onChooseTF(st.key, opt.val));
        }
        toggleGrp.appendChild(btn);
      });

      rowMain.append(left, toggleGrp);
      row.appendChild(rowMain);

      if (rowReveal) {
        const fb = el('div', 'tf-row-feedback');
        const statusRow = el('div', 'tf-fb-status-row');
        const answerLabel = st.answer ? 'Đúng' : 'Sai';

        const hasProgressiveScale = Boolean(subj && subj.examConfig && Array.isArray(subj.examConfig.tfScoringScale));
        if (!hasRowChoice) {
          statusRow.appendChild(el('span', 'tf-fb-badge neutral', `ⓘ Chưa chọn • Đáp án: ${answerLabel}`));
        } else if (rowCorrect) {
          const goodBadge = el('span', 'tf-fb-badge good');
          goodBadge.appendChild(createCheckIcon(Boolean(opts.justAnsweredTF)));
          goodBadge.appendChild(document.createTextNode(hasProgressiveScale ? `Chính xác • Đáp án: ${answerLabel}` : `Chính xác (+${formatScore(ppu)}đ)`));
          statusRow.appendChild(goodBadge);
        } else {
          statusRow.appendChild(el('span', 'tf-fb-badge bad', `✕ Chưa đúng • Đáp án: ${answerLabel}`));
        }

        if (st.cognitiveLevel && COGNITIVE_LABELS[st.cognitiveLevel]) {
          statusRow.appendChild(el('span', 'tf-cog-pill', COGNITIVE_LABELS[st.cognitiveLevel]));
        }
        if (st.misconception) {
          const mLabel = MISCONCEPTION_LABELS[st.misconception] || st.misconception;
          statusRow.appendChild(el('span', 'opt-fb-tag', mLabel));
        }
        fb.appendChild(statusRow);

        if (st.explanation) {
          const expP = el('div', 'tf-fb-explanation');
          appendRichText(expP, st.explanation);
          fb.appendChild(expP);
        }
        if (!st.answer && st.correction) {
          const corrBox = el('div', 'tf-fb-correction');
          corrBox.appendChild(el('span', 'tf-fb-correction-label', 'Sửa thành nhận định đúng:'));
          const corrSpan = document.createElement('span');
          appendRichText(corrSpan, st.correction);
          corrBox.appendChild(corrSpan);
          fb.appendChild(corrBox);
        }
        row.appendChild(wrapRevealGrid(fb, Boolean(opts.justAnsweredTF)));
      }

      listEl.appendChild(row);
    });
    frag.appendChild(listEl);

    // 5. Overall Summary + Takeaway + Source when all 4 rows revealed or full reveal
    if (unitReveal) {
      const sumBox = el('div', 'tf-summary-bar');
      const tfMaxPts = getItemMaxScore(item, subj);
      sumBox.appendChild(el(
        'div',
        'tf-summary-title',
        `Tổng kết câu Đúng/Sai: ${correctCount}/${totalStatements} nhận định đúng (${formatScore(tfEarnedPts)} / ${formatScore(tfMaxPts)} điểm)`
      ));

      if (q.evidenceClauses && q.evidenceClauses.length) {
        const evRow = el('div', 'evidence-jump-row');
        evRow.appendChild(el('span', 'evidence-jump-label', 'Căn cứ ngữ liệu:'));
        q.evidenceClauses.forEach((cNum) => {
          const chip = el('button', 'evidence-jump-chip', `(${cNum})`);
          chip.type = 'button';
          chip.setAttribute('aria-label', `Xem nhận định (${cNum}) trong ngữ liệu`);
          if (typeof opts.onJumpClause === 'function') {
            chip.addEventListener('click', () => opts.onJumpClause(cNum));
          }
          evRow.appendChild(chip);
        });
        sumBox.appendChild(evRow);
      }

      if (q.takeaway) {
        const takeawayBox = el('div', 'q-takeaway-box');
        takeawayBox.appendChild(el('span', 'q-takeaway-label', 'Ghi nhớ cốt lõi'));
        const takeawayText = el('div', 'q-takeaway-text');
        appendRichText(takeawayText, q.takeaway);
        takeawayBox.appendChild(takeawayText);
        sumBox.appendChild(takeawayBox);
      }

      if (q.source) {
        const srcWrap = el('div', 'explanation-source');
        srcWrap.appendChild(createSvgIcon([
          'M2.5 4.2c2.5 0 5 .7 7.5 2.1 2.5-1.4 5-2.1 7.5-2.1v11.6c-2.5 0-5 .6-7.5 1.9-2.5-1.3-5-1.9-7.5-1.9V4.2z',
          'M10 6.3v11.4'
        ], 15));
        srcWrap.appendChild(el('span', 'explanation-source-label', 'Nguồn tham chiếu:'));
        srcWrap.appendChild(el('span', '', q.source));
        sumBox.appendChild(srcWrap);
      }

      frag.appendChild(wrapRevealGrid(sumBox, Boolean(opts.justAnsweredTF)));
    }

    return frag;
  }

  /* -------------------- DUAL LAYOUT ENGINE (SPLIT vs VERTICAL PAPER MODE) -------------------- */
  function setReadingLayout(mode) {
    const next = mode === 'vertical' ? 'vertical' : 'split';
    if (S.globalSettings.readingLayout === next) return;
    S.globalSettings.readingLayout = next;
    storage().saveGlobalSettings();

    if (S.currentRouteView === 'practice' && S.practice.active) practiceUi().renderPracticeCurrent();
    else if (S.currentRouteView === 'exam' && S.exam.status === 'active') examUi().renderExamCurrent();
    else if (S.currentRouteView === 'preview') previewUi().renderPreviewView();

    announceSR(next === 'vertical' ? 'Đã chuyển sang chế độ xem dọc như bài thi giấy' : 'Đã chuyển sang chế độ chia 2 cột');
  }

  function buildLayoutModeSwitcher() {
    const currentLayout = S.globalSettings.readingLayout === 'vertical' ? 'vertical' : 'split';
    const wrap = el('div', 'layout-switcher');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Chọn chế độ hiển thị bố cục');

    const modes = [
      {
        id: 'split',
        label: 'Chia 2 cột',
        title: 'Ghim ngữ liệu/tình huống ở cột trái, câu hỏi ở cột phải',
        icon: ['M3 4.5h14v11H3z', 'M9.5 4.5v11']
      },
      {
        id: 'vertical',
        label: 'Xem dọc',
        title: 'Hiển thị dọc liên mạch như bài thi giấy',
        icon: ['M4 3.5h12v5H4z', 'M4 11.5h12v5H4z']
      }
    ];

    modes.forEach((m) => {
      const isAct = currentLayout === m.id;
      const btn = el('button', 'layout-switch-btn' + (isAct ? ' active' : ''));
      btn.type = 'button';
      btn.dataset.layout = m.id;
      btn.title = m.title;
      btn.setAttribute('aria-pressed', String(isAct));
      btn.appendChild(createSvgIcon(m.icon, 15));
      btn.appendChild(el('span', '', m.label));
      btn.addEventListener('click', () => setReadingLayout(m.id));
      wrap.appendChild(btn);
    });

    return wrap;
  }

  function scrollAndHighlightClause(stageRoot, clauseNum) {
    if (!stageRoot) return;
    const panel = stageRoot.querySelector('.passage-panel');
    if (!panel) return;
    if (panel.classList.contains('is-collapsed')) {
      S.ui.mobilePassageCollapsed = false;
      panel.classList.remove('is-collapsed');
    }
    const seg = panel.querySelector(`.clause-seg[data-clause="${clauseNum}"]`);
    if (!seg) return;
    panel.querySelectorAll('.clause-seg.is-hover-ref').forEach((s) => s.classList.remove('is-hover-ref'));
    seg.classList.add('is-hover-ref');
    if (panel.scrollHeight > panel.clientHeight) {
      const segTop = seg.offsetTop - panel.offsetTop;
      panel.scrollTo({ top: Math.max(0, segTop - 56), behavior: 'smooth' });
    } else {
      seg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderQuestionStage(stageEl, options) {
    const {
      items,
      index,
      answers,
      instantMode,
      submitted,
      subject,
      layoutEl,
      hideHints,
      motionHint,
      onJump,
      onChooseMcq,
      onChooseTF
    } = options;
    const motion = window.ZINCATE_MOTION;
    const mHint = motionHint || null;

    const item = items[index];
    if (!item || !stageEl) return;

    stageEl.textContent = '';

    const layoutMode = S.globalSettings.readingLayout === 'vertical' ? 'vertical' : 'split';
    const isTF = isTrueFalseItem(item);
    const isPassage = isPassageItem(item);
    const useSplit = (isTF || isPassage) && layoutMode === 'split';

    if (layoutEl) {
      layoutEl.classList.toggle('has-split-view', useSplit);
    }
    router().updateMainSplitContainer(useSplit);

    // 1. Standalone MCQ (COMM004 / COMM005 Part I / POLI202 Part 1)
    if (!isTF && !isPassage) {
      const cardEl = el('article', 'question-card');
      const ansVal = answers[item.q.id];
      const hasChosen = typeof ansVal === 'number';
      const reveal = submitted || (instantMode && hasChosen);
      cardEl.appendChild(buildQuestionCardElement(item, {
        number: index + 1,
        total: items.length,
        selectedChoice: ansVal,
        reveal,
        readOnly: reveal,
        hideHints,
        subject,
        justAnsweredIdx: mHint && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
        animateExplanation: Boolean(mHint && typeof mHint.justAnsweredMcqIdx === 'number' && reveal),
        onChoose: onChooseMcq
      }));
      stageEl.appendChild(cardEl);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: null });
      }
      renderMathIn(stageEl);
      return;
    }

    // 2. True/False Group (COMM005 Part II) — Split OR Vertical Paper Mode
    if (isTF) {
      const q = item.q;
      const ansVal = answers[q.id];

      const modeBar = el('div', 'stage-mode-bar');
      const modeLeft = el('div', 'stage-mode-label');
      modeLeft.appendChild(el('span', 'pill pill-neutral', layoutMode === 'split' ? 'Chế độ Chia 2 cột: Ghim tình huống' : 'Chế độ Xem dọc: Bài thi giấy'));
      modeBar.appendChild(modeLeft);
      modeBar.appendChild(buildLayoutModeSwitcher());
      stageEl.appendChild(modeBar);

      if (layoutMode === 'vertical') {
        const cardEl = el('article', 'question-card paper-mode-card');
        cardEl.appendChild(buildTrueFalseCardElement(item, {
          number: index + 1,
          total: items.length,
          selectedMap: ansVal,
          instantMode,
          revealAll: submitted,
          readOnly: submitted,
          omitContext: false,
          subject,
          justAnsweredTF: mHint ? mHint.justAnsweredTF : undefined,
          onChooseTF
        }));
        stageEl.appendChild(cardEl);
        if (motion && typeof motion.animateQuestionTransition === 'function') {
          motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: null });
        }
        renderMathIn(stageEl);
        return;
      }

      // Split True/False: Sticky Left Case Dossier + Right 4 Statements Card
      const splitWrap = el('div', 'split-reading-stage tf-split-stage');

      const dossierPanel = el('aside', 'passage-panel tf-dossier-panel' + (S.ui.mobilePassageCollapsed ? ' is-collapsed' : ''));
      dossierPanel.setAttribute('aria-label', 'Tình huống sư phạm và nhiệm vụ');

      const toggleBtn = el('button', 'passage-toggle-bar');
      toggleBtn.type = 'button';
      toggleBtn.setAttribute('aria-expanded', String(!S.ui.mobilePassageCollapsed));
      toggleBtn.appendChild(el('span', '', S.ui.mobilePassageCollapsed ? '▸ Mở Tình huống sư phạm để đối chiếu' : '▾ Thu gọn Tình huống sư phạm'));
      toggleBtn.appendChild(el('span', 'pill pill-neutral', `Câu ${index + 1}`));
      toggleBtn.addEventListener('click', () => {
        S.ui.mobilePassageCollapsed = !S.ui.mobilePassageCollapsed;
        dossierPanel.classList.toggle('is-collapsed', S.ui.mobilePassageCollapsed);
        toggleBtn.setAttribute('aria-expanded', String(!S.ui.mobilePassageCollapsed));
        toggleBtn.firstChild.textContent = S.ui.mobilePassageCollapsed ? '▸ Mở Tình huống sư phạm để đối chiếu' : '▾ Thu gọn Tình huống sư phạm';
      });
      dossierPanel.appendChild(toggleBtn);

      const { listEl: splitTaskList, resolved: splitResolvedTasks } = buildStimulusTaskList(q);
      const dHead = el('div', 'passage-head');
      const dHeadText = el('div');
      dHeadText.appendChild(el('div', 'passage-eyebrow', getStimulusHeaderLabel(q, splitResolvedTasks)));
      dHeadText.appendChild(el('h3', 'passage-title', `Bối cảnh câu ${index + 1} (${q.id})`));
      dHead.appendChild(dHeadText);
      dossierPanel.appendChild(dHead);

      const dBody = el('div', 'passage-body');
      const ctxText = el('div', 'q-context-text');
      appendRichContent(ctxText, q.context || '');
      dBody.appendChild(ctxText);

      if (splitTaskList) {
        dBody.appendChild(splitTaskList);
      }
      dossierPanel.appendChild(dBody);

      if (q.source) {
        const srcEl = el('div', 'passage-source');
        appendRichText(srcEl, q.source);
        dossierPanel.appendChild(srcEl);
      }

      const rightCol = el('div', 'split-question-col');
      const cardEl = el('article', 'question-card');
      cardEl.appendChild(buildTrueFalseCardElement(item, {
        number: index + 1,
        total: items.length,
        selectedMap: ansVal,
        instantMode,
        revealAll: submitted,
        readOnly: submitted,
        omitContext: true,
        subject,
        justAnsweredTF: mHint ? mHint.justAnsweredTF : undefined,
        onChooseTF
      }));
      rightCol.appendChild(cardEl);

      splitWrap.append(dossierPanel, rightCol);
      stageEl.appendChild(splitWrap);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, splitWrap, { index, qId: item.q.id, clusterId: null });
      }
      renderMathIn(stageEl);
      return;
    }

    // 3. Passage Cluster (POLI202) — Split OR Vertical Paper Mode (all 4 questions stacked)
    const q = item.q;
    const ansVal = answers[q.id];
    const clusterSiblings = getClusterSiblings(items, q.clusterId);
    const clusterAnsweredCount = clusterSiblings.filter(({ it }) => typeof answers[it.q.id] === 'number').length;
    const reveal = isClusterRevealed(items, item, answers, instantMode, submitted);
    const clusterTotal = clusterSiblings.length;
    const ppu = getSubjectPointsPerUnit(subject || S.activeSubject);

    const buildClusterProgressStrip = () => {
      if (clusterTotal <= 1 || (!instantMode && !submitted)) {
        const info = el('div', 'cluster-progress-bar');
        info.appendChild(el('span', 'cluster-progress-text', `Chùm ngữ liệu (${clusterTotal} câu hỏi độc lập)`));
        return info;
      }
      const progBar = el('div', 'cluster-progress-bar');
      const clusterCorrect = clusterSiblings.filter(({ it }) => answers[it.q.id] === it.correctIdx).length;
      const msg = reveal
        ? `Kết quả chùm: ${clusterCorrect}/${clusterTotal} câu đúng (+${formatScore(clusterCorrect * ppu)}đ)`
        : `Tiến độ chùm: ${clusterAnsweredCount}/${clusterTotal} câu đã chọn — Chọn đủ cả ${clusterTotal} câu để mở đáp án`;
      progBar.appendChild(el('span', 'cluster-progress-text' + (reveal ? ' is-complete' : ''), msg));

      const segBar = el('div', 'cluster-seg-bar');
      segBar.setAttribute('aria-hidden', 'true');
      clusterSiblings.forEach(({ it }) => {
        const sAns = answers[it.q.id];
        const sHas = typeof sAns === 'number';
        const seg = el('span', 'cluster-seg-pill');
        if (reveal) {
          seg.classList.add(sHas && sAns === it.correctIdx ? 'is-right' : 'is-wrong');
        } else if (sHas) {
          seg.classList.add('is-chosen');
        }
        segBar.appendChild(seg);
      });
      progBar.appendChild(segBar);
      return progBar;
    };

    if (layoutMode === 'vertical') {
      const paperWrap = el('div', 'paper-cluster-stage');

      const topBar = el('div', 'stage-mode-bar');
      topBar.appendChild(buildClusterProgressStrip());
      topBar.appendChild(buildLayoutModeSwitcher());
      paperWrap.appendChild(topBar);

      // Gather evidence clauses across active question (or union of revealed cluster if needed)
      const activeEvidence = reveal ? q.evidenceClauses : [];
      const passagePanel = el('section', 'passage-panel is-paper-mode');
      passagePanel.setAttribute('aria-label', 'Ngữ liệu chùm câu hỏi');

      const pHead = el('div', 'passage-head');
      const pHeadText = el('div');
      pHeadText.appendChild(el('div', 'passage-eyebrow', 'Ngữ liệu chùm đánh số • Đề giấy'));
      pHeadText.appendChild(el('h3', 'passage-title', q.clusterTitle || 'Văn bản ngữ liệu'));
      pHead.appendChild(pHeadText);
      passagePanel.appendChild(pHead);

      const pBody = el('div', 'passage-body');
      appendPassageWithClauses(pBody, q.passage, activeEvidence, reveal);
      passagePanel.appendChild(pBody);

      const paperSrc = buildPassageSourceElement(q);
      if (paperSrc) {
        passagePanel.appendChild(paperSrc);
      }
      paperWrap.appendChild(passagePanel);

      const qListWrap = el('div', 'paper-cluster-questions');
      clusterSiblings.forEach(({ it, idx }) => {
        const sibAns = answers[it.q.id];
        const cardEl = el('article', 'question-card paper-question-card' + (idx === index ? ' is-active-paper-q' : ''));
        cardEl.appendChild(buildQuestionCardElement(it, {
          number: idx + 1,
          total: items.length,
          selectedChoice: sibAns,
          reveal,
          readOnly: reveal,
          hideHints,
          subject,
          justAnsweredIdx: mHint && mHint.justAnsweredCluster && idx === index && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
          animateExplanation: Boolean(mHint && mHint.justAnsweredCluster && reveal),
          onChoose: (optIdx) => onChooseMcq(optIdx, idx),
          onOptionHoverClause: (clauseNums, isHover) => setPassageHoverHighlight(paperWrap, clauseNums, isHover),
          onJumpClause: (cNum) => scrollAndHighlightClause(paperWrap, cNum)
        }));
        qListWrap.appendChild(cardEl);
      });
      paperWrap.appendChild(qListWrap);

      stageEl.appendChild(paperWrap);
      if (motion && typeof motion.animateQuestionTransition === 'function') {
        motion.animateQuestionTransition(stageEl, paperWrap, { index, qId: item.q.id, clusterId: q.clusterId, clusterOnly: true });
      }
      renderMathIn(stageEl);
      return;
    }

    // Split Passage Cluster Mode (Sticky Left Passage + Right Tabs & Single Card)
    const splitWrap = el('div', 'split-reading-stage');

    const passagePanel = el('aside', 'passage-panel' + (S.ui.mobilePassageCollapsed ? ' is-collapsed' : ''));
    passagePanel.setAttribute('aria-label', 'Ngữ liệu chùm câu hỏi');

    const toggleBtn = el('button', 'passage-toggle-bar');
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', String(!S.ui.mobilePassageCollapsed));
    toggleBtn.appendChild(el('span', '', S.ui.mobilePassageCollapsed ? '▸ Mở Ngữ liệu chùm để đối chiếu' : '▾ Thu gọn Ngữ liệu chùm'));
    toggleBtn.appendChild(el('span', 'pill pill-neutral', `Câu ${index + 1}`));
    toggleBtn.addEventListener('click', () => {
      S.ui.mobilePassageCollapsed = !S.ui.mobilePassageCollapsed;
      passagePanel.classList.toggle('is-collapsed', S.ui.mobilePassageCollapsed);
      toggleBtn.setAttribute('aria-expanded', String(!S.ui.mobilePassageCollapsed));
      toggleBtn.firstChild.textContent = S.ui.mobilePassageCollapsed ? '▸ Mở Ngữ liệu chùm để đối chiếu' : '▾ Thu gọn Ngữ liệu chùm';
    });
    passagePanel.appendChild(toggleBtn);

    const pHead = el('div', 'passage-head');
    const pHeadText = el('div');
    pHeadText.appendChild(el('div', 'passage-eyebrow', 'Ngữ liệu chùm đánh số'));
    pHeadText.appendChild(el('h3', 'passage-title', q.clusterTitle || 'Văn bản ngữ liệu'));
    pHead.appendChild(pHeadText);
    passagePanel.appendChild(pHead);

    const pBody = el('div', 'passage-body');
    appendPassageWithClauses(pBody, q.passage, q.evidenceClauses, reveal);
    passagePanel.appendChild(pBody);

    const splitSrc = buildPassageSourceElement(q);
    if (splitSrc) {
      passagePanel.appendChild(splitSrc);
    }

    const rightCol = el('div', 'split-question-col');

    const modeBar = el('div', 'stage-mode-bar');
    modeBar.appendChild(buildClusterProgressStrip());
    modeBar.appendChild(buildLayoutModeSwitcher());
    rightCol.appendChild(modeBar);

    if (clusterSiblings.length > 1) {
      const tabsWrap = el('div', 'cluster-tabs');
      tabsWrap.setAttribute('role', 'tablist');
      tabsWrap.setAttribute('aria-label', 'Các câu hỏi trong chùm ngữ liệu');

      clusterSiblings.forEach(({ it, idx }) => {
        const sibAns = answers[it.q.id];
        const sibHas = typeof sibAns === 'number';

        const tabBtn = el('button', 'cluster-tab-btn');
        tabBtn.type = 'button';
        tabBtn.setAttribute('role', 'tab');
        tabBtn.setAttribute('aria-selected', String(idx === index));
        if (idx === index) tabBtn.classList.add('active');

        let mark = '';
        if (reveal) {
          const isOk = sibHas && sibAns === it.correctIdx;
          tabBtn.classList.add(isOk ? 'is-correct' : 'is-wrong');
          mark = isOk ? ' ✓' : ' ✕';
        } else if (sibHas) {
          tabBtn.classList.add('is-answered');
          mark = ' •';
        }

        tabBtn.textContent = `Câu ${idx + 1}${mark}`;
        tabBtn.addEventListener('click', () => {
          if (typeof onJump === 'function') onJump(idx);
        });
        tabsWrap.appendChild(tabBtn);
      });
      rightCol.appendChild(tabsWrap);
    }

    const cardEl = el('article', 'question-card');
    cardEl.appendChild(buildQuestionCardElement(item, {
      number: index + 1,
      total: items.length,
      selectedChoice: ansVal,
      reveal,
      readOnly: reveal,
      hideHints,
      subject,
      justAnsweredIdx: mHint && typeof mHint.justAnsweredMcqIdx === 'number' ? mHint.justAnsweredMcqIdx : undefined,
      animateExplanation: Boolean(mHint && mHint.justAnsweredCluster && reveal),
      onChoose: onChooseMcq,
      onOptionHoverClause: (clauseNums, isHover) => setPassageHoverHighlight(splitWrap, clauseNums, isHover),
      onJumpClause: (cNum) => scrollAndHighlightClause(splitWrap, cNum)
    }));

    rightCol.appendChild(cardEl);
    splitWrap.append(passagePanel, rightCol);
    stageEl.appendChild(splitWrap);
    if (motion && typeof motion.animateQuestionTransition === 'function') {
      motion.animateQuestionTransition(stageEl, cardEl, { index, qId: item.q.id, clusterId: q.clusterId });
    }
    renderMathIn(stageEl);
  }


  window.Zincate.register('Components.questionCard', {
    wrapRevealGrid,
    buildQuestionCardElement,
    buildTrueFalseCardElement,
    setReadingLayout,
    buildLayoutModeSwitcher,
    scrollAndHighlightClause,
    renderQuestionStage
  });

})();

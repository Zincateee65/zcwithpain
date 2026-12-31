/* ==========================================================================
   Zincate PDF Export — Objective Exam Builder & Renderer
   Reads part point allocations dynamically from subject.examConfig.parts
   (zero hardcoded subject codes like COMM005).
   ========================================================================== */
import type { SubjectMeta } from '../../types/schema';
import {
  LETTERS,
  TF_KEYS,
  buildDatasetBase,
  escapeHtml,
  formatPrintText,
  formatPassageText,
  formatRichBlock,
  formatScore,
  formatSourceLine,
  resolveStimulusTaskItem,
  stripMarkupForLength
} from './format-helpers';
import type {
  ObjectivePrintDataset,
  PrintClusterGroup,
  PrintMcqItem,
  PrintTrueFalseGroup
} from './types';

function resolveMcqOptions(item: Record<string, unknown>): { options: string[]; correctIdx: number } {
  const q = (item && item.q && typeof item.q === 'object') ? (item.q as Record<string, unknown>) : item;
  if (Array.isArray(item.displayOptions) && item.displayOptions.length === 4) {
    const order = Array.isArray(item.optOrder) ? item.optOrder : null;
    const rawIdx = typeof item.correctIdx === 'number' && item.correctIdx >= 0 && item.correctIdx < 4
      ? item.correctIdx
      : (order ? order.indexOf(q.answer) : Number(q.answer));
    return {
      options: item.displayOptions.map((o) => String(o)),
      correctIdx: rawIdx >= 0 && rawIdx < 4 ? rawIdx : 0
    };
  }
  const opts = Array.isArray(q.options) ? q.options.map((o) => String(o)) : ['', '', '', ''];
  const cIdx = typeof q.answer === 'number' && q.answer >= 0 && q.answer < 4 ? q.answer : 0;
  return { options: opts, correctIdx: cIdx };
}

export function buildObjectiveDataset(
  subject: Partial<SubjectMeta> | undefined,
  examData: Record<string, unknown> | undefined
): ObjectivePrintDataset {
  const base = buildDatasetBase(subject, examData);
  const partsCfg = Array.isArray(subject?.examConfig?.parts) ? subject!.examConfig!.parts! : [];
  const mcqPart = partsCfg.find((p) => p.type === 'mcq');
  const tfPart = partsCfg.find((p) => p.type === 'true_false_group');

  const list = Array.isArray(examData?.items) ? (examData!.items as Record<string, unknown>[]) : [];
  const mcqs: PrintMcqItem[] = [];
  const tfGroups: PrintTrueFalseGroup[] = [];
  const clusters: PrintClusterGroup[] = [];
  const clusterById = new Map<string, PrintClusterGroup>();

  list.forEach((item) => {
    const q = (item && item.q && typeof item.q === 'object') ? (item.q as Record<string, unknown>) : item;
    if (!q) return;

    if (q.type === 'true_false_group' && Array.isArray(q.statements)) {
      tfGroups.push({
        type: 'true_false_group',
        number: 0,
        context: String(q.context || ''),
        tasks: Array.isArray(q.tasks) ? (q.tasks as PrintTrueFalseGroup['tasks']) : [],
        prompt: String(q.prompt || q.question || 'Xác định tính Đúng hoặc Sai của các nhận định sau:'),
        statements: (q.statements as Record<string, unknown>[]).map((st, idx) => ({
          key: String(st.key || st.id || TF_KEYS[idx] || idx + 1).toLowerCase(),
          text: String(st.text || ''),
          answer: Boolean(st.answer),
          explanation: String(st.explanation || ''),
          correction: String(st.correction || '')
        })),
        takeaway: String(q.takeaway || '')
      });
      return;
    }

    const { options, correctIdx } = resolveMcqOptions(item);
    const cleanMcq: PrintMcqItem = {
      type: q.type === 'passage_mcq' ? 'passage_mcq' : 'mcq',
      number: 0,
      context: String(q.context || ''),
      question: String(q.question || ''),
      options,
      correctIdx,
      correctLetter: LETTERS[correctIdx] || 'A',
      explanation: String(q.explanation || '')
    };

    if (q.type === 'passage_mcq') {
      const clKey = String(q.clusterId || q.passage || `cluster-${clusters.length + 1}`);
      let group = clusterById.get(clKey);
      if (!group) {
        group = {
          passage: String(q.passage || ''),
          source: String(q.clusterSource || ''),
          sourceTitle: String(q.clusterSourceTitle || ''),
          sourceOrg: String(q.clusterSourceOrg || ''),
          sourceDate: String(q.clusterSourceDate || ''),
          startNum: 0,
          endNum: 0,
          questions: []
        };
        clusterById.set(clKey, group);
        clusters.push(group);
      }
      group.questions.push(cleanMcq);
    } else {
      mcqs.push(cleanMcq);
    }
  });

  const allMcqs: PrintMcqItem[] = [];
  const allItems: (PrintMcqItem | PrintTrueFalseGroup)[] = [];
  let num = 1;

  mcqs.forEach((m) => {
    m.number = num++;
    allMcqs.push(m);
    allItems.push(m);
  });

  clusters.forEach((cl) => {
    cl.startNum = num;
    cl.questions.forEach((m) => {
      m.number = num++;
      allMcqs.push(m);
      allItems.push(m);
    });
    cl.endNum = num - 1;
  });

  tfGroups.forEach((tf) => {
    tf.number = num++;
    allItems.push(tf);
  });

  const part1Points = typeof mcqPart?.points === 'number'
    ? mcqPart.points
    : (typeof subject?.examConfig?.mcqPoints === 'number' ? Math.round(mcqs.length * subject.examConfig.mcqPoints * 100) / 100 : null);
  const part2Points = typeof tfPart?.points === 'number'
    ? tfPart.points
    : (Array.isArray(base.tfScoringScale) && base.tfScoringScale.length > 0 && tfGroups.length > 0
      ? Math.round(tfGroups.length * Number(base.tfScoringScale[base.tfScoringScale.length - 1] || 0) * 100) / 100
      : null);

  return {
    ...base,
    format: 'objective',
    mcqs,
    clusters,
    tfGroups,
    allMcqs,
    allItems,
    hasMultipleParts: (tfGroups.length > 0 && mcqs.length > 0) || (clusters.length > 0 && mcqs.length > 0),
    part1Points,
    part2Points
  };
}

function renderOptionsBlock(options: string[]): string {
  const cleanLens = options.map((o) => stripMarkupForLength(o).length);
  const maxLen = Math.max(...cleanLens, 0);

  if (maxLen <= 22) {
    const cells = options.map((opt, idx) => (
      `<td class="opt-cell-4"><span class="opt-inline-wrap"><strong class="opt-inline-key">${LETTERS[idx]}.</strong> ${formatPrintText(opt)}</span></td>`
    )).join('');
    return `<table class="opts-table opts-4col"><tbody><tr>${cells}</tr></tbody></table>`;
  }

  if (maxLen <= 44) {
    const row1 = `<tr>
      <td class="opt-key-2">${LETTERS[0]}.</td><td class="opt-val-2">${formatPrintText(options[0])}</td>
      <td class="opt-key-2 opt-col-gap">${LETTERS[1]}.</td><td class="opt-val-2">${formatPrintText(options[1])}</td>
    </tr>`;
    const row2 = `<tr>
      <td class="opt-key-2">${LETTERS[2]}.</td><td class="opt-val-2">${formatPrintText(options[2])}</td>
      <td class="opt-key-2 opt-col-gap">${LETTERS[3]}.</td><td class="opt-val-2">${formatPrintText(options[3])}</td>
    </tr>`;
    return `<table class="opts-table opts-2col"><tbody>${row1}${row2}</tbody></table>`;
  }

  return options.map((opt, idx) => (
    `<div class="q-opt"><span class="q-opt-key">${LETTERS[idx]}.</span>${formatPrintText(opt)}</div>`
  )).join('\n  ');
}

function renderMcqBlock(q: PrintMcqItem): string {
  const hasContext = Boolean(q.context && String(q.context).trim());
  const totalPlainChars = stripMarkupForLength(q.question).length
    + q.options.reduce((s, o) => s + stripMarkupForLength(o).length, 0);
  const cls = !hasContext && totalPlainChars < 220 ? 'q-item q-mcq q-mcq--compact' : 'q-item q-mcq';
  const lead = `<strong>Câu ${q.number}:</strong> `;

  if (hasContext) {
    return `<div class="${cls}">
  <div class="q-context">${formatRichBlock(q.context, lead)}</div>
  <div class="q-stem">${formatPrintText(q.question)}</div>
  ${renderOptionsBlock(q.options)}
</div>`;
  }

  return `<div class="${cls}">
  <div class="q-stem">${lead}${formatPrintText(q.question)}</div>
  ${renderOptionsBlock(q.options)}
</div>`;
}

function renderTrueFalseBlock(tf: PrintTrueFalseGroup): string {
  const hasContext = Boolean(tf.context);
  const leadHtml = hasContext
    ? `<div class="tf-context"><strong>Câu ${tf.number}:</strong> ${formatPrintText(tf.context)}</div>`
    : '';
  const tasksHtml = tf.tasks.length
    ? tf.tasks.map((t, i) => {
      const item = resolveStimulusTaskItem(t, i, tf);
      if (item.mode === 'badge' && item.label) {
        return `<div class="tf-task tf-task--labeled"><span class="tf-task-bullet-print">–</span><strong class="tf-task-label-print">${escapeHtml(item.label)}:</strong> ${formatPrintText(item.text)}</div>`;
      }
      if (item.mode === 'plain' && item.listStyle !== 'numbered') {
        return `<div class="tf-task tf-task--plain"><span class="tf-task-bullet-print">–</span>${formatPrintText(item.text)}</div>`;
      }
      return `<div class="tf-task"><span class="tf-task-num">${escapeHtml(item.indexText || String(i + 1))}.</span>${formatPrintText(item.text)}</div>`;
    }).join('\n  ')
    : '';
  const promptHtml = hasContext
    ? `<div class="tf-prompt">${formatPrintText(tf.prompt)}</div>`
    : `<div class="tf-prompt"><strong>Câu ${tf.number}:</strong> ${formatPrintText(tf.prompt)}</div>`;
  const stmtsHtml = tf.statements.map((st) => (
    `<div class="tf-stmt"><span class="tf-stmt-key">${escapeHtml(st.key)})</span>${formatPrintText(st.text)}</div>`
  )).join('\n  ');
  return `<div class="tf-item">
  ${leadHtml}
  ${tasksHtml}
  ${promptHtml}
  ${stmtsHtml}
</div>`;
}

export function renderObjectiveBody(dataset: ObjectivePrintDataset): string {
  const sections: string[] = [];

  if (dataset.tfGroups.length > 0 && dataset.mcqs.length > 0) {
    const p1End = dataset.mcqs.length;
    const p1Pts = dataset.part1Points !== null ? ` (${formatScore(dataset.part1Points)} điểm)` : '';
    sections.push(`<div class="section-header"><div class="part-heading">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (Câu 1 – Câu ${p1End}${p1Pts})</div></div>`);
  }

  sections.push(dataset.mcqs.map(renderMcqBlock).join('\n'));

  dataset.clusters.forEach((cl) => {
    const srcLine = formatSourceLine(cl);
    const qHtml = cl.questions.map(renderMcqBlock).join('\n');
    sections.push(`<div class="cluster-block">
  <div class="cluster-lead">Đọc đoạn trích sau và trả lời các câu hỏi từ Câu ${cl.startNum} đến Câu ${cl.endNum}:</div>
  <div class="passage-box">
    <div class="passage-text">${formatPassageText(cl.passage)}</div>
    ${srcLine ? `<div class="passage-source">${formatPrintText(srcLine)}</div>` : ''}
  </div>
  ${qHtml}
</div>`);
  });

  if (dataset.tfGroups.length > 0) {
    const firstTf = dataset.tfGroups[0].number;
    const lastTf = dataset.tfGroups[dataset.tfGroups.length - 1].number;
    const p2Pts = dataset.part2Points !== null ? ` (${formatScore(dataset.part2Points)} điểm)` : '';
    sections.push(`<div class="section-header">
  <div class="part-heading">PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (Câu ${firstTf} – Câu ${lastTf}${p2Pts})</div>
  <div class="part-note"><em>Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn <strong>Đúng</strong> hoặc <strong>Sai</strong>.</em></div>
</div>`);
    sections.push(dataset.tfGroups.map(renderTrueFalseBlock).join('\n'));
  }

  return sections.join('\n');
}

export function renderObjectiveBackMatter(dataset: ObjectivePrintDataset, includeExp: boolean): string {
  const parts: string[] = [];
  parts.push(`<h1 class="ak-heading">ĐÁP ÁN ĐỀ THI ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
  parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng số: ${dataset.allItems.length} câu</div>`);

  if (dataset.allMcqs.length) {
    const total = dataset.allMcqs.length;
    const cols = 4;
    const rowsPerCol = Math.ceil(total / cols);
    const headerCells: string[] = [];
    for (let c = 0; c < cols; c++) {
      headerCells.push('<th class="ak-th ak-num">Câu</th><th class="ak-th ak-ans">Đáp án</th>');
    }
    const bodyRows: string[] = [];
    for (let r = 0; r < rowsPerCol; r++) {
      const cells: string[] = [];
      for (let c = 0; c < cols; c++) {
        const q = dataset.allMcqs[c * rowsPerCol + r];
        if (q) cells.push(`<td class="ak-td ak-num">${q.number}</td><td class="ak-td ak-ans">${q.correctLetter}</td>`);
        else cells.push('<td class="ak-td ak-num"></td><td class="ak-td ak-ans"></td>');
      }
      bodyRows.push(`<tr>${cells.join('')}</tr>`);
    }
    if (dataset.tfGroups.length) {
      parts.push('<div class="ak-sub-heading">Phần I. Bảng đáp án trắc nghiệm nhiều lựa chọn</div>');
    }
    parts.push(`<table class="ak-table"><thead><tr>${headerCells.join('')}</tr></thead><tbody>${bodyRows.join('')}</tbody></table>`);
  }

  if (dataset.tfGroups.length) {
    parts.push('<div class="ak-sub-heading">Phần II. Đáp án câu hỏi Đúng / Sai</div>');
    const tfRows = dataset.tfGroups.map((tf) => {
      const items = tf.statements.map((st) => `<strong>${escapeHtml(st.key)})</strong> ${st.answer ? 'Đ' : 'S'}`).join(' &ndash; ');
      return `<div class="ak-tf-row"><strong>Câu ${tf.number}:</strong> ${items}</div>`;
    }).join('\n');
    const scaleNote = dataset.tfScoringScale && dataset.tfScoringScale.length >= 5
      ? `<div class="ak-note"><em>Thang điểm lũy tiến Bộ GD&amp;ĐT mỗi câu: 1 ý đúng = ${formatScore(dataset.tfScoringScale[1])}đ; 2 ý = ${formatScore(dataset.tfScoringScale[2])}đ; 3 ý = ${formatScore(dataset.tfScoringScale[3])}đ; 4 ý = ${formatScore(dataset.tfScoringScale[4])}đ.</em></div>`
      : '';
    parts.push(`<div class="ak-tf-list">\n${tfRows}\n</div>${scaleNote}`);
  }

  if (includeExp) {
    parts.push('<div class="exp-section"><h2 class="exp-heading">GIẢI THÍCH CHI TIẾT</h2>');
    dataset.allMcqs.forEach((q) => {
      const expText = q.explanation ? formatPrintText(q.explanation) : '<em>(Không có giải thích bổ sung.)</em>';
      parts.push(`<div class="exp-item"><strong>Câu ${q.number} (${q.correctLetter}):</strong> ${expText}</div>`);
    });
    dataset.tfGroups.forEach((tf) => {
      parts.push(`<div class="exp-tf-group">
  <div class="exp-tf-head"><strong>Câu ${tf.number} (Đúng / Sai):</strong></div>
  ${tf.statements.map((st) => `<div class="exp-item exp-tf-line"><strong>${escapeHtml(st.key)}) [${st.answer ? 'Đúng' : 'Sai'}]:</strong> ${formatPrintText(st.explanation || '')}${!st.answer && st.correction ? ` <em>(Sửa đúng: ${formatPrintText(st.correction)})</em>` : ''}</div>`).join('')}
  ${tf.takeaway ? `<div class="exp-takeaway"><strong>Ghi nhớ:</strong> ${formatPrintText(tf.takeaway)}</div>` : ''}
</div>`);
    });
    parts.push('</div>');
  }

  return parts.join('\n');
}

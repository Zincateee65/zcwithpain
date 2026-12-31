/* ==========================================================================
   Zincate PDF Export — Math Proof Exam Builder & Renderer (MATH211A)
   ========================================================================== */
import type { SubjectMeta } from '../../types/schema';
import {
  buildDatasetBase,
  escapeHtml,
  formatMathSubpartsBlock,
  formatRubricLine,
  formatScore
} from './format-helpers';
import type { MathProofPrintDataset, MathProofPrintQuestion } from './types';

export function buildMathProofDataset(
  subject: Partial<SubjectMeta> | undefined,
  examData: Record<string, unknown> | undefined
): MathProofPrintDataset {
  const base = buildDatasetBase(subject, examData);
  const rawQuestions = Array.isArray(examData?.questions) ? (examData!.questions as Record<string, unknown>[]) : [];
  const questions: MathProofPrintQuestion[] = rawQuestions.map((q, idx) => ({
    number: Number(q.number || idx + 1),
    label: String(q.label || `Câu ${q.number || idx + 1}`),
    points: Number(q.points || 0),
    statement: String(q.statement || ''),
    solutionHint: String(q.solutionHint || ''),
    rubric: Array.isArray(q.rubric) ? (q.rubric as MathProofPrintQuestion['rubric']) : []
  }));
  const totalPts = questions.reduce((s, q) => s + q.points, 0) || base.maxScore;
  return { ...base, format: 'math-proof', maxScore: totalPts, questions };
}

export function renderMathProofBody(dataset: MathProofPrintDataset): string {
  return dataset.questions.map((q) => (
    `<div class="q-item mp-q-item">
  <div class="mp-q-head"><strong>${escapeHtml(q.label)} (${formatScore(q.points)} điểm):</strong></div>
  <div class="mp-q-body">${formatMathSubpartsBlock(q.statement)}</div>
</div>`
  )).join('\n');
}

export function renderMathProofBackMatter(dataset: MathProofPrintDataset, includeExp: boolean): string {
  const parts: string[] = [];
  parts.push(`<h1 class="ak-heading">THANG ĐIỂM &amp; BAREM ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
  parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng điểm: ${formatScore(dataset.maxScore)} điểm</div>`);

  const sumRows = dataset.questions.map((q) => {
    const rubHtml = q.rubric.length
      ? `<ul class="rubric-ul">${q.rubric.map((r) => `<li>${formatRubricLine(r)}</li>`).join('')}</ul>`
      : '<em>Chấm theo tính chặt chẽ và đầy đủ của các bước chứng minh.</em>';
    return `<tr>
  <td class="ak-td" style="width:14%; font-weight:bold;">${escapeHtml(q.label)}</td>
  <td class="ak-td" style="width:14%; font-weight:bold;">${formatScore(q.points)} điểm</td>
  <td class="ak-td" style="text-align:left; vertical-align:top;">${rubHtml}</td>
</tr>`;
  }).join('');
  parts.push(`<table class="ak-table">
  <thead><tr><th class="ak-th" style="width:14%;">Câu</th><th class="ak-th" style="width:14%;">Điểm</th><th class="ak-th" style="text-align:left;">Tóm tắt Barem chấm điểm</th></tr></thead>
  <tbody>${sumRows}</tbody>
</table>`);

  if (includeExp) {
    parts.push('<div class="exp-section"><h2 class="exp-heading">HƯỚNG DẪN GIẢI CHI TIẾT</h2>');
    dataset.questions.forEach((q) => {
      const solHtml = q.solutionHint
        ? `<div class="mp-sol-body">${formatMathSubpartsBlock(q.solutionHint, { splitLines: true })}</div>`
        : '<em>(Không có hướng dẫn giải bổ sung.)</em>';
      parts.push(`<div class="mp-sol-block">
  <div class="mp-sol-head"><strong>${escapeHtml(q.label)} (${formatScore(q.points)} điểm):</strong></div>
  ${solHtml}
</div>`);
    });
    parts.push('</div>');
  }

  return parts.join('\n');
}

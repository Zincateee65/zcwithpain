/* ==========================================================================
   Zincate PDF Export — Essay Exam Builder & Renderer (MATH352A)
   ========================================================================== */
import type { SubjectMeta } from '../../types/schema';
import {
  buildDatasetBase,
  compileMathInHtml,
  escapeHtml,
  formatScore,
  resolveAssetUrl,
  sanitizeMathEscapes
} from './format-helpers';
import type { EssayPrintDataset, EssayPrintQuestion } from './types';

export function buildEssayDataset(
  subject: Partial<SubjectMeta> | undefined,
  examData: Record<string, unknown> | undefined
): EssayPrintDataset {
  const base = buildDatasetBase(subject, examData);
  const rawQuestions = Array.isArray(examData?.questions) ? (examData!.questions as Record<string, unknown>[]) : [];
  const questions: EssayPrintQuestion[] = rawQuestions.map((q, idx) => ({
    number: Number(q.number || idx + 1),
    points: Number(q.points || 0),
    part: String(q.part || ''),
    promptHtml: String(q.promptHtml || sanitizeMathEscapes(q.prompt || '')),
    statementText: q.statementText ? sanitizeMathEscapes(q.statementText) : '',
    figureUrl: q.figure ? resolveAssetUrl(String(q.figure)) : '',
    figureCaption: String(q.figureCaption || ''),
    rubricLines: Array.isArray(q.rubricLines) ? q.rubricLines.map(String) : [],
    answerHtml: String(q.answerHtml || ''),
    exampleHtml: String(q.exampleHtml || ''),
    steps: Array.isArray(q.steps) ? (q.steps as { label: string; content?: string }[]) : [],
    extensionHtml: String(q.extensionHtml || '')
  }));
  const totalPts = questions.reduce((s, q) => s + q.points, 0) || base.maxScore;
  return { ...base, format: 'essay', maxScore: totalPts, questions };
}

function renderEssayQuestionPrompt(q: EssayPrintQuestion): string {
  if (q.statementText) {
    const directive = q.promptHtml ? q.promptHtml.split(/<br\s*\/?>\s*<br\s*\/?>/i)[0] : '';
    return `${compileMathInHtml(directive)}<div class="print-q-statement">${compileMathInHtml(q.statementText)}</div>`;
  }
  const raw = q.promptHtml || '';
  if (/<br\s*\/?>\s*<br\s*\/?>/i.test(raw)) {
    const parts = raw.split(/<br\s*\/?>\s*<br\s*\/?>/i);
    return `${compileMathInHtml(parts[0])}<div class="print-q-statement">${compileMathInHtml(parts.slice(1).join('<br>'))}</div>`;
  }
  return compileMathInHtml(raw);
}

export function renderEssayBody(dataset: EssayPrintDataset): string {
  const part1 = dataset.questions.filter((q) => q.number <= 3);
  const part2 = dataset.questions.filter((q) => q.number > 3);
  const sections: string[] = [];

  if (part1.length) {
    const p1Pts = part1.reduce((s, q) => s + q.points, 0);
    if (part2.length) {
      sections.push(`<div class="part-heading">PHẦN I. LÝ THUYẾT CHUNG (${formatScore(p1Pts)} điểm)</div>`);
    }
    part1.forEach((q) => {
      sections.push(`<div class="q-item essay-q-item">
  <div class="q-stem"><strong>Câu ${q.number} (${formatScore(q.points)} điểm):</strong> ${renderEssayQuestionPrompt(q)}</div>
</div>`);
    });
  }

  if (part2.length) {
    const p2Pts = part2.reduce((s, q) => s + q.points, 0);
    sections.push(`<div class="part-heading">PHẦN II. THỰC HÀNH SƯ PHẠM — DÀNH CHO HỆ CLC (${formatScore(p2Pts)} điểm)</div>`);
    part2.forEach((q) => {
      const figHtml = q.figureUrl
        ? `<div class="print-figure"><img src="${escapeHtml(q.figureUrl)}" alt="Hình minh họa Câu ${q.number}" />${q.figureCaption ? `<div class="print-fig-caption">${compileMathInHtml(q.figureCaption)}</div>` : ''}</div>`
        : '';
      sections.push(`<div class="q-item essay-q-item">
  <div class="q-stem"><strong>Câu ${q.number} (${formatScore(q.points)} điểm):</strong> ${renderEssayQuestionPrompt(q)}</div>
  ${figHtml}
</div>`);
    });
  }

  return sections.join('\n');
}

export function renderEssayBackMatter(dataset: EssayPrintDataset, includeExp: boolean): string {
  const parts: string[] = [];
  parts.push(`<h1 class="ak-heading">THANG ĐIỂM &amp; BAREM ${escapeHtml(dataset.subjectCode)} — MÃ ĐỀ ${escapeHtml(dataset.examCode)}</h1>`);
  parts.push(`<div class="ak-sub">Học phần: ${escapeHtml(dataset.subjectTitle)} • Tổng điểm: ${formatScore(dataset.maxScore)} điểm</div>`);

  const sumRows = dataset.questions.map((q) => {
    const rubHtml = q.rubricLines.length
      ? `<ul class="rubric-ul">${q.rubricLines.map((ln) => `<li>${compileMathInHtml(ln)}</li>`).join('')}</ul>`
      : '<em>Chấm theo mức độ đầy đủ, chính xác của nội dung và ví dụ minh họa.</em>';
    return `<tr>
  <td class="ak-td" style="width:14%; font-weight:bold;">Câu ${q.number}</td>
  <td class="ak-td" style="width:14%; font-weight:bold;">${formatScore(q.points)} điểm</td>
  <td class="ak-td" style="text-align:left; vertical-align:top;">${rubHtml}</td>
</tr>`;
  }).join('');
  parts.push(`<table class="ak-table">
  <thead><tr><th class="ak-th" style="width:14%;">Câu</th><th class="ak-th" style="width:14%;">Điểm</th><th class="ak-th" style="text-align:left;">Tóm tắt yêu cầu &amp; Barem chấm</th></tr></thead>
  <tbody>${sumRows}</tbody>
</table>`);

  if (includeExp) {
    parts.push('<div class="exp-section"><h2 class="exp-heading">HƯỚNG DẪN ĐÁP ÁN CHI TIẾT</h2>');
    dataset.questions.forEach((q) => {
      const inner: string[] = [];
      if (q.answerHtml) inner.push(`<div class="essay-ans-body">${compileMathInHtml(q.answerHtml)}</div>`);
      if (q.exampleHtml) inner.push(`<div class="essay-ans-example"><strong>Ví dụ minh họa:</strong>${compileMathInHtml(q.exampleHtml)}</div>`);
      if (q.steps.length) {
        q.steps.forEach((st) => {
          inner.push(`<div class="essay-ans-step"><div class="essay-ans-step-label"><strong>${escapeHtml(st.label)}</strong></div><div class="essay-ans-step-body">${compileMathInHtml(st.content || '')}</div></div>`);
        });
      }
      if (q.extensionHtml) inner.push(`<div class="essay-ans-example"><strong>Mở rộng sư phạm:</strong> ${compileMathInHtml(q.extensionHtml)}</div>`);
      if (!inner.length) inner.push('<div class="exp-item"><em>(Chưa có hướng dẫn chi tiết cho câu này.)</em></div>');
      parts.push(`<div class="essay-sol-block">
  <div class="essay-sol-head"><strong>Câu ${q.number} (${formatScore(q.points)} điểm)</strong></div>
  ${inner.join('\n')}
</div>`);
    });
    parts.push('</div>');
  }

  return parts.join('\n');
}

/* ==========================================================================
   Zincate Copy-Question Utility (Error Reporting)
   Formats a question cleanly with its subject code and canonical ID so
   students can paste it directly when reporting a suspected content issue.
   ========================================================================== */
import type {
  EssayPracticalItem,
  EssayTheoryItem,
  MathExerciseItem,
  SubjectMeta
} from '../types/schema';
import { LETTERS, type ObjectiveSessionItem } from '../engines/objective/objective-logic';
import { copyToClipboard } from '../services/share-codec';

export function formatObjectiveQuestionForReport(
  subject: SubjectMeta,
  item: ObjectiveSessionItem,
  includeAnswer: boolean
): string {
  const q = item.q;
  const lines: string[] = [];
  const topicMeta = subject.topics.find((t) => t.id === q.topic);
  lines.push(`[Zincate · ${subject.code} · Mã câu: ${q.id}]`);
  if (topicMeta) {
    lines.push(`Chương: ${topicMeta.code}${q.sub ? ` · Mục: ${q.sub}` : ''}`);
  }
  if (q.passage) {
    lines.push('');
    lines.push(`Ngữ liệu: ${q.passage}`);
  } else if (q.context) {
    lines.push('');
    lines.push(`Ngữ cảnh: ${q.context}`);
  }
  lines.push('');
  lines.push(`Câu hỏi: ${q.question || q.prompt || ''}`);

  if (q.type === 'true_false_group' && Array.isArray(q.statements)) {
    q.statements.forEach((st) => {
      const ansTxt = includeAnswer ? ` [Đáp án: ${st.answer ? 'Đúng' : 'Sai'}]` : '';
      lines.push(`  ${st.key}) ${st.text}${ansTxt}`);
    });
  } else {
    const opts = item.displayOptions || q.options || [];
    opts.forEach((opt, idx) => {
      const isAns = includeAnswer && idx === item.correctIdx;
      lines.push(`  ${LETTERS[idx] || idx + 1}. ${opt}${isAns ? '  ← [Đáp án hiện tại]' : ''}`);
    });
  }

  const src = String(q.source || q.reference || q.clusterSource || '').trim();
  if (src) {
    lines.push('');
    lines.push(`Nguồn: ${src}`);
  }
  return lines.join('\n');
}

export function formatEssayTheoryForReport(subject: SubjectMeta, item: EssayTheoryItem): string {
  return [
    `[Zincate · ${subject.code} · Mã câu: ${item.id}]`,
    `Chương ${item.chapter}: ${item.title}`
  ].join('\n');
}

export function formatEssayQ4ForReport(subject: SubjectMeta, item: EssayPracticalItem): string {
  return [
    `[Zincate · ${subject.code} · Mã bài: ${item.id}]`,
    item.title ? `Tiêu đề: ${item.title}` : '',
    item.statement
  ].filter(Boolean).join('\n');
}

export function formatMathProofForReport(
  subject: SubjectMeta,
  item: { id: string; chapter?: number; title?: unknown; statement?: string }
): string {
  return [
    `[Zincate · ${subject.code} · Mã mục: ${item.id}]`,
    typeof item.chapter === 'number' ? `Chương ${item.chapter}` : '',
    typeof item.title === 'string' && item.title ? item.title : '',
    item.statement || ''
  ].filter(Boolean).join('\n');
}

export async function copyQuestionText(text: string): Promise<boolean> {
  return copyToClipboard(text);
}

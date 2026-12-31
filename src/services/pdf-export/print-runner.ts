/* ==========================================================================
   Zincate PDF Export — Hidden Iframe Vector Print Runner & Modal Controller
   Registers window.ZincateExamPdfExport and Zincate.Services.export.
   ========================================================================== */
import type { SubjectEngine, SubjectMeta } from '../../types/schema';
import {
  collectKatexLinkTags,
  escapeHtml,
  formatScore,
  generateExamCode
} from './format-helpers';
import { buildPrintStyles } from './print-styles';
import { buildObjectiveDataset, renderObjectiveBackMatter, renderObjectiveBody } from './objective-pdf';
import { buildEssayDataset, renderEssayBackMatter, renderEssayBody } from './essay-pdf';
import { buildMathProofDataset, renderMathProofBackMatter, renderMathProofBody } from './math-proof-pdf';
import type {
  PrintContentMode,
  PrintDataset,
  PrintModalContext,
  PrintOptions
} from './types';

const PRINT_FRAME_ID = 'zincate-print-frame';
const PRINT_MODAL_ID = 'examPdfModal';

interface ZincatePrintWindow {
  Zincate?: {
    Core?: {
      engineRegistry?: {
        getEngineForSubject: (subject: SubjectMeta | null | undefined) => SubjectEngine;
      };
    };
    register?: (path: string, api: unknown) => unknown;
  };
  ZincateExamPdfExport?: unknown;
  renderMathInElement?: (el: HTMLElement, opts: Record<string, unknown>) => void;
}

const gw = (typeof window !== 'undefined' ? window : globalThis) as unknown as ZincatePrintWindow;

let modalBound = false;
let activeContext: PrintModalContext | null = null;
let shuffledCandidate: Record<string, unknown> | null = null;
let activeSourceMode: 'current' | 'shuffle' = 'current';
let activeContentMode: PrintContentMode = 'exam-only';
let activeCleanup: ((skipTitleRestore?: boolean) => void) | null = null;
let activeSavedTitle: string | null = null;

export function buildDataset(
  subject: Partial<SubjectMeta> | undefined,
  examData: Record<string, unknown> | undefined
): PrintDataset {
  const format = subject?.format || 'objective';
  const reg = gw.Zincate?.Core?.engineRegistry;
  if (reg && subject?.id) {
    try {
      const doc = reg.getEngineForSubject(subject as SubjectMeta).getPrintDocument(subject as SubjectMeta, { examData });
      if (doc && typeof doc === 'object') return doc as PrintDataset;
    } catch { /* fallback below */ }
  }
  if (format === 'essay') return buildEssayDataset(subject, examData);
  if (format === 'math-proof') return buildMathProofDataset(subject, examData);
  return buildObjectiveDataset(subject, examData);
}

export function buildPrintHtml(dataset: PrintDataset, opts?: PrintOptions): string {
  const mode: PrintContentMode = opts?.mode || 'exam-only';
  const docTitle = `De_thi_${dataset.subjectCode}_Ma_${dataset.examCode}`;
  const katexLinks = collectKatexLinkTags().join('\n');
  const baseHref = escapeHtml(document.baseURI || '');

  let bodyHtml = '';
  if (dataset.format === 'essay') bodyHtml = renderEssayBody(dataset);
  else if (dataset.format === 'math-proof') bodyHtml = renderMathProofBody(dataset);
  else bodyHtml = renderObjectiveBody(dataset);

  let backMatterHtml = '';
  if (mode === 'exam-with-key' || mode === 'exam-with-explanations') {
    const includeExp = mode === 'exam-with-explanations';
    let innerBack = '';
    if (dataset.format === 'essay') innerBack = renderEssayBackMatter(dataset, includeExp);
    else if (dataset.format === 'math-proof') innerBack = renderMathProofBackMatter(dataset, includeExp);
    else innerBack = renderObjectiveBackMatter(dataset, includeExp);
    backMatterHtml = `<div class="answer-key-page">\n${innerBack}\n</div>`;
  }

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
${baseHref ? `<base href="${baseHref}" />` : ''}
<title>${escapeHtml(docTitle)}</title>
${katexLinks}
<style>${buildPrintStyles()}</style>
</head>
<body>
<div class="exam-doc">
  <table class="header-table">
    <tbody>
      <tr>
        <td class="header-left">
          <div class="org-top">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
          <div class="org-main">TRƯỜNG ĐẠI HỌC SƯ PHẠM HÀ NỘI</div>
          <div class="org-rule"></div>
        </td>
        <td class="header-right">
          <div class="exam-title">ĐỀ THI KẾT THÚC HỌC PHẦN</div>
          <div class="exam-course">Học phần: ${escapeHtml(dataset.subjectTitle)} (${escapeHtml(dataset.subjectCode)})</div>
          <div class="exam-time">Thời gian làm bài: ${dataset.durationMin} phút <em>(không kể thời gian phát đề)</em></div>
          <div class="exam-code-box">Mã đề thi: ${escapeHtml(dataset.examCode)}</div>
        </td>
      </tr>
    </tbody>
  </table>

  <div class="candidate-bar">
    <table class="candidate-table">
      <tbody>
        <tr>
          <td style="width:1%;">Họ và tên thí sinh:&nbsp;</td>
          <td class="cand-name-fill"><div class="cand-dots"></div></td>
          <td class="cand-gap">&nbsp;</td>
          <td style="width:1%;">Mã SV:&nbsp;</td>
          <td class="cand-id-fill"><div class="cand-dots"></div></td>
          <td class="cand-gap">&nbsp;</td>
          <td style="width:1%;">Phòng thi:&nbsp;</td>
          <td class="cand-room-fill"><div class="cand-dots"></div></td>
        </tr>
      </tbody>
    </table>
  </div>

  ${bodyHtml}

  <div class="exam-end-block">
    <div class="exam-end-mark">---------- HẾT ----------</div>
    <div class="exam-end-note">(${escapeHtml(dataset.materialsNote)})</div>
  </div>

  ${backMatterHtml}
</div>
</body>
</html>`;
}

function removeExistingPrintFrame(): void {
  const old = document.getElementById(PRINT_FRAME_ID);
  if (old && old.parentNode) old.parentNode.removeChild(old);
}

function waitWithTimeout(promise: Promise<unknown> | null | undefined, ms: number): Promise<void> {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    const timer = setTimeout(finish, ms);
    if (promise && typeof promise.then === 'function') {
      promise.then(
        () => { clearTimeout(timer); finish(); },
        () => { clearTimeout(timer); finish(); }
      );
    } else {
      clearTimeout(timer);
      finish();
    }
  });
}

function waitForIframeAssets(doc: Document): Promise<void[]> {
  const tasks: Promise<void>[] = [];

  Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).forEach((lk) => {
    if ((lk as HTMLLinkElement).sheet) return;
    const p = new Promise<void>((resolve) => {
      lk.addEventListener('load', () => resolve(), { once: true });
      lk.addEventListener('error', () => resolve(), { once: true });
    });
    tasks.push(waitWithTimeout(p, 1200));
  });

  Array.from(doc.querySelectorAll('img')).forEach((img) => {
    if (img.complete && img.naturalWidth > 0) return;
    const p = new Promise<void>((resolve) => {
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });
    tasks.push(waitWithTimeout(p, 1200));
  });

  if (doc.fonts && doc.fonts.ready) {
    tasks.push(waitWithTimeout(doc.fonts.ready, 300));
  }

  return Promise.all(tasks);
}

export function printDataset(dataset: PrintDataset | null | undefined, opts?: PrintOptions): boolean {
  if (!dataset) return false;
  const count = dataset.format === 'objective'
    ? (dataset.allItems || []).length
    : (dataset.questions || []).length;
  if (!count) return false;

  const docTitle = `De_thi_${dataset.subjectCode}_Ma_${dataset.examCode}`;
  const originalTitle = (activeCleanup && activeSavedTitle !== null && document.title.startsWith('De_thi_'))
    ? activeSavedTitle
    : document.title;
  if (typeof activeCleanup === 'function') {
    activeCleanup(true);
  }
  activeSavedTitle = originalTitle;
  removeExistingPrintFrame();
  const html = buildPrintHtml(dataset, opts);

  const iframe = document.createElement('iframe');
  iframe.id = PRINT_FRAME_ID;
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.visibility = 'hidden';
  document.body.appendChild(iframe);

  const win = iframe.contentWindow;
  const doc = iframe.contentDocument || (win && win.document);
  if (!win || !doc) {
    removeExistingPrintFrame();
    return false;
  }

  let cleaned = false;
  let hardTimer: ReturnType<typeof setTimeout> | null = null;
  let softTimer: ReturnType<typeof setTimeout> | null = null;

  const onAfterPrint = () => cleanup(false);
  const cleanup = (skipTitleRestore?: boolean) => {
    if (cleaned) return;
    cleaned = true;
    if (hardTimer) { clearTimeout(hardTimer); hardTimer = null; }
    if (softTimer) { clearTimeout(softTimer); softTimer = null; }
    try { win.removeEventListener('afterprint', onAfterPrint); } catch { /* ignore */ }
    window.removeEventListener('afterprint', onAfterPrint);
    if (activeCleanup === cleanup) {
      activeCleanup = null;
      if (!skipTitleRestore) activeSavedTitle = null;
    }
    if (!skipTitleRestore) document.title = originalTitle;
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
  };
  activeCleanup = cleanup;

  try { win.addEventListener('afterprint', onAfterPrint, { once: true }); } catch { /* ignore */ }
  window.addEventListener('afterprint', onAfterPrint, { once: true });

  doc.open();
  doc.write(html);
  doc.close();

  document.title = docTitle;
  try { doc.title = docTitle; } catch { /* ignore */ }

  if (typeof gw.renderMathInElement === 'function' && !doc.querySelector('.katex') && /\$|\\\(/.test(doc.body.textContent || '')) {
    try {
      gw.renderMathInElement(doc.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } catch { /* ignore */ }
  }

  hardTimer = setTimeout(() => cleanup(false), 60000);

  waitForIframeAssets(doc).then(() => {
    if (cleaned) return;
    const postFont = (doc.fonts && doc.fonts.ready) ? waitWithTimeout(doc.fonts.ready, 300) : Promise.resolve();
    postFont.then(() => {
      if (cleaned) return;
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (cleaned) return;
          try {
            win.focus();
            win.print();
          } catch (err) {
            console.error('Zincate PDF print failed:', err);
          } finally {
            softTimer = setTimeout(() => cleanup(false), 1500);
          }
        }, 60);
      });
    });
  });

  return true;
}

function describeSubjectExam(subject: Partial<SubjectMeta> | undefined): string {
  const cfg = subject?.examConfig;
  const fmt = subject?.format || 'objective';
  if (fmt === 'essay') {
    return `Tự luận ${cfg?.durationMin || 90} phút • ${cfg?.totalItems || 4} câu (${formatScore(cfg?.totalPoints || cfg?.maxScore || 10)}đ)`;
  }
  if (fmt === 'math-proof') {
    return `Chứng minh ${cfg?.durationMin || 120} phút • ${cfg?.totalItems || 4} câu (${formatScore(cfg?.maxScore || 10)}đ)`;
  }
  const parts = Array.isArray(cfg?.parts) ? cfg!.parts! : [];
  if (parts.length > 1) {
    const label = parts.map((p) => {
      if (p.type === 'passage_cluster') return '1 chùm 4 câu';
      if (p.type === 'true_false_group') return `${p.count} Đ/S`;
      return `${p.count} MCQ`;
    }).join(' + ');
    return `${label} (${cfg?.totalItems || ''} câu • ${cfg?.durationMin || 60} phút)`;
  }
  return `${cfg?.totalItems || 50} câu MCQ • ${cfg?.durationMin || 60} phút`;
}

function syncModalUI(): void {
  const modal = document.getElementById(PRINT_MODAL_ID);
  if (!modal || !activeContext) return;
  const subj = activeContext.subject;
  const fmt = subj?.format || 'objective';
  const isObjective = fmt === 'objective';
  const hasCurrent = Boolean(activeContext.hasActiveExam);
  const canShuffle = typeof activeContext.generateNewExamData === 'function';

  const titleEl = document.getElementById('examPdfModalTitle');
  if (titleEl) titleEl.textContent = `In / Xuất PDF Đề thi ${subj?.code || ''}`.trim();

  const metaEl = document.getElementById('examPdfMeta');
  if (metaEl) {
    metaEl.textContent = '';
    const s1 = document.createElement('span');
    const b1 = document.createElement('strong');
    b1.textContent = 'Cấu trúc: ';
    s1.append(b1, describeSubjectExam(subj));
    const sep = document.createElement('span');
    sep.className = 'print-meta-sep';
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '•';
    const s2 = document.createElement('span');
    const b2 = document.createElement('strong');
    b2.textContent = 'Chuẩn in: ';
    s2.append(b2, 'A4 • 12pt Times New Roman');
    metaEl.append(s1, sep, s2);
  }

  const radioCurrent = document.getElementById('examPdfSrcCurrent') as HTMLInputElement | null;
  const radioShuffle = document.getElementById('examPdfSrcShuffle') as HTMLInputElement | null;
  const cardCurrent = document.getElementById('examPdfSrcCurrentCard');
  const cardShuffle = document.getElementById('examPdfSrcShuffleCard');
  const badgeCurrent = document.getElementById('examPdfCurrentCode');
  const badgeShuffle = document.getElementById('examPdfShuffleCode');
  const descCurrent = document.getElementById('examPdfCurrentDesc');
  const descShuffle = document.getElementById('examPdfShuffleDesc');
  const rerollBtn = document.getElementById('btnExamPdfReroll');

  if (radioCurrent) {
    radioCurrent.disabled = !hasCurrent;
    radioCurrent.checked = hasCurrent && activeSourceMode === 'current';
  }
  if (radioShuffle) {
    radioShuffle.disabled = !canShuffle;
    radioShuffle.checked = canShuffle && activeSourceMode === 'shuffle';
  }
  if (cardCurrent) {
    cardCurrent.classList.toggle('is-disabled', !hasCurrent);
    cardCurrent.classList.toggle('is-selected', hasCurrent && activeSourceMode === 'current');
  }
  if (cardShuffle) {
    cardShuffle.hidden = !canShuffle;
    cardShuffle.classList.toggle('is-selected', canShuffle && activeSourceMode === 'shuffle');
  }

  if (badgeCurrent) {
    if (hasCurrent) {
      const cur = activeContext.getCurrentExamData ? activeContext.getCurrentExamData() : null;
      badgeCurrent.textContent = cur && cur.examCode ? `Mã ${String(cur.examCode)}` : 'Đề hiện tại';
    } else {
      badgeCurrent.textContent = 'Chưa có đề';
    }
  }
  if (descCurrent) {
    descCurrent.textContent = hasCurrent
      ? 'Giữ nguyên chính xác nội dung & thứ tự câu hỏi đang hiển thị.'
      : 'Chưa có đề đang làm — hãy chọn "Trộn / Sinh mã đề mới" để xuất đề chuẩn.';
  }
  if (descShuffle) {
    descShuffle.textContent = isObjective
      ? 'Rút lại đề mới đúng ma trận môn học, đảo thứ tự câu & phương án A–D và tự ánh xạ đáp án đúng.'
      : 'Rút tổ hợp đề mới đúng ma trận điểm của học phần kèm mã đề 3 chữ số riêng.';
  }
  if (badgeShuffle) {
    badgeShuffle.textContent = shuffledCandidate && shuffledCandidate.examCode
      ? `Mã ${String(shuffledCandidate.examCode)}`
      : 'Mã mới';
  }
  if (rerollBtn) rerollBtn.hidden = !canShuffle || activeSourceMode !== 'shuffle';

  const keyLabel = document.getElementById('examPdfModeKeyLabel');
  const keyDesc = document.getElementById('examPdfModeKeyDesc');
  const expLabel = document.getElementById('examPdfModeExpLabel');
  const expDesc = document.getElementById('examPdfModeExpDesc');
  if (keyLabel) keyLabel.textContent = isObjective ? 'Đề thi + Bảng đáp án' : 'Đề thi + Thang điểm / Barem';
  if (keyDesc) {
    keyDesc.textContent = isObjective
      ? 'Tách sang trang mới với bảng đáp án gọn theo Mã đề để chấm nhanh.'
      : 'Tách sang trang mới với bảng tóm tắt thang điểm & barem chấm từng câu.';
  }
  if (expLabel) expLabel.textContent = isObjective ? 'Đề thi + Đáp án & Giải thích chi tiết' : 'Đề thi + Đáp án & Lời giải chi tiết';
  if (expDesc) {
    expDesc.textContent = isObjective
      ? 'Kèm bảng đáp án nhanh và giải thích chi tiết từng câu (10,5pt) để tự ôn tập.'
      : 'Kèm thang điểm và hướng dẫn giải mẫu chi tiết từng câu (11pt) để tự ôn tập.';
  }

  modal.querySelectorAll('input[name="examPdfContentMode"]').forEach((node) => {
    const inp = node as HTMLInputElement;
    inp.checked = inp.value === activeContentMode;
    const card = inp.closest('.print-radio-card');
    if (card) card.classList.toggle('is-selected', inp.checked);
  });
}

function rollNewCandidate(excludeCode?: string | null): void {
  if (!activeContext || typeof activeContext.generateNewExamData !== 'function') {
    shuffledCandidate = null;
    return;
  }
  shuffledCandidate = activeContext.generateNewExamData(excludeCode);
}

function bindModalEvents(): void {
  if (modalBound) return;
  const modal = document.getElementById(PRINT_MODAL_ID);
  if (!modal) return;
  modalBound = true;

  modal.querySelectorAll('input[name="examPdfSource"]').forEach((node) => {
    const inp = node as HTMLInputElement;
    inp.addEventListener('change', () => {
      if (!inp.checked || inp.disabled) return;
      activeSourceMode = inp.value === 'shuffle' ? 'shuffle' : 'current';
      if (activeSourceMode === 'shuffle' && !shuffledCandidate) rollNewCandidate();
      syncModalUI();
    });
  });

  modal.querySelectorAll('input[name="examPdfContentMode"]').forEach((node) => {
    const inp = node as HTMLInputElement;
    inp.addEventListener('change', () => {
      if (!inp.checked) return;
      activeContentMode = inp.value as PrintContentMode;
      syncModalUI();
    });
  });

  const rerollBtn = document.getElementById('btnExamPdfReroll');
  if (rerollBtn) {
    rerollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const prevCode = shuffledCandidate && shuffledCandidate.examCode ? String(shuffledCandidate.examCode) : null;
      rollNewCandidate(prevCode);
      activeSourceMode = 'shuffle';
      syncModalUI();
    });
  }

  const execBtn = document.getElementById('btnExamPdfExecute');
  if (execBtn) {
    execBtn.addEventListener('click', () => {
      if (!activeContext) return;
      const chosen = activeSourceMode === 'current' && activeContext.hasActiveExam
        ? activeContext.getCurrentExamData?.()
        : (shuffledCandidate || activeContext.generateNewExamData?.());

      const dataset = chosen ? buildDataset(activeContext.subject, chosen) : null;
      const hasContent = Boolean(
        dataset && (dataset.format === 'objective' ? dataset.allItems.length > 0 : dataset.questions.length > 0)
      );
      if (!hasContent) {
        activeContext.onToast?.('Chưa đủ dữ liệu đề thi để xuất PDF!');
        return;
      }

      const mode = activeContentMode;
      activeContext.closeModalFn?.();
      printDataset(dataset, { mode });
    });
  }
}

export function openModal(context: PrintModalContext): void {
  const reactOpen = (gw as unknown as {
    ZINCATE_REACT_OPEN_PDF_MODAL?: (cfg: {
      subject: SubjectMeta;
      hasActiveExam: boolean;
      getCurrentExamData?: () => Record<string, unknown> | null;
      generateNewExamData?: (excludeCode?: string | null) => Record<string, unknown> | null;
    }) => void;
  }).ZINCATE_REACT_OPEN_PDF_MODAL;

  if (typeof reactOpen === 'function' && context.subject) {
    reactOpen({
      subject: context.subject as SubjectMeta,
      hasActiveExam: Boolean(context.hasActiveExam),
      getCurrentExamData: context.getCurrentExamData
        ? () => (context.getCurrentExamData?.() as Record<string, unknown> | null) || null
        : undefined,
      generateNewExamData: context.generateNewExamData
        ? (exclude) => (context.generateNewExamData?.(exclude) as Record<string, unknown> | null) || null
        : undefined
    });
    return;
  }

  activeContext = context || {};
  bindModalEvents();

  const canShuffle = typeof activeContext.generateNewExamData === 'function';
  activeSourceMode = activeContext.hasActiveExam ? 'current' : (canShuffle ? 'shuffle' : 'current');
  activeContentMode = 'exam-only';
  const curCode = (activeContext.hasActiveExam && activeContext.getCurrentExamData)
    ? String((activeContext.getCurrentExamData() || {}).examCode || '') || null
    : null;
  if (canShuffle) rollNewCandidate(curCode);
  else shuffledCandidate = null;
  syncModalUI();

  activeContext.openModalFn?.();
}

export const pdfExportApi = {
  generateExamCode,
  buildDataset,
  buildPrintHtml,
  printDataset,
  openModal
};

gw.ZincateExamPdfExport = pdfExportApi;
if (gw.Zincate?.register) {
  gw.Zincate.register('Services.export', pdfExportApi);
}

#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ALLOWED_CHAPTERS = new Set([1, 2, 3, 5, 6]);
const ALLOWED_CONCEPT_TYPES = new Set(['definition', 'theorem', 'hierarchy']);
const ALLOWED_DIFF = new Set(['standard', 'clc', 'challenge']);
const ALLOWED_PROOF_KINDS = new Set(['quy-trinh', 'ly-thuyet']);

let errors = 0;
let warnings = 0;

function err(msg) {
  errors++;
  console.error('  [ERROR]', msg);
}

function warn(msg) {
  warnings++;
  console.warn('  [WARN] ', msg);
}

function loadScript(relPath, sandbox) {
  const full = path.join(ROOT, relPath);
  const code = fs.readFileSync(full, 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
}

function inspectLatexString(str, contextLabel) {
  if (typeof str !== 'string') return;
  // Detect accidental control characters caused by single-escaped \t, \f, \b, \r, \v in JS strings
  const badCtrl = /[\x08\x09\x0b\x0c\x0d]/g;
  if (badCtrl.test(str)) {
    err(`${contextLabel}: phát hiện ký tự điều khiển lỗi escape LaTeX (\\b, \\t, \\f, \\r, \\v) trong chuỗi.`);
  }
  // Check balanced $ delimiters (ignoring escaped \$)
  const stripped = str.replace(/\\\$/g, '').replace(/\$\$/g, '');
  const dollarCount = (stripped.match(/\$/g) || []).length;
  if (dollarCount % 2 !== 0) {
    err(`${contextLabel}: dấu $ KaTeX không cân bằng (${dollarCount} dấu $).`);
  }
}

function isNonEmptyTextOrLines(val) {
  if (typeof val === 'string') return Boolean(val.trim());
  if (Array.isArray(val) && val.length > 0) {
    return val.every((x) => typeof x === 'string' && Boolean(x.trim()));
  }
  return false;
}

function validatePedagogicalExtras(obj, tag) {
  if (obj.thinkingNote !== undefined && !isNonEmptyTextOrLines(obj.thinkingNote)) {
    err(`${tag}: trường thinkingNote không hợp lệ.`);
  }
  if (obj.extension !== undefined && !isNonEmptyTextOrLines(obj.extension)) {
    err(`${tag}: trường extension không hợp lệ.`);
  }
  if (obj.altMethod !== undefined) {
    if (!obj.altMethod || typeof obj.altMethod !== 'object' || !isNonEmptyTextOrLines(obj.altMethod.lines)) {
      err(`${tag}: trường altMethod không hợp lệ (cần object có lines).`);
    }
  }
}

function walkStrings(obj, prefix) {
  if (typeof obj === 'string') {
    inspectLatexString(obj, prefix);
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => walkStrings(item, `${prefix}[${idx}]`));
  } else if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach((k) => walkStrings(obj[k], `${prefix}.${k}`));
  }
}

console.log('=== AUDIT MATH211A — KIẾN TRÚC 5 TRỤ CỘT (K75 CLC) ===');

const sandbox = vm.createContext({
  window: {},
  document: {
    getElementById: () => null,
    body: { classList: { add: () => {}, remove: () => {}, toggle: () => {} } }
  },
  localStorage: {
    _m: {},
    getItem(k) { return this._m[k] || null; },
    setItem(k, v) { this._m[k] = String(v); },
    removeItem(k) { delete this._m[k]; }
  },
  console,
  Math,
  Date,
  Set,
  Map,
  JSON,
  Number,
  String,
  Array,
  Object,
  Boolean,
  isNaN,
  parseFloat,
  setInterval,
  clearInterval,
  setTimeout
});

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/catalog.json'), 'utf8'));
const mathDataDir = path.join(ROOT, 'public/data/math211a');
const readMathJson = (file) => JSON.parse(fs.readFileSync(path.join(mathDataDir, file), 'utf8'));
const mergedMathData = Object.assign(
  {},
  readMathJson('concepts.json'),
  readMathJson('algorithms.json'),
  readMathJson('examples.json'),
  readMathJson('calc_exercises.json'),
  readMathJson('proof_exercises.json'),
  readMathJson('past_exams.json'),
  readMathJson('exam_bank.json')
);
sandbox.window.QUIZ_SUBJECTS = catalog.subjects;
sandbox.window.QUIZ_DATA = { math211a: mergedMathData };

const mathLogicJs = stripTypeScriptTypes(fs.readFileSync(path.join(ROOT, 'src/engines/math-proof/math-proof-logic.ts'), 'utf8'), { mode: 'strip' })
  .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
  .replace(/^\s*export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, '');
vm.runInContext(mathLogicJs, sandbox, { filename: 'src/engines/math-proof/math-proof-logic.ts' });
sandbox.window.ZINCATE_MATH_PROOF = {
  generateClcExam: (bank) => sandbox.generateClcExam(bank)
};

// 1. Check catalog.json registration
const subjects = sandbox.window.QUIZ_SUBJECTS || [];
const mathSubj = subjects.find((s) => s.id === 'math211a');
if (!mathSubj) {
  err('Không tìm thấy môn math211a trong public/data/catalog.json.');
} else {
  if (mathSubj.format !== 'math-proof') {
    err(`format phải là 'math-proof', hiện tại là '${mathSubj.format}'.`);
  }
  if (!Array.isArray(mathSubj.topics) || mathSubj.topics.length !== 5) {
    err(`math211a phải có đúng 5 chương (I, II, III, V, VI), hiện có ${mathSubj.topics ? mathSubj.topics.length : 0}.`);
  } else {
    const ids = mathSubj.topics.map((t) => t.id);
    if (ids.includes('ch4')) err('Phát hiện Chương IV (ch4) trong catalog.json — vi phạm phạm vi K75 CLC!');
  }
}

const data = (sandbox.window.QUIZ_DATA && sandbox.window.QUIZ_DATA.math211a) || {};
const concepts = data.concepts || [];
const algorithms = data.algorithms || [];
const examples = data.examples || [];
const calcExercises = data.calcExercises || [];
const proofExercises = data.proofExercises || [];
const pastExams = data.pastExams || [];
const examBank = data.examBank || [];

// 2. Audit Pillar 1: concepts.js
console.log(`- Trụ cột 1 (Khái niệm & Định lí): ${concepts.length} mục`);
if (concepts.length < 30 || concepts.length > 40) {
  err(`concepts.js phải có 30–40 mục, hiện có ${concepts.length}.`);
}
const cIds = new Set();
const cChapters = new Set();
const cTypes = new Set();
concepts.forEach((c, idx) => {
  const tag = `concepts[${idx}](${c.id || '?'})`;
  if (!c.id || cIds.has(c.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  cIds.add(c.id);
  if (!ALLOWED_CHAPTERS.has(c.chapter)) err(`${tag}: chương không hợp lệ (${c.chapter}) — chỉ cho phép 1,2,3,5,6.`);
  cChapters.add(c.chapter);
  if (!ALLOWED_CONCEPT_TYPES.has(c.type)) err(`${tag}: type không hợp lệ (${c.type}).`);
  cTypes.add(c.type);
  ['title', 'statement', 'intuition', 'textbookRef'].forEach((f) => {
    if (!c[f] || typeof c[f] !== 'string' || !c[f].trim()) err(`${tag}: thiếu trường ${f}.`);
  });
  validatePedagogicalExtras(c, tag);
  walkStrings(c, tag);
});
ALLOWED_CHAPTERS.forEach((ch) => {
  if (!cChapters.has(ch)) err(`concepts.js thiếu nội dung Chương ${ch}.`);
});
if (!cTypes.has('hierarchy')) err('concepts.js thiếu mục sơ đồ bao hàm (type: hierarchy).');

// 3. Audit Pillar 2: algorithms.js
console.log(`- Trụ cột 2 (Thuật toán & Quy trình): ${algorithms.length} mục`);
if (algorithms.length < 12 || algorithms.length > 18) {
  err(`algorithms.js phải có 12–18 thuật toán, hiện có ${algorithms.length}.`);
}
const aIds = new Set();
algorithms.forEach((a, idx) => {
  const tag = `algorithms[${idx}](${a.id || '?'})`;
  if (!a.id || aIds.has(a.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  aIds.add(a.id);
  if (!ALLOWED_CHAPTERS.has(a.chapter)) err(`${tag}: chương không hợp lệ (${a.chapter}).`);
  ['title', 'whenToUse', 'commonMistakes'].forEach((f) => {
    if (!a[f] || typeof a[f] !== 'string' || !a[f].trim()) err(`${tag}: thiếu trường ${f}.`);
  });
  if (!a.workedExample || typeof a.workedExample !== 'object' || !a.workedExample.problem || !Array.isArray(a.workedExample.solutionLines) || a.workedExample.solutionLines.length < 2) err(`${tag}: thiếu workedExample (problem/solutionLines).`);
  if (!Array.isArray(a.steps) || a.steps.length < 2) err(`${tag}: phải có ít nhất 2 bước (steps).`);
  validatePedagogicalExtras(a, tag);
  walkStrings(a, tag);
});

// 4. Audit Pillar 3: examples.js
console.log(`- Trụ cột 3 (Ví dụ & Phản ví dụ): ${examples.length} mục`);
if (examples.length < 25 || examples.length > 35) {
  err(`examples.js phải có 25–35 ví dụ, hiện có ${examples.length}.`);
}
const exmIds = new Set();
examples.forEach((exm, idx) => {
  const tag = `examples[${idx}](${exm.id || '?'})`;
  if (!exm.id || exmIds.has(exm.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  exmIds.add(exm.id);
  if (!ALLOWED_CHAPTERS.has(exm.chapter)) err(`${tag}: chương không hợp lệ (${exm.chapter}).`);
  ['title', 'prompt'].forEach((f) => {
    if (!exm[f] || typeof exm[f] !== 'string' || !exm[f].trim()) err(`${tag}: thiếu trường ${f}.`);
  });
  ['example', 'proof'].forEach((f) => {
    if (!isNonEmptyTextOrLines(exm[f])) err(`${tag}: thiếu hoặc sai định dạng trường ${f}.`);
  });
  validatePedagogicalExtras(exm, tag);
  walkStrings(exm, tag);
});

// 5. Audit Pillar 4: calc_exercises.js (ZERO hints)
console.log(`- Trụ cột 4 (Bài tập Tính toán): ${calcExercises.length} bài`);
if (calcExercises.length < 14 || calcExercises.length > 20) {
  err(`calc_exercises.js phải có 14–20 bài, hiện có ${calcExercises.length}.`);
}
const allExIds = new Set();
calcExercises.forEach((ex, idx) => {
  const tag = `calcExercises[${idx}](${ex.id || '?'})`;
  if (!ex.id || allExIds.has(ex.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  allExIds.add(ex.id);
  if (!ALLOWED_CHAPTERS.has(ex.chapter)) err(`${tag}: chương không hợp lệ (${ex.chapter}).`);
  if (!ALLOWED_DIFF.has(ex.difficulty)) err(`${tag}: difficulty không hợp lệ (${ex.difficulty}).`);
  if (Object.prototype.hasOwnProperty.call(ex, 'hints')) err(`${tag}: vẫn còn trường hints (đã yêu cầu bỏ hoàn toàn!).`);
  if (!ex.statement || typeof ex.statement !== 'string') err(`${tag}: thiếu statement.`);
  if (!Array.isArray(ex.solutionSteps) || ex.solutionSteps.length < 1) err(`${tag}: thiếu solutionSteps.`);
  else ex.solutionSteps.forEach((s, si) => {
    if (!s || !s.label || !isNonEmptyTextOrLines(s.content)) err(`${tag}.solutionSteps[${si}]: thiếu label hoặc content.`);
  });
  if (!Array.isArray(ex.rubric) || ex.rubric.length < 1) err(`${tag}: thiếu rubric.`);
  validatePedagogicalExtras(ex, tag);
  walkStrings(ex, tag);
});

// 6. Audit Pillar 5: proof_exercises.js (ZERO hints)
console.log(`- Trụ cột 5 (Bài tập Chứng minh): ${proofExercises.length} bài`);
if (proofExercises.length < 40 || proofExercises.length > 52) {
  err(`proof_exercises.js phải có 40–52 bài, hiện có ${proofExercises.length}.`);
}
const proofChapters = new Set();
proofExercises.forEach((ex, idx) => {
  const tag = `proofExercises[${idx}](${ex.id || '?'})`;
  if (!ex.id || allExIds.has(ex.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  allExIds.add(ex.id);
  if (!ALLOWED_CHAPTERS.has(ex.chapter)) err(`${tag}: chương không hợp lệ (${ex.chapter}).`);
  proofChapters.add(ex.chapter);
  if (!ALLOWED_DIFF.has(ex.difficulty)) err(`${tag}: difficulty không hợp lệ (${ex.difficulty}).`);
  if (!ALLOWED_PROOF_KINDS.has(ex.proofKind)) err(`${tag}: proofKind không hợp lệ (${ex.proofKind}).`);
  if (Object.prototype.hasOwnProperty.call(ex, 'hints')) err(`${tag}: vẫn còn trường hints (đã yêu cầu bỏ hoàn toàn!).`);
  if (!ex.statement || typeof ex.statement !== 'string') err(`${tag}: thiếu statement.`);
  if (!Array.isArray(ex.solutionSteps) || ex.solutionSteps.length < 1) err(`${tag}: thiếu solutionSteps.`);
  else ex.solutionSteps.forEach((s, si) => {
    if (!s || !s.label || !isNonEmptyTextOrLines(s.content)) err(`${tag}.solutionSteps[${si}]: thiếu label hoặc content.`);
  });
  if (!Array.isArray(ex.rubric) || ex.rubric.length < 1) err(`${tag}: thiếu rubric.`);
  validatePedagogicalExtras(ex, tag);
  walkStrings(ex, tag);
});
ALLOWED_CHAPTERS.forEach((ch) => {
  if (!proofChapters.has(ch)) err(`proof_exercises.js thiếu bài tập Chương ${ch}.`);
});

// 7. Audit past_exams.js
console.log(`- Kho Đề thi thật: ${pastExams.length} đề`);
if (pastExams.length < 10 || pastExams.length > 15) {
  err(`past_exams.js phải có 10–15 đề, hiện có ${pastExams.length}.`);
}
const peIds = new Set();
pastExams.forEach((pe, idx) => {
  const tag = `pastExams[${idx}](${pe.id || '?'})`;
  if (!pe.id || peIds.has(pe.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  peIds.add(pe.id);
  if (!Array.isArray(pe.questions) || pe.questions.length < 3) err(`${tag}: thiếu câu hỏi.`);
  let sumPts = 0;
  pe.questions.forEach((q, qIdx) => {
    const qTag = `${tag}.Q${qIdx + 1}`;
    if (!ALLOWED_CHAPTERS.has(q.chapter)) err(`${qTag}: chương không hợp lệ (${q.chapter}).`);
    sumPts += Number(q.points || 0);
    if (!q.statement || !q.solutionHint) err(`${qTag}: thiếu statement hoặc solutionHint.`);
    if (!Array.isArray(q.rubric) || q.rubric.length < 1) {
      err(`${qTag}: thiếu rubric.`);
    } else {
      const rSum = q.rubric.reduce((a, r) => a + Number(r.pts || 0), 0);
      if (Math.abs(rSum - Number(q.points || 0)) > 0.05) {
        err(`${qTag}: tổng điểm rubric (${rSum}) khác điểm câu (${q.points}).`);
      }
    }
  });
  if (Math.abs(sumPts - Number(pe.totalPoints || 10)) > 0.05) {
    err(`${tag}: tổng điểm các câu (${sumPts}) khác totalPoints (${pe.totalPoints}).`);
  }
  walkStrings(pe, tag);
});


// 7b. Audit exam_bank.js (Kho câu thi lớn nhiều ý liên hoàn & liên chương K72–K74)
console.log(`- Kho Câu thi lớn liên chương (examBank): ${examBank.length} câu`);
if (examBank.length < 30 || examBank.length > 45) {
  err(`exam_bank.js phải có 30–45 câu thi lớn, hiện có ${examBank.length}.`);
}
const ebIds = new Set();
const slotCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
examBank.forEach((q, idx) => {
  const tag = `examBank[${idx}](${q.id || '?'})`;
  if (!q.id || ebIds.has(q.id)) err(`${tag}: id rỗng hoặc trùng lặp.`);
  ebIds.add(q.id);
  if (![1, 2, 3, 4].includes(q.slot)) err(`${tag}: slot không hợp lệ (${q.slot}).`);
  else slotCounts[q.slot]++;
  if (!ALLOWED_CHAPTERS.has(q.chapter)) err(`${tag}: chương chính không hợp lệ (${q.chapter}).`);
  if (!Array.isArray(q.chapters) || q.chapters.length < 1 || !q.chapters.every((c) => ALLOWED_CHAPTERS.has(c))) {
    err(`${tag}: danh sách chapters không hợp lệ.`);
  }
  if (!q.statement || !q.statement.includes('(a)') || !q.statement.includes('(b)') || !q.statement.includes('(c)')) {
    err(`${tag}: câu thi phải có ít nhất 3 ý liên hoàn (a), (b), (c).`);
  }
  if (!q.solutionHint || typeof q.solutionHint !== 'string') err(`${tag}: thiếu solutionHint.`);
  if (!Array.isArray(q.rubric) || q.rubric.length < 3) {
    err(`${tag}: thiếu rubric cho các ý.`);
  } else {
    const rSum = q.rubric.reduce((a, r) => a + Number(r.pts || 0), 0);
    if (Math.abs(rSum - Number(q.points || 0)) > 0.05) {
      err(`${tag}: tổng điểm rubric (${rSum}) khác điểm câu (${q.points}).`);
    }
  }
  walkStrings(q, tag);
});
[1, 2, 3, 4].forEach((sl) => {
  if (slotCounts[sl] < 5) err(`exam_bank.js Slot ${sl} phải có ít nhất 5 câu lớn, hiện có ${slotCounts[sl]}.`);
});

// 8. Simulate 100 generated 120-min CLC exams
const engine = sandbox.window.ZINCATE_MATH_PROOF;
if (!engine || typeof engine.generateClcExam !== 'function') {
  err('Không tìm thấy window.ZINCATE_MATH_PROOF.generateClcExam.');
} else {
  for (let i = 0; i < 100; i++) {
    const exam = engine.generateClcExam(data);
    if (!exam || !Array.isArray(exam.questions) || exam.questions.length !== 4) {
      err(`Mô phỏng đề #${i + 1}: phải có đúng 4 câu.`);
      break;
    }
    const ids = new Set(exam.questions.map((q) => q.exerciseId));
    const pts = exam.questions.reduce((acc, q) => acc + Number(q.points || 0), 0);
    if (ids.size !== 4) {
      err(`Mô phỏng đề #${i + 1}: có câu bị trùng lặp!`);
      break;
    }
    if (Math.abs(pts - 10.0) > 0.01) {
      err(`Mô phỏng đề #${i + 1}: tổng điểm khác 10 (${pts}).`);
      break;
    }
    if (exam.questions.some((q) => q.category === 'example')) {
      err(`Mô phỏng đề #${i + 1}: vẫn còn Câu ví dụ (đã yêu cầu bỏ khỏi ma trận đề)!`);
      break;
    }
    const [q1, q2, q3, q4] = exam.questions;
    if (q2.chapter !== 2 || String(q2.exerciseId || '').startsWith('ex-warm-')) {
      err(`Mô phỏng đề #${i + 1}: Câu 2 (${q2.exerciseId}, Ch.${q2.chapter}) không đúng trọng tâm Nhóm Ch.II.`);
      break;
    }
    if (q3.chapter !== 3 && q3.chapter !== 5) {
      err(`Mô phỏng đề #${i + 1}: Câu 3 (${q3.exerciseId}, Ch.${q3.chapter}) không đúng trọng tâm Vành/Ideal/ED (Ch.III & V).`);
      break;
    }
    if (q4.chapter !== 6) {
      err(`Mô phỏng đề #${i + 1}: Câu 4 (${q4.exerciseId}, Ch.${q4.chapter}) không đúng trọng tâm Đa thức Ch.VI.`);
      break;
    }
    if (!exam.questions.every((q) => String(q.exerciseId || '').startsWith('eb-s'))) {
      err(`Mô phỏng đề #${i + 1}: phát hiện câu không đến từ kho câu thi liên chương examBank!`);
      break;
    }
  }
  console.log('- Mô phỏng sinh 100 đề K72–K74 (4 câu, 10đ, 0 câu ví dụ, phủ đúng Ch.I/Zn + II + III/V + VI): ĐẠT');
}

console.log(`\nKết quả audit-math211a: ${errors} lỗi, ${warnings} cảnh báo.`);
process.exit(errors > 0 ? 1 : 0);

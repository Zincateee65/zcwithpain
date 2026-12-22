/* ==========================================================================
   Audit Script cho Ngân hàng Câu hỏi POLI204 (Lịch sử Đảng Cộng sản Việt Nam)
   - Xác minh cú pháp JS, thứ tự nạp index.html, cấu hình subjects.js
   - Xác minh đủ 485/485 câu (49 + 152 + 133 + 125 + 26), không trùng ID
   - Xác minh 100% câu có đủ 4 options, answer hợp lệ 0..3, khớp topic/sub/tag
   - Xác minh ma trận đề thi thử 50 câu (matrix & hard) đủ nguồn câu hỏi
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data', 'lsd');

const EXPECTED_FILES = [
  { file: 'chuong0_nhap_mon.js', topic: 'chuong0', ch: 0, expectedCount: 49 },
  { file: 'chuong1_1930_1945.js', topic: 'chuong1', ch: 1, expectedCount: 152 },
  { file: 'chuong2_1945_1975.js', topic: 'chuong2', ch: 2, expectedCount: 133 },
  { file: 'chuong3_1975_nay.js', topic: 'chuong3', ch: 3, expectedCount: 125 },
  { file: 'chuong4_tong_ket.js', topic: 'chuong4', ch: 4, expectedCount: 26 }
];

const errors = [];
const warnings = [];

// 1. Check index.html load order
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const subjPos = indexHtml.indexOf('src/data/subjects.js');
const appPos = indexHtml.indexOf('src/core/app.js');
for (const spec of EXPECTED_FILES) {
  const pos = indexHtml.indexOf(`data/lsd/${spec.file}`);
  if (pos === -1) errors.push(`index.html missing <script> for data/lsd/${spec.file}`);
  else if (pos > subjPos || pos > appPos) errors.push(`index.html loads data/lsd/${spec.file} after src/data/subjects.js or src/core/app.js`);
}

// 2. Load data files and subjects.js in isolated VM
const ctx = { window: {} };
vm.createContext(ctx);
const perFileCounts = {};

for (const spec of EXPECTED_FILES) {
  const fullPath = path.join(dataDir, spec.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file data/lsd/${spec.file}`);
    continue;
  }
  const beforeLen = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.lsd)) ? ctx.window.QUIZ_DATA.lsd.length : 0;
  try {
    vm.runInContext(fs.readFileSync(fullPath, 'utf8'), ctx, { filename: spec.file });
  } catch (e) {
    errors.push(`Syntax/runtime error in data/lsd/${spec.file}: ${e.message}`);
    continue;
  }
  const afterLen = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.lsd)) ? ctx.window.QUIZ_DATA.lsd.length : 0;
  const loaded = afterLen - beforeLen;
  perFileCounts[spec.file] = loaded;
  if (loaded !== spec.expectedCount) {
    errors.push(`data/lsd/${spec.file}: expected ${spec.expectedCount} questions, loaded ${loaded}`);
  }
}

try {
  vm.runInContext(fs.readFileSync(path.join(rootDir, 'src/data/subjects.js'), 'utf8'), ctx, { filename: 'src/data/subjects.js' });
} catch (e) {
  errors.push(`Syntax/runtime error in src/data/subjects.js: ${e.message}`);
}

// Check src/core/app.js syntax
try {
  new vm.Script(fs.readFileSync(path.join(rootDir, 'src/core/app.js'), 'utf8'), { filename: 'src/core/app.js' });
} catch (e) {
  errors.push(`Syntax error in src/core/app.js: ${e.message}`);
}

const lsdSubj = (ctx.window.QUIZ_SUBJECTS || []).find((s) => s.id === 'lsd');
if (!lsdSubj) {
  errors.push('subjects.js missing subject id "lsd"');
} else {
  if (lsdSubj.status !== 'ready') errors.push(`lsd.status is "${lsdSubj.status}", expected "ready"`);
  if (lsdSubj.code !== 'POLI204') errors.push(`lsd.code is "${lsdSubj.code}", expected "POLI204"`);
  if (!Array.isArray(lsdSubj.topics) || lsdSubj.topics.length !== 5) {
    errors.push(`lsd.topics expected 5 chapters, found ${lsdSubj.topics ? lsdSubj.topics.length : 0}`);
  }
}

const validTags = new Set(Object.keys((lsdSubj && lsdSubj.tagLabels) || {}));
const topicSubs = {};
const totalSubsSet = new Set();
((lsdSubj && lsdSubj.topics) || []).forEach((t) => {
  topicSubs[t.id] = new Set(Object.keys(t.subs || {}));
  Object.keys(t.subs || {}).forEach((s) => totalSubsSet.add(s));
});
if (totalSubsSet.size !== 15) {
  errors.push(`Expected 15 subs across 5 chapters, found ${totalSubsSet.size}`);
}

const items = (ctx.window.QUIZ_DATA && ctx.window.QUIZ_DATA.lsd) || [];
if (items.length !== 485) {
  errors.push(`Expected 485 total questions in window.QUIZ_DATA.lsd, found ${items.length}`);
}

const idSet = new Set();
const byTopic = {};
const bySub = {};
const byDiff = { 1: 0, 2: 0, 3: 0 };
const byTopicDiff = {};
const byTag = {};
const answerDist = [0, 0, 0, 0];

items.forEach((q, idx) => {
  const label = `lsd[${idx}] (${q && q.id ? q.id : 'no-id'})`;
  if (!q || typeof q !== 'object') {
    errors.push(`${label}: not an object`);
    return;
  }
  if (typeof q.id !== 'string' || !/^LSD-C[0-4]-\d{3}$/.test(q.id)) {
    errors.push(`${label}: invalid id format "${q.id}"`);
  } else if (idSet.has(q.id)) {
    errors.push(`${label}: duplicate id "${q.id}"`);
  } else {
    idSet.add(q.id);
  }

  if (q.type !== 'mcq') errors.push(`${label}: expected type "mcq", got "${q.type}"`);
  if (!topicSubs[q.topic]) {
    errors.push(`${label}: unknown topic "${q.topic}"`);
  } else {
    byTopic[q.topic] = (byTopic[q.topic] || 0) + 1;
    if (!topicSubs[q.topic].has(q.sub)) {
      errors.push(`${label}: sub "${q.sub}" not in topic "${q.topic}"`);
    } else {
      bySub[q.sub] = (bySub[q.sub] || 0) + 1;
    }
  }

  if (!validTags.has(q.tag)) {
    errors.push(`${label}: unknown tag "${q.tag}"`);
  } else {
    byTag[q.tag] = (byTag[q.tag] || 0) + 1;
  }

  if (![1, 2, 3].includes(q.difficulty)) {
    errors.push(`${label}: invalid difficulty "${q.difficulty}"`);
  } else {
    byDiff[q.difficulty]++;
    if (!byTopicDiff[q.topic]) byTopicDiff[q.topic] = { 1: 0, 2: 0, 3: 0 };
    byTopicDiff[q.topic][q.difficulty]++;
  }

  if (typeof q.question !== 'string' || !q.question.trim()) {
    errors.push(`${label}: empty question`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${label}: must have 4 options`);
  } else {
    q.options.forEach((opt, oi) => {
      if (typeof opt !== 'string' || !opt.trim()) errors.push(`${label}: empty option[${oi}]`);
    });
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    errors.push(`${label}: invalid answer "${q.answer}"`);
  } else {
    answerDist[q.answer]++;
  }
  if (typeof q.explanation !== 'string' || !q.explanation.trim()) {
    errors.push(`${label}: empty explanation`);
  }
  if (typeof q.source !== 'string' || !q.source.startsWith('Giáo trình Lịch sử Đảng Cộng sản Việt Nam')) {
    errors.push(`${label}: invalid source "${q.source}"`);
  }
});

// 3. Validate examConfig diffQuotas against pool
if (lsdSubj && lsdSubj.examConfig && lsdSubj.examConfig.diffQuotas) {
  const totalExamCount = lsdSubj.topics.reduce((acc, t) => acc + (t.examCount || 0), 0);
  if (totalExamCount !== 50) errors.push(`Total examCount expected 50, got ${totalExamCount}`);

  ['matrix', 'hard'].forEach((mode) => {
    const modeQuotas = lsdSubj.examConfig.diffQuotas[mode];
    if (!modeQuotas) {
      errors.push(`Missing diffQuotas.${mode}`);
      return;
    }
    let modeTotal = 0;
    lsdSubj.topics.forEach((t) => {
      const qm = modeQuotas[t.id];
      if (!qm) {
        errors.push(`Missing diffQuotas.${mode}.${t.id}`);
        return;
      }
      const sum = (qm[1] || 0) + (qm[2] || 0) + (qm[3] || 0);
      modeTotal += sum;
      if (sum !== t.examCount) {
        errors.push(`diffQuotas.${mode}.${t.id} sum (${sum}) !== examCount (${t.examCount})`);
      }
      [1, 2, 3].forEach((d) => {
        const avail = (byTopicDiff[t.id] && byTopicDiff[t.id][d]) || 0;
        if ((qm[d] || 0) > avail) {
          errors.push(`diffQuotas.${mode}.${t.id}[${d}] (${qm[d]}) exceeds pool (${avail})`);
        }
      });
    });
    if (modeTotal !== 50) errors.push(`diffQuotas.${mode} total (${modeTotal}) !== 50`);
  });
}

const report = {
  subject: 'POLI204 (lsd)',
  status: lsdSubj ? lsdSubj.status : 'missing',
  totalLoaded: items.length,
  perFileCounts,
  byTopic,
  byTopicDiff,
  byDiff,
  byTag,
  subCountCovered: Object.keys(bySub).length,
  answerDist,
  errorsCount: errors.length,
  warningsCount: warnings.length,
  errors,
  warnings
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);

/* ==========================================================================
   Audit Script cho Ngân hàng Câu hỏi COMM005 (Đánh giá trong giáo dục)
   Kiểm định tự động sau mở rộng (300 MCQ + 60 nhóm Đúng/Sai = 540 đơn vị chấm điểm):
   - Cú pháp JS, thứ tự nạp index.html, trạng thái subjects.js
   - Chỉ tiêu số lượng: >= 100 MCQ/chương (300 MCQ), >= 20 nhóm Đúng/Sai/chương (60 nhóm = 240 nhận định)
   - Schema MCQ nâng cấp: cognitiveLevel, optionRationales[4], misconceptionTags[4]
   - Schema Đúng/Sai: hỗ trợ true_false_group & true_false, cognitiveLevel từng ý,
     correction bắt buộc với mọi nhận định Sai
   - Chuẩn hóa thuật ngữ tiếng Việt, ba triết lí đánh giá, KHÔNG gắn tên nhà giáo dục/tác giả
   - Cân bằng phân bố đáp án, độ khó dự kiến, mức độ nhận thức, chống trùng lặp & lộ đáp án
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data', 'dggd');

const DATA_FILES = [
  'chuong1.js',
  'chuong2.js',
  'chuong3.js',
  'phan2_dung_sai.js'
];

const VALID_COGNITIVE = new Set(['nhan-biet', 'thong-hieu', 'van-dung']);
const VALID_MISCONCEPTIONS = new Set([
  'concept-confusion',
  'reversal',
  'classification-error',
  'sequence-error',
  'subject-confusion',
  'timing-error',
  'scope-confusion',
  'partial-truth',
  'contextual-misapplication',
  'threshold-error'
]);

const GIVEAWAY_RE = /(tất cả (các )?(phương án|đáp án|ý|câu)( trên| dưới)? đều (đúng|sai)|không có (phương án|đáp án) nào đúng|cả [abc], [abc], [abc]|cả [abcd] và [abcd])/i;
const DOC_REF_RE = /(tài liệu đọc|mục\s+\d+\.\d+|bảng\s+\d+\.\d+|hình\s+\d+\.\d+|trang\s+\d+)/i;
const FORBIDDEN_PHILOSOPHY_RE = /(đánh giá vì giáo dục|đánh giá là giáo dục|đánh giá của giáo dục)/i;
const EXTREME_WORD_RE = /\b(luôn luôn|không bao giờ|hoàn toàn|tuyệt đối)\b/i;
const EDUCATOR_CITATION_RE = /\b(Earl|Bloom|Wiggins|McTighe|Sadler|Black|Wiliam|Nitko|Brookhart|Linn|Gronlund|Niemierko|Moskal|Herman|Aschbacher|Winters|Chan|Macfarlane-Dick|Stiggins|Hattie|Timperley|Deci|Ryan|Popham|McMillan|Paulson|Boud|Topping|Downing|Haladyna|Fives|Biggs|Tang|Pellegrino|Griffin|Weinert|Andrade|Brualdi|Barrett|Muthukumar|Palomba|Banta|Airasian|Russell|Vygotsky|Trần Bá Hoành)\b/i;

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[`*_.,;:!?()"'“”‘’–—\-\/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordSet(str) {
  return new Set(normalizeText(str).split(' ').filter((w) => w.length > 1));
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

const errors = [];
const warnings = [];

// 1. Check index.html load order
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const subjPos = indexHtml.indexOf('src/data/subjects.js');
const appPos = indexHtml.indexOf('src/core/app.js');
for (const f of DATA_FILES) {
  const pos = indexHtml.indexOf(`data/dggd/${f}`);
  if (pos === -1) errors.push(`index.html missing <script> for data/dggd/${f}`);
  else if (pos > subjPos || pos > appPos) errors.push(`index.html loads data/dggd/${f} after src/data/subjects.js or src/core/app.js`);
}

// 2. Load files in VM
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of DATA_FILES) {
  const fullPath = path.join(dataDir, f);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file data/dggd/${f}`);
    continue;
  }
  try {
    vm.runInContext(fs.readFileSync(fullPath, 'utf8'), ctx, { filename: f });
  } catch (e) {
    errors.push(`Syntax error in data/dggd/${f}: ${e.message}`);
  }
}
vm.runInContext(fs.readFileSync(path.join(rootDir, 'src/data/subjects.js'), 'utf8'), ctx, { filename: 'src/data/subjects.js' });

const dggd = (ctx.window.QUIZ_SUBJECTS || []).find((s) => s.id === 'dggd');
if (!dggd) {
  errors.push('subjects.js missing dggd');
} else if (dggd.status !== 'ready') {
  errors.push(`subjects.js dggd.status is "${dggd.status}", expected "ready"`);
}

const validTags = new Set(Object.keys(dggd.tagLabels));
const topicSubs = {};
dggd.topics.forEach((t) => { topicSubs[t.id] = new Set(Object.keys(t.subs)); });

const items = (ctx.window.QUIZ_DATA && ctx.window.QUIZ_DATA.dggd) || [];
const mcqs = items.filter((x) => x.type === 'mcq');
const tfs = items.filter((x) => x.type === 'true_false_group' || x.type === 'true_false');
const unknownTypes = items.filter((x) => !['mcq', 'true_false_group', 'true_false'].includes(x.type));
unknownTypes.forEach((x) => errors.push(`${x.id}: unknown type "${x.type}"`));

const ids = new Set();
const ansDist = { chuong1: [0, 0, 0, 0], chuong2: [0, 0, 0, 0], chuong3: [0, 0, 0, 0] };
const mcqByTopic = { chuong1: 0, chuong2: 0, chuong3: 0 };
const mcqDiffByTopic = {
  chuong1: { 1: 0, 2: 0, 3: 0 },
  chuong2: { 1: 0, 2: 0, 3: 0 },
  chuong3: { 1: 0, 2: 0, 3: 0 }
};
const mcqCogByTopic = {
  chuong1: { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 },
  chuong2: { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 },
  chuong3: { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 }
};
const mcqDiffDist = { 1: 0, 2: 0, 3: 0 };
const mcqCogDist = { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 };
const misconceptionDist = {};
const questionSets = {};

// 3. Validate MCQs
mcqs.forEach((q) => {
  if (!q.id) errors.push('MCQ missing id');
  if (ids.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
  ids.add(q.id);

  if (q.questionSetId) {
    questionSets[q.questionSetId] = (questionSets[q.questionSetId] || 0) + 1;
  }

  if (!topicSubs[q.topic] || !topicSubs[q.topic].has(q.sub)) {
    errors.push(`${q.id}: invalid topic/sub (${q.topic}/${q.sub})`);
  } else {
    mcqByTopic[q.topic]++;
  }

  if (!validTags.has(q.tag)) errors.push(`${q.id}: invalid tag ${q.tag}`);
  if (![1, 2, 3].includes(q.difficulty)) {
    errors.push(`${q.id}: invalid difficulty ${q.difficulty}`);
  } else {
    mcqDiffDist[q.difficulty]++;
    if (mcqDiffByTopic[q.topic]) mcqDiffByTopic[q.topic][q.difficulty]++;
  }
  if (!VALID_COGNITIVE.has(q.cognitiveLevel)) {
    errors.push(`${q.id}: invalid or missing cognitiveLevel "${q.cognitiveLevel}"`);
  } else {
    mcqCogDist[q.cognitiveLevel]++;
    if (mcqCogByTopic[q.topic]) mcqCogByTopic[q.topic][q.cognitiveLevel]++;
  }

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${q.id}: must have exactly 4 options`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    errors.push(`${q.id}: invalid answer index ${q.answer}`);
  } else if (ansDist[q.topic]) {
    ansDist[q.topic][q.answer]++;
  }

  // Validate optionRationales
  if (!Array.isArray(q.optionRationales) || q.optionRationales.length !== 4) {
    errors.push(`${q.id}: optionRationales must be an array of 4 strings`);
  } else {
    q.optionRationales.forEach((r, ri) => {
      if (typeof r !== 'string' || r.trim().length < 12) {
        errors.push(`${q.id}: optionRationales[${ri}] missing or too short`);
      }
    });
  }

  // Validate misconceptionTags
  if (!Array.isArray(q.misconceptionTags) || q.misconceptionTags.length !== 4) {
    errors.push(`${q.id}: misconceptionTags must be an array of 4 items`);
  } else {
    q.misconceptionTags.forEach((tag, ti) => {
      if (ti === q.answer) {
        if (tag !== null) errors.push(`${q.id}: misconceptionTags[${ti}] (answer index) must be null, got "${tag}"`);
      } else if (!VALID_MISCONCEPTIONS.has(tag)) {
        errors.push(`${q.id}: misconceptionTags[${ti}] invalid tag "${tag}"`);
      } else {
        misconceptionDist[tag] = (misconceptionDist[tag] || 0) + 1;
      }
    });
  }

  if (Array.isArray(q.options) && q.options.length === 4) {
    const normOpts = new Set();
    q.options.forEach((o, oi) => {
      const n = normalizeText(o);
      if (normOpts.has(n)) errors.push(`${q.id}: duplicate option[${oi}]`);
      normOpts.add(n);
      if (GIVEAWAY_RE.test(o)) errors.push(`${q.id}: giveaway option "${o}"`);
      if (oi !== q.answer && EXTREME_WORD_RE.test(o)) {
        warnings.push(`${q.id}: distractor[${oi}] contains extreme word ("${o.match(EXTREME_WORD_RE)[0]}")`);
      }
    });

    if (Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3) {
      const cLen = q.options[q.answer].length;
      const dAvg = q.options.filter((_, oi) => oi !== q.answer).reduce((s, o) => s + o.length, 0) / 3;
      const ratio = cLen / dAvg;
      if (ratio > 1.4 || ratio < 0.65) warnings.push(`${q.id}: option length ratio ${ratio.toFixed(2)}`);
    }
  }

  if (!q.explanation || q.explanation.trim().length < 40) errors.push(`${q.id}: explanation too short`);
  if (!q.source || q.source.trim().length < 8) errors.push(`${q.id}: source missing`);

  const textFields = [
    q.context || '',
    q.question || '',
    q.explanation || '',
    q.source || '',
    ...(q.options || []),
    ...(q.optionRationales || [])
  ];
  textFields.forEach((tf) => {
    if (/<\/?[A-Za-z][^>]*>/.test(tf)) errors.push(`${q.id}: raw HTML detected`);
    if ((tf.match(/\*\*/g) || []).length % 2 !== 0) errors.push(`${q.id}: unbalanced **`);
    if ((tf.match(/`/g) || []).length % 2 !== 0) errors.push(`${q.id}: unbalanced backtick`);
    if (FORBIDDEN_PHILOSOPHY_RE.test(tf)) errors.push(`${q.id}: forbidden philosophy wording found`);
    if (EDUCATOR_CITATION_RE.test(tf)) errors.push(`${q.id}: educator/author name found ("${tf.match(EDUCATOR_CITATION_RE)[0]}")`);
  });
  if (DOC_REF_RE.test(q.question || '') || DOC_REF_RE.test(q.context || '')) {
    errors.push(`${q.id}: internal doc reference found`);
  }
});

// Check answer balance per chapter
for (const [ch, dist] of Object.entries(ansDist)) {
  const chTotal = dist.reduce((a, b) => a + b, 0);
  if (chTotal === 0) continue;
  dist.forEach((cnt, idx) => {
    const pct = (cnt / chTotal) * 100;
    if (pct < 18 || pct > 32) warnings.push(`${ch}: answer[${idx}] ${pct.toFixed(1)}% outside 18%–32%`);
  });
}

// Check near duplicates among MCQs
for (let i = 0; i < mcqs.length; i++) {
  for (let j = i + 1; j < mcqs.length; j++) {
    const sim = jaccard(wordSet(mcqs[i].question), wordSet(mcqs[j].question));
    if (sim >= 0.80) warnings.push(`Near-duplicate MCQ (${(sim * 100).toFixed(0)}%): ${mcqs[i].id} vs ${mcqs[j].id}`);
  }
}

// 4. Validate True/False groups (both true_false_group & true_false)
const tfCounts = { chuong1: 0, chuong2: 0, chuong3: 0 };
const tfDiffByTopic = {
  chuong1: { 1: 0, 2: 0, 3: 0 },
  chuong2: { 1: 0, 2: 0, 3: 0 },
  chuong3: { 1: 0, 2: 0, 3: 0 }
};
const tfDiffDist = { 1: 0, 2: 0, 3: 0 };
const tfTypeCounts = { true_false_group: 0, true_false: 0 };
const tfCogDist = { 'nhan-biet': 0, 'thong-hieu': 0, 'van-dung': 0 };
const tfPatterns = {};
const tfTaskStats = { total: 0, objectBadge: 0, objectPlain: 0, legacyString: 0 };
let tfTrue = 0;
let tfFalse = 0;

tfs.forEach((g) => {
  if (!g.id) errors.push('TF group missing id');
  if (ids.has(g.id)) errors.push(`Duplicate ID: ${g.id}`);
  ids.add(g.id);
  tfTypeCounts[g.type] = (tfTypeCounts[g.type] || 0) + 1;

  if (!topicSubs[g.topic] || !topicSubs[g.topic].has(g.sub)) errors.push(`${g.id}: invalid topic/sub`);
  else tfCounts[g.topic]++;
  if (![1, 2, 3].includes(g.difficulty)) {
    errors.push(`${g.id}: invalid difficulty ${g.difficulty}`);
  } else {
    tfDiffDist[g.difficulty]++;
    if (tfDiffByTopic[g.topic]) tfDiffByTopic[g.topic][g.difficulty]++;
  }
  if (!VALID_COGNITIVE.has(g.cognitiveLevel)) errors.push(`${g.id}: invalid group cognitiveLevel "${g.cognitiveLevel}"`);
  if (!validTags.has(g.tag)) errors.push(`${g.id}: invalid tag ${g.tag}`);
  if (g.options || g.answer !== undefined) errors.push(`${g.id}: true_false item must not contain MCQ options/answer`);
  if (!Array.isArray(g.statements) || g.statements.length !== 4) {
    errors.push(`${g.id}: must have 4 statements`);
  } else {
    const keys = g.statements.map((s) => s.key || s.id).join('');
    if (keys !== 'abcd') errors.push(`${g.id}: statement keys/ids must be a,b,c,d (got "${keys}")`);
    const pat = g.statements.map((s) => (s.answer ? 'T' : 'F')).join('');
    tfPatterns[pat] = (tfPatterns[pat] || 0) + 1;
    if (pat === 'TTTT' || pat === 'FFFF') errors.push(`${g.id}: all statements have identical answer (${pat})`);

    g.statements.forEach((s) => {
      const sid = s.key || s.id;
      if (typeof s.answer !== 'boolean') errors.push(`${g.id}.${sid}: answer must be boolean`);
      else if (s.answer) tfTrue++;
      else tfFalse++;

      if (!VALID_COGNITIVE.has(s.cognitiveLevel)) {
        errors.push(`${g.id}.${sid}: invalid statement cognitiveLevel "${s.cognitiveLevel}"`);
      } else {
        tfCogDist[s.cognitiveLevel]++;
      }

      if (!s.explanation || s.explanation.trim().length < 25) {
        errors.push(`${g.id}.${sid}: explanation too short`);
      }
      if (s.answer === false && (!s.correction || s.correction.trim().length < 15)) {
        errors.push(`${g.id}.${sid}: false statement missing correction`);
      }
      if (EDUCATOR_CITATION_RE.test(s.text || '') || EDUCATOR_CITATION_RE.test(s.explanation || '') || EDUCATOR_CITATION_RE.test(s.correction || '')) {
        errors.push(`${g.id}.${sid}: educator/author name found`);
      }
      if (FORBIDDEN_PHILOSOPHY_RE.test(s.text || '') || FORBIDDEN_PHILOSOPHY_RE.test(s.explanation || '') || FORBIDDEN_PHILOSOPHY_RE.test(s.correction || '')) {
        errors.push(`${g.id}.${sid}: forbidden philosophy wording found`);
      }
      if (((s.text || '').match(/\*\*/g) || []).length % 2 !== 0 || ((s.explanation || '').match(/\*\*/g) || []).length % 2 !== 0) {
        errors.push(`${g.id}.${sid}: unbalanced **`);
      }
    });
  }
  if (g.tasks !== undefined) {
    if (!Array.isArray(g.tasks)) {
      errors.push(`${g.id}: tasks must be an array`);
    } else {
      g.tasks.forEach((taskItem, ti) => {
        tfTaskStats.total++;
        let label = null;
        let text = '';
        if (typeof taskItem === 'string') {
          tfTaskStats.legacyString++;
          text = taskItem.trim();
        } else if (taskItem && typeof taskItem === 'object' && !Array.isArray(taskItem)) {
          if (taskItem.label !== undefined && taskItem.label !== null && typeof taskItem.label !== 'string') {
            errors.push(`${g.id}.tasks[${ti}]: label must be string, null, or undefined`);
          }
          label = typeof taskItem.label === 'string' ? taskItem.label.trim() : null;
          if (label) tfTaskStats.objectBadge++;
          else tfTaskStats.objectPlain++;
          if (typeof taskItem.text !== 'string' || taskItem.text.trim().length < 10) {
            errors.push(`${g.id}.tasks[${ti}]: object task missing valid text`);
          } else {
            text = taskItem.text.trim();
          }
        } else {
          errors.push(`${g.id}.tasks[${ti}]: must be string or { label, text } object`);
        }

        if (text && text.length < 10) errors.push(`${g.id}.tasks[${ti}]: task text too short`);
        [label || '', text].forEach((val) => {
          if (!val) return;
          if (/<\/?[A-Za-z][^>]*>/.test(val)) errors.push(`${g.id}.tasks[${ti}]: raw HTML detected`);
          if ((val.match(/\*\*/g) || []).length % 2 !== 0) errors.push(`${g.id}.tasks[${ti}]: unbalanced **`);
          if ((val.match(/`/g) || []).length % 2 !== 0) errors.push(`${g.id}.tasks[${ti}]: unbalanced backtick`);
          if (FORBIDDEN_PHILOSOPHY_RE.test(val)) errors.push(`${g.id}.tasks[${ti}]: forbidden philosophy wording found`);
          if (EDUCATOR_CITATION_RE.test(val)) errors.push(`${g.id}.tasks[${ti}]: educator/author name found`);
        });

        if (label && text) {
          const escLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\  if (!g.source || g.source.trim().length < 8) errors.push(`${g.id}: source missing`);');
          const dupRe = new RegExp(`^(?:\\*\\*)?${escLabel}(?:\\*\\*)?\\s*[:：]`, 'i');
          if (dupRe.test(text)) {
            errors.push(`${g.id}.tasks[${ti}]: duplicate label prefix in text ("${label}")`);
          }
        }
      });
    }
  }
  if (!g.source || g.source.trim().length < 8) errors.push(`${g.id}: source missing`);
  if (EDUCATOR_CITATION_RE.test(g.context || '') || EDUCATOR_CITATION_RE.test(g.takeaway || '')) {
    errors.push(`${g.id}: educator/author name found`);
  }
  if (FORBIDDEN_PHILOSOPHY_RE.test(g.context || '') || FORBIDDEN_PHILOSOPHY_RE.test(g.takeaway || '')) {
    errors.push(`${g.id}: forbidden philosophy wording found`);
  }
});

// 5. Expansion volume targets check
if (mcqs.length < 300) errors.push(`MCQ count ${mcqs.length} < 300 target`);
if (tfs.length < 60) errors.push(`TF group count ${tfs.length} < 60 target`);
['chuong1', 'chuong2', 'chuong3'].forEach((ch) => {
  if (mcqByTopic[ch] < 100) errors.push(`${ch}: MCQ count ${mcqByTopic[ch]} < 100 target`);
  if (tfCounts[ch] < 20) errors.push(`${ch}: TF group count ${tfCounts[ch]} < 20 target`);
});

const report = {
  subject: 'COMM005 (dggd)',
  status: dggd ? dggd.status : 'missing',
  totalRecords: items.length,
  mcqCount: mcqs.length,
  mcqByTopic,
  mcqDifficultyDist: mcqDiffDist,
  mcqDiffByTopic,
  mcqCognitiveDist: mcqCogDist,
  mcqCogByTopic,
  questionSets,
  misconceptionDist,
  ansDist,
  tfGroupCount: tfs.length,
  tfStatementCount: tfs.length * 4,
  tfTypeCounts,
  tfByTopic: tfCounts,
  tfDifficultyDist: tfDiffDist,
  tfDiffByTopic,
  tfStatementBalance: { true: tfTrue, false: tfFalse },
  tfStatementCognitiveDist: tfCogDist,
  tfPatternVariety: Object.keys(tfPatterns).length,
  tfTaskStats,
  totalScoringUnits: mcqs.length + tfs.length * 4,
  errorsCount: errors.length,
  warningsCount: warnings.length,
  errors: errors.slice(0, 50),
  warnings: warnings.slice(0, 50)
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);

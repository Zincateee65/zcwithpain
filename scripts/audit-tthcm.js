/* ==========================================================================
   Audit Script cho Ngân hàng Câu hỏi POLI202 (Tư tưởng Hồ Chí Minh)
   - Xác minh Classic Script (không import/export/fetch), zero-innerHTML, thứ tự nạp index.html
   - Nạp đủ 13 file: chuong1..6.js + chum_ngu_lieu.js + chum_ngu_lieu_mo_rong_1..6.js
   - Tổng ngân hàng: 438 MCQ + 72 chùm ngữ liệu × 4 = 288 câu -> 726 câu
   - Kiểm định cứng toàn bộ tiêu chuẩn Error-First:
       • 0 câu có giveaway ("Cả a, b, c đều đúng", "Tất cả các phương án trên"...)
       • 0 câu còn giải thích mẫu template rập khuôn
       • 0 lỗi OCR / dính chuỗi / mojibake
       • 0 lỗi cắt câu sau viết tắt (GS., PGS., TS., TP., V.I., T.W., NQ., QĐ., TT., Đ/c.)
       • 0 câu hỏi chùm có từ cực đoan/tuyệt đối hóa không cân bằng ở phương án sai
       • 0% lệch độ dài (> 1.25 khi max > 40 ký tự) ở 288 câu hỏi chùm
       • < 5% lệch độ dài mạnh (> 1.65) ở 438 câu đơn
       • 72 URL duy nhất trên miền chính thống & 72 đoạn văn nguyên văn không trùng
   - Stress-test 50 đề thi thử POLI202 liên tiếp (matrix/hard/random)
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data', 'tthcm');

const EXPECTED_MCQ_FILES = [
  { file: 'chuong1.js', topic: 'chuong1', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 86, examMcqCount: 6 },
  { file: 'chuong2.js', topic: 'chuong2', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 99, examMcqCount: 6 },
  { file: 'chuong3.js', topic: 'chuong3', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 102, examMcqCount: 8 },
  { file: 'chuong4.js', topic: 'chuong4', isFocus: false, minCount: 18, maxCount: 22, expectedCount: 20, examMcqCount: 3 },
  { file: 'chuong5.js', topic: 'chuong5', isFocus: false, minCount: 18, maxCount: 22, expectedCount: 20, examMcqCount: 3 },
  { file: 'chuong6.js', topic: 'chuong6', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 111, examMcqCount: 6 }
];

const CLUSTER_FILES = [
  { file: 'chum_ngu_lieu.js', expectedClusters: 12 },
  { file: 'chum_ngu_lieu_mo_rong_1.js', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_2.js', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_3.js', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_4.js', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_5.js', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_6.js', expectedClusters: 10 }
];

const ALL_FILES = [...EXPECTED_MCQ_FILES.map((f) => f.file), ...CLUSTER_FILES.map((f) => f.file)];
const EXPECTED_ROLES = ['nen-tang-ly-luan', 'ban-chat-dong-luc', 'van-dung-sang-tao', 'phan-bien-tong-hop'];
const PURE_LOOKUP_OPT_RE = /^\s*(?:nhận\s+định|câu|ý|mệnh\s+đề)\s*\(\d+\)\s*[.!]?\s*$/iu;
const OPT_LETTER_IN_EXP_RE = /(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![\p{L}\p{N}_])/u;
const VALID_SOURCES = new Set(['pdf-500', 'generated']);
const VALID_LEVELS = new Set(['NB', 'TH', 'VD']);
const LEVEL_TO_DIFF = { NB: 1, TH: 2, VD: 3 };
const LEVEL_TO_COG = { NB: 'nhan-biet', TH: 'thong-hieu', VD: 'van-dung' };
const OFFICIAL_DOMAINS = [
  'tapchicongsan.org.vn',
  'nhandan.vn',
  'special.nhandan.vn',
  'baochinhphu.vn',
  'xaydungchinhsach.chinhphu.vn',
  'chinhphu.vn',
  'dangcongsan.vn',
  'tulieuvankien.dangcongsan.vn'
];

const PROHIBITED_EXTREME_PHRASES = [
  'tách rời hoàn toàn',
  'xóa bỏ toàn bộ',
  'thay thế hoàn toàn',
  'không bao giờ',
  'vô điều kiện',
  'luôn luôn',
  'hoàn toàn',
  'tuyệt đối',
  'duy nhất',
  'mọi lúc',
  'tách bạch',
  'phó mặc',
  'trì hoãn',
  'khép kín',
  'bất chấp',
  'độc tôn',
  'chỉ'
];

const EXTREME_REGEXES = PROHIBITED_EXTREME_PHRASES.map((phrase) => {
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return { phrase, re: new RegExp(`(?<![\\p{L}\\p{N}_])${esc}(?![\\p{L}\\p{N}_])`, 'giu') };
});

const GIVEAWAY_RE = /(?:tất\s+cả\s+(?:các\s+)?(?:đáp\s+án|phương\s+án|ý|câu|nội\s+dung)\s*(?:trên|dưới)?(?:\s*đều\s*(?:đúng|sai))?|cả\s*[a-d]\s*[,và&]+\s*[a-d]|cả\s*(?:ba|3|bốn|4)\s*(?:phương\s+án|đáp\s+án|ý|câu)|đều\s*(?:đúng|sai|đề\s*sai)\s*[.!?]?\s*$|^[a-d]\s*,\s*[a-d]\s*,\s*[a-d]\s*đều\s*(?:đúng|sai))/i;
const TEMPLATE_EXP_RE = /(?:Đáp\s+án\s+đúng\s+là.{0,220}Lưu\s+ý\s+tránh\s+nhầm|phương\s+án\s+nhiễu\s+như)/i;
const OCR_RE = /(?:Năm\d|năm\d|Trưởng\s+Quốc\s+học|Mácxít|Đại\s+Hội\s+Tua|đề\s+sai|kế\s+họach|lao\s+đông|Tiết\s+kiện|(?<![\p{L}])vủa(?![\p{L}])|giap\s+cấp|(?<![\p{L}])nghành(?![\p{L}])|(?<![\p{L}])của\s+của(?![\p{L}])|sáng\s+lâp|Báo\s+báo|Mác\s*_\s*Lênin|thắng\s+7\/1947|Đảng\s+Cộng\s+Sản|\ba\.\s*\S+.{0,80}\bb\.\s*\S+|  +)/u;
const ABBREV_SPLIT_RE = /(?<![\p{L}\p{N}_\/])(?:GS|PGS|TS|ThS|BS|KS|TP|TX|V\.I|T\.W|Đ\/c)\.\s*\(\d+\)/iu;
const MOJIBAKE_RE = /(Ã[\x80-\xBF]|Â[\x80-\xBF]|\uFFFD|â€|Ä‘|Æ°)/;
const OPT_PREFIX_RE = /^[a-dA-D]\s*[.)]\s+/;
const ESM_FETCH_RE = /(^\s*(import|export)\s+|\bfetch\s*\()/m;

function normalizeText(str) {
  return String(str || '')
    .normalize('NFC')
    .replace(/\u00a0/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-')
    .toLowerCase()
    .replace(/[`*_.,;:!?()"'\-\/\\…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeWs(str) {
  return String(str || '')
    .normalize('NFC')
    .replace(/\u00a0/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripClauseNumbers(p) {
  return normalizeWs(String(p || '').replace(/\(\d+\)\s*/g, ' '));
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

function findExtremeHits(text, passageLower) {
  const t = String(text || '').normalize('NFC');
  const hits = [];
  const used = [];
  for (const { phrase, re } of EXTREME_REGEXES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(t)) !== null) {
      const s = m.index;
      const e = s + m[0].length;
      if (used.some(([us, ue]) => !(e <= us || s >= ue))) continue;
      if (passageLower) {
        const ctxSnip = normalizeWs(t.slice(Math.max(0, s - 12), Math.min(t.length, e + 12))).toLowerCase();
        if (ctxSnip.length >= 12 && passageLower.includes(ctxSnip)) continue;
      }
      used.push([s, e]);
      hits.push(phrase);
    }
  }
  return hits;
}

const errors = [];
const warnings = [];

// 1. Check index.html load order & Classic Script rules
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const subjPos = indexHtml.indexOf('src/data/subjects.js');
const appPos = indexHtml.indexOf('src/core/app.js');

for (const f of ALL_FILES) {
  const pos = indexHtml.indexOf(`data/tthcm/${f}`);
  if (pos === -1) errors.push(`index.html missing <script> for data/tthcm/${f}`);
  else if (pos > subjPos || pos > appPos) errors.push(`index.html loads data/tthcm/${f} after src/data/subjects.js or src/core/app.js`);

  const fullPath = path.join(dataDir, f);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file data/tthcm/${f}`);
    continue;
  }
  const src = fs.readFileSync(fullPath, 'utf8');
  if (ESM_FETCH_RE.test(src)) {
    errors.push(`Classic Script violation (import/export/fetch) in data/tthcm/${f}`);
  }
}

// 2. Load data files + subjects.js in isolated VM
const ctx = { window: {} };
vm.createContext(ctx);
const perFileCounts = {};

for (const spec of EXPECTED_MCQ_FILES) {
  const fullPath = path.join(dataDir, spec.file);
  if (!fs.existsSync(fullPath)) continue;
  const before = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.tthcm)) ? ctx.window.QUIZ_DATA.tthcm.length : 0;
  try {
    vm.runInContext(fs.readFileSync(fullPath, 'utf8'), ctx, { filename: spec.file });
  } catch (e) {
    errors.push(`Syntax/runtime error in data/tthcm/${spec.file}: ${e.message}`);
    continue;
  }
  const after = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.tthcm)) ? ctx.window.QUIZ_DATA.tthcm.length : 0;
  const loaded = after - before;
  perFileCounts[spec.file] = loaded;
  if (loaded < spec.minCount || loaded > spec.maxCount) {
    errors.push(`data/tthcm/${spec.file}: count ${loaded} outside target range [${spec.minCount}, ${spec.maxCount}]`);
  }
  if (loaded !== spec.expectedCount) {
    errors.push(`data/tthcm/${spec.file}: expected ${spec.expectedCount}, loaded ${loaded}`);
  }
}

for (const cspec of CLUSTER_FILES) {
  const fullPath = path.join(dataDir, cspec.file);
  if (!fs.existsSync(fullPath)) continue;
  const before = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.tthcm)) ? ctx.window.QUIZ_DATA.tthcm.length : 0;
  try {
    vm.runInContext(fs.readFileSync(fullPath, 'utf8'), ctx, { filename: cspec.file });
  } catch (e) {
    errors.push(`Syntax/runtime error in data/tthcm/${cspec.file}: ${e.message}`);
    continue;
  }
  const after = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.tthcm)) ? ctx.window.QUIZ_DATA.tthcm.length : 0;
  const loaded = after - before;
  perFileCounts[cspec.file] = loaded;
  if (loaded !== cspec.expectedClusters) {
    errors.push(`data/tthcm/${cspec.file}: expected ${cspec.expectedClusters} clusters, loaded ${loaded}`);
  }
}

try {
  vm.runInContext(fs.readFileSync(path.join(rootDir, 'src/data/subjects.js'), 'utf8'), ctx, { filename: 'src/data/subjects.js' });
} catch (e) {
  errors.push(`Syntax/runtime error in src/data/subjects.js: ${e.message}`);
}

// Check syntax + zero-innerHTML policy across all core, utils, data/storage services, components & objective features
const ZERO_INNERHTML_MODULES = [
  'src/core/namespace.js',
  'src/core/config.js',
  'src/core/state.js',
  'src/core/router.js',
  'src/core/app.js',
  'src/utils/dom.js',
  'src/utils/format.js',
  'src/utils/random.js',
  'src/utils/rich-text.js',
  'src/services/data-service.js',
  'src/services/storage.js',
  'src/components/toast.js',
  'src/components/modal.js',
  'src/components/palette.js',
  'src/components/question-card.js',
  'src/features/subjects/subject-list.js',
  'src/features/subjects/subject-dashboard.js',
  'src/features/practice/practice-engine.js',
  'src/features/practice/practice-ui.js',
  'src/features/exam/exam-engine.js',
  'src/features/exam/exam-ui.js',
  'src/features/review/review-ui.js',
  'src/features/preview/preview-ui.js'
];
for (const relMod of ZERO_INNERHTML_MODULES) {
  const fullMod = path.join(rootDir, relMod);
  if (!fs.existsSync(fullMod)) {
    errors.push(`Missing module ${relMod}`);
    continue;
  }
  const modSrc = fs.readFileSync(fullMod, 'utf8');
  try {
    new vm.Script(modSrc, { filename: relMod });
  } catch (e) {
    errors.push(`Syntax error in ${relMod}: ${e.message}`);
  }
  if (/\.innerHTML\s*=/.test(modSrc)) {
    errors.push(`${relMod} violates zero-innerHTML policy`);
  }
}

const tthcm = (ctx.window.QUIZ_SUBJECTS || []).find((s) => s.id === 'tthcm');
if (!tthcm) {
  errors.push('subjects.js missing subject id "tthcm"');
  console.log(JSON.stringify({ errors }, null, 2));
  process.exit(1);
}
if (tthcm.status !== 'ready') errors.push(`tthcm.status is "${tthcm.status}", expected "ready"`);
if (tthcm.code !== 'POLI202') errors.push(`tthcm.code is "${tthcm.code}", expected "POLI202"`);

const validTags = new Set(Object.keys(tthcm.tagLabels || {}));
const topicSubs = {};
let totalSubs = 0;
tthcm.topics.forEach((t) => {
  topicSubs[t.id] = new Set(Object.keys(t.subs || {}));
  totalSubs += topicSubs[t.id].size;
});

const rawEntries = (ctx.window.QUIZ_DATA && ctx.window.QUIZ_DATA.tthcm) || [];
const mcqs = rawEntries.filter((x) => x.type === 'mcq');
const clusters = rawEntries.filter((x) => x.type === 'passage_cluster');

// 3. Validate standalone MCQs
const idSet = new Set();
const byTopic = {};
const byTopicDiff = {};
const bySub = {};
const sourceMatrix = {};
const levelMatrix = {};
const ansDist = {};
['chuong1', 'chuong2', 'chuong3', 'chuong4', 'chuong5', 'chuong6'].forEach((t) => {
  byTopic[t] = 0;
  byTopicDiff[t] = { 1: 0, 2: 0, 3: 0 };
  sourceMatrix[t] = { 'pdf-500': 0, generated: 0, total: 0 };
  levelMatrix[t] = { NB: 0, TH: 0, VD: 0 };
  ansDist[t] = [0, 0, 0, 0];
});

let giveawaysCount = 0;
let templateExplanationsCount = 0;
let ocrErrorsCount = 0;
let mcqSkewGt165 = 0;

mcqs.forEach((q, idx) => {
  const lbl = `mcq[${idx}] (${q.id || 'no-id'})`;
  if (!/^TTHCM-C[1-6]-\d{3}$/.test(q.id || '')) errors.push(`${lbl}: invalid id format`);
  else if (idSet.has(q.id)) errors.push(`${lbl}: duplicate id`);
  else idSet.add(q.id);

  if (!topicSubs[q.topic] || !topicSubs[q.topic].has(q.sub)) {
    errors.push(`${lbl}: invalid topic/sub (${q.topic}/${q.sub})`);
  } else {
    byTopic[q.topic]++;
    bySub[q.sub] = (bySub[q.sub] || 0) + 1;
  }

  if (!validTags.has(q.tag)) errors.push(`${lbl}: unknown tag "${q.tag}"`);
  if (!VALID_SOURCES.has(q.source)) errors.push(`${lbl}: invalid source "${q.source}"`);
  else {
    sourceMatrix[q.topic][q.source]++;
    sourceMatrix[q.topic].total++;
  }

  if (!VALID_LEVELS.has(q.level)) errors.push(`${lbl}: invalid level "${q.level}"`);
  else {
    levelMatrix[q.topic][q.level]++;
    if (q.difficulty !== LEVEL_TO_DIFF[q.level]) errors.push(`${lbl}: difficulty mismatch`);
    if (q.cognitiveLevel !== LEVEL_TO_COG[q.level]) errors.push(`${lbl}: cognitiveLevel mismatch`);
    byTopicDiff[q.topic][q.difficulty]++;
  }

  if (typeof q.reference !== 'string' || q.reference.trim().length < 10) errors.push(`${lbl}: reference missing/short`);
  if (typeof q.question !== 'string' || q.question.trim().length < 15) errors.push(`${lbl}: empty/short question`);

  const isGen = q.source === 'generated';
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${lbl}: must have 4 options`);
  } else {
    const normOpts = new Set();
    q.options.forEach((o, oi) => {
      if (typeof o !== 'string' || !o.trim()) errors.push(`${lbl}: empty option[${oi}]`);
      if (OPT_PREFIX_RE.test(o)) errors.push(`${lbl}: option[${oi}] retains a./b./c./d. prefix`);
      const no = normalizeText(o);
      if (normOpts.has(no)) errors.push(`${lbl}: duplicate option[${oi}]`);
      normOpts.add(no);
      if (GIVEAWAY_RE.test(o.trim())) {
        giveawaysCount++;
        errors.push(`${lbl}: giveaway option "${o}"`);
      }
      if (isGen && oi !== q.answer) {
        const hits = findExtremeHits(o, '');
        const corrHits = findExtremeHits(q.options[q.answer] || '', '');
        if (hits.length >= 2 && corrHits.length === 0) {
          errors.push(`${lbl}: generated distractor[${oi}] has >=2 extreme words (${hits.join(', ')})`);
        }
      }
    });
    const lens = q.options.map((o) => o.trim().length);
    const mn = Math.min(...lens);
    const mx = Math.max(...lens);
    if (mn > 0 && mx / mn > 1.65) {
      mcqSkewGt165++;
      warnings.push(`${lbl}: mcq length skew ${(mx / mn).toFixed(2)} (lens=${lens.join(',')})`);
    }
  }

  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${lbl}: invalid answer ${q.answer}`);
  else if (ansDist[q.topic]) ansDist[q.topic][q.answer]++;

  const exp = String(q.explanation || '').trim();
  if (exp.length < 40) errors.push(`${lbl}: explanation missing/too short`);
  if (TEMPLATE_EXP_RE.test(exp)) {
    templateExplanationsCount++;
    errors.push(`${lbl}: boilerplate template explanation`);
  }

  const qo = [q.question, ...(q.options || [])].join(' | ');
  const mOcr = qo.match(OCR_RE);
  if (mOcr) {
    ocrErrorsCount++;
    errors.push(`${lbl}: OCR/typo match "${mOcr[0]}"`);
  }

  [q.question, q.explanation, q.reference, ...(q.options || [])].forEach((tf) => {
    if (/<\/?[A-Za-z][^>]*>/.test(tf || '')) errors.push(`${lbl}: raw HTML detected`);
    if (((tf || '').match(/\*\*/g) || []).length % 2 !== 0) errors.push(`${lbl}: unbalanced **`);
    if (((tf || '').match(/`/g) || []).length % 2 !== 0) errors.push(`${lbl}: unbalanced backtick`);
    if (MOJIBAKE_RE.test(tf || '')) errors.push(`${lbl}: mojibake detected`);
  });
});

const mcqSevereSkewPct = Number(((mcqSkewGt165 / Math.max(mcqs.length, 1)) * 100).toFixed(2));
if (mcqSevereSkewPct >= 5) {
  errors.push(`MCQ severe length skew (>1.65) is ${mcqSevereSkewPct}% (${mcqSkewGt165}/${mcqs.length}) >= 5%`);
}

// Enforce non-focus NB/TH >= 85%
['chuong4', 'chuong5'].forEach((ch) => {
  const nbTh = levelMatrix[ch].NB + levelMatrix[ch].TH;
  const pct = nbTh / Math.max(byTopic[ch], 1);
  if (pct < 0.85) errors.push(`${ch}: NB+TH ratio ${(pct * 100).toFixed(1)}% < 85%`);
});

// Hotspot coverage
function countMatch(topic, re) {
  return mcqs.filter((q) => q.topic === topic && re.test(`${q.question} ${q.options.join(' ')} ${q.explanation}`)).length;
}
const hotspotCoverage = {
  chuong1: {
    khaiNiem: bySub['khai-niem-dh11'] || 0,
    daiHoiVII_IX_XI: countMatch('chuong1', /đại hội\s+(vii|ix|xi|7|9|11|lần thứ vii|lần thứ ix|lần thứ xi)/i),
    nhanThucDaiHoiSub: bySub['nhan-thuc-dai-hoi'] || 0,
    doiTuongPPL: bySub['doi-tuong-pp-y-nghia'] || 0
  },
  chuong2: {
    nhoGiao: countMatch('chuong2', /nho giáo|khổng tử/i),
    phatGiao: countMatch('chuong2', /phật giáo/i),
    macLenin: countMatch('chuong2', /mác\s*[–-]\s*lênin/i),
    phanKiSub: bySub['qua-trinh-phan-ki'] || 0
  },
  chuong3: {
    mucI_docLapDanToc: bySub['doc-lap-dan-toc'] || 0,
    mucI_cmGPDT: bySub['cm-giai-phong-dt'] || 0,
    mucIII_CNXH: bySub['chu-nghia-xa-hoi'] || 0
  },
  chuong6: {
    daoDucSub: bySub['dao-duc'] || 0,
    vanHoaSub: bySub['van-hoa'] || 0,
    conNguoiSub: bySub['con-nguoi'] || 0
  }
};

// 4. Validate ALL 72 passage clusters (288 Qs)
if (clusters.length !== 72) errors.push(`Expected 72 passage clusters, got ${clusters.length}`);

let clusterQuestionCount = 0;
let abbrevSplitCount = 0;
let clusterExtreme1Count = 0;
let clusterExtreme2Count = 0;
let clusterLengthViolations = 0;
const seenUrls = new Map();
const seenPassages = new Map();
const clusterTopicDist = {};
const clusterAnsDist = [0, 0, 0, 0];

clusters.forEach((cl) => {
  const lbl = `cluster(${cl.id})`;
  if (!/^POLI202-CL\d{2}$/.test(cl.id || '')) errors.push(`${lbl}: invalid cluster id`);
  if (idSet.has(cl.id)) errors.push(`${lbl}: duplicate cluster id`);
  else idSet.add(cl.id);

  clusterTopicDist[cl.topic] = (clusterTopicDist[cl.topic] || 0) + 1;
  if (!cl.sourceTitle || !cl.sourceOrg || !cl.sourceDate || !cl.sourceUrl) errors.push(`${lbl}: missing citation metadata`);
  try {
    const host = new URL(cl.sourceUrl).hostname.toLowerCase();
    if (!OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith('.' + d))) {
      errors.push(`${lbl}: non-official domain ${host}`);
    }
    if (seenUrls.has(cl.sourceUrl)) errors.push(`${lbl}: duplicate sourceUrl with ${seenUrls.get(cl.sourceUrl)}`);
    else seenUrls.set(cl.sourceUrl, cl.id);
  } catch {
    errors.push(`${lbl}: malformed sourceUrl`);
  }

  const passage = String(cl.passage || '').trim();
  const normP = stripClauseNumbers(passage).toLowerCase();
  if (seenPassages.has(normP)) errors.push(`${lbl}: duplicate passage with ${seenPassages.get(normP)}`);
  else seenPassages.set(normP, cl.id);

  if (ABBREV_SPLIT_RE.test(passage)) {
    abbrevSplitCount++;
    errors.push(`${lbl}: abbreviation split bug in passage`);
  }
  if (MOJIBAKE_RE.test(passage)) errors.push(`${lbl}: mojibake in passage`);

  const matches = [...passage.matchAll(/\((\d+)\)\s*/g)].map((m) => Number(m[1]));
  if (matches.length < 4 || matches.length > 7) errors.push(`${lbl}: clause count ${matches.length} outside [4..7]`);
  matches.forEach((n, i) => { if (n !== i + 1) errors.push(`${lbl}: non-continuous (${n})`); });
  const maxC = matches.length;

  if (!Array.isArray(cl.questions) || cl.questions.length !== 4) {
    errors.push(`${lbl}: must have exactly 4 questions`);
    return;
  }

  const roles = cl.questions.map((q) => q.clusterRole);
  if (JSON.stringify(roles) !== JSON.stringify(EXPECTED_ROLES)) {
    errors.push(`${lbl}: roles ${JSON.stringify(roles)} != ${JSON.stringify(EXPECTED_ROLES)}`);
  }

  cl.questions.forEach((q) => {
    clusterQuestionCount++;
    if (idSet.has(q.id)) errors.push(`${lbl}: duplicate id ${q.id}`);
    else idSet.add(q.id);

    if (!topicSubs[q.topic] || !topicSubs[q.topic].has(q.sub)) {
      errors.push(`${q.id}: invalid topic/sub (${q.topic}/${q.sub})`);
    }
    if (!Array.isArray(q.evidenceClauses) || !q.evidenceClauses.length) {
      errors.push(`${q.id}: missing evidenceClauses`);
    } else {
      q.evidenceClauses.forEach((c) => {
        if (c < 1 || c > maxC) errors.push(`${q.id}: evidenceClause ${c} out of 1..${maxC}`);
      });
    }

    const stem = String(q.question || '').trim();
    const exp = String(q.explanation || '').trim();
    for (const m of (stem + ' ' + exp).matchAll(/`?\((\d+)\)`?/g)) {
      const k = Number(m[1]);
      if (k > 1900) continue;
      if (k < 1 || k > maxC) errors.push(`${q.id}: clause ref (${k}) out of 1..${maxC}`);
    }
    if (!/\(\d+\)/.test(exp)) errors.push(`${q.id}: explanation missing clause (k) citation`);
    if (exp.length < 180) errors.push(`${q.id}: explanation too short (${exp.length} chars, need >= 180)`);
    if (OPT_LETTER_IN_EXP_RE.test(exp)) errors.push(`${q.id}: explanation cites option letter A/B/C/D`);
    if (TEMPLATE_EXP_RE.test(exp)) {
      templateExplanationsCount++;
      errors.push(`${q.id}: boilerplate template explanation`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${q.id}: must have 4 options`);
      return;
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      errors.push(`${q.id}: invalid answer ${q.answer}`);
      return;
    }
    clusterAnsDist[q.answer]++;

    if (new Set(q.options.map(normalizeText)).size < 4) errors.push(`${q.id}: duplicate options`);

    const corrHits = findExtremeHits(q.options[q.answer], normP);
    q.options.forEach((o, oi) => {
      const os = o.trim();
      if (PURE_LOOKUP_OPT_RE.test(os)) {
        errors.push(`${q.id}: pure lookup option "${os}"`);
      }
      if (os.length < 55) {
        errors.push(`${q.id}: option ${oi} too short (${os.length} < 55 chars)`);
      }
      if (GIVEAWAY_RE.test(os)) {
        giveawaysCount++;
        errors.push(`${q.id}: giveaway option "${o}"`);
      }
      if (MOJIBAKE_RE.test(o)) errors.push(`${q.id}: mojibake in option ${oi}`);
      if (oi !== q.answer) {
        const wHits = findExtremeHits(o, normP);
        if (wHits.length >= 2 && corrHits.length === 0) {
          clusterExtreme2Count++;
          errors.push(`${q.id}: wrong opt ${oi} has >=2 extreme words (${wHits.join(', ')})`);
        } else if (wHits.length >= 1 && corrHits.length === 0) {
          clusterExtreme1Count++;
          errors.push(`${q.id}: wrong opt ${oi} has unbalanced extreme word(s) (${wHits.join(', ')})`);
        }
      }
    });

    const lens = q.options.map((o) => o.trim().length);
    const mn = Math.min(...lens);
    const mx = Math.max(...lens);
    if (mx > 40 && (mn === 0 || mx / mn > 1.25)) {
      clusterLengthViolations++;
      errors.push(`${q.id}: cluster length ratio ${(mx / mn).toFixed(2)} > 1.25 (lens=${lens.join(',')})`);
    }
  });
});

// 5. Validate examConfig quotas (6-6-8-3-3-6 = 32)
const expectedChMcq = { chuong1: 6, chuong2: 6, chuong3: 8, chuong4: 3, chuong5: 3, chuong6: 6 };
const mcqSum = tthcm.topics.reduce((a, t) => a + (t.examMcqCount || 0), 0);
if (mcqSum !== 32) errors.push(`Sum of examMcqCount expected 32, got ${mcqSum}`);
tthcm.topics.forEach((t) => {
  if (t.examMcqCount !== expectedChMcq[t.id]) {
    errors.push(`${t.id}: examMcqCount (${t.examMcqCount}) !== expected (${expectedChMcq[t.id]})`);
  }
});

['matrix', 'hard'].forEach((mode) => {
  const mq = tthcm.examConfig.diffQuotas && tthcm.examConfig.diffQuotas[mode];
  if (!mq) { errors.push(`Missing diffQuotas.${mode}`); return; }
  let sum = 0;
  tthcm.topics.forEach((t) => {
    const qm = mq[t.id];
    const ts = (qm[1] || 0) + (qm[2] || 0) + (qm[3] || 0);
    sum += ts;
    if (ts !== t.examMcqCount) errors.push(`diffQuotas.${mode}.${t.id} sum (${ts}) !== ${t.examMcqCount}`);
    [1, 2, 3].forEach((d) => {
      if ((qm[d] || 0) > byTopicDiff[t.id][d]) {
        errors.push(`diffQuotas.${mode}.${t.id}[${d}] (${qm[d]}) exceeds pool (${byTopicDiff[t.id][d]})`);
      }
    });
  });
  if (sum !== 32) errors.push(`diffQuotas.${mode} total (${sum}) !== 32`);
});

// 6. Stress-test 50 consecutive POLI202 mock exams
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pickRoundRobinBySub(candidates, subKeys, targetCount, usedIds) {
  const picked = [];
  if (targetCount <= 0 || !candidates.length) return picked;
  const buckets = new Map();
  subKeys.forEach((k) => buckets.set(k, []));
  shuffle(candidates).forEach((q) => {
    if (usedIds.has(q.id)) return;
    if (!buckets.has(q.sub)) buckets.set(q.sub, []);
    buckets.get(q.sub).push(q);
  });
  const order = shuffle(Array.from(buckets.keys()));
  let progress = true;
  while (picked.length < targetCount && progress) {
    progress = false;
    for (const sk of order) {
      if (picked.length >= targetCount) break;
      const arr = buckets.get(sk);
      if (arr && arr.length > 0) {
        const q = arr.pop();
        if (!usedIds.has(q.id)) { usedIds.add(q.id); picked.push(q); progress = true; }
      }
    }
  }
  return picked;
}

const clusterMap = new Map(clusters.map((c) => [c.id, c]));
const allNormalizedQs = [
  ...mcqs,
  ...clusters.flatMap((cl) => cl.questions.map((q, idx) => ({ ...q, type: 'passage_mcq', clusterId: cl.id, clusterIndex: idx })))
];
const topicsWithPool = tthcm.topics.map((t) => ({ ...t, questions: allNormalizedQs.filter((q) => q.topic === t.id) }));

function assembleMock(mixMode) {
  const cfg = tthcm.examConfig;
  const usedIds = new Set();
  const assembled = [];
  cfg.parts.forEach((part) => {
    if (part.type === 'mcq') {
      let partPicked = [];
      topicsWithPool.forEach((t) => {
        const pool = t.questions.filter((q) => q.type === 'mcq');
        const subKeys = Object.keys(t.subs || {});
        if (mixMode === 'random') {
          partPicked.push(...pickRoundRobinBySub(pool, subKeys, t.examMcqCount, usedIds));
        } else {
          const qm = cfg.diffQuotas[mixMode][t.id];
          partPicked.push(
            ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 1), subKeys, qm[1], usedIds),
            ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 2), subKeys, qm[2], usedIds),
            ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 3), subKeys, qm[3], usedIds)
          );
        }
      });
      assembled.push(...shuffle(partPicked.slice(0, part.count)));
    } else if (part.type === 'passage_cluster') {
      const avail = Array.from(clusterMap.values()).filter((cl) => !usedIds.has(cl.id));
      shuffle(avail).slice(0, part.clusterCount || 1).forEach((cl) => {
        usedIds.add(cl.id);
        assembled.push(...allNormalizedQs.filter((q) => q.clusterId === cl.id).sort((a, b) => a.clusterIndex - b.clusterIndex));
      });
    }
  });
  return assembled;
}

const STRESS_RUNS = 50;
let stressPassed = 0;
const modes = ['matrix', 'hard', 'random'];
const clustersSeen = new Set();
let ch45VdLeaked = 0;

for (let i = 0; i < STRESS_RUNS; i++) {
  const mode = modes[i % modes.length];
  const exam = assembleMock(mode);
  const ids = new Set(exam.map((q) => q.id));
  const singles = exam.filter((q) => q.type === 'mcq');
  const passages = exam.filter((q) => q.type === 'passage_mcq');
  const clIds = [...new Set(passages.map((q) => q.clusterId))];
  clIds.forEach((id) => clustersSeen.add(id));

  let ok = exam.length === 40 && ids.size === 40 && singles.length === 32 && passages.length === 8 && clIds.length === 2;
  if (ok) {
    for (const [ch, exp] of Object.entries(expectedChMcq)) {
      const cnt = singles.filter((q) => q.topic === ch).length;
      if (cnt !== exp) { ok = false; errors.push(`Stress ${i} (${mode}): ${ch} got ${cnt}, expected ${exp}`); }
    }
    ch45VdLeaked += singles.filter((q) => (q.topic === 'chuong4' || q.topic === 'chuong5') && q.level === 'VD').length;
    if (new Set(exam.slice(32, 36).map((q) => q.clusterId)).size !== 1 || new Set(exam.slice(36, 40).map((q) => q.clusterId)).size !== 1) {
      ok = false;
      errors.push(`Stress ${i} (${mode}): clusters not contiguous`);
    }
  }
  if (ok) stressPassed++;
}
if (ch45VdLeaked > 0) errors.push(`Non-focus Ch.4/5 leaked ${ch45VdLeaked} VD items into stress exams`);

const grandSource = {
  'pdf-500': Object.values(sourceMatrix).reduce((s, r) => s + r['pdf-500'], 0),
  generated: Object.values(sourceMatrix).reduce((s, r) => s + r.generated, 0),
  total: mcqs.length
};
const grandLevel = {
  NB: Object.values(levelMatrix).reduce((s, r) => s + r.NB, 0),
  TH: Object.values(levelMatrix).reduce((s, r) => s + r.TH, 0),
  VD: Object.values(levelMatrix).reduce((s, r) => s + r.VD, 0)
};

const report = {
  subject: 'POLI202 (tthcm)',
  status: tthcm.status,
  grandTotalAllItems: mcqs.length + clusterQuestionCount,
  standaloneMcqTotal: mcqs.length,
  passageClustersCount: clusters.length,
  passageQuestionsTotal: clusterQuestionCount,
  perFileCounts,
  sourceMatrixByChapter: { ...sourceMatrix, TOTAL: grandSource },
  levelMatrixByChapter: { ...levelMatrix, TOTAL: grandLevel },
  hotspotCoverage,
  clusterTopicDist,
  subsCovered: `${Object.keys(bySub).length}/${totalSubs}`,
  answerDistByChapter: ansDist,
  clusterAnswerDist: clusterAnsDist,
  qualityGates: {
    giveawaysCount,
    templateExplanationsCount,
    ocrErrorsCount,
    abbrevSplitCount,
    clusterExtremeWrong1Count: clusterExtreme1Count,
    clusterExtremeWrong2Count: clusterExtreme2Count,
    clusterLengthViolations,
    mcqSevereSkewGt165Count: mcqSkewGt165,
    mcqSevereSkewPct
  },
  examMatrixMcqWeights: expectedChMcq,
  stressTest: { runs: STRESS_RUNS, passed: stressPassed, uniqueClustersSampled: clustersSeen.size, ch45VdLeaked },
  errorsCount: errors.length,
  warningsCount: warnings.length,
  errors: errors.slice(0, 40)
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);

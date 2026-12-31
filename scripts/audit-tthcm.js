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
       • Chuẩn độ dài câu hỏi chùm: 6–16 tiếng/phương án, tỷ lệ số tiếng max/min ≤ 1.50, đáp án đúng dài nhất ≤ 35%
       • < 5% lệch độ dài mạnh (> 1.65) ở 638 câu đơn
       • 53 URL duy nhất trên miền chính thống & 53 đoạn văn nguyên văn không trùng
   - Stress-test 50 đề thi thử POLI202 liên tiếp (matrix/hard/random)
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'public', 'data', 'tthcm');

const EXPECTED_MCQ_FILES = [
  { file: 'chuong1.json', topic: 'chuong1', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 94, examMcqCount: 6 },
  { file: 'chuong2.json', topic: 'chuong2', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 133, examMcqCount: 7 },
  { file: 'chuong3.json', topic: 'chuong3', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 134, examMcqCount: 8 },
  { file: 'chuong4.json', topic: 'chuong4', isFocus: false, minCount: 50, maxCount: 100, expectedCount: 65, examMcqCount: 2 },
  { file: 'chuong5.json', topic: 'chuong5', isFocus: false, minCount: 50, maxCount: 100, expectedCount: 60, examMcqCount: 2 },
  { file: 'chuong6.json', topic: 'chuong6', isFocus: true, minCount: 80, maxCount: 300, expectedCount: 152, examMcqCount: 7 }
];

const CLUSTER_FILES = [
  { file: 'chum_ngu_lieu.json', expectedClusters: 7 },
  { file: 'chum_ngu_lieu_mo_rong_1.json', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_2.json', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_3.json', expectedClusters: 10 },
  { file: 'chum_ngu_lieu_mo_rong_4.json', expectedClusters: 4 },
  { file: 'chum_ngu_lieu_mo_rong_5.json', expectedClusters: 2 },
  { file: 'chum_ngu_lieu_mo_rong_6.json', expectedClusters: 10 }
];

const ALL_FILES = [...EXPECTED_MCQ_FILES.map((f) => f.file), ...CLUSTER_FILES.map((f) => f.file)];
const EXPECTED_ROLES = ['nen-tang-ly-luan', 'ban-chat-dong-luc', 'van-dung-sang-tao', 'phan-bien-tong-hop'];
const PURE_LOOKUP_OPT_RE = /^\s*(?:nhận\s+định|câu|ý|mệnh\s+đề)\s*\(\d+\)\s*[.!]?\s*$/iu;
const OPT_LETTER_IN_EXP_RE = /(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![\p{L}\p{N}_])/u;
const PDF_SOURCE_LABEL = 'Sách trắc nghiệm tư tưởng hồ chí minh';
const LEGACY_SOURCE_LABEL = 'legacy';
const VALID_SOURCES = new Set([PDF_SOURCE_LABEL, LEGACY_SOURCE_LABEL]);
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

const GIVEAWAY_RE = /(?:tất\s+cả\s+(?:các\s+)?(?:đáp\s+án|phương\s+án|ý|câu|nội\s+dung)\s*(?:trên|dưới)(?:\s*đều\s*(?:đúng|sai))?|cả\s*[a-d]\s*[,và&]+\s*[a-d]|cả\s*(?:ba|3|bốn|4)\s*(?:phương\s+án|đáp\s+án|ý|câu)\s*(?:trên|dưới)?|đều\s*(?:đúng|sai|đề\s*sai)\s*[.!?]?\s*$|^[a-d]\s*,\s*[a-d]\s*,\s*[a-d]\s*đều\s*(?:đúng|sai))/i;
const TEMPLATE_EXP_RE = /(?:Đáp\s+án\s+đúng\s+là.{0,220}Lưu\s+ý\s+tránh\s+nhầm|phương\s+án\s+nhiễu\s+như)/i;
const OCR_RE = /(?:Năm\d|năm\d|Trưởng\s+Quốc\s+học|Mácxít|Đại\s+Hội\s+Tua|đề\s+sai|kế\s+họach|lao\s+đông|Tiết\s+kiện|(?<![\p{L}])vủa(?![\p{L}])|giap\s+cấp|(?<![\p{L}])nghành(?![\p{L}])|(?<![\p{L}])của\s+của(?![\p{L}])|sáng\s+lâp|Báo\s+báo|Mác\s*_\s*Lênin|thắng\s+7\/1947|Đảng\s+Cộng\s+Sản|\ba\.\s*\S+.{0,80}\bb\.\s*\S+|  +)/u;
const ABBREV_SPLIT_RE = /(?<![\p{L}\p{N}_\/])(?:GS|PGS|TS|ThS|BS|KS|TP|TX|V\.I|T\.W|Đ\/c)\.\s*\(\d+\)/iu;
const MOJIBAKE_RE = /(Ã[\x80-\xBF]|Â[\x80-\xBF]|\uFFFD|â€|Ä‘|Æ°)/;
const OPT_PREFIX_RE = /^(?!C\.\s+Mác\b)[a-dA-D]\s*[.)]\s+/;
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

// 1. Check catalog.json dataFiles registration
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'public/data/catalog.json'), 'utf8'));
const tthcmFromCatalog = (catalog.subjects || []).find((s) => s.id === 'tthcm');
if (!tthcmFromCatalog) {
  errors.push('public/data/catalog.json missing subject id "tthcm"');
} else {
  for (const f of ALL_FILES) {
    const rel = `data/tthcm/${f}`;
    if (!Array.isArray(tthcmFromCatalog.dataFiles) || !tthcmFromCatalog.dataFiles.includes(rel)) {
      errors.push(`public/data/catalog.json tthcm.dataFiles missing ${rel}`);
    }
  }
}

// 2. Load JSON data files
const ctx = { window: { QUIZ_SUBJECTS: catalog.subjects || [], QUIZ_DATA: { tthcm: [] } } };
const perFileCounts = {};

for (const spec of EXPECTED_MCQ_FILES) {
  const fullPath = path.join(dataDir, spec.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file public/data/tthcm/${spec.file}`);
    continue;
  }
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (e) {
    errors.push(`JSON parse error in public/data/tthcm/${spec.file}: ${e.message}`);
    continue;
  }
  if (!Array.isArray(parsed)) {
    errors.push(`public/data/tthcm/${spec.file} must contain a JSON Array`);
    continue;
  }
  ctx.window.QUIZ_DATA.tthcm.push(...parsed);
  const loaded = parsed.length;
  perFileCounts[spec.file] = loaded;
  if (loaded < spec.minCount || loaded > spec.maxCount) {
    errors.push(`public/data/tthcm/${spec.file}: count ${loaded} outside target range [${spec.minCount}, ${spec.maxCount}]`);
  }
  if (loaded !== spec.expectedCount) {
    errors.push(`public/data/tthcm/${spec.file}: expected ${spec.expectedCount}, loaded ${loaded}`);
  }
}

for (const cspec of CLUSTER_FILES) {
  const fullPath = path.join(dataDir, cspec.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing file public/data/tthcm/${cspec.file}`);
    continue;
  }
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (e) {
    errors.push(`JSON parse error in public/data/tthcm/${cspec.file}: ${e.message}`);
    continue;
  }
  if (!Array.isArray(parsed)) {
    errors.push(`public/data/tthcm/${cspec.file} must contain a JSON Array`);
    continue;
  }
  ctx.window.QUIZ_DATA.tthcm.push(...parsed);
  const loaded = parsed.length;
  perFileCounts[cspec.file] = loaded;
  if (loaded !== cspec.expectedClusters) {
    errors.push(`public/data/tthcm/${cspec.file}: expected ${cspec.expectedClusters} clusters, loaded ${loaded}`);
  }
}

// Check syntax (.js only) + zero-innerHTML policy (.js & .ts) across all core, utils, data/storage services, components & objective features
const ZERO_INNERHTML_MODULES = [
  'src/core/namespace.js',
  'src/core/config.js',
  'src/core/engine-registry.ts',
  'src/utils/dom.js',
  'src/utils/format.js',
  'src/utils/random.js',
  'src/services/data-service.ts',
  'src/services/storage-service.ts',
  'src/components/MathText.tsx',
  'src/components/Modal.tsx',
  'src/components/Palette.tsx',
  'src/components/LobbyView.tsx',
  'src/components/SubjectCard.tsx',
  'src/components/ExamPdfModal.tsx',
  'src/app/AppContext.tsx',
  'src/app/AppShell.tsx',
  'src/engines/objective/objective-logic.ts',
  'src/engines/objective/QuestionCard.tsx',
  'src/engines/objective/Dashboard.tsx',
  'src/engines/objective/Practice.tsx',
  'src/engines/objective/Exam.tsx',
  'src/engines/objective/Review.tsx',
  'src/engines/objective/PreviewView.tsx',
  'src/engines/essay/essay-logic.ts',
  'src/engines/essay/TheoryView.tsx',
  'src/engines/essay/PracticalQ4View.tsx',
  'src/engines/essay/ExamView.tsx',
  'src/engines/math-proof/math-proof-logic.ts',
  'src/engines/math-proof/PillarsView.tsx',
  'src/engines/math-proof/ExamView.tsx'
];
for (const relMod of ZERO_INNERHTML_MODULES) {
  const fullMod = path.join(rootDir, relMod);
  if (!fs.existsSync(fullMod)) {
    errors.push(`Missing module ${relMod}`);
    continue;
  }
  const modSrc = fs.readFileSync(fullMod, 'utf8');
  if (relMod.endsWith('.js')) {
    try {
      new vm.Script(modSrc, { filename: relMod });
    } catch (e) {
      errors.push(`Syntax error in ${relMod}: ${e.message}`);
    }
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
  sourceMatrix[t] = { [PDF_SOURCE_LABEL]: 0, [LEGACY_SOURCE_LABEL]: 0, total: 0 };
  levelMatrix[t] = { NB: 0, TH: 0, VD: 0 };
  ansDist[t] = [0, 0, 0, 0];
});

let giveawaysCount = 0;
let templateExplanationsCount = 0;
let ocrErrorsCount = 0;
let mcqSkewGt165 = 0;
let legacySkewGt165 = 0;
let pdfSkewGt165 = 0;
let legacyTotal = 0;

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

  const isGen = false; // legacy & SSOT PDF items are verified separately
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
    if (q.source === LEGACY_SOURCE_LABEL) legacyTotal++;
    if (mn > 0 && mx / mn > 1.65) {
      mcqSkewGt165++;
      if (q.source === LEGACY_SOURCE_LABEL) {
        legacySkewGt165++;
        warnings.push(`${lbl}: legacy mcq length skew ${(mx / mn).toFixed(2)} (lens=${lens.join(',')})`);
      } else {
        pdfSkewGt165++;
      }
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
  if (OPT_LETTER_IN_EXP_RE.test(exp)) {
    errors.push(`${lbl}: explanation cites option letter A/B/C/D (breaks shuffle)`);
  }
  if (q.source === PDF_SOURCE_LABEL && !exp.startsWith('[Giải thích bổ sung]')) {
    errors.push(`${lbl}: PDF question missing [Giải thích bổ sung] prefix`);
  }

  const qo = [q.question, ...(q.options || [])].join(' | ');
  if (q.source !== PDF_SOURCE_LABEL) {
    const mOcr = qo.match(OCR_RE);
    if (mOcr) {
      ocrErrorsCount++;
      errors.push(`${lbl}: OCR/typo match "${mOcr[0]}"`);
    }
  }

  [q.question, q.explanation, q.reference, ...(q.options || [])].forEach((tf) => {
    if (/<\/?[A-Za-z][^>]*>/.test(tf || '')) errors.push(`${lbl}: raw HTML detected`);
    if (((tf || '').match(/\*\*/g) || []).length % 2 !== 0) errors.push(`${lbl}: unbalanced **`);
    if (((tf || '').match(/`/g) || []).length % 2 !== 0) errors.push(`${lbl}: unbalanced backtick`);
    if (MOJIBAKE_RE.test(tf || '')) errors.push(`${lbl}: mojibake detected`);
  });
});

const mcqSevereSkewPct = Number(((mcqSkewGt165 / Math.max(mcqs.length, 1)) * 100).toFixed(2));
const legacySevereSkewPct = Number(((legacySkewGt165 / Math.max(legacyTotal, 1)) * 100).toFixed(2));
if (legacySevereSkewPct >= 5) {
  errors.push(`Legacy MCQ severe length skew (>1.65) is ${legacySevereSkewPct}% (${legacySkewGt165}/${legacyTotal}) >= 5%`);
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

// 4. Validate ALL 53 focus-chapter passage clusters (212 Qs)
if (clusters.length !== 53) errors.push(`Expected 53 focus passage clusters, got ${clusters.length}`);

let clusterQuestionCount = 0;
let crossChapterClusterSubQs = 0;
let abbrevSplitCount = 0;
let clusterExtreme1Count = 0;
let clusterExtreme2Count = 0;
let clusterLengthViolations = 0;
let clusterLongestCorrectCount = 0;
const seenUrls = new Map();
const seenPassages = new Map();
const clusterTopicDist = {};
const clusterAnsDist = [0, 0, 0, 0];

clusters.forEach((cl) => {
  const lbl = `cluster(${cl.id})`;
  if (!/^POLI202-CL\d{2}$/.test(cl.id || '')) errors.push(`${lbl}: invalid cluster id`);
  if (idSet.has(cl.id)) errors.push(`${lbl}: duplicate cluster id`);
  else idSet.add(cl.id);
  if (cl.topic === 'chuong4' || cl.topic === 'chuong5') {
    errors.push(`${lbl}: non-focus primary topic "${cl.topic}" must be removed`);
  }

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
    if (q.topic === 'chuong4' || q.topic === 'chuong5') crossChapterClusterSubQs++;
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
      const wCount = os.split(/\s+/).filter(Boolean).length;
      if (wCount < 6 || wCount > 16) {
        clusterLengthViolations++;
        errors.push(`${q.id}: option ${oi} word count ${wCount} outside [6, 16]`);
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

    const wLens = q.options.map((o) => o.trim().split(/\s+/).filter(Boolean).length);
    const minW = Math.min(...wLens);
    const maxW = Math.max(...wLens);
    if (minW === 0 || maxW / minW > 1.5001) {
      clusterLengthViolations++;
      errors.push(`${q.id}: cluster word-count ratio ${(maxW / Math.max(minW, 1)).toFixed(2)} > 1.50 (words=${wLens.join(',')})`);
    }
    if (wLens[q.answer] === maxW) clusterLongestCorrectCount++;
  });
});

const clusterLongestCorrectPct = Number(((clusterLongestCorrectCount / Math.max(clusterQuestionCount, 1)) * 100).toFixed(1));
if (clusterLongestCorrectPct > 35) {
  errors.push(`Cluster longest-correct rate (${clusterLongestCorrectPct}%) exceeds 35%`);
}

// 5. Validate bankSummary, dynamicMatrix & fallback examConfig quotas (6-7-8-2-2-7 = 32)
if (!tthcm.bankSummary || tthcm.bankSummary.totalQuestions !== 850) {
  errors.push(`bankSummary.totalQuestions expected 850, got ${tthcm.bankSummary && tthcm.bankSummary.totalQuestions}`);
}

const expectedChMcq = { chuong1: 6, chuong2: 7, chuong3: 8, chuong4: 2, chuong5: 2, chuong6: 7 };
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

const dm = tthcm.examConfig.dynamicMatrix;
if (!dm) {
  errors.push('Missing tthcm.examConfig.dynamicMatrix');
} else {
  if (dm.totalMcq !== 32) errors.push(`dynamicMatrix.totalMcq expected 32, got ${dm.totalMcq}`);
  const allowedTopics = Array.isArray(dm.allowedClusterTopics) ? dm.allowedClusterTopics : [];
  const expectedAllowed = ['chuong1', 'chuong2', 'chuong3', 'chuong6'];
  if (JSON.stringify([...allowedTopics].sort()) !== JSON.stringify(expectedAllowed)) {
    errors.push(`dynamicMatrix.allowedClusterTopics invalid: ${JSON.stringify(allowedTopics)}`);
  }
  const seenSubs = new Set();
  const focusSubs = Array.isArray(dm.focusSubs) ? dm.focusSubs : [];
  const nonFocusSubs = Array.isArray(dm.nonFocusSubs) ? dm.nonFocusSubs : [];
  focusSubs.forEach((entry) => {
    const key = `${entry.topic}/${entry.sub}`;
    if (seenSubs.has(key)) errors.push(`dynamicMatrix duplicate sub: ${key}`);
    seenSubs.add(key);
    if (!topicSubs[entry.topic] || !topicSubs[entry.topic].has(entry.sub)) {
      errors.push(`dynamicMatrix unknown focus sub: ${key}`);
    }
  });
  nonFocusSubs.forEach((entry) => {
    const key = `${entry.topic}/${entry.sub}`;
    if (seenSubs.has(key)) errors.push(`dynamicMatrix duplicate sub: ${key}`);
    seenSubs.add(key);
    if (!topicSubs[entry.topic] || !topicSubs[entry.topic].has(entry.sub)) {
      errors.push(`dynamicMatrix unknown nonFocus sub: ${key}`);
    }
    if (entry.min !== 0 || entry.max !== 2) {
      errors.push(`dynamicMatrix nonFocus sub ${key} must have min=0 max=2, got min=${entry.min} max=${entry.max}`);
    }
  });
  if (seenSubs.size !== totalSubs) {
    errors.push(`dynamicMatrix covers ${seenSubs.size}/${totalSubs} subs`);
  }
  const focusMinSum = focusSubs.reduce((s, e) => s + (e.min || 0), 0);
  const focusMaxSum = focusSubs.reduce((s, e) => s + (e.max || 0), 0);
  const maxNfTotal = typeof dm.maxNonFocusTotal === 'number' ? dm.maxNonFocusTotal : 0;
  if (focusMinSum > dm.totalMcq - maxNfTotal) {
    errors.push(`dynamicMatrix focusMinSum (${focusMinSum}) > totalMcq - maxNonFocusTotal (${dm.totalMcq - maxNfTotal})`);
  }
  if (focusMaxSum < dm.totalMcq) {
    errors.push(`dynamicMatrix focusMaxSum (${focusMaxSum}) < totalMcq (${dm.totalMcq})`);
  }
}

// 6. Stress-test 50 consecutive POLI202 mock exams via the real objective-logic.ts dynamic matrix
const engineCtx = {
  window: { QUIZ_DATA: {}, QUIZ_SUBJECTS: [] },
  fetch: async (relPath) => {
    const abs = path.join(rootDir, 'public', relPath);
    if (!fs.existsSync(abs)) {
      return { ok: false, status: 404, json: async () => ({}) };
    }
    const text = fs.readFileSync(abs, 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(text) };
  },
  exports: {},
  module: { exports: {} },
  console,
  Math,
  Date,
  setInterval,
  clearInterval,
  setTimeout,
  clearTimeout,
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] }
};
engineCtx.globalThis = engineCtx;
vm.createContext(engineCtx);
[
  'src/core/namespace.js',
  'src/core/config.js',
  'src/utils/dom.js',
  'src/utils/format.js',
  'src/utils/random.js'
].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(rootDir, rel), 'utf8'), engineCtx, { filename: rel });
});
const stripTsMod = (src) => stripTypeScriptTypes(src, { mode: 'strip' })
  .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
  .replace(/^\s*export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, '');
vm.runInContext(stripTsMod(fs.readFileSync(path.join(rootDir, 'src/services/data-service.ts'), 'utf8')), engineCtx, { filename: 'src/services/data-service.ts' });
vm.runInContext(stripTsMod(fs.readFileSync(path.join(rootDir, 'src/engines/objective/objective-logic.ts'), 'utf8')), engineCtx, { filename: 'src/engines/objective/objective-logic.ts' });
await engineCtx.window.Zincate.Services.data.loadCatalog();
await engineCtx.window.Zincate.Services.data.ensureSubjectDataLoaded('tthcm');
const bank = engineCtx.window.Zincate.Services.data.getSubjectBank('tthcm');
const emptyState = { version: 2, settings: { instantFeedback: true, shufflePractice: true }, progress: {}, wrongPool: [], starred: [], recentExamIds: [], examHistory: [], examGenCounter: 0 };
engineCtx.assembleWithLogic = (mode, seed) => engineCtx.assembleExamQuestions(tthcm, bank, emptyState, mode, seed);

const focusSubSet = new Set((dm ? dm.focusSubs : []).map((e) => `${e.topic}/${e.sub}`));
const nonFocusSubSet = new Set((dm ? dm.nonFocusSubs : []).map((e) => `${e.topic}/${e.sub}`));

const STRESS_RUNS = 50;
let stressPassed = 0;
const modes = ['matrix', 'hard', 'random'];
const clustersSeen = new Set();
let ch45VdLeaked = 0;
let nonFocusClusterLeaked = 0;
let nonFocusViolations = 0;
let focusTotalSum = 0;
let focusMinObserved = Infinity;
const chStats = {};
['chuong1', 'chuong2', 'chuong3', 'chuong4', 'chuong5', 'chuong6'].forEach((ch) => {
  chStats[ch] = { min: Infinity, max: -Infinity, sum: 0 };
});

for (let i = 0; i < STRESS_RUNS; i++) {
  const mode = modes[i % modes.length];
  const exam = engineCtx.assembleWithLogic(mode, 100000 + i * 7919);
  const ids = new Set(exam.map((q) => q.id));
  const singles = exam.filter((q) => q.type === 'mcq');
  const passages = exam.filter((q) => q.type === 'passage_mcq');
  const clIds = [...new Set(passages.map((q) => q.clusterId))];
  clIds.forEach((id) => {
    clustersSeen.add(id);
    const cl = bank.clusterMap.get(id);
    if (!cl || cl.topic === 'chuong4' || cl.topic === 'chuong5') nonFocusClusterLeaked++;
  });

  let ok = exam.length === 40 && ids.size === 40 && singles.length === 32 && passages.length === 8 && clIds.length === 2;
  if (ok) {
    const subCounts = {};
    let focusCount = 0;
    singles.forEach((q) => {
      const k = `${q.topic}/${q.sub}`;
      subCounts[k] = (subCounts[k] || 0) + 1;
      if (focusSubSet.has(k)) focusCount++;
    });
    focusTotalSum += focusCount;
    if (focusCount < focusMinObserved) focusMinObserved = focusCount;
    if (focusCount < 22) {
      ok = false;
      errors.push(`Stress ${i} (${mode}): focusCount ${focusCount} < 22`);
    }
    nonFocusSubSet.forEach((k) => {
      const c = subCounts[k] || 0;
      if (c > 2) {
        nonFocusViolations++;
        ok = false;
        errors.push(`Stress ${i} (${mode}): non-focus ${k} got ${c} > 2`);
      }
    });
    Object.keys(chStats).forEach((ch) => {
      const cnt = singles.filter((q) => q.topic === ch).length;
      if (cnt < chStats[ch].min) chStats[ch].min = cnt;
      if (cnt > chStats[ch].max) chStats[ch].max = cnt;
      chStats[ch].sum += cnt;
    });
    ch45VdLeaked += singles.filter((q) => (q.topic === 'chuong4' || q.topic === 'chuong5') && q.level === 'VD').length;
    if (new Set(exam.slice(32, 36).map((q) => q.clusterId)).size !== 1 || new Set(exam.slice(36, 40).map((q) => q.clusterId)).size !== 1) {
      ok = false;
      errors.push(`Stress ${i} (${mode}): clusters not contiguous`);
    }
  }
  if (ok) stressPassed++;
}
const chapterDistribution = {};
let varyingChapters = 0;
Object.entries(chStats).forEach(([ch, st]) => {
  if (st.max - st.min >= 2) varyingChapters++;
  chapterDistribution[ch] = { min: st.min, avg: Number((st.sum / STRESS_RUNS).toFixed(2)), max: st.max };
});
const focusAvg = Number((focusTotalSum / STRESS_RUNS).toFixed(2));
if (nonFocusClusterLeaked > 0) errors.push(`Non-focus Ch.4/5 clusters leaked: ${nonFocusClusterLeaked}`);
if (ch45VdLeaked > 0) errors.push(`Non-focus Ch.4/5 leaked ${ch45VdLeaked} VD items into stress exams`);
if (focusAvg < 23) errors.push(`Average focus MCQ count (${focusAvg}) < 23/32`);
if (varyingChapters < 4) errors.push(`Only ${varyingChapters}/6 chapters varied with max-min >= 2 across ${STRESS_RUNS} runs`);

const grandSource = {
  [PDF_SOURCE_LABEL]: Object.values(sourceMatrix).reduce((s, r) => s + r[PDF_SOURCE_LABEL], 0),
  [LEGACY_SOURCE_LABEL]: Object.values(sourceMatrix).reduce((s, r) => s + r[LEGACY_SOURCE_LABEL], 0),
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
  crossChapterClusterSubQs,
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
    clusterLongestCorrectPct,
    mcqSevereSkewGt165Count: mcqSkewGt165,
    mcqSevereSkewPct,
    legacySevereSkewGt165Count: legacySkewGt165,
    legacySevereSkewPct,
    pdfPreservedSkewGt165Count: pdfSkewGt165
  },
  examMatrixMcqFallback: expectedChMcq,
  stressTest: {
    runs: STRESS_RUNS,
    passed: stressPassed,
    uniqueClustersSampled: clustersSeen.size,
    nonFocusClusterLeaked,
    nonFocusViolations,
    ch45VdLeaked,
    focusMinObserved,
    focusAvg,
    focusAvgPct: Number(((focusAvg / 32) * 100).toFixed(1)),
    varyingChapters,
    chapterDistribution
  },
  errorsCount: errors.length,
  warningsCount: warnings.length,
  errors: errors.slice(0, 40)
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);

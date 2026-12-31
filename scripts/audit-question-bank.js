/* Audit question bank structure, matrix quotas, pedagogical quality & text safety. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'public', 'data', 'ptctnt');
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'public', 'data', 'catalog.json'), 'utf8'));
const ptctntMeta = (catalog.subjects || []).find((s) => s.id === 'ptctnt');

const partialMode = process.argv.includes('--partial');
const chapterArg = process.argv.find((a) => a.startsWith('--chapter='));
const targetChapter = chapterArg ? chapterArg.split('=')[1].trim().toUpperCase() : null;

const EXPECTED_FILES = [
  {
    file: 'chuong1_co_ban.json',
    globalVar: 'CHUONG1',
    idPrefix: 'c1-',
    topic: 'chuong1',
    total: 90,
    subs: {
      'khai-niem': { 1: 6, 2: 10, 3: 4 },
      'cap-do': { 1: 5, 2: 7, 3: 3 },
      'ben-lien-quan': { 1: 4, 2: 8, 3: 3 },
      'mo-hinh': { 1: 6, 2: 10, 3: 4 },
      'cach-tiep-can': { 1: 6, 2: 10, 3: 4 }
    }
  },
  {
    file: 'chuong2_quy_trinh.json',
    globalVar: 'CHUONG2',
    idPrefix: 'c2-',
    topic: 'chuong2',
    total: 120,
    subs: {
      'quy-trinh-ptctnt': { 1: 11, 2: 17, 3: 7 },
      'buoc-khgd-mon-hoc': { 1: 10, 2: 18, 3: 7 },
      'buoc-kh-hdtn-hn': { 1: 8, 2: 12, 3: 5 },
      'buoc-kh-gddp': { 1: 7, 2: 13, 3: 5 }
    }
  },
  {
    file: 'chuong3_ke_hoach.json',
    globalVar: 'CHUONG3',
    idPrefix: 'c3-',
    topic: 'chuong3',
    total: 90,
    subs: {
      'yeu-cau-kh': { 1: 6, 2: 10, 3: 4 },
      'yeu-to-anh-huong': { 1: 6, 2: 10, 3: 4 },
      'thanh-phan-khgd-nt-mon': { 1: 8, 2: 14, 3: 6 },
      'thanh-phan-hdtn-gddp': { 1: 7, 2: 11, 3: 4 }
    }
  }
];

const VALID_TAGS = new Set(['ly-thuyet', 'cv-5512', 'tt-32', 'hdtn-hn', 'gddp', 'tinh-huong']);
const VALID_MISCONCEPTIONS = new Set([
  'TỐI_ƯU',
  'SAI_CẤP_ĐỘ',
  'NGƯỢC_QUY_TRÌNH',
  'ĐÚNG_NHƯNG_THIẾU_ĐIỀU_KIỆN',
  'NHẦM_KHÁI_NIỆM',
  'GIẢI_PHÁP_BỀ_MẶT',
  'CẮT_GIẢM_CƠ_HỌC',
  'SAI_THẨM_QUYỀN',
  'NHẦM_CẤP_HỌC',
  'NHẦM_MỐC_QUY_ĐỊNH',
  'NHẦM_CẤP_QUẢN_LÝ',
  'NHẦM_LOẠI_HÌNH_VÀ_NỘI_DUNG',
  'NHẦM_MỤC_TIÊU_HOẠT_ĐỘNG',
  'ĐÚNG_NHƯNG_PHỤ',
  'LÁNG_GIỀNG_KHÁI_NIỆM',
  'HOÁN_ĐỔI_THUỘC_TÍNH',
  'ĐÁNH_ĐỒNG_PHẠM_VI',
  'ĐẢO_NGƯỢC_NHÂN_QUẢ',
  'LỆCH_BẢN_CHẤT_ĐỐI_TƯỢNG',
  'THIẾU_ĐIỀU_KIỆN_CỐT_LÕI'
]);
const GIVEAWAY_ALL_RE = /(tất cả (các )?(phương án|đáp án|ý|câu)( trên| dưới)? đều (đúng|sai)|cả [abc], [abc], [abc]|cả 3 phương án)/i;
const ABS_QUALIFIER_RE = /(hoàn toàn|duy nhất|tuyệt đối|luôn luôn|không bao giờ|100%|mọi\s+(?:trường|giáo viên|học sinh|bài|môn|lớp|quyết định)|tất cả\s+(?:các\s+)?(?:trường|giáo viên|học sinh|bài|môn|lớp)|chỉ\s+(?:dành|áp dụng|dùng|cần|tập trung|giao|lấy|giữ|cho|đánh giá|kiểm tra|dạy|lập|lưu|phụ trách|thực hiện|bắt buộc))/i;
const LONE_LEGAL_RE = /(TT\s*\d+|Thông tư\s*\d+|CV\s*\d+|Công văn\s*\d+|Điều\s*\d+|Phụ lục\s*\d+|PL\d|QĐ\s*\d+)/i;
const JUDGMENTAL_FB_RE = /^(Chưa đúng|Chính xác|Sai|Đúng)\s*:/i;
const DOC_STEM_RE = /(?:(?:^|[\s("“'])(?:tài liệu(?:\s+đọc|\s+chương|\s+môn|\s+mô-đun|\s+tham khảo)|theo\s+tài liệu|trong\s+tài liệu|của\s+tài liệu|mục\s+\d+(?:\.\d+)*|bảng\s+\d+(?:\.\d+)*|(?<!mô\s)hình\s+\d+(?:\.\d+)*|sơ đồ\s+\d+(?:\.\d+)*|trang\s+\d+|mô-đun\s+\d+|module\s+\d+|tuần\s+\d+(?:\s*-\s*\d+)?\s+của|giáo trình\s+(?:trang|chương|mục)|đề cương\s+môn|chú giải thuật ngữ|bài đọc))/i;
const DOC_SOURCE_RE = /(tài liệu đọc|tài liệu mô-đun|tài liệu tham khảo|mục\s+\d+\.\d+|bảng\s+\d+\.\d+|hình\s+\d+\.\d+|sơ đồ\s+\d+\.\d+|trang\s+\d+|tuần\s+\d+)/i;
const WEAK_DISTRACTOR_RE = /(nhân viên bảo vệ|phòng bảo vệ|bảo vệ nhà trường|kế toán|thủ quỹ|lao công|tạp vụ|đi du lịch|vé tham quan du lịch|cấm tuyệt|cấm giáo viên|cấm học sinh|cấm nhà trường|cấm nhắc nhở|cấm sử dụng bảng|tuyệt đối không|không bao giờ|vô nghĩa|vô ích|cho vui|tùy hứng|ngẫu hứng|đối phó|hình thức hóa|tính hình thức|tính bí mật|bỏ hết|xóa bỏ hoàn toàn|chỉ để trang trí|chỉ để cất|đóng khung|không cần\s+(đánh giá|lập|xây dựng|học|dạy|tham khảo|tuân thủ|quan tâm|xác định|soạn)|phạt tiền|đuổi học|thu phí|thu tiền|tự ý bỏ|tự ý cắt|tự ý xóa|chép nguyên|sao chép nguyên|giống hệt nhau|giống nhau hoàn toàn|lớp trưởng|mạng nơ-ron|học thuộc lòng nguyên văn|nguyên xi|tất cả các tối|bất biến hoàn toàn|chỉ dùng sổ báo giảng|không ảnh hưởng gì|không gây ảnh hưởng|hoàn toàn vô can|mặc kệ|bỏ mặc|tùy tiện|bừa bãi|chỉ sai về mặt thẩm mỹ)/i;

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

function jaccard(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const w of setA) {
    if (setB.has(w)) inter++;
  }
  return inter / (setA.size + setB.size - inter);
}

const errors = [];
const warnings = [];
const allQuestions = [];
const globalIdSet = new Set();
const summary = {};
let totalM3Count = 0;
let totalM3PsychometricsReady = 0;
let totalM3TakeawayReady = 0;
let totalAbsCueViolations = 0;
let totalAdversarialCueViolations = 0;

const filesToAudit = targetChapter
  ? EXPECTED_FILES.filter((spec) => spec.globalVar === targetChapter)
  : EXPECTED_FILES;

if (targetChapter && filesToAudit.length === 0) {
  console.error(`Unknown --chapter="${targetChapter}". Expected CHUONG1, CHUONG2, or CHUONG3.`);
  process.exit(1);
}

const VALID_COGNITIVE = new Set(['nhan-biet', 'thong-hieu', 'van-dung']);
if (!ptctntMeta) {
  errors.push('catalog.json missing subject id "ptctnt"');
} else {
  EXPECTED_FILES.forEach((spec) => {
    const rel = `data/ptctnt/${spec.file}`;
    if (!Array.isArray(ptctntMeta.dataFiles) || !ptctntMeta.dataFiles.includes(rel)) {
      errors.push(`catalog.json ptctnt.dataFiles missing ${rel}`);
    }
  });
}

for (const spec of filesToAudit) {
  const fullPath = path.join(dataDir, spec.file);
  if (!fs.existsSync(fullPath)) {
    if (partialMode) {
      summary[spec.globalVar] = 'SKIPPED (missing in --partial mode)';
      continue;
    }
    errors.push(`Missing required data file: public/data/ptctnt/${spec.file}`);
    continue;
  }

  let arr;
  try {
    arr = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (err) {
    errors.push(`JSON parse error in public/data/ptctnt/${spec.file}: ${err.message}`);
    continue;
  }

  if (!Array.isArray(arr)) {
    errors.push(`public/data/ptctnt/${spec.file} must contain a JSON Array`);
    continue;
  }

  if (arr.length !== spec.total) {
    errors.push(`${spec.globalVar}: expected ${spec.total} questions, found ${arr.length}`);
  }

  const subDiffCounts = {};
  for (const s of Object.keys(spec.subs)) {
    subDiffCounts[s] = { 1: 0, 2: 0, 3: 0 };
  }
  const ansCounts = [0, 0, 0, 0];
  const rankCounts = [0, 0, 0, 0];
  let correctLenSum = 0;
  let distractorLenSum = 0;
  let lenSamples = 0;
  let allAboveCount = 0;
  let chapterM3Count = 0;
  let chapterM3Ready = 0;
  let chapterM3TakeawayReady = 0;
  let chapterAbsCue = 0;
  let chapterAdvCue = 0;

  arr.forEach((q, idx) => {
    const label = `${spec.globalVar}[${idx}] (${q && q.id ? q.id : 'no-id'})`;
    if (!q || typeof q !== 'object') {
      errors.push(`${label}: entry is not an object`);
      return;
    }

    const idRegex = new RegExp(`^${spec.idPrefix}\\d{3}$`);
    if (typeof q.id !== 'string' || !idRegex.test(q.id)) {
      errors.push(`${label}: invalid id "${q.id}", expected ${spec.idPrefix}NNN`);
    } else if (globalIdSet.has(q.id)) {
      errors.push(`${label}: duplicate id "${q.id}"`);
    } else {
      globalIdSet.add(q.id);
    }

    if (!spec.subs[q.sub]) {
      errors.push(`${label}: invalid sub "${q.sub}"`);
    }
    if (![1, 2, 3].includes(q.difficulty)) {
      errors.push(`${label}: invalid difficulty "${q.difficulty}"`);
    } else if (spec.subs[q.sub]) {
      subDiffCounts[q.sub][q.difficulty]++;
    }

    if (!VALID_TAGS.has(q.tag)) {
      errors.push(`${label}: invalid tag "${q.tag}"`);
    }
    if (q.type !== 'mcq') {
      errors.push(`${label}: invalid or missing type "${q.type}" (expected "mcq")`);
    }
    if (q.topic !== spec.topic) {
      errors.push(`${label}: invalid topic "${q.topic}" (expected "${spec.topic}")`);
    }
    if (!VALID_COGNITIVE.has(q.cognitiveLevel)) {
      errors.push(`${label}: invalid or missing cognitiveLevel "${q.cognitiveLevel}"`);
    }

    if (q.context !== undefined && typeof q.context !== 'string') {
      errors.push(`${label}: optional context must be a string`);
    } else if (typeof q.context === 'string' && DOC_STEM_RE.test(q.context)) {
      errors.push(`${label}: internal doc reference found in context`);
    }

    if (typeof q.question !== 'string' || q.question.trim().length < 15) {
      errors.push(`${label}: question is missing or too short`);
    } else if (DOC_STEM_RE.test(q.question)) {
      errors.push(`${label}: internal doc reference found in question stem`);
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`${label}: options must be an array of 4 strings`);
    } else {
      const normOpts = new Set();
      const correctOptText = q.options[q.answer];
      const correctHasAbs = ABS_QUALIFIER_RE.test(correctOptText);
      let qAbsViolated = false;
      q.options.forEach((opt, oi) => {
        if (typeof opt !== 'string' || !opt.trim()) {
          errors.push(`${label}: option[${oi}] is empty`);
        } else {
          const nOpt = normalizeText(opt);
          if (normOpts.has(nOpt)) errors.push(`${label}: duplicate option text at index ${oi}`);
          normOpts.add(nOpt);
          if (GIVEAWAY_ALL_RE.test(opt)) allAboveCount++;
          if (oi !== q.answer && WEAK_DISTRACTOR_RE.test(opt)) {
            errors.push(`${label}: weak/implausible distractor at option[${oi}] ("${opt.slice(0, 60)}")`);
          }
          if (oi !== q.answer && !correctHasAbs && ABS_QUALIFIER_RE.test(opt)) {
            qAbsViolated = true;
            errors.push(`${label}: asymmetric absolute qualifier "${opt.match(ABS_QUALIFIER_RE)[0]}" in distractor[${oi}]`);
          }
        }
      });
      if (qAbsViolated) {
        chapterAbsCue++;
        totalAbsCueViolations++;
      }

      // 3-Persona Adversarial Anti-Cueing checks across all items
      let qAdvViolated = false;
      const legalFlags = q.options.map((o) => LONE_LEGAL_RE.test(o));
      if (legalFlags[q.answer] && legalFlags.filter(Boolean).length === 1) {
        qAdvViolated = true;
        errors.push(`${label}: lone legal citation cue in correct option only ("${correctOptText.match(LONE_LEGAL_RE)[0]}")`);
      }
      const parenFlags = q.options.map((o) => /\([^)]+\)/.test(o));
      if (parenFlags[q.answer] && parenFlags.filter(Boolean).length === 1) {
        qAdvViolated = true;
        errors.push(`${label}: lone parenthetical cue in correct option only`);
      }
      const colonFlags = q.options.map((o) => o.includes(':'));
      if (colonFlags[q.answer] && colonFlags.filter(Boolean).length === 1) {
        qAdvViolated = true;
        errors.push(`${label}: lone colon cue in correct option only`);
      }
      const semiFlags = q.options.map((o) => o.includes(';'));
      if (semiFlags[q.answer] && semiFlags.filter(Boolean).length === 1) {
        qAdvViolated = true;
        errors.push(`${label}: lone semicolon cue in correct option only`);
      }
      if (qAdvViolated) {
        chapterAdvCue++;
        totalAdversarialCueViolations++;
      }

      // Clang association check: >= 3 content tokens (>= 5 chars) shared exclusively between stem & correct option
      const stemTokens = new Set(normalizeText(q.question).split(' ').filter((w) => w.length >= 5));
      const ansTokens = new Set(normalizeText(correctOptText).split(' '));
      const distTokenSets = q.options
        .filter((_, oi) => oi !== q.answer)
        .map((o) => new Set(normalizeText(o).split(' ')));
      let clangCount = 0;
      for (const tok of stemTokens) {
        if (ansTokens.has(tok) && distTokenSets.every((s) => !s.has(tok))) clangCount++;
      }
      if (clangCount >= 3) {
        errors.push(`${label}: clang association (${clangCount} exclusive stem tokens in correct option only)`);
      }
    }

    if (q.difficulty === 3) {
      chapterM3Count++;
      totalM3Count++;
      let m3Ok = true;
      if (typeof q.context !== 'string' || q.context.trim().length < 80) {
        errors.push(`${label}: M3 vignette context missing or < 80 chars`);
        m3Ok = false;
      }
      if (!Array.isArray(q.misconceptions) || q.misconceptions.length !== 4) {
        errors.push(`${label}: M3 requires misconceptions[4] array`);
        m3Ok = false;
      } else {
        q.misconceptions.forEach((m, mi) => {
          if (!VALID_MISCONCEPTIONS.has(m)) {
            errors.push(`${label}: invalid misconception tag "${m}" at index ${mi}`);
            m3Ok = false;
          }
          if (mi === q.answer && m !== 'TỐI_ƯU') {
            errors.push(`${label}: misconceptions[${mi}] (correct answer) must be "TỐI_ƯU", got "${m}"`);
            m3Ok = false;
          }
          if (mi !== q.answer && m === 'TỐI_ƯU') {
            errors.push(`${label}: distractor misconception[${mi}] cannot be "TỐI_ƯU"`);
            m3Ok = false;
          }
        });
      }
      if (!Array.isArray(q.optionFeedback) || q.optionFeedback.length !== 4) {
        errors.push(`${label}: M3 requires optionFeedback[4] array`);
        m3Ok = false;
      } else {
        q.optionFeedback.forEach((fb, fi) => {
          if (typeof fb !== 'string' || fb.trim().length < 35) {
            errors.push(`${label}: optionFeedback[${fi}] missing or < 35 chars`);
            m3Ok = false;
          } else if (JUDGMENTAL_FB_RE.test(fb.trim())) {
            errors.push(`${label}: optionFeedback[${fi}] uses judgmental prefix ("${fb.trim().slice(0, 18)}")`);
            m3Ok = false;
          }
        });
      }
      if (typeof q.takeaway !== 'string' || q.takeaway.trim().length < 30) {
        errors.push(`${label}: M3 requires takeaway >= 30 chars`);
        m3Ok = false;
      } else {
        chapterM3TakeawayReady++;
        totalM3TakeawayReady++;
      }
      if (m3Ok) {
        chapterM3Ready++;
        totalM3PsychometricsReady++;
      }
    }

    if (![0, 1, 2, 3].includes(q.answer)) {
      errors.push(`${label}: invalid answer index "${q.answer}"`);
    } else {
      ansCounts[q.answer]++;
      if (Array.isArray(q.options) && q.options.length === 4) {
        const lens = q.options.map((o, oi) => ({ len: o.trim().length, oi }));
        const sortedLens = [...lens].sort((a, b) => a.len - b.len || a.oi - b.oi);
        const rank = sortedLens.findIndex((x) => x.oi === q.answer);
        if (rank >= 0 && rank < 4) rankCounts[rank]++;

        const cLen = q.options[q.answer].trim().length;
        const dAvg = q.options
          .filter((_, oi) => oi !== q.answer)
          .reduce((s, o) => s + o.trim().length, 0) / 3;
        if (dAvg > 25) {
          correctLenSum += cLen;
          distractorLenSum += dAvg;
          lenSamples++;
          const ratio = cLen / dAvg;
          if (ratio > 1.32 || ratio < 0.72) {
            errors.push(`${label}: correct option length (${cLen}) vs distractor avg (${dAvg.toFixed(1)}) ratio ${ratio.toFixed(2)}x outside [0.72, 1.32]`);
          } else if (ratio > 1.25 || ratio < 0.80) {
            warnings.push(`${label}: correct option length (${cLen}) vs distractor avg (${dAvg.toFixed(1)}) ratio ${ratio.toFixed(2)}x outside [0.80, 1.25]`);
          }
        }
      }
    }

    if (typeof q.explanation !== 'string' || q.explanation.trim().length < 60) {
      errors.push(`${label}: explanation missing or < 60 chars`);
    }
    if (typeof q.source !== 'string' || q.source.trim().length < 8) {
      errors.push(`${label}: source missing or < 8 chars`);
    } else if (DOC_SOURCE_RE.test(q.source)) {
      errors.push(`${label}: internal doc reference found in source ("${q.source}")`);
    }

    // Inline safety checks (no raw HTML, balanced ** and `)
    const textFields = [
      q.context || '',
      q.question || '',
      q.explanation || '',
      q.takeaway || '',
      ...(q.options || []),
      ...(Array.isArray(q.optionFeedback) ? q.optionFeedback : [])
    ];
    for (const tf of textFields) {
      if (/<\/?[A-Za-z][^>]*>/.test(tf)) {
        errors.push(`${label}: raw HTML-like tag found in "${tf.slice(0, 60)}"`);
      }
      if ((tf.match(/`/g) || []).length % 2 !== 0) {
        errors.push(`${label}: unbalanced backtick in "${tf.slice(0, 60)}"`);
      }
      if ((tf.match(/\*\*/g) || []).length % 2 !== 0) {
        errors.push(`${label}: unbalanced **bold** marker in "${tf.slice(0, 60)}"`);
      }
    }

    allQuestions.push({ chapter: spec.globalVar, q, words: wordSet(q.question) });
  });

  // Verify exact sub x difficulty counts
  for (const [sKey, expectedDiffs] of Object.entries(spec.subs)) {
    for (const d of [1, 2, 3]) {
      const actual = subDiffCounts[sKey][d];
      if (actual !== expectedDiffs[d]) {
        errors.push(`${spec.globalVar} sub "${sKey}" diff ${d}: expected ${expectedDiffs[d]}, got ${actual}`);
      }
    }
  }

  // Answer distribution balance (20% - 30% per index)
  if (arr.length > 0) {
    ansCounts.forEach((cnt, idx) => {
      const pct = (cnt / arr.length) * 100;
      if (pct < 20 || pct > 30) {
        errors.push(`${spec.globalVar}: answer index ${idx} ratio ${pct.toFixed(1)}% (${cnt}/${arr.length}) outside 20%–30%`);
      }
    });
  }

  const avgLenRatio = lenSamples > 0 ? (correctLenSum / distractorLenSum) : 1;
  if (avgLenRatio < 0.95 || avgLenRatio > 1.07) {
    errors.push(`${spec.globalVar}: chapter-wide correct/distractor length ratio ${avgLenRatio.toFixed(2)}x outside [0.95, 1.07]`);
  }
  if (arr.length > 0) {
    const minRankPct = (rankCounts[0] / arr.length) * 100;
    const maxRankPct = (rankCounts[3] / arr.length) * 100;
    if (minRankPct > 38) {
      errors.push(`${spec.globalVar}: correct answer is shortest too often (${minRankPct.toFixed(1)}% > 38%)`);
    }
    if (maxRankPct > 38) {
      errors.push(`${spec.globalVar}: correct answer is longest too often (${maxRankPct.toFixed(1)}% > 38%)`);
    }
  }
  if (arr.length > 0 && (allAboveCount / arr.length) > 0.02) {
    errors.push(`${spec.globalVar}: too many "tất cả đều đúng/sai" options (${allAboveCount}/${arr.length})`);
  }

  summary[spec.globalVar] = {
    count: arr.length,
    answerDist: ansCounts,
    correctLenRank: rankCounts,
    avgLengthRatio: Number(avgLenRatio.toFixed(3)),
    allAboveOptions: allAboveCount,
    absCueViolations: chapterAbsCue,
    adversarialCueViolations: chapterAdvCue,
    m3PsychometricsReady: `${chapterM3Ready}/${chapterM3Count}`,
    m3TakeawayReady: `${chapterM3TakeawayReady}/${chapterM3Count}`,
    subDiffCounts
  };
}

// Duplicate / near-duplicate question detection across loaded bank
let nearDupCount = 0;
for (let i = 0; i < allQuestions.length; i++) {
  for (let j = i + 1; j < allQuestions.length; j++) {
    const a = allQuestions[i];
    const b = allQuestions[j];
    const na = normalizeText(a.q.question);
    const nb = normalizeText(b.q.question);
    if (na === nb) {
      errors.push(`Exact duplicate question: ${a.q.id} and ${b.q.id}`);
      continue;
    }
    if (a.q.context && b.q.context && normalizeText(a.q.context) !== normalizeText(b.q.context)) {
      continue; // Different context scenarios can legitimately share a question stem
    }
    const sim = jaccard(a.words, b.words);
    if (sim >= 0.78) {
      nearDupCount++;
      warnings.push(`Near-duplicate question (${(sim * 100).toFixed(0)}%): ${a.q.id} vs ${b.q.id}`);
    }
  }
}

const report = {
  totalLoaded: allQuestions.length,
  partialMode,
  errorsCount: errors.length,
  warningsCount: warnings.length,
  nearDuplicates: nearDupCount,
  absCueViolations: totalAbsCueViolations,
  adversarialCueViolations: totalAdversarialCueViolations,
  m3PsychometricsReady: `${totalM3PsychometricsReady}/${totalM3Count}`,
  m3TakeawayReady: `${totalM3TakeawayReady}/${totalM3Count}`,
  summary,
  errors,
  warnings: warnings.slice(0, 25)
};

console.log(JSON.stringify(report, null, 2));
if (errors.length > 0) process.exit(1);

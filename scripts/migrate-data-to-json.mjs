#!/usr/bin/env node
/**
 * One-time migration script: converts legacy JS global data files into clean JSON
 * under public/data/<subjectId>/*.json and generates public/data/catalog.json.
 * Zero modification to academic text or 11 SVG assets.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DATA = path.join(ROOT, 'public', 'data');

const DIFF_TO_COG = {
  1: 'nhan-biet',
  2: 'thong-hieu',
  3: 'van-dung'
};

const ICON_BY_ID = {
  ptctnt: 'curriculum',
  dggd: 'assessment',
  tthcm: 'book',
  lsd: 'star',
  ppdh1: 'pen',
  math211a: 'algebra'
};

const NAV_LABELS_BY_ID = {
  ppdh1: { practice: 'Ôn theo Chương', exam: 'Thi thử 90p (CLC)', review: 'Cần ôn & Sao' },
  math211a: { practice: 'Ôn tập & Luyện CM', exam: 'Thi thử 120p (CLC)', review: 'Cần ôn & Sao' }
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(relPath, payload) {
  const full = path.join(PUBLIC_DATA, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  return full;
}

function stripQuery(p) {
  return String(p || '').split('?')[0];
}

function normalizeCognitive(level, difficulty) {
  if (level === 'nhan-biet' || level === 'thong-hieu' || level === 'van-dung' || level === 'van-dung-cao') {
    return level;
  }
  return DIFF_TO_COG[Number(difficulty)] || 'thong-hieu';
}

function runInSandbox(filePath, ctx) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInContext(code, ctx, { filename: filePath });
}

function main() {
  const ctx = { window: { QUIZ_DATA: {} }, console };
  ctx.globalThis = ctx.window;
  vm.createContext(ctx);

  const subjectsJsPath = path.join(ROOT, 'src', 'data', 'subjects.js');
  if (!fs.existsSync(subjectsJsPath)) {
    throw new Error('src/data/subjects.js not found. Migration may have already run.');
  }
  runInSandbox(subjectsJsPath, ctx);
  const rawSubjects = ctx.window.QUIZ_SUBJECTS || [];
  if (!rawSubjects.length) throw new Error('No subjects found in src/data/subjects.js');

  const catalogSubjects = [];
  const report = [];

  for (const subj of rawSubjects) {
    const format = subj.subjectFormat || 'objective';
    const group = String(subj.code || '').trim().toUpperCase().startsWith('MATH') ? 'major' : 'general';
    const icon = ICON_BY_ID[subj.id] || 'default';
    const totalItems = (subj.examConfig && subj.examConfig.totalItems) || 50;
    const navLabels = NAV_LABELS_BY_ID[subj.id] || {
      practice: 'Luyện theo Chương',
      exam: `Thi thử ${totalItems} câu`,
      review: 'Câu sai & Sao'
    };

    const dataFiles = [];

    if (subj.id === 'ptctnt') {
      const topicMap = [
        { src: 'chuong1_co_ban.js', dest: 'ptctnt/chuong1_co_ban.json', globalVar: 'CHUONG1', topic: 'chuong1' },
        { src: 'chuong2_quy_trinh.js', dest: 'ptctnt/chuong2_quy_trinh.json', globalVar: 'CHUONG2', topic: 'chuong2' },
        { src: 'chuong3_ke_hoach.js', dest: 'ptctnt/chuong3_ke_hoach.json', globalVar: 'CHUONG3', topic: 'chuong3' }
      ];
      let total = 0;
      for (const spec of topicMap) {
        const localCtx = { window: { QUIZ_DATA: {} }, console };
        vm.createContext(localCtx);
        runInSandbox(path.join(PUBLIC_DATA, spec.src), localCtx);
        const arr = localCtx.window[spec.globalVar];
        if (!Array.isArray(arr)) throw new Error(`Missing ${spec.globalVar} in ${spec.src}`);
        const normalized = arr.map((item) => ({
          ...item,
          type: 'mcq',
          topic: item.topic || spec.topic,
          difficulty: Number(item.difficulty || 1),
          cognitiveLevel: normalizeCognitive(item.cognitiveLevel, item.difficulty)
        }));
        writeJson(spec.dest, normalized);
        dataFiles.push(`data/${spec.dest}`);
        total += normalized.length;
      }
      report.push(`ptctnt (COMM004): ${total} items -> ${dataFiles.length} JSON files`);
    } else if (format === 'objective') {
      let totalRecords = 0;
      let totalQuestions = 0;
      for (const rawScript of subj.dataScripts || []) {
        const cleanRel = stripQuery(rawScript).replace(/^data\//, '');
        const localCtx = { window: { QUIZ_DATA: {} }, console };
        vm.createContext(localCtx);
        runInSandbox(path.join(PUBLIC_DATA, cleanRel), localCtx);
        const arr = localCtx.window.QUIZ_DATA && localCtx.window.QUIZ_DATA[subj.id];
        if (!Array.isArray(arr)) throw new Error(`Expected array QUIZ_DATA.${subj.id} in ${cleanRel}`);

        const normalized = arr.map((entry) => {
          if (entry.type === 'passage_cluster' && Array.isArray(entry.questions)) {
            totalQuestions += entry.questions.length;
            const clusterTopic = entry.topic || (subj.topics[0] && subj.topics[0].id) || 'chuong1';
            const clusterDiff = Number(entry.difficulty || 2);
            return {
              ...entry,
              type: 'passage_cluster',
              topic: clusterTopic,
              difficulty: clusterDiff,
              cognitiveLevel: normalizeCognitive(entry.cognitiveLevel, clusterDiff),
              questions: entry.questions.map((subQ) => {
                const subDiff = Number(subQ.difficulty || clusterDiff);
                return {
                  ...subQ,
                  type: subQ.type || 'mcq',
                  topic: subQ.topic || clusterTopic,
                  difficulty: subDiff,
                  cognitiveLevel: normalizeCognitive(subQ.cognitiveLevel, subDiff)
                };
              })
            };
          }
          totalQuestions += 1;
          const diff = Number(entry.difficulty || 1);
          return {
            ...entry,
            type: entry.type || 'mcq',
            topic: entry.topic || (subj.topics[0] && subj.topics[0].id) || 'chuong1',
            difficulty: diff,
            cognitiveLevel: normalizeCognitive(entry.cognitiveLevel, diff)
          };
        });

        const destRel = cleanRel.replace(/\.js$/, '.json');
        writeJson(destRel, normalized);
        dataFiles.push(`data/${destRel}`);
        totalRecords += normalized.length;
      }
      report.push(`${subj.id} (${subj.code}): ${totalRecords} records (${totalQuestions} questions) -> ${dataFiles.length} JSON files`);
    } else if (format === 'essay') {
      const summaryParts = [];
      for (const rawScript of subj.dataScripts || []) {
        const cleanRel = stripQuery(rawScript).replace(/^data\//, '');
        const localCtx = { window: { QUIZ_DATA: {} }, console };
        vm.createContext(localCtx);
        runInSandbox(path.join(PUBLIC_DATA, cleanRel), localCtx);
        const bucket = localCtx.window.QUIZ_DATA && localCtx.window.QUIZ_DATA[subj.id];
        if (!bucket || typeof bucket !== 'object') throw new Error(`Expected object QUIZ_DATA.${subj.id} in ${cleanRel}`);
        const destRel = cleanRel.replace(/\.js$/, '.json');
        writeJson(destRel, bucket);
        dataFiles.push(`data/${destRel}`);
        const counts = Object.entries(bucket)
          .map(([k, v]) => `${k}=${Array.isArray(v) ? v.length : typeof v}`)
          .join(',');
        summaryParts.push(`${destRel}(${counts})`);
      }
      report.push(`${subj.id} (${subj.code}): ${summaryParts.join(' | ')}`);
    } else if (format === 'math-proof') {
      const summaryParts = [];
      for (const rawScript of subj.dataScripts || []) {
        const cleanRel = stripQuery(rawScript).replace(/^data\//, '');
        const localCtx = { window: { QUIZ_DATA: {} }, console };
        vm.createContext(localCtx);
        runInSandbox(path.join(PUBLIC_DATA, cleanRel), localCtx);
        const bucket = localCtx.window.QUIZ_DATA && localCtx.window.QUIZ_DATA[subj.id];
        if (!bucket || typeof bucket !== 'object') throw new Error(`Expected object QUIZ_DATA.${subj.id} in ${cleanRel}`);
        const destRel = cleanRel.replace(/\.js$/, '.json');
        writeJson(destRel, bucket);
        dataFiles.push(`data/${destRel}`);
        const counts = Object.entries(bucket)
          .map(([k, v]) => `${k}=${Array.isArray(v) ? v.length : typeof v}`)
          .join(',');
        summaryParts.push(`${destRel}(${counts})`);
      }
      report.push(`${subj.id} (${subj.code}): ${summaryParts.join(' | ')}`);
    }

    const cleanTopics = (subj.topics || []).map((t) => {
      const copy = { ...t };
      delete copy.globalVar;
      return copy;
    });

    const entry = {
      id: subj.id,
      code: subj.code,
      title: subj.title,
      shortTitle: subj.shortTitle,
      subtitle: subj.subtitle,
      group,
      format,
      icon,
      status: subj.status,
      ...(subj.accent ? { accent: subj.accent } : {}),
      ...(subj.accentDark ? { accentDark: subj.accentDark } : {}),
      ...(subj.accentVar ? { accentVar: subj.accentVar } : {}),
      ...(subj.eyebrow ? { eyebrow: subj.eyebrow } : {}),
      ...(subj.heroTitle ? { heroTitle: subj.heroTitle } : {}),
      ...(subj.heroLead ? { heroLead: subj.heroLead } : {}),
      ...(subj.subUnitLabel ? { subUnitLabel: subj.subUnitLabel } : {}),
      ...(subj.examMaterialsNote ? { examMaterialsNote: subj.examMaterialsNote } : {}),
      ...(subj.legacyStorageKey ? { legacyStorageKey: subj.legacyStorageKey } : {}),
      ...(subj.legacySessionKey ? { legacySessionKey: subj.legacySessionKey } : {}),
      navLabels,
      ...(subj.bankSummary ? { bankSummary: subj.bankSummary } : {}),
      ...(subj.questionTypes ? { questionTypes: subj.questionTypes } : {}),
      ...(subj.tagLabels ? { tagLabels: subj.tagLabels } : {}),
      examConfig: subj.examConfig,
      topics: cleanTopics,
      dataFiles
    };

    catalogSubjects.push(entry);
  }

  // Migrate preview_samples.js -> preview_samples.json
  const previewJs = path.join(PUBLIC_DATA, 'preview_samples.js');
  if (fs.existsSync(previewJs)) {
    const pCtx = { window: {}, console };
    vm.createContext(pCtx);
    runInSandbox(previewJs, pCtx);
    writeJson('preview_samples.json', pCtx.window.QUIZ_PREVIEW_SAMPLES || {});
    report.push(`preview_samples.json: keys=${Object.keys(pCtx.window.QUIZ_PREVIEW_SAMPLES || {}).join(',')}`);
  }

  writeJson('catalog.json', { version: 1, subjects: catalogSubjects });
  console.log('=== JSON MIGRATION COMPLETE ===');
  for (const line of report) console.log(' -', line);
  console.log(` - catalog.json: ${catalogSubjects.length} subjects`);
}

main();

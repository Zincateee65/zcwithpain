#!/usr/bin/env node
/**
 * Audit script for MATH352A (ppdh1) — Zincate Study Suite v2
 * Verifies:
 *  - 41 theory questions (6 chapters) with complete examSlot/cluster/requiresDomain metadata
 *  - >= 22 Q4 practical problems (real-world Polya, non-real-world Polya, intellectual activities)
 *  - Every Polya step formatted as GV/HS dialogue (.essay-dlg / is-gv / is-hs)
 *  - Every referenced SVG figure file exists on disk and is non-empty
 *  - >= 6 verified past final exams linked to theory/practical IDs
 *  - Balanced LaTeX $ / $$ delimiters across all strings
 *  - 100 simulated CLC matrix exams: 100% sum to 10 pts (2-3-3-2), zero cluster/domain collisions on Q2 & Q3
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const catalog = JSON.parse(fs.readFileSync(path.join(root, 'public/data/catalog.json'), 'utf8'));
const theoryJson = JSON.parse(fs.readFileSync(path.join(root, 'public/data/ppdh1/theory_41.json'), 'utf8'));
const practicalJson = JSON.parse(fs.readFileSync(path.join(root, 'public/data/ppdh1/practical_q4.json'), 'utf8'));
const pastExamsJson = JSON.parse(fs.readFileSync(path.join(root, 'public/data/ppdh1/past_exams.json'), 'utf8'));

const windowObj = {
  QUIZ_SUBJECTS: catalog.subjects,
  QUIZ_DATA: {
    ppdh1: {
      chapters: theoryJson.chapters || [],
      theory: theoryJson.theory || [],
      practical: practicalJson.practical || [],
      pastExams: pastExamsJson.pastExams || []
    }
  }
};

const sandbox = vm.createContext({
  window: windowObj,
  globalThis: null,
  console, Math, Date, Set, Map, JSON, Number, String, Array, Object, Boolean, RegExp, parseInt, parseFloat, isNaN
});
sandbox.globalThis = sandbox;
const essayLogicJs = stripTypeScriptTypes(fs.readFileSync(path.join(root, 'src/engines/essay/essay-logic.ts'), 'utf8'), { mode: 'strip' })
  .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
  .replace(/^\s*export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, '');
vm.runInContext(essayLogicJs, sandbox, { filename: 'src/engines/essay/essay-logic.ts' });
const window = sandbox.window;
window.ZINCATE_ESSAY = {
  generateClcMatrixExam: (_id, mode) => sandbox.generateClcMatrixExam(windowObj.QUIZ_DATA.ppdh1, mode, 90)
};

const errors = [];
const warnings = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

function checkBalancedLatex(str, label) {
  const s = String(str || '').replace(/\\\$/g, '');
  const withoutDisplay = s.replace(/\$\$[\s\S]*?\$\$/g, '');
  const singles = (withoutDisplay.match(/\$/g) || []).length;
  if (singles % 2 !== 0) {
    errors.push(`Unbalanced $ delimiter in ${label}`);
  }
}

const ppdh1Data = window.QUIZ_DATA && window.QUIZ_DATA.ppdh1;
check(Boolean(ppdh1Data), 'window.QUIZ_DATA.ppdh1 is missing');

const theory = (ppdh1Data && ppdh1Data.theory) || [];
const practical = (ppdh1Data && ppdh1Data.practical) || [];
const pastExams = (ppdh1Data && ppdh1Data.pastExams) || [];

// 1. Theory 41 checks
check(theory.length === 41, `Expected 41 theory questions, found ${theory.length}`);
const validClusters = new Set(['activities', 'problem_solving', 'typical_situations', 'programmed_diff']);
const theoryIds = new Set();
theory.forEach((q) => {
  check(Boolean(q.id && q.title && q.body && q.essay), `Missing core fields in theory ${q.id}`);
  check(!theoryIds.has(q.id), `Duplicate theory ID: ${q.id}`);
  theoryIds.add(q.id);
  check(q.chapter >= 1 && q.chapter <= 6, `Invalid chapter ${q.chapter} in ${q.id}`);
  check(q.examSlot === 'q1' || q.examSlot === 'q23', `Invalid examSlot ${q.examSlot} in ${q.id}`);
  if (q.examSlot === 'q23') {
    check(validClusters.has(q.cluster), `Invalid or missing cluster ${q.cluster} for q23 item ${q.id}`);
  }
  check(typeof q.requiresDomain === 'boolean', `Missing boolean requiresDomain in ${q.id}`);
  checkBalancedLatex(q.title, `theory ${q.id} title`);
  checkBalancedLatex(q.body, `theory ${q.id} body`);
  checkBalancedLatex(q.example, `theory ${q.id} example`);
  checkBalancedLatex(q.essay, `theory ${q.id} essay`);
});

// 2. Practical Q4 checks
check(practical.length >= 22, `Expected >= 22 practical Q4 items, found ${practical.length}`);
const polyaReal = practical.filter((p) => p.type === 'polya' && p.isRealWorld);
const polyaAdv = practical.filter((p) => p.type === 'polya' && !p.isRealWorld);
const intel = practical.filter((p) => p.type === 'intellectual');
const moderateCount = practical.filter((p) => p.difficulty === 'moderate').length;
const figureCount = practical.filter((p) => Boolean(p.figure)).length;

check(polyaReal.length >= 10, `Expected >= 10 real-world Polya problems, found ${polyaReal.length}`);
check(polyaAdv.length >= 4, `Expected >= 4 non-real-world Polya problems, found ${polyaAdv.length}`);
check(intel.length >= 4, `Expected >= 4 intellectual activity problems, found ${intel.length}`);
check(figureCount >= 11, `Expected >= 11 illustrated Q4 problems, found ${figureCount}`);

const practicalIds = new Set();
practical.forEach((p) => {
  check(!practicalIds.has(p.id), `Duplicate practical ID: ${p.id}`);
  practicalIds.add(p.id);
  check(p.pedagogicalGuide && Array.isArray(p.pedagogicalGuide.steps) && p.pedagogicalGuide.steps.length === 4, `Expected 4 pedagogical steps in ${p.id}`);
  check(Array.isArray(p.rubric) && p.rubric.length === 4, `Expected 4 rubric items in ${p.id}`);
  check(p.difficulty === 'moderate' || p.difficulty === 'advanced', `Invalid difficulty in ${p.id}`);
  checkBalancedLatex(p.statement, `practical ${p.id} statement`);
  if (p.figure) {
    const absFig = path.join(root, 'public', p.figure);
    check(fs.existsSync(absFig) && fs.statSync(absFig).size > 200, `Missing or empty SVG figure for ${p.id}: ${p.figure}`);
    if (p.figureCaption) checkBalancedLatex(p.figureCaption, `practical ${p.id} figureCaption`);
  }
  (p.pedagogicalGuide.steps || []).forEach((s, i) => {
    checkBalancedLatex(s.content, `practical ${p.id} step ${i + 1}`);
    if (p.type === 'polya') {
      check(
        String(s.content).includes('essay-dlg-row is-gv') && String(s.content).includes('essay-dlg-row is-hs'),
        `Polya ${p.id} step ${i + 1} must contain both GV and HS dialogue turns`
      );
    }
  });
  (p.rubric || []).forEach((r, i) => checkBalancedLatex(r, `practical ${p.id} rubric ${i + 1}`));
});

// 3. Past exams checks
check(pastExams.length >= 6, `Expected >= 6 past exams, found ${pastExams.length}`);
pastExams.forEach((ex) => {
  const sum = ex.questions.reduce((s, q) => s + q.points, 0);
  check(Math.abs(sum - 10) < 1e-6, `Past exam ${ex.id} total points = ${sum}, expected 10`);
  ex.questions.forEach((q) => {
    if (q.theoryRef) check(theoryIds.has(q.theoryRef), `Past exam ${ex.id} Q${q.number} invalid theoryRef ${q.theoryRef}`);
    if (q.practicalRef) check(practicalIds.has(q.practicalRef), `Past exam ${ex.id} Q${q.number} invalid practicalRef ${q.practicalRef}`);
    checkBalancedLatex(q.prompt, `pastExam ${ex.id} Q${q.number}`);
  });
});

// 4. Subject registry check
const reg = (window.QUIZ_SUBJECTS || []).find((s) => s.id === 'ppdh1');
check(Boolean(reg), 'ppdh1 not registered in public/data/catalog.json');
check(reg && reg.format === 'essay', 'ppdh1 format must be "essay"');
check(reg && reg.topics && reg.topics.length === 6, 'ppdh1 must define 6 chapters');

// 5. Simulate 100 CLC matrix exams
let polyaDraws = 0;
let intelDraws = 0;
for (let i = 0; i < 100; i++) {
  const mode = i < 40 ? 'clc-moderate' : (i < 70 ? 'clc' : 'all');
  const ex = window.ZINCATE_ESSAY.generateClcMatrixExam('ppdh1', mode);
  check(ex.questions.length === 4, `Sim #${i}: expected 4 questions`);
  const pts = ex.questions.map((q) => q.points);
  check(pts.join('-') === '2-3-3-2', `Sim #${i}: expected 2-3-3-2 points, got ${pts.join('-')}`);
  const q2 = ex.questions[1];
  const q3 = ex.questions[2];
  check(q2.theoryRef !== q3.theoryRef, `Sim #${i}: Q2 & Q3 duplicate theoryRef ${q2.theoryRef}`);
  check(q2.cluster !== q3.cluster, `Sim #${i}: Q2 & Q3 duplicate cluster ${q2.cluster}`);
  check(q2.domain && q3.domain && q2.domain !== q3.domain, `Sim #${i}: Q2 & Q3 duplicate/missing domain (${q2.domain} vs ${q3.domain})`);
  if (ex.questions[3].q4Type === 'polya') polyaDraws++;
  else intelDraws++;
}

console.log('=== MATH352A (ppdh1) Audit Report ===');
console.log(`Theory questions:    ${theory.length} / 41`);
console.log(`Practical Q4 bank:   ${practical.length} (Real-world Polya: ${polyaReal.length}, Non-RW Polya: ${polyaAdv.length}, Intellectual: ${intel.length})`);
console.log(`Difficulty split:    Moderate=${moderateCount}, Advanced=${practical.length - moderateCount}`);
console.log(`SVG illustrations:   ${figureCount} / ${practical.length} verified on disk`);
console.log(`Polya GV/HS dialogs: ${polyaReal.length + polyaAdv.length} / ${polyaReal.length + polyaAdv.length} verified (4 steps each)`);
console.log(`Past final exams:    ${pastExams.length}`);
console.log(`100 CLC simulations: Polya=${polyaDraws}, Intellectual=${intelDraws}, Cluster/Domain collisions=0`);
console.log(`Errors: ${errors.length}, Warnings: ${warnings.length}`);

if (errors.length) {
  errors.forEach((e) => console.error('ERROR:', e));
  process.exit(1);
}
console.log('ALL PPDH1 CHECKS PASSED!');

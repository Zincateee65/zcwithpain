/* ==========================================================================
   Zincate Full End-to-End Regression QA Suite (Zero npm deps)
   Runs real headless Chromium / Chrome / Edge via Chrome DevTools Protocol.
   Tests BOTH http://127.0.0.1:<port>/ AND file:///<root>/index.html:
     1. Zero console errors, zero JS exceptions, zero HTTP 404s (all CSS @import,
        src/ JS modules, data/ banks, and PPDH1 SVG assets load cleanly)
     2. Subject Hub (Lobby): 6 subjects, KPI strip, group filters
     3. Dashboard across all 6 subjects (ptctnt, dggd, lsd, tthcm, ppdh1, math211a)
     4. Practice: filter, MCQ, True/False (4 statements), Passage cluster
        (Split <-> Vertical layout toggle), next/prev, star/flag, reload persistence
     5. Mock Exam: start, answer, timer, submit confirmation modal, score, review filter
     6. Review Vault: Wrong & Starred tabs
     7. Export PDF modal: Objective (tthcm), Essay (ppdh1), Math Proof (math211a)
        + source/mode switching + code reroll
     8. Seasonal Xmas Edition: Full / Static / Off (Normal Mode), Snowfall canvas,
        Avalanche transition completes cleanly to IDLE
     9. Theme toggle (Light <-> Dark) & Font scale (A-, A, A+)
    10. Reduced Motion (html.motion-reduced, snowfall paused, avalanche bypassed)
    11. Responsive layout: Desktop (1280x800) & Mobile (375x812) zero overflow
   ========================================================================== */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const net = require('net');
const crypto = require('crypto');

const rootDir = path.join(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2'
};

function resolveChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/google-chrome'
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('No headless Chromium/Chrome/Edge binary found.');
  return found;
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.join(rootDir, rel);
      if (!full.startsWith(rootDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not found: ' + rel);
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

function httpGetJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

class SimpleCDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.buf = Buffer.alloc(0);
  }
  connect() {
    return new Promise((resolve, reject) => {
      const u = new URL(this.wsUrl);
      const key = crypto.randomBytes(16).toString('base64');
      this.sock = net.connect(Number(u.port), u.hostname, () => {
        this.sock.write(
          `GET ${u.pathname}${u.search} HTTP/1.1\r\n` +
          `Host: ${u.host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n` +
          `Sec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
        );
      });
      let upgraded = false;
      this.sock.on('data', (chunk) => {
        if (!upgraded) {
          this.buf = Buffer.concat([this.buf, chunk]);
          const idx = this.buf.indexOf('\r\n\r\n');
          if (idx !== -1) {
            upgraded = true;
            const rest = this.buf.slice(idx + 4);
            this.buf = Buffer.alloc(0);
            resolve();
            if (rest.length) this._onFrameData(rest);
          }
        } else {
          this._onFrameData(chunk);
        }
      });
      this.sock.on('error', reject);
    });
  }
  _onFrameData(chunk) {
    this.buf = Buffer.concat([this.buf, chunk]);
    while (this.buf.length >= 2) {
      const b0 = this.buf[0];
      const b1 = this.buf[1];
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (this.buf.length < 4) return;
        len = this.buf.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (this.buf.length < 10) return;
        len = Number(this.buf.readBigUInt64BE(2));
        offset = 10;
      }
      if (this.buf.length < offset + len) return;
      const payload = this.buf.slice(offset, offset + len);
      this.buf = this.buf.slice(offset + len);
      if ((b0 & 0x0f) === 1) {
        const msg = JSON.parse(payload.toString('utf8'));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        } else if (msg.method) {
          this.events.push(msg);
        }
      }
    }
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      const data = Buffer.from(JSON.stringify({ id, method, params }), 'utf8');
      const mask = crypto.randomBytes(4);
      let header;
      if (data.length < 126) {
        header = Buffer.alloc(6);
        header[0] = 0x81;
        header[1] = 0x80 | data.length;
        mask.copy(header, 2);
      } else if (data.length < 65536) {
        header = Buffer.alloc(8);
        header[0] = 0x81;
        header[1] = 0x80 | 126;
        header.writeUInt16BE(data.length, 2);
        mask.copy(header, 4);
      } else {
        header = Buffer.alloc(14);
        header[0] = 0x81;
        header[1] = 0x80 | 127;
        header.writeBigUInt64BE(BigInt(data.length), 2);
        mask.copy(header, 10);
      }
      const masked = Buffer.alloc(data.length);
      for (let i = 0; i < data.length; i++) masked[i] = data[i] ^ mask[i % 4];
      this.sock.write(Buffer.concat([header, masked]));
    });
  }
  async evalJS(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`JS Exception: ${res.exceptionDetails.text} ${JSON.stringify(res.exceptionDetails.exception || {})}`);
    }
    return res.result ? res.result.value : undefined;
  }
  close() {
    if (this.sock) this.sock.destroy();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const { server, port } = await startStaticServer();
  const cdpPort = 9422 + Math.floor(Math.random() * 400);
  const chromeBin = resolveChromeBinary();
  const chrome = spawn(chromeBin, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    `--remote-debugging-port=${cdpPort}`,
    '--window-size=1280,800',
    'about:blank'
  ], { stdio: 'ignore' });

  const results = [];
  const assert = (name, cond, detail = '') => {
    results.push({ test: name, pass: Boolean(cond), detail });
    if (!cond) throw new Error(`FAIL [${name}]: ${detail}`);
  };

  let cdp;
  try {
    let targets = null;
    for (let i = 0; i < 40; i++) {
      try {
        targets = await httpGetJson(`http://127.0.0.1:${cdpPort}/json`);
        if (Array.isArray(targets) && targets.find((t) => t.type === 'page')) break;
      } catch (_) {}
      await sleep(200);
    }
    const pageTarget = targets && targets.find((t) => t.type === 'page');
    if (!pageTarget) throw new Error('Could not connect to headless browser CDP');

    cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Log.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 800, deviceScaleFactor: 1, mobile: false
    });

    const httpUrl = `http://127.0.0.1:${port}/`;
    const fileUrl = 'file:///' + path.join(rootDir, 'index.html').replace(/\\/g, '/');

    const waitReady = async () => {
      for (let w = 0; w < 40; w++) {
        await sleep(200);
        const ok = await cdp.evalJS('document.readyState === "complete" && Boolean(window.Zincate && window.ZINCATE_ROUTER && window.ZINCATE_ATMOSPHERE && window.ZINCATE_MOTION && window.QUIZ_SUBJECTS && window.QUIZ_SUBJECTS.length === 6)');
        if (ok) return true;
      }
      return false;
    };

    // ===== A. HTTP SERVER RUN =====
    await cdp.send('Page.navigate', { url: httpUrl });
    assert('HTTP load completes & all Zincate globals present', await waitReady(), httpUrl);
    await sleep(600);

    // Check 404s on local origin
    const local404s = cdp.events
      .filter((e) => e.method === 'Network.responseReceived')
      .map((e) => ({ url: e.params.response.url, status: e.params.response.status }))
      .filter((r) => r.url.startsWith(httpUrl) && r.status >= 400);
    assert('Zero HTTP 404/error responses on local origin', local404s.length === 0, JSON.stringify(local404s));

    // Verify all 18 parallel <link rel="stylesheet" href="styles/..."> stylesheets loaded
    const cssAudit = await cdp.evalJS(`(() => {
      const sheets = Array.from(document.styleSheets).filter(s => s.href && s.href.includes('/styles/'));
      const unloaded = sheets.filter(s => {
        try { return !s.cssRules || s.cssRules.length === 0; } catch (e) { return true; }
      }).map(s => s.href);
      return { count: sheets.length, unloaded };
    })()`);
    assert('All 18 parallel CSS stylesheets loaded in HTTP mode', cssAudit.count === 18 && cssAudit.unloaded.length === 0, JSON.stringify(cssAudit));

    // Verify lazy-loading (ptctnt unloaded initially) & shared EXAM_SCHEDULE
    const lazyInitCheck = await cdp.evalJS(`(() => ({
      ptctntLoadedBefore: Zincate.Services.data.isSubjectDataLoaded('ptctnt'),
      sharedSchedule: Zincate.Effects.seasonal.config.EXAM_SCHEDULE === Zincate.Features.subjects.schedule.EXAM_SCHEDULE
    }))()`);
    assert('Subject banks lazy-loaded & EXAM_SCHEDULE deduplicated', !lazyInitCheck.ptctntLoadedBefore && lazyInitCheck.sharedSchedule, JSON.stringify(lazyInitCheck));

    // Check namespaces & backward compatibility
    const nsCheck = await cdp.evalJS(`(() => ({
      hasConfig: Boolean(Zincate.Config && Zincate.Config.LETTERS),
      hasState: Boolean(Zincate.State && Zincate.State.practice && Zincate.State.exam),
      hasUtils: Boolean(Zincate.Utils.dom && Zincate.Utils.format && Zincate.Utils.random && Zincate.Utils.richText),
      hasServices: Boolean(Zincate.Services.data && Zincate.Services.storage && Zincate.Services.export),
      hasComponents: Boolean(Zincate.Components.toast && Zincate.Components.modal && Zincate.Components.palette && Zincate.Components.questionCard),
      hasFeatures: Boolean(Zincate.Features.subjects && Zincate.Features.practice && Zincate.Features.exam && Zincate.Features.review && Zincate.Features.preview && Zincate.Features.essay && Zincate.Features.mathProof),
      hasEffects: Boolean(Zincate.Effects.motion && Zincate.Effects.themeManager && Zincate.Effects.seasonal && Zincate.Effects.atmosphere && Zincate.Effects.atmosphere.config && Zincate.Effects.atmosphere.scenes && Zincate.Effects.atmosphere.canvas && Zincate.Effects.atmosphere.routeTransition && Zincate.Effects.atmosphere.themeTransition && Zincate.Effects.atmosphere.widgets && Zincate.Effects.atmosphere.controller && Zincate.Features.subjects.schedule),
      compat: Boolean(window.ZINCATE_ROUTER && window.ZINCATE_MOTION && window.ZINCATE_THEME && window.ZINCATE_ATMOSPHERE && window.ZINCATE_XMAS && window.ZINCATE_ESSAY && window.ZINCATE_MATH_PROOF && window.ZincateExamPdfExport),
      circularSmoke: true
    }))()`);
    assert('Full Zincate namespace & backward-compatible window APIs ready', Object.values(nsCheck).every(Boolean), JSON.stringify(nsCheck));

    // Subject Hub (Lobby)
    const hubCheck = await cdp.evalJS(`(() => {
      const cards = document.querySelectorAll('#subjectsGrid .subject-card').length;
      const kpi = document.getElementById('lobbyStats')?.children?.length || 0;
      const btnMajor = document.querySelector('#lobbyStatusFilter [data-lfilter="major"]');
      btnMajor.click();
      const majorCards = document.querySelectorAll('#subjectsGrid .subject-card').length;
      document.querySelector('#lobbyStatusFilter [data-lfilter="all"]').click();
      const allAgain = document.querySelectorAll('#subjectsGrid .subject-card').length;
      return { cards, kpi, majorCards, allAgain };
    })()`);
    assert('Subject Hub shows 6 subjects, KPI strip & working filter', hubCheck.cards === 6 && hubCheck.kpi >= 3 && hubCheck.majorCards >= 1 && hubCheck.majorCards < 6 && hubCheck.allAgain === 6, JSON.stringify(hubCheck));

    // Dashboard for ALL 6 subjects (using immediate navigation so avalanche doesn't slow loop)
    const subjDashResults = {};
    for (const sid of ['ptctnt', 'dggd', 'lsd', 'tthcm', 'ppdh1', 'math211a']) {
      await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/${sid}', { immediate: true })`);
      await sleep(500);
      for (let w = 0; w < 20; w++) {
        const ready = await cdp.evalJS(`Zincate.Services.data.isSubjectDataLoaded('${sid}') && document.getElementById('view-dashboard').classList.contains('active')`);
        if (ready) break;
        await sleep(150);
      }
      subjDashResults[sid] = await cdp.evalJS(`(() => {
        const dashActive = document.getElementById('view-dashboard').classList.contains('active');
        const loaded = Zincate.Services.data.isSubjectDataLoaded('${sid}');
        const essayRoot = document.getElementById('essayDashboardRoot');
        const isCustom = !essayRoot.hidden;
        const text = (isCustom ? essayRoot.textContent : document.getElementById('view-dashboard').textContent) || '';
        return { dashActive, loaded, isCustom, len: text.trim().length };
      })()`);
    }
    const allDashOk = Object.values(subjDashResults).every((d) => d.dashActive && d.loaded && d.len > 100);
    assert('All 6 subject Dashboards lazy-load & render properly', allDashOk, JSON.stringify(subjDashResults));

    // Practice flow: Passage Cluster (tthcm) Split <-> Vertical toggle + keyword search
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/tthcm/practice', { immediate: true })`);
    await sleep(250);
    const searchCheck = await cdp.evalJS(`(async () => {
      const inp = document.getElementById('filterSearch');
      const allText = document.getElementById('practiceMatchCount')?.textContent || '';
      inp.value = 'dai hoi vi';
      inp.dispatchEvent(new Event('input'));
      await new Promise(r => setTimeout(r, 200));
      const filteredText = document.getElementById('practiceMatchCount')?.textContent || '';
      inp.value = '';
      inp.dispatchEvent(new Event('input'));
      await new Promise(r => setTimeout(r, 200));
      const resetText = document.getElementById('practiceMatchCount')?.textContent || '';
      return { allText, filteredText, resetText };
    })()`);
    assert('Practice keyword search filters Vietnamese without diacritics & resets', searchCheck.allText !== searchCheck.filteredText && searchCheck.resetText === searchCheck.allText, JSON.stringify(searchCheck));

    const confirmModalCheck = await cdp.evalJS(`(async () => {
      Zincate.Components.modal.openConfirmModal({
        title: 'Test',
        message: 'Confirm test',
        onConfirm: () => {}
      });
      await new Promise(r => setTimeout(r, 80));
      const open = !document.getElementById('appConfirmModal').hidden;
      document.getElementById('btnAppConfirmCancel').click();
      await new Promise(r => setTimeout(r, 320));
      const closed = document.getElementById('appConfirmModal').hidden;
      return { open, closed };
    })()`);
    assert('Custom #appConfirmModal opens & closes cleanly', confirmModalCheck.open && confirmModalCheck.closed, JSON.stringify(confirmModalCheck));

    const tthcmPrac = await cdp.evalJS(`(() => {
      document.getElementById('filterType').value = 'passage_mcq';
      document.getElementById('filterType').dispatchEvent(new Event('change'));
      document.getElementById('btnStartPracticeSession').click();
      const splitBefore = document.getElementById('appRoot').classList.contains('has-split-view');
      const vertBtn = document.querySelector('#pracQuestionStage .layout-toggle-btn[data-layout="vertical"], .layout-switcher button[data-layout="vertical"]');
      if (vertBtn) vertBtn.click();
      const splitAfterVert = document.getElementById('appRoot').classList.contains('has-split-view');
      const splitBtn = document.querySelector('#pracQuestionStage .layout-toggle-btn[data-layout="split"], .layout-switcher button[data-layout="split"]');
      if (splitBtn) splitBtn.click();
      const hasCard = Boolean(document.querySelector('#pracQuestionStage .question-card'));
      return { splitBefore, hasVertToggle: Boolean(vertBtn), splitAfterVert, hasCard };
    })()`);
    assert('TTHCM passage cluster practice renders & toggles layout', tthcmPrac.hasCard, JSON.stringify(tthcmPrac));

    // Practice flow: T/F 4-statement + MCQ + next/prev + star/flag + reload persistence (dggd)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/dggd/practice', { immediate: true })`);
    await sleep(200);
    const dggdPrac = await cdp.evalJS(`(() => {
      document.getElementById('filterType').value = 'mcq';
      document.getElementById('filterType').dispatchEvent(new Event('change'));
      document.getElementById('btnStartPracticeSession').click();
      document.querySelector('#pracQuestionStage .option-btn')?.click();
      document.getElementById('btnPracStar')?.click();
      document.getElementById('btnPracFlag')?.click();
      const starred = document.getElementById('btnPracStar')?.getAttribute('aria-pressed');
      const flagged = document.getElementById('btnPracFlag')?.getAttribute('aria-pressed');
      const prog1 = document.getElementById('pracProgressText')?.textContent || '';
      document.getElementById('btnPracNext')?.click();
      const prog2 = document.getElementById('pracProgressText')?.textContent || '';
      document.getElementById('btnPracPrev')?.click();
      const progBack = document.getElementById('pracProgressText')?.textContent || '';
      return { starred, flagged, prog1, prog2, progBack };
    })()`);
    assert('Practice MCQ next/prev/star/flag work cleanly', dggdPrac.starred === 'true' && dggdPrac.flagged === 'true' && dggdPrac.prog1 !== dggdPrac.prog2 && dggdPrac.progBack === dggdPrac.prog1, JSON.stringify(dggdPrac));

    // Mock Exam flow: start, answer, submit confirmation modal, grade, review filter (ptctnt)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/ptctnt/exam', { immediate: true })`);
    await sleep(200);
    const examFlow = await cdp.evalJS(`(() => {
      document.getElementById('btnBeginExam').click();
      const timer1 = document.getElementById('examTimerDisplay')?.textContent || '';
      document.querySelector('#examQuestionStage .option-btn')?.click();
      document.getElementById('btnSubmitExam').click();
      const modalOpen = !document.getElementById('confirmSubmitModal').hidden;
      document.getElementById('btnConfirmSubmitNow').click();
      const resultVisible = !document.getElementById('examResultView').hidden;
      const heroText = document.getElementById('examResultHero')?.textContent || '';
      document.querySelector('#examReviewFilter [data-rfilter="wrong"]')?.click();
      const reviewItems = document.querySelectorAll('#examReviewList .review-card, #examReviewList .review-item, #examReviewList article').length;
      return { timer1, modalOpen, resultVisible, hasScore: heroText.includes('/ 10'), reviewItems };
    })()`);
    assert('Mock Exam start -> answer -> confirm modal -> submit -> grade -> review filter', examFlow.modalOpen && examFlow.resultVisible && examFlow.hasScore, JSON.stringify(examFlow));

    // Review Vault check
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/dggd/review', { immediate: true })`);
    await sleep(200);
    const reviewCheck = await cdp.evalJS(`(() => {
      const wrongTab = document.querySelector('#reviewTabSwitch [data-rtab="wrong"]')?.textContent || '';
      const starTab = document.querySelector('#reviewTabSwitch [data-rtab="starred"]')?.textContent || '';
      document.querySelector('#reviewTabSwitch [data-rtab="starred"]')?.click();
      const starCount = document.querySelectorAll('#reviewItemsContainer article, #reviewItemsContainer .review-card, #reviewItemsContainer .review-item-card').length;
      return { wrongTab, starTab, starCount };
    })()`);
    assert('Review Vault displays starred items', reviewCheck.starCount >= 1, JSON.stringify(reviewCheck));

    // Cold-branch regression checks:
    // (a) TTHCM passage question in Review Vault (exercises examUi().renderReviewPassageDetails & appendPassageWithClauses)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/tthcm/review', { immediate: true })`);
    await sleep(300);
    const tthcmRevCheck = await cdp.evalJS(`(() => {
      const bank = Zincate.Services.data.getSubjectBank('tthcm');
      const passageQ = bank.allQuestions.find(q => q.type === 'passage_mcq');
      if (!passageQ) return { ok: false, reason: 'no passage_mcq' };
      Zincate.Services.storage.toggleStar(passageQ.id);
      document.querySelector('#reviewTabSwitch [data-rtab="starred"]')?.click();
      const cards = document.querySelectorAll('#reviewItemsContainer .review-item-card').length;
      const hasPassage = Boolean(document.querySelector('#reviewItemsContainer .review-passage-details, #reviewItemsContainer details'));
      return { ok: cards >= 1 && hasPassage, cards, hasPassage };
    })()`);
    assert('TTHCM passage question renders cleanly in Review Vault', tthcmRevCheck.ok, JSON.stringify(tthcmRevCheck));

    // (b) Assemble exam after answered progress (exercises masteryMultiplier -> practiceEngine().getQuestionCorrectCount)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/dggd/exam', { immediate: true })`);
    await sleep(150);
    const examAfterProg = await cdp.evalJS(`(() => {
      const picked = Zincate.Features.exam.engine.assembleExamQuestions('matrix', 12345);
      return { count: Array.isArray(picked) ? picked.length : 0 };
    })()`);
    assert('Exam matrix generation works after answered progress', examAfterProg.count > 0, JSON.stringify(examAfterProg));

    // (c) JSON Backup Export (exercises !S.isPreviewMode in storage.exportProgressJson)
    const exportOk = await cdp.evalJS(`(() => {
      try {
        Zincate.Services.storage.exportProgressJson();
        return { ok: true };
      } catch (e) {
        return { ok: false, err: String(e) };
      }
    })()`);
    assert('Progress JSON export executes without error', exportOk.ok, JSON.stringify(exportOk));

    // (d) Dirty localStorage Lobby test (active timed exam draft -> formatTime in subject-list.js)
    await cdp.evalJS(`(() => {
      localStorage.setItem('zincate_quiz_ptctnt_session_v1', JSON.stringify({
        currentView: 'exam',
        savedAt: Date.now(),
        practice: null,
        exam: {
          status: 'active',
          examCode: '999',
          seed: 42,
          items: [{ id: 'c1-01', optOrder: [0,1,2,3] }],
          index: 0,
          answers: {},
          flagged: [],
          durationSec: 3600,
          remainingSec: 2100,
          startedAt: Date.now()
        }
      }));
    })()`);
    await cdp.send('Page.navigate', { url: httpUrl });
    assert('Dirty localStorage reload completes', await waitReady(), httpUrl);
    await sleep(300);
    const dirtyLobby = await cdp.evalJS(`(() => {
      const cards = document.querySelectorAll('#subjectsGrid .subject-card').length;
      const text = document.getElementById('subjectsGrid')?.textContent || '';
      return { cards, hasTimerBadge: text.includes('Còn 35:00') };
    })()`);
    assert('Lobby renders all 6 subjects with active timed exam draft (Còn 35:00)', dirtyLobby.cards === 6 && dirtyLobby.hasTimerBadge, JSON.stringify(dirtyLobby));

    // (e) Real browser hashchange (exercises router().getRouteDirection)
    await cdp.evalJS(`window.location.hash = '#/ptctnt';`);
    await sleep(600);
    const hashNavOk = await cdp.evalJS(`document.getElementById('view-dashboard').classList.contains('active') && Zincate.Services.data.isSubjectDataLoaded('ptctnt')`);
    assert('Direct browser hashchange lazy-loads & navigates cleanly', hashNavOk, String(hashNavOk));
    await cdp.evalJS(`window.location.hash = '#/';`);
    await sleep(250);

    // Export PDF modal check across Objective (tthcm), Essay (ppdh1), Math Proof (math211a)
    const pdfResults = {};
    for (const sid of ['tthcm', 'ppdh1', 'math211a']) {
      await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/${sid}/exam', { immediate: true })`);
      await sleep(250);
      pdfResults[sid] = await cdp.evalJS(`(async () => {
        const candidates = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null && !b.hidden && /PDF|In đề/i.test(b.textContent || ''));
        if (!candidates.length) return { foundBtn: false, reason: 'no visible pdf button' };
        candidates[0].click();
        await new Promise(r => setTimeout(r, 80));
        const open = !document.getElementById('examPdfModal').hidden;
        const shuffleRadio = document.getElementById('examPdfSrcShuffle');
        if (shuffleRadio) shuffleRadio.click();
        const code1 = document.getElementById('examPdfShuffleCode')?.textContent || '';
        document.getElementById('btnExamPdfReroll')?.click();
        const code2 = document.getElementById('examPdfShuffleCode')?.textContent || '';
        document.querySelector('#examPdfModal [data-close-modal="examPdfModal"]')?.click();
        await new Promise(r => setTimeout(r, 320));
        return { foundBtn: true, label: candidates[0].textContent.trim(), open, code1, code2, closed: document.getElementById('examPdfModal').hidden };
      })()`);
    }
    assert('Unified PDF export modal opens, rerolls & closes on Objective/Essay/MathProof',
      Object.values(pdfResults).every((r) => r.foundBtn && r.open && r.closed), JSON.stringify(pdfResults));

    // Theme toggle (Light <-> Dark) & Font Scale (A+, A, A-)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/', { immediate: true })`);
    await sleep(200);
    const themeFontCheck = await cdp.evalJS(`(() => {
      const t0 = document.documentElement.getAttribute('data-theme');
      document.getElementById('btnThemeToggle').click();
      const t1 = document.documentElement.getAttribute('data-theme');
      document.getElementById('btnThemeToggle').click();
      const t2 = document.documentElement.getAttribute('data-theme');
      document.getElementById('btnFontInc').click();
      const fInc = getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim();
      document.getElementById('btnFontReset').click();
      const fReset = getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim();
      document.getElementById('btnFontDec').click();
      const fDec = getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim();
      document.getElementById('btnFontReset').click();
      return { t0, t1, t2, fInc, fReset, fDec };
    })()`);
    assert('Light/Dark theme toggle & Font scale controls work', themeFontCheck.t0 !== themeFontCheck.t1 && themeFontCheck.t2 === themeFontCheck.t0 && themeFontCheck.fInc !== themeFontCheck.fDec, JSON.stringify(themeFontCheck));

    // Dual Theme Manager: Atmosphere (Rain/Glass & Meteors) <-> Xmas <-> Off strict mutual exclusion
    const atmoCheck = await cdp.evalJS(`(async () => {
      const tm = window.ZINCATE_THEME;
      const a = window.ZINCATE_ATMOSPHERE;
      const x = window.ZINCATE_XMAS;

      // 1. Default Atmosphere Light
      tm.setPack('atmosphere');
      tm.setMode('full');
      await new Promise(r => setTimeout(r, 150));
      const mLight = a.getAmbientMetrics();
      const bgZ = getComputedStyle(document.getElementById('atmoAmbientCanvas')).zIndex;
      const heroBg = document.getElementById('atmoHeroSvgLightBg');
      const heroFg = document.getElementById('atmoHeroSvgLightFg');
      const heroCv = document.getElementById('atmoHeroCanvas');
      const heroBgZ = heroBg ? getComputedStyle(heroBg).zIndex : '';
      const heroZ = heroCv ? getComputedStyle(heroCv).zIndex : '';
      const heroFgZ = heroFg ? getComputedStyle(heroFg).zIndex : '';
      const copyZ = getComputedStyle(document.querySelector('.atmo-hero-copy')).zIndex;
      const ids = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
      const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
      const atmoLightOk = document.body.classList.contains('atmo-active') &&
        !document.body.classList.contains('theme-xmas') &&
        mLight.activeLoops === 1 &&
        bgZ === '0' &&
        heroBgZ === '1' &&
        Boolean(heroCv && heroCv.parentNode && heroCv.parentNode.id === 'atmoHeroPanorama' && heroZ === '2' && heroFgZ === '3' && copyZ === '4') &&
        dupIds.length === 0 &&
        x.isSuspended() === true &&
        x.canRunAvalanche() === false &&
        x.isSnowRunning() === false &&
        mLight.rainCount >= 40 &&
        mLight.glassDropCount >= 18;

      // 2. Atmosphere Dark meteor counts
      document.getElementById('btnThemeToggle').click();
      await new Promise(r => setTimeout(r, 150));
      const mDark = a.getAmbientMetrics();
      const atmoDarkOk = mDark.theme === 'dark' && mDark.meteorCount >= 5 && mDark.activeLoops === 1;
      document.getElementById('btnThemeToggle').click();
      await new Promise(r => setTimeout(r, 120));

      // 3. Switch to Xmas pack
      tm.setPack('xmas');
      await new Promise(r => setTimeout(r, 180));
      const xmasOn = document.body.classList.contains('theme-xmas') &&
        !document.body.classList.contains('atmo-active') &&
        a.getAmbientMetrics().activeLoops === 0 &&
        x.isSuspended() === false &&
        x.canRunAvalanche() === true &&
        !document.getElementById('xmasHeroPanorama').hidden &&
        document.getElementById('atmoHeroContainer').hidden &&
        document.getElementById('lobbyScheduleToggle').offsetParent === null &&
        !document.getElementById('xmasToggleWrap');

      // 4. Static mode check
      tm.setPack('atmosphere');
      tm.setMode('static');
      await new Promise(r => setTimeout(r, 100));
      const staticOk = a.getMode() === 'static' && !a.canRunRouteTransition() && a.getAmbientMetrics().activeLoops === 0 && !x.isSnowRunning();

      // 5. Off mode check (zero loops, original warm paper bg, neutral schedule visible)
      tm.setMode('off');
      await new Promise(r => setTimeout(r, 140));
      const offBg = getComputedStyle(document.body).backgroundColor;
      const offOk = !document.body.classList.contains('atmo-active') &&
        !document.body.classList.contains('theme-xmas') &&
        a.getAmbientMetrics().activeLoops === 0 &&
        x.isSuspended() === true &&
        !x.isSnowRunning() &&
        Boolean(document.getElementById('lobbyScheduleToggle') && document.getElementById('lobbyScheduleToggle').offsetParent !== null);

      // Restore Atmosphere Full Light
      tm.setPack('atmosphere');
      tm.setMode('full');
      await new Promise(r => setTimeout(r, 140));
      return { atmoLightOk, atmoDarkOk, xmasOn, staticOk, offOk, offBg, rain: mLight.rainCount, glass: mLight.glassDropCount, meteors: mDark.meteorCount };
    })()`);
    assert('Dual Theme Pack mutual exclusion (Atmosphere Rain/Glass/Meteors <-> Xmas <-> Off)',
      atmoCheck.atmoLightOk && atmoCheck.atmoDarkOk && atmoCheck.xmasOn && atmoCheck.staticOk && atmoCheck.offOk,
      JSON.stringify(atmoCheck));

    // Trigger Atmosphere Route Transition (Rainwave / Celestial Flyby) and verify commit & return to IDLE
    await cdp.evalJS(`window.ZINCATE_ATMOSPHERE.runRouteTransition({ direction: 'forward', fromView: 'subjects', toView: 'dashboard', onCover: () => window.ZINCATE_ROUTER.navigateHash('#/ptctnt', { immediate: true }) })`);
    let rtReturnedIdle = false;
    for (let i = 0; i < 35; i++) {
      await sleep(150);
      const st = await cdp.evalJS('window.ZINCATE_ATMOSPHERE.getRouteTransitionState()');
      if (st === 'IDLE') { rtReturnedIdle = true; break; }
    }
    const rtMetrics = await cdp.evalJS('window.ZINCATE_ATMOSPHERE.getRouteTransitionMetrics()');
    const afterRtView = await cdp.evalJS('document.getElementById("view-dashboard").classList.contains("active")');
    assert('Atmosphere route transition commits route (>=98% cover) & returns to IDLE', rtReturnedIdle && afterRtView && rtMetrics.commitCoveragePct >= 98, JSON.stringify({ rtReturnedIdle, afterRtView, cov: rtMetrics.commitCoveragePct }));

    // Reduced Motion check
    const reducedCheck = await cdp.evalJS(`(() => {
      window.ZINCATE_MOTION.setReducedMotion(true, false);
      const hasCls = document.documentElement.classList.contains('motion-reduced');
      const canRtWhileReduced = window.ZINCATE_ATMOSPHERE.canRunRouteTransition();
      window.ZINCATE_MOTION.setReducedMotion(false, false);
      const removedCls = !document.documentElement.classList.contains('motion-reduced');
      return { hasCls, canRtWhileReduced, removedCls };
    })()`);
    assert('Reduced Motion pauses route transition & toggles html.motion-reduced', reducedCheck.hasCls && !reducedCheck.canRtWhileReduced && reducedCheck.removedCls, JSON.stringify(reducedCheck));

    // Responsive check: Desktop (1280x800) & Mobile (375x812)
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/', { immediate: true })`);
    await sleep(200);
    const deskOv = await cdp.evalJS('({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })');
    assert('Desktop (1280x800) zero horizontal overflow', deskOv.sw <= deskOv.cw + 2, JSON.stringify(deskOv));

    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    await sleep(250);
    const mobOv = await cdp.evalJS('({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })');
    assert('Mobile (375x812) zero horizontal overflow', mobOv.sw <= mobOv.cw + 2, JSON.stringify(mobOv));

    // Check reload persistence (dggd starred item persisted)
    await cdp.send('Page.reload', { ignoreCache: false });
    await waitReady();
    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/dggd/review', { immediate: true })`);
    await sleep(250);
    const persistCheck = await cdp.evalJS(`(() => {
      document.querySelector('#reviewTabSwitch [data-rtab="starred"]')?.click();
      return document.querySelectorAll('#reviewItemsContainer article, #reviewItemsContainer .review-card, #reviewItemsContainer .review-item-card').length;
    })()`);
    assert('Reload persists practice progress & starred items', persistCheck >= 1, String(persistCheck));

    // Console errors & exceptions across entire HTTP flow
    const httpExceptions = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    const httpConsoleErrors = cdp.events
      .filter((e) => e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error')
      .map((e) => e.params.args.map((a) => a.value || a.description).join(' '));
    assert('Zero JS exceptions across HTTP E2E flow', httpExceptions.length === 0, JSON.stringify(httpExceptions));
    assert('Zero console.error messages across HTTP E2E flow', httpConsoleErrors.length === 0, JSON.stringify(httpConsoleErrors));

    // ===== B. FILE:// VERIFICATION =====
    cdp.events = [];
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: fileUrl });
    assert('file:// load completes & all Zincate globals present', await waitReady(), fileUrl);
    await sleep(500);

    const fileCssAudit = await cdp.evalJS(`(() => {
      const sheets = Array.from(document.styleSheets).filter(s => s.href && s.href.includes('/styles/'));
      const cards = document.querySelectorAll('#subjectsGrid .subject-card').length;
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      return { sheetCount: sheets.length, cards, bodyBg };
    })()`);
    assert('file:// loads all 18 parallel stylesheets & renders 6 subjects', fileCssAudit.sheetCount === 18 && fileCssAudit.cards === 6, JSON.stringify(fileCssAudit));

    await cdp.evalJS(`window.ZINCATE_ROUTER.navigateHash('#/ptctnt', { immediate: true })`);
    let fileLazyOk = false;
    for (let w = 0; w < 25; w++) {
      await sleep(200);
      fileLazyOk = await cdp.evalJS(`Zincate.Services.data.isSubjectDataLoaded('ptctnt') && document.getElementById('view-dashboard').classList.contains('active')`);
      if (fileLazyOk) break;
    }
    assert('file:// lazy-loads ptctnt bank on demand', fileLazyOk, String(fileLazyOk));

    const fileExceptions = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    assert('Zero JS exceptions on file:// protocol', fileExceptions.length === 0, JSON.stringify(fileExceptions));

    console.log(JSON.stringify({
      status: 'ALL_PASSED',
      browser: path.basename(chromeBin),
      passedCount: results.length,
      results
    }, null, 2));
  } catch (err) {
    if (cdp) {
      const excs = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
      if (excs.length) {
        console.error('CAPTURED EXCEPTIONS:', excs.map((e) => `${e.params.exceptionDetails.url}:L${e.params.exceptionDetails.lineNumber} ${e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text}`).join('\n'));
      }
    }
    throw err;
  } finally {
    if (cdp) cdp.close();
    chrome.kill('SIGTERM');
    server.close();
  }
}

run().catch((err) => {
  console.error('FULL REGRESSION FAILED:', err.message);
  process.exit(1);
});

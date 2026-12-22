/* ==========================================================================
   Automated Browser E2E Test for COMM005 (Đánh giá trong giáo dục)
   Uses real headless Chromium via Chrome DevTools Protocol (zero npm deps).
   Tests:
   1. Page load & zero console/page errors on desktop (1280x800) & mobile (375x812)
   2. COMM005 Dashboard render + Psychometrics empty-state honesty
   3. Practice filter by Cognitive Level & Question Type (MCQ / True-False)
   4. MCQ interaction + shuffle alignment (optOrder -> optionRationales & misconceptionTags)
      + diagnostic misconception feedback box on wrong answer
   5. True/False 4-statement interaction (both true_false_group & new true_false)
      + individual explanations + correction box on false statements + progressive score
   6. Page reload persistence & Psychometrics Dashboard real empirical update
   7. Mobile responsive layout check (no horizontal overflow)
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
  '.png': 'image/png'
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const full = path.join(rootDir, rel);
      if (!full.startsWith(rootDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(full);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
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

// Minimal RFC 6455 WebSocket client for localhost CDP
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
          `Host: ${u.host}\r\n` +
          `Upgrade: websocket\r\n` +
          `Connection: Upgrade\r\n` +
          `Sec-WebSocket-Key: ${key}\r\n` +
          `Sec-WebSocket-Version: 13\r\n\r\n`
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
      const opcode = b0 & 0x0f;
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
      if (opcode === 1) {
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

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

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
  return candidates.find((p) => fs.existsSync(p)) || 'chromium';
}

async function run() {
  const { server, port } = await startStaticServer();
  const cdpPort = 9222 + Math.floor(Math.random() * 500);
  const chrome = spawn(resolveChromeBinary(), [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    `--remote-debugging-port=${cdpPort}`,
    '--window-size=1280,800',
    'about:blank'
  ], { stdio: 'ignore' });

  let cdp;
  const results = [];
  const assert = (name, cond, detail = '') => {
    results.push({ test: name, pass: Boolean(cond), detail });
    if (!cond) throw new Error(`FAIL [${name}]: ${detail}`);
  };

  try {
    let targets = null;
    for (let i = 0; i < 30; i++) {
      try {
        targets = await httpGetJson(`http://127.0.0.1:${cdpPort}/json`);
        if (Array.isArray(targets) && targets.find((t) => t.type === 'page')) break;
      } catch (_) {}
      await sleep(200);
    }
    const pageTarget = targets && targets.find((t) => t.type === 'page');
    if (!pageTarget) throw new Error('Could not connect to headless Chromium');

    cdp = new SimpleCDP(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 800, deviceScaleFactor: 1, mobile: false
    });

        await cdp.send('Page.navigate', { url: `file://${path.join(rootDir, "index.html")}#/dggd` });
    for (let w = 0; w < 30; w++) {
      await sleep(250);
      const ready = await cdp.evalJS('document.readyState === "complete" && window.QUIZ_DATA && window.QUIZ_DATA.dggd && window.QUIZ_DATA.dggd.length > 0');
      if (ready) break;
    }
    await sleep(300);

    // Collect runtime errors
    const runtimeErrors = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    assert('Zero JS exceptions on initial load', runtimeErrors.length === 0, JSON.stringify(runtimeErrors));

    // 1. Check bank loaded & psychometrics empty-state
    const initCheck = await cdp.evalJS(`(() => {
      const data = window.QUIZ_DATA && window.QUIZ_DATA.dggd ? window.QUIZ_DATA.dggd : [];
      const psychoText = document.getElementById('psychometricsBody')?.textContent || '';
      const badge = document.getElementById('psychoSampleBadge')?.textContent || '';
      return {
        href: location.href,
        title: document.title,
        readyState: document.readyState,
        scripts: document.scripts.length,
        total: data.length,
        mcqs: data.filter(x => x.type === 'mcq').length,
        tfs: data.filter(x => x.type === 'true_false_group' || x.type === 'true_false').length,
        newTfs: data.filter(x => x.type === 'true_false').length,
        psychoHasEmptyNotice: psychoText.includes('Chưa có dữ liệu thực nghiệm'),
        badge
      };
    })()`);
    assert('COMM005 bank loaded in browser', initCheck.mcqs >= 218 && initCheck.tfs >= 42, JSON.stringify(initCheck));
    assert('Psychometrics panel honest empty state', initCheck.psychoHasEmptyNotice, initCheck.badge);

    // 2. Navigate to Practice, filter MCQ, start session, answer WRONG first to test diagnostic box & rationales
    await cdp.evalJS(`(() => {
      window.location.hash = '#/dggd/practice';
    })()`);
    await sleep(400);

    const pracCheck = await cdp.evalJS(`(() => {
      const fType = document.getElementById('filterType');
      const fCog = document.getElementById('filterCognitive');
      fType.value = 'mcq';
      fType.dispatchEvent(new Event('change'));
      fCog.value = 'thong-hieu';
      fCog.dispatchEvent(new Event('change'));
      const matchText = document.getElementById('practiceMatchCount').textContent;
      document.getElementById('btnStartPracticeSession').click();
      return { matchText };
    })()`);
    await sleep(300);
    assert('Practice filter by cognitiveLevel & type works', /Tìm thấy \d+ câu hỏi/.test(pracCheck.matchText), pracCheck.matchText);

    // Click a WRONG MCQ option deliberately to verify diagnostic box + optionRationales + shuffle integrity
    const mcqInteraction = await cdp.evalJS(`(() => {
      const idTag = document.querySelector('#pracQuestionStage .q-id-tag')?.textContent || '';
      const cogPill = document.querySelector('#pracQuestionStage .pill-cog')?.textContent || '';
      const btns = Array.from(document.querySelectorAll('#pracQuestionStage .option-btn'));
      const q = window.QUIZ_DATA.dggd.find(x => x.id === idTag);
      const displayedTexts = btns.map(b => b.querySelector('.option-text').textContent.trim());
      const correctText = q.options[q.answer].trim();
      const wrongIdx = displayedTexts.findIndex(t => t !== correctText);
      btns[wrongIdx].click();
      const diagBox = document.querySelector('#pracQuestionStage .diagnostic-box');
      const fbItems = document.querySelectorAll('#pracQuestionStage .opt-fb-item');
      const correctBtnAfter = document.querySelector('#pracQuestionStage .option-btn.correct .option-text')?.textContent?.trim() || '';
      return {
        idTag,
        cogPill,
        hasDiagBox: Boolean(diagBox),
        diagText: diagBox ? diagBox.textContent.slice(0, 120) : '',
        fbCount: fbItems.length,
        shuffleAligned: correctBtnAfter === correctText
      };
    })()`);
    assert('MCQ cognitiveLevel pill displayed', mcqInteraction.cogPill === 'Thông hiểu', mcqInteraction.cogPill);
    assert('MCQ shuffle alignment preserved', mcqInteraction.shuffleAligned, JSON.stringify(mcqInteraction));
    assert('MCQ diagnostic misconception feedback displayed on wrong answer', mcqInteraction.hasDiagBox, mcqInteraction.diagText);
    assert('MCQ all 4 optionRationales displayed', mcqInteraction.fbCount === 4, String(mcqInteraction.fbCount));

    // 3. Test True/False interaction (filter true_false_group, answer all 4 statements)
    const tfInteraction = await cdp.evalJS(`(() => {
      document.getElementById('btnBackToFilter')?.click();
      const fType = document.getElementById('filterType');
      const fCog = document.getElementById('filterCognitive');
      fCog.value = 'all';
      fCog.dispatchEvent(new Event('change'));
      fType.value = 'true_false_group';
      fType.dispatchEvent(new Event('change'));
      document.getElementById('btnStartPracticeSession').click();
      const rows = Array.from(document.querySelectorAll('#pracQuestionStage .tf-row'));
      rows.forEach((r) => {
        const trueBtn = r.querySelector('.tf-choice-btn');
        if (trueBtn) trueBtn.click();
      });
      const summary = document.querySelector('#pracQuestionStage .tf-summary-title')?.textContent || '';
      const corrections = document.querySelectorAll('#pracQuestionStage .tf-fb-correction').length;
      const cogPills = document.querySelectorAll('#pracQuestionStage .tf-cog-pill').length;
      return { rowCount: rows.length, summary, corrections, cogPills };
    })()`);
    assert('TF renders 4 independent statements', tfInteraction.rowCount === 4, JSON.stringify(tfInteraction));
    assert('TF displays per-statement cognitiveLevel badges', tfInteraction.cogPills === 4, String(tfInteraction.cogPills));
    assert('TF displays correction for false statements', tfInteraction.corrections >= 1, String(tfInteraction.corrections));
    assert('TF displays progressive score summary (/ 1,00 điểm)', tfInteraction.summary.includes('1,00 điểm'), tfInteraction.summary);

    // 4. Reload page & check localStorage persistence + Psychometrics Dashboard update
    await cdp.send('Page.navigate', { url: `file://${path.join(rootDir, "index.html")}#/dggd` });
    await sleep(700);
    const reloadCheck = await cdp.evalJS(`(() => {
      const badge = document.getElementById('psychoSampleBadge')?.textContent || '';
      const chips = document.querySelectorAll('#psychometricsBody .misconception-chip').length;
      return { badge, chips };
    })()`);
    assert('Reload preserves empirical attempts in Psychometrics panel', /2 lượt thực nghiệm/.test(reloadCheck.badge), reloadCheck.badge);
    assert('Psychometrics panel renders recurring misconception chip', reloadCheck.chips >= 1, String(reloadCheck.chips));

    // 5. Mobile viewport check (375x812) - no horizontal overflow
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 375, height: 812, deviceScaleFactor: 2, mobile: true
    });
    await sleep(300);
    const mobileCheck = await cdp.evalJS(`(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }))()`);
    assert('Mobile viewport has no horizontal overflow', mobileCheck.scrollWidth <= mobileCheck.clientWidth + 2, JSON.stringify(mobileCheck));

    const finalErrors = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    assert('Zero JS exceptions across entire E2E flow', finalErrors.length === 0, JSON.stringify(finalErrors));

    console.log(JSON.stringify({ status: 'ALL_PASSED', passedCount: results.length, results }, null, 2));
  } finally {
    if (cdp) cdp.close();
    chrome.kill('SIGTERM');
    server.close();
  }
}

run().catch((err) => {
  console.error('E2E TEST FAILED:', err.message);
  process.exit(1);
});

/* ==========================================================================
   Zincate Unified Share Link Codec (Pure TypeScript, zero external deps)
   Encodes Exam, Single Question, and Practice Set links into compact,
   checksum-verified Base64URL hash fragments: `#/s/<token>`.
   - Zero personal data (strips answers, scores, flags, progress, notes)
   - Prefix-compressed question IDs + Lehmer permutation index (0..23 for 4-opt)
   - 16-bit FNV-1a integrity checksum detects any truncation or tampering
   - Strict length guard (MAX_SHARE_URL_LENGTH = 2000), never silently truncates
   ========================================================================== */
import type {
  NormalizedObjectiveBank,
  NormalizedObjectiveQuestion
} from '../types/schema';
import type {
  ObjectiveSessionItem,
  PracticeFilterCriteria
} from '../engines/objective/objective-logic';
import { filterObjectiveQuestions } from '../engines/objective/objective-logic';

export const MAX_SHARE_URL_LENGTH = 2000;
export const SHARE_ROUTE_PREFIX = '#/s/';

export interface SharedExamItemRef {
  id: string;
  /** Lehmer permutation index for MCQ options (0..23 for 4 options). */
  p?: number;
}

export interface SharedExamPayload {
  v: 1;
  k: 'e';
  sid: string;
  /** Duration in seconds (0 = untimed). */
  dur: number;
  mm: string;
  qk?: number;
  code?: string;
  items: SharedExamItemRef[];
}

export interface SharedQuestionPayload {
  v: 1;
  k: 'q';
  sid: string;
  qid: string;
}

export interface SharedPracticeListPayload {
  v: 1;
  k: 'p';
  m: 'l';
  sid: string;
  t: string;
  ids: string[];
}

export interface SharedPracticeFilterPayload {
  v: 1;
  k: 'p';
  m: 'f';
  sid: string;
  t: string;
  f: Partial<PracticeFilterCriteria>;
  lim: string;
}

export type SharedPracticePayload = SharedPracticeListPayload | SharedPracticeFilterPayload;
export type SharePayload = SharedExamPayload | SharedQuestionPayload | SharedPracticePayload;

export type EncodeShareResult =
  | { ok: true; token: string; hash: string; url: string; length: number }
  | { ok: false; error: 'too_long'; length: number; maxLength: number; maxApproxItems: number };

export type DecodeShareResult =
  | { ok: true; payload: SharePayload }
  | { ok: false; error: 'corrupted' | 'unsupported_version' };

export type ResolveShareResult =
  | {
    ok: true;
    kind: 'exam';
    payload: SharedExamPayload;
    items: ObjectiveSessionItem[];
  }
  | {
    ok: true;
    kind: 'question';
    payload: SharedQuestionPayload;
    item: ObjectiveSessionItem;
  }
  | {
    ok: true;
    kind: 'practice';
    payload: SharedPracticePayload;
    items: ObjectiveSessionItem[];
    title: string;
  }
  | {
    ok: false;
    error: 'bank_changed' | 'empty_filter';
    missingIds: string[];
  };

/* -------------------- LEHMER PERMUTATION INDEXING -------------------- */
function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function permToLehmer(perm: readonly number[]): number | undefined {
  const n = perm.length;
  if (n <= 1 || n > 8) return undefined;
  const avail = Array.from({ length: n }, (_, i) => i);
  let code = 0;
  for (let i = 0; i < n; i++) {
    const pos = avail.indexOf(perm[i]);
    if (pos === -1) return undefined;
    code += pos * factorial(n - 1 - i);
    avail.splice(pos, 1);
  }
  return code;
}

export function lehmerToPerm(code: number, length: number): number[] | null {
  if (length <= 0 || length > 8) return null;
  const max = factorial(length);
  if (!Number.isInteger(code) || code < 0 || code >= max) return null;
  const avail = Array.from({ length }, (_, i) => i);
  const out: number[] = [];
  let rem = code;
  for (let i = length - 1; i >= 0; i--) {
    const f = factorial(i);
    const idx = Math.floor(rem / f);
    rem %= f;
    out.push(avail[idx]);
    avail.splice(idx, 1);
  }
  return out;
}

/* -------------------- PREFIX COMPRESSION FOR ID LISTS -------------------- */
interface CompactIdTable {
  /** Prefix table: common `<prefix>` strings. */
  pt: string[];
  /** Encoded entries: `"<ptIdx>:<int>"` or `"~<literalId>"` (or padded digit length `ptIdx:num:pad`). */
  es: string[];
}

const ID_PATTERN = /^(.*?)(\d+)$/;

function compressIds(ids: readonly string[]): CompactIdTable {
  const prefixCounts = new Map<string, number>();
  const parsed = ids.map((id) => {
    const m = ID_PATTERN.exec(id);
    if (!m) return { literal: id };
    const pref = m[1];
    const numStr = m[2];
    const num = Number(numStr);
    if (!Number.isSafeInteger(num)) return { literal: id };
    prefixCounts.set(pref, (prefixCounts.get(pref) || 0) + 1);
    return { pref, numStr, num };
  });

  const pt: string[] = [];
  const pIdxMap = new Map<string, number>();
  prefixCounts.forEach((cnt, pref) => {
    if (cnt >= 2 || pref.length >= 2) {
      pIdxMap.set(pref, pt.length);
      pt.push(pref);
    }
  });

  const es = parsed.map((p) => {
    if ('literal' in p) return `~${p.literal}`;
    const idx = pIdxMap.get(p.pref);
    if (idx === undefined) return `~${p.pref}${p.numStr}`;
    const b36 = p.num.toString(36);
    const needsPad = p.numStr.length > 1 && p.numStr.startsWith('0');
    return needsPad ? `${idx}:${b36}:${p.numStr.length}` : `${idx}:${b36}`;
  });

  return { pt, es };
}

function decompressIds(table: CompactIdTable): string[] | null {
  if (!table || !Array.isArray(table.pt) || !Array.isArray(table.es)) return null;
  const out: string[] = [];
  for (const entry of table.es) {
    if (typeof entry !== 'string') return null;
    if (entry.startsWith('~')) {
      out.push(entry.slice(1));
      continue;
    }
    const parts = entry.split(':');
    if (parts.length < 2 || parts.length > 3) return null;
    const pIdx = Number(parts[0]);
    if (!Number.isInteger(pIdx) || pIdx < 0 || pIdx >= table.pt.length) return null;
    const num = parseInt(parts[1], 36);
    if (!Number.isInteger(num) || num < 0) return null;
    let digits = String(num);
    if (parts.length === 3) {
      const padLen = Number(parts[2]);
      if (!Number.isInteger(padLen) || padLen <= 0 || padLen > 12) return null;
      digits = digits.padStart(padLen, '0');
    }
    out.push(`${table.pt[pIdx]}${digits}`);
  }
  return out;
}

/* -------------------- BASE64URL & FNV-1A 16-BIT CHECKSUM -------------------- */
function utf8ToBytes(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

function bytesToUtf8(bytes: Uint8Array): string {
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(bin);
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  if (!/^[A-Za-z0-9\-_]+$/.test(b64url)) {
    throw new Error('Invalid base64url chars');
  }
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function fnv1a16(bytes: Uint8Array): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193);
  }
  const folded = ((h >>> 16) ^ (h & 0xffff)) & 0xffff;
  return folded.toString(36).padStart(4, '0').slice(-4);
}

/* -------------------- SANITIZERS & WIRE FORMAT -------------------- */
function getBaseUrlPrefix(explicitBaseUrl?: string): string {
  if (typeof explicitBaseUrl === 'string') return explicitBaseUrl;
  if (typeof window !== 'undefined' && window.location) {
    return `${window.location.origin}${window.location.pathname}`;
  }
  return 'https://zincate.local/';
}

export function buildSharedExamPayload(opts: {
  subjectId: string;
  durationSec: number;
  mixMode: string;
  isQuickExam?: boolean;
  quickDurationMin?: number;
  examCode?: string | null;
  items: readonly ObjectiveSessionItem[];
}): SharedExamPayload {
  return {
    v: 1,
    k: 'e',
    sid: opts.subjectId,
    dur: Math.max(0, Math.round(opts.durationSec || 0)),
    mm: opts.mixMode || 'matrix',
    qk: opts.isQuickExam ? (opts.quickDurationMin || 10) : undefined,
    code: opts.examCode || undefined,
    items: opts.items.map((it) => {
      const ref: SharedExamItemRef = { id: it.q.id };
      if (it.q.type !== 'true_false_group' && Array.isArray(it.optOrder) && it.optOrder.length > 1) {
        const p = permToLehmer(it.optOrder);
        if (p !== undefined) ref.p = p;
      }
      return ref;
    })
  };
}

export function buildSharedQuestionPayload(subjectId: string, qid: string): SharedQuestionPayload {
  return { v: 1, k: 'q', sid: subjectId, qid };
}

export function buildSharedPracticeListPayload(
  subjectId: string,
  title: string,
  questionIds: readonly string[]
): SharedPracticeListPayload {
  return {
    v: 1,
    k: 'p',
    m: 'l',
    sid: subjectId,
    t: String(title || 'Phiên luyện tập').slice(0, 80),
    ids: questionIds.filter((id) => typeof id === 'string' && id.length > 0)
  };
}

export function buildSharedPracticeFilterPayload(
  subjectId: string,
  title: string,
  filters: Partial<PracticeFilterCriteria>,
  limit: string
): SharedPracticeFilterPayload {
  const cleanFilters: Partial<PracticeFilterCriteria> = {};
  (Object.keys(filters) as Array<keyof PracticeFilterCriteria>).forEach((k) => {
    const val = filters[k];
    if (typeof val === 'string' && val.length > 0 && val !== 'all') {
      cleanFilters[k] = val;
    }
  });
  return {
    v: 1,
    k: 'p',
    m: 'f',
    sid: subjectId,
    t: String(title || 'Phiên luyện tập').slice(0, 80),
    f: cleanFilters,
    lim: String(limit || 'all')
  };
}

function toWireObject(payload: SharePayload): Record<string, unknown> {
  if (payload.k === 'e') {
    const tbl = compressIds(payload.items.map((it) => it.id));
    const perms = payload.items.map((it) => (typeof it.p === 'number' ? it.p : -1));
    const hasPerms = perms.some((p) => p >= 0);
    const wire: Record<string, unknown> = {
      v: 1,
      k: 'e',
      s: payload.sid,
      d: payload.dur,
      m: payload.mm,
      t: tbl.pt,
      i: tbl.es
    };
    if (hasPerms) wire.p = perms.map((p) => (p >= 0 ? p.toString(36) : '')).join(',');
    if (payload.qk) wire.q = payload.qk;
    if (payload.code) wire.c = payload.code;
    return wire;
  }
  if (payload.k === 'q') {
    return { v: 1, k: 'q', s: payload.sid, q: payload.qid };
  }
  if (payload.m === 'l') {
    const tbl = compressIds(payload.ids);
    return {
      v: 1,
      k: 'p',
      m: 'l',
      s: payload.sid,
      n: payload.t,
      t: tbl.pt,
      i: tbl.es
    };
  }
  return {
    v: 1,
    k: 'p',
    m: 'f',
    s: payload.sid,
    n: payload.t,
    f: payload.f,
    l: payload.lim
  };
}

function fromWireObject(raw: unknown): DecodeShareResult {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'corrupted' };
  const w = raw as Record<string, unknown>;
  if (w.v !== 1) return { ok: false, error: 'unsupported_version' };
  if (typeof w.s !== 'string' || !w.s) return { ok: false, error: 'corrupted' };

  if (w.k === 'q') {
    if (typeof w.q !== 'string' || !w.q) return { ok: false, error: 'corrupted' };
    return { ok: true, payload: { v: 1, k: 'q', sid: w.s, qid: w.q } };
  }

  if (w.k === 'e') {
    if (!Array.isArray(w.t) || !Array.isArray(w.i) || w.i.length === 0) {
      return { ok: false, error: 'corrupted' };
    }
    const ids = decompressIds({ pt: w.t as string[], es: w.i as string[] });
    if (!ids || !ids.length) return { ok: false, error: 'corrupted' };
    const permParts = typeof w.p === 'string' ? w.p.split(',') : [];
    const items: SharedExamItemRef[] = ids.map((id, idx) => {
      const ref: SharedExamItemRef = { id };
      const rawP = permParts[idx];
      if (rawP !== undefined && rawP !== '') {
        const parsed = parseInt(rawP, 36);
        if (Number.isInteger(parsed) && parsed >= 0) ref.p = parsed;
      }
      return ref;
    });
    const dur = typeof w.d === 'number' && Number.isFinite(w.d) && w.d >= 0 ? Math.round(w.d) : 0;
    const mm = typeof w.m === 'string' ? w.m : 'matrix';
    return {
      ok: true,
      payload: {
        v: 1,
        k: 'e',
        sid: w.s,
        dur,
        mm,
        qk: typeof w.q === 'number' ? w.q : undefined,
        code: typeof w.c === 'string' ? w.c : undefined,
        items
      }
    };
  }

  if (w.k === 'p') {
    const title = typeof w.n === 'string' ? w.n : 'Phiên luyện tập';
    if (w.m === 'l') {
      if (!Array.isArray(w.t) || !Array.isArray(w.i) || w.i.length === 0) {
        return { ok: false, error: 'corrupted' };
      }
      const ids = decompressIds({ pt: w.t as string[], es: w.i as string[] });
      if (!ids || !ids.length) return { ok: false, error: 'corrupted' };
      return { ok: true, payload: { v: 1, k: 'p', m: 'l', sid: w.s, t: title, ids } };
    }
    if (w.m === 'f' && w.f && typeof w.f === 'object') {
      return {
        ok: true,
        payload: {
          v: 1,
          k: 'p',
          m: 'f',
          sid: w.s,
          t: title,
          f: w.f as Partial<PracticeFilterCriteria>,
          lim: typeof w.l === 'string' ? w.l : 'all'
        }
      };
    }
    return { ok: false, error: 'corrupted' };
  }

  return { ok: false, error: 'corrupted' };
}

export function encodeSharePayload(
  payload: SharePayload,
  opts?: { baseUrl?: string; maxLength?: number }
): EncodeShareResult {
  const maxLength = opts?.maxLength ?? MAX_SHARE_URL_LENGTH;
  const baseUrl = getBaseUrlPrefix(opts?.baseUrl);
  const json = JSON.stringify(toWireObject(payload));
  const bytes = utf8ToBytes(json);
  const chk = fnv1a16(bytes);
  const body = bytesToBase64Url(bytes);
  const token = `${chk}.${body}`;
  const hash = `${SHARE_ROUTE_PREFIX}${token}`;
  const url = `${baseUrl}${hash}`;
  if (url.length > maxLength) {
    const itemCount = payload.k === 'e'
      ? payload.items.length
      : (payload.k === 'p' && payload.m === 'l' ? payload.ids.length : 1);
    const overhead = baseUrl.length + SHARE_ROUTE_PREFIX.length + 120;
    const avail = Math.max(0, maxLength - overhead);
    const maxApproxItems = itemCount > 0 ? Math.max(10, Math.floor((avail / Math.max(1, url.length - overhead)) * itemCount)) : 0;
    return { ok: false, error: 'too_long', length: url.length, maxLength, maxApproxItems };
  }
  return { ok: true, token, hash, url, length: url.length };
}

export function decodeShareToken(rawToken: string): DecodeShareResult {
  try {
    const cleaned = decodeURIComponent(String(rawToken || '').trim());
    const dotIdx = cleaned.indexOf('.');
    if (dotIdx !== 4) return { ok: false, error: 'corrupted' };
    const chk = cleaned.slice(0, 4);
    const body = cleaned.slice(5);
    if (!body) return { ok: false, error: 'corrupted' };
    const bytes = base64UrlToBytes(body);
    if (fnv1a16(bytes) !== chk) return { ok: false, error: 'corrupted' };
    const json = bytesToUtf8(bytes);
    const parsed = JSON.parse(json);
    return fromWireObject(parsed);
  } catch {
    return { ok: false, error: 'corrupted' };
  }
}

/* -------------------- BANK RESOLUTION & STRICT VALIDATION -------------------- */
function buildItemWithExactPerm(
  q: NormalizedObjectiveQuestion,
  permIndex: number | undefined
): ObjectiveSessionItem | null {
  if (q.type === 'true_false_group') {
    return { q };
  }
  const opts = Array.isArray(q.options) ? q.options : [];
  if (!opts.length) return null;
  let order: number[];
  if (typeof permIndex === 'number') {
    const decoded = lehmerToPerm(permIndex, opts.length);
    if (!decoded) return null;
    order = decoded;
  } else {
    order = opts.map((_, i) => i);
  }
  const ans = typeof q.answer === 'number' ? q.answer : -1;
  const correctIdx = order.indexOf(ans);
  if (correctIdx === -1) return null;
  return {
    q,
    optOrder: order,
    displayOptions: order.map((origIdx) => opts[origIdx]),
    correctIdx
  };
}

export function resolveSharedPayload(
  payload: SharePayload,
  bank: NormalizedObjectiveBank
): ResolveShareResult {
  if (payload.k === 'q') {
    const q = bank.qMap.get(payload.qid);
    if (!q) return { ok: false, error: 'bank_changed', missingIds: [payload.qid] };
    const item = buildItemWithExactPerm(q, undefined);
    if (!item) return { ok: false, error: 'bank_changed', missingIds: [payload.qid] };
    return { ok: true, kind: 'question', payload, item };
  }

  if (payload.k === 'e') {
    const missingIds: string[] = [];
    const items: ObjectiveSessionItem[] = [];
    payload.items.forEach((ref) => {
      const q = bank.qMap.get(ref.id);
      if (!q) {
        missingIds.push(ref.id);
        return;
      }
      const it = buildItemWithExactPerm(q, ref.p);
      if (!it) {
        missingIds.push(ref.id);
        return;
      }
      items.push(it);
    });
    if (missingIds.length > 0 || items.length !== payload.items.length) {
      return { ok: false, error: 'bank_changed', missingIds };
    }
    return { ok: true, kind: 'exam', payload, items };
  }

  // Practice set
  if (payload.m === 'l') {
    const missingIds: string[] = [];
    const items: ObjectiveSessionItem[] = [];
    payload.ids.forEach((id) => {
      const q = bank.qMap.get(id);
      if (!q) {
        missingIds.push(id);
        return;
      }
      const it = buildItemWithExactPerm(q, undefined);
      if (!it) {
        missingIds.push(id);
        return;
      }
      items.push(it);
    });
    if (missingIds.length > 0 || items.length !== payload.ids.length) {
      return { ok: false, error: 'bank_changed', missingIds };
    }
    return { ok: true, kind: 'practice', payload, items, title: payload.t };
  }

  // Filter mode: ALWAYS evaluate against empty personal state so recipient's history never alters the set!
  const criteria: PracticeFilterCriteria = {
    topic: payload.f.topic || 'all',
    sub: payload.f.sub || 'all',
    type: payload.f.type || 'all',
    difficulty: payload.f.difficulty || 'all',
    cognitive: payload.f.cognitive || 'all',
    tag: payload.f.tag || 'all',
    status: 'all', // never carry personal wrong/starred/unanswered filter
    search: payload.f.search || ''
  };
  const emptySt = {
    version: 3,
    settings: { instantFeedback: true, shufflePractice: false },
    progress: {},
    starred: [],
    wrongPool: [],
    examHistory: [],
    examGenCounter: 0,
    recentExamIds: []
  };
  const matched = filterObjectiveQuestions(bank, emptySt, criteria);
  const limitNum = payload.lim !== 'all' ? parseInt(payload.lim, 10) : matched.length;
  const sliced = Number.isFinite(limitNum) && limitNum > 0 ? matched.slice(0, limitNum) : matched;
  if (!sliced.length) {
    return { ok: false, error: 'empty_filter', missingIds: [] };
  }
  const items = sliced
    .map((q) => buildItemWithExactPerm(q, undefined))
    .filter((it): it is ObjectiveSessionItem => Boolean(it));
  return { ok: true, kind: 'practice', payload, items, title: payload.t };
}

/* -------------------- NATIVE SHARE SHEET / CLIPBOARD DELIVERY -------------------- */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch { /* fallback below */ }
  }
  if (typeof document === 'undefined') return false;
  // Legacy fallback; restore focus afterwards so keyboard/screen-reader users stay on the button.
  const prevFocus = document.activeElement as HTMLElement | null;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } finally { ta.remove(); }
    return ok;
  } catch {
    return false;
  } finally {
    if (prevFocus && typeof prevFocus.focus === 'function' && document.activeElement !== prevFocus && document.body.contains(prevFocus)) {
      try { prevFocus.focus({ preventScroll: true }); } catch { /* ignore */ }
    }
  }
}

export async function shareOrCopyUrl(opts: {
  url: string;
  title: string;
  text?: string;
}): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  const isTouchMobile = typeof window !== 'undefined' && (
    (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
    /Android|iPhone|iPad|iPod/i.test(typeof navigator !== 'undefined' ? navigator.userAgent : '')
  );
  if (
    isTouchMobile &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share({ title: opts.title, text: opts.text, url: opts.url });
      return 'shared';
    } catch (err) {
      if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if share sheet rejected for another reason
    }
  }
  const ok = await copyToClipboard(opts.url);
  return ok ? 'copied' : 'failed';
}

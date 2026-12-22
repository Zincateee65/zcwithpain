/* ==========================================================================
   Zincate Randomness, PRNG Seed & Sampling Utilities
   ========================================================================== */
(function () {
  'use strict';

  let runtimeSeedSeq = 0;

  function createFreshSeed(bumpExamCounter = false) {
    const S = window.Zincate && window.Zincate.State;
    const storage = window.Zincate && window.Zincate.Services && window.Zincate.Services.storage;

    let c0 = 0;
    let c1 = 0;
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint32Array(2);
      crypto.getRandomValues(buf);
      c0 = buf[0] >>> 0;
      c1 = buf[1] >>> 0;
    } else {
      c0 = Math.floor(Math.random() * 0x100000000) >>> 0;
      c1 = Math.floor(Math.random() * 0x100000000) >>> 0;
    }

    const nowMs = Date.now();
    const nowLo = nowMs >>> 0;
    const nowHi = Math.floor(nowMs / 0x100000000) >>> 0;
    const perfUs = (typeof performance !== 'undefined' && typeof performance.now === 'function')
      ? (Math.round(performance.now() * 1000) >>> 0)
      : 0;
    runtimeSeedSeq = (runtimeSeedSeq + 1) >>> 0;

    if (bumpExamCounter && S && S.activeSubjectId && !S.isPreviewMode) {
      S.subjectState.examGenCounter = (Number.isInteger(S.subjectState.examGenCounter) ? S.subjectState.examGenCounter : 0) + 1;
      if (storage && typeof storage.saveSubjectState === 'function') {
        storage.saveSubjectState(S.activeSubjectId, S.subjectState);
      }
    }
    const counter = (S && S.subjectState && Number.isInteger(S.subjectState.examGenCounter) ? S.subjectState.examGenCounter : 0) >>> 0;

    let h = (c0 ^ 0x9e3779b1) >>> 0;
    const words = [c1, nowLo, nowHi, perfUs, runtimeSeedSeq, counter];
    for (let i = 0; i < words.length; i++) {
      h = Math.imul(h ^ words[i], 0x85ebca6b) >>> 0;
      h ^= h >>> 13;
    }
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return h || 1;
  }

  function mulberry32(seed) {
    let a = (Number(seed) >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng = Math.random) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickRandom(arr, rng = Math.random) {
    if (!Array.isArray(arr) || !arr.length) return null;
    const rand = typeof rng === 'function' ? rng : Math.random;
    return arr[Math.floor(rand() * arr.length)];
  }

  function weightedOrder(items, getWeight, rng = Math.random) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    if (!Array.isArray(items) || items.length <= 1) return Array.isArray(items) ? items.slice() : [];
    const keyed = items.map((item) => {
      const w = Math.max(1e-6, Number(getWeight(item)) || 1e-6);
      const u = Math.max(1e-12, rand());
      return { item, key: Math.log(u) / w };
    });
    keyed.sort((a, b) => b.key - a.key);
    return keyed.map((entry) => entry.item);
  }

  function weightedSampleWithoutReplacement(items, count, getWeight, rng = Math.random) {
    if (count <= 0 || !Array.isArray(items) || !items.length) return [];
    return weightedOrder(items, getWeight, rng).slice(0, count);
  }

  function buildSessionItem(q, shouldShuffleOptions, rng = Math.random) {
    if (q.type === 'true_false_group') {
      return { q };
    }
    const order = shouldShuffleOptions ? shuffle([0, 1, 2, 3], rng) : [0, 1, 2, 3];
    const correctIdx = order.indexOf(q.answer);
    return {
      q,
      optOrder: order,
      displayOptions: order.map((origIdx) => q.options[origIdx]),
      correctIdx: correctIdx === -1 ? q.answer : correctIdx
    };
  }

  window.Zincate.register('Utils.random', {
    createFreshSeed,
    mulberry32,
    shuffle,
    pickRandom,
    weightedOrder,
    weightedSampleWithoutReplacement,
    buildSessionItem
  });
})();

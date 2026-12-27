/*
 * Zincate Atmo browser benchmark helper.
 * Not loaded by index.html. Paste this file into DevTools Console (or save as a
 * DevTools Snippet), then run:
 *   ZINCATE_ATMO_BENCHMARK.run({ warmupMs: 5000, durationMs: 30000 });
 * Run separately for Light/Dark and Desktop/Mobile viewport configurations.
 */
(function (global) {
  'use strict';

  function percentile(values, p) {
    if (!values.length) return 0;
    var sorted = values.slice().sort(function (a, b) { return a - b; });
    var index = Math.max(0, Math.min(sorted.length - 1, Math.ceil(p * sorted.length) - 1));
    return sorted[index];
  }

  function mean(values) {
    if (!values.length) return 0;
    var sum = 0;
    for (var i = 0; i < values.length; i++) sum += values[i];
    return sum / values.length;
  }

  function uniqueValues(rows, key) {
    var seen = {};
    for (var i = 0; i < rows.length; i++) seen[String(rows[i][key])] = true;
    return Object.keys(seen);
  }

  function run(options) {
    options = options || {};
    var warmupMs = Math.max(0, Number(options.warmupMs) || 5000);
    var durationMs = Math.max(1000, Number(options.durationMs) || 30000);
    var intervalMs = Math.max(100, Number(options.intervalMs) || 250);
    var api = global.ZINCATE_ATMOSPHERE;

    if (!api || typeof api.getAmbientMetrics !== 'function') {
      return Promise.reject(new Error('ZINCATE_ATMOSPHERE.getAmbientMetrics() is unavailable.'));
    }

    return new Promise(function (resolve) {
      var start = performance.now();
      var samples = [];
      var intervalId = global.setInterval(function () {
        var elapsed = performance.now() - start;
        if (elapsed < warmupMs) return;

        var m = api.getAmbientMetrics();
        if (m) {
          samples.push({
            avgFrameMs: Number(m.avgFrameMs) || 0,
            p50FrameMs: Number(m.p50FrameMs) || 0,
            p95FrameMs: Number(m.p95FrameMs) || 0,
            qualityTier: m.qualityTier,
            dpr: m.dpr,
            activeLoops: m.activeLoops,
            particleCount: m.particleCount,
            theme: m.theme,
            mode: m.mode,
            profile: m.profile,
            pausedReason: m.pausedReason
          });
        }

        if (elapsed >= warmupMs + durationMs) {
          global.clearInterval(intervalId);
          var avgValues = samples.map(function (x) { return x.avgFrameMs; });
          var p50Values = samples.map(function (x) { return x.p50FrameMs; });
          var p95Values = samples.map(function (x) { return x.p95FrameMs; });
          var last = samples.length ? samples[samples.length - 1] : {};
          var result = {
            theme: last.theme || document.documentElement.getAttribute('data-theme') || 'unknown',
            mode: last.mode || 'unknown',
            profile: last.profile || 'unknown',
            viewport: global.innerWidth + 'x' + global.innerHeight,
            warmupMs: warmupMs,
            measuredMs: durationMs,
            sampleIntervalMs: intervalMs,
            sampleCount: samples.length,
            avgFrameMs: Number(mean(avgValues).toFixed(2)),
            p50FrameMs: Number(percentile(p50Values, 0.50).toFixed(2)),
            p95FrameMs: Number(percentile(p95Values, 0.95).toFixed(2)),
            qualityTiers: uniqueValues(samples, 'qualityTier'),
            dprs: uniqueValues(samples, 'dpr'),
            activeLoopStates: uniqueValues(samples, 'activeLoops'),
            particleCountRange: samples.length ? [
              Math.min.apply(null, samples.map(function (x) { return x.particleCount; })),
              Math.max.apply(null, samples.map(function (x) { return x.particleCount; }))
            ] : [],
            pausedSamples: samples.filter(function (x) { return Boolean(x.pausedReason); }).length
          };
          global.console.log('Zincate Atmo 30s benchmark (rolling 60-frame windows)', result);
          global.console.table([result]);
          resolve(result);
        }
      }, intervalMs);
    });
  }

  global.ZINCATE_ATMO_BENCHMARK = { run: run };
})(window);

/* ==========================================================================
   Zincate Namespace Registry
   Centralized Classic-Script namespace (works on both file:// and GitHub Pages).
   Zero bundler, zero ES Modules, zero fetch().
   ========================================================================== */
(function (global) {
  'use strict';

  const Z = global.Zincate = global.Zincate || {};

  Z.Config = Z.Config || {};
  Z.Utils = Z.Utils || {};
  Z.Services = Z.Services || {};
  Z.State = Z.State || {};
  Z.Core = Z.Core || {};
  Z.Components = Z.Components || {};
  Z.Features = Z.Features || {};
  Z.Effects = Z.Effects || {};

  Z.register = function register(dotPath, api) {
    const parts = String(dotPath || '').split('.').filter(Boolean);
    if (!parts.length) return api;
    let cur = Z;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = parts[i];
      if (!cur[k] || typeof cur[k] !== 'object') cur[k] = {};
      cur = cur[k];
    }
    const last = parts[parts.length - 1];
    if (cur[last] && typeof cur[last] === 'object' && api && typeof api === 'object') {
      Object.assign(cur[last], api);
    } else {
      cur[last] = api;
    }
    return cur[last];
  };
})(typeof window !== 'undefined' ? window : globalThis);

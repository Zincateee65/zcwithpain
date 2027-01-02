import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

// Allow Node 24 native TS test runner to resolve Vite-style extensionless relative imports
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL &&
      !specifier.endsWith('.ts') &&
      !specifier.endsWith('.js') &&
      !specifier.endsWith('.json')
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const tsCandidate = path.resolve(parentDir, `${specifier}.ts`);
      if (existsSync(tsCandidate)) {
        return { url: pathToFileURL(tsCandidate).href, shortCircuit: true };
      }
      const jsCandidate = path.resolve(parentDir, `${specifier}.js`);
      if (existsSync(jsCandidate)) {
        return { url: pathToFileURL(jsCandidate).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  }
});

export function installMockBrowserEnv() {
  const store = new Map<string, string>();
  let quotaLimit: number | null = null;

  const mockStorage = {
    get length() {
      return store.size;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    getItem(k: string) {
      return store.has(k) ? store.get(k)! : null;
    },
    setItem(k: string, v: string) {
      if (quotaLimit !== null && store.size >= quotaLimit && !store.has(k)) {
        const err = new Error('QuotaExceededError') as Error & { name: string; code: number };
        err.name = 'QuotaExceededError';
        err.code = 22;
        throw err;
      }
      store.set(k, String(v));
    },
    removeItem(k: string) {
      store.delete(k);
    },
    clear() {
      store.clear();
    }
  };

  const mockWindow: Record<string, unknown> = {
    localStorage: mockStorage,
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    Zincate: {
      State: {
        globalSettings: { theme: 'light', fontScale: 1, readingLayout: 'split' },
        currentRouteView: 'dashboard',
        activeSubjectId: null,
        activeSubject: null,
        isPreviewMode: false,
        defaultGlobalSettings: () => ({ theme: 'light', fontScale: 1, readingLayout: 'split' }),
        defaultSubjectState: () => ({
          version: 3,
          settings: { instantFeedback: true, shufflePractice: true },
          progress: {},
          starred: [],
          wrongPool: [],
          examHistory: [],
          examGenCounter: 0,
          recentExamIds: []
        }),
        resetRuntimeSessions: () => {}
      },
      register: () => ({})
    }
  };

  Object.defineProperty(globalThis, 'window', { value: mockWindow, configurable: true, writable: true });
  Object.defineProperty(globalThis, 'localStorage', { value: mockStorage, configurable: true, writable: true });

  return {
    store,
    setQuotaLimit(limit: number | null) {
      quotaLimit = limit;
    }
  };
}

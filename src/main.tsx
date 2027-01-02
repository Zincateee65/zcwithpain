/* ==========================================================================
   Zincate Study Suite — React + TypeScript Entry Point (Phase 3)
   ========================================================================== */
import React from 'react';
import ReactDOM from 'react-dom/client';

// Core Design System & Feature CSS Cascade (print.css imported LAST)
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/components/buttons.css';
import '../styles/components/tables.css';
import '../styles/components/modals.css';
import '../styles/components/question-card.css';
import '../styles/features/subjects.css';
import '../styles/features/practice.css';
import '../styles/features/exam.css';
import '../styles/features/essay.css';
import '../styles/features/math-proof.css';
import '../styles/responsive.css';
import '../styles/effects/motion.css';
import './themes/theme-gallery.css';
import './styles/phase3.css';
import './styles/quiz-workspace.css';
import './styles/print.css';

// Core Namespace, Config & Pure Utilities (used by services & theme packs)
import './core/namespace.js';
import './core/config.js';
import './utils/dom.js';
import './utils/format.js';
import './utils/random.js';

// Typed Services & Engine Registry
import './services/data-service.ts';
import './services/storage-service.ts';
import './services/pdf-export/print-runner.ts';
import './core/engine-registry.ts';
import './effects/motion/motion.js';

// React App Shell
import { App } from './app/App';

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  window.location.protocol !== 'file:'
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Service Worker unavailable (e.g., restricted origin) — Cache Storage fallback still active
    });
  });
}

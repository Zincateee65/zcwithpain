// Zincate Study Suite — Vite Entry Point (Phase 2)
// Exact CSS cascade order (styles/main.css removed as dead code)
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
import '../styles/effects/seasonal-xmas.css';
import '../styles/effects/seasonal-xmas-motion.css';
import '../styles/effects/atmosphere-base.css';
import '../styles/effects/atmosphere-motion.css';
import '../styles/effects/motion.css';

// Core Namespace, Config & State
import './core/namespace.js';
import './core/config.js';
import './core/state.js';

// Shared Utilities
import './utils/dom.js';
import './utils/format.js';
import './utils/random.js';
import './utils/rich-text.js';

// Typed Services (JSON fetch catalog/banks, zincate_v3 storage, modular PDF export)
import './services/data-service.ts';
import './services/storage-service.ts';
import './services/pdf-export/print-runner.ts';

// Reusable UI Components
import './components/toast.js';
import './components/modal.js';
import './components/palette.js';
import './components/question-card.js';

// Motion Engine
import './effects/motion/motion.js';

// Specialized Subject Engines
import './features/essay/essay-engine.js';
import './features/math-proof/math-proof-engine.js';

// SubjectEngine Plugin Registry (registers objective / essay / math-proof)
import './core/engine-registry.ts';

// Core Feature Modules
import './features/subjects/subject-list.js';
import './features/subjects/subject-dashboard.js';
import './features/practice/practice-engine.js';
import './features/practice/practice-ui.js';
import './features/exam/exam-engine.js';
import './features/exam/exam-ui.js';
import './features/review/review-ui.js';
import './features/preview/preview-ui.js';

// Router & Application Bootstrap
import './core/router.js';
import './core/app.js';

// Atmosphere Effects
import './effects/atmosphere/atmo-config.js';
import './effects/atmosphere/atmo-scenes.js';
import './effects/atmosphere/atmo-background.js';
import './effects/atmosphere/atmo-rain-renderer.js';
import './effects/atmosphere/atmo-glass-renderer.js';
import './effects/atmosphere/atmo-sky-renderer.js';
import './effects/atmosphere/atmo-canvas.js';
import './effects/atmosphere/atmo-route-transition.js';
import './effects/atmosphere/atmo-transition.js';
import './effects/atmosphere/atmo-widgets.js';
import './effects/atmosphere/index.js';

// Seasonal Christmas Edition
import './effects/seasonal/xmas-config.js';
import './effects/seasonal/xmas-scenes.js';
import './effects/seasonal/santa-avalanche.js';
import './effects/seasonal/avalanche.js';
import './effects/seasonal/snowfall.js';
import './effects/seasonal/confetti.js';
import './effects/seasonal/xmas-widgets.js';
import './effects/seasonal/index.js';

// Unified Theme Pack Manager
import './effects/theme-manager.js';

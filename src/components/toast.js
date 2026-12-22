/* ==========================================================================
   Zincate Toast Notification Component
   ========================================================================== */
(function () {
  'use strict';

  const { $, el } = window.Zincate.Utils.dom;

  function showToast(msg) {
    const container = $('toastContainer');
    if (!container) return;
    const toast = el('div', 'toast', msg);
    container.appendChild(toast);
    const motion = window.ZINCATE_MOTION;
    if (motion && !motion.prefersReducedMotion()) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => toast.classList.add('is-visible'));
      });
    } else {
      toast.classList.add('is-visible');
    }
    setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  window.Zincate.register('Components.toast', {
    showToast
  });

})();

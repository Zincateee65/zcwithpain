/* ==========================================================================
   Zincate Toast Container
   ========================================================================== */
import React from 'react';

export interface ToastItem {
  id: number;
  message: string;
  tone?: 'default' | 'info' | 'success' | 'danger' | 'warning' | string;
  /** Dedupe key: a new toast with the same key replaces the previous one. */
  key?: string;
}

export const ToastContainer: React.FC<{ toasts: ToastItem[] }> = ({ toasts }) => (
  <div className="toast-container" id="toastContainer" aria-live="polite">
    {toasts.map((t) => (
      <div
        key={t.id}
        className={`toast${t.tone && t.tone !== 'default' ? ` toast-${t.tone}` : ''}`}
        role="status"
      >
        {t.message}
      </div>
    ))}
  </div>
);

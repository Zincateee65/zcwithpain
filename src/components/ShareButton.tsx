/* ==========================================================================
   Zincate ShareButton — one shared control for every "share link" button
   (exam, single question, practice set).

   Behaviour
   - Desktop: copies the link. Mobile (coarse pointer + Web Share API): opens
     the native share sheet; dismissing the sheet is silent.
   - Success only when the operation really succeeded: the icon of THIS button
     turns into a tick (text buttons also read "Đã sao chép"/"Đã chia sẻ")
     for 3s, and a single deduped toast is shown.
   - Clicking again during the 3s window restarts the timer (no stacked toasts).
   - Copy failure: error toast + a dialog with the link in a read-only field
     (pre-selected) so the user can copy it manually.
   - Timers are cleared on unmount; async results after unmount are ignored.
   - No layout shift: all label variants share one grid cell, so the button
     always reserves the width of the widest label.
   ========================================================================== */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '../app/AppContext';
import { Modal } from './Modal';
import { buildSharedQuestionPayload, copyToClipboard, encodeSharePayload, shareOrCopyUrl } from '../services/share-codec';

export interface ShareLinkRequest {
  url: string;
  title: string;
  text?: string;
}

/** `{ error }` → warning toast (e.g. payload too large); `null` → do nothing. */
export type ShareLinkResult = ShareLinkRequest | { error: string } | null;

/** Shared builder for the single-question share link (exam, practice, review). */
export function buildQuestionShareLink(
  subject: { id: string; code: string; title: string },
  qid: string
): ShareLinkResult {
  const enc = encodeSharePayload(buildSharedQuestionPayload(subject.id, qid));
  if (!enc.ok) return { error: 'Không thể tạo liên kết cho câu hỏi này.' };
  return {
    url: enc.url,
    title: `Câu hỏi ${subject.code} · ${qid}`,
    text: `Thử sức với câu hỏi ${qid} môn ${subject.title}!`
  };
}

export const SHARE_FEEDBACK_MS = 3000;
const TOAST_KEY = 'share-feedback';
const MSG_COPIED = 'Đã sao chép liên kết';
const MSG_SHARED = 'Đã chia sẻ';
const MSG_FAILED = 'Không thể sao chép tự động. Hãy chép liên kết trong ô bên dưới.';

type DoneState = 'idle' | 'copied' | 'shared';

export interface ShareButtonProps {
  /** Builds the link synchronously (must stay sync so the share sheet keeps user activation). */
  getShareLink: () => ShareLinkResult;
  /** Visible text. Omit for an icon-only button (only the icon becomes a tick). */
  label?: React.ReactNode;
  /** Accessible name for icon-only buttons (idle state). */
  ariaLabel?: string;
  title?: string;
  className?: string;
  id?: string;
  disabled?: boolean;
  iconSize?: number;
}

const ShareIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const CheckIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg className="share-btn-check" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

let fallbackSeq = 0;

export const ShareButton: React.FC<ShareButtonProps> = ({
  getShareLink,
  label,
  ariaLabel,
  title,
  className = 'btn btn-outline',
  id,
  disabled,
  iconSize = 15
}) => {
  const { showToast } = useApp();
  const [done, setDone] = useState<DoneState>('idle');
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dialogIds] = useState(() => {
    fallbackSeq += 1;
    return { modal: `shareFallbackModal${fallbackSeq}`, title: `shareFallbackTitle${fallbackSeq}`, input: `shareFallbackInput${fallbackSeq}` };
  });

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      timerRef.current = null;
    };
  }, []);

  const markDone = useCallback((state: Exclude<DoneState, 'idle'>) => {
    if (!mountedRef.current) return;
    if (timerRef.current != null) window.clearTimeout(timerRef.current);
    setDone(state);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (mountedRef.current) setDone('idle');
    }, SHARE_FEEDBACK_MS);
    showToast(state === 'copied' ? MSG_COPIED : MSG_SHARED, 'success', { key: TOAST_KEY });
  }, [showToast]);

  const handleClick = useCallback(async () => {
    if (busyRef.current) return; // share sheet already open / copy in flight
    const req = getShareLink();
    if (!req) return;
    if ('error' in req) {
      showToast(req.error, 'warning', { key: TOAST_KEY });
      return;
    }
    busyRef.current = true;
    try {
      const outcome = await shareOrCopyUrl(req);
      if (!mountedRef.current) return;
      if (outcome === 'copied') markDone('copied');
      else if (outcome === 'shared') markDone('shared');
      else if (outcome === 'failed') {
        showToast(MSG_FAILED, 'danger', { key: TOAST_KEY });
        setFallbackUrl(req.url);
      }
      // 'cancelled' (user dismissed share sheet): intentionally silent.
    } finally {
      busyRef.current = false;
    }
  }, [getShareLink, markDone, showToast]);

  const closeFallback = useCallback(() => setFallbackUrl(null), []);

  // Pre-select the link once the dialog has run its own initial focus.
  useEffect(() => {
    if (!fallbackUrl) return;
    const t = window.setTimeout(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      el.select();
    }, 60);
    return () => window.clearTimeout(t);
  }, [fallbackUrl]);

  const retryCopy = useCallback(async () => {
    if (!fallbackUrl) return;
    inputRef.current?.select();
    const ok = await copyToClipboard(fallbackUrl);
    if (!mountedRef.current) return;
    if (ok) {
      setFallbackUrl(null);
      markDone('copied');
    } else {
      showToast('Vẫn không sao chép được. Hãy chọn liên kết và nhấn Ctrl+C (hoặc giữ để sao chép).', 'danger', { key: TOAST_KEY });
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [fallbackUrl, markDone, showToast]);

  const iconOnly = label == null;
  const doneText = done === 'shared' ? MSG_SHARED : 'Đã sao chép';
  const btnAria = iconOnly
    ? (done === 'idle' ? (ariaLabel || 'Chia sẻ liên kết') : (done === 'shared' ? MSG_SHARED : MSG_COPIED))
    : undefined;
  const btnTitle = done === 'idle' ? title : (done === 'shared' ? MSG_SHARED : MSG_COPIED);

  return (
    <>
      <button
        type="button"
        id={id}
        className={`${className} share-btn${iconOnly ? ' share-btn-icon-only' : ''}${done !== 'idle' ? ' is-share-done' : ''}`}
        data-share-state={done}
        aria-label={btnAria}
        title={btnTitle}
        disabled={disabled}
        onClick={() => void handleClick()}
      >
        <span className="share-btn-icon" aria-hidden="true">
          {done === 'idle' ? <ShareIcon size={iconSize} /> : <CheckIcon size={iconSize} />}
        </span>
        {!iconOnly ? (
          <span className="share-btn-labels">
            <span className="share-btn-label" data-visible={done === 'idle'} aria-hidden={done !== 'idle'}>{label}</span>
            <span className="share-btn-label" data-visible={done === 'copied'} aria-hidden={done !== 'copied'}>Đã sao chép</span>
            <span className="share-btn-label" data-visible={done === 'shared'} aria-hidden={done !== 'shared'}>{MSG_SHARED}</span>
          </span>
        ) : null}
      </button>
      {fallbackUrl ? (
        <Modal
          id={dialogIds.modal}
          open
          titleId={dialogIds.title}
          title="Sao chép liên kết thủ công"
          cardClassName="modal-card-sm share-fallback-card"
          onClose={closeFallback}
          footer={(
            <>
              <button type="button" className="btn btn-ghost" onClick={closeFallback}>Đóng</button>
              <button type="button" className="btn btn-primary" onClick={() => void retryCopy()}>Thử sao chép lại</button>
            </>
          )}
        >
          <div className="field">
            <label htmlFor={dialogIds.input}>
              Trình duyệt không cho phép sao chép tự động. Hãy chọn và sao chép liên kết dưới đây:
            </label>
            <input
              ref={inputRef}
              id={dialogIds.input}
              className="text-input share-fallback-input"
              type="text"
              readOnly
              value={fallbackUrl}
              spellCheck={false}
              autoComplete="off"
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
            />
          </div>
        </Modal>
      ) : null}
    </>
  );
};

export default ShareButton;

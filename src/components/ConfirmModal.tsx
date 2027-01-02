/* ==========================================================================
   Zincate Confirmation Modal
   ========================================================================== */
import React from 'react';
import { Modal } from './Modal';
import { useApp } from '../app/AppContext';

export const ConfirmModal: React.FC = () => {
  const { confirmConfig, closeConfirmModal } = useApp();
  if (!confirmConfig) return null;

  return (
    <Modal
      id="appConfirmModal"
      open={Boolean(confirmConfig)}
      titleId="appConfirmTitle"
      title={confirmConfig.title}
      cardClassName="modal-card-sm"
      onClose={closeConfirmModal}
      footer={
        <>
          <button
            type="button"
            className="btn btn-secondary"
            id="btnAppConfirmCancel"
            onClick={closeConfirmModal}
          >
            {confirmConfig.cancelLabel || 'Hủy'}
          </button>
          {confirmConfig.secondaryAction ? (
            <button
              type="button"
              className="btn btn-outline"
              id="btnAppConfirmSecondary"
              onClick={() => {
                const fn = confirmConfig.secondaryAction!.onClick;
                closeConfirmModal();
                fn();
              }}
            >
              {confirmConfig.secondaryAction.label}
            </button>
          ) : null}
          <button
            type="button"
            className="btn btn-danger"
            id="btnAppConfirmOk"
            onClick={() => {
              const fn = confirmConfig.onConfirm;
              closeConfirmModal();
              fn();
            }}
          >
            {confirmConfig.confirmLabel || 'Xác nhận'}
          </button>
        </>
      }
    >
      <div>{confirmConfig.message}</div>
    </Modal>
  );
};

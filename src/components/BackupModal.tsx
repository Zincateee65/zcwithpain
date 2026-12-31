/* ==========================================================================
   Zincate Backup / Restore Modal (v3 JSON + legacy v2/v1 import)
   ========================================================================== */
import React, { useRef } from 'react';
import { Modal } from './Modal';
import { useApp } from '../app/AppContext';
import { exportProgressJson, importBackupObject } from '../services/storage-service';

export const BackupModal: React.FC = () => {
  const {
    backupOpen,
    closeBackupModal,
    activeSubject,
    showToast,
    openConfirmModal,
    resetActiveSubjectProgress,
    resetAllSubjectsProgress,
    bumpStateVersion
  } = useApp();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as Record<string, unknown>;
        const ok = importBackupObject(parsed);
        if (ok) {
          bumpStateVersion();
          showToast('Đã khôi phục tiến độ từ tệp sao lưu!');
          closeBackupModal();
        } else {
          showToast('Định dạng tệp sao lưu không hợp lệ.', 'danger');
        }
      } catch {
        showToast('Không thể đọc tệp JSON sao lưu.', 'danger');
      }
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <Modal
      id="backupModal"
      open={backupOpen}
      titleId="backupModalTitle"
      title="Sao lưu & Khôi phục tiến độ học tập"
      onClose={closeBackupModal}
    >
      <p className="muted">
        Tiến độ và bài thi thử được lưu tách biệt cho từng môn học trong <code>localStorage</code> (<code>zincate_v3_*</code>). Tệp xuất <code>.json</code> lưu toàn bộ các môn và hỗ trợ nhập ngược tệp sao lưu cũ.
      </p>
      <div className="backup-actions">
        <button
          type="button"
          className="btn btn-primary btn-block"
          id="btnExportJson"
          onClick={() => exportProgressJson()}
        >
          Xuất tệp sao lưu toàn bộ (.json)
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-block"
          id="btnTriggerImport"
          onClick={() => fileRef.current?.click()}
        >
          Nhập tệp sao lưu (.json)
        </button>
        <input
          ref={fileRef}
          type="file"
          id="inputImportJson"
          accept=".json,application/json"
          className="sr-only"
          tabIndex={-1}
          onChange={handleFileChange}
        />
        <hr className="divider" />
        {activeSubject ? (
          <button
            type="button"
            className="btn btn-danger-outline btn-block"
            id="btnResetCurrentSubject"
            onClick={() => {
              closeBackupModal();
              openConfirmModal({
                title: `Đặt lại tiến độ ${activeSubject.code}`,
                message: `Xóa toàn bộ tiến độ luyện tập, lịch sử thi thử và bản nháp của học phần ${activeSubject.title}?`,
                confirmLabel: 'Đặt lại môn này',
                onConfirm: () => resetActiveSubjectProgress()
              });
            }}
          >
            Đặt lại tiến độ môn hiện tại ({activeSubject.code})
          </button>
        ) : null}
        <button
          type="button"
          className="btn btn-danger-outline btn-block"
          id="btnResetAllData"
          onClick={() => {
            closeBackupModal();
            openConfirmModal({
              title: 'Đặt lại toàn bộ dữ liệu',
              message: 'Xóa sạch tiến độ học tập, câu sai, đánh dấu sao và lịch sử thi của TẤT CẢ các môn?',
              confirmLabel: 'Xóa toàn bộ',
              onConfirm: () => resetAllSubjectsProgress()
            });
          }}
        >
          Đặt lại toàn bộ tiến độ tất cả môn
        </button>
      </div>
    </Modal>
  );
};

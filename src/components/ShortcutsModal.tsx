/* ==========================================================================
   Zincate Keyboard Shortcuts Modal
   ========================================================================== */
import React from 'react';
import { Modal } from './Modal';
import { useApp } from '../app/AppContext';

export const ShortcutsModal: React.FC = () => {
  const { shortcutsOpen, closeShortcutsModal } = useApp();
  return (
    <Modal
      id="shortcutsModal"
      open={shortcutsOpen}
      titleId="shortcutsModalTitle"
      title="Phím tắt bàn phím"
      onClose={closeShortcutsModal}
    >
      <ul className="shortcut-list">
        <li><span>Chọn phương án A, B, C, D (câu MCQ)</span><span><kbd>1</kbd>–<kbd>4</kbd> hoặc <kbd>A</kbd>–<kbd>D</kbd></span></li>
        <li><span>Gạch loại trừ phương án A, B, C, D</span><span><kbd>Shift</kbd> + <kbd>1</kbd>–<kbd>4</kbd></span></li>
        <li><span>Chuyển sang câu trước / câu tiếp theo</span><span><kbd>←</kbd> / <kbd>→</kbd> hoặc <kbd>Enter</kbd></span></li>
        <li><span>Đánh dấu sao câu hiện tại</span><kbd>S</kbd></li>
        <li><span>Gắn cờ xem lại câu hiện tại</span><kbd>F</kbd></li>
        <li><span>Bật / tắt Chế độ Tập trung (Focus Mode)</span><kbd>Z</kbd></li>
        <li><span>Mở / đóng bảng phím tắt</span><kbd>?</kbd></li>
        <li><span>Đóng hộp thoại</span><kbd>Esc</kbd></li>
        <li><span>Môn Tự luận: Chấm mức độ (Chưa / Khung / Vững)</span><span><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></span></li>
        <li><span>Môn Tự luận: Lật đáp án (Active Recall)</span><kbd>R</kbd></li>
        <li><span>Môn Tự luận: Bật / tắt Che từ khóa (Cloze)</span><kbd>C</kbd></li>
        <li><span>Môn Tự luận: Gạch ý nhanh ↔ Chuẩn đề cương</span><kbd>D</kbd></li>
      </ul>
    </Modal>
  );
};

/* ==========================================================================
   Zincate Unified Exam PDF Export Modal
   A11y Fix: `<button id="btnExamPdfReroll">` is rendered as a sibling
   OUTSIDE `<label>`, never nested inside a `<label>`.
   ========================================================================== */
import React, { useEffect, useState } from 'react';
import { Modal } from './Modal';
import { useApp } from '../app/AppContext';
import { buildDataset, printDataset } from '../services/pdf-export/print-runner';
import type { PrintContentMode } from '../services/pdf-export/types';

export const ExamPdfModal: React.FC = () => {
  const { examPdfConfig, closeExamPdfModal, showToast } = useApp();
  const [sourceMode, setSourceMode] = useState<'current' | 'shuffle'>('current');
  const [contentMode, setContentMode] = useState<PrintContentMode>('exam-only');
  const [shuffledCandidate, setShuffledCandidate] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    if (!examPdfConfig) return;
    const canShuffle = typeof examPdfConfig.generateNewExamData === 'function';
    setSourceMode(examPdfConfig.hasActiveExam ? 'current' : (canShuffle ? 'shuffle' : 'current'));
    setContentMode('exam-only');
    if (canShuffle) {
      const curCode = examPdfConfig.hasActiveExam && examPdfConfig.getCurrentExamData
        ? String((examPdfConfig.getCurrentExamData() || {}).examCode || '') || null
        : null;
      setShuffledCandidate(examPdfConfig.generateNewExamData!(curCode));
    } else {
      setShuffledCandidate(null);
    }
  }, [examPdfConfig]);

  if (!examPdfConfig) return null;

  const { subject, hasActiveExam, getCurrentExamData, generateNewExamData } = examPdfConfig;
  const isObjective = subject.format === 'objective';
  const canShuffle = typeof generateNewExamData === 'function';
  const curData = hasActiveExam && getCurrentExamData ? getCurrentExamData() : null;
  const curCode = curData && curData.examCode ? `Mã ${String(curData.examCode)}` : (hasActiveExam ? 'Đề hiện tại' : 'Chưa có đề');
  const shufCode = shuffledCandidate && shuffledCandidate.examCode ? `Mã ${String(shuffledCandidate.examCode)}` : 'Mã mới';
  const parts = subject.examConfig?.parts || [];
  const structLabel = parts.length > 1
    ? parts.map((p) => `${p.count} ${p.type === 'true_false_group' ? 'Đ/S' : (p.type === 'passage_cluster' ? 'Chùm' : 'MCQ')}`).join(' + ')
    : `${subject.examConfig?.totalItems || ''} câu`;

  const handleReroll = () => {
    if (!generateNewExamData) return;
    const prev = shuffledCandidate && shuffledCandidate.examCode ? String(shuffledCandidate.examCode) : null;
    setShuffledCandidate(generateNewExamData(prev));
    setSourceMode('shuffle');
  };

  const handleExecute = () => {
    const chosen = sourceMode === 'current' && hasActiveExam
      ? curData
      : (shuffledCandidate || generateNewExamData?.());
    const dataset = chosen ? buildDataset(subject, chosen) : null;
    const hasContent = Boolean(dataset && (dataset.format === 'objective' ? dataset.allItems.length > 0 : dataset.questions.length > 0));
    if (!hasContent || !dataset) {
      showToast('Chưa đủ dữ liệu đề thi để xuất PDF!', 'warning');
      return;
    }
    closeExamPdfModal();
    printDataset(dataset, { mode: contentMode });
  };

  return (
    <Modal
      id="examPdfModal"
      open={Boolean(examPdfConfig)}
      titleId="examPdfModalTitle"
      title={`In / Xuất PDF Đề thi ${subject.code}`}
      cardClassName="print-modal-card"
      onClose={closeExamPdfModal}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={closeExamPdfModal}>Đóng</button>
          <button type="button" className="btn btn-primary" id="btnExamPdfExecute" onClick={handleExecute}>
            <svg className="ui-icon" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path d="M5 7V3.5h10V7M5 14H3.5A1.5 1.5 0 0 1 2 12.5v-4A1.5 1.5 0 0 1 3.5 7h13A1.5 1.5 0 0 1 18 8.5v4a1.5 1.5 0 0 1-1.5 1.5H15" />
              <rect x="5" y="12" width="10" height="5" rx="0.8" />
            </svg>
            <span>Xuất PDF / In ngay</span>
          </button>
        </>
      }
    >
      <div className="print-modal-meta" id="examPdfMeta">
        <span><strong>Cấu trúc:</strong> {structLabel} ({subject.examConfig?.durationMin || 60} phút)</span>
        <span className="print-meta-sep" aria-hidden="true">•</span>
        <span><strong>Chuẩn in:</strong> A4 • 12pt Times New Roman</span>
      </div>

      <fieldset className="print-opt-group">
        <legend className="print-opt-heading">1. Nguồn đề xuất</legend>

        <div className={`print-radio-card${sourceMode === 'current' && hasActiveExam ? ' is-selected' : ''}${!hasActiveExam ? ' is-disabled' : ''}`}>
          <label className="print-radio-label" htmlFor="examPdfSrcCurrent">
            <input
              type="radio"
              name="examPdfSource"
              id="examPdfSrcCurrent"
              value="current"
              disabled={!hasActiveExam}
              checked={hasActiveExam && sourceMode === 'current'}
              onChange={() => setSourceMode('current')}
            />
            <div className="print-radio-content">
              <div className="print-radio-title-row">
                <strong>Dùng đề đang hiển thị</strong>
                <span className="print-code-badge" id="examPdfCurrentCode">{curCode}</span>
              </div>
              <span className="print-radio-desc">
                {hasActiveExam
                  ? 'Giữ nguyên chính xác nội dung & thứ tự câu hỏi đang hiển thị.'
                  : 'Chưa có đề đang làm — hãy chọn "Trộn / Sinh mã đề mới" để xuất đề chuẩn.'}
              </span>
            </div>
          </label>
        </div>

        {canShuffle ? (
          <div className={`print-radio-card print-radio-card-with-action${sourceMode === 'shuffle' ? ' is-selected' : ''}`}>
            <label className="print-radio-label" htmlFor="examPdfSrcShuffle">
              <input
                type="radio"
                name="examPdfSource"
                id="examPdfSrcShuffle"
                value="shuffle"
                checked={sourceMode === 'shuffle'}
                onChange={() => {
                  setSourceMode('shuffle');
                  if (!shuffledCandidate && generateNewExamData) {
                    setShuffledCandidate(generateNewExamData());
                  }
                }}
              />
              <div className="print-radio-content">
                <div className="print-radio-title-row">
                  <strong>Trộn / Sinh mã đề mới</strong>
                  <span className="print-code-badge is-accent" id="examPdfShuffleCode">{shufCode}</span>
                </div>
                <span className="print-radio-desc">
                  {isObjective
                    ? 'Rút lại đề mới đúng ma trận môn học, đảo thứ tự câu & phương án A–D và tự ánh xạ đáp án đúng.'
                    : 'Rút tổ hợp đề mới đúng ma trận điểm của học phần kèm mã đề 3 chữ số riêng.'}
                </span>
              </div>
            </label>
            {sourceMode === 'shuffle' ? (
              <button
                type="button"
                className="print-reroll-btn"
                id="btnExamPdfReroll"
                onClick={handleReroll}
              >
                ↻ Đổi mã khác
              </button>
            ) : null}
          </div>
        ) : null}
      </fieldset>

      <fieldset className="print-opt-group">
        <legend className="print-opt-heading">2. Chế độ nội dung PDF</legend>
        {([
          {
            id: 'examPdfModeOnly',
            value: 'exam-only' as const,
            title: 'Chỉ Đề thi',
            badge: 'Mặc định',
            desc: 'Chuẩn đề thi giấy 100%, không lộ đáp án hay thông tin hệ thống.'
          },
          {
            id: 'examPdfModeKey',
            value: 'exam-with-key' as const,
            title: isObjective ? 'Đề thi + Bảng đáp án' : 'Đề thi + Thang điểm / Barem',
            badge: null,
            desc: isObjective
              ? 'Tách sang trang mới với bảng đáp án gọn theo Mã đề để chấm nhanh.'
              : 'Tách sang trang mới với bảng tóm tắt thang điểm & barem chấm từng câu.'
          },
          {
            id: 'examPdfModeExp',
            value: 'exam-with-explanations' as const,
            title: isObjective ? 'Đề thi + Đáp án & Giải thích chi tiết' : 'Đề thi + Đáp án & Lời giải chi tiết',
            badge: null,
            desc: isObjective
              ? 'Kèm bảng đáp án nhanh và giải thích chi tiết từng câu (10,5pt) để tự ôn tập.'
              : 'Kèm thang điểm và hướng dẫn giải mẫu chi tiết từng câu (11pt) để tự ôn tập.'
          }
        ]).map((opt) => (
          <label
            key={opt.value}
            className={`print-radio-card${contentMode === opt.value ? ' is-selected' : ''}`}
            htmlFor={opt.id}
          >
            <input
              type="radio"
              name="examPdfContentMode"
              id={opt.id}
              value={opt.value}
              checked={contentMode === opt.value}
              onChange={() => setContentMode(opt.value)}
            />
            <div className="print-radio-content">
              <div className="print-radio-title-row">
                <strong>{opt.title}</strong>
                {opt.badge ? <span className="print-code-badge">{opt.badge}</span> : null}
              </div>
              <span className="print-radio-desc">{opt.desc}</span>
            </div>
          </label>
        ))}
      </fieldset>

      <p className="print-modal-tip">
        Trong hộp thoại in: chọn Lưu dưới dạng PDF (Save as PDF), Khổ A4, Tỉ lệ 100%, tắt Đầu trang &amp; Chân trang.
      </p>
    </Modal>
  );
};

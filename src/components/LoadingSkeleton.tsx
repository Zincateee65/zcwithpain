/* ==========================================================================
   Zincate Loading Skeleton & Connection Error Card
   ========================================================================== */
import React from 'react';

export interface LoadingSkeletonProps {
  code?: string;
  title?: string;
  subtitle?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  code,
  title = 'Đang tải dữ liệu học phần...',
  subtitle = 'Đang nạp ngân hàng câu hỏi, ma trận đề thi và tài nguyên học liệu. Vui lòng chờ giây lát.'
}) => (
  <div className="subject-loading-shell">
    <div className="loading-status-card" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <div className="loading-status-copy">
        <div className="loading-status-meta">
          {code ? <span className="pill pill-neutral">{code}</span> : null}
          <span className="loading-status-eyebrow">Đang tải dữ liệu học phần</span>
        </div>
        <h1 className="loading-status-title">{title}</h1>
        <p className="muted loading-status-sub">{subtitle}</p>
      </div>
    </div>

    <div className="skeleton-hero-card" aria-hidden="true">
      <div className="skeleton-hero-left">
        <div className="skeleton-line is-eyebrow" />
        <div className="skeleton-line is-title" />
        <div className="skeleton-line is-title-short" />
        <div className="skeleton-btn-row">
          <div className="skeleton-pill is-lg" />
          <div className="skeleton-pill is-md" />
        </div>
      </div>
      <div className="skeleton-hero-stats">
        <div className="skeleton-stat" />
        <div className="skeleton-stat" />
        <div className="skeleton-stat" />
        <div className="skeleton-stat" />
      </div>
    </div>

    <div className="skeleton-topics-grid" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="skeleton-topic-card">
          <div className="skeleton-line is-chip" />
          <div className="skeleton-line is-card-title" />
          <div className="skeleton-line is-body" />
          <div className="skeleton-line is-body-short" />
        </div>
      ))}
    </div>
  </div>
);

export interface LoadErrorCardProps {
  title: string;
  message: string;
  onRetry: () => void;
  onBack?: () => void;
}

export const LoadErrorCard: React.FC<LoadErrorCardProps> = ({ title, message, onRetry, onBack }) => (
  <div className="subject-loading-shell">
    <div className="loading-status-card loading-error-card" role="alert">
      <div className="loading-status-copy">
        <div className="loading-status-meta">
          <span className="pill pill-neutral">Lỗi kết nối</span>
        </div>
        <h1 className="loading-status-title">{title}</h1>
        <p className="muted loading-status-sub">{message}</p>
        <div className="loading-error-actions">
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Thử lại
          </button>
          {onBack ? (
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              ← Về chọn môn
            </button>
          ) : null}
        </div>
      </div>
    </div>
  </div>
);

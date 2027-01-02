/* ==========================================================================
   Zincate ShareView — Unified Handler for `#/s/<token>`
   Supports:
   1. Shared Exam (exact questions, exact order, exact A-D options, duration)
   2. Shared Single Question (interactive self-check before revealing answer)
   3. Shared Practice Set (independent session, exact order, no sender data)
   Strictly guards existing in-progress drafts & reports corrupted/changed
   links clearly without ever silently generating another exam or question.
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { useApp } from '../app/AppContext';
import { QuestionCard } from '../engines/objective/QuestionCard';
import { getSubjectBank, getSubjectById, isSubjectReady } from '../services/data-service';
import { decodeShareToken, resolveSharedPayload } from '../services/share-codec';
import {
  countSessionAnswered,
  loadActiveExamSession,
  loadActivePracticeSession
} from '../services/active-session-store';

const fmtMin = (sec: number): string => {
  if (!sec || sec <= 0) return 'Không giới hạn';
  const m = Math.round(sec / 60);
  return `${m} phút`;
};

export const ShareView: React.FC = () => {
  const {
    shareToken,
    navigateHash,
    readingLayout,
    setReadingLayout,
    openConfirmModal,
    setPendingLaunch,
    showToast
  } = useApp();

  const [singleAnswers, setSingleAnswers] = useState<Record<string, unknown>>({});

  const resolution = useMemo(() => {
    const dec = decodeShareToken(shareToken || '');
    if (!dec.ok) {
      return { status: 'error' as const, reason: dec.error };
    }
    const subject = getSubjectById(dec.payload.sid);
    if (!subject || !isSubjectReady(subject)) {
      return { status: 'error' as const, reason: 'unknown_subject' as const, subjectId: dec.payload.sid };
    }
    const bank = getSubjectBank(subject.id);
    if (!bank) {
      return { status: 'error' as const, reason: 'bank_unavailable' as const, subject };
    }
    const resolved = resolveSharedPayload(dec.payload, bank);
    if (!resolved.ok) {
      return {
        status: 'error' as const,
        reason: resolved.error,
        subject,
        missingIds: resolved.missingIds
      };
    }
    return { status: 'ok' as const, subject, resolved };
  }, [shareToken]);

  if (resolution.status === 'error') {
    const isCorrupted = resolution.reason === 'corrupted' || resolution.reason === 'unsupported_version';
    const isBankChanged = resolution.reason === 'bank_changed';
    const isEmptyFilter = resolution.reason === 'empty_filter';

    const title = isCorrupted
      ? 'Liên kết chia sẻ bị hỏng hoặc không hợp lệ'
      : isBankChanged
        ? 'Ngân hàng câu hỏi đã thay đổi'
        : isEmptyFilter
          ? 'Không tìm thấy câu hỏi phù hợp trong liên kết'
          : 'Không tìm thấy học phần của liên kết này';

    const detail = isCorrupted
      ? 'Liên kết có thể đã bị cắt bớt khi sao chép hoặc chỉnh sửa sai. Hệ thống không tự ý tạo đề khác để tránh sai lệch.'
      : isBankChanged
        ? `Có ${resolution.missingIds?.length || 1} câu hỏi trong liên kết không còn khớp với ngân hàng hiện tại của ${resolution.subject?.code || 'môn học'}. Hãy nhờ người gửi chia sẻ lại liên kết mới.`
        : isEmptyFilter
          ? 'Bộ lọc trong liên kết hiện không khớp câu hỏi nào.'
          : 'Liên kết trỏ tới một học phần không tồn tại hoặc chưa sẵn sàng.';

    return (
      <div className="panel share-landing-card" id="shareErrorCard" role="alert">
        <span className="pill pill-neutral">Liên kết không dùng được</span>
        <h2>{title}</h2>
        <p className="muted">{detail}</p>
        <div className="hero-cta mt-16">
          <button type="button" className="btn btn-primary" onClick={() => navigateHash('#/')}>
            ← Về Thư viện chọn môn
          </button>
          {resolution.subject ? (
            <button type="button" className="btn btn-secondary" onClick={() => navigateHash(`#/${resolution.subject!.id}`)}>
              Mở môn {resolution.subject.code}
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  const { subject, resolved } = resolution;

  // 1. SHARED EXAM
  if (resolved.kind === 'exam') {
    const startSharedExam = () => {
      setPendingLaunch({
        kind: 'exam',
        subjectId: subject.id,
        durationSec: resolved.payload.dur,
        mixMode: resolved.payload.mm,
        isQuickExam: Boolean(resolved.payload.qk),
        quickDurationMin: resolved.payload.qk,
        examCode: resolved.payload.code || null,
        items: resolved.items
      });
      navigateHash(`#/${subject.id}/exam`);
    };

    const handleStart = () => {
      const activeDraft = loadActiveExamSession(subject.id);
      if (activeDraft && activeDraft.questionIds.length > 0) {
        const answered = countSessionAnswered(activeDraft.answers);
        openConfirmModal({
          title: 'Bạn đang có bài thi chưa nộp',
          message: `Bạn đang làm dở bài thi ${subject.code} (${answered}/${activeDraft.questionIds.length} câu). Mở đề được chia sẻ sẽ thay thế bài đang làm dở. Tiếp tục?`,
          confirmLabel: 'Thay bằng đề chia sẻ',
          onConfirm: startSharedExam
        });
        return;
      }
      startSharedExam();
    };

    return (
      <div className="panel share-landing-card" id="shareExamCard">
        <div className="q-meta-left">
          <span className="pill pill-accent">Đề thi được chia sẻ</span>
          <span className="pill pill-neutral">{subject.code}</span>
          {resolved.payload.qk ? <span className="pill pill-accent">Thi nhanh {resolved.payload.qk}p</span> : null}
          {resolved.payload.code ? <span className="pill pill-neutral">Mã {resolved.payload.code}</span> : null}
        </div>
        <h2>{subject.title}</h2>
        <div className="share-meta-grid">
          <div className="stat-tile">
            <span className="stat-label">Số câu hỏi</span>
            <span className="stat-value">{resolved.items.length}</span>
            <span className="stat-sub">Giữ nguyên thứ tự</span>
          </div>
          <div className="stat-tile">
            <span className="stat-label">Thời gian làm bài</span>
            <span className="stat-value">{fmtMin(resolved.payload.dur)}</span>
            <span className="stat-sub">Đồng hồ chạy thực</span>
          </div>
        </div>
        <p className="muted mt-12">
          Đề thi giữ nguyên bộ câu hỏi, thứ tự câu và thứ tự đáp án A–D. Liên kết không chứa bài làm, điểm hay dữ liệu cá nhân của người gửi.
        </p>
        <div className="hero-cta mt-16">
          <button type="button" className="btn btn-primary btn-lg" id="btnAcceptSharedExam" onClick={handleStart}>
            Bắt đầu làm đề này →
          </button>
          <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigateHash(`#/${subject.id}`)}>
            Xem tổng quan {subject.code}
          </button>
        </div>
      </div>
    );
  }

  // 2. SHARED PRACTICE SET
  if (resolved.kind === 'practice') {
    const startSharedPractice = () => {
      setPendingLaunch({
        kind: 'practice',
        subjectId: subject.id,
        title: resolved.title || `Phần luyện chia sẻ · ${subject.code}`,
        items: resolved.items
      });
      navigateHash(`#/${subject.id}/practice`);
    };

    const handleStart = () => {
      const activeDraft = loadActivePracticeSession(subject.id);
      if (activeDraft && !activeDraft.submitted && activeDraft.questionIds.length > 0) {
        const answered = countSessionAnswered(activeDraft.answers);
        openConfirmModal({
          title: 'Bạn đang có phiên luyện chưa xong',
          message: `Bạn đang làm dở "${activeDraft.title}" (${answered}/${activeDraft.questionIds.length} câu). Bắt đầu phần luyện được chia sẻ sẽ thay thế phiên hiện tại. Tiếp tục?`,
          confirmLabel: 'Thay bằng phiên chia sẻ',
          onConfirm: startSharedPractice
        });
        return;
      }
      startSharedPractice();
    };

    return (
      <div className="panel share-landing-card" id="sharePracticeCard">
        <div className="q-meta-left">
          <span className="pill pill-accent">Phần luyện tập được chia sẻ</span>
          <span className="pill pill-neutral">{subject.code}</span>
        </div>
        <h2>{resolved.title}</h2>
        <p className="muted">
          Môn: <strong>{subject.title}</strong> • Gồm <strong>{resolved.items.length}</strong> câu hỏi (giữ đúng thứ tự). Phiên luyện của bạn hoàn toàn độc lập, không mang đáp án hay tiến độ của người gửi.
        </p>
        <div className="hero-cta mt-16">
          <button type="button" className="btn btn-primary btn-lg" id="btnAcceptSharedPractice" onClick={handleStart}>
            Bắt đầu luyện tập →
          </button>
          <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigateHash(`#/${subject.id}`)}>
            Về tổng quan {subject.code}
          </button>
        </div>
      </div>
    );
  }

  // 3. SHARED SINGLE QUESTION
  const singleItem = resolved.item;
  const topicMeta = subject.topics.find((t) => t.id === singleItem.q.topic);

  return (
    <div id="shareQuestionView" className="share-question-wrap">
      <div className="panel share-question-banner">
        <div className="q-meta-left">
          <span className="pill pill-accent">Câu hỏi được chia sẻ</span>
          <span className="pill pill-neutral">{subject.code}</span>
          {topicMeta ? <span className="pill pill-neutral">{topicMeta.code}</span> : null}
        </div>
        <p className="muted mt-8">Hãy tự chọn đáp án trước để mở đáp án chính thức và giải thích chi tiết.</p>
      </div>

      <div className="mt-12">
        <QuestionCard
          items={[singleItem]}
          index={0}
          answers={singleAnswers}
          instantMode
          submitted={false}
          isExamMode={false}
          subject={subject}
          readingLayout={readingLayout}
          onChangeReadingLayout={setReadingLayout}
          onJump={() => {}}
          onChooseMcq={(di) => {
            if (typeof singleAnswers[singleItem.q.id] === 'number') return;
            setSingleAnswers({ [singleItem.q.id]: di });
            showToast('Đã ghi nhận đáp án — xem giải thích bên dưới.');
          }}
          onChooseTF={(stKey, boolVal) => {
            setSingleAnswers((prev) => {
              const curMap = (prev[singleItem.q.id] && typeof prev[singleItem.q.id] === 'object')
                ? { ...(prev[singleItem.q.id] as Record<string, boolean>) }
                : {};
              curMap[stKey] = boolVal;
              return { ...prev, [singleItem.q.id]: curMap };
            });
          }}
        />
      </div>

      <div className="panel share-question-next mt-16">
        <div className="hero-cta">
          {topicMeta ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setPendingLaunch({ kind: 'topic', subjectId: subject.id, topicId: topicMeta.id });
                navigateHash(`#/${subject.id}/practice`);
              }}
            >
              Luyện tiếp {topicMeta.code} — {topicMeta.shortTitle || topicMeta.title} →
            </button>
          ) : null}
          <button type="button" className="btn btn-secondary" onClick={() => setSingleAnswers({})}>
            Làm lại câu này
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigateHash(`#/${subject.id}`)}>
            Về tổng quan {subject.code}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareView;

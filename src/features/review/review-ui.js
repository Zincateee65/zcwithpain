/* ==========================================================================
   Zincate Feature — Review Vault UI (Wrong & Starred)
   ========================================================================== */
(function () {
  'use strict';

  const { LETTERS, DIFF_LABELS } = window.Zincate.Config;
  const S = window.Zincate.State;
  const { $, el } = window.Zincate.Utils.dom;
  const { buildSessionItem } = window.Zincate.Utils.random;
  const { stripVietnamese } = window.Zincate.Utils.format;
  const { renderMathIn, appendRichText, appendRichContent } = window.Zincate.Utils.richText;
  const { isTrueFalseItem, isPassageItem, getSubLabel, getTagLabel } = window.Zincate.Services.data;
  const storage = () => window.Zincate.Services.storage;
  const router = () => window.Zincate.Core.router;
  const toast = () => window.Zincate.Components.toast;
  const questionCard = () => window.Zincate.Components.questionCard;
  const examUi = () => window.Zincate.Features.exam.ui;

  function getReviewPoolIds() {
    if (!S.activeBank) return [];
    const topicVal = $('reviewTopicFilter').value;
    const searchEl = $('reviewSearchInput');
    const normQuery = searchEl ? stripVietnamese(searchEl.value.trim()) : '';
    const rawIds = S.ui.reviewTab === 'wrong' ? S.subjectState.wrongPool : S.subjectState.starred;
    return rawIds.filter((id) => {
      const q = S.activeBank.qMap.get(id);
      if (!q) return false;
      if (topicVal !== 'all' && q.topic !== topicVal) return false;
      if (normQuery) {
        const parts = [
          q.id,
          q.question,
          q.prompt,
          q.context,
          q.passage,
          q.clusterTitle,
          q.explanation
        ];
        if (Array.isArray(q.options)) parts.push(q.options.join(' '));
        if (Array.isArray(q.statements)) parts.push(q.statements.map((st) => st.text || '').join(' '));
        if (!stripVietnamese(parts.filter(Boolean).join(' ')).includes(normQuery)) return false;
      }
      return true;
    });
  }

  function renderReviewView() {
    if (!S.activeBank) return;
    $('countWrongTab').textContent = String(S.subjectState.wrongPool.length);
    $('countStarTab').textContent = String(S.subjectState.starred.length);

    const ids = getReviewPoolIds();
    const container = $('reviewItemsContainer');
    container.textContent = '';

    if (!ids.length) {
      const hasSearch = Boolean($('reviewSearchInput') && $('reviewSearchInput').value.trim());
      container.appendChild(el('div', 'empty-state',
        hasSearch
          ? 'Không tìm thấy câu hỏi nào khớp với từ khóa tìm kiếm.'
          : (S.ui.reviewTab === 'wrong'
            ? 'Tuyệt vời! Hiện không có câu làm sai nào trong mục này.'
            : 'Chưa có câu hỏi nào được đánh dấu sao. Nhấn "☆ Đánh dấu sao" (hoặc phím S) khi luyện tập.')
      ));
      return;
    }

    ids.forEach((id, idx) => {
      const q = S.activeBank.qMap.get(id);
      const item = buildSessionItem(q, false);
      const prog = S.subjectState.progress[id];
      const box = el('div', 'review-item-card');

      if (isPassageItem(item)) {
        box.appendChild(examUi().renderReviewPassageDetails(q));
      }

      if (isTrueFalseItem(item)) {
        box.appendChild(questionCard().buildTrueFalseCardElement(item, {
          number: idx + 1,
          total: ids.length,
          selectedMap: prog ? prog.lastChoiceTF : undefined,
          instantMode: false,
          revealAll: true,
          readOnly: true,
          subject: S.activeSubject
        }));
      } else {
        box.appendChild(questionCard().buildQuestionCardElement(item, {
          number: idx + 1,
          total: ids.length,
          selectedChoice: prog ? prog.lastChoiceOrig : undefined,
          reveal: true,
          readOnly: true,
          subject: S.activeSubject
        }));
      }

      const actRow = el('div');
      actRow.style.marginTop = '12px';
      actRow.style.display = 'flex';
      actRow.style.justifyContent = 'flex-end';
      const rmBtn = el('button', 'btn btn-ghost btn-sm', S.ui.reviewTab === 'wrong' ? '✓ Đánh dấu đã nắm vững' : '✕ Bỏ đánh dấu sao');
      rmBtn.type = 'button';
      rmBtn.addEventListener('click', () => {
        if (S.ui.reviewTab === 'wrong') {
          S.subjectState.wrongPool = S.subjectState.wrongPool.filter((x) => x !== id);
          toast().showToast('Đã chuyển câu ra khỏi danh sách làm sai');
        } else {
          S.subjectState.starred = S.subjectState.starred.filter((x) => x !== id);
          toast().showToast('Đã bỏ đánh dấu sao');
        }
        storage().saveSubjectState(S.activeSubjectId, S.subjectState);
        router().updateNavBadge();
        renderReviewView();
      });
      actRow.appendChild(rmBtn);
      box.appendChild(actRow);
      renderMathIn(box);
      container.appendChild(box);
    });
  }


  window.Zincate.register('Features.review', {
    getReviewPoolIds,
    renderReviewView
  });
})();

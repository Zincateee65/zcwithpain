/* ==========================================================================
   Zincate Core Configuration & Domain Label Dictionaries
   ========================================================================== */
(function () {
  'use strict';

  const GLOBAL_STORAGE_KEY = 'zincate_v3_global';
  const MAX_RECENT_EXAM_IDS = 200;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const TF_KEYS = ['a', 'b', 'c', 'd'];

  const DIFF_LABELS = {
    1: 'Độ khó 1 — Cơ bản',
    2: 'Độ khó 2 — Trung bình',
    3: 'Độ khó 3 — Nâng cao'
  };

  const COGNITIVE_LABELS = {
    'nhan-biet': 'Nhận biết',
    'thong-hieu': 'Thông hiểu',
    'van-dung': 'Vận dụng',
    'van-dung-cao': 'Vận dụng cao'
  };

  const TYPE_LABELS = {
    mcq: 'Trắc nghiệm 4 phương án',
    true_false: 'Đúng/Sai (4 nhận định)',
    true_false_group: 'Đúng/Sai tình huống (4 nhận định)',
    passage_mcq: 'Chùm ngữ liệu (MCQ 4 phương án)'
  };

  const CLUSTER_ROLE_LABELS = {
    'dien-giai': 'Tầng 1 · Diễn giải',
    'anh-xa': 'Tầng 2 · Ánh xạ lí luận',
    'truy-xuat': 'Tầng 3 · Truy xuất tọa độ',
    'khai-quat': 'Tầng 4 · Khái quát toàn bài',
    'nen-tang-ly-luan': 'Tầng 1 · Nền tảng lí luận',
    'ban-chat-dong-luc': 'Tầng 2 · Bản chất & Động lực',
    'van-dung-sang-tao': 'Tầng 3 · Vận dụng sáng tạo',
    'phan-bien-tong-hop': 'Tầng 4 · Phản biện tổng hợp'
  };

  const LEGACY_MISCONCEPTION_MAP = {
    'TỐI_ƯU': 'optimal',
    'SAI_CẤP_ĐỘ': 'wrong-level',
    'NGƯỢC_QUY_TRÌNH': 'reversed-process',
    'ĐÚNG_NHƯNG_THIẾU_ĐIỀU_KIỆN': 'missing-condition',
    'NHẦM_KHÁI_NIỆM': 'concept-model-confusion',
    'GIẢI_PHÁP_BỀ_MẶT': 'surface-solution',
    'CẮT_GIẢM_CƠ_HỌC': 'mechanical-cut',
    'SAI_THẨM_QUYỀN': 'wrong-authority',
    'NHẦM_CẤP_HỌC': 'wrong-school-level',
    'NHẦM_MỐC_QUY_ĐỊNH': 'wrong-regulation-milestone',
    'NHẦM_CẤP_QUẢN_LÝ': 'wrong-management-level',
    'NHẦM_LOẠI_HÌNH_VÀ_NỘI_DUNG': 'type-content-confusion',
    'NHẦM_MỤC_TIÊU_HOẠT_ĐỘNG': 'activity-goal-confusion',
    'ĐÚNG_NHƯNG_PHỤ': 'secondary-detail',
    'LÁNG_GIỀNG_KHÁI_NIỆM': 'neighbor-concept',
    'HOÁN_ĐỔI_THUỘC_TÍNH': 'swapped-attribute',
    'ĐÁNH_ĐỒNG_PHẠM_VI': 'scope-conflation',
    'ĐẢO_NGƯỢC_NHÂN_QUẢ': 'causal-reversal',
    'LỆCH_BẢN_CHẤT_ĐỐI_TƯỢNG': 'object-nature-shift',
    'THIẾU_ĐIỀU_KIỆN_CỐT_LÕI': 'missing-core-condition',
    'NHẦM_PHƯƠNG_PHÁP_VÀ_SẢN_PHẨM': 'method-product-confusion',
    'THIẾU_PHƯƠNG_PHÁP_QUAN_SÁT': 'missing-observation-method'
  };

  const MISCONCEPTION_LABELS = {
    'concept-confusion': 'Nhầm lẫn khái niệm',
    'reversal': 'Đảo ngược quan hệ',
    'classification-error': 'Nhầm lẫn phân loại',
    'sequence-error': 'Sai trình tự quy trình',
    'subject-confusion': 'Sai chủ thể đánh giá',
    'timing-error': 'Sai thời điểm thực hiện',
    'scope-confusion': 'Sai phạm vi áp dụng',
    'partial-truth': 'Đúng một phần / thiếu điều kiện',
    'contextual-misapplication': 'Sai điều kiện bối cảnh',
    'threshold-error': 'Sai ngưỡng / quy định số liệu',
    'optimal': 'Tối ưu nhất',
    'wrong-level': 'Sai cấp độ quản lý',
    'reversed-process': 'Ngược / lệch quy trình',
    'missing-condition': 'Đúng hướng nhưng thiếu điều kiện',
    'concept-model-confusion': 'Nhầm khái niệm / mô hình',
    'surface-solution': 'Giải pháp bề mặt',
    'mechanical-cut': 'Cắt giảm cơ học',
    'wrong-authority': 'Sai thẩm quyền',
    'wrong-school-level': 'Nhầm quy định cấp học',
    'wrong-regulation-milestone': 'Nhầm mốc quy định',
    'wrong-management-level': 'Nhầm cấp quản lý',
    'type-content-confusion': 'Nhầm loại hình & nội dung',
    'activity-goal-confusion': 'Nhầm mục tiêu hoạt động',
    'secondary-detail': 'Đúng nhưng là ý phụ',
    'neighbor-concept': 'Láng giềng khái niệm',
    'swapped-attribute': 'Hoán đổi thuộc tính',
    'scope-conflation': 'Đánh đồng phạm vi',
    'causal-reversal': 'Đảo ngược nhân quả',
    'object-nature-shift': 'Lệch bản chất đối tượng',
    'missing-core-condition': 'Thiếu điều kiện cốt lõi',
    'method-product-confusion': 'Nhầm phương pháp & sản phẩm',
    'missing-observation-method': 'Thiếu phương pháp quan sát'
  };

  function normalizeMisconceptionKey(key) {
    if (!key) return '';
    const raw = String(key).trim();
    if (!raw) return '';
    return LEGACY_MISCONCEPTION_MAP[raw] || raw;
  }

  function getMisconceptionLabel(key, fallback) {
    const normalized = normalizeMisconceptionKey(key);
    if (normalized && Object.prototype.hasOwnProperty.call(MISCONCEPTION_LABELS, normalized)) {
      return MISCONCEPTION_LABELS[normalized];
    }
    return fallback !== undefined ? fallback : normalized;
  }

  window.Zincate.register('Config', {
    GLOBAL_STORAGE_KEY,
    MAX_RECENT_EXAM_IDS,
    LETTERS,
    TF_KEYS,
    DIFF_LABELS,
    COGNITIVE_LABELS,
    TYPE_LABELS,
    CLUSTER_ROLE_LABELS,
    LEGACY_MISCONCEPTION_MAP,
    MISCONCEPTION_LABELS,
    normalizeMisconceptionKey,
    getMisconceptionLabel
  });
})();

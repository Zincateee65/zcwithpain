/* ==========================================================================
   Zincate Core Configuration & Domain Label Dictionaries
   ========================================================================== */
(function () {
  'use strict';

  const GLOBAL_STORAGE_KEY = 'zincate_quiz_global_v1';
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
    'TỐI_ƯU': 'Tối ưu nhất',
    'SAI_CẤP_ĐỘ': 'Sai cấp độ quản lý',
    'NGƯỢC_QUY_TRÌNH': 'Ngược / lệch quy trình',
    'ĐÚNG_NHƯNG_THIẾU_ĐIỀU_KIỆN': 'Đúng hướng nhưng thiếu điều kiện',
    'NHẦM_KHÁI_NIỆM': 'Nhầm khái niệm / mô hình',
    'GIẢI_PHÁP_BỀ_MẶT': 'Giải pháp bề mặt',
    'CẮT_GIẢM_CƠ_HỌC': 'Cắt giảm cơ học',
    'SAI_THẨM_QUYỀN': 'Sai thẩm quyền',
    'NHẦM_CẤP_HỌC': 'Nhầm quy định cấp học',
    'NHẦM_MỐC_QUY_ĐỊNH': 'Nhầm mốc quy định',
    'NHẦM_CẤP_QUẢN_LÝ': 'Nhầm cấp quản lý',
    'NHẦM_LOẠI_HÌNH_VÀ_NỘI_DUNG': 'Nhầm loại hình & nội dung',
    'NHẦM_MỤC_TIÊU_HOẠT_ĐỘNG': 'Nhầm mục tiêu hoạt động',
    'ĐÚNG_NHƯNG_PHỤ': 'Đúng nhưng là ý phụ',
    'LÁNG_GIỀNG_KHÁI_NIỆM': 'Láng giềng khái niệm',
    'HOÁN_ĐỔI_THUỘC_TÍNH': 'Hoán đổi thuộc tính',
    'ĐÁNH_ĐỒNG_PHẠM_VI': 'Đánh đồng phạm vi',
    'ĐẢO_NGƯỢC_NHÂN_QUẢ': 'Đảo ngược nhân quả',
    'LỆCH_BẢN_CHẤT_ĐỐI_TƯỢNG': 'Lệch bản chất đối tượng',
    'THIẾU_ĐIỀU_KIỆN_CỐT_LÕI': 'Thiếu điều kiện cốt lõi',
    'NHẦM_PHƯƠNG_PHÁP_VÀ_SẢN_PHẨM': 'Nhầm phương pháp & sản phẩm',
    'THIẾU_PHƯƠNG_PHÁP_QUAN_SÁT': 'Thiếu phương pháp quan sát'
  };

  window.Zincate.register('Config', {
    GLOBAL_STORAGE_KEY,
    MAX_RECENT_EXAM_IDS,
    LETTERS,
    TF_KEYS,
    DIFF_LABELS,
    COGNITIVE_LABELS,
    TYPE_LABELS,
    CLUSTER_ROLE_LABELS,
    MISCONCEPTION_LABELS
  });
})();

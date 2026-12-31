/* ==========================================================================
   Zincate Multi-Subject Registry (Classic Script — No bundler/ES modules)
   - Defines window.QUIZ_DATA container & window.QUIZ_SUBJECTS registry
   - Supports 4 subjects: ptctnt (COMM004), dggd (COMM005), tthcm (POLI202), lsd (POLI204)
   ========================================================================== */

window.QUIZ_DATA = window.QUIZ_DATA || {};

window.QUIZ_SUBJECTS = [
  {
    id: 'ptctnt',
    code: 'COMM004',
    title: 'Phát triển chương trình nhà trường',
    shortTitle: 'PTCTNT',
    subtitle: 'Ấn bản ôn luyện 50 câu',
    status: 'ready',
    accent: '#1b365d',
    accentDark: '#7ca7dc',
    accentVar: 'var(--ch1)',
    eyebrow: 'Học phần COMM004 • 50 câu • 60 phút • Thang 10,0 điểm',
    heroTitle: 'Ôn luyện Phát triển chương trình nhà trường bám sát Ma trận chuẩn',
    heroLead: 'Ngân hàng 300 câu hỏi chuẩn mực theo Chương trình GDPT 2018, văn bản quy phạm Bộ GD&ĐT và các mô hình phát triển chương trình nhà trường.',
    legacyStorageKey: 'ptctnt_comm004_quiz_state_v1',
    legacySessionKey: 'ptctnt_comm004_quiz_sessions_v1',
    dataScripts: [
      'data/chuong1_co_ban.js?v=4',
      'data/chuong2_quy_trinh.js?v=4',
      'data/chuong3_ke_hoach.js?v=4'
    ],
    bankSummary: { totalQuestions: 300 },
    questionTypes: ['mcq'],
    examConfig: {
      durationMin: 60,
      durationOptions: [45, 60, 75, 0],
      maxScore: 10,
      totalItems: 50,
      totalCommands: 50,
      pointsPerUnit: 0.2,
      scoringUnit: 'question',
      unitLabel: 'câu',
      matrixTitle: 'Cơ cấu đề chuẩn: 15 - 20 - 15 (50 câu × 0,20đ = 10,00đ)',
      setupDescription: 'Hệ thống rút ngẫu nhiên đúng tỉ lệ 15 - 20 - 15 phủ kín các nhóm kiến thức, tự động xáo thứ tự câu hỏi và xáo thứ tự 4 phương án. Mỗi câu đúng được 0,20 điểm. Bài đang làm được tự động lưu nháp khi tải lại trang.',
      parts: [
        {
          id: 'part1',
          type: 'mcq',
          label: 'Trắc nghiệm nhiều lựa chọn',
          shortLabel: 'Trắc nghiệm (1–50)',
          count: 50,
          commandCount: 50,
          points: 10.0
        }
     ],
      diffQuotas: {
        matrix: {
          chuong1: { 1: 4, 2: 8, 3: 3 },
          chuong2: { 1: 6, 2: 10, 3: 4 },
          chuong3: { 1: 5, 2: 7, 3: 3 }
        },
        hard: {
          chuong1: { 1: 0, 2: 9, 3: 6 },
          chuong2: { 1: 0, 2: 12, 3: 8 },
          chuong3: { 1: 0, 2: 9, 3: 6 }
        }
      }
    },
    tagLabels: {
      'ly-thuyet': 'Lý thuyết nền tảng',
      'cv-5512': 'CV 5512/BGDĐT',
      'tt-32': 'TT 32/2018 & TT 32/2020',
      'hdtn-hn': 'HĐTN, Hướng nghiệp',
      'gddp': 'GDĐP',
      'tinh-huong': 'Tình huống sư phạm'
    },
    topics: [
      {
        id: 'chuong1',
        globalVar: 'CHUONG1',
        indexNum: '01',
        code: 'Chương 1',
        title: 'Một số vấn đề cơ bản về phát triển chương trình nhà trường',
        shortTitle: 'Vấn đề cơ bản PTCTNT',
        focusArea: 'Khái niệm, cấp độ, bên liên quan, mô hình & tiếp cận',
        examCount: 15,
        examPoints: 3.0,
        color: '#1b365d',
        colorVar: 'var(--ch1)',
        description: 'Khái niệm CTGD/CTNT/PTCTNT; 4 cấp độ chương trình; vai trò các bên liên quan (TT 32/2020); mô hình Tyler, Taba, Oliva, Wentling, CIPP và các cách tiếp cận PTCTNT.',
        subs: {
          'khai-niem': 'Khái niệm CTGD, CTNT & PTCTNT',
          'cap-do': 'Các cấp độ CTGD & CTGDPT 2018',
          'ben-lien-quan': 'Các bên liên quan & Điều lệ trường',
          'mo-hinh': 'Mô hình PTCT & Cấu trúc CTNT',
          'cach-tiep-can': 'Các cách tiếp cận PTCTNT'
        }
      },
      {
        id: 'chuong2',
        globalVar: 'CHUONG2',
        indexNum: '02',
        code: 'Chương 2',
        title: 'Quy trình PTCTNT & Các bước xây dựng kế hoạch giáo dục nhà trường',
        shortTitle: 'Quy trình & Các bước XD KHGD',
        focusArea: 'Chu trình PTCT, KHGD môn học, HĐTN-HN & GDĐP',
        examCount: 20,
        examPoints: 4.0,
        color: '#1e5d57',
        colorVar: 'var(--ch2)',
        description: 'Chu trình 5 bước PTCTNT; quy trình xây dựng KHGD nhà trường và tổ chuyên môn (CV 5512, CV 2345); các bước lập kế hoạch HĐTN-HN và nội dung GDĐP (CV 1106, CV 3536, TT 33/2020).',
        subs: {
          'quy-trinh-ptctnt': 'Quy trình PTCTNT tổng quát',
          'buoc-khgd-mon-hoc': 'Các bước XD KHGD nhà trường & môn học',
          'buoc-kh-hdtn-hn': 'Các bước XD KH HĐTN, Hướng nghiệp',
          'buoc-kh-gddp': 'Các bước XD KH Giáo dục địa phương'
        }
      },
      {
        id: 'chuong3',
        globalVar: 'CHUONG3',
        indexNum: '03',
        code: 'Chương 3',
        title: 'Yêu cầu, yếu tố và thành phần của các kế hoạch giáo dục nhà trường',
        shortTitle: 'Yêu cầu, yếu tố & Thành phần KHGD',
        focusArea: 'Nguyên tắc, yếu tố tác động, cấu trúc Phụ lục & KTĐG',
        examCount: 15,
        examPoints: 3.0,
        color: '#9a4a22',
        colorVar: 'var(--ch3)',
        description: 'Nguyên tắc, yêu cầu và yếu tố ảnh hưởng khi xây dựng KHGD; cấu trúc chi tiết Phụ lục 1–2–3–4 (CV 5512); thành phần, thời lượng & đánh giá HĐTN-HN (105 tiết) và NDGDĐP (35 tiết).',
        subs: {
          'yeu-cau-kh': 'Nguyên tắc & Yêu cầu XD kế hoạch',
          'yeu-to-anh-huong': 'Cơ sở & Yếu tố ảnh hưởng, tích hợp mới',
          'thanh-phan-khgd-nt-mon': 'Thành phần KHGD nhà trường, môn học & KHBD',
          'thanh-phan-hdtn-gddp': 'Thành phần KH HĐTN-HN & NDGDĐP'
        }
      }
   ]
  },
  {
    id: 'dggd',
    code: 'COMM005',
    title: 'Đánh giá trong giáo dục',
    shortTitle: 'Đánh giá GD',
    subtitle: 'Ấn bản 35 MCQ (7đ) + 3 Đ/S (3đ)',
    status: 'ready',
    accent: '#1e5d57',
    accentDark: '#6ac1b5',
    accentVar: 'var(--ch2)',
    eyebrow: 'Học phần COMM005 • 35 MCQ (7,0đ) + 3 Đ/S (3,0đ) • 60 phút • Thang 10,0 điểm',
    heroTitle: 'Ôn luyện Đánh giá trong giáo dục bám sát Ma trận 35 MCQ + 3 Đ/S',
    heroLead: 'Cấu trúc đề gồm 35 câu Trắc nghiệm nhiều lựa chọn (0,20đ/câu = 7,00đ) và 3 câu Đúng/Sai tình huống sư phạm (tối đa 1,00đ/câu theo thang lũy tiến Bộ GD&ĐT: 0,10 / 0,25 / 0,50 / 1,00đ = 3,00đ).',
    dataScripts: [
      'data/dggd/chuong1.js?v=5',
      'data/dggd/chuong2.js?v=5',
      'data/dggd/chuong3.js?v=5',
      'data/dggd/phan2_dung_sai.js?v=5'
    ],
    bankSummary: { totalQuestions: 420 },
    questionTypes: ['mcq', 'true_false_group'],
    examConfig: {
      durationMin: 60,
      durationOptions: [45, 60, 75, 0],
      maxScore: 10,
      totalItems: 38,
      totalCommands: 47,
      pointsPerUnit: 0.2,
      mcqPoints: 0.2,
      tfScoringScale: [0, 0.1, 0.25, 0.5, 1.0],
      scoringUnit: 'command',
      unitLabel: 'lệnh',
      matrixTitle: 'Cơ cấu đề chuẩn: 35 câu MCQ (7,00đ) + 3 câu Đ/S × 4 ý (3,00đ, thang lũy tiến Bộ GD&ĐT) • 10,00đ',
      setupDescription: 'Đề thi thử gồm Phần I (35 câu MCQ × 0,20đ = 7,00đ) và Phần II (3 câu Đúng/Sai tình huống sư phạm, mỗi câu 4 ý tính theo thang lũy tiến Bộ GD&ĐT: 1 ý = 0,10đ; 2 ý = 0,25đ; 3 ý = 0,50đ; 4 ý = 1,00đ; tối đa 3,00đ). Tổng 38 câu (47 lệnh) = 10,00 điểm.',
      parts: [
        {
          id: 'part1',
          type: 'mcq',
          label: 'Phần I — Trắc nghiệm nhiều lựa chọn',
          shortLabel: 'Phần I — Trắc nghiệm (1–35 • 7,00đ)',
          count: 35,
          commandCount: 35,
          points: 7.0
        },
        {
          id: 'part2',
          type: 'true_false_group',
          label: 'Phần II — Trắc nghiệm Đúng/Sai tình huống',
          shortLabel: 'Phần II — Đúng/Sai (36–38 • 3,00đ)',
          count: 3,
          commandCount: 12,
          points: 3.0
        }
     ]
    },
    tagLabels: {
      'ly-thuyet': 'Lý thuyết nền tảng',
      'tt-27-22': 'TT 27/2020 & TT 22/2021',
      'triet-li-xu-huong': '3 triết lí (ĐG kết quả / vì / là học tập) & Xu hướng',
      'phuong-phap': '5 phương pháp KTĐG',
      'cong-cu': 'Bảng kiểm, Thang đo, Rubric & Hồ sơ học tập',
      'tinh-huong-ds': 'Tình huống Đúng/Sai 4 lệnh'
    },
    topics: [
      {
        id: 'chuong1',
        indexNum: '01',
        code: 'Chương I',
        title: 'Những vấn đề chung về đánh giá trong giáo dục',
        shortTitle: 'Vấn đề chung về ĐG',
        focusArea: 'Khái niệm, vai trò, nguyên tắc, 3 triết lí đánh giá & quy trình 8 bước',
        examMcqCount: 11,
        examTfCount: 1,
        examCount: 15,
        examPoints: 3.2,
        color: '#1b365d',
        colorVar: 'var(--ch1)',
        description: 'Khái niệm đánh giá, đo lường, kiểm tra & trắc nghiệm; 3 vai trò & 5 chức năng; 9 nguyên tắc; 3 triết lí đánh giá (đánh giá kết quả học tập, đánh giá vì học tập, đánh giá là học tập) & 7 xu hướng đổi mới; đánh giá năng lực, phẩm chất và quy trình 8 bước.',
        subs: {
          'khai-niem': 'Khái niệm đánh giá, đo lường, kiểm tra & trắc nghiệm',
          'vai-tro-chuc-nang': '3 vai trò & 5 chức năng của KTĐG',
          'nguyen-tac': '9 nguyên tắc đánh giá trong giáo dục',
          'loai-hinh': 'Loại hình đánh giá theo phạm vi & phân loại',
          'triet-li-xu-huong': '3 triết lí đánh giá (kết quả, vì, là học tập) & 7 xu hướng đổi mới',
          'nang-luc-pham-chat': 'Đánh giá năng lực, phẩm chất (GRASPS & 6 tiêu chí so sánh)',
          'quy-trinh-8-buoc': 'Quy trình 8 bước thực hiện hoạt động đánh giá'
        }
      },
      {
        id: 'chuong2',
        indexNum: '02',
        code: 'Chương II',
        title: 'Hình thức và phương pháp đánh giá trong giáo dục',
        shortTitle: 'Hình thức & Phương pháp ĐG',
        focusArea: 'ĐGTX, ĐGĐK, TT 27/2020 & TT 22/2021, các PP kiểm tra đánh giá',
        examMcqCount: 11,
        examTfCount: 1,
        examCount: 15,
        examPoints: 3.2,
        color: '#1e5d57',
        colorVar: 'var(--ch2)',
        description: 'Đánh giá thường xuyên (ĐGTX) & định kì (ĐGĐK); quy định đánh giá HSPT theo Thông tư 27/2020 & Thông tư 22/2021; đa dạng hóa phương pháp hỏi - đáp, kiểm tra viết, quan sát, sản phẩm học tập và hồ sơ học tập.',
        subs: {
          'hinh-thuc-dgtx-dgdk': 'Đánh giá thường xuyên (ĐGTX) & Đánh giá định kì (ĐGĐK)',
          'van-ban-phap-li': 'Quy định đánh giá HSPT (TT 27/2020 & TT 22/2021)',
          'pp-hoi-dap-viet': 'Đa dạng hóa PP; Hỏi - đáp & Kiểm tra viết',
          'pp-quan-sat': 'Phương pháp quan sát',
          'pp-san-pham-ho-so': 'Đánh giá qua sản phẩm học tập & Hồ sơ học tập'
        }
      },
      {
        id: 'chuong3',
        indexNum: '03',
        code: 'Chương III',
        title: 'Xây dựng công cụ và lập kế hoạch đánh giá trong giáo dục',
        shortTitle: 'Công cụ & Kế hoạch ĐG',
        focusArea: 'Câu hỏi, bài tập GRASPS, ma trận đề, Bảng kiểm, Phiếu đánh giá theo tiêu chí (Rubric) & KH đánh giá',
        examMcqCount: 13,
        examTfCount: 1,
        examCount: 17,
        examPoints: 3.6,
        color: '#9a4a22',
        colorVar: 'var(--ch3)',
        description: 'Thiết kế câu hỏi tự luận & trắc nghiệm khách quan (3 mức độ nhận thức); bài tập & đề kiểm tra (ma trận, bản đặc tả, hướng dẫn chấm); Bảng kiểm, Thang đo, Phiếu đánh giá theo tiêu chí (Rubric), Hồ sơ học tập và lập kế hoạch đánh giá chủ đề.',
        subs: {
          'cau-hoi-ktdg': 'Câu hỏi tự luận & Trắc nghiệm khách quan (3 mức độ)',
          'bai-tap-de-kt': 'Bài tập (6 thành phần / GRASPS) & Đề kiểm tra (ma trận, đặc tả, HDC)',
          'cong-cu-qua-trinh': 'Bảng kiểm, Thang đo, Phiếu đánh giá theo tiêu chí (Rubric), Hồ sơ học tập & Kĩ thuật đánh giá',
          'lap-ke-hoach': 'Lập kế hoạch đánh giá chủ đề (quy trình 4 bước & tiêu chí rà soát)'
        }
      }
   ]
  },
  {
    id: 'tthcm',
    code: 'POLI202',
    title: 'Tư tưởng Hồ Chí Minh',
    shortTitle: 'Tư tưởng HCM',
    subtitle: 'Ấn bản 32 MCQ + 2 Chùm ngữ liệu',
    status: 'ready',
    accent: '#9a4a22',
    accentDark: '#e2956b',
    accentVar: 'var(--ch3)',
    eyebrow: 'Học phần POLI202 • 40 câu (32 MCQ + 2 Chùm ngữ liệu) • 60 phút • Thang 10,0 điểm',
    heroTitle: 'Ôn luyện Tư tưởng Hồ Chí Minh bám sát 6 Chương & Chùm ngữ liệu',
    heroLead: 'Ngân hàng 850 câu hỏi gồm 638 câu trắc nghiệm độc lập và 53 chùm ngữ liệu nguyên văn trọng tâm (212 câu).',
    dataScripts: [
      'data/tthcm/chuong1.js?v=4',
      'data/tthcm/chuong2.js?v=4',
      'data/tthcm/chuong3.js?v=4',
      'data/tthcm/chuong4.js?v=4',
      'data/tthcm/chuong5.js?v=4',
      'data/tthcm/chuong6.js?v=4',
      'data/tthcm/chum_ngu_lieu.js?v=5',
      'data/tthcm/chum_ngu_lieu_mo_rong_1.js?v=4',
      'data/tthcm/chum_ngu_lieu_mo_rong_2.js?v=4',
      'data/tthcm/chum_ngu_lieu_mo_rong_3.js?v=4',
      'data/tthcm/chum_ngu_lieu_mo_rong_4.js?v=4',
      'data/tthcm/chum_ngu_lieu_mo_rong_5.js?v=4',
      'data/tthcm/chum_ngu_lieu_mo_rong_6.js?v=4'
    ],
    bankSummary: { totalQuestions: 850 },
    questionTypes: ['mcq', 'passage_cluster'],
    examConfig: {
      durationMin: 60,
      durationOptions: [45, 60, 75, 0],
      maxScore: 10,
      totalItems: 40,
      totalCommands: 40,
      pointsPerUnit: 0.25,
      scoringUnit: 'question',
      unitLabel: 'câu',
      matrixTitle: 'Ma trận động theo trọng tâm: 32 MCQ ngẫu nhiên (8,00đ) + 2 Chùm ngữ liệu trọng tâm × 4 câu (2,00đ) • 40 câu = 10,00đ',
      setupDescription: 'Đề thi thử gồm 32 câu MCQ phân bổ ngẫu nhiên ưu tiên cao các phần trọng tâm (Ch. I, II, III và Đạo đức Ch. VI; phần không trọng tâm chỉ 0–2 câu/phần) và 02 chùm ngữ liệu thuộc các chương trọng tâm (× 4 câu). Mỗi câu đúng 0,25 điểm.',
      parts: [
        {
          id: 'part1',
          type: 'mcq',
          label: 'Phần 1 — Trắc nghiệm độc lập',
          shortLabel: 'Phần 1 — Độc lập (1–32)',
          count: 32,
          commandCount: 32,
          points: 8.0
        },
        {
          id: 'part2',
          type: 'passage_cluster',
          clusterCount: 1,
          label: 'Phần 2 — Câu hỏi chùm 1',
          shortLabel: 'Chùm 1 (33–36)',
          count: 4,
          commandCount: 4,
          points: 1.0
        },
        {
          id: 'part3',
          type: 'passage_cluster',
          clusterCount: 1,
          label: 'Phần 3 — Câu hỏi chùm 2',
          shortLabel: 'Chùm 2 (37–40)',
          count: 4,
          commandCount: 4,
          points: 1.0
        }
      ],
      dynamicMatrix: {
        totalMcq: 32,
        maxNonFocusTotal: 10,
        allowedClusterTopics: ['chuong1', 'chuong2', 'chuong3', 'chuong6'],
        focusSubs: [
          { topic: 'chuong1', sub: 'khai-niem-dh11', min: 2, max: 5, weight: 1.0 },
          { topic: 'chuong1', sub: 'nhan-thuc-dai-hoi', min: 2, max: 5, weight: 1.1 },
          { topic: 'chuong2', sub: 'co-so-li-luan', min: 2, max: 6, weight: 1.2 },
          { topic: 'chuong2', sub: 'qua-trinh-phan-ki', min: 2, max: 6, weight: 1.3 },
          { topic: 'chuong3', sub: 'doc-lap-dan-toc', min: 2, max: 5, weight: 1.0 },
          { topic: 'chuong3', sub: 'cm-giai-phong-dt', min: 2, max: 5, weight: 1.0 },
          { topic: 'chuong3', sub: 'chu-nghia-xa-hoi', min: 2, max: 6, weight: 1.2 },
          { topic: 'chuong6', sub: 'dao-duc', min: 3, max: 7, weight: 1.8 }
        ],
        nonFocusSubs: [
          { topic: 'chuong1', sub: 'doi-tuong-pp-y-nghia', min: 0, max: 2 },
          { topic: 'chuong2', sub: 'co-so-thuc-tien', min: 0, max: 2 },
          { topic: 'chuong4', sub: 'dang-cong-san', min: 0, max: 2 },
          { topic: 'chuong4', sub: 'nha-nuoc-nhan-dan', min: 0, max: 2 },
          { topic: 'chuong5', sub: 'dai-doan-ket-dt', min: 0, max: 2 },
          { topic: 'chuong5', sub: 'doan-ket-quoc-te', min: 0, max: 2 },
          { topic: 'chuong6', sub: 'van-hoa', min: 0, max: 2 },
          { topic: 'chuong6', sub: 'con-nguoi', min: 0, max: 2 }
        ],
        noVdTopics: ['chuong4', 'chuong5']
      },
      diffQuotas: {
        matrix: {
          chuong1: { 1: 1, 2: 3, 3: 2 },
          chuong2: { 1: 1, 2: 4, 3: 2 },
          chuong3: { 1: 1, 2: 4, 3: 3 },
          chuong4: { 1: 1, 2: 1, 3: 0 },
          chuong5: { 1: 1, 2: 1, 3: 0 },
          chuong6: { 1: 1, 2: 3, 3: 3 }
        },
        hard: {
          chuong1: { 1: 0, 2: 2, 3: 4 },
          chuong2: { 1: 0, 2: 3, 3: 4 },
          chuong3: { 1: 0, 2: 3, 3: 5 },
          chuong4: { 1: 1, 2: 1, 3: 0 },
          chuong5: { 1: 1, 2: 1, 3: 0 },
          chuong6: { 1: 0, 2: 2, 3: 5 }
        }
      }
    },
    tagLabels: {
      'ly-luan': 'Lý luận nền tảng',
      'moc-lich-su': 'Mốc lịch sử & Đại hội',
      'so-sanh-khai-niem': 'Phân biệt khái niệm',
      'trong-tam-kho': 'Trọng tâm câu khó',
      'chum-ngu-lieu': 'Chùm câu hỏi gắn ngữ liệu'
    },
    topics: [
      {
        id: 'chuong1',
        indexNum: '01',
        code: 'Chương I',
        title: 'Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập TTHCM',
        shortTitle: 'Khái niệm & PPL nghiên cứu',
        focusArea: 'Khái niệm ĐH XI, nhận thức qua các kì Đại hội & 5 nguyên tắc PPL',
        examMcqCount: 6,
        examCount: 8,
        examPoints: 2.0,
        examRangeLabel: 'Trọng tâm • Ngẫu nhiên ~4–11 MCQ + Chùm',
        examRangeShort: '~4–11 MCQ + Chùm',
        examPointsRangeLabel: 'Linh hoạt',
        highDifficultyFocus: true,
        highDifficultyNote: 'Trọng tâm: Khái niệm & ĐH VII, IX, XI',
        color: '#1b365d',
        colorVar: 'var(--ch1)',
        description: 'Khái niệm TTHCM (3 nội hàm Đại hội XI); quá trình nhận thức của Đảng qua các kì Đại hội (II, IV, V, VI, VII, IX, X, XI, XIII); đối tượng, 5 nguyên tắc phương pháp luận và ý nghĩa học tập.',
        subs: {
          'khai-niem-dh11': 'Khái niệm TTHCM (3 nội hàm Đại hội XI)',
          'nhan-thuc-dai-hoi': 'Quá trình nhận thức qua các kì Đại hội (II, IV, V, VI, VII, IX, X, XI, XIII)',
          'doi-tuong-pp-y-nghia': 'Đối tượng, 5 nguyên tắc PPL, phương pháp & ý nghĩa học tập'
        }
      },
      {
        id: 'chuong2',
        indexNum: '02',
        code: 'Chương II',
        title: 'Cơ sở, quá trình hình thành và phát triển TTHCM',
        shortTitle: 'Cơ sở & Quá trình hình thành',
        focusArea: 'Thực tiễn 1858/1917, nguồn gốc lí luận & 5 thời kì phát triển',
        examMcqCount: 7,
        examCount: 9,
        examPoints: 2.25,
        examRangeLabel: 'Trọng tâm • Ngẫu nhiên ~4–12 MCQ + Chùm',
        examRangeShort: '~4–12 MCQ + Chùm',
        examPointsRangeLabel: 'Linh hoạt',
        highDifficultyFocus: true,
        highDifficultyNote: 'Trọng tâm: Cơ sở lí luận & Phân kì',
        color: '#1e5d57',
        colorVar: 'var(--ch2)',
        description: 'Cơ sở thực tiễn Việt Nam (từ 1858) & thế giới (CMT10 Nga 1917); truyền thống dân tộc, tinh hoa văn hóa nhân loại (Nho giáo, Phật giáo) & CN Mác – Lênin; 5 thời kì hình thành và phát triển.',
        subs: {
          'co-so-thuc-tien': 'Cơ sở thực tiễn Việt Nam (từ 1858) & thế giới (CMT10 Nga 1917)',
          'co-so-li-luan': 'Truyền thống dân tộc, tinh hoa nhân loại (Nho giáo, Phật giáo) & CN Mác – Lênin',
          'qua-trinh-phan-ki': 'Các thời kì hình thành & phát triển (trước 1911, 1911–1920, 1920–1930, 1930–1941, 1941–1969)'
        }
      },
      {
        id: 'chuong3',
        indexNum: '03',
        code: 'Chương III',
        title: 'Tư tưởng Hồ Chí Minh về độc lập dân tộc và chủ nghĩa xã hội',
        shortTitle: 'Độc lập DT & CNXH',
        focusArea: '4 luận điểm ĐLDT, 5 luận điểm CMGPDT & bản chất, động lực CNXH',
        examMcqCount: 8,
        examCount: 10,
        examPoints: 2.5,
        examRangeLabel: 'Trọng tâm (I, III) • Ngẫu nhiên ~6–13 MCQ + Chùm',
        examRangeShort: '~6–13 MCQ + Chùm',
        examPointsRangeLabel: 'Linh hoạt',
        highDifficultyFocus: true,
        highDifficultyNote: 'Trọng tâm: Mục I (GPDT) & III (CNXH)',
        color: '#9a4a22',
        colorVar: 'var(--ch3)',
        description: '4 luận điểm về độc lập dân tộc; 5 luận điểm về cách mạng giải phóng dân tộc; bản chất, đặc trưng, mục tiêu, động lực & thời kì quá độ lên CNXH.',
        subs: {
          'doc-lap-dan-toc': '4 luận điểm về độc lập dân tộc',
          'cm-giai-phong-dt': '5 luận điểm về cách mạng giải phóng dân tộc',
          'chu-nghia-xa-hoi': 'Bản chất, đặc trưng, mục tiêu, động lực & thời kì quá độ lên CNXH'
        }
      },
      {
        id: 'chuong4',
        indexNum: '04',
        code: 'Chương IV',
        title: 'Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của nhân dân, do nhân dân, vì nhân dân',
        shortTitle: 'Đảng CSVN & Nhà nước',
        focusArea: 'Xây dựng Đảng trong sạch vững mạnh; Nhà nước của dân, do dân, vì dân',
        examMcqCount: 2,
        examCount: 2,
        examPoints: 0.5,
        examRangeLabel: 'Không trọng tâm • 0–2 câu/mục (0–4 MCQ)',
        examRangeShort: '0–4 MCQ (0 chùm)',
        examPointsRangeLabel: '0–1,00đ',
        highDifficultyFocus: false,
        color: '#5b427a',
        colorVar: 'var(--ch4)',
        description: 'Tính tất yếu, vai trò lãnh đạo & xây dựng Đảng trong sạch, vững mạnh; bản chất giai cấp công nhân của Nhà nước; Nhà nước của dân, do dân ("Dân là chủ" / "Dân làm chủ"), vì dân.',
        subs: {
          'dang-cong-san': 'Tính tất yếu, vai trò lãnh đạo & xây dựng Đảng trong sạch, vững mạnh',
          'nha-nuoc-nhan-dan': 'Bản chất giai cấp; Nhà nước của dân, do dân ("Dân là chủ" / "Dân làm chủ"), vì dân'
        }
      },
      {
        id: 'chuong5',
        indexNum: '05',
        code: 'Chương V',
        title: 'Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc và đoàn kết quốc tế',
        shortTitle: 'Đại đoàn kết DT & Quốc tế',
        focusArea: 'Vai trò ("điểm mẹ"), Mặt trận DT thống nhất & nguyên tắc ĐKQT',
        examMcqCount: 2,
        examCount: 2,
        examPoints: 0.5,
        examRangeLabel: 'Không trọng tâm • 0–2 câu/mục (0–4 MCQ)',
        examRangeShort: '0–4 MCQ (0 chùm)',
        examPointsRangeLabel: '0–1,00đ',
        highDifficultyFocus: false,
        color: '#2e5e82',
        colorVar: 'var(--ch5)',
        description: 'Vai trò ("điểm mẹ"), lực lượng, điều kiện & Mặt trận dân tộc thống nhất; sự cần thiết, lực lượng, hình thức & nguyên tắc đoàn kết quốc tế.',
        subs: {
          'dai-doan-ket-dt': 'Vai trò ("điểm mẹ"), lực lượng, điều kiện & Mặt trận dân tộc thống nhất',
          'doan-ket-quoc-te': 'Sự cần thiết, lực lượng, hình thức & nguyên tắc đoàn kết quốc tế'
        }
      },
      {
        id: 'chuong6',
        indexNum: '06',
        code: 'Chương VI',
        title: 'Tư tưởng Hồ Chí Minh về văn hóa, đạo đức, con người',
        shortTitle: 'Văn hóa, Đạo đức, Con người',
        focusArea: '3 vai trò văn hóa; đức – tài, 4 chuẩn mực, 3 nguyên tắc đạo đức; con người',
        examMcqCount: 7,
        examCount: 9,
        examPoints: 2.25,
        examRangeLabel: 'Trọng tâm (Đạo đức) • Ngẫu nhiên ~3–11 MCQ + Chùm',
        examRangeShort: '~3–11 MCQ + Chùm',
        examPointsRangeLabel: 'Linh hoạt',
        highDifficultyFocus: true,
        highDifficultyNote: 'Trọng tâm: Tư tưởng về Đạo đức',
        color: '#7c394a',
        colorVar: 'var(--ch6)',
        description: 'Quan niệm, 3 vai trò & xây dựng nền văn hóa mới; vai trò đạo đức (đức – tài), 4 chuẩn mực & 3 nguyên tắc xây dựng đạo đức cách mạng; quan niệm, vai trò & xây dựng con người.',
        subs: {
          'van-hoa': 'Quan niệm, 3 vai trò & xây dựng nền văn hóa mới',
          'dao-duc': 'Vai trò (đức – tài), 4 chuẩn mực & 3 nguyên tắc xây dựng đạo đức cách mạng',
          'con-nguoi': 'Quan niệm, vai trò & xây dựng con người'
        }
      }
   ]
  },
  {
    id: 'lsd',
    code: 'POLI204',
    title: 'Lịch sử Đảng Cộng sản Việt Nam',
    shortTitle: 'Lịch sử ĐCSVN',
    subtitle: 'Ấn bản ôn luyện 50 câu',
    status: 'ready',
    accent: '#5b427a',
    accentDark: '#b99ce2',
    accentVar: 'var(--ch4)',
    eyebrow: 'Học phần POLI204 • 50 câu • 60 phút • Thang 10,0 điểm',
    heroTitle: 'Ôn luyện Lịch sử Đảng Cộng sản Việt Nam bám sát 5 Chương & 15 Bài học',
    heroLead: 'Ngân hàng 485 câu trắc nghiệm 4 phương án A–D (410 câu chuẩn đề cương + 75 câu Vận dụng cao) phủ trọn 5 chương và 15 bài học từ năm 1930 đến nay.',
    subUnitLabel: 'bài',
    dataScripts: [
      'data/lsd/chuong0_nhap_mon.js?v=3',
      'data/lsd/chuong1_1930_1945.js?v=3',
      'data/lsd/chuong2_1945_1975.js?v=3',
      'data/lsd/chuong3_1975_nay.js?v=3',
      'data/lsd/chuong4_tong_ket.js?v=3'
    ],
    bankSummary: { totalQuestions: 750 },
    questionTypes: ['mcq'],
    examConfig: {
      durationMin: 60,
      durationOptions: [45, 60, 75, 0],
      maxScore: 10,
      totalItems: 50,
      totalCommands: 50,
      pointsPerUnit: 0.2,
      scoringUnit: 'question',
      unitLabel: 'câu',
      matrixTitle: 'Cơ cấu đề chuẩn: 5 - 15 - 13 - 13 - 4 (50 câu × 0,20đ = 10,00đ)',
      setupDescription: 'Hệ thống rút ngẫu nhiên đúng tỉ trọng 5 - 15 - 13 - 13 - 4 phủ kín 5 chương và 15 bài học, tự động xáo thứ tự câu hỏi và 4 phương án. Mỗi câu đúng được 0,20 điểm. Bài đang làm được tự động lưu nháp khi tải lại trang.',
      parts: [
        {
          id: 'part1',
          type: 'mcq',
          label: 'Trắc nghiệm nhiều lựa chọn',
          shortLabel: 'Trắc nghiệm (1–50)',
          count: 50,
          commandCount: 50,
          points: 10.0
        }
      ],
      diffQuotas: {
        matrix: {
          chuong0: { 1: 2, 2: 2, 3: 1 },
          chuong1: { 1: 7, 2: 5, 3: 3 },
          chuong2: { 1: 6, 2: 5, 3: 2 },
          chuong3: { 1: 6, 2: 4, 3: 3 },
          chuong4: { 1: 2, 2: 1, 3: 1 }
        },
        hard: {
          chuong0: { 1: 0, 2: 3, 3: 2 },
          chuong1: { 1: 0, 2: 9, 3: 6 },
          chuong2: { 1: 0, 2: 8, 3: 5 },
          chuong3: { 1: 0, 2: 7, 3: 6 },
          chuong4: { 1: 0, 2: 2, 3: 2 }
        }
      }
    },
    tagLabels: {
      'nhap-mon': 'Nhập môn & Phương pháp',
      'giai-doan-1930-1945': 'Giai đoạn 1930 – 1945',
      'khang-chien-1945-1975': 'Hai cuộc kháng chiến (1945 – 1975)',
      'doi-moi-1975-nay': 'Quá độ CNXH & Đổi mới (1975 – nay)',
      'tong-ket-bai-hoc': 'Tổng kết & 5 bài học lớn',
      'van-dung-cao': 'Vận dụng cao (75 câu)'
    },
    topics: [
      {
        id: 'chuong0',
        indexNum: '00',
        code: 'Chương Nhập môn',
        title: 'Đối tượng, chức năng, nhiệm vụ và phương pháp nghiên cứu Lịch sử Đảng',
        shortTitle: 'Nhập môn Lịch sử Đảng',
        focusArea: 'Đối tượng, 4 chức năng, 4 nhiệm vụ & phương pháp lịch sử – logic',
        examCount: 5,
        examPoints: 1.0,
        color: '#1b365d',
        colorVar: 'var(--ch1)',
        description: 'Đối tượng nghiên cứu, 4 chức năng (nhận thức, giáo dục, dự báo, phê phán), 4 nhiệm vụ cơ bản, tính đảng – tính khoa học và phương pháp lịch sử – logic.',
        subs: {
          'bai-1': 'Bài 1: Đối tượng, chức năng, nhiệm vụ và phương pháp nghiên cứu Lịch sử Đảng'
        }
      },
      {
        id: 'chuong1',
        indexNum: '01',
        code: 'Chương 1',
        title: 'Đảng Cộng sản Việt Nam ra đời và lãnh đạo đấu tranh giành chính quyền (1930 – 1945)',
        shortTitle: 'Giai đoạn 1930 – 1945',
        focusArea: 'Thành lập Đảng, Cương lĩnh 2/1930, 1930–1939 & Cách mạng Tháng Tám',
        examCount: 15,
        examPoints: 3.0,
        color: '#1e5d57',
        colorVar: 'var(--ch2)',
        description: 'Bối cảnh lịch sử và quá trình Nguyễn Ái Quốc chuẩn bị thành lập Đảng; Cương lĩnh 2/1930 vs Luận cương 10/1930; phong trào 1930–1931, 1936–1939; chuyển hướng 1939–1945 và Cách mạng Tháng Tám.',
        subs: {
          'bai-2': 'Bài 2: Bối cảnh lịch sử và quá trình Nguyễn Ái Quốc chuẩn bị thành lập Đảng',
          'bai-3': 'Bài 3: Hội nghị thành lập Đảng và Cương lĩnh chính trị đầu tiên (2/1930) vs Luận cương (10/1930)',
          'bai-4': 'Bài 4: Phong trào cách mạng 1930–1931 và Cuộc vận động dân chủ 1936–1939',
          'bai-5': 'Bài 5: Chuyển hướng chỉ đạo chiến lược (1939–1945) và Thắng lợi Cách mạng Tháng Tám'
        }
      },
      {
        id: 'chuong2',
        indexNum: '02',
        code: 'Chương 2',
        title: 'Đảng lãnh đạo hai cuộc kháng chiến chống ngoại xâm, thống nhất đất nước (1945 – 1975)',
        shortTitle: 'Hai cuộc kháng chiến (1945 – 1975)',
        focusArea: 'Bảo vệ chính quyền 1945–1946, Điện Biên Phủ 1954 & Đại thắng 1975',
        examCount: 13,
        examPoints: 2.6,
        color: '#9a4a22',
        colorVar: 'var(--ch3)',
        description: 'Bảo vệ chính quyền non trẻ (1945–1946); đường lối kháng chiến chống Pháp và Điện Biên Phủ (1946–1954); cách mạng hai miền Nam – Bắc (1954–1965); kháng chiến chống Mỹ trên cả nước và Đại thắng Mùa Xuân 1975.',
        subs: {
          'bai-6': 'Bài 6: Bảo vệ chính quyền cách mạng non trẻ (1945–1946)',
          'bai-7': 'Bài 7: Đường lối kháng chiến chống thực dân Pháp và Chiến thắng Điện Biên Phủ (1946–1954)',
          'bai-8': 'Bài 8: Lãnh đạo cách mạng hai miền Nam – Bắc giai đoạn 1954–1965',
          'bai-9': 'Bài 9: Lãnh đạo kháng chiến chống Mỹ, cứu nước trên cả nước (1965–1975) và Đại thắng Mùa Xuân 1975'
        }
      },
      {
        id: 'chuong3',
        indexNum: '03',
        code: 'Chương 3',
        title: 'Đảng lãnh đạo cả nước quá độ lên chủ nghĩa xã hội và tiến hành công cuộc Đổi mới (1975 – nay)',
        shortTitle: 'Quá độ CNXH & Đổi mới (1975 – nay)',
        focusArea: 'Trước Đổi mới 1975–1986, Đại hội VI–XIII & Cương lĩnh 1991, 2011',
        examCount: 13,
        examPoints: 2.6,
        color: '#5b427a',
        colorVar: 'var(--ch4)',
        description: 'Xây dựng CNXH và bảo vệ Tổ quốc (1975–1986); Đại hội VI (1986) khởi xướng Đổi mới; Cương lĩnh 1991 và CNH, HĐH (ĐH VII–VIII); KTTT định hướng XHCN và hội nhập (ĐH IX–X); Cương lĩnh 2011 và ĐH XI, XII, XIII.',
        subs: {
          'bai-10': 'Bài 10: Xây dựng CNXH và bảo vệ Tổ quốc giai đoạn trước Đổi mới (1975–1986)',
          'bai-11': 'Bài 11: Đại hội VI (1986) – Khởi xướng đường lối Đổi mới toàn diện đất nước',
          'bai-12': 'Bài 12: Cương lĩnh 1991 và Đẩy mạnh Công nghiệp hóa, Hiện đại hóa (Đại hội VII & VIII)',
          'bai-13': 'Bài 13: Phát triển kinh tế thị trường định hướng XHCN và Hội nhập quốc tế (Đại hội IX & X)',
          'bai-14': 'Bài 14: Cương lĩnh 2011 và Đẩy mạnh toàn diện, đồng bộ Đổi mới (Đại hội XI, XII, XIII)'
        }
      },
      {
        id: 'chuong4',
        indexNum: '04',
        code: 'Chương 4',
        title: 'Tổng kết: Những thắng lợi vĩ đại và bài học lớn của cách mạng Việt Nam',
        shortTitle: 'Tổng kết & 5 bài học lớn',
        focusArea: '3 thắng lợi vĩ đại & 5 bài học kinh nghiệm lớn của Đảng (1930 – nay)',
        examCount: 4,
        examPoints: 0.8,
        color: '#2e5e82',
        colorVar: 'var(--ch5)',
        description: 'Tổng kết 3 thắng lợi vĩ đại có ý nghĩa lịch sử và tầm vóc thời đại của cách mạng Việt Nam cùng 5 bài học kinh nghiệm lớn về sự lãnh đạo của Đảng.',
        subs: {
          'bai-15': 'Bài 15: Những thắng lợi vĩ đại và 5 bài học kinh nghiệm lớn của Đảng (1930 – nay)'
        }
      }
    ]
  },
  {
    id: 'ppdh1',
    code: 'MATH352A',
    title: 'Lí luận & Phương pháp dạy học môn Toán I',
    shortTitle: 'LL & PPDH Toán I',
    subtitle: 'Tự luận · 90 phút · Chuẩn CLC',
    subjectFormat: 'essay',
    status: 'ready',
    dataScripts: [
      'data/ppdh1/theory_41.js?v=2',
      'data/ppdh1/practical_q4.js?v=2',
      'data/ppdh1/past_exams.js?v=1'
    ],
    bankSummary: { theoryTotal: 41, q4Total: 22 },
    accent: '#1b365d',
    accentVar: 'var(--primary)',
    examConfig: {
      totalItems: 4,
      totalCommands: 4,
      unitLabel: 'câu tự luận',
      durationMin: 90,
      totalPoints: 10
    },
    dataSources: [],
    topics: [
      {
        id: 'ch1',
        indexNum: '01',
        code: 'Chương 1',
        title: 'Đại cương về Phương pháp dạy học môn Toán',
        shortTitle: 'Đại cương PPDH môn Toán',
        focusArea: 'Đối tượng Toán học & PPDH, nhiệm vụ nghiên cứu và nhiệm vụ trong trường Sư phạm',
        weightLabel: '3 câu • Pool C1',
        examCount: 3,
        examPoints: 2.0,
        color: '#1b365d',
        colorVar: 'var(--ch1)',
        description: 'Đối tượng của Toán học và đối tượng của PPDH môn Toán; nhiệm vụ nghiên cứu khoa học và nhiệm vụ đào tạo bộ môn PPDH môn Toán trong nhà trường Sư phạm.'
      },
      {
        id: 'ch2',
        indexNum: '02',
        code: 'Chương 2',
        title: 'Mục tiêu, nội dung và các hoạt động học tập môn Toán',
        shortTitle: 'Mục tiêu, nội dung & hoạt động',
        focusArea: 'CT GDPT 2018, 5 phẩm chất, năng lực toán học, nhận diện – thể hiện & hoạt động trí tuệ',
        weightLabel: '6 câu • C1 & C2–3',
        examCount: 6,
        examPoints: 3.0,
        color: '#1e5d57',
        colorVar: 'var(--ch2)',
        description: 'Mục tiêu CT GDPT môn Toán 2018, 5 phẩm chất chủ yếu, năng lực chung và 5 thành tố năng lực toán học; các dạng hoạt động nhận diện – thể hiện và hoạt động trí tuệ chung.'
      },
      {
        id: 'ch3',
        indexNum: '03',
        code: 'Chương 3',
        title: 'Các phương pháp dạy học môn Toán',
        shortTitle: 'Các PPDH môn Toán',
        focusArea: 'PPDH truyền thống, PH&GQVĐ, hợp tác, chương trình hóa ≥ 7 liều, dạy học phân hóa',
        weightLabel: '16 câu • Trọng tâm',
        examCount: 16,
        examPoints: 3.0,
        color: '#9a4a22',
        colorVar: 'var(--ch3)',
        description: 'Tổng thể PPDH truyền thống; dạy học phát hiện và giải quyết vấn đề, dạy học hợp tác; dạy học chương trình hóa (phân nhánh & đường thẳng ≥ 7 liều) và dạy học phân hóa.'
      },
      {
        id: 'ch4',
        indexNum: '04',
        code: 'Chương 4',
        title: 'Dạy học những tình huống điển hình trong môn Toán',
        shortTitle: 'Tình huống điển hình',
        focusArea: 'Khái niệm, định lí (2 con đường), thuật giải/tựa thuật giải & 4 bước giải toán Polya',
        weightLabel: '6 câu • Trọng tâm',
        examCount: 6,
        examPoints: 3.0,
        color: '#5b427a',
        colorVar: 'var(--ch4)',
        description: 'Dạy học khái niệm (con đường quy nạp, suy diễn, kiến thiết); 2 con đường dạy học định lí; thuật giải & quy tắc tựa thuật giải; phương pháp 4 bước giải bài toán của G. Polya.'
      },
      {
        id: 'ch5',
        indexNum: '05',
        code: 'Chương 5',
        title: 'Kiểm tra, đánh giá trong dạy học môn Toán',
        shortTitle: 'Kiểm tra & Đánh giá',
        focusArea: 'Phương pháp, công cụ và 4 kĩ thuật đánh giá (Bảng hỏi ngắn, Ma trận, Bảng kiểm, Thang đo)',
        weightLabel: '3 câu • GT mới',
        examCount: 3,
        examPoints: 3.0,
        color: '#2e5e82',
        colorVar: 'var(--ch5)',
        description: 'Các phương pháp, công cụ và 4 kĩ thuật kiểm tra đánh giá (Bảng hỏi ngắn, Ma trận ghi nhớ, Bảng kiểm, Thang đo).'
      },
      {
        id: 'ch6',
        indexNum: '06',
        code: 'Chương 6',
        title: 'Phương tiện dạy học và CNTT trong dạy học Toán',
        shortTitle: 'Phương tiện dạy học & CNTT',
        focusArea: 'Khái niệm, chức năng PTDH, ưu điểm CNTT-TT và kế hoạch tích hợp GeoGebra',
        weightLabel: '7 câu • GT mới',
        examCount: 7,
        examPoints: 2.0,
        color: '#7c394a',
        colorVar: 'var(--ch6)',
        description: 'Khái niệm, vai trò, chức năng phương tiện dạy học; ưu điểm kĩ thuật, hình thức sử dụng CNTT-TT và lập kế hoạch tích hợp GeoGebra.'
      }
    ]
   },
  {
    id: 'math211a',
    code: 'MATH211A',
    title: 'Cấu trúc đại số cơ bản',
    shortTitle: 'Cấu trúc đại số',
    subjectFormat: 'math-proof',
    subtitle: 'Chứng minh · 120 phút · Chuẩn K75 CLC',
    status: 'ready',
    accent: '#285e61',
    accentVar: 'var(--accent)',
    dataKeys: ['math211a'],
    dataScripts: [
      'data/math211a/concepts.js?v=4',
      'data/math211a/algorithms.js?v=3',
      'data/math211a/examples.js?v=2',
      'data/math211a/calc_exercises.js?v=1',
      'data/math211a/proof_exercises.js?v=1',
      'data/math211a/past_exams.js?v=1',
      'data/math211a/exam_bank.js?v=1'
    ],
    bankSummary: { conceptTotal: 35, exTotal: 63, totalItems: 142 },
    examConfig: {
      totalItems: 4,
      totalCommands: 4,
      unitLabel: 'câu CM',
      durationMin: 120,
      maxScore: 10
    },
    topics: [
      {
        id: 'ch1',
        indexNum: '01',
        code: 'Chương I',
        title: 'Tập hợp – Logic – Quan hệ – Ánh xạ',
        shortTitle: 'Quan hệ & Ánh xạ',
        focusArea: 'Quan hệ tương đương, tập thương X/~, ánh xạ & phép toán hai ngôi',
        weightLabel: 'Ch. I • Nền tảng',
        examCount: 4,
        examPoints: 1.5,
        color: '#2e5e82',
        colorVar: 'var(--ch1)',
        description: 'Quan hệ tương đương, tập thương, phân tách chính tắc ánh xạ và bẫy hệ tiên đề phép toán hai ngôi (đơn vị trái – nghịch đảo phải).'
      },
      {
        id: 'ch2',
        indexNum: '02',
        code: 'Chương II',
        title: 'Nửa nhóm và Nhóm',
        shortTitle: 'Nửa nhóm & Nhóm',
        focusArea: 'Nhóm con, cyclic, chuẩn tắc, Lagrange, đẳng cấu thứ nhất, nhóm đối xứng S_n',
        weightLabel: 'Ch. II • Trọng tâm',
        examCount: 11,
        examPoints: 3.0,
        color: '#285e61',
        colorVar: 'var(--ch2)',
        description: 'Tiêu chuẩn nhóm con, cấp phần tử, nhóm cyclic Ω_n, nhóm con chuẩn tắc, Định lí Lagrange, Định lí đẳng cấu thứ nhất và nhóm S_n.'
      },
      {
        id: 'ch3',
        indexNum: '03',
        code: 'Chương III',
        title: 'Vành và Trường',
        shortTitle: 'Vành & Trường',
        focusArea: 'Miền nguyên, ước của 0, khả nghịch, ideal nguyên tố & cực đại, vành thương',
        weightLabel: 'Ch. III • Trọng tâm',
        examCount: 11,
        examPoints: 2.5,
        color: '#7c394a',
        colorVar: 'var(--ch3)',
        description: 'Vành, miền nguyên, trường, đặc số, ước của 0 & đơn vị trong Z_n, ideal hai phía, Định lí đẳng cấu vành, ideal nguyên tố, ideal cực đại và Prime Avoidance.'
      },
      {
        id: 'ch5',
        indexNum: '05',
        code: 'Chương V',
        title: 'Một vài lớp vành đặc biệt',
        shortTitle: 'ED · PID · UFD',
        focusArea: 'Chuỗi Trường ⊂ ED ⊂ PID ⊂ UFD ⊂ Miền nguyên (V §1 Noether tham khảo nhẹ)',
        weightLabel: 'Ch. V • Bỏ Ch. IV',
        examCount: 10,
        examPoints: 2.0,
        color: '#5b427a',
        colorVar: 'var(--ch4)',
        description: 'Quan hệ chia hết, bất khả quy vs nguyên tố, vành Euclid bằng chuẩn N(α), vành chính (PID), vành Gauss (UFD), phản ví dụ không ED/UFD và V §1 Vành Noether (nhẹ).'
      },
      {
        id: 'ch6',
        indexNum: '06',
        code: 'Chương VI',
        title: 'Đa thức',
        shortTitle: 'Vành đa thức',
        focusArea: 'A[x], Bổ đề Gauss, tiêu chuẩn Eisenstein, phân tích trên Q, R, C và nhiều biến',
        weightLabel: 'Ch. VI • Trọng tâm',
        examCount: 8,
        examPoints: 2.0,
        color: '#8a5a2b',
        colorVar: 'var(--ch5)',
        description: 'Vành đa thức A[x], đặc trưng A[x] PID ⇔ A trường, I[x] nguyên tố, Bổ đề Gauss, Eisenstein + đổi biến, phân tích trên Q[x], R[x], C[x] và đa thức nhiều biến.'
      }
    ]
  }
];

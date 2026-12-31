/* ==========================================================================
   Zincate UI/UX Preview Samples (Isolated Demo Only — Never written to localStorage)
   - Used exclusively when opening "Xem trước dạng câu hỏi (Demo)" on coming_soon subjects
   - Replace/expand official subject banks later inside window.QUIZ_DATA[subjectId]
   ========================================================================== */

window.QUIZ_PREVIEW_SAMPLES = {
  dggd: [
    {
      id: 'COMM005-DEMO-TF01',
      type: 'true_false_group',
      topic: 'chuong2',
      sub: 'pp-san-pham-ho-so',
      difficulty: 3,
      tag: 'tinh-huong-ds',
      context: 'Khi dạy học chủ đề về bảo vệ môi trường và **suy giảm đa dạng sinh học ở xã/phường nơi học sinh sinh sống**, giáo viên tổ chức cho học sinh làm việc theo **nhóm (4–5 học sinh)** để thực hiện chuỗi 5 nhiệm vụ gắn với thực tiễn địa phương:',
      tasks: [
        { label: 'Nhiệm vụ 1', text: 'Khảo sát, thu thập thông tin tại địa phương để xác định ít nhất 2 biểu hiện và nguyên nhân gây suy giảm đa dạng sinh học.' },
        { label: 'Nhiệm vụ 2', text: 'Đề xuất tối thiểu 3 biện pháp khả thi và phân tích tính khả thi của từng biện pháp đối với điều kiện xã/phường.' },
        { label: 'Nhiệm vụ 3', text: 'Xây dựng kế hoạch hành động của nhóm (nêu rõ mục tiêu, nội dung công việc, người thực hiện, thời gian, kết quả dự kiến).' },
        { label: 'Nhiệm vụ 4', text: 'Hoàn thiện sản phẩm học tập gồm 1 báo cáo viết (2–3 trang) và 1 bài trình bày (poster hoặc slide).' },
        { label: 'Nhiệm vụ 5', text: 'Đại diện nhóm trình bày sản phẩm, trao đổi và phản biện trước các nhóm khác.' }
      ],
      prompt: 'Xác định tính Đúng hoặc Sai của các nhận định sư phạm sau về việc lựa chọn hình thức, phương pháp và công cụ đánh giá:',
      statements: [
        {
          key: 'a',
          text: 'Sử dụng bài kiểm tra trắc nghiệm khách quan sau khi học sinh hoàn thành chuỗi nhiệm vụ là hình thức đánh giá phù hợp nhất cho hoạt động này.',
          answer: false,
          misconception: 'NHẦM_PHƯƠNG_PHÁP_VÀ_SẢN_PHẨM',
          explanation: 'Sai. Chuỗi nhiệm vụ nhằm đánh giá **năng lực vận dụng kiến thức vào thực tiễn**, kĩ năng hợp tác, lập kế hoạch và tạo lập sản phẩm (báo cáo, poster/slide). Bài kiểm tra trắc nghiệm sau khi kết thúc chỉ đo được mức độ ghi nhớ/hiểu lí thuyết, không đánh giá xác thực quá trình thực hiện và chất lượng sản phẩm thực tiễn.'
        },
        {
          key: 'b',
          text: 'Sử dụng Rubric (bảng tiêu chí đánh giá theo mức độ) giúp nâng cao tính minh bạch và khách quan khi đánh giá sản phẩm học tập ở Nhiệm vụ 4.',
          answer: true,
          misconception: 'TỐI_ƯU',
          explanation: 'Đúng. Báo cáo viết và poster/slide ở Nhiệm vụ 4 là những **sản phẩm học tập mở**, có nhiều khía cạnh chất lượng (nội dung khoa học, cấu trúc, minh họa, trình bày). Rubric công khai rõ tiêu chí và mô tả các mức độ đạt được sẽ giảm cảm tính và đảm bảo tính minh bạch, khách quan.'
        },
        {
          key: 'c',
          text: 'Với Nhiệm vụ 5, phương pháp hỏi đáp là lựa chọn phù hợp nhất để đánh giá toàn diện hoạt động trình bày, trao đổi và phản biện của nhóm với các nhóm khác.',
          answer: false,
          misconception: 'THIẾU_PHƯƠNG_PHÁP_QUAN_SÁT',
          explanation: 'Sai. Hoạt động trình bày, lắng nghe, trao đổi và phản biện diễn ra qua hành vi giao tiếp trực tiếp trên lớp cần đánh giá chủ yếu bằng **phương pháp quan sát** (kết hợp bảng kiểm/rubric trình bày và đánh giá đồng đẳng); phương pháp hỏi đáp chỉ hỗ trợ khai thác thêm ở một số câu hỏi chất vấn chứ không bao quát toàn bộ quá trình thuyết trình và phản biện giữa các nhóm.'
        },
        {
          key: 'd',
          text: 'Thang đánh giá với các mức độ khác nhau là công cụ phù hợp để đánh giá quá trình thực hiện Nhiệm vụ 1, 2 và 3 của học sinh.',
          answer: true,
          misconception: 'TỐI_ƯU',
          explanation: 'Đúng. Trong quá trình khảo sát (NV1), phân tích biện pháp (NV2) và lập kế hoạch hành động (NV3), giáo viên cần theo dõi mức độ thực hiện từng bước (từ chưa đạt đến thực hiện tốt, có tính khả thi cao). **Thang đánh giá (Rating scale)** biểu thị mức độ đạt được giúp ghi nhận sát tiến trình rèn luyện kĩ năng của nhóm.'
        }
      ],
      takeaway: 'Đánh giá hoạt động học tập thực tiễn theo nhóm cần gắn đúng bộ công cụ theo từng pha: **Thang đánh giá / Bảng kiểm** cho quá trình (NV1–NV3), **Rubric** cho sản phẩm mở (NV4), và **Quan sát kết hợp tiêu chí phản biện** cho trình bày (NV5).',
      source: 'Tài liệu học phần Đánh giá trong giáo dục (COMM005) — Chương II & III'
    }
  ],
  tthcm: [
    {
      id: 'POLI202-DEMO-CL01',
      type: 'passage_cluster',
      topic: 'chuong1',
      topics: ['chuong1', 'chuong3'],
      difficulty: 3,
      tag: 'chum-ngu-lieu',
      title: 'Chùm ngữ liệu 1 (Câu 33–36) — Mẫu giao diện Split-Reading',
      passage:
        '(1) [Ngữ liệu mẫu UI — Đoạn 1] Tư tưởng Hồ Chí Minh là hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam, kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể nước ta. (2) Độc lập dân tộc gắn liền với chủ nghĩa xã hội là sợi chỉ đỏ xuyên suốt, khẳng định mục tiêu tối thượng của con đường cách mạng mà Người đã lựa chọn. (3) Trong bối cảnh thực tiễn mới, việc kiên định nền tảng tư tưởng của Đảng vừa là yêu cầu nguyên tắc, vừa đòi hỏi đổi mới tư duy phát triển. (4) Mọi chủ trương, đường lối đều phải xuất phát từ thực tiễn sinh động của đất nước và lợi ích chính đáng của nhân dân.\n\n' +
        '(5) [Ngữ liệu mẫu UI — Đoạn 2] Bước vào kỉ nguyên phát triển mới, toàn Đảng và toàn dân tộc cần khơi dậy khát vọng cống hiến và ý chí tự lực, tự cường. (6) Chỉ khi kết hợp chặt chẽ sức mạnh đại đoàn kết toàn dân tộc với sức mạnh thời đại, sự nghiệp xây dựng và bảo vệ Tổ quốc mới tạo ra đột phá bền vững. (7) Kiên quyết đấu tranh phản bác các quan điểm sai trái, thù địch là nhiệm vụ thường xuyên để bảo vệ vững chắc trận địa tư tưởng. (8) Giữ vững bản lĩnh chính trị, nêu cao trách nhiệm nêu gương chính là cách thiết thực nhất để tư tưởng của Người tiếp tục soi đường cho hành động hôm nay.',
      source: '[Mẫu minh họa giao diện Split-Reading — Chờ nạp nguyên văn trích *"Bác vẫn cùng chúng cháu hành quân"*]',
      questions: [
        {
          id: 'POLI202-DEMO-CL01-Q33',
          clusterRole: 'dien-giai',
          topic: 'chuong1',
          sub: 'khai-niem-dh11',
          difficulty: 2,
          question: 'Nội dung cốt lõi được khẳng định trực tiếp ở phần mở đầu ngữ liệu trên là gì? *(Mẫu giao diện Câu 33 — tầng Diễn giải)*',
          options: [
            'Chỉ đề cập phương pháp học tập lịch sử Đảng qua các thời kì',
            'Nhấn mạnh vai trò độc lập của kinh tế đối ngoại trong thời kì đổi mới',
            'Khẳng định nền tảng tư tưởng Mác – Lênin và sợi chỉ đỏ độc lập dân tộc gắn liền với CNXH',
            'Phân tích cơ cấu tổ chức bộ máy hành chính nhà nước ở địa phương'
          ],
          answer: 2,
          evidenceClauses: [1, 2],
          explanation: 'Câu `(1)` xác định bản chất, nguồn gốc lí luận của Tư tưởng Hồ Chí Minh (vận dụng sáng tạo chủ nghĩa Mác – Lênin) và câu `(2)` nêu trực tiếp sợi chỉ đỏ **độc lập dân tộc gắn liền với chủ nghĩa xã hội**.'
        },
        {
          id: 'POLI202-DEMO-CL01-Q34',
          clusterRole: 'anh-xa',
          topic: 'chuong3',
          sub: 'doc-lap-dan-toc',
          difficulty: 3,
          question: 'Luận điểm ở câu `(2)` của ngữ liệu ánh xạ trực tiếp tới nội dung trọng tâm nào trong Chương III Tư tưởng Hồ Chí Minh? *(Mẫu giao diện Câu 34 — tầng Ánh xạ lí luận)*',
          options: [
            'Nguyên tắc xây dựng đội ngũ cán bộ, công chức chuyên nghiệp',
            'Cơ chế quản lí kinh tế kế hoạch hóa tập trung bao cấp',
            'Mối quan hệ biện chứng giữa độc lập dân tộc và chủ nghĩa xã hội',
            'Hình thức tổ chức mặt trận liên minh công – nông – trí thức'
          ],
          answer: 2,
          evidenceClauses: [2],
          explanation: 'Câu `(2)` nhấn mạnh "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là sợi chỉ đỏ xuyên suốt" — đây chính là luận điểm trung tâm kết nối hai mục lớn của Chương III.'
        },
        {
          id: 'POLI202-DEMO-CL01-Q35',
          clusterRole: 'truy-xuat',
          topic: 'chuong1',
          sub: 'doi-tuong-pp-y-nghia',
          difficulty: 2,
          question: 'Nhận định nào trong ngữ liệu nhấn mạnh trực tiếp nguyên tắc kết hợp sức mạnh dân tộc với sức mạnh thời đại để tạo đột phá phát triển? *(Mẫu giao diện Câu 35 — tầng Truy xuất tọa độ)*',
          options: [
            'Nhận định (6)',
            'Nhận định (3)',
            'Nhận định (4)',
            'Nhận định (8)'
          ],
          answer: 0,
          evidenceClauses: [6],
          explanation: 'Câu `(6)` nêu rõ: *"Chỉ khi kết hợp chặt chẽ sức mạnh đại đoàn kết toàn dân tộc với sức mạnh thời đại, sự nghiệp xây dựng và bảo vệ Tổ quốc mới tạo ra đột phá bền vững."* (Phương án A đúng quy chuẩn chỉ ghi `Nhận định (6)`, phần giải thích chi tiết hiển thị tại đây).'
        },
        {
          id: 'POLI202-DEMO-CL01-Q36',
          clusterRole: 'khai-quat',
          topic: 'chuong1',
          sub: 'doi-tuong-pp-y-nghia',
          difficulty: 3,
          question: 'Thông điệp bao trùm kết nối cả hai đoạn ngữ liệu từ `(1)` đến `(8)` là gì? *(Mẫu giao diện Câu 36 — tầng Khái quát toàn bài)*',
          options: [
            'Tập trung hoàn toàn vào tổng kết thành tựu đối ngoại song phương',
            'Chỉ giới thiệu tiểu sử hoạt động cách mạng giai đoạn trước năm 1930',
            'Tách rời công tác tư tưởng khỏi nhiệm vụ phát triển kinh tế – xã hội',
            'Kiên định nền tảng Tư tưởng Hồ Chí Minh gắn với hành động bảo vệ và phát triển đất nước trong giai đoạn mới'
          ],
          answer: 3,
          evidenceClauses: [1, 7, 8],
          explanation: 'Mạch văn liên kết từ nền tảng lí luận ở câu `(1)` qua yêu cầu bảo vệ trận địa tư tưởng `(7)` tới trách nhiệm nêu gương, hành động thực tiễn ở câu `(8)`.'
        }
      ],
      takeaway: 'Khi làm câu hỏi chùm ngữ liệu: đọc nhanh toàn văn theo mạch 2 đoạn, sau đó bấm tab `Câu 33`–`36` để đối chiếu từng mốc `(1)..(8)` mà không bị mất ngữ cảnh.'
    },
    {
      id: 'POLI202-DEMO-CL02',
      type: 'passage_cluster',
      topic: 'chuong6',
      topics: ['chuong6'],
      difficulty: 3,
      tag: 'chum-ngu-lieu',
      title: 'Chùm ngữ liệu 2 (Câu 37–40) — Mẫu giao diện Đạo đức cách mạng',
      passage:
        '(1) [Ngữ liệu mẫu UI — Đoạn 1] Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới đặt yêu cầu hàng đầu là tuyệt đối trung thành với Tổ quốc, với Đảng và nhân dân. (2) Mỗi cán bộ phải giữ vững bản lĩnh, không dao động trước khó khăn, cám dỗ, coi trọng cả "đức" và "tài" trong đó lấy đức làm gốc. (3) Tinh thần đổi mới sáng tạo gắn với dám nghĩ, dám làm, dám chịu trách nhiệm vì lợi ích chung là thước đo năng lực hành động. (4) Thực hành cần, kiệm, liêm, chính, chí công vô tư phải trở thành nếp sống tự giác thường ngày.\n\n' +
        '(5) [Ngữ liệu mẫu UI — Đoạn 2] Xây dựng đạo đức cách mạng đòi hỏi phải thực hiện đồng bộ việc nói đi đôi với làm, nêu gương từ trên xuống dưới. (6) Kiên quyết phòng, chống chủ nghĩa cá nhân, quan liêu, tham nhũng, tiêu cực là cuộc đấu tranh thường xuyên và bền bỉ. (7) Công tác giáo dục, rèn luyện phải gắn với tự phê bình, phê bình nghiêm túc và sự giám sát của nhân dân. (8) Khi mỗi tập thể và cá nhân tự giác tu dưỡng suốt đời, sức mạnh niềm tin xã hội sẽ được củng cố vững chắc.',
      source: '[Mẫu minh họa giao diện Split-Reading — Chờ nạp nguyên văn ngữ liệu Quy định số 144-QĐ/TW]',
      questions: [
        {
          id: 'POLI202-DEMO-CL02-Q37',
          clusterRole: 'dien-giai',
          topic: 'chuong6',
          sub: 'dao-duc',
          difficulty: 2,
          question: 'Quan điểm về mối quan hệ giữa phẩm chất và năng lực trong câu `(2)` thể hiện luận điểm quen thuộc nào của Hồ Chí Minh? *(Mẫu giao diện Câu 37 — tầng Diễn giải)*',
          options: [
            'Chỉ chú trọng trình độ chuyên môn, xem nhẹ tu dưỡng phẩm chất',
            'Kết hợp hài hòa giữa đức và tài, trong đó đức là cái gốc của người cách mạng',
            'Tách bạch hoàn toàn đạo đức cá nhân với trách nhiệm công vụ',
            'Ưu tiên kinh nghiệm thực tế hơn mọi chuẩn mực đạo đức'
          ],
          answer: 1,
          evidenceClauses: [2],
          explanation: 'Câu `(2)` khẳng định trực tiếp yêu cầu *"coi trọng cả đức và tài trong đó lấy đức làm gốc"* — luận điểm kinh điển trong Tư tưởng Hồ Chí Minh về đạo đức cách mạng.'
        },
        {
          id: 'POLI202-DEMO-CL02-Q38',
          clusterRole: 'anh-xa',
          topic: 'chuong6',
          sub: 'dao-duc',
          difficulty: 3,
          question: 'Nội dung câu `(4)` đề cập trực tiếp tới hệ thống chuẩn mực đạo đức cốt lõi nào trong Chương VI? *(Mẫu giao diện Câu 38 — tầng Ánh xạ lí luận)*',
          options: [
            'Ba nguyên tắc xây dựng đạo đức mới',
            'Ba vai trò của văn hóa đối với cách mạng',
            'Bốn chuẩn mực cơ bản: Cần, Kiệm, Liêm, Chính, Chí công vô tư',
            'Năm nguyên tắc phương pháp luận nghiên cứu'
          ],
          answer: 2,
          evidenceClauses: [4],
          explanation: 'Câu `(4)` nhắc trực tiếp tới *"cần, kiệm, liêm, chính, chí công vô tư"* — chuẩn mực nền tảng trong hệ thống đạo đức cách mạng Hồ Chí Minh.'
        },
        {
          id: 'POLI202-DEMO-CL02-Q39',
          clusterRole: 'truy-xuat',
          topic: 'chuong6',
          sub: 'dao-duc',
          difficulty: 2,
          question: 'Nhận định nào trong ngữ liệu nêu trực tiếp nguyên tắc "nói đi đôi với làm, phải nêu gương về đạo đức"? *(Mẫu giao diện Câu 39 — tầng Truy xuất tọa độ)*',
          options: [
            'Nhận định (1)',
            'Nhận định (3)',
            'Nhận định (5)',
            'Nhận định (7)'
          ],
          answer: 2,
          evidenceClauses: [5],
          explanation: 'Câu `(5)` xác định trực tiếp nguyên tắc: *"nói đi đôi với làm, nêu gương từ trên xuống dưới"*.'
        },
        {
          id: 'POLI202-DEMO-CL02-Q40',
          clusterRole: 'khai-quat',
          topic: 'chuong6',
          sub: 'dao-duc',
          difficulty: 3,
          question: 'Ý nghĩa khái quát nhất rút ra từ toàn bộ chùm ngữ liệu `(1)` đến `(8)` là gì? *(Mẫu giao diện Câu 40 — tầng Khái quát toàn bài)*',
          options: [
            'Rèn luyện đạo đức chỉ là nhiệm vụ riêng của cán bộ cấp cơ sở',
            'Chỉ cần hoàn thiện văn bản quy định là tự động loại bỏ tiêu cực',
            'Phê bình chỉ cần thực hiện vào dịp tổng kết cuối năm',
            'Xây dựng đạo đức cách mạng phải kết hợp chuẩn mực trung thành, liêm chính với thực hành nêu gương và tu dưỡng bền bỉ suốt đời'
          ],
          answer: 3,
          evidenceClauses: [1, 7, 8],
          explanation: 'Chuỗi câu `(1)`–`(8)` liên kết từ chuẩn mực trung thành `(1)`, cơ chế tự phê bình và giám sát của nhân dân `(7)` đến yêu cầu tu dưỡng suốt đời `(8)`.'
        }
      ],
      takeaway: 'Các câu hỏi Chương VI về Đạo đức thường kiểm tra sự phân biệt giữa **Vai trò (đức – tài)**, **4 chuẩn mực**, và **3 nguyên tắc xây dựng đạo đức cách mạng**.'
    }
  ]
};

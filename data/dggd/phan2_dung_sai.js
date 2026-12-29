/* ==========================================================================
   Ngân hàng câu hỏi COMM005 — Phần II: Đúng/Sai tình huống (102 câu / 408 mệnh đề)
   Đã chuẩn hóa theo 10 mạch kiến thức, giáo trình DGDG & khử khuôn mẫu AI
   ========================================================================== */
window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.dggd = window.QUIZ_DATA.dggd || [];

window.QUIZ_DATA.dggd.push(
  {
    "id": "COMM005-TF-001",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chuỗi 3 tiết học chủ đề **Biện pháp tu từ** ở lớp 8, giáo viên tổ chức chuỗi 4 hoạt động đánh giá gắn liền với tiến trình dạy học như sau:",
    "tasks": [
      {
        "label": "Cuối tiết 1",
        "text": "Giáo viên thu phiếu bài tập ngắn, ghi nhận xét cụ thể lỗi học sinh hay nhầm giữa ẩn dụ và hoán dụ để điều chỉnh ví dụ giảng ở tiết 2."
      },
      {
        "label": "Giữa tiết 2",
        "text": "Học sinh dùng bảng tiêu chí do giáo viên hướng dẫn để góp ý đoạn văn theo cặp và tự viết kế hoạch sửa lỗi cá nhân."
      },
      {
        "label": "Cuối tiết 3",
        "text": "Giáo viên cho học sinh làm bài kiểm tra viết 15 phút chấm điểm để ghi vào sổ theo dõi và tổng kết mức độ đạt yêu cầu cần đạt của chủ đề."
      },
      {
        "label": "Sau khi chấm bài tiết 3",
        "text": "Một số học sinh đề nghị giáo viên lấy kết quả chấm chéo ở tiết 2 thay cho điểm kiểm tra 15 phút nhằm giảm áp lực thi cử."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về triết lí và hình thức đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hoạt động thu phiếu bài tập ngắn và ghi nhận xét điều chỉnh bài giảng ở cuối tiết 1 thuộc hình thức đánh giá thường xuyên.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá thường xuyên diễn ra ngay trong quá trình dạy học nhằm thu thập thông tin kịp thời về mức độ tiếp thu của học sinh để điều chỉnh hoạt động dạy và học."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động học sinh chấm chéo theo tiêu chí ở tiết 2 thuộc triết lí đánh giá vì sự tiến bộ của người học vì giáo viên là người thiết kế bảng tiêu chí hướng dẫn.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Dù giáo viên cung cấp bảng tiêu chí, người trực tiếp đối chiếu chuẩn, phản hồi đồng đẳng và tự lập kế hoạch sửa lỗi là học sinh nên hoạt động này thuộc triết lí đánh giá như là hoạt động học tập, không phải đánh giá vì sự tiến bộ của người học.",
        "correction": "Hoạt động học sinh dùng bảng tiêu chí để đánh giá đồng đẳng và tự lập kế hoạch sửa lỗi thuộc triết lí đánh giá như là hoạt động học tập, vì học sinh giữ vai trò chủ thể tự giám sát và điều chỉnh việc học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Chuỗi hoạt động từ tiết 1 đến tiết 3 đã phối hợp lần lượt ba triết lí: đánh giá vì sự tiến bộ của người học, đánh giá như là hoạt động học tập và đánh giá kết quả học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tiết 1 giáo viên thu minh chứng để điều chỉnh cách dạy (đánh giá vì sự tiến bộ của người học); tiết 2 học sinh tự đối chiếu tiêu chí và lập kế hoạch sửa lỗi (đánh giá như là hoạt động học tập); cuối tiết 3 kiểm tra chấm điểm xác nhận mức đạt yêu cầu cần đạt (đánh giá kết quả học tập)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề nghị sau khi chấm bài tiết 3 là phương án tối ưu để tăng tính công bằng và độ tin cậy của điểm kiểm tra thường xuyên vì đánh giá đồng đẳng có sự tham gia của nhiều học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Đánh giá đồng đẳng ở tiết 2 nhằm rèn năng lực tự điều chỉnh trong quá trình học, dễ bị chi phối bởi cảm tính hoặc mức hiểu tiêu chí không đều giữa các học sinh; dùng điểm bạn chấm thay thế điểm xác nhận của giáo viên sẽ làm suy giảm độ tin cậy và tính công bằng.",
        "correction": "Giáo viên nên giữ nguyên vai trò phản hồi hỗ trợ của đánh giá đồng đẳng ở tiết 2 và dùng bài kiểm tra có tiêu chí thống nhất do giáo viên chấm ở tiết 3 để bảo đảm độ tin cậy và tính công bằng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Ba triết lí **Đánh giá vì sự tiến bộ của người học, Đánh giá như là hoạt động học tập và Đánh giá kết quả học tập** bổ trợ nhau dọc tiến trình dạy học; không đồng nhất đánh giá đồng đẳng hỗ trợ quá trình với điểm số xác nhận.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-TF-002",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Acid – Base và độ pH của đất** (Khoa học tự nhiên 8), giáo viên thiết kế nhiệm vụ đánh giá theo khung **GRASPS**, yêu cầu học sinh đóng vai **kĩ thuật viên nông nghiệp** thực hiện 4 bước sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Lấy mẫu đất thực tế tại vườn trường và tiến hành đo độ pH bằng giấy chỉ thị theo đúng quy trình an toàn."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Đối chiếu kết quả đo pH với bảng yêu cầu sinh trưởng của các loại rau màu để chẩn đoán tình trạng chua, kiềm của đất."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Viết **Phiếu tư vấn cải tạo đất** gửi ban quản lí vườn trường kèm giải thích cơ sở khoa học."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Sử dụng bộ tiêu chí công khai gồm 4 mức độ chất lượng để học sinh tự rà soát trước khi nộp và giáo viên chấm sản phẩm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất đánh giá năng lực và thiết kế nhiệm vụ trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Thành phần \"ban quản lí vườn trường\" trong nhiệm vụ trên tương ứng với yếu tố đối tượng tiếp nhận sản phẩm theo khung thiết kế GRASPS.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trong mô hình GRASPS, yếu tố A (đối tượng tiếp nhận) xác định cá nhân hoặc tổ chức thực tế nhận sản phẩm học tập bên cạnh giáo viên, giúp tăng tính xác thực của nhiệm vụ."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ trên thể hiện rõ bản chất đánh giá năng lực vì yêu cầu học sinh huy động tích hợp kiến thức, kĩ năng thực hành và thái độ trách nhiệm để giải quyết vấn đề trong bối cảnh thực tiễn.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Khác với đánh giá kiến thức – kĩ năng tách rời, đánh giá năng lực đòi hỏi sự tích hợp kiến thức hóa học, thao tác đo pH và năng lực tư vấn giải quyết vấn đề gắn với bối cảnh thực tế tại vườn trường."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Theo các tiêu chí phân biệt đánh giá năng lực với đánh giá kiến thức, kĩ năng, mức độ đạt năng lực ở nhiệm vụ này được xác định chủ yếu bằng số lượng phương trình hóa học đúng mà học sinh viết được trong phiếu tư vấn.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Việc đếm số lượng câu hỏi hay phương trình tái hiện đúng là đặc trưng của đánh giá kiến thức, kĩ năng; trong đánh giá năng lực, kết quả phụ thuộc vào độ phức tạp của nhiệm vụ và chất lượng giải quyết vấn đề thực tiễn theo đường phát triển năng lực.",
        "correction": "Kết quả đánh giá năng lực phụ thuộc vào mức độ chất lượng giải quyết vấn đề cải tạo đất dựa trên minh chứng đo pH theo các bậc tiêu chí, không chỉ dựa vào số lượng phương trình hóa học tái hiện.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu giáo viên chỉ đánh giá sản phẩm Phiếu tư vấn cuối cùng mà bỏ qua việc quan sát thao tác đo pH ở nhiệm vụ 1, tính giá trị của đánh giá năng lực thực hành khoa học tự nhiên sẽ bị suy giảm.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Phiếu tư vấn chỉ phản ánh sản phẩm viết cuối cùng, không bảo đảm minh chứng trực tiếp về kĩ năng lấy mẫu và thao tác đo pH đúng quy trình; bỏ qua quan sát quá trình sẽ làm thiếu bằng chứng cho thành phần năng lực thực nghiệm, làm giảm tính giá trị nội dung của đánh giá."
      }
    ],
    "takeaway": "Đánh giá năng lực gắn chặt với **bối cảnh thực**, cấu trúc **GRASPS** và cần phối hợp **quan sát quá trình** với **Rubric sản phẩm** để bảo đảm trọn vẹn tính giá trị.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-TF-003",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "quy-trinh-8-buoc",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Sau bài kiểm tra định kì giữa học kì I môn Toán 7, giáo viên phân tích kết quả và triển khai chuỗi 4 hoạt động phản hồi – điều chỉnh như sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Thống kê tỉ lệ đạt theo từng câu hỏi cho thấy 75% học sinh làm tốt phần tính toán số hữu tỉ nhưng 55% học sinh mắc lỗi ở bài toán giải quyết vấn đề thực tế."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trả bài sau 2 ngày kèm nhận xét cụ thể lỗi lập luận vào từng bài làm và không công bố điểm số cá nhân trước cả lớp."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Dành 20 phút chữa lỗi phổ biến chung, đồng thời tổ chức nhóm hỗ trợ tăng cường cho các em còn yếu ở tiết luyện tập kế tiếp."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Điều chỉnh lại trọng tâm ôn tập giữa học kì II bằng cách tăng dần bài tập gắn với bối cảnh thực tế cho toàn lớp."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình tám bước và nguyên tắc đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc thống kê tỉ lệ học sinh làm đúng theo từng câu hỏi ở nhiệm vụ 1 thuộc bước thu thập thông tin và bằng chứng trong quy trình 8 bước đánh giá.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Thu thập thông tin diễn ra khi tổ chức cho học sinh làm bài kiểm tra (Bước 5); việc thống kê tỉ lệ đạt theo từng mảng kĩ năng để phát hiện điểm yếu chung thuộc Bước 6 (Phân tích và xử lí kết quả đánh giá).",
        "correction": "Việc thống kê tỉ lệ đạt theo từng mảng kĩ năng ở nhiệm vụ 1 thuộc Bước 6 (Phân tích và xử lí kết quả đánh giá), sau bước thu thập thông tin.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc trả bài sớm, chỉ rõ lỗi lập luận trên từng bài và giữ kín điểm số cá nhân trước lớp đáp ứng yêu cầu về tính phát triển, tính khách quan và sự tôn trọng người học của phản hồi.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Phản hồi kịp thời, hướng vào nhiệm vụ và lỗi cụ thể giúp học sinh biết cách cải thiện, đồng thời không công khai điểm cá nhân tránh gây áp lực so sánh và tổn thương tâm lí."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Do đây là bài kiểm tra định kì giữa học kì, giáo viên chỉ nên dùng kết quả để vào sổ điểm xác nhận thành tích, tránh điều chỉnh kế hoạch dạy học ở nhiệm vụ 3 và 4 để không làm chậm tiến độ chung.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù bài kiểm tra định kì có chức năng xác nhận kết quả, dữ liệu phân tích lỗi sai vẫn là căn cứ thiết yếu ở Bước 8 (Sử dụng kết quả đánh giá) để điều chỉnh tiến độ, tổ chức hỗ trợ phân hóa và cải tiến dạy học.",
        "correction": "Kết quả bài kiểm tra định kì vừa dùng để xác nhận mức độ đạt yêu cầu cần đạt, vừa là căn cứ ở Bước 8 để điều chỉnh kế hoạch ôn tập và hỗ trợ phân hóa.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong nhiệm vụ 3, nếu giáo viên giữ cố định danh sách nhóm học sinh yếu suốt cả học kì II dựa trên kết quả bài kiểm tra giữa kì I, cách làm này sẽ bảo đảm tính hệ thống và tiết kiệm thời gian quản lí lớp.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Phân nhóm hỗ trợ dựa trên kết quả đánh giá phải mang tính linh hoạt, cập nhật liên tục theo tiến bộ thực tế của học sinh; cố định danh sách nhóm theo một bài kiểm tra cũ sẽ tạo định kiến dán nhãn và vi phạm nguyên tắc tính phát triển.",
        "correction": "Việc phân nhóm hỗ trợ phải linh hoạt và cập nhật theo minh chứng đánh giá thường xuyên để phản ánh đúng tiến bộ của học sinh, tránh dán nhãn cố định từ một bài kiểm tra đơn lẻ.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Quy trình 8 bước chỉ khép kín khi kết quả đánh giá định kì được **phân tích thống kê (Bước 6)**, **phản hồi xây dựng (Bước 7)** và chuyển hóa thành **điều chỉnh dạy học linh hoạt (Bước 8)**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-TF-004",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "van-ban-phap-li",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I năm học 2025–2026, giáo viên chủ nhiệm lớp 7 phối hợp cùng giáo viên bộ môn rà soát hoạt động đánh giá học sinh Minh theo **Thông tư 22/2021/TT-BGDĐT** qua 4 minh chứng sau:",
    "tasks": [
      {
        "label": "Minh chứng 1",
        "text": "Ở các môn Giáo dục thể chất, Nghệ thuật (Âm nhạc, Mĩ thuật), Nội dung giáo dục của địa phương và Hoạt động trải nghiệm – hướng nghiệp, kết quả học tập của Minh được đánh giá bằng nhận xét theo hai mức **Đạt** và **Chưa đạt**."
      },
      {
        "label": "Minh chứng 2",
        "text": "Ở môn Khoa học tự nhiên, giáo viên thực hiện đánh giá thường xuyên qua hỏi – đáp, thí nghiệm, sản phẩm học tập kèm nhận xét nói/viết; đồng thời tổ chức 01 lần đánh giá giữa kì (bài thực hành) và 01 lần đánh giá cuối kì (bài kiểm tra viết)."
      },
      {
        "label": "Minh chứng 3",
        "text": "Ở môn Ngữ văn, một giáo viên đề nghị chỉ nhập điểm số các bài kiểm tra theo thang điểm 10 vào sổ theo dõi mà bỏ qua phần nhận xét ưu điểm, hạn chế vì đã có điểm trung bình môn phản ánh kết quả."
      },
      {
        "label": "Minh chứng 4",
        "text": "Khi đánh giá kết quả rèn luyện học kì I của Minh theo 4 mức (**Tốt, Khá, Đạt, Chưa đạt**), giáo viên chủ nhiệm phối hợp các giáo viên bộ môn căn cứ vào yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung và năng lực đặc thù, đồng thời trao đổi riêng với Minh và gia đình về sự tiến bộ thay vì so sánh em với các bạn trong lớp."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về hoạt động đánh giá học sinh Minh theo Thông tư 22/2021/TT-BGDĐT:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Các môn Giáo dục thể chất, Nghệ thuật, Nội dung giáo dục của địa phương và Hoạt động trải nghiệm, hướng nghiệp được đánh giá bằng nhận xét theo hai mức Đạt và Chưa đạt.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 22/2021/TT-BGDĐT quy định đúng bốn môn học và hoạt động giáo dục này đánh giá bằng nhận xét với hai mức Đạt và Chưa đạt."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở môn Khoa học tự nhiên, việc dùng bài thực hành cho đánh giá giữa kì chưa phù hợp với Thông tư 22/2021/TT-BGDĐT vì đánh giá định kì bắt buộc thực hiện bằng bài kiểm tra viết trên giấy.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Thông tư 22/2021/TT-BGDĐT quy định đánh giá định kì (gồm 01 lần giữa kì và 01 lần cuối kì trong mỗi học kì) được thực hiện linh hoạt thông qua bài kiểm tra trên giấy hoặc trên máy tính, bài thực hành hoặc dự án học tập.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, đánh giá định kì được thực hiện thông qua bài kiểm tra (trên giấy hoặc trên máy tính), bài thực hành hoặc dự án học tập, nên dùng bài thực hành cho giữa kì môn Khoa học tự nhiên là hợp lệ.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất ở môn Ngữ văn chưa đúng quy định của Thông tư 22/2021/TT-BGDĐT vì các môn còn lại trong chương trình phải đánh giá bằng nhận xét kết hợp điểm số chứ không chỉ ghi điểm số.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Theo Thông tư 22/2021/TT-BGDĐT, ngoài bốn môn/hoạt động đánh giá bằng nhận xét, các môn học còn lại (như Ngữ văn) được đánh giá bằng nhận xét kết hợp điểm số thang 10; trong đó nhận xét bằng lời nói hoặc viết về sự tiến bộ, ưu điểm nổi bật và hạn chế chủ yếu là yêu cầu cốt lõi."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Cách đánh giá kết quả rèn luyện và trao đổi ở Minh chứng 4 vừa tuân thủ đúng căn cứ 4 mức của Thông tư 22/2021/TT-BGDĐT, vừa vận dụng nhất quán yêu cầu đánh giá vì sự tiến bộ và không so sánh học sinh với nhau.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Đánh giá kết quả rèn luyện theo 4 mức (Tốt, Khá, Đạt, Chưa đạt) phải căn cứ yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung và năng lực đặc thù qua sự phối hợp giữa giáo viên chủ nhiệm với giáo viên bộ môn; đồng thời trao đổi riêng về tiến bộ cá nhân thể hiện đúng nguyên tắc động viên và không so sánh giữa các học sinh."
      }
    ],
    "takeaway": "Thông tư 22/2021/TT-BGDĐT phân định rõ nhóm 4 môn/hoạt động đánh giá bằng nhận xét (Đạt/Chưa đạt) và các môn nhận xét kết hợp điểm số thang 10; cho phép đa dạng hóa hình thức ĐGĐK (bài kiểm tra, thực hành, dự án) và yêu cầu đánh giá rèn luyện 4 mức dựa trên YCCĐ phẩm chất, năng lực vì sự tiến bộ của học sinh.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Giáo trình COMM005, ĐHSP Hà Nội — Chương 2"
  },
  {
    "id": "COMM005-TF-005",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Cách mạng tháng Tám năm 1945** (Lịch sử và Địa lí 9), giáo viên thiết kế phối hợp 4 hoạt động đánh giá như sau:",
    "tasks": [
      {
        "label": "Trong tiết học (Hỏi – đáp)",
        "text": "Giáo viên đặt chuỗi câu hỏi gợi mở dẫn dắt học sinh phân tích thời cơ lịch sử, giữ 4 giây chờ trước khi gọi xen kẽ nhiều học sinh ở các mức độ học lực khác nhau."
      },
      {
        "label": "Cuối chủ đề (Kiểm tra viết 25 phút)",
        "text": "Đề gồm 8 câu hỏi nhiều lựa chọn kiểm tra mốc sự kiện, nguyên nhân và 1 câu tự luận mở yêu cầu đánh giá nghệ thuật chớp thời cơ."
      },
      {
        "label": "Trước khi chấm câu tự luận mở",
        "text": "Giáo viên soạn sẵn bảng tiêu chí chấm điểm gồm 3 phương diện: tính chính xác của dẫn chứng lịch sử, chiều sâu lập luận và cấu trúc trình bày."
      },
      {
        "label": "Sau khi chấm thử 5 bài đầu",
        "text": "Nhận thấy nhiều học sinh viết dài nhưng chỉ chép lại diễn biến mà thiếu lập luận đánh giá, giáo viên cân nhắc thay câu tự luận mở bằng 4 câu điền vào chỗ trống năm sự kiện cho lớp học sau."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về sự phối hợp phương pháp và công cụ đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Chuỗi câu hỏi dẫn dắt học sinh phân tích tư liệu lịch sử trong tiết học thuộc dạng hỏi – đáp tổng kết nhằm kiểm tra mức độ ghi nhớ cuối bài.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Hỏi – đáp dẫn dắt học sinh từng bước phân tích, rút ra nhận xét trong quá trình hình thành kiến thức thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết (dùng để hệ thống hóa kiến thức sau khi học xong).",
        "correction": "Chuỗi câu hỏi dẫn dắt học sinh phân tích thời cơ lịch sử trong tiết học thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc giữ thời gian chờ 4 giây và gọi xen kẽ nhiều học sinh giúp khắc phục nhược điểm dễ bỏ sót người học và thiên lệch vào nhóm học sinh giơ tay nhanh của phương pháp hỏi – đáp.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Thời gian chờ 3–5 giây tạo cơ hội tư duy cho học sinh có tốc độ xử lí chậm hơn, còn việc gọi xen kẽ giúp giáo viên thu thập minh chứng đại diện hơn cho cả lớp."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc xây dựng sẵn bảng tiêu chí chấm trước khi chấm câu tự luận mở là bắt buộc đối với câu tự luận mở nhằm kiểm soát tính chủ quan của người chấm và tăng độ tin cậy của điểm số.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tự luận mở cho phép học sinh tự do tổ chức lập luận nên dễ bị ảnh hưởng bởi cảm tính khi chấm; bảng tiêu chí (Rubric/hướng dẫn chấm) rõ ràng giúp thống nhất chuẩn đánh giá và bảo đảm độ tin cậy."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Phương án thay câu tự luận mở bằng 4 câu điền vào chỗ trống năm sự kiện sau khi chấm thử 5 bài đầu giúp vừa nâng cao độ tin cậy chấm điểm vừa giữ nguyên tính giá trị đo lường năng lực lập luận lịch sử.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Câu điền vào chỗ trống năm sự kiện có thể chấm khách quan và nhanh hơn, nhưng chỉ đo được khả năng tái hiện trí nhớ ngắn hạn, làm mất tính giá trị đo lường năng lực lập luận và đánh giá sự kiện lịch sử; giải pháp đúng là giữ câu tự luận mở và hướng dẫn rõ hơn yêu cầu lập luận trong đề hoặc quá trình dạy học.",
        "correction": "Thay câu tự luận mở bằng câu điền vào chỗ trống năm sự kiện tuy tăng tính khách quan khi chấm nhưng làm mất tính giá trị đo lường năng lực lập luận lịch sử; cần giữ câu tự luận mở kết hợp làm rõ yêu cầu lập luận.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Kết hợp **hỏi – đáp gợi mở** với **kiểm tra viết phối hợp trắc nghiệm khách quan + tự luận mở (có tiêu chí chấm rõ ràng)** giúp cân bằng giữa **tính giá trị đo lường tư duy bậc cao** và **độ tin cậy**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-TF-006",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết thực hành **Lắp mạch điện đơn giản** (Công nghệ 8) với lớp 36 học sinh chia thành 6 nhóm, giáo viên triển khai hoạt động quan sát đánh giá qua 4 nhiệm vụ:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Thiết kế **Bảng kiểm** gồm 6 chỉ báo thao tác an toàn điện đã xác định trước để theo dõi lần lượt từng nhóm trong quá trình thực hành."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Mang theo phiếu **Ghi chép các sự kiện thường nhật** để lưu nhanh các hành vi hợp tác nổi bật hoặc sự cố phát sinh ngoài dự kiến."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Khi thấy một nhóm nối nhầm cực nguồn ở phút đầu, giáo viên đặt 1 câu hỏi gợi mở và tiếp tục theo dõi cách nhóm tự phát hiện, điều chỉnh mạch."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối tiết, giáo viên dự định gộp kết quả quan sát 1 tiết học với điểm sản phẩm mạch điện sáng đèn để chấm điểm kĩ năng thực hành cho từng cá nhân."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc tổ chức phương pháp quan sát trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc sử dụng Bảng kiểm gồm 6 chỉ báo thao tác dự kiến trước ở nhiệm vụ 1 là biểu hiện của quan sát chính thức (có chủ định và công cụ chuẩn bị sẵn).",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Quan sát chính thức là quan sát có mục đích, kế hoạch, đối tượng và tiêu chí/chỉ báo hành vi xác định trước bằng các công cụ như bảng kiểm hoặc thang đánh giá."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Phiếu ghi chép các sự kiện thường nhật ở nhiệm vụ 2 chủ yếu dùng để xếp loại điểm số định lượng cho các thao tác kĩ thuật chuẩn hóa của từng nhóm.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Ghi chép các sự kiện thường nhật dùng để mô tả khách quan, định tính các hành vi đặc trưng hoặc tình huống phát sinh đột xuất trong quan sát không chính thức, không nhằm chấm điểm định lượng cho các bước kĩ thuật chuẩn hóa.",
        "correction": "Phiếu ghi chép các sự kiện thường nhật dùng để mô tả khách quan các hành vi nổi bật hoặc sự cố phát sinh ngoài dự kiến, còn các bước thao tác chuẩn hóa được theo dõi bằng bảng kiểm hoặc thang đánh giá.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc giáo viên đặt câu hỏi gợi mở và tiếp tục theo dõi ở nhiệm vụ 3 làm sai lệch tính khách quan của quan sát vì giáo viên đã can thiệp vào tiến trình tự làm của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Phối hợp quan sát với hỏi – đáp ngắn giúp làm rõ nguyên nhân sai sót (do thiếu hiểu biết hay sơ suất tạm thời), vừa bảo đảm an toàn điện vừa thu thập minh chứng chính xác hơn thay vì vội kết luận từ một khoảnh khắc lúng túng.",
        "correction": "Kết hợp quan sát với câu hỏi gợi mở ngắn giúp làm rõ nguyên nhân hành vi, bảo đảm an toàn thực hành và tránh kết luận vội vàng khi đánh giá quá trình.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở nhiệm vụ 4, nếu giáo viên lấy chung kết quả quan sát cấp nhóm để chấm điểm kĩ năng thực hành cho từng cá nhân mà không kiểm chứng vai trò đóng góp riêng, đánh giá sẽ thiếu công bằng và giảm tính giá trị đối với từng học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Trong lớp đông 6 nhóm (36 học sinh), một nhóm lắp mạch thành công không đồng nghĩa mọi thành viên đều thành thạo thao tác; lấy kết quả chung của nhóm áp trực tiếp thành điểm cá nhân sẽ tạo sai số về tính công bằng và tính giá trị khi đánh giá năng lực từng học sinh."
      }
    ],
    "takeaway": "Quan sát đạt độ tin cậy và công bằng cao khi kết hợp **bảng kiểm** với **ghi chép các sự kiện thường nhật**, phối hợp **hỏi – đáp ngắn** và tách bạch minh chứng cấp nhóm với năng lực từng cá nhân.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-TF-007",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi thẩm định bản dự thảo đề kiểm tra định kì môn Sinh học 10 gồm 4 dạng câu hỏi trắc nghiệm khách quan, tổ chuyên môn ghi nhận 4 chi tiết kĩ thuật sau:",
    "tasks": [
      {
        "label": "Câu 1 (Nhiều lựa chọn)",
        "text": "Phần câu dẫn viết \"Phát biểu nào sau đây KHÔNG phải là đặc điểm KHÔNG có ở tế bào nhân sơ?\" và phương án D ghi \"Tất cả các phương án trên đều sai\"."
      },
      {
        "label": "Câu 2 (Đúng/Sai)",
        "text": "Một nhận định viết \"Ti thể có màng kép và là nơi duy nhất trong tế bào diễn ra quá trình quang hợp\"."
      },
      {
        "label": "Câu 3 (Ghép đôi)",
        "text": "Cột dẫn gồm 4 bào quan, cột trả lời gồm 6 chức năng cùng nhóm nội dung tế bào học và trình bày trọn vẹn trong cùng một trang giấy."
      },
      {
        "label": "Câu 4 (Trả lời ngắn)",
        "text": "Bài toán tính tỉ lệ phần trăm có ghi rõ \"Làm tròn kết quả đến một chữ số thập phân\" nhưng không nêu rõ đơn vị ghi kết quả (ghi `%` hay số thập phân)."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định thẩm định kĩ thuật biên soạn câu hỏi đối với 4 câu trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Câu 3 đáp ứng đúng nguyên tắc kĩ thuật của câu hỏi ghép đôi về tính đồng nhất nội dung, bố cục trên cùng một trang và số lựa chọn ở cột trả lời nhiều hơn cột dẫn.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đặt 4 mục cột dẫn với 6 phương án đồng nhất ở cột trả lời trong cùng một trang giúp hạn chế đoán mò bằng loại trừ và tránh gây mỏi mắt khi lật trang."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu 1 mắc đồng thời lỗi sử dụng phủ định kép làm nhiễu đọc hiểu và lỗi dùng phương án \"Tất cả các phương án trên đều sai\" dễ tạo manh mối đoán mò.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Kĩ thuật biên soạn câu hỏi nhiều lựa chọn cấm phủ định kép (\"KHÔNG phải... KHÔNG có\") vì đo khả năng giải mã câu chữ thay vì kiến thức sinh học, đồng thời tránh phương án \"Tất cả các phương án trên đều sai\"."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Để sửa Câu 2 đạt chuẩn câu Đúng/Sai, giáo viên cần tách thành nhận định đơn nghĩa chỉ chứa một ý trọng tâm và bỏ từ ngữ cực đoan \"duy nhất\" gây lộ đáp án.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Câu 2 vừa gộp hai mệnh đề (một đúng, một sai) khiến học sinh khó xác định trọng tâm, vừa dùng từ \"duy nhất\" làm lộ dấu hiệu nhận định sai; cần tách ý đơn nghĩa và loại bỏ từ tuyệt đối."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Câu 4 đã đạt độ tin cậy tối ưu khi chấm tự động vì đã quy định rõ quy tắc làm tròn đến một chữ số thập phân, nên không cần bổ sung quy ước về đơn vị ghi đáp án.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Dù đã quy định làm tròn 1 chữ số thập phân, việc thiếu quy ước đơn vị khiến học sinh có thể ghi `25,5` (theo %) hoặc `0,3` (dạng tỉ số thập phân), gây mất tính đơn nghĩa và sai lệch nghiêm trọng khi chấm điểm tự động.",
        "correction": "Câu 4 cần quy định rõ cả quy tắc làm tròn lẫn đơn vị ghi kết quả (ví dụ: tính theo đơn vị % và làm tròn đến một chữ số thập phân) để bảo đảm tính đơn nghĩa khi chấm.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Thẩm định câu hỏi trắc nghiệm khách quan cần kiểm soát chặt: **tránh phủ định kép và phương án cực đoan**, **mệnh đề Đúng/Sai đơn nghĩa**, **ghép đôi lệch số lượng cùng trang** và **quy ước đủ cả làm tròn lẫn đơn vị** cho trả lời ngắn.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3"
  },
  {
    "id": "COMM005-TF-008",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi biên soạn bộ câu hỏi trắc nghiệm khách quan cho bài kiểm tra môn Lịch sử lớp 10, một giáo viên xây dựng hai câu hỏi mẫu và nhờ tổ chuyên môn thẩm định trước khi sử dụng:",
    "tasks": [
      {
        "label": "Câu 1 (Nhiều lựa chọn)",
        "text": "\"Nguyên nhân nào sau đây KHÔNG phải là không góp phần dẫn đến thắng lợi của cuộc khởi nghĩa?\" kèm 4 phương án trong đó phương án đúng dài gấp đôi 3 phương án nhiễu."
      },
      {
        "label": "Câu 2 (Nhiều lựa chọn)",
        "text": "Câu dẫn kết thúc bằng từ \"một\", nhưng chỉ có phương án C mở đầu bằng danh từ phù hợp ngữ pháp, còn 3 phương án nhiễu đều mở đầu bằng động từ."
      },
      {
        "label": "Câu 3 (Điền khuyết)",
        "text": "Đục 4 chỗ trống liên tiếp trong cùng một câu văn ngắn khiến người đọc không rõ câu đang hỏi về thời kì lịch sử nào."
      }
    ],
    "prompt": "Hãy xác định tính Đúng hoặc Sai của các nhận định thẩm định kĩ thuật đối với 3 câu hỏi mẫu trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Câu 1 mắc đồng thời hai lỗi kĩ thuật phổ biến là dùng phủ định kép gây nhiễu nghĩa ở câu dẫn và để phương án đúng dài vượt trội làm lộ đáp án.",
        "explanation": "Đúng. Cấu trúc 'KHÔNG phải là không' là phủ định kép gây rối logic đọc hiểu, còn phương án đúng dài gấp đôi các phương án nhiễu giúp thí sinh đoán mẹo dễ dàng."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Câu 2 vi phạm nguyên tắc đồng nhất về cấu trúc ngữ pháp giữa câu dẫn và các phương án, khiến thí sinh có thể loại trừ phương án nhiễu mà không cần hiểu kiến thức lịch sử.",
        "explanation": "Đúng. Các phương án trả lời phải tương thích ngữ pháp đồng đều với phần câu dẫn; sự lệch loại từ (danh từ vs động từ) tạo ra manh mối ngôn ngữ làm giảm độ giá trị câu hỏi."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Cách đục 4 chỗ trống trong Câu 3 là kĩ thuật tốt vì giúp một câu hỏi ngắn kiểm tra được nhiều mốc sự kiện cùng lúc và tăng độ tin cậy khi chấm.",
        "explanation": "Sai. Đục quá nhiều chỗ trống làm câu văn mất ngữ cảnh rõ ràng, tạo ra nhiều cách điền hợp lí khác nhau ngoài đáp án dự kiến và làm giảm độ tin cậy.",
        "correction": "Câu điền khuyết chỉ nên để 1–2 chỗ trống rơi vào từ khóa trọng tâm và giữ đủ ngữ cảnh để chỉ có một câu trả lời ngắn chính xác.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Để sửa Câu 1 nhanh nhất mà không cần viết lại câu dẫn, giáo viên có thể in đậm cả hai từ phủ định và bổ sung phương án D là \"Tất cả các phương án trên đều đúng\".",
        "explanation": "Sai. In đậm không xóa bỏ được sự rối rắm của phủ định kép, còn việc lạm dụng phương án 'Tất cả các phương án trên đều đúng' làm giảm chất lượng phân hóa của câu hỏi trắc nghiệm.",
        "correction": "Cần viết lại Câu 1 dưới dạng câu khẳng định trực tiếp, rõ nghĩa và cân bằng độ dài, cấu trúc của cả 4 phương án.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Câu hỏi trắc nghiệm khách quan đạt chuẩn phải tránh phủ định kép, tránh gợi ý ngữ pháp, cân bằng độ dài giữa phương án đúng với phương án nhiễu và không đục quá nhiều chỗ trống.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 3.1.1"
  },
  {
    "id": "COMM005-TF-009",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Giáo viên Giáo dục công dân lớp 9 thiết kế một bài tập đánh giá chủ đề **Tiêu dùng thông minh** với 4 phần thiết kế sau:",
    "tasks": [
      {
        "label": "Mục tiêu & Ngữ cảnh",
        "text": "Xác định mục tiêu phân tích và ra quyết định tiêu dùng; đưa tình huống học sinh có 1.000.000 đồng mua đồ dùng học tập trước nhiều chương trình giảm giá hấp dẫn nhưng không thật sự thiết yếu."
      },
      {
        "label": "Yêu cầu & Sản phẩm",
        "text": "Yêu cầu học sinh phân tích tiêu chí lựa chọn, đề xuất phương án chi tiêu và lập luận bảo vệ quyết định bằng đoạn viết 150–200 chữ hoặc sơ đồ tư duy."
      },
      {
        "label": "Điều kiện & Tiêu chí",
        "text": "Làm việc cá nhân trong 15 phút, chấm theo bảng 3 tiêu chí Đạt/Chưa đạt (cân đối ngân sách, phân biệt nhu cầu – mong muốn, lập luận hợp lí)."
      },
      {
        "label": "Dự định điều chỉnh",
        "text": "Để khuyến khích học sinh viết tự do hơn, giáo viên cân nhắc ẩn bảng 3 tiêu chí cho đến khi thu bài xong mới dùng để chấm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc bài tập và định hướng đánh giá năng lực trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Tình huống học sinh tự quản lí 1.000.000 đồng mua đồ dùng học tập thuộc nhóm bối cảnh xã hội – cộng đồng trong phân loại bối cảnh đánh giá năng lực.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Quản lí chi tiêu mua đồ dùng học tập của bản thân thuộc nhóm bối cảnh cá nhân, không phải bối cảnh xã hội – cộng đồng (vốn gắn với các vấn đề dân cư, môi trường, dịch vụ công).",
        "correction": "Tình huống học sinh quản lí 1.000.000 đồng mua đồ dùng học tập cho bản thân thuộc nhóm bối cảnh cá nhân.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bài tập trên mới chỉ dừng ở kiểm tra kiến thức lí thuyết vì không yêu cầu học sinh thực hành mua bán ngoài cửa hàng thật.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Đánh giá năng lực có thể thực hiện thông qua tình huống mô phỏng gắn với đời sống thực, miễn là đòi hỏi học sinh phân tích bối cảnh, huy động kiến thức – kĩ năng để ra quyết định và lập luận giải quyết vấn đề.",
        "correction": "Bài tập đặt học sinh vào tình huống đời sống mô phỏng đòi hỏi phân tích nhu cầu, cân đối ngân sách và lập luận ra quyết định nên đã hướng tới đánh giá năng lực giải quyết vấn đề.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cho phép học sinh lựa chọn thể hiện sản phẩm bằng đoạn viết 150–200 chữ hoặc sơ đồ tư duy là cách vận dụng hợp lí nguyên tắc phân hóa và tôn trọng phong cách học tập khác nhau của người học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Khi yêu cầu cần đạt trọng tâm là năng lực phân tích và lập luận ra quyết định tiêu dùng (không phải kĩ năng viết văn), việc cho phép đa dạng hình thức sản phẩm đầu ra giúp học sinh phát huy thế mạnh biểu đạt mà vẫn đo đúng mục tiêu."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dự định ẩn bảng 3 tiêu chí cho đến sau khi thu bài ở phần Dự định điều chỉnh sẽ giúp tăng tính giá trị của bài tập vì đo được phản ứng tự nhiên nhất của học sinh mà không bị định hướng trước.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Ẩn tiêu chí không làm tăng tính giá trị mà gây bất công và làm nhiễu kết quả vì học sinh có thể mất điểm do hiểu sai kỳ vọng trình bày thay vì thiếu năng lực tiêu dùng thông minh; công khai tiêu chí trước khi làm bài giúp bảo đảm tính công bằng và tính minh bạch.",
        "correction": "Cần công bố bảng 3 tiêu chí trước khi học sinh làm bài để định rõ chuẩn đầu ra, bảo đảm tính công bằng và tránh sai số do học sinh hiểu lệch yêu cầu.",
        "misconceptionTag": "timing-error"
      }
    ],
    "takeaway": "Một bài tập đánh giá năng lực chặt chẽ luôn liên kết đủ **6 thành phần** (mục tiêu, ngữ cảnh, yêu cầu, sản phẩm, tiêu chí, điều kiện) và **công khai tiêu chí trước khi thực hiện**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-TF-010",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án môn Ngữ văn lớp 8 **Tập san giới thiệu văn học địa phương** (thời lượng 2 tuần), giáo viên thiết kế hệ thống công cụ đánh giá gồm 4 thành phần:",
    "tasks": [
      {
        "label": "Bảng kiểm (5 mục)",
        "text": "Dùng vào cuối tuần 1 để rà soát nhanh tiến độ nộp bản thảo, đủ số bài viết và có trích dẫn nguồn."
      },
      {
        "label": "Thang mô tả (4 mức)",
        "text": "Dùng để các thành viên đánh giá mức độ tham gia và phối hợp thảo luận nhóm."
      },
      {
        "label": "Bảng Rubric (4×4)",
        "text": "Công bố từ đầu dự án và khuyến khích học sinh tham gia góp ý tiêu chí để chấm cuốn tập san hoàn chỉnh cuối tuần 2."
      },
      {
        "label": "Đề xuất điều chỉnh",
        "text": "Một giáo viên góp ý nên mở rộng Rubric từ 4 mức lên 7 mức để phân hóa điểm chi tiết hơn cho từng bài."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc lựa chọn và nâng cao hiệu quả các công cụ đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Sử dụng Bảng kiểm (Có/Không) ở cuối tuần 1 phù hợp để xác nhận nhanh sự hiện diện của các yêu cầu tối thiểu về tiến độ và quy cách trích dẫn ở giai đoạn trung gian.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Bảng kiểm là công cụ tối ưu để kiểm tra các chỉ báo nhị phân (đã thực hiện/chưa thực hiện) đối với quy trình hoặc yêu cầu bắt buộc."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thang đánh giá dạng mô tả (4 mức) có độ tin cậy thấp hơn thang đánh giá dạng số thuần túy vì diễn giải bằng lời dễ dài dòng và khó cộng điểm trung bình.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Thang đánh giá dạng mô tả diễn giải rõ ràng biểu hiện hành vi ở từng mức độ nên giúp người chấm hiểu nhất quán và ít cảm tính hơn nhiều so với thang chỉ ghi các con số trần (1–5).",
        "correction": "Thang đánh giá dạng mô tả có độ rõ ràng và tính nhất quán cao hơn thang dạng số thuần túy vì mô tả cụ thể biểu hiện chất lượng ở từng mức độ.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Việc khuyến khích học sinh tham gia góp ý tiêu chí Rubric trước khi làm dự án làm giảm tính khách quan và không phù hợp với mục tiêu phát triển năng lực tự đánh giá.",
        "explanation": "Sai. Khi học sinh tham gia xây dựng tiêu chí dưới sự định hướng của giáo viên, các em hiểu rõ yêu cầu sản phẩm mong đợi, tăng khả năng tự đối chiếu và từng bước hình thành năng lực tự đánh giá.",
        "correction": "Khuyến khích học sinh tham gia xây dựng tiêu chí Rubric giúp hiểu rõ yêu cầu và phát triển năng lực tự đánh giá, không làm giảm tính khách quan khi giáo viên giữ vai trò chuẩn hóa.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất điều chỉnh từ đồng nghiệp không phù hợp về mặt kĩ thuật thiết kế vì chia tới 7 mức độ sẽ làm mờ ranh giới mô tả giữa các mức liền kề, gây khó phân biệt khi chấm và làm giảm độ tin cậy giữa các người đánh giá.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Theo kĩ thuật xây dựng Rubric chuẩn, số mức độ chất lượng tối ưu thường nằm trong khoảng 3–5 mức; chia quá 5 mức (như 7 mức) khiến ngôn từ mô tả bị chồng lấn, khó phân định ranh giới và làm giảm độ tin cậy của kết quả chấm."
      }
    ],
    "takeaway": "Phối hợp **Bảng kiểm** (rà soát bước bắt buộc), **Thang đánh giá dạng mô tả** (đo mức độ quá trình) và **Rubric 3–5 mức** (công bố trước, có sự tham gia của học sinh) giúp tối ưu cả phản hồi chi tiết lẫn độ tin cậy.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-TF-011",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì II môn Tiếng Anh lớp 11, giáo viên hướng dẫn mỗi học sinh xây dựng một **Hồ sơ học tập điện tử (e-Portfolio)** lưu trên nền tảng học tập trực tuyến với 4 thành phần:",
    "tasks": [
      {
        "label": "Thành phần 1",
        "text": "Bản kế hoạch mục tiêu học tập cá nhân xác lập ngay từ đầu học kì."
      },
      {
        "label": "Thành phần 2",
        "text": "4 bài viết luận lưu đủ tiến trình từ bản nháp đầu đến bản sửa cuối sau phản hồi, kèm nhật kí tự phản tư ngắn sau mỗi bài."
      },
      {
        "label": "Thành phần 3",
        "text": "Mục học sinh tự tuyển chọn 2 sản phẩm tâm đắc nhất (gồm 1 bài luận và 1 video thuyết trình 3 phút) để báo cáo cuối kì."
      },
      {
        "label": "Thành phần 4",
        "text": "Bảng tiêu chí chấm hồ sơ công khai đánh giá đồng thời sự tiến bộ qua các bản nháp, chất lượng sản phẩm tuyển chọn và chiều sâu tự phản tư."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc thiết kế và khai thác Hồ sơ học tập điện tử trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hồ sơ học tập điện tử (e-Portfolio) trong tình huống trên được phân loại là hồ sơ đánh giá chuẩn hóa dùng để so sánh xếp hạng học sinh giữa các trường.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Hồ sơ học tập điện tử này là công cụ đánh giá lớp học tập trung theo dõi tiến bộ cá nhân và tuyển chọn thành tích của từng học sinh, không phải công cụ đánh giá chuẩn hóa trên diện rộng để xếp hạng liên trường.",
        "correction": "Hồ sơ học tập điện tử trên là công cụ đánh giá lớp học kết hợp giữa hồ sơ tiến bộ và hồ sơ thành tích cá nhân, không phải công cụ đánh giá chuẩn hóa xếp hạng liên trường.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc yêu cầu học sinh đặt mục tiêu đầu kì và viết nhật kí tự phản tư sau mỗi bài luận gắn kết trực tiếp công cụ hồ sơ học tập với triết lí đánh giá như là hoạt động học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tự xác lập mục tiêu, đối chiếu minh chứng tiến trình và viết nhật kí phản tư giúp học sinh phát triển năng lực tự giám sát và siêu nhận thức — bản chất cốt lõi của đánh giá như là hoạt động học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hồ sơ trên đã kết hợp hợp lí chức năng của Hồ sơ tiến bộ (lưu bản nháp và bản sửa theo thời gian) với yếu tố của Hồ sơ thành tích (tuyển chọn 2 sản phẩm tiêu biểu báo cáo cuối kì).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Thực tiễn dạy học cho phép tích hợp linh hoạt nhiều mục đích trong cùng một hồ sơ học tập điện tử: vừa theo dõi quỹ đạo tiến bộ cá nhân vừa lưu trữ các sản phẩm đa phương tiện tiêu biểu nhất."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Thành phần 4 giúp khắc phục hạn chế lớn nhất của phương pháp hồ sơ học tập là tính chủ quan và tốn thời gian khi đánh giá tổng hợp nhiều loại minh chứng khác nhau.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Vì hồ sơ học tập chứa minh chứng đa dạng và mang tính cá nhân hóa cao, hạn chế lớn nhất là dễ chấm cảm tính và mất thời gian; việc thiết lập sẵn bảng tiêu chí công khai (Rubric) phân định rõ trọng số cho tiến bộ, sản phẩm và tự phản tư giúp chuẩn hóa quá trình chấm và tăng độ tin cậy."
      }
    ],
    "takeaway": "**Hồ sơ học tập điện tử (e-Portfolio)** phát huy giá trị cao nhất khi kết hợp minh chứng tiến trình, **tự phản tư của người học** và **bảng tiêu chí đánh giá công khai** để kiểm soát tính chủ quan.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-TF-012",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "khai-niem",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong giờ học môn Toán lớp 7, giáo viên tổ chức một bài kiểm tra viết ngắn 15 phút gồm 8 câu hỏi trắc nghiệm và tự luận ngắn, chấm bài theo thang 10 điểm rồi phân tích kết quả để nhận định mức độ hiểu bài của từng nhóm học sinh trước khi điều chỉnh giáo án tiết kế tiếp.",
    "tasks": [
      {
        "label": "Khâu 1",
        "text": "Biên soạn và cho học sinh làm bộ 8 câu hỏi định sẵn trong 15 phút để thu thập thông tin bài làm."
      },
      {
        "label": "Khâu 2",
        "text": "Đối chiếu đáp án và gán điểm số cụ thể (ví dụ 6,5 điểm; 8,0 điểm) cho từng bài làm của học sinh."
      },
      {
        "label": "Khâu 3",
        "text": "Phân tích phổ lỗi sai, nhận định mức đạt mục tiêu và quyết định dành 15 phút tiết sau để ôn tập phần kiến thức còn hổng."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các khái niệm cơ bản trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Khâu gán các con số điểm cụ thể theo thang 10 cho bài làm của học sinh phản ánh trực tiếp bản chất của khái niệm đo lường trong giáo dục.",
        "explanation": "Đúng. Đo lường là quá trình xác định mức độ đạt tới của đặc tính giáo dục và biểu thị kết quả bằng con số theo quy tắc, thước đo xác định."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Nếu giáo viên chỉ dừng lại ở việc chấm xong điểm số và nhập vào sổ mà không phân tích lỗi hay điều chỉnh tiết học thì hoạt động đó đã hoàn thành trọn vẹn bản chất của đánh giá giáo dục.",
        "explanation": "Sai. Chỉ dừng ở chấm điểm và ghi sổ mới là kiểm tra và đo lường; đánh giá đòi hỏi phải phân tích, diễn giải thông tin để đưa ra nhận định giá trị và quyết định điều chỉnh dạy học.",
        "correction": "Dừng lại ở chấm điểm mới là kiểm tra – đo lường; đánh giá giáo dục đòi hỏi phân tích minh chứng, nhận định giá trị và định hướng điều chỉnh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Bộ 8 câu hỏi chuẩn bị sẵn gồm cả câu trắc nghiệm khách quan và câu tự luận ngắn đều thuộc phạm vi của khái niệm trắc nghiệm trong khoa học giáo dục.",
        "explanation": "Đúng. Trong giáo dục, trắc nghiệm là phép thử thu thập thông tin bằng hệ thống câu hỏi hoặc nhiệm vụ chuẩn bị sẵn, bao gồm cả trắc nghiệm tự luận và trắc nghiệm khách quan."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Trong mối quan hệ giữa các khái niệm, kiểm tra là khái niệm rộng nhất bao trùm cả đánh giá và đo lường trong mọi hoạt động dạy học.",
        "explanation": "Sai. Đánh giá mới là khái niệm rộng nhất, bao hàm cả hoạt động kiểm tra (thu thập thông tin), đo lường (lượng hóa) cùng khâu phân tích, nhận định và ra quyết định sư phạm.",
        "correction": "Đánh giá là khái niệm rộng nhất bao hàm kiểm tra, đo lường, phân tích thông tin và ra quyết định điều chỉnh.",
        "misconceptionTag": "reversal"
      }
    ],
    "takeaway": "Cần phân biệt rõ mối quan hệ bao hàm giữa **đánh giá** (rộng nhất), **kiểm tra** (thu thập minh chứng), **đo lường** (lượng hóa bằng con số) và **trắc nghiệm** (phép thử gồm cả tự luận và khách quan).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 1.1.1"
  },
  {
    "id": "COMM005-TF-013",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "khai-niem",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Diện tích hình thang và giải toán thực tế** (Toán lớp 5), giáo viên triển khai chuỗi 4 hoạt động thu thập và xử lí thông tin học tập của học sinh như sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Đầu tiết 1, giáo viên phát phiếu 5 câu hỏi trắc nghiệm khách quan chuẩn bị sẵn để khảo sát kiến thức nền về đáy lớn, đáy nhỏ và đường cao của hình thang."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong tiết 2, giáo viên quan sát các nhóm đo kích thước mô hình bồn hoa hình thang bằng thước dây và ghi số điểm hoàn thành từng bước tính trên thang 10 vào sổ theo dõi cá nhân."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối tiết 2, giáo viên đối chiếu bài làm và ghi chép quan sát với yêu cầu cần đạt, nhận định em An thuộc công thức nhưng hay nhầm đơn vị đo diện tích, đồng thời ghi lời khuyên cụ thể cho em."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Kết thúc chủ đề, giáo viên dùng nhận định quá trình để bổ sung bài tập đổi đơn vị đo cho nhóm học sinh còn yếu ở tiết luyện tập kế tiếp."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các khái niệm cơ bản kiểm tra, đo lường và đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở nhiệm vụ 1, phiếu 5 câu hỏi chuẩn bị sẵn nhằm thu thập thông tin về kiến thức nền của học sinh là biểu hiện của công cụ trắc nghiệm phục vụ hoạt động kiểm tra.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trắc nghiệm là một phép thử bằng tập hợp câu hỏi chuẩn bị sẵn để thu thập dữ liệu về kiến thức, kĩ năng của học sinh, đóng vai trò là công cụ của hoạt động kiểm tra."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc giáo viên gán con số điểm trên thang 10 cho các bước tính ở nhiệm vụ 2 đã hoàn thành đầy đủ bản chất của hoạt động đánh giá trong giáo dục.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Gán con số biểu thị mức độ thực hiện mới chỉ là hoạt động đo lường; đánh giá chỉ hoàn thành khi giáo viên đối chiếu thông tin với yêu cầu cần đạt, phân tích nguyên nhân sai sót, rút ra nhận định và ra quyết định điều chỉnh dạy học (nhiệm vụ 3 và 4).",
        "correction": "Việc gán điểm số trên thang 10 mới là hoạt động đo lường; đánh giá đòi hỏi thêm quá trình đối chiếu mục tiêu, phân tích nhận định và ra quyết định sư phạm.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Trong khoa học giáo dục, dữ liệu thu thập từ hoạt động đo lường chỉ được phép biểu thị bằng con số định lượng chuẩn hoá và không bao gồm nhận xét định tính.",
        "explanation": "Sai. Đo lường trong giáo dục không bó hẹp ở điểm số hay số liệu định lượng mà còn bao gồm cả thông tin định tính (mô tả, nhận xét biểu hiện hành vi và năng lực của người học).",
        "correction": "Dữ liệu đo lường giáo dục bao gồm cả thông tin định lượng (điểm số, tỉ lệ) lẫn thông tin định tính (mô tả, nhận xét biểu hiện).",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Trong mối quan hệ giữa kiểm tra và đánh giá, giáo viên có thể đưa ra kết luận đánh giá có căn cứ khoa học mà không cần thực hiện hoạt động kiểm tra thu thập bằng chứng trước đó.",
        "explanation": "Sai. Trong thực tiễn dạy học, giáo viên có thể kiểm tra (thu thập thông tin) mà chưa đi đến đánh giá, nhưng muốn đánh giá có căn cứ khách quan thì nhất thiết phải thu thập thông tin từ kiểm tra trước.",
        "correction": "Có thể kiểm tra mà chưa đánh giá, nhưng muốn đánh giá có căn cứ khoa học thì nhất thiết phải dựa trên thông tin thu thập từ kiểm tra.",
        "misconceptionTag": "reversal"
      }
    ],
    "takeaway": "Phân biệt rõ **kiểm tra** (thu thập thông tin), **đo lường** (cung cấp dữ liệu định lượng và định tính) và **đánh giá** (phân tích, nhận định và ra quyết định sư phạm), cùng mối quan hệ một chiều kiểm tra → đánh giá.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.1"
  },
  {
    "id": "COMM005-TF-014",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "vai-tro-chuc-nang",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Tin học lớp 10** (chủ đề *Lập trình Python cơ bản: cấu trúc rẽ nhánh và vòng lặp*), tổ chuyên môn và giáo viên thực hiện 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trước khi dạy vòng lặp, giáo viên cho học sinh phân tích lỗi sai trong 3 đoạn mã có sẵn để phát hiện những em còn hổng kiến thức về biến và biểu thức điều kiện."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong các tiết thực hành phòng máy, giáo viên đi từng bàn xem mã nguồn, góp ý trực tiếp cách đặt điều kiện dừng vòng lặp để học sinh tự sửa lỗi ngay trên máy tính mà không lấy điểm."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Khi thấy gần 40% học sinh lớp 10A2 lúng túng lúc chuyển từ thuật toán sang mã lệnh, giáo viên bổ sung sơ đồ khối trực quan và thiết kế bài tập phân hóa hai mức độ cho tuần kế tiếp."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối học kì I, nhà trường tổ chức kiểm tra chung trên máy tính cho toàn khối 10; Ban giám hiệu dùng dữ liệu điểm số để công nhận kết quả học kì, đồng thời lập kế hoạch nâng cấp phòng máy và báo cáo Sở GD&ĐT."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về vai trò và chức năng của đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thực hiện chức năng xác nhận kết quả học tập vì sử dụng bài tập phân tích lỗi mã nguồn có đáp án đúng – sai rõ ràng.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Chức năng đánh giá được xác định bởi mục đích và thời điểm sử dụng; nhiệm vụ 1 diễn ra trước khi dạy bài mới để phát hiện lỗ hổng kiến thức nền nên thực hiện chức năng chẩn đoán.",
        "correction": "Nhiệm vụ 1 diễn ra trước khi dạy nội dung mới nhằm phát hiện lỗ hổng kiến thức nền nên thực hiện chức năng chẩn đoán.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Vì dữ liệu ở nhiệm vụ 4 được Ban giám hiệu dùng để báo cáo Sở GD&ĐT và điều chỉnh đầu tư phòng máy nên hoạt động này chỉ còn mang chức năng quản lí và giải trình, tách rời chức năng xác nhận kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Các chức năng đánh giá không loại trừ nhau; bài kiểm tra chung cuối kì ở nhiệm vụ 4 đồng thời thực hiện cả chức năng xác nhận mức độ hoàn thành của học sinh lẫn chức năng cung cấp thông tin cho quản lí và giải trình.",
        "correction": "Nhiệm vụ 4 thực hiện đồng thời hai chức năng: xác nhận kết quả học kì I của học sinh và cung cấp dữ liệu cho quản lí, điều chỉnh nguồn lực và giải trình.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Sự phối hợp giữa nhiệm vụ 2 và nhiệm vụ 3 thể hiện trọn vẹn hai chiều tác động của thông tin đánh giá: vừa hỗ trợ học sinh tự sửa lỗi tức thời vừa giúp giáo viên điều chỉnh phương tiện trực quan và phân hóa bài tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Nhiệm vụ 2 thực hiện chức năng hỗ trợ học tập cho người học, còn nhiệm vụ 3 thể hiện chức năng điều chỉnh hoạt động dạy học (vai trò công cụ hành nghề của giáo viên) dựa trên minh chứng lớp học."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu tổ chuyên môn bổ sung thêm việc phân tích nhóm lỗi mã nguồn phổ biến từ bài kiểm tra cuối học kì I ở nhiệm vụ 4 để điều chỉnh kế hoạch dạy học kì II, cùng một kì đánh giá định kì sẽ phát huy thêm giá trị định hướng cải tiến dạy học.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Trong đánh giá hiện đại, dữ liệu từ đánh giá định kì không nên dừng lại ở xác nhận điểm số và báo cáo hành chính; khi được phân tích lỗi điển hình để điều chỉnh dạy học kì sau, nó mở rộng giá trị phục vụ sự tiến bộ của người học và chất lượng chuyên môn."
      }
    ],
    "takeaway": "Các chức năng đánh giá (**chẩn đoán, hỗ trợ học tập, điều chỉnh dạy học, xác nhận kết quả, quản lí và giải trình**) không tách rời mà có thể tích hợp hiệu quả theo đúng mục đích sử dụng dữ liệu.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
  },
  {
    "id": "COMM005-TF-015",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "nguyen-tac",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Kĩ thuật bật nhảy xa tại chỗ** (Giáo dục thể chất lớp 6), yêu cầu cần đạt là học sinh thực hiện đúng tư thế chuẩn bị, phối hợp đánh tay – giậm nhảy – tiếp đất an toàn và trung thực khi đo thành tích. Giáo viên triển khai 4 hoạt động đánh giá:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trước khi kiểm tra, giáo viên công bố phiếu tiêu chí mô tả 3 mức độ thực hiện kĩ thuật và hướng dẫn học sinh cách đo khoảng cách đúng quy chuẩn."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Dùng phiếu quan sát có tiêu chí cụ thể để theo dõi thao tác bật nhảy của từng học sinh trên hố cát trong 2 lượt thử, ghi nhận cả kĩ thuật phối hợp lẫn mức độ tiến bộ so với buổi đầu."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Với một học sinh có thể trạng nhỏ nhưng thực hiện đúng quy trình kĩ thuật và tiến bộ rõ rệt, giáo viên vẫn xếp mức Chưa đạt vì em không đạt mốc khoảng cách tối thiểu áp chung theo nhóm học sinh nam cao lớn nhất lớp."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Do trời mưa ở tiết kiểm tra cuối chủ đề, giáo viên dự định thay thế bài thực hành bật nhảy bằng bài kiểm tra viết 15 câu hỏi nhiều lựa chọn về lí thuyết các giai đoạn bật nhảy để lấy điểm trên thang điểm 10."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các nguyên tắc đánh giá và quy định môn học trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, môn Giáo dục thể chất lớp 6 được đánh giá bằng nhận xét theo hai mức Đạt và Chưa đạt, không đánh giá bằng điểm số trên thang điểm 10.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 22/2021/TT-BGDĐT quy định Giáo dục thể chất là môn học đánh giá bằng nhận xét với hai mức Đạt và Chưa đạt."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc công bố trước phiếu tiêu chí và hướng dẫn cách đo ở nhiệm vụ 1 góp phần bảo đảm nguyên tắc khách quan và công bằng vì tạo sự thống nhất về chuẩn đánh giá giữa giáo viên và học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Minh bạch hóa tiêu chí và quy chuẩn đo trước khi kiểm tra giúp mọi học sinh hiểu giống nhau về yêu cầu cần đạt, hạn chế sai lệch do hiểu nhầm và cảm tính."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách xử lí của giáo viên ở nhiệm vụ 3 bảo đảm tốt nguyên tắc công bằng vì học sinh trong cùng một lớp cần được đánh giá theo cùng một mốc khoảng cách thành tích cố định.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Công bằng trong đánh giá giáo dục đòi hỏi căn cứ vào yêu cầu cần đạt về kĩ thuật động tác và tôn trọng sự khác biệt đặc điểm thể chất, giới tính, sự tiến bộ cá nhân; áp chung mốc cự li của học sinh nam cao lớn cho em có thể trạng nhỏ đã vi phạm cả nguyên tắc công bằng và tính phát triển.",
        "correction": "Áp cùng một mốc cự li thành tích của nhóm học sinh thể lực vượt trội mà bỏ qua yêu cầu kĩ thuật và đặc điểm thể chất cá nhân là vi phạm nguyên tắc công bằng và tính phát triển.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Phương án thay bài thực hành bằng bài trắc nghiệm lí thuyết ở nhiệm vụ 4 tuy giải quyết được trở ngại thời tiết nhưng vi phạm nghiêm trọng nguyên tắc đảm bảo tính giá trị và đặc thù môn học; giải pháp phù hợp hơn là chuyển sang thực hành tại nhà đa năng/hành lang an toàn hoặc điều chỉnh lịch kiểm tra thực hành.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Trắc nghiệm viết chỉ đo được ghi nhớ lí thuyết chứ không đo được kĩ năng vận động bật nhảy an toàn (mất tính giá trị và sai đặc thù môn Giáo dục thể chất, đồng thời sai quy định thang điểm); ưu tiên tính khả thi phải đi cùng việc giữ nguyên bản chất năng lực cần đo thông qua không gian thay thế an toàn hoặc dời lịch thực hành."
      }
    ],
    "takeaway": "Đánh giá đúng chuẩn phải bảo đảm đồng thời **tính giá trị** (đo đúng kĩ năng cốt lõi), **tính công bằng – phát triển** (tôn trọng khác biệt thể chất) và **tuân thủ quy định đánh giá bằng nhận xét của môn Giáo dục thể chất**.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-TF-016",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nguyen-tac",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế thiệp chúc mừng từ vật liệu tái chế** (Mĩ thuật lớp 4, thời lượng 3 tiết), giáo viên dự kiến triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Giao học sinh tự thu gom giấy bìa, lá khô, vải vụn sẵn có ở nhà để sáng tạo thiệp gửi tặng người thân nhân dịp ngày lễ của gia đình."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Yêu cầu học sinh điền phiếu tự đánh giá chi tiết gồm 15 tiêu chí kèm phần tự giải trình vào cuối mỗi tiết trong cả 3 tiết, khiến thời lượng thực hành sáng tạo sản phẩm bị thu hẹp đáng kể."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Dự định dùng bảng kiểm 5 mục đánh dấu Có/Không để đánh giá đồng thời các tiêu chí về độ hài hòa màu sắc, bố cục và tính sáng tạo của tấm thiệp hoàn chỉnh."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Nhận xét sản phẩm của em Bảo (mép dán chưa đều nhưng phối màu độc đáo): *\"Ý tưởng phối màu bằng lá khô của em rất sáng tạo; ở mép dán góc phải em hãy phết hồ mỏng hơn và miết nhẹ tay để tấm thiệp phẳng đẹp hơn nữa nhé!\"*."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thể hiện nguyên tắc đánh giá trong bối cảnh thực tiễn và phù hợp đặc thù môn Mĩ thuật vì gắn vật liệu đời sống với sản phẩm sáng tạo gửi tới người tiếp nhận thật.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Sử dụng vật liệu tái chế quen thuộc để tạo sản phẩm có mục đích sử dụng thật (tặng người thân) đặt học sinh vào bối cảnh thực tiễn, đúng định hướng phát triển năng lực mĩ thuật."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Nhiệm vụ 3, bảng kiểm Có/Không có khả năng phân bậc rõ các mức độ hài hòa màu sắc và tính sáng tạo của sản phẩm nghệ thuật tương đương phiếu đánh giá theo tiêu chí (Rubric).",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bảng kiểm chỉ xác nhận sự hiện diện hay vắng mặt (Có/Không) của yếu tố hoặc thao tác; để phân bậc chất lượng thẩm mĩ và mức độ sáng tạo của sản phẩm mở cần dùng thang đo hoặc phiếu đánh giá theo tiêu chí (Rubric).",
        "correction": "Bảng kiểm Có/Không chỉ xác nhận có hay không một biểu hiện; để phân biệt các mức độ sáng tạo và hài hòa màu sắc cần dùng thang đo hoặc phiếu đánh giá theo tiêu chí (Rubric).",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Lời nhận xét của giáo viên ở Nhiệm vụ 4 vận dụng đúng nguyên tắc đảm bảo tính phát triển vì ghi nhận điểm mạnh cụ thể và chỉ dẫn thao tác cải thiện khả thi cho học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Phản hồi sư phạm vì sự phát triển tập trung vào sản phẩm và thao tác cụ thể, khích lệ ưu điểm trước rồi gợi ý cách điều chỉnh vừa sức thay vì phán xét năng khiếu cá nhân."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Duy trì nguyên trạng Nhiệm vụ 2 là phương án đánh đổi hợp lí để tăng độ tin cậy của dữ liệu quá trình mà không làm giảm tính giá trị của đánh giá năng lực thực hành Mĩ thuật.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bắt học sinh điền phiếu 15 tiêu chí kèm giải trình sau mỗi tiết làm thu hẹp thời gian sáng tạo sản phẩm, gây quá tải (vi phạm nguyên tắc tính hiệu quả và khả thi) và khiến sản phẩm thực hành không phản ánh hết năng lực thật, từ đó làm suy giảm tính giá trị đo lường.",
        "correction": "Nhiệm vụ 2 gây quá tải, cắt giảm thời lượng thực hành và làm méo mó minh chứng năng lực sáng tạo; giáo viên cần tinh giản phiếu tự đánh giá còn 3–4 tiêu chí cốt lõi dùng một lần vào cuối chủ đề.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Đánh giá môn Mĩ thuật cần gắn bối cảnh thực tiễn, chọn công cụ phân bậc chất lượng (Rubric/thang đo) cho tiêu chí sáng tạo và cân đối thời lượng để hoạt động đánh giá không lấn át thực hành.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-017",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "loai-hinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Xây dựng kế hoạch hướng nghiệp và phục vụ cộng đồng** (Hoạt động trải nghiệm, hướng nghiệp lớp 11), nhà trường và giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Mỗi học sinh lập hồ sơ khám phá sở thích nghề nghiệp cá nhân và tự đối chiếu với bộ tiêu chí mẫu để xác định hai điểm mạnh, một điểm cần rèn luyện."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Học sinh chia nhóm 5 người tổ chức buổi truyền thông phân loại rác tại khu dân cư; giáo viên dùng phiếu đánh giá theo tiêu chí (Rubric) cho sản phẩm nhóm kết hợp phiếu đánh giá đóng góp cá nhân và ghi chép quan sát."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối học kì II, Ban giám hiệu chủ trì rà soát tổng thể kết quả thực hiện chủ đề trải nghiệm của các lớp trong trường nhằm cải tiến kế hoạch giáo dục nhà trường năm học sau."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Tại một lớp có sĩ số đông, giáo viên dự định lấy điểm đánh giá đồng đẳng do các thành viên nhóm tự chấm cho nhau làm kết quả chính thức thay cho minh chứng quan sát của giáo viên."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo chủ thể và số lượng đối tượng đánh giá, Nhiệm vụ 1 là sự kết hợp giữa tự đánh giá và đánh giá cá nhân.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Học sinh tự xem xét điểm mạnh, điểm cần rèn luyện của mình theo tiêu chí là tự đánh giá (theo chủ thể), và minh chứng thu thập trên từng học sinh riêng lẻ là đánh giá cá nhân (theo số lượng đối tượng)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động ở Nhiệm vụ 3 thuộc loại hình đánh giá trên diện rộng vì được Ban giám hiệu triển khai đồng loạt ở nhiều lớp nhằm phục vụ quyết định quản lí.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Hoạt động do Ban giám hiệu chủ trì trong nội bộ một trường học thuộc đánh giá dựa vào nhà trường; đánh giá trên diện rộng do cơ quan quản lí cấp tỉnh/thành phố, quốc gia hoặc tổ chức quốc tế (như PISA, TIMSS) chủ trì.",
        "correction": "Hoạt động do Ban giám hiệu tổ chức trong phạm vi một trường học thuộc loại hình đánh giá dựa vào nhà trường, không phải đánh giá trên diện rộng.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Giải pháp ở Nhiệm vụ 4 là cách vận dụng phù hợp đánh giá đồng đẳng trong lớp học đông vì thành viên cùng nhóm nắm sát tiến độ công việc nên có thể thay thế vai trò kiểm soát minh chứng của giáo viên.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Đánh giá đồng đẳng dễ bị chi phối bởi quan hệ thân quen, nể nang hoặc mâu thuẫn cá nhân; giáo viên cần giữ vai trò chủ đạo trong hướng dẫn tiêu chí và đối chiếu minh chứng thay vì giao khoán kết quả chính thức.",
        "correction": "Điểm đánh giá đồng đẳng chỉ nên dùng làm nguồn thông tin bổ trợ sau khi đã tập huấn tiêu chí, cần đối chiếu với quan sát của giáo viên trước khi chốt kết quả chính thức.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Thiết kế phối hợp ở Nhiệm vụ 2 giúp giải quyết hợp lí sự cân đối giữa tính khả thi khi đánh giá nhóm đông và tính công bằng cá nhân nhờ hạn chế hiện tượng ỷ lại vào bạn cùng nhóm.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Đánh giá nhóm tiết kiệm thời gian nhưng dễ che khuất mức độ đóng góp thực tế của từng em (hiện tượng \"kẻ ăn theo\"); kết hợp Rubric sản phẩm chung với phiếu đóng góp cá nhân có đối chiếu quan sát giúp bảo đảm công bằng mà vẫn khả thi."
      }
    ],
    "takeaway": "Cần phân biệt đánh giá trên lớp, đánh giá dựa vào nhà trường và đánh giá trên diện rộng; khi đánh giá nhóm phải kết hợp đa nguồn minh chứng để bảo đảm công bằng cá nhân.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 2)"
  },
  {
    "id": "COMM005-TF-018",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Các nền văn minh cổ đại phương Đông** (Lịch sử và Địa lí lớp 6), giáo viên thiết kế 4 nhiệm vụ đánh giá có tích hợp công nghệ số như sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Giữa tiết học, giáo viên cho cả lớp làm nhanh 5 câu trắc nghiệm trên ứng dụng trực tuyến để xem ngay tỉ lệ sai về điều kiện tự nhiên của Ai Cập và Lưỡng Hà, rồi dừng lại giảng sâu phần còn nhầm lẫn."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Học sinh tự lập sơ đồ tư duy so sánh thành tựu văn minh trên bảng tương tác trực tuyến, đối chiếu bộ tiêu chí đã thống nhất cùng lớp rồi tự viết ba dòng phản tư về điều đã rõ, điều còn mơ hồ và cách tự bổ sung."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối chủ đề, học sinh làm bài kiểm tra viết 45 phút trên hệ thống LMS có bật chế độ khóa thẻ trình duyệt để lấy điểm kiểm tra định kì giữa học kì I."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Trong kế hoạch đánh giá cả học kì, giáo viên dành tỉ trọng thời gian lớn nhất cho các bài kiểm tra tổng kết lấy điểm như Nhiệm vụ 3, còn hoạt động tự phản tư như Nhiệm vụ 2 chỉ tổ chức một lần vào cuối năm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thể hiện triết lí Đánh giá vì sự tiến bộ của người học vì giáo viên sử dụng dữ liệu phản hồi tức thời trong tiết học để điều chỉnh ngay hoạt động giảng dạy.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Giáo viên giữ vai trò chủ đạo thu thập minh chứng ngay trong tiến trình dạy học nhằm phát hiện lỗ hổng kiến thức và điều chỉnh kịp thời cách dạy — đây là đặc trưng cốt lõi của Đánh giá vì sự tiến bộ của người học."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Điểm khác biệt bản chất của Nhiệm vụ 2 so với Nhiệm vụ 1 là học sinh giữ vai trò chủ đạo trong việc đối chiếu tiêu chí, tự giám sát nhận thức và lập kế hoạch tự điều chỉnh theo triết lí Đánh giá như là hoạt động học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nếu Đánh giá vì sự tiến bộ của người học (Nhiệm vụ 1) đặt trọng tâm vào việc giáo viên điều chỉnh giảng dạy thì Đánh giá như là hoạt động học tập (Nhiệm vụ 2) đặt học sinh làm chủ thể thực hành siêu nhận thức và tự điều chỉnh cách học."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách phân bổ tỉ trọng ở Nhiệm vụ 4 vận dụng đúng mô hình đánh giá hiện đại nhằm ưu tiên chuẩn đầu ra, trong đó Đánh giá kết quả học tập chiếm phần nền tảng rộng nhất.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Theo mô hình đánh giá truyền thống, Đánh giá kết quả học tập mới chiếm đáy rộng nhất; còn ở mô hình hiện đại, Đánh giá như là hoạt động học tập và Đánh giá vì sự tiến bộ của người học được mở rộng làm nền tảng, trong khi Đánh giá kết quả học tập thu hẹp ở đỉnh.",
        "correction": "Trong mô hình vận dụng triết lí đánh giá hiện đại, Đánh giá như là hoạt động học tập và Đánh giá vì sự tiến bộ của người học chiếm nền tảng rộng nhất, còn Đánh giá kết quả học tập thu hẹp ở đỉnh.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở Nhiệm vụ 3, khóa thẻ trình duyệt trên hệ thống LMS giúp tăng độ tin cậy chống gian lận, song để bảo đảm tính công bằng giáo viên vẫn cần chuẩn bị phương án dự phòng đường truyền và thiết bị cho học sinh gặp sự cố.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Trong đánh giá trực tuyến, biện pháp kĩ thuật khóa thẻ trình duyệt giải quyết nguy cơ gian lận nhưng không tự động bảo đảm công bằng nếu có sự chênh lệch về hạ tầng mạng, thiết bị hoặc gián đoạn kĩ thuật ngoài ý muốn."
      }
    ],
    "takeaway": "Mô hình đánh giá hiện đại mở rộng nền tảng Đánh giá như là hoạt động học tập và Đánh giá vì sự tiến bộ của người học; khi tích hợp công nghệ số trên LMS cần cân bằng cả độ tin cậy kĩ thuật lẫn tính công bằng thiết bị.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 2, Chương 3)"
  },
  {
    "id": "COMM005-TF-019",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Nói và nghe: Thuyết trình, phản biện về một vấn đề xã hội** (Ngữ văn lớp 10), giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trước buổi thuyết trình, giáo viên cho học sinh phân tích một bài nói mẫu để làm rõ 4 tiêu chí trong phiếu đánh giá theo tiêu chí (Rubric): lập luận, dẫn chứng thực tế, phong thái diễn đạt và tương tác phản biện."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Sau mỗi lượt thuyết trình nhóm, một nhóm bạn căn cứ vào phiếu đánh giá theo tiêu chí để nêu hai điểm thuyết phục và một câu hỏi phản biện; nhóm trình bày ghi chép góp ý để chỉnh sửa đề cương bài nói."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Ngay sau phần trình bày còn ngập ngừng của một học sinh, giáo viên nhận xét trước lớp: *\"Em thiếu sự tự tin bẩm sinh nên phần thuyết trình chưa đạt yêu cầu, cần mạnh dạn hơn ở lần sau\"* mà không nêu cách cải thiện cấu trúc ý hay kĩ thuật nói."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Để tiết kiệm thời gian chấm cho lớp đông, một đồng nghiệp đề xuất thay thế việc quan sát thuyết trình theo phiếu đánh giá bằng hỏi – đáp nhanh hai câu lí thuyết về bố cục bài nghị luận."
      }
    ],
    "prompt": "Đánh giá tính Đúng hoặc Sai của các nhận định sau dựa trên tình huống vừa nêu:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Lời nhận xét của giáo viên ở Nhiệm vụ 3 đáp ứng yêu cầu của phản hồi mang tính xây dựng vì được đưa ra kịp thời ngay sau khi học sinh hoàn thành bài nói.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Phản hồi tuy kịp thời về thời điểm nhưng lại quy kết đặc điểm cá nhân cố định (\"thiếu sự tự tin bẩm sinh\") và thiếu chỉ dẫn cụ thể về cách cải thiện nhiệm vụ nên không phải phản hồi mang tính xây dựng.",
        "correction": "Phản hồi mang tính xây dựng cần tập trung vào sản phẩm/thao tác cụ thể và chỉ rõ cách cải thiện, không quy kết đặc điểm bẩm sinh hay đưa lời khuyên chung chung.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Đề xuất ở Nhiệm vụ 4 bảo toàn được tính giá trị đo lường năng lực thuyết trình phản biện vì phương pháp hỏi – đáp cũng sử dụng kênh ngôn ngữ nói để đánh giá học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cùng dùng kênh ngôn ngữ nói không đồng nghĩa tương đương về đối tượng đo lường: hỏi – đáp nhanh hai câu lí thuyết về bố cục chỉ đo kiến thức ghi nhớ rời rạc, không đo được năng lực tổ chức bài nói, dẫn chứng và tương tác phản biện.",
        "correction": "Hỏi – đáp nhanh hai câu lí thuyết chỉ kiểm tra kiến thức ghi nhớ rời rạc, làm mất tính giá trị khi đo năng lực thuyết trình và phản biện hoàn chỉnh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Chuỗi Nhiệm vụ 1 và Nhiệm vụ 2 thể hiện xu hướng chuyển dịch vai trò của giáo viên từ người chấm điểm một chiều sang người hướng dẫn học sinh nắm rõ tiêu chí và dùng phản hồi đồng đẳng để tự cải thiện sản phẩm.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Giáo viên minh bạch hóa tiêu chí qua bài mẫu (Nhiệm vụ 1) và tổ chức phản hồi đồng đẳng có căn cứ để nhóm chủ động chỉnh sửa đề cương (Nhiệm vụ 2), đúng tinh thần đánh giá hiện đại."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để xử lí áp lực thời gian nêu ở Nhiệm vụ 4 mà vẫn giữ vững tính giá trị đo lường, phương án tối ưu là tinh gọn phiếu đánh giá còn 3–4 tiêu chí trọng tâm kết hợp đánh giá đồng đẳng có định hướng thay vì chuyển sang hỏi – đáp lí thuyết.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Khi đối mặt xung đột giữa tính khả thi (quỹ thời gian) và tính giá trị (đo đúng năng lực nói – nghe), tinh giản tiêu chí cốt lõi và huy động đánh giá đồng đẳng có kiểm soát giúp giảm tải chấm bài mà không đánh mất mục tiêu đo lường."
      }
    ],
    "takeaway": "Phản hồi hiệu quả phải gắn với tiêu chí và chỉ dẫn cải tiến cụ thể; giải quyết áp lực thời gian cần tinh gọn công cụ và phối hợp đánh giá đồng đẳng thay vì thay bằng phương pháp lệch mục tiêu đo lường.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-020",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Quản lí tiền và chi tiêu hợp lí** (Giáo dục công dân lớp 7), giáo viên đánh giá năng lực giải quyết vấn đề và phẩm chất *Trách nhiệm, Trung thực* qua 4 nhiệm vụ sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Giao tình huống theo mô hình GRASPS: học sinh đóng vai thủ quỹ câu lạc bộ thiện nguyện của lớp, lập bản kế hoạch dự trù thu – chi cho ngân sách 1.500.000 đồng có khoản phát sinh bất ngờ để trình bày trước Ban đại diện cha mẹ học sinh và giáo viên chủ nhiệm nhằm sử dụng quỹ minh bạch theo phiếu đánh giá 4 tiêu chí đã công bố."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong suốt học kì, giáo viên ghi chép ngắn gọn vào sổ theo dõi các sự kiện điển hình về hành vi thực tế của học sinh khi thực hiện trực nhật, giữ lời hứa và ghi chép quỹ lớp."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Để đánh giá nhanh phẩm chất *Trung thực* trong 15 phút, giáo viên phát bài kiểm tra trắc nghiệm gồm 10 câu hỏi về khái niệm trung thực kèm phiếu để học sinh tự viết bản cam kết rèn luyện."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Khi thấy một học sinh một lần quên nộp hóa đơn mua phấn viết bảng trị giá 15.000 đồng, giáo viên ghi nhận ngay mức Chưa đạt về phẩm chất *Trung thực* cho học kì đó mà chưa trao đổi tìm hiểu nguyên nhân."
      }
    ],
    "prompt": "Xác định mỗi nhận định dưới đây là Đúng hay Sai khi phân tích tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 chưa đạt chuẩn một nhiệm vụ đánh giá theo mô hình GRASPS vì sản phẩm cuối cùng là bản kế hoạch viết trên giấy thay vì hoạt động mua bán trực tiếp ngoài thực tế.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Nhiệm vụ 1 đã hội tụ đầy đủ 6 thành tố của mô hình GRASPS (mục tiêu, vai trò, đối tượng tiếp nhận, bối cảnh có ràng buộc, sản phẩm cụ thể và tiêu chuẩn đánh giá); sản phẩm đánh giá thực có thể là bản kế hoạch, báo cáo hay bài trình bày giải quyết vấn đề thực tiễn.",
        "correction": "Nhiệm vụ 1 đáp ứng đầy đủ 6 thành tố của mô hình GRASPS và là nhiệm vụ đánh giá thực nhằm đo năng lực giải quyết vấn đề, dù sản phẩm thể hiện dưới dạng bản kế hoạch dự trù.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Sổ ghi chép các sự kiện thường nhật ở Nhiệm vụ 2 phù hợp với bản chất đánh giá phẩm chất vì thu thập được các chỉ báo hành vi quan sát trực tiếp trong bối cảnh tự nhiên qua nhiều thời điểm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Phẩm chất biểu hiện qua thái độ và hành vi ổn định trong cuộc sống hằng ngày; sổ ghi chép sự kiện thường nhật giúp tích lũy minh chứng hành vi khách quan theo chiều dài thời gian."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Bài kiểm tra khái niệm kết hợp bản cam kết ở Nhiệm vụ 3 cung cấp minh chứng đầy đủ cho phẩm chất Trung thực vì đo lường được cả nhận thức chuẩn mực lẫn ý thức tự giác của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận thức khái niệm và lời cam kết trên giấy phản ánh điều học sinh biết nói ra, không bảo đảm hành vi ứng xử thực tế; phẩm chất Trung thực phải được đánh giá qua minh chứng hành vi thực trong nhiều tình huống.",
        "correction": "Bài kiểm tra khái niệm và lời cam kết trên giấy chỉ phản ánh nhận thức lí thuyết, không thể thay thế minh chứng hành vi thực tế khi đánh giá phẩm chất Trung thực.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Kết luận của giáo viên ở Nhiệm vụ 4 bảo đảm tính khách quan và độ tin cậy cao vì căn cứ trực tiếp trên một sự kiện hành vi có thật thay vì dựa vào cảm tính chung chung.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Một sự kiện đơn lẻ chưa xác minh nguyên nhân (có thể do sơ suất quên nộp chứ không cố ý gian dối) không đủ độ tin cậy để kết luận phẩm chất cả học kì; kết luận vội vàng vi phạm tính dài hạn và tính công bằng trong đánh giá phẩm chất.",
        "correction": "Đánh giá phẩm chất đòi hỏi xác minh nguyên nhân và tổng hợp tính ổn định của hành vi qua nhiều thời điểm; không được suy diễn kết luận cả học kì từ một sự cố đơn lẻ.",
        "misconceptionTag": "threshold-error"
      }
    ],
    "takeaway": "Đánh giá năng lực cần nhiệm vụ gắn bối cảnh thực (GRASPS), còn đánh giá phẩm chất phải tích lũy minh chứng hành vi đa thời điểm và xác minh nguyên nhân trước khi kết luận.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-021",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Tách chất ra khỏi hỗn hợp** (Khoa học tự nhiên lớp 6), giáo viên đánh giá năng lực *Tìm hiểu tự nhiên* và *Giải quyết vấn đề* qua tình huống xử lí nước đục sau mưa lũ với 4 nhiệm vụ sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Học sinh làm việc nhóm thiết kế và lắp ráp mô hình lọc nước đơn giản từ chai nhựa, sỏi, cát, than hoạt tính, bông gòn để làm trong mẫu nước bùn lấy tại ao trường."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong lúc các nhóm thực hành, giáo viên dùng phiếu đánh giá theo tiêu chí (Rubric) mô tả 4 bậc phát triển (Mức 1: làm theo hướng dẫn từng bước; Mức 2: tự lắp đúng thứ tự vật liệu; Mức 3: giải thích vai trò từng lớp lọc và tự điều chỉnh khi nước chảy chậm; Mức 4: tối ưu mô hình và đề xuất lưu ý an toàn nước sau lọc)."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Sau khi xác định nhóm 2 đang ở Mức 2, giáo viên ghi chú: *\"Nhóm đã xếp đúng thứ tự vật liệu; hãy thử thay đổi độ dày lớp cát mịn và giải thích vì sao tốc độ lọc thay đổi để tiến lên Mức 3\"*."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Khi trao đổi với phụ huynh, giáo viên giải thích rằng bài đánh giá năng lực đòi hỏi cao hơn bài đánh giá kiến thức, kĩ năng chủ yếu ở việc tăng số lượng câu hỏi để bao phủ nhiều nội dung sách giáo khoa hơn."
      }
    ],
    "prompt": "Dựa vào dữ liệu tình huống trên, hãy cho biết các nhận định sau là Đúng hay Sai:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 đáp ứng đặc trưng của đánh giá gắn với bối cảnh cộng đồng và đánh giá thực vì yêu cầu học sinh vận dụng kiến thức tách chất để xử lí vấn đề nước đục ngoài đời sống.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Tình huống xử lí nước đục sau mưa lũ gắn với bối cảnh thực tiễn cộng đồng và chuyển trọng tâm từ ghi nhớ lí thuyết sang thực hiện nhiệm vụ thực hành có ý nghĩa."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách giải thích với phụ huynh ở Nhiệm vụ 4 phản ánh đúng bản chất phân biệt đánh giá năng lực với đánh giá kiến thức, kĩ năng vì kết quả đánh giá năng lực phụ thuộc chủ yếu vào số lượng câu hỏi hoàn thành.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Phụ thuộc vào số lượng câu hỏi/nhiệm vụ hoàn thành là đặc trưng của đánh giá kiến thức, kĩ năng; còn trong đánh giá năng lực, kết quả phụ thuộc vào độ khó và chất lượng giải quyết nhiệm vụ theo các bậc phát triển năng lực.",
        "correction": "Trong đánh giá năng lực, kết quả người học phụ thuộc vào độ khó và mức độ làm chủ nhiệm vụ theo đường phát triển năng lực, không phụ thuộc chủ yếu vào số lượng câu hỏi kiến thức.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Kết hợp phiếu đánh giá 4 bậc ở Nhiệm vụ 2 với gợi ý cụ thể ở Nhiệm vụ 3 vận dụng đúng nguyên tắc đánh giá theo đường phát triển năng lực, giúp định vị mức hiện tại và dẫn dắt bước tiến trong vùng phát triển gần của học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đánh giá theo đường phát triển năng lực không dừng ở xếp mức hiện tại (Mức 2) mà dùng mô tả bậc kế tiếp làm căn cứ phản hồi cụ thể giúp học sinh vươn lên Mức 3."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để bảo đảm tính giá trị khi xác định đầy đủ từ Mức 1 đến Mức 4 ở Nhiệm vụ 2, giáo viên cần phối hợp quan sát thao tác lắp ráp, đánh giá sản phẩm lọc với hỏi – đáp ngắn thay vì chỉ chấm độ trong của mẫu nước thu được.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Nếu chỉ chấm độ trong của nước (sản phẩm cuối), giáo viên không phân biệt được nhóm tự làm chủ thao tác và hiểu bản chất khoa học (Mức 3–4) với nhóm làm theo mẫu rập khuôn (Mức 1–2); phối hợp đa phương pháp giúp thu đủ minh chứng cho từng bậc năng lực."
      }
    ],
    "takeaway": "Đánh giá năng lực tập trung vào độ khó và bậc phát triển của nhiệm vụ thực tiễn, đòi hỏi phối hợp quan sát quá trình, đánh giá sản phẩm và hỏi – đáp để không bỏ sót bản chất nhận thức phía sau kết quả.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 2)"
  },
  {
    "id": "COMM005-TF-022",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "quy-trinh-8-buoc",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi triển khai quy trình 8 bước đánh giá cho chủ đề **Giải bài toán có đến hai bước tính** (Toán lớp 3), một giáo viên thực hiện 4 công việc sau:",
    "tasks": [
      {
        "label": "Bước 1 • Mục tiêu",
        "text": "Giáo viên ghi mục tiêu đánh giá là *\"Học sinh hiểu bài và nắm chắc cách giải toán có lời văn\"* mà không nêu hành vi quan sát được hay mốc thời gian hoàn thành."
      },
      {
        "label": "Bước 2 • Tiến hành",
        "text": "Vừa đọc xong câu hỏi tìm bước tính thứ nhất, giáo viên gọi ngay em ngồi bàn đầu; thấy em chần chừ 2 giây, giáo viên ngắt lời và chuyển ngay sang em khác để giữ nhịp độ tiết học."
      },
      {
        "label": "Bước 3 • Phân tích",
        "text": "Sau bài luyện tập viết, giáo viên thống kê lỗi sai phổ biến (nhầm phép tính ở bước 2), chia tạm thời lớp thành 3 nhóm theo nhu cầu hỗ trợ và bảo mật kết quả cá nhân của học sinh."
      },
      {
        "label": "Bước 4 • Điều chỉnh",
        "text": "Sau khi trả bài và ghi nhận xét cho từng em, giáo viên chuyển thẳng sang chủ đề mới vì cho rằng việc điều chỉnh kế hoạch dạy học chỉ nên thực hiện sau các đợt đánh giá định kì."
      }
    ],
    "prompt": "Nhận định nào sau đây Đúng, nhận định nào Sai đối với tình huống sư phạm trên?",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cách viết mục tiêu đánh giá ở Bước 1 đã đáp ứng đầy đủ các tiêu chí của khung SMART vì diễn đạt ngắn gọn và bao quát trọng tâm của chủ đề.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Các động từ chung chung như \"hiểu bài\", \"nắm chắc\" thiếu tính cụ thể, không đo lường được bằng hành vi quan sát và thiếu mốc thời gian hoàn thành nên chưa đạt tiêu chí khung SMART.",
        "correction": "Mục tiêu đánh giá theo khung SMART phải dùng động từ hành vi cụ thể, đo lường được, vừa sức, phù hợp yêu cầu cần đạt và có mốc thời gian xác định.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thao tác đặt câu hỏi và chuyển lượt sau 2 giây ở Bước 2 giúp nâng cao hiệu quả thời gian vấn đáp mà không làm ảnh hưởng đến chất lượng minh chứng tư duy của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Trong vấn đáp, học sinh (đặc biệt ở tiểu học) cần thời gian chờ tối thiểu 3–5 giây để xử lí câu hỏi; ngắt lời sau 2 giây tạo áp lực tâm lí và khiến giáo viên đánh giá nhầm học sinh tư duy chậm là không hiểu bài.",
        "correction": "Cần bảo đảm thời gian chờ 3–5 giây sau khi đặt câu hỏi để học sinh kịp suy nghĩ, giúp thu được minh chứng trung thực về khả năng tư duy thay vì tốc độ phản xạ bề mặt.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc thống kê lỗi sai, phân nhóm hỗ trợ tạm thời kèm bảo mật kết quả cá nhân ở Bước 3 vận dụng đúng yêu cầu bước Phân tích và xử lí kết quả để phục vụ dạy học phân hóa.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bước 6 (Phân tích và xử lí kết quả) đòi hỏi phát hiện xu hướng lỗi sai của lớp, tôn trọng bảo mật cá nhân và phân nhóm linh hoạt theo nhu cầu học tập hiện tại (không dán nhãn cố định)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Quyết định ở Bước 4 giúp cân bằng hợp lí giữa tiến độ chương trình và quy trình đánh giá vì bước điều chỉnh dạy học chủ yếu phát huy tác dụng sau các kì kiểm tra định kì.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Quy trình 8 bước là vòng lặp cải tiến khép kín: bỏ qua bước 8 (điều chỉnh dạy học, ôn tập khắc phục lỗi bước 2) ngay trong tiến trình chủ đề sẽ khiến lỗ hổng kiến thức tích tụ sang các bài sau, làm mất ý nghĩa cốt lõi của đánh giá quá trình.",
        "correction": "Bước sử dụng kết quả để điều chỉnh dạy học phải được thực hiện ngay trong từng chủ đề để xử lí kịp thời lỗi sai phổ biến, không chờ đến các đợt đánh giá định kì.",
        "misconceptionTag": "timing-error"
      }
    ],
    "takeaway": "Quy trình 8 bước đánh giá vận hành như một vòng lặp khép kín: mục tiêu SMART rõ hành vi, thu thập minh chứng tôn trọng thời gian chờ, phân tích lỗi bảo mật và điều chỉnh dạy học ngay trong chủ đề.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
  },
  {
    "id": "COMM005-TF-023",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Tỉ số phần trăm và giải toán có lời văn** (Toán lớp 5), giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Đầu tiết học đầu tiên, giáo viên phát phiếu bài tập ngắn 3 câu để chẩn đoán kiến thức nền về phân số thập phân nhằm điều chỉnh tiến độ bài giảng."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong tiết luyện tập, học sinh tự đối chiếu bài giải của mình với tiêu chí mẫu rồi đổi vở nhận xét chéo theo cặp để bạn sửa ngay lỗi tính toán."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối tiết luyện tập, giáo viên nêu công khai trước lớp rằng tốc độ tính toán của em Nam còn chậm và kém xa em Lan cùng bàn để nhắc nhở em cố gắng."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối học kì I, nhà trường tổ chức bài kiểm tra viết 40 phút nhằm xác nhận mức độ hoàn thành yêu cầu cần đạt của chương trình và phục vụ tổng kết học kì."
      }
    ],
    "prompt": "Hãy xem xét tính Đúng hoặc Sai của từng nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 và Nhiệm vụ 2 đều thuộc hình thức đánh giá thường xuyên vì diễn ra trong tiến trình dạy học nhằm cung cấp phản hồi kịp thời để điều chỉnh việc dạy và việc học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá thường xuyên được tiến hành liên tục ở các thời điểm của bài học (chẩn đoán đầu bài, luyện tập trong bài) nhằm phát hiện kịp thời khó khăn và hỗ trợ điều chỉnh ngay."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động tự đối chiếu tiêu chí và nhận xét chéo ở Nhiệm vụ 2 chỉ là hoạt động ôn luyện thông thường, không thuộc đánh giá thường xuyên vì chủ thể đánh giá thường xuyên phải là giáo viên trực tiếp giảng dạy.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Đánh giá thường xuyên có sự tham gia đa chiều của nhiều chủ thể gồm giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng và cha mẹ học sinh; tự đối chiếu tiêu chí và góp ý chéo là biểu hiện tiêu biểu của đánh giá thường xuyên.",
        "correction": "Đánh giá thường xuyên huy động đa chủ thể (giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng, cha mẹ học sinh), không giới hạn ở riêng giáo viên.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách phản hồi ở Nhiệm vụ 3 vi phạm nguyên tắc của đánh giá thường xuyên vì so sánh trực tiếp học sinh này với học sinh khác trước tập thể thay vì căn cứ vào sự tiến bộ cá nhân.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đánh giá thường xuyên yêu cầu tôn trọng đặc điểm riêng, không so sánh học sinh với nhau và tránh nhận xét tiêu cực công khai làm tổn thương tâm lí hay giảm động lực học tập."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Kết quả bài kiểm tra cuối học kì I ở Nhiệm vụ 4 có thể thay thế Nhiệm vụ 1 và Nhiệm vụ 2 trong việc cung cấp phản hồi tức thời để điều chỉnh trực tiếp các tiết dạy của chính chủ đề tỉ số phần trăm.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Đánh giá định kì diễn ra sau khi đã kết thúc giai đoạn học tập nên dữ liệu có độ trễ lớn, chủ yếu dùng để xác nhận chuẩn đầu ra và cải tiến kế hoạch cho học kì/năm học sau; nó không thể thay thế chức năng điều chỉnh tức thời của đánh giá thường xuyên.",
        "correction": "Đánh giá định kì có độ trễ thời gian nên dùng để xác nhận kết quả giai đoạn và điều chỉnh kế hoạch dài hạn, không thể thay thế phản hồi tức thời của đánh giá thường xuyên trong từng tiết học.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Đánh giá thường xuyên (đa chủ thể, không so sánh học sinh) bảo đảm phản hồi tức thời trong tiết học, còn đánh giá định kì xác nhận kết quả sau một giai đoạn và không thể thay thế nhau.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 1)"
  },
  {
    "id": "COMM005-TF-024",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong môn **Tin học lớp 10** chủ đề **Thiết kế trang web tĩnh giới thiệu văn hóa vùng miền**, giáo viên tổ chức 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Đầu tiết 2, giáo viên cho cả lớp trả lời nhanh 5 câu trắc nghiệm trực tuyến về cấu trúc thẻ tạo trang web để phát hiện lỗ hổng kiến thức và giảng bổ sung ngay."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong tiết thực hành nhóm, giáo viên dùng bảng kiểm theo dõi 4 chỉ báo hợp tác và góp ý trực tiếp giúp các nhóm điều chỉnh phân công."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Giữa học kì, giáo viên tổ chức bài thực hành tạo một trang web giới thiệu bản thân trên máy tính trong 45 phút, chấm theo phiếu đánh giá theo tiêu chí (Rubric) đã công bố từ đầu tháng để lấy một đầu điểm giữa kì."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối học kì, mỗi nhóm nộp dự án trang web hoàn chỉnh làm sản phẩm đánh giá cuối kì theo thang tiêu chí thống nhất của tổ chuyên môn và giáo viên dự định lấy chung một điểm sản phẩm cho mọi thành viên trong nhóm."
      }
    ],
    "prompt": "Đối chiếu với lí luận đánh giá trong giáo dục, xác định tính Đúng hoặc Sai của các nhận định sau:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 3 và Nhiệm vụ 4 chưa đủ điều kiện pháp lí làm đánh giá định kì vì đánh giá định kì ở cấp trung học phải tổ chức bằng bài kiểm tra viết trên giấy.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Theo nguyên tắc đa dạng hoá phương pháp phù hợp đặc thù môn học, đánh giá định kì được thực hiện linh hoạt qua bài kiểm tra trên giấy hoặc trên máy tính, bài thực hành và dự án học tập.",
        "correction": "Đánh giá định kì cấp trung học được thực hiện bằng bài kiểm tra (trên giấy hoặc trên máy tính), bài thực hành hoặc dự án học tập, không giới hạn ở kiểm tra viết trên giấy.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Chuỗi 4 nhiệm vụ thể hiện mối quan hệ bổ trợ giữa đánh giá thường xuyên (Nhiệm vụ 1, 2) nhằm hỗ trợ tiến bộ trong quá trình học và đánh giá định kì (Nhiệm vụ 3, 4) nhằm xác nhận kết quả đạt được.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá thường xuyên chẩn đoán lỗ hổng và điều chỉnh quá trình thực hành, tạo nền tảng để học sinh đạt yêu cầu cần đạt được xác nhận ở đánh giá giữa kì và cuối kì."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc công bố trước phiếu đánh giá theo tiêu chí (Rubric) ở Nhiệm vụ 3 và dùng thang tiêu chí thống nhất của tổ chuyên môn ở Nhiệm vụ 4 bảo đảm tính minh bạch và nhất quán khi chấm bài thực hành, dự án.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Công khai tiêu chí trước khi làm bài giúp học sinh định hướng rõ yêu cầu cần đạt, còn thống nhất thang tiêu chí trong tổ chuyên môn giúp hạn chế sai lệch chủ quan giữa các giáo viên."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở Nhiệm vụ 4, vì thang tiêu chí của tổ chuyên môn đã thống nhất rõ ràng nên việc lấy chung một điểm sản phẩm nhóm cho mọi thành viên đã bảo đảm tính công bằng và tính giá trị khi ghi điểm tổng kết cá nhân.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Chấm sản phẩm nhóm thống nhất chỉ bảo đảm độ nhất quán trên sản phẩm chung; nếu gán đồng loạt một điểm cho mọi thành viên mà không có minh chứng đóng góp cá nhân (phân công, vấn đáp bảo vệ, bảng kiểm quá trình) sẽ làm giảm tính giá trị và tính công bằng khi xếp loại từng học sinh.",
        "correction": "Khi dùng dự án nhóm làm đánh giá định kì, cần kết hợp điểm sản phẩm chung với minh chứng đóng góp và hiểu biết cá nhân (vấn đáp, nhật kí phân công, quan sát) để bảo đảm tính giá trị và công bằng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Đánh giá định kì có thể thực hiện qua bài thực hành và dự án học tập; khi chấm dự án nhóm lấy điểm cá nhân cần tách bạch minh chứng đóng góp của từng thành viên bên cạnh chất lượng sản phẩm chung.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-025",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "van-ban-phap-li",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tại một trường Tiểu học, giáo viên chủ nhiệm lớp 4 triển khai đánh giá học sinh theo **Thông tư số 27/2020/TT-BGDĐT** thông qua 4 hoạt động sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trong các tiết Toán và Tiếng Việt, giáo viên kết hợp quan sát, vấn đáp, kiểm tra viết và đánh giá qua sản phẩm, hồ sơ học tập để nhận xét, hỗ trợ kịp thời từng học sinh."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong giờ sinh hoạt lớp, giáo viên tổ chức cho học sinh tự nhận xét, nhận xét bạn về biểu hiện phẩm chất chăm chỉ, trung thực và trao đổi định kì với cha mẹ học sinh để phối hợp động viên các em."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Vào giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học, giáo viên chủ nhiệm phối hợp với giáo viên bộ môn tổng hợp nhận xét về sự hình thành, phát triển từng phẩm chất chủ yếu và năng lực cốt lõi."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối năm học, để tạo sự liên thông sớm với cấp trung học cơ sở, giáo viên đề xuất đánh giá định kì phẩm chất và năng lực học sinh lớp 4 theo 4 mức: Tốt, Khá, Đạt, Chưa đạt."
      }
    ],
    "prompt": "Đánh giá tính Đúng hoặc Sai của các nhận định sau dựa trên tình huống vừa nêu:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Các phương pháp đánh giá thường xuyên mà giáo viên vận dụng ở Nhiệm vụ 1 phù hợp với quy định của Thông tư số 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư số 27/2020/TT-BGDĐT quy định 4 nhóm phương pháp đánh giá thường xuyên ở tiểu học gồm: quan sát; đánh giá qua hồ sơ học tập, sản phẩm, hoạt động; vấn đáp; kiểm tra viết."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động ở Nhiệm vụ 2 phản ánh đúng tinh thần đánh giá vì sự tiến bộ của học sinh và sự phối hợp đa chủ thể theo Thông tư số 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Thông tư số 27/2020/TT-BGDĐT khuyến khích học sinh tự nhận xét, nhận xét bạn để hoàn thiện bản thân và huy động cha mẹ học sinh phối hợp theo dõi, động viên quá trình rèn luyện."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Kế hoạch 4 mốc thời điểm ở Nhiệm vụ 3 bị thừa hai mốc giữa kì vì Thông tư số 27/2020/TT-BGDĐT quy định đánh giá định kì về phẩm chất và năng lực giống mốc kiểm tra định kì cuối học kì I và cuối năm học.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Theo Thông tư số 27/2020/TT-BGDĐT, đánh giá định kì về phẩm chất và năng lực học sinh tiểu học thực hiện vào đủ 4 thời điểm (giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học).",
        "correction": "Theo Thông tư số 27/2020/TT-BGDĐT, đánh giá định kì về sự hình thành và phát triển phẩm chất, năng lực được thực hiện vào 4 thời điểm: giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 là phương án cải tiến hợp lệ giúp tăng độ phân hóa kết quả rèn luyện ở lớp 4 và tạo sự thống nhất với thang đánh giá của Thông tư số 22/2021/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Đề xuất vừa trái quy định pháp lí của Thông tư số 27/2020/TT-BGDĐT (tiểu học chỉ đánh giá phẩm chất, năng lực theo 3 mức: Tốt, Đạt, Cần cố gắng) vừa gây áp lực phân loại sớm không phù hợp đặc điểm tâm lí lứa tuổi tiểu học; thang 4 mức chỉ áp dụng ở cấp trung học theo Thông tư số 22/2021/TT-BGDĐT.",
        "correction": "Theo Thông tư số 27/2020/TT-BGDĐT, đánh giá định kì phẩm chất, năng lực học sinh tiểu học chỉ gồm 3 mức (Tốt, Đạt, Cần cố gắng); không được tự ý áp dụng thang 4 mức của cấp trung học.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Thông tư số 27/2020/TT-BGDĐT quy định đánh giá định kì phẩm chất, năng lực tiểu học ở 4 mốc trong năm theo 3 mức (Tốt, Đạt, Cần cố gắng), tránh nhầm lẫn với thang 4 mức của Thông tư số 22/2021/TT-BGDĐT.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (Thông tư 27/2020/TT-BGDĐT)"
  },
  {
    "id": "COMM005-TF-026",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy học chủ đề *Chiến thắng Điện Biên Phủ năm 1954* (Lịch sử và Địa lí 9), giáo viên thiết kế phương pháp kiểm tra viết kết hợp cả trắc nghiệm khách quan lẫn tự luận và thực hiện theo quy trình chuẩn:",
    "tasks": [
      {
        "label": "Cấu trúc đề viết",
        "text": "Phần I gồm 16 câu trắc nghiệm nhiều lựa chọn bao phủ bối cảnh, diễn biến chính và ý nghĩa; Phần II gồm 1 câu tự luận phân tích nguyên nhân thắng lợi và rút ra bài học lịch sử."
      },
      {
        "label": "Quy trình triển khai",
        "text": "Xác định mục tiêu và nội dung cần đo, lựa chọn dạng thức kết hợp, biên soạn câu hỏi kèm đáp án và hướng dẫn chấm, tổ chức kiểm tra nghiêm túc và chấm bài theo tiêu chí."
      },
      {
        "label": "Khâu sau khi chấm",
        "text": "Phân tích tỉ lệ sai ở từng câu, nhận xét lỗi lập luận trong bài tự luận và dành thời gian sửa lỗi cho học sinh."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp kiểm tra viết kết hợp tự luận và trắc nghiệm khách quan:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": false,
        "text": "Phương pháp kiểm tra viết chỉ đo lường được khả năng ghi nhớ, tái hiện kiến thức và không có khả năng đánh giá tư duy phân tích, lập luận hay sáng tạo.",
        "explanation": "Sai. Nếu được thiết kế tốt (đặc biệt qua câu hỏi tự luận hoặc nhiệm vụ viết mở), kiểm tra viết đo hiệu quả cả các mức tư duy bậc cao như phân tích, đánh giá, lập luận và giải quyết vấn đề.",
        "correction": "Kiểm tra viết có thể đo cả ghi nhớ kiến thức lẫn các mức tư duy bậc cao như phân tích, đánh giá, lập luận và sáng tạo khi thiết kế câu hỏi phù hợp.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Việc phối hợp phần trắc nghiệm khách quan với phần tự luận giúp đề kiểm tra vừa bao quát phạm vi kiến thức rộng vừa đánh giá được chiều sâu lập luận của học sinh.",
        "explanation": "Đúng. Trắc nghiệm khách quan bù đắp độ bao phủ rộng, chấm nhanh khách quan; tự luận bù đắp khả năng đo tư duy bậc cao, diễn đạt ngôn ngữ và lập luận cá nhân."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Ưu thế nổi bật của phương pháp kiểm tra viết là cho phép giáo viên trực tiếp quan sát thái độ hợp tác và kĩ năng ứng xử tức thời của học sinh trong quá trình làm việc nhóm.",
        "explanation": "Sai. Kiểm tra viết thu thập minh chứng qua bài làm ngôn ngữ viết cá nhân; muốn theo dõi thái độ hợp tác và ứng xử tức thời trong nhóm cần dùng phương pháp quan sát kết hợp hỏi – đáp.",
        "correction": "Đo thái độ hợp tác và ứng xử tức thời khi làm việc nhóm là thế mạnh của phương pháp quan sát, không phải kiểm tra viết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Khâu phân tích tỉ lệ sai và nhận xét lỗi lập luận sau khi chấm giúp biến bài kiểm tra viết từ công cụ xác nhận điểm số đơn thuần thành phương tiện phản hồi điều chỉnh dạy và học.",
        "explanation": "Đúng. Khi giáo viên phân tích lỗi cụ thể sau khi chấm và tổ chức phản hồi, học sinh hiểu rõ lỗ hổng của mình để cải thiện và giáo viên điều chỉnh cách dạy ở các tiết tiếp theo."
      }
    ],
    "takeaway": "**Phương pháp kiểm tra viết kết hợp** phát huy thế mạnh bao quát kiến thức (trắc nghiệm khách quan) lẫn chiều sâu lập luận (tự luận), và chỉ trọn vẹn giá trị khi khép kín bằng **phân tích lỗi và phản hồi điều chỉnh**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.1"
  },
  {
    "id": "COMM005-TF-027",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Sử thi và viết văn bản nghị luận xã hội** (Ngữ văn lớp 10), giáo viên tổ chức 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trong 5 phút đầu tiết 1, giáo viên lần lượt gọi 3 học sinh trả lời nhanh các câu hỏi ngắn về đặc trưng không gian, thời gian và nhân vật sử thi để kiểm tra mức độ sẵn sàng tiếp cận bài mới."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong tiết đọc hiểu, giáo viên đặt hệ thống câu hỏi dẫn dắt theo nhóm giúp học sinh tự rút ra thông điệp nhân văn từ các chi tiết nghệ thuật tiêu biểu trong đoạn trích."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Kết thúc chủ đề, giáo viên tổ chức bài kiểm tra viết tự luận 45 phút yêu cầu học sinh trình bày quan điểm cá nhân về khát vọng cộng đồng hiện nay, kèm đáp án mở và biểu điểm chi tiết."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Khi họp tổ chuyên môn, một đồng nghiệp đề xuất chuyển toàn bộ bài kiểm tra tự luận ở Nhiệm vụ 3 sang câu hỏi nhiều lựa chọn để vừa chấm nhanh bằng phần mềm vừa đánh giá tương đương khả năng lập luận và sáng tạo ngôn từ."
      }
    ],
    "prompt": "Dựa vào dữ liệu tình huống trên, hãy cho biết các nhận định sau là Đúng hay Sai:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo thời điểm và hình thức tổ chức, Nhiệm vụ 1 thuộc dạng hỏi – đáp đầu giờ theo hình thức cá nhân, còn Nhiệm vụ 2 là hỏi – đáp gợi mở trong bài theo hình thức nhóm.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Nhiệm vụ 1 diễn ra đầu tiết với từng cá nhân để kiểm tra kiến thức nền; Nhiệm vụ 2 diễn ra trong tiến trình hình thành kiến thức mới, dẫn dắt nhóm tự phát hiện thông điệp văn bản."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thuộc dạng hỏi – đáp tổng kết vì đích cuối cùng của hệ thống câu hỏi là giúp học sinh khái quát hóa thông điệp của đoạn trích sử thi.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhiệm vụ 2 diễn ra ngay trong tiết đọc hiểu để dẫn dắt khám phá tri thức mới nên là hỏi – đáp gợi mở; hỏi – đáp tổng kết chỉ tiến hành sau khi đã học xong trọn vẹn chủ đề hoặc chương.",
        "correction": "Nhiệm vụ 2 diễn ra trong tiết hình thành kiến thức mới nhằm dẫn dắt học sinh tự khám phá thông điệp nên thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất ở Nhiệm vụ 4 có cơ sở khoa học đầy đủ vì câu hỏi nhiều lựa chọn vừa giúp chấm nhanh khách quan trên máy tính, vừa tạo điều kiện để học sinh bộc lộ năng lực lập luận và sáng tạo ngôn từ tương đương tự luận.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Câu hỏi nhiều lựa chọn có ưu thế chấm nhanh, khách quan và bao quát rộng nhưng bị giới hạn trong các phương án cho sẵn nên không thể đo lường năng lực lập luận độc lập và sáng tạo ngôn từ như bài viết tự luận.",
        "correction": "Câu hỏi nhiều lựa chọn chấm nhanh và khách quan nhưng giới hạn trong phương án có sẵn, không thể thay thế tự luận trong việc đo năng lực lập luận và sáng tạo ngôn từ.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong Nhiệm vụ 3, giữ hình thức viết tự luận kết hợp đáp án mở, biểu điểm chi tiết và thống nhất chấm mẫu giữa các giáo viên là cách nâng cao hiệu quả đồng thời tính giá trị đo lường và độ tin cậy chấm điểm.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Tự luận bảo toàn tính giá trị cho mục tiêu viết nghị luận, còn đáp án mở, biểu điểm chi tiết và chấm mẫu thống nhất giúp kiểm soát sai số chủ quan của người chấm, qua đó nâng cao độ tin cậy."
      }
    ],
    "takeaway": "Không đánh đổi tính giá trị đo lường lập luận, sáng tạo của tự luận lấy tốc độ chấm của trắc nghiệm khách quan; thay vào đó hãy chuẩn hóa đáp án mở, biểu điểm và chấm mẫu để nâng độ tin cậy.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-028",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Phòng, chống bạo lực gia đình và bảo vệ môi trường** (Giáo dục công dân lớp 8), giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Ngay sau khi hình thành kiến thức mới về quyền và nghĩa vụ công dân, giáo viên đặt câu hỏi cho cả lớp để học sinh hệ thống hóa trọng tâm, sửa ngay các cách hiểu chưa chính xác và mở rộng tình huống pháp lí."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong suốt 20 phút hỏi – đáp, giáo viên chủ yếu gọi lặp lại 4 học sinh ăn nói lưu loát nhất lớp, đồng thời căn cứ vào sự tự tin của 4 em để kết luận cả lớp đã nắm vững bài học."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối chương, giáo viên tổ chức bài kiểm tra viết trên máy tính gồm 20 câu trắc nghiệm khách quan bám sát ma trận để bao quát rộng nội dung cho 42 học sinh."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Sau khi hệ thống chấm điểm tự động xong ở Nhiệm vụ 3, giáo viên chỉ nhập điểm vào sổ mà không phân tích tỉ lệ sai theo từng đơn vị kiến thức hay phản hồi cho học sinh."
      }
    ],
    "prompt": "Nhận định nào sau đây Đúng, nhận định nào Sai đối với tình huống sư phạm trên?",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng hỏi – đáp kiểm tra đầu giờ nhằm chẩn đoán kiến thức nền của học sinh trước khi tiếp cận nội dung mới.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Nhiệm vụ 1 diễn ra ngay sau khi hình thành kiến thức mới để hệ thống hóa, sửa cách hiểu sai và mở rộng tình huống nên thuộc dạng hỏi – đáp củng cố, không phải hỏi – đáp đầu giờ.",
        "correction": "Nhiệm vụ 1 được tổ chức ngay sau phần hình thành kiến thức mới để hệ thống hóa và sửa lỗi hiểu nhầm nên thuộc dạng hỏi – đáp củng cố.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bài kiểm tra trắc nghiệm khách quan trên máy tính bám sát ma trận ở Nhiệm vụ 3 phát huy đúng ưu thế bao quát phạm vi kiến thức rộng cho lớp đông, chấm nhanh khách quan và hỗ trợ học sinh đối chiếu kết quả.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Trắc nghiệm khách quan bám sát ma trận giúp bao quát rộng yêu cầu cần đạt (tránh học tủ), đánh giá đồng thời 42 học sinh, chấm nhanh và khách quan nhờ công nghệ thông tin."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách xử lí sau kiểm tra ở Nhiệm vụ 4 chưa hoàn thiện bước cuối trong quy trình phương pháp kiểm tra viết vì bỏ qua khâu phân tích lỗi sai và phản hồi điều chỉnh dạy học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Quy trình thực hiện kiểm tra viết không dừng ở chấm điểm và vào sổ mà phải phân tích kết quả, chỉ ra đơn vị kiến thức học sinh còn yếu để giáo viên và học sinh cùng điều chỉnh."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Kết luận ở Nhiệm vụ 2 mắc sai lệch chọn mẫu do thiên vị học sinh diễn đạt lưu loát; để tăng độ tin cậy khi kiểm tra mức hiểu chung của cả lớp, giáo viên cần kết hợp gọi ngẫu nhiên với kĩ thuật phản hồi đồng loạt (thẻ màu, bảng con hoặc câu hỏi nhanh).",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Chỉ gọi 4 em nói lưu loát biến hỏi – đáp thành đối thoại nhóm nhỏ và dễ nhiễu bởi phong thái nói; kết hợp gọi ngẫu nhiên với phản hồi đồng loạt giúp thu thập minh chứng đại diện cho cả 42 học sinh."
      }
    ],
    "takeaway": "Trong hỏi – đáp cần tránh thiên lệch chọn mẫu bằng kĩ thuật phản hồi đồng loạt; trong kiểm tra viết trắc nghiệm phải tận dụng dữ liệu chấm máy để phân tích tỉ lệ sai và phản hồi điều chỉnh.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 1, 3)"
  },
  {
    "id": "COMM005-TF-029",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong giờ **Giáo dục thể chất lớp 6** chủ đề **Kĩ thuật chạy cự li ngắn và phối hợp tiếp sức**, giáo viên thực hiện 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Trước khi học sinh luyện tập, giáo viên công khai 5 chỉ báo kĩ thuật xuất phát thấp và trao tín gậy trên bảng kiểm để theo dõi có chủ đích từng nhóm trong giờ thực hành."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong lúc lớp khởi động, giáo viên tình cờ nhận thấy em Hải có vẻ mặt căng thẳng, tránh né ánh nhìn và đứng tách khỏi nhóm nên ghi nhanh tình huống vào sổ ghi chép các sự kiện thường nhật."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Cuối tiết thực hành, do lớp đông 40 học sinh ngoài sân tập, giáo viên chỉ dựa vào trí nhớ và ấn tượng tổng thể để nhận xét đồng loạt mà không đối chiếu dữ liệu đã đánh dấu trên bảng kiểm."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Khi quan sát thấy một học sinh liên tục chậm nhịp lúc nhận tín gậy, giáo viên tiến hành hỏi – đáp ngắn trực tiếp với em đó để tìm hiểu nguyên nhân rồi điều chỉnh bài tập bổ trợ."
      }
    ],
    "prompt": "Hãy xem xét tính Đúng hoặc Sai của từng nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng quan sát chính thức (định trước) vì giáo viên đã công khai rõ yêu cầu và các chỉ báo hành vi mong đợi trên bảng kiểm trước khi học sinh thực hành.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Quan sát chính thức và định trước có đặc trưng là xác định trước mục tiêu, công khai chỉ báo mong đợi và dùng công cụ ghi nhận có cấu trúc như bảng kiểm hoặc thang đo."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 cũng thuộc dạng quan sát chính thức vì giáo viên đã chủ động ghi chép lại biểu hiện của học sinh vào sổ theo dõi để lưu làm minh chứng lâu dài.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhiệm vụ 2 ghi nhận biểu hiện tâm lí tự phát, thoáng qua ngoài dự kiến trong bối cảnh tự nhiên nên là quan sát không chính thức (không định trước).",
        "correction": "Nhiệm vụ 2 là quan sát không chính thức (không định trước) vì ghi nhận biểu hiện tự phát xảy ra ngoài kế hoạch dự kiến, dù giáo viên vẫn ghi lại bằng sổ ghi chép sự kiện thường nhật.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc kết hợp hỏi – đáp ngắn sau quan sát ở Nhiệm vụ 4 vận dụng đúng giải pháp khắc phục hạn chế của phương pháp quan sát là chỉ thấy biểu hiện bề ngoài mà chưa lí giải rõ nguyên nhân hành vi.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Cùng một biểu hiện chậm nhịp nhận gậy có thể xuất phát từ kĩ thuật, thể lực hoặc tâm lí; hỏi – đáp ngắn giúp xác định đúng nguyên nhân để chọn bài tập bổ trợ phù hợp."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong điều kiện lớp đông 40 học sinh ngoài sân tập ở Nhiệm vụ 3, việc nhận xét dựa trên ấn tượng tổng thể cuối tiết là sự đánh đổi hợp lí về tính khả thi mà vẫn giữ ổn định độ tin cậy của quan sát.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bỏ qua dữ liệu bảng kiểm để dựa vào trí nhớ làm tăng mạnh sai số chủ quan và hiệu ứng ấn tượng, phá vỡ độ tin cậy của phương pháp quan sát; để vừa khả thi vừa tin cậy, giáo viên nên chia lượt quan sát theo nhóm hoặc kết hợp bạn học quan sát chéo theo bảng kiểm.",
        "correction": "Nhận xét theo trí nhớ và ấn tượng chung làm suy giảm mạnh độ tin cậy của quan sát; cần chia nhóm quan sát theo lượt hoặc kết hợp quan sát chéo bằng bảng kiểm để bảo đảm cả tính khả thi lẫn độ tin cậy.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Phân biệt rõ quan sát chính thức và không chính thức; luôn đối chiếu minh chứng đã ghi nhận trên công cụ và kết hợp hỏi – đáp ngắn để làm rõ nguyên nhân phía sau biểu hiện hành vi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"
  },
  {
    "id": "COMM005-TF-030",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Thực hành đo tốc độ chuyển động của vật** (Khoa học tự nhiên lớp 7), giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Giáo viên xây dựng thang đánh giá 4 mức với các chỉ báo nhìn thấy và nghe thấy được về thao tác bấm đồng hồ, đọc số đo và phân công trong nhóm."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trong quá trình các nhóm tiến hành đo trên máng nghiêng, giáo viên di chuyển theo dõi cách học sinh trao đổi, quản lí thời gian và xử lí tình huống sai số đo."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Sau khi thực hành xong, các nhóm dán bảng số liệu và đồ thị quãng đường – thời gian lên bảng để thuyết trình; giáo viên và các nhóm khác cùng quan sát theo hai chỉ báo (độ chính xác của đồ thị; khả năng giải thích kết quả) để góp ý hoàn thiện."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Khi dự giờ rút kinh nghiệm, một đồng nghiệp đề xuất chuyển sang bài kiểm tra viết trên giấy yêu cầu mô tả lại các bước đo tốc độ vì cho rằng kiểm tra viết có tính chuẩn hóa cao hơn nên đo kĩ năng thực hành và hợp tác đáng tin cậy hơn quan sát."
      }
    ],
    "prompt": "Đối chiếu với lí luận đánh giá trong giáo dục, xác định tính Đúng hoặc Sai của các nhận định sau:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc sử dụng thang đánh giá 4 mức ở Nhiệm vụ 1 không phù hợp với phương pháp quan sát vì quan sát thao tác thí nghiệm phải sử dụng bảng kiểm hai mức Có/Không.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Phương pháp quan sát kết hợp linh hoạt với nhiều công cụ khác nhau như bảng kiểm, thang đo (thang đánh giá), phiếu quan sát, sổ ghi chép sự kiện thường nhật hoặc phiếu đánh giá theo tiêu chí (Rubric).",
        "correction": "Phương pháp quan sát có thể kết hợp với thang đánh giá nhiều mức, bảng kiểm, phiếu quan sát, sổ ghi chép sự kiện thường nhật hoặc Rubric tùy yêu cầu phân bậc mức độ.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thể hiện dạng quan sát quá trình, còn Nhiệm vụ 3 kết hợp quan sát sản phẩm với nhận xét tức thời của giáo viên và đánh giá đồng đẳng của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 2 tập trung theo dõi diễn biến thao tác, tương tác và xử lí sai số trong lúc làm thí nghiệm (quan sát quá trình); Nhiệm vụ 3 hướng vào bảng số liệu, đồ thị và phần trình bày sản phẩm để góp ý hoàn thiện (quan sát sản phẩm kết hợp đánh giá đồng đẳng)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Nhiệm vụ 3, vì đối tượng đánh giá có bảng số liệu và đồ thị viết trên giấy nên hoạt động này đã chuyển sang phương pháp kiểm tra viết chứ không còn thuộc phương pháp quan sát.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Quan sát gồm quan sát quá trình và quan sát sản phẩm; khi học sinh trưng bày, thuyết trình bảng số liệu/đồ thị và giáo viên cùng học sinh khác theo dõi theo chỉ báo để góp ý thì đó vẫn là quan sát sản phẩm (kết hợp đánh giá qua sản phẩm).",
        "correction": "Theo dõi học sinh trưng bày, thuyết trình bảng số liệu và đồ thị theo chỉ báo để góp ý thuộc dạng quan sát sản phẩm, không phải phương pháp kiểm tra viết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 là phương án tối ưu vì tính chuẩn hóa cao của bài kiểm tra viết bảo đảm đo lường trực tiếp và chính xác hơn năng lực thao tác dụng cụ thí nghiệm và hợp tác nhóm.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bài kiểm tra viết trên giấy chỉ đo kiến thức lí thuyết về quy trình đo, không phản ánh được năng lực thao tác dụng cụ thực tế và hành vi hợp tác nhóm; muốn tăng độ tin cậy mà giữ đúng tính giá trị cần dùng quan sát có thang đánh giá rõ chỉ báo.",
        "correction": "Bài kiểm tra viết chỉ đo kiến thức lí thuyết về quy trình trên giấy, làm mất tính giá trị khi đo kĩ năng thao tác dụng cụ và hợp tác nhóm; cần giữ phương pháp quan sát kèm thang đánh giá rõ chỉ báo.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Trong thực hành thí nghiệm KHTN, không đánh đổi tính giá trị của quan sát trực tiếp lấy tính chuẩn hóa bề mặt của kiểm tra viết; hãy kết hợp quan sát quá trình – quan sát sản phẩm với thang đánh giá rõ chỉ báo.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 1, 3)"
  },
  {
    "id": "COMM005-TF-031",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án liên môn **Mĩ thuật – Lịch sử và Địa lí 6** mang tên **Thiết kế tập san và mô hình di sản văn hoá địa phương** (kéo dài 3 tuần), giáo viên tổ chức 4 nhiệm vụ:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Ở tiết khởi động, mỗi học sinh vẽ nhanh một sơ đồ phân loại di sản vật thể và phi vật thể trên phiếu học tập trong 15 phút."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Trước khi chia nhóm làm dự án, giáo viên nêu rõ yêu cầu nội dung, hình thức, thời hạn và công bố Phiếu đánh giá theo tiêu chí (Rubric) gồm 4 tiêu chí (tính chính xác lịch sử, tính thẩm mĩ, sự sáng tạo và khả năng thuyết trình)."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Trong suốt 3 tuần thực hiện, giáo viên không xem kế hoạch hay biên bản phân công nhóm mà chỉ chờ ngày cuối thu tập san, mô hình hoàn chỉnh để chấm một điểm chung giống nhau cho các thành viên trong nhóm."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Tại buổi trưng bày, giáo viên tổ chức cho các nhóm tự đánh giá, đánh giá đồng đẳng dựa trên Rubric và viết phản hồi cụ thể điểm mạnh, điểm cần chỉnh sửa."
      }
    ],
    "prompt": "Đánh giá tính Đúng hoặc Sai của các nhận định sau dựa trên tình huống vừa nêu:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo mức độ phức tạp của sản phẩm học tập, phiếu sơ đồ thực hiện trong 15 phút ở Nhiệm vụ 1 thuộc sản phẩm học tập đơn giản, còn tập san và mô hình dự án 3 tuần thuộc sản phẩm học tập phức tạp.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Sản phẩm học tập đơn giản giới hạn ở thao tác hẹp, thời gian ngắn (phiếu học tập, sơ đồ ngắn); sản phẩm phức tạp đòi hỏi huy động nhiều nguồn tư liệu, phối hợp đa kĩ năng và thời gian dài (tập san, mô hình dự án)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Trong phương pháp đánh giá qua sản phẩm học tập, việc công bố Rubric ngay từ đầu ở Nhiệm vụ 2 giúp loại trừ hiện tượng khác biệt về mức độ đóng góp cá nhân giữa các thành viên nhóm.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Công bố Rubric trước khi làm bài giúp minh bạch hóa tiêu chuẩn chất lượng và hạn chế tính chủ quan khi chấm sản phẩm, nhưng không tự ngăn chặn tình trạng ỷ lại trong nhóm; muốn phân định đóng góp cá nhân phải kết hợp theo dõi quá trình, nhật kí phân công và tự đánh giá/đánh giá đồng đẳng.",
        "correction": "Công bố Rubric từ đầu giúp minh bạch tiêu chí và giảm tính chủ quan khi chấm sản phẩm, còn việc phân định mức độ đóng góp cá nhân cần kết hợp theo dõi quá trình, biên bản phân công và đánh giá chéo trong nhóm.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách tổ chức ở Nhiệm vụ 3 chưa tuân thủ đầy đủ quy trình đánh giá qua sản phẩm học tập vì bỏ qua khâu theo dõi quá trình tạo sản phẩm, dẫn đến thiếu minh chứng đánh giá mức độ tham gia của từng học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đánh giá qua sản phẩm học tập phức tạp đòi hỏi giám sát tiến độ, kế hoạch và phân công trong quá trình thực hiện; chỉ chấm sản phẩm cuối cùng khiến giáo viên mất dữ liệu để điều chỉnh kịp thời và dễ gây bất công khi quy đồng điểm nhóm."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để khắc phục bất công của Nhiệm vụ 3 mà vẫn bảo đảm tính khả thi cho dự án 3 tuần, phương án tối ưu là bỏ đánh giá nhóm và yêu cầu từng học sinh tự làm riêng một bộ tập san kèm mô hình hoàn chỉnh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Tách dự án phức tạp thành bài cá nhân làm mất mục tiêu phát triển năng lực giao tiếp và hợp tác, đồng thời gây quá tải thời gian chấm và nguồn lực (giảm tính giá trị mục tiêu lẫn tính khả thi); giải pháp tối ưu là giữ sản phẩm nhóm nhưng bổ sung bảng kiểm tiến độ, nhật kí đóng góp cá nhân và hệ số/tiêu chí đánh giá đồng đẳng nội bộ.",
        "correction": "Phương án tối ưu là giữ hình thức dự án nhóm để bảo toàn mục tiêu năng lực hợp tác, đồng thời bổ sung bảng kiểm theo dõi tiến độ, minh chứng phân công cá nhân và đánh giá đồng đẳng trong nhóm để phân hóa điểm công bằng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Đánh giá qua sản phẩm học tập phức tạp cần kết hợp Rubric công bố sớm với theo dõi tiến độ và minh chứng đóng góp cá nhân để cân bằng tính giá trị, tính công bằng và tính khả thi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 3)"
  },
  {
    "id": "COMM005-TF-032",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I lớp 9, giáo viên chủ nhiệm phối hợp giáo viên môn Toán triển khai xây dựng **Hồ sơ học tập** qua 4 hoạt động:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Tháng đầu tiên, một số học sinh cất mọi tờ giấy nháp, phiếu bài tập rời rạc vào bìa hồ sơ mà không chọn lọc theo tiêu chí và không viết tự nhận xét."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Sau kiểm tra giữa kì, giáo viên hướng dẫn mỗi học sinh đối chiếu kết quả giữa nhiều môn (Toán, Ngữ văn, Khoa học tự nhiên, Tiếng Anh) để xác định điểm mạnh, hạn chế và lập kế hoạch nâng cao năng lực ở môn muốn cải thiện."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Ở chuyên mục riêng cuối bìa hồ sơ, học sinh chọn lọc các bài giải sáng tạo tiêu biểu và giấy chứng nhận sản phẩm khoa học kĩ thuật nổi trội của bản thân để khám phá năng khiếu riêng."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Xuyên suốt học kì, giáo viên sử dụng hồ sơ như một chiến lược sư phạm để theo dõi tiến bộ theo thời gian, phản hồi định kì và hướng dẫn học sinh tự điều chỉnh cách học."
      }
    ],
    "prompt": "Xác định mỗi nhận định dưới đây là Đúng hay Sai khi phân tích tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo phân loại hồ sơ học tập, hoạt động ở Nhiệm vụ 2 thuộc loại hồ sơ tiến bộ, còn hoạt động ở Nhiệm vụ 3 thuộc loại hồ sơ quá trình.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Nhiệm vụ 2 đối chiếu kết quả nhiều môn để lập kế hoạch nâng cao năng lực ở môn muốn cải thiện là **hồ sơ mục tiêu**; Nhiệm vụ 3 chọn lọc các minh chứng xuất sắc nhất để khẳng định năng khiếu riêng là **hồ sơ thành tích** (không phải hồ sơ tiến bộ hay hồ sơ quá trình).",
        "correction": "Hoạt động ở Nhiệm vụ 2 là hồ sơ mục tiêu, còn hoạt động ở Nhiệm vụ 3 là hồ sơ thành tích.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách triển khai xuyên suốt học kì ở Nhiệm vụ 4 xác lập hồ sơ học tập với tư cách là một phương pháp đánh giá, khác với việc chỉ dùng tập hồ sơ hoàn chỉnh như một công cụ lưu trữ minh chứng để chấm điểm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Khi hồ sơ được vận hành như chiến lược theo dõi, phản tư, phản hồi và điều chỉnh việc học trong suốt quá trình thì nó mang tư cách phương pháp đánh giá; còn bản thân tập minh chứng dùng để ghi nhận và đối chiếu theo tiêu chí là công cụ đánh giá."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách làm của học sinh ở Nhiệm vụ 1 phù hợp với giai đoạn đầu xây dựng hồ sơ quá trình vì việc giữ lại đầy đủ giấy nháp mà chưa cần tiêu chí chọn lọc sẽ bảo đảm tính khách quan cho dữ liệu.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù hồ sơ quá trình lưu cả sản phẩm trung gian và bản chỉnh sửa, mọi hồ sơ học tập đều đòi hỏi sự chọn lọc có mục đích gắn với tiêu chí và tự phản tư của người học; dồn giấy tờ rời rạc không tiêu chí biến hồ sơ thành kho lưu trữ hình thức, làm giảm giá trị đo lường.",
        "correction": "Hồ sơ học tập không phải kho lưu trữ giấy tờ rời rạc; ngay từ đầu, việc đưa minh chứng vào hồ sơ quá trình vẫn phải gắn với mục đích, tiêu chí chọn lọc và tự phản tư của học sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dù Nhiệm vụ 4 khắc phục tốt hạn chế chấm điểm rời rạc, hồ sơ học tập vẫn có rủi ro mất cân bằng tính khả thi và khó đo phản ứng tư duy tức thời, nên cần phối hợp linh hoạt với quan sát và hỏi – đáp thay vì dùng làm phương pháp duy nhất.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Hồ sơ học tập tốn thời gian tổ chức – chấm nhận xét (thách thức về tính khả thi) và chủ yếu phản ánh sản phẩm đã qua chỉnh sửa, khó đo năng lực ứng biến trực tiếp trên lớp; do đó phải phối hợp đa phương pháp với quan sát và hỏi – đáp để bảo đảm tính giá trị toàn diện."
      }
    ],
    "takeaway": "Phân biệt chuẩn bốn loại hồ sơ học tập (tiến bộ, quá trình, mục tiêu, thành tích), vai trò kép phương pháp – công cụ và sự cần thiết phối hợp đa phương pháp để bù đắp hạn chế về phản ứng tức thời.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 1, 3)"
  },
  {
    "id": "COMM005-TF-033",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Cơ sở dữ liệu quan hệ và truy vấn SQL** (Tin học 11), giáo viên thiết kế phiếu kiểm tra viết cuối chủ đề gồm 4 câu hỏi tương ứng 4 nhiệm vụ:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "\"Điều gì sẽ xảy ra đối với tính toàn vẹn dữ liệu của hệ thống quản lí thư viện nếu bảng Mượn_Sách không thiết lập khóa chính và khóa ngoại? Hãy phân tích và đề xuất cách khắc phục.\""
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "\"Hãy nêu khái niệm khóa chính, khóa ngoại và viết cú pháp câu lệnh SELECT cơ bản để truy vấn dữ liệu từ một bảng.\""
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Câu hỏi nhiều lựa chọn có phần câu dẫn \"Phát biểu nào sau đây không phải là vai trò của khóa chính trong bảng dữ liệu?\" (từ phủ định viết thường), gồm 4 phương án trong đó hai phương án đồng nghĩa nhau và phương án đúng dài gấp đôi ba phương án còn lại."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Câu hỏi điền vào chỗ trống trích nguyên văn một đoạn sách giáo khoa với 7 chỗ trống, trong đó chỗ trống thứ 4 có thể điền nhiều thuật ngữ khác nhau đều đúng nghĩa."
      }
    ],
    "prompt": "Dựa vào dữ liệu tình huống trên, hãy cho biết các nhận định sau là Đúng hay Sai:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng câu hỏi tự luận mở (kết hợp tình huống giả định và đề xuất hành động), còn Nhiệm vụ 2 thuộc dạng câu hỏi tự luận đóng có phạm vi trả lời xác định.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Nhiệm vụ 1 đặt giả định \"Điều gì sẽ xảy ra... nếu...\" gắn với đề xuất giải pháp (tự luận mở); Nhiệm vụ 2 yêu cầu trình bày khái niệm và cú pháp chuẩn có giới hạn rõ ràng (tự luận đóng)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu hỏi nhiều lựa chọn ở Nhiệm vụ 3 bảo đảm tốt tính khách quan nhờ có đủ 4 phương án lựa chọn và tránh sử dụng phương án \"Tất cả các phương án trên\".",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Dù đủ 4 phương án và không dùng phương án gộp, Nhiệm vụ 3 vẫn vi phạm ba kĩ thuật cốt lõi: không nhấn mạnh từ phủ định ở phần câu dẫn, bố trí hai phương án đồng nghĩa tạo manh mối loại trừ, và phương án đúng dài vượt trội làm lộ đáp án.",
        "correction": "Nhiệm vụ 3 chưa bảo đảm kĩ thuật biên soạn câu hỏi nhiều lựa chọn vì không in đậm/gạch chân từ phủ định, có hai phương án đồng nghĩa gây loại trừ và phương án đúng dài gấp đôi làm lộ đáp án.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc trích nguyên văn đoạn sách giáo khoa kèm 7 chỗ trống ở Nhiệm vụ 4 giúp tăng độ bao phủ kiến thức và đo chính xác mức độ hiểu sâu của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Trích nguyên văn sách giáo khoa chỉ khuyến khích học thuộc lòng máy móc; bố trí tới 7 chỗ trống (vượt mức hợp lí 3–5 chỗ) làm đứt gãy ngữ cảnh, còn chỗ trống chấp nhận nhiều thuật ngữ khiến việc chấm mất tính khách quan.",
        "correction": "Câu điền vào chỗ trống nên diễn đạt lại theo ngữ cảnh mới, giới hạn khoảng 3–5 chỗ trống hợp lí và bảo đảm mỗi chỗ trống chỉ có một đáp án đúng xác định.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu chỉnh sửa phiếu kiểm tra theo hướng cân bằng độ tin cậy và tính giá trị, giáo viên cần giữ Nhiệm vụ 1 kèm hướng dẫn chấm theo tiêu chí rõ ràng, đồng thời biên tập lại Nhiệm vụ 3 và 4 thay vì chuyển toàn bộ sang câu hỏi nhiều lựa chọn.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Nếu chuyển hết sang câu hỏi nhiều lựa chọn sẽ đánh mất tính giá trị khi đo năng lực phân tích và đề xuất khắc phục lỗi cơ sở dữ liệu ở Nhiệm vụ 1; giữ tự luận mở kèm hướng dẫn chấm rõ ràng và sửa lỗi kĩ thuật ở Nhiệm vụ 3, 4 mới cân bằng được độ tin cậy và tính giá trị."
      }
    ],
    "takeaway": "Biên soạn câu hỏi kiểm tra viết cần phối hợp đúng chức năng giữa tự luận mở/đóng và trắc nghiệm khách quan, đồng thời loại bỏ các lỗi lộ manh mối, mơ hồ đáp án và chấm cảm tính.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1)"
  },
  {
    "id": "COMM005-TF-034",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Diện tích hình thang** (Toán 5), đối chiếu khung ba mức độ tư duy (Nhận biết, Thông hiểu, Vận dụng), giáo viên biên soạn 4 nhiệm vụ kiểm tra:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "\"Hãy viết công thức tính diện tích hình thang và nêu ý nghĩa từng kí hiệu trong công thức.\""
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "\"Cho một hình thang có đáy lớn 1,2 m, đáy bé 8 dm, chiều cao 50 cm. Hãy tính diện tích hình thang theo đơn vị dm² và giải thích vì sao cần đổi đơn vị trước khi tính.\""
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Câu hỏi trả lời ngắn: \"Một sân trường hình thang có đáy lớn 42,5 m, đáy bé 31,2 m và chiều cao 18,4 m. Diện tích sân trường đó là bao nhiêu?\" (đề không nêu yêu cầu đơn vị trả lời và quy tắc làm tròn)."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "\"Cho bản vẽ mảnh đất hình chữ nhật kích thước 20 m × 12 m bị cắt bớt một góc tam giác vuông để mở lối đi. Hãy chia mảnh đất còn lại thành các hình đã học (có ít nhất một hình thang), tính diện tích và đề xuất phương án mua gạch lát sân tiết kiệm chi phí nhất theo bảng giá cho trước.\""
      }
    ],
    "prompt": "Nhận định nào sau đây Đúng, nhận định nào Sai đối với tình huống sư phạm trên?",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Ba mức độ tư duy thường dùng để xây dựng câu hỏi đánh giá là: Nhận biết (nhắc lại, mô tả chính xác kiến thức đã học), Thông hiểu (diễn đạt lại, giải thích, so sánh, áp dụng trực tiếp) và Vận dụng (giải quyết tình huống mới, thực tế).",
        "explanation": "Đúng. Giáo trình trình bày thang ba cấp độ tư duy gồm Nhận biết, Thông hiểu và Vận dụng để thiết kế câu hỏi và nhiệm vụ học tập phù hợp với từng yêu cầu cần đạt."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Sự khác biệt về bậc tư duy giữa Nhiệm vụ 2 (Thông hiểu) và Nhiệm vụ 4 (Vận dụng) nằm ở chỗ Nhiệm vụ 2 áp dụng quy trình quen thuộc có sẵn còn Nhiệm vụ 4 đòi hỏi tự cấu trúc bài toán thực tiễn mới và tối ưu phương án.",
        "explanation": "Đúng. Nhiệm vụ 2 chỉ yêu cầu đổi đơn vị và thay vào công thức trong tình huống quen thuộc (Thông hiểu); Nhiệm vụ 4 buộc học sinh tự chia hình, huy động nhiều kiến thức và so sánh chi phí để chọn phương án tối ưu (Vận dụng)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 đạt yêu cầu kĩ thuật của câu hỏi trả lời ngắn vì số liệu đo độ dài đã thống nhất cùng đơn vị mét nên học sinh tự khắc ghi kết quả theo đơn vị m² mà không cần quy định thêm trong đề.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù dữ kiện cùng đơn vị mét, kết quả tính ra số thập phân có tới ba chữ số sau dấu phẩy (678,04 m²) và học sinh có thể đổi sang đơn vị khác hoặc tự làm tròn khác nhau; thiếu quy định đơn vị và quy tắc làm tròn sẽ gây sai lệch, tranh cãi khi chấm.",
        "correction": "Câu hỏi trả lời ngắn ở Nhiệm vụ 3 cần quy định rõ ràng đơn vị ghi đáp số và quy tắc làm tròn (nếu có) để bảo đảm tính khách quan và độ tin cậy khi chấm điểm.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để nâng cao độ tin cậy khi chấm bài kiểm tra cuối kì, giáo viên nên chuyển Nhiệm vụ 4 sang dạng câu hỏi Đúng/Sai cơ bản nhằm vừa rút ngắn thời gian chấm vừa bảo toàn khả năng đánh giá năng lực tự chia hình và lập luận tối ưu chi phí.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Chuyển sang Đúng/Sai cơ bản tuy tăng tốc độ chấm nhưng làm suy giảm nghiêm trọng tính giá trị cấu trúc của Mức 3, vì học sinh không được tự đề xuất cách chia hình và trình bày lập luận tối ưu; giải pháp đúng là giữ tự luận mở kèm hướng dẫn chấm chấp nhận nhiều cách chia hình hợp lí.",
        "correction": "Chuyển Nhiệm vụ 4 sang câu Đúng/Sai cơ bản sẽ đánh đổi mất tính giá trị đo năng lực giải quyết vấn đề mở; cần giữ dạng tự luận kèm hướng dẫn chấm theo tiêu chí ghi nhận nhiều cách chia hình đúng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Phân mức câu hỏi theo ba mức độ tư duy (**Nhận biết – Thông hiểu – Vận dụng**) phải căn cứ vào thao tác nhận thức thực chất, đồng thời cân bằng độ tin cậy khi chấm mà không hy sinh tính giá trị của bài toán vận dụng mở.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3"
  },
  {
    "id": "COMM005-TF-035",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết ôn tập chủ đề **Các quốc gia cổ đại phương Đông** (Lịch sử và Địa lí 6), giáo viên phối hợp vấn đáp và kiểm tra viết qua 4 nhiệm vụ:",
    "tasks": [
      {
        "label": "Vấn đáp trên lớp",
        "text": "\"Nếu em là hướng dẫn viên bảo tàng giới thiệu về kim tự tháp Ai Cập, em sẽ nhấn mạnh giá trị nào nhất và đề xuất quy định gì để du khách bảo vệ di tích?\""
      },
      {
        "label": "Viết – Ghép đôi",
        "text": "Cột trái đánh chữ cái A, B, C, D ghi 4 quốc gia cổ đại; cột phải đánh số 1, 2, 3, 4 ghi đúng 4 thành tựu tiêu biểu tương ứng."
      },
      {
        "label": "Viết – Đúng/Sai",
        "text": "Cho đoạn tư liệu ngắn về vai trò của sông Nin kèm 4 nhận định a, b, c, d, trong đó nhận định b chứa từ cực đoan hóa khẳng định tuyệt đối để tạo ý sai, còn nhận định c dùng kết quả của nhận định a làm tiền đề suy luận."
      },
      {
        "label": "Viết – Tự luận",
        "text": "\"Em hãy trình bày về các quốc gia cổ đại phương Đông.\" (không giới hạn thời gian dự kiến, dung lượng hay trọng tâm nội dung)."
      }
    ],
    "prompt": "Hãy xem xét tính Đúng hoặc Sai của từng nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Câu hỏi Viết – Ghép đôi đúng chuẩn kĩ thuật trình bày vì bố trí số phần tử hai cột bằng nhau (4–4) để học sinh đối chiếu nhanh và cột trái đánh chữ cái giúp dễ đọc.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Câu ghép đôi chuẩn cần có số phương án ở cột trả lời nhiều hơn số vấn đề ở cột dẫn (để hạn chế đoán mò bằng phương pháp loại trừ), đồng thời cột trái (phần dẫn) đánh số thứ tự và cột phải (phương án) đánh chữ cái.",
        "correction": "Câu hỏi ghép đôi chuẩn phải bố trí số phương án ở cột trả lời nhiều hơn số vấn đề ở cột dẫn để chống loại trừ cơ học, đồng thời đánh số ở cột trái và chữ cái ở cột phải.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu hỏi vấn đáp trên lớp thuộc dạng câu hỏi tự luận mở gắn bối cảnh đóng vai, phù hợp với phương pháp vấn đáp nhằm đánh giá khả năng lập luận và vận dụng kiến thức bảo tồn di sản của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Câu hỏi vấn đáp trên lớp không có một đáp án đóng duy nhất mà khuyến khích học sinh lựa chọn giá trị nổi bật, giải thích lí do và đề xuất hành động cụ thể, phát huy ưu thế tương tác của hỏi – đáp."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Câu hỏi Viết – Đúng/Sai vi phạm đồng thời hai nguyên tắc biên soạn câu hỏi Đúng/Sai: dùng từ cực đoan hóa dễ làm lộ ý sai và tạo cấu trúc ý móc xích làm suy giảm tính độc lập giữa các nhận định.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Từ cực đoan hóa ở ý sai trở thành manh mối cho học sinh đoán đúng mà không cần hiểu bài, còn ý móc xích khiến sai sót ở nhận định a kéo theo sai sót dây chuyền ở nhận định c, làm giảm độ tin cậy phép đo."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Câu hỏi Viết – Tự luận có thể nâng cao tính giá trị và tính khách quan ngay lập tức mà không cần sửa lệnh hỏi, chỉ bằng cách yêu cầu học sinh viết dài tối thiểu hai trang giấy.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Chỉ quy định độ dài không giải quyết được gốc rễ là lệnh hỏi quá mơ hồ, thiếu phạm vi và yêu cầu tư duy xác định; học sinh vẫn có thể viết lan man mà giáo viên không có cơ sở chấm nhất quán. Cần thu hẹp trọng tâm (ví dụ: so sánh điều kiện tự nhiên và thành tựu tiêu biểu của 2 quốc gia) kèm tiêu chí chấm rõ ràng.",
        "correction": "Quy định độ dài bài viết không khắc phục được lệnh hỏi mơ hồ; cần cụ thể hóa phạm vi, trọng tâm tư duy của câu hỏi tự luận và xây dựng tiêu chí chấm rõ ràng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Chất lượng câu hỏi kiểm tra phụ thuộc vào kĩ thuật biên soạn chuẩn xác ở từng định dạng: ghép đôi chống loại trừ, Đúng/Sai độc lập không lộ manh mối và tự luận có phạm vi, tiêu chí rõ ràng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 2)"
  },
  {
    "id": "COMM005-TF-036",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Âm thanh và chống ô nhiễm tiếng ồn** (Khoa học tự nhiên 7), giáo viên thiết kế và sử dụng 4 bài tập đánh giá như sau:",
    "tasks": [
      {
        "label": "Đầu chủ đề",
        "text": "Giao bài tập nhanh yêu cầu học sinh kể tên 3 nơi thường nghe tiếng vang trong đời sống để nhận diện hiểu biết ban đầu, sau đó lấy điểm bài này ghi vào cột điểm kiểm tra định kì giữa kì."
      },
      {
        "label": "Trong chủ đề",
        "text": "Giao bài tập đóng yêu cầu phân loại 8 vật liệu quen thuộc vào hai cột \"phản xạ âm tốt\" và \"hấp thụ âm tốt\"."
      },
      {
        "label": "Trong chủ đề",
        "text": "Giao bài tập thực nghiệm yêu cầu các nhóm tự bố trí thí nghiệm kiểm chứng sự truyền âm trong không khí, nước và gỗ, nhưng giáo viên chỉ chấm điểm qua tờ báo cáo kết quả viết tay mà không quan sát quá trình thao tác."
      },
      {
        "label": "Cuối chủ đề",
        "text": "Giao bài tập thực tiễn theo khung GRASPS yêu cầu học sinh đóng vai thành viên Ban phòng chống tiếng ồn của trường, đo mức âm tại 3 khu vực bằng ứng dụng điện thoại và viết bản kiến nghị giải pháp gửi Ban giám hiệu, nhưng chưa công bố tiêu chí/Rubric khi giao đề."
      }
    ],
    "prompt": "Đối chiếu với lí luận đánh giá trong giáo dục, xác định tính Đúng hoặc Sai của các nhận định sau:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Trong cấu trúc của bài tập đánh giá theo khung GRASPS ở cuối chủ đề, chữ S cuối cùng (Tiêu chuẩn và tiêu chí thành công) là thành phần tùy chọn vì có thể bổ sung sau khi học sinh đã nộp sản phẩm.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Trong khung GRASPS (Mục tiêu – Vai trò – Đối tượng – Bối cảnh – Sản phẩm – Tiêu chuẩn/Tiêu chí), thành phần S (Tiêu chuẩn và tiêu chí thành công) là yếu tố cốt lõi biến nhiệm vụ học tập thành bài tập đánh giá và phải công bố ngay khi giao nhiệm vụ.",
        "correction": "Thành phần tiêu chuẩn và tiêu chí thành công (chữ S cuối cùng) trong khung GRASPS là thành phần thiết yếu của bài tập đánh giá và cần được công bố ngay từ khi giao nhiệm vụ.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bài tập đóng ở trong chủ đề (phân loại 8 vật liệu) có ưu thế kiểm tra nhanh mức độ nhận biết – thông hiểu về đặc tính vật liệu, trong khi bài tập mở theo khung GRASPS ở cuối chủ đề có ưu thế đo năng lực vận dụng giải quyết vấn đề.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bài tập đóng giúp chấm nhanh, bao phủ kiến thức nền; bài tập thực tiễn mở theo khung GRASPS cho phép học sinh huy động kiến thức vật lí, kĩ năng đo đạc và lập luận để đề xuất giải pháp thực tế."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc ghi điểm bài tập nhanh ở đầu chủ đề vào cột kiểm tra định kì giữa kì là phù hợp vì giúp khuyến khích học sinh chuẩn bị bài nghiêm túc ngay từ đầu chủ đề.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bài tập nhanh ở đầu chủ đề là bài tập đánh giá chẩn đoán đầu vào nhằm nhận diện kiến thức nền để điều chỉnh dạy học (đánh giá thường xuyên); đánh giá định kì giữa kì được thực hiện sau một giai đoạn học tập để xác nhận mức đạt, không dùng bài chẩn đoán đầu vào.",
        "correction": "Bài tập nhanh ở đầu chủ đề mang chức năng đánh giá chẩn đoán thuộc đánh giá thường xuyên nhằm điều chỉnh dạy học, không dùng làm điểm kiểm tra định kì giữa kì.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Cách chấm bài tập thực nghiệm trong chủ đề chỉ dựa trên báo cáo viết tay đã bảo đảm tính giá trị cao cho mục tiêu năng lực thực nghiệm vì kết quả thí nghiệm đúng phản ánh đầy đủ kĩ năng thao tác và mức độ an toàn của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Một nhóm có thể chép số liệu hoặc thao tác thiếu chuẩn xác nhưng vẫn viết báo cáo đẹp; chỉ chấm báo cáo làm mất minh chứng cốt lõi về kĩ năng thực hành. Cần kết hợp quan sát quá trình kèm bảng kiểm hoặc Rubric thao tác thí nghiệm song song với chấm báo cáo.",
        "correction": "Chỉ chấm báo cáo viết tay làm suy giảm tính giá trị đo năng lực thực nghiệm; giáo viên phải kết hợp quan sát trực tiếp kèm bảng kiểm/Rubric quy trình thí nghiệm bên cạnh việc đánh giá báo cáo.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Bài tập đánh giá cần dùng đúng thời điểm (chẩn đoán – thường xuyên – định kì), công bố đủ tiêu chuẩn theo khung GRASPS và phối hợp quan sát thao tác với chấm sản phẩm ở bài tập thực nghiệm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-TF-037",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Để đánh giá năng lực giải quyết vấn đề môn Hóa học lớp 9 (chủ đề *Muối và phân bón hóa học*), hai giáo viên trong tổ đề xuất hai thiết kế bài tập khác nhau cho cùng một yêu cầu cần đạt:",
    "tasks": [
      {
        "label": "Thiết kế A",
        "text": "Yêu cầu học sinh viết công thức hóa học của 5 loại phân đạm, phân lân, phân kali thường gặp và nêu hàm lượng dinh dưỡng từ bảng trong sách giáo khoa."
      },
      {
        "label": "Thiết kế B",
        "text": "Cho bảng kết quả phân tích độ pH và thành phần dinh dưỡng của một mẫu đất canh tác tại địa phương, yêu cầu học sinh đề xuất loại phân bón phù hợp, tính toán lượng bón cho 500 m² và giải thích lí do tránh gây chua đất."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định so sánh hai thiết kế bài tập trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Thiết kế A chủ yếu kiểm tra khả năng ghi nhớ và tái hiện kiến thức cơ bản, chưa đòi hỏi học sinh vận dụng kiến thức vào bối cảnh thực tiễn.",
        "explanation": "Đúng. Viết lại công thức và nêu số liệu có sẵn trong sách giáo khoa thuộc nhóm bài tập tái hiện ở mức nhận biết."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Thiết kế B mang đặc trưng của bài tập đánh giá năng lực vì gắn với tình huống thực tế và yêu cầu học sinh huy động tổng hợp kiến thức, kĩ năng tính toán cùng lập luận khoa học.",
        "explanation": "Đúng. Bài tập đánh giá năng lực đặt người học vào bối cảnh thực tế có dữ liệu cần xử lí để đưa ra quyết định và giải thích cơ sở khoa học."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Thiết kế A không còn giá trị trong dạy học phát triển năng lực nên giáo viên cần lược bỏ các câu hỏi kiểm tra kiến thức nền trước khi giao Thiết kế B.",
        "explanation": "Sai. Kiến thức nền là điều kiện cần để hình thành và vận dụng năng lực; bài tập nhận biết, thông hiểu vẫn có vai trò kiểm tra nhanh nền tảng trước khi triển khai bài tập vận dụng phức hợp.",
        "correction": "Thiết kế A vẫn có giá trị kiểm tra kiến thức nền ở mức cơ bản, cần phối hợp hợp lí với Thiết kế B chứ không loại bỏ cực đoan.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Để chấm Thiết kế B bảo đảm độ tin cậy và khách quan giữa các giáo viên, cần đi kèm hướng dẫn chấm hoặc Rubric phân rõ tiêu chí chọn đúng phân bón, tính toán chính xác và lập luận khoa học.",
        "explanation": "Đúng. Bài tập mở gắn thực tiễn có nhiều cách lập luận nên đòi hỏi tiêu chí chấm rõ ràng theo từng khía cạnh để giảm tính chủ quan và hỗ trợ phản hồi cụ thể."
      }
    ],
    "takeaway": "Bài tập đánh giá năng lực đòi hỏi tình huống thực tiễn có vấn đề cần giải quyết kèm tiêu chí chấm rõ ràng, bổ sung cho hệ thống bài tập kiểm tra kiến thức nền.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 1.5.3 & 3.1.2"
  },
  {
    "id": "COMM005-TF-038",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Bật xa tại chỗ** (Giáo dục thể chất lớp 4), giáo viên tổ chức 4 hoạt động đánh giá qua quan sát:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Thiết kế Bảng kiểm gồm 5 chỉ báo Có/Không xếp theo trình tự động tác (đứng vào vạch, đánh tay tạo đà, khuỵu gối, bật nhảy hai chân, tiếp đất), trong đó chỉ báo số 5 ghi \"Tiếp đất tốt và đẹp mắt\"."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Thiết kế Thang đánh giá dạng số từ 1 đến 5 để ghi nhận mức độ phối hợp tay – chân khi bật nhảy nhưng trên phiếu chỉ in các chữ số 1, 2, 3, 4, 5 mà không có chú thích ý nghĩa từng mức."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Tổ chức cho học sinh bắt cặp, dùng bảng kiểm đơn giản 4 thao tác rõ ràng để quan sát và góp ý cho bạn trong giờ luyện tập."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối chủ đề, giáo viên chỉ dùng Bảng kiểm Có/Không để phân loại 4 mức độ thành thạo kĩ thuật bật xa của học sinh nhằm viết nhận xét chi tiết."
      }
    ],
    "prompt": "Đánh giá tính Đúng hoặc Sai của các nhận định sau dựa trên tình huống vừa nêu:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Thang đánh giá dạng số ở Nhiệm vụ 2 đã đáp ứng đầy đủ yêu cầu kĩ thuật cấu tạo vì các con số 1 đến 5 tự quy ước sẵn thứ bậc từ thấp đến cao mà không cần kèm lời giải thích ý nghĩa.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Trong thang đánh giá dạng số, các chữ số bắt buộc phải đi kèm mô tả ngắn gọn quy ước ý nghĩa từng mức (ví dụ: 1 – chưa phối hợp được đến 5 – phối hợp nhịp nhàng, đúng kĩ thuật) để bảo đảm sự thống nhất khi quan sát.",
        "correction": "Thang đánh giá dạng số bắt buộc phải có chú thích mô tả ý nghĩa cho từng con số từ 1 đến 5 để người quan sát vận dụng thống nhất và hạn chế chấm cảm tính.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bảng kiểm ở Nhiệm vụ 1 bảo đảm tốt độ tin cậy khi quan sát vì đã sắp xếp đúng trình tự 5 bước động tác và chỉ báo số 5 khái quát được chất lượng thẩm mĩ của pha tiếp đất.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Dù trình tự động tác hợp lí, chỉ báo số 5 dùng từ mơ hồ, cảm tính (\"tốt\", \"đẹp mắt\"); tiêu chí bảng kiểm phải mô tả hành vi quan sát trực tiếp, xác nhận dứt khoát Có/Không (như \"tiếp đất bằng hai chân, khuỵu gối giảm chấn, giữ thăng bằng\").",
        "correction": "Chỉ báo số 5 (\"Tiếp đất tốt và đẹp mắt\") mang tính cảm tính, không quan sát rõ ràng; cần sửa thành hành vi cụ thể có thể xác nhận dứt khoát Có/Không.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 vận dụng hợp lí ưu thế của bảng kiểm trong đánh giá thường xuyên vì cấu trúc ngắn gọn, trực quan giúp học sinh lớp 4 dễ dàng đánh giá đồng đẳng ngay khi luyện tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bảng kiểm với ít chỉ báo hành vi rõ ràng rất phù hợp với đặc điểm lứa tuổi tiểu học, hỗ trợ học sinh tham gia nhận xét lẫn nhau kịp thời trong quá trình tập luyện."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để phân biệt 4 mức độ thành thạo kĩ thuật ở Nhiệm vụ 4 mà vẫn bảo đảm tính khả thi khi quan sát cả lớp ngoài sân tập, việc dùng Bảng kiểm Có/Không kết hợp cộng số dấu \"Có\" là giải pháp đo lường chính xác hơn Thang đánh giá mô tả hay Rubric.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bảng kiểm chỉ xác nhận sự hiện diện hay vắng mặt thao tác (2 mức); hai học sinh đều thực hiện đủ 5 bước (cùng 5 dấu \"Có\") vẫn có độ thành thạo và lực bật khác nhau rõ rệt. Để phân bậc 4 mức chất lượng mà vẫn gọn nhẹ ngoài sân tập, cần dùng Thang đánh giá có mô tả ngắn hoặc Rubric tinh gọn.",
        "correction": "Cộng số dấu \"Có\" trong bảng kiểm không phản ánh được mức độ thành thạo của từng thao tác; để phân biệt 4 mức độ kĩ thuật cần dùng Thang đánh giá mô tả hoặc Rubric tinh gọn.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Chọn đúng công cụ quan sát — Bảng kiểm (xác nhận Có/Không), Thang đánh giá (mức độ có chú thích), Rubric (mô tả chất lượng từng bậc) — quyết định độ tin cậy và tính giá trị khi đánh giá thực hành.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-TF-039",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế áp phích tuyên truyền bảo vệ môi trường** (Nghệ thuật – Mĩ thuật 7), giáo viên triển khai 4 hoạt động xây dựng và sử dụng công cụ đánh giá:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Dùng Thang đánh giá dạng đồ thị (trục đường thẳng chia từ Mức 1 đến Mức 4 có mô tả ngắn ở mỗi mốc) để quan sát mức độ hợp tác nhóm, đánh dấu (×) vào khoảng giữa Mức 2 và Mức 3 cho một học sinh có biểu hiện trung gian."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Thiết kế một bảng gọi là \"Rubric đánh giá áp phích\" gồm 4 tiêu chí (Thông điệp, Bố cục, Màu sắc, Thuyết minh) và 4 cột mức độ (Chưa đạt, Đạt, Khá, Tốt) nhưng để trống phần mô tả chi tiết cho từng mức."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Khi hoàn thiện bản Rubric cho phần thuyết minh áp phích, giáo viên viết mô tả từ mức trung bình trước rồi mới suy ngược lên mức cao nhất và xuống mức thấp nhất."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Giáo viên giữ kín bản Rubric và chỉ công bố sau khi học sinh đã nộp sản phẩm để \"tránh gò bó sự sáng tạo\"."
      }
    ],
    "prompt": "Xác định mỗi nhận định dưới đây là Đúng hay Sai khi phân tích tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cấu trúc chuẩn của một Phiếu đánh giá theo tiêu chí (Rubric) gồm ba thành phần cơ bản: các tiêu chí đánh giá, thang mức độ chất lượng và phần mô tả chi tiết biểu hiện cho từng mức độ.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Ba thành phần cốt lõi tạo nên Rubric là tiêu chí đánh giá, các mức độ đạt được và mô tả rõ ràng biểu hiện chất lượng ở từng mức; thiếu mô tả mức độ thì công cụ chưa phải Rubric."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Nhiệm vụ 1, việc đánh dấu (×) vào khoảng giữa Mức 2 và Mức 3 khai thác đúng đặc trưng của thang đánh giá dạng đồ thị so với bảng kiểm Có/Không hay thang đánh giá dạng số rời rạc.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Thang đánh giá dạng đồ thị biểu diễn các mức trên một trục liên tục, cho phép người quan sát ghi nhận chính xác cả những biểu hiện nằm ở vị trí trung gian giữa hai mốc liền kề."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Công cụ ở Nhiệm vụ 2 và quy trình viết mô tả ở Nhiệm vụ 3 đều phù hợp với kĩ thuật thiết kế Rubric cho sản phẩm nghệ thuật vì giúp linh hoạt hóa ranh giới giữa các mức.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhiệm vụ 2 thiếu mô tả chi tiết từng mức nên thực chất mới là thang đánh giá đơn giản (dễ gây chấm cảm tính); Nhiệm vụ 3 cũng ngược quy trình khuyến nghị: cần viết mô tả mức cao nhất và mức thấp nhất trước làm mốc biên, sau đó mới viết các mức trung gian để phân bậc rạch ròi.",
        "correction": "Nhiệm vụ 2 thiếu mô tả mức độ nên chưa phải Rubric, còn Nhiệm vụ 3 cần viết mô tả từ mức cao nhất và mức thấp nhất trước rồi mới hoàn thiện các mức trung gian.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Lí do giữ kín Rubric ở Nhiệm vụ 4 phản ánh sự nhầm lẫn giữa \"tiêu chí chất lượng\" và \"khuôn mẫu rập khuôn\": công bố Rubric mở từ đầu vừa bảo đảm tính công bằng, hỗ trợ Đánh giá vì sự tiến bộ của người học vừa không triệt tiêu sáng tạo.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Rubric tốt chỉ định hướng chuẩn chất lượng cần đạt (thông điệp rõ, bố cục hài hòa, ý tưởng độc đáo) chứ không áp đặt một mẫu áp phích cố định; giấu tiêu chí đến khi nộp bài làm mất tính minh bạch và tước bỏ cơ hội tự điều chỉnh của học sinh."
      }
    ],
    "takeaway": "Rubric đạt chuẩn phải có đủ mô tả rõ ràng cho từng mức độ (viết từ hai đầu biên vào giữa) và được công bố công khai ngay khi giao nhiệm vụ để định hướng chất lượng mà vẫn tôn trọng sáng tạo.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1)"
  },
  {
    "id": "COMM005-TF-040",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1",
      "chuong2"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Hoạt động trải nghiệm, hướng nghiệp 10** (chủ đề *Khám phá bản thân và định hướng nghề nghiệp*), giáo viên triển khai Hồ sơ học tập cá nhân qua 4 nhiệm vụ:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Học sinh tự chọn 4 minh chứng tiêu biểu qua các giai đoạn kèm phiếu chú giải (thời điểm, nhiệm vụ, kĩ năng thể hiện, lí do chọn) và đoạn tự phản tư về sự thay đổi của bản thân."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Ở một lớp cùng khối, giáo viên yêu cầu gom mọi tờ nháp, phiếu bài tập và ảnh sinh hoạt lớp vào cặp hồ sơ mà không đề ra mục tiêu hay nguyên tắc chọn lọc minh chứng."
      },
      {
        "label": "Nhiệm vụ 3",
        "text": "Giáo viên dựa trên Rubric đã công bố từ đầu để nhận xét tiến bộ theo thời gian (đối chiếu sản phẩm đầu kì và cuối kì của chính học sinh đó) kết hợp trao đổi với phụ huynh."
      },
      {
        "label": "Nhiệm vụ 4",
        "text": "Cuối học kì, tổ chuyên môn đề xuất lấy điểm trình bày hình thức của Hồ sơ học tập làm căn cứ duy nhất để đánh giá định kì và lập bảng xếp hạng so sánh giữa các học sinh."
      }
    ],
    "prompt": "Dựa vào dữ liệu tình huống trên, hãy cho biết các nhận định sau là Đúng hay Sai:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cách triển khai ở Nhiệm vụ 2 thể hiện đúng bản chất của hồ sơ quá trình vì việc lưu giữ không bỏ sót giấy tờ giúp gia tăng tối đa độ tin cậy của phép đo.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Hồ sơ học tập (kể cả hồ sơ quá trình) không phải tập hợp ngẫu nhiên mọi giấy tờ; thiếu mục tiêu, nguyên tắc chọn lọc và tự phản tư sẽ biến hồ sơ thành kho lưu trữ hình thức, gây nhiễu và quá tải đánh giá.",
        "correction": "Hồ sơ học tập đòi hỏi chọn lọc minh chứng có mục đích gắn với tiêu chí và tự phản tư; gom toàn bộ giấy tờ không chọn lọc biến hồ sơ thành kho lưu trữ hình thức, làm giảm giá trị đo lường.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Phiếu chú giải và đoạn tự phản tư ở Nhiệm vụ 1 là yếu tố tạo nên sự khác biệt giữa Hồ sơ học tập với một tập sản phẩm thông thường, vì chúng thúc đẩy siêu nhận thức và năng lực tự đánh giá.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tự giải trình lí do chọn minh chứng và tự nhìn nhận sự thay đổi của bản thân giúp người học làm chủ tiến trình học tập theo tinh thần Đánh giá như là hoạt động học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc đối chiếu sản phẩm đầu kì – cuối kì của chính học sinh theo Rubric và trao đổi với phụ huynh ở Nhiệm vụ 3 vận dụng đúng tinh thần đánh giá vì sự tiến bộ của người học (đánh giá theo sự tiến bộ của từng cá nhân).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. So sánh với chính mình theo tiến trình thời gian dựa trên tiêu chí rõ ràng kết hợp minh chứng trực quan khi trao đổi với gia đình giúp phản hồi cụ thể, minh bạch và định hướng tiến bộ."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 mắc sai sót kép khi đánh giá hồ sơ học tập: vừa lệch trọng tâm sang hình thức trình bày, vừa dùng hồ sơ làm căn cứ duy nhất để so sánh xếp hạng giữa các học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Khi sử dụng hồ sơ học tập, cần tránh đánh giá thiên về hình thức trình bày (làm lệch mục tiêu năng lực), không biến hồ sơ thành căn cứ duy nhất trong đánh giá tổng kết và không dùng để so sánh cơ học giữa các học sinh."
      }
    ],
    "takeaway": "Hồ sơ học tập phát huy giá trị cao nhất khi gắn chọn lọc minh chứng với tự phản tư, đối chiếu tiến bộ cá nhân theo tiêu chí và tránh chấm thiên về hình thức hay so sánh cơ học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-TF-041",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi lập kế hoạch đánh giá cho dự án học tập **Vấn đề việc làm ở địa phương em** (Lịch sử và Địa lí lớp 9), giáo viên xây dựng bảng kế hoạch và rà soát theo năm tiêu chí chất lượng trước khi triển khai:",
    "tasks": [
      {
        "label": "Năng lực & Yêu cầu cần đạt",
        "text": "Phân tích được vấn đề việc làm ở địa phương; bao quát năng lực tìm hiểu địa lí, vận dụng kiến thức địa lí cùng hai năng lực chung là giao tiếp – hợp tác và giải quyết vấn đề – sáng tạo."
      },
      {
        "label": "Phương pháp & Công cụ",
        "text": "Kết hợp đánh giá qua sản phẩm (Rubric chấm báo cáo dự án) và đánh giá qua hồ sơ/quá trình (bảng kiểm tiến độ, hồ sơ theo dõi dự án)."
      },
      {
        "label": "Thời điểm & Chủ thể",
        "text": "Thực hiện thường xuyên để theo dõi tiến độ nhóm và định kì vào cuối dự án để nghiệm thu sản phẩm; huy động giáo viên, tự đánh giá của học sinh và đánh giá đồng đẳng."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bản kế hoạch đánh giá dự án trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Việc phối hợp đánh giá qua sản phẩm với đánh giá qua hồ sơ/quá trình giúp bản kế hoạch bao phủ cả kĩ năng khảo sát thực tế lẫn năng lực phân tích, báo cáo.",
        "explanation": "Đúng. Dự án tạo ra cả quá trình khảo sát, hợp tác lẫn sản phẩm báo cáo cuối cùng nên phối hợp cả hai phương pháp bảo đảm tính bao phủ và tính giá trị."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Sự tham gia đồng thời của giáo viên, tự đánh giá và đánh giá đồng đẳng giúp kế hoạch đáp ứng tốt tiêu chí tính đa dạng về chủ thể đánh giá.",
        "explanation": "Đúng. Tính đa dạng trong rà soát kế hoạch đánh giá thể hiện qua việc phối hợp nhiều phương pháp, công cụ và chủ thể đánh giá khác nhau."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Vì dự án đã kết hợp nhiều công cụ và chủ thể nên bản kế hoạch tự động bảo đảm tính khả thi mà giáo viên không cần cân nhắc quỹ thời gian hay điều kiện khảo sát thực tế của học sinh.",
        "explanation": "Sai. Tiêu chí tính khả thi bắt buộc xem xét sự phù hợp của kế hoạch với thời lượng, sĩ số, phương tiện và điều kiện thực tiễn; càng phối hợp nhiều công cụ càng cần kiểm soát chặt tính khả thi.",
        "correction": "Giáo viên vẫn cần rà soát riêng tiêu chí tính khả thi về thời gian thực hiện, sĩ số lớp và điều kiện thu thập dữ liệu địa phương.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Để rút gọn kế hoạch và giữ nguyên tính bao phủ đối với cả bốn năng lực đã nêu, giáo viên có thể bỏ hồ sơ theo dõi dự án và bảng kiểm tiến độ, chỉ giữ lại buổi nghiệm thu báo cáo cuối cùng.",
        "explanation": "Sai. Bỏ công cụ theo dõi quá trình sẽ làm mất minh chứng về kĩ năng khảo sát, thu thập số liệu và sự hợp tác nhóm theo thời gian, vi phạm trực tiếp tiêu chí tính bao phủ và sự gắn kết với tiến trình dự án.",
        "correction": "Cần giữ cả bảng kiểm tiến độ và hồ sơ dự án (ở mức tinh gọn) để thu thập minh chứng quá trình khảo sát và năng lực hợp tác nhóm.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Khi rà soát kế hoạch đánh giá dự án, giáo viên phải kiểm tra đồng bộ cả năm tiêu chí: **tính bao phủ, tính giá trị, tính đa dạng, tính khả thi và sự gắn kết với tiến trình dạy học**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.2.1 & 3.2.2"
  },
  {
    "id": "COMM005-TF-042",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I, tổ chuyên môn thống nhất các đặc trưng và yêu cầu tổ chức đối với **đánh giá định kì** ở các môn học thông qua bốn định hướng thực hiện sau:",
    "tasks": [
      {
        "label": "Mục đích",
        "text": "Tổ chức vào các mốc xác định (giữa kì, cuối kì, cuối năm học) để tổng hợp và xác nhận mức độ đáp ứng yêu cầu cần đạt của học sinh sau một giai đoạn học tập."
      },
      {
        "label": "Phương pháp",
        "text": "Sử dụng đa dạng phương pháp như kiểm tra viết trên giấy hoặc máy tính, bài thực hành, dự án học tập hoặc sản phẩm học tập phù hợp đặc thù môn học."
      },
      {
        "label": "Yêu cầu chất lượng",
        "text": "Chuẩn bị đề kiểm tra có ma trận, bản đặc tả, hướng dẫn chấm rõ ràng nhằm bảo đảm tính khách quan, độ tin cậy và tính công bằng."
      },
      {
        "label": "Cấu trúc nội dung",
        "text": "Chỉ kiểm tra các câu hỏi tái hiện kiến thức dễ chấm điểm để tăng tốc độ tổng hợp kết quả cuối học kì."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về đặc trưng và yêu cầu thực hiện đánh giá định kì:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Đánh giá định kì có đặc trưng là tiến hành sau một giai đoạn học tập nhất định nhằm tổng hợp và xác nhận mức độ đạt được của học sinh so với mục tiêu chương trình.",
        "explanation": "Đúng. Khác với đánh giá thường xuyên diễn ra liên tục từng tiết học, đánh giá định kì được tổ chức ở những mốc xác định để xác nhận mức độ hoàn thành yêu cầu cần đạt sau một giai đoạn."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Trong đánh giá định kì, chỉ bài kiểm tra viết trên giấy mới bảo đảm tính chuẩn hoá nên không được sử dụng bài thực hành hay dự án học tập.",
        "explanation": "Sai. Đánh giá định kì cần đa dạng hoá phương pháp phù hợp đặc thù môn học, bao gồm bài kiểm tra trên giấy hoặc máy tính, bài thực hành, dự án học tập và sản phẩm học tập kèm tiêu chí chấm rõ ràng.",
        "correction": "Đánh giá định kì có thể sử dụng bài kiểm tra viết, bài kiểm tra trên máy tính, bài thực hành hoặc dự án học tập phù hợp với đặc thù môn học.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Xây dựng ma trận, bản đặc tả và hướng dẫn chấm rõ ràng trước kì đánh giá định kì là điều kiện kĩ thuật trực tiếp giúp nâng cao tính giá trị, độ tin cậy và tính công bằng.",
        "explanation": "Đúng. Hệ thống ma trận, bản đặc tả và hướng dẫn chấm chuẩn giúp đề kiểm tra bao phủ đúng mục tiêu cần đo (tính giá trị), chấm nhất quán giữa các người chấm (độ tin cậy) và minh bạch đối với học sinh (tính công bằng)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Định hướng chỉ dùng câu hỏi tái hiện kiến thức dễ chấm điểm để tăng tốc độ tổng hợp cuối kì vẫn bảo đảm yêu cầu đánh giá năng lực của đánh giá định kì.",
        "explanation": "Sai. Chỉ hỏi tái hiện kiến thức bỏ sót các mức độ thông hiểu và vận dụng, làm mất khả năng phân hoá và sai lệch mục tiêu đánh giá năng lực học sinh sau một giai đoạn học tập.",
        "correction": "Đề đánh giá định kì phải bao quát hợp lí các mức độ nhận thức từ nhận biết, thông hiểu đến vận dụng để bảo đảm tính phân hoá và đo đúng năng lực.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "**Đánh giá định kì** nhằm xác nhận kết quả sau một giai đoạn học tập, đòi hỏi **đa dạng hình thức phù hợp đặc thù môn học**, **chuẩn hoá kĩ thuật bằng ma trận – đặc tả – hướng dẫn chấm** và **phân hoá đầy đủ các mức độ tư duy**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.2"
  },
  {
    "id": "COMM005-C1-TF-001",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nguyen-tac",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Tiếng Anh 9**, tổ chuyên môn rà soát công tác đánh giá kĩ năng **Nói (giao tiếp ứng xử)** của học sinh qua 4 minh chứng thực tế:",
    "tasks": [
      {
        "label": "Đề A",
        "text": "Bài trắc nghiệm 30 câu chọn trọng âm và ngữ pháp trên máy tính; khi cho cùng nhóm học sinh làm lại sau 1 tuần, kết quả điểm số của hầu hết học sinh gần như giữ nguyên ổn định và máy chấm hoàn toàn thống nhất."
      },
      {
        "label": "Đề B",
        "text": "Học sinh thực hiện hội thoại tình huống 3 phút theo Rubric 4 tiêu chí đã công bố từ đầu tháng, nhưng hai giám khảo chấm độc lập không tập huấn chuẩn hóa nên chênh lệch tới 2,5 điểm trên cùng bài nói."
      },
      {
        "label": "Điều chỉnh lớp học",
        "text": "Với một học sinh bị nói lắp nhẹ, giáo viên cho em thêm 30 giây chuẩn bị dàn ý ngắn trước khi nói và tập trung chấm nội dung, độ mạch lạc giao tiếp thay vì trừ nặng lỗi ngập ngừng phát âm."
      },
      {
        "label": "Đề xuất cải tiến",
        "text": "Một thành viên đề nghị chuẩn hóa giám khảo Đề B bằng buổi chấm thử 3 băng ghi âm mẫu để thống nhất cách hiểu mức độ tiêu chí Rubric trước khi chấm đại trà."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về độ tin cậy, tính giá trị, tính khách quan và tính công bằng trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Đề A đạt độ tin cậy cao về mức độ ổn định và nhất quán của kết quả đo, nhưng thiếu tính giá trị đối với mục tiêu đánh giá kĩ năng Nói giao tiếp.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Kết quả gần như không đổi khi lặp lại sau 1 tuần và cách chấm trên máy thống nhất chứng tỏ Đề A có độ tin cậy cao, song câu trắc nghiệm trọng âm – ngữ pháp không đo đúng năng lực sản sinh lời nói giao tiếp (tính giá trị thấp)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Vì Đề A có độ tin cậy cao hơn hẳn Đề B nên Đề A tự động bảo đảm tính giá trị cao hơn khi đưa ra kết luận về năng lực Nói của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Độ tin cậy là điều kiện cần nhưng không phải điều kiện đủ của tính giá trị: một phép đo có thể lặp lại rất ổn định nhưng vẫn đo lệch mục tiêu cần đánh giá.",
        "correction": "Độ tin cậy cao không tự động kéo theo tính giá trị cao; một công cụ chỉ có tính giá trị khi đo đúng mục tiêu năng lực cần đánh giá.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách hỗ trợ thêm 30 giây chuẩn bị ở mục Điều chỉnh lớp học phù hợp với nguyên tắc bảo đảm tính công bằng vì loại bỏ rào cản không liên quan đến năng lực giao tiếp mục tiêu thay vì áp đặt điều kiện cơ học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tính công bằng trong đánh giá đòi hỏi tạo cơ hội bình đẳng để mọi người học bộc lộ đúng năng lực thực chất, không đồng nghĩa với cào bằng điều kiện một cách cứng nhắc đối với học sinh có khó khăn đặc thù."
      },
      {
        "id": "d",
        "key": "d",
        "text": "So với phương án chuẩn hóa giám khảo ở mục Đề xuất cải tiến, việc chuyển sang dùng Đề A làm công cụ chính đánh giá kĩ năng Nói là lựa chọn hiệu quả hơn để đồng thời đạt tính khách quan và tính giá trị.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Dùng Đề A chỉ giải quyết tính khách quan bề mặt nhưng đánh mất hoàn toàn tính giá trị đo kĩ năng Nói; trái lại, giữ Đề B kết hợp tập huấn chấm mẫu ở mục Đề xuất cải tiến mới vừa bảo toàn tính giá trị vừa nâng cao độ tin cậy liên giám khảo và tính khách quan.",
        "correction": "Phương án tối ưu là giữ Đề B (bảo đảm tính giá trị kĩ năng Nói) và triển khai tập huấn chấm mẫu như Đề xuất cải tiến để nâng cao tính khách quan và độ tin cậy giữa các giám khảo.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Độ tin cậy là điều kiện cần nhưng không thay thế tính giá trị; tính công bằng là tạo cơ hội tiếp cận bình đẳng chứ không cào bằng cơ học; chuẩn hóa người chấm theo Rubric là chìa khóa nâng cao độ tin cậy cho đánh giá thực hành.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-C1-TF-002",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì II môn **Sinh học 10**, giáo viên triển khai 4 hoạt động đánh giá nhằm phân tích mối quan hệ giữa ba triết lí (**Đánh giá kết quả học tập**, **Đánh giá vì sự tiến bộ của người học**, **Đánh giá như là hoạt động học tập**) với **đánh giá thường xuyên** và **đánh giá định kì**:",
    "tasks": [
      {
        "label": "Hoạt động 1",
        "text": "*(Trong tiết thực hành)* Học sinh tự đối chiếu tiêu bản kính hiển vi của mình với bảng tiêu chí minh họa, ghi nhật kí học tập nêu 1 lỗi thao tác và tự đề ra cách chỉnh tiêu cự cho lần sau."
      },
      {
        "label": "Hoạt động 2",
        "text": "*(Sau kiểm tra giữa kì)* Ngoài việc ghi điểm vào sổ theo dõi, giáo viên thống kê tỉ lệ sai theo từng câu hỏi về phân bào để điều chỉnh kế hoạch ôn tập tuần kế tiếp."
      },
      {
        "label": "Hoạt động 3",
        "text": "*(Cuối chương)* Giáo viên cho làm bài kiểm tra 15 phút (lấy điểm đánh giá thường xuyên) nhưng chỉ thu bài chốt điểm vào sổ mà không trả bài hay phản hồi lỗi sai."
      },
      {
        "label": "Hoạt động 4",
        "text": "*(Trước kiểm tra cuối kì)* Giáo viên dùng kết quả tổng hợp từ phiếu phản hồi thường xuyên và bài giữa kì để tổ chức nhóm học sinh luyện tập phân hóa theo lỗ hổng kiến thức."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa ba triết lí đánh giá và hai hình thức đánh giá thường xuyên, đánh giá định kì:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo tinh thần phân loại triết lí đánh giá trong giáo dục hiện đại, đánh giá thường xuyên đồng nhất 1–1 với Đánh giá vì sự tiến bộ của người học, còn đánh giá định kì đồng nhất 1–1 với Đánh giá kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Ba triết lí đánh giá phân biệt theo mục đích sử dụng thông tin và vai trò chủ thể, không đồng nhất cơ học với hình thức tổ chức (thường xuyên hay định kì).",
        "correction": "Không thể đồng nhất 1–1 hình thức đánh giá thường xuyên/định kì với các triết lí đánh giá; sự phân biệt cốt lõi nằm ở mục đích sử dụng minh chứng và vai trò của giáo viên, học sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động 1 thể hiện rõ bản chất của triết lí Đánh giá như là hoạt động học tập vì học sinh giữ vai trò chủ thể tự giám sát bằng tiêu chí, tự phản tư và điều chỉnh chiến lược học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Điểm phân biệt cốt lõi của Đánh giá như là hoạt động học tập so với Đánh giá vì sự tiến bộ của người học là người học trực tiếp thực hiện tự đánh giá, tự phản tư siêu nhận thức và lập kế hoạch cải thiện."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hoạt động 3 thuộc triết lí Đánh giá vì sự tiến bộ của người học vì điểm số của bài kiểm tra 15 phút được ghi nhận vào cột đánh giá thường xuyên.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù mang danh nghĩa cột điểm đánh giá thường xuyên, việc chỉ thu bài chốt điểm mà không phản hồi hay điều chỉnh dạy học khiến Hoạt động 3 thực chất vận hành theo lối Đánh giá kết quả học tập.",
        "correction": "Bài kiểm tra 15 phút chỉ chốt điểm mà không phản hồi và điều chỉnh việc học vẫn mang bản chất Đánh giá kết quả học tập, chưa đạt tinh thần Đánh giá vì sự tiến bộ của người học.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Sự kết nối giữa Hoạt động 2 và Hoạt động 4 cho thấy một bài đánh giá định kì có thể đồng thời thực hiện hai chức năng: xác nhận kết quả theo quy định (Đánh giá kết quả học tập) và cung cấp dữ liệu chẩn đoán để dạy học phân hóa (Đánh giá vì sự tiến bộ của người học).",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Cùng một dữ liệu kiểm tra giữa kì, cách giáo viên khai thác sau kiểm tra quyết định giá trị sư phạm của nó: ghi sổ đáp ứng yêu cầu quản lí, còn phân tích lỗi để dạy học phân hóa chuyển hóa kết quả định kì thành động lực tiến bộ cho học sinh."
      }
    ],
    "takeaway": "Ba triết lí Đánh giá kết quả học tập, Đánh giá vì sự tiến bộ của người học và Đánh giá như là hoạt động học tập được phân định bởi mục đích sử dụng thông tin và vai trò chủ thể, không đồng nhất cơ học với nhãn đánh giá thường xuyên hay định kì.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-C2-TF-001",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Ngữ văn 9**, giáo viên tổ chức dự án viết kết hợp **Hồ sơ học tập**, tự đánh giá và đánh giá đồng đẳng qua 4 hoạt động:",
    "tasks": [
      {
        "label": "Sản phẩm đơn lẻ",
        "text": "Mỗi học sinh nộp 01 bài nghị luận hoàn chỉnh về một tác phẩm truyện để giáo viên chấm theo Rubric 4 tiêu chí."
      },
      {
        "label": "Hồ sơ học tập",
        "text": "Học sinh lưu có chọn lọc 3 chu kì viết gồm bản nháp, phiếu góp ý đồng đẳng của bạn theo bảng tiêu chí, bản chỉnh sửa cuối và đoạn tự phản tư về tiến bộ của bản thân."
      },
      {
        "label": "Tập huấn phản hồi",
        "text": "Trước khi chấm chéo, giáo viên hướng dẫn cả lớp thực hành góp ý trên một bài viết mẫu bằng Rubric và yêu cầu nêu ít nhất 2 điểm đạt kèm 1 gợi ý chỉnh sửa cụ thể."
      },
      {
        "label": "Tổng kết cuối kì",
        "text": "Giáo viên dự định dùng điểm trung bình do bạn học chấm chéo trong các phiếu góp ý đồng đẳng thay thế trực tiếp cho điểm bài kiểm tra cuối kì môn Ngữ văn."
      }
    ],
    "prompt": "Nhận định nào sau đây Đúng, nhận định nào Sai đối với tình huống sư phạm trên?",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Điểm khác biệt cốt lõi giữa Hồ sơ học tập với đánh giá sản phẩm học tập đơn lẻ là Hồ sơ học tập lưu giữ có chọn lọc chuỗi minh chứng theo tiến trình thời gian gắn với sự tự phản tư của người học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá qua sản phẩm đơn lẻ phản ánh lát cắt chất lượng tại một thời điểm, còn Hồ sơ học tập thể hiện tiến trình phát triển có chọn lọc kèm năng lực tự phản tư theo thời gian."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc cho học sinh luyện góp ý trên bài mẫu theo Rubric trong phần Tập huấn phản hồi giúp nâng cao độ tin cậy của đánh giá đồng đẳng vì hình thành chuẩn hiểu tiêu chí thống nhất và hạn chế nhận xét cảm tính.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tập huấn trên bài mẫu giúp học sinh nắm rõ ranh giới các mức độ trong Rubric, biết đưa ra phản hồi xây dựng dựa trên minh chứng thay vì khen chê chung chung."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong Hồ sơ học tập, học sinh nên chỉ lưu bản chỉnh sửa đạt điểm cao nhất và bỏ bản nháp cùng phiếu góp ý của bạn để hồ sơ gọn gàng và thể hiện rõ quá trình tiến bộ năng lực viết.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nếu loại bỏ bản nháp và phiếu góp ý đồng đẳng, hồ sơ chỉ còn các sản phẩm cuối cùng mà mất đi minh chứng trực tiếp về quá trình phát hiện lỗi, tiếp thu phản hồi và cải thiện bài viết theo thời gian.",
        "correction": "Hồ sơ học tập theo hướng theo dõi tiến bộ cần lưu chọn lọc cả bản nháp, phiếu phản hồi, bản chỉnh sửa và đoạn tự phản tư để chứng minh quá trình phát triển năng lực viết.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dự định ở phần Tổng kết cuối kì giúp giảm tải chấm bài cho giáo viên mà vẫn bảo đảm tính công bằng và độ tin cậy của kết quả đánh giá định kì.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Đánh giá đồng đẳng có giá trị cao trong đánh giá quá trình nhưng dễ chịu tác động bởi quan hệ bạn bè và độ chênh năng lực chấm; dùng điểm bạn chấm thay trực tiếp điểm kiểm tra cuối kì sẽ làm suy giảm độ tin cậy, tính công bằng và thẩm quyền đánh giá định kì của giáo viên bộ môn.",
        "correction": "Đánh giá đồng đẳng nên dùng để cung cấp phản hồi cải thiện trong quá trình học; điểm đánh giá định kì cuối kì phải do giáo viên trực tiếp thẩm định và chịu trách nhiệm.",
        "misconceptionTag": "subject-confusion"
      }
    ],
    "takeaway": "Hồ sơ học tập kết hợp tự đánh giá và đánh giá đồng đẳng có tập huấn Rubric phát huy mạnh triết lí Đánh giá như là hoạt động học tập – vì học tập, nhưng cần phân định rõ vai trò phản hồi quá trình với thẩm quyền chấm định kì của giáo viên.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-002",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn Khoa học tự nhiên lớp 7, giáo viên thiết kế hệ thống phối hợp giữa đánh giá thường xuyên và đánh giá định kì với bốn lưu ý thực hiện sau:",
    "tasks": [
      {
        "label": "Nguyên tắc phản hồi",
        "text": "Khi học sinh mắc lỗi trong tiết luyện tập, giáo viên tập trung chỉ ra nguyên nhân sai và gợi ý cách sửa thay vì chỉ phê bình hoặc cho điểm thấp."
      },
      {
        "label": "Phạm vi công cụ",
        "text": "Giáo viên chỉ dùng một kiểu câu hỏi trắc nghiệm ngắn trong suốt quá trình học để thống nhất cách theo dõi cả nhận thức, thực hành và hợp tác."
      },
      {
        "label": "Liên kết giai đoạn",
        "text": "Dữ liệu khó khăn phổ biến từ đánh giá thường xuyên được giáo viên dùng để hỗ trợ học sinh kịp thời trước khi tổ chức đánh giá định kì giữa kì và cuối kì."
      },
      {
        "label": "Sử dụng kết quả định kì",
        "text": "Sau đánh giá định kì giữa kì, ngoài việc xác nhận mức đạt sau giai đoạn, giáo viên phân tích nhóm lỗi để điều chỉnh hoạt động ôn tập và dạy học ở nửa sau học kì."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về yêu cầu thực hiện đánh giá thường xuyên và mối quan hệ với đánh giá định kì:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Hoạt động chỉ ra nguyên nhân sai và gợi ý cách sửa trong tiết luyện tập thể hiện đúng bản chất phản hồi xây dựng của đánh giá thường xuyên.",
        "explanation": "Đúng. Đánh giá thường xuyên đặt trọng tâm vào phản hồi hai chiều mang tính hỗ trợ, giúp học sinh nhận ra điểm cần sửa và biết cách cải thiện ngay trong quá trình học."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Dùng duy nhất một kiểu câu hỏi trắc nghiệm ngắn trong suốt học kì đáp ứng tốt yêu cầu thực hiện đánh giá thường xuyên vì giúp giáo viên thu thập dữ liệu đồng nhất.",
        "explanation": "Sai. Yêu cầu thực hiện đánh giá thường xuyên nhấn mạnh sự đa dạng và linh hoạt về phương pháp, công cụ (hỏi – đáp, quan sát, viết ngắn, sản phẩm, bảng kiểm) để theo dõi toàn diện cả kiến thức, kĩ năng và thái độ.",
        "correction": "Cần phối hợp đa dạng, linh hoạt các phương pháp và công cụ trong đánh giá thường xuyên để thu thập minh chứng toàn diện.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Đánh giá thường xuyên và đánh giá định kì không tách biệt mà bổ trợ lẫn nhau trong một chu trình liên tục nhằm vừa hỗ trợ tiến bộ hằng ngày vừa xác nhận kết quả sau giai đoạn.",
        "explanation": "Đúng. Đánh giá thường xuyên cung cấp phản hồi kịp thời để điều chỉnh quá trình học, tạo nền tảng để đánh giá định kì xác nhận thành quả sau một giai đoạn học tập."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Việc phân tích lỗi sai từ bài đánh giá giữa kì để điều chỉnh dạy học ở nửa sau học kì cho thấy kết quả đánh giá định kì vẫn có giá trị phản hồi sư phạm chứ không chỉ dừng ở ghi điểm.",
        "explanation": "Đúng. Kết quả đánh giá định kì vừa thực hiện chức năng xác nhận mức đạt sau giai đoạn vừa cung cấp dữ liệu vĩ mô giúp giáo viên điều chỉnh kế hoạch dạy học và hỗ trợ phân hoá ở giai đoạn tiếp theo."
      }
    ],
    "takeaway": "**Đánh giá thường xuyên** đòi hỏi đa dạng công cụ và phản hồi xây dựng kịp thời, phối hợp chặt chẽ với **đánh giá định kì** thành một chu trình liên tục hỗ trợ sự tiến bộ của người học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.1 & 2.1.3.2"
  },
  {
    "id": "COMM005-C3-TF-001",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trước kì kiểm tra định kì giữa học kì I môn **Hóa học lớp 10**, tổ chuyên môn tiến hành **Bước 6 (Rà soát, hoàn thiện và hiệu chỉnh đề kiểm tra)** kết hợp phản biện đồng nghiệp (peer review) trên hồ sơ dự thảo đề và ghi nhận 4 minh chứng sau:",
    "tasks": [
      {
        "label": "Minh chứng 1",
        "text": "**Hồ sơ thiết kế:** Đề kiểm tra có đủ ma trận phân bổ tỉ lệ Biết 40% – Hiểu 30% – Vận dụng 30% và bản đặc tả nêu rõ yêu cầu cần đạt, dạng thức câu hỏi và thao tác tư duy cho từng đơn vị kiến thức."
      },
      {
        "label": "Minh chứng 2",
        "text": "**Câu trắc nghiệm số 12:** Phần dẫn diễn đạt rõ ràng, truyền đạt ý hoàn chỉnh; 4 phương án A, B, C, D cùng cấu trúc ngữ pháp và có độ dài tương đương; 3 phương án nhiễu đều xuất phát từ những lỗi sai phổ biến của học sinh khi xác định cấu hình electron nguyên tử."
      },
      {
        "label": "Minh chứng 3",
        "text": "**Cặp câu trắc nghiệm số 18 – 19:** Câu 19 mở đầu bằng \"Dựa vào kết quả nguyên tố X vừa xác định ở Câu 18, hãy cho biết...\" và có phương án D là \"Tất cả các phương án trên đều đúng\", kèm một phương án nhiễu sử dụng từ \"không bao giờ\"."
      },
      {
        "label": "Minh chứng 4",
        "text": "**Câu tự luận số 3:** Ma trận và bản đặc tả phân bổ 1,5 điểm ở mức Vận dụng, nhưng đề chỉ yêu cầu \"Phát biểu định nghĩa đồng vị và viết kí hiệu nguyên tử\" (mức Nhận biết); hướng dẫn chấm chỉ ghi một câu trả lời mẫu ngắn, không chia ý và không nêu tiêu chí cho các cách diễn đạt tương đương."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về ma trận, bản đặc tả, kĩ thuật biên soạn câu hỏi và rà soát đề kiểm tra trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Minh chứng 1, việc xây dựng song song ma trận đề và bản đặc tả là cầu nối kĩ thuật trực tiếp bảo đảm độ bao phủ, tính cân đối và tính giá trị nội dung của đề kiểm tra.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Ma trận đề kiểm soát phạm vi nội dung, tỉ trọng và mức độ tư duy (\"đánh giá cái gì và bao nhiêu\"), còn bản đặc tả cụ thể hóa yêu cầu cần đạt và thao tác nhận thức cho từng ô để biên soạn câu hỏi đúng chuẩn (\"đánh giá bằng cách nào\"), trực tiếp bảo đảm tính giá trị nội dung."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu trắc nghiệm số 12 ở Minh chứng 2 đáp ứng tốt các nguyên tắc biên soạn câu nhiều lựa chọn vì phần dẫn trọn ý, các phương án đồng nhất cấu trúc – độ dài và phương án nhiễu phản ánh sai lầm điển hình của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Câu 12 tuân thủ đầy đủ yêu cầu kĩ thuật đối với phần dẫn (rõ ràng, hoàn chỉnh) và phần lựa chọn (cùng cấu trúc ngữ pháp, độ dài tương đương tránh lộ đáp án, phương án nhiễu hợp lí gắn với lỗi sai phổ biến của người học)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cặp câu hỏi 18 – 19 ở Minh chứng 3 có thể giữ nguyên đưa vào đề chính thức vì cách liên kết hai câu giúp tiết kiệm chữ ở phần dẫn, còn phương án \"Tất cả các phương án trên đều đúng\" giúp tăng độ khó của câu hỏi.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Minh chứng 3 mắc liền ba lỗi biên soạn cần tránh trong giáo trình: (1) dùng câu dẫn móc xích khiến học sinh sai Câu 18 bị ảnh hưởng dây chuyền sang Câu 19; (2) dùng phương án \"Tất cả các phương án trên đều đúng\" dễ tạo manh mối đoán đáp án; (3) dùng từ bao hàm tuyệt đối \"không bao giờ\" trong phương án nhiễu làm lộ phương án sai.",
        "correction": "Cần tách độc lập dữ kiện cho Câu 19 (không dùng câu dẫn móc xích), thay phương án \"Tất cả các phương án trên đều đúng\" và loại bỏ từ bao hàm tuyệt đối \"không bao giờ\" bằng các phương án nhiễu hợp lí, đồng nhất.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để bảo đảm phân hóa tốt học sinh trong bài kiểm tra định kì, tổ chuyên môn nên giữ nguyên Câu tự luận số 3 ở Minh chứng 4 và giữ nguyên trọng số 1,5 điểm vì yêu cầu câu hỏi ngắn gọn giúp giáo viên chấm điểm nhanh và thống nhất hơn.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Câu tự luận số 3 bị lệch hẳn so với ma trận và bản đặc tả (đặc tả yêu cầu Vận dụng nhưng câu hỏi chỉ đo Nhận biết), làm suy giảm tính giá trị và khả năng phân hóa; đồng thời hướng dẫn chấm quá sơ sài, không phân ý rõ ràng làm giảm độ tin cậy khi nhiều giáo viên cùng chấm.",
        "correction": "Cần viết lại Câu tự luận số 3 thành nhiệm vụ mức Vận dụng gắn với bối cảnh mới đúng bản đặc tả (1,5 điểm) và xây dựng hướng dẫn chấm chi tiết theo ý hoặc theo tiêu chí, chấp nhận các cách trình bày hợp lí khác nhau.",
        "misconceptionTag": "scope-confusion"
      }
    ],
    "takeaway": "Rà soát, hiệu chỉnh đề kiểm tra trước khi sử dụng cần đối chiếu chặt chẽ với **ma trận – bản đặc tả**, kiểm tra kĩ thuật định tính của từng câu hỏi (tránh câu dẫn móc xích, phủ định kép, phương án gộp hay từ tuyệt đối) và chuẩn hóa **hướng dẫn chấm** để bảo đảm đồng thời tính giá trị, độ tin cậy và tính khả thi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-C3-TF-002",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế và thuyết trình dự án STEM: Đèn học chống cận** (Công nghệ lớp 8), giáo viên thiết kế hệ thống 4 công cụ và biện pháp đánh giá sau:",
    "tasks": [
      {
        "label": "Công cụ 1",
        "text": "**Bảng kiểm:** Gồm 6 mục Có/Không kiểm tra các bước an toàn điện tối thiểu trước khi cấp nguồn cho mạch đèn (ngắt nguồn trước khi nối dây, bọc cách điện mối nối, kiểm tra điện áp định mức...)."
      },
      {
        "label": "Công cụ 2",
        "text": "**Thang đánh giá mô tả 4 mức:** Quan sát tần suất và mức độ chủ động hợp tác của từng thành viên trong các buổi làm việc nhóm (Chưa thực hiện – Thỉnh thoảng – Thường xuyên – Rất thường xuyên, kèm mô tả hành vi)."
      },
      {
        "label": "Công cụ 3",
        "text": "**Phiếu đánh giá theo tiêu chí (Rubric):** Gồm 4 tiêu chí độc lập (Tính khoa học của mạch, Độ sáng an toàn, Tính thẩm mĩ, Kĩ năng thuyết trình), mỗi tiêu chí mô tả rõ ràng 4 mức độ chất lượng và được công bố từ tiết đầu dự án."
      },
      {
        "label": "Chấm điểm nhóm",
        "text": "Giáo viên dự kiến chỉ lấy một điểm chung theo Công cụ 3 ghi đồng loạt cho cả 5 thành viên trong nhóm và không sử dụng dữ liệu quan sát từ Công cụ 2 khi xác định điểm cá nhân."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về lựa chọn, thiết kế và sử dụng Bảng kiểm, Thang đánh giá và Rubric trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Trong đánh giá quá trình, Bảng kiểm (Có/Không) và Thang đánh giá mô tả có chức năng đo lường tương đương nhau vì cả hai đều ghi nhận được tần suất và sắc thái mức độ thực hiện hành vi.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Nhận định đã đánh đồng hai công cụ anh em: Bảng kiểm chỉ xác nhận tính hiện diện nhị phân (Có/Không, Đạt/Chưa đạt) của hành vi hoặc thao tác, còn Thang đánh giá mới đo được tần suất hay mức độ chất lượng biểu hiện của hành vi.",
        "correction": "Bảng kiểm chỉ ghi nhận sự xuất hiện Có/Không của hành vi, còn Thang đánh giá mới khắc phục hạn chế nhị phân để đo tần suất và mức độ thực hiện hành vi.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Công cụ 3 (Rubric) cho phép thực hiện đồng thời đánh giá định tính (đối chiếu mô tả để phản hồi điểm mạnh – yếu từng tiêu chí) và đánh giá định lượng (tổng hợp điểm mức độ quy đổi sang thang điểm 10).",
        "explanation": "Đúng. Rubric hỗ trợ cả đánh giá định tính nhằm phản hồi định hướng cải thiện lẫn đánh giá định lượng thông qua tổng hợp và quy đổi điểm số trên các tiêu chí."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Sử dụng Công cụ 1 (Bảng kiểm) cho các thao tác an toàn điện là phù hợp với bản chất chỉ báo nhị phân, tránh việc thay bằng Rubric 4 mức gây hình thức và giảm tính khả thi khi quan sát thực hành.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Các quy tắc an toàn điện như ngắt nguồn trước khi nối dây mang tính bắt buộc Có/Không (không có mức ngắt nguồn một phần), nên Bảng kiểm bảo đảm cả độ chính xác lẫn tốc độ ghi nhận khi giáo viên giám sát thực hành."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Biện pháp chấm điểm nhóm ở mục Chấm điểm nhóm bảo đảm tính công bằng và tính giá trị đánh giá năng lực cá nhân vì mọi thành viên trong nhóm đều cùng sở hữu một sản phẩm đèn học cuối cùng.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Cào bằng một điểm sản phẩm chung cho cả 5 thành viên mà bỏ qua minh chứng quá trình hợp tác cá nhân ở Công cụ 2 sẽ che giấu tình trạng ỷ lại trong nhóm, làm sai lệch tính giá trị đánh giá năng lực từng học sinh và vi phạm tính công bằng.",
        "correction": "Cần kết hợp điểm sản phẩm nhóm (Công cụ 3) với dữ liệu mức độ đóng góp, hợp tác cá nhân (Công cụ 2 và đánh giá đồng đẳng) để bảo đảm tính công bằng và tính giá trị khi ghi nhận kết quả từng học sinh.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Lựa chọn công cụ phải tương thích với bản chất chỉ báo (**Bảng kiểm** cho thao tác nhị phân, **Thang đánh giá** cho mức độ/tần suất, **Rubric** cho sản phẩm phức hợp), đồng thời cần kết hợp minh chứng đóng góp cá nhân để tránh cào bằng khi đánh giá dự án nhóm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-C1-TF-003",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong buổi sinh hoạt chuyên môn về **Chương trình GDPT 2018**, tổ giáo viên lập bảng đối chiếu giữa **Đánh giá theo định hướng phát triển năng lực (Cột A)** và **Đánh giá tiếp cận nội dung – kiến thức, kĩ năng (Cột B)** trên 4 phương diện:",
    "tasks": [
      {
        "label": "Mục đích chủ yếu",
        "text": "Cột A hướng tới đánh giá khả năng vận dụng kiến thức, kĩ năng đã học vào giải quyết vấn đề thực tiễn và vì sự tiến bộ của người học; Cột B chủ yếu xác định mức độ đạt kiến thức, kĩ năng theo mục tiêu chương trình và phân loại, xếp hạng."
      },
      {
        "label": "Ngữ cảnh đánh giá",
        "text": "Cột A gắn với bối cảnh thực tiễn đời sống có ý nghĩa; Cột B gắn chủ yếu với nội dung kiến thức hàn lâm trong sách giáo khoa."
      },
      {
        "label": "Nội dung đánh giá",
        "text": "Cột A đánh giá sự tích hợp kiến thức, kĩ năng, thái độ trong hành động thực hiện nhiệm vụ; Cột B tập trung kiểm tra các đơn vị kiến thức, kĩ năng riêng lẻ."
      },
      {
        "label": "Kết quả đánh giá",
        "text": "Cột A chú trọng độ khó, độ phức tạp của nhiệm vụ mà học sinh hoàn thành; Cột B chú trọng số lượng câu hỏi, bài tập trả lời đúng."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng đối chiếu hai định hướng đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Một dấu hiệu phân biệt cơ bản giữa hai định hướng là đánh giá phát triển năng lực chú trọng độ khó và độ phức tạp của nhiệm vụ học sinh giải quyết, thay vì chủ yếu đếm số lượng câu trả lời đúng rời rạc.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trong đánh giá phát triển năng lực, trình độ người học được xác định theo bậc phức tạp của nhiệm vụ thực hiện được, khác với tiếp cận nội dung thường tổng hợp theo số câu làm đúng."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Đánh giá theo định hướng phát triển năng lực giảm nhẹ vai trò của kiến thức, kĩ năng nền tảng để ưu tiên đo lường tách biệt thái độ và kĩ năng giao tiếp của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Kiến thức và kĩ năng nền tảng là thành tố cấu thành cốt lõi của năng lực; đánh giá phát triển năng lực không hạ thấp hay tách rời chúng mà đánh giá khả năng huy động, tích hợp kiến thức, kĩ năng và thái độ vào hành động giải quyết vấn đề.",
        "correction": "Đánh giá phát triển năng lực vẫn coi trọng kiến thức, kĩ năng nền tảng nhưng kiểm tra chúng trong sự tích hợp với thái độ để giải quyết nhiệm vụ thực tiễn.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Khi đánh giá môn Địa lí, việc đưa bảng số liệu biến đổi khí hậu tại địa phương để học sinh phân tích và đề xuất giải pháp thể hiện đúng định hướng đánh giá năng lực hơn so với yêu cầu chép lại khái niệm từ sách giáo khoa.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Nhiệm vụ gắn với dữ liệu thực tiễn địa phương buộc học sinh huy động kiến thức và kĩ năng xử lí thông tin trong ngữ cảnh có ý nghĩa, đo đúng bản chất năng lực thay vì chỉ đo trí nhớ tái hiện."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để bảo đảm tính khả thi khi dạy lớp đông, giáo viên có thể chỉ áp dụng đánh giá theo định hướng phát triển năng lực ở kì kiểm tra cuối học kì, còn đánh giá thường xuyên trong học kì vẫn tập trung kiểm tra tái hiện kiến thức rời rạc là đủ.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Cách làm này phá vỡ tính tương thích giữa dạy học – đánh giá quá trình với đánh giá định kì: năng lực phải được rèn luyện và phản hồi liên tục trong quá trình học; nếu hằng ngày chỉ kiểm tra tái hiện nhưng cuối kì lại đánh giá năng lực giải quyết vấn đề thì sẽ vi phạm tính công bằng và làm giảm hiệu quả phát triển năng lực.",
        "correction": "Đánh giá theo định hướng phát triển năng lực phải được thực hiện nhất quán, liên tục từ đánh giá thường xuyên đến đánh giá định kì để học sinh được rèn luyện và nhận phản hồi kịp thời.",
        "misconceptionTag": "timing-error"
      }
    ],
    "takeaway": "**Đánh giá theo định hướng phát triển năng lực** tích hợp **kiến thức – kĩ năng – thái độ** trong **ngữ cảnh thực tiễn**, đo lường qua **độ phức tạp nhiệm vụ** và phải triển khai nhất quán xuyên suốt cả đánh giá thường xuyên lẫn đánh giá định kì.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1; Chương trình GDPT 2018"
  },
  {
    "id": "COMM005-C1-TF-004",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "loai-hinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong giờ học thực hành môn Sinh học lớp 10, giáo viên thiết kế hoạt động đánh giá dự án nhóm nhỏ với sự tham gia của nhiều chủ thể và ở nhiều thời điểm khác nhau nhằm bám sát các loại hình đánh giá trong giáo dục.",
    "tasks": [
      {
        "label": "Trước dự án",
        "text": "Giáo viên khảo sát nhanh kiến thức nền của từng cá nhân học sinh để phân nhóm hợp lí."
      },
      {
        "label": "Trong dự án",
        "text": "Học sinh sử dụng bảng tiêu chí để tự nhận xét phần việc của mình và góp ý chéo cho sản phẩm của nhóm bạn."
      },
      {
        "label": "Cuối dự án",
        "text": "Giáo viên chấm sản phẩm chung của từng nhóm theo phiếu đánh giá theo tiêu chí đã công bố và kết hợp đánh giá đóng góp cá nhân."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các loại hình đánh giá được vận dụng trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Xét theo tiêu chí chủ thể đánh giá, tình huống trên đã phối hợp cả ba loại hình: tự đánh giá, đánh giá đồng đẳng và đánh giá của giáo viên.",
        "explanation": "Đúng. Học sinh tự nhận xét phần việc (tự đánh giá), góp ý cho nhóm bạn (đánh giá đồng đẳng) và giáo viên chấm, nhận định cuối cùng (đánh giá của giáo viên)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Đánh giá đồng đẳng trong tình huống trên giúp học sinh rèn kĩ năng phản biện và hiểu sâu tiêu chí, nhưng dễ mang tính cảm tính nên vẫn cần sự hướng dẫn, giám sát của giáo viên.",
        "explanation": "Đúng. Đánh giá đồng đẳng chia sẻ trách nhiệm đánh giá và phát triển kĩ năng phản biện, song phụ thuộc vào năng lực quan sát của học sinh nên cần tiêu chí rõ ràng và vai trò điều phối của giáo viên."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Khi đánh giá sản phẩm cuối dự án theo nhóm chính thức, giáo viên nên cho một điểm chung đồng nhất cho các thành viên mà không cần tách riêng mức độ đóng góp cá nhân.",
        "explanation": "Sai. Trong đánh giá nhóm chính thức, chỉ cho một điểm chung dễ tạo tâm lí ỷ lại và thiếu công bằng; cần kết hợp minh chứng đánh giá cá nhân để ghi nhận đúng mức độ tham gia của từng em.",
        "correction": "Đánh giá nhóm chính thức cần phối hợp tiêu chí sản phẩm chung với minh chứng đóng góp cá nhân để bảo đảm tính công bằng.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Xét theo mục đích đánh giá, hoạt động khảo sát kiến thức nền trước dự án thuộc loại hình đánh giá tổng kết vì giúp chốt lại kiến thức của các bài trước.",
        "explanation": "Sai. Khảo sát trước khi dạy học để xác định điểm xuất phát và kiến thức nền của học sinh thuộc loại hình đánh giá chẩn đoán, không phải đánh giá tổng kết.",
        "correction": "Khảo sát đầu vào trước dự án là đánh giá chẩn đoán nhằm xác định điểm xuất phát của người học.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Phối hợp linh hoạt các loại hình đánh giá theo chủ thể (tự đánh giá, đồng đẳng, giáo viên), mục đích (chẩn đoán, quá trình, tổng kết) và số lượng (cá nhân, nhóm) giúp nâng cao tính toàn diện và công bằng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 1.2.1"
  },
  {
    "id": "COMM005-C1-TF-005",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "vai-tro-chuc-nang",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Sau bài kiểm tra giữa học kì I môn **Toán lớp 8** (cùng đề, thang 10 điểm), giáo viên thống kê dữ liệu hai lớp (mỗi lớp 40 học sinh) và đưa ra các hướng xử lí sau:",
    "tasks": [
      {
        "label": "Dữ liệu lớp 8A",
        "text": "Điểm từ 8,0 trở lên: 12 HS (30%); từ 6,5 đến 7,9: 16 HS (40%); từ 5,0 đến 6,4: 10 HS (25%); dưới 5,0: 2 HS (5%). Tỉ lệ làm đúng phần nhận biết: 92%, phần vận dụng giải toán thực tế: 68%."
      },
      {
        "label": "Dữ liệu lớp 8B",
        "text": "Điểm từ 8,0 trở lên: 5 HS (12,5%); từ 6,5 đến 7,9: 11 HS (27,5%); từ 5,0 đến 6,4: 14 HS (35%); dưới 5,0: 10 HS (25%). Tỉ lệ làm đúng phần nhận biết: 85%, phần vận dụng giải toán thực tế: 34%."
      },
      {
        "label": "Hành động ở 8B",
        "text": "Giáo viên giữ nguyên tiến độ dạy bài mới, công bố bảng xếp hạng điểm từ cao xuống thấp trước lớp để nhắc nhở 10 học sinh dưới 5,0 tự cố gắng."
      },
      {
        "label": "Đề xuất cuối kì",
        "text": "Tổ chuyên môn đề nghị cắt giảm tỉ trọng bài toán vận dụng thực tế trong đề cuối kì của lớp 8B để nâng tỉ lệ đạt từ 5,0 điểm trở lên ngang bằng lớp 8A."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân tích dữ liệu và thực hiện các chức năng đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc thống kê tỉ lệ học sinh đạt từ 5,0 điểm trở lên của lớp 8A (95%) cao hơn lớp 8B (75%) thể hiện trực tiếp chức năng động viên, khích lệ của đánh giá trong giáo dục.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Thống kê tỉ lệ đạt từ 5,0 điểm trở lên (38/40 = 95% và 30/40 = 75%) phản ánh trực tiếp chức năng xác nhận (xác định thực trạng mức độ đạt mục tiêu), không phải chức năng động viên, khích lệ.",
        "correction": "Thống kê tỉ lệ đạt từ 5,0 điểm trở lên của hai lớp phục vụ trực tiếp chức năng xác nhận mức độ đạt mục tiêu của đánh giá.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Phân tích tỉ lệ làm đúng theo từng nhóm mục tiêu (nhận biết 85% so với vận dụng thực tế 34% ở lớp 8B) giúp dữ liệu bài kiểm tra giữa kì phát huy chức năng chẩn đoán, chỉ rõ điểm nghẽn nằm ở kĩ năng giải toán thực tế.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bóc tách kết quả theo mục tiêu thay vì chỉ nhìn điểm tổng giúp giáo viên chẩn đoán chính xác lớp 8B không hổng nặng ở nhận biết cơ bản mà đang gặp khó khăn lớn ở bước chuyển hóa kiến thức vào bài toán thực tế."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hành động công bố bảng xếp hạng điểm công khai và giữ nguyên tiến độ dạy ở lớp 8B đã thực hiện hiệu quả chức năng điều chỉnh dạy học vì tạo động lực tự giác cho 10 học sinh dưới 5,0.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Giữ nguyên tiến độ mà không dạy bù phần vận dụng thực tế cho thấy giáo viên chưa thực hiện chức năng điều chỉnh; đồng thời công bố xếp hạng điểm công khai dễ gây tâm lí tự ti cho nhóm điểm thấp, đi ngược chức năng động viên, khích lệ.",
        "correction": "Giáo viên cần dùng dữ liệu lỗi sai để điều chỉnh kế hoạch dạy học (bồi dưỡng kĩ năng giải toán thực tế cho lớp 8B) và phản hồi riêng mang tính xây dựng thay vì công bố xếp hạng công khai.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất cắt giảm bài toán vận dụng thực tế trong đề cuối kì cho lớp 8B là giải pháp điều chỉnh sư phạm tối ưu nhằm bảo đảm tính công bằng về điểm số giữa hai lớp.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Hạ chuẩn đề kiểm tra cho lớp 8B để làm đẹp tỉ lệ điểm đạt sẽ phá vỡ tính giá trị nội dung so với yêu cầu cần đạt của chương trình và tạo ra sự bất công về chất lượng đầu ra; giải pháp đúng là giữ chuẩn mục tiêu nhưng tăng cường hỗ trợ phân hóa trong quá trình dạy học.",
        "correction": "Không được hạ chuẩn yêu cầu cần đạt của đề kiểm tra cuối kì; cần điều chỉnh hoạt động dạy học và hỗ trợ phân hóa phần vận dụng thực tế cho lớp 8B để học sinh thực sự đạt chuẩn.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Dữ liệu kiểm tra chỉ phát huy giá trị giáo dục khi vượt qua **chức năng xác nhận điểm số** để thực hiện **chẩn đoán theo mục tiêu, điều chỉnh dạy học phân hóa và phản hồi khích lệ**, thay vì công bố xếp hạng hay hạ chuẩn đề thi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-C1-TF-006",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tổ chuyên môn rà soát hai bản kế hoạch đánh giá rút gọn cho hai mục đích khác nhau ở cấp trung học cơ sở: **Kế hoạch A** phục vụ đánh giá quá trình trong chủ đề *Phương trình bậc nhất một ẩn* (Toán 8) và **Kế hoạch B** phục vụ đánh giá kết quả sau chủ đề *Cách mạng tháng Tám năm 1945* (Lịch sử và Địa lí 9).",
    "tasks": [
      {
        "label": "Kế hoạch A (Đánh giá quá trình)",
        "text": "Yêu cầu giải được phương trình bậc nhất một ẩn và vận dụng giải toán thực tiễn; chọn phương pháp quan sát, vấn đáp, bài tập ngắn; công cụ là bảng kiểm các bước giải và phiếu học tập; thực hiện lặp lại trong nhiều tiết luyện tập."
      },
      {
        "label": "Kế hoạch B (Đánh giá kết quả)",
        "text": "Yêu cầu nêu được nguyên nhân thắng lợi, ý nghĩa lịch sử và đánh giá vai trò của Đảng Cộng sản Đông Dương; chọn phương pháp kiểm tra viết tự luận; công cụ là đề kiểm tra kèm ma trận/bản đặc tả và Rubric chấm lập luận; thực hiện cuối chủ đề."
      },
      {
        "label": "Đề xuất hoán đổi",
        "text": "Một giáo viên đề nghị dùng duy nhất bảng kiểm các bước của Kế hoạch A để chấm xác nhận cuối chủ đề cho Kế hoạch B nhằm tiết kiệm thời gian chấm bài."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cách lập kế hoạch đánh giá cho hai chủ đề trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": false,
        "text": "Kế hoạch A phải dùng đề kiểm tra viết chuẩn hóa kèm ma trận cuối chủ đề thay vì bảng kiểm các bước giải lặp lại qua nhiều tiết luyện tập.",
        "explanation": "Sai. Kế hoạch A phục vụ đánh giá quá trình nhằm theo dõi sự hình thành kĩ năng qua từng thao tác nhỏ (chuyển vế, thu gọn, tìm nghiệm, kết luận) nên quan sát, vấn đáp kèm bảng kiểm lặp lại qua nhiều tiết là lựa chọn tương thích nhất.",
        "correction": "Kế hoạch A phục vụ đánh giá quá trình rèn kĩ năng nên cần bảng kiểm các bước giải và bài tập ngắn lặp lại qua nhiều tiết học.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Trong Kế hoạch B, việc kết hợp ma trận/bản đặc tả đề kiểm tra với Rubric chấm tự luận giúp bảo đảm bao quát cả mức nhận thức (\"nêu được\") lẫn mức vận dụng (\"đánh giá được vai trò\").",
        "explanation": "Đúng. Ma trận và bản đặc tả bảo đảm độ bao phủ các mức độ tư duy, còn Rubric chấm tự luận giúp đánh giá phần lập luận lịch sử một cách nhất quán giữa các bài làm."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Điểm khác biệt về thời điểm và trọng tâm giữa hai kế hoạch là Kế hoạch A ưu tiên phản hồi để học sinh điều chỉnh ngay trong khi học, còn Kế hoạch B xác nhận mức độ đạt yêu cầu sau khi kết thúc chủ đề.",
        "explanation": "Đúng. Kế hoạch đánh giá quá trình diễn ra thường xuyên, chú trọng phản hồi sửa sai; kế hoạch đánh giá kết quả diễn ra định kì cuối chủ đề, dùng điểm số kèm nhận xét để xác nhận mức đạt."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Đề xuất hoán đổi công cụ sang bảng kiểm Có/Không để chấm câu đánh giá vai trò lịch sử ở Kế hoạch B sẽ làm suy giảm tính giá trị vì bảng kiểm không phân bậc được chiều sâu lập luận của học sinh.",
        "explanation": "Đúng. Yêu cầu \"đánh giá được vai trò\" đòi hỏi năng lực phân tích và lập luận mở theo nhiều mức chất lượng; thay Rubric bằng bảng kiểm nhị phân làm mất khả năng phân hóa và giảm tính giá trị đo lường."
      }
    ],
    "takeaway": "Kế hoạch đánh giá quá trình ưu tiên **công cụ gọn nhẹ lặp lại nhiều tiết để phản hồi**, còn kế hoạch đánh giá kết quả ưu tiên **ma trận, bản đặc tả và Rubric** để xác nhận chuẩn đầu ra một cách tin cậy.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.2.2"
  },
  {
    "id": "COMM005-C1-TF-007",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "quy-trinh-8-buoc",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một tổ chuyên môn xây dựng **quy trình đánh giá chủ đề liên môn** (Khoa học tự nhiên – Công nghệ lớp 8) nhưng bản dự thảo gồm 4 khâu sau bộc lộ một số vấn đề về trình tự và kĩ thuật:",
    "tasks": [
      {
        "label": "Khâu 1",
        "text": "Chọn sẵn công cụ là đề trắc nghiệm 25 câu nhiều lựa chọn và 01 Rubric thuyết trình trước, sau đó mới rà soát lại yêu cầu cần đạt của chủ đề để ghép vào cho khớp."
      },
      {
        "label": "Khâu 2",
        "text": "Xác định mục tiêu đánh giá được diễn đạt ngắn gọn là \"nắm vững kiến thức về năng lượng và có ý thức tiết kiệm điện\", không nêu chỉ báo hành vi quan sát được."
      },
      {
        "label": "Khâu 3",
        "text": "Thu thập minh chứng bằng cách kết hợp quan sát thực hành, hỏi – đáp trên lớp và chấm sản phẩm mô hình theo bảng tiêu chí đã thống nhất."
      },
      {
        "label": "Khâu 4",
        "text": "Sau khi chấm xong, giáo viên nhập điểm chính xác vào sổ điện tử, nhưng không phân tích lỗi sai phổ biến và không dùng kết quả để điều chỉnh kế hoạch dạy học chủ đề tiếp theo."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định thẩm định quy trình đánh giá liên chương trong bản dự thảo trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Khâu 1 thể hiện trình tự thiết kế linh hoạt, hợp lí vì trong quy trình đánh giá giáo viên có thể chọn sẵn công cụ quen thuộc trước rồi mới đối chiếu mục tiêu đánh giá sau.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bước khởi đầu bắt buộc của quy trình đánh giá là xác định mục tiêu đánh giá xuất phát từ yêu cầu cần đạt; chọn công cụ trước sẽ dễ dẫn đến đo lệch mục tiêu hoặc chỉ đo được những gì công cụ sẵn có hỗ trợ.",
        "correction": "Phải xác định rõ mục tiêu đánh giá từ yêu cầu cần đạt trước, sau đó mới lựa chọn phương pháp và thiết kế công cụ tương thích.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Mục tiêu đánh giá ở Khâu 2 đạt chuẩn kĩ thuật vì đã bao quát đồng thời cả hai phương diện nhận thức (\"nắm vững\") và phẩm chất, thái độ (\"có ý thức\").",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Dù đề cập đủ hai miền, các động từ \"nắm vững\" và \"có ý thức\" quá trừu tượng, không quan sát và đo lường trực tiếp được; mục tiêu đánh giá phải diễn đạt bằng động từ hành động cụ thể gắn với minh chứng kiểm chứng được.",
        "correction": "Mục tiêu ở Khâu 2 cần chuyển sang các chỉ báo hành vi đo lường được (như tính toán được điện năng tiêu thụ, đề xuất và thực hiện được giải pháp tiết kiệm điện cụ thể).",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Khâu 3 là điểm hợp lí nhất trong bản dự thảo vì đã đa dạng hóa phương pháp thu thập minh chứng (quan sát, hỏi – đáp, đánh giá sản phẩm) phù hợp với tính chất thực hành của chủ đề liên môn.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Chủ đề tích hợp KHTN – Công nghệ đòi hỏi vừa đánh giá kĩ năng thao tác, hiểu biết lí thuyết vừa đánh giá sản phẩm mô hình; phối hợp ba phương pháp trên bảo đảm nguyên tắc đa dạng và toàn diện."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dù Khâu 4 bỏ qua phân tích lỗi sai và điều chỉnh kế hoạch dạy học tiếp theo, quy trình dự thảo vẫn bảo đảm trọn vẹn tinh thần Đánh giá vì sự tiến bộ của người học miễn là điểm số ở Khâu 3 được nhập chính xác, công khai vào sổ điện tử.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Nhập điểm chính xác, công khai mới đáp ứng tính minh bạch của Đánh giá kết quả học tập; cắt đứt khâu phân tích lỗi sai, phản hồi cụ thể và điều chỉnh dạy học đã triệt tiêu bản chất cốt lõi của Đánh giá vì sự tiến bộ của người học.",
        "correction": "Để thực hiện Đánh giá vì sự tiến bộ của người học, Khâu 4 bắt buộc phải bổ sung bước phân tích lỗi sai phổ biến, phản hồi cụ thể cho học sinh và điều chỉnh kế hoạch dạy học tiếp theo.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Quy trình đánh giá chuẩn phải đi theo mạch khép kín: **Mục tiêu đo lường được → Phương pháp & công cụ tương thích → Thu thập minh chứng đa dạng → Phân tích, phản hồi và điều chỉnh dạy học**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-003",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tài liệu hướng dẫn thực hiện **Thông tư 22/2021/TT-BGDĐT**, tổ chuyên môn lập bảng so sánh hai hình thức **Đánh giá thường xuyên (ĐGTX)** và **Đánh giá định kì (ĐGĐK)** trên 4 phương diện:",
    "tasks": [
      {
        "label": "Mục đích chính",
        "text": "ĐGTX theo dõi tiến trình học tập, kịp thời phát hiện khó khăn để điều chỉnh hoạt động dạy và học; ĐGĐK đánh giá mức độ đạt yêu cầu cần đạt sau một giai đoạn học tập."
      },
      {
        "label": "Thời điểm thực hiện",
        "text": "ĐGTX diễn ra liên tục trong suốt quá trình dạy học; ĐGĐK thực hiện theo mốc quy định vào giữa học kì và cuối học kì."
      },
      {
        "label": "Chủ thể tham gia",
        "text": "ĐGTX huy động đa dạng chủ thể (giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng, cha mẹ học sinh); ĐGĐK chủ yếu do giáo viên và nhà trường tổ chức thực hiện theo quy định."
      },
      {
        "label": "Hình thức tổ chức",
        "text": "ĐGTX ưu tiên hỏi – đáp miệng và bài viết ngắn; ĐGĐK chỉ được tổ chức thông qua bài kiểm tra viết trên giấy tại phòng thi để bảo đảm tính đồng nhất."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng so sánh ĐGTX và ĐGĐK theo Thông tư 22/2021/TT-BGDĐT:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hai phương diện Mục đích chính và Thời điểm thực hiện trong bảng đã phản ánh đúng sự khác biệt cốt lõi giữa ĐGTX và ĐGĐK.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. ĐGTX gắn với quá trình dạy học hằng ngày nhằm kịp thời điều chỉnh và hỗ trợ học sinh, còn ĐGĐK thực hiện theo mốc giữa kì, cuối kì để xác nhận mức độ đạt yêu cầu cần đạt sau mỗi giai đoạn."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Phương diện Hình thức tổ chức trong bảng phù hợp với Thông tư 22/2021/TT-BGDĐT vì ĐGĐK đòi hỏi tính chuẩn hóa cao nên không được thực hiện bằng bài thực hành hay dự án học tập.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Thông tư 22/2021/TT-BGDĐT quy định ĐGĐK được thực hiện thông qua bài kiểm tra (trên giấy hoặc trên máy tính), bài thực hành hoặc dự án học tập; ĐGTX cũng mở rộng qua nhiều hình thức như hỏi – đáp, viết, thuyết trình, thực hành, thí nghiệm, sản phẩm học tập.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, ĐGĐK không bó hẹp trong bài kiểm tra viết trên giấy mà có thể tổ chức qua bài kiểm tra trên máy tính, bài thực hành hoặc dự án học tập.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong ĐGTX, việc giáo viên hướng dẫn học sinh tự đánh giá và đánh giá đồng đẳng theo tiêu chí công khai không làm giảm tính nghiêm túc của lớp học mà giúp phát triển năng lực tự chủ và tự học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Khi có tiêu chí rõ ràng và được giáo viên hướng dẫn, sự tham gia của học sinh vào tự đánh giá và đánh giá đồng đẳng giúp các em hiểu sâu yêu cầu cần đạt và chủ động điều chỉnh cách học."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi thay bài kiểm tra viết bằng dự án học tập trong ĐGĐK, giáo viên cần cân bằng sự cân đối giữa tính giá trị thực tiễn cao hơn với nguy cơ giảm độ tin cậy chấm điểm bằng cách xây dựng hướng dẫn thực hiện và Rubric rõ ràng kèm cơ chế kiểm soát đóng góp cá nhân.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Dự án học tập đo năng lực vận dụng thực tiễn sâu hơn (tính giá trị cao) nhưng dễ bị chấm cảm tính hoặc cào bằng nhóm (nguy cơ giảm độ tin cậy và tính công bằng); Rubric rõ ràng và theo dõi đóng góp cá nhân là giải pháp kĩ thuật cần thiết để hóa giải sự đánh đổi này."
      }
    ],
    "takeaway": "**ĐGTX** và **ĐGĐK** khác nhau về mục đích, thời điểm và độ mở chủ thể, nhưng cả hai đều cho phép đa dạng hóa hình thức sang **bài thực hành và dự án học tập** miễn là có công cụ chấm minh bạch bảo đảm độ tin cậy.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Giáo trình Đánh giá trong giáo dục (COMM005) — Chương 2"
  },
  {
    "id": "COMM005-C2-TF-004",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong đợt dự giờ chuyên đề về **phương pháp hỏi – đáp và phương pháp kiểm tra viết** ở trường THCS, tổ chuyên môn ghi nhận 4 thao tác thực tế của giáo viên:",
    "tasks": [
      {
        "label": "Thao tác 1",
        "text": "*(Hỏi – đáp trên lớp)* Giáo viên đặt một câu hỏi mức độ vận dụng rồi lập tức gọi học sinh giơ tay đầu tiên trả lời trong vòng 2 giây để tiết kiệm thời gian tiết học."
      },
      {
        "label": "Thao tác 2",
        "text": "*(Hỏi – đáp gợi mở)* Khi học sinh trả lời chưa đầy đủ, giáo viên đặt thêm câu hỏi dẫn dắt nhỏ giúp học sinh tự phát hiện chỗ thiếu và hoàn thiện câu trả lời."
      },
      {
        "label": "Thao tác 3",
        "text": "*(Kiểm tra viết tự luận)* Giáo viên xây dựng hướng dẫn chấm chi tiết theo từng ý và mức điểm rõ ràng, đồng thời chấm dọc từng câu cho cả lớp để hạn chế thiên vị."
      },
      {
        "label": "Thao tác 4",
        "text": "*(Kiểm tra viết trắc nghiệm khách quan)* Giáo viên chỉ dùng đề câu hỏi nhiều lựa chọn 4 phương án để đánh giá năng lực lập luận sáng tạo và khả năng tổ chức bài viết nghị luận dài của học sinh."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về 4 thao tác sử dụng phương pháp hỏi – đáp và kiểm tra viết:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Thao tác 1, việc gọi ngay học sinh giơ tay đầu tiên trong vòng 2 giây là kĩ thuật hỏi – đáp chuẩn đối với câu hỏi mức độ vận dụng nhằm duy trì nhịp độ tiết học.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Với câu hỏi tư duy mức độ vận dụng, giáo viên cần dành thời gian chờ hợp lí (tối thiểu 3–5 giây) để phần lớn học sinh kịp huy động kiến thức và suy nghĩ; gọi ngay sau 2 giây làm thu hẹp cơ hội tham gia và giảm chất lượng câu trả lời.",
        "correction": "Sau khi đặt câu hỏi tư duy mức vận dụng, giáo viên cần dành thời gian chờ phù hợp trước khi gọi học sinh trả lời.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thao tác 2 phát huy đúng ưu thế của phương pháp hỏi – đáp gợi mở trong đánh giá thường xuyên: thu nhận phản hồi tức thời và dẫn dắt học sinh tự điều chỉnh nhận thức ngay tại lớp.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Hỏi – đáp gợi mở cho phép giáo viên nắm bắt lập luận đang diễn ra của học sinh và dùng hệ thống câu hỏi dẫn dắt giúp các em tự nhận ra chỗ thiếu sót để hoàn thiện hiểu biết."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Thao tác 4 lựa chọn đúng dạng công cụ kiểm tra viết vì trắc nghiệm nhiều lựa chọn có độ khách quan chấm điểm cao hơn nên đo lường tốt hơn tự luận về khả năng lập luận sáng tạo và diễn đạt văn bản dài.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định đã đánh tráo độ khách quan chấm điểm với tính giá trị đo lường: trắc nghiệm nhiều lựa chọn mạnh về độ phủ nội dung và chấm khách quan, nhưng không đo được trực tiếp năng lực diễn đạt mạch lạc và lập luận sáng tạo bằng văn bản dài — đây là thế mạnh đặc trưng của tự luận.",
        "correction": "Để đo lường năng lực lập luận sáng tạo và tổ chức văn bản nghị luận dài, cần sử dụng kiểm tra viết tự luận (hoặc kết hợp tự luận với trắc nghiệm khách quan).",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Thao tác 3 (xây dựng hướng dẫn chấm chi tiết theo từng ý và chấm dọc từng câu cho cả lớp) là biện pháp kĩ thuật hiệu quả nhằm nâng cao độ tin cậy và giảm thiên vị người chấm — hạn chế cố hữu của kiểm tra viết tự luận.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Hạn chế lớn nhất của kiểm tra viết tự luận là tính chủ quan và hiệu ứng ấn tượng dây chuyền giữa các câu; hướng dẫn chấm chặt chẽ kết hợp chấm dọc từng câu giúp giữ thang chuẩn ổn định, tăng độ tin cậy và tính công bằng."
      }
    ],
    "takeaway": "Mỗi phương pháp cần được dùng đúng thế mạnh và kiểm soát đúng nhược điểm: **hỏi – đáp** cần thời gian chờ và gợi mở; **tự luận** mạnh về lập luận, diễn đạt nhưng cần biểu điểm chặt và chấm dọc; **trắc nghiệm khách quan** mạnh về độ phủ và độ khách quan.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"
  },
  {
    "id": "COMM005-C2-TF-005",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tổ chuyên môn Khoa học tự nhiên tổ chức biên soạn đề kiểm tra định kì cuối học kì I theo quy trình sáu bước và áp dụng các đặc điểm chất lượng của đề kiểm tra lớp học:",
    "tasks": [
      {
        "label": "Thiết kế khung đề",
        "text": "Xác định mục tiêu, phạm vi nội dung, lựa chọn đề kết hợp trắc nghiệm khách quan và tự luận, sau đó xây dựng ma trận hai chiều và bản đặc tả chi tiết trước khi viết câu hỏi."
      },
      {
        "label": "Hướng dẫn chấm",
        "text": "Với phần trắc nghiệm quy định một đáp án đúng duy nhất; với câu tự luận mở xây dựng hướng dẫn chấm theo tiêu chí cho phép ghi nhận các cách lập luận hợp lí khác nhau."
      },
      {
        "label": "Rà soát trước khi thi",
        "text": "Mời một giáo viên cùng tổ phản biện chéo đề kiểm tra, ước lượng thời gian làm bài cho học sinh trung bình và thử nghiệm nhanh câu hỏi mới trước khi chốt đề chính thức."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về đặc điểm và quy trình thiết kế đề kiểm tra trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Việc thiết lập đầy đủ ma trận, bản đặc tả, đáp án và hướng dẫn chấm rõ ràng thể hiện đặc điểm tính chuẩn hoá tương đối của đề kiểm tra trong bối cảnh lớp học.",
        "explanation": "Đúng. Đề kiểm tra lớp học tuy chưa chuẩn hoá ở mức độ như kì thi diện rộng nhưng vẫn bảo đảm tính chuẩn hoá tương đối nhờ ma trận, bản đặc tả, đáp án và hướng dẫn chấm minh bạch."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Đối với câu hỏi tự luận mở, hướng dẫn chấm nên quy định bám chặt một bài trả lời mẫu duy nhất để tránh ghi nhận các cách giải thích hợp lí khác nhau của học sinh.",
        "explanation": "Sai. Hướng dẫn chấm cho câu hỏi tự luận hoặc nhiệm vụ mở cần mô tả tiêu chí rõ ràng nhưng phải cho phép ghi nhận các phương án lập luận hợp lí khác nhau, tránh chấm máy móc theo đáp án đóng.",
        "correction": "Hướng dẫn chấm câu tự luận mở cần bám tiêu chí rõ ràng và chấp nhận các cách trả lời hợp lí khác nhau.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Hoạt động phản biện đồng nghiệp, ước lượng thời gian làm bài và thử nghiệm nhỏ trước khi thi là các thao tác trọng tâm của bước rà soát, hoàn thiện và hiệu chỉnh đề kiểm tra.",
        "explanation": "Đúng. Bước 6 (rà soát, hoàn thiện và hiệu chỉnh) giúp phát hiện lỗi diễn đạt, độ khó bất hợp lí và kiểm tra tính khả thi về thời gian trước khi đưa đề vào sử dụng chính thức."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Vì đề kiểm tra kết hợp đã có ma trận phân bổ đúng tổng điểm nên giáo viên có thể bỏ qua khâu kiểm tra sự cân đối giữa độ khó câu hỏi với thời lượng làm bài của học sinh trung bình.",
        "explanation": "Sai. Tính hệ thống và tính khả thi của toàn đề đòi hỏi rà soát đồng thời cả độ bao quát ma trận, sự phân hoá độ khó lẫn thời lượng làm bài thực tế để học sinh có học lực trung bình hoàn thành được đề.",
        "correction": "Cần rà soát tính cân đối toàn đề bao gồm độ khó phân hoá, phân bố điểm tương xứng và tính khả thi về thời gian làm bài.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Một đề kiểm tra định kì đạt chất lượng cần bảo đảm **tính chuẩn hoá tương đối, tính hệ thống, tính phân hoá** và tuân thủ chặt quy trình **6 bước thiết kế** kèm phản biện, hiệu chỉnh trước khi sử dụng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.3.2 & 3.1.3.5"
  },
  {
    "id": "COMM005-C2-TF-006",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên **Khoa học tự nhiên lớp 8** lập kế hoạch lựa chọn giữa **quan sát có chủ đích (có cấu trúc)**, **quan sát ngẫu nhiên (phi cấu trúc)** và phương pháp khác cho 4 mục tiêu đánh giá trong học kì:",
    "tasks": [
      {
        "label": "Mục tiêu 1",
        "text": "*(Kĩ năng thao tác đo cường độ dòng điện bằng ampe kế)* Giáo viên sử dụng phương pháp quan sát có chủ đích kết hợp Bảng kiểm 7 bước thao tác an toàn và chính xác."
      },
      {
        "label": "Mục tiêu 2",
        "text": "*(Ghi nhận biểu hiện hứng thú, lúng túng hoặc phản ứng bất ngờ trong giờ thảo luận)* Giáo viên dùng quan sát ngẫu nhiên kết hợp sổ ghi chép các sự kiện thường nhật."
      },
      {
        "label": "Mục tiêu 3",
        "text": "*(Đánh giá thái độ và hành vi hợp tác nhóm xuyên suốt 3 tuần dự án)* Để tiết kiệm thời gian, giáo viên thay quan sát quá trình bằng 01 bài kiểm tra trắc nghiệm 10 câu cuối chủ đề về khái niệm làm việc nhóm."
      },
      {
        "label": "Mục tiêu 4",
        "text": "*(Kiểm soát chất lượng quan sát thực hành ở lớp 42 học sinh)* Giáo viên xác định trước tiêu chí quan sát cụ thể, phân nhóm luân phiên quan sát và ghi nhận ngay trong lúc hành vi diễn ra."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về vận dụng phương pháp quan sát và tính tương thích của phương pháp đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Mục tiêu 1, phương pháp quan sát có chủ đích chưa phù hợp vì phương pháp quan sát chủ yếu dùng để theo dõi thái độ, còn kĩ năng thao tác thí nghiệm cần đánh giá bằng bài kiểm tra viết.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Phương pháp quan sát có thế mạnh đặc biệt trong đánh giá trực tiếp cả kĩ năng thao tác thực hành (quy trình thí nghiệm, vận động) lẫn hành vi, thái độ biểu hiện trong quá trình hoạt động.",
        "correction": "Quan sát có chủ đích kèm bảng kiểm là phương pháp rất phù hợp để đánh giá trực tiếp kĩ năng thao tác đo cường độ dòng điện và quy tắc an toàn thí nghiệm.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Mục tiêu 2, quan sát ngẫu nhiên kết hợp sổ ghi chép các sự kiện thường nhật giúp giáo viên nắm bắt những biểu hiện tự nhiên, đột xuất mà các bảng tiêu chí thiết kế sẵn khó bao quát hết.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Quan sát phi cấu trúc (ngẫu nhiên) ghi nhận các tình huống nảy sinh tự nhiên qua sổ ghi chép các sự kiện thường nhật, bổ sung dữ liệu định tính chân thực cho việc theo dõi học sinh."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Giải pháp tổ chức ở Mục tiêu 4 giúp khắc phục hạn chế thường gặp của phương pháp quan sát tại lớp đông là dễ bỏ sót hành vi và suy diễn cảm tính sau khi tiết học kết thúc.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Xác định trước tiêu chí cụ thể, phân lượt quan sát theo nhóm và ghi chép ngay tại thời điểm quan sát giúp giảm tải cho giáo viên, đồng thời nâng cao tính khách quan và độ tin cậy của minh chứng."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Phương án thay thế ở Mục tiêu 3 là sự đánh đổi tối ưu cho lớp đông vì vừa nâng cao tính khả thi vừa giữ nguyên tính giá trị đo lường hành vi hợp tác thực tế của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Phương án này tăng tính khả thi (chấm nhanh) nhưng đánh mất tính giá trị đo lường: trả lời đúng lí thuyết về làm việc nhóm trên giấy không phản ánh hành vi hợp tác thực tế trong suốt 3 tuần dự án.",
        "correction": "Để giữ tính giá trị khi đánh giá hành vi hợp tác nhóm ở lớp đông, cần dùng quan sát quá trình theo thang đánh giá mô tả kết hợp tự đánh giá và đánh giá đồng đẳng, không thay bằng bài trắc nghiệm lí thuyết.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "**Phương pháp quan sát** (có chủ đích và ngẫu nhiên) là công cụ không thể thay thế cho **kĩ năng thao tác và hành vi hợp tác**; không nên đánh đổi tính giá trị đo lường lấy sự tiện lợi bằng bài kiểm tra lí thuyết trên giấy.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-007",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề *Bảo vệ nguồn nước địa phương* (Địa lí lớp 8), giáo viên áp dụng phương pháp đánh giá qua sản phẩm học tập bằng cách giao mỗi nhóm xây dựng một tờ rơi truyền thông kết hợp mô hình lọc nước đơn giản và thuyết minh trong 5 phút.",
    "tasks": [
      {
        "label": null,
        "text": "Sản phẩm yêu cầu huy động kiến thức về vòng tuần hoàn nước, kĩ năng thiết kế trực quan và năng lực hợp tác nhóm trong 2 tuần."
      },
      {
        "label": null,
        "text": "Trong quá trình thực hiện, giáo viên tổ chức một buổi kiểm tra tiến độ giữa chặng để góp ý bản phác thảo trước khi nhóm hoàn thiện sản phẩm."
      },
      {
        "label": null,
        "text": "Khi chấm sản phẩm cuối, giáo viên đánh giá dựa trên độ chính xác khoa học, tính khả thi của mô hình, hiệu quả truyền thông và phần trả lời câu hỏi thuyết minh."
      }
    ],
    "prompt": "Đánh giá tính Đúng hoặc Sai của các nhận định sau về phương pháp đánh giá qua sản phẩm học tập:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Tờ rơi truyền thông kết hợp mô hình lọc nước thực hiện trong 2 tuần thuộc nhóm sản phẩm học tập phức tạp vì đòi hỏi kết hợp nhiều kĩ năng và hợp tác nhóm.",
        "explanation": "Đúng. Sản phẩm học tập phức tạp đòi hỏi huy động nhiều nguồn thông tin, phối hợp kĩ năng phức hợp, cần nhiều thời gian xây dựng và thường thực hiện theo nhóm."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Việc kết hợp chấm sản phẩm hoàn thiện với phần thuyết minh và trả lời câu hỏi giúp giáo viên xác thực mức độ hiểu bài thực sự của từng thành viên, tránh tình trạng làm hộ.",
        "explanation": "Đúng. Hỏi đáp ngắn khi thuyết minh giúp kiểm chứng nguồn gốc sản phẩm và mức độ tham gia thực chất của từng học sinh, khắc phục hạn chế cố hữu của đánh giá qua sản phẩm làm ngoài lớp."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Buổi kiểm tra tiến độ giữa chặng để góp ý bản phác thảo là không cần thiết vì phương pháp đánh giá qua sản phẩm tập trung đánh giá kết quả đầu ra cuối cùng.",
        "explanation": "Sai. Đánh giá qua sản phẩm cần gắn với theo dõi quá trình tạo sản phẩm để kịp thời phát hiện sai sót kiến thức, tháo gỡ khó khăn và nâng cao chất lượng học tập.",
        "correction": "Theo dõi và góp ý bản phác thảo giữa chặng là khâu quan trọng giúp phát huy giá trị đánh giá vì sự tiến bộ của người học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Để bảo đảm tính khách quan cao cho sản phẩm mô hình và tờ rơi, giáo viên nên chuyển toàn bộ tiêu chí chấm sang bảng kiểm Có/Không thay vì dùng phiếu đánh giá theo tiêu chí (Rubric).",
        "explanation": "Sai. Bảng kiểm Có/Không chỉ xác nhận sản phẩm có đủ bộ phận hay không, không phân biệt được mức độ sâu sắc của giải thích khoa học hay chất lượng truyền thông; Rubric phân mức mới phù hợp nhất cho sản phẩm phức tạp.",
        "correction": "Với sản phẩm học tập phức tạp, nên dùng Rubric để phân bậc chất lượng từng tiêu chí, có thể kết hợp bảng kiểm ở khâu rà soát đủ thành phần.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Đánh giá qua **sản phẩm học tập phức tạp** phát huy hiệu quả cao nhất khi kết hợp theo dõi quá trình giữa chặng, đối thoại thuyết minh xác thực và chấm bằng Rubric công khai.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 2.2.4"
  },
  {
    "id": "COMM005-C3-TF-003",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi lập kế hoạch đánh giá cho chủ đề **Da và điều hoà thân nhiệt ở người** (Khoa học tự nhiên lớp 8), giáo viên xây dựng bản kế hoạch theo quy trình bốn bước gồm các hoạt động sau:",
    "tasks": [
      {
        "label": "Bước 1",
        "text": "Liệt kê đầy đủ các yêu cầu cần đạt của chủ đề, tách thành các đơn vị quan sát, đo được và phân loại theo ba thành phần năng lực khoa học tự nhiên cùng các năng lực chung."
      },
      {
        "label": "Bước 2",
        "text": "Dự kiến phương pháp và công cụ đánh giá tương thích cho từng yêu cầu cần đạt: viết hoặc vấn đáp với câu hỏi cho yêu cầu \"nêu được\"; quan sát với bảng kiểm cho yêu cầu \"thực hành đo thân nhiệt\"; đánh giá sản phẩm với Rubric cho dự án tìm hiểu bệnh về da."
      },
      {
        "label": "Bước 3",
        "text": "Dồn toàn bộ hoạt động đánh giá các yêu cầu cần đạt của chủ đề vào một bài kiểm tra viết duy nhất ở tiết cuối cùng để dễ tổng hợp điểm."
      },
      {
        "label": "Bước 4",
        "text": "Tổng hợp thành bảng kế hoạch gồm các cột năng lực, yêu cầu cần đạt, phương pháp, công cụ, thời điểm và rà soát theo năm tiêu chí chất lượng."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình lập kế hoạch đánh giá chủ đề trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Việc liệt kê và phân loại yêu cầu cần đạt theo từng thành phần năng lực và phẩm chất ở Bước 1 giúp tạo danh mục đầy đủ những gì cần đánh giá, tránh bỏ sót năng lực cốt lõi.",
        "explanation": "Đúng. Bước 1 trong lập kế hoạch đánh giá chủ đề tạo ra danh mục toàn diện các yêu cầu cần đạt gắn với từng năng lực thành phần và phẩm chất để bảo đảm tính bao phủ."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Cách chọn phương pháp và công cụ ở Bước 2 bảo đảm tính tương thích vì dựa trực tiếp vào động từ chỉ mức độ và bản chất của từng yêu cầu cần đạt.",
        "explanation": "Đúng. Các yêu cầu thiên về nhận thức (\"nêu được\") tương thích viết/vấn đáp với câu hỏi; kĩ năng thao tác (\"thực hành đo\") tương thích quan sát với bảng kiểm; sản phẩm dự án tương thích đánh giá sản phẩm với Rubric."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Phương án dồn toàn bộ hoạt động đánh giá vào tiết cuối cùng ở Bước 3 phù hợp với yêu cầu gắn kết với tiến trình dạy học và giúp cân đối giữa đánh giá thường xuyên với đánh giá định kì.",
        "explanation": "Sai. Bố trí thời điểm ở Bước 3 đòi hỏi phân bố đánh giá dọc theo tiến trình đầu – trong – cuối chủ đề, cân đối đánh giá thường xuyên với đánh giá định kì và đa dạng hóa chủ thể tham gia; dồn hết vào tiết cuối làm mất phản hồi quá trình.",
        "correction": "Cần phân bố phần lớn các hoạt động đánh giá thường xuyên ngay trong khi học chủ đề và bố trí đánh giá vận dụng, sản phẩm ở cuối chủ đề.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ở Bước 4, nếu giáo viên rà soát lại toàn bộ bảng kế hoạch theo năm tiêu chí (bao phủ, giá trị, đa dạng, khả thi, gắn kết tiến trình) thì sẽ phát hiện ngay lỗi bất hợp lí của Bước 3 để kịp thời điều chỉnh.",
        "explanation": "Đúng. Tiêu chí \"sự gắn kết với tiến trình dạy học\" và \"tính khả thi\" trong Bước 4 sẽ chỉ ra ngay việc dồn toàn bộ đánh giá vào tiết cuối là mất cân đối, không kịp phản hồi và quá tải về thời lượng."
      }
    ],
    "takeaway": "Lập kế hoạch đánh giá chủ đề tuân theo bốn bước: **liệt kê và phân loại yêu cầu cần đạt**, **dự kiến phương pháp – công cụ tương thích**, **bố trí thời điểm – hình thức dọc tiến trình** và **tổng hợp, rà soát theo năm tiêu chí**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.2.1 & 3.2.2"
  },
  {
    "id": "COMM005-C3-TF-004",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong môn Giáo dục thể chất và Hoạt động trải nghiệm, hai giáo viên thiết kế thang đánh giá để theo dõi kĩ năng thực hành và mức độ hợp tác của học sinh theo các hình thức khác nhau:",
    "tasks": [
      {
        "label": "Giáo viên A",
        "text": "Dùng thang đánh giá dạng số từ 1 đến 5 (1 = Chưa làm được; 2 = Còn lúng túng; 3 = Biết làm nhưng còn sai sót; 4 = Làm đúng; 5 = Làm đúng và thành thạo)."
      },
      {
        "label": "Giáo viên B",
        "text": "Dùng thang đánh giá dạng đồ thị biểu diễn các mức trên một đoạn thẳng liên tục có vạch mốc, cho phép đánh dấu cả những vị trí trung gian giữa hai mức."
      },
      {
        "label": "Góp ý đồng nghiệp",
        "text": "Đề xuất nên mở rộng cả hai thang lên 12 mức độ chi tiết để tăng tối đa độ chính xác của phép đo."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc và thiết kế thang đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "nhan-biet",
        "answer": true,
        "text": "Thang đánh giá dạng đồ thị của Giáo viên B có ưu điểm nổi bật là cho phép người đánh giá đánh dấu cả vị trí trung gian nằm giữa hai mốc kế tiếp.",
        "explanation": "Đúng. Khác với thang dạng số rời rạc, thang dạng đồ thị đặt các mức trên đoạn thẳng liên tục nên có thể biểu thị các trạng thái nằm giữa hai mức."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Góp ý mở rộng thang đánh giá lên 12 mức độ là phương án tốt vì càng nhiều mức độ thì người đánh giá càng dễ phân biệt rạch ròi và đạt độ tin cậy cao hơn.",
        "explanation": "Sai. Không nên thiết kế quá nhiều mức độ vì người đánh giá rất khó phân biệt rạch ròi ranh giới giữa các mức liền kề, làm giảm độ tin cậy và tính khả thi; thông thường nên dùng khoảng 3 đến 5 mức.",
        "correction": "Nên giữ số lượng mức độ hợp lí (thường từ 3 đến 5 mức) để bảo đảm ranh giới rõ ràng và độ tin cậy khi đánh giá.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Trong quy trình 4 bước thiết kế thang đánh giá, giáo viên cần xác định các tiêu chí hành vi quan trọng trước rồi mới chọn hình thức thang, số lượng mức độ và viết mô tả từng mức.",
        "explanation": "Đúng. Bốn bước thiết kế thang đánh giá theo đúng trình tự là: (1) Xác định tiêu chí; (2) Chọn hình thức thang (số, đồ thị, mô tả); (3) Xác định số mức độ; (4) Giải thích, mô tả rõ ràng từng mức."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nếu cần cung cấp thông tin phản hồi chi tiết hơn về biểu hiện chất lượng ở từng tiêu chí phức hợp cho học sinh tự điều chỉnh, giáo viên có thể phát triển thang đánh giá lên thành thang dạng mô tả hoặc Phiếu đánh giá theo tiêu chí (Rubric).",
        "explanation": "Đúng. Khi cần giải thích cụ thể vì sao học sinh ở mức nào và cần cải thiện điều gì, thang mô tả chi tiết hoặc Rubric sẽ mang lại thông tin phản hồi sâu hơn thang số đơn giản."
      }
    ],
    "takeaway": "Lựa chọn đúng hình thức **thang đánh giá** (số, đồ thị, mô tả) với **3–5 mức độ rõ ràng** theo quy trình 4 bước giúp bảo đảm độ tin cậy và khả năng phân biệt trong thực tiễn lớp học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Mục 3.1.5"
  },
  {
    "id": "COMM005-VDC-TF-001",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "khai-niem",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tháng đầu năm học ở một trường trung học cơ sở diễn ra bốn việc thực tế liên quan đến kiểm tra, đo lường và đánh giá học sinh:",
    "tasks": [
      {
        "label": "Việc 1",
        "text": "Giáo viên Địa lí thu phiếu khảo sát kiến thức nền của học sinh lớp 6 rồi xếp vào tủ lưu trữ, chưa chấm, chưa phân tích hay đưa ra nhận xét nào."
      },
      {
        "label": "Việc 2",
        "text": "Giáo viên Ngữ văn chấm bài viết nghị luận đạt 7,5 điểm; giáo viên Vật lí dùng thước đo chiều dài bàn thí nghiệm đạt 120,0 cm."
      },
      {
        "label": "Việc 3",
        "text": "Giáo viên Tiếng Anh phát một đề trắc nghiệm 10 câu từ vựng; đồng nghiệp cho rằng ngay khi phát đề thì quá trình đánh giá đã tự động hoàn tất."
      },
      {
        "label": "Việc 4",
        "text": "Giáo viên Toán ghi nhận lỗi giải phương trình qua phiếu học tập để điều chỉnh ví dụ giảng tiết sau mà không cho điểm hay xếp thứ hạng học sinh."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất bốn khái niệm cơ bản:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Việc thu phiếu rồi lưu tủ ở trường hợp 1 đã thực hiện khâu kiểm tra nhưng chưa hình thành trọn vẹn một quá trình đánh giá.",
        "explanation": "Đúng. Theo mục 1.1.1.2, thực tế có thể tiến hành thu thập thông tin (kiểm tra) nhưng không đánh giá. Đánh giá (1.1.1.1) đòi hỏi phân tích, diễn giải dữ liệu, rút nhận định và ra quyết định."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Con số 7,5 điểm ở môn Ngữ văn khó ổn định như phép đo 120,0 cm vì đối tượng giáo dục là con người chịu chi phối tâm lí.",
        "explanation": "Đúng. Theo mục 1.1.1.3, đối tượng đo lường trong giáo dục là con người có ý thức, bị tác động bởi cảm xúc và hoàn cảnh nên khó đo trực tiếp, chính xác như đại lượng vật lí tự nhiên."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Ý kiến của đồng nghiệp ở trường hợp 3 hợp lí vì tờ đề 10 câu đã tự thân bao gồm khâu diễn giải và ra quyết định sư phạm.",
        "explanation": "Sai. Tờ đề 10 câu từ vựng là trắc nghiệm (phép thử thu thập dữ liệu — 1.1.1.4). Bản thân công cụ phép thử không tự chứa khâu phân tích, phán đoán giá trị và ra quyết định của đánh giá (1.1.1.1).",
        "correction": "Đề trắc nghiệm 10 câu mới chỉ là phép thử thu thập thông tin; đánh giá chỉ hoàn tất khi có phân tích, phán đoán giá trị và quyết định sư phạm.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Cách làm ở trường hợp 4 chưa phải đánh giá vì hoạt động này thiếu khâu gán điểm số và xếp thứ hạng giữa các học sinh.",
        "explanation": "Sai. Theo mục 1.1.1.1 và 1.1.3.2–1.1.3.3, đánh giá có thể nhằm điều chỉnh dạy học và hỗ trợ người học kịp thời mà không bắt buộc lượng hóa bằng điểm số hay xếp thứ hạng.",
        "correction": "Việc 4 vẫn là đánh giá trọn vẹn vì có thu thập thông tin, phân tích lỗi và ra quyết định điều chỉnh ví dụ giảng ở tiết sau.",
        "misconceptionTag": "scope-confusion"
      }
    ],
    "takeaway": "Kiểm tra và trắc nghiệm chỉ dừng ở thu thập thông tin; **đánh giá** đòi hỏi diễn giải dữ liệu và ra quyết định sư phạm, không đồng nghĩa với việc phải cho điểm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.1.1–1.1.1.4 & 1.1.3.2–1.1.3.3"
  },
  {
    "id": "COMM005-VDC-TF-002",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "vai-tro-chuc-nang",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong năm học, một trường trung học phổ thông tổ chức ba đợt kiểm tra viết trên giấy với ba mục đích sử dụng kết quả khác nhau:",
    "tasks": [
      {
        "label": "Đợt A",
        "text": "Trước khi dạy chương Hàm số bậc hai (Toán 10), giáo viên phát phiếu 10 phút kiểm tra kĩ năng giải phương trình bậc nhất để phân nhóm hỗ trợ đầu chương."
      },
      {
        "label": "Đợt B",
        "text": "Cuối học kì, học sinh làm bài kiểm tra nhằm xác định các em có đạt ngưỡng yêu cầu tối thiểu để công nhận hoàn thành môn học hay không."
      },
      {
        "label": "Đợt C",
        "text": "Nhà trường tổ chức kì thi chọn 10 học sinh vào đội tuyển học sinh giỏi cấp tỉnh dựa trên thứ hạng từ cao xuống thấp của 80 thí sinh."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về loại hình và chức năng đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Đợt A thuộc đánh giá quá trình vì diễn ra ngay trong lớp học nhằm hỗ trợ học sinh trước khi hoàn thành chương học mới.",
        "explanation": "Sai. Theo mục 1.2.1.3.a và 1.1.3.1, kiểm tra trước khi bắt đầu dạy chương mới để phát hiện lỗ hổng nền và lập kế hoạch hỗ trợ thuộc đánh giá chẩn đoán, không phải đánh giá quá trình.",
        "correction": "Đợt A thuộc đánh giá chẩn đoán vì được tiến hành trước khi dạy chương mới để xác định trình độ nền.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Cả Đợt B và Đợt C đều đặt trọng tâm vào việc xác định học sinh có vượt qua ngưỡng trình độ tối thiểu quy định chung.",
        "explanation": "Sai. Theo mục 1.1.3.4, chức năng xác nhận có hai nhánh: Đợt B đối chiếu ngưỡng tối thiểu để công nhận hoàn thành, còn Đợt C chú trọng so sánh thứ hạng giữa các thí sinh để tuyển chọn 10 em đứng đầu.",
        "correction": "Chỉ Đợt B đặt trọng tâm vào ngưỡng tối thiểu; Đợt C đặt trọng tâm vào đối chiếu tương đối giữa các thí sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Phân nhóm hỗ trợ ở Đợt A phản ánh nhu cầu học tập tại thời điểm đó chứ không dùng để dán nhãn cố định năng lực học sinh.",
        "explanation": "Đúng. Theo mục 1.3.6, phân nhóm theo kết quả đánh giá không nhằm dán nhãn cố định mà phục vụ xác định nhu cầu hỗ trợ tại từng thời điểm và nội dung cụ thể."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Xét về tác động tâm lí xã hội, Đợt C tạo áp lực cạnh tranh cao hơn Đợt B do đối chiếu thứ hạng giữa các thí sinh.",
        "explanation": "Đúng. Giáo trình (1.1.3.4) chỉ rõ yếu tố đối chiếu giữa các học sinh với nhau trong các kì thi phân loại, tuyển chọn tạo ra sự cạnh tranh và áp lực lớn hơn so với xét đạt ngưỡng tối thiểu."
      }
    ],
    "takeaway": "Chức năng xác nhận có **hai nhánh khác bản chất**: đối chiếu ngưỡng tối thiểu (công nhận đạt) và đối chiếu thứ hạng tương đối (phân loại, tuyển chọn).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.3.1, 1.1.3.4, 1.2.1.3 & 1.3.6"
  },
  {
    "id": "COMM005-VDC-TF-003",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong môn Sinh học lớp 10 (chủ đề **Phân bào**), giáo viên soạn sẵn một bảng tiêu chí cho bài thuyết trình, sau đó tổ chức ba bước nối tiếp:",
    "tasks": [
      {
        "label": "Bước 1",
        "text": "Giáo viên quan sát buổi tập dượt, ghi nhận những điểm lớp còn nhầm giữa nguyên phân và giảm phân để điều chỉnh sơ đồ giảng ở tiết sau."
      },
      {
        "label": "Bước 2",
        "text": "Học sinh dùng bảng tiêu chí của giáo viên để góp ý bài nhóm bạn, rồi tự đối chiếu bài nhóm mình và viết hai mục tiêu cần sửa trước khi báo cáo."
      },
      {
        "label": "Bước 3",
        "text": "Thấy một số học sinh góp ý bạn còn cảm tính, giáo viên hướng dẫn cách viện dẫn tiêu chí cụ thể và phản hồi lại cách tự đánh giá của các em."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các triết lí đánh giá trong tình huống:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Bước 2 vẫn thuộc đánh giá vì học tập bởi bảng tiêu chí đã được giáo viên thiết kế sẵn chứ không phải học sinh lập ra.",
        "explanation": "Sai. Theo mục 1.4.1.3, trong đánh giá như là hoạt động học tập, tiêu chí có thể do giáo viên chuẩn bị hướng dẫn. Ranh giới quyết định là học sinh trực tiếp tự giám sát, góp ý đồng đẳng và lập mục tiêu sửa bài.",
        "correction": "Bước 2 thuộc đánh giá như là hoạt động học tập vì học sinh là chủ thể trực tiếp sử dụng tiêu chí để tự điều chỉnh việc học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ranh giới cốt lõi phân biệt hai triết lí ở Bước 1 và Bước 2 nằm ở chủ thể trực tiếp sử dụng tiêu chí điều chỉnh việc học.",
        "explanation": "Đúng. Bước 1 giáo viên giữ vai trò chủ đạo phân tích lỗi để điều chỉnh sơ đồ giảng (đánh giá vì học tập — 1.4.1.2); Bước 2 học sinh giữ vai trò chủ đạo tự đối chiếu tiêu chí và lập mục tiêu cải thiện (đánh giá như là hoạt động học tập — 1.4.1.3)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Sự hướng dẫn của giáo viên ở Bước 3 là điều kiện cần để hoạt động đánh giá như là hoạt động học tập bớt cảm tính.",
        "explanation": "Đúng. Mục 1.4.1.3 và 1.2.1.1.b nhấn mạnh giáo viên vẫn giữ vai trò chuẩn bị hướng dẫn, điều phối, giám sát và phản hồi kịp thời để khắc phục cảm tính khi học sinh đánh giá đồng đẳng."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Trong đánh giá vì sự tiến bộ của người học, giáo viên thực hiện đánh giá còn phụ huynh và học sinh đứng ngoài tiến trình này.",
        "explanation": "Sai. Theo mục 1.4.1.2, trong đánh giá vì sự tiến bộ của người học, giáo viên giữ vai trò chủ đạo nhưng cha mẹ học sinh và học sinh vẫn được tham gia dưới sự hướng dẫn của giáo viên.",
        "correction": "Cha mẹ học sinh và học sinh vẫn tham gia vào đánh giá vì sự tiến bộ của người học dưới sự hướng dẫn của giáo viên.",
        "misconceptionTag": "subject-confusion"
      }
    ],
    "takeaway": "Phân biệt **đánh giá vì học tập** và **đánh giá như là hoạt động học tập** dựa vào **chủ thể trực tiếp giám sát và điều chỉnh việc học**, không dựa vào ai soạn sẵn bảng tiêu chí.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.1.a–b & 1.4.1.2–1.4.1.3"
  },
  {
    "id": "COMM005-VDC-TF-004",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "nguyen-tac",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong một dự án môn Lịch sử lớp 12 về giải pháp bảo tồn di tích địa phương, giáo viên cân nhắc hai phương án nhằm bảo đảm tính công bằng khi chấm điểm:",
    "tasks": [
      {
        "label": "Phương án 1",
        "text": "Yêu cầu cả lớp làm một bài viết cá nhân 45 phút trên giấy với đề đóng để mọi học sinh có điều kiện làm bài giống nhau."
      },
      {
        "label": "Phương án 2",
        "text": "Cho học sinh chọn một trong ba định dạng sản phẩm (bài báo tường, bản tin phát thanh, tờ rơi tuyên truyền) gửi câu lạc bộ địa phương, chấm chung một phiếu tiêu chí công khai (dự thảo dành 35% điểm cho kĩ thuật quay dựng hoặc in ấn)."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về hai phương án đánh giá trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Phương án 1 giữ đồng nhất điều kiện thi nhưng có nguy cơ đánh đổi tính giá trị và tính xác thực của nhiệm vụ bảo tồn.",
        "explanation": "Đúng. Đồng nhất bài viết 45 phút dễ chấm nhưng khó đo năng lực vận dụng giải quyết vấn đề thực tế như bản chất đánh giá thực (1.5.3.2, 1.2.2.1)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Cho phép chọn ba định dạng sản phẩm cùng chấm theo một chuẩn năng lực thống nhất ở Phương án 2 phù hợp tinh thần công bằng.",
        "explanation": "Đúng. Theo mục 1.2.2.3, 1.5.2 và 2.1.1.7.e, công bằng không đòi hỏi một định dạng cứng nhắc mà tạo cơ hội thể hiện năng lực theo thế mạnh trên cùng chuẩn yêu cầu cần đạt."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dự thảo phân bổ 35% điểm cho kĩ thuật quay dựng và in ấn ở Phương án 2 giúp cân bằng công bằng giữa ba định dạng sản phẩm.",
        "explanation": "Sai. Kĩ thuật quay dựng/in ấn không phải năng lực Lịch sử cốt lõi (1.2.2.1, 3.1.6.3 Bước 2), tạo chênh lệch giữa các định dạng và chịu chi phối bởi điều kiện thiết bị, kinh tế gia đình (1.2.2.3, 3.1.7.6).",
        "correction": "Nên giảm hoặc bỏ trọng số kĩ thuật trang trí/thiết bị để tránh gây bất bình đẳng và lệch mục tiêu môn Lịch sử.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Chuyển trọng số 35% sang độ tin cậy tư liệu và sức thuyết phục lập luận giúp Phương án 2 cân bằng tốt công bằng với giá trị.",
        "explanation": "Đúng. Đặt trọng số chính vào độ tin cậy tư liệu lịch sử và lập luận đề xuất bảo tồn giúp ba định dạng khác nhau cùng quy chiếu công bằng về mục tiêu môn học (3.1.6.2–3.1.6.3)."
      }
    ],
    "takeaway": "Công bằng trong đánh giá năng lực **không đồng nhất với ép cùng một định dạng thi**; tiêu chí trọng tâm phải neo vào năng lực môn học thay vì thiết bị hay hình thức.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — mục 1.2.2.1–1.2.2.3, 1.5.2, 1.5.3.2, 2.1.1.7.e, 3.1.6.2–3.1.6.3 & 3.1.7.6"
  },
  {
    "id": "COMM005-VDC-TF-005",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Xử lí nước cứng sinh hoạt vùng đá vôi** (môn Hóa học lớp 11), tổ chuyên môn thiết kế hai nhiệm vụ đánh giá sau:",
    "tasks": [
      {
        "label": "Nhiệm vụ 1",
        "text": "Bài toán hỗn hợp gồm 6 ý tính toán nồng độ ion và kết tủa liên tiếp dựa trên số liệu giả định sách giáo khoa (thử nghiệm chỉ 12% học sinh lớp chuyên đạt từ 8/10 điểm)."
      },
      {
        "label": "Nhiệm vụ 2",
        "text": "Dựa trên mẫu số liệu độ cứng nước giếng và chi phí vật liệu tại một xã miền núi, học sinh vận dụng Hóa học, Địa lí và Sinh học để đề xuất phương án làm mềm nước kèm phân tích ưu, nhược điểm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất hai nhiệm vụ:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Dù chỉ 12% học sinh đạt điểm cao, Nhiệm vụ 1 về bản chất vẫn nghiêng về đánh giá kiến thức, kĩ năng trong bối cảnh hàn lâm.",
        "explanation": "Đúng. Theo Bảng 1.3 (1.5.1.1), bài toán áp dụng công thức trong ngữ cảnh giả định đơn môn Hóa học, dù độ khó tính toán cao, vẫn mang logic đánh giá kiến thức và kĩ năng."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Tỉ lệ đạt điểm cao thấp ở Nhiệm vụ 1 chứng tỏ nhiệm vụ này đã chuyển sang đo năng lực giải quyết vấn đề thực tiễn bậc cao.",
        "explanation": "Sai. Tỉ lệ điểm thấp chỉ phản ánh độ khó kĩ thuật tính toán chứ không biến một bài toán giả định đơn môn thành nhiệm vụ đánh giá năng lực gắn với bối cảnh thực tiễn (1.5.1.1, 1.5.3.1, 3.1.2.4).",
        "correction": "Độ khó tính toán cao không tự chuyển một bài toán hàn lâm thành nhiệm vụ đánh giá năng lực.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Nhiệm vụ 2 thể hiện đặc trưng tích hợp liên môn và bối cảnh thực tế của đánh giá năng lực, phân biệt rõ với bài toán đơn môn.",
        "explanation": "Đúng. Kết nối Hóa học (ion, làm mềm nước), Địa lí (địa hình đá vôi) và Sinh học (sức khỏe người dùng) giải quyết vấn đề địa phương thể hiện đúng đặc trưng đánh giá năng lực (1.5.1.1 Bảng 1.3, 1.5.3.1)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Khi chấm Nhiệm vụ 2, thang đo phù hợp nên phản ánh bậc phát triển năng lực thay vì cộng dồn số lượng ý tính toán rời rạc.",
        "explanation": "Đúng. Theo mục 1.5.1.1 và 1.5.3.3, đánh giá kiến thức – kĩ năng quy chiếu theo số lượng câu/ý đúng, còn đánh giá năng lực xác định theo độ khó nhiệm vụ và bậc phát triển năng lực."
      }
    ],
    "takeaway": "Không đánh đồng **câu tính toán khó** với **đánh giá năng lực**; cốt lõi nằm ở bối cảnh thực tiễn, tính tích hợp liên môn và thang đo theo bậc phát triển.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.3, 1.5.1.1 (Bảng 1.3), 1.5.3.1, 1.5.3.3 & Chương 3, mục 3.1.2.4"
  },
  {
    "id": "COMM005-VDC-TF-006",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I, giáo viên chủ nhiệm lớp 9 tổng hợp các nguồn minh chứng để đánh giá phẩm chất **Trung thực** đối với học sinh H:",
    "tasks": [
      {
        "label": "Trong lớp học",
        "text": "Qua các bài kiểm tra suốt 4 tháng, H tự làm bài nghiêm túc và chủ động báo lại ngay khi bạn chấm cộng nhầm điểm."
      },
      {
        "label": "Bài xử lí tình huống",
        "text": "Trong bài viết giả định \"Nếu vô tình dùng tài liệu mạng trong báo cáo nhóm, em sẽ trích dẫn thế nào?\", H trình bày mạch lạc trách nhiệm minh bạch nguồn."
      },
      {
        "label": "Ngoài trường học",
        "text": "Phản hồi từ thư viện cộng đồng và gia đình ghi nhận H hai lần che giấu việc làm rách sách mượn và đổ lỗi cho người khác khi làm hỏng đồ dùng chung."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cách diễn giải minh chứng phẩm chất:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Minh chứng nhất quán trong 4 tháng thi cử tại lớp đủ chứng minh phẩm chất trung thực đã ổn định vững chắc ở H trong mọi bối cảnh.",
        "explanation": "Sai. Theo mục 1.5.3.1, phẩm chất lệ thuộc vào bối cảnh: học sinh có thể trung thực trong thi cử học đường nhưng chưa nhất quán ngoài cộng đồng hay gia đình.",
        "correction": "Kết quả thi cử tại lớp chỉ xác nhận biểu hiện trung thực trong bối cảnh đó, chưa đủ suy rộng sang mọi bối cảnh.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Bài viết xử lí tình huống giả định giúp xác nhận trực tiếp hành vi trung thực thực tế của H thay vì chỉ đo nhận thức giá trị.",
        "explanation": "Sai. Theo mục 1.5.5.2.c, tình huống đạo đức giả định đo nhận thức giá trị đạo đức trước khi chuyển hóa thành hành vi, không xác nhận trực tiếp hành vi ngoài đời (1.5.1.2).",
        "correction": "Bài tình huống giả định chủ yếu đánh giá nhận thức giá trị đạo đức chứ chưa xác nhận hành vi thực tế.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Thông tin từ thư viện cộng đồng và gia đình mang tính tham khảo bên ngoài nên đứng ngoài nguồn minh chứng đánh giá thường xuyên.",
        "explanation": "Sai. Theo mục 2.1.1.5 và 1.5.5.2.a, cha mẹ và cộng đồng là các nguồn phối hợp quan trọng giúp kiểm chứng sự nhất quán của phẩm chất ngoài lớp học.",
        "correction": "Gia đình và cộng đồng là nguồn minh chứng hợp lệ, bổ trợ theo nguyên tắc đa nguồn.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Sự mâu thuẫn giữa các nguồn dữ liệu minh họa tính lệ thuộc bối cảnh, đòi hỏi kết luận đánh giá dựa trên đa nguồn, đa thời điểm.",
        "explanation": "Đúng. Đối lập giữa thi cử tại lớp và sinh hoạt ở thư viện/gia đình minh họa đúng yêu cầu nguyên tắc \"Đa nguồn – Đa thời điểm\" (1.5.5.2.a) và đặc tính lệ thuộc bối cảnh (1.5.3.1)."
      }
    ],
    "takeaway": "Phẩm chất **lệ thuộc bối cảnh** và không thể suy ra trực tiếp từ câu trả lời giả định; đánh giá cần phối hợp **đa nguồn – đa thời điểm** gồm cả gia đình, cộng đồng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.5.1.2, 1.5.3.1, 1.5.5.2.a & c; Chương 2, mục 2.1.1.5"
  },
  {
    "id": "COMM005-VDC-TF-007",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "loai-hinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong năm học, một trường trung học phổ thông đồng thời triển khai ba hoạt động đánh giá ở ba cấp độ khác nhau:",
    "tasks": [
      {
        "label": "Hoạt động 1",
        "text": "Trong từng bài học, giáo viên sử dụng câu hỏi nhanh và phiếu học tập để điều chỉnh cách dạy và kiểm tra mức độ đạt mục tiêu bài học."
      },
      {
        "label": "Hoạt động 2",
        "text": "Ban giám hiệu chủ trì cùng các tổ chuyên môn kiểm tra chung toàn khối và rà soát mức độ phù hợp của kế hoạch giáo dục nhà trường."
      },
      {
        "label": "Hoạt động 3",
        "text": "Cơ quan quản lí giáo dục triển khai bộ công cụ chuẩn hóa trên diện rộng cấp quốc gia để so sánh kết quả và hoạch định chính sách."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phạm vi và đối tượng đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Hoạt động 1 ưu tiên công cụ linh hoạt gắn bài học hơn là công cụ trắc nghiệm chuẩn hóa thiết kế cho khảo sát quy mô lớn.",
        "explanation": "Đúng. Theo mục 1.2.1.4.a, đánh giá trên lớp học cần công cụ đơn giản, thiết thực, đa dạng gắn tiến trình học tập chứ không dùng các bài trắc nghiệm chuẩn hóa quy mô lớn."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Hoạt động 2 và Hoạt động 3 đều thuộc cùng phạm vi đánh giá diện rộng vì có sự tham gia của nhiều lớp học cùng lúc.",
        "explanation": "Sai. Theo mục 1.2.1.4.b–c, Hoạt động 2 diễn ra trong phạm vi một trường học do ban giám hiệu chủ trì (đánh giá dựa vào nhà trường), còn Hoạt động 3 thuộc đánh giá diện rộng.",
        "correction": "Hoạt động 2 là đánh giá dựa vào nhà trường; chỉ Hoạt động 3 thuộc phạm vi đánh giá diện rộng.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dựa vào đối tượng đánh giá, dữ liệu điểm học sinh ở Hoạt động 3 dùng để đánh giá trực tiếp năng lực hành nghề của từng giáo viên.",
        "explanation": "Sai. Theo mục 1.2.1.2, đối tượng đánh giá gồm bốn nhóm khác nhau (người học, giáo viên, chương trình, cơ sở giáo dục). Dữ liệu diện rộng phục vụ hoạch định chính sách và đánh giá hệ thống, không quy kết trực tiếp từng giáo viên.",
        "correction": "Cần tách biệt 4 đối tượng đánh giá; dữ liệu học sinh diện rộng không thay thế đánh giá chuyên môn của từng giáo viên.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Khi ban giám hiệu rà soát kế hoạch giáo dục ở Hoạt động 2, đối tượng đánh giá đã mở rộng từ người học sang chương trình.",
        "explanation": "Đúng. Mục 1.2.1.2 chỉ rõ đối tượng đánh giá không giới hạn ở người học mà còn gồm chương trình giáo dục, giáo viên và cơ sở giáo dục."
      }
    ],
    "takeaway": "Cần phân biệt rạch ròi **3 phạm vi** (lớp học, nhà trường, diện rộng) và **4 đối tượng đánh giá** (người học, giáo viên, chương trình, cơ sở giáo dục) để tránh dùng sai dữ liệu.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.2 & 1.2.1.4"
  },
  {
    "id": "COMM005-VDC-TF-008",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "nguyen-tac",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Sóng cơ và giao thoa sóng** (Vật lí lớp 11, thời lượng 6 tiết, sĩ số 42 học sinh), giáo viên dự kiến áp dụng đồng thời bốn minh chứng bắt buộc để bảo đảm tính toàn diện: (1) phiếu trắc nghiệm đầu mỗi tiết, (2) bảng kiểm thao tác thực hành cá nhân cho cả 42 em, (3) báo cáo dự án viết tay, và (4) nhật kí phản tư từng tuần. Do quá tải, giáo viên phải mất ba tuần sau khi kết thúc chủ đề mới trả lại nhận xét cho học sinh.",
    "tasks": [
      {
        "label": "Hệ quả 1",
        "text": "Số lượng công cụ dày đặc vượt thời lượng 6 tiết nên khâu thu thập thao tác cá nhân phải rút ngắn thành quan sát lướt."
      },
      {
        "label": "Hệ quả 2",
        "text": "Học sinh chỉ nhận được phản hồi chi tiết khi lớp đã chuyển sang chương tiếp theo và hoàn tất bài kiểm tra giữa kì."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về sự xung đột giữa các nguyên tắc đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Tình huống cho thấy việc tăng số lượng công cụ quá mức có thể tạo xung đột giữa nguyên tắc toàn diện với tính hiệu quả, khả thi.",
        "explanation": "Đúng. Theo mục 1.2.2.4 và 3.2.1, toàn diện đòi hỏi bao quát đủ khía cạnh mục tiêu bằng công cụ phối hợp hợp lí, nhưng phải cân đối tính khả thi về thời lượng, sĩ số và thiết bị."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Miễn sao giáo viên thu đủ bốn loại minh chứng đã định trước thì kế hoạch vẫn bảo đảm đầy đủ nguyên tắc thường xuyên và có hệ thống.",
        "explanation": "Sai. Theo mục 1.2.2.5, tính thường xuyên đòi hỏi nắm bắt kịp thời khó khăn để điều chỉnh dạy và học ngay trong quá trình; thu nhiều minh chứng nhưng xử lí dồn ứ không giúp điều chỉnh kịp thời.",
        "correction": "Thu đủ minh chứng nhưng trả phản hồi trễ ba tuần sẽ đánh mất giá trị điều chỉnh của tính thường xuyên.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Phản hồi gửi sau ba tuần khi đã sang chương mới vẫn giữ trọn vẹn tác động hỗ trợ tiến bộ của nguyên tắc phát triển.",
        "explanation": "Sai. Phản hồi quá trễ khiến học sinh không còn cơ hội sửa sai ngay trong chủ đề đang học, làm suy giảm ý nghĩa hỗ trợ và phát triển năng lực (1.2.2.5, 1.2.2.6).",
        "correction": "Phản hồi chỉ thúc đẩy phát triển hiệu quả khi được cung cấp kịp thời lúc học sinh còn cơ hội điều chỉnh nhiệm vụ.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Giải pháp phù hợp cho sĩ số 42 học sinh là cắt giảm khâu đánh giá thực hành để tập trung vào một bài kiểm tra viết.",
        "explanation": "Sai. Loại bỏ đánh giá thực hành sẽ làm hụt mục tiêu kĩ năng thí nghiệm, vi phạm nguyên tắc tính mục tiêu và toàn diện (1.2.2.1, 1.2.2.4). Nên tinh giản công cụ và luân phiên theo nhóm.",
        "correction": "Cần tinh giản số lượng công cụ, chọn công cụ đúng trọng tâm và bố trí hợp lí thay vì bỏ hẳn đánh giá thực hành.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Các nguyên tắc đánh giá phải được **cân bằng động**: theo đuổi tính toàn diện bằng cách nhồi nhét công cụ quá tải sẽ phá vỡ tính khả thi và làm trễ phản hồi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1, 1.2.2.4–1.2.2.7 & Chương 3, mục 3.2.1"
  },
  {
    "id": "COMM005-VDC-TF-009",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "quy-trinh-8-buoc",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Sau bài viết nghị luận xã hội lớp 11, giáo viên triển khai ba thao tác ở nửa sau của **quy trình đánh giá 8 bước**:",
    "tasks": [
      {
        "label": "Thao tác 1",
        "text": "Khi đọc bài của học sinh có chữ viết xấu, giáo viên chấm chặt hơn ở tiêu chí lập luận và không rà soát lại hướng dẫn chấm."
      },
      {
        "label": "Thao tác 2",
        "text": "Trên bài của học sinh đạt 5,5 điểm, giáo viên ghi lời nhận xét: \"Em còn thiếu năng lực viết và cần chăm chỉ hơn ở bài sau\"."
      },
      {
        "label": "Thao tác 3",
        "text": "Thấy cả lớp yếu khâu dẫn chứng, giáo viên giữ nguyên bài giảng cũ nhưng dự định đổi câu hỏi dễ hơn ở lần kiểm tra kế tiếp."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật trong quy trình 8 bước:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Thao tác 1 phản ánh đúng nguyên tắc linh hoạt điều chỉnh trọng số theo ấn tượng chung để khích lệ học sinh rèn luyện trình bày.",
        "explanation": "Sai. Chấm chặt tiêu chí lập luận do chữ viết xấu là thiên kiến cá nhân làm sai lệch kết quả đánh giá, vi phạm yêu cầu kiểm soát thiên kiến ở Bước 6 (1.3.6).",
        "correction": "Cần tách bạch tiêu chí lập luận với hình thức chữ viết và kiểm soát thiên kiến khi xử lí kết quả ở Bước 6.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Lời nhận xét ở Thao tác 2 thiên về đánh giá cá nhân chung chung thay vì phản hồi hướng nhiệm vụ giúp học sinh biết cách sửa.",
        "explanation": "Đúng. Theo Bước 7 (1.3.7), phản hồi hiệu quả cần cụ thể, gắn với nhiệm vụ và chỉ rõ điểm cần cải thiện cùng cách làm, tránh nhận xét dán nhãn vào năng lực cá nhân người học."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ở Bước 8, ngoài điều chỉnh dạy và học, giáo viên cần rà soát lại cả bản thân kế hoạch và công cụ đánh giá khi thấy bất hợp lí.",
        "explanation": "Đúng. Bước 8 (1.3.8, vòng lặp cải tiến) gồm ba hướng điều chỉnh: hoạt động dạy của giáo viên, hoạt động học của học sinh, và cải tiến chính công cụ/quy trình đánh giá."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Thao tác 3 xử lí lệch bản chất Bước 8 vì hạ độ khó câu hỏi không giải quyết gốc rễ thiếu hụt kĩ năng chọn dẫn chứng.",
        "explanation": "Đúng. Mục đích của Bước 8 là cải thiện việc dạy và học dựa trên dữ liệu minh chứng (hướng dẫn kĩ năng tìm, chọn dẫn chứng), không phải hạ chuẩn công cụ để làm đẹp điểm số."
      }
    ],
    "takeaway": "Nửa sau **quy trình 8 bước** quyết định giá trị thực của đánh giá: kiểm soát thiên kiến khi chấm, phản hồi hướng nhiệm vụ và điều chỉnh gốc rễ dạy học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.2 & 1.3.6–1.3.8"
  },
  {
    "id": "COMM005-VDC-TF-010",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn Tin học lớp 10, giáo viên dùng **Rubric đường phát triển năng lực** gồm 4 bậc (*Bậc 1: Bắt chước cú pháp; Bậc 2: Chỉnh sửa bài tương tự; Bậc 3: Tự viết cho bài toán mới; Bậc 4: Tối ưu thuật toán*) để theo dõi hai học sinh A và B:",
    "tasks": [
      {
        "label": "Học sinh A",
        "text": "Đầu kì ở Bậc 1; cuối kì tự sửa được tham số và vòng lặp để giải bài tương tự (Bậc 2)."
      },
      {
        "label": "Học sinh B",
        "text": "Đầu kì đã ở Bậc 3; cuối kì vẫn dừng ở Bậc 3, chưa có minh chứng tối ưu hóa thuật toán."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về nguyên tắc đường phát triển năng lực:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Đánh giá theo đường phát triển giúp xác định học sinh A cần hỗ trợ chuyển từ Bậc 2 sang Bậc 3 thay vì chỉ gán điểm số.",
        "explanation": "Đúng. Theo mục 1.5.3.3, xác định đúng vị trí trên đường phát triển năng lực giúp cung cấp phản hồi hướng tới Vùng phát triển gần (ZPD) — bậc thang kế tiếp học sinh có thể vươn tới."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Xét tiến bộ cá nhân so với chính mình, học sinh A có bước tiến rõ nét hơn học sinh B dù mức cuối kì của B cao hơn.",
        "explanation": "Đúng. Mục 1.5.3.3 nhấn mạnh đánh giá liên tục để ghi nhận sự tiến bộ của học sinh so với chính bản thân họ thay vì chỉ so sánh chéo giữa các học sinh."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Với học sinh B, giáo viên cần giao nhiệm vụ thách thức trong vùng phát triển gần thay vì lặp lại các bài toán đã thành thạo.",
        "explanation": "Đúng. Theo nguyên tắc 3 (1.5.3.3) và định hướng phát triển (1.2.2.6), nhiệm vụ cần gợi mở để học sinh B từng bước tiếp cận Bậc 4 (tối ưu thuật toán)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Nếu chấm một bài kiểm tra cuối kì rồi kết luận học sinh có hay không có năng lực thuật toán là vận dụng đúng nguyên tắc này.",
        "explanation": "Sai. Theo mục 1.5.3.3, năng lực không phải trạng thái nhị phân \"có\" hoặc \"không\" mà là một quá trình phát triển liên tục cần đánh giá theo nhiều thời điểm.",
        "correction": "Năng lực là tiến trình phát triển liên tục qua nhiều bậc, không thể quy kết nhị phân \"có\" hoặc \"không\" qua một bài cuối kì.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Đánh giá theo **đường phát triển năng lực** tập trung vào **bậc thang hiện tại**, **tiến bộ so với chính mình** và bước tiếp theo trong **Vùng phát triển gần (ZPD)**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.6, 1.4.2.5 & 1.5.3.3"
  },
  {
    "id": "COMM005-VDC-TF-011",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án STEM **Thiết kế bộ lọc nước nhiễm phèn quy mô gia đình** (KHTN 9), giáo viên đánh giá ba năng lực chung của học sinh thông qua các minh chứng cụ thể:",
    "tasks": [
      {
        "label": "Năng lực tự chủ – tự học",
        "text": "Theo dõi xem học sinh có tự tìm tài liệu vật liệu lọc, điều chỉnh tỉ lệ cát – than – sỏi sau lần thử nghiệm nước còn đục hay không."
      },
      {
        "label": "Năng lực giao tiếp – hợp tác",
        "text": "Nhóm 4 em nộp một bộ lọc hoạt động tốt và giáo viên chia đều điểm 9,0 cho cả bốn em mà không thu nhật kí phân công hay quan sát quá trình."
      },
      {
        "label": "Năng lực giải quyết vấn đề & sáng tạo",
        "text": "Giáo viên ghi nhận cả số lượng phương án vật liệu đề xuất ban đầu lẫn lập luận phân tích ưu, nhược điểm khi chọn phương án tối ưu."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cách đánh giá năng lực chung:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Chia đều điểm 9,0 dựa trên bộ lọc thành phẩm đảm bảo đo chính xác năng lực hợp tác và đóng góp của từng thành viên nhóm.",
        "explanation": "Sai. Chấm cào bằng chỉ theo sản phẩm cuối bỏ qua hiện tượng \"kẻ ăn theo\", thiếu minh chứng về nhận nhiệm vụ, lắng nghe, hỗ trợ và giải quyết mâu thuẫn của từng cá nhân (1.2.1.5.b, 1.5.5.1.b).",
        "correction": "Cần kết hợp quan sát quá trình, biên bản phân công hoặc phản tư cá nhân để đánh giá đóng góp riêng của từng em.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ghi nhận số lượng và độ đa dạng ý tưởng vật liệu ban đầu là bước đo tư duy phân kì trong đánh giá năng lực sáng tạo.",
        "explanation": "Đúng. Theo mục 1.5.5.1.c (khung tư duy sáng tạo), đánh giá tư duy phân kì đo lường số lượng và sự đa dạng của các ý tưởng khả thi ban đầu."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Lập luận chọn một phương án lọc tối ưu thay vì các phương án khác thuộc đánh giá tư duy phân kì hơn là tư duy hội tụ.",
        "explanation": "Sai. Theo mục 1.5.5.1.c, khả năng phân tích ưu/nhược điểm để chọn ra giải pháp tối ưu thuộc đánh giá tư duy hội tụ, không phải tư duy phân kì.",
        "correction": "Phân tích để lựa chọn phương án tối ưu thuộc đánh giá tư duy hội tụ.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Việc học sinh tự sửa tỉ lệ cát, than, sỏi sau lần thử nghiệm thất bại chỉ phản ánh năng lực thực hành chứ chưa liên quan tự học.",
        "explanation": "Sai. Tự phát hiện vấn đề sau thử nghiệm và chủ động điều chỉnh cách làm là biểu hiện cốt lõi của năng lực tự chủ và tự học (1.5.5.1.a).",
        "correction": "Tự giám sát kết quả thử nghiệm và điều chỉnh phương án thuộc biểu hiện cốt lõi của tự điều chỉnh trong năng lực tự học.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Đánh giá **năng lực chung** cần công cụ quá trình chống \"kẻ ăn theo\" và phân biệt rõ **tư duy phân kì** (đa dạng ý tưởng) với **tư duy hội tụ** (chọn giải pháp tối ưu).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.5.b & 1.5.5.1.a–c"
  },
  {
    "id": "COMM005-VDC-TF-012",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "triet-li-xu-huong",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một tổ Tiếng Anh lớp 10 thực hiện chuyển đổi số kiểm tra đánh giá bằng cách chuyển toàn bộ các bài kiểm tra từ giấy lên nền tảng trực tuyến: 100% câu hỏi giữ nguyên dạng ghi nhớ từ vựng và chia động từ rời rạc; hệ thống tự động khóa đáp án sau khi nộp bài và chỉ hiển thị điểm số cuối cùng trên bảng xếp hạng lớp.",
    "tasks": [
      {
        "label": "Điểm mới triển khai",
        "text": "Chuyển đổi toàn bộ bài tập giấy sang thi trên máy tính và xếp hạng tự động theo thời gian nộp bài."
      },
      {
        "label": "Nội dung câu hỏi",
        "text": "Giữ nguyên cấu trúc nhớ nghĩa từ và quy tắc ngữ pháp rời rạc, không có nhiệm vụ giao tiếp hay phản tư."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau đối chiếu 7 xu hướng đổi mới đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Việc đưa 100% bài kiểm tra lên máy tính đã tự động đáp ứng đầy đủ xu hướng ứng dụng công nghệ trong đổi mới đánh giá hiện nay.",
        "explanation": "Sai. Theo mục 1.4.2, công nghệ chỉ là phương tiện hỗ trợ; nếu nội dung vẫn ghi nhớ cô lập và thiếu phản hồi điều chỉnh thì chỉ là hình thức hóa công nghệ chứ chưa đổi mới bản chất đánh giá.",
        "correction": "Ứng dụng công nghệ phải đi kèm đổi mới mục tiêu đo năng lực, phản hồi hỗ trợ và đa dạng nhiệm vụ.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Khóa đáp án và công bố bảng xếp hạng lớp giúp phát huy mạnh xu hướng đánh giá vì sự tiến bộ và cá nhân hóa học tập.",
        "explanation": "Sai. Thiếu giải thích lỗi sai và dùng bảng xếp hạng công khai đi ngược xu hướng đánh giá quá trình, đánh giá vì sự tiến bộ và không so sánh chéo giữa các học sinh (1.4.1.2, 1.4.2.5–1.4.2.6).",
        "correction": "Cần mở phản hồi chẩn đoán lỗi sai cụ thể và tránh so sánh xếp hạng công khai nếu hướng tới sự tiến bộ cá nhân.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Tình huống này mới thay đổi phương tiện tổ chức thi mà chưa chuyển dịch trọng tâm từ kiến thức rời rạc sang năng lực giao tiếp.",
        "explanation": "Đúng. Cách làm mới chỉ đổi kênh giấy sang kênh số, trong khi nội dung đo vẫn là trí nhớ từ vựng/ngữ pháp tách rời bối cảnh giao tiếp thực (1.4.2.1–1.4.2.2)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Chấm điểm tự động trên nền tảng số cũng là một hình thức đánh giá như là hoạt động học tập vì học sinh trực tiếp thao tác máy.",
        "explanation": "Sai. Học sinh bấm chọn đáp án không đồng nghĩa với tự giám sát, đối chiếu tiêu chí và tự điều chỉnh cách học (1.4.1.3).",
        "correction": "Thao tác làm bài trên máy không phải đánh giá như là hoạt động học tập nếu thiếu phản tư và tự điều chỉnh của người học.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Đổi mới đánh giá nằm ở **mục tiêu năng lực, phản hồi hỗ trợ và vai trò chủ thể của người học**; số hóa đề học thuộc cô lập chỉ là thay đổi phương tiện.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.4.1 & 1.4.2.1–1.4.2.7"
  },
  {
    "id": "COMM005-VDC-TF-013",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "vai-tro-chuc-nang",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tại một trường trung học cơ sở, các giáo viên tự ra đề riêng cho lớp mình dạy cuối mỗi tháng rồi nhập điểm trung bình lớp lên bảng chung để ban giám hiệu công khai xếp hạng thi đua giáo viên và giải trình với phụ huynh.",
    "tasks": [
      {
        "label": "Nguồn dữ liệu",
        "text": "Điểm trung bình lớp do chính giáo viên bộ môn tự thiết kế đề và tự chấm mà chưa chuẩn hóa ma trận chung."
      },
      {
        "label": "Mục đích sử dụng",
        "text": "Dùng điểm xếp hạng giáo viên thi đua hàng tháng và làm báo cáo giải trình chất lượng với cha mẹ học sinh."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về vai trò và chức năng đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Cơ chế này dễ tạo áp lực khiến giáo viên giảm độ khó đề kiểm tra, làm lệch chức năng chẩn đoán và hỗ trợ học sinh.",
        "explanation": "Đúng. Khi điểm tự chấm lớp học bị gắn trực tiếp vào thi đua cá nhân, giáo viên có xu hướng nâng điểm hoặc hạ độ khó đề, làm mất tính trung thực của thông tin chẩn đoán (1.1.3.1–1.1.3.3, 1.1.3.5)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "So sánh điểm trung bình từ các đề tự biên soạn khác nhau vẫn đảm bảo tính khách quan cho chức năng quản lí và giải trình.",
        "explanation": "Sai. Các đề chưa đồng nhất chuẩn độ khó và tiêu chí nên không so sánh công bằng được giữa các lớp, vi phạm tính khách quan (1.2.2.2) và làm méo thông tin giải trình (1.1.3.5).",
        "correction": "Muốn so sánh phục vụ quản lí chất lượng cần công cụ và tiêu chí chuẩn hóa chung thay vì đề tự biên soạn rời rạc.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Cung cấp thông tin giải trình cho phụ huynh và xã hội là một chức năng hợp pháp của đánh giá nhưng đòi hỏi dữ liệu tin cậy.",
        "explanation": "Đúng. Mục 1.1.3.5 xác định cung cấp thông tin để quản lí và giải trình là một trong năm chức năng chính của đánh giá, song dữ liệu phải khách quan, có căn cứ rõ ràng."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Vai trò quản lí chất lượng cho phép dùng điểm thi đua nội bộ thay thế nhận định chuyên môn từ dự giờ và phản hồi dạy học.",
        "explanation": "Sai. Quản lí chất lượng dạy và học (1.1.2.3) đòi hỏi phối hợp nhiều minh chứng chuyên môn, không quy giản về một con số điểm trung bình thiếu chuẩn hóa.",
        "correction": "Điểm trung bình lớp không thay thế được minh chứng chuyên môn đa dạng khi đánh giá chất lượng giảng dạy.",
        "misconceptionTag": "scope-confusion"
      }
    ],
    "takeaway": "Khi **gắn chức năng giải trình/thi đua cứng** lên dữ liệu **đánh giá nội bộ thiếu chuẩn hóa**, cả tính khách quan lẫn chức năng hỗ trợ học sinh đều bị méo mó.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.2.3, 1.1.3.1–1.1.3.5 & 1.2.2.2"
  },
  {
    "id": "COMM005-VDC-TF-014",
    "type": "true_false_group",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "loai-hinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Quyền bình đẳng của công dân** (GDCD 10), giáo viên nhận thấy học sinh thường đánh giá rất cao bài viết của chính mình khi được yêu cầu tự chấm ngay từ đầu. Để khắc phục, giáo viên tổ chức phiên **đánh giá đồng đẳng** theo bảng tiêu chí có hướng dẫn trước khi cho học sinh quay lại tự điều chỉnh bài cá nhân.",
    "tasks": [
      {
        "label": "Chặng 1",
        "text": "Học sinh trao đổi bài ẩn danh và nhận xét bài bạn dựa trên ba tiêu chí lập luận và dẫn chứng pháp luật."
      },
      {
        "label": "Chặng 2",
        "text": "Sau khi nhận góp ý và đọc bài mẫu của giáo viên, học sinh quay lại tự chấm và lập kế hoạch sửa bài mình."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa tự đánh giá và đánh giá đồng đẳng:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Đánh giá đồng đẳng và tự đánh giá là hai hoạt động tách rời nhau nên Chặng 1 không hỗ trợ cải thiện độ chính xác ở Chặng 2.",
        "explanation": "Sai. Theo mục 1.2.1.1.b, đánh giá đồng đẳng thường đóng vai trò bước đệm thực tiễn giúp học sinh hiểu rõ tiêu chí thông qua bài bạn trước khi tự đánh giá bài mình chính xác hơn.",
        "correction": "Đánh giá đồng đẳng là bước đệm hiệu quả giúp học sinh hình thành chuẩn đối chiếu để tự đánh giá chính xác.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ẩn danh bài làm ở Chặng 1 góp phần giảm thiên kiến quen biết và áp lực nể nang giữa các học sinh cùng lớp.",
        "explanation": "Đúng. Ẩn danh kết hợp tiêu chí rõ ràng giúp hạn chế cảm tính, nể nang — nhược điểm thường gặp của đánh giá đồng đẳng (1.2.1.1.b, 1.3.6)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Trong mô hình hai chặng này, điểm do bạn chấm ở Chặng 1 nên được giữ làm điểm chính thức để khuyến khích học sinh nghiêm túc.",
        "explanation": "Sai. Mục đích của hai chặng là rèn phản tư và tự điều chỉnh (đánh giá như là hoạt động học tập — 1.4.1.3), không lấy điểm đồng đẳng chưa qua rà soát làm điểm chính thức.",
        "correction": "Giáo viên giữ vai trò kiểm soát cuối cùng; góp ý đồng đẳng chủ yếu dùng làm phản hồi hỗ trợ sửa bài.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Vai trò giám sát và phản hồi bài mẫu của giáo viên giúp học sinh hiệu chỉnh cách hiểu tiêu chí trước khi tự đánh giá.",
        "explanation": "Đúng. Mục 1.2.1.1.b, 1.4.1.3 và 2.1.1.5 nhấn mạnh học sinh cần sự hướng dẫn, làm mẫu và rà soát của giáo viên để nâng dần độ tin cậy của cả đánh giá đồng đẳng lẫn tự đánh giá."
      }
    ],
    "takeaway": "**Đánh giá đồng đẳng** có tiêu chí và ẩn danh là **bước đệm quan trọng** giúp học sinh làm chủ chuẩn đánh giá, từ đó nâng chất lượng **tự đánh giá** dưới sự định hướng của giáo viên.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.1.a–b, 1.4.1.3 & Chương 2, mục 2.1.1.5"
  },
  {
    "id": "COMM005-VDC-TF-015",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong kế hoạch đánh giá chủ đề **Năng lượng tái tạo** (KHTN 9), giáo viên tổ chức bốn hoạt động thực tế. Khi ghi vào bảng kế hoạch, một sinh viên thực tập đưa ra bốn nhận định: *(1)* Phương pháp ở HĐ1 là bảng kiểm, công cụ là quan sát; *(2)* HĐ2 ghép sai công cụ vì bài viết tự luận không dùng bảng tiêu chí 4 mức; *(3)* HĐ3 thể hiện vai trò kép của hồ sơ học tập; *(4)* Bộ câu hỏi ở HĐ4 thuộc riêng phương pháp hỏi – đáp.",
    "tasks": [
      {
        "label": "Hoạt động 1",
        "text": "Khi học sinh lắp mô hình tuabin gió mini, giáo viên theo dõi và tích \"Có/Không\" vào phiếu gồm 7 thao tác an toàn điện."
      },
      {
        "label": "Hoạt động 2",
        "text": "Học sinh viết bài luận khoảng 400 từ về điện mặt trời; giáo viên chấm bằng bảng mô tả 4 tiêu chí × 4 mức chất lượng."
      },
      {
        "label": "Hoạt động 3",
        "text": "Trong 4 tuần, học sinh chọn lọc bản thiết kế, ảnh thử nghiệm và lời chú giải để tự phản tư; cuối chủ đề giáo viên đối chiếu tập hồ sơ đó với tiêu chí."
      },
      {
        "label": "Hoạt động 4",
        "text": "Giáo viên dùng cùng một bộ 6 câu hỏi về chuyển hóa năng lượng (3 câu hỏi bằng lời trên lớp và 3 câu in vào phiếu bài tập viết)."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bốn ý ghi chép của sinh viên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Nhận định (1) đã đảo ngược hai khái niệm vì quan sát là phương pháp thu thập minh chứng còn bảng kiểm là công cụ ghi nhận.",
        "explanation": "Đúng. Theo mục 1.3.3–1.3.4 và Hình 2.1 (2.1.1.6), theo dõi trực tiếp học sinh lắp ráp tuabin là phương pháp quan sát, còn phiếu 7 thao tác \"Có/Không\" là công cụ bảng kiểm."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Nhận định (2) chính xác vì phiếu đánh giá theo tiêu chí được thiết kế riêng cho sản phẩm dự án và thao tác thực hành trực tiếp.",
        "explanation": "Sai. Theo mục 3.1.3.5 Bước 5.2 và 3.1.6.2, bài luận hoặc câu hỏi tự luận mở có thể chấm bằng phiếu đánh giá theo tiêu chí (Rubric) 4 tiêu chí × 4 mức để tăng tính nhất quán.",
        "correction": "Phiếu đánh giá theo tiêu chí dùng rất hiệu quả cho cả bài luận và câu hỏi tự luận mở.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nhận định (3) hợp lí do hồ sơ là phương pháp khi tổ chức phản tư dài hạn và là công cụ khi đối chiếu tiêu chí tổng hợp.",
        "explanation": "Đúng. Theo mục 2.2.5.1 và 3.1.7.1, trong 4 tuần chọn lọc, chú giải và tự phản tư thì hồ sơ giữ vai trò phương pháp đánh giá; khi dùng tập hồ sơ để đối chiếu tiêu chí cuối chủ đề thì nó là công cụ."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Nhận định (4) đúng vì một bộ câu hỏi khi đã dùng trong hỏi – đáp sẽ tách khỏi cấu trúc phương pháp kiểm tra viết.",
        "explanation": "Sai. Quan hệ giữa công cụ và phương pháp là nhiều – nhiều. Theo mục 3.1.1.2.b, câu hỏi là thành tố cốt lõi đồng thời phục vụ cả hỏi – đáp lẫn kiểm tra viết.",
        "correction": "Cùng một công cụ câu hỏi có thể phục vụ linh hoạt cả phương pháp hỏi – đáp lẫn phương pháp kiểm tra viết.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Quan hệ **phương pháp – công cụ** là **nhiều – nhiều**; hồ sơ học tập mang **tính lưỡng tính**, còn câu hỏi và Rubric phục vụ linh hoạt nhiều phương pháp.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — mục 1.3.3–1.3.4, 2.1.1.6 (Hình 2.1), 2.2.5.1, 3.1.1.2.b, 3.1.3.5, 3.1.6.2 & 3.1.7.1"
  },
  {
    "id": "COMM005-VDC-TF-016",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I, bốn học sinh lớp 9 nộp bốn loại **Hồ sơ học tập** được xây dựng theo các mục đích khác nhau:",
    "tasks": [
      {
        "label": "Hồ sơ 1",
        "text": "Tập hợp bản nháp, bản sửa chữa và nhận xét của giáo viên cho cùng dạng bài nghị luận qua 3 tháng để theo dõi sự thay đổi kĩ năng viết."
      },
      {
        "label": "Hồ sơ 2",
        "text": "Ghi nhận diễn biến học tập trong kì (những gì đã học, chưa học về kiến thức, kĩ năng, thái độ) kèm cách thay đổi phương pháp và nhu cầu hỗ trợ."
      },
      {
        "label": "Hồ sơ 3",
        "text": "Bảng tổng hợp và đối chiếu kết quả giữa nhiều môn học với nhau để học sinh nhận diện môn mạnh, môn yếu và lập kế hoạch cải thiện."
      },
      {
        "label": "Hồ sơ 4",
        "text": "Tập hợp các giải thưởng và sản phẩm nổi trội nhất trong học kì; nhà trường dự định dùng để chấm so sánh cơ học giữa các em trong khối."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại và sử dụng hồ sơ học tập:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Hồ sơ 1 và Hồ sơ 2 là hai tên gọi của cùng một dạng vì đều phục vụ lưu trữ bài làm theo trình tự thời gian.",
        "explanation": "Sai. Theo mục 2.2.5.3 và 3.1.7.4, hồ sơ tiến bộ (Hồ sơ 1) theo dõi chuỗi sản phẩm thay đổi kèm phản hồi; hồ sơ quá trình (Hồ sơ 2) ghi nhận điều đã/chưa học được về kiến thức, kĩ năng, thái độ và cách điều chỉnh cách học.",
        "correction": "Hồ sơ 1 là hồ sơ tiến bộ còn Hồ sơ 2 là hồ sơ quá trình với trọng tâm phản tư khác nhau.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Điểm phân biệt cốt lõi của Hồ sơ 3 (mục tiêu) với Hồ sơ 1 (tiến bộ) nằm ở việc đối chiếu kết quả giữa nhiều môn học.",
        "explanation": "Đúng. Mục 2.2.5.3 chỉ rõ khác với hồ sơ tiến bộ, hồ sơ mục tiêu nhìn nhận, phân tích và đối chiếu kết quả học tập của nhiều môn học để lập kế hoạch nâng cao môn muốn cải thiện."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dùng Hồ sơ 4 để so sánh cơ học thứ hạng giữa các học sinh trong khối phù hợp với bản chất cá nhân hóa của hồ sơ thành tích.",
        "explanation": "Sai. Theo mục 3.1.7.6, không sử dụng hồ sơ học tập để so sánh cơ học giữa các học sinh vì trái bản chất cá nhân hóa; hồ sơ thành tích (2.2.5.3) hướng tới giúp mỗi em tự khám phá năng lực riêng.",
        "correction": "Không dùng hồ sơ thành tích để so sánh cơ học thứ hạng giữa các học sinh.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Với Hồ sơ 4, do sản phẩm đã là thành tích nổi trội nên có thể lược bỏ phần chú giải minh chứng để gọn cấu trúc trình bày.",
        "explanation": "Sai. Theo mục 3.1.7.3, phần chú giải minh chứng (thời điểm, nhiệm vụ, năng lực thể hiện, lí do chọn) là thành phần cốt lõi giúp tránh minh chứng rời rạc ở mọi loại hồ sơ.",
        "correction": "Hồ sơ thành tích vẫn cần phần chú giải minh chứng để làm rõ ý nghĩa của từng sản phẩm được chọn.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Cần phân biệt đúng **4 dạng hồ sơ học tập** (tiến bộ, quá trình, mục tiêu, thành tích); **chú giải minh chứng** là bắt buộc và không dùng hồ sơ để so sánh cơ học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.5.3 & Chương 3, mục 3.1.7.3–3.1.7.4, 3.1.7.6"
  },
  {
    "id": "COMM005-VDC-TF-017",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết báo cáo sản phẩm mô hình **Hệ thống tưới nhỏ giọt tự động** (Công nghệ lớp 9), giáo viên tiến hành quan sát sản phẩm kết hợp ghi nhận tình huống phát sinh:",
    "tasks": [
      {
        "label": "Tình huống 1",
        "text": "Khi nhóm 3 đặt mô hình lên bàn kiểm thử, giáo viên vừa kiểm tra độ kín ống dẫn vừa quan sát cách nhóm vận hành van điều tiết, giải thích nguyên lí và trả lời chất vấn."
      },
      {
        "label": "Tình huống 2",
        "text": "Ở dãy cuối, giáo viên thấy học sinh K (từng hay làm việc riêng ở các tiết trước) đang cúi xuống không nhìn lên bàn thử nên ghi ngay \"K thiếu tập trung\" mà chưa hỏi lại."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp quan sát:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Việc theo dõi cả thao tác vận hành van và phần giải thích nguyên lí ở Tình huống 1 vẫn nằm trong phạm vi quan sát sản phẩm.",
        "explanation": "Đúng. Theo mục 2.2.2.3, trong quan sát sản phẩm, giáo viên không chỉ đánh giá vật thể sản phẩm mà còn quan sát quá trình tạo ra sản phẩm và phần trình bày, vận hành sản phẩm."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Để giữ tính thuần nhất của quan sát sản phẩm, giáo viên nên tách phần trình bày và thao tác kiểm thử khỏi phạm vi đánh giá.",
        "explanation": "Sai. Tách rời sản phẩm tĩnh khỏi quá trình làm và trình bày trái với đặc trưng của quan sát sản phẩm (2.2.2.3), làm mất minh chứng về năng lực vận dụng kĩ thuật.",
        "correction": "Cần giữ liên kết giữa sản phẩm vật chất, thao tác vận hành và phần trình bày giải thích.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Nhận định về học sinh K ở Tình huống 2 có độ chính xác cao vì dựa vào biểu hiện trực tiếp gắn với lịch sử theo dõi nhiều tuần.",
        "explanation": "Sai. Kết luận này mắc lỗi kép: chịu thiên kiến từ ấn tượng cũ (1.3.6) và suy diễn nguyên nhân từ biểu hiện bề ngoài (2.2.2.5.b) khi K có thể đang cúi ghi chép sơ đồ hoặc câu hỏi phản biện.",
        "correction": "Cần kiểm tra lại nguyên nhân thực sự thay vì suy diễn hành vi cúi xuống từ ấn tượng cũ.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nếu phối hợp thêm câu hỏi ngắn với K, giáo viên sẽ kiểm soát tốt thiên kiến ấn tượng cũ và hạn chế lí giải bề ngoài.",
        "explanation": "Đúng. Theo mục 2.2.2.4 Bước 3 và 2.2.2.5.b, kết hợp quan sát với hỏi – đáp ngắn giúp làm sáng tỏ nguyên nhân thật sự đằng sau hành vi và giảm cảm tính, thiên kiến (1.3.6)."
      }
    ],
    "takeaway": "**Quan sát sản phẩm** bao gồm cả thao tác và phần trình bày; luôn kiểm chứng biểu hiện bề ngoài bằng hỏi – đáp để tránh **thiên kiến ấn tượng cũ**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.6 & Chương 2, mục 2.2.2.2–2.2.2.5"
  },
  {
    "id": "COMM005-VDC-TF-018",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Sau chủ đề **Việt Nam hội nhập kinh tế quốc tế** (Lịch sử 12), hai lớp có học lực đầu vào tương đương làm bài kiểm tra 45 phút khác hình thức và thu được số liệu sau:\n\n| Lớp / Hình thức đề | Dạng câu hỏi sử dụng | Khoảng phân bố điểm | Độ lệch tự ước lượng điểm của HS so với GV |\n| :--- | :--- | :---: | :---: |\n| Lớp A — Trắc nghiệm khách quan | 40 câu nhiều lựa chọn | 3,25 – 9,75 | ± 0,25 điểm |\n| Lớp B — Tự luận | Câu 1 đóng (3 thành tựu); Câu 2 mở hành động (1 hướng nâng cao cạnh tranh) | 6,00 – 7,75 | ± 1,75 điểm |",
    "tasks": [
      {
        "label": "Ghi chú Lớp A",
        "text": "Học sinh tự ước lượng điểm ngay sau khi được đối chiếu đáp án chuẩn của 40 câu."
      },
      {
        "label": "Ghi chú Lớp B",
        "text": "Học sinh đọc lại bài viết của mình và đối chiếu yêu cầu chung trước khi giáo viên trả điểm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về dữ liệu so sánh hai lớp:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Khoảng điểm 3,25 – 9,75 ở Lớp A phù hợp đặc trưng phổ điểm trải rộng giúp phân biệt trình độ của trắc nghiệm khách quan.",
        "explanation": "Đúng. Theo mục 3.1.1.3.a1 và 3.1.1.3.b1, điểm tự luận thường co cụm phổ hẹp (6,00–7,75) khó phân biệt trình độ, còn trắc nghiệm khách quan có nhiều câu nên phổ điểm rộng hơn."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Mức lệch ± 1,75 điểm ở Lớp B đi ngược lí thuyết vì bài tự luận thường giúp học sinh tự đánh giá chính xác hơn trắc nghiệm.",
        "explanation": "Sai. Số liệu ± 1,75 phù hợp đúng với Bảng 2.3 (2.2.1.4) và 3.1.1.3.a1: học sinh dễ tự đánh giá chính xác với trắc nghiệm khách quan, còn với tự luận thì khó tự đánh giá chính xác.",
        "correction": "Kết quả ± 1,75 điểm đúng với đặc trưng lí thuyết là tự luận khó giúp học sinh tự đánh giá chính xác.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Trong đề Lớp B, Câu 1 đo kiến thức cơ bản dễ chấm nhất quán còn Câu 2 khai thác năng lực giải quyết vấn đề, sáng tạo.",
        "explanation": "Đúng. Theo mục 3.1.1.3.a2, tự luận đóng hướng tới câu trả lời cụ thể dễ chấm khách quan, còn tự luận mở hành động khơi gợi tư duy phản biện, sáng tạo và đề xuất giải pháp."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Để thu hẹp độ lệch tự đánh giá ở Câu 2 của Lớp B, hướng dẫn chấm nên khóa chặt vào một đáp án mẫu đóng cố định.",
        "explanation": "Sai. Theo mục 3.1.3.5 Bước 5.2, với câu tự luận mở cần ghi nhận các cách trả lời hợp lí khác nhau thông qua Rubric hoặc tiêu chí mở, tránh chấm máy móc theo đáp án đóng.",
        "correction": "Nên công khai phiếu đánh giá theo tiêu chí (Rubric) cho Câu 2 thay vì ép vào một đáp án mẫu đóng.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "So với tự luận, **trắc nghiệm khách quan** có **phổ điểm trải rộng hơn** và giúp học sinh **tự đánh giá chính xác hơn**; câu tự luận mở cần chấm bằng tiêu chí mở/Rubric.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.1.4 (Bảng 2.3) & Chương 3, mục 3.1.1.3.a1–a2, 3.1.1.3.b1, 3.1.3.5 (B5.2)"
  },
  {
    "id": "COMM005-VDC-TF-019",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong hai tuần dạy chủ đề **Quang hợp ở thực vật** (Sinh học 11), giáo viên tổ chức đánh giá thường xuyên thông qua nhiều kênh thông tin khác nhau:",
    "tasks": [
      {
        "label": "Kênh 1",
        "text": "Ghi nhận thái độ hợp tác, sự sẵn sàng hỗ trợ bạn khi thực hiện thí nghiệm đo tốc độ thoát khí oxygen."
      },
      {
        "label": "Kênh 2",
        "text": "Học sinh tự ghi nhật kí khó khăn khi giải thích chu trình C3/C4 và bạn cùng bàn góp ý sơ đồ tư duy."
      },
      {
        "label": "Kênh 3",
        "text": "Phụ huynh trao đổi qua sổ liên lạc về tinh thần tự giác ôn tập và chuẩn bị mẫu lá cây ở nhà của con."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về nguyên tắc và chủ thể đánh giá thường xuyên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Kênh 1 và Kênh 3 nằm ngoài trọng tâm đánh giá thường xuyên vì hình thức này chủ yếu kiểm tra mức độ nắm kiến thức bài học.",
        "explanation": "Sai. Theo mục 2.1.1.3, nội dung đánh giá thường xuyên bao quát cả hoạt động học tập, kiến thức/kĩ năng, thái độ học tập và năng lực thực tiễn chứ không bó hẹp ở kiến thức.",
        "correction": "Đánh giá thường xuyên xem xét cả kiến thức, kĩ năng, hoạt động học tập và thái độ, hành vi của người học.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Ba kênh trên huy động đủ các nhóm chủ thể gồm giáo viên, học sinh, bạn học và cha mẹ học sinh theo tinh thần giáo trình.",
        "explanation": "Đúng. Theo mục 2.1.1.5, các chủ thể tham gia đánh giá thường xuyên gồm giáo viên, bản thân học sinh, bạn học và cha mẹ học sinh (kết hợp cộng đồng khi phù hợp)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nếu công khai so sánh tiến độ hiểu chu trình C3/C4 giữa hai học sinh trên lớp sẽ trái nguyên tắc tôn trọng khác biệt cá nhân.",
        "explanation": "Đúng. Theo mục 2.1.1.7, đánh giá thường xuyên không dùng để so sánh học sinh này với học sinh khác mà hướng tới sự tiến bộ riêng và tôn trọng nhịp độ học tập khác biệt."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Giá trị cốt lõi của Kênh 2 nằm ở phản hồi hai chiều giúp cả giáo viên lẫn học sinh điều chỉnh cách dạy và cách học.",
        "explanation": "Đúng. Mục 2.1.1.2.c–d chỉ rõ phản hồi hai chiều từ học sinh tới giáo viên và ngược lại là nền tảng giúp điều chỉnh kịp thời hoạt động dạy và học."
      }
    ],
    "takeaway": "**Đánh giá thường xuyên** huy động đa chủ thể (giáo viên, học sinh, bạn học, phụ huynh), bao quát cả thái độ lẫn năng lực và **tôn trọng tiến bộ cá nhân**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.1.2.c–d, 2.1.1.3, 2.1.1.5 & 2.1.1.7"
  },
  {
    "id": "COMM005-VDC-TF-020",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I môn Vật lí lớp 12, tổ chuyên môn dự thảo phương án **đánh giá định kì** gồm hai phương án thành phần:",
    "tasks": [
      {
        "label": "Lớp 12A1",
        "text": "Dùng bài kiểm tra viết 60 phút gồm trắc nghiệm khách quan kết hợp tự luận theo ma trận thống nhất của tổ."
      },
      {
        "label": "Lớp 12A2",
        "text": "Chuyển sang đánh giá bằng báo cáo dự án thí nghiệm và hồ sơ học tập cả kì; sau khi nhập điểm vào sổ, giáo viên không phân tích lại lỗi sai chung vì cho rằng đã hết học kì."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp và nguyên tắc đánh giá định kì:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Phương án ở lớp 12A2 vi phạm quy định phương pháp vì đánh giá định kì chỉ sử dụng kiểm tra viết tập trung trên giấy.",
        "explanation": "Sai. Theo mục 2.1.2.6, đánh giá định kì có ba phương pháp chủ yếu: kiểm tra viết, đánh giá qua sản phẩm học tập (dự án, thực hành) và đánh giá qua hồ sơ học tập.",
        "correction": "Đánh giá định kì được sử dụng linh hoạt kiểm tra viết, sản phẩm học tập và hồ sơ học tập.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Hai lớp dùng phương thức khác nhau vẫn cần đối chiếu cùng yêu cầu cần đạt và công bố tiêu chí đánh giá từ trước.",
        "explanation": "Đúng. Theo mục 2.1.2.7, đánh giá định kì đòi hỏi phù hợp mục tiêu, yêu cầu cần đạt, đảm bảo tính công bằng, minh bạch và ổn định tiêu chí dù chọn công cụ linh hoạt."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Việc dừng lại ngay sau khi nhập điểm ở lớp 12A2 phù hợp vì phản hồi cải tiến thuộc riêng phạm vi đánh giá thường xuyên.",
        "explanation": "Sai. Theo mục 2.1.2.7 và 2.1.3.2, kết quả đánh giá định kì vẫn cần phản hồi giúp học sinh nhận diện hạn chế và làm căn cứ điều chỉnh dạy học cho giai đoạn tiếp theo.",
        "correction": "Sau đánh giá định kì vẫn cần phản hồi xây dựng và định hướng cải tiến học tập cho học kì sau.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Nếu lớp 12A2 chưa có tiêu chí chấm dự án thống nhất giữa các giáo viên, tính khách quan và tin cậy sẽ bị suy giảm.",
        "explanation": "Đúng. Theo mục 2.1.2.7, tính khách quan và minh bạch của đánh giá định kì đòi hỏi hệ thống tiêu chí rõ ràng, ổn định, tránh chấm cảm tính."
      }
    ],
    "takeaway": "**Đánh giá định kì** gồm 3 phương pháp chủ yếu (**viết, sản phẩm, hồ sơ**); khác hình thức vẫn phải thống nhất **yêu cầu cần đạt, tiêu chí minh bạch** và có phản hồi sau kiểm tra.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.2.6–2.1.2.7 & 2.1.3.2"
  },
  {
    "id": "COMM005-VDC-TF-021",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Cuối chủ đề **Liên kết hóa học** (Hóa học 10), giáo viên tổng hợp dữ liệu đánh giá thường xuyên và kết quả bài kiểm tra định kì (thang 10) của ba học sinh có sự lệch pha đáng chú ý:\n\n| Học sinh | Quan sát, phiếu học tập & hỏi – đáp (thường xuyên) | Điểm kiểm tra định kì 45 phút | Ghi nhận thêm |\n| :--- | :--- | :---: | :--- |\n| Em M | Thường xuyên lúng túng, nhiều lỗi viết công thức Lewis | 9,25 | Mất tập trung khi trả bài cá nhân, đề kiểm tra trùng dạng quen |\n| Em N | Làm tốt thí nghiệm, lập luận sắc nét qua thảo luận nhóm | 5,75 | Đọc đề vội, bị áp lực thời gian khi làm bài viết |\n| Em P | Hoàn thành ổn định, tự sửa lỗi tốt qua 3 tuần | 8,50 | Đạt yêu cầu cần đạt đều ở các nội dung |",
    "tasks": [
      {
        "label": "Bối cảnh xử lí",
        "text": "Giáo viên cân nhắc chỉ lấy điểm định kì 45 phút làm cơ sở kết luận mức độ năng lực của cả ba em."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ bổ trợ giữa hai hình thức:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Sự lệch pha ở em M và em N minh họa lí do không nên tách rời kết quả định kì khỏi minh chứng thường xuyên.",
        "explanation": "Đúng. Theo mục 2.1.3.2, hai hình thức có quan hệ bổ trợ: dữ liệu thường xuyên giúp giải thích nguyên nhân phía sau điểm số định kì (tâm lí, áp lực thời gian hoặc trúng dạng quen)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Với em N, chỉ căn cứ điểm 5,75 định kì sẽ có nguy cơ đánh giá thiếu toàn diện năng lực tìm hiểu và vận dụng.",
        "explanation": "Đúng. Quan sát quá trình cho thấy em N có năng lực thực hành và lập luận tốt; điểm viết 5,75 phản ánh phần nào kĩ năng làm bài dưới áp lực thời gian (2.1.3.1–2.1.3.2, 1.3.6)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Điểm 9,25 của em M khẳng định em đã làm chủ vững vàng kĩ năng viết công thức Lewis ở toàn bộ chủ đề này.",
        "explanation": "Sai. Điểm cao từ một bài kiểm tra trùng dạng quen không xóa đi mâu thuẫn với nhiều tuần lúng túng; cần kiểm tra chéo thêm bằng nhiệm vụ ngữ liệu mới trước khi kết luận (1.3.6, 2.1.3.2).",
        "correction": "Cần đối chiếu chéo điểm định kì của em M bằng câu hỏi ngữ liệu mới để kiểm chứng mức độ hiểu thực chất.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Theo Bảng 2.1, hai hình thức đánh giá này khác nhau về thời điểm nên không thể cùng phục vụ mục tiêu cải thiện việc học.",
        "explanation": "Sai. Dù khác về thời điểm và trọng tâm (quá trình vs tổng hợp), cả đánh giá thường xuyên lẫn định kì đều phối hợp nhằm nâng cao chất lượng dạy và học (2.1.3.1–2.1.3.2).",
        "correction": "Cả hai hình thức đều bổ trợ lẫn nhau để phục vụ mục tiêu cải thiện chất lượng dạy và học.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "**Đánh giá thường xuyên và định kì** bổ trợ hai chiều: dữ liệu quá trình giải mã những **lệch pha bất thường** đằng sau điểm số định kì của từng học sinh.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.6 & Chương 2, mục 2.1.3.1 (Bảng 2.1), 2.1.3.2"
  },
  {
    "id": "COMM005-VDC-TF-022",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết ôn tập chủ đề **Chuyển dịch cơ cấu kinh tế** (Địa lí 12), giáo viên sử dụng phương pháp hỏi – đáp với ba cách ứng xử thực tế:",
    "tasks": [
      {
        "label": "Câu hỏi 1",
        "text": "Giáo viên đặt câu hỏi yêu cầu học sinh khái quát toàn bộ mối quan hệ giữa chuyển dịch cơ cấu ngành, lãnh thổ và thành phần kinh tế sau cả chương học."
      },
      {
        "label": "Câu hỏi 2",
        "text": "Sau khi nêu câu hỏi phân tích số liệu khó, giáo viên chờ khoảng 1 giây chưa thấy ai giơ tay liền tự trả lời rồi gọi nhóm học sinh khá."
      },
      {
        "label": "Câu hỏi 3",
        "text": "Khi một học sinh trả lời lệch ý, giáo viên ngắt lời và chuyển sang bạn khác mà chưa hỏi gợi mở để học sinh tự rà soát lập luận."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật và hạn chế của hỏi – đáp:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Câu hỏi 1 thuộc dạng hỏi – đáp gợi mở vì dẫn dắt học sinh tự khám phá từng dữ kiện nhỏ trước khi học bài mới.",
        "explanation": "Sai. Theo mục 2.2.3.3.a, câu hỏi yêu cầu khái quát hóa, hệ thống hóa kiến thức sau trọn vẹn một chủ đề/chương thuộc hỏi – đáp tổng kết, không phải gợi mở.",
        "correction": "Câu hỏi 1 thuộc dạng hỏi – đáp tổng kết nhằm đánh giá tư duy khái quát và hệ thống.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Chỉ chờ 1 giây ở Câu hỏi 2 là cách giữ nhịp tiết học tốt và không ảnh hưởng chất lượng câu trả lời của học sinh.",
        "explanation": "Sai. Theo mục 1.3.5, giáo viên cần dành thời gian chờ phù hợp (khoảng 3–5 giây hoặc hơn với câu tư duy sâu) để học sinh huy động kiến thức; ngắt sớm sẽ làm mất cơ hội tư duy.",
        "correction": "Cần giữ thời gian chờ tối thiểu khoảng 3–5 giây cho câu hỏi phân tích để học sinh kịp suy nghĩ.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Chỉ gọi nhóm học sinh khá ở Câu hỏi 2 tạo ra thiên lệch mẫu khiến giáo viên đánh giá sai mức độ hiểu của cả lớp.",
        "explanation": "Đúng. Theo mục 2.2.3.5, hỏi – đáp trên lớp đông dễ mất cân đối đối tượng; chỉ hỏi nhóm khá khiến thông tin thu được không đại diện cho trình độ thực tế của cả lớp."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ngắt lời khi trả lời lệch ý ở Câu hỏi 3 làm mất cơ hội chẩn đoán ngộ nhận tư duy và tạo tâm lí e ngại ở học sinh.",
        "explanation": "Đúng. Theo mục 2.2.3.4–2.2.3.5, hỏi – đáp cần tạo không khí an toàn và sử dụng câu hỏi phụ/gợi mở để phát hiện bản chất sai lệch thay vì ngắt lời đột ngột."
      }
    ],
    "takeaway": "Hỏi – đáp hiệu quả đòi hỏi đúng **dạng mục đích** (gợi mở, củng cố, tổng kết, kiểm tra), giữ **thời gian chờ 3–5 giây** và tránh thiên lệch chỉ gọi học sinh khá.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.5 & Chương 2, mục 2.2.3.3–2.2.3.5"
  },
  {
    "id": "COMM005-VDC-TF-023",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong buổi tập huấn **Kĩ thuật sơ cứu chấn thương thể thao** (môn GDTC phối hợp HĐTN lớp 8), giáo viên triển khai hai hình thức quan sát song song:",
    "tasks": [
      {
        "label": "Hình thức 1",
        "text": "Dùng phiếu liệt kê 6 bước băng bó cố định đã xây dựng từ trước để đánh giá lần lượt từng cặp học sinh thực hành."
      },
      {
        "label": "Hình thức 2",
        "text": "Giáo viên ghi lại tình huống phát sinh ngoài dự kiến khi một học sinh chủ động lấy nước, trấn an bạn bị choáng và báo y tế trường học."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về hai dạng quan sát trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Hình thức 1 thuộc quan sát định trước có chủ đích, gắn chặt mục tiêu thao tác kĩ thuật băng bó đã xác định từ trước.",
        "explanation": "Đúng. Theo mục 2.2.2.3, quan sát định trước được lên kế hoạch với mục tiêu, tiêu chí và phiếu ghi chép chuẩn bị sẵn để thu thập minh chứng cụ thể (1.2.2.1)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Hình thức 2 minh họa quan sát không định trước, phù hợp ghi nhận biểu hiện phẩm chất trách nhiệm và nhân ái nảy sinh tự nhiên.",
        "explanation": "Đúng. Theo mục 2.2.2.3, quan sát không định trước giúp nắm bắt những hành vi tự phát, giàu ý nghĩa thực tiễn về phẩm chất và kĩ năng xã hội ngoài kịch bản."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nếu ghi nhận Hình thức 2 bằng lời bình cảm tính thay vì mô tả sự việc khách quan sẽ làm giảm độ tin cậy của minh chứng.",
        "explanation": "Đúng. Theo mục 2.2.2.4–2.2.2.5, ghi chép sự kiện cần mô tả khách quan hành vi cụ thể kèm bối cảnh, tách bạch phần diễn giải chủ quan để bảo đảm độ tin cậy."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Để đánh giá khách quan, giáo viên cần cộng điểm tình huống tự phát ở Hình thức 2 trực tiếp vào điểm kĩ thuật băng bó.",
        "explanation": "Sai. Gộp biểu hiện nhân ái/ứng xử tự phát vào thang điểm kĩ thuật băng bó làm sai lệch tính giá trị mục tiêu đo của Hình thức 1 (1.2.2.1).",
        "correction": "Nên ghi nhận Hình thức 2 vào minh chứng phẩm chất/năng lực chung riêng biệt, không trộn vào điểm kĩ thuật băng bó.",
        "misconceptionTag": "scope-confusion"
      }
    ],
    "takeaway": "Phối hợp **quan sát định trước** (đo kĩ thuật theo phiếu) và **quan sát không định trước** (ghi sự kiện khách quan về phẩm chất) nhưng **không trộn lẫn tiêu chí chấm**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1 & Chương 2, mục 2.2.2.3–2.2.2.5"
  },
  {
    "id": "COMM005-VDC-TF-024",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì II, giáo viên giao hai nhiệm vụ đánh giá qua sản phẩm học tập ở hai môn học: *(1)* Mĩ thuật 8 — phác thảo ý tưởng bố cục bức tranh trong 20 phút tại lớp; *(2)* Công nghệ 10 — thiết kế và thử nghiệm mô hình nhà chống lũ nổi theo nhóm trong 3 tuần (có giáo viên hướng dẫn mốc giữa kì nhưng thực tế giáo viên bỏ qua buổi kiểm tra mốc tuần 2 và chỉ chấm lúc trưng bày cuối tuần 3).",
    "tasks": [
      {
        "label": "Sản phẩm (1)",
        "text": "Bản phác thảo cá nhân ngắn hạn, hoàn thiện trực tiếp trong một tiết học."
      },
      {
        "label": "Sản phẩm (2)",
        "text": "Mô hình tích hợp nhiều kĩ năng liên môn trong 3 tuần nhưng không kiểm tra bản vẽ/tiến độ ở tuần 2."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp đánh giá qua sản phẩm học tập:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Hai sản phẩm trên thuộc cùng một loại sản phẩm đơn giản vì đều là vật thể trực quan do học sinh tạo ra trong môn học.",
        "explanation": "Sai. Theo mục 2.2.4.2–2.2.4.3, bản phác thảo ngắn hạn là sản phẩm đơn giản, còn mô hình nhà chống lũ đòi hỏi tổng hợp nhiều kĩ năng qua thời gian dài là sản phẩm phức tạp.",
        "correction": "Sản phẩm (1) là sản phẩm đơn giản, còn sản phẩm (2) là sản phẩm phức tạp.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Bỏ mốc kiểm tra tuần 2 ở sản phẩm (2) làm tăng nguy cơ lạc hướng thiết kế và che khuất tiến trình làm việc nhóm.",
        "explanation": "Đúng. Theo quy trình đánh giá sản phẩm (2.2.4.4), sản phẩm phức tạp đòi hỏi theo dõi và phản hồi các mốc trung gian để điều chỉnh kịp thời và xác thực đóng góp từng thành viên."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Ở khâu trưng bày tuần 3, nếu giáo viên chấm cao mô hình sơn đẹp dù không nổi được khi thử nước vẫn đảm bảo giá trị đo.",
        "explanation": "Sai. Chấm thiên về hình thức trang trí mà bỏ qua chức năng cốt lõi (khả năng nổi, chịu lực) vi phạm mục tiêu đánh giá và hạn chế cần tránh của đánh giá sản phẩm (2.2.4.5).",
        "correction": "Tiêu chí cốt lõi phải gắn với chức năng kĩ thuật (khả năng nổi, cân bằng) thay vì thiên về trang trí.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Với sản phẩm (2), tiêu chí đánh giá nên được công bố ngay khi giao nhiệm vụ để học sinh định hướng quá trình chế tạo.",
        "explanation": "Đúng. Theo mục 2.2.4.4, xây dựng và công bố tiêu chí ngay từ đầu giúp học sinh hiểu rõ kì vọng và tự giám sát chất lượng sản phẩm trong suốt 3 tuần."
      }
    ],
    "takeaway": "Đánh giá **sản phẩm phức tạp** đòi hỏi công bố tiêu chí từ đầu, theo dõi **mốc trung gian** và chấm trọng tâm **chức năng cốt lõi** thay vì hình thức trang trí.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.4.2–2.2.4.5"
  },
  {
    "id": "COMM005-VDC-TF-025",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong kì kiểm tra 60 phút môn Lịch sử lớp 11, tổ chuyên môn tranh luận về cách phối hợp trắc nghiệm khách quan và tự luận (tỉ lệ 50/50) cùng quy trình chấm xấp 40 bài tự luận liên tục trong một buổi tối:",
    "tasks": [
      {
        "label": "Phần I (TNKQ)",
        "text": "20 câu nhiều lựa chọn nhằm phủ rộng kiến thức các giai đoạn lịch sử khác nhau."
      },
      {
        "label": "Phần II (Tự luận)",
        "text": "1 câu phân tích tư liệu gốc và đánh giá tác động lịch sử; giáo viên chấm từng bài trọn vẹn từ bài 1 đến bài 40 không nghỉ."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về ưu, nhược điểm của hai dạng đề viết:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Phối hợp hai phần giúp bù trừ điểm yếu của nhau giữa độ bao phủ kiến thức rộng và chiều sâu lập luận tổng hợp.",
        "explanation": "Đúng. Đối chiếu Bảng 2.3 (2.2.1.4), trắc nghiệm khách quan bao phủ nhiều nội dung và chấm nhanh khách quan; tự luận đánh giá sâu tư duy phân tích, lập luận và sáng tạo."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Phần II có thể loại bỏ nguy cơ yếu tố chủ quan vì người chấm đọc trực tiếp bài viết của học sinh thay vì qua phiếu tô.",
        "explanation": "Sai. Ngược lại, tự luận chịu ảnh hưởng mạnh bởi yếu tố chủ quan của người chấm (ấn tượng, tâm trạng, chữ viết, thứ tự bài — 2.2.1.4, 3.1.1.3.a1).",
        "correction": "Tự luận chịu ảnh hưởng yếu tố chủ quan của người chấm cao hơn nhiều so với trắc nghiệm khách quan.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Chấm liên tục 40 bài trong một buổi tối dễ phát sinh sai lệch do mệt mỏi và hiệu ứng so sánh với bài chấm trước đó.",
        "explanation": "Đúng. Theo mục 2.2.1.4 và 3.1.1.3.a1, chấm nhiều bài tự luận liên tục dễ chịu hiệu ứng mệt mỏi và thứ tự chấm (bài khá chấm ngay sau bài yếu dễ được cho cao hơn thực chất)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Trong Phần I, dù chấm máy nhất quán, điểm số vẫn tiềm ẩn sai số ngẫu nhiên từ việc học sinh đoán mò đáp án.",
        "explanation": "Đúng. Bảng 2.3 (2.2.1.4) và mục 3.1.1.3.b1 chỉ rõ một hạn chế đặc trưng của trắc nghiệm khách quan nhiều lựa chọn là học sinh vẫn có thể đoán mò đúng."
      }
    ],
    "takeaway": "Mỗi dạng đề viết đều có **hạn chế đặc thù**: trắc nghiệm có rủi ro **đoán mò**, còn tự luận dễ chịu **sai số chủ quan và hiệu ứng thứ tự** khi chấm liên tục.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.1.3–2.2.1.4 (Bảng 2.3) & Chương 3, mục 3.1.1.3.a1, 3.1.1.3.b1"
  },
  {
    "id": "COMM005-VDC-TF-026",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án môn Tin học lớp 11 về **Cẩm nang an toàn số cho học sinh**, mỗi em nộp một thư mục điện tử trên đám mây gồm 12 tệp ảnh chụp màn hình và bài trình chiếu. Thư mục không có mục tiêu hồ sơ, không có mục lục, không có lời chú giải vì sao chọn từng tệp và không có bản tự đánh giá phản tư.",
    "tasks": [
      {
        "label": "Hình thức nộp",
        "text": "Thư mục số lưu trên đám mây chứa toàn bộ tệp bài tập làm trong 5 tuần dự án."
      },
      {
        "label": "Thiếu sót cấu trúc",
        "text": "Chưa có định hướng mục tiêu, tiêu chí đối chiếu, chú giải minh chứng và phần tự phản tư."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về hồ sơ học tập điện tử:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Thư mục 12 tệp trên đám mây đã hình thành đầy đủ một hồ sơ học tập điện tử có giá trị đánh giá năng lực.",
        "explanation": "Sai. Theo mục 3.1.7.3, một hồ sơ không chỉ là kho lưu trữ sản phẩm rời rạc mà phải tổ chức theo logic: mục đích → minh chứng → tiêu chí → diễn giải và phản hồi.",
        "correction": "Thiếu mục tiêu, tiêu chí, chú giải và phản tư thì thư mục số chỉ là kho lưu trữ tệp chứ chưa phải hồ sơ đánh giá.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Điểm quyết định giá trị của hồ sơ điện tử nằm ở cách lựa chọn, chú giải và đối chiếu minh chứng với tiêu chí rõ ràng.",
        "explanation": "Đúng. Giáo trình (3.1.7.3) khẳng định giá trị hồ sơ không nằm ở bản thân sản phẩm mà ở cách các sản phẩm được lựa chọn, chú giải và đối chiếu với tiêu chí đánh giá."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Chuyển sang lưu trữ điện tử trên đám mây giúp lược bỏ được nhu cầu xây dựng tiêu chí và hướng dẫn tự đánh giá.",
        "explanation": "Sai. Lưu trữ số chỉ mở rộng khả năng đa phương tiện và chia sẻ; hồ sơ điện tử vẫn đòi hỏi đầy đủ 9 thành phần cấu trúc (mục tiêu, tiêu chí, chú giải, tự đánh giá — 3.1.7.3–3.1.7.4).",
        "correction": "Hồ sơ điện tử vẫn bắt buộc có đầy đủ tiêu chí và hướng dẫn tự đánh giá như hồ sơ giấy.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Khối lượng 12 tệp càng nhiều sẽ tự động nâng cao độ giá trị và tính thuyết phục của hồ sơ học tập dự án.",
        "explanation": "Sai. Số lượng nhiều nhưng không gắn mục tiêu và không có chú giải dễ gây loãng, biến hồ sơ thành tập gom nhặt hình thức (3.1.7.3, 3.1.7.6).",
        "correction": "Độ giá trị phụ thuộc tính tiêu biểu và sự gắn kết tiêu chí của minh chứng chứ không phụ thuộc số lượng tệp.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "**Hồ sơ học tập điện tử (e-Portfolio)** vẫn phải tuân thủ **logic 4 khâu** (mục đích → minh chứng → tiêu chí → phản hồi); thiếu chú giải và phản tư sẽ biến nó thành kho chứa tệp.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.5.4 & Chương 3, mục 3.1.7.3–3.1.7.4, 3.1.7.6"
  },
  {
    "id": "COMM005-VDC-TF-027",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong hội thảo chuyên môn liên tổ, ba giáo viên chia sẻ lựa chọn phương pháp đánh giá chủ đạo cho ba yêu cầu cần đạt đặc thù khác nhau:",
    "tasks": [
      {
        "label": "Âm nhạc 7",
        "text": "Đánh giá khả năng hát đúng cao độ, tiết tấu của một bài hát mới bằng phiếu điền khuyết nốt nhạc trên giấy."
      },
      {
        "label": "Vật lí 10",
        "text": "Đánh giá năng lực lắp đặt thí nghiệm rơi tự do thông qua câu trả lời tự luận mô tả quy trình thí nghiệm."
      },
      {
        "label": "Tiếng Anh 11",
        "text": "Phối hợp hỏi – đáp giao tiếp trực tiếp, sản phẩm đoạn ghi âm thuyết trình và bài viết ngắn để đánh giá năng lực ngôn ngữ."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về đa dạng hóa phương pháp đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Mỗi phương pháp đánh giá đều có giới hạn đo lường riêng nên cần phối hợp để bù trừ điểm mù theo đặc thù môn học.",
        "explanation": "Đúng. Đối chiếu Chương 2 (2.2.1–2.2.5) cùng mục 1.2.2.4 và 1.2.2.9, không phương pháp nào bao quát hết mọi loại năng lực; cần phối hợp linh hoạt theo đặc thù môn học và mục tiêu."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Cách làm ở môn Âm nhạc 7 đo đúng mục tiêu hát đúng cao độ nhờ bài viết kiểm tra kiến thức nhạc lí liên quan.",
        "explanation": "Sai. Phiếu điền nốt nhạc đo nhận thức kí hiệu nhạc lí trên giấy, không đo được kĩ năng phát âm và hát đúng cao độ thực tế (1.2.2.1, 1.2.2.9).",
        "correction": "Cần dùng quan sát/nghe trực tiếp phần thể hiện giọng hát hoặc sản phẩm ghi âm để đo cao độ, tiết tấu.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Ở môn Vật lí 10, mô tả đúng quy trình trên giấy đã tương đương minh chứng học sinh thao tác chuẩn trên bộ thí nghiệm.",
        "explanation": "Sai. Biết mô tả quy trình lí thuyết không bảo đảm thực hiện thao tác đo, căn chỉnh thiết bị chính xác; cần bổ sung quan sát thực hành (1.2.2.1, 2.2.2).",
        "correction": "Cần kết hợp quan sát thực hành trực tiếp thay vì chỉ dựa vào bài viết mô tả quy trình.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Cách phối hợp ba phương pháp ở môn Tiếng Anh 11 phản ánh đúng tinh thần toàn diện và thích hợp với mục tiêu đa kĩ năng.",
        "explanation": "Đúng. Kết hợp hỏi – đáp (tương tác), sản phẩm ghi âm (nói, tự rèn) và kiểm tra viết (cấu trúc, diễn đạt) giúp thu thập minh chứng toàn diện cho năng lực ngôn ngữ (1.2.2.4, 1.2.2.9)."
      }
    ],
    "takeaway": "**Đa dạng hóa phương pháp** không phải đổi mới hình thức cho phong phú, mà nhằm **bù trừ điểm mù đo lường** theo đúng đặc thù từng môn học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.4, 1.2.2.9 & Chương 2, mục 2.2.1–2.2.5"
  },
  {
    "id": "COMM005-VDC-TF-028",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong1",
      "chuong2"
    ],
    "sub": "pp-quan-sat",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết **Tranh biện về trách nhiệm công dân số** (GDCD 11, sĩ số 45 học sinh), giáo viên đứng phía trước bục giảng nghe tranh biện mà không dùng phiếu ghi chép tại chỗ. Hết giờ học (cuối buổi chiều), giáo viên mới nhớ lại và chấm điểm phản biện, thái độ lắng nghe cho cả lớp.",
    "tasks": [
      {
        "label": "Bối cảnh vật lí",
        "text": "Lớp 45 học sinh, dãy bàn cuối khuất tầm nhìn và giáo viên theo dõi một mình không có công cụ ghi nhận."
      },
      {
        "label": "Thời điểm ghi điểm",
        "text": "Chấm lại toàn bộ sau tiết học dựa vào trí nhớ cá nhân."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các nguồn sai số khi quan sát lớp đông:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dựa vào trí nhớ ngay sau tiết học đảm bảo độ chính xác cao vì thông tin vẫn còn mới trong ngày dạy.",
        "explanation": "Sai. Sau 45 phút nghe nhiều lượt phát biểu trên lớp 45 học sinh, trí nhớ dễ bỏ sót chi tiết và thiên về ấn tượng đầu – cuối hoặc em phát biểu nổi bật (2.2.2.5, 1.3.6).",
        "correction": "Cần ghi chép ngay tại thời điểm quan sát bằng bảng kiểm hoặc phiếu ngắn để giảm sai số trí nhớ.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Đứng cố định trên bục giảng đủ giúp giáo viên thu nhận công bằng biểu hiện lắng nghe của cả dãy bàn cuối lớp.",
        "explanation": "Sai. Hiệu ứng vị trí chỗ ngồi khiến học sinh ngồi gần dễ được chú ý hơn, trong khi học sinh dãy cuối dễ bị bỏ lỡ hoặc suy diễn sai hành vi (2.2.2.5, 2.2.3.5).",
        "correction": "Giáo viên cần di chuyển linh hoạt và thu hẹp số đối tượng quan sát trọng tâm mỗi tiết.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Cố gắng chấm đồng loạt cả 45 học sinh trong một tiết làm quá tải quan sát, tăng rủi ro bỏ sót và cảm tính.",
        "explanation": "Đúng. Theo mục 2.2.2.4–2.2.2.5, một người khó quan sát kĩ toàn bộ 45 em cùng lúc; giải pháp hiệu quả là quan sát theo mẫu/nhóm mục tiêu kết hợp phiếu tự đánh giá hoặc đồng đẳng."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Cảm giác mệt mỏi vào tiết cuối buổi chiều chỉ ảnh hưởng sức khỏe giáo viên, không tác động tới kết quả đánh giá.",
        "explanation": "Sai. Theo mục 1.3.5–1.3.6 và 2.2.2.5, yếu tố tâm sinh lí của người đánh giá như mệt mỏi, vội vàng dễ làm giảm sự tập trung và tính nhất quán khi ghi nhận.",
        "correction": "Tâm lí mệt mỏi của giáo viên trực tiếp làm suy giảm độ ổn định và khách quan khi quan sát.",
        "misconceptionTag": "subject-confusion"
      }
    ],
    "takeaway": "Để kiểm soát sai số trong **quan sát và hỏi – đáp lớp đông**, cần **phiếu ghi tại chỗ**, di chuyển quan sát thay vì đứng cố định và **luân phiên đối tượng** thay vì ôm cả lớp.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.5–1.3.6 & Chương 2, mục 2.2.2.4–2.2.2.5, 2.2.3.5"
  },
  {
    "id": "COMM005-VDC-TF-029",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong kì kiểm tra giữa kì I môn Hóa học lớp 10 (cùng phạm vi 3 chương, 45 phút, đều dùng câu trắc nghiệm nhiều lựa chọn chấm máy), hai giáo viên P và Q xây dựng hai ma trận đề độc lập cho hai lớp học lực tương đương:\n\n| Tiêu chí thiết kế ma trận | Đề của giáo viên P | Đề của giáo viên Q |\n| :--- | :---: | :---: |\n| Tỉ trọng Chương 1 / 2 / 3 | 60% / 25% / 15% | 25% / 35% / 40% |\n| Mức Biết / Hiểu / Vận dụng | 70% / 20% / 10% | 30% / 40% / 30% |\n| Nguồn ngữ liệu câu hỏi | Tái hiện câu hỏi ôn tập quen thuộc | Tình huống thực nghiệm mới |\n\nKết quả lớp thầy P có điểm trung bình 8,3, lớp cô Q đạt 6,4 dù hai lần quét chấm máy ở mỗi lớp trùng khớp 100%.",
    "tasks": [
      {
        "label": "Thống kê chấm máy",
        "text": "Quét phiếu lặp lại 2 lần trên mỗi lớp đều cho kết quả điểm từng học sinh trùng khớp nhau."
      },
      {
        "label": "Độ lệch điểm TB",
        "text": "Điểm trung bình lớp thầy P cao hơn lớp cô Q gần 2 điểm trên thang 10."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về yếu tố chủ quan trong đề trắc nghiệm khách quan:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Chấm bằng máy quét phiếu trùng khớp giữa các lần chấm chứng tỏ hai đề kiểm tra đều đạt tính khách quan cao.",
        "explanation": "Sai. Theo mục 3.1.1.3.b1, trắc nghiệm khách quan chủ yếu chỉ cách cho điểm không phụ thuộc người chấm. Chấm máy trùng khớp không chứng minh công cụ và ma trận đều khách quan (1.2.2.2).",
        "correction": "Chấm máy trùng khớp mới bảo đảm tính khách quan khâu xử lí điểm, chưa loại trừ chủ quan khâu thiết kế.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Yếu tố chủ quan của người thiết kế vẫn tồn tại ở khâu xác định trọng số nội dung, mức nhận thức và phương án nhiễu.",
        "explanation": "Đúng. Quyết định tỉ trọng chương, tỉ lệ Biết – Hiểu – Vận dụng, chọn ngữ liệu quen hay mới và viết phương án nhiễu (3.1.3.5 Bước 3–4) đều chịu phán đoán chủ quan của người biên soạn."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Chênh lệch gần 2 điểm trung bình giữa hai lớp phản ánh trực tiếp hiệu quả dạy học vượt trội của giáo viên P.",
        "explanation": "Sai. Hai đề khác rõ về trọng số chương và mức độ tư duy (Biết 70% so với 30%). Quy kết thẳng chênh lệch điểm sang hiệu quả dạy học là suy luận sai bản chất đo lường (1.2.2.1, 3.1.3.2).",
        "correction": "Chênh lệch điểm chịu chi phối mạnh bởi độ lệch độ khó giữa hai ma trận đề, không tự phản ánh hiệu quả dạy học.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Kể cả khi dùng chung ma trận nhưng khác nhau về độ hấp dẫn phương án nhiễu, yếu tố chủ quan vẫn ảnh hưởng kết quả.",
        "explanation": "Đúng. Thao tác chuyển ô ma trận thành câu hỏi cụ thể và chọn độ hợp lí của các phương án nhiễu (3.1.3.5 Bước 4) vẫn mang dấu ấn chủ quan, làm lệch độ khó thực tế của hai đề."
      }
    ],
    "takeaway": "**Trắc nghiệm khách quan** chủ yếu khách quan ở **khâu chấm điểm**; yếu tố chủ quan của người biên soạn vẫn ẩn sâu trong **ma trận, ngữ liệu và phương án nhiễu**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1–1.2.2.2 & Chương 3, mục 3.1.1.3.b1, 3.1.3.2, 3.1.3.5 (B1–4)"
  },
  {
    "id": "COMM005-VDC-TF-030",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong môn Khoa học tự nhiên lớp 8 (chủ đề **Thí nghiệm đo tốc độ phản ứng**), một nhóm giáo viên thực hiện bốn thao tác thiết kế công cụ đánh giá:",
    "tasks": [
      {
        "label": "Thao tác 1",
        "text": "Dùng bảng kiểm 6 thao tác \"Có/Không\", sau đó quy đổi tỉ lệ đạt 5/6 thành 8,3 điểm để ghi nhận kết quả thực hành."
      },
      {
        "label": "Thao tác 2",
        "text": "Dùng thang đánh giá dạng mô tả 4 mức rời rạc (mỗi mức một ô chữ riêng) và yêu cầu chấm vào khoảng giữa Mức 2 và Mức 3 cho trường hợp lưng chừng."
      },
      {
        "label": "Thao tác 3",
        "text": "Chọn thang mô tả 4 mức cho \"mức độ hợp tác nhóm\" và Rubric 4 mức cho \"bài báo cáo thí nghiệm\", rồi cho rằng hai công cụ khác nhau nhờ mốc từ 5 mức trở lên."
      },
      {
        "label": "Thao tác 4",
        "text": "Khi soạn các mức của Rubric bài báo cáo, nhóm viết từ Mức 1 (chưa đạt) rồi lần lượt lên Mức 2, Mức 3 và Mức 4 (xuất sắc)."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bốn thao tác thiết kế:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Thao tác 1 làm sai bản chất nhị phân vì bảng kiểm \"Có/Không\" không được phép quy đổi tỉ lệ tiêu chí đạt sang điểm số.",
        "explanation": "Sai. Theo mục 3.1.4.2, bảng kiểm chỉ ghi nhận Có hoặc Không nhưng có thể quy đổi tỉ lệ tiêu chí đạt thành điểm số khi cần cho điểm.",
        "correction": "Bảng kiểm vẫn cho phép quy đổi tỉ lệ tiêu chí đạt thành điểm số khi giáo viên cần lượng hóa kết quả.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Thao tác 2 phát huy ưu thế ghi nhận biểu hiện trung gian mà thang dạng mô tả nổi trội hơn thang đánh giá dạng đồ thị.",
        "explanation": "Sai. Theo mục 3.1.5.2.b, chính thang đánh giá dạng đồ thị (trục đường thẳng liên tục) mới có ưu thế đánh dấu (×) vào vị trí trung gian giữa hai mức; thang mô tả rời rạc không dành cho mục đích này.",
        "correction": "Thang dạng đồ thị mới nổi trội ở khả năng đánh dấu biểu hiện trung gian giữa hai mức.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Cả hai công cụ ở Thao tác 3 đều thường giới hạn 3–5 mức để bảo đảm khả năng phân biệt và độ tin cậy.",
        "explanation": "Đúng. Theo mục 3.1.5.5 Bước 3 và 3.1.6.3 Bước 3, cả thang đánh giá lẫn Rubric đều nên giới hạn 3–5 mức; điểm khác nhau nằm ở cấu trúc ma trận đa tiêu chí kèm mô tả căn cứ (3.1.6.1)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Thao tác 4 thực hiện đúng trình tự chuẩn trong giáo trình là viết mức thấp nhất trước, lên dần trung gian rồi tới xuất sắc.",
        "explanation": "Sai. Theo mục 3.1.6.3 Bước 3, khi viết mô tả mức độ Rubric nên bắt đầu từ mức cao nhất (xuất sắc), tiếp đến mức thấp nhất (cần cải thiện), sau đó mới hoàn thiện các mức trung gian.",
        "correction": "Trình tự chuẩn là viết mức cao nhất trước, tiếp theo mức thấp nhất, rồi mới điền các mức trung gian.",
        "misconceptionTag": "sequence-error"
      }
    ],
    "takeaway": "Cần nắm chắc ranh giới kĩ thuật: **bảng kiểm** quy đổi điểm được, **thang đồ thị** ghi điểm trung gian, **3–5 mức** là chuẩn chung và Rubric viết theo thứ tự **cao → thấp → giữa**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.4.2, 3.1.5.2.b–c, 3.1.5.5, 3.1.6.1 & 3.1.6.3"
  },
  {
    "id": "COMM005-VDC-TF-031",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong đợt rà soát hồ sơ đề kiểm tra cuối học kì I môn Toán lớp 11 (gồm tệp **Ma trận**, **Bản đặc tả**, **Đề phát cho học sinh** và **Đáp án – Hướng dẫn chấm**), tổ chuyên môn ghi nhận bốn ý kiến khác nhau:",
    "tasks": [
      {
        "label": "Ý kiến (1)",
        "text": "Tệp Đề phát cho học sinh bị xem là thiếu cấu trúc chuẩn vì không in kèm bảng ma trận và bản đặc tả ở trang đầu tờ đề."
      },
      {
        "label": "Ý kiến (2)",
        "text": "Ma trận trả lời câu hỏi \"đánh giá cái gì và bao nhiêu\", còn bản đặc tả trả lời \"đánh giá bằng cách nào, dạng câu ra sao\"."
      },
      {
        "label": "Ý kiến (3)",
        "text": "Do thời lượng 90 phút chặt, người ra đề lược phần mô hình hóa khó và thay bằng câu biến đổi công thức dễ biên soạn."
      },
      {
        "label": "Ý kiến (4)",
        "text": "Đáp án – Hướng dẫn chấm dù lưu tách khỏi tờ đề thi phát cho học sinh vẫn là bộ phận cấu thành không thể tách rời của đề kiểm tra."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bốn ý kiến chuyên môn trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Ý kiến (1) đúng vì mọi thành tố thiết kế của đề kiểm tra cần in tường minh ngay trên tờ đề học sinh cầm làm bài.",
        "explanation": "Sai. Theo mục 3.1.3.3, khác với yếu tố thiết kế (mục tiêu, ma trận), trên tờ đề cuối cùng các yếu tố đó không xuất hiện tường minh mà được chuyển hóa thành cấu trúc bề mặt (thông tin chung, câu hỏi, phân bố điểm, hướng dẫn làm bài).",
        "correction": "Ma trận và bản đặc tả nằm ở lớp thiết kế nội bộ, không bắt buộc in lên tờ đề phát cho học sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Ý kiến (2) phân định đúng chức năng riêng biệt giữa ma trận đề kiểm tra và bản đặc tả đề kiểm tra ở Bước 3.",
        "explanation": "Đúng. Theo mục 3.1.3.5 Bước 3.2, ma trận phân bổ trọng số (đánh giá cái gì, bao nhiêu), còn bản đặc tả cụ thể hóa dạng câu hỏi và yêu cầu đánh giá (bằng cách nào, ra sao)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Ý kiến (3) hợp lí vì các nội dung dễ viết thành câu hỏi rõ ràng sẽ giúp bài kiểm tra nâng cao độ giá trị nội dung.",
        "explanation": "Sai. Theo mục 3.1.3.5 Bước 1, đề kiểm tra có giá trị khi đo đúng những mục tiêu học tập quan trọng, thay vì những nội dung dễ kiểm tra nhưng ít giá trị đối với quá trình học.",
        "correction": "Cần ưu tiên mục tiêu trọng tâm (kể cả mô hình hóa khó) thay vì thay bằng câu dễ soạn để bảo vệ độ giá trị.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Ý kiến (4) chính xác vì đáp án và hướng dẫn chấm quyết định cách diễn giải minh chứng, bảo đảm nhất quán và công bằng.",
        "explanation": "Đúng. Theo mục 3.1.3.3 (mục 4), đáp án và hướng dẫn chấm tuy tách khỏi tờ đề phát cho học sinh nhưng là bộ phận cấu thành không thể tách rời của đề kiểm tra."
      }
    ],
    "takeaway": "Cấu trúc đề gồm cả phần **bề mặt** (tờ đề) và phần **ẩn** (ma trận, đặc tả, đáp án – hướng dẫn chấm); ưu tiên **mục tiêu trọng tâm**, không chạy theo câu dễ soạn.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.3.3 & 3.1.3.5 (B1 & B3)"
  },
  {
    "id": "COMM005-VDC-TF-032",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi chuẩn bị dạy chủ đề **Công, năng lượng và hiệu suất cơ học** (Vật lí lớp 10), một nhóm sinh viên sư phạm đối chiếu hai mệnh đề viết và hai khung quy trình trong giáo trình:",
    "tasks": [
      {
        "label": "Mệnh đề (A)",
        "text": "\"Xác định mức độ hiểu nguyên lí bảo toàn năng lượng của học sinh để kịp thời bổ trợ nhóm còn lúng túng trước bài tiếp theo.\""
      },
      {
        "label": "Mệnh đề (B)",
        "text": "\"Kiểm tra học sinh tính đúng công cơ học, công suất và hiệu suất của ròng rọc trong bài toán nâng vật thực tế (15 phút).\""
      },
      {
        "label": "Đối chiếu (C)",
        "text": "So sánh \"quy trình đánh giá 8 bước ở Chương 1\" và \"4 bước lập kế hoạch đánh giá ở Chương 3\"."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về hai mệnh đề và hai khung quy trình:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Mệnh đề (A) diễn đạt đúng bản chất của mục đích đánh giá, trả lời câu hỏi đánh giá để làm gì thay vì mục tiêu bài học.",
        "explanation": "Đúng. Theo mục 1.3.1, mục đích đánh giá không phải mục tiêu bài học, mà trả lời: đánh giá để biết điều gì và dùng kết quả vào việc gì (điều chỉnh, hỗ trợ, tổng kết)."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Mệnh đề (B) cụ thể hóa (A) thành mục tiêu đánh giá đo lường được gắn trực tiếp với minh chứng quan sát ở người học.",
        "explanation": "Đúng. Theo mục 1.3.2, mục tiêu đánh giá cụ thể hóa mục đích thành hành vi, biểu hiện quan sát và đo lường được theo khung SMART (tính đúng công, công suất, hiệu suất ròng rọc trong 15 phút)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Quy trình 8 bước hướng dẫn tiến hành một hoạt động đánh giá, còn 4 bước hướng dẫn thiết kế bản kế hoạch tổng thể cả chủ đề.",
        "explanation": "Đúng. Mục 3.2.1 phân biệt rõ: mục 1.3 trình bày các bước tiến hành một hoạt động đánh giá, còn mục 3.2.1 là thao tác lập bảng kế hoạch tổng thể cho cả chủ đề."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Vì cùng bắt đầu từ mục tiêu và chọn công cụ, quy trình 4 bước thực chất là bản rút gọn của quy trình đánh giá 8 bước.",
        "explanation": "Sai. Mục 3.2.1 khẳng định 4 bước lập kế hoạch không lặp lại hay rút gọn các bước tiến hành, xử lí, phản hồi của mục 1.3 mà đảm nhiệm khâu thiết kế ma trận tổng thể trước khi triển khai.",
        "correction": "Bốn bước ở Chương 3 không rút gọn quy trình 8 bước mà là khâu lập bản thiết kế tổng thể cả chủ đề.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "**Mục đích** trả lời \"để làm gì\", **mục tiêu** cụ thể hóa hành vi đo được; **4 bước lập kế hoạch** (Ch.3) thiết kế ma trận tổng thể, khác với **8 bước thực thi** (Ch.1).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.1–1.3.2 & Chương 3, mục 3.2.1"
  },
  {
    "id": "COMM005-VDC-TF-033",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Đô thị hóa xanh** (Địa lí lớp 10), giáo viên xây dựng bốn câu hỏi tự luận cho phiếu học tập cuối chủ đề:",
    "tasks": [
      {
        "label": "Câu 1",
        "text": "\"Hãy trình bày ba đặc điểm cơ bản của quá trình đô thị hóa tại các nước đang phát triển.\""
      },
      {
        "label": "Câu 2",
        "text": "\"Em có nhận xét gì về chất lượng không gian cây xanh tại khu vực nơi em đang sinh sống?\""
      },
      {
        "label": "Câu 3",
        "text": "\"Điều gì sẽ xảy ra với giao thông và khí hậu đô thị nếu thành phố giảm một nửa diện tích công viên?\""
      },
      {
        "label": "Câu 4",
        "text": "\"Nếu là thành viên hội đồng quy hoạch trẻ, em sẽ đề xuất giải pháp nào để cân bằng nhà ở và mảng xanh? Lí giải lựa chọn đó.\""
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại câu hỏi tự luận:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Câu 1 là tự luận đóng có cấu trúc chặt, hướng tới câu trả lời cụ thể dễ chấm nhất quán theo ý chính.",
        "explanation": "Đúng. Theo mục 3.1.1.3.a2, câu tự luận đóng giới hạn phạm vi trong các ý chính bài học, giúp kiểm tra hiểu và dễ đảm bảo tính khách quan khi chấm."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Câu 2 và Câu 3 thuộc cùng kiểu câu hỏi mở hành động vì đều liên quan tới trải nghiệm đời sống của học sinh.",
        "explanation": "Sai. Theo mục 3.1.1.3.a2, Câu 2 là kiểu mở hỏi ý kiến (nêu nhận xét, quan điểm), Câu 3 là kiểu mở giả định (\"Điều gì sẽ xảy ra nếu...\"), còn Câu 4 mới là kiểu mở hành động (đề xuất giải pháp).",
        "correction": "Câu 2 là mở hỏi ý kiến, Câu 3 là mở giả định; chỉ Câu 4 thuộc kiểu mở hành động.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Câu 3 khơi gợi tư duy vượt khỏi bối cảnh hiện tại, còn Câu 4 đòi hỏi đề xuất giải pháp kèm lập luận bảo vệ.",
        "explanation": "Đúng. Đúng đặc trưng phân biệt kiểu câu hỏi mở giả định (dự đoán hệ quả ngoài tình huống hiện tại) và mở hành động (đưa giải pháp, ý tưởng có lí giải — 3.1.1.3.a2)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Khi chấm Câu 3 và Câu 4, hướng dẫn chấm cần mở biên độ ghi nhận nhiều phương án hợp lí qua các tiêu chí rõ ràng.",
        "explanation": "Đúng. Theo mục 3.1.3.5 Bước 5.2, câu tự luận mở không chấm máy móc theo một đáp án duy nhất mà cần chấp nhận lập luận hợp lí dựa trên tiêu chí hoặc Rubric."
      }
    ],
    "takeaway": "Cần phân biệt **tự luận đóng** với các kiểu **tự luận mở** (*hỏi ý kiến, giả định, hành động, lấy thông tin*) để chọn đúng hướng dẫn chấm tương ứng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3.a2 & 3.1.3.5 (B5.2)"
  },
  {
    "id": "COMM005-VDC-TF-034",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi thẩm định bản nháp đề kiểm tra môn Sinh học lớp 11 (chủ đề **Tuần hoàn và miễn dịch**), tổ chuyên môn phát hiện bốn câu hỏi trắc nghiệm khách quan mẫu sau:",
    "tasks": [
      {
        "label": "Câu Đúng/Sai",
        "text": "\"Hệ tuần hoàn hở có áp lực máu thấp nên tốc độ máu chảy rất nhanh.\" (2 mệnh đề ghép trong 1 ý Đúng/Sai)"
      },
      {
        "label": "Câu Điền khuyết",
        "text": "Trích nguyên văn một câu dài trong sách giáo khoa, đục 7 chỗ trống và kẻ độ dài dòng chấm tỉ lệ theo số chữ của từng đáp án."
      },
      {
        "label": "Câu Ghép đôi",
        "text": "Cột A có 5 tên cơ quan, cột B có 5 chức năng tương ứng vừa khít (5–5) trộn lẫn cả nội dung tiêu hóa và miễn dịch."
      },
      {
        "label": "Câu Trả lời ngắn",
        "text": "\"Nêu giá trị tốc độ dẫn truyền xung thần kinh trung bình.\" (Không ghi rõ đơn vị tính hay yêu cầu làm tròn.)"
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật ở bốn câu hỏi:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Câu Đúng/Sai ghép hai mệnh đề ngược tính đúng – sai vào một ý giúp tăng độ phân hóa mà không gây mơ hồ.",
        "explanation": "Sai. Theo mục 3.1.1.3.b2, mỗi nhận định Đúng/Sai cần rõ ràng một ý chính; ghép một vế đúng với một vế sai gây nhập nhằng, đánh đố thay vì đo hiểu biết khoa học.",
        "correction": "Nên tách mỗi nhận định thành một ý đơn rõ ràng để học sinh xác định dứt khoát đúng hoặc sai.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Đục 7 chỗ trống nguyên văn sách giáo khoa và kẻ độ dài theo đáp án là kĩ thuật chuẩn giúp học sinh nhớ chính xác bài.",
        "explanation": "Sai. Theo mục 3.1.1.3.b2, điền khuyết nên giữ khoảng 3–5 chỗ trống từ khóa cốt lõi, tránh trích nguyên văn gây học vẹt và nên để độ dài chỗ trống bằng nhau tránh lộ manh mối.",
        "correction": "Nên diễn đạt lại câu mới, đục 3–5 từ khóa trọng tâm và kẻ các khoảng trống dài bằng nhau.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Câu Ghép đôi mắc hai lỗi: hai cột bằng số lượng dễ đoán loại trừ và trộn nội dung không cùng chủ đề đồng nhất.",
        "explanation": "Đúng. Theo mục 3.1.1.3.b2, cột phương án chọn nên nhiều hơn cột câu dẫn để tránh đoán loại trừ cặp cuối, đồng thời mọi mục trong cùng câu ghép đôi cần đồng nhất về chủ đề."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Câu Trả lời ngắn bỏ qua đơn vị và quy ước làm tròn là phù hợp nhằm mở rộng quyền tự trình bày linh hoạt của học sinh.",
        "explanation": "Sai. Theo mục 3.1.1.3.b2, câu trả lời ngắn cần quy định rõ định dạng đáp án (đơn vị đo, số chữ số thập phân) để tránh khó khăn và sai lệch khi chấm.",
        "correction": "Cần ghi rõ đơn vị tính và yêu cầu làm tròn ở câu trả lời ngắn để chấm khách quan, nhất quán.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Kiểm soát lỗi kĩ thuật TNKQ đòi hỏi: **Đ/S đơn ý**, **Điền khuyết 3–5 chỗ dài bằng nhau**, **Ghép đôi lệch cột đồng chủ đề** và **Trả lời ngắn rõ định dạng**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3.b2"
  },
  {
    "id": "COMM005-VDC-TF-035",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Xác suất thực nghiệm** (Toán 9), một giáo viên gán nhãn \"Mức Vận dụng cao\" cho câu hỏi sau vì có bối cảnh đời sống: *\"Tại căng-tin trường, trong 200 lượt học sinh chọn đồ uống có 50 lượt chọn sữa tươi. Hỏi công thức tính xác suất thực nghiệm của biến cố chọn sữa tươi là gì và tỉ số đó bằng bao nhiêu?\"* (Ngay dưới câu hỏi, đề in sẵn khung gợi ý công thức `n(A)/n`.)",
    "tasks": [
      {
        "label": "Bối cảnh đề",
        "text": "Gắn số liệu lượt mua đồ uống thực tế tại căng-tin trường học."
      },
      {
        "label": "Thao tác thực chất",
        "text": "Chỉ cần chép lại công thức được gợi ý và thực hiện phép chia 50 / 200."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại mức độ nhận thức:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Dù có bối cảnh căng-tin, câu hỏi trên thực chất chỉ dừng ở mức Nhận biết hoặc Thông hiểu cơ bản theo thang ba mức.",
        "explanation": "Đúng. Theo mục 3.1.1.3.c (khung Biết – Hiểu – Vận dụng), mức độ nhận thức do thao tác tư duy thực chất quyết định; nhắc lại công thức có sẵn và thay 1 phép chia trực tiếp chưa đạt mức Vận dụng."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Cứ đưa thêm tên địa điểm, nhân vật hoặc số liệu thực tế vào phần dẫn thì câu hỏi tự động đạt chuẩn đánh giá vận dụng.",
        "explanation": "Sai. Vỏ bối cảnh đời sống không tự nâng bậc nhận thức nếu học sinh không phải phân tích tình huống, lựa chọn mô hình hay giải quyết vấn đề mới (1.5.3.1, 3.1.1.3.c).",
        "correction": "Chỉ khi nhiệm vụ đòi hỏi huy động kiến thức xử lí vấn đề chưa có khuôn mẫu sẵn mới thực sự đạt mức Vận dụng.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Khung gợi ý công thức `n(A)/n` ngay dưới đề giúp tăng độ khó tư duy nhờ buộc học sinh đối chiếu kí hiệu toán học.",
        "explanation": "Sai. In sẵn công thức đã gỡ bỏ khâu truy xuất và lựa chọn công cụ toán học, làm hạ bậc nhận thức của câu hỏi xuống mức thay số cơ học (3.1.1.3.c).",
        "correction": "Gợi ý sẵn công thức làm giảm đáng kể yêu cầu tư duy từ hiểu/vận dụng xuống thao tác thay số.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Muốn nâng câu hỏi lên mức Vận dụng, có thể bỏ gợi ý công thức và yêu cầu dự đoán số hộp sữa nhập cho 600 lượt kèm giải thích.",
        "explanation": "Đúng. Khi bỏ gợi ý và yêu cầu dùng xác suất thực nghiệm ra quyết định dự trù hàng hóa kèm lập luận sai số thực tế, câu hỏi mới chuyển sang thao tác vận dụng."
      }
    ],
    "takeaway": "**Vỏ bối cảnh thực tế** không tự biến câu Biết/Hiểu thành Vận dụng; hãy xét **thao tác tư duy thực chất** học sinh phải tự thực hiện mà không có gợi ý công thức sẵn.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.5.3.1 & Chương 3, mục 3.1.1.3.c"
  },
  {
    "id": "COMM005-VDC-TF-036",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Kinh tế biển Việt Nam** (Địa lí 11), giáo viên biên soạn một bài tập đánh giá mới gồm tình huống số liệu sản lượng thủy sản ven biển 5 năm, câu hỏi yêu cầu phân tích nguyên nhân và đề xuất giải pháp. Tuy nhiên, bài tập chưa ghi rõ mục tiêu đánh giá, thời lượng thực hiện, yêu cầu định dạng sản phẩm nộp và được giao thẳng cho cả khối mà chưa rà soát thử.",
    "tasks": [
      {
        "label": "Phần đã có",
        "text": "Bối cảnh số liệu 5 năm, câu lệnh yêu cầu phân tích nguyên nhân và đề xuất giải pháp bền vững."
      },
      {
        "label": "Phần bị thiếu",
        "text": "Chưa xác định rõ mục tiêu đo, thời lượng làm bài, định dạng sản phẩm, hướng dẫn chấm và chưa thử nghiệm trước."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc và quy trình thiết kế bài tập:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Bài tập vẫn thiếu các thành phần cấu trúc thiết yếu như mục tiêu, yêu cầu sản phẩm và tiêu chí đánh giá đi kèm.",
        "explanation": "Đúng. Theo mục 3.1.2.2, một bài tập đánh giá đầy đủ cần có mục tiêu, bối cảnh/dữ liệu, nhiệm vụ rõ ràng, yêu cầu sản phẩm, điều kiện thực hiện và tiêu chí đánh giá."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Yêu cầu đề xuất giải pháp phát triển bền vững từ số liệu thực tạo đặc trưng bài tập mở và gắn với thực tiễn.",
        "explanation": "Đúng. Theo mục 3.1.2.4, bài tập mở không có một đáp án cố định mà khuyến khích học sinh phân tích dữ liệu thực và đề xuất hướng giải quyết sáng tạo."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dùng thẳng cho cả khối mà bỏ qua khâu rà soát, thử nghiệm giúp giữ nguyên độ bất ngờ và nâng cao tính giá trị của bài.",
        "explanation": "Sai. Theo mục 3.1.2.5, bước rà soát và thử nghiệm bài tập giúp phát hiện câu lệnh mơ hồ, dữ liệu thiếu chính xác hoặc thời lượng không phù hợp trước khi áp dụng rộng rãi.",
        "correction": "Bỏ khâu thử nghiệm làm tăng rủi ro lỗi diễn đạt, lệch thời lượng và suy giảm độ giá trị bài tập.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Có sẵn bảng số liệu sản lượng 5 năm là đủ làm bài tập hoàn chỉnh, chưa cần quy định thời lượng hay định dạng nộp.",
        "explanation": "Sai. Thiếu điều kiện thực hiện (thời lượng) và yêu cầu sản phẩm nộp khiến học sinh không rõ phạm vi bài làm và gây khó khăn cho chấm công bằng (3.1.2.2).",
        "correction": "Cần quy định rõ thời lượng và định dạng sản phẩm nộp để bảo đảm tính khả thi và công bằng khi chấm.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Một **bài tập đánh giá** chuẩn không chỉ có câu hỏi hay mà phải đủ **6 thành phần cấu trúc** và trải qua khâu **rà soát, thử nghiệm** trước khi giao diện rộng.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.2.2, 3.1.2.4 & 3.1.2.5"
  },
  {
    "id": "COMM005-VDC-TF-037",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong đợt soạn đề kiểm tra cuối học kì chủ đề **Pin điện và điện phân** (Hóa học 12) theo quy trình 6 bước, một giáo viên biên soạn toàn bộ đề thi xong rồi in sao ngay vào tối hôm trước ngày thi. Hướng dẫn chấm chi tiết được dự kiến viết lại sau khi đọc thử 5 bài làm đầu tiên của học sinh.",
    "tasks": [
      {
        "label": "Trình tự thực tế",
        "text": "Soạn câu hỏi → in đề ngay → sau khi thi mới đọc thử 5 bài để xây dựng hướng dẫn chấm."
      },
      {
        "label": "Bỏ qua bước 6",
        "text": "Không tổ chức thẩm định độc lập hay giải thử bấm giờ trước khi in sao chính thức."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình 6 bước thiết kế đề kiểm tra:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Trì hoãn viết hướng dẫn chấm tới sau khi đọc bài dễ khiến thang điểm bị bẻ cong theo câu trả lời phổ biến của học sinh.",
        "explanation": "Đúng. Theo mục 3.1.3.5 Bước 5, hướng dẫn chấm và đáp án phải được xây dựng song song hoặc ngay khi biên soạn đề để rà soát độ rõ ràng câu hỏi và bảo đảm chuẩn đánh giá khách quan."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Xây dựng hướng dẫn chấm sau khi đọc 5 bài đầu là kĩ thuật tối ưu để đề thi bám sát năng lực thực tế của lớp học.",
        "explanation": "Sai. Làm vậy biến chuẩn đánh giá thành chạy theo bài làm mẫu ngẫu nhiên, gây mất nhất quán giữa các bài và vi phạm tính khách quan (3.1.3.5 Bước 5, 1.2.2.2).",
        "correction": "Cần soạn đáp án – hướng dẫn chấm trước khi thi để giữ chuẩn đánh giá ổn định, công bằng.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Bỏ bước giải thử bấm giờ và thẩm định chéo làm tăng nguy cơ sai sót dữ liệu hóa học hoặc đề quá dài so với thời lượng.",
        "explanation": "Đúng. Theo mục 3.1.3.5 Bước 6 và nguyên tắc hiệu quả/khả thi (1.2.2.7), rà soát và thẩm định trước khi thi giúp phát hiện lỗi kĩ thuật, sai số đề và ước lượng chính xác thời gian làm bài."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Nếu giáo viên ra đề có nhiều năm kinh nghiệm giảng dạy thì có thể lược bỏ khâu thẩm định chéo ở Bước 6.",
        "explanation": "Sai. Người tự biên soạn thường mắc điểm mù với câu chữ do chính mình viết ra; thẩm định chéo bởi đồng nghiệp luôn cần thiết để phát hiện mơ hồ hoặc lệch ma trận (3.1.3.5 Bước 6).",
        "correction": "Kinh nghiệm cá nhân không thay thế được phản biện và thẩm định chéo của đồng nghiệp ở Bước 6.",
        "misconceptionTag": "subject-confusion"
      }
    ],
    "takeaway": "Trong **quy trình 6 bước thiết kế đề**, **đáp án – hướng dẫn chấm** phải soạn trước khi thi và **thẩm định, giải thử bấm giờ** là hàng rào chống lỗi đề.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.7 & Chương 3, mục 3.1.3.5"
  },
  {
    "id": "COMM005-VDC-TF-038",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi xây dựng thang đánh giá bài thuyết trình môn Tiếng Anh lớp 11, giáo viên tạo một **thang số từ 1 đến 9** không kèm mô tả ý nghĩa các mức ở giữa, đồng thời gộp *\"phát âm chuẩn và lập luận logic thuyết phục\"* vào chung một dòng tiêu chí.",
    "tasks": [
      {
        "label": "Thang đo dự thảo",
        "text": "Gồm 9 con số từ 1 (yếu nhất) tới 9 (mạnh nhất), không ghi mô tả hành vi cho từng mức."
      },
      {
        "label": "Cấu trúc tiêu chí",
        "text": "Ghép chung hai kĩ năng khác bản chất (phát âm tiếng Anh và lập luận logic) trên một dòng chấm."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật xây dựng thang đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Chia 9 mức số giúp tăng độ phân hóa và bảo đảm hai giáo viên chấm độc lập dễ cho ra cùng một con số điểm.",
        "explanation": "Sai. Theo mục 3.1.5.5 Bước 3, thang đánh giá nên giới hạn 3–5 mức; chia tới 9 mức không có mô tả khiến người chấm khó phân biệt ranh giới giữa 5, 6, 7 làm giảm mạnh độ tin cậy.",
        "correction": "Nên rút xuống 3–5 mức có mốc mô tả rõ để nâng độ nhất quán giữa các người chấm.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Gộp phát âm và lập luận vào một tiêu chí gây bế tắc khi học sinh nói phát âm tốt nhưng nội dung lập luận rời rạc.",
        "explanation": "Đúng. Theo mục 3.1.5.5, mỗi tiêu chí phải đơn trị, rõ ràng một khía cạnh biểu hiện để phản ánh chính xác điểm mạnh, điểm yếu và dễ đưa ra phản hồi cải thiện."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Thang đánh giá dạng số cho phép người chấm diễn giải ý nghĩa từng mức chi tiết và nhất quán hơn thang dạng mô tả.",
        "explanation": "Sai. Theo mục 3.1.5.2.a & c, thang dạng số dễ bị hiểu khác nhau giữa các người chấm; thang dạng mô tả có câu từ mô tả cụ thể từng mức nên diễn giải nhất quán hơn.",
        "correction": "Thang dạng mô tả có độ nhất quán diễn giải cao hơn thang dạng số vì cụ thể hóa từng mức độ.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Nếu chuyển sang thang mô tả 4 mức và tách đôi tiêu chí trên, học sinh cũng dễ tự đối chiếu để biết cần sửa kĩ năng nào.",
        "explanation": "Đúng. Tiêu chí đơn trị kèm 4 mức mô tả hành vi cụ thể giúp cả giáo viên chấm tin cậy lẫn học sinh nhận diện rõ cần rèn phát âm hay lập luận (3.1.5.2.c, 3.1.5.5)."
      }
    ],
    "takeaway": "Thang đánh giá hiệu quả cần **tiêu chí đơn trị**, giới hạn **3–5 mức độ** và ưu tiên **thang mô tả** khi cần độ nhất quán và phản hồi rõ cho người học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.5.2 & 3.1.5.5"
  },
  {
    "id": "COMM005-VDC-TF-039",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Giáo viên Ngữ văn lớp 10 dùng một **phiếu đánh giá theo tiêu chí (Rubric)** cho bài báo cáo nghiên cứu văn học dân gian. Ở dòng tiêu chí *\"Chất lượng lập luận\"*, bốn mức được mô tả như sau: *Mức 4: Lập luận rất sâu sắc, thuyết phục; Mức 3: Lập luận khá sâu sắc; Mức 2: Lập luận ở mức trung bình; Mức 1: Lập luận yếu, thiếu thuyết phục.*",
    "tasks": [
      {
        "label": "Mục đích sử dụng",
        "text": "Giáo viên muốn chẩn đoán riêng từng điểm mạnh/yếu về tư liệu, lập luận, trích dẫn để hướng dẫn học sinh viết lại bản 2."
      },
      {
        "label": "Đặc điểm mô tả",
        "text": "Các mức chỉ thay đổi phó từ cảm tính (rất, khá, trung bình, yếu) mà không nêu minh chứng quan sát được."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật thiết kế Rubric:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Dùng các phó từ \"rất sâu sắc, khá sâu sắc, trung bình, yếu\" khiến ranh giới giữa các mức phụ thuộc cảm tính người chấm.",
        "explanation": "Đúng. Theo mục 3.1.6.3, mô tả mức chất lượng trong Rubric cần dùng ngôn ngữ hành vi/minh chứng quan sát được thay vì các tính từ, phó từ định tính mơ hồ."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Khi muốn chẩn đoán chi tiết từng tiêu chí để sửa bản thảo 2, giáo viên nên ưu tiên Rubric tổng thể hơn Rubric phân tích.",
        "explanation": "Sai. Theo mục 3.1.6.1–3.1.6.2, Rubric phân tích tách điểm và mô tả từng tiêu chí riêng nên tối ưu cho phản hồi chẩn đoán và sửa bài; Rubric tổng thể phù hợp chấm nhanh một mức chung.",
        "correction": "Rubric phân tích phù hợp hơn để chẩn đoán điểm mạnh, yếu từng thành tố khi sửa bản thảo.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Thay phó từ mơ hồ bằng tiêu chí định tính/định lượng cụ thể (số luận điểm có bằng chứng, cách phản biện) sẽ tăng độ tin cậy.",
        "explanation": "Đúng. Mô tả cụ thể bằng hành vi và minh chứng rõ trong bài viết giúp hai giáo viên khác nhau đọc cùng một bài đều cho kết quả gần nhau (3.1.6.3 Bước 3)."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Công bố Rubric cho học sinh sau khi đã thu bài báo cáo giúp hạn chế việc học sinh viết rập khuôn theo tiêu chí chấm.",
        "explanation": "Sai. Giáo trình (3.1.6.2–3.1.6.3) khuyến nghị công bố Rubric từ khi giao nhiệm vụ để định hướng rõ kì vọng và giúp học sinh tự đánh giá, điều chỉnh sản phẩm.",
        "correction": "Nên công bố Rubric ngay từ đầu khi giao nhiệm vụ để định hướng học tập và tự đánh giá.",
        "misconceptionTag": "timing-error"
      }
    ],
    "takeaway": "Rubric chuẩn tránh **phó từ mơ hồ** (*rất/khá/trung bình/yếu*), công bố **ngay từ đầu** và chọn **Rubric phân tích** khi mục tiêu là chẩn đoán, phản hồi sửa bài.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.6.1–3.1.6.4"
  },
  {
    "id": "COMM005-VDC-TF-040",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án **Thiết kế bài trình chiếu đa phương tiện** (Tin học 9), giáo viên cần đo ba yêu cầu khác bản chất: *(1)* Xác nhận tệp bài nộp có đủ 5 thao tác kĩ thuật bắt buộc (có chèn ảnh, biểu đồ, liên kết, hiệu ứng chuyển trang, lưu đúng định dạng); *(2)* Ghi nhanh mức độ thường xuyên tham gia thảo luận nhóm của từng em (Chưa bao giờ → Luôn luôn); *(3)* Đánh giá chiều sâu nội dung thông điệp, bố cục thị giác và sức thuyết phục khi báo cáo.",
    "tasks": [
      {
        "label": "Yêu cầu (1)",
        "text": "Kiểm tra sự hiện diện Có/Không của 5 thao tác kĩ thuật bắt buộc trên tệp."
      },
      {
        "label": "Yêu cầu (2)",
        "text": "Ghi nhận tần suất tham gia thảo luận nhóm qua nhiều buổi."
      },
      {
        "label": "Yêu cầu (3)",
        "text": "Chấm chất lượng phức hợp của sản phẩm đa tiêu chí kèm mô tả chi tiết từng mức độ."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về lựa chọn công cụ tương thích:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Dùng một phiếu Rubric phức tạp 5 tiêu chí × 4 mức cho Yêu cầu (1) là phương án tiết kiệm và phù hợp nhất.",
        "explanation": "Sai. Yêu cầu (1) chỉ đòi hỏi xác nhận sự hiện diện nhị phân Có/Không của các thao tác kĩ thuật bắt buộc nên bảng kiểm ngắn gọn là công cụ tối ưu và tiết kiệm nhất (3.1.4.2).",
        "correction": "Với thao tác nhị phân Có/Không, bảng kiểm phù hợp và tiết kiệm hơn nhiều so với Rubric.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung",
        "answer": true,
        "text": "Thang đánh giá tần suất phù hợp nhất cho Yêu cầu (2) vì cần đo mức độ thường xuyên thay vì xác nhận Có/Không.",
        "explanation": "Đúng. Theo mục 3.1.5.2–3.1.5.3, thang đánh giá phù hợp đo cường độ hoặc tần suất biểu hiện hành vi liên tục (như mức độ tham gia thảo luận)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Rubric là lựa chọn tối ưu cho Yêu cầu (3) vì tích hợp đa tiêu chí chất lượng kèm mô tả căn cứ chấm rõ ràng.",
        "explanation": "Đúng. Theo mục 3.1.6.1–3.1.6.2, sản phẩm phức hợp có tính mở (thông điệp, bố cục, thuyết phục) đòi hỏi Rubric với các mô tả hành vi phân bậc để chấm nhất quán."
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "thong-hieu",
        "answer": true,
        "text": "Phối hợp đúng cả ba công cụ trong một dự án giúp cân bằng giữa tính chính xác đo lường và tính khả thi thời gian.",
        "explanation": "Đúng. Chọn đúng công cụ cho đúng mục đích (nhị phân → bảng kiểm; tần suất → thang đo; chất lượng mở → Rubric) tránh lãng phí công sức và nâng độ giá trị (3.1.4–3.1.6, 1.2.2.7)."
      }
    ],
    "takeaway": "Nguyên tắc vàng chọn công cụ: **Có/Không → Bảng kiểm**; **tần suất/cường độ → Thang đánh giá**; **chất lượng phức hợp có tính mở → Rubric**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.4.2, 3.1.5.2 & 3.1.6.2"
  },
  {
    "id": "COMM005-VDC-TF-041",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên trình bày bảng kế hoạch đánh giá rút gọn cho chủ đề **Bảo tồn đa dạng sinh học** (Sinh học 12, 4 tiết) để tổ chuyên môn góp ý:\n\n| Yêu cầu cần đạt | Phương pháp | Công cụ | Thời điểm |\n| :--- | :--- | :--- | :--- |\n| 1. Nêu được các nguyên nhân suy giảm đa dạng sinh học | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 1 |\n| 2. Phân tích được số liệu thực trạng một khu bảo tồn | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 2 |\n| 3. Đề xuất kế hoạch hành động bảo tồn phù hợp địa phương | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 3 |\n| 4. Hình thành trách nhiệm bảo vệ thiên nhiên trong sinh hoạt | *(Bỏ trống)* | *(Bỏ trống)* | *(Bỏ trống)* |",
    "tasks": [
      {
        "label": "Đặc điểm kế hoạch",
        "text": "Toàn bộ 3 dòng đầu dùng kiểm tra viết TNKQ vào cuối tiết; dòng 4 phẩm chất bị để trống."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau khi đối chiếu 5 tiêu chí rà soát kế hoạch (mục 3.2.1):",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Kế hoạch vi phạm tiêu chí tính bao phủ vì yêu cầu cần đạt về phẩm chất trách nhiệm ở dòng 4 chưa có cách thu thập minh chứng.",
        "explanation": "Đúng. Theo mục 3.2.1, tính bao phủ đòi hỏi mọi yêu cầu cần đạt trọng tâm (kể cả phẩm chất) đều có phương án thu thập minh chứng."
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Kế hoạch đảm bảo tốt tiêu chí tính giá trị ở dòng 3 nhờ câu hỏi TNKQ chấm khách quan nhanh vào cuối tiết 3.",
        "explanation": "Sai. Yêu cầu đề xuất kế hoạch hành động phù hợp địa phương đòi hỏi sản phẩm/dự án hoặc câu tự luận mở kèm Rubric; dùng TNKQ đóng không đo đúng năng lực đề xuất giải pháp (3.2.1).",
        "correction": "Dòng 3 vi phạm tính giá trị vì TNKQ không đo đúng năng lực thiết kế kế hoạch hành động thực tiễn.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Kế hoạch đạt tiêu chí tính đa dạng do tổ chức kiểm tra đều đặn ba lần liên tiếp ở ba tiết học khác nhau.",
        "explanation": "Sai. Ba lần đều lặp lại đúng một phương pháp kiểm tra viết, một công cụ TNKQ và một chủ thể giáo viên chấm thì không bảo đảm tính đa dạng (3.2.1).",
        "correction": "Tính đa dạng đòi hỏi phối hợp nhiều phương pháp, công cụ và chủ thể đánh giá chứ không chỉ tăng số lần kiểm tra.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Bổ sung quan sát dài hạn cho dòng 4 và giao dự án nhỏ kèm Rubric cho dòng 3 giúp nâng đồng thời bao phủ, giá trị và đa dạng.",
        "explanation": "Đúng. Điều chỉnh như vậy vừa lấp khoảng trống phẩm chất (bao phủ), đo đúng năng lực đề xuất giải pháp (giá trị) vừa đa dạng hóa phương pháp và công cụ (3.2.1)."
      }
    ],
    "takeaway": "Khi rà soát **bảng kế hoạch đánh giá**, phải kiểm tra đủ **5 tiêu chí**: tính bao phủ, tính giá trị, tính đa dạng, tính khả thi và gắn kết tiến trình dạy học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.2.1"
  },
  {
    "id": "COMM005-VDC-TF-042",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong3"
    ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong đề kiểm tra 45 phút môn Vật lí lớp 11, tổ chuyên môn soi kĩ hai câu trắc nghiệm nhiều lựa chọn liên tiếp nhau:\n- **Câu 14:** *\"Tính tổng trở Z của đoạn mạch theo các số liệu trên.\"* (4 lựa chọn đều dài 8–10 kí tự).\n- **Câu 15:** *\"Từ giá trị Z vừa tìm được ở Câu 14, phát biểu nào sau đây không đúng về dòng điện trong mạch?\"* (Trong đó phương án B dài 38 từ giải thích tỉ mỉ các điều kiện cộng hưởng, còn ba phương án nhiễu A, C, D chỉ dài 7–10 từ cụt ngủn.)",
    "tasks": [
      {
        "label": "Liên kết câu",
        "text": "Dữ kiện đầu vào của Câu 15 phụ thuộc trực tiếp vào đáp án số vừa tính ở Câu 14."
      },
      {
        "label": "Hình thức Câu 15",
        "text": "Chứa từ phủ định \"không\" viết thường bình thường; phương án B dài gấp 4 lần các phương án nhiễu."
      }
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật và hệ quả đo lường:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "cognitiveLevel": "van-dung-cao",
        "answer": false,
        "text": "Liên kết Câu 15 với kết quả Câu 14 giúp tăng độ logic liền mạch và đảm bảo đo lường độc lập từng yêu cầu cần đạt.",
        "explanation": "Sai. Theo mục 3.1.1.3.b2, cần tránh câu hỏi phụ thuộc dây chuyền vì làm sai Câu 14 kéo theo mất điểm oan ở Câu 15, làm méo khả năng đo độc lập năng lực ở Câu 15.",
        "correction": "Cần tách độc lập dữ kiện cho Câu 15 để tránh sai một câu kéo sập dây chuyền câu sau.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "cognitiveLevel": "van-dung-cao",
        "answer": true,
        "text": "Từ \"không\" viết thường ở Câu 15 làm tăng rủi ro học sinh đọc sót và chọn ngược ý dù hiểu đúng kiến thức Vật lí.",
        "explanation": "Đúng. Theo mục 3.1.1.3.b2, nên hạn chế câu phủ định; nếu bắt buộc phải dùng thì cần in đậm hoặc viết nổi bật từ phủ định để tránh đo nhầm sự sơ suất khi đọc đề (1.2.2.2)."
      },
      {
        "id": "c",
        "key": "c",
        "cognitiveLevel": "thong-hieu",
        "answer": false,
        "text": "Phương án B dài và giải thích chi tiết hơn ba phương án kia là ưu điểm giúp đảm bảo tính rõ ràng và khách quan.",
        "explanation": "Sai. Chênh lệch độ dài quá lớn (38 từ so với 7–10 từ) là manh mối ngoài kiến thức dễ làm lộ đáp án đúng cho học sinh có mẹo đoán đề, vi phạm tính khách quan và công bằng (3.1.1.3.b2, 1.2.2.2–1.2.2.3).",
        "correction": "Cần cân bằng độ dài, cấu trúc ngữ pháp và mức độ chi tiết giữa cả bốn phương án.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "cognitiveLevel": "van-dung",
        "answer": false,
        "text": "Với câu hỏi phủ định như Câu 15, nên bổ sung thêm phương án \"Tất cả các đáp án trên đều đúng\" để tăng độ khó.",
        "explanation": "Sai. Giáo trình (3.1.1.3.b2) khuyến cáo tránh dùng phương án \"Tất cả đều đúng/sai\", đặc biệt dễ tạo mâu thuẫn logic khi kết hợp với câu hỏi có từ phủ định.",
        "correction": "Không sử dụng \"Tất cả đều đúng/sai\" vì dễ gây nhiễu mẹo làm bài và rối logic câu phủ định.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Khi biên soạn **TNKQ nhiều lựa chọn** cần: tránh **câu hỏi liên hoàn dây chuyền**, **in đậm từ phủ định**, cân bằng **độ dài các phương án** và không dùng *\"Tất cả đều đúng/sai\"*.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.2–1.2.2.3 & Chương 3, mục 3.1.1.3.b2"
  }
);

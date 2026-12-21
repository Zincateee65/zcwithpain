// =========================================================================
// PHẦN 2: CÂU HỎI ĐÚNG / SAI — TRỌN BỘ 60 CÂU (240 Ý NHẬN ĐỊNH)
// Môn: Đánh giá trong giáo dục (COMM005 — ĐHSP Hà Nội, Mô đun 3, GDPT 2018)
// Đã chuẩn hóa schema true_false_group, đủ 4 tasks và phân tầng NB → TH → VD → VDC
// =========================================================================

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
      "**Cuối tiết 1:** Giáo viên thu phiếu bài tập ngắn, ghi nhận xét cụ thể lỗi học sinh hay nhầm giữa ẩn dụ và hoán dụ để điều chỉnh ví dụ giảng ở tiết 2.",
      "**Giữa tiết 2:** Học sinh dùng bảng tiêu chí do giáo viên hướng dẫn để góp ý đoạn văn theo cặp và tự viết kế hoạch sửa lỗi cá nhân.",
      "**Cuối tiết 3:** Giáo viên cho học sinh làm bài kiểm tra viết 15 phút chấm điểm để ghi vào sổ theo dõi và tổng kết mức độ đạt yêu cầu cần đạt của chủ đề.",
      "**Sau khi chấm bài tiết 3:** Một số học sinh đề nghị giáo viên lấy kết quả chấm chéo ở tiết 2 thay cho điểm kiểm tra 15 phút nhằm giảm áp lực thi cử."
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
        "text": "Hoạt động học sinh chấm chéo theo tiêu chí ở tiết 2 thuộc triết lí đánh giá vì học tập vì giáo viên là người thiết kế bảng tiêu chí hướng dẫn.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bẫy đánh tráo khái niệm anh em và đảo vai trò chủ thể: dù giáo viên cung cấp bảng tiêu chí, người trực tiếp đối chiếu chuẩn, phản hồi đồng đẳng và tự lập kế hoạch sửa lỗi là học sinh nên hoạt động này thuộc triết lí đánh giá là học tập, không phải đánh giá vì học tập.",
        "correction": "Hoạt động học sinh dùng bảng tiêu chí để đánh giá đồng đẳng và tự lập kế hoạch sửa lỗi thuộc triết lí đánh giá là học tập, vì học sinh giữ vai trò chủ thể tự giám sát và điều chỉnh việc học.",
        "misconceptionTag": "sibling-concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Chuỗi hoạt động từ tiết 1 đến tiết 3 đã phối hợp lần lượt ba triết lí: đánh giá vì học tập, đánh giá là học tập và đánh giá kết quả học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tiết 1 giáo viên thu minh chứng để điều chỉnh cách dạy (đánh giá vì học tập); tiết 2 học sinh tự đối chiếu tiêu chí và lập kế hoạch sửa lỗi (đánh giá là học tập); cuối tiết 3 kiểm tra chấm điểm xác nhận mức đạt yêu cầu cần đạt (đánh giá kết quả học tập)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề nghị ở nhiệm vụ 4 là phương án tối ưu để tăng tính công bằng và độ tin cậy của điểm kiểm tra thường xuyên vì đánh giá đồng đẳng có sự tham gia của nhiều học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bẫy đánh đổi độ tin cậy – tính công bằng: đánh giá đồng đẳng ở tiết 2 nhằm rèn năng lực tự điều chỉnh trong quá trình học, dễ bị chi phối bởi cảm tính hoặc mức hiểu tiêu chí không đều giữa các học sinh; dùng điểm bạn chấm thay thế điểm xác nhận của giáo viên sẽ làm suy giảm độ tin cậy và tính công bằng.",
        "correction": "Giáo viên nên giữ nguyên vai trò phản hồi hỗ trợ của đánh giá đồng đẳng ở tiết 2 và dùng bài kiểm tra có tiêu chí thống nhất do giáo viên chấm ở tiết 3 để bảo đảm độ tin cậy và tính công bằng.",
        "misconceptionTag": "validity-reliability-tradeoff"
      }
    ],
    "takeaway": "Ba triết lí **Đánh giá vì học tập, Đánh giá là học tập và Đánh giá kết quả học tập** bổ trợ nhau dọc tiến trình dạy học; không đồng nhất đánh giá đồng đẳng hỗ trợ quá trình với điểm số xác nhận.",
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
      "Lấy mẫu đất thực tế tại vườn trường và tiến hành đo độ pH bằng giấy chỉ thị theo đúng quy trình an toàn.",
      "Đối chiếu kết quả đo pH với bảng yêu cầu sinh trưởng của các loại rau màu để chẩn đoán tình trạng chua, kiềm của đất.",
      "Viết **Phiếu tư vấn cải tạo đất** gửi ban quản lí vườn trường kèm giải thích cơ sở khoa học.",
      "Sử dụng bộ tiêu chí công khai gồm 4 mức độ chất lượng để học sinh tự rà soát trước khi nộp và giáo viên chấm sản phẩm."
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
        "explanation": "Sai. Bẫy đúng một nửa / đánh tráo tiêu chí: việc đếm số lượng câu hỏi hay phương trình tái hiện đúng là đặc trưng của đánh giá kiến thức, kĩ năng; trong đánh giá năng lực, kết quả phụ thuộc vào độ phức tạp của nhiệm vụ và chất lượng giải quyết vấn đề thực tiễn theo đường phát triển năng lực.",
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
      "Thống kê tỉ lệ đạt theo từng câu hỏi cho thấy 75% học sinh làm tốt phần tính toán số hữu tỉ nhưng 55% học sinh mắc lỗi ở bài toán giải quyết vấn đề thực tế.",
      "Trả bài sau 2 ngày kèm nhận xét cụ thể lỗi lập luận vào từng bài làm và không công bố điểm số cá nhân trước cả lớp.",
      "Dành 20 phút chữa lỗi phổ biến chung, đồng thời tổ chức nhóm hỗ trợ tăng cường cho các em còn yếu ở tiết luyện tập kế tiếp.",
      "Điều chỉnh lại trọng tâm ôn tập giữa học kì II bằng cách tăng dần bài tập gắn với bối cảnh thực tế cho toàn lớp."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình tám bước và nguyên tắc đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc thống kê tỉ lệ học sinh làm đúng theo từng câu hỏi ở nhiệm vụ 1 thuộc bước thu thập thông tin và bằng chứng trong quy trình 8 bước đánh giá.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy nhầm thứ tự bước trong quy trình 8 bước: thu thập thông tin diễn ra khi tổ chức cho học sinh làm bài kiểm tra (Bước 5); việc thống kê tỉ lệ đạt theo từng mảng kĩ năng để phát hiện điểm yếu chung thuộc Bước 6 (Phân tích và xử lí kết quả đánh giá).",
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
        "explanation": "Sai. Bẫy lệch phạm vi chức năng: dù bài kiểm tra định kì có chức năng xác nhận kết quả, dữ liệu phân tích lỗi sai vẫn là căn cứ thiết yếu ở Bước 8 (Sử dụng kết quả đánh giá) để điều chỉnh tiến độ, tổ chức hỗ trợ phân hóa và cải tiến dạy học.",
        "correction": "Kết quả bài kiểm tra định kì vừa dùng để xác nhận mức độ đạt yêu cầu cần đạt, vừa là căn cứ ở Bước 8 để điều chỉnh kế hoạch ôn tập và hỗ trợ phân hóa.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong nhiệm vụ 3, nếu giáo viên giữ cố định danh sách nhóm học sinh yếu suốt cả học kì II dựa trên duy nhất bài kiểm tra giữa kì I, cách làm này sẽ tối ưu tính hệ thống và tiết kiệm thời gian quản lí lớp.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bẫy đánh đổi tính khả thi với tính phát triển và công bằng: phân nhóm hỗ trợ dựa trên kết quả đánh giá phải mang tính linh hoạt, cập nhật liên tục theo tiến bộ thực tế của học sinh; cố định danh sách nhóm theo một bài kiểm tra cũ sẽ tạo định kiến dán nhãn và vi phạm nguyên tắc tính phát triển.",
        "correction": "Việc phân nhóm hỗ trợ phải linh hoạt và cập nhật theo minh chứng đánh giá thường xuyên để phản ánh đúng tiến bộ của học sinh, tránh dán nhãn cố định từ một bài kiểm tra đơn lẻ.",
        "misconceptionTag": "validity-reliability-tradeoff"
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
      "Ở các môn Giáo dục thể chất, Nghệ thuật (Âm nhạc, Mĩ thuật), Nội dung giáo dục của địa phương và Hoạt động trải nghiệm – hướng nghiệp, kết quả học tập của Minh được đánh giá bằng nhận xét theo hai mức **Đạt** và **Chưa đạt**.",
      "Ở môn Khoa học tự nhiên, giáo viên thực hiện đánh giá thường xuyên qua hỏi – đáp, thí nghiệm, sản phẩm học tập kèm nhận xét nói/viết; đồng thời tổ chức 01 lần đánh giá giữa kì (bài thực hành) và 01 lần đánh giá cuối kì (bài kiểm tra viết).",
      "Ở môn Ngữ văn, một giáo viên đề nghị chỉ nhập điểm số các bài kiểm tra theo thang điểm 10 vào sổ theo dõi mà bỏ qua phần nhận xét ưu điểm, hạn chế vì đã có điểm trung bình môn phản ánh kết quả.",
      "Khi đánh giá kết quả rèn luyện học kì I của Minh theo 4 mức (**Tốt, Khá, Đạt, Chưa đạt**), giáo viên chủ nhiệm phối hợp các giáo viên bộ môn căn cứ vào yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung và năng lực đặc thù, đồng thời trao đổi riêng với Minh và gia đình về sự tiến bộ thay vì so sánh em với các bạn trong lớp."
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
      "**Trong tiết học (Hỏi – đáp):** Giáo viên đặt chuỗi câu hỏi gợi mở dẫn dắt học sinh phân tích thời cơ lịch sử, giữ 4 giây chờ trước khi gọi xen kẽ nhiều học sinh ở các mức độ học lực khác nhau.",
      "**Cuối chủ đề (Kiểm tra viết 25 phút):** Đề gồm 8 câu hỏi nhiều lựa chọn kiểm tra mốc sự kiện, nguyên nhân và 1 câu tự luận mở yêu cầu đánh giá nghệ thuật chớp thời cơ.",
      "**Trước khi chấm câu tự luận mở:** Giáo viên soạn sẵn bảng tiêu chí chấm điểm gồm 3 phương diện: tính chính xác của dẫn chứng lịch sử, chiều sâu lập luận và cấu trúc trình bày.",
      "**Sau khi chấm thử 5 bài đầu:** Nhận thấy nhiều học sinh viết dài nhưng chỉ chép lại diễn biến mà thiếu lập luận đánh giá, giáo viên cân nhắc thay câu tự luận mở bằng 4 câu điền vào chỗ trống năm sự kiện cho lớp học sau."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về sự phối hợp phương pháp và công cụ đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Chuỗi câu hỏi dẫn dắt học sinh phân tích tư liệu lịch sử ở nhiệm vụ 1 thuộc dạng hỏi – đáp tổng kết nhằm kiểm tra mức độ ghi nhớ cuối bài.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đánh tráo khái niệm anh em: hỏi – đáp dẫn dắt học sinh từng bước phân tích, rút ra nhận xét trong quá trình hình thành kiến thức thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết (dùng để hệ thống hóa kiến thức sau khi học xong).",
        "correction": "Chuỗi câu hỏi dẫn dắt học sinh phân tích thời cơ lịch sử trong tiết học thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết.",
        "misconceptionTag": "sibling-concept-confusion"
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
        "text": "Việc xây dựng sẵn bảng tiêu chí chấm ở nhiệm vụ 3 là bắt buộc đối với câu tự luận mở nhằm kiểm soát tính chủ quan của người chấm và tăng độ tin cậy của điểm số.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tự luận mở cho phép học sinh tự do tổ chức lập luận nên dễ bị ảnh hưởng bởi cảm tính khi chấm; bảng tiêu chí (Rubric/hướng dẫn chấm) tường minh giúp thống nhất chuẩn đánh giá và bảo đảm độ tin cậy."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Phương án thay câu tự luận mở bằng 4 câu điền vào chỗ trống năm sự kiện ở nhiệm vụ 4 giúp vừa nâng cao độ tin cậy chấm điểm vừa giữ nguyên tính giá trị đo lường năng lực lập luận lịch sử.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bẫy đánh đổi tính giá trị – độ tin cậy: câu điền vào chỗ trống năm sự kiện có thể chấm khách quan và nhanh hơn, nhưng chỉ đo được khả năng tái hiện trí nhớ ngắn hạn, làm mất tính giá trị đo lường năng lực lập luận và đánh giá sự kiện lịch sử; giải pháp đúng là giữ câu tự luận mở và hướng dẫn rõ hơn yêu cầu lập luận trong đề hoặc quá trình dạy học.",
        "correction": "Thay câu tự luận mở bằng câu điền vào chỗ trống năm sự kiện tuy tăng tính khách quan khi chấm nhưng làm mất tính giá trị đo lường năng lực lập luận lịch sử; cần giữ câu tự luận mở kết hợp làm rõ yêu cầu lập luận.",
        "misconceptionTag": "validity-reliability-tradeoff"
      }
    ],
    "takeaway": "Kết hợp **hỏi – đáp gợi mở** với **kiểm tra viết phối hợp trắc nghiệm khách quan + tự luận mở (có tiêu chí chấm tường minh)** giúp cân bằng giữa **tính giá trị đo lường tư duy bậc cao** và **độ tin cậy**.",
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
      "Thiết kế **Bảng kiểm** gồm 6 chỉ báo thao tác an toàn điện đã xác định trước để theo dõi lần lượt từng nhóm trong quá trình thực hành.",
      "Mang theo phiếu **Ghi chép các sự kiện thường nhật** để lưu nhanh các hành vi hợp tác nổi bật hoặc sự cố phát sinh ngoài dự kiến.",
      "Khi thấy một nhóm nối nhầm cực nguồn ở phút đầu, giáo viên đặt 1 câu hỏi gợi mở và tiếp tục theo dõi cách nhóm tự phát hiện, điều chỉnh mạch.",
      "Cuối tiết, giáo viên dự định gộp kết quả quan sát 1 tiết học với điểm sản phẩm mạch điện sáng đèn để chấm điểm kĩ năng thực hành cho từng cá nhân."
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
        "explanation": "Sai. Bẫy đánh tráo chức năng công cụ: ghi chép các sự kiện thường nhật dùng để mô tả khách quan, định tính các hành vi đặc trưng hoặc tình huống phát sinh đột xuất trong quan sát không chính thức, không nhằm chấm điểm định lượng cho các bước kĩ thuật chuẩn hóa.",
        "correction": "Phiếu ghi chép các sự kiện thường nhật dùng để mô tả khách quan các hành vi nổi bật hoặc sự cố phát sinh ngoài dự kiến, còn các bước thao tác chuẩn hóa được theo dõi bằng bảng kiểm hoặc thang đánh giá.",
        "misconceptionTag": "sibling-concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc giáo viên đặt câu hỏi gợi mở và tiếp tục theo dõi ở nhiệm vụ 3 làm sai lệch tính khách quan của quan sát vì giáo viên đã can thiệp vào tiến trình tự làm của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy hiểu sai bản chất quan sát trong đánh giá vì học tập: phối hợp quan sát với hỏi – đáp ngắn giúp làm rõ nguyên nhân sai sót (do thiếu hiểu biết hay sơ suất tạm thời), vừa bảo đảm an toàn điện vừa thu thập minh chứng chính xác hơn thay vì vội kết luận từ một khoảnh khắc lúng túng.",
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
      "**Câu 1 (Câu hỏi nhiều lựa chọn):** Phần câu dẫn viết \"Phát biểu nào sau đây KHÔNG phải là đặc điểm KHÔNG có ở tế bào nhân sơ?\" và phương án D ghi \"Tất cả các phương án trên đều sai\".",
      "**Câu 2 (Đúng/Sai):** Một nhận định viết \"Ti thể có màng kép và là nơi duy nhất trong tế bào diễn ra quá trình quang hợp\".",
      "**Câu 3 (Ghép đôi):** Cột dẫn gồm 4 bào quan, cột trả lời gồm 6 chức năng cùng nhóm nội dung tế bào học và trình bày trọn vẹn trong cùng một trang giấy.",
      "**Câu 4 (Trả lời ngắn):** Bài toán tính tỉ lệ phần trăm có ghi rõ \"Làm tròn kết quả đến một chữ số thập phân\" nhưng không nêu rõ đơn vị ghi kết quả (ghi `%` hay số thập phân)."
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
        "explanation": "Sai. Bẫy thiếu điều kiện cần ở câu trả lời ngắn: dù đã quy định làm tròn 1 chữ số thập phân, việc thiếu quy ước đơn vị khiến học sinh có thể ghi `25,5` (theo %) hoặc `0,3` (dạng tỉ số thập phân), gây mất tính đơn nghĩa và sai lệch nghiêm trọng khi chấm điểm tự động.",
        "correction": "Câu 4 cần quy định rõ cả quy tắc làm tròn lẫn đơn vị ghi kết quả (ví dụ: tính theo đơn vị % và làm tròn đến một chữ số thập phân) để bảo đảm tính đơn nghĩa khi chấm.",
        "misconceptionTag": "half-truth-missing-qualifier"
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
      "chuong2",
      "chuong3"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tổ chuyên môn Địa lí thiết kế đề kiểm tra định kì cuối học kì I lớp 11 (45 phút) theo quy trình 6 bước và định hướng **Công văn 7991/BGDĐT-GDTrH**:",
    "tasks": [
      "**Bước 1 & 2:** Xác định mục đích kiểm tra cuối học kì I, phạm vi nội dung học kì và liệt kê đầy đủ yêu cầu cần đạt.",
      "**Bước 3:** Lập ma trận đề theo tỉ lệ điểm Nhận biết 40% – Thông hiểu 30% – Vận dụng 30% và biên soạn bản đặc tả chi tiết.",
      "**Bước 4 & 5:** Biên soạn câu hỏi gồm nhiều lựa chọn, Đúng/Sai, trả lời ngắn, tự luận; đồng thời xây dựng đáp án và hướng dẫn chấm.",
      "**Bước 6:** Rà soát đối chiếu toàn bộ đề với bản đặc tả trước khi in sao; phát hiện thời lượng đọc biểu đồ và viết tự luận ước tính lên tới 58 phút."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình thiết kế và thẩm định đề kiểm tra định kì trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Trong quy trình biên soạn đề kiểm tra, bước xây dựng đáp án và hướng dẫn chấm nên thực hiện sau khi chấm thử bài của học sinh để điều chỉnh biểu điểm cho sát mặt bằng lớp.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đảo thứ tự quy trình: đáp án, hướng dẫn chấm và thang điểm (Bước 5) phải được xây dựng đồng thời với đề kiểm tra trước khi tổ chức thi để bảo đảm tính khách quan, thống nhất và kiểm tra ngược lại tính đơn nghĩa của câu hỏi.",
        "correction": "Bước xây dựng đáp án, hướng dẫn chấm và thang điểm phải hoàn thiện song song với đề kiểm tra trước khi tổ chức kiểm tra.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bản đặc tả đề kiểm tra khác với ma trận đề ở chỗ bản đặc tả cụ thể hóa từng yêu cầu cần đạt và hành vi đo lường tương ứng cho mỗi câu hỏi, làm cơ sở trực tiếp để biên soạn câu hỏi đúng mức độ nhận thức.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Ma trận đề phản ánh khung phân bổ tổng thể về nội dung, dạng thức và tỉ lệ điểm; bản đặc tả cụ thể hóa yêu cầu cần đạt và chỉ báo hành vi cho từng mức độ nhận thức để người biên soạn không bị lệch mục tiêu."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, khi đề kiểm tra định kì cuối học kì I đã phủ kín yêu cầu cần đạt theo ma trận, giáo viên có thể bỏ bớt đánh giá thường xuyên ở giai đoạn cuối kì để giảm tải.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy lệch phạm vi quy định pháp lí: Thông tư 22/2021/TT-BGDĐT quy định đánh giá thường xuyên và đánh giá định kì là hai hình thức bắt buộc thực hiện song song trong suốt quá trình dạy học, không hình thức nào thay thế được hình thức kia.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, đánh giá thường xuyên và đánh giá định kì bổ trợ bắt buộc cho nhau; không được cắt bỏ đánh giá thường xuyên dù đề định kì đã bao phủ ma trận.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở Bước 6, khi phát hiện thời lượng ước tính là 58 phút so với quỹ 45 phút, phương án điều chỉnh tối ưu là tinh giản độ dài ngữ liệu biểu đồ hoặc giảm số ý phụ trùng lặp trong khi vẫn giữ nguyên tỉ lệ 40% – 30% – 30% của ma trận.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Nếu để đề quá dài (58 phút cho bài 45 phút), điểm số sẽ bị nhiễu bởi tốc độ làm bài (giảm tính giá trị và tính khả thi); cắt bỏ toàn bộ phần vận dụng lại phá vỡ ma trận. Tinh giản ngữ liệu rườm rà và ý trùng lặp giúp vừa bảo đảm tính khả thi vừa giữ nguyên tính giá trị theo ma trận."
      }
    ],
    "takeaway": "Đề kiểm tra định kì chuẩn mực cần khép kín chuỗi **YCCĐ → Ma trận → Bản đặc tả → Câu hỏi & Đáp án → Rà soát thời lượng/tính khớp** để bảo đảm đồng thời **tính giá trị** và **tính khả thi**.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Công văn 7991/BGDĐT-GDTrH; Giáo trình COMM005 — Chương 2 & 3"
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
      "**Mục tiêu & Ngữ cảnh:** Xác định mục tiêu phân tích và ra quyết định tiêu dùng; đưa tình huống học sinh có 1.000.000 đồng mua đồ dùng học tập trước nhiều chương trình giảm giá hấp dẫn nhưng không thật sự thiết yếu.",
      "**Yêu cầu & Sản phẩm:** Yêu cầu học sinh phân tích tiêu chí lựa chọn, đề xuất phương án chi tiêu và lập luận bảo vệ quyết định bằng đoạn viết 150–200 chữ hoặc sơ đồ tư duy.",
      "**Điều kiện & Tiêu chí:** Làm việc cá nhân trong 15 phút, chấm theo bảng 3 tiêu chí Đạt/Chưa đạt (cân đối ngân sách, phân biệt nhu cầu – mong muốn, lập luận hợp lí).",
      "**Dự định điều chỉnh:** Để khuyến khích học sinh viết tự do hơn, giáo viên cân nhắc ẩn bảng 3 tiêu chí cho đến khi thu bài xong mới dùng để chấm."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc bài tập và định hướng đánh giá năng lực trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Tình huống học sinh tự quản lí 1.000.000 đồng mua đồ dùng học tập thuộc nhóm bối cảnh xã hội – cộng đồng trong phân loại bối cảnh đánh giá năng lực.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đánh tráo phân loại bối cảnh: quản lí chi tiêu mua đồ dùng học tập của bản thân thuộc nhóm bối cảnh cá nhân, không phải bối cảnh xã hội – cộng đồng (vốn gắn với các vấn đề dân cư, môi trường, dịch vụ công).",
        "correction": "Tình huống học sinh quản lí 1.000.000 đồng mua đồ dùng học tập cho bản thân thuộc nhóm bối cảnh cá nhân.",
        "misconceptionTag": "sibling-concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bài tập trên mới chỉ dừng ở kiểm tra kiến thức lí thuyết vì không yêu cầu học sinh thực hành mua bán ngoài cửa hàng thật.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bẫy hiểu sai về tính xác thực trong đánh giá năng lực: đánh giá năng lực có thể thực hiện thông qua tình huống mô phỏng gắn với đời sống thực, miễn là đòi hỏi học sinh phân tích bối cảnh, huy động kiến thức – kĩ năng để ra quyết định và lập luận giải quyết vấn đề.",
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
        "text": "Dự định ẩn bảng 3 tiêu chí cho đến sau khi thu bài ở nhiệm vụ 4 sẽ giúp tăng tính giá trị của bài tập vì đo được phản ứng tự nhiên nhất của học sinh mà không bị định hướng trước.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bẫy ngộ nhận về công khai tiêu chí: ẩn tiêu chí không làm tăng tính giá trị mà gây bất công và làm nhiễu kết quả vì học sinh có thể mất điểm do hiểu sai kỳ vọng trình bày thay vì thiếu năng lực tiêu dùng thông minh; công khai tiêu chí trước khi làm bài giúp bảo đảm tính công bằng và tính minh bạch.",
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
      "**Bảng kiểm (5 mục Có/Không):** Dùng vào cuối tuần 1 để rà soát nhanh tiến độ nộp bản thảo, đủ số bài viết và có trích dẫn nguồn.",
      "**Thang đánh giá dạng mô tả (4 mức):** Dùng để các thành viên đánh giá mức độ tham gia và phối hợp thảo luận nhóm.",
      "**Phiếu đánh giá theo tiêu chí (Rubric phân tích gồm 4 tiêu chí × 4 mức độ):** Công bố từ đầu dự án để chấm cuốn tập san hoàn chỉnh cuối tuần 2.",
      "**Đề xuất điều chỉnh từ đồng nghiệp:** Một giáo viên góp ý nên chuyển Rubric phân tích 4 mức sang Rubric tổng thể 7 mức để phân hóa điểm chi tiết hơn cho từng bài."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc lựa chọn và tối ưu hóa các công cụ đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Sử dụng Bảng kiểm (Có/Không) ở nhiệm vụ 1 phù hợp để xác nhận nhanh sự hiện diện của các yêu cầu tối thiểu về tiến độ và quy cách trích dẫn ở giai đoạn trung gian.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Bảng kiểm là công cụ tối ưu để kiểm tra các chỉ báo nhị phân (đã thực hiện/chưa thực hiện) đối với quy trình hoặc yêu cầu bắt buộc."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thang đánh giá dạng mô tả ở nhiệm vụ 2 có độ tin cậy thấp hơn thang đánh giá dạng số thuần túy vì diễn giải bằng lời dễ dài dòng và khó cộng điểm trung bình.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bẫy đảo ngược ưu – nhược điểm công cụ: thang đánh giá dạng mô tả diễn giải tường minh biểu hiện hành vi ở từng mức độ nên giúp người chấm hiểu nhất quán và ít cảm tính hơn nhiều so với thang chỉ ghi các con số trần (1–5).",
        "correction": "Thang đánh giá dạng mô tả có độ rõ ràng và tính nhất quán cao hơn thang dạng số thuần túy vì mô tả cụ thể biểu hiện chất lượng ở từng mức độ.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong dự án kéo dài 2 tuần này, Rubric tổng thể sẽ cung cấp thông tin phản hồi chi tiết để học sinh sửa từng mặt yếu (nội dung, bố cục, ngôn ngữ) hiệu quả hơn Rubric phân tích.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy đánh tráo hai loại Rubric: Rubric tổng thể cho điểm khái quát toàn sản phẩm (chấm nhanh nhưng ít thông tin chẩn đoán); Rubric phân tích đánh giá riêng từng tiêu chí nên mới cung cấp phản hồi chi tiết giúp học sinh nhận rõ điểm mạnh, điểm yếu cụ thể để cải thiện.",
        "correction": "Rubric phân tích cung cấp thông tin phản hồi chi tiết theo từng tiêu chí (nội dung, bố cục, ngôn ngữ, sáng tạo) hiệu quả hơn Rubric tổng thể trong đánh giá quá trình.",
        "misconceptionTag": "sibling-concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở nhiệm vụ 4 không phù hợp về mặt kĩ thuật thiết kế vì chia tới 7 mức độ sẽ làm mờ ranh giới mô tả giữa các mức liền kề, gây khó phân biệt khi chấm và làm giảm độ tin cậy giữa các người đánh giá.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Theo kĩ thuật xây dựng Rubric chuẩn, số mức độ chất lượng tối ưu thường nằm trong khoảng 3–5 mức; chia quá 5 mức (như 7 mức) khiến ngôn từ mô tả bị chồng lấn, khó phân định ranh giới và làm giảm độ tin cậy của kết quả chấm."
      }
    ],
    "takeaway": "Phối hợp **Bảng kiểm** (rà soát bước bắt buộc), **Thang đánh giá dạng mô tả** (đo mức độ quá trình) và **Rubric phân tích 3–5 mức** (công bố trước) giúp tối ưu cả phản hồi chi tiết lẫn độ tin cậy.",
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
      "Bản kế hoạch mục tiêu học tập cá nhân xác lập ngay từ đầu học kì.",
      "4 bài viết luận lưu đủ tiến trình từ bản nháp đầu đến bản sửa cuối sau phản hồi, kèm nhật kí tự phản tư ngắn sau mỗi bài.",
      "Mục học sinh tự tuyển chọn 2 sản phẩm tâm đắc nhất (gồm 1 bài luận và 1 video thuyết trình 3 phút) để báo cáo cuối kì.",
      "Bảng tiêu chí chấm hồ sơ công khai đánh giá đồng thời sự tiến bộ qua các bản nháp, chất lượng sản phẩm tuyển chọn và chiều sâu tự phản tư."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc thiết kế và khai thác Hồ sơ học tập điện tử trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hồ sơ học tập điện tử (e-Portfolio) trong tình huống trên được phân loại là hồ sơ đánh giá chuẩn hóa dùng để so sánh xếp hạng học sinh giữa các trường.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy lệch phạm vi / phân loại: hồ sơ học tập điện tử này là công cụ đánh giá lớp học tập trung theo dõi tiến bộ cá nhân và tuyển chọn thành tích của từng học sinh, không phải công cụ đánh giá chuẩn hóa trên diện rộng để xếp hạng liên trường.",
        "correction": "Hồ sơ học tập điện tử trên là công cụ đánh giá lớp học kết hợp giữa hồ sơ tiến bộ và hồ sơ thành tích cá nhân, không phải công cụ đánh giá chuẩn hóa xếp hạng liên trường.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc yêu cầu học sinh đặt mục tiêu đầu kì và viết nhật kí tự phản tư sau mỗi bài luận gắn kết trực tiếp công cụ hồ sơ học tập với triết lí đánh giá là học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tự xác lập mục tiêu, đối chiếu minh chứng tiến trình và viết nhật kí phản tư giúp học sinh phát triển năng lực tự giám sát và siêu nhận thức — bản chất cốt lõi của đánh giá là học tập."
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
        "text": "Nhiệm vụ 4 giúp khắc phục hạn chế lớn nhất của phương pháp hồ sơ học tập là tính chủ quan và tốn thời gian khi đánh giá tổng hợp nhiều loại minh chứng khác nhau.",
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
    "topic": "chuong3",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên Khoa học tự nhiên lớp 8 lập bảng kế hoạch đánh giá cho chủ đề **Da và điều hòa thân nhiệt ở người** (4 tiết, lớp 42 học sinh) theo quy trình 4 bước:",
    "tasks": [
      "**Bước 1:** Liệt kê 4 yêu cầu cần đạt: cấu tạo – chức năng của da, cơ chế điều hòa thân nhiệt, biện pháp chăm sóc da và thực hành xử lí khi bị bỏng nhẹ/say nóng.",
      "**Bước 2:** Chọn hỏi – đáp và phiếu học tập cho phần kiến thức; quan sát kèm bảng kiểm cho phần thực hành xử lí tình huống; Rubric cho poster tuyên truyền bảo vệ da.",
      "**Bước 3:** Bố trí các hoạt động đánh giá rải đều ở đầu, trong và cuối chủ đề; dự kiến chấm cá nhân trực tiếp cả 42 học sinh thực hành sơ cứu trong 15 phút cuối tiết 3.",
      "**Bước 4:** Rà soát toàn bộ bảng kế hoạch đánh giá theo 5 tiêu chí chuẩn trước khi triển khai dạy học."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau khi rà soát bản kế hoạch đánh giá chủ đề trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Quy trình 4 bước lập kế hoạch đánh giá chủ đề thay thế trực tiếp cho toàn bộ quy trình 8 bước đánh giá chung trong giáo dục.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đánh tráo khái niệm quy trình: 4 bước lập kế hoạch đánh giá chủ đề chỉ cụ thể hóa giai đoạn thiết kế trước khi dạy (gắn với các bước đầu của quy trình 8 bước); khi triển khai thực tế vẫn phải tiến hành thu thập minh chứng, phân tích, phản hồi và điều chỉnh dạy học.",
        "correction": "4 bước lập kế hoạch đánh giá chủ đề là khâu thiết kế trước khi dạy, không thay thế các bước tổ chức thực hiện, xử lí kết quả, phản hồi và điều chỉnh trong quy trình 8 bước.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Bước 2, việc phối hợp hỏi – đáp, phiếu học tập, quan sát kèm bảng kiểm và Rubric giúp bản kế hoạch đáp ứng tốt tiêu chí tính bao phủ, tính đa dạng và tính giá trị.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Cả 4 yêu cầu cần đạt (từ kiến thức sinh học đến kĩ năng thực hành sơ cứu và sản phẩm tuyên truyền) đều có phương pháp và công cụ tương thích trực tiếp với bản chất mục tiêu cần đo."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc bố trí đánh giá rải đều ở đầu, trong và cuối chủ đề ở Bước 3 làm phân tán thời gian dạy học nên kém hiệu quả hơn việc dồn toàn bộ kiểm tra sang tiết 4.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy quy trình lỗi điển hình: dồn toàn bộ kiểm tra sang tiết cuối khiến giáo viên mất cơ hội phát hiện sớm lỗ hổng và điều chỉnh kịp thời trong quá trình dạy; phân bố đánh giá rải đều dọc tiến trình chủ đề mới đáp ứng tiêu chí gắn kết với tiến trình dạy học và nguyên tắc thường xuyên.",
        "correction": "Bố trí đánh giá rải đều ở đầu – trong – cuối chủ đề giúp kịp thời chẩn đoán, phản hồi và điều chỉnh dạy học, đáp ứng tiêu chí gắn kết với tiến trình dạy học.",
        "misconceptionTag": "buggy-procedure"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi rà soát ở Bước 4, kế hoạch chấm thực hành cá nhân trực tiếp cho cả 42 học sinh trong 15 phút cuối tiết 3 vi phạm tiêu chí tính khả thi; giáo viên nên điều chỉnh sang đánh giá theo nhóm kết hợp bảng kiểm đồng đẳng và chọn mẫu quan sát trọng điểm.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Trung bình chỉ có hơn 20 giây cho mỗi học sinh trong 15 phút là bất khả thi để quan sát trọn vẹn thao tác sơ cứu; điều chỉnh sang thực hành nhóm nhỏ có bảng kiểm đồng đẳng kết hợp giáo viên quan sát trọng điểm giúp bảo đảm đồng thời tính khả thi và tính giá trị."
      }
    ],
    "takeaway": "Rà soát kế hoạch đánh giá chủ đề phải cân bằng đủ 5 tiêu chí: **Tính bao phủ, Tính giá trị, Tính đa dạng, Tính khả thi và Sự gắn kết với tiến trình dạy học** — đặc biệt lưu ý quỹ thời gian và sĩ số lớp.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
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
      "Đầu tiết 1, giáo viên phát phiếu 5 câu hỏi trắc nghiệm khách quan chuẩn bị sẵn để khảo sát kiến thức nền về đáy lớn, đáy nhỏ và đường cao của hình thang.",
      "Trong tiết 2, giáo viên quan sát các nhóm đo kích thước mô hình bồn hoa hình thang bằng thước dây và ghi số điểm hoàn thành từng bước tính trên thang 10 vào sổ theo dõi cá nhân.",
      "Cuối tiết 2, giáo viên đối chiếu bài làm và ghi chép quan sát với yêu cầu cần đạt, nhận định em An thuộc công thức nhưng hay nhầm đơn vị đo diện tích, đồng thời ghi lời khuyên cụ thể cho em.",
      "Kết thúc chủ đề, giáo viên dùng nhận định quá trình để bổ sung bài tập đổi đơn vị đo cho nhóm học sinh còn yếu ở tiết luyện tập kế tiếp."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các khái niệm cơ bản và quy định pháp lí trong tình huống trên:",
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
        "explanation": "Sai. Bẫy đánh tráo khái niệm anh em: gán con số biểu thị mức độ thực hiện mới chỉ là hoạt động đo lường; đánh giá chỉ hoàn thành khi giáo viên đối chiếu thông tin với yêu cầu cần đạt, phân tích nguyên nhân sai sót, rút ra nhận định và ra quyết định điều chỉnh dạy học (nhiệm vụ 3 và 4).",
        "correction": "Việc gán điểm số trên thang 10 mới là hoạt động đo lường; đánh giá đòi hỏi thêm quá trình đối chiếu mục tiêu, phân tích nhận định và ra quyết định sư phạm.",
        "misconceptionTag": "sibling-concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Theo Thông tư 27/2020/TT-BGDĐT áp dụng cho lớp 5, kết quả chấm trên thang điểm 10 ở nhiệm vụ 2 được dùng để tính điểm trung bình môn thường xuyên và xếp loại học sinh theo 4 mức Tốt, Khá, Đạt, Chưa đạt.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy lệch phạm vi văn bản pháp quy: Thông tư 27/2020/TT-BGDĐT (Tiểu học) quy định đánh giá thường xuyên thực hiện bằng nhận xét, không tính điểm trung bình môn từ đánh giá thường xuyên; thang 4 mức Tốt, Khá, Đạt, Chưa đạt thuộc Thông tư 22/2021/TT-BGDĐT của cấp trung học.",
        "correction": "Theo Thông tư 27/2020/TT-BGDĐT (Tiểu học), đánh giá thường xuyên thực hiện bằng nhận xét (không tính điểm trung bình thường xuyên); kết quả đánh giá định kì phẩm chất, năng lực theo 3 mức (Tốt, Đạt, Cần cố gắng).",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở nhiệm vụ 2, việc giáo viên ghi điểm số thang 10 vào sổ theo dõi thường xuyên cho học sinh lớp 5 là giải pháp tối ưu hơn nhận xét định tính vì vừa tăng độ tin cậy định lượng vừa phù hợp quy định đánh giá thường xuyên của Thông tư 27/2020/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Bẫy đánh đổi độ tin cậy định lượng với tính pháp lí và tính phát triển: ở bậc Tiểu học theo Thông tư 27/2020/TT-BGDĐT, đánh giá thường xuyên thực hiện bằng nhận xét (không chấm điểm số) để động viên, chỉ rõ lỗi cụ thể và hướng khắc phục như ở nhiệm vụ 3, tránh tạo áp lực điểm số sớm.",
        "correction": "Ở bậc Tiểu học theo Thông tư 27/2020/TT-BGDĐT, đánh giá thường xuyên thực hiện bằng nhận xét nhằm động viên, chỉ rõ lỗi và cách sửa (như nhiệm vụ 3), không chấm điểm thang 10 trong đánh giá thường xuyên.",
        "misconceptionTag": "scope-confusion"
      }
    ],
    "takeaway": "Phân biệt rõ **kiểm tra** (thu thập thông tin), **đo lường** (lượng hóa bằng con số) và **đánh giá** (nhận định và ra quyết định sư phạm), đồng thời tuân thủ đúng **Thông tư 27/2020/TT-BGDĐT** ở bậc Tiểu học.",
    "source": "Thông tư 27/2020/TT-BGDĐT; Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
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
      "Trước khi dạy vòng lặp, giáo viên cho học sinh phân tích lỗi sai trong 3 đoạn mã có sẵn để phát hiện những em còn hổng kiến thức về biến và biểu thức điều kiện.",
      "Trong các tiết thực hành phòng máy, giáo viên đi từng bàn xem mã nguồn, góp ý trực tiếp cách đặt điều kiện dừng vòng lặp để học sinh tự sửa lỗi ngay trên máy tính mà không lấy điểm.",
      "Khi thấy gần 40% học sinh lớp 10A2 lúng túng lúc chuyển từ thuật toán sang mã lệnh, giáo viên bổ sung sơ đồ khối trực quan và thiết kế bài tập phân hóa hai mức độ cho tuần kế tiếp.",
      "Cuối học kì I, nhà trường tổ chức kiểm tra chung trên máy tính cho toàn khối 10; Ban giám hiệu dùng dữ liệu điểm số để công nhận kết quả học kì, đồng thời lập kế hoạch nâng cấp phòng máy và báo cáo Sở GD&ĐT."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về vai trò và chức năng của đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thực hiện chức năng xác nhận kết quả học tập vì sử dụng bài tập phân tích lỗi mã nguồn có đáp án đúng – sai rõ ràng.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đánh tráo chức năng theo công cụ: chức năng đánh giá được xác định bởi mục đích và thời điểm sử dụng; nhiệm vụ 1 diễn ra trước khi dạy bài mới để phát hiện lỗ hổng kiến thức nền nên thực hiện chức năng chẩn đoán.",
        "correction": "Nhiệm vụ 1 diễn ra trước khi dạy nội dung mới nhằm phát hiện lỗ hổng kiến thức nền nên thực hiện chức năng chẩn đoán.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Vì dữ liệu ở nhiệm vụ 4 được Ban giám hiệu dùng để báo cáo Sở GD&ĐT và điều chỉnh đầu tư phòng máy nên hoạt động này chỉ còn mang chức năng quản lí và giải trình, tách rời chức năng xác nhận kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bẫy đúng một nửa / tách rời chức năng: các chức năng đánh giá không loại trừ nhau; bài kiểm tra chung cuối kì ở nhiệm vụ 4 đồng thời thực hiện cả chức năng xác nhận mức độ hoàn thành của học sinh lẫn chức năng cung cấp thông tin cho quản lí và giải trình.",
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
      "Trước khi kiểm tra, giáo viên công bố phiếu tiêu chí mô tả 3 mức độ thực hiện kĩ thuật và hướng dẫn học sinh cách đo khoảng cách đúng quy chuẩn.",
      "Dùng phiếu quan sát có tiêu chí cụ thể để theo dõi thao tác bật nhảy của từng học sinh trên hố cát trong 2 lượt thử, ghi nhận cả kĩ thuật phối hợp lẫn mức độ tiến bộ so với buổi đầu.",
      "Với một học sinh có thể trạng nhỏ nhưng thực hiện đúng quy trình kĩ thuật và tiến bộ rõ rệt, giáo viên vẫn xếp mức Chưa đạt vì em không đạt mốc khoảng cách tối thiểu áp chung theo nhóm học sinh nam cao lớn nhất lớp.",
      "Do trời mưa ở tiết kiểm tra cuối chủ đề, giáo viên dự định thay thế bài thực hành bật nhảy bằng bài kiểm tra viết 15 câu hỏi nhiều lựa chọn về lí thuyết các giai đoạn bật nhảy để lấy điểm trên thang điểm 10."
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
        "text": "Cách xử lí của giáo viên ở nhiệm vụ 3 bảo đảm tốt nguyên tắc công bằng vì mọi học sinh trong cùng một lớp phải được đánh giá theo cùng một mốc khoảng cách thành tích duy nhất.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy đồng nhất công bằng với cào bằng chuẩn thể lực: công bằng trong đánh giá giáo dục đòi hỏi căn cứ vào yêu cầu cần đạt về kĩ thuật động tác và tôn trọng sự khác biệt đặc điểm thể chất, giới tính, sự tiến bộ cá nhân; áp chung mốc cự li của học sinh nam cao lớn cho em có thể trạng nhỏ đã vi phạm cả nguyên tắc công bằng và tính phát triển.",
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
      "Giao học sinh tự thu gom giấy bìa, lá khô, vải vụn sẵn có ở nhà để sáng tạo thiệp gửi tặng người thân nhân dịp ngày lễ của gia đình.",
      "Yêu cầu học sinh điền phiếu tự đánh giá chi tiết gồm 15 tiêu chí kèm phần tự giải trình vào cuối mỗi tiết trong cả 3 tiết, khiến thời lượng thực hành sáng tạo sản phẩm bị thu hẹp đáng kể.",
      "Dự định dùng bảng kiểm 5 mục đánh dấu Có/Không để đánh giá đồng thời các tiêu chí về độ hài hòa màu sắc, bố cục và tính sáng tạo của tấm thiệp hoàn chỉnh.",
      "Nhận xét sản phẩm của em Bảo (mép dán chưa đều nhưng phối màu độc đáo): *\"Ý tưởng phối màu bằng lá khô của em rất sáng tạo; ở mép dán góc phải em hãy phết hồ mỏng hơn và miết nhẹ tay để tấm thiệp phẳng đẹp hơn nữa nhé!\"*."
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
        "misconceptionTag": "tradeoff-blindness"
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
      "Mỗi học sinh lập hồ sơ khám phá sở thích nghề nghiệp cá nhân và tự đối chiếu với bộ tiêu chí mẫu để xác định hai điểm mạnh, một điểm cần rèn luyện.",
      "Học sinh chia nhóm 5 người tổ chức buổi truyền thông phân loại rác tại khu dân cư; giáo viên dùng phiếu đánh giá theo tiêu chí (Rubric) cho sản phẩm nhóm kết hợp phiếu đánh giá đóng góp cá nhân và ghi chép quan sát.",
      "Cuối học kì II, Ban giám hiệu chủ trì rà soát tổng thể kết quả thực hiện chủ đề trải nghiệm của các lớp trong trường nhằm cải tiến kế hoạch giáo dục nhà trường năm học sau.",
      "Tại một lớp có sĩ số đông, giáo viên dự định lấy điểm đánh giá đồng đẳng do các thành viên nhóm tự chấm cho nhau làm kết quả chính thức thay cho minh chứng quan sát của giáo viên."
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
        "explanation": "Sai. Bẫy đánh tráo phạm vi: hoạt động do Ban giám hiệu chủ trì trong nội bộ một trường học thuộc đánh giá dựa vào nhà trường; đánh giá trên diện rộng do cơ quan quản lí cấp tỉnh/thành phố, quốc gia hoặc tổ chức quốc tế (như PISA, TIMSS) chủ trì.",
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
        "text": "Thiết kế phối hợp ở Nhiệm vụ 2 giúp giải quyết hợp lí sự đánh đổi giữa tính khả thi khi đánh giá nhóm đông và tính công bằng cá nhân nhờ hạn chế hiện tượng ỷ lại vào bạn cùng nhóm.",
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
      "Giữa tiết học, giáo viên cho cả lớp làm nhanh 5 câu trắc nghiệm trên ứng dụng trực tuyến để xem ngay tỉ lệ sai về điều kiện tự nhiên của Ai Cập và Lưỡng Hà, rồi dừng lại giảng sâu phần còn nhầm lẫn.",
      "Học sinh tự lập sơ đồ tư duy so sánh thành tựu văn minh trên bảng tương tác trực tuyến, đối chiếu bộ tiêu chí đã thống nhất cùng lớp rồi tự viết ba dòng phản tư về điều đã rõ, điều còn mơ hồ và cách tự bổ sung.",
      "Cuối chủ đề, học sinh làm bài kiểm tra viết 45 phút trên hệ thống LMS có bật chế độ khóa thẻ trình duyệt để lấy điểm kiểm tra định kì giữa học kì I.",
      "Trong kế hoạch đánh giá cả học kì, giáo viên dành tỉ trọng thời gian lớn nhất cho các bài kiểm tra tổng kết lấy điểm như Nhiệm vụ 3, còn hoạt động tự phản tư như Nhiệm vụ 2 chỉ tổ chức một lần vào cuối năm."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thể hiện triết lí Đánh giá vì học tập vì giáo viên sử dụng dữ liệu phản hồi tức thời trong tiết học để điều chỉnh ngay hoạt động giảng dạy.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Giáo viên giữ vai trò chủ đạo thu thập minh chứng ngay trong tiến trình dạy học nhằm phát hiện lỗ hổng kiến thức và điều chỉnh kịp thời cách dạy — đây là đặc trưng cốt lõi của Đánh giá vì học tập."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Điểm khác biệt bản chất của Nhiệm vụ 2 so với Nhiệm vụ 1 là học sinh giữ vai trò chủ đạo trong việc đối chiếu tiêu chí, tự giám sát nhận thức và lập kế hoạch tự điều chỉnh theo triết lí Đánh giá là học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nếu Đánh giá vì học tập (Nhiệm vụ 1) đặt trọng tâm vào việc giáo viên điều chỉnh giảng dạy thì Đánh giá là học tập (Nhiệm vụ 2) đặt học sinh làm chủ thể thực hành siêu nhận thức và tự điều chỉnh cách học."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách phân bổ tỉ trọng ở Nhiệm vụ 4 vận dụng đúng mô hình đánh giá hiện đại nhằm ưu tiên chuẩn đầu ra, trong đó Đánh giá kết quả học tập chiếm phần nền tảng rộng nhất.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy đảo ngược mô hình: theo mô hình đánh giá truyền thống, Đánh giá kết quả học tập mới chiếm đáy rộng nhất; còn ở mô hình hiện đại, Đánh giá là học tập và Đánh giá vì học tập được mở rộng làm nền tảng, trong khi Đánh giá kết quả học tập thu hẹp ở đỉnh.",
        "correction": "Trong mô hình vận dụng triết lí đánh giá hiện đại, Đánh giá là học tập và Đánh giá vì học tập chiếm nền tảng rộng nhất, còn Đánh giá kết quả học tập thu hẹp ở đỉnh.",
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
    "takeaway": "Mô hình đánh giá hiện đại mở rộng nền tảng Đánh giá là học tập và Đánh giá vì học tập; khi tích hợp công nghệ số trên LMS cần cân bằng cả độ tin cậy kĩ thuật lẫn tính công bằng thiết bị.",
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
      "Trước buổi thuyết trình, giáo viên cho học sinh phân tích một bài nói mẫu để làm rõ 4 tiêu chí trong phiếu đánh giá theo tiêu chí (Rubric): lập luận, dẫn chứng thực tế, phong thái diễn đạt và tương tác phản biện.",
      "Sau mỗi lượt thuyết trình nhóm, một nhóm bạn căn cứ vào phiếu đánh giá theo tiêu chí để nêu hai điểm thuyết phục và một câu hỏi phản biện; nhóm trình bày ghi chép góp ý để chỉnh sửa đề cương bài nói.",
      "Ngay sau phần trình bày còn ngập ngừng của một học sinh, giáo viên nhận xét trước lớp: *\"Em thiếu sự tự tin bẩm sinh nên phần thuyết trình chưa đạt yêu cầu, cần mạnh dạn hơn ở lần sau\"* mà không nêu cách cải thiện cấu trúc ý hay kĩ thuật nói.",
      "Để tiết kiệm thời gian chấm cho lớp đông, một đồng nghiệp đề xuất thay thế việc quan sát thuyết trình theo phiếu đánh giá bằng hỏi – đáp nhanh hai câu lí thuyết về bố cục bài nghị luận."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Lời nhận xét của giáo viên ở Nhiệm vụ 3 đáp ứng yêu cầu của phản hồi mang tính xây dựng vì được đưa ra kịp thời ngay sau khi học sinh hoàn thành bài nói.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy đúng một nửa: phản hồi tuy kịp thời về thời điểm nhưng lại quy kết đặc điểm cá nhân cố định (\"thiếu sự tự tin bẩm sinh\") và thiếu chỉ dẫn cụ thể về cách cải thiện nhiệm vụ nên không phải phản hồi mang tính xây dựng.",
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
        "misconceptionTag": "validity-reliability-confusion"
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
      "Giao tình huống theo mô hình GRASPS: học sinh đóng vai thủ quỹ câu lạc bộ thiện nguyện của lớp, lập bản kế hoạch dự trù thu – chi cho ngân sách 1.500.000 đồng có khoản phát sinh bất ngờ để trình bày trước Ban đại diện cha mẹ học sinh và giáo viên chủ nhiệm nhằm sử dụng quỹ minh bạch theo phiếu đánh giá 4 tiêu chí đã công bố.",
      "Trong suốt học kì, giáo viên ghi chép ngắn gọn vào sổ theo dõi các sự kiện điển hình về hành vi thực tế của học sinh khi thực hiện trực nhật, giữ lời hứa và ghi chép quỹ lớp.",
      "Để đánh giá nhanh phẩm chất *Trung thực* trong 15 phút, giáo viên phát bài kiểm tra trắc nghiệm gồm 10 câu hỏi về khái niệm trung thực kèm phiếu để học sinh tự viết bản cam kết rèn luyện.",
      "Khi thấy một học sinh một lần quên nộp hóa đơn mua phấn viết bảng trị giá 15.000 đồng, giáo viên ghi nhận ngay mức Chưa đạt về phẩm chất *Trung thực* cho học kì đó mà chưa trao đổi tìm hiểu nguyên nhân."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
      "Học sinh làm việc nhóm thiết kế và lắp ráp mô hình lọc nước đơn giản từ chai nhựa, sỏi, cát, than hoạt tính, bông gòn để làm trong mẫu nước bùn lấy tại ao trường.",
      "Trong lúc các nhóm thực hành, giáo viên dùng phiếu đánh giá theo tiêu chí (Rubric) mô tả 4 bậc phát triển (Mức 1: làm theo hướng dẫn từng bước; Mức 2: tự lắp đúng thứ tự vật liệu; Mức 3: giải thích vai trò từng lớp lọc và tự điều chỉnh khi nước chảy chậm; Mức 4: tối ưu mô hình và đề xuất lưu ý an toàn nước sau lọc).",
      "Sau khi xác định nhóm 2 đang ở Mức 2, giáo viên ghi chú: *\"Nhóm đã xếp đúng thứ tự vật liệu; hãy thử thay đổi độ dày lớp cát mịn và giải thích vì sao tốc độ lọc thay đổi để tiến lên Mức 3\"*.",
      "Khi trao đổi với phụ huynh, giáo viên giải thích rằng bài đánh giá năng lực đòi hỏi cao hơn bài đánh giá kiến thức, kĩ năng chủ yếu ở việc tăng số lượng câu hỏi để bao phủ nhiều nội dung sách giáo khoa hơn."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Sai. Bẫy đánh tráo tiêu chí so sánh: phụ thuộc vào số lượng câu hỏi/nhiệm vụ hoàn thành là đặc trưng của đánh giá kiến thức, kĩ năng; còn trong đánh giá năng lực, kết quả phụ thuộc vào độ khó và chất lượng giải quyết nhiệm vụ theo các bậc phát triển năng lực.",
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
      "Bước xác định mục tiêu: giáo viên ghi mục tiêu đánh giá là *\"Học sinh hiểu bài và nắm chắc cách giải toán có lời văn\"* mà không nêu hành vi quan sát được hay mốc thời gian hoàn thành.",
      "Bước tiến hành đánh giá vấn đáp: vừa đọc xong câu hỏi tìm bước tính thứ nhất, giáo viên gọi ngay em ngồi bàn đầu; thấy em chần chừ 2 giây, giáo viên ngắt lời và chuyển ngay sang em khác để giữ nhịp độ tiết học.",
      "Bước phân tích và xử lí kết quả: sau bài luyện tập viết, giáo viên thống kê lỗi sai phổ biến (nhầm phép tính ở bước 2), chia tạm thời lớp thành 3 nhóm theo nhu cầu hỗ trợ và bảo mật kết quả cá nhân của học sinh.",
      "Bước sử dụng kết quả để điều chỉnh: sau khi trả bài và ghi nhận xét cho từng em, giáo viên chuyển thẳng sang chủ đề mới vì cho rằng việc điều chỉnh kế hoạch dạy học chỉ nên thực hiện sau các đợt đánh giá định kì."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cách viết mục tiêu đánh giá ở Nhiệm vụ 1 đã đáp ứng đầy đủ các tiêu chí của khung SMART vì diễn đạt ngắn gọn và bao quát trọng tâm của chủ đề.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Các động từ chung chung như \"hiểu bài\", \"nắm chắc\" thiếu tính cụ thể, không đo lường được bằng hành vi quan sát và thiếu mốc thời gian hoàn thành nên chưa đạt tiêu chí khung SMART.",
        "correction": "Mục tiêu đánh giá theo khung SMART phải dùng động từ hành vi cụ thể, đo lường được, vừa sức, phù hợp yêu cầu cần đạt và có mốc thời gian xác định.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thao tác đặt câu hỏi và chuyển lượt sau 2 giây ở Nhiệm vụ 2 giúp tối ưu hóa thời gian vấn đáp mà không làm ảnh hưởng đến chất lượng minh chứng tư duy của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Trong vấn đáp, học sinh (đặc biệt ở tiểu học) cần thời gian chờ tối thiểu 3–5 giây để xử lí câu hỏi; ngắt lời sau 2 giây tạo áp lực tâm lí và khiến giáo viên đánh giá nhầm học sinh tư duy chậm là không hiểu bài.",
        "correction": "Cần bảo đảm thời gian chờ 3–5 giây sau khi đặt câu hỏi để học sinh kịp suy nghĩ, giúp thu được minh chứng trung thực về khả năng tư duy thay vì tốc độ phản xạ bề mặt.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc thống kê lỗi sai, phân nhóm hỗ trợ tạm thời kèm bảo mật kết quả cá nhân ở Nhiệm vụ 3 vận dụng đúng yêu cầu bước Phân tích và xử lí kết quả để phục vụ dạy học phân hóa.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bước 6 (Phân tích và xử lí kết quả) đòi hỏi phát hiện xu hướng lỗi sai của lớp, tôn trọng bảo mật cá nhân và phân nhóm linh hoạt theo nhu cầu học tập hiện tại (không dán nhãn cố định)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Quyết định ở Nhiệm vụ 4 giúp cân bằng hợp lí giữa tiến độ chương trình và quy trình đánh giá vì bước điều chỉnh dạy học chủ yếu phát huy tác dụng sau các kì kiểm tra định kì.",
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
      "Đầu tiết học đầu tiên, giáo viên phát phiếu bài tập ngắn 3 câu để chẩn đoán kiến thức nền về phân số thập phân nhằm điều chỉnh tiến độ bài giảng.",
      "Trong tiết luyện tập, học sinh tự đối chiếu bài giải của mình với tiêu chí mẫu rồi đổi vở nhận xét chéo theo cặp để bạn sửa ngay lỗi tính toán.",
      "Cuối tiết luyện tập, giáo viên nêu công khai trước lớp rằng tốc độ tính toán của em Nam còn chậm và kém xa em Lan cùng bàn để nhắc nhở em cố gắng.",
      "Cuối học kì I, nhà trường tổ chức bài kiểm tra viết 40 phút nhằm xác nhận mức độ hoàn thành yêu cầu cần đạt của chương trình và phục vụ tổng kết học kì."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
      "Đầu tiết 2, giáo viên cho cả lớp trả lời nhanh 5 câu trắc nghiệm trực tuyến về cấu trúc thẻ tạo trang web để phát hiện lỗ hổng kiến thức và giảng bổ sung ngay.",
      "Trong tiết thực hành nhóm, giáo viên dùng bảng kiểm theo dõi 4 chỉ báo hợp tác và góp ý trực tiếp giúp các nhóm điều chỉnh phân công.",
      "Giữa học kì, giáo viên tổ chức bài thực hành tạo một trang web giới thiệu bản thân trên máy tính trong 45 phút, chấm theo phiếu đánh giá theo tiêu chí (Rubric) đã công bố từ đầu tháng để lấy một đầu điểm giữa kì.",
      "Cuối học kì, mỗi nhóm nộp dự án trang web hoàn chỉnh làm sản phẩm đánh giá cuối kì theo thang tiêu chí thống nhất của tổ chuyên môn và giáo viên dự định lấy chung một điểm sản phẩm cho mọi thành viên trong nhóm."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 3 và Nhiệm vụ 4 chưa đủ điều kiện pháp lí làm đánh giá định kì vì đánh giá định kì ở cấp trung học phải tổ chức bằng bài kiểm tra viết trên giấy.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Theo Thông tư số 22/2021/TT-BGDĐT, đánh giá định kì được thực hiện linh hoạt qua bài kiểm tra trên giấy hoặc trên máy tính, bài thực hành và dự án học tập.",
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
        "misconceptionTag": "tradeoff-blindness"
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
      "Trong các tiết Toán và Tiếng Việt, giáo viên kết hợp quan sát, vấn đáp, kiểm tra viết và đánh giá qua sản phẩm, hồ sơ học tập để nhận xét, hỗ trợ kịp thời từng học sinh.",
      "Trong giờ sinh hoạt lớp, giáo viên tổ chức cho học sinh tự nhận xét, nhận xét bạn về biểu hiện phẩm chất chăm chỉ, trung thực và trao đổi định kì với cha mẹ học sinh để phối hợp động viên các em.",
      "Vào giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học, giáo viên chủ nhiệm phối hợp với giáo viên bộ môn tổng hợp nhận xét về sự hình thành, phát triển từng phẩm chất chủ yếu và năng lực cốt lõi.",
      "Cuối năm học, để tạo sự liên thông sớm với cấp trung học cơ sở, giáo viên đề xuất đánh giá định kì phẩm chất và năng lực học sinh lớp 4 theo 4 mức: Tốt, Khá, Đạt, Chưa đạt."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Sai. Bẫy nhầm lẫn mốc thời gian giữa các nội dung đánh giá định kì: theo Thông tư số 27/2020/TT-BGDĐT, đánh giá định kì về phẩm chất và năng lực học sinh tiểu học thực hiện vào đủ 4 thời điểm (giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học).",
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
      "chuong1"
    ],
    "sub": "van-ban-phap-li",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Đầu năm học mới ở một trường THPT, tổ chuyên môn xây dựng kế hoạch đánh giá học sinh lớp 11 theo **Thông tư số 22/2021/TT-BGDĐT** gồm 4 nội dung dự kiến:",
    "tasks": [
      "Trong đánh giá thường xuyên môn Vật lí, giáo viên kết hợp hỏi – đáp, thí nghiệm, thuyết trình và sản phẩm học tập, dùng hình thức nói hoặc viết để nhận xét sự tiến bộ, ưu điểm nổi bật và hạn chế chủ yếu của học sinh.",
      "Trong mỗi học kì, môn Vật lí tổ chức một lần đánh giá giữa kì và một lần đánh giá cuối kì, kết hợp nhận xét với điểm số theo thang điểm 10.",
      "Đối với môn Giáo dục thể chất và Hoạt động trải nghiệm, hướng nghiệp, nhà trường đánh giá kết quả học tập bằng nhận xét theo hai mức Đạt và Chưa đạt.",
      "Đối với Cụm chuyên đề học tập Vật lí, tổ chuyên môn dự kiến tổ chức thêm một bài kiểm tra giữa kì và một bài kiểm tra cuối kì riêng để lấy điểm đánh giá định kì."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo Thông tư số 22/2021/TT-BGDĐT, môn Vật lí thuộc nhóm môn đánh giá bằng điểm số nên việc nhận xét bằng lời nói hoặc viết ở Nhiệm vụ 1 chỉ mang tính khuyến khích, không phải yêu cầu của đánh giá thường xuyên.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy hiểu thiếu vế: Thông tư số 22/2021/TT-BGDĐT quy định các môn như Vật lí được đánh giá bằng nhận xét kết hợp đánh giá bằng điểm số; trong đánh giá thường xuyên, giáo viên vẫn dùng nhận xét bằng lời nói hoặc viết về sự tiến bộ, ưu điểm và hạn chế của học sinh.",
        "correction": "Môn Vật lí được đánh giá bằng nhận xét kết hợp điểm số theo Thông tư số 22/2021/TT-BGDĐT, trong đó nhận xét bằng lời nói hoặc viết là yêu cầu thiết yếu của đánh giá thường xuyên.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách xác định số lần đánh giá định kì và hình thức thể hiện kết quả ở Nhiệm vụ 2 và Nhiệm vụ 3 phù hợp với quy định của Thông tư số 22/2021/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Mỗi học kì mỗi môn có một lần đánh giá giữa kì và một lần đánh giá cuối kì; Giáo dục thể chất và Hoạt động trải nghiệm, hướng nghiệp đánh giá bằng nhận xét (Đạt/Chưa đạt), còn Vật lí đánh giá bằng nhận xét kết hợp điểm số thang 10."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Kế hoạch ở Nhiệm vụ 4 cần được giữ nguyên vì Cụm chuyên đề học tập Vật lí có yêu cầu cần đạt riêng nên phải có đầy đủ điểm đánh giá giữa kì và cuối kì độc lập.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Thông tư số 22/2021/TT-BGDĐT quy định rõ đánh giá định kì không thực hiện đối với cụm chuyên đề học tập; kết quả thực hiện cụm chuyên đề được lồng ghép qua đánh giá thường xuyên.",
        "correction": "Theo Thông tư số 22/2021/TT-BGDĐT, không tổ chức đánh giá định kì đối với Cụm chuyên đề học tập.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để triển khai đồng bộ Thông tư số 22/2021/TT-BGDĐT, tổ chuyên môn cần bỏ hai bài kiểm tra định kì riêng ở Nhiệm vụ 4, đồng thời chuyển dữ liệu nhận xét năng lực đặc thù từ Nhiệm vụ 1 làm căn cứ phối hợp đánh giá kết quả rèn luyện 4 mức (Tốt, Khá, Đạt, Chưa đạt) cùng giáo viên chủ nhiệm.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Phương án điều chỉnh vừa tuân thủ quy định không đánh giá định kì đối với cụm chuyên đề, vừa kết nối dữ liệu đánh giá thường xuyên về năng lực đặc thù môn học vào căn cứ đánh giá kết quả rèn luyện học kì và cả năm (4 mức)."
      }
    ],
    "takeaway": "Theo Thông tư số 22/2021/TT-BGDĐT, môn có điểm số vẫn phải kết hợp nhận xét; không đánh giá định kì với cụm chuyên đề học tập và cần liên thông dữ liệu môn học sang đánh giá kết quả rèn luyện 4 mức.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 (tích hợp Chương 1)"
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
      "Trong 5 phút đầu tiết 1, giáo viên lần lượt gọi 3 học sinh trả lời nhanh các câu hỏi ngắn về đặc trưng không gian, thời gian và nhân vật sử thi để kiểm tra mức độ sẵn sàng tiếp cận bài mới.",
      "Trong tiết đọc hiểu, giáo viên đặt hệ thống câu hỏi dẫn dắt theo nhóm giúp học sinh tự rút ra thông điệp nhân văn từ các chi tiết nghệ thuật tiêu biểu trong đoạn trích.",
      "Kết thúc chủ đề, giáo viên tổ chức bài kiểm tra viết tự luận 45 phút yêu cầu học sinh trình bày quan điểm cá nhân về khát vọng cộng đồng hiện nay, kèm đáp án mở và biểu điểm chi tiết.",
      "Khi họp tổ chuyên môn, một đồng nghiệp đề xuất chuyển toàn bộ bài kiểm tra tự luận ở Nhiệm vụ 3 sang câu hỏi nhiều lựa chọn để vừa chấm nhanh bằng phần mềm vừa đánh giá tương đương khả năng lập luận và sáng tạo ngôn từ."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Sai. Bẫy nhầm lẫn mục đích bộ phận với phân loại dạng hỏi – đáp: Nhiệm vụ 2 diễn ra ngay trong tiết đọc hiểu để dẫn dắt khám phá tri thức mới nên là hỏi – đáp gợi mở; hỏi – đáp tổng kết chỉ tiến hành sau khi đã học xong trọn vẹn chủ đề hoặc chương.",
        "correction": "Nhiệm vụ 2 diễn ra trong tiết hình thành kiến thức mới nhằm dẫn dắt học sinh tự khám phá thông điệp nên thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất ở Nhiệm vụ 4 có cơ sở khoa học đầy đủ vì câu hỏi nhiều lựa chọn vừa giúp chấm nhanh khách quan trên máy tính, vừa tạo điều kiện để học sinh bộc lộ năng lực lập luận và sáng tạo ngôn từ tương đương tự luận.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bẫy đúng một nửa: câu hỏi nhiều lựa chọn có ưu thế chấm nhanh, khách quan và bao quát rộng nhưng bị giới hạn trong các phương án cho sẵn nên không thể đo lường năng lực lập luận độc lập và sáng tạo ngôn từ như bài viết tự luận.",
        "correction": "Câu hỏi nhiều lựa chọn chấm nhanh và khách quan nhưng giới hạn trong phương án có sẵn, không thể thay thế tự luận trong việc đo năng lực lập luận và sáng tạo ngôn từ.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong Nhiệm vụ 3, giữ hình thức viết tự luận kết hợp đáp án mở, biểu điểm chi tiết và thống nhất chấm mẫu giữa các giáo viên là cách tối ưu hóa đồng thời tính giá trị đo lường và độ tin cậy chấm điểm.",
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
      "Ngay sau khi hình thành kiến thức mới về quyền và nghĩa vụ công dân, giáo viên đặt câu hỏi cho cả lớp để học sinh hệ thống hóa trọng tâm, sửa ngay các cách hiểu chưa chính xác và mở rộng tình huống pháp lí.",
      "Trong suốt 20 phút hỏi – đáp, giáo viên chủ yếu gọi lặp lại 4 học sinh ăn nói lưu loát nhất lớp, đồng thời căn cứ vào sự tự tin của 4 em để kết luận cả lớp đã nắm vững bài học.",
      "Cuối chương, giáo viên tổ chức bài kiểm tra viết trên máy tính gồm 20 câu trắc nghiệm khách quan bám sát ma trận để bao quát rộng nội dung cho 42 học sinh.",
      "Sau khi hệ thống chấm điểm tự động xong ở Nhiệm vụ 3, giáo viên chỉ nhập điểm vào sổ mà không phân tích tỉ lệ sai theo từng đơn vị kiến thức hay phản hồi cho học sinh."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng hỏi – đáp kiểm tra đầu giờ nhằm chẩn đoán kiến thức nền của học sinh trước khi tiếp cận nội dung mới.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bẫy lệch thời điểm: Nhiệm vụ 1 diễn ra ngay sau khi hình thành kiến thức mới để hệ thống hóa, sửa cách hiểu sai và mở rộng tình huống nên thuộc dạng hỏi – đáp củng cố, không phải hỏi – đáp đầu giờ.",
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
      "Trước khi học sinh luyện tập, giáo viên công khai 5 chỉ báo kĩ thuật xuất phát thấp và trao tín gậy trên bảng kiểm để theo dõi có chủ đích từng nhóm trong giờ thực hành.",
      "Trong lúc lớp khởi động, giáo viên tình cờ nhận thấy em Hải có vẻ mặt căng thẳng, tránh né ánh nhìn và đứng tách khỏi nhóm nên ghi nhanh tình huống vào sổ ghi chép các sự kiện thường nhật.",
      "Cuối tiết thực hành, do lớp đông 40 học sinh ngoài sân tập, giáo viên chỉ dựa vào trí nhớ và ấn tượng tổng thể để nhận xét đồng loạt mà không đối chiếu dữ liệu đã đánh dấu trên bảng kiểm.",
      "Khi quan sát thấy một học sinh liên tục chậm nhịp lúc nhận tín gậy, giáo viên tiến hành hỏi – đáp ngắn trực tiếp với em đó để tìm hiểu nguyên nhân rồi điều chỉnh bài tập bổ trợ."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Sai. Bẫy nhầm lẫn giữa việc ghi chép minh chứng với bản chất định trước: Nhiệm vụ 2 ghi nhận biểu hiện tâm lí tự phát, thoáng qua ngoài dự kiến trong bối cảnh tự nhiên nên là quan sát không chính thức (không định trước).",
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
        "misconceptionTag": "tradeoff-blindness"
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
      "Giáo viên xây dựng thang đánh giá 4 mức với các chỉ báo nhìn thấy và nghe thấy được về thao tác bấm đồng hồ, đọc số đo và phân công trong nhóm.",
      "Trong quá trình các nhóm tiến hành đo trên máng nghiêng, giáo viên di chuyển theo dõi cách học sinh trao đổi, quản lí thời gian và xử lí tình huống sai số đo.",
      "Sau khi thực hành xong, các nhóm dán bảng số liệu và đồ thị quãng đường – thời gian lên bảng để thuyết trình; giáo viên và các nhóm khác cùng quan sát theo hai chỉ báo (độ chính xác của đồ thị; khả năng giải thích kết quả) để góp ý hoàn thiện.",
      "Khi dự giờ rút kinh nghiệm, một đồng nghiệp đề xuất chuyển sang bài kiểm tra viết trên giấy yêu cầu mô tả lại các bước đo tốc độ vì cho rằng kiểm tra viết có tính chuẩn hóa cao hơn nên đo kĩ năng thực hành và hợp tác đáng tin cậy hơn quan sát."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Sai. Bẫy đánh đổi tính giá trị lấy tính chuẩn hóa bề mặt: bài kiểm tra viết trên giấy chỉ đo kiến thức lí thuyết về quy trình đo, không phản ánh được năng lực thao tác dụng cụ thực tế và hành vi hợp tác nhóm; muốn tăng độ tin cậy mà giữ đúng tính giá trị cần dùng quan sát có thang đánh giá rõ chỉ báo.",
        "correction": "Bài kiểm tra viết chỉ đo kiến thức lí thuyết về quy trình trên giấy, làm mất tính giá trị khi đo kĩ năng thao tác dụng cụ và hợp tác nhóm; cần giữ phương pháp quan sát kèm thang đánh giá rõ chỉ báo.",
        "misconceptionTag": "validity-reliability-confusion"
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
      "Ở tiết khởi động, mỗi học sinh vẽ nhanh một sơ đồ phân loại di sản vật thể và phi vật thể trên phiếu học tập trong 15 phút.",
      "Trước khi chia nhóm làm dự án, giáo viên nêu rõ yêu cầu nội dung, hình thức, thời hạn và công bố Phiếu đánh giá theo tiêu chí (Rubric) gồm 4 tiêu chí (tính chính xác lịch sử, tính thẩm mĩ, sự sáng tạo và khả năng thuyết trình).",
      "Trong suốt 3 tuần thực hiện, giáo viên không xem kế hoạch hay biên bản phân công nhóm mà chỉ chờ ngày cuối thu tập san, mô hình hoàn chỉnh để chấm một điểm chung giống nhau cho các thành viên trong nhóm.",
      "Tại buổi trưng bày, giáo viên tổ chức cho các nhóm tự đánh giá, đánh giá đồng đẳng dựa trên Rubric và viết phản hồi cụ thể điểm mạnh, điểm cần chỉnh sửa."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
      "Tháng đầu tiên, một số học sinh cất mọi tờ giấy nháp, phiếu bài tập rời rạc vào bìa hồ sơ mà không chọn lọc theo tiêu chí và không viết tự nhận xét.",
      "Sau kiểm tra giữa kì, giáo viên hướng dẫn mỗi học sinh đối chiếu kết quả giữa nhiều môn (Toán, Ngữ văn, Khoa học tự nhiên, Tiếng Anh) để xác định điểm mạnh, hạn chế và lập kế hoạch nâng cao năng lực ở môn muốn cải thiện.",
      "Ở chuyên mục riêng cuối bìa hồ sơ, học sinh chọn lọc các bài giải sáng tạo tiêu biểu và giấy chứng nhận sản phẩm khoa học kĩ thuật nổi trội của bản thân để khám phá năng khiếu riêng.",
      "Xuyên suốt học kì, giáo viên sử dụng hồ sơ như một chiến lược sư phạm để theo dõi tiến bộ theo thời gian, phản hồi định kì và hướng dẫn học sinh tự điều chỉnh cách học."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
      "\"Điều gì sẽ xảy ra đối với tính toàn vẹn dữ liệu của hệ thống quản lí thư viện nếu bảng Mượn_Sách không thiết lập khóa chính và khóa ngoại? Hãy phân tích và đề xuất cách khắc phục.\"",
      "\"Hãy nêu khái niệm khóa chính, khóa ngoại và viết cú pháp câu lệnh SELECT cơ bản để truy vấn dữ liệu từ một bảng.\"",
      "Câu hỏi nhiều lựa chọn có phần câu dẫn \"Phát biểu nào sau đây không phải là vai trò của khóa chính trong bảng dữ liệu?\" (từ phủ định viết thường), gồm 4 phương án trong đó hai phương án đồng nghĩa nhau và phương án đúng dài gấp đôi ba phương án còn lại.",
      "Câu hỏi điền vào chỗ trống trích nguyên văn một đoạn sách giáo khoa với 7 chỗ trống, trong đó chỗ trống thứ 4 có thể điền nhiều thuật ngữ khác nhau đều đúng nghĩa."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "text": "Nếu chỉnh sửa phiếu kiểm tra theo hướng cân bằng độ tin cậy và tính giá trị, giáo viên cần giữ Nhiệm vụ 1 kèm hướng dẫn chấm theo tiêu chí tường minh, đồng thời biên tập lại Nhiệm vụ 3 và 4 thay vì chuyển toàn bộ sang câu hỏi nhiều lựa chọn.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Nếu chuyển hết sang câu hỏi nhiều lựa chọn sẽ đánh mất tính giá trị khi đo năng lực phân tích và đề xuất khắc phục lỗi cơ sở dữ liệu ở Nhiệm vụ 1; giữ tự luận mở kèm hướng dẫn chấm tường minh và sửa lỗi kĩ thuật ở Nhiệm vụ 3, 4 mới cân bằng được độ tin cậy và tính giá trị."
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
    "context": "Khi dạy chủ đề **Diện tích hình thang** (Toán 5, đối chiếu khung ba mức độ đánh giá định kì theo Thông tư 27/2020/TT-BGDĐT), giáo viên biên soạn 4 nhiệm vụ kiểm tra:",
    "tasks": [
      "\"Hãy viết công thức tính diện tích hình thang và nêu ý nghĩa từng kí hiệu trong công thức.\"",
      "\"Cho một hình thang có đáy lớn 1,2 m, đáy bé 8 dm, chiều cao 50 cm. Hãy tính diện tích hình thang theo đơn vị dm² và giải thích vì sao cần đổi đơn vị trước khi tính.\"",
      "Câu hỏi trả lời ngắn: \"Một sân trường hình thang có đáy lớn 42,5 m, đáy bé 31,2 m và chiều cao 18,4 m. Diện tích sân trường đó là bao nhiêu?\" (đề không nêu yêu cầu đơn vị trả lời và quy tắc làm tròn).",
      "\"Cho bản vẽ mảnh đất hình chữ nhật kích thước 20 m × 12 m bị cắt bớt một góc tam giác vuông để mở lối đi. Hãy chia mảnh đất còn lại thành các hình đã học (có ít nhất một hình thang), tính diện tích và đề xuất phương án mua gạch lát sân tiết kiệm chi phí nhất theo bảng giá cho trước.\""
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo quy định đánh giá định kì ở cấp Tiểu học tại Thông tư 27/2020/TT-BGDĐT, câu hỏi trong đề kiểm tra được thiết kế theo 3 mức: Mức 1 (nhận biết, nhắc lại hoặc mô tả), Mức 2 (kết nối, sắp xếp để giải quyết vấn đề tương tự) và Mức 3 (vận dụng giải quyết vấn đề mới trong học tập hoặc cuộc sống).",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 27/2020/TT-BGDĐT quy định đề kiểm tra định kì Tiểu học gồm 3 mức độ nhận thức tương ứng từ nhận biết, kết nối – giải quyết vấn đề tương tự đến vận dụng giải quyết vấn đề mới."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Sự khác biệt về bậc tư duy giữa Nhiệm vụ 2 (Mức 2) và Nhiệm vụ 4 (Mức 3) nằm ở chỗ Nhiệm vụ 2 áp dụng quy trình quen thuộc có sẵn còn Nhiệm vụ 4 đòi hỏi tự cấu trúc bài toán thực tiễn mới và tối ưu phương án.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 2 chỉ yêu cầu đổi đơn vị và thay vào công thức trong tình huống quen thuộc (Mức 2); Nhiệm vụ 4 buộc học sinh tự chia hình, huy động nhiều kiến thức và so sánh chi phí để chọn phương án tối ưu (Mức 3)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 đạt yêu cầu kĩ thuật của câu hỏi trả lời ngắn vì số liệu đo độ dài đã thống nhất cùng đơn vị mét nên học sinh tự khắc ghi kết quả theo đơn vị m² mà không cần quy định thêm trong đề.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù dữ kiện cùng đơn vị mét, kết quả tính ra số thập phân có tới ba chữ số sau dấu phẩy (678,04 m²) và học sinh có thể đổi sang đơn vị khác hoặc tự làm tròn khác nhau; thiếu quy định đơn vị và quy tắc làm tròn sẽ gây sai lệch, tranh cãi khi chấm.",
        "correction": "Câu hỏi trả lời ngắn ở Nhiệm vụ 3 cần quy định tường minh đơn vị ghi đáp số và quy tắc làm tròn (nếu có) để bảo đảm tính khách quan và độ tin cậy khi chấm điểm.",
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
    "takeaway": "Phân mức câu hỏi theo Thông tư 27/2020/TT-BGDĐT phải căn cứ vào thao tác tư duy thực chất, đồng thời cân bằng độ tin cậy khi chấm mà không hy sinh tính giá trị của bài toán vận dụng mở.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 & Thông tư 27/2020/TT-BGDĐT"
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
      "**Vấn đáp trên lớp:** \"Nếu em là hướng dẫn viên bảo tàng giới thiệu về kim tự tháp Ai Cập, em sẽ nhấn mạnh giá trị nào nhất và đề xuất quy định gì để du khách bảo vệ di tích?\"",
      "**Viết – Ghép đôi:** Cột trái đánh chữ cái A, B, C, D ghi 4 quốc gia cổ đại; cột phải đánh số 1, 2, 3, 4 ghi đúng 4 thành tựu tiêu biểu tương ứng.",
      "**Viết – Đúng/Sai:** Cho đoạn tư liệu ngắn về vai trò của sông Nin kèm 4 nhận định a, b, c, d, trong đó nhận định b chứa từ cực đoan hóa khẳng định tuyệt đối để tạo ý sai, còn nhận định c dùng kết quả của nhận định a làm tiền đề suy luận.",
      "**Viết – Tự luận:** \"Em hãy trình bày về các quốc gia cổ đại phương Đông.\" (không giới hạn thời gian dự kiến, dung lượng hay trọng tâm nội dung)."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Câu hỏi ghép đôi ở Nhiệm vụ 2 đúng chuẩn kĩ thuật trình bày vì bố trí số phần tử hai cột bằng nhau (4–4) để học sinh đối chiếu nhanh và cột trái đánh chữ cái giúp dễ đọc.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Câu ghép đôi chuẩn cần có số phương án ở cột trả lời nhiều hơn số vấn đề ở cột dẫn (để hạn chế đoán mò bằng phương pháp loại trừ), đồng thời cột trái (phần dẫn) đánh số thứ tự và cột phải (phương án) đánh chữ cái.",
        "correction": "Câu hỏi ghép đôi chuẩn phải bố trí số phương án ở cột trả lời nhiều hơn số vấn đề ở cột dẫn để chống loại trừ cơ học, đồng thời đánh số ở cột trái và chữ cái ở cột phải.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 1 thuộc dạng câu hỏi tự luận mở gắn bối cảnh đóng vai, phù hợp với phương pháp vấn đáp nhằm đánh giá khả năng lập luận và vận dụng kiến thức bảo tồn di sản của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 1 không có một đáp án đóng duy nhất mà khuyến khích học sinh lựa chọn giá trị nổi bật, giải thích lí do và đề xuất hành động cụ thể, phát huy ưu thế tương tác của hỏi – đáp."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 vi phạm đồng thời hai nguyên tắc biên soạn câu hỏi Đúng/Sai: dùng từ cực đoan hóa dễ làm lộ ý sai và tạo cấu trúc ý móc xích làm suy giảm tính độc lập giữa các nhận định.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Từ cực đoan hóa ở ý sai trở thành manh mối cho học sinh đoán đúng mà không cần hiểu bài, còn ý móc xích khiến sai sót ở nhận định a kéo theo sai sót dây chuyền ở nhận định c, làm giảm độ tin cậy phép đo."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhiệm vụ 4 có thể nâng cao tính giá trị và tính khách quan ngay lập tức mà không cần sửa lệnh hỏi, chỉ bằng cách yêu cầu học sinh viết dài tối thiểu hai trang giấy.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Chỉ quy định độ dài không giải quyết được gốc rễ là lệnh hỏi quá mơ hồ, thiếu phạm vi và yêu cầu tư duy xác định; học sinh vẫn có thể viết lan man mà giáo viên không có cơ sở chấm nhất quán. Cần thu hẹp trọng tâm (ví dụ: so sánh điều kiện tự nhiên và thành tựu tiêu biểu của 2 quốc gia) kèm tiêu chí chấm rõ ràng.",
        "correction": "Quy định độ dài bài viết không khắc phục được lệnh hỏi mơ hồ; cần cụ thể hóa phạm vi, trọng tâm tư duy của câu hỏi tự luận và xây dựng tiêu chí chấm tường minh.",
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
      "**Đầu chủ đề:** Giao bài tập nhanh yêu cầu học sinh kể tên 3 nơi thường nghe tiếng vang trong đời sống để nhận diện hiểu biết ban đầu, sau đó lấy điểm bài này ghi vào cột điểm kiểm tra định kì giữa kì.",
      "**Trong chủ đề:** Giao bài tập đóng yêu cầu phân loại 8 vật liệu quen thuộc vào hai cột \"phản xạ âm tốt\" và \"hấp thụ âm tốt\".",
      "**Trong chủ đề:** Giao bài tập thực nghiệm yêu cầu các nhóm tự bố trí thí nghiệm kiểm chứng sự truyền âm trong không khí, nước và gỗ, nhưng giáo viên chỉ chấm điểm qua tờ báo cáo kết quả viết tay mà không quan sát quá trình thao tác.",
      "**Cuối chủ đề:** Giao bài tập thực tiễn theo khung GRASPS yêu cầu học sinh đóng vai thành viên Ban phòng chống tiếng ồn của trường, đo mức âm tại 3 khu vực bằng ứng dụng điện thoại và viết bản kiến nghị giải pháp gửi Ban giám hiệu, nhưng chưa công bố tiêu chí/Rubric khi giao đề."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Trong cấu trúc của bài tập đánh giá theo khung GRASPS ở Nhiệm vụ 4, chữ S cuối cùng (Tiêu chuẩn và tiêu chí thành công) là thành phần tùy chọn vì có thể bổ sung sau khi học sinh đã nộp sản phẩm.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Trong khung GRASPS (Mục tiêu – Vai trò – Đối tượng – Bối cảnh – Sản phẩm – Tiêu chuẩn/Tiêu chí), thành phần S (Tiêu chuẩn và tiêu chí thành công) là yếu tố cốt lõi biến nhiệm vụ học tập thành bài tập đánh giá và phải công bố ngay khi giao nhiệm vụ.",
        "correction": "Thành phần tiêu chuẩn và tiêu chí thành công (chữ S cuối cùng) trong khung GRASPS là thành phần thiết yếu của bài tập đánh giá và cần được công bố ngay từ khi giao nhiệm vụ.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 (bài tập đóng) có ưu thế kiểm tra nhanh mức độ nhận biết – thông hiểu về đặc tính vật liệu, trong khi Nhiệm vụ 4 (bài tập mở gắn bối cảnh thực tiễn) có ưu thế đo năng lực vận dụng giải quyết vấn đề.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bài tập đóng giúp chấm nhanh, bao phủ kiến thức nền; bài tập thực tiễn mở theo khung GRASPS cho phép học sinh huy động kiến thức vật lí, kĩ năng đo đạc và lập luận để đề xuất giải pháp thực tế."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc ghi điểm Nhiệm vụ 1 vào cột kiểm tra định kì giữa kì là phù hợp với Thông tư 22/2021/TT-BGDĐT vì giúp khuyến khích học sinh chuẩn bị bài nghiêm túc ngay từ đầu chủ đề.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhiệm vụ 1 là bài tập đánh giá chẩn đoán đầu chủ đề nhằm nhận diện kiến thức nền để điều chỉnh dạy học (đánh giá thường xuyên); theo Thông tư 22/2021/TT-BGDĐT, đánh giá định kì giữa kì được thực hiện sau một giai đoạn học tập thông qua bài kiểm tra, bài thực hành hoặc dự án học tập theo quy định, không dùng bài chẩn đoán đầu vào.",
        "correction": "Nhiệm vụ 1 là bài tập đánh giá chẩn đoán đầu chủ đề thuộc đánh giá thường xuyên nhằm điều chỉnh dạy học, không được dùng để ghi điểm kiểm tra định kì giữa kì theo Thông tư 22/2021/TT-BGDĐT.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Cách chấm Nhiệm vụ 3 chỉ dựa trên báo cáo viết tay đã bảo đảm tính giá trị cao cho mục tiêu năng lực thực nghiệm vì kết quả thí nghiệm đúng phản ánh đầy đủ kĩ năng thao tác và mức độ an toàn của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Một nhóm có thể chép số liệu hoặc thao tác thiếu chuẩn xác nhưng vẫn viết báo cáo đẹp; chỉ chấm báo cáo làm mất minh chứng cốt lõi về kĩ năng thực hành. Cần kết hợp quan sát quá trình kèm bảng kiểm hoặc Rubric thao tác thí nghiệm song song với chấm báo cáo.",
        "correction": "Chỉ chấm báo cáo viết tay làm suy giảm tính giá trị đo năng lực thực nghiệm; giáo viên phải kết hợp quan sát trực tiếp kèm bảng kiểm/Rubric quy trình thí nghiệm bên cạnh việc đánh giá báo cáo.",
        "misconceptionTag": "partial-truth"
      }
    ],
    "takeaway": "Bài tập đánh giá cần dùng đúng thời điểm (chẩn đoán – thường xuyên – định kì), công bố đủ tiêu chuẩn theo khung GRASPS và phối hợp quan sát thao tác với chấm sản phẩm ở bài tập thực nghiệm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 2 & Thông tư 22/2021/TT-BGDĐT)"
  },
  {
    "id": "COMM005-TF-037",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1",
      "chuong2"
    ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Tổ Toán trường THPT thẩm định hồ sơ đề kiểm tra định kì giữa học kì I môn **Toán 10** (90 phút, theo Thông tư 22/2021/TT-BGDĐT và Công văn 7991/BGDĐT-GDTrH) gồm 4 hạng mục:",
    "tasks": [
      "**Ma trận & Bản đặc tả:** Đề phối hợp 4 dạng câu hỏi (Nhiều lựa chọn 30%, Đúng/Sai 20%, Trả lời ngắn 20%, Tự luận 30%) theo tỉ lệ mức độ Biết 40% – Hiểu 30% – Vận dụng 30%, nhưng tổ chỉ lập bảng ma trận phân bổ số câu/điểm mà không lập bản đặc tả.",
      "**Quy tắc chấm câu Đúng/Sai:** Gồm 2 câu (mỗi câu 4 ý, tối đa 1,0 điểm/câu), quy định chấm đều 0,25 điểm cho mỗi ý trả lời đúng.",
      "**Hướng dẫn chấm Tự luận:** Chỉ cung cấp một lời giải mẫu cho bài toán ứng dụng hàm số bậc hai và ghi chú \"không tính điểm nếu học sinh dùng cách giải khác\".",
      "**Sử dụng kết quả sau kiểm tra:** Giáo viên thống kê tỉ lệ sai theo từng đơn vị kiến thức và mức độ tư duy, sau đó trả bài kèm phân tích lỗi phổ biến để học sinh tự đối chiếu và lập kế hoạch ôn tập bổ sung."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo hướng dẫn kĩ thuật của Công văn 7991/BGDĐT-GDTrH, cấu trúc tỉ lệ điểm 40% Biết – 30% Hiểu – 30% Vận dụng ở Nhiệm vụ 1 phù hợp với định hướng phân bổ mức độ nhận thức của đề kiểm tra định kì.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Công văn 7991/BGDĐT-GDTrH định hướng tỉ lệ mức độ tư duy trong đề kiểm tra định kì phổ biến ở mức 40% Biết, 30% Hiểu và 30% Vận dụng (tỉ lệ 70% Biết – Hiểu và 30% Vận dụng)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Nhiệm vụ 1, việc bỏ qua bản đặc tả không làm giảm tính nhất quán của đề kiểm tra vì bảng ma trận đã mô tả chi tiết yêu cầu cần đạt và thao tác nhận thức cụ thể cho từng câu hỏi.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Bảng ma trận chỉ xác định phạm vi nội dung, dạng thức câu hỏi, số lượng và tỉ lệ điểm (\"đánh giá cái gì và bao nhiêu\"), còn bản đặc tả mới mô tả cụ thể yêu cầu cần đạt và thao tác nhận thức của từng ô để chuyển hóa thành câu hỏi đúng chuẩn.",
        "correction": "Ma trận chỉ phân bổ nội dung, số câu và điểm số; bản đặc tả là thành phần bắt buộc để mô tả chi tiết yêu cầu cần đạt và thao tác nhận thức cho từng ô khi biên soạn câu hỏi.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Quy tắc chấm đều 0,25 điểm/ý ở Nhiệm vụ 2 chưa đúng với thang điểm lũy tiến theo Công văn 7991/BGDĐT-GDTrH (1 ý đúng: 0,1; 2 ý: 0,25; 3 ý: 0,5; 4 ý: 1,0 điểm) vốn nhằm hạn chế rủi ro đoán mò.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Nếu chấm đều 0,25 điểm/ý, học sinh đoán ngẫu nhiên trung bình vẫn đạt 0,5 điểm/câu; thang lũy tiến 0,1 – 0,25 – 0,5 – 1,0 điểm theo Công văn 7991/BGDĐT-GDTrH giúp chống đoán mò và tăng độ phân hóa."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi đối chiếu Nhiệm vụ 3 và Nhiệm vụ 4 dưới góc độ nguyên tắc đánh giá, ghi chú chấm đóng ở Nhiệm vụ 3 làm suy giảm tính công bằng và tính giá trị của bài tự luận, trong khi Nhiệm vụ 4 mở rộng giá trị bài kiểm tra định kì sang tinh thần Đánh giá vì học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Loại bỏ cách giải toán hợp lí khác khiến học sinh có tư duy sáng tạo bị thiệt thòi (giảm tính công bằng và tính giá trị đo năng lực giải quyết vấn đề); ngược lại, phân tích lỗi sai sau kiểm tra định kì để phản hồi và điều chỉnh học tập thể hiện rõ triết lí Đánh giá vì học tập."
      }
    ],
    "takeaway": "Hồ sơ đề kiểm tra định kì theo Thông tư 22/2021/TT-BGDĐT và Công văn 7991/BGDĐT-GDTrH phải đồng bộ ma trận – bản đặc tả – đề – hướng dẫn chấm linh hoạt, đồng thời khai thác kết quả kiểm tra để cải thiện việc học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Thông tư 22/2021/TT-BGDĐT & Công văn 7991/BGDĐT-GDTrH)"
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
    "context": "Trong chủ đề **Bật xa tại chỗ** (Giáo dục thể chất 4, thực hiện đánh giá theo Thông tư 27/2020/TT-BGDĐT), giáo viên tổ chức 4 hoạt động đánh giá qua quan sát:",
    "tasks": [
      "Thiết kế Bảng kiểm gồm 5 chỉ báo Có/Không xếp theo trình tự động tác (đứng vào vạch, đánh tay tạo đà, khuỵu gối, bật nhảy hai chân, tiếp đất), trong đó chỉ báo số 5 ghi \"Tiếp đất tốt và đẹp mắt\".",
      "Thiết kế Thang đánh giá dạng số từ 1 đến 5 để ghi nhận mức độ phối hợp tay – chân khi bật nhảy nhưng trên phiếu chỉ in các chữ số 1, 2, 3, 4, 5 mà không có chú thích ý nghĩa từng mức.",
      "Tổ chức cho học sinh bắt cặp, dùng bảng kiểm đơn giản 4 thao tác tường minh để quan sát và góp ý cho bạn trong giờ luyện tập.",
      "Cuối chủ đề, giáo viên chỉ dùng Bảng kiểm Có/Không để phân loại 4 mức độ thành thạo kĩ thuật bật xa của học sinh nhằm viết nhận xét chi tiết theo Thông tư 27/2020/TT-BGDĐT."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "correction": "Chỉ báo số 5 (\"Tiếp đất tốt và đẹp mắt\") mang tính cảm tính, không quan sát tường minh; cần sửa thành hành vi cụ thể có thể xác nhận dứt khoát Có/Không.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 vận dụng hợp lí ưu thế của bảng kiểm trong đánh giá thường xuyên theo Thông tư 27/2020/TT-BGDĐT vì cấu trúc ngắn gọn, trực quan giúp học sinh lớp 4 dễ dàng đánh giá đồng đẳng ngay khi luyện tập.",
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
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 2 & Thông tư 27/2020/TT-BGDĐT)"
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
      "Dùng Thang đánh giá dạng đồ thị (trục đường thẳng chia từ Mức 1 đến Mức 4 có mô tả ngắn ở mỗi mốc) để quan sát mức độ hợp tác nhóm, đánh dấu (×) vào khoảng giữa Mức 2 và Mức 3 cho một học sinh có biểu hiện trung gian.",
      "Thiết kế một bảng gọi là \"Rubric đánh giá áp phích\" gồm 4 tiêu chí (Thông điệp, Bố cục, Màu sắc, Thuyết minh) và 4 cột mức độ (Chưa đạt, Đạt, Khá, Tốt) nhưng để trống phần mô tả chi tiết cho từng mức.",
      "Khi hoàn thiện bản Rubric cho phần thuyết minh áp phích, giáo viên viết mô tả từ mức trung bình trước rồi mới suy ngược lên mức cao nhất và xuống mức thấp nhất.",
      "Giáo viên giữ kín bản Rubric và chỉ công bố sau khi học sinh đã nộp sản phẩm để \"tránh gò bó sự sáng tạo\"."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cấu trúc chuẩn của một Phiếu đánh giá theo tiêu chí (Rubric) gồm ba thành phần cơ bản: các tiêu chí đánh giá, thang mức độ chất lượng và phần mô tả chi tiết biểu hiện cho từng mức độ.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Ba thành phần cốt lõi tạo nên Rubric là tiêu chí đánh giá, các mức độ đạt được và mô tả tường minh biểu hiện chất lượng ở từng mức; thiếu mô tả mức độ thì công cụ chưa phải Rubric."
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
        "text": "Công cụ ở Nhiệm vụ 2 và quy trình viết mô tả ở Nhiệm vụ 3 đều phù hợp với kĩ thuật thiết kế Rubric phân tích cho sản phẩm nghệ thuật vì giúp linh hoạt hóa ranh giới giữa các mức.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhiệm vụ 2 thiếu mô tả chi tiết từng mức nên thực chất mới là thang đánh giá đơn giản (dễ gây chấm cảm tính); Nhiệm vụ 3 cũng ngược quy trình khuyến nghị: cần viết mô tả mức cao nhất và mức thấp nhất trước làm mốc biên, sau đó mới viết các mức trung gian để phân bậc rạch ròi.",
        "correction": "Nhiệm vụ 2 thiếu mô tả mức độ nên chưa phải Rubric, còn Nhiệm vụ 3 cần viết mô tả từ mức cao nhất và mức thấp nhất trước rồi mới hoàn thiện các mức trung gian.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Lí do giữ kín Rubric ở Nhiệm vụ 4 phản ánh sự nhầm lẫn giữa \"tiêu chí chất lượng\" và \"khuôn mẫu rập khuôn\": công bố Rubric mở từ đầu vừa bảo đảm tính công bằng, hỗ trợ Đánh giá vì học tập vừa không triệt tiêu sáng tạo.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Rubric tốt chỉ định hướng chuẩn chất lượng cần đạt (thông điệp rõ, bố cục hài hòa, ý tưởng độc đáo) chứ không áp đặt một mẫu áp phích cố định; giấu tiêu chí đến khi nộp bài làm mất tính minh bạch và tước bỏ cơ hội tự điều chỉnh của học sinh."
      }
    ],
    "takeaway": "Rubric đạt chuẩn phải có đủ mô tả tường minh cho từng mức độ (viết từ hai đầu biên vào giữa) và được công bố công khai ngay khi giao nhiệm vụ để định hướng chất lượng mà vẫn tôn trọng sáng tạo.",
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
      "Học sinh tự chọn 4 minh chứng tiêu biểu qua các giai đoạn kèm phiếu chú giải (thời điểm, nhiệm vụ, kĩ năng thể hiện, lí do chọn) và đoạn tự phản tư về sự thay đổi của bản thân.",
      "Ở một lớp cùng khối, giáo viên yêu cầu gom mọi tờ nháp, phiếu bài tập và ảnh sinh hoạt lớp vào cặp hồ sơ mà không đề ra mục tiêu hay nguyên tắc chọn lọc minh chứng.",
      "Giáo viên dựa trên Rubric đã công bố từ đầu để nhận xét tiến bộ theo thời gian (đối chiếu sản phẩm đầu kì và cuối kì của chính học sinh đó) kết hợp trao đổi với phụ huynh.",
      "Cuối học kì, tổ chuyên môn đề xuất lấy điểm trình bày hình thức của Hồ sơ học tập làm căn cứ duy nhất để đánh giá định kì và lập bảng xếp hạng so sánh giữa các học sinh."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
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
        "explanation": "Đúng. Tự giải trình lí do chọn minh chứng và tự nhìn nhận sự thay đổi của bản thân giúp người học làm chủ tiến trình học tập theo tinh thần Đánh giá là học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc đối chiếu sản phẩm đầu kì – cuối kì của chính học sinh theo Rubric và trao đổi với phụ huynh ở Nhiệm vụ 3 vận dụng đúng tinh thần đánh giá vì sự tiến bộ của người học (đánh giá theo chuẩn tiêu chí cá nhân).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. So sánh với chính mình theo tiến trình thời gian dựa trên tiêu chí tường minh kết hợp minh chứng trực quan khi trao đổi với gia đình giúp phản hồi cụ thể, minh bạch và định hướng tiến bộ."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 mắc sai sót kép về tính giá trị và quy định đánh giá: vừa lệch trọng tâm từ năng lực sang hình thức trình bày, vừa trái với đặc thù môn Hoạt động trải nghiệm, hướng nghiệp vốn đánh giá bằng nhận xét theo Thông tư 22/2021/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Theo Thông tư 22/2021/TT-BGDĐT, Hoạt động trải nghiệm, hướng nghiệp là môn đánh giá bằng nhận xét (Đạt/Chưa đạt), không dùng điểm số để xếp hạng cơ học; hơn nữa chấm thiên về hình thức bìa hồ sơ và dùng hồ sơ làm căn cứ duy nhất sẽ làm lệch mục tiêu đánh giá năng lực."
      }
    ],
    "takeaway": "Hồ sơ học tập phát huy giá trị cao nhất khi gắn chọn lọc minh chứng với tự phản tư, đối chiếu tiến bộ cá nhân theo tiêu chí và tuân thủ đúng hình thức đánh giá môn học theo Thông tư 22/2021/TT-BGDĐT.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1, 2 & Thông tư 22/2021/TT-BGDĐT)"
  },
  {
    "id": "COMM005-TF-041",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên **Ngữ văn 10** lập bảng kế hoạch đánh giá cho chủ đề **Viết văn bản nghị luận phân tích, đánh giá một tác phẩm thơ** (5 tiết, sĩ số 45 học sinh) theo quy trình 4 bước:",
    "tasks": [
      "**Bước 1:** Liệt kê đủ 3 yêu cầu cần đạt của chủ đề (nhận biết đặc điểm thể loại thơ; viết được bài nghị luận phân tích tác phẩm thơ; biết giới thiệu, trao đổi về bài viết), tách thành chỉ báo quan sát được và gắn với năng lực đặc thù, năng lực chung.",
      "**Bước 2:** Với cả 3 yêu cầu cần đạt nêu trên, giáo viên dự kiến chỉ dùng phương pháp kiểm tra viết với công cụ câu hỏi nhiều lựa chọn.",
      "**Bước 3:** Dự kiến dành 1 tiết cuối (45 phút) để tổ chức hỏi – đáp cá nhân lần lượt cho cả 45 học sinh, mỗi em trình bày và trả lời phản biện 3 phút.",
      "**Bước 4:** Tổng hợp thành bảng kế hoạch gồm 5 cột (Năng lực/phẩm chất; Yêu cầu cần đạt; Phương pháp đánh giá; Công cụ đánh giá; Thời điểm đánh giá) và rà soát theo 5 tiêu chí."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thực hiện đúng Bước 1 của quy trình lập kế hoạch đánh giá chủ đề và tạo nền tảng đáp ứng tiêu chí tính bao phủ khi rà soát bản kế hoạch ở Bước 4.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Bước 1 yêu cầu xác định đầy đủ các yêu cầu cần đạt của chủ đề, cụ thể hóa thành chỉ báo đo được và gắn với năng lực/phẩm chất tương ứng để bảo đảm tính bao phủ."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Phương án ở Nhiệm vụ 2 tuy hạn chế về tính đa dạng nhưng vẫn bảo đảm tốt tính giá trị vì câu hỏi nhiều lựa chọn có thể đo gián tiếp cả kĩ năng viết bài nghị luận lẫn kĩ năng thuyết trình, trao đổi.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhiệm vụ 2 vi phạm đồng thời cả tính đa dạng lẫn tính giá trị: câu hỏi nhiều lựa chọn không thể đo trực tiếp năng lực tạo lập văn bản nghị luận (cần chấm sản phẩm bài viết bằng Rubric) và kĩ năng nói – trao đổi (cần quan sát/vấn đáp kèm bảng kiểm hoặc thang đánh giá).",
        "correction": "Nhiệm vụ 2 vi phạm cả tính giá trị lẫn tính đa dạng vì câu hỏi nhiều lựa chọn không tương thích với bản chất đo lường của yêu cầu viết bài nghị luận và giới thiệu, trao đổi.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách bố trí thời điểm ở Nhiệm vụ 3 bảo đảm tiêu chí tính khả thi vì hoàn tất đánh giá vấn đáp trực tiếp cho 100% học sinh ngay trong một tiết học mà không mất thời gian chấm bài viết ngoài giờ.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Tổng thời lượng cần thiết là 45 × 3 = 135 phút (tương đương 3 tiết), vượt gấp ba lần quỹ thời gian 1 tiết (45 phút), vi phạm nghiêm trọng tiêu chí tính khả thi xét theo sĩ số và thời lượng thực tế.",
        "correction": "Hỏi – đáp cá nhân 45 học sinh × 3 phút = 135 phút vượt xa quỹ 45 phút của một tiết học, không đáp ứng tiêu chí tính khả thi.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để sửa lỗi bất khả thi ở Nhiệm vụ 3 mà vẫn đánh giá được yêu cầu \"giới thiệu, trao đổi về bài viết\" cho cả 45 học sinh trong 1 tiết, giải pháp tối ưu là cắt thời gian vấn đáp xuống 40 giây mỗi em và yêu cầu giáo viên chấm độc lập từng em trên bục giảng.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Ép xuống 40 giây/em khiến học sinh không kịp trình bày và trao đổi phản biện (phá vỡ tính giá trị của kĩ năng nói – nghe); giải pháp tối ưu để cân bằng tính giá trị và tính khả thi là tổ chức trình bày – trao đổi theo nhóm nhỏ có bảng kiểm/Rubric đánh giá đồng đẳng, giáo viên quan sát chọn mẫu kết hợp đại diện một số nhóm trình bày trước lớp.",
        "correction": "Cắt xuống 40 giây/em làm mất tính giá trị của kĩ năng giới thiệu, trao đổi; phương án tối ưu là tổ chức trao đổi theo nhóm nhỏ kèm bảng kiểm/Rubric đánh giá đồng đẳng kết hợp giáo viên quan sát chọn mẫu.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Lập kế hoạch đánh giá chủ đề theo 4 bước và rà soát 5 tiêu chí (bao phủ, giá trị, đa dạng, khả thi, gắn kết tiến trình dạy học) đòi hỏi giải bài toán cân bằng giữa tính giá trị mục tiêu và tính khả thi lớp đông.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3"
  },
  {
    "id": "COMM005-TF-042",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1",
      "chuong2"
    ],
    "sub": "lap-ke-hoach",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Giáo viên môn **Giáo dục kinh tế và pháp luật 11** xây dựng kế hoạch đánh giá cho chủ đề **Cạnh tranh, cung – cầu trong nền kinh tế thị trường** (6 tiết) gồm 4 hạng mục:",
    "tasks": [
      "**Đầu chủ đề (tiết 1):** Dùng phiếu KWL và hỏi – đáp nhanh về hiện tượng giá rau củ tăng cao sau bão để xác định kiến thức nền (đánh giá chẩn đoán).",
      "**Trong chủ đề (tiết 2–4):** Với yêu cầu cần đạt \"giải thích được nguyên nhân cạnh tranh và ảnh hưởng của cung – cầu đến giá cả\", giáo viên kết hợp kiểm tra viết, vấn đáp qua bài tập tình huống và dùng thang đánh giá mô tả quan sát hợp tác nhóm.",
      "**Cuối chủ đề (tiết 5–6):** Tổ chức dự án nhỏ khảo sát biến động giá một mặt hàng thiết yếu tại địa phương, phối hợp Rubric chấm báo cáo sản phẩm với bảng kiểm theo dõi tiến độ, hồ sơ dự án, tự đánh giá và đánh giá đồng đẳng.",
      "**Thuyết minh kế hoạch:** Giáo viên ghi chú rằng 4 bước lập kế hoạch đánh giá chủ đề (Chương 3) thực chất là phiên bản rút gọn, đồng nhất về bản chất thao tác với quy trình đánh giá 8 bước trong giáo dục (Chương 1)."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ghi chú thuyết minh ở Nhiệm vụ 4 là chính xác vì 4 bước lập kế hoạch đánh giá chủ đề và quy trình đánh giá 8 bước đều mô tả cùng một chuỗi thao tác thực thi một đợt kiểm tra đơn lẻ.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Quy trình 8 bước ở Chương 1 mô tả trình tự triển khai một hoạt động đánh giá nói chung (từ xác định mục đích đến phản hồi, sử dụng kết quả), còn 4 bước ở Chương 3 là quy trình thiết kế bản kế hoạch tổng thể cho cả một chủ đề dạy học.",
        "correction": "Quy trình 8 bước (Chương 1) là các bước thực thi một hoạt động đánh giá, còn 4 bước lập kế hoạch đánh giá (Chương 3) là thao tác thiết kế bảng kế hoạch tổng thể cho cả chủ đề dạy học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Trong Nhiệm vụ 3, việc sử dụng đồng thời bảng kiểm tiến độ và hồ sơ dự án là dư thừa vì bản Rubric đánh giá báo cáo cuối cùng đã bao quát chức năng theo dõi quá trình làm việc của các nhóm.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Rubric báo cáo chủ yếu đo chất lượng sản phẩm đầu ra cuối dự án, còn bảng kiểm tiến độ và hồ sơ dự án đo quá trình triển khai, sự phân công và điều chỉnh kịp thời trong suốt quá trình thực hiện; các công cụ này bổ trợ chứ không thay thế nhau.",
        "correction": "Bảng kiểm tiến độ và hồ sơ dự án có chức năng theo dõi quá trình và phân định đóng góp thành viên, bổ trợ thiết yếu cho Rubric chấm sản phẩm báo cáo cuối cùng.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trình tự bố trí từ Nhiệm vụ 1 đến Nhiệm vụ 3 đáp ứng tốt tiêu chí gắn kết với tiến trình dạy học và tiêu chí tính đa dạng nhờ trải dọc ba giai đoạn (đầu – trong – cuối chủ đề) với nhiều phương pháp, công cụ và chủ thể đánh giá.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Kế hoạch nối liền chẩn đoán đầu vào (KWL, hỏi – đáp), đánh giá thường xuyên trong quá trình (tình huống, quan sát bằng thang đo) và đánh giá sản phẩm dự án cuối chủ đề (Rubric, bảng kiểm, tự đánh giá, đồng đẳng)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu rà soát kế hoạch này theo tiêu chí tính khả thi trong quỹ 6 tiết, điểm rủi ro ẩn cần điều chỉnh ở Nhiệm vụ 3 là kiểm soát phạm vi khảo sát địa phương và tối giản số tiêu chí bảng kiểm/hồ sơ để tránh quá tải cho học sinh và giáo viên.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Dù kế hoạch rất mạnh về tính giá trị và tính đa dạng, dự án khảo sát thực địa kèm ba công cụ (Rubric, bảng kiểm, hồ sơ) trong chỉ 2 tiết cuối rất dễ quá tải; kiểm soát quy mô khảo sát và tinh gọn công cụ là điều chỉnh thiết yếu để giữ cân bằng tính khả thi."
      }
    ],
    "takeaway": "Bản kế hoạch đánh giá chủ đề chất lượng cần phân biệt rõ với quy trình đánh giá 8 bước, gắn chặt tiến trình dạy học và chủ động kiểm soát rủi ro quá tải để bảo đảm tính khả thi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1 và Chương 2)"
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
      "**Đề A:** Bài trắc nghiệm 30 câu chọn trọng âm và ngữ pháp trên máy tính; khi cho cùng nhóm học sinh làm lại sau 1 tuần, kết quả điểm số của hầu hết học sinh gần như giữ nguyên ổn định và máy chấm hoàn toàn thống nhất.",
      "**Đề B:** Học sinh thực hiện hội thoại tình huống 3 phút theo Rubric 4 tiêu chí đã công bố từ đầu tháng, nhưng hai giám khảo chấm độc lập không tập huấn chuẩn hóa nên chênh lệch tới 2,5 điểm trên cùng bài nói.",
      "**Điều chỉnh lớp học:** Với một học sinh bị nói lắp nhẹ, giáo viên cho em thêm 30 giây chuẩn bị dàn ý ngắn trước khi nói và tập trung chấm nội dung, độ mạch lạc giao tiếp thay vì trừ nặng lỗi ngập ngừng phát âm.",
      "**Đề xuất cải tiến của tổ:** Một thành viên đề nghị chuẩn hóa giám khảo Đề B bằng buổi chấm thử 3 băng ghi âm mẫu để thống nhất cách hiểu mức độ tiêu chí Rubric trước khi chấm đại trà."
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
        "text": "Cách hỗ trợ thêm 30 giây chuẩn bị ở Nhiệm vụ 3 phù hợp với nguyên tắc bảo đảm tính công bằng vì loại bỏ rào cản không liên quan đến năng lực giao tiếp mục tiêu thay vì áp đặt điều kiện cơ học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Tính công bằng trong đánh giá đòi hỏi tạo cơ hội bình đẳng để mọi người học bộc lộ đúng năng lực thực chất, không đồng nghĩa với cào bằng điều kiện một cách cứng nhắc đối với học sinh có khó khăn đặc thù."
      },
      {
        "id": "d",
        "key": "d",
        "text": "So với phương án chuẩn hóa giám khảo ở Nhiệm vụ 4, việc chuyển sang dùng Đề A làm công cụ duy nhất đánh giá kĩ năng Nói là lựa chọn tối ưu hơn để đồng thời đạt tính khách quan và tính giá trị.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Dùng Đề A chỉ giải quyết tính khách quan bề mặt nhưng đánh mất hoàn toàn tính giá trị đo kĩ năng Nói; trái lại, giữ Đề B kết hợp tập huấn chấm mẫu ở Nhiệm vụ 4 mới vừa bảo toàn tính giá trị vừa nâng cao độ tin cậy liên giám khảo và tính khách quan.",
        "correction": "Phương án tối ưu là giữ Đề B (bảo đảm tính giá trị kĩ năng Nói) và triển khai tập huấn chấm mẫu như Nhiệm vụ 4 để nâng cao tính khách quan và độ tin cậy giữa các giám khảo.",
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
    "context": "Trong học kì II môn **Sinh học 10**, giáo viên triển khai 4 hoạt động đánh giá nhằm phân tích mối quan hệ giữa ba triết lí (**Đánh giá kết quả học tập**, **Đánh giá vì học tập**, **Đánh giá là học tập**) với **đánh giá thường xuyên** và **đánh giá định kì**:",
    "tasks": [
      "**Hoạt động 1 (trong tiết thực hành):** Học sinh tự đối chiếu tiêu bản kính hiển vi của mình với bảng tiêu chí minh họa, ghi nhật kí học tập nêu 1 lỗi thao tác và tự đề ra cách chỉnh tiêu cự cho lần sau.",
      "**Hoạt động 2 (sau kiểm tra giữa kì):** Ngoài việc ghi điểm vào sổ theo Thông tư 22/2021/TT-BGDĐT, giáo viên thống kê tỉ lệ sai theo từng câu hỏi về phân bào để điều chỉnh kế hoạch ôn tập tuần kế tiếp.",
      "**Hoạt động 3 (cuối chương):** Giáo viên cho làm bài kiểm tra 15 phút (lấy điểm đánh giá thường xuyên) nhưng chỉ thu bài chốt điểm vào sổ mà không trả bài hay phản hồi lỗi sai.",
      "**Hoạt động 4 (trước kiểm tra cuối kì):** Giáo viên dùng kết quả tổng hợp từ phiếu phản hồi thường xuyên và bài giữa kì để tổ chức nhóm học sinh luyện tập phân hóa theo lỗ hổng kiến thức."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa ba triết lí đánh giá và hai hình thức đánh giá thường xuyên, đánh giá định kì:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo tinh thần phân loại triết lí đánh giá trong giáo dục hiện đại, đánh giá thường xuyên đồng nhất 1–1 với Đánh giá vì học tập, còn đánh giá định kì đồng nhất 1–1 với Đánh giá kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Ba triết lí đánh giá phân biệt theo mục đích sử dụng thông tin và vai trò chủ thể, không đồng nhất cơ học với hình thức tổ chức (thường xuyên hay định kì).",
        "correction": "Không thể đồng nhất 1–1 hình thức đánh giá thường xuyên/định kì với các triết lí đánh giá; sự phân biệt cốt lõi nằm ở mục đích sử dụng minh chứng và vai trò của giáo viên, học sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động 1 thể hiện rõ bản chất của triết lí Đánh giá là học tập vì học sinh giữ vai trò chủ thể tự giám sát bằng tiêu chí, tự phản tư và điều chỉnh chiến lược học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Điểm phân biệt cốt lõi của Đánh giá là học tập so với Đánh giá vì học tập là người học trực tiếp thực hiện tự đánh giá, tự phản tư siêu nhận thức và lập kế hoạch cải thiện."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hoạt động 3 thuộc triết lí Đánh giá vì học tập vì điểm số của bài kiểm tra 15 phút được ghi nhận vào cột đánh giá thường xuyên theo Thông tư 22/2021/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù mang danh nghĩa cột điểm đánh giá thường xuyên, việc chỉ thu bài chốt điểm mà không phản hồi hay điều chỉnh dạy học khiến Hoạt động 3 thực chất vận hành theo lối Đánh giá kết quả học tập.",
        "correction": "Bài kiểm tra 15 phút chỉ chốt điểm mà không phản hồi và điều chỉnh việc học vẫn mang bản chất Đánh giá kết quả học tập, chưa đạt tinh thần Đánh giá vì học tập.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Sự kết nối giữa Hoạt động 2 và Hoạt động 4 cho thấy một bài đánh giá định kì có thể đồng thời thực hiện hai chức năng: xác nhận kết quả theo quy định (Đánh giá kết quả học tập) và cung cấp dữ liệu chẩn đoán để dạy học phân hóa (Đánh giá vì học tập).",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Cùng một dữ liệu kiểm tra giữa kì, cách giáo viên khai thác sau kiểm tra quyết định giá trị sư phạm của nó: ghi sổ đáp ứng yêu cầu quản lí, còn phân tích lỗi để dạy học phân hóa chuyển hóa kết quả định kì thành động lực tiến bộ cho học sinh."
      }
    ],
    "takeaway": "Ba triết lí Đánh giá kết quả học tập, Đánh giá vì học tập và Đánh giá là học tập được phân định bởi mục đích sử dụng thông tin và vai trò chủ thể, không đồng nhất cơ học với nhãn đánh giá thường xuyên hay định kì.",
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
      "**Sản phẩm đơn lẻ cuối chủ đề:** Mỗi học sinh nộp 01 bài nghị luận hoàn chỉnh về một tác phẩm truyện để giáo viên chấm theo Rubric 4 tiêu chí.",
      "**Hồ sơ học tập cả học kì:** Học sinh lưu có chọn lọc 3 chu kì viết gồm bản nháp, phiếu góp ý đồng đẳng của bạn theo bảng tiêu chí, bản chỉnh sửa cuối và đoạn tự phản tư về tiến bộ của bản thân.",
      "**Tập huấn phản hồi đồng đẳng:** Trước khi chấm chéo, giáo viên hướng dẫn cả lớp thực hành góp ý trên một bài viết mẫu bằng Rubric và yêu cầu nêu ít nhất 2 điểm đạt kèm 1 gợi ý chỉnh sửa cụ thể.",
      "**Tổng kết cuối kì:** Giáo viên dự định dùng điểm trung bình do bạn học chấm chéo trong các phiếu góp ý đồng đẳng thay thế trực tiếp cho điểm bài kiểm tra cuối kì môn Ngữ văn."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Điểm khác biệt cốt lõi giữa Hồ sơ học tập (Nhiệm vụ 2) với đánh giá sản phẩm học tập đơn lẻ (Nhiệm vụ 1) là Hồ sơ học tập lưu giữ có chọn lọc chuỗi minh chứng theo tiến trình thời gian gắn với sự tự phản tư của người học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá qua sản phẩm đơn lẻ phản ánh lát cắt chất lượng tại một thời điểm, còn Hồ sơ học tập thể hiện tiến trình phát triển có chọn lọc kèm năng lực tự phản tư theo thời gian."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc cho học sinh luyện góp ý trên bài mẫu theo Rubric ở Nhiệm vụ 3 giúp nâng cao độ tin cậy của đánh giá đồng đẳng vì hình thành chuẩn hiểu tiêu chí thống nhất và hạn chế nhận xét cảm tính.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tập huấn trên bài mẫu giúp học sinh nắm rõ ranh giới các mức độ trong Rubric, biết đưa ra phản hồi xây dựng dựa trên minh chứng thay vì khen chê chung chung."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Nhiệm vụ 2, học sinh nên chỉ lưu bản chỉnh sửa đạt điểm cao nhất và bỏ bản nháp cùng phiếu góp ý của bạn để hồ sơ gọn gàng và thể hiện rõ quá trình tiến bộ năng lực viết.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nếu loại bỏ bản nháp và phiếu góp ý đồng đẳng, hồ sơ chỉ còn các sản phẩm cuối cùng mà mất đi minh chứng trực tiếp về quá trình phát hiện lỗi, tiếp thu phản hồi và cải thiện bài viết theo thời gian.",
        "correction": "Hồ sơ học tập theo hướng theo dõi tiến bộ cần lưu chọn lọc cả bản nháp, phiếu phản hồi, bản chỉnh sửa và đoạn tự phản tư để chứng minh quá trình phát triển năng lực viết.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dự định ở Nhiệm vụ 4 giúp giảm tải chấm bài cho giáo viên mà vẫn bảo đảm tính công bằng và tuân thủ thẩm quyền đánh giá định kì theo Thông tư 22/2021/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Đánh giá đồng đẳng có giá trị cao trong đánh giá thường xuyên (Đánh giá vì học tập/là học tập) nhưng dễ chịu tác động bởi quan hệ bạn bè và độ chênh năng lực chấm; dùng điểm bạn chấm thay trực tiếp điểm kiểm tra cuối kì vừa làm suy giảm độ tin cậy – tính công bằng, vừa sai thẩm quyền đánh giá định kì của giáo viên bộ môn theo Thông tư 22/2021/TT-BGDĐT.",
        "correction": "Đánh giá đồng đẳng nên dùng để cung cấp phản hồi cải thiện trong đánh giá thường xuyên; điểm đánh giá định kì cuối kì phải do giáo viên trực tiếp thẩm định và chịu trách nhiệm theo Thông tư 22/2021/TT-BGDĐT.",
        "misconceptionTag": "role-reversal"
      }
    ],
    "takeaway": "Hồ sơ học tập kết hợp tự đánh giá và đánh giá đồng đẳng có tập huấn Rubric phát huy mạnh triết lí Đánh giá là học tập – vì học tập, nhưng cần phân định rõ vai trò phản hồi quá trình với thẩm quyền chấm định kì của giáo viên.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2, 3 & Thông tư 22/2021/TT-BGDĐT"
  },
  {
    "id": "COMM005-C2-TF-002",
    "type": "true_false_group",
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "van-ban-phap-li",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong buổi tập huấn liên cấp giữa trường Tiểu học (áp dụng **Thông tư 27/2020/TT-BGDĐT**) và trường THCS (áp dụng **Thông tư 22/2021/TT-BGDĐT**), hai tổ chuyên môn trao đổi 4 tình huống vận dụng quy định đánh giá:",
    "tasks": [
      "**Tình huống 1 (Lớp 4 – Tiểu học):** Trong đánh giá thường xuyên, giáo viên kết hợp 4 phương pháp (quan sát; đánh giá qua hồ sơ học tập, sản phẩm, hoạt động; vấn đáp; kiểm tra viết), tổ chức cho học sinh tự nhận xét, nhận xét bạn và trao đổi với cha mẹ học sinh để phối hợp động viên.",
      "**Tình huống 2 (Lớp 5 – Tiểu học):** Vào giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học, giáo viên chủ nhiệm phối hợp với các giáo viên dạy cùng lớp tổng hợp đánh giá định kì về sự hình thành, phát triển phẩm chất chủ yếu và năng lực cốt lõi theo 3 mức: Tốt, Đạt, Cần cố gắng.",
      "**Tình huống 3 (Lớp 8 – THCS):** Trong học kì I môn Giáo dục công dân, giáo viên sử dụng hỏi – đáp, thuyết trình và sản phẩm học tập trong đánh giá thường xuyên; tổ chức 01 lần đánh giá giữa kì bằng dự án học tập nhỏ và 01 lần đánh giá cuối kì bằng bài kiểm tra viết, kết hợp nhận xét với điểm số thang 10.",
      "**Tình huống 4 (Lớp 8 – THCS):** Giáo viên bộ môn Toán đề xuất chuyển kết quả bài kiểm tra định kì cuối kì I từ nhận xét kết hợp điểm số thang 10 sang chỉ ghi 3 mức (Tốt, Đạt, Cần cố gắng) như đánh giá phẩm chất, năng lực ở Tiểu học để thống nhất liên cấp."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau khi đối chiếu Thông tư 27/2020/TT-BGDĐT và Thông tư 22/2021/TT-BGDĐT:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Tình huống 2, việc đánh giá định kì về phẩm chất chủ yếu và năng lực cốt lõi của học sinh tiểu học vào 4 mốc thời điểm theo 3 mức (Tốt, Đạt, Cần cố gắng) phù hợp với quy định của Thông tư 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 27/2020/TT-BGDĐT quy định đánh giá định kì về sự hình thành và phát triển phẩm chất chủ yếu, năng lực cốt lõi ở cấp Tiểu học thực hiện vào giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học theo 3 mức: Tốt, Đạt, Cần cố gắng."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Tình huống 1, việc để học sinh lớp 4 tự nhận xét, nhận xét bạn và phối hợp với cha mẹ học sinh là không phù hợp vì Thông tư 27/2020/TT-BGDĐT quy định chỉ giáo viên mới có quyền nhận xét quá trình rèn luyện của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Thông tư 27/2020/TT-BGDĐT nêu rõ học sinh được tự nhận xét và tham gia nhận xét bạn, nhóm bạn về biểu hiện từng phẩm chất chủ yếu, năng lực cốt lõi để hoàn thiện bản thân; đồng thời cha mẹ học sinh trao đổi, phối hợp với giáo viên trong việc theo dõi, động viên và giúp đỡ học sinh.",
        "correction": "Thông tư 27/2020/TT-BGDĐT khuyến khích đa chủ thể tham gia đánh giá thường xuyên: giáo viên nhận xét hỗ trợ kịp thời, học sinh tự nhận xét và nhận xét bạn, còn cha mẹ học sinh phối hợp theo dõi và động viên.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Tình huống 3, kế hoạch của giáo viên lớp 8 chưa đúng quy định của Thông tư 22/2021/TT-BGDĐT vì môn Giáo dục công dân thuộc nhóm môn đánh giá bằng nhận xét (Đạt/Chưa đạt) và đánh giá định kì không được dùng dự án học tập.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai ở cả hai vế. Theo Thông tư 22/2021/TT-BGDĐT, chỉ 4 môn/hoạt động (GDTC; Nghệ thuật; Nội dung giáo dục của địa phương; Hoạt động trải nghiệm, hướng nghiệp) đánh giá bằng nhận xét; Giáo dục công dân thuộc các môn còn lại nên đánh giá bằng nhận xét kết hợp điểm số thang 10 và đánh giá định kì được thực hiện qua bài kiểm tra, bài thực hành hoặc dự án học tập.",
        "correction": "Môn Giáo dục công dân ở cấp THCS đánh giá bằng nhận xét kết hợp điểm số thang 10 và đánh giá định kì được phép tổ chức qua bài kiểm tra, bài thực hành hoặc dự án học tập.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Tình huống 4 vừa trái quy định của Thông tư 22/2021/TT-BGDĐT vừa đánh đồng công cụ giữa hai cấp học, bởi môn Toán ở THCS phải đánh giá bằng nhận xét kết hợp điểm số thang 10 chứ không dùng thang 3 mức phẩm chất, năng lực của Tiểu học.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Thông tư 22/2021/TT-BGDĐT quy định môn Toán ở cấp THCS đánh giá bằng nhận xét kết hợp điểm số thang 10 (thể hiện bằng điểm trung bình môn học kì và cả năm); áp dụng thang 3 mức phẩm chất, năng lực của Tiểu học vừa sai phạm vi pháp lí vừa làm mất thông tin đánh giá kết quả học tập môn học."
      }
    ],
    "takeaway": "Cần nắm vững sự liên thông và khác biệt giữa **Thông tư 27/2020/TT-BGDĐT** (Tiểu học: ĐGTX đa phương pháp – đa chủ thể, ĐGĐK phẩm chất/năng lực 4 mốc theo 3 mức Tốt–Đạt–Cần cố gắng) và **Thông tư 22/2021/TT-BGDĐT** (Trung học: 4 môn nhận xét vs các môn nhận xét kết hợp điểm số thang 10, ĐGĐK linh hoạt qua bài kiểm tra, thực hành, dự án).",
    "source": "Thông tư 27/2020/TT-BGDĐT; Thông tư 22/2021/TT-BGDĐT; Giáo trình COMM005 — Chương 2"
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
      "**Hồ sơ thiết kế (Minh chứng 1):** Đề kiểm tra có đủ ma trận phân bổ tỉ lệ Biết 40% – Hiểu 30% – Vận dụng 30% và bản đặc tả nêu rõ yêu cầu cần đạt, dạng thức câu hỏi và thao tác tư duy cho từng đơn vị kiến thức.",
      "**Câu trắc nghiệm số 12 (Minh chứng 2):** Phần dẫn diễn đạt rõ ràng, truyền đạt ý hoàn chỉnh; 4 phương án A, B, C, D cùng cấu trúc ngữ pháp và có độ dài tương đương; 3 phương án nhiễu đều xuất phát từ những lỗi sai phổ biến của học sinh khi xác định cấu hình electron nguyên tử.",
      "**Cặp câu trắc nghiệm số 18 – 19 (Minh chứng 3):** Câu 19 mở đầu bằng \"Dựa vào kết quả nguyên tố X vừa xác định ở Câu 18, hãy cho biết...\" và có phương án D là \"Tất cả các phương án trên đều đúng\", kèm một phương án nhiễu sử dụng từ \"không bao giờ\".",
      "**Câu tự luận số 3 (Minh chứng 4):** Ma trận và bản đặc tả phân bổ 1,5 điểm ở mức Vận dụng, nhưng đề chỉ yêu cầu \"Phát biểu định nghĩa đồng vị và viết kí hiệu nguyên tử\" (mức Nhận biết); hướng dẫn chấm chỉ ghi một câu trả lời mẫu ngắn, không chia ý và không nêu tiêu chí cho các cách diễn đạt tương đương."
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
      "**Công cụ 1 (Bảng kiểm):** Gồm 6 mục Có/Không kiểm tra các bước an toàn điện tối thiểu trước khi cấp nguồn cho mạch đèn (ngắt nguồn trước khi nối dây, bọc cách điện mối nối, kiểm tra điện áp định mức...).",
      "**Công cụ 2 (Thang đánh giá mô tả 4 mức):** Quan sát tần suất và mức độ chủ động hợp tác của từng thành viên trong các buổi làm việc nhóm (Chưa thực hiện – Thỉnh thoảng – Thường xuyên – Rất thường xuyên, kèm mô tả hành vi).",
      "**Công cụ 3 (Phiếu đánh giá theo tiêu chí – Rubric phân tích):** Gồm 4 tiêu chí độc lập (Tính khoa học của mạch, Độ sáng an toàn, Tính thẩm mĩ, Kĩ năng thuyết trình), mỗi tiêu chí mô tả tường minh 4 mức độ chất lượng và được công bố từ tiết đầu dự án.",
      "**Biện pháp chấm điểm nhóm:** Giáo viên dự kiến chỉ lấy một điểm chung theo Công cụ 3 ghi đồng loạt cho cả 5 thành viên trong nhóm và không sử dụng dữ liệu quan sát từ Công cụ 2 khi xác định điểm cá nhân."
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
        "text": "So với Rubric tổng thể, Công cụ 3 (Rubric phân tích) có ưu thế vượt trội hơn trong Đánh giá vì học tập vì tách bạch mức đạt theo từng tiêu chí, giúp học sinh nhận diện rõ điểm mạnh và khâu cần cải thiện.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Rubric phân tích chấm riêng từng tiêu chí nên cung cấp thông tin phản hồi chẩn đoán chi tiết cho người học, trong khi Rubric tổng thể chỉ cho một mức đánh giá khái quát chung cho cả sản phẩm."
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
        "text": "Biện pháp chấm điểm nhóm ở Nhiệm vụ 4 bảo đảm tính công bằng và tính giá trị đánh giá năng lực cá nhân vì mọi thành viên trong nhóm đều cùng sở hữu một sản phẩm đèn học cuối cùng.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Cào bằng một điểm sản phẩm chung cho cả 5 thành viên mà bỏ qua minh chứng quá trình hợp tác cá nhân ở Công cụ 2 sẽ che giấu tình trạng ỷ lại trong nhóm, làm sai lệch tính giá trị đánh giá năng lực từng học sinh và vi phạm tính công bằng.",
        "correction": "Cần kết hợp điểm sản phẩm nhóm (Công cụ 3) với dữ liệu mức độ đóng góp, hợp tác cá nhân (Công cụ 2 và đánh giá đồng đẳng) để bảo đảm tính công bằng và tính giá trị khi ghi nhận kết quả từng học sinh.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Lựa chọn công cụ phải tương thích với bản chất chỉ báo (**Bảng kiểm** cho thao tác nhị phân, **Thang đánh giá** cho mức độ/tần suất, **Rubric phân tích** cho sản phẩm phức hợp), đồng thời cần kết hợp minh chứng đóng góp cá nhân để tránh cào bằng khi đánh giá dự án nhóm.",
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
      "**Phương diện 1 – Mục đích chủ yếu:** Cột A hướng tới đánh giá khả năng vận dụng kiến thức, kĩ năng đã học vào giải quyết vấn đề thực tiễn và vì sự tiến bộ của người học; Cột B chủ yếu xác định mức độ đạt kiến thức, kĩ năng theo mục tiêu chương trình và phân loại, xếp hạng.",
      "**Phương diện 2 – Ngữ cảnh đánh giá:** Cột A gắn với bối cảnh thực tiễn đời sống có ý nghĩa; Cột B gắn chủ yếu với nội dung kiến thức hàn lâm trong sách giáo khoa.",
      "**Phương diện 3 – Nội dung đánh giá:** Cột A đánh giá sự tích hợp kiến thức, kĩ năng, thái độ trong hành động thực hiện nhiệm vụ; Cột B tập trung kiểm tra các đơn vị kiến thức, kĩ năng riêng lẻ.",
      "**Phương diện 4 – Kết quả đánh giá:** Cột A chú trọng độ khó, độ phức tạp của nhiệm vụ mà học sinh hoàn thành; Cột B chú trọng số lượng câu hỏi, bài tập trả lời đúng."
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
    "context": "Một nhóm sinh viên sư phạm lập bảng phân loại các **loại hình đánh giá trong giáo dục** theo từng tiêu chí (thời điểm – mục đích, chuẩn tham chiếu và phạm vi thực hiện) với 4 ghi chú sau:",
    "tasks": [
      "**Ghi chú 1 (Theo mục đích – thời điểm):** Đánh giá chẩn đoán thực hiện trước khi dạy chủ đề mới; đánh giá quá trình diễn ra trong khi dạy học; đánh giá tổng kết thực hiện sau một giai đoạn học tập.",
      "**Ghi chú 2 (Theo chuẩn tham chiếu):** Đánh giá theo tiêu chí so sánh kết quả của học sinh với yêu cầu cần đạt đã xác định trước; đánh giá theo tiêu chuẩn so sánh vị trí của học sinh với mặt bằng chung của nhóm dự thi.",
      "**Ghi chú 3 (Theo phạm vi):** Đánh giá trên lớp học do giáo viên và học sinh trực tiếp triển khai; đánh giá trên diện rộng (như PISA, TIMSS hoặc khảo sát cấp sở) do cơ quan quản lí tổ chức trên mẫu lớn bằng công cụ chuẩn hóa.",
      "**Ghi chú 4 (Ví dụ vận dụng):** Một kì thi chọn đội tuyển học sinh giỏi cấp tỉnh lấy 10 em có điểm cao nhất trong số các thí sinh dự thi là ví dụ tiêu biểu cho đánh giá theo tiêu chí."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các loại hình đánh giá trong bảng ghi chú:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ghi chú 1 mô tả chính xác thứ tự thời điểm của ba loại hình: đánh giá chẩn đoán (đầu vào), đánh giá quá trình (trong khi học) và đánh giá tổng kết (cuối giai đoạn).",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá chẩn đoán xác định kiến thức nền và khó khăn ban đầu trước khi dạy; đánh giá quá trình hỗ trợ điều chỉnh trong khi học; đánh giá tổng kết xác nhận mức độ đạt mục tiêu sau một giai đoạn."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Theo Ghi chú 2, khi giáo viên đối chiếu bài làm của học sinh với yêu cầu cần đạt của Chương trình GDPT 2018 để kết luận mức độ đạt là đang thực hiện đánh giá theo tiêu chí, không phụ thuộc thứ hạng trong lớp.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá theo tiêu chí lấy hệ thống yêu cầu cần đạt hoặc chuẩn chất lượng xác định trước làm thước đo độc lập, không phụ thuộc vào việc học sinh xếp trên hay dưới các bạn khác."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ghi chú 4 là nhận định chính xác vì kì thi chọn 10 học sinh có điểm cao nhất cấp tỉnh sử dụng điểm số bài thi làm tiêu chí tuyển chọn đội tuyển.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Việc lấy đúng chỉ tiêu 10 thí sinh có điểm cao nhất trong nhóm dự thi thực chất là so sánh thứ hạng tương đối giữa các thí sinh với nhau, thuộc loại hình đánh giá theo tiêu chuẩn, không phải đánh giá theo tiêu chí.",
        "correction": "Kì thi chọn 10 thí sinh có điểm cao nhất là đánh giá theo tiêu chuẩn (so sánh vị trí tương đối trong nhóm dự thi), không phải đánh giá theo tiêu chí.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Dù đánh giá trên diện rộng ở Ghi chú 3 sử dụng bộ đề chuẩn hóa có độ tin cậy cao, nó không thể thay thế đánh giá trên lớp học vì độ trễ thông tin lớn và không cung cấp phản hồi tức thời, cá nhân hóa cho từng học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Hai loại hình có chức năng bổ trợ khác nhau: đánh giá trên diện rộng phục vụ giám sát chất lượng hệ thống và hoạch định chính sách ở tầm vĩ mô, còn đánh giá trên lớp học trực tiếp điều chỉnh dạy học hằng ngày cho từng học sinh."
      }
    ],
    "takeaway": "Cần phân biệt rạch ròi các cặp loại hình: **chẩn đoán – quá trình – tổng kết**, **theo tiêu chí – theo tiêu chuẩn** (đối chiếu yêu cầu cần đạt so với xếp hạng tương đối) và **trên lớp học – trên diện rộng**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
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
      "**Dữ liệu lớp 8A (40 HS):** Điểm từ 8,0 trở lên: 12 HS (30%); từ 6,5 đến 7,9: 16 HS (40%); từ 5,0 đến 6,4: 10 HS (25%); dưới 5,0: 2 HS (5%). Tỉ lệ làm đúng phần nhận biết: 92%, phần vận dụng giải toán thực tế: 68%.",
      "**Dữ liệu lớp 8B (40 HS):** Điểm từ 8,0 trở lên: 5 HS (12,5%); từ 6,5 đến 7,9: 11 HS (27,5%); từ 5,0 đến 6,4: 14 HS (35%); dưới 5,0: 10 HS (25%). Tỉ lệ làm đúng phần nhận biết: 85%, phần vận dụng giải toán thực tế: 34%.",
      "**Hành động sau kiểm tra ở lớp 8B:** Giáo viên giữ nguyên tiến độ dạy bài mới, công bố bảng xếp hạng điểm từ cao xuống thấp trước lớp để nhắc nhở 10 học sinh dưới 5,0 tự cố gắng.",
      "**Đề xuất cho bài kiểm tra cuối kì:** Tổ chuyên môn đề nghị cắt giảm tỉ trọng bài toán vận dụng thực tế trong đề cuối kì của lớp 8B để nâng tỉ lệ đạt từ 5,0 điểm trở lên ngang bằng lớp 8A."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân tích dữ liệu và thực hiện các chức năng đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc thống kê tỉ lệ học sinh đạt từ 5,0 điểm trở lên của lớp 8A (95%) cao hơn lớp 8B (75%) thể hiện trực tiếp chức năng động viên, khích lệ của đánh giá trong giáo dục.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Thống kê tỉ lệ đạt từ 5,0 điểm trở lên ($38/40 = 95\\%$ và $30/40 = 75\\%$) phản ánh trực tiếp chức năng xác nhận (xác định thực trạng mức độ đạt mục tiêu), không phải chức năng động viên, khích lệ.",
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
    "topic": "chuong1",
    "topics": [
      "chuong1"
    ],
    "sub": "khai-niem",
    "difficulty": 2,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Khi biên soạn tài liệu tập huấn nội bộ về **Đánh giá trong giáo dục**, một giáo viên viết 4 nhận định về mối quan hệ giữa **Kiểm tra**, **Đo lường**, **Đánh giá** và **Trắc nghiệm**:",
    "tasks": [
      "**Nhận định 1:** Đo lường trong giáo dục là quá trình thu thập thông tin định lượng về mức độ đạt được của người học (điểm số, số lỗi sai, thời gian hoàn thành) và tự con số đó đã mang sẵn phán xét giá trị sư phạm.",
      "**Nhận định 2:** Đánh giá trong giáo dục có phạm vi rộng hơn kiểm tra và đo lường vì sử dụng cả thông tin định lượng lẫn định tính để nhận xét, phán xét giá trị và ra quyết định sư phạm.",
      "**Nhận định 3:** Thuật ngữ Trắc nghiệm trong giáo dục dùng để chỉ các câu hỏi nhiều lựa chọn A, B, C, D chấm bằng máy, tách biệt và không bao gồm bài kiểm tra tự luận.",
      "**Nhận định 4:** Kiểm tra là quá trình thu thập thông tin, minh chứng về kết quả học tập của học sinh làm cơ sở đầu vào cho hoạt động đánh giá."
    ],
    "prompt": "Hãy thẩm định tính Đúng hoặc Sai của các nhận định sau đối với 4 phát biểu trong tài liệu tập huấn:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhận định 1 chính xác vì bất kì con số đo lường nào thu được từ bài kiểm tra (chẳng hạn 7 điểm) đều tự mang sẵn kết luận học sinh đạt yêu cầu hay chưa mà không cần chuẩn đối chiếu.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Đo lường chỉ gán giá trị định lượng cho thuộc tính cần đo (như 7 điểm, 14/20 câu đúng); việc đối chiếu dữ liệu đó với mục tiêu, tiêu chí để phán xét giá trị (đạt, tiến bộ hay cần hỗ trợ) là bản chất của đánh giá.",
        "correction": "Đo lường chỉ cung cấp dữ liệu định lượng khách quan; phán xét giá trị dựa trên chuẩn hoặc mục tiêu là chức năng của đánh giá, không phải của đo lường.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhận định 2 phản ánh đúng phạm vi bao trùm của đánh giá trong giáo dục khi kết hợp minh chứng định lượng với định tính để đưa ra nhận định giá trị và quyết định cải thiện.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá bao hàm cả việc thu thập minh chứng (qua kiểm tra, đo lường, quan sát định tính), phân tích đối chiếu mục tiêu và ra quyết định sư phạm."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong thực tiễn dạy học, Nhận định 4 xác định đúng vai trò thu thập minh chứng đầu vào của kiểm tra, còn Nhận định 3 đã thu hẹp sai phạm vi của khái niệm trắc nghiệm khi loại trừ bài kiểm tra tự luận.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Kiểm tra tổ chức nhiệm vụ để thu thập minh chứng làm đầu vào cho đánh giá; còn theo nghĩa khoa học đo lường giáo dục, trắc nghiệm bao gồm cả trắc nghiệm khách quan lẫn trắc nghiệm tự luận, không giới hạn ở câu hỏi nhiều lựa chọn."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu giáo viên chỉ dừng lại ở khâu kiểm tra và đo lường điểm số định lượng mà thiếu phân tích minh chứng định tính cùng chuẩn mục tiêu thì quyết định hỗ trợ học tập đưa ra dễ bị suy giảm tính giá trị.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Một con số điểm tổng (như 6,0 điểm) không tự giải thích nguyên nhân sai sót hay bối cảnh học tập của học sinh; thiếu phân tích định tính và đối chiếu mục tiêu sẽ dẫn đến quyết định can thiệp sư phạm thiếu chính xác, làm giảm tính giá trị sử dụng kết quả đánh giá."
      }
    ],
    "takeaway": "Cần phân biệt rõ chuỗi quan hệ bao hàm: **Kiểm tra** (thu thập minh chứng) và **Đo lường** (lượng hóa kết quả) là đầu vào cho **Đánh giá** (phán xét giá trị và ra quyết định sư phạm), đồng thời hiểu đúng **Trắc nghiệm** gồm cả tự luận và trắc nghiệm khách quan.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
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
      "**Khâu 1:** Chọn sẵn công cụ là đề trắc nghiệm 25 câu nhiều lựa chọn và 01 Rubric thuyết trình trước, sau đó mới rà soát lại yêu cầu cần đạt của chủ đề để ghép vào cho khớp.",
      "**Khâu 2:** Xác định mục tiêu đánh giá được diễn đạt ngắn gọn là \"nắm vững kiến thức về năng lượng và có ý thức tiết kiệm điện\", không nêu chỉ báo hành vi quan sát được.",
      "**Khâu 3:** Thu thập minh chứng bằng cách kết hợp quan sát thực hành, hỏi – đáp trên lớp và chấm sản phẩm mô hình theo bảng tiêu chí đã thống nhất.",
      "**Khâu 4:** Sau khi chấm xong, giáo viên nhập điểm chính xác vào sổ điện tử, nhưng không phân tích lỗi sai phổ biến và không dùng kết quả để điều chỉnh kế hoạch dạy học chủ đề tiếp theo."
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
        "text": "Dù Khâu 4 bỏ qua phân tích lỗi sai và điều chỉnh kế hoạch dạy học tiếp theo, quy trình dự thảo vẫn bảo đảm trọn vẹn tinh thần Đánh giá vì học tập miễn là điểm số ở Khâu 3 được nhập chính xác, công khai vào sổ điện tử.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Nhập điểm chính xác, công khai mới đáp ứng tính minh bạch của Đánh giá kết quả học tập; cắt đứt khâu phân tích lỗi sai, phản hồi cụ thể và điều chỉnh dạy học đã triệt tiêu bản chất cốt lõi của Đánh giá vì học tập.",
        "correction": "Để thực hiện Đánh giá vì học tập, Khâu 4 bắt buộc phải bổ sung bước phân tích lỗi sai phổ biến, phản hồi cụ thể cho học sinh và điều chỉnh kế hoạch dạy học tiếp theo.",
        "misconceptionTag": "classification-error"
      }
    ],
    "takeaway": "Quy trình đánh giá chuẩn phải đi theo mạch khép kín: **Mục tiêu đo lường được $\\rightarrow$ Phương pháp & công cụ tương thích $\\rightarrow$ Thu thập minh chứng đa dạng $\\rightarrow$ Phân tích, phản hồi và điều chỉnh dạy học**.",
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
      "**Mục đích chính:** ĐGTX theo dõi tiến trình học tập, kịp thời phát hiện khó khăn để điều chỉnh hoạt động dạy và học; ĐGĐK đánh giá mức độ đạt yêu cầu cần đạt sau một giai đoạn học tập.",
      "**Thời điểm thực hiện:** ĐGTX diễn ra liên tục trong suốt quá trình dạy học; ĐGĐK thực hiện theo mốc quy định vào giữa học kì và cuối học kì.",
      "**Chủ thể tham gia:** ĐGTX huy động đa dạng chủ thể (giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng, cha mẹ học sinh); ĐGĐK chủ yếu do giáo viên và nhà trường tổ chức thực hiện theo quy định.",
      "**Hình thức tổ chức:** ĐGTX ưu tiên hỏi – đáp miệng và bài viết ngắn; ĐGĐK chỉ được tổ chức thông qua bài kiểm tra viết trên giấy tại phòng thi để bảo đảm tính đồng nhất."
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
        "explanation": "Đúng. Khi có tiêu chí tường minh và được giáo viên hướng dẫn, sự tham gia của học sinh vào tự đánh giá và đánh giá đồng đẳng giúp các em hiểu sâu yêu cầu cần đạt và chủ động điều chỉnh cách học."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi thay bài kiểm tra viết bằng dự án học tập trong ĐGĐK, giáo viên cần cân bằng sự đánh đổi giữa tính giá trị thực tiễn cao hơn với nguy cơ giảm độ tin cậy chấm điểm bằng cách xây dựng hướng dẫn thực hiện và Rubric phân tích tường minh kèm cơ chế kiểm soát đóng góp cá nhân.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Dự án học tập đo năng lực vận dụng thực tiễn sâu hơn (tính giá trị cao) nhưng dễ bị chấm cảm tính hoặc cào bằng nhóm (nguy cơ giảm độ tin cậy và tính công bằng); Rubric phân tích tường minh và theo dõi đóng góp cá nhân là giải pháp kĩ thuật cần thiết để hóa giải sự đánh đổi này."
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
      "**Thao tác 1 (Hỏi – đáp trên lớp):** Giáo viên đặt một câu hỏi mức độ vận dụng rồi lập tức gọi học sinh giơ tay đầu tiên trả lời trong vòng 2 giây để tiết kiệm thời gian tiết học.",
      "**Thao tác 2 (Hỏi – đáp gợi mở):** Khi học sinh trả lời chưa đầy đủ, giáo viên đặt thêm câu hỏi dẫn dắt nhỏ giúp học sinh tự phát hiện chỗ thiếu và hoàn thiện câu trả lời.",
      "**Thao tác 3 (Kiểm tra viết tự luận):** Giáo viên xây dựng hướng dẫn chấm chi tiết theo từng ý và mức điểm rõ ràng, đồng thời chấm dọc từng câu cho cả lớp để hạn chế thiên vị.",
      "**Thao tác 4 (Kiểm tra viết trắc nghiệm khách quan):** Giáo viên chỉ dùng đề câu hỏi nhiều lựa chọn 4 phương án để đánh giá năng lực lập luận sáng tạo và khả năng tổ chức bài viết nghị luận dài của học sinh."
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
    "topic": "chuong2",
    "topics": [
      "chuong2"
    ],
    "sub": "van-ban-phap-li",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Đầu năm học mới, tổ chuyên môn một trường THCS–THPT tổ chức rà soát 4 tình huống thực hiện **Thông tư 22/2021/TT-BGDĐT** gắn với tinh thần đánh giá vì sự tiến bộ của học sinh:",
    "tasks": [
      "**Tình huống 1 (Môn Nghệ thuật – Âm nhạc và Mĩ thuật lớp 7):** Giáo viên tổ chức đánh giá thường xuyên bằng quan sát, sản phẩm thực hành và tổ chức 01 lần đánh giá giữa kì, 01 lần cuối kì bằng bài thực hành biểu diễn/vẽ tranh, ghi nhận kết quả theo 2 mức **Đạt** hoặc **Chưa đạt**.",
      "**Tình huống 2 (Cụm chuyên đề học tập Hóa học lớp 11):** Giáo viên dự kiến tổ chức thêm 01 bài kiểm tra giữa kì và 01 bài kiểm tra cuối kì riêng cho cụm chuyên đề để bảo đảm học sinh học nghiêm túc.",
      "**Tình huống 3 (Môn Lịch sử và Địa lí lớp 8):** Giáo viên thực hiện đủ 01 lần đánh giá giữa kì (bài kiểm tra viết) và 01 lần đánh giá cuối kì (bài kiểm tra trên máy tính), nhưng trong quá trình học hầu như không nhận xét ưu điểm, hạn chế mà thường đọc điểm số công khai và so sánh thứ hạng giữa các học sinh trước lớp.",
      "**Tình huống 4 (Đánh giá kết quả rèn luyện cuối học kì I lớp 8):** Giáo viên chủ nhiệm đề xuất đánh giá kết quả rèn luyện theo 4 mức (**Tốt, Khá, Đạt, Chưa đạt**), nhưng dự kiến chỉ căn cứ vào điểm số các bài kiểm tra định kì môn Toán và Ngữ văn để quy đổi sang mức rèn luyện cho khách quan."
    ],
    "prompt": "Đối chiếu quy định và tinh thần của Thông tư 22/2021/TT-BGDĐT, xác định tính Đúng hoặc Sai của các nhận định sau:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Tình huống 1, cách tổ chức của giáo viên phù hợp với Thông tư 22/2021/TT-BGDĐT vì môn Nghệ thuật (Âm nhạc, Mĩ thuật) đánh giá bằng nhận xét theo 2 mức (Đạt, Chưa đạt) nhưng vẫn kết hợp đánh giá thường xuyên và đánh giá định kì.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Theo Thông tư 22/2021/TT-BGDĐT, Nghệ thuật (Âm nhạc, Mĩ thuật) thuộc nhóm bốn môn/hoạt động đánh giá bằng nhận xét theo hai mức Đạt và Chưa đạt; trong mỗi học kì vẫn có 01 lần đánh giá giữa kì và 01 lần cuối kì qua sản phẩm, thực hành phù hợp đặc thù môn học."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Dự kiến ở Tình huống 2 là cần thiết và đúng quy định vì Thông tư 22/2021/TT-BGDĐT yêu cầu mọi nội dung giáo dục ở cấp THPT, kể cả cụm chuyên đề học tập, đều phải có bài kiểm tra giữa kì và cuối kì riêng.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Thông tư 22/2021/TT-BGDĐT quy định rõ không thực hiện đánh giá định kì đối với cụm chuyên đề học tập; cụm chuyên đề chỉ thực hiện đánh giá thường xuyên.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, không thực hiện đánh giá định kì đối với cụm chuyên đề học tập, nên cần bỏ bài kiểm tra giữa kì và cuối kì riêng ở Tình huống 2.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Tình huống 3, cách làm của giáo viên đã đáp ứng đầy đủ tinh thần Thông tư 22/2021/TT-BGDĐT vì đã tổ chức đúng số lần đánh giá định kì (01 giữa kì, 01 cuối kì) và công khai xếp hạng điểm giúp học sinh có động lực thi đua.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù thực hiện đúng số lần đánh giá định kì, giáo viên đã vi phạm hai yêu cầu quan trọng của Thông tư 22/2021/TT-BGDĐT: bỏ qua phần nhận xét quá trình ở môn đánh giá bằng nhận xét kết hợp điểm số, và so sánh xếp hạng công khai giữa các học sinh (đi ngược nguyên tắc đánh giá vì sự tiến bộ, không so sánh học sinh với nhau).",
        "correction": "Giáo viên môn Lịch sử và Địa lí phải kết hợp nhận xét quá trình (ưu điểm nổi bật, hạn chế chủ yếu, hướng khắc phục) với điểm số, đồng thời bỏ việc công khai so sánh thứ hạng giữa các học sinh.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Tình huống 4 bảo đảm tính khách quan vì dùng điểm số định lượng của hai môn Toán và Ngữ văn làm căn cứ quy đổi sang 4 mức kết quả rèn luyện (Tốt, Khá, Đạt, Chưa đạt) giúp loại bỏ cảm tính.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Theo Thông tư 22/2021/TT-BGDĐT, đánh giá kết quả rèn luyện theo 4 mức (Tốt, Khá, Đạt, Chưa đạt) phải căn cứ vào yêu cầu cần đạt về phẩm chất chủ yếu và năng lực chung trong Chương trình tổng thể cùng yêu cầu cần đạt về năng lực đặc thù trong chương trình các môn học; quy đổi máy móc từ điểm số Toán và Ngữ văn làm sai lệch hoàn toàn đối tượng cần đánh giá (giảm tính giá trị).",
        "correction": "Kết quả rèn luyện 4 mức theo Thông tư 22/2021/TT-BGDĐT phải căn cứ vào biểu hiện đáp ứng yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung và năng lực đặc thù qua các hoạt động học tập, rèn luyện, không được quy đổi từ điểm số bài kiểm tra Toán và Ngữ văn.",
        "misconceptionTag": "concept-confusion"
      }
    ],
    "takeaway": "Thực hiện đúng **Thông tư 22/2021/TT-BGDĐT** đòi hỏi vận dụng đồng bộ: môn nhận xét vẫn có ĐGĐK (Đạt/Chưa đạt), cụm chuyên đề không có ĐGĐK, môn tính điểm luôn kết hợp nhận xét vì sự tiến bộ (không so sánh học sinh), và kết quả rèn luyện 4 mức căn cứ YCCĐ phẩm chất – năng lực chứ không quy đổi từ điểm số.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Giáo trình COMM005 — Chương 2"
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
      "**Mục tiêu 1 (Kĩ năng thao tác đo cường độ dòng điện bằng ampe kế):** Giáo viên sử dụng phương pháp quan sát có chủ đích kết hợp Bảng kiểm 7 bước thao tác an toàn và chính xác.",
      "**Mục tiêu 2 (Ghi nhận biểu hiện hứng thú, lúng túng hoặc phản ứng bất ngờ trong giờ thảo luận):** Giáo viên dùng quan sát ngẫu nhiên kết hợp sổ ghi chép các sự kiện thường nhật.",
      "**Mục tiêu 3 (Đánh giá thái độ và hành vi hợp tác nhóm xuyên suốt 3 tuần dự án):** Để tiết kiệm thời gian, giáo viên thay quan sát quá trình bằng 01 bài kiểm tra trắc nghiệm 10 câu cuối chủ đề về khái niệm làm việc nhóm.",
      "**Mục tiêu 4 (Kiểm soát chất lượng quan sát thực hành ở lớp 42 học sinh):** Giáo viên xác định trước tiêu chí quan sát cụ thể, phân nhóm luân phiên quan sát và ghi nhận ngay trong lúc hành vi diễn ra."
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
      "chuong1",
      "chuong3"
    ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung-cao",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án học tập kéo dài một học kì ở cấp THPT, tổ chuyên môn xây dựng bảng phân biệt **4 loại Hồ sơ học tập** để tích hợp vào kế hoạch đánh giá liên môn (gắn với triết lí đánh giá và công cụ chấm):",
    "tasks": [
      "**Hồ sơ tiến bộ:** Tập hợp có chọn lọc các bài làm của học sinh theo trình tự thời gian từ đầu đến cuối giai đoạn kèm tự nhận xét để chứng minh sự trưởng thành về một kĩ năng cụ thể.",
      "**Hồ sơ quá trình:** Ghi nhận các chặng làm việc của một dự án (lập kế hoạch, bản nháp, nhật kí nhóm, minh chứng chỉnh sửa) nhằm theo dõi cách học sinh giải quyết vấn đề.",
      "**Hồ sơ mục tiêu:** Do học sinh tự chọn minh chứng đối chiếu với các mục tiêu học tập cá nhân đặt ra từ đầu kì và tự lập kế hoạch cải thiện tiếp theo.",
      "**Hồ sơ thành tích:** Chọn lọc những sản phẩm xuất sắc nhất của học sinh vào cuối giai đoạn để báo cáo, trưng bày hoặc phục vụ đánh giá tổng kết."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp liên chương về 4 loại Hồ sơ học tập trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Điểm khác biệt cơ bản giữa bốn loại hồ sơ nằm ở mục đích chọn lọc minh chứng: Hồ sơ thành tích tuyển chọn sản phẩm xuất sắc nhất để tổng kết, còn Hồ sơ quá trình ghi nhận các chặng làm việc để theo dõi tiến trình giải quyết vấn đề.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Mỗi loại hồ sơ phục vụ một mục đích đánh giá đặc thù: Hồ sơ thành tích thiên về xác nhận sản phẩm tiêu biểu cuối kì, trong khi Hồ sơ quá trình tập trung vào lộ trình thao tác, chỉnh sửa và giải quyết vấn đề."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hồ sơ tiến bộ và Hồ sơ mục tiêu gắn chặt với triết lí Đánh giá là học tập vì đòi hỏi người học tự đối chiếu chuẩn, tự phản tư sự thay đổi và tự định hướng kế hoạch học tập của bản thân.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Cả hai loại hồ sơ này đều đặt học sinh vào vị trí chủ thể tự giám sát tiến độ, tự đánh giá mức độ đạt mục tiêu cá nhân và chủ động điều chỉnh cách học — đặc trưng cốt lõi của Đánh giá là học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Để bảo đảm tính toàn diện và tránh bỏ sót minh chứng trong Hồ sơ quá trình, giáo viên nên yêu cầu học sinh đưa vào hồ sơ mọi giấy nháp và bài tập phát sinh trong học kì mà không cần chọn lọc hay viết chú thích phản tư.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Bản chất của Hồ sơ học tập là tập hợp minh chứng có mục đích, có chọn lọc theo tiêu chí và gắn với lời tự phản tư của học sinh; gom toàn bộ tài liệu thiếu chọn lọc chỉ tạo thành tập lưu trữ rời rạc, khó chấm và mất ý nghĩa tự đánh giá.",
        "correction": "Hồ sơ quá trình phải được tuyển chọn có mục đích theo danh mục minh chứng chặng bắt buộc kèm lời giải thích hoặc tự phản tư của học sinh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu giáo viên chỉ sử dụng Hồ sơ thành tích ở cuối kì thay cho Hồ sơ quá trình và giữ kín bảng tiêu chí chấm để tránh sản phẩm rập khuôn thì vẫn bảo đảm tốt cả mục tiêu Đánh giá vì học tập lẫn tính công bằng.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Chỉ dùng Hồ sơ thành tích vào cuối kì sẽ làm mất thông tin chẩn đoán lỗi sai trong lúc dự án đang diễn ra (mất cơ sở Đánh giá vì học tập); đồng thời giữ kín bảng tiêu chí chấm làm giảm tính minh bạch, công bằng và khiến học sinh không có chuẩn để tự điều chỉnh.",
        "correction": "Để phục vụ Đánh giá vì học tập và bảo đảm tính công bằng, cần kết hợp Hồ sơ quá trình (hoặc Hồ sơ tiến bộ) với Rubric phân tích và bảng kiểm danh mục minh chứng được công bố từ khi khởi động dự án.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Lựa chọn đúng loại **Hồ sơ học tập** (tiến bộ, quá trình, mục tiêu, thành tích) gắn với **triết lí đánh giá** và **Rubric/Bảng kiểm công bố trước** giúp hồ sơ trở thành công cụ chọn lọc minh chứng có phản tư thay vì cặp lưu trữ rời rạc.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C3-TF-003",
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
    "context": "Tổ chuyên môn **Vật lí THPT** rà soát bảng **khung ma trận đề kiểm tra định kì cuối học kì I** (thời gian 50 phút, thang 10 điểm) biên soạn theo hướng dẫn của **Công văn 7991/BGDĐT-GDTrH** với 4 phần dự kiến sau:",
    "tasks": [
      "**Phần I – Trắc nghiệm nhiều lựa chọn:** 12 câu (mỗi câu 0,25 điểm) = 3,0 điểm (30%), phân bổ 8 câu Biết và 4 câu Hiểu.",
      "**Phần II – Trắc nghiệm Đúng/Sai:** 2 câu (mỗi câu gồm 4 ý a, b, c, d; tổng 2,0 điểm = 20%), quy định chấm điểm mỗi câu: đúng 1 ý = 0,1 điểm; đúng 2 ý = 0,25 điểm; đúng 3 ý = 0,5 điểm; đúng cả 4 ý = 1,0 điểm.",
      "**Phần III – Trắc nghiệm trả lời ngắn:** 4 câu (mỗi câu 0,5 điểm) = 2,0 điểm (20%), phân bổ 2 câu Hiểu và 2 câu Vận dụng.",
      "**Phần IV – Tự luận:** 3,0 điểm (30%), phân bổ 1,0 điểm mức Hiểu và 2,0 điểm mức Vận dụng. Tổng tỉ lệ mức độ tư duy dự thảo toàn đề: Biết 40% – Hiểu 30% – Vận dụng 30%."
    ],
    "prompt": "Đối chiếu hướng dẫn của Công văn 7991/BGDĐT-GDTrH, xác định tính Đúng hoặc Sai của các nhận định sau về bảng ma trận đề trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cơ cấu tỉ trọng 4 dạng thức câu hỏi (30% Nhiều lựa chọn – 20% Đúng/Sai – 20% Trả lời ngắn – 30% Tự luận) và tỉ lệ mức độ tư duy (40% Biết – 30% Hiểu – 30% Vận dụng) trong bảng phù hợp với khung tham khảo của Công văn 7991/BGDĐT-GDTrH.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Công văn 7991/BGDĐT-GDTrH định hướng cấu trúc đề kiểm tra định kì kết hợp 70% trắc nghiệm (30% nhiều lựa chọn, 20% đúng/sai, 20% trả lời ngắn) và 30% tự luận, với tỉ lệ mức độ tư duy khoảng 40% Biết – 30% Hiểu – 30% Vận dụng."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Phần II (Trắc nghiệm Đúng/Sai), việc chuyển từ thang điểm lũy tiến (0,1 – 0,25 – 0,5 – 1,0) sang chia đều tuyến tính 0,25 điểm cho mỗi ý không làm thay đổi khả năng hạn chế đoán mò ngẫu nhiên của câu hỏi.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nếu chia đều tuyến tính 0,25 điểm/ý, xác suất đoán mò ngẫu nhiên vẫn mang lại điểm kì vọng lên tới 0,50 điểm/câu; quy tắc chấm lũy tiến của Công văn 7991/BGDĐT-GDTrH siết chặt điểm khi đúng 1–2 ý nhằm hạn chế tối đa việc khoanh bừa đạt điểm cao.",
        "correction": "Thang điểm lũy tiến (0,1 – 0,25 – 0,5 – 1,0) giảm đáng kể điểm số từ đoán mò ngẫu nhiên so với cách chia đều tuyến tính 0,25 điểm cho mỗi ý.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Với bảng phân bổ dự kiến, tổng điểm mức Vận dụng ở Phần III (1,0 điểm) và Phần IV (2,0 điểm) đã đạt đủ 30% toàn đề, do đó Phần II (Đúng/Sai) cần phân bổ các ý ở mức Biết và Hiểu để cân bằng đúng tỉ lệ 40% – 30% – 30%.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Mức Vận dụng ở Phần III (2 câu × 0,5đ = 1,0đ) cộng Phần IV (2,0đ) đã đủ 3,0 điểm (30%). Khi đó, để đạt Biết 40% (4,0đ) và Hiểu 30% (3,0đ) khi Phần I đã có 2,0đ Biết + 1,0đ Hiểu, Phần III có 1,0đ Hiểu và Phần IV có 1,0đ Hiểu, Phần II cần bổ sung phần Biết (và điều chỉnh hài hòa mức Hiểu) thay vì dồn sang Vận dụng."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để rút ngắn thời gian chấm bài ở kì kiểm tra cuối kì mà vẫn giữ nguyên tính giá trị đo lường năng lực giải quyết vấn đề, tổ chuyên môn nên bỏ Phần IV (Tự luận 30%) và chuyển toàn bộ 3,0 điểm sang Phần I (Nhiều lựa chọn) ở mức Biết.",
        "answer": false,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Sai. Cách cắt giảm này ưu tiên tính khả thi chấm nhanh nhưng phá vỡ nghiêm trọng tính giá trị cấu trúc của đề: loại bỏ tự luận làm mất công cụ đo năng lực lập luận, trình bày giải quyết vấn đề, còn dồn 3,0 điểm sang mức Biết làm lệch hẳn tỉ lệ tư duy 40% – 30% – 30% theo Công văn 7991/BGDĐT-GDTrH.",
        "correction": "Không nên bỏ Phần IV (Tự luận) để dồn sang câu hỏi nhiều lựa chọn mức Biết; cần giữ cơ cấu phối hợp trắc nghiệm – tự luận và tỉ lệ 40% – 30% – 30% để bảo đảm tính giá trị đánh giá năng lực.",
        "misconceptionTag": "contextual-misapplication"
      }
    ],
    "takeaway": "Xây dựng ma trận đề theo **Công văn 7991/BGDĐT-GDTrH** cần kiểm tra chéo đồng thời **tỉ lệ 4 dạng thức (30–20–20–30)**, **tỉ lệ 3 mức tư duy (40–30–30)** và hiểu rõ vai trò chống đoán mò của **thang điểm lũy tiến Đúng/Sai** cùng **dạng trả lời ngắn**.",
    "source": "Công văn 7991/BGDĐT-GDTrH; Giáo trình Đánh giá trong giáo dục (COMM005) — Chương 2 & 3"
  },
  {
    "id": "COMM005-C3-TF-004",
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
    "context": "Trong chủ đề dự án **Giải pháp giảm rác thải nhựa tại trường học** (Giáo dục công dân lớp 9), giáo viên thiết kế **Phiếu đánh giá theo tiêu chí (Rubric) phân tích gồm 5 tiêu chí đồng trọng số** (Mức 1 = 1đ; Mức 2 = 2đ; Mức 3 = 3đ; Mức 4 = 4đ; tổng điểm thô tối đa = 20 điểm, quy đổi sang thang 10 theo công thức $\\text{Điểm quy đổi} = (\\text{Tổng điểm thô} / 20) \\times 10$). Hồ sơ chấm hai nhóm như sau:",
    "tasks": [
      "**5 tiêu chí Rubric:** (1) Tính chính xác, khoa học của giải pháp; (2) Tính khả thi tại trường học; (3) Minh chứng khảo sát thực tế; (4) Hình thức sản phẩm trực quan; (5) Kĩ năng thuyết trình, phản biện.",
      "**Kết quả Nhóm A:** Tiêu chí (1): 3đ; Tiêu chí (2): 4đ; Tiêu chí (3): 3đ; Tiêu chí (4): 3đ; Tiêu chí (5): 3đ $\\rightarrow$ Tổng điểm thô = 16/20.",
      "**Kết quả Nhóm B:** Tiêu chí (1): 1đ (nhiều sai sót kiến thức nền); Tiêu chí (2): 2đ; Tiêu chí (3): 2đ; Tiêu chí (4): 4đ; Tiêu chí (5): 4đ $\\rightarrow$ Tổng điểm thô = 13/20.",
      "**Quy trình triển khai:** Giáo viên dự kiến giữ kín bảng Rubric trong suốt 3 tuần làm dự án để tránh học sinh làm theo khuôn mẫu và chỉ công bố sau khi chấm điểm xong."
    ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp về thiết kế, chấm điểm và sử dụng bảng điểm Rubric trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Một bảng Rubric đạt chuẩn chỉ cần hai thành phần cơ bản là danh sách các tiêu chí đánh giá và thang điểm số (1, 2, 3, 4), còn cột mô tả biểu hiện chất lượng ở từng mức độ là phần tùy chọn bổ sung.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Rubric đạt chuẩn bắt buộc gồm 3 thành phần cấu trúc: các tiêu chí đánh giá, thang đo mức độ và bản mô tả tường minh đặc trưng chất lượng ứng với từng mức độ của mỗi tiêu chí; thiếu mô tả mức độ thì chỉ còn là thang đo số đơn thuần, dễ gây chấm chủ quan.",
        "correction": "Một Rubric đạt chuẩn bắt buộc có đủ 3 thành phần: tiêu chí đánh giá, các mức độ đạt được và mô tả tường minh biểu hiện chất lượng ở từng mức độ.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Quy trình giữ kín bảng Rubric trong suốt 3 tuần làm dự án đi ngược tinh thần Đánh giá là học tập và làm giảm tính minh bạch, bởi công bố tiêu chí ngay từ đầu giúp học sinh tự định hướng chất lượng mà không triệt tiêu tính sáng tạo.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Công bố Rubric ngay khi giao nhiệm vụ giúp học sinh hiểu rõ chuẩn kì vọng, chủ động tự kiểm tra và điều chỉnh sản phẩm trong quá trình thực hiện (Đánh giá là học tập), đồng thời bảo đảm tính công khai, công bằng."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Theo công thức quy đổi đã công bố, điểm thang 10 của Nhóm A là 8,0 điểm và Nhóm B là 6,5 điểm; vì cả hai nhóm đều đạt từ 6,5 trở lên nên bảng điểm Rubric xác nhận Nhóm B đã nắm vững kiến thức nền của dự án.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai ở vế kết luận. Phép tính quy đổi đúng (Nhóm A: $(16/20) \\times 10 = 8,0$; Nhóm B: $(13/20) \\times 10 = 6,5$), nhưng điểm tổng 6,5 của Nhóm B chủ yếu do hình thức và thuyết trình đạt điểm tối đa (4đ/4đ), trong khi tiêu chí cốt lõi (1) Tính chính xác, khoa học chỉ đạt 1đ (hổng nghiêm trọng kiến thức nền).",
        "correction": "Dù Nhóm B đạt điểm quy đổi 6,5 nhờ điểm cao ở hình thức và thuyết trình, bảng Rubric phân tích chỉ ra nhóm này đang hổng nghiêm trọng ở tiêu chí cốt lõi (1) Tính chính xác, khoa học (1đ/4đ).",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Kết quả của Nhóm B bộc lộ hạn chế về cấu trúc đồng trọng số của bảng Rubric hiện tại (khiến hình thức và thuyết trình bù lấp lỗ hổng kiến thức nền), do đó giáo viên cần phản hồi chỉnh sửa trọng tâm vào tiêu chí (1) và gán trọng số cao hơn cho các tiêu chí nội dung cốt lõi ở chu kì thiết kế sau.",
        "answer": true,
        "cognitiveLevel": "van-dung-cao",
        "explanation": "Đúng. Việc chia đều trọng số cho cả 5 tiêu chí làm suy giảm tính giá trị khi điểm hình thức/thuyết trình kéo điểm tổng lên bất chấp sai sót khoa học; chẩn đoán đúng lỗ hổng để phản hồi cho Nhóm B và điều chỉnh trọng số cho tiêu chí cốt lõi ở lần sau là phương án tối ưu."
      }
    ],
    "takeaway": "**Rubric phân tích** (đủ 3 thành phần, công bố từ đầu và phân bổ trọng số hợp lí cho tiêu chí cốt lõi) không chỉ bảo đảm tính khách quan mà còn giúp **chẩn đoán lệch chuẩn giữa nội dung khoa học và hình thức** để phản hồi đúng trọng tâm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  }
);
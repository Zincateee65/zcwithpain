// ============================================================
// COMM005 — ĐÁNH GIÁ TRONG GIÁO DỤC (ĐHSP Hà Nội)
// PHẦN 2: CÂU HỎI ĐÚNG / SAI THEO NGỮ CẢNH (60 nhóm = 240 nhận định)
// Phân bố: 20 nhóm Chương I, 20 nhóm Chương II, 20 nhóm Chương III
// Phân bố độ khó mỗi chương: 5 Dễ (1) – 9 Trung bình (2) – 6 Khó (3)
// ============================================================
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chuỗi 3 tiết học chủ đề **Biện pháp tu từ** ở lớp 8, giáo viên tổ chức chuỗi hoạt động đánh giá như sau:",
    "tasks": [
      "**Cuối tiết 1:** Giáo viên thu phiếu bài tập ngắn, ghi nhận xét cụ thể chỗ học sinh hay nhầm giữa ẩn dụ và hoán dụ để điều chỉnh ví dụ giảng ở tiết 2.",
      "**Trong tiết 2:** Học sinh dùng bảng tiêu chí cùng nhau góp ý bài viết đoạn văn theo cặp và tự viết kế hoạch sửa lỗi.",
      "**Cuối tiết 3:** Giáo viên cho làm bài kiểm tra 15 phút chấm điểm lấy vào sổ theo dõi."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về triết lí và hình thức đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hoạt động cuối tiết 1 thể hiện triết lí đánh giá vì học tập gắn với mục đích điều chỉnh dạy học của đánh giá thường xuyên.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Giáo viên thu minh chứng quá trình, nhận xét cụ thể lỗi sai phổ biến và dùng ngay thông tin đó để điều chỉnh ví dụ giảng dạy ở tiết tiếp theo — đây là đặc trưng cốt lõi của đánh giá vì học tập và ĐGTX."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động chấm chéo theo tiêu chí và tự lập kế hoạch sửa lỗi ở tiết 2 là biểu hiện của đánh giá là học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Học sinh giữ vai trò chủ đạo tự đối chiếu tiêu chí, phản hồi đồng đẳng và tự điều chỉnh việc học của chính mình, qua đó phát triển năng lực tự học và siêu nhận thức theo triết lí đánh giá là học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Vì có tổ chức tự đánh giá và đánh giá đồng đẳng ở tiết 2 nên giáo viên bắt buộc phải lấy điểm bạn chấm để ghi thay điểm kiểm tra định kì.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'giáo viên bắt buộc phải lấy điểm bạn chấm để ghi thay điểm kiểm tra định kì' không chính xác: mục đích cốt lõi của đánh giá là học tập và đánh giá đồng đẳng là hỗ trợ học sinh nhận diện lỗi và tự điều chỉnh việc học, không nhằm thay thế điểm kiểm tra định kì do giáo viên và nhà trường chịu trách nhiệm xác nhận.",
        "correction": "Tự đánh giá và đánh giá đồng đẳng ở tiết 2 nhằm giúp học sinh nhận diện lỗi và tự điều chỉnh việc học, không bắt buộc dùng điểm bạn chấm để thay thế điểm kiểm tra định kì.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Vì cả ba tiết học đều có sản phẩm bài làm của học sinh nên chuỗi hoạt động trên về bản chất đều thuộc triết lí đánh giá kết quả học tập nhằm mục đích xác nhận điểm số.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định cho rằng cả ba tiết đều thuộc triết lí đánh giá kết quả học tập để xác nhận điểm số là không chính xác: việc có sản phẩm bài làm không đồng nghĩa với đánh giá kết quả học tập; thực tế chuỗi 3 tiết đã phối hợp linh hoạt cả ba triết lí — đánh giá vì học tập ở tiết 1 (thu phiếu ngắn để điều chỉnh ví dụ giảng), đánh giá là học tập ở tiết 2 (chấm chéo theo tiêu chí và tự lập kế hoạch sửa lỗi) và đánh giá kết quả học tập ở cuối tiết 3 (kiểm tra 15 phút chấm điểm vào sổ).",
        "correction": "Chuỗi 3 tiết phối hợp cả ba triết lí: Đánh giá vì học tập ở tiết 1, đánh giá là học tập ở tiết 2 và đánh giá kết quả học tập ở cuối tiết 3.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Ba triết lí **Đánh giá vì học tập, Đánh giá là học tập và Đánh giá kết quả học tập** không loại trừ nhau mà phối hợp nhịp nhàng dọc theo tiến trình dạy học; trong đó phản hồi điều chỉnh và tự giám sát là nền tảng của đánh giá thường xuyên.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Acid – Base và độ pH của đất** (Khoa học tự nhiên 8), thay vì chỉ cho làm 10 câu tính toán lí thuyết trên giấy, giáo viên giao nhiệm vụ cho học sinh đóng vai **kĩ thuật viên nông nghiệp** thực hiện theo trình tự sau:",
    "tasks": [
      "Lấy mẫu đất thực tế tại vườn trường và tiến hành đo độ pH bằng giấy chỉ thị.",
      "Đối chiếu kết quả đo pH với bảng yêu cầu sinh trưởng của các loại rau màu.",
      "Viết **Phiếu tư vấn cải tạo đất** gửi ban quản lí vườn trường theo bộ tiêu chí công khai 4 mức độ."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất đánh giá năng lực và thiết kế nhiệm vụ trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ trên đáp ứng nguyên tắc đánh giá gắn với bối cảnh thực tiễn và nguyên tắc đánh giá thực (chuyển từ \"biết\" sang \"làm\").",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Học sinh trực tiếp thao tác đo mẫu đất thật, giải quyết vấn đề cải tạo đất có ý nghĩa thực tiễn và tạo sản phẩm tư vấn tương tự công việc chuyên môn ngoài đời sống."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thành phần \"ban quản lí vườn trường\" trong nhiệm vụ đóng vai trò là Đối tượng tiếp nhận (Audience) theo khung GRASPS.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trong mô hình GRASPS, Audience (A) là đối tượng thực tế tiếp nhận sản phẩm học tập bên cạnh giáo viên, giúp tăng tính xác thực của nhiệm vụ."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Theo 6 tiêu chí phân biệt đánh giá năng lực với đánh giá kiến thức, kĩ năng, kết quả đánh giá năng lực ở nhiệm vụ này phụ thuộc chủ yếu vào số lượng công thức hóa học học sinh chép lại được.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'phụ thuộc chủ yếu vào số lượng công thức hóa học học sinh chép lại được' không chính xác: theo 6 tiêu chí phân biệt, kết quả đánh giá kiến thức, kĩ năng mới phụ thuộc vào số lượng câu hỏi hoặc kiến thức tái hiện; còn kết quả đánh giá năng lực phụ thuộc vào độ khó và chất lượng giải quyết nhiệm vụ thực tiễn theo các mức độ phát triển.",
        "correction": "Kết quả đánh giá năng lực phụ thuộc vào độ khó và chất lượng giải quyết nhiệm vụ thực tiễn theo các mức độ phát triển, không phụ thuộc chủ yếu vào số lượng công thức tái hiện.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Do nhiệm vụ gắn với bối cảnh thực tiễn tại vườn trường có tính mở cao, giáo viên nên thay bộ tiêu chí 4 mức độ công khai bằng nhận xét chung mang tính định tính để tránh bó hẹp sự sáng tạo của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Lập luận cho rằng 'nên thay bộ tiêu chí 4 mức độ công khai bằng nhận xét chung mang tính định tính để tránh bó hẹp sự sáng tạo' là không đúng: trong đánh giá năng lực, công cụ mô tả tường minh các bậc chất lượng (như Rubric theo đường phát triển năng lực) không bó hẹp sáng tạo mà giữ vai trò thiết yếu giúp công khai chuẩn đầu ra, định vị mức độ hiện tại của học sinh và chỉ rõ bước cần rèn luyện để tiến lên mức cao hơn.",
        "correction": "Với nhiệm vụ thực tiễn có tính mở cao, giáo viên cần công khai bộ tiêu chí phân bậc (Rubric) để định chuẩn đầu ra, định vị mức độ hiện tại và hỗ trợ học sinh cải tiến.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Đánh giá năng lực gắn chặt với **bối cảnh thực**, cấu trúc nhiệm vụ **GRASPS** và thang tiêu chí theo **đường phát triển năng lực** thay vì chỉ đếm số lượng câu hỏi tái hiện kiến thức.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Sau bài kiểm tra định kì giữa học kì I môn Toán 7, giáo viên phân tích kết quả và triển khai các bước phản hồi – điều chỉnh sau:",
    "tasks": [
      "Thống kê kết quả cho thấy 75% học sinh đạt yêu cầu ở phần tính toán số hữu tỉ nhưng có tới 55% học sinh sai ở bài toán giải quyết vấn đề thực tế.",
      "Trả bài sau 2 ngày, ghi nhận xét rõ lỗi sai vào từng bài và không công khai điểm cá nhân trước lớp.",
      "Dành 20 phút chữa lỗi chung cho cả lớp, đồng thời tách nhóm hỗ trợ thêm cho các em yếu ở tiết luyện tập kế tiếp."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình tám bước và nguyên tắc đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc giáo viên thống kê tỉ lệ đạt theo từng mảng kĩ năng để nhận diện điểm yếu chung của lớp thuộc bước Phân tích và xử lí kết quả đánh giá.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Bước 6 (Phân tích và xử lí kết quả) không dừng ở ghi điểm cá nhân mà bao gồm tổng hợp thống kê cấp lớp để phát hiện câu hỏi/kĩ năng nhiều học sinh gặp khó khăn."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc trả bài sớm, ghi nhận xét cụ thể lỗi sai và không công khai điểm cá nhân thể hiện đúng yêu cầu bảo mật, khách quan và tính phát triển của phản hồi.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Phản hồi sớm, tập trung vào nhiệm vụ và lỗi cụ thể giúp học sinh học từ sai lầm, đồng thời bảo mật điểm cá nhân tránh gây áp lực hay so sánh học sinh với nhau."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Vì đây là bài kiểm tra định kì giữa kì nên giáo viên chỉ được dùng kết quả để vào sổ điểm, không nên dùng để điều chỉnh kế hoạch luyện tập tiếp theo.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'chỉ được dùng kết quả để vào sổ điểm, không nên dùng để điều chỉnh kế hoạch luyện tập tiếp theo' không chính xác: dù đánh giá định kì có chức năng xác nhận kết quả, dữ liệu từ bài kiểm tra vẫn là căn cứ quan trọng ở Bước 8 (Sử dụng kết quả đánh giá để điều chỉnh hoạt động dạy học) giúp giáo viên điều chỉnh tiến độ, phân hóa hỗ trợ và cải tiến giảng dạy.",
        "correction": "Dữ liệu từ bài kiểm tra định kì giữa kì vừa phục vụ xác nhận kết quả, vừa là căn cứ ở Bước 8 để giáo viên điều chỉnh kế hoạch luyện tập và hỗ trợ phân hóa.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc phân nhóm hỗ trợ học sinh yếu trong tiết luyện tập nhằm cố định nhãn \"học sinh yếu\" cho các em trong suốt cả năm học.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'nhằm cố định nhãn \"học sinh yếu\" cho các em trong suốt cả năm học' không chính xác: phân nhóm theo kết quả đánh giá là phân nhóm linh hoạt theo nhu cầu học tập tại thời điểm cụ thể để cá biệt hóa hỗ trợ theo nguyên tắc tính phát triển, không nhằm dán nhãn cố định người học.",
        "correction": "Việc phân nhóm hỗ trợ học sinh yếu mang tính linh hoạt, tạm thời theo nhu cầu học tập từng thời điểm để cá biệt hóa hỗ trợ, không nhằm dán nhãn cố định người học.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Quy trình 8 bước chỉ khép kín khi kết quả đánh giá (kể cả **ĐGĐK**) được phân tích thống kê, phản hồi xây dựng kịp thời và chuyển hóa thành **điều chỉnh dạy học phân hóa**.",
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
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Cuối năm học, giáo viên chủ nhiệm lớp 7 tổng hợp hồ sơ đánh giá của học sinh Minh theo **Thông tư 22/2021/TT-BGDĐT** với các minh chứng sau:",
    "tasks": [
      "Tất cả các môn đánh giá bằng nhận xét (Giáo dục thể chất, Nghệ thuật, Nội dung giáo dục của địa phương, Hoạt động trải nghiệm – hướng nghiệp) đều đạt mức **Đạt**.",
      "Các môn đánh giá bằng điểm số đều có ĐTBmcn từ 5,4 trở lên, trong đó có 6 môn từ 7,0 trở lên.",
      "Kết quả rèn luyện cả năm đạt mức **Tốt**; Minh nghỉ học 6 buổi có phép trong năm."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định pháp lí sau về kết quả đánh giá của học sinh Minh theo Thông tư 22/2021/TT-BGDĐT:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Các môn Nghệ thuật, Giáo dục thể chất, Nội dung giáo dục của địa phương và Hoạt động trải nghiệm, hướng nghiệp được đánh giá bằng nhận xét theo hai mức Đạt và Chưa đạt.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 22/2021/TT-BGDĐT quy định nhóm môn học và hoạt động giáo dục này đánh giá bằng nhận xét với hai mức Đạt và Chưa đạt."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Kết quả học tập cả năm của Minh đạt mức Khá vì mọi môn nhận xét đạt Đạt, mọi môn điểm số từ 5,0 trở lên và có ít nhất 6 môn từ 6,5 trở lên.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Minh thỏa mãn trọn vẹn 3 điều kiện của mức Khá theo Điều 9 Thông tư 22/2021/TT-BGDĐT: mọi môn nhận xét Đạt, mọi môn điểm số ĐTB từ 5,0 trở lên và có ít nhất 6 môn đạt từ 6,5 trở lên."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Để xác định mức kết quả học tập cả năm của Minh, giáo viên chủ nhiệm cần tính điểm trung bình cộng chung của tất cả các môn đánh giá bằng điểm số.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'tính điểm trung bình cộng chung của tất cả các môn đánh giá bằng điểm số' không chính xác: điểm mới cốt lõi của Thông tư 22/2021/TT-BGDĐT là bỏ cách tính điểm trung bình chung tất cả các môn để xếp loại học lực như quy định cũ, thay bằng xét điểm trung bình từng môn độc lập kết hợp số lượng môn đạt ngưỡng quy định.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, không tính điểm trung bình chung tất cả các môn mà xét điểm trung bình từng môn độc lập kết hợp số môn đạt ngưỡng quy định.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Vì Minh nghỉ học 6 buổi có phép trong năm học nên Minh không đủ điều kiện lên lớp thẳng theo quy định của Thông tư 22/2021/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhận định 'Minh không đủ điều kiện lên lớp thẳng' là không chính xác: theo Điều 12 Thông tư 22/2021/TT-BGDĐT, điều kiện chuyên cần để được lên lớp là nghỉ học không quá 45 buổi trong một năm học (tính theo kế hoạch giáo dục 1 buổi/ngày); nghỉ 6 buổi có phép vẫn đáp ứng đầy đủ điều kiện lên lớp.",
        "correction": "Theo Điều 12 Thông tư 22/2021/TT-BGDĐT, học sinh nghỉ học không quá 45 buổi trong một năm học vẫn đáp ứng điều kiện chuyên cần để lên lớp; nghỉ 6 buổi có phép vẫn đủ điều kiện lên lớp thẳng.",
        "misconceptionTag": "threshold-error"
      }
   ],
    "takeaway": "Thông tư 22/2021/TT-BGDĐT **bỏ điểm trung bình chung mọi môn**, không phân biệt môn chính – môn phụ và đánh giá kết quả học tập, rèn luyện theo 4 mức **Tốt, Khá, Đạt, Chưa đạt**.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Cách mạng tháng Tám năm 1945** (Lịch sử và Địa lí 9), giáo viên triển khai phối hợp hai hoạt động đánh giá:",
    "tasks": [
      "**Đầu và trong tiết học (Hỏi – đáp):** Giáo viên dùng chuỗi câu hỏi gợi mở dẫn dắt học sinh phân tích thời cơ lịch sử, dành 4 giây chờ trước khi gọi xen kẽ nhiều học sinh.",
      "**Cuối chủ đề (Kiểm tra viết 25 phút):** Tổ chức bài kiểm tra gồm 8 câu trắc nghiệm nhiều lựa chọn kiểm tra mốc sự kiện, nguyên nhân và 1 câu tự luận mở yêu cầu đánh giá nghệ thuật chớp thời cơ."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về sự phối hợp phương pháp và công cụ trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hoạt động (1) vận dụng dạng hỏi – đáp gợi mở kết hợp kĩ thuật thời gian chờ nhằm đánh giá tư duy tại chỗ và tăng cơ hội suy nghĩ cho nhiều học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đặt câu hỏi dẫn dắt học sinh rút ra nhận xét từ tư liệu lịch sử là hỏi – đáp gợi mở; giữ thời gian chờ 3–5 giây và gọi xen kẽ giúp khắc phục nhược điểm bỏ sót học sinh của vấn đáp."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bài kiểm tra viết ở hoạt động (2) phối hợp trắc nghiệm khách quan và tự luận mở giúp vừa bao quát rộng kiến thức nền vừa đo sâu năng lực lập luận lịch sử.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Trắc nghiệm nhiều lựa chọn giúp bao quát nhanh các mốc sự kiện, khái niệm; câu tự luận mở cho phép học sinh tự do tổ chức luận điểm và đánh giá nghệ thuật chớp thời cơ."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Với câu tự luận mở ở hoạt động (2), giáo viên không cần lập hướng dẫn chấm hay tiêu chí vì học sinh được phép trình bày quan điểm cá nhân tự do.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'không cần lập hướng dẫn chấm hay tiêu chí' không chính xác: với câu tự luận mở, giáo viên càng cần xây dựng hướng dẫn chấm tường minh hoặc Rubric theo các tiêu chí lập luận, dẫn chứng và diễn đạt để tránh chấm cảm tính và bảo đảm độ tin cậy, công bằng.",
        "correction": "Với câu tự luận mở, giáo viên bắt buộc cần xây dựng hướng dẫn chấm hoặc Rubric có tiêu chí tường minh về lập luận, dẫn chứng và diễn đạt để bảo đảm khách quan và độ tin cậy.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu muốn tăng tính khách quan, giáo viên nên thay hoàn toàn câu tự luận mở bằng câu hỏi điền vào chỗ trống năm sự kiện để đo năng lực lập luận lịch sử.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Đề xuất 'thay hoàn toàn câu tự luận mở bằng câu hỏi điền vào chỗ trống năm sự kiện để đo năng lực lập luận lịch sử' là không chính xác: câu điền vào chỗ trống chủ yếu kiểm tra mức độ ghi nhớ thông tin ngắn, không có giá trị đo lường năng lực lập luận, tổng hợp và bày tỏ quan điểm lịch sử.",
        "correction": "Câu hỏi điền vào chỗ trống chỉ phù hợp kiểm tra ghi nhớ thông tin ngắn, không thể thay thế câu tự luận mở để đo lường năng lực lập luận và bày tỏ quan điểm lịch sử.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Kết hợp **hỏi – đáp gợi mở** trong tiến trình dạy học với **kiểm tra viết phối hợp TNKQ + tự luận mở (có Rubric/HDC)** giúp tối ưu cả độ phủ kiến thức lẫn chiều sâu tư duy.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết thực hành **Lắp mạch điện đơn giản** (Công nghệ 8), giáo viên triển khai hoạt động quan sát đánh giá như sau:",
    "tasks": [
      "**Quan sát chính thức:** Thiết kế bảng kiểm gồm 6 chỉ báo thao tác an toàn để theo dõi 6 nhóm học sinh trong quá trình thực hành.",
      "**Quan sát không chính thức:** Mang theo sổ ghi chép ngắn các hành vi hợp tác tích cực hoặc sự cố phát sinh bất ngờ.",
      "**Hỗ trợ kịp thời:** Khi thấy một nhóm lúng túng nối sai cực nguồn ở phút đầu, giáo viên đặt 1 câu hỏi gợi mở và tiếp tục theo dõi cách nhóm tự điều chỉnh mạch."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc tổ chức phương pháp quan sát trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Giáo viên đã kết hợp hợp lí giữa quan sát chính thức (bằng bảng kiểm chỉ báo dự kiến) và quan sát không chính thức (ghi chép sự kiện điển hình phát sinh).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đây là cách lựa chọn hình thức và công cụ đúng quy trình quan sát: bảng kiểm đo các chỉ báo thao tác dự kiến trước, còn ghi chép sự kiện điển hình bắt trọn hành vi hợp tác và tình huống phát sinh."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc giáo viên đặt thêm câu hỏi gợi mở và theo dõi tiếp quá trình khắc phục giúp tăng độ chính xác của quan sát và tránh kết luận vội vàng.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Phối hợp quan sát với hỏi – đáp ngắn giúp làm rõ nguyên nhân hành vi học sinh, đồng thời bảo đảm thu thập minh chứng khách quan thay vì phán xét từ một khoảnh khắc lúng túng ban đầu."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hoạt động quan sát trên chỉ đo lường được sản phẩm mạch điện cuối cùng chứ không phản ánh được quá trình thao tác hay thái độ hợp tác.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'chỉ đo lường được sản phẩm mạch điện cuối cùng chứ không phản ánh được quá trình thao tác hay thái độ hợp tác' không chính xác: giáo viên đang thực hiện rõ nét quan sát quá trình (theo dõi thao tác lắp mạch, quy tắc an toàn và sự phối hợp giữa các thành viên) bên cạnh sản phẩm mạch điện hoàn chỉnh.",
        "correction": "Hoạt động quan sát trên phản ánh trực tiếp cả quá trình thao tác an toàn, thái độ hợp tác nhóm lẫn sản phẩm mạch điện cuối cùng.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để tiết kiệm thời gian, giáo viên nên bỏ bảng kiểm và chỉ dựa vào trí nhớ sau tiết học để ghi nhận xét thái độ hợp tác cho cả 6 nhóm.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Đề xuất 'bỏ bảng kiểm và chỉ dựa vào trí nhớ sau tiết học' là không chính xác: khi quan sát lớp đông gồm 6 nhóm, việc chỉ dựa vào trí nhớ sẽ gây sai lệch, bỏ sót minh chứng hành vi và làm giảm mạnh tính khách quan của đánh giá; giáo viên cần ghi nhận kịp thời bằng công cụ hỗ trợ như bảng kiểm.",
        "correction": "Khi quan sát lớp đông gồm 6 nhóm, giáo viên cần dùng bảng kiểm và ghi chép kịp thời ngay trong tiết học thay vì dựa vào trí nhớ sau giờ để tránh sai lệch và bỏ sót minh chứng.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Quan sát có độ tin cậy cao khi xác định rõ **chỉ báo hành vi**, kết hợp **bảng kiểm / ghi chép kịp thời** với **hỏi – đáp ngắn** và không vội kết luận chỉ qua một khoảnh khắc đơn lẻ.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi thẩm định bản dự thảo đề kiểm tra môn Sinh học 10 gồm 4 dạng câu hỏi TNKQ, tổ chuyên môn ghi nhận các chi tiết sau:",
    "tasks": [
      "Câu 1 (Câu hỏi nhiều lựa chọn): Phần câu dẫn viết \"Phát biểu nào sau đây KHÔNG phải là đặc điểm KHÔNG có ở tế bào nhân sơ?\" và phương án D ghi \"Tất cả các phương án trên đều sai\".",
      "Câu 2 (Đúng/Sai): Một nhận định gộp hai mệnh đề khác nhau \"Ti thể có màng kép và là nơi duy nhất trong tế bào diễn ra quá trình quang hợp\".",
      "Câu 3 (Ghép đôi): Cột A có 4 bào quan, Cột B có 6 chức năng cùng nhóm nội dung tế bào học và đặt gọn trong cùng một trang giấy.",
      "Câu 4 (Trả lời ngắn): Yêu cầu tính tỉ lệ phần trăm nhưng ghi rõ \"Làm tròn kết quả đến một chữ số thập phân\"."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định thẩm định kĩ thuật đối với 4 câu hỏi trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Câu 1 mắc đồng thời lỗi dùng phủ định kép gây rối nhận thức và dùng phương án cực đoan/lộ mẹo kiểu \"Tất cả các phương án trên đều sai\".",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nguyên tắc biên soạn câu hỏi nhiều lựa chọn yêu cầu tránh phủ định kép (\"KHÔNG phải... KHÔNG có\") vì dễ gây bẫy ngôn từ, đồng thời hạn chế phương án \"Tất cả đều đúng/sai\"."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu 2 là câu Đúng/Sai đạt chuẩn vì việc gộp hai mệnh đề trái ngược nhau giúp tăng độ khó tư duy cho học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhận định 'Câu 2 là câu Đúng/Sai đạt chuẩn' không chính xác: nguyên tắc biên soạn câu Đúng/Sai yêu cầu mỗi nhận định chỉ diễn đạt một ý đơn nghĩa rõ ràng; việc gộp hai mệnh đề (một đúng, một sai) tạo lỗi đa ý, gây nhiễu về bản chất kiến thức mà học sinh thực sự hiểu sai.",
        "correction": "Câu 2 vi phạm kĩ thuật biên soạn câu Đúng/Sai vì gộp hai mệnh đề (một đúng, một sai) trong cùng một nhận định; mỗi câu Đúng/Sai chỉ nên diễn đạt một ý đơn nghĩa rõ ràng.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Câu 3 tuân thủ tốt nguyên tắc thiết kế câu hỏi ghép đôi về tính đồng nhất nội dung, bố cục cùng trang và số phương án cột trả lời nhiều hơn cột dẫn.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đặt 4 mục cột A với 6 lựa chọn đồng nhất ở cột B trong cùng một trang giúp giảm đoán mò bằng phương pháp loại trừ và thuận tiện khi đọc."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc ghi rõ quy ước làm tròn kết quả ở Câu 4 là cần thiết để bảo đảm tính đơn nghĩa của đáp án và độ chính xác khi chấm câu trả lời ngắn.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Câu trả lời ngắn cần giới hạn rõ định dạng kết quả (đơn vị đo, quy tắc làm tròn) ngay trong đề bài để tránh nhiều cách ghi đúng khác nhau gây khó khăn khi chấm."
      }
   ],
    "takeaway": "Thẩm định câu hỏi TNKQ cần soi sát **ngôn từ đơn nghĩa** (tránh phủ định kép, tránh gộp mệnh đề ở Đ/S), **chống đoán mò** (cột B > cột A ở ghép đôi) và **quy ước rõ định dạng** ở trả lời ngắn.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Tổ chuyên môn Địa lí chuẩn bị đề kiểm tra định kì cuối học kì I lớp 11 (45 phút) theo quy trình 6 bước:",
    "tasks": [
      "**Bước 1 & 2:** Xác định mục đích, đối tượng; xác định phạm vi nội dung và yêu cầu cần đạt.",
      "**Bước 3:** Lập ma trận phân bổ tỉ lệ Nhận biết 40% – Thông hiểu 30% – Vận dụng 30% và viết bản đặc tả chi tiết.",
      "**Bước 4 & 5:** Biên soạn câu hỏi gồm TNKQ nhiều lựa chọn, Đúng/Sai, trả lời ngắn, tự luận; đồng thời xây dựng đáp án và biểu điểm.",
      "**Bước 6:** Đối chiếu, rà soát toàn bộ đề kiểm tra với ma trận và bản đặc tả trước khi ban hành."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình thiết kế đề kiểm tra định kì trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Bản đặc tả đề kiểm tra đóng vai trò cầu nối cụ thể hóa yêu cầu cần đạt và hành vi đo lường từ ma trận sang từng câu hỏi cụ thể.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trong khi ma trận cho thấy bức tranh tổng thể về số câu, dạng thức và tỉ lệ điểm, bản đặc tả mô tả rõ yêu cầu cần đạt và mức độ hành vi cần đo cho từng câu để người soạn bám sát."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bước 5 (xây dựng đáp án, hướng dẫn chấm và thang điểm) nên thực hiện sau khi chấm thử bài của học sinh để điều chỉnh điểm cho phù hợp mặt bằng lớp.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'thực hiện sau khi chấm thử bài của học sinh để điều chỉnh điểm' không chính xác: theo quy trình biên soạn đề kiểm tra, Bước 5 (xây dựng đáp án, hướng dẫn chấm và thang điểm) phải được hoàn thiện đồng thời với đề kiểm tra trước khi tổ chức thi để bảo đảm tính khách quan và thống nhất.",
        "correction": "Bước 5 (xây dựng đáp án, hướng dẫn chấm và thang điểm) phải được hoàn thiện đồng thời với đề kiểm tra trước khi tổ chức kiểm tra để bảo đảm khách quan và thống nhất.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Bước 6, việc rà soát đối chiếu đề với bản đặc tả nhằm bảo đảm đề đo đúng yêu cầu cần đạt, không lệch mức độ tư duy và phù hợp thời lượng 45 phút.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bước 6 kiểm tra tính khớp giữa đề với thiết kế ban đầu (ma trận, đặc tả, thời lượng) và chất lượng kĩ thuật của từng câu hỏi trước khi ban hành."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, khi đã có bài kiểm tra định kì cuối học kì I đạt chuẩn ma trận thì giáo viên có thể miễn toàn bộ đánh giá thường xuyên trong học kì đó.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'miễn toàn bộ đánh giá thường xuyên trong học kì đó' không chính xác: theo Thông tư 22/2021/TT-BGDĐT, đánh giá thường xuyên và đánh giá định kì là hai hình thức bắt buộc bổ trợ lẫn nhau trong suốt quá trình dạy học, không hình thức nào thay thế được hình thức còn lại.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, đánh giá thường xuyên và đánh giá định kì là hai hình thức bắt buộc bổ trợ lẫn nhau, không được miễn đánh giá thường xuyên dù đã có bài kiểm tra định kì.",
        "misconceptionTag": "scope-confusion"
      }
   ],
    "takeaway": "Thiết kế đề kiểm tra định kì chuẩn mực phải đi theo chuỗi **YCCĐ -> Ma trận -> Bản đặc tả -> Biên soạn câu hỏi -> Đáp án/Thang điểm -> Rà soát đối chiếu** trước khi tổ chức kiểm tra.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Giáo viên Giáo dục công dân lớp 9 xây dựng bài tập đánh giá chủ đề **Tiêu dùng thông minh** với cấu trúc sau:",
    "tasks": [
      "**Mục tiêu & Tình huống:** Nêu rõ mục tiêu phân tích và ra quyết định tiêu dùng; đưa tình huống học sinh có 1.000.000 đồng mua đồ dùng học tập trước nhiều mặt hàng giảm giá nhưng không thật sự cần thiết.",
      "**Yêu cầu & Sản phẩm:** Phân tích yếu tố cân nhắc, đề xuất phương án chi tiêu và lập luận giải thích bằng một đoạn viết 150–200 chữ hoặc sơ đồ.",
      "**Điều kiện & Tiêu chí:** Thực hiện cá nhân trong 15 phút, kèm bảng 3 tiêu chí đánh giá Đạt/Chưa đạt."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc bài tập và định hướng đánh giá năng lực trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Bài tập trên đã tích hợp đầy đủ 6 thành phần cấu trúc cơ bản của một bài tập đánh giá gồm mục tiêu, ngữ cảnh, yêu cầu thực hiện, sản phẩm đầu ra, tiêu chí đánh giá và điều kiện thực hiện.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Tất cả 6 thành phần đều được mô tả tường minh: mục tiêu ra quyết định tiêu dùng, tình huống 1 triệu đồng, yêu cầu phân tích/đề xuất, sản phẩm đoạn viết/sơ đồ, bảng 3 tiêu chí và điều kiện 15 phút cá nhân."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Bối cảnh bài tập thuộc nhóm bối cảnh cá nhân, giúp học sinh huy động kiến thức và kĩ năng ra quyết định vào tình huống đời sống gần gũi.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Quản lí số tiền mua đồ dùng học tập cá nhân thuộc nhóm bối cảnh cá nhân trong ba nhóm bối cảnh đánh giá năng lực (cá nhân, xã hội/cộng đồng, nghề nghiệp/khoa học)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nếu giáo viên bỏ bảng 3 tiêu chí đánh giá và giữ nguyên phần đề bài thì bài tập vẫn giữ nguyên độ tin cậy và tính minh bạch khi chấm điểm.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'vẫn giữ nguyên độ tin cậy và tính minh bạch khi chấm điểm' không chính xác: tiêu chí đánh giá là thành phần quyết định chuyển một nhiệm vụ học tập thành công cụ đánh giá tường minh; nếu bỏ bảng 3 tiêu chí, việc chấm bài tập mở sẽ rơi vào cảm tính và giảm độ tin cậy.",
        "correction": "Nếu bỏ bảng 3 tiêu chí đánh giá, việc chấm bài tập mở sẽ dễ rơi vào cảm tính, làm giảm mạnh độ tin cậy và tính minh bạch của kết quả đánh giá.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Bài tập này chỉ đánh giá khả năng ghi nhớ định nghĩa \"tiêu dùng thông minh\" nên thực chất không khác gì một câu hỏi trắc nghiệm nhận biết.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định 'chỉ đánh giá khả năng ghi nhớ định nghĩa \"tiêu dùng thông minh\"' không chính xác: bài tập đặt học sinh vào bối cảnh ngân sách thực tế 1 triệu đồng, đòi hỏi phân tích nhu cầu, cân nhắc khả năng tài chính, đề xuất phương án và lập luận bảo vệ lựa chọn nên đo lường năng lực vận dụng và giải quyết vấn đề.",
        "correction": "Bài tập này yêu cầu học sinh phân tích nhu cầu, cân nhắc ngân sách 1 triệu đồng, đề xuất phương án và lập luận bảo vệ lựa chọn nên đo lường năng lực vận dụng và giải quyết vấn đề.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Một bài tập đánh giá chặt chẽ luôn liên kết đủ 6 thành phần: **Mục tiêu – Ngữ cảnh – Yêu cầu – Sản phẩm – Tiêu chí – Điều kiện thực hiện**.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án môn Ngữ văn lớp 8 **Tập san giới thiệu văn học địa phương** (thời lượng 2 tuần), giáo viên sử dụng phối hợp ba công cụ đánh giá:",
    "tasks": [
      "**Bảng kiểm:** Gồm 5 mục Có/Không dùng để kiểm tra tiến độ nộp bản thảo và trích dẫn nguồn vào cuối tuần 1.",
      "**Thang đánh giá dạng mô tả (4 mức):** Dùng để các thành viên đánh giá mức độ tham gia thảo luận nhóm.",
      "**Rubric (4 tiêu chí × 4 mức độ chất lượng):** Dùng để đánh giá cuốn tập san hoàn chỉnh cuối dự án."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc lựa chọn và sử dụng các công cụ đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Dùng Bảng kiểm vào cuối tuần 1 là hợp lí vì chỉ cần xác nhận nhanh các yêu cầu tối thiểu về tiến độ và trích dẫn đã được thực hiện hay chưa.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bảng kiểm (Có/Không) rất phù hợp để rà soát nhanh sự hiện diện của các bước quy trình hoặc yêu cầu bắt buộc ở giai đoạn trung gian."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Dùng Rubric cho cuốn tập san hoàn chỉnh giúp đánh giá khách quan sản phẩm học tập mở có nhiều phương diện chất lượng (nội dung, bố cục, ngôn ngữ, sáng tạo).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tập san là sản phẩm học tập phức hợp, không có một đáp án đóng duy nhất; Rubric với mô tả rõ từng mức độ chất lượng giúp tăng tính minh bạch và giảm cảm tính khi chấm."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Thang đánh giá dạng mô tả kém rõ ràng hơn thang đánh giá dạng số thuần túy vì không dùng các con số 1–5 để biểu thị mức độ.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Nhận định 'Thang đánh giá dạng mô tả kém rõ ràng hơn thang đánh giá dạng số thuần túy' không chính xác: thang đánh giá dạng mô tả diễn giải tường minh biểu hiện chất lượng của từng mức độ nên giúp người đánh giá và học sinh hiểu nhất quán hơn, ít cảm tính hơn thang chỉ ghi con số trần 1–5.",
        "correction": "Thang đánh giá dạng mô tả rõ ràng và nhất quán hơn thang dạng số thuần túy vì diễn giải tường minh biểu hiện chất lượng ở từng mức độ.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để giữ bất ngờ và tránh học sinh làm bài theo khuôn mẫu, giáo viên chỉ nên công bố Rubric sau khi học sinh đã nộp xong cuốn tập san.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'chỉ nên công bố Rubric sau khi học sinh đã nộp xong cuốn tập san' không chính xác: Rubric cần được công bố công khai trước khi học sinh thực hiện nhiệm vụ để định hướng chuẩn chất lượng sản phẩm, bảo đảm tính công bằng và giúp học sinh tự rà soát trong quá trình thực hiện.",
        "correction": "Giáo viên cần công bố Rubric công khai ngay trước khi học sinh thực hiện nhiệm vụ để định hướng chuẩn chất lượng sản phẩm, bảo đảm công bằng và hỗ trợ học sinh tự rà soát.",
        "misconceptionTag": "timing-error"
      }
   ],
    "takeaway": "Mỗi công cụ có thế mạnh riêng: **Bảng kiểm** kiểm soát bước bắt buộc, **Thang đánh giá** đo tần suất/mức độ quá trình, và **Rubric (công bố trước)** định chuẩn chất lượng sản phẩm mở.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì II môn Tiếng Anh lớp 11, giáo viên hướng dẫn mỗi học sinh xây dựng một **Hồ sơ học tập điện tử (e-Portfolio)** lưu trên thư mục số với các thành phần:",
    "tasks": [
      "Bản mục tiêu học tập cá nhân xác lập từ đầu học kì.",
      "4 bài viết luận lưu đầy đủ tiến trình từ bản nháp đầu đến bản sửa cuối sau phản hồi, kèm nhật kí tự phản tư sau mỗi bài.",
      "Phần học sinh tự chọn 2 sản phẩm tâm đắc nhất để thuyết trình cuối kì; giáo viên dùng tiêu chí rõ ràng để nhận xét tiến bộ định kì mỗi tháng."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc thiết kế và khai thác Hồ sơ học tập trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc lưu bản nháp đầu kèm bản sửa sau phản hồi giúp hồ sơ thể hiện rõ chức năng của Hồ sơ tiến bộ nhằm nhận diện sự thay đổi của học sinh theo thời gian.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Hồ sơ tiến bộ tập trung vào các minh chứng qua các giai đoạn (bản nháp, bản sửa chữa, phản hồi) để thấy rõ quỹ đạo tiến bộ của cá nhân so với chính mình."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc yêu cầu đặt mục tiêu cá nhân và viết nhật kí tự phản tư gắn kết trực tiếp phương pháp hồ sơ với triết lí đánh giá là học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đặt mục tiêu, tự theo dõi tiến độ và viết nhật kí phản tư giúp học sinh chủ động tự đánh giá, rèn luyện năng lực tự học và siêu nhận thức — cốt lõi của đánh giá là học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Hồ sơ trên đã kết hợp linh hoạt mục đích đánh giá vì học tập (đánh giá vì sự tiến bộ của người học) trong học kì với yếu tố của Hồ sơ thành tích qua việc tuyển chọn 2 sản phẩm tiêu biểu cuối kì.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Trong thực tiễn, các dạng hồ sơ không tách biệt tuyệt đối: một hồ sơ điện tử có thể vừa theo dõi quá trình/tiến bộ, vừa tuyển chọn sản phẩm tiêu biểu nhất để báo cáo thành tích."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Hồ sơ học tập điện tử chỉ phù hợp để lưu trữ bài kiểm tra trắc nghiệm điểm cao, không thể lưu trữ sản phẩm đa phương tiện hay phục vụ đánh giá quá trình.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Nhận định 'chỉ phù hợp để lưu trữ bài kiểm tra trắc nghiệm điểm cao, không thể lưu trữ sản phẩm đa phương tiện' không chính xác: ưu thế nổi bật của hồ sơ học tập điện tử (e-Portfolio) là mở rộng loại hình minh chứng (văn bản, âm thanh, video, sản phẩm số), cập nhật liên tục và hỗ trợ phản hồi tương tác hiệu quả trong đánh giá quá trình.",
        "correction": "Hồ sơ học tập điện tử (e-Portfolio) cho phép lưu trữ đa dạng sản phẩm đa phương tiện (văn bản, âm thanh, video, sản phẩm số), cập nhật liên tục và hỗ trợ rất hiệu quả cho đánh giá quá trình.",
        "misconceptionTag": "scope-confusion"
      }
   ],
    "takeaway": "**Hồ sơ học tập (và hồ sơ học tập điện tử e-Portfolio)** chỉ phát huy tối đa giá trị khi tích hợp minh chứng theo tiến trình, **tự phản tư của người học** và phản hồi định kì gắn với tiêu chí rõ ràng.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên Khoa học tự nhiên lớp 8 lập bảng kế hoạch đánh giá cho chủ đề **Da và điều hòa thân nhiệt ở người** (4 tiết) theo quy trình 4 bước:",
    "tasks": [
      "**Bước 1:** Liệt kê 4 yêu cầu cần đạt (cấu tạo – chức năng của da, cơ chế điều hòa thân nhiệt, biện pháp chăm sóc da và thực hành xử lí khi bị bỏng nhẹ/say nóng).",
      "**Bước 2:** Chọn hỏi – đáp + phiếu học tập cho phần kiến thức, quan sát + bảng kiểm cho phần thực hành xử lí tình huống và Rubric cho poster tuyên truyền bảo vệ da.",
      "**Bước 3:** Bố trí các hoạt động đánh giá rải đều ở đầu – trong – cuối chủ đề.",
      "**Bước 4:** Rà soát lại toàn bộ bảng kế hoạch đánh giá theo các tiêu chí chuẩn."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau khi rà soát bản kế hoạch đánh giá chủ đề trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Bản kế hoạch đáp ứng tốt tiêu chí tính bao phủ và tính giá trị vì cả 4 yêu cầu cần đạt đều có minh chứng và công cụ đo đúng bản chất từng mục tiêu.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Cả 4 YCCĐ (kiến thức, thực hành xử lí tình huống, sản phẩm truyền thông) đều được gắn phương pháp – công cụ tương thích: hỏi đáp/phiếu học tập cho kiến thức, quan sát + bảng kiểm cho thực hành, Rubric cho poster."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc bố trí đánh giá rải đều ở các thời điểm đầu – trong – cuối chủ đề thể hiện sự gắn kết chặt chẽ với tiến trình dạy học và nguyên tắc thường xuyên, có hệ thống.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bước 3 lập kế hoạch đòi hỏi phân bố hợp lí theo tiến trình chủ đề (chẩn đoán đầu chủ đề, ĐGTX trong tiến trình, tổng hợp cuối chủ đề) thay vì dồn hết vào cuối bài."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Các bước lập kế hoạch đánh giá cho một chủ đề dạy học hoàn toàn đồng nhất với quy trình 8 bước đánh giá chung nên không cần bước tổ chức tiến hành hay phản hồi sau khi lập bảng.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'hoàn toàn đồng nhất với quy trình 8 bước đánh giá chung nên không cần bước tổ chức tiến hành hay phản hồi' không chính xác: 4 bước lập kế hoạch đánh giá chủ đề là khâu thiết kế bản kế hoạch trước khi dạy, cụ thể hóa giai đoạn chuẩn bị của quy trình 8 bước; khi triển khai thực tế vẫn phải tiến hành đánh giá, xử lí kết quả, phản hồi và điều chỉnh dạy học.",
        "correction": "4 bước lập kế hoạch đánh giá chủ đề là khâu thiết kế bản kế hoạch trước khi dạy, không đồng nhất với quy trình 8 bước đánh giá chung; khi triển khai vẫn cần tiến hành đánh giá, xử lí kết quả, phản hồi và điều chỉnh.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi bản kế hoạch đã bảo đảm tính bao phủ và tính giá trị thì giáo viên không cần rà soát thêm tiêu chí tính khả thi về thời lượng 4 tiết và sĩ số lớp.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'không cần rà soát thêm tiêu chí tính khả thi' không chính xác: tính khả thi (phù hợp thời lượng 4 tiết và sĩ số lớp) là một trong 5 tiêu chí bắt buộc khi rà soát kế hoạch đánh giá chủ đề (cùng với tính bao phủ, tính giá trị, tính đa dạng và sự gắn kết với tiến trình dạy học) nhằm tránh quá tải khi triển khai.",
        "correction": "Khi rà soát kế hoạch đánh giá chủ đề, giáo viên bắt buộc phải kiểm tra đầy đủ cả 5 tiêu chí, trong đó có tính khả thi về thời lượng 4 tiết và sĩ số lớp để tránh quá tải.",
        "misconceptionTag": "partial-truth"
      }
   ],
    "takeaway": "Rà soát kế hoạch đánh giá chủ đề theo 4 bước cần kiểm chứng đủ 5 tiêu chí: **Tính bao phủ, Tính giá trị, Tính đa dạng, Tính khả thi và Sự gắn kết với tiến trình dạy học**.",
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Diện tích hình thang và giải toán thực tế** (Toán lớp 5), giáo viên triển khai chuỗi 4 hoạt động thu thập và xử lí thông tin học tập của học sinh như sau:",
    "tasks": [
      "Đầu tiết 1, giáo viên phát phiếu trắc nghiệm khách quan gồm 5 câu nhận biết đáy lớn, đáy nhỏ và đường cao của hình thang để khảo sát nền kiến thức ban đầu.",
      "Trong tiết 2, giáo viên quan sát từng nhóm học sinh đo kích thước mô hình bồn hoa hình thang bằng thước dây và chấm số điểm hoàn thành từng bước tính trên thang 10.",
      "Cuối tiết 2, giáo viên đối chiếu số liệu bài làm và ghi chép quan sát với yêu cầu cần đạt của bài học, nhận định em An tính đúng công thức nhưng hay nhầm đơn vị đo diện tích, đồng thời ghi lời khuyên cụ thể để em khắc phục.",
      "Kết thúc chủ đề, giáo viên tổng hợp nhận xét quá trình vào hồ sơ học tập và điều chỉnh kế hoạch tiết luyện tập tiếp theo bằng cách tăng bài tập đổi đơn vị đo cho nhóm học sinh còn yếu."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Nhiệm vụ 1, phiếu 5 câu hỏi được chuẩn bị sẵn nhằm thu thập thông tin về kiến thức nền của học sinh là biểu hiện của công cụ trắc nghiệm trong hoạt động kiểm tra.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Trắc nghiệm là một phép thử thông qua tập hợp câu hỏi đã chuẩn bị sẵn để thu thập thông tin về kiến thức, kĩ năng của người học, đóng vai trò là công cụ phổ biến phục vụ hoạt động kiểm tra."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc giáo viên gán điểm số trên thang 10 ở Nhiệm vụ 2 đã hoàn thành đầy đủ bản chất của đánh giá trong giáo dục vì đã lượng hóa chính xác mức độ đạt được của học sinh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'đã hoàn thành đầy đủ bản chất của đánh giá trong giáo dục' không chính xác vì việc gán con số (điểm trên thang 10) cho kết quả thực hiện mới chỉ là hoạt động đo lường; đánh giá đòi hỏi phải phân tích, diễn giải thông tin đối chiếu với mục tiêu, rút ra nhận định và ra quyết định cải tiến dạy học (như ở Nhiệm vụ 3 và 4).",
        "correction": "Việc gán điểm số trên thang 10 ở Nhiệm vụ 2 mới chỉ là hoạt động đo lường; đánh giá đòi hỏi phải đối chiếu mục tiêu, phân tích, rút ra nhận định và ra quyết định cải tiến dạy học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Sự kết nối từ Nhiệm vụ 1 đến Nhiệm vụ 4 phản ánh đúng mối quan hệ giữa kiểm tra, đo lường và đánh giá: kiểm tra và đo lường cung cấp dữ liệu, bằng chứng làm căn cứ để đánh giá rút ra nhận định và ra quyết định sư phạm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Trong giáo dục, kiểm tra là kĩ thuật thu thập thông tin, đo lường lượng hóa mức độ đạt tới, còn đánh giá là quá trình hệ thống sử dụng các thông tin, bằng chứng đó để phân tích, nhận định và ra quyết định điều chỉnh dạy học."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Theo Thông tư 27/2020/TT-BGDĐT, kết quả chấm điểm trên thang 10 ở Nhiệm vụ 2 phải được dùng để tính điểm trung bình môn định kì và xếp loại học sinh lớp 5 theo 4 mức Tốt, Khá, Đạt, Chưa đạt.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'tính điểm trung bình môn định kì và xếp loại học sinh lớp 5 theo 4 mức Tốt, Khá, Đạt, Chưa đạt' trộn lẫn quy định giữa hai thông tư: Thông tư 27/2020/TT-BGDĐT (Tiểu học) không tính điểm trung bình môn từ đánh giá thường xuyên và đánh giá định kì về phẩm chất, năng lực theo 3 mức (Tốt, Đạt, Cần cố gắng); thang 4 mức Tốt, Khá, Đạt, Chưa đạt là quy định đánh giá kết quả rèn luyện ở bậc trung học theo Thông tư 22/2021/TT-BGDĐT.",
        "correction": "Theo Thông tư 27/2020/TT-BGDĐT (Tiểu học), không tính điểm trung bình môn từ đánh giá thường xuyên và đánh giá phẩm chất, năng lực theo 3 mức (Tốt, Đạt, Cần cố gắng); thang 4 mức Tốt, Khá, Đạt, Chưa đạt thuộc Thông tư 22/2021/TT-BGDĐT.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Phân biệt chính xác kiểm tra (thu thập thông tin), đo lường (lượng hóa bằng con số) và đánh giá (đối chiếu tiêu chí, phán đoán giá trị và ra quyết định sư phạm).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 2)"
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Tin học lớp 10** (chủ đề *Lập trình Python cơ bản: cấu trúc rẽ nhánh và vòng lặp*), tổ chuyên môn và giáo viên bộ môn thực hiện 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      "Trước khi dạy vòng lặp `for/while`, giáo viên cho học sinh làm bài tập ngắn phân tích lỗi sai trong 3 đoạn mã có sẵn để phát hiện những em còn hổng kiến thức về biến và biểu thức điều kiện.",
      "Trong các tiết thực hành phòng máy, giáo viên đi từng bàn xem mã nguồn, góp ý trực tiếp cách đặt điều kiện dừng vòng lặp để học sinh tự sửa lỗi ngay trên máy tính mà không ghi điểm vào sổ.",
      "Sau khi thấy gần 40% học sinh lớp 10A2 lúng túng khi chuyển từ thuật toán sang mã lệnh, giáo viên bổ sung thêm sơ đồ khối trực quan và thiết kế bài tập phân hóa hai mức độ cho tuần học kế tiếp.",
      "Cuối học kì I, nhà trường tổ chức kiểm tra chung trên máy tính cho toàn khối 10; Ban giám hiệu tổng hợp dữ liệu phân bố điểm để công nhận mức độ hoàn thành học kì của học sinh, đồng thời báo cáo Sở GD&ĐT và điều chỉnh kế hoạch bồi dưỡng thiết bị phòng máy."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thực hiện chức năng xác nhận kết quả học tập vì sử dụng bài tập viết phân tích lỗi sai có đáp án rõ ràng trước khi vào bài mới.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'chức năng xác nhận kết quả học tập' không chính xác vì Nhiệm vụ 1 diễn ra trước khi dạy nội dung mới nhằm phát hiện lỗ hổng kiến thức nền và khó khăn ban đầu của học sinh — đây là chức năng chẩn đoán các vấn đề của người học.",
        "correction": "Nhiệm vụ 1 diễn ra trước khi dạy nội dung mới nhằm phát hiện lỗ hổng kiến thức nền nên thực hiện chức năng chẩn đoán, không phải chức năng xác nhận kết quả học tập.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thể hiện chức năng hỗ trợ hoạt động học tập, trong đó điểm số là thứ yếu còn mục tiêu cốt lõi là giúp học sinh nhận ra thiếu sót để kịp thời khắc phục và tiến bộ hơn so với chính mình.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Với chức năng hỗ trợ học tập mang tính chẩn đoán trong quá trình thực hành, điểm kiểm tra là thứ yếu; phản hồi trực tiếp, kịp thời của giáo viên giúp học sinh tự sửa lỗi và cải thiện ngay khi việc học đang diễn ra."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 minh họa rõ vai trò đánh giá là công cụ hành nghề của giáo viên gắn với chức năng điều chỉnh hoạt động dạy học theo hướng phân hóa phù hợp với trình độ thực tế của học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Thông qua thông tin ngược từ đánh giá, giáo viên phát hiện nguyên nhân khó khăn của 40% học sinh để điều chỉnh phương tiện trực quan (sơ đồ khối) và phân hóa bài tập, thể hiện trực tiếp chức năng điều chỉnh hoạt động dạy học của người dạy."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Vì dữ liệu điểm số ở Nhiệm vụ 4 được Ban giám hiệu dùng để báo cáo Sở GD&ĐT và điều chỉnh kế hoạch đầu tư phòng máy, nên hoạt động này chủ yếu thực hiện chức năng cung cấp thông tin để quản lí và giải trình, không còn mang chức năng xác nhận kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Vế 'không còn mang chức năng xác nhận kết quả học tập' là không chính xác vì các chức năng đánh giá không loại trừ nhau: Nhiệm vụ 4 thực hiện đồng thời cả hai chức năng — vừa xác nhận mức độ hoàn thành học kì I của học sinh toàn khối 10, vừa cung cấp dữ liệu cho Ban giám hiệu quản lí chất lượng, phân bổ nguồn lực phòng máy và giải trình với Sở GD&ĐT.",
        "correction": "Nhiệm vụ 4 thực hiện đồng thời cả hai chức năng: xác nhận mức độ hoàn thành học kì I của học sinh và cung cấp thông tin để Ban giám hiệu quản lí, điều chỉnh nguồn lực và giải trình.",
        "misconceptionTag": "partial-truth"
      }
   ],
    "takeaway": "Mỗi hoạt động đánh giá đảm nhiệm chức năng riêng (chẩn đoán, hỗ trợ học tập, điều chỉnh dạy học, xác nhận kết quả, quản lí và giải trình); cần chọn đúng chức năng theo thời điểm.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Kĩ thuật bật nhảy xa tại chỗ** (Giáo dục thể chất lớp 6), yêu cầu cần đạt là học sinh thực hiện đúng tư thế chuẩn bị, phối hợp đánh tay – giậm nhảy – tiếp đất an toàn và duy trì tinh thần trung thực khi tự đo thành tích. Giáo viên tổ chức đánh giá qua 4 nhiệm vụ:",
    "tasks": [
      "Trước khi kiểm tra, giáo viên công bố công khai phiếu tiêu chí mô tả 3 mức độ thực hiện kĩ thuật và hướng dẫn học sinh cách đo khoảng cách đúng quy chuẩn.",
      "Giáo viên dùng phiếu quan sát có tiêu chí cụ thể để theo dõi thao tác bật nhảy của từng học sinh trên hố cát trong 2 lượt thử, ghi nhận cả kĩ thuật phối hợp lẫn sự tiến bộ so với buổi đầu.",
      "Với một học sinh có thể trạng nhỏ nhưng thực hiện đúng quy trình kĩ thuật và tiến bộ rõ rệt, giáo viên vẫn xếp mức Chưa đạt vì em không đạt cùng một mốc khoảng cách tối thiểu áp chung cho học sinh nam cao lớn nhất lớp.",
      "Do trời mưa ở tiết kiểm tra cuối chủ đề, giáo viên dự định thay hoàn toàn bài thực hành bật nhảy bằng bài kiểm tra viết trắc nghiệm 15 câu hỏi về lí thuyết các giai đoạn bật nhảy để lấy điểm đánh giá định kì trên thang điểm 10."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 góp phần bảo đảm nguyên tắc công bằng và khách quan vì giúp người đánh giá và người được đánh giá hiểu tiêu chí, hành vi đánh giá như nhau trước khi thực hiện.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Công khai tiêu chí và hướng dẫn cách thực hiện trước khi kiểm tra giúp mọi học sinh nắm rõ yêu cầu, giảm sai lệch do hiểu nhầm và tạo cơ sở thống nhất để đánh giá khách quan, công bằng."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách xử lí của giáo viên ở Nhiệm vụ 3 đã vi phạm nguyên tắc đảm bảo tính phát triển và tính công bằng khi đồng nhất chuẩn thành tích thể lực tuyệt đối mà bỏ qua sự tiến bộ cá nhân và yếu tố đặc điểm thể chất.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đánh giá vì học tập (đánh giá vì sự tiến bộ của người học) và công bằng đòi hỏi căn cứ vào yêu cầu cần đạt về kĩ thuật, tôn trọng sự khác biệt thể chất và ghi nhận nỗ lực tiến bộ của từng học sinh thay vì áp đặt chuẩn so sánh cứng nhắc giữa các học sinh."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Phương án ở Nhiệm vụ 4 là hợp lí và đảm bảo tính hiệu quả vì kiểm tra viết trắc nghiệm giúp chấm nhanh, bao quát đủ 4 giai đoạn kĩ thuật bật nhảy mà không phụ thuộc vào điều kiện thời tiết.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'là hợp lí và đảm bảo tính hiệu quả' không chính xác vì đây là bẫy hợp lí bề mặt: kiểm tra viết trắc nghiệm chỉ đo được trí nhớ lí thuyết, không đo được kĩ năng vận động thực tế — vi phạm nghiêm trọng nguyên tắc đảm bảo tính mục tiêu (tính giá trị) và nguyên tắc phù hợp với đặc thù môn học Giáo dục thể chất.",
        "correction": "Thay bài thực hành bật nhảy bằng bài kiểm tra viết trắc nghiệm lí thuyết không đo được kĩ năng vận động thực tế, vi phạm nguyên tắc tính mục tiêu (tính giá trị) và đặc thù môn Giáo dục thể chất.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, việc giáo viên dự định lấy điểm đánh giá định kì trên thang điểm 10 ở Nhiệm vụ 4 là đúng quy định đối với môn Giáo dục thể chất lớp 6 nếu có kèm theo nhận xét.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'lấy điểm đánh giá định kì trên thang điểm 10... là đúng quy định đối với môn Giáo dục thể chất lớp 6' sai quy định pháp lí: theo Thông tư 22/2021/TT-BGDĐT, Giáo dục thể chất là môn học đánh giá bằng nhận xét theo 2 mức (Đạt, Chưa đạt), không đánh giá bằng điểm số theo thang điểm 10.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, môn Giáo dục thể chất lớp 6 được đánh giá bằng nhận xét theo 2 mức (Đạt, Chưa đạt), không đánh giá bằng điểm số trên thang điểm 10.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Nguyên tắc khách quan, công bằng, toàn diện và phù hợp đặc thù môn học đòi hỏi tiêu chí đo khớp yêu cầu cần đạt, không dùng tiêu chí phụ thay thế kĩ năng cốt lõi.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 (tích hợp Chương 2, Chương 3)"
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế thiệp chúc mừng từ vật liệu tái chế** (Mĩ thuật lớp 4, thời lượng 3 tiết), giáo viên dự kiến thực hiện chuỗi 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      "Giao học sinh tự thu gom giấy bìa, lá khô, vải vụn sẵn có ở nhà để sáng tạo thiệp gửi tặng người thân nhân dịp ngày lễ của gia đình.",
      "Trong cả 3 tiết, giáo viên yêu cầu học sinh nộp 4 phiếu tự đánh giá dài giống hệt nhau vào đầu và cuối mỗi tiết, khiến thời gian thực hành sáng tạo sản phẩm bị rút ngắn gần một nửa.",
      "Để chấm mức độ hài hòa màu sắc, bố cục và tính sáng tạo của tấm thiệp hoàn chỉnh, giáo viên dự định chỉ dùng một bảng kiểm gồm 5 dòng đánh dấu Có/Không thay vì phiếu đánh giá theo tiêu chí (Rubric).",
      "Khi nhận xét sản phẩm của em Bảo (cắt dán chưa đều nhưng ý tưởng phối màu rất độc đáo), giáo viên ghi: *\"Ý tưởng phối màu bằng lá khô của em rất sáng tạo; ở mép dán góc phải em hãy phết hồ mỏng hơn và miết nhẹ tay để tấm thiệp phẳng đẹp hơn nữa nhé!\"*."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 2 thể hiện tốt nguyên tắc đảm bảo sự thường xuyên và có hệ thống nên cần được duy trì nguyên trạng trong kế hoạch bài dạy.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'thể hiện tốt nguyên tắc... nên cần được duy trì nguyên trạng' không chính xác vì việc lặp lại 4 phiếu tự đánh giá giống hệt nhau làm chiếm gần một nửa thời gian thực hành đã gây quá tải, trùng lặp và cản trở hoạt động học tập — vi phạm nguyên tắc đảm bảo tính hiệu quả.",
        "correction": "Việc lặp lại 4 phiếu tự đánh giá dài giống hệt nhau làm chiếm gần một nửa thời gian thực hành đã gây quá tải và vi phạm nguyên tắc đảm bảo tính hiệu quả, cần tinh giản.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 1 phù hợp với nguyên tắc đảm bảo đánh giá trong bối cảnh thực tiễn và đặc thù môn Mĩ thuật vì gắn sản phẩm sáng tạo với vật liệu đời sống và đối tượng tiếp nhận thực tế là người thân.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Việc sử dụng vật liệu tái chế quen thuộc để làm thiệp tặng người thân đặt học sinh vào bối cảnh thực tiễn có ý nghĩa, đồng thời phát huy tiêu chí sáng tạo và kĩ năng thực hành đặc thù của môn Nghệ thuật (Mĩ thuật)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất chỉ dùng bảng kiểm Có/Không ở Nhiệm vụ 3 là lựa chọn tối ưu để phân biệt các mức độ sáng tạo và độ hài hòa thẩm mĩ của sản phẩm nghệ thuật.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'là lựa chọn tối ưu để phân biệt các mức độ sáng tạo và độ hài hòa thẩm mĩ' sai bản chất công cụ: bảng kiểm chỉ xác nhận sự hiện diện hay vắng mặt (Có/Không) của một yếu tố/thao tác; để đánh giá chất lượng và phân bậc mức độ sáng tạo, bố cục, màu sắc của sản phẩm mở cần sử dụng Rubric hoặc thang đo.",
        "correction": "Bảng kiểm Có/Không chỉ xác nhận sự hiện diện hay vắng mặt của yếu tố; để phân biệt các mức độ sáng tạo và hài hòa thẩm mĩ của sản phẩm nghệ thuật cần dùng Rubric hoặc thang đo.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Lời nhận xét của giáo viên ở Nhiệm vụ 4 tuân thủ nguyên tắc đảm bảo tính phát triển vì vừa ghi nhận điểm mạnh cụ thể, vừa chỉ dẫn cách cải thiện khả thi mà không phán xét năng khiếu bẩm sinh của học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Theo nguyên tắc đảm bảo tính phát triển (và đặc thù lứa tuổi tiểu học), phản hồi cần kịp thời, khích lệ điểm tích cực, tập trung vào nhiệm vụ và đưa ra gợi ý cải tiến cụ thể thay vì chỉ nêu lỗi hay đánh giá con người."
      }
   ],
    "takeaway": "Đánh giá vì sự phát triển ở môn nghệ thuật cần đảm bảo tính toàn diện, công bằng, minh bạch tiêu chí và kết hợp nhận xét khích lệ thay vì so sánh cứng nhắc.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Xây dựng kế hoạch hướng nghiệp và phục vụ cộng đồng** (Hoạt động trải nghiệm, hướng nghiệp lớp 11), nhà trường và giáo viên phụ trách triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      "Mỗi học sinh lập hồ sơ khám phá sở thích nghề nghiệp cá nhân và tự đối chiếu với bộ tiêu chí mẫu để xác định 2 điểm mạnh, 1 điểm cần rèn luyện của bản thân.",
      "Học sinh chia nhóm 5 người tổ chức buổi truyền thông phân loại rác tại khu dân cư; giáo viên dùng Rubric đánh giá sản phẩm chung của nhóm kết hợp phiếu đánh giá đồng đẳng để nhận diện mức độ đóng góp của từng thành viên.",
      "Cuối học kì II, Ban giám hiệu chủ trì rà soát tổng thể kết quả thực hiện chủ đề trải nghiệm của tất cả các lớp trong trường nhằm đánh giá hiệu quả kế hoạch giáo dục nhà trường và cải tiến khung thời gian năm học sau.",
      "Khi chấm kết quả của nhóm 3 ở Nhiệm vụ 2, do lớp đông, giáo viên chỉ lấy điểm đánh giá đồng đẳng do các thành viên tự chấm cho nhau làm kết quả chính thức duy nhất mà không đối chiếu với minh chứng quan sát của giáo viên."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo tiêu chí chủ thể đánh giá và số lượng đối tượng được đánh giá, Nhiệm vụ 1 là sự kết hợp giữa tự đánh giá và đánh giá cá nhân.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Học sinh tự xem xét điểm mạnh, điểm yếu của bản thân theo tiêu chí là tự đánh giá (theo chủ thể), đồng thời đối tượng thu thập thông tin là từng học sinh riêng lẻ nên thuộc đánh giá cá nhân (theo số lượng đối tượng)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động ở Nhiệm vụ 3 thuộc loại hình đánh giá trên diện rộng vì được Ban giám hiệu tổ chức đồng loạt cho toàn bộ các lớp trong nhà trường nhằm điều chỉnh kế hoạch dạy học.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'đánh giá trên diện rộng' không chính xác vì hoạt động diễn ra trong phạm vi một trường học do Ban giám hiệu chủ trì thuộc loại hình đánh giá dựa vào nhà trường; đánh giá trên diện rộng do cơ quan quản lí cấp địa phương (tỉnh/thành phố), quốc gia hoặc quốc tế chủ trì.",
        "correction": "Hoạt động do Ban giám hiệu chủ trì trong phạm vi một trường học thuộc loại hình đánh giá dựa vào nhà trường, không phải đánh giá trên diện rộng.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách làm ở Nhiệm vụ 4 là giải pháp phù hợp trong lớp học đông vì bạn cùng nhóm trực tiếp hợp tác với nhau nên điểm đánh giá đồng đẳng có thể dùng làm kết quả chính thức thay cho minh chứng quan sát của giáo viên.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định cho rằng 'điểm đánh giá đồng đẳng có thể dùng làm kết quả chính thức thay cho minh chứng quan sát của giáo viên' là không đúng: dù đánh giá đồng đẳng cung cấp thêm thông tin phong phú trong lớp học đông, hình thức này vẫn dễ mang tính cảm tính, chịu ảnh hưởng bởi quan hệ cá nhân (thân thiết, nể nang hoặc xích mích); do đó giáo viên vẫn giữ vai trò chủ đạo trong việc hướng dẫn, kiểm soát và đối chiếu minh chứng thay vì giao khoán kết quả chính thức.",
        "correction": "Điểm đánh giá đồng đẳng chỉ nên dùng làm nguồn thông tin tham khảo bổ trợ, không được lấy làm kết quả chính thức duy nhất thay cho minh chứng quan sát và kiểm soát của giáo viên.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc kết hợp Rubric sản phẩm chung với phiếu đánh giá mức độ đóng góp từng thành viên ở Nhiệm vụ 2 giúp khắc phục hiện tượng \"kẻ ăn theo\" vốn là nhược điểm điển hình của đánh giá nhóm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá nhóm dễ dẫn đến khó phân định đóng góp cá nhân và xuất hiện \"kẻ ăn theo\"; kết hợp đánh giá sản phẩm chung với minh chứng đóng góp cá nhân (phiếu đồng đẳng, quan sát) giúp đánh giá công bằng và chính xác hơn."
      }
   ],
    "takeaway": "Phân biệt rõ đánh giá trên lớp, đánh giá dựa vào nhà trường và đánh giá trên diện rộng; kết hợp đa chủ thể (giáo viên, tự đánh giá, đánh giá đồng đẳng) trong Hoạt động trải nghiệm.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Các nền văn minh cổ đại phương Đông** (Lịch sử và Địa lí lớp 6), giáo viên thiết kế chuỗi 4 nhiệm vụ đánh giá có tích hợp công nghệ số như sau:",
    "tasks": [
      "Giữa tiết học, giáo viên cho học sinh làm bài trắc nghiệm ngắn 5 câu trên Quizizz để nắm ngay tỉ lệ câu sai về điều kiện tự nhiên của Ai Cập và Lưỡng Hà, từ đó dừng lại giảng sâu hơn phần còn nhầm lẫn.",
      "Học sinh tự xây dựng sơ đồ tư duy so sánh thành tựu văn minh trên Padlet, đối chiếu với bộ tiêu chí do giáo viên cùng lớp thống nhất, rồi tự viết 3 dòng phản tư: *\"Điều em làm rõ – Điều em còn mơ hồ – Cách em tự bổ sung ở nhà\"*.",
      "Cuối chủ đề, học sinh làm bài kiểm tra viết 45 phút trên hệ thống LMS (có bật chế độ khóa tab trình duyệt) để giáo viên tổng hợp điểm kiểm tra định kì giữa học kì I.",
      "Khi thiết kế kế hoạch đánh giá cả học kì, giáo viên dành tỉ trọng thời gian và hoạt động lớn nhất cho các bài kiểm tra tổng kết lấy điểm (Nhiệm vụ 3), còn các hoạt động tự phản tư (Nhiệm vụ 2) chỉ làm mang tính tượng trưng một lần duy nhất vào cuối năm."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thể hiện triết lí Đánh giá vì học tập kết hợp xu hướng tích hợp công nghệ số nhằm thu thập dữ liệu phản hồi tức thời để điều chỉnh giảng dạy.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Giáo viên giữ vai trò chủ đạo sử dụng công cụ số (Quizizz) trong tiến trình dạy học để phát hiện kịp thời chỗ học sinh còn nhầm lẫn và điều chỉnh ngay hoạt động giảng dạy — đây là bản chất của Đánh giá vì học tập."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thể hiện triết lí Đánh giá là học tập vì học sinh giữ vai trò chủ đạo trong việc đối chiếu tiêu chí, tự giám sát và lập kế hoạch tự điều chỉnh việc học.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Trong Đánh giá là học tập, học sinh tham gia xác định tiêu chí, tự đánh giá sản phẩm và thực hành siêu nhận thức (tự nhận diện điều đã rõ, điều còn mơ hồ và cách tự bổ sung), không nhằm mục đích lấy điểm vào học bạ."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách phân bổ tỉ trọng ở Nhiệm vụ 4 phản ánh đúng mô hình đổi mới vận dụng các triết lí đánh giá hiện đại, trong đó Đánh giá kết quả học tập luôn phải chiếm nền tảng rộng nhất.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'Đánh giá kết quả học tập luôn phải chiếm nền tảng rộng nhất' trái ngược với mô hình đánh giá hiện đại (kim tự tháp đảo ngược): ở mô hình truyền thống, Đánh giá kết quả học tập mới ở đáy lớn nhất; còn ở mô hình đánh giá mới, Đánh giá là học tập và Đánh giá vì học tập được mở rộng làm nền tảng, còn đánh giá kết quả học tập thu hẹp ở đỉnh.",
        "correction": "Trong mô hình đổi mới triết lí đánh giá hiện đại, Đánh giá là học tập và Đánh giá vì học tập được mở rộng làm nền tảng, còn Đánh giá kết quả học tập thu hẹp ở đỉnh.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhiệm vụ 3 thuộc triết lí Đánh giá kết quả học tập, đồng thời việc khóa tab trình duyệt trên hệ thống LMS đáp ứng yêu cầu kĩ thuật phòng ngừa gian lận khi tiến hành đánh giá trực tuyến.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bài kiểm tra 45 phút cuối chủ đề để tổng hợp điểm định kì mang bản chất đánh giá tổng kết; khi tổ chức kiểm tra trên LMS, việc kiểm tra đường truyền và chặn tab tìm kiếm là lưu ý kĩ thuật cần thiết để bảo đảm tính công bằng, trung thực."
      }
   ],
    "takeaway": "Vận dụng hài hòa ba triết lí đánh giá vì học tập, đánh giá là học tập và đánh giá kết quả học tập trong cùng một chủ đề giúp phản hồi kịp thời quá trình học, bồi dưỡng tự điều chỉnh và xác nhận chuẩn đầu ra.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Nói và nghe: Thuyết trình, phản biện về một vấn đề xã hội** (Ngữ văn lớp 10), giáo viên triển khai 4 nhiệm vụ đánh giá sau:",
    "tasks": [
      "Trước buổi thuyết trình, giáo viên cho học sinh đọc một bài nói mẫu và cùng thảo luận để làm rõ 4 tiêu chí trong Rubric: lập luận, dẫn chứng thực tế, phong thái diễn đạt và tương tác phản biện.",
      "Sau mỗi lượt thuyết trình nhóm, một nhóm bạn sử dụng Rubric để đưa ra 2 điểm thuyết phục và 1 câu hỏi phản biện; nhóm trình bày ghi lại góp ý để chỉnh sửa đề cương bài nói.",
      "Trong phần nhận xét của mình, giáo viên phê bình một học sinh nói còn ngập ngừng trước lớp: *\"Em vốn nhút nhát, không có năng khiếu hùng biện nên phần trình bày này rất kém\"*, mà không chỉ ra cách điều chỉnh cấu trúc ý hay luyện tập giọng nói.",
      "Có đồng nghiệp góp ý rằng để tiết kiệm thời gian chấm bài thuyết trình phản biện, giáo viên nên thay thế phương pháp quan sát kết hợp Rubric bằng phương pháp hỏi – đáp nhanh 2 câu lí thuyết về bố cục bài văn nghị luận."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhận xét của giáo viên ở Nhiệm vụ 3 là phản hồi hiệu quả theo xu hướng đổi mới vì đã chỉ thẳng hạn chế của học sinh ngay lập tức trước tập thể lớp.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'là phản hồi hiệu quả theo xu hướng đổi mới' sai hoàn toàn bản chất phản hồi sư phạm: phản hồi hiệu quả phải tập trung vào nhiệm vụ và hướng dẫn cách cải thiện, tuyệt đối tránh công kích nhân cách hay quy kết năng lực bẩm sinh ('vốn nhút nhát, không có năng khiếu') vì dễ làm tổn thương và triệt tiêu động lực học tập.",
        "correction": "Nhận xét quy kết năng khiếu bẩm sinh (\"vốn nhút nhát, không có năng khiếu\") không phải là phản hồi hiệu quả; phản hồi sư phạm cần tập trung vào nhiệm vụ và chỉ rõ cách cải thiện.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Góp ý của đồng nghiệp ở Nhiệm vụ 4 là giải pháp thay thế tương đương về giá trị đo lường vì phương pháp hỏi – đáp cũng đánh giá được khả năng diễn đạt nói của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'là giải pháp thay thế tương đương về giá trị đo lường' là bẫy hợp lí bề mặt: hỏi – đáp nhanh 2 câu lí thuyết về bố cục chỉ kiểm tra kiến thức ghi nhớ rời rạc, không thể đo lường năng lực thuyết trình hoàn chỉnh và tương tác phản biện về vấn đề xã hội như phương pháp quan sát/đánh giá sản phẩm nói kết hợp Rubric.",
        "correction": "Hỏi – đáp nhanh 2 câu lí thuyết về bố cục chỉ đo trí nhớ rời rạc, không tương đương về giá trị đo lường với quan sát/đánh giá sản phẩm nói kết hợp Rubric để đo năng lực thuyết trình phản biện.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Chuỗi Nhiệm vụ 1 và Nhiệm vụ 2 thể hiện xu hướng chuyển đổi vai trò của giáo viên từ người chấm điểm một chiều sang người hướng dẫn, tổ chức cho học sinh tích cực tham gia tự đánh giá và đánh giá đồng đẳng.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Giáo viên hướng dẫn học sinh hiểu rõ tiêu chí Rubric từ bài mẫu (Nhiệm vụ 1) và tổ chức phản hồi đồng đẳng mang tính xây dựng để nhóm tự chỉnh sửa sản phẩm (Nhiệm vụ 2), thể hiện rõ xu hướng chuyển đổi vai trò giáo viên và tăng cường phản hồi."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc nhóm trình bày ghi lại góp ý từ Nhiệm vụ 2 để chỉnh sửa đề cương bài nói thể hiện đúng tinh thần của phản hồi mang tính xây dựng: giúp học sinh biết sử dụng phản hồi để tự điều chỉnh và nâng cao năng lực.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Phản hồi chỉ thực sự phát huy giá trị khi cụ thể, mang tính chỉ dẫn và học sinh được tạo cơ hội phân tích, sử dụng phản hồi đó để cải thiện sản phẩm học tập của mình."
      }
   ],
    "takeaway": "Chuyển dịch sang đánh giá vì học tập và đánh giá là học tập trong hoạt động nói – nghe đòi hỏi tiêu chí công khai (Rubric) để học sinh tự đánh giá và phản biện đồng đẳng có căn cứ.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Quản lí tiền và chi tiêu hợp lí** (Giáo dục công dân lớp 7), giáo viên thiết kế nhiệm vụ đánh giá theo mô hình GRASPS và theo dõi phẩm chất *Trách nhiệm, Trung thực* qua 4 nhiệm vụ sau:",
    "tasks": [
      "Giao tình huống: học sinh đóng vai *thủ quỹ câu lạc bộ thiện nguyện của lớp* (Role), lập *bản kế hoạch dự trù thu – chi* (Product) cho ngân sách 1.500.000 đồng với các khoản phát sinh bất ngờ (Situation) để trình bày trước *Ban đại diện cha mẹ học sinh và giáo viên chủ nhiệm* (Audience) nhằm sử dụng quỹ minh bạch, hiệu quả (Goal) dựa trên *Rubric 4 tiêu chí đã công bố* (Standards).",
      "Trong suốt học kì, giáo viên ghi chép ngắn gọn vào sổ theo dõi các sự kiện điển hình về hành vi thực tế của học sinh khi thực hiện nhiệm vụ trực nhật, giữ lời hứa và minh bạch sổ sách quỹ lớp.",
      "Để đánh giá nhanh phẩm chất *Trung thực* của cả lớp trong 15 phút, giáo viên dự định phát bài kiểm tra trắc nghiệm gồm 10 câu hỏi định nghĩa thế nào là trung thực và yêu cầu học sinh cam kết bằng lời viết sẽ luôn trung thực.",
      "Khi một học sinh một lần duy nhất quên ghi hóa đơn mua phấn viết bảng 15.000 đồng, giáo viên lập tức kết luận học sinh này đạt mức Chưa đạt về phẩm chất *Trung thực* cho cả học kì."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 mới chỉ là đánh giá kiến thức, kĩ năng truyền thống vì sản phẩm đầu ra là bản kế hoạch dự trù thu – chi viết trên giấy thay vì hoạt động mua bán ngoài đời thực.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'mới chỉ là đánh giá kiến thức, kĩ năng truyền thống' không chính xác vì Nhiệm vụ 1 hội tụ đầy đủ 6 yếu tố của mô hình GRASPS (Goal, Role, Audience, Situation, Product, Standards), đặt học sinh vào bối cảnh thực tế có ràng buộc và đối tượng tiếp nhận thật — đây là nhiệm vụ đánh giá thực nhằm đo năng lực giải quyết vấn đề.",
        "correction": "Nhiệm vụ 1 hội tụ đầy đủ 6 yếu tố của mô hình GRASPS gắn với bối cảnh thực tế có ràng buộc và đối tượng tiếp nhận thật nên là nhiệm vụ đánh giá thực nhằm đo năng lực giải quyết vấn đề.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 vận dụng đúng đặc trưng đánh giá phẩm chất thông qua công cụ ghi chép các sự kiện thường nhật vì tập trung thu thập chỉ báo hành vi quan sát được trong nhiều bối cảnh theo thời gian.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá phẩm chất dựa trên chỉ báo hành vi quan sát được và mang tính dài hạn qua nhiều thời điểm, bối cảnh; sổ ghi chép các sự kiện thường nhật là công cụ rất phù hợp để lưu giữ minh chứng khách quan."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất ở Nhiệm vụ 3 là phương án đo lường chính xác phẩm chất Trung thực vì kết hợp được cả nhận thức khái niệm lẫn lời cam kết tự giác của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'đo lường chính xác phẩm chất Trung thực' sai bản chất đánh giá phẩm chất: phẩm chất được hình thành qua rèn luyện và thể hiện ở thái độ, hành vi ứng xử thực tế chứ không đo qua việc ghi nhớ định nghĩa hay lời phát biểu/cam kết suông của học sinh.",
        "correction": "Phẩm chất Trung thực được thể hiện qua thái độ và hành vi ứng xử thực tế qua thời gian, không thể đo lường chính xác bằng câu hỏi định nghĩa hay lời cam kết suông trên giấy.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Kết luận của giáo viên ở Nhiệm vụ 4 là hợp lí và nghiêm khắc vì đã sử dụng trực tiếp hành vi quan sát được làm minh chứng đánh giá phẩm chất Trung thực.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'là hợp lí và nghiêm khắc' không chính xác vì đánh giá phẩm chất mang tính dài hạn: một biểu hiện đơn lẻ (quên ghi hóa đơn một lần) chưa đủ căn cứ để kết luận phẩm chất cả học kì; giáo viên cần xác minh nguyên nhân và theo dõi tính lặp lại, ổn định của hành vi qua nhiều thời điểm.",
        "correction": "Đánh giá phẩm chất mang tính dài hạn; một biểu hiện đơn lẻ (một lần quên ghi hóa đơn) chưa đủ căn cứ kết luận phẩm chất cả học kì mà cần xác minh nguyên nhân và theo dõi tính lặp lại của hành vi.",
        "misconceptionTag": "threshold-error"
      }
   ],
    "takeaway": "Đánh giá năng lực và phẩm chất phải gắn bối cảnh thực tiễn (GRASPS), thu thập minh chứng đa nguồn – đa thời điểm qua chỉ báo hành vi thay vì chỉ kiểm tra ghi nhớ lí thuyết.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Tách chất ra khỏi hỗn hợp** (Khoa học tự nhiên lớp 6), giáo viên muốn đánh giá năng lực *Tìm hiểu tự nhiên* và năng lực *Giải quyết vấn đề* thông qua tình huống xử lí nước đục sau mưa lũ bằng 4 nhiệm vụ sau:",
    "tasks": [
      "Học sinh làm việc nhóm thiết kế và lắp ráp mô hình lọc nước đơn giản từ chai nhựa, cát, sỏi, than hoạt tính, bông gòn để làm trong mẫu nước bùn lấy từ ao trường.",
      "Trong lúc các nhóm tiến hành lọc nước, giáo viên sử dụng Rubric đường phát triển năng lực gồm 4 bậc (Mức 1: Làm theo hướng dẫn từng bước; Mức 2: Tự lắp đúng thứ tự vật liệu; Mức 3: Giải thích được vai trò từng lớp lọc và điều chỉnh khi nước chảy chậm; Mức 4: Tối ưu hóa mô hình và đề xuất lưu ý an toàn nước uống sau lọc).",
      "Sau khi đánh dấu nhóm 2 đạt Mức 2, giáo viên ghi chú cụ thể: *\"Nhóm đã xếp đúng thứ tự lớp lọc; hãy thử thay đổi độ dày lớp cát mịn và giải thích nguyên nhân tốc độ lọc thay đổi để tiến lên Mức 3\"*.",
      "Khi giải thích với phụ huynh, giáo viên cho rằng điểm khác biệt duy nhất giữa đánh giá năng lực và đánh giá kiến thức, kĩ năng là bài đánh giá năng lực phải có số lượng câu hỏi nhiều hơn để phủ hết kiến thức sách giáo khoa."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 đáp ứng đồng thời nguyên tắc đánh giá gắn với bối cảnh xã hội/cộng đồng và nguyên tắc đánh giá thực vì yêu cầu học sinh vận dụng kiến thức tách chất để xử lí vấn đề nước đục ngoài đời sống.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tình huống xử lí nước đục sau mưa lũ thuộc bối cảnh xã hội/cộng đồng; việc tự thiết kế, lắp ráp mô hình lọc nước chuyển từ 'biết' sang 'làm', phản ánh đúng nguyên tắc đánh giá gắn với bối cảnh và đánh giá thực."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Giải thích của giáo viên với phụ huynh ở Nhiệm vụ 4 là chính xác vì trong đánh giá năng lực, kết quả của người học phụ thuộc chủ yếu vào số lượng câu hỏi kiến thức đã hoàn thành.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'phụ thuộc chủ yếu vào số lượng câu hỏi kiến thức đã hoàn thành' là đặc trưng của đánh giá kiến thức, kĩ năng; trái lại, trong đánh giá năng lực, kết quả người học phụ thuộc vào độ khó của nhiệm vụ/bài tập đã hoàn thành theo các mức độ phát triển năng lực.",
        "correction": "Trong đánh giá năng lực, kết quả người học phụ thuộc vào độ khó và chất lượng giải quyết nhiệm vụ theo các mức độ phát triển năng lực, không phụ thuộc chủ yếu vào số lượng câu hỏi kiến thức.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc sử dụng Rubric 4 bậc ở Nhiệm vụ 2 kết hợp lời chỉ dẫn cụ thể ở Nhiệm vụ 3 thể hiện đúng nguyên tắc đánh giá theo đường phát triển năng lực, giúp xác định vị trí hiện tại của học sinh và định hướng bước tiến trong vùng phát triển gần (ZPD).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Năng lực là một quá trình phát triển liên tục; Rubric đường phát triển xác định học sinh đang ở bậc nào (Mức 2) và phản hồi chỉ dẫn rõ cần làm gì để lên bậc tiếp theo (Mức 3), thể hiện trọn vẹn nguyên tắc đánh giá theo đường phát triển năng lực."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để thu thập minh chứng cho Mức 1 đến Mức 4 ở Nhiệm vụ 2, giáo viên cần kết hợp phương pháp quan sát quá trình thao tác, đánh giá qua sản phẩm (mô hình và độ trong của nước) và hỏi – đáp để kiểm chứng khả năng giải thích khoa học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Các mức độ năng lực trong Nhiệm vụ 2 bao gồm cả thao tác lắp ráp (cần quan sát), kết quả lọc (đánh giá qua sản phẩm) và giải thích, đề xuất tối ưu (cần hỏi – đáp hoặc báo cáo), đòi hỏi phối hợp đa dạng phương pháp đánh giá."
      }
   ],
    "takeaway": "Đánh giá năng lực tìm hiểu tự nhiên cần đặt học sinh vào nhiệm vụ thực hành có bối cảnh xác thực và theo dõi mức độ biểu hiện theo đường phát triển năng lực.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi lập kế hoạch và triển khai quy trình 8 bước đánh giá cho chủ đề **Giải bài toán có đến hai bước tính** (Toán lớp 3), một giáo viên trẻ thực hiện 4 bước công việc sau:",
    "tasks": [
      "**Bước xác định mục tiêu:** Giáo viên ghi mục tiêu đánh giá trong kế hoạch là: *\"Học sinh hiểu bài và nắm chắc cách giải toán có lời văn\"* mà không xác định hành vi quan sát được hay mốc thời gian cụ thể.",
      "**Bước tiến hành đánh giá vấn đáp:** Khi hỏi nhanh học sinh tìm bước tính thứ nhất trên lớp, giáo viên vừa đọc xong câu hỏi đã gọi ngay em ngồi bàn đầu trả lời; thấy em chần chừ 2 giây, giáo viên lập tức ngắt lời và chuyển sang em khác.",
      "**Bước phân tích và xử lí kết quả:** Sau bài luyện tập viết, giáo viên thống kê lỗi sai phổ biến (nhiều em xác định nhầm phép tính ở bước 2), chia tạm thời lớp thành 3 nhóm theo mức độ đạt mục tiêu để tổ chức hỗ trợ phân hóa, đồng thời giữ kín kết quả cá nhân của học sinh.",
      "**Bước sử dụng kết quả để điều chỉnh:** Cho rằng quy trình đánh giá đã kết thúc ngay sau khi trả bài và ghi nhận xét, giáo viên chuyển thẳng sang dạy chủ đề mới mà không rà soát lại độ rõ ràng của đề bài hay điều chỉnh kế hoạch tiết ôn tập."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cách viết mục tiêu đánh giá ở Nhiệm vụ 1 đã đáp ứng đầy đủ các tiêu chí của khung SMART vì ngắn gọn, bao quát được toàn bộ yêu cầu của chủ đề.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'đã đáp ứng đầy đủ các tiêu chí của khung SMART' không chính xác vì các động từ chung chung như 'hiểu bài', 'nắm chắc' không cụ thể (Specific), không đo lường được bằng hành vi quan sát (Measurable) và thiếu giới hạn thời gian (Time-bound).",
        "correction": "Cách viết mục tiêu bằng các động từ chung chung như \"hiểu bài\", \"nắm chắc\" không đáp ứng khung SMART vì thiếu tính cụ thể, không đo lường được bằng hành vi quan sát và thiếu mốc thời gian.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thao tác đặt câu hỏi của giáo viên ở Nhiệm vụ 2 là kĩ thuật vấn đáp hiệu quả giúp duy trì nhịp độ tiết học khẩn trương và tránh lãng phí thời gian trên lớp.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'là kĩ thuật vấn đáp hiệu quả' không chính xác vì khi tiến hành đánh giá vấn đáp, giáo viên cần áp dụng kĩ thuật 'Thời gian chờ' ít nhất 3–5 giây sau khi đặt câu hỏi để học sinh kịp xử lí thông tin và tránh cắt lời đột ngột gây áp lực tâm lí.",
        "correction": "Khi vấn đáp, giáo viên cần giữ thời gian chờ ít nhất 3–5 giây để học sinh kịp xử lí thông tin và tránh ngắt lời đột ngột gây áp lực tâm lí.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc phân nhóm học sinh theo mức độ đạt mục tiêu kèm bảo mật kết quả cá nhân ở Nhiệm vụ 3 là đúng tinh thần bước Phân tích và xử lí kết quả, miễn là không dán nhãn cố định năng lực học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Trong bước 6 (Phân tích và xử lí kết quả), giáo viên thống kê lỗi phổ biến, bảo mật thông tin cá nhân và phân nhóm tạm thời theo nhu cầu hỗ trợ ở nội dung cụ thể (không dán nhãn cố định) để chuẩn bị cho bước phản hồi và dạy học phân hóa."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Quyết định ở Nhiệm vụ 4 là hợp lí vì bước Sử dụng kết quả đánh giá để điều chỉnh hoạt động dạy học chỉ bắt buộc áp dụng đối với các kì kiểm tra định kì cuối năm học.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'chỉ bắt buộc áp dụng đối với các kì kiểm tra định kì cuối năm học' là sai: quy trình đánh giá 8 bước là một vòng lặp cải tiến liên tục, trong đó bước 8 (sử dụng kết quả để điều chỉnh phương pháp, tiến độ, cá biệt hóa dạy học và cải tiến công cụ đánh giá) là khâu tất yếu ngay trong quá trình dạy học các chủ đề.",
        "correction": "Bước 8 (sử dụng kết quả đánh giá để điều chỉnh dạy học) là khâu tất yếu trong mọi chu trình đánh giá, đặc biệt ngay trong quá trình dạy học từng chủ đề, không chỉ ở kì kiểm tra cuối năm.",
        "misconceptionTag": "timing-error"
      }
   ],
    "takeaway": "Quy trình 8 bước đánh giá vận hành theo logic thiết kế ngược: mục tiêu SMART định hướng công cụ – triển khai – xử lí kết quả – phản hồi và điều chỉnh dạy học.",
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
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Tỉ số phần trăm và giải toán có lời văn** (Toán 5), giáo viên triển khai chuỗi 4 nhiệm vụ đánh giá:",
    "tasks": [
      "đầu tiết học đầu tiên, giáo viên phát phiếu bài tập ngắn 3 câu để chẩn đoán kiến thức nền về phân số thập phân nhằm điều chỉnh tiến độ bài giảng.",
      "trong tiết luyện tập, học sinh tự đối chiếu bài giải của mình với tiêu chí mẫu rồi đổi vở nhận xét chéo theo cặp để bạn sửa ngay lỗi sai phép tính.",
      "cuối tiết luyện tập, giáo viên thu vở, nhận xét công khai trước lớp rằng học sinh Nam tính toán chậm và kém xa bạn Lan cùng bàn để thúc đẩy em cố gắng.",
      "cuối học kì I, nhà trường tổ chức bài kiểm tra viết 40 phút trên diện rộng nhằm xác nhận mức độ hoàn thành yêu cầu cần đạt của chương trình và phục vụ tổng kết học kì."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 và Nhiệm vụ 2 đều thuộc hình thức đánh giá thường xuyên vì diễn ra ngay trong tiến trình dạy học nhằm cung cấp phản hồi kịp thời để điều chỉnh hoạt động dạy và học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá thường xuyên (đánh giá quá trình) diễn ra liên tục trong quá trình dạy học (đầu bài, trong bài, luyện tập) nhằm chẩn đoán, cung cấp thông tin phản hồi kịp thời để giáo viên điều chỉnh cách dạy và học sinh điều chỉnh cách học."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc học sinh tự đối chiếu tiêu chí và nhận xét chéo ở Nhiệm vụ 2 không được coi là đánh giá thường xuyên vì đánh giá thường xuyên chỉ do giáo viên trực tiếp đứng lớp thực hiện.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'chỉ do giáo viên trực tiếp đứng lớp thực hiện' sai vì đánh giá thường xuyên có sự tham gia đa chiều của nhiều chủ thể: giáo viên, học sinh tự đánh giá, bạn học (đánh giá đồng đẳng), cha mẹ học sinh và cộng đồng; hoạt động tự đánh giá ở Nhiệm vụ 2 còn thể hiện triết lí đánh giá là học tập (Chương 1).",
        "correction": "Đánh giá thường xuyên có sự tham gia đa chiều của nhiều chủ thể (giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng, cha mẹ học sinh), không chỉ do giáo viên thực hiện.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách phản hồi của giáo viên ở Nhiệm vụ 3 vi phạm nguyên tắc của đánh giá thường xuyên vì so sánh trực tiếp học sinh này với học sinh khác và đưa ra nhận xét tiêu cực công khai.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Nguyên tắc của đánh giá thường xuyên yêu cầu không so sánh học sinh này với học sinh khác, hạn chế nhận xét tiêu cực công khai và tránh trừng phạt, chê bai để bảo vệ tâm lí và duy trì động lực tiến bộ của từng em."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhiệm vụ 4 thuộc hình thức đánh giá định kì, do đó mục đích trọng tâm của nhiệm vụ này là cung cấp phản hồi tức thời trong từng tiết học để điều chỉnh ngay phương pháp giảng dạy của giáo viên.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Vế sau 'mục đích trọng tâm của nhiệm vụ này là cung cấp phản hồi tức thời trong từng tiết học để điều chỉnh ngay phương pháp giảng dạy' sai vì đó là mục đích của đánh giá thường xuyên; đánh giá định kì (tổng kết) tập trung xác nhận mức độ hoàn thành yêu cầu cần đạt sau một giai đoạn học tập, xếp loại và phục vụ quyết định quản lí giáo dục.",
        "correction": "Mục đích trọng tâm của đánh giá định kì (Nhiệm vụ 4) là xác nhận mức độ hoàn thành yêu cầu cần đạt sau một giai đoạn học tập và phục vụ tổng kết, còn phản hồi tức thời trong từng tiết học là trọng tâm của đánh giá thường xuyên.",
        "misconceptionTag": "concept-confusion"
      }
   ],
    "takeaway": "Đánh giá thường xuyên diễn ra liên tục trong tiến trình học nhằm phản hồi và điều chỉnh kịp thời, còn đánh giá định kì xác nhận mức độ đạt yêu cầu cần đạt sau một giai đoạn.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong môn **Tin học 10** chủ đề **Thiết kế trang web tĩnh giới thiệu văn hoá vùng miền**, giáo viên tổ chức 4 nhiệm vụ đánh giá:",
    "tasks": [
      "đầu tiết 2, giáo viên cho cả lớp trả lời 5 câu trắc nghiệm nhanh trên hệ thống trực tuyến về cấu trúc thẻ HTML để phát hiện lỗ hổng kiến thức và giảng bổ sung ngay.",
      "trong tiết thực hành nhóm, giáo viên dùng bảng kiểm theo dõi 4 chỉ báo hợp tác và góp ý trực tiếp giúp các nhóm điều chỉnh phân công.",
      "vào tuần giữa học kì, giáo viên tổ chức bài thực hành tạo một trang web giới thiệu bản thân trên máy tính (45 phút), chấm theo phiếu đánh giá theo tiêu chí (Rubric) đã công bố từ đầu tháng để lấy 01 đầu điểm đánh giá giữa kì.",
      "cuối học kì, mỗi nhóm nộp dự án trang web hoàn chỉnh làm sản phẩm đánh giá cuối kì theo thang tiêu chí thống nhất của tổ chuyên môn."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 3 và Nhiệm vụ 4 không hợp lệ để làm đánh giá định kì vì đánh giá định kì bắt buộc chỉ được thực hiện bằng phương pháp kiểm tra viết trên giấy.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'bắt buộc chỉ được thực hiện bằng phương pháp kiểm tra viết trên giấy' sai vì đánh giá định kì có thể sử dụng đa dạng phương pháp và công cụ như kiểm tra viết trên giấy hoặc trên máy tính, bài thực hành, sản phẩm học tập (dự án học tập) và hồ sơ học tập.",
        "correction": "Đánh giá định kì có thể thực hiện bằng nhiều phương pháp và hình thức đa dạng như kiểm tra trên giấy, trên máy tính, bài thực hành và dự án học tập, không bắt buộc chỉ kiểm tra viết trên giấy.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc công bố trước Rubric ở Nhiệm vụ 3 và áp dụng thang tiêu chí thống nhất của tổ chuyên môn ở Nhiệm vụ 4 bảo đảm nguyên tắc minh bạch và khách quan trong đánh giá định kì.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Công bố rõ yêu cầu, tiêu chí đánh giá từ trước bảo đảm tính minh bạch, còn việc chấm theo Rubric và thang tiêu chí thống nhất giúp hạn chế cảm tính, bảo đảm tính khách quan và nhất quán trong đánh giá định kì."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Chuỗi 4 nhiệm vụ thể hiện đúng mối quan hệ bổ sung giữa đánh giá thường xuyên và đánh giá định kì: Nhiệm vụ 1 và Nhiệm vụ 2 hỗ trợ tiến bộ trong quá trình học, tạo nền tảng để xác nhận kết quả ở Nhiệm vụ 3 và Nhiệm vụ 4.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đánh giá thường xuyên (Nhiệm vụ 1, 2) và đánh giá định kì (Nhiệm vụ 3, 4) không tách biệt mà bổ sung cho nhau trong một chu trình liên tục: đánh giá quá trình phản hồi, điều chỉnh kịp thời để nâng cao thành quả được xác nhận ở đánh giá định kì."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Bảng kiểm ở Nhiệm vụ 2 là một hình thức đánh giá thường xuyên, còn bài thực hành trên máy tính ở Nhiệm vụ 3 là một công cụ đánh giá thường xuyên.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'Bảng kiểm... là một hình thức' và 'bài thực hành... là một công cụ đánh giá thường xuyên' đều sai: bảng kiểm là công cụ (không phải hình thức) dùng trong phương pháp quan sát của đánh giá thường xuyên, còn bài thực hành ở Nhiệm vụ 3 thuộc hình thức đánh giá định kì (giữa học kì).",
        "correction": "Bảng kiểm ở Nhiệm vụ 2 là công cụ đánh giá (thuộc phương pháp quan sát trong đánh giá thường xuyên), còn bài thực hành trên máy tính ở Nhiệm vụ 3 thuộc hình thức đánh giá định kì giữa học kì.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Kết hợp linh hoạt ĐGTX và ĐGĐK trong dự án Tin học giúp theo dõi tiến trình hình thành sản phẩm, phân biệt rõ vai trò phản hồi quá trình với tổng kết kết quả.",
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
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Tại một trường Tiểu học, giáo viên chủ nhiệm lớp 4 triển khai đánh giá học sinh theo **Thông tư số 27/2020/TT-BGDĐT** thông qua 4 hoạt động:",
    "tasks": [
      "trong các tiết Toán và Tiếng Việt, giáo viên linh hoạt dùng quan sát, vấn đáp, kiểm tra viết và đánh giá qua sản phẩm, hồ sơ học tập để nhận xét, giúp đỡ kịp thời từng học sinh.",
      "trong giờ sinh hoạt lớp, giáo viên tổ chức cho học sinh tự nhận xét và nhận xét bạn, nhóm bạn về các biểu hiện của phẩm chất chăm chỉ, trung thực, đồng thời trao đổi định kì với cha mẹ học sinh để phối hợp động viên các em.",
      "vào giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học, giáo viên chủ nhiệm phối hợp với các giáo viên dạy cùng lớp tổng hợp nhận xét về sự hình thành và phát triển từng phẩm chất chủ yếu, năng lực cốt lõi.",
      "đến cuối năm học, để thống nhất với cấp THCS, giáo viên đề xuất xếp loại phẩm chất và năng lực của học sinh lớp 4 theo 4 mức: Tốt, Khá, Đạt, Chưa đạt."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Các phương pháp đánh giá thường xuyên mà giáo viên vận dụng ở Nhiệm vụ 1 phù hợp với quy định của Thông tư số 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 27/2020/TT-BGDĐT quy định các phương pháp đánh giá thường xuyên ở cấp tiểu học gồm: phương pháp quan sát; phương pháp đánh giá qua hồ sơ học tập, các sản phẩm, hoạt động của học sinh; phương pháp vấn đáp; phương pháp kiểm tra viết."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc tổ chức cho học sinh tự nhận xét, nhận xét bạn và phối hợp với cha mẹ học sinh ở Nhiệm vụ 2 thể hiện đúng tinh thần đánh giá vì học tập (đánh giá vì sự tiến bộ của người học) theo Thông tư số 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Theo Thông tư 27/2020/TT-BGDĐT, học sinh được tự nhận xét và tham gia nhận xét bạn, nhóm bạn về biểu hiện phẩm chất, năng lực để hoàn thiện bản thân; cha mẹ học sinh trao đổi, phối hợp với giáo viên theo dõi, động viên, giúp đỡ học sinh rèn luyện."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Bốn mốc thời điểm ở Nhiệm vụ 3 là chưa đúng quy định vì theo Thông tư số 27/2020/TT-BGDĐT, đánh giá định kì về phẩm chất và năng lực chỉ thực hiện hai lần vào cuối học kì I và cuối năm học.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'chỉ thực hiện hai lần vào cuối học kì I và cuối năm học' sai vì theo Thông tư 27/2020/TT-BGDĐT, đánh giá định kì về sự hình thành và phát triển phẩm chất, năng lực được thực hiện ở đủ 4 thời điểm: giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học.",
        "correction": "Theo Thông tư 27/2020/TT-BGDĐT, đánh giá định kì về sự hình thành và phát triển phẩm chất, năng lực học sinh tiểu học được thực hiện ở 4 thời điểm: giữa học kì I, cuối học kì I, giữa học kì II và cuối năm học.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 là đúng quy định hiện hành nhằm bảo đảm tính liên thông giữa cấp tiểu học và cấp trung học cơ sở.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'đúng quy định hiện hành' sai vì theo Thông tư 27/2020/TT-BGDĐT, đánh giá định kì về phẩm chất, năng lực học sinh tiểu học chỉ gồm 3 mức: Tốt, Đạt, Cần cố gắng; thang 4 mức (Tốt, Khá, Đạt, Chưa đạt) là quy định đánh giá kết quả rèn luyện của học sinh trung học theo Thông tư 22/2021/TT-BGDĐT.",
        "correction": "Theo Thông tư 27/2020/TT-BGDĐT, đánh giá định kì về phẩm chất, năng lực học sinh tiểu học chỉ gồm 3 mức (Tốt, Đạt, Cần cố gắng); thang 4 mức thuộc Thông tư 22/2021/TT-BGDĐT ở cấp trung học.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Thông tư 27/2020/TT-BGDĐT quy định đánh giá học sinh Tiểu học bằng nhận xét kết hợp điểm số có phân hóa theo lớp và môn học, coi trọng sự tiến bộ và không tạo áp lực điểm số.",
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
    "difficulty": 2,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Đầu năm học mới ở một trường THPT, tổ chuyên môn xây dựng kế hoạch đánh giá học sinh lớp 11 theo **Thông tư số 22/2021/TT-BGDĐT** gồm 4 nội dung dự kiến:",
    "tasks": [
      "trong đánh giá thường xuyên môn Vật lí, giáo viên kết hợp hỏi – đáp, thí nghiệm, thuyết trình và sản phẩm học tập, dùng hình thức nói hoặc viết để nhận xét sự tiến bộ, ưu điểm nổi bật và hạn chế chủ yếu của học sinh.",
      "trong mỗi học kì, môn Vật lí tổ chức 01 lần đánh giá giữa kì và 01 lần đánh giá cuối kì, kết hợp nhận xét với điểm số theo thang điểm 10.",
      "đối với môn Giáo dục thể chất và Hoạt động trải nghiệm, hướng nghiệp, nhà trường đánh giá kết quả học tập bằng nhận xét theo hai mức Đạt và Chưa đạt.",
      "đối với Cụm chuyên đề học tập Vật lí, tổ chuyên môn dự kiến tổ chức thêm 01 bài kiểm tra giữa kì và 01 bài kiểm tra cuối kì riêng để lấy điểm đánh giá định kì."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Nhiệm vụ 1, việc giáo viên dùng nhận xét bằng lời nói hoặc viết trong đánh giá thường xuyên là không cần thiết đối với môn Vật lí vì đây là môn học đánh giá bằng điểm số.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'không cần thiết đối với môn Vật lí vì đây là môn học đánh giá bằng điểm số' sai vì theo Thông tư 22/2021/TT-BGDĐT, các môn như Vật lí được đánh giá bằng nhận xét kết hợp điểm số, và trong đánh giá thường xuyên giáo viên dùng hình thức nói hoặc viết để nhận xét việc thực hiện nhiệm vụ, sự tiến bộ, ưu điểm và hạn chế của học sinh.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, môn Vật lí được đánh giá bằng nhận xét kết hợp điểm số; trong đánh giá thường xuyên giáo viên vẫn sử dụng nhận xét bằng lời nói hoặc viết để chỉ rõ tiến bộ, ưu điểm và hạn chế của học sinh.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách quy định số lần đánh giá định kì và hình thức thể hiện kết quả ở Nhiệm vụ 2 và Nhiệm vụ 3 đều phù hợp với Thông tư số 22/2021/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Theo Thông tư 22/2021/TT-BGDĐT, mỗi học kì mỗi môn có 01 lần (hoặc 01 điểm) đánh giá giữa kì và 01 lần (hoặc 01 điểm) đánh giá cuối kì; các môn như Giáo dục thể chất, Nghệ thuật, Nội dung giáo dục của địa phương, Hoạt động trải nghiệm, hướng nghiệp đánh giá bằng nhận xét theo 2 mức (Đạt, Chưa đạt), các môn còn lại đánh giá bằng nhận xét kết hợp điểm số theo thang điểm 10."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Dự kiến ở Nhiệm vụ 4 là hợp lí vì Cụm chuyên đề học tập là nội dung bắt buộc trong chương trình THPT nên phải có đầy đủ điểm đánh giá giữa kì và cuối kì riêng.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'là hợp lí... phải có đầy đủ điểm đánh giá giữa kì và cuối kì riêng' sai vì Thông tư 22/2021/TT-BGDĐT quy định rõ đánh giá định kì không thực hiện đối với cụm chuyên đề học tập.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, không thực hiện đánh giá định kì đối với Cụm chuyên đề học tập.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Bên cạnh đánh giá kết quả học tập môn học ở 4 nhiệm vụ trên, việc đánh giá kết quả rèn luyện của học sinh lớp 11 trong từng học kì và cả năm theo Thông tư số 22/2021/TT-BGDĐT được thực hiện theo 4 mức (Tốt, Khá, Đạt, Chưa đạt) dựa trên yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung và năng lực đặc thù.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Theo Thông tư 22/2021/TT-BGDĐT, kết quả rèn luyện trong từng học kì và cả năm học được đánh giá theo 4 mức (Tốt, Khá, Đạt, Chưa đạt), căn cứ vào yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung trong Chương trình tổng thể và năng lực đặc thù trong chương trình môn học (liên hệ khung phẩm chất – năng lực ở Chương 1)."
      }
   ],
    "takeaway": "Thông tư 22/2021/TT-BGDĐT quy định đánh giá học sinh THCS, THPT bằng nhận xét và nhận xét kết hợp điểm số; phân biệt rõ các môn chỉ đánh giá bằng nhận xét với môn có điểm số.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Sử thi và viết văn bản nghị luận xã hội** (Ngữ văn 10), giáo viên tổ chức 4 nhiệm vụ đánh giá:",
    "tasks": [
      "trong 5 phút đầu tiết 1, giáo viên lần lượt gọi 3 học sinh trả lời nhanh các câu hỏi ngắn về đặc trưng không gian, thời gian và nhân vật sử thi để kiểm tra mức độ sẵn sàng tiếp cận bài mới.",
      "trong tiết đọc hiểu, giáo viên đặt hệ thống câu hỏi dẫn dắt theo nhóm giúp học sinh tự rút ra thông điệp nhân văn từ chi tiết nghệ thuật tiêu biểu trong đoạn trích.",
      "kết thúc chủ đề, giáo viên tổ chức bài kiểm tra viết tự luận 45 phút yêu cầu học sinh trình bày quan điểm cá nhân về khát vọng cộng đồng hiện nay, kèm đáp án mở và biểu điểm chi tiết.",
      "khi họp tổ chuyên môn, một đồng nghiệp đề xuất chuyển toàn bộ bài kiểm tra viết tự luận ở Nhiệm vụ 3 sang câu hỏi trắc nghiệm khách quan nhiều lựa chọn để vừa chấm nhanh bằng phần mềm vừa đánh giá sâu hơn khả năng lập luận và sáng tạo ngôn từ của học sinh."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo thời điểm và hình thức tổ chức, Nhiệm vụ 1 thuộc dạng hỏi – đáp đầu giờ theo hình thức cá nhân, còn Nhiệm vụ 2 là hỏi – đáp gợi mở trong bài theo hình thức nhóm.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Nhiệm vụ 1 diễn ra ở đầu tiết học nhằm kiểm tra kiến thức nền với từng cá nhân học sinh (hỏi – đáp đầu giờ, cá nhân); Nhiệm vụ 2 diễn ra khi hình thành kiến thức mới, dùng câu hỏi dẫn dắt nhóm tự rút ra kết luận (hỏi – đáp gợi mở trong bài, hình thức nhóm)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thuộc dạng hỏi – đáp tổng kết vì giáo viên yêu cầu học sinh khái quát hoá toàn bộ kiến thức của cả học kì sau khi kết thúc môn học.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'hỏi – đáp tổng kết... khái quát hoá toàn bộ kiến thức của cả học kì' sai vì Nhiệm vụ 2 diễn ra ngay trong tiết đọc hiểu để dẫn dắt học sinh tự rút ra nhận xét từ chi tiết văn bản, thuộc dạng hỏi – đáp gợi mở (không phải hỏi – đáp tổng kết sau khi học xong trọn vẹn chủ đề/chương).",
        "correction": "Nhiệm vụ 2 diễn ra ngay trong tiết đọc hiểu nhằm dẫn dắt học sinh tự rút ra thông điệp từ chi tiết văn bản nên thuộc dạng hỏi – đáp gợi mở, không phải hỏi – đáp tổng kết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Đề xuất ở Nhiệm vụ 4 có cơ sở khoa học đầy đủ vì trắc nghiệm khách quan vừa cho phép ứng dụng công nghệ thông tin để chấm nhanh, vừa giúp học sinh bộc lộ không hạn chế năng lực diễn đạt và sáng tạo ngôn từ.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Vế sau 'giúp học sinh bộc lộ không hạn chế năng lực diễn đạt và sáng tạo ngôn từ' sai vì trắc nghiệm khách quan tuy chấm nhanh, khách quan và ứng dụng tốt CNTT nhưng lại giới hạn suy nghĩ trong các phương án có sẵn, khó đánh giá khả năng diễn đạt, lập luận và hạn chế đánh giá tính sáng tạo so với tự luận.",
        "correction": "Trắc nghiệm khách quan chấm nhanh và khách quan nhưng giới hạn suy nghĩ trong các phương án có sẵn, khó đánh giá sâu năng lực lập luận, diễn đạt và sáng tạo ngôn từ như bài kiểm tra tự luận.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc chuẩn bị đáp án và biểu điểm chi tiết ở Nhiệm vụ 3 là biện pháp kĩ thuật quan trọng nhằm hạn chế nhược điểm dễ chịu ảnh hưởng của yếu tố chủ quan khi chấm bài kiểm tra viết tự luận.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bài kiểm tra viết tự luận có ưu thế đánh giá lập luận, diễn đạt và quan điểm cá nhân nhưng hạn chế là tốn thời gian chấm và dễ mang tính chủ quan; xây dựng hướng dẫn chấm, biểu điểm chi tiết (Bước 3 trong quy trình kiểm tra viết, liên hệ thiết kế công cụ ở Chương 3) giúp tăng tính khách quan và nhất quán."
      }
   ],
    "takeaway": "Lựa chọn hỏi – đáp hay kiểm tra viết (tự luận, TNKQ) phải căn cứ vào mục tiêu nhận thức, thời lượng và loại minh chứng cần thu thập thay vì dùng một phương pháp cho mọi nhiệm vụ.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Phòng, chống bạo lực gia đình và bảo vệ môi trường** (Giáo dục công dân 8), giáo viên triển khai 4 nhiệm vụ đánh giá:",
    "tasks": [
      "ngay sau khi hình thành kiến thức mới về quyền và nghĩa vụ công dân, giáo viên đặt câu hỏi cho cả lớp để học sinh hệ thống hoá trọng tâm, sửa ngay các cách hiểu chưa chính xác và mở rộng tình huống pháp lí.",
      "trong suốt 20 phút hỏi – đáp, giáo viên chủ yếu gọi lặp lại 4 học sinh ăn nói lưu loát nhất lớp, đồng thời căn cứ vào sự tự tin khi nói của 4 em để kết luận cả lớp đã hiểu sâu bài học.",
      "cuối chương, giáo viên tổ chức bài kiểm tra viết trên máy tính gồm 20 câu trắc nghiệm khách quan bám sát ma trận để bao quát rộng nội dung cho 42 học sinh.",
      "sau khi hệ thống chấm điểm tự động xong ở Nhiệm vụ 3, giáo viên chỉ ghi điểm vào sổ mà không phân tích tỉ lệ sai theo từng đơn vị kiến thức hay phản hồi cho học sinh."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng hỏi – đáp kiểm tra đầu giờ nhằm đánh giá kiến thức nền của học sinh trước khi tiếp cận nội dung mới.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'hỏi – đáp kiểm tra đầu giờ nhằm đánh giá kiến thức nền... trước khi tiếp cận nội dung mới' sai vì Nhiệm vụ 1 được thực hiện ngay sau khi dạy kiến thức mới để hệ thống hoá, mở rộng và khắc phục chỗ hiểu chưa chính xác, thuộc dạng hỏi – đáp củng cố (hình thức cả lớp).",
        "correction": "Nhiệm vụ 1 được thực hiện ngay sau khi hình thành kiến thức mới để hệ thống hóa và sửa cách hiểu chưa chính xác nên thuộc dạng hỏi – đáp củng cố, không phải hỏi – đáp đầu giờ.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách tổ chức ở Nhiệm vụ 2 phản ánh ưu điểm bao quát toàn diện cả lớp của phương pháp hỏi – đáp mà không tiềm ẩn nguy cơ sai lệch đánh giá.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'phản ánh ưu điểm bao quát toàn diện cả lớp... không tiềm ẩn nguy cơ sai lệch' sai vì hỏi – đáp khó đánh giá đồng thời số lượng lớn học sinh; việc chỉ gọi vài học sinh quen thuộc biến hoạt động thành đối thoại nhóm nhỏ, đồng thời dễ bị nhiễu bởi trạng thái tâm lí (có học sinh nói lưu loát nhưng hiểu chưa sâu, ngược lại có em hiểu bài nhưng thiếu tự tin).",
        "correction": "Hỏi – đáp khó bao quát đồng thời cả lớp; việc chỉ gọi lặp lại 4 học sinh ăn nói lưu loát gây thiên lệch chọn mẫu và bỏ sót mức độ hiểu thực sự của phần lớn học sinh còn lại.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc sử dụng bài kiểm tra viết trắc nghiệm khách quan trên máy tính bám sát ma trận ở Nhiệm vụ 3 phát huy đúng ưu thế về quy mô, độ bao quát nội dung, tính khách quan và khả năng tự đánh giá chính xác kết quả.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Kiểm tra viết bằng trắc nghiệm khách quan có ưu thế bao quát phạm vi kiến thức rộng (tránh học tủ, dạy tủ), đánh giá đồng thời lớp đông (42 học sinh), chấm nhanh, khách quan bằng CNTT và thuận lợi để học sinh đối chiếu tự đánh giá kết quả (liên hệ thiết kế ma trận ở Chương 3)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Cách xử lí sau kiểm tra ở Nhiệm vụ 4 chưa hoàn thiện Bước 4 trong quy trình thực hiện phương pháp kiểm tra viết vì bỏ qua khâu phân tích kết quả và phản hồi để điều chỉnh hoạt động dạy – học.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Trong quy trình 4 bước sử dụng kiểm tra viết, Bước 4 không chỉ dừng ở tổ chức kiểm tra và chấm điểm mà còn phải phân tích kết quả, lỗi sai và phản hồi kịp thời để giáo viên điều chỉnh cách dạy và học sinh điều chỉnh cách học (phù hợp chức năng điều chỉnh của đánh giá ở Chương 1)."
      }
   ],
    "takeaway": "Hỏi – đáp gồm nhiều dạng thức (gợi mở, củng cố, chẩn đoán, tổng kết); cần chọn đúng dạng hỏi – đáp kết hợp viết tự luận/tình huống để đánh giá sâu lập luận môn GDCD.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong giờ **Giáo dục thể chất 6** chủ đề **Kĩ thuật chạy cự li ngắn và phối hợp tiếp sức**, giáo viên thực hiện 4 nhiệm vụ đánh giá:",
    "tasks": [
      "trước khi học sinh luyện tập, giáo viên công khai 5 chỉ báo kĩ thuật xuất phát thấp và trao tín gậy trên bảng kiểm để theo dõi có chủ đích từng nhóm trong giờ thực hành.",
      "trong lúc lớp khởi động, giáo viên tình cờ nhận thấy học sinh Hải có vẻ mặt căng thẳng, tránh né ánh nhìn và đứng tách khỏi nhóm nên ghi nhanh tình huống vào sổ ghi chép các sự kiện thường nhật.",
      "cuối tiết thực hành, do lớp đông 40 học sinh, giáo viên chỉ dựa vào trí nhớ và ấn tượng chung để nhận xét đồng loạt mà không đối chiếu lại dữ liệu trên bảng kiểm.",
      "khi quan sát thấy một học sinh liên tục chậm nhịp khi nhận tín gậy, giáo viên tiến hành hỏi – đáp ngắn trực tiếp với em đó để tìm hiểu nguyên nhân rồi điều chỉnh bài tập bổ trợ."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 là quan sát chính thức (định trước) vì giáo viên đã công khai rõ yêu cầu và các hành vi mong đợi trên bảng kiểm trước khi học sinh thực hiện nhiệm vụ.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Quan sát chính thức và định trước có đặc trưng là giáo viên công khai, làm rõ các yêu cầu và từng hành vi/chỉ báo mong đợi (thường kèm bảng kiểm hoặc thang đo) trước khi học sinh thực hiện hoạt động học tập."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 là quan sát không chính thức (không định trước), giúp giáo viên ghi nhận những biểu hiện tâm lí, hành vi tự phát thoáng qua trong bối cảnh tự nhiên của giờ học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Quan sát không chính thức, không định trước mang tính tự phát, ghi nhận những tình huống, biểu hiện cảm xúc – hành vi xảy ra thoáng qua (bằng sổ ghi chép các sự kiện thường nhật) để giáo viên suy nghĩ, diễn giải và hỗ trợ kịp thời."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách làm của giáo viên ở Nhiệm vụ 3 bảo đảm độ tin cậy cao của phương pháp quan sát vì giúp tiết kiệm thời gian xử lí minh chứng trong điều kiện lớp đông.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ 'bảo đảm độ tin cậy cao' sai vì hạn chế lớn nhất của phương pháp quan sát là dễ chịu ảnh hưởng bởi tính chủ quan; chỉ dựa vào trí nhớ và ấn tượng chung mà không ghi chép, đối chiếu tiêu chí sẽ khiến kết quả thiếu nhất quán và giảm mạnh độ tin cậy.",
        "correction": "Chỉ dựa vào trí nhớ và ấn tượng chung mà không đối chiếu dữ liệu ghi trên bảng kiểm sẽ làm tăng tính chủ quan, thiếu nhất quán và giảm mạnh độ tin cậy của quan sát.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc kết hợp hỏi – đáp ngắn sau quan sát ở Nhiệm vụ 4 là cần thiết nhằm khắc phục hạn chế của phương pháp quan sát là chỉ phản ánh biểu hiện bề ngoài mà chưa lí giải đầy đủ nguyên nhân hành vi.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Quan sát chủ yếu thu thập biểu hiện bề ngoài trực tiếp nên cùng một biểu hiện (chậm nhịp nhận gậy) có thể do nhiều nguyên nhân khác nhau (chưa nắm kĩ thuật, tâm lí rụt rè, thể lực); kết hợp hỏi – đáp ngắn giúp làm rõ nguyên nhân để hỗ trợ chính xác."
      }
   ],
    "takeaway": "Phương pháp quan sát đặc biệt phù hợp với kĩ năng vận động trong GDTC; cần phân biệt quan sát quá trình/sản phẩm, chính thức/không chính thức và dùng công cụ ghi nhận minh chứng phù hợp.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Thực hành đo tốc độ chuyển động của vật** (Khoa học tự nhiên 7), giáo viên triển khai chuỗi 4 nhiệm vụ đánh giá:",
    "tasks": [
      "giáo viên xây dựng thang đánh giá 4 mức với các chỉ báo nhìn thấy và nghe thấy được về thao tác bấm đồng hồ, đọc số đo và phân công trong nhóm.",
      "trong quá trình các nhóm tiến hành đo trên máng nghiêng, giáo viên di chuyển theo dõi cách học sinh trao đổi, quản lí thời gian và xử lí tình huống sai số đo.",
      "sau khi hoàn thành, các nhóm dán bảng số liệu và đồ thị quãng đường – thời gian lên bảng để thuyết trình; giáo viên và các nhóm khác cùng quan sát sản phẩm theo hai chỉ báo (độ chính xác khoa học của đồ thị; khả năng giải thích kết quả) để góp ý hoàn thiện ngay.",
      "khi dự giờ rút kinh nghiệm, một đồng nghiệp cho rằng phương pháp quan sát chỉ phù hợp để đánh giá thái độ ngoan ngoãn, còn kĩ năng thực hành thí nghiệm và năng lực hợp tác chỉ có thể đánh giá bằng bài kiểm tra viết."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Các chỉ báo xây dựng ở Nhiệm vụ 1 không phù hợp với phương pháp quan sát vì phương pháp quan sát chỉ sử dụng bảng kiểm hai mức Có/Không mà không thể kết hợp với thang đánh giá.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ 'chỉ sử dụng bảng kiểm hai mức Có/Không mà không thể kết hợp với thang đánh giá' sai vì phương pháp quan sát có thể đi kèm nhiều công cụ hỗ trợ như bảng kiểm, thang đo (thang đánh giá), phiếu quan sát, ghi chép các sự kiện thường nhật hoặc phiếu đánh giá theo tiêu chí (liên hệ Chương 3).",
        "correction": "Phương pháp quan sát có thể kết hợp linh hoạt nhiều công cụ như bảng kiểm, thang đánh giá (thang đo), phiếu quan sát, sổ ghi chép các sự kiện thường nhật hoặc Rubric.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 thể hiện dạng quan sát quá trình, còn Nhiệm vụ 3 thể hiện sự kết hợp giữa quan sát sản phẩm với nhận xét tức thời của giáo viên và đánh giá đồng đẳng của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 2 chú trọng theo dõi hành vi, tương tác, cách xử lí tình huống trong lúc làm việc nhóm (quan sát quá trình); Nhiệm vụ 3 gắn với sản phẩm bảng số liệu/đồ thị và phần trình bày sản phẩm để giáo viên cùng học sinh khác quan sát, góp ý hoàn thiện (quan sát sản phẩm kết hợp đánh giá đồng đẳng)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Nhiệm vụ 3, vì có sản phẩm bảng số liệu và đồ thị được dán lên bảng nên hoạt động này không còn thuộc phạm vi của phương pháp quan sát mà hoàn toàn chuyển sang phương pháp kiểm tra viết.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'không còn thuộc phạm vi của phương pháp quan sát mà hoàn toàn chuyển sang phương pháp kiểm tra viết' sai vì quan sát gồm hai dạng chính là quan sát quá trình và quan sát sản phẩm; khi học sinh trưng bày, thuyết trình sản phẩm và giáo viên cùng học sinh khác quan sát theo chỉ báo để phản hồi thì đó là quan sát sản phẩm.",
        "correction": "Khi học sinh trưng bày, thuyết trình bảng số liệu/đồ thị và giáo viên cùng học sinh khác theo dõi theo chỉ báo để góp ý thì hoạt động đó thuộc dạng quan sát sản phẩm, không phải kiểm tra viết.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ý kiến của đồng nghiệp ở Nhiệm vụ 4 là xác đáng vì bài kiểm tra viết có tính chuẩn hóa cao hơn nên phản ánh trực tiếp cách học sinh thao tác dụng cụ thí nghiệm và tương tác nhóm tốt hơn phương pháp quan sát.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Lập luận cho rằng 'bài kiểm tra viết... phản ánh trực tiếp cách học sinh thao tác dụng cụ thí nghiệm và tương tác nhóm tốt hơn phương pháp quan sát' là không chính xác: kiểm tra viết chủ yếu đánh giá kiến thức và tư duy trên giấy, còn ưu thế nổi bật của phương pháp quan sát chính là thu thập trực tiếp các biểu hiện hành vi, thao tác thực hành và năng lực giao tiếp, hợp tác ngay trong bối cảnh thực (phù hợp định hướng đánh giá năng lực ở Chương 1).",
        "correction": "Phương pháp quan sát có ưu thế vượt trội so với kiểm tra viết trong việc thu thập trực tiếp minh chứng về thao tác dụng cụ thí nghiệm và hành vi hợp tác nhóm ngay trong bối cảnh thực.",
        "misconceptionTag": "reversal"
      }
   ],
    "takeaway": "Trong thực hành thí nghiệm KHTN, quan sát có chủ đích gắn với bảng kiểm hoặc Rubric giúp ghi nhận chính xác thao tác tiến trình thay vì chỉ chấm kết quả số liệu cuối cùng.",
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
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án liên môn **Mĩ thuật – Lịch sử và Địa lí 6** mang tên **Thiết kế tập san và mô hình di sản văn hoá địa phương** (kéo dài 3 tuần), giáo viên tổ chức 4 nhiệm vụ:",
    "tasks": [
      "ở tiết khởi động, mỗi học sinh vẽ nhanh một sơ đồ phân loại di sản vật thể và phi vật thể trên phiếu học tập trong 15 phút.",
      "trước khi chia nhóm làm dự án, giáo viên nêu rõ yêu cầu nội dung, hình thức, thời hạn và công bố Rubric đánh giá sản phẩm gồm 4 tiêu chí (tính chính xác lịch sử, tính thẩm mĩ, sự sáng tạo và khả năng thuyết trình).",
      "trong suốt 3 tuần thực hiện, giáo viên không theo dõi tiến độ, không xem kế hoạch hay biên bản phân công mà chỉ chờ ngày cuối thu tập san, mô hình hoàn chỉnh để chấm một điểm chung giống hệt nhau cho mọi thành viên trong nhóm.",
      "tại buổi trưng bày, giáo viên tổ chức cho các nhóm tự đánh giá, đánh giá đồng đẳng dựa trên Rubric và đưa ra phản hồi cụ thể điểm mạnh, điểm cần chỉnh sửa."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Xét theo mức độ phức tạp của sản phẩm học tập, phiếu sơ đồ trong 15 phút ở Nhiệm vụ 1 là sản phẩm học tập đơn giản, còn tập san và mô hình dự án 3 tuần là sản phẩm học tập phức tạp.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Sản phẩm học tập đơn giản giới hạn ở kĩ năng thực hiện trong phạm vi hẹp, thời gian ngắn (phiếu học tập, sơ đồ ngắn); sản phẩm học tập phức tạp đòi hỏi huy động nhiều nguồn thông tin, kĩ năng tổng hợp, hợp tác nhóm và thời gian dài (tập san, mô hình dự án)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách tổ chức ở Nhiệm vụ 3 phù hợp với quy trình đánh giá qua sản phẩm học tập vì trọng tâm của phương pháp này là chấm sản phẩm hoàn chỉnh cuối cùng, còn việc theo dõi kế hoạch và tiến độ nhóm là khâu tùy chọn.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định cho rằng 'việc theo dõi kế hoạch và tiến độ nhóm là khâu tùy chọn' trong đánh giá qua sản phẩm học tập là không chính xác: quy trình 5 bước của phương pháp này yêu cầu ở Bước 4 phải theo dõi quá trình tạo ra sản phẩm (kế hoạch, phân công, tiến độ, mức độ đóng góp cá nhân); nếu bỏ qua bước này sẽ không phân định được đóng góp thực sự của từng thành viên và dễ gây bất công khi chấm chung một điểm.",
        "correction": "Theo quy trình 5 bước đánh giá qua sản phẩm học tập, Bước 4 yêu cầu giáo viên theo dõi quá trình tạo sản phẩm (kế hoạch, phân công, tiến độ, đóng góp cá nhân) để bảo đảm công bằng khi đánh giá nhóm.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc thiết kế nhiệm vụ cụ thể và công bố Rubric ngay từ đầu ở Nhiệm vụ 2 giúp giảm thiểu hạn chế về tính chủ quan khi chấm điểm trong phương pháp đánh giá qua sản phẩm học tập.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Một hạn chế lớn của đánh giá qua sản phẩm là dễ chịu ảnh hưởng chủ quan nếu tiêu chí mơ hồ; việc xác định rõ yêu cầu nhiệm vụ (Bước 2) và xây dựng, công bố trước Rubric (Bước 3, liên hệ Chương 3) giúp chấm điểm minh bạch, nhất quán và khách quan hơn."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Phương pháp đánh giá qua sản phẩm học tập kết hợp tự đánh giá và đánh giá đồng đẳng ở Nhiệm vụ 4 có ưu thế nổi bật trong việc thu thập minh chứng về năng lực vận dụng kiến thức vào thực tiễn, giải quyết vấn đề và sáng tạo.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá qua sản phẩm học tập giúp nhận diện những năng lực khó đo lường đầy đủ bằng kiểm tra viết hay vấn đáp như năng lực thực hành, vận dụng kiến thức vào thực tiễn, giải quyết vấn đề, sáng tạo và hợp tác."
      }
   ],
    "takeaway": "Đánh giá qua sản phẩm học tập phức tạp cần công bố rõ tiêu chí đánh giá cả quá trình lẫn sản phẩm cuối cùng, kết hợp phản hồi cụ thể giúp học sinh cải thiện.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I lớp 9, giáo viên chủ nhiệm phối hợp giáo viên môn Toán triển khai xây dựng **Hồ sơ học tập** qua 4 hoạt động:",
    "tasks": [
      "tháng đầu tiên, một số học sinh cất toàn bộ mọi tờ giấy nháp, phiếu bài tập rời rạc vào bìa hồ sơ mà không chọn lọc theo tiêu chí và không ghi bất kì dòng tự nhận xét nào.",
      "sau đợt kiểm tra giữa kì, giáo viên hướng dẫn mỗi học sinh đối chiếu kết quả học tập giữa nhiều môn học khác nhau (Toán, Ngữ văn, Khoa học tự nhiên, Tiếng Anh) để tự nhận diện môn học tốt và môn còn hạn chế, từ đó lập kế hoạch nâng cao năng lực ở môn muốn cải thiện.",
      "ở chuyên mục riêng cuối bìa hồ sơ, học sinh chọn lọc các bài giải sáng tạo xuất sắc, giấy chứng nhận sản phẩm khoa học kĩ thuật nổi trội của bản thân để tự khám phá năng khiếu riêng và định hướng tự bồi dưỡng.",
      "xuyên suốt học kì, giáo viên không chỉ thu bìa hồ sơ cuối kì để chấm điểm mà sử dụng hồ sơ như một chiến lược sư phạm toàn diện để theo dõi tiến bộ theo thời gian, phản hồi định kì và hướng dẫn học sinh tự điều chỉnh cách học."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cách làm của học sinh ở Nhiệm vụ 1 đã thể hiện đúng đặc trưng cốt lõi của phương pháp đánh giá qua hồ sơ học tập vì hồ sơ càng lưu trữ nhiều giấy tờ thì càng bảo đảm tính toàn diện.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ 'càng lưu trữ nhiều giấy tờ thì càng bảo đảm tính toàn diện' sai vì hồ sơ học tập không phải là 'kho lưu trữ mọi thứ' mà phải là tập hợp minh chứng có chọn lọc, có mục đích gắn với tiêu chí, đồng thời đòi hỏi tính tự phản ánh và tự đánh giá cao của người học.",
        "correction": "Hồ sơ học tập không phải kho lưu trữ mọi giấy tờ mà là tập hợp minh chứng được chọn lọc có mục đích theo tiêu chí, gắn với hoạt động tự phản tư và tự đánh giá của người học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động ở Nhiệm vụ 2 là xây dựng hồ sơ tiến bộ, còn hoạt động ở Nhiệm vụ 3 là xây dựng hồ sơ quá trình.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Gán sai tên cả hai dạng hồ sơ: Nhiệm vụ 2 (đối chiếu kết quả nhiều môn học để tự đánh giá điểm mạnh/hạn chế và lập kế hoạch nâng cao năng lực ở môn muốn cải thiện) là **hồ sơ mục tiêu**; còn Nhiệm vụ 3 (chọn lọc thành tích nổi trội để tự khám phá năng lực, năng khiếu riêng và định hướng tự bồi dưỡng) là **hồ sơ thành tích**.",
        "correction": "Nhiệm vụ 2 (đối chiếu nhiều môn để lập kế hoạch nâng cao năng lực môn muốn cải thiện) là hồ sơ mục tiêu; Nhiệm vụ 3 (chọn lọc thành tích nổi trội để khám phá năng khiếu riêng) là hồ sơ thành tích.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách triển khai xuyên suốt học kì ở Nhiệm vụ 4 xác lập hồ sơ học tập với tư cách là một phương pháp đánh giá, khác với việc chỉ dùng bộ hồ sơ đã hoàn thành như một vật mang dữ liệu (công cụ đánh giá).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Giáo trình phân biệt rõ: khi sử dụng hồ sơ học tập như một chiến lược sư phạm toàn diện để theo dõi, phản ánh, phản hồi và điều chỉnh quá trình học thì đó là phương pháp đánh giá (gắn với triết lí đánh giá vì học tập (đánh giá vì sự tiến bộ của người học) và đánh giá là học tập ở Chương 1); còn khi chỉ dùng bộ hồ sơ đã hoàn thành như vật mang dữ liệu để chấm thì đó là công cụ (Chương 3)."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhờ ưu thế lưu trữ hệ thống minh chứng theo tiến trình thời gian ở Nhiệm vụ 4, hồ sơ học tập có thể thay thế phương pháp quan sát và hỏi – đáp trong việc đánh giá khả năng phản ứng tức thời của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nhận định cho rằng 'hồ sơ học tập có thể thay thế phương pháp quan sát và hỏi – đáp trong việc đánh giá khả năng phản ứng tức thời' là không chính xác: hồ sơ học tập chủ yếu lưu giữ minh chứng đã qua chọn lọc và chỉnh sửa theo thời gian, nên có hạn chế là khó phản ánh năng lực thực hiện trực tiếp hay khả năng phản ứng tức thời trên lớp; do đó giáo viên vẫn cần phối hợp linh hoạt với quan sát và hỏi – đáp.",
        "correction": "Hồ sơ học tập khó phản ánh năng lực thực hiện trực tiếp và phản ứng tức thời trên lớp nên không thể thay thế hoàn toàn phương pháp quan sát và hỏi – đáp.",
        "misconceptionTag": "scope-confusion"
      }
   ],
    "takeaway": "Phân biệt đúng bốn dạng hồ sơ học tập (tiến bộ, quá trình, mục tiêu, thành tích) và vai trò kép của hồ sơ vừa là phương pháp tổ chức đánh giá vừa là công cụ lưu trữ minh chứng.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Cơ sở dữ liệu quan hệ và truy vấn SQL** (Tin học 11), giáo viên thiết kế phiếu kiểm tra viết cuối chủ đề gồm 4 câu hỏi tương ứng 4 nhiệm vụ:",
    "tasks": [
      "\"Điều gì sẽ xảy ra đối với tính toàn vẹn dữ liệu của hệ thống quản lí thư viện nếu bảng Mượn_Sách không thiết lập khóa chính và khóa ngoại? Hãy phân tích và đề xuất cách khắc phục.\".",
      "\"Hãy nêu khái niệm khóa chính, khóa ngoại và viết cú pháp câu lệnh SELECT cơ bản để truy vấn dữ liệu từ một bảng.\".",
      "Câu hỏi TNKQ nhiều lựa chọn có phần câu dẫn \"Phát biểu nào sau đây không phải là vai trò của khóa chính trong bảng dữ liệu?\" (từ phủ định viết thường, không nhấn mạnh), gồm 4 phương án trong đó hai phương án mang nghĩa tương đồng nhau và phương án đúng dài gấp đôi ba phương án còn lại.",
      "Câu hỏi TNKQ điền vào chỗ trống trích nguyên văn một đoạn dài trong sách giáo khoa với 7 chỗ trống, trong đó chỗ trống thứ 4 cho phép điền nhiều thuật ngữ khác nhau đều có nghĩa."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thuộc dạng câu hỏi tự luận mở (kết hợp kiểu giả định và hành động), còn Nhiệm vụ 2 thuộc dạng câu hỏi tự luận đóng có giới hạn và cấu trúc rõ ràng.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Nhiệm vụ 1 dùng cấu trúc \"Điều gì sẽ xảy ra... nếu...\" (câu tự luận mở giả định) kết hợp đề xuất cách khắc phục (mở hành động), còn Nhiệm vụ 2 có đáp án cụ thể, giới hạn trong kiến thức chuẩn nên là câu tự luận đóng."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu hỏi TNKQ ở Nhiệm vụ 3 bảo đảm tốt nguyên tắc tính khách quan vì đã sử dụng đúng 4 phương án lựa chọn và không dùng phương án \"Tất cả các đáp án trên\".",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"bảo đảm tốt nguyên tắc tính khách quan\" sai vì Nhiệm vụ 3 vi phạm hàng loạt nguyên tắc biên soạn câu TNKQ nhiều lựa chọn: không làm nổi bật từ phủ định ở phần câu dẫn, có hai phương án đồng nghĩa gây manh mối loại trừ, và phương án đúng dài gấp đôi làm lộ đáp án.",
        "correction": "Câu TNKQ ở Nhiệm vụ 3 vi phạm kĩ thuật biên soạn vì không nhấn mạnh từ phủ định ở phần câu dẫn, có hai phương án đồng nghĩa gây loại trừ và phương án đúng dài gấp đôi làm lộ đáp án.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 4 phát huy hiệu quả đánh giá mức độ hiểu sâu kiến thức nhờ trích nguyên văn sách giáo khoa và bố trí 7 chỗ trống để tăng độ bao quát nội dung.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"trích nguyên văn sách giáo khoa và bố trí 7 chỗ trống\" vi phạm nguyên tắc biên soạn câu hỏi điền vào chỗ trống (không trích nguyên văn SGK, chỉ nên để 3–5 chỗ trống và mỗi chỗ trống chỉ có một đáp án đúng duy nhất).",
        "correction": "Nhiệm vụ 4 vi phạm kĩ thuật biên soạn câu điền vào chỗ trống vì trích nguyên văn sách giáo khoa, bố trí quá nhiều chỗ trống (7 chỗ, vượt mức khuyến nghị 3–5 chỗ) và để chỗ trống có nhiều đáp án đúng.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để nâng cao độ tin cậy và bảo đảm tính mục tiêu (Chương 1) cho Nhiệm vụ 1 và Nhiệm vụ 2, giáo viên cần xây dựng hướng dẫn chấm với tiêu chí tường minh cho câu tự luận mở thay vì chỉ chấm theo cảm tính.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Với câu hỏi tự luận (đặc biệt là tự luận mở ở Nhiệm vụ 1), việc xây dựng tiêu chí/hướng dẫn chấm tường minh gắn với mục tiêu đánh giá là điều kiện bắt buộc để hạn chế tính chủ quan và bảo đảm độ tin cậy."
      }
   ],
    "takeaway": "Biên soạn câu hỏi kiểm tra cần tuân thủ chặt chẽ kĩ thuật từng dạng (tự luận mở/đóng, câu hỏi nhiều lựa chọn, Đúng/Sai, điền vào chỗ trống, ghép đôi, trả lời ngắn) và tránh các lỗi gây nhiễu hoặc lộ đáp án.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1)"
  },
  {
    "id": "COMM005-TF-034",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
   ],
    "sub": "cau-hoi-ktdg",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Diện tích hình thang** (Toán 5), giáo viên biên soạn hệ thống 4 câu hỏi đánh giá bám sát khung ba mức độ nhận thức (Nhận biết – Thông hiểu – Vận dụng):",
    "tasks": [
      "\"Hãy viết công thức tính diện tích hình thang và giải thích ý nghĩa của từng kí hiệu trong công thức.\".",
      "\"Cho một hình thang có đáy lớn 1,2 m, đáy bé 8 dm, chiều cao 50 cm. Hãy tính diện tích hình thang đó theo đơn vị dm² và giải thích vì sao cần đổi đơn vị trước khi tính.\".",
      "Câu hỏi trắc nghiệm trả lời ngắn: \"Một sân trường hình thang có đáy lớn 42,5 m, đáy bé 31,2 m và chiều cao 18,4 m. Diện tích sân trường đó là bao nhiêu?\" (đề bài không ghi quy định đơn vị trả lời và cách làm tròn số thập phân).",
      "\"Cho bản vẽ một mảnh đất hình chữ nhật kích thước 20 m × 12 m bị cắt bớt một góc tam giác vuông để mở lối đi. Hãy chia mảnh đất còn lại thành các hình đã học (có ít nhất một hình thang), tính diện tích và đề xuất phương án mua gạch lát sân tiết kiệm chi phí nhất theo bảng giá cho trước.\"."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Theo khung ba mức độ nhận thức, Nhiệm vụ 1 đo mức Nhận biết, Nhiệm vụ 2 đo mức Thông hiểu và Nhiệm vụ 4 đo mức Vận dụng.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 1 yêu cầu nhắc lại công thức đã học (Nhận biết); Nhiệm vụ 2 yêu cầu áp dụng trực tiếp công thức trong tình huống quen thuộc kèm giải thích (Thông hiểu); Nhiệm vụ 4 yêu cầu giải quyết tình huống thực tiễn mới, đề xuất phương án tối ưu (Vận dụng)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 3 mắc lỗi kĩ thuật biên soạn câu hỏi trắc nghiệm trả lời ngắn vì thiếu quy định giới hạn hình thức câu trả lời (đơn vị đo và quy tắc làm tròn), dễ gây rủi ro sai lệch khi chấm điểm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Khi biên soạn câu hỏi trả lời ngắn, giáo viên phải quy định rõ hình thức, đơn vị và quy tắc làm tròn (ví dụ: đơn vị m², làm tròn đến hàng phần mười) để bảo đảm tính khách quan và hạn chế tranh cãi khi chấm."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 2 được xếp vào mức Vận dụng vì học sinh phải tự thực hiện bước chuyển đổi ba đơn vị đo độ dài khác nhau trước khi áp dụng công thức.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"xếp vào mức Vận dụng\" sai vì đổi đơn vị và thay số vào công thức trong bài toán hình thang chuẩn chỉ là áp dụng trực tiếp kĩ năng đã học vào tình huống quen thuộc (mức Thông hiểu), chưa phải giải quyết vấn đề mới trong thực tiễn.",
        "correction": "Nhiệm vụ 2 chỉ yêu cầu đổi đơn vị và thay số vào công thức tính diện tích hình thang trong tình huống quen thuộc nên thuộc mức Thông hiểu, chưa phải mức Vận dụng.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để tăng tính khách quan khi chấm bài, giáo viên nên chuyển toàn bộ Nhiệm vụ 4 sang dạng câu hỏi TNKQ Đúng/Sai cơ bản nhằm đánh giá đầy đủ khả năng tự chia hình và lập luận chọn phương án lát gạch của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"đánh giá đầy đủ khả năng tự chia hình và lập luận chọn phương án\" sai vì câu hỏi TNKQ Đúng/Sai cơ bản chỉ giới hạn tư duy trong các mệnh đề cho sẵn, không thể đánh giá trọn vẹn quá trình tư duy, cách lập luận và giải pháp sáng tạo như câu hỏi tự luận mở/bài tập vận dụng.",
        "correction": "Câu hỏi TNKQ Đúng/Sai cơ bản giới hạn tư duy trong các mệnh đề cho sẵn, không thể thay thế câu tự luận mở/bài tập vận dụng để đánh giá đầy đủ quá trình tự chia hình và lập luận tối ưu chi phí.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Thiết kế câu hỏi theo 3 mức độ nhận thức (Nhận biết – Thông hiểu – Vận dụng) phải dựa vào bản chất thao tác tư duy thực sự học sinh thực hiện, không chỉ nhìn vào từ khóa bề mặt.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3"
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong tiết ôn tập chủ đề **Các quốc gia cổ đại phương Đông** (Lịch sử và Địa lí 6), giáo viên phối hợp phương pháp vấn đáp và kiểm tra viết thông qua 4 nhiệm vụ:",
    "tasks": [
      "**Vấn đáp trên lớp:** \"Nếu em là hướng dẫn viên bảo tàng giới thiệu về kim tự tháp Ai Cập, em sẽ nhấn mạnh giá trị nào nhất và đề xuất quy định gì để du khách bảo vệ di tích?\".",
      "**Viết – Ghép đôi:** Bảng nối gồm Cột A đánh chữ cái A, B, C, D ghi 4 quốc gia cổ đại và Cột B đánh số 1, 2, 3, 4 ghi đúng 4 thành tựu tiêu biểu tương ứng.",
      "**Viết – Đúng/Sai:** Cho đoạn tư liệu ngắn về vai trò của sông Nin và 4 nhận định a, b, c, d, trong đó nhận định b chứa từ \"luôn luôn\" để tạo phương án sai, còn nhận định c lấy trực tiếp kết quả đúng/sai của nhận định a làm tiền đề suy luận.",
      "**Viết – Tự luận:** \"Em hãy trình bày về các quốc gia cổ đại phương Đông.\" (không giới hạn thời gian dự kiến, độ dài hay trọng tâm cần nêu)."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Câu hỏi ghép đôi ở Nhiệm vụ 2 được trình bày đúng chuẩn kĩ thuật vì hai cột có số lượng phần tử bằng nhau (4–4) giúp học sinh đối chiếu nhanh và không bị nhiễu.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ \"đúng chuẩn kĩ thuật vì hai cột có số lượng phần tử bằng nhau\" sai vì câu hỏi ghép đôi chuẩn cần bố trí số phương án ở cột trả lời nhiều hơn số vấn đề cần ghép để chống đoán mò bằng loại trừ, đồng thời cột bên trái (phần đề) nên đánh số thứ tự và cột bên phải (phương án) đánh chữ cái Latin.",
        "correction": "Câu hỏi ghép đôi chuẩn cần bố trí số phương án ở cột trả lời nhiều hơn số vấn đề ở cột dẫn để chống đoán mò bằng loại trừ, đồng thời đánh số ở cột dẫn và chữ cái ở cột phương án.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 1 thuộc dạng câu hỏi tự luận mở (kết hợp hỏi ý kiến và hành động), phù hợp với phương pháp vấn đáp (Chương 2) nhằm kích thích tư duy phản biện và vận dụng thực tiễn của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nhiệm vụ 1 đặt học sinh vào vai hướng dẫn viên để nêu quan điểm và đề xuất hành động cụ thể, không có một đáp án cố định duy nhất, giúp phát triển tư duy phản biện và khả năng diễn đạt trong hỏi – đáp."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 mắc đồng thời hai lỗi kĩ thuật biên soạn câu hỏi trắc nghiệm là sử dụng từ tuyệt đối hóa (\"luôn luôn\") dễ làm lộ phương án sai và thiết kế ý móc xích khiến sai sót ở ý trước kéo theo sai sót ở ý sau.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Nguyên tắc biên soạn câu trắc nghiệm cấm dùng từ gộp/tuyệt đối hóa như \"luôn luôn\", \"không bao giờ\" ở phương án sai và cấm dùng câu dẫn/ý móc xích vì làm giảm tính độc lập và độ tin cậy của phép đo."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhiệm vụ 4 là câu hỏi tự luận đóng đạt yêu cầu vì diễn đạt ngắn gọn, tạo điều kiện cho giáo viên dễ dàng chấm điểm khách quan mà không cần tiêu chí giới hạn.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"là câu hỏi tự luận đóng đạt yêu cầu\" sai vì mệnh lệnh \"trình bày về các quốc gia cổ đại phương Đông\" quá mơ hồ, chung chung, thiếu phạm vi xác định và tiêu chí cụ thể, khiến học sinh khó trả lời đúng trọng tâm và gây khó khăn cho việc chấm điểm nhất quán.",
        "correction": "Nhiệm vụ 4 không phải câu tự luận đóng đạt yêu cầu vì lệnh hỏi quá mơ hồ, thiếu giới hạn phạm vi, trọng tâm và tiêu chí cụ thể nên rất khó chấm khách quan.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Phối hợp hợp lí câu hỏi tự luận và các dạng TNKQ trong ôn tập Lịch sử – Địa lí giúp khắc phục hạn chế của từng dạng và bao phủ cả ghi nhớ sự kiện lẫn tư duy lí giải.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Khi dạy chủ đề **Âm thanh và chống ô nhiễm tiếng ồn** (Khoa học tự nhiên 7), giáo viên thiết kế và sử dụng 4 bài tập đánh giá như sau:",
    "tasks": [
      "**Đầu chủ đề:** Giao bài tập nhanh yêu cầu học sinh kể tên 3 nơi thường nghe tiếng vang trong đời sống để nhận diện hiểu biết ban đầu, sau đó chấm điểm vào cột điểm kiểm tra định kì giữa kì.",
      "**Trong chủ đề:** Giao bài tập đóng yêu cầu phân loại 8 vật liệu quen thuộc vào hai cột \"phản xạ âm tốt\" và \"hấp thụ âm tốt\".",
      "**Trong chủ đề:** Giao bài tập thực nghiệm yêu cầu các nhóm tự bố trí thí nghiệm kiểm chứng sự truyền âm trong không khí, nước và gỗ, nhưng giáo viên chỉ chấm điểm dựa trên tờ báo cáo kết quả viết tay mà không quan sát quá trình thao tác.",
      "**Cuối chủ đề:** Giao bài tập thực tiễn theo khung GRASPS yêu cầu học sinh đóng vai thành viên Ban phòng chống tiếng ồn của trường, đo mức âm tại 3 khu vực bằng ứng dụng điện thoại và viết bản kiến nghị giải pháp gửi Ban giám hiệu, tuy nhiên khi giao đề giáo viên chưa công bố tiêu chí/Rubric đánh giá."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc giáo viên sử dụng kết quả của Nhiệm vụ 1 để ghi điểm kiểm tra định kì là phù hợp vì bài tập đầu chủ đề giúp tạo động lực học tập ngay từ tiết đầu tiên.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"ghi điểm kiểm tra định kì là phù hợp\" sai vì Nhiệm vụ 1 là bài tập đánh giá chẩn đoán trước bài học nhằm tìm hiểu kiến thức nền để điều chỉnh dạy học (đánh giá thường xuyên), không dùng để xác nhận điểm số định kì (Chương 2).",
        "correction": "Nhiệm vụ 1 là bài tập đánh giá chẩn đoán đầu chủ đề nhằm nhận diện hiểu biết ban đầu để điều chỉnh dạy học (đánh giá thường xuyên), không dùng để ghi điểm kiểm tra định kì.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 là bài tập đóng giúp kiểm tra nhanh kiến thức cơ bản, còn Nhiệm vụ 4 là bài tập thực tiễn/xác thực nhưng bị thiếu thành phần quyết định trong cấu trúc bài tập đánh giá là tiêu chí/chuẩn đánh giá.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Theo cấu trúc 6 thành phần của bài tập đánh giá, tiêu chí/chuẩn đánh giá (Rubric hoặc bảng kiểm) là thành phần mang tính quyết định chuyển nhiệm vụ học tập thành công cụ đánh giá và cần được thiết kế, công bố song song với nhiệm vụ."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách đánh giá ở Nhiệm vụ 3 là đầy đủ và chính xác nhất cho dạng bài tập thực nghiệm vì báo cáo kết quả viết tay đã phản ánh toàn bộ kĩ năng thao tác thí nghiệm của học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"phản ánh toàn bộ kĩ năng thao tác thí nghiệm\" sai vì với bài tập thực nghiệm, giáo viên cần phối hợp phương pháp quan sát kèm bảng kiểm/Rubric để đánh giá cả quá trình tiến hành thí nghiệm lẫn sản phẩm báo cáo.",
        "correction": "Với bài tập thực nghiệm, giáo viên cần kết hợp quan sát trực tiếp (kèm bảng kiểm/Rubric) để đánh giá quá trình thao tác thí nghiệm bên cạnh việc chấm báo cáo kết quả viết tay.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nếu bổ sung bảng tiêu chí tường minh cho Nhiệm vụ 4 và tổ chức cho học sinh tự đối chiếu bản kiến nghị trước khi nộp, bài tập này sẽ đồng thời phát triển năng lực tự đánh giá và vận dụng kiến thức vào thực tiễn.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bài tập mở/xác thực khi gắn với tiêu chí đánh giá rõ ràng không chỉ thu thập minh chứng về năng lực vận dụng mà còn hỗ trợ học sinh tự đánh giá, tự điều chỉnh sản phẩm để tiến bộ."
      }
   ],
    "takeaway": "Bài tập đánh giá năng lực hiệu quả cần cấu trúc đầy đủ thành phần (khung GRASPS), gắn bối cảnh thực tiễn và phân hóa rõ theo mức độ nhận thức và tính xác thực.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 2)"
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Tổ Toán trường THPT thẩm định hồ sơ đề kiểm tra định kì giữa học kì I môn **Toán 10** (thời gian 90 phút, theo định hướng Thông tư 22/2021/TT-BGDĐT và Công văn 7991/BGDĐT-GDTrH) với 4 hạng mục:",
    "tasks": [
      "**Ma trận & Đặc tả:** Đề kết hợp 4 dạng câu hỏi với tỉ lệ điểm Nhiều lựa chọn 30%, Đúng/Sai 20%, Trả lời ngắn 20%, Tự luận 30% và tỉ lệ mức độ Biết 40% – Hiểu 30% – Vận dụng 30%, nhưng tổ chỉ lập bảng ma trận phân bổ số câu/điểm mà không lập bản đặc tả mô tả yêu cầu đánh giá cụ thể cho từng ô.",
      "**Quy tắc chấm câu Đúng/Sai:** Gồm 2 câu (mỗi câu 4 ý, tối đa 1,0 điểm/câu), quy định chấm đều 0,25 điểm cho mỗi ý trả lời đúng.",
      "**Hướng dẫn chấm Tự luận:** Chỉ cung cấp một lời giải mẫu duy nhất cho bài toán ứng dụng hàm số bậc hai và ghi chú \"không chấm điểm nếu học sinh dùng phương pháp giải khác\".",
      "**Sử dụng kết quả sau kiểm tra:** Giáo viên thống kê tỉ lệ học sinh sai ở từng đơn vị kiến thức và mức độ tư duy, sau đó trả bài kèm phân tích lỗi phổ biến để học sinh tự đối chiếu và lập kế hoạch ôn tập bổ sung."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Nhiệm vụ 1, việc bỏ qua bản đặc tả không ảnh hưởng đến chất lượng đề kiểm tra vì ma trận đề đã thể hiện đầy đủ cả nội dung kiến thức, dạng câu hỏi và mô tả chi tiết thao tác nhận thức cần đo.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ \"ma trận đề đã thể hiện đầy đủ... mô tả chi tiết thao tác nhận thức\" sai vì ma trận chỉ trả lời \"đánh giá cái gì và bao nhiêu\", còn bản đặc tả mới trả lời \"đánh giá bằng cách nào, thao tác nhận thức cụ thể ra sao\" để chuyển từng ô ma trận thành câu hỏi.",
        "correction": "Không thể bỏ qua bản đặc tả vì ma trận chỉ phân bổ nội dung, số câu và tỉ lệ điểm, còn bản đặc tả mới mô tả chi tiết yêu cầu cần đạt và thao tác nhận thức cụ thể cho từng ô để biên soạn câu hỏi chính xác.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Quy tắc chấm đều 0,25 điểm/ý ở Nhiệm vụ 2 chưa đúng với hướng dẫn kĩ thuật chấm câu hỏi Đúng/Sai (4 ý) trong ma trận mẫu theo Công văn 7991/BGDĐT-GDTrH (1 ý đúng: 0,1; 2 ý: 0,25; 3 ý: 0,5; 4 ý: 1,0 điểm).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Theo khung ma trận và hướng dẫn kĩ thuật Công văn 7991/BGDĐT-GDTrH, mỗi câu Đúng/Sai 4 ý chấm theo thang lũy tiến (0,1 – 0,25 – 0,5 – 1,0 điểm) để hạn chế yếu tố đoán mò và tăng độ phân hóa."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ghi chú trong hướng dẫn chấm ở Nhiệm vụ 3 vi phạm nguyên tắc xây dựng đáp án tự luận vì chấm máy móc theo đáp án đóng, làm suy giảm tính công bằng và khả năng đo lường năng lực giải quyết vấn đề.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Hướng dẫn chấm câu hỏi tự luận phải cho phép ghi nhận các cách giải/cách lập luận hợp lí khác nhau đúng bản chất toán học, tránh chấm máy móc theo một lời giải đóng duy nhất."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Cách triển khai Nhiệm vụ 4 thể hiện đúng tinh thần đánh giá hiện đại (Chương 1 & Chương 2): đề kiểm tra định kì không chỉ để xác nhận kết quả mà còn cung cấp thông tin phản hồi để điều chỉnh dạy học và hỗ trợ học sinh tự đánh giá.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Phân tích kết quả kiểm tra định kì theo nội dung và mức độ tư duy để phản hồi, giúp học sinh nhận diện lỗi sai và điều chỉnh việc học là cách sử dụng đề kiểm tra theo hướng đánh giá vì học tập (đánh giá vì sự tiến bộ của người học)."
      }
   ],
    "takeaway": "Hồ sơ đề kiểm tra định kì đạt chuẩn phải đảm bảo sự nhất quán chặt chẽ giữa ma trận đề, bản đặc tả, nội dung câu hỏi trong đề và hướng dẫn chấm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1 và Chương 2)"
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
    "difficulty": 1,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Bật xa tại chỗ** (Giáo dục thể chất 4), giáo viên tổ chức 4 hoạt động đánh giá qua phương pháp quan sát:",
    "tasks": [
      "Thiết kế Bảng kiểm gồm 5 chỉ báo hành vi Có/Không xếp theo đúng trình tự động tác (đứng vào vạch, đánh tay tạo đà, khuỵu gối, bật nhảy hai chân, tiếp đất), trong đó chỉ báo số 5 ghi \"Tiếp đất tốt và đẹp mắt\".",
      "Thiết kế Thang đánh giá dạng số từ 1 đến 5 để ghi nhận mức độ phối hợp tay – chân khi bật nhảy nhưng trên phiếu chỉ in các chữ số 1, 2, 3, 4, 5 mà không có chú thích ý nghĩa từng mức.",
      "Tổ chức cho học sinh bắt cặp, dùng bảng kiểm đơn giản 4 thao tác rõ ràng để quan sát và góp ý cho bạn trong giờ luyện tập.",
      "Cuối chủ đề, giáo viên tiếp tục chỉ dùng Bảng kiểm Có/Không để phân biệt 4 mức độ thành thạo kĩ thuật bật xa của học sinh nhằm viết nhận xét chi tiết theo Thông tư 27/2020/TT-BGDĐT."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Bảng kiểm ở Nhiệm vụ 1 đạt đầy đủ yêu cầu kĩ thuật thiết kế vì đã sắp xếp các thao tác theo trình tự thời gian và chỉ báo số 5 mô tả rõ hành vi quan sát được.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"chỉ báo số 5 mô tả rõ hành vi quan sát được\" sai vì từ ngữ \"tốt\", \"đẹp mắt\" mang tính mơ hồ, cảm tính; tiêu chí trong bảng kiểm phải tường minh, quan sát được và trả lời dứt khoát Có/Không (ví dụ: \"Tiếp đất bằng hai chân, giữ thăng bằng không ngã ra sau\").",
        "correction": "Chỉ báo số 5 (\"Tiếp đất tốt và đẹp mắt\") mang tính mơ hồ, cảm tính nên bảng kiểm ở Nhiệm vụ 1 chưa đạt yêu cầu kĩ thuật; tiêu chí bảng kiểm phải tường minh, quan sát được và xác nhận dứt khoát Có/Không.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thang đánh giá dạng số ở Nhiệm vụ 2 giúp giáo viên chấm nhanh và đảm bảo độ tin cậy cao vì các con số từ 1 đến 5 vốn đã tự thể hiện rạch ròi ranh giới giữa các mức kĩ thuật.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ \"các con số từ 1 đến 5 vốn đã tự thể hiện rạch ròi\" sai vì trong thang đánh giá dạng số, các con số bắt buộc phải kèm theo mô tả ngắn gọn/giải thích ý nghĩa cho từng mức để người quan sát áp dụng thống nhất, tránh hiểu khác nhau.",
        "correction": "Trong thang đánh giá dạng số, các chữ số 1 đến 5 bắt buộc phải kèm chú thích/mô tả ý nghĩa cho từng mức để người quan sát hiểu và áp dụng thống nhất, tránh chấm cảm tính.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 khai thác đúng ưu thế của bảng kiểm trong đánh giá thường xuyên (Chương 2) vì cấu trúc đơn giản, trực quan giúp học sinh tiểu học dễ dàng thực hiện đánh giá đồng đẳng ngay trong tiết thực hành.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bảng kiểm với các chỉ báo ngắn gọn, dễ quan sát rất phù hợp cho học sinh tự đánh giá và đánh giá đồng đẳng trong quá trình luyện tập các quy trình vận động nhiều bước."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc sử dụng Bảng kiểm Có/Không ở Nhiệm vụ 4 là lựa chọn tối ưu để phân biệt 4 mức độ thành thạo kĩ thuật của học sinh vào cuối chủ đề.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"sử dụng Bảng kiểm Có/Không... là lựa chọn tối ưu để phân biệt 4 mức độ\" sai bản chất công cụ: bảng kiểm chỉ xác nhận sự hiện diện/vắng mặt (2 mức), muốn đo mức độ thành thạo theo nhiều bậc phải dùng Thang đánh giá hoặc Rubric.",
        "correction": "Bảng kiểm Có/Không chỉ xác nhận sự hiện diện hay vắng mặt (2 mức); để phân biệt 4 mức độ thành thạo kĩ thuật cần sử dụng Thang đánh giá hoặc Rubric.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Lựa chọn đúng giữa Bảng kiểm (có/không), Thang đánh giá (mức độ) và Rubric (mô tả chất lượng theo tiêu chí) là yếu tố quyết định độ chính xác khi quan sát thực hành.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 2)"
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
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế áp phích tuyên truyền bảo vệ môi trường** (Nghệ thuật – Mĩ thuật 7), giáo viên triển khai 4 hoạt động xây dựng và sử dụng công cụ đánh giá:",
    "tasks": [
      "Dùng Thang đánh giá dạng đồ thị (trục đường thẳng chia từ Mức 1 đến Mức 4 có mô tả ngắn ở mỗi mốc) để quan sát mức độ hợp tác của các nhóm, trong đó giáo viên đánh dấu (×) vào khoảng giữa Mức 2 và Mức 3 cho một học sinh có biểu hiện trung gian.",
      "Thiết kế một bảng gọi là \"Rubric đánh giá áp phích\" gồm 4 tiêu chí (Thông điệp, Bố cục, Màu sắc, Thuyết minh) và 4 cột mức độ (Chưa đạt, Đạt, Khá, Tốt) nhưng để trống phần mô tả chi tiết cho từng mức để giáo viên chỉ việc đánh dấu tick.",
      "Khi xây dựng bản Rubric hoàn chỉnh cho sản phẩm thuyết minh, giáo viên viết mô tả từ mức trung bình trước rồi mới suy ra mức cao nhất và mức thấp nhất.",
      "Giáo viên quyết định chỉ công bố Rubric sau khi học sinh đã hoàn thành và nộp sản phẩm áp phích để \"tránh làm hạn chế sự sáng tạo của học sinh\"."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Nhiệm vụ 1, việc giáo viên đánh dấu (×) ở vị trí giữa Mức 2 và Mức 3 thể hiện đúng đặc trưng và ưu thế của thang đánh giá dạng đồ thị so với bảng kiểm Có/Không.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Thang đánh giá dạng đồ thị biểu diễn các mức trên một trục liên tục, cho phép người quan sát đánh dấu tại đúng mốc hoặc ở vị trí trung gian giữa hai mức để phản ánh sắc thái biểu hiện hành vi."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Công cụ ở Nhiệm vụ 2 đã đáp ứng đầy đủ ba thành phần cốt lõi của Phiếu đánh giá theo tiêu chí (Rubric) nên bảo đảm tính khách quan khi chấm sản phẩm mĩ thuật.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Cụm từ \"đáp ứng đầy đủ ba thành phần cốt lõi của Phiếu đánh giá theo tiêu chí\" sai vì công cụ thiếu thành phần quan trọng nhất của Rubric là \"Mô tả cho từng mức độ\"; thực chất nó chỉ mới dừng ở dạng thang đánh giá đơn giản.",
        "correction": "Công cụ ở Nhiệm vụ 2 thiếu thành phần cốt lõi quan trọng nhất của Rubric là mô tả chi tiết cho từng mức độ, nên mới chỉ dừng ở dạng thang đánh giá đơn giản.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Quy trình viết mô tả mức độ của giáo viên ở Nhiệm vụ 3 tuân thủ đúng khuyến nghị kĩ thuật thiết kế Rubric vì bắt đầu từ mức trung bình sẽ dễ tạo sự cân xứng hai đầu.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"bắt đầu từ mức trung bình\" sai quy trình thiết kế Rubric: khi mô tả các mức độ, nên bắt đầu từ mức cao nhất (xuất sắc/thành thạo), tiếp đến mức thấp nhất (cần cải thiện), sau đó mới hoàn thiện các mức trung gian để thấy rõ sự tiến triển.",
        "correction": "Khi thiết kế Rubric, nên viết mô tả bắt đầu từ mức cao nhất, tiếp đến mức thấp nhất, sau đó mới hoàn thiện các mức trung gian để thể hiện rõ sự phân bậc chất lượng.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Quyết định chỉ công bố Rubric sau khi học sinh nộp bài ở Nhiệm vụ 4 phù hợp với nguyên tắc phát triển sáng tạo và đánh giá vì học tập (Chương 1).",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"chỉ công bố Rubric sau khi học sinh nộp bài\" đi ngược nguyên tắc sử dụng Rubric và triết lí đánh giá vì học tập: tiêu chí đánh giá phải được công bố công khai ngay khi giao nhiệm vụ (thậm chí cho học sinh tham gia góp ý) để định hướng học tập và tự điều chỉnh.",
        "correction": "Rubric phải được công bố công khai ngay khi giao nhiệm vụ để định hướng chuẩn chất lượng, bảo đảm công bằng và giúp học sinh tự rà soát, điều chỉnh trong quá trình thực hiện.",
        "misconceptionTag": "timing-error"
      }
   ],
    "takeaway": "Rubric phân tích giúp phản hồi chi tiết từng tiêu chí cho sản phẩm nghệ thuật, khác với Rubric tổng thể hay bảng kiểm chỉ xác nhận sự hiện diện của thao tác.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Hoạt động trải nghiệm, hướng nghiệp 10** (chủ đề *Khám phá bản thân và định hướng nghề nghiệp*), giáo viên hướng dẫn học sinh xây dựng Hồ sơ học tập cá nhân gồm 4 nhiệm vụ triển khai:",
    "tasks": [
      "Học sinh tự chọn 4 minh chứng tiêu biểu nhất qua các giai đoạn kèm phiếu chú giải ngắn (thời điểm, nhiệm vụ, kĩ năng thể hiện, lí do chọn) và đoạn tự phản ánh về sự thay đổi của bản thân.",
      "Với nhóm học sinh khác, một giáo viên cùng khối lại yêu cầu gom toàn bộ mọi tờ nháp, phiếu bài tập và ảnh sinh hoạt lớp vào cặp hồ sơ mà không đề ra mục tiêu hay nguyên tắc chọn lọc minh chứng.",
      "Giáo viên dùng tiêu chí Rubric công bố từ đầu để nhận xét tiến bộ của từng học sinh theo thời gian (so sánh sản phẩm đầu kì và cuối kì của chính em đó) kết hợp trao đổi với phụ huynh.",
      "Cuối học kì, tổ chuyên môn đề xuất dùng điểm chấm hình thức trình bày của Hồ sơ học tập làm căn cứ duy nhất để đánh giá định kì và lập bảng xếp hạng so sánh cơ học giữa các học sinh trong lớp."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thể hiện đúng bản chất phản tư và cấu trúc chuẩn của hồ sơ học tập, góp phần phát triển năng lực tự học và siêu nhận thức cho học sinh (Chương 1).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Việc học sinh chủ động lựa chọn minh chứng có chủ đích, viết chú giải gắn với mục tiêu và tự phản ánh (điểm mạnh, hạn chế, hướng cải thiện) là đặc trưng cốt lõi giúp hồ sơ học tập thúc đẩy tự đánh giá và siêu nhận thức."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Cách làm ở Nhiệm vụ 2 là hình thức \"hồ sơ quá trình\" tối ưu vì lưu giữ toàn bộ sản phẩm không bỏ sót giúp tăng tối đa độ tin cậy của phép đo.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"hồ sơ quá trình tối ưu\" sai vì thiếu mục đích, nguyên tắc chọn lọc và tiêu chí sẽ biến hồ sơ học tập thành \"kho lưu trữ\" mang tính hình thức, gây quá tải và mất giá trị đo lường – đánh giá.",
        "correction": "Gom toàn bộ giấy tờ không có mục đích và nguyên tắc chọn lọc sẽ biến hồ sơ học tập thành \"kho lưu trữ\" hình thức, gây quá tải và làm mất giá trị đo lường – đánh giá.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhiệm vụ 3 vận dụng đúng vai trò của hồ sơ học tập trong đánh giá vì học tập (đánh giá vì sự tiến bộ của người học) (Chương 1) và làm công cụ đối thoại, phản hồi đa chiều giữa giáo viên – học sinh – phụ huynh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Đối chiếu chuỗi minh chứng theo thời gian của chính học sinh dựa trên Rubric tường minh và dùng sản phẩm thực tế trao đổi với phụ huynh giúp tăng tính xác thực, minh bạch và định hướng tiến bộ."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề xuất ở Nhiệm vụ 4 phù hợp với phương pháp đánh giá qua hồ sơ học tập (Chương 2) vì giúp chuẩn hóa điểm định kì một cách nhanh gọn và tạo động lực thi đua.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"phù hợp với phương pháp đánh giá qua hồ sơ học tập\" sai vì đề xuất này vi phạm liền ba lưu ý khi sử dụng hồ sơ học tập: đánh giá thiên về hình thức trình bày, so sánh cơ học giữa các học sinh, và dùng hồ sơ làm nguồn thông tin duy nhất cho đánh giá tổng kết mà không kết hợp công cụ khác.",
        "correction": "Không nên chấm hồ sơ học tập thiên về hình thức trình bày, không so sánh cơ học để xếp hạng học sinh và không dùng hồ sơ làm nguồn thông tin duy nhất cho đánh giá định kì.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Các công cụ quá trình như hồ sơ học tập, sổ ghi nhật kí, KWLH, kĩ thuật 3x3, bài tập 1 phút và thẻ nhớ cần được dùng đúng thời điểm và mục đích phản hồi học tập.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1 và Chương 2)"
  },
  {
    "id": "COMM005-TF-041",
    "type": "true_false_group",
    "topic": "chuong3",
    "topics": [
      "chuong3"
   ],
    "sub": "lap-ke-hoach",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên **Ngữ văn 10** lập bảng kế hoạch đánh giá cho chủ đề **Viết văn bản nghị luận phân tích, đánh giá một tác phẩm thơ** (5 tiết, lớp sĩ số 45 học sinh) theo 4 bước với các hạng mục sau:",
    "tasks": [
      "**Bước 1:** Liệt kê đủ 3 yêu cầu cần đạt của chủ đề (nhận biết đặc điểm thể loại thơ; viết được bài nghị luận phân tích tác phẩm thơ; biết giới thiệu, trao đổi về bài viết), tách thành các chỉ báo quan sát được và gắn với năng lực ngôn ngữ, văn học cùng năng lực chung.",
      "**Bước 2:** Với cả 3 yêu cầu cần đạt nêu trên, giáo viên dự kiến chỉ dùng duy nhất phương pháp kiểm tra viết với công cụ câu hỏi TNKQ nhiều lựa chọn.",
      "**Bước 3:** Dự kiến dành 1 tiết cuối (45 phút) để tổ chức hỏi – đáp trực tiếp cá nhân lần lượt cho toàn bộ 45 học sinh, mỗi em trình bày và trả lời phản biện 3 phút.",
      "**Bước 4:** Tổng hợp thành bảng kế hoạch gồm 5 cột (Năng lực/phẩm chất; Yêu cầu cần đạt; Phương pháp đánh giá; Công cụ đánh giá; Thời điểm đánh giá) và tiến hành rà soát theo 5 tiêu chí."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhiệm vụ 1 thực hiện đúng Bước 1 của quy trình lập kế hoạch đánh giá chủ đề và đáp ứng tiêu chí tính bao phủ khi rà soát kế hoạch.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Bước 1 yêu cầu liệt kê đầy đủ YCCĐ của chủ đề, tách thành đơn vị nhỏ quan sát/đo được và phân loại theo năng lực thành phần, phẩm chất tương ứng để bảo đảm tính bao phủ."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhiệm vụ 2 vi phạm đồng thời tiêu chí tính giá trị và tính đa dạng vì câu hỏi TNKQ nhiều lựa chọn không đo đúng năng lực viết bài nghị luận cũng như kĩ năng thuyết trình, trao đổi.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. YCCĐ viết bài nghị luận đòi hỏi đánh giá qua sản phẩm/bài viết kèm Rubric, còn kĩ năng giới thiệu, trao đổi đòi hỏi quan sát/vấn đáp kèm thang đo hoặc bảng kiểm; dùng duy nhất TNKQ vừa sai bản chất đo lường (mất tính giá trị) vừa đơn điệu (mất tính đa dạng)."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Phương án bố trí thời điểm ở Nhiệm vụ 3 bảo đảm tốt tiêu chí tính khả thi vì đánh giá vấn đáp trực tiếp 100% học sinh ngay trong một tiết học giúp tiết kiệm thời gian chấm bài viết.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"bảo đảm tốt tiêu chí tính khả thi\" sai vì tổng thời gian cần thiết là 45 × 3 = 135 phút (tương đương 3 tiết), vượt xa quỹ thời gian 45 phút của 1 tiết học, không phù hợp với sĩ số và thời lượng thực tế.",
        "correction": "Phương án vấn đáp cá nhân 45 học sinh × 3 phút = 135 phút (tương đương 3 tiết) vượt xa quỹ thời gian 1 tiết (45 phút), vi phạm nghiêm trọng tiêu chí tính khả thi.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở Nhiệm vụ 4, bảng kế hoạch đã có đủ 5 cột cơ bản; để rà soát toàn diện, giáo viên cần đối chiếu bản kế hoạch theo đủ 5 tiêu chí: tính bao phủ, tính giá trị, tính đa dạng, tính khả thi và sự gắn kết với tiến trình dạy học.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bước 4 của lập kế hoạch đánh giá chủ đề gồm tổng hợp bảng 5 cột cơ bản và rà soát chặt chẽ theo đúng 5 tiêu chí nêu trên."
      }
   ],
    "takeaway": "Lập kế hoạch đánh giá chủ đề theo quy trình 4 bước và rà soát theo 5 tiêu chí (bao phủ, giá trị, đa dạng, khả thi, gắn kết tiến trình dạy học) bảo đảm đánh giá đồng bộ với dạy học.",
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
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Giáo viên môn **Giáo dục kinh tế và pháp luật 11** xây dựng kế hoạch đánh giá cho chủ đề **Cạnh tranh, cung – cầu trong nền kinh tế thị trường** (6 tiết) gồm 4 nhiệm vụ:",
    "tasks": [
      "**Đầu chủ đề – tiết 1:** Dùng phiếu KWL và hỏi – đáp nhanh về hiện tượng giá rau củ tăng cao sau bão để xác định kiến thức nền (đánh giá chẩn đoán).",
      "**Trong chủ đề – tiết 2 đến 4:** Với YCCĐ \"giải thích được nguyên nhân cạnh tranh và ảnh hưởng của cung – cầu đến giá cả\", giáo viên kết hợp phương pháp viết, vấn đáp với bài tập tình huống thực tế và dùng thang đánh giá mô tả để quan sát mức độ hợp tác nhóm.",
      "**Cuối chủ đề – tiết 5 và 6:** Tổ chức dự án nhỏ khảo sát biến động giá một mặt hàng thiết yếu tại địa phương, phối hợp Rubric đánh giá báo cáo sản phẩm với bảng kiểm theo dõi tiến độ và hồ sơ dự án, có sự tham gia tự đánh giá và đánh giá đồng đẳng của học sinh.",
      "**Cấu trúc hóa bảng kế hoạch:** Trong phần thuyết minh, giáo viên khẳng định 4 bước lập kế hoạch đánh giá chủ đề (mục 3.2) thực chất là tên gọi rút gọn, đồng nhất với quy trình đánh giá 8 bước trong giáo dục (mục 1.3)."
   ],
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhận định của giáo viên ở Nhiệm vụ 4 là chính xác vì lập kế hoạch đánh giá chủ đề và quy trình đánh giá trong giáo dục đều mô tả cùng một chuỗi thao tác thực thi một lần kiểm tra.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Cụm từ \"là chính xác... đồng nhất\" sai vì quy trình đánh giá 8 bước (Chương 1, mục 1.3) là các bước tiến hành một hoạt động đánh giá nói chung, còn 4 bước lập kế hoạch đánh giá (Chương 3, mục 3.2) là thao tác thiết kế bản kế hoạch tổng thể (dạng bảng/ma trận) cho cả một chủ đề dạy học.",
        "correction": "Quy trình đánh giá 8 bước (Chương 1) mô tả các bước thực thi một hoạt động đánh giá nói chung, còn 4 bước lập kế hoạch đánh giá (Chương 3) là thao tác thiết kế bảng kế hoạch tổng thể cho cả một chủ đề dạy học.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc sử dụng bảng kiểm tiến độ ở Nhiệm vụ 3 là thừa thãi vì Rubric đánh giá sản phẩm cuối dự án đã thay thế hoàn toàn chức năng theo dõi quá trình thực hiện của từng nhóm.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Cụm từ \"thừa thãi vì Rubric đánh giá sản phẩm cuối dự án đã thay thế hoàn toàn\" sai vì dự án tạo ra cả quá trình lẫn sản phẩm; bảng kiểm tiến độ và hồ sơ dự án dùng để đánh giá quá trình/tiến độ thường xuyên, bổ trợ cho Rubric đánh giá chất lượng sản phẩm cuối cùng.",
        "correction": "Bảng kiểm tiến độ và hồ sơ dự án không thừa thãi mà bổ trợ thiết yếu cho Rubric cuối dự án nhằm theo dõi quá trình thực hiện và mức độ đóng góp của từng nhóm/thành viên.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Sự bố trí từ Nhiệm vụ 1 đến Nhiệm vụ 3 thể hiện rõ tiêu chí gắn kết với tiến trình dạy học (đầu – trong – cuối chủ đề) và kết hợp hài hòa giữa đánh giá thường xuyên với đánh giá tổng hợp/định kì (Chương 2).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Kế hoạch trải dọc tiến trình chủ đề từ chẩn đoán đầu vào (tiết 1), đánh giá thường xuyên trong quá trình (tiết 2–4) đến nghiệm thu sản phẩm dự án cuối chủ đề (tiết 5–6), gắn chặt dạy học với đánh giá."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Các phương pháp và công cụ ở Nhiệm vụ 2 và Nhiệm vụ 3 đáp ứng tốt tiêu chí tính giá trị và tính đa dạng nhờ chọn công cụ tương thích với bản chất YCCĐ và huy động nhiều chủ thể đánh giá (giáo viên, tự đánh giá, đồng đẳng).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bài tập tình huống/hỏi – đáp phù hợp YCCĐ \"giải thích\", thang đánh giá phù hợp quan sát hợp tác, Rubric – bảng kiểm – hồ sơ phù hợp dự án vận dụng thực tiễn; đồng thời phối hợp đa dạng cả phương pháp, công cụ và chủ thể đánh giá."
      }
   ],
    "takeaway": "Một kế hoạch đánh giá khả thi và có giá trị phải cân bằng thời lượng, đa dạng phương pháp – công cụ – chủ thể và gắn chặt từng hoạt động đánh giá với yêu cầu cần đạt của chủ đề.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3 (tích hợp Chương 1 và Chương 2)"
  },
  {
    "id": "COMM005-C1-TF-001",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong3"
   ],
    "sub": "nguyen-tac",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Tiếng Anh lớp 9**, tổ chuyên môn rà soát hai đề kiểm tra đánh giá kĩ năng **Nói (giao tiếp ứng xử)** của học sinh qua 3 minh chứng thực tế sau:",
    "tasks": [
      "**Đề A:** Yêu cầu học sinh làm bài trắc nghiệm 30 câu chọn trọng âm và ngữ pháp trên máy tính; khi cho cùng nhóm học sinh làm lại sau 1 tuần, hệ số tương quan điểm giữa hai lần thi đạt $r = 0,94$.",
      "**Đề B:** Yêu cầu học sinh thực hiện hội thoại tình huống 3 phút theo Rubric 4 tiêu chí đã công bố từ đầu tháng, nhưng hai giám khảo chấm độc lập lại không được tập huấn chuẩn hóa nên chênh lệch điểm tới 2,5 điểm trên cùng một bài nói.",
      "**Điều chỉnh lớp học:** Với một học sinh bị nói lắp nhẹ, giáo viên cho phép em có thêm 30 giây chuẩn bị dàn ý ngắn trước khi nói và đánh giá trọng tâm vào nội dung, độ mạch lạc giao tiếp thay vì trừ điểm nặng lỗi ngập ngừng phát âm."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về độ tin cậy, tính giá trị, tính khách quan và tính công bằng trong tình huống trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về độ tin cậy, tính giá trị, tính khách quan và tính công bằng trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Đề A đạt độ tin cậy cao về mặt ổn định phép đo nhưng thiếu tính giá trị đối với mục tiêu đánh giá kĩ năng Nói giao tiếp của học sinh.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Hệ số tương quan lặp lại cao ($r = 0,94$) cho thấy kết quả Đề A ổn định (độ tin cậy cao), nhưng bài trắc nghiệm ngữ pháp – trọng âm trên máy không đo đúng năng lực sản sinh lời nói giao tiếp (thiếu tính giá trị nội dung và cấu trúc)."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Vì Đề A có độ tin cậy rất cao ($r = 0,94$) nên tự động bảo đảm tính giá trị cao hơn Đề B khi dùng để kết luận năng lực Nói của học sinh.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Độ tin cậy là điều kiện cần nhưng không phải điều kiện đủ của tính giá trị: một phép đo có thể lặp lại rất ổn định (tin cậy cao) nhưng vẫn đo nhầm đối tượng mục tiêu (giá trị thấp).",
        "correction": "Độ tin cậy cao không tự động bảo đảm tính giá trị; một công cụ chỉ có tính giá trị khi đo đúng mục tiêu năng lực cần đánh giá.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc giáo viên điều chỉnh thêm 30 giây chuẩn bị cho học sinh bị nói lắp nhẹ vi phạm nguyên tắc công bằng vì không áp đặt điều kiện thời gian giống hệt nhau cho mọi học sinh.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Tính công bằng trong đánh giá không đồng nghĩa với cào bằng điều kiện một cách cơ học mà đòi hỏi loại bỏ rào cản không liên quan đến năng lực mục tiêu để mọi học sinh đều có cơ hội bộc lộ đúng năng lực thực chất.",
        "correction": "Việc hỗ trợ điều kiện hợp lí cho học sinh có khó khăn đặc thù về phát âm giúp bảo đảm tính công bằng trong đánh giá, không phải là sự thiên vị.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đề B có định hướng tính giá trị phù hợp với mục tiêu kĩ năng Nói nhưng đang bị suy giảm tính khách quan và độ tin cậy giữa người chấm do thiếu tập huấn thống nhất cách vận dụng Rubric.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Hội thoại tình huống bám sát mục tiêu kĩ năng Nói (tính giá trị tốt), song sự chênh lệch lớn giữa hai giám khảo cho thấy độ tin cậy liên giám khảo và tính khách quan chưa được bảo đảm, cần tập huấn chấm mẫu để chuẩn hóa."
      }
   ],
    "takeaway": "**Độ tin cậy** (sự ổn định, nhất quán) là điều kiện cần nhưng không thay thế được **tính giá trị** (đo đúng mục tiêu); đồng thời **tính công bằng** đòi hỏi tạo cơ hội tiếp cận bình đẳng chứ không cào bằng cơ học.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-C1-TF-002",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
   ],
    "sub": "triet-li-xu-huong",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong kế hoạch dạy học học kì II môn **Sinh học lớp 10**, giáo viên phân tích mối quan hệ giữa ba triết lí đánh giá (**Đánh giá kết quả học tập**, **Đánh giá vì học tập**, **Đánh giá là học tập**) với hai hình thức **đánh giá thường xuyên (ĐGTX)** và **đánh giá định kì (ĐGĐK)** qua 3 hoạt động sau:",
    "tasks": [
      "**Hoạt động 1 (trong tiết học):** Sau bài thực hành kính hiển vi, học sinh tự đối chiếu tiêu bản của mình với bảng tiêu chí minh họa, ghi nhật kí học tập nêu 1 lỗi thao tác và tự đề ra cách chỉnh tiêu cự cho lần thực hành sau.",
      "**Hoạt động 2 (sau bài kiểm tra giữa kì – ĐGĐK):** Ngoài việc ghi điểm vào sổ theo quy định, giáo viên thống kê tỉ lệ sai theo từng câu hỏi để nhận diện lỗ hổng về phân bào và điều chỉnh kế hoạch ôn tập tuần kế tiếp.",
      "**Hoạt động 3 (cuối chương):** Giáo viên tổ chức bài kiểm tra 15 phút (lấy điểm ĐGTX) chỉ để chốt cột điểm vào sổ mà không trả bài hay nhận xét lỗi sai cho học sinh."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa ba triết lí đánh giá (đánh giá kết quả học tập, đánh giá vì học tập, đánh giá là học tập) và hình thức ĐGTX, ĐGĐK:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa ba triết lí đánh giá (đánh giá kết quả học tập, đánh giá vì học tập, đánh giá là học tập) và hình thức ĐGTX, ĐGĐK:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Đánh giá thường xuyên đồng nhất tuyệt đối với triết lí Đánh giá vì học tập, còn đánh giá định kì đồng nhất tuyệt đối với triết lí Đánh giá kết quả học tập.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Không thể đồng nhất cơ học hình thức (ĐGTX/ĐGĐK) với triết lí (Đánh giá vì học tập, Đánh giá là học tập và Đánh giá kết quả học tập): một hoạt động ĐGTX có thể mang tính đánh giá là học tập, đánh giá vì học tập hoặc thậm chí bị dùng như đánh giá kết quả học tập (như Hoạt động 3), còn dữ liệu ĐGĐK vẫn có thể khai thác theo triết lí đánh giá vì học tập để điều chỉnh dạy học.",
        "correction": "Ba triết lí đánh giá kết quả học tập, đánh giá vì học tập, đánh giá là học tập phân biệt theo mục đích và vai trò sử dụng thông tin đánh giá, không đồng nhất cơ học 1–1 với hình thức ĐGTX hay ĐGĐK.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hoạt động 1 thể hiện rõ triết lí Đánh giá là học tập vì học sinh giữ vai trò chủ đạo tự đối chiếu tiêu chí, tự phản tư và điều chỉnh chiến lược học tập của bản thân.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Trong Đánh giá là học tập, người học trực tiếp tham gia tự giám sát, phản tư siêu nhận thức và lập kế hoạch cải thiện, biến chính quá trình đánh giá thành một hoạt động học tập."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Hoạt động 2, việc giáo viên khai thác thống kê lỗi sai từ bài kiểm tra giữa kì để điều chỉnh kế hoạch ôn tập cho thấy kết quả ĐGĐK vẫn có thể phục vụ mục đích của triết lí Đánh giá vì học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Dù bài kiểm tra giữa kì là ĐGĐK mang chức năng xác nhận, việc phân tích dữ liệu lỗi sai để điều chỉnh giảng dạy và hỗ trợ học sinh ở giai đoạn kế tiếp đã mở rộng giá trị của nó sang triết lí Đánh giá vì học tập."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Hoạt động 3 chắc chắn thuộc triết lí Đánh giá vì học tập vì được xếp vào cột điểm đánh giá thường xuyên trong sổ theo dõi.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Ở Hoạt động 3, giáo viên chỉ thu bài chấm lấy điểm chốt sổ mà không cung cấp phản hồi hay điều chỉnh dạy học nên về bản chất thực thi vẫn nặng về Đánh giá kết quả học tập, chưa thể hiện triết lí Đánh giá vì học tập.",
        "correction": "Bài kiểm tra 15 phút chỉ chốt điểm mà không phản hồi hay điều chỉnh dạy học vẫn mang bản chất Đánh giá kết quả học tập, chưa thể hiện triết lí Đánh giá vì học tập.",
        "misconceptionTag": "classification-error"
      }
   ],
    "takeaway": "Cần phân biệt rạch ròi **ba triết lí (đánh giá kết quả học tập, đánh giá vì học tập, đánh giá là học tập)** dựa trên mục đích sử dụng minh chứng và vai trò chủ thể, tránh đồng nhất máy móc **đánh giá vì học tập = ĐGTX** hay **đánh giá kết quả học tập = ĐGĐK**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-C2-TF-001",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
   ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong học kì I môn **Ngữ văn lớp 9**, giáo viên tổ chức cho học sinh thực hiện dự án viết và xây dựng **Hồ sơ học tập** kết hợp tự đánh giá và đánh giá đồng đẳng qua 3 hoạt động:",
    "tasks": [
      "**Sản phẩm đơn lẻ cuối chủ đề:** Mỗi học sinh nộp 01 bài nghị luận hoàn chỉnh về một tác phẩm truyện để giáo viên chấm theo Rubric 4 tiêu chí.",
      "**Hồ sơ học tập cả học kì:** Học sinh lưu có chọn lọc 3 chu kì viết (bản nháp, phiếu góp ý đồng đẳng của bạn theo bảng tiêu chí, bản chỉnh sửa cuối và đoạn tự phản tư về sự tiến bộ của bản thân).",
      "**Tổ chức phản hồi đồng đẳng:** Trước khi chấm chéo, giáo viên hướng dẫn lớp thực hành góp ý trên một bài viết mẫu bằng Rubric và yêu cầu mỗi bạn nêu ít nhất 2 điểm đạt và 1 gợi ý chỉnh sửa cụ thể."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp đánh giá qua sản phẩm học tập, hồ sơ học tập và tự đánh giá/đánh giá đồng đẳng:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp đánh giá qua sản phẩm học tập, hồ sơ học tập và tự đánh giá/đánh giá đồng đẳng:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Điểm khác biệt cốt lõi giữa Hồ sơ học tập với đánh giá một sản phẩm học tập đơn lẻ là Hồ sơ học tập tập hợp có chọn lọc chuỗi minh chứng theo tiến trình thời gian gắn với sự tự phản tư của người học.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá qua sản phẩm học tập thường tập trung vào chất lượng một sản phẩm cụ thể, còn Hồ sơ học tập phản ánh bức tranh phát triển theo thời gian qua các minh chứng chọn lọc kèm tự phản tư của học sinh."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Việc hướng dẫn học sinh luyện góp ý trên bài mẫu theo Rubric trước khi đánh giá đồng đẳng giúp nâng cao độ tin cậy của phản hồi và hạn chế nhận xét cảm tính.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tập huấn cách hiểu tiêu chí Rubric trên bài mẫu giúp học sinh nắm chuẩn chất lượng thống nhất, biết đưa phản hồi xây dựng dựa trên minh chứng thay vì khen chê cảm tính."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong Hồ sơ học tập, học sinh chỉ nên lưu các bản chỉnh sửa đạt điểm cao nhất và loại bỏ hoàn toàn bản nháp cùng phiếu góp ý để hồ sơ gọn gàng và thể hiện thành tích tốt nhất.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Nếu loại bỏ toàn bộ bản nháp và phiếu góp ý đồng đẳng, hồ sơ sẽ mất minh chứng về quá trình sửa lỗi và sự tiến bộ theo thời gian (đặc trưng của hồ sơ tiến bộ/quá trình) cũng như cơ sở cho hoạt động tự phản tư.",
        "correction": "Hồ sơ học tập theo định hướng tiến bộ cần lưu chọn lọc cả bản nháp, minh chứng phản hồi, bản chỉnh sửa và tự phản tư để thấy rõ quá trình phát triển của học sinh.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Sự kết hợp giữa Hồ sơ học tập, tự đánh giá và đánh giá đồng đẳng trong tình huống trên thể hiện rõ tinh thần của triết lí Đánh giá là học tập và Đánh giá vì học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Học sinh tự phản tư, tiếp nhận góp ý cụ thể từ bạn và chỉnh sửa bài viết qua nhiều chu kì giúp phát triển năng lực tự học và liên tục cải thiện chất lượng học tập."
      }
   ],
    "takeaway": "**Hồ sơ học tập** vượt lên trên việc chấm một sản phẩm rời rạc nhờ lưu giữ có chọn lọc **tiến trình phát triển** kết hợp **tự phản tư** và **đánh giá đồng đẳng có hướng dẫn theo tiêu chí**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-002",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2"
   ],
    "sub": "van-ban-phap-li",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong buổi tập huấn liên cấp giữa trường Tiểu học (áp dụng **Thông tư 27/2020/TT-BGDĐT**) và trường THCS (áp dụng **Thông tư 22/2021/TT-BGDĐT**), hai tổ chuyên môn trao đổi 3 tình huống vận dụng quy định đánh giá trong lớp học:",
    "tasks": [
      "**Tình huống 1 (Lớp 3 – Tiểu học):** Giáo viên dự kiến tổ chức bài kiểm tra định kì có điểm số ở cả 4 mốc (giữa HK I, cuối HK I, giữa HK II, cuối năm học) cho môn Toán và Tiếng Việt để theo dõi sát tiến độ.",
      "**Tình huống 2 (Lớp 8 – THCS):** Học sinh Nam có kết quả học tập học kì I đạt mức Khá, kết quả rèn luyện đạt mức Tốt; môn Giáo dục thể chất đạt mức Đạt và môn Toán có điểm trung bình 6,8.",
      "**Tình huống 3 (Lớp 5 – Tiểu học):** Cuối học kì I, giáo viên tổng hợp đánh giá định kì về phẩm chất và năng lực của học sinh bằng 3 mức: Tốt, Đạt, Cần cố gắng."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định pháp lí sau khi đối chiếu Thông tư 27/2020/TT-BGDĐT và Thông tư 22/2021/TT-BGDĐT:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định pháp lí sau khi đối chiếu Thông tư 27/2020/TT-BGDĐT và Thông tư 22/2021/TT-BGDĐT:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Tình huống 1, việc tổ chức bài kiểm tra định kì có điểm số ở cả giữa học kì I và giữa học kì II đối với học sinh lớp 3 là đúng quy định của Thông tư 27/2020/TT-BGDĐT.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Theo Thông tư 27/2020/TT-BGDĐT, bài kiểm tra định kì vào giữa học kì I và giữa học kì II đối với môn Tiếng Việt, Toán chỉ thực hiện ở lớp 4 và lớp 5; ở lớp 1, 2, 3 chỉ có bài kiểm tra định kì vào cuối học kì I và cuối năm học.",
        "correction": "Theo Thông tư 27/2020/TT-BGDĐT, học sinh lớp 3 chỉ làm bài kiểm tra định kì vào cuối học kì I và cuối năm học; bài kiểm tra giữa kì I và giữa kì II chỉ áp dụng cho lớp 4 và lớp 5.",
        "misconceptionTag": "timing-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, để đạt danh hiệu Học sinh Giỏi ở cấp THCS, học sinh phải có kết quả rèn luyện cả năm mức Tốt, kết quả học tập cả năm mức Tốt và ít nhất 6 môn đánh giá bằng điểm số có ĐTBmcn từ 9,0 trở lên.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Điều kiện có ít nhất 6 môn đánh giá bằng nhận xét kết hợp điểm số đạt ĐTBmcn từ 9,0 trở lên là điều kiện của danh hiệu **Học sinh Xuất sắc** (không phải Học sinh Giỏi); danh hiệu Học sinh Giỏi yêu cầu kết quả rèn luyện cả năm mức Tốt và kết quả học tập cả năm mức Tốt.",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, danh hiệu Học sinh Giỏi yêu cầu kết quả rèn luyện cả năm mức Tốt và kết quả học tập cả năm mức Tốt; yêu cầu thêm ít nhất 6 môn đạt ĐTBmcn từ 9,0 trở lên là tiêu chuẩn danh hiệu Học sinh Xuất sắc.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ở Tình huống 3, việc giáo viên lớp 5 đánh giá định kì về phẩm chất và năng lực học sinh theo 3 mức (Tốt, Đạt, Cần cố gắng) là hoàn toàn đúng quy định của Thông tư 27/2020/TT-BGDĐT.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 27/2020/TT-BGDĐT quy định đánh giá định kì về sự hình thành và phát triển phẩm chất chủ yếu, năng lực cốt lõi ở tiểu học theo 3 mức: Tốt, Đạt, Cần cố gắng."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Ở Tình huống 2, nếu học kì II học sinh Nam giữ nguyên mức đánh giá các môn và có điểm trung bình môn Toán đạt 7,4 thì điểm trung bình cả năm môn Toán của em sẽ được tính bằng trung bình cộng giản đơn của hai học kì: (6,8 + 7,4) / 2 = 7,1.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Theo Điều 9 Thông tư 22/2021/TT-BGDĐT, điểm trung bình môn cả năm được tính theo công thức $\\text{ĐTBmcn} = (\\text{ĐTBmhk1} + 2 \\times \\text{ĐTBmhk2}) / 3$, trong đó học kì II có hệ số 2 (tức $(6,8 + 2 \\times 7,4) / 3 = 7,2$).",
        "correction": "Theo Thông tư 22/2021/TT-BGDĐT, điểm trung bình môn cả năm tính theo trọng số học kì II hệ số 2: ĐTBmcn = (ĐTBmhk1 + 2 × ĐTBmhk2) / 3, tức bằng 7,2.",
        "misconceptionTag": "threshold-error"
      }
   ],
    "takeaway": "Cần nắm chắc ranh giới quy định giữa **Thông tư 27/2020** (Tiểu học: kiểm tra giữa kì chỉ ở lớp 4–5; phẩm chất, năng lực 3 mức) và **Thông tư 22/2021** (THCS/THPT: ĐTBmcn tính HKII hệ số 2; phân biệt Học sinh Giỏi và Học sinh Xuất sắc).",
    "source": "Thông tư 27/2020/TT-BGDĐT; Thông tư 22/2021/TT-BGDĐT; Giáo trình COMM005 — Chương 2"
  },
  {
    "id": "COMM005-C3-TF-001",
    "type": "true_false",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1"
   ],
    "sub": "bai-tap-de-kt",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Sau khi tổ chức kiểm tra thử nghiệm đề trắc nghiệm khách quan môn **Hóa học lớp 10** cho 120 học sinh (chia nhóm 27% điểm cao nhất và 27% điểm thấp nhất), tổ chuyên môn phân tích hồ sơ đề và dữ liệu câu hỏi thu được kết quả sau:",
    "tasks": [
      "**Hồ sơ thiết kế:** Đề kiểm tra có đủ ma trận phân bổ tỉ lệ Biết 40% – Hiểu 30% – Vận dụng 30% và bản đặc tả nêu rõ yêu cầu cần đạt, chỉ báo hành vi đo lường cho từng câu hỏi.",
      "**Phân tích Câu 12 (4 phương án A, B, C, D; đáp án đúng là B):** Tỉ lệ trả lời đúng $p = 0,55$, chỉ số phân biệt $D = 0,42$; các phương án nhiễu A, C, D đều được nhóm điểm thấp chọn nhiều hơn nhóm điểm cao.",
      "**Phân tích Câu 19 (4 phương án A, B, C, D; đáp án đúng là C):** Tỉ lệ trả lời đúng $p = 0,48$, chỉ số phân biệt $D = -0,18$; phương án nhiễu A được nhóm điểm cao chọn nhiều hơn hẳn nhóm điểm thấp, còn phương án D không có học sinh nào chọn (0%)."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về ma trận, bản đặc tả và phân tích câu hỏi trắc nghiệm trong tình huống trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về ma trận, bản đặc tả và phân tích câu hỏi trắc nghiệm trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Việc lập song song ma trận đề và bản đặc tả giúp bảo đảm tính giá trị nội dung của đề kiểm tra, tránh tình trạng câu hỏi lệch khỏi yêu cầu cần đạt hoặc sai cấp độ tư duy.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Ma trận kiểm soát tỉ trọng nội dung – mức độ tư duy, còn bản đặc tả cụ thể hóa hành vi đo lường từ yêu cầu cần đạt, là cơ sở kĩ thuật trực tiếp bảo đảm tính giá trị nội dung của đề kiểm tra."
      },
      {
        "id": "b",
        "key": "b",
        "text": "Câu 19 đạt chất lượng tâm trắc học tốt vì có độ khó trung bình lí tưởng ($p = 0,48$) nên chỉ cần giữ nguyên đưa vào ngân hàng câu hỏi chuẩn hóa.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Dù độ khó $p = 0,48$ nằm ở mức trung bình, Câu 19 có chỉ số phân biệt âm ($D = -0,18$, nhóm yếu làm đúng nhiều hơn nhóm giỏi), phương án nhiễu A gây bẫy ngược nhóm giỏi và phương án D không hoạt động (0% chọn) nên câu hỏi bị lỗi nghiêm trọng, phải loại bỏ hoặc biên tập lại hoàn toàn.",
        "correction": "Câu 19 không đạt chất lượng vì có chỉ số phân biệt âm (D = -0,18), phương án nhiễu A phân biệt ngược và phương án D không có tác dụng gây nhiễu, cần rà soát lại đáp án hoặc biên tập lại.",
        "misconceptionTag": "partial-truth"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Câu 12 là câu hỏi trắc nghiệm có chất lượng tốt vì có độ khó vừa phải ($p = 0,55$), độ phân biệt cao ($D = 0,42$) và các phương án nhiễu đều hoạt động hiệu quả.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Câu 12 đạt chuẩn tâm trắc học: độ khó nằm trong vùng tối ưu ($0,30$–$0,70$), chỉ số phân biệt $D \\ge 0,40$ (phân biệt rất tốt giữa nhóm năng lực cao và thấp) và cả ba phương án nhiễu đều thu hút nhóm điểm thấp nhiều hơn."
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong phân tích câu hỏi trắc nghiệm, một phương án nhiễu không có học sinh nào chọn (0%) như phương án D của Câu 19 là phương án nhiễu tối ưu vì không gây hiểu nhầm cho học sinh giỏi.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Một phương án nhiễu đạt chuẩn phải có tính hợp lí bề mặt để thu hút những học sinh chưa nắm chắc kiến thức; phương án có 0% người chọn là phương án nhiễu \"chết\" (vô dụng), làm giảm số lựa chọn thực tế và tăng xác suất đoán mò.",
        "correction": "Phương án nhiễu không có học sinh nào chọn (0%) là phương án nhiễu không hiệu quả, cần được thay thế bằng một sai lầm phổ biến có tính hợp lí bề mặt.",
        "misconceptionTag": "reversal"
      }
   ],
    "takeaway": "Đánh giá chất lượng đề kiểm tra cần kết hợp **thiết kế chuẩn (Ma trận + Bản đặc tả)** với **phân tích định lượng câu hỏi** (độ khó $p$, chỉ số phân biệt $D > 0$ và hiệu quả hoạt động của các phương án nhiễu).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 3"
  },
  {
    "id": "COMM005-C3-TF-002",
    "type": "true_false",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
   ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề **Thiết kế và thuyết trình dự án STEM: Đèn học chống cận** (Công nghệ lớp 8), giáo viên lựa chọn và thiết kế 3 công cụ đánh giá quá trình và sản phẩm sau:",
    "tasks": [
      "**Công cụ 1 (Bảng kiểm):** Gồm 6 mục Có/Không kiểm tra các bước an toàn điện tối thiểu trước khi cấp nguồn cho mạch đèn (ngắt nguồn trước khi nối dây, bọc cách điện mối nối, kiểm tra điện áp định mức...).",
      "**Công cụ 2 (Thang đánh giá mô tả 4 mức):** Dùng để quan sát tần suất và mức độ chủ động hợp tác của từng thành viên trong các buổi làm việc nhóm (Chưa bao giờ – Thỉnh thoảng – Thường xuyên – Luôn luôn, kèm mô tả hành vi).",
      "**Công cụ 3 (Rubric phân tích):** Gồm 4 tiêu chí độc lập (Tính khoa học của mạch, Độ sáng an toàn, Tính thẩm mĩ, Kĩ năng thuyết trình), mỗi tiêu chí mô tả tường minh 4 mức độ chất lượng và được công bố từ tiết đầu dự án."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc lựa chọn và thiết kế Bảng kiểm, Thang đánh giá và Rubric trong tình huống trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về việc lựa chọn và thiết kế Bảng kiểm, Thang đánh giá và Rubric trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Để đánh giá đồng bộ hơn, giáo viên nên thay Công cụ 1 (Bảng kiểm) bằng Rubric phân tích 4 mức cho các thao tác an toàn điện như \"ngắt nguồn trước khi nối dây\".",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Các bước an toàn điện mang tính nhị phân (đã thực hiện đúng quy tắc hay chưa, không có mức \"ngắt nguồn một phần\"), nên Bảng kiểm (Có/Không) là công cụ phù hợp và chính xác nhất; dùng Rubric 4 mức ở đây là không cần thiết và sai bản chất tiêu chí.",
        "correction": "Bảng kiểm (Có/Không) là công cụ phù hợp nhất cho các bước an toàn điện mang tính nhị phân, không nên thay bằng Rubric 4 mức.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Công cụ 2 (Thang đánh giá mô tả 4 mức) khắc phục được hạn chế nhị phân của bảng kiểm khi cần ghi nhận tần suất và mức độ biểu hiện của hành vi hợp tác nhóm.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Khi cần đo mức độ hoặc tần suất thực hiện hành vi (thay vì chỉ Có/Không), Thang đánh giá có mô tả hành vi đi kèm giúp ghi nhận sắc thái biểu hiện chính xác và nhất quán hơn."
      },
      {
        "id": "c",
        "key": "c",
        "text": "Công cụ 3 (Rubric phân tích) có nhược điểm lớn là không thể giúp học sinh biết rõ sản phẩm của mình mạnh ở tiêu chí nào và yếu ở tiêu chí nào so với Rubric tổng thể.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Điều này bị đảo ngược: chính **Rubric phân tích** mới có ưu thế vượt trội trong việc cung cấp phản hồi chi tiết theo từng tiêu chí riêng lẻ để học sinh biết rõ điểm mạnh, điểm yếu; còn Rubric tổng thể chỉ chấm một mức chung nên ít thông tin chẩn đoán chi tiết hơn.",
        "correction": "Rubric phân tích có ưu thế cung cấp phản hồi chi tiết theo từng tiêu chí giúp học sinh nhận diện rõ điểm mạnh và điểm yếu, tốt hơn Rubric tổng thể trong đánh giá vì học tập.",
        "misconceptionTag": "reversal"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc phối hợp cả ba công cụ (Bảng kiểm cho an toàn quy trình, Thang đánh giá cho hợp tác quá trình, Rubric phân tích công bố trước cho sản phẩm) bảo đảm sự tương thích giữa mục tiêu đánh giá với đặc trưng từng công cụ.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Mỗi công cụ được đặt đúng vai trò: Bảng kiểm xác nhận bước bắt buộc an toàn, Thang đánh giá đo mức độ hợp tác xuyên suốt quá trình, và Rubric phân tích công bố trước vừa định hướng sản phẩm vừa tạo căn cứ phản hồi cụ thể."
      }
   ],
    "takeaway": "Lựa chọn công cụ đánh giá phải dựa trên bản chất chỉ báo: **Bảng kiểm** cho thao tác nhị phân Có/Không, **Thang đo** cho tần suất/mức độ hành vi, và **Rubric phân tích** cho sản phẩm phức hợp cần phản hồi chi tiết theo từng tiêu chí.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-C1-TF-003",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1"
   ],
    "sub": "nang-luc-pham-chat",
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Trong buổi sinh hoạt chuyên môn về **Chương trình GDPT 2018**, tổ giáo viên lập bảng đối chiếu giữa **Đánh giá theo định hướng phát triển năng lực (Cột A)** và **Đánh giá tiếp cận nội dung – kiến thức, kĩ năng (Cột B)** theo 4 phương diện cơ bản sau:",
    "tasks": [
      "**Phương diện 1 – Mục đích chủ yếu nhất:** Cột A hướng tới đánh giá khả năng vận dụng kiến thức, kĩ năng đã học vào giải quyết vấn đề thực tiễn và vì sự tiến bộ của người học; Cột B chủ yếu xác định mức độ đạt kiến thức, kĩ năng theo mục tiêu chương trình và phân loại, xếp hạng.",
      "**Phương diện 2 – Ngữ cảnh đánh giá:** Cột A gắn với bối cảnh thực tiễn đời sống có ý nghĩa; Cột B gắn chủ yếu với nội dung kiến thức hàn lâm trong sách giáo khoa.",
      "**Phương diện 3 – Nội dung đánh giá:** Cột A đánh giá sự tích hợp kiến thức, kĩ năng, thái độ trong hành động thực hiện nhiệm vụ; Cột B tập trung kiểm tra các đơn vị kiến thức, kĩ năng riêng lẻ.",
      "**Phương diện 4 – Kết quả đánh giá:** Cột A chú trọng độ khó, độ phức tạp của nhiệm vụ mà học sinh hoàn thành; Cột B chú trọng số lượng câu hỏi, bài tập trả lời đúng."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng đối chiếu hai định hướng đánh giá:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng đối chiếu hai định hướng đánh giá:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Đánh giá theo định hướng phát triển năng lực loại bỏ việc kiểm tra kiến thức, kĩ năng nền tảng vì chỉ quan tâm đến thái độ và hành vi giao tiếp của học sinh.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Kiến thức và kĩ năng nền tảng là thành tố cấu thành không thể thiếu của năng lực; đánh giá năng lực không loại bỏ kiến thức, kĩ năng mà đánh giá khả năng huy động, tích hợp chúng để giải quyết vấn đề thực tiễn.",
        "correction": "Đánh giá phát triển năng lực vẫn coi trọng kiến thức, kĩ năng nền tảng nhưng kiểm tra chúng trong sự tích hợp và vận dụng vào tình huống thực tiễn.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Một dấu hiệu phân biệt rõ giữa hai định hướng là đánh giá năng lực coi trọng độ khó và độ phức tạp của nhiệm vụ học sinh hoàn thành, thay vì chỉ đếm số câu trả lời đúng rời rạc.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Khi đánh giá năng lực, mức độ phát triển được thể hiện qua việc học sinh xử lí được nhiệm vụ ở bậc phức tạp nào; ngược lại, tiếp cận nội dung truyền thống thường đo bằng tổng số câu hỏi, bài tập làm đúng.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Việc thiết kế bài tập gắn với bối cảnh đời sống thực tiễn giúp đánh giá năng lực có tính giá trị cao hơn so với chỉ yêu cầu học sinh chép lại định nghĩa từ sách giáo khoa.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Năng lực chỉ bộc lộ rõ qua hành động giải quyết nhiệm vụ trong ngữ cảnh có ý nghĩa; yêu cầu chép lại định nghĩa chỉ đo được trí nhớ tái hiện kiến thức rời rạc.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Trong đánh giá theo định hướng phát triển năng lực, giáo viên chỉ được phép tổ chức đánh giá vào cuối học kì để có đủ dữ liệu tổng hợp.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Đánh giá năng lực diễn ra liên tục trong suốt quá trình học tập (đánh giá thường xuyên kết hợp đánh giá định kì) nhằm theo dõi sự tiến bộ và kịp thời hỗ trợ người học.",
        "correction": "Đánh giá theo định hướng phát triển năng lực được tiến hành ở mọi thời điểm của quá trình dạy học, kết hợp chặt chẽ giữa đánh giá thường xuyên và đánh giá định kì.",
        "misconceptionTag": "timing-error"
      }
   ],
    "takeaway": "**Đánh giá phát triển năng lực** không đối lập hay xóa bỏ kiến thức, kĩ năng mà đặt chúng vào **ngữ cảnh thực tiễn**, đo lường qua **độ khó nhiệm vụ** và thực hiện liên tục vì sự tiến bộ của học sinh.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1; Chương trình GDPT 2018"
  },
  {
    "id": "COMM005-C1-TF-004",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1"
   ],
    "sub": "loai-hinh",
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Một nhóm sinh viên sư phạm lập bảng phân loại các **loại hình đánh giá trong giáo dục** theo từng tiêu chí (thời điểm – mục đích, chuẩn tham chiếu và phạm vi thực hiện) với 4 ghi chú sau:",
    "tasks": [
      "**Ghi chú 1 (Theo mục đích – thời điểm):** Đánh giá chẩn đoán thực hiện trước khi dạy chủ đề mới; đánh giá quá trình diễn ra trong khi dạy học; đánh giá tổng kết thực hiện sau một giai đoạn học tập.",
      "**Ghi chú 2 (Theo chuẩn tham chiếu):** Đánh giá theo tiêu chí so sánh kết quả của học sinh với yêu cầu cần đạt đã xác định trước; đánh giá theo tiêu chuẩn so sánh vị trí của học sinh với mặt bằng chung của nhóm dự thi.",
      "**Ghi chú 3 (Theo phạm vi):** Đánh giá trên lớp học do giáo viên và học sinh trực tiếp triển khai; đánh giá trên diện rộng do cơ quan quản lí giáo dục tổ chức trên mẫu lớn bằng công cụ chuẩn hóa.",
      "**Ghi chú 4 (Mối quan hệ):** Một kì thi chọn đội tuyển học sinh giỏi cấp tỉnh lấy 10 em có điểm cao nhất là ví dụ tiêu biểu cho đánh giá theo tiêu chí."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về các loại hình đánh giá trong bảng ghi chú:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về các loại hình đánh giá trong bảng ghi chú:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ghi chú 1 mô tả chính xác thứ tự thời điểm của ba loại hình: đánh giá chẩn đoán (đầu vào), đánh giá quá trình (trong khi học) và đánh giá tổng kết (cuối giai đoạn).",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Đánh giá chẩn đoán giúp xác định kiến thức nền và khó khăn ban đầu trước khi dạy; đánh giá quá trình hỗ trợ điều chỉnh trong khi học; đánh giá tổng kết xác nhận mức độ đạt mục tiêu sau một giai đoạn.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Theo Ghi chú 2, khi giáo viên đối chiếu bài làm của học sinh với yêu cầu cần đạt của Chương trình GDPT 2018 để kết luận mức độ hoàn thành là đang thực hiện đánh giá theo tiêu chí.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá theo tiêu chí lấy hệ thống yêu cầu cần đạt hoặc tiêu chuẩn chất lượng xác định trước làm thước đo, không phụ thuộc vào thứ hạng cao hay thấp so với các bạn khác trong lớp.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Ghi chú 4 là nhận định đúng vì kì thi chọn 10 học sinh có điểm cao nhất cấp tỉnh dựa trên điểm số bài thi làm tiêu chí tuyển chọn.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Kì thi chọn 10 thí sinh có điểm cao nhất trong nhóm dự thi thực chất là đánh giá theo tiêu chuẩn (xếp hạng tương đối giữa các thí sinh), không phải đánh giá theo tiêu chí.",
        "correction": "Kì thi lấy 10 thí sinh có điểm cao nhất là đánh giá theo tiêu chuẩn (so sánh vị trí tương đối trong nhóm), không phải đánh giá theo tiêu chí.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Đánh giá trên diện rộng có thể thay thế vai trò của đánh giá trên lớp học vì sử dụng bộ đề chuẩn hóa có độ tin cậy cao hơn.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Đánh giá trên diện rộng phục vụ hoạch định chính sách và giám sát chất lượng hệ thống ở tầm vĩ mô, không thể cung cấp phản hồi tức thời, cá nhân hóa từng ngày như đánh giá trên lớp học.",
        "correction": "Đánh giá trên diện rộng và đánh giá trên lớp học có mục đích khác nhau và bổ trợ cho nhau, không thể thay thế lẫn nhau.",
        "misconceptionTag": "scope-confusion"
      }
   ],
    "takeaway": "Cần phân biệt rạch ròi các cặp loại hình: **chẩn đoán – quá trình – tổng kết**, **theo tiêu chí – theo chuẩn** (đối chiếu YCCĐ vs xếp hạng nhóm) và **trên lớp học – diện rộng**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
  },
  {
    "id": "COMM005-C1-TF-005",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2"
   ],
    "sub": "vai-tro-chuc-nang",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Sau bài kiểm tra giữa học kì I môn **Toán lớp 8** (cùng đề, cùng thang chấm 10 điểm), giáo viên thống kê bảng dữ liệu của hai lớp (mỗi lớp 40 học sinh) để phân tích và thực hiện các chức năng đánh giá:",
    "tasks": [
      "**Lớp 8A (40 HS):** Điểm từ 8,0 trở lên: 12 HS (30%); từ 6,5 đến 7,9: 16 HS (40%); từ 5,0 đến 6,4: 10 HS (25%); dưới 5,0: 2 HS (5%). Tỉ lệ làm đúng phần nhận biết: 92%, phần vận dụng giải toán thực tế: 68%.",
      "**Lớp 8B (40 HS):** Điểm từ 8,0 trở lên: 5 HS (12,5%); từ 6,5 đến 7,9: 11 HS (27,5%); từ 5,0 đến 6,4: 14 HS (35%); dưới 5,0: 10 HS (25%). Tỉ lệ làm đúng phần nhận biết: 85%, phần vận dụng giải toán thực tế: 34%.",
      "**Hành động sau kiểm tra của giáo viên:** Ở lớp 8B, giáo viên giữ nguyên tiến độ dạy bài mới, chỉ công bố điểm xếp hạng từ cao xuống thấp trước lớp để nhắc nhở 10 học sinh dưới 5,0 tự cố gắng."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân tích dữ liệu và chức năng của đánh giá trong tình huống trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về phân tích dữ liệu và chức năng của đánh giá trong tình huống trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Dữ liệu bảng thống kê cho thấy lỗ hổng nổi bật nhất của lớp 8B không nằm ở mức nhận biết cơ bản mà tập trung ở kĩ năng vận dụng giải toán thực tế (chỉ đạt 34%).",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tỉ lệ làm đúng phần nhận biết của lớp 8B vẫn khá cao (85%), trong khi phần vận dụng thực tế tụt xuống chỉ còn 34%, cho thấy điểm nghẽn chính nằm ở bước chuyển hóa kiến thức vào bài toán thực tế.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hành động công bố xếp hạng điểm từ cao xuống thấp và giữ nguyên tiến độ dạy ở lớp 8B đã phát huy tốt chức năng điều chỉnh và động viên của đánh giá.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Việc giữ nguyên tiến độ mà không dạy bù phần vận dụng thực tế cho thấy giáo viên chưa thực hiện chức năng điều chỉnh dạy học; đồng thời công bố xếp hạng điểm công khai dễ gây tâm lí tự ti cho nhóm 10 học sinh dưới 5,0, đi ngược chức năng động viên, khích lệ.",
        "correction": "Giáo viên cần sử dụng dữ liệu lỗi sai để điều chỉnh kế hoạch dạy học (tăng cường hướng dẫn bài toán thực tế cho lớp 8B) và phản hồi riêng mang tính xây dựng thay vì công bố xếp hạng.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Phân tích tỉ lệ làm đúng theo từng nhóm mục tiêu (nhận biết so với vận dụng) giúp dữ liệu bài kiểm tra giữa kì phát huy thêm chức năng chẩn đoán và định hướng dạy học.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Khi bóc tách kết quả theo mục tiêu thay vì chỉ nhìn điểm tổng, giáo viên chẩn đoán chính xác học sinh đang vướng ở khâu nào để định hướng nội dung ôn tập và hỗ trợ phân hóa.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Tỉ lệ học sinh đạt từ 5,0 điểm trở lên của lớp 8A (95%) cao hơn lớp 8B (75%), là căn cứ định lượng phục vụ chức năng xác nhận mức độ đạt mục tiêu học kì của từng lớp.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thống kê tỉ lệ đạt từ 5,0 trở lên ở lớp 8A là $38/40 = 95\\%$ và lớp 8B là $30/40 = 75\\%$, phản ánh trực tiếp chức năng xác nhận (xác định thực trạng đạt mục tiêu) của đánh giá.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "Dữ liệu kiểm tra chỉ thực sự có giá trị giáo dục khi không dừng lại ở **chức năng xác nhận điểm số** mà được phân tích theo mục tiêu để phục vụ **chẩn đoán, điều chỉnh dạy học và động viên người học**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"
  },
  {
    "id": "COMM005-C1-TF-006",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1"
   ],
    "sub": "khai-niem",
    "difficulty": 2,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Khi biên soạn tài liệu tập huấn nội bộ về **Đánh giá trong giáo dục**, một giáo viên viết 4 nhận định về mối quan hệ giữa các khái niệm **Kiểm tra**, **Đo lường**, **Đánh giá** và **Trắc nghiệm**:",
    "tasks": [
      "**Nhận định 1:** Đo lường trong giáo dục là quá trình thu thập thông tin định lượng về mức độ đạt được của người học (như điểm số, số lỗi sai, thời gian hoàn thành) và tự nó đã bao hàm phán xét giá trị sư phạm.",
      "**Nhận định 2:** Đánh giá trong giáo dục có phạm vi rộng hơn kiểm tra và đo lường, vì đánh giá sử dụng cả thông tin định lượng lẫn định tính để nhận xét, phán xét giá trị và ra quyết định sư phạm.",
      "**Nhận định 3:** Thuật ngữ Trắc nghiệm trong giáo dục chỉ dùng để gọi các câu hỏi chọn một đáp án đúng A, B, C, D chấm bằng máy, không bao gồm bài kiểm tra tự luận.",
      "**Nhận định 4:** Kiểm tra là quá trình thu thập thông tin, minh chứng về kết quả học tập của học sinh làm cơ sở đầu vào cho hoạt động đánh giá."
   ],
    "question": "Hãy thẩm định tính Đúng hoặc Sai của các nhận định sau đối với 4 phát biểu trong tài liệu tập huấn:",
    "prompt": "Hãy thẩm định tính Đúng hoặc Sai của các nhận định sau đối với 4 phát biểu trong tài liệu tập huấn:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Nhận định 1 là chính xác vì bất kì con số đo lường nào (chẳng hạn 7 điểm) đều tự mang sẵn kết luận học sinh đó đạt hay chưa đạt mà không cần chuẩn đối chiếu.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Đo lường chỉ gán giá trị định lượng cho thuộc tính cần đo (ví dụ: 7 điểm, 14/20 câu đúng); việc đối chiếu với mục tiêu, tiêu chí để phán xét giá trị (đạt, tiến bộ hay cần hỗ trợ) là bản chất của đánh giá.",
        "correction": "Đo lường chỉ cung cấp dữ liệu định lượng khách quan; phán xét giá trị dựa trên chuẩn hoặc mục tiêu là chức năng của đánh giá, không phải của đo lường.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Nhận định 2 phản ánh đúng bản chất của đánh giá trong giáo dục khi kết hợp minh chứng định lượng với định tính để đưa ra nhận định và quyết định cải thiện.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Đánh giá bao trùm cả thu thập minh chứng (qua kiểm tra, đo lường, quan sát định tính), phân tích đối chiếu với mục tiêu và đưa ra phán xét giá trị phục vụ quyết định giáo dục.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Nhận định 3 là chính xác vì theo thuật ngữ chuyên môn, tự luận và trắc nghiệm là hai phạm trù tách biệt nhau.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Theo nghĩa rộng trong đo lường giáo dục, trắc nghiệm (test) là một công cụ hay quy trình hệ thống để đo lường hành vi, năng lực, bao gồm cả trắc nghiệm tự luận và trắc nghiệm khách quan (nhiều lựa chọn, đúng/sai, ghép đôi, điền vào chỗ trống...).",
        "correction": "Trong đo lường giáo dục, trắc nghiệm bao gồm cả trắc nghiệm khách quan và trắc nghiệm tự luận, không chỉ giới hạn ở câu hỏi nhiều lựa chọn A, B, C, D.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Nhận định 4 xác định đúng vai trò của kiểm tra là khâu thu thập thông tin, minh chứng làm căn cứ cho quá trình đánh giá.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Kiểm tra tổ chức các hoạt động, bài tập hoặc quan sát để thu thập bằng chứng thực tế về quá trình và kết quả học tập, từ đó cung cấp đầu vào tin cậy cho hoạt động đánh giá.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "Cần nắm vững chuỗi quan hệ bao hàm: **Kiểm tra** (thu thập minh chứng) và **Đo lường** (lượng hóa kết quả) là cơ sở đầu vào cho **Đánh giá** (phán xét giá trị và ra quyết định sư phạm).",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"
  },
  {
    "id": "COMM005-C1-TF-007",
    "type": "true_false",
    "topic": "chuong1",
    "topics": [
      "chuong1",
      "chuong2",
      "chuong3"
   ],
    "sub": "quy-trinh-8-buoc",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Một tổ chuyên môn xây dựng **quy trình đánh giá chủ đề liên môn** (Khoa học tự nhiên – Công nghệ lớp 8) nhưng đã mắc một số sai sót về trình tự và kĩ thuật trong bản dự thảo gồm 4 khâu sau:",
    "tasks": [
      "**Khâu 1:** Chọn sẵn công cụ là đề trắc nghiệm 25 câu nhiều lựa chọn và 01 Rubric thuyết trình trước, sau đó mới rà soát lại yêu cầu cần đạt của chủ đề để ghép vào cho khớp.",
      "**Khâu 2:** Xác định mục tiêu đánh giá chỉ ghi chung chung là \"nắm vững kiến thức về năng lượng và có ý thức tiết kiệm điện\", không nêu chỉ báo hành vi quan sát được.",
      "**Khâu 3:** Thu thập minh chứng bằng cách kết hợp quan sát thực hành, hỏi – đáp trên lớp và chấm sản phẩm mô hình theo bảng tiêu chí đã thống nhất.",
      "**Khâu 4:** Sau khi chấm xong, giáo viên chỉ nhập điểm vào sổ điện tử, không phân tích lỗi sai phổ biến và không sử dụng kết quả để điều chỉnh kế hoạch dạy học chủ đề tiếp theo."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định thẩm định quy trình đánh giá liên chương trong dự thảo trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định thẩm định quy trình đánh giá liên chương trong dự thảo trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Khâu 1 là cách làm linh hoạt, giúp tiết kiệm thời gian thiết kế vì trong quy trình đánh giá có thể chọn công cụ trước rồi mới xác định mục tiêu đánh giá sau.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Bước đầu tiên bắt buộc của quy trình đánh giá là xác định mục tiêu đánh giá xuất phát từ yêu cầu cần đạt; việc chọn phương pháp và thiết kế công cụ phải đi sau để bảo đảm đo đúng mục tiêu.",
        "correction": "Phải xác định rõ mục tiêu đánh giá từ yêu cầu cần đạt trước, sau đó mới lựa chọn phương pháp và xây dựng công cụ đánh giá tương thích.",
        "misconceptionTag": "sequence-error"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Mục tiêu đánh giá ở Khâu 2 đã đạt chuẩn kĩ thuật vì bao quát đủ cả hai mặt kiến thức (\"nắm vững\") và thái độ (\"có ý thức\").",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Các động từ \"nắm vững\" và \"có ý thức\" quá trừu tượng, không quan sát và đo lường trực tiếp được; mục tiêu đánh giá cần diễn đạt bằng động từ hành động cụ thể, có thể kiểm chứng bằng minh chứng.",
        "correction": "Mục tiêu đánh giá ở Khâu 2 cần được cụ thể hóa thành các chỉ báo hành vi quan sát, đo lường được (như giải thích được, tính toán được, đề xuất và thực hiện được biện pháp tiết kiệm điện).",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Khâu 3 là điểm hợp lí nhất trong dự thảo vì đã đa dạng hóa phương pháp thu thập minh chứng (quan sát, hỏi – đáp, sản phẩm) phù hợp với tính chất thực hành của chủ đề liên môn.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Chủ đề tích hợp KHTN – Công nghệ đòi hỏi vừa đánh giá quá trình thao tác vừa đánh giá sản phẩm và hiểu biết lí thuyết; việc phối hợp quan sát, hỏi – đáp và sản phẩm bảo đảm nguyên tắc đa dạng và toàn diện.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc bỏ qua phân tích lỗi sai và không điều chỉnh dạy học ở Khâu 4 đã cắt đứt khâu phản hồi và sử dụng kết quả đánh giá, làm suy giảm ý nghĩa của triết lí Đánh giá vì học tập.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Trong quy trình đánh giá hiện đại, xử lí kết quả phải đi liền với phản hồi cho người học và sử dụng dữ liệu để điều chỉnh hoạt động dạy học; chỉ nhập điểm vào sổ khiến đánh giá dừng ở mức tổng kết đơn thuần.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "Quy trình đánh giá chuẩn phải đi theo mạch logic: **Xác định mục tiêu đo lường được $\\rightarrow$ Chọn phương pháp & công cụ tương thích $\\rightarrow$ Thu thập minh chứng đa dạng $\\rightarrow$ Xử lí, phản hồi và điều chỉnh dạy học**.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-003",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2"
   ],
    "sub": "hinh-thuc-dgtx-dgdk",
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Trong tài liệu hướng dẫn thực hiện **Thông tư 22/2021/TT-BGDĐT**, tổ chuyên môn lập bảng so sánh hai hình thức **Đánh giá thường xuyên (ĐGTX)** và **Đánh giá định kì (ĐGĐK)** trên 4 tiêu chí sau:",
    "tasks": [
      "**Mục đích chính:** ĐGTX theo dõi tiến trình học tập, kịp thời phát hiện khó khăn để điều chỉnh hoạt động dạy và học; ĐGĐK đánh giá mức độ đạt yêu cầu cần đạt sau một giai đoạn học tập.",
      "**Thời điểm thực hiện:** ĐGTX diễn ra liên tục trong suốt quá trình dạy học; ĐGĐK thực hiện theo mốc quy định (giữa học kì và cuối học kì).",
      "**Chủ thể đánh giá:** ĐGTX huy động đa dạng chủ thể (giáo viên, học sinh tự đánh giá, bạn học đánh giá đồng đẳng, cha mẹ học sinh); ĐGĐK chủ yếu do giáo viên và nhà trường thực hiện theo quy định.",
      "**Hình thức thực hiện:** ĐGTX chỉ được thực hiện bằng hỏi – đáp miệng; ĐGĐK chỉ được thực hiện bằng bài kiểm tra viết trên giấy."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng so sánh ĐGTX và ĐGĐK:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau dựa trên bảng so sánh ĐGTX và ĐGĐK:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Tiêu chí Mục đích chính và Thời điểm thực hiện trong bảng đã phản ánh đúng sự khác biệt cốt lõi giữa ĐGTX và ĐGĐK.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. ĐGTX gắn với quá trình dạy học hằng ngày nhằm kịp thời điều chỉnh và hỗ trợ học sinh, còn ĐGĐK thực hiện vào giữa kì và cuối kì để xác nhận mức độ đạt yêu cầu cần đạt sau mỗi giai đoạn.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Tiêu chí Hình thức thực hiện trong bảng là chính xác vì theo Thông tư 22/2021/TT-BGDĐT, ĐGĐK không được phép sử dụng bài thực hành hay dự án học tập.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Theo Thông tư 22/2021/TT-BGDĐT, cả ĐGTX và ĐGĐK đều có thể linh hoạt thực hiện qua nhiều hình thức; riêng ĐGĐK được thực hiện thông qua bài kiểm tra (trên giấy hoặc trên máy tính), bài thực hành hoặc dự án học tập.",
        "correction": "ĐGTX được thực hiện qua nhiều hình thức (hỏi – đáp, viết, thuyết trình, thực hành, thí nghiệm, sản phẩm học tập) và ĐGĐK cũng có thể thực hiện qua bài kiểm tra, bài thực hành hoặc dự án học tập.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong ĐGTX, chỉ duy nhất giáo viên bộ môn mới có quyền đưa ra nhận xét đánh giá; việc để học sinh tự đánh giá và đánh giá đồng đẳng sẽ làm mất tính nghiêm túc.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. ĐGTX khuyến khích sự tham gia của nhiều chủ thể (giáo viên, học sinh tự đánh giá, học sinh đánh giá lẫn nhau) dưới sự hướng dẫn theo tiêu chí rõ ràng để phát triển năng lực tự chủ và tự học.",
        "correction": "ĐGTX cần phối hợp đánh giá của giáo viên với tự đánh giá và đánh giá đồng đẳng của học sinh để phát huy tính chủ động và trách nhiệm học tập.",
        "misconceptionTag": "subject-confusion"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc kết hợp hợp lí ĐGTX trong quá trình học với ĐGĐK ở giữa và cuối kì giúp giáo viên vừa hỗ trợ kịp thời vừa có căn cứ tổng kết kết quả học tập của học sinh.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Hai hình thức ĐGTX và ĐGĐK bổ sung chức năng cho nhau: ĐGTX bảo đảm sự tiến bộ xuyên suốt, còn ĐGĐK xác nhận thành quả đạt được theo từng giai đoạn của năm học.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "**ĐGTX** và **ĐGĐK** khác nhau về mục đích, thời điểm và mức độ đa dạng chủ thể, nhưng cả hai đều mở rộng hình thức sang **bài thực hành và dự án học tập** chứ không bó hẹp trong hỏi miệng hay thi viết.",
    "source": "Thông tư 22/2021/TT-BGDĐT; Giáo trình Đánh giá trong giáo dục (COMM005) — Chương 2"
  },
  {
    "id": "COMM005-C2-TF-004",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2"
   ],
    "sub": "pp-hoi-dap-viet",
    "difficulty": 1,
    "cognitiveLevel": "thong-hieu",
    "tag": "tinh-huong-ds",
    "context": "Trong đợt dự giờ chuyên đề về **phương pháp hỏi – đáp và phương pháp kiểm tra viết** ở trường THCS, tổ chuyên môn ghi nhận 4 thao tác thực tế của giáo viên:",
    "tasks": [
      "**Thao tác 1 (Hỏi – đáp trên lớp):** Giáo viên đặt một câu hỏi mức độ vận dụng rồi lập tức gọi học sinh giơ tay đầu tiên trả lời trong vòng 2 giây để tiết kiệm thời gian tiết học.",
      "**Thao tác 2 (Hỏi – đáp gợi mở):** Khi học sinh trả lời chưa đầy đủ, giáo viên đặt thêm câu hỏi dẫn dắt nhỏ giúp học sinh tự phát hiện chỗ thiếu và hoàn thiện câu trả lời.",
      "**Thao tác 3 (Kiểm tra viết tự luận):** Giáo viên xây dựng hướng dẫn chấm chi tiết theo từng ý và mức điểm rõ ràng, đồng thời chấm dọc từng câu cho cả lớp để hạn chế thiên vị.",
      "**Thao tác 4 (Kiểm tra viết trắc nghiệm khách quan):** Giáo viên dùng hoàn toàn câu hỏi nhiều lựa chọn để đánh giá năng lực lập luận sáng tạo và khả năng diễn đạt mạch lạc bằng văn bản dài của học sinh."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về 4 thao tác sử dụng phương pháp hỏi – đáp và kiểm tra viết:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về 4 thao tác sử dụng phương pháp hỏi – đáp và kiểm tra viết:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Thao tác 1 là kĩ thuật hỏi – đáp hiệu quả vì gọi ngay học sinh giơ tay đầu tiên giúp tăng nhịp độ tiết học và khuyến khích phản xạ nhanh.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Với câu hỏi tư duy mức vận dụng, việc không dành \"thời gian chờ\" (thường 3–5 giây trở lên) khiến phần lớn học sinh chưa kịp suy nghĩ, chỉ số ít em phản xạ nhanh tham gia và làm giảm chất lượng câu trả lời.",
        "correction": "Sau khi nêu câu hỏi tư duy, giáo viên cần dành thời gian chờ hợp lí để mọi học sinh đều có cơ hội suy nghĩ trước khi gọi trả lời.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Thao tác 2 thể hiện đúng ưu điểm của phương pháp hỏi – đáp trong đánh giá thường xuyên: thu nhận phản hồi tức thời và hỗ trợ học sinh tự điều chỉnh nhận thức ngay tại lớp.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Hỏi – đáp gợi mở cho phép giáo viên nắm bắt ngay lập luận của học sinh và dùng câu hỏi tiếp nối để khơi gợi tư duy, giúp học sinh tự sửa sai ngay trong giờ học.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Thao tác 3 giúp khắc phục hạn chế lớn nhất của kiểm tra viết tự luận là tính chủ quan và thiếu ổn định khi chấm điểm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Bài tự luận dễ chịu ảnh hưởng cảm tính của người chấm; việc có hướng dẫn chấm chi tiết và chấm theo từng câu cho cả lớp giúp giữ chuẩn chấm đồng nhất, tăng tính khách quan và độ tin cậy.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Thao tác 4 lựa chọn đúng dạng kiểm tra viết vì trắc nghiệm khách quan nhiều lựa chọn đo lường tốt nhất khả năng lập luận sáng tạo và tổ chức văn bản dài.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Trắc nghiệm khách quan có ưu thế bao phủ rộng nội dung và chấm nhanh, khách quan, nhưng hạn chế trong việc đo lường khả năng diễn đạt ngôn ngữ, lập luận sáng tạo và trình bày mạch lạc; những mục tiêu này phù hợp với kiểm tra viết tự luận.",
        "correction": "Để đánh giá năng lực lập luận sáng tạo và diễn đạt văn bản dài, cần sử dụng kiểm tra viết tự luận (hoặc kết hợp tự luận với trắc nghiệm khách quan) thay vì chỉ dùng câu hỏi nhiều lựa chọn.",
        "misconceptionTag": "contextual-misapplication"
      }
   ],
    "takeaway": "Cần khai thác đúng thế mạnh từng phương pháp: **hỏi – đáp** cần thời gian chờ và gợi mở kịp thời; **tự luận** mạnh về lập luận – diễn đạt (cần biểu điểm chặt để giảm chủ quan); **trắc nghiệm khách quan** mạnh về độ phủ và độ khách quan.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"
  },
  {
    "id": "COMM005-C2-TF-005",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2"
   ],
    "sub": "van-ban-phap-li",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Cuối học kì I năm học 2025–2026, giáo viên chủ nhiệm lớp 8 tổng hợp bảng kết quả học tập của 3 học sinh theo **Thông tư 22/2021/TT-BGDĐT** (gồm 4 môn đánh giá bằng nhận xét: GDTC, Nghệ thuật, HĐTN-HN, GD địa phương; và 8 môn đánh giá bằng nhận xét kết hợp điểm số):",
    "tasks": [
      "**Học sinh An:** Cả 4 môn đánh giá bằng nhận xét đều **Đạt**; trong 8 môn tính điểm, có 6 môn đạt ĐTBmhk từ 8,2 đến 9,0, môn Tiếng Anh đạt 6,6 và môn Tin học đạt 6,8.",
      "**Học sinh Bình:** Cả 4 môn đánh giá bằng nhận xét đều **Đạt**; trong 8 môn tính điểm, có 7 môn đạt ĐTBmhk từ 8,5 trở lên nhưng môn Lịch sử và Địa lí đạt 6,2.",
      "**Học sinh Chi:** Có 1 môn đánh giá bằng nhận xét (GDTC) mức **Chưa đạt**, 3 môn nhận xét còn lại mức Đạt; trong 8 môn tính điểm, có 6 môn đạt từ 5,5 trở lên, 2 môn còn lại đạt 4,2 và 4,5 (không có môn nào dưới 3,5)."
   ],
    "question": "Đối chiếu Điều 9 Thông tư 22/2021/TT-BGDĐT, xác định tính Đúng hoặc Sai của các nhận định xếp loại kết quả học tập học kì I cho 3 học sinh trên:",
    "prompt": "Đối chiếu Điều 9 Thông tư 22/2021/TT-BGDĐT, xác định tính Đúng hoặc Sai của các nhận định xếp loại kết quả học tập học kì I cho 3 học sinh trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Học sinh An đủ điều kiện xếp loại kết quả học tập học kì I ở mức Tốt.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Học sinh An có tất cả môn đánh giá bằng nhận xét đạt mức Đạt, tất cả 8 môn tính điểm đều từ 6,5 trở lên (thấp nhất là 6,6) và có 6 môn đạt từ 8,0 trở lên, thỏa mãn đủ điều kiện mức Tốt theo Thông tư 22/2021/TT-BGDĐT.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Học sinh Bình được xếp loại kết quả học tập học kì I ở mức Khá vì dù có 7 môn từ 8,5 trở lên nhưng môn Lịch sử và Địa lí dưới 6,5 (6,2).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Để đạt mức Tốt, mọi môn tính điểm đều phải từ 6,5 trở lên; Bình có môn Lịch sử và Địa lí đạt 6,2 nên không đạt mức Tốt, nhưng thỏa mãn đủ điều kiện mức Khá (tất cả môn nhận xét Đạt, tất cả môn tính điểm từ 5,0 trở lên và có ít nhất 6 môn từ 6,5 trở lên).",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Học sinh Chi bị xếp loại kết quả học tập học kì I ở mức Chưa đạt vì có 1 môn đánh giá bằng nhận xét chưa đạt và 2 môn tính điểm dưới 5,0.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Theo Điều 9 Thông tư 22/2021/TT-BGDĐT, mức Đạt cho phép có nhiều nhất 1 môn đánh giá bằng nhận xét mức Chưa đạt, có ít nhất 6 môn tính điểm đạt từ 5,0 trở lên và không có môn nào dưới 3,5. Học sinh Chi thỏa mãn cả ba điều kiện này nên được xếp mức Đạt.",
        "correction": "Học sinh Chi đạt mức Đạt vì chỉ có 1 môn nhận xét Chưa đạt, có 6 môn tính điểm từ 5,0 trở lên và không có môn nào dưới 3,5.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Theo Thông tư 22/2021/TT-BGDĐT, kết quả học tập của học sinh THCS/THPT trong từng học kì và cả năm học được đánh giá theo 4 mức: Tốt, Khá, Đạt, Chưa đạt.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Thông tư 22/2021/TT-BGDĐT quy định cả kết quả học tập và kết quả rèn luyện của học sinh THCS và THPT trong từng học kì và cả năm học đều được xếp theo 4 mức: Tốt, Khá, Đạt, Chưa đạt.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "Khi áp dụng **Điều 9 Thông tư 22/2021/TT-BGDĐT**, cần kiểm tra đồng thời 3 ngưỡng: **môn nhận xét**, **ngưỡng sàn tất cả môn tính điểm** ($\\ge 6,5$ cho Tốt; $\\ge 5,0$ cho Khá; không môn nào $< 3,5$ cho Đạt) và **số môn đạt mốc tối thiểu 6 môn**.",
    "source": "Thông tư 22/2021/TT-BGDĐT (Điều 9); Giáo trình COMM005 — Chương 2"
  },
  {
    "id": "COMM005-C2-TF-006",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong3"
   ],
    "sub": "pp-quan-sat",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Một giáo viên **Khoa học tự nhiên lớp 8** lập bảng lựa chọn giữa **quan sát có chủ đích (có cấu trúc)**, **quan sát ngẫu nhiên (phi cấu trúc)** và các phương pháp khác cho 4 mục tiêu đánh giá trong học kì:",
    "tasks": [
      "**Mục tiêu 1 (Kĩ năng thao tác đo cường độ dòng điện bằng ampe kế):** Giáo viên dự kiến dùng phương pháp quan sát có chủ đích kết hợp Bảng kiểm 7 bước thao tác an toàn và chính xác.",
      "**Mục tiêu 2 (Ghi nhận phản ứng bất ngờ, biểu hiện hứng thú hoặc lúng túng tự nhiên của học sinh trong giờ thảo luận):** Giáo viên dùng quan sát ngẫu nhiên kết hợp sổ ghi chép các sự kiện thường nhật.",
      "**Mục tiêu 3 (Đánh giá thái độ hợp tác nhóm xuyên suốt 3 tuần dự án):** Giáo viên chỉ tổ chức 01 bài kiểm tra viết trắc nghiệm 10 câu cuối chủ đề về khái niệm làm việc nhóm.",
      "**Mục tiêu 4 (Bảo đảm tính khách quan khi quan sát thực hành ở lớp 42 học sinh):** Giáo viên xác định trước tiêu chí quan sát cụ thể, phân nhóm luân phiên quan sát và ghi chép ngay trong lúc quan sát."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định sau về vận dụng phương pháp quan sát và lựa chọn phương pháp tương thích:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định sau về vận dụng phương pháp quan sát và lựa chọn phương pháp tương thích:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Ở Mục tiêu 1, phương pháp quan sát có chủ đích không phù hợp vì quan sát chỉ dùng để đánh giá thái độ, không đánh giá được kĩ năng thao tác thực hành.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Phương pháp quan sát đặc biệt có thế mạnh trong đánh giá cả kĩ năng thao tác thực hành (quy trình thí nghiệm, vận động) lẫn hành vi, thái độ biểu hiện trực tiếp trong quá trình hoạt động.",
        "correction": "Quan sát có chủ đích kèm bảng kiểm là phương pháp rất phù hợp để đánh giá trực tiếp kĩ năng thao tác thí nghiệm và an toàn thực hành.",
        "misconceptionTag": "scope-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Mục tiêu 2, việc dùng quan sát ngẫu nhiên kết hợp ghi chép các sự kiện thường nhật giúp giáo viên nắm bắt được những biểu hiện tự nhiên, đột xuất mà công cụ thiết kế sẵn khó bao quát hết.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Quan sát phi cấu trúc (ngẫu nhiên) ghi nhận các tình huống nảy sinh tự nhiên trong lớp học qua sổ ghi chép sự kiện, bổ sung thông tin định tính sinh động cho quá trình theo dõi học sinh.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Cách chọn phương pháp ở Mục tiêu 3 đạt tính giá trị cao vì bài kiểm tra trắc nghiệm về khái niệm hợp tác phản ánh trung thực hành vi hợp tác thực tế của học sinh trong nhóm.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Biết lí thuyết về làm việc nhóm trên giấy không đồng nghĩa với có hành vi hợp tác thực tế; để đánh giá thái độ và kĩ năng hợp tác cần dùng quan sát quá trình (kèm thang đánh giá) kết hợp đánh giá đồng đẳng.",
        "correction": "Đánh giá hành vi hợp tác nhóm cần sử dụng phương pháp quan sát theo thang đo hoặc bảng kiểm kết hợp tự đánh giá, đánh giá đồng đẳng thay vì chỉ làm bài trắc nghiệm lí thuyết.",
        "misconceptionTag": "contextual-misapplication"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Giải pháp ở Mục tiêu 4 giúp khắc phục hạn chế thường gặp của phương pháp quan sát ở lớp đông (dễ bỏ sót hành vi và suy diễn cảm tính sau tiết học).",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Xác định trước tiêu chí cụ thể, chia lượt quan sát theo nhóm và ghi nhận ngay tại thời điểm hành vi diễn ra giúp giảm tải cho giáo viên và nâng cao độ tin cậy, tính khách quan của minh chứng quan sát.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "**Phương pháp quan sát** (có chủ đích và ngẫu nhiên) là lựa chọn không thể thay thế cho **kĩ năng thao tác và hành vi hợp tác**, nhưng cần tiêu chí rõ và ghi chép kịp thời để hạn chế cảm tính.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2 & 3"
  },
  {
    "id": "COMM005-C2-TF-007",
    "type": "true_false",
    "topic": "chuong2",
    "topics": [
      "chuong2",
      "chuong1",
      "chuong3"
   ],
    "sub": "pp-san-pham-ho-so",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong dự án học tập kéo dài một học kì ở cấp THPT, tổ chuyên môn xây dựng bảng phân biệt **4 loại Hồ sơ học tập** để tích hợp vào kế hoạch đánh giá liên môn (gắn với triết lí đánh giá và công cụ chấm):",
    "tasks": [
      "**Hồ sơ tiến bộ:** Tập hợp các bài làm của học sinh theo trình tự thời gian từ đầu đến cuối giai đoạn kèm tự nhận xét để chứng minh sự trưởng thành về một kĩ năng cụ thể.",
      "**Hồ sơ quá trình:** Ghi nhận các chặng làm việc của một dự án (lập kế hoạch, nháp, nhật kí nhóm, minh chứng chỉnh sửa) nhằm theo dõi cách học sinh giải quyết vấn đề.",
      "**Hồ sơ mục tiêu:** Do học sinh tự chọn minh chứng đối chiếu với các mục tiêu học tập cá nhân đặt ra từ đầu kì và tự lập kế hoạch cải thiện tiếp theo.",
      "**Hồ sơ thành tích:** Chọn lọc những sản phẩm xuất sắc nhất của học sinh vào cuối giai đoạn để báo cáo, trưng bày hoặc phục vụ đánh giá tổng kết."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp liên chương về 4 loại Hồ sơ học tập trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp liên chương về 4 loại Hồ sơ học tập trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Hồ sơ tiến bộ và Hồ sơ mục tiêu gắn chặt với triết lí Đánh giá là học tập vì đòi hỏi người học tự đối chiếu chuẩn, tự phản tư sự thay đổi và tự định hướng kế hoạch học tập của bản thân.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Cả hai loại hồ sơ này đều đặt học sinh vào vai trò chủ thể tự theo dõi lộ trình phát triển, tự đánh giá mức độ đạt mục tiêu cá nhân và chủ động điều chỉnh cách học (đặc trưng cốt lõi của đánh giá là học tập).",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Hồ sơ thành tích là loại hồ sơ phù hợp nhất để giáo viên phát hiện lỗi sai đang diễn ra hằng ngày của học sinh trong lúc thực hiện dự án.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Hồ sơ thành tích chỉ tuyển chọn những sản phẩm tốt nhất ở cuối giai đoạn (thiên về xác nhận – đánh giá kết quả học tập); để theo dõi các bước làm việc và phát hiện kịp thời khó khăn, lỗi sai trong lúc triển khai dự án cần dùng Hồ sơ quá trình.",
        "correction": "Hồ sơ quá trình mới phù hợp để theo dõi tiến độ và phát hiện lỗi sai trong khi thực hiện dự án; Hồ sơ thành tích chủ yếu dùng để tổng kết và trưng bày sản phẩm tiêu biểu.",
        "misconceptionTag": "classification-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Để chấm và phản hồi Hồ sơ quá trình một cách công bằng, khách quan, giáo viên nên công bố trước Rubric phân tích và bảng kiểm danh mục minh chứng bắt buộc ngay từ khi khởi động dự án.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Bảng kiểm giúp học sinh đảm bảo đủ các minh chứng chặng bắt buộc, còn Rubric phân tích công bố trước giúp thống nhất tiêu chuẩn chất lượng, hỗ trợ tự đánh giá và hạn chế chấm cảm tính.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Khi sử dụng Hồ sơ học tập, học sinh cần đưa tất cả giấy nháp, bài tập lớn nhỏ trong suốt học kì vào cặp hồ sơ mà không cần chọn lọc hay chú thích để tránh bỏ sót minh chứng.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Đặc trưng cốt lõi của Hồ sơ học tập là tính **có mục đích và có chọn lọc** gắn với tiêu chí và tự phản tư; gom toàn bộ tài liệu không chọn lọc chỉ tạo thành một tập lưu trữ rời rạc, khó đánh giá.",
        "correction": "Hồ sơ học tập phải được tuyển chọn có mục đích theo tiêu chí rõ ràng kèm lời giải thích hoặc tự phản tư của học sinh, không phải là nơi gom toàn bộ bài làm một cách thiếu chọn lọc.",
        "misconceptionTag": "concept-confusion"
      }
   ],
    "takeaway": "Lựa chọn đúng loại **Hồ sơ học tập** (tiến bộ, quá trình, mục tiêu, thành tích) gắn với **triết lí đánh giá (đánh giá là học tập, đánh giá vì học tập, đánh giá kết quả học tập)** và **Rubric/Bảng kiểm công bố trước** giúp hồ sơ trở thành công cụ phát triển năng lực thực chất.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  },
  {
    "id": "COMM005-C3-TF-003",
    "type": "true_false",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong2"
   ],
    "sub": "bai-tap-de-kt",
    "difficulty": 2,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Tổ chuyên môn **Vật lí THPT** rà soát bảng **khung ma trận đề kiểm tra định kì cuối học kì I** (thời gian 50 phút, thang 10 điểm) biên soạn theo hướng dẫn của **Công văn 7991/BGDĐT-GDTrH** với số liệu dự kiến sau:",
    "tasks": [
      "**Phần I – Trắc nghiệm nhiều lựa chọn:** 12 câu (mỗi câu 0,25 điểm) = 3,0 điểm (30%), phân bổ 8 câu Biết và 4 câu Hiểu.",
      "**Phần II – Trắc nghiệm Đúng/Sai:** 2 câu (mỗi câu gồm 4 ý a, b, c, d; tổng 2,0 điểm = 20%), quy định chấm điểm mỗi câu: đúng 1 ý = 0,1 điểm; đúng 2 ý = 0,25 điểm; đúng 3 ý = 0,5 điểm; đúng cả 4 ý = 1,0 điểm.",
      "**Phần III – Trắc nghiệm trả lời ngắn:** 4 câu (mỗi câu 0,5 điểm) = 2,0 điểm (20%), phân bổ 2 câu Hiểu và 2 câu Vận dụng.",
      "**Phần IV – Tự luận:** 3,0 điểm (30%), phân bổ 1,0 điểm mức Hiểu và 2,0 điểm mức Vận dụng. Tổng tỉ lệ mức độ tư duy dự thảo toàn đề: Biết 40% – Hiểu 30% – Vận dụng 30%."
   ],
    "question": "Đối chiếu hướng dẫn của Công văn 7991/BGDĐT-GDTrH, xác định tính Đúng hoặc Sai của các nhận định sau về bảng ma trận đề trên:",
    "prompt": "Đối chiếu hướng dẫn của Công văn 7991/BGDĐT-GDTrH, xác định tính Đúng hoặc Sai của các nhận định sau về bảng ma trận đề trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Cơ cấu tỉ trọng 4 dạng thức câu hỏi (30% Nhiều lựa chọn – 20% Đúng/Sai – 20% Trả lời ngắn – 30% Tự luận) và tỉ lệ mức độ tư duy (40% Biết – 30% Hiểu – 30% Vận dụng) trong bảng phù hợp với khung tham khảo của Công văn 7991/BGDĐT-GDTrH.",
        "answer": true,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Đúng. Công văn 7991/BGDĐT-GDTrH định hướng cấu trúc đề kiểm tra định kì kết hợp 70% trắc nghiệm (30% nhiều lựa chọn, 20% đúng/sai, 20% trả lời ngắn) và 30% tự luận, với tỉ lệ mức độ tư duy khoảng 40% Biết – 30% Hiểu – 30% Vận dụng.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "b",
        "key": "b",
        "text": "Ở Phần II (Trắc nghiệm Đúng/Sai), nếu một học sinh làm đúng 3 ý trong 1 câu hỏi thì điểm đạt được cho câu đó phải là 0,75 điểm theo cách chia đều tuyến tính mỗi ý 0,25 điểm.",
        "answer": false,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Sai. Theo quy tắc chấm lũy tiến của dạng câu hỏi Đúng/Sai trong Công văn 7991/BGDĐT-GDTrH, điểm không chia đều 0,25 điểm/ý mà tính theo mức: đúng 1 ý = 0,1đ; đúng 2 ý = 0,25đ; đúng 3 ý = 0,5đ; đúng cả 4 ý = 1,0đ nhằm hạn chế yếu tố đoán mò.",
        "correction": "Với dạng câu hỏi Đúng/Sai theo Công văn 7991/BGDĐT-GDTrH, trả lời đúng 3 ý được 0,5 điểm (không chia đều tuyến tính 0,25 điểm/ý).",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "c",
        "key": "c",
        "text": "Trong bảng dự thảo, để tổng điểm mức Vận dụng toàn đề đạt đúng 30% (3,0 điểm), Phần II (Đúng/Sai) bắt buộc phải chứa toàn bộ câu hỏi ở mức Vận dụng.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Tính tổng mức Vận dụng ở Phần III (2 câu × 0,5đ = 1,0đ) và Phần IV (2,0đ) đã đạt đúng 3,0 điểm (30%). Hơn nữa, trong một câu Đúng/Sai gồm 4 ý thường cần phân tầng nhiều mức độ (Biết, Hiểu, Vận dụng) chứ không dồn hết vào một mức.",
        "correction": "Tổng mức Vận dụng ở Phần III (1,0đ) và Phần IV (2,0đ) đã đủ 3,0 điểm (30%); Phần II nên phân bổ hài hòa các ý theo cấp độ Biết và Hiểu để cân bằng đúng tỉ lệ 40% – 30% – 30%.",
        "misconceptionTag": "threshold-error"
      },
      {
        "id": "d",
        "key": "d",
        "text": "Việc đưa thêm dạng câu hỏi Trắc nghiệm trả lời ngắn (Phần III) giúp giảm đáng kể xác suất đoán mò ngẫu nhiên so với dạng câu hỏi Nhiều lựa chọn truyền thống.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Dạng trả lời ngắn không cung cấp sẵn các phương án để chọn nên học sinh phải tự tính toán hoặc suy luận ra kết quả, hạn chế tối đa khả năng khoanh bừa đạt điểm.",
        "correction": null,
        "misconceptionTag": null
      }
   ],
    "takeaway": "Khi xây dựng ma trận đề theo **Công văn 7991/BGDĐT-GDTrH**, cần kiểm tra chéo đồng thời **tỉ lệ 4 dạng thức (30–20–20–30)**, **tỉ lệ 3 mức tư duy (40–30–30)** và **thang chấm lũy tiến của câu hỏi Đúng/Sai (0,1 – 0,25 – 0,5 – 1,0)**.",
    "source": "Công văn 7991/BGDĐT-GDTrH; Giáo trình Đánh giá trong giáo dục (COMM005) — Chương 2 & 3"
  },
  {
    "id": "COMM005-C3-TF-004",
    "type": "true_false",
    "topic": "chuong3",
    "topics": [
      "chuong3",
      "chuong1",
      "chuong2"
   ],
    "sub": "cong-cu-qua-trinh",
    "difficulty": 3,
    "cognitiveLevel": "van-dung",
    "tag": "tinh-huong-ds",
    "context": "Trong chủ đề dự án **Giải pháp giảm rác thải nhựa tại trường học** (Giáo dục công dân lớp 9), giáo viên thiết kế **Rubric phân tích gồm 5 tiêu chí** (Mức 1 = 1đ; Mức 2 = 2đ; Mức 3 = 3đ; Mức 4 = 4đ; tổng điểm thô tối đa = 20 điểm, quy đổi sang thang 10 theo công thức $\\text{Điểm quy đổi} = (\\text{Tổng điểm thô} / 20) \\times 10$). Bảng điểm chấm hai nhóm như sau:",
    "tasks": [
      "**5 tiêu chí Rubric:** (1) Tính chính xác, khoa học của giải pháp; (2) Tính khả thi tại trường học; (3) Minh chứng khảo sát thực tế; (4) Hình thức sản phẩm trực quan; (5) Kĩ năng thuyết trình, phản biện.",
      "**Kết quả Nhóm A:** Tiêu chí (1): 3đ; Tiêu chí (2): 4đ; Tiêu chí (3): 3đ; Tiêu chí (4): 3đ; Tiêu chí (5): 3đ $\\rightarrow$ Tổng điểm thô = 16/20.",
      "**Kết quả Nhóm B:** Tiêu chí (1): 1đ (nhiều sai sót kiến thức nền); Tiêu chí (2): 2đ; Tiêu chí (3): 2đ; Tiêu chí (4): 4đ; Tiêu chí (5): 4đ $\\rightarrow$ Tổng điểm thô = 13/20."
   ],
    "question": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp về thiết kế, chấm điểm và sử dụng bảng điểm Rubric trên:",
    "prompt": "Xác định tính Đúng hoặc Sai của các nhận định tổng hợp về thiết kế, chấm điểm và sử dụng bảng điểm Rubric trên:",
    "statements": [
      {
        "id": "a",
        "key": "a",
        "text": "Một bảng Rubric chuẩn chỉ cần hai thành phần là danh sách các tiêu chí và thang điểm số (1, 2, 3, 4), không cần cột mô tả chất lượng biểu hiện ở từng mức độ.",
        "answer": false,
        "cognitiveLevel": "nhan-biet",
        "explanation": "Sai. Rubric chuẩn bắt buộc gồm 3 thành phần cấu trúc: các tiêu chí đánh giá, thang đo mức độ và bản mô tả tường minh đặc trưng chất lượng ứng với từng mức độ của mỗi tiêu chí; nếu thiếu mô tả mức độ thì chỉ còn là thang đo số đơn thuần, dễ gây chấm chủ quan.",
        "correction": "Một Rubric đạt chuẩn phải có đủ 3 thành phần: tiêu chí đánh giá, các mức độ đạt được và mô tả chi tiết biểu hiện chất lượng ở từng mức độ.",
        "misconceptionTag": "concept-confusion"
      },
      {
        "id": "b",
        "key": "b",
        "text": "Theo công thức quy đổi đã công bố, điểm thang 10 của Nhóm A là 8,0 điểm và của Nhóm B là 6,5 điểm.",
        "answer": true,
        "cognitiveLevel": "thong-hieu",
        "explanation": "Đúng. Tính theo công thức quy đổi: Nhóm A đạt $(16 / 20) \\times 10 = 8,0$ điểm; Nhóm B đạt $(13 / 20) \\times 10 = 6,5$ điểm.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "c",
        "key": "c",
        "text": "Bảng điểm Rubric phân tích cho thấy Nhóm B tuy đạt 6,5 điểm nhờ hình thức và thuyết trình nổi trội (4đ/4đ) nhưng đang hổng nghiêm trọng ở tiêu chí cốt lõi (1) Tính chính xác, khoa học (chỉ đạt 1đ), cần được phản hồi chỉnh sửa trọng tâm.",
        "answer": true,
        "cognitiveLevel": "van-dung",
        "explanation": "Đúng. Nhờ chấm tách bạch theo từng tiêu chí, giáo viên nhận diện ngay sự mất cân đối của Nhóm B (mạnh hình thức, yếu nội dung khoa học) để phản hồi cụ thể theo triết lí Đánh giá vì học tập, đồng thời cân nhắc gán trọng số cao hơn cho tiêu chí cốt lõi ở các lần thiết kế sau.",
        "correction": null,
        "misconceptionTag": null
      },
      {
        "id": "d",
        "key": "d",
        "text": "Để tránh học sinh làm bài theo khuôn mẫu, giáo viên nên giữ kín bảng Rubric trong suốt quá trình làm dự án và chỉ công bố sau khi đã chấm điểm xong.",
        "answer": false,
        "cognitiveLevel": "van-dung",
        "explanation": "Sai. Việc công bố Rubric từ đầu dự án giúp học sinh hiểu rõ chuẩn chất lượng kì vọng, chủ động tự điều chỉnh sản phẩm trong quá trình thực hiện (Đánh giá là học tập) và bảo đảm tính công khai, minh bạch trong đánh giá.",
        "correction": "Cần công bố Rubric ngay từ khi giao nhiệm vụ dự án để định hướng học tập, hỗ trợ học sinh tự đánh giá và bảo đảm tính công bằng, minh bạch.",
        "misconceptionTag": "timing-error"
      }
   ],
    "takeaway": "**Rubric phân tích** (đủ 3 thành phần, công bố từ đầu và quy đổi điểm minh bạch) không chỉ tạo điểm số khách quan mà còn giúp **chẩn đoán lệch chuẩn giữa nội dung cốt lõi và hình thức** để phản hồi đúng trọng tâm.",
    "source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, 2 & 3"
  }
);

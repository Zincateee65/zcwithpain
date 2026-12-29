# BẢN TỔNG HỢP 60 CÂU HỎI VẬN DỤNG CAO (VDC) — MÔN ĐÁNH GIÁ TRONG GIÁO DỤC (`COMM005`)

- **Nguồn giáo trình chuẩn (duy nhất):** `C:\Users\Admin\OneDrive\Documents\HNUE\DGTGD\DGDG.tex`
- **Ngân hàng câu hỏi gốc đã đối chiếu:** `data/dggd/` (`chuong1.js`, `chuong2.js`, `chuong3.js`, `phan2_dung_sai.js` — 360 câu gốc được giữ nguyên 100%)
- **Quy mô & cơ cấu mở rộng:** **60 câu VDC**, gồm **42 câu Đúng/Sai chùm 4 ý (`VDC-01` → `VDC-42`, 70%)** và **18 câu Trắc nghiệm 4 lựa chọn (`VDC-43` → `VDC-60`, 30%)**
- **Tích hợp ngân hàng:** Đã bổ sung đầy đủ vào `data/dggd/` → tổng cộng **420 câu** (`106 + 106 + 106 = 318 MCQ` + `102 Đ/S`, mỗi chương đối xứng `140 / 140 / 140`).
- **Phân bố đáp án cân bằng tuyệt đối:**
  - **Đúng/Sai (42 câu / 168 mệnh đề):** `84 Đúng – 84 Sai`; mỗi vị trí `a, b, c, d` cân bằng đúng **`21 Đúng – 21 Sai`** (đều `7Đ – 7S` trên từng chương); 14 mẫu kết hợp; độ dài Đúng/Sai cân bằng (`TB Đúng: 27,00 từ` vs `TB Sai: 26,83 từ`, `max 30 từ`, `0` dấu `;`, `25/42` câu có mệnh đề dài nhất là Sai hoặc hòa).
  - **MCQ (18 câu / 72 phương án):** `4A – 5B – 4C – 5D` (Ch.1: `B, D, A, C, B, D`; Ch.2: `A, D, C, B, C, A`; Ch.3: `C, B, D, A, B, D`); tỉ lệ độ dài đáp án/nhiễu đều trong `[0,85; 1,15]`.
- **Chuẩn ngôn ngữ & kiểm định:** 100% thuật ngữ tiếng Việt (không dùng `AoL/AfL/AaL`), không tiểu tiết Thông tư 22/2021 – 27/2020 – CV 7991, không từ cực đoan lộ đáp án, không lặp ví dụ nguyên mẫu trong `DGDG.tex`.

---

## PHẦN 1. BẢNG MA TRẬN TỔNG HỢP 60 CÂU HỎI VDC

| Mã VDC | ID ngân hàng | Dạng | Bối cảnh thực tiễn / Trọng tâm suy luận | Mạch kiến thức (`DGDG.tex`) | Đáp án | Trạng thái |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| `VDC-01` | `COMM005-VDC-TF-001` | Đúng/Sai | Lớp 6–9 (4 môn) — 4 hoạt động phân định kiểm tra, đo lường, trắc nghiệm, đánh giá không điểm | Ch.1 (`1.1.1.1–1.1.1.4, 1.1.3.2–1.1.3.3`) | a) Đúng – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-02` | `COMM005-VDC-TF-002` | Đúng/Sai | Toán 10 — Chẩn đoán vs quá trình & hai nhánh chức năng xác nhận (ngưỡng vs xếp hạng) | Ch.1 (`1.1.3.1, 1.1.3.4, 1.2.1.3, 1.3.6`) | a) Sai – b) Sai – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-03` | `COMM005-VDC-TF-003` | Đúng/Sai | Sinh 10 (Phân bào) — Ranh giới đánh giá vì học tập vs như là hoạt động học tập | Ch.1 (`1.2.1.1.a–b, 1.4.1.2–1.4.1.3`) | a) Sai – b) Đúng – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-04` | `COMM005-VDC-TF-004` | Đúng/Sai | Lịch sử 12 (Bảo tồn di tích) — Xung đột công bằng, giá trị và trọng số 35% kĩ thuật | Ch.1 (`1.2.2.1–1.2.2.3, 1.5.2, 1.5.3.2`), Ch.2 (`2.1.1.7.e`) & Ch.3 (`3.1.6.2–3.1.6.3, 3.1.7.6`) | a) Đúng – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-05` | `COMM005-VDC-TF-005` | Đúng/Sai | Hóa 11 (Xử lí nước cứng vùng đá vôi) — Bài toán hàn lâm khó vs đánh giá năng lực | Ch.1 (`1.3.3, 1.5.1.1` Bảng 1.3, `1.5.3.1, 1.5.3.3`) & Ch.3 (`3.1.2.4`) | a) Đúng – b) Sai – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-06` | `COMM005-VDC-TF-006` | Đúng/Sai | Lớp 9 (Trung thực) — Lệ thuộc bối cảnh, trích dẫn giả định & thư viện cộng đồng | Ch.1 (`1.5.1.2, 1.5.3.1, 1.5.5.2.a & c`) & Ch.2 (`2.1.1.5`) | a) Sai – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-07` | `COMM005-VDC-TF-007` | Đúng/Sai | Trường THPT — Phân biệt 3 phạm vi (lớp học, nhà trường, diện rộng) & 4 đối tượng đánh giá | Ch.1 (`1.2.1.2, 1.2.1.4`) | a) Đúng – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-08` | `COMM005-VDC-TF-008` | Đúng/Sai | Vật lí 11 (Sóng cơ và giao thoa) — Xung đột giữa toàn diện, hệ thống, khả thi và phát triển | Ch.1 (`1.2.2.4–1.2.2.7`) & Ch.3 (`3.2.1`) | a) Đúng – b) Sai – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-09` | `COMM005-VDC-TF-009` | Đúng/Sai | Ngữ văn 11 — Lỗ hổng ẩn trong Quy trình 8 bước: phản hồi cá nhân vs nhiệm vụ, vòng lặp điều chỉnh | Ch.1 (`1.3.2, 1.3.6–1.3.8`) | a) Sai – b) Đúng – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-10` | `COMM005-VDC-TF-010` | Đúng/Sai | Tin học 10 (Thuật toán & gỡ lỗi) — Đường phát triển năng lực 4 bậc & Vùng phát triển gần (ZPD) | Ch.1 (`1.2.2.6, 1.4.2.5, 1.5.3.3`) | a) Đúng – b) Đúng – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-11` | `COMM005-VDC-TF-011` | Đúng/Sai | KHTN 9 (Lọc nước nhiễm phèn) — Tự điều chỉnh, chống kẻ ăn theo, tư duy phân kì vs hội tụ | Ch.1 (`1.2.1.5.b, 1.5.5.1.a–c`) | a) Sai – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-12` | `COMM005-VDC-TF-012` | Đúng/Sai | Tiếng Anh 10 — 7 xu hướng đổi mới & bẫy hình thức hóa công nghệ trong đánh giá | Ch.1 (`1.4.1, 1.4.2.1–1.4.2.7`) | a) Sai – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-13` | `COMM005-VDC-TF-013` | Đúng/Sai | Trường THCS — Xung đột chức năng quản lí/giải trình với hỗ trợ phát triển khi xếp hạng giáo viên | Ch.1 (`1.1.2, 1.1.3.4–1.1.3.5, 1.2.2.2`) | a) Đúng – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-14` | `COMM005-VDC-TF-014` | Đúng/Sai | GDCD 10 (Quyền bình đẳng) — Đánh giá đồng đẳng làm bước đệm cho tự đánh giá | Ch.1 (`1.2.1.1.a–b, 1.4.1.3`) & Ch.2 (`2.1.1.5`) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-15` | `COMM005-VDC-TF-015` | Đúng/Sai | KHTN 9 (Năng lượng tái tạo) — 4 hoạt động phân biệt phương pháp & công cụ | Ch.1 (`1.3.3–1.3.4`), Ch.2 (`2.1.1.6` H2.1, `2.2.5.1`) & Ch.3 (`3.1.1.2.b, 3.1.3.5` B5.2, `3.1.6.2, 3.1.7.1`) | a) Đúng – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-16` | `COMM005-VDC-TF-016` | Đúng/Sai | Lớp 9 — Phân biệt 4 loại hồ sơ học tập & vai trò chú giải minh chứng | Ch.2 (`2.2.5.3`) & Ch.3 (`3.1.7.3–3.1.7.4, 3.1.7.6`) | a) Sai – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-17` | `COMM005-VDC-TF-017` | Đúng/Sai | Công nghệ 9 (Hệ thống tưới nhỏ giọt tự động) — Quan sát sản phẩm & kiểm soát thiên kiến | Ch.1 (`1.3.6`) & Ch.2 (`2.2.2.2–2.2.2.5`) | a) Đúng – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-18` | `COMM005-VDC-TF-018` | Đúng/Sai | Lịch sử 12 (Hội nhập KTQT) — Bảng phổ điểm rộng/hẹp & độ lệch tự đánh giá | Ch.2 (`2.2.1.4` Bảng 2.3) & Ch.3 (`3.1.1.3.a1–a2, 3.1.1.3.b1, 3.1.3.5` B5.2) | a) Đúng – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-19` | `COMM005-VDC-TF-019` | Đúng/Sai | Sinh học 11 (Quang hợp) — 4 nội dung & 4 chủ thể ĐGTX, tôn trọng khác biệt không so sánh ngang | Ch.2 (`2.1.1.3, 2.1.1.5, 2.1.1.7`) | a) Sai – b) Đúng – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-20` | `COMM005-VDC-TF-020` | Đúng/Sai | Vật lí 12 — Đánh giá định kì: 3 phương pháp chủ yếu & 9 nguyên tắc tổ chức | Ch.2 (`2.1.2.6–2.1.2.7`) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-21` | `COMM005-VDC-TF-021` | Đúng/Sai | Hóa học 10 (Liên kết hóa học) — Bảng dữ liệu 3 HS xung đột ĐGTX vs ĐGĐK | Ch.1 (`1.3.6`) & Ch.2 (`2.1.3.1` Bảng 2.1, `2.1.3.2`) | a) Đúng – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-22` | `COMM005-VDC-TF-022` | Đúng/Sai | Địa lí 12 (Chuyển dịch cơ cấu kinh tế) — 4 dạng hỏi đáp, thời gian chờ & thiên kiến | Ch.1 (`1.3.5`) & Ch.2 (`2.2.3.3–2.2.3.5`) | a) Sai – b) Sai – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-23` | `COMM005-VDC-TF-023` | Đúng/Sai | GDTC & HĐTN 8 (Tập huấn sơ cứu) — Quan sát định trước vs không định trước & sổ sự kiện thường nhật | Ch.1 (`1.2.2.1`) & Ch.2 (`2.2.2.3–2.2.2.5`) | a) Đúng – b) Đúng – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-24` | `COMM005-VDC-TF-024` | Đúng/Sai | Mĩ thuật 8 & Công nghệ 10 (Mô hình nhà chống lũ) — Sản phẩm đơn giản vs phức tạp & quy trình 5 bước | Ch.2 (`2.2.4.2–2.2.4.5`) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-25` | `COMM005-VDC-TF-025` | Đúng/Sai | Ngữ văn 9 & Lịch sử 11 — Phối hợp TNKQ & tự luận; đoán mò vs hiệu ứng thứ tự chấm | Ch.2 (`2.2.1.3–2.2.1.4` Bảng 2.3) & Ch.3 (`3.1.1.3.a1, 3.1.1.3.b1`) | a) Đúng – b) Sai – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-26` | `COMM005-VDC-TF-026` | Đúng/Sai | Tin học 11 (Cẩm nang an toàn số) — e-Portfolio & hồ sơ dự án: cấu trúc 9 thành phần | Ch.2 (`2.2.5.4`) & Ch.3 (`3.1.7.3–3.1.7.4, 3.1.7.6`) | a) Sai – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-27` | `COMM005-VDC-TF-027` | Đúng/Sai | Âm nhạc 7, Vật lí 10, Tiếng Anh 11 — Bản chất đa dạng hóa để bù trừ điểm mù đo lường | Ch.1 (`1.2.2.4, 1.2.2.9`) & Ch.2 (`2.2.1–2.2.5`) | a) Đúng – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-28` | `COMM005-VDC-TF-028` | Đúng/Sai | GDCD 11 (Tranh biện công dân số) — Kiểm soát sai số trí nhớ, vị trí chỗ ngồi & mệt mỏi lớp đông | Ch.1 (`1.3.5–1.3.6`) & Ch.2 (`2.2.2.5, 2.2.3.5`) | a) Sai – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-29` | `COMM005-VDC-TF-029` | Đúng/Sai | Hóa 10 — Chủ quan ẩn trong ma trận đề trắc nghiệm khách quan chấm máy | Ch.1 (`1.2.2.1–1.2.2.2`) & Ch.3 (`3.1.1.3.b1, 3.1.3.2, 3.1.3.5` B1–4) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-30` | `COMM005-VDC-TF-030` | Đúng/Sai | KHTN 8 (Tốc độ phản ứng) — Bảng kiểm quy đổi điểm, thang đồ thị vs mô tả & trình tự viết Rubric | Ch.3 (`3.1.4.2, 3.1.5.2.b–c, 3.1.5.5, 3.1.6.1, 3.1.6.3`) | a) Sai – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-31` | `COMM005-VDC-TF-031` | Đúng/Sai | Toán 11 — Bề mặt tờ đề vs thiết kế ẩn, ma trận vs bản đặc tả & vai trò hướng dẫn chấm | Ch.3 (`3.1.3.3, 3.1.3.5` B1 & B3) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-32` | `COMM005-VDC-TF-032` | Đúng/Sai | Vật lí 10 (Công & hiệu suất) — Mục đích vs mục tiêu; quy trình 8 bước vs 4 bước | Ch.1 (`1.3.1–1.3.2`) & Ch.3 (`3.2.1`) | a) Đúng – b) Đúng – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-33` | `COMM005-VDC-TF-033` | Đúng/Sai | Ngữ văn 11 & Địa lí 10 (Đô thị hóa xanh) — 4 dạng tự luận mở vs tự luận đóng & cách chấm | Ch.3 (`3.1.1.3.a2, 3.1.3.5` B5.2) | a) Đúng – b) Sai – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-34` | `COMM005-VDC-TF-034` | Đúng/Sai | Sinh học 11 (Tuần hoàn & miễn dịch) — Bắt lỗi kĩ thuật ở 4 dạng câu hỏi TNKQ | Ch.3 (`3.1.1.3.b2`) | a) Sai – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-35` | `COMM005-VDC-TF-035` | Đúng/Sai | Toán 9 (Xác suất thực nghiệm căng-tin) — Vỏ bối cảnh thực tế không tự nâng câu Biết lên Vận dụng | Ch.1 (`1.5.3.1`) & Ch.3 (`3.1.1.3.c`) | a) Đúng – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-36` | `COMM005-VDC-TF-036` | Đúng/Sai | Địa lí 11 (Kinh tế biển) — Cấu trúc bài tập, bài tập mở vs đóng & bước thử nghiệm | Ch.3 (`3.1.2.2, 3.1.2.4–3.1.2.5`) | a) Đúng – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-37` | `COMM005-VDC-TF-037` | Đúng/Sai | Hóa học 12 (Pin điện & điện phân) — Quy trình 6 bước thiết kế đề: HDC song song & thẩm định | Ch.1 (`1.2.2.7`) & Ch.3 (`3.1.3.5`) | a) Đúng – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-38` | `COMM005-VDC-TF-038` | Đúng/Sai | Tiếng Anh 11 (Thuyết trình) — So sánh thang số, đồ thị, mô tả; lỗi gộp tiêu chí & chia quá 5 mức | Ch.3 (`3.1.5.2, 3.1.5.5`) | a) Sai – b) Đúng – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-39` | `COMM005-VDC-TF-039` | Đúng/Sai | Ngữ văn 10 (Báo cáo nghiên cứu) — Rubric phân tích vs tổng thể & lỗi phó từ mơ hồ | Ch.3 (`3.1.6.1–3.1.6.4`) | a) Đúng – b) Sai – c) Đúng – d) Sai | [x] Đã tích hợp |
| `VDC-40` | `COMM005-VDC-TF-040` | Đúng/Sai | Tin học 9 (Trình chiếu đa phương tiện) — Phối hợp Bảng kiểm, Thang đo & Rubric theo mục đích | Ch.3 (`3.1.4.2, 3.1.5.2, 3.1.6.2`) | a) Sai – b) Đúng – c) Đúng – d) Đúng | [x] Đã tích hợp |
| `VDC-41` | `COMM005-VDC-TF-041` | Đúng/Sai | Sinh học 12 (Bảo tồn đa dạng sinh học) — Rà soát bảng kế hoạch theo 5 tiêu chí | Ch.3 (`3.2.1`) | a) Đúng – b) Sai – c) Sai – d) Đúng | [x] Đã tích hợp |
| `VDC-42` | `COMM005-VDC-TF-042` | Đúng/Sai | Vật lí 11 (Dòng điện xoay chiều) — Câu TNKQ liên hoàn, phủ định không in đậm & chênh độ dài | Ch.1 (`1.2.2.2–1.2.2.3`) & Ch.3 (`3.1.1.3.b2`) | a) Sai – b) Đúng – c) Sai – d) Sai | [x] Đã tích hợp |
| `VDC-43` | `COMM005-C1-MCQ-101` | MCQ | KHTN 9 (Định luật Ohm) — Nghịch lí độ tin cậy cao – độ giá trị thấp | Ch.1 (`1.2.2.1–1.2.2.2, 1.3.3` VD1) & Ch.3 (`3.1.3.2`) | **B** | [x] Đã tích hợp |
| `VDC-44` | `COMM005-C1-MCQ-102` | MCQ | 4 tổ chuyên môn — Bảng tỉ trọng thời lượng đối chiếu kim tự tháp 3 triết lí | Ch.1 (`1.4.1` Hình 1.4, `1.4.2.6–1.4.2.7`) | **D** | [x] Đã tích hợp |
| `VDC-45` | `COMM005-C1-MCQ-103` | MCQ | Tiếng Anh 6 & KHTN 6 — Giới hạn bản chất của đánh giá nhóm vs cá nhân | Ch.1 (`1.2.1.5.a–b, 1.2.2.1, 1.2.2.9`) | **A** | [x] Đã tích hợp |
| `VDC-46` | `COMM005-C1-MCQ-104` | MCQ | Lịch sử 10 — Phối hợp mục tiêu SMART và phản hồi hướng nhiệm vụ trong quy trình 8 bước | Ch.1 (`1.3.2, 1.3.7`) | **C** | [x] Đã tích hợp |
| `VDC-47` | `COMM005-C1-MCQ-105` | MCQ | GDKT&PL 11 — Chẩn đoán thành tố GRASPS bị thiếu và hệ quả đánh giá thực | Ch.1 (`1.5.3.2`) | **B** | [x] Đã tích hợp |
| `VDC-48` | `COMM005-C1-MCQ-106` | MCQ | Toán 12 — Phân định giữa chẩn đoán/hỗ trợ và xác nhận phân loại khi diễn giải cùng bộ điểm | Ch.1 (`1.1.3.1–1.1.3.4`) | **D** | [x] Đã tích hợp |
| `VDC-49` | `COMM005-C2-MCQ-101` | MCQ | Địa lí 10 (Dân cư) — Phân loại phương pháp, công cụ & hình thức qua 4 hoạt động | Ch.2 (`2.1.1.6, 2.1.2.6, 2.2.5.1`) & Ch.3 (`3.1.1.2.b`) | **A** | [x] Đã tích hợp |
| `VDC-50` | `COMM005-C2-MCQ-102` | MCQ | Toán 8 — Đánh giá thường xuyên giả danh vs khai thác định kì vì tiến bộ | Ch.1 (`1.4.1.2`), Ch.2 (`2.1.1.1–2.1.1.2, 2.1.3.2`) & Ch.3 (`3.1.3.6`) | **D** | [x] Đã tích hợp |
| `VDC-51` | `COMM005-C2-MCQ-103` | MCQ | HĐTN 9 — Quan sát không định trước + ghi chép sự kiện thường nhật ngoài kịch bản | Ch.2 (`2.2.2.3–2.2.2.5`) | **C** | [x] Đã tích hợp |
| `VDC-52` | `COMM005-C2-MCQ-104` | MCQ | Sinh 10 (lớp 44 HS) — Khắc phục hạn chế mất thời gian, ít HS tham gia của hỏi – đáp truyền thống | Ch.2 (`2.2.3.3–2.2.3.5`) | **B** | [x] Đã tích hợp |
| `VDC-53` | `COMM005-C2-MCQ-105` | MCQ | Lớp 9 — Chọn đúng cặp hồ sơ tiến bộ & hồ sơ mục tiêu cho hai nhu cầu sư phạm cụ thể | Ch.2 (`2.2.5.3`) & Ch.3 (`3.1.7.4`) | **C** | [x] Đã tích hợp |
| `VDC-54` | `COMM005-C2-MCQ-106` | MCQ | Công nghệ 11 (Cầu chịu lực) — Xử lí chênh lệch sản phẩm nhóm đẹp nhưng 2/4 HS không tham gia quá trình | Ch.1 (`1.2.1.5.b`) & Ch.2 (`2.2.4.4–2.2.4.5`) | **A** | [x] Đã tích hợp |
| `VDC-55` | `COMM005-C3-MCQ-101` | MCQ | Địa lí 11 — Cặp lỗi đồng nghĩa & lặp cụm mở đầu trong câu TNKQ nhiều lựa chọn | Ch.1 (`1.2.2.2`) & Ch.3 (`3.1.1.3.b2`) | **C** | [x] Đã tích hợp |
| `VDC-56` | `COMM005-C3-MCQ-102` | MCQ | Lịch sử 10 — Lỗi câu ghép đôi 4–4 bằng nhau cho phép suy loại trừ & cách khắc phục | Ch.3 (`3.1.1.3.b2`) | **B** | [x] Đã tích hợp |
| `VDC-57` | `COMM005-C3-MCQ-103` | MCQ | Hóa 10 (Pha chế dung dịch) — Chọn bảng kiểm thay vì thang đo/Rubric cho 8 thao tác an toàn nhị phân | Ch.3 (`3.1.4.2, 3.1.5.2, 3.1.6.2`) | **D** | [x] Đã tích hợp |
| `VDC-58` | `COMM005-C3-MCQ-104` | MCQ | Toán 10 — Vì sao hai đề cùng ma trận nhưng thiếu bản đặc tả vẫn lệch yêu cầu hành vi & độ giá trị | Ch.3 (`3.1.3.5` B3.2) | **A** | [x] Đã tích hợp |
| `VDC-59` | `COMM005-C3-MCQ-105` | MCQ | Ngữ văn 12 — Khắc phục Rubric dùng phó từ mơ hồ & lệch 40% trọng số sang hình thức trình chiếu | Ch.3 (`3.1.6.3`) | **B** | [x] Đã tích hợp |
| `VDC-60` | `COMM005-C3-MCQ-106` | MCQ | KHTN 8 (Khối lượng riêng & áp suất) — Chẩn đoán cặp tiêu chí rà soát kế hoạch bị vi phạm | Ch.1 (`1.2.2.7`) & Ch.3 (`3.2.1`) | **D** | [x] Đã tích hợp |

### Thống kê phân bố

| Tiêu chí | Chi tiết | Số lượng | Tỉ lệ |
| :--- | :--- | :---: | :---: |
| **Định dạng** | Đúng/Sai chùm 4 ý (`VDC-01` → `VDC-42`) | 42 câu (168 ý) | 70% |
| | Trắc nghiệm 4 lựa chọn (`VDC-43` → `VDC-60`) | 18 câu (72 PA) | 30% |
| **Theo chương** | Chương 1 (14 Đ/S + 6 MCQ) | 20 câu | 33,3% |
| | Chương 2 (14 Đ/S + 6 MCQ) | 20 câu | 33,3% |
| | Chương 3 (14 Đ/S + 6 MCQ) | 20 câu | 33,3% |

---

## PHẦN 2. DANH SÁCH CHI TIẾT 60 CÂU HỎI VDC

---

### Câu `[VDC-01]` — `COMM005-VDC-TF-001`
- **Mã câu:** `[VDC-01]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`khai-niem`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.1.1.1–1.1.1.4, 1.1.3.2–1.1.3.3`)
- **Nội dung câu hỏi:**
  > Trong tháng đầu năm học ở một trường trung học cơ sở diễn ra bốn việc thực tế liên quan đến kiểm tra, đo lường và đánh giá học sinh:
  >
  > - **Việc 1:** Giáo viên Địa lí thu phiếu khảo sát kiến thức nền của học sinh lớp 6 rồi xếp vào tủ lưu trữ, chưa chấm, chưa phân tích hay đưa ra nhận xét nào.
  > - **Việc 2:** Giáo viên Ngữ văn chấm bài viết nghị luận đạt 7,5 điểm; giáo viên Vật lí dùng thước đo chiều dài bàn thí nghiệm đạt 120,0 cm.
  > - **Việc 3:** Giáo viên Tiếng Anh phát một đề trắc nghiệm 10 câu từ vựng; đồng nghiệp cho rằng ngay khi phát đề thì quá trình đánh giá đã tự động hoàn tất.
  > - **Việc 4:** Giáo viên Toán ghi nhận lỗi giải phương trình qua phiếu học tập để điều chỉnh ví dụ giảng tiết sau mà không cho điểm hay xếp thứ hạng học sinh.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất bốn khái niệm cơ bản:
  - **a)** Việc thu phiếu rồi lưu tủ ở trường hợp 1 đã thực hiện khâu kiểm tra nhưng chưa hình thành trọn vẹn một quá trình đánh giá.
  - **b)** Con số 7,5 điểm ở môn Ngữ văn khó ổn định như phép đo 120,0 cm vì đối tượng giáo dục là con người chịu chi phối tâm lí.
  - **c)** Ý kiến của đồng nghiệp ở trường hợp 3 hợp lí vì tờ đề 10 câu đã tự thân bao gồm khâu diễn giải và ra quyết định sư phạm.
  - **d)** Cách làm ở trường hợp 4 chưa phải đánh giá vì hoạt động này thiếu khâu gán điểm số và xếp thứ hạng giữa các học sinh.
- **Đáp án:** **a) Đúng – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 1.1.1.2, thực tế có thể tiến hành thu thập thông tin (kiểm tra) nhưng không đánh giá. Đánh giá (1.1.1.1) đòi hỏi phân tích, diễn giải dữ liệu, rút nhận định và ra quyết định.
  - **b) Đúng** *(TH)*: Theo mục 1.1.1.3, đối tượng đo lường trong giáo dục là con người có ý thức, bị tác động bởi cảm xúc và hoàn cảnh nên khó đo trực tiếp, chính xác như đại lượng vật lí tự nhiên.
  - **c) Sai** *(VDC)*: Tờ đề 10 câu từ vựng là trắc nghiệm (phép thử thu thập dữ liệu — 1.1.1.4). Bản thân công cụ phép thử không tự chứa khâu phân tích, phán đoán giá trị và ra quyết định của đánh giá (1.1.1.1).
  - **d) Sai** *(VDC)*: Theo mục 1.1.1.1 và 1.1.3.2–1.1.3.3, đánh giá có thể nhằm điều chỉnh dạy học và hỗ trợ người học kịp thời mà không bắt buộc lượng hóa bằng điểm số hay xếp thứ hạng.
- **Ghi nhớ cốt lõi:** Kiểm tra và trắc nghiệm chỉ dừng ở thu thập thông tin; **đánh giá** đòi hỏi diễn giải dữ liệu và ra quyết định sư phạm, không đồng nghĩa với việc phải cho điểm.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.1.1–1.1.1.4 & 1.1.3.2–1.1.3.3
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-02]` — `COMM005-VDC-TF-002`
- **Mã câu:** `[VDC-02]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`vai-tro-chuc-nang`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.1.3.1, 1.1.3.4, 1.2.1.3, 1.3.6`)
- **Nội dung câu hỏi:**
  > Trong năm học, một trường trung học phổ thông tổ chức ba đợt kiểm tra viết trên giấy với ba mục đích sử dụng kết quả khác nhau:
  >
  > - **Đợt A:** Trước khi dạy chương Hàm số bậc hai (Toán 10), giáo viên phát phiếu 10 phút kiểm tra kĩ năng giải phương trình bậc nhất để phân nhóm hỗ trợ đầu chương.
  > - **Đợt B:** Cuối học kì, học sinh làm bài kiểm tra nhằm xác định các em có đạt ngưỡng yêu cầu tối thiểu để công nhận hoàn thành môn học hay không.
  > - **Đợt C:** Nhà trường tổ chức kì thi chọn 10 học sinh vào đội tuyển học sinh giỏi cấp tỉnh dựa trên thứ hạng từ cao xuống thấp của 80 thí sinh.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về loại hình và chức năng đánh giá:
  - **a)** Đợt A thuộc đánh giá quá trình vì diễn ra ngay trong lớp học nhằm hỗ trợ học sinh trước khi hoàn thành chương học mới.
  - **b)** Cả Đợt B và Đợt C đều đặt trọng tâm vào việc xác định học sinh có vượt qua ngưỡng trình độ tối thiểu quy định chung.
  - **c)** Phân nhóm hỗ trợ ở Đợt A phản ánh nhu cầu học tập tại thời điểm đó chứ không dùng để dán nhãn cố định năng lực học sinh.
  - **d)** Xét về tác động tâm lí xã hội, Đợt C tạo áp lực cạnh tranh cao hơn Đợt B do đối chiếu thứ hạng giữa các thí sinh.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(TH)*: Theo mục 1.2.1.3.a và 1.1.3.1, kiểm tra trước khi bắt đầu dạy chương mới để phát hiện lỗ hổng nền và lập kế hoạch hỗ trợ thuộc đánh giá chẩn đoán, không phải đánh giá quá trình.
  - **b) Sai** *(VDC)*: Theo mục 1.1.3.4, chức năng xác nhận có hai nhánh: Đợt B đối chiếu ngưỡng tối thiểu để công nhận hoàn thành, còn Đợt C chú trọng so sánh thứ hạng giữa các thí sinh để tuyển chọn 10 em đứng đầu.
  - **c) Đúng** *(VD)*: Theo mục 1.3.6, phân nhóm theo kết quả đánh giá không nhằm dán nhãn cố định mà phục vụ xác định nhu cầu hỗ trợ tại từng thời điểm và nội dung cụ thể.
  - **d) Đúng** *(VDC)*: Giáo trình (1.1.3.4) chỉ rõ yếu tố đối chiếu giữa các học sinh với nhau trong các kì thi phân loại, tuyển chọn tạo ra sự cạnh tranh và áp lực lớn hơn so với xét đạt ngưỡng tối thiểu.
- **Ghi nhớ cốt lõi:** Chức năng xác nhận có **hai nhánh khác bản chất**: đối chiếu ngưỡng tối thiểu (công nhận đạt) và đối chiếu thứ hạng tương đối (phân loại, tuyển chọn).
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.3.1, 1.1.3.4, 1.2.1.3 & 1.3.6
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-03]` — `COMM005-VDC-TF-003`
- **Mã câu:** `[VDC-03]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`triet-li-xu-huong`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.1.a–b, 1.4.1.2–1.4.1.3`)
- **Nội dung câu hỏi:**
  > Trong môn Sinh học lớp 10 (chủ đề **Phân bào**), giáo viên soạn sẵn một bảng tiêu chí cho bài thuyết trình, sau đó tổ chức ba bước nối tiếp:
  >
  > - **Bước 1:** Giáo viên quan sát buổi tập dượt, ghi nhận những điểm lớp còn nhầm giữa nguyên phân và giảm phân để điều chỉnh sơ đồ giảng ở tiết sau.
  > - **Bước 2:** Học sinh dùng bảng tiêu chí của giáo viên để góp ý bài nhóm bạn, rồi tự đối chiếu bài nhóm mình và viết hai mục tiêu cần sửa trước khi báo cáo.
  > - **Bước 3:** Thấy một số học sinh góp ý bạn còn cảm tính, giáo viên hướng dẫn cách viện dẫn tiêu chí cụ thể và phản hồi lại cách tự đánh giá của các em.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về các triết lí đánh giá trong tình huống:
  - **a)** Bước 2 vẫn thuộc đánh giá vì học tập bởi bảng tiêu chí đã được giáo viên thiết kế sẵn chứ không phải học sinh lập ra.
  - **b)** Ranh giới cốt lõi phân biệt hai triết lí ở Bước 1 và Bước 2 nằm ở chủ thể trực tiếp sử dụng tiêu chí điều chỉnh việc học.
  - **c)** Sự hướng dẫn của giáo viên ở Bước 3 là điều kiện cần để hoạt động đánh giá như là hoạt động học tập bớt cảm tính.
  - **d)** Trong đánh giá vì sự tiến bộ của người học, giáo viên thực hiện đánh giá còn phụ huynh và học sinh đứng ngoài tiến trình này.
- **Đáp án:** **a) Sai – b) Đúng – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 1.4.1.3, trong đánh giá như là hoạt động học tập, tiêu chí có thể do giáo viên chuẩn bị hướng dẫn. Ranh giới quyết định là học sinh trực tiếp tự giám sát, góp ý đồng đẳng và lập mục tiêu sửa bài.
  - **b) Đúng** *(VDC)*: Bước 1 giáo viên giữ vai trò chủ đạo phân tích lỗi để điều chỉnh sơ đồ giảng (đánh giá vì học tập — 1.4.1.2); Bước 2 học sinh giữ vai trò chủ đạo tự đối chiếu tiêu chí và lập mục tiêu cải thiện (đánh giá như là hoạt động học tập — 1.4.1.3).
  - **c) Đúng** *(VD)*: Mục 1.4.1.3 và 1.2.1.1.b nhấn mạnh giáo viên vẫn giữ vai trò chuẩn bị hướng dẫn, điều phối, giám sát và phản hồi kịp thời để khắc phục cảm tính khi học sinh đánh giá đồng đẳng.
  - **d) Sai** *(TH)*: Theo mục 1.4.1.2, trong đánh giá vì sự tiến bộ của người học, giáo viên giữ vai trò chủ đạo nhưng cha mẹ học sinh và học sinh vẫn được tham gia dưới sự hướng dẫn của giáo viên.
- **Ghi nhớ cốt lõi:** Phân biệt **đánh giá vì học tập** và **đánh giá như là hoạt động học tập** dựa vào **chủ thể trực tiếp giám sát và điều chỉnh việc học**, không dựa vào ai soạn sẵn bảng tiêu chí.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.1.a–b & 1.4.1.2–1.4.1.3
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-04]` — `COMM005-VDC-TF-004`
- **Mã câu:** `[VDC-04]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nguyen-tac`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.1–1.2.2.3, 1.5.2, 1.5.3.2`), Ch.2 (`2.1.1.7.e`) & Ch.3 (`3.1.6.2–3.1.6.3, 3.1.7.6`)
- **Nội dung câu hỏi:**
  > Trong một dự án môn Lịch sử lớp 12 về giải pháp bảo tồn di tích địa phương, giáo viên cân nhắc hai phương án nhằm bảo đảm tính công bằng khi chấm điểm:
  >
  > - **Phương án 1:** Yêu cầu cả lớp làm một bài viết cá nhân 45 phút trên giấy với đề đóng để mọi học sinh có điều kiện làm bài giống nhau.
  > - **Phương án 2:** Cho học sinh chọn một trong ba định dạng sản phẩm (bài báo tường, bản tin phát thanh, tờ rơi tuyên truyền) gửi câu lạc bộ địa phương, chấm chung một phiếu tiêu chí công khai (dự thảo dành 35% điểm cho kĩ thuật quay dựng hoặc in ấn).
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về hai phương án đánh giá trên:
  - **a)** Phương án 1 giữ đồng nhất điều kiện thi nhưng có nguy cơ đánh đổi tính giá trị và tính xác thực của nhiệm vụ bảo tồn.
  - **b)** Cho phép chọn ba định dạng sản phẩm cùng chấm theo một chuẩn năng lực thống nhất ở Phương án 2 phù hợp tinh thần công bằng.
  - **c)** Dự thảo phân bổ 35% điểm cho kĩ thuật quay dựng và in ấn ở Phương án 2 giúp cân bằng công bằng giữa ba định dạng sản phẩm.
  - **d)** Chuyển trọng số 35% sang độ tin cậy tư liệu và sức thuyết phục lập luận giúp Phương án 2 cân bằng tốt công bằng với giá trị.
- **Đáp án:** **a) Đúng – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Đồng nhất bài viết 45 phút dễ chấm nhưng khó đo năng lực vận dụng giải quyết vấn đề thực tế như bản chất đánh giá thực (1.5.3.2, 1.2.2.1).
  - **b) Đúng** *(VDC)*: Theo mục 1.2.2.3, 1.5.2 và 2.1.1.7.e, công bằng không đòi hỏi một định dạng cứng nhắc mà tạo cơ hội thể hiện năng lực theo thế mạnh trên cùng chuẩn yêu cầu cần đạt.
  - **c) Sai** *(VDC)*: Kĩ thuật quay dựng/in ấn không phải năng lực Lịch sử cốt lõi (1.2.2.1, 3.1.6.3 Bước 2), tạo chênh lệch giữa các định dạng và chịu chi phối bởi điều kiện thiết bị, kinh tế gia đình (1.2.2.3, 3.1.7.6).
  - **d) Đúng** *(VD)*: Đặt trọng số chính vào độ tin cậy tư liệu lịch sử và lập luận đề xuất bảo tồn giúp ba định dạng khác nhau cùng quy chiếu công bằng về mục tiêu môn học (3.1.6.2–3.1.6.3).
- **Ghi nhớ cốt lõi:** Công bằng trong đánh giá năng lực **không đồng nhất với ép cùng một định dạng thi**; tiêu chí trọng tâm phải neo vào năng lực môn học thay vì thiết bị hay hình thức.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — mục 1.2.2.1–1.2.2.3, 1.5.2, 1.5.3.2, 2.1.1.7.e, 3.1.6.2–3.1.6.3 & 3.1.7.6
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-05]` — `COMM005-VDC-TF-005`
- **Mã câu:** `[VDC-05]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nang-luc-pham-chat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.3, 1.5.1.1` Bảng 1.3, `1.5.3.1, 1.5.3.3`) & Ch.3 (`3.1.2.4`)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Xử lí nước cứng sinh hoạt vùng đá vôi** (môn Hóa học lớp 11), tổ chuyên môn thiết kế hai nhiệm vụ đánh giá sau:
  >
  > - **Nhiệm vụ 1:** Bài toán hỗn hợp gồm 6 ý tính toán nồng độ ion và kết tủa liên tiếp dựa trên số liệu giả định sách giáo khoa (thử nghiệm chỉ 12% học sinh lớp chuyên đạt từ 8/10 điểm).
  > - **Nhiệm vụ 2:** Dựa trên mẫu số liệu độ cứng nước giếng và chi phí vật liệu tại một xã miền núi, học sinh vận dụng Hóa học, Địa lí và Sinh học để đề xuất phương án làm mềm nước kèm phân tích ưu, nhược điểm.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về bản chất hai nhiệm vụ:
  - **a)** Dù chỉ 12% học sinh đạt điểm cao, Nhiệm vụ 1 về bản chất vẫn nghiêng về đánh giá kiến thức, kĩ năng trong bối cảnh hàn lâm.
  - **b)** Tỉ lệ đạt điểm cao thấp ở Nhiệm vụ 1 chứng tỏ nhiệm vụ này đã chuyển sang đo năng lực giải quyết vấn đề thực tiễn bậc cao.
  - **c)** Nhiệm vụ 2 thể hiện đặc trưng tích hợp liên môn và bối cảnh thực tế của đánh giá năng lực, phân biệt rõ với bài toán đơn môn.
  - **d)** Khi chấm Nhiệm vụ 2, thang đo phù hợp nên phản ánh bậc phát triển năng lực thay vì cộng dồn số lượng ý tính toán rời rạc.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo Bảng 1.3 (1.5.1.1), bài toán áp dụng công thức trong ngữ cảnh giả định đơn môn Hóa học, dù độ khó tính toán cao, vẫn mang logic đánh giá kiến thức và kĩ năng.
  - **b) Sai** *(VDC)*: Tỉ lệ điểm thấp chỉ phản ánh độ khó kĩ thuật tính toán chứ không biến một bài toán giả định đơn môn thành nhiệm vụ đánh giá năng lực gắn với bối cảnh thực tiễn (1.5.1.1, 1.5.3.1, 3.1.2.4).
  - **c) Đúng** *(TH)*: Kết nối Hóa học (ion, làm mềm nước), Địa lí (địa hình đá vôi) và Sinh học (sức khỏe người dùng) giải quyết vấn đề địa phương thể hiện đúng đặc trưng đánh giá năng lực (1.5.1.1 Bảng 1.3, 1.5.3.1).
  - **d) Đúng** *(VDC)*: Theo mục 1.5.1.1 và 1.5.3.3, đánh giá kiến thức – kĩ năng quy chiếu theo số lượng câu/ý đúng, còn đánh giá năng lực xác định theo độ khó nhiệm vụ và bậc phát triển năng lực.
- **Ghi nhớ cốt lõi:** Không đánh đồng **câu tính toán khó** với **đánh giá năng lực**; cốt lõi nằm ở bối cảnh thực tiễn, tính tích hợp liên môn và thang đo theo bậc phát triển.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.3, 1.5.1.1 (Bảng 1.3), 1.5.3.1, 1.5.3.3 & Chương 3, mục 3.1.2.4
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-06]` — `COMM005-VDC-TF-006`
- **Mã câu:** `[VDC-06]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nang-luc-pham-chat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.5.1.2, 1.5.3.1, 1.5.5.2.a & c`) & Ch.2 (`2.1.1.5`)
- **Nội dung câu hỏi:**
  > Cuối học kì I, giáo viên chủ nhiệm lớp 9 tổng hợp các nguồn minh chứng để đánh giá phẩm chất **Trung thực** đối với học sinh H:
  >
  > - **Trong lớp học:** Qua các bài kiểm tra suốt 4 tháng, H tự làm bài nghiêm túc và chủ động báo lại ngay khi bạn chấm cộng nhầm điểm.
  > - **Bài xử lí tình huống:** Trong bài viết giả định "Nếu vô tình dùng tài liệu mạng trong báo cáo nhóm, em sẽ trích dẫn thế nào?", H trình bày mạch lạc trách nhiệm minh bạch nguồn.
  > - **Ngoài trường học:** Phản hồi từ thư viện cộng đồng và gia đình ghi nhận H hai lần che giấu việc làm rách sách mượn và đổ lỗi cho người khác khi làm hỏng đồ dùng chung.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về cách diễn giải minh chứng phẩm chất:
  - **a)** Minh chứng nhất quán trong 4 tháng thi cử tại lớp đủ chứng minh phẩm chất trung thực đã ổn định vững chắc ở H trong mọi bối cảnh.
  - **b)** Bài viết xử lí tình huống giả định giúp xác nhận trực tiếp hành vi trung thực thực tế của H thay vì chỉ đo nhận thức giá trị.
  - **c)** Thông tin từ thư viện cộng đồng và gia đình mang tính tham khảo bên ngoài nên đứng ngoài nguồn minh chứng đánh giá thường xuyên.
  - **d)** Sự mâu thuẫn giữa các nguồn dữ liệu minh họa tính lệ thuộc bối cảnh, đòi hỏi kết luận đánh giá dựa trên đa nguồn, đa thời điểm.
- **Đáp án:** **a) Sai – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 1.5.3.1, phẩm chất lệ thuộc vào bối cảnh: học sinh có thể trung thực trong thi cử học đường nhưng chưa nhất quán ngoài cộng đồng hay gia đình.
  - **b) Sai** *(VD)*: Theo mục 1.5.5.2.c, tình huống đạo đức giả định đo nhận thức giá trị đạo đức trước khi chuyển hóa thành hành vi, không xác nhận trực tiếp hành vi ngoài đời (1.5.1.2).
  - **c) Sai** *(TH)*: Theo mục 2.1.1.5 và 1.5.5.2.a, cha mẹ và cộng đồng là các nguồn phối hợp quan trọng giúp kiểm chứng sự nhất quán của phẩm chất ngoài lớp học.
  - **d) Đúng** *(VDC)*: Đối lập giữa thi cử tại lớp và sinh hoạt ở thư viện/gia đình minh họa đúng yêu cầu nguyên tắc "Đa nguồn – Đa thời điểm" (1.5.5.2.a) và đặc tính lệ thuộc bối cảnh (1.5.3.1).
- **Ghi nhớ cốt lõi:** Phẩm chất **lệ thuộc bối cảnh** và không thể suy ra trực tiếp từ câu trả lời giả định; đánh giá cần phối hợp **đa nguồn – đa thời điểm** gồm cả gia đình, cộng đồng.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.5.1.2, 1.5.3.1, 1.5.5.2.a & c; Chương 2, mục 2.1.1.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-07]` — `COMM005-VDC-TF-007`
- **Mã câu:** `[VDC-07]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`loai-hinh`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.2, 1.2.1.4`)
- **Nội dung câu hỏi:**
  > Trong năm học, một trường trung học phổ thông đồng thời triển khai ba hoạt động đánh giá ở ba cấp độ khác nhau:
  >
  > - **Hoạt động 1:** Trong từng bài học, giáo viên sử dụng câu hỏi nhanh và phiếu học tập để điều chỉnh cách dạy và kiểm tra mức độ đạt mục tiêu bài học.
  > - **Hoạt động 2:** Ban giám hiệu chủ trì cùng các tổ chuyên môn kiểm tra chung toàn khối và rà soát mức độ phù hợp của kế hoạch giáo dục nhà trường.
  > - **Hoạt động 3:** Cơ quan quản lí giáo dục triển khai bộ công cụ chuẩn hóa trên diện rộng cấp quốc gia để so sánh kết quả và hoạch định chính sách.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phạm vi và đối tượng đánh giá:
  - **a)** Hoạt động 1 ưu tiên công cụ linh hoạt gắn bài học hơn là công cụ trắc nghiệm chuẩn hóa thiết kế cho khảo sát quy mô lớn.
  - **b)** Hoạt động 2 và Hoạt động 3 đều thuộc cùng phạm vi đánh giá diện rộng vì có sự tham gia của nhiều lớp học cùng lúc.
  - **c)** Dựa vào đối tượng đánh giá, dữ liệu điểm học sinh ở Hoạt động 3 dùng để đánh giá trực tiếp năng lực hành nghề của từng giáo viên.
  - **d)** Khi ban giám hiệu rà soát kế hoạch giáo dục ở Hoạt động 2, đối tượng đánh giá đã mở rộng từ người học sang chương trình.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 1.2.1.4.a, đánh giá trên lớp học cần công cụ đơn giản, thiết thực, đa dạng gắn tiến trình học tập chứ không dùng các bài trắc nghiệm chuẩn hóa quy mô lớn.
  - **b) Sai** *(TH)*: Theo mục 1.2.1.4.b–c, Hoạt động 2 diễn ra trong phạm vi một trường học do ban giám hiệu chủ trì (đánh giá dựa vào nhà trường), còn Hoạt động 3 thuộc đánh giá diện rộng.
  - **c) Sai** *(VDC)*: Theo mục 1.2.1.2, đối tượng đánh giá gồm bốn nhóm khác nhau (người học, giáo viên, chương trình, cơ sở giáo dục). Dữ liệu diện rộng phục vụ hoạch định chính sách và đánh giá hệ thống, không quy kết trực tiếp từng giáo viên.
  - **d) Đúng** *(VDC)*: Mục 1.2.1.2 chỉ rõ đối tượng đánh giá không giới hạn ở người học mà còn gồm chương trình giáo dục, giáo viên và cơ sở giáo dục.
- **Ghi nhớ cốt lõi:** Cần phân biệt rạch ròi **3 phạm vi** (lớp học, nhà trường, diện rộng) và **4 đối tượng đánh giá** (người học, giáo viên, chương trình, cơ sở giáo dục) để tránh dùng sai dữ liệu.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.2 & 1.2.1.4
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-08]` — `COMM005-VDC-TF-008`
- **Mã câu:** `[VDC-08]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nguyen-tac`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.4–1.2.2.7`) & Ch.3 (`3.2.1`)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Sóng cơ và giao thoa sóng** (Vật lí lớp 11, thời lượng 6 tiết, sĩ số 42 học sinh), giáo viên dự kiến áp dụng đồng thời bốn minh chứng bắt buộc để bảo đảm tính toàn diện: (1) phiếu trắc nghiệm đầu mỗi tiết, (2) bảng kiểm thao tác thực hành cá nhân cho cả 42 em, (3) báo cáo dự án viết tay, và (4) nhật kí phản tư từng tuần. Do quá tải, giáo viên phải mất ba tuần sau khi kết thúc chủ đề mới trả lại nhận xét cho học sinh.
  >
  > - **Hệ quả 1:** Số lượng công cụ dày đặc vượt thời lượng 6 tiết nên khâu thu thập thao tác cá nhân phải rút ngắn thành quan sát lướt.
  > - **Hệ quả 2:** Học sinh chỉ nhận được phản hồi chi tiết khi lớp đã chuyển sang chương tiếp theo và hoàn tất bài kiểm tra giữa kì.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về sự xung đột giữa các nguyên tắc đánh giá:
  - **a)** Tình huống cho thấy việc tăng số lượng công cụ quá mức có thể tạo xung đột giữa nguyên tắc toàn diện với tính hiệu quả, khả thi.
  - **b)** Miễn sao giáo viên thu đủ bốn loại minh chứng đã định trước thì kế hoạch vẫn bảo đảm đầy đủ nguyên tắc thường xuyên và có hệ thống.
  - **c)** Phản hồi gửi sau ba tuần khi đã sang chương mới vẫn giữ trọn vẹn tác động hỗ trợ tiến bộ của nguyên tắc phát triển.
  - **d)** Giải pháp phù hợp cho sĩ số 42 học sinh là cắt giảm khâu đánh giá thực hành để tập trung vào một bài kiểm tra viết.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 1.2.2.4 và 3.2.1, toàn diện đòi hỏi bao quát đủ khía cạnh mục tiêu bằng công cụ phối hợp hợp lí, nhưng phải cân đối tính khả thi về thời lượng, sĩ số và thiết bị.
  - **b) Sai** *(VDC)*: Theo mục 1.2.2.5, tính thường xuyên đòi hỏi nắm bắt kịp thời khó khăn để điều chỉnh dạy và học ngay trong quá trình; thu nhiều minh chứng nhưng xử lí dồn ứ không giúp điều chỉnh kịp thời.
  - **c) Sai** *(VDC)*: Phản hồi quá trễ khiến học sinh không còn cơ hội sửa sai ngay trong chủ đề đang học, làm suy giảm ý nghĩa hỗ trợ và phát triển năng lực (1.2.2.5, 1.2.2.6).
  - **d) Sai** *(VD)*: Loại bỏ đánh giá thực hành sẽ làm hụt mục tiêu kĩ năng thí nghiệm, vi phạm nguyên tắc tính mục tiêu và toàn diện (1.2.2.1, 1.2.2.4). Nên tinh giản công cụ và luân phiên theo nhóm.
- **Ghi nhớ cốt lõi:** Các nguyên tắc đánh giá phải được **cân bằng động**: theo đuổi tính toàn diện bằng cách nhồi nhét công cụ quá tải sẽ phá vỡ tính khả thi và làm trễ phản hồi.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1, 1.2.2.4–1.2.2.7 & Chương 3, mục 3.2.1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-09]` — `COMM005-VDC-TF-009`
- **Mã câu:** `[VDC-09]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`quy-trinh-8-buoc`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.2, 1.3.6–1.3.8`)
- **Nội dung câu hỏi:**
  > Sau bài viết nghị luận xã hội lớp 11, giáo viên triển khai ba thao tác ở nửa sau của **quy trình đánh giá 8 bước**:
  >
  > - **Thao tác 1:** Khi đọc bài của học sinh có chữ viết xấu, giáo viên chấm chặt hơn ở tiêu chí lập luận và không rà soát lại hướng dẫn chấm.
  > - **Thao tác 2:** Trên bài của học sinh đạt 5,5 điểm, giáo viên ghi lời nhận xét: "Em còn thiếu năng lực viết và cần chăm chỉ hơn ở bài sau".
  > - **Thao tác 3:** Thấy cả lớp yếu khâu dẫn chứng, giáo viên giữ nguyên bài giảng cũ nhưng dự định đổi câu hỏi dễ hơn ở lần kiểm tra kế tiếp.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật trong quy trình 8 bước:
  - **a)** Thao tác 1 phản ánh đúng nguyên tắc linh hoạt điều chỉnh trọng số theo ấn tượng chung để khích lệ học sinh rèn luyện trình bày.
  - **b)** Lời nhận xét ở Thao tác 2 thiên về đánh giá cá nhân chung chung thay vì phản hồi hướng nhiệm vụ giúp học sinh biết cách sửa.
  - **c)** Ở Bước 8, ngoài điều chỉnh dạy và học, giáo viên cần rà soát lại cả bản thân kế hoạch và công cụ đánh giá khi thấy bất hợp lí.
  - **d)** Thao tác 3 xử lí lệch bản chất Bước 8 vì hạ độ khó câu hỏi không giải quyết gốc rễ thiếu hụt kĩ năng chọn dẫn chứng.
- **Đáp án:** **a) Sai – b) Đúng – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Chấm chặt tiêu chí lập luận do chữ viết xấu là thiên kiến cá nhân làm sai lệch kết quả đánh giá, vi phạm yêu cầu kiểm soát thiên kiến ở Bước 6 (1.3.6).
  - **b) Đúng** *(VDC)*: Theo Bước 7 (1.3.7), phản hồi hiệu quả cần cụ thể, gắn với nhiệm vụ và chỉ rõ điểm cần cải thiện cùng cách làm, tránh nhận xét dán nhãn vào năng lực cá nhân người học.
  - **c) Đúng** *(VDC)*: Bước 8 (1.3.8, vòng lặp cải tiến) gồm ba hướng điều chỉnh: hoạt động dạy của giáo viên, hoạt động học của học sinh, và cải tiến chính công cụ/quy trình đánh giá.
  - **d) Đúng** *(VD)*: Mục đích của Bước 8 là cải thiện việc dạy và học dựa trên dữ liệu minh chứng (hướng dẫn kĩ năng tìm, chọn dẫn chứng), không phải hạ chuẩn công cụ để làm đẹp điểm số.
- **Ghi nhớ cốt lõi:** Nửa sau **quy trình 8 bước** quyết định giá trị thực của đánh giá: kiểm soát thiên kiến khi chấm, phản hồi hướng nhiệm vụ và điều chỉnh gốc rễ dạy học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.2 & 1.3.6–1.3.8
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-10]` — `COMM005-VDC-TF-010`
- **Mã câu:** `[VDC-10]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nang-luc-pham-chat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.6, 1.4.2.5, 1.5.3.3`)
- **Nội dung câu hỏi:**
  > Trong học kì I môn Tin học lớp 10, giáo viên dùng **Rubric đường phát triển năng lực** gồm 4 bậc (*Bậc 1: Bắt chước cú pháp; Bậc 2: Chỉnh sửa bài tương tự; Bậc 3: Tự viết cho bài toán mới; Bậc 4: Tối ưu thuật toán*) để theo dõi hai học sinh A và B:
  >
  > - **Học sinh A:** Đầu kì ở Bậc 1; cuối kì tự sửa được tham số và vòng lặp để giải bài tương tự (Bậc 2).
  > - **Học sinh B:** Đầu kì đã ở Bậc 3; cuối kì vẫn dừng ở Bậc 3, chưa có minh chứng tối ưu hóa thuật toán.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về nguyên tắc đường phát triển năng lực:
  - **a)** Đánh giá theo đường phát triển giúp xác định học sinh A cần hỗ trợ chuyển từ Bậc 2 sang Bậc 3 thay vì chỉ gán điểm số.
  - **b)** Xét tiến bộ cá nhân so với chính mình, học sinh A có bước tiến rõ nét hơn học sinh B dù mức cuối kì của B cao hơn.
  - **c)** Với học sinh B, giáo viên cần giao nhiệm vụ thách thức trong vùng phát triển gần thay vì lặp lại các bài toán đã thành thạo.
  - **d)** Nếu chấm một bài kiểm tra cuối kì rồi kết luận học sinh có hay không có năng lực thuật toán là vận dụng đúng nguyên tắc này.
- **Đáp án:** **a) Đúng – b) Đúng – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 1.5.3.3, xác định đúng vị trí trên đường phát triển năng lực giúp cung cấp phản hồi hướng tới Vùng phát triển gần (ZPD) — bậc thang kế tiếp học sinh có thể vươn tới.
  - **b) Đúng** *(VDC)*: Mục 1.5.3.3 nhấn mạnh đánh giá liên tục để ghi nhận sự tiến bộ của học sinh so với chính bản thân họ thay vì chỉ so sánh chéo giữa các học sinh.
  - **c) Đúng** *(VD)*: Theo nguyên tắc 3 (1.5.3.3) và định hướng phát triển (1.2.2.6), nhiệm vụ cần gợi mở để học sinh B từng bước tiếp cận Bậc 4 (tối ưu thuật toán).
  - **d) Sai** *(TH)*: Theo mục 1.5.3.3, năng lực không phải trạng thái nhị phân "có" hoặc "không" mà là một quá trình phát triển liên tục cần đánh giá theo nhiều thời điểm.
- **Ghi nhớ cốt lõi:** Đánh giá theo **đường phát triển năng lực** tập trung vào **bậc thang hiện tại**, **tiến bộ so với chính mình** và bước tiếp theo trong **Vùng phát triển gần (ZPD)**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.6, 1.4.2.5 & 1.5.3.3
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-11]` — `COMM005-VDC-TF-011`
- **Mã câu:** `[VDC-11]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`nang-luc-pham-chat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.5.b, 1.5.5.1.a–c`)
- **Nội dung câu hỏi:**
  > Trong dự án STEM **Thiết kế bộ lọc nước nhiễm phèn quy mô gia đình** (KHTN 9), giáo viên đánh giá ba năng lực chung của học sinh thông qua các minh chứng cụ thể:
  >
  > - **Năng lực tự chủ – tự học:** Theo dõi xem học sinh có tự tìm tài liệu vật liệu lọc, điều chỉnh tỉ lệ cát – than – sỏi sau lần thử nghiệm nước còn đục hay không.
  > - **Năng lực giao tiếp – hợp tác:** Nhóm 4 em nộp một bộ lọc hoạt động tốt và giáo viên chia đều điểm 9,0 cho cả bốn em mà không thu nhật kí phân công hay quan sát quá trình.
  > - **Năng lực giải quyết vấn đề & sáng tạo:** Giáo viên ghi nhận cả số lượng phương án vật liệu đề xuất ban đầu lẫn lập luận phân tích ưu, nhược điểm khi chọn phương án tối ưu.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về cách đánh giá năng lực chung:
  - **a)** Chia đều điểm 9,0 dựa trên bộ lọc thành phẩm đảm bảo đo chính xác năng lực hợp tác và đóng góp của từng thành viên nhóm.
  - **b)** Ghi nhận số lượng và độ đa dạng ý tưởng vật liệu ban đầu là bước đo tư duy phân kì trong đánh giá năng lực sáng tạo.
  - **c)** Lập luận chọn một phương án lọc tối ưu thay vì các phương án khác thuộc đánh giá tư duy phân kì hơn là tư duy hội tụ.
  - **d)** Việc học sinh tự sửa tỉ lệ cát, than, sỏi sau lần thử nghiệm thất bại chỉ phản ánh năng lực thực hành chứ chưa liên quan tự học.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Chấm cào bằng chỉ theo sản phẩm cuối bỏ qua hiện tượng "kẻ ăn theo", thiếu minh chứng về nhận nhiệm vụ, lắng nghe, hỗ trợ và giải quyết mâu thuẫn của từng cá nhân (1.2.1.5.b, 1.5.5.1.b).
  - **b) Đúng** *(VDC)*: Theo mục 1.5.5.1.c (khung tư duy sáng tạo), đánh giá tư duy phân kì đo lường số lượng và sự đa dạng của các ý tưởng khả thi ban đầu.
  - **c) Sai** *(TH)*: Theo mục 1.5.5.1.c, khả năng phân tích ưu/nhược điểm để chọn ra giải pháp tối ưu thuộc đánh giá tư duy hội tụ, không phải tư duy phân kì.
  - **d) Sai** *(VD)*: Tự phát hiện vấn đề sau thử nghiệm và chủ động điều chỉnh cách làm là biểu hiện cốt lõi của năng lực tự chủ và tự học (1.5.5.1.a).
- **Ghi nhớ cốt lõi:** Đánh giá **năng lực chung** cần công cụ quá trình chống "kẻ ăn theo" và phân biệt rõ **tư duy phân kì** (đa dạng ý tưởng) với **tư duy hội tụ** (chọn giải pháp tối ưu).
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.5.b & 1.5.5.1.a–c
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-12]` — `COMM005-VDC-TF-012`
- **Mã câu:** `[VDC-12]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`triet-li-xu-huong`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.4.1, 1.4.2.1–1.4.2.7`)
- **Nội dung câu hỏi:**
  > Một tổ Tiếng Anh lớp 10 thực hiện chuyển đổi số kiểm tra đánh giá bằng cách chuyển toàn bộ các bài kiểm tra từ giấy lên nền tảng trực tuyến: 100% câu hỏi giữ nguyên dạng ghi nhớ từ vựng và chia động từ rời rạc; hệ thống tự động khóa đáp án sau khi nộp bài và chỉ hiển thị điểm số cuối cùng trên bảng xếp hạng lớp.
  >
  > - **Điểm mới triển khai:** Chuyển đổi toàn bộ bài tập giấy sang thi trên máy tính và xếp hạng tự động theo thời gian nộp bài.
  > - **Nội dung câu hỏi:** Giữ nguyên cấu trúc nhớ nghĩa từ và quy tắc ngữ pháp rời rạc, không có nhiệm vụ giao tiếp hay phản tư.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau đối chiếu 7 xu hướng đổi mới đánh giá:
  - **a)** Việc đưa 100% bài kiểm tra lên máy tính đã tự động đáp ứng đầy đủ xu hướng ứng dụng công nghệ trong đổi mới đánh giá hiện nay.
  - **b)** Khóa đáp án và công bố bảng xếp hạng lớp giúp phát huy mạnh xu hướng đánh giá vì sự tiến bộ và cá nhân hóa học tập.
  - **c)** Tình huống này mới thay đổi phương tiện tổ chức thi mà chưa chuyển dịch trọng tâm từ kiến thức rời rạc sang năng lực giao tiếp.
  - **d)** Chấm điểm tự động trên nền tảng số cũng là một hình thức đánh giá như là hoạt động học tập vì học sinh trực tiếp thao tác máy.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 1.4.2, công nghệ chỉ là phương tiện hỗ trợ; nếu nội dung vẫn ghi nhớ cô lập và thiếu phản hồi điều chỉnh thì chỉ là hình thức hóa công nghệ chứ chưa đổi mới bản chất đánh giá.
  - **b) Sai** *(VDC)*: Thiếu giải thích lỗi sai và dùng bảng xếp hạng công khai đi ngược xu hướng đánh giá quá trình, đánh giá vì sự tiến bộ và không so sánh chéo giữa các học sinh (1.4.1.2, 1.4.2.5–1.4.2.6).
  - **c) Đúng** *(VD)*: Cách làm mới chỉ đổi kênh giấy sang kênh số, trong khi nội dung đo vẫn là trí nhớ từ vựng/ngữ pháp tách rời bối cảnh giao tiếp thực (1.4.2.1–1.4.2.2).
  - **d) Sai** *(TH)*: Học sinh bấm chọn đáp án không đồng nghĩa với tự giám sát, đối chiếu tiêu chí và tự điều chỉnh cách học (1.4.1.3).
- **Ghi nhớ cốt lõi:** Đổi mới đánh giá nằm ở **mục tiêu năng lực, phản hồi hỗ trợ và vai trò chủ thể của người học**; số hóa đề học thuộc cô lập chỉ là thay đổi phương tiện.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.4.1 & 1.4.2.1–1.4.2.7
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-13]` — `COMM005-VDC-TF-013`
- **Mã câu:** `[VDC-13]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`vai-tro-chuc-nang`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.1.2, 1.1.3.4–1.1.3.5, 1.2.2.2`)
- **Nội dung câu hỏi:**
  > Tại một trường trung học cơ sở, các giáo viên tự ra đề riêng cho lớp mình dạy cuối mỗi tháng rồi nhập điểm trung bình lớp lên bảng chung để ban giám hiệu công khai xếp hạng thi đua giáo viên và giải trình với phụ huynh.
  >
  > - **Nguồn dữ liệu:** Điểm trung bình lớp do chính giáo viên bộ môn tự thiết kế đề và tự chấm mà chưa chuẩn hóa ma trận chung.
  > - **Mục đích sử dụng:** Dùng điểm xếp hạng giáo viên thi đua hàng tháng và làm báo cáo giải trình chất lượng với cha mẹ học sinh.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về vai trò và chức năng đánh giá:
  - **a)** Cơ chế này dễ tạo áp lực khiến giáo viên giảm độ khó đề kiểm tra, làm lệch chức năng chẩn đoán và hỗ trợ học sinh.
  - **b)** So sánh điểm trung bình từ các đề tự biên soạn khác nhau vẫn đảm bảo tính khách quan cho chức năng quản lí và giải trình.
  - **c)** Cung cấp thông tin giải trình cho phụ huynh và xã hội là một chức năng hợp pháp của đánh giá nhưng đòi hỏi dữ liệu tin cậy.
  - **d)** Vai trò quản lí chất lượng cho phép dùng điểm thi đua nội bộ thay thế nhận định chuyên môn từ dự giờ và phản hồi dạy học.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Khi điểm tự chấm lớp học bị gắn trực tiếp vào thi đua cá nhân, giáo viên có xu hướng nâng điểm hoặc hạ độ khó đề, làm mất tính trung thực của thông tin chẩn đoán (1.1.3.1–1.1.3.3, 1.1.3.5).
  - **b) Sai** *(VDC)*: Các đề chưa đồng nhất chuẩn độ khó và tiêu chí nên không so sánh công bằng được giữa các lớp, vi phạm tính khách quan (1.2.2.2) và làm méo thông tin giải trình (1.1.3.5).
  - **c) Đúng** *(VD)*: Mục 1.1.3.5 xác định cung cấp thông tin để quản lí và giải trình là một trong năm chức năng chính của đánh giá, song dữ liệu phải khách quan, có căn cứ rõ ràng.
  - **d) Sai** *(TH)*: Quản lí chất lượng dạy và học (1.1.2.3) đòi hỏi phối hợp nhiều minh chứng chuyên môn, không quy giản về một con số điểm trung bình thiếu chuẩn hóa.
- **Ghi nhớ cốt lõi:** Khi **gắn chức năng giải trình/thi đua cứng** lên dữ liệu **đánh giá nội bộ thiếu chuẩn hóa**, cả tính khách quan lẫn chức năng hỗ trợ học sinh đều bị méo mó.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.2.3, 1.1.3.1–1.1.3.5 & 1.2.2.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-14]` — `COMM005-VDC-TF-014`
- **Mã câu:** `[VDC-14]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong1` (`loai-hinh`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.1.a–b, 1.4.1.3`) & Ch.2 (`2.1.1.5`)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Quyền bình đẳng của công dân** (GDCD 10), giáo viên nhận thấy học sinh thường đánh giá rất cao bài viết của chính mình khi được yêu cầu tự chấm ngay từ đầu. Để khắc phục, giáo viên tổ chức phiên **đánh giá đồng đẳng** theo bảng tiêu chí có hướng dẫn trước khi cho học sinh quay lại tự điều chỉnh bài cá nhân.
  >
  > - **Chặng 1:** Học sinh trao đổi bài ẩn danh và nhận xét bài bạn dựa trên ba tiêu chí lập luận và dẫn chứng pháp luật.
  > - **Chặng 2:** Sau khi nhận góp ý và đọc bài mẫu của giáo viên, học sinh quay lại tự chấm và lập kế hoạch sửa bài mình.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ giữa tự đánh giá và đánh giá đồng đẳng:
  - **a)** Đánh giá đồng đẳng và tự đánh giá là hai hoạt động tách rời nhau nên Chặng 1 không hỗ trợ cải thiện độ chính xác ở Chặng 2.
  - **b)** Ẩn danh bài làm ở Chặng 1 góp phần giảm thiên kiến quen biết và áp lực nể nang giữa các học sinh cùng lớp.
  - **c)** Trong mô hình hai chặng này, điểm do bạn chấm ở Chặng 1 nên được giữ làm điểm chính thức để khuyến khích học sinh nghiêm túc.
  - **d)** Vai trò giám sát và phản hồi bài mẫu của giáo viên giúp học sinh hiệu chỉnh cách hiểu tiêu chí trước khi tự đánh giá.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 1.2.1.1.b, đánh giá đồng đẳng thường đóng vai trò bước đệm thực tiễn giúp học sinh hiểu rõ tiêu chí thông qua bài bạn trước khi tự đánh giá bài mình chính xác hơn.
  - **b) Đúng** *(VDC)*: Ẩn danh kết hợp tiêu chí rõ ràng giúp hạn chế cảm tính, nể nang — nhược điểm thường gặp của đánh giá đồng đẳng (1.2.1.1.b, 1.3.6).
  - **c) Sai** *(TH)*: Mục đích của hai chặng là rèn phản tư và tự điều chỉnh (đánh giá như là hoạt động học tập — 1.4.1.3), không lấy điểm đồng đẳng chưa qua rà soát làm điểm chính thức.
  - **d) Đúng** *(VDC)*: Mục 1.2.1.1.b, 1.4.1.3 và 2.1.1.5 nhấn mạnh học sinh cần sự hướng dẫn, làm mẫu và rà soát của giáo viên để nâng dần độ tin cậy của cả đánh giá đồng đẳng lẫn tự đánh giá.
- **Ghi nhớ cốt lõi:** **Đánh giá đồng đẳng** có tiêu chí và ẩn danh là **bước đệm quan trọng** giúp học sinh làm chủ chuẩn đánh giá, từ đó nâng chất lượng **tự đánh giá** dưới sự định hướng của giáo viên.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.1.a–b, 1.4.1.3 & Chương 2, mục 2.1.1.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-15]` — `COMM005-VDC-TF-015`
- **Mã câu:** `[VDC-15]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.3–1.3.4`), Ch.2 (`2.1.1.6` H2.1, `2.2.5.1`) & Ch.3 (`3.1.1.2.b, 3.1.3.5` B5.2, `3.1.6.2, 3.1.7.1`)
- **Nội dung câu hỏi:**
  > Trong kế hoạch đánh giá chủ đề **Năng lượng tái tạo** (KHTN 9), giáo viên tổ chức bốn hoạt động thực tế. Khi ghi vào bảng kế hoạch, một sinh viên thực tập đưa ra bốn nhận định: *(1)* Phương pháp ở HĐ1 là bảng kiểm, công cụ là quan sát; *(2)* HĐ2 ghép sai công cụ vì bài viết tự luận không dùng bảng tiêu chí 4 mức; *(3)* HĐ3 thể hiện vai trò kép của hồ sơ học tập; *(4)* Bộ câu hỏi ở HĐ4 thuộc riêng phương pháp hỏi – đáp.
  >
  > - **Hoạt động 1:** Khi học sinh lắp mô hình tuabin gió mini, giáo viên theo dõi và tích "Có/Không" vào phiếu gồm 7 thao tác an toàn điện.
  > - **Hoạt động 2:** Học sinh viết bài luận khoảng 400 từ về điện mặt trời; giáo viên chấm bằng bảng mô tả 4 tiêu chí × 4 mức chất lượng.
  > - **Hoạt động 3:** Trong 4 tuần, học sinh chọn lọc bản thiết kế, ảnh thử nghiệm và lời chú giải để tự phản tư; cuối chủ đề giáo viên đối chiếu tập hồ sơ đó với tiêu chí.
  > - **Hoạt động 4:** Giáo viên dùng cùng một bộ 6 câu hỏi về chuyển hóa năng lượng (3 câu hỏi bằng lời trên lớp và 3 câu in vào phiếu bài tập viết).
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về bốn ý ghi chép của sinh viên:
  - **a)** Nhận định (1) đã đảo ngược hai khái niệm vì quan sát là phương pháp thu thập minh chứng còn bảng kiểm là công cụ ghi nhận.
  - **b)** Nhận định (2) chính xác vì phiếu đánh giá theo tiêu chí được thiết kế riêng cho sản phẩm dự án và thao tác thực hành trực tiếp.
  - **c)** Nhận định (3) hợp lí do hồ sơ là phương pháp khi tổ chức phản tư dài hạn và là công cụ khi đối chiếu tiêu chí tổng hợp.
  - **d)** Nhận định (4) đúng vì một bộ câu hỏi khi đã dùng trong hỏi – đáp sẽ tách khỏi cấu trúc phương pháp kiểm tra viết.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(TH)*: Theo mục 1.3.3–1.3.4 và Hình 2.1 (2.1.1.6), theo dõi trực tiếp học sinh lắp ráp tuabin là phương pháp quan sát, còn phiếu 7 thao tác "Có/Không" là công cụ bảng kiểm.
  - **b) Sai** *(VDC)*: Theo mục 3.1.3.5 Bước 5.2 và 3.1.6.2, bài luận hoặc câu hỏi tự luận mở có thể chấm bằng phiếu đánh giá theo tiêu chí (Rubric) 4 tiêu chí × 4 mức để tăng tính nhất quán.
  - **c) Đúng** *(VDC)*: Theo mục 2.2.5.1 và 3.1.7.1, trong 4 tuần chọn lọc, chú giải và tự phản tư thì hồ sơ giữ vai trò phương pháp đánh giá; khi dùng tập hồ sơ để đối chiếu tiêu chí cuối chủ đề thì nó là công cụ.
  - **d) Sai** *(VDC)*: Quan hệ giữa công cụ và phương pháp là nhiều – nhiều. Theo mục 3.1.1.2.b, câu hỏi là thành tố cốt lõi đồng thời phục vụ cả hỏi – đáp lẫn kiểm tra viết.
- **Ghi nhớ cốt lõi:** Quan hệ **phương pháp – công cụ** là **nhiều – nhiều**; hồ sơ học tập mang **tính lưỡng tính**, còn câu hỏi và Rubric phục vụ linh hoạt nhiều phương pháp.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — mục 1.3.3–1.3.4, 2.1.1.6 (Hình 2.1), 2.2.5.1, 3.1.1.2.b, 3.1.3.5, 3.1.6.2 & 3.1.7.1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-16]` — `COMM005-VDC-TF-016`
- **Mã câu:** `[VDC-16]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.5.3`) & Ch.3 (`3.1.7.3–3.1.7.4, 3.1.7.6`)
- **Nội dung câu hỏi:**
  > Cuối học kì I, bốn học sinh lớp 9 nộp bốn loại **Hồ sơ học tập** được xây dựng theo các mục đích khác nhau:
  >
  > - **Hồ sơ 1:** Tập hợp bản nháp, bản sửa chữa và nhận xét của giáo viên cho cùng dạng bài nghị luận qua 3 tháng để theo dõi sự thay đổi kĩ năng viết.
  > - **Hồ sơ 2:** Ghi nhận diễn biến học tập trong kì (những gì đã học, chưa học về kiến thức, kĩ năng, thái độ) kèm cách thay đổi phương pháp và nhu cầu hỗ trợ.
  > - **Hồ sơ 3:** Bảng tổng hợp và đối chiếu kết quả giữa nhiều môn học với nhau để học sinh nhận diện môn mạnh, môn yếu và lập kế hoạch cải thiện.
  > - **Hồ sơ 4:** Tập hợp các giải thưởng và sản phẩm nổi trội nhất trong học kì; nhà trường dự định dùng để chấm so sánh cơ học giữa các em trong khối.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại và sử dụng hồ sơ học tập:
  - **a)** Hồ sơ 1 và Hồ sơ 2 là hai tên gọi của cùng một dạng vì đều phục vụ lưu trữ bài làm theo trình tự thời gian.
  - **b)** Điểm phân biệt cốt lõi của Hồ sơ 3 (mục tiêu) với Hồ sơ 1 (tiến bộ) nằm ở việc đối chiếu kết quả giữa nhiều môn học.
  - **c)** Dùng Hồ sơ 4 để so sánh cơ học thứ hạng giữa các học sinh trong khối phù hợp với bản chất cá nhân hóa của hồ sơ thành tích.
  - **d)** Với Hồ sơ 4, do sản phẩm đã là thành tích nổi trội nên có thể lược bỏ phần chú giải minh chứng để gọn cấu trúc trình bày.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 2.2.5.3 và 3.1.7.4, hồ sơ tiến bộ (Hồ sơ 1) theo dõi chuỗi sản phẩm thay đổi kèm phản hồi; hồ sơ quá trình (Hồ sơ 2) ghi nhận điều đã/chưa học được về kiến thức, kĩ năng, thái độ và cách điều chỉnh cách học.
  - **b) Đúng** *(VDC)*: Mục 2.2.5.3 chỉ rõ khác với hồ sơ tiến bộ, hồ sơ mục tiêu nhìn nhận, phân tích và đối chiếu kết quả học tập của nhiều môn học để lập kế hoạch nâng cao môn muốn cải thiện.
  - **c) Sai** *(VDC)*: Theo mục 3.1.7.6, không sử dụng hồ sơ học tập để so sánh cơ học giữa các học sinh vì trái bản chất cá nhân hóa; hồ sơ thành tích (2.2.5.3) hướng tới giúp mỗi em tự khám phá năng lực riêng.
  - **d) Sai** *(TH)*: Theo mục 3.1.7.3, phần chú giải minh chứng (thời điểm, nhiệm vụ, năng lực thể hiện, lí do chọn) là thành phần cốt lõi giúp tránh minh chứng rời rạc ở mọi loại hồ sơ.
- **Ghi nhớ cốt lõi:** Cần phân biệt đúng **4 dạng hồ sơ học tập** (tiến bộ, quá trình, mục tiêu, thành tích); **chú giải minh chứng** là bắt buộc và không dùng hồ sơ để so sánh cơ học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.5.3 & Chương 3, mục 3.1.7.3–3.1.7.4, 3.1.7.6
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-17]` — `COMM005-VDC-TF-017`
- **Mã câu:** `[VDC-17]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-quan-sat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.6`) & Ch.2 (`2.2.2.2–2.2.2.5`)
- **Nội dung câu hỏi:**
  > Trong tiết báo cáo sản phẩm mô hình **Hệ thống tưới nhỏ giọt tự động** (Công nghệ lớp 9), giáo viên tiến hành quan sát sản phẩm kết hợp ghi nhận tình huống phát sinh:
  >
  > - **Tình huống 1:** Khi nhóm 3 đặt mô hình lên bàn kiểm thử, giáo viên vừa kiểm tra độ kín ống dẫn vừa quan sát cách nhóm vận hành van điều tiết, giải thích nguyên lí và trả lời chất vấn.
  > - **Tình huống 2:** Ở dãy cuối, giáo viên thấy học sinh K (từng hay làm việc riêng ở các tiết trước) đang cúi xuống không nhìn lên bàn thử nên ghi ngay "K thiếu tập trung" mà chưa hỏi lại.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp quan sát:
  - **a)** Việc theo dõi cả thao tác vận hành van và phần giải thích nguyên lí ở Tình huống 1 vẫn nằm trong phạm vi quan sát sản phẩm.
  - **b)** Để giữ tính thuần nhất của quan sát sản phẩm, giáo viên nên tách phần trình bày và thao tác kiểm thử khỏi phạm vi đánh giá.
  - **c)** Nhận định về học sinh K ở Tình huống 2 có độ chính xác cao vì dựa vào biểu hiện trực tiếp gắn với lịch sử theo dõi nhiều tuần.
  - **d)** Nếu phối hợp thêm câu hỏi ngắn với K, giáo viên sẽ kiểm soát tốt thiên kiến ấn tượng cũ và hạn chế lí giải bề ngoài.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 2.2.2.3, trong quan sát sản phẩm, giáo viên không chỉ đánh giá vật thể sản phẩm mà còn quan sát quá trình tạo ra sản phẩm và phần trình bày, vận hành sản phẩm.
  - **b) Sai** *(VD)*: Tách rời sản phẩm tĩnh khỏi quá trình làm và trình bày trái với đặc trưng của quan sát sản phẩm (2.2.2.3), làm mất minh chứng về năng lực vận dụng kĩ thuật.
  - **c) Sai** *(VDC)*: Kết luận này mắc lỗi kép: chịu thiên kiến từ ấn tượng cũ (1.3.6) và suy diễn nguyên nhân từ biểu hiện bề ngoài (2.2.2.5.b) khi K có thể đang cúi ghi chép sơ đồ hoặc câu hỏi phản biện.
  - **d) Đúng** *(VDC)*: Theo mục 2.2.2.4 Bước 3 và 2.2.2.5.b, kết hợp quan sát với hỏi – đáp ngắn giúp làm sáng tỏ nguyên nhân thật sự đằng sau hành vi và giảm cảm tính, thiên kiến (1.3.6).
- **Ghi nhớ cốt lõi:** **Quan sát sản phẩm** bao gồm cả thao tác và phần trình bày; luôn kiểm chứng biểu hiện bề ngoài bằng hỏi – đáp để tránh **thiên kiến ấn tượng cũ**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.6 & Chương 2, mục 2.2.2.2–2.2.2.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-18]` — `COMM005-VDC-TF-018`
- **Mã câu:** `[VDC-18]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-hoi-dap-viet`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.1.4` Bảng 2.3) & Ch.3 (`3.1.1.3.a1–a2, 3.1.1.3.b1, 3.1.3.5` B5.2)
- **Nội dung câu hỏi:**
  > Sau chủ đề **Việt Nam hội nhập kinh tế quốc tế** (Lịch sử 12), hai lớp có học lực đầu vào tương đương làm bài kiểm tra 45 phút khác hình thức và thu được số liệu sau:
  > 
  > | Lớp / Hình thức đề | Dạng câu hỏi sử dụng | Khoảng phân bố điểm | Độ lệch tự ước lượng điểm của HS so với GV |
  > | :--- | :--- | :---: | :---: |
  > | Lớp A — Trắc nghiệm khách quan | 40 câu nhiều lựa chọn | 3,25 – 9,75 | ± 0,25 điểm |
  > | Lớp B — Tự luận | Câu 1 đóng (3 thành tựu); Câu 2 mở hành động (1 hướng nâng cao cạnh tranh) | 6,00 – 7,75 | ± 1,75 điểm |
  >
  > - **Ghi chú Lớp A:** Học sinh tự ước lượng điểm ngay sau khi được đối chiếu đáp án chuẩn của 40 câu.
  > - **Ghi chú Lớp B:** Học sinh đọc lại bài viết của mình và đối chiếu yêu cầu chung trước khi giáo viên trả điểm.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về dữ liệu so sánh hai lớp:
  - **a)** Khoảng điểm 3,25 – 9,75 ở Lớp A phù hợp đặc trưng phổ điểm trải rộng giúp phân biệt trình độ của trắc nghiệm khách quan.
  - **b)** Mức lệch ± 1,75 điểm ở Lớp B đi ngược lí thuyết vì bài tự luận thường giúp học sinh tự đánh giá chính xác hơn trắc nghiệm.
  - **c)** Trong đề Lớp B, Câu 1 đo kiến thức cơ bản dễ chấm nhất quán còn Câu 2 khai thác năng lực giải quyết vấn đề, sáng tạo.
  - **d)** Để thu hẹp độ lệch tự đánh giá ở Câu 2 của Lớp B, hướng dẫn chấm nên khóa chặt vào một đáp án mẫu đóng cố định.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.1.1.3.a1 và 3.1.1.3.b1, điểm tự luận thường co cụm phổ hẹp (6,00–7,75) khó phân biệt trình độ, còn trắc nghiệm khách quan có nhiều câu nên phổ điểm rộng hơn.
  - **b) Sai** *(VDC)*: Số liệu ± 1,75 phù hợp đúng với Bảng 2.3 (2.2.1.4) và 3.1.1.3.a1: học sinh dễ tự đánh giá chính xác với trắc nghiệm khách quan, còn với tự luận thì khó tự đánh giá chính xác.
  - **c) Đúng** *(TH)*: Theo mục 3.1.1.3.a2, tự luận đóng hướng tới câu trả lời cụ thể dễ chấm khách quan, còn tự luận mở hành động khơi gợi tư duy phản biện, sáng tạo và đề xuất giải pháp.
  - **d) Sai** *(VDC)*: Theo mục 3.1.3.5 Bước 5.2, với câu tự luận mở cần ghi nhận các cách trả lời hợp lí khác nhau thông qua Rubric hoặc tiêu chí mở, tránh chấm máy móc theo đáp án đóng.
- **Ghi nhớ cốt lõi:** So với tự luận, **trắc nghiệm khách quan** có **phổ điểm trải rộng hơn** và giúp học sinh **tự đánh giá chính xác hơn**; câu tự luận mở cần chấm bằng tiêu chí mở/Rubric.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.1.4 (Bảng 2.3) & Chương 3, mục 3.1.1.3.a1–a2, 3.1.1.3.b1, 3.1.3.5 (B5.2)
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-19]` — `COMM005-VDC-TF-019`
- **Mã câu:** `[VDC-19]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`hinh-thuc-dgtx-dgdk`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.1.1.3, 2.1.1.5, 2.1.1.7`)
- **Nội dung câu hỏi:**
  > Trong hai tuần dạy chủ đề **Quang hợp ở thực vật** (Sinh học 11), giáo viên tổ chức đánh giá thường xuyên thông qua nhiều kênh thông tin khác nhau:
  >
  > - **Kênh 1:** Ghi nhận thái độ hợp tác, sự sẵn sàng hỗ trợ bạn khi thực hiện thí nghiệm đo tốc độ thoát khí oxygen.
  > - **Kênh 2:** Học sinh tự ghi nhật kí khó khăn khi giải thích chu trình C3/C4 và bạn cùng bàn góp ý sơ đồ tư duy.
  > - **Kênh 3:** Phụ huynh trao đổi qua sổ liên lạc về tinh thần tự giác ôn tập và chuẩn bị mẫu lá cây ở nhà của con.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về nguyên tắc và chủ thể đánh giá thường xuyên:
  - **a)** Kênh 1 và Kênh 3 nằm ngoài trọng tâm đánh giá thường xuyên vì hình thức này chủ yếu kiểm tra mức độ nắm kiến thức bài học.
  - **b)** Ba kênh trên huy động đủ các nhóm chủ thể gồm giáo viên, học sinh, bạn học và cha mẹ học sinh theo tinh thần giáo trình.
  - **c)** Nếu công khai so sánh tiến độ hiểu chu trình C3/C4 giữa hai học sinh trên lớp sẽ trái nguyên tắc tôn trọng khác biệt cá nhân.
  - **d)** Giá trị cốt lõi của Kênh 2 nằm ở phản hồi hai chiều giúp cả giáo viên lẫn học sinh điều chỉnh cách dạy và cách học.
- **Đáp án:** **a) Sai – b) Đúng – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 2.1.1.3, nội dung đánh giá thường xuyên bao quát cả hoạt động học tập, kiến thức/kĩ năng, thái độ học tập và năng lực thực tiễn chứ không bó hẹp ở kiến thức.
  - **b) Đúng** *(TH)*: Theo mục 2.1.1.5, các chủ thể tham gia đánh giá thường xuyên gồm giáo viên, bản thân học sinh, bạn học và cha mẹ học sinh (kết hợp cộng đồng khi phù hợp).
  - **c) Đúng** *(VDC)*: Theo mục 2.1.1.7, đánh giá thường xuyên không dùng để so sánh học sinh này với học sinh khác mà hướng tới sự tiến bộ riêng và tôn trọng nhịp độ học tập khác biệt.
  - **d) Đúng** *(VDC)*: Mục 2.1.1.2.c–d chỉ rõ phản hồi hai chiều từ học sinh tới giáo viên và ngược lại là nền tảng giúp điều chỉnh kịp thời hoạt động dạy và học.
- **Ghi nhớ cốt lõi:** **Đánh giá thường xuyên** huy động đa chủ thể (giáo viên, học sinh, bạn học, phụ huynh), bao quát cả thái độ lẫn năng lực và **tôn trọng tiến bộ cá nhân**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.1.2.c–d, 2.1.1.3, 2.1.1.5 & 2.1.1.7
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-20]` — `COMM005-VDC-TF-020`
- **Mã câu:** `[VDC-20]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`hinh-thuc-dgtx-dgdk`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.1.2.6–2.1.2.7`)
- **Nội dung câu hỏi:**
  > Cuối học kì I môn Vật lí lớp 12, tổ chuyên môn dự thảo phương án **đánh giá định kì** gồm hai phương án thành phần:
  >
  > - **Lớp 12A1:** Dùng bài kiểm tra viết 60 phút gồm trắc nghiệm khách quan kết hợp tự luận theo ma trận thống nhất của tổ.
  > - **Lớp 12A2:** Chuyển sang đánh giá bằng báo cáo dự án thí nghiệm và hồ sơ học tập cả kì; sau khi nhập điểm vào sổ, giáo viên không phân tích lại lỗi sai chung vì cho rằng đã hết học kì.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp và nguyên tắc đánh giá định kì:
  - **a)** Phương án ở lớp 12A2 vi phạm quy định phương pháp vì đánh giá định kì chỉ sử dụng kiểm tra viết tập trung trên giấy.
  - **b)** Hai lớp dùng phương thức khác nhau vẫn cần đối chiếu cùng yêu cầu cần đạt và công bố tiêu chí đánh giá từ trước.
  - **c)** Việc dừng lại ngay sau khi nhập điểm ở lớp 12A2 phù hợp vì phản hồi cải tiến thuộc riêng phạm vi đánh giá thường xuyên.
  - **d)** Nếu lớp 12A2 chưa có tiêu chí chấm dự án thống nhất giữa các giáo viên, tính khách quan và tin cậy sẽ bị suy giảm.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 2.1.2.6, đánh giá định kì có ba phương pháp chủ yếu: kiểm tra viết, đánh giá qua sản phẩm học tập (dự án, thực hành) và đánh giá qua hồ sơ học tập.
  - **b) Đúng** *(VDC)*: Theo mục 2.1.2.7, đánh giá định kì đòi hỏi phù hợp mục tiêu, yêu cầu cần đạt, đảm bảo tính công bằng, minh bạch và ổn định tiêu chí dù chọn công cụ linh hoạt.
  - **c) Sai** *(VD)*: Theo mục 2.1.2.7 và 2.1.3.2, kết quả đánh giá định kì vẫn cần phản hồi giúp học sinh nhận diện hạn chế và làm căn cứ điều chỉnh dạy học cho giai đoạn tiếp theo.
  - **d) Đúng** *(TH)*: Theo mục 2.1.2.7, tính khách quan và minh bạch của đánh giá định kì đòi hỏi hệ thống tiêu chí rõ ràng, ổn định, tránh chấm cảm tính.
- **Ghi nhớ cốt lõi:** **Đánh giá định kì** gồm 3 phương pháp chủ yếu (**viết, sản phẩm, hồ sơ**); khác hình thức vẫn phải thống nhất **yêu cầu cần đạt, tiêu chí minh bạch** và có phản hồi sau kiểm tra.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.2.6–2.1.2.7 & 2.1.3.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-21]` — `COMM005-VDC-TF-021`
- **Mã câu:** `[VDC-21]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`hinh-thuc-dgtx-dgdk`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.6`) & Ch.2 (`2.1.3.1` Bảng 2.1, `2.1.3.2`)
- **Nội dung câu hỏi:**
  > Cuối chủ đề **Liên kết hóa học** (Hóa học 10), giáo viên tổng hợp dữ liệu đánh giá thường xuyên và kết quả bài kiểm tra định kì (thang 10) của ba học sinh có sự lệch pha đáng chú ý:
  > 
  > | Học sinh | Quan sát, phiếu học tập & hỏi – đáp (thường xuyên) | Điểm kiểm tra định kì 45 phút | Ghi nhận thêm |
  > | :--- | :--- | :---: | :--- |
  > | Em M | Thường xuyên lúng túng, nhiều lỗi viết công thức Lewis | 9,25 | Mất tập trung khi trả bài cá nhân, đề kiểm tra trùng dạng quen |
  > | Em N | Làm tốt thí nghiệm, lập luận sắc nét qua thảo luận nhóm | 5,75 | Đọc đề vội, bị áp lực thời gian khi làm bài viết |
  > | Em P | Hoàn thành ổn định, tự sửa lỗi tốt qua 3 tuần | 8,50 | Đạt yêu cầu cần đạt đều ở các nội dung |
  >
  > - **Bối cảnh xử lí:** Giáo viên cân nhắc chỉ lấy điểm định kì 45 phút làm cơ sở kết luận mức độ năng lực của cả ba em.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về mối quan hệ bổ trợ giữa hai hình thức:
  - **a)** Sự lệch pha ở em M và em N minh họa lí do không nên tách rời kết quả định kì khỏi minh chứng thường xuyên.
  - **b)** Với em N, chỉ căn cứ điểm 5,75 định kì sẽ có nguy cơ đánh giá thiếu toàn diện năng lực tìm hiểu và vận dụng.
  - **c)** Điểm 9,25 của em M khẳng định em đã làm chủ vững vàng kĩ năng viết công thức Lewis ở toàn bộ chủ đề này.
  - **d)** Theo Bảng 2.1, hai hình thức đánh giá này khác nhau về thời điểm nên không thể cùng phục vụ mục tiêu cải thiện việc học.
- **Đáp án:** **a) Đúng – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 2.1.3.2, hai hình thức có quan hệ bổ trợ: dữ liệu thường xuyên giúp giải thích nguyên nhân phía sau điểm số định kì (tâm lí, áp lực thời gian hoặc trúng dạng quen).
  - **b) Đúng** *(VDC)*: Quan sát quá trình cho thấy em N có năng lực thực hành và lập luận tốt; điểm viết 5,75 phản ánh phần nào kĩ năng làm bài dưới áp lực thời gian (2.1.3.1–2.1.3.2, 1.3.6).
  - **c) Sai** *(VDC)*: Điểm cao từ một bài kiểm tra trùng dạng quen không xóa đi mâu thuẫn với nhiều tuần lúng túng; cần kiểm tra chéo thêm bằng nhiệm vụ ngữ liệu mới trước khi kết luận (1.3.6, 2.1.3.2).
  - **d) Sai** *(TH)*: Dù khác về thời điểm và trọng tâm (quá trình vs tổng hợp), cả đánh giá thường xuyên lẫn định kì đều phối hợp nhằm nâng cao chất lượng dạy và học (2.1.3.1–2.1.3.2).
- **Ghi nhớ cốt lõi:** **Đánh giá thường xuyên và định kì** bổ trợ hai chiều: dữ liệu quá trình giải mã những **lệch pha bất thường** đằng sau điểm số định kì của từng học sinh.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.6 & Chương 2, mục 2.1.3.1 (Bảng 2.1), 2.1.3.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-22]` — `COMM005-VDC-TF-022`
- **Mã câu:** `[VDC-22]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-hoi-dap-viet`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.5`) & Ch.2 (`2.2.3.3–2.2.3.5`)
- **Nội dung câu hỏi:**
  > Trong tiết ôn tập chủ đề **Chuyển dịch cơ cấu kinh tế** (Địa lí 12), giáo viên sử dụng phương pháp hỏi – đáp với ba cách ứng xử thực tế:
  >
  > - **Câu hỏi 1:** Giáo viên đặt câu hỏi yêu cầu học sinh khái quát toàn bộ mối quan hệ giữa chuyển dịch cơ cấu ngành, lãnh thổ và thành phần kinh tế sau cả chương học.
  > - **Câu hỏi 2:** Sau khi nêu câu hỏi phân tích số liệu khó, giáo viên chờ khoảng 1 giây chưa thấy ai giơ tay liền tự trả lời rồi gọi nhóm học sinh khá.
  > - **Câu hỏi 3:** Khi một học sinh trả lời lệch ý, giáo viên ngắt lời và chuyển sang bạn khác mà chưa hỏi gợi mở để học sinh tự rà soát lập luận.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật và hạn chế của hỏi – đáp:
  - **a)** Câu hỏi 1 thuộc dạng hỏi – đáp gợi mở vì dẫn dắt học sinh tự khám phá từng dữ kiện nhỏ trước khi học bài mới.
  - **b)** Chỉ chờ 1 giây ở Câu hỏi 2 là cách giữ nhịp tiết học tốt và không ảnh hưởng chất lượng câu trả lời của học sinh.
  - **c)** Chỉ gọi nhóm học sinh khá ở Câu hỏi 2 tạo ra thiên lệch mẫu khiến giáo viên đánh giá sai mức độ hiểu của cả lớp.
  - **d)** Ngắt lời khi trả lời lệch ý ở Câu hỏi 3 làm mất cơ hội chẩn đoán ngộ nhận tư duy và tạo tâm lí e ngại ở học sinh.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(TH)*: Theo mục 2.2.3.3.a, câu hỏi yêu cầu khái quát hóa, hệ thống hóa kiến thức sau trọn vẹn một chủ đề/chương thuộc hỏi – đáp tổng kết, không phải gợi mở.
  - **b) Sai** *(VDC)*: Theo mục 1.3.5, giáo viên cần dành thời gian chờ phù hợp (khoảng 3–5 giây hoặc hơn với câu tư duy sâu) để học sinh huy động kiến thức; ngắt sớm sẽ làm mất cơ hội tư duy.
  - **c) Đúng** *(VDC)*: Theo mục 2.2.3.5, hỏi – đáp trên lớp đông dễ mất cân đối đối tượng; chỉ hỏi nhóm khá khiến thông tin thu được không đại diện cho trình độ thực tế của cả lớp.
  - **d) Đúng** *(VDC)*: Theo mục 2.2.3.4–2.2.3.5, hỏi – đáp cần tạo không khí an toàn và sử dụng câu hỏi phụ/gợi mở để phát hiện bản chất sai lệch thay vì ngắt lời đột ngột.
- **Ghi nhớ cốt lõi:** Hỏi – đáp hiệu quả đòi hỏi đúng **dạng mục đích** (gợi mở, củng cố, tổng kết, kiểm tra), giữ **thời gian chờ 3–5 giây** và tránh thiên lệch chỉ gọi học sinh khá.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.5 & Chương 2, mục 2.2.3.3–2.2.3.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-23]` — `COMM005-VDC-TF-023`
- **Mã câu:** `[VDC-23]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-quan-sat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.1`) & Ch.2 (`2.2.2.3–2.2.2.5`)
- **Nội dung câu hỏi:**
  > Trong buổi tập huấn **Kĩ thuật sơ cứu chấn thương thể thao** (môn GDTC phối hợp HĐTN lớp 8), giáo viên triển khai hai hình thức quan sát song song:
  >
  > - **Hình thức 1:** Dùng phiếu liệt kê 6 bước băng bó cố định đã xây dựng từ trước để đánh giá lần lượt từng cặp học sinh thực hành.
  > - **Hình thức 2:** Giáo viên ghi lại tình huống phát sinh ngoài dự kiến khi một học sinh chủ động lấy nước, trấn an bạn bị choáng và báo y tế trường học.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về hai dạng quan sát trên:
  - **a)** Hình thức 1 thuộc quan sát định trước có chủ đích, gắn chặt mục tiêu thao tác kĩ thuật băng bó đã xác định từ trước.
  - **b)** Hình thức 2 minh họa quan sát không định trước, phù hợp ghi nhận biểu hiện phẩm chất trách nhiệm và nhân ái nảy sinh tự nhiên.
  - **c)** Nếu ghi nhận Hình thức 2 bằng lời bình cảm tính thay vì mô tả sự việc khách quan sẽ làm giảm độ tin cậy của minh chứng.
  - **d)** Để đánh giá khách quan, giáo viên cần cộng điểm tình huống tự phát ở Hình thức 2 trực tiếp vào điểm kĩ thuật băng bó.
- **Đáp án:** **a) Đúng – b) Đúng – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(TH)*: Theo mục 2.2.2.3, quan sát định trước được lên kế hoạch với mục tiêu, tiêu chí và phiếu ghi chép chuẩn bị sẵn để thu thập minh chứng cụ thể (1.2.2.1).
  - **b) Đúng** *(VDC)*: Theo mục 2.2.2.3, quan sát không định trước giúp nắm bắt những hành vi tự phát, giàu ý nghĩa thực tiễn về phẩm chất và kĩ năng xã hội ngoài kịch bản.
  - **c) Đúng** *(VDC)*: Theo mục 2.2.2.4–2.2.2.5, ghi chép sự kiện cần mô tả khách quan hành vi cụ thể kèm bối cảnh, tách bạch phần diễn giải chủ quan để bảo đảm độ tin cậy.
  - **d) Sai** *(VD)*: Gộp biểu hiện nhân ái/ứng xử tự phát vào thang điểm kĩ thuật băng bó làm sai lệch tính giá trị mục tiêu đo của Hình thức 1 (1.2.2.1).
- **Ghi nhớ cốt lõi:** Phối hợp **quan sát định trước** (đo kĩ thuật theo phiếu) và **quan sát không định trước** (ghi sự kiện khách quan về phẩm chất) nhưng **không trộn lẫn tiêu chí chấm**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1 & Chương 2, mục 2.2.2.3–2.2.2.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-24]` — `COMM005-VDC-TF-024`
- **Mã câu:** `[VDC-24]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.4.2–2.2.4.5`)
- **Nội dung câu hỏi:**
  > Trong học kì II, giáo viên giao hai nhiệm vụ đánh giá qua sản phẩm học tập ở hai môn học: *(1)* Mĩ thuật 8 — phác thảo ý tưởng bố cục bức tranh trong 20 phút tại lớp; *(2)* Công nghệ 10 — thiết kế và thử nghiệm mô hình nhà chống lũ nổi theo nhóm trong 3 tuần (có giáo viên hướng dẫn mốc giữa kì nhưng thực tế giáo viên bỏ qua buổi kiểm tra mốc tuần 2 và chỉ chấm lúc trưng bày cuối tuần 3).
  >
  > - **Sản phẩm (1):** Bản phác thảo cá nhân ngắn hạn, hoàn thiện trực tiếp trong một tiết học.
  > - **Sản phẩm (2):** Mô hình tích hợp nhiều kĩ năng liên môn trong 3 tuần nhưng không kiểm tra bản vẽ/tiến độ ở tuần 2.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phương pháp đánh giá qua sản phẩm học tập:
  - **a)** Hai sản phẩm trên thuộc cùng một loại sản phẩm đơn giản vì đều là vật thể trực quan do học sinh tạo ra trong môn học.
  - **b)** Bỏ mốc kiểm tra tuần 2 ở sản phẩm (2) làm tăng nguy cơ lạc hướng thiết kế và che khuất tiến trình làm việc nhóm.
  - **c)** Ở khâu trưng bày tuần 3, nếu giáo viên chấm cao mô hình sơn đẹp dù không nổi được khi thử nước vẫn đảm bảo giá trị đo.
  - **d)** Với sản phẩm (2), tiêu chí đánh giá nên được công bố ngay khi giao nhiệm vụ để học sinh định hướng quá trình chế tạo.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(TH)*: Theo mục 2.2.4.2–2.2.4.3, bản phác thảo ngắn hạn là sản phẩm đơn giản, còn mô hình nhà chống lũ đòi hỏi tổng hợp nhiều kĩ năng qua thời gian dài là sản phẩm phức tạp.
  - **b) Đúng** *(VDC)*: Theo quy trình đánh giá sản phẩm (2.2.4.4), sản phẩm phức tạp đòi hỏi theo dõi và phản hồi các mốc trung gian để điều chỉnh kịp thời và xác thực đóng góp từng thành viên.
  - **c) Sai** *(VDC)*: Chấm thiên về hình thức trang trí mà bỏ qua chức năng cốt lõi (khả năng nổi, chịu lực) vi phạm mục tiêu đánh giá và hạn chế cần tránh của đánh giá sản phẩm (2.2.4.5).
  - **d) Đúng** *(VDC)*: Theo mục 2.2.4.4, xây dựng và công bố tiêu chí ngay từ đầu giúp học sinh hiểu rõ kì vọng và tự giám sát chất lượng sản phẩm trong suốt 3 tuần.
- **Ghi nhớ cốt lõi:** Đánh giá **sản phẩm phức tạp** đòi hỏi công bố tiêu chí từ đầu, theo dõi **mốc trung gian** và chấm trọng tâm **chức năng cốt lõi** thay vì hình thức trang trí.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.4.2–2.2.4.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-25]` — `COMM005-VDC-TF-025`
- **Mã câu:** `[VDC-25]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-hoi-dap-viet`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.1.3–2.2.1.4` Bảng 2.3) & Ch.3 (`3.1.1.3.a1, 3.1.1.3.b1`)
- **Nội dung câu hỏi:**
  > Trong kì kiểm tra 60 phút môn Lịch sử lớp 11, tổ chuyên môn tranh luận về cách phối hợp trắc nghiệm khách quan và tự luận (tỉ lệ 50/50) cùng quy trình chấm xấp 40 bài tự luận liên tục trong một buổi tối:
  >
  > - **Phần I (TNKQ):** 20 câu nhiều lựa chọn nhằm phủ rộng kiến thức các giai đoạn lịch sử khác nhau.
  > - **Phần II (Tự luận):** 1 câu phân tích tư liệu gốc và đánh giá tác động lịch sử; giáo viên chấm từng bài trọn vẹn từ bài 1 đến bài 40 không nghỉ.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về ưu, nhược điểm của hai dạng đề viết:
  - **a)** Phối hợp hai phần giúp bù trừ điểm yếu của nhau giữa độ bao phủ kiến thức rộng và chiều sâu lập luận tổng hợp.
  - **b)** Phần II có thể loại bỏ nguy cơ yếu tố chủ quan vì người chấm đọc trực tiếp bài viết của học sinh thay vì qua phiếu tô.
  - **c)** Chấm liên tục 40 bài trong một buổi tối dễ phát sinh sai lệch do mệt mỏi và hiệu ứng so sánh với bài chấm trước đó.
  - **d)** Trong Phần I, dù chấm máy nhất quán, điểm số vẫn tiềm ẩn sai số ngẫu nhiên từ việc học sinh đoán mò đáp án.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Đối chiếu Bảng 2.3 (2.2.1.4), trắc nghiệm khách quan bao phủ nhiều nội dung và chấm nhanh khách quan; tự luận đánh giá sâu tư duy phân tích, lập luận và sáng tạo.
  - **b) Sai** *(VD)*: Ngược lại, tự luận chịu ảnh hưởng mạnh bởi yếu tố chủ quan của người chấm (ấn tượng, tâm trạng, chữ viết, thứ tự bài — 2.2.1.4, 3.1.1.3.a1).
  - **c) Đúng** *(VDC)*: Theo mục 2.2.1.4 và 3.1.1.3.a1, chấm nhiều bài tự luận liên tục dễ chịu hiệu ứng mệt mỏi và thứ tự chấm (bài khá chấm ngay sau bài yếu dễ được cho cao hơn thực chất).
  - **d) Đúng** *(TH)*: Bảng 2.3 (2.2.1.4) và mục 3.1.1.3.b1 chỉ rõ một hạn chế đặc trưng của trắc nghiệm khách quan nhiều lựa chọn là học sinh vẫn có thể đoán mò đúng.
- **Ghi nhớ cốt lõi:** Mỗi dạng đề viết đều có **hạn chế đặc thù**: trắc nghiệm có rủi ro **đoán mò**, còn tự luận dễ chịu **sai số chủ quan và hiệu ứng thứ tự** khi chấm liên tục.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.1.3–2.2.1.4 (Bảng 2.3) & Chương 3, mục 3.1.1.3.a1, 3.1.1.3.b1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-26]` — `COMM005-VDC-TF-026`
- **Mã câu:** `[VDC-26]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.5.4`) & Ch.3 (`3.1.7.3–3.1.7.4, 3.1.7.6`)
- **Nội dung câu hỏi:**
  > Trong dự án môn Tin học lớp 11 về **Cẩm nang an toàn số cho học sinh**, mỗi em nộp một thư mục điện tử trên đám mây gồm 12 tệp ảnh chụp màn hình và bài trình chiếu. Thư mục không có mục tiêu hồ sơ, không có mục lục, không có lời chú giải vì sao chọn từng tệp và không có bản tự đánh giá phản tư.
  >
  > - **Hình thức nộp:** Thư mục số lưu trên đám mây chứa toàn bộ tệp bài tập làm trong 5 tuần dự án.
  > - **Thiếu sót cấu trúc:** Chưa có định hướng mục tiêu, tiêu chí đối chiếu, chú giải minh chứng và phần tự phản tư.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về hồ sơ học tập điện tử:
  - **a)** Thư mục 12 tệp trên đám mây đã hình thành đầy đủ một hồ sơ học tập điện tử có giá trị đánh giá năng lực.
  - **b)** Điểm quyết định giá trị của hồ sơ điện tử nằm ở cách lựa chọn, chú giải và đối chiếu minh chứng với tiêu chí rõ ràng.
  - **c)** Chuyển sang lưu trữ điện tử trên đám mây giúp lược bỏ được nhu cầu xây dựng tiêu chí và hướng dẫn tự đánh giá.
  - **d)** Khối lượng 12 tệp càng nhiều sẽ tự động nâng cao độ giá trị và tính thuyết phục của hồ sơ học tập dự án.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 3.1.7.3, một hồ sơ không chỉ là kho lưu trữ sản phẩm rời rạc mà phải tổ chức theo logic: mục đích → minh chứng → tiêu chí → diễn giải và phản hồi.
  - **b) Đúng** *(VDC)*: Giáo trình (3.1.7.3) khẳng định giá trị hồ sơ không nằm ở bản thân sản phẩm mà ở cách các sản phẩm được lựa chọn, chú giải và đối chiếu với tiêu chí đánh giá.
  - **c) Sai** *(VD)*: Lưu trữ số chỉ mở rộng khả năng đa phương tiện và chia sẻ; hồ sơ điện tử vẫn đòi hỏi đầy đủ 9 thành phần cấu trúc (mục tiêu, tiêu chí, chú giải, tự đánh giá — 3.1.7.3–3.1.7.4).
  - **d) Sai** *(TH)*: Số lượng nhiều nhưng không gắn mục tiêu và không có chú giải dễ gây loãng, biến hồ sơ thành tập gom nhặt hình thức (3.1.7.3, 3.1.7.6).
- **Ghi nhớ cốt lõi:** **Hồ sơ học tập điện tử (e-Portfolio)** vẫn phải tuân thủ **logic 4 khâu** (mục đích → minh chứng → tiêu chí → phản hồi); thiếu chú giải và phản tư sẽ biến nó thành kho chứa tệp.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.5.4 & Chương 3, mục 3.1.7.3–3.1.7.4, 3.1.7.6
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-27]` — `COMM005-VDC-TF-027`
- **Mã câu:** `[VDC-27]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-hoi-dap-viet`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.4, 1.2.2.9`) & Ch.2 (`2.2.1–2.2.5`)
- **Nội dung câu hỏi:**
  > Trong hội thảo chuyên môn liên tổ, ba giáo viên chia sẻ lựa chọn phương pháp đánh giá chủ đạo cho ba yêu cầu cần đạt đặc thù khác nhau:
  >
  > - **Âm nhạc 7:** Đánh giá khả năng hát đúng cao độ, tiết tấu của một bài hát mới bằng phiếu điền khuyết nốt nhạc trên giấy.
  > - **Vật lí 10:** Đánh giá năng lực lắp đặt thí nghiệm rơi tự do thông qua câu trả lời tự luận mô tả quy trình thí nghiệm.
  > - **Tiếng Anh 11:** Phối hợp hỏi – đáp giao tiếp trực tiếp, sản phẩm đoạn ghi âm thuyết trình và bài viết ngắn để đánh giá năng lực ngôn ngữ.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về đa dạng hóa phương pháp đánh giá:
  - **a)** Mỗi phương pháp đánh giá đều có giới hạn đo lường riêng nên cần phối hợp để bù trừ điểm mù theo đặc thù môn học.
  - **b)** Cách làm ở môn Âm nhạc 7 đo đúng mục tiêu hát đúng cao độ nhờ bài viết kiểm tra kiến thức nhạc lí liên quan.
  - **c)** Ở môn Vật lí 10, mô tả đúng quy trình trên giấy đã tương đương minh chứng học sinh thao tác chuẩn trên bộ thí nghiệm.
  - **d)** Cách phối hợp ba phương pháp ở môn Tiếng Anh 11 phản ánh đúng tinh thần toàn diện và thích hợp với mục tiêu đa kĩ năng.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Đối chiếu Chương 2 (2.2.1–2.2.5) cùng mục 1.2.2.4 và 1.2.2.9, không phương pháp nào bao quát hết mọi loại năng lực; cần phối hợp linh hoạt theo đặc thù môn học và mục tiêu.
  - **b) Sai** *(VD)*: Phiếu điền nốt nhạc đo nhận thức kí hiệu nhạc lí trên giấy, không đo được kĩ năng phát âm và hát đúng cao độ thực tế (1.2.2.1, 1.2.2.9).
  - **c) Sai** *(VDC)*: Biết mô tả quy trình lí thuyết không bảo đảm thực hiện thao tác đo, căn chỉnh thiết bị chính xác; cần bổ sung quan sát thực hành (1.2.2.1, 2.2.2).
  - **d) Đúng** *(VDC)*: Kết hợp hỏi – đáp (tương tác), sản phẩm ghi âm (nói, tự rèn) và kiểm tra viết (cấu trúc, diễn đạt) giúp thu thập minh chứng toàn diện cho năng lực ngôn ngữ (1.2.2.4, 1.2.2.9).
- **Ghi nhớ cốt lõi:** **Đa dạng hóa phương pháp** không phải đổi mới hình thức cho phong phú, mà nhằm **bù trừ điểm mù đo lường** theo đúng đặc thù từng môn học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.4, 1.2.2.9 & Chương 2, mục 2.2.1–2.2.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-28]` — `COMM005-VDC-TF-028`
- **Mã câu:** `[VDC-28]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong2` (`pp-quan-sat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.5–1.3.6`) & Ch.2 (`2.2.2.5, 2.2.3.5`)
- **Nội dung câu hỏi:**
  > Trong tiết **Tranh biện về trách nhiệm công dân số** (GDCD 11, sĩ số 45 học sinh), giáo viên đứng phía trước bục giảng nghe tranh biện mà không dùng phiếu ghi chép tại chỗ. Hết giờ học (cuối buổi chiều), giáo viên mới nhớ lại và chấm điểm phản biện, thái độ lắng nghe cho cả lớp.
  >
  > - **Bối cảnh vật lí:** Lớp 45 học sinh, dãy bàn cuối khuất tầm nhìn và giáo viên theo dõi một mình không có công cụ ghi nhận.
  > - **Thời điểm ghi điểm:** Chấm lại toàn bộ sau tiết học dựa vào trí nhớ cá nhân.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về các nguồn sai số khi quan sát lớp đông:
  - **a)** Dựa vào trí nhớ ngay sau tiết học đảm bảo độ chính xác cao vì thông tin vẫn còn mới trong ngày dạy.
  - **b)** Đứng cố định trên bục giảng đủ giúp giáo viên thu nhận công bằng biểu hiện lắng nghe của cả dãy bàn cuối lớp.
  - **c)** Cố gắng chấm đồng loạt cả 45 học sinh trong một tiết làm quá tải quan sát, tăng rủi ro bỏ sót và cảm tính.
  - **d)** Cảm giác mệt mỏi vào tiết cuối buổi chiều chỉ ảnh hưởng sức khỏe giáo viên, không tác động tới kết quả đánh giá.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Sau 45 phút nghe nhiều lượt phát biểu trên lớp 45 học sinh, trí nhớ dễ bỏ sót chi tiết và thiên về ấn tượng đầu – cuối hoặc em phát biểu nổi bật (2.2.2.5, 1.3.6).
  - **b) Sai** *(VDC)*: Hiệu ứng vị trí chỗ ngồi khiến học sinh ngồi gần dễ được chú ý hơn, trong khi học sinh dãy cuối dễ bị bỏ lỡ hoặc suy diễn sai hành vi (2.2.2.5, 2.2.3.5).
  - **c) Đúng** *(VDC)*: Theo mục 2.2.2.4–2.2.2.5, một người khó quan sát kĩ toàn bộ 45 em cùng lúc; giải pháp hiệu quả là quan sát theo mẫu/nhóm mục tiêu kết hợp phiếu tự đánh giá hoặc đồng đẳng.
  - **d) Sai** *(TH)*: Theo mục 1.3.5–1.3.6 và 2.2.2.5, yếu tố tâm sinh lí của người đánh giá như mệt mỏi, vội vàng dễ làm giảm sự tập trung và tính nhất quán khi ghi nhận.
- **Ghi nhớ cốt lõi:** Để kiểm soát sai số trong **quan sát và hỏi – đáp lớp đông**, cần **phiếu ghi tại chỗ**, di chuyển quan sát thay vì đứng cố định và **luân phiên đối tượng** thay vì ôm cả lớp.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.5–1.3.6 & Chương 2, mục 2.2.2.4–2.2.2.5, 2.2.3.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-29]` — `COMM005-VDC-TF-029`
- **Mã câu:** `[VDC-29]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`bai-tap-de-kt`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.1–1.2.2.2`) & Ch.3 (`3.1.1.3.b1, 3.1.3.2, 3.1.3.5` B1–4)
- **Nội dung câu hỏi:**
  > Trong kì kiểm tra giữa kì I môn Hóa học lớp 10 (cùng phạm vi 3 chương, 45 phút, đều dùng câu trắc nghiệm nhiều lựa chọn chấm máy), hai giáo viên P và Q xây dựng hai ma trận đề độc lập cho hai lớp học lực tương đương:
  > 
  > | Tiêu chí thiết kế ma trận | Đề của giáo viên P | Đề của giáo viên Q |
  > | :--- | :---: | :---: |
  > | Tỉ trọng Chương 1 / 2 / 3 | 60% / 25% / 15% | 25% / 35% / 40% |
  > | Mức Biết / Hiểu / Vận dụng | 70% / 20% / 10% | 30% / 40% / 30% |
  > | Nguồn ngữ liệu câu hỏi | Tái hiện câu hỏi ôn tập quen thuộc | Tình huống thực nghiệm mới |
  > 
  > Kết quả lớp thầy P có điểm trung bình 8,3, lớp cô Q đạt 6,4 dù hai lần quét chấm máy ở mỗi lớp trùng khớp 100%.
  >
  > - **Thống kê chấm máy:** Quét phiếu lặp lại 2 lần trên mỗi lớp đều cho kết quả điểm từng học sinh trùng khớp nhau.
  > - **Độ lệch điểm TB:** Điểm trung bình lớp thầy P cao hơn lớp cô Q gần 2 điểm trên thang 10.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về yếu tố chủ quan trong đề trắc nghiệm khách quan:
  - **a)** Chấm bằng máy quét phiếu trùng khớp giữa các lần chấm chứng tỏ hai đề kiểm tra đều đạt tính khách quan cao.
  - **b)** Yếu tố chủ quan của người thiết kế vẫn tồn tại ở khâu xác định trọng số nội dung, mức nhận thức và phương án nhiễu.
  - **c)** Chênh lệch gần 2 điểm trung bình giữa hai lớp phản ánh trực tiếp hiệu quả dạy học vượt trội của giáo viên P.
  - **d)** Kể cả khi dùng chung ma trận nhưng khác nhau về độ hấp dẫn phương án nhiễu, yếu tố chủ quan vẫn ảnh hưởng kết quả.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(TH)*: Theo mục 3.1.1.3.b1, trắc nghiệm khách quan chủ yếu chỉ cách cho điểm không phụ thuộc người chấm. Chấm máy trùng khớp không chứng minh công cụ và ma trận đều khách quan (1.2.2.2).
  - **b) Đúng** *(VDC)*: Quyết định tỉ trọng chương, tỉ lệ Biết – Hiểu – Vận dụng, chọn ngữ liệu quen hay mới và viết phương án nhiễu (3.1.3.5 Bước 3–4) đều chịu phán đoán chủ quan của người biên soạn.
  - **c) Sai** *(VDC)*: Hai đề khác rõ về trọng số chương và mức độ tư duy (Biết 70% so với 30%). Quy kết thẳng chênh lệch điểm sang hiệu quả dạy học là suy luận sai bản chất đo lường (1.2.2.1, 3.1.3.2).
  - **d) Đúng** *(VDC)*: Thao tác chuyển ô ma trận thành câu hỏi cụ thể và chọn độ hợp lí của các phương án nhiễu (3.1.3.5 Bước 4) vẫn mang dấu ấn chủ quan, làm lệch độ khó thực tế của hai đề.
- **Ghi nhớ cốt lõi:** **Trắc nghiệm khách quan** chủ yếu khách quan ở **khâu chấm điểm**; yếu tố chủ quan của người biên soạn vẫn ẩn sâu trong **ma trận, ngữ liệu và phương án nhiễu**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1–1.2.2.2 & Chương 3, mục 3.1.1.3.b1, 3.1.3.2, 3.1.3.5 (B1–4)
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-30]` — `COMM005-VDC-TF-030`
- **Mã câu:** `[VDC-30]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.4.2, 3.1.5.2.b–c, 3.1.5.5, 3.1.6.1, 3.1.6.3`)
- **Nội dung câu hỏi:**
  > Trong môn Khoa học tự nhiên lớp 8 (chủ đề **Thí nghiệm đo tốc độ phản ứng**), một nhóm giáo viên thực hiện bốn thao tác thiết kế công cụ đánh giá:
  >
  > - **Thao tác 1:** Dùng bảng kiểm 6 thao tác "Có/Không", sau đó quy đổi tỉ lệ đạt 5/6 thành 8,3 điểm để ghi nhận kết quả thực hành.
  > - **Thao tác 2:** Dùng thang đánh giá dạng mô tả 4 mức rời rạc (mỗi mức một ô chữ riêng) và yêu cầu chấm vào khoảng giữa Mức 2 và Mức 3 cho trường hợp lưng chừng.
  > - **Thao tác 3:** Chọn thang mô tả 4 mức cho "mức độ hợp tác nhóm" và Rubric 4 mức cho "bài báo cáo thí nghiệm", rồi cho rằng hai công cụ khác nhau nhờ mốc từ 5 mức trở lên.
  > - **Thao tác 4:** Khi soạn các mức của Rubric bài báo cáo, nhóm viết từ Mức 1 (chưa đạt) rồi lần lượt lên Mức 2, Mức 3 và Mức 4 (xuất sắc).
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về bốn thao tác thiết kế:
  - **a)** Thao tác 1 làm sai bản chất nhị phân vì bảng kiểm "Có/Không" không được phép quy đổi tỉ lệ tiêu chí đạt sang điểm số.
  - **b)** Thao tác 2 phát huy ưu thế ghi nhận biểu hiện trung gian mà thang dạng mô tả nổi trội hơn thang đánh giá dạng đồ thị.
  - **c)** Cả hai công cụ ở Thao tác 3 đều thường giới hạn 3–5 mức để bảo đảm khả năng phân biệt và độ tin cậy.
  - **d)** Thao tác 4 thực hiện đúng trình tự chuẩn trong giáo trình là viết mức thấp nhất trước, lên dần trung gian rồi tới xuất sắc.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VD)*: Theo mục 3.1.4.2, bảng kiểm chỉ ghi nhận Có hoặc Không nhưng có thể quy đổi tỉ lệ tiêu chí đạt thành điểm số khi cần cho điểm.
  - **b) Sai** *(VDC)*: Theo mục 3.1.5.2.b, chính thang đánh giá dạng đồ thị (trục đường thẳng liên tục) mới có ưu thế đánh dấu (×) vào vị trí trung gian giữa hai mức; thang mô tả rời rạc không dành cho mục đích này.
  - **c) Đúng** *(VDC)*: Theo mục 3.1.5.5 Bước 3 và 3.1.6.3 Bước 3, cả thang đánh giá lẫn Rubric đều nên giới hạn 3–5 mức; điểm khác nhau nằm ở cấu trúc ma trận đa tiêu chí kèm mô tả căn cứ (3.1.6.1).
  - **d) Sai** *(TH)*: Theo mục 3.1.6.3 Bước 3, khi viết mô tả mức độ Rubric nên bắt đầu từ mức cao nhất (xuất sắc), tiếp đến mức thấp nhất (cần cải thiện), sau đó mới hoàn thiện các mức trung gian.
- **Ghi nhớ cốt lõi:** Cần nắm chắc ranh giới kĩ thuật: **bảng kiểm** quy đổi điểm được, **thang đồ thị** ghi điểm trung gian, **3–5 mức** là chuẩn chung và Rubric viết theo thứ tự **cao → thấp → giữa**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.4.2, 3.1.5.2.b–c, 3.1.5.5, 3.1.6.1 & 3.1.6.3
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-31]` — `COMM005-VDC-TF-031`
- **Mã câu:** `[VDC-31]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`bai-tap-de-kt`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.3.3, 3.1.3.5` B1 & B3)
- **Nội dung câu hỏi:**
  > Trong đợt rà soát hồ sơ đề kiểm tra cuối học kì I môn Toán lớp 11 (gồm tệp **Ma trận**, **Bản đặc tả**, **Đề phát cho học sinh** và **Đáp án – Hướng dẫn chấm**), tổ chuyên môn ghi nhận bốn ý kiến khác nhau:
  >
  > - **Ý kiến (1):** Tệp Đề phát cho học sinh bị xem là thiếu cấu trúc chuẩn vì không in kèm bảng ma trận và bản đặc tả ở trang đầu tờ đề.
  > - **Ý kiến (2):** Ma trận trả lời câu hỏi "đánh giá cái gì và bao nhiêu", còn bản đặc tả trả lời "đánh giá bằng cách nào, dạng câu ra sao".
  > - **Ý kiến (3):** Do thời lượng 90 phút chặt, người ra đề lược phần mô hình hóa khó và thay bằng câu biến đổi công thức dễ biên soạn.
  > - **Ý kiến (4):** Đáp án – Hướng dẫn chấm dù lưu tách khỏi tờ đề thi phát cho học sinh vẫn là bộ phận cấu thành không thể tách rời của đề kiểm tra.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về bốn ý kiến chuyên môn trên:
  - **a)** Ý kiến (1) đúng vì mọi thành tố thiết kế của đề kiểm tra cần in tường minh ngay trên tờ đề học sinh cầm làm bài.
  - **b)** Ý kiến (2) phân định đúng chức năng riêng biệt giữa ma trận đề kiểm tra và bản đặc tả đề kiểm tra ở Bước 3.
  - **c)** Ý kiến (3) hợp lí vì các nội dung dễ viết thành câu hỏi rõ ràng sẽ giúp bài kiểm tra nâng cao độ giá trị nội dung.
  - **d)** Ý kiến (4) chính xác vì đáp án và hướng dẫn chấm quyết định cách diễn giải minh chứng, bảo đảm nhất quán và công bằng.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 3.1.3.3, khác với yếu tố thiết kế (mục tiêu, ma trận), trên tờ đề cuối cùng các yếu tố đó không xuất hiện tường minh mà được chuyển hóa thành cấu trúc bề mặt (thông tin chung, câu hỏi, phân bố điểm, hướng dẫn làm bài).
  - **b) Đúng** *(TH)*: Theo mục 3.1.3.5 Bước 3.2, ma trận phân bổ trọng số (đánh giá cái gì, bao nhiêu), còn bản đặc tả cụ thể hóa dạng câu hỏi và yêu cầu đánh giá (bằng cách nào, ra sao).
  - **c) Sai** *(VDC)*: Theo mục 3.1.3.5 Bước 1, đề kiểm tra có giá trị khi đo đúng những mục tiêu học tập quan trọng, thay vì những nội dung dễ kiểm tra nhưng ít giá trị đối với quá trình học.
  - **d) Đúng** *(VDC)*: Theo mục 3.1.3.3 (mục 4), đáp án và hướng dẫn chấm tuy tách khỏi tờ đề phát cho học sinh nhưng là bộ phận cấu thành không thể tách rời của đề kiểm tra.
- **Ghi nhớ cốt lõi:** Cấu trúc đề gồm cả phần **bề mặt** (tờ đề) và phần **ẩn** (ma trận, đặc tả, đáp án – hướng dẫn chấm); ưu tiên **mục tiêu trọng tâm**, không chạy theo câu dễ soạn.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.3.3 & 3.1.3.5 (B1 & B3)
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-32]` — `COMM005-VDC-TF-032`
- **Mã câu:** `[VDC-32]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`lap-ke-hoach`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.1–1.3.2`) & Ch.3 (`3.2.1`)
- **Nội dung câu hỏi:**
  > Khi chuẩn bị dạy chủ đề **Công, năng lượng và hiệu suất cơ học** (Vật lí lớp 10), một nhóm sinh viên sư phạm đối chiếu hai mệnh đề viết và hai khung quy trình trong giáo trình:
  >
  > - **Mệnh đề (A):** "Xác định mức độ hiểu nguyên lí bảo toàn năng lượng của học sinh để kịp thời bổ trợ nhóm còn lúng túng trước bài tiếp theo."
  > - **Mệnh đề (B):** "Kiểm tra học sinh tính đúng công cơ học, công suất và hiệu suất của ròng rọc trong bài toán nâng vật thực tế (15 phút)."
  > - **Đối chiếu (C):** So sánh "quy trình đánh giá 8 bước ở Chương 1" và "4 bước lập kế hoạch đánh giá ở Chương 3".
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về hai mệnh đề và hai khung quy trình:
  - **a)** Mệnh đề (A) diễn đạt đúng bản chất của mục đích đánh giá, trả lời câu hỏi đánh giá để làm gì thay vì mục tiêu bài học.
  - **b)** Mệnh đề (B) cụ thể hóa (A) thành mục tiêu đánh giá đo lường được gắn trực tiếp với minh chứng quan sát ở người học.
  - **c)** Quy trình 8 bước hướng dẫn tiến hành một hoạt động đánh giá, còn 4 bước hướng dẫn thiết kế bản kế hoạch tổng thể cả chủ đề.
  - **d)** Vì cùng bắt đầu từ mục tiêu và chọn công cụ, quy trình 4 bước thực chất là bản rút gọn của quy trình đánh giá 8 bước.
- **Đáp án:** **a) Đúng – b) Đúng – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 1.3.1, mục đích đánh giá không phải mục tiêu bài học, mà trả lời: đánh giá để biết điều gì và dùng kết quả vào việc gì (điều chỉnh, hỗ trợ, tổng kết).
  - **b) Đúng** *(VD)*: Theo mục 1.3.2, mục tiêu đánh giá cụ thể hóa mục đích thành hành vi, biểu hiện quan sát và đo lường được theo khung SMART (tính đúng công, công suất, hiệu suất ròng rọc trong 15 phút).
  - **c) Đúng** *(VDC)*: Mục 3.2.1 phân biệt rõ: mục 1.3 trình bày các bước tiến hành một hoạt động đánh giá, còn mục 3.2.1 là thao tác lập bảng kế hoạch tổng thể cho cả chủ đề.
  - **d) Sai** *(VDC)*: Mục 3.2.1 khẳng định 4 bước lập kế hoạch không lặp lại hay rút gọn các bước tiến hành, xử lí, phản hồi của mục 1.3 mà đảm nhiệm khâu thiết kế ma trận tổng thể trước khi triển khai.
- **Ghi nhớ cốt lõi:** **Mục đích** trả lời "để làm gì", **mục tiêu** cụ thể hóa hành vi đo được; **4 bước lập kế hoạch** (Ch.3) thiết kế ma trận tổng thể, khác với **8 bước thực thi** (Ch.1).
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.1–1.3.2 & Chương 3, mục 3.2.1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-33]` — `COMM005-VDC-TF-033`
- **Mã câu:** `[VDC-33]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.1.3.a2, 3.1.3.5` B5.2)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Đô thị hóa xanh** (Địa lí lớp 10), giáo viên xây dựng bốn câu hỏi tự luận cho phiếu học tập cuối chủ đề:
  >
  > - **Câu 1:** "Hãy trình bày ba đặc điểm cơ bản của quá trình đô thị hóa tại các nước đang phát triển."
  > - **Câu 2:** "Em có nhận xét gì về chất lượng không gian cây xanh tại khu vực nơi em đang sinh sống?"
  > - **Câu 3:** "Điều gì sẽ xảy ra với giao thông và khí hậu đô thị nếu thành phố giảm một nửa diện tích công viên?"
  > - **Câu 4:** "Nếu là thành viên hội đồng quy hoạch trẻ, em sẽ đề xuất giải pháp nào để cân bằng nhà ở và mảng xanh? Lí giải lựa chọn đó."
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại câu hỏi tự luận:
  - **a)** Câu 1 là tự luận đóng có cấu trúc chặt, hướng tới câu trả lời cụ thể dễ chấm nhất quán theo ý chính.
  - **b)** Câu 2 và Câu 3 thuộc cùng kiểu câu hỏi mở hành động vì đều liên quan tới trải nghiệm đời sống của học sinh.
  - **c)** Câu 3 khơi gợi tư duy vượt khỏi bối cảnh hiện tại, còn Câu 4 đòi hỏi đề xuất giải pháp kèm lập luận bảo vệ.
  - **d)** Khi chấm Câu 3 và Câu 4, hướng dẫn chấm cần mở biên độ ghi nhận nhiều phương án hợp lí qua các tiêu chí rõ ràng.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(TH)*: Theo mục 3.1.1.3.a2, câu tự luận đóng giới hạn phạm vi trong các ý chính bài học, giúp kiểm tra hiểu và dễ đảm bảo tính khách quan khi chấm.
  - **b) Sai** *(VDC)*: Theo mục 3.1.1.3.a2, Câu 2 là kiểu mở hỏi ý kiến (nêu nhận xét, quan điểm), Câu 3 là kiểu mở giả định ("Điều gì sẽ xảy ra nếu..."), còn Câu 4 mới là kiểu mở hành động (đề xuất giải pháp).
  - **c) Đúng** *(VDC)*: Đúng đặc trưng phân biệt kiểu câu hỏi mở giả định (dự đoán hệ quả ngoài tình huống hiện tại) và mở hành động (đưa giải pháp, ý tưởng có lí giải — 3.1.1.3.a2).
  - **d) Đúng** *(VD)*: Theo mục 3.1.3.5 Bước 5.2, câu tự luận mở không chấm máy móc theo một đáp án duy nhất mà cần chấp nhận lập luận hợp lí dựa trên tiêu chí hoặc Rubric.
- **Ghi nhớ cốt lõi:** Cần phân biệt **tự luận đóng** với các kiểu **tự luận mở** (*hỏi ý kiến, giả định, hành động, lấy thông tin*) để chọn đúng hướng dẫn chấm tương ứng.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3.a2 & 3.1.3.5 (B5.2)
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-34]` — `COMM005-VDC-TF-034`
- **Mã câu:** `[VDC-34]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.1.3.b2`)
- **Nội dung câu hỏi:**
  > Khi thẩm định bản nháp đề kiểm tra môn Sinh học lớp 11 (chủ đề **Tuần hoàn và miễn dịch**), tổ chuyên môn phát hiện bốn câu hỏi trắc nghiệm khách quan mẫu sau:
  >
  > - **Câu Đúng/Sai:** "Hệ tuần hoàn hở có áp lực máu thấp nên tốc độ máu chảy rất nhanh." (2 mệnh đề ghép trong 1 ý Đúng/Sai)
  > - **Câu Điền khuyết:** Trích nguyên văn một câu dài trong sách giáo khoa, đục 7 chỗ trống và kẻ độ dài dòng chấm tỉ lệ theo số chữ của từng đáp án.
  > - **Câu Ghép đôi:** Cột A có 5 tên cơ quan, cột B có 5 chức năng tương ứng vừa khít (5–5) trộn lẫn cả nội dung tiêu hóa và miễn dịch.
  > - **Câu Trả lời ngắn:** "Nêu giá trị tốc độ dẫn truyền xung thần kinh trung bình." (Không ghi rõ đơn vị tính hay yêu cầu làm tròn.)
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật ở bốn câu hỏi:
  - **a)** Câu Đúng/Sai ghép hai mệnh đề ngược tính đúng – sai vào một ý giúp tăng độ phân hóa mà không gây mơ hồ.
  - **b)** Đục 7 chỗ trống nguyên văn sách giáo khoa và kẻ độ dài theo đáp án là kĩ thuật chuẩn giúp học sinh nhớ chính xác bài.
  - **c)** Câu Ghép đôi mắc hai lỗi: hai cột bằng số lượng dễ đoán loại trừ và trộn nội dung không cùng chủ đề đồng nhất.
  - **d)** Câu Trả lời ngắn bỏ qua đơn vị và quy ước làm tròn là phù hợp nhằm mở rộng quyền tự trình bày linh hoạt của học sinh.
- **Đáp án:** **a) Sai – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 3.1.1.3.b2, mỗi nhận định Đúng/Sai cần rõ ràng một ý chính; ghép một vế đúng với một vế sai gây nhập nhằng, đánh đố thay vì đo hiểu biết khoa học.
  - **b) Sai** *(VDC)*: Theo mục 3.1.1.3.b2, điền khuyết nên giữ khoảng 3–5 chỗ trống từ khóa cốt lõi, tránh trích nguyên văn gây học vẹt và nên để độ dài chỗ trống bằng nhau tránh lộ manh mối.
  - **c) Đúng** *(VD)*: Theo mục 3.1.1.3.b2, cột phương án chọn nên nhiều hơn cột câu dẫn để tránh đoán loại trừ cặp cuối, đồng thời mọi mục trong cùng câu ghép đôi cần đồng nhất về chủ đề.
  - **d) Sai** *(TH)*: Theo mục 3.1.1.3.b2, câu trả lời ngắn cần quy định rõ định dạng đáp án (đơn vị đo, số chữ số thập phân) để tránh khó khăn và sai lệch khi chấm.
- **Ghi nhớ cốt lõi:** Kiểm soát lỗi kĩ thuật TNKQ đòi hỏi: **Đ/S đơn ý**, **Điền khuyết 3–5 chỗ dài bằng nhau**, **Ghép đôi lệch cột đồng chủ đề** và **Trả lời ngắn rõ định dạng**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3.b2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-35]` — `COMM005-VDC-TF-035`
- **Mã câu:** `[VDC-35]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.5.3.1`) & Ch.3 (`3.1.1.3.c`)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Xác suất thực nghiệm** (Toán 9), một giáo viên gán nhãn "Mức Vận dụng cao" cho câu hỏi sau vì có bối cảnh đời sống: *"Tại căng-tin trường, trong 200 lượt học sinh chọn đồ uống có 50 lượt chọn sữa tươi. Hỏi công thức tính xác suất thực nghiệm của biến cố chọn sữa tươi là gì và tỉ số đó bằng bao nhiêu?"* (Ngay dưới câu hỏi, đề in sẵn khung gợi ý công thức `n(A)/n`.)
  >
  > - **Bối cảnh đề:** Gắn số liệu lượt mua đồ uống thực tế tại căng-tin trường học.
  > - **Thao tác thực chất:** Chỉ cần chép lại công thức được gợi ý và thực hiện phép chia 50 / 200.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về phân loại mức độ nhận thức:
  - **a)** Dù có bối cảnh căng-tin, câu hỏi trên thực chất chỉ dừng ở mức Nhận biết hoặc Thông hiểu cơ bản theo thang ba mức.
  - **b)** Cứ đưa thêm tên địa điểm, nhân vật hoặc số liệu thực tế vào phần dẫn thì câu hỏi tự động đạt chuẩn đánh giá vận dụng.
  - **c)** Khung gợi ý công thức `n(A)/n` ngay dưới đề giúp tăng độ khó tư duy nhờ buộc học sinh đối chiếu kí hiệu toán học.
  - **d)** Muốn nâng câu hỏi lên mức Vận dụng, có thể bỏ gợi ý công thức và yêu cầu dự đoán số hộp sữa nhập cho 600 lượt kèm giải thích.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.1.1.3.c (khung Biết – Hiểu – Vận dụng), mức độ nhận thức do thao tác tư duy thực chất quyết định; nhắc lại công thức có sẵn và thay 1 phép chia trực tiếp chưa đạt mức Vận dụng.
  - **b) Sai** *(VDC)*: Vỏ bối cảnh đời sống không tự nâng bậc nhận thức nếu học sinh không phải phân tích tình huống, lựa chọn mô hình hay giải quyết vấn đề mới (1.5.3.1, 3.1.1.3.c).
  - **c) Sai** *(VD)*: In sẵn công thức đã gỡ bỏ khâu truy xuất và lựa chọn công cụ toán học, làm hạ bậc nhận thức của câu hỏi xuống mức thay số cơ học (3.1.1.3.c).
  - **d) Đúng** *(VDC)*: Khi bỏ gợi ý và yêu cầu dùng xác suất thực nghiệm ra quyết định dự trù hàng hóa kèm lập luận sai số thực tế, câu hỏi mới chuyển sang thao tác vận dụng.
- **Ghi nhớ cốt lõi:** **Vỏ bối cảnh thực tế** không tự biến câu Biết/Hiểu thành Vận dụng; hãy xét **thao tác tư duy thực chất** học sinh phải tự thực hiện mà không có gợi ý công thức sẵn.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.5.3.1 & Chương 3, mục 3.1.1.3.c
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-36]` — `COMM005-VDC-TF-036`
- **Mã câu:** `[VDC-36]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`bai-tap-de-kt`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.2.2, 3.1.2.4–3.1.2.5`)
- **Nội dung câu hỏi:**
  > Trong chủ đề **Kinh tế biển Việt Nam** (Địa lí 11), giáo viên biên soạn một bài tập đánh giá mới gồm tình huống số liệu sản lượng thủy sản ven biển 5 năm, câu hỏi yêu cầu phân tích nguyên nhân và đề xuất giải pháp. Tuy nhiên, bài tập chưa ghi rõ mục tiêu đánh giá, thời lượng thực hiện, yêu cầu định dạng sản phẩm nộp và được giao thẳng cho cả khối mà chưa rà soát thử.
  >
  > - **Phần đã có:** Bối cảnh số liệu 5 năm, câu lệnh yêu cầu phân tích nguyên nhân và đề xuất giải pháp bền vững.
  > - **Phần bị thiếu:** Chưa xác định rõ mục tiêu đo, thời lượng làm bài, định dạng sản phẩm, hướng dẫn chấm và chưa thử nghiệm trước.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về cấu trúc và quy trình thiết kế bài tập:
  - **a)** Bài tập vẫn thiếu các thành phần cấu trúc thiết yếu như mục tiêu, yêu cầu sản phẩm và tiêu chí đánh giá đi kèm.
  - **b)** Yêu cầu đề xuất giải pháp phát triển bền vững từ số liệu thực tạo đặc trưng bài tập mở và gắn với thực tiễn.
  - **c)** Dùng thẳng cho cả khối mà bỏ qua khâu rà soát, thử nghiệm giúp giữ nguyên độ bất ngờ và nâng cao tính giá trị của bài.
  - **d)** Có sẵn bảng số liệu sản lượng 5 năm là đủ làm bài tập hoàn chỉnh, chưa cần quy định thời lượng hay định dạng nộp.
- **Đáp án:** **a) Đúng – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.1.2.2, một bài tập đánh giá đầy đủ cần có mục tiêu, bối cảnh/dữ liệu, nhiệm vụ rõ ràng, yêu cầu sản phẩm, điều kiện thực hiện và tiêu chí đánh giá.
  - **b) Đúng** *(VD)*: Theo mục 3.1.2.4, bài tập mở không có một đáp án cố định mà khuyến khích học sinh phân tích dữ liệu thực và đề xuất hướng giải quyết sáng tạo.
  - **c) Sai** *(VDC)*: Theo mục 3.1.2.5, bước rà soát và thử nghiệm bài tập giúp phát hiện câu lệnh mơ hồ, dữ liệu thiếu chính xác hoặc thời lượng không phù hợp trước khi áp dụng rộng rãi.
  - **d) Sai** *(TH)*: Thiếu điều kiện thực hiện (thời lượng) và yêu cầu sản phẩm nộp khiến học sinh không rõ phạm vi bài làm và gây khó khăn cho chấm công bằng (3.1.2.2).
- **Ghi nhớ cốt lõi:** Một **bài tập đánh giá** chuẩn không chỉ có câu hỏi hay mà phải đủ **6 thành phần cấu trúc** và trải qua khâu **rà soát, thử nghiệm** trước khi giao diện rộng.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.2.2, 3.1.2.4 & 3.1.2.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-37]` — `COMM005-VDC-TF-037`
- **Mã câu:** `[VDC-37]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`bai-tap-de-kt`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.7`) & Ch.3 (`3.1.3.5`)
- **Nội dung câu hỏi:**
  > Trong đợt soạn đề kiểm tra cuối học kì chủ đề **Pin điện và điện phân** (Hóa học 12) theo quy trình 6 bước, một giáo viên biên soạn toàn bộ đề thi xong rồi in sao ngay vào tối hôm trước ngày thi. Hướng dẫn chấm chi tiết được dự kiến viết lại sau khi đọc thử 5 bài làm đầu tiên của học sinh.
  >
  > - **Trình tự thực tế:** Soạn câu hỏi → in đề ngay → sau khi thi mới đọc thử 5 bài để xây dựng hướng dẫn chấm.
  > - **Bỏ qua bước 6:** Không tổ chức thẩm định độc lập hay giải thử bấm giờ trước khi in sao chính thức.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về quy trình 6 bước thiết kế đề kiểm tra:
  - **a)** Trì hoãn viết hướng dẫn chấm tới sau khi đọc bài dễ khiến thang điểm bị bẻ cong theo câu trả lời phổ biến của học sinh.
  - **b)** Xây dựng hướng dẫn chấm sau khi đọc 5 bài đầu là kĩ thuật tối ưu để đề thi bám sát năng lực thực tế của lớp học.
  - **c)** Bỏ bước giải thử bấm giờ và thẩm định chéo làm tăng nguy cơ sai sót dữ liệu hóa học hoặc đề quá dài so với thời lượng.
  - **d)** Nếu giáo viên ra đề có nhiều năm kinh nghiệm giảng dạy thì có thể lược bỏ khâu thẩm định chéo ở Bước 6.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.1.3.5 Bước 5, hướng dẫn chấm và đáp án phải được xây dựng song song hoặc ngay khi biên soạn đề để rà soát độ rõ ràng câu hỏi và bảo đảm chuẩn đánh giá khách quan.
  - **b) Sai** *(VD)*: Làm vậy biến chuẩn đánh giá thành chạy theo bài làm mẫu ngẫu nhiên, gây mất nhất quán giữa các bài và vi phạm tính khách quan (3.1.3.5 Bước 5, 1.2.2.2).
  - **c) Đúng** *(VDC)*: Theo mục 3.1.3.5 Bước 6 và nguyên tắc hiệu quả/khả thi (1.2.2.7), rà soát và thẩm định trước khi thi giúp phát hiện lỗi kĩ thuật, sai số đề và ước lượng chính xác thời gian làm bài.
  - **d) Sai** *(TH)*: Người tự biên soạn thường mắc điểm mù với câu chữ do chính mình viết ra; thẩm định chéo bởi đồng nghiệp luôn cần thiết để phát hiện mơ hồ hoặc lệch ma trận (3.1.3.5 Bước 6).
- **Ghi nhớ cốt lõi:** Trong **quy trình 6 bước thiết kế đề**, **đáp án – hướng dẫn chấm** phải soạn trước khi thi và **thẩm định, giải thử bấm giờ** là hàng rào chống lỗi đề.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.7 & Chương 3, mục 3.1.3.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-38]` — `COMM005-VDC-TF-038`
- **Mã câu:** `[VDC-38]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.5.2, 3.1.5.5`)
- **Nội dung câu hỏi:**
  > Khi xây dựng thang đánh giá bài thuyết trình môn Tiếng Anh lớp 11, giáo viên tạo một **thang số từ 1 đến 9** không kèm mô tả ý nghĩa các mức ở giữa, đồng thời gộp *"phát âm chuẩn và lập luận logic thuyết phục"* vào chung một dòng tiêu chí.
  >
  > - **Thang đo dự thảo:** Gồm 9 con số từ 1 (yếu nhất) tới 9 (mạnh nhất), không ghi mô tả hành vi cho từng mức.
  > - **Cấu trúc tiêu chí:** Ghép chung hai kĩ năng khác bản chất (phát âm tiếng Anh và lập luận logic) trên một dòng chấm.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật xây dựng thang đánh giá:
  - **a)** Chia 9 mức số giúp tăng độ phân hóa và bảo đảm hai giáo viên chấm độc lập dễ cho ra cùng một con số điểm.
  - **b)** Gộp phát âm và lập luận vào một tiêu chí gây bế tắc khi học sinh nói phát âm tốt nhưng nội dung lập luận rời rạc.
  - **c)** Thang đánh giá dạng số cho phép người chấm diễn giải ý nghĩa từng mức chi tiết và nhất quán hơn thang dạng mô tả.
  - **d)** Nếu chuyển sang thang mô tả 4 mức và tách đôi tiêu chí trên, học sinh cũng dễ tự đối chiếu để biết cần sửa kĩ năng nào.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 3.1.5.5 Bước 3, thang đánh giá nên giới hạn 3–5 mức; chia tới 9 mức không có mô tả khiến người chấm khó phân biệt ranh giới giữa 5, 6, 7 làm giảm mạnh độ tin cậy.
  - **b) Đúng** *(VDC)*: Theo mục 3.1.5.5, mỗi tiêu chí phải đơn trị, rõ ràng một khía cạnh biểu hiện để phản ánh chính xác điểm mạnh, điểm yếu và dễ đưa ra phản hồi cải thiện.
  - **c) Sai** *(TH)*: Theo mục 3.1.5.2.a & c, thang dạng số dễ bị hiểu khác nhau giữa các người chấm; thang dạng mô tả có câu từ mô tả cụ thể từng mức nên diễn giải nhất quán hơn.
  - **d) Đúng** *(VDC)*: Tiêu chí đơn trị kèm 4 mức mô tả hành vi cụ thể giúp cả giáo viên chấm tin cậy lẫn học sinh nhận diện rõ cần rèn phát âm hay lập luận (3.1.5.2.c, 3.1.5.5).
- **Ghi nhớ cốt lõi:** Thang đánh giá hiệu quả cần **tiêu chí đơn trị**, giới hạn **3–5 mức độ** và ưu tiên **thang mô tả** khi cần độ nhất quán và phản hồi rõ cho người học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.5.2 & 3.1.5.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-39]` — `COMM005-VDC-TF-039`
- **Mã câu:** `[VDC-39]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.6.1–3.1.6.4`)
- **Nội dung câu hỏi:**
  > Giáo viên Ngữ văn lớp 10 dùng một **phiếu đánh giá theo tiêu chí (Rubric)** cho bài báo cáo nghiên cứu văn học dân gian. Ở dòng tiêu chí *"Chất lượng lập luận"*, bốn mức được mô tả như sau: *Mức 4: Lập luận rất sâu sắc, thuyết phục; Mức 3: Lập luận khá sâu sắc; Mức 2: Lập luận ở mức trung bình; Mức 1: Lập luận yếu, thiếu thuyết phục.*
  >
  > - **Mục đích sử dụng:** Giáo viên muốn chẩn đoán riêng từng điểm mạnh/yếu về tư liệu, lập luận, trích dẫn để hướng dẫn học sinh viết lại bản 2.
  > - **Đặc điểm mô tả:** Các mức chỉ thay đổi phó từ cảm tính (rất, khá, trung bình, yếu) mà không nêu minh chứng quan sát được.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về kĩ thuật thiết kế Rubric:
  - **a)** Dùng các phó từ "rất sâu sắc, khá sâu sắc, trung bình, yếu" khiến ranh giới giữa các mức phụ thuộc cảm tính người chấm.
  - **b)** Khi muốn chẩn đoán chi tiết từng tiêu chí để sửa bản thảo 2, giáo viên nên ưu tiên Rubric tổng thể hơn Rubric phân tích.
  - **c)** Thay phó từ mơ hồ bằng tiêu chí định tính/định lượng cụ thể (số luận điểm có bằng chứng, cách phản biện) sẽ tăng độ tin cậy.
  - **d)** Công bố Rubric cho học sinh sau khi đã thu bài báo cáo giúp hạn chế việc học sinh viết rập khuôn theo tiêu chí chấm.
- **Đáp án:** **a) Đúng – b) Sai – c) Đúng – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.1.6.3, mô tả mức chất lượng trong Rubric cần dùng ngôn ngữ hành vi/minh chứng quan sát được thay vì các tính từ, phó từ định tính mơ hồ.
  - **b) Sai** *(VDC)*: Theo mục 3.1.6.1–3.1.6.2, Rubric phân tích tách điểm và mô tả từng tiêu chí riêng nên tối ưu cho phản hồi chẩn đoán và sửa bài; Rubric tổng thể phù hợp chấm nhanh một mức chung.
  - **c) Đúng** *(VDC)*: Mô tả cụ thể bằng hành vi và minh chứng rõ trong bài viết giúp hai giáo viên khác nhau đọc cùng một bài đều cho kết quả gần nhau (3.1.6.3 Bước 3).
  - **d) Sai** *(TH)*: Giáo trình (3.1.6.2–3.1.6.3) khuyến nghị công bố Rubric từ khi giao nhiệm vụ để định hướng rõ kì vọng và giúp học sinh tự đánh giá, điều chỉnh sản phẩm.
- **Ghi nhớ cốt lõi:** Rubric chuẩn tránh **phó từ mơ hồ** (*rất/khá/trung bình/yếu*), công bố **ngay từ đầu** và chọn **Rubric phân tích** khi mục tiêu là chẩn đoán, phản hồi sửa bài.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.6.1–3.1.6.4
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-40]` — `COMM005-VDC-TF-040`
- **Mã câu:** `[VDC-40]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.4.2, 3.1.5.2, 3.1.6.2`)
- **Nội dung câu hỏi:**
  > Trong dự án **Thiết kế bài trình chiếu đa phương tiện** (Tin học 9), giáo viên cần đo ba yêu cầu khác bản chất: *(1)* Xác nhận tệp bài nộp có đủ 5 thao tác kĩ thuật bắt buộc (có chèn ảnh, biểu đồ, liên kết, hiệu ứng chuyển trang, lưu đúng định dạng); *(2)* Ghi nhanh mức độ thường xuyên tham gia thảo luận nhóm của từng em (Chưa bao giờ → Luôn luôn); *(3)* Đánh giá chiều sâu nội dung thông điệp, bố cục thị giác và sức thuyết phục khi báo cáo.
  >
  > - **Yêu cầu (1):** Kiểm tra sự hiện diện Có/Không của 5 thao tác kĩ thuật bắt buộc trên tệp.
  > - **Yêu cầu (2):** Ghi nhận tần suất tham gia thảo luận nhóm qua nhiều buổi.
  > - **Yêu cầu (3):** Chấm chất lượng phức hợp của sản phẩm đa tiêu chí kèm mô tả chi tiết từng mức độ.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về lựa chọn công cụ tương thích:
  - **a)** Dùng một phiếu Rubric phức tạp 5 tiêu chí × 4 mức cho Yêu cầu (1) là phương án tiết kiệm và phù hợp nhất.
  - **b)** Thang đánh giá tần suất phù hợp nhất cho Yêu cầu (2) vì cần đo mức độ thường xuyên thay vì xác nhận Có/Không.
  - **c)** Rubric là lựa chọn tối ưu cho Yêu cầu (3) vì tích hợp đa tiêu chí chất lượng kèm mô tả căn cứ chấm rõ ràng.
  - **d)** Phối hợp đúng cả ba công cụ trong một dự án giúp cân bằng giữa tính chính xác đo lường và tính khả thi thời gian.
- **Đáp án:** **a) Sai – b) Đúng – c) Đúng – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Yêu cầu (1) chỉ đòi hỏi xác nhận sự hiện diện nhị phân Có/Không của các thao tác kĩ thuật bắt buộc nên bảng kiểm ngắn gọn là công cụ tối ưu và tiết kiệm nhất (3.1.4.2).
  - **b) Đúng** *(VD)*: Theo mục 3.1.5.2–3.1.5.3, thang đánh giá phù hợp đo cường độ hoặc tần suất biểu hiện hành vi liên tục (như mức độ tham gia thảo luận).
  - **c) Đúng** *(VDC)*: Theo mục 3.1.6.1–3.1.6.2, sản phẩm phức hợp có tính mở (thông điệp, bố cục, thuyết phục) đòi hỏi Rubric với các mô tả hành vi phân bậc để chấm nhất quán.
  - **d) Đúng** *(TH)*: Chọn đúng công cụ cho đúng mục đích (nhị phân → bảng kiểm; tần suất → thang đo; chất lượng mở → Rubric) tránh lãng phí công sức và nâng độ giá trị (3.1.4–3.1.6, 1.2.2.7).
- **Ghi nhớ cốt lõi:** Nguyên tắc vàng chọn công cụ: **Có/Không → Bảng kiểm**; **tần suất/cường độ → Thang đánh giá**; **chất lượng phức hợp có tính mở → Rubric**.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.4.2, 3.1.5.2 & 3.1.6.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-41]` — `COMM005-VDC-TF-041`
- **Mã câu:** `[VDC-41]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`lap-ke-hoach`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.2.1`)
- **Nội dung câu hỏi:**
  > Một giáo viên trình bày bảng kế hoạch đánh giá rút gọn cho chủ đề **Bảo tồn đa dạng sinh học** (Sinh học 12, 4 tiết) để tổ chuyên môn góp ý:
  > 
  > | Yêu cầu cần đạt | Phương pháp | Công cụ | Thời điểm |
  > | :--- | :--- | :--- | :--- |
  > | 1. Nêu được các nguyên nhân suy giảm đa dạng sinh học | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 1 |
  > | 2. Phân tích được số liệu thực trạng một khu bảo tồn | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 2 |
  > | 3. Đề xuất kế hoạch hành động bảo tồn phù hợp địa phương | Kiểm tra viết | Câu hỏi TNKQ | Cuối tiết 3 |
  > | 4. Hình thành trách nhiệm bảo vệ thiên nhiên trong sinh hoạt | *(Bỏ trống)* | *(Bỏ trống)* | *(Bỏ trống)* |
  >
  > - **Đặc điểm kế hoạch:** Toàn bộ 3 dòng đầu dùng kiểm tra viết TNKQ vào cuối tiết; dòng 4 phẩm chất bị để trống.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau khi đối chiếu 5 tiêu chí rà soát kế hoạch (mục 3.2.1):
  - **a)** Kế hoạch vi phạm tiêu chí tính bao phủ vì yêu cầu cần đạt về phẩm chất trách nhiệm ở dòng 4 chưa có cách thu thập minh chứng.
  - **b)** Kế hoạch đảm bảo tốt tiêu chí tính giá trị ở dòng 3 nhờ câu hỏi TNKQ chấm khách quan nhanh vào cuối tiết 3.
  - **c)** Kế hoạch đạt tiêu chí tính đa dạng do tổ chức kiểm tra đều đặn ba lần liên tiếp ở ba tiết học khác nhau.
  - **d)** Bổ sung quan sát dài hạn cho dòng 4 và giao dự án nhỏ kèm Rubric cho dòng 3 giúp nâng đồng thời bao phủ, giá trị và đa dạng.
- **Đáp án:** **a) Đúng – b) Sai – c) Sai – d) Đúng**
- **Giải thích & Phân tích bẫy:**
  - **a) Đúng** *(VDC)*: Theo mục 3.2.1, tính bao phủ đòi hỏi mọi yêu cầu cần đạt trọng tâm (kể cả phẩm chất) đều có phương án thu thập minh chứng.
  - **b) Sai** *(VDC)*: Yêu cầu đề xuất kế hoạch hành động phù hợp địa phương đòi hỏi sản phẩm/dự án hoặc câu tự luận mở kèm Rubric; dùng TNKQ đóng không đo đúng năng lực đề xuất giải pháp (3.2.1).
  - **c) Sai** *(TH)*: Ba lần đều lặp lại đúng một phương pháp kiểm tra viết, một công cụ TNKQ và một chủ thể giáo viên chấm thì không bảo đảm tính đa dạng (3.2.1).
  - **d) Đúng** *(VDC)*: Điều chỉnh như vậy vừa lấp khoảng trống phẩm chất (bao phủ), đo đúng năng lực đề xuất giải pháp (giá trị) vừa đa dạng hóa phương pháp và công cụ (3.2.1).
- **Ghi nhớ cốt lõi:** Khi rà soát **bảng kế hoạch đánh giá**, phải kiểm tra đủ **5 tiêu chí**: tính bao phủ, tính giá trị, tính đa dạng, tính khả thi và gắn kết tiến trình dạy học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.2.1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-42]` — `COMM005-VDC-TF-042`
- **Mã câu:** `[VDC-42]` | **Dạng:** `[Đúng/Sai]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.2–1.2.2.3`) & Ch.3 (`3.1.1.3.b2`)
- **Nội dung câu hỏi:**
  > Trong đề kiểm tra 45 phút môn Vật lí lớp 11, tổ chuyên môn soi kĩ hai câu trắc nghiệm nhiều lựa chọn liên tiếp nhau:
  > - **Câu 14:** *"Tính tổng trở Z của đoạn mạch theo các số liệu trên."* (4 lựa chọn đều dài 8–10 kí tự).
  > - **Câu 15:** *"Từ giá trị Z vừa tìm được ở Câu 14, phát biểu nào sau đây không đúng về dòng điện trong mạch?"* (Trong đó phương án B dài 38 từ giải thích tỉ mỉ các điều kiện cộng hưởng, còn ba phương án nhiễu A, C, D chỉ dài 7–10 từ cụt ngủn.)
  >
  > - **Liên kết câu:** Dữ kiện đầu vào của Câu 15 phụ thuộc trực tiếp vào đáp án số vừa tính ở Câu 14.
  > - **Hình thức Câu 15:** Chứa từ phủ định "không" viết thường bình thường; phương án B dài gấp 4 lần các phương án nhiễu.
  >
  > Xác định tính Đúng hoặc Sai của các nhận định sau về lỗi kĩ thuật và hệ quả đo lường:
  - **a)** Liên kết Câu 15 với kết quả Câu 14 giúp tăng độ logic liền mạch và đảm bảo đo lường độc lập từng yêu cầu cần đạt.
  - **b)** Từ "không" viết thường ở Câu 15 làm tăng rủi ro học sinh đọc sót và chọn ngược ý dù hiểu đúng kiến thức Vật lí.
  - **c)** Phương án B dài và giải thích chi tiết hơn ba phương án kia là ưu điểm giúp đảm bảo tính rõ ràng và khách quan.
  - **d)** Với câu hỏi phủ định như Câu 15, nên bổ sung thêm phương án "Tất cả các đáp án trên đều đúng" để tăng độ khó.
- **Đáp án:** **a) Sai – b) Đúng – c) Sai – d) Sai**
- **Giải thích & Phân tích bẫy:**
  - **a) Sai** *(VDC)*: Theo mục 3.1.1.3.b2, cần tránh câu hỏi phụ thuộc dây chuyền vì làm sai Câu 14 kéo theo mất điểm oan ở Câu 15, làm méo khả năng đo độc lập năng lực ở Câu 15.
  - **b) Đúng** *(VDC)*: Theo mục 3.1.1.3.b2, nên hạn chế câu phủ định; nếu bắt buộc phải dùng thì cần in đậm hoặc viết nổi bật từ phủ định để tránh đo nhầm sự sơ suất khi đọc đề (1.2.2.2).
  - **c) Sai** *(TH)*: Chênh lệch độ dài quá lớn (38 từ so với 7–10 từ) là manh mối ngoài kiến thức dễ làm lộ đáp án đúng cho học sinh có mẹo đoán đề, vi phạm tính khách quan và công bằng (3.1.1.3.b2, 1.2.2.2–1.2.2.3).
  - **d) Sai** *(VD)*: Giáo trình (3.1.1.3.b2) khuyến cáo tránh dùng phương án "Tất cả đều đúng/sai", đặc biệt dễ tạo mâu thuẫn logic khi kết hợp với câu hỏi có từ phủ định.
- **Ghi nhớ cốt lõi:** Khi biên soạn **TNKQ nhiều lựa chọn** cần: tránh **câu hỏi liên hoàn dây chuyền**, **in đậm từ phủ định**, cân bằng **độ dài các phương án** và không dùng *"Tất cả đều đúng/sai"*.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.2–1.2.2.3 & Chương 3, mục 3.1.1.3.b2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-43]` — `COMM005-C1-MCQ-101`
- **Mã câu:** `[VDC-43]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`nguyen-tac`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.1–1.2.2.2, 1.3.3` VD1) & Ch.3 (`3.1.3.2`)
- **Nội dung câu hỏi:**
  > Trong môn Khoa học tự nhiên lớp 9, mục tiêu đánh giá là *"Lắp đặt đúng mạch điện đơn giản, mắc đúng ampe kế và đọc chính xác giá trị cường độ dòng điện"*. Giáo viên thiết kế bài kiểm tra gồm 30 câu trắc nghiệm nhiều lựa chọn hỏi về sơ đồ lí thuyết và quy tắc mắc ampe kế. Khi hai giáo viên chấm độc lập cùng bộ bài, điểm số trùng khớp 100%; nhưng khi cho 20 học sinh đạt điểm cao nhất vào phòng thí nghiệm thao tác thật, hơn một nửa không lắp đúng mạch hoặc đọc sai vạch chia.
  >
  > **Chẩn đoán đo lường chính xác nhất về công cụ kiểm tra trên là gì?**
  - **A.** Độ tin cậy và độ giá trị đều ở mức thấp do đề bài chưa bao quát đủ câu hỏi nâng cao về định luật Ohm.
  - **B.** Độ tin cậy chấm điểm cao nhưng độ giá trị thấp vì công cụ đo lí thuyết thay vì kĩ năng thao tác mạch.
  - **C.** Độ giá trị cao nhưng độ tin cậy thấp vì kết quả thực hành trong phòng thí nghiệm dễ chịu yếu tố ngẫu nhiên.
  - **D.** Cả độ tin cậy lẫn độ giá trị đều đạt mức cao, sự lệch kết quả phát sinh từ tâm lí lo lắng khi làm thí nghiệm.
- **Đáp án:** **B**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Tăng thêm câu hỏi lí thuyết vẫn không sửa được sai lệch đối tượng đo và bài vốn có độ tin cậy chấm rất cao.
  - **B:** Đúng: Hai lần chấm trùng khớp 100% cho thấy độ tin cậy chấm điểm cao, nhưng công cụ đo sai đối tượng mục tiêu (lí thuyết thay vì thao tác) nên độ giá trị thấp.
  - **C:** Sai: Đảo ngược bản chất hai khái niệm độ giá trị và độ tin cậy.
  - **D:** Sai: Hơn nửa nhóm điểm cao nhất sai thao tác thực tế là minh chứng rõ về độ lệch giữa công cụ viết và mục tiêu thực hành.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.1–1.2.2.2, 1.3.3 & Chương 3, mục 3.1.3.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-44]` — `COMM005-C1-MCQ-102`
- **Mã câu:** `[VDC-44]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`triet-li-xu-huong`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.4.1` Hình 1.4, `1.4.2.6–1.4.2.7`)
- **Nội dung câu hỏi:**
  > Cuối học kì I, bốn tổ chuyên môn tại một trường THPT báo cáo tỉ trọng thời lượng thực tế dành cho ba triết lí đánh giá trong kế hoạch của tổ:
  > 
  > | Tổ chuyên môn | Đánh giá kết quả học tập | Đánh giá vì học tập | Đánh giá như là hoạt động học tập |
  > | :--- | :---: | :---: | :---: |
  > | Tổ 1 | 65% | 25% | 10% |
  > | Tổ 2 | 30% | 60% | 10% |
  > | Tổ 3 | 10% | 30% | 60% |
  > | Tổ 4 | 0% | 20% | 80% |
  >
  > **Đối chiếu với mô hình chuyển dịch kim tự tháp ba triết lí đánh giá theo định hướng mới (Hình 1.4), tổ chuyên môn nào phân bổ hợp lí nhất?**
  - **A.** Phương án của Tổ 1 phù hợp vì giữ trọng tâm xác nhận chuẩn đầu ra nhà trường cho công tác kiểm định chất lượng.
  - **B.** Cách chia của Tổ 2 phù hợp vì đặt đánh giá vì học tập làm đáy lớn nhất, nhấn mạnh vai trò phản hồi của giáo viên.
  - **C.** Tỉ trọng ở Tổ 4 phù hợp vì ưu tiên tối đa tự đánh giá học sinh và giảm áp lực từ các kì kiểm tra định kì cuối kì.
  - **D.** Cơ cấu của Tổ 3 phù hợp vì lấy đánh giá như là hoạt động học tập làm nền, thu gọn và vẫn giữ đánh giá kết quả ở đỉnh.
- **Đáp án:** **D**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Tổ 1 phản ánh mô hình truyền thống, đặt nặng đánh giá kết quả học tập ở đáy kim tự tháp.
  - **B:** Sai: Tổ 2 nhầm tầng giữa (đánh giá vì học tập) thành nền tảng lớn nhất thay vì đánh giá như là hoạt động học tập.
  - **C:** Sai: Tổ 4 cắt bỏ đánh giá kết quả học tập (0%), đi ngược yêu cầu duy trì chức năng xác nhận và giải trình.
  - **D:** Đúng: Tổ 3 khớp cấu trúc mô hình mới ở Hình 1.4 với nền tảng tự giám sát/tự điều chỉnh rộng nhất, tầng giữa vì học tập và đỉnh thu gọn đánh giá kết quả.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.4.1 (Hình 1.4) & 1.4.2.6–1.4.2.7
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-45]` — `COMM005-C1-MCQ-103`
- **Mã câu:** `[VDC-45]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`loai-hinh`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.5.a–b, 1.2.2.1, 1.2.2.9`)
- **Nội dung câu hỏi:**
  > Trong đợt kiểm tra giữa kì, hai giáo viên áp dụng *đánh giá nhóm chính thức* (4 học sinh/nhóm) để tiết kiệm thời gian: giáo viên Tiếng Anh lớp 6 giao cả nhóm đọc đồng thanh một đoạn hội thoại để chấm *kĩ năng phát âm và ngữ điệu*; giáo viên KHTN lớp 6 giao cả nhóm dùng chung một kính hiển vi để chấm *kĩ năng thao tác điều chỉnh tiêu bản*.
  >
  > **Chẩn đoán nào chính xác nhất về phạm vi phù hợp của đánh giá nhóm trong hai trường hợp trên?**
  - **A.** Cả hai mục tiêu đều đòi hỏi thao tác cá nhân nên đánh giá nhóm không phù hợp đo năng lực từng học sinh.
  - **B.** Đánh giá nhóm hợp lí cho Tiếng Anh nhưng kém phù hợp cho KHTN do giới hạn số lượng kính hiển vi dùng chung.
  - **C.** Cả hai trường hợp đều hợp lí khi dùng đánh giá nhóm nếu giáo viên bổ sung thêm biên bản họp và góp ý chéo.
  - **D.** Đánh giá nhóm hợp lí cho KHTN nhưng kém phù hợp cho Tiếng Anh vì phát âm đòi hỏi tương tác một kèm một.
- **Đáp án:** **A**
- **Giải thích & Phân tích bẫy:**
  - **A:** Đúng: Cả phát âm lẫn thao tác thực hành thiết bị đều là nội dung mà mục 1.2.1.5.b xác định không phù hợp đánh giá nhóm.
  - **B:** Sai: Đọc đồng thanh che giấu lỗi phát âm cá nhân nên không phù hợp đánh giá nhóm.
  - **C:** Sai: Biên bản họp hay góp ý chéo không thay thế được minh chứng phát âm và thao tác kính hiển vi của từng em.
  - **D:** Sai: Thực hành trực tiếp với thiết bị, dụng cụ cũng nằm ngoài phạm vi phù hợp của đánh giá nhóm chung.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.5.a–b, 1.2.2.1 & 1.2.2.9
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-46]` — `COMM005-C1-MCQ-104`
- **Mã câu:** `[VDC-46]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`quy-trinh-8-buoc`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.3.2, 1.3.7`)
- **Nội dung câu hỏi:**
  > Trong chủ đề *Văn minh Hy Lạp – La Mã cổ đại* (Lịch sử 10), giáo viên viết mục tiêu đánh giá: *"Học sinh nắm vững và hiểu sâu thành tựu văn minh cổ đại"*. Sau khi chấm bài luận, giáo viên ghi nhận xét vào bài của em T: *"Bài viết sơ sài, em cần cố gắng tìm hiểu thêm ở nhà để tiến bộ hơn."*
  >
  > **Cặp hạn chế cốt lõi cần khắc phục ở Bước 2 và Bước 7 của quy trình đánh giá 8 bước là gì?**
  - **A.** Cách viết mục tiêu quá dài gây quá tải, còn lời phản hồi thiếu điểm số để học sinh biết vị trí xếp hạng lớp.
  - **B.** Nội dung mục tiêu đặt sai thời điểm thực hiện, còn lời phản hồi dùng ngôn từ trực diện gây áp lực cho người học.
  - **C.** Mục tiêu thiếu tính đo lường theo khung SMART, còn lời phản hồi thiếu chỉ dẫn cụ thể hướng vào nhiệm vụ học tập.
  - **D.** Phạm vi mục tiêu nhầm sang đánh giá diện rộng, còn lời phản hồi chưa chuyển thẳng thông tin cho cha mẹ học sinh.
- **Đáp án:** **C**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Mục tiêu không hề dài và phản hồi hướng nhiệm vụ không cần gắn xếp hạng lớp học.
  - **B:** Sai: Lỗi chính là tính mơ hồ thiếu đo lường chứ không phải đặt sai thời điểm hay quá trực diện.
  - **C:** Đúng: "Nắm vững, hiểu sâu" vi phạm SMART (thiếu hành vi đo lường), còn "cần cố gắng thêm" thiếu chỉ dẫn cụ thể để học sinh tự sửa nhiệm vụ.
  - **D:** Sai: Đây là đánh giá trên lớp học và khuyết thiếu cốt lõi nằm ở nội dung hướng dẫn sửa bài.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.3.2 & 1.3.7
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-47]` — `COMM005-C1-MCQ-105`
- **Mã câu:** `[VDC-47]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`nang-luc-pham-chat`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.5.3.2`)
- **Nội dung câu hỏi:**
  > Trong môn Giáo dục kinh tế và pháp luật lớp 11, giáo viên giao nhiệm vụ theo mô hình **GRASPS**: *"Em đóng vai tư vấn viên tài chính cá nhân, lập bảng kế hoạch chi tiêu 1 tháng trong bối cảnh giá sinh hoạt tăng 10% tại gia đình mình và nộp dưới dạng bản báo cáo 2 trang."* Học sinh sau khi làm bài phản ánh không rõ phải thuyết phục ai và dựa vào chuẩn nào để biết kế hoạch tốt.
  >
  > **Đối chiếu cấu trúc mô hình GRASPS, hai thành tố nào đang bị bỏ sót khiến nhiệm vụ giảm tính xác thực và khả năng tự điều chỉnh?**
  - **A.** Vai trò (Role) và Sản phẩm (Product), khiến học sinh không xác định được tư cách làm việc và định dạng cần nộp.
  - **B.** Đối tượng khán giả (Audience) và Tiêu chuẩn đánh giá (Standards), khiến sản phẩm thiếu định hướng người đọc và mốc chuẩn.
  - **C.** Mục tiêu (Goal) và Bối cảnh (Situation), khiến nhiệm vụ trở nên thiếu ý nghĩa thực tế trong đời sống gia đình.
  - **D.** Vai trò (Role) và Bối cảnh (Situation), khiến học sinh nhầm nhiệm vụ dự án với bài tập tính toán thuần túy trên lớp.
- **Đáp án:** **B**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Đề đã ghi rõ vai trò (tư vấn viên) và sản phẩm (bản báo cáo 2 trang).
  - **B:** Đúng: Đề thiếu đối tượng khán giả để xác định giọng điệu/cách thuyết phục và thiếu tiêu chuẩn đánh giá để học sinh tự đối chiếu chất lượng.
  - **C:** Sai: Mục tiêu và bối cảnh giá sinh hoạt tăng 10% đã xuất hiện rõ trong đề.
  - **D:** Sai: Cả vai trò lẫn bối cảnh đều đã được nêu tường minh.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.5.3.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-48]` — `COMM005-C1-MCQ-106`
- **Mã câu:** `[VDC-48]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong1` (`vai-tro-chuc-nang`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.1.3.1–1.1.3.4`)
- **Nội dung câu hỏi:**
  > Cùng thu được bảng điểm bài kiểm tra 30 phút về *Nguyên hàm – Tích phân* (Toán 12), giáo viên X phân loại các dạng sai để thiết kế lại ví dụ giảng ở tiết luyện tập cho nhóm đạt dưới 6 điểm; trong khi hội đồng xét cấp học bổng của trường dùng chính bảng điểm đó để chọn 5 học sinh điểm cao nhất lớp.
  >
  > **Nhận định nào giải thích đúng nhất bản chất chức năng đánh giá trong hai cách sử dụng cùng một dữ liệu trên?**
  - **A.** Hai cách dùng đều thực hiện chức năng xác nhận kết quả vì cùng dựa trên dữ liệu định lượng của một bài kiểm tra viết.
  - **B.** Giáo viên X thực hiện chức năng giải trình nội bộ, còn hội đồng học bổng thực hiện chức năng chẩn đoán năng lực nổi trội.
  - **C.** Giáo viên X đã sử dụng sai công cụ vì dữ liệu dùng xét học bổng không phù hợp cho mục đích điều chỉnh dạy học trên lớp.
  - **D.** Chức năng đánh giá được định hình bởi mục đích sử dụng kết quả nên cùng bộ điểm có thể phục vụ điều chỉnh hoặc xác nhận.
- **Đáp án:** **D**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Đánh giá không được định nghĩa theo định dạng công cụ mà theo mục đích sử dụng kết quả.
  - **B:** Sai: Đảo ngược và gán sai chức năng giữa giải trình, chẩn đoán và điều chỉnh/xác nhận.
  - **C:** Sai: Dữ liệu kiểm tra vẫn có thể phân tích lỗi sai để điều chỉnh dạy học kịp thời.
  - **D:** Đúng: Cùng một bảng điểm nhưng mục đích khai thác khác nhau tạo ra các chức năng đánh giá khác nhau.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.1.3.1–1.1.3.4
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-49]` — `COMM005-C2-MCQ-101`
- **Mã câu:** `[VDC-49]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.1.1.6, 2.1.2.6, 2.2.5.1`) & Ch.3 (`3.1.1.2.b`)
- **Nội dung câu hỏi:**
  > Trong chủ đề *Dân cư và nguồn lao động* (Địa lí 10), tổ chuyên môn tổ chức: *(1)* kiểm tra viết 15 phút bằng trắc nghiệm và tự luận; *(2)* quan sát thảo luận nhóm bằng bảng kiểm; *(3)* dùng thang đánh giá ghi nhận mức tham gia ở cả hai hoạt động trên; *(4)* kiểm tra cuối kì bằng tự luận mở. Bốn sinh viên rút ra bốn nhận định:
  > - SV 1: Trắc nghiệm và tự luận là hai phương pháp ngang hàng với quan sát.
  > - SV 2: Kiểm tra viết, quan sát, hỏi – đáp, sản phẩm và hồ sơ thuộc nhóm phương pháp thu thập minh chứng.
  > - SV 3: Thang đánh giá và bảng kiểm là các công cụ bổ trợ linh hoạt cho nhiều phương pháp khác nhau.
  > - SV 4: Đánh giá thường xuyên và định kì phân biệt bởi việc dùng trắc nghiệm hay tự luận mở.
  >
  > **Cặp nhận định nào chính xác nhất theo hệ thống thuật ngữ của giáo trình?**
  - **A.** Cặp 2 và 3 phân loại đúng bản chất giữa nhóm phương pháp thu thập minh chứng và các công cụ hỗ trợ.
  - **B.** Hai ý 1 và 2 đều liệt kê đầy đủ các cách thức tổ chức kiểm tra ngang hàng nhau trong dạy học trên lớp.
  - **C.** Ý 2 và 4 phù hợp vì đánh giá định kì gắn với tự luận dài còn thường xuyên gắn với câu trắc nghiệm.
  - **D.** Tổ hợp 3 và 4 đúng vì mỗi hình thức đánh giá quy định cố định một nhóm công cụ tương ứng riêng biệt.
- **Đáp án:** **A**
- **Giải thích & Phân tích bẫy:**
  - **A:** Đúng: SV 2 gọi đúng 5 phương pháp thu thập minh chứng; SV 3 hiểu đúng tính linh hoạt nhiều – nhiều của công cụ.
  - **B:** Sai: SV 1 sai vì trắc nghiệm khách quan và tự luận là dạng câu hỏi/đề nằm bên trong phương pháp kiểm tra viết.
  - **C:** Sai: SV 4 sai vì đánh giá thường xuyên và định kì phân biệt theo mục đích, thời điểm và định hướng dùng kết quả (Bảng 2.1).
  - **D:** Sai: Đánh giá định kì vẫn dùng linh hoạt trắc nghiệm, sản phẩm hoặc hồ sơ học tập (2.1.2.6).
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.1.1.6, 2.1.2.6, 2.2.5.1 & Chương 3, mục 3.1.1.2.b
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-50]` — `COMM005-C2-MCQ-102`
- **Mã câu:** `[VDC-50]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`hinh-thuc-dgtx-dgdk`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.4.1.2`), Ch.2 (`2.1.1.1–2.1.1.2, 2.1.3.2`) & Ch.3 (`3.1.3.6`)
- **Nội dung câu hỏi:**
  > Trong môn Toán lớp 8, giáo viên P mỗi tuần cho làm một bài kiểm tra viết 15 phút, chấm điểm ghi vào sổ rồi chuyển bài mới mà không chữa lỗi hay điều chỉnh bài giảng. Ngược lại, sau bài kiểm tra định kì giữa kì I, giáo viên Q thống kê từng dạng lỗi sai, gặp riêng nhóm học sinh hổng kiến thức để hướng dẫn tự sửa và điều chỉnh tiến độ các tuần sau.
  >
  > **Nhận định nào phản ánh đúng nhất bản chất của hai cách làm trên?**
  - **A.** Giáo viên P làm đúng đánh giá quá trình nhờ tần suất hàng tuần, còn giáo viên Q dùng sai chức năng đánh giá định kì.
  - **B.** Cả hai cách làm đều đúng chức năng xác nhận kết quả nhưng cùng thiếu phản hồi hai chiều ở khâu tổ chức lớp học.
  - **C.** Cả hai giáo viên đều bảo đảm đầy đủ đánh giá vì học tập nhờ dùng dữ liệu bài kiểm tra viết có điểm số để quản lí.
  - **D.** Giáo viên P đang tạo các bài tổng kết nhỏ lặp lại, còn giáo viên Q khai thác đề định kì theo tinh thần vì sự tiến bộ.
- **Đáp án:** **D**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Hiểu hình thức rằng cứ kiểm tra hàng tuần là đánh giá quá trình và tách cứng định kì khỏi điều chỉnh dạy học.
  - **B:** Sai: Giáo viên Q có thống kê lỗi, gặp riêng hướng dẫn tự sửa và điều chỉnh tiến độ nên phản hồi hai chiều rõ nét.
  - **C:** Sai: Điểm số kiểm tra viết không tự tạo nên đánh giá vì học tập nếu thiếu phản hồi và điều chỉnh dạy học.
  - **D:** Đúng: Phân biệt trúng bản chất dựa trên cách sử dụng kết quả phản hồi thay vì tên gọi hay tần suất bài kiểm tra.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.4.1.2; Chương 2, mục 2.1.1.1–2.1.1.2, 2.1.3.2 & Chương 3, mục 3.1.3.6
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-51]` — `COMM005-C2-MCQ-103`
- **Mã câu:** `[VDC-51]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`pp-quan-sat`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.2.3–2.2.2.5`)
- **Nội dung câu hỏi:**
  > Trong giờ giải lao sau buổi sinh hoạt Hoạt động trải nghiệm lớp 9, giáo viên tình cờ chứng kiến một học sinh vốn ít phát biểu đã chủ động đứng ra hòa giải mâu thuẫn giữa hai nhóm bạn cùng lớp bằng cách lắng nghe cả hai phía và đề xuất phân công lại lịch trực nhật công bằng.
  >
  > **Phương án ghi nhận và khai thác minh chứng nào đúng nhất bản chất phương pháp quan sát để đánh giá năng lực giải quyết mâu thuẫn của em?**
  - **A.** Cộng thêm trực tiếp 1 điểm vào bài kiểm tra viết gần nhất để khích lệ hành vi tích cực ngoài giờ sinh hoạt.
  - **B.** Xếp vào hồ sơ quan sát định trước và kết luận em đã đạt mức cao nhất ở năng lực giao tiếp suốt cả học kì.
  - **C.** Ghi lại sự kiện khách quan kèm bối cảnh vào sổ theo dõi để làm một minh chứng phối hợp theo dõi dài hạn.
  - **D.** Yêu cầu học sinh viết lại lời tường thuật cảm nhận cá nhân và thay thế dữ kiện giáo viên quan sát trực tiếp.
- **Đáp án:** **C**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Cộng thẳng vào điểm bài kiểm tra viết làm sai lệch tính giá trị mục tiêu đo của bài viết.
  - **B:** Sai: Hành vi phát sinh tự nhiên thuộc quan sát không định trước và một lần đơn lẻ chưa đủ kết luận cả học kì.
  - **C:** Đúng: Ghi chép sự kiện khách quan kèm bối cảnh để tích lũy minh chứng dài hạn đúng chuẩn quan sát không định trước.
  - **D:** Sai: Lời tự tường thuật mang tính bổ trợ, không thay thế minh chứng hành vi quan sát trực tiếp.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.2.3–2.2.2.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-52]` — `COMM005-C2-MCQ-104`
- **Mã câu:** `[VDC-52]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`pp-hoi-dap-viet`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.3.3–2.2.3.5`)
- **Nội dung câu hỏi:**
  > Trong tiết học Sinh học lớp 10 sĩ số 44 học sinh, giáo viên chỉ có 8 phút đầu giờ để kiểm tra xem cả lớp đã hiểu đúng cơ chế vận chuyển thụ động qua màng tế bào hay chưa trước khi sang phần vận chuyển chủ động.
  >
  > **Cách tổ chức hỏi – đáp nào khắc phục tối ưu nhất hạn chế kinh điển của phương pháp này trong giới hạn 8 phút?**
  - **A.** Gọi lần lượt 3 học sinh đứng dậy trả lời câu hỏi dài rồi tổng kết dựa trên tỉ lệ câu trả lời đúng của 3 em.
  - **B.** Kết hợp câu hỏi tình huống ngắn với thẻ lựa chọn đồng loạt cả lớp rồi hỏi gợi mở nhanh một vài trường hợp sai.
  - **C.** Bỏ qua khâu kiểm tra đầu giờ và chuyển toàn bộ 8 phút sang đọc lại định nghĩa trong sách giáo khoa cho nhớ.
  - **D.** Thu mỗi học sinh một bài tự luận dài nửa trang rồi hẹn sang tuần sau trả nhận xét sau khi học xong bài mới.
- **Đáp án:** **B**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Mẫu 3 học sinh trên lớp 44 em không đại diện cho mức hiểu của toàn lớp (thiên lệch mẫu).
  - **B:** Đúng: Vừa bao phủ nhanh 100% lớp trong 8 phút vừa giữ chiều sâu chẩn đoán nhờ hỏi gợi mở trường hợp sai.
  - **C:** Sai: Bỏ kiểm tra kiến thức nền khiến giáo viên mù thông tin, không điều chỉnh kịp bài mới.
  - **D:** Sai: Phản hồi trễ sang tuần sau không kịp tháo gỡ ngộ nhận trước khi dạy vận chuyển chủ động.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.3.3–2.2.3.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-53]` — `COMM005-C2-MCQ-105`
- **Mã câu:** `[VDC-53]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`pp-san-pham-ho-so`)
- **Mạch kiến thức kết nối:** Ch.2 (`2.2.5.3`) & Ch.3 (`3.1.7.4`)
- **Nội dung câu hỏi:**
  > Hai giáo viên lớp 9 có hai nhu cầu đánh giá khác nhau: Giáo viên A muốn giúp học sinh thấy rõ sự thay đổi kĩ năng viết thư tiếng Anh qua các bản nháp sửa dần trong 2 tháng; Giáo viên B (giáo viên chủ nhiệm) muốn học sinh tổng hợp kết quả nhiều môn học để tự nhận diện môn mạnh, môn yếu và đặt kế hoạch cải thiện.
  >
  > **Cặp dạng hồ sơ học tập nào tương ứng chính xác nhất với nhu cầu của Giáo viên A và Giáo viên B?**
  - **A.** Hồ sơ thành tích cho Giáo viên A và hồ sơ quá trình cho Giáo viên B.
  - **B.** Cặp hồ sơ quá trình cho Giáo viên A và hồ sơ tiến bộ cho Giáo viên B.
  - **C.** Với Giáo viên A là hồ sơ tiến bộ, còn Giáo viên B dùng hồ sơ mục tiêu.
  - **D.** Dùng hồ sơ mục tiêu cho Giáo viên A và hồ sơ thành tích cho Giáo viên B.
- **Đáp án:** **C**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Hồ sơ thành tích lưu các sản phẩm xuất sắc nhất chứ không chuyên chuỗi bản nháp sửa dần của một kĩ năng.
  - **B:** Sai: Hoán đổi bản chất và mục đích trọng tâm giữa hồ sơ quá trình và hồ sơ tiến bộ.
  - **C:** Đúng: Khớp chính xác định nghĩa của hồ sơ tiến bộ (theo dõi sự cải thiện một kĩ năng qua thời gian) và hồ sơ mục tiêu (đối chiếu nhiều môn học lập kế hoạch).
  - **D:** Sai: Đảo ngược hồ sơ mục tiêu và không đúng mục tiêu của hồ sơ thành tích.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2, mục 2.2.5.3 & Chương 3, mục 3.1.7.4
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-54]` — `COMM005-C2-MCQ-106`
- **Mã câu:** `[VDC-54]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong2` (`hinh-thuc-dgtx-dgdk`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.1.5.b`) & Ch.2 (`2.2.4.4–2.2.4.5`)
- **Nội dung câu hỏi:**
  > Trong dự án *Mô hình cầu chịu lực* (Công nghệ 11), nhóm X nộp sản phẩm rất vững chắc và đạt điểm cao ở tiêu chí kĩ thuật. Tuy nhiên, qua sổ quan sát và vấn đáp nhanh khi báo cáo, giáo viên phát hiện 2 thành viên gần như không nắm được nguyên lí phân bố lực và không tham gia khâu lắp ráp.
  >
  > **Cách xử lí đánh giá nào bảo đảm tốt nhất tính công bằng, độ giá trị và rèn luyện năng lực hợp tác?**
  - **A.** Tách điểm sản phẩm chung khỏi điểm đóng góp, vấn đáp cá nhân để ghi nhận đúng năng lực thực của từng em.
  - **B.** Giữ nguyên điểm cao cho cả bốn em để tránh gây mất đoàn kết nội bộ và tôn trọng kết quả chung của nhóm.
  - **C.** Hạ đồng loạt điểm sản phẩm của cả nhóm xuống mức trung bình nhằm nhắc nhở về trách nhiệm quản lí thành viên.
  - **D.** Hủy kết quả mô hình cầu của cả nhóm và buộc hai em làm chính phải chế tạo lại sản phẩm khác để kiểm chứng.
- **Đáp án:** **A**
- **Giải thích & Phân tích bẫy:**
  - **A:** Đúng: Phân tách điểm sản phẩm chung và minh chứng cá nhân (đóng góp, hiểu nguyên lí) bảo vệ công bằng và độ giá trị.
  - **B:** Sai: Cào bằng điểm cao cho cả nhóm nuôi dưỡng tình trạng dựa dẫm và làm sai lệch hồ sơ năng lực cá nhân.
  - **C:** Sai: Hạ điểm oan hai thành viên tích cực vi phạm nghiêm trọng nguyên tắc công bằng (1.2.2.3).
  - **D:** Sai: Trừng phạt cả nhóm và buộc em làm tốt làm lại làm mất động lực học tập.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.1.5.b & Chương 2, mục 2.2.4.4–2.2.4.5
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-55]` — `COMM005-C3-MCQ-101`
- **Mã câu:** `[VDC-55]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.2`) & Ch.3 (`3.1.1.3.b2`)
- **Nội dung câu hỏi:**
  > Một giáo viên biên soạn câu hỏi trắc nghiệm Địa lí lớp 11: *"Nguyên nhân chủ yếu nào dẫn đến tính mùa trong sản xuất nông nghiệp ở nước ta?"*
  > - A. Do khí hậu phân hóa rõ rệt theo mùa mưa – khô hoặc nóng – lạnh.
  > - B. Do sự thay đổi có tính chu kì theo mùa của nhiệt độ và lượng mưa.
  > - C. Do địa hình đồi núi chiếm ba phần tư diện tích lãnh thổ cả nước.
  > - D. Do mạng lưới sông ngòi dày đặc chảy theo hai hướng chính.
  >
  > **Xét nghiêm ngặt nguyên tắc kĩ thuật biên soạn trong giáo trình, cặp lỗi ẩn trong câu hỏi trên là gì?**
  - **A.** Phần dẫn có hàm ý phủ định kép làm rối tư duy và số lượng phương án chưa tuân thủ quy định thống nhất.
  - **B.** Phương án A có độ dài vượt trội lộ đáp án đúng và các phương án nhiễu chứa từ khóa bao hàm cố định.
  - **C.** Xuất hiện hai phương án đồng nghĩa làm mất một đáp án đúng rõ ràng và lặp cụm mở đầu ở cả bốn lựa chọn.
  - **D.** Phần dẫn trích nguyên văn sách giáo khoa cũ và phần lựa chọn chứa cặp mệnh đề trái nghĩa khá lộ liễu.
- **Đáp án:** **C**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Phần dẫn là câu khẳng định và đề dùng 4 phương án thông dụng.
  - **B:** Sai: Bốn phương án có độ dài tương đương và không chứa từ ngữ bao hàm cố định.
  - **C:** Đúng: Chỉ chính xác hai lỗi kĩ thuật ẩn là đồng nghĩa A–B và lặp từ mở đầu "Do" ở cả 4 lựa chọn.
  - **D:** Sai: Không có cặp mệnh đề trái nghĩa lộ liễu trong bốn phương án.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.2 & Chương 3, mục 3.1.1.3.b2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-56]` — `COMM005-C3-MCQ-102`
- **Mã câu:** `[VDC-56]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`cau-hoi-ktdg`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.1.3.b2`)
- **Nội dung câu hỏi:**
  > Trong đề ôn tập Lịch sử lớp 10, câu hỏi dạng ghép đôi đặt cột A gồm đúng 4 sự kiện (1–4) và cột B gồm đúng 4 mốc thời gian tương ứng vừa khít (a–d), trong đó mỗi sự kiện ghép đúng một mốc thời gian.
  >
  > **Hạn chế đo lường chính của cách thiết kế này và giải pháp kĩ thuật khắc phục chuẩn trong giáo trình là gì?**
  - **A.** Câu hỏi thiếu ngữ cảnh dài; cần thay các mốc thời gian ở cột B bằng bốn đoạn văn giải thích nguyên nhân.
  - **B.** Học sinh có thể suy loại trừ cặp cuối mà không cần nhớ; cần tăng số phương án cột B lên nhiều hơn cột A.
  - **C.** Bốn cặp làm đề quá tải trí nhớ; cần rút cả hai cột xuống còn hai mục tương ứng để học sinh dễ hoàn thành.
  - **D.** Đề tạo khả năng đoán mò quá cao; cần bổ sung thêm tùy chọn ghép "Cả bốn phương án trên" vào cuối cột B.
- **Đáp án:** **B**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Ghép đôi vốn ưu tiên ngắn gọn, đồng nhất; thay bằng đoạn văn dài làm tăng gánh nặng đọc và mất tính cân đối.
  - **B:** Đúng: Chỉ rõ hiệu ứng suy loại trừ ở cặp cuối và đúng kĩ thuật tăng số lựa chọn cột B nhiều hơn cột A.
  - **C:** Sai: Rút còn 2–2 lại càng dễ đoán đúng/loại trừ tới 50–100%.
  - **D:** Sai: Không dùng tùy chọn bao hàm kiểu "Tất cả đều đúng/Cả bốn phương án" trong câu ghép đôi hay TNKQ (3.1.1.3.b2).
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3.b2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-57]` — `COMM005-C3-MCQ-103`
- **Mã câu:** `[VDC-57]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.4.2, 3.1.5.2, 3.1.6.2`)
- **Nội dung câu hỏi:**
  > Trong tiết thực hành Hóa học lớp 10 (*Pha chế dung dịch theo nồng độ mol*), giáo viên cần kiểm tra nhanh từng học sinh có thực hiện đủ 8 thao tác an toàn bắt buộc hay không (đeo kính bảo hộ, kiểm tra nhãn lọ, dùng phễu đúng cách, rửa ống hút...) trước khi cho phép tiến hành thí nghiệm.
  >
  > **Công cụ nào tối ưu nhất để đáp ứng đúng mục tiêu sàng lọc an toàn trong tình huống trên?**
  - **A.** Phiếu đánh giá theo tiêu chí 4 mức chất lượng nhằm phân biệt sắc thái khéo léo ở từng thao tác an toàn.
  - **B.** Thang đánh giá dạng đồ thị 5 vạch liên tục để đánh dấu mức độ trung gian của từng hành vi mang kính.
  - **C.** Hồ sơ học tập thành tích tổng hợp các hình ảnh thao tác đẹp nhất mà học sinh thực hiện trong cả học kì.
  - **D.** Bảng kiểm ghi nhận Có/Không với 8 thao tác an toàn cụ thể vì mục tiêu là xác nhận đủ hay thiếu hành vi.
- **Đáp án:** **D**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Rubric 4 mức quá cồng kềnh và không cần thiết cho thao tác nhị phân như đeo kính hay kiểm tra nhãn.
  - **B:** Sai: Hành vi an toàn bắt buộc (đeo kính, kiểm tra nhãn) không mang thang liên tục trung gian giữa có và không.
  - **C:** Sai: Hồ sơ thành tích dùng theo dõi dài hạn, không kịp sàng lọc an toàn ngay đầu buổi thực hành.
  - **D:** Đúng: Bảng kiểm Có/Không khớp hoàn toàn bản chất nhị phân của 8 quy tắc an toàn và đảm bảo tính khả thi.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.4.2, 3.1.5.2 & 3.1.6.2
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-58]` — `COMM005-C3-MCQ-104`
- **Mã câu:** `[VDC-58]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`bai-tap-de-kt`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.3.5` B3.2)
- **Nội dung câu hỏi:**
  > Hai giáo viên Toán lớp 10 dùng chung một bảng **ma trận đề** (cùng ghi: *Hàm số — 3 câu Mức Hiểu, 2 câu Mức Vận dụng*), nhưng không lập **bản đặc tả đề kiểm tra** đi kèm. Khi đối chiếu đề hoàn chỉnh, một đề toàn câu giải phương trình tìm tọa độ giao điểm quen thuộc, còn đề kia toàn câu lập luận tối ưu lợi nhuận thực tế.
  >
  > **Nguyên nhân cốt lõi nào theo giáo trình giải thích sự chênh lệch này dù cả hai dùng chung một ma trận?**
  - **A.** Ma trận mới chỉ phân bổ số câu và tỉ trọng, còn bản đặc tả mới mô tả cụ thể dạng câu và thao tác hành vi cần đo.
  - **B.** Bảng ma trận không kiểm soát được tổng số câu hỏi nên dẫn tới hai giáo viên ra sai cấu trúc đề cuối kì.
  - **C.** Chủ đề Hàm số có nhiều công thức phức tạp nên mọi bản đặc tả cũng không giúp thu hẹp độ chênh hành vi.
  - **D.** Sự khác biệt chỉ xuất phát từ số lượng trang in và cách bố trí phông chữ giữa hai đề thi của hai giáo viên.
- **Đáp án:** **A**
- **Giải thích & Phân tích bẫy:**
  - **A:** Đúng: Trúng chức năng phân tầng giữa ma trận (trọng số/số câu) và bản đặc tả (dạng câu/thao tác hành vi cụ thể).
  - **B:** Sai: Bản thân ma trận vẫn quy định rõ số lượng câu hỏi và phân bổ điểm.
  - **C:** Sai: Bản đặc tả cụ thể hóa yêu cầu cần đạt chính là công cụ hiệu quả để thu hẹp độ lệch cách hiểu giữa các giáo viên.
  - **D:** Sai: Khác biệt nằm ở thao tác nhận thức được đo chứ không phải hình thức trình bày trang in.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.3.5 (B3.2)
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-59]` — `COMM005-C3-MCQ-105`
- **Mã câu:** `[VDC-59]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`cong-cu-qua-trinh`)
- **Mạch kiến thức kết nối:** Ch.3 (`3.1.6.3`)
- **Nội dung câu hỏi:**
  > Trong dự án thuyết trình phân tích tác phẩm văn học lớp 12, Rubric dự thảo phân bổ 40% tổng điểm cho tiêu chí *"Hiệu ứng trình chiếu đẹp, sinh động"* và mô tả mức độ tiêu chí lập luận bằng các cụm từ *"rất hay, khá hay, bình thường, chưa hay"*. Khi thử nghiệm chấm cùng một nhóm, điểm hai giáo viên lệch nhau tới 2,5 điểm trên thang 10.
  >
  > **Phương án điều chỉnh nào khắc phục tận gốc cả hai nguyên nhân khiến Rubric kém giá trị và thiếu tin cậy?**
  - **A.** Giữ nguyên trọng số trình chiếu 40% nhưng chia các mức "rất hay, khá hay" thành 8 bậc điểm nhỏ để dễ chọn.
  - **B.** Giảm trọng số hình thức về mức phụ và viết lại mô tả lập luận bằng biểu hiện hành vi, dẫn chứng quan sát được.
  - **C.** Giữ nguyên mô tả định tính mơ hồ nhưng cộng trung bình điểm của ba giáo viên khác nhau cho mỗi nhóm dự thi.
  - **D.** Bỏ phiếu tiêu chí để chuyển sang chấm ấn tượng tổng thể giúp các giáo viên linh hoạt hơn khi đánh giá nhóm.
- **Đáp án:** **B**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Chia 8 bậc mà giữ nguyên từ ngữ mơ hồ và trọng số lệch càng làm giảm độ tin cậy và độ giá trị.
  - **B:** Đúng: Sửa đúng cả gốc rễ độ giá trị (trọng số đúng mục tiêu Ngữ văn) và độ tin cậy (mô tả hành vi quan sát được).
  - **C:** Sai: Lấy trung bình cộng khi tiêu chí mơ hồ chỉ che lấp sai lệch chứ không làm chuẩn rõ ràng hơn.
  - **D:** Sai: Bỏ Rubric quay về chấm ấn tượng cảm tính càng làm độ lệch điểm giữa giáo viên tăng cao.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.6.3
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

---

### Câu `[VDC-60]` — `COMM005-C3-MCQ-106`
- **Mã câu:** `[VDC-60]` | **Dạng:** `[MCQ]` | **Chương chính:** `chuong3` (`lap-ke-hoach`)
- **Mạch kiến thức kết nối:** Ch.1 (`1.2.2.7`) & Ch.3 (`3.2.1`)
- **Nội dung câu hỏi:**
  > Trong bản kế hoạch đánh giá chủ đề *Khối lượng riêng và áp suất* (KHTN 8, thời lượng 5 tiết, sĩ số 42 học sinh), giáo viên dự kiến tổ chức 4 bài kiểm tra viết tự luận chấm điểm liên tiếp vào cuối các tiết 2, 3, 4 và 5 mà không có quan sát thực hành hay phản hồi điều chỉnh xen giữa.
  >
  > **Cặp tiêu chí rà soát kế hoạch đánh giá (mục 3.2.1) nào đang bị vi phạm rõ rệt nhất?**
  - **A.** Bảo mật đề thi và chuẩn hóa quốc gia trong tổ chức các bài kiểm tra thường xuyên trên lớp học.
  - **B.** Bao phủ kiến thức ghi nhớ và độ chính xác của ma trận phân bố điểm số định kì cuối học kì.
  - **C.** Khách quan chấm máy và sự nhất quán của thang phân loại thứ hạng giữa các lớp cùng khối.
  - **D.** Đa dạng phương pháp – công cụ và tính khả thi về thời lượng chấm gắn tiến trình dạy học.
- **Đáp án:** **D**
- **Giải thích & Phân tích bẫy:**
  - **A:** Sai: Bảo mật thi cử và chuẩn hóa quốc gia không nằm trong 5 tiêu chí rà soát kế hoạch đánh giá chủ đề.
  - **B:** Sai: Chưa phản ánh vấn đề cốt lõi về lặp công cụ tự luận và quá tải chấm trong 5 tiết.
  - **C:** Sai: Bài viết tự luận không chấm máy và không nhằm xếp hạng giữa các lớp cùng khối.
  - **D:** Đúng: Trúng cả hai tiêu chí cốt lõi trong mục 3.2.1 là tính đa dạng và tính khả thi/gắn tiến trình dạy học.
- **Nguồn đối chiếu:** Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1, mục 1.2.2.7 & Chương 3, mục 3.2.1
- **Trạng thái:** `[x] Đã tích hợp vào ngân hàng`

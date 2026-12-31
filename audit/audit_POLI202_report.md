# BÁO CÁO KIỂM ĐỊNH & ĐỐI CHIẾU NGÂN HÀNG ĐỀ POLI202 (TƯ TƯỞNG HỒ CHÍ MINH)

> **Giai đoạn:** GIAI ĐOẠN 1 — Trích xuất, Kiểm định & Lập báo cáo (**CHƯA sửa bất kỳ file gốc nào trong repository**).
>
> **Tài liệu chuẩn (SSOT):** `C:\Users\Admin\OneDrive\Documents\HNUE\TTHCM\Câu hỏi trắc nghiệm Tư tưởng Hồ Chí Minh Trọn bộ.pdf` (52 trang, **291 câu đơn** có đầy đủ bảng đáp án tại trang 50–51).
>
> **File trích xuất trung gian (UTF-8):** [poli202_pdf_extracted.txt](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Phát%20triển%20chương%20trình%20nhà%20trường/ptctnt-comm004-quiz/audit/poli202_pdf_extracted.txt) | [poli202_pdf_parsed.json](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Phát%20triển%20chương%20trình%20nhà%20trường/ptctnt-comm004-quiz/audit/poli202_pdf_parsed.json)

## 1. Khảo sát Codebase & Cơ chế Dữ liệu POLI202

- **13 file dữ liệu Classic Script tại `data/tthcm/`** (nạp động qua `subject.dataScripts` trong `src/data/subjects.js` bởi `src/services/data-service.js`, **không** gắn thẻ `<script>` trực tiếp trong `index.html`):
  - **6 file câu đơn MCQ (438 câu):** `chuong1.js` (86), `chuong2.js` (99), `chuong3.js` (102), `chuong4.js` (20), `chuong5.js` (20), `chuong6.js` (111).
  - **7 file chùm ngữ liệu đọc hiểu (72 chùm × 4 = 288 câu):** `chum_ngu_lieu.js` (12 chùm) và `chum_ngu_lieu_mo_rong_1..6.js` (mỗi file 10 chùm).
- **Cấu trúc đề thi chuẩn (`src/data/subjects.js`):** 40 câu / 60 phút / thang 10,0 điểm:
  - Phần 1 (câu 1–32): 32 câu MCQ đơn theo ma trận chương **`6 - 6 - 8 - 3 - 3 - 6`** (Chương I→VI).
  - Phần 2 & 3 (câu 33–36 & 37–40): 02 chùm ngữ liệu đọc hiểu × 4 câu = 8 câu.
  - **Không** có câu hỏi Đúng/Sai.
- **Schema dữ liệu hiện hành:**
  - **MCQ đơn:** `{ id: "TTHCM-C[1-6]-XXX", topic: "chuong1".."chuong6", sub, difficulty: 1|2|3, level: "NB"|"TH"|"VD", cognitiveLevel: "nhan-biet"|"thong-hieu"|"van-dung", tag, type: "mcq", source: "pdf-500"|"generated", reference, question, options: [4], answer: 0..3, explanation }`.
  - **Chùm ngữ liệu:** `{ id: "POLI202-CLXX", type: "passage_cluster", topic, topics, difficulty, tag: "chum-ngu-lieu", title, passage, sourceTitle, sourceOrg, sourceDate, sourceUrl, source, takeaway, questions: [4 câu có clusterRole, evidenceClauses] }`.
- **Cơ chế lưu tiến độ & phụ thuộc ID (`src/services/storage.js`, `exam-engine.js`, `practice-engine.js`):**
  - Lưu tại `localStorage` key `zincate_quiz_tthcm_state_v1` gồm `progress[q.id]`, `starred`, `wrongPool`, `recentExamIds` (bao gồm cả `q.id` và `cl.id`).
  - Thuật toán giảm tần suất lặp câu đã làm đúng (`masteryMultiplier`, `calcPracticeQuestionWeight`) tra cứu trực tiếp theo `q.id` và `cl.id` → **Giai đoạn 2 bắt buộc giữ nguyên ID của các câu cũ được giữ lại** và chỉ cấp ID mới không trùng cho các câu thêm từ PDF.
- **Cơ chế đảo phương án (`src/utils/random.js`):**
  - `buildSessionItem(q, shouldShuffleOptions, rng)` luôn xáo ngẫu nhiên `[0, 1, 2, 3]` khi thi thử (`exam-engine.js` truyền `true`) và khi luyện tập bật xáo trộn.
  - `scripts/audit-tthcm.js` hiện đặt cổng kiểm định cứng: `GIVEAWAY_RE` cấm phương án kiểu `Tất cả các phương án trên` / `Cả ba đáp án trên`, `VALID_SOURCES = new Set(['pdf-500', 'generated'])`, `expectedCount` cố định cho từng file (`chuong4.js`: 18–22 câu, `chuong5.js`: 18–22 câu), và kiểm tra `<script>` trong `index.html` (đã lệch so với kiến trúc lazy-load hiện hành → báo 13 lỗi `index.html missing <script>` khi chạy baseline).

## 2. Bảng Tổng quan Số liệu

| Hạng mục | Số lượng | Ghi chú |
| :--- | :---: | :--- |
| Tổng câu ngân hàng cũ (`data/tthcm/`) | **726** | 438 câu đơn MCQ + 72 chùm ngữ liệu (288 câu con) |
| Tổng câu trích xuất từ PDF chuẩn (SSOT) | **291** | Đủ 291/291 câu & 291/291 đáp án (C1=25, C2=50, C3=60, C4=51, C5=51, C6=54) |
| **Phân rã 438 câu đơn cũ (các tập rời nhau, cộng đủ 438):** | **438** | |
| — Trùng hoàn toàn / gần nguyên văn với PDF (thay bằng PDF) | **33** | Ưu tiên tuyệt đối bản PDF |
| — Trùng ý / Same-same với PDF (thay bằng PDF) | **41** | Ưu tiên tuyệt đối bản PDF; giữ đối chiếu ở Bảng 4.1 |
| — Trùng nội bộ trong phần còn lại của ngân hàng cũ (xóa bản thừa) | **14** | Đã lọc chéo cả cặp gương đảo chiều & câu gần trùng |
| — Đề xuất xóa vì lý do khác (vụn vặt / lạc trọng tâm) | **2** | `TTHCM-C2-015`, `TTHCM-C2-029` |
| — Đề xuất **sửa rồi giữ lại** (`[NGHIÊM TRỌNG]` / `[CẦN SỬA]`) | **37** | 1 `[NGHIÊM TRỌNG]` + 36 `[CẦN SỬA]` (trong đó **21 câu** giải thích nhắc chữ cái A/B/C/D khi shuffle) |
| — Giữ nguyên (đạt chuẩn, gồm cả 32 cặp "Giữ cả 2" với PDF) | **311** | Giữ nguyên ID cũ để bảo toàn tiến độ `localStorage` |
| Tổng câu đơn **dự kiến sau hợp nhất** | **639** | 291 câu PDF + 348 câu cũ giữ/sửa |
| Chùm ngữ liệu đọc hiểu dự kiến sau hợp nhất | **72 chùm (288 câu)** | **0 lỗi** cấu trúc/kỹ thuật; giữ nguyên toàn bộ 72 chùm |
| **TỔNG NGÂN HÀNG DỰ KIẾN SAU HỢP NHẤT** | **927** | **639 câu đơn + 288 câu chùm** |

*Kiểm tra tổng số học:* `33 + 41 + 14 + 2 + 37 + 311 = 438` (khớp 100% với 438 câu đơn cũ).

## 3. Cảnh báo Trích xuất PDF & Tương thích Đảo phương án (Shuffle)

### 3.1. Kết quả kiểm tra chất lượng trích xuất
- **Phương pháp:** `pymupdf` chế độ `rawdict` + thuật toán chèn khoảng trắng theo `bbox` (`gap > max(1.8, 0.16 * fontSize)`) để khắc phục triệt để lỗi font LaTeX `LMRoman12` bị dính chữ sau nguyên âm có dấu (ví dụ `get_text('text')` mặc định tạo `HồChủtịch`, `chỗtrống`, `thứII`).
- **Toàn vẹn:** Không phải file scan/ảnh; **0 lỗi font / mojibake**, **0 ký tự thay thế (U+FFFD)**, **0 từ hoa tách rời**, chỉ có 2 từ > 8 ký tự đều hợp lệ (`Manđenxtam`, `dangcongsan`).
- **Cấu trúc:** 291/291 câu đánh số liên tục `1..N` ở từng chương, 291/291 câu đủ 4 phương án A–D, khớp **100%** với 291 đáp án tại trang 50–51.
- **Lưu ý định dạng trung gian:** Có 14 câu PDF gốc có khoảng trắng thừa trước dấu `...` hoặc dấu câu (đã liệt kê trong `poli202_pdf_parsed.json` trường `raw_notes`); khi hợp nhất ở Giai đoạn 2 chỉ làm sạch khoảng trắng hiển nhiên, giữ nguyên câu chữ.

### 3.2. Danh sách 8 câu PDF có phương án phụ thuộc vị trí (Cảnh báo Shuffle)
Hệ thống web đang bật **đảo phương án ngẫu nhiên** (`buildSessionItem(q, true, rng)`). 8 câu sau trong PDF chứa phương án D kiểu `Tất cả các phương án trên` / `Cả ba đáp án trên` — **nếu xáo trộn nguyên trạng, câu sẽ hỏng nghĩa**:

| PDF ID | Trang | Đáp án PDF | Phương án phụ thuộc vị trí | Ghi chú đặc biệt |
| :--- | :---: | :---: | :--- | :--- |
| `PDF-C1-10` | Tr.3 | **A** | `D: cả ba đáp án trên` | Đáp án là **A** (D là phương án nhiễu phụ thuộc vị trí) |
| `PDF-C2-21` | Tr.9 | **D** | `D: Cả ba đáp án trên` | **Đáp án là D** (cần giữ D ở cuối) |
| `PDF-C2-27` | Tr.10 | **D** | `D: Tất cả các phương án trên` | **Đáp án là D** (cần giữ D ở cuối) |
| `PDF-C2-29` | Tr.10 | **C** | `D: Tất cả các phương án trên` | Đáp án là **C** (D là phương án nhiễu phụ thuộc vị trí) |
| `PDF-C6-04` | Tr.41 | **D** | `D: Tất cả các phương án trên` | **Đáp án là D** (cần giữ D ở cuối) |
| `PDF-C6-06` | Tr.41 | **B** | `D: Tất cả các phương án trên` | Đáp án là **B** (D là phương án nhiễu phụ thuộc vị trí) |
| `PDF-C6-22` | Tr.44 | **D** | `D: Tất cả các phương án trên` | **Đáp án là D** (cần giữ D ở cuối) |
| `PDF-C6-41` | Tr.47 | **A** | `D: Tất cả các phương án trên` | Đáp án là **A** (D là phương án nhiễu phụ thuộc vị trí) |

> **Đề xuất giải pháp cho Giai đoạn 2 (chờ bạn chọn):**
> - **Phương án A (Khuyên dùng — bảo toàn 100% nguyên bản PDF):** Thêm cờ tùy chọn `noShuffleOptions: true` (hoặc `pinLastOption: true`) cho đúng 8 câu trên trong `src/utils/random.js` (`buildSessionItem`) và ngoại lệ tương ứng trong `scripts/audit-tthcm.js`.
> - **Phương án B:** Viết lại phương án D thành nội dung tường minh không phụ thuộc vị trí (thay đổi nhẹ chữ ở PDF → cần bạn duyệt riêng).

### 3.3. Danh sách câu PDF cần người dùng kiểm tra thêm (giữ nguyên SSOT, KHÔNG tự ý sửa)
| PDF ID | Trang | Nội dung cảnh báo / lưu ý |
| :--- | :---: | :--- |
| `PDF-C1-01` | Tr.1 | Cần lưu ý học thuật: Hỏi sự kiện đầu tiên HCM chủ trì & đưa quan điểm vào chương trình hành động của Đảng — PDF chọn B (Hội nghị TW 8, 5/1941), không nhầm với Hội nghị thành lập Đảng 2/1930. |
| `PDF-C1-10` | Tr.3 | **Lỗi shuffle (D = `cả ba đáp án trên`)** và lưu ý đáp án: khóa trang 50 ghi **A** (`chủ nghĩa Mác - Lênin`), D là phương án nhiễu phụ thuộc vị trí. |
| `PDF-C1-13` | Tr.3 | **Cần người kiểm tra (khác biệt với GT 2021)**: khóa trang 50 ghi **D** (`Tư tưởng của một nhà tư tưởng phản ánh và vạch đường đi cho thế giới`), khác với câu cũ `TTHCM-C1-002` (`của một giai cấp, một dân tộc`). |
| `PDF-C2-21` | Tr.9 | **Lỗi shuffle (D = `Cả ba đáp án trên`, ĐÁP ÁN = D)** — khi đảo phương án sẽ sai nghĩa nếu không cố định phương án D. |
| `PDF-C2-27` | Tr.10 | **Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo. |
| `PDF-C2-29` | Tr.10 | **Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 50 ghi **C** (`Hội nghị BCH TW Đảng tháng 5/1941`), D là phương án nhiễu phụ thuộc vị trí. |
| `PDF-C3-06` | Tr.15 | Lỗi dấu câu nhỏ: phương án D thừa dấu ngoặc kép đóng `”` (`Đánh đổ Pháp, dựng ra chính phủ công nông binh...”`). |
| `PDF-C3-15` | Tr.16 | Lỗi chính tả gốc PDF: `tước lục công nông` (đúng chính tả: `tước lột công nông`). |
| `PDF-C3-31` | Tr.19 | Lưu ý thuật ngữ: khóa chọn B (`Chính trị và quân sự`), trong khi PDF-C3-32 dùng cụm `lực lượng vũ trang và đấu tranh vũ trang`. |
| `PDF-C3-55` | Tr.23 | Lỗi viết hoa nhỏ: phương án C viết thường `đảng cộng sản`. |
| `PDF-C4-15` | Tr.26 | Lưu ý học thuật: giữ đúng nguyên văn *Đường Kách mệnh* (1927) nên đáp án là D (`chủ nghĩa Lênin`), không phải B (`chủ nghĩa Mác - Lênin`). |
| `PDF-C4-29` | Tr.28 | Lỗi chính tả nhỏ: phương án C viết `Giấu diếm` (chuẩn chính tả: `Giấu giếm`). |
| `PDF-C5-12` | Tr.34 | **Cần người kiểm tra (mâu thuẫn với GT 2021 & bản cũ `TTHCM-C5-007`)**: khóa trang 51 ghi **C** (`4 nguyên tắc`), trong khi Giáo trình Bộ GD&ĐT 2021 Chương V trình bày 3 nguyên tắc cơ bản. |
| `PDF-C5-32` | Tr.37 | **Cần người kiểm tra (mâu thuẫn với bản cũ `TTHCM-C5-019`)**: khóa trang 51 ghi **C** (`Nhân dân lao động các nước đoàn kết lại`), không phải D (`Vô sản tất cả các nước và các dân tộc bị áp bức đoàn kết lại`). |
| `PDF-C5-50` | Tr.40 | Lưu ý đối chiếu: khóa trang 51 ghi **B** (`Đại hội lần thứ VIII`, 1996); nên kiểm tra thêm đối chiếu với NQ 23-NQ/TW khóa IX nếu giảng viên dùng giáo trình mới. |
| `PDF-C6-04` | Tr.41 | **Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo. |
| `PDF-C6-06` | Tr.41 | **Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 51 ghi **B**, D là phương án nhiễu phụ thuộc vị trí. |
| `PDF-C6-22` | Tr.44 | **Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo. |
| `PDF-C6-41` | Tr.47 | **Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 51 ghi **A**, D là phương án nhiễu phụ thuộc vị trí. |

## 4. Bảng Đối chiếu Trùng lặp

### 4.1. Đối chiếu Ngân hàng cũ vs PDF chuẩn (Old vs PDF)
Tổng cộng: **33** trùng hoàn toàn/gần nguyên văn + **41** same-same + **32** liên quan nhưng khác góc hỏi (giữ cả 2).

| ID cũ | Tóm tắt câu cũ | Câu PDF tương ứng | Mức độ | Hành động |
| :--- | :--- | :--- | :--- | :--- |
| `TTHCM-C1-006` | Phương pháp nào nghiên cứu sự vật và hiện tượng theo trình tự thời gian, q… | `PDF-C1-23` — Phương pháp nghiên cứu sự vật và hiện tượng theo trình tự thời g… | Trùng hẳn | **Thay bằng PDF** (Trùng gần nguyên văn câu hỏi & đáp án (Phương pháp lịch sử).) |
| `TTHCM-C1-009` | Phải đứng trên lập trường của giai cấp công nhân, quan điểm của chủ nghĩa … | `PDF-C1-19` — Phải đứng trên lập trường giai cấp công nhân,... Đồng thời, phải… | Trùng hẳn | **Thay bằng PDF** (Trùng gần nguyên văn câu hỏi & đáp án (Thống nhất tính đảng và tính khoa học).) |
| `TTHCM-C1-010` | Phương pháp nào nghiên cứu một cách tổng quát nhằm tìm ra được bản chất củ… | `PDF-C1-22` — Trong nghiên cứu tư tưởng Hồ Chí Minh, phương pháp nào đóng vai … | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn ý hỏi & đáp án (Phương pháp logic).) |
| `TTHCM-C1-014` | Chọn câu trả lời đúng nhất theo Nghị quyết của UNESCO | `PDF-C1-07` — Nghị quyết của UNESCO (1987) đã vinh danh Chủ tịch Hồ Chí Minh l… | Trùng hẳn | **Thay bằng PDF** (Trùng nội dung & đáp án (Danh hiệu UNESCO 1987).) |
| `TTHCM-C1-025` | Nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng và cách mạng Việt … | `PDF-C1-10` — Điền vào chỗ trống nhận định sau đây: “Đảng lấy... và tư tưởng H… | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn ý cốt lõi (Nền tảng tư tưởng: CN Mác–Lênin, TTHCM); lưu ý PDF-C1-10 có phương án D phụ thuộc vị trí.) |
| `TTHCM-C2-001` | Truyền thống quý báu nhất của dân tộc Việt Nam được Hồ Chí Minh kế thừa và… | `PDF-C2-39` — Trong các giá trị truyền thống dân tộc Việt Nam tác động tới sự … | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn câu hỏi & đáp án (Chủ nghĩa yêu nước là truyền thống quý báu nhất).) |
| `TTHCM-C2-008` | Hồ Chí Minh đã từng dạy học ở ngôi trường nào? | `PDF-C2-04` — Hồ Chí Minh đã từng dạy học ở đâu trong thời gian từ tháng 9/191… | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn câu hỏi & đáp án (Dạy học tại Trường Dục Thanh).) |
| `TTHCM-C2-016` | Theo Hồ Chí Minh, ưu điểm lớn nhất của học thuyết Khổng Tử là gì? | `PDF-C2-48` — Ưu điểm lớn nhất của học thuyết Khổng Tử theo quan niệm của Hồ C… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Ưu điểm lớn nhất của học thuyết Khổng Tử: sự tu dưỡng đạo đức cá nhân).) |
| `TTHCM-C2-036` | Thời kỳ nào của Hồ Chí Minh có ý nghĩa vạch ra con đường cách mạng Việt Na… | `PDF-C2-14` — Sự hình thành những nội dung cơ bản tư tưởng Hồ Chí Minh về cách… | Trùng hẳn | **Thay bằng PDF** (Trùng nội dung & đáp án (Thời kỳ 1921–1930 hình thành cơ bản con đường CMVN).) |
| `TTHCM-C2-054` | Người thầy giáo đầu tiên của Nguyễn Tất Thành là ai? | `PDF-C2-02` — Người thầy giáo đầu tiên của Nguyễn Ái Quốc - Hồ Chí Minh là ai? | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Người thầy giáo đầu tiên: cụ Nguyễn Sinh Sắc).) |
| `TTHCM-C2-088` | Đặc trưng nổi bật nhất của giai đoạn **1930–1941** trong quá trình phát tr… | `PDF-C2-26` — Quá trình vượt qua khó khăn thử thách, kiên trì giữ vững lập trư… | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn câu hỏi & đáp án (Đặc trưng giai đoạn 1930–1941: vượt qua thử thách, giữ vững đường lối).) |
| `TTHCM-C2-089` | Giai đoạn **trước năm 1911** của Nguyễn Tất Thành có ý nghĩa quyết định đố… | `PDF-C2-01` — Quá trình hình thành tư tưởng yêu nước và chí hướng cứu nước ở H… | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn câu hỏi & đáp án (Giai đoạn trước 1911: hình thành tư tưởng yêu nước & chí hướng cứu nước).) |
| `TTHCM-C3-003` | Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành được thắng lợi p… | `PDF-C3-14` — Theo tư tưởng Hồ Chí Minh, cách mạng giải phóng dân tộc muốn thắ… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Con đường cách mạng vô sản).) |
| `TTHCM-C3-019` | Theo Hồ Chí Minh, mâu thuẫn chủ yếu ở các nước thuộc địa là mâu thuẫn giữa: | `PDF-C3-13` — Mâu thuẫn chủ yếu ở các dân tộc thuộc địa là mâu thuẫn giữa: | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Mâu thuẫn chủ yếu ở thuộc địa: dân tộc – đế quốc).) |
| `TTHCM-C3-020` | Trong Tư tưởng Hồ Chí Minh, nhiệm vụ hàng đầu, trên hết, trước hết của các… | `PDF-C3-11` — Theo Hồ Chí Minh, nhiệm vụ hàng đầu của cách mạng Việt Nam là: | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Nhiệm vụ hàng đầu của CMVN: giải phóng dân tộc).) |
| `TTHCM-C3-030` | Điều mong muốn cuối cùng của Hồ Chí Minh được nêu trong Di chúc là gì? | `PDF-C2-33` — Mong muốn cuối cùng của Hồ Chí Minh thể hiện trong Di chúc là mo… | Trùng hẳn | **Thay bằng PDF** (Trùng câu hỏi & đáp án (chéo chương: mong muốn cuối cùng trong Di chúc -> Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh).) |
| `TTHCM-C3-033` | Theo Hồ Chí Minh, đặc điểm của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt … | `PDF-C3-50` — Đặc điểm lớn nhất của thời kỳ quá độ ở Việt Nam là: | Trùng hẳn | **Thay bằng PDF** (Trùng gần nguyên văn câu hỏi & đáp án (Đặc điểm lớn nhất của thời kỳ quá độ ở VN).) |
| `TTHCM-C3-042` | Theo Hồ Chí Minh, muốn xây dựng CNXH, trước hết cần phải có: | `PDF-C3-47` — Theo Hồ Chí Minh, muốn xây dựng chủ nghĩa xã hội trước hết cần c… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Muốn xây dựng CNXH trước hết cần có con người XHCN).) |
| `TTHCM-C3-044` | Theo Hồ Chí Minh, đặc trưng kinh tế nổi bật nhất của CNXH là gì? | `PDF-C3-38` — Theo quan niệm của Hồ Chí Minh, đặc trưng về kinh tế của chủ ngh… | Trùng hẳn | **Thay bằng PDF** (Trùng câu hỏi & đáp án (Đặc trưng kinh tế nổi bật của CNXH: công hữu / sở hữu xã hội về TLSX).) |
| `TTHCM-C3-054` | Theo Hồ Chí Minh, lực lượng giải phóng dân tộc bao gồm: | `PDF-C3-22` — Theo Hồ Chí Minh, lực lượng cách mạng giải phóng dân tộc bao gồm: | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Lực lượng CMGPDT: toàn dân tộc).) |
| `TTHCM-C3-062` | Nội dung cơ bản trong con đường cứu nước của Hồ Chí Minh là: | `PDF-C3-60` — Đâu là nội dung cốt lõi trong hệ thống nội dung cơ bản của Hồ Ch… | Trùng hẳn | **Thay bằng PDF** (Trùng câu hỏi & đáp án (Nội dung cơ bản/cốt lõi: ĐLDT gắn liền với CNXH).) |
| `TTHCM-C3-084` | Luận điểm nào được đánh giá là **sáng tạo nhất, đột phá lý luận lớn nhất**… | `PDF-C3-26` — Luận điểm độc đáo, sáng tạo nhất của Hồ Chí Minh khi vận dụng ch… | Trùng hẳn | **Thay bằng PDF** (Trùng hoàn toàn nội dung & đáp án (Luận điểm sáng tạo nhất về CMGPDT).) |
| `TTHCM-C4-001` | Theo Hồ Chí Minh, công tác gốc của Đảng là gì? | `PDF-C4-50` — Theo Hồ Chí Minh, công tác nào là công tác gốc của Đảng? | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Công tác gốc của Đảng: công tác cán bộ).) |
| `TTHCM-C4-005` | Theo tư tưởng Hồ Chí Minh, mọi việc thành công hay thất bại là do: | `PDF-C6-49` — Trong tác phẩm Sửa đổi lối làm việc, Hồ Chí Minh đã chỉ ra “Muốn… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (chéo chương: mọi việc thành công hay thất bại do cán bộ tốt hay kém).) |
| `TTHCM-C4-010` | Chọn phương án ĐÚNG điền vào dấu ba chấm. Hồ Chí Minh khẳng định: “Đảng ta… | `PDF-C4-08` — Trong bài nói tại Lễ Kỷ niệm 30 năm Ngày thành lập Đảng (năm 196… | Trùng hẳn | **Thay bằng PDF** (Trùng nội dung & đáp án ("Đảng ta là đạo đức, là văn minh").) |
| `TTHCM-C4-016` | “Giặc nội xâm” theo Tư tưởng Hồ Chí Minh là gì? | `PDF-C4-28` — Hồ Chí Minh ví những căn bệnh nào sau đây là “giặc nội xâm”? | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án ("Giặc nội xâm": tham ô, lãng phí, quan liêu).) |
| `TTHCM-C5-004` | Theo Hồ Chí Minh, nền tảng của khối đại đoàn kết dân tộc là: | `PDF-C5-06` — Nền tảng của khối đại đoàn kết dân tộc là: | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Nền tảng khối ĐĐK dân tộc: công – nông – trí thức).) |
| `TTHCM-C5-007` | Theo Hồ Chí Minh, có mấy nguyên tắc xây dựng và hoạt động của Mặt trận Dân… | `PDF-C5-12` — Có bao nhiêu nguyên tắc xây dựng và hoạt động của Mặt trận Dân t… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi (Số nguyên tắc của Mặt trận DT thống nhất) — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi 3 nguyên tắc, PDF-C5-12 ghi 4 nguyên tắc (B=3, C=4). Ưu tiên SSOT PDF & gắn cảnh báo kiểm tra.) |
| `TTHCM-C5-015` | Trong quá trình hoạt động cách mạng của mình, Hồ Chí Minh đã hình thành đư… | `PDF-C5-37` — Tư tưởng đoàn kết vì thắng lợi của cách mạng Việt Nam của Hồ Chí… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (4 tầng mặt trận).) |
| `TTHCM-C6-002` | Theo Hồ Chí Minh, tính chất của nền văn hóa mà chúng ta xây dựng là: | `PDF-C6-05` — Tính chất của nền văn hóa Việt Nam trong kháng chiến chống thực … | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án (Tính chất văn hóa: dân tộc, khoa học, đại chúng).) |
| `TTHCM-C6-013` | Điền vào chỗ trống để hoàn thiện câu nói của Hồ Chí Minh: “Văn hóa … cho q… | `PDF-C6-13` — Điền vào chỗ trống nhận định của Hồ Chí Minh: “Văn hóa... cho qu… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án ("Văn hóa ... cho quốc dân đi" -> soi đường).) |
| `TTHCM-C6-035` | Luận điểm: “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tra… | `PDF-C6-34` — “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tran… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn câu hỏi & đáp án ("Đạo đức cách mạng không phải trên trời sa xuống..." -> Hồ Chí Minh).) |
| `TTHCM-C6-096` | Trong bốn chuẩn mực đạo đức cách mạng của Hồ Chí Minh, chuẩn mực nào giữ v… | `PDF-C6-30` — Theo Hồ Chí Minh, chuẩn mực đạo đức cách mạng giữ vị trí hàng đầ… | Trùng hẳn | **Thay bằng PDF** (Trùng nguyên văn ý hỏi & đáp án (Chuẩn mực đạo đức giữ vị trí hàng đầu: trung với nước, hiếu với dân).) |
| `TTHCM-C1-001` | Đại hội Đại biểu toàn quốc lần thứ mấy của Đảng Cộng sản Việt Nam xác định… | `PDF-C1-06` — Quan điểm “Đảng lấy chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Min… | Same-same | **Thay bằng PDF** (Cùng hỏi Đại hội khẳng định CN Mác–Lênin và TTHCM là nền tảng tư tưởng, kim chỉ nam (ĐH VII – 1991).) |
| `TTHCM-C1-002` | Thuật ngữ “Tư tưởng” trong Tư tưởng Hồ Chí Minh được dùng theo nghĩa nào? | `PDF-C1-13` — Trong môn học Tư tưởng Hồ Chí Minh, thuật ngữ “tư tưởng” được ti… | Same-same | **Thay bằng PDF** (Cùng hỏi nghĩa của thuật ngữ "tư tưởng" trong môn TTHCM — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi "của một giai cấp, một dân tộc" (chuẩn GT), PDF-C1-13 ghi D ("của một nhà tư tưởng phản ánh..."). Ưu tiên SSOT PDF & cảnh báo để người dùng xác nhận.) |
| `TTHCM-C1-005` | Đối tượng nghiên cứu của môn học Tư tưởng Hồ Chí Minh là gì? | `PDF-C1-15` — Đối tượng nghiên cứu của môn học Tư tưởng Hồ Chí Minh là? | Same-same | **Thay bằng PDF** (Cùng hỏi đối tượng nghiên cứu môn học TTHCM (diễn đạt hơi khác ở vế ứng dụng).) |
| `TTHCM-C1-015` | Chọn câu trả lời ĐÚNG NHẤT. | `PDF-C1-10` — Điền vào chỗ trống nhận định sau đây: “Đảng lấy... và tư tưởng H… | Same-same | **Thay bằng PDF** (Cùng hỏi nhận định nền tảng tư tưởng & kim chỉ nam (câu cũ còn thiếu câu dẫn cụ thể).) |
| `TTHCM-C1-022` | Đối tượng của môn tư tưởng Hồ Chí Minh là gì? | `PDF-C1-15` — Đối tượng nghiên cứu của môn học Tư tưởng Hồ Chí Minh là? | Same-same | **Thay bằng PDF** (Cùng hỏi đối tượng nghiên cứu môn học TTHCM (và trùng nội bộ C1-005).) |
| `TTHCM-C1-058` | Trong nhận thức của Đại hội VII (1991), Tư tưởng Hồ Chí Minh được xác định… | `PDF-C1-06` — Quan điểm “Đảng lấy chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Min… | Same-same | **Thay bằng PDF** (Cùng kiểm tra cột mốc Đại hội VII (1991) về nền tảng tư tưởng (câu cũ lại có từ cực đoan ở phương án sai).) |
| `TTHCM-C1-080` | Đối tượng nghiên cứu môn Tư tưởng Hồ Chí Minh gồm hai bộ phận gắn bó chặt … | `PDF-C1-15` — Đối tượng nghiên cứu của môn học Tư tưởng Hồ Chí Minh là? | Same-same | **Thay bằng PDF** (Cùng hỏi hai bộ phận của đối tượng nghiên cứu môn học TTHCM.) |
| `TTHCM-C1-082` | Cơ sở phương pháp luận chung nhất (tầng triết học) của việc nghiên cứu Tư … | `PDF-C1-17` — Phương pháp luận Hồ Chí Minh dựa trên quan điểm nào sau đây? | Same-same | **Thay bằng PDF** (Cùng hỏi cơ sở phương pháp luận chung nhất (CNDV biện chứng và CNDV lịch sử).) |
| `TTHCM-C1-086` | Nhận định “Học tập Tư tưởng Hồ Chí Minh giúp sinh viên nâng cao năng lực t… | `PDF-C1-25` — Lựa chọn phương án đúng thể hiện ý nghĩa góp phần nâng cao năng … | Same-same | **Thay bằng PDF** (Cùng hỏi nội hàm ý nghĩa "nâng cao năng lực tư duy lý luận" (câu cũ có từ cực đoan).) |
| `TTHCM-C2-050` | Chọn phương án đúng điền vào dấu ba chấm. Hồ Chí Minh khẳng định: “bây giờ… | `PDF-C4-15` — “Đảng mà không có chủ nghĩa cũng như người không có trí khôn, tà… | Same-same | **Thay bằng PDF** (Cùng trích "học thuyết nhiều, chủ nghĩa nhiều..." — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi "Chủ nghĩa Mác – Lênin", PDF-C4-15 giữ nguyên văn 1927 "chủ nghĩa Lênin".) |
| `TTHCM-C2-065` | Trong những tiền đề tư tưởng – lý luận, tiền đề nào quyết định bản chất cá… | `PDF-C2-43` — Cơ sở lý luận nào quyết định bước phát triển mới về chất trong t… | Same-same | **Thay bằng PDF** (Cùng hỏi tiền đề/cơ sở lý luận quyết định bản chất (bước phát triển về chất): chủ nghĩa Mác – Lênin.) |
| `TTHCM-C2-085` | Giai đoạn nào đánh dấu bước ngoặt Nguyễn Ái Quốc chuyển từ **chủ nghĩa yêu… | `PDF-C2-07` — Con đường cứu nước, giải phóng dân tộc - con đường cách mạng vô … | Same-same | **Thay bằng PDF** (Cùng hỏi giai đoạn 1911–1920 xác định con đường cách mạng vô sản.) |
| `TTHCM-C2-086` | Giai đoạn **1920–1930** trong quá trình hình thành Tư tưởng Hồ Chí Minh có… | `PDF-C2-14` — Sự hình thành những nội dung cơ bản tư tưởng Hồ Chí Minh về cách… | Same-same | **Thay bằng PDF** (Cùng hỏi vị trí giai đoạn 1920–1930 (1921–1930): hình thành cơ bản tư tưởng về con đường CMVN.) |
| `TTHCM-C3-008` | Chọn phương án ĐÚNG điền vào dấu ba chấm, Theo Hồ Chí Minh: “Cách mạng giả… | `PDF-C3-26` — Luận điểm độc đáo, sáng tạo nhất của Hồ Chí Minh khi vận dụng ch… | Same-same | **Thay bằng PDF** (Cùng kiểm tra mệnh đề chủ động, sáng tạo, thắng lợi trước chính quốc.) |
| `TTHCM-C3-013` | Theo Hồ Chí Minh độc lập, tự do là quyền: | `PDF-C3-02` — Nội dung quan trọng hàng đầu theo tư tưởng Hồ Chí Minh về vấn đề… | Same-same | **Thay bằng PDF** (Cùng hỏi luận điểm độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm.) |
| `TTHCM-C3-021` | Giải phóng dân tộc theo Tư tưởng Hồ Chí Minh, xét về thực chất là: | `PDF-C3-12` — Theo Hồ Chí Minh, thực chất của giải phóng dân tộc là: | Same-same | **Thay bằng PDF** (Cùng hỏi thực chất giải phóng dân tộc (đánh đổ thực dân, đế quốc).) |
| `TTHCM-C3-024` | Theo Hồ Chí Minh, hình thức bạo lực trong cách mạng giải phóng dân tộc là: | `PDF-C3-31` — Theo Hồ Chí Minh, bạo lực cách mạng ở đây là bạo lực của quần ch… | Same-same | **Thay bằng PDF** (Cùng hỏi lực lượng/hình thức bạo lực cách mạng — **LƯU Ý KHÁC THUẬT NGỮ**: cũ ghi "chính trị và vũ trang", PDF-C3-31 ghi B "Chính trị và quân sự".) |
| `TTHCM-C3-037` | Chọn phương án ĐÚNG điền vào dấu ba chấm. Theo Hồ Chí Minh “tiến lên chủ n… | `PDF-C3-36` — Điền vào chỗ trống từ thích hợp: Con đường đi lên chủ nghĩa xã h… | Same-same | **Thay bằng PDF** (Cùng hỏi tiến lên CNXH là một tất yếu lịch sử (khách quan).) |
| `TTHCM-C3-045` | Theo Hồ Chí Minh, nguyên tắc phân phối chủ yếu của CNXH là gì? | `PDF-C3-39` — “Chủ nghĩa xã hội là... Ai làm nhiều thì ăn nhiều, ai làm ít thì… | Same-same | **Thay bằng PDF** (Cùng hỏi nguyên tắc phân phối chủ yếu trong CNXH (theo lao động; PDF dùng trích dẫn trực tiếp).) |
| `TTHCM-C3-048` | Điều mong muốn cuối cùng của Hồ Chí Minh là gì? | `PDF-C2-33` — Mong muốn cuối cùng của Hồ Chí Minh thể hiện trong Di chúc là mo… | Same-same | **Thay bằng PDF** (Cùng hỏi mong muốn cuối cùng trong Di chúc (chéo chương, và trùng nội bộ C3-030).) |
| `TTHCM-C3-053` | Trong tư tưởng Hồ Chí Minh về giải phóng dân tộc, giải phóng giai cấp và g… | `PDF-C3-17` — Theo Hồ Chí Minh, ở Việt Nam và các nước thuộc địa, vấn đề được … | Same-same | **Thay bằng PDF** (Cùng hỏi nhiệm vụ/vấn đề đặt lên hàng đầu ở thuộc địa: giải phóng dân tộc.) |
| `TTHCM-C3-055` | Giải phóng dân tộc theo Hồ Chí Minh thực chất là: | `PDF-C3-12` — Theo Hồ Chí Minh, thực chất của giải phóng dân tộc là: | Same-same | **Thay bằng PDF** (Cùng hỏi thực chất giải phóng dân tộc (và trùng nội bộ C3-021).) |
| `TTHCM-C3-061` | Theo Hồ Chí Minh, cách mạng giải phóng dân tộc là sự nghiệp đoàn kết của: | `PDF-C3-24` — Theo Hồ Chí Minh, nền tảng của lực lượng cách mạng giải phóng dâ… | Same-same | **Thay bằng PDF** (Cùng hỏi lực lượng/nền tảng CMGPDT là toàn dân trên cơ sở liên minh công – nông.) |
| `TTHCM-C3-066` | Theo Hồ Chí Minh, độc lập, tự do là: | `PDF-C3-02` — Nội dung quan trọng hàng đầu theo tư tưởng Hồ Chí Minh về vấn đề… | Same-same | **Thay bằng PDF** (Cùng hỏi luận điểm độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm (và trùng nội bộ C3-013).) |
| `TTHCM-C3-068` | Theo Hồ Chí Minh, bạo lực cách mạng là đấu tranh: | `PDF-C3-31` — Theo Hồ Chí Minh, bạo lực cách mạng ở đây là bạo lực của quần ch… | Same-same | **Thay bằng PDF** (Cùng hỏi bạo lực cách mạng (và trùng nội bộ C3-024).) |
| `TTHCM-C3-073` | Theo Hồ Chí Minh, kẻ thù hung ác của chủ nghĩa xã hội là gì: | `PDF-C6-40` — Theo Hồ Chí Minh, yếu tố nào sau đây là trở ngại lớn cho việc xâ… | Same-same | **Thay bằng PDF** (Cùng hỏi trở ngại/kẻ thù lớn nhất của CNXH: chủ nghĩa cá nhân (chéo chương).) |
| `TTHCM-C3-098` | Đặc điểm lớn nhất của **thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam** m… | `PDF-C3-50` — Đặc điểm lớn nhất của thời kỳ quá độ ở Việt Nam là: | Same-same | **Thay bằng PDF** (Cùng hỏi đặc điểm lớn nhất của thời kỳ quá độ lên CNXH ở Việt Nam (và trùng nội bộ C3-033).) |
| `TTHCM-C4-011` | Theo Tư tưởng Hồ Chí Minh: Nhà nước của Nhân dân là: | `PDF-C4-35` — Theo quan điểm của Hồ Chí Minh, nhà nước mà tất cả mọi quyền lực… | Same-same | **Thay bằng PDF** (Cùng hỏi bản chất "Nhà nước của (nhân) dân" (bản cũ còn lỗi giải thích nhắc chữ cái C, D).) |
| `TTHCM-C4-019` | Những căn bệnh nào trong bộ máy nhà nước mà Hồ Chí Minh gọi là "giặc nội x… | `PDF-C4-28` — Hồ Chí Minh ví những căn bệnh nào sau đây là “giặc nội xâm”? | Same-same | **Thay bằng PDF** (Cùng hỏi "giặc nội xâm" (tham ô, lãng phí, quan liêu) và trùng nội bộ C4-016.) |
| `TTHCM-C5-002` | Hình thức tổ chức của khối đại đoàn kết dân tộc là gì? | `PDF-C5-10` — Theo Hồ Chí Minh, khối đại đoàn kết toàn dân chỉ trở thành lực l… | Same-same | **Thay bằng PDF** (Cùng hỏi hình thức tổ chức của khối đại đoàn kết toàn dân: Mặt trận Dân tộc thống nhất.) |
| `TTHCM-C5-009` | Chọn phương án ĐÚNG với Tư tưởng Hồ Chí Minh: | `PDF-C5-17` — Phương án nào dưới đây thể hiện vai trò của Đảng đối với Mặt trậ… | Same-same | **Thay bằng PDF** (Cùng hỏi vai trò hai mặt của Đảng đối với Mặt trận (vừa là thành viên, vừa lãnh đạo).) |
| `TTHCM-C5-010` | Theo Tư tưởng Hồ Chí Minh, cả dân tộc chỉ trở thành lực lượng to lớn khi n… | `PDF-C5-10` — Theo Hồ Chí Minh, khối đại đoàn kết toàn dân chỉ trở thành lực l… | Same-same | **Thay bằng PDF** (Cùng hỏi điều kiện cả dân tộc trở thành lực lượng to lớn (được tổ chức thành khối vững chắc trong Mặt trận).) |
| `TTHCM-C5-011` | Theo Hồ Chí Minh, đại đoàn kết dân tộc có ý nghĩa thế nào trong sự nghiệp … | `PDF-C5-01` — Điền từ thích hợp vào chỗ trống: Đại đoàn kết toàn dân tộc là vấ… | Same-same | **Thay bằng PDF** (Cùng hỏi ý nghĩa chiến lược của đại đoàn kết dân tộc.) |
| `TTHCM-C5-018` | Theo Tư tưởng Hồ Chí Minh, để tranh thủ sự giúp đỡ của các nước XHCN trong… | `PDF-C5-48` — “Một dân tộc không tự lực cánh sinh mà cứ ngồi chờ dân tộc khác … | Same-same | **Thay bằng PDF** (Cùng hỏi tinh thần tự lực cánh sinh trong quan hệ đoàn kết quốc tế.) |
| `TTHCM-C5-019` | Trong những khẩu hiệu tập hợp lực lượng dưới đây, khẩu hiệu nào do Hồ Chí … | `PDF-C5-32` — Đâu là khẩu hiệu kêu gọi đoàn kết quốc tế của Hồ Chí Minh? | Same-same | **Thay bằng PDF** (**XUNG ĐỘT NGHIÊM TRỌNG**: Cũ chọn "Vô sản các nước và các dân tộc bị áp bức trên thế giới đoàn kết lại", PDF-C5-32 chọn C "Nhân dân lao động các nước đoàn kết lại" (bản cũ còn lệch độ dài 1.86x). Ưu tiên SSOT PDF & cảnh báo đối chiếu giáo trình.) |
| `TTHCM-C5-020` | Quan điểm của Hồ Chí Minh về nguyên tắc ngoại giao là gì? | `PDF-C5-22` — Phương châm ngoại giao nào được Hồ Chí Minh nhắc đến trong cuộc … | Same-same | **Thay bằng PDF** (Cùng hỏi nguyên tắc/phương châm ngoại giao (bản cũ có phương án D "Dĩ bất biến, ứng vạn biến" gây tranh cãi 2 đáp án cùng đúng).) |
| `TTHCM-C6-052` | Hồ Chí Minh chỉ rõ: “Làm cách mạng để cải tạo xã hội cũ thành xã hội mới l… | `PDF-C6-26` — Nhận định “Sức có mạnh mới gánh được nặng và đi được xa. Người c… | Same-same | **Thay bằng PDF** (Cùng trích "Sức có mạnh mới gánh được nặng..." hỏi vai trò/nền tảng của đạo đức cách mạng.) |
| `TTHCM-C6-072` | Theo Hồ Chí Minh thì CON NGƯỜI: | `PDF-C6-47` — Theo Hồ Chí Minh, vai trò của con người là? | Same-same | **Thay bằng PDF** (Cùng hỏi vai trò của con người (vừa là mục tiêu vừa là động lực).) |
| `TTHCM-C6-076` | Theo Hồ Chí Minh, chữ “người” nghĩa là: | `PDF-C6-45` — Theo tư tưởng Hồ Chí Minh, chữ người, nghĩa hẹp là gia đình, anh… | Same-same | **Thay bằng PDF** (Cùng hỏi phạm vi chữ "người" (gia đình, đồng bào, loài người).) |
| `TTHCM-C6-079` | Theo Hồ Chí Minh thì HỌC để làm gì? | `PDF-C6-11` — Nhận định “Học để làm việc, học để làm người, học để làm cán bộ”… | Same-same | **Thay bằng PDF** (Cùng xoay quanh câu "Học để làm việc, làm người, làm cán bộ".) |
| `TTHCM-C6-088` | Con người theo quan điểm Hồ Chí Minh là: | `PDF-C6-47` — Theo Hồ Chí Minh, vai trò của con người là? | Same-same | **Thay bằng PDF** (Cùng hỏi vai trò con người ("vốn quý nhất, nhân tố quyết định").) |
| `TTHCM-C1-003` | Chọn phương án đúng điền vào dấu ba chấm “Tư tưởng Hồ Chí Minh là một … về… | `PDF-C1-08` — Quan niệm “Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn d… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C1-003 điền trật tự từ "toàn diện và sâu sắc"; PDF-C1-08 hỏi Đại hội XI. |
| `TTHCM-C1-013` | “Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, ngư… | `PDF-C2-50` — Điền vào chỗ trống cho nhận định sau đây: “Dân tộc ta, nhân dân … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C1-013 hỏi văn kiện (Điếu văn 9/9/1969); PDF-C1-02/C2-50 điền khuyết. |
| `TTHCM-C1-016` | Tổ chức UNESCO ra Nghị quyết công nhận Hồ Chí Minh là anh hùng giải phóng … | `PDF-C1-07` — Nghị quyết của UNESCO (1987) đã vinh danh Chủ tịch Hồ Chí Minh l… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C1-016 hỏi năm UNESCO ra nghị quyết (1987); PDF-C1-07 hỏi nội dung danh hiệu. |
| `TTHCM-C1-033` | Vế “mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng … | `PDF-C1-08` — Quan niệm “Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn d… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C1-033 phân tích ý nghĩa vế "mãi mãi soi đường"; PDF-C1-08 hỏi mốc Đại hội. |
| `TTHCM-C1-056` | Nghị quyết 24C/18.65 của UNESCO (năm 1987) quyết định kỷ niệm 100 năm Ngày… | `PDF-C1-07` — Nghị quyết của UNESCO (1987) đã vinh danh Chủ tịch Hồ Chí Minh l… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C1-056 kiểm tra số hiệu 24C/18.65 + năm kỷ niệm 100 năm (1990) + danh hiệu. |
| `TTHCM-C2-032` | Hồ Chí Minh tiếp xúc với bản Luận cương của Lênin về vấn đề dân tộc và thu… | `PDF-C2-10` — Hồ Chí Minh đã phát hiện ra phương hướng đấu tranh giải phóng dâ… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C2-032 hỏi thời gian/địa điểm đọc Luận cương (7/1920, Paris); PDF-C2-10 hỏi sự kiện. |
| `TTHCM-C2-041` | Ai là người đã có công lớn trong việc cứu Hồ Chí Minh ra khỏi nhà tù của t… | `PDF-C2-27` — Nguyễn Ái Quốc đã thoát khỏi nhà tù thực dân Anh ở Hồng Kông (19… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C2-041 hỏi đích danh luật sư Lôdơbai; PDF-C2-27 tổng hợp 3 yếu tố thoát tù. |
| `TTHCM-C2-045` | Ai là người được Hồ Chí Minh truyền đạt chỉ thị: “Lúc này thời cơ thuận lợ… | `PDF-C3-04` — “Dù hy sinh tới đâu, dù phải đốt cháy cả dãy Trường Sơn cũng phả… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C2-045 hỏi người nhận chỉ thị (Võ Nguyên Giáp); PDF-C3-04 hỏi thời gian (1945). |
| `TTHCM-C2-051` | Chọn phương án SAI. Giá trị truyền thống của dân tộc Việt Nam được Hồ Chí … | `PDF-C2-39` — Trong các giá trị truyền thống dân tộc Việt Nam tác động tới sự … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C2-051 tìm phương án SAI về truyền thống dân tộc; PDF-C2-39 hỏi truyền thống quan trọng nhất. |
| `TTHCM-C2-052` | Nguyễn Tất Thành lên con tàu Amiral Latouche-Tréville để tìm đường cứu nướ… | `PDF-C2-11` — Nguyễn Tất Thành lần đầu tiên đặt chân lên đất nước Pháp vào thờ… | Giữ cả 2 | **Giữ cả hai** — Khác mốc sự kiện: C2-052 rời bến Nhà Rồng (5/6/1911); PDF-C2-11 đặt chân lên Pháp (6/7/1911). |
| `TTHCM-C2-069` | Khi nghiên cứu về cách mạng tư sản Mỹ (1776) và cách mạng tư sản Pháp (178… | `PDF-C3-15` — Chọn từ thích hợp điền vào chỗ trống sau: “Cách mệnh Pháp cũng n… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C2-069 hỏi nhận định "cách mạng không đến nơi"; PDF-C3-15 điền khuyết "cách mệnh tư bản". |
| `TTHCM-C3-002` | Hồ Chí Minh nói “Không có gì quý hơn độc lập, tự do” vào thời gian nào, tr… | `PDF-C3-05` — Khi đế quốc tiến hành chiến lược “Chiến tranh cục bộ” và mở rộng… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C3-002 hỏi năm & bối cảnh (1966); PDF-C3-05 hỏi chân lý thời đại được nêu. |
| `TTHCM-C3-080` | Nội dung “độc lập dân tộc phải gắn liền với thống nhất và toàn vẹn lãnh th… | `PDF-C3-10` — Hồ Chí Minh khẳng định: “Đồng bào Nam Bộ là dân nước Việt Nam. S… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C3-080 nhận diện luận điểm toàn vẹn lãnh thổ; PDF-C3-10 hỏi năm phát biểu (1946). |
| `TTHCM-C3-082` | Khẩu hiệu “Không có gì quý hơn độc lập, tự do” (17/7/1966) mang tầm vóc th… | `PDF-C3-05` — Khi đế quốc tiến hành chiến lược “Chiến tranh cục bộ” và mở rộng… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi (mức VD): C3-082 phân tích tầm vóc thời đại của khẩu hiệu; PDF-C3-05 hỏi nhận biết. |
| `TTHCM-C3-085` | Bằng hình tượng “con đỉa hai vòi” (một vòi bám vào vô sản chính quốc, một … | `PDF-C2-24` — Hãy điền vào chỗ trống thích hợp: “Chủ nghĩa tư bản là một con đ… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi (mức VD): C3-085 phân tích ý nghĩa hình tượng "con đỉa hai vòi"; PDF-C2-24/C3-28 điền từ/tác phẩm. |
| `TTHCM-C3-086` | Vì sao Hồ Chí Minh khẳng định cách mạng giải phóng dân tộc ở Việt Nam **tấ… | `PDF-C3-14` — Theo tư tưởng Hồ Chí Minh, cách mạng giải phóng dân tộc muốn thắ… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi (mức VD): C3-086 giải thích *vì sao tất yếu* theo con đường vô sản; PDF-C3-14 hỏi tên con đường. |
| `TTHCM-C3-087` | Trong quan điểm về lực lượng của cách mạng giải phóng dân tộc, mối quan hệ… | `PDF-C3-24` — Theo Hồ Chí Minh, nền tảng của lực lượng cách mạng giải phóng dâ… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi (mức VD): C3-087 phân tích quan hệ toàn dân tộc – liên minh công–nông; PDF-C3-24 hỏi nền tảng. |
| `TTHCM-C3-096` | Bốn đặc trưng cơ bản của xã hội xã hội chủ nghĩa theo Tư tưởng Hồ Chí Minh… | `PDF-C3-37` — Đặc trưng cơ bản của xã hội xã hội chủ nghĩa theo tư tưởng Hồ Ch… | Giữ cả 2 | **Giữ cả hai** — Khác mức độ: C3-096 mô tả nội hàm 4 lĩnh vực đặc trưng CNXH; PDF-C3-37 liệt kê tên các mặt. |
| `TTHCM-C3-100` | Mối quan hệ biện chứng giữa **độc lập dân tộc** và **chủ nghĩa xã hội** tr… | `PDF-C3-53` — Điền từ thích hợp vào chỗ trống nhận định sau đây: Độc lập dân t… | Giữ cả 2 | **Giữ cả hai** — Khác mức độ: C3-100 tổng hợp cả hai vế biện chứng ĐLDT ↔ CNXH; PDF-C3-53/54 tách từng vế. |
| `TTHCM-C4-008` | Hồ Chí Minh nhận định: sự ra đời của Đảng Cộng sản Việt Nam là kết quả của: | `PDF-C4-04` — Yếu tố nào sau đây là sự sáng tạo của Hồ Chí Minh trong quy luật… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C4-008 hỏi công thức đủ 3 yếu tố ra đời Đảng; PDF-C4-04 hỏi riêng yếu tố sáng tạo (phong trào yêu nước). |
| `TTHCM-C4-012` | Theo Tư tưởng Hồ Chí Minh, bản chất Nhà nước Việt Nam: | `PDF-C4-34` — Nhà nước Việt Nam có bản chất giai cấp công nhân thống nhất với … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C4-012 hỏi đặc trưng thống nhất bản chất Nhà nước; PDF-C4-34 hỏi nguyên nhân của sự thống nhất. |
| `TTHCM-C4-017` | Tính nhân dân, tính dân tộc của Nhà nước ta thể hiện ở nội dung nào? | `PDF-C4-33` — Nội dung nào dưới đây không thể hiện bản chất giai cấp công nhân… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C4-017 hỏi biểu hiện tính nhân dân–dân tộc; PDF-C4-33 hỏi phương án KHÔNG thuộc bản chất GCCN. |
| `TTHCM-C4-020` | Hiến pháp năm 1946 của nước Việt Nam Dân chủ Cộng hòa, Trưởng ban dự thảo … | `PDF-C4-46` — Ở cương vị Chủ tịch nước, Hồ Chí Minh đã tham gia bao nhiêu lần … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C4-020 hỏi Trưởng ban dự thảo Hiến pháp 1946; PDF-C4-46 hỏi số lần tham gia soạn thảo. |
| `TTHCM-C5-016` | Theo Hồ Chí Minh, kết hợp sức mạnh dân tộc với sức mạnh thời đại là: | `PDF-C5-23` — Để tạo nên sức mạnh tổng hợp cho cách mạng Việt Nam, theo Hồ Chí… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C5-016 giải thích thực chất (CN yêu nước + CN quốc tế vô sản); PDF-C5-23 hỏi cách tạo sức mạnh tổng hợp. |
| `TTHCM-C5-017` | Chọn phương án đúng điền vào chỗ trống để hoàn chỉnh câu thơ của Hồ Chí Mi… | `PDF-C5-34` — Hồ Chí Minh muốn nhấn mạnh đến lực lượng cách mạng nào trong đoà… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C5-017 điền câu thơ "Bốn phương vô sản"; PDF-C5-34 hỏi lực lượng đoàn kết thể hiện qua bài thơ. |
| `TTHCM-C6-008` | Điền vào chỗ trống để hoàn thiện định nghĩa văn hóa của Hồ Chí Minh: “Vì l… | `PDF-C6-01` — Quan niệm văn hóa là “Sự tổng hợp của mọi phương thức sinh hoạt … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-008 điền "các phương thức sử dụng"; PDF-C6-01 hỏi tên tác phẩm (*Nhật ký trong tù*). |
| `TTHCM-C6-027` | Theo Hồ Chí Minh, những phẩm chất đạo đức cơ bản của con người Việt Nam tr… | `PDF-C6-39` — Trong tư tưởng Hồ Chí Minh, chuẩn mực đạo đức cách mạng nào được… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-027 liệt kê trọn bộ 4 chuẩn mực; PDF-C6-39 hỏi chuẩn mực cốt lõi hằng ngày. |
| `TTHCM-C6-034` | Nguyên tắc xây dựng đạo đức mới theo quan điểm của Tư tưởng Hồ Chí Minh ba… | `PDF-C6-41` — Theo Hồ Chí Minh, nguyên tắc xây dựng đạo đức mới giữ vị trí hàn… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-034 liệt kê đủ 3 nguyên tắc; PDF-C6-41 hỏi nguyên tắc hàng đầu. |
| `TTHCM-C6-038` | Câu nói: “Cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong” đư… | `PDF-C6-34` — “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tran… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-038 hỏi tác phẩm (*Đạo đức cách mạng*, 1958); PDF-C6-34 hỏi tác giả. |
| `TTHCM-C6-054` | Hồ Chí Minh chỉ rõ: “Vì muốn giải phóng cho dân tộc, giải phóng cho loài n… | `PDF-C6-28` — Nhận định “vì muốn giải phóng cho dân tộc, giải phóng cho loài n… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-054 hỏi nhóm nội dung (vai trò đạo đức); PDF-C6-28 hỏi tác phẩm (*Sửa đổi lối làm việc*, 1947). |
| `TTHCM-C6-071` | Hồ Chí Minh nói: “Học để làm việc, làm người, làm cán bộ; Học để phụng sự … | `PDF-C6-11` — Nhận định “Học để làm việc, học để làm người, học để làm cán bộ”… | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-071 hỏi nhóm chuẩn mực đạo đức; PDF-C6-11 hỏi mục đích việc học. |
| `TTHCM-C6-084` | Câu nói: “Một dân tộc dốt là một dân tộc yếu” được trích từ bài viết nào c… | `PDF-C6-07` — Hồ Chí Minh nhấn mạnh “Một dân tộc dốt là một dân tộc yếu” nhân … | Giữ cả 2 | **Giữ cả hai** — Khác góc hỏi: C6-084 hỏi tên bài viết (*Những nhiệm vụ cấp bách...*); PDF-C6-07 hỏi ngày sự kiện (3/9/1945). |

### 4.2. Trùng lặp nội bộ trong phần còn lại của Ngân hàng cũ
Tổng số câu cũ bị loại do trùng nội bộ: **14** câu.

| ID cũ bị loại | ID cũ giữ lại | Tóm tắt | Hành động |
| :--- | :--- | :--- | :--- |
| `TTHCM-C1-018` | `TTHCM-C1-002` | Thuật ngữ “Tư tưởng Hồ Chí Minh” được dùng theo nghĩa nào? | **Xóa bản thừa** — Trùng hoàn toàn câu hỏi với C1-002 (mà C1-002 đã được đưa vào nhóm Same-same thay bằng PDF-C1-13). |
| `TTHCM-C1-020` | `TTHCM-C1-012` | Khái niệm tư tưởng Hồ Chí Minh được Đảng ta chính thức sử dụng vào thời gi… | **Xóa bản thừa** — Trùng hoàn toàn với C1-012 (cùng hỏi năm chính thức sử dụng khái niệm TTHCM: 1991). Giữ C1-012. |
| `TTHCM-C1-064` | `TTHCM-C1-049` | Trong một bài trắc nghiệm, câu hỏi ghi: “Hệ thống quan điểm toàn diện và s… | **Xóa bản thừa** — Trùng kịch bản/ý kiểm tra với C1-049 (lỗi gán ngược định nghĩa ĐH XI vào ĐH VII). Giữ C1-049. |
| `TTHCM-C2-002` | `TTHCM-C2-058` | Hồ Chí Minh thành lập Hội Việt Nam cách mạng thanh niên vào năm nào? | **Xóa bản thừa** — Trùng nội dung với C2-058 (thành lập Hội VNCMTN: 1925 vs tháng 6/1925). Giữ C2-058 vì chính xác hơn (tháng/năm). |
| `TTHCM-C2-030` | `TTHCM-C2-027` | Ai là người đã định hướng tư tưởng yêu nước và chí hướng cứu nước ngay từ … | **Xóa bản thừa** — Gần trùng với C2-027 (cùng hỏi ảnh hưởng từ cụ Nguyễn Sinh Sắc thời niên thiếu). Giữ C2-027. |
| `TTHCM-C2-068` | `TTHCM-C2-042` | Sau hành trình tìm đường cứu nước, Bác Hồ về nước trực tiếp lãnh đạo cách … | **Xóa bản thừa** — Trùng hoàn toàn với C2-042 (ngày Bác về nước trực tiếp lãnh đạo CM: 28/01/1941). Giữ C2-042. |
| `TTHCM-C3-060` | `TTHCM-C3-049` | “Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng … | **Xóa bản thừa** — Trùng hoàn toàn với C3-049 (cùng trích câu mở đầu Tuyên ngôn Độc lập 1945). Giữ C3-049. |
| `TTHCM-C3-064` | `TTHCM-C3-023` | Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn thắng lợi phải: | **Xóa bản thừa** — Trùng hoàn toàn với C3-023 (CMGPDT muốn thắng lợi phải có Đảng của GCCN lãnh đạo). Giữ C3-023. |
| `TTHCM-C3-075` | `TTHCM-C3-046` | Theo Hồ Chí Minh, đặc trưng nổi bật về chính trị của chủ nghĩa xã hội là g… | **Xóa bản thừa** — Trùng hoàn toàn với C3-046 (đặc trưng chính trị nổi bật của CNXH: dân chủ triệt để). Giữ C3-046. |
| `TTHCM-C3-101` | `TTHCM-C3-077` | Trong hai nhiệm vụ chiến lược của thời kỳ quá độ là “cải tạo xã hội cũ” và… | **Xóa bản thừa** — Trùng ý cốt lõi với C3-077 (mối quan hệ cải tạo cũ – xây mới). Giữ C3-077 (giữ nguyên câu chuẩn pdf-500). |
| `TTHCM-C6-015` | `TTHCM-C6-022` | Luận điểm nào Hồ Chí Minh đề cập đến vị trí, vai trò của văn hóa? | **Xóa bản thừa** — Cặp gương đảo chiều với C6-022 (cùng gắn "Văn hóa nghệ thuật cũng là một mặt trận" ↔ "Vị trí và vai trò của văn hóa"). Giữ C6-022. |
| `TTHCM-C6-030` | `TTHCM-C6-099` | Theo Hồ Chí Minh “Chính” được biểu hiện trong mối quan hệ: | **Xóa bản thừa** — Trùng hoàn toàn với C6-099 (phẩm chất "Chính" trong 3 mối quan hệ). Giữ C6-099 (văn phong rõ hơn, không dính lỗi). |
| `TTHCM-C6-060` | `TTHCM-C6-106` | Hồ Chí Minh nói: “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đ… | **Xóa bản thừa** — Cùng trích "Đạo đức cách mạng không phải trên trời sa xuống..."; C6-106 hỏi chính xác tên nguyên tắc (Tu dưỡng đạo đức suốt đời), sắc nét hơn C6-060. |
| `TTHCM-C6-089` | `TTHCM-C6-026` | Theo Hồ Chí Minh, yếu tố nào sau đây “là gốc của người cách mạng”? | **Xóa bản thừa** — Trùng ý "đạo đức là gốc của người cách mạng" với C6-026 (C6-026 còn đặt tương quan đức – tài hay hơn). Giữ C6-026. |

## 5. Danh sách Chi tiết Câu cũ Có lỗi

### 5.1. `[NGHIÊM TRỌNG]` Sai kiến thức / mâu thuẫn đáp án với PDF chuẩn hoặc giáo trình

**A. Các câu xung đột trực tiếp giữa bản cũ và SSOT PDF (đã xếp thay bằng PDF, nêu rõ để bạn rà duyệt cuối):**

- **`TTHCM-C1-002` ↔ `PDF-C1-13`:** Mâu thuẫn đáp án: Bản cũ chọn "Là tư tưởng đại diện cho ý chí, nguyện vọng của một giai cấp, một dân tộc" (chuẩn GT 2021 Ch.I), còn SSOT PDF-C1-13 chọn **D** ("Tư tưởng của một nhà tư tưởng phản ánh và vạch đường đi cho thế giới."). Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**.
- **`TTHCM-C2-050` ↔ `PDF-C4-15`:** Khác biệt trích dẫn nguyên văn: Bản cũ ghi "Chủ nghĩa Mác – Lênin", SSOT PDF-C4-15 giữ đúng nguyên văn *Đường Kách mệnh* (1927) là **"chủ nghĩa Lênin"**. Bản PDF chuẩn xác hơn về mặt trích dẫn gốc.
- **`TTHCM-C3-024` ↔ `PDF-C3-31`:** Khác biệt thuật ngữ: Bản cũ ghi "chính trị và vũ trang", SSOT PDF-C3-31 chọn **B** ("Chính trị và quân sự") dù PDF-C3-32 ngay sau vẫn dùng "lực lượng vũ trang và đấu tranh vũ trang". Ưu tiên PDF theo SSOT, đề nghị người dùng lưu ý.
- **`TTHCM-C5-007` ↔ `PDF-C5-12`:** Mâu thuẫn số lượng nguyên tắc Mặt trận: Bản cũ ghi **3 nguyên tắc** (khớp Giáo trình Bộ GD&ĐT 2021 Chương V), còn SSOT PDF-C5-12 chọn **C. 4 nguyên tắc**. Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**.
- **`TTHCM-C5-019` ↔ `PDF-C5-32`:** Mâu thuẫn đáp án nghiêm trọng: Bản cũ chọn "Vô sản các nước và các dân tộc bị áp bức trên thế giới đoàn kết lại" (lời kêu gọi gốc của Quốc tế Cộng sản/V.I. Lênin năm 1920), còn SSOT PDF-C5-32 chọn **C** ("Nhân dân lao động các nước đoàn kết lại"). Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**.

**B. Câu cũ giữ lại nhưng có vấn đề học thuật cần xử lý (`[NGHIÊM TRỌNG]`):**

- **`TTHCM-C3-014`** (chuong3/doc-lap-dan-toc): *Vấn đề dân tộc trong Tư tưởng Hồ Chí Minh là sự kết hợp nhuần nhuyễn giữa:*
  - Lý do: Nhận định gây tranh cãi học thuật: "Vấn đề dân tộc trong TTHCM là sự kết hợp nhuần nhuyễn giữa: B. Chủ nghĩa dân tộc và chủ nghĩa yêu nước" (trong giáo trình chuẩn Bộ GD&ĐT thường nhấn mạnh *chủ nghĩa yêu nước chân chính* với *chủ nghĩa quốc tế vô sản* / *vấn đề dân tộc thuộc địa*, chứ không tách "chủ nghĩa dân tộc" và "chủ nghĩa yêu nước" thành hai vế riêng rẽ).
  - Đề xuất: Cần người dùng duyệt: (a) sửa đáp án & câu dẫn theo đúng Giáo trình Bộ GD&ĐT 2021/2026 (chủ nghĩa yêu nước chân chính và chủ nghĩa quốc tế vô sản), hoặc (b) xóa bỏ.

### 5.2. `[CẦN SỬA]` Lỗi kỹ thuật trắc nghiệm, lỗi shuffle, diễn đạt hoặc chính tả

Tổng số câu cũ giữ lại có gắn cờ `[CẦN SỬA]`: **36** câu (trong đó có **21 câu** nhắc trực tiếp chữ cái `phương án A/B/C/D` trong `explanation`, hỏng khi web đảo phương án!).

| ID cũ | Chương/Mục | Lý do | Phương án sửa đề xuất |
| :--- | :--- | :--- | :--- |
| `TTHCM-C1-021` | `chuong1/khai-niem-dh11` | Diễn đạt câu dẫn hơi lỏng: "Mục đích tư tưởng Hồ Chí Minh là gì?" (dễ nhầm về chủ thể của mục đích). | Chỉnh câu dẫn thành: "Mục tiêu bao trùm, xuyên suốt của Tư tưởng Hồ Chí Minh là gì?". |
| `TTHCM-C1-043` | `chuong1/khai-niem-dh11` | Lỗi kỹ thuật trắc nghiệm (từ cực đoan không cân bằng): Phương án sai chứa >=2 từ cực đoan không cân bằng: ["A:['thay thế hoàn toàn', 'hoàn toàn']", "B:['mọi']"]. | Biên tập lại phương án nhiễu bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `tách rời hoàn toàn`, `duy nhất`) để tăng độ nhiễu. |
| `TTHCM-C1-046` | `chuong1/khai-niem-dh11` | Lỗi kỹ thuật trắc nghiệm (từ cực đoan không cân bằng): Phương án sai chứa >=2 từ cực đoan không cân bằng: ["C:['tách rời hoàn toàn', 'hoàn toàn']"]. | Biên tập lại phương án nhiễu bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `tách rời hoàn toàn`, `duy nhất`) để tăng độ nhiễu. |
| `TTHCM-C1-055` | `chuong1/nhan-thuc-dai-hoi` | Ba phương án nhiễu đều chứa từ tuyệt đối/phủ định mạnh ("bác bỏ toàn bộ", "hoàn toàn không", "chưa từng"), dễ lộ đáp án đúng. | Viết mềm lại 3 phương án nhiễu bằng các lỗi lịch sử tinh vi hơn. |
| `TTHCM-C1-063` | `chuong1/nhan-thuc-dai-hoi` | Lỗi kỹ thuật trắc nghiệm (từ cực đoan không cân bằng): Phương án sai chứa từ tuyệt đối hóa (nhẹ): ["D:['duy nhất']"]. | Biên tập lại phương án nhiễu bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `tách rời hoàn toàn`, `duy nhất`) để tăng độ nhiễu. |
| `TTHCM-C2-041` | `chuong2/qua-trinh-phan-ki` | Không đồng nhất phiên âm tên riêng với SSOT PDF (`Lôdơbai` vs `Lôdobi` ở PDF-C2-27). | Ghi chú mở ngoặc `(Lôdobi / Frank Loseby)` trong giải thích để người học không bối rối. |
| `TTHCM-C2-061` | `chuong2/qua-trinh-phan-ki` | Lỗi dấu câu trong trích dẫn gốc: "hỡi đồng bào bị đọa đày đau khổ?" (dùng dấu hỏi `?` thay vì dấu chấm than `!`). | Sửa `?` thành `!` đúng nguyên văn bài *Con đường dẫn tôi đến với chủ nghĩa Mác – Lênin* (4/1960). |
| `TTHCM-C2-069` | `chuong2/co-so-thuc-tien` | Lỗi chính tả trong `explanation`: viết "tước lục công nông" thay vì "tước lột công nông" (trùng kiểu lỗi OCR từ PDF gốc). | Sửa thành "tước lột công nông" trong `explanation`. |
| `TTHCM-C3-001` | `chuong3/doc-lap-dan-toc` | Phương án A/B/C/D quá sát chữ (chỉ khác "Nước nhà" vs "Nước" và thêm "tự do"), có thể gây tranh cãi máy móc. | Sửa các phương án nhiễu phân biệt rõ hơn về nội dung hoặc nêu rõ "Chọn nguyên văn phát biểu năm 1946...". |
| `TTHCM-C3-034` | `chuong3/chu-nghia-xa-hoi` | Câu dẫn quá chung chung ("Tìm luận điểm KHÔNG ĐÚNG với Tư tưởng Hồ Chí Minh") không nêu chủ đề công nghiệp hóa. | Bổ sung chủ đề vào câu dẫn: "Tìm luận điểm KHÔNG ĐÚNG với Tư tưởng Hồ Chí Minh về công nghiệp hóa ở Việt Nam:". |
| `TTHCM-C3-041` | `chuong3/chu-nghia-xa-hoi` | Lộ đáp án kiểu bao hàm tập hợp: phương án A liệt kê đầy đủ 3 vế trong khi B/C/D chỉ là tập con ngắn hơn của A. | Thay 3 phương án nhiễu bằng các mệnh đề có độ dài và số ý tương đương (hoặc đổi sang câu dẫn "nhận định nào KHÔNG thuộc trở lực"). |
| `TTHCM-C3-096` | `chuong3/chu-nghia-xa-hoi` | Ba phương án nhiễu đều chứa từ thu hẹp/thừa ("tập trung riêng", "đề cập riêng", "cồng kềnh"), dễ loại trừ cơ học. | Viết lại 3 phương án nhiễu cân đối hơn về sắc thái trung tính. |
| `TTHCM-C4-004` | `chuong4/dang-cong-san` | Mốc ngày "03/02/1930" là ngày kỷ niệm do Đại hội III (1960) ấn định; Hội nghị hợp nhất thực tế diễn ra từ 6/1 đến 7/2/1930 (tuy phần `explanation` có nói rõ nhưng câu dẫn có thể gây hiểu nhầm). Đồng thời có giao thoa nhẹ với môn Lịch sử Đảng. | Diễn đạt rõ trong câu dẫn: "Ngày kỷ niệm thành lập Đảng Cộng sản Việt Nam (do Đại hội III ấn định) và địa điểm hợp nhất là:". |
| `TTHCM-C6-001` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án C']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-003` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-005` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-007` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-009` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-016` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-018` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-024` | `chuong6/van-hoa` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-024` | `chuong6/van-hoa` | Hai phương án A (`Chức năng, vị trí của văn hóa`) và B (`Vị trí và vai trò của văn hóa`) giao nhau về khái niệm "vị trí", dễ gây mơ hồ. | Tách rõ 4 phương án theo đúng 4 mục của Giáo trình (quan niệm / vai trò / tính chất / xây dựng nền văn hóa mới) hoặc chỉnh dứt điểm nội dung phương án B. |
| `TTHCM-C6-025` | `chuong6/van-hoa` | Dẫn chứng giữ gìn tiếng nói dân tộc có thể hiểu là *tính chất* (tính dân tộc) hoặc *xây dựng nền văn hóa mới* (cũng được nêu ở phần xây dựng văn hóa), hơi mơ hồ giữa A và C. | Làm rõ trong câu dẫn "nhằm trực tiếp nhấn mạnh nội dung nào trong ba *tính chất*..." hoặc thay nhiễu A thành phương án phân tách rạch ròi. |
| `TTHCM-C6-026` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án D']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-028` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-031` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-032` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án B']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-034` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-036` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án B']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-040` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án B']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-041` | `chuong6/dao-duc` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án B', 'phương án D']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-050` | `chuong6/dao-duc` | Lệch độ dài phương án (nhẹ, đều là từ ngắn): Lệch độ dài max/min=3.67 (lens=[3, 11, 8, 7], ans_idx=2). | Rà lại độ dài 4 phương án cho đồng đều hơn (tùy chọn nếu giữ nguyên dạng tên riêng/bút danh). |
| `TTHCM-C6-074` | `chuong6/con-nguoi` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án B']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-075` | `chuong6/con-nguoi` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-081` | `chuong6/con-nguoi` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-082` | `chuong6/con-nguoi` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |
| `TTHCM-C6-083` | `chuong6/con-nguoi` | Lỗi tương thích đảo phương án (shuffle): Giải thích nhắc trực tiếp chữ cái A/B/C/D: ['phương án A']. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch. | Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D. |

### 5.3. `[ĐỀ XUẤT XÓA]` Vụn vặt / lạc trọng tâm / trùng lặp nội bộ

**A. Lạc trọng tâm / chi tiết cơ học vụn vặt (2 câu):**

- **`TTHCM-C2-015`** (chuong2/co-so-thuc-tien): *Lăng Chủ tịch Hồ Chí Minh được khởi công xây dựng và khánh thành vào thời gian nào, ở đâu?* — Chi tiết sự kiện hậu thế vụn vặt (ngày khởi công 02/9/1973 và khánh thành 29/8/1975 Lăng Chủ tịch HCM), không thuộc trọng tâm lý luận & lịch sử tư tưởng POLI202.
- **`TTHCM-C2-029`** (chuong2/co-so-thuc-tien): *Bác Hồ kính yêu đã vĩnh biệt chúng ta vào giờ và ngày tháng năm nào?* — Chi tiết giờ mất cơ học (9h47 vs 9h45 ngày 02/9/1969) mang tính đố mẹo vụn vặt, không phù hợp mục tiêu ôn tập tư tưởng học phần POLI202 (cần lưu ý: có thể giữ nếu giảng viên hay hỏi).

**B. Trùng nội bộ trong ngân hàng cũ (14 câu):** Xem danh sách chi tiết tại **Bảng 4.2**.

### 5.4. Thẩm định riêng 72 Chùm ngữ liệu đọc hiểu (288 câu con)
- **Không so trùng với câu đơn** theo đúng quy tắc 3.3.4.
- **Kết quả kiểm tra tự động & cấu trúc:** **0 lỗi**.
  - 72/72 tiêu đề duy nhất, 72/72 URL duy nhất thuộc miền chính thống (`tulieuvankien.dangcongsan.vn`: 1, `special.nhandan.vn`: 1, `nhandan.vn`: 5, `xaydungchinhsach.chinhphu.vn`: 16, `baochinhphu.vn`: 49).
  - 100% đoạn ngữ liệu đánh số câu `(1)..(n)` liên tục, không cắt câu sau viết tắt, 100% `evidenceClauses` hợp lệ.
  - 288/288 câu con cân bằng đáp án tuyệt đối **`72A - 72B - 72C - 72D`**, cân bằng nhận thức **`144 TH + 144 VD`**, giải thích dài 390–745 ký tự (TB 546 ký tự), **0** giveaway, **0** từ cực đoan mất cân bằng, **0** lệch độ dài > 1.25, **0** nhắc chữ cái A/B/C/D trong giải thích.
- **Ghi chú nhỏ (không ảnh hưởng chức năng):** `POLI202-CL02` có `sourceDate` là `"Xuân Ất Tỵ 2025"` thay vì định dạng `DD/MM/YYYY`.
- **Phân bổ chùm theo chương:** C1=11, C2=11, C3=17 (trong đó 54/68 câu con nằm ở `chu-nghia-xa-hoi`, chỉ có 2 câu ở `doc-lap-dan-toc` và 2 ở `cm-giai-phong-dt`), C4=11, C5=8 *(mỏng nhất)*, C6=14.

## 6. Phân bổ Dự kiến Sau Hợp nhất & Các Điểm Cần Chốt Trước Giai đoạn 2

| Chương | Cũ (MCQ) | Trùng/Xóa | Giữ/Sửa (Cũ) | PDF SSOT | **MCQ Sau hợp nhất** | Chùm (câu con) | Trọng số đề (MCQ) | Đánh giá độ dày |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| Chương 1 | 86 | 17 | 69 | 25 | **94** | 11 (44) | 6 | Đầy đủ |
| Chương 2 | 99 | 16 | 83 | 50 | **133** | 11 (44) | 6 | Rất dày |
| Chương 3 | 102 | 28 | 74 | 60 | **134** | 17 (68) | 8 | Rất dày |
| Chương 4 | 20 | 6 | 14 | 51 | **65** | 11 (44) | 3 | Đầy đủ |
| Chương 5 | 20 | 10 | 10 | 51 | **61** | 8 (32) | 3 | Đầy đủ |
| Chương 6 | 111 | 13 | 98 | 54 | **152** | 14 (56) | 6 | Rất dày |
| **TỔNG** | **438** | **90** | **348** | **291** | **639** | **72 (288)** | **32** | **Tổng = 927 câu** |

**Nhận xét phân bổ & tác động tới cấu hình dự án:**
- **Chương 4 & Chương 5 tăng mạnh** (từ 20 → **65 câu** ở C4 và 20 → **61 câu** ở C5), giải quyết triệt để điểm mỏng nhất trước đây của ngân hàng câu đơn. Nếu chuyển sang Giai đoạn 2, cần nới ngưỡng `minCount/maxCount/expectedCount` trong `scripts/audit-tthcm.js` và cập nhật `bankSummary.totalQuestions` trong `src/data/subjects.js` + `heroLead` mô tả tổng số câu.
- **Lưu ý về độ phủ theo mức độ nhận thức (`NB/TH/VD`):** 291 câu PDF chưa có nhãn `sub`, `level`, `difficulty`, `cognitiveLevel`, `tag`, `explanation`. Ở Giai đoạn 2, chúng ta sẽ phân loại `sub`/`level`/`tag` theo đúng 16 mục `subs` hiện hành và bổ sung giải thích ngắn gọn chuẩn Giáo trình Bộ GD&ĐT gắn tiền tố **`[Giải thích bổ sung]`**.
- **Ghi nhận chương/mục còn mỏng:** Trong phần câu hỏi **chùm ngữ liệu**, Chương 5 chỉ có 8 chùm (mỏng nhất) và ở Chương 3 các mục `doc-lap-dan-toc` & `cm-giai-phong-dt` chỉ có 2 câu con mỗi mục (nghiêng nặng về `chu-nghia-xa-hoi` = 54 câu con).
- **Schema nhãn `source`:** Đề xuất thêm giá trị `"pdf_tron_bo"` cho 291 câu PDF và `"legacy"` (hoặc giữ `"pdf-500"`/`"generated"` + trường `sourceGroup: "legacy"`) cho câu cũ giữ lại — cần bạn xác nhận vì `scripts/audit-tthcm.js` hiện chỉ cho phép `{'pdf-500', 'generated'}`.

### Danh sách quyết định chờ bạn xác nhận trước khi chạy Giai đoạn 2
1. **Xử lý 8 câu PDF có phương án phụ thuộc vị trí (`Tất cả các phương án trên` / `Cả ba đáp án trên`):** Chọn **Phương án A** (thêm cờ `noShuffleOptions: true` trong `src/utils/random.js` để giữ nguyên bản 100% PDF) hay **Phương án B** (viết lại phương án D)?
2. **Kiểm tra 3 điểm mâu thuẫn học thuật giữa PDF chuẩn và GT 2021 / bản cũ:** `PDF-C1-13` (đáp án D vs `giai cấp, dân tộc`), `PDF-C5-12` (đáp án C = `4 nguyên tắc` vs `3 nguyên tắc` trong GT 2021), `PDF-C5-32` (đáp án C = `Nhân dân lao động...` vs `Vô sản tất cả các nước và các dân tộc bị áp bức...`). Bạn muốn giữ nguyên tuyệt đối đáp án PDF hay điều chỉnh câu nào?
3. **Xử lý `TTHCM-C3-014` (`[NGHIÊM TRỌNG]`):** Sửa đáp án & câu dẫn theo GT Bộ GD&ĐT hay xóa bỏ?
4. **Xử lý 2 câu vụn vặt (`TTHCM-C2-015`, `TTHCM-C2-029`):** Xác nhận xóa hay giữ lại?
5. **Xử lý nhãn `source`:** Gắn `source: "pdf_tron_bo"` cho PDF và `"legacy"` cho câu cũ (đồng thời cập nhật `VALID_SOURCES` trong `scripts/audit-tthcm.js`), hay giữ `pdf-500`/`generated` và thêm trường mới `origin`?
6. **Duyệt toàn bộ 14 câu xóa trùng nội bộ (Bảng 4.2) và 36 câu `[CẦN SỬA]` (Mục 5.2, gồm 21 câu sửa giải thích bỏ chữ cái A/B/C/D).**

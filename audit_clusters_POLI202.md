# BÁO CÁO KIỂM ĐỊNH & ĐỀ XUẤT SỬA CHỮA CÂU HỎI CHÙM MÔN TƯ TƯỞNG HỒ CHÍ MINH (`POLI202`)

> **Giai đoạn 1 — Báo cáo chờ duyệt.** *Chưa chỉnh sửa bất kỳ file dữ liệu gốc nào trong repository (`data/tthcm/`). Ngân hàng câu đơn (638 câu trong `chuong1.js`–`chuong6.js`) được giữ nguyên tuyệt đối.*

---

## 1. Tổng quan hiện trạng, Schema & Thống kê kiểm định

### 1.1. Phạm vi dữ liệu & Cơ chế hiển thị / bốc đề trên Zincate
- **Tổng số file dữ liệu câu hỏi chùm `POLI202`:** 7 file classic script đẩy vào `window.QUIZ_DATA.tthcm`:
  1. `data/tthcm/chum_ngu_lieu.js` (7 chùm: `CL01–CL04`, `CL10–CL12`)
  2. `data/tthcm/chum_ngu_lieu_mo_rong_1.js` (10 chùm: `CL13–CL22`, Chương I)
  3. `data/tthcm/chum_ngu_lieu_mo_rong_2.js` (10 chùm: `CL23–CL32`, Chương II)
  4. `data/tthcm/chum_ngu_lieu_mo_rong_3.js` (10 chùm: `CL33–CL42`, Chương III)
  5. `data/tthcm/chum_ngu_lieu_mo_rong_4.js` (4 chùm: `CL43–CL46`, Chương III)
  6. `data/tthcm/chum_ngu_lieu_mo_rong_5.js` (2 chùm: `CL61–CL62`, Chương VI)
  7. `data/tthcm/chum_ngu_lieu_mo_rong_6.js` (10 chùm: `CL63–CL72`, Chương VI)
- **Tổng quy mô:** **53 chùm × 4 câu con = 212 câu con** (trắc nghiệm 4 lựa chọn, không có dạng Đúng/Sai). Ngân hàng câu đơn ngoài phạm vi: **638 câu** (`chuong1`: 94, `chuong2`: 133, `chuong3`: 134, `chuong4`: 65, `chuong5`: 60, `chuong6`: 152).
- **Schema chuẩn hiện hành** (`src/data/subjects.js`, `src/services/data-service.js`, `src/utils/rich-text.js`):
  - *Cấp chùm:* `id`, `type: "passage_cluster"`, `topic`, `topics[]`, `difficulty`, `tag`, `title`, `passage` (đánh số mệnh đề `(1)...(n)` để UI tự highlight `evidenceClauses` sau khi nộp bài), `sourceTitle`, `sourceOrg`, `sourceDate`, `sourceUrl`, `source`, `takeaway`, `questions[4]`.
  - *Cấp câu con:* `id`, `clusterRole` (`nen-tang-ly-luan`, `ban-chat-dong-luc`, `van-dung-sang-tao`, `phan-bien-tong-hop`), `topic`, `sub`, `difficulty`, `cognitiveLevel`, `question`, `options[4]`, `answer` (`0..3`), `evidenceClauses[]`, `explanation`.
- **Cơ chế bốc đề (`src/features/exam/exam-engine.js`):** Mỗi đề thi thử `POLI202` rút 32 câu MCQ đơn (8,0đ) + **2 chùm ngữ liệu ngẫu nhiên** (`part2` + `part3`, mỗi chùm 4 câu × 0,25đ = 2,0đ), ưu tiên chùm ít xuất hiện gần đây (`recentExamIds`) và chỉ lọc theo `dynamicMatrix.allowedClusterTopics: ["chuong1", "chuong2", "chuong3", "chuong6"]`.

### 1.2. Phân loại 53 chùm theo 4 trạng thái kiểm định

| Trạng thái | Số chùm | Danh sách ID | Ghi chú chính |
| :--- | :---: | :--- | :--- |
| `[GIỮ NGUYÊN]` | 0 | — | Không có chùm nào đạt nguyên trạng vì 100% câu cũ vượt ngưỡng 16 tiếng/phương án, tỷ lệ đáp án dài nhất 53,8% và nhiều câu hỏng Khóa kép. |
| `[SỬA CÂU HỎI CON]` | 46 | 46 chùm (`CL01–CL04`, `CL10–CL14`, `CL16–CL20`, `CL22`, `CL24`, `CL26–CL30`, `CL32–CL46`, `CL61`, `CL63`, `CL65–CL72`) | Ngữ liệu nguồn chính thống, đủ metadata & URL; riêng **4 chùm trích Nghị quyết/Quy định Đảng đăng chính thức** (`CL01`, `CL03`, `CL04`, `CL11`) đề nghị người dùng xác nhận giữ làm chuẩn tham chiếu. |
| `[THIẾU NGUỒN / CẦN XÁC MINH]` | 6 | `CL15`, `CL21`, `CL23`, `CL25`, `CL31`, `CL64` | Có nguồn báo chí chính thống & URL nhưng dính sạn cắt ghép/chú thích (`CL15`: `[vi]`; `CL25`: `7 .`; `CL21`, `CL23`, `CL31`, `CL64`: lệch dấu ngoặc kép `"`). |
| `[CẦN THAY NGỮ LIỆU]` | 1 | `POLI202-CL62` | Trùng lặp **86,5%** (cùng 6 câu nguyên văn) với `POLI202-CL61`. Đề xuất thay bằng trích đoạn **Chỉ thị số 07-CT/TW (13/07/2026)** có sẵn trong thư mục cục bộ `TTHCM/`. |

### 1.3. Phân bổ theo 6 chương (chính & liên chương)

| Chương | Tên chương | Số chùm chính | Số chùm có gắn liên chương (`topics[]`) | Có trong `allowedClusterTopics`? |
| :--- | :--- | :---: | :---: | :---: |
| Chương I | Khái niệm, đối tượng, PPL & ý nghĩa | 11 | 15 | Có |
| Chương II | Cơ sở, quá trình hình thành & phát triển | 11 | 14 | Có |
| Chương III | Độc lập dân tộc & CNXH | 17 | 29 | Có |
| Chương IV | Đảng CSVN & Nhà nước | 0 | 15 | Không (chỉ liên chương) |
| Chương V | Đại đoàn kết DT & Đoàn kết QT | 0 | 14 | Không (chỉ liên chương) |
| Chương VI | Văn hóa, đạo đức, con người | 14 | 25 | Có |

### 1.4. So sánh chỉ số chất lượng: Trước vs Sau đề xuất (212 câu con)

| Tiêu chí đo lường | Ngân hàng cũ (212 câu) | Bản đề xuất mới (212 câu) | Ngưỡng mục tiêu |
| :--- | :---: | :---: | :---: |
| Hỏng Phép thử A — Che bài báo (*Thuần lý thuyết*) | **92/212 (43.4%)** | 0/212 (0%) | 0% |
| Hỏng Phép thử B — Bỏ môn TTHCM (*Thuần đọc hiểu*) | **99/212 (46.7%)** | 0/212 (0%) | 0% |
| Hỏng Phép thử C — Tháo cụm dẫn (*Ghép cơ học*) | **99/212 (46.7%)** | 0/212 (0%) | 0% |
| Độ dài phương án (min – TB – max tiếng) | 17 – **27.8** – 36 | 9 – **13.1** – 16 | 6–16 tiếng |
| Số câu có phương án > 16 tiếng | **212/212 (100%)** | 0/212 (0%) | 0% |
| Tỷ lệ câu lệch độ dài `max / min > 1,50` | 0/212 (0%) | 0/212 (0%) (max `1.5`) | 0% |
| Tỷ lệ đáp án đúng dài nhất (gồm đồng hạng) | **114/212 (53.8%)** | **49/212 (23.1%)** | ≤ 35% |
| Câu lặp tiền tố chung ≥ 3 tiếng ở cả 4 phương án | **52/212** (44 câu Q2 mở đầu `"Thống nhất giữa..."`) | 0/212 | 0 |
| Câu dính từ/cụm cấm khi đảo phương án | **1** (`POLI202-CL30-Q1`: `"tất cả"`) | 0 | 0 |
| Lỗi sai đáp án gốc so với giải thích | **1** (`POLI202-CL13-Q1`: `answer: 1` sai, đúng phải là `0`) | 0 | 0 |
| Phân bố vị trí đáp án gốc `[A, B, C, D]` | — | `[53, 53, 53, 53]` | Cân đối |
| Giải thích đủ 3 ý (*Từ bài báo / Áp dụng TTHCM / Loại nhiễu*) | 0/212 | 212/212 | 100% |

**Ghi chú học thuật & lỗi theo tầng ở câu cũ:**
- `nen-tang-ly-luan` (Q1): hỏng A = 47/53, hỏng B = 10/53, hỏng C = 47/53, đáp án dài nhất = 23/53.
- `ban-chat-dong-luc` (Q2): hỏng A = 40/53, hỏng B = 24/53, hỏng C = 40/53, đáp án dài nhất = 29/53.
- `van-dung-sang-tao` (Q3): hỏng A = 5/53, hỏng B = 30/53, hỏng C = 12/53, đáp án dài nhất = 30/53.
- `phan-bien-tong-hop` (Q4): hỏng A = 0/53, hỏng B = 35/53, hỏng C = 0/53, đáp án dài nhất = 32/53.

### 1.5. Tài liệu cục bộ ghi nhận từ `C:\Users\Admin\OneDrive\Documents\HNUE\TTHCM\`
- **Đối chiếu học thuật:** `GIÁO TRÌNH TƯ TƯỞNG HỒ CHÍ MINH (Dành cho ĐH không chuyên) 2026.pdf` (và bản `.txt` trong `work/text/`) cùng đề cương các chương.
- **Văn kiện chính thống mới chưa được khai thác làm chùm:**
  1. **Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị** (*về "Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới"*) — đã xác minh đưa tin trên *Báo Nhân Dân* và *Báo Điện tử Chính phủ*; **đề xuất dùng để thay thế ngữ liệu trùng của `POLI202-CL62`** (Chương VI — Đạo đức).
  2. **Chỉ thị số 10-CT/TW ngày 20/07/2026 của Ban Bí thư** (*về tăng cường giáo dục lý luận chính trị, lý tưởng cách mạng, đạo đức, lối sống, ý thức công dân trong hệ thống giáo dục quốc dân*) — ghi nhận làm nguồn dự phòng bổ sung cho Chương I / Chương VI.

---

## 2. Bảng kiểm định Khóa kép cho toàn bộ 212 câu hỏi cũ

*Quy ước:* **C** = Có (mắc lỗi ở phép thử tương ứng); **K** = Không (đạt phép thử tương ứng). Một câu chỉ đạt Khóa kép khi cả 3 cột là `K / K / K` và đáp ứng độ dài `6–16` tiếng.

| ID câu | Che báo làm được? (C/K) | Bỏ TTHCM làm được? (C/K) | Tháo "Theo bài báo" được? (C/K) | Tỷ lệ dài max/min (số tiếng) | Kết luận |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `POLI202-CL01-Q1` | C | C | C | 1.10 (20/22/22/20) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL01-Q2` | C | K | C | 1.00 (24/24/24/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (24-24 tiếng) |
| `POLI202-CL01-Q3` | K | K | K | 1.10 (31/31/34/32) | SỬA — Quá dài (31-34 tiếng) |
| `POLI202-CL01-Q4` | K | K | K | 1.11 (28/30/31/31) | SỬA — Quá dài (28-31 tiếng) |
| `POLI202-CL02-Q1` | C | C | C | 1.12 (25/26/25/28) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL02-Q2` | C | K | C | 1.07 (30/28/28/29) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (28-30 tiếng) |
| `POLI202-CL02-Q3` | K | C | K | 1.07 (31/31/30/32) | SỬA — Thuần đọc hiểu (B); Quá dài (30-32 tiếng) |
| `POLI202-CL02-Q4` | K | K | K | 1.10 (29/31/31/32) | SỬA — Quá dài (29-32 tiếng) |
| `POLI202-CL03-Q1` | C | C | C | 1.08 (26/27/25/25) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL03-Q2` | C | C | C | 1.08 (25/24/26/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL03-Q3` | K | C | K | 1.10 (29/32/29/31) | SỬA — Thuần đọc hiểu (B); Quá dài (29-32 tiếng) |
| `POLI202-CL03-Q4` | K | K | K | 1.11 (29/28/31/30) | SỬA — Quá dài (28-31 tiếng) |
| `POLI202-CL04-Q1` | C | K | C | 1.04 (26/26/26/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL04-Q2` | C | C | C | 1.07 (30/31/32/31) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL04-Q3` | K | C | K | 1.13 (32/33/34/36) | SỬA — Thuần đọc hiểu (B); Quá dài (32-36 tiếng) |
| `POLI202-CL04-Q4` | K | C | K | 1.03 (33/33/34/33) | SỬA — Thuần đọc hiểu (B); Quá dài (33-34 tiếng) |
| `POLI202-CL10-Q1` | C | K | C | 1.09 (25/25/24/23) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-25 tiếng) |
| `POLI202-CL10-Q2` | C | K | C | 1.13 (26/23/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-26 tiếng) |
| `POLI202-CL10-Q3` | K | C | C | 1.15 (28/31/29/27) | SỬA — Thuần đọc hiểu (B); Ghép cơ học (C); Quá dài (27-31 tiếng) |
| `POLI202-CL10-Q4` | K | K | K | 1.07 (30/32/31/31) | SỬA — Quá dài (30-32 tiếng) |
| `POLI202-CL11-Q1` | C | K | C | 1.24 (17/19/20/21) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (17-21 tiếng) |
| `POLI202-CL11-Q2` | C | C | C | 1.04 (24/23/24/24) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL11-Q3` | K | C | K | 1.07 (30/30/31/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL11-Q4` | K | C | K | 1.04 (28/28/27/27) | SỬA — Thuần đọc hiểu (B); Quá dài (27-28 tiếng) |
| `POLI202-CL12-Q1` | C | K | C | 1.11 (19/21/19/21) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (19-21 tiếng) |
| `POLI202-CL12-Q2` | C | K | C | 1.24 (23/21/26/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (21-26 tiếng) |
| `POLI202-CL12-Q3` | K | C | K | 1.07 (28/30/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-30 tiếng) |
| `POLI202-CL12-Q4` | K | C | K | 1.03 (29/30/30/30) | SỬA — Thuần đọc hiểu (B); Quá dài (29-30 tiếng) |
| `POLI202-CL13-Q1` | C | K | C | 1.13 (26/24/25/27) | SỬA — Sai đáp án gốc; Thuần lý thuyết (A); Ghép cơ học (C) |
| `POLI202-CL13-Q2` | C | C | C | 1.09 (23/24/25/25) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL13-Q3` | K | K | K | 1.07 (32/31/32/30) | SỬA — Quá dài (30-32 tiếng) |
| `POLI202-CL13-Q4` | K | C | K | 1.06 (34/32/34/33) | SỬA — Thuần đọc hiểu (B); Quá dài (32-34 tiếng) |
| `POLI202-CL14-Q1` | C | K | C | 1.13 (25/26/25/23) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-26 tiếng) |
| `POLI202-CL14-Q2` | K | K | K | 1.03 (30/29/29/30) | SỬA — Quá dài (29-30 tiếng) |
| `POLI202-CL14-Q3` | K | C | K | 1.00 (31/31/31/31) | SỬA — Thuần đọc hiểu (B); Quá dài (31-31 tiếng) |
| `POLI202-CL14-Q4` | K | C | K | 1.03 (30/31/31/30) | SỬA — Thuần đọc hiểu (B); Quá dài (30-31 tiếng) |
| `POLI202-CL15-Q1` | C | K | C | 1.08 (27/27/25/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-27 tiếng) |
| `POLI202-CL15-Q2` | C | K | C | 1.12 (28/29/26/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-29 tiếng) |
| `POLI202-CL15-Q3` | K | C | K | 1.15 (31/30/31/27) | SỬA — Thuần đọc hiểu (B); Quá dài (27-31 tiếng); Sạn trích đoạn |
| `POLI202-CL15-Q4` | K | C | K | 1.07 (28/29/30/29) | SỬA — Thuần đọc hiểu (B); Quá dài (28-30 tiếng); Sạn trích đoạn |
| `POLI202-CL16-Q1` | K | K | K | 1.12 (29/28/26/27) | SỬA — Quá dài (26-29 tiếng) |
| `POLI202-CL16-Q2` | K | K | K | 1.11 (30/27/29/27) | SỬA — Quá dài (27-30 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL16-Q3` | K | C | C | 1.10 (31/32/34/33) | SỬA — Thuần đọc hiểu (B); Ghép cơ học (C); Quá dài (31-34 tiếng) |
| `POLI202-CL16-Q4` | K | C | K | 1.10 (34/33/31/34) | SỬA — Thuần đọc hiểu (B); Quá dài (31-34 tiếng) |
| `POLI202-CL17-Q1` | C | K | C | 1.15 (28/31/27/28) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-31 tiếng) |
| `POLI202-CL17-Q2` | C | C | C | 1.19 (29/31/29/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL17-Q3` | C | C | K | 1.11 (28/28/30/31) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Quá dài (28-31 tiếng) |
| `POLI202-CL17-Q4` | K | C | K | 1.07 (30/30/29/31) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL18-Q1` | C | C | C | 1.08 (27/27/25/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL18-Q2` | C | K | C | 1.04 (27/28/27/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-28 tiếng) |
| `POLI202-CL18-Q3` | K | K | C | 1.07 (31/29/29/31) | SỬA — Ghép cơ học (C); Quá dài (29-31 tiếng) |
| `POLI202-CL18-Q4` | K | C | K | 1.07 (29/31/31/30) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL19-Q1` | C | K | C | 1.04 (28/27/27/28) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-28 tiếng) |
| `POLI202-CL19-Q2` | K | C | K | 1.12 (27/29/26/29) | SỬA — Thuần đọc hiểu (B); Quá dài (26-29 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL19-Q3` | K | C | K | 1.07 (29/31/30/30) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL19-Q4` | K | C | K | 1.10 (31/29/32/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-32 tiếng) |
| `POLI202-CL20-Q1` | C | C | C | 1.04 (24/24/23/24) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL20-Q2` | C | K | C | 1.04 (26/26/27/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL20-Q3` | C | C | K | 1.14 (28/30/28/32) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Quá dài (28-32 tiếng) |
| `POLI202-CL20-Q4` | K | K | K | 1.07 (30/30/31/32) | SỬA — Quá dài (30-32 tiếng) |
| `POLI202-CL21-Q1` | C | K | C | 1.12 (28/25/28/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-28 tiếng) |
| `POLI202-CL21-Q2` | C | C | C | 1.00 (26/26/26/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL21-Q3` | K | K | K | 1.07 (31/30/31/29) | SỬA — Quá dài (29-31 tiếng); Sạn trích đoạn |
| `POLI202-CL21-Q4` | K | C | K | 1.17 (30/29/31/34) | SỬA — Thuần đọc hiểu (B); Quá dài (29-34 tiếng); Sạn trích đoạn |
| `POLI202-CL22-Q1` | C | K | C | 1.09 (24/24/22/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (22-24 tiếng) |
| `POLI202-CL22-Q2` | C | C | C | 1.07 (28/29/30/28) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL22-Q3` | K | C | K | 1.07 (30/28/30/30) | SỬA — Thuần đọc hiểu (B); Quá dài (28-30 tiếng) |
| `POLI202-CL22-Q4` | K | C | K | 1.10 (30/33/31/32) | SỬA — Thuần đọc hiểu (B); Quá dài (30-33 tiếng) |
| `POLI202-CL23-Q1` | C | K | C | 1.08 (25/26/25/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-27 tiếng) |
| `POLI202-CL23-Q2` | C | C | C | 1.08 (26/27/26/25) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL23-Q3` | K | C | K | 1.13 (33/34/30/31) | SỬA — Thuần đọc hiểu (B); Quá dài (30-34 tiếng); Sạn trích đoạn |
| `POLI202-CL23-Q4` | K | C | K | 1.07 (29/27/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng); Sạn trích đoạn |
| `POLI202-CL24-Q1` | C | K | C | 1.09 (25/25/23/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-25 tiếng) |
| `POLI202-CL24-Q2` | C | K | C | 1.04 (27/26/27/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL24-Q3` | K | K | K | 1.04 (28/29/28/29) | SỬA — Quá dài (28-29 tiếng) |
| `POLI202-CL24-Q4` | K | K | K | 1.19 (26/28/30/31) | SỬA — Quá dài (26-31 tiếng) |
| `POLI202-CL25-Q1` | C | C | C | 1.07 (27/29/28/29) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL25-Q2` | C | K | C | 1.04 (27/27/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL25-Q3` | K | K | C | 1.03 (29/30/29/29) | SỬA — Ghép cơ học (C); Quá dài (29-30 tiếng); Sạn trích đoạn |
| `POLI202-CL25-Q4` | K | K | K | 1.11 (30/30/27/28) | SỬA — Quá dài (27-30 tiếng); Sạn trích đoạn |
| `POLI202-CL26-Q1` | C | K | C | 1.13 (24/27/26/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (24-27 tiếng) |
| `POLI202-CL26-Q2` | C | K | C | 1.04 (27/27/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL26-Q3` | K | K | K | 1.07 (29/29/29/31) | SỬA — Quá dài (29-31 tiếng) |
| `POLI202-CL26-Q4` | K | K | K | 1.16 (26/27/29/25) | SỬA — Quá dài (25-29 tiếng) |
| `POLI202-CL27-Q1` | C | K | C | 1.14 (25/25/22/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (22-25 tiếng) |
| `POLI202-CL27-Q2` | C | C | C | 1.08 (26/27/28/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL27-Q3` | K | C | C | 1.04 (29/29/28/29) | SỬA — Thuần đọc hiểu (B); Ghép cơ học (C); Quá dài (28-29 tiếng) |
| `POLI202-CL27-Q4` | K | C | K | 1.07 (28/30/30/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-30 tiếng) |
| `POLI202-CL28-Q1` | C | K | C | 1.13 (23/25/26/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-26 tiếng) |
| `POLI202-CL28-Q2` | C | K | C | 1.04 (27/26/26/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL28-Q3` | K | C | C | 1.15 (31/28/30/27) | SỬA — Thuần đọc hiểu (B); Ghép cơ học (C); Quá dài (27-31 tiếng) |
| `POLI202-CL28-Q4` | K | C | K | 1.12 (25/27/28/26) | SỬA — Thuần đọc hiểu (B); Quá dài (25-28 tiếng) |
| `POLI202-CL29-Q1` | K | K | K | 1.14 (22/25/24/24) | SỬA — Quá dài (22-25 tiếng) |
| `POLI202-CL29-Q2` | C | K | C | 1.12 (28/25/25/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-28 tiếng) |
| `POLI202-CL29-Q3` | K | K | C | 1.11 (28/30/31/28) | SỬA — Ghép cơ học (C); Quá dài (28-31 tiếng) |
| `POLI202-CL29-Q4` | K | C | K | 1.00 (28/28/28/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-28 tiếng) |
| `POLI202-CL30-Q1` | C | K | C | 1.04 (25/26/26/26) | SỬA — Từ cấm "tất cả"; Thuần lý thuyết (A); Ghép cơ học (C) |
| `POLI202-CL30-Q2` | C | K | C | 1.13 (24/25/25/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (24-27 tiếng) |
| `POLI202-CL30-Q3` | K | K | K | 1.12 (28/26/25/28) | SỬA — Quá dài (25-28 tiếng) |
| `POLI202-CL30-Q4` | K | K | K | 1.11 (29/27/30/29) | SỬA — Quá dài (27-30 tiếng) |
| `POLI202-CL31-Q1` | C | K | C | 1.04 (26/25/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-26 tiếng) |
| `POLI202-CL31-Q2` | C | K | C | 1.04 (26/25/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-26 tiếng) |
| `POLI202-CL31-Q3` | K | K | C | 1.07 (32/31/31/30) | SỬA — Ghép cơ học (C); Quá dài (30-32 tiếng) |
| `POLI202-CL31-Q4` | K | C | K | 1.07 (29/28/29/27) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng) |
| `POLI202-CL32-Q1` | C | K | C | 1.09 (23/24/25/24) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-25 tiếng) |
| `POLI202-CL32-Q2` | C | K | C | 1.12 (26/26/26/29) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-29 tiếng) |
| `POLI202-CL32-Q3` | K | K | C | 1.07 (28/30/29/29) | SỬA — Ghép cơ học (C); Quá dài (28-30 tiếng) |
| `POLI202-CL32-Q4` | K | C | K | 1.07 (28/30/30/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-30 tiếng) |
| `POLI202-CL33-Q1` | C | K | C | 1.04 (29/28/28/28) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (28-29 tiếng) |
| `POLI202-CL33-Q2` | C | K | C | 1.07 (27/29/27/28) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-29 tiếng) |
| `POLI202-CL33-Q3` | K | C | K | 1.04 (29/28/29/29) | SỬA — Thuần đọc hiểu (B); Quá dài (28-29 tiếng) |
| `POLI202-CL33-Q4` | K | C | K | 1.07 (29/30/31/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL34-Q1` | C | K | C | 1.12 (29/27/28/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-29 tiếng) |
| `POLI202-CL34-Q2` | K | C | K | 1.12 (25/27/27/28) | SỬA — Thuần đọc hiểu (B); Quá dài (25-28 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL34-Q3` | K | C | K | 1.12 (27/26/28/25) | SỬA — Thuần đọc hiểu (B); Quá dài (25-28 tiếng) |
| `POLI202-CL34-Q4` | K | K | K | 1.04 (28/28/27/27) | SỬA — Quá dài (27-28 tiếng) |
| `POLI202-CL35-Q1` | C | K | C | 1.04 (28/28/28/29) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (28-29 tiếng) |
| `POLI202-CL35-Q2` | K | C | K | 1.07 (28/28/29/27) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL35-Q3` | K | C | K | 1.07 (29/27/28/28) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng) |
| `POLI202-CL35-Q4` | K | C | K | 1.18 (28/30/33/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-33 tiếng) |
| `POLI202-CL36-Q1` | K | K | K | 1.15 (29/27/29/31) | SỬA — Quá dài (27-31 tiếng) |
| `POLI202-CL36-Q2` | K | K | K | 1.04 (28/29/28/28) | SỬA — Quá dài (28-29 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL36-Q3` | K | K | K | 1.17 (26/24/27/28) | SỬA — Quá dài (24-28 tiếng) |
| `POLI202-CL36-Q4` | K | C | K | 1.10 (32/31/29/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-32 tiếng) |
| `POLI202-CL37-Q1` | C | K | C | 1.04 (28/28/27/28) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-28 tiếng) |
| `POLI202-CL37-Q2` | K | C | K | 1.12 (27/28/25/25) | SỬA — Thuần đọc hiểu (B); Quá dài (25-28 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL37-Q3` | K | C | K | 1.16 (28/25/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (25-29 tiếng) |
| `POLI202-CL37-Q4` | K | C | K | 1.07 (29/29/29/31) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL38-Q1` | K | K | K | 1.07 (27/29/28/28) | SỬA — Quá dài (27-29 tiếng) |
| `POLI202-CL38-Q2` | C | C | C | 1.16 (26/29/25/27) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL38-Q3` | K | C | K | 1.11 (29/27/30/29) | SỬA — Thuần đọc hiểu (B); Quá dài (27-30 tiếng) |
| `POLI202-CL38-Q4` | K | C | K | 1.12 (26/28/28/29) | SỬA — Thuần đọc hiểu (B); Quá dài (26-29 tiếng) |
| `POLI202-CL39-Q1` | C | K | C | 1.11 (28/29/28/31) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (28-31 tiếng) |
| `POLI202-CL39-Q2` | K | C | K | 1.08 (26/28/28/26) | SỬA — Thuần đọc hiểu (B); Quá dài (26-28 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL39-Q3` | K | K | K | 1.12 (28/25/28/28) | SỬA — Quá dài (25-28 tiếng) |
| `POLI202-CL39-Q4` | K | C | K | 1.11 (29/27/29/30) | SỬA — Thuần đọc hiểu (B); Quá dài (27-30 tiếng) |
| `POLI202-CL40-Q1` | C | K | C | 1.07 (28/29/27/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-29 tiếng) |
| `POLI202-CL40-Q2` | K | C | K | 1.12 (26/27/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (26-29 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL40-Q3` | K | C | K | 1.12 (28/29/29/26) | SỬA — Thuần đọc hiểu (B); Quá dài (26-29 tiếng) |
| `POLI202-CL40-Q4` | K | K | K | 1.19 (31/29/28/26) | SỬA — Quá dài (26-31 tiếng) |
| `POLI202-CL41-Q1` | C | K | C | 1.07 (27/29/27/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (27-29 tiếng) |
| `POLI202-CL41-Q2` | C | C | C | 1.08 (28/28/27/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL41-Q3` | K | K | K | 1.04 (27/27/28/27) | SỬA — Quá dài (27-28 tiếng) |
| `POLI202-CL41-Q4` | K | C | K | 1.04 (29/29/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-29 tiếng) |
| `POLI202-CL42-Q1` | K | K | K | 1.12 (28/28/25/27) | SỬA — Quá dài (25-28 tiếng) |
| `POLI202-CL42-Q2` | K | K | K | 1.12 (25/28/27/28) | SỬA — Quá dài (25-28 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL42-Q3` | K | C | K | 1.11 (31/30/28/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-31 tiếng) |
| `POLI202-CL42-Q4` | K | C | K | 1.07 (27/28/28/29) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng) |
| `POLI202-CL43-Q1` | C | K | C | 1.15 (28/29/30/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-30 tiếng) |
| `POLI202-CL43-Q2` | K | K | K | 1.03 (30/30/29/29) | SỬA — Quá dài (29-30 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL43-Q3` | K | K | K | 1.07 (31/32/30/32) | SỬA — Quá dài (30-32 tiếng) |
| `POLI202-CL43-Q4` | K | C | K | 1.03 (29/30/30/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-30 tiếng) |
| `POLI202-CL44-Q1` | C | K | C | 1.04 (27/26/26/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-27 tiếng) |
| `POLI202-CL44-Q2` | C | C | C | 1.08 (28/27/28/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL44-Q3` | K | C | K | 1.11 (29/27/30/27) | SỬA — Thuần đọc hiểu (B); Quá dài (27-30 tiếng) |
| `POLI202-CL44-Q4` | K | K | K | 1.11 (31/29/28/29) | SỬA — Quá dài (28-31 tiếng) |
| `POLI202-CL45-Q1` | C | K | C | 1.03 (29/30/29/29) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (29-30 tiếng) |
| `POLI202-CL45-Q2` | C | C | C | 1.07 (28/27/29/27) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL45-Q3` | K | K | K | 1.07 (28/29/27/28) | SỬA — Quá dài (27-29 tiếng) |
| `POLI202-CL45-Q4` | K | K | K | 1.03 (30/29/29/29) | SỬA — Quá dài (29-30 tiếng) |
| `POLI202-CL46-Q1` | C | K | C | 1.13 (27/24/26/25) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (24-27 tiếng) |
| `POLI202-CL46-Q2` | C | K | C | 1.08 (28/27/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-28 tiếng) |
| `POLI202-CL46-Q3` | K | K | K | 1.07 (31/29/30/30) | SỬA — Quá dài (29-31 tiếng) |
| `POLI202-CL46-Q4` | K | C | K | 1.07 (30/29/31/31) | SỬA — Thuần đọc hiểu (B); Quá dài (29-31 tiếng) |
| `POLI202-CL61-Q1` | C | C | C | 1.16 (27/29/28/25) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL61-Q2` | C | C | C | 1.08 (28/28/28/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL61-Q3` | K | K | K | 1.07 (27/28/29/28) | SỬA — Quá dài (27-29 tiếng) |
| `POLI202-CL61-Q4` | K | C | K | 1.24 (31/29/30/25) | SỬA — Thuần đọc hiểu (B); Quá dài (25-31 tiếng) |
| `POLI202-CL62-Q1` | C | K | C | 1.08 (24/26/26/25) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (24-26 tiếng) |
| `POLI202-CL62-Q2` | C | C | C | 1.08 (25/25/27/25) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL62-Q3` | K | K | K | 1.07 (28/28/27/29) | SỬA — Quá dài (27-29 tiếng); Trùng ngữ liệu CL61 |
| `POLI202-CL62-Q4` | K | C | K | 1.11 (29/27/30/30) | SỬA — Thuần đọc hiểu (B); Quá dài (27-30 tiếng); Trùng ngữ liệu CL61 |
| `POLI202-CL63-Q1` | C | C | C | 1.09 (24/25/24/23) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL63-Q2` | C | K | C | 1.08 (26/27/25/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-27 tiếng) |
| `POLI202-CL63-Q3` | K | K | C | 1.08 (26/28/28/28) | SỬA — Ghép cơ học (C); Quá dài (26-28 tiếng) |
| `POLI202-CL63-Q4` | K | C | K | 1.07 (27/29/28/28) | SỬA — Thuần đọc hiểu (B); Quá dài (27-29 tiếng) |
| `POLI202-CL64-Q1` | C | C | C | 1.09 (25/23/24/24) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL64-Q2` | C | C | C | 1.08 (28/27/27/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL64-Q3` | C | C | K | 1.11 (30/27/27/29) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Quá dài (27-30 tiếng) |
| `POLI202-CL64-Q4` | K | C | K | 1.15 (28/28/27/31) | SỬA — Thuần đọc hiểu (B); Quá dài (27-31 tiếng); Sạn trích đoạn |
| `POLI202-CL65-Q1` | C | K | C | 1.09 (24/23/23/25) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-25 tiếng) |
| `POLI202-CL65-Q2` | C | C | C | 1.04 (25/24/24/24) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL65-Q3` | K | K | K | 1.07 (27/29/28/28) | SỬA — Quá dài (27-29 tiếng) |
| `POLI202-CL65-Q4` | K | K | K | 1.14 (28/31/32/29) | SỬA — Quá dài (28-32 tiếng) |
| `POLI202-CL66-Q1` | C | K | C | 1.04 (25/25/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-26 tiếng) |
| `POLI202-CL66-Q2` | C | C | C | 1.00 (26/26/26/26) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL66-Q3` | K | C | K | 1.15 (26/27/30/30) | SỬA — Thuần đọc hiểu (B); Quá dài (26-30 tiếng) |
| `POLI202-CL66-Q4` | K | C | K | 1.11 (29/29/31/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-31 tiếng) |
| `POLI202-CL67-Q1` | C | K | C | 1.04 (25/26/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-26 tiếng) |
| `POLI202-CL67-Q2` | K | K | K | 1.08 (25/26/27/27) | SỬA — Quá dài (25-27 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL67-Q3` | C | C | C | 1.11 (31/28/29/29) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL67-Q4` | K | K | K | 1.03 (30/30/29/29) | SỬA — Quá dài (29-30 tiếng) |
| `POLI202-CL68-Q1` | K | K | K | 1.09 (23/23/24/25) | SỬA — Quá dài (23-25 tiếng) |
| `POLI202-CL68-Q2` | C | K | C | 1.12 (25/27/28/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-28 tiếng) |
| `POLI202-CL68-Q3` | K | C | K | 1.03 (30/29/29/29) | SỬA — Thuần đọc hiểu (B); Quá dài (29-30 tiếng) |
| `POLI202-CL68-Q4` | K | C | K | 1.11 (30/31/29/28) | SỬA — Thuần đọc hiểu (B); Quá dài (28-31 tiếng) |
| `POLI202-CL69-Q1` | C | K | C | 1.08 (27/28/26/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-28 tiếng) |
| `POLI202-CL69-Q2` | C | K | C | 1.08 (26/28/28/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-28 tiếng) |
| `POLI202-CL69-Q3` | K | C | K | 1.12 (26/25/28/28) | SỬA — Thuần đọc hiểu (B); Quá dài (25-28 tiếng) |
| `POLI202-CL69-Q4` | K | K | K | 1.11 (29/30/29/27) | SỬA — Quá dài (27-30 tiếng) |
| `POLI202-CL70-Q1` | C | C | C | 1.12 (28/25/26/27) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Ghép cơ học (C) |
| `POLI202-CL70-Q2` | C | K | C | 1.08 (25/27/26/26) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-27 tiếng) |
| `POLI202-CL70-Q3` | K | K | C | 1.19 (26/28/28/31) | SỬA — Ghép cơ học (C); Quá dài (26-31 tiếng) |
| `POLI202-CL70-Q4` | K | C | K | 1.11 (29/27/30/28) | SỬA — Thuần đọc hiểu (B); Quá dài (27-30 tiếng) |
| `POLI202-CL71-Q1` | C | K | C | 1.17 (23/26/24/27) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (23-27 tiếng) |
| `POLI202-CL71-Q2` | K | K | K | 1.12 (26/26/29/26) | SỬA — Quá dài (26-29 tiếng); Lặp đầu 3 tiếng |
| `POLI202-CL71-Q3` | K | K | K | 1.04 (27/27/26/27) | SỬA — Quá dài (26-27 tiếng) |
| `POLI202-CL71-Q4` | K | K | K | 1.07 (28/29/29/27) | SỬA — Quá dài (27-29 tiếng) |
| `POLI202-CL72-Q1` | C | K | C | 1.04 (26/26/26/25) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (25-26 tiếng) |
| `POLI202-CL72-Q2` | C | K | C | 1.12 (26/29/27/29) | SỬA — Thuần lý thuyết (A); Ghép cơ học (C); Quá dài (26-29 tiếng) |
| `POLI202-CL72-Q3` | C | C | K | 1.07 (28/29/30/29) | SỬA — Thuần lý thuyết (A); Thuần đọc hiểu (B); Quá dài (28-30 tiếng) |
| `POLI202-CL72-Q4` | K | K | K | 1.07 (30/28/29/29) | SỬA — Quá dài (28-30 tiếng) |

---

## 3. Bản đề xuất sửa chi tiết cho 53 chùm (212 câu con)

### POLI202-CL01 — Kiên định nền tảng tư tưởng và đồng bộ các nhiệm vụ chiến lược [SỬA CÂU HỎI CON]
- **Nguồn:** Nghị quyết Đại hội đại biểu toàn quốc lần thứ XIII của Đảng (tulieuvankien.dangcongsan.vn, 26/02/2021) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong3`
- **URL:** https://tulieuvankien.dangcongsan.vn/ban-chap-hanh-trung-uong-dang/dai-hoi-dang/lan-thu-xiii/nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiii-cua-dang-3663

**`POLI202-CL01-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.22` (`9/11/9/10` tiếng)
> Định hướng đối với nền tảng tư tưởng ở vế mở đầu câu `(1)` vận dụng trực tiếp nguyên tắc phương pháp luận nào trong Chương I?
- **A.** Quan điểm lịch sử-cụ thể theo từng thời kỳ *(9 tiếng)*
- ✅ **B.** Nguyên tắc kế thừa và phát triển lý luận cách mạng *(11 tiếng)*
- **C.** Quan điểm toàn diện liên kết các lĩnh vực *(9 tiếng)*
- **D.** Thống nhất tính đảng với tính khoa học khách quan *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Vế đầu câu (1) đặt song hành yêu cầu giữ vững nền tảng với vận dụng, phát triển sáng tạo chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh. 2. Áp dụng TTHCM: Chương I xác định đây là biểu hiện trực tiếp của nguyên tắc kế thừa và phát triển (giữ gốc nhưng không giáo điều). 3. Loại nhiễu: Ba phương án còn lại đều là nguyên tắc đúng trong Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề) nhưng lần lượt nhấn vào bối cảnh thời gian, liên kết hệ thống và lập trường đánh giá.

**`POLI202-CL01-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.27` (`11/11/13/14` tiếng)
> Tại sao câu `(3)` xếp bốn lĩnh vực chiến lược trong thế triển khai đồng bộ khi soi chiếu từ quan điểm hệ thống của Hồ Chí Minh?
- **A.** Kinh tế và quốc phòng tách khỏi lĩnh vực văn hóa *(11 tiếng)*
- **B.** Cơ cấu nhà nước phân định rõ ba nhánh quyền lực *(11 tiếng)*
- ✅ **C.** Bốn trụ cột phát triển có quan hệ biện chứng, ràng buộc nhau *(13 tiếng)*
- **D.** Hội nhập quốc tế quyết định nội lực ở mọi giai đoạn cách mạng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) gắn kết đồng bộ kinh tế-xã hội, xây dựng Đảng, văn hóa và quốc phòng-an ninh. 2. Áp dụng TTHCM: Theo quan điểm toàn diện và hệ thống ở Chương I, các mặt của công cuộc xây dựng đất nước tác động biện chứng, không tách rời nhau. 3. Loại nhiễu: Phương án tách kinh tế và quốc phòng khỏi văn hóa là bẫy đúng báo về từ khóa nhưng lệch TTHCM; phương án nhà nước pháp quyền thuộc Chương IV (đúng TTHCM – lệch báo); phương án hội nhập quyết định nội lực đảo ngược quan hệ nội lực-ngoại lực ở câu (2) và (4).

**`POLI202-CL01-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.50` (`14/10/15/11` tiếng)
> Khi ghép mạch ý từ câu `(1)` đến câu `(4)`, nhận định nào phản ánh đúng điểm phát triển lý luận của văn kiện so với cách hiểu giáo điều?
- ✅ **A.** Cụ thể hóa kiên định nền tảng bằng nhân tài và công nghệ mới *(14 tiếng)*
- **B.** Dùng luật pháp quốc tế làm động lực nội sinh *(10 tiếng)*
- **C.** Lấy thành tựu cách mạng công nghiệp thay thế mục tiêu xã hội chủ nghĩa *(15 tiếng)*
- **D.** Ưu tiên kinh tế xong mới lo Đảng và văn hóa *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu bốn kiên định, câu (3) đặt bốn trụ cột đồng bộ và câu (4) bổ sung nhân tài, đổi mới sáng tạo, khoa học-công nghệ. 2. Áp dụng TTHCM: Đây là bước phát triển sáng tạo trong nhận thức của Đảng ở Chương I (kết hợp mục tiêu chiến lược với động lực thời đại mới). 3. Loại nhiễu: Phương án luật pháp quốc tế đánh tráo nguyên tắc đối ngoại ở câu (2) thành nội lực ở câu (4) (đúng báo – lệch TTHCM); hai phương án còn lại đánh tráo giữa động lực công nghệ với mục tiêu nền tảng (nhầm khái niệm cận kề).

**`POLI202-CL01-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [2, 4]` | Tỷ lệ dài: `1.18` (`11/13/12/13` tiếng)
> Từ yêu cầu kết hợp lợi ích dân tộc ở câu `(2)` và nội lực ở câu `(4)`, định hướng hành động nào phù hợp nhất tinh thần Tư tưởng Hồ Chí Minh?
- **A.** Đóng cửa giữ truyền thống trước cạnh tranh công nghệ số *(11 tiếng)*
- **B.** Phụ thuộc sâu vào vốn ngoại để rút ngắn công nghiệp hóa nhanh *(13 tiếng)*
- **C.** Tách riêng đối ngoại song phương khỏi sức mạnh đại đoàn kết *(12 tiếng)*
- ✅ **D.** Hợp tác bình đẳng trên nền tự cường và bồi dưỡng sức dân *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) đòi hỏi hợp tác quốc tế bình đẳng cùng có lợi trên cơ sở luật pháp quốc tế; câu (4) nhấn mạnh tự cường, đại đoàn kết và bồi dưỡng sức dân. 2. Áp dụng TTHCM: Quán triệt nguyên tắc kết hợp sức mạnh dân tộc với sức mạnh thời đại (Chương I và Chương V), trong đó nội lực là quyết định. 3. Loại nhiễu: Hai phương án đóng cửa và phụ thuộc vốn ngoại là thái cực lệch chuẩn (đúng báo từng mảng nhưng lệch TTHCM); phương án tách riêng đối ngoại khỏi đại đoàn kết vi phạm quan điểm toàn diện ở Chương I (nhầm khái niệm cận kề).

### POLI202-CL02 — Kỷ nguyên vươn mình của dân tộc và mục tiêu chiến lược 2030–2045 [SỬA CÂU HỎI CON]
- **Nguồn:** Tổng Bí thư Tô Lâm — Khát vọng vươn mình trong kỷ nguyên mới (special.nhandan.vn, Xuân Ất Tỵ 2025) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong5`
- **URL:** https://special.nhandan.vn/khat-vong-vuon-minh-trong-ky-nguyen-moi/index.html

**`POLI202-CL02-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.18` (`11/12/12/13` tiếng)
> Trạng thái thụ hưởng mà câu `(2)` xác định cho người dân vào chặng đích phản ánh trực tiếp phương diện nào của chủ nghĩa xã hội theo Hồ Chí Minh?
- ✅ **A.** Lấy hạnh phúc và phát triển con người làm mục tiêu *(11 tiếng)*
- **B.** Xác lập quyền làm chủ chính trị qua nhà nước pháp quyền *(12 tiếng)*
- **C.** Hoàn thiện chế độ công hữu với tư liệu sản xuất chính *(12 tiếng)*
- **D.** Kết hợp nội lực dân tộc với nguồn lực tiến bộ quốc tế *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` nêu rõ đích đến cho mọi người dân là được phát triển toàn diện, có cuộc sống ấm no, tự do, hạnh phúc, văn minh. 2. Áp dụng TTHCM: Đây là phương diện mục tiêu xã hội cao nhất của chủ nghĩa xã hội, đặt con người và hạnh phúc nhân dân ở trung tâm. 3. Loại nhiễu: Các phương án còn lại đúng trong Chương III nhưng lệch sang đặc trưng chính trị, cơ sở kinh tế và nguồn lực động lực.

**`POLI202-CL02-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: doc-lap-dan-toc`, `evidenceClauses: [1, 4]` | Tỷ lệ dài: `1.07` (`15/15/16/16` tiếng)
> Vì sao bài viết phải đặt yêu cầu ở câu `(4)` song hành với mục tiêu chế độ nêu tại câu `(1)`?
- **A.** Bảo vệ chủ quyền chỉ cần thiết trước khi bắt đầu thời kỳ đổi mới *(15 tiếng)*
- ✅ **B.** Độc lập và chủ nghĩa xã hội ràng buộc nhau, làm tiền đề cho nhau *(15 tiếng)*
- **C.** Giữ vững lãnh thổ thay thế vai trò lãnh đạo của Đảng trong kỷ nguyên mới *(16 tiếng)*
- **D.** Mục tiêu giàu mạnh tự bảo đảm chủ quyền mà không cần bảo vệ biên giới *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` đặt mục tiêu xây dựng Việt Nam XHCN giàu mạnh, còn câu `(4)` gắn liền yêu cầu giữ vững độc lập, chủ quyền, toàn vẹn lãnh thổ. 2. Áp dụng TTHCM: Phản ánh quy luật biện chứng Chương III — độc lập dân tộc là tiền đề xây dựng CNXH, còn CNXH là bảo đảm vững chắc cho độc lập dân tộc. 3. Loại nhiễu: Ba phương án sai cô lập hai vế, đẩy chủ quyền lên thay vai trò Đảng hoặc suy diễn sai rằng giàu mạnh tự giữ được biên giới.

**`POLI202-CL02-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 5]` | Tỷ lệ dài: `1.07` (`15/15/15/14` tiếng)
> So sánh cách hiểu của một học viên về trình tự hai cột mốc lịch sử ở câu `(5)` với logic câu `(2)`–`(3)`, nhận định nào phản ánh bước cụ thể hóa sáng tạo của bài viết?
- **A.** Duy trì nguyên mô hình tăng trưởng cũ để bảo toàn thành tựu 40 năm *(15 tiếng)*
- **B.** Đặt mục tiêu 100 năm lập nước làm tiền đề hoàn thành mốc của Đảng *(15 tiếng)*
- **C.** Biến bối cảnh trật tự thế giới mới thành động lực thay thế nội lực *(15 tiếng)*
- ✅ **D.** Lượng hóa khát vọng cường quốc thành hai chặng 2030 và 2045 nối tiếp *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)`, `(3)` và `(5)` mở đầu kỷ nguyên mới từ Đại hội XIV sau 40 năm đổi mới, xác định chặng nước rút 2030 tạo tiền đề cho mốc 2045. 2. Áp dụng TTHCM: Kế thừa khát vọng đưa đất nước sánh vai cường quốc năm châu nhưng phát triển sáng tạo thành lộ trình hai mốc thời gian định lượng rõ. 3. Loại nhiễu: Ba phương án sai đi ngược tinh thần bứt phá câu `(1)`, đảo thứ tự hai mốc 100 năm ở câu `(5)` và thổi phồng ngoại lực thay nội lực ở câu `(6)`.

**`POLI202-CL02-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 5, 6]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Từ cách bài viết xếp đặt điều kiện bên ngoài ở câu `(5)` và nhân tố quyết định ở câu `(6)`, định hướng hành động nào phù hợp nhất với tinh thần Hồ Chí Minh?
- **A.** Tạm hoãn huy động xã hội, chờ trật tự thế giới mới ổn định *(14 tiếng)*
- **B.** Xem thời cơ quốc tế là điều kiện đủ đạt mục tiêu 2030 *(13 tiếng)*
- ✅ **C.** Tận dụng thời cơ nhưng lấy đại đoàn kết dân tộc làm gốc *(13 tiếng)*
- **D.** Thu gọn mục tiêu chiến lược để giảm áp lực phối hợp chung *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(5)` gọi giai đoạn đến 2030 là cơ hội chiến lược, còn câu `(6)` chỉ rõ điều quan trọng là phát huy tối đa sức mạnh đại đoàn kết và sự vào cuộc của cả hệ thống chính trị. 2. Áp dụng TTHCM: Vận dụng nguyên lý tự lực tự cường, phát huy nội lực đại đoàn kết là yếu tố quyết định khi nắm bắt thời cơ thời đại. 3. Loại nhiễu: Các phương án còn lại thụ động chờ bên ngoài, đánh tráo điều kiện cần thành điều kiện đủ hoặc hạ thấp khát vọng chiến lược ở câu `(2)`.

### POLI202-CL03 — Đột phá khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số [SỬA CÂU HỎI CON]
- **Nguồn:** Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị (xaydungchinhsach.chinhphu.vn) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong6`
- **URL:** https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-ve-dot-pha-phat-trien-khoa-hoc-cong-nghe-doi-moi-sang-tao-va-chuyen-doi-so-quoc-gia-119241224180048642.htm

**`POLI202-CL03-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [4]` | Tỷ lệ dài: `1.07` (`15/16/15/15` tiếng)
> Cách câu `(4)` phân định vị trí của người dân, doanh nghiệp và nhà khoa học vận dụng trực tiếp luận điểm nào trong tư tưởng Hồ Chí Minh về con người?
- ✅ **A.** Con người là chủ thể sáng tạo và động lực quyết định của cách mạng *(15 tiếng)*
- **B.** Con người là đối tượng cần được bồi dưỡng giáo dục để vừa hồng vừa chuyên *(16 tiếng)*
- **C.** Con người là đích giải phóng khỏi mọi áp bức bóc lột trong xã hội *(15 tiếng)*
- **D.** Con người phải rèn luyện cần kiệm liêm chính để chống chủ nghĩa cá nhân *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` đặt người dân và doanh nghiệp ở vị trí trung tâm, chủ thể, nguồn lực, động lực chính, còn nhà khoa học là nhân tố then chốt. 2. Áp dụng TTHCM: Phản ánh trực tiếp quan điểm Chương VI coi con người là chủ thể sáng tạo lịch sử, động lực quyết định thắng lợi cách mạng. 3. Loại nhiễu: Ba phương án còn lại đúng lý thuyết Chương VI nhưng lệch sang trục bồi dưỡng thế hệ kế cận, mục tiêu nhân văn và tu dưỡng đạo đức.

**`POLI202-CL03-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 3]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Mối nối giữa tác động nêu tại câu `(1)` với yêu cầu phương thức triển khai ở câu `(3)` bóc tách quy luật nào của thời kỳ quá độ lên chủ nghĩa xã hội?
- **A.** Công hữu hóa nhanh chóng tự động tạo năng suất lao động cao *(13 tiếng)*
- ✅ **B.** Lực lượng sản xuất phải đi đôi quan hệ sản xuất, quản trị *(13 tiếng)*
- **C.** Đổi mới công nghệ chỉ cần làm riêng trong bộ máy hành chính *(13 tiếng)*
- **D.** Nâng đời sống văn hóa thay thế cải biến cơ sở kinh tế *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` gắn KHCN, ĐMST, CĐS với lực lượng sản xuất hiện đại, quan hệ sản xuất và quản trị quốc gia; câu `(3)` khẳng định đây là cuộc cách mạng toàn diện, triển khai đồng bộ, lâu dài. 2. Áp dụng TTHCM: Thể hiện quy luật biện chứng Chương III giữa nâng trình độ lực lượng sản xuất với từng bước hoàn thiện quan hệ sản xuất và phương thức quản trị. 3. Loại nhiễu: Các nhiễu đánh tráo quan hệ nhân quả, thu hẹp phạm vi cải cách hoặc lệch sang trục văn hóa Chương VI.

**`POLI202-CL03-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 4]` | Tỷ lệ dài: `1.07` (`15/15/16/15` tiếng)
> Đối chiếu cơ chế phân vai giữa các chủ thể ở câu `(2)` và câu `(4)` với lý luận TTHCM về Đảng, Nhà nước, Nhân dân, cách hiểu nào là sai lệch?
- **A.** Đảng giữ vai trò lãnh đạo toàn diện đối với đột phá công nghệ số *(15 tiếng)*
- **B.** Cả hệ thống chính trị phối hợp cùng doanh nhân và Nhân dân thực hiện *(15 tiếng)*
- **C.** Nhà nước đóng vai trò dẫn dắt, thúc đẩy và kiến tạo điều kiện thuận lợi *(16 tiếng)*
- ✅ **D.** Nhà nước là chủ thể sáng tạo trung tâm, dân chỉ tiếp nhận chính sách *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` nêu vai trò lãnh đạo của Đảng và tham gia của xã hội; câu `(4)` định vị người dân, doanh nghiệp là chủ thể sáng tạo chính, Nhà nước dẫn dắt, tạo điều kiện. 2. Áp dụng TTHCM: Giữ đúng trục Đảng lãnh đạo – Nhà nước quản lý – Nhân dân làm chủ, không hành chính hóa vai trò chủ thể của dân. 3. Loại nhiễu: Ba phương án đúng khớp chặt câu `(2)` và `(4)`; phương án xem Nhà nước là chủ thể trung tâm đã hoán đổi sai vai trò dẫn dắt.

**`POLI202-CL03-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`12/13/12/12` tiếng)
> Nhằm ngăn nguy cơ tụt hậu nêu ở câu `(1)` và bảo đảm tính kiên trì ở câu `(3)`, giải pháp thực thi nào sát nhất tinh thần Hồ Chí Minh?
- **A.** Giao hẳn việc hoạch định chiến lược số cho giới khoa học *(12 tiếng)*
- **B.** Để thị trường tự điều tiết, giảm vai trò kiến tạo Nhà nước *(13 tiếng)*
- ✅ **C.** Thể chế đồng bộ, Đảng lãnh đạo gắn sáng tạo của dân *(12 tiếng)*
- **D.** Ưu tiên chuyển đổi số ngắn hạn riêng trong các sở ngành *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích yêu cầu triển khai đồng bộ, nhất quán, lâu dài trên tất cả lĩnh vực, đặt Đảng lãnh đạo, Nhà nước kiến tạo, nhà khoa học then chốt, dân và doanh nghiệp làm trung tâm. 2. Áp dụng TTHCM: Kết hợp đúng đắn lãnh đạo chính trị với phát huy sức mạnh tổng hợp của Nhân dân và trí thức để phát triển LLSX bền vững. 3. Loại nhiễu: Các phương án còn lại thay thế vai trò Đảng bằng trí thức, hạ thấp vai trò Nhà nước hoặc thu hẹp cuộc cách mạng toàn diện.

### POLI202-CL04 — Phát triển kinh tế tư nhân trong nền kinh tế thị trường định hướng xã hội chủ nghĩa [SỬA CÂU HỎI CON]
- **Nguồn:** Nghị quyết số 68-NQ/TW ngày 04/05/2025 của Bộ Chính trị (baochinhphu.vn, 05/05/2025) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong4`
- **URL:** https://baochinhphu.vn/toan-van-nghi-quyet-so-68-nq-tw-ve-phat-trien-kinh-te-tu-nhan-102250505122337909.htm

**`POLI202-CL04-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.23` (`13/16/14/15` tiếng)
> Mục tiêu khơi thông tiềm năng và nguồn lực xã hội nêu ở câu `(2)` thể hiện trực tiếp luận điểm nào trong tư tưởng Hồ Chí Minh?
- ✅ **A.** Đem tài dân, sức dân, của dân để làm lợi cho Nhân dân *(13 tiếng)*
- **B.** Nâng cao đời sống vật chất tinh thần là mục tiêu cao nhất của chế độ *(16 tiếng)*
- **C.** Liên minh công nông trí thức là nền tảng chính trị của nhà nước *(14 tiếng)*
- **D.** Bảo đảm quyền kiểm soát quyền lực nhà nước thuộc về Nhân dân lao động *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` nhấn mạnh giải phóng toàn bộ sức sản xuất, kích hoạt và huy động hiệu quả mọi nguồn lực, nhất là nguồn lực trong Nhân dân. 2. Áp dụng TTHCM: Khớp trực tiếp quan điểm Chương III về động lực nội sinh — dựa vào dân, huy động tài dân, sức dân, của dân để kiến thiết đất nước. 3. Loại nhiễu: Ba phương án còn lại đều đúng giáo trình POLI202 nhưng lệch sang trục mục tiêu thụ hưởng, cơ cấu liên minh chính trị và kiểm soát quyền lực.

**`POLI202-CL04-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 3]` | Tỷ lệ dài: `1.17` (`12/12/13/14` tiếng)
> Cách câu `(1)` xếp kinh tế tư nhân cùng hai thành phần khác và câu `(3)` bảo đảm tiếp cận nguồn lực cho thấy quan hệ nào trong thời kỳ quá độ?
- **A.** Kinh tế tư nhân chỉ tồn tại tạm thời giai đoạn đầu *(12 tiếng)*
- ✅ **B.** Công hữu định hướng cùng phát triển bình đẳng các thành phần *(12 tiếng)*
- **C.** Cải tạo triệt để sở hữu tư nhân giải phóng sức sản xuất *(13 tiếng)*
- **D.** Tư nhân thay thế kinh tế nhà nước điều phối cân đối vĩ mô *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` đặt kinh tế tư nhân đồng hành cùng kinh tế nhà nước, kinh tế tập thể giữ vai trò nòng cốt; câu `(3)` bảo đảm quyền sở hữu, tự do kinh doanh và cạnh tranh bình đẳng. 2. Áp dụng TTHCM: Thể hiện bản chất cơ cấu kinh tế nhiều thành phần thời kỳ quá độ theo Chương III, kết hợp định hướng XHCN với phát triển hợp pháp các thành phần. 3. Loại nhiễu: Các nhiễu đánh tráo vị trí tạm thời trái câu `(2)`, chủ trương xóa sở hữu tư nhân hoặc nhầm động lực quan trọng nhất thành vai trò chủ đạo.

**`POLI202-CL04-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.07` (`15/15/16/16` tiếng)
> So với thời kỳ đầu bảo hộ công thương nghiệp tư nhân có ích, bước phát triển sáng tạo nổi bật của câu `(1)` và câu `(4)` là gì?
- **A.** Xem tư nhân là thành phần phụ trợ tạo việc làm cho nông thôn mới *(15 tiếng)*
- **B.** Hạn chế doanh nhân tham gia chuyển đổi số nhằm giữ an ninh dữ liệu *(15 tiếng)*
- **C.** Gắn xóa bỏ định kiến với giảm vai trò quản lý pháp luật của Nhà nước *(16 tiếng)*
- ✅ **D.** Nâng tầm kinh tế tư nhân thành động lực quan trọng nhất, tiên phong công nghệ *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` và `(4)` xác định kinh tế tư nhân là một động lực quan trọng nhất và lực lượng tiên phong trong KHCN, ĐMST, CĐS, kinh tế xanh và tuần hoàn. 2. Áp dụng TTHCM: Kế thừa thái độ trân trọng công thương nghiệp có ích cho quốc kế dân sinh nhưng nâng tầm vai trò động lực trong điều kiện kinh tế thị trường định hướng XHCN. 3. Loại nhiễu: Các phương án sai hạ thấp tư nhân thành phụ trợ, đi ngược câu `(4)` hoặc dùng câu `(3)` để phủ nhận quản lý pháp luật.

**`POLI202-CL04-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Trước yêu cầu ở câu `(3)` về tạo niềm tin và cạnh tranh bình đẳng gắn mục tiêu câu `(4)`, kết luận nào phản ánh chuẩn xác nhất tinh thần TTHCM?
- **A.** Tự do kinh doanh cho phép hoạt động bên ngoài đường lối của Đảng *(14 tiếng)*
- **B.** Khuyến khích tư nhân phải tách rời nhiệm vụ quốc phòng an ninh *(13 tiếng)*
- ✅ **C.** Củng cố niềm tin thể chế gắn với thực hiện đường lối Đảng *(13 tiếng)*
- **D.** Giữ vai trò nòng cốt nghĩa là dành riêng vốn cho tư nhân *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nhấn mạnh bảo đảm bình đẳng, tạo niềm tin giữa Nhà nước và khu vực tư nhân, còn câu `(4)` gắn sự phát triển ấy với thực hiện NQ57 và các chủ trương, đường lối của Đảng. 2. Áp dụng TTHCM: Phát huy động lực lợi ích hợp pháp của Nhân dân phải đặt trong sự quản lý của pháp luật và định hướng lãnh đạo của Đảng (Ch. III và IV). 3. Loại nhiễu: Ba phương án sai tách kinh tế khỏi vai trò Đảng, trái yêu cầu QP-AN ở câu `(2)` hoặc vi phạm nguyên tắc cạnh tranh bình đẳng ở câu `(3)`.

### POLI202-CL10 — Xây dựng và phát huy giá trị nền văn hóa tiên tiến, đậm đà bản sắc dân tộc [SỬA CÂU HỎI CON]
- **Nguồn:** Tổng Bí thư Nguyễn Phú Trọng — Phát biểu tại Hội nghị Văn hóa toàn quốc (baochinhphu.vn, 24/11/2021) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6`
- **URL:** https://baochinhphu.vn/toan-van-phat-bieu-cua-tong-bi-thu-nguyen-phu-trong-tai-hoi-nghi-van-hoa-toan-quoc-102304394.htm

**`POLI202-CL10-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.18` (`12/12/11/13` tiếng)
> Cách định vị vai trò của văn hóa đối với đất nước ở câu (1) và câu (2) ứng trực tiếp với luận điểm nào trong Chương VI?
- **A.** Văn nghệ là một mặt trận của đội ngũ văn nghệ sĩ *(12 tiếng)*
- **B.** Nền văn hóa mới mang tính dân tộc, khoa học, đại chúng *(12 tiếng)*
- ✅ **C.** Văn hóa là mục tiêu, động lực, nền tảng tinh thần *(11 tiếng)*
- **D.** Chức năng bồi dưỡng tư tưởng cách mạng và tình cảm cao đẹp *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) và (2) định vị văn hóa là nền tảng tinh thần, mục tiêu, sức mạnh nội sinh, động lực phát triển và dẫn lời Bác về vai trò soi đường. 2. Áp dụng TTHCM: Khớp trực tiếp luận điểm vị trí nền tảng tinh thần – mục tiêu – động lực của văn hóa trong Chương VI. 3. Loại nhiễu: Các phương án A, B, D đều đúng trong giáo trình nhưng lệch trục sang mặt trận văn nghệ (A), ba tính chất văn hóa mới (B) và chức năng bồi dưỡng cụ thể (D).

**`POLI202-CL10-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.08` (`14/13/14/13` tiếng)
> Lý do nào khiến câu (3) gắn việc kế thừa di sản dân tộc với tiếp nhận chọn lọc văn hóa bên ngoài?
- ✅ **A.** Kết hợp giữ bản sắc cốt lõi với tiếp biến tinh hoa nhân loại *(14 tiếng)*
- **B.** Cân đối giữa công nghiệp hiện đại với công bằng xã hội mới *(13 tiếng)*
- **C.** Gắn củng cố kỷ luật tổ chức với tăng cường kiểm soát quyền lực *(14 tiếng)*
- **D.** Đặt liên minh công nông trí bên cạnh tình đoàn kết quốc tế *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) xác lập nền văn hóa vừa kế thừa truyền thống tốt đẹp dân tộc vừa tiếp thu có chọn lọc tinh hoa thế giới. 2. Áp dụng TTHCM: Phản ánh quan hệ biện chứng giữa tính dân tộc và giao lưu, tiếp biến văn hóa nhân loại — tránh cả bảo thủ khép kín lẫn lai căng đánh mất gốc. 3. Loại nhiễu: B, C, D đều là cặp quan hệ đúng trong giáo trình POLI202 nhưng lần lượt lệch sang Chương III (công nghiệp – công bằng), Chương IV (kỷ luật – tư pháp) và Chương V (liên minh – quốc tế).

**`POLI202-CL10-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.15` (`13/15/15/14` tiếng)
> Chiếu câu (4) và câu (5) qua Chương VI, nhận định nào chỉ đúng điểm cụ thể hóa mới trong xây dựng văn hóa?
- **A.** Coi trọng nguồn lực tài chính ngoài nước để điều tiết sáng tạo *(13 tiếng)*
- ✅ **B.** Gắn đạo đức công vụ, nêu gương với phân định ba chủ thể rõ ràng *(15 tiếng)*
- **C.** Xếp tăng trưởng kinh tế thành bước đi trước khi xây môi trường lành mạnh *(15 tiếng)*
- **D.** Đặt quản lý của Nhà nước ở vị trí chủ thể sáng tạo chính *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nhấn mạnh văn hóa trong Đảng, đạo đức công vụ và nêu gương; câu (5) phân định Đảng lãnh đạo, Nhà nước quản lý, Nhân dân sáng tạo. 2. Áp dụng TTHCM: Kế thừa quan điểm văn hóa gắn chính trị và nguyên tắc nêu gương, đồng thời thể chế hóa rành mạch trách nhiệm từng chủ thể. 3. Loại nhiễu: A thổi phồng nguồn lực ngoài nước; C sai tính đồng bộ, hài hòa ở câu (1); D đánh tráo chức năng quản lý của Nhà nước với sáng tạo của Nhân dân.

**`POLI202-CL10-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/12/13/12` tiếng)
> Từ toàn bộ mạch lập luận câu (1)–(5), định hướng hành động nào phù hợp nhất với tư tưởng Hồ Chí Minh?
- **A.** Hoàn thiện thể chế quản lý, giao nhà nước dẫn dắt sáng tạo *(13 tiếng)*
- **B.** Ưu tiên bảo tồn chuẩn mực cũ để hạn chế ảnh hưởng *(12 tiếng)*
- **C.** Dồn đầu tư công cho hạ tầng, coi nhẹ huy động xã hội *(13 tiếng)*
- ✅ **D.** Đồng bộ xây con người, nêu gương công vụ, phát huy dân *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Mạch câu (1)–(5) hội tụ ở phát triển đồng bộ văn hóa – kinh tế, xây dựng con người và môi trường lành mạnh, nêu gương công vụ, phát huy Nhân dân và đa dạng nguồn lực. 2. Áp dụng TTHCM: Đúng tinh thần lấy con người làm trọng tâm, cán bộ làm gương và Nhân dân là chủ thể sáng tạo văn hóa đại chúng. 3. Loại nhiễu: A đánh tráo vai trò sáng tạo của Nhân dân; B rơi vào bảo thủ trái câu (3); C bỏ qua nguồn lực xã hội ở câu (5).

### POLI202-CL11 — Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên giai đoạn mới [SỬA CÂU HỎI CON]
- **Nguồn:** Quy định số 144-QĐ/TW (xaydungchinhsach.chinhphu.vn, 18/07/2024) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong4`
- **URL:** https://xaydungchinhsach.chinhphu.vn/toan-van-quy-dinh-so-144-qd-tw-ve-chuan-muc-dao-duc-cach-mang-cua-can-bo-dang-vien-giai-doan-moi-119240518105237831.htm

**`POLI202-CL11-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [5, 6]` | Tỷ lệ dài: `1.33` (`11/10/9/12` tiếng)
> Yêu cầu quản lý công sản ở câu (5) cùng giữ trong sạch ở câu (6) ứng trực tiếp với chuẩn mực nào?
- ✅ **A.** Chữ Kiệm và chữ Liêm trong hệ cần, kiệm, liêm, chính *(11 tiếng)*
- **B.** Trung với nước, hiếu với dân trong sự nghiệp chung *(10 tiếng)*
- **C.** Nói đi đôi làm và nêu gương trước dân *(9 tiếng)*
- **D.** Thương yêu con người gắn liền tinh thần quốc tế chân chính *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) nhấn mạnh tiết kiệm, không xa hoa lãng phí tài sản công; câu (6) nhấn mạnh trong sạch, không tham ô, tham nhũng, sách nhiễu. 2. Áp dụng TTHCM: Khớp trực tiếp chữ Kiệm và chữ Liêm trong bốn đức cần, kiệm, liêm, chính của người cách mạng. 3. Loại nhiễu: B ứng với câu (1)–(3) chứ không phải (5)–(6); C là nguyên tắc rèn luyện chứ không phải tên chuẩn mực; D là cặp chuẩn mực quan hệ con người và quốc tế.

**`POLI202-CL11-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [4, 7]` | Tỷ lệ dài: `1.09` (`11/12/11/11` tiếng)
> Liên hệ việc ưu tiên lợi ích chung ở câu (4) với phòng ngừa suy thoái ở câu (7) thể hiện cặp quan hệ nào?
- **A.** Tinh thần quốc tế trong sáng gắn tự hào dân tộc *(11 tiếng)*
- ✅ **B.** Bồi đắp chí công vô tư gắn chống chủ nghĩa cá nhân *(12 tiếng)*
- **C.** Chữ Cần trong lao động gắn rèn đạo đức lâu dài *(11 tiếng)*
- **D.** Vai trò soi đường gắn với tính đại chúng nghệ thuật *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) đòi hỏi đặt lợi ích quốc gia, dân tộc, cộng đồng lên trên hết; câu (7) yêu cầu phòng ngừa, đấu tranh với chủ nghĩa cá nhân, lợi ích nhóm và suy thoái. 2. Áp dụng TTHCM: Thể hiện trực tiếp nguyên tắc xây đi đôi với chống — xây chí công vô tư đi liền chống chủ nghĩa cá nhân. 3. Loại nhiễu: A, C, D đều nêu phạm trù đúng của Chương VI nhưng lệch khỏi trục đối chiếu giữa câu (4) và câu (7).

**`POLI202-CL11-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [4, 7]` | Tỷ lệ dài: `1.18` (`12/11/13/12` tiếng)
> So sánh câu (7) với quan điểm đạo đức của Bác, cách hiểu nào làm sai lệch liên hệ giữa các nguy cơ nội bộ?
- **A.** Chủ nghĩa cá nhân là gốc sinh ra suy thoái, tham nhũng *(12 tiếng)*
- **B.** Lợi ích nhóm đe dọa trực tiếp lợi ích của Đảng *(11 tiếng)*
- **C.** Ngăn tiêu cực phải gắn giữ vững tư tưởng, đạo đức, lối sống *(13 tiếng)*
- ✅ **D.** Chủ nghĩa cá nhân chỉ là lỗi riêng, tách khỏi tham nhũng *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (7) đặt chủ nghĩa cá nhân, lợi ích nhóm liền mạch với tham nhũng, tiêu cực, suy thoái và tự diễn biến, tự chuyển hóa. 2. Áp dụng TTHCM: Bác coi chủ nghĩa cá nhân là giặc nội xâm, gốc rễ sinh ra suy thoái trong Đảng cầm quyền. 3. Loại nhiễu: Các phương án A, B, C đều đúng với tinh thần bài báo nên bị loại; D là đáp án vì tách rời sai bản chất chủ nghĩa cá nhân khỏi tham nhũng.

**`POLI202-CL11-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 2, 3, 5, 6, 7]` | Tỷ lệ dài: `1.20` (`10/12/12/12` tiếng)
> Căn cứ toàn đoạn câu (1)–(7), thước đo thực chất nhất đối với đạo đức cán bộ hiện nay là gì?
- **A.** Mức độ nắm quy định lý thuyết qua kiểm tra *(10 tiếng)*
- **B.** Hoàn thành riêng chỉ tiêu chuyên môn dù còn gây phiền hà *(12 tiếng)*
- ✅ **C.** Phục vụ dân, minh bạch tài sản công và chống tiêu cực *(12 tiếng)*
- **D.** Giữ hòa khí nội bộ, tránh va chạm trước lợi ích nhóm *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích yêu cầu hết lòng phục vụ dân (1–3), đặt lợi ích chung lên trên (4), tiết kiệm và liêm chính với tài sản công (5–6), đấu tranh lợi ích nhóm (7). 2. Áp dụng TTHCM: Đạo đức cách mạng phải đo bằng hiệu quả phụng sự Nhân dân, chữ Kiệm, chữ Liêm và bản lĩnh chống chủ nghĩa cá nhân. 3. Loại nhiễu: A nặng hình thức lý thuyết; B vi phạm yêu cầu không sách nhiễu ở câu (6); D trái tinh thần đấu tranh ở câu (4) và (7).

### POLI202-CL12 — Tinh thần độc lập, tự chủ và ý chí tự lực, tự cường từ Lời kêu gọi Toàn quốc kháng chiến [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ — 80 năm Ngày Toàn quốc kháng chiến (baochinhphu.vn, 18/12/2026) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong5, chuong6`
- **URL:** https://baochinhphu.vn/80-nam-ngay-toan-quoc-khang-chien-phat-huy-tinh-than-doc-lap-tu-chu-trong-ky-nguyen-moi-102261218112142575.htm

**`POLI202-CL12-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [5]` | Tỷ lệ dài: `1.17` (`13/13/14/12` tiếng)
> Phẩm chất tinh thần được nhấn mạnh ở cuối câu (5) bắt nguồn sâu xa nhất từ nguồn gốc nào trong Chương II?
- **A.** Tinh hoa tư tưởng dân quyền và pháp quyền thời kỳ Khai sáng *(13 tiếng)*
- **B.** Nguyên lý biện chứng và duy vật lịch sử của học thuyết Mác–Lênin *(13 tiếng)*
- **C.** Giáo lý từ bi, vị tha và bình đẳng của đạo Phật phương Đông *(14 tiếng)*
- ✅ **D.** Truyền thống dân tộc với hạt nhân là chủ nghĩa yêu nước *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) nhấn vào ý chí độc lập, tự chủ, lòng yêu nước nồng nàn và quyết tâm không chịu khuất phục trước xâm lược. 2. Áp dụng TTHCM: Theo Chương II, đây là biểu hiện trực tiếp của giá trị truyền thống tốt đẹp dân tộc mà hạt nhân là chủ nghĩa yêu nước. 3. Loại nhiễu: Ba phương án A, B, C đều là nguồn gốc lý luận đúng của TTHCM nhưng thiên về dân quyền phương Tây, thế giới quan khoa học Mác–Lênin và đạo lý nhân ái Phật giáo.

**`POLI202-CL12-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 4, 5]` | Tỷ lệ dài: `1.15` (`14/15/15/13` tiếng)
> Vì sao tác giả đặt tình thế nêu ở câu (1) làm tiền đề trực tiếp cho lời hiệu triệu tại câu (4) và (5)?
- **A.** Nhấn mạnh ưu tiên chuyển hóa nhanh kinh tế sang thời chiến hiện đại *(14 tiếng)*
- ✅ **B.** Làm rõ sự kết hợp giữa kiên trì hòa bình và tự vệ chính đáng *(15 tiếng)*
- **C.** Khẳng định vai trò quyết định của ưu thế trang bị kỹ thuật quân sự *(15 tiếng)*
- **D.** Chứng minh tác động trực tiếp của phong trào công nhân châu Âu *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu bối cảnh mọi nỗ lực hòa bình không còn ngăn nổi chiến tranh, rồi câu (4)–(5) mới phát động toàn dân tự lực kháng chiến dù kém về vũ khí. 2. Áp dụng TTHCM: Cách sắp đặt này phản ánh tư tưởng kết hợp thiện chí giữ hòa bình đến cùng với bản lĩnh tự vệ chính đáng bằng sức mạnh tinh thần dân tộc. 3. Loại nhiễu: Phương án A lệch sang nhiệm vụ kinh tế; phương án C trái ngược ý câu (5) không có ưu thế vũ khí; phương án D là cơ sở thực tiễn thế giới không đặt trọng tâm ở đây.

**`POLI202-CL12-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: co-so-thuc-tien`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.07` (`14/14/15/15` tiếng)
> Đối chiếu tinh thần vượt khó nêu tại câu (4) và câu (5) vào phát triển đất nước hôm nay, cách làm nào đúng hướng?
- **A.** Giảm bớt hội nhập bên ngoài nhằm giữ nguyên phương thức nội địa cũ *(14 tiếng)*
- **B.** Chờ đủ vốn ngoại và công nghệ mới rồi mới huy động sức dân *(14 tiếng)*
- ✅ **C.** Phát huy nội lực, đại đoàn kết gắn với chủ động hội nhập quốc tế *(15 tiếng)*
- **D.** Tập trung nguồn lực vào đô thị lớn để lan tỏa dần về nông thôn *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) quy tụ rộng khắp mọi vùng miền, tầng lớp; câu (4)–(5) nhấn tinh thần toàn dân và tự lực, tự cường bằng nguồn lực sẵn có. 2. Áp dụng TTHCM: Kế thừa sáng tạo hiện nay là phát huy nội lực và đại đoàn kết toàn dân làm gốc, đồng thời tranh thủ hội nhập giữ vững độc lập, tự chủ. 3. Loại nhiễu: Phương án A đánh tráo tự lực thành khép kín; phương án B đảo ngược nội lực–ngoại lực; phương án D thu hẹp chủ thể về đô thị trái với tinh thần câu (2).

**`POLI202-CL12-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`13/14/15/14` tiếng)
> Đọc toàn mạch câu (1)–(5) theo chuẩn Chương II và III, cách hiểu nào làm sai lệch bản chất lập trường của Người?
- ✅ **A.** Đánh giá câu (1) như chủ trương chủ động mở chiến tranh sớm *(13 tiếng)*
- **B.** Xem câu (2) là biểu hiện mở rộng tối đa chủ thể đoàn kết *(14 tiếng)*
- **C.** Gắn nhận định ở câu (3) với chiến lược tập hợp lực lượng dân tộc *(15 tiếng)*
- **D.** Hiểu câu (4) và (5) nhấn mạnh yếu tố tinh thần hơn trang bị *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu rõ Người chỉ ra Lời kêu gọi khi không thể nhân nhượng và nỗ lực hòa bình đã không còn khả năng ngăn chiến tranh. 2. Áp dụng TTHCM: Hiểu thành chủ động mở chiến tranh sớm là xuyên tạc tư tưởng hòa bình và tự vệ chính đáng của Hồ Chí Minh. 3. Loại nhiễu: Ba nhận định B, C, D phản ánh trung thực nội dung câu (2) không phân biệt giai cấp–tôn giáo, câu (3) về đại đoàn kết và câu (4)–(5) về tự lực, ý chí dân tộc.

### POLI202-CL13 — Bảo vệ nền tảng tư tưởng của Đảng trong môi trường thông tin mới [SỬA CÂU HỎI CON]
- **Nguồn:** Nâng cao 'chất thép' trong ngòi bút bảo vệ nền tảng tư tưởng của Đảng (baochinhphu.vn, 15/04/2026) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong4`
- **URL:** https://baochinhphu.vn/nang-cao-chat-thep-trong-ngoi-but-bao-ve-nen-tang-tu-tuong-cua-dang-10226041514094026.htm

**`POLI202-CL13-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.08` (`13/13/14/14` tiếng)
> Những phẩm chất mà cán bộ, đảng viên cần có ở câu `(1)` gắn trực tiếp với nội dung nào trong Chương I Giáo trình?
- ✅ **A.** Ý nghĩa học tập môn học về bồi dưỡng bản lĩnh chính trị *(13 tiếng)*
- **B.** Đối tượng nghiên cứu về hệ thống quan điểm cách mạng Việt Nam *(13 tiếng)*
- **C.** Phân kỳ năm giai đoạn hình thành tư tưởng Hồ Chí Minh lịch sử *(14 tiếng)*
- **D.** Quá trình nhận thức qua các kỳ Đại hội VII đến Đại hội XIII *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nhấn mạnh bản lĩnh chính trị vững vàng, tư duy rõ ràng, khả năng phân tích và lý giải thuyết phục thực tiễn. 2. Áp dụng TTHCM: Chương I xếp việc rèn luyện năng lực tư duy lý luận, phương pháp làm việc và bản lĩnh chính trị vào mục ý nghĩa học tập môn học. 3. Loại nhiễu: Đối tượng nghiên cứu và tiến trình các kỳ Đại hội đều là mảng kiến thức chuẩn của Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề), còn phân kỳ năm giai đoạn thuộc Chương II (đúng TTHCM – lệch chương).

**`POLI202-CL13-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.44` (`10/9/10/13` tiếng)
> Cách bài báo định vị nhiệm vụ viết chính luận ở cặp câu `(3)`–`(4)` phản ánh mối quan hệ biện chứng nào theo phương pháp luận TTHCM?
- **A.** Lập trường giai cấp gắn với phân tích khách quan *(10 tiếng)*
- **B.** Khái quát lôgíc đi liền trình bày lịch sử *(9 tiếng)*
- **C.** Kế thừa truyền thống song hành tiếp thu nhân loại *(10 tiếng)*
- ✅ **D.** Gắn tư duy lý luận với tổng kết thực tiễn có hệ thống *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) nêu viết chính luận là phương thức trực tiếp; câu (4) giải thích đó là rèn luyện tư duy lý luận, tổng kết thực tiễn và thể hiện quan điểm có hệ thống. 2. Áp dụng TTHCM: Trực tiếp cụ thể hóa nguyên tắc thống nhất giữa lý luận và thực tiễn ở Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều là cặp nguyên tắc xác thực của môn học (đúng TTHCM – lệch báo): tính đảng với tính khoa học, lôgíc với lịch sử thuộc Chương I, còn kế thừa truyền thống với tinh hoa nhân loại thuộc Chương II.

**`POLI202-CL13-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.45` (`11/15/11/16` tiếng)
> Đối chiếu thách thức nêu ở câu `(2)` với vai trò ở câu `(3)`, cách hiểu nào làm sai lệch tinh thần vận dụng sáng tạo Tư tưởng Hồ Chí Minh?
- **A.** Mỗi cán bộ chủ động viết bài phản biện trên mạng *(11 tiếng)*
- ✅ **B.** Chỉ dùng văn bản nội bộ để hạn chế tiếp xúc thông tin trái chiều *(15 tiếng)*
- **C.** Kết hợp lý luận vững vàng với minh chứng thực tiễn *(11 tiếng)*
- **D.** Nâng cao sức phản biện chính trị trước thủ đoạn xuyên tạc ngày càng tinh vi *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) chỉ ra thông tin trái chiều xuất hiện dày đặc, tinh vi trên không gian mạng; câu (1) và (3) yêu cầu mỗi cán bộ trực tiếp tham gia viết chính luận bảo vệ nền tảng. 2. Áp dụng TTHCM: Vận dụng nguyên tắc gắn lý luận với thực tiễn và nâng cao năng lực hành động của chủ thể (Chương I). 3. Loại nhiễu: Phương án chỉ dùng văn bản nội bộ là bẫy đúng báo một phần (nhắc hạn chế thông tin trái chiều) – lệch TTHCM vì thụ động né tránh; ba phương án còn lại đều phù hợp yêu cầu chủ động phản biện.

**`POLI202-CL13-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.17` (`13/14/12/14` tiếng)
> Trước bối cảnh nêu tại toàn đoạn `(1)`–`(4)`, giải pháp rèn luyện nào của người học thể hiện đúng nhất ý nghĩa môn Tư tưởng Hồ Chí Minh?
- **A.** Học thuộc khẩu hiệu ngắn để đối đáp nhanh trên mạng xã hội *(13 tiếng)*
- **B.** Giao việc phản bác sai trái cho riêng cơ quan lý luận chuyên trách *(14 tiếng)*
- ✅ **C.** Lập luận hệ thống trên nền tảng lý luận và thực tiễn *(12 tiếng)*
- **D.** Tập trung phê phán đối lập mà bỏ qua phân tích vấn đề mới *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn (1)–(4) đặt nhiệm vụ cho mỗi cán bộ rèn luyện tư duy rõ ràng, tổng kết thực tiễn và trình bày quan điểm có hệ thống trước thông tin đa chiều. 2. Áp dụng TTHCM: Phù hợp ý nghĩa học tập môn học và nguyên tắc thống nhất lý luận với thực tiễn (Chương I). 3. Loại nhiễu: Phương án khẩu hiệu ngắn vi phạm yêu cầu có hệ thống ở câu (4); phương án giao riêng cơ quan chuyên trách mắc bẫy đúng báo một phần – lệch TTHCM vì thu hẹp chủ thể ở câu (1); phương án bỏ qua phân tích vấn đề mới nhầm khái niệm cận kề phản biện với cực đoan.

### POLI202-CL14 — Gắn bảo vệ nền tảng tư tưởng với nâng cao đời sống nhân dân [SỬA CÂU HỎI CON]
- **Nguồn:** Tổng Bí thư, Chủ tịch nước Tô Lâm dự Lễ trao giải Cuộc thi chính luận về bảo vệ nền tảng tư tưởng của Đảng lần thứ tư năm 2024 (baochinhphu.vn, 20/10/2024) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong3`
- **URL:** https://baochinhphu.vn/tong-bi-thu-chu-tich-nuoc-to-lam-du-le-trao-giai-cuoc-thi-chinh-luan-ve-bao-ve-nen-tang-tu-tuong-cua-dang-lan-thu-tu-nam-2024-102241020222525866.htm

**`POLI202-CL14-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.50` (`12/10/13/15` tiếng)
> Yêu cầu đối với nền tảng tư tưởng ở vế đầu câu `(2)` thể hiện rõ nhất nguyên tắc phương pháp luận nào thuộc Chương I?
- **A.** Đánh giá mỗi luận điểm theo bối cảnh lịch sử cụ thể *(12 tiếng)*
- **B.** Xem xét đồng bộ các bộ phận trong hệ thống *(10 tiếng)*
- ✅ **C.** Kết hợp giữa kiên định giá trị gốc và phát triển sáng tạo *(13 tiếng)*
- **D.** Bảo đảm tính khoa học đi liền lập trường chính trị giai cấp công nhân *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Vế đầu câu (2) đặt song hành kiên định, bảo vệ với bổ sung, phát triển sáng tạo nền tảng tư tưởng và lý luận đường lối đổi mới. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc kế thừa và phát triển lý luận trong Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều là nguyên tắc chuẩn xác của Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề), lần lượt nhấn vào lịch sử-cụ thể, toàn diện-hệ thống và tính đảng-tính khoa học.

**`POLI202-CL14-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 3]` | Tỷ lệ dài: `1.45` (`14/11/12/16` tiếng)
> Mạch bài báo nối yếu tố then chốt ở câu `(1)` trực tiếp với thế trận ở câu `(3)` nhằm khẳng định quy luật nào trong Tư tưởng Hồ Chí Minh?
- ✅ **A.** Đời sống nhân dân nâng cao tạo gốc rễ bền vững cho lòng dân *(14 tiếng)*
- **B.** Quốc phòng đòi hỏi tách lực lượng chuyên trách khỏi dân *(11 tiếng)*
- **C.** Phát triển lý luận mới chỉ hoàn tất trong giới nghiên cứu *(12 tiếng)*
- **D.** Chuẩn bị đại hội các cấp chủ yếu lo nhân sự trước công tác tư tưởng *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) chốt nâng cao đời sống, đem lại ấm no, hạnh phúc cho người dân là yếu tố then chốt nhất; câu (3) gắn lực lượng nòng cốt với thế trận lòng dân. 2. Áp dụng TTHCM: Mục tiêu vì dân và lấy dân làm gốc (Chương I, Chương III, Chương V) là nền tảng tạo sức thuyết phục chính trị-xã hội bền vững. 3. Loại nhiễu: Phương án tách bạch lực lượng chuyên trách khỏi quần chúng là bẫy đúng báo về từ khóa nhưng lệch TTHCM; hai phương án còn lại lệch trọng tâm liên kết giữa câu (1) và câu (3) (đúng báo từng ý – lệch báo).

**`POLI202-CL14-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 4]` | Tỷ lệ dài: `1.40` (`10/10/14/13` tiếng)
> Đặt câu `(2)` cạnh câu `(4)`, nhận định nào chỉ đúng bước phát triển mới trong nhận thức về nền tảng tư tưởng của Đảng hiện nay?
- **A.** Giữ công thức cũ để tránh tranh luận lý luận *(10 tiếng)*
- **B.** Tách lý luận đổi mới khỏi nhiệm vụ quốc phòng *(10 tiếng)*
- **C.** Dùng cường độ tuyên truyền học thuật thay thước đo đời sống nhân dân *(14 tiếng)*
- ✅ **D.** Gắn lý luận đổi mới vào mạch phát triển sáng tạo nền tảng *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) đặt lý luận về đường lối đổi mới ngang hàng trong mạch vận dụng, bổ sung, phát triển sáng tạo cùng chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh. 2. Áp dụng TTHCM: Phản ánh tiến trình phát triển nhận thức lý luận của Đảng (Chương I), đồng thời giữ thước đo hạnh phúc nhân dân ở câu (1). 3. Loại nhiễu: Phương án giữ nguyên công thức phủ nhận phát triển sáng tạo (đúng báo nửa đầu – lệch TTHCM); hai phương án còn lại cắt rời quốc phòng-an ninh ở câu (3) và đảo ngược thước đo thực chất ở câu (1).

**`POLI202-CL14-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.50` (`11/15/10/11` tiếng)
> Từ logic toàn đoạn `(1)`–`(4)`, cách tiếp cận nào bảo vệ nền tảng tư tưởng hiệu quả và sát tinh thần Tư tưởng Hồ Chí Minh nhất?
- **A.** Đẩy mạnh phản bác trực diện nhưng trì hoãn dân sinh *(11 tiếng)*
- ✅ **B.** Kết hợp chăm lo dân sinh, củng cố lòng dân và hoàn thiện lý luận *(15 tiếng)*
- **C.** Tạm ngừng bổ sung nhận thức mới trước đại hội *(10 tiếng)*
- **D.** Chỉ giao lực lượng quốc phòng lo toàn bộ tư tưởng *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn (1)–(4) kết nối ba trụ cột: nâng cao đời sống dân (câu 1), bổ sung phát triển lý luận (câu 2) và gắn lực lượng nòng cốt với thế trận lòng dân (câu 3). 2. Áp dụng TTHCM: Thể hiện tư duy toàn diện, gắn lý luận với thực tiễn và lấy dân làm gốc ở Chương I và Chương IV. 3. Loại nhiễu: Ba phương án nhiễu đều phiến diện hóa một vế trong bài báo (đúng báo – lệch TTHCM): tách phản bác khỏi dân sinh, đóng băng lý luận hoặc thu hẹp chủ thể về riêng lực lượng quốc phòng.

### POLI202-CL15 — Xử lý các mối quan hệ lớn và bốn kiên định qua Đại hội XIII, XIV [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Đại hội VI của Đảng: dấu mốc lịch sử đặc biệt trong sự phát triển tư duy lý luận (nhandan.vn, 15/12/2026) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong3`
- **URL:** https://nhandan.vn/dai-hoi-vi-cua-dang-dau-moc-lich-su-dac-biet-trong-su-phat-trien-tu-duy-ly-luan-post1010363.html
- **Ghi chú chuẩn hóa ngữ liệu:** Xóa ký hiệu chú thích thừa [vi] ở cuối câu (4).

**`POLI202-CL15-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.40` (`10/11/14/12` tiếng)
> Tính chất của các mối quan hệ lớn được mô tả tại câu `(4)` tương ứng trực tiếp với nguyên tắc phương pháp luận nào ở Chương I?
- **A.** Gắn yêu nước với giáo dục đạo đức cách mạng *(10 tiếng)*
- **B.** Đặt nhận định vào đúng hoàn cảnh lịch sử cụ thể *(11 tiếng)*
- **C.** Bảo đảm tính đảng vô sản thống nhất với tính khoa học khách quan *(14 tiếng)*
- ✅ **D.** Quán triệt quan điểm toàn diện và hệ thống trước quy luật *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) nhắc 10 mối quan hệ lớn ở Đại hội XIII; câu (4) gọi đó là những mối quan hệ phản ánh quy luật mang tính biện chứng cốt lõi. 2. Áp dụng TTHCM: Khớp trực tiếp quan điểm toàn diện và hệ thống thuộc Chương I (nhận diện đồng bộ mối liên hệ tác động qua lại). 3. Loại nhiễu: Phương án lịch sử-cụ thể và tính đảng-khoa học đều là nguyên tắc đúng của Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề); phương án yêu nước gắn đạo đức lệch sang Chương II và VI.

**`POLI202-CL15-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 5]` | Tỷ lệ dài: `1.45` (`11/15/16/11` tiếng)
> Liên kết yêu cầu đổi mới phương thức lãnh đạo ở câu `(2)` với nội dung ở câu `(5)` phản ánh quy luật nào trong Tư tưởng Hồ Chí Minh?
- **A.** Xây dựng liên minh công nông thay nguyên tắc tổ chức *(11 tiếng)*
- ✅ **B.** Kiên định nguyên tắc nền tảng song hành vận dụng sáng tạo theo thực tiễn *(15 tiếng)*
- **C.** Ưu tiên kiểm soát kỷ luật nội bộ trước khi tổng kết thực tiễn đường lối *(16 tiếng)*
- **D.** Phát huy tự chủ địa phương vượt mục tiêu xã hội *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(2) đặt yêu cầu giữ vững nguyên tắc đi liền xử lý đúng các mối quan hệ; câu (5) khái quát bốn kiên định tại Đại hội XIV gắn với vận dụng, phát triển sáng tạo. 2. Áp dụng TTHCM: Phản ánh nguyên tắc kế thừa và phát triển cùng tính thống nhất lý luận với thực tiễn (Chương I). 3. Loại nhiễu: Phương án liên minh công nông là bẫy đúng TTHCM – lệch báo (thuộc Chương V); phương án kỷ luật nội bộ và tự chủ địa phương đều đảo ngược hoặc làm lệch cấu trúc bốn kiên định ở câu (5) (đúng báo một phần – lệch TTHCM).

**`POLI202-CL15-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.36` (`11/11/15/11` tiếng)
> Từ mốc nêu ở câu `(3)` nối sang mốc nêu ở câu `(5)`, điểm kế thừa và phát triển tư duy lý luận của Đảng được nhận diện đúng nhất là gì?
- **A.** Xóa 10 mối quan hệ lớn để rút gọn bài học *(11 tiếng)*
- **B.** Điều chỉnh mục tiêu xã hội chủ nghĩa theo đối ngoại *(11 tiếng)*
- ✅ **C.** Tổng kết 40 năm Đổi mới thành hệ thống bốn kiên định gắn sáng tạo *(15 tiếng)*
- **D.** Thu gọn nền tảng vào riêng nguyên tắc tổ chức Đảng *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) ghi nhận 10 mối quan hệ ở Đại hội XIII; câu (5) nêu bước đúc kết 40 năm Đổi mới ở Đại hội XIV với năm bài học lớn và bốn kiên định. 2. Áp dụng TTHCM: Tiếp nối mạch phát triển nhận thức lý luận của Đảng (Chương I), trong đó giữ vững nền tảng luôn gắn với phát triển sáng tạo. 3. Loại nhiễu: Ba phương án nhiễu đều cài bẫy xuyên tạc từ khóa báo (đúng báo – lệch TTHCM): phủ nhận tính kế thừa từ câu (3), đánh tráo kiên định mục tiêu thứ hai, hoặc thu hẹp cả bốn kiên định xuống một vế tổ chức.

**`POLI202-CL15-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 4, 5]` | Tỷ lệ dài: `1.14` (`15/14/16/15` tiếng)
> Từ toàn bộ mạch lập luận `(1)`–`(5)`, kết luận nào khái quát đúng nhất định hướng cầm quyền theo tinh thần Tư tưởng Hồ Chí Minh?
- ✅ **A.** Giữ vững bốn kiên định đi đôi xử lý biện chứng mối quan hệ lớn *(15 tiếng)*
- **B.** Xem bốn kiên định như khuôn mẫu bất biến giúp ngăn mọi biến động *(14 tiếng)*
- **C.** Chỉ cần xử lý các mối quan hệ lớn mà bỏ qua nguyên tắc tổ chức *(16 tiếng)*
- **D.** Tạm gác mục tiêu chiến lược để tập trung đổi mới kỹ thuật điều hành *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu vai trò giữ bản chất cách mạng, câu (2) và (4) nhấn tính biện chứng của 10 mối quan hệ lớn, câu (5) đúc kết bốn kiên định gắn vận dụng, phát triển sáng tạo. 2. Áp dụng TTHCM: Kết hợp chặt chẽ nguyên tắc kế thừa-phát triển với quan điểm toàn diện, hệ thống trong Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM: giáo điều hóa bốn kiên định, bỏ quên kiên định nguyên tắc tổ chức (vế 4 câu 5), hoặc tách kỹ thuật điều hành khỏi mục tiêu ĐLDT-CNXH.

### POLI202-CL16 — Bảo vệ nền tảng tư tưởng và bản chất khái niệm Tư tưởng Hồ Chí Minh [SỬA CÂU HỎI CON]
- **Nguồn:** Bài 2: Bảo vệ nền tảng tư tưởng, tạo 'sức đề kháng' trước những thủ đoạn chống phá (baochinhphu.vn, 07/08/2022) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong2`
- **URL:** https://baochinhphu.vn/bai-2-bao-ve-nen-tang-tu-tuong-tao-suc-de-khang-truoc-nhung-thu-doan-chong-pha-102220805144602347.htm

**`POLI202-CL16-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: khai-niem-dh11`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.30` (`11/13/10/10` tiếng)
> Cấu trúc định nghĩa được trình bày trọn vẹn ở cặp câu `(4)`–`(5)` gắn với cột mốc chính thức nào trong Chương I Giáo trình?
- **A.** Đại hội VII xác định nền tảng tư tưởng năm 1991 *(11 tiếng)*
- ✅ **B.** Đại hội XI hoàn chỉnh ba nội hàm Tư tưởng Hồ Chí Minh *(13 tiếng)*
- **C.** Đại hội IX nêu bước đầu khái niệm giải phóng *(10 tiếng)*
- **D.** Đại hội XIII bổ sung phát triển nhanh, bền vững *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) xác định hệ thống quan điểm toàn diện, sâu sắc; câu (5) nêu ba nguồn gốc và giá trị tài sản tinh thần mãi mãi soi đường. 2. Áp dụng TTHCM: Chương I ghi nhận đây là nguyên văn khái niệm hoàn chỉnh tại Đại hội XI (2011) với đủ ba nội hàm: bản chất, nguồn gốc và giá trị. 3. Loại nhiễu: Ba mốc Đại hội VII, IX và XIII đều là các cột mốc có thật trong lịch sử nhận thức của Đảng (đúng TTHCM – lệch báo, nhầm khái niệm cận kề về mốc Đại hội).

**`POLI202-CL16-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: khai-niem-dh11`, `evidenceClauses: [3, 5]` | Tỷ lệ dài: `1.27` (`11/14/11/13` tiếng)
> Khi đặt câu `(3)` cạnh câu `(5)`, bài báo lý giải mối quan hệ giữa chủ nghĩa Mác-Lênin và Tư tưởng Hồ Chí Minh theo trục nào?
- **A.** Kế thừa truyền thống yêu nước với tinh hoa nhân loại *(11 tiếng)*
- **B.** Phát triển kinh tế gắn liền nhiệm vụ bảo vệ an ninh Tổ quốc *(14 tiếng)*
- **C.** Tổ chức nhà nước pháp quyền với xây dựng cán bộ *(11 tiếng)*
- ✅ **D.** Vận dụng quy luật thời đại vào điều kiện cụ thể Việt Nam *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) trình bày xu hướng vận động khách quan thế giới theo lý luận Mác-Lênin; câu (5) chỉ rõ Tư tưởng Hồ Chí Minh là kết quả vận dụng sáng tạo vào điều kiện cụ thể nước ta. 2. Áp dụng TTHCM: Chương I và Chương II khẳng định chủ nghĩa Mác-Lênin là cơ sở thế giới quan, phương pháp luận được Hồ Chí Minh phát triển sáng tạo. 3. Loại nhiễu: Phương án truyền thống với tinh hoa nhân loại đúng hai vế khác ở câu (5) nhưng lệch trục câu (3)–(5) (đúng TTHCM – lệch báo, nhầm khái niệm cận kề); hai phương án còn lại lệch hẳn sang Chương III và IV.

**`POLI202-CL16-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: khai-niem-dh11`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.30` (`12/10/10/13` tiếng)
> Liên hệ cảnh báo ở câu `(1)`–`(2)` với cấu trúc lý luận ở câu `(3)`–`(5)`, nhận định nào đánh tráo nguồn gốc hình thành Tư tưởng Hồ Chí Minh?
- ✅ **A.** Truyền thống dân tộc tách biệt hoàn toàn khỏi lý luận Mác-Lênin *(12 tiếng)*
- **B.** Mác-Lênin giữ vai trò cơ sở thế giới quan chung *(10 tiếng)*
- **C.** Tiếp thu chọn lọc tinh hoa văn hóa nhân loại *(10 tiếng)*
- **D.** Bảo vệ nền tảng cần đồng bộ cả ba nguồn gốc định nghĩa *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) đặt thống nhất ba nguồn gốc trong cùng một định nghĩa (Mác-Lênin, truyền thống dân tộc, tinh hoa văn hóa nhân loại) để làm cơ sở tạo sức đề kháng trước mũi nhọn chống phá ở câu (2). 2. Áp dụng TTHCM: Ba nguồn gốc này gắn bó hữu cơ theo quan điểm hệ thống Chương I và Chương II, không tách rời nhau. 3. Loại nhiễu: Phương án tách biệt truyền thống khỏi Mác-Lênin mắc bẫy đúng báo một phần (nhắc truyền thống) – lệch TTHCM; ba phương án còn lại đều giữ đúng bản chất định nghĩa Đại hội XI.

**`POLI202-CL16-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: khai-niem-dh11`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.45` (`15/14/11/16` tiếng)
> Từ thực tế chống phá nêu ở câu `(1)`–`(2)`, biện pháp nào tạo sức đề kháng tư tưởng bền vững và đúng tinh thần Chương I nhất?
- **A.** Chỉ truyền thông thành tựu kinh tế ngắn hạn thay cho giải thích lý luận *(15 tiếng)*
- **B.** Rập khuôn nguyên mẫu luận đề nước ngoài vào mọi tình huống trong nước *(14 tiếng)*
- ✅ **C.** Nắm vững quy luật Mác-Lênin cùng ba nội hàm khái niệm *(11 tiếng)*
- **D.** Giảm bớt giáo dục nền tảng vì kinh tế phát triển tự khắc xóa chống phá *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) cảnh báo làm tốt rồi vẫn bị chống phá; câu (2) nhấn mạnh đối phương đánh vào vấn đề căn cốt là nền tảng tư tưởng. 2. Áp dụng TTHCM: Giáo dục sâu sắc nền tảng Mác-Lênin và ba nội hàm khái niệm Đại hội XI (Chương I) giúp củng cố bản lĩnh và sức đề kháng lý luận lâu dài. 3. Loại nhiễu: Hai phương án kinh tế tự xóa chống phá phủ nhận thẳng câu (1) (đúng bối cảnh thực tiễn – lệch báo); phương án rập khuôn trái nguyên tắc vận dụng sáng tạo ở câu (5) (nhầm khái niệm cận kề kế thừa với giáo điều).

### POLI202-CL17 — Bước phát triển lý luận về đường lối đổi mới trong Dự thảo Văn kiện Đại hội XIV [SỬA CÂU HỎI CON]
- **Nguồn:** Một số vấn đề mới, quan trọng trong Dự thảo các văn kiện trình Đại hội XIV của Đảng (xaydungchinhsach.chinhphu.vn, 03/11/2025) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong4`
- **URL:** https://xaydungchinhsach.chinhphu.vn/mot-so-van-de-moi-quan-trong-trong-du-thao-cac-van-kien-trinh-dai-hoi-xiv-cua-dang-119251022061858291.htm

**`POLI202-CL17-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.30` (`10/11/12/13` tiếng)
> Bước bổ sung mới được xác nhận ở cặp câu `(4)`–`(5)` nối tiếp trực tiếp mạch kiến thức nào trong Chương I Giáo trình?
- **A.** Chuẩn mực cần, kiệm, liêm, chính của người cán bộ *(10 tiếng)*
- **B.** Năm giai đoạn hình thành tư tưởng từ thời niên thiếu *(11 tiếng)*
- ✅ **C.** Nhận thức của Đảng về nền tảng tư tưởng qua Đại hội *(12 tiếng)*
- **D.** Bài học đại đoàn kết trong kháng chiến chống Mỹ giai đoạn 1954-1975 *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4)–(5) nêu điểm mới lần đầu tiên xác định lý luận về đường lối đổi mới là bộ phận cấu thành nền tảng tư tưởng của Đảng. 2. Áp dụng TTHCM: Tiếp nối trực tiếp mạch lịch sử nhận thức của Đảng về nền tảng tư tưởng qua các kỳ Đại hội (VII, IX, XI, XIII) trong Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều đúng nội dung giáo trình nhưng sai chương và sai trọng tâm (đúng TTHCM – lệch báo): đạo đức thuộc Chương VI, phân kỳ hình thành thuộc Chương II, kháng chiến chống Mỹ thuộc Chương III và V.

**`POLI202-CL17-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.45` (`14/11/11/16` tiếng)
> Sự kết hợp giữa sáng tạo, kỷ luật và kiểm tra liên tục ở câu `(1)`–`(2)` hướng trực tiếp tới mục tiêu xây dựng Đảng nào theo TTHCM?
- ✅ **A.** Bảo đảm nghị quyết thực chất, khắc phục khâu yếu tổ chức thực hiện *(14 tiếng)*
- **B.** Thay thế tập trung dân chủ bằng cơ chế tự chủ *(11 tiếng)*
- **C.** Thu hẹp giám sát nội bộ để tăng tốc ban hành *(11 tiếng)*
- **D.** Đặt công tác phê bình thuần túy vào phạm vi sinh hoạt chi bộ cơ sở *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) kết hợp tập trung, công khai, trách nhiệm với kỷ luật và khuyến khích sáng tạo; câu (2) dùng kiểm tra liên tục khắc phục khâu yếu tổ chức thực hiện. 2. Áp dụng TTHCM: Chương IV nhấn mạnh kỷ luật nghiêm minh đi liền phát huy dân chủ, sáng tạo và thường xuyên kiểm tra để nghị quyết đi vào cuộc sống. 3. Loại nhiễu: Phương án thay thế tập trung dân chủ và thu hẹp giám sát đi ngược trực tiếp câu (1)–(2) (đúng báo nửa đầu về sáng tạo – lệch TTHCM); phương án chi bộ cơ sở thu hẹp lệch phạm vi đề án (đúng TTHCM – lệch báo).

**`POLI202-CL17-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.30` (`11/12/13/10` tiếng)
> Đối chiếu kinh nghiệm ở câu `(1)`–`(3)` với điểm mới ở câu `(4)`–`(5)`, cách diễn giải nào phản ánh sai bản chất lý luận của văn kiện?
- **A.** Thực tiễn tổ chức tạo nền móng đổi mới hệ thống *(11 tiếng)*
- ✅ **B.** Lý luận đổi mới dần thay thế hoàn toàn chủ nghĩa Mác-Lênin *(12 tiếng)*
- **C.** Kinh nghiệm kiểm tra liên tục gắn liền nâng tầm lý luận mới *(13 tiếng)*
- **D.** Kiên định lý luận đi liền bổ sung sáng tạo *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4)–(5) đặt lý luận về đường lối đổi mới làm bộ phận cấu thành cùng chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh, không hề thay thế. 2. Áp dụng TTHCM: Theo Chương I, kiên định nền tảng là bất di bất dịch, còn bổ sung phát triển làm giàu hệ thống lý luận. 3. Loại nhiễu: Phương án thay thế Mác-Lênin là bẫy đánh tráo bản chất (đúng từ khóa báo về lý luận đổi mới – lệch TTHCM); ba phương án còn lại đều giữ chuẩn mối liên hệ giữa câu (1)–(3) và (4)–(5).

**`POLI202-CL17-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.40` (`10/10/10/14` tiếng)
> Từ bài học khắc phục điểm yếu nêu ở câu `(2)` và định hướng câu `(4)`–`(5)`, nguyên tắc hành động nào sát nhất với phương pháp Hồ Chí Minh?
- **A.** Chỉ soạn đề án chi tiết, giảm kiểm tra dưới *(10 tiếng)*
- **B.** Siết kỷ luật cứng nhắc, tạm dừng mọi sáng kiến *(10 tiếng)*
- **C.** Giữ nguyên hai trụ cột cũ cho đến hết kỳ *(10 tiếng)*
- ✅ **D.** Gắn tổng kết kiểm tra thực tiễn với hoàn thiện lý luận đổi mới *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(2) đòi hỏi công khai, trách nhiệm, kết hợp kỷ luật với sáng tạo và kiểm tra liên tục; câu (4)–(5) kết tinh thành lý luận đường lối đổi mới gắn nền tảng tư tưởng. 2. Áp dụng TTHCM: Vận dụng nguyên tắc thống nhất lý luận với thực tiễn (Chương I) và công tác kiểm tra xây dựng Đảng (Chương IV). 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM vì cực đoan hóa một vế (giảm kiểm tra, siết cứng kỷ luật bỏ sáng tạo, đóng băng cấu trúc lý luận).

### POLI202-CL18 — Kiên định một cách sáng tạo và phương pháp biện chứng trong xây dựng văn kiện [SỬA CÂU HỎI CON]
- **Nguồn:** Phát biểu của Tổng Bí thư Nguyễn Phú Trọng tại phiên họp đầu tiên Tiểu ban Văn kiện Đại hội XIV (xaydungchinhsach.chinhphu.vn, 24/02/2024) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong3`
- **URL:** https://xaydungchinhsach.chinhphu.vn/toan-van-phat-bieu-cua-tong-bi-thu-nguyen-phu-trong-tai-phien-hop-dau-tien-tieu-ban-van-kien-dai-hoi-xiv-119240223133740923.htm

**`POLI202-CL18-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [4]` | Tỷ lệ dài: `1.40` (`12/13/14/10` tiếng)
> Hệ thống các quan điểm biện chứng được liệt kê ở cuối câu `(4)` thuộc mảng nội dung cốt lõi nào trong Chương I Giáo trình?
- ✅ **A.** Nguyên tắc phương pháp luận nghiên cứu và tổng kết thực tiễn *(12 tiếng)*
- **B.** Nội hàm khái niệm Tư tưởng Hồ Chí Minh tại Đại hội XI *(13 tiếng)*
- **C.** Các mốc phát triển nhận thức lý luận của Đảng thời kỳ đổi mới *(14 tiếng)*
- **D.** Vai trò môn học trong rèn đạo đức sinh viên *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nêu rõ các quan điểm khách quan, toàn diện, ổn định và phát triển, thực tiễn và lịch sử-cụ thể của phương pháp biện chứng. 2. Áp dụng TTHCM: Trực tiếp thuộc mục các nguyên tắc phương pháp luận nghiên cứu ở Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều là mảng kiến thức chính thống thuộc Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề giữa khái niệm, lịch sử nhận thức, ý nghĩa môn học và phương pháp luận).

**`POLI202-CL18-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3]` | Tỷ lệ dài: `1.40` (`12/10/13/14` tiếng)
> Tính chất con đường được nêu ở câu `(3)` chi phối trực tiếp giới hạn hành động ở câu `(2)` theo quy luật nào của Tư tưởng Hồ Chí Minh?
- **A.** Độc lập dân tộc là tiền đề lên chủ nghĩa xã hội *(12 tiếng)*
- **B.** Đoàn kết toàn dân trên nền liên minh công-nông-trí thức *(10 tiếng)*
- ✅ **C.** Quá độ lâu dài đòi hỏi bước đi thận trọng theo quy luật *(13 tiếng)*
- **D.** Xây dựng văn hóa mới gắn tiếp thu tinh hoa văn hóa nhân loại *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) chỉ ra con đường lên chủ nghĩa xã hội lâu dài và chưa có tiền lệ; câu (2) đặt giới hạn đổi mới phải có nguyên tắc, không tùy tiện hay nóng vội. 2. Áp dụng TTHCM: Chương III nêu rõ đặc điểm thời kỳ quá độ lâu dài, khó khăn, đòi hỏi thận trọng, từng bước, tôn trọng quy luật khách quan. 3. Loại nhiễu: Cả ba phương án nhiễu đều là luận điểm hoàn toàn chính xác trong giáo trình (đúng TTHCM – lệch báo) nhưng thuộc trục mục tiêu độc lập-CNXH (Chương III), khối liên minh (Chương V) và hội nhập văn hóa (Chương VI).

**`POLI202-CL18-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.18` (`11/13/11/13` tiếng)
> Soi chiếu phương châm trung tâm ở câu `(3)` qua nguyên tắc câu `(1)`–`(2)`, cách vận dụng nào bị lệch sang bệnh chủ quan nóng vội?
- **A.** Gắn đổi mới với mục tiêu và quy luật khách quan *(11 tiếng)*
- **B.** Tổng kết thực tiễn kỹ lưỡng trước khi dự báo nhiệm kỳ mới *(13 tiếng)*
- **C.** Giữ vững kiên định song song điều chỉnh có nguyên tắc *(11 tiếng)*
- ✅ **D.** Thử nghiệm ồ ạt mô hình mới trước khi đối chiếu lý luận *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) yêu cầu tuân theo quy luật khách quan; câu (2) nhắc đổi mới có nguyên tắc, không tùy tiện, nóng vội; câu (4) đặt tổng kết thực tiễn đi cùng nghiên cứu lý luận và dự báo. 2. Áp dụng TTHCM: Tránh cả hai thái cực bảo thủ giáo điều lẫn chủ quan nóng vội theo phương pháp biện chứng Chương I và III. 3. Loại nhiễu: Phương án thử nghiệm ồ ạt mô hình mới rơi đúng vào bẫy tùy tiện, nóng vội (đúng báo về tinh thần đổi mới – lệch TTHCM); ba phương án còn lại đều phản ánh cân bằng hai vế kiên định và sáng tạo.

**`POLI202-CL18-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.50` (`10/13/10/15` tiếng)
> Đứng trước yêu cầu xây dựng văn kiện nêu ở câu `(4)`, quy trình làm việc nào thể hiện chuẩn xác nhất phương pháp cách mạng Hồ Chí Minh?
- **A.** Giữ giải pháp cũ để phòng tránh mọi rủi ro *(10 tiếng)*
- ✅ **B.** Kết hợp tổng kết thực tiễn, nghiên cứu lý luận và dự báo *(13 tiếng)*
- **C.** Nới lỏng nguyên tắc kiên định khi cần tăng tốc *(10 tiếng)*
- **D.** Đặt dự báo tương lai tách rời hoàn toàn bài học lịch sử cụ thể *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) xác định xây dựng văn kiện Đại hội XIV thống nhất tổng kết thực tiễn, nghiên cứu lý luận và phân tích dự báo trên nền phương pháp biện chứng. 2. Áp dụng TTHCM: Khớp đồng bộ các nguyên tắc khách quan, toàn diện, lịch sử-cụ thể và lý luận gắn thực tiễn (Chương I). 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM hoặc nhầm khái niệm cận kề: giữ cũ đánh mất sáng tạo ở câu (3); nới lỏng nguyên tắc trái câu (2); tách dự báo khỏi lịch sử vi phạm quan điểm lịch sử-cụ thể.

### POLI202-CL19 — Báo chí cách mạng và sức lan tỏa của Văn kiện Đại hội XIV [SỬA CÂU HỎI CON]
- **Nguồn:** Báo chí cách mạng với nhiệm vụ tuyên truyền Văn kiện Đại hội XIV của Đảng (baochinhphu.vn, 17/06/2026) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong6`
- **URL:** https://baochinhphu.vn/bao-chi-cach-mang-voi-nhiem-vu-tuyen-truyen-van-kien-dai-hoi-xiv-cua-dang-102260617171043398.htm

**`POLI202-CL19-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.50` (`11/15/10/12` tiếng)
> Cách câu `(1)` định vị sứ mệnh của báo chí cách mạng kế thừa trực tiếp luận điểm nào của Hồ Chí Minh về văn hóa?
- **A.** Nền văn hóa mang tính dân tộc, khoa học, đại chúng *(11 tiếng)*
- **B.** Văn hóa soi đường cho quốc dân đi và nâng cao dân trí xã hội *(15 tiếng)*
- **C.** Văn hóa thấm sâu vào kinh tế và chính trị *(10 tiếng)*
- ✅ **D.** Văn hóa là mặt trận mà người làm báo là chiến sĩ *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) coi báo chí là vũ khí tư tưởng sắc bén của Đảng, nhấn vào bản lĩnh chính trị và kiên định định hướng tư tưởng. 2. Áp dụng TTHCM: Kế thừa trực tiếp luận điểm Chương VI về văn hóa, báo chí là một mặt trận và cán bộ, nhà báo là chiến sĩ trên mặt trận ấy. 3. Loại nhiễu: Ba phương án còn lại đều là luận điểm văn hóa chính thống ở Chương VI (đúng TTHCM – lệch báo, nhầm khái niệm cận kề về tính chất, vị trí và chức năng soi đường chung).

**`POLI202-CL19-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.22` (`11/11/9/10` tiếng)
> Việc bài báo đặt kết quả hội thảo ở câu `(3)`–`(4)` làm nền cho nhiệm vụ ở câu `(2)` thể hiện quan hệ biện chứng nào theo TTHCM?
- **A.** Bảo tồn bản sắc dân tộc gắn hội nhập văn hóa *(11 tiếng)*
- ✅ **B.** Nghiên cứu luận cứ nâng sức thuyết phục của tuyên truyền *(11 tiếng)*
- **C.** Rèn đạo đức cần kiệm đi đôi chuyên môn *(9 tiếng)*
- **D.** Mở rộng đoàn kết gắn vai trò lãnh đạo Đảng *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) đề cao vai trò đòn bẩy tư tưởng của tuyên truyền; câu (3)–(4) bổ sung luận cứ khoa học, tư liệu nghiên cứu để đưa Nghị quyết vào cuộc sống. 2. Áp dụng TTHCM: Phản ánh nguyên tắc thống nhất lý luận với thực tiễn và tính khoa học-tính đảng (Chương I). 3. Loại nhiễu: Ba phương án nhiễu đều là quan hệ biện chứng chân chính (đúng TTHCM – lệch báo) thuộc mảng văn hóa, đạo đức (Chương VI) và đại đoàn kết (Chương V), không khớp trực tiếp trục tuyên truyền-nghiên cứu của câu (2)–(4).

**`POLI202-CL19-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.50` (`13/12/15/10` tiếng)
> Khi xem xét câu `(1)`–`(3)` về vai trò báo chí đối với Văn kiện Đại hội XIV, cách hiểu nào làm sai lệch chức năng trong hệ thống chính trị?
- ✅ **A.** Báo chí thay thế Đảng trực tiếp hoạch định chủ trương chính sách *(13 tiếng)*
- **B.** Báo chí phối hợp hệ thống chính trị củng cố nền tảng *(12 tiếng)*
- **C.** Người làm báo đổi mới sáng tạo đi đôi kiên định định hướng của Đảng *(15 tiếng)*
- **D.** Hội thảo đề xuất luận cứ phục vụ hoạch định *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) xác định hội thảo đề xuất luận cứ khoa học phục vụ hoạch định chủ trương, chính sách; câu (2) nhấn phối hợp chặt chẽ với hệ thống chính trị. 2. Áp dụng TTHCM: Phân định rõ vai trò lãnh đạo hoạch định của Đảng (Chương IV) với vai trò vũ khí tư tưởng, phản biện của báo chí (Chương VI). 3. Loại nhiễu: Phương án thay thế cơ quan Đảng đánh tráo giữa đề xuất luận cứ với quyền quyết định chính sách (đúng báo nửa đầu về hoạch định – lệch TTHCM); ba phương án còn lại đều phản ánh đúng ngữ liệu.

**`POLI202-CL19-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.25` (`14/15/12/15` tiếng)
> Từ mục tiêu đưa nghị quyết vào cuộc sống nêu ở câu `(4)`, hướng triển khai tuyên truyền nào sát tinh thần Tư tưởng Hồ Chí Minh nhất?
- **A.** Đọc nguyên văn hành chính mà không gắn với đời sống và thực tiễn *(14 tiếng)*
- **B.** Chạy theo thị hiếu giải trí để thay thế kiên định định hướng tư tưởng *(15 tiếng)*
- ✅ **C.** Gắn luận cứ khoa học với hình thức sáng tạo truyền cảm *(12 tiếng)*
- **D.** Tách riêng hoạt động hội thảo học thuật khỏi công tác giáo dục chính trị *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn (1)–(4) nối liền kiên định và sáng tạo (câu 1), khơi dậy khát vọng (câu 2), luận cứ khoa học (câu 3) với giáo dục đưa Nghị quyết vào cuộc sống (câu 4). 2. Áp dụng TTHCM: Phù hợp nguyên tắc gắn lý luận với thực tiễn (Chương I) và phong cách tuyên truyền sát quần chúng (Chương VI). 3. Loại nhiễu: Hai phương án đầu mắc bẫy đúng báo một phần – lệch TTHCM (giáo điều hành chính hoặc chạy theo thị hiếu giải trí); phương án tách hội thảo khỏi giáo dục trái thẳng câu (4).

### POLI202-CL20 — Cách tiếp cận so sánh và mở rộng nội hàm bảo vệ nền tảng tư tưởng trên mạng xã hội [SỬA CÂU HỎI CON]
- **Nguồn:** Giữ vững trận địa tư tưởng của Đảng trên không gian mạng (baochinhphu.vn, 07/06/2026) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong4`
- **URL:** https://baochinhphu.vn/giu-vung-tran-dia-tu-tuong-cua-dang-tren-khong-gian-mang-102260607105353638.htm

**`POLI202-CL20-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.40` (`13/10/14/13` tiếng)
> Hướng khảo cứu các nước khác được mô tả tại cặp câu `(3)`–`(4)` vận dụng trực tiếp phương pháp nào trong Chương I Giáo trình?
- **A.** Phương pháp văn bản học đối chiếu bản thảo gốc theo niên đại *(13 tiếng)*
- ✅ **B.** Phương pháp so sánh chọn lọc kinh nghiệm quốc tế *(10 tiếng)*
- **C.** Phương pháp lôgíc khái quát hóa quy luật nội tại phong trào yêu nước *(14 tiếng)*
- **D.** Phương pháp liên ngành triết học kết hợp nghiên cứu đạo đức học *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) khảo cứu kinh nghiệm một số đảng cộng sản và quốc gia; câu (4) dùng cách tiếp cận so sánh rút kinh nghiệm có giá trị tham khảo cho Việt Nam. 2. Áp dụng TTHCM: Vận dụng trực tiếp phương pháp so sánh có chọn lọc trong nghiên cứu Tư tưởng Hồ Chí Minh (Chương I). 3. Loại nhiễu: Ba phương án còn lại đều là phương pháp học thuật chân chính ở Chương I (đúng TTHCM – lệch báo, nhầm khái niệm cận kề về thao tác nghiên cứu).

**`POLI202-CL20-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [2, 5]` | Tỷ lệ dài: `1.30` (`11/10/13/11` tiếng)
> Cấu trúc triển khai ba phần ở câu `(2)` gắn kết với phạm vi mở rộng tại câu `(5)` theo trục biện chứng nào trong Tư tưởng Hồ Chí Minh?
- **A.** Kết hợp tinh thần dân tộc với bảo vệ biên giới *(11 tiếng)*
- **B.** Gắn quân sự chính quy với đối ngoại nhân dân *(10 tiếng)*
- ✅ **C.** Thống nhất lý luận với thực tiễn để bảo vệ chế độ mới *(13 tiếng)*
- **D.** Chú trọng đạo đức cán bộ với dân chủ cơ sở *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) triển khai theo logic lý luận, thực tiễn đến giải pháp; câu (5) mở rộng bảo vệ nền tảng tư tưởng gắn với bảo vệ Đảng, Nhà nước, Nhân dân, chế độ, lợi ích dân tộc và thành quả đổi mới. 2. Áp dụng TTHCM: Cụ thể hóa nguyên tắc thống nhất lý luận với thực tiễn và quan điểm toàn diện (Chương I). 3. Loại nhiễu: Ba phương án nhiễu đều mang thông điệp đúng (đúng TTHCM – lệch báo) nhưng thuộc mảng biên giới, quân sự-đối ngoại và cán bộ-dân chủ cơ sở.

**`POLI202-CL20-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.23` (`15/16/15/13` tiếng)
> Đặt câu `(4)` cạnh câu `(5)`, nhận định nào phản ánh bước phát triển đúng đắn về nội hàm bảo vệ nền tảng tư tưởng trên mạng xã hội?
- **A.** Sao chép nguyên mẫu mô hình kiểm soát của các đảng bạn để áp dụng *(15 tiếng)*
- **B.** Thu gọn mục tiêu bảo vệ vào riêng phạm vi khái niệm học thuật thuần túy *(16 tiếng)*
- **C.** Triển khai giải pháp kỹ thuật trước khi xác định rõ cơ sở lý luận *(15 tiếng)*
- ✅ **D.** Gắn lý luận với chế độ, dân tộc và thành quả đổi mới *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) khẳng định bảo vệ nền tảng ngày nay bao trùm cả Đảng, Nhà nước, Nhân dân, chế độ XHCN, lợi ích quốc gia-dân tộc và thành quả đổi mới; câu (4) chỉ coi kinh nghiệm nước ngoài là nguồn tham khảo. 2. Áp dụng TTHCM: Thể hiện tư duy toàn diện và tiếp thu có chọn lọc phù hợp thực tiễn Việt Nam (Chương I). 3. Loại nhiễu: Phương án sao chép nguyên mẫu đánh tráo tham khảo thành rập khuôn (đúng báo về nước ngoài – lệch TTHCM); hai phương án còn lại đảo ngược trình tự câu (2) và thu hẹp nội hàm câu (5).

**`POLI202-CL20-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: nhan-thuc-dai-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`13/15/15/15` tiếng)
> Dựa vào mạch lập luận toàn đoạn `(1)`–`(5)`, định hướng quản lý không gian mạng nào phù hợp nhất với tinh thần Tư tưởng Hồ Chí Minh?
- ✅ **A.** Kết hợp lý luận, thực tiễn và tham khảo chọn lọc quốc tế *(13 tiếng)*
- **B.** Áp dụng rập khuôn mô hình quản lý của các đảng cộng sản nước ngoài *(15 tiếng)*
- **C.** Thu hẹp đấu tranh mạng vào riêng xử lý kỹ thuật, bỏ qua lý luận *(15 tiếng)*
- **D.** Chú trọng bảo vệ học thuyết mà tách rời thành quả đổi mới đất nước *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) đi từ lý luận, thực tiễn đến giải pháp; câu (4) dùng cách tiếp cận so sánh tham khảo kinh nghiệm quốc tế; câu (5) gắn bảo vệ lý luận với chế độ, lợi ích dân tộc và thành quả đổi mới. 2. Áp dụng TTHCM: Quán triệt nguyên tắc thống nhất lý luận với thực tiễn và tiếp thu có chọn lọc, chống rập khuôn giáo điều (Chương I và Chương II). 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM: biến tham khảo thành rập khuôn, cắt bỏ khâu lý luận, hoặc tách bảo vệ học thuyết khỏi thành quả đổi mới.

### POLI202-CL21 — Tính Đảng, tính khoa học và chủ nghĩa yêu nước Việt Nam thời đại Hồ Chí Minh [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Khẳng định sức sống bền bỉ của khoa học lý luận chính trị (baochinhphu.vn, 22/11/2022) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong2`
- **URL:** https://baochinhphu.vn/khang-dinh-suc-song-ben-bi-cua-khoa-hoc-ly-luan-chinh-tri-10222112117594602.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Bổ sung/cân đối lại dấu ngoặc kép mở ở đầu câu (1) hoặc đối chiếu bản gốc baochinhphu.vn.

**`POLI202-CL21-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [5, 6]` | Tỷ lệ dài: `1.25` (`15/14/12/15` tiếng)
> Bước nâng tầm tư tưởng được phân tích tại cặp câu `(5)`–`(6)` gắn trực tiếp với cơ sở hình thành nào ở Chương II Giáo trình?
- **A.** Sự phân hóa xã hội Việt Nam dưới ách cai trị của thực dân Pháp *(15 tiếng)*
- **B.** Hành trình khảo sát thực tiễn thế giới từ năm 1911 đến năm 1920 *(14 tiếng)*
- ✅ **C.** Kết hợp chủ nghĩa yêu nước truyền thống với lý luận Mác-Lênin *(12 tiếng)*
- **D.** Ảnh hưởng bước đầu của Nho giáo và Phật giáo trong thời kỳ niên thiếu *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) luận giải bước phát triển từ chủ nghĩa yêu nước truyền thống lên chủ nghĩa yêu nước xã hội chủ nghĩa; câu (6) chỉ ra cơ sở lý luận Mác-Lênin, tư tưởng Hồ Chí Minh và chiều sâu lịch sử dân tộc. 2. Áp dụng TTHCM: Phản ánh trực tiếp sự giao thoa giữa giá trị truyền thống dân tộc với cơ sở lý luận Mác-Lênin (Chương II). 3. Loại nhiễu: Ba phương án còn lại đều là nội dung có thật của Chương II (đúng TTHCM – lệch báo, nhầm khái niệm cận kề giữa thực tiễn 1858, phân kỳ 1911-1920 và nhân sinh quan thời niên thiếu).

**`POLI202-CL21-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 6]` | Tỷ lệ dài: `1.27` (`11/11/14/12` tiếng)
> Sự phối hợp giữa yêu cầu mở đầu câu `(1)` và cơ sở luận giải ở câu `(6)` làm sáng tỏ cặp nguyên tắc biện chứng nào trong Chương I?
- **A.** Quan điểm toàn diện đi đôi lựa chọn khâu đột phá *(11 tiếng)*
- **B.** Đạo đức gia đình gắn liền với giao lưu văn hóa *(11 tiếng)*
- **C.** Trách nhiệm rèn luyện cá nhân đi liền tuân thủ quy chế chi bộ *(14 tiếng)*
- ✅ **D.** Tính đảng cách mạng thống nhất với tính khoa học khách quan *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu yêu cầu đặc biệt chú trọng nguyên tắc tính Đảng và tính khoa học khi tổng kết lịch sử; câu (6) nhấn mạnh sự luận giải sâu sắc, thuyết phục trên cơ sở Mác-Lênin, TTHCM và chiều sâu lịch sử. 2. Áp dụng TTHCM: Trực tiếp thuộc nguyên tắc thống nhất tính đảng và tính khoa học ở Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều là luận điểm tích cực trong giáo trình (đúng TTHCM – lệch báo) nhưng thuộc mảng đột phá kế hoạch, văn hóa gia đình (Chương VI) và sinh hoạt chi bộ (Chương IV).

**`POLI202-CL21-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [3, 4, 5, 6]` | Tỷ lệ dài: `1.50` (`10/14/15/11` tiếng)
> Soi chiếu câu `(3)`–`(4)` trong mạch phát triển ở câu `(5)`–`(6)`, cách hiểu nào làm lệch bản chất chủ nghĩa yêu nước thời đại Hồ Chí Minh?
- **A.** Nâng truyền thống dựng nước lên tầm yêu nước mới *(10 tiếng)*
- ✅ **B.** Xem lịch sử dân tộc đủ sức luận giải thay cho lý luận Mác-Lênin *(14 tiếng)*
- **C.** Gắn động lực tinh thần dân tộc với nhiệm vụ bảo vệ Tổ quốc mới *(15 tiếng)*
- **D.** Dựa đồng thời trên lý luận và chiều sâu lịch sử *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (6) đặt cả ba cơ sở ngang nhau gồm lý luận Mác-Lênin, tư tưởng Hồ Chí Minh và chiều sâu lịch sử dân tộc. 2. Áp dụng TTHCM: Chủ nghĩa yêu nước truyền thống chỉ trở thành chủ nghĩa yêu nước hiện đại khi được soi sáng bởi lý luận khoa học Mác-Lênin (Chương II). 3. Loại nhiễu: Phương án xem lịch sử đủ sức thay thế Mác-Lênin là bẫy đúng báo về cụm chiều sâu lịch sử – lệch TTHCM; ba phương án còn lại đều phản ánh đúng bước nâng tầm câu (5)–(6).

**`POLI202-CL21-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 5, 6]` | Tỷ lệ dài: `1.23` (`13/16/15/15` tiếng)
> Từ tinh thần xuyên suốt đoạn `(1)`–`(6)`, phương hướng nghiên cứu lý luận chính trị nào thể hiện đúng nhất Tư tưởng Hồ Chí Minh?
- ✅ **A.** Tổng kết thực tiễn lịch sử trên nền khoa học và tính đảng *(13 tiếng)*
- **B.** Khai thác cảm xúc tự hào dân tộc thay cho phân tích quy luật khách quan *(16 tiếng)*
- **C.** Giữ nguyên nội hàm yêu nước cổ truyền mà không bổ sung yếu tố mới *(15 tiếng)*
- **D.** Tách rời bài học lịch sử khỏi nhiệm vụ bảo vệ Tổ quốc hiện nay *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) đòi hỏi tổng kết thực tiễn gắn tính Đảng, tính khoa học; câu (5)–(6) kết hợp chiều sâu lịch sử với lý luận Mác-Lênin và TTHCM phục vụ bảo vệ Tổ quốc ở câu (2). 2. Áp dụng TTHCM: Vận dụng đồng bộ nguyên tắc tính đảng-khoa học, lịch sử-cụ thể (Chương I) và kế thừa truyền thống (Chương II). 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM vì phiến diện hóa một vế (thuần cảm xúc tự hào, giữ nguyên cổ truyền bỏ sáng tạo, tách rời quá khứ khỏi hiện tại).

### POLI202-CL22 — Thống nhất giữa lý luận và thực tiễn trong tác phẩm bảo vệ nền tảng tư tưởng [SỬA CÂU HỎI CON]
- **Nguồn:** 'Bảo vệ nền tảng tư tưởng của Đảng trong tình hình mới' thu hút sự quan tâm lớn của báo chí (baochinhphu.vn, 22/04/2024) | **Chương chính:** `chuong1` | **Liên chương:** `chuong1, chuong4`
- **URL:** https://baochinhphu.vn/bao-ve-nen-tang-tu-tuong-cua-dang-trong-tinh-hinh-moi-thu-hut-su-quan-tam-lon-cua-bao-chi-102240422135731583.htm

**`POLI202-CL22-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.30` (`13/11/10/10` tiếng)
> Hai căn bệnh bị phê phán ở phần cuối câu `(3)` gắn trực tiếp với yêu cầu nào trong phương pháp luận Chương I?
- ✅ **A.** Thống nhất giữa lý luận và thực tiễn lấy thực tiễn kiểm chứng *(13 tiếng)*
- **B.** Đặt nhận định trong đúng bối cảnh lịch sử cụ thể *(11 tiếng)*
- **C.** Giữ lập trường chính trị đi liền tính khoa học *(10 tiếng)*
- **D.** Kế thừa truyền thống kết hợp tinh hoa nhân loại *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) cảnh báo khắc phục tình trạng lý luận suông, giáo điều hoặc phản ánh thực tiễn mù quáng bằng cách dùng thực tiễn chứng minh lý luận. 2. Áp dụng TTHCM: Khớp nguyên văn nguyên tắc thống nhất giữa lý luận và thực tiễn thuộc Chương I. 3. Loại nhiễu: Ba phương án nhiễu đều là nguyên tắc xác thực của môn học (đúng TTHCM – lệch báo, nhầm khái niệm cận kề) nhưng hướng sang lịch sử-cụ thể, tính đảng-khoa học và nguồn gốc văn hóa.

**`POLI202-CL22-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [2, 3]` | Tỷ lệ dài: `1.18` (`11/12/13/11` tiếng)
> Vì sao tác phẩm chất lượng ở câu `(2)` phải đan xen cả hai mảng nội dung khi soi chiếu từ nguyên lý nhận thức Hồ Chí Minh?
- **A.** Tập trung dân chủ đi liền đề cao tự phê bình *(11 tiếng)*
- ✅ **B.** Lý luận căn cốt tránh giáo điều nhờ thực tiễn soi rọi *(12 tiếng)*
- **C.** Bản chất giai cấp công nhân gắn hài hòa với tính dân tộc *(13 tiếng)*
- **D.** Kế thừa truyền thống hiếu học nhằm xây dựng cán bộ *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nối liền luận giải vấn đề căn cốt của chủ nghĩa Mác-Lênin, TTHCM với phân tích vấn đề thời sự về xây dựng Đảng; câu (3) lý giải vai trò kiểm chứng lẫn nhau. 2. Áp dụng TTHCM: Minh họa sinh động quy luật tương tác biện chứng giữa lý luận và thực tiễn (Chương I). 3. Loại nhiễu: Ba phương án còn lại đều là mệnh đề đúng của giáo trình (đúng TTHCM – lệch báo) nhưng thuộc Chương IV (tập trung dân chủ, bản chất giai cấp) và Chương VI (hiếu học, cán bộ).

**`POLI202-CL22-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 2, 4]` | Tỷ lệ dài: `1.50` (`10/15/10/14` tiếng)
> Kết hợp đánh giá chất lượng ba khối báo chí ở câu `(4)` với câu `(2)`, nhận định nào hiểu sai tinh thần vận dụng Tư tưởng Hồ Chí Minh?
- **A.** Cả báo Trung ương và địa phương cùng đầu tư *(10 tiếng)*
- **B.** Tạp chí nghiên cứu kết hợp gắn sát thực tiễn xây dựng chỉnh đốn Đảng *(15 tiếng)*
- **C.** Lao động nghiên cứu nâng hàm lượng tri thức bài *(10 tiếng)*
- ✅ **D.** Phân công báo Trung ương lo lý luận còn địa phương chỉ đưa tin *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) ghi nhận chất lượng tương đối đồng đều giữa cả báo Trung ương, báo địa phương và tạp chí; câu (2) nhấn mạnh các vệt bài gắn lý luận căn cốt với vấn đề thời sự. 2. Áp dụng TTHCM: Phản bác tư duy chia cắt máy móc lý luận khỏi thực tiễn (Chương I). 3. Loại nhiễu: Phương án phân công cứng nhắc cắt đôi hai mặt thống nhất (đúng báo về tên ba khối – lệch TTHCM); ba phương án còn lại đều phản ánh chính xác tinh thần câu (1), (2) và (4).

**`POLI202-CL22-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`14/14/13/14` tiếng)
> Để nâng cao hiệu quả tác phẩm bảo vệ nền tảng tư tưởng từ toàn đoạn `(1)`–`(4)`, định hướng nào đúng nhất theo Tư tưởng Hồ Chí Minh?
- **A.** Coi phân tích thời sự là mảng tách rời khỏi kho tàng lý luận *(14 tiếng)*
- **B.** Ưu tiên tin ngắn cập nhật nhanh để thay cho vệt bài chuyên sâu *(14 tiếng)*
- ✅ **C.** Gắn lý luận căn cốt với thực tiễn xây dựng, chỉnh đốn Đảng *(13 tiếng)*
- **D.** Tách rời hoàn toàn công tác báo chí khỏi định hướng chỉnh đốn Đảng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn (1)–(4) biểu dương lao động nghiên cứu công phu (câu 1), vệt bài gắn lý luận căn cốt với thời sự xây dựng, chỉnh đốn Đảng (câu 2), tránh giáo điều lẫn mù quáng (câu 3). 2. Áp dụng TTHCM: Kết hợp thống nhất lý luận-thực tiễn (Chương I) với nhiệm vụ xây dựng, chỉnh đốn Đảng trong sạch vững mạnh (Chương IV). 3. Loại nhiễu: Ba phương án nhiễu đều mắc bẫy đúng báo một phần – lệch TTHCM vì đánh mất một vế thiết yếu (tách thời sự khỏi lý luận, bỏ vệt bài sâu, tách báo chí khỏi chỉnh đốn Đảng).

### POLI202-CL23 — Hành trình từ Nguyễn Tất Thành đến biểu tượng giải phóng dân tộc [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Lan tỏa di sản Hồ Chí Minh và Ngày Văn hoá Việt Nam tại Hy Lạp (baochinhphu.vn, 25/06/2026) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong5, chuong6`
- **URL:** https://baochinhphu.vn/lan-toa-di-san-ho-chi-minh-va-ngay-van-hoa-viet-nam-tai-hy-lap-102260625120109678.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Ngữ liệu gốc có 7 dấu ngoặc kép (lẻ): câu (4) mở dấu ngoặc kép trước 'Càng trong bước chuyển lớn...' nhưng thiếu dấu đóng ngoặc kép ở cuối câu sau cụm 'giữ vững tư tưởng Hồ Chí Minh.'. Cần đối chiếu bài gốc baochinhphu.vn để xác nhận câu trích đầy đủ và đóng ngoặc chuẩn.

**`POLI202-CL23-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.17` (`13/14/14/12` tiếng)
> Điểm xuất phát của nhân vật được nhắc ở đầu tên chuyên đề tại câu (2) gắn với cơ sở hình thành nào?
- ✅ **A.** Chủ nghĩa yêu nước truyền thống tạo động lực tìm đường đầu tiên *(13 tiếng)*
- **B.** Tinh hoa văn hóa phương Đông bồi đắp chuẩn mực tu dưỡng cá nhân *(14 tiếng)*
- **C.** Tư tưởng dân chủ phương Tây định hướng mô hình nhà nước pháp quyền *(14 tiếng)*
- **D.** Học thuyết Mác–Lênin tạo bước ngoặt nhảy vọt về thế giới quan *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) và tên chuyên đề ở câu (2) lấy mốc người thanh niên yêu nước Nguyễn Tất Thành ra đi tìm đường cứu nước năm 1911 làm điểm mở đầu. 2. Áp dụng TTHCM: Theo Chương II, chủ nghĩa yêu nước truyền thống là cơ sở khởi nguồn và động lực tinh thần đầu tiên thúc đẩy Người lên đường. 3. Loại nhiễu: Phương án B (phương Đông) thiên về đạo đức–nhân ái, C (phương Tây) mở rộng tầm nhìn dân quyền, còn D (Mác–Lênin) là bước ngoặt thế giới quan năm 1920 trở về sau.

**`POLI202-CL23-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [2, 3]` | Tỷ lệ dài: `1.08` (`14/14/13/13` tiếng)
> Cách bài viết nối hai danh hiệu ở câu (2) với đóng góp quốc tế nêu ở câu (3) phản ánh trục quan hệ nào?
- **A.** Cải tạo quan hệ sản xuất đi đôi chăm lo đời sống vật chất *(14 tiếng)*
- **B.** Kế thừa đạo lý phương Đông gắn với quản trị hành chính hiện đại *(14 tiếng)*
- ✅ **C.** Giải phóng dân tộc gắn liền hòa bình, tiến bộ của nhân loại *(13 tiếng)*
- **D.** Xây dựng Đảng cầm quyền song hành kiểm soát quyền lực nhà nước *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nêu song hành hai danh hiệu giải phóng dân tộc và văn hóa; câu (3) nối quyết tâm của một dân tộc với cuộc đấu tranh chung của nhân loại. 2. Áp dụng TTHCM: Sự kết nối này biểu đạt quan hệ hữu cơ giữa sứ mệnh dân tộc với xu thế hòa bình, dân chủ và tiến bộ thời đại. 3. Loại nhiễu: Ba phương án A, B, D đều là mệnh đề đúng của môn TTHCM nhưng lệch sang kinh tế quá độ (Ch. III), tu dưỡng–quản trị và tổ chức bộ máy (Ch. IV).

**`POLI202-CL23-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: co-so-thuc-tien`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.08` (`13/14/14/13` tiếng)
> Dựa vào yêu cầu đặt ra ở câu (4), định hướng nào xử lý đúng quan hệ giữa di sản tư tưởng và hội nhập hiện nay?
- **A.** Ưu tiên khẩu hiệu năm 1911 nguyên vẹn trong đối ngoại đương đại *(13 tiếng)*
- **B.** Lấy giao lưu văn hóa châu Âu thay thế dần nền tảng lý luận *(14 tiếng)*
- **C.** Coi kỷ niệm lịch sử chỉ phục vụ giáo dục lưu niệm truyền thống *(14 tiếng)*
- ✅ **D.** Kiên định nền tảng tư tưởng để định hướng phát triển, hội nhập *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nhấn mạnh giữa bước chuyển lớn của lịch sử vẫn phải giữ vững tư tưởng Hồ Chí Minh cho công cuộc phát triển và hội nhập. 2. Áp dụng TTHCM: Vận dụng đúng là kiên định nguyên tắc nền tảng song song với đổi mới phương pháp thích ứng bối cảnh mới. 3. Loại nhiễu: Phương án A mắc bệnh giáo điều sao chép; phương án B đánh mất nền tảng lý luận; phương án C thu hẹp giá trị thời đại của di sản thành ký ức quá khứ.

**`POLI202-CL23-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.07` (`15/14/15/14` tiếng)
> Đối chiếu mạch ý từ câu (1) đến câu (4), nhận định tổng hợp nào bóp méo giá trị thời đại của di sản Hồ Chí Minh?
- **A.** Câu (1) nối dấu mốc 1911 với hoạt động đối ngoại Việt Nam hiện đại *(15 tiếng)*
- ✅ **B.** Câu (4) xem di sản chủ yếu mang giá trị tham khảo lịch sử *(14 tiếng)*
- **C.** Câu (2) phác họa bước phát triển từ yêu nước đến tầm vóc văn hóa *(15 tiếng)*
- **D.** Câu (3) hòa quyện khát vọng dân tộc với mục tiêu chung nhân loại *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) khẳng định rõ tầm vóc di sản để lại cho phát triển và hội nhập hiện nay, càng chuyển biến lớn càng phải giữ vững. 2. Áp dụng TTHCM: Gán cho câu (4) cách hiểu chỉ mang tính tham khảo lịch sử là phủ nhận sức sống thời đại và vai trò soi đường của TTHCM. 3. Loại nhiễu: Các nhận định A (câu 1 gắn mốc 1911 với quan hệ VN–Hy Lạp), C (câu 2 về hành trình tư tưởng) và D (câu 3 về tầm vóc nhân loại) đều khớp chặt văn bản.

### POLI202-CL24 — Từ Bến cảng Nhà Rồng (1911) đến bước ngoặt Đại hội Tua (1920) [SỬA CÂU HỎI CON]
- **Nguồn:** "Người là niềm tin tất thắng": Khẳng định sức sống trường tồn của tư tưởng Hồ Chí Minh (baochinhphu.vn, 17/05/2021) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong3`
- **URL:** https://baochinhphu.vn/nguoi-la-niem-tin-tat-thang-khang-dinh-suc-song-truong-ton-cua-tu-tuong-ho-chi-minh-102292406.htm

**`POLI202-CL24-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.18` (`12/13/11/12` tiếng)
> Cột mốc nêu tại câu (3) và câu (4) khép lại giai đoạn nào theo phân kỳ Chương II giáo trình POLI202?
- **A.** Trước năm 1911: nuôi dưỡng chí hướng qua truyền thống quê hương *(12 tiếng)*
- **B.** 1920–1930: hình thành cơ bản tư tưởng và chuẩn bị sáng lập Đảng *(13 tiếng)*
- ✅ **C.** 1911–1920: hình thành tư tưởng cứu nước theo hướng vô sản *(11 tiếng)*
- **D.** 1930–1941: vượt thử thách, giữ vững đường lối cách mạng đúng đắn *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3)–(4) xác định sự kiện tháng 12/1920 tại Đại hội XVIII Đảng Xã hội Pháp, khi Người đến với chủ nghĩa Mác–Lênin và gia nhập Quốc tế III. 2. Áp dụng TTHCM: Theo phân kỳ Chương II, mốc 12/1920 khép lại thời kỳ 1911–1920 (hình thành tư tưởng cứu nước, giải phóng dân tộc theo con đường vô sản). 3. Loại nhiễu: Ba phương án A, B, D là các thời kỳ liền kề trước 1911 (chưa ra đi), 1920–1930 (chuẩn bị lập Đảng) và 1930–1941 (kiên trì đường lối sau khi có Đảng).

**`POLI202-CL24-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.17` (`12/14/13/12` tiếng)
> Quá trình chuyển từ xuất phát điểm câu (1)–(2) sang lựa chọn ở câu (3)–(4) thể hiện quy luật nhận thức nào?
- ✅ **A.** Yêu nước qua khảo nghiệm thực tiễn dẫn tới chủ nghĩa Mác–Lênin *(12 tiếng)*
- **B.** Đạo lý nhân nghĩa truyền thống tự giải quyết bế tắc đường lối cũ *(14 tiếng)*
- **C.** Hoạt động nghị trường phương Tây trực tiếp tạo dựng nhà nước mới *(13 tiếng)*
- **D.** Liên minh công–nông trong nước hoàn thiện trước chuyến ra đi 1911 *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Từ khát vọng yêu nước rời bến Nhà Rồng năm 1911 ở câu (1)–(2), qua gần 10 năm bôn ba, Người mới đạt bước ngoặt tiếp nhận Mác–Lênin cuối năm 1920 ở câu (3)–(4). 2. Áp dụng TTHCM: Đây là quy luật chuyển hóa từ chủ nghĩa yêu nước sang chủ nghĩa Mác–Lênin nhờ khảo nghiệm thực tiễn. 3. Loại nhiễu: Phương án B phủ nhận vai trò lý luận khoa học mới; phương án C nhầm mốc 1920 với 1945; phương án D đẩy liên minh công–nông về sai giai đoạn lịch sử.

**`POLI202-CL24-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.08` (`14/13/13/14` tiếng)
> Từ bước ngoặt ở câu (4), bài học phương pháp luận nào thích hợp cho công tác lý luận của Đảng hiện nay?
- **A.** Áp dụng rập khuôn mô hình đảng phái châu Âu vào thực tiễn mới *(14 tiếng)*
- ✅ **B.** Gắn kiên định lập trường với khảo sát thực tiễn để sáng tạo *(13 tiếng)*
- **C.** Nghiêng về cải lương xã hội phương Tây thay cho mục tiêu XHCN *(13 tiếng)*
- **D.** Tập trung ghi nhớ niên biểu 1920, hạn chế kiểm nghiệm ngoài đời sống *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Lá phiếu tại Đại hội Tua cuối năm 1920 ở câu (4) là kết tinh của quá trình gần 10 năm khảo nghiệm thực tiễn ở câu (1)–(3) để chọn con đường giải phóng dân tộc. 2. Áp dụng TTHCM: Bài học cho hiện nay là kiên định mục tiêu độc lập dân tộc gắn CNXH nhưng luôn bám sát, khảo sát thực tiễn để đổi mới sáng tạo. 3. Loại nhiễu: Phương án A sao chép giáo điều; phương án C đi lại con đường cải lương Người đã vượt qua năm 1920; phương án D tách rời lý luận khỏi thực tiễn.

**`POLI202-CL24-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.17` (`12/13/14/14` tiếng)
> Rà soát toàn đoạn (1)–(4) theo phân kỳ Chương II, chi tiết phân tích nào bị đặt sai trình tự lịch sử?
- **A.** Mốc 5/6/1911 ở câu (1) mở đầu hành trình sang phương Tây *(12 tiếng)*
- **B.** Câu (3) phân biệt chặng ba thập kỷ với bước ngoặt năm 1920 *(13 tiếng)*
- **C.** Câu (4) cụ thể hóa bước ngoặt lý luận bằng sự kiện tháng 12/1920 *(14 tiếng)*
- ✅ **D.** Câu (2) chứng tỏ hệ lý luận vô sản hoàn tất ngay năm 1911 *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) gọi ngày 5/6/1911 là xuất phát điểm chứ không nói Người đã hoàn tất hệ lý luận cách mạng vô sản lúc rời bến Nhà Rồng. 2. Áp dụng TTHCM: Phải gần 10 năm sau (12/1920) Người mới đến với chủ nghĩa Mác–Lênin và bước vào giai đoạn 1920–1930 mới hình thành cơ bản tư tưởng về cách mạng Việt Nam. 3. Loại nhiễu: Ba nhận định A, B, C về câu (1), câu (3) và câu (4) đều khớp chính xác cả dữ liệu văn bản lẫn phân kỳ giáo trình.

### POLI202-CL25 — Sự gặp gỡ giữa chủ nghĩa yêu nước Việt Nam và thời đại mới [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Người là Hồ Chí Minh (baochinhphu.vn, 19/05/2019) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong3, chuong5`
- **URL:** https://baochinhphu.vn/nguoi-la-ho-chi-minh-102256152.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Cuối câu (4) còn dính số chú thích nguồn '7 .' ('...và trên toàn thế giới"7 .'). Ngoài ra dấu ngoặc kép mở ở câu (3) trước 'Người có tầm nhìn...' kéo sang câu (4). Cần xóa ký hiệu chú thích '7 .' và kiểm tra lại nguồn gốc trích dẫn trên báo gốc.

**`POLI202-CL25-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-thuc-tien`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.09` (`11/12/12/11` tiếng)
> Những yếu tố quốc tế được liệt kê ở vế giữa câu (1) trực tiếp thuộc nhóm cơ sở nào của Chương II?
- **A.** Thực tiễn Việt Nam với khủng hoảng khuynh hướng phong kiến *(11 tiếng)*
- ✅ **B.** Thực tiễn thế giới đầu thế kỷ XX mở thời đại mới *(12 tiếng)*
- **C.** Nhân tố chủ quan qua năng lực tư duy và đạo đức *(12 tiếng)*
- **D.** Truyền thống dân tộc về tinh thần cố kết cộng đồng *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Vế giữa câu (1) nhắc tới thực tiễn đấu tranh của công nhân, nhân dân lao động năm châu và Cách mạng Tháng Mười Nga. 2. Áp dụng TTHCM: Trong hệ thống cơ sở hình thành TTHCM (Chương II), các sự kiện này thuộc nhóm cơ sở thực tiễn thế giới đầu thế kỷ XX tạo thời cơ cho cách mạng thuộc địa. 3. Loại nhiễu: Phương án A nói về thực tiễn trong nước (chỉ gợi qua tên các sĩ phu ở đầu câu); phương án C thuộc phẩm chất cá nhân; phương án D là nguồn gốc lý luận dân tộc.

**`POLI202-CL25-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [1, 4]` | Tỷ lệ dài: `1.17` (`14/13/14/12` tiếng)
> Các cặp phạm trù song hành ở câu (4) phản ánh trực tiếp nguyên lý liên hệ nào trong hệ thống TTHCM?
- **A.** Xây dựng văn hóa đại chúng gắn liền bài trừ hủ tục lạc hậu *(14 tiếng)*
- **B.** Bồi dưỡng đức tài cán bộ gắn liền rèn luyện trong thực tiễn *(13 tiếng)*
- **C.** Giữ kỷ luật tập trung dân chủ đi đôi nâng cao tự phê bình *(14 tiếng)*
- ✅ **D.** Gắn giải phóng dân tộc với CNXH và đoàn kết quốc tế *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) đặt quyện vào nhau hai cặp quan hệ: độc lập dân tộc–chủ nghĩa xã hội và chủ nghĩa yêu nước–chủ nghĩa quốc tế vô sản. 2. Áp dụng TTHCM: Đây là tầm nhìn chiến lược cốt lõi gắn kết mục tiêu dân tộc với giai cấp và sức mạnh thời đại mới. 3. Loại nhiễu: Ba phương án A, B, C đều đúng với giáo trình POLI202 nhưng lệch sang chương văn hóa (Ch. VI), đạo đức cán bộ (Ch. VI) và nguyên tắc xây dựng Đảng (Ch. IV).

**`POLI202-CL25-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.15` (`14/13/15/15` tiếng)
> Vận dụng tầm nhìn ở câu (4) vào bối cảnh toàn cầu hóa hiện nay, định hướng nào thể hiện đúng sự sáng tạo?
- ✅ **A.** Kiên định độc lập dân tộc gắn CNXH, kết hợp nội lực quốc tế *(14 tiếng)*
- **B.** Điều chỉnh dần định hướng XHCN để thu hút mạnh dòng vốn ngoài *(13 tiếng)*
- **C.** Ưu tiên khép kín kinh tế nhằm bảo vệ tuyệt đối chủ nghĩa yêu nước *(15 tiếng)*
- **D.** Khôi phục nguyên mẫu hợp tác khối xã hội chủ nghĩa giữa thế kỷ XX *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) gắn chặt cách mạng giải phóng dân tộc với cách mạng XHCN, đồng thời gắn một nước với toàn thế giới trên nền câu (1)–(3). 2. Áp dụng TTHCM: Vận dụng sáng tạo hiện nay là giữ vững độc lập dân tộc gắn CNXH và kết hợp sức mạnh nội sinh với nguồn lực tiến bộ quốc tế. 3. Loại nhiễu: Phương án B đánh đổi định hướng lý luận lấy vốn ngoài; phương án C đối lập yêu nước với hội nhập; phương án D giáo điều sao chép mô hình lịch sử cũ.

**`POLI202-CL25-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.15` (`13/13/13/15` tiếng)
> Kết nối bốn câu (1)–(4), phương án nào khái quát chuẩn xác nhất chuỗi nhân quả tới mốc 1941 và 1945?
- **A.** Mốc 28/1/1941 diễn ra trước hành trình khảo sát phong trào năm châu *(13 tiếng)*
- **B.** Thắng lợi 2/9/1945 mở đường cho Cách mạng Tháng Mười Nga nổ ra *(13 tiếng)*
- ✅ **C.** Hội tụ yêu nước, thực tiễn quốc tế và Mác–Lênin sinh tầm nhìn *(13 tiếng)*
- **D.** Các sĩ phu tiền bối ở câu (1) đã lập sẵn đường lối vô sản *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu sự gặp gỡ giữa khát vọng tiền bối, thực tiễn năm châu và ánh sáng Mác–Lênin, dẫn đến mốc 1941 (2), 1945 (3) và tầm nhìn chiến lược (4). 2. Áp dụng TTHCM: Mạch này khẳng định đầy đủ sự kết hợp giữa cơ sở truyền thống, thực tiễn thế giới và lý luận Mác–Lênin tạo nên tư tưởng gắn ĐLDT với CNXH. 3. Loại nhiễu: Ba phương án A, B, D đều đảo ngược lịch sử (1941 trước bôn ba; 1945 sinh ra 1917; gán khuynh hướng vô sản cho cụ Phan Bội Châu, Phan Châu Trinh).

### POLI202-CL26 — Nhà văn hóa lớn và khát vọng hòa bình, đối thoại quốc tế [SỬA CÂU HỎI CON]
- **Nguồn:** Tôn vinh Chủ tịch Hồ Chí Minh tại Bồ Đào Nha (baochinhphu.vn, 06/09/2026) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong5, chuong6`
- **URL:** https://baochinhphu.vn/ton-vinh-chu-tich-ho-chi-minh-tai-bo-dao-nha-102260906202257894.htm

**`POLI202-CL26-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Tinh thần mở rộng với giá trị chung nhân loại nêu ở đầu câu (5) gợi trực tiếp tới nguồn gốc nào ở Chương II?
- ✅ **A.** Tiếp thu chọn lọc tinh hoa văn hóa nhân loại trên nền tự chủ *(14 tiếng)*
- **B.** Kế thừa truyền thống tương thân tương ái lâu đời trong làng xã *(13 tiếng)*
- **C.** Phân tích mâu thuẫn đối kháng giai cấp theo phương pháp duy vật *(13 tiếng)*
- **D.** Tổng kết kinh nghiệm xây dựng chính đảng tại các nước thuộc địa *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đầu câu (5) nêu sự gắn kết khát vọng độc lập với hòa bình, tự do, công lý và tiến bộ xã hội chung của nhân loại kèm tôn trọng khác biệt. 2. Áp dụng TTHCM: Biểu hiện này phản ánh nguồn gốc tiếp thu có chọn lọc tinh hoa văn hóa nhân loại gắn liền giữ vững độc lập, tự chủ. 3. Loại nhiễu: Phương án B thuộc nguồn truyền thống dân tộc nội sinh; phương án C thiên về phân tích giai cấp Mác–Lênin; phương án D lệch sang kinh nghiệm tổ chức Đảng.

**`POLI202-CL26-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong5`, `sub: doan-ket-quoc-te`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.07` (`15/14/15/14` tiếng)
> Cấu trúc nhượng bộ–kiên định ở nửa sau câu (5) minh họa cho nguyên tắc nào trong Chương V TTHCM?
- **A.** Kết hợp xây dựng kinh tế hiện đại với củng cố quốc phòng địa phương *(15 tiếng)*
- ✅ **B.** Đoàn kết quốc tế chân thành đi đôi giữ vững độc lập, tự chủ *(14 tiếng)*
- **C.** Giữ vững kỷ luật tập trung dân chủ đi đôi tự phê bình trong Đảng *(15 tiếng)*
- **D.** Bồi dưỡng chuyên môn nghiệp vụ gắn với rèn luyện đạo đức cán bộ *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Nửa sau câu (5) đề cao đối thoại, hợp tác, chân thành và tôn trọng khác biệt, song kiên định độc lập dân tộc và quyền tự quyết. 2. Áp dụng TTHCM: Đây chính là nguyên tắc đoàn kết quốc tế trên nền tảng độc lập, tự chủ, có lý có tình thuộc Chương V. 3. Loại nhiễu: Ba phương án A, C, D đều là quan hệ đúng của giáo trình nhưng nằm ngoài phạm vi đối ngoại: kinh tế–quốc phòng (Ch. III), kỷ luật Đảng (Ch. IV) và đức–tài (Ch. VI).

**`POLI202-CL26-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong5`, `sub: doan-ket-quoc-te`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.14` (`15/14/14/16` tiếng)
> Áp dụng cặp yêu cầu nêu tại câu (4) và (5) vào đường lối đối ngoại Việt Nam hiện nay, lựa chọn nào đúng?
- **A.** Hạn chế trao đổi đa chiều về khác biệt văn hóa ở diễn đàn chung *(15 tiếng)*
- **B.** Linh hoạt điều chỉnh quyền tự quyết để tạo đồng thuận đa số nhanh *(14 tiếng)*
- ✅ **C.** Chủ động đối thoại đa phương, giữ vững độc lập và quyền tự quyết *(14 tiếng)*
- **D.** Thu hẹp cơ chế đối thoại vì hòa bình nhằm bảo vệ an ninh nội bộ *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nêu tầm vóc người bạn chân thành của các dân tộc, câu (5) gắn đối thoại, tôn trọng khác biệt với kiên định quyền tự quyết. 2. Áp dụng TTHCM: Vận dụng đúng vào ngoại giao Việt Nam hiện nay là cởi mở hợp tác đa phương trên nguyên tắc tôn trọng lẫn nhau nhưng không nhân nhượng chủ quyền. 3. Loại nhiễu: Phương án A né tránh khác biệt; phương án B đánh đổi nguyên tắc độc lập vì đồng thuận hình thức; phương án D ngả sang tự cô lập trái tinh thần câu (4).

**`POLI202-CL26-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.17` (`12/14/14/14` tiếng)
> Đánh giá tính chặt chẽ của các nhận xét về câu (1)–(5), phát biểu nào làm méo nội dung văn bản?
- **A.** Câu (1)–(2) đặt mốc Lisboa 1912 trong mạch từ 1911 đến 1945 *(12 tiếng)*
- **B.** Câu (3) nêu ý nghĩa biểu tượng của chặng dừng tại Bồ Đào Nha *(14 tiếng)*
- **C.** Câu (5) khép lại bằng nguyên tắc kết hợp đối thoại và tự quyết *(14 tiếng)*
- ✅ **D.** Câu (4) đặt vai trò văn hóa tách biệt khỏi giải phóng dân tộc *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) viết cấu trúc nối tiếp khẳng định Người không chỉ là lãnh tụ giải phóng dân tộc mà còn là nhà văn hóa lớn, tức hai mặt hòa quyện. 2. Áp dụng TTHCM: Tách rời vai trò nhà văn hóa khỏi lãnh tụ giải phóng dân tộc là trái hẳn bản chất thống nhất nhân cách–sự nghiệp Hồ Chí Minh. 3. Loại nhiễu: Ba nhận xét A, B, C về câu (1)–(2), câu (3) và câu (5) đều bám sát trình tự và ý nghĩa của đoạn trích.

### POLI202-CL27 — Chuẩn bị lý luận và bước ngoặt thành lập Đảng năm 1930 [SỬA CÂU HỎI CON]
- **Nguồn:** Kỷ niệm 102 năm Bác Hồ ra đi tìm đường cứu nước (baochinhphu.vn, 05/06/2013) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong4`
- **URL:** https://baochinhphu.vn/ky-niem-102-nam-bac-ho-ra-di-tim-duong-cuu-nuoc-102144006.htm

**`POLI202-CL27-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.08` (`13/13/12/12` tiếng)
> Chuỗi hoạt động chuẩn bị được mô tả ở câu (1) gắn trực tiếp với giai đoạn nào trong Chương II?
- **A.** 1911–1920: khảo nghiệm thực tiễn nhằm xác lập khuynh hướng vô sản mới *(13 tiếng)*
- **B.** 1941–1969: hoàn thiện toàn diện tư tưởng trong kháng chiến và kiến quốc *(13 tiếng)*
- **C.** 1930–1941: kiên trì giữ vững đường lối trước thử thách thực dân *(12 tiếng)*
- ✅ **D.** 1920–1930: hình thành cơ bản tư tưởng và chuẩn bị lập Đảng *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) mô tả việc truyền bá Mác–Lênin vào phong trào trong nước trong thập niên 1920 để chuẩn bị lập chính đảng, nối sang mốc 1930 ở câu (2). 2. Áp dụng TTHCM: Đây là nội dung đặc trưng trung tâm của thời kỳ 1920–1930 trong phân kỳ Chương II. 3. Loại nhiễu: Phương án A (1911–1920) chưa xúc tiến lập tổ chức trong nước; phương án B (1941–1969) và C (1930–1941) diễn ra sau khi Đảng đã thành lập.

**`POLI202-CL27-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.15` (`14/15/13/13` tiếng)
> Ba thành tố xuất hiện song hành tại câu (1) giải thích trực tiếp quy luật nào ở Chương IV TTHCM?
- **A.** Tự phê bình giúp đội ngũ đảng viên giữ vững bản lĩnh tiên phong *(14 tiếng)*
- **B.** Tập trung dân chủ bảo đảm thống nhất ý chí trong toàn bộ tổ chức *(15 tiếng)*
- ✅ **C.** Quy luật đặc thù ra đời của Đảng Cộng sản ở Việt Nam *(13 tiếng)*
- **D.** Gắn bó nhân dân giúp Đảng cầm quyền tránh nguy cơ quan liêu *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu ba thành tố: chủ nghĩa Mác–Lênin, phong trào công nhân và phong trào yêu nước dẫn đến sự ra đời Đảng năm 1930 ở câu (2). 2. Áp dụng TTHCM: Theo Chương IV, đây là quy luật đặc thù hình thành Đảng Cộng sản Việt Nam tại nước thuộc địa nửa phong kiến (bổ sung yếu tố phong trào yêu nước). 3. Loại nhiễu: Ba phương án A (tự phê bình), B (tập trung dân chủ) và D (gắn bó nhân dân) là các nguyên tắc xây dựng, hoạt động của Đảng sau khi đã thành lập.

**`POLI202-CL27-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Từ nguyên nhân chấm dứt khủng hoảng nêu ở câu (1)–(2), công tác xây dựng Đảng hiện nay cần ưu tiên gì?
- **A.** Chỉ rèn luyện lý luận trong cơ quan nghiên cứu, tách phong trào *(13 tiếng)*
- ✅ **B.** Gắn giáo dục lý luận với khơi dậy yêu nước và dân sinh *(13 tiếng)*
- **C.** Dựa vào uy tín lịch sử 1930 thay cho tổng kết đổi mới *(13 tiếng)*
- **D.** Tăng hoạt động kỷ niệm mốc 1911 thay cho phát triển đường lối *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Thành công năm 1930 ở câu (2) bắt nguồn từ sự kết hợp truyền bá lý luận Mác–Lênin với phong trào công nhân và yêu nước ở câu (1). 2. Áp dụng TTHCM: Vận dụng sáng tạo là luôn gắn chặt học tập lý luận Mác–Lênin, TTHCM với thực tiễn dân sinh và tinh thần yêu nước của nhân dân. 3. Loại nhiễu: Phương án A tách lý luận khỏi quần chúng; phương án C ỷ lại thành tựu cũ bỏ qua đổi mới; phương án D lấy nghi lễ kỷ niệm thay thế công tác đường lối.

**`POLI202-CL27-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`13/13/13/14` tiếng)
> Soát xét trình tự nhân quả toàn đoạn (1)–(4), nhận định nào đảo lộn mốc thời gian của sự kiện?
- ✅ **A.** Đặt kết quả câu (2) xuất hiện trước quá trình ở câu (1) *(13 tiếng)*
- **B.** Nối câu (1) như khâu chuẩn bị then chốt cho bước ngoặt 1930 *(13 tiếng)*
- **C.** Xem câu (3) là điểm mở đầu cuộc trường chinh giành độc lập *(13 tiếng)*
- **D.** Ghi nhận câu (4) bổ sung không gian lịch sử nơi tiễn Người đi *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nói rõ việc Đảng ra đời năm 1930 mới chấm dứt khủng hoảng, giúp nhân dân vươn lên làm chủ — tức là hệ quả sau thập niên 1920 ở câu (1). 2. Áp dụng TTHCM: Đảo kết quả câu (2) lên trước quá trình chuẩn bị câu (1) làm sai lệch hoàn toàn logic phát triển của thời kỳ 1920–1930. 3. Loại nhiễu: Ba nhận định B, C, D về vai trò câu (1), tầm vóc câu (3) và yếu tố địa lý câu (4) đều trung thực với văn bản.

### POLI202-CL28 — Chí hướng cứu nước tuổi 21 tại Bến cảng Nhà Rồng (5/6/1911) [SỬA CÂU HỎI CON]
- **Nguồn:** Thủ tướng dâng hương tưởng nhớ Chủ tịch Hồ Chí Minh, kỷ niệm 111 năm Ngày Người ra đi tìm đường cứu nước (baochinhphu.vn, 05/06/2022) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong6`
- **URL:** https://baochinhphu.vn/thu-tuong-dang-huong-tuong-nho-chu-tich-ho-chi-minh-ky-niem-111-nam-ngay-nguoi-ra-di-tim-duong-cuu-nuoc-102220605083140464.htm

**`POLI202-CL28-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.17` (`14/14/12/12` tiếng)
> Lời bộc bạch ở câu (4) và câu (5) làm lộ rõ nhất nhân tố chủ quan nào theo Chương II?
- **A.** Năng lực vận dụng thành thạo phép biện chứng trong phân tích giai cấp *(14 tiếng)*
- **B.** Kỹ năng tập hợp mặt trận dân tộc rộng rãi thời kỳ kháng chiến *(14 tiếng)*
- ✅ **C.** Tư duy độc lập, trọng khảo nghiệm thực tiễn vì đồng bào *(12 tiếng)*
- **D.** Kinh nghiệm thiết lập nhà nước pháp quyền theo Hiến pháp mới *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4)–(5) ghi lại tâm nguyện năm 21 tuổi (1911): muốn ra ngoài xem xét các nước làm thế nào rồi trở về giúp đồng bào. 2. Áp dụng TTHCM: Lời nói đó trực tiếp biểu lộ nhân tố chủ quan gồm tư duy độc lập, tự chủ, trọng thực tiễn gắn với tấm lòng phụng sự nhân dân (Chương II). 3. Loại nhiễu: Ba phương án A (biện chứng giai cấp, sau 1920), B (mặt trận, sau 1941) và D (nhà nước pháp quyền, sau 1945) đều hình thành ở các giai đoạn muộn hơn.

**`POLI202-CL28-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: co-so-li-luan`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.15` (`15/14/15/13` tiếng)
> Cấu trúc hai vế trong câu (5) tạo nên sự khác biệt nào về động lực so với lối cũ đầu thế kỷ XX?
- **A.** Kết hợp tích lũy văn bằng châu Âu với mục tiêu thăng tiến cá nhân *(15 tiếng)*
- **B.** Duy trì kinh nghiệm nội địa nhằm hạn chế trào lưu tư tưởng mới *(14 tiếng)*
- **C.** Cải cách kinh tế từng phần dựa hẳn vào thế lực ngoại bang hỗ trợ *(15 tiếng)*
- ✅ **D.** Học hỏi thực tiễn thế giới hướng thẳng về lợi ích dân tộc *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) gắn chặt hai vế: xem xét cách làm bên ngoài (phương pháp) và trở về giúp đồng bào (mục tiêu) trên nền mốc 1911 ở câu (2). 2. Áp dụng TTHCM: Chính động lực kép này giúp Nguyễn Tất Thành vượt lên lối cũ dựa vào cầu viện ngoại bang hay đóng cửa bảo thủ. 3. Loại nhiễu: Phương án A hạ thấp thành động cơ cá nhân; phương án B khép kín trái câu (4); phương án C lặp lại hạn chế của khuynh hướng cũ đầu thế kỷ XX.

**`POLI202-CL28-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: co-so-thuc-tien`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.27` (`11/13/14/13` tiếng)
> Nếu lấy thông điệp câu (4)–(5) định hướng đào tạo nhân lực trẻ hội nhập, phương án nào chuẩn nhất?
- ✅ **A.** Tiếp thu tri thức tiên tiến để phụng sự nước nhà *(11 tiếng)*
- **B.** Sao chép nguyên bản mô hình doanh nghiệp nước ngoài để rút ngắn *(13 tiếng)*
- **C.** Ưu tiên định cư lao động lâu dài ở các thị trường phát triển *(14 tiếng)*
- **D.** Giữ chặt nếp làm việc quen thuộc nhằm giảm khác biệt văn hóa *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4)–(5) nêu rõ trình tự chủ động quan sát có chọn lọc bên ngoài rồi quay về giúp ích cho đồng bào mình. 2. Áp dụng TTHCM: Vận dụng cho nhân lực trẻ hiện nay là học hỏi công nghệ, quản trị tiên tiến đi đôi với thấu hiểu thực tiễn Việt Nam để cống hiến. 3. Loại nhiễu: Phương án B sao chép cơ học không có chọn lọc; phương án C bỏ mất vế trở về phụng sự; phương án D quay lại tư duy bảo thủ khép kín.

**`POLI202-CL28-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`14/13/15/13` tiếng)
> Kết hợp toàn đoạn (1)–(5) với phân kỳ Chương II, nhận định nào đánh giá chính xác mốc 5/6/1911?
- **A.** Xác lập dứt khoát khuynh hướng cách mạng vô sản trước lúc lên tàu *(14 tiếng)*
- ✅ **B.** Mở đầu hành trình khảo nghiệm độc lập của tuổi trẻ yêu nước *(13 tiếng)*
- **C.** Hướng đến vận động nước ngoài viện trợ vũ khí khôi phục chế độ cũ *(15 tiếng)*
- **D.** Nhằm sao chép trọn vẹn thể chế cộng hòa Pháp về áp dụng *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) ghi mốc 21 tuổi ra đi ngày 5/6/1911, câu (3) khẳng định ý nghĩa đặc biệt và câu (4)–(5) nêu rõ mục đích ra đi xem xét rồi trở về giúp dân. 2. Áp dụng TTHCM: Mốc 5/6/1911 mở đầu chặng đường 1911–1920 khảo nghiệm thực tiễn độc lập, đặt tiền đề tới bước ngoặt năm 1920. 3. Loại nhiễu: Ba phương án A, C, D đều xuyên tạc mốc 1911 (đẩy nhận thức 1920 lùi 9 năm; gán mục tiêu cầu viện khôi phục chế độ cũ; biến quan sát thành sao chép nguyên mẫu).

### POLI202-CL29 — Trở về Pác Bó (28/1/1941) và Hội nghị Trung ương lần thứ 8 [SỬA CÂU HỎI CON]
- **Nguồn:** 85 năm ngày Bác Hồ về nước: Khởi đầu những thắng lợi vĩ đại của cách mạng Việt Nam (baochinhphu.vn, 12/01/2026) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong3, chuong5`
- **URL:** https://baochinhphu.vn/85-nam-ngay-bac-ho-ve-nuoc-khoi-dau-nhung-thang-loi-vi-dai-cua-cach-mang-viet-nam-102260112193430834.htm

**`POLI202-CL29-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Các dấu mốc liên hoàn từ câu (2) đến câu (4) trực tiếp mở đầu thời kỳ nào ở Chương II?
- **A.** 1911–1920: hình thành tư tưởng cứu nước theo hướng cách mạng vô sản *(13 tiếng)*
- ✅ **B.** 1941–1969: phát triển, soi đường giành độc lập và xây dựng đất nước *(13 tiếng)*
- **C.** 1920–1930: hình thành cơ bản luận điểm cách mạng và sáng lập Đảng *(13 tiếng)*
- **D.** 1930–1941: vượt qua thử thách, kiên trì bảo vệ đường lối đúng đắn *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2)–(4) nối chuỗi sự kiện từ 28/1/1941 (về Pác Bó), Hội nghị Trung ương 8 (5/1941) đến chuẩn bị Tổng khởi nghĩa Tháng Tám 1945. 2. Áp dụng TTHCM: Theo phân kỳ giáo trình POLI202, năm 1941 mở đầu thời kỳ 1941–1969 (tư tưởng tiếp tục phát triển, hoàn thiện và soi đường thực tiễn). 3. Loại nhiễu: Ba phương án A (1911–1920), C (1920–1930) và D (1930–1941) đều là các chặng liền trước đó.

**`POLI202-CL29-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.08` (`13/14/13/13` tiếng)
> Chuỗi quyết sách nêu ở câu (4) cho thấy mối gắn kết chặt chẽ giữa những yếu tố nào?
- ✅ **A.** Đường lối đúng, tổ chức đại đoàn kết và chuẩn bị thực lực *(13 tiếng)*
- **B.** Thực hành cần kiệm liêm chính đi đôi tinh thần chí công vô tư *(14 tiếng)*
- **C.** Phát triển kinh tế nhiều thành phần giữ vững vai trò công hữu *(13 tiếng)*
- **D.** Tôn trọng bản sắc dân tộc kèm tiếp thu nghệ thuật tiến bộ *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) đặt liên tiếp bốn khâu: xác định đường lối giải phóng dân tộc, lập Mặt trận Việt Minh, xây dựng căn cứ địa và chuẩn bị mọi điều kiện cho Tổng khởi nghĩa. 2. Áp dụng TTHCM: Đó là sự thống nhất giữa định hướng chiến lược đúng, quy tụ đại đoàn kết (Ch. V) và xây dựng thực lực tại chỗ. 3. Loại nhiễu: Ba phương án B, C, D đúng lý thuyết nhưng lệch sang đạo đức cá nhân (Ch. VI), kinh tế quá độ (Ch. III) và văn hóa–nghệ thuật (Ch. VI).

**`POLI202-CL29-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: cm-giai-phong-dt`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.25` (`15/14/14/12` tiếng)
> Kế thừa phương thức lãnh đạo tại câu (2)–(4), định hướng chỉ đạo hiện nay nào phù hợp nhất?
- **A.** Ưu tiên thảo luận ở cấp trung ương, giảm bám sát đời sống cơ sở *(15 tiếng)*
- **B.** Coi thắng lợi chỉ nhờ thời cơ ngoài, xem nhẹ chuẩn bị lâu dài *(14 tiếng)*
- **C.** Sao chép cơ học mô hình chiến khu vào quản trị hành chính mới *(14 tiếng)*
- ✅ **D.** Bám thực tiễn cơ sở, đặt lợi ích dân tộc trên hết *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2)–(4) nhấn mạnh việc trở về trực tiếp lãnh đạo tại cơ sở Cao Bằng, lấy giải phóng dân tộc làm trung tâm và chuẩn bị chu đáo mọi điều kiện trước 1945. 2. Áp dụng TTHCM: Vận dụng đúng hiện nay là bám sát thực tiễn cơ sở, đặt lợi ích quốc gia–dân tộc lên trên hết, quy tụ đoàn kết và chủ động chuẩn bị nguồn lực. 3. Loại nhiễu: Phương án A xa rời cơ sở; phương án B hạ thấp chuẩn bị nội lực; phương án C sao chép máy móc mô hình chiến khu thời chiến vào quản trị thời bình.

**`POLI202-CL29-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.15` (`14/13/13/15` tiếng)
> Kiểm định mối nối lịch sử–logic qua các câu (1)–(4), nhận xét nào bóp méo tinh thần văn bản?
- **A.** Câu (1) nêu đủ ba chiều giá trị lịch sử, lý luận, thực tiễn *(14 tiếng)*
- **B.** Câu (2) ghi mốc 28/1/1941 khép lại 30 năm bôn ba tìm đường *(13 tiếng)*
- ✅ **C.** Câu (4) coi lập Mặt trận độc lập với xây dựng căn cứ *(13 tiếng)*
- **D.** Câu (3) nối trực tiếp vai trò lãnh đạo với Hội nghị Trung ương 8 *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) đặt việc lập Mặt trận Việt Minh trong cùng chuỗi biện pháp thống nhất với đường lối giải phóng dân tộc, xây dựng căn cứ địa và chuẩn bị Tổng khởi nghĩa. 2. Áp dụng TTHCM: Tách rời tổ chức mặt trận khỏi xây dựng thực lực căn cứ là phá vỡ logic liên kết của cách mạng giải phóng dân tộc. 3. Loại nhiễu: Ba nhận xét A, B, D về câu (1), câu (2) và câu (3) đều diễn đạt trung thực dữ liệu và trình tự của bài báo.

### POLI202-CL30 — Hai chặng đường lịch sử 1911–1945 và 1946–1969 qua tư liệu điện ảnh [SỬA CÂU HỎI CON]
- **Nguồn:** Chủ tịch nước Nguyễn Xuân Phúc dâng hương tưởng nhớ Chủ tịch Hồ Chí Minh (baochinhphu.vn, 19/05/2021) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong3`
- **URL:** https://baochinhphu.vn/chu-tich-nuoc-nguyen-xuan-phuc-dang-huong-tuong-nho-chu-tich-ho-chi-minh-102292572.htm

**`POLI202-CL30-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: doc-lap-dan-toc`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.08` (`13/13/13/12` tiếng)
> Văn kiện lịch sử được nêu tại câu (5) khẳng định trực tiếp luận điểm nào trong Chương III TTHCM?
- **A.** Độc lập phải gắn liền tiến lên xây dựng chủ nghĩa xã hội *(13 tiếng)*
- **B.** Độc lập thật sự, hoàn chỉnh và triệt để trên mọi lĩnh vực *(13 tiếng)*
- **C.** Độc lập gắn liền thống nhất và toàn vẹn lãnh thổ Tổ quốc *(13 tiếng)*
- ✅ **D.** Độc lập, tự do là quyền thiêng liêng của mỗi dân tộc *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4)–(5) nối mục tiêu thoát kiếp nô lệ với việc đọc bản Tuyên ngôn Độc lập ngày 2/9/1945 khai sinh nước Việt Nam Dân chủ Cộng hòa. 2. Áp dụng TTHCM: Tuyên ngôn Độc lập trực tiếp tuyên bố luận điểm đầu tiên về độc lập dân tộc (Ch. III): độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của các dân tộc. 3. Loại nhiễu: Ba phương án A, B, C cũng là luận điểm chính thống trong Chương III nhưng lệch sang khía cạnh gắn CNXH, độc lập triệt để và toàn vẹn lãnh thổ.

**`POLI202-CL30-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.30` (`13/10/13/12` tiếng)
> Cách chia hai chặng ở câu (2) kết hợp câu (3)–(5) phản ánh quan hệ nào trong tiến trình tư tưởng?
- **A.** Chặng 1946–1969 mở đầu quá trình ra đi tìm đường ở nước ngoài *(13 tiếng)*
- ✅ **B.** Chặng 1911–1945 tạo nền tiếp nối sang giai đoạn 1946–1969 *(10 tiếng)*
- **C.** Hai chặng tách rời hoàn toàn do khác biệt bối cảnh thời đại *(13 tiếng)*
- **D.** Chặng 1911–1945 hoàn thiện mô hình xây dựng CNXH ở miền Bắc *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) chia hai giai đoạn 1911–1945 và 1946–1969; câu (3)–(5) làm rõ chặng đầu từ lúc ra đi tìm đường tới lễ độc lập 2/9/1945. 2. Áp dụng TTHCM: Chặng 1911–1945 hoàn tất mục tiêu tìm đường và giành chính quyền, đặt nền tảng lịch sử–tư tưởng chuyển tiếp sang chặng 1946–1969 giữ vững độc lập. 3. Loại nhiễu: Phương án A đảo ngược hai chặng; phương án C phủ nhận tính liên tục; phương án D gán nhầm nhiệm vụ sau 1954 vào chặng 1911–1945.

**`POLI202-CL30-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.18` (`11/13/12/13` tiếng)
> Nếu xây dựng chuyên đề số dựa trên cấu trúc tư liệu ở câu (2)–(5), hướng thiết kế nào chuẩn nhất?
- ✅ **A.** Nối hai chặng thành dòng chảy giành và giữ độc lập *(11 tiếng)*
- **B.** Đề cao kỹ thuật phục chế hình ảnh, xem nhẹ mốc năm 1945 *(13 tiếng)*
- **C.** Tập trung cảnh quay 2/9/1945 nhưng lược giản chặng từ năm 1911 *(12 tiếng)*
- **D.** Tách rời tư liệu từng phim để hạn chế liên hệ thời đại *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Triển lãm đặt song hành hai giai đoạn 1911–1945 và 1946–1969 ở câu (2), gắn hành trình gian nan (3)–(4) với mốc 2/9/1945 (5). 2. Áp dụng TTHCM: Thiết kế học tập số đúng tinh thần TTHCM cần thể hiện sự thống nhất liền mạch từ giành độc lập đến bảo vệ, xây dựng đất nước hôm nay. 3. Loại nhiễu: Phương án B nặng hình thức công nghệ; phương án C cắt gốc năm 1911 khỏi thành quả 1945; phương án D rời rạc hóa tư liệu mất ý nghĩa thời đại.

**`POLI202-CL30-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.18` (`13/13/11/12` tiếng)
> Khái quát toàn mạch câu (2)–(5), kết luận nào phản ánh trung thực nhất thông điệp tư liệu lịch sử?
- **A.** Mốc 2/9/1945 khép lại sứ mệnh khiến chặng sau mang tính hồi tưởng *(13 tiếng)*
- **B.** Con đường cứu nước ở câu (4) hoàn thành ngay trong năm 1911 *(13 tiếng)*
- ✅ **C.** Tư liệu 1911–1969 nối 1911 tới 2/9/1945 và chặng tiếp nối *(11 tiếng)*
- **D.** Triển lãm gộp chung giai đoạn 1911–1969, xóa ranh giới năm 1945 *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn (2)–(5) thiết lập ranh giới hai giai đoạn, thuật lại quá trình gian nan tìm đường cứu nước đến lễ đọc Tuyên ngôn Độc lập 2/9/1945 mở sang chặng tiếp theo. 2. Áp dụng TTHCM: Cách tổng hợp này giữ nguyên tính liên tục và bước ngoặt lịch sử trong tiến trình phát triển TTHCM. 3. Loại nhiễu: Phương án A hạ thấp chặng 1946–1969; phương án B xóa bỏ thực tế gian nan nêu ở câu (4); phương án D trái trực tiếp cách chia đôi tại câu (2).

### POLI202-CL31 — Từ Luận cương của Lênin (1920) đến hai bước ngoặt 1920–1945 [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Một thế kỷ 'Lệ Bác Hồ rơi trên chữ Lenin' (baochinhphu.vn, 14/07/2020) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong3, chuong4, chuong5`
- **URL:** https://baochinhphu.vn/mot-the-ky-le-bac-ho-roi-tren-chu-lenin-102275597.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Ngữ liệu sai lệch ngoặc kép tại hai vị trí: câu (1) dư một dấu ngoặc kép sau cụm 'Quốc tế III" (cuối năm 1920)'; câu (5) mở ngoặc kép trước 'Đảng cách mệnh để trong thì...' nhưng thiếu dấu đóng ngoặc kép ở cuối đoạn sau 'vô sản giai cấp mọi nơi.'. Cần chuẩn hóa lại theo nguyên văn bài báo baochinhphu.vn.

**`POLI202-CL31-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.09` (`12/11/12/12` tiếng)
> Nhiệm vụ mười năm đầu nêu tại câu (5) tương ứng trực tiếp với thời kỳ nào ở Chương II?
- **A.** Trước 1911: tiếp thu truyền thống yêu nước, nhân nghĩa gia đình *(12 tiếng)*
- ✅ **B.** 1920–1930: hình thành cơ bản tư tưởng, chuẩn bị lập Đảng *(11 tiếng)*
- **C.** 1911–1920: khảo nghiệm thực tiễn để chọn hướng cách mạng vô sản *(12 tiếng)*
- **D.** 1930–1941: bảo vệ đường lối trước thử thách nội bộ, thực dân *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) chỉ rõ giai đoạn 1920–1930 với nhiệm vụ truyền bá Mác–Lênin, ảnh hưởng Cách mạng Tháng Mười về thuộc địa và lập chính đảng cách mạng. 2. Áp dụng TTHCM: Khớp hoàn toàn với thời kỳ 1920–1930 theo phân kỳ Chương II (nối bước ngoặt đầu tiên ở câu (4)). 3. Loại nhiễu: Ba phương án A (trước 1911: sơ khai yêu nước), C (1911–1920: tìm đường) và D (1930–1941: vượt thử thách sau thành lập Đảng).

**`POLI202-CL31-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: cm-giai-phong-dt`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.17` (`13/14/12/14` tiếng)
> Hai vế xác định chức năng tổ chức chính trị ở cuối câu (5) thể hiện trục quan hệ biện chứng nào?
- **A.** Phát triển công nghiệp nặng song hành cải tạo kinh tế nhỏ lẻ *(13 tiếng)*
- **B.** Kiểm soát quyền lực pháp luật đi đôi giáo dục đạo đức công vụ *(14 tiếng)*
- ✅ **C.** Phát huy nội lực quần chúng gắn với liên kết quốc tế *(12 tiếng)*
- **D.** Bảo vệ di sản truyền thống song hành nâng cao học vấn phổ thông *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Cuối câu (5) nêu hai vế song hành: bên trong vận động, tổ chức dân chúng và bên ngoài liên lạc với dân tộc bị áp bức, vô sản mọi nơi. 2. Áp dụng TTHCM: Đó là nguyên tắc gắn sức mạnh dân tộc với sức mạnh quốc tế trên con đường cách mạng vô sản nêu ở câu (2). 3. Loại nhiễu: Ba phương án A, B, D đều là quan hệ đúng của giáo trình nhưng lệch sang cơ cấu kinh tế (Ch. III), pháp quyền–đạo đức (Ch. IV, VI) và văn hóa–giáo dục (Ch. VI).

**`POLI202-CL31-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.27` (`13/14/13/11` tiếng)
> Từ tinh thần phương pháp nêu tại câu (4), phương châm vận dụng nào phù hợp xây dựng đất nước hiện nay?
- **A.** Nắm chắc kinh điển là đủ, không cần điều chỉnh theo đặc thù *(13 tiếng)*
- **B.** Thu gọn liên hệ quốc tế nhằm giữ thuần nhất tổ chức trong nước *(14 tiếng)*
- **C.** Sao chép mô hình đảng phái phương Tây vào quản trị hiện đại *(13 tiếng)*
- ✅ **D.** Kiên định Mác–Lênin gắn với sáng tạo thực tiễn Việt Nam *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nhấn cụm then chốt vận dụng sáng tạo để lần đầu hiện thực hóa Luận cương Lênin ở thuộc địa, còn câu (5) kết hợp vận động trong nước và quốc tế. 2. Áp dụng TTHCM: Kế thừa đúng là kiên định nền tảng Mác–Lênin song luôn sáng tạo theo điều kiện cụ thể Việt Nam, gắn nội lực với hợp tác quốc tế. 3. Loại nhiễu: Phương án A kinh viện xa thực tiễn; phương án B khép kín; phương án C rập khuôn ngoại lai.

**`POLI202-CL31-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.17` (`12/14/13/13` tiếng)
> So sánh logic xuyên suốt câu (1)–(5), cách diễn giải nào đánh sai ý nghĩa sự kiện ở câu (1)?
- ✅ **A.** Xem lập Đảng Cộng sản Pháp thay cho lập Đảng Việt Nam *(12 tiếng)*
- **B.** Ghi nhận câu (2) đúc kết con đường cách mạng vô sản duy nhất *(14 tiếng)*
- **C.** Nối câu (3)–(4) từ đưa Luận cương về nước tới hai bước ngoặt *(13 tiếng)*
- **D.** Đọc câu (5) như kế hoạch 1920–1930 kết hợp trong và ngoài nước *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu Người tham gia lập Đảng Cộng sản Pháp đầu 1921, nhưng câu (3)–(5) khẳng định ngay sau đó Người phải đưa Luận cương về nước để lập chính đảng kiểu mới ở thuộc địa. 2. Áp dụng TTHCM: Tham gia lập Đảng Cộng sản Pháp là bước xác lập lập trường quốc tế vô sản, không thể thay thế yêu cầu thành lập Đảng Cộng sản Việt Nam năm 1930. 3. Loại nhiễu: Ba nhận định B, C, D về câu (2), câu (3)–(4) và câu (5) đều chính xác với văn bản và lý luận.

### POLI202-CL32 — Pác Bó (1941): Chiều sâu lịch sử và nhân văn của người lãnh tụ [SỬA CÂU HỎI CON]
- **Nguồn:** Khai mạc Chương trình nghệ thuật đặc biệt về Bác Hồ tại Pác Bó (Cao Bằng) (baochinhphu.vn, 18/05/2026) | **Chương chính:** `chuong2` | **Liên chương:** `chuong2, chuong6`
- **URL:** https://baochinhphu.vn/khai-mac-chuong-trinh-nghe-thuat-dac-biet-ve-bac-ho-tai-pac-bo-cao-bang-102260518104319261.htm

**`POLI202-CL32-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.08` (`12/13/12/13` tiếng)
> Khía cạnh nhân cách được nhấn mạnh ở vế sau câu (3) ứng trực tiếp với chuẩn mực đạo đức nào?
- **A.** Cần, kiệm, liêm, chính, chí công vô tư khi làm việc công *(12 tiếng)*
- **B.** Tinh thần quốc tế trong sáng vì hòa bình, tiến bộ nhân loại *(13 tiếng)*
- ✅ **C.** Thương yêu con người, sống tình nghĩa với nhân dân lao động *(12 tiếng)*
- **D.** Trung với nước, hiếu với dân, phấn đấu suốt đời vì độc lập *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Vế sau câu (3) khắc họa chiều sâu tình cảm, sự gần gũi, nhân hậu của Bác đối với nhân dân và các tầng lớp lao động. 2. Áp dụng TTHCM: Đối chiếu bốn chuẩn mực đạo đức cách mạng ở Chương VI, nội dung này ứng trực tiếp với chuẩn mực thương yêu con người, sống có tình có nghĩa. 3. Loại nhiễu: Ba chuẩn mực A, B, D đều chuẩn xác trong Chương VI nhưng lệch sang lĩnh vực công vụ–liêm chính, đoàn kết quốc tế và lòng trung hiếu chính trị.

**`POLI202-CL32-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/14/14/13` tiếng)
> Việc ghép các danh hiệu ở câu (1) với chân dung đời thường ở câu (3) phản ánh đặc trưng nào?
- ✅ **A.** Tầm vóc lãnh tụ vĩ đại hòa quyện lòng nhân hậu gần dân *(13 tiếng)*
- **B.** Nghiên cứu lý luận hàn lâm tách biệt đời sống sản xuất thường nhật *(14 tiếng)*
- **C.** Thực hành kỷ luật tổ chức nghiêm ngặt tách khỏi tình cảm cá nhân *(14 tiếng)*
- **D.** Phát triển công nghiệp nặng song hành phân phối phúc lợi địa bàn *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu tầm vóc Anh hùng giải phóng dân tộc, Danh nhân văn hóa thế giới; câu (3) bổ sung sự gần gũi, nhân hậu với người lao động; câu (4)–(5) gắn với mốc về nước 1941. 2. Áp dụng TTHCM: Nét độc đáo trong nhân cách và di sản Hồ Chí Minh là tầm vóc lịch sử vĩ đại luôn hòa quyện với tình thương bình dị, gắn bó mật thiết với nhân dân. 3. Loại nhiễu: Phương án B và C trái ý câu (3); phương án D lệch sang chính sách công nghiệp–phúc lợi.

**`POLI202-CL32-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.25` (`13/12/15/15` tiếng)
> Kế thừa mô hình kết hợp không gian và nghệ thuật ở câu (2)–(4) trong giáo dục thanh niên, hướng nào tối ưu?
- **A.** Chỉ giảng niên biểu 1941, lược bỏ chuyện đời thường cho trang nghiêm *(13 tiếng)*
- ✅ **B.** Gắn tầm vóc 1941 tại di tích với hình ảnh nhân hậu *(12 tiếng)*
- **C.** Khai thác chuyện xúc động nhưng bỏ qua vai trò lãnh đạo tại Pác Bó *(15 tiếng)*
- **D.** Đưa toàn bộ về sân khấu đô thị nhằm ưu tiên hiệu ứng kỹ thuật *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Chương trình kết hợp kịch ngắn đời thường (2)–(3) với không gian di tích nguồn cội Pác Bó (4) và mốc về nước 1941 (1), (5). 2. Áp dụng TTHCM: Giáo dục lý tưởng hiệu quả hiện nay cần hòa quyện giá trị lịch sử–chính trị với cảm xúc nhân văn và chiều sâu di sản nguồn cội. 3. Loại nhiễu: Phương án A khô cứng thiếu tính nhân văn; phương án C mất tầm vóc chính trị; phương án D chạy theo kỹ thuật đô thị, xa rời giá trị di tích Pác Bó.

**`POLI202-CL32-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong2`, `sub: qua-trinh-phan-ki`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/13/14/14` tiếng)
> Kiểm tra mạch ý từ câu (1) đến câu (5), chi tiết nào vi phạm trình tự lịch sử chính xác?
- **A.** Câu (1) kết nối các mốc 1890, 1930, 1941 cùng hai danh hiệu *(13 tiếng)*
- **B.** Câu (2)–(3) khẳng định vai trò sân khấu truyền tải tình cảm Bác *(13 tiếng)*
- **C.** Toàn đoạn gắn tầm vóc chính trị với chiều sâu tình yêu nhân dân *(14 tiếng)*
- ✅ **D.** Câu (4)–(5) coi Pác Bó mở đầu hành trình trước 30 năm bôn ba *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) ghi rõ Bác Hồ sau hơn 30 năm bôn ba tìm đường cứu nước mới trở về Tổ quốc tại Pác Bó (1941). 2. Áp dụng TTHCM: Xem Pác Bó là chặng mở đầu trước 30 năm bôn ba là đảo ngược hoàn toàn tiến trình 1911–1941 trong Chương II (điểm mở đầu là Bến cảng Nhà Rồng năm 1911). 3. Loại nhiễu: Ba nhận xét A, B, C về câu (1), cặp câu (2)–(3) và ý khái quát toàn đoạn đều chuẩn xác theo nội dung bài báo.

### POLI202-CL33 — Chủ động nắm bắt CMCN 4.0 và phát triển nhanh, bền vững [SỬA CÂU HỎI CON]
- **Nguồn:** Cần làm gì để kinh tế tư nhân hòa nhịp trong kỷ nguyên vươn mình của dân tộc? (xaydungchinhsach.chinhphu.vn, 13/10/2024) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong5`
- **URL:** https://xaydungchinhsach.chinhphu.vn/can-lam-gi-de-kinh-te-tu-nhan-hoa-nhip-trong-ky-nguyen-vuon-minh-cua-dan-toc-119240927140726538.htm

**`POLI202-CL33-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [5]` | Tỷ lệ dài: `1.08` (`13/14/13/13` tiếng)
> Định hướng nền tảng tăng trưởng được Đảng và Nhà nước nêu ở câu `(5)` phản ánh trực tiếp nội dung nào trong tư tưởng Hồ Chí Minh về chủ nghĩa xã hội?
- ✅ **A.** Phát triển khoa học kỹ thuật để nâng cao năng suất lao động *(13 tiếng)*
- **B.** Phân phối công bằng theo lao động gắn mở rộng phúc lợi xã hội *(14 tiếng)*
- **C.** Bảo đảm quyền làm chủ chính trị của Nhân dân trong nhà nước *(13 tiếng)*
- **D.** Nâng cao đời sống vật chất tinh thần là mục tiêu cao nhất *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(5)` nhấn mạnh phát triển nhanh và bền vững dựa chủ yếu vào KHCN, ĐMST và CĐS gắn với cơ cấu lại nền kinh tế. 2. Áp dụng TTHCM: Khớp trực tiếp trục động lực vật chất – kỹ thuật trong Chương III, coi khoa học kỹ thuật và năng suất lao động là nền tảng xây dựng CNXH. 3. Loại nhiễu: Ba phương án còn lại đều chuẩn xác theo giáo trình nhưng lệch sang trục phân phối, chính trị làm chủ và mục tiêu thụ hưởng.

**`POLI202-CL33-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong5`, `sub: doan-ket-quoc-te`, `evidenceClauses: [1, 5]` | Tỷ lệ dài: `1.07` (`16/15/16/15` tiếng)
> Kết hợp cơ hội công nghệ ở câu `(1)` với yêu cầu đổi mới tư duy trong nước ở câu `(5)` thể hiện cặp quan hệ biện chứng nào?
- **A.** Mở rộng liên minh công nông trí thức đi kèm tinh giản bộ máy hành chính *(16 tiếng)*
- ✅ **B.** Tận dụng thành quả thời đại gắn liền với phát huy nội lực tự chủ *(15 tiếng)*
- **C.** Giữ vững bản sắc văn hóa dân tộc đi kèm nâng cao đạo đức công vụ *(16 tiếng)*
- **D.** Củng cố quốc phòng an ninh đi kèm thay thế dần thương mại quốc tế *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` nhấn mạnh nắm bắt thành quả phát triển nhân loại; câu `(5)` đòi hỏi đổi mới tư duy, hành động và cơ cấu lại nền kinh tế trong nước. 2. Áp dụng TTHCM: Phản ánh nguyên lý kết hợp sức mạnh dân tộc với sức mạnh thời đại (Ch. III và Ch. V). 3. Loại nhiễu: Các phương án còn lại đúng một phần hoặc lệch sang trục liên minh chính trị, văn hóa – đạo đức và cô lập thương mại trái câu `(4)`.

**`POLI202-CL33-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.07` (`16/16/15/15` tiếng)
> Nhìn nhận tác động từ độ mở kinh tế ở câu `(3)` qua lăng kính tự lực cánh sinh của Hồ Chí Minh, cách đánh giá nào lệch chuẩn?
- **A.** Độ mở lớn đòi hỏi cơ cấu lại nền kinh tế để thích ứng kịp thời *(16 tiếng)*
- **B.** Các mô hình kinh tế xanh và số là xu thế cần chủ động nắm bắt *(16 tiếng)*
- **C.** Không thể đứng ngoài xu thế chung khi kinh tế thế giới biến động mạnh *(15 tiếng)*
- ✅ **D.** Nên thu hẹp độ mở kinh tế nhằm tránh hẳn tác động từ bên ngoài *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` yêu cầu cơ cấu lại kinh tế thích ứng mô hình mới; câu `(3)`–`(4)` khẳng định Việt Nam có độ mở lớn nên không thể đứng ngoài xu hướng chung. 2. Áp dụng TTHCM: Tự lực cánh sinh không đồng nghĩa với khép kín, cô lập mà là chủ động hội nhập trên nền tự chủ, nâng năng lực thích ứng. 3. Loại nhiễu: Ba phương án còn lại đúng cả tinh thần bài báo lẫn lý luận; phương án thu hẹp độ mở đã hiểu máy móc tự lực thành đóng cửa.

**`POLI202-CL33-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 5]` | Tỷ lệ dài: `1.07` (`15/15/15/16` tiếng)
> Để chuyển nguy cơ tụt hậu nêu ở câu `(1)` thành bước tiến bền vững theo định hướng câu `(2)` và `(5)`, chiến lược ưu tiên nào đúng nhất?
- **A.** Giữ vững các mô hình truyền thống rồi mới thử nghiệm kinh tế tuần hoàn *(15 tiếng)*
- **B.** Mở rộng thương mại bên ngoài trước, lùi khâu cơ cấu kinh tế về sau *(15 tiếng)*
- ✅ **C.** Cơ cấu lại theo mô hình xanh và số trên nền đổi mới sáng tạo *(15 tiếng)*
- **D.** Dựa vào độ mở cao vì thị trường thế giới tự giúp tăng trưởng bền vững *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` cảnh báo tụt hậu, câu `(2)` nêu các mô hình số, chia sẻ, tuần hoàn, xanh và câu `(5)` gắn đổi mới sáng tạo, CĐS với cơ cấu lại kinh tế và hội nhập. 2. Áp dụng TTHCM: Phát triển lực lượng sản xuất hiện đại gắn nắm bắt thời đại phải dựa vào chủ động đổi mới bên trong chứ không phó mặc cho biến động bên ngoài. 3. Loại nhiễu: Các phương án sai trì hoãn mô hình mới, đảo ngược trình tự nội lực – ngoại lực hoặc ỷ lại vào độ mở.

### POLI202-CL34 — Khởi nghiệp sáng tạo và đột phá khoa học – công nghệ hướng tới năm 2030 [SỬA CÂU HỎI CON]
- **Nguồn:** Thủ tướng: Năm 2027 dự kiến 120 nghìn tỷ đồng đầu tư cho khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số (baochinhphu.vn, 11/12/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong6`
- **URL:** https://baochinhphu.vn/thu-tuong-nam-2027-du-kien-120-nghin-ty-dong-dau-tu-cho-khoa-hoc-cong-nghe-doi-moi-sang-tao-va-chuyen-doi-so-102261211160309149.htm

**`POLI202-CL34-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [4]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Nội dung định hướng nêu ở câu `(4)` trực tiếp vận dụng cặp nhiệm vụ trọng tâm nào của tư tưởng Hồ Chí Minh về xây dựng chủ nghĩa xã hội?
- ✅ **A.** Xây dựng cơ sở vật chất gắn hoàn thiện quan hệ sản xuất *(13 tiếng)*
- **B.** Phân phối công bằng theo lao động kèm mở rộng phúc lợi chung *(13 tiếng)*
- **C.** Quá độ thận trọng từng bước, tránh tư tưởng nóng vội chủ quan *(13 tiếng)*
- **D.** Tăng cường kiểm soát quyền lực nhà nước thuộc về toàn thể dân *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` dẫn NQ57 xác định động lực chính để phát triển nhanh lực lượng sản xuất hiện đại, hoàn thiện quan hệ sản xuất và đổi mới phương thức quản trị quốc gia. 2. Áp dụng TTHCM: Phản ánh trực tiếp trục xây dựng cơ sở vật chất – kỹ thuật hiện đại gắn với từng bước hoàn thiện quan hệ sản xuất XHCN ở Chương III. 3. Loại nhiễu: Các phương án kia là luận điểm đúng của Chương III nhưng lệch sang phân phối, nhịp độ quá độ và giám sát quyền lực.

**`POLI202-CL34-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Việc nối tiếp văn bản ở câu `(4)` bằng văn bản ở câu `(5)` phản ánh cơ chế vận hành nào giữa hai thiết chế trong hệ thống chính trị?
- **A.** Doanh nghiệp khởi nghiệp thay Đảng quyết định mục tiêu chiến lược chung *(13 tiếng)*
- ✅ **B.** Đảng định hướng đột phá còn Nhà nước cụ thể hóa chỉ tiêu *(13 tiếng)*
- **C.** Chính phủ đặt chỉ tiêu thay thế hoàn toàn chức năng lập pháp *(13 tiếng)*
- **D.** Cải cách công nghệ tách khỏi tổ chức thực hiện của Nhà nước *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` là NQ57 của Bộ Chính trị nêu định hướng đột phá; câu `(5)` mở đầu bằng cụm cụ thể hóa chủ trương đó qua NQ86 của Chính phủ với các chỉ tiêu năm 2030. 2. Áp dụng TTHCM: Minh họa trực tiếp nguyên tắc hệ thống chính trị — Đảng lãnh đạo định hướng chiến lược, Nhà nước thể chế hóa và tổ chức thực hiện bằng kế hoạch, mục tiêu cụ thể. 3. Loại nhiễu: Ba phương án sai hoán đổi chủ thể lãnh đạo, đồng nhất hành pháp với lập pháp hoặc tách rời công nghệ khỏi quản lý nhà nước.

**`POLI202-CL34-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.14` (`14/15/15/16` tiếng)
> Đặt chỉ tiêu doanh nghiệp ở câu `(5)` cạnh tầm vóc của câu `(2)` qua góc nhìn TTHCM về nhân tài và sáng tạo, nhận định nào là sự bóp méo bản chất?
- **A.** Khởi nghiệp dựa vào công nghệ trở thành trụ cột chiến lược dài hạn *(14 tiếng)*
- **B.** Chủ trương đột phá được lượng hóa thành mốc phát triển cụ thể năm 2030 *(15 tiếng)*
- ✅ **C.** Đích đổi mới quản trị bị thu gọn vào số doanh nghiệp thương mại mới *(15 tiếng)*
- **D.** Tài năng và sức sáng tạo của người dân được kích hoạt phục vụ đất nước *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` coi khởi nghiệp công nghệ là chiến lược dài hạn, câu `(5)` đặt mục tiêu 10.000 doanh nghiệp khởi nghiệp sáng tạo và 5 doanh nghiệp từ 1 tỷ USD, cụ thể hóa một phần NQ57 ở câu `(4)`. 2. Áp dụng TTHCM: Kế thừa tư tưởng trọng dụng nhân tài nhưng phải nhìn toàn diện, không quy giản mục tiêu xây dựng chế độ hay quản trị quốc gia vào chỉ tiêu số lượng cơ học. 3. Loại nhiễu: Ba phương án còn lại khớp đúng bài báo; phương án quy giản đổi mới quản trị đánh tráo sang doanh nghiệp thương mại thuần túy.

**`POLI202-CL34-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 4, 5]` | Tỷ lệ dài: `1.07` (`14/14/15/14` tiếng)
> Từ vai trò câu `(1)` và mục tiêu năm 2030 nêu ở câu `(5)`, định hướng nào giúp hiện thực hóa khởi nghiệp sáng tạo đúng tinh thần bài viết?
- **A.** Coi phong trào khởi nghiệp là giải pháp tạm thời giải quyết việc làm *(14 tiếng)*
- **B.** Chạy theo số lượng doanh nghiệp, bỏ qua đổi mới phương thức quản trị *(14 tiếng)*
- **C.** Trao toàn quyền hoạch định chiến lược khoa học cho các công ty tỷ USD *(15 tiếng)*
- ✅ **D.** Gắn mục tiêu định lượng khởi nghiệp với hoàn thiện quan hệ sản xuất *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích kết nối KHCN quyết định hưng thịnh quốc gia `(1)`, khởi nghiệp công nghệ là trụ cột dài hạn `(2)`, mục tiêu NQ57 về LLSX–QHSX–quản trị `(4)` và chỉ tiêu 2030 của NQ86 `(5)`. 2. Áp dụng TTHCM: Mọi chỉ tiêu kinh tế cụ thể phải gắn với mục tiêu nâng cao năng suất, hoàn thiện quan hệ xã hội mới và giữ vững định hướng lãnh đạo của Đảng. 3. Loại nhiễu: Ba phương án sai xem nhẹ tầm chiến lược dài hạn, chạy theo hình thức số lượng hoặc đẩy vai trò định hướng sang khu vực doanh nghiệp.

### POLI202-CL35 — Kiến tạo động lực mới cho tăng trưởng xanh và phát triển bền vững [SỬA CÂU HỎI CON]
- **Nguồn:** Vĩnh Long kiến tạo động lực mới cho tăng trưởng xanh và phát triển bền vững (baochinhphu.vn, 26/05/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong6`
- **URL:** https://baochinhphu.vn/vinh-long-tang-truong-kinh-te-khong-chi-dua-tren-toc-do-ma-huong-toi-chat-luong-102260526150103234.htm

**`POLI202-CL35-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 5]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Ghép nhóm nhiệm vụ xã hội ở câu `(1)` với đề xuất giáo dục ở câu `(5)` phản ánh trực tiếp quan điểm nào của Hồ Chí Minh về con người và chủ nghĩa xã hội?
- **A.** Bảo đảm quyền kiểm soát quyền lực nhà nước của Nhân dân lao động *(14 tiếng)*
- ✅ **B.** Chăm lo sức khỏe đi đôi bồi dưỡng năng lực cho người dân *(13 tiếng)*
- **C.** Củng cố vai trò định hướng vĩ mô của kinh tế nhà nước *(13 tiếng)*
- **D.** Cải tạo quan hệ sản xuất cũ gắn xây dựng công nghiệp nặng *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` triển khai đồng bộ y tế, phòng dịch, việc làm, môi trường; câu `(5)` đề xuất đào tạo nhân lực chất lượng cao phục vụ tăng trưởng dài hạn. 2. Áp dụng TTHCM: Thể hiện tính thống nhất hai mặt của con người trong CNXH (Ch. III và VI) — vừa là mục tiêu thụ hưởng phúc lợi, vừa là động lực trí tuệ quyết định phát triển. 3. Loại nhiễu: Ba phương án còn lại đúng lý thuyết Chương III nhưng lệch sang chính trị làm chủ, kinh tế nhà nước và cải tạo – công nghiệp nặng.

**`POLI202-CL35-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`15/13/14/15` tiếng)
> Lý do chính khiến địa phương ở câu `(2)` đưa ra nhóm đề xuất `(3)`–`(5)` tới Trung ương phản ánh nguyên tắc phối hợp nào theo TTHCM?
- **A.** Độc lập tự chủ chính trị gắn hợp tác kinh tế song phương khu vực *(15 tiếng)*
- ✅ **B.** Chủ động của địa phương gắn điều phối thể chế từ Trung ương *(13 tiếng)*
- **C.** Tự phê bình trong tổ chức đảng gắn tăng cường kiểm tra kỷ luật *(14 tiếng)*
- **D.** Giữ gìn bản sắc truyền thống gắn bài trừ tập quán lạc hậu cơ sở *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: UBND tỉnh Vĩnh Long chủ động nhận diện điểm nghẽn và kiến nghị Chính phủ, bộ ngành hỗ trợ hạ tầng liên vùng `(3)`, cơ chế kinh tế xanh `(4)` và đào tạo nhân lực `(5)`. 2. Áp dụng TTHCM: Phản ánh nguyên tắc tổ chức quản lý thống nhất mà linh hoạt — phát huy sức chủ động cơ sở đồng thời cần sự điều phối, kiến tạo thể chế của Trung ương. 3. Loại nhiễu: Ba phương án kia đều là quan hệ biện chứng đúng trong giáo trình nhưng lệch sang đối ngoại, xây dựng Đảng và văn hóa.

**`POLI202-CL35-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`14/14/14/13` tiếng)
> Nhìn toàn mạch bốn câu `(1)`, `(3)`, `(4)`, `(5)` dưới góc độ phát triển toàn diện, cách hiểu nào làm biến dạng mối liên hệ nội tại của bài viết?
- **A.** Kết nối hạ tầng liên vùng giúp giảm chi phí mở rộng công nghiệp *(14 tiếng)*
- **B.** Gắn kết tăng trưởng công nghiệp với môi trường và an sinh xã hội *(14 tiếng)*
- ✅ **C.** Cơ chế kinh tế xanh thay thế hạ tầng giao thông và nhân lực *(14 tiếng)*
- **D.** Đào tạo nhân lực số tạo nền tảng nông nghiệp công nghệ cao *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Các câu `(3)`, `(4)`, `(5)` dùng cách nối bổ sung song song cho thấy hạ tầng liên vùng, cơ chế kinh tế xanh – tuần hoàn và đào tạo nhân lực số đều thiết yếu. 2. Áp dụng TTHCM: Tư duy toàn diện và hệ thống đòi hỏi phối hợp đồng bộ các mặt kinh tế, xã hội, môi trường, không tuyệt đối hóa một khâu thay thế khâu khác. 3. Loại nhiễu: Ba phương án còn lại phản ánh trung thực sự gắn kết bổ trợ trong bài; phương án sai đánh tráo quan hệ bổ sung thành thay thế.

**`POLI202-CL35-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/13/13/12` tiếng)
> Vận dụng tư duy hài hòa giữa tăng trưởng và bền vững của Hồ Chí Minh, giải pháp điều hành nào cho tỉnh phù hợp nhất mạch `(1)`–`(5)`?
- **A.** Dồn vốn mở rộng công nghiệp trước rồi xử lý môi trường sau *(13 tiếng)*
- **B.** Tách riêng đào tạo nhân lực số khỏi định hướng nông nghiệp tỉnh *(13 tiếng)*
- **C.** Phát triển năng lượng tái tạo tại chỗ, giảm kết nối liên vùng *(13 tiếng)*
- ✅ **D.** Đồng bộ liên kết vùng, chuyển đổi xanh, nhân lực, an sinh *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Bài viết đặt đồng bộ an sinh – môi trường `(1)`, giao thông liên vùng TPHCM – ĐBSCL `(3)`, năng lượng tái tạo – kinh tế xanh – tuần hoàn – nông nghiệp công nghệ cao `(4)` và nhân lực – chuyển đổi số `(5)`. 2. Áp dụng TTHCM: Quán triệt quan điểm phát triển toàn diện vì con người, không đánh đổi môi trường và an sinh lấy tốc độ đơn thuần. 3. Loại nhiễu: Các phương án sai rơi vào tư duy phát triển lệch pha, cô lập ngành nghề hoặc cắt đứt liên kết vùng.

### POLI202-CL36 — Cụ thể hóa Nghị quyết 57 và khát vọng phát triển đến năm 2030, 2045 [SỬA CÂU HỎI CON]
- **Nguồn:** Cụ thể hóa Nghị quyết 57 trong lĩnh vực tự động hóa (baochinhphu.vn, 16/07/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong5`
- **URL:** https://baochinhphu.vn/cu-the-hoa-nghi-quyet-57-trong-linh-vuc-tu-dong-hoa-10226071617064945.htm

**`POLI202-CL36-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.14` (`15/16/14/15` tiếng)
> Cấu trúc các đơn vị bảo trợ và tham gia nêu ở câu `(3)` cụ thể hóa trực tiếp luận điểm nào của Hồ Chí Minh về đại đoàn kết?
- ✅ **A.** Quy tụ khối liên minh, giới trí thức, doanh nghiệp và đối tác quốc tế *(15 tiếng)*
- **B.** Xóa bỏ thành kiến cá nhân dựa trên lợi ích tối cao của toàn dân tộc *(16 tiếng)*
- **C.** Vận hành Mặt trận theo nguyên tắc hiệp thương dân chủ và tự nguyện *(14 tiếng)*
- **D.** Giữ vững độc lập chủ quyền khi liên kết với các dân tộc tiến bộ *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` liệt kê sự bảo trợ, tham gia của bộ ngành, địa phương, VUSTA, VCCI, viện trường và doanh nghiệp trong nước lẫn quốc tế. 2. Áp dụng TTHCM: Thể hiện trực tiếp quan điểm Chương V về lực lượng đại đoàn kết rộng rãi và kết hợp sức mạnh trong nước với đối tác quốc tế. 3. Loại nhiễu: Ba phương án kia đều đúng trong Chương V nhưng lệch sang trục tâm thế xóa thành kiến, nguyên tắc hiệp thương và chủ quyền đối ngoại.

**`POLI202-CL36-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.07` (`15/15/15/16` tiếng)
> Lý giải theo TTHCM vì sao sự kiện ở câu `(2)` lại xếp chung hoạt động học thuật, diễn đàn kinh doanh, triển lãm và sản phẩm vùng miền?
- **A.** Khoa học hiện đại nhằm mục đích chính là nâng cao sinh hoạt văn hóa *(15 tiếng)*
- ✅ **B.** Nghiên cứu khoa học phải gắn ứng dụng sản xuất và đời sống thực tiễn *(15 tiếng)*
- **C.** Hội chợ sản phẩm vùng miền sẽ thay thế dần công nghệ chiến lược mới *(15 tiếng)*
- **D.** Hoạt động triển lãm tự tạo đột phá mà không cần liên kết đa chủ thể *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` kết nối Hội nghị Khoa học, Diễn đàn Doanh nghiệp, AT Expo và Hội chợ OCOP hướng tới mốc phát triển 2030, 2045 ở câu `(4)`. 2. Áp dụng TTHCM: Phản ánh nguyên lý lý luận gắn thực tiễn và khoa học phục vụ sản xuất, nâng năng suất xã hội trong Chương III. 3. Loại nhiễu: Các phương án sai làm lệch trục sang văn hóa, đánh tráo công nghệ chiến lược bằng OCOP hoặc cô lập triển lãm khỏi cơ chế phối hợp câu `(3)`.

**`POLI202-CL36-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 4]` | Tỷ lệ dài: `1.08` (`14/13/13/14` tiếng)
> Nhìn từ sự gắn nối giữa văn bản ở câu `(1)`, cấu trúc câu `(2)` và hai cột mốc câu `(4)`, điểm sáng tạo trong triển khai chính sách là gì?
- **A.** Tách riêng hội nghị khoa học chỉ phục vụ nghiên cứu thuần học thuật *(14 tiếng)*
- **B.** Giao doanh nghiệp nước ngoài định hướng thay danh mục của Chính phủ *(13 tiếng)*
- **C.** Mở rộng OCOP làm trụ cột thay cho tự động hóa chiến lược *(13 tiếng)*
- ✅ **D.** Đưa công nghệ chiến lược vào trong hệ sinh thái liên kết đa chiều *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` dẫn NQ57 và QĐ 21/2026/QĐ-TTg, câu `(2)` cụ thể hóa thành diễn đàn kết nối tri thức – công nghệ – doanh nghiệp – vùng miền hướng tới mục tiêu 2030, 2045 ở câu `(4)`. 2. Áp dụng TTHCM: Kế thừa tinh thần trọng trí thức gắn sản xuất và phát triển sáng tạo thành mô hình hệ sinh thái liên kết thực thi nghị quyết. 3. Loại nhiễu: Ba phương án sai cắt đứt nghiên cứu khỏi ứng dụng, đẩy vai trò định hướng sang đối tác ngoại hoặc đảo ngược trọng tâm công nghệ chiến lược.

**`POLI202-CL36-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.00` (`15/15/15/15` tiếng)
> Khi đánh giá điều kiện để tự động hóa tận dụng vận hội nêu tại câu `(4)`, kết luận nào nhất quán nhất với toàn đoạn `(1)`–`(4)`?
- **A.** Chỉ cần tổ chức thêm nhiều triển lãm thiết bị cho công chúng tham quan *(15 tiếng)*
- **B.** Ưu tiên thu hút vốn ngoại vì nguồn lực viện trường trong nước chưa đủ *(15 tiếng)*
- ✅ **C.** Phối hợp chặt nhà nước, viện trường, doanh nghiệp cùng các đối tác quốc tế *(15 tiếng)*
- **D.** Dừng mở rộng sản xuất địa phương cho tới khi đạt mức thu nhập cao *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Vận hội phát triển tự động hóa `(4)` gắn với khung chính sách NQ57 và QĐ 21/2026 `(1)`, không gian ứng dụng đa dạng `(2)` và lực lượng phối hợp đa chủ thể `(3)`. 2. Áp dụng TTHCM: Sức mạnh tổng hợp chỉ hình thành khi kết hợp định hướng nhà nước, khối liên minh trí thức – sản xuất và hợp tác quốc tế có chọn lọc. 3. Loại nhiễu: Các phương án sai rơi vào hình thức triển lãm, coi nhẹ nội lực trong nước hoặc trì hoãn phát triển vùng miền.

### POLI202-CL37 — Tháo gỡ điểm nghẽn chuyển đổi số và xây dựng nền kinh tế dữ liệu ở địa phương [SỬA CÂU HỎI CON]
- **Nguồn:** Cà Mau lấy kết quả phục vụ người dân làm thước đo chuyển đổi số (baochinhphu.vn, 16/07/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong4`
- **URL:** https://baochinhphu.vn/ca-mau-lay-ket-qua-phuc-vu-nguoi-dan-lam-thuoc-do-chuyen-doi-so-102260716165137369.htm

**`POLI202-CL37-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.07` (`14/15/14/15` tiếng)
> Yêu cầu thực thi và vai trò người đứng đầu ở câu `(2)` thể hiện trực tiếp nguyên tắc nào trong tư tưởng Hồ Chí Minh về công tác cán bộ?
- ✅ **A.** Rõ trách nhiệm cá nhân, nêu gương và theo dõi sát việc thực hiện *(14 tiếng)*
- **B.** Thiểu số phục tùng đa số trong quá trình thảo luận quyết nghị tập thể *(15 tiếng)*
- **C.** Thường xuyên tự phê bình và phê bình chân thành trong nội bộ Đảng *(14 tiếng)*
- **D.** Đoàn kết thống nhất trong Đảng làm cơ sở quy tụ lực lượng toàn dân *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` cụ thể hóa từng phần việc rõ người, rõ việc, rõ trách nhiệm, rõ tiến độ, đồng thời yêu cầu người đứng đầu trực tiếp chỉ đạo và theo dõi sát. 2. Áp dụng TTHCM: Khớp trực tiếp trục phân công trách nhiệm cá nhân phụ trách, nêu gương của cán bộ chủ chốt gắn kiểm tra, giám sát trong Chương IV. 3. Loại nhiễu: Ba phương án kia đều là nguyên tắc xây dựng Đảng đúng ở Chương IV nhưng lệch sang tập trung dân chủ, tự phê bình và đoàn kết nội bộ.

**`POLI202-CL37-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.14` (`14/15/16/14` tiếng)
> Mạch triển khai từ chiến dịch ở câu `(1)`–`(2)` tới nguồn lực câu `(3)` và định hướng câu `(4)`–`(5)` giải quyết quan hệ nào?
- **A.** Thay thế nhiệm vụ đào tạo nhân lực bằng các chiến dịch ngắn hạn *(14 tiếng)*
- ✅ **B.** Kết hợp tháo gỡ điểm nghẽn cấp bách với chuẩn bị nền tảng dài hạn *(15 tiếng)*
- **C.** Đưa công nghệ số vào thay thế vai trò của hệ thống chính trị cơ sở *(16 tiếng)*
- **D.** Ưu tiên tăng trưởng nhanh hơn là củng cố chất lượng nguồn nhân lực *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Chiến dịch 100 ngày xử lý điểm nghẽn trước mắt `(1)`–`(2)` đi liền với đào tạo nhân lực, thu hút chuyên gia 2026–2030 `(3)` và xây nền kinh tế dữ liệu bền vững `(4)`–`(5)`. 2. Áp dụng TTHCM: Thể hiện sự thống nhất giữa nhiệm vụ cấp bách trước mắt với chiến lược con người và động lực phát triển lâu dài. 3. Loại nhiễu: Ba phương án sai làm đứt gãy hai chặng, đẩy kỹ thuật lên thay hệ thống chính trị hoặc xem nhẹ nhân lực.

**`POLI202-CL37-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.14` (`15/16/14/15` tiếng)
> Đối chiếu câu `(5)` với góc nhìn toàn diện của Hồ Chí Minh về phát triển kinh tế – xã hội, nhận định nào đánh tráo bản chất nhiệm vụ của địa phương?
- **A.** Kinh tế dữ liệu là đòn bẩy chiến lược hướng tới tăng trưởng bền vững *(15 tiếng)*
- **B.** Chuyển đổi số đòi hỏi sự vào cuộc đồng bộ từ tỉnh xuống tận cơ sở *(16 tiếng)*
- **C.** Thu hút chuyên gia cần đi đôi với đào tạo nhân lực tại chỗ *(14 tiếng)*
- ✅ **D.** Kinh tế dữ liệu thuần túy là việc kỹ thuật riêng của ngành công nghệ *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(5)` khẳng định rõ đây không chỉ là nhiệm vụ về công nghệ mà là đòn bẩy chiến lược cho tăng trưởng hai con số bền vững; câu `(4)` huy động toàn hệ thống chính trị. 2. Áp dụng TTHCM: Phải đặt kỹ thuật công nghệ trong mối liên hệ hữu cơ với mục tiêu kinh tế, quản trị và sức mạnh cả hệ thống chính trị. 3. Loại nhiễu: Ba phương án còn lại đúng sát mạch bài; phương án coi kinh tế dữ liệu thuần túy kỹ thuật đã quy giản sai thành bài toán cục bộ.

**`POLI202-CL37-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.14` (`14/16/15/16` tiếng)
> Để chuyển mục tiêu tăng trưởng ở câu `(5)` thành kết quả thực chất, tỉnh cần tránh cách làm nào trái ngược tinh thần câu `(2)`–`(4)`?
- **A.** Gắn trách nhiệm người đứng đầu với kết quả cụ thể từng phần việc *(14 tiếng)*
- **B.** Phối hợp cả hệ thống chính trị nhằm xây dựng đồng bộ kinh tế dữ liệu *(16 tiếng)*
- ✅ **C.** Khoán trắng kinh tế dữ liệu cho chuyên gia thuê ngoài, buông lỏng cơ sở *(15 tiếng)*
- **D.** Kết hợp đào tạo nguồn nhân lực tại chỗ với chính sách mời gọi nhân tài *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` đòi hỏi người đứng đầu trực tiếp chỉ đạo; câu `(3)` kết hợp đào tạo và thu hút chuyên gia; câu `(4)` nhấn mạnh sự vào cuộc quyết liệt từ tỉnh đến cơ sở. 2. Áp dụng TTHCM: Trọng dụng nhân tài bên ngoài không thể thay thế trách nhiệm lãnh đạo của cán bộ chủ chốt và sức mạnh nội sinh cả hệ thống chính trị. 3. Loại nhiễu: Ba phương án còn lại đều là định hướng hành động chuẩn xác theo cả bài báo và TTHCM.

### POLI202-CL38 — Chuyển đổi số trong thực thi pháp luật và đổi mới quản trị quốc gia [SỬA CÂU HỎI CON]
- **Nguồn:** Tăng cường chuyển đổi số, tạo đột phá thực thi pháp luật (baochinhphu.vn, 31/03/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong4`
- **URL:** https://baochinhphu.vn/tang-cuong-chuyen-doi-so-tao-dot-pha-thuc-thi-phap-luat-102260331164648691.htm

**`POLI202-CL38-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong5`, `sub: doan-ket-quoc-te`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.08` (`14/14/14/13` tiếng)
> Cơ chế đồng chủ trì và tài trợ ở câu `(1)`–`(2)` vận dụng trực tiếp quan điểm nào trong tư tưởng Hồ Chí Minh về đoàn kết quốc tế?
- **A.** Đoàn kết với lực lượng hòa bình chống các cuộc chiến tranh xâm lược *(14 tiếng)*
- **B.** Giữ nguyên tắc có lý có tình khi xử lý bất đồng đối ngoại *(14 tiếng)*
- ✅ **C.** Tranh thủ hợp tác và nguồn lực quốc tế để xây dựng đất nước *(14 tiếng)*
- **D.** Gắn giải phóng dân tộc với phong trào chống thực dân thế giới *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)`–`(2)` nêu khuôn khổ dự án EU JULE II giai đoạn 2026–2030 do EU tài trợ, với sự đồng chủ trì của Bộ Tư pháp, Phái đoàn EU và UNDP. 2. Áp dụng TTHCM: Khớp trực tiếp trục hợp tác quốc tế hòa bình, tranh thủ nguồn lực và kinh nghiệm thời đại phục vụ xây dựng, phát triển thể chế trong Chương V. 3. Loại nhiễu: Ba phương án còn lại đều đúng giáo trình Chương V nhưng lệch sang bối cảnh chiến tranh, xử lý bất đồng và giải phóng dân tộc.

**`POLI202-CL38-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong4`, `sub: nha-nuoc-nhan-dan`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.00` (`14/14/14/14` tiếng)
> Việc đặt khuôn khổ đối ngoại ở câu `(1)`–`(2)` cạnh định hướng quốc gia tại câu `(3)`–`(4)` phản ánh logic nào trong TTHCM?
- ✅ **A.** Hiện đại hóa quản trị gắn hợp tác quốc tế trên nền tự chủ *(14 tiếng)*
- **B.** Dùng nguồn tài trợ quốc tế thay thế đường lối chính trị trong nước *(14 tiếng)*
- **C.** Tách rời cải cách pháp luật khỏi phát triển lực lượng sản xuất mới *(14 tiếng)*
- **D.** Tăng đối thoại đa phương nhằm thu hẹp vai trò cơ quan tư pháp *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Dự án quốc tế EU–UNDP `(1)`–`(2)` được đặt trong trục triển khai NQ57-NQ/TW `(3)`–`(4)` nhằm đổi mới quản trị quốc gia, phát triển LLSX và ngăn tụt hậu. 2. Áp dụng TTHCM: Giữ vững độc lập tự chủ trong đường lối, đồng thời chủ động hợp tác quốc tế để hoàn thiện Nhà nước pháp quyền hiện đại (Ch. IV và V). 3. Loại nhiễu: Ba phương án sai hoán đổi vai trò ngoại lực – nội lực hoặc cô lập lĩnh vực pháp luật khỏi nền tảng kinh tế – xã hội.

**`POLI202-CL38-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.07` (`15/14/14/14` tiếng)
> Xét mối quan hệ giữa tiếp thu kinh nghiệm bên ngoài và đường lối tự chủ trong đoạn `(1)`–`(4)`, nhận định nào làm sai lệch bản chất?
- **A.** Dự án đa phương tạo kênh phối hợp nâng năng lực pháp luật tư pháp *(15 tiếng)*
- ✅ **B.** Tài trợ EU giữ vai trò định hướng chính trị thay nghị quyết Đảng *(14 tiếng)*
- **C.** Chuyển đổi số pháp luật phục vụ đổi mới phương thức quản trị chung *(14 tiếng)*
- **D.** Đột phá công nghệ gắn chặt với việc ngăn chặn nguy cơ tụt hậu *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Dự án EU JULE II ở `(1)`–`(2)` là khuôn khổ hỗ trợ hợp tác; NQ57-NQ/TW ở `(3)`–`(4)` mới là định hướng chiến lược của Bộ Chính trị. 2. Áp dụng TTHCM: Nguyên tắc kết hợp sức mạnh dân tộc với thời đại luôn đòi hỏi lấy nội lực và độc lập tự chủ về chính trị làm gốc, không lệ thuộc ngoại lực. 3. Loại nhiễu: Ba phương án đúng khớp chặt văn bản; phương án sai đánh tráo nguồn hỗ trợ kỹ thuật thành vai trò định hướng chính trị.

**`POLI202-CL38-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.07` (`15/16/15/15` tiếng)
> Từ tinh thần gắn pháp luật với đổi mới quản trị ở `(3)`–`(4)`, hướng tiếp nhận hợp tác ở `(1)`–`(2)` nào đúng đắn nhất?
- **A.** Sao chép nguyên xi mô hình tư pháp nước ngoài để rút ngắn thời gian *(15 tiếng)*
- **B.** Giới hạn đổi mới quản trị quốc gia vào mua sắm thêm thiết bị số mới *(16 tiếng)*
- **C.** Giữ đối thoại cấp cao nhưng tách pháp luật khỏi lực lượng sản xuất mới *(15 tiếng)*
- ✅ **D.** Tiếp thu có chọn lọc kinh nghiệm quốc tế phục vụ nghị quyết trong nước *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Hai câu `(1)`–`(2)` nêu khuôn khổ hợp tác với EU, UNDP; hai câu `(3)`–`(4)` xác định NQ57 hướng tới phát triển LLSX hiện đại, hoàn thiện QHSX và đổi mới quản trị quốc gia. 2. Áp dụng TTHCM: Phải tiếp thu chọn lọc tinh hoa và kinh nghiệm nhân loại cho phù hợp điều kiện thực tiễn Việt Nam, lấy tự chủ làm nền. 3. Loại nhiễu: Các phương án sai rơi vào rập khuôn máy móc, thu hẹp đổi mới quản trị vào kỹ thuật hoặc tách rời pháp luật khỏi kinh tế.

### POLI202-CL39 — Tạo đột phá phát triển kinh tế tư nhân theo tinh thần Nghị quyết 68 [SỬA CÂU HỎI CON]
- **Nguồn:** Thủ tướng: Tạo đột phá phát triển kinh tế tư nhân như "khoán 10" trong nông nghiệp trước đây (baochinhphu.vn, 10/08/2025) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong4`
- **URL:** https://baochinhphu.vn/thu-tuong-tao-dot-pha-phat-trien-kinh-te-tu-nhan-nhu-khoan-10-trong-nong-nghiep-truoc-day-102250810184705354.htm

**`POLI202-CL39-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.15` (`13/13/14/15` tiếng)
> Tâm thế mà câu `(1)` hướng tới đối với người dân lập nghiệp vận dụng trực tiếp luận điểm nào trong tư tưởng Hồ Chí Minh về động lực xây dựng xã hội mới?
- **A.** Bảo đảm đời sống vật chất tinh thần làm mục tiêu cao nhất *(13 tiếng)*
- ✅ **B.** Khơi dậy tinh thần tự nguyện để dân đem sức kiến thiết nước *(13 tiếng)*
- **C.** Phát huy quyền làm chủ chính trị của dân trong quản lý nhà nước *(14 tiếng)*
- **D.** Thực hiện bước quá độ thận trọng phù hợp thực tiễn kinh tế xã hội *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` nhấn mạnh tạo động lực, truyền cảm hứng để người dân yên tâm, tin tưởng, phấn khởi tham gia lập nghiệp và phát triển kinh tế tư nhân. 2. Áp dụng TTHCM: Khớp trực tiếp trục động lực tinh thần và tính tự nguyện chủ động của Nhân dân trong Chương III. 3. Loại nhiễu: Ba phương án kia là luận điểm xác thực của Chương III nhưng lệch sang mục tiêu thụ hưởng, làm chủ chính trị và nhịp độ quá độ.

**`POLI202-CL39-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong4`, `sub: nha-nuoc-nhan-dan`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.00` (`13/13/13/13` tiếng)
> Vì sao để giữ được trạng thái nêu ở câu `(1)`, bài viết phải thiết lập ngay bộ công cụ điều hành ở câu `(2)`–`(3)`?
- ✅ **A.** Quản trị minh bạch và rõ trách nhiệm giúp củng cố niềm tin *(13 tiếng)*
- **B.** Tâm lý phấn khởi tự bền vững không cần giám sát công quyền *(13 tiếng)*
- **C.** Bộ chỉ số nhằm hạn chế quyền tự do kinh doanh của dân *(13 tiếng)*
- **D.** Thước đo dữ liệu thay thế cho tinh thần hợp tác xã hội *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Để người dân yên tâm, tin tưởng lập nghiệp `(1)`, Chính phủ giao xây chỉ số đo lường trên dữ liệu bảo đảm 6 rõ, 3 dễ `(2)`–`(3)`. 2. Áp dụng TTHCM: Theo Chương IV, niềm tin của dân chỉ bền vững khi bộ máy công quyền làm việc khoa học, minh bạch, rõ người rõ việc và chịu trách nhiệm giải trình. 3. Loại nhiễu: Ba phương án sai cắt đứt mối liên hệ giữa niềm tin và thể chế, bóp méo mục đích bộ chỉ số hoặc đối lập dữ liệu với động lực xã hội.

**`POLI202-CL39-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.08` (`14/14/13/13` tiếng)
> Đối chiếu yêu cầu ở câu `(3)` và câu `(4)` với tư tưởng Hồ Chí Minh về phát triển sản xuất khoa học, nhận định nào là cách hiểu sai lệch?
- **A.** Điều hành dữ liệu giúp theo dõi, thúc đẩy đánh giá thực chất hơn *(14 tiếng)*
- **B.** Chuyển hóa hộ kinh doanh dựa vào hệ sinh thái hỗ trợ đồng bộ *(14 tiếng)*
- **C.** Doanh nghiệp vươn toàn cầu phải dựa vào công nghệ, kinh tế xanh *(13 tiếng)*
- ✅ **D.** Thước đo 6 rõ dùng để thay việc đánh giá các bộ ngành *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)`–`(3)` xây chỉ số đo lường việc thực hiện NQ68, các nghị quyết của Chính phủ, Quốc hội và môi trường kinh doanh theo 6 rõ, 3 dễ; câu `(4)` kiến tạo hệ sinh thái nâng tầm hộ kinh doanh. 2. Áp dụng TTHCM: Đòi hỏi kỷ luật, rõ trách nhiệm của cán bộ, cơ quan công quyền khi phục vụ phát triển sản xuất của dân. 3. Loại nhiễu: Ba phương án còn lại chuẩn xác với mạch `(3)`–`(4)`; phương án gán thước đo 6 rõ thay đánh giá bộ ngành đã đánh tráo đối tượng chịu trách nhiệm.

**`POLI202-CL39-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`13/12/12/13` tiếng)
> Để hiện thực hóa hệ sinh thái quy mô nêu ở câu `(4)` đúng tinh thần cải cách của bài viết, cách làm nào hợp lý nhất?
- **A.** Giao định mức hành chính ép hộ kinh doanh chuyển đổi thật nhanh *(13 tiếng)*
- **B.** Mở rộng doanh nghiệp lớn trước rồi mới tính kinh tế xanh *(12 tiếng)*
- ✅ **C.** Quản trị minh bạch gắn hỗ trợ chuyển đổi số và xanh *(12 tiếng)*
- **D.** Chỉ cổ vũ tinh thần lập nghiệp, giảm đánh giá qua dữ liệu *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn gắn niềm tin lập nghiệp `(1)`, điều hành dữ liệu minh bạch 6 rõ, 3 dễ `(2)`–`(3)` và hệ sinh thái nâng tầm 5 triệu hộ kinh doanh dựa trên KHCN, CĐS, kinh tế số, xanh, tuần hoàn `(4)`. 2. Áp dụng TTHCM: Kết hợp động lực tự nguyện của Nhân dân với cải cách quản lý khoa học, chống bệnh mệnh lệnh hình thức. 3. Loại nhiễu: Các phương án sai rơi vào mệnh lệnh hành chính, tách quy mô khỏi chất lượng xanh – số hoặc bỏ rơi cơ chế đo lường.

### POLI202-CL40 — Thử nghiệm có kiểm soát và đổi mới tư duy quản lý theo Nghị quyết 57 [SỬA CÂU HỎI CON]
- **Nguồn:** Cụ thể hóa Nghị quyết 57: Thử nghiệm có kiểm soát, mở đường phát triển kinh tế không gian tầm thấp (baochinhphu.vn, 10/08/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong1`
- **URL:** https://baochinhphu.vn/cu-the-hoa-nghi-quyet-57-thu-nghiem-co-kiem-soat-mo-duong-phat-trien-kinh-te-khong-gian-tam-thap-102260810113207658.htm

**`POLI202-CL40-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.07` (`15/16/15/16` tiếng)
> Cách bài viết đặt vai trò của mô hình thí điểm tại câu `(1)` vận dụng trực tiếp nguyên tắc phương pháp luận nào trong môn Tư tưởng Hồ Chí Minh?
- **A.** Toàn diện và hệ thống trong việc phân tích các mặt đời sống xã hội *(15 tiếng)*
- **B.** Lịch sử cụ thể đòi hỏi gắn luận điểm với hoàn cảnh phát sinh ra nó *(16 tiếng)*
- ✅ **C.** Thống nhất lý luận với thực tiễn, tổng kết kiểm nghiệm để hoàn thiện luật *(15 tiếng)*
- **D.** Kế thừa và phát triển những giá trị cốt lõi trước bối cảnh lịch sử mới *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` nêu nếu thành công, mô hình tại Điện Biên sẽ làm tham chiếu để hoàn thiện chính sách ở cấp quốc gia về kinh tế không gian tầm thấp. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc thống nhất lý luận với thực tiễn (Ch. I) — lấy kết quả thí điểm thực tế làm căn cứ tổng kết và hoàn thiện thể chế. 3. Loại nhiễu: Ba phương án kia đều là nguyên tắc phương pháp luận đúng trong Chương I nhưng lệch sang toàn diện, lịch sử – cụ thể và kế thừa – phát triển.

**`POLI202-CL40-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 4]` | Tỷ lệ dài: `1.17` (`12/13/14/13` tiếng)
> Sự kết nối giữa bài toán mục tiêu ở câu `(2)` với đòi hỏi đổi mới nêu tại câu `(4)` làm sáng tỏ mối quan hệ nào?
- ✅ **A.** Mở không gian động lực mới gắn kiểm soát bằng thể chế *(12 tiếng)*
- **B.** Phát triển công nghiệp nặng tách khỏi bảo đảm an sinh vùng cao *(13 tiếng)*
- **C.** Kiên định độc lập gắn mềm dẻo sách lược trong quan hệ đối ngoại *(14 tiếng)*
- **D.** Gìn giữ tinh thần yêu nước gắn tiếp thu tri thức nhân loại *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Mục tiêu tăng trưởng 2 con số giai đoạn 2026–2030 cần động lực mới `(2)`, nên cần đổi mới tư duy quản lý mở không gian `(4)` nhưng theo cách thử nghiệm có kiểm soát `(1)`. 2. Áp dụng TTHCM: Giải quyết biện chứng giữa khuyến khích sáng tạo phát triển và giữ vững quản lý nhà nước hiệu quả, vừa mở đường vừa tránh nóng vội mất kiểm soát. 3. Loại nhiễu: Ba phương án còn lại đều mang cấu trúc học thuật chuẩn nhưng lệch sang công nghiệp – an sinh, đối ngoại và văn hóa.

**`POLI202-CL40-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`13/12/13/13` tiếng)
> So sánh mô hình quản lý được mô tả qua cả bốn câu `(1)`–`(4)` với lối làm cũ, nhận định nào đánh tráo tinh thần của nghị quyết nêu ở câu `(3)`?
- **A.** Chuyển từ chờ luật sang vừa thí điểm vừa hoàn thiện thể chế *(13 tiếng)*
- ✅ **B.** Gỡ chuẩn kiểm soát an toàn cho công nghệ tự vận hành *(12 tiếng)*
- **C.** Tìm động lực mới ở lĩnh vực tiềm năng phục vụ tăng trưởng *(13 tiếng)*
- **D.** Gắn kết sáng kiến địa phương với đột phá khoa học công nghệ *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` yêu cầu đổi mới tư duy quản lý, tạo không gian thuận lợi, đặt trong khung thí điểm tham chiếu ở `(1)` — tức là thử nghiệm có kiểm soát. 2. Áp dụng TTHCM: Đổi mới quản lý là nâng tính linh hoạt và sát thực tiễn chứ tuyệt đối không buông lỏng kỷ cương, an toàn của Nhà nước. 3. Loại nhiễu: Ba phương án kia phản ánh đúng mạch `(1)`–`(4)`; phương án gỡ chuẩn an toàn đánh tráo đổi mới quản lý thành thả nổi.

**`POLI202-CL40-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Với lĩnh vực kinh tế mới nêu ở câu `(2)`, lộ trình chính sách nào thận trọng và sáng tạo nhất theo tinh thần câu `(1)`–`(4)`?
- **A.** Triển khai đồng loạt toàn quốc ngay để đạt tăng trưởng hai con số *(14 tiếng)*
- **B.** Giữ nguyên quy chuẩn hành chính cũ nhằm tránh phát sinh rủi ro *(13 tiếng)*
- **C.** Xem đây là mô hình riêng vùng núi, tách khỏi định hướng chung *(13 tiếng)*
- ✅ **D.** Thí điểm có kiểm soát rồi tổng kết thành chính sách quốc gia *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Bài viết đặt mô hình Điện Biên làm bước tham chiếu `(1)` phục vụ mục tiêu tăng trưởng mới `(2)`, phù hợp tinh thần đổi mới tư duy quản lý của NQ57 `(3)`–`(4)`. 2. Áp dụng TTHCM: Vận dụng phương châm làm từng bước vững chắc, tổng kết thực tiễn trước khi phổ biến rộng rãi, tránh cả chủ quan nóng vội lẫn bảo thủ trì trệ. 3. Loại nhiễu: Các phương án sai mắc bệnh nóng vội đồng loạt, bảo thủ kìm hãm đổi mới hoặc cắt đứt mối liên hệ với chiến lược quốc gia.

### POLI202-CL41 — Khoa học – công nghệ là thời cơ tốt nhất trong kỷ nguyên vươn mình của dân tộc [SỬA CÂU HỎI CON]
- **Nguồn:** Hội nghị toàn quốc sơ kết 1 năm 6 tháng triển khai thực hiện Nghị quyết số 57 (baochinhphu.vn, 01/07/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong1`
- **URL:** https://baochinhphu.vn/hoi-nghi-toan-quoc-so-ket-1-nam-6-thang-trien-khai-thuc-hien-nghi-quyet-so-57-102260701143336401.htm

**`POLI202-CL41-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong2`, `sub: co-so-thuc-tien`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.08` (`13/14/14/13` tiếng)
> Cách câu `(3)` định vị vai trò của công nghệ trong tương quan toàn cầu gợi nhắc bài học tư duy nào từ quá trình hình thành tư tưởng Hồ Chí Minh?
- **A.** Phát huy lòng yêu nước và ý chí tự cường vượt thử thách *(13 tiếng)*
- **B.** Tiếp thu hạt nhân hợp lý trong các học thuyết triết học phương Đông *(14 tiếng)*
- ✅ **C.** Nhạy bén nhận diện thời đại để chủ động nắm bắt thời cơ mới *(14 tiếng)*
- **D.** Khảo sát phong trào công nhân thuộc địa để chọn đường cách mạng *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` đánh giá KHCN, ĐMST, CĐS là yếu tố quyết định phát triển của các quốc gia, từ đó xác định thời cơ tốt nhất cho nước ta trong kỷ nguyên vươn mình. 2. Áp dụng TTHCM: Tương đồng bài học phương pháp tư duy trong Chương II — luôn nhạy bén nắm bắt quy luật, xu thế thời đại để xác định cơ hội chiến lược cho dân tộc. 3. Loại nhiễu: Ba phương án còn lại đúng Chương II nhưng lệch sang truyền thống dân tộc, tinh hoa phương Đông và hành trình 1911–1920.

**`POLI202-CL41-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.15` (`14/15/13/15` tiếng)
> Mạch logic chuyển từ câu `(3)` sang câu `(4)` làm rõ quan hệ biện chứng giữa hai khâu nào?
- **A.** Phát triển văn hóa tiên tiến gắn rèn luyện đạo đức thế hệ trẻ *(14 tiếng)*
- **B.** Củng cố khối đại đoàn kết trong nước gắn mở rộng mặt trận thế giới *(15 tiếng)*
- ✅ **C.** Nhận diện đúng thời cơ gắn chuyển hóa thành đột phá đồng bộ *(13 tiếng)*
- **D.** Nâng trình độ học vấn phổ thông gắn phân phối thu nhập theo lao động *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nêu nhận định thời cơ và điều kiện tiên quyết, còn câu `(4)` cụ thể hóa thành quan điểm chỉ đạo đột phá tác động tới LLSX, QHSX, quản trị quốc gia và chống tụt hậu. 2. Áp dụng TTHCM: Biến nhận thức thời cơ thành hiện thực đòi hỏi chuyển hóa thành hệ giải pháp hành động đồng bộ trên nhiều lĩnh vực. 3. Loại nhiễu: Ba phương án kia là cặp quan hệ đúng trong giáo trình nhưng lệch sang văn hóa – đạo đức, đoàn kết và học vấn – phân phối.

**`POLI202-CL41-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.00` (`14/14/14/14` tiếng)
> Khi đối chiếu ý nghĩa thực chất của câu `(3)` và câu `(4)` với thói quen bệnh hình thức mà Hồ Chí Minh phê phán, nhận định nào là sai lệch?
- ✅ **A.** Coi trình tự nghi thức hội nghị là thước đo hiệu quả thực hiện *(14 tiếng)*
- **B.** Nhìn nhận công nghệ là điều kiện tiên quyết để đất nước hùng cường *(14 tiếng)*
- **C.** Gắn phát triển lực lượng sản xuất hiện đại với đổi mới quản trị *(14 tiếng)*
- **D.** Đặt nhiệm vụ ngăn tụt hậu song hành mục tiêu phát triển bứt phá *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Hai câu `(1)`–`(2)` chỉ mô tả trình tự nghi thức hội nghị sơ kết; nội dung cốt lõi tạo bước đột phá nằm ở quan điểm chỉ đạo tại `(3)`–`(4)`. 2. Áp dụng TTHCM: Phải chống bệnh hình thức, đánh giá hiệu quả bằng kết quả thực tiễn chứ không nhầm lẫn thủ tục họp hành với thành tựu triển khai. 3. Loại nhiễu: Ba phương án còn lại trung thành nội dung câu `(3)`–`(4)`; phương án nhầm thủ tục hội nghị làm thước đo trái với tinh thần thực chất.

**`POLI202-CL41-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.08` (`14/13/13/13` tiếng)
> Dựa vào tính liên hoàn giữa các vế ở câu `(4)`, kết luận chỉ đạo nào đúng đắn nhất trong bối cảnh câu `(3)`?
- **A.** Thành quả công nghệ thế giới tự động hoàn thiện quan hệ sản xuất *(14 tiếng)*
- **B.** Đẩy nhanh lực lượng sản xuất số nhưng giữ nguyên quản trị cũ *(13 tiếng)*
- **C.** Tách riêng ngăn tụt hậu khỏi mục tiêu xây đất nước hùng cường *(13 tiếng)*
- ✅ **D.** Đồng bộ đổi mới sản xuất và quản trị để nắm thời cơ *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nêu thời cơ tốt nhất, câu `(4)` nối liền phát triển LLSX hiện đại, hoàn thiện QHSX, đổi mới quản trị quốc gia, phát triển KT-XH và ngăn tụt hậu. 2. Áp dụng TTHCM: Thời cơ không tự biến thành kết quả nếu thiếu hành động chủ động, đồng bộ giữa kinh tế, quan hệ xã hội và quản trị nhà nước. 3. Loại nhiễu: Các phương án sai rơi vào thụ động ỷ lại công nghệ ngoại, bảo thủ giữ quản trị cũ hoặc chia cắt hai vế mục tiêu.

### POLI202-CL42 — Mục tiêu Nghị quyết 68 và những điểm nghẽn nội tại của kinh tế tư nhân [SỬA CÂU HỎI CON]
- **Nguồn:** Kinh tế tư nhân trước 'thời cơ vàng' từ Nghị quyết 68 và loạt giải pháp đột phá (baochinhphu.vn, 15/08/2025) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong1`
- **URL:** https://baochinhphu.vn/kinh-te-tu-nhan-truoc-thoi-co-vang-tu-nghi-quyet-68-va-loat-giai-phap-dot-pha-1022508151743054.htm

**`POLI202-CL42-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong1`, `sub: doi-tuong-pp-y-nghia`, `evidenceClauses: [1, 4, 5]` | Tỷ lệ dài: `1.15` (`14/15/13/13` tiếng)
> Cách đoạn trích đặt số liệu ở câu `(1)` cạnh đánh giá hạn chế ở câu `(4)`–`(5)` vận dụng trực tiếp nguyên tắc phương pháp luận nào?
- ✅ **A.** Quan điểm khách quan, toàn diện, nhìn rõ cả thành tựu lẫn yếu kém *(14 tiếng)*
- **B.** Quan điểm lịch sử cụ thể khi gắn sự kiện với mốc thời gian riêng *(15 tiếng)*
- **C.** Thống nhất tính đảng và tính khoa học trong phân tích lý luận *(13 tiếng)*
- **D.** Quan điểm phát triển tập trung dự báo các bước chuyển tương lai *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` ghi nhận tăng trưởng 6,3%/năm cao hơn mức chung 5,48%/năm, nhưng câu `(4)`–`(5)` thẳng thắn chỉ ra hiệu quả, công nghệ, NSLĐ, thu nhập thấp nhất, có dấu hiệu hụt hơi. 2. Áp dụng TTHCM: Phản ánh trực tiếp nguyên tắc khách quan, toàn diện (Ch. I) — không tô hồng cũng không phủ nhận, đánh giá trung thực cả hai mặt. 3. Loại nhiễu: Ba phương án còn lại đều là nguyên tắc đúng trong Chương I nhưng lệch trọng tâm.

**`POLI202-CL42-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 5]` | Tỷ lệ dài: `1.00` (`14/14/14/14` tiếng)
> Mục đích việc câu `(3)` ghép nhóm chỉ tiêu quy mô cạnh nhóm chỉ tiêu năng suất, chuỗi toàn cầu nhằm giải quyết mâu thuẫn nào ở câu `(5)`?
- **A.** Xây dựng đời sống tinh thần gắn rèn đạo đức cần kiệm liêm chính *(14 tiếng)*
- ✅ **B.** Mở rộng quy mô sản xuất gắn nâng chất lượng và sức cạnh tranh *(14 tiếng)*
- **C.** Củng cố quốc phòng đất liền đi đôi bảo vệ chủ quyền biển đảo *(14 tiếng)*
- **D.** Phát huy đoàn kết Mặt trận gắn tăng cường kỷ luật bộ máy chung *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nêu đồng thời 2 triệu DN, 84–85% lao động (lượng) và NSLĐ tăng 8,5–9,5%/năm, ít nhất 20 DN lớn vào chuỗi toàn cầu (chất) để xử lý tình trạng hụt hơi công nghệ, năng suất ở câu `(5)`. 2. Áp dụng TTHCM: Nâng cao năng suất lao động là yếu tố cốt lõi quyết định sự phát triển bền vững của chế độ mới (Ch. III). 3. Loại nhiễu: Ba phương án kia đúng lý thuyết nhưng lệch sang văn hóa – đạo đức, quốc phòng và Mặt trận – kỷ luật.

**`POLI202-CL42-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.07` (`14/14/14/15` tiếng)
> Nếu có nhận định dựa vào số liệu câu `(1)` để suy ra khu vực này đã khắc phục xong điểm yếu ở câu `(5)`, phản biện nào chuẩn xác nhất?
- ✅ **A.** Tăng trưởng cao hơn chưa phản ánh chất lượng công nghệ và năng suất *(14 tiếng)*
- **B.** Mức 5,48%/năm cho thấy nền kinh tế đang suy thoái trên mọi lĩnh vực *(14 tiếng)*
- **C.** Nghị quyết 68 chủ trương gác mục tiêu năng suất để tăng số lượng *(14 tiếng)*
- **D.** Khu vực tư nhân đã dẫn đầu về mức thu nhập của người lao động *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` chỉ nói tốc độ tăng trưởng 6,3% > 5,48%; câu `(5)` chỉ rõ hiệu quả, công nghệ, NSLĐ, thu nhập vẫn thấp nhất các thành phần kinh tế. 2. Áp dụng TTHCM: Nhìn sự vật phải phân tích sâu bản chất chất lượng chứ không dừng ở con số tốc độ bề mặt để tránh bệnh chủ quan, tự mãn. 3. Loại nhiễu: Ba phương án sai xuyên tạc số liệu câu `(1)`, phủ nhận mục tiêu NSLĐ 8,5–9,5%/năm ở câu `(3)` hoặc nói ngược hoàn toàn câu `(5)`.

**`POLI202-CL42-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`13/15/15/14` tiếng)
> Từ thực trạng hụt hơi ở câu `(4)`–`(5)` và hệ mục tiêu ở câu `(3)`, định hướng giải pháp nào sát nhất yêu cầu phát triển bền vững?
- **A.** Đẩy nhanh đăng ký mới nhằm sớm đạt mật độ 20 doanh nghiệp *(13 tiếng)*
- **B.** Duy trì sản xuất thâm dụng lao động để giữ tỷ trọng 84–85% việc làm *(15 tiếng)*
- **C.** Tập trung riêng vào tỷ trọng GDP, giảm áp lực vươn ra chuỗi toàn cầu *(15 tiếng)*
- ✅ **D.** Song hành mở rộng số lượng với nâng công nghệ, năng suất, thu nhập *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Để khắc phục hạn chế công nghệ, NSLĐ và thu nhập `(4)`–`(5)`, NQ68 đặt đồng bộ quy mô doanh nghiệp, GDP, ngân sách, việc làm cùng tăng NSLĐ và DN lớn tham gia chuỗi giá trị toàn cầu `(3)`. 2. Áp dụng TTHCM: Gắn tăng trưởng kinh tế với nâng cao năng suất lao động và cải thiện đời sống thực chất của người lao động. 3. Loại nhiễu: Các phương án sai phiến diện chạy theo số lượng, duy trì lao động giá rẻ hoặc bỏ qua năng lực cạnh tranh toàn cầu.

### POLI202-CL43 — Thể chế hóa đồng bộ Nghị quyết số 57-NQ/TW sau gần hai năm triển khai [SỬA CÂU HỎI CON]
- **Nguồn:** Những kết quả nổi bật sau gần 2 năm thực hiện Nghị quyết số 57-NQ/TW (baochinhphu.vn, 09/11/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong4`
- **URL:** https://baochinhphu.vn/nhung-ket-qua-noi-bat-sau-gan-2-nam-thuc-hien-nghi-quyet-so-57-nq-tw-1022611091657026.htm

**`POLI202-CL43-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong4`, `sub: nha-nuoc-nhan-dan`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.14` (`15/16/14/15` tiếng)
> Các quyết định được cơ quan lập pháp thực hiện ở câu `(3)` thể hiện trực tiếp đặc trưng nào trong tư tưởng Hồ Chí Minh về Nhà nước?
- **A.** Nhà nước của dân xác lập quyền lực bắt nguồn từ toàn thể Nhân dân *(15 tiếng)*
- **B.** Nhà nước vì dân chăm lo đời sống ấm no công bằng cho người lao động *(16 tiếng)*
- **C.** Nhà nước trong sạch kiên quyết chống tham ô, lãng phí và quan liêu *(14 tiếng)*
- ✅ **D.** Nhà nước pháp quyền lấy thể chế hóa bằng luật làm công cụ quản lý *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nêu việc Quốc hội ban hành NQ 193/2025/QH15 thí điểm đặc biệt và thông qua 11 luật chuyên ngành KHCN. 2. Áp dụng TTHCM: Khớp trực tiếp đặc trưng Nhà nước pháp quyền (Ch. IV) — thể chế hóa chủ trương thành Hiến pháp và hệ thống pháp luật để quản lý xã hội. 3. Loại nhiễu: Ba phương án kia đều là nội dung đúng trong Chương IV nhưng lệch sang nguồn gốc quyền lực, mục tiêu phục vụ và phòng chống tiêu cực.

**`POLI202-CL43-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.07` (`14/15/15/14` tiếng)
> Trình tự nối tiếp giữa nhóm chủ thể ở câu `(1)`–`(2)` với nhóm cơ quan ở câu `(3)`–`(5)` phản ánh trục quan hệ nào?
- ✅ **A.** Đảng định hướng chiến lược, Nhà nước lập pháp và điều hành thực thi *(14 tiếng)*
- **B.** Tập trung dân chủ đi đôi tự phê bình thường xuyên trong sinh hoạt đảng *(15 tiếng)*
- **C.** Đường lối tiên phong gắn liền chịu sự giám sát từ đông đảo Nhân dân *(15 tiếng)*
- **D.** Trao quyền hành chính gắn kiểm soát chặt chẽ để phòng ngừa lạm quyền *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Ban Chỉ đạo TW, Bộ Chính trị chỉ đạo và ra kết luận chiến lược `(1)`–`(2)`; Quốc hội lập pháp `(3)`; Chính phủ, Thủ tướng ban hành chương trình hành động, chỉ thị, chiến lược `(4)`–`(5)`. 2. Áp dụng TTHCM: Thể hiện đúng cơ chế phân công trong hệ thống chính trị (Ch. IV) — Đảng lãnh đạo định hướng, Nhà nước quản lý bằng pháp luật và điều hành hành pháp. 3. Loại nhiễu: Các nhiễu đúng giáo trình Chương IV nhưng lệch sang nguyên tắc sinh hoạt Đảng, quan hệ Đảng – dân và kiểm soát lạm quyền.

**`POLI202-CL43-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.07` (`15/14/14/15` tiếng)
> Nhìn từ nguyên tắc thống nhất lý luận với thực tiễn trong TTHCM, điểm nào ở câu `(4)` bác bỏ quan niệm cứng nhắc khi thực thi nghị quyết?
- **A.** Giữ chương trình hành động bất biến để hạn chế mọi xáo trộn quản lý *(15 tiếng)*
- **B.** Chuyển việc soạn thảo luật sang cho bộ phận chuyên môn cấp trung ương *(14 tiếng)*
- ✅ **C.** Liên tục sửa đổi, bổ sung chương trình nhằm bám sát thực tiễn mới *(14 tiếng)*
- **D.** Lùi việc sửa luật về sau khi hoàn tất toàn bộ nghiên cứu nguyên tử *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` ghi rõ Chính phủ ban hành Chương trình hành động và tiếp tục sửa đổi, bổ sung để đáp ứng yêu cầu thực tiễn. 2. Áp dụng TTHCM: Phản ánh tư duy thực tiễn linh hoạt, không giáo điều cứng nhắc, luôn điều chỉnh cách làm theo sự vận động khách quan. 3. Loại nhiễu: Ba phương án sai trái hẳn câu `(4)`, đánh tráo chủ thể lập pháp ở câu `(3)` hoặc trì hoãn thể chế hóa.

**`POLI202-CL43-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/14/14/14` tiếng)
> Nhằm hiện thực hóa các công nghệ chiến lược nêu ở câu `(2)` và `(5)`, phương thức phối hợp nào thể hiện chuẩn xác nhất mạch bài viết?
- **A.** Giữ nguyên khung luật cũ áp dụng cho mọi lĩnh vực công nghệ *(13 tiếng)*
- ✅ **B.** Phối hợp chỉ đạo, thí điểm luật và điều hành thực tiễn linh hoạt *(14 tiếng)*
- **C.** Chỉ phê duyệt chiến lược AI, giảm vai trò ban hành luật chuyên ngành *(14 tiếng)*
- **D.** Chuyển giao hoàn toàn nhiệm vụ chỉ đạo chiến lược cho bộ soạn luật *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Thành quả sau gần 2 năm đến từ sự đồng bộ của Ban Chỉ đạo và Bộ Chính trị `(1)`–`(2)`, thí điểm và 11 luật của Quốc hội `(3)`, cập nhật chương trình của Chính phủ `(4)` và chỉ thị, chiến lược của Thủ tướng `(5)`. 2. Áp dụng TTHCM: Phát huy sức mạnh tổng hợp của hệ thống chính trị dưới sự lãnh đạo của Đảng gắn với pháp quyền năng động, bám thực tiễn. 3. Loại nhiễu: Các phương án sai bảo thủ giữ luật cũ, tách chiến lược khỏi lập pháp hoặc đảo lộn vai trò lãnh đạo – chuyên môn.

### POLI202-CL44 — Chuyển từ hoạch định chiến lược sang kiến tạo kết quả thực chất theo Nghị quyết 57 [SỬA CÂU HỎI CON]
- **Nguồn:** Tạo chuyển biến thực chất khi triển khai Nghị quyết 57 (baochinhphu.vn, 07/09/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong6`
- **URL:** https://baochinhphu.vn/tao-chuyen-bien-thuc-chat-khi-trien-khai-nghi-quyet-57-10226090714041071.htm

**`POLI202-CL44-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [4]` | Tỷ lệ dài: `1.07` (`14/15/14/14` tiếng)
> Yêu cầu chuyển hướng thảo luận được người phát biểu nhấn mạnh tại câu `(4)` vận dụng trực tiếp nguyên tắc nào trong tư tưởng Hồ Chí Minh về đạo đức?
- ✅ **A.** Nói đi đôi với làm, gắn chặt nhận thức với chuyển biến thực tế *(14 tiếng)*
- **B.** Xây đi đôi với chống nhằm đẩy lùi thói hư tật xấu trong xã hội *(15 tiếng)*
- **C.** Tu dưỡng đạo đức suốt đời qua việc tự giác rèn luyện hằng ngày *(14 tiếng)*
- **D.** Nêu gương của người đứng đầu để lan tỏa niềm tin trong cộng đồng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(4)` nhấn mạnh không bàn việc cần làm gì nữa mà bàn làm thế nào để tạo ra chuyển biến thật sự trong thực tiễn. 2. Áp dụng TTHCM: Phản ánh trực tiếp nguyên tắc nói đi đôi với làm (Ch. VI) — thống nhất lời nói, chủ trương với hiệu quả hành động thực chất. 3. Loại nhiễu: Ba phương án còn lại đều là nguyên tắc đúng trong Chương VI nhưng lệch sang trục xây – chống, tu dưỡng suốt đời và nêu gương.

**`POLI202-CL44-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 6]` | Tỷ lệ dài: `1.08` (`14/13/14/13` tiếng)
> Ghép yêu cầu chuyển dịch chất lượng lao động ở câu `(3)` với cơ sở niềm tin nêu tại câu `(6)` cho thấy cặp động lực nào cùng tác động?
- **A.** Mở rộng công hữu hóa gắn bảo đảm công bằng phân phối xã hội *(14 tiếng)*
- ✅ **B.** Lao động sáng tạo nâng năng suất gắn đồng thuận trong xã hội *(13 tiếng)*
- **C.** Độc lập tự chủ kinh tế gắn tranh thủ chọn lọc nguồn lực ngoài *(14 tiếng)*
- **D.** Giải quyết sinh kế trước mắt gắn kiên định mục tiêu lâu dài *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` hướng tới chuyển lao động giản đơn sang lao động sáng tạo nâng NSLĐ; câu `(6)` nêu sự thống nhất cao giữa ý Đảng, lòng dân và quyết tâm hành động hướng tới 2045. 2. Áp dụng TTHCM: Phản ánh sự kết hợp giữa động lực năng suất sáng tạo của con người với động lực đồng thuận chính trị – xã hội (Ch. III). 3. Loại nhiễu: Ba phương án kia đúng giáo trình Chương III nhưng lệch sang sở hữu – phân phối, nội lực – ngoại lực và trước mắt – lâu dài.

**`POLI202-CL44-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 5]` | Tỷ lệ dài: `1.17` (`12/13/14/14` tiếng)
> Xét bước chuyển giai đoạn được xác lập ở câu `(1)`–`(2)` cùng câu `(5)`, nhận định nào đảo ngược bản chất sự kiện?
- ✅ **A.** Kiện toàn Ban chỉ đạo nhằm duy trì trọng tâm hoạch định *(12 tiếng)*
- **B.** Nghị quyết chuyển từ khai mở đường đi sang chặng đi đến đích *(13 tiếng)*
- **C.** Công nghệ cần thấm sâu vào mọi lĩnh vực kinh tế và xã hội *(14 tiếng)*
- **D.** Đổi mới sáng tạo trở thành phương thức phát triển mới ở địa phương *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)`–`(2)` khẳng định chuyển giao từ hoạch định chiến lược sang kiến tạo kết quả và đi đến đích; câu `(5)` đòi hỏi thấm sâu vào mọi lĩnh vực. 2. Áp dụng TTHCM: Tinh thần thực tiễn đòi hỏi chủ trương sau khi định hình phải chuyển mạnh sang tổ chức thực hiện ra kết quả cụ thể. 3. Loại nhiễu: Ba phương án còn lại đúng mạch văn bản; phương án duy trì trọng tâm hoạch định đảo ngược trục chuyển giao.

**`POLI202-CL44-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3, 4, 5, 6]` | Tỷ lệ dài: `1.08` (`14/14/14/13` tiếng)
> Để củng cố niềm tin hướng tới mốc 2045 nêu ở câu `(6)`, hướng tổ chức thực thi nào đáp ứng đúng nhất yêu cầu toàn đoạn `(1)`–`(5)`?
- **A.** Ưu tiên duy trì lao động thủ công tránh xáo trộn việc làm cũ *(14 tiếng)*
- **B.** Thu hẹp chuyển đổi số vào cải tiến họp hành nội bộ các bộ *(14 tiếng)*
- **C.** Nhân rộng cách làm cơ sở trước khi thống nhất chỉ đạo chiến lược *(14 tiếng)*
- ✅ **D.** Tạo kết quả thực chất dựa trên năng suất lao động sáng tạo *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Toàn đoạn nhấn mạnh bước đi đến đích, kiến tạo kết quả `(1)`–`(2)`, nâng NSLĐ bằng lao động sáng tạo `(3)`, hành động thực tiễn `(4)` và thấm sâu mọi lĩnh vực `(5)` để củng cố đồng thuận hướng tới 2045 `(6)`. 2. Áp dụng TTHCM: Lấy năng suất lao động, hiệu quả thực tiễn và sự đồng thuận ý Đảng – lòng dân làm thước đo sức sống của chủ trương. 3. Loại nhiễu: Các phương án sai níu giữ lao động giản đơn, thu hẹp phạm vi nội bộ hoặc đảo ngược trình tự hoạch định – thực thi.

### POLI202-CL45 — Gắn kết chương trình mục tiêu quốc gia với chuyển đổi số tại vùng khó khăn [SỬA CÂU HỎI CON]
- **Nguồn:** Lai Châu phải tạo đột phá từ các chương trình mục tiêu quốc gia và chuyển đổi số (baochinhphu.vn, 23/11/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong5`
- **URL:** https://baochinhphu.vn/lai-chau-phai-tao-dot-pha-tu-cac-chuong-trinh-muc-tieu-quoc-gia-va-chuyen-doi-so-10226112311221683.htm

**`POLI202-CL45-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [5]` | Tỷ lệ dài: `1.07` (`15/15/15/16` tiếng)
> Danh sách hạng mục ưu tiên cho vùng đặc biệt khó khăn ở câu `(5)` phản ánh trực tiếp mục tiêu nào của chủ nghĩa xã hội theo Hồ Chí Minh?
- **A.** Bảo đảm đầy đủ quyền bầu cử và tham gia quản lý của Nhân dân *(15 tiếng)*
- **B.** Xây dựng nền công nông nghiệp hiện đại làm nền tảng vật chất lâu dài *(15 tiếng)*
- ✅ **C.** Làm cho Nhân dân thoát nghèo, ấm no, khỏe mạnh, học hành và văn hóa *(15 tiếng)*
- **D.** Phát huy tinh thần tự lực hợp tác của tập thể lao động ở cơ sở *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(5)` tập trung vốn cho hạ tầng thiết yếu gắn sinh kế, giảm nghèo bền vững, y tế, giáo dục, văn hóa ở xã thôn đặc biệt khó khăn, vùng dân tộc thiểu số. 2. Áp dụng TTHCM: Khớp trực tiếp trục mục tiêu xã hội nhân văn (Ch. III) — làm cho dân có ăn, có mặc, có chỗ ở, được học hành và chăm sóc sức khỏe. 3. Loại nhiễu: Ba phương án kia đều đúng lý luận Chương III nhưng lệch sang quyền chính trị, công nông nghiệp hóa và tự lực tập thể.

**`POLI202-CL45-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.07` (`16/15/16/15` tiếng)
> Tại sao bài viết gắn quan hệ giữa hai nhiệm vụ ở câu `(2)` với nguyên tắc phân bổ vốn nêu ở câu `(4)`–`(5)`?
- **A.** Giữ kỷ luật cấp ủy đi đôi tự phê bình trong từng chi bộ cơ sở *(16 tiếng)*
- ✅ **B.** Đẩy đột phá số đi đôi dồn vốn trọng tâm cho sinh kế vùng khó *(15 tiếng)*
- **C.** Phát huy nội lực đại đoàn kết đi đôi hợp tác quốc tế cùng có lợi *(16 tiếng)*
- **D.** Giữ bản sắc dân tộc thiểu số đi đôi tiếp thu văn hóa nhân loại *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` xác định CTMTQG 2026–2035 và NQ57 bổ trợ lẫn nhau; câu `(4)`–`(5)` cụ thể hóa lộ trình ưu tiên, dồn vốn vào hạ tầng thiết yếu, sinh kế, tránh dàn trải. 2. Áp dụng TTHCM: Kết hợp hiện đại hóa khoa học – công nghệ với chăm lo phúc lợi thiết thực có trọng tâm, đặc biệt cho đồng bào vùng khó khăn. 3. Loại nhiễu: Ba phương án còn lại đều là quan hệ đúng nhưng lệch sang xây dựng Đảng, đoàn kết quốc tế và văn hóa.

**`POLI202-CL45-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.14` (`16/15/14/15` tiếng)
> Đọc kỹ mối quan hệ giữa hai nhiệm vụ trọng tâm ở câu `(2)` cùng nút thắt câu `(1)`, cách diễn giải nào bóp méo bản chất chỉ đạo?
- **A.** Hai nhiệm vụ bổ trợ nhau để cải thiện thu nhập và hiệu quả kinh tế *(16 tiếng)*
- **B.** Hạ tầng chưa đồng bộ là nút thắt cần tập trung nguồn lực tháo gỡ *(15 tiếng)*
- ✅ **C.** Hoàn thành xong giảm nghèo rồi mới bắt đầu triển khai chuyển đổi số *(14 tiếng)*
- **D.** Trách nhiệm cấp ủy tỉnh gắn liền việc rà soát cơ chế và giải ngân *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` khẳng định hai nhiệm vụ có quan hệ chặt chẽ, bổ trợ lẫn nhau; câu `(1)` nêu nút thắt kép hạ tầng – KHCN; câu `(3)` gắn trách nhiệm Ban Thường vụ Tỉnh ủy. 2. Áp dụng TTHCM: Phối hợp đồng thời các nhiệm vụ bổ trợ giúp rút ngắn khoảng cách phát triển cho đồng bào dân tộc thiểu số (Ch. III và V). 3. Loại nhiễu: Ba phương án đúng sát câu `(1)`–`(3)`; phương án nối tiếp tách rời đánh tráo quan hệ bổ trợ song hành.

**`POLI202-CL45-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.14` (`16/15/14/15` tiếng)
> Với địa bàn vùng sâu vùng xa trong đoạn `(1)`–`(5)`, phương án phân bổ và điều hành nguồn lực nào đúng tinh thần Hồ Chí Minh nhất?
- **A.** Chia đều ngân sách giữa các xã thôn để bảo đảm số công trình bằng nhau *(16 tiếng)*
- **B.** Giải ngân nhanh vào hạng mục dễ làm trước, lập lộ trình ưu tiên sau *(15 tiếng)*
- **C.** Tách riêng vốn chuyển đổi số và vốn giảm nghèo cho dễ quyết toán *(14 tiếng)*
- ✅ **D.** Lồng ghép hai chương trình theo lộ trình, ưu tiên đúng hạ tầng sinh kế *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Bài viết yêu cầu kết nối hai nhiệm vụ bổ trợ `(2)`, giải ngân gắn trách nhiệm chỉ đạo `(3)`, lập danh mục ưu tiên và lộ trình `(4)`, tập trung hạ tầng thiết yếu sinh kế, tránh dàn trải `(5)`. 2. Áp dụng TTHCM: Chống chủ nghĩa bình quân dàn trải và bệnh thành tích giải ngân cơ học; dồn lực trúng nhu cầu cấp thiết của đồng bào. 3. Loại nhiễu: Ba phương án sai rơi vào bình quân chia đều, đảo ngược lập kế hoạch hoặc làm đứt gãy tính bổ trợ.

### POLI202-CL46 — Đổi mới mô hình tăng trưởng, chống lãng phí tài sản công và thương mại hóa công nghệ [SỬA CÂU HỎI CON]
- **Nguồn:** Năm 2027 phấn đấu tăng trưởng GDP từ 10% trở lên, tạo chuyển biến thực chất trong tổ chức thực thi (baochinhphu.vn, 16/10/2026) | **Chương chính:** `chuong3` | **Liên chương:** `chuong3, chuong6`
- **URL:** https://baochinhphu.vn/nam-2027-phan-dau-tang-truong-gdp-tu-10-tro-len-tao-chuyen-bien-thuc-chat-trong-to-chuc-thuc-thi-102261016113211241.htm

**`POLI202-CL46-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.08` (`14/13/13/14` tiếng)
> Nhiệm vụ trực tiếp mà Trung ương giao người đứng đầu ở câu `(1)` vận dụng trực tiếp chuẩn mực đạo đức nào của Hồ Chí Minh?
- **A.** Trung với nước hiếu với dân, đặt lợi ích chung lên trên cá nhân *(14 tiếng)*
- ✅ **B.** Cần kiệm liêm chính, kiên quyết chống bệnh lãng phí tài sản công *(13 tiếng)*
- **C.** Yêu thương con người, tôn trọng quyền phát triển của người lao động *(13 tiếng)*
- **D.** Tinh thần quốc tế trong sáng dựa trên đoàn kết hữu nghị bình đẳng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(1)` yêu cầu người đứng đầu trực tiếp xử lý nhà đất dôi dư, dự án tồn đọng kéo dài, không để tài sản hư hỏng, lãng phí. 2. Áp dụng TTHCM: Khớp trực tiếp chuẩn mực cần, kiệm, liêm, chính gắn liền cuộc đấu tranh chống lãng phí của công (Ch. VI). 3. Loại nhiễu: Ba phương án còn lại đều là chuẩn mực đạo đức cốt lõi Chương VI nhưng lệch sang lý tưởng chính trị, nhân ái và quốc tế.

**`POLI202-CL46-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.07` (`15/15/15/16` tiếng)
> Cách câu `(2)` ghép cơ cấu doanh nghiệp trong nước với tiêu chí đầu tư nước ngoài phản ánh quy luật quan hệ nào?
- ✅ **A.** Phát huy nội lực trong nước kết hợp sàng lọc vốn công nghệ bên ngoài *(15 tiếng)*
- **B.** Mở rộng phúc lợi toàn dân đi đôi phân phối theo kết quả lao động *(15 tiếng)*
- **C.** Công nghiệp hóa hiện đại hóa gắn củng cố vai trò giai cấp công nhân *(15 tiếng)*
- **D.** Cải tạo quan hệ sản xuất cũ đi đôi từng bước xây dựng lực lượng mới *(16 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` phát triển công nghiệp nền tảng, hỗ trợ trong nước, cơ cấu lại DNNN, lấy kinh tế tư nhân làm động lực quan trọng nhất, đồng thời thu hút FDI công nghệ cao, giá trị gia tăng cao. 2. Áp dụng TTHCM: Thể hiện đúng mối quan hệ nội lực – ngoại lực (Ch. III) — lấy sức bên trong làm trụ cột, sàng lọc hợp tác bên ngoài có chất lượng. 3. Loại nhiễu: Ba phương án kia là mệnh đề đúng Chương III nhưng lệch sang phúc lợi – phân phối, vai trò giai cấp và cải tạo QHSX.

**`POLI202-CL46-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.07` (`15/14/14/15` tiếng)
> Đối chiếu mạch định hướng hạ tầng câu `(3)` và khoa học câu `(4)` với tư tưởng Hồ Chí Minh, nhận định nào đánh tráo nội dung bài viết?
- **A.** Nghiên cứu khoa học cần lượng hóa và hướng tới thương mại hóa sản phẩm *(15 tiếng)*
- **B.** Hạ tầng chiến lược bao gồm giao thông liên vùng, năng lượng và số *(14 tiếng)*
- ✅ **C.** Ưu tiên đường bộ cục bộ tỉnh, tạm gác đường sắt và hàng không *(14 tiếng)*
- **D.** Đổi mới mô hình gắn thử nghiệm có kiểm soát với thị trường công nghệ *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(3)` nêu rõ hạ tầng giao thông, năng lượng, số với các tuyến đường sắt Lào Cai – Hà Nội – Hải Phòng, tốc độ cao Bắc – Nam, sân bay Long Thành và Gia Bình; câu `(4)` nhấn mạnh lượng hóa và thương mại hóa nghiên cứu. 2. Áp dụng TTHCM: Nhìn phát triển hạ tầng theo tầm nhìn liên vùng chiến lược, chống cục bộ manh mún. 3. Loại nhiễu: Ba phương án kia khớp đúng câu `(3)`–`(4)`; phương án ưu tiên đường bộ cục bộ bóp méo trực tiếp trọng tâm hạ tầng.

**`POLI202-CL46-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [2, 4]` | Tỷ lệ dài: `1.08` (`13/13/13/14` tiếng)
> Nhằm tạo bước chuyển mô hình tăng trưởng nêu ở `(2)` và `(4)`, định hướng chính sách nào chuẩn xác nhất theo bài viết?
- **A.** Mở cửa đón dự án gia công thâm dụng lao động giá rẻ *(13 tiếng)*
- **B.** Đặt doanh nghiệp nhà nước làm động lực chính thay thế tư nhân *(13 tiếng)*
- **C.** Tách nghiên cứu công lập khỏi thị trường để bảo toàn học thuật *(13 tiếng)*
- ✅ **D.** Kết hợp tư nhân, sàng lọc vốn ngoại và thương mại hóa công nghệ *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu `(2)` xác định kinh tế tư nhân là động lực quan trọng nhất và thu hút FDI công nghệ cao, giá trị gia tăng cao; câu `(4)` yêu cầu thương mại hóa kết quả nghiên cứu, phát triển thị trường KHCN. 2. Áp dụng TTHCM: Khoa học phải phục vụ sản xuất, nâng năng suất lao động và gắn với kết hợp đúng đắn nội lực – ngoại lực trong thời kỳ quá độ. 3. Loại nhiễu: Các phương án sai rơi vào thu hút gia công thấp cấp, đánh tráo vai trò động lực của tư nhân hoặc tách nghiên cứu khỏi thực tiễn thị trường.

### POLI202-CL61 — Xây dựng văn hóa trong Đảng, bộ máy nhà nước và trách nhiệm nêu gương [SỬA CÂU HỎI CON]
- **Nguồn:** Phát biểu của Tổng Bí thư, Chủ tịch nước Tô Lâm tại Lễ kỷ niệm 80 năm Hội nghị Văn hóa toàn quốc lần thứ nhất (baochinhphu.vn, 24/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong4`
- **URL:** https://baochinhphu.vn/phat-bieu-cua-tong-bi-thu-chu-tich-nuoc-to-lam-tai-le-ky-niem-80-nam-hoi-nghi-van-hoa-toan-quoc-lan-thu-nhat-102261124124610247.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Ngữ liệu gốc CL61 và CL62 cũ trùng 86,5%; giữ nguyên CL61 và đề xuất thay ngữ liệu mới cho CL62 bằng Chỉ thị 07-CT/TW.

**`POLI202-CL61-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.27` (`14/11/12/11` tiếng)
> Sự gắn kết giữa giữ uy tín hành động ở câu (4) và trách nhiệm theo cương vị ở câu (5) vận dụng trực tiếp nguyên tắc nào?
- **A.** Nguyên tắc xây đi đôi với chống trong chỉnh đốn nội bộ tổ chức *(14 tiếng)*
- **B.** Tu dưỡng đạo đức suốt đời qua mọi hoàn cảnh khó *(11 tiếng)*
- ✅ **C.** Nói đi đôi với làm gắn liền nêu gương của cán bộ *(12 tiếng)*
- **D.** Thương yêu con người gắn liền lòng nhân ái bao dung *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) đòi hỏi giữ lời hứa với dân khi thực thi quyền lực; câu (5) nêu nguyên tắc cương vị càng cao càng phải nêu gương. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc nói đi đôi với làm và phải nêu gương về đạo đức. 3. Loại nhiễu: A và B là hai nguyên tắc khác trong Chương VI nhưng lệch trọng tâm câu (4)–(5); D là chuẩn mực đạo đức chứ không phải nguyên tắc rèn luyện.

**`POLI202-CL61-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [3, 4, 5, 6]` | Tỷ lệ dài: `1.40` (`14/13/12/10` tiếng)
> Tác giả ưu tiên bàn văn hóa công quyền ở câu (3) trước đạo đức kinh doanh ở câu (6) dựa trên lập luận nào?
- **A.** Chuẩn mực đạo đức kinh tế chỉ nảy sinh sau khi ban hành luật *(14 tiếng)*
- ✅ **B.** Quyền lực công tâm, nêu gương là gốc lan tỏa ra xã hội *(13 tiếng)*
- **C.** Lĩnh vực kinh doanh vốn đứng ngoài tác động của văn hóa *(12 tiếng)*
- **D.** Chuyển giao trách nhiệm nêu gương sang phía doanh nghiệp *(10 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) đặt khâu mở đầu ở Đảng và bộ máy nhà nước; câu (4)–(5) nhấn mạnh liêm chính, nêu gương; câu (6) mở rộng sang kinh tế và cộng đồng. 2. Áp dụng TTHCM: Đảng là đạo đức, là văn minh; cán bộ là gốc của mọi công việc nên văn hóa cầm quyền phải đi trước dẫn dắt xã hội. 3. Loại nhiễu: A xem nhẹ vai trò đồng bộ đạo đức – kinh tế; C trái thẳng câu (6); D đảo ngược trách nhiệm nêu gương giữa câu (5) và (6).

**`POLI202-CL61-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 6]` | Tỷ lệ dài: `1.27` (`12/11/11/14` tiếng)
> Đặt câu (1)–(2) cạnh câu (6) dưới góc nhìn Chương VI, cách hiểu nào đánh tráo bản chất phát triển bền vững?
- ✅ **A.** Tăng trưởng nhanh đặt trên yêu cầu bảo vệ môi trường sống *(12 tiếng)*
- **B.** Quyết sách phải tính di sản, lợi ích lâu dài dân *(11 tiếng)*
- **C.** Tăng trưởng đi kèm công bằng, phát triển người toàn diện *(11 tiếng)*
- **D.** Làm giàu chính đáng gắn trách nhiệm với người lao động và cộng đồng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(2) gắn quyết sách và tăng trưởng với con người, môi trường, di sản, công bằng xã hội; câu (6) gắn làm giàu với đạo đức kinh doanh. 2. Áp dụng TTHCM: Phù hợp tư tưởng không đánh đổi con người và môi trường lấy tăng trưởng thuần túy. 3. Loại nhiễu: Các phương án B, C, D đều đúng với nội dung bài báo nên bị loại; A là đáp án vì đánh tráo tăng trưởng thành mục tiêu duy nhất.

**`POLI202-CL61-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 2, 3, 4, 5, 6]` | Tỷ lệ dài: `1.25` (`12/12/15/13` tiếng)
> Khái quát mạch ý câu (1)–(6), hướng hành động nào chuyển hóa văn hóa thành sức mạnh thực chất đúng tinh thần Bác?
- **A.** Siết riêng đạo đức doanh nghiệp để điều tiết cả xã hội *(12 tiếng)*
- **B.** Xem giữ lời hứa như ứng xử riêng, tách rời quyền lực *(12 tiếng)*
- **C.** Ưu tiên mở rộng sản xuất trước rồi mới giữ gìn di sản về sau *(15 tiếng)*
- ✅ **D.** Gắn quyết sách nhân văn, công quyền nêu gương, kinh doanh có đức *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích nối liền quyết sách vì con người (1–2), văn hóa liêm chính và nêu gương trong Đảng – Nhà nước (3–5) với đạo đức kinh doanh (6). 2. Áp dụng TTHCM: Tổng hợp đúng trục văn hóa trong chính trị, kinh tế và nêu gương của cán bộ. 3. Loại nhiễu: A bỏ quên câu (3)–(5); B tách liêm chính khỏi thực thi quyền lực ngược câu (4); C trì hoãn bảo vệ môi trường, di sản trái câu (1)–(2).

### POLI202-CL62 — Văn hóa soi đường cho phát triển bền vững, con người và đạo đức kinh doanh [CẦN THAY NGỮ LIỆU]
- **Nguồn cũ bị trùng:** Tổng Bí thư, Chủ tịch nước Tô Lâm dự Lễ kỷ niệm 80 năm Hội nghị Văn hóa toàn quốc lần thứ nhất (baochinhphu.vn, 24/11/2026) *(trùng 86,5% với `POLI202-CL61`)*
- **Ngữ liệu đề xuất thay thế:** **Chỉ thị số 07-CT/TW về Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới** — Bộ Chính trị — Ban Chấp hành Trung ương Đảng (lưu cục bộ tại TTHCM/TUẦN 1, đã xác minh đưa tin trên nhandan.vn & chinhphu.vn) (13/07/2026)
- **Ghi chú kiểm chứng OCR:** Đã soát chính tả từ bản OCR cục bộ (lây→lấy, đầu→đấu, tỉnh thần→tinh thần, chồng→chống, triệt đề→triệt để, lan toả→lan tỏa, văn hoá→văn hóa). Đề nghị đối chiếu bản PDF gốc và bổ sung URL bài đăng chính thức trên nhandan.vn/baochinhphu.vn nếu người dùng duyệt thay thế.
- **Đoạn trích đề xuất:** (1) Trong giai đoạn phát triển mới, yêu cầu xây dựng, chỉnh đốn Đảng và hệ thống chính trị trong sạch, vững mạnh đòi hỏi việc học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh phải chuyển mạnh sang thực hành thường xuyên, tự giác, thiết thực; gắn với chất lượng, hiệu quả thực thi nhiệm vụ và kết quả phục vụ Nhân dân. (2) Phát huy vai trò giám sát của Mặt trận Tổ quốc Việt Nam, các tổ chức chính trị - xã hội và Nhân dân trong việc giữ gìn đạo đức, lối sống, thực hiện trách nhiệm nêu gương của cán bộ, đảng viên; lấy sản phẩm, chất lượng, hiệu quả công việc và sự hài lòng của Nhân dân, doanh nghiệp làm thước đo kết quả học tập, thực hành theo Bác. (3) Thực hành đạo đức, phương pháp và phong cách làm việc dân chủ, khoa học, hiệu quả, sâu sát thực tiễn, gần dân, sát dân, vì dân; xây dựng đội ngũ cán bộ, đảng viên cần, kiệm, liêm, chính, chí công vô tư, hết lòng, hết sức phụng sự Tổ quốc, phục vụ Nhân dân; kịp thời thay thế cán bộ né tránh, đùn đẩy trách nhiệm, thiếu bản lĩnh đổi mới, không dám quyết, không dám làm, không dám chịu trách nhiệm vì lợi ích chung. (4) Nêu gương phải trở thành phương thức lãnh đạo quan trọng; lấy sự nêu gương để tạo uy tín, lan tỏa trách nhiệm, củng cố niềm tin của Nhân dân đối với Đảng và hệ thống chính trị. (5) Chuyển mạnh việc kiểm tra, giám sát xây dựng kế hoạch, đăng ký sang kiểm tra, giám sát kết quả thực hiện nhiệm vụ chính trị, hiệu quả giải quyết các vấn đề nổi cộm, bức xúc, mức độ hài lòng của Nhân dân và chuyển biến thực tế trong đạo đức công vụ, tinh thần trách nhiệm của cán bộ, đảng viên.

**`POLI202-CL62-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 4]` | Tỷ lệ dài: `1.40` (`10/13/14/11` tiếng)
> Yêu cầu ở câu (1) kết hợp việc nhấn mạnh phương thức lãnh đạo ở câu (4) cụ thể hóa trực tiếp nguyên tắc nào?
- **A.** Tinh thần quốc tế gắn liền yêu nước chân chính *(10 tiếng)*
- ✅ **B.** Nói đi đôi với làm và nêu gương làm phương thức lãnh đạo *(13 tiếng)*
- **C.** Xây đi đôi chống trong đấu tranh bài trừ hủ tục lạc hậu cũ *(14 tiếng)*
- **D.** Hiếu với dân qua phát triển kinh tế nhiều thành phần *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) đòi hỏi học tập, làm theo Bác chuyển mạnh sang thực hành thường xuyên, tự giác, thiết thực; câu (4) xác định nêu gương là phương thức lãnh đạo tạo uy tín, lan tỏa trách nhiệm. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc nói đi đôi với làm và phải nêu gương về đạo đức. 3. Loại nhiễu: A lệch sang chuẩn mực quốc tế; C lệch sang nguyên tắc xây – chống và hủ tục; D ghép sai hiếu với dân với chính sách kinh tế.

**`POLI202-CL62-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [2, 5]` | Tỷ lệ dài: `1.08` (`14/14/13/13` tiếng)
> Vì sao cả câu (2) lẫn câu (5) đều lấy thành quả công vụ và phản hồi xã hội làm thước đo kiểm tra?
- ✅ **A.** Đạo đức cách mạng phải đo bằng hiệu quả phục vụ dân thực chất *(14 tiếng)*
- **B.** Nhằm chuyển toàn bộ quyền kiểm tra nội bộ sang cho doanh nghiệp ngoài *(14 tiếng)*
- **C.** Cho thấy công tác xây dựng kế hoạch không còn vai trò gì *(13 tiếng)*
- **D.** Vì rèn luyện đạo đức công vụ không cần tiêu chí giám sát *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) lấy sản phẩm, hiệu quả và sự hài lòng của Nhân dân, doanh nghiệp làm thước đo; câu (5) chuyển kiểm tra từ kế hoạch đăng ký sang kết quả và chuyển biến thực tế. 2. Áp dụng TTHCM: Thể hiện chuẩn mực hiếu với dân và tinh thần trọng thực chất, chống bệnh hình thức, nói suông. 3. Loại nhiễu: B đánh tráo chủ thể giám sát xã hội; C và D phủ định cực đoan vai trò kế hoạch và giám sát.

**`POLI202-CL62-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong4`, `sub: dao-duc`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.15` (`15/14/13/14` tiếng)
> Chiếu yêu cầu về đội ngũ ở câu (3) qua chuẩn mực cần, kiệm, liêm, chính, biểu hiện nào trái ngược chữ Chính?
- **A.** Chủ động sâu sát cơ sở nhằm tháo gỡ vướng mắc chính đáng của dân *(15 tiếng)*
- **B.** Giữ lối sống giản dị, tiết kiệm tài sản công theo đúng quy định *(14 tiếng)*
- ✅ **C.** Né tránh, đùn đẩy việc khó, không dám quyết vì lợi ích chung *(13 tiếng)*
- **D.** Tích cực đổi mới phương pháp làm việc theo hướng dân chủ, khoa học *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) yêu cầu kịp thời thay thế cán bộ né tránh, đùn đẩy trách nhiệm, thiếu bản lĩnh đổi mới, không dám quyết, dám làm, dám chịu trách nhiệm vì lợi ích chung. 2. Áp dụng TTHCM: Vi phạm trực tiếp chữ Chính (ngay thẳng, đặt việc công lên trên, dám chịu trách nhiệm). 3. Loại nhiễu: A, B, D đều là biểu hiện đúng tinh thần cần, kiệm, liêm, chính và phong cách dân chủ, khoa học ở câu (3).

**`POLI202-CL62-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.15` (`15/13/15/15` tiếng)
> Tổng hợp năm câu của Chỉ thị 07-CT/TW, giải pháp nào bám sát nhất tinh thần đổi mới thực hành theo Bác?
- **A.** Lấy việc ký bản đăng ký hằng năm làm căn cứ đánh giá trọng yếu *(15 tiếng)*
- **B.** Tập trung soát hồ sơ kế hoạch, hạn chế khảo sát xã hội *(13 tiếng)*
- **C.** Chỉ xử lý cán bộ tham ô, giữ lại người thiếu bản lĩnh ngại quyết *(15 tiếng)*
- ✅ **D.** Gắn giám sát dân với đo sản phẩm và sàng lọc cán bộ né tránh *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Chỉ thị chuyển sang thực hành thiết thực (1), giám sát xã hội và đo bằng sự hài lòng (2, 5), nêu gương lãnh đạo (4) và thay thế cán bộ né tránh (3). 2. Áp dụng TTHCM: Phối hợp đồng bộ giữa xây (nêu gương, vì dân), chống (dẹp hình thức, né tránh) và giám sát của Nhân dân. 3. Loại nhiễu: A và B đi ngược trực tiếp câu (2), (5); C bỏ sót yêu cầu thay thế cán bộ đùn đẩy ở câu (3).

### POLI202-CL63 — Phát huy giá trị văn hóa đội ngũ nhà giáo và thi đua dạy tốt, học tốt [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Nhân Dân (nhandan.vn, 17/12/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong4`
- **URL:** https://nhandan.vn/phat-huy-gia-tri-van-hoa-doi-ngu-nha-giao-tao-dong-luc-dot-pha-phat-trien-giao-duc-va-dao-tao-post1010837.html

**`POLI202-CL63-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.18` (`12/13/12/11` tiếng)
> Chuẩn mực lối sống, tính công tâm, minh bạch và thống nhất lời nói – việc làm ở câu (1) kết tinh cặp giá trị nào?
- ✅ **A.** Nêu gương đi liền cần, kiệm, liêm, chính, chí công vô tư *(12 tiếng)*
- **B.** Tu dưỡng suốt đời tách khỏi thực tiễn địa phương và nhà trường *(13 tiếng)*
- **C.** Tinh thần quốc tế dựa trên lý tưởng độc lập dân tộc *(12 tiếng)*
- **D.** Tính khoa học nhằm bài trừ hủ tục ngoài xã hội *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu yêu cầu nhà giáo gương mẫu đạo đức, nói đi đôi với làm, sâu sát thực tiễn và thực hành cần, kiệm, liêm, chính, chí công vô tư, minh bạch. 2. Áp dụng TTHCM: Kết hợp trực tiếp nguyên tắc nêu gương với hệ chuẩn mực đạo đức nghề nghiệp người thầy. 3. Loại nhiễu: B sai vì câu (1) gắn sâu sát thực tiễn; C lệch sang chuẩn mực quốc tế; D lệch sang tính khoa học.

**`POLI202-CL63-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 3, 4]` | Tỷ lệ dài: `1.20` (`12/10/11/11` tiếng)
> Mục đích câu (3)–(4) bổ sung tiêu chí tự học, sáng tạo trên nền chính trị, đạo đức ở câu (1) là gì?
- **A.** Thay thế dần chuẩn đạo đức bằng kỹ năng công nghệ số *(12 tiếng)*
- **B.** Giữ lập trường chính trị riêng ở bậc đại học *(10 tiếng)*
- ✅ **C.** Giữ gốc đạo đức đi đôi cập nhật tiêu chí mới *(11 tiếng)*
- **D.** Tách thi đua nghề nghiệp khỏi tấm gương đạo đức Bác *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) đặt nền tảng chính trị, đạo đức; câu (3)–(4) căn cứ thực tiễn mới để bổ sung nội hàm dạy tốt, học tốt, tự học và sáng tạo. 2. Áp dụng TTHCM: Phản ánh tư tưởng trồng người vừa hồng vừa chuyên — giữ vững gốc đạo đức đồng thời cập nhật năng lực theo hoàn cảnh. 3. Loại nhiễu: A hạ thấp vai trò gốc đạo đức; B trái yêu cầu các cấp học ở câu (4); D ngược hẳn câu (2), (5).

**`POLI202-CL63-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [2, 3, 4]` | Tỷ lệ dài: `1.30` (`12/10/13/11` tiếng)
> Xét câu (2) đến câu (4), nhận định nào hiểu lệch tinh thần đổi mới thi đua yêu nước trong giáo dục?
- **A.** Cập nhật tiêu chí đánh giá hợp từng cấp học, bậc học *(12 tiếng)*
- **B.** Gắn thực hành theo Bác với tự học, sáng tạo *(10 tiếng)*
- **C.** Điều chỉnh giảng dạy sát biến đổi kinh tế, xã hội hiện nay *(13 tiếng)*
- ✅ **D.** Giữ nguyên tiêu chí cũ để tránh áp lực tự học *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) yêu cầu đẩy mạnh thi đua với nội hàm mới; câu (3)–(4) nêu thực tiễn khác xa trước nên cần bổ sung tiêu chí đạo đức, tự học, sáng tạo theo từng bậc học. 2. Áp dụng TTHCM: Vận dụng tinh thần học suốt đời, gắn lý luận với thực tiễn của Người. 3. Loại nhiễu: Các phương án A, B, C đều đúng với nội dung bài báo nên bị loại; D là đáp án vì bảo thủ trái thẳng yêu cầu bổ sung tiêu chí mới.

**`POLI202-CL63-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [1, 2, 4, 5]` | Tỷ lệ dài: `1.09` (`12/11/12/12` tiếng)
> Khái quát câu (1)–(5), phương hướng rèn luyện nào trọn vẹn nhất với sứ mệnh của người thầy trước Tổ quốc?
- **A.** Tập trung nâng thành tích giảng dạy, giảm giáo dục lối sống *(12 tiếng)*
- ✅ **B.** Kiên định lý tưởng, minh bạch, sáng tạo và nêu gương *(11 tiếng)*
- **C.** Đẩy mạnh thi đua bề nổi thay cho sâu sát thực tế *(12 tiếng)*
- **D.** Áp dụng cứng nhắc một bộ tiêu chí cho mọi bậc học *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Hội tụ ba trục: bản lĩnh chính trị – minh bạch công tâm (1), bổ sung tiêu chí đạo đức – tự học – sáng tạo theo bậc học (4) và tiên phong nêu gương (5). 2. Áp dụng TTHCM: Thể hiện đúng mẫu hình người thầy vừa hồng vừa chuyên trong chiến lược trồng người. 3. Loại nhiễu: A bỏ trục đạo đức, lối sống; C trái câu (1) về sâu sát thực tiễn; D ngược câu (4) về tiêu chí phù hợp từng bậc học.

### POLI202-CL64 — Văn hóa soi đường và phát triển văn hóa toàn diện theo Nghị quyết 80-NQ/TW [THIẾU NGUỒN / CẦN XÁC MINH]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 24/01/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong5`
- **URL:** https://baochinhphu.vn/van-hoa-soi-duong-cho-dan-toc-tien-vao-ky-nguyen-moi-102260122181555185.htm
- **Ghi chú chuẩn hóa ngữ liệu:** Ngữ liệu gốc bị lệch dấu ngoặc kép (7 dấu `"`): thừa dấu `"` đóng ở cuối câu (2) (`Việt Nam".`) và cuối câu (4) (`số".`), đồng thời thiếu dấu `"` đóng ở cuối câu (5) (`...hiện đại.`). Cần đối chiếu lại bài gốc trên baochinhphu.vn (24/01/2026) để chuẩn hóa trích dẫn.

**`POLI202-CL64-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [5]` | Tỷ lệ dài: `1.15` (`15/14/13/13` tiếng)
> Các đặc trưng của nền văn hóa Việt Nam đến năm 2030 nêu ở câu (5) kế thừa trục lý luận nào?
- **A.** Năm lĩnh vực xây dựng tâm lý, luân lý, xã hội, chính trị, kinh tế *(15 tiếng)*
- **B.** Vị trí văn hóa ngang hàng kinh tế trong tiến trình phát triển mới *(14 tiếng)*
- ✅ **C.** Ba tính chất dân tộc, khoa học, đại chúng của văn hóa mới *(13 tiếng)*
- **D.** Chức năng bồi dưỡng nhân cách, thẩm mỹ và đạo đức con người *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (5) định hình nền văn hóa tiên tiến, đậm đà bản sắc, thống nhất trong đa dạng với đặc trưng dân tộc, dân chủ, nhân văn, khoa học, hiện đại. 2. Áp dụng TTHCM: Phát triển trực tiếp từ ba tính chất nền tảng của văn hóa mới (dân tộc, khoa học, đại chúng). 3. Loại nhiễu: A, B, D đều đúng trong Chương VI nhưng lần lượt thuộc trục năm lĩnh vực 1943, vị trí văn hóa và chức năng cụ thể.

**`POLI202-CL64-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [3]` | Tỷ lệ dài: `1.40` (`13/14/10/11` tiếng)
> Cơ chế phân vai lực lượng phát triển văn hóa nêu ở câu (3) thể hiện sự thống nhất giữa hai mặt nào?
- ✅ **A.** Lãnh đạo, quản lý định hướng với vai trò sáng tạo của dân *(13 tiếng)*
- **B.** Bảo tồn di sản với tiếp biến thành tựu khoa học hiện đại mới *(14 tiếng)*
- **C.** Xây nếp sống gia đình gắn củng cố kỷ luật *(10 tiếng)*
- **D.** Hội nhập quốc tế với bảo đảm phúc lợi vật chất *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) xác định Đảng lãnh đạo, Nhà nước quản lý, Nhân dân sáng tạo và thụ hưởng cùng vai trò trí thức, văn nghệ sĩ, doanh nhân và cán bộ gương mẫu. 2. Áp dụng TTHCM: Kết hợp hài hòa định hướng chính trị – quản lý với tính đại chúng (văn hóa do dân, vì dân). 3. Loại nhiễu: B gần câu (4) nhưng lệch câu (3); C và D không khớp cơ chế chủ thể ở câu (3).

**`POLI202-CL64-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [2, 4]` | Tỷ lệ dài: `1.20` (`10/12/11/11` tiếng)
> Xét các cặp quan hệ nội tại ở câu (4), điểm bổ sung nổi bật của bối cảnh mới nằm ở yếu tố nào?
- **A.** Đưa truyền thống và hiện đại thay cặp xây, chống *(10 tiếng)*
- ✅ **B.** Mở rộng sang không gian số, dữ liệu mở gắn chủ quyền *(12 tiếng)*
- **C.** Hạ thấp đại chúng để chuẩn hóa nghệ thuật bác học *(11 tiếng)*
- **D.** Giảm vai trò gia đình khi xây chuẩn mực con người *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) bổ sung đời sống thực – không gian số và dữ liệu mở – an ninh, chủ quyền văn hóa số bên cạnh các cặp truyền thống. 2. Áp dụng TTHCM: Kế thừa nguyên tắc xây – chống và dân tộc – quốc tế, mở rộng sang mặt trận số hóa hiện đại. 3. Loại nhiễu: A sai vì vẫn giữ xây – chống; C trái quan hệ đại chúng – bác học; D trái bốn hệ giá trị ở câu (2).

**`POLI202-CL64-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.27` (`14/13/11/14` tiếng)
> Từ toàn bộ mạch câu (1)–(5), nguyên tắc hành động nào giữ đúng thế cân bằng giữa hội nhập và bản sắc?
- **A.** Đóng kín dữ liệu văn hóa để tránh rủi ro từ không gian số *(14 tiếng)*
- **B.** Hội nhập sâu nhằm thu hẹp khác biệt vùng miền trong văn hóa *(13 tiếng)*
- **C.** Giao quyền sáng tạo văn hóa cho doanh nghiệp công nghệ *(11 tiếng)*
- ✅ **D.** Mở kết nối số đi kèm bảo vệ chủ quyền, đa dạng bản sắc *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích kết nối môi trường lành mạnh (1), bốn hệ giá trị (2), chủ thể Nhân dân (3), dữ liệu mở gắn chủ quyền số (4) và thống nhất trong đa dạng (5). 2. Áp dụng TTHCM: Phản ánh tư tưởng hội nhập có chọn lọc, giữ bản sắc và chủ quyền tinh thần. 3. Loại nhiễu: A khép kín trái vế dữ liệu mở; B phủ định thống nhất trong đa dạng; C đánh tráo chủ thể sáng tạo của Nhân dân ở câu (3).

### POLI202-CL65 — Đồng bộ giữa “xây” và “chống”, kiên quyết chống chủ nghĩa cá nhân [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 13/06/2024) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong4`
- **URL:** https://baochinhphu.vn/phat-huy-pham-chat-bo-doi-cu-ho-kien-quyet-chong-chu-nghia-ca-nhan-trong-tinh-hinh-moi-102240613161140952.htm

**`POLI202-CL65-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.20` (`10/11/12/11` tiếng)
> Cách xác định vị trí hai nhiệm vụ gắn đấu tranh nội bộ ở câu (1) cụ thể hóa nguyên tắc nào của Bác?
- **A.** Trung với nước, hiếu với dân, phụng sự Tổ quốc *(10 tiếng)*
- **B.** Tu dưỡng đạo đức suốt đời như rửa mặt hằng ngày *(11 tiếng)*
- **C.** Nói đi đôi với làm, thống nhất lời nói với hành động *(12 tiếng)*
- ✅ **D.** Xây đi đôi với chống, lâu dài đi liền cấp bách *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) phân định xây là cơ bản, chiến lược, lâu dài; chống là quan trọng, cấp bách; kiên quyết chống chủ nghĩa cá nhân và suy thoái. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc xây đi đôi với chống trong ba nguyên tắc rèn luyện đạo đức cách mạng. 3. Loại nhiễu: A thuộc nhóm chuẩn mực đạo đức; B và C là hai nguyên tắc khác nhưng lệch trọng tâm xây – chống ở câu (1).

**`POLI202-CL65-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [2, 3]` | Tỷ lệ dài: `1.44` (`10/12/9/13` tiếng)
> Mạch nối giữa phương châm ở câu (2) với kết quả tiếp nhận ở câu (3) làm rõ cơ chế nào trong giáo dục đạo đức?
- **A.** Mệnh lệnh hành chính tạo sự tự giác nhanh nhất *(10 tiếng)*
- ✅ **B.** Gương sáng của cán bộ chủ chốt giúp cấp dưới noi theo *(12 tiếng)*
- **C.** Tuyên truyền mới thay thế trách nhiệm nêu gương *(9 tiếng)*
- **D.** Cơ quan tham mưu làm gương thay thế trực tiếp người chỉ huy *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) đề cao nêu gương trên trước dưới sau của cán bộ chủ chốt; câu (3) hướng dẫn gần gũi để bộ đội dễ học, dễ làm và muốn học, muốn làm. 2. Áp dụng TTHCM: Đúng tư tưởng một tấm gương sống có giá trị hơn một trăm bài diễn văn tuyên truyền. 3. Loại nhiễu: A trái tính tự giác; C và D hạ thấp hoặc chuyển sai vai trò nêu gương trực tiếp của người đứng đầu ở câu (2).

**`POLI202-CL65-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong4`, `sub: dang-cong-san`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.18` (`11/13/13/12` tiếng)
> Soi chiếu câu (1) qua tư tưởng xây – chống của Bác, phát biểu nào đánh tráo vị trí giữa hai nhiệm vụ?
- ✅ **A.** Xây và chống cùng giữ vai trò chiến lược ngang nhau *(11 tiếng)*
- **B.** Chống chủ nghĩa cá nhân gắn chặt phòng ngừa suy thoái nội bộ *(13 tiếng)*
- **C.** Xây giữ vai trò cơ bản, chiến lược, lâu dài trong đơn vị *(13 tiếng)*
- **D.** Chống mang tính quan trọng, cấp bách trước biểu hiện tiêu cực *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) phân định rành mạch xây là cơ bản, chiến lược, lâu dài; chống là quan trọng, cấp bách. 2. Áp dụng TTHCM: Không cào bằng vai trò giữa xây (nền tảng lâu dài) và chống (nhiệm vụ cấp bách). 3. Loại nhiễu: Các phương án B, C, D đều đúng với nội dung bài báo nên bị loại; A là đáp án vì đánh tráo vị trí chiến lược thành ngang nhau.

**`POLI202-CL65-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.44` (`9/11/11/13` tiếng)
> Dựa vào toàn đoạn (1)–(4), cách tổ chức học tập theo Bác nào đạt hiệu quả thiết thực nhất?
- **A.** Tập trung kiểm tra sai phạm, lùi bồi dưỡng *(9 tiếng)*
- **B.** Tăng lý luận hàn lâm, giảm sinh hoạt sát thực tế *(11 tiếng)*
- ✅ **C.** Gắn nêu gương chỉ huy với giáo dục dễ làm theo *(11 tiếng)*
- **D.** Chuyển giao lãnh đạo cấp ủy sang bộ phận tham mưu chuyên môn *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(4) hội tụ đồng bộ xây – chống, nêu gương trên trước dưới sau, tham mưu hướng dẫn gần gũi và đổi mới hình thức thiết thực. 2. Áp dụng TTHCM: Kết hợp đúng ba nguyên tắc đạo đức và phương châm đại chúng hóa, thiết thực. 3. Loại nhiễu: A bỏ mặt xây ở câu (1); B trái hướng gần gũi, dễ hiểu ở câu (3)–(4); D đánh tráo vai trò lãnh đạo và tham mưu.

### POLI202-CL66 — Công nghiệp văn hóa: tài năng là cốt lõi, công nghệ là động lực [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 22/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong3`
- **URL:** https://baochinhphu.vn/phat-trien-cong-nghiep-van-hoa-tai-nang-la-cot-loi-cong-nghe-la-dong-luc-10226112118132352.htm

**`POLI202-CL66-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.25` (`12/13/14/15` tiếng)
> Vị trí của văn hóa và con người mà Nghị quyết 80-NQ/TW xác lập ở câu (1) khớp trục lý luận nào?
- ✅ **A.** Nền tảng tinh thần, nguồn lực nội sinh, động lực phát triển *(12 tiếng)*
- **B.** Ba tính chất dân tộc, khoa học, đại chúng của văn hóa mới *(13 tiếng)*
- **C.** Năm lĩnh vực tâm lý, luân lý, xã hội, chính trị và kinh tế *(14 tiếng)*
- **D.** Bài trừ mê tín dị đoan và đẩy lùi tập quán sinh hoạt lạc hậu *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) định vị văn hóa, con người là nền tảng, nguồn lực nội sinh, động lực to lớn, trụ cột và hệ điều tiết phát triển nhanh, bền vững. 2. Áp dụng TTHCM: Kế thừa trực tiếp quan điểm vị trí, vai trò nền tảng tinh thần – động lực của văn hóa. 3. Loại nhiễu: B thuộc tính chất văn hóa mới; C thuộc năm lĩnh vực năm 1943; D thuộc một khía cạnh tính khoa học.

**`POLI202-CL66-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.20` (`12/12/10/12` tiếng)
> Mạch ý từ mục tiêu GDP ở câu (3) đến hai yếu tố ở câu (4) và cơ chế ở câu (5) nhấn mạnh quan hệ nào?
- **A.** Tăng cường tự phê bình nội bộ gắn đoàn kết dân tộc *(12 tiếng)*
- **B.** Giữ vững độc lập đối ngoại đi đôi tôn trọng luật pháp *(12 tiếng)*
- **C.** Tinh gọn bộ máy hành chính, mở rộng kiểm soát *(10 tiếng)*
- ✅ **D.** Con người nội sinh gắn trọng dụng nhân tài và công nghệ *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) nêu yêu cầu nhân lực sáng tạo chất lượng cao; câu (4) nêu tài năng và công nghệ; câu (5) nhấn mạnh phát hiện, đào tạo, sử dụng nhân tài. 2. Áp dụng TTHCM: Phản ánh tư tưởng trọng dụng nhân tài và làm chủ khoa học – kỹ thuật. 3. Loại nhiễu: A, B, C là các cặp quan hệ đúng ở Chương IV và V nhưng lệch hẳn nội dung công nghiệp văn hóa.

**`POLI202-CL66-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.18` (`11/11/13/13` tiếng)
> Đọc câu (2)–(5) qua quan điểm trọng dụng nhân tài của Bác, cách hiểu nào sai lệch vai trò kỹ thuật?
- **A.** Công nghiệp văn hóa nâng cao sức mạnh mềm quốc gia *(11 tiếng)*
- ✅ **B.** Công nghệ tự tạo giá trị nghệ thuật thay nhân tài *(11 tiếng)*
- **C.** Môi trường thuận lợi giúp nghệ sĩ phát huy năng lực sáng tạo *(13 tiếng)*
- **D.** Thể chế, thị trường cần đồng bộ với nguồn nhân lực sáng tạo *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) xác định song hành tài năng và công nghệ; câu (5) yêu cầu cơ chế phát hiện, đào tạo, sử dụng nhân tài. 2. Áp dụng TTHCM: Con người là nhân tố quyết định sáng tạo văn hóa, công nghệ là công cụ hỗ trợ chứ không thay thế tài năng. 3. Loại nhiễu: Các phương án A, C, D đều đúng với nội dung bài báo nên bị loại; B là đáp án vì tuyệt đối hóa công nghệ sai bản chất.

**`POLI202-CL66-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [2, 3, 4, 5]` | Tỷ lệ dài: `1.30` (`10/12/13/13` tiếng)
> Hướng tới mục tiêu năm 2030 ở câu (3), giải pháp đầu tư nào thể hiện đầy đủ nhất tinh thần Hồ Chí Minh?
- **A.** Mua thiết bị công nghệ mới, giảm chi đào tạo *(10 tiếng)*
- **B.** Dồn đãi ngộ cho nghệ sĩ thành danh, bỏ qua lớp trẻ *(12 tiếng)*
- ✅ **C.** Đồng bộ thể chế, thị trường, công nghệ gắn bồi dưỡng nhân tài *(13 tiếng)*
- **D.** Đặt nghệ thuật ngoài thị trường để giữ thuần túy phúc lợi công *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3)–(5) đòi hỏi hoàn thiện cơ chế, đầu tư, thị trường cùng nhân lực sáng tạo, kết hợp tài năng – công nghệ và phát hiện, đào tạo, sử dụng nhân tài. 2. Áp dụng TTHCM: Lấy con người – nhân tài làm gốc gắn phát triển kinh tế và khoa học. 3. Loại nhiễu: A bỏ quên yếu tố tài năng; B thiếu khâu phát hiện, đào tạo; D trái định hướng động lực tăng trưởng mới và 7% GDP.

### POLI202-CL67 — Tiếp nối tinh thần “Văn hóa soi đường cho quốc dân đi” sau 35 năm đổi mới [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 24/11/2021) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong5`
- **URL:** https://baochinhphu.vn/tiep-noi-tinh-than-van-hoa-soi-duong-cho-quoc-dan-di-102304367.htm

**`POLI202-CL67-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [2]` | Tỷ lệ dài: `1.20` (`10/12/12/12` tiếng)
> Hoàn thiện luật pháp để mở rộng quyền tham gia văn hóa của người dân ở câu (2) đề cao tính chất nào?
- **A.** Tính khoa học qua bài trừ tập tục lạc hậu *(10 tiếng)*
- **B.** Tính dân tộc qua giữ gìn cội nguồn lịch sử cộng đồng *(12 tiếng)*
- ✅ **C.** Tính đại chúng gắn vai trò chủ thể sáng tạo của dân *(12 tiếng)*
- **D.** Tính quốc tế qua giao lưu nghệ thuật với nhiều quốc gia *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nêu chính sách pháp luật tạo điều kiện cho nhân dân tích cực sáng tạo và hưởng thụ văn hóa. 2. Áp dụng TTHCM: Khớp trực tiếp tính đại chúng của nền văn hóa mới (do nhân dân tạo nên và phục vụ nhân dân). 3. Loại nhiễu: A và B là hai tính chất khác trong bộ ba tính chất văn hóa; D lệch sang giao lưu quốc tế.

**`POLI202-CL67-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [2, 3]` | Tỷ lệ dài: `1.40` (`12/10/12/14` tiếng)
> Sự chuyển mạch từ câu (2) sang câu (3) lý giải sức mạnh gắn kết cộng đồng thông qua cơ chế nào?
- ✅ **A.** Thể chế thuận lợi gắn khơi dậy yêu nước khi khó khăn *(12 tiếng)*
- **B.** Tăng trưởng kinh tế tự sinh tinh thần tương thân *(10 tiếng)*
- **C.** Bảo tồn di sản tách khỏi củng cố ý chí dân tộc *(12 tiếng)*
- **D.** Khó khăn xã hội làm giảm ý thức đoàn kết cộng đồng Việt Nam *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nói về hoàn thiện chính sách pháp luật; câu (3) chứng minh lúc khó khăn lòng yêu nước, tương thân tương ái, nghĩa tình lại càng tỏa sáng gắn kết dân tộc. 2. Áp dụng TTHCM: Phản ánh vai trò soi đường và cố kết đại đoàn kết của văn hóa tinh thần. 3. Loại nhiễu: B sai vì giá trị tinh thần có tính độc lập tương đối; C tách rời di sản và ý chí; D đảo ngược câu (3).

**`POLI202-CL67-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.33` (`12/11/9/11` tiếng)
> Đọc tổng thể bốn câu (1)–(4), cách diễn giải nào hạ thấp vai trò của mảng trọng yếu nêu tại câu (2)?
- **A.** Nhận thức về văn hóa, xã hội, con người sâu sắc hơn *(12 tiếng)*
- ✅ **B.** Đạo đức và lối sống đứng sau bảo tồn di sản *(11 tiếng)*
- **C.** Pháp luật mở hành lang cho dân sáng tạo *(9 tiếng)*
- **D.** Nghĩa tình kết nối ý chí, hành động cả dân tộc *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) xác định rõ tư tưởng, đạo đức và lối sống là lĩnh vực then chốt của văn hóa. 2. Áp dụng TTHCM: Đúng quan điểm xem đạo đức là gốc, là nền tảng của con người và văn hóa mới. 3. Loại nhiễu: Các phương án A, C, D đều đúng với nội dung bài báo nên bị loại; B là đáp án vì đánh tráo lĩnh vực then chốt thành mảng phụ.

**`POLI202-CL67-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.44` (`9/13/12/12` tiếng)
> Từ kết luận ở câu (4) cùng chặng đường đổi mới, giải pháp nào tiếp nối đúng nhất tinh thần soi đường của văn hóa?
- **A.** Thu gọn tương thân vào từ thiện mùa vụ *(9 tiếng)*
- **B.** Dùng quy định hành chính thay thế vai trò sáng tạo của dân *(13 tiếng)*
- **C.** Chỉ đẩy mạnh văn hóa khi đất nước gặp nhiều khó khăn *(12 tiếng)*
- ✅ **D.** Xây đạo đức, hoàn thiện chính sách gắn khơi dậy đoàn kết *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Bài học câu (1)–(4) là kết hợp bồi đắp đạo đức – lối sống, hoàn thiện thể chế tạo quyền cho dân và khơi dậy nghĩa tình bản sắc để xây dựng, bảo vệ Tổ quốc. 2. Áp dụng TTHCM: Vận dụng đúng vai trò soi đường, tính đại chúng và sức mạnh đại đoàn kết. 3. Loại nhiễu: A thu hẹp phiến diện vai trò nghĩa tình; B thay thế chủ thể Nhân dân; C hiểu máy móc câu (3).

### POLI202-CL68 — Giáo dục STEM, tư duy công nghệ gắn với trải nghiệm văn hóa dân tộc [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Nhân Dân (nhandan.vn, 29/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong3`
- **URL:** https://nhandan.vn/airoc-2026-thuc-day-giao-duc-stem-phat-trien-nang-luc-so-cho-the-he-tre-post1006317.html

**`POLI202-CL68-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [1, 2, 3, 5]` | Tỷ lệ dài: `1.20` (`10/12/11/12` tiếng)
> Tích hợp tư duy thuật toán ở câu (1)–(2), phát triển bền vững ở câu (3) và di sản ở câu (5) minh họa luận điểm nào?
- **A.** Phát triển con người gắn với an sinh xã hội *(10 tiếng)*
- **B.** Xây người mới qua tự phê bình, chống chủ nghĩa cá nhân *(12 tiếng)*
- ✅ **C.** Trồng người phát triển toàn diện đức, trí, thể và mỹ *(11 tiếng)*
- **D.** Con người là mục tiêu giải phóng khỏi áp bức thực dân *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(2) rèn trí tuệ thuật toán, AI; câu (3) gắn trách nhiệm phát triển bền vững; câu (5) bồi dưỡng cảm thụ nghệ thuật qua trải nghiệm di sản thực tế. 2. Áp dụng TTHCM: Minh họa rõ chiến lược trồng người phát triển hài hòa đức, trí, thể, mỹ. 3. Loại nhiễu: A, B, D đều là quan điểm đúng về con người trong TTHCM nhưng lệch trục bồi dưỡng thế hệ trẻ toàn diện.

**`POLI202-CL68-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 3, 5]` | Tỷ lệ dài: `1.25` (`12/15/14/14` tiếng)
> Kết hợp bài toán toàn cầu ở câu (3) với sinh hoạt di sản Đất Tổ ở câu (5) nhằm bảo đảm yêu cầu gì?
- ✅ **A.** Gắn tri thức công nghệ hiện đại với bản sắc dân tộc *(12 tiếng)*
- **B.** Ưu tiên giới thiệu sản phẩm thương mại hơn giáo dục năng lực tư duy *(15 tiếng)*
- **C.** Phân tách sân chơi công nghệ khỏi hoạt động giao lưu văn hóa riêng *(14 tiếng)*
- **D.** Hòa tan nét riêng địa phương vào xu hướng công nghiệp hóa toàn cầu *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Cuộc thi nối tới mục tiêu bền vững toàn cầu (3) đồng thời mở trải nghiệm Hát Xoan, cồng chiêng, ẩm thực Phú Thọ (5). 2. Áp dụng TTHCM: Thể hiện quan hệ biện chứng giữa tính khoa học, hội nhập nhân loại và giữ tính dân tộc. 3. Loại nhiễu: B sai tinh thần lập trình để tư duy ở câu (1); C ngược cấu trúc song hành; D đánh mất bản sắc.

**`POLI202-CL68-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong3`, `sub: chu-nghia-xa-hoi`, `evidenceClauses: [1, 2, 3]` | Tỷ lệ dài: `1.44` (`9/12/13/11` tiếng)
> Nhìn câu (1) và câu (2) qua nguyên lý học đi đôi với hành, mô hình này khắc phục hạn chế nào?
- **A.** Giảm giờ học thuật toán, tăng diễn di sản *(9 tiếng)*
- ✅ **B.** Khắc phục lắp ráp theo lệnh sẵn, thiếu tư duy quyết định *(12 tiếng)*
- **C.** Tách kỹ thuật khỏi bài toán đô thị và biến đổi khí hậu *(13 tiếng)*
- **D.** Thu gọn thực tiễn vào ghi nhớ lý thuyết sách vở *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nêu bước chuyển từ chỉ lắp ráp, điều khiển theo lệnh sẵn sang vận dụng cảm biến, thuật toán ra quyết định và IoT. 2. Áp dụng TTHCM: Phát triển sáng tạo nguyên lý học đi đôi với hành, chống học vẹt, rèn năng lực tự chủ kỹ thuật. 3. Loại nhiễu: A, C, D đi ngược hướng đổi mới tư duy và gắn kết thực tiễn ở câu (1)–(3).

**`POLI202-CL68-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.20` (`10/12/12/12` tiếng)
> Nhân rộng mô hình từ câu (1)–(5) cho trường phổ thông, hướng nào phù hợp nhất tinh thần Hồ Chí Minh?
- **A.** Đầu tư riêng phòng máy, bỏ trải nghiệm di sản *(10 tiếng)*
- **B.** Tách mục tiêu phát triển bền vững khỏi thực hành kỹ thuật *(12 tiếng)*
- **C.** Lấy lập trình thương mại làm thước đo duy nhất nhân cách *(12 tiếng)*
- ✅ **D.** Rèn tư duy số gắn bền vững và trải nghiệm quê hương *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Mô hình kết nối tư duy công nghệ AI/IoT (1–2), mục tiêu bền vững LHQ (3) với lễ hội KHCN, OCOP và trải nghiệm di sản (4–5). 2. Áp dụng TTHCM: Đào tạo con người mới vừa làm chủ khoa học hiện đại vừa giàu bản sắc, yêu quê hương. 3. Loại nhiễu: A và C phiến diện coi nhẹ văn hóa, nhân cách; B cắt rời phát triển bền vững khỏi thực hành.

### POLI202-CL69 — Gắn kết di sản điện ảnh cách mạng với không gian giáo dục học đường [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Nhân Dân (nhandan.vn, 16/10/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong2`
- **URL:** https://nhandan.vn/buoc-dot-pha-cua-vien-phim-viet-nam-trong-thuc-hien-nghi-quyet-80-nqtw-cua-bo-chinh-tri-ve-phat-trien-van-hoa-post995899.html

**`POLI202-CL69-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.30` (`13/11/10/12` tiếng)
> Mục tiêu đưa tác phẩm lưu trữ vào trường học ở câu (3)–(4) bám sát chức năng nào của văn nghệ theo Bác?
- ✅ **A.** Mặt trận tư tưởng, bồi đắp nhân cách, bản sắc thế hệ trẻ *(13 tiếng)*
- **B.** Tính khoa học qua cải cách tập tục cũ nông thôn *(11 tiếng)*
- **C.** Giữ sự trong sáng của ngôn ngữ dân tộc mình *(10 tiếng)*
- **D.** Tiếp biến chọn lọc điện ảnh thương mại thế giới bên ngoài *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3)–(4) gắn đưa di sản điện ảnh cách mạng vào học đường với nhiệm vụ bồi đắp nhân cách và bản sắc thế hệ tương lai. 2. Áp dụng TTHCM: Khớp trực tiếp chức năng giáo dục tư tưởng, tình cảm, nhân cách — văn nghệ là một mặt trận. 3. Loại nhiễu: B, C, D là các luận điểm đúng của Chương VI nhưng lệch mục đích giáo dục di sản ở câu (3)–(4).

**`POLI202-CL69-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [3, 4]` | Tỷ lệ dài: `1.33` (`9/11/12/11` tiếng)
> Việc câu (3) đặt độ phủ toàn hệ thống giáo dục cùng tính thường xuyên, hiệu quả thể hiện cặp quan hệ nào?
- **A.** Bảo đảm tự do tín ngưỡng gắn an ninh *(9 tiếng)*
- ✅ **B.** Độ rộng đại chúng gắn chiều sâu giáo dục nhân cách *(11 tiếng)*
- **C.** Công nghiệp nặng gắn mở rộng hợp tác thương mại biển lớn *(12 tiếng)*
- **D.** Tập trung dân chủ liền kỷ luật tự phê bình Đảng *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (3) hướng tới 100% học sinh, sinh viên tiếp cận hiệu quả, thường xuyên các hoạt động nghệ thuật, di sản để bồi đắp nhân cách, bản sắc. 2. Áp dụng TTHCM: Kết hợp chặt tính đại chúng (diện rộng) với chiều sâu giáo dục con người toàn diện. 3. Loại nhiễu: A, C, D thuộc các trục Chương V, III, IV nên lệch nội dung văn hóa học đường.

**`POLI202-CL69-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.30` (`13/10/13/11` tiếng)
> Xem xét bốn câu (1)–(4), nhận định nào mô tả sai bước đổi mới phương thức của Viện Phim Việt Nam?
- **A.** Đưa kho lưu trữ phim cách mạng thành nguồn giáo dục học đường *(13 tiếng)*
- **B.** Phát triển chương trình lâu dài thay buổi chiếu lẻ *(10 tiếng)*
- **C.** Chủ động tiếp cận trực tiếp nhóm khán giả học sinh phổ thông *(13 tiếng)*
- ✅ **D.** Chiếu theo mùa, ưu tiên riêng học sinh khối xã hội *(11 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (2) nêu chương trình lâu dài; câu (3) nêu mục tiêu hướng tới 100% học sinh, sinh viên tiếp cận thường xuyên; câu (4) gọi là phương thức mới. 2. Áp dụng TTHCM: Phục vụ đại chúng không phân biệt khối ngành. 3. Loại nhiễu: Các phương án A, B, C đều đúng với nội dung bài báo nên bị loại; D là đáp án vì bó hẹp sai thành theo mùa và chọn lọc khối ngành.

**`POLI202-CL69-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: con-nguoi`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.36` (`14/13/11/15` tiếng)
> Căn cứ định hướng câu (2)–(4), cách triển khai nào giúp di sản điện ảnh thấm sâu bền vững vào nhà trường?
- **A.** Thay phần lớn tiết lịch sử chính khóa bằng buổi chiếu phim lưu trữ *(14 tiếng)*
- **B.** Giữ phim cách mạng tại viện lưu trữ dành riêng giới nghiên cứu *(13 tiếng)*
- ✅ **C.** Phối hợp chiếu, thảo luận thường xuyên cho mọi ngành học *(11 tiếng)*
- **D.** Ưu tiên chiếu phim giải trí ăn khách, lùi giáo dục di sản cách mạng *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Từ buổi chiếu mở đầu (1), bài báo hướng tới chương trình dài hạn (2) để 100% người học tiếp cận hiệu quả, thường xuyên (3) trong không gian học đường (4). 2. Áp dụng TTHCM: Phát huy nghệ thuật cách mạng vừa hấp dẫn đại chúng vừa sâu sắc giáo dục nhân cách. 3. Loại nhiễu: A cực đoan thay thế môn học; B trái tính đại chúng; D đánh mất trọng tâm di sản cách mạng.

### POLI202-CL70 — Văn hóa soi đường chuyển hóa thành hành động đẹp và cảm thức đồng bào [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 24/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong5`
- **URL:** https://baochinhphu.vn/chuong-trinh-nghe-thuat-dac-biet-muon-sac-viet-nam-van-hoa-soi-duong-non-song-hoa-nhip-102261124222234395.htm

**`POLI202-CL70-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1]` | Tỷ lệ dài: `1.18` (`13/11/13/12` tiếng)
> Điều kiện để văn hóa thực sự tỏa sáng ở câu (1) khớp trực tiếp với luận điểm nào trong Chương VI?
- **A.** Tính khoa học qua đấu tranh xóa bỏ các hủ tục lạc hậu *(13 tiếng)*
- ✅ **B.** Văn hóa gắn thực hành đạo đức, yêu thương, trách nhiệm *(11 tiếng)*
- **C.** Kiểm tra kỷ luật chặt chẽ trong sinh hoạt của tổ chức Đảng *(13 tiếng)*
- **D.** Khuyến khích sáng kiến nâng năng suất lao động trong nhà máy *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu văn hóa tỏa sáng khi chuyển thành việc làm tốt, ứng xử đẹp, tình yêu thương và trách nhiệm cộng đồng. 2. Áp dụng TTHCM: Khớp quan điểm văn hóa gắn đạo đức thực hành, thương yêu con người và phụng sự cộng đồng. 3. Loại nhiễu: A lệch tính khoa học; C thuộc nguyên tắc Đảng (Ch. IV); D lệch thi đua kinh tế sản xuất.

**`POLI202-CL70-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/13/14/13` tiếng)
> Vì sao chương trình đặt biểu tượng nguồn cội ở câu (3)–(4) trước các phần vươn ra năm châu ở câu (5)?
- ✅ **A.** Khơi đại đoàn kết cội nguồn để tự tin lan tỏa bản sắc *(13 tiếng)*
- **B.** Hoài niệm quá khứ tách biệt khỏi yêu cầu hội nhập đương đại *(13 tiếng)*
- **C.** Đặt phát triển kinh tế cao hơn ký ức lịch sử chung dân tộc *(14 tiếng)*
- **D.** Giảm vai trò di sản nhằm hòa theo chuẩn thẩm mỹ đồng nhất *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Khai từ gợi bọc trăm trứng, trống đồng, hai chữ đồng bào (3–4), làm bệ đỡ dẫn qua văn hóa soi đường, di sản và bản sắc vươn xa (5). 2. Áp dụng TTHCM: Kết hợp cội nguồn đại đoàn kết dân tộc (Chương V) với tự tin giữ bản sắc hội nhập (Chương VI). 3. Loại nhiễu: B ngắt mạch bố cục; C và D trái trực tiếp với tinh thần tự hào bản sắc ở câu (5).

**`POLI202-CL70-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.08` (`13/13/13/12` tiếng)
> Chiếu toàn đoạn (1)–(5) qua lăng kính Hồ Chí Minh, cách hiểu nào làm biến dạng thông điệp hội nhập văn hóa?
- **A.** Huyền tích dân tộc tạo điểm tựa gắn kết tình cảm cộng đồng *(13 tiếng)*
- **B.** Nghệ thuật sân khấu cụ thể hóa tinh thần văn hóa soi đường *(13 tiếng)*
- **C.** Giá trị tinh thần phải biểu hiện bằng hành động đẹp đời thường *(13 tiếng)*
- ✅ **D.** Lược bỏ gốc đồng bào để hòa tan chuẩn thẩm mỹ chung *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đêm diễn lấy gốc đồng bào ở điểm mở đầu (4) dẫn tới bản sắc vươn xa (5) và chốt bằng hành động đẹp cộng đồng (1). 2. Áp dụng TTHCM: Hội nhập là hòa nhập chứ không hòa tan, giữ gốc dân tộc làm sức mạnh tỏa sáng. 3. Loại nhiễu: Các phương án A, B, C đều đúng với nội dung bài báo nên bị loại; D là đáp án vì đánh tráo hội nhập thành hòa tan.

**`POLI202-CL70-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 3, 4, 5]` | Tỷ lệ dài: `1.44` (`9/11/12/13` tiếng)
> Từ mạch ý câu (1)–(5), hướng hành động nào thiết thực nhất với giới trẻ khi tiếp nối di sản dân tộc?
- **A.** Chú trọng sân khấu lớn, xem nhẹ ứng xử *(9 tiếng)*
- **B.** Giữ di sản tĩnh, tránh diễn đạt ngôn ngữ hiện đại *(11 tiếng)*
- ✅ **C.** Biến tự hào cội nguồn thành hành động nhân ái, bản sắc *(12 tiếng)*
- **D.** Đặt thị hiếu bên ngoài lên trước tìm hiểu lịch sử cội nguồn *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Thông điệp nối liền nguồn cội đồng bào (3–4), sáng tạo nghệ thuật đưa bản sắc vươn xa (5) và ứng xử đẹp, trách nhiệm cộng đồng (1). 2. Áp dụng TTHCM: Vận dụng đúng nguyên lý nói đi đôi với làm, thống nhất yêu nước – nhân ái – hội nhập. 3. Loại nhiễu: A tách thước đo thực tiễn ở câu (1); B bảo thủ; D đảo ngược trình tự cội nguồn – hội nhập.

### POLI202-CL71 — Bồi đắp chân, thiện, mỹ làm sức đề kháng và giữ bản sắc thời đại AI [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 24/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong1`
- **URL:** https://baochinhphu.vn/dien-van-ky-niem-80-nam-hoi-nghi-van-hoa-toan-quoc-lan-thu-nhat-102261124123938975.htm

**`POLI202-CL71-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2]` | Tỷ lệ dài: `1.18` (`13/11/13/13` tiếng)
> Phương châm ở câu (1) cùng cách nhìn về bồi đắp cái đẹp ở câu (2) vận dụng trực tiếp nguyên tắc nào?
- **A.** Đề cao nêu gương cá nhân trong sinh hoạt cơ sở hằng ngày *(13 tiếng)*
- ✅ **B.** Xây đi đôi chống, lấy cái đẹp đẩy lùi cái xấu *(11 tiếng)*
- **C.** Phân công Đảng lãnh đạo và Nhà nước quản lý nền văn hóa *(13 tiếng)*
- **D.** Giữ nguyên trạng di sản vật thể qua nhiều thế hệ nối tiếp *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1) nêu lấy xây là chính, chống là cấp bách; câu (2) chỉ rõ bồi đắp chân, thiện, mỹ tạo sức đề kháng trước cái xấu, cái ác và xuyên tạc. 2. Áp dụng TTHCM: Khớp trực tiếp nguyên tắc xây đi đôi với chống trong Chương VI. 3. Loại nhiễu: A, C, D đều có thật trong giáo trình nhưng không giải thích trực tiếp cặp xây – chống ở câu (1)–(2).

**`POLI202-CL71-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [2, 4, 5]` | Tỷ lệ dài: `1.25` (`12/15/13/14` tiếng)
> Đối chiếu câu (2) với biến đổi công nghệ nêu ở câu (4)–(5), bài viết chỉ ra quy luật nào trong kỷ nguyên mới?
- ✅ **A.** Thích ứng công nghệ gắn giữ bản sắc làm sức đề kháng *(12 tiếng)*
- **B.** Trí tuệ nhân tạo làm giảm dần vai trò câu hỏi giá trị dân tộc *(15 tiếng)*
- **C.** Cần ngưng ứng dụng không gian số để giữ nguyên thẩm mỹ cũ *(13 tiếng)*
- **D.** Bồi đắp cái đẹp chỉ là bước đệm tạm chờ kiểm duyệt kỹ thuật *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) ghi nhận AI và không gian số đổi mới cách học, lao động, cảm nhận cái đẹp; câu (5) nhấn mạnh vì thế bản sắc càng hệ trọng; câu (2) khẳng định cái đẹp là sức đề kháng. 2. Áp dụng TTHCM: Hội nhập khoa học hiện đại nhưng kiên định nền tảng tinh thần dân tộc. 3. Loại nhiễu: B đảo ngược câu (5); C bảo thủ cực đoan; D đảo ngược vị trí cơ bản lâu dài ở câu (2).

**`POLI202-CL71-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.40` (`10/11/12/14` tiếng)
> Đặt tầm nhìn ở câu (3)–(5) qua tư tưởng Bác, điểm phát triển nổi bật trước thách thức AI là gì?
- **A.** Chuyển chống xuyên tạc thành kỹ thuật ngoài thẩm mỹ *(10 tiếng)*
- **B.** Đẩy chống thành dài hạn, coi bồi đắp là tình thế *(11 tiếng)*
- ✅ **C.** Định vị chân, thiện, mỹ là đề kháng trên không gian số *(12 tiếng)*
- **D.** Coi không gian số chỉ gây rủi ro, ít cơ hội học tập mới *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Đoạn trích nâng cái đẹp được nuôi dưỡng thành sức đề kháng mạnh nhất trước cái xấu, xuyên tạc (2) giữa biến chuyển AI, không gian số (4) và tầm nhìn hai mốc 100 năm (3). 2. Áp dụng TTHCM: Kế thừa nguyên tắc lấy xây chống suy thoái và vận dụng vào không gian số. 3. Loại nhiễu: A tách rời kỹ thuật – thẩm mỹ; B đảo thứ tự xây – chống; D phiến diện phủ nhận biến đổi tích cực ở câu (4).

**`POLI202-CL71-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong6`, `sub: van-hoa`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.20` (`10/12/12/12` tiếng)
> Tổng hợp cả năm câu (1)–(5), phương châm nào giữ vững bản lĩnh văn hóa trước biến động công nghệ nhanh?
- **A.** Tập trung chặn lọc tin xấu, bỏ sáng tạo đẹp *(10 tiếng)*
- **B.** Chạy theo xu hướng AI toàn cầu, thiếu soi chiếu bản sắc *(12 tiếng)*
- **C.** Trì hoãn giáo dục tinh thần đến khi đạt mốc kinh tế *(12 tiếng)*
- ✅ **D.** Nuôi dưỡng chân, thiện, mỹ gắn phản bác kịp thời xuyên tạc *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Gắn kết phương châm xây chính – chống cấp bách (1), bồi đắp chân, thiện, mỹ làm sức đề kháng (2) trả lời câu hỏi bản sắc thời AI (4–5) hướng mốc 100 năm (3). 2. Áp dụng TTHCM: Đúng biện chứng giữa xây và chống, lấy nội lực văn hóa làm lá chắn bền vững. 3. Loại nhiễu: A thiên lệch chống quên xây; B đánh mất bản sắc; C tách văn hóa khỏi tầm nhìn chiến lược.

### POLI202-CL72 — Phát huy giá trị văn hóa, đạo đức và đoàn kết của Phật giáo Việt Nam [SỬA CÂU HỎI CON]
- **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn, 06/11/2026) | **Chương chính:** `chuong6` | **Liên chương:** `chuong6, chuong5`
- **URL:** https://baochinhphu.vn/pho-thu-tuong-thuong-truc-pham-gia-tuc-phat-huy-cac-gia-tri-van-hoa-dao-duc-va-nguon-luc-cua-ton-giao-trong-phat-trien-dat-nuoc-102261106123504402.htm

**`POLI202-CL72-Q1`** — *Q1 · Thông hiểu (Định danh/Ánh xạ)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [4]` | Tỷ lệ dài: `1.17` (`13/13/12/14` tiếng)
> Phương châm gắn bó dân tộc và tuân thủ pháp luật ở câu (4) vận dụng luận điểm nào trong Chương V?
- **A.** Hiệp thương dân chủ giữa các tổ chức thành viên trong Mặt trận *(13 tiếng)*
- **B.** Vị trí chiến lược quyết định của đại đoàn kết mọi thời kỳ *(13 tiếng)*
- ✅ **C.** Đoàn kết lương – giáo, tự do tín ngưỡng theo pháp luật *(12 tiếng)*
- **D.** Cơ cấu Mặt trận dân tộc thống nhất dưới sự lãnh đạo của Đảng *(14 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) nêu phương châm gắn Đạo pháp – Dân tộc – Chủ nghĩa xã hội, tinh thần lục hòa và hướng dẫn Phật sự, thế sự theo Hiến chương, pháp luật. 2. Áp dụng TTHCM: Khớp quan điểm đoàn kết đồng bào có đạo và không có đạo, tự do tín ngưỡng theo kỷ cương pháp luật. 3. Loại nhiễu: A, B, D đều đúng trong Chương V nhưng lệch trọng tâm tôn giáo – pháp luật ở câu (4).

**`POLI202-CL72-Q2`** — *Q2 · Phân tích (Lý giải/Bóc tách)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [4, 5]` | Tỷ lệ dài: `1.30` (`12/11/10/13` tiếng)
> Đặt câu (4) cạnh câu (5), đoạn trích làm sáng tỏ sự kết nối nào giữa tôn giáo và cộng đồng?
- ✅ **A.** Thượng tôn pháp luật đi đôi lan tỏa nhân ái xã hội *(12 tiếng)*
- **B.** Cạnh tranh giữa hệ phái giúp tăng uy tín xã hội *(11 tiếng)*
- **C.** Lòng hiếu kính chỉ giữ trong phạm vi nội bộ *(10 tiếng)*
- **D.** Giáo dục Phật học đứng tách khỏi văn hóa dân tộc Việt Nam *(13 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (4) bảo đảm hoạt động theo Hiến chương, pháp luật; câu (5) chú trọng văn hóa, giáo dục để lan tỏa chân, thiện, mỹ, hiếu kính, nhân ái và trách nhiệm xã hội. 2. Áp dụng TTHCM: Vận dụng tinh thần trân trọng, phát huy đạo đức nhân văn tốt đẹp của tôn giáo phục vụ cộng đồng. 3. Loại nhiễu: B trái tinh thần lục hòa; C và D đối lập mục đích lan tỏa giá trị ở câu (5).

**`POLI202-CL72-Q3`** — *Q3 · Phân tích/Vận dụng (Đối chiếu/Lệch chuẩn)* | `topic: chuong6`, `sub: dao-duc`, `evidenceClauses: [1, 2, 3, 4]` | Tỷ lệ dài: `1.15` (`14/13/14/15` tiếng)
> Qua câu (1)–(4), cách hiểu nào sai lệch bản chất việc thống nhất các hệ phái trong ngôi nhà chung?
- **A.** Mốc năm 1981 đáp ứng nguyện vọng hòa hợp của tăng ni, Phật tử *(14 tiếng)*
- ✅ **B.** Thống nhất buộc xóa bỏ hoàn toàn đặc thù truyền thống tu học *(13 tiếng)*
- **C.** Tinh thần lục hòa củng cố đoàn kết giữa các truyền thống tu học *(14 tiếng)*
- **D.** Uy tín Giáo hội lớn mạnh qua 45 năm gắn bó đời sống xã hội *(15 tiếng)*
- **Giải thích:** 1. Từ bài báo: Câu (1)–(2) nói về thống nhất đáp ứng nguyện vọng hòa hợp; câu (4) nhấn mạnh đoàn kết giữa các hệ phái, các truyền thống tu học. 2. Áp dụng TTHCM: Phù hợp nguyên tắc đoàn kết thống nhất trong đa dạng, tôn trọng nét riêng chính đáng. 3. Loại nhiễu: Các phương án A, C, D đều đúng với nội dung bài báo nên bị loại; B là đáp án vì đánh tráo thống nhất thành đồng nhất hóa cưỡng bức.

**`POLI202-CL72-Q4`** — *Q4 · Vận dụng cao (Đánh giá/Giải quyết vấn đề)* | `topic: chuong5`, `sub: dai-doan-ket-dt`, `evidenceClauses: [1, 2, 3, 4, 5]` | Tỷ lệ dài: `1.27` (`11/13/14/12` tiếng)
> Từ thực tiễn 45 năm nêu ở câu (1)–(5), hướng phát huy nguồn lực tôn giáo nào đúng nhất tư tưởng Bác?
- **A.** Đặt nội quy lên trên pháp luật để giữ độc lập *(11 tiếng)*
- **B.** Thu hẹp đào tạo, hoằng pháp, hạn chế gắn đời sống xã hội *(13 tiếng)*
- **C.** Chỉ huy động nguồn vật chất, bỏ qua giá trị văn hóa, đạo đức *(14 tiếng)*
- ✅ **D.** Đoàn kết thượng tôn pháp luật, lan tỏa nhân ái vì dân *(12 tiếng)*
- **Giải thích:** 1. Từ bài báo: Mạch câu (1)–(5) hội tụ ở thống nhất hòa hợp (1–2), uy tín sau 45 năm (3), đồng hành dân tộc theo Hiến chương – pháp luật (4) và lan tỏa chân, thiện, mỹ, nhân ái (5). 2. Áp dụng TTHCM: Phát huy cả sức mạnh đoàn kết lẫn giá trị đạo đức tốt đẹp của đồng bào tôn giáo. 3. Loại nhiễu: A trái nguyên tắc tuân thủ pháp luật ở câu (4); B và C đánh mất chiều sâu văn hóa – đạo đức ở câu (5).

---

## 4. Danh sách `[CẦN CUNG CẤP BÀI BÁO THẬT]` & Quyết định cần duyệt trước Giai đoạn 2

### 4.1. Chùm cần thay ngữ liệu (`POLI202-CL62`)
- **ID:** `POLI202-CL62` (`chuong6` — Đạo đức cách mạng)
- **Lý do không đạt:** Trùng **86,5%** (cùng 6 câu trích nguyên văn từ cùng phát biểu ngày 24/11/2026) với `POLI202-CL61`.
- **Phương án đề xuất sẵn (khuyến nghị):** Thay bằng trích đoạn **Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị** (*đã soạn sẵn đầy đủ ngữ liệu & 4 câu Khóa kép ở Mục 3 phía trên*). Cần người dùng duyệt bản soát lỗi OCR và bổ sung URL bài đăng chính thức nếu muốn hiển thị nút *"Xem nguồn gốc ↗"*.
- **Nếu người dùng muốn thay bằng bài báo khác (`[CẦN CUNG CẤP BÀI BÁO THẬT]`):** Gợi ý 3 chủ đề/từ khóa phù hợp Chương VI — Đạo đức:
  1. *"chống lãng phí" "cần kiệm liêm chính" nêu gương cán bộ* trên `nhandan.vn` hoặc `baochinhphu.vn`.
  2. *"chủ nghĩa cá nhân" "chí công vô tư" "xây và chống"* trên `tapchicongsan.org.vn` hoặc `qdnd.vn`.
  3. *"đạo đức công vụ" "dám nghĩ dám làm" "tự soi tự sửa"* trên `baochinhphu.vn` hoặc `dangcongsan.vn`.

### 4.2. Các điểm cần người dùng xác nhận trước khi thực thi Giai đoạn 2
1. **Duyệt bộ 53 chùm (212 câu) viết lại** theo chuẩn Khóa kép, 6–16 tiếng/phương án, tỷ lệ đáp án đúng dài nhất **23.1%**.
2. **Xác nhận giữ nguyên 4 chùm trích nguyên văn Nghị quyết/Quy định của Đảng đăng trên cổng thông tin chính thống** (`CL01` NQ ĐH XIII, `CL03` NQ 57-NQ/TW, `CL04` NQ 68-NQ/TW, `CL11` QĐ 144-QĐ/TW) làm chuẩn tham chiếu chính thức.
3. **Duyệt sửa sạch 6 sạn trích đoạn** (`CL15`: xóa `[vi]`; `CL25`: xóa `7 .`; `CL21`, `CL23`, `CL31`, `CL64`: cân đối lại dấu ngoặc kép `"`).
4. **Duyệt phương án thay `POLI202-CL62`** bằng Chỉ thị 07-CT/TW (13/07/2026) hay cung cấp bài báo chính thống khác.
5. **Phạm vi chương:** Hiện `allowedClusterTopics` trong `src/data/subjects.js` chỉ bốc chùm thuộc 4 chương trọng tâm (`chuong1`, `chuong2`, `chuong3`, `chuong6`). Xin xác nhận giữ nguyên cấu hình này hay bổ sung thêm chùm độc lập cho Chương IV & Chương V (nếu bổ sung, gợi ý chủ đề: *kiểm soát quyền lực & phòng chống tham nhũng theo NQ TW* cho Chương IV; *đại đoàn kết toàn dân tộc qua Mặt trận Tổ quốc & đối ngoại cây tre* cho Chương V).

# CHANGELOG CẬP NHẬT NGÂN HÀNG CÂU HỎI CHÙM `POLI202` (GIAI ĐOẠN 2)

- **Ngày thực hiện:** `2026-12-31`
- **Phạm vi tác động:** Chỉ **7 file câu hỏi chùm** (`data/tthcm/chum_ngu_lieu*.js`, 53 chùm × 4 câu = **212 câu con** thuộc 4 chương trọng tâm `chuong1`, `chuong2`, `chuong3`, `chuong6`).
- **Không viết chùm mới cho Chương IV, V** theo đúng yêu cầu (giữ nguyên `allowedClusterTopics: ["chuong1", "chuong2", "chuong3", "chuong6"]`).
- **Không chỉnh sửa** bất kỳ file câu hỏi đơn nào (`chuong1.js`–`chuong6.js`, 638 câu) hay mã nguồn giao diện/script (`src/`, `scripts/`).

---

## 1. Sao lưu trước khi cập nhật (`.backup.20261231`)

Toàn bộ 7 file chùm gốc đã được sao lưu trước khi ghi đè:
1. `data/tthcm/chum_ngu_lieu.js.backup.20261231` (7 chùm)
2. `data/tthcm/chum_ngu_lieu_mo_rong_1.js.backup.20261231` (10 chùm)
3. `data/tthcm/chum_ngu_lieu_mo_rong_2.js.backup.20261231` (10 chùm)
4. `data/tthcm/chum_ngu_lieu_mo_rong_3.js.backup.20261231` (10 chùm)
5. `data/tthcm/chum_ngu_lieu_mo_rong_4.js.backup.20261231` (4 chùm)
6. `data/tthcm/chum_ngu_lieu_mo_rong_5.js.backup.20261231` (2 chùm)
7. `data/tthcm/chum_ngu_lieu_mo_rong_6.js.backup.20261231` (10 chùm)

---

## 2. Xác minh toàn vẹn 638 câu hỏi đơn (`chuong1.js`–`chuong6.js`)

Đối chiếu **SHA-256 checksum** và số câu trước và sau Giai đoạn 2:

| File | Số câu | SHA-256 (trước = sau) | Trạng thái |
| :--- | :---: | :--- | :---: |
| `data/tthcm/chuong1.js` | 94 | `c6151b18a05ac23a337c805b335d932ed14041ad415f00a37df57f3c0322d5c4` | Khớp 100% |
| `data/tthcm/chuong2.js` | 133 | `7685d27b8a3bfa7bf92ebaa1d1cb0f7645d9f3baca232f2b9ebdf9cc4da107bd` | Khớp 100% |
| `data/tthcm/chuong3.js` | 134 | `fe069c5f55539686513e0bebce8dd1cf0d57bf4a1c2cb67a68ec25a4f3e2c7dd` | Khớp 100% |
| `data/tthcm/chuong4.js` | 65 | `942b6ea3ebc67b159ce37e1f525e3c96f244db1cd15bef2d60ba54d69c84db26` | Khớp 100% |
| `data/tthcm/chuong5.js` | 60 | `2fb242c736b7a868eb6e2f2d5830909ddc93464476469bfc2f63163e5fe45b60` | Khớp 100% |
| `data/tthcm/chuong6.js` | 152 | `9739dbce273fae6209a8ee0e88ba69688d468f202448997f5483f0a303e6bdde` | Khớp 100% |
| **Tổng** | **638** | — | **Nguyên vẹn** |

---

## 3. Tổng hợp các thay đổi trên 53 chùm (212 câu con)

### 3.1. Giữ nguyên `id` và cấu trúc phân bổ
- Tổng cộng: **53 chùm** (`chuong1`: 11, `chuong2`: 11, `chuong3`: 17, `chuong6`: 14), **212 câu con**.
- Giữ nguyên 4 chùm trích nguyên văn Nghị quyết/Quy định của Đảng đăng trên cổng thông tin chính thống (`POLI202-CL01`, `CL03`, `CL04`, `CL11`).

### 3.2. Dọn sạch 6 sạn trích đoạn ngữ liệu
- `POLI202-CL15`: Xóa ký hiệu chú thích thừa `[vi]` cuối câu `(4)`.
- `POLI202-CL21`: Bổ sung dấu mở ngoặc kép `"` đầu câu `(1)`.
- `POLI202-CL23`: Bổ sung dấu đóng ngoặc kép `"` cuối câu `(4)`.
- `POLI202-CL25`: Xóa số chú thích thừa `7 ` cuối câu `(4)`.
- `POLI202-CL31`: Xóa dấu ngoặc kép `"` dư ở câu `(1)` (`Quốc tế III"`) và bổ sung dấu đóng `"` cuối câu `(5)`.
- `POLI202-CL64`: Bổ sung dấu mở `"` đầu câu `(1)`, xóa dấu `"` dư cuối câu `(4)` và bổ sung dấu đóng `"` cuối câu `(5)`.

### 3.3. Thay thế ngữ liệu trùng lặp `POLI202-CL62` (`chum_ngu_lieu_mo_rong_5.js`)
- Ngữ liệu cũ trùng **86,5%** với `POLI202-CL61`.
- Đã thay bằng trích đoạn nguyên văn (đã soát lỗi OCR) từ **Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị** (*"Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới"*).
- **Nguồn chính thống đã xác minh:** Báo Điện tử Chính phủ (`baochinhphu.vn`, đăng `17/07/2026`) — `https://baochinhphu.vn/chi-thi-07-ct-tw-day-manh-hoc-tap-thuc-hanh-tu-tuong-dao-duc-phuong-phap-phong-cach-ho-chi-minh-trong-giai-doan-phat-trien-moi-102260717102802319.htm`.
- Kèm 4 câu hỏi Khóa kép mới bám sát mệnh đề `(1)`–`(5)` của Chỉ thị.

### 3.4. Sửa lỗi học thuật & Nâng chuẩn 212 câu hỏi con
- **Sửa lỗi đáp án gốc `POLI202-CL13-Q1`:** Chuyển từ `answer: 1` (*Đối tượng nghiên cứu* — sai) sang `answer: 0` (*Ý nghĩa học tập môn học* — đúng theo Chương I).
- **Sửa lỗi `topic/sub` ở `POLI202-CL62-Q3`:** Chuyển `topic: "chuong4"` → `topic: "chuong6"` cho khớp với `sub: "dao-duc"`.
- **Chuẩn hóa 212/212 câu theo cơ chế "Khóa kép" (A/B/C):** Bỏ hoàn toàn cách chép nguyên văn câu chốt vào câu dẫn; loại bỏ nhiễu đối lập trắng trợn; áp dụng nhiễu 2 chiều (*đúng báo – lệch TTHCM*, *đúng TTHCM – lệch báo*, *khái niệm cận kề*); bỏ tiền tố lặp `"Thống nhất giữa..."` ở câu Q2.
- **Kỷ luật độ dài "Khó ≠ Dài":** Rút gọn toàn bộ 848 phương án từ trung bình **27,8 tiếng** xuống **13,05 tiếng** (min **9**, max **16** tiếng).
- **Loại bỏ tuyệt đối hóa & từ cấm:** Đã xử lý `POLI202-CL30-Q1` (`"tất cả"`) và 34 phương án nhiễu chứa từ tuyệt đối hóa trong `PROHIBITED_EXTREME_PHRASES` (bao gồm các cụm dễ gây nhầm regex như `"chỉ số"`, `"chỉ tiêu"`, `"chỉ huy"`, `"chỉ đạo"`).
- **Chuẩn hóa giải thích 3 ý an toàn khi đảo đáp án:** Toàn bộ 212 lời giải theo cấu trúc `1. Từ bài báo: ... 2. Áp dụng TTHCM: ... 3. Loại nhiễu: ...` (mọi câu đều dẫn số mệnh đề `(k)`, độ dài ≥ 180 ký tự); đã loại sạch **81** chỗ tham chiếu chữ cái `A/B/C/D` (46 chỗ có cụm `"phương án A/B/C/D"` + 35 chỗ chữ cái trần `"A, B"`, `"C và D"`...).

---

## 4. Kết quả kiểm chuẩn tự động sau cập nhật

### 4.1. Script Python (`verify_poli202_clusters.py`) — **PASS (exit code 0, 0 lỗi)**
| Chỉ tiêu kiểm tra | Kết quả | Ngưỡng yêu cầu |
| :--- | :---: | :---: |
| Số chùm / Tổng câu con | `53` chùm / `212` câu | Đúng 4 câu/chùm |
| Đủ metadata nguồn & URL duy nhất | `53/53` | 100% |
| Cặp ngữ liệu trùng lặp (Jaccard 3-gram > 0,35) | `0` | 0 |
| Sạn dấu ngoặc kép / ký tự chú thích (`[vi]`, `7 .`) | `0` | 0 |
| Số tiếng mỗi phương án (min – TB – max) | `9 – 13,05 – 16` | 6–16 tiếng |
| Số câu có tỷ lệ `max / min > 1,5` hoặc `> 1,6` | `0` (`max = 1,50`) | 0 cảnh báo `> 1,6` |
| Tỷ lệ đáp án đúng dài nhất (gồm đồng hạng) | **`52/212 (24,5%)`** *(strict: `6,6%`)* | ≤ 35% |
| Phân bố chỉ số đáp án `[0, 1, 2, 3]` | **`[53, 53, 53, 53]`** | Cân đối |
| Cụm từ cấm khi đảo phương án (`tất cả`, `cả A và B`...) | `0` | 0 |
| Tham chiếu chữ cái `A/B/C/D` trong giải thích | `0` | 0 |
| Toàn vẹn checksum 6 file câu đơn (638 câu) | **Khớp 100%** | 100% |

### 4.2. Script kiểm định dự án (`node scripts/audit-tthcm.js`)
- **Tổng ngân hàng:** `850` câu (`638` câu đơn + `53` chùm × 4 = `212` câu chùm).
- **Quality gates:** `giveawaysCount: 0`, `templateExplanationsCount: 0`, `ocrErrorsCount: 0`, `abbrevSplitCount: 0`, `clusterExtremeWrong1Count: 0`, `clusterExtremeWrong2Count: 0`.
- **Stress-test sinh đề thi thử `POLI202`:** **`50/50` đề PASS** (`uniqueClustersSampled: 45`, `nonFocusClusterLeaked: 0`, `nonFocusViolations: 0`, `ch45VdLeaked: 0`).
- **Lỗi phi độ dài (cấu trúc, `id`, `topic/sub`, URL, giải thích, extreme words, Classic Script, zero-`innerHTML`):** **`0` lỗi**.
- **Ghi chú về 2 ngưỡng ký tự cũ trong `scripts/audit-tthcm.js`:** Script cũ của repo vẫn đặt ràng buộc dành cho câu hỏi dài cũ (`os.length < 55` ký tự và `char ratio > 1,25`). Khi áp dụng chuẩn mới **6–16 tiếng/phương án** (*"Khó ≠ Dài"*), có `236` phương án dưới `55` ký tự và `70` câu có tỷ lệ ký tự `> 1,25` (nhưng **100%** đạt chuẩn **9–16 tiếng** và tỷ lệ số tiếng `max/min ≤ 1,50`). Hai ngưỡng này trong `scripts/audit-tthcm.js` chưa được sửa vì nằm ngoài phạm vi chỉ định (`data/tthcm/chum_ngu_lieu*.js`).

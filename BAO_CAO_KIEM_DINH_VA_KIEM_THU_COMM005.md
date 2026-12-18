# BÁO CÁO KIỂM ĐỊNH VÀ KIỂM THỬ NGÂN HÀNG CÂU HỎI COMM005 (BẢN MỞ RỘNG 300 MCQ – 60 NHÓM ĐÚNG/SAI)

**Học phần:** Đánh giá trong giáo dục (`COMM005`, mã môn hệ thống `dggd`)

**Tài liệu nguồn chuẩn:** *Giáo trình Đánh giá trong giáo dục* (ĐHSP Hà Nội – `DGDG.pdf`), Chương trình GDPT 2018, Thông tư 27/2020/TT-BGDĐT, Thông tư 22/2021/TT-BGDĐT và Công văn 7991/BGDĐT-GDTrH (17/12/2024).

**Kết quả kiểm định tự động:** `0` lỗi, `0` cảnh báo (COMM005); `0` lỗi, `0` cảnh báo hồi quy (COMM004); `16/16` kịch bản kiểm thử giao diện End-to-End trên Headless Chromium **ĐẠT**.

## 1. Thống kê quy mô ngân hàng (phân biệt bản ghi – nhóm – nhận định – đơn vị chấm điểm)

Tuân thủ nguyên tắc thống kê minh bạch, báo cáo tách bạch giữa **số bản ghi dữ liệu**, **số nhóm Đúng/Sai**, **số nhận định độc lập** và **tổng số đơn vị chấm điểm độc lập**:

| Hạng mục thống kê | Chương I | Chương II | Chương III | Toàn ngân hàng | Chỉ tiêu | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| Câu trắc nghiệm nhiều lựa chọn (MCQ) | 100 | 100 | 100 | **300** | ≥ 300 | 
| Nhóm câu hỏi Đúng/Sai (bản ghi nhóm) | 20 | 20 | 20 | **60** | ≥ 60 | 
| **Tổng số bản ghi trong dữ liệu JS** | **120** | **120** | **120** | **360** | **360** | 
| Nhận định Đúng/Sai độc lập (4 ý/nhóm) | 80 | 80 | 80 | **240** | ≥ 240 | 
| **Tổng đơn vị trả lời & chấm điểm độc lập** | **180** | **180** | **180** | **540** | **≥ 540** | 
| Chùm câu hỏi chung ngữ cảnh (Question Sets) | 1 chùm (4 câu) | 1 chùm (4 câu) | 1 chùm (4 câu) | **3 chùm (12 câu)** | Có | 

*Ghi chú cấu trúc tệp dữ liệu:* Toàn bộ 360 bản ghi giữ nguyên cơ chế nạp `window.QUIZ_DATA.dggd.push(...)` trên 4 tệp `data/dggd/chuong1.js` (100 MCQ), `data/dggd/chuong2.js` (100 MCQ), `data/dggd/chuong3.js` (100 MCQ) và `data/dggd/phan2_dung_sai.js` (60 nhóm: 42 `true_false_group` và 18 `true_false`).

## 2. Phân bố định lượng về Độ khó dự kiến, Mức độ nhận thức và Cân bằng đáp án

> **Lưu ý phương pháp luận:** Trường `difficulty` (1 – Dễ, 2 – Trung bình, 3 – Khó) là **độ khó dự kiến do chuyên gia ước lượng** khi biên soạn, hoàn toàn tách biệt với `cognitiveLevel` (*Nhận biết*, *Thông hiểu*, *Vận dụng*). Hệ thống **không** bịa đặt chỉ số độ khó thực nghiệm ($p$) hay độ phân biệt ($D$); bảng Tâm trắc học trong ứng dụng chỉ tính toán từ lượt làm bài thực tế lưu trên `localStorage`.

### 2.1. Phân bố Độ khó dự kiến (`difficulty`)

| Loại câu hỏi | Chương | Mức 1 – Dễ (25%) | Mức 2 – Trung bình (45%) | Mức 3 – Khó (30%) | Tổng | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| **MCQ** | Chương I | 25 (25%) | 45 (45%) | 30 (30%) | 100 | 
| **MCQ** | Chương II | 25 (25%) | 45 (45%) | 30 (30%) | 100 | 
| **MCQ** | Chương III | 25 (25%) | 45 (45%) | 30 (30%) | 100 | 
| **Tổng MCQ** | **3 chương** | **75 (25%)** | **135 (45%)** | **90 (30%)** | **300** | 
| **Đúng/Sai (nhóm)** | Chương I | 5 (25%) | 9 (45%) | 6 (30%) | 20 | 
| **Đúng/Sai (nhóm)** | Chương II | 5 (25%) | 9 (45%) | 6 (30%) | 20 | 
| **Đúng/Sai (nhóm)** | Chương III | 5 (25%) | 9 (45%) | 6 (30%) | 20 | 
| **Tổng nhóm Đúng/Sai** | **3 chương** | **15 (25%)** | **27 (45%)** | **18 (30%)** | **60** | 

### 2.2. Phân bố Mức độ nhận thức (`cognitiveLevel`)

| Loại câu hỏi | Chương | Nhận biết | Thông hiểu | Vận dụng | Tổng | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| **MCQ** | Chương I | 25 (25%) | 35 (35%) | 40 (40%) | 100 | 
| **MCQ** | Chương II | 25 (25%) | 35 (35%) | 40 (40%) | 100 | 
| **MCQ** | Chương III | 25 (25%) | 35 (35%) | 40 (40%) | 100 | 
| **Tổng MCQ** | **3 chương** | **75 (25%)** | **105 (35%)** | **120 (40%)** | **300** | 
| **Nhận định Đúng/Sai** | **3 chương** | **53 (22,1%)** | **97 (40,4%)** | **90 (37,5%)** | **240** | 

### 2.3. Cân bằng vị trí đáp án & Mẫu Đúng/Sai

* **MCQ (300 câu):** Phân bố đáp án `A / B / C / D` đạt cân bằng tuyệt đối **\[25, 25, 25, 25\]** ở cả Chương I, Chương II và Chương III (tổng `[75, 75, 75, 75]`, đúng 25% mỗi phương án).

* **Nhận định Đúng/Sai (240 ý):** **124 Đúng (51,67%)** và **116 Sai (48,33%)**, phân bố trên **13 mẫu kết hợp Đúng/Sai** khác nhau, không có nhóm nào toàn Đúng (`TTTT`) hay toàn Sai (`FFFF`).

* **Tỉ lệ độ dài phương án MCQ:** 300/300 câu có tỉ lệ độ dài đáp án đúng / trung bình 3 phương án nhiễu nằm trong ngưỡng an toàn `[0,65 – 1,40]`, không chứa phương án "Tất cả đều đúng" và không có từ tuyệt đối hóa lộ nhiễu.

## 3. Đa dạng hóa dạng câu hỏi, Câu hỏi chùm và Độ phủ kiến thức

### 3.1. Ba chùm câu hỏi chung ngữ cảnh (`questionSetId`, mỗi chùm 4 câu MCQ độc lập)

Mỗi chùm dùng chung một bảng số liệu/hồ sơ thực tế, các câu hỏi độc lập hoàn toàn (không móc xích đáp án câu trước vào câu sau):

1. **`COMM005-C1-SET-01` (`COMM005-C1-MCQ-097`–`100`):** *Phân tích bảng số liệu và mô hình đánh giá tại trường THCS* — đối chiếu tỉ trọng ba triết lí đánh giá (mô hình kim tự tháp đảo ngược), quy trình 8 bước, nguyên tắc đánh giá và đề xuất cải tiến tổ chuyên môn.

2. **`COMM005-C2-SET-01` (`COMM005-C2-MCQ-097`–`100`):** *Xử lí hồ sơ đánh giá học kì theo Thông tư 22/2021/TT-BGDĐT* — môn đánh giá bằng nhận xét (GDTC, Nghệ thuật, NDGDĐP, HĐTN-HN), quy định Cụm chuyên đề học tập (không ĐGĐK), xếp mức kết quả học tập và rèn luyện 4 mức.

3. **`COMM005-C3-SET-01` (`COMM005-C3-MCQ-097`–`100`):** *Phân tích ma trận đề kiểm tra định kì theo Công văn 7991/BGDĐT-GDTrH* — tỉ trọng 4 dạng thức (30% MCQ – 20% Đúng/Sai – 20% Trả lời ngắn – 30% Tự luận), tỉ lệ mức độ tư duy (40% Biết – 30% Hiểu – 30% Vận dụng), phát hiện lỗi lệch chuẩn ma trận và đối chiếu Bản đặc tả.

### 3.2. Độ phủ nội dung trọng tâm từ Giáo trình `DGDG.pdf`

* **Chương I (100 MCQ + 20 nhóm Đúng/Sai):** Bao phủ đều 7 tiểu mục (`khai-niem`: 14, `vai-tro-chuc-nang`: 14, `nguyen-tac`: 14, `loai-hinh`: 14, `triet-li-xu-huong`: 15, `nang-luc-pham-chat`: 15, `quy-trinh-8-buoc`: 14) cùng các điểm trọng tâm: 9 nguyên tắc đánh giá, khung SMART, thiết kế ngược 3 bước, GRASPS, vùng phát triển gần, 6 tiêu chí phân biệt đánh giá năng lực vs kiến thức–kĩ năng, mô hình kim tự tháp đảo ngược và 7 xu hướng đổi mới.

* **Chương II (100 MCQ + 20 nhóm Đúng/Sai):** Phân bổ đều đúng 20 MCQ/tiểu mục cho 5 mảng (`hinh-thuc-dgtx-dgdk`, `van-ban-phap-li`, `pp-hoi-dap-viet`, `pp-quan-sat`, `pp-san-pham-ho-so`), bao phủ Thông tư 27/2020/TT-BGDĐT (tiểu học, 3 mức Tốt/Đạt/Cần cố gắng), Thông tư 22/2021/TT-BGDĐT (THCS/THPT), đối chiếu ĐGTX vs ĐGĐK, TNKQ vs tự luận, 5 phương pháp đánh giá cùng quy trình 4–5 bước và 4 loại hồ sơ học tập.

* **Chương III (100 MCQ + 20 nhóm Đúng/Sai):** Bao phủ 4 tiểu mục (`cau-hoi-ktdg`: 26, `bai-tap-de-kt`: 26, `cong-cu-qua-trinh`: 27, `lap-ke-hoach`: 21), bao phủ Công văn 7991/BGDĐT-GDTrH, 4 kiểu tự luận mở, 5 dạng TNKQ và lỗi kĩ thuật biên soạn (phủ định kép, điền khuyết > 5 chỗ trống, ghép hợp bằng vế), 6 thành phần bài tập, 3 loại thang đánh giá, quy đổi điểm Rubric, 9 thành phần hồ sơ học tập (gồm e-Portfolio), quy trình 4 bước lập kế hoạch đánh giá chủ đề và 5 tiêu chí rà soát.

### 3.3. Phân bố 10 mã chẩn đoán ngộ nhận (`misconceptionTags` trên 900 phương án nhiễu MCQ)

| Mã ngộ nhận | Nhãn chẩn đoán tiếng Việt | Số phương án nhiễu | 
| ----- | ----- | ----- | 
| `classification-error` | Nhầm lẫn phân loại | 162 | 
| `concept-confusion` | Nhầm lẫn khái niệm | 150 | 
| `contextual-misapplication` | Sai điều kiện bối cảnh | 129 | 
| `scope-confusion` | Sai phạm vi áp dụng | 114 | 
| `reversal` | Đảo ngược quan hệ | 114 | 
| `sequence-error` | Sai trình tự quy trình | 54 | 
| `timing-error` | Sai thời điểm thực hiện | 53 | 
| `partial-truth` | Đúng một phần / thiếu điều kiện | 44 | 
| `subject-confusion` | Sai chủ thể đánh giá | 40 | 
| `threshold-error` | Sai ngưỡng / quy định số liệu | 40 | 

## 4. Kiểm định chuẩn hóa thuật ngữ, chống trùng lặp và quy tắc học thuật

1. **Không gắn câu hỏi với tên nhà giáo dục/tác giả:** Rà soát tự động bằng bộ lọc mở rộng `EDUCATOR_CITATION_RE` trên toàn bộ 360 bản ghi (`question`, `context`, `options`, `explanation`, `optionRationales`, `statements`, `correction`, `source`) đạt **0 vi phạm**. Giữ nguyên viện dẫn chính xác các văn bản pháp quy chính thức (Thông tư 27/2020/TT-BGDĐT, Thông tư 22/2021/TT-BGDĐT, Công văn 7991/BGDĐT-GDTrH, Chương trình GDPT 2018).

2. **Nhất quán 3 triết lí đánh giá:** 100% câu hỏi sử dụng thống nhất **Đánh giá kết quả học tập**, **Đánh giá vì học tập**, **Đánh giá là học tập** (`0` lỗi diễn đạt sai lệch).

3. **Chống trùng lặp (Jaccard similarity):** Toàn bộ 300 MCQ có **0 cặp trùng lặp hoặc gần trùng lặp** (ngưỡng cảnh báo ≥ 0,80; độ tương đồng tối đa giữa câu mới và câu cũ dưới 0,56).

4. **Sửa lỗi nhận định Sai (Đúng/Sai):** 116/116 nhận định Sai đều có trường `correction` (sửa lại cho đúng kiến thức) và `misconceptionTag` hợp lệ; 240/240 nhận định đều có `cognitiveLevel`.

## 5. Nâng cấp mã nguồn ứng dụng & Kết quả kiểm thử (Automated + E2E)

### 5.1. Cải tiến mã nguồn (`app.js`, `styles.css`, `index.html`, `subjects.js`, `scripts/audit-comm005.js`)

* Hỗ trợ hiển thị nhãn **Câu hỏi chùm** và tiêu đề ngữ cảnh riêng (`questionSetTitle`) cho các MCQ thuộc cùng một chùm ngữ cảnh trong khi vẫn giữ cơ chế chấm điểm độc lập.

* Tách bạch hoàn toàn bộ lọc và nhãn hiển thị **Độ khó dự kiến** (`1/2/3`) với **Mức độ nhận thức** (`Nhận biết`, `Thông hiểu`, `Vận dụng`); đồng bộ chính xác `optionRationales` và `misconceptionTags` khi bật xáo trộn phương án.

* Hiển thị hộp **Chẩn đoán lỗi sai** khi chọn sai MCQ và dòng **Điều chỉnh cho đúng** (`correction`) cho mọi nhận định Sai trong câu Đúng/Sai, kèm thang điểm lũy tiến (`0,10 / 0,25 / 0,50 / 1,00`).

* Nâng cấp `scripts/audit-comm005.js` kiểm tra đầy đủ chỉ tiêu 300 MCQ / 60 nhóm Đúng/Sai / 540 đơn vị chấm điểm, phân bố độ khó – nhận thức theo từng chương và danh sách chặn tên tác giả mở rộng.

### 5.2. Kết quả kiểm thử thực tế

| Bộ kiểm thử | Lệnh thực thi | Kết quả | 
| ----- | ----- | ----- | 
| Kiểm định ngân hàng COMM005 | `node scripts/audit-comm005.js` | **PASS** — `360` bản ghi (`300` MCQ, `60` nhóm Đúng/Sai, `540` đơn vị), **0 lỗi, 0 cảnh báo** | 
| Kiểm định hồi quy COMM004 | `node scripts/audit-question-bank.js` | **PASS** — `300/300` câu nguyên vẹn, **0 lỗi, 0 cảnh báo** | 
| Kiểm thử giao diện E2E (Headless Chromium `file://`) | `node scripts/test-ui-e2e.js` | **ALL_PASSED (16/16)** — 0 lỗi JS, nạp đủ 360 bản ghi, lọc mức độ nhận thức hoạt động, xáo trộn giữ đúng phản hồi chẩn đoán, lưu dữ liệu tâm trắc học qua reload, không tràn ngang ở viewport di động `375px` | 

## 9. Chuẩn hóa Thuật ngữ Chuyên ngành theo Tài liệu Bồi dưỡng Mô đun 3 (Bộ GD&ĐT – ETEP, 2020)

Toàn bộ 360 bản ghi COMM005 (`chuong1.js`, `chuong2.js`, `chuong3.js`, `phan2_dung_sai.js`) và nhãn cấu hình (`subjects.js`) đã được rà soát và tinh chỉnh **329 lượt thuật ngữ** để thống nhất hoàn toàn với hệ thống thuật ngữ tiếng Việt chuẩn trong *Tài liệu hướng dẫn bồi dưỡng giáo viên phổ thông cốt cán – Mô đun 3: Kiểm tra đánh giá học sinh trung học phổ thông theo hướng phát triển phẩm chất, năng lực* (Bộ GD&ĐT – Chương trình ETEP – Trường ĐHSP Hà Nội, 2020), đồng bộ với Giáo trình COMM005 và quy tắc không gắn tên nhà giáo dục.

| Nhóm thuật ngữ | Trước khi tinh chỉnh | Sau khi chuẩn hóa (Mô đun 3) | Số lượt điều chỉnh | 
| ----- | ----- | ----- | ----- | 
| 3 quan điểm đánh giá | `AfL`, `AaL`, `AoL`, `(Assessment for/as/of Learning)` | **Đánh giá vì học tập**, **Đánh giá là học tập**, **Đánh giá kết quả học tập** (thuần Việt, lược bỏ chữ viết tắt tiếng Anh) | 158 | 
| Công cụ Rubric | `Bảng tiêu chí đánh giá (Rubric)`, `phiếu Rubric`, `Analytic/Holistic Rubric` | **Phiếu đánh giá theo tiêu chí (Rubric)**; Rubric **phân tích** / **tổng thể** | 34 | 
| Kĩ thuật biên soạn TNKQ | `phần dẫn`, `điền khuyết`, `ghép hợp`, `MCQ` (trong văn xuôi) | **Phần câu dẫn**, **điền vào chỗ trống**, **ghép đôi**, **câu hỏi nhiều lựa chọn** | 79 | 
| Loại hình & chất lượng đánh giá | `đánh giá theo chuẩn (nhóm)`, `đánh giá diện rộng`, `độ giá trị` | **Đánh giá theo tiêu chuẩn**, **đánh giá trên diện rộng**, **tính giá trị** | 27 | 
| Công cụ quan sát | `ghi chép sự kiện thường nhật` | **Ghi chép các sự kiện thường nhật** | 8 | 
| Ngoặc đơn tiếng Anh dư thừa | `(Checklist)`, `(Portfolio)`, `(Test)`, `(Assessment)`, `(Rating scale)`, `(Backward Design)`, `(Criterion-referenced)`, `(Norm-referenced)`, `(Authentic Assessment)` | Lược bỏ ngoặc đơn tiếng Anh dư thừa; giữ các kí hiệu quốc tế chuẩn (`SMART`, `GRASPS`, `PISA`, `TIMSS`, `LMS`, `STEM`, `e-Portfolio`) | 23 | 
| **Tổng cộng** |  |  | **329** | 

**Kết quả tái kiểm định sau chuẩn hóa thuật ngữ:**

* `node scripts/audit-comm005.js`: **0 errors, 0 warnings** (360 bản ghi = 300 MCQ + 60 nhóm Đúng/Sai = 540 đơn vị chấm điểm; giữ nguyên cân bằng phương án `25/25/25/25` mỗi chương và tỉ lệ độ dài phương án).

* `node scripts/audit-question-bank.js` (hồi quy COMM004): **0 errors, 0 warnings**.

* `node scripts/test-ui-e2e.js` (Headless Chromium trên `file://`): **16/16 PASS**.

### 9.1. Hậu kiểm ngôn ngữ chuyên sâu & xử lí lỗi lặp song ngữ

Sau khi quét toàn bộ 360 bản ghi COMM005 bằng bộ kiểm tra cặp lặp qua dấu `–`/`—`/`()` và kiểm tra viết hoa sau dấu hai chấm/từ lặp liên tiếp, đã phát hiện và khắc phục **16 điểm lỗi nhỏ**:

* **Lỗi lặp song ngữ do thay thế tự động (2 câu):** Sửa `(**Đánh giá kết quả học tập** – đánh giá kết quả học tập, **Đánh giá vì học tập** – đánh giá vì học tập, **Đánh giá là học tập** – đánh giá là học tập)` tại `phan2_dung_sai.js:2635` thành `(**Đánh giá kết quả học tập**, **Đánh giá vì học tập**, **Đánh giá là học tập**)`; sửa `(Đánh giá là học tập – đánh giá là học tập)` tại `phan2_dung_sai.js:3706` thành `(Đánh giá là học tập)`.
* **Viết hoa sau dấu hai chấm (4 chỗ):** Sửa `Sai: đánh giá vì/là học tập...` và `...ba triết lí: đánh giá vì học tập...` thành viết hoa đầu vế (`chuong1.js:870, 1781, 1783`, `phan2_dung_sai.js:64`).
* **Ngoặc đơn kép & lặp từ (3 chỗ):** Sửa `Phiếu đánh giá theo tiêu chí (Rubric) (A).` → `Phiếu đánh giá theo tiêu chí – Rubric (A).` (`chuong3.js:2412`), `Phiếu đánh giá theo tiêu chí (Rubric) (mô tả...)` → `Phiếu đánh giá theo tiêu chí (Rubric – mô tả...)` (`chuong3.js:2416`), và `kèm theo theo hướng dẫn` → `kèm theo hướng dẫn` (`chuong3.js:3107`).
* **Ngoặc tiếng Anh dư thừa còn sót (7 chỗ):** Lược bỏ `(Measurement)`, `(bias)`, `(School-based Assessment)` (2 lượt), `(authentic assessment)`, và `(Descriptors)` (2 lượt).

**Kiểm tra xác nhận cuối:** **0 cặp lặp từ/cặp song ngữ lỗi**, `audit-comm005.js` **0 lỗi / 0 cảnh báo**, `audit-question-bank.js` **0 lỗi / 0 cảnh báo**, `test-ui-e2e.js` **16/16 PASS**.

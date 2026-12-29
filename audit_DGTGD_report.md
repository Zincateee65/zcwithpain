# BÁO CÁO RÀ SOÁT & ĐỀ XUẤT CHỈNH SỬA BỘ CÂU HỎI ĐÁNH GIÁ TRONG GIÁO DỤC (DGTGD)

- **Nguồn giáo trình chuẩn đối chiếu (duy nhất):** `C:\Users\Admin\OneDrive\Documents\HNUE\DGTGD\DGDG.tex`
  - Chương 2 *(Hình thức và phương pháp đánh giá trong giáo dục)*: **dòng L1284–L2070** (~786 dòng).
  - Trong đó mục `2.1.4` *(Các hình thức đánh giá quy định trong văn bản pháp lí — Thông tư 27/2020 & Thông tư 22/2021)* chỉ chiếm **~42 dòng (L1559–L1600)**.
- **Thư mục bộ câu hỏi:** `c:\Users\Admin\OneDrive\Documents\HNUE\Phát triển chương trình nhà trường\ptctnt-comm004-quiz\data\dggd`
- **Chế độ thực hiện:** Đã hoàn tất rà soát, áp dụng chỉnh sửa và tự audit toàn diện cả **4/4 lô (360 câu / 540 đơn vị tính điểm)**.

### Tiến độ rà soát (4 lô)
- [x] **Lô 1:** `chuong2.js` (100 MCQ) — *Đã duyệt & đã áp dụng trọn bộ 36 chỉnh sửa (đạt 0 lỗi)*
- [x] **Lô 2:** `chuong1.js` (100 MCQ) — *Đã duyệt & đã áp dụng trọn bộ 14 chỉnh sửa + chuẩn hóa 15 `misconceptionTags` ở 11 câu 🟢 (đạt 0 lỗi)*
- [x] **Lô 3:** `chuong3.js` (100 MCQ) — *Đã duyệt & đã áp dụng trọn bộ 32 chỉnh sửa (gồm 10 câu chuyển sang `lap-ke-hoach`, đạt 0 lỗi)*
- [x] **Lô 4:** `phan2_dung_sai.js` (60 câu / 240 mệnh đề) — *Đã rà soát, áp dụng 31 chỉnh sửa + cân bằng `20–20–20` + chuẩn hóa chính tả toàn file (đạt 0 lỗi)*

### Bảng tổng hợp lũy kế (hoàn tất 360 / 360 câu)

| Lô / File | Tổng | 🔴 Thay thế | 🟠 Viết lại | 🟡 Sửa nhẹ | 🟢 ĐẠT | Trạng thái |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Lô 1 — `chuong2.js`** | 100 | 17 (17,0%) | 6 (6,0%) | 13 (13,0%) | 64 (64,0%) | ✅ Đã áp dụng & đạt 0 lỗi |
| **Lô 2 — `chuong1.js`** | 100 | 6 (6,0%) | 1 (1,0%) | 7 (7,0%) | 86 (86,0%) | ✅ Đã áp dụng & đạt 0 lỗi |
| **Lô 3 — `chuong3.js`** | 100 | 24 (24,0%) | 1 (1,0%) | 7 (7,0%) | 68 (68,0%) | ✅ Đã áp dụng & đạt 0 lỗi |
| **Lô 4 — `phan2_dung_sai.js`** | 60 | 7 (11,7%) | 4 (6,7%) | 20 (33,3%) | 29 (48,3%) | ✅ Đã áp dụng & đạt 0 lỗi |
| **Toàn bộ ngân hàng** | **360** | **54 (15,0%)** | **12 (3,3%)** | **47 (13,1%)** | **247 (68,6%)** | **✅ Hoàn tất & đã tự audit toàn diện** |

---

## 1. Bảng tổng hợp nhanh (Lô 1 — `chuong2.js`)

### 1.1. Phân loại nhãn xử lý (100 câu)

| Nhãn | Số lượng | Tỷ lệ | Ý nghĩa & Hướng xử lý |
| :--- | :---: | :---: | :--- |
| 🔴 **[LOẠI / THAY THẾ]** | **17** | **17%** | Lạc sang tiểu tiết Thông tư ngoài trọng tâm `DGDG.tex`, lạc Chương 1, hoặc trùng lặp hoàn toàn → thay bằng câu mới bám sát Chương 2 `DGDG.tex`. |
| 🟠 **[VIẾT LẠI]** | **6** | **6%** | Đúng chủ đề nhưng nặng chi tiết Thông tư, sai lệch học thuật bảng/định nghĩa hoặc trùng kịch bản → viết lại toàn bộ câu hỏi. |
| 🟡 **[CHỈNH SỬA NHẸ]** | **13** | **13%** | Đạt yêu cầu cơ bản nhưng cần xóa dẫn chiếu văn bản/tài liệu ngoài giáo trình thừa, sửa lệch câu dẫn–đáp án hoặc chuẩn hóa giải thích. |
| 🟢 **[ĐẠT]** | **64** | **64%** | Bám sát `DGDG.tex`, chính xác học thuật, phương án nhiễu đồng đều và có giá trị sư phạm → giữ nguyên. |
| **Tổng cộng** | **100** | **100%** | Toàn bộ 36 câu 🔴/🟠/🟡 đều có bản nháp hoặc dòng sửa cụ thể kèm ô duyệt bên dưới. |

### 1.2. Thống kê phân bố nhãn theo mảng nội dung (`sub`)

| Mảng nội dung (`sub`) | Tổng | 🟢 ĐẠT | 🟡 Sửa nhẹ | 🟠 Viết lại | 🔴 Thay thế |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `hinh-thuc-dgtx-dgdk` | 30 | 17 | 3 | 2 | 8 |
| `van-ban-phap-li` | 10 | 0 | 1 | 2 | 7 |
| `pp-hoi-dap-viet` | 20 | 15 | 4 | 1 | 0 |
| `pp-quan-sat` | 20 | 16 | 3 | 0 | 1 |
| `pp-san-pham-ho-so` | 20 | 16 | 2 | 1 | 1 |
| **Tổng** | **100** | **64** | **13** | **6** | **17** |

### 1.3. Thống kê các nhóm lỗi phổ biến *(một câu có thể thuộc nhiều nhóm lỗi)*

| Nhóm lỗi | Số câu | Tỷ lệ | Danh sách ID |
| :--- | :---: | :---: | :--- |
| **1. Lạc sang tiểu tiết Thông tư / chi tiết ngoài `DGDG.tex` / trích dẫn văn bản thừa** | **22** | **22%** | **Nặng (10 câu 🔴/🟠):** `004, 005, 006, 007, 009, 040, 097, 098, 099, 100`.<br>**Nhẹ / dẫn chiếu thừa / chi tiết ngoài (12 câu 🟡/🔴):** `008, 011, 014, 024, 032, 059, 060, 062, 071, 073, 074, 075`. |
| **2. Trùng lặp nội bộ trong `chuong2.js` hoặc chéo với `chuong1.js`** | **13** | **13%** | `004`↔`041`; `006`↔`009`↔`097`; `007`↔`040`↔`098`; `013`↔`051`; `032`↔`040`↔`099`; `034, 035`↔`chuong1.js`; `037, 075`↔`003`; `039`↔`042`; `089`↔`059`; `093`↔`070`; `100`↔`009, 027, 029`. |
| **3. Lạc chương sang Chương 1 (`Mục 1.2.1.4` — phân loại theo phạm vi đánh giá)** | **7** | **7%** | `033, 034, 035, 036, 038, 039, 042`. |
| **4. Lỗi học thuật / sai định nghĩa `DGDG.tex` / lệch câu dẫn – đáp án** | **4** | **4%** | `053` *(lệch tiêu chí câu dẫn vs đáp án)*; `078` *(gán nhầm hành vi giữa tính minh bạch và xác thực minh chứng)*; `092, 093` *(sai định nghĩa Hồ sơ quá trình & Hồ sơ mục tiêu so với mục `2.2.5.3`)*. |

> **Ghi chú kỹ thuật về độ nhiễu & cân bằng đề:**
> - Toàn bộ 100 câu trong `chuong2.js` có phân bố đáp án cân bằng tuyệt đối **`25A – 25B – 25C – 25D`**.
> - Kiểm tra tự động cho thấy **không có câu nào bị lộ đáp án** do độ dài lệch chuẩn bất thường (tỷ lệ độ dài đáp án / trung bình 3 nhiễu đều nằm trong khoảng `0,72 – 1,35`) hoặc chứa từ khóa tuyệt đối (`luôn luôn`, `không bao giờ`, `duy nhất`, `tuyệt đối`, `hoàn toàn không`, `100%`).
> - Mọi bản nháp thay thế/viết lại dưới đây đều **giữ nguyên chữ cái đáp án đúng và mức độ nhận thức (`NB/TH/VD/VDC`)** của câu gốc để bảo toàn ma trận cân bằng của file.

---

## 2. Danh sách rà soát chi tiết (Lô 1 — `chuong2.js`)

---

### Nhóm 1: `hinh-thuc-dgtx-dgdk` (30 câu: 17 🟢 | 3 🟡 | 2 🟠 | 8 🔴)

#### Các câu 🟢 [ĐẠT] (17 câu)
`001` (L10), `002` (L41), `003` (L72), `023` (L699), `025` (L763), `026` (L795), `027` (L826), `028` (L857), `029` (L888), `030` (L920), `031` (L952), `041` (L1267), `076` (L2371), `077` (L2403), `079` (L2467), `080` (L2498), `081` (L2529).

#### Chi tiết các câu 🔴 / 🟠 / 🟡

##### `COMM005-C2-MCQ-004`
- **ID / Vị trí:** `[chuong2.js:L103]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống GV Lịch sử 9 suốt 8 tuần đầu không ĐGTX, tuần 9 cho kiểm tra 45 phút rồi lấy điểm giữa kì ghi thay cho cột điểm ĐGTX đầu tiên. Câu hỏi: *"Chẩn đoán nào chỉ ra đúng sai sót bản chất của cách làm trên và hướng điều chỉnh tối ưu theo quy định hiện hành?"*
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc thông tư):* Chốt lỗi sai dựa vào quy định sổ điểm/cột điểm ĐGTX của TT 22/2021 vốn **không được trình bày trong `DGDG.tex` `2.1.4.2` (L1589–L1599)**.
  - *Tiêu chí 2 (ngữ pháp):* Phương án D có lỗi diễn đạt `"trước kì giữa kì"`.
  - *Tiêu chí 4 (trùng lặp):* Trùng gần như hoàn toàn kịch bản "suốt 8 tuần đầu không ĐGTX, tuần 9 kiểm tra giữa kì" với **`COMM005-C2-MCQ-041` (L1267, 🟢)**.
- **Phương án đề xuất:** `[Viết lại]` — Chuyển sang tình huống VDC thuần lí luận Chương 2 (`DGDG.tex` mục `2.1.1.2.d`, L1328–L1334 & mục `2.1.3.2`, L1555).
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Ngữ cảnh:* Trong 4 tuần dạy một chủ đề môn Khoa học tự nhiên lớp 7, giáo viên đều thu bài tập luyện tập cuối tuần để chấm điểm và công bố thứ hạng cho phụ huynh theo dõi, nhưng không ghi nhận xét lỗi sai cụ thể, không cho học sinh sửa bài và vẫn giữ nguyên tốc độ dạy bài mới ở tuần tiếp theo bất kể nhiều em làm sai cùng một dạng bài.
    - *Câu hỏi:* Phân tích nào chỉ ra đúng sai sót bản chất trong hoạt động trên và hướng điều chỉnh phù hợp nhất?
    - *A.* Sai vì bài tập cuối tuần thiếu câu hỏi tự luận mở; nên bổ sung một câu phân tích và giữ nguyên cách chấm điểm xếp hạng
    - *B.* Sai vì tần suất thu bài cuối tuần quá dày gây áp lực; nên gộp thành một bài kiểm tra cuối chủ đề rồi công bố thứ hạng
    - *C.* Sai vì chưa tổ chức chấm chéo trong tổ chuyên môn; nên thẩm định đáp án bài tập cuối tuần trước khi gửi phụ huynh
    - *D.* Sai vì biến ĐGTX thành chấm điểm xếp hạng thiếu điều chỉnh; cần phản hồi lỗi cụ thể, cho sửa bài và điều chỉnh kế hoạch dạy
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Cốt lõi của đánh giá thường xuyên không phải là chấm điểm hay xếp hạng mà là cung cấp phản hồi hai chiều để học sinh kịp thời điều chỉnh cách học và giáo viên điều chỉnh hoạt động dạy. Chỉ thu bài chấm điểm mà không hướng dẫn sửa lỗi hay điều chỉnh bài dạy đã triệt tiêu bản chất đánh giá quá trình, biến nó thành một dạng đánh giá tổng kết thu nhỏ.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-024`
- **ID / Vị trí:** `[chuong2.js:L731]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Câu hỏi phân biệt cột "Công cụ đánh giá" với cột "Phương pháp đánh giá" trong bảng kế hoạch kiểm tra, đánh giá.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 & 2:* Phần `explanation` trích dẫn `"theo Mô đun 3"` — tài liệu nằm ngoài giáo trình chuẩn `DGDG.tex`. Kiến thức này hoàn toàn có trong `DGDG.tex` mục `2.1.1.6` và Hình 2.1 (L1371–L1414).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L747`):** `"Trong kế hoạch bài dạy theo Mô đun 3 và giáo trình COMM005, cần phân biệt rạch ròi phương pháp đánh giá..."`
  - **Dòng mới:** `"Trong lập kế hoạch kiểm tra, đánh giá, cần phân biệt rạch ròi phương pháp đánh giá..."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-032`
- **ID / Vị trí:** `[chuong2.js:L984]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống GV Tin học 8 đề xuất đánh giá giữa kì bằng bài thực hành lập trình trên máy tính kết hợp rubric; đồng nghiệp phản đối vì cho rằng ĐGĐK phải thi viết trên giấy.
- **Lỗi phát hiện:**
  - *Tiêu chí 1:* Câu dẫn và giải thích đặt nặng dẫn chiếu TT 22/2021 thay vì lấy cơ sở lí luận đa dạng phương pháp/công cụ ĐGĐK (`DGDG.tex` mục `2.1.2.6`, L1473–L1491 & `2.1.2.7.f`, L1517). Phương án nhiễu D buộc học sinh nhớ danh mục môn đánh giá bằng nhận xét của TT 22/2021.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L992`):** `"Nhận định sư phạm nào sau đây là chính xác khi đối chiếu đề xuất trên với lí thuyết đánh giá và Thông tư 22/2021/TT-BGDĐT?"`
  - **Dòng mới:** `"Nhận định sư phạm nào sau đây là chính xác khi đối chiếu đề xuất trên với nguyên tắc và phương pháp đánh giá định kì?"`
  - **Dòng cũ (`L997`):** `"Cả hai ý kiến đều chưa phù hợp vì môn Tin học ở cấp trung học thuộc nhóm môn chỉ đánh giá định kì bằng nhận xét"`
  - **Dòng mới:** `"Cả hai ý kiến đều chưa phù hợp vì bài thực hành trên máy tính chỉ nên tổ chức ở cuối năm học thay vì kì giữa kì"`
  - **Dòng cũ (`L1000`):** `"Theo Thông tư 22/2021/TT-BGDĐT và nguyên tắc sử dụng đa dạng phương pháp phù hợp đặc thù môn học, đánh giá định kì được thực hiện qua bài kiểm tra (trên giấy hoặc trên máy tính), bài thực hành hoặc dự án học tập. Với môn Tin học, đánh giá giữa kì qua bài thực hành lập trình trên máy tính gắn với phiếu đánh giá theo tiêu chí minh bạch vừa đúng quy định pháp lí, vừa bảo đảm tính xác thực của minh chứng năng lực."`
  - **Dòng mới:** `"Theo nguyên tắc đa dạng hoá phương pháp phù hợp đặc thù môn học, đánh giá định kì có thể tổ chức linh hoạt qua bài kiểm tra trên giấy hoặc trên máy tính, bài thực hành, dự án học tập hoặc sản phẩm học tập. Với môn Tin học, đánh giá giữa kì bằng bài thực hành lập trình trên máy tính kèm phiếu tiêu chí công khai vừa bảo đảm tính xác thực của minh chứng năng lực, vừa giữ vững tính khách quan và minh bạch."`
  - **Dòng cũ (`L1005`):** `"Sai: Tin học không thuộc nhóm 4 môn đánh giá bằng nhận xét; đây là môn đánh giá bằng nhận xét kết hợp đánh giá bằng điểm số theo thang điểm 10."`
  - **Dòng mới:** `"Sai: Đánh giá định kì gồm cả giữa kì lẫn cuối kì và không cấm tổ chức bài thực hành trên máy tính vào thời điểm giữa kì."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-033`
- **ID / Vị trí:** `[chuong2.js:L1016]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi mục đích trọng tâm của **đánh giá trên lớp học** theo phạm vi triển khai.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4.a` (`DGDG.tex` L359–L366), không phải trọng tâm Chương 2.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` Chương 2, mục `2.1.1.3` (L1336–L1354: bốn nội dung trọng tâm của đánh giá thường xuyên).
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Câu hỏi:* Trong tổ chức đánh giá thường xuyên trên lớp học, nội dung nào sau đây **không** thuộc trọng tâm theo dõi của giáo viên?
    - *A.* Mức độ hoàn thành nhiệm vụ học tập gắn với năng lực tự chủ và tự học
    - *B.* Tinh thần, thái độ tích cực và sự chủ động của học sinh trong giờ học
    - *C.* Sự hứng thú, tự tin, cam kết, trách nhiệm và năng lực hợp tác nhóm
    - *D.* Xác nhận mức độ thành thạo cuối cấp để xét tốt nghiệp hoặc cấp chứng chỉ
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Đánh giá thường xuyên tập trung vào bốn phương diện trong tiến trình học: nhiệm vụ học tập gắn năng lực tự chủ – tự học; tinh thần, thái độ tích cực, chủ động; sự hứng thú, tự tin, cam kết, trách nhiệm; và năng lực giao tiếp, hợp tác. Việc xác nhận thành quả cuối cấp để xét tốt nghiệp hay cấp chứng chỉ thuộc mục đích của đánh giá định kì (tổng kết).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-034`
- **ID / Vị trí:** `[chuong2.js:L1047]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi chủ thể chủ trì và phạm vi triển khai của **đánh giá dựa vào nhà trường**.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4.b` (`DGDG.tex` L368–L374).
  - *Tiêu chí 4 (trùng lặp chéo):* Trùng ý lõi với `COMM005-C1-MCQ-047` trong `chuong1.js`.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` Chương 2, mục `2.1.2.5` (L1469–L1471: người thực hiện đánh giá định kì).
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Câu hỏi:* Trong đánh giá định kì, nhóm chủ thể nào thường trực tiếp tham gia xây dựng tiêu chí, tổ chức và thực hiện đánh giá?
    - *A.* Giáo viên, tổ/nhóm chuyên môn, quản lí nhà trường hoặc tổ chức kiểm định có thẩm quyền
    - *B.* Nhóm bạn cùng bàn tự chấm điểm xác nhận và quyết định việc xếp loại học kì cho nhau
    - *C.* Cha mẹ học sinh và các tổ chức cộng đồng trực tiếp ra đề, chấm thi giữa kì và cuối kì
    - *D.* Cá nhân từng học sinh tự xác lập chuẩn đầu ra và tự công nhận hoàn thành môn học
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Đánh giá định kì thường do giáo viên trực tiếp theo dõi quá trình học tập, tổ/nhóm chuyên môn, ban quản lí nhà trường hoặc các tổ chức kiểm định có thẩm quyền thực hiện nhằm bảo đảm tính chính xác, công bằng và minh bạch. Học sinh hay phụ huynh không giữ vai trò tự ra đề, chấm điểm xác nhận hay quyết định xếp loại định kì.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-035`
- **ID / Vị trí:** `[chuong2.js:L1078]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** So sánh sự khác biệt giữa **đánh giá trên diện rộng** và **đánh giá trên lớp học**.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4` (`DGDG.tex` L359–L384).
  - *Tiêu chí 4 (trùng lặp chéo):* Trùng trực tiếp với `COMM005-C1-MCQ-011` trong `chuong1.js`.
- **Phương án đề xuất:** `[Thay thế]` — Câu TH bám sát **Bảng 2.1**, mục `2.1.3.1` (`DGDG.tex` L1540–L1552).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Câu hỏi:* Khi so sánh đánh giá thường xuyên và đánh giá định kì, nhận định nào mô tả đúng sự khác nhau về **nội dung** và **công cụ** đánh giá?
    - *A.* ĐGTX đo mức thành thạo sau giai đoạn bằng đề chuẩn hoá; ĐGĐK theo dõi thái độ bằng câu hỏi ngắn
    - *B.* ĐGTX chủ yếu dùng bài kiểm tra viết trên giấy; ĐGĐK chủ yếu dùng bảng kiểm quan sát và hỏi – đáp
    - *C.* ĐGTX tập trung nhiệm vụ, thái độ với công cụ linh hoạt; ĐGĐK đo mức thành thạo sau giai đoạn
    - *D.* Hai hình thức sử dụng chung một nhóm công cụ chuẩn hoá, chỉ khác nhau ở thời điểm vào sổ điểm cuối kì
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Đánh giá thường xuyên tập trung vào nhiệm vụ học tập cụ thể, thái độ, hành vi và các biểu hiện năng lực, phẩm chất bằng hệ công cụ đa dạng, linh hoạt (câu hỏi, bài tập, bảng kiểm, thang đo, phiếu tiêu chí); còn đánh giá định kì đánh giá mức độ thành thạo theo yêu cầu sau một giai đoạn học tập thông qua bài kiểm tra, sản phẩm học tập hoặc hồ sơ học tập.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-036`
- **ID / Vị trí:** `[chuong2.js:L1109]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Hỏi công cụ chủ yếu của **đánh giá trên diện rộng**.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4.c` (`DGDG.tex` L376–L384).
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` Chương 2, mục `2.1.2.6` (L1473–L1491: ba phương pháp/nhóm công cụ chủ yếu của ĐGĐK).
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Câu hỏi:* Trong tổ chức đánh giá định kì ở nhà trường phổ thông, ba phương pháp chủ yếu thường được sử dụng là gì?
    - *A.* Quan sát tự phát, hỏi – đáp đầu giờ và nhật kí học tập ngắn hằng ngày của học sinh
    - *B.* Kiểm tra viết trên giấy hoặc máy tính, đánh giá qua sản phẩm và qua hồ sơ học tập
    - *C.* Hỏi – đáp gợi mở, đánh giá đồng đẳng nhanh theo cặp và phiếu khảo sát ý kiến phụ huynh
    - *D.* Ghi chép sự kiện thường nhật, bảng kiểm hành vi lớp học và phiếu phản hồi tức thời
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* So với đánh giá thường xuyên, phương pháp và công cụ của đánh giá định kì tập trung và chuẩn hoá hơn, gồm ba phương pháp chủ yếu: kiểm tra viết (trên giấy hoặc máy tính), đánh giá qua sản phẩm học tập (dự án, bài thực hành, thuyết trình, nghiên cứu) và đánh giá qua hồ sơ học tập.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-037`
- **ID / Vị trí:** `[chuong2.js:L1140]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi mối quan hệ giữa ĐGTX và ĐGĐK ("hai hình thức bổ sung cho nhau...").
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp hoàn toàn):* Trùng lặp trực tiếp về cả kiến thức lõi (`2.1.3.2`, L1555) lẫn cách diễn đạt đáp án với **`COMM005-C2-MCQ-003` (L72, 🟢)** (và cũng trùng `075`).
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` Chương 2, mục `2.1.1.2` (L1312–L1334: bốn mục đích của ĐGTX).
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Câu hỏi:* Tổ hợp mục đích nào sau đây phản ánh đầy đủ nhất bản chất của **đánh giá thường xuyên** trong quá trình dạy học?
    - *A.* Xếp thứ hạng học sinh theo lớp, xét duyệt học lực và làm căn cứ cấp văn bằng, chứng chỉ
    - *B.* Tổng hợp điểm trung bình cuối năm học và quyết định chuyển cấp giữa các bậc học phổ thông
    - *C.* Kiểm tra đồng loạt quy mô tỉnh nhằm đối sánh chất lượng dạy học giữa các cơ sở giáo dục
    - *D.* Tác động tích cực đến việc học, chẩn đoán, tạo phản hồi hai chiều và điều chỉnh dạy – học
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Đánh giá thường xuyên hướng tới bốn mục đích cốt lõi: tác động tích cực đến kết quả học tập của học sinh; chẩn đoán trình độ hiện tại để điều chỉnh kế hoạch dạy học; tạo kênh thông tin phản hồi hai chiều giữa thầy và trò; và điều chỉnh kịp thời hoạt động dạy – học ngay trong tiến trình lên lớp.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-038`
- **ID / Vị trí:** `[chuong2.js:L1171]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống ban giám hiệu trường THCS chỉ đạo khung đánh giá chung toàn trường → nhận diện **đánh giá dựa vào nhà trường**.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4.b` (`DGDG.tex` L368–L374), không thuộc trọng tâm Chương 2.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` Chương 2, mục `2.1.1.7.e` (L1436–L1438: nguyên tắc *"Mọi học sinh đều có thể thành công"*).
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Ngữ cảnh:* Trong một chủ đề Sinh học lớp 8, nhận thấy học sinh có thế mạnh diễn đạt khác nhau (có em viết tốt, có em giỏi vẽ sơ đồ tư duy hoặc thuyết trình minh hoạ), giáo viên thiết kế các nhiệm vụ ĐGTX linh hoạt cho phép học sinh lựa chọn hình thức thể hiện cùng một yêu cầu cần đạt, đồng thời khích lệ sự tiến bộ về hợp tác và tự tin.
    - *Câu hỏi:* Cách tổ chức của giáo viên vận dụng rõ nét nhất nguyên tắc nào của đánh giá thường xuyên?
    - *A.* Xác định trọng số điểm số thống nhất và bảo mật đề bài giữa các nhóm học sinh trong lớp
    - *B.* Bảo đảm mọi học sinh đều có cơ hội thành công qua các con đường học tập và thể hiện đa dạng
    - *C.* Tăng cường đánh giá chuẩn hoá trên diện rộng nhằm đối sánh chính xác năng lực giữa các lớp
    - *D.* Thống nhất dùng một mẫu bài kiểm tra viết trên giấy để tránh chênh lệch do phong cách học
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Xuất phát từ nguyên tắc *"mọi học sinh đều có thể thành công"* trên nền tảng học tập đa dạng và phát triển toàn diện, mỗi học sinh có nhịp độ và cách thức thể hiện thế mạnh khác nhau. Cho phép học sinh chọn hình thức thể hiện linh hoạt cùng bám sát yêu cầu cần đạt giúp các em phát huy năng lực, sự tự tin và hứng thú học tập.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-039`
- **ID / Vị trí:** `[chuong2.js:L1203]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống Sở GD&ĐT khảo sát lớp 9 toàn tỉnh → nhận diện **đánh giá trên diện rộng**.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Thuộc **Chương 1**, mục `1.2.1.4.c` (`DGDG.tex` L376–L384).
  - *Tiêu chí 4 (trùng lặp):* Trùng ý tưởng với `042` trong cùng file.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` Chương 2, mục `2.1.1.3.b–c` (L1344–L1350: theo dõi tinh thần, thái độ, hứng thú, tự tin, cam kết, trách nhiệm trong ĐGTX).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Ngữ cảnh:* Trong một tuần dạy môn Tiếng Anh lớp 6, giáo viên nhận thấy một học sinh tuy làm đúng bài tập ngữ pháp cá nhân nhưng luôn né tránh hoạt động nói, thiếu tự tin khi giao tiếp và ít chủ động nhận việc trong nhóm.
    - *Câu hỏi:* Xét theo trọng tâm theo dõi của đánh giá thường xuyên, hành động sư phạm phù hợp nhất giáo viên cần thực hiện là gì?
    - *A.* Chờ tới kì kiểm tra cuối học kì để hạ điểm trung bình môn nếu học sinh vẫn từ chối nói trước lớp
    - *B.* Miễn hẳn hoạt động giao tiếp nhóm cho học sinh vì kết quả bài tập viết cá nhân đã đạt yêu cầu
    - *C.* Ghi nhận biểu hiện thiếu tự tin và chủ động để giao nhiệm vụ vừa sức, khích lệ dần sự tham gia
    - *D.* Đưa nhận xét học sinh "thiếu trách nhiệm" lên bảng tin lớp nhằm thúc đẩy sự cố gắng qua thi đua
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Đánh giá thường xuyên không chỉ quan tâm kết quả đúng – sai trên bài tập cá nhân mà còn chú trọng tinh thần, thái độ chủ động, sự tự tin, hứng thú và trách nhiệm của học sinh để kịp thời phát hiện nhu cầu hỗ trợ. Giao nhiệm vụ nói vừa sức và khích lệ từng bước giúp học sinh vượt qua rào cản tâm lí mà không tạo áp lực hay phê phán công khai.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-042`
- **ID / Vị trí:** `[chuong2.js:L1299]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `VDC` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống hiệu trưởng THCS lấy điểm khảo sát chung toàn quận (đánh giá diện rộng) thay toàn bộ nhận xét ĐGTX học kì II.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc chương):* Tình huống dựa vào khái niệm *"đánh giá trên diện rộng cấp quận"* thuộc **Chương 1 (`1.2.1.4.c`, L376–L384)** và trùng ý với `039`.
- **Phương án đề xuất:** `[Viết lại]` — Chuyển bối cảnh sang mối quan hệ giữa ĐGĐK và ĐGTX thuộc trọng tâm **Chương 2 (`2.1.2.2` & `2.1.3.2`, L1453–L1458, L1555–L1557)**.
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Ngữ cảnh:* Sau bài kiểm tra định kì giữa học kì I có nhiều học sinh đạt điểm thấp, tổ chuyên môn bàn giải pháp cải thiện điểm cuối kì. Tổ trưởng đề xuất dùng ngay điểm giữa kì thay cho hoạt động ĐGTX trong nửa cuối học kì, đồng thời cắt bỏ các tiết phản hồi, sửa lỗi và luyện tập theo nhóm để dồn toàn bộ thời gian cho học sinh làm đề thi mẫu giống cấu trúc cuối kì.
    - *Câu hỏi:* Phân tích nào chỉ ra đúng sai sót bản chất của đề xuất trên và hướng khai thác hợp lí nhất kết quả ĐGĐK?
    - *A.* Đề xuất đúng hướng vì luyện nhiều đề mẫu giúp tăng trực tiếp độ tin cậy của bài kiểm tra cuối kì
    - *B.* Đánh đồng ĐGĐK với ĐGTX; cần phân tích lỗ hổng từ giữa kì để tăng cường ĐGTX và hỗ trợ kịp thời
    - *C.* Đề xuất chỉ cần thêm một bài viết 15 phút chấm điểm mỗi tuần là đủ thay thế việc sửa lỗi chi tiết
    - *D.* Nên gác lại kết quả giữa kì vì đánh giá định kì không có giá trị điều chỉnh dạy học
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Đánh giá thường xuyên và đánh giá định kì là hai khâu bổ trợ trong một chu trình giáo dục liên tục. Dùng điểm giữa kì thay cho đánh giá thường xuyên và cắt bỏ tiết chữa lỗi để dồn luyện đề mẫu sẽ làm mất cơ hội tháo gỡ nguyên nhân gốc rễ của học sinh. Giải pháp chuẩn mực là phân tích dữ liệu giữa kì để phát hiện lỗ hổng kiến thức, kĩ năng, từ đó tăng cường đánh giá thường xuyên và phản hồi sát nhu cầu người học trước kì cuối kì.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-075`
- **ID / Vị trí:** `[chuong2.js:L2340]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Hỏi mối quan hệ giữa ĐGTX và ĐGĐK theo GDPT 2018 (`tag: "tt-27-22"`).
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp):* Trùng lặp mạnh về kiến thức lõi (`2.1.3.2`) với **`COMM005-C2-MCQ-003` (L72, 🟢)** (và `037` gốc).
  - *Tiêu chí 1:* Gắn `tag: "tt-27-22"` và dẫn TT 27/2020, 22/2021 không cần thiết cho câu hỏi lí luận thuần tuý.
- **Phương án đề xuất:** `[Thay thế]` — Câu TH bám sát `DGDG.tex` Chương 2, mục `2.1.1.7.c` (L1428–L1430: phản hồi rõ ràng, kịp thời, mang tính xây dựng theo Hattie & Timperley 2007).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Câu hỏi:* Trong đánh giá thường xuyên, nhận xét nào dưới đây đáp ứng đúng nguyên tắc **phản hồi rõ ràng, kịp thời và mang tính xây dựng**?
    - *A.* "Bài làm còn sơ sài và yếu, em cần cố gắng nhiều hơn ở các bài kiểm tra sau"
    - *B.* "Em đứng thứ 32 trong lớp, hãy xem bài của các bạn nhóm đầu để tự rút kinh nghiệm"
    - *C.* "Phần lập luận đã đúng hướng nhưng thiếu dẫn chứng; em hãy bổ sung 1 ví dụ trước tiết sau"
    - *D.* Chờ hết học kì rồi tổng hợp chung nhận xét "tiếp thu chậm" vào học bạ gửi phụ huynh
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Phản hồi hiệu quả trong đánh giá thường xuyên phải cụ thể, kịp thời và mang tính xây dựng: chỉ rõ điểm học sinh đã làm tốt, chỗ còn thiếu sót và gợi ý hành động cụ thể để cải thiện ngay ở bước tiếp theo. Phương án A quá chung chung, thiếu định hướng sửa lỗi; phương án B vi phạm nguyên tắc không so sánh giữa các học sinh; phương án D phản hồi quá muộn nên mất tác dụng điều chỉnh.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-078`
- **ID / Vị trí:** `[chuong2.js:L2435]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống dự án Địa lí cuối kì không công bố tiêu chí/trọng số; chấm điểm cao cho nhóm trình bày đẹp dù số liệu phân tích sơ sài; không lưu biên bản chấm khi học sinh đề nghị giải trình.
- **Lỗi phát hiện:**
  - *Tiêu chí 2 (sai lệch gán hành vi theo `DGDG.tex`):* Trong `explanation` (`L2451`), câu *"không lưu giữ minh chứng đối chiếu"* bị gán vào **tính xác thực của minh chứng** (`2.1.2.7.h`, L1525), trong khi theo `DGDG.tex` `2.1.2.7.d` (L1509), căn cứ chấm *"có thể giải thích, đối chiếu và kiểm chứng"* thuộc **tính minh bạch**; còn **tính xác thực của minh chứng** là việc minh chứng phải *"phản ánh đúng những kiến thức, kĩ năng, năng lực hoặc phẩm chất cần đánh giá"* (tức chấm theo số liệu phân tích khoa học chứ không bị hình thức đẹp mắt lấn át).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L2451`):** `"Trong chín nguyên tắc của đánh giá định kì, việc không thông báo tiêu chí và trọng số trước khi thực hiện vi phạm nguyên tắc minh bạch; việc chấm cảm tính theo hình thức trình bày mà không dựa trên và lưu giữ minh chứng đối chiếu vi phạm nguyên tắc bảo đảm tính xác thực của minh chứng. Giải pháp đồng bộ là công khai phiếu tiêu chí kèm trọng số ngay khi giao nhiệm vụ và lưu trữ sản phẩm cùng biên bản chấm để giải trình (đáp án D)."`
  - **Dòng mới:** `"Trong chín nguyên tắc của đánh giá định kì, việc không công bố tiêu chí, trọng số từ đầu và không lưu biên bản chấm hay sản phẩm đối chiếu để giải thích, kiểm chứng vi phạm nguyên tắc tính minh bạch; còn việc cho điểm cao vì hình thức trình bày đẹp mắt trong khi số liệu phân tích sơ sài khiến kết quả không phản ánh đúng năng lực Địa lí cần đo, vi phạm nguyên tắc bảo đảm tính xác thực của minh chứng. Giải pháp đồng bộ là công khai phiếu tiêu chí kèm trọng số ngay khi giao nhiệm vụ và lưu sản phẩm cùng biên bản chấm để giải trình (đáp án D)."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

---

### Nhóm 2: `van-ban-phap-li` (10 câu: 0 🟢 | 1 🟡 | 2 🟠 | 7 🔴)

> **Nhận xét chung nhóm 2:** Mục `2.1.4` trong `DGDG.tex` chỉ chiếm ~42 dòng (~5% dung lượng Chương 2), nhưng nhóm này hiện chiếm 10% `chuong2.js` (chưa kể rải rác ở `004, 011, 014, 032, 059, 060, 062, 071, 073, 074, 075`). Đề xuất thu gọn phần hỏi trực tiếp Thông tư về **đúng 3 câu chất lượng cao (hiểu/vận dụng tinh thần đánh giá)** (`005, 008, 009`), thay thế 7 câu học thuộc lòng/hành chính/trùng lặp (`006, 007, 040, 097–100`) bằng kiến thức cốt lõi Chương 2.

#### Chi tiết các câu 🔴 / 🟠 / 🟡

##### `COMM005-C2-MCQ-005`
- **ID / Vị trí:** `[chuong2.js:L135]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `NB` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Hỏi học thuộc lòng tên 3 mức đánh giá định kì phẩm chất, năng lực tiểu học theo TT 27/2020.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc thông tư & chi tiết ngoài giáo trình):* Câu hỏi thiên về ghi nhớ nhãn xếp loại hành chính thay vì tinh thần sư phạm của `2.1.4.1`; `optionRationales[2]` còn đưa thang *"Hoàn thành tốt, Hoàn thành, Chưa hoàn thành"* — chi tiết **không có trong `DGDG.tex` (L1563–L1587)**.
- **Phương án đề xuất:** `[Viết lại]` — Giữ đúng mục `2.1.4.1` (`DGDG.tex` L1563–L1587) nhưng hỏi vào **đặc trưng sư phạm cốt lõi thể hiện tinh thần đánh giá vì sự tiến bộ ở tiểu học**, loại bỏ chi tiết ngoài giáo trình.
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Câu hỏi:* Điểm nổi bật thể hiện quan điểm *"đánh giá vì sự tiến bộ của học sinh"* trong đánh giá học sinh tiểu học hiện nay là gì?
    - *A.* Chỉ giao cho giáo viên chủ nhiệm xếp loại cuối năm dựa trên điểm các bài kiểm tra định kì
    - *B.* Kết hợp ĐGTX với ĐGĐK, chú trọng biểu hiện cụ thể và phối hợp tự nhận xét, bạn học, cha mẹ
    - *C.* Tách riêng đánh giá phẩm chất khỏi quá trình học tập để giao cho gia đình tự theo dõi ở nhà
    - *D.* Thay thế các hoạt động quan sát và hỏi – đáp trên lớp bằng đề trắc nghiệm chuẩn hoá hằng tháng
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Đánh giá học sinh tiểu học theo tinh thần Thông tư 27/2020/TT-BGDĐT nhấn mạnh sự kết hợp giữa đánh giá thường xuyên và đánh giá định kì, chú trọng các biểu hiện cụ thể của học sinh trong học tập – rèn luyện, đồng thời phát huy vai trò học sinh tự nhận xét, nhận xét bạn và sự phối hợp động viên từ cha mẹ học sinh vì sự tiến bộ toàn diện.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-006`
- **ID / Vị trí:** `[chuong2.js:L166]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi học thuộc lòng chính xác danh mục 4 môn/hoạt động đánh giá bằng nhận xét của TT 22/2021.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 & 4:* Học vẹt tiểu tiết danh mục hành chính (không phải năng lực sư phạm cốt lõi sinh viên Sư phạm cần nắm), đồng thời trùng lặp với `009` và `097`.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` Chương 2, mục `2.1.1.7` (L1416–L1442: sáu nguyên tắc của ĐGTX).
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Câu hỏi:* Trong các nguyên tắc của đánh giá thường xuyên, yêu cầu nào nhấn mạnh việc nuôi dưỡng động lực tích cực thay vì tạo áp lực tâm lí cho học sinh?
    - *A.* Không so sánh học sinh với nhau; thúc đẩy học tập, hạn chế trừng phạt, đe doạ hay chê bai
    - *B.* Giữ kín các tiêu chí đánh giá quá trình cho đến khi kết thúc kì kiểm tra định kì cuối năm
    - *C.* Tăng số lần kiểm tra lấy điểm thường xuyên để phân loại thứ hạng rõ nét ngay từng tuần
    - *D.* Chuyển các nhận xét quá trình thành điểm số thang 10 để phụ huynh dễ so sánh giữa các em
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Đánh giá thường xuyên không phải công cụ xếp loại hay trừng phạt mà là cơ hội để học sinh học từ sai lầm và tiến bộ. Do đó, giáo viên cần tránh so sánh học sinh này với học sinh khác, hạn chế nhận xét tiêu cực, đe doạ hay chê bai công khai, thay vào đó chú trọng động viên và khích lệ sự cố gắng.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-007`
- **ID / Vị trí:** `[chuong2.js:L197]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống tổ chuyên môn THPT lên kế hoạch 01 bài giữa kì cụm chuyên đề Vật lí và 02 bài giữa kì môn chính khoá theo TT 22/2021.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lạc thông tư & chi tiết ngoài giáo trình):* Kiểm tra quy định hành chính số lần/cụm chuyên đề; đặc biệt `optionRationales[3]` viết *"kết quả cụm chuyên đề được tính vào điểm ĐGTX của môn học"* — chi tiết **không có trong `DGDG.tex` `2.1.4.2.b` (L1595–L1599)**.
  - *Tiêu chí 4 (trùng lặp):* Trùng trực tiếp với `040` và `098`.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` Chương 2, mục `2.1.2.7.f–g` (L1517–L1523: đa dạng phương pháp và **tính nhất quán** giữa mục tiêu – nhiệm vụ – hướng dẫn chấm trong ĐGĐK).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Ngữ cảnh:* Chuẩn bị đánh giá cuối học kì môn Công nghệ lớp 9, một tổ chuyên môn thống nhất mục tiêu đánh giá khả năng thiết kế mạch điện đơn giản, nhưng lại dự định ra đề bằng câu hỏi lí thuyết nhận biết linh kiện và khi chấm sẽ trừ điểm nặng với học sinh vẽ sơ đồ khác đáp án mẫu dù mạch vẫn hoạt động đúng nguyên lí.
    - *Câu hỏi:* Phương án điều chỉnh nào bảo đảm tốt nhất nguyên tắc **phù hợp mục tiêu** và **tính nhất quán** trong đánh giá định kì?
    - *A.* Giữ nguyên đề lí thuyết nhận biết nhưng tăng thời gian làm bài để học sinh vẽ lại thật đẹp
    - *B.* Chuyển sang chấm cảm tính theo ấn tượng chung để chấp nhận mọi cách vẽ khác đáp án mẫu
    - *C.* Thiết kế nhiệm vụ thực hành/thiết kế kèm hướng dẫn chấm theo tiêu chí nguyên lí thống nhất
    - *D.* Cắt bỏ mục tiêu thiết kế mạch trong kế hoạch bài dạy để phù hợp với bộ đề lí thuyết sẵn có
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Đánh giá định kì phải có sự tương thích giữa mục tiêu với phương pháp, công cụ (đo khả năng thiết kế mạch thì cần nhiệm vụ thực hành/thiết kế thay vì chỉ nhận biết lí thuyết), đồng thời hướng dẫn chấm phải nhất quán theo tiêu chí nguyên lí khoa học chứ không áp đặt máy móc một sơ đồ mẫu khi học sinh có phương án đúng khác.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-008`
- **ID / Vị trí:** `[chuong2.js:L229]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `TH` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Hỏi điểm chung cốt lõi thể hiện tinh thần GDPT 2018 ở cả TT 27/2020 và TT 22/2021.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (chi tiết ngoài `DGDG.tex`):* Phương án nhiễu D, `explanation` (`L244`) và `optionRationales[3]` (`L249`) đưa chi tiết *"Thông tư 22/2021 đã bỏ cách tính điểm trung bình chung tất cả các môn học"* — **không được đề cập trong `DGDG.tex` mục `2.1.4` (L1559–L1600)**.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L241`):** `"Dùng điểm trung bình chung các môn học làm căn cứ chính xét khen thưởng cuối năm ở mọi cấp"`
  - **Dòng mới:** `"Lấy điểm bài kiểm tra cuối năm làm căn cứ chính yếu thay cho việc theo dõi quá trình học tập"`
  - **Dòng cũ (`L244`):** `"...D sai vì quy định mới bỏ điểm trung bình chung các môn."`
  - **Dòng mới:** `"...D sai vì cả hai thông tư đều nhấn mạnh kết hợp ĐGTX và ĐGĐK thay vì chỉ dựa vào bài kiểm tra cuối năm."`
  - **Dòng cũ (`L249`):** `"Sai: Thông tư 22/2021 đã bỏ cách tính điểm trung bình chung tất cả các môn học, còn Thông tư 27/2020 không dùng điểm trung bình chung để xếp loại tiểu học."`
  - **Dòng mới:** `"Sai: Cả hai thông tư đều phản đối việc chỉ dựa vào một bài kiểm tra cuối năm, mà yêu cầu kết hợp ĐGTX xuyên suốt với ĐGĐK."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-009`
- **ID / Vị trí:** `[chuong2.js:L260]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Thẩm định 2 đề xuất theo TT 22/2021: (1) chấm thang điểm 10 cho HĐTN-HN và NDGDĐP; (2) đánh giá rèn luyện chỉ dựa vào sổ vi phạm nội quy.
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp):* Ý (1) trùng hoàn toàn `006` & `097` (nhớ danh mục 4 môn nhận xét); ý (2) trùng trực tiếp với `100`.
- **Phương án đề xuất:** `[Viết lại]` — Giữ góc độ VDC bám đúng tinh thần `DGDG.tex` mục `2.1.4.2` (L1591–L1599: bản chất ĐGTX qua nhận xét sự tiến bộ/ưu điểm/hạn chế và căn cứ toàn diện đánh giá kết quả rèn luyện) nhưng **loại bỏ** việc đố nhớ tên môn nhận xét.
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Ngữ cảnh:* Cuối học kì I lớp 8, khi trao đổi về tổ chức đánh giá học sinh trung học theo định hướng phát triển phẩm chất và năng lực, một nhóm giáo viên nêu hai quan niệm: (1) Trong đánh giá thường xuyên, giáo viên chỉ cần chấm điểm đúng – sai, không nhất thiết dùng lời nói hoặc viết để nhận xét sự tiến bộ, ưu điểm nổi bật và hạn chế chủ yếu của học sinh; (2) Việc đánh giá kết quả rèn luyện theo bốn mức chỉ nên căn cứ vào biên bản lỗi vi phạm nội quy, không cần dựa vào yêu cầu cần đạt về phẩm chất và năng lực ở các môn học.
    - *Câu hỏi:* Thẩm định hai quan niệm trên theo tinh thần đánh giá phát triển phẩm chất, năng lực học sinh trung học, kết luận nào chính xác nhất?
    - *A.* Chấp thuận (1) để tiết kiệm thời gian phản hồi; giữ (2) vì biên bản nội quy dễ kiểm chứng nhất
    - *B.* Bác bỏ (1) vì ĐGTX không cho phép dùng điểm số; chấp thuận (2) để tránh cảm tính giữa giáo viên
    - *C.* Chấp thuận (1) ở các môn khoa học tự nhiên; bác bỏ (2) vì rèn luyện chỉ do ban cán sự lớp bình chọn
    - *D.* Bác bỏ cả hai: ĐGTX cần nhận xét tiến bộ, ưu – nhược; rèn luyện căn cứ yêu cầu phẩm chất, năng lực
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Trong đánh giá thường xuyên ở cấp trung học, giáo viên cần dùng hình thức nói hoặc viết để nhận xét việc thực hiện nhiệm vụ, sự tiến bộ, ưu điểm nổi bật và hạn chế chủ yếu nhằm hỗ trợ học sinh kịp thời; còn đánh giá kết quả rèn luyện theo bốn mức (Tốt, Khá, Đạt, Chưa đạt) phải căn cứ vào yêu cầu cần đạt về phẩm chất chủ yếu, năng lực chung trong Chương trình tổng thể và năng lực đặc thù ở các môn học, không thu hẹp vào biên bản lỗi vi phạm nội quy.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-040`
- **ID / Vị trí:** `[chuong2.js:L1235]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Thẩm định kế hoạch học kì II lớp 11 (GDKT&PL + cụm chuyên đề học tập) theo TT 22/2021.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 & 4 (lạc thông tư & trùng lặp):* Toàn bộ hai ý thẩm định đều trùng trực tiếp với **`007`, `032`, `098`, `099`** (dự án giữa kì hợp lệ, cụm chuyên đề không ĐGĐK, môn nhận xét kết hợp điểm số).
- **Phương án đề xuất:** `[Thay thế]` — Câu VDC bám sát `DGDG.tex` Chương 2, mục `2.1.2.7.c & h` (L1505–L1507, L1525–L1527: cân bằng tính công bằng, tính xác thực của minh chứng và tính khả thi trong ĐGĐK).
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Ngữ cảnh:* Một giáo viên Địa lí lớp 10 dự định lấy kết quả bài dự án thiết kế bản đồ số tương tác bằng phần mềm trả phí trên máy tính cấu hình cao làm bài đánh giá cuối kì II. Trong lớp có nhiều học sinh không có máy tính cá nhân ở nhà và chưa từng được hướng dẫn sử dụng phần mềm đó trong giờ học chính khoá.
    - *Câu hỏi:* Xét theo chín nguyên tắc của đánh giá định kì, chẩn đoán nào đúng nhất và hướng điều chỉnh tối ưu là gì?
    - *A.* Tạo bất lợi ngoài mục tiêu và thiếu khả thi; nên cho phép định dạng linh hoạt bám cùng tiêu chí Địa lí
    - *B.* Vi phạm tính bảo mật của đề kiểm tra; nên yêu cầu mọi học sinh đến trường dùng một tài khoản chung
    - *C.* Vi phạm tính toàn diện do thiếu câu hỏi nhớ số liệu; nên bỏ dự án để thay bằng đề trắc nghiệm niên biểu
    - *D.* Đạt chuẩn công bằng vì cùng giao một đề; chỉ cần gia hạn thêm một tuần để học sinh tự xoay xở thiết bị
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Theo nguyên tắc tính công bằng, đánh giá không được tạo ra bất lợi từ điều kiện kinh tế hay thiết bị không liên quan đến mục tiêu Địa lí cần đo; đồng thời nguyên tắc tính khả thi và ứng dụng công nghệ thông tin đòi hỏi nhiệm vụ phải phù hợp điều kiện thực tế của học sinh. Cho phép sản phẩm linh hoạt về định dạng (giấy hoặc công cụ số miễn phí có sẵn ở trường) nhưng chấm theo cùng tiêu chí năng lực Địa lí cốt lõi là giải pháp tối ưu.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-097`, `098`, `099`, `100` (Chùm `COMM005-C2-SET-01`)
- **ID / Vị trí:** `[chuong2.js:L3039, L3073, L3107, L3141]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` (cả 4 câu) | **Mức độ:** `097: TH | 098: VD | 099: VD | 100: VDC` | **Đáp án gốc:** `097: A | 098: D | 099: B | 100: C`
- **Nội dung hiện tại:** Chùm 4 câu dựa trên bảng rà soát kế hoạch & hồ sơ lớp 10A2 theo Thông tư 22/2021/TT-BGDĐT (hỏi GDTC ghi điểm 8,0; Cụm chuyên đề có ĐGĐK không; dự án Tin học & Địa lí bỏ nhận xét; kết quả rèn luyện dựa biên bản kỉ luật & bảng xếp hạng).
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (lệch trọng tâm sang thông tư + chi tiết ngoài `DGDG.tex`):* Chùm 4 câu đẩy riêng mảng quy định TT 22/2021 chiếm tỷ trọng quá lớn; chứa **2 chi tiết không có trong `DGDG.tex`**:
    - `097` `optionRationales[3]` (`L3064`): nêu *"thang bốn mức áp dụng cho kết quả rèn luyện **và kết quả học tập chung**"* (trong `DGDG.tex` L1599 chỉ nêu thang 4 mức cho kết quả rèn luyện).
    - `098` đáp án D (`L3087`): khẳng định *"kết quả đánh giá thường xuyên được **tính chung vào môn học tương ứng**"* (ngoài phạm vi `DGDG.tex` L1595–L1599).
  - *Tiêu chí 4 (trùng lặp dày đặc):* Cả 4 câu đều lặp lại nguyên ý đã hỏi ở `006, 007, 009, 027, 029, 032, 040`.
- **Phương án đề xuất:** `[Thay thế đồng bộ cả chùm 4 câu]` — Giữ nguyên cấu trúc `COMM005-C2-SET-01` dạng bảng, nhưng đổi sang **chủ đề trọng tâm bậc nhất của Chương 2** (Mục tiêu 5, `DGDG.tex` L1295: *"Vận dụng phối hợp được các hình thức và phương pháp đánh giá để thu thập minh chứng về phẩm chất, năng lực học sinh trong một chủ đề cụ thể"*).
  - **Ngữ cảnh bảng chung đề xuất cho cả 4 câu (`097–100`):**
    > Bảng kế hoạch đánh giá dự kiến cho chủ đề 4 tiết **"Dinh dưỡng và tiêu hoá ở người"** (Khoa học tự nhiên 8, lớp 42 học sinh):
    > | Giai đoạn | Mục tiêu đánh giá | Phương án dự kiến của giáo viên | Vướng mắc / ghi chú |
    > |---|---|---|---|
    > | Tiết 1 (Hình thành KT) | Kiểm tra kiến thức nền và dẫn dắt khái niệm chất dinh dưỡng | Giáo viên hỏi miệng cá nhân 3 học sinh bàn đầu rồi ghi điểm ngay vào sổ theo dõi | Chưa dừng chờ cả lớp suy nghĩ, không nhận xét gợi mở |
    > | Tiết 2 (Thực hành nhóm) | Đánh giá hợp tác và quy trình lập thực đơn một ngày | Giáo viên đi quanh quan sát tự do bằng trí nhớ, cuối tiết mới ghi "nhóm nào ổn" | Không công bố chỉ báo hợp tác hay dùng bảng kiểm |
    > | Tiết 3 (Sản phẩm nhóm) | Vận dụng kiến thức thuyết minh thực đơn khoa học | Giao các nhóm làm poster; chỉ thu poster nộp cuối tiết để chấm ấn tượng thẩm mĩ | Không theo dõi tiến trình và chưa có tiêu chí chấm |
    > | Tiết 4 (Cuối chủ đề) | Xác nhận đạt YCCĐ toàn chủ đề và thúc đẩy tự phản tư | Dự kiến 100% câu trắc nghiệm nhớ thuật ngữ; đồng thời yêu cầu nộp toàn bộ nháp vào 1 cặp không chọn lọc | Giáo viên lo chấm không kịp với sĩ số 42 học sinh |

  - **Bản nháp `097` (TH, giữ đáp án `A`):**
    - *Câu hỏi:* Đối chiếu mục tiêu từng giai đoạn trong bảng với đặc trưng của năm phương pháp đánh giá, cặp ghép nào xác định đúng phương pháp **chủ đạo** phù hợp nhất cho Tiết 2 và Tiết 3?
    - *A.* Tiết 2 ưu tiên phương pháp quan sát quá trình; Tiết 3 ưu tiên đánh giá qua sản phẩm học tập
    - *B.* Tiết 2 ưu tiên kiểm tra viết trắc nghiệm; Tiết 3 ưu tiên phương pháp hỏi – đáp kiểm tra miệng
    - *C.* Tiết 2 ưu tiên đánh giá qua hồ sơ thành tích; Tiết 3 ưu tiên kiểm tra viết tự luận theo mẫu
    - *D.* Tiết 2 ưu tiên đánh giá sản phẩm cuối; Tiết 3 ưu tiên quan sát không chính thức tự phát
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Hành vi hợp tác và quy trình thảo luận nhóm ở Tiết 2 chỉ bộc lộ trực tiếp trong tiến trình hoạt động nên phù hợp nhất với phương pháp quan sát quá trình; còn poster thực đơn kèm thuyết minh ở Tiết 3 là minh chứng hữu hình thể hiện khả năng vận dụng kiến thức nên phù hợp với phương pháp đánh giá qua sản phẩm học tập.

  - **Bản nháp `098` (VD, giữ đáp án `D`):**
    - *Câu hỏi:* Để khắc phục đúng sai sót của hoạt động đánh giá thường xuyên ở **Tiết 1** và **Tiết 2**, giáo viên cần điều chỉnh theo phương án nào?
    - *A.* Thay hỏi – đáp và quan sát bằng hai bài kiểm tra viết ngắn 15 phút chấm điểm để dễ tổng hợp
    - *B.* Chỉ định nhóm học sinh giỏi trả lời mẫu ở Tiết 1 và giữ kín tiêu chí quan sát ở Tiết 2
    - *C.* Dời toàn bộ nhận xét Tiết 1 và Tiết 2 sang buổi cuối chủ đề để tổng hợp một lần cho gọn
    - *D.* Mở rộng lượt hỏi kèm phản hồi ở Tiết 1; công bố chỉ báo và dùng bảng kiểm ghi nhanh ở Tiết 2
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Ở Tiết 1, giáo viên cần phân bổ câu hỏi cho nhiều đối tượng và phản hồi hai chiều kịp thời thay vì chỉ gọi 3 học sinh bàn đầu rồi ghi điểm vội; ở Tiết 2, cần chuyển sang quan sát chính thức có công bố chỉ báo hành vi rõ ràng và dùng bảng kiểm ghi nhận ngay để khắc phục tính cảm tính và sai lệch trí nhớ.

  - **Bản nháp `099` (VD, giữ đáp án `B`):**
    - *Câu hỏi:* Xét theo quy trình đánh giá sản phẩm học tập và các nguyên tắc đánh giá định kì, hai chỉnh sửa thiết yếu nào cần áp dụng cho **Tiết 3** và **đề kiểm tra Tiết 4**?
    - *A.* Chấm poster theo mức độ sặc sỡ thẩm mĩ và giữ 100% trắc nghiệm thuật ngữ để tăng tốc độ chấm
    - *B.* Công bố tiêu chí nội dung, theo dõi tiến trình ở Tiết 3; phối hợp câu vận dụng trong đề Tiết 4
    - *C.* Hủy nhiệm vụ làm poster nhóm và chuyển Tiết 4 sang thi vấn đáp cá nhân toàn bộ 42 học sinh
    - *D.* Cho học sinh tự bình chọn poster đẹp nhất lấy điểm và giữ kín đáp án đề Tiết 4 sau khi chấm
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Ở Tiết 3, giáo viên thiếu khâu xây dựng – công bố tiêu chí ưu tiên tính chính xác khoa học và khâu theo dõi quá trình làm nhóm để tránh ỷ lại; ở Tiết 4, đề chỉ gồm trắc nghiệm nhớ thuật ngữ sẽ vi phạm tính toàn diện và phù hợp mục tiêu, nên cần phối hợp thêm câu hỏi thông hiểu – vận dụng thực tiễn bám yêu cầu cần đạt.

  - **Bản nháp `100` (VDC, giữ đáp án `C`):**
    - *Câu hỏi:* Để biến việc "nộp toàn bộ bản nháp vào 1 cặp" ở Tiết 4 thành **hồ sơ học tập thực chất** và khả thi với lớp 42 học sinh, giải pháp tối ưu nhất là gì?
    - *A.* Yêu cầu đóng quyển đủ mọi phiếu bài tập cả kì và đếm số trang để cho điểm đồng loạt nhanh chóng
    - *B.* Chỉ giữ lại bài đạt điểm cao nhất của mỗi nhóm để trưng bày cuối năm mà bỏ qua phần tự nhận xét
    - *C.* Chọn 2–3 minh chứng tiêu biểu kèm tự phản tư ngắn theo tiêu chí gọn rõ để thấy bước tiến
    - *D.* Giao nhóm trưởng thu giữ toàn bộ nháp của nhóm mình rồi tự cho điểm kín thay cho giáo viên
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Hồ sơ học tập không phải là "kho lưu trữ mọi thứ" mà là tập hợp minh chứng **có chọn lọc** gắn với tiêu chí đánh giá và hoạt động tự phản tư của người học (đánh giá như là hoạt động học tập). Giới hạn 2–3 minh chứng tiêu biểu kèm tự phản tư ngắn và tiêu chí tinh gọn giúp dung hòa giá trị phát triển năng lực với tính khả thi ở lớp đông 42 học sinh.
- **Trạng thái duyệt:**
  - `097`: `- [x] Đã duyệt & đã áp dụng vào chuong2.js`
  - `098`: `- [x] Đã duyệt & đã áp dụng vào chuong2.js`
  - `099`: `- [x] Đã duyệt & đã áp dụng vào chuong2.js`
  - `100`: `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

---

### Nhóm 3: `pp-hoi-dap-viet` (20 câu: 15 🟢 | 4 🟡 | 1 🟠 | 0 🔴)

#### Các câu 🟢 [ĐẠT] (15 câu)
`010` (L292), `012` (L354), `043` (L1331), `044` (L1362), `045` (L1394), `046` (L1425), `047` (L1456), `048` (L1487), `049` (L1519), `050` (L1551), `051` (L1583), `052` (L1615), `082` (L2561), `083` (L2593), `084` (L2625).

#### Chi tiết các câu 🟠 / 🟡

##### `COMM005-C2-MCQ-011`
- **ID / Vị trí:** `[chuong2.js:L323]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `TH` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi lí do cần phối hợp đa dạng phương pháp thay vì chỉ dựa vào kiểm tra viết.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (dẫn chiếu điều luật thừa):* Phương án nhiễu D, `explanation` (`L338`) và `optionRationales[3]` (`L343`) dẫn *Khoản 1, Điều 6 Thông tư 22/2021* không cần thiết cho câu hỏi lí thuyết phương pháp đánh giá.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L335`):** `"Vì quy định đánh giá hiện hành hạn chế tối đa việc dùng kiểm tra viết trong hoạt động ĐGTX ở lớp"`
  - **Dòng mới:** `"Vì kiểm tra viết chỉ đo được ở quy mô cá nhân nên không phù hợp tổ chức đồng loạt ở lớp đông"`
  - **Dòng cũ (`L338`):** `"...D sai quy định Điều 6 Thông tư 22/2021."`
  - **Dòng mới:** `"...D sai vì kiểm tra viết lại có ưu thế nổi bật là thuận lợi đánh giá đồng thời nhiều học sinh ở lớp học đông."`
  - **Dòng cũ (`L343`):** `"Sai: Khoản 1 Điều 6 Thông tư 22/2021 vẫn quy định viết là một trong các hình thức thực hiện ĐGTX song song với hỏi – đáp, thuyết trình, thực hành, thí nghiệm, sản phẩm."`
  - **Dòng mới:** `"Sai: Kiểm tra viết có ưu thế nổi bật trong đánh giá đồng thời số lượng lớn học sinh ở bối cảnh lớp học đông."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-013`
- **ID / Vị trí:** `[chuong2.js:L385]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống GV Hoá 10 liên tục gọi học sinh bàn đầu giơ tay nhanh sau 1 giây → đáp án khuyên chờ 3–5 giây và phân bổ đều.
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp):* Trùng gần như y hệt kịch bản *"chỉ gọi nhóm HS bàn đầu giơ tay nhanh"* với **`COMM005-C2-MCQ-051` (L1583, 🟢)**.
  - *Tiêu chí 1:* Mốc định lượng `"3–5 giây"` không xuất hiện trong `DGDG.tex` mục `2.2.3`.
- **Phương án đề xuất:** `[Viết lại]` — Chuyển sang tình huống VD bám sát `DGDG.tex` mục `2.2.3.4` **Bước 3 & Bước 4** (L1855–L1857: lắng nghe đầy đủ, tránh ngắt lời, khai thác câu trả lời để gợi ý/đặt câu hỏi nối tiếp).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Ngữ cảnh:* Trong tiết học môn Lịch sử lớp 10, mỗi khi học sinh mới trả lời được một nửa câu hỏi phân tích nguyên nhân sự kiện và hơi ngập ngừng, giáo viên lập tức ngắt lời, nói nốt phần giải thích đúng để kịp giáo án rồi chuyển ngay sang mục tiếp theo mà không nhận xét hay hỏi nối tiếp để kiểm tra mức độ hiểu của học sinh đó.
    - *Câu hỏi:* Theo quy trình năm bước thực hiện phương pháp hỏi – đáp, giáo viên đã vi phạm trực tiếp yêu cầu của bước nào và cần điều chỉnh ra sao?
    - *A.* Vi phạm Bước 1; nên hủy toàn bộ hoạt động hỏi – đáp để chuyển sang cho học sinh chép bài mẫu
    - *B.* Vi phạm Bước 2; nên hạ toàn bộ câu hỏi phân tích xuống câu hỏi đóng "Có/Không" để trả lời nhanh
    - *C.* Vi phạm Bước 3 và Bước 4; cần lắng nghe trọn ý, gợi mở và khai thác câu trả lời để điều chỉnh
    - *D.* Vi phạm Bước 5; nên lập tức tổ chức thêm bài kiểm tra viết 15 phút ngay giữa tiết hình thành bài
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Khi tổ chức hỏi – đáp (Bước 3), giáo viên cần lắng nghe đầy đủ câu trả lời của học sinh, tránh ngắt lời khi không cần thiết; đồng thời ở khâu khai thác thông tin đánh giá (Bước 4), sau mỗi câu trả lời cần nhận xét, gợi ý, bổ sung hoặc đặt câu hỏi nối tiếp để nắm rõ mức độ hiểu bài và điều chỉnh ngay hoạt động dạy học.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-014`
- **ID / Vị trí:** `[chuong2.js:L417]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Thiết kế bài kiểm tra cuối kì Ngữ văn 9 (90 phút) cân bằng giữa kiểm tra diện rộng đọc hiểu và đánh giá lập luận nghị luận.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (dẫn chiếu công văn thừa):* `explanation` (`L433`) và `source` (`L446`) dẫn `Công văn 7991/BGDĐT-GDTrH` (nằm ở Chương 3 L3335 chứ không nằm trong Chương 2 `2.2.1`), trong khi câu hỏi giải thích trọn vẹn bằng `DGDG.tex` mục `2.2.1.3–2.2.1.4` & Bảng 2.3.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L433`):** `"...và phù hợp định hướng Công văn 7991/BGDĐT-GDTrH (đáp án B)."`
  - **Dòng mới:** `"...và phát huy đồng thời thế mạnh của cả hai dạng thức kiểm tra viết (đáp án B)."`
  - **Dòng cũ (`L446`):** `"source": "Công văn 7991/BGDĐT-GDTrH; Giáo trình COMM005, ĐHSP Hà Nội — Chương 2"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-053`
- **ID / Vị trí:** `[chuong2.js:L1647]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống GV GDCD 8 hỏi 2 câu trong 3 phút đầu tiết và giao thảo luận nhóm 4 em trong bài.
- **Lỗi phát hiện:**
  - *Tiêu chí 2 (lệch câu dẫn – đáp án):* Câu dẫn (`L1655`) hỏi *"xét theo **mục đích** và hình thức tổ chức"*, nhưng đáp án A lại trả lời *"đầu giờ theo **thời điểm** kết hợp nhóm trong bài theo hình thức tổ chức và thời điểm"*.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L1655`):** `"question": "Cách tổ chức đánh giá của giáo viên đã kết hợp những dạng hỏi – đáp nào xét theo mục đích và hình thức tổ chức?",`
  - **Dòng mới:** `"question": "Cách tổ chức đánh giá của giáo viên đã kết hợp những dạng hỏi – đáp nào xét theo thời điểm tiến hành và hình thức tổ chức?",`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-074`
- **ID / Vị trí:** `[chuong2.js:L2308]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống GV Ngữ văn 9 tổ chức tự rà soát và nhận xét chéo đoạn văn nghị luận 200 chữ.
- **Lỗi phát hiện:**
  - *Tiêu chí 1 (dẫn chiếu Thông tư thừa):* `optionRationales[2]` (`L2328`) và `source` (`L2337`) dẫn thừa `Thông tư 27/2020 & 22/2021/TT-BGDĐT`; có thể dẫn thẳng cơ sở lí luận mục `2.1.1.5` (`DGDG.tex` L1360–L1369) và mục `1.4.2.2` (L852). *(Ghi chú thêm: câu này nghiêng về chủ đề tự đánh giá / đánh giá đồng đẳng hơn là kĩ thuật viết, có thể cân nhắc chuyển `sub` sang `hinh-thuc-dgtx-dgdk` nếu muốn phân loại tag sát hơn).*
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L2328`):** `"Sai: Mọi học sinh (kể cả từ cấp tiểu học theo Thông tư 27/2020) đều cần được hướng dẫn tự nhận xét và nhận xét bạn ở mức độ phù hợp, không chỉ dành cho nhóm khá giỏi."`
  - **Dòng mới:** `"Sai: Theo quan điểm đánh giá đa chiều, mọi học sinh đều cần được rèn luyện kĩ năng tự nhận xét và góp ý xây dựng cho bạn ở mức độ phù hợp, không chỉ dành cho nhóm khá giỏi."`
  - **Dòng cũ (`L2337`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 27/2020 & 22/2021/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1 & 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

---

### Nhóm 4: `pp-quan-sat` (20 câu: 16 🟢 | 3 🟡 | 0 🟠 | 1 🔴)

#### Các câu 🟢 [ĐẠT] (16 câu)
`015` (L449), `016` (L480), `017` (L511), `018` (L542), `054` (L1679), `055` (L1710), `056` (L1741), `057` (L1772), `058` (L1803), `061` (L1898), `085` (L2657), `086` (L2689), `087` (L2721), `088` (L2753), `090` (L2817), `091` (L2848).

#### Chi tiết các câu 🔴 / 🟡

##### `COMM005-C2-MCQ-059`
- **ID / Vị trí:** `[chuong2.js:L1834]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống GV KHTN 6 quan sát HS ngồi bồn chồn sau khi bị bạn trêu chọc nhưng ghi sổ liên lạc "lười học, thiếu ý thức kỉ luật".
- **Lỗi phát hiện:** *Tiêu chí 1 (dẫn chiếu thừa):* Trường `source` đính kèm `; Thông tư 22/2021/TT-BGDĐT` không cần thiết.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L1863`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 22/2021/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-060`
- **ID / Vị trí:** `[chuong2.js:L1866]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống GV GDTC lớp 5 (42 HS) quan sát đồng loạt bật xa tại chỗ không dùng bảng kiểm hay phân lượt.
- **Lỗi phát hiện:** *Tiêu chí 1 (dẫn chiếu thừa):* Trường `source` đính kèm `; Thông tư 27/2020/TT-BGDĐT` không cần thiết.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L1895`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 27/2020/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-062`
- **ID / Vị trí:** `[chuong2.js:L1930]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống GV Tập đọc lớp 2 nêu 3 yêu cầu trước khi nghe HS đọc diễn cảm và đánh dấu phiếu quan sát.
- **Lỗi phát hiện:** *Tiêu chí 1 (dẫn chiếu thừa):* Trường `source` đính kèm `; Thông tư 27/2020/TT-BGDĐT` không cần thiết.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L1959`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 27/2020/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-089`
- **ID / Vị trí:** `[chuong2.js:L2785]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống GV GDCD thấy HS im lặng nhìn xuống vở 3 phút → ghi "lười suy nghĩ, thiếu tinh thần hợp tác" → chốt Chưa đạt.
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp gần như hoàn toàn):* Trùng ~90% ý tưởng, mức độ (VDC) và đáp án cốt lõi với **`COMM005-C2-MCQ-059` (L1834, 🟡)** (cùng là lỗi suy diễn quy kết phẩm chất/ý thức từ biểu hiện bề ngoài thoáng qua, cùng hướng giải quyết mô tả trung lập + hỏi – đáp kiểm chứng).
- **Phương án đề xuất:** `[Thay thế]` — Câu VDC khai thác khía cạnh khác của `DGDG.tex` mục `2.2.2.4`–`2.2.2.5.b` (L1764–L1786): **tính thiếu nhất quán giữa nhiều người quan sát** do không thống nhất chỉ báo và công cụ ghi nhận.
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Ngữ cảnh:* Trong một buổi chấm thực hành đóng vai xử lí tình huống giao tiếp ở môn Hoạt động trải nghiệm, hai giáo viên cùng ngồi dự nhưng không trao đổi trước về các chỉ báo hành vi hay công cụ ghi nhận, mà chỉ dựa vào ấn tượng cá nhân. Sau buổi diễn, giáo viên thứ nhất đánh giá một nhóm "rất chủ động và sáng tạo", trong khi giáo viên thứ hai lại đánh giá nhóm đó "chưa tập trung, nói chen lời bạn".
    - *Câu hỏi:* Chẩn đoán nào chỉ ra đúng nguyên nhân cốt lõi làm giảm độ tin cậy của kết quả quan sát trên và giải pháp khắc phục đồng bộ nhất?
    - *A.* Thiếu chỉ báo hành vi rõ ràng và công cụ ghi nhận chung; cần thống nhất tiêu chí, bảng kiểm và tập huấn chấm thử
    - *B.* Dùng sai bối cảnh đóng vai có chủ đích; cần hủy thực hành nhóm và thay bằng kiểm tra viết tình huống trên giấy
    - *C.* Do hai giáo viên cùng quan sát một lúc gây nhiễu; nên chỉ cử một người dự theo cảm nhận chủ quan để dễ chốt điểm
    - *D.* Chưa quy đổi kết quả sang thang điểm 10; chỉ cần cộng trung bình nhận xét trái ngược của hai người để tăng công bằng
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Hạn chế lớn nhất của phương pháp quan sát là dễ chịu ảnh hưởng bởi tính chủ quan, dẫn đến thiếu nhất quán khi các người chấm thiếu tiêu chí rõ ràng và công cụ ghi nhận chung. Giải pháp đồng bộ là cụ thể hoá chỉ báo hành vi nghe – nhìn được, thống nhất bảng kiểm/thang đo và hiệu chuẩn cách ghi nhận giữa các người quan sát trước khi thực hiện.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

---

### Nhóm 5: `pp-san-pham-ho-so` (20 câu: 16 🟢 | 2 🟡 | 1 🟠 | 1 🔴)

#### Các câu 🟢 [ĐẠT] (16 câu)
`019` (L574), `020` (L605), `021` (L636), `022` (L667), `063` (L1962), `064` (L1993), `065` (L2024), `066` (L2055), `067` (L2086), `068` (L2117), `069` (L2148), `070` (L2180), `072` (L2244), `094` (L2944), `095` (L2976), `096` (L3007).

#### Chi tiết các câu 🔴 / 🟠 / 🟡

##### `COMM005-C2-MCQ-071`
- **ID / Vị trí:** `[chuong2.js:L2212]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống GV Lịch sử & Địa lí 9 giao làm video phóng sự di sản nhưng chỉ dặn "thật hay và sáng tạo", chấm cảm tính theo hình thức.
- **Lỗi phát hiện:** *Tiêu chí 1 (dẫn chiếu thừa):* Trường `source` đính kèm `; Thông tư 22/2021/TT-BGDĐT` không cần thiết.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L2241`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 22/2021/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-073`
- **ID / Vị trí:** `[chuong2.js:L2276]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** So sánh GV A (chấm 1 báo cáo thí nghiệm cuối chương) với GV B (chọn lọc 3 minh chứng kèm tự phản tư theo tiến trình).
- **Lỗi phát hiện:** *Tiêu chí 1 (dẫn chiếu thừa):* Trường `source` đính kèm `; Thông tư 22/2021/TT-BGDĐT` không cần thiết.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L2305`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2; Thông tư 22/2021/TT-BGDĐT"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 2"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-092`
- **ID / Vị trí:** `[chuong2.js:L2880]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `TH` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Bảng tổng hợp đặc trưng 4 dạng hồ sơ học tập, yêu cầu điền ô `(?)` của **Hồ sơ thành tích**.
- **Lỗi phát hiện:**
  - *Tiêu chí 2 (sai lệch học thuật so với `DGDG.tex`):* Trong bảng `context` của câu gốc, **Hồ sơ quá trình** bị mô tả là *"bản phác thảo, nhật kí làm việc, phản hồi và chỉnh sửa trong tiến trình thực hiện nhiệm vụ"* và **Hồ sơ mục tiêu** bị mô tả là *"minh chứng gắn trực tiếp với từng mục tiêu học tập cụ thể"*. Hai mô tả này **lệch với `DGDG.tex` mục `2.2.5.3` (L2005–L2007)** (và **mâu thuẫn trực tiếp** với chính `064` & `066` trong cùng file!):
    - Hồ sơ quá trình (`2.2.5.3`, L2005): *"ghi lại những gì đã học hoặc chưa học được về kiến thức, kĩ năng, thái độ, năng lực... và xác định cách điều chỉnh"*.
    - Hồ sơ mục tiêu (`2.2.5.3`, L2007): *"tự xây dựng mục tiêu học tập... nhìn nhận, phân tích, đối chiếu kết quả học tập của nhiều môn học với nhau... xây dựng kế hoạch nâng cao môn học muốn cải thiện"*.
  - *Tiêu chí 4 (trùng lặp):* Đáp án hỏi lại định nghĩa Hồ sơ thành tích vốn đã hỏi ở `066` & `072`.
- **Phương án đề xuất:** `[Viết lại]` — Chuẩn hoá 100% bảng theo `DGDG.tex` `2.2.5.3` (L2003–L2009) và đặt ô `(?)` vào **Hồ sơ mục tiêu**.
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Ngữ cảnh:* Bảng đối chiếu đặc trưng của bốn dạng hồ sơ học tập theo mục đích sử dụng:
      | Dạng hồ sơ | Trọng tâm minh chứng và mục đích |
      |---|---|
      | (1) Hồ sơ tiến bộ | Bài tập, sản phẩm, nhận xét qua nhiều thời điểm nhằm đánh giá bước tiến đạt được |
      | (2) Hồ sơ quá trình | Ghi lại những điều đã học hoặc chưa học được để điều chỉnh cách học, tìm hỗ trợ |
      | (3) Hồ sơ thành tích | Tổng hợp các kết quả nổi trội để khám phá năng khiếu và định hướng tự bồi dưỡng |
      | (4) Hồ sơ mục tiêu | (?) |
    - *Câu hỏi:* Nội dung nào điền chính xác vào ô `(?)` để hoàn thiện đặc trưng của **Hồ sơ mục tiêu** trong bảng trên?
    - *A.* Lưu giữ toàn bộ bản nháp thô và phiếu chấm điểm danh hằng ngày của cả lớp học
    - *B.* Chỉ tập hợp bằng khen, chứng chỉ giải thưởng nổi bật nhằm trưng bày vào cuối năm
    - *C.* Chứa riêng bảng điểm các bài kiểm tra định kì do giáo viên chủ nhiệm bảo quản kín
    - *D.* Đối chiếu kết quả nhiều môn học để tự đánh giá điểm mạnh, hạn chế và lập kế hoạch cải thiện
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Khác với hồ sơ tiến bộ theo dõi sự phát triển theo thời gian trong cùng một lĩnh vực, hồ sơ mục tiêu hướng tới việc phân tích, đối chiếu kết quả học tập giữa nhiều môn học khác nhau để người học tự nhận diện môn mạnh – môn còn hạn chế và xây dựng kế hoạch nâng cao năng lực học tập.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

##### `COMM005-C2-MCQ-093`
- **ID / Vị trí:** `[chuong2.js:L2912]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống môn Tiếng Anh lưu 4 bài viết tháng 9→12 kèm tự nhận xét → nhận diện **Hồ sơ tiến bộ**.
- **Lỗi phát hiện:**
  - *Tiêu chí 4 (trùng lặp trực tiếp):* Trùng dạng bài, mức độ (VD) và đáp án nhận diện **Hồ sơ tiến bộ** với **`COMM005-C2-MCQ-070` (L2180, 🟢)**.
  - *Tiêu chí 2 (sai lệch định nghĩa):* Phương án nhiễu D/`optionRationales[3]` định nghĩa sai Hồ sơ quá trình (*"tập trung vào bản nháp, nhật kí chỉnh sửa của một nhiệm vụ cụ thể"*), lệch với `DGDG.tex` `2.2.5.3` (L2005).
- **Phương án đề xuất:** `[Thay thế]` — Câu VD nhận diện đúng **Hồ sơ quá trình** (dạng hồ sơ duy nhất trong 4 dạng `2.2.5.3` chưa có câu tình huống riêng!) bám sát `DGDG.tex` L2005.
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Ngữ cảnh:* Sau mỗi chủ đề học tập, giáo viên hướng dẫn học sinh ghi chép ngắn vào sổ theo dõi cá nhân những kiến thức, kĩ năng, thái độ đã nắm vững và những nội dung còn chưa học được; kèm theo đó, học sinh tự xác định biện pháp điều chỉnh như đổi cách ghi nhớ, phân bổ thêm thời gian ôn tập hay tìm sự hỗ trợ từ giáo viên và bạn học.
    - *Câu hỏi:* Tập hồ sơ học tập trên thể hiện rõ nhất đặc trưng của dạng hồ sơ nào theo mục đích sử dụng?
    - *A.* Hồ sơ quá trình, vì theo dõi điều đã học/chưa học để kịp thời điều chỉnh cách học và tìm hỗ trợ
    - *B.* Hồ sơ thành tích, vì tuyển chọn riêng các sản phẩm xuất sắc nhất nhằm khám phá năng khiếu riêng
    - *C.* Hồ sơ mục tiêu, vì đối chiếu điểm tổng kết giữa nhiều môn học khác nhau để chọn hướng nghề nghiệp
    - *D.* Hồ sơ tiến bộ, vì tập hợp chuỗi bản nháp của một bài văn nghị luận qua nhiều lần chỉnh sửa
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Hồ sơ quá trình được tổ chức để học sinh tự theo dõi và ghi nhận những gì đã học được hoặc chưa học được về kiến thức, kĩ năng, thái độ, năng lực trong các môn học, hoạt động giáo dục và xác định cách điều chỉnh cụ thể (đổi cách học, dành thêm thời gian, nhờ giáo viên hoặc bạn hỗ trợ).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong2.js`

---

## 3. Kết quả áp dụng Lô 1 (`chuong2.js`)

- Đã cập nhật trọn bộ **36 câu** (`17 🔴 + 6 🟠 + 13 🟡`) vào [chuong2.js](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Ph%C3%A1t%20tri%E1%BB%83n%20ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20nh%C3%A0%20tr%C6%B0%E1%BB%9Dng/ptctnt-comm004-quiz/data/dggd/chuong2.js).
- Phân bố sau chỉnh sửa: **100 câu** | Đáp án **`25A – 25B – 25C – 25D`** | Nhận thức **`20 NB – 30 TH – 35 VD – 15 VDC`** | `sub`: `hinh-thuc-dgtx-dgdk: 35`, `van-ban-phap-li: 3`, `pp-hoi-dap-viet: 20`, `pp-quan-sat: 21`, `pp-san-pham-ho-so: 21`.
- Chuẩn hóa toàn bộ câu sửa/thay thế theo ràng buộc `scripts/audit-comm005.js` (không ghi tên tác giả/nhà giáo dục, không tham chiếu mục/bảng/hình trong `question`/`context`, không có từ cực đoan ở phương án nhiễu, 100% `misconceptionTags` hợp lệ kể cả `060` và `071`). Kiểm định lại: **0 lỗi** schema/tag/HTML/markdown/citation, **0 cảnh báo** độ dài/từ cực đoan/trùng lặp ở `chuong2.js` *(chỉ còn cảnh báo legacy `van-dung-cao` vốn áp dụng chung cả 3 chương)*.

---

## 4. Báo cáo rà soát chi tiết Lô 2 (`chuong1.js` — 100 MCQ)

- **Nguồn đối chiếu:** `C:\Users\Admin\OneDrive\Documents\HNUE\DGTGD\DGDG.tex` — Chương 1 *(Những vấn đề chung về đánh giá trong giáo dục)*: **dòng L144–L1283**.
- **Chế độ thực hiện:** Chỉ đọc và báo cáo — **chưa chỉnh sửa `data/dggd/chuong1.js`**.

### 4.1. Bảng tổng hợp nhanh Lô 2 (`chuong1.js`)

| Nhãn | Số lượng | Tỷ lệ | Ý nghĩa & Hướng xử lý |
| :--- | :---: | :---: | :--- |
| 🔴 **[LOẠI / THAY THẾ]** | **6** | **6%** | Trùng lặp nặng nội bộ trong `chuong1.js` → thay bằng câu mới phủ phần kiến thức Chương 1 còn thiếu. |
| 🟠 **[VIẾT LẠI]** | **1** | **1%** | Học thuộc lòng nguyên văn 5 từ trích từ Thông tư 22/2021 thay vì hỏi khái niệm lõi Chương 1 → viết lại toàn bộ. |
| 🟡 **[CHỈNH SỬA NHẸ]** | **7** | **7%** | Gắn sai `tag: "tt-27-22"`, dẫn chiếu máy móc Thông tư 22/2021, câu dẫn gần trùng (`056`↔`015`) hoặc lệch `optionRationales` (`099`). |
| 🟢 **[ĐẠT]** | **86** | **86%** | Bám sát Chương 1 `DGDG.tex`, chính xác học thuật, nhiễu cân bằng → giữ nguyên. |
| **Tổng cộng** | **100** | **100%** | Toàn bộ 14 câu 🔴/🟠/🟡 có phương án/bản nháp cụ thể (giữ nguyên đáp án & mức độ nhận thức) kèm ô duyệt bên dưới. |

### 4.2. Thống kê phân bố nhãn theo mảng nội dung (`sub`)

| Mảng nội dung (`sub`) | Tổng | 🟢 ĐẠT | 🟡 Sửa nhẹ | 🟠 Viết lại | 🔴 Thay thế |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `khai-niem` | 14 | 10 | 1 | 1 | 2 |
| `vai-tro-chuc-nang` | 14 | 14 | 0 | 0 | 0 |
| `nguyen-tac` | 14 | 10 | 2 | 0 | 2 |
| `loai-hinh` | 14 | 14 | 0 | 0 | 0 |
| `triet-li-xu-huong` | 15 | 11 | 3 | 0 | 1 |
| `nang-luc-pham-chat` | 15 | 14 | 0 | 0 | 1 |
| `quy-trinh-8-buoc` | 14 | 13 | 1 | 0 | 0 |
| **Tổng** | **100** | **86** | **7** | **1** | **6** |

### 4.3. Thống kê các nhóm lỗi phổ biến Lô 2 *(một câu có thể thuộc nhiều nhóm lỗi)*

| Nhóm lỗi | Số câu | Tỷ lệ | Danh sách ID |
| :--- | :---: | :---: | :--- |
| **1. Trùng lặp nội bộ trong `chuong1.js`** | **7** | **7%** | `040`↔`073`; `041`↔`009`; `051`↔`013/091/097`; `056`↔`015` *(cảnh báo gần trùng 86%)*; `078`↔`028`; `079`↔`027`; `094`↔`061`. |
| **2. Học vẹt câu chữ / dẫn chiếu máy móc Thông tư 22/2021 / gắn sai `tag: "tt-27-22"`** | **6** | **6%** | **Nặng (1 câu 🟠):** `077`.<br>**Nhẹ (5 câu 🟡):** `029, 037, 042, 075, 100`. |
| **3. Lỗi lệch `optionRationales` vs `options` / thuật ngữ ngoài Chương 1** | **1** | **1%** | `099` *(`options[3]` là "Đánh giá chẩn đoán đầu vào" nhưng `optionRationales[3]` giải thích "đánh giá định chuẩn nhóm")*. |

> **Ghi chú kỹ thuật bổ sung (`audit-comm005.js`):**
> - Phân bố `chuong1.js`: **`25A – 25B – 25C – 25D`**, nhận thức **`20 NB – 30 TH – 35 VD – 15 VDC`**.
> - Có **13 vị trí `misconceptionTags`** nằm ngoài tập 10 tag chuẩn của `scripts/audit-comm005.js` trên các câu 🟢 (`012`, `021`, `035`, `049`, `063`, `069`, `073`, `076`, `082`, `090`, `093` — các tag như `procedural-error`, `tradeoff-misjudgment`, `tradeoff-blindness`, `process-confusion`, `efficiency-error`, `validity-error`, `overgeneralization`, `reliability-error`) và 1 vị trí trên `029` (🟡). Khi bạn duyệt Lô 2, có thể chọn **chuẩn hóa luôn** toàn bộ 14 vị trí này về tập 10 tag hợp lệ (tương tự đã làm ở `060`, `071` của `chuong2.js`).

---

### 4.4. Danh sách rà soát chi tiết Lô 2 (`chuong1.js`)

#### Nhóm 1: `khai-niem` (14 câu: 10 🟢 | 1 🟡 | 1 🟠 | 2 🔴)

- **🟢 [ĐẠT] (10 câu):** `001` (L10), `002` (L41), `003` (L72), `023` (L701), `024` (L732), `025` (L763), `026` (L795), `027` (L826), `028` (L857), `076` (L2371).

##### `COMM005-C1-MCQ-029`
- **ID / Vị trí:** `[chuong1.js:L889]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống GV Ngữ văn 10 quan sát thảo luận nhưng lại trừ điểm phạt khi HS trả lời sai/nộp nháp chậm (`tag: "tt-27-22"`).
- **Lỗi phát hiện:** *Tiêu chí 1:* Gắn sai `tag: "tt-27-22"` và `optionRationales[0]` dẫn chiếu *"tinh thần Thông tư 22"*, trong khi trọng tâm là bản chất đánh giá hỗ trợ (`1.1.1.1`, L171–L181) và tính phát triển (`1.2.2.7`, L485–L493). Kèm `misconceptionTags[1]: "tradeoff-misjudgment"` ngoài tập 10 tag chuẩn.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`tag`):** `"tag": "tt-27-22",` → **Dòng mới:** `"tag": "ly-thuyet",`
  - **Dòng cũ (`optionRationales[0]`):** `"Sai: thay nhận xét quá trình bằng bài viết định kì làm mất tính đa dạng phương pháp và đi ngược tinh thần Thông tư 22."` → **Dòng mới:** `"Sai: thay nhận xét quá trình bằng bài viết định kì làm mất tính đa dạng phương pháp và bỏ lỡ cơ hội tư vấn, điều chỉnh kịp thời trong quá trình học."`
  - **Dòng cũ (`misconceptionTags[1]`):** `"tradeoff-misjudgment"` → **Dòng mới:** `"contextual-misapplication"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-077`
- **ID / Vị trí:** `[chuong1.js:L2402]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `NB` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Hỏi học thuộc lòng cụm 5 từ *"quan sát, theo dõi, trao đổi, kiểm tra và nhận xét"* trích từ định nghĩa Thông tư 22/2021 (`1.1.1.1`, L169), gắn `tag: "tt-27-22"`.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Học vẹt câu chữ Thông tư thay vì kiểm tra khái niệm nền tảng của Chương 1; hai `optionRationales[1,2]` cũng trích dẫn máy móc Thông tư 22/2021.
- **Phương án đề xuất:** `[Viết lại]` — Đổi `tag: "ly-thuyet"`, viết lại câu NB bám sát khái niệm **Kiểm tra (Testing)** ở `DGDG.tex` mục `1.1.1.2` (`L184–L190`).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Câu hỏi:* Trong khoa học giáo dục, bản chất cốt lõi của hoạt động **kiểm tra** được xác định là gì?
    - *A.* Quá trình lượng hoá thuộc tính tâm lí – giáo dục của người học bằng con số theo thước đo
    - *B.* Quá trình phân tích dữ liệu đa nguồn để phán đoán giá trị và ra quyết định quản lí lớp học
    - *C.* Kĩ thuật thu thập thông tin, bằng chứng thực tế về kết quả học tập làm căn cứ cho đánh giá
    - *D.* Phép thử gồm tập hợp câu hỏi chuẩn hoá dùng để xếp thứ hạng người học giữa các trường học
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Kiểm tra là hoạt động hay kĩ thuật thu thập thông tin, bằng chứng cụ thể về kiến thức, kĩ năng, thái độ của người học thông qua bài viết, quan sát hoặc hỏi – đáp nhằm làm căn cứ đối chiếu và đánh giá. Phương án A mô tả đo lường; B mô tả đánh giá; D mô tả hẹp về đề thi chuẩn hoá diện rộng.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-078`
- **ID / Vị trí:** `[chuong1.js:L2433]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống GV Địa lí chấm bài 45 phút, ghi điểm 0–10 xếp hạng rồi cho là hoàn tất đánh giá → nhầm đo lường với đánh giá.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng kịch bản và đáp án cốt lõi (`A`: dừng ở đo lường/điểm số mà chưa đánh giá) với **`COMM005-C1-MCQ-028` (L857, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát **5 khía cạnh cốt lõi của đánh giá trong giáo dục** (`DGDG.tex` mục `1.1.1.1`, `L175–L181`).
  - **Bản nháp mới (giữ đáp án `A`):**
    - *Ngữ cảnh:* Suốt một học kì, một giáo viên rất chịu khó thu thập minh chứng qua phiếu quan sát, bài tập nhóm và sản phẩm dự án của học sinh, nhưng cuối kì lại cất toàn bộ minh chứng vào tủ hồ sơ mà không phân tích xu hướng, không đối chiếu với mục tiêu bài học để rút ra điểm mạnh – điểm yếu hay đề xuất quyết định hỗ trợ học sinh.
    - *Câu hỏi:* Đối chiếu năm khía cạnh cốt lõi cấu thành khái niệm đánh giá trong giáo dục, giáo viên đã bỏ sót cụm khâu quyết định nào?
    - *A.* Phân tích và diễn giải thông tin, rút ra nhận định giá trị và đưa ra quyết định điều chỉnh
    - *B.* Thiết kế kế hoạch thu thập minh chứng và sử dụng đa dạng các phương pháp kiểm tra trên lớp
    - *C.* Thực hiện liên tục các phép thử định lượng trên quy mô lớp học để tạo ra số liệu điểm số
    - *D.* Tổ chức kiểm tra lại trên diện rộng nhằm đối sánh mặt bằng chất lượng với các trường khác
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Đánh giá trong giáo dục gồm năm khía cạnh cốt lõi: (1) quá trình có hệ thống, liên tục; (2) thu thập thông tin, bằng chứng; (3) phân tích và diễn giải thông tin; (4) rút ra nhận định, phán đoán; (5) ra quyết định cải tiến. Cất tủ minh chứng tức giáo viên mới làm khâu (2) mà bỏ sót ba khâu then chốt (3)–(4)–(5).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-079`
- **ID / Vị trí:** `[chuong1.js:L2465]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi phân biệt hai dạng trắc nghiệm tự luận và trắc nghiệm khách quan.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng ~90% kiến thức lõi và cả cấu trúc nhiễu với **`COMM005-C1-MCQ-027` (L826, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu TH khai thác đúng hai ý quan trọng chưa được hỏi ở `001–003, 027, 028` là **quan hệ một chiều kiểm tra – đánh giá (`1.1.1.2`, L190)** và **bản chất dữ liệu đo lường giáo dục (`1.1.1.3`, L200)**.
  - **Bản nháp mới (giữ đáp án `D`):**
    - *Câu hỏi:* Nhận định nào sau đây diễn giải đúng mối quan hệ giữa kiểm tra, đo lường và đánh giá trong khoa học giáo dục?
    - *A.* Đánh giá có thể tiến hành khách quan mà không cần thực hiện hoạt động kiểm tra thu thập thông tin
    - *B.* Dữ liệu thu được từ hoạt động đo lường trong giáo dục chỉ chấp nhận các con số định lượng chuẩn hoá
    - *C.* Mọi hoạt động kiểm tra thu thập dữ liệu trên lớp đều tự động tạo thành một kết luận đánh giá đầy đủ
    - *D.* Có thể kiểm tra mà không đánh giá, nhưng muốn đánh giá có căn cứ thì cần thông tin từ kiểm tra
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Trong thực tế dạy học, giáo viên có thể thu thập thông tin (kiểm tra) mà chưa đi đến đánh giá, nhưng muốn đánh giá có căn cứ khoa học thì nhất thiết phải kiểm tra trước. Ngoài ra, dữ liệu đo lường giáo dục không bó hẹp ở con số định lượng mà còn bao gồm cả thông tin định tính (mô tả, nhận xét).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

---

#### Nhóm 2: `vai-tro-chuc-nang` (14 câu: 14 🟢)

- **🟢 [ĐẠT] (14 câu):** `004` (L103), `005` (L134), `006` (L165), `030` (L921), `031` (L952), `032` (L983), `033` (L1014), `034` (L1045), `035` (L1077), `036` (L1109), `080` (L2496), `081` (L2527), `082` (L2559), `083` (L2591).

---

#### Nhóm 3: `nguyen-tac` (14 câu: 10 🟢 | 2 🟡 | 0 🟠 | 2 🔴)

- **🟢 [ĐẠT] (10 câu):** `007` (L197), `008` (L228), `009` (L259), `038` (L1172), `039` (L1203), `043` (L1330), `073` (L2276), `084` (L2622), `085` (L2653), `086` (L2685).

##### `COMM005-C1-MCQ-037`
- **ID / Vị trí:** `[chuong1.js:L1141]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `NB` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi nội dung **không** thuộc các yêu cầu cốt lõi của đánh giá học sinh theo định hướng phát triển phẩm chất và năng lực (`tag: "tt-27-22"`).
- **Lỗi phát hiện:** *Tiêu chí 1:* `tag` và 4 `optionRationales` viện dẫn máy móc *"Thông tư 22/2021/TT-BGDĐT"* thay vì lập luận từ nền tảng khoa học nguyên tắc đánh giá tại `DGDG.tex` mục `1.2.2` (`L412–L426`) và `1.2.2.7` (`L485–L493`).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`tag`):** `"tag": "tt-27-22",` → **Dòng mới:** `"tag": "ly-thuyet",`
  - **Dòng cũ (`optionRationales[0]`):** `"Đúng: Thông tư 22/2021/TT-BGDĐT quy định rõ không so sánh học sinh này với học sinh khác nên phương án này không thuộc yêu cầu."` → **Dòng mới:** `"Đúng: Nguyên tắc đánh giá vì sự tiến bộ và tính phát triển yêu cầu không so sánh học sinh này với học sinh khác để gây áp lực cạnh tranh."`
  - **Dòng cũ (`optionRationales[1]`):** `"Sai: đây là yêu cầu cốt lõi về định hướng phát triển và động viên học sinh trong Thông tư 22."` → **Dòng mới:** `"Sai: đánh giá vì sự tiến bộ và động viên sự cố gắng của học sinh là nguyên tắc cốt lõi của đánh giá hiện đại."`
  - **Dòng cũ (`optionRationales[3]`):** `"Sai: đa dạng hoá phương pháp, công cụ và kết hợp đánh giá thường xuyên với định kì là quy định chính thức."` → **Dòng mới:** `"Sai: đa dạng hóa phương pháp, công cụ và kết hợp đánh giá quá trình với tổng kết là yêu cầu nền tảng của nguyên tắc đánh giá."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-040`
- **ID / Vị trí:** `[chuong1.js:L1234]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống chấm luận Ngữ văn 4 lớp 11 chênh 2,5 điểm giữa 2 GV → tiêu chí rõ ràng, rọc phách ẩn danh, thống nhất chấm mẫu.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng ~90% tình huống, môn học, mức chênh điểm (2,0–2,5 điểm) và đáp án cốt lõi với **`COMM005-C1-MCQ-073` (L2276, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD về **nguyên tắc đảm bảo tính toàn diện (`DGDG.tex` mục `1.2.2.4`, `L461–L467`)** (mảng hiện chưa có câu tình huống riêng trong `nguyen-tac`).
  - **Bản nháp mới (giữ đáp án `C`):**
    - *Ngữ cảnh:* Trong một học kì dạy môn Khoa học tự nhiên lớp 7, giáo viên chỉ sử dụng bài kiểm tra trắc nghiệm ghi nhớ khái niệm và công thức để đánh giá học sinh, bỏ qua việc theo dõi kĩ năng thao tác thí nghiệm, khả năng giao tiếp – hợp tác nhóm và thái độ trung thực khi ghi chép số liệu thực hành.
    - *Câu hỏi:* Cách làm của giáo viên vi phạm trực tiếp nhất nguyên tắc đánh giá nào và cần điều chỉnh theo hướng nào?
    - *A.* Tính khách quan; cần chuyển toàn bộ câu hỏi trắc nghiệm sang đề thi tự luận đóng cuối học kì
    - *B.* Tính hiệu quả; cần tăng số bài trắc nghiệm ngắn mỗi tuần để theo dõi sát tốc độ ghi nhớ của lớp
    - *C.* Tính toàn diện; cần phối hợp nhiều phương pháp và tiêu chí bao quát cả kĩ năng, năng lực, phẩm chất
    - *D.* Tính bảo mật; cần giữ kín danh sách các câu hỏi trắc nghiệm công thức giữa các lớp cùng khối
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Nguyên tắc đảm bảo tính toàn diện đòi hỏi đánh giá phải bao quát cả kiến thức, kĩ năng, thái độ, ý chí, năng lực và phẩm chất thay vì giới hạn ở trí nhớ kiến thức; do đó giáo viên cần phối hợp đa dạng phương pháp và công cụ có tiêu chí rõ ràng cho từng phương diện.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-041`
- **ID / Vị trí:** `[chuong1.js:L1266]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống môn Công nghệ 9 ngại chấm thực hành lắp mạch điện → đổi sang trắc nghiệm viết lí thuyết thuần tuý.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp công thức):* Trùng 100% mô-típ sư phạm, độ khó (VDC) và hướng giải pháp với **`COMM005-C1-MCQ-009` (L259, 🟢)** *(cả hai đều: ngại chấm thực hành tốn giờ/dễ tranh cãi → đổi sang trắc nghiệm giấy → chẩn đoán đánh đổi tính mục tiêu lấy tiện chấm → thực hành + bảng kiểm)*.
- **Phương án đề xuất:** `[Thay thế]` — Câu VDC cân bằng **sự thường xuyên – có hệ thống (`1.2.2.5`)**, **tính toàn diện (`1.2.2.4`)** và **tính hiệu quả (`1.2.2.6`)**.
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Ngữ cảnh:* Giữa học kì I, nhiều giáo viên trong cùng một khối lớp tổ chức kiểm tra ngẫu hứng khi thấy còn dư thời gian tiết học, dẫn đến có tuần học sinh phải làm tới năm bài kiểm tra dồn dập trong khi những tuần khác không có bất kì phản hồi nào; nội dung kiểm tra giữa các bài thường xuyên trùng lặp nhưng lại thiếu hẳn minh chứng về hợp tác và thái độ học tập.
    - *Câu hỏi:* Cách tổ chức trên vi phạm đồng thời cặp nguyên tắc nào và hướng khắc phục tối ưu nhất ở cấp tổ chuyên môn là gì?
    - *A.* Vi phạm tính khách quan và bảo mật; cần thống nhất dùng chung một ngân hàng đề thi trắc nghiệm kín
    - *B.* Vi phạm tính hệ thống và tính hiệu quả; cần lập kế hoạch đánh giá từ đầu kì, tinh gọn công cụ trùng lặp
    - *C.* Vi phạm tính phát triển và bối cảnh thực tiễn; cần huỷ bỏ mọi bài kiểm tra định kì trong học kì I
    - *D.* Vi phạm đặc thù môn học và tính công bằng; cần giao riêng từng giáo viên tự ấn định lịch kiểm tra lớp mình
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Kiểm tra ngẫu hứng, lúc dồn dập lúc bỏ trống vi phạm nguyên tắc thường xuyên và có hệ thống (đòi hỏi lập kế hoạch, quy trình rõ ràng từ đầu khóa học); kiểm tra trùng lặp gây quá tải mà không thu thêm thông tin mới vi phạm nguyên tắc tính hiệu quả. Hướng khắc phục tối ưu là lập kế hoạch đánh giá đồng bộ từ đầu kì, phân bổ đều và tích hợp công cụ tinh gọn để bao quát cả hợp tác và thái độ (tính toàn diện).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-042`
- **ID / Vị trí:** `[chuong1.js:L1298]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống GV Tiếng Anh 4 tổ chức 6 bài kiểm tra từ vựng trùng lặp trong 2 tuần → vi phạm tính hiệu quả (`tag: "tt-27-22"`).
- **Lỗi phát hiện:** *Tiêu chí 1:* Gắn sai `tag: "tt-27-22"` trong khi câu hỏi hoàn toàn thuộc lí luận nguyên tắc tính hiệu quả (`DGDG.tex` mục `1.2.2.6`, `L477–L483`).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`tag`):** `"tag": "tt-27-22",` → **Dòng mới:** `"tag": "ly-thuyet",`
  - **Dòng cũ (`source`):** `"Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 1"` → **Dòng mới:** `"Giáo trình Đánh giá trong giáo dục (DGDG), ĐHSP Hà Nội — Chương 1, mục 1.2.2.6"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

---

#### Nhóm 4: `loai-hinh` (14 câu: 14 🟢)

- **🟢 [ĐẠT] (14 câu):** `010` (L291), `011` (L322), `012` (L353), `044` (L1362), `045` (L1393), `046` (L1424), `047` (L1455), `048` (L1486), `049` (L1518), `050` (L1550), `074` (L2308), `087` (L2717), `088` (L2748), `089` (L2779).

---

#### Nhóm 5: `triet-li-xu-huong` (15 câu: 11 🟢 | 3 🟡 | 0 🟠 | 1 🔴)

- **🟢 [ĐẠT] (11 câu):** `013` (L385), `014` (L416), `015` (L447), `052` (L1613), `053` (L1644), `054` (L1675), `055` (L1706), `057` (L1770), `090` (L2811), `091` (L2842), `097` (L3033).

##### `COMM005-C1-MCQ-051`
- **ID / Vị trí:** `[chuong1.js:L1582]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Hỏi triết lí nằm ở tầng đáy của kim tự tháp đánh giá **truyền thống**.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp dày đặc):* Cùng khai thác riêng mô hình kim tự tháp (`Hình 1.4`) vốn đã có tới 3 câu khác giữ lại (`013` NB, `091` TH, `097` VD).
- **Phương án đề xuất:** `[Thay thế]` — Câu NB khái quát **7 xu hướng đổi mới kiểm tra, đánh giá hiện nay** (`DGDG.tex` mục `1.4.2`, `L844–L880`).
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Câu hỏi:* Nhận định nào sau đây **không** phản ánh đúng một trong bảy xu hướng đổi mới kiểm tra, đánh giá kết quả giáo dục hiện nay?
    - *A.* Chuyển dịch từ chú trọng đánh giá tổng kết sang tăng cường đánh giá quá trình gắn với dạy học
    - *B.* Thu hẹp vai trò của phản hồi định tính để tập trung xếp hạng điểm số định lượng giữa học sinh
    - *C.* Tăng cường tự đánh giá, đánh giá đồng đẳng và tích hợp công nghệ hỗ trợ cá nhân hoá việc học
    - *D.* Chuyển vai trò giáo viên từ người chấm điểm một chiều sang người hướng dẫn học sinh tự điều chỉnh
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Bảy xu hướng đổi mới kiểm tra, đánh giá hiện nay gồm: đánh giá dựa trên năng lực; tăng cường tự đánh giá và đánh giá đồng đẳng; tăng cường vai trò của phản hồi hướng dẫn; sử dụng đa dạng, linh hoạt phương pháp; tích hợp công nghệ; chuyển đổi vai trò giáo viên; và chuyển từ đánh giá tổng kết sang đánh giá quá trình. Phương án B đi ngược trực tiếp xu hướng tăng cường phản hồi và chú trọng đánh giá quá trình.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-056`
- **ID / Vị trí:** `[chuong1.js:L1738]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Câu dẫn *"Hoạt động của giáo viên trong tình huống trên thể hiện rõ nhất triết lí đánh giá nào?"*
- **Lỗi phát hiện:** *Tiêu chí 2/4:* `scripts/audit-comm005.js` cảnh báo **`Near-duplicate MCQ (86%): COMM005-C1-MCQ-015 vs COMM005-C1-MCQ-056`** do hai câu dẫn gần giống từng chữ.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`question`):** `"Hoạt động của giáo viên trong tình huống trên thể hiện rõ nhất triết lí đánh giá nào?"`
  - **Dòng mới:** `"Xét theo chủ thể dẫn dắt và mục đích sử dụng kết quả phiếu bài tập giữa chủ đề, việc làm của giáo viên Toán phản ánh trực tiếp triết lí nào?"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-075`
- **ID / Vị trí:** `[chuong1.js:L2339]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống GV Toán 8 kiểm tra 15 phút mỗi tuần, công bố xếp hạng và bắt chép lời giải mẫu.
- **Lỗi phát hiện:** *Tiêu chí 1:* `optionRationales[0]` dẫn chiếu máy móc *"Thông tư 22/2021/TT-BGDĐT vẫn quy định đánh giá thường xuyên bằng điểm số..."* thay vì lập luận theo lí thuyết `1.4.1.2` (`DGDG.tex` L811–L815).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`optionRationales[0]`):** `"Sai: Thông tư 22/2021/TT-BGDĐT vẫn quy định đánh giá thường xuyên bằng điểm số kết hợp nhận xét ở các môn đánh giá bằng nhận xét kết hợp điểm số như Toán."`
  - **Dòng mới:** `"Sai: Đánh giá quá trình không cấm sử dụng điểm số khi đi kèm phản hồi điều chỉnh; sai sót nằm ở việc chỉ xếp hạng công khai và bắt chép mẫu thay vì giúp học sinh hiểu lỗi."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

##### `COMM005-C1-MCQ-099`
- **ID / Vị trí:** `[chuong1.js:L3101]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Câu hỏi trong chùm `COMM005-C1-SET-01` về hoạt động công bố Rubric và tự sửa lỗi của GV C.
- **Lỗi phát hiện:** *Tiêu chí 2 (lệch giải thích so với phương án):* `options[3]` ghi *"Đánh giá chẩn đoán đầu vào; giáo viên yêu cầu học sinh xếp hạng sản phẩm của bạn..."*, nhưng `optionRationales[3]` lại giải thích *"Sai: đánh giá định chuẩn nhóm nhằm xếp hạng cạnh tranh..."* (không khớp chữ *"chẩn đoán đầu vào"* ở phương án D).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`optionRationales[3]`):** `"Sai: đánh giá định chuẩn nhóm nhằm xếp hạng cạnh tranh giữa học sinh, trái ngược với bản chất tự điều chỉnh của Đánh giá như là hoạt động học tập."`
  - **Dòng mới:** `"Sai: đánh giá chẩn đoán đầu vào diễn ra trước quá trình dạy học để nhận diện nền tảng xuất phát; đồng thời yêu cầu xếp hạng sản phẩm của bạn trái với bản chất tự điều chỉnh của Đánh giá như là hoạt động học tập."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

---

#### Nhóm 6: `nang-luc-pham-chat` (15 câu: 14 🟢 | 0 🟡 | 0 🟠 | 1 🔴)

- **🟢 [ĐẠT] (14 câu):** `016` (L479), `017` (L511), `018` (L542), `019` (L574), `058` (L1802), `059` (L1833), `060` (L1864), `061` (L1895), `062` (L1927), `063` (L1959), `064` (L1991), `065` (L2023), `092` (L2874), `093` (L2906).

##### `COMM005-C1-MCQ-094`
- **ID / Vị trí:** `[chuong1.js:L2938]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống HS lớp 7 quên vở bài tập và chưa chuẩn bị việc nhóm → GV kết luận ngay "chưa đạt" phẩm chất chăm chỉ, trách nhiệm cả kì.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp ~95%):* Trùng gần như hoàn toàn kịch bản, đối tượng phẩm chất trách nhiệm và đáp án cốt lõi (vi phạm nguyên tắc *"Đa nguồn – Đa thời điểm"*) với **`COMM005-C1-MCQ-061` (L1895, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD khai thác **Nguyên tắc 1 — Đánh giá gắn với 3 nhóm bối cảnh (cá nhân, xã hội/cộng đồng, nghề nghiệp/khoa học)** tại `DGDG.tex` mục `1.5.3.1` (`L1022–L1048`).
  - **Bản nháp mới (giữ đáp án `B`):**
    - *Ngữ cảnh:* Trong chủ đề Thống kê và xác suất môn Toán, giáo viên giao bài toán: *"Dựa trên bảng số liệu lượng mưa trung bình 10 năm qua tại địa phương em đang sống, hãy vẽ biểu đồ và dự báo tháng có nguy cơ ngập lụt cao nhất để khuyến cáo người dân phòng tránh"*.
    - *Câu hỏi:* Đối chiếu nguyên tắc đánh giá năng lực gắn với bối cảnh, nhiệm vụ trên thuộc nhóm bối cảnh nào và nhằm mục đích cốt lõi gì?
    - *A.* Bối cảnh cá nhân; giúp học sinh tự rèn thói quen quản lí thời gian sinh hoạt hằng ngày
    - *B.* Bối cảnh xã hội hoặc cộng đồng; đánh giá năng lực mô hình hoá gắn trách nhiệm cộng đồng
    - *C.* Bối cảnh nghề nghiệp giả định; kiểm tra kĩ năng tái hiện quy trình thu thập số liệu khí tượng
    - *D.* Bối cảnh hàn lâm thuần tuý; đánh giá tốc độ áp dụng công thức tính trung bình cộng đã học
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Đánh giá năng lực thường đặt học sinh vào ba nhóm bối cảnh: cá nhân, xã hội/cộng đồng và nghề nghiệp/khoa học. Bài toán về ngập lụt và khuyến cáo người dân phòng tránh gắn trực tiếp với bối cảnh xã hội/cộng đồng, hướng tới đánh giá năng lực mô hình hoá toán học gắn với trách nhiệm cộng đồng.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

---

#### Nhóm 7: `quy-trinh-8-buoc` (14 câu: 13 🟢 | 1 🟡 | 0 🟠 | 0 🔴)

- **🟢 [ĐẠT] (13 câu):** `020` (L606), `021` (L637), `022` (L669), `066` (L2055), `067` (L2086), `068` (L2117), `069` (L2148), `070` (L2180), `071` (L2212), `072` (L2244), `095` (L2970), `096` (L3001), `098` (L3067).

##### `COMM005-C1-MCQ-100`
- **ID / Vị trí:** `[chuong1.js:L3135]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Câu tổng hợp chùm `COMM005-C1-SET-01` đề xuất phương án cải tiến học kì II cho tổ chuyên môn.
- **Lỗi phát hiện:** *Tiêu chí 1:* `optionRationales[0]` và `optionRationales[3]` viện dẫn *"quy định pháp quy bắt buộc của Thông tư 22/2021/TT-BGDĐT"* thay vì lập luận từ mô hình kết hợp ba triết lí (`1.4.1`, Hình 1.4) và khép kín quy trình 8 bước (`1.3.7–1.3.8`).
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`optionRationales[0]`):** `"Sai: cắt bỏ đánh giá định kì giữa kì và cuối kì là trái quy định pháp quy bắt buộc của Thông tư 22/2021/TT-BGDĐT."`
  - **Dòng mới:** `"Sai: cắt bỏ đánh giá định kì sẽ làm mất chức năng xác nhận mức độ đạt chuẩn sau một giai đoạn học tập trong mô hình kết hợp ba triết lí đánh giá."`
  - **Dòng cũ (`optionRationales[3]`):** `"Đúng: kết hợp đồng bộ quy định Thông tư 22/2021, triết lí đánh giá hiện đại (Chương 1), phối hợp đánh giá thường xuyên – định kì (Chương 2) và công cụ Rubric, bảng kiểm (Chương 3)."`
  - **Dòng mới:** `"Đúng: kết hợp cân đối giữa đánh giá thường xuyên và định kì theo mô hình ba triết lí đánh giá hiện đại, đồng thời khép kín Bước 7–8 bằng phản hồi cụ thể, công cụ Rubric/bảng kiểm và hỗ trợ phân hóa."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong1.js`

---

### 4.5. Kết quả áp dụng Lô 2 (`chuong1.js`)

- Đã cập nhật trọn bộ **14 câu** (`6 🔴 + 1 🟠 + 7 🟡`) theo chuẩn văn phong đề thi đại học (lược bỏ dẫn chiếu `"của Chương 1"`, `"Thông tư 22/2021"` thừa, khử cảnh báo gần trùng `015`↔`056`) và chuẩn hóa **15 vị trí `misconceptionTags`** ngoài tập chuẩn trên 11 câu 🟢 (`012, 021, 035, 049, 063, 069, 073, 076, 082, 090, 093`) vào [chuong1.js](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Ph%C3%A1t%20tri%E1%BB%83n%20ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20nh%C3%A0%20tr%C3%B0%E1%BB%9Dng/ptctnt-comm004-quiz/data/dggd/chuong1.js).
- Phân bố sau chỉnh sửa: **100 câu** | Đáp án **`25A – 25B – 25C – 25D`** | Nhận thức **`20 NB – 30 TH – 35 VD – 15 VDC`** | `sub`: `khai-niem: 14`, `vai-tro-chuc-nang: 14`, `nguyen-tac: 14`, `loai-hinh: 14`, `triet-li-xu-huong: 15`, `nang-luc-pham-chat: 15`, `quy-trinh-8-buoc: 14`.
- Kiểm định lại bằng `scripts/audit-comm005.js` và bộ kiểm tra tự động: **0 lỗi** schema/tag/doc-ref/từ cực đoan/độ dài/LaTeX, **0 cảnh báo** `Near-duplicate` ở `COMM005-C1` *(chỉ còn cảnh báo legacy `van-dung-cao` áp dụng chung cả 3 chương)*.

---

## 5. Báo cáo rà soát chi tiết Lô 3 (`chuong3.js` — 100 MCQ)

- **Nguồn đối chiếu:** `C:\Users\Admin\OneDrive\Documents\HNUE\DGTGD\DGDG.tex` — Chương 3 *(Xây dựng công cụ và lập kế hoạch đánh giá trong giáo dục)*: **dòng L2072–L4469**.
- **Chế độ thực hiện:** Chỉ đọc và báo cáo — **chưa chỉnh sửa `data/dggd/chuong3.js`**.
- **Chuẩn văn phong đề xuất:** Toàn bộ 25 bản nháp (`24 🔴 + 1 🟠`) bên dưới được biên soạn theo **văn phong bài kiểm tra đại học** (trang trọng, gãy gọn, khách quan; không dẫn chiếu mục/chương/bảng/hình trong câu dẫn; không dùng tên tác giả; không dùng từ cực đoan ở phương án nhiễu; cân bằng độ dài 4 phương án; không dùng cú pháp LaTeX `$...$`).

### 5.1. Bảng tổng hợp nhanh Lô 3 (`chuong3.js`)

| Nhãn | Số lượng | Tỷ lệ | Ý nghĩa & Hướng xử lý |
| :--- | :---: | :---: | :--- |
| 🔴 **[LOẠI / THAY THẾ]** | **24** | **24%** | 10 câu lạc Chương 1 (`quy-trinh-8-buoc` sai mã `sub`, bỏ trắng mục `3.2`), 3 câu kiến thức ngoài `DGDG.tex` (*Rubric phân tích vs tổng thể*, *Kĩ thuật 3×3*, *Bài tập 1 phút*), 11 câu trùng lặp nội bộ nặng → thay bằng câu mới bám sát Chương 3 `DGDG.tex`. |
| 🟠 **[VIẾT LẠI]** | **1** | **1%** | Trùng cặp câu tự luận mở *giả định / hành động* với `028`, `037` → viết lại chuyển sang cặp *lấy thông tin / hỏi ý kiến*. |
| 🟡 **[CHỈNH SỬA NHẸ]** | **7** | **7%** | Sửa 3 `misconceptionTags` ngoài tập chuẩn (`037, 038, 050`), xóa dẫn chiếu thừa `Công văn 7991` (`007, 038`), bỏ chữ `"phân tích"` ngoài giáo trình trong cụm `"Rubric phân tích"` (`018, 085, 100`). |
| 🟢 **[ĐẠT]** | **68** | **68%** | Bám sát Chương 3 `DGDG.tex`, chính xác học thuật, nhiễu cân bằng → giữ nguyên. |
| **Tổng cộng** | **100** | **100%** | Toàn bộ 32 câu 🔴/🟠/🟡 đều có bản nháp hoặc dòng sửa cụ thể (giữ nguyên đáp án & mức độ nhận thức) kèm ô duyệt bên dưới. |

### 5.2. Thống kê phân bố nhãn theo mảng nội dung (`sub`)

| Mảng nội dung (`sub`) | Tổng | 🟢 ĐẠT | 🟡 Sửa nhẹ | 🟠 Viết lại | 🔴 Thay thế |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `quy-trinh-8-buoc` → đổi sang **`lap-ke-hoach`** | 10 | 0 | 0 | 0 | 10 |
| `cau-hoi-ktdg` | 28 | 22 | 3 | 1 | 2 |
| `bai-tap-de-kt` | 22 | 17 | 1 | 0 | 4 |
| `cong-cu-qua-trinh` | 40 | 29 | 3 | 0 | 8 |
| **Tổng** | **100** | **68** | **7** | **1** | **24** |

### 5.3. Thống kê các nhóm lỗi phổ biến Lô 3 *(một câu có thể thuộc nhiều nhóm lỗi)*

| Nhóm lỗi | Số câu | Tỷ lệ | Danh sách ID |
| :--- | :---: | :---: | :--- |
| **1. Lạc chương sang Chương 1 (`Mục 1.3` — Quy trình 8 bước) & sai mã `sub`** | **10** | **10%** | `020, 021, 022, 023, 024, 065, 066, 067, 068, 069` *(khiến mục `lap-ke-hoach` của Chương 3 hiện có **0 câu**!)*. |
| **2. Trùng lặp nội bộ trong `chuong3.js`** | **12** | **12%** | `041`↔`010/084`; `043`↔`042`; `044`↔`011`; `059`↔`018`; `060`↔`098`; `072`↔`056`; `079`↔`029/096`; `081`↔`028/037`; `083`↔`046`; `087`↔`055`; `093`↔`051`; `095`↔`080`. |
| **3. Kiến thức / thuật ngữ ngoài `DGDG.tex` (0–1 hit toàn văn)** | **6** | **6%** | **Nặng (3 🔴):** `054` *(Rubric phân tích vs tổng thể)*; `057` *(Kĩ thuật 3×3)*; `063` *(Bài tập 1 phút)*.<br>**Nhẹ (3 🟡):** `018, 085, 100` *(dùng cụm "Rubric phân tích")*. |
| **4. `misconceptionTags` ngoài tập chuẩn / dẫn chiếu CV 7991 thừa / LaTeX thô** | **5** | **5%** | `007, 038` *(CV 7991)*; `037, 038` *(`surface-cue-trap`)*; `050` *(`validity-reliability-tradeoff`)*; `060` *(LaTeX `$5 \times 4 = 20$`)*. |

> **Ghi chú kỹ thuật:**
> - Toàn bộ 100 câu trong `chuong3.js` hiện có phân bố **`25A – 25B – 25C – 25D`** và **`20 NB – 30 TH – 35 VD – 15 VDC`**.
> - Mọi bản nháp đề xuất bên dưới đều **bảo toàn đúng chữ cái đáp án và mức độ nhận thức** của câu gốc. Khi duyệt và áp dụng `020–024, 065–069` sang `sub: "lap-ke-hoach"`, toàn bộ 100 câu Chương 3 sẽ hợp lệ 100% với `src/data/subjects.js`.

---

### 5.4. Danh sách rà soát chi tiết Lô 3 (`chuong3.js`)

#### Nhóm 1: `quy-trinh-8-buoc` → chuyển sang `lap-ke-hoach` (10 câu: 0 🟢 | 0 🟡 | 0 🟠 | 10 🔴)

> **Vấn đề chung:** Toàn bộ 10 câu (`020, 021, 022, 023, 024, 065, 066, 067, 068, 069`) gắn mã `sub: "quy-trinh-8-buoc"` **không hợp lệ** với `chuong3` trong `src/data/subjects.js`, đồng thời lặp lại kiến thức **Mục 1.3 (Quy trình đánh giá 8 bước)** đã có đầy đủ ở `chuong1.js`. Đáng chú ý, `DGDG.tex` mục `3.2.1` (`L4115`) nhấn mạnh cần phân biệt rõ *quy trình tiến hành đánh giá* (Chương 1) với *bốn bước lập kế hoạch đánh giá cho cả chủ đề* (Chương 3).

##### `COMM005-C3-MCQ-020`
- **ID / Vị trí:** `[chuong3.js:L607]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi vì sao Bước 1 (Xác định mục đích) phải đặt trước Bước 3 (Lựa chọn phương pháp) trong quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc hẳn sang Chương 1 (`1.3.1 & 1.3.3`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` (`L4115`) phân biệt bản chất lập kế hoạch đánh giá chủ đề với quy trình tiến hành một hoạt động đánh giá.
  - **Bản nháp mới (giữ đáp án `A`, mức `TH`):**
    - *Câu hỏi:* Nhận định nào sau đây phân biệt đúng bản chất giữa **lập kế hoạch đánh giá một chủ đề** và **quy trình thực hiện một hoạt động đánh giá**?
    - *A.* Lập kế hoạch thiết kế khung tổng thể cho cả chủ đề; quy trình nêu các bước triển khai từng hoạt động đánh giá
    - *B.* Lập kế hoạch chỉ áp dụng cho kiểm tra cuối học kì; quy trình chỉ áp dụng cho quan sát thường xuyên trên lớp
    - *C.* Lập kế hoạch thay thế khâu biên soạn công cụ đánh giá; quy trình tập trung thống kê điểm số định lượng cuối kì
    - *D.* Lập kế hoạch do ban giám hiệu phê duyệt cố định; quy trình do học sinh tự xây dựng và chấm điểm đồng đẳng
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Quy trình đánh giá gồm các bước chung để tiến hành một hoạt động đánh giá cụ thể. Trong khi đó, lập kế hoạch đánh giá chủ đề là thao tác thiết kế một bản kế hoạch tổng thể (thường trình bày dạng bảng/ma trận), nhằm liệt kê, dự kiến, bố trí và tổng hợp đồng bộ các hoạt động đánh giá cho toàn bộ chủ đề dạy học.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-021`
- **ID / Vị trí:** `[chuong3.js:L638]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống thống kê tỉ lệ đúng bài Hóa học 10 hỏi Bước 6 → Bước 7 của quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.6–1.3.7`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` Bước 1–2 (`L4119–L4141`) và Ví dụ 1 KHTN 8 (`L4166–L4215`).
  - **Bản nháp mới (giữ đáp án `C`, mức `VD`):**
    - *Ngữ cảnh:* Khi lập kế hoạch đánh giá cho một chủ đề môn Khoa học tự nhiên lớp 8, giáo viên xác định ba yêu cầu cần đạt: (1) Nêu được cấu tạo và chức năng của da; (2) Thực hành được cách đo thân nhiệt bằng nhiệt kế; (3) Thực hiện dự án tìm hiểu các bệnh về da ở địa phương và nộp báo cáo.
    - *Câu hỏi:* Căn cứ vào bản chất của từng yêu cầu cần đạt, tổ hợp phương pháp và công cụ đánh giá nào phù hợp nhất cho ba yêu cầu (1), (2) và (3)?
    - *A.* (1) Quan sát – bảng kiểm; (2) Viết – câu hỏi trắc nghiệm; (3) Vấn đáp – phiếu hỏi nhanh
    - *B.* (1) Đánh giá sản phẩm – Rubric; (2) Hồ sơ học tập – nhật kí; (3) Viết – đề kiểm tra giấy
    - *C.* (1) Viết hoặc vấn đáp – câu hỏi; (2) Quan sát – bảng kiểm; (3) Đánh giá sản phẩm – Rubric
    - *D.* (1) Dự án – hồ sơ học tập; (2) Đánh giá sản phẩm – thang điểm; (3) Quan sát – thẻ kiểm tra
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Khi lựa chọn phương pháp và công cụ theo yêu cầu cần đạt: yêu cầu nhận thức kiến thức ("nêu được") phù hợp viết/vấn đáp với câu hỏi; yêu cầu kĩ năng thao tác ("thực hành được") phù hợp quan sát kèm bảng kiểm; yêu cầu sản phẩm báo cáo dự án phù hợp đánh giá qua sản phẩm/dự án kèm phiếu đánh giá theo tiêu chí (Rubric).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-022`
- **ID / Vị trí:** `[chuong3.js:L670]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống viết nhận xét cụ thể khi trả bài kiểm tra hỏi Bước 7 của quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.7`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.2` Ví dụ 4 Ngữ văn 7 (`L4377–L4409`: đánh giá kĩ năng nói diễn ra tức thời ngay trong giờ học).
  - **Bản nháp mới (giữ đáp án `B`, mức `VD`):**
    - *Ngữ cảnh:* Trong tiết *Nói và nghe* môn Ngữ văn lớp 7 với yêu cầu cần đạt "Trình bày được ý kiến về một vấn đề trong đời sống, nêu rõ lí lẽ và bằng chứng thuyết phục", giáo viên muốn lập kế hoạch đánh giá thường xuyên diễn ra ngay tại lớp trong mỗi lượt học sinh phát biểu.
    - *Câu hỏi:* Phương án phối hợp phương pháp, công cụ và chủ thể đánh giá nào phù hợp nhất với đặc điểm diễn ra tức thời của hoạt động này?
    - *A.* Kiểm tra viết cuối chủ đề bằng bài luận ngắn kèm đáp án mẫu do riêng giáo viên chấm điểm
    - *B.* Quan sát kết hợp vấn đáp bằng bảng kiểm hoặc thang tiêu chí, có tự đánh giá và đánh giá đồng đẳng
    - *C.* Thu thập hồ sơ học tập điện tử cuối học kì để đối chiếu sự tiến bộ của cả lớp qua nhiều bài viết
    - *D.* Tổ chức bài kiểm tra trắc nghiệm trên giấy về cấu trúc văn bản nghị luận do tổ chuyên môn chấm
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Hoạt động nói và trình bày diễn ra tức thời trên lớp nên không thể đo đúng bằng bài viết giấy cuối chủ đề. Kế hoạch phù hợp cần kết hợp quan sát với vấn đáp, dùng bảng kiểm hoặc thang đánh giá theo tiêu chí nói (nội dung, lí lẽ – bằng chứng, cách trình bày, tương tác) và huy động cả giáo viên, bạn học và bản thân học sinh tham gia để tăng tính đa dạng và phản hồi tức thời.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-023`
- **ID / Vị trí:** `[chuong3.js:L702]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống xử lí Bước 8 sau bài kiểm tra chủ đề Phân số lớp 6.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.8`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` Bước 4 (`L4151–L4158`) và mục tiêu 5 Chương 3 (`L2082`: phân tích, đề xuất điều chỉnh một kế hoạch đánh giá).
  - **Bản nháp mới (giữ đáp án `D`, mức `VDC`):**
    - *Ngữ cảnh:* Một giáo viên lập bảng kế hoạch đánh giá cho chủ đề dạy học kéo dài 6 tiết ở lớp có sĩ số 42 học sinh. Qua rà soát, bảng kế hoạch bộc lộ ba vấn đề: (1) bỏ sót hoàn toàn các yêu cầu về năng lực giao tiếp và hợp tác nhóm; (2) dùng duy nhất một bài trắc nghiệm viết trên giấy để đánh giá yêu cầu cần đạt "lắp ráp và vận hành an toàn mạch điện đơn giản"; (3) dự kiến phỏng vấn cá nhân 10 phút với từng học sinh trong hai tiết thực hành cuối chủ đề.
    - *Câu hỏi:* Ba hạn chế trên lần lượt vi phạm những tiêu chí rà soát nào của bảng kế hoạch đánh giá và hướng điều chỉnh đồng bộ nhất là gì?
    - *A.* Thiếu đa dạng, thiếu khách quan, thiếu bảo mật; nên chuyển toàn bộ sang đề kiểm tra viết chuẩn hóa cuối kì
    - *B.* Thiếu tin cậy, thiếu công bằng, thiếu tính phân hóa; nên tăng số câu trắc nghiệm và chia đều điểm giữa các câu
    - *C.* Thiếu gắn kết tiến trình, thiếu minh bạch, thiếu chuẩn hóa; nên bỏ phần phỏng vấn và giữ nguyên bảng trắc nghiệm
    - *D.* Thiếu bao phủ, thiếu giá trị, thiếu khả thi; nên bổ sung năng lực hợp tác, dùng bảng kiểm thực hành và quan sát theo nhóm
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Đối chiếu năm tiêu chí rà soát kế hoạch đánh giá: bỏ sót năng lực giao tiếp – hợp tác vi phạm *tính bao phủ*; dùng trắc nghiệm viết đo kĩ năng lắp ráp mạch điện vi phạm *tính giá trị*; phỏng vấn cá nhân 10 phút/em × 42 học sinh = 420 phút trong 2 tiết (90 phút) vi phạm *tính khả thi*. Phương án chỉnh sửa đồng bộ phải bổ sung chỉ báo đánh giá năng lực hợp tác, thay bằng quan sát kèm bảng kiểm/Rubric thực hành và tổ chức quan sát theo nhóm luân phiên.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-024`
- **ID / Vị trí:** `[chuong3.js:L734]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống soạn đề tự luận thiếu hướng dẫn chấm hỏi Bước 4 quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.4`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.2` Ví dụ 5 (`L4412–L4441`: lập kế hoạch đánh giá dự án học tập).
  - **Bản nháp mới (giữ đáp án `C`, mức `VD`):**
    - *Ngữ cảnh:* Giáo viên Lịch sử và Địa lí lớp 9 dự kiến triển khai dự án học tập kéo dài hai tuần với yêu cầu cần đạt "Phân tích được vấn đề việc làm ở địa phương em và đề xuất giải pháp", bao gồm cả quá trình khảo sát nhóm lẫn sản phẩm báo cáo cuối cùng.
    - *Câu hỏi:* Bản kế hoạch đánh giá dự án nào sau đây bảo đảm bao phủ cả quá trình lẫn sản phẩm và bố trí hợp lí thời điểm đánh giá?
    - *A.* Chỉ dùng một bài kiểm tra tự luận 45 phút sau khi kết thúc dự án để xác nhận mức độ đạt yêu cầu của từng cá nhân
    - *B.* Chỉ dùng phiếu quan sát không cấu trúc của giáo viên trong buổi trình bày cuối cùng rồi quy đổi sang điểm tổng kết
    - *C.* Kết hợp bảng kiểm, hồ sơ dự án theo dõi tiến độ thường xuyên với Rubric chấm sản phẩm, báo cáo cuối dự án
    - *D.* Giao các nhóm tự chấm điểm tổng cho nhau một lần ở đầu dự án dựa trên bản phác thảo ý tưởng để khuyến khích tự chủ
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Vì dự án học tập tạo ra cả quá trình (khảo sát, thu thập số liệu, hợp tác nhóm) lẫn sản phẩm (báo cáo, đề xuất giải pháp), kế hoạch đánh giá cần phối hợp đánh giá thường xuyên (bảng kiểm tiến độ, hồ sơ dự án) trong suốt quá trình và đánh giá cuối dự án (Rubric sản phẩm và báo cáo), đồng thời kết hợp đa dạng chủ thể (giáo viên, tự đánh giá, đánh giá đồng đẳng).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-065`
- **ID / Vị trí:** `[chuong3.js:L2025]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi trình tự bốn bước đầu của quy trình đánh giá tám bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` (`L4117–L4158`).
  - **Bản nháp mới (giữ đáp án `A`, mức `NB`):**
    - *Câu hỏi:* Quy trình bốn bước lập kế hoạch đánh giá cho một chủ đề dạy học được sắp xếp theo trình tự đúng nào sau đây?
    - *A.* Liệt kê, phân loại yêu cầu cần đạt → Dự kiến phương pháp, công cụ → Bố trí thời điểm, hình thức → Tổng hợp, rà soát
    - *B.* Dự kiến phương pháp, công cụ → Liệt kê yêu cầu cần đạt → Tổng hợp bảng kế hoạch → Bố trí thời điểm, hình thức
    - *C.* Bố trí thời điểm, hình thức → Tổng hợp bảng kế hoạch → Dự kiến phương pháp, công cụ → Liệt kê yêu cầu cần đạt
    - *D.* Tổng hợp bảng kế hoạch → Liệt kê yêu cầu cần đạt → Bố trí thời điểm, hình thức → Dự kiến phương pháp, công cụ
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Bốn bước lập kế hoạch đánh giá cho một chủ đề diễn ra theo trình tự logic: (1) Liệt kê và phân loại yêu cầu cần đạt của chủ đề; (2) Dự kiến phương pháp và công cụ đánh giá tương thích; (3) Bố trí thời điểm và hình thức đánh giá theo tiến trình dạy học; (4) Tổng hợp thành bảng kế hoạch và rà soát theo năm tiêu chí.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-066`
- **ID / Vị trí:** `[chuong3.js:L2056]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi vì sao quy trình đánh giá 8 bước là vòng lặp khép kín.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.8`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` Bước 4 (`L4151–L4158`).
  - **Bản nháp mới (giữ đáp án `D`, mức `TH`):**
    - *Câu hỏi:* Trong bước tổng hợp và rà soát bảng kế hoạch đánh giá chủ đề, tiêu chí nào sau đây **không** thuộc năm tiêu chí rà soát cốt lõi?
    - *A.* Tính bao phủ đối với các yêu cầu cần đạt và tính giá trị của phương pháp – công cụ được chọn
    - *B.* Tính đa dạng về phương pháp, công cụ và chủ thể tham gia trong hoạt động đánh giá
    - *C.* Tính khả thi theo thời lượng, sĩ số, thiết bị và sự gắn kết với tiến trình dạy học chủ đề
    - *D.* Tính bảo mật về tiêu chí chấm và sự đồng nhất một dạng câu hỏi trong toàn bộ chủ đề
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Năm tiêu chí rà soát bảng kế hoạch đánh giá gồm: tính bao phủ, tính giá trị, tính đa dạng, tính khả thi và sự gắn kết với tiến trình dạy học. Việc giữ kín tiêu chí chấm và chỉ dùng một dạng câu hỏi duy nhất đi ngược lại yêu cầu minh bạch và tính đa dạng trong đánh giá.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-067`
- **ID / Vị trí:** `[chuong3.js:L2087]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Hỏi yêu cầu diễn đạt mục tiêu ở Bước 2 quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.2`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát bảng tương thích ở `DGDG.tex` mục `3.2.1` Bước 2 (`L4123–L4141`).
  - **Bản nháp mới (giữ đáp án `C`, mức `TH`):**
    - *Câu hỏi:* Khi dự kiến phương pháp và công cụ đánh giá trong bản kế hoạch chủ đề, cặp tương thích nào phù hợp nhất với nhóm yêu cầu cần đạt về **quá trình, thái độ và hợp tác nhóm**?
    - *A.* Phương pháp đánh giá viết với công cụ là đề kiểm tra trắc nghiệm nhiều lựa chọn
    - *B.* Phương pháp đánh giá qua sản phẩm với công cụ là đáp án mẫu đóng theo từ khoá
    - *C.* Phương pháp quan sát trực tiếp với công cụ là thang đánh giá hoặc bảng kiểm
    - *D.* Phương pháp dự án dài hạn với công cụ là câu hỏi điền khuyết kiến thức nền
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Đối với nhóm yêu cầu cần đạt thể hiện qua hành vi quá trình, thái độ và sự hợp tác (tham gia, phối hợp nhóm), phương pháp quan sát kết hợp với thang đánh giá hoặc bảng kiểm cho phép ghi nhận trực tiếp tần suất, mức độ và sự hiện diện của hành vi một cách có giá trị và khả thi nhất.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-068`
- **ID / Vị trí:** `[chuong3.js:L2118]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi vì sao cần lắng nghe phản hồi của học sinh ở Bước 8 quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.8`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` Bước 3 (`L4143–L4145`).
  - **Bản nháp mới (giữ đáp án `A`, mức `TH`):**
    - *Câu hỏi:* Khi bố trí thời điểm và hình thức đánh giá dọc theo tiến trình dạy học một chủ đề, nhiệm vụ trọng tâm của giáo viên là gì?
    - *A.* Phân bổ đầu – trong – cuối hợp lí, cân đối đánh giá thường xuyên – định kì và đa dạng chủ thể
    - *B.* Tập trung toàn bộ các hoạt động đánh giá vào tiết cuối cùng của chủ đề để tránh gián đoạn bài dạy
    - *C.* Tách biệt độc lập các bài kiểm tra với nội dung dạy học để giữ tính bí mật về yêu cầu đánh giá
    - *D.* Giao phần lớn việc xác nhận kết quả định kì cho học sinh tự đánh giá và chấm chéo lẫn nhau
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Ở bước bố trí thời điểm và hình thức, giáo viên cần phân bố đánh giá dọc theo tiến trình chủ đề (đầu – trong – cuối), giữ sự cân đối giữa đánh giá thường xuyên (thu phản hồi, hỗ trợ tiến bộ) với đánh giá định kì (xác nhận mức đạt sau giai đoạn) và xác định rõ các chủ thể tham gia (giáo viên, tự đánh giá, đánh giá đồng đẳng).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-069`
- **ID / Vị trí:** `[chuong3.js:L2149]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống phân nhóm học sinh sau kiểm tra Toán hỏi nội dung Bước 8 quy trình 8 bước.
- **Lỗi phát hiện:** *Tiêu chí 1 & 4:* Lạc Chương 1 (`1.3.8`) và sai mã `sub`.
- **Phương án đề xuất:** `[Thay thế]` — Chuyển `sub: "lap-ke-hoach"`, bám sát `DGDG.tex` mục `3.2.1` Bước 4 (`L4151–L4158`).
  - **Bản nháp mới (giữ đáp án `B`, mức `VD`):**
    - *Ngữ cảnh:* Trong bảng kế hoạch đánh giá môn Vật lí cho chủ đề *Chuyển động cơ*, ở dòng yêu cầu cần đạt "Đo được tốc độ bằng dụng cụ thực hành và nêu ý nghĩa của phép đo", giáo viên ghi: Phương pháp đánh giá = *Kiểm tra viết*; Công cụ = *10 câu hỏi trắc nghiệm nhiều lựa chọn*; Thời điểm = *Cuối chủ đề*.
    - *Câu hỏi:* Điểm bất hợp lí cốt lõi của dòng kế hoạch trên vi phạm tiêu chí rà soát nào và cần điều chỉnh ra sao?
    - *A.* Vi phạm tính đa dạng; cần thay bằng 10 câu hỏi tự luận mở về lịch sử phát minh đồng hồ bấm giờ
    - *B.* Vi phạm tính giá trị; cần đổi sang quan sát, vấn đáp kèm bảng kiểm thao tác và câu hỏi ngắn trong khi học
    - *C.* Vi phạm tính khả thi; cần chuyển bài trắc nghiệm nhiều lựa chọn sang hình thức bài tập về nhà cuối học kì
    - *D.* Vi phạm tính bảo mật; cần giữ nguyên công cụ trắc nghiệm nhưng thay đổi thứ tự câu hỏi giữa các lớp
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Yêu cầu "đo được tốc độ bằng dụng cụ thực hành" mang bản chất kĩ năng thao tác; dùng 10 câu trắc nghiệm viết ở cuối chủ đề không đo đúng năng lực cần đánh giá, tức vi phạm *tính giá trị*. Hướng chỉnh đúng là chuyển sang quan sát kết hợp vấn đáp bằng bảng kiểm thao tác đo và câu hỏi giải thích ngay trong tiết thực hành của chủ đề.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

---

#### Nhóm 2: `cau-hoi-ktdg` (28 câu: 22 🟢 | 3 🟡 | 1 🟠 | 2 🔴)

- **🟢 [ĐẠT] (22 câu):** `001` (L10), `002` (L41), `003` (L72), `004` (L103), `005` (L134), `006` (L165), `025` (L766), `026` (L797), `027` (L828), `028` (L859), `029` (L890), `030` (L921), `031` (L952), `032` (L983), `033` (L1014), `034` (L1046), `035` (L1078), `036` (L1110), `075` (L2341), `078` (L2437), `080` (L2501), `096` (L3007).

##### `COMM005-C3-MCQ-007`
- **ID / Vị trí:** `[chuong3.js:L197]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Phân loại mức độ nhận thức Câu X (Nhận biết) và Câu Y (Vận dụng) chủ đề Tốc độ KHTN 7.
- **Lỗi phát hiện:** *Tiêu chí 1:* Trường `source` (`L226`) dẫn thừa `; Công văn 7991/BGDĐT-GDTrH` trong khi `DGDG.tex` mục `3.1.1.3.c` (`L2535`) không viện dẫn văn bản này.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L226`):** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3; Công văn 7991/BGDĐT-GDTrH"`
  - **Dòng mới:** `"source": "Giáo trình Đánh giá trong giáo dục (COMM005), ĐHSP Hà Nội — Chương 3, mục 3.1.1.3"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-037`
- **ID / Vị trí:** `[chuong3.js:L1142]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Nhận diện câu hỏi tự luận mở kiểu hành động trong tình huống giảm rác thải nhựa.
- **Lỗi phát hiện:** *Tiêu chí 2 (schema):* `misconceptionTags[0]` dùng tag `"surface-cue-trap"` không thuộc 10 tag chuẩn của `scripts/audit-comm005.js`.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`misconceptionTags[0]`):** `"surface-cue-trap"`
  - **Dòng mới:** `"classification-error"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-038`
- **ID / Vị trí:** `[chuong3.js:L1174]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Thẩm định sự khớp lệnh giữa bản đặc tả và 3 câu hỏi Lịch sử 10 (lạm phát bậc nhận thức Câu 3).
- **Lỗi phát hiện:** *Tiêu chí 1 & 2:* `explanation` (`L1190`) dẫn thừa `"và Công văn 7991"`; `misconceptionTags[2]` dùng tag `"surface-cue-trap"` ngoài tập chuẩn.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L1190`):** `"Trong khung ba mức độ nhận thức theo GDPT 2018 và Công văn 7991, thao tác so sánh..."`
  - **Dòng mới:** `"Trong khung ba mức độ nhận thức, thao tác so sánh..."`
  - **Dòng cũ (`misconceptionTags[2]`):** `"surface-cue-trap"`
  - **Dòng mới:** `"classification-error"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-079`
- **ID / Vị trí:** `[chuong3.js:L2469]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi lỗi chép nguyên văn SGK và đục 8 chỗ trống trong câu điền khuyết.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp trực tiếp):* Trùng nội dung lỗi biên soạn câu điền khuyết với `029` (cùng mức `TH`) và chồng lấn với `096` (`VDC`).
- **Phương án đề xuất:** `[Thay thế]` — Câu TH khai thác **bốn kiểu câu trắc nghiệm nhiều lựa chọn** (`DGDG.tex` mục `3.1.1.3.b2`, `L2264–L2271`), giữ nguyên mức `TH`, đáp án `D`.
  - **Bản nháp mới (giữ đáp án `D`, mức `TH`):**
    - *Câu hỏi:* Trong nhóm câu hỏi trắc nghiệm khách quan nhiều lựa chọn, kiểu câu hỏi nào yêu cầu học sinh đọc một mệnh đề khuyết ở giữa hoặc cuối câu dẫn rồi chọn một phương án thích hợp nhất?
    - *A.* Câu lựa chọn câu trả lời đúng duy nhất
    - *B.* Câu lựa chọn câu trả lời đúng nhất
    - *C.* Câu lựa chọn nhiều phương án cùng đúng
    - *D.* Câu lựa chọn phương án để hoàn thành câu
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Bốn kiểu câu hỏi trắc nghiệm nhiều lựa chọn phổ biến gồm: câu lựa chọn câu trả lời đúng (một đáp án đúng duy nhất), câu lựa chọn câu trả lời đúng nhất (có nhiều ý có vẻ đúng nhưng một ý chuẩn nhất), câu lựa chọn các phương án đúng (nhiều hơn một đáp án đúng) và câu lựa chọn phương án để hoàn thành câu (điền khuyết phần bỏ trống trong hoặc cuối câu dẫn).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-081`
- **ID / Vị trí:** `[chuong3.js:L2533]` | **Nhãn:** `🟠 [VIẾT LẠI]` | **Mức độ:** `TH` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Nhận diện cặp câu hỏi tự luận mở *giả định* và *hành động*.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng cặp *giả định / hành động* đã hỏi ở `028` (`TH`) và `037` (`VD`).
- **Phương án đề xuất:** `[Viết lại]` — Chuyển sang cặp **kiểu lấy thông tin** và **kiểu hỏi ý kiến** (`DGDG.tex` mục `3.1.1.3.a2`, `L2147–L2165`), giữ nguyên mức `TH`, đáp án `A`.
  - **Bản nháp mới (giữ đáp án `A`, mức `TH`):**
    - *Ngữ cảnh:* Trong giờ học Địa lí, giáo viên nêu hai câu hỏi tự luận mở cho học sinh thảo luận: (1) "Theo em, những nguyên nhân nào khiến băng trên Trái Đất ngày càng tan nhanh trong những thập kỉ gần đây?"; (2) "Có nhận định cho rằng Việt Nam là quốc gia chịu ảnh hưởng mạnh của biến đổi khí hậu; em có đồng ý với nhận định đó không và vì sao?"
    - *Câu hỏi:* Đối chiếu bốn kiểu câu hỏi tự luận mở cơ bản, câu (1) và câu (2) lần lượt thuộc cặp kiểu nào sau đây?
    - *A.* Câu hỏi lấy thông tin và câu hỏi hỏi ý kiến
    - *B.* Câu hỏi giả định và câu hỏi hành động
    - *C.* Câu hỏi hỏi ý kiến và câu hỏi lấy thông tin
    - *D.* Câu hỏi hành động và câu hỏi giả định
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Câu (1) sử dụng cấu trúc "những nguyên nhân nào khiến..." để gợi mở cái nhìn tổng quan về tình huống hiện tại nên thuộc kiểu câu hỏi lấy thông tin; câu (2) yêu cầu học sinh bày tỏ quan điểm cá nhân (đồng ý hay không và lập luận lí giải) về một nhận định nên thuộc kiểu câu hỏi hỏi ý kiến.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-095`
- **ID / Vị trí:** `[chuong3.js:L2975]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Tình huống câu ghép đôi Sinh học 4–4 học sinh đoán loại trừ cặp cuối.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp ~95%):* Trùng kịch bản, mức độ (`VD`) và giải pháp với **`COMM005-C3-MCQ-080` (L2501, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD về **kiểm soát các yếu tố gây nhiễu khi chấm câu hỏi tự luận** (`DGDG.tex` mục `3.1.1.3.a2`, `L2208`), giữ nguyên mức `VD`, đáp án `B`.
  - **Bản nháp mới (giữ đáp án `B`, mức `VD`):**
    - *Ngữ cảnh:* Khi chấm bài kiểm tra tự luận đóng môn Sinh học, một giáo viên nhận thấy điểm số giữa các bài bị dao động đáng kể do chịu tác động của chữ viết, lỗi chính tả nhỏ, cách lấy ví dụ quen thuộc và ấn tượng sẵn có về học lực của từng học sinh trong lớp.
    - *Câu hỏi:* Giải pháp kĩ thuật nào sau đây giúp giảm thiểu trực tiếp nhất các yếu tố gây nhiễu chủ quan khi chấm bài tự luận trên?
    - *A.* Yêu cầu học sinh đánh máy lại toàn bộ bài viết nhưng giữ nguyên cách chấm theo cảm nhận tổng thể
    - *B.* Ẩn danh bài làm, bám sát mục tiêu đánh giá và chấm theo tiêu chí, thang điểm trên bài trả lời mẫu
    - *C.* Tăng số lượng câu hỏi tự luận mở trong đề thi để học sinh bộc lộ phong phú hơn cách hành văn riêng
    - *D.* Cộng thêm điểm khuyến khích cho những bài có chữ viết nắn nót nhằm tạo động lực rèn luyện trình bày
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Việc chấm bài tự luận dễ chịu ảnh hưởng bởi chính tả, cách hành văn, chữ viết, cách lấy ví dụ và hiểu biết cá nhân của người chấm về thí sinh. Để giảm thiểu sai lệch này, cần tập trung vào mục tiêu đánh giá, sử dụng các tiêu chí thống nhất từ trước (đặc biệt với tự luận đóng là thang điểm gắn bài trả lời mẫu) và hạn chế yếu tố định kiến cá nhân (ẩn danh bài làm).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

---

#### Nhóm 3: `bai-tap-de-kt` (22 câu: 17 🟢 | 1 🟡 | 0 🟠 | 4 🔴)

- **🟢 [ĐẠT] (17 câu):** `008` (L229), `009` (L260), `010` (L291), `011` (L322), `012` (L354), `013` (L386), `039` (L1206), `040` (L1237), `042` (L1299), `045` (L1393), `046` (L1425), `047` (L1457), `048` (L1489), `049` (L1521), `076` (L2373), `082` (L2565), `084` (L2629).

##### `COMM005-C3-MCQ-041`
- **ID / Vị trí:** `[chuong3.js:L1268]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi nguyên tắc "thiết kế ngược" và xây dựng tiêu chí song song trong thiết kế bài tập.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Gộp trùng trực tiếp nội dung của `010` (logic thiết kế ngược) và `084` (xây dựng tiêu chí song song với nhiệm vụ).
- **Phương án đề xuất:** `[Thay thế]` — Câu TH khai thác **đặc điểm tính chuẩn hóa tương đối và tính hệ thống của đề kiểm tra** (`DGDG.tex` mục `3.1.3.2.a`, `L3045–L3058`), giữ mức `TH`, đáp án `A`.
  - **Bản nháp mới (giữ đáp án `A`, mức `TH`):**
    - *Câu hỏi:* Trong bối cảnh đánh giá lớp học, đặc điểm **tính chuẩn hoá tương đối** của một đề kiểm tra được hiểu đúng nhất như thế nào?
    - *A.* Đề vẫn cần ma trận, bản đặc tả, đáp án và hướng dẫn chấm rõ ràng dù chưa chuẩn hoá như kì thi diện rộng
    - *B.* Đề được phép bỏ qua khâu hướng dẫn chấm chi tiết vì giáo viên trực tiếp giảng dạy hiểu rõ trình độ lớp học
    - *C.* Đề bắt buộc áp dụng cùng quy trình khảo nghiệm quy mô quốc gia trước khi tổ chức kiểm tra định kì tại lớp
    - *D.* Đề chỉ sử dụng câu hỏi trắc nghiệm khách quan chấm máy nhằm loại bỏ sai lệch do yếu tố người chấm
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Trong đánh giá lớp học, đề kiểm tra không đạt mức chuẩn hoá cao như các bài kiểm tra quy mô lớn nhưng vẫn mang tính chuẩn hoá tương đối thông qua hệ thống thiết kế gồm ma trận, bản đặc tả, đáp án và hướng dẫn chấm rõ ràng, qua đó bảo đảm tính khách quan và minh bạch khi đánh giá.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-043`
- **ID / Vị trí:** `[chuong3.js:L1330]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Hỏi điểm khác biệt cơ bản của *bài tập thực tiễn* so với bài tập tái hiện.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng nội dung nhận diện đặc trưng bài tập thực tiễn với `042`.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB khai thác **ba dạng nhiệm vụ đo lường nền tảng cấu tạo nên đề kiểm tra** (`DGDG.tex` mục `3.1.3.4`, `L3111–L3114`), giữ mức `NB`, đáp án `C`.
  - **Bản nháp mới (giữ đáp án `C`, mức `NB`):**
    - *Câu hỏi:* Dưới góc độ phát triển công cụ đo lường, một đề kiểm tra thường được cấu tạo từ ba dạng nhiệm vụ cơ bản nào?
    - *A.* Câu hỏi nhận biết, câu hỏi thông hiểu và câu hỏi vận dụng thực tiễn
    - *B.* Đề kiểm tra viết trên giấy, đề kiểm tra thực hành và đề kiểm tra vấn đáp
    - *C.* Câu hỏi lựa chọn đáp án, câu hỏi kiến tạo đáp án và nhiệm vụ thực hiện
    - *D.* Bài tập cá nhân, bài tập thảo luận nhóm và bài tập nghiên cứu dự án
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Ba dạng nhiệm vụ đo lường nền tảng cấu tạo nên các đề kiểm tra gồm: (1) câu hỏi lựa chọn đáp án (trắc nghiệm nhiều lựa chọn, đúng/sai, ghép hợp), (2) câu hỏi kiến tạo đáp án (tự luận, trả lời ngắn, điền khuyết) và (3) nhiệm vụ thực hiện (thực hành, dự án, tạo sản phẩm). Phương án A là mức độ nhận thức; B là phương thức tổ chức; D là hình thức giao nhiệm vụ.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-044`
- **ID / Vị trí:** `[chuong3.js:L1361]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Tình huống hai GV chấm bài tự luận lệch nhau 1,5 điểm do thiếu hướng dẫn chấm phân tiêu chí.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp ~95%):* Trùng gần như hoàn toàn tình huống, mức độ (`VD`) và đáp án `D` với **`COMM005-C3-MCQ-011` (L322, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD khai thác **Bước 6 quy trình thiết kế đề kiểm tra: rà soát tính cân đối, phản biện đồng nghiệp và thử nghiệm nhỏ** (`DGDG.tex` mục `3.1.3.5` Bước 6, `L3400–L3424`), giữ mức `VD`, đáp án `D`.
  - **Bản nháp mới (giữ đáp án `D`, mức `VD`):**
    - *Ngữ cảnh:* Sau khi hoàn tất bản thảo đề kiểm tra định kì 45 phút cùng đáp án và hướng dẫn chấm, giáo viên muốn bảo đảm đề vừa sức, không mắc lỗi diễn đạt mơ hồ và có sự thống nhất trong tổ chuyên môn trước khi đưa vào sử dụng chính thức.
    - *Câu hỏi:* Trong bước rà soát, hoàn thiện và hiệu chỉnh đề kiểm tra, tổ hợp hoạt động nào phát huy hiệu quả kiểm định cao nhất?
    - *A.* Giữ kín bản thảo cho tới giờ phát đề và điều chỉnh biểu điểm ngay sau khi thu bài của học sinh
    - *B.* Bổ sung thêm các câu hỏi vận dụng phức tạp và rút ngắn dung lượng hướng dẫn chấm cho gọn nhẹ
    - *C.* Chuyển ngay đề sang bộ phận in ấn nếu tổng điểm từng phần đã khớp với tỉ lệ trong ma trận
    - *D.* Đối chiếu lại ma trận, ước lượng thời gian làm bài, phản biện đồng nghiệp và thử nghiệm quy mô nhỏ
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Trước khi sử dụng chính thức, khâu kiểm định đề kiểm tra đòi hỏi rà soát tổng thể: đối chiếu với mục tiêu, ma trận và bản đặc tả; ước lượng tính khả thi về thời gian làm bài cho học sinh trung bình; rà soát ngôn ngữ và đáp án; đồng thời nên tổ chức phản biện đồng nghiệp trong tổ chuyên môn và thử nghiệm nhỏ (pilot) để phát hiện, hiệu chỉnh sai sót.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-050`
- **ID / Vị trí:** `[chuong3.js:L1553]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Thẩm định đề kiểm tra thực hành Mĩ thuật 7 không có tiêu chí/Rubric kèm theo.
- **Lỗi phát hiện:** *Tiêu chí 2 (schema):* `misconceptionTags[2]` dùng tag `"validity-reliability-tradeoff"` ngoài tập 10 tag chuẩn.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`misconceptionTags[2]`):** `"validity-reliability-tradeoff"`
  - **Dòng mới:** `"contextual-misapplication"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-083`
- **ID / Vị trí:** `[chuong3.js:L2597]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Nhận diện thành phần *Điều kiện thực hiện* trong cấu trúc 6 thành phần bài tập đánh giá.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng trực tiếp kiến thức nhận diện *Điều kiện thực hiện* với **`COMM005-C3-MCQ-046` (L1425, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB kiểm tra **trình tự sáu bước thiết kế đề kiểm tra** (`DGDG.tex` mục `3.1.3.5`, `L3155–L3428`), giữ mức `NB`, đáp án `B`.
  - **Bản nháp mới (giữ đáp án `B`, mức `NB`):**
    - *Câu hỏi:* Trình tự đúng của sáu bước trong quy trình thiết kế một đề kiểm tra chuẩn gồm những bước nào sau đây?
    - *A.* Xác định mục tiêu → Thiết kế ma trận, đặc tả → Chọn hình thức → Biên soạn câu hỏi → Rà soát đề → Lập hướng dẫn chấm
    - *B.* Xác định mục tiêu → Chọn hình thức → Thiết kế ma trận, đặc tả → Biên soạn câu hỏi → Lập hướng dẫn chấm → Rà soát đề
    - *C.* Thiết kế ma trận, đặc tả → Xác định mục tiêu → Chọn hình thức → Biên soạn câu hỏi → Lập hướng dẫn chấm → Rà soát đề
    - *D.* Chọn hình thức → Xác định mục tiêu → Biên soạn câu hỏi → Thiết kế ma trận, đặc tả → Rà soát đề → Lập hướng dẫn chấm
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Quy trình sáu bước thiết kế đề kiểm tra diễn ra tuần tự: (1) Xác định mục tiêu và phạm vi đánh giá; (2) Lựa chọn hình thức và phương thức đánh giá; (3) Xây dựng ma trận và bản đặc tả đề kiểm tra; (4) Biên soạn câu hỏi/nhiệm vụ đánh giá theo đặc tả; (5) Xây dựng đáp án, hướng dẫn chấm và thang điểm; (6) Rà soát, hoàn thiện và hiệu chỉnh đề kiểm tra.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

---

#### Nhóm 4: `cong-cu-qua-trinh` (40 câu: 29 🟢 | 3 🟡 | 0 🟠 | 8 🔴)

- **🟢 [ĐẠT] (29 câu):** `014` (L418), `015` (L449), `016` (L480), `017` (L511), `019` (L575), `051` (L1585), `052` (L1616), `053` (L1647), `055` (L1709), `056` (L1740), `058` (L1802), `061` (L1897), `062` (L1929), `064` (L1993), `070` (L2181), `071` (L2213), `073` (L2277), `074` (L2309), `077` (L2405), `086` (L2692), `088` (L2755), `089` (L2786), `090` (L2818), `091` (L2850), `092` (L2881), `094` (L2943), `097` (L3039), `098` (L3073), `099` (L3107).

##### `COMM005-C3-MCQ-018`
- **ID / Vị trí:** `[chuong3.js:L543]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VD` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Chọn Bảng kiểm 5 bước thao tác an toàn đo pH trong giờ thực hành KHTN 8.
- **Lỗi phát hiện:** *Tiêu chí 1 & 2:* `options[2]` (`L555`) và `optionRationales[2]` (`L563`) dùng thuật ngữ `"Rubric phân tích"` không được giới thiệu trong `DGDG.tex` mục `3.1.6`.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L555`):** `"Phiếu đánh giá theo tiêu chí (Rubric) phân tích 5 mức độ cho từng thao tác cầm ống nghiệm"`
  - **Dòng mới:** `"Phiếu đánh giá theo tiêu chí (Rubric) gồm 5 mức độ mô tả chi tiết cho từng thao tác cầm ống nghiệm"`
  - **Dòng cũ (`L563`):** `"Sai: thiết kế Rubric phân tích 5 mức cho từng thao tác quy chuẩn là quá cồng kềnh, làm giảm tính khả thi khi quan sát nhanh nhiều nhóm."`
  - **Dòng mới:** `"Sai: thiết kế Rubric 5 mức mô tả chi tiết cho từng thao tác quy chuẩn là quá cồng kềnh, làm giảm tính khả thi khi quan sát nhanh nhiều nhóm."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-054`
- **ID / Vị trí:** `[chuong3.js:L1678]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** So sánh ưu thế của *Rubric phân tích* so với *Rubric tổng thể*.
- **Lỗi phát hiện:** *Tiêu chí 1:* `DGDG.tex` mục `3.1.6` (`L3724–L3912`) **không trình bày** phân loại *Rubric phân tích vs Rubric tổng thể*.
- **Phương án đề xuất:** `[Thay thế]` — Câu TH bám sát `DGDG.tex` mục `3.1.6.2` (`L3760–L3766`: **kết hợp đánh giá định tính và đánh giá định lượng bằng Rubric**), giữ mức `TH`, đáp án `D`.
  - **Bản nháp mới (giữ đáp án `D`, mức `TH`):**
    - *Câu hỏi:* Nhận định nào sau đây diễn giải đúng cách **phiếu đánh giá theo tiêu chí (Rubric)** hỗ trợ đồng thời đánh giá định tính và đánh giá định lượng?
    - *A.* Định tính chỉ dành cho học sinh tự chấm lẫn nhau; định lượng chỉ dùng trong bài kiểm tra trắc nghiệm cuối kì
    - *B.* Định tính thay thế yêu cầu mô tả mức độ cụ thể; định lượng cộng điểm trực tiếp không cần quy đổi thang chuẩn
    - *C.* Định tính dùng bảng kiểm hai mức Có hoặc Không; định lượng dựa vào cảm nhận tổng thể của người chấm
    - *D.* Định tính đối chiếu mô tả để phản hồi điểm mạnh – yếu; định lượng tổng hợp, quy đổi mức sang thang điểm
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Phiếu đánh giá theo tiêu chí (Rubric) cho phép thực hiện cả đánh giá định tính (đối chiếu mô tả từng mức để chỉ ra điểm mạnh, hạn chế và định hướng phản hồi cải thiện) lẫn đánh giá định lượng (tổng hợp điểm đạt theo các mức, quy đổi về tỉ lệ phần trăm và chuyển sang thang điểm chuẩn như thang 10).
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-057`
- **ID / Vị trí:** `[chuong3.js:L1771]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Hỏi nhận diện *Kĩ thuật 3×3* (nhiễu: *thẻ nhớ kiểm tra*, *bài tập 1 phút*).
- **Lỗi phát hiện:** *Tiêu chí 1:* **Hoàn toàn ngoài giáo trình** — thuật ngữ *3×3* và *bài tập 1 phút* có **0 kết quả** trong toàn bộ `DGDG.tex`.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` mục `3.1.4.4` (`L3530–L3545`: **quy trình ba bước thiết kế Bảng kiểm**), giữ mức `NB`, đáp án `A`.
  - **Bản nháp mới (giữ đáp án `A`, mức `NB`):**
    - *Câu hỏi:* Quy trình thiết kế một **bảng kiểm** dùng trong kiểm tra, đánh giá gồm ba bước theo trình tự đúng nào sau đây?
    - *A.* Xác định mục tiêu cụ thể → Liệt kê các tiêu chí, hành vi quan trọng → Viết các mục rõ ràng, tường minh
    - *B.* Viết các mục rõ ràng, tường minh → Xác định mục tiêu cụ thể → Liệt kê các tiêu chí, hành vi quan trọng
    - *C.* Liệt kê các tiêu chí, hành vi quan trọng → Xác định số bậc điểm → Xác định mục tiêu cần đánh giá
    - *D.* Chọn hình thức thang đồ thị → Viết mô tả mức chất lượng → Bố trí các cột xác nhận Có hoặc Không
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Quy trình thiết kế bảng kiểm gồm ba bước cơ bản: (1) Xác định mục tiêu cụ thể mà học sinh cần đạt; (2) Liệt kê các tiêu chí hoặc hành vi quan trọng cấu thành kĩ năng, quy trình hay sản phẩm; (3) Viết các mục rõ ràng, đơn nghĩa, quan sát được để trả lời Có/Không và sắp xếp logic kèm bố cục dễ đánh dấu.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-059`
- **ID / Vị trí:** `[chuong3.js:L1833]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống GV GDTC lớp 6 (42 HS) chọn Bảng kiểm 5 bước thao tác xuất phát thấp thay vì "Rubric phân tích" 8×5.
- **Lỗi phát hiện:** *Tiêu chí 4 & 1:* Trùng ~90% tình huống, mức độ (`VD`) và lý lẽ đáp án với **`COMM005-C3-MCQ-018` (L543, 🟡)**, đồng thời chứa cụm `"Rubric phân tích"` ngoài giáo trình.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` mục `3.1.6.2` (`L3770`: **khuyến khích học sinh tham gia xây dựng tiêu chí Rubric để phát triển năng lực tự đánh giá**), giữ mức `VD`, đáp án `C`.
  - **Bản nháp mới (giữ đáp án `C`, mức `VD`):**
    - *Ngữ cảnh:* Trước khi giao dự án làm poster tuyên truyền phòng chống ô nhiễm môi trường, giáo viên tổ chức cho các nhóm học sinh cùng thảo luận để đề xuất các tiêu chí đánh giá một poster hiệu quả, sau đó thống nhất hoàn thiện thành bảng Rubric chính thức rồi mới bắt đầu thực hiện sản phẩm.
    - *Câu hỏi:* Xét theo nguyên tắc sử dụng phiếu đánh giá theo tiêu chí (Rubric), việc làm của giáo viên mang lại giá trị sư phạm nổi bật nào sau đây?
    - *A.* Giúp giảm tải công tác thiết kế công cụ vì chuyển toàn bộ trách nhiệm chấm điểm cuối kì sang cho học sinh
    - *B.* Bảo đảm mọi nhóm tạo ra các sản phẩm poster giống nhau về hình thức để dễ dàng đối chiếu khi cho điểm
    - *C.* Giúp học sinh hiểu rõ yêu cầu sản phẩm, hình thành năng lực nhận diện tiêu chí và tự đánh giá khi thực hiện
    - *D.* Loại bỏ sự cần thiết của bước thử nghiệm Rubric và bước đối chiếu mô tả mức độ khi giáo viên chấm sản phẩm
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Khi sử dụng Rubric, giáo viên không chỉ công bố rõ ràng tiêu chí ngay khi giao nhiệm vụ mà còn nên khuyến khích học sinh tham gia vào quá trình xây dựng tiêu chí. Cách làm này giúp học sinh thấu hiểu sản phẩm mong đợi, phát triển năng lực nhận diện, sử dụng tiêu chí và từng bước hình thành năng lực tự đánh giá, tự điều chỉnh việc học.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-060`
- **ID / Vị trí:** `[chuong3.js:L1865]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `B`
- **Nội dung hiện tại:** Bài toán quy đổi điểm Rubric 5 tiêu chí × 4 mức (15/20 = 7,5 điểm) kèm cú pháp LaTeX thô `$5 \times 4 = 20$` trong `explanation`.
- **Lỗi phát hiện:** *Tiêu chí 4 & 2:* Trùng hoàn toàn dạng toán quy đổi Rubric 5 tiêu chí × 4 mức với **`COMM005-C3-MCQ-098` (L3073, 🟢 trong chùm SET-01)** + lỗi LaTeX `$...$` trong `explanation` (`L1881`).
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` mục `3.1.5.3` (`L3649`: **sử dụng thang đánh giá lặp lại theo thời gian để theo dõi tiến bộ chất lượng/mức độ thành thạo**), giữ mức `VD`, đáp án `B`.
  - **Bản nháp mới (giữ đáp án `B`, mức `VD`):**
    - *Ngữ cảnh:* Trong một học kì, giáo viên Ngữ văn lớp 8 sử dụng cùng một thang đánh giá dạng mô tả 5 mức cho tiêu chí *sử dụng từ ngữ khi thuyết trình* tại ba thời điểm: tuần 2, tuần 8 và tuần 15. Kết quả ghi nhận của một học sinh tăng dần từ Mức 2 (vốn từ đơn giản, nhiều chỗ chưa chính xác) lên Mức 3 và đạt Mức 4 (từ ngữ chính xác, khá đa dạng, có biểu cảm).
    - *Câu hỏi:* Cách sử dụng thang đánh giá lặp lại theo thời gian như trên phát huy rõ nét nhất mục đích đánh giá nào sau đây?
    - *A.* Quy đổi trực tiếp thành điểm bài kiểm tra cuối học kì mà không cần kết hợp thêm công cụ đánh giá khác
    - *B.* Theo dõi quỹ đạo tiến bộ về mức độ thành thạo kĩ năng để cung cấp phản hồi cụ thể, kịp thời cho học sinh
    - *C.* So sánh nhanh thứ hạng giữa các học sinh trong lớp nhằm chọn đội tuyển tham dự kì thi hùng biện cấp trường
    - *D.* Rút gọn công tác biên soạn đề thi vì dùng một thang mô tả chung cho tất cả các năng lực môn Ngữ văn
    - *Đáp án:* **B**
    - *Giải thích dự kiến:* Sử dụng thang đánh giá lặp lại theo thời gian trên cùng một hệ tiêu chí giúp giáo viên và học sinh nhìn thấy rõ sự tiến bộ về chất lượng hoặc mức độ thành thạo qua từng giai đoạn, từ đó đưa ra phản hồi cụ thể và kịp thời định hướng bước cải thiện tiếp theo.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-063`
- **ID / Vị trí:** `[chuong3.js:L1961]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Tình huống chọn *Bài tập 1 phút* cho 3 phút cuối tiết KHTN 9.
- **Lỗi phát hiện:** *Tiêu chí 1:* **Hoàn toàn ngoài giáo trình** — thuật ngữ *Bài tập 1 phút* có **0 kết quả** trong toàn bộ `DGDG.tex`.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` mục `3.1.7.6` mục 2 (`L4084`: **sử dụng hồ sơ học tập trong đánh giá tổng kết cần tiêu chí và phối hợp các công cụ khác**), giữ mức `VD`, đáp án `C`.
  - **Bản nháp mới (giữ đáp án `C`, mức `VD`):**
    - *Ngữ cảnh:* Cuối học kì I, một giáo viên dự định chỉ sử dụng duy nhất hồ sơ học tập do học sinh nộp để chấm điểm và chốt kết quả đánh giá tổng kết môn học, đồng thời bỏ qua các bài kiểm tra định kì, hoạt động quan sát và hỏi – đáp trên lớp.
    - *Câu hỏi:* Nhận định nào chỉ ra đúng hạn chế của cách sử dụng hồ sơ học tập trên trong đánh giá tổng kết và hướng khắc phục phù hợp?
    - *A.* Hồ sơ học tập không có giá trị trong đánh giá tổng kết; cần loại bỏ hồ sơ khỏi danh mục công cụ đánh giá
    - *B.* Hồ sơ học tập thiếu tính minh bạch về minh chứng; cần giữ kín tiêu chí chấm và tăng số lượng sản phẩm nộp
    - *C.* Hồ sơ học tập không nên là nguồn thông tin duy nhất; cần đối chiếu tiêu chí và kết hợp bài kiểm tra, quan sát, vấn đáp
    - *D.* Hồ sơ học tập chỉ đo kiến thức tái hiện ngắn hạn; cần thay thế bằng một bài thi trắc nghiệm khách quan cuối kì
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Khi sử dụng hồ sơ học tập trong đánh giá tổng kết, cần tuyển chọn minh chứng tiêu biểu và chấm dựa trên bảng kiểm hoặc Rubric để bảo đảm nhất quán, minh bạch; đồng thời, hồ sơ học tập không nên là nguồn thông tin duy nhất mà phải kết hợp với các công cụ khác (bài kiểm tra, quan sát, vấn đáp) để tăng độ tin cậy của kết luận đánh giá.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-072`
- **ID / Vị trí:** `[chuong3.js:L2245]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `VD` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống sinh viên thực tập viết mô tả Rubric từ mức trung gian trước mức cao nhất/thấp nhất.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp):* Trùng trực tiếp nguyên tắc trình tự viết hai cực biên của Rubric với **`COMM005-C3-MCQ-056` (L1740, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu VD bám sát `DGDG.tex` mục `3.1.4.2–3.1.4.3` (`L3509, L3526`: **sử dụng Bảng kiểm cho tự đánh giá và đánh giá đồng đẳng trong quá trình học tập**), giữ mức `VD`, đáp án `A`.
  - **Bản nháp mới (giữ đáp án `A`, mức `VD`):**
    - *Ngữ cảnh:* Khi giao bài tập xây dựng báo cáo trình chiếu theo nhóm môn Địa lí lớp 8, giáo viên phát sớm một bảng kiểm gồm 7 tiêu chí cụ thể (đủ mục nội dung, dẫn số liệu có nguồn, bố cục rõ, cỡ chữ dễ đọc, đúng thời lượng) và hướng dẫn các nhóm tự rà soát trước khi trình bày, đồng thời góp ý chéo cho nhóm bạn.
    - *Câu hỏi:* Cách triển khai bảng kiểm trong tình huống trên thể hiện đúng nhất mục đích và thời điểm sử dụng nào của công cụ này?
    - *A.* Cung cấp cấu trúc rõ ràng, đơn giản để học sinh tự đánh giá, đánh giá đồng đẳng và bổ sung phần thiếu sót kịp thời
    - *B.* Phân bậc tinh xảo mức độ sáng tạo nghệ thuật của từng trang chiếu để thay thế phiếu đánh giá theo tiêu chí
    - *C.* Chấm điểm định lượng cuối học kì thay cho bài kiểm tra định kì nhằm tiết kiệm thời gian chấm bài của giáo viên
    - *D.* Đánh giá mức độ trung thực cá nhân và xếp hạng thứ tự chất lượng giữa các nhóm học sinh ngay từ bước phác thảo
    - *Đáp án:* **A**
    - *Giải thích dự kiến:* Bảng kiểm rất phù hợp trong quá trình học tập khi học sinh tự đánh giá hoặc đánh giá đồng đẳng, vì cấu trúc nhị phân Có/Không rõ ràng, đơn giản giúp các em nhanh chóng xác định những yêu cầu bắt buộc đã hoàn thành hoặc còn thiếu sót để tự chỉnh sửa trước khi báo cáo.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-085`
- **ID / Vị trí:** `[chuong3.js:L2660]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `A`
- **Nội dung hiện tại:** Tình huống tái cấu trúc Rubric chấm bài thuyết trình dự án nhóm có tiêu chí (1) và (3) chồng chéo, thiếu mô tả hành vi.
- **Lỗi phát hiện:** *Tiêu chí 1 & 2:* `context` (`L2667`), `options[2]` (`L2672`) và `optionRationales[2]` (`L2680`) dùng cụm `"Rubric phân tích"` ngoài giáo trình `DGDG.tex` mục `3.1.6`.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L2667`):** `"Một phiếu đánh giá theo tiêu chí (Rubric) phân tích chấm bài thuyết trình dự án nhóm..."` → **Dòng mới:** `"Một phiếu đánh giá theo tiêu chí (Rubric) chấm bài thuyết trình dự án nhóm..."`
  - **Dòng cũ (`L2672`):** `"Sử dụng Rubric phân tích cho bài thuyết trình nhóm khiến hai giáo viên khó thống nhất..."` → **Dòng mới:** `"Sử dụng Rubric đa tiêu chí cho bài thuyết trình nhóm khiến hai giáo viên khó thống nhất..."`
  - **Dòng cũ (`L2680`):** `"Sai: bài thuyết trình là nhiệm vụ phức hợp rất phù hợp với Rubric phân tích;..."` → **Dòng mới:** `"Sai: bài thuyết trình là nhiệm vụ phức hợp rất phù hợp với Rubric đa tiêu chí;..."`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-087`
- **ID / Vị trí:** `[chuong3.js:L2724]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `NB` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Hỏi đặc trưng trục liên tục đánh dấu trung gian của thang đánh giá dạng đồ thị.
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp ~95%):* Trùng gần như hoàn toàn với **`COMM005-C3-MCQ-055` (L1709, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu NB bám sát `DGDG.tex` mục `3.1.7.2.a` (`L3946–L3958`: **sáu đặc điểm đặc thù của Hồ sơ học tập với tư cách công cụ đánh giá**), giữ mức `NB`, đáp án `D`.
  - **Bản nháp mới (giữ đáp án `D`, mức `NB`):**
    - *Câu hỏi:* Nhận định nào sau đây **không** thuộc sáu đặc điểm đặc thù của hồ sơ học tập với tư cách là một công cụ đánh giá?
    - *A.* Có tính chọn lọc gắn với mục tiêu đánh giá và tính quá trình theo tiến trình thời gian
    - *B.* Có tính phản tư trong đánh giá và có sự tham gia chủ động của người học
    - *C.* Có khả năng tích hợp đa dạng nguồn minh chứng và đòi hỏi tiêu chí đánh giá tường minh
    - *D.* Có tính ngẫu nhiên trong lưu giữ tài liệu và loại trừ tiêu chí đánh giá định tính
    - *Đáp án:* **D**
    - *Giải thích dự kiến:* Hồ sơ học tập có sáu đặc điểm đặc thù: (1) tính chọn lọc gắn với mục tiêu đánh giá; (2) tính quá trình; (3) tính phản tư trong đánh giá; (4) tính tham gia của người học; (5) khả năng tích hợp đa dạng nguồn minh chứng; và (6) đòi hỏi tiêu chí đánh giá tường minh. Lưu giữ ngẫu nhiên mọi tài liệu và loại trừ tiêu chí định tính trái ngược với bản chất của công cụ này.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-093`
- **ID / Vị trí:** `[chuong3.js:L2912]` | **Nhãn:** `🔴 [LOẠI / THAY THẾ]` | **Mức độ:** `TH` | **Đáp án gốc:** `C`
- **Nội dung hiện tại:** Hỏi thành phần quan trọng nhất trong ba thành phần của Rubric (*Mô tả mức độ*).
- **Lỗi phát hiện:** *Tiêu chí 4 (trùng lặp 100%):* Trùng nguyên nội dung và đáp án với **`COMM005-C3-MCQ-051` (L1585, 🟢)**.
- **Phương án đề xuất:** `[Thay thế]` — Câu TH bám sát `DGDG.tex` mục `3.1.7.5` (`L4045–L4072`: **quy trình bảy bước thiết kế hồ sơ học tập và mối liên kết mục đích – minh chứng – tiêu chí**), giữ mức `TH`, đáp án `C`.
  - **Bản nháp mới (giữ đáp án `C`, mức `TH`):**
    - *Câu hỏi:* Trong quy trình bảy bước thiết kế hồ sơ học tập, vì sao bước xác định mục đích đánh giá phải được đặt ở vị trí đầu tiên và chi phối toàn bộ các bước còn lại?
    - *A.* Vì mục đích đánh giá quy định số lượng trang bìa và hình thức trình bày thẩm mĩ của hồ sơ
    - *B.* Vì mục đích đánh giá thay thế khâu lựa chọn minh chứng và khâu xây dựng tiêu chí tham chiếu
    - *C.* Vì mục đích đánh giá quyết định việc chọn dạng hồ sơ, nguyên tắc chọn minh chứng và tiêu chí đánh giá
    - *D.* Vì mục đích đánh giá chỉ phục vụ xếp loại cuối năm nên phải chốt trước khi thu gom toàn bộ bài làm
    - *Đáp án:* **C**
    - *Giải thích dự kiến:* Trong quy trình thiết kế hồ sơ học tập, ba yếu tố cốt lõi phải liên kết chặt chẽ là mục đích – minh chứng – tiêu chí. Xác định mục đích đánh giá (theo dõi tiến bộ, hỗ trợ tự đánh giá hay xác nhận kết quả) ngay ở Bước 1 có vai trò quyết định vì nó định hướng toàn bộ việc chọn dạng hồ sơ, phạm vi, nguyên tắc lựa chọn minh chứng, tiêu chí đánh giá và cách sử dụng kết quả.
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

##### `COMM005-C3-MCQ-100`
- **ID / Vị trí:** `[chuong3.js:L3141]` | **Nhãn:** `🟡 [CHỈNH SỬA NHẸ]` | **Mức độ:** `VDC` | **Đáp án gốc:** `D`
- **Nội dung hiện tại:** Câu tổng hợp chùm `COMM005-C3-SET-01` xử lí kết quả 14/20 nhưng tiêu chí cốt lõi chỉ đạt 1/4 điểm.
- **Lỗi phát hiện:** *Tiêu chí 1:* `options[2]` (`L3155`) dùng cụm `"Rubric phân tích"` ngoài giáo trình `DGDG.tex` mục `3.1.6`.
- **Phương án đề xuất:** `[Sửa nhẹ]`
  - **Dòng cũ (`L3155`):** `"Bỏ bảng Rubric phân tích và quay lại chấm cảm tính theo một điểm tổng chung cho nhanh"`
  - **Dòng mới:** `"Bỏ bảng Rubric theo từng tiêu chí và quay lại chấm cảm tính theo một điểm tổng chung cho nhanh"`
- **Trạng thái duyệt:** `- [x] Đã duyệt & đã áp dụng vào chuong3.js`

---

### 5.5. Kết quả áp dụng Lô 3 (`chuong3.js`)

- Đã cập nhật trọn bộ **32 câu** (`24 🔴 + 1 🟠 + 7 🟡`) vào [chuong3.js](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Ph%C3%A1t%20tri%E1%BB%83n%20ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20nh%C3%A0%20tr%C6%B0%E1%BB%9Dng/ptctnt-comm004-quiz/data/dggd/chuong3.js):
  - Chuyển đủ **10 câu** lạc Chương 1 (`020–024, 065–069`) sang `sub: "lap-ke-hoach"` bám sát `DGDG.tex` mục `3.2.1–3.2.2`.
  - Thay thế **3 câu ngoài giáo trình** (`054, 057, 063`) và **11 câu trùng lặp nội bộ** (`041, 043, 044, 059, 060, 072, 079, 083, 087, 093, 095`), viết lại **1 câu 🟠** (`081`), sửa nhẹ **7 câu 🟡** (`007, 018, 037, 038, 050, 085, 100`).
- Phân bố sau chỉnh sửa: **100 câu** | Đáp án **`25A – 25B – 25C – 25D`** | Nhận thức **`20 NB – 30 TH – 35 VD – 15 VDC`** | `sub`: `cau-hoi-ktdg: 28`, `bai-tap-de-kt: 22`, `cong-cu-qua-trinh: 40`, `lap-ke-hoach: 10`.
- Kiểm định lại: **0 lỗi** `invalid topic/sub`, **0 lỗi** `misconceptionTags`, **0 lỗi** LaTeX/doc-ref/từ cực đoan/tác giả/trùng lặp.

---

## 6. Báo cáo rà soát & áp dụng Lô 4 (`phan2_dung_sai.js` — 60 câu / 240 mệnh đề)

- **Nguồn đối chiếu:** Toàn văn `C:\Users\Admin\OneDrive\Documents\HNUE\DGTGD\DGDG.tex` (Chương 1, 2, 3).
- **Chế độ thực hiện:** Rà soát, chuẩn hóa và áp dụng trực tiếp vào [phan2_dung_sai.js](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Ph%C3%A1t%20tri%E1%BB%83n%20ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20nh%C3%A0%20tr%C6%B0%E1%BB%9Dng/ptctnt-comm004-quiz/data/dggd/phan2_dung_sai.js) theo yêu cầu của anh/chị.

### 6.1. Bảng tổng hợp nhanh Lô 4 (`phan2_dung_sai.js`)

| Nhãn | Số lượng | Tỷ lệ | Ý nghĩa & Hướng xử lý |
| :--- | :---: | :---: | :--- |
| 🔴 **[LOẠI / THAY THẾ]** | **7** | **11,7%** | Trùng lặp nặng, lạc mục Chương 1 hoặc lệch phân bố `25–19–16` → thay bằng câu mới bám sát `DGDG.tex` (bổ sung `lap-ke-hoach` Chương 3, `bai-tap-de-kt` Chương 3, `hinh-thuc-dgtx-dgdk` & `pp-hoi-dap-viet` Chương 2) để cân bằng đúng **`20 – 20 – 20`**. |
| 🟠 **[VIẾT LẠI]** | **4** | **6,7%** | Chứa thuật ngữ ngoài giáo trình (*Rubric phân tích vs tổng thể*, *khung Mức 1/2/3 TT 27/2020*) hoặc lặp TT 27/2020 thay vì khái niệm lõi (`1.1.1`) → viết lại các mệnh đề sai lệch, giữ nguyên `topic`, `sub`, pattern Đúng/Sai. |
| 🟡 **[CHỈNH SỬA NHẸ]** | **20** | **33,3%** | Chuẩn hóa 15 `misconceptionTag` ngoài tập chuẩn (trên 12 câu), xóa cụm `"Rubric phân tích"` (`TF-039, C2-TF-003`), xóa LaTeX thô (`C1-TF-005, C1-TF-007`), giảm dẫn chiếu Thông tư thừa (`TF-036, TF-038, TF-040, C1-TF-002`). |
| 🟢 **[ĐẠT]** | **29** | **48,3%** | Bám sát giáo trình, chính xác học thuật, tình huống giàu giá trị sư phạm → giữ nguyên *(đã tự động sửa viết hoa chữ đầu sau `"Sai. "` ở 9 câu có lỗi chính tả nhỏ)*. |
| **Tổng cộng** | **60** | **100%** | Bảo toàn **240 mệnh đề**, **`126 Đúng / 114 Sai`**, **13 mẫu pattern Đúng/Sai**, **0** câu `TTTT`/`FFFF`. |

### 6.2. Phân bố theo chương trước & sau chỉnh sửa

| Chương (`topic`) | Trước sửa | Sau sửa | Chỉ tiêu `audit-comm005.js` | Thay đổi `sub` chính |
| :--- | :---: | :---: | :---: | :--- |
| `chuong1` | 25 | **20** | ≥ 20 (✅) | Chuyển 5 câu trùng/lạc (`C3-TF-003, C1-TF-006, TF-041, C2-TF-005, C2-TF-002`) sang C2 & C3 |
| `chuong2` | 19 | **20** | ≥ 20 (✅) | Bổ sung `hinh-thuc-dgtx-dgdk` (5), `pp-hoi-dap-viet` (5); giữ `van-ban-phap-li` (2) |
| `chuong3` | 16 | **20** | ≥ 20 (✅) | Bổ sung **`lap-ke-hoach` (3)** và `bai-tap-de-kt` (5) |
| **Tổng** | **60** | **60** | **≥ 60 (✅)** | **100% `topic/sub` hợp lệ** |

### 6.3. Danh sách 29 câu 🟢 [ĐẠT] *(đã tự động viết hoa sau `"Sai. "` nếu có)*

`TF-002`, `TF-004`, `TF-008`, `TF-011`, `TF-012`, `TF-014`, `TF-015`, `TF-017`, `TF-018`, `TF-020`, `TF-021`, `TF-022`, `TF-023`, `TF-025`, `TF-027`, `TF-028`, `TF-031`, `TF-032`, `TF-033`, `TF-035`, `TF-037`, `C1-TF-001`, `C1-TF-003`, `C1-TF-004`, `C2-TF-004`, `C2-TF-006`, `C2-TF-007`, `C3-TF-001`, `C3-TF-004`.

### 6.4. Tóm tắt chi tiết 31 câu đã xử lý (`7 🔴 + 4 🟠 + 20 🟡`)

#### Nhóm 🔴 [LOẠI / THAY THẾ] (7 câu)
- **`COMM005-C3-TF-003`** (`L4187`, `chuong1/quy-trinh-8-buoc` → **`chuong3/lap-ke-hoach`**, giữ `TTFT`): Thay bằng tình huống **Lập kế hoạch đánh giá chủ đề 4 bước** (*Da và điều hoà thân nhiệt*, KHTN 8, `DGDG.tex` `3.2.1–3.2.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-C1-TF-006`** (`L3689`, `chuong1/khai-niem` trùng `TF-012` → **`chuong3/lap-ke-hoach`**, giữ `FTTT`): Thay bằng tình huống đối chiếu **Kế hoạch đánh giá quá trình** (Toán 8) và **Kế hoạch đánh giá kết quả** (LS&ĐL 9, `DGDG.tex` `3.2.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-TF-041`** (`L2908`, `chuong1/vai-tro-chuc-nang` trùng `TF-014` → **`chuong3/lap-ke-hoach`**, giữ `TTFF`): Thay bằng tình huống **Lập và rà soát kế hoạch đánh giá dự án** (*Vấn đề việc làm ở địa phương em*, LS&ĐL 9, `DGDG.tex` `3.2.1–3.2.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-C2-TF-005`** (`L3977`, `chuong1/nguyen-tac` trùng `C1-TF-001` → **`chuong3/bai-tap-de-kt`**, giữ `TFTF`): Thay bằng tình huống **Đặc điểm và quy trình 6 bước thiết kế đề kiểm tra định kì** (`DGDG.tex` `3.1.3.2 & 3.1.3.5`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-C2-TF-002`** (`L3265`, `chuong1/vai-tro-chuc-nang` → **`chuong2/hinh-thuc-dgtx-dgdk`**, giữ `TFTT`): Thay bằng tình huống **Yêu cầu thực hiện ĐGTX và mối quan hệ bổ trợ ĐGTX – ĐGĐK** (`DGDG.tex` `2.1.1 & 2.1.3.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-TF-042`** (`L2976`, `chuong2/hinh-thuc-dgtx-dgdk` nhưng hỏi mục `1.2.1.4` → giữ **`chuong2/hinh-thuc-dgtx-dgdk`**, giữ `TFTF`): Thay bằng tình huống **Đặc trưng, phương pháp và yêu cầu thực hiện Đánh giá định kì** (`DGDG.tex` `2.1.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-TF-026`** (`L1820`, `chuong2/van-ban-phap-li` trùng `TF-004` → **`chuong2/pp-hoi-dap-viet`**, giữ `FTFT`): Thay bằng tình huống **Phương pháp kiểm tra viết kết hợp tự luận – trắc nghiệm khách quan** (*Điện Biên Phủ 1954*, LS&ĐL 9, `DGDG.tex` `2.2.1`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`

#### Nhóm 🟠 [VIẾT LẠI] (4 câu)
- **`COMM005-TF-010`** (`L659`, `chuong3/cong-cu-qua-trinh`, `TFFT`): Bỏ `"Rubric phân tích"` / `"Rubric tổng thể"` ngoài `DGDG.tex`; viết lại mệnh đề `c` về **khuyến khích HS tham gia xây dựng tiêu chí Rubric** (`3.1.6.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-TF-013`** (`L872`, `chuong1/khai-niem`, `TFFF`): Bỏ lặp TT 27/2020 ở `c, d`; viết lại tập trung vào **bản chất dữ liệu đo lường (định lượng + định tính)** và **quan hệ một chiều kiểm tra → đánh giá** (`1.1.1`), sửa `b.misconceptionTag` → `"concept-confusion"`. `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-TF-034`** (`L2406`, `chuong3/cau-hoi-ktdg`, `TTFF`): Bỏ khung *Mức 1/2/3 theo TT 27/2020*; chuyển về **thang ba mức độ tư duy Nhận biết – Thông hiểu – Vận dụng** (`3.1.1.3.c`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **`COMM005-C3-TF-002`** (`L3401`, `chuong3/cong-cu-qua-trinh`, `FTTF`): Bỏ `"Rubric phân tích"` / `"Rubric tổng thể"`; viết lại mệnh đề `b` về **kết hợp đánh giá định tính và định lượng của Rubric** (`3.1.6.2`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`

#### Nhóm 🟡 [CHỈNH SỬA NHẸ] (20 câu)
- **Chuẩn hóa 15 `misconceptionTag` ngoài tập chuẩn (12 câu):** `TF-001` (`b, d`), `TF-003` (`d`), `TF-005` (`a, d`), `TF-006` (`b`), `TF-007` (`d`), `TF-009` (`a`), `TF-016` (`d`), `TF-019` (`b`), `TF-024` (`d` + tinh chỉnh giải thích `a`), `TF-029` (`d`), `TF-030` (`d`), `C2-TF-001` (`d` + tinh chỉnh theo độ tin cậy và trách nhiệm GV). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **Bỏ thuật ngữ `"Rubric phân tích"` ngoài giáo trình (2 câu):** `TF-039` (`c`), `C2-TF-003` (`d`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **Xóa cú pháp LaTeX thô (2 câu):** `C1-TF-005` (`a`: bỏ `$...$`), `C1-TF-007` (`takeaway`: `$\\rightarrow$` → `→`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`
- **Giảm dẫn chiếu Thông tư thừa sang cơ sở lí luận `DGDG.tex` (4 câu):** `TF-036` (`c, source`), `TF-038` (`context, tasks[3], c, source`), `TF-040` (`d, takeaway, source`), `C1-TF-002` (`tasks[1], c`). `- [x] Đã duyệt & đã áp dụng vào phan2_dung_sai.js`

---

## 7. Báo cáo Tự Audit toàn diện sau chỉnh sửa (360 câu / 540 đơn vị tính điểm)

| Hạng mục kiểm định | Kết quả | Chi tiết |
| :--- | :---: | :--- |
| **Tổng quy mô ngân hàng** | ✅ ĐẠT | **360 bản ghi** (`300 MCQ` + `60 TF` / `240 mệnh đề`) = **540 đơn vị tính điểm** |
| **Cân bằng MCQ theo chương & `sub`** | ✅ ĐẠT | C1: `100` (7 `sub` chuẩn) \| C2: `100` (5 `sub` chuẩn) \| C3: `100` (4 `sub` chuẩn, **`lap-ke-hoach: 10`**) |
| **Cân bằng đáp án MCQ** | ✅ ĐẠT | Cả 3 chương đều đạt tuyệt đối **`25A – 25B – 25C – 25D`** |
| **Cân bằng mức độ nhận thức MCQ** | ✅ ĐẠT | Cả 3 chương đều đạt tuyệt đối **`20 NB – 30 TH – 35 VD – 15 VDC`** |
| **Cân bằng `phan2_dung_sai.js`** | ✅ ĐẠT | **`20 C1 – 20 C2 – 20 C3`** (`lap-ke-hoach: 3`) \| **`126 Đúng / 114 Sai`** \| **13** mẫu pattern \| **0** `TTTT`/`FFFF` |
| **Kiểm định `scripts/audit-comm005.js`** | ✅ ĐẠT | **`0` lỗi nghiệp vụ/schema** *(chỉ còn 4 cảnh báo static `<script>` của `index.html` & warning legacy `van-dung-cao`)* \| **`0` cảnh báo** |
| **Kiểm tra `misconceptionTags` / `misconceptionTag`** | ✅ ĐẠT | **0** tag ngoài tập 10 tag chuẩn trên toàn bộ 360 câu |
| **Kiểm tra trùng lặp chéo & nội bộ** | ✅ ĐẠT | **0** cặp MCQ trùng/gần trùng (Jaccard ≥ 0,50); TF chỉ còn 1 cặp cùng khung thuật ngữ TT khác cấp học (`TF-004` THCS vs `TF-025` Tiểu học: `0,41`) |
| **Văn phong đề thi & thuật ngữ `DGDG.tex`** | ✅ ĐẠT | **0** tên tác giả; **0** dẫn chiếu mục/chương/bảng/hình trong câu dẫn; **0** từ cực đoan ở nhiễu MCQ; **0** lệch độ dài (`[0,65; 1,40]`); **0** LaTeX thô; **0** raw HTML; **0** markdown lệch; **0** lỗi viết thường sau `"Sai. "`; **0** thuật ngữ ngoài giáo trình (`3×3`, `1 phút`, `Rubric phân tích`, `Rubric tổng thể`, `Mô đun 3`) |
| **Tỷ lệ dẫn chiếu Thông tư / Công văn còn lại** | ✅ ĐẠT | Chỉ còn **8 / 360 câu (2,2%)**, đều bám sát trực tiếp `DGDG.tex`: C1 (`0`), C2 (`005, 008, 009`), C3 (`009`), TF (`TF-004, TF-015, TF-025, C2-TF-003`) |

> **Kết luận:** Toàn bộ 4 file dữ liệu (`chuong1.js`, `chuong2.js`, `chuong3.js`, `phan2_dung_sai.js`) đã được chuẩn hóa đồng bộ theo giáo trình gốc `DGDG.tex` với văn phong bài kiểm tra đại học chuẩn mực và vượt qua toàn bộ bài tự audit với **0 lỗi**.

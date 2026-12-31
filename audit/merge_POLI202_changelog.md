# CHANGELOG HỢP NHẤT NGÂN HÀNG ĐỀ POLI202 (TƯ TƯỞNG HỒ CHÍ MINH)

- **Ngày thực hiện:** `2026-12-31`
- **Tài liệu chuẩn (SSOT):** `C:\Users\Admin\OneDrive\Documents\HNUE\TTHCM\Câu hỏi trắc nghiệm Tư tưởng Hồ Chí Minh Trọn bộ.pdf`
- **Nhãn nguồn (`source`):** `"Sách trắc nghiệm tư tưởng hồ chí minh"` (290 câu PDF) | `"legacy"` (348 câu cũ giữ lại)
- **Giải thích bổ sung:** Toàn bộ 290 câu PDF được gắn giải thích chuẩn Giáo trình Bộ GD&ĐT 2021 với tiền tố `[Giải thích bổ sung]`.
- **File giữ nguyên (không chỉnh sửa):** 7 file chùm ngữ liệu đọc hiểu `data/tthcm/chum_ngu_lieu*.js` (72 chùm × 4 = 288 câu con), `TTHCM-C3-014` và `TTHCM-C6-050`.

## 1. Tổng quan Trước / Sau Hợp nhất

| Chương | Trước (MCQ cũ) | Loại bỏ (cũ) | Giữ/Sửa (`legacy`) | Thêm từ PDF | **Sau (MCQ)** | Chùm (câu con) | **Tổng câu** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Chương 1 | 86 | 17 | 69 | 25 | **94** | 11 (44) | **138** |
| Chương 2 | 99 | 16 | 83 | 50 | **133** | 11 (44) | **177** |
| Chương 3 | 102 | 28 | 74 | 60 | **134** | 17 (68) | **202** |
| Chương 4 | 20 | 6 | 14 | 51 | **65** | 11 (44) | **109** |
| Chương 5 | 20 | 10 | 10 | 50 | **60** | 8 (32) | **92** |
| Chương 6 | 111 | 13 | 98 | 54 | **152** | 14 (56) | **208** |
| **TỔNG** | **438** | **90** | **348** | **290** | **638** | **72 (288)** | **926** |

## 2. File Sao lưu & File Hệ thống Đã Cập nhật

### 2.1. File sao lưu (`.backup.20261231`)
- `data/tthcm/chuong1.js.backup.20261231`
- `data/tthcm/chuong2.js.backup.20261231`
- `data/tthcm/chuong3.js.backup.20261231`
- `data/tthcm/chuong4.js.backup.20261231`
- `data/tthcm/chuong5.js.backup.20261231`
- `data/tthcm/chuong6.js.backup.20261231`

### 2.2. File mã nguồn & cấu hình đã cập nhật
- `data/tthcm/chuong1.js` .. `data/tthcm/chuong6.js`: dữ liệu hợp nhất (638 câu đơn MCQ).
- `src/data/subjects.js`: cập nhật `heroLead` và `bankSummary.totalQuestions` từ `726` → `926`; nâng cache-buster `?v=4` cho `chuong1..6.js`.
- `src/components/question-card.js`: hiển thị nhãn nguồn gọn cho `legacy` (`Nguồn: Ngân hàng bổ sung`) và `Sách trắc nghiệm tư tưởng hồ chí minh` (không lặp nếu `reference` đã ghi sẵn).
- `scripts/audit-tthcm.js`: cập nhật `EXPECTED_MCQ_FILES`, `VALID_SOURCES`, kiểm tra `dataScripts` từ `subjects.js`, thêm kiểm tra cấm nhắc chữ cái A/B/C/D trong giải thích MCQ và bắt buộc `[Giải thích bổ sung]` cho câu PDF, ngoại lệ `C. Mác` trong `OPT_PREFIX_RE`, tách kiểm định lệch độ dài `< 5%` cho `legacy` (giữ nguyên văn PDF).

## 3. Câu PDF Bị Loại Theo Yêu Cầu Người Dùng (1 câu)

- **`PDF-C5-12`** (Chương 5, Câu 12, Tr.34): *Có bao nhiêu nguyên tắc xây dựng và hoạt động của Mặt trận Dân tộc thống nhất theo tư tưởng Hồ Chí Minh?* — Đã loại bỏ theo quyết định người dùng do mâu thuẫn số lượng (PDF ghi 4 nguyên tắc, GT 2021 & bản cũ ghi 3 nguyên tắc).

## 4. Danh sách Đầy đủ 74 Câu Cũ Được Thay Thế Bởi PDF

| ID cũ bị thay | Loại trùng | Câu PDF thay thế | Tóm tắt câu cũ |
| :--- | :--- | :--- | :--- |
| `TTHCM-C1-006` | Trùng hẳn | `PDF-C1-23` | Phương pháp nào nghiên cứu sự vật và hiện tượng theo trình tự thời gian, quá trình d… |
| `TTHCM-C1-009` | Trùng hẳn | `PDF-C1-19` | Phải đứng trên lập trường của giai cấp công nhân, quan điểm của chủ nghĩa Mác – Lêni… |
| `TTHCM-C1-010` | Trùng hẳn | `PDF-C1-22` | Phương pháp nào nghiên cứu một cách tổng quát nhằm tìm ra được bản chất của sự vật, … |
| `TTHCM-C1-014` | Trùng hẳn | `PDF-C1-07` | Chọn câu trả lời đúng nhất theo Nghị quyết của UNESCO |
| `TTHCM-C1-025` | Trùng hẳn | `PDF-C1-10` | Nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng và cách mạng Việt Nam là? |
| `TTHCM-C2-001` | Trùng hẳn | `PDF-C2-39` | Truyền thống quý báu nhất của dân tộc Việt Nam được Hồ Chí Minh kế thừa và phát triể… |
| `TTHCM-C2-008` | Trùng hẳn | `PDF-C2-04` | Hồ Chí Minh đã từng dạy học ở ngôi trường nào? |
| `TTHCM-C2-016` | Trùng hẳn | `PDF-C2-48` | Theo Hồ Chí Minh, ưu điểm lớn nhất của học thuyết Khổng Tử là gì? |
| `TTHCM-C2-036` | Trùng hẳn | `PDF-C2-14` | Thời kỳ nào của Hồ Chí Minh có ý nghĩa vạch ra con đường cách mạng Việt Nam? |
| `TTHCM-C2-054` | Trùng hẳn | `PDF-C2-02` | Người thầy giáo đầu tiên của Nguyễn Tất Thành là ai? |
| `TTHCM-C2-088` | Trùng hẳn | `PDF-C2-26` | Đặc trưng nổi bật nhất của giai đoạn **1930–1941** trong quá trình phát triển Tư tưở… |
| `TTHCM-C2-089` | Trùng hẳn | `PDF-C2-01` | Giai đoạn **trước năm 1911** của Nguyễn Tất Thành có ý nghĩa quyết định đối với việc… |
| `TTHCM-C3-003` | Trùng hẳn | `PDF-C3-14` | Theo Hồ Chí Minh, cách mạng giải phóng dân tộc muốn giành được thắng lợi phải đi the… |
| `TTHCM-C3-019` | Trùng hẳn | `PDF-C3-13` | Theo Hồ Chí Minh, mâu thuẫn chủ yếu ở các nước thuộc địa là mâu thuẫn giữa: |
| `TTHCM-C3-020` | Trùng hẳn | `PDF-C3-11` | Trong Tư tưởng Hồ Chí Minh, nhiệm vụ hàng đầu, trên hết, trước hết của cách mạng Việ… |
| `TTHCM-C3-030` | Trùng hẳn | `PDF-C2-33` | Điều mong muốn cuối cùng của Hồ Chí Minh được nêu trong Di chúc là gì? |
| `TTHCM-C3-033` | Trùng hẳn | `PDF-C3-50` | Theo Hồ Chí Minh, đặc điểm của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam là gì? |
| `TTHCM-C3-042` | Trùng hẳn | `PDF-C3-47` | Theo Hồ Chí Minh, muốn xây dựng CNXH, trước hết cần phải có: |
| `TTHCM-C3-044` | Trùng hẳn | `PDF-C3-38` | Theo Hồ Chí Minh, đặc trưng kinh tế nổi bật nhất của CNXH là gì? |
| `TTHCM-C3-054` | Trùng hẳn | `PDF-C3-22` | Theo Hồ Chí Minh, lực lượng giải phóng dân tộc bao gồm: |
| `TTHCM-C3-062` | Trùng hẳn | `PDF-C3-60` | Nội dung cơ bản trong con đường cứu nước của Hồ Chí Minh là: |
| `TTHCM-C3-084` | Trùng hẳn | `PDF-C3-26` | Luận điểm nào được đánh giá là **sáng tạo nhất, đột phá lý luận lớn nhất** của Hồ Ch… |
| `TTHCM-C4-001` | Trùng hẳn | `PDF-C4-50` | Theo Hồ Chí Minh, công tác gốc của Đảng là gì? |
| `TTHCM-C4-005` | Trùng hẳn | `PDF-C6-49` | Theo tư tưởng Hồ Chí Minh, mọi việc thành công hay thất bại là do: |
| `TTHCM-C4-010` | Trùng hẳn | `PDF-C4-08` | Chọn phương án ĐÚNG điền vào dấu ba chấm. Hồ Chí Minh khẳng định: “Đảng ta là đạo đứ… |
| `TTHCM-C4-016` | Trùng hẳn | `PDF-C4-28` | “Giặc nội xâm” theo Tư tưởng Hồ Chí Minh là gì? |
| `TTHCM-C5-004` | Trùng hẳn | `PDF-C5-06` | Theo Hồ Chí Minh, nền tảng của khối đại đoàn kết dân tộc là: |
| `TTHCM-C5-007` | Trùng hẳn | `PDF-C5-12` | Theo Hồ Chí Minh, có mấy nguyên tắc xây dựng và hoạt động của Mặt trận Dân tộc thống… |
| `TTHCM-C5-015` | Trùng hẳn | `PDF-C5-37` | Trong quá trình hoạt động cách mạng của mình, Hồ Chí Minh đã hình thành được mấy tần… |
| `TTHCM-C6-002` | Trùng hẳn | `PDF-C6-05` | Theo Hồ Chí Minh, tính chất của nền văn hóa mà chúng ta xây dựng là: |
| `TTHCM-C6-013` | Trùng hẳn | `PDF-C6-13` | Điền vào chỗ trống để hoàn thiện câu nói của Hồ Chí Minh: “Văn hóa … cho quốc dân đi… |
| `TTHCM-C6-035` | Trùng hẳn | `PDF-C6-34` | Luận điểm: “Đạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tranh, rèn lu… |
| `TTHCM-C6-096` | Trùng hẳn | `PDF-C6-30` | Trong bốn chuẩn mực đạo đức cách mạng của Hồ Chí Minh, chuẩn mực nào giữ vị trí **qu… |
| `TTHCM-C1-001` | Same-same | `PDF-C1-06` | Đại hội Đại biểu toàn quốc lần thứ mấy của Đảng Cộng sản Việt Nam xác định: “Chủ ngh… |
| `TTHCM-C1-002` | Same-same | `PDF-C1-13` | Thuật ngữ “Tư tưởng” trong Tư tưởng Hồ Chí Minh được dùng theo nghĩa nào? |
| `TTHCM-C1-005` | Same-same | `PDF-C1-15` | Đối tượng nghiên cứu của môn học Tư tưởng Hồ Chí Minh là gì? |
| `TTHCM-C1-015` | Same-same | `PDF-C1-10` | Chọn câu trả lời ĐÚNG NHẤT. |
| `TTHCM-C1-022` | Same-same | `PDF-C1-15` | Đối tượng của môn tư tưởng Hồ Chí Minh là gì? |
| `TTHCM-C1-058` | Same-same | `PDF-C1-06` | Trong nhận thức của Đại hội VII (1991), Tư tưởng Hồ Chí Minh được xác định ra sao tr… |
| `TTHCM-C1-080` | Same-same | `PDF-C1-15` | Đối tượng nghiên cứu môn Tư tưởng Hồ Chí Minh gồm hai bộ phận gắn bó chặt chẽ nào? |
| `TTHCM-C1-082` | Same-same | `PDF-C1-17` | Cơ sở phương pháp luận chung nhất (tầng triết học) của việc nghiên cứu Tư tưởng Hồ C… |
| `TTHCM-C1-086` | Same-same | `PDF-C1-25` | Nhận định “Học tập Tư tưởng Hồ Chí Minh giúp sinh viên nâng cao năng lực tư duy lý l… |
| `TTHCM-C2-050` | Same-same | `PDF-C4-15` | Chọn phương án đúng điền vào dấu ba chấm. Hồ Chí Minh khẳng định: “bây giờ học thuyế… |
| `TTHCM-C2-065` | Same-same | `PDF-C2-43` | Trong những tiền đề tư tưởng – lý luận, tiền đề nào quyết định bản chất cách mạng và… |
| `TTHCM-C2-085` | Same-same | `PDF-C2-07` | Giai đoạn nào đánh dấu bước ngoặt Nguyễn Ái Quốc chuyển từ **chủ nghĩa yêu nước sang… |
| `TTHCM-C2-086` | Same-same | `PDF-C2-14` | Giai đoạn **1920–1930** trong quá trình hình thành Tư tưởng Hồ Chí Minh có vị trí đặ… |
| `TTHCM-C3-008` | Same-same | `PDF-C3-26` | Chọn phương án ĐÚNG điền vào dấu ba chấm, Theo Hồ Chí Minh: “Cách mạng giải phóng dâ… |
| `TTHCM-C3-013` | Same-same | `PDF-C3-02` | Theo Hồ Chí Minh độc lập, tự do là quyền: |
| `TTHCM-C3-021` | Same-same | `PDF-C3-12` | Giải phóng dân tộc theo Tư tưởng Hồ Chí Minh, xét về thực chất là: |
| `TTHCM-C3-024` | Same-same | `PDF-C3-31` | Theo Hồ Chí Minh, hình thức bạo lực trong cách mạng giải phóng dân tộc là: |
| `TTHCM-C3-037` | Same-same | `PDF-C3-36` | Chọn phương án ĐÚNG điền vào dấu ba chấm. Theo Hồ Chí Minh “tiến lên chủ nghĩa xã hộ… |
| `TTHCM-C3-045` | Same-same | `PDF-C3-39` | Theo Hồ Chí Minh, nguyên tắc phân phối chủ yếu của CNXH là gì? |
| `TTHCM-C3-048` | Same-same | `PDF-C2-33` | Điều mong muốn cuối cùng của Hồ Chí Minh là gì? |
| `TTHCM-C3-053` | Same-same | `PDF-C3-17` | Trong tư tưởng Hồ Chí Minh về giải phóng dân tộc, giải phóng giai cấp và giải phóng … |
| `TTHCM-C3-055` | Same-same | `PDF-C3-12` | Giải phóng dân tộc theo Hồ Chí Minh thực chất là: |
| `TTHCM-C3-061` | Same-same | `PDF-C3-24` | Theo Hồ Chí Minh, cách mạng giải phóng dân tộc là sự nghiệp đoàn kết của: |
| `TTHCM-C3-066` | Same-same | `PDF-C3-02` | Theo Hồ Chí Minh, độc lập, tự do là: |
| `TTHCM-C3-068` | Same-same | `PDF-C3-31` | Theo Hồ Chí Minh, bạo lực cách mạng là đấu tranh: |
| `TTHCM-C3-073` | Same-same | `PDF-C6-40` | Theo Hồ Chí Minh, kẻ thù hung ác của chủ nghĩa xã hội là gì: |
| `TTHCM-C3-098` | Same-same | `PDF-C3-50` | Đặc điểm lớn nhất của **thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam** mà Hồ Chí M… |
| `TTHCM-C4-011` | Same-same | `PDF-C4-35` | Theo Tư tưởng Hồ Chí Minh: Nhà nước của Nhân dân là: |
| `TTHCM-C4-019` | Same-same | `PDF-C4-28` | Những căn bệnh nào trong bộ máy nhà nước mà Hồ Chí Minh gọi là "giặc nội xâm"? |
| `TTHCM-C5-002` | Same-same | `PDF-C5-10` | Hình thức tổ chức của khối đại đoàn kết dân tộc là gì? |
| `TTHCM-C5-009` | Same-same | `PDF-C5-17` | Chọn phương án ĐÚNG với Tư tưởng Hồ Chí Minh: |
| `TTHCM-C5-010` | Same-same | `PDF-C5-10` | Theo Tư tưởng Hồ Chí Minh, cả dân tộc chỉ trở thành lực lượng to lớn khi nào? |
| `TTHCM-C5-011` | Same-same | `PDF-C5-01` | Theo Hồ Chí Minh, đại đoàn kết dân tộc có ý nghĩa thế nào trong sự nghiệp cách mạng? |
| `TTHCM-C5-018` | Same-same | `PDF-C5-48` | Theo Tư tưởng Hồ Chí Minh, để tranh thủ sự giúp đỡ của các nước XHCN trong đấu tranh… |
| `TTHCM-C5-019` | Same-same | `PDF-C5-32` | Trong những khẩu hiệu tập hợp lực lượng dưới đây, khẩu hiệu nào do Hồ Chí Minh nêu l… |
| `TTHCM-C5-020` | Same-same | `PDF-C5-22` | Quan điểm của Hồ Chí Minh về nguyên tắc ngoại giao là gì? |
| `TTHCM-C6-052` | Same-same | `PDF-C6-26` | Hồ Chí Minh chỉ rõ: “Làm cách mạng để cải tạo xã hội cũ thành xã hội mới là một sự n… |
| `TTHCM-C6-072` | Same-same | `PDF-C6-47` | Theo Hồ Chí Minh thì CON NGƯỜI: |
| `TTHCM-C6-076` | Same-same | `PDF-C6-45` | Theo Hồ Chí Minh, chữ “người” nghĩa là: |
| `TTHCM-C6-079` | Same-same | `PDF-C6-11` | Theo Hồ Chí Minh thì HỌC để làm gì? |
| `TTHCM-C6-088` | Same-same | `PDF-C6-47` | Con người theo quan điểm Hồ Chí Minh là: |

## 5. Danh sách Đầy đủ 16 Câu Cũ Bị Xóa (14 trùng nội bộ + 2 vụn vặt)

| ID cũ bị xóa | Nhóm lý do | Chi tiết |
| :--- | :--- | :--- |
| `TTHCM-C1-018` | Trùng nội bộ (giữ `TTHCM-C1-002`) | Trùng hoàn toàn câu hỏi với C1-002 (mà C1-002 đã được đưa vào nhóm Same-same thay bằng PDF-C1-13). |
| `TTHCM-C1-020` | Trùng nội bộ (giữ `TTHCM-C1-012`) | Trùng hoàn toàn với C1-012 (cùng hỏi năm chính thức sử dụng khái niệm TTHCM: 1991). Giữ C1-012. |
| `TTHCM-C1-064` | Trùng nội bộ (giữ `TTHCM-C1-049`) | Trùng kịch bản/ý kiểm tra với C1-049 (lỗi gán ngược định nghĩa ĐH XI vào ĐH VII). Giữ C1-049. |
| `TTHCM-C2-002` | Trùng nội bộ (giữ `TTHCM-C2-058`) | Trùng nội dung với C2-058 (thành lập Hội VNCMTN: 1925 vs tháng 6/1925). Giữ C2-058 vì chính xác hơn (tháng/năm). |
| `TTHCM-C2-030` | Trùng nội bộ (giữ `TTHCM-C2-027`) | Gần trùng với C2-027 (cùng hỏi ảnh hưởng từ cụ Nguyễn Sinh Sắc thời niên thiếu). Giữ C2-027. |
| `TTHCM-C2-068` | Trùng nội bộ (giữ `TTHCM-C2-042`) | Trùng hoàn toàn với C2-042 (ngày Bác về nước trực tiếp lãnh đạo CM: 28/01/1941). Giữ C2-042. |
| `TTHCM-C3-060` | Trùng nội bộ (giữ `TTHCM-C3-049`) | Trùng hoàn toàn với C3-049 (cùng trích câu mở đầu Tuyên ngôn Độc lập 1945). Giữ C3-049. |
| `TTHCM-C3-064` | Trùng nội bộ (giữ `TTHCM-C3-023`) | Trùng hoàn toàn với C3-023 (CMGPDT muốn thắng lợi phải có Đảng của GCCN lãnh đạo). Giữ C3-023. |
| `TTHCM-C3-075` | Trùng nội bộ (giữ `TTHCM-C3-046`) | Trùng hoàn toàn với C3-046 (đặc trưng chính trị nổi bật của CNXH: dân chủ triệt để). Giữ C3-046. |
| `TTHCM-C3-101` | Trùng nội bộ (giữ `TTHCM-C3-077`) | Trùng ý cốt lõi với C3-077 (mối quan hệ cải tạo cũ – xây mới). Giữ C3-077 (giữ nguyên câu chuẩn pdf-500). |
| `TTHCM-C6-015` | Trùng nội bộ (giữ `TTHCM-C6-022`) | Cặp gương đảo chiều với C6-022 (cùng gắn "Văn hóa nghệ thuật cũng là một mặt trận" ↔ "Vị trí và vai trò của văn hóa"). Giữ C6-022. |
| `TTHCM-C6-030` | Trùng nội bộ (giữ `TTHCM-C6-099`) | Trùng hoàn toàn với C6-099 (phẩm chất "Chính" trong 3 mối quan hệ). Giữ C6-099 (văn phong rõ hơn, không dính lỗi). |
| `TTHCM-C6-060` | Trùng nội bộ (giữ `TTHCM-C6-106`) | Cùng trích "Đạo đức cách mạng không phải trên trời sa xuống..."; C6-106 hỏi chính xác tên nguyên tắc (Tu dưỡng đạo đức suốt đời), sắc nét hơn C6-060. |
| `TTHCM-C6-089` | Trùng nội bộ (giữ `TTHCM-C6-026`) | Trùng ý "đạo đức là gốc của người cách mạng" với C6-026 (C6-026 còn đặt tương quan đức – tài hay hơn). Giữ C6-026. |
| `TTHCM-C2-015` | Chi tiết vụn vặt | Chi tiết sự kiện hậu thế vụn vặt (ngày khởi công 02/9/1973 và khánh thành 29/8/1975 Lăng Chủ tịch HCM), không thuộc trọng tâm lý luận & lịch sử tư tưởng POLI202. |
| `TTHCM-C2-029` | Chi tiết vụn vặt | Chi tiết giờ mất cơ học (9h47 vs 9h45 ngày 02/9/1969) mang tính đố mẹo vụn vặt, không phù hợp mục tiêu ôn tập tư tưởng học phần POLI202 (cần lưu ý: có thể giữ nếu giảng viên hay hỏi). |

## 6. Danh sách Đầy đủ 35 Câu Cũ Đã Sửa (giữ nguyên ID & đáp án)

| ID cũ | Thay đổi đã áp dụng |
| :--- | :--- |
| `TTHCM-C1-021` | Làm rõ câu dẫn: "Mục đích tư tưởng..." → "Mục tiêu bao trùm, xuyên suốt của Tư tưởng Hồ Chí Minh...". |
| `TTHCM-C1-043` | Bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `mọi`) ở hai phương án nhiễu. |
| `TTHCM-C1-046` | Bỏ cụm từ tuyệt đối hóa (`tách rời hoàn toàn`) ở phương án nhiễu. |
| `TTHCM-C1-055` | Làm mềm 3 phương án nhiễu, bỏ các từ tuyệt đối/phủ định mạnh (`bác bỏ toàn bộ`, `hoàn toàn không`, `chưa từng`). |
| `TTHCM-C1-063` | Bỏ từ tuyệt đối hóa (`duy nhất`) ở phương án nhiễu. |
| `TTHCM-C2-041` | Ghi chú thêm phiên âm `Lôdobi` trong `explanation` để đồng nhất với SSOT PDF. |
| `TTHCM-C2-061` | Sửa lỗi dấu câu trong trích dẫn: `đau khổ?` → `đau khổ!`. |
| `TTHCM-C2-069` | Sửa lỗi chính tả trong `explanation`: `tước lục` → `tước lột`. |
| `TTHCM-C3-001` | Làm rõ câu dẫn hỏi theo nguyên văn phát biểu tháng 1/1946 để tránh tranh cãi sát chữ. |
| `TTHCM-C3-034` | Bổ sung chủ đề "về công nghiệp hóa ở Việt Nam" vào câu dẫn cho rõ phạm vi. |
| `TTHCM-C3-041` | Viết lại 3 phương án nhiễu có cấu trúc 3 vế tương đương, xóa lỗi lộ đáp án dạng bao hàm tập hợp. |
| `TTHCM-C3-096` | Cân đối lại 3 phương án nhiễu, bỏ các từ thu hẹp/thừa (`tập trung riêng`, `đề cập riêng`, `cồng kềnh`). |
| `TTHCM-C4-004` | Chỉnh câu dẫn chính xác hơn về mặt lịch sử (ngày 03/02/1930 là ngày kỷ niệm do Đại hội III ấn định). |
| `TTHCM-C6-001` | Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-003` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-005` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-007` | Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-009` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-016` | Bỏ tham chiếu chữ cái `A, B` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-018` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-024` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` và tách rõ phương án nhiễu giao nghĩa `Vị trí và vai trò của văn hóa` → `Nguồn gốc, bản chất của văn hóa`. |
| `TTHCM-C6-025` | Giảm mơ hồ giữa `Xây dựng nền văn hóa mới` và `Tính chất của nền văn hóa`. |
| `TTHCM-C6-026` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-028` | Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-031` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-032` | Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-034` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-036` | Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-040` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-041` | Bỏ tham chiếu chữ cái `B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-074` | Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-075` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-081` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-082` | Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle). |
| `TTHCM-C6-083` | Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle). |

*Ghi chú:* `TTHCM-C3-014` (giữ nguyên theo chỉ đạo người dùng) và `TTHCM-C6-050` (4 phương án đều là bút danh thật) không chỉnh sửa.

## 7. Danh sách Đầy đủ 290 Câu Thêm Mới Từ PDF Chuẩn

| ID mới | PDF ID | Chương / Mục | Mức độ | Ghi chú kỹ thuật |
| :--- | :--- | :--- | :---: | :--- |
| `TTHCM-C1-087` | `PDF-C1-01` | `chuong1/nhan-thuc-dai-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-088` | `PDF-C1-02` | `chuong1/nhan-thuc-dai-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-089` | `PDF-C1-03` | `chuong1/nhan-thuc-dai-hoi` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C1-090` | `PDF-C1-04` | `chuong1/nhan-thuc-dai-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-091` | `PDF-C1-05` | `chuong1/nhan-thuc-dai-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-092` | `PDF-C1-06` | `chuong1/nhan-thuc-dai-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-093` | `PDF-C1-07` | `chuong1/nhan-thuc-dai-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-094` | `PDF-C1-08` | `chuong1/khai-niem-dh11` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-095` | `PDF-C1-09` | `chuong1/khai-niem-dh11` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-096` | `PDF-C1-10` | `chuong1/nhan-thuc-dai-hoi` | `NB` | Đổi phương án D: "cả ba đáp án trên" → "tất cả các phương án còn lại" |
| `TTHCM-C1-097` | `PDF-C1-11` | `chuong1/khai-niem-dh11` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-098` | `PDF-C1-12` | `chuong1/khai-niem-dh11` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-099` | `PDF-C1-13` | `chuong1/khai-niem-dh11` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C1-100` | `PDF-C1-14` | `chuong1/khai-niem-dh11` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-101` | `PDF-C1-15` | `chuong1/doi-tuong-pp-y-nghia` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-102` | `PDF-C1-16` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-103` | `PDF-C1-17` | `chuong1/doi-tuong-pp-y-nghia` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-104` | `PDF-C1-18` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-105` | `PDF-C1-19` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-106` | `PDF-C1-20` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-107` | `PDF-C1-21` | `chuong1/doi-tuong-pp-y-nghia` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-108` | `PDF-C1-22` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-109` | `PDF-C1-23` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C1-110` | `PDF-C1-24` | `chuong1/doi-tuong-pp-y-nghia` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C1-111` | `PDF-C1-25` | `chuong1/doi-tuong-pp-y-nghia` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-100` | `PDF-C2-01` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-101` | `PDF-C2-02` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-102` | `PDF-C2-03` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-103` | `PDF-C2-04` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-104` | `PDF-C2-05` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-105` | `PDF-C2-06` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-106` | `PDF-C2-07` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-107` | `PDF-C2-08` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-108` | `PDF-C2-09` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-109` | `PDF-C2-10` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-110` | `PDF-C2-11` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-111` | `PDF-C2-12` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-112` | `PDF-C2-13` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-113` | `PDF-C2-14` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-114` | `PDF-C2-15` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-115` | `PDF-C2-16` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-116` | `PDF-C2-17` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-117` | `PDF-C2-18` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-118` | `PDF-C2-19` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-119` | `PDF-C2-20` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-120` | `PDF-C2-21` | `chuong2/qua-trinh-phan-ki` | `TH` | Đổi phương án D: "Cả ba đáp án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C2-121` | `PDF-C2-22` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-122` | `PDF-C2-23` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-123` | `PDF-C2-24` | `chuong2/co-so-thuc-tien` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-124` | `PDF-C2-25` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-125` | `PDF-C2-26` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-126` | `PDF-C2-27` | `chuong2/qua-trinh-phan-ki` | `TH` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C2-127` | `PDF-C2-28` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-128` | `PDF-C2-29` | `chuong2/qua-trinh-phan-ki` | `TH` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C2-129` | `PDF-C2-30` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-130` | `PDF-C2-31` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-131` | `PDF-C2-32` | `chuong2/qua-trinh-phan-ki` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-132` | `PDF-C2-33` | `chuong2/qua-trinh-phan-ki` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-133` | `PDF-C2-34` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-134` | `PDF-C2-35` | `chuong2/co-so-thuc-tien` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-135` | `PDF-C2-36` | `chuong2/co-so-thuc-tien` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-136` | `PDF-C2-37` | `chuong2/co-so-thuc-tien` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-137` | `PDF-C2-38` | `chuong2/co-so-thuc-tien` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-138` | `PDF-C2-39` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-139` | `PDF-C2-40` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-140` | `PDF-C2-41` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-141` | `PDF-C2-42` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-142` | `PDF-C2-43` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-143` | `PDF-C2-44` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-144` | `PDF-C2-45` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-145` | `PDF-C2-46` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-146` | `PDF-C2-47` | `chuong2/co-so-li-luan` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C2-147` | `PDF-C2-48` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C2-148` | `PDF-C2-49` | `chuong2/co-so-li-luan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C2-149` | `PDF-C2-50` | `chuong2/co-so-li-luan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-103` | `PDF-C3-01` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-104` | `PDF-C3-02` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-105` | `PDF-C3-03` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-106` | `PDF-C3-04` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-107` | `PDF-C3-05` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-108` | `PDF-C3-06` | `chuong3/doc-lap-dan-toc` | `TH` | Bỏ dấu ngoặc kép đóng thừa cuối phương án D |
| `TTHCM-C3-109` | `PDF-C3-07` | `chuong3/doc-lap-dan-toc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-110` | `PDF-C3-08` | `chuong3/doc-lap-dan-toc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-111` | `PDF-C3-09` | `chuong3/doc-lap-dan-toc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-112` | `PDF-C3-10` | `chuong3/doc-lap-dan-toc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-113` | `PDF-C3-11` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-114` | `PDF-C3-12` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-115` | `PDF-C3-13` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-116` | `PDF-C3-14` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-117` | `PDF-C3-15` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-118` | `PDF-C3-16` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-119` | `PDF-C3-17` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-120` | `PDF-C3-18` | `chuong3/cm-giai-phong-dt` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C3-121` | `PDF-C3-19` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-122` | `PDF-C3-20` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-123` | `PDF-C3-21` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-124` | `PDF-C3-22` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-125` | `PDF-C3-23` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-126` | `PDF-C3-24` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-127` | `PDF-C3-25` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-128` | `PDF-C3-26` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-129` | `PDF-C3-27` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-130` | `PDF-C3-28` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-131` | `PDF-C3-29` | `chuong3/cm-giai-phong-dt` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C3-132` | `PDF-C3-30` | `chuong3/cm-giai-phong-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-133` | `PDF-C3-31` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-134` | `PDF-C3-32` | `chuong3/cm-giai-phong-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-135` | `PDF-C3-33` | `chuong3/cm-giai-phong-dt` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C3-136` | `PDF-C3-34` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-137` | `PDF-C3-35` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-138` | `PDF-C3-36` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-139` | `PDF-C3-37` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-140` | `PDF-C3-38` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-141` | `PDF-C3-39` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-142` | `PDF-C3-40` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-143` | `PDF-C3-41` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-144` | `PDF-C3-42` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-145` | `PDF-C3-43` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-146` | `PDF-C3-44` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-147` | `PDF-C3-45` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-148` | `PDF-C3-46` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-149` | `PDF-C3-47` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-150` | `PDF-C3-48` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-151` | `PDF-C3-49` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-152` | `PDF-C3-50` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-153` | `PDF-C3-51` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-154` | `PDF-C3-52` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-155` | `PDF-C3-53` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-156` | `PDF-C3-54` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C3-157` | `PDF-C3-55` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-158` | `PDF-C3-56` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-159` | `PDF-C3-57` | `chuong3/chu-nghia-xa-hoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-160` | `PDF-C3-58` | `chuong3/chu-nghia-xa-hoi` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C3-161` | `PDF-C3-59` | `chuong3/doc-lap-dan-toc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C3-162` | `PDF-C3-60` | `chuong3/chu-nghia-xa-hoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-021` | `PDF-C4-01` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-022` | `PDF-C4-02` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-023` | `PDF-C4-03` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-024` | `PDF-C4-04` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-025` | `PDF-C4-05` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-026` | `PDF-C4-06` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-027` | `PDF-C4-07` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-028` | `PDF-C4-08` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-029` | `PDF-C4-09` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-030` | `PDF-C4-10` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-031` | `PDF-C4-11` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-032` | `PDF-C4-12` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-033` | `PDF-C4-13` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-034` | `PDF-C4-14` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-035` | `PDF-C4-15` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-036` | `PDF-C4-16` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-037` | `PDF-C4-17` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-038` | `PDF-C4-18` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-039` | `PDF-C4-19` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-040` | `PDF-C4-20` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-041` | `PDF-C4-21` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-042` | `PDF-C4-22` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-043` | `PDF-C4-23` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-044` | `PDF-C4-24` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-045` | `PDF-C4-25` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-046` | `PDF-C4-26` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-047` | `PDF-C4-27` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-048` | `PDF-C4-28` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-049` | `PDF-C4-29` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-050` | `PDF-C4-30` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-051` | `PDF-C4-31` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-052` | `PDF-C4-32` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-053` | `PDF-C4-33` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-054` | `PDF-C4-34` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-055` | `PDF-C4-35` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-056` | `PDF-C4-36` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-057` | `PDF-C4-37` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-058` | `PDF-C4-38` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-059` | `PDF-C4-39` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-060` | `PDF-C4-40` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-061` | `PDF-C4-41` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-062` | `PDF-C4-42` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-063` | `PDF-C4-43` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-064` | `PDF-C4-44` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-065` | `PDF-C4-45` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-066` | `PDF-C4-46` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-067` | `PDF-C4-47` | `chuong4/nha-nuoc-nhan-dan` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-068` | `PDF-C4-48` | `chuong4/dang-cong-san` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C4-069` | `PDF-C4-49` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-070` | `PDF-C4-50` | `chuong4/dang-cong-san` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C4-071` | `PDF-C4-51` | `chuong4/nha-nuoc-nhan-dan` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-021` | `PDF-C5-01` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-022` | `PDF-C5-02` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-023` | `PDF-C5-03` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-024` | `PDF-C5-04` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-025` | `PDF-C5-05` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-026` | `PDF-C5-06` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-027` | `PDF-C5-07` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-028` | `PDF-C5-08` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-029` | `PDF-C5-09` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-030` | `PDF-C5-10` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-031` | `PDF-C5-11` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-032` | `PDF-C5-13` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-033` | `PDF-C5-14` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-034` | `PDF-C5-15` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-035` | `PDF-C5-16` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-036` | `PDF-C5-17` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-037` | `PDF-C5-18` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-038` | `PDF-C5-19` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-039` | `PDF-C5-20` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-040` | `PDF-C5-21` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-041` | `PDF-C5-22` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-042` | `PDF-C5-23` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-043` | `PDF-C5-24` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-044` | `PDF-C5-25` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-045` | `PDF-C5-26` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-046` | `PDF-C5-27` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-047` | `PDF-C5-28` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-048` | `PDF-C5-29` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-049` | `PDF-C5-30` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-050` | `PDF-C5-31` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-051` | `PDF-C5-32` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-052` | `PDF-C5-33` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-053` | `PDF-C5-34` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-054` | `PDF-C5-35` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-055` | `PDF-C5-36` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-056` | `PDF-C5-37` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-057` | `PDF-C5-38` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-058` | `PDF-C5-39` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-059` | `PDF-C5-40` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-060` | `PDF-C5-41` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-061` | `PDF-C5-42` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-062` | `PDF-C5-43` | `chuong5/dai-doan-ket-dt` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-063` | `PDF-C5-44` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-064` | `PDF-C5-45` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C5-065` | `PDF-C5-46` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-066` | `PDF-C5-47` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-067` | `PDF-C5-48` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-068` | `PDF-C5-49` | `chuong5/doan-ket-quoc-te` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-069` | `PDF-C5-50` | `chuong5/dai-doan-ket-dt` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C5-070` | `PDF-C5-51` | `chuong5/doan-ket-quoc-te` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-112` | `PDF-C6-01` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-113` | `PDF-C6-02` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-114` | `PDF-C6-03` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-115` | `PDF-C6-04` | `chuong6/van-hoa` | `NB` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C6-116` | `PDF-C6-05` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-117` | `PDF-C6-06` | `chuong6/van-hoa` | `TH` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C6-118` | `PDF-C6-07` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-119` | `PDF-C6-08` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-120` | `PDF-C6-09` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-121` | `PDF-C6-10` | `chuong6/van-hoa` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C6-122` | `PDF-C6-11` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-123` | `PDF-C6-12` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-124` | `PDF-C6-13` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-125` | `PDF-C6-14` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-126` | `PDF-C6-15` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-127` | `PDF-C6-16` | `chuong6/van-hoa` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C6-128` | `PDF-C6-17` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-129` | `PDF-C6-18` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-130` | `PDF-C6-19` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-131` | `PDF-C6-20` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-132` | `PDF-C6-21` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-133` | `PDF-C6-22` | `chuong6/dao-duc` | `TH` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C6-134` | `PDF-C6-23` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-135` | `PDF-C6-24` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-136` | `PDF-C6-25` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-137` | `PDF-C6-26` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-138` | `PDF-C6-27` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-139` | `PDF-C6-28` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-140` | `PDF-C6-29` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-141` | `PDF-C6-30` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-142` | `PDF-C6-31` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-143` | `PDF-C6-32` | `chuong6/con-nguoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-144` | `PDF-C6-33` | `chuong6/dao-duc` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C6-145` | `PDF-C6-34` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-146` | `PDF-C6-35` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-147` | `PDF-C6-36` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-148` | `PDF-C6-37` | `chuong6/con-nguoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-149` | `PDF-C6-38` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-150` | `PDF-C6-39` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-151` | `PDF-C6-40` | `chuong6/dao-duc` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-152` | `PDF-C6-41` | `chuong6/dao-duc` | `NB` | Đổi phương án D: "Tất cả các phương án trên" → "Tất cả các phương án còn lại" |
| `TTHCM-C6-153` | `PDF-C6-42` | `chuong6/dao-duc` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C6-154` | `PDF-C6-43` | `chuong6/dao-duc` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-155` | `PDF-C6-44` | `chuong6/con-nguoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-156` | `PDF-C6-45` | `chuong6/con-nguoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-157` | `PDF-C6-46` | `chuong6/con-nguoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-158` | `PDF-C6-47` | `chuong6/con-nguoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-159` | `PDF-C6-48` | `chuong6/con-nguoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-160` | `PDF-C6-49` | `chuong6/con-nguoi` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-161` | `PDF-C6-50` | `chuong6/con-nguoi` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-162` | `PDF-C6-51` | `chuong6/con-nguoi` | `VD` | Giữ nguyên bản PDF |
| `TTHCM-C6-163` | `PDF-C6-52` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |
| `TTHCM-C6-164` | `PDF-C6-53` | `chuong6/van-hoa` | `TH` | Giữ nguyên bản PDF |
| `TTHCM-C6-165` | `PDF-C6-54` | `chuong6/van-hoa` | `NB` | Giữ nguyên bản PDF |

## 8. Kết quả Kiểm chứng Tự động

- **`node scripts/audit-tthcm.js`:** **PASS (`errorsCount: 0`)**
  - Tổng ngân hàng: **926 câu** (`638` câu đơn MCQ + `72` chùm / `288` câu con)
  - Phân bố nguồn: `Sách trắc nghiệm tư tưởng hồ chí minh`: **290** | `legacy`: **348**
  - Phân bố mức độ: `NB: 171` | `TH: 332` | `VD: 135` (`chuong4` & `chuong5`: `0` câu `VD`)
  - Cổng chất lượng: `giveawaysCount: 0`, `templateExplanationsCount: 0`, `ocrErrorsCount: 0`, `abbrevSplitCount: 0`, `clusterExtremeWrong1/2Count: 0`, `clusterLengthViolations: 0`, `legacySevereSkewPct: 0.29%` (`1/348`), `pdfPreservedSkewGt165Count: 114` (giữ nguyên bản PDF)
  - Phủ mục: `16/16 subs`
  - Stress-test lắp đề 40 câu: **50/50 PASS** (`57` chùm khác nhau được rút, `0` câu VD rò ở Chương 4/5)
- **Kiểm tra trùng lặp sau hợp nhất:** **0 cặp trùng** (638/638 ID duy nhất; 8 cặp cùng khung câu dẫn đều là câu chuỗi hỏi đáp án khác nhau).
- **Kiểm tra cú pháp JS (Node VM):** **9/9 file OK** (`chuong1..6.js`, `src/data/subjects.js`, `src/components/question-card.js`, `scripts/audit-tthcm.js`).

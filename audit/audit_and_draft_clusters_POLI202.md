# BÁO CÁO GIAI ĐOẠN 1: KIỂM ĐỊNH, NÂNG CẤP & BỔ SUNG CÂU HỎI CHÙM MÔN TƯ TƯỞNG HỒ CHÍ MINH (`POLI202`)

> **Trạng thái:** Chỉ đọc & soạn thảo bản nháp — **0 file gốc bị chỉnh sửa** (ngân hàng câu hỏi đơn 638 câu trong `data/tthcm/chuong1..6.js` được giữ nguyên tuyệt đối).

> **Phạm vi thực tế đã khảo sát:** **53 chùm ngữ liệu hiện có (212 câu hỏi con)** trên 7 file (`chum_ngu_lieu.js`, `chum_ngu_lieu_mo_rong_1..6.js`). Đề xuất thêm **12 chùm mới (48 câu hỏi con)** từ `POLI202-CL73` đến `POLI202-CL84`.

---

## PHẦN 1. TỔNG QUAN & MA TRẬN PHỦ SÓNG

### 1.1. Phân bổ chùm câu hỏi Cũ vs Mới theo Chương

| Chương / Nhóm | Chùm cũ (53) | Đề xuất `[NÂNG CẤP]` | Đề xuất `[THAY THẾ]` | Chùm mới bổ sung (12) | Tổng sau GĐ2 (nếu gộp) | Mục con còn mỏng được vá |
|---|---:|---:|---:|---:|---:|---|
| Chương I (`chuong1`) | 11 | 8 | 3 | +0 | 11 | Đặt thêm góc `doi-tuong-pp-y-nghia` & liên chương (`CL84`) |
| Chương II (`chuong2`) | 11 | 8 | 3 | +0 | 11 | Thay 3 chùm trùng 1911/1941; liên kết `co-so-li-luan` (`CL83`) |
| Chương III (`chuong3`) | 17 | 11 | 6 | +2 | 19 | **Vá lỗ hổng Mục I:** `doc-lap-dan-toc` & `cm-giai-phong-dt` (`CL81`, `CL82`) |
| Chương IV (`chuong4`) | 0 | 0 | 0 | +4 | 4 | **Bổ sung từ 0 → 4 chùm chính:** `dang-cong-san` & `nha-nuoc-nhan-dan` (`CL73`–`CL76`) |
| Chương V (`chuong5`) | 0 | 0 | 0 | +4 | 4 | **Bổ sung từ 0 → 4 chùm chính:** `dai-doan-ket-dt` & `doan-ket-quoc-te` (`CL77`–`CL80`) |
| Chương VI (`chuong6`) | 14 | 13 | 1 | +0 | 14 | Cắt trùng lặp 'Văn hóa soi đường'; liên kết `van-hoa`, `dao-duc`, `con-nguoi` (`CL83`, `CL84`) |
| Liên chương (Ch1–Ch6) | *(đã có trường `topics`)* | — | — | +2 | 2 chùm chuyên biệt | `CL83` (Ch6+Ch2+Ch1), `CL84` (Ch1+Ch3+Ch4+Ch5+Ch6) |
| **Tổng cộng** | **53 (212 câu)** | **40** | **13** | **+12 (48 câu)** | **65 (260 câu)** | Cân bằng cả 6 chương & 4 loại ngữ liệu |

### 1.2. Phân bổ theo 4 Loại ngữ liệu

| Loại ngữ liệu | Chùm cũ (53) | Chùm mới (12) | Tỷ trọng trong 12 chùm mới | Ghi chú nguồn |
|---|---:|---:|---:|---|
| 1. Thực tiễn đương đại (văn kiện, Chỉ thị, bài phát biểu) | **53** (100%) | **3** (`CL76`, `CL80`, `CL84`) | 25% | Chỉ thị 07-CT/TW, Chỉ thị 10-CT/TW, Giáo trình 2026 |
| 2. Tình huống giả định (`Tình huống:`) | **0** (0%) | **3** (`CL75`, `CL78`, `CL82`) | 25% | Gắn nhãn rõ `**Tình huống:**`, không giả trích dẫn |
| 3. Lịch sử – đời thường (lời căn dặn, tác phẩm HCM) | **0** (0%) | **3** (`CL73`, `CL74`, `CL77`) | 25% | Trích từ *Giáo trình TTHCM 2026* trong thư mục cục bộ |
| 4. Cặp ngữ liệu đối chiếu (2 đoạn ngắn song hành) | **0** (0%) | **3** (`CL79`, `CL81`, `CL83`) | 25% | Gồm `**Đoạn 1**` & `**Đoạn 2**` đánh số liên tục |

### 1.3. Phát hiện quan trọng về kiến trúc codebase (Cần chốt trước Giai đoạn 2)

1. **Giới hạn chương trong đề thi thử (`src/data/subjects.js`):** Hiện `dynamicMatrix.allowedClusterTopics` chỉ gồm `['chuong1', 'chuong2', 'chuong3', 'chuong6']`. Nếu muốn đề thi thử bốc cả chùm Chương IV (`CL73`–`CL76`) và Chương V (`CL77`–`CL80`), Giai đoạn 2 cần mở rộng mảng này sang cả 6 chương (hoặc giữ nguyên 4 chương trọng tâm nếu bạn chỉ muốn Ch4–Ch5 dùng ở chế độ Luyện tập).
2. **Rào cản rule cũ gây phình phương án (`scripts/audit-tthcm.js`):** Script audit hiện tại bắt buộc:
   - `os.length < 55` (ép mọi phương án phải >= 55 ký tự → nguyên nhân trực tiếp khiến **100% câu chùm cũ dài 17–36 từ**!),
   - `mx / mn > 1.25` (quá chặt khi rút gọn câu ngắn 6–16 từ),
   - bắt buộc `sourceUrl` thuộc danh sách báo điện tử `OFFICIAL_DOMAINS` (chặn `Tình huống:` và sách giáo trình nội bộ),
   - cấm `chuong4`/`chuong5` làm `topic` chính của chùm và ép cứng `EXPECTED_ROLES` 4 vai trò rập khuôn.
   → Giai đoạn 2 cần cập nhật `scripts/audit-tthcm.js` đồng bộ với chuẩn mới (cho phép 6–16 từ, `max/min <= 1.6`, chấp nhận `sourceUrl` rỗng cho tình huống/giáo trình, cho phép `van-dung-cao`).
3. **UI hiển thị (`src/utils/rich-text.js`, `src/components/question-card.js`):** Đã xác minh tương thích sẵn — `buildPassageSourceElement` hiển thị sạch khi không có `sourceUrl`, `appendPassageWithClauses` hỗ trợ đa đoạn `

` + chữ đậm (`**Tình huống:**`, `**Đoạn 1:**`), và `COGNITIVE_LABELS` đã có sẵn `'van-dung-cao'`.

---

## PHẦN 2. BÁO CÁO KIỂM ĐỊNH 53 CHÙM CŨ (212 CÂU)

### 2.1. Các lỗi hệ thống đo tự động (`audit/audit_clusters_poli202.py`)

| Chỉ số kiểm định | Kết quả thực tế (212 câu cũ) | Ngưỡng chuẩn mới | Đánh giá |
|---|---:|---|---|
| Độ dài phương án (từ) | Min **17** / Trung vị **28** / TB **27.77** / Max **36** | 6–16 từ | ❌ **Vi phạm 100%** |
| Câu có phương án > 16 từ / > 20 từ / > 25 từ | **212** / **212** / **194** (trên 212) | 0 | ❌ **Quá dài** |
| Tỷ lệ `max/min` vượt 1,5 (từ / ký tự) | **0** / **0** | ≤ 1,5 | ✅ Cân đối (do bị kéo dài đều) |
| Đáp án đúng dài nhất (ký tự, tính cả hòa) | **104/212 (49.1%)** | ≤ 35% | ❌ **Lộ đáp án độ dài** |
| Đáp án đúng dài nhất tuyệt đối (ký tự) | **85/212 (40.1%)** | ≤ 25–30% | ❌ **Cao** |
| Lặp ≥ 3 từ mở đầu giống nhau ở cả 4 phương án | **52/212 (24.5%)** | 0 | ❌ Cần đẩy lên stem |
| Từ rào đón chỉ xuất hiện ở đáp án đúng | **30/212 (14.2%)** | 0 | ⚠️ Dễ đoán mẹo |
| Nguy cơ câu hỏi 'Ctrl+F' (lặp 3–4 gram ngữ liệu) | **42/212 (19.8%)** | Giảm tối đa | ⚠️ Cần viết lại |
| Giải thích mở đầu template lặp (`Cả bốn phương án đều...`) | **148/212 (69.8%)** | Ngắn, sắc | ❌ Đơn điệu |
| Từ cực đoan bất cân xứng ở phương án nhiễu | **14/212** | 0 | ⚠️ Cần lọc |
| Nguy cơ rò rỉ 4-gram nội chùm | **34/212** | Kiểm soát thủ công | ⚠️ Cần tách ý |
| Giveaway phá shuffle (`tất cả`, `cả A và B`) | **0** | 0 | ✅ Sạch |
| Nhắc chữ cái `A/B/C/D` trong giải thích | **0** | 0 | ✅ Sạch |
| Phân bổ đáp án đúng (0/1/2/3) | **53 / 53 / 53 / 53** | Cân bằng | ✅ Sạch |

**Tần suất cụm từ câu dẫn mòn (Formulaic Stems):** `đánh tráo bản chất` (46), `phản ánh` (43), `trục quan hệ biện chứng` (34), `vận dụng trực tiếp` (27), `mạch logic toàn đoạn` (24), `vận dụng` (23), `phản ánh trực tiếp` (14), `điểm phát triển sáng tạo` (13).

**Cấu trúc mức độ nhận thức cũ:** 106 câu `thong-hieu` + 106 câu `van-dung` (**0 câu `van-dung-cao`**); 100% chùm lặp cứng 4 nhãn vai trò `nen-tang-ly-luan → ban-chat-dong-luc → van-dung-sang-tao → phan-bien-tong-hop`.

### 2.2. Nhóm trùng lặp chủ đề giữa 53 chùm cũ

| Chủ đề lặp dày | Số chùm | Danh sách ID |
|---|---:|---|
| Văn hóa soi đường / NQ 80 / Công nghiệp VH / STEM / AI | 14 | POLI202-CL10, POLI202-CL26, POLI202-CL30, POLI202-CL61, POLI202-CL62, POLI202-CL63, POLI202-CL64, POLI202-CL66, POLI202-CL67, POLI202-CL68, POLI202-CL69, POLI202-CL70, POLI202-CL71, POLI202-CL72 |
| NQ 57 / Chuyển đổi số & KH-CN | 11 | POLI202-CL03, POLI202-CL33, POLI202-CL34, POLI202-CL36, POLI202-CL37, POLI202-CL38, POLI202-CL40, POLI202-CL41, POLI202-CL43, POLI202-CL44, POLI202-CL45 |
| Bảo vệ nền tảng tư tưởng & Đại hội XIII-XIV | 9 | POLI202-CL13, POLI202-CL14, POLI202-CL15, POLI202-CL16, POLI202-CL17, POLI202-CL19, POLI202-CL20, POLI202-CL21, POLI202-CL22 |
| Nhà Rồng 1911 / Hành trình cứu nước & Tua 1920 | 6 | POLI202-CL23, POLI202-CL24, POLI202-CL27, POLI202-CL28, POLI202-CL30, POLI202-CL31 |
| Pác Bó 1941 / Toàn quốc kháng chiến / Biểu tượng | 5 | POLI202-CL12, POLI202-CL26, POLI202-CL29, POLI202-CL30, POLI202-CL32 |
| Kỷ nguyên vươn mình / Mục tiêu 2030-2045 | 4 | POLI202-CL02, POLI202-CL35, POLI202-CL41, POLI202-CL46 |
| Khác | 3 | POLI202-CL01, POLI202-CL18, POLI202-CL25 |
| NQ 68 / Kinh tế tư nhân | 3 | POLI202-CL04, POLI202-CL39, POLI202-CL42 |
| Đạo đức cách mạng / Xây và chống / Nêu gương | 3 | POLI202-CL11, POLI202-CL61, POLI202-CL65 |

### 2.3. Phân loại & Kiểm định chi tiết toàn bộ 53/53 chùm cũ

- **`[GIỮ NGUYÊN]`: 0 chùm** (do 212/212 câu hiện vượt ngưỡng 16 từ và lặp khung cứng 4 vai trò/câu dẫn).

- **`[NÂNG CẤP]`: 40 chùm** (giữ ngữ liệu gốc đặc sắc; rút gọn phương án 6–16 từ, phá khuôn stem, tái phân tầng `1 TH → 2 VD → 1 VDC`, hạ tỷ lệ đáp án đúng dài nhất ≤ 35%).

- **`[THAY THẾ]`: 13 chùm** (trùng lặp dày chủ đề NQ 57, NQ 68, bảo vệ nền tảng, Nhà Rồng/Pác Bó, Văn hóa soi đường).

#### POLI202-CL01 — `NÂNG CẤP` | `chuong1` | Kiên định nền tảng tư tưởng và đồng bộ các nhiệm vụ chiến lược
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Tư liệu Văn kiện — Báo Điện tử Đảng Cộng sản Việt Nam (26/02/2021) | **Ngữ liệu:** 289 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | B | 4/4 pa >16 từ (20–22w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (24–24w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | A | 4/4 pa >16 từ (31–34w); đáp án đúng dài nhất; rào đón: đồng bộ; stem mòn: điểm phát triển sáng tạo; giải thích template |
| `Q4` | `nhan-thuc-dai-hoi` | D | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL02 — `NÂNG CẤP` | `chuong3` | Kỷ nguyên vươn mình của dân tộc và mục tiêu chiến lược 2030–2045
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Báo Nhân Dân (chuyên trang special.nhandan.vn) (Xuân Ất Tỵ 2025) | **Ngữ liệu:** 320 từ, 6 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (25–28w); lặp 6 từ đầu; stem mòn: phản ánh trực tiếp; giải thích template |
| `Q2` | `doc-lap-dan-toc` | A | 4/4 pa >16 từ (28–30w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (30–32w); đáp án đúng dài nhất; Ctrl+F (0.30/0.12); giải thích template |
| `Q4` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–32w); Ctrl+F (0.34/0.22); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL03 — `NÂNG CẤP` | `chuong3` | Đột phá khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (22/12/2024) | **Ngữ liệu:** 229 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `con-nguoi` | A | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; nguy cơ lộ với Q3,Q4; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (24–26w); đáp án đúng dài nhất; lặp 3 từ đầu; rào đón: từng bước; Ctrl+F (0.25/0.03); stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–32w); đáp án đúng dài nhất; Ctrl+F (0.45/0.12); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; cực đoan nhiễu: mọi; giải thích template |

#### POLI202-CL04 — `NÂNG CẤP` | `chuong3` | Phát triển kinh tế tư nhân trong nền kinh tế thị trường định hướng xã hội chủ nghĩa
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (05/05/2025) | **Ngữ liệu:** 501 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (26–27w); lặp 6 từ đầu; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (30–32w); lặp 3 từ đầu; stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (32–36w); đáp án đúng dài nhất; Ctrl+F (0.39/0.21); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (33–34w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; nguy cơ lộ với Q1; giải thích template |

#### POLI202-CL10 — `NÂNG CẤP` | `chuong6` | Xây dựng và phát huy giá trị nền văn hóa tiên tiến, đậm đà bản sắc dân tộc
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2021) | **Ngữ liệu:** 382 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | C | 4/4 pa >16 từ (23–25w); đáp án đúng dài nhất; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `van-hoa` | A | 4/4 pa >16 từ (23–26w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `con-nguoi` | B | 4/4 pa >16 từ (27–31w); đáp án đúng dài nhất |
| `Q4` | `van-hoa` | D | 4/4 pa >16 từ (30–32w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL11 — `NÂNG CẤP` | `chuong6` | Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên giai đoạn mới
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (18/07/2024) | **Ngữ liệu:** 245 từ, 7 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | A | 4/4 pa >16 từ (17–21w); stem mòn: phản ánh trực tiếp; giải thích template |
| `Q2` | `dao-duc` | B | 4/4 pa >16 từ (23–24w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `dao-duc` | C | 4/4 pa >16 từ (29–31w); đáp án đúng dài nhất; Ctrl+F (0.17/0.06); stem mòn: điểm phát triển sáng tạo; giải thích template |
| `Q4` | `dao-duc` | D | 4/4 pa >16 từ (27–28w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL12 — `NÂNG CẤP` | `chuong2` | Tinh thần độc lập, tự chủ và ý chí tự lực, tự cường từ Lời kêu gọi Toàn quốc kháng chiến
- **File:** `chum_ngu_lieu.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (18/12/2026) | **Ngữ liệu:** 253 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-li-luan` | D | 4/4 pa >16 từ (19–21w); nguy cơ lộ với Q3; giải thích template |
| `Q2` | `qua-trinh-phan-ki` | C | 4/4 pa >16 từ (21–26w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `co-so-thuc-tien` | B | 4/4 pa >16 từ (28–30w); Ctrl+F (0.36/0.04); stem mòn: vận dụng |
| `Q4` | `co-so-li-luan` | A | 4/4 pa >16 từ (29–30w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; cực đoan nhiễu: mọi; giải thích template |

#### POLI202-CL13 — `NÂNG CẤP` | `chuong1` | Bảo vệ nền tảng tư tưởng của Đảng trong môi trường thông tin mới
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (15/04/2026) | **Ngữ liệu:** 195 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | B | 4/4 pa >16 từ (24–27w); đáp án đúng dài nhất; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | D | 4/4 pa >16 từ (23–25w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: phản ánh trực tiếp; nguy cơ lộ với Q4; giải thích template |
| `Q3` | `doi-tuong-pp-y-nghia` | A | 4/4 pa >16 từ (30–32w); đáp án đúng dài nhất; Ctrl+F (0.33/0.03); stem mòn: vận dụng |
| `Q4` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (32–34w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL14 — `NÂNG CẤP` | `chuong1` | Gắn bảo vệ nền tảng tư tưởng với nâng cao đời sống nhân dân
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (20/10/2024) | **Ngữ liệu:** 248 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `nhan-thuc-dai-hoi` | C | 4/4 pa >16 từ (23–26w); rào đón: thống nhất; stem mòn: phản ánh trực tiếp, vận dụng; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | A | 4/4 pa >16 từ (29–30w); stem mòn: trục quan hệ biện chứng; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | D | 4/4 pa >16 từ (31–31w); Ctrl+F (0.48/0.19); stem mòn: phản ánh |
| `Q4` | `nhan-thuc-dai-hoi` | B | 4/4 pa >16 từ (30–31w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL15 — `NÂNG CẤP` | `chuong1` | Xử lý các mối quan hệ lớn và bốn kiên định qua Đại hội XIII, XIV
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Nhân Dân (nhandan.vn) (15/12/2026) | **Ngữ liệu:** 190 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `nhan-thuc-dai-hoi` | A | 4/4 pa >16 từ (25–27w); đáp án đúng dài nhất; rào đón: đồng bộ; stem mòn: vận dụng trực tiếp, phản ánh; giải thích template |
| `Q2` | `nhan-thuc-dai-hoi` | C | 4/4 pa >16 từ (26–29w); lặp 3 từ đầu; Ctrl+F (0.25/0.00); stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | B | 4/4 pa >16 từ (27–31w); đáp án đúng dài nhất; Ctrl+F (0.32/0.20); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `nhan-thuc-dai-hoi` | D | 4/4 pa >16 từ (28–30w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL16 — `NÂNG CẤP` | `chuong1` | Bảo vệ nền tảng tư tưởng và bản chất khái niệm Tư tưởng Hồ Chí Minh
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (07/08/2022) | **Ngữ liệu:** 251 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `khai-niem-dh11` | D | 4/4 pa >16 từ (26–29w); giải thích template |
| `Q2` | `khai-niem-dh11` | A | 4/4 pa >16 từ (27–30w); đáp án đúng dài nhất; lặp 3 từ đầu; rào đón: thống nhất; giải thích template |
| `Q3` | `khai-niem-dh11` | C | 4/4 pa >16 từ (31–34w); đáp án đúng dài nhất; Ctrl+F (0.19/0.09); stem mòn: phản ánh |
| `Q4` | `khai-niem-dh11` | B | 4/4 pa >16 từ (31–34w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL17 — `THAY THẾ` | `chuong1` | Bước phát triển lý luận về đường lối đổi mới trong Dự thảo Văn kiện Đại hội XIV
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (03/11/2025) | **Ngữ liệu:** 193 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng chủ đề Dự thảo Văn kiện Đại hội XIV / đường lối đổi mới với CL15, CL18, CL19 (nên thay bằng tình huống Ch1 về vận dụng phương pháp luận hoặc nhận thức qua các kỳ Đại hội VII–XI).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `nhan-thuc-dai-hoi` | B | 4/4 pa >16 từ (27–31w); Ctrl+F (0.14/0.04); nguy cơ lộ với Q4; giải thích template |
| `Q2` | `dang-cong-san` | A | 4/4 pa >16 từ (26–31w); cực đoan nhiễu: mọi; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | C | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; stem mòn: vận dụng |
| `Q4` | `nhan-thuc-dai-hoi` | D | 4/4 pa >16 từ (29–31w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL18 — `NÂNG CẤP` | `chuong1` | Kiên định một cách sáng tạo và phương pháp biện chứng trong xây dựng văn kiện
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (24/02/2024) | **Ngữ liệu:** 206 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (25–27w); đáp án đúng dài nhất; stem mòn: phản ánh trực tiếp; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (27–28w); đáp án đúng dài nhất; lặp 3 từ đầu; cực đoan nhiễu: mọi; nguy cơ lộ với Q3,Q4; giải thích template |
| `Q3` | `doi-tuong-pp-y-nghia` | D | 4/4 pa >16 từ (29–31w); đáp án đúng dài nhất; Ctrl+F (0.50/0.05); stem mòn: vận dụng |
| `Q4` | `doi-tuong-pp-y-nghia` | B | 4/4 pa >16 từ (29–31w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL19 — `NÂNG CẤP` | `chuong1` | Báo chí cách mạng và sức lan tỏa của Văn kiện Đại hội XIV
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (17/06/2026) | **Ngữ liệu:** 231 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | D | 4/4 pa >16 từ (27–28w); đáp án đúng dài nhất; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | A | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; lặp 3 từ đầu; Ctrl+F (0.24/0.00); stem mòn: phản ánh; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | B | 4/4 pa >16 từ (29–31w); đáp án đúng dài nhất; Ctrl+F (0.41/0.18) |
| `Q4` | `nhan-thuc-dai-hoi` | C | 4/4 pa >16 từ (29–32w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL20 — `THAY THẾ` | `chuong1` | Cách tiếp cận so sánh và mở rộng nội hàm bảo vệ nền tảng tư tưởng trên mạng xã hội
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (07/06/2026) | **Ngữ liệu:** 269 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng chủ đề bảo vệ nền tảng tư tưởng trên mạng xã hội với CL13, CL14, CL22 (nên thay bằng Mini-case sinh viên phản bác thông tin sai lệch trên mạng).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | B | 4/4 pa >16 từ (23–24w); rào đón: có chọn lọc; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (26–27w); đáp án đúng dài nhất; rào đón: đồng bộ; Ctrl+F (0.24/0.00); stem mòn: phản ánh trực tiếp; giải thích template |
| `Q3` | `nhan-thuc-dai-hoi` | D | 4/4 pa >16 từ (28–32w); đáp án đúng dài nhất; Ctrl+F (0.28/0.14); stem mòn: phản ánh |
| `Q4` | `nhan-thuc-dai-hoi` | A | 4/4 pa >16 từ (30–32w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL21 — `NÂNG CẤP` | `chuong1` | Tính Đảng, tính khoa học và chủ nghĩa yêu nước Việt Nam thời đại Hồ Chí Minh
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (22/11/2022) | **Ngữ liệu:** 308 từ, 6 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-li-luan` | C | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; Ctrl+F (0.28/0.00); stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | B | 4/4 pa >16 từ (26–26w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; nguy cơ lộ với Q4; giải thích template |
| `Q3` | `co-so-li-luan` | A | 4/4 pa >16 từ (29–31w); đáp án đúng dài nhất |
| `Q4` | `doi-tuong-pp-y-nghia` | D | 4/4 pa >16 từ (29–34w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL22 — `THAY THẾ` | `chuong1` | Thống nhất giữa lý luận và thực tiễn trong tác phẩm bảo vệ nền tảng tư tưởng
- **File:** `chum_ngu_lieu_mo_rong_1.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (22/04/2024) | **Ngữ liệu:** 194 từ, 4 mệnh đề.
- **Lý do phân loại:** Trùng chủ đề bảo vệ nền tảng tư tưởng & lý luận – thực tiễn với CL13, CL14, CL21 (nên thay bằng cặp ngữ liệu đối chiếu lý luận – thực tiễn).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | A | 4/4 pa >16 từ (22–24w); đáp án đúng dài nhất; stem mòn: phản ánh; giải thích template |
| `Q2` | `doi-tuong-pp-y-nghia` | D | 4/4 pa >16 từ (28–30w); lặp 3 từ đầu; stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; nguy cơ lộ với Q4; giải thích template |
| `Q3` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (28–30w); đáp án đúng dài nhất; rào đón: đồng bộ; Ctrl+F (0.25/0.06); stem mòn: vận dụng |
| `Q4` | `dang-cong-san` | B | 4/4 pa >16 từ (30–33w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL23 — `NÂNG CẤP` | `chuong2` | Hành trình từ Nguyễn Tất Thành đến biểu tượng giải phóng dân tộc
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (25/06/2026) | **Ngữ liệu:** 265 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-li-luan` | A | 4/4 pa >16 từ (25–27w); giải thích template |
| `Q2` | `co-so-li-luan` | B | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; Ctrl+F (0.36/0.00); stem mòn: phản ánh; giải thích template |
| `Q3` | `co-so-thuc-tien` | C | 4/4 pa >16 từ (30–34w); Ctrl+F (0.29/0.09); stem mòn: vận dụng; nguy cơ lộ với Q4 |
| `Q4` | `qua-trinh-phan-ki` | D | 4/4 pa >16 từ (27–29w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL24 — `NÂNG CẤP` | `chuong2` | Từ Bến cảng Nhà Rồng (1911) đến bước ngoặt Đại hội Tua (1920)
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (17/05/2021) | **Ngữ liệu:** 216 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `qua-trinh-phan-ki` | C | 4/4 pa >16 từ (23–25w); Ctrl+F (0.27/0.03); giải thích template |
| `Q2` | `co-so-li-luan` | A | 4/4 pa >16 từ (26–27w); đáp án đúng dài nhất; stem mòn: phản ánh; giải thích template |
| `Q3` | `qua-trinh-phan-ki` | D | 4/4 pa >16 từ (28–29w); đáp án đúng dài nhất; stem mòn: vận dụng |
| `Q4` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (26–31w); giải thích template |

#### POLI202-CL25 — `NÂNG CẤP` | `chuong2` | Sự gặp gỡ giữa chủ nghĩa yêu nước Việt Nam và thời đại mới
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (19/05/2019) | **Ngữ liệu:** 274 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-thuc-tien` | D | 4/4 pa >16 từ (27–29w); stem mòn: phản ánh trực tiếp; giải thích template |
| `Q2` | `co-so-li-luan` | C | 4/4 pa >16 từ (26–27w); đáp án đúng dài nhất; rào đón: thống nhất; cực đoan nhiễu: mọi; giải thích template |
| `Q3` | `co-so-li-luan` | B | 4/4 pa >16 từ (29–30w); đáp án đúng dài nhất; stem mòn: vận dụng; nguy cơ lộ với Q2 |
| `Q4` | `qua-trinh-phan-ki` | A | 4/4 pa >16 từ (27–30w) |

#### POLI202-CL26 — `NÂNG CẤP` | `chuong2` | Nhà văn hóa lớn và khát vọng hòa bình, đối thoại quốc tế
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (06/09/2026) | **Ngữ liệu:** 334 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-li-luan` | B | 4/4 pa >16 từ (24–27w); đáp án đúng dài nhất; rào đón: có chọn lọc; stem mòn: phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `doan-ket-quoc-te` | D | 4/4 pa >16 từ (26–27w); lặp 5 từ đầu; stem mòn: phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `doan-ket-quoc-te` | A | 4/4 pa >16 từ (29–31w); đáp án đúng dài nhất; Ctrl+F (0.22/0.03); stem mòn: vận dụng |
| `Q4` | `qua-trinh-phan-ki` | C | 4/4 pa >16 từ (25–29w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL27 — `NÂNG CẤP` | `chuong2` | Chuẩn bị lý luận và bước ngoặt thành lập Đảng năm 1930
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (05/06/2013) | **Ngữ liệu:** 225 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `qua-trinh-phan-ki` | A | 4/4 pa >16 từ (22–25w); đáp án đúng dài nhất; rào đón: cơ bản; nguy cơ lộ với Q2; giải thích template |
| `Q2` | `dang-cong-san` | C | 4/4 pa >16 từ (26–28w); đáp án đúng dài nhất; Ctrl+F (0.60/0.00); stem mòn: phản ánh; giải thích template |
| `Q3` | `dang-cong-san` | D | 4/4 pa >16 từ (28–29w) |
| `Q4` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (28–30w); giải thích template |

#### POLI202-CL28 — `THAY THẾ` | `chuong2` | Chí hướng cứu nước tuổi 21 tại Bến cảng Nhà Rồng (5/6/1911)
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (05/06/2022) | **Ngữ liệu:** 155 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng mốc Bến cảng Nhà Rồng 5/6/1911 với CL23, CL24 (nên thay bằng thư/bài báo nguyên văn của Hồ Chí Minh giai đoạn 1919–1925 từ giáo trình).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-li-luan` | C | 4/4 pa >16 từ (23–26w); đáp án đúng dài nhất; rào đón: gắn liền với; giải thích template |
| `Q2` | `co-so-li-luan` | B | 4/4 pa >16 từ (26–27w); lặp 3 từ đầu; stem mòn: phản ánh; giải thích template |
| `Q3` | `co-so-thuc-tien` | A | 4/4 pa >16 từ (27–31w); đáp án đúng dài nhất; stem mòn: vận dụng |
| `Q4` | `qua-trinh-phan-ki` | D | 4/4 pa >16 từ (25–28w) |

#### POLI202-CL29 — `NÂNG CẤP` | `chuong2` | Trở về Pác Bó (28/1/1941) và Hội nghị Trung ương lần thứ 8
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (12/01/2026) | **Ngữ liệu:** 192 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (22–25w); nguy cơ lộ với Q4; giải thích template |
| `Q2` | `dai-doan-ket-dt` | A | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; lặp 3 từ đầu; nguy cơ lộ với Q4; giải thích template |
| `Q3` | `cm-giai-phong-dt` | C | 4/4 pa >16 từ (28–31w); stem mòn: vận dụng |
| `Q4` | `qua-trinh-phan-ki` | D | 4/4 pa >16 từ (28–28w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL30 — `THAY THẾ` | `chuong2` | Hai chặng đường lịch sử 1911–1945 và 1946–1969 qua tư liệu điện ảnh
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (19/05/2021) | **Ngữ liệu:** 170 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu gián tiếp qua tư liệu điện ảnh, trùng giai đoạn 1911–1945 với CL24, CL29, CL31 (nên thay bằng ngữ liệu gốc thời kỳ 1945–1969).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doc-lap-dan-toc` | D | 4/4 pa >16 từ (25–26w); cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `qua-trinh-phan-ki` | C | 4/4 pa >16 từ (24–27w); stem mòn: phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; rào đón: thống nhất |
| `Q4` | `qua-trinh-phan-ki` | A | 4/4 pa >16 từ (27–30w); đáp án đúng dài nhất |

#### POLI202-CL31 — `NÂNG CẤP` | `chuong2` | Từ Luận cương của Lênin (1920) đến hai bước ngoặt 1920–1945
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (14/07/2020) | **Ngữ liệu:** 248 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `qua-trinh-phan-ki` | C | 4/4 pa >16 từ (25–26w); đáp án đúng dài nhất; rào đón: cơ bản; stem mòn: phản ánh; giải thích template |
| `Q2` | `cm-giai-phong-dt` | D | 4/4 pa >16 từ (25–26w); đáp án đúng dài nhất; lặp 3 từ đầu; giải thích template |
| `Q3` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (30–32w); stem mòn: vận dụng; cực đoan nhiễu: mọi |
| `Q4` | `qua-trinh-phan-ki` | A | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; Ctrl+F (0.22/0.18); stem mòn: đánh tráo bản chất |

#### POLI202-CL32 — `THAY THẾ` | `chuong2` | Pác Bó (1941): Chiều sâu lịch sử và nhân văn của người lãnh tụ
- **File:** `chum_ngu_lieu_mo_rong_2.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (18/05/2026) | **Ngữ liệu:** 205 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng mốc Pác Bó 1941 với CL29 (nên thay bằng ngữ liệu về cơ sở thực tiễn Việt Nam cuối TK XIX – đầu TK XX đang rất mỏng).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | A | 4/4 pa >16 từ (23–25w); đáp án đúng dài nhất; giải thích template |
| `Q2` | `qua-trinh-phan-ki` | D | 4/4 pa >16 từ (26–29w); lặp 3 từ đầu; cực đoan nhiễu: mọi; giải thích template |
| `Q3` | `van-hoa` | C | 4/4 pa >16 từ (28–30w); rào đón: hài hòa; stem mòn: vận dụng |
| `Q4` | `qua-trinh-phan-ki` | B | 4/4 pa >16 từ (28–30w); Ctrl+F (0.36/0.19); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL33 — `NÂNG CẤP` | `chuong3` | Chủ động nắm bắt CMCN 4.0 và phát triển nhanh, bền vững
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (13/10/2024) | **Ngữ liệu:** 241 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (28–29w); lặp 6 từ đầu; stem mòn: vận dụng trực tiếp; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `doan-ket-quoc-te` | A | 4/4 pa >16 từ (27–29w); lặp 3 từ đầu; rào đón: có chọn lọc; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (28–29w); Ctrl+F (0.30/0.11); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–31w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; nguy cơ lộ với Q3 |

#### POLI202-CL34 — `NÂNG CẤP` | `chuong3` | Khởi nghiệp sáng tạo và đột phá khoa học – công nghệ hướng tới năm 2030
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (11/12/2026) | **Ngữ liệu:** 255 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; Ctrl+F (0.15/0.00); stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (25–28w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (25–28w); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (27–28w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL35 — `NÂNG CẤP` | `chuong3` | Kiến tạo động lực mới cho tăng trưởng xanh và phát triển bền vững
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (26/05/2026) | **Ngữ liệu:** 220 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (28–29w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (27–29w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; stem mòn: vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (28–33w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL36 — `NÂNG CẤP` | `chuong3` | Cụ thể hóa Nghị quyết 57 và khát vọng phát triển đến năm 2030, 2045
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (16/07/2026) | **Ngữ liệu:** 249 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dai-doan-ket-dt` | D | 4/4 pa >16 từ (27–31w); stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (28–29w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (24–28w) |
| `Q4` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (29–32w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL37 — `THAY THẾ` | `chuong3` | Tháo gỡ điểm nghẽn chuyển đổi số và xây dựng nền kinh tế dữ liệu ở địa phương
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (16/07/2026) | **Ngữ liệu:** 273 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng nặng chuỗi NQ 57 / chuyển đổi số với CL03, CL36, CL38, CL40, CL43, CL44 (nên thay bằng ngữ liệu về độc lập dân tộc / CM GPDT).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dang-cong-san` | A | 4/4 pa >16 từ (27–28w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (25–28w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (25–29w); đáp án đúng dài nhất; stem mòn: điểm phát triển sáng tạo, vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–31w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL38 — `NÂNG CẤP` | `chuong3` | Chuyển đổi số trong thực thi pháp luật và đổi mới quản trị quốc gia
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (31/03/2026) | **Ngữ liệu:** 216 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doan-ket-quoc-te` | C | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; nguy cơ lộ với Q4; giải thích template |
| `Q2` | `nha-nuoc-nhan-dan` | B | 4/4 pa >16 từ (25–29w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (27–30w); Ctrl+F (0.33/0.13) |
| `Q4` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL39 — `NÂNG CẤP` | `chuong3` | Tạo đột phá phát triển kinh tế tư nhân theo tinh thần Nghị quyết 68
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (10/08/2025) | **Ngữ liệu:** 240 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `nha-nuoc-nhan-dan` | A | 4/4 pa >16 từ (26–28w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (25–28w); stem mòn: vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (27–30w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL40 — `THAY THẾ` | `chuong3` | Thử nghiệm có kiểm soát và đổi mới tư duy quản lý theo Nghị quyết 57
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (10/08/2026) | **Ngữ liệu:** 146 từ, 4 mệnh đề.
- **Lý do phân loại:** Trùng nặng NQ 57 với CL03, CL36, CL43, CL44 (nên thay bằng Mini-case về thời kỳ quá độ lên CNXH ở Việt Nam).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | D | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; rào đón: thống nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (26–31w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL41 — `THAY THẾ` | `chuong3` | Khoa học – công nghệ là thời cơ tốt nhất trong kỷ nguyên vươn mình của dân tộc
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (01/07/2026) | **Ngữ liệu:** 210 từ, 4 mệnh đề.
- **Lý do phân loại:** Trùng chủ đề KH-CN trong kỷ nguyên vươn mình với CL02, CL03, CL33, CL34 (nên thay bằng cặp ngữ liệu đối chiếu quan điểm ĐLDT gắn CNXH).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `co-so-thuc-tien` | B | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (26–28w); lặp 3 từ đầu; rào đón: đồng bộ; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (27–28w); rào đón: đồng bộ; stem mòn: điểm phát triển sáng tạo |
| `Q4` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (28–29w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL42 — `THAY THẾ` | `chuong3` | Mục tiêu Nghị quyết 68 và những điểm nghẽn nội tại của kinh tế tư nhân
- **File:** `chum_ngu_lieu_mo_rong_3.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (15/08/2025) | **Ngữ liệu:** 193 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng NQ 68 / kinh tế tư nhân với CL04, CL39 (nên thay bằng ngữ liệu về động lực nội sinh / chống lực cản của CNXH).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `doi-tuong-pp-y-nghia` | C | 4/4 pa >16 từ (25–28w); stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; lặp 3 từ đầu; Ctrl+F (0.19/0.00); stem mòn: trục quan hệ biện chứng, phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (28–31w); rào đón: đồng bộ; stem mòn: vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL43 — `THAY THẾ` | `chuong3` | Thể chế hóa đồng bộ Nghị quyết số 57-NQ/TW sau gần hai năm triển khai
- **File:** `chum_ngu_lieu_mo_rong_4.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (09/11/2026) | **Ngữ liệu:** 237 từ, 5 mệnh đề.
- **Lý do phân loại:** Trùng NQ 57 với CL03, CL36, CL44 (nên thay bằng trích đoạn lịch sử về xây dựng CNXH ở miền Bắc / Di chúc).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `nha-nuoc-nhan-dan` | A | 4/4 pa >16 từ (26–30w); lặp 4 từ đầu; stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `dang-cong-san` | B | 4/4 pa >16 từ (29–30w); lặp 3 từ đầu; stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (30–32w); stem mòn: vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (29–30w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL44 — `THAY THẾ` | `chuong3` | Chuyển từ hoạch định chiến lược sang kiến tạo kết quả thực chất theo Nghị quyết 57
- **File:** `chum_ngu_lieu_mo_rong_4.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (07/09/2026) | **Ngữ liệu:** 220 từ, 6 mệnh đề.
- **Lý do phân loại:** Trùng NQ 57 với CL03, CL36 (nên thay bằng Mini-case phân biệt đặc trưng kinh tế – xã hội – văn hóa của CNXH).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | B | 4/4 pa >16 từ (26–27w); đáp án đúng dài nhất; rào đón: thống nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (26–28w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (27–30w); Ctrl+F (0.54/0.12) |
| `Q4` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; Ctrl+F (0.28/0.14); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL45 — `NÂNG CẤP` | `chuong3` | Gắn kết chương trình mục tiêu quốc gia với chuyển đổi số tại vùng khó khăn
- **File:** `chum_ngu_lieu_mo_rong_4.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (23/11/2026) | **Ngữ liệu:** 229 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (29–30w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; nguy cơ lộ với Q3; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | D | 4/4 pa >16 từ (27–29w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng; giải thích template |
| `Q3` | `dai-doan-ket-dt` | A | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; Ctrl+F (0.39/0.08); stem mòn: phản ánh, vận dụng |
| `Q4` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–30w); stem mòn: đánh tráo bản chất; giải thích template |

#### POLI202-CL46 — `NÂNG CẤP` | `chuong3` | Đổi mới mô hình tăng trưởng, chống lãng phí tài sản công và thương mại hóa công nghệ
- **File:** `chum_ngu_lieu_mo_rong_4.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (16/10/2026) | **Ngữ liệu:** 251 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | D | 4/4 pa >16 từ (24–27w); đáp án đúng dài nhất; rào đón: gắn liền với; stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (26–28w); đáp án đúng dài nhất; lặp 3 từ đầu; rào đón: có chọn lọc; stem mòn: phản ánh trực tiếp, trục quan hệ biện chứng; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | B | 4/4 pa >16 từ (29–31w) |
| `Q4` | `chu-nghia-xa-hoi` | C | 4/4 pa >16 từ (29–31w); stem mòn: mạch logic toàn đoạn; giải thích template |

#### POLI202-CL61 — `NÂNG CẤP` | `chuong6` | Xây dựng văn hóa trong Đảng, bộ máy nhà nước và trách nhiệm nêu gương
- **File:** `chum_ngu_lieu_mo_rong_5.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2026) | **Ngữ liệu:** 154 từ, 6 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | C | 4/4 pa >16 từ (25–29w); đáp án đúng dài nhất; rào đón: gắn liền với; stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `dao-duc` | B | 4/4 pa >16 từ (26–28w); đáp án đúng dài nhất; lặp 3 từ đầu; Ctrl+F (0.23/0.00); stem mòn: trục quan hệ biện chứng, phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `van-hoa` | D | 4/4 pa >16 từ (27–29w); Ctrl+F (0.50/0.15); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `dao-duc` | A | 4/4 pa >16 từ (25–31w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL62 — `NÂNG CẤP` | `chuong6` | Văn hóa soi đường cho phát triển bền vững, con người và đạo đức kinh doanh
- **File:** `chum_ngu_lieu_mo_rong_5.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2026) | **Ngữ liệu:** 156 từ, 6 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | D | 4/4 pa >16 từ (24–26w); stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `con-nguoi` | A | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; Ctrl+F (0.26/0.01); stem mòn: trục quan hệ biện chứng, phản ánh |
| `Q3` | `van-hoa` | B | 4/4 pa >16 từ (27–29w); stem mòn: vận dụng |
| `Q4` | `con-nguoi` | C | 4/4 pa >16 từ (27–30w); rào đón: đồng bộ; stem mòn: phản ánh |

#### POLI202-CL63 — `NÂNG CẤP` | `chuong6` | Phát huy giá trị văn hóa đội ngũ nhà giáo và thi đua dạy tốt, học tốt
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Nhân Dân (nhandan.vn) (17/12/2026) | **Ngữ liệu:** 266 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | C | 4/4 pa >16 từ (23–25w); rào đón: gắn liền với; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `dao-duc` | A | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `con-nguoi` | D | 4/4 pa >16 từ (26–28w); Ctrl+F (0.42/0.12); stem mòn: điểm phát triển sáng tạo |
| `Q4` | `con-nguoi` | B | 4/4 pa >16 từ (27–29w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn; giải thích template |

#### POLI202-CL64 — `NÂNG CẤP` | `chuong6` | Văn hóa soi đường và phát triển văn hóa toàn diện theo Nghị quyết 80-NQ/TW
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/01/2026) | **Ngữ liệu:** 251 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | B | 4/4 pa >16 từ (23–25w); giải thích template |
| `Q2` | `van-hoa` | C | 4/4 pa >16 từ (26–28w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `van-hoa` | A | 4/4 pa >16 từ (27–30w); rào đón: đồng bộ; Ctrl+F (0.29/0.12) |
| `Q4` | `van-hoa` | D | 4/4 pa >16 từ (27–31w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL65 — `NÂNG CẤP` | `chuong6` | Đồng bộ giữa “xây” và “chống”, kiên quyết chống chủ nghĩa cá nhân
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (13/06/2024) | **Ngữ liệu:** 236 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | D | 4/4 pa >16 từ (23–25w); đáp án đúng dài nhất; nguy cơ lộ với Q4; giải thích template |
| `Q2` | `dao-duc` | B | 4/4 pa >16 từ (24–25w); đáp án đúng dài nhất; lặp 3 từ đầu; giải thích template |
| `Q3` | `dang-cong-san` | C | 4/4 pa >16 từ (27–29w); rào đón: đồng bộ; Ctrl+F (0.31/0.08); stem mòn: vận dụng; nguy cơ lộ với Q4 |
| `Q4` | `dao-duc` | A | 4/4 pa >16 từ (28–32w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL66 — `NÂNG CẤP` | `chuong6` | Công nghiệp văn hóa: tài năng là cốt lõi, công nghệ là động lực
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (22/11/2026) | **Ngữ liệu:** 260 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | A | 4/4 pa >16 từ (25–26w); lặp 3 từ đầu; giải thích template |
| `Q2` | `con-nguoi` | D | 4/4 pa >16 từ (26–26w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `van-hoa` | B | 4/4 pa >16 từ (26–30w); Ctrl+F (0.24/0.02); giải thích template |
| `Q4` | `con-nguoi` | C | 4/4 pa >16 từ (28–31w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL67 — `THAY THẾ` | `chuong6` | Tiếp nối tinh thần “Văn hóa soi đường cho quốc dân đi” sau 35 năm đổi mới
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2021) | **Ngữ liệu:** 198 từ, 4 mệnh đề.
- **Lý do phân loại:** Trùng trực tiếp mô-típ “Văn hóa soi đường” với CL62, CL64, CL70 (nên thay bằng ngữ liệu đời thường của Hồ Chí Minh về đạo đức công vụ / nêu gương).
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | C | 4/4 pa >16 từ (25–26w); đáp án đúng dài nhất; stem mòn: phản ánh; giải thích template |
| `Q2` | `van-hoa` | A | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng; giải thích template |
| `Q3` | `van-hoa` | D | 4/4 pa >16 từ (28–31w); đáp án đúng dài nhất; giải thích template |
| `Q4` | `van-hoa` | B | 4/4 pa >16 từ (29–30w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL68 — `NÂNG CẤP` | `chuong6` | Giáo dục STEM, tư duy công nghệ gắn với trải nghiệm văn hóa dân tộc
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Nhân Dân (nhandan.vn) (29/11/2026) | **Ngữ liệu:** 233 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `con-nguoi` | B | 4/4 pa >16 từ (23–25w); rào đón: hài hòa; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `van-hoa` | C | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `chu-nghia-xa-hoi` | A | 4/4 pa >16 từ (29–30w) |
| `Q4` | `van-hoa` | D | 4/4 pa >16 từ (28–31w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL69 — `NÂNG CẤP` | `chuong6` | Gắn kết di sản điện ảnh cách mạng với không gian giáo dục học đường
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Nhân Dân (nhandan.vn) (16/10/2026) | **Ngữ liệu:** 181 từ, 4 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | A | 4/4 pa >16 từ (26–28w); stem mòn: phản ánh trực tiếp; nguy cơ lộ với Q2,Q3; giải thích template |
| `Q2` | `con-nguoi` | D | 4/4 pa >16 từ (26–28w); lặp 3 từ đầu; nguy cơ lộ với Q3; giải thích template |
| `Q3` | `van-hoa` | C | 4/4 pa >16 từ (25–28w); Ctrl+F (0.23/0.04) |
| `Q4` | `con-nguoi` | B | 4/4 pa >16 từ (27–30w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL70 — `NÂNG CẤP` | `chuong6` | Văn hóa soi đường chuyển hóa thành hành động đẹp và cảm thức đồng bào
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2026) | **Ngữ liệu:** 154 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dao-duc` | D | 4/4 pa >16 từ (25–28w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `dai-doan-ket-dt` | B | 4/4 pa >16 từ (25–27w); lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; giải thích template |
| `Q3` | `van-hoa` | A | 4/4 pa >16 từ (26–31w); stem mòn: vận dụng; giải thích template |
| `Q4` | `van-hoa` | C | 4/4 pa >16 từ (27–30w); đáp án đúng dài nhất; stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL71 — `NÂNG CẤP` | `chuong6` | Bồi đắp chân, thiện, mỹ làm sức đề kháng và giữ bản sắc thời đại AI
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (24/11/2026) | **Ngữ liệu:** 188 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `van-hoa` | B | 4/4 pa >16 từ (23–27w); đáp án đúng dài nhất; stem mòn: vận dụng trực tiếp; giải thích template |
| `Q2` | `van-hoa` | A | 4/4 pa >16 từ (26–29w); lặp 3 từ đầu; stem mòn: phản ánh; giải thích template |
| `Q3` | `van-hoa` | D | 4/4 pa >16 từ (26–27w); stem mòn: điểm phát triển sáng tạo; giải thích template |
| `Q4` | `van-hoa` | C | 4/4 pa >16 từ (27–29w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

#### POLI202-CL72 — `NÂNG CẤP` | `chuong6` | Phát huy giá trị văn hóa, đạo đức và đoàn kết của Phật giáo Việt Nam
- **File:** `chum_ngu_lieu_mo_rong_6.js` | **Nguồn:** Báo Điện tử Chính phủ (baochinhphu.vn) (06/11/2026) | **Ngữ liệu:** 219 từ, 5 mệnh đề.
- **Lý do phân loại:** Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích.
| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |
|---|---|---:|---|
| `Q1` | `dai-doan-ket-dt` | C | 4/4 pa >16 từ (25–26w); stem mòn: vận dụng trực tiếp; cực đoan nhiễu: mọi; giải thích template |
| `Q2` | `dao-duc` | D | 4/4 pa >16 từ (26–29w); đáp án đúng dài nhất; lặp 3 từ đầu; stem mòn: trục quan hệ biện chứng, phản ánh; nguy cơ lộ với Q4; giải thích template |
| `Q3` | `dao-duc` | B | 4/4 pa >16 từ (28–30w); rào đón: thống nhất; giải thích template |
| `Q4` | `dai-doan-ket-dt` | A | 4/4 pa >16 từ (28–30w); stem mòn: đánh tráo bản chất, mạch logic toàn đoạn |

### 2.4. Bản đề xuất nâng cấp mẫu hoàn chỉnh (Trước → Sau) cho 6 chùm đại diện

> Đã kiểm định tự động 6 chùm mẫu (24 câu) bằng `audit/validate_draft_clusters.py`: **8–15 từ/phương án (TB 11,68 từ), 0 lỗi tỷ lệ > 1,5, đáp án đúng dài nhất 4/24 (16,7%), phân bổ A/B/C/D = 6/6/6/6, đúng nhịp 1 TH → 2 VD → 1 VDC.**

#### Mẫu nâng cấp: POLI202-CL01 (`chuong1`) — Kiên định nền tảng tư tưởng và đồng bộ các nhiệm vụ chiến lược
- **Ghi chú:** Giữ nguyên ngữ liệu Đại hội XIII. Rút gọn 4 câu từ 20–32 từ xuống 9–14 từ, đẩy cụm chung lên stem, phá khuôn câu dẫn mòn, tái phân tầng 1 TH -> 2 VD -> 1 VDC.

**Q1 (`POLI202-CL01-Q1` — Thông hiểu):**
- *Trước (20–22 từ):* Yêu cầu “kiên định và vận dụng, phát triển sáng tạo chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh” ở câu `(1)` vận dụng trực tiếp nguyên tắc phương pháp luận nào trong Chương I Giáo trình Tư tưởng Hồ Chí Minh?
- *Sau (10–11 từ, tỷ lệ 1.1):* **Cụm “kiên định và vận dụng, phát triển sáng tạo” ở câu `(1)` gắn với nguyên tắc phương pháp luận nào?**
  - A. Kế thừa giá trị gốc gắn phát triển sáng tạo *(10 từ)* ✅
  - B. Thống nhất lý luận khoa học với tổng kết thực tiễn *(11 từ)*
  - C. Lịch sử – cụ thể gắn bối cảnh từng thời kỳ *(11 từ)*
  - D. Toàn diện và hệ thống bao quát nhiều lĩnh vực *(10 từ)*
- *Giải thích gọn:* Câu `(1)` nhấn vào việc giữ vững nền tảng đồng thời làm mới theo thời cuộc, khớp trực tiếp nguyên tắc kế thừa và phát triển. Ba phương án còn lại đều là nguyên tắc đúng của Chương I nhưng khác trục phân tích.

**Q2 (`POLI202-CL01-Q2` — Vận dụng / Phân tích):**
- *Trước (24–24 từ):* Việc câu `(3)` xác định đồng bộ “phát triển kinh tế - xã hội là trung tâm; xây dựng Đảng là then chốt; phát triển văn hoá là nền tảng tinh thần; bảo đảm quốc phòng, an ninh là trọng yếu, thường xuyên” phản ánh trục quan hệ biện chứng nào trong tư tưởng Hồ Chí Minh?
- *Sau (11–13 từ, tỷ lệ 1.18):* **Việc câu `(3)` đặt song hành bốn trụ cột phát triển đòi hỏi cách hiểu nào?**
  - A. Cân bằng nội lực dân tộc với hợp tác quốc tế *(11 từ)*
  - B. Gắn kết vật chất, chính trị, tinh thần và quốc phòng *(11 từ)* ✅
  - C. Kết hợp độc lập dân tộc với định hướng xã hội chủ nghĩa *(13 từ)*
  - D. Gắn giải phóng dân tộc với nâng cao đời sống dân *(11 từ)*
- *Giải thích gọn:* Bốn trụ cột ở câu `(3)` (kinh tế – xã hội, xây dựng Đảng, văn hóa, quốc phòng – an ninh) tương ứng bốn mặt vật chất, chính trị, tinh thần và bảo vệ Tổ quốc. Các nhiễu kia ứng với những câu khác trong ngữ liệu.

**Q3 (`POLI202-CL01-Q3` — Vận dụng / Phân tích):**
- *Trước (31–34 từ):* Đặt trong tiến trình phát triển nhận thức lý luận của Đảng về Tư tưởng Hồ Chí Minh, điểm phát triển sáng tạo nổi bật được thể hiện qua sự gắn kết giữa câu `(1)`, `(3)` và `(4)` là gì?
- *Sau (8–9 từ, tỷ lệ 1.12):* **Kết nối câu `(1)`, `(3)` và `(4)`, điểm mới nổi bật về động lực phát triển là gì?**
  - A. Dùng công nghệ thay nền tảng tư tưởng *(8 từ)*
  - B. Hệ trụ cột gắn công nghệ, nhân tài *(8 từ)* ✅
  - C. Ưu tiên kinh tế trước khi làm văn hóa *(9 từ)*
  - D. Coi luật quốc tế là động lực nội sinh *(9 từ)*
- *Giải thích gọn:* Văn kiện cụ thể hóa nền tảng `(1)` thành bốn trụ cột `(3)` và bổ sung động lực thời đại mới (nhân tài, đổi mới sáng tạo, CMCN 4.0) ở `(4)`. Ba nhiễu kia đều đánh tráo vị trí hoặc chia cắt sự đồng bộ.

**Q4 (`POLI202-CL01-Q4` — Vận dụng cao):**
- *Trước (28–31 từ):* Dưới góc nhìn Tư tưởng Hồ Chí Minh về mối quan hệ giữa nền tảng tư tưởng, đối ngoại và động lực phát triển, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch logic toàn đoạn `(1)`–`(4)`?
- *Sau (12–14 từ, tỷ lệ 1.17):* **Cách suy luận nào sau đây lệch bản chất so với toàn đoạn `(1)`–`(4)`?**
  - A. Câu (4) thay thế vai trò định hướng của nền tảng ở câu (1) *(14 từ)* ✅
  - B. Câu (2) gắn lợi ích dân tộc với luật pháp quốc tế *(12 từ)*
  - C. Câu (3) xác định kinh tế là trung tâm gắn ba trụ cột khác *(14 từ)*
  - D. Câu (1) giữ vai trò tiền đề định hướng công cuộc đổi mới *(13 từ)*
- *Giải thích gọn:* Đổi mới sáng tạo và nhân lực là động lực thực thi, không thể thay thế vị trí nền tảng dẫn đường của chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh ở câu `(1)`. Ba nhận định đầu đều khớp cả ngữ liệu lẫn lý luận.

#### Mẫu nâng cấp: POLI202-CL02 (`chuong3`) — Kỷ nguyên vươn mình của dân tộc và mục tiêu chiến lược 2030–2045
- **Ghi chú:** Giữ nguyên ngữ liệu. Cắt bỏ độ dài thừa 24–33 từ xuống 9–14 từ, cân đối độ dài 4 phương án, phá khuôn câu dẫn mòn.

**Q1 (`POLI202-CL02-Q1` — Thông hiểu):**
- *Trước (25–28 từ):* Định hướng “mọi người dân đều được phát triển toàn diện, có cuộc sống ấm no, tự do, hạnh phúc, văn minh” ở câu `(2)` phản ánh trực tiếp luận điểm nào trong tư tưởng Hồ Chí Minh về chủ nghĩa xã hội?
- *Sau (8–12 từ, tỷ lệ 1.5):* **Mục tiêu “mọi người dân đều có cuộc sống ấm no, tự do, hạnh phúc” ở câu `(2)` thể hiện điều gì?**
  - A. Đặc trưng chính trị về quyền làm chủ của nhân dân *(11 từ)*
  - B. Cơ sở kinh tế dựa trên công hữu tư liệu sản xuất *(12 từ)*
  - C. Động lực kết hợp sức mạnh nội sinh với nguồn lực ngoài *(12 từ)*
  - D. Lấy hạnh phúc con người làm đích đến *(8 từ)* ✅
- *Giải thích gọn:* Câu `(2)` đặt trọng tâm vào phát triển toàn diện và hạnh phúc của người dân — mục tiêu cao nhất của chủ nghĩa xã hội theo Hồ Chí Minh. Ba phương án kia là luận điểm đúng nhưng thuộc trục chức năng khác.

**Q2 (`POLI202-CL02-Q2` — Vận dụng / Phân tích):**
- *Trước (28–30 từ):* Sự kết hợp giữa mục tiêu “xây dựng thành công nước Việt Nam xã hội chủ nghĩa” ở câu `(1)` và yêu cầu “Độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ được giữ vững” ở câu `(4)` phản ánh trục quan hệ biện chứng nào trong Chương III?
- *Sau (10–13 từ, tỷ lệ 1.3):* **Mối liên hệ giữa mốc 2030 và 2045 ở câu `(2)` và `(5)` đòi hỏi cách hiểu nào?**
  - A. Hai giai đoạn tách rời, không ảnh hưởng lẫn nhau *(10 từ)*
  - B. Chờ trật tự thế giới ổn định mới khởi động giai đoạn 2030 *(13 từ)*
  - C. Đạt mốc 2045 trước rồi mới hoàn thiện nền tảng 2030 *(11 từ)*
  - D. Mốc 2030 tạo tiền đề nước rút tiến tới mục tiêu 2045 *(12 từ)* ✅
- *Giải thích gọn:* Câu `(5)` xác định giai đoạn đến 2030 là bước nước rút tạo tiền đề vững chắc cho mục tiêu 100 năm thành lập nước (2045). Ba phương án còn lại đều đảo ngược hoặc cắt đứt mối liên hệ tiến trình.

**Q3 (`POLI202-CL02-Q3` — Vận dụng / Phân tích):**
- *Trước (30–32 từ):* Đặt trong tiến trình kế thừa và phát triển tư tưởng Hồ Chí Minh về mục tiêu phát triển đất nước, điểm cụ thể hóa sáng tạo nổi bật qua câu `(2)`, `(3)` và `(5)` là gì?
- *Sau (11–13 từ, tỷ lệ 1.18):* **Theo câu `(6)`, yếu tố nào bảo đảm hiện thực hóa khát vọng ở câu `(1)`–`(2)`?**
  - A. Sức mạnh đại đoàn kết và quyết tâm của cả hệ thống *(12 từ)* ✅
  - B. Thu hút tối đa vốn vay ngoại bất kể năng lực trong nước *(13 từ)*
  - C. Chỉ trông chờ nguồn lực từ doanh nghiệp có vốn ngoại *(11 từ)*
  - D. Giảm vai trò lãnh đạo của Đảng trong điều hành chiến lược *(12 từ)*
- *Giải thích gọn:* Câu `(6)` đặt sức mạnh đại đoàn kết toàn dân tộc cùng sự vào cuộc của toàn Đảng, toàn dân, toàn quân làm động lực then chốt. Các nhiễu kia trái cả câu `(6)` lẫn vai trò lãnh đạo ở câu `(1)`.

**Q4 (`POLI202-CL02-Q4` — Vận dụng cao):**
- *Trước (29–32 từ):* Dưới góc nhìn Tư tưởng Hồ Chí Minh về mối quan hệ giữa thời cơ bên ngoài, nội lực dân tộc và định hướng xã hội chủ nghĩa, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch logic toàn đoạn `(1)`–`(6)`?
- *Sau (12–15 từ, tỷ lệ 1.25):* **Nhận định nào bóp méo tinh thần chủ quyền và phát triển trong đoạn `(1)`–`(6)`?**
  - A. Phát triển bứt phá gắn liền giữ vững độc lập, chủ quyền *(12 từ)*
  - B. Chấp nhận nhượng bộ chủ quyền để rút ngắn mốc thu nhập cao *(13 từ)* ✅
  - C. Thành tựu 40 năm đổi mới mở ra thời điểm bước vào kỷ nguyên mới *(15 từ)*
  - D. Lợi ích quốc gia – dân tộc luôn được bảo đảm vững chắc *(13 từ)*
- *Giải thích gọn:* Câu `(4)` khẳng định độc lập, chủ quyền, toàn vẹn lãnh thổ được giữ vững làm điều kiện song hành với mục tiêu kinh tế 2030–2045. Ba nhận định đầu đều khớp trực tiếp nội dung ngữ liệu.

#### Mẫu nâng cấp: POLI202-CL10 (`chuong6`) — Xây dựng và phát huy giá trị nền văn hóa tiên tiến, đậm đà bản sắc dân tộc
- **Ghi chú:** Mẫu nâng cấp Chương VI (Văn hóa). Giữ ngữ liệu, cắt gọn 4 phương án 9–14 từ, tăng sắc bén distractor.

**Q1 (`POLI202-CL10-Q1` — Thông hiểu):**
- *Trước (23–25 từ):* Khẳng định “Văn hoá là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là sức mạnh nội sinh, động lực quan trọng” ở câu `(1)` gắn với lời dạy “Văn hoá soi đường cho quốc dân đi” ở câu `(2)` thể hiện trực tiếp luận điểm nào trong Chương VI Giáo trình?
- *Sau (11–13 từ, tỷ lệ 1.18):* **Yêu cầu giữ “bản sắc dân tộc” trong xây dựng văn hóa nhằm chống lại khuynh hướng nào?**
  - A. Hòa tan bản sắc khi hội nhập sâu với trào lưu ngoại *(12 từ)* ✅
  - B. Tiếp thu có chọn lọc tinh hoa văn hóa tiến bộ thế giới *(13 từ)*
  - C. Đổi mới phương thức sáng tạo nghệ thuật phù hợp thời đại *(12 từ)*
  - D. Phát huy giá trị yêu nước và nhân nghĩa truyền thống *(11 từ)*
- *Giải thích gọn:* Hồ Chí Minh chủ trương 'dân tộc' đi đôi 'khoa học, đại chúng'; giữ bản sắc nhằm chống sao chép, hòa tan trước văn hóa ngoại lai mà không đóng cửa bảo thủ.

**Q2 (`POLI202-CL10-Q2` — Vận dụng / Phân tích):**
- *Trước (23–26 từ):* Sự kết hợp trong câu `(3)` giữa “kế thừa những truyền thống văn hoá tốt đẹp của Dân tộc đồng thời tiếp thu có chọn lọc những thành tựu, tinh hoa văn hoá của thế giới” phản ánh trục quan hệ biện chứng nào trong tư tưởng Hồ Chí Minh về văn hóa?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Mối quan hệ giữa tính 'tiên tiến' và tính 'đậm đà bản sắc' cần được vận dụng ra sao?**
  - A. Kế thừa giá trị tốt đẹp kết hợp đổi mới theo thời đại *(13 từ)* ✅
  - B. Bảo tồn nguyên xi mọi tập tục cũ bất kể lạc hậu *(12 từ)*
  - C. Thay thế truyền thống dân tộc bằng chuẩn mực văn hóa phương Tây *(13 từ)*
  - D. Ưu tiên tính đại trà hơn chiều sâu giá trị nhân văn *(12 từ)*
- *Giải thích gọn:* Hai thuộc tính thống nhất biện chứng: chọn lọc giữ tinh hoa truyền thống đồng thời hiện đại hóa, loại bỏ hủ tục. Nhiễu 'bảo tồn nguyên xi' đánh đồng bản sắc với bảo thủ.

**Q3 (`POLI202-CL10-Q3` — Vận dụng / Phân tích):**
- *Trước (27–31 từ):* Trên nền tảng kế thừa tư tưởng “văn hóa ở trong kinh tế và chính trị” của Hồ Chí Minh, điểm cụ thể hóa sáng tạo nổi bật qua câu `(1)`, `(4)` và `(5)` là gì?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Hoạt động nào phản ánh đúng nhất vai trò văn hóa là 'nền tảng tinh thần xã hội'?**
  - A. Đầu tư quảng bá ngắn hạn bỏ quên chiều sâu giáo dục *(12 từ)*
  - B. Thương mại hóa di sản lịch sử mà thiếu kiểm duyệt nội dung *(13 từ)*
  - C. Tách rời phát triển văn hóa khỏi nhiệm vụ kinh tế, chính trị *(13 từ)*
  - D. Nuôi dưỡng chuẩn mực chân, thiện, mỹ trong đời sống cộng đồng *(12 từ)* ✅
- *Giải thích gọn:* Văn hóa làm nền tảng tinh thần khi thấm vào đạo đức, lối sống và nuôi dưỡng giá trị chân, thiện, mỹ. Ba phương án kia đều hạ thấp văn hóa thành công cụ thương mại hoặc lĩnh vực tách biệt.

**Q4 (`POLI202-CL10-Q4` — Vận dụng cao):**
- *Trước (30–32 từ):* Dưới góc nhìn Tư tưởng Hồ Chí Minh về chủ thể sáng tạo và vai trò dẫn đường của văn hóa, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch logic toàn đoạn `(1)`–`(5)`?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Cách hiểu nào sai lệch so với quan điểm Hồ Chí Minh về văn hóa soi đường?**
  - A. Văn hóa vừa là mục tiêu vừa là động lực phát triển *(12 từ)*
  - B. Xây dựng văn hóa cần gắn với đấu tranh chống cái xấu *(12 từ)*
  - C. Văn hóa phải phục vụ đời sống tinh thần của đông đảo dân *(13 từ)*
  - D. Kinh tế tăng trưởng nhanh tự động tạo ra văn hóa tiến bộ *(13 từ)* ✅
- *Giải thích gọn:* Hồ Chí Minh đặt văn hóa ở vị trí ngang hàng, soi đường cho kinh tế và chính trị chứ không xem văn hóa là hệ quả tự động đi sau tăng trưởng vật chất.

#### Mẫu nâng cấp: POLI202-CL11 (`chuong6`) — Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên giai đoạn mới
- **Ghi chú:** Mẫu nâng cấp Chương VI (Đạo đức). Bỏ lối kéo dài 25–34 từ, đưa khái niệm cận kề làm nhiễu.

**Q1 (`POLI202-CL11-Q1` — Thông hiểu):**
- *Trước (17–21 từ):* Yêu cầu “Quản lý, sử dụng tài sản công đúng mục đích, đúng quy định; tiết kiệm và hiệu quả” ở câu `(5)` kết hợp với “Trong sạch, không tham ô, tham nhũng, tiêu cực” ở câu `(6)` phản ánh trực tiếp chuẩn mực đạo đức nào trong Chương VI Giáo trình?
- *Sau (8–9 từ, tỷ lệ 1.12):* **Theo Hồ Chí Minh, chuẩn mực 'chí công vô tư' đối lập trực tiếp với căn bệnh nào?**
  - A. Tác phong cẩn trọng theo quy định pháp luật *(9 từ)*
  - B. Chủ nghĩa cá nhân vì lợi ích riêng *(8 từ)* ✅
  - C. Tự phê bình nhằm sửa chữa khuyết điểm riêng *(9 từ)*
  - D. Tiết kiệm thời gian và nguồn lực tập thể *(9 từ)*
- *Giải thích gọn:* 'Chí công vô tư' là hoàn toàn vì việc công, không thiên tư; đối lập trực tiếp nhất là chủ nghĩa cá nhân — 'giặc nội xâm' theo Hồ Chí Minh.

**Q2 (`POLI202-CL11-Q2` — Vận dụng / Phân tích):**
- *Trước (23–24 từ):* Sự kết nối giữa yêu cầu “Đặt lợi ích quốc gia - dân tộc, lợi ích chung... lên trên hết, trước hết” ở câu `(4)` với “Chủ động phòng ngừa, đấu tranh ngăn chặn... chủ nghĩa cá nhân, lợi ích nhóm” ở câu `(7)` phản ánh trục quan hệ biện chứng nào trong xây dựng đạo đức cách mạng?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Vì sao 'cần' và 'kiệm' luôn được Hồ Chí Minh đặt song hành?**
  - A. Tiết kiệm đồng nghĩa với bủn xỉn, không dám đầu tư mới *(12 từ)*
  - B. Chỉ cần lao động nhiều là đủ, không cần quản lý chi tiêu *(13 từ)*
  - C. Chăm chỉ làm nhưng lãng phí thì khó tích lũy bền vững *(12 từ)* ✅
  - D. Hai đức tính áp dụng riêng cho khu vực hành chính sự nghiệp *(13 từ)*
- *Giải thích gọn:* Hồ Chí Minh ví 'cần mà không kiệm thì như thùng không đáy'. Nhầm 'kiệm' với bủn xỉn là lỗi nhận thức phổ biến mà giáo trình nhấn mạnh phân biệt.

**Q3 (`POLI202-CL11-Q3` — Vận dụng / Phân tích):**
- *Trước (29–31 từ):* Trên nền tảng kế thừa di sản đạo đức cách mạng Hồ Chí Minh, điểm phát triển sáng tạo nổi bật của Quy định 144-QĐ/TW thể hiện qua câu `(1)`, `(5)` và `(7)` là gì?
- *Sau (11–12 từ, tỷ lệ 1.09):* **Một cán bộ không tham ô nhưng dĩ hòa vi quý trước sai phạm người khác thì thiếu đức tính nào?**
  - A. Thiếu tính 'kiệm' — tiết kiệm vật chất và thời gian công *(12 từ)*
  - B. Thiếu tính 'cần' — siêng năng trong công việc hàng ngày *(11 từ)*
  - C. Thiếu tính 'chính' — ngay thẳng, dám bảo vệ lẽ phải *(11 từ)* ✅
  - D. Thiếu năng lực trình bày văn bản trong cuộc họp nội bộ *(12 từ)*
- *Giải thích gọn:* 'Liêm' là trong sạch, không tham lam; còn 'chính' là thẳng thắn, đứng đắn, không nể nang bao che sai trái. Cán bộ trong tình huống giữ được 'liêm' nhưng thiếu 'chính'.

**Q4 (`POLI202-CL11-Q4` — Vận dụng cao):**
- *Trước (27–28 từ):* Dưới góc nhìn Tư tưởng Hồ Chí Minh về gốc rễ của đạo đức cách mạng và đấu tranh chống suy thoái, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch logic toàn đoạn `(1)`–`(7)`?
- *Sau (11–13 từ, tỷ lệ 1.18):* **Nguyên tắc 'xây đi đôi với chống' trong rèn luyện đạo đức đòi hỏi cách làm nào?**
  - A. Chỉ phê bình khuyết điểm mà không bồi dưỡng chuẩn mực mới *(12 từ)*
  - B. Chờ hoàn thiện pháp luật xong mới bắt đầu giáo dục đạo đức *(13 từ)*
  - C. Bồi dưỡng hành vi tốt gắn kiên quyết đẩy lùi thói hư *(12 từ)* ✅
  - D. Tách rời trách nhiệm nêu gương khỏi kiểm tra thường xuyên *(11 từ)*
- *Giải thích gọn:* 'Xây' (giáo dục chuẩn mực, nêu gương việc tốt) và 'chống' (phê phán, loại trừ cái xấu, chủ nghĩa cá nhân) phải đi liền nhau mới tạo chuyển biến bền vững.

#### Mẫu nâng cấp: POLI202-CL12 (`chuong2`) — Tinh thần độc lập, tự chủ từ Lời kêu gọi Toàn quốc kháng chiến
- **Ghi chú:** Mẫu nâng cấp Chương II (Giai đoạn 1941–1969). Cô đọng phương án, bỏ mẫu stem lặp.

**Q1 (`POLI202-CL12-Q1` — Thông hiểu):**
- *Trước (19–21 từ):* “Ý chí tự lực, tự cường”, “lòng yêu nước nồng nàn và quyết tâm không chịu khuất phục” ở câu `(4)` và câu `(5)` bắt nguồn sâu xa nhất từ cơ sở lý luận nào hình thành Tư tưởng Hồ Chí Minh trong Chương II?
- *Sau (8–9 từ, tỷ lệ 1.12):* **Ý chí “thà hy sinh tất cả, chứ nhất định không chịu mất nước” khẳng định giá trị nào?**
  - A. Ưu tiên quân sự thay cho bồi dưỡng dân *(9 từ)*
  - B. Khước từ mọi giải pháp đàm phán ngoại giao *(9 từ)*
  - C. Độc lập, tự do là giá trị tối cao *(9 từ)* ✅
  - D. Kháng chiến dựa riêng lực lượng chính quy *(8 từ)*
- *Giải thích gọn:* Lời thề ngày 19/12/1946 thể hiện quyết tâm bảo vệ nền độc lập, tự do bằng mọi giá của dân tộc Việt Nam — giá trị tinh thần xuyên suốt tư tưởng Hồ Chí Minh.

**Q2 (`POLI202-CL12-Q2` — Vận dụng / Phân tích):**
- *Trước (21–26 từ):* Việc câu `(1)` mở đầu bằng “khi mọi nỗ lực hòa bình nhằm bảo vệ nền độc lập đã không còn khả năng ngăn chặn chiến tranh” và câu `(5)` khẳng định “không có ưu thế về vũ khí... nhưng có ý chí độc lập, tự chủ” phản ánh trục quan hệ biện chứng nào trong tư tưởng Hồ Chí Minh?
- *Sau (11–12 từ, tỷ lệ 1.09):* **Đặt trong giai đoạn 1945–1946, lời kêu gọi kháng chiến phản ánh bài học lịch sử nào?**
  - A. Dựa hoàn toàn vào trung gian quốc tế để tránh xung đột *(12 từ)*
  - B. Phát động chiến tranh ngay từ khi mới tuyên ngôn độc lập *(12 từ)*
  - C. Kiên trì hòa bình nhưng chủ động cầm súng khi bị ép *(12 từ)* ✅
  - D. Thu hẹp kháng chiến vào nhóm nhỏ cán bộ cách mạng *(11 từ)*
- *Giải thích gọn:* Trước khi kêu gọi toàn quốc kháng chiến, Việt Nam đã nhân nhượng thiện chí để giữ hòa bình; khi thực dân lấn tới mới kiên quyết đứng lên tự vệ toàn dân.

**Q3 (`POLI202-CL12-Q3` — Vận dụng / Phân tích):**
- *Trước (28–30 từ):* Vận dụng sáng tạo bài học từ Lời kêu gọi Toàn quốc kháng chiến nêu qua câu `(2)`, `(3)` và `(4)` vào kỷ nguyên phát triển mới của đất nước, định hướng nào kế thừa đúng tinh thần gốc?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Tính 'toàn dân' trong phương châm kháng chiến được thể hiện qua ý nghĩa nào?**
  - A. Giao toàn bộ trách nhiệm cứu nước cho quân đội chính quy *(12 từ)*
  - B. Mọi người dân đều có thể góp sức theo điều kiện riêng *(12 từ)* ✅
  - C. Loại trừ người không mang vũ khí khỏi mặt trận kháng chiến *(12 từ)*
  - D. Phân biệt nhiệm vụ cứu nước theo địa vị kinh tế từng người *(13 từ)*
- *Giải thích gọn:* 'Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp' khẳng định mỗi công dân, bằng bất kỳ công cụ và cách thức phù hợp nào, đều tham gia bảo vệ Tổ quốc.

**Q4 (`POLI202-CL12-Q4` — Vận dụng cao):**
- *Trước (29–30 từ):* Dưới góc nhìn Tư tưởng Hồ Chí Minh về đại đoàn kết, hòa bình và sức mạnh nội sinh trong kháng chiến bảo vệ Tổ quốc, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch logic toàn đoạn `(1)`–`(5)`?
- *Sau (13–13 từ, tỷ lệ 1.0):* **Giá trị cốt lõi nào của tinh thần năm 1946 tiếp tục soi sáng sự nghiệp hôm nay?**
  - A. Hạn chế tiếp nhận tri thức khoa học từ các nước phát triển *(13 từ)*
  - B. Đóng cửa biên giới để bảo vệ an ninh kinh tế nội địa *(13 từ)*
  - C. Trì hoãn cải cách thể chế khi bối cảnh quốc tế biến động *(13 từ)*
  - D. Tự chủ, tự cường dân tộc làm gốc khi hội nhập quốc tế *(13 từ)* ✅
- *Giải thích gọn:* Tinh thần độc lập, tự chủ và tự lực tự cường năm 1946 được kế thừa trong thời bình như bản lĩnh giữ vững chủ quyền và nội lực giữa hội nhập toàn cầu.

#### Mẫu nâng cấp: POLI202-CL13 (`chuong1`) — Bảo vệ nền tảng tư tưởng của Đảng trong môi trường thông tin mới
- **Ghi chú:** Mẫu nâng cấp Chương I. Cắt từ 23–34 từ xuống 9–14 từ, loại bỏ boilerplate explanation.

**Q1 (`POLI202-CL13-Q1` — Thông hiểu):**
- *Trước (24–27 từ):* Yêu cầu mỗi cán bộ, đảng viên phải có “bản lĩnh chính trị vững vàng, tư duy rõ ràng, khả năng phân tích và lý giải thuyết phục các vấn đề thực tiễn” ở câu `(1)` gắn trực tiếp với nội dung nào trong Chương I Giáo trình Tư tưởng Hồ Chí Minh?
- *Sau (11–13 từ, tỷ lệ 1.18):* **Yêu cầu bản lĩnh chính trị và tư duy rõ ràng ở câu `(1)` hướng tới năng lực nào?**
  - A. Phân biệt tên các đại hội từ mốc năm 1991 đến nay *(12 từ)*
  - B. Chỉ học thuộc nguyên văn tài liệu không cần vận dụng *(11 từ)*
  - C. Lược sử các giai đoạn hình thành tư tưởng đầu thế kỷ XX *(13 từ)*
  - D. Chủ động phân tích, lý giải vấn đề trên nền lý luận *(12 từ)* ✅
- *Giải thích gọn:* Câu `(1)` nhấn mạnh năng lực chủ thể khi học tập và vận dụng lý luận vào phân tích thực tiễn, không dừng ở ghi nhớ cơ học các mốc lịch sử.

**Q2 (`POLI202-CL13-Q2` — Vận dụng / Phân tích):**
- *Trước (23–25 từ):* Việc câu `(3)`–`(4)` xác định viết chính luận vừa là “quá trình rèn luyện tư duy lý luận, tổng kết thực tiễn” vừa “thể hiện quan điểm chính trị một cách có hệ thống” phản ánh trực tiếp cặp quan hệ biện chứng nào trong phương pháp luận nghiên cứu Tư tưởng Hồ Chí Minh?
- *Sau (10–12 từ, tỷ lệ 1.2):* **Việc viết chính luận gắn “rèn tư duy lý luận” với “tổng kết thực tiễn” ở câu `(3)`–`(4)` phản ánh điều gì?**
  - A. Thống nhất tính đảng cách mạng với tính khoa học khách quan *(12 từ)*
  - B. Tách riêng phương pháp lôgíc khỏi diễn biến lịch sử *(10 từ)*
  - C. Kết hợp chặt lý luận nền tảng với tổng kết thực tiễn *(12 từ)* ✅
  - D. Thay thế phân tích chứng cứ bằng cảm xúc cá nhân *(11 từ)*
- *Giải thích gọn:* Hai vế song hành trong câu `(3)`–`(4)` thể hiện đúng trục thống nhất lý luận với thực tiễn nhằm tạo lập luận chặt chẽ, thuyết phục. Nhiễu 'tính đảng – tính khoa học' cũng chuẩn Chương I nhưng lệch trọng tâm câu chữ.

**Q3 (`POLI202-CL13-Q3` — Vận dụng / Phân tích):**
- *Trước (30–32 từ):* Đặt trong bối cảnh triển khai Nghị quyết Đại hội XIV và không gian mạng ở câu `(1)`–`(3)`, điểm vận dụng sáng tạo nổi bật về phương thức bảo vệ nền tảng tư tưởng của Đảng là gì?
- *Sau (12–13 từ, tỷ lệ 1.08):* **Đặt trong môi trường mạng ở câu `(2)`, điểm mới về phương thức bảo vệ nền tảng là gì?**
  - A. Giao hẳn nhiệm vụ phản biện cho cơ quan lý luận chuyên trách *(13 từ)*
  - B. Mỗi cán bộ chủ động viết chính luận, lập luận thuyết phục *(12 từ)* ✅
  - C. Dùng tin ngắn cảm tính thay cho phân tích có hệ thống *(12 từ)*
  - D. Ngừng tiếp xúc mọi thông tin đa chiều trên không gian mạng *(12 từ)*
- *Giải thích gọn:* Trước tần suất cao của thông tin trái chiều ở câu `(2)`, giải pháp ở câu `(1)`–`(3)` là trao chủ động cho mỗi cán bộ trực tiếp lập luận khoa học, thay vì chỉ trông chờ cơ quan chuyên trách.

**Q4 (`POLI202-CL13-Q4` — Vận dụng cao):**
- *Trước (32–34 từ):* Dưới góc nhìn phương pháp luận Tư tưởng Hồ Chí Minh, nhận định nào sau đây đánh tráo bản chất lý luận so với mạch lập luận toàn đoạn `(1)`–`(4)`?
- *Sau (13–14 từ, tỷ lệ 1.08):* **Nhận định nào sau đây đánh giá sai mối liên hệ giữa các câu `(1)`–`(4)`?**
  - A. Câu (3) cho phép bỏ tổng kết thực tiễn khi đã vững lý thuyết *(14 từ)* ✅
  - B. Câu (2) chỉ ra bối cảnh số làm nền tảng cho đấu tranh *(13 từ)*
  - C. Câu (1) nêu yêu cầu bản lĩnh gắn khả năng lý giải thực tế *(14 từ)*
  - D. Câu (4) đòi hỏi quan điểm chính trị có hệ thống, chặt chẽ *(13 từ)*
- *Giải thích gọn:* Câu `(3)` yêu cầu gắn liền tư duy lý luận với tổng kết thực tiễn; tách bỏ tổng kết thực tiễn sẽ rơi vào bệnh 'lý luận suông' trái với mạch toàn đoạn.

---

## PHẦN 3. TOÀN VĂN 12 CHÙM MỚI BIÊN SOẠN (`POLI202-CL73`–`CL84`, 48 CÂU)

> Đã kiểm định tự động bằng `audit/validate_draft_clusters.py`: **0 lỗi, 0 cảnh báo** — độ dài phương án **8–15 từ (TB 11,09 từ)**, mọi câu đều có `max/min ≤ 1,5` (cả từ lẫn ký tự), đáp án đúng dài nhất **10/48 (20,8%)**, phân bổ đáp án **12/12/12/12**, **0 trùng lặp Jaccard > 0,55** với toàn bộ 850 câu cũ, **0 từ cấm phá shuffle**, đúng phân tầng **1 TH → 2 VD/Phân tích → 1 VDC** mỗi chùm.

### POLI202-CL73 — Bản chất Đảng cách mạng và công tác cán bộ qua di sản Hồ Chí Minh
- **Chương chính / liên kết:** `chuong4` / `chuong4, chuong6`
- **Loại ngữ liệu:** **Lịch sử – đời thường**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 74–75, 78 (trích Sửa đổi lối làm việc & Di chúc) [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) “Đảng không phải là một tổ chức để làm quan phát tài. Nó phải làm tròn nhiệm vụ giải phóng dân tộc, làm cho Tổ quốc giàu mạnh, đồng bào sung sướng”; “Ngoài lợi ích của dân tộc, của Tổ quốc, thì Đảng không có lợi ích gì khác”.

> (2) Trong tác phẩm Sửa đổi lối làm việc, Hồ Chí Minh nêu 12 điều tư cách của đảng chân chính cách mạng, trong đó có Điều 9: “Đảng phải chọn lựa những người rất trung thành và rất hăng hái, đoàn kết họ thành nhóm trung kiên lãnh đạo” và Điều 10: “Đảng phải luôn luôn tẩy bỏ những phần tử hủ hóa ra ngoài”.

> (3) Trong Di chúc, Người căn dặn: “Mỗi đảng viên và cán bộ phải thật sự thấm nhuẫn đạo đức cách mạng, thật sự cần, kiệm, liêm, chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân”. Người khẳng định cán bộ là cái gốc của mọi công việc: “muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém”.

**Ghi nhớ cốt lõi (`takeaway`):** Đảng không có lợi ích tự thân ngoài lợi ích Tổ quốc và nhân dân; sức sống của Đảng cầm quyền phụ thuộc vào kỷ luật tự chỉnh đốn, đạo đức cách mạng và chất lượng đội ngũ cán bộ.

**Câu 1 (`POLI202-CL73-Q1` | `chuong4/dang-cong-san` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.44, ký tự=1.46):** Luận điểm ở câu `(1)` bác bỏ quan niệm sai lệch nào về bản chất Đảng cầm quyền?
- A. Hạt nhân chính trị lãnh đạo toàn bộ xã hội Việt Nam *(12 từ)*
- B. Lực lượng đại diện quyền lợi giai cấp công nhân Việt Nam *(12 từ)*
- C. Tổ chức tự thân đứng trên lợi ích chung *(9 từ)* ✅
- D. Tổ chức cách mạng gắn chặt với sứ mệnh giải phóng dân tộc *(13 từ)*
- *Căn cứ:* `[1]` — *Giải thích:* Câu `(1)` khẳng định Đảng không phải để 'làm quan phát tài' và không có lợi ích riêng ngoài Tổ quốc, nên bác bỏ cách nhìn Đảng là tổ chức tự thân. Các phương án còn lại đều phản ánh đúng vị trí, sứ mệnh chính đáng của Đảng; dễ nhầm nhất là phương án đại diện giai cấp công nhân vì vẫn thống nhất với lợi ích dân tộc.

**Câu 2 (`POLI202-CL73-Q2` | `chuong4/dang-cong-san` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.11, ký tự=1.25):** Đặt câu `(2)` cạnh câu `(3)`, cơ chế giữ Đảng trong sạch kết hợp chặt hai yếu tố nào?
- A. Tăng số lượng đảng viên kèm mở rộng quyền lực *(10 từ)*
- B. Kỷ luật sàng lọc gắn với tự tu dưỡng *(9 từ)* ✅
- C. Giám sát cấp trên thay cho tự rèn luyện *(9 từ)*
- D. Giữ tập trung và giảm bớt tự phê bình *(9 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Câu `(2)` nhấn vào cơ chế tổ chức ('chọn lựa', 'tẩy bỏ phần tử hủ hóa'), còn câu `(3)` nhấn vào tự giác rèn luyện 'cần, kiệm, liêm, chính, chí công vô tư'. Hai nhiễu sát nhất là coi giám sát thay thế tu dưỡng cá nhân (lệch tinh thần tự thấm nhuẫn ở câu 3) và mở rộng số lượng (không xuất hiện trong ngữ liệu).

**Câu 3 (`POLI202-CL73-Q3` | `chuong4/dang-cong-san` | Vận dụng / Phân tích | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.09, ký tự=1.13):** Một chi bộ có nghị quyết đúng nhưng thi hành yếu kém; dựa vào câu `(3)`, nguyên nhân gốc nằm ở đâu?
- A. Thiếu kinh phí hỗ trợ hoạt động định kỳ tại cơ sở *(12 từ)*
- B. Thiếu quy chế khen thưởng cuối năm cho đảng viên trẻ *(11 từ)*
- C. Nội dung nghị quyết chưa phổ biến qua nhiều văn bản *(11 từ)*
- D. Chất lượng và đạo đức đội ngũ cán bộ cơ sở yếu *(12 từ)* ✅
- *Căn cứ:* `[3]` — *Giải thích:* Câu `(3)` chỉ rõ 'muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém', nên khâu quyết định nằm ở chất lượng và đạo đức đội ngũ cán bộ. Ba phương án kia đều chỉ đề cập yếu tố kỹ thuật, nguồn lực hoặc động viên phụ trợ, không phải gốc rễ được Hồ Chí Minh nhấn mạnh.

**Câu 4 (`POLI202-CL73-Q4` | `chuong4/dang-cong-san` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.33, ký tự=1.42):** Cách suy luận nào sau đây trái với mối quan hệ giữa 'người lãnh đạo' và 'người đầy tớ' ở câu `(3)`?
- A. Lãnh đạo định hướng đường lối để phục vụ lợi ích chung *(12 từ)*
- B. Tận tụy phục vụ dân giúp củng cố uy tín cầm quyền *(12 từ)*
- C. Địa vị lãnh đạo cho phép đứng trên dân *(9 từ)* ✅
- D. Cán bộ giữ quyền lực nhưng vẫn chịu giám sát từ dân *(12 từ)*
- *Căn cứ:* `[1, 3]` — *Giải thích:* Trong tư tưởng Hồ Chí Minh, 'lãnh đạo' và 'đầy tớ trung thành' thống nhất chứ không đối lập; cho phép đặt mình lên trên dân là rơi vào 'làm quan phát tài' bị câu `(1)` phê phán. Phương án dùng quyền lực chịu giám sát của dân dễ gây phân vân nhưng thực chất bảo vệ đúng tính chất công bộc.

### POLI202-CL74 — Quyền lực thừa ủy quyền và vị thế 'dân là chủ – dân làm chủ'
- **Chương chính / liên kết:** `chuong4` / `chuong4`
- **Loại ngữ liệu:** **Lịch sử – đời thường**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 81–82 [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) Tự bản thân nhà nước không có quyền lực; quyền lực nhà nước là 'thừa ủy quyền' của nhân dân. Vì vậy, cơ quan nhà nước và cán bộ “đều là công bộc của dân, nghĩa là để gánh việc chung cho dân, chứ không phải để đè đầu dân”.

> (2) Hồ Chí Minh chỉ rõ: “Nước ta là nước dân chủ, địa vị cao nhất là dân, vì dân là chủ. Trong bộ máy cách mạng, từ người quét nhà, nấu ăn cho đến Chủ tịch một nước đều là phân công làm đầy tớ cho dân”. Nhân dân có quyền kiểm soát, phê bình nhà nước và bãi miễn đại biểu mình bầu ra.

> (3) Tuy nhiên, “dân là chủ” đi liền “dân làm chủ”: “Nhân dân có quyền lợi làm chủ, thì phải có nghĩa vụ làm tròn bổn phận công dân, giữ đúng đạo đức công dân” — tuân theo pháp luật, giữ trật tự chung, nộp thuế đúng kỳ và bảo vệ tài sản công.

**Ghi nhớ cốt lõi (`takeaway`):** Quyền lực nhà nước có nguồn gốc từ sự ủy thác của nhân dân; 'dân là chủ' xác định vị thế tối cao, còn 'dân làm chủ' gắn quyền lợi với nghĩa vụ pháp luật và đạo đức công dân.

**Câu 1 (`POLI202-CL74-Q1` | `chuong4/nha-nuoc-nhan-dan` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.25, ký tự=1.35):** Mệnh đề “quyền lực nhà nước là thừa ủy quyền” ở câu `(1)` xác lập nguyên tắc nào?
- A. Do bộ máy hành chính tự tạo quyền hạn *(9 từ)*
- B. Tách rời khỏi sự kiểm soát của nhân dân *(9 từ)*
- C. Bắt nguồn từ sự ủy thác của dân *(8 từ)* ✅
- D. Thuộc riêng đội ngũ cán bộ quản lý cấp cao *(10 từ)*
- *Căn cứ:* `[1]` — *Giải thích:* Câu `(1)` nhấn mạnh 'tự bản thân nhà nước không có quyền lực', tức mọi quyền hạn công đều từ nhân dân ủy thác. Phương án nói đến cán bộ cấp cao dễ nhầm với cơ chế phân cấp hành chính nhưng trái hẳn luận điểm gốc về chủ thể quyền lực.

**Câu 2 (`POLI202-CL74-Q2` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.3, ký tự=1.33):** Điểm khác biệt bản chất giữa 'dân là chủ' và 'dân làm chủ' qua câu `(2)`–`(3)` là gì?
- A. Một vế nói về người nông dân, vế kia chỉ riêng trí thức *(13 từ)*
- B. Vị thế quyền lực gắn với quyền và nghĩa vụ *(10 từ)* ✅
- C. Một vế áp dụng thời chiến, vế kia dành riêng thời bình *(12 từ)*
- D. Một vế thuộc quyền hành pháp, vế kia thuộc quyền tư pháp *(12 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Câu `(2)` xác lập vị thế cao nhất ('dân là chủ'), còn câu `(3)` nhấn mạnh năng lực thực thi đi kèm trách nhiệm công dân ('dân làm chủ'). Ba nhiễu kia đều tự ý chia cắt đối tượng giai tầng, thời kỳ hoặc nhánh quyền lực không có trong ngữ liệu.

**Câu 3 (`POLI202-CL74-Q3` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.18, ký tự=1.12):** Việc người dân phản ánh minh bạch một cán bộ xã nhũng nhiễu nhưng vẫn nộp thuế đúng hạn thể hiện điều gì?
- A. Thực hành đồng bộ kiểm soát và bổn phận công dân *(11 từ)* ✅
- B. Lợi dụng dân chủ nhằm làm suy giảm uy tín của cơ quan *(13 từ)*
- C. Tạo mâu thuẫn giữa nghĩa vụ công dân và quyền phê bình *(12 từ)*
- D. Bộc lộ tâm lý thụ động chờ cấp trên phát hiện sai phạm *(13 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Hành vi trên kết hợp đúng quyền kiểm soát, phê bình ở câu `(2)` với nghĩa vụ tuân thủ pháp luật, nộp thuế ở câu `(3)`. Nhiễu 'làm suy giảm uy tín cơ quan' nhầm lẫn giữa phê bình xây dựng đúng luật với gây rối vô kỷ luật.

**Câu 4 (`POLI202-CL74-Q4` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.33, ký tự=1.45):** Nhận định nào dưới đây đánh tráo tư tưởng 'phân công làm đầy tớ cho dân' ở câu `(2)`?
- A. Khác nhau về chức vụ không làm khác vị thế công bộc *(12 từ)*
- B. Dân có quyền bãi miễn người không làm tròn trách nhiệm *(11 từ)*
- C. Chức vụ càng cao càng dễ miễn kiểm tra *(9 từ)* ✅
- D. Cơ quan công quyền tồn tại để giải quyết việc chung dân *(12 từ)*
- *Căn cứ:* `[1, 2]` — *Giải thích:* Câu `(2)` đặt từ người quét nhà đến Chủ tịch nước ngang nhau về bản chất phục vụ nhân dân, nên khẳng định chức càng cao càng miễn kiểm tra là bóp méo trực tiếp. Cả ba phương án còn lại đều giữ chuẩn nguyên tắc quyền lực ủy thác.

### POLI202-CL75 — Xử lý hồ sơ đất đai trễ hạn và trách nhiệm người đứng đầu cấp phường
- **Chương chính / liên kết:** `chuong4` / `chuong4, chuong6`
- **Loại ngữ liệu:** **Tình huống giả định**
- **Nguồn:** Tình huống giả định (xây dựng trên nền tảng lý luận Chương IV Giáo trình Tư tưởng Hồ Chí Minh)
- **Cờ kiểm chứng nguyên văn:** ✅ Không (tình huống giả định, không đóng ngoặc kép trích dẫn)

**Ngữ liệu:**

> **Tình huống:**

> (1) Tại bộ phận một cửa UBND phường X, một hộ dân nộp hồ sơ cấp giấy xác nhận tình trạng nhà ở nhưng bị hẹn lại ba lần vì thiếu bản sao công chứng chưa từng nêu trong danh mục niêm yết. (2) Khi người dân phản ánh, chuyên viên tiếp nhận cho rằng quy trình phức tạp nên dân cần 'linh động cảm thông', còn hồ sơ của người quen chủ tịch phường lại được giải quyết trong buổi sáng. (3) Nhận được phản ánh qua cổng dịch vụ công, Phó Chủ tịch phường phụ trách đề xuất giải quyết riêng trường hợp này thật nhanh để 'đóng vụ việc êm thấm' và tránh bị báo cáo lên cấp trên. (4) Trong khi đó, Tổ trưởng tổ dân phố đề nghị công khai quy trình, tổ chức đối thoại trực tiếp và kiểm điểm trách nhiệm cả khâu tham mưu lẫn giám sát nội bộ.

**Ghi nhớ cốt lõi (`takeaway`):** Kiểm soát quyền lực trong Nhà nước pháp quyền xã hội chủ nghĩa đòi hỏi kết hợp thượng tôn pháp luật, công khai minh bạch, đạo đức công vụ và cơ chế giám sát của nhân dân.

**Câu 1 (`POLI202-CL75-Q1` | `chuong4/nha-nuoc-nhan-dan` | Thông hiểu | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.11, ký tự=1.16):** Hành vi ưu tiên hồ sơ người quen ở câu `(2)` trực tiếp vi phạm chuẩn mực nào của Nhà nước kiểu mới?
- A. Bình đẳng trước luật và chí công vô tư *(9 từ)* ✅
- B. Phân công lao động chuyên môn theo ngành dọc *(9 từ)*
- C. Phối hợp giữa chính quyền và đoàn thể cơ sở *(10 từ)*
- D. Mở rộng hợp tác quốc tế hành chính công *(9 từ)*
- *Căn cứ:* `[2]` — *Giải thích:* Giải quyết thiên vị theo quan hệ cá nhân trái trực tiếp với tinh thần thượng tôn pháp luật và đạo đức công vụ 'chí công vô tư'. Phương án phối hợp chính quyền – đoàn thể nghe gần với bối cảnh phường nhưng không chạm trúng lỗi thiên vị ở câu `(2)`.

**Câu 2 (`POLI202-CL75-Q2` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng / Phân tích | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.09, ký tự=1.04):** Đề xuất 'xử lý nhanh một hồ sơ để đóng vụ việc' của Phó Chủ tịch ở câu `(3)` bộc lộ hạn chế gì?
- A. Giải quyết bề mặt, né tránh sửa chữa lỗ hổng kiểm soát *(12 từ)* ✅
- B. Lạm dụng quyền ký thay để thay đổi trình tự luật định *(12 từ)*
- C. Thiếu quyết đoán khi tiếp nhận phản ánh từ người dân *(11 từ)*
- D. Cắt giảm quá mức thời hạn quy định giải quyết thủ tục *(12 từ)*
- *Căn cứ:* `[3]` — *Giải thích:* Cách xử lý nhằm 'ém' báo cáo chỉ xoa dịu một ca lẻ mà bỏ mặc nguyên nhân hệ thống (tự đặt giấy tờ ngoài quy định, đặc quyền). Nhiễu 'thiếu quyết đoán' sai vì ông ta hành động nhanh nhưng sai hướng khắc phục.

**Câu 3 (`POLI202-CL75-Q3` | `chuong4/dang-cong-san` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.11, ký tự=1.19):** Đề nghị của Tổ trưởng tổ dân phố ở câu `(4)` vận dụng đúng nhất cơ chế nào trong tư tưởng Hồ Chí Minh?
- A. Miễn trách nhiệm chuyên viên sau khi xin lỗi *(9 từ)*
- B. Thay cơ quan hành chính bằng tự quản dân cư *(10 từ)*
- C. Bảo mật quy trình nhằm hạn chế đơn thư dân *(10 từ)*
- D. Tự phê bình gắn giám sát của nhân dân *(9 từ)* ✅
- *Căn cứ:* `[4]` — *Giải thích:* Công khai quy trình, đối thoại và kiểm điểm khâu tham mưu – giám sát kết hợp chặt giữa tự chỉnh đốn bên trong với quyền giám sát của dân. Nhiễu 'thay thế cơ quan hành chính' đẩy vai trò tổ dân phố vượt quá thẩm quyền.

**Câu 4 (`POLI202-CL75-Q4` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng cao | Bóc tách – phân biệt | `max/min` từ=1.08, ký tự=1.1):** Từ tình huống `(1)`–`(4)`, nếu phường chỉ lắp thêm camera nhưng giữ nguyên cơ chế xin – cho thì kết quả ra sao?
- A. Triệt tiêu hoàn toàn hành vi gây phiền hà ở cấp cơ sở *(13 từ)*
- B. Khó tạo chuyển biến bền vững do thiếu minh bạch thể chế *(12 từ)* ✅
- C. Thay thế được vai trò đạo đức công vụ của người cán bộ *(13 từ)*
- D. Tự động nâng cao uy tín cá nhân của người đứng đầu *(12 từ)*
- *Căn cứ:* `[1, 2, 3, 4]` — *Giải thích:* Công cụ kỹ thuật như camera không thay thế được chuẩn hóa danh mục hồ sơ, xóa đặc quyền và kiểm soát quyền lực công khai. Hai phương án đầu phóng đại vai trò công nghệ khi thiếu cả cải cách thể chế lẫn đạo đức cán bộ.

### POLI202-CL76 — Từ học tập sang thực hành nêu gương và chống né tránh theo Chỉ thị 07-CT/TW
- **Chương chính / liên kết:** `chuong4` / `chuong4, chuong6`
- **Loại ngữ liệu:** **Thực tiễn đương đại**
- **Nguồn:** Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) Chỉ thị số 07-CT/TW nhận định: ở một số nơi, việc học tập và làm theo Bác còn hình thức, thiếu chiều sâu; “biểu hiện né tránh, đùn đẩy trách nhiệm, thiếu bản lĩnh đổi mới, không dám làm, không dám chịu trách nhiệm vì lợi ích chung chậm được khắc phục”.

> (2) Trong giai đoạn phát triển mới, Bộ Chính trị yêu cầu chuyển mạnh sang thực hành thường xuyên, tự giác, thiết thực; “lấy sản phẩm, chất lượng, hiệu quả công việc và sự hài lòng của Nhân dân, doanh nghiệp làm thước đo kết quả học tập, thực hành theo Bác”.

> (3) Chỉ thị nhấn mạnh vai trò nêu gương gắn với đạo đức công vụ và phương pháp làm việc dân chủ, khoa học: “kịp thời thay thế cán bộ né tránh, đùn đẩy trách nhiệm, thiếu bản lĩnh đổi mới, không dám quyết, không dám làm, không dám chịu trách nhiệm vì lợi ích chung”.

**Ghi nhớ cốt lõi (`takeaway`):** Chỉ thị 07-CT/TW chuyển trọng tâm từ tuyên truyền hình thức sang thực hành thực chất, đo bằng hiệu quả phục vụ Nhân dân và xử lý dứt điểm bệnh né tránh, đùn đẩy trách nhiệm.

**Câu 1 (`POLI202-CL76-Q1` | `chuong4/dang-cong-san` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.25, ký tự=1.18):** Tiêu chí đánh giá mới mà Chỉ thị 07 xác lập ở câu `(2)` khắc phục trực tiếp căn bệnh nào nêu tại câu `(1)`?
- A. Bệnh nóng vội, chạy theo sáng kiến thiếu cơ sở *(10 từ)*
- B. Bệnh hình thức, thiếu kết quả thực chất *(8 từ)* ✅
- C. Bệnh chạy theo sự hài lòng của doanh nghiệp *(9 từ)*
- D. Bệnh thiếu đồng bộ văn bản chỉ đạo cấp trên *(10 từ)*
- *Căn cứ:* `[1, 2]` — *Giải thích:* Thước đo bằng 'sản phẩm, chất lượng, hiệu quả công việc và sự hài lòng của Nhân dân' trực tiếp khắc phục tình trạng học tập hình thức, thiếu chuyển biến thực chất ở câu `(1)`. Nhiễu 'nóng vội' ngược hẳn với biểu hiện 'né tránh, không dám làm'.

**Câu 2 (`POLI202-CL76-Q2` | `chuong4/dang-cong-san` | Vận dụng / Phân tích | Kết nối lịch sử – hiện tại | `max/min` từ=1.0, ký tự=1.07):** Yêu cầu 'kịp thời thay thế cán bộ né tránh' ở câu `(3)` kế thừa sát nhất nguyên tắc xây dựng Đảng nào?
- A. Khen tập thể để miễn trừ trách nhiệm cá nhân *(10 từ)*
- B. Giữ nguyên biên chế nhằm ưu tiên kinh nghiệm cũ *(10 từ)*
- C. Quyền hạn lãnh đạo đi kèm trách nhiệm cá nhân *(10 từ)* ✅
- D. Tăng phê bình cấp dưới, giảm giám sát cấp trên *(10 từ)*
- *Căn cứ:* `[3]` — *Giải thích:* Biện pháp thay thế cán bộ không dám quyết, không dám chịu trách nhiệm cụ thể hóa nguyên tắc 'tập thể lãnh đạo, cá nhân phụ trách' và sàng lọc đội ngũ trong tư tưởng Hồ Chí Minh. Hai phương án giữ biên chế hoặc miễn lỗi đều trái tinh thần siết kỷ luật.

**Câu 3 (`POLI202-CL76-Q3` | `chuong4/nha-nuoc-nhan-dan` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.08, ký tự=1.04):** Một cơ quan muốn cụ thể hóa câu `(2)`–`(3)` vào đánh giá quý cuối năm nên chọn cách làm nào?
- A. Chấm điểm chủ yếu qua số lượng bản cam kết đã ký *(12 từ)*
- B. Đo tỷ lệ hồ sơ giải quyết đúng hạn và khảo sát dân *(13 từ)* ✅
- C. Ưu tiên tổ chức hội thi kể chuyện Bác Hồ diện rộng *(12 từ)*
- D. Xếp loại đồng loạt mức tốt để giữ hòa khí nội bộ *(12 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Tỷ lệ hồ sơ đúng hạn và khảo sát mức hài lòng của người dân bám sát trực tiếp hai tiêu chí 'sản phẩm công việc' và 'sự hài lòng của Nhân dân'. Số bản cam kết hay hội thi dễ rơi trở lại bệnh hình thức bị phê phán ở câu `(1)`.

**Câu 4 (`POLI202-CL76-Q4` | `chuong4/dang-cong-san` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.08, ký tự=1.14):** Lập luận nào sau đây hiểu sai tinh thần 'dám nghĩ, dám làm, dám chịu trách nhiệm' trong Chỉ thị 07?
- A. Chủ động tháo gỡ điểm nghẽn trên cơ sở tôn trọng pháp luật *(13 từ)*
- B. Tự ý vượt quy định pháp luật miễn là báo cáo thành tích *(13 từ)* ✅
- C. Chấp nhận kiểm tra, giám sát chặt chẽ của Mặt trận và dân *(13 từ)*
- D. Dũng cảm nhận sai và khắc phục khi kết quả chưa đạt *(12 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Chỉ thị gắn bản lĩnh đổi mới với phương pháp khoa học, đạo đức công vụ và giám sát của Nhân dân; đánh đồng 'dám làm' với vượt rào tùy tiện để lấy thành tích là lệch chuẩn. Ba phương án còn lại đều đặt đổi mới trong khuôn khổ kỷ cương.

### POLI202-CL77 — Khoan hồng đại độ và phương châm 'cầu đồng tồn dị' trong đại đoàn kết
- **Chương chính / liên kết:** `chuong5` / `chuong5`
- **Loại ngữ liệu:** **Lịch sử – đời thường**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 97, 99 [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) Hồ Chí Minh căn dặn đồng bào: “Năm ngón tay cũng có ngón vắn ngón dài. Nhưng vắn dài đều hợp nhau lại nơi bàn tay. Trong mấy triệu người cũng có người thế này thế khác, nhưng thế này hay thế khác đều dòng dõi của tổ tiên ta. Vậy nên ta phải khoan hồng đại độ”.

> (2) Người tiếp tục nêu rõ: “Ta phải nhận rằng đã là con Lạc cháu Hồng thì ai cũng có ít hay nhiều lòng ái quốc. Đối với những đồng bào lạc lối lầm đường, ta phải lấy tinh thần ái quốc mà cảm hóa họ. Có như thế mới thành đại đoàn kết”.

> (3) Trong hoạt động Mặt trận, Người nhấn mạnh phương châm “cầu đồng tồn dị”, lấy cái chung để hạn chế cái riêng, đồng thời khẳng định: “Đoàn kết thực sự nghĩa là vừa đoàn kết, vừa đấu tranh, học những cái tốt của nhau, phê bình những cái sai của nhau và phê bình trên lập trường thân ái, vì nước, vì dân”.

**Ghi nhớ cốt lõi (`takeaway`):** Đại đoàn kết dựa trên lòng khoan dung và điểm chung yêu nước, nhưng không dung túng cái sai một chiều — đoàn kết thực sự luôn đi đôi với đấu tranh xây dựng trên lập trường thân ái.

**Câu 1 (`POLI202-CL77-Q1` | `chuong5/dai-doan-ket-dt` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.11, ký tự=1.17):** Hình ảnh 'năm ngón tay' ở câu `(1)` nhằm khẳng định nguyên tắc nào khi tập hợp lực lượng dân tộc?
- A. Chấp nhận khác biệt trong mẫu số dân tộc *(9 từ)* ✅
- B. Xóa bỏ khác biệt nhằm tạo đồng nhất cơ học *(10 từ)*
- C. Ưu tiên nhóm có cùng mức giác ngộ cao *(9 từ)*
- D. Dồn lực cho số đông, bỏ qua nhóm nhỏ *(9 từ)*
- *Căn cứ:* `[1]` — *Giải thích:* 'Vắn dài đều hợp nhau lại nơi bàn tay' nhấn mạnh sự thống nhất trong đa dạng của cộng đồng dân tộc. Nhiễu đầu dễ lừa người đọc vội nhưng trái hẳn ý thừa nhận 'có người thế này thế khác'.

**Câu 2 (`POLI202-CL77-Q2` | `chuong5/dai-doan-ket-dt` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.11, ký tự=1.12):** Ghép câu `(2)` với câu `(3)`, phương pháp ứng xử với người từng mắc sai lầm cần bảo đảm điều gì?
- A. Cảm hóa yêu nước gắn góp ý thân ái *(9 từ)* ✅
- B. Kỷ luật nặng ngay để răn đe cả tập thể *(10 từ)*
- C. Im lặng bỏ qua lỗi để tránh mất lòng *(9 từ)*
- D. Tách khỏi tổ chức đến khi tự sửa lỗi *(9 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Câu `(2)` yêu cầu 'lấy tinh thần ái quốc mà cảm hóa', còn câu `(3)` bổ sung phê bình cái sai 'trên lập trường thân ái, vì nước, vì dân'. Im lặng bỏ qua sai lầm là đoàn kết xuôi chiều, còn tách rời hay trừng phạt vội lại mất tính khoan dung.

**Câu 3 (`POLI202-CL77-Q3` | `chuong5/dai-doan-ket-dt` | Vận dụng / Phân tích | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.33, ký tự=1.3):** Một tập thể né tránh phê bình nhau vì sợ mất lòng sẽ rơi vào lệch chuẩn nào so với câu `(3)`?
- A. Cực đoan giáo điều khi đánh giá quan điểm của thành viên *(12 từ)*
- B. Đoàn kết hình thức, thiếu đấu tranh xây dựng *(9 từ)* ✅
- C. Vận dụng sáng tạo phương châm lấy cái chung hạn chế riêng *(12 từ)*
- D. Thực hành triệt để nguyên tắc hiệp thương trong tổ chức *(11 từ)*
- *Căn cứ:* `[3]` — *Giải thích:* Câu `(3)` định nghĩa đoàn kết thực sự phải 'vừa đoàn kết, vừa đấu tranh', phê bình cái sai để cùng tiến bộ. Né phê bình chỉ tạo vẻ hòa thuận giả tạo, dễ bị nhầm với phương châm 'cầu đồng tồn dị' nhưng thực chất đánh mất vế 'đấu tranh'.

**Câu 4 (`POLI202-CL77-Q4` | `chuong5/dai-doan-ket-dt` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.17, ký tự=1.11):** Điểm gặp gỡ sâu xa giữa 'cầu đồng tồn dị' và 'lòng ái quốc' trong toàn đoạn `(1)`–`(3)` là gì?
- A. Biến lợi ích nhóm nhỏ thành chuẩn mực chung của Mặt trận *(12 từ)*
- B. Giới hạn phạm vi đoàn kết trong cộng đồng sinh sống nội địa *(13 từ)*
- C. Đặt yêu cầu phê bình cao hơn hẳn mục tiêu tập hợp lực lượng *(14 từ)*
- D. Dùng điểm tương đồng cốt lõi để hóa giải bất đồng phụ *(12 từ)* ✅
- *Căn cứ:* `[1, 2, 3]` — *Giải thích:* Cả ba đoạn đều lấy điểm chung bền vững (dòng dõi tổ tiên, lòng ái quốc, mục đích vì nước vì dân) làm chất keo giữ khối thống nhất và xử lý các khác biệt bộ phận. Các nhiễu kia đều đảo ngược thứ tự ưu tiên hoặc thu hẹp sai phạm vi.

### POLI202-CL78 — Hóa giải mâu thuẫn nhóm cục bộ trong chiến dịch tình nguyện sinh viên
- **Chương chính / liên kết:** `chuong5` / `chuong5, chuong6`
- **Loại ngữ liệu:** **Tình huống giả định**
- **Nguồn:** Tình huống giả định (vận dụng Chương V Giáo trình Tư tưởng Hồ Chí Minh)
- **Cờ kiểm chứng nguyên văn:** ✅ Không (tình huống giả định, không đóng ngoặc kép trích dẫn)

**Ngữ liệu:**

> **Tình huống:**

> (1) Trong chiến dịch Mùa hè xanh của trường đại học, đội hình liên khoa gồm sinh viên thành thị và sinh viên vùng cao tranh luận gay gắt về cách phân bổ ngân sách giữa xây tủ sách số và sửa đường vào điểm trường. (2) Một nhóm đề nghị biểu quyết nhanh theo đa số để chốt ngay phương án tủ sách số vì có nhiều thành viên hơn; nhóm còn lại cảm thấy bị áp đặt và định rút khỏi ban hậu cần. (3) Thấy căng thẳng leo thang, một bạn trong ban điều hành đề nghị giữ kín bất đồng, tự chia đội làm hai dự án rời rạc cho 'đỡ va chạm'. (4) Đội trưởng lại đề xuất tạm hoãn chốt ngân sách, tổ chức buổi họp lắng nghe căn cứ thực tế từ cả hai phía rồi kết hợp làm tủ sách quy mô gọn cùng hạng mục sửa đoạn đường xung yếu.

**Ghi nhớ cốt lõi (`takeaway`):** Hiệp thương dân chủ không phải là biểu quyết áp đặt theo đa số hay chia tách đội hình để né mâu thuẫn, mà là đối thoại trên mục tiêu chung nhằm dung hòa lợi ích chính đáng.

**Câu 1 (`POLI202-CL78-Q1` | `chuong5/dai-doan-ket-dt` | Thông hiểu | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.11, ký tự=1.1):** Đề nghị biểu quyết nhanh theo đa số ở câu `(2)` làm suy yếu nguyên tắc nào trong xây dựng khối đoàn kết?
- A. Hiệp thương dân chủ và tôn trọng thiểu số *(9 từ)* ✅
- B. Tập trung quyền quyết định cho ban hậu cần *(9 từ)*
- C. Bảo mật tài chính nội bộ trong công tác Đoàn *(10 từ)*
- D. Tự chủ ngân sách riêng của từng liên chi khoa *(10 từ)*
- *Căn cứ:* `[2]` — *Giải thích:* Áp đặt bằng số đông khiến nhóm thiểu số cảm thấy bị gạt ra ngoài, trái nguyên tắc hiệp thương dân chủ của Mặt trận. Phương án tập trung quyền cho ban hậu cần đánh tráo vai trò điều phối thành đặc quyền quyết định.

**Câu 2 (`POLI202-CL78-Q2` | `chuong5/dai-doan-ket-dt` | Vận dụng / Phân tích | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.11, ký tự=1.15):** Hệ quả lớn nhất nếu làm theo đề xuất chia hai dự án rời rạc ở câu `(3)` là gì?
- A. Tăng tính sáng tạo độc lập của từng nhóm nhỏ *(10 từ)*
- B. Tiết kiệm thời gian điều phối của ban chỉ huy *(10 từ)*
- C. Đáp ứng tinh thần cầu đồng tồn dị thực tế *(10 từ)*
- D. Làm phân rã nguồn lực và mục tiêu chung *(9 từ)* ✅
- *Căn cứ:* `[3]` — *Giải thích:* Chia tách để 'đỡ va chạm' là né tránh đối thoại và làm phân tán sức mạnh chung, đi ngược mục tiêu thống nhất. Phương án nhắc 'cầu đồng tồn dị' là bẫy khái niệm tinh vi vì phương châm đó tìm điểm chung chứ không cắt đôi tổ chức.

**Câu 3 (`POLI202-CL78-Q3` | `chuong5/dai-doan-ket-dt` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.0, ký tự=1.07):** Điểm cốt lõi giúp cách xử lý của đội trưởng ở câu `(4)` tạo được sự đồng thuận thực chất là gì?
- A. Chốt theo bên đông người để tránh va chạm *(9 từ)*
- B. Dung hòa lợi ích dựa trên mục tiêu chung *(9 từ)* ✅
- C. Trung lập hình thức để né tránh trách nhiệm *(9 từ)*
- D. Nhờ nhà trường áp đặt thay cho sinh viên *(9 từ)*
- *Căn cứ:* `[4]` — *Giải thích:* Đội trưởng lắng nghe căn cứ thực tế và phối hợp cả hai hạng mục hướng tới người dân điểm trường, tức lấy lợi ích chung làm điểm tựa thống nhất. Các phương án kia đều không giải quyết gốc rễ bất đồng hoặc đánh mất vai trò chủ động.

**Câu 4 (`POLI202-CL78-Q4` | `chuong5/dai-doan-ket-dt` | Vận dụng cao | Kết nối lịch sử – hiện tại | `max/min` từ=1.08, ký tự=1.05):** Bài học từ toàn tình huống `(1)`–`(4)` phản ánh sát nhất điều kiện nào để giữ vững đoàn kết?
- A. Xây dựng quy định phạt nghiêm thành viên nêu ý kiến trái chiều *(13 từ)*
- B. Giữ lợi ích chung làm gốc nhưng bỏ qua tranh luận chuyên môn *(13 từ)*
- C. Lắng nghe lợi ích hợp lý gắn với đối thoại trên mục tiêu chung *(14 từ)* ✅
- D. Luân phiên chấp thuận từng nhóm theo thứ tự đăng ký đề xuất *(13 từ)*
- *Căn cứ:* `[1, 2, 3, 4]` — *Giải thích:* Tình huống cho thấy đoàn kết bền vững đòi hỏi vừa bảo vệ mục tiêu cộng đồng vừa đối thoại tôn trọng góc nhìn khác nhau. Hai nhiễu 'bỏ qua tranh luận' và 'luân phiên chấp thuận' nghe hòa nhã nhưng mang tính cơ học, thiếu chiều sâu thực tiễn.

### POLI202-CL79 — Từ 'cái chiêng – cái tiếng' đến bài toán nội lực trong hợp tác quốc tế
- **Chương chính / liên kết:** `chuong5` / `chuong5, chuong3`
- **Loại ngữ liệu:** **Cặp ngữ liệu đối chiếu**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 107 kết hợp tình huống hội nhập [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR ĐOẠN 1]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> **Đoạn 1 (Tư tưởng Hồ Chí Minh):**

> (1) “Để đoàn kết tốt phải có nội lực tốt. Nội lực là nhân tố quyết định, còn nguồn lực ngoại sinh chỉ có thể phát huy tác dụng thông qua nguồn lực nội sinh.” Trong kháng chiến chống Pháp, Người chỉ rõ: “Một dân tộc không tự lực cánh sinh mà cứ ngồi chờ dân tộc khác giúp đỡ thì không xứng đáng được độc lập”.

> (2) Trong quan hệ quốc tế, Hồ Chí Minh nhấn mạnh: “Thực lực mạnh, ngoại giao sẽ thắng lợi. Thực lực là cái chiêng mà ngoại giao là cái tiếng. Chiêng có to tiếng mới lớn”.

> **Đoạn 2 (Thực tiễn hội nhập):**

> (3) Một liên minh doanh nghiệp công nghệ trong nước tham gia chuỗi cung ứng toàn cầu với hai lựa chọn: hoặc chỉ gia công theo thiết kế nước ngoài để hưởng vốn nhanh, hoặc đầu tư nghiên cứu lõi song song hợp tác chuyển giao công nghệ bình đẳng với đối tác quốc tế.

**Ghi nhớ cốt lõi (`takeaway`):** Kết hợp sức mạnh dân tộc với sức mạnh thời đại đòi hỏi đặt nội lực tự chủ làm nhân tố quyết định; ngoại giao và hợp tác quốc tế chỉ bền vững khi có thực lực tương xứng.

**Câu 1 (`POLI202-CL79-Q1` | `chuong5/doan-ket-quoc-te` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.4, ký tự=1.34):** Ẩn dụ “chiêng có to tiếng mới lớn” ở câu `(2)` biểu đạt mối quan hệ nào?
- A. Mở rộng liên minh quốc tế phải đi trước củng cố nội lực *(13 từ)*
- B. Đối ngoại khéo léo có thể thay thế hoàn toàn năng lực bên trong *(14 từ)*
- C. Viện trợ bên ngoài là gốc rễ tạo nên thế mạnh ngoại giao *(13 từ)*
- D. Thực lực nội tại quyết định tiếng nói đối ngoại *(10 từ)* ✅
- *Căn cứ:* `[2]` — *Giải thích:* Trong cặp ẩn dụ của Hồ Chí Minh, 'chiêng' là thực lực bên trong còn 'tiếng' là ngoại giao, nên tiếng nói quốc tế chỉ vang xa khi nội lực vững mạnh. Ba phương án nhiễu đều đảo ngược quan hệ nhân quả giữa nội sinh và ngoại sinh.

**Câu 2 (`POLI202-CL79-Q2` | `chuong5/doan-ket-quoc-te` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.08, ký tự=1.05):** So chiếu câu `(1)` với câu `(3)`, phương án gia công thuần túy bộc lộ rủi ro lý luận nào?
- A. Vi phạm nguyên tắc đa phương hóa quan hệ đối ngoại hiện đại *(13 từ)*
- B. Đánh mất cơ hội tiếp cận nguồn vốn ngắn hạn từ bên ngoài *(13 từ)*
- C. Lệ thuộc ngoại sinh mà thiếu năng lực nội sinh tiếp nhận *(12 từ)* ✅
- D. Đẩy chi phí nghiên cứu lõi tăng quá khả năng doanh nghiệp *(12 từ)*
- *Căn cứ:* `[1, 3]` — *Giải thích:* Câu `(1)` chỉ rõ nguồn lực bên ngoài chỉ phát huy qua nội lực; chỉ gia công mà bỏ nghiên cứu lõi khiến doanh nghiệp lệ thuộc, khó làm chủ công nghệ chuyển giao. Rủi ro về chi phí nghiên cứu thuộc bài toán kinh doanh ngắn hạn, không phải rủi ro nền tảng tư tưởng.

**Câu 3 (`POLI202-CL79-Q3` | `chuong5/doan-ket-quoc-te` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.11, ký tự=1.17):** Phương án thứ hai ở câu `(3)` thể hiện đúng nhất nguyên tắc đoàn kết quốc tế nào của Hồ Chí Minh?
- A. Đóng cửa tự cấp để giữ công nghệ nội *(9 từ)*
- B. Ưu tiên lợi ích đối tác hơn quyền lợi mình *(10 từ)*
- C. Mua trọn gói công nghệ thay vì nghiên cứu *(9 từ)*
- D. Tự chủ gắn hợp tác bình đẳng, cùng lợi *(9 từ)* ✅
- *Căn cứ:* `[1, 3]` — *Giải thích:* Vừa đầu tư nghiên cứu lõi vừa hợp tác chuyển giao bình đẳng kết hợp chuẩn xác tinh thần 'tự lực cánh sinh' với tranh thủ nguồn lực thời đại. Phương án 'đóng cửa' sa vào biệt lập, còn 'mua trọn gói' vẫn thiếu tính tự chủ.

**Câu 4 (`POLI202-CL79-Q4` | `chuong5/doan-ket-quoc-te` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.08, ký tự=1.13):** Nhận định nào sau đây đánh giá đúng nhất sự tương đồng giữa hai bối cảnh lịch sử ở câu `(1)`–`(3)`?
- A. Chủ động nội lực giúp biến hợp tác quốc tế thành sức mạnh thực *(14 từ)* ✅
- B. Thời bình không còn cần tự cường vì đã có hợp tác tự do *(14 từ)*
- C. Hội nhập sâu đòi hỏi thu hẹp bản sắc để đồng hóa chuẩn ngoại *(14 từ)*
- D. Ngoại lực càng lớn càng giảm vai trò quyết định của nội lực *(13 từ)*
- *Căn cứ:* `[1, 2, 3]` — *Giải thích:* Dù từ kháng chiến bảo vệ độc lập chuyển sang chuỗi cung ứng công nghệ, quy luật không đổi: nội lực là bệ đỡ chuyển hóa ngoại lực thành thắng lợi. Ba phương án sai đều rơi vào ảo tưởng phụ thuộc ngoại lực hoặc đánh mất tự chủ.

### POLI202-CL80 — Kế thừa tư tưởng đoàn kết quốc tế qua các kỳ Đại hội từ VII đến XIV
- **Chương chính / liên kết:** `chuong5` / `chuong5, chuong3`
- **Loại ngữ liệu:** **Thực tiễn đương đại**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 109, 111 [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) Qua 40 năm đổi mới, tư tưởng đoàn kết quốc tế của Hồ Chí Minh được Đảng vận dụng sáng tạo từ tuyên bố “muốn là bạn” (Đại hội VII), “sẵn sàng là bạn” (Đại hội VIII), “là bạn và đối tác tin cậy” (Đại hội IX) đến khẳng định quan hệ đối ngoại, hội nhập quốc tế ngày càng sâu rộng, hiệu quả.

> (2) Để nâng cao hiệu quả hợp tác, Đảng và Nhà nước chủ trương phát huy mạnh mẽ sức mạnh dân tộc — sức mạnh của chủ nghĩa yêu nước, quyền làm chủ và đại đoàn kết toàn dân — trên cơ sở đó tranh thủ sự đồng tình, ủng hộ rộng rãi của lực lượng bên ngoài.

> (3) Đại hội XIV nhấn mạnh: “Phát huy sức mạnh, bản lĩnh, trí tuệ của con người Việt Nam, khối đại đoàn kết toàn dân tộc và thế trận lòng dân; kết hợp sức mạnh dân tộc với sức mạnh thời đại; chủ động, kiên quyết, kiên trì đấu tranh bảo vệ vững chắc độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ quốc gia; bảo vệ Tổ quốc từ sớm, từ xa”.

**Ghi nhớ cốt lõi (`takeaway`):** Đường lối đối ngoại qua các kỳ Đại hội cho thấy bước phát triển chủ động từ mở cửa bước đầu sang hội nhập sâu rộng, kiên định đặt lợi ích quốc gia – dân tộc và thế trận lòng dân làm nền tảng.

**Câu 1 (`POLI202-CL80-Q1` | `chuong5/doan-ket-quoc-te` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.17, ký tự=1.15):** Chuỗi mốc từ Đại hội VII đến Đại hội IX ở câu `(1)` thể hiện sự chuyển biến nào trong tư duy đối ngoại?
- A. Từ thận trọng kết bạn sang đối tác tin cậy, hội nhập sâu rộng *(14 từ)* ✅
- B. Từ liên minh quân sự khép kín sang cô lập khỏi khu vực *(13 từ)*
- C. Từ coi trọng nội lực sang dựa hẳn vào viện trợ quốc tế *(13 từ)*
- D. Từ hợp tác đa phương sang thu hẹp quan hệ song phương *(12 từ)*
- *Căn cứ:* `[1]` — *Giải thích:* Lộ trình 'muốn là bạn' → 'sẵn sàng là bạn' → 'là bạn và đối tác tin cậy' phản ánh sự tăng dần về độ chủ động, tin cậy và chiều sâu hội nhập. Các phương án còn lại đều đảo ngược thực tiễn đường lối đối ngoại thời kỳ đổi mới.

**Câu 2 (`POLI202-CL80-Q2` | `chuong5/dai-doan-ket-dt` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.44, ký tự=1.37):** Cụm từ 'thế trận lòng dân' gắn với 'sức mạnh thời đại' ở câu `(3)` nhấn mạnh điều gì?
- A. Đồng thuận trong nước làm điểm tựa bảo vệ *(9 từ)* ✅
- B. Chuyển trọng tâm phòng thủ ra hoàn toàn ngoài biên giới *(11 từ)*
- C. Dùng áp lực dư luận quốc tế thay thế công tác dân vận *(13 từ)*
- D. Tách riêng nhiệm vụ quốc phòng khỏi đại đoàn kết dân tộc *(12 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Đoạn `(2)`–`(3)` kết nối nội lực đại đoàn kết ('thế trận lòng dân') với nguồn lực bên ngoài để bảo vệ Tổ quốc 'từ sớm, từ xa'. Nhiễu 'phòng thủ hoàn toàn ngoài biên giới' cắt xén sai nghĩa chủ động phòng ngừa chiến lược.

**Câu 3 (`POLI202-CL80-Q3` | `chuong5/doan-ket-quoc-te` | Vận dụng / Phân tích | Kết nối lịch sử – hiện tại | `max/min` từ=1.25, ký tự=1.24):** Chủ trương nêu ở câu `(1)`–`(3)` kế thừa trực tiếp quan điểm nào của Hồ Chí Minh về quan hệ Việt Nam – thế giới?
- A. Cách mạng chỉ liên kết với nước láng giềng *(9 từ)*
- B. Lợi ích dân tộc gắn hòa bình chung *(8 từ)* ✅
- C. Chờ thế giới ổn định mới mở rộng giao lưu *(10 từ)*
- D. Tách riêng lợi ích kinh tế khỏi chủ quyền *(9 từ)*
- *Căn cứ:* `[1, 2, 3]` — *Giải thích:* Hồ Chí Minh chủ trương 'làm bạn với tất cả mọi nước dân chủ', coi cách mạng Việt Nam là bộ phận của trào lưu tiến bộ, đồng thời giữ vững chủ quyền. Nhiễu tách kinh tế khỏi chủ quyền đi ngược nguyên tắc độc lập, toàn vẹn lãnh thổ ở câu `(3)`.

**Câu 4 (`POLI202-CL80-Q4` | `chuong5/doan-ket-quoc-te` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.08, ký tự=1.05):** Cách hiểu nào sau đây mâu thuẫn với phương châm 'chủ động, kiên quyết, kiên trì' ở câu `(3)`?
- A. Nhân nhượng vô nguyên tắc về lãnh thổ để đổi lấy hòa dịu *(13 từ)* ✅
- B. Giữ vững nguyên tắc chủ quyền nhưng linh hoạt về sách lược *(12 từ)*
- C. Kết hợp đối thoại hòa bình với sẵn sàng tự vệ chính đáng *(13 từ)*
- D. Tăng cường đoàn kết toàn dân làm nền tảng cho đối ngoại *(12 từ)*
- *Căn cứ:* `[3]` — *Giải thích:* 'Kiên quyết' bảo vệ độc lập, chủ quyền loại trừ mọi sự nhân nhượng vô nguyên tắc về lãnh thổ. Ba phương án kia đều thể hiện đúng biện chứng giữa cứng rắn về nguyên tắc và mềm dẻo, kiên trì về phương thức ngoại giao.

### POLI202-CL81 — Độc lập gắn với hạnh phúc của dân và tính tự chủ của cách mạng thuộc địa
- **Chương chính / liên kết:** `chuong3` / `chuong3, chuong2`
- **Loại ngữ liệu:** **Cặp ngữ liệu đối chiếu**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 44, 50 [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> **Đoạn 1 (Mục tiêu độc lập dân tộc):**

> (1) Ngay sau Cách mạng Tháng Tám 1945, Hồ Chí Minh khẳng định: “Nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì”. Người nêu yêu cầu cấp bách: “1. Làm cho dân có ăn. 2. Làm cho dân có mặc. 3. Làm cho dân có chỗ ở. 4. Làm cho dân có học hành”.

> **Đoạn 2 (Con đường giải phóng thuộc địa):**

> (2) Trong Tuyên ngôn của Hội Liên hiệp thuộc địa, vận dụng công thức của C. Mác, Người viết: “Hỡi anh em ở các thuộc địa!... Anh em phải làm thế nào để được giải phóng? Vận dụng công thức của Các Mác, chúng tôi xin nói với anh em rằng, công cuộc giải phóng anh em chỉ có thể thực hiện được bằng sự nỗ lực của bản thân anh em”.

> (3) Thực tiễn thắng lợi năm 1945 ở Việt Nam khi cách mạng vô sản ở chính quốc chưa nổ ra càng minh chứng sức sáng tạo của luận điểm này.

**Ghi nhớ cốt lõi (`takeaway`):** Hồ Chí Minh định nghĩa độc lập bằng đời sống tự do, ấm no thực tế của nhân dân và khẳng định tính chủ động, khả năng tự giải phóng của các dân tộc thuộc địa.

**Câu 1 (`POLI202-CL81-Q1` | `chuong3/doc-lap-dan-toc` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.08, ký tự=1.08):** Bốn nhiệm vụ 'có ăn, có mặc, có chỗ ở, có học hành' ở câu `(1)` nhằm làm rõ tiêu chí nào?
- A. Độc lập chủ yếu dừng ở nghi lễ tuyên bố trước quốc tế *(13 từ)*
- B. Độc lập phải hiện thực hóa bằng quyền sống, phúc lợi dân *(12 từ)* ✅
- C. Nhiệm vụ giáo dục phải trì hoãn đến khi hết đói hoàn toàn *(13 từ)*
- D. Đời sống nhân dân tách rời mục tiêu giữ vững chủ quyền *(12 từ)*
- *Căn cứ:* `[1]` — *Giải thích:* Đoạn `(1)` gắn chặt độc lập dân tộc với tự do và hạnh phúc cụ thể hàng ngày của người dân (ăn, mặc, ở, học). Ba phương án còn lại đều thu hẹp sai bản chất hoặc tách rời phúc lợi khỏi độc lập.

**Câu 2 (`POLI202-CL81-Q2` | `chuong3/cm-giai-phong-dt` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.08, ký tự=1.15):** Lời kêu gọi ở câu `(2)` thể hiện bước phát triển sáng tạo nào so với quan điểm phụ thuộc chính quốc?
- A. Gạt bỏ vai trò liên minh giữa công nhân hai bờ thuộc địa *(13 từ)*
- B. Xem phong trào thuộc địa là lực lượng dự bị chờ lệnh ngoài *(13 từ)*
- C. Khẳng định cách mạng thuộc địa tự giải phóng trước chính quốc *(12 từ)* ✅
- D. Phủ nhận giá trị lý luận giải phóng của chủ nghĩa Mác *(12 từ)*
- *Căn cứ:* `[2, 3]` — *Giải thích:* Câu `(2)` vận dụng sáng tạo công thức của C. Mác để đặt chủ thể tự giải phóng vào chính các dân tộc thuộc địa, bác bỏ cách hiểu thụ động chờ chính quốc. Nhiễu 'phủ nhận chủ nghĩa Mác' sai hẳn vì Hồ Chí Minh trực tiếp kế thừa công thức của Mác.

**Câu 3 (`POLI202-CL81-Q3` | `chuong3/doc-lap-dan-toc` | Vận dụng / Phân tích | Kết nối lịch sử – hiện tại | `max/min` từ=1.12, ký tự=1.14):** Đặt câu `(1)` và câu `(2)` cạnh nhau, trục tư tưởng xuyên suốt kết nối hai đoạn là gì?
- A. Độc lập gắn riêng với thời chống thực dân *(9 từ)*
- B. Giải phóng dân tộc chờ giới trí thức Pháp *(9 từ)*
- C. Nhân dân vừa giành vừa hưởng độc lập *(8 từ)* ✅
- D. Kinh tế đứng tách khỏi tự do chính trị *(9 từ)*
- *Căn cứ:* `[1, 2]` — *Giải thích:* Đoạn `(2)` chỉ ra nhân dân tự lực giành độc lập bằng nỗ lực bản thân, còn đoạn `(1)` khẳng định thành quả độc lập phải quay về phục vụ hạnh phúc nhân dân. Ba phương án sai đều cắt đứt vòng liên kết chủ thể – thụ hưởng.

**Câu 4 (`POLI202-CL81-Q4` | `chuong3/cm-giai-phong-dt` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.25, ký tự=1.09):** Suy luận nào sau đây từ sự kiện năm 1945 ở câu `(3)` là KHÔNG chính xác?
- A. Cách mạng thuộc địa có thể thắng lợi chủ động và sáng tạo *(13 từ)*
- B. Thắng lợi thuộc địa góp phần tác động ngược lại chính quốc *(12 từ)*
- C. Lý luận cách mạng cần kiểm chứng bằng thực tiễn lịch sử cụ thể *(14 từ)*
- D. Độc lập dân tộc ở Việt Nam không cần gắn với cách mạng vô sản *(15 từ)* ✅
- *Căn cứ:* `[2, 3]` — *Giải thích:* Tính chủ động của cách mạng thuộc địa không có nghĩa tách rời quỹ đạo cách mạng vô sản — ngược lại câu `(2)` trực tiếp vận dụng luận điểm Mác. Các phương án còn lại đều phản ánh đúng ý nghĩa kiểm chứng thực tiễn của thắng lợi 1945.

### POLI202-CL82 — Tranh luận seminar về bạo lực cách mạng và tinh thần nhân đạo hòa bình
- **Chương chính / liên kết:** `chuong3` / `chuong3, chuong5`
- **Loại ngữ liệu:** **Tình huống giả định**
- **Nguồn:** Tình huống giả định (bám sát 5 luận điểm cách mạng giải phóng dân tộc, Chương III)
- **Cờ kiểm chứng nguyên văn:** ✅ Không (tình huống giả định, không đóng ngoặc kép trích dẫn)

**Ngữ liệu:**

> **Tình huống:**

> (1) Trong buổi thảo luận môn Tư tưởng Hồ Chí Minh, sinh viên Minh cho rằng nếu Hồ Chí Minh yêu hòa bình và nhân đạo thì việc chủ trương dùng bạo lực cách mạng là 'tự mâu thuẫn về mặt đạo lý'. (2) Sinh viên Lan phản biện rằng bạo lực cách mạng chỉ đồng nghĩa với đấu tranh vũ trang, còn đấu tranh chính trị quần chúng không thuộc phạm trù đó. (3) Sinh viên Huy lại nhận định chỉ cần riêng giai cấp công nhân đứng lên khởi nghĩa là đủ, không cần liên minh rộng rãi các tầng lớp khác vì dễ pha tạp lập trường. (4) Giảng viên yêu cầu cả lớp soi lại bản chất tự vệ chính đáng, tính toàn dân và sự kết hợp hai lực lượng trong đường lối giải phóng dân tộc.

**Ghi nhớ cốt lõi (`takeaway`):** Bạo lực cách mạng trong tư tưởng Hồ Chí Minh là bạo lực của quần chúng — kết hợp lực lượng chính trị với vũ trang — nhằm chống lại bạo lực phản cách mạng và giành lại hòa bình chân chính.

**Câu 1 (`POLI202-CL82-Q1` | `chuong3/cm-giai-phong-dt` | Thông hiểu | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.08, ký tự=1.11):** Lập luận của Minh ở câu `(1)` mắc sai lầm khái niệm nào về bạo lực cách mạng?
- A. Coi nhẹ ảnh hưởng của cách mạng thế giới đến Việt Nam *(12 từ)*
- B. Tách rời vai trò lãnh đạo của Đảng khỏi khởi nghĩa vũ trang *(13 từ)*
- C. Nhầm lẫn mục tiêu độc lập dân tộc với cải cách hành chính *(13 từ)*
- D. Đánh đồng bạo lực tự vệ chính đáng với bạo lực xâm lược *(13 từ)* ✅
- *Căn cứ:* `[1, 4]` — *Giải thích:* Minh đồng nhất mọi hình thức bạo lực là phi nhân đạo mà bỏ qua tính tự vệ chính đáng: dùng bạo lực cách mạng để đánh bại bạo lực phản cách mạng thực dân mới mở đường cho hòa bình thật sự. Ba phương án kia không đúng lỗi suy luận ở câu `(1)`.

**Câu 2 (`POLI202-CL82-Q2` | `chuong3/cm-giai-phong-dt` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.0, ký tự=1.09):** Điểm lệch chuẩn trong phản biện của Lan ở câu `(2)` là gì?
- A. Coi nhẹ đấu tranh vũ trang trong giai đoạn tổng khởi nghĩa *(12 từ)*
- B. Khẳng định đấu tranh ngoại giao thay thế đấu tranh vũ trang *(12 từ)*
- C. Thu hẹp bạo lực cách mạng, tách khỏi đấu tranh chính trị *(12 từ)* ✅
- D. Nhầm lẫn giữa khởi nghĩa đô thị và chiến tranh du kích *(12 từ)*
- *Căn cứ:* `[2, 4]` — *Giải thích:* Theo Hồ Chí Minh, bạo lực cách mạng là bạo lực của quần chúng, kết hợp chặt lực lượng chính trị với lực lượng vũ trang (đấu tranh chính trị gắn đấu tranh vũ trang). Lan đã cắt xén sai khi gạt đấu tranh chính trị ra ngoài khái niệm này.

**Câu 3 (`POLI202-CL82-Q3` | `chuong3/cm-giai-phong-dt` | Vận dụng / Phân tích | Chẩn đoán nguyên nhân / hệ quả | `max/min` từ=1.08, ký tự=1.07):** Nhận định của Huy ở câu `(3)` đi ngược trực tiếp luận điểm nào về lực lượng cách mạng giải phóng dân tộc?
- A. Phải đặt nhiệm vụ giải phóng giai cấp trước giải phóng dân tộc *(13 từ)*
- B. Trí thức và tiểu tư sản không có khả năng tham gia cách mạng *(14 từ)*
- C. Cách mạng là sự nghiệp toàn dân trên nền liên minh công – nông *(14 từ)* ✅
- D. Cần dựa hoàn toàn vào nông dân để bỏ qua vai trò công nhân *(14 từ)*
- *Căn cứ:* `[3, 4]` — *Giải thích:* Hồ Chí Minh xác định lực lượng cách mạng giải phóng dân tộc bao gồm toàn dân tộc, lấy liên minh công – nông làm gốc (dân tộc không chỉ riêng một giai cấp). Nhiễu 'nông dân bỏ qua công nhân' sai ngược chiều với quan điểm của Huy.

**Câu 4 (`POLI202-CL82-Q4` | `chuong3/doc-lap-dan-toc` | Vận dụng cao | Lựa chọn hành động chuẩn | `max/min` từ=1.0, ký tự=1.08):** Kết luận tổng hợp nào chuẩn xác nhất giúp giải đáp đồng thời cả ba ý kiến `(1)`–`(3)`?
- A. Thu hẹp lực lượng để giữ tính thuần nhất *(9 từ)*
- B. Dùng vũ trang cả khi địch đã rút quân *(9 từ)*
- C. Đàm phán bất chấp độc lập không được giữ *(9 từ)*
- D. Bạo lực toàn dân hướng tới hòa bình thật *(9 từ)* ✅
- *Căn cứ:* `[1, 2, 3, 4]` — *Giải thích:* Một mệnh đề duy nhất hóa giải cả Minh (mục đích hòa bình thật), Lan (kết hợp chính trị – vũ trang) và Huy (tính toàn dân). Ba nhiễu kia đều tái phạm một trong các sai lầm tách rời, thu hẹp hoặc đánh mất mục tiêu độc lập.

### POLI202-CL83 — Phương pháp tiếp thu tinh hoa văn hóa nhân loại trước trào lưu mạng và AI
- **Chương chính / liên kết:** `chuong6` / `chuong6, chuong2, chuong1`
- **Loại ngữ liệu:** **Cặp ngữ liệu đối chiếu**
- **Nguồn:** Giáo trình Tư tưởng Hồ Chí Minh (2026), tr. 24 kết hợp tình huống thời đại số [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR ĐOẠN 1]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> **Đoạn 1 (Tư tưởng Hồ Chí Minh):**

> (1) “Học thuyết Khổng Tử có ưu điểm là sự tu dưỡng đạo đức cá nhân. Tôn giáo Giêsu có ưu điểm là lòng nhân ái cao cả. Chủ nghĩa Mác có ưu điểm là phương pháp làm việc biện chứng. Chủ nghĩa Tôn Dật Tiên có ưu điểm là chính sách của nó phù hợp với điều kiện nước ta.”

> (2) Người kết luận: họ đều muốn “mưu hạnh phúc cho loài người, mưu phúc lợi cho xã hội”.

> **Đoạn 2 (Thực tiễn sinh viên thời đại số):**

> (3) Trên mạng xã hội, hai sinh viên tranh luận về cách dùng công cụ AI và trào lưu ngoại nhập: bạn An chọn chối bỏ hoàn toàn để 'giữ bản sắc thuần khiết'; bạn Bình chọn sao chép nguyên xi nội dung AI sinh ra cho nhanh mà không kiểm chứng nguồn hay suy xét đạo đức học thuật.

**Ghi nhớ cốt lõi (`takeaway`):** Hồ Chí Minh làm giàu trí tuệ bằng thái độ mở nhưng có chọn lọc, lấy phương pháp biện chứng Mác – Lênin và mục tiêu hạnh phúc con người làm bộ lọc chuẩn mực.

**Câu 1 (`POLI202-CL83-Q1` | `chuong2/co-so-li-luan` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.12, ký tự=1.17):** Thái độ của Hồ Chí Minh trước các học thuyết Đông – Tây ở câu `(1)`–`(2)` thể hiện nguyên tắc nào?
- A. Gộp cơ học mọi giáo lý vào một khung *(9 từ)*
- B. Xóa khác biệt lịch sử giữa các học thuyết *(9 từ)*
- C. Bỏ giá trị truyền thống để theo cái mới *(9 từ)*
- D. Chọn lọc ưu điểm vì hạnh phúc chung *(8 từ)* ✅
- *Căn cứ:* `[1, 2]` — *Giải thích:* Hồ Chí Minh gạn lọc đúng 'ưu điểm' riêng của từng học thuyết trên điểm gặp gỡ chung 'mưu hạnh phúc cho loài người'. Nhiễu 'tổng hợp cơ học' nghe gần nhất nhưng sai vì Người chọn lọc có phê phán chứ không pha trộn nguyên xi.

**Câu 2 (`POLI202-CL83-Q2` | `chuong6/van-hoa` | Vận dụng / Phân tích | Bóc tách – phân biệt | `max/min` từ=1.18, ký tự=1.12):** Đối chiếu câu `(1)` với câu `(3)`, cách làm của An và Bình lần lượt rơi vào hai cực sai lệch nào?
- A. An tiếp thu biện chứng, còn Bình thận trọng quá mức *(11 từ)*
- B. An bảo thủ khép kín, còn Bình sao chép thiếu chọn lọc *(12 từ)* ✅
- C. An chạy theo ngoại nhập, còn Bình bảo thủ từ chối mới *(12 từ)*
- D. An trung thành lý luận, còn Bình đề cao đạo đức học thuật *(13 từ)*
- *Căn cứ:* `[1, 3]` — *Giải thích:* Chối bỏ hoàn toàn AI/trào lưu mới là bảo thủ khép kín, còn sao chép không kiểm chứng là tiếp thu thụ động, trái cả hai mặt 'mở rộng tiếp thu' và 'giữ bản sắc, đạo đức'. Ba phương án kia đảo ngược hoặc tô hồng sai hành vi.

**Câu 3 (`POLI202-CL83-Q3` | `chuong1/doi-tuong-pp-y-nghia` | Vận dụng / Phân tích | Kết nối lịch sử – hiện tại | `max/min` từ=1.17, ký tự=1.05):** Ưu điểm 'phương pháp làm việc biện chứng' của chủ nghĩa Mác ở câu `(1)` gợi ý cách dùng AI nào cho sinh viên?
- A. Phân tích phản biện, kiểm chứng nguồn và gắn với thực tiễn *(12 từ)* ✅
- B. Tin tưởng mặc định mọi đáp án vì máy tính luôn chính xác *(13 từ)*
- C. Loại bỏ công cụ số để quay lại chép tay toàn bộ tài liệu *(14 từ)*
- D. Ưu tiên tốc độ hoàn thành bài hơn tính trung thực trích dẫn *(13 từ)*
- *Căn cứ:* `[1, 3]` — *Giải thích:* Phương pháp biện chứng đòi hỏi xem xét khách quan, đa chiều và kiểm nghiệm thực tiễn — ứng trực tiếp vào tư duy phản biện, kiểm chứng nguồn khi dùng AI. Ba nhiễu kia đều rơi vào thụ động hoặc né tránh.

**Câu 4 (`POLI202-CL83-Q4` | `chuong6/dao-duc` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.0, ký tự=1.21):** Khi ứng dụng AI, tiêu chuẩn đạo đức nào kết nối đúng tinh thần câu `(1)`–`(2)` với học tập trung thực?
- A. Chạy theo điểm số bất chấp nguồn nội dung *(9 từ)*
- B. Giấu việc dùng AI để lấy lợi thế riêng *(9 từ)*
- C. Coi đạo đức là rào cản sáng tạo số *(9 từ)*
- D. Vì cộng đồng gắn với liêm chính cá nhân *(9 từ)* ✅
- *Căn cứ:* `[1, 2, 3]` — *Giải thích:* Phương án đúng nối thẳng 'tu dưỡng đạo đức cá nhân' (câu 1) và 'mưu phúc lợi cho xã hội' (câu 2) vào hành vi liêm chính học thuật thời số. Ba nhiễu kia đều chạy theo chủ nghĩa cá nhân, lợi ích hẹp.

### POLI202-CL84 — Đổi mới giáo dục lý luận chính trị và bản lĩnh công dân số theo Chỉ thị 10-CT/TW
- **Chương chính / liên kết:** `chuong1` / `chuong1, chuong3, chuong4, chuong5, chuong6`
- **Loại ngữ liệu:** **Thực tiễn đương đại**
- **Nguồn:** Chỉ thị số 10-CT/TW ngày 20/7/2026 của Ban Bí thư [CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]
- **Cờ kiểm chứng nguyên văn:** ⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`

**Ngữ liệu:**

> (1) Chỉ thị số 10-CT/TW chỉ ra: một số nội dung, phương pháp giáo dục lý luận chính trị “còn nặng về truyền thụ kiến thức, chưa gắn với thực tiễn và đặc điểm người học”; “một bộ phận người học có biểu hiện phai nhạt lý tưởng, thiếu ý thức rèn luyện; trách nhiệm xã hội, ý thức tuân thủ pháp luật, kỹ năng ứng xử trên không gian mạng còn hạn chế”.

> (2) Ban Bí thư xác định mục tiêu hình thành “con người Việt Nam phát triển toàn diện, có lý tưởng cách mạng, bản lĩnh chính trị, đạo đức, tri thức, kỹ năng, lối sống văn hóa, ý thức tuân thủ pháp luật, năng lực số và khát vọng cống hiến”.

> (3) Nhiệm vụ trọng tâm là “tăng cường đối thoại, thảo luận, xử lý tình huống, hoạt động trải nghiệm; gắn lý luận với thực tiễn, học đi đôi với hành, nói đi đôi với làm. Trang bị cho người học năng lực số, tư duy phản biện, kỹ năng ứng xử văn hóa và khả năng tự bảo vệ trước thông tin xấu độc”.

**Ghi nhớ cốt lõi (`takeaway`):** Chỉ thị 10-CT/TW liên thông cả 4 mục tiêu học tập môn Tư tưởng Hồ Chí Minh: rèn bản lĩnh tư tưởng, lý tưởng cống hiến, năng lực công dân số thượng tôn pháp luật và đạo đức 'học đi đôi với hành'.

**Câu 1 (`POLI202-CL84-Q1` | `chuong1/doi-tuong-pp-y-nghia` | Thông hiểu | Truy nguyên luận điểm | `max/min` từ=1.0, ký tự=1.19):** Khắc phục lối dạy 'nặng về truyền thụ kiến thức, chưa gắn thực tiễn' ở câu `(1)` bám sát nguyên tắc nào?
- A. Tách riêng môn lý luận khỏi kỹ năng công dân thời số *(12 từ)*
- B. Tập trung ghi nhớ nguyên văn mốc năm hơn hiểu bản chất *(12 từ)*
- C. Giảm thiểu thảo luận để tăng thời lượng thuyết giảng một chiều *(12 từ)*
- D. Thống nhất giữa lý luận khoa học với thực tiễn cách mạng *(12 từ)* ✅
- *Căn cứ:* `[1, 3]` — *Giải thích:* Lối dạy lý luận xa rời thực tiễn vi phạm trực tiếp nguyên tắc phương pháp luận hàng đầu ở Chương I: thống nhất giữa lý luận và thực tiễn (và 'học đi đôi với hành' ở câu 3). Ba nhiễu kia đều kéo việc học quay lại lối cũ.

**Câu 2 (`POLI202-CL84-Q2` | `chuong6/con-nguoi` | Vận dụng / Phân tích | Kết nối lịch sử – hiện tại | `max/min` từ=1.0, ký tự=1.08):** Chân dung con người ở câu `(2)` phát triển mới nội hàm nào bên cạnh yêu cầu 'vừa hồng, vừa chuyên' của Bác?
- A. Giảm rèn đạo đức để dồn học công nghệ *(9 từ)*
- B. Thay lý tưởng bằng kỹ năng giải trí mạng *(9 từ)*
- C. Thêm năng lực số, pháp luật và khát vọng *(9 từ)* ✅
- D. Tách hội nhập khỏi bản sắc văn hóa Việt *(9 từ)*
- *Căn cứ:* `[2]` — *Giải thích:* Câu `(2)` giữ nguyên trụ cột 'hồng' (lý tưởng, bản lĩnh, đạo đức) và 'chuyên' (tri thức, kỹ năng), đồng thời cập nhật yêu cầu thời đại: năng lực số, ý thức tuân thủ pháp luật, khát vọng cống hiến. Các nhiễu kia đều đánh tráo hoặc bỏ bớt một vế.

**Câu 3 (`POLI202-CL84-Q3` | `chuong3/chu-nghia-xa-hoi` | Vận dụng / Phân tích | Lựa chọn hành động chuẩn | `max/min` từ=1.17, ký tự=1.2):** Hoạt động học tập nào ở trường đại học cụ thể hóa hiệu quả nhất yêu cầu 'xử lý tình huống, học đi đôi hành' ở câu `(3)`?
- A. Sao chép bài giải mẫu trên diễn đàn để nộp đúng hạn *(12 từ)*
- B. Phản biện tình huống thông tin xấu độc và dự án cộng đồng *(13 từ)* ✅
- C. Học thuộc lòng slide bài giảng mà bỏ qua thảo luận nhóm *(12 từ)*
- D. Tranh luận gay gắt trên mạng bằng cảm xúc để bảo vệ quan điểm *(14 từ)*
- *Căn cứ:* `[3]` — *Giải thích:* Phản biện tình huống xấu độc kết hợp dự án cộng đồng đáp ứng đủ cả đối thoại, tư duy phản biện, năng lực số và trải nghiệm thực tiễn. Nhiễu tranh luận cảm xúc trên mạng lệch chuẩn 'kỹ năng ứng xử văn hóa'.

**Câu 4 (`POLI202-CL84-Q4` | `chuong5/dai-doan-ket-dt` | Vận dụng cao | Phát hiện lệch chuẩn | `max/min` từ=1.12, ký tự=1.13):** Nhìn liên thông câu `(1)`–`(3)`, điều gì xảy ra nếu sinh viên giỏi kỹ năng số nhưng 'phai nhạt lý tưởng'?
- A. Thiếu bản lĩnh trước thông tin xấu độc *(8 từ)* ✅
- B. Tự bảo vệ vững trước quan điểm lệch chuẩn *(9 từ)*
- C. Thay thế được giáo dục đạo đức công dân *(9 từ)*
- D. Tự hình thành khát vọng cống hiến cộng đồng *(9 từ)*
- *Căn cứ:* `[1, 2, 3]` — *Giải thích:* Câu `(2)` đặt bản lĩnh chính trị, lý tưởng và đạo đức song hành với năng lực số; nếu thiếu gốc tư tưởng, năng lực kỹ thuật không đủ làm 'sức đề kháng' trước thông tin xấu độc và lối sống lệch chuẩn nêu ở câu `(1)`.

---

## PHẦN 4. DANH SÁCH CỜ `[CẦN KIỂM CHỨNG NGUYÊN VĂN]`

Toàn bộ trích dẫn trong ngoặc kép của 12 chùm mới đều được lấy trực tiếp từ các file cục bộ trong `C:\Users\Admin\OneDrive\Documents\HNUE\TTHCM\work\text\`. Tuy nhiên, do một số file gốc là bản PDF scan phải đọc qua lớp OCR (`.ocr.txt`), các chùm dưới đây được gắn cờ để bạn rà nhanh lại dấu thanh/chính tả trên PDF gốc trước khi đưa vào sản xuất:

| Mã chùm | Nguồn cục bộ | Ghi chú làm sạch OCR |
|---|---|---|
| `POLI202-CL73` | Giáo trình Tư tưởng Hồ Chí Minh (bản tái bản 2026), Chương IV (2026 (tr. 74–75, 78)) | Đối chiếu OCR GT2026 tr.74–75 & 78: sửa lỗi OCR rõ ràng ('đề'→'để', 'tỉnh hình'→'tình hình', 'đón'→'đốn', 'chỉ bộ'→'chi bộ'). |
| `POLI202-CL74` | Giáo trình Tư tưởng Hồ Chí Minh (bản tái bản 2026), Chương IV (2026 (tr. 81–82)) | Đối chiếu OCR GT2026 tr.81–82: sửa lỗi OCR rõ ràng ('sánh'→'gánh', 'đây tớ'→'đầy tớ', 'nhân đân'→'nhân dân', 'đo'→'do', 'hãng hái'→'hăng hái'). |
| `POLI202-CL76` | Chỉ thị số 07-CT/TW của Bộ Chính trị (13/7/2026) (13/07/2026) | Đối chiếu OCR Chỉ thị 07-CT/TW (13/7/2026) tr.1–2: sửa lỗi OCR rõ ràng ('tư tướng'→'tư tưởng', 'thẻ'→'thể', 'tô chức'→'tổ chức', 'lây'→'lấy', 'đầu tranh'→'đấu tranh'). |
| `POLI202-CL77` | Giáo trình Tư tưởng Hồ Chí Minh (bản tái bản 2026), Chương V (2026 (tr. 97, 99)) | Đối chiếu OCR GT2026 tr.97 & 99: sửa lỗi OCR rõ ràng ('vấn đài'→'vắn dài', 'tỉnh thần'→'tinh thần', 'đoàn két'→'đoàn kết', 'khói'→'khối'). |
| `POLI202-CL79` | Giáo trình Tư tưởng Hồ Chí Minh (2026, tr. 107) & tình huống đối chiếu (2026) | Đoạn 1 đối chiếu OCR GT2026 tr.107: sửa lỗi OCR rõ ràng ('đầu tranh'→'đấu tranh', 'nhắn'→'nhấn', 'bên' giữ nguyên). Đoạn 2 là tình huống đối chiếu không đóng ngoặc kép. |
| `POLI202-CL80` | Giáo trình Tư tưởng Hồ Chí Minh (bản tái bản 2026), Chương V (2026 (tr. 109, 111)) | Đối chiếu OCR GT2026 tr.109 & 111: sửa lỗi OCR rõ ràng ('đảng'→'Đảng', 'củng có'→'củng cố', 'nhắn mạnh'→'nhấn mạnh', 'lãnh thô'→'lãnh thổ', 'đồng tỉnh'→'đồng tình'). |
| `POLI202-CL81` | Giáo trình Tư tưởng Hồ Chí Minh (bản tái bản 2026), Chương III (2026 (tr. 44, 50)) | Đối chiếu OCR GT2026 tr.44 & 50: sửa lỗi OCR rõ ràng ('nỗ ra'→'nổ ra', 'đề quốc'→'đế quốc', 'thắc' bỏ qua không có). |
| `POLI202-CL83` | Giáo trình Tư tưởng Hồ Chí Minh (2026, tr. 24) & tình huống đối chiếu (2026) | Đoạn 1 đối chiếu OCR GT2026 tr.24: sửa lỗi OCR rõ ràng ('Không Tử'→'Khổng Tử', 'điểm chung' ok). Đoạn 2 là tình huống đối chiếu không đóng ngoặc kép. |
| `POLI202-CL84` | Chỉ thị số 10-CT/TW của Ban Bí thư (20/7/2026) (20/07/2026) | Đối chiếu OCR Chỉ thị 10-CT/TW (20/7/2026) tr.1–3: sửa lỗi OCR rõ ràng ('chuyền biến'→'chuyển biến', 'đội ngữ'→'đội ngũ', 'tỉnh thần'→'tinh thần', 'điện'→'diện', 'giảng đạy'→'giảng dạy', 'hạn ché'→'hạn chế'). |

> Ba chùm tình huống giả định (`CL75`, `CL78`, `CL82`) **không chứa trích dẫn ngoặc kép** nên **không cần kiểm chứng nguyên văn**.

---

## CÁC ĐIỂM CẦN BẠN XÁC NHẬN TRƯỚC KHI CHẠY GIAI ĐOẠN 2

1. **Danh sách phân loại 53 chùm cũ:** Đồng ý giữ & nâng cấp 40 chùm `[NÂNG CẤP]` và thay thế 13 chùm trùng lặp `[THAY THẾ]` (hay muốn nâng cấp cả 53)?
2. **12 chùm mới (`CL73`–`CL84`):** Duyệt nội dung, tỷ lệ 4 loại ngữ liệu và xác nhận các đoạn đã làm sạch OCR ở Phần 4.
3. **Ma trận đề thi thử (`src/data/subjects.js`):** Có mở rộng `allowedClusterTopics` từ 4 chương (`chuong1, 2, 3, 6`) sang cả **6 chương** (gồm Ch4 và Ch5) không, hay giữ Ch4–Ch5 cho chế độ Luyện tập?
4. **Cập nhật rule kiểm định (`scripts/audit-tthcm.js`):** Đồng ý gỡ bỏ ngưỡng cũ `os.length < 55` và bắt buộc `OFFICIAL_DOMAINS` để áp dụng chuẩn mới (6–16 từ, `max/min <= 1.6`, đáp án đúng dài nhất ≤ 35%, cho phép tình huống/giáo trình nội bộ và mức `van-dung-cao`)?

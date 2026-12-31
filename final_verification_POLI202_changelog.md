# CHANGELOG RÀ SOÁT LẦN CUỐI & KIỂM CHỨNG NGUỒN BÁO `POLI202` (GIAI ĐOẠN 2)

- **Ngày thực hiện:** `2026-12-31`
- **Báo cáo đối chiếu gốc:** [final_source_verification_POLI202.md](final_source_verification_POLI202.md)
- **Phạm vi tác động:** Chỉ chỉnh sửa hình thức trích dẫn, siêu dữ liệu H1/ngày đăng, ghi chú nguồn đăng lại (TTXVN/VOV) và 1 điểm QA nhỏ trên **7 file câu hỏi chùm** (`data/tthcm/chum_ngu_lieu*.js`). **Tuyệt đối không sửa đổi** 6 file câu hỏi đơn (`chuong1.js`–`chuong6.js`, 638 câu) hay mã nguồn giao diện/script.

---

## 1. Sao lưu tiền xuất bản (`.pre-release.backup.20261231`)

1. `data/tthcm/chum_ngu_lieu.js.pre-release.backup.20261231`
2. `data/tthcm/chum_ngu_lieu_mo_rong_1.js.pre-release.backup.20261231`
3. `data/tthcm/chum_ngu_lieu_mo_rong_2.js.pre-release.backup.20261231`
4. `data/tthcm/chum_ngu_lieu_mo_rong_3.js.pre-release.backup.20261231`
5. `data/tthcm/chum_ngu_lieu_mo_rong_4.js.pre-release.backup.20261231`
6. `data/tthcm/chum_ngu_lieu_mo_rong_5.js.pre-release.backup.20261231`
7. `data/tthcm/chum_ngu_lieu_mo_rong_6.js.pre-release.backup.20261231`

---

## 2. Xác minh toàn vẹn 638 câu hỏi đơn (`chuong1.js`–`chuong6.js`)

| File | Số câu | SHA-256 (trước = sau) | Trạng thái |
| :--- | :---: | :--- | :---: |
| `data/tthcm/chuong1.js` | 94 | `c6151b18a05ac23a337c805b335d932ed14041ad415f00a37df57f3c0322d5c4` | Khớp 100% |
| `data/tthcm/chuong2.js` | 133 | `7685d27b8a3bfa7bf92ebaa1d1cb0f7645d9f3baca232f2b9ebdf9cc4da107bd` | Khớp 100% |
| `data/tthcm/chuong3.js` | 134 | `fe069c5f55539686513e0bebce8dd1cf0d57bf4a1c2cb67a68ec25a4f3e2c7dd` | Khớp 100% |
| `data/tthcm/chuong4.js` | 65 | `942b6ea3ebc67b159ce37e1f525e3c96f244db1cd15bef2d60ba54d69c84db26` | Khớp 100% |
| `data/tthcm/chuong5.js` | 60 | `2fb242c736b7a868eb6e2f2d5830909ddc93464476469bfc2f63163e5fe45b60` | Khớp 100% |
| `data/tthcm/chuong6.js` | 152 | `9739dbce273fae6209a8ee0e88ba69688d468f202448997f5483f0a303e6bdde` | Khớp 100% |

---

## 3. Chi tiết 28 chỉnh sửa đã áp dụng

### 3.1. Chèn 13 dấu lược `[...]` giữa các câu không liền kề (8 chùm)
- `POLI202-CL02`: trước `(4)` và `(5)`.
- `POLI202-CL04`: trước `(4)`.
- `POLI202-CL10`: trước `(4)`.
- `POLI202-CL11`: trước `(3)` và `(5)`.
- `POLI202-CL12`: trước `(4)`.
- `POLI202-CL37`: trước `(3)`.
- `POLI202-CL46`: trước `(2)`.
- `POLI202-CL62`: trước `(2)`, `(3)`, `(4)`, `(5)`.

### 3.2. Đồng bộ siêu dữ liệu tiêu đề H1 / ngày đăng (7 chùm)
- `POLI202-CL02`: `sourceDate` → `"03/02/2025 (Xuân Ất Tỵ)"` (đồng bộ `source`).
- `POLI202-CL03`: `sourceTitle` → `"TOÀN VĂN: Nghị quyết 57-NQ/TW về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia"`; `sourceDate` → `"24/12/2024 (ban hành 22/12/2024)"`.
- `POLI202-CL11`: `sourceTitle` → `"Toàn văn Quy định số 144-QĐ/TW về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên giai đoạn mới"`.
- `POLI202-CL12`: `sourceTitle` → `"80 năm Ngày Toàn quốc kháng chiến: Phát huy tinh thần độc lập, tự chủ trong kỷ nguyên mới"`.
- `POLI202-CL35`: `sourceTitle` → `"Vĩnh Long: Tăng trưởng kinh tế không chỉ dựa trên tốc độ mà hướng tới chất lượng"` (đồng bộ `source`).
- `POLI202-CL62`: `sourceTitle` → `"Chỉ thị 07-CT/TW: Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới"`; `sourceOrg` → `"Báo Điện tử Chính phủ (baochinhphu.vn — Theo TTXVN)"`.
- `POLI202-CL66`: `sourceTitle` → `"Phát triển công nghiệp văn hóa: Tài năng là cốt lõi, công nghệ là động lực"`.

### 3.3. Bổ sung ghi chú nguồn đăng lại Lớp 5 (3 chùm)
- `POLI202-CL14`: `sourceOrg` → `"Báo Điện tử Chính phủ (baochinhphu.vn — Theo TTXVN)"`.
- `POLI202-CL17`: `sourceOrg` → `"Xây dựng Chính sách, Pháp luật — Cổng TTĐT Chính phủ (Theo TTXVN)"`.
- `POLI202-CL25`: `sourceOrg` → `"Báo Điện tử Chính phủ (baochinhphu.vn — PGS.TS Nguyễn Thế Kỷ, nguồn VOV)"`.

### 3.4. Làm sạch 1 điểm Final QA nhỏ
- `POLI202-CL16-Q3` (`opt[3]`): `"Bảo vệ nền tảng cần đồng bộ cả ba nguồn gốc định nghĩa"` → `"Bảo vệ nền tảng cần đồng bộ ba nguồn gốc định nghĩa"`.

---

## 4. Kết quả kiểm chuẩn tự động sau chốt hạ

| Bộ kiểm tra | Kết quả |
| :--- | :--- |
| Script Python (`verify_poli202_clusters.py`) | **PASS (`0` lỗi)** — `53` chùm / `212` câu; độ dài `9 – 13,05 – 16` tiếng (`maxRatio: 1,50`, `0` câu > 1,6); đáp án đúng dài nhất **`53/212 (25,0%)`** *(strict: `6,6%`)*; phân bố `[53, 53, 53, 53]`; `0` từ cấm; `0` tham chiếu `A/B/C/D`; `0` lỗi ngoặc kép/chú thích; `0` cặp trùng lặp; SHA-256 6 file câu đơn khớp 100%. |
| Quét cụm cấm mở rộng & dấu lược `[...]` | **`EXT_BANNED_HITS: 0`**; **`TOTAL_ELLIPSIS_MARKERS: 13`**; **`BAD_CLAUSE_SEQUENCE: []`**. |
| Kiểm định dự án (`node scripts/audit-tthcm.js`) | **`0` lỗi phi độ dài**; `giveawaysCount: 0`, `templateExplanationsCount: 0`, `ocrErrorsCount: 0`, `abbrevSplitCount: 0`, `clusterExtremeWrong1Count: 0`, `clusterExtremeWrong2Count: 0`; **Stress-test `50/50` đề thi thử PASS** (`nonFocusClusterLeaked: 0`). *(Chỉ còn 2 ngưỡng ký tự cũ của thế hệ câu dài trước đây: `< 55 chars` và `char ratio > 1,25`.)* |

**Trạng thái xuất bản:** Ngân hàng câu hỏi chùm `POLI202` (**53 chùm × 4 = 212 câu**, cùng **638 câu đơn nguyên vẹn** = tổng **850 câu**) đã sẵn sàng phát hành.

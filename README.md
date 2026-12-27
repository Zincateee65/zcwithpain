# Zincate — Thư viện Ôn tập Đa môn học

**Trang web chính thức:** [Zincate · Thư viện ôn tập đa môn học](https://zincateee65.github.io/zcwithpain/#/)

Hệ thống ôn luyện trắc nghiệm, tự luận và chứng minh toán học đa môn học chuẩn ma trận đề thi (**PTCTNT / COMM004**, **Đánh giá trong giáo dục / COMM005**, **Tư tưởng Hồ Chí Minh / POLI202**, **Lịch sử Đảng Cộng sản Việt Nam / POLI204**, **Lí luận & PPDH môn Toán I / MATH352A**, và **Cấu trúc đại số cơ bản / MATH211A**).

Ứng dụng chạy hoàn toàn tĩnh (**zero bundler, zero build step, zero npm dependencies**), tương thích cả khi mở trực tiếp bằng giao thức `file://` lẫn triển khai trên **GitHub Pages**.

---

## Giới thiệu & Tính năng nổi bật

Zincate là ứng dụng web đơn trang (SPA) hỗ trợ ôn tập và thi thử toàn diện cho 6 học phần HNUE với dữ liệu được lưu tách biệt từng môn ngay trên trình duyệt:

- **6 học phần tích hợp:**
  - *Trắc nghiệm & tổ hợp:* Phát triển chương trình nhà trường (**COMM004**), Đánh giá trong giáo dục (**COMM005** — gồm cả câu Đúng/Sai 4 nhận định & chẩn đoán ngộ nhận), Lịch sử Đảng CSVN (**POLI204**), Tư tưởng Hồ Chí Minh (**POLI202** — gồm chùm ngữ liệu đọc chia đôi màn hình / dọc).
  - *Tự luận & Chứng minh:* Lí luận & Phương pháp dạy học môn Toán I (**MATH352A** — Active Recall, Cloze, đối thoại Polya GV/HS kèm hình vẽ SVG), Cấu trúc đại số cơ bản (**MATH211A** — kiến trúc 5 trụ cột).
- **Luyện tập thông minh:** Lọc theo chương, nhóm kiến thức, độ khó, mức độ nhận thức, nhãn chuyên đề và trạng thái học; chọn câu có trọng số ưu tiên câu yếu/chưa làm.
- **Thi thử chuẩn ma trận:** Sinh đề ngẫu nhiên có seed bám sát cấu trúc điểm & độ khó, đồng hồ đếm ngược, bảng điều hướng câu hỏi, hộp thoại kiểm tra trước khi nộp, phân tích điểm theo chương và xem lại giải thích chi tiết.
- **Kho ôn tập cá nhân:** Quản lý riêng danh sách **Câu làm sai** và **Đánh dấu sao** để luyện lại nhanh.
- **Xuất PDF A4 chuẩn in (12pt Vector):** In trực tiếp từ đề đang hiển thị hoặc trộn/sinh mã đề mới với 3 chế độ (chỉ đề thi, kèm bảng đáp án/barem, hoặc kèm giải thích chi tiết).
- **Sao lưu & Khôi phục tiến độ:** Xuất/nhập toàn bộ dữ liệu học tập dưới dạng `.json` (hỗ trợ cả bản sao lưu cũ) và đặt lại theo từng môn hoặc toàn bộ.
- **Trải nghiệm giao diện linh hoạt:** Chế độ **Sáng / Tối**, tùy chỉnh cỡ chữ (`A−` / `A` / `A+`), chủ đề **Giáng sinh** (3 mức *Đầy đủ* / *Tĩnh* / *Tắt về chế độ Học thuật*) với hiệu ứng tuyết rơi, tuyết lở chuyển cảnh & pháo giấy, hỗ trợ **Giảm chuyển động (Reduced Motion)** và phím tắt bàn phím.

---

## 1. Kiến trúc tổng thể

Codebase sử dụng mô hình **Classic Script + IIFE nghiêm ngặt** tổ chức dưới một namespace thống nhất `window.Zincate` (`Config`, `State`, `Utils`, `Services`, `Core`, `Components`, `Features`, `Effects`), đồng thời giữ nguyên 100% các API toàn cục tương thích ngược:

- `window.QUIZ_DATA`, `window.QUIZ_SUBJECTS`, `window.QUIZ_PREVIEW_SAMPLES`
- `window.ZINCATE_ROUTER` (`{ navigateHash }`)
- `window.ZINCATE_MOTION`
- `window.ZINCATE_XMAS`
- `window.ZINCATE_ESSAY`
- `window.ZINCATE_MATH_PROOF`
- `window.ZincateExamPdfExport`

> **Lý do không dùng ES Modules (`import`/`export`)**: Ứng dụng và bộ kiểm thử E2E yêu cầu hoạt động trực tiếp trên `file://`, nơi trình duyệt chặn ES Modules theo chính sách CORS; đồng thời các script kiểm định (`audit-tthcm.js`) bắt buộc Classic Script.

### Sơ đồ phụ thuộc (DAG)

```text
data/**/*.js + src/data/subjects.js
          │
          ▼
src/core/namespace.js ──► src/core/config.js ──► src/core/state.js
                                                       │
                                                       ▼
src/utils/{dom,format,random,rich-text}.js ────────────┤
                                                       ▼
src/services/{data-service,storage,export-service}.js ─┤
                                                       ▼
src/components/{toast,modal,palette,question-card}.js ─┤
                                                       ▼
src/effects/motion/motion.js ──────────────────────────┤
                                                       ▼
src/features/
  ├── essay/essay-engine.js
  ├── math-proof/math-proof-engine.js
  ├── subjects/{subject-list,subject-dashboard}.js
  ├── practice/{practice-engine,practice-ui}.js
  ├── exam/{exam-engine,exam-ui}.js
  ├── review/review-ui.js
  └── preview/preview-ui.js
                                                       │
                                                       ▼
src/core/router.js ──► src/core/app.js ──► src/effects/seasonal/index.js
                                           (xmas-config, snowfall, avalanche,
                                            confetti, xmas-scenes, xmas-widgets)
```

---

## 2. Cấu trúc thư mục

```text
zincate/
├── index.html                  # Entry point HTML5, thứ tự nạp stylesheet & script rõ ràng
├── README.md
├── .github/workflows/pages.yml # Pipeline deploy GitHub Pages
│
├── src/
│   ├── core/                   # Hạ tầng cốt lõi & vòng đời ứng dụng
│   │   ├── namespace.js        # Khởi tạo window.Zincate & Zincate.register()
│   │   ├── config.js           # Hằng số lưu trữ, nhãn độ khó, nhận thức, ngộ nhận
│   │   ├── state.js            # Trạng thái runtime tập trung (Zincate.State)
│   │   ├── router.js           # Điều hướng Hash SPA, chuyển môn học & breadcrumb
│   │   └── app.js              # Bootstrap ứng dụng, theme/fontScale, gắn event toàn cục
│   │
│   ├── data/
│   │   └── subjects.js         # Registry 6 học phần, ma trận đề, nhãn chuyên đề
│   │
│   ├── utils/                  # Tiện ích thuần túy dùng chung (không trùng lặp)
│   │   ├── dom.js              # $, el, escapeHtml, announceSR, SVG icons, focusables
│   │   ├── format.js           # formatScore, formatTime, stripVietnamese, sanitizeMathEscapes, formatRubricLine
│   │   ├── random.js           # Seeded PRNG (mulberry32), shuffle, pickRandom, weighted sampling
│   │   └── rich-text.js        # Safe Markdown, bảng, KaTeX LaTeX, highlight ngữ liệu (zero innerHTML)
│   │
│   ├── services/               # Tầng dịch vụ dữ liệu, lưu trữ & xuất PDF
│   │   ├── data-service.js     # Chuẩn hóa ngân hàng câu hỏi, predicate loại câu & tính điểm
│   │   ├── storage.js          # localStorage theo môn, draft session, migrate cũ, backup/restore JSON
│   │   └── export-service.js   # Pipeline xuất PDF vector A4 12pt qua iframe ẩn (dùng chung 6 môn)
│   │
│   ├── components/             # Thành phần UI tái sử dụng (zero innerHTML)
│   │   ├── toast.js            # Thông báo toast động
│   │   ├── modal.js            # Hộp thoại truy cập bàn phím & xác nhận nộp bài
│   │   ├── palette.js          # Bảng điều hướng số câu (phẳng & theo chùm)
│   │   └── question-card.js    # Thẻ câu MCQ, Đúng/Sai 4 ý & Split/Vertical Reading Stage
│   │
│   ├── features/               # Các module nghiệp vụ độc lập
│   │   ├── subjects/           # Lobby chọn môn (subject-list.js) & Dashboard + Psychometrics (subject-dashboard.js)
│   │   ├── practice/           # Lọc/chọn câu thông minh (practice-engine.js) & UI (practice-ui.js)
│   │   ├── exam/               # Sinh đề ma trận/timer/chấm điểm (exam-engine.js) & UI (exam-ui.js)
│   │   ├── review/             # Kho ôn tập Câu sai & Đánh dấu sao (review-ui.js)
│   │   ├── preview/            # Chế độ xem trước UI/UX cô lập không ghi localStorage (preview-ui.js)
│   │   ├── essay/              # Engine Tự luận & Polya (MATH352A / PPDH1)
│   │   └── math-proof/         # Engine 5 trụ cột Chứng minh Toán (MATH211A)
│   │
│   └── effects/                # Hiệu ứng chuyển động & chủ đề theo mùa
│       ├── theme-manager.js    # Facade thống nhất điều phối Atmo <-> Xmas <-> Off
│       ├── motion/
│       │   └── motion.js       # Micro-interactions, sticky header, sliding pill, Reduced Motion
│       ├── atmosphere/         # Bộ chủ đề Khí quyển (Nhà kính mưa / Đài thiên văn)
│       │   ├── atmo-config.js         # Token, trạng thái, quality tier & helper
│       │   ├── atmo-scenes.js         # SVG Hero phân lớp (bg / fg) & vi sinh cảnh
│       │   ├── atmo-background.js     # Nền khí quyển cấp trang Light/Dark (#atmoPageBackdrop)
│       │   ├── atmo-rain-renderer.js  # Mưa rơi 3 tầng chiều sâu, gió gust & splash
│       │   ├── atmo-glass-renderer.js # Giọt kính hữu cơ, tụ giọt O(1), vệt chảy & khúc xạ
│       │   ├── atmo-sky-renderer.js   # Bầu trời sao phân cấp, aurora & sao băng hiếm
│       │   ├── atmo-canvas.js         # Scheduler 1 RAF loop duy nhất cho 3 surface Canvas
│       │   ├── atmo-route-transition.js # Chuyển cảnh route Rainwave / Celestial Flyby
│       │   ├── atmo-transition.js     # Chuyển theme Sáng/Tối tại chỗ
│       │   ├── atmo-widgets.js        # Popover Theme Gallery (preview Atmo/Xmas) & hero mount
│       │   └── index.js               # Điều phối & xuất window.ZINCATE_ATMOSPHERE
│       └── seasonal/
│           ├── xmas-config.js  # Token, lịch thi, state nội bộ & helper
│           ├── snowfall.js     # Canvas tuyết rơi parallax (chế độ Giáng sinh & Học thuật)
│           ├── avalanche.js    # Engine hiệu ứng tuyết lở / sóng học thuật chuyển route
│           ├── confetti.js     # Pháo giấy chúc mừng (< 3,5 giây)
│           ├── xmas-scenes.js  # Artwork SVG (vòng nguyệt quế, đèn, panorama ngày/đêm, footer)
│           ├── xmas-widgets.js # Đếm ngược lịch thi, trang trí thẻ môn, cây tiến độ, hộp quà, menu 3 mức
│           └── index.js        # Điều phối vòng đời & xuất window.ZINCATE_XMAS
│
├── styles/                     # Kiến trúc CSS phân lớp (nạp qua styles/main.css)
│   ├── main.css                # Entry point @import đúng thứ tự cascade
│   ├── tokens.css              # Design tokens (:root & [data-theme="dark"])
│   ├── base.css                # Reset, typography, accessibility, KaTeX optical harmony
│   ├── layout.css              # Topbar, container chính & footer
│   ├── components/             # buttons.css, tables.css, modals.css, question-card.css
│   ├── features/               # subjects.css, practice.css, exam.css, essay.css, math-proof.css
│   ├── responsive.css          # Breakpoints, fluid font scaling & scrollbar polish
│   └── effects/                # seasonal-xmas.css, seasonal-xmas-motion.css, motion.css
│
├── data/                       # Ngân hàng dữ liệu câu hỏi & 11 hình SVG minh họa (data/ppdh1/assets/)
└── scripts/                    # Script kiểm định ngân hàng (audit-*.js) & E2E CDP (test-*.js)
```

---

## 3. Quy ước kỹ thuật & tạo module mới

1. **Bọc IIFE nghiêm ngặt**: Mọi file trong `src/` phải bắt đầu bằng `(function () { 'use strict'; ... })();` và đăng ký API qua `window.Zincate.register('<Layer>.<name>', { ... })`.
2. **Truy cập trạng thái tập trung**: Không destructure biến trạng thái nguyên thủy ở cấp top-level của module; luôn đọc/ghi qua `const S = window.Zincate.State; S.<field>`.
3. **Tránh phụ thuộc vòng tròn lúc nạp**: Các lời gọi chéo giữa hai feature ngang hàng (ví dụ `practice-engine` ↔ `practice-ui`) phải dùng lazy getter dạng `const practiceUi = () => window.Zincate.Features.practice.ui;` và chỉ gọi bên trong thân hàm.
4. **Chính sách `zero-innerHTML`**: Các module trong `src/core/`, `src/utils/`, `src/services/{data-service,storage}.js`, `src/components/`, và `src/features/{subjects,practice,exam,review,preview}/` **tuyệt đối không dùng `.innerHTML`** — chỉ tạo DOM qua `el()` / `document.createElement` + `textContent`.
5. **Quy ước CSS**: Thêm quy tắc đúng lớp trong `styles/` và kiểm tra cân bằng dấu ngoặc `{`/`}`. Không thêm rule trùng lặp hoặc sửa trực tiếp CSS effect cho logic nghiệp vụ.
6. **Thêm tính năng mới**:
   - Nghiệp vụ mới → tạo thư mục `src/features/<ten-tinh-nang>/`, style riêng tại `styles/features/<ten-tinh-nang>.css` và `@import` vào `styles/main.css`.
   - Khai báo `<script>` trong `index.html` đúng tầng trước `src/core/router.js` và `src/core/app.js`.

---

## 4. Khởi chạy ứng dụng

- **Cách 1 (trực tiếp `file://`)**: Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ.
- **Cách 2 (Local HTTP server)**:
  ```bash
  npx serve .
  # hoặc Python 3
  python -m http.server 8080
  ```
  Sau đó truy cập `http://localhost:8080`.

---

## 5. Kiểm định & Kiểm thử hồi quy

Yêu cầu: **Node.js** (không cần cài `npm install`). Các bài E2E tự động dò Google Chrome / Microsoft Edge (Windows) hoặc Chromium (Linux).

```bash
# Kiểm định ngân hàng câu hỏi & cú pháp + zero-innerHTML
node scripts/audit-question-bank.js
node scripts/audit-comm005.js
node scripts/audit-lsd.js
node scripts/audit-tthcm.js
node scripts/audit-ppdh1.js
node scripts/audit-math211a.js

# Kiểm thử hồi quy toàn diện (HTTP + file://, 23 kiểm tra E2E qua CDP)
node scripts/test-regression-full.js

# Kiểm thử E2E chuyên biệt theo môn
node scripts/test-ui-e2e.js
node scripts/test-lsd-e2e.js
```

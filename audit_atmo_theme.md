# Báo cáo Audit & Đề xuất Cải tiến Theme `atmo` — Zincate (Giai đoạn 1)

> **Trạng thái:** Chỉ khảo sát & đề xuất — **không có bất kỳ file gốc nào của dự án bị chỉnh sửa.**  
> **Phạm vi:** Toàn bộ theme `atmo` (Light & Dark), tất cả các môn học (Trắc nghiệm MCQ, Đúng/Sai, Split-Reading, Tự luận `MATH352A`, Chứng minh `MATH211A`).  
> **Ràng buộc an toàn:** Giữ nguyên 100% dữ liệu ngân hàng câu hỏi, logic chấm điểm và cấu trúc lưu trữ `localStorage`.

---

## 1. Tổng quan kiến trúc theme `atmo` & Phạm vi khảo sát

### 1.1. Stylesheets liên quan
| File | Số dòng | Vai trò trong theme `atmo` |
|---|---|---|
| `styles/tokens.css` | 180 | Token nền gốc (Warm Archival Paper / Obsidian Study Desk) trước khi `body.atmo-active` ghi đè |
| `styles/effects/atmosphere-base.css` | 2.586 | Toàn bộ token `body.atmo-active` (Light & Dark), backdrop, Hero panorama, Theme Gallery popover, nút, card, progress bar, Topbar pendants, Footer diorama, study card translucency |
| `styles/effects/atmosphere-motion.css` | 1.080 | Keyframes SVG/CSS motion & cơ chế `--atmo-hero-play` / pause contract |
| `styles/effects/motion.css` | 794 | Micro-interactions toàn cục — **chứa rule `body.motion-focus-mode #atmoAmbientCanvas { opacity: 0; }` ở L41–44** |
| `styles/features/subjects.css` | 901 | Bố cục thẻ chương `.topic-card`, `.topic-card-top`, `.topic-weight`, `.topic-focus-pill`, `.subject-card` |
| `styles/components/question-card.css` | 1.556 | Thẻ câu hỏi, `.option-btn`, `.tf-choice-btn`, trạng thái đang chọn / đúng / sai, giải thích |
| `styles/components/buttons.css` | 305 | Nút toàn cục & `.btn-ghost[aria-pressed="true"]` (L195) |
| `styles/components/modals.css` | 360 | Modal, PDF export radio cards (chứa mã màu `#e2956b` hardcode ở L295–299, L340–344) |
| `styles/base.css` | 187 | Reset, typography, KaTeX harmony (chứa `[data-theme="dark"] .katex { color: #f1f5f9; }` ở L154) |
| `styles/layout.css` | 399 | Topbar, container, footer |
| `styles/responsive.css` | 668 | Breakpoints, scrollbar tùy chỉnh cho từng panel con |

### 1.2. Scripts & Renderer liên quan
| File | Vai trò |
|---|---|
| `src/effects/theme-manager.js` | Quản lý chuyển đổi giữa `atmosphere` / `xmas` / `off` |
| `src/effects/atmosphere/index.js` | Orchestrator chính: gắn `MutationObserver` theo `.view`, `data-theme`, `visibilitychange`, `beforeprint`/`afterprint`, `resize` |
| `src/effects/atmosphere/atmo-config.js` | Trạng thái dùng chung, `getAmbientProfileForView()` (L155–160), phát hiện quality tier (`high`/`mid`/`low`) |
| `src/effects/atmosphere/atmo-background.js` | Mount `#atmoPageBackdrop` (DOM/SVG tĩnh: mây/veil, aurora, horizon, grain — 0 vòng lặp rAF) |
| `src/effects/atmosphere/atmo-canvas.js` | **1 vòng lặp `requestAnimationFrame` duy nhất (`activeLoops === 1`)** điều khiển 3 canvas: `#atmoAmbientCanvas`, `#atmoHeroCanvas`, `#atmoCelebCanvas` |
| `src/effects/atmosphere/atmo-rain-renderer.js` | Mưa 4 lớp độ sâu + vệt lướt sáng + bokeh motes cho Light theme |
| `src/effects/atmosphere/atmo-sky-renderer.js` | Sao, cực quang silk curtain, sao chổi đôi, vệ tinh/Iridium flare, sao băng/bolide, đom đóm cho Dark theme |
| `src/effects/atmosphere/atmo-glass-renderer.js` | Giọt mưa đọng & khúc xạ trên kính Hero Conservatory (Light) |
| `src/effects/atmosphere/atmo-scenes.js` | SVG Hero Light (Misty Veranda) & Dark (Alpine Observatory Terrace) |
| `src/effects/atmosphere/atmo-widgets.js` | SVG Topbar pendants, Subject Card cornice rim & 6 charms, Dashboard Orrery/Terrarium, Footer diorama, Theme Gallery |
| `src/effects/atmosphere/atmo-route-transition.js` | Canvas chuyển trang toàn màn hình (Light: Rainwave / Dark: Celestial Flyby) |
| `src/effects/atmosphere/atmo-transition.js` | Hiệu ứng chuyển mượt Light ↔ Dark (`canMorphInPlace` ở L48) |
| `src/effects/motion/motion.js` | `syncFocusMode()` gắn `body.motion-focus-mode` khi vào `practice`/`exam`/`review`/`preview` (L418) |
| `src/features/subjects/subject-dashboard.js` | Render thẻ chương `.topic-card` cho môn trắc nghiệm (L126–170) |
| `src/features/essay/essay-engine.js` | Render thẻ chương `.topic-card` cho môn tự luận `MATH352A` (L714–738) |
| `src/features/math-proof/math-proof-engine.js` | Render thẻ chương `.topic-card` cho môn chứng minh `MATH211A` (L723–744) |

---

## 2. Lỗi hiển thị thẻ chương & Overflow (Nguyên nhân gốc + Hướng sửa)

### 2.1. Lỗi 1 — Tiêu đề chương (`<h3>`) bị ép thành cột dọc hẹp bên trái
- **Vị trí:**
  - `src/features/subjects/subject-dashboard.js` (L129–141)
  - `src/features/essay/essay-engine.js` (L714–724)
  - `src/features/math-proof/math-proof-engine.js` (L723–731)
  - `styles/features/subjects.css` (L211–263)
- **Nguyên nhân gốc:**  
  Trong cả 3 engine (trắc nghiệm, tự luận `MATH352A`, chứng minh `MATH211A`), thẻ `<h3>` (tiêu đề chương) đang nằm **bên trong khối `<div>` bên trái** của `.topic-card-top`:
  ```css
  .topic-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-3);
    /* Thiếu flex-wrap: wrap và con bên trái thiếu min-width: 0 */
  }
  ```
  Khi badge `.topic-weight` ở bên phải mang nhãn dài (ví dụ `POLI202` trong `src/data/subjects.js`):
  - L479 & L501: `"Không trọng tâm • 0–2 câu/mục (0–4 MCQ)"`
  - L455: `"Trọng tâm (I, III) • Ngẫu nhiên ~6–13 MCQ + Chùm"`
  - L523: `"Trọng tâm (Đạo đức) • Ngẫu nhiên ~3–11 MCQ + Chùm"`
  
  Do `.topic-weight` có `white-space: nowrap`, nó chiếm phần lớn (hoặc vượt quá) chiều rộng hàng flex, ép khối `<div>` bên trái chứa `<h3>` xuống còn ~50–120px khiến tiêu đề chương bị bẻ dọc 1–2 chữ mỗi dòng.

### 2.2. Lỗi 2 — Badge góc phải (`.topic-weight`) tràn ra ngoài viền thẻ
- **Vị trí:** `styles/features/subjects.css`
  - L253–263: `.topic-weight { white-space: nowrap; }`
  - L233–244: `.topic-code { white-space: nowrap; }`
  - L764–776: `.topic-focus-pill { white-space: nowrap; }`
- **Nguyên nhân gốc:** `.topic-card-top` không cho xuống dòng (`flex-wrap: wrap`) trong khi `.topic-weight` và `.topic-focus-pill` bị khóa cứng `white-space: nowrap`, thiếu `min-width: 0` và `max-width: 100%`. Ở các viewport laptop (`1280px`), chia đôi màn hình (`900px`), tablet (`768px`) và mobile (`375px–430px`), tổng `min-content` của `.topic-code` + `.topic-focus-pill` + `gap` + `.topic-weight` lớn hơn độ rộng ruột `.topic-card` (~260–340px), làm badge đâm xuyên qua đường viền phải của thẻ.

### 2.3. Các component thẻ tương tự cần gia cố đồng bộ
- **`.subject-card-head`** (`styles/features/subjects.css:452-458` kết hợp `styles/effects/atmosphere-base.css:1700-1702`): trong `atmo`, header bị thêm `padding-right: 48px` để tránh charm treo góc phải; ở mobile `375px`, cần bổ sung `flex-wrap: wrap; min-width: 0;` để `.subject-status-pill` không tràn viền.
- **`.matrix-mini-card`** (`styles/features/exam.css:28-43`): bổ sung `min-width: 0; overflow-wrap: break-word;` tránh tràn text dài trên màn hình hẹp.

### 2.4. Phương án sửa chuẩn (áp dụng đồng bộ cho cả 3 engine)
Tách cấu trúc DOM thẻ chương thành các tầng độc lập:
```html
<article class="topic-card" style="--topic-bar: ...">
  <!-- Hàng header riêng: Cụm số + nhãn CHƯƠNG trái, Badge trọng tâm phải -->
  <div class="topic-card-top">
    <div class="topic-head-id">
      <div class="topic-index">04</div>
      <span class="topic-code">CHƯƠNG IV</span>
    </div>
    <span class="topic-weight">Không trọng tâm • 0–2 câu/mục (0–4 MCQ)</span>
  </div>

  <!-- Chỉ render nếu có highDifficultyFocus -->
  <div class="topic-focus-row">
    <span class="topic-focus-pill">★ Trọng tâm: ...</span>
  </div>

  <!-- Tiêu đề chương chiếm 100% chiều rộng thẻ -->
  <h3 class="topic-title">Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của nhân dân...</h3>

  <!-- Thanh tiến độ & footer luôn căn đều sát đáy -->
  <div class="topic-progress-box">...</div>
  <div class="topic-card-footer">...</div>
</article>
```
CSS đề xuất:
```css
.topics-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr));
}

.topic-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
  min-width: 0;
}

.topic-head-id {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
  flex: 0 0 auto;
}

.topic-weight {
  white-space: normal;
  min-width: 0;
  max-width: 100%;
  overflow-wrap: break-word;
  line-height: 1.35;
  text-align: left;
  flex: 0 1 auto;
}

.topic-focus-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.topic-focus-pill {
  margin-left: 0;
  white-space: normal;
  max-width: 100%;
  overflow-wrap: break-word;
  line-height: 1.35;
}

.topic-card > h3,
.topic-title {
  width: 100%;
  min-width: 0;
  line-height: 1.42;
  text-wrap: pretty;
  overflow-wrap: break-word;
}

.topic-progress-box {
  margin-top: auto;
}
```
Ở Giai đoạn 2 sẽ kiểm chứng đủ 5 mốc viewport: `1440px`, `1280px`, `900px`, `768px`, `375px–430px`.

---

## 3. Kiến trúc hiệu ứng nền & Nguyên nhân biến mất khi vào chế độ luyện tập

### 3.1. Cơ chế render hiện tại
Theme `atmo` **đã có sẵn** kiến trúc nền cố định toàn trang gắn trực tiếp vào `document.body` (`position: fixed; inset: 0; pointer-events: none; z-index: 0`), nằm **ngoài** các `.view` nên không bị unmount khi chuyển route:
1. **`#atmoPageBackdrop`** (`atmo-background.js`): lớp DOM + SVG tĩnh (mây/veil, aurora nền, đường chân trời, hạt grain) — không có rAF loop.
2. **`#atmoAmbientCanvas`** (`atmo-canvas.js`): Canvas 2D chạy trên **1 vòng lặp `requestAnimationFrame` duy nhất** (`activeLoops === 1`), chuyển đổi renderer theo `data-theme`:
   - **Light:** `atmo-rain-renderer.js` (mưa 4 lớp độ sâu + vệt lướt sáng + mist bokeh motes).
   - **Dark:** `atmo-sky-renderer.js` (sao, cực quang, sao chổi đôi, vệ tinh, sao băng/bolide, đom đóm).
3. **`#atmoHeroCanvas`** (bên trong `#atmoHeroPanorama`, `z-index: 2`): lớp phụ chỉ chạy khi Hero trên màn hình tổng quan còn nhìn thấy (`heroOffscreen === false`).

### 3.2. Ba nguyên nhân khiến hiệu ứng biến mất khi vào luyện tập
1. **Nguyên nhân chính #1 — Xung đột CSS `opacity: 0` (vừa ẩn nền vừa lãng phí GPU):**  
   `src/effects/motion/motion.js` (L418) gắn class `body.motion-focus-mode` mỗi khi người dùng vào `practice`, `exam`, `review`, hoặc `preview`. File `styles/effects/motion.css` (L41–44, nạp **sau** `atmosphere-base.css`) lại đặt cứng:
   ```css
   body.motion-focus-mode #atmoAmbientCanvas {
     opacity: 0;
   }
   ```
   Hệ quả: `#atmoAmbientCanvas` **vẫn chạy vòng lặp rAF 60fps ngầm ở chế độ `study`** nhưng bị ép ẩn hoàn toàn về `opacity: 0`!
2. **Nguyên nhân #2 — Profile `'off'` trên màn Ôn tập & Xem trước:**  
   `src/effects/atmosphere/atmo-config.js` (L155–160) trả về `'off'` cho `view-review` và `view-preview`, làm cả `#atmoPageBackdrop` lẫn `#atmoAmbientCanvas` bị `display: none`.
3. **Nguyên nhân #3 — Glassmorphism chưa phủ đều mọi khung học tập:**  
   `styles/effects/atmosphere-base.css` (L2539–2546) mới áp nền hơi mờ (`--atmo-study-card-bg` + `backdrop-filter: blur(6px)`) cho 5 selector trong `#view-practice` và `#view-exam`, bỏ sót `#view-review`, `#view-preview`, `.passage-panel`, `.review-item-card`, `.essay-study-card`, `.essay-exam-sticky-bar`, `.mp-callout`.

### 3.3. Kiến trúc đồng bộ đề xuất (Tái sử dụng — Không nhân bản — Không rò rỉ)
- **Giữ duy nhất 1 `#atmoPageBackdrop` + 1 `#atmoAmbientCanvas` (`activeLoops === 1`):** không tạo thêm canvas, không unmount/remount khi đổi view `subjects`/`dashboard` ↔ `practice`/`exam`/`review`/`preview`, chuyển cảnh không bị giật hay reset hạt.
- **Sửa `styles/effects/motion.css` L41–44:** thay `opacity: 0` bằng chuyển tiếp độ dịu mượt:
  ```css
  #atmoAmbientCanvas {
    opacity: 1;
    transition: opacity 280ms ease;
  }
  body.motion-focus-mode.atmo-active.atmo-mode-full #atmoAmbientCanvas {
    opacity: var(--atmo-ambient-study-opacity, 0.52);
  }
  ```
  (Chỉ ẩn hoàn toàn về `display: none` khi `mode !== 'full'`, `html.motion-reduced`, `prefers-reduced-motion: reduce`, hoặc khi in/xuất PDF.)
- **Mở rộng `getAmbientProfileForView()`** trong `atmo-config.js` để trả về `'study'` cho cả `view-practice`, `view-exam`, `view-review`, `view-preview`.
- **Điều tiết cường độ trong chế độ `study` (tránh gây xao nhãng khi đọc đề):**
  - **Light (mưa):** mật độ mưa `0.55x`, bokeh motes `0.40x`, giảm alpha vùng đọc trung tâm (`0.30x`) — mưa êm dịu ở hai bên viền, mờ nhẹ phía sau khung câu hỏi.
  - **Dark (sao/thiên thạch):** mật độ sao `0.60x`, aurora cực dịu (`0.32x`), sao băng thưa ở mép ngoài (`6–10s`/lượt); **tạm tắt** Great Comet, Satellite Iridium Flare và Fireball Bolide phân mảnh trong chế độ `study`.
- **Phủ độ đục an toàn + glassmorphism nhẹ (`--atmo-study-card-bg`, alpha `0.94` + `backdrop-filter: blur(8px)`)** cho toàn bộ khung đọc đề ở tất cả các view: `.panel`, `.question-card`, `.review-item-card`, `.passage-panel`, `.exam-topbar`, `.preview-banner`, `.essay-study-card`, `.essay-exam-sticky-bar`, `.mp-skill-row`.
- **An toàn tương tác & hiệu năng:**
  - `pointer-events: none` trên mọi lớp nền trang trí.
  - `visibilitychange` / `document.hidden` tạm dừng vòng lặp rAF sạch sẽ.
  - `@media (prefers-reduced-motion: reduce)` và `html.motion-reduced` tắt animation & giữ nền tĩnh đẹp.
  - **Đồng bộ Light ↔ Dark tức thì:** đọc màu Canvas/sao/thiên thạch từ CSS custom properties (qua helper `refreshThemePalette()` tái tạo offscreen sprite khi đổi theme, không reset vị trí hạt thô bạo và không sót màu cũ).

---

## 4. Kết quả Audit toàn bộ theme `atmo` (Light & Dark)

### 4.1. `[NGHIÊM TRỌNG]` (5 mục)
| # | Vấn đề | File & dòng | Chi tiết & hướng sửa |
|---|---|---|---|
| C1 | **Cascade specificity đè mất màu đáp án Đúng / Sai / Đang chọn** | `styles/effects/atmosphere-base.css` L1884–1904 (Light), L2057–2076 (Dark) | File nạp sau `question-card.css`, selector `body.atmo-active .option-btn` `(0,2,1)` và `[data-theme="dark"] body.atmo-active .option-btn` `(0,3,1)` đè lên `.option-btn.correct`, `.option-btn.wrong`, `.tf-choice-btn.is-chosen`/`.is-right`/`.is-wrong` `(0,2,0)`. Cần thêm `:not(.correct):not(.wrong):not(.is-right):not(.is-wrong):not(.is-chosen)` và khai báo rõ style cho từng trạng thái học tập trong `atmo`. |
| C2 | **Cascade specificity đè mất trạng thái active của nút Sao / Gắn cờ** | `styles/effects/atmosphere-base.css` L1844, L2018 vs `styles/components/buttons.css` L195 | `body.atmo-active .btn-ghost` đè `.btn-ghost[aria-pressed="true"]`, khiến bấm `☆ Đánh dấu sao` / `⚑ Gắn cờ` không nổi bật nền cảnh báo. Cần loại trừ `:not([aria-pressed="true"])` và đồng bộ màu active. |
| C3 | **Nền động bị ẩn hoàn toàn ở chế độ luyện tập dù rAF vẫn chạy** | `styles/effects/motion.css` L41–44 | `body.motion-focus-mode #atmoAmbientCanvas { opacity: 0; }` triệt tiêu hiệu ứng nền trong chế độ `study` và gây lãng phí GPU. Sửa theo mục 3.3. |
| C4 | **Lỗi hiển thị thẻ chương (ép cột `<h3>` & tràn badge `.topic-weight`)** | `subject-dashboard.js` L129–141; `essay-engine.js` L714–724; `math-proof-engine.js` L723–731; `subjects.css` L211–263 | Tách hàng header khỏi tiêu đề chương, cho phép wrap an toàn. Chi tiết tại Phần 2. |
| C5 | **Độ tương phản `--accent` Light theme không đạt WCAG AA** | `styles/effects/atmosphere-base.css` L33 | `--accent: #a66c47` trên `--surface: #f4f8f8` chỉ đạt **4.04:1**, trên `--surface-2: #eaf1f1` chỉ đạt **3.78:1** (< 4.5:1) — ảnh hưởng `.topic-focus-pill`, `.pill-tag`, `.q-context-head`, `.hero-eyebrow`. Tinh chỉnh sang `#8c5230` đạt **5.83:1** (`--surface`), **5.45:1** (`--surface-2`), **5.32:1** (`--accent-soft`). |

### 4.2. `[NÊN SỬA]` (7 mục)
| # | Vấn đề | File & dòng | Chi tiết & hướng sửa |
|---|---|---|---|
| M1 | **Dark theme dùng tím neon chói & glow gắt** | 7 file, tổng **323 dòng** (xem Phần 5) | `#6c5ce7`, `#a89eff`, `#b7adff`, `#c4b5fd` kèm drop-shadow/box-shadow phát sáng tím gây mỏi mắt ban đêm. Thay toàn bộ bằng 1 trong 3 phương án A/B/C ở Phần 6. |
| M2 | **Sót màu xanh cobalt/ice-blue cũ trong Dark `atmo`** | `styles/effects/atmosphere-base.css` L384–385, L807, L963 | `rgba(130, 174, 232, 0.34)` (masthead border), `rgba(158, 192, 224, 0.24)` (pack card ring), `rgba(158, 192, 224, 0.34)` (intensity button ring). Gom về `var(--focus-ring)` / `color-mix(...)`. |
| M3 | **Hardcode màu trong `modals.css` & `base.css`** | `styles/components/modals.css` L295–299, L340–344; `styles/base.css` L154 | `#e2956b` / `rgba(226, 149, 107, ...)` bị viết cứng trong PDF modal Dark theme; `#f1f5f9` viết cứng cho `.katex` Dark mode. Chuyển về `var(--accent)`, `var(--accent-soft)`, `var(--text)`. |
| M4 | **CSS trùng lặp & ghi đè màu nhận diện môn học trên `.subject-card`** | `styles/effects/atmosphere-base.css` L267–272 trùng L1655–1660; L278–285 trùng L2539–2546 | `border-top: 3px solid #6c5ce7` (Light: `#235a50`) ghi đè `var(--subject-accent)` làm mất màu phân biệt từng môn ở Lobby. Xóa rule trùng, giữ `border-top-color: var(--subject-accent, var(--primary))` hoặc viền tinh tế hài hòa. |
| M5 | **Phân tầng bề mặt (elevation) Dark `atmo` quá phẳng** | `styles/effects/atmosphere-base.css` L287–296 | `#09090d` (bg) → `#111219` (surface) → `#171923` (surface-2) chênh sáng quá ít (~3%), khiến `.q-context-box` (`#13141d`) và `.option-btn` (`#111219`) hòa lẫn vào nền card. Các phương án A/B/C nâng bậc luminance rõ ràng và giữ viền 1px êm mắt. |
| M6 | **Chuyển đổi Light ↔ Dark thiếu đồng bộ sprite Canvas & study view** | `src/effects/atmosphere/atmo-transition.js` L48; `atmo-sky-renderer.js` (`sprites.ready = true`) | `canMorphInPlace()` bị chặn trên study view; `sprites` trong sky renderer chỉ build 1 lần đầu tiên. Bổ sung `refreshThemePalette()` đọc token CSS & build lại sprite theo palette Dark mới. |
| M7 | **Thiếu `::selection` & scrollbar cấp trang (`html`/`body`)** | Toàn bộ `styles/` | Chưa có rule `::selection` (mặc định xanh chói OS) và scrollbar cấp trang chưa được theme hóa (lộ thanh cuộn trắng chói trên Windows khi bật Dark Mode). |

### 4.3. `[TỐI ƯU NHẸ]` (4 mục)
| # | Vấn đề | File & dòng | Chi tiết & hướng sửa |
|---|---|---|---|
| L1 | **Thanh tiến độ `.progress-fill` chưa đồng nhất** | `subject-list.js` L242, 286, 333; `essay-engine.js` L730; `math-proof-engine.js` L737 | Inline `style.background` ghi đè gradient của `atmo`, trong khi `subject-dashboard.js` dùng gradient `atmo`. Chuyển sang biến CSS `--progress-accent` để thống nhất. |
| L2 | **Focus ring viết cứng màu** | `styles/effects/atmosphere-base.css` L1799, L1963 | `outline: 2px solid #1d574d` / `#a89eff` thay vì `var(--focus-ring)`. Gom về token để mọi phương án Dark đều có focus ring dịu và rõ. |
| L3 | **Khoảng thở dòng cho dấu tiếng Việt trên heading** | `styles/features/subjects.css` L246–251 | `Lora` + `Be Vietnam Pro` hỗ trợ tốt tiếng Việt; nâng `line-height` của `.topic-card h3` từ `1.38` lên `1.42` để dấu mũ/nặng (`ệ`, `ộ`, `ử`, `ẵ`) không chạm sát dòng liền kề khi ngắt 2–3 dòng. |
| L4 | **Shadow & hiệu ứng hover trên thẻ** | `styles/features/subjects.css` L204; `styles/effects/motion.css` L359 | Nút trong `atmo` đã chuyển sang flat modern mượt mà; cần hạ độ gắt shadow hover của `.topic-card` và `.subject-card` trong Dark mode (không phát sáng viền accent chói). |

### 4.4. Kiểm chứng tương phản WCAG AA của bảng màu `atmo` hiện tại
| Cặp màu | Light hiện tại | Trạng thái | Dark hiện tại | Trạng thái |
|---|---:|---|---:|---|
| `--text` trên `--bg` | 12.41:1 | PASS | 17.62:1 | PASS |
| `--text` trên `--surface` | 14.07:1 | PASS | 16.56:1 | PASS |
| `--text-2` trên `--surface` | 9.53:1 | PASS | 10.96:1 | PASS |
| `--muted` trên `--surface` | 5.85:1 | PASS | 5.73:1 | PASS |
| `--muted` trên `--surface-3` | 4.90:1 | PASS | 4.79:1 | PASS |
| `--on-primary` trên `--primary` | 9.02:1 | PASS | 4.86:1 | PASS |
| `--primary-text` trên `--surface` | 8.68:1 | PASS | 9.28:1 | PASS |
| **`--accent` trên `--surface`** | **4.04:1** | **FAIL (< 4.5:1)** | 10.12:1 | PASS |
| **`--accent` trên `--surface-2`** | **3.78:1** | **FAIL (< 4.5:1)** | 9.48:1 | PASS |
| `--success` / `--danger` / `--warning` trên `--surface` | 6.66 / 7.49 / 6.35 | PASS | 12.25 / 9.88 / 12.95 | PASS |

---

## 5. Danh sách vị trí màu tím neon / glow bị hardcode (323 dòng trên 7 file)

Kết quả quét tự động toàn bộ `styles/effects/atmosphere-*.css` và `src/effects/atmosphere/*.js` (bao gồm cả mã hex bên trong SVG data-URI):

| File | Số dòng có màu tím/glow | Dải dòng | Mã màu tím / neon / glow tiêu biểu | Vai trò |
|---|---:|---|---|---|
| `styles/effects/atmosphere-base.css` | **75** | L178–2550 | `#6c5ce7`, `#5b4bd6`, `#4f3fc4`, `#7c6ef0`, `#8f80f5`, `#8f84e8`, `#a89eff`, `#b7adff`, `#c4b5fd`, `#dcd6ff`, `#e4ddff`, `#1b192e`, `#1d1a33`, `rgba(114,92,214,*)`, `rgba(140,124,245,*)`, `rgba(168,158,255,*)`, SVG data-URI `%23b7adff`/`%23c8c2fa`/`%234c3fb8` | Token chính Dark, aurora nền, drop-shadow/box-shadow glow (L723, 1076, 1446, 1519, 1697, 2190), button/option/seg-btn/progress/footer, morph veil (L2550–2558) |
| `src/effects/atmosphere/atmo-widgets.js` | **123** | L948–2539 | `#6c5ce7`, `#8b7cf6`, `#8c7cf6`, `#a99cf7`, `#b7adff`, `#c4b5fd`, `#5e4cc4`, `#5f4ed4`, `#423780`, `#19172c`, `#1a1730`, `#221e3a`, `#242040` | SVG trang trí Dark: Logo ornament, Topbar pendants, Subject Card cornice rim & 6 charms, Orrery progress widget, Footer celestial diorama |
| `src/effects/atmosphere/atmo-scenes.js` | **61** | L97–1440 | `#6c5ce7`, `#8a63f0`, `#5c3ec4`, `#7c5ee0`, `#7c6ee6`, `#453288`, `#423676`, `#524494`, `#a99cf7`, `#b7adff`, `#c4b5fd`, `#9b96c8`, `#262448`, `#2b264e` | SVG Hero Dark (Alpine Observatory Terrace): floor glow, aurora, nebula, horizon haze, Saturn, armillary sphere, telescope accents |
| `src/effects/atmosphere/atmo-route-transition.js` | **56** | L428–2330 | `#a89eff`, `#c4b5fd`, `#ede9fe`, `rgba(108,92,231,*)`, `rgba(196,181,253,*)`, `rgba(140,108,240,*)`, `rgba(148,128,246,*)`, `rgba(156,138,245,*)` | Dark Celestial Flyby: star-chart, comet coma/jets, plasma filaments, shards *(Lưu ý: L428–462 là hoa Morning Glory của Light Rainwave — giữ nguyên, chỉ đổi phần Dark từ L892 trở đi)* |
| `src/effects/atmosphere/atmo-sky-renderer.js` | **6** *(+ mảng aurora)* | L26, 137–143, 165–171, 647–665, 802–803 | `#c4b5fd`, `#b9a6f5`, `rgba(108,92,231,0.068)`, `rgba(122,86,212,0.16)`, `rgba(86,62,168,0.088)`, cộng cyan điện tử `28,232,160` / `56,174,236` | Sao, nebula, cực quang silk curtain, horizon airglow |
| `src/effects/atmosphere/atmo-canvas.js` | **1** | L77 | `#b7adff`, `#8b7cf6` | Mảng `DARK_CELEB_COLORS` (hiệu ứng hoàn thành bài thi) |
| `src/effects/atmosphere/atmo-background.js` | **1** | L106 | `#8c90b8` | Viền dãy núi chân trời Dark |

### Chiến lược gom về CSS Custom Properties (Single Source of Truth)
Định nghĩa tập token thống nhất bên trong `[data-theme="dark"] body.atmo-active` ở `styles/effects/atmosphere-base.css`:
- UI Tokens: `--bg`, `--surface`, `--surface-2`, `--surface-3`, `--border`, `--border-strong`, `--text`, `--text-2`, `--muted`, `--primary`, `--primary-hover`, `--primary-text`, `--on-primary`, `--primary-soft`, `--focus-ring`, `--accent`, `--accent-soft`, `--accent-border`, `--success*`, `--danger*`, `--warning*`.
- Theme Effect Tokens:
  - `--atmo-dk-glow-rgb` (dùng cho viền bóng cực dịu, thay thế glow tím)
  - `--atmo-sky-top`, `--atmo-sky-mid`, `--atmo-sky-horizon`
  - `--atmo-sky-star-1` .. `--atmo-sky-star-4`
  - `--atmo-sky-meteor-core`, `--atmo-sky-meteor-tail`
  - `--atmo-sky-aurora-1`, `--atmo-sky-aurora-2`
  - `--atmo-horizon-fill-far`, `--atmo-horizon-fill-near`, `--atmo-horizon-stroke`
  - `--atmo-svg-accent`, `--atmo-svg-accent-soft`, `--atmo-svg-metal`, `--atmo-svg-deep`
- Các module JS (`atmo-sky-renderer.js`, `atmo-canvas.js`, `atmo-route-transition.js`) đọc token qua `getComputedStyle(document.body)` thông qua helper cache & tự cập nhật khi `data-theme` thay đổi.
- Các SVG inline (`atmo-scenes.js`, `atmo-widgets.js`, `atmo-background.js`) sử dụng `var(--atmo-svg-*)` và giảm tối đa `drop-shadow` phát sáng.

---

## 6. Đề xuất & So sánh 3 Phương án Dark Theme

Cả 3 phương án đều **loại bỏ hoàn toàn tím neon** và **tránh xanh cobalt chói**, đồng thời đã được tinh chỉnh nhẹ và kiểm chứng **100% cặp chữ/nền đạt chuẩn WCAG AA ≥ 4.5:1** (kể cả `--muted` trên `--surface-3` và chữ trên nút solid).

### 6.1. Bảng token chi tiết
| Token | Phương án A — Rừng thông đêm *(Sage)* ⭐ | Phương án B — Đèn bàn & Xám đá *(Amber)* | Phương án C — Sương đêm mùa đông *(Slate-Teal)* |
|---|---|---|---|
| `--bg` | `#0F1413` | `#121417` | `#10151A` |
| `--surface` | `#161D1B` | `#191C20` | `#171E25` |
| `--surface-2` | `#1D2623` | `#21252B` | `#1F2831` |
| `--surface-3` | `#25302C` | `#2A2F37` | `#283440` |
| `--topbar-glass` | `rgba(15, 20, 19, 0.90)` | `rgba(18, 20, 23, 0.90)` | `rgba(16, 21, 26, 0.90)` |
| `--atmo-study-card-bg` | `rgba(22, 29, 27, 0.94)` | `rgba(25, 28, 32, 0.94)` | `rgba(23, 30, 37, 0.94)` |
| `--border` | `#26322E` | `#2A2F36` | `#25313C` |
| `--border-strong` | `#374741` | `#3C434D` | `#364756` |
| `--text` | `#E6EBE9` | `#ECE8E0` | `#E4E9ED` |
| `--text-2` | `#BCC8C3` | `#C9C3B8` | `#BAC5CE` |
| `--muted` | `#93A39C` | `#9D988F` *(chỉnh từ `#9B968D`)* | `#93A3AF` *(chỉnh từ `#8E9DA8`)* |
| `--primary` (nút CTA) | `#366859` | `#8C6B3F` | `#365F75` |
| `--primary-hover` | `#2D594C` | `#785B34` | `#2D5164` |
| `--on-primary` | `#F4F9F7` | `#FDFBF7` | `#F5F9FC` |
| `--primary-text` | `#89B5A3` *(sage)* | `#CFB082` *(amber)* | `#8EB2C6` *(slate-teal)* |
| `--primary-soft` | `rgba(130, 168, 152, 0.14)` | `rgba(200, 168, 122, 0.14)` | `rgba(127, 161, 179, 0.14)` |
| `--focus-ring` | `#82A898` | `#C8A87A` | `#7FA1B3` |
| `--accent` (phụ / trọng tâm) | `#C8A97B` *(cát ấm)* | `#88A8A0` *(xô thơm dịu)* | `#C7A87E` *(vàng cát trầm)* |
| `--accent-soft` | `rgba(200, 169, 123, 0.12)` | `rgba(136, 168, 160, 0.13)` | `rgba(199, 168, 126, 0.12)` |
| `--accent-border` | `rgba(200, 169, 123, 0.34)` | `rgba(136, 168, 160, 0.34)` | `rgba(199, 168, 126, 0.34)` |
| `--success` / `solid` / `on` | `#7CC49E` / `#317854` / `#F2FAF6` | `#82BFA0` / `#327756` / `#F3FAF6` | `#7CC2A4` / `#2F785D` / `#F2FAF7` |
| `--success-bg` / `border` | `rgba(61,139,99,0.15)` / `#4A9970` | `rgba(58,134,96,0.15)` / `#4D9873` | `rgba(55,130,104,0.15)` / `#48977A` |
| `--danger` / `solid` / `on` | `#E29098` / `#A6424F` / `#FFF5F6` | `#E39097` / `#A8434E` / `#FFF5F6` | `#E2919B` / `#A64451` / `#FFF5F6` |
| `--danger-bg` / `border` | `rgba(181,74,87,0.15)` / `#BF5C68` | `rgba(179,75,86,0.15)` / `#C05E68` | `rgba(180,76,89,0.15)` / `#BE5D6A` |
| `--warning` / `solid` / `on` | `#DDB872` / `#B5893E` / `#14110B` | `#E0BC74` / `#B88B3D` / `#15120C` | `#DDB874` / `#B58A3E` / `#14110B` |
| `--warning-bg` / `border` | `rgba(201,158,76,0.15)` / `#C49B52` | `rgba(208,164,78,0.15)` / `#C79E50` | `rgba(201,158,76,0.15)` / `#C49B52` |
| **Nền bầu trời (Canvas/Hero)** | `#0B100F → #131C19` | `#0E1013 → #171A1F` | `#0B1015 → #141D25` |
| **Màu sao** | `#E6EFEA`, `#BFD8CE`, `#E5D6B8`, `#9BC2B2` | `#F0ECE3`, `#DFC9A4`, `#C7D0D8`, `#E4D8C5` | `#E4EDF3`, `#BDD2DF`, `#E6D7BC`, `#9BBCC9` |
| **Màu thiên thạch** | Vệt bạc-xô thơm & vàng cát rất nhẹ | Vệt hổ phách-kem dịu & ánh trăng ấm | Vệt bạc-xanh thép trầm (không cobalt rực) |
| **Cực quang (Aurora)** | Rêu thông & sương bạc (`opacity 0.05–0.10`) | Sương ấm & sage rất mỏng (`opacity 0.04–0.08`) | Sương thép & rêu nhạt (`opacity 0.05–0.10`) |

### 6.2. Kiểm chứng độ tương phản WCAG AA của 3 phương án
| Cặp màu | Phương án A | Phương án B | Phương án C | Ngưỡng chuẩn |
|---|---:|---:|---:|---|
| `--text` trên `--bg` | **15.42:1** | **15.10:1** | **15.01:1** | ≥ 4.5:1 (PASS) |
| `--text` trên `--surface` | **14.22:1** | **13.99:1** | **13.75:1** | ≥ 4.5:1 (PASS) |
| `--text-2` trên `--surface` | **9.94:1** | **9.75:1** | **9.58:1** | ≥ 4.5:1 (PASS) |
| `--muted` trên `--surface` | **6.49:1** | **5.96:1** | **6.48:1** | ≥ 4.5:1 (PASS) |
| `--muted` trên `--surface-3` | **5.18:1** | **4.69:1** | **4.89:1** | ≥ 4.5:1 (PASS) |
| `--on-primary` trên `--primary` | **6.02:1** | **4.74:1** | **6.50:1** | ≥ 4.5:1 (PASS) |
| `--primary-text` trên `--surface` | **7.51:1** | **8.29:1** | **7.47:1** | ≥ 4.5:1 (PASS) |
| `--accent` trên `--surface` | **7.68:1** | **6.64:1** | **7.47:1** | ≥ 4.5:1 (PASS) |
| `--success` / `--danger` / `--warning` trên `--surface` | 8.36 / 7.08 / 9.12 | 8.07 / 7.08 / 9.46 | 8.10 / 7.01 / 8.95 | ≥ 4.5:1 (PASS) |
| `--on-success` / `--on-danger` / `--on-warning` trên solid | 5.01 / 5.59 / 5.93 | 5.07 / 5.49 / 6.05 | 4.99 / 5.51 / 5.98 | ≥ 4.5:1 (PASS) |

### 6.3. Đánh giá & Khuyến nghị
- **⭐ Khuyến nghị chính: Phương án A — Rừng thông đêm (Muted Forest / Sage)**  
  - **Đồng điệu tuyệt đối với Light theme hiện tại** (Misty Veranda dùng xanh thông `#23504e` & nền sương `#e2ebeb` → chuyển sang đêm là rừng thông than ánh lục `#0F1413` & xanh xô thơm `#82A898`, cảm giác cùng một thế giới ngày/đêm tự nhiên nhất).
  - **Độ tương phản tốt nhất ở mọi tầng:** `--muted` trên `--surface-3` đạt **5.18:1** (cao nhất trong 3 phương án), chữ trên nút CTA đạt **6.02:1**.
  - **Tách bạch màu học tập rõ ràng:** xanh xô thơm dịu của UI tách biệt tốt với đỏ trầm (Sai), vàng cát (Cảnh báo/Sao) và xanh lá rõ hơn một bậc (Đúng).
- **Khi nào nên chọn Phương án B (Warm Slate & Soft Amber):** nếu bạn thích cảm giác đọc sách dưới ánh đèn bàn ấm vàng, giảm tối đa ánh sáng xanh khi ôn thi khuya.
- **Khi nào nên chọn Phương án C (Muted Slate-Teal):** nếu bạn thích giữ trọn chất "Đài thiên văn đêm sương lạnh" nhưng êm mắt hơn hẳn tông tím neon hiện tại.

---

## 7. Danh sách công việc dự kiến cho Giai đoạn 2 (Chờ duyệt)
1. **Sửa triệt để thẻ chương & overflow:** cập nhật DOM tại `subject-dashboard.js`, `essay-engine.js`, `math-proof-engine.js` và CSS tại `styles/features/subjects.css`, `styles/features/exam.css`, `styles/effects/atmosphere-base.css`.
2. **Đồng bộ hiệu ứng nền sang chế độ luyện tập:** gỡ `opacity: 0` tại `styles/effects/motion.css`, mở rộng profile `'study'` cho `view-review`/`view-preview` tại `atmo-config.js`, điều tiết mật độ mưa/sao/thiên thạch trong `atmo-rain-renderer.js` & `atmo-sky-renderer.js`, phủ glassmorphism độ đục cao cho mọi khung đọc đề.
3. **Áp dụng bảng màu Dark Theme đã chọn (A/B/C):** gom toàn bộ 323 dòng màu tím neon/glow về CSS custom properties trên 7 file `atmo`, giảm glow gắt, đồng bộ SVG & Canvas với `refreshThemePalette()`.
4. **Sửa lỗi audit (C1–C5, M2–M7, L1–L4):** sửa specificity trạng thái đáp án Đúng/Sai & nút Sao/Cờ, nâng `--accent` Light lên `#8c5230`, xóa rule trùng trên `.subject-card`, thêm `::selection` & scrollbar cấp trang, đồng bộ `--progress-accent` và `--focus-ring`.
5. **Kiểm chứng:** rà soát 5 mốc viewport (`1440`, `1280`, `900`, `768`, `375–430px`), chuyển qua lại `Tổng quan ↔ Luyện tập` và `Light ↔ Dark` nhiều lần (1 vòng lặp rAF duy nhất, không kẹt click, không lỗi console).

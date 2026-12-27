# ZINCATE — ATMO UPGRADE RESEARCH & MASTER IMPLEMENTATION PROMPT

## Mục tiêu

Nâng cấp toàn diện hệ thống **Atmo** để đạt chất lượng thị giác ngang hoặc vượt hệ thống Xmas của Zincate. Phạm vi bắt buộc:

1. Hiệu ứng mưa đọng trên cửa kính (rain on glass).
2. Hiệu ứng mưa rơi ngoài khung kính (falling rain).
3. Bầu trời đêm (night sky).
4. Background Atmosphere ở cả Light Theme và Dark Theme.
5. Thanh chọn/chuyển theme pack giữa **Atmo** và **Xmas**.

Đây không phải yêu cầu thêm thật nhiều particle hay animation. Mục tiêu là **tăng tính chân thực, chiều sâu không gian, sự liên kết giữa các lớp hình ảnh, nhịp chuyển động và độ hoàn thiện nghệ thuật**.

---

# PHẦN A — KIỂM TOÁN MÃ NGUỒN HIỆN TẠI

## A1. Kiến trúc đã có và phải được bảo toàn

Dự án Zincate hiện chạy theo mô hình **Classic Script + IIFE**, không có bundler, không có npm dependencies và phải tiếp tục hỗ trợ `file://` lẫn GitHub Pages.

Các thành phần Atmo hiện tại:

- `src/effects/atmosphere/atmo-config.js`: trạng thái, cấu hình, quality tier và helper.
- `src/effects/atmosphere/atmo-scenes.js`: dựng SVG scene Light/Dark, hero panorama, rain backdrop, micro-life.
- `src/effects/atmosphere/atmo-canvas.js`: Canvas simulation, particle pools, rain/glass/trickles, star/comet renderers, adaptive quality và một RAF loop.
- `src/effects/atmosphere/atmo-widgets.js`: gắn nút Atmo/Xmas, menu chọn pack, mức hiệu ứng và Reduced Motion.
- `src/effects/atmosphere/index.js`: điều phối trạng thái, scene, Canvas, route/theme transition.
- `src/effects/theme-manager.js`: facade lựa chọn Atmo/Xmas và mức hiệu ứng; lưu lựa chọn.
- `styles/effects/atmosphere-base.css`: palette, page/hero layout, menu.
- `styles/effects/atmosphere-motion.css`: keyframes và quy tắc chuyển động.
- `styles/main.css`: thứ tự import CSS và cache version.
- `index.html`: thứ tự tải script và cache version.

**Không viết lại hệ thống theme manager. Không sửa hiệu ứng Xmas để ép Atmo đẹp hơn. Không phá API công khai hiện tại.**

## A2. Những điểm mã nguồn hiện đã làm tốt

- Canvas đã có 3 quality tier `high/mid/low`, giới hạn DPR, particle pool được cấp phát trước và adaptive step-down theo frame time.
- Canvas đang dùng **một vòng `requestAnimationFrame`** cho ambient background, hero và celebration canvas. Đây là kiến trúc cần giữ.
- Hero có SVG phân lớp: background SVG → hero Canvas → foreground SVG → nội dung chữ.
- Có `IntersectionObserver` để dừng cập nhật hero khi ra khỏi vùng nhìn.
- Có Page Visibility handling, `prefers-reduced-motion`, chế độ `full/static/off`, quiet/study mode và print safety.
- Có sprite Canvas vẽ sẵn cho một số giọt nước/ngôi sao/sao chổi, tránh dựng lại toàn bộ gradient phức tạp trong mỗi frame.
- Mưa đã được chia thành ba lớp tốc độ; giọt nước đã có giai đoạn lớn dần và kích hoạt water trickle; trickle hiện có cơ chế dừng–trượt (stick-slip) sơ khai.

Không được bỏ các ưu điểm này khi nâng cấp.

## A3. Các điểm yếu cụ thể cần giải quyết

### 1. Mưa đọng trên cửa kính

Trong `atmo-canvas.js`, `drawDropSprite()` chỉ chọn giữa ba sprite `dropSm/dropMd/dropLg`. Các giọt vì thế dễ có cảm giác là những hình giọt giống nhau được phóng to/thu nhỏ. Sprite có highlight và shading, nhưng chưa tạo được cảm giác **cảnh phía sau bị khúc xạ qua một thấu kính nước**.

Các giọt được tăng bán kính, sau đó kích hoạt trickle rồi được đặt lại. Còn thiếu rõ rệt:

- biến dạng hình học tự nhiên và bất đối xứng giữa các giọt;
- mật độ không gian có chủ đích thay vì cảm giác phân bố ngẫu nhiên đồng đều;
- giọt nhỏ tụ lại thành giọt lớn/coalescence;
- giọt bám trên kính, tích tụ rồi trượt theo nhịp tự nhiên;
- độ dày vệt nước, mép sáng và vùng nền bị bóp méo/nhòe qua giọt;
- sự khác nhau giữa giọt gần mắt và giọt ở lớp kính xa.

**Yêu cầu kiến trúc:** hiệu ứng giọt đọng phải gắn với mặt kính trong hero/panorama. Không rải các giọt kính lớn khắp toàn bộ viewport như thể toàn bộ màn hình đều là một tấm kính, đặc biệt phía trên nội dung học tập.

### 2. Mưa rơi

`renderLightGlassPool()` đã có ba lớp tốc độ, chiều dài và opacity. Tuy nhiên, các vệt mưa vẫn có vector xiên khá đồng nhất; gió chủ yếu là một giá trị chung theo thời gian. Mưa có thể tạo cảm giác “các nét xiên chạy xuống” thay vì một khối khí tượng có chiều sâu.

Cần cải thiện:

- tương quan hợp lý giữa kích thước, tốc độ, chiều dài, độ mờ và độ tương phản;
- từng giọt có sai khác nhỏ về hướng/pha để tránh các đường song song;
- gió có gust êm và thay đổi nhẹ theo vị trí, không làm tất cả hạt đổi hướng cùng lúc;
- phân lớp xa–trung–gần có parallax rõ nhưng không phô;
- vùng mưa dày hơn ở ngoài cửa kính, dịu dần khi chạm vùng nội dung;
- một số hạt lớn có vệt kéo dài và splash rất nhỏ ở bậu/cạnh kính, không biến mọi giọt thành splash.

### 3. Bầu trời đêm

Dark hero đã có aurora, nebula, núi xa, sao, mặt trăng, Saturn, chòm sao, ba shooting-star SVG và UFO. Canvas cũng có starfield cùng hệ comet/meteor. Tuy nhiên, cần tránh hiểu “đẹp hơn” là tăng số sao hoặc tăng số meteor.

Điểm cần chỉnh:

- phân bố sao cần có cấp độ sáng và cụm tự nhiên; phần lớn sao phải nhỏ, mờ, một tỷ lệ rất nhỏ mới có glow/flare;
- shooting star phải là sự kiện hiếm có nhịp, không để bầu trời liên tục có comet lớn;
- aurora cần tạo thành dải sáng mềm có chiều sâu và chuyển động chậm, không chỉ là hai mảng màu phẳng;
- có phân lớp không gian rõ: nền trời/airglow → nebula/aurora → sao xa → sao sáng/meteor → đường chân trời;
- tương phản phải đủ tinh tế để không lấn át nội dung, nhất là vùng chữ và card.

### 4. Background Atmo Light/Dark

Trong `atmosphere-base.css`, `--atmo-page-glow` hiện chủ yếu là một số radial-gradient tĩnh. Canvas ambient xử lý hạt mưa hoặc sao/comet, nhưng background cấp trang chưa được phát triển thành một **lớp atmosphere có bản sắc riêng**.

Đây là một trong các nguyên nhân chính khiến Atmo có thể trông như một hero minh họa đẹp đặt trên nền trang khá thông thường, trong khi Xmas tạo cảm giác theme phủ xuyên suốt hơn.

Cần thiết kế background theo hai ngôn ngữ khác nhau:

- **Light:** không khí ngày mưa sau lớp kính, sương mỏng, ánh sáng tản qua mây, các lớp xanh xám/teal/moss thật nhẹ, mưa xa rất mảnh và vài điểm phản sáng. Tránh background trắng phẳng hoặc quá xanh lạnh.
- **Dark:** trời đêm xanh than, airglow, dải aurora/nebula cực mềm, lớp sao xa thưa, ánh xanh phản chiếu thấp ở đường chân trời. Tránh phủ cả trang bằng các đốm sáng mạnh hoặc neon tím/xanh quá bão hòa.

Background trang phải được chia cường độ theo ngữ cảnh:

- lobby/subject dashboard: bản đầy đủ;
- practice/exam: giảm mạnh độ tương phản và chuyển động;
- review/preview/essay/math-proof: theo quiet profile hiện có, không tự ý bật lại hiệu ứng;
- static/off/reduced-motion: tuân thủ chính xác hợp đồng hiện tại.

### 5. Thanh chọn theme Atmo/Xmas

`atmo-widgets.js` hiện dựng menu dạng dropdown văn bản với hai lựa chọn pack, ba mức hiệu ứng và Reduced Motion. Logic hoạt động được nhưng giao diện còn quá tiện ích, thiếu cảm giác đây là bộ chọn hai thế giới thị giác.

Cần nâng cấp mặt UI, nhưng giữ nguyên hành vi và facade:

- `ZINCATE_THEME.getPack()` / `setPack()`;
- `ZINCATE_THEME.getMode()` / `setMode()`;
- localStorage key và semantics hiện tại;
- đồng bộ icon, trạng thái `aria-checked`, menu keyboard navigation, Escape, click-outside và focus return.

Menu nên có hai preview card có artwork thu nhỏ: **Atmo — Nhà kính ngày mưa / Đài thiên văn đêm** và **Xmas — Làng tuyết / Đêm Noel**. Card đang chọn phải có trạng thái rõ và tinh tế. Ba mức `Đầy đủ / Tĩnh / Tắt` nên trình bày ngắn gọn, dễ quét; Reduced Motion là tùy chọn accessibility riêng, không được nhầm với mức hiệu ứng.

---

# PHẦN B — NGHIÊN CỨU MÃ NGUỒN MỞ VÀ KỸ THUẬT NÊN ÁP DỤNG

## B1. Rain on glass: học từ shader, không bê nguyên thư viện

Nguồn tham khảo chính:

- `SardineFish/raindrop-fx` — WebGL2, MIT: https://github.com/SardineFish/raindrop-fx
- Demo: https://sardinefish.github.io/raindrop-fx/
- `jeantimex/raindrop` — nghiên cứu WebGPU/fragment-shader: https://github.com/jeantimex/raindrop
- Codrops, *Rain & Water Effect Experiments*: https://tympanus.net/codrops/2015/11/04/rain-water-effect-experiments/

Kỹ thuật hữu ích:

1. **Grid jitter / stratified placement:** chia không gian thành ô nhỏ, mỗi ô có xác suất chứa giọt và dịch vị trí ngẫu nhiên. Cách này tạo mật độ đều tương đối nhưng không thành lưới cứng, tránh cụm dày bất thường và tránh phân bố ngẫu nhiên quá loãng.
2. **Stick–slide / sawtooth motion:** giọt tích tụ chậm, giữ lại một nhịp, sau đó trượt nhanh; không dùng vận tốc đều từ đầu đến cuối.
3. **Coalescence:** giọt nhỏ gần nhau có thể nhập thành giọt lớn theo ngưỡng khoảng cách/khối lượng, đồng thời bảo toàn diện tích tương đối.
4. **Surface normal & refraction:** hình giọt đóng vai trò thấu kính nhỏ; gradient bề mặt tạo normal, normal làm lệch tọa độ lấy màu nền. Kèm rim-light và specular highlight để giọt có thể tích.
5. **Trail mask:** vệt nước theo sau không chỉ là đường line; vùng vệt có thể tăng blur nhẹ và thay đổi độ sáng/nền.
6. **Multi-scale droplets:** giọt lớn sắc nét ở mặt kính, các giọt rất nhỏ và mờ hơn ở lớp nền.

`raindrop-fx` là lựa chọn tham khảo kỹ thuật tốt nhưng tích hợp dạng package có thể yêu cầu bundler; dự án Zincate hiện không có build step. Không thêm npm dependency chỉ để có hiệu ứng này. Có thể:

- triển khai một WebGL2 renderer nhỏ, inline shader, chỉ dùng cho lớp kính hero nếu kiểm tra được context và texture;
- hoặc ưu tiên Canvas2D fallback nâng cấp với lens-like rendering, sprite/Path2D cache, state-based motion;
- nếu thêm WebGL2, bắt buộc fallback tự động về Canvas2D khi `webgl2` không khả dụng hoặc context bị mất.

**Không sao chép nguyên mã từ các repo chỉ để đạt demo giống hệt.** Với Codrops RainEffect, trang dự án ghi rõ điều kiện tích hợp/xây dựng dựa trên và giới hạn không phân phối lại nguyên trạng. Dùng như tài liệu nghiên cứu thuật toán; mọi đoạn code lấy trực tiếp phải kiểm tra điều khoản cấp phép cụ thể.

## B2. Falling rain: particle system có phân bố vật lý

Nguồn học:

- RainyDay.js: https://mubaidr.github.io/rainyday.js/
- Source fork/implementation: https://github.com/HelianXJ/rainydayJs
- Codrops RainEffect: https://github.com/codrops/RainEffect

Không cần thay engine hiện tại bằng RainyDay.js. Chỉ lấy ý tưởng về nhiều tầng, gravity, gravity variance, collision/merge và pause/resume. Thiết kế mới nên dùng:

- 3 hoặc 4 depth bands;
- mỗi particle có `vx`, `vy`, `length`, `width`, `alpha`, `phase`, `windResponse`, `depth`;
- tốc độ và độ dài liên hệ với depth, nhưng không tuyến tính tuyệt đối;
- wind field gồm gust chậm + perturbation nhỏ theo vị trí;
- render theo batch từng layer để giảm đổi Canvas state;
- splash chỉ xuất hiện tại vùng bậu/cạnh mái kính và có giới hạn pool.

Không dùng collision O(n²) cho toàn bộ hạt. Nếu cần giọt tương tác, chỉ kiểm tra trong spatial grid hoặc chỉ bật cho nhóm giọt lớn trên kính.

## B3. Night sky / aurora: dùng lớp CSS/SVG tĩnh + chuyển động GPU-friendly

Nguồn tham khảo:

- `LunarLogic/auroral` — CSS gradients, MIT: https://github.com/LunarLogic/auroral
- `kmikeym/motion-backgrounds` — ví dụ background pure CSS/SVG, CC0: https://github.com/kmikeym/motion-backgrounds
- `anupamraj176/my-constellation-bg` — star clusters, parallax, pause/resume, vanilla JS: https://github.com/anupamraj176/my-constellation-bg

Kỹ thuật nên rút ra:

- aurora gồm các dải gradient mềm độc lập, lệch pha chuyển động;
- stars có magnitude distribution, không dùng cùng bán kính/alpha;
- dùng cụm sao/chòm sao có chủ đích, không phủ đều như bụi;
- parallax cực nhỏ theo pointer chỉ ở fine-pointer desktop và phải tắt trên touch/reduced-motion;
- keyframe ưu tiên `transform` và `opacity`; không animate `filter: blur()`, box-shadow lớn hoặc background-position trên toàn viewport liên tục;
- static background được cache, chỉ những thành phần thực sự động mới cần update.

Không nhồi thêm 800 sao chỉ vì một repository demo có 800 sao. Chất lượng đến từ phân cấp độ sáng, composition và motion timing, không phải số lượng.

## B4. Canvas performance

Nguồn chuẩn:

- MDN, *Optimizing canvas*: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- MDN, *Page Visibility API*: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
- MDN, *Using media queries for accessibility*: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility

Áp dụng trực tiếp:

- cache/prerender các primitive lặp lại lên offscreen canvas hoặc ImageBitmap;
- dùng nhiều layer canvas khi nội dung tĩnh và động có tần suất cập nhật khác nhau;
- batch draw calls theo style/layer, tránh đổi fill/stroke/composite state quá thường xuyên;
- hạn chế `shadowBlur`; dùng sprite glow đã prerender;
- chỉ redraw phần cần thiết khi kiến trúc cho phép;
- giữ DPR cap theo quality tier, không render fullscreen ở native DPR 3–4 trên mobile;
- pause khi tab hidden; giữ IntersectionObserver cho hero;
- tôn trọng `prefers-reduced-motion` và setting giảm chuyển động nội bộ.

Hiện tại Zincate đã có nhiều tối ưu này. Nhiệm vụ là đo và cải thiện, không viết thêm một engine độc lập cạnh engine cũ.

---

# PHẦN C — ART DIRECTION ĐỀ XUẤT

## C1. Light Theme — “Misty Rain Conservatory”

Cảm giác: một nhà kính thanh lịch trong ngày mưa, nhìn ra thung lũng xa; ánh sáng dịu sau lớp mây, bề mặt kính lạnh, cây xanh ẩm và vài điểm phản quang ấm.

### Cửa kính

- Cửa kính phải được đọc như một mặt phẳng nằm giữa người xem và cảnh ngoài trời.
- Thêm một lớp sheen mỏng, phản xạ cửa sổ rất nhẹ ở góc; không phủ trắng toàn bộ kính.
- Giọt nước có nhiều hình thái: micro beads, giọt bám hình cầu, giọt méo dài, giọt nhập và giọt trượt.
- Không để tất cả giọt đều có highlight ở cùng góc/cùng hình dạng.
- Một vài giọt lớn tạo distortion nhận thấy được nhưng không làm nền biến dạng quá mạnh.
- Các đường rivulet có bề rộng, opacity và độ cong thay đổi; có đoạn gần như biến mất, đoạn phản sáng ngắn.

### Mưa ngoài kính

- 3 lớp xa/trung/gần, góc xiên không đồng nhất tuyệt đối.
- Xa: nét mảnh, ngắn, mờ, tốc độ cảm nhận thấp.
- Trung: lớp mưa chính, nhịp rõ, opacity vừa.
- Gần: một số vệt dài và đậm hơn, nhưng rất ít.
- Gió đổi theo gust êm; không rung lắc hoặc đổi hướng đột ngột.
- Thêm 1–2 nhịp mưa dày lên rồi dịu xuống, chu kỳ lệch nhau để không tạo cảm giác loop cứng.

### Background toàn trang

- Duy trì nền màu sáng dịu, nhưng thêm cloud veil / mist band / light bloom ở một vài vùng lớn.
- Có thể dùng 2–3 pseudo-layers với radial-gradient/linear-gradient có màu dịu, dịch rất chậm.
- Bổ sung texture hạt cực nhẹ để tránh cảm giác gradient phẳng; texture nên tile/cache chứ không chạy filter nặng.
- Những vùng dưới chữ/card phải giảm tương phản.
- Có thể có một đường silhouette đồi xa ở sát đáy trang chủ, cực mờ; không tạo phong cảnh cạnh tranh với hero.

## C2. Dark Theme — “Alpine Observatory Night”

Cảm giác: đài thiên văn trên cao, trời đêm sâu, không gian tĩnh, aurora xa và những vì sao có cấp độ sáng rõ ràng.

### Bầu trời

- Giữ nhận diện mái vòm, kính thiên văn, núi xa, Saturn và constellation hiện có.
- Làm sky gradient sâu hơn theo chiều dọc: blue-black ở đỉnh, xanh navy/teal rất nhẹ gần đường chân trời.
- Aurora chia thành 2–3 dải mỏng, translucent, khác pha và khác tốc độ; có mép sáng rất nhẹ chứ không thành các dải neon.
- Nebula chỉ tạo khối sáng mờ ở vùng xa; tránh các đám mây màu tím/hồng quá rõ.
- 80–90% sao là pinpoints nhỏ, thấp sáng; số sao sáng/flare ít; chỉ một vài sao nhấp nháy rõ.
- Shooting stars là event hiếm, có thời gian chờ ngẫu nhiên và không bắn liên tục. Comet lớn phải là điểm nhấn thỉnh thoảng, không phải trạng thái nền liên tục.
- Thêm atmospheric haze dọc đường chân trời, phản chiếu thấp ở bề mặt observatory.

### Background toàn trang

- Không bê nguyên hero lên toàn viewport.
- Tạo một lớp night-air riêng: radial nebula ở vùng trống, aurora rất thấp alpha ở một phần trang, sao li ti cực thưa.
- Giữ text/cards luôn có contrast tốt; không đặt sao sáng hoặc comet chạy sau nội dung đang đọc.
- Khi vào practice/exam, background chỉ giữ một ambient glow tĩnh hoặc chuyển động gần như không nhận ra.

## C3. Nguyên tắc chung

- Xmas nổi bật nhờ sự thống nhất và độ phủ trang trí. Atmo cần đạt độ phủ tương đương nhưng bằng chất liệu khí quyển, không bắt chước tuyết/đồ trang trí Noel.
- Mỗi chuyển động phải có lý do vật lý hoặc thị giác: gió làm mưa xiên, giọt nước trượt vì trọng lực, aurora dịch chậm, sao lấp lánh không đồng bộ.
- Không cho tất cả lớp chuyển động cùng tốc độ.
- Không thêm quá nhiều màu accent.
- Nội dung học tập luôn là tầng ưu tiên cao nhất.

---

# PHẦN D — THIẾT KẾ LẠI THEME PACK SELECTOR

## D1. Hướng thiết kế

Giữ nguyên nút topbar, nhưng khi mở sẽ hiện một popover nhỏ kiểu **theme gallery** thay vì menu văn bản thuần.

Bố cục đề xuất:

1. Header nhỏ: `GIAO DIỆN` + mô tả `Chọn không gian học tập`.
2. Hai preview cards ngang (desktop):
   - Atmo: mini preview nhà kính mưa / bầu trời đài thiên văn;
   - Xmas: mini preview làng tuyết / căn nhà Noel.
3. Trạng thái đã chọn: border/outline tinh tế, check icon nhỏ, label `Đang sử dụng`.
4. Một hàng segmented controls cho `Đầy đủ / Tĩnh / Tắt`.
5. Reduced Motion ở dòng cuối, có switch rõ ràng và mô tả ngắn.

Trên mobile, card xếp dọc hoặc popover mở theo chiều rộng viewport; không tràn khỏi màn hình.

## D2. Preview artwork

- Có thể tạo bằng SVG inline qua DOM API (phù hợp zero-innerHTML), hoặc mini-preview bằng CSS gradients và pseudo-elements.
- Không dùng ảnh raster bên ngoài/CDN.
- Mini-preview phải thể hiện được khác biệt Light/Dark hoặc tối thiểu motif nhận diện chính.
- Không để animation preview gây hao CPU; chỉ animate một giọt nhỏ/aurora ribbon với opacity/transform, pause khi menu đóng.

## D3. Accessibility và hành vi

- Bảo toàn keyboard navigation hiện tại: ArrowUp/ArrowDown, Home/End, Escape, focus return.
- Giữ `aria-haspopup`, `aria-expanded`, `aria-controls`, `role` và trạng thái lựa chọn chính xác.
- Trạng thái menu phải đồng bộ sau khi thay đổi theme từ API hoặc localStorage.
- Không thay `ZINCATE_THEME` bằng một state mới.
- Không làm hỏng button chuyển Light/Dark riêng biệt.

---

# PHẦN E — KIẾN TRÚC TRIỂN KHAI VÀ RÀNG BUỘC

## E1. Quy tắc bắt buộc

1. Giữ Classic Script + IIFE + strict mode.
2. Không thêm npm dependency, framework, bundler hoặc build step.
3. Hỗ trợ `file://` và GitHub Pages.
4. Giữ API `window.ZINCATE_ATMOSPHERE`, `window.ZINCATE_THEME`, namespace `window.Zincate` và các method hiện hữu.
5. Giữ đúng một RAF loop cho toàn bộ Atmo Canvas. Không tạo loop riêng cho rain, stars, aurora, droplets.
6. Không thêm canvas fullscreen không cần thiết.
7. Không dùng `innerHTML` để dựng giao diện.
8. Không sửa route-transition engine trừ khi test phát hiện regression trực tiếp do Atmo.
9. Không sửa/xóa Xmas implementation hoặc Xmas theme assets.
10. Mọi animation phải có `full/static/off`, reduced-motion, quiet/study và page-hidden behavior.
11. Giữ z-index contract: ambient background dưới content; hero layers theo đúng thứ tự hiện tại.
12. Tất cả canvas phải có `pointer-events:none`, trừ khi có tương tác rõ ràng được yêu cầu.

## E2. Cấu trúc module khuyến nghị

Ưu tiên tách trách nhiệm thay vì tiếp tục phình `atmo-canvas.js` thành một file khó bảo trì. Có thể tổ chức nội bộ thành renderer/helper nhỏ, nhưng toàn bộ vẫn dùng chung state và scheduler. Ví dụ:

- `atmo-rain-renderer.js`: falling rain + rain streak batching.
- `atmo-glass-renderer.js`: glass droplets, coalescence, stick-slide, rivulets/refraction.
- `atmo-sky-renderer.js`: stars, aurora, nebula drift, meteor scheduling.
- `atmo-background.js`: page-level light/dark ambient layers và mount/update.

Chỉ tách file nếu việc đó giúp trách nhiệm rõ hơn; không bắt buộc tạo đủ bốn file nếu làm tăng phụ thuộc và rủi ro thứ tự script. Nếu tạo file mới, cập nhật đúng thứ tự script trong `index.html`, namespace registration và README. Scheduler duy nhất gọi từng renderer.

## E3. WebGL2 enhancement (chỉ nếu thực sự cần)

Có thể triển khai WebGL2 cho lớp rain-on-glass hero để có refraction thật, nhưng phải xem đây là progressive enhancement:

- kiểm tra `canvas.getContext('webgl2')`;
- giới hạn texture resolution và DPR;
- dùng một fullscreen pass hoặc số pass tối thiểu;
- cache background texture và chỉ cập nhật texture khi scene/theme/size thực sự thay đổi;
- xử lý `webglcontextlost` và `webglcontextrestored`;
- fallback về Canvas2D ngay khi context/texture/shader không khả dụng;
- không được để lỗi WebGL làm tắt toàn bộ Atmo;
- không phụ thuộc WebGPU vì browser support không đồng nhất và dự án cần fallback ổn định.

Nếu WebGL2 khiến kiến trúc phức tạp hoặc không thể lấy texture nền SVG đáng tin cậy, ưu tiên Canvas2D lens simulation được làm tốt thay vì ép WebGL vào.

## E4. Hiệu năng

- Giữ particle pooling; không tạo object/array mới trong mỗi frame.
- Tránh cấp phát gradient/path/image mới trong render loop.
- Prerender sprite nhiều kích cỡ nếu cần, không liên tục scale cùng một sprite bằng các kích thước rất khác nhau.
- Batch strokes theo depth/style.
- Hạn chế `shadowBlur`, `filter: blur()` animated và per-particle canvas gradients.
- Giữ DPR tier caps, có thể điều chỉnh sau benchmark chứ không tùy tiện tăng số hạt.
- Đánh giá p50/p95 frame time trên máy desktop và mobile; không chỉ dựa vào Big-O hoặc cảm nhận trên máy phát triển.
- Khi p95 tăng, giảm theo thứ tự: particle nền nhỏ → glow/flare → số giọt kính → số rain streak; không làm mất lớp quan trọng nhất.
- Tab hidden phải pause; hero offscreen phải không render; study mode giảm mạnh cường độ.

---

# PHẦN F — KẾ HOẠCH THỰC HIỆN THEO GIAI ĐOẠN

## Phase 1 — Glass & Rain (ưu tiên cao nhất)

- Tách rõ rainfall ngoài kính và droplets trên kính.
- Cải thiện droplet distribution, irregular shape, lens highlight, stick-slide và rivulet.
- Làm mưa có gió/độ sâu thay vì các nét gần song song.
- Thử Canvas2D trước; WebGL2 là lớp nâng cấp tùy điều kiện.

## Phase 2 — Night Sky

- Xây lại phân cấp sao và nhịp shooting-star.
- Làm aurora/nebula có nhiều dải mềm, drift lệch pha.
- Tạo không khí bầu trời liên tục, giảm cảm giác particle độc lập.

## Phase 3 — Page Background Light/Dark

- Xây lớp atmosphere riêng cho toàn trang, có cường độ theo view profile.
- Tinh chỉnh body background, canvas stacking và content contrast.
- Kiểm tra riêng light và dark, cả desktop và mobile.

## Phase 4 — Theme Gallery Selector

- Thiết kế lại popover với preview cards Atmo/Xmas.
- Giữ nguyên theme manager/facade và accessibility.

## Phase 5 — Audit/Regression

- Chạy toàn bộ audit scripts hiện có phù hợp.
- Chạy E2E và kiểm tra bằng mắt ở các trạng thái Light/Dark × Atmo/Xmas × Full/Static/Off.
- Chụp screenshot trước/sau ở 1440×900, 1280×800, 768×1024 và 390×844.
- Kiểm tra z-index, scroll, theme switching, mobile overflow, print, reduced motion, quiet mode và localStorage persistence.
- Đo frame p50/p95 trong ít nhất 30 giây cho mỗi theme, sau warmup.

---

# PHẦN G — TIÊU CHÍ NGHIỆM THU (KHÔNG ĐƯỢC BỎ QUA)

## Visual acceptance

- [ ] Nhìn vào hero Light có thể nhận ra ngay một nhà kính thật sự trong mưa; cửa kính có chiều sâu, không phải các sprite giọt nước dán lên nền.
- [ ] Rainfall và rain-on-glass là hai lớp thị giác khác nhau, có vị trí và tốc độ khác nhau.
- [ ] Giọt nước không lặp lại cùng một hình dạng/độ sáng; có giọt nhỏ, giọt lớn, giọt nhập, vệt chảy và giọt đứng yên.
- [ ] Mưa có chiều sâu, gió tự nhiên; không tạo thành các đường xiên song song.
- [ ] Dark sky có chiều sâu, phân cấp độ sáng sao; aurora tinh tế; shooting stars không xuất hiện dồn dập.
- [ ] Background page Light và Dark đều có bản sắc Atmo xuyên suốt, nhưng không cạnh tranh với hero hoặc nội dung học.
- [ ] Theme selector thể hiện hai pack bằng preview hình ảnh, không còn cảm giác chỉ là menu text.
- [ ] Atmo có độ hoàn thiện ngang Xmas mà không sao chép motif Noel.

## Engineering acceptance

- [ ] Không lỗi console trong các luồng đổi theme.
- [ ] `activeLoops` không vượt quá 1.
- [ ] Không tạo RAF loop riêng cho từng effect.
- [ ] Không có npm dependency/build step mới.
- [ ] App vẫn chạy `file://` và GitHub Pages.
- [ ] Không regress `ZINCATE_THEME`, `ZINCATE_ATMOSPHERE`, theme persistence hoặc theme Light/Dark riêng.
- [ ] `full/static/off`, reduced-motion, quiet/study, hero offscreen, tab hidden, print đều đúng.
- [ ] Không có hiệu ứng che chữ/cản click/đổi stacking context gây hỏng UI.
- [ ] Responsive: menu không tràn viewport, hero không lệch canvas, SVG không crop sai.
- [ ] Có báo cáo benchmark p50/p95 và quality tier trên desktop/mobile.
- [ ] Có screenshot before/after cho từng hạng mục; không chỉ mô tả bằng lời.

## Deliverables bắt buộc từ coding agent

1. Mã nguồn đã chỉnh sửa, không chỉ gửi đề xuất.
2. Danh sách file đã sửa/thêm và lý do.
3. Báo cáo kiến trúc: renderer nào phụ trách gì, scheduler duy nhất nằm ở đâu.
4. Báo cáo kiểm thử và benchmark frame-time.
5. Screenshot trước/sau cho Light/Dark, hero/background và theme selector.
6. Ghi rõ phần nào đã hoàn tất, phần nào còn là giới hạn kỹ thuật.

---

# PHẦN H — MASTER PROMPT GỬI CODING AGENT

Bạn là **Senior Creative Frontend Engineer + Real-time Graphics Engineer + UI Art Director**. Nhiệm vụ là trực tiếp nâng cấp mã nguồn Atmo trong dự án Zincate theo toàn bộ đặc tả ở trên.

## Mệnh lệnh thực hiện

1. Đọc toàn bộ các file liên quan trong dự án trước khi sửa; không được chỉ dựa vào README hoặc những đoạn code trích dẫn.
2. Bắt đầu bằng việc xác định chính xác luồng mount scene, canvas, theme state, menu selector, CSS stacking và script loading order.
3. Đối chiếu Atmo với Xmas ở cấp độ **độ phủ hình ảnh, độ phong phú chi tiết, chất lượng ánh sáng, phân lớp không gian, nhịp chuyển động và tính nhất quán**. Không chỉ so sánh số lượng particle.
4. Thực hiện theo thứ tự Phase 1 → Phase 5. Không triển khai tất cả bằng cách thêm một đống CSS animation vào cuối file.
5. Ưu tiên giải quyết chất lượng hình ảnh trước, rồi mới tinh chỉnh số lượng hạt/hiệu năng.
6. Trước khi thêm thư viện, kiểm tra license, yêu cầu build, compatibility và lợi ích thực tế. Ưu tiên kỹ thuật tự triển khai theo nguồn mã nguồn mở; không thêm dependency nếu không thực sự cần.
7. Không viết lại theme manager hoặc route transition đang hoạt động.
8. Không phá kiến trúc Classic Script + IIFE, zero npm dependencies, `file://` compatibility, `zero-innerHTML` và API global hiện hữu.
9. Không kết luận hoàn thành nếu chưa chụp screenshot và kiểm tra cả Light/Dark, desktop/mobile.

## Yêu cầu đặc biệt về tư duy thiết kế

- Hãy làm cho Atmo có cảm giác **một bầu khí quyển sống**, không phải một bộ sưu tập animation.
- Mưa phải có trọng lực, gió, độ sâu và hành vi nước trên kính.
- Giọt nước phải có cảm giác là thấu kính nhỏ, có thể nhìn thấy sự khúc xạ của cảnh nền ở mức vừa phải.
- Bầu trời đêm phải có độ sâu, không chỉ là nền tối + các chấm sao.
- Background cả hai theme phải có ngôn ngữ thị giác riêng và đủ độ phủ để theme được cảm nhận xuyên suốt trang.
- Thanh chọn theme phải mang cảm giác chọn một không gian thẩm mỹ, có preview trực quan của Atmo và Xmas.
- Tất cả phải tinh tế, có khoảng nghỉ, không rối, không lòe loẹt, không gây mất tập trung khi đọc câu hỏi.

## Cách báo cáo cuối

Trình bày:

- Tóm tắt nâng cấp đã thực hiện.
- Bảng file thay đổi.
- Các quyết định kỹ thuật và nguồn tham khảo đã áp dụng.
- Benchmark p50/p95, particle count, DPR, quality tier.
- Kết quả kiểm thử các mode/theme/view.
- Screenshot before/after.
- Giới hạn còn lại (nếu có).

**Không chỉ trả lời bằng một bản kế hoạch. Hãy chỉnh sửa mã nguồn thực tế và kiểm thử.**

# Hướng dẫn Nạp Dữ Liệu & Kích Hoạt Môn Học Mới (`COMM005`, `POLI202`)

Tài liệu này hướng dẫn cách cắm ngân hàng câu hỏi cho các học phần đang ở trạng thái `coming_soon` trong hệ thống đa môn **Zincate Study Suite** mà không cần chạm vào engine trong `app.js` hay `styles.css`.

---

## 1. Quy ước thư mục và đăng ký vào `window.QUIZ_DATA`

Vì ứng dụng chạy thuần tĩnh trên cả `file://` và GitHub Pages (**không dùng `fetch()` / ES module `import`**), toàn bộ dữ liệu câu hỏi được nạp qua thẻ `<script>` cổ điển vào biến toàn cục `window.QUIZ_DATA`:

- **Môn Đánh giá trong giáo dục (`dggd` — `COMM005`):**
  - Đặt các file dữ liệu trong thư mục `data/dggd/`:
    - `data/dggd/chuong1.js`
    - `data/dggd/chuong2.js`
    - `data/dggd/chuong3.js`
    - `data/dggd/phan2_dung_sai.js` (nếu muốn tách riêng các câu `true_false_group`)
- **Môn Tư tưởng Hồ Chí Minh (`tthcm` — `POLI202`):**
  - Đặt các file dữ liệu trong thư mục `data/tthcm/`:
    - `data/tthcm/chuong1.js` .. `data/tthcm/chuong6.js`
    - `data/tthcm/chum_ngu_lieu.js` (chứa các `passage_cluster`)

### Cách khai báo trong từng file `.js`
Đầu mỗi file dữ liệu, khởi tạo ngăn chứa theo `subjectId` (`dggd` hoặc `tthcm`) và nối dữ liệu vào mảng hoặc phân theo `topic`:

```js
// Cách 1: Nối vào mảng chung của môn (khuyên dùng — gọn nhất)
window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA.dggd = window.QUIZ_DATA.dggd || [];
window.QUIZ_DATA.dggd.push(
  // ... các object câu hỏi theo 3 schema bên dưới ...
);
```

*(Ngoài ra, engine cũng hỗ trợ dạng object theo từng chương: `window.QUIZ_DATA.dggd.chuong1 = [...]`.)*

---

## 2. Quy chuẩn Schema cho 3 Dạng Câu Hỏi

### Dạng 1: Trắc nghiệm 4 phương án (`mcq`)
```js
{
  id: 'COMM005-C1-001',
  type: 'mcq',                  // Có thể bỏ qua vì mặc định là 'mcq'
  topic: 'chuong1',             // Phải khớp id chương trong subjects.js
  sub: 'triet-li-xu-huong',     // Phải khớp key trong topic.subs của subjects.js
  difficulty: 2,                // 1: Nhận biết | 2: Thông hiểu | 3: Vận dụng
  tag: 'triet-li-xu-huong',     // Phải khớp key trong subject.tagLabels
  context: 'Ngữ cảnh tùy chọn...', // Hỗ trợ **đậm**, *nghiêng*, `code`
  question: 'Nội dung câu hỏi...',
  options: [
    'Phương án A',
    'Phương án B',
    'Phương án C',
    'Phương án D'
  ],
  answer: 1,                    // Chỉ số đáp án đúng (0..3)
  explanation: 'Giải thích chi tiết...',
  optionFeedback: ['...', '...', '...', '...'], // Tùy chọn
  misconceptions: ['NHẦM_KHÁI_NIỆM', 'TỐI_ƯU', '...'], // Tùy chọn
  takeaway: 'Ghi nhớ cốt lõi...', // Tùy chọn
  source: 'Nguồn tham chiếu...'   // Tùy chọn
}
```

### Dạng 2: Đúng/Sai tình huống 4 lệnh (`true_false_group` — `COMM005` Phần II)
```js
{
  id: 'COMM005-TF-001',
  type: 'true_false_group',
  topic: 'chuong2',
  sub: 'pp-san-pham-ho-so',
  difficulty: 3,
  tag: 'tinh-huong-ds',
  context: 'Đoạn mở đầu bối cảnh sư phạm...',
  tasks: [                      // Tùy chọn: hiển thị thành danh sách Nhiệm vụ 1..n
    'Nội dung nhiệm vụ 1...',
    'Nội dung nhiệm vụ 2...'
  ],
  prompt: 'Xác định tính Đúng hoặc Sai cho các nhận định sau:',
  statements: [                 // Bắt buộc đủ 4 phần tử a, b, c, d
    {
      key: 'a',
      text: 'Nhận định a...',
      answer: false,            // boolean: true (Đúng) | false (Sai)
      explanation: 'Giải thích riêng cho ý a...',
      misconception: 'NHẦM_PHƯƠNG_PHÁP_VÀ_SẢN_PHẨM' // Tùy chọn
    },
    { key: 'b', text: '...', answer: true, explanation: '...' },
    { key: 'c', text: '...', answer: false, explanation: '...' },
    { key: 'd', text: '...', answer: true, explanation: '...' }
  ],
  takeaway: 'Ghi nhớ cốt lõi cho cả tình huống...',
  source: 'Tài liệu học phần COMM005'
}
```

### Dạng 3: Chùm ngữ liệu đánh số (`passage_cluster` — `POLI202` Phần 2 & 3)
```js
{
  id: 'POLI202-CL01',
  type: 'passage_cluster',
  topic: 'chuong1',             // Chương chính
  topics: ['chuong1', 'chuong3'], // Các chương liên quan (nếu liên chương)
  difficulty: 3,
  tag: 'chum-ngu-lieu',
  title: 'Chùm ngữ liệu 1 (Câu 33–36)',
  passage: '(1) Câu thứ nhất... (2) Câu thứ hai...\n\n(5) Đoạn hai bắt đầu...',
  source: 'Trích ...',
  takeaway: 'Ghi nhớ chung cho chùm (tùy chọn)...',
  questions: [                  // Đúng 4 câu hỏi theo 4 tầng tư duy
    {
      id: 'POLI202-CL01-Q33',
      clusterRole: 'dien-giai', // 'dien-giai' | 'anh-xa' | 'truy-xuat' | 'khai-quat'
      topic: 'chuong1',
      sub: 'khai-niem-dh11',
      difficulty: 2,
      question: 'Nội dung câu hỏi...',
      options: ['...', '...', '...', '...'],
      answer: 2,
      evidenceClauses: [1, 2],  // Các mốc (k) trong passage là căn cứ đáp án
      explanation: 'Giải thích liên kết rõ với câu (1), (2)...'
    }
    // ... Q34, Q35, Q36 ...
  ]
}
```

#### Quy tắc đánh số ngữ liệu & mã hóa `evidenceClauses`
1. Trong `passage`, đánh số liên tiếp từng câu/mệnh đề theo định dạng `(1) `, `(2) `, ..., `(8) `. Dùng `\n\n` (hai lần xuống dòng) để tách đoạn văn.
2. Ở tầng `truy-xuat` (ví dụ Câu 35/39), giữ phương án trả lời ngắn gọn đúng quy cách **`"Nhận định (6)"`** để tính năng di chuột/focus tự động tô sáng câu `(6)` trong khung ngữ liệu hoạt động chính xác; toàn bộ trích dẫn hoặc phân tích đặt trong `explanation`.
3. Mảng `evidenceClauses: [1, 2]` phải chứa đúng số nguyên `k` khớp với mốc `(k)` trong `passage`. Khi bật đáp án, hệ thống sẽ tự động tô sáng nổi bật các câu có số `k` này kèm nhãn **`Căn cứ đáp án`**.

---

## 3. Checklist 3 Bước Kích Hoạt Một Môn Học Mới

1. **Nạp thẻ `<script>` trong `index.html`:**
   Thêm các thẻ `<script src="data/dggd/....js"></script>` (hoặc `data/tthcm/....js`) **ngay trước** `<script src="subjects.js?v=1"></script>` và `<script src="app.js?v=7"></script>`.
2. **Kiểm tra khớp mã Chương/Nhóm/Tag:**
   Đảm bảo giá trị `topic`, `sub`, `tag` trong dữ liệu khớp với `topics[].id`, `topics[].subs` và `tagLabels` đã khai báo sẵn trong `subjects.js`.
3. **Bật trạng thái trong `subjects.js`:**
   Đổi `status: 'coming_soon'` thành `status: 'ready'` ở môn tương ứng (`dggd` hoặc `tthcm`), rồi tải lại trang `index.html`.

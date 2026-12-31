/* MATH211A — Trụ cột 5: 41 Bài tập Chứng minh (Khởi động Chuẩn + Quy trình & Lý thuyết CLC — lời giải tách từng dòng, không gợi ý, không Barem ở Tab 5) */
(function () {
  'use strict';
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.proofExercises = [
  {
    "id": "ex-warm-01",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Khởi động — Tờ 1 thầy Nguyễn Quang Lộc (Câu 1, 2, 4, 7)",
    "title": "Khởi động Nhóm: $(ab)^2 = a^2b^2 \\Leftrightarrow ab = ba$; $a^2 = e \\Rightarrow$ Abel; $abc = e \\Rightarrow bca = cab = e$",
    "statement": "Cho $(G, \\cdot)$ là một nhóm với phần tử đơn vị $e$ và $a, b, c \\in G$. Chứng minh rằng: (a) $(ab)^2 = a^2 b^2 \\Leftrightarrow ab = ba$; (b) Nếu $a^2 = e$ với mọi $a \\in G$ thì $G$ là nhóm Abel; (c) Nếu $abc = e$ thì $bca = cab = e$; hơn nữa $(ab)^{-1} = a^{-1}b^{-1} \\Leftrightarrow ab = ba$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $(ab)^2 = a^2 b^2 \\Leftrightarrow ab = ba$",
        "content": [
          "**Chiều thuận ($\\Rightarrow$):** Giả sử $(ab)^2 = a^2 b^2$, tức $abab = aabb$.",
          "Nhân bên trái hai vế với $a^{-1}$ và nhân bên phải hai vế với $b^{-1}$, ta được:",
          "$a^{-1}(abab)b^{-1} = a^{-1}(aabb)b^{-1} \\Rightarrow ba = ab$.",
          "**Chiều đảo ($\\Leftarrow$):** Nếu $ab = ba$ thì $(ab)^2 = abab = a(ba)b = a(ab)b = a^2 b^2$."
        ]
      },
      {
        "label": "Ý (b): $a^2 = e\\; (\\forall a \\in G) \\Rightarrow G$ là nhóm Abel",
        "content": [
          "**Cách 1 (Vận dụng trực tiếp ý (a) — gọn nhất):**",
          "Với mọi $a, b \\in G$, theo giả thiết ta có $a^2 = e$, $b^2 = e$ và $(ab)^2 = e$.",
          "Suy ra $(ab)^2 = e = e \\cdot e = a^2 b^2$. Theo ý (a), ta có $ab = ba$ với mọi $a, b \\in G$. Vậy $G$ là nhóm Abel."
        ]
      },
      {
        "label": "Ý (c): $abc = e \\Rightarrow bca = cab = e$ và $(ab)^{-1} = a^{-1}b^{-1} \\Leftrightarrow ab = ba$",
        "content": [
          "**Chứng minh $bca = cab = e$ (Cách 1 — dùng tính duy nhất nghịch đảo):**",
          "Từ $abc = e \\Rightarrow a(bc) = e$, nên $bc = a^{-1}$. Nhân bên phải hai vế với $a$ ta được $bca = a^{-1}a = e$.",
          "Lặp lại lập luận trên với $bca = e$: viết $b(ca) = e \\Rightarrow ca = b^{-1} \\Rightarrow cab = b^{-1}b = e$.",
          "**Chứng minh $(ab)^{-1} = a^{-1}b^{-1} \\Leftrightarrow ab = ba$:**",
          "Trong mọi nhóm luôn có $(ab)^{-1} = b^{-1}a^{-1} = (ba)^{-1}$ khi và chỉ khi $ab = ba$ (vì ánh xạ $x \\mapsto x^{-1}$ là song ánh).",
          "Cụ thể: $(ab)^{-1} = a^{-1}b^{-1} \\Leftrightarrow (ab)^{-1} = (ba)^{-1} \\Leftrightarrow ab = ba$."
        ]
      }
    ],
    "altMethod": {
      "title": "Dùng phần tử tự nghịch đảo cho ý (b) và lũy đẳng cho ý (c)",
      "lines": [
        "**Ý (b) — Cách 2:** Từ $x^2 = e \\Rightarrow x = x^{-1}$ với mọi $x \\in G$. Khi đó với mọi $a, b \\in G$: $ab = (ab)^{-1} = b^{-1}a^{-1} = ba$, nên $G$ Abel.",
        "**Ý (c) — Cách 2:** Ta có $(bca)^2 = bc(abc)a = bcea = bca$. Nhân hai vế với $(bca)^{-1}$ suy ra $bca = e$ (tương tự với $cab$)."
      ]
    },
    "commonMistakes": "Tự ý đổi chỗ hai phần tử khi chưa biết $G$ Abel (VD: viết sai $(ab)^{-1} = a^{-1}b^{-1}$ thay vì $b^{-1}a^{-1}$); trong nhóm không giao hoán, $abc = e$ chỉ cho phép **hoán vị vòng quanh** ($bca = cab = e$), KHÔNG suy ra $acb = e$!",
    "rubric": [
      "Chứng minh đủ hai chiều ý (a) bằng luật giản ước (0,75đ).",
      "Chứng minh đúng ý (b) (0,75đ).",
      "Chứng minh đúng $bca = cab = e$ và tương đương $(ab)^{-1} = a^{-1}b^{-1} \\Leftrightarrow ab = ba$ (1,0đ)."
    ]
  },
  {
    "id": "ex-warm-02",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Khởi động — Tờ 1 thầy Nguyễn Quang Lộc (Câu 3)",
    "title": "Khởi động Nhóm con: $A \\cup B \\le G \\Leftrightarrow A \\subseteq B$ hoặc $B \\subseteq A$",
    "statement": "Cho $A, B$ là hai nhóm con của nhóm $(G, \\cdot)$. Chứng minh rằng $A \\cup B$ là một nhóm con của $G$ khi và chỉ khi $A \\subseteq B$ hoặc $B \\subseteq A$.",
    "thinkingNote": [
      "Tại sao dùng phản chứng ở chiều thuận? Nếu cả $A \\not\\subseteq B$ lẫn $B \\not\\subseteq A$, ta có thể chọn $a \\in A \\setminus B$ và $b \\in B \\setminus A$.",
      "Khi đó tích $ab$ bắt buộc phải rơi vào $A$ hoặc $B$ (vì $A \\cup B$ đóng kín với phép nhân); nhưng hễ $ab \\in A$ thì nhân thêm $a^{-1} \\in A$ sẽ 'kéo' luôn $b$ vào $A$ — mâu thuẫn ngay lập tức!"
    ],
    "solutionSteps": [
      {
        "label": "Chiều đảo ($\\Leftarrow$)",
        "content": [
          "Nếu $A \\subseteq B$ thì $A \\cup B = B \\le G$.",
          "Nếu $B \\subseteq A$ thì $A \\cup B = A \\le G$.",
          "Vậy chiều đảo hiển nhiên đúng."
        ]
      },
      {
        "label": "Chiều thuận ($\\Rightarrow$) bằng phản chứng",
        "content": [
          "Giả sử $A \\cup B \\le G$, nhưng phản chứng rằng $A \\not\\subseteq B$ và $B \\not\\subseteq A$.",
          "Khi đó tồn tại phần tử $a \\in A \\setminus B$ và phần tử $b \\in B \\setminus A$.",
          "Vì $a, b \\in A \\cup B$ và $A \\cup B$ là nhóm con của $G$, ta phải có $ab \\in A \\cup B$.",
          "• **Trường hợp 1:** $ab \\in A$. Vì $a \\in A$ và $A \\le G$ nên $a^{-1} \\in A$, suy ra $b = a^{-1}(ab) \\in A$ (mâu thuẫn với $b \\in B \\setminus A$).",
          "• **Trường hợp 2:** $ab \\in B$. Vì $b \\in B$ và $B \\le G$ nên $b^{-1} \\in B$, suy ra $a = (ab)b^{-1} \\in B$ (mâu thuẫn với $a \\in A \\setminus B$).",
          "Cả hai trường hợp đều dẫn tới mâu thuẫn. Vậy $A \\subseteq B$ hoặc $B \\subseteq A$."
        ]
      }
    ],
    "extension": [
      "**Biến thể đề thi:** Hợp của **3 nhóm con thực sự** CÓ THỂ bằng cả nhóm $G$! Ví dụ kinh điển: trong nhóm Klein $V_4 = \\mathbb{Z}_2 \\times \\mathbb{Z}_2$, ba nhóm con cấp $2$ là $H_1 = \\langle (\\bar{1},\\bar{0}) \\rangle$, $H_2 = \\langle (\\bar{0},\\bar{1}) \\rangle$, $H_3 = \\langle (\\bar{1},\\bar{1}) \\rangle$ thỏa $H_1 \\cup H_2 \\cup H_3 = V_4$ dù không nhóm nào chứa nhóm nào."
    ],
    "commonMistakes": "Ngộ nhận mệnh đề tương tự đúng cho 3 nhóm con (SAI như ví dụ $V_4$ ở trên), hoặc quên chỉ ra $a^{-1} \\in A$ (nhờ $A \\le G$) khi nhân hai vế.",
    "rubric": [
      "Nêu rõ chiều đảo hiển nhiên (0,5đ).",
      "Giả sử phản chứng, chọn đúng $a \\in A \\setminus B, b \\in B \\setminus A$ và xét đủ 2 trường hợp $ab \\in A$, $ab \\in B$ dẫn tới mâu thuẫn (1,5đ)."
    ]
  },
  {
    "id": "ex-warm-03",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "standard",
    "source": "Khởi động — Tờ 1 thầy Nguyễn Quang Lộc (Câu 15)",
    "title": "Khởi động Lớp ghép: Quan hệ $a \\sim b \\Leftrightarrow ab^{-1} \\in H$ là tương đương $\\Leftrightarrow H \\le G$",
    "statement": "Cho $H$ là tập con khác rỗng của nhóm $(G, \\cdot)$. (a) Chứng minh quan hệ $\\sim$ trên $G$ xác định bởi $a \\sim b \\Leftrightarrow ab^{-1} \\in H$ là quan hệ tương đương trên $G$ khi và chỉ khi $H$ là nhóm con của $G$. (b) Khi $H \\le G$, hãy xác định lớp tương đương $\\bar{a}$ của mỗi phần tử $a \\in G$.",
    "solutionSteps": [
      {
        "label": "Ý (a) — Chiều thuận ($\\Rightarrow$): $\\sim$ là quan hệ tương đương $\\Rightarrow H \\le G$",
        "content": [
          "Giả sử $\\sim$ là quan hệ tương đương trên $G$.",
          "**Bước 1 ($e \\in H$):** Lấy $g \\in G$ bất kỳ; do tính phản xạ $g \\sim g \\Rightarrow gg^{-1} = e \\in H$.",
          "**Bước 2 ($ab^{-1} \\in H$ với mọi $a, b \\in H$):** Lấy $a, b \\in H$ bất kỳ.",
          "Vì $ae^{-1} = a \\in H$ nên $a \\sim e$. Tương tự $be^{-1} = b \\in H$ nên $b \\sim e$, suy ra $e \\sim b$ (tính đối xứng).",
          "Do $a \\sim e$ và $e \\sim b$, theo tính bắc cầu ta có $a \\sim b$, tức $ab^{-1} \\in H$.",
          "Theo tiêu chuẩn nhóm con một bước, $H \\le G$."
        ]
      },
      {
        "label": "Ý (a) — Chiều đảo ($\\Leftarrow$): $H \\le G \\Rightarrow \\sim$ là quan hệ tương đương",
        "content": [
          "Giả sử $H \\le G$. Ta kiểm tra $3$ tiên đề:",
          "• **Phản xạ:** Với mọi $a \\in G$, $aa^{-1} = e \\in H \\Rightarrow a \\sim a$.",
          "• **Đối xứng:** Nếu $a \\sim b$ thì $ab^{-1} \\in H \\Rightarrow (ab^{-1})^{-1} = ba^{-1} \\in H \\Rightarrow b \\sim a$.",
          "• **Bắc cầu:** Nếu $a \\sim b$ và $b \\sim c$ thì $ab^{-1} \\in H$ và $bc^{-1} \\in H \\Rightarrow (ab^{-1})(bc^{-1}) = ac^{-1} \\in H \\Rightarrow a \\sim c$.",
          "Vậy $\\sim$ là quan hệ tương đương trên $G$."
        ]
      },
      {
        "label": "Ý (b): Xác định lớp tương đương $\\bar{a}$",
        "content": [
          "Với mỗi $a \\in G$, lớp tương đương của $a$ là $\\bar{a} = \\{x \\in G \\mid x \\sim a\\} = \\{x \\in G \\mid xa^{-1} \\in H\\}$.",
          "Ta có: $xa^{-1} \\in H \\Leftrightarrow \\exists h \\in H: xa^{-1} = h \\Leftrightarrow \\exists h \\in H: x = ha \\Leftrightarrow x \\in Ha$.",
          "Vậy lớp tương đương của $a$ chính là **lớp ghép phải** $\\bar{a} = Ha$."
        ]
      }
    ],
    "commonMistakes": "Nhầm thứ tự lớp ghép trái $aH$ với lớp ghép phải $Ha$! Quan hệ $ab^{-1} \\in H$ sinh ra lớp ghép **phải** $Ha$, còn quan hệ $a^{-1}b \\in H$ mới sinh ra lớp ghép **trái** $aH$.",
    "rubric": [
      "Chứng minh chiều thuận suy ra $e \\in H$ và $ab^{-1} \\in H$ (1,0đ).",
      "Chứng minh chiều đảo đủ 3 tiên đề phản xạ, đối xứng, bắc cầu (1,0đ).",
      "Xác định chính xác $\\bar{a} = Ha$ (0,5đ)."
    ]
  },
  {
    "id": "ex-warm-04",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Khởi động — Đề cuối kì K68 (Câu 1)",
    "title": "Khởi động Đồng cấu: Toàn cấu nhóm $f: X \\to Y$ bảo toàn tính cyclic và $|Y| \\mid |X|$",
    "statement": "Cho $f: X \\to Y$ là một toàn cấu nhóm. Chứng minh rằng: (a) Nếu $X$ là nhóm cyclic thì $Y$ cũng là nhóm cyclic; (b) Nếu $X$ là nhóm hữu hạn thì $Y$ hữu hạn và $|Y| \\mid |X|$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Nếu $X$ cyclic thì $Y$ cyclic",
        "content": [
          "Giả sử $X = \\langle a \\rangle = \\{a^k \\mid k \\in \\mathbb{Z}\\}$. Đặt $b = f(a) \\in Y$. Ta chứng minh $Y = \\langle b \\rangle$.",
          "Lấy $y \\in Y$ bất kỳ. Vì $f$ là toàn cấu nên tồn tại $x \\in X$ sao cho $y = f(x)$.",
          "Do $x \\in X = \\langle a \\rangle$, tồn tại $k \\in \\mathbb{Z}$ sao cho $x = a^k$.",
          "Vì $f$ là đồng cấu nhóm, ta có $y = f(x) = f(a^k) = (f(a))^k = b^k \\in \\langle b \\rangle$.",
          "Vậy $Y = \\langle b \\rangle$ là nhóm cyclic (sinh bởi $f(a)$)."
        ]
      },
      {
        "label": "Ý (b): Nếu $X$ hữu hạn thì $Y$ hữu hạn và $|Y| \\mid |X|$",
        "content": [
          "Vì $f: X \\to Y$ là toàn ánh và $X$ hữu hạn nên $|Y| \\le |X| < \\infty$, suy ra $Y$ hữu hạn.",
          "Áp dụng Định lí đẳng cấu thứ nhất cho toàn cấu nhóm $f: X \\to Y$, ta có $X/\\operatorname{Ker}(f) \\cong \\operatorname{Im}(f) = Y$.",
          "Suy ra $|Y| = |X/\\operatorname{Ker}(f)| = \\dfrac{|X|}{|\\operatorname{Ker}(f)|}$ (theo Định lí Lagrange).",
          "Do $|\\operatorname{Ker}(f)| \\in \\mathbb{Z}^+$, ta có $|X| = |Y| \\cdot |\\operatorname{Ker}(f)|$, tức $|Y| \\mid |X|$."
        ]
      }
    ],
    "commonMistakes": "Quên giả thiết **toàn cấu** ở ý (b): nếu $f$ chỉ là đồng cấu bất kỳ thì chỉ có $|\\operatorname{Im}(f)| \\mid |X|$, còn $|Y|$ không nhất thiết chia hết $|X|$ (VD: phép nhúng $\\mathbb{Z}_2 \\hookrightarrow S_3$ có $6 \\nmid 2$).",
    "rubric": [
      "Chứng minh $Y = \\langle f(a) \\rangle$ chặt chẽ (1,0đ).",
      "Dùng Định lí đẳng cấu thứ nhất và Định lí Lagrange suy ra $|Y| \\mid |X|$ (1,0đ)."
    ]
  },
  {
    "id": "ex-warm-05",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Khởi động — Tờ 3 thầy Nguyễn Quang Lộc (Câu 6)",
    "title": "Khởi động Lagrange: Mọi nhóm cấp $p^m$ ($p$ nguyên tố) đều có nhóm con cấp $p$",
    "statement": "Cho $p$ là số nguyên tố, $m \\in \\mathbb{Z}^+$ và $G$ là một nhóm hữu hạn có cấp $|G| = p^m$. Chứng minh rằng $G$ luôn có ít nhất một nhóm con cấp $p$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Chọn phần tử khác đơn vị và áp dụng Định lí Lagrange",
        "content": [
          "Vì $|G| = p^m \\ge 2$ nên tồn tại phần tử $g \\in G$ với $g \\neq e$.",
          "Theo hệ quả Định lí Lagrange, $\\operatorname{ord}(g) \\mid |G| = p^m$.",
          "Do $p$ là số nguyên tố và $g \\neq e$ (nên $\\operatorname{ord}(g) > 1$), tồn tại số nguyên $k$ thỏa $1 \\le k \\le m$ sao cho $\\operatorname{ord}(g) = p^k$."
        ]
      },
      {
        "label": "Bước 2: Hạ lũy thừa để tạo phần tử cấp $p$",
        "content": [
          "Đặt $x = g^{p^{k-1}} \\in G$ (khi $k = 1$ thì $x = g$).",
          "Ta kiểm tra cấp của $x$: $x^p = \\left(g^{p^{k-1}}\\right)^p = g^{p^k} = e$.",
          "Mặt khác $x = g^{p^{k-1}} \\neq e$ vì $0 < p^{k-1} < p^k = \\operatorname{ord}(g)$.",
          "Vì $\\operatorname{ord}(x) \\mid p$, $p$ nguyên tố và $\\operatorname{ord}(x) > 1$, suy ra $\\operatorname{ord}(x) = p$.",
          "Khi đó nhóm con cyclic $H = \\langle x \\rangle \\le G$ có cấp $|H| = \\operatorname{ord}(x) = p$."
        ]
      }
    ],
    "commonMistakes": "Viết nhầm điều kiện $g^{k-1} < g^k$ (so sánh phần tử nhóm vô nghĩa!) thay vì so sánh số mũ $0 < p^{k-1} < p^k = \\operatorname{ord}(g)$.",
    "extension": [
      "**Mở rộng (Định lí Cauchy):** Thực tế, mọi nhóm hữu hạn $G$ có cấp chia hết cho số nguyên tố $p$ đều có ít nhất một phần tử cấp $p$ (và do đó có nhóm con cấp $p$)."
    ],
    "rubric": [
      "Chọn $g \\neq e$ và suy ra $\\operatorname{ord}(g) = p^k$ ($1 \\le k \\le m$) bằng Định lí Lagrange (1,0đ).",
      "Đặt $x = g^{p^{k-1}}$, chứng minh $\\operatorname{ord}(x) = p$ và kết luận $H = \\langle x \\rangle$ có cấp $p$ (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-01",
    "chapter": 1,
    "proofKind": "quy-trinh",
    "difficulty": "standard",
    "source": "K74 CLC (Câu 1)",
    "title": "Quan hệ tương đương $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$ trên $\\mathbb{C}$ và Tập thương",
    "statement": "Trên trường số phức $\\mathbb{C}$, xét quan hệ hai ngôi $\\sim$ xác định bởi $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$. Chứng minh $\\sim$ là một quan hệ tương đương trên $\\mathbb{C}$ và mô tả chính xác mỗi lớp tương đương trong tập thương $\\mathbb{C}/{\\sim}$ (cả đại số và hình học).",
    "solutionSteps": [
      {
        "label": "Bước 1: Kiểm tra 3 tiên đề quan hệ tương đương",
        "content": "(1) Phản xạ: $\\forall x \\in \\mathbb{C}$, $x - x = 0 \\in \\mathbb{R} \\Rightarrow x \\sim x$. (2) Đối xứng: Nếu $x \\sim y$ thì $x - y \\in \\mathbb{R} \\Rightarrow y - x = -(x - y) \\in \\mathbb{R} \\Rightarrow y \\sim x$. (3) Bắc cầu: Nếu $x \\sim y$ và $y \\sim z$ thì $x - y \\in \\mathbb{R}$ và $y - z \\in \\mathbb{R} \\Rightarrow x - z = (x - y) + (y - z) \\in \\mathbb{R} \\Rightarrow x \\sim z$. Vậy $\\sim$ là quan hệ tương đương trên $\\mathbb{C}$."
      },
      {
        "label": "Bước 2: Mô tả lớp tương đương $\\bar{x}$ trong $\\mathbb{C}/{\\sim}$",
        "content": "Với $x = a + bi \\in \\mathbb{C}$ ($a, b \\in \\mathbb{R}$): $\\bar{x} = \\{y \\in \\mathbb{C} \\mid y - x \\in \\mathbb{R}\\} = \\{x + t \\mid t \\in \\mathbb{R}\\} = \\{u + bi \\mid u \\in \\mathbb{R}\\}$. Vậy mỗi lớp tương đương là tập tất cả các số phức có cùng phần ảo $b$ (về mặt hình học trên mặt phẳng phức, đó là đường thẳng nằm ngang $y = b$ song song với trục thực). Tập thương $\\mathbb{C}/{\\sim}$ có song ánh tự nhiên với $\\mathbb{R}$ qua $\\overline{a+bi} \\mapsto b$."
      }
    ],
    "commonMistakes": "Chỉ viết $\\bar{x} = \\{y \\in \\mathbb{C} \\mid y - x \\in \\mathbb{R}\\}$ lặp lại định nghĩa mà không rút gọn về dạng $\\{u + bi \\mid u \\in \\mathbb{R}\\}$ (đường thẳng song song trục thực).",
    "rubric": [
      "Chứng minh đủ 3 tính chất phản xạ, đối xứng, bắc cầu (1,25đ).",
      "Mô tả tường minh $\\bar{x} = \\{u + bi \\mid u \\in \\mathbb{R}\\}$ và ý nghĩa hình học (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-02",
    "chapter": 1,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 1)",
    "title": "Khảo sát phép toán $a * b = |a|b$ trên $\\mathbb{R}^*$: Bẫy hệ tiên đề Nhóm",
    "statement": "Trên $\\mathbb{R}^* = \\mathbb{R} \\setminus \\{0\\}$, xét phép toán hai ngôi $a * b = |a|b$. Chứng minh rằng: (a) Phép toán $*$ có tính kết hợp; (b) Tồn tại $e \\in \\mathbb{R}^*$ sao cho $e * a = a, \\forall a \\in \\mathbb{R}^*$ và với mỗi $a \\in \\mathbb{R}^*$ tồn tại $a' \\in \\mathbb{R}^*$ để $a * a' = e$; (c) $(\\mathbb{R}^*, *)$ có phải là một nhóm không? Tại sao?",
    "solutionSteps": [
      {
        "label": "Ý (a): Tính kết hợp",
        "content": "Với mọi $a, b, c \\in \\mathbb{R}^*$: $(a * b) * c = (|a|b) * c = ||a|b|\\cdot c = |a||b|c$. Mặt khác $a * (b * c) = a * (|b|c) = |a|(|b|c) = |a||b|c$. Vậy $(a * b) * c = a * (b * c)$."
      },
      {
        "label": "Ý (b): Đơn vị trái và nghịch đảo phải",
        "content": "Chọn $e = 1 \\in \\mathbb{R}^*$. Với mọi $a \\in \\mathbb{R}^*$, $1 * a = |1|a = a$. Với mỗi $a \\in \\mathbb{R}^*$, chọn $a' = \\dfrac{1}{|a|} \\in \\mathbb{R}^*$, ta có $a * a' = |a|\\cdot\\dfrac{1}{|a|} = 1 = e$."
      },
      {
        "label": "Ý (c): $(\\mathbb{R}^*, *)$ KHÔNG là nhóm",
        "content": "Giả sử $(\\mathbb{R}^*, *)$ là một nhóm với đơn vị $u$. Khi đó $u$ phải là đơn vị hai phía, suy ra $a * u = a, \\forall a \\in \\mathbb{R}^*$. Thay $a = 1 \\Rightarrow |1|u = 1 \\Rightarrow u = 1$. Nhưng với $a = -1$, ta có $(-1) * 1 = |-1|\\cdot 1 = 1 \\neq -1$, mâu thuẫn! (Hoặc: cả $1$ và $-1$ đều là đơn vị trái, mà trong nhóm phần tử đơn vị trái là duy nhất). Vậy $(\\mathbb{R}^*, *)$ không là nhóm."
      }
    ],
    "commonMistakes": "Thấy ý (a) và (b) đúng nên kết luận vội là nhóm — quên mất đơn vị trái đi với nghịch đảo PHẢI không tương đương hệ tiên đề nhóm!",
    "rubric": [
      "Chứng minh đúng tính kết hợp (1,0đ).",
      "Chỉ ra chính xác $e = 1$ và $a' = 1/|a|$ kèm kiểm chứng (1,0đ).",
      "Chứng minh chặt chẽ $(\\mathbb{R}^*, *)$ không phải nhóm (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-03",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 1)",
    "title": "Nhóm $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$, hợp $H = \\bigcup H_n$ và $\\mathbb{C}^*/H_n \\cong S^1$",
    "statement": "Với mỗi số nguyên dương $n$, đặt $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$ (tập các số phức khác $0$ có lũy thừa bậc $n$ là số thực dương). Chứng minh rằng: (a) $H_n$ cùng với phép nhân số phức là một nhóm; (b) $H = \\bigcup_{n \\ge 1} H_n$ là nhóm con của $\\mathbb{C}^*$; (c) $\\mathbb{C}^*/H_n \\cong S^1$, trong đó $S^1 = \\{w \\in \\mathbb{C}^* \\mid |w| = 1\\}$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $H_n \\le \\mathbb{C}^*$",
        "content": "Vì $1^n = 1 \\in \\mathbb{R}^+$ nên $1 \\in H_n \\Rightarrow H_n \\neq \\varnothing$. Với mọi $z, w \\in H_n$, ta có $z^n > 0$ và $w^n > 0$, suy ra $(zw^{-1})^n = \\dfrac{z^n}{w^n} \\in \\mathbb{R}^+$, tức $zw^{-1} \\in H_n$. Vậy $H_n$ là nhóm con của $\\mathbb{C}^*$, do đó là một nhóm với phép nhân số phức."
      },
      {
        "label": "Ý (b): $H = \\bigcup_{n\\ge 1} H_n \\le \\mathbb{C}^*$",
        "content": "Do $1 \\in H_1 \\subseteq H$ nên $H \\neq \\varnothing$. Lấy bất kì $z, w \\in H$; khi đó tồn tại $m, k \\in \\mathbb{Z}^+$ sao cho $z \\in H_m$ ($z^m > 0$) và $w \\in H_k$ ($w^k > 0$). Xét lũy thừa bậc $mk$: $(zw^{-1})^{mk} = \\dfrac{(z^m)^k}{(w^k)^m} \\in \\mathbb{R}^+$. Vậy $zw^{-1} \\in H_{mk} \\subseteq H$. Suy ra $H \\le \\mathbb{C}^*$."
      },
      {
        "label": "Ý (c): Đẳng cấu $\\mathbb{C}^*/H_n \\cong S^1$",
        "content": "Xét ánh xạ $\\varphi: \\mathbb{C}^* \\to S^1$ xác định bởi $\\varphi(z) = \\dfrac{z^n}{|z|^n}$. Ta có $|\\varphi(z)| = \\dfrac{|z^n|}{|z|^n} = 1$ nên $\\varphi$ đi vào $S^1$. Đồng cấu: $\\varphi(zw) = \\dfrac{(zw)^n}{|zw|^n} = \\dfrac{z^n}{|z|^n}\\cdot\\dfrac{w^n}{|w|^n} = \\varphi(z)\\varphi(w)$. Toàn ánh: với mọi $w = e^{i\\theta} \\in S^1$, chọn $z = e^{i\\theta/n} \\in \\mathbb{C}^*$ thì $|z|=1$ và $\\varphi(z) = e^{i\\theta} = w$. Hạt nhân: $z \\in \\operatorname{Ker}\\varphi \\Leftrightarrow \\dfrac{z^n}{|z|^n} = 1 \\Leftrightarrow z^n = |z|^n \\in \\mathbb{R}^+ \\Leftrightarrow z \\in H_n$. Theo Định lí đẳng cấu thứ nhất, $\\mathbb{C}^*/H_n \\cong S^1$."
      }
    ],
    "commonMistakes": "Ở ý (c), nhiều bạn đặt $\\varphi(z) = z/|z|$ thì $\\operatorname{Ker}\\varphi = \\mathbb{R}^+ = H_1$ chứ KHÔNG phải $H_n$! Phải nâng lên lũy thừa $n$ mới có $\\operatorname{Ker}\\varphi = H_n$.",
    "rubric": [
      "Chứng minh đúng $H_n \\le \\mathbb{C}^*$ (0,75đ).",
      "Dùng lũy thừa $mk$ chứng minh $H = \\bigcup H_n \\le \\mathbb{C}^*$ (1,0đ).",
      "Xây dựng đúng toàn cấu $\\varphi(z) = z^n/|z|^n$, tính $\\operatorname{Ker}\\varphi = H_n$ và áp dụng Định lí đẳng cấu thứ nhất (1,25đ)."
    ],
    "thinkingNote": [
      "Tại sao chọn $\\varphi(z) = \\dfrac{z^n}{|z|^n}$ mà không phải $\\dfrac{z}{|z|}$? Ta cần một đồng cấu từ $(\\mathbb{C}^*, \\cdot)$ vào $S^1$ có hạt nhân đúng bằng $H_n = \\{z \\mid z^n > 0\\}$.",
      "Mọi số phức $w \\neq 0$ là số thực dương khi và chỉ khi $\\dfrac{w}{|w|} = 1$. Thay $w = z^n$, ta thu ngay công thức $\\varphi(z) = \\dfrac{z^n}{|z|^n}$ với $\\operatorname{Ker}\\varphi = H_n$!"
    ],
    "extension": [
      "**Biến thể đề K72 CLC & K74A thầy Lộc:** Chứng minh thêm $H_n \\subseteq H_m \\Leftrightarrow n \\mid m$ (chiều thuận đặt $m = qn + r$ với $0 \\le r < n$; nếu $r > 0$, chọn $z = e^{2\\pi i / n} \\in H_n$ thì $z^m = z^r = e^{2\\pi i r/n} \\notin \\mathbb{R}^+$, vô lí!)."
    ]
  },
  {
    "id": "ex-algo-04",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 1)",
    "title": "Nhóm ma trận suy biến $G = \\{\\binom{a\\;a}{a\\;a}\\}$ và Đẳng cấu $G \\cong \\mathbb{R}^*$",
    "statement": "Đặt $G = \\left\\{\\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$. (a) Chứng minh $G$ là một nhóm với phép nhân ma trận; (b) $G$ có phải là một nhóm con của $GL_2(\\mathbb{R})$ không? Giải thích; (c) Chứng minh ánh xạ $\\varphi: G \\to \\mathbb{R}^*, \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mapsto 2a$ là một đẳng cấu nhóm.",
    "solutionSteps": [
      {
        "label": "Ý (a): $G$ là một nhóm với phép nhân ma trận",
        "content": "Ký hiệu $M(a) = \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix}$. Với $a, b \\in \\mathbb{R}^*$, $M(a)M(b) = M(2ab) \\in G$ (vì $2ab \\neq 0$), nên phép nhân đóng trên $G$ và có tính kết hợp (kế thừa từ $M_2(\\mathbb{R})$). Phần tử đơn vị của $G$ là $E = M(\\dfrac{1}{2}) = \\begin{pmatrix} 1/2 & 1/2 \\\\ 1/2 & 1/2 \\end{pmatrix}$ vì $M(a)M(\\dfrac{1}{2}) = M(\\dfrac{1}{2})M(a) = M(a)$. Với mỗi $M(a) \\in G$, phần tử nghịch đảo là $M(\\dfrac{1}{4a}) \\in G$ vì $M(a)M(\\dfrac{1}{4a}) = M(\\dfrac{1}{2}) = E$. Vậy $G$ là nhóm (thậm chí nhóm Abel)."
      },
      {
        "label": "Ý (b): $G$ KHÔNG là nhóm con của $GL_2(\\mathbb{R})$",
        "content": "Với mọi $M(a) \\in G$, ta có $\\det M(a) = a^2 - a^2 = 0$, nên $M(a) \\notin GL_2(\\mathbb{R})$. Vì $G$ thậm chí không là tập con của $GL_2(\\mathbb{R})$, $G$ không thể là nhóm con của $GL_2(\\mathbb{R})$."
      },
      {
        "label": "Ý (c): $\\varphi: G \\to \\mathbb{R}^*$ là đẳng cấu nhóm",
        "content": "Đồng cấu: $\\varphi(M(a)M(b)) = \\varphi(M(2ab)) = 2(2ab) = (2a)(2b) = \\varphi(M(a))\\varphi(M(b))$. Đơn ánh: $\\varphi(M(a)) = \\varphi(M(b)) \\Rightarrow 2a = 2b \\Rightarrow a = b \\Rightarrow M(a) = M(b)$. Toàn ánh: với mọi $y \\in \\mathbb{R}^*$, chọn $a = \\dfrac{y}{2} \\in \\mathbb{R}^*$ thì $\\varphi(M(y/2)) = y$. Vậy $\\varphi$ là đẳng cấu nhóm."
      }
    ],
    "commonMistakes": "Cố kiểm tra $I_2 \\in G$ rồi kết luận nhầm $G$ không phải nhóm! $G$ là một nhóm độc lập có đơn vị riêng là $M(1/2)$, không nằm trong $GL_2(\\mathbb{R})$.",
    "rubric": [
      "Chứng minh đủ đóng, kết hợp, đơn vị $M(1/2)$ và nghịch đảo $M(1/(4a))$ (1,25đ).",
      "Giải thích $\\det M(a) = 0 \\Rightarrow G \\not\\subseteq GL_2(\\mathbb{R})$ (0,75đ).",
      "Chứng minh $\\varphi$ đồng cấu, đơn ánh, toàn ánh (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-05",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K74K (Bài 1)",
    "title": "Nhóm ma trận tam giác trên $G$, $H \\trianglelefteq G$ và $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$",
    "statement": "Xét tập $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{R}, ac \\neq 0\\right\\}$ và tập con $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ là một nhóm với phép nhân ma trận; (b) $H$ là nhóm con chuẩn tắc của $G$; (c) $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $G \\le GL_2(\\mathbb{R})$",
        "content": "Mọi $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\in G$ có $\\det X = ac \\neq 0$ nên $G \\subseteq GL_2(\\mathbb{R})$. Ta có $I_2 \\in G \\Rightarrow G \\neq \\varnothing$. Với $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix}, Y = \\begin{pmatrix} a' & b' \\\\ 0 & c' \\end{pmatrix} \\in G$, ta có $Y^{-1} = \\begin{pmatrix} 1/a' & -b'/(a'c') \\\\ 0 & 1/c' \\end{pmatrix} \\in G$ và $XY^{-1} = \\begin{pmatrix} a/a' & (bc'-ab')/(a'c') \\\\ 0 & c/c' \\end{pmatrix} \\in G$ (vì $\\dfrac{ac}{a'c'} \\neq 0$). Vậy $G$ là nhóm."
      },
      {
        "label": "Ý (b) & (c): Đồng cấu $\\varphi: G \\to \\mathbb{R}^* \\times \\mathbb{R}^*$",
        "content": "Xét ánh xạ $\\varphi: G \\to \\mathbb{R}^* \\times \\mathbb{R}^*$ cho bởi $\\varphi\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} = (a, c)$. Kiểm tra đồng cấu: $\\varphi\\left(\\begin{pmatrix} a_1 & b_1 \\\\ 0 & c_1 \\end{pmatrix}\\begin{pmatrix} a_2 & b_2 \\\\ 0 & c_2 \\end{pmatrix}\\right) = \\varphi\\begin{pmatrix} a_1 a_2 & a_1 b_2 + b_1 c_2 \\\\ 0 & c_1 c_2 \\end{pmatrix} = (a_1 a_2, c_1 c_2) = (a_1, c_1)(a_2, c_2)$. Hạt nhân: $\\operatorname{Ker}\\varphi = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\in G \\mid a = 1, c = 1\\right\\} = H$. Suy ra $H \\trianglelefteq G$. Toàn ánh: với mọi $(a, c) \\in \\mathbb{R}^* \\times \\mathbb{R}^*$, chọn $\\begin{pmatrix} a & 0 \\\\ 0 & c \\end{pmatrix} \\in G$ có ảnh $(a, c)$. Theo Định lí đẳng cấu thứ nhất, $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$."
      }
    ],
    "commonMistakes": "Tính sai ma trận nghịch đảo $Y^{-1}$ (quên chia cho $a'c'$ ở phần tử góc trên phải) hoặc quên kiểm tra $ac \\neq 0$ cho ma trận tích.",
    "rubric": [
      "Chứng minh đúng $G \\le GL_2(\\mathbb{R})$ (1,0đ).",
      "Chứng minh $\\varphi$ đồng cấu, $\\operatorname{Ker}\\varphi = H \\Rightarrow H \\trianglelefteq G$ (1,0đ).",
      "Chứng minh toàn ánh và kết luận $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$ (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-06",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 2a, c, d)",
    "title": "Nhóm $\\Omega$, nhóm con cyclic $\\Omega_n$ và giao $\\Omega_1 \\cap \\dots \\cap \\Omega_{2025}$",
    "statement": "Cho $\\Omega = \\{\\cos\\varphi + i\\sin\\varphi \\mid \\varphi \\in \\mathbb{R}\\}$ và với mỗi $n \\in \\mathbb{Z}^+$, đặt $\\Omega_n = \\left\\{\\cos\\dfrac{k\\pi}{n} + i\\sin\\dfrac{k\\pi}{n} \\mid k \\in \\mathbb{Z}\\right\\}$. Chứng minh rằng: (a) $\\Omega$ là một nhóm với phép nhân số phức; (b) $\\Omega_n$ là một nhóm con cyclic của $\\Omega$; (c) Tập $\\Omega_1 \\cap \\Omega_2 \\cap \\dots \\cap \\Omega_{2025}$ là một nhóm cyclic với phép nhân số phức.",
    "solutionSteps": [
      {
        "label": "Ý (a): $\\Omega \\le \\mathbb{C}^*$",
        "content": "Ta có $1 = \\cos 0 + i\\sin 0 \\in \\Omega \\Rightarrow \\Omega \\neq \\varnothing$. Với mọi $z_1 = \\cos\\varphi_1 + i\\sin\\varphi_1$ và $z_2 = \\cos\\varphi_2 + i\\sin\\varphi_2$ thuộc $\\Omega$: $z_1 z_2^{-1} = \\cos(\\varphi_1 - \\varphi_2) + i\\sin(\\varphi_1 - \\varphi_2) \\in \\Omega$. Vậy $\\Omega$ là nhóm con của $\\mathbb{C}^*$, do đó là một nhóm."
      },
      {
        "label": "Ý (b): $\\Omega_n$ là nhóm con cyclic của $\\Omega$",
        "content": "Đặt $\\zeta_n = \\cos\\dfrac{\\pi}{n} + i\\sin\\dfrac{\\pi}{n} \\in \\Omega$. Theo công thức Moivre, với mọi $k \\in \\mathbb{Z}$: $\\zeta_n^k = \\cos\\dfrac{k\\pi}{n} + i\\sin\\dfrac{k\\pi}{n}$. Suy ra $\\Omega_n = \\{\\zeta_n^k \\mid k \\in \\mathbb{Z}\\} = \\langle \\zeta_n \\rangle$, chính là nhóm con cyclic sinh bởi $\\zeta_n$ trong $\\Omega$ (có cấp $2n$)."
      },
      {
        "label": "Ý (c): $\\Omega_1 \\cap \\Omega_2 \\cap \\dots \\cap \\Omega_{2025}$ là nhóm cyclic",
        "content": "Vì mỗi $\\Omega_j$ ($1 \\le j \\le 2025$) là nhóm con của $\\Omega$, nên giao $K = \\bigcap_{j=1}^{2025} \\Omega_j$ là một nhóm con của $\\Omega$, và do $K \\subseteq \\Omega_1$, $K$ là nhóm con của nhóm cyclic $\\Omega_1$. Mọi nhóm con của nhóm cyclic đều là nhóm cyclic, nên $K$ là nhóm cyclic. (Hơn nữa, $\\Omega_1 = \\{1, -1\\} \\subseteq \\Omega_j$ với mọi $j$ vì $-1 = \\cos\\dfrac{j\\pi}{j} + i\\sin\\dfrac{j\\pi}{j} \\in \\Omega_j$, nên thực tế $K = \\Omega_1 = \\{1, -1\\} = \\langle -1 \\rangle$)."
      }
    ],
    "commonMistakes": "Đọc lướt đề K74 CLC và tưởng $\\Omega_n$ là $\\{e^{2ik\\pi/n}\\}$, dẫn đến tính sai $\\Omega_1 = \\{1\\}$ thay vì $\\{1, -1\\}$ và cấp $\\Omega_n$ là $n$ thay vì $2n$!",
    "rubric": [
      "Chứng minh $\\Omega \\le \\mathbb{C}^*$ (0,75đ).",
      "Chỉ ra phần tử sinh $\\zeta_n = \\cos\\dfrac{\\pi}{n} + i\\sin\\dfrac{\\pi}{n}$ và chứng minh $\\Omega_n = \\langle \\zeta_n \\rangle$ (1,0đ).",
      "Chứng minh giao là nhóm con của nhóm cyclic $\\Omega_1$ (hoặc chỉ ra giao bằng $\\{1, -1\\}$) (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-07",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 2)",
    "title": "Vành ma trận tam giác trên $A$, ideal hai phía $I$, đồng cấu $f: A \\to \\mathbb{Q}$ và tính cực đại",
    "statement": "Xét tập $A = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{Q}\\right\\}$ và $I = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\mid a, b \\in \\mathbb{Q}\\right\\}$. Chứng minh rằng: (a) $A$ là một vành (vành con của $M_2(\\mathbb{Q})$); (b) $I$ là ideal hai phía của $A$; (c) Ánh xạ $f: A \\to \\mathbb{Q}, \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mapsto c$ là đồng cấu vành; (d) Nếu $J$ là ideal của $A$ thỏa $I \\subsetneq J$ thì $J = A$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $A$ là vành con của $M_2(\\mathbb{Q})$",
        "content": "$0_2 \\in A \\Rightarrow A \\neq \\varnothing$. Với $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix}, Y = \\begin{pmatrix} a' & b' \\\\ 0 & c' \\end{pmatrix} \\in A$: $X - Y = \\begin{pmatrix} a-a' & b-b' \\\\ 0 & c-c' \\end{pmatrix} \\in A$ và $XY = \\begin{pmatrix} aa' & ab'+bc' \\\\ 0 & cc' \\end{pmatrix} \\in A$. Vậy $A$ là vành con của $M_2(\\mathbb{Q})$, do đó là một vành (có đơn vị $I_2$)."
      },
      {
        "label": "Ý (b): $I$ là ideal hai phía của $A$",
        "content": "$0_2 \\in I \\Rightarrow I \\neq \\varnothing$; hiệu hai ma trận thuộc $I$ hiển nhiên thuộc $I$. Với $M = \\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\in I$ và $X = \\begin{pmatrix} x & y \\\\ 0 & z \\end{pmatrix} \\in A$: $XM = \\begin{pmatrix} xa & xb \\\\ 0 & 0 \\end{pmatrix} \\in I$ và $MX = \\begin{pmatrix} ax & ay+bz \\\\ 0 & 0 \\end{pmatrix} \\in I$. Vậy $I$ là ideal hai phía của $A$."
      },
      {
        "label": "Ý (c): $f: A \\to \\mathbb{Q}$ là đồng cấu vành",
        "content": "Với $X, Y \\in A$ như trên: $f(X+Y) = c+c' = f(X)+f(Y)$ và $f(XY) = cc' = f(X)f(Y)$. Vậy $f$ là đồng cấu vành (hơn nữa là toàn cấu với $\\operatorname{Ker} f = I$)."
      },
      {
        "label": "Ý (d): $I \\subsetneq J \\Rightarrow J = A$",
        "content": "Lấy $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\in J \\setminus I$. Vì $X \\notin I$ nên $c \\neq 0$. Ta có $M_1 = \\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\in I \\subset J$, suy ra $X - M_1 = \\begin{pmatrix} 0 & 0 \\\\ 0 & c \\end{pmatrix} \\in J$. Nhân với $\\begin{pmatrix} 0 & 0 \\\\ 0 & c^{-1} \\end{pmatrix} \\in A$ được $\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in J$. Mặt khác $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\in I \\subset J$, cộng hai ma trận thuộc $J$ ta được $I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in J$. Vì $J$ là ideal chứa đơn vị $I_2$, suy ra $J = A$."
      }
    ],
    "commonMistakes": "Chỉ kiểm tra $XM \\in I$ mà quên kiểm tra $MX \\in I$ (mất điểm vì $A$ không giao hoán!); hoặc ở ý (d) dùng trực tiếp tiêu chuẩn $A/I \\cong \\mathbb{Q}$ trường mà quên giải thích quy tắc tương ứng ideal cho vành không giao hoán.",
    "rubric": [
      "Chứng minh $A$ là vành con (0,75đ).",
      "Chứng minh $I$ là ideal hai phía đủ trái và phải (1,0đ).",
      "Chứng minh $f$ là đồng cấu vành (0,75đ).",
      "Chứng minh $I_2 \\in J \\Rightarrow J = A$ chặt chẽ (1,5đ)."
    ]
  },
  {
    "id": "ex-algo-08",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 3a,b) & K73K (Bài 2c)",
    "title": "Đẳng cấu vành $\\mathbb{Z}[i\\sqrt{3}] \\cong \\mathbb{Z}[x]/(x^2+3)$ và $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$",
    "statement": "Sử dụng Định lí đẳng cấu thứ nhất cho vành, chứng minh hai đẳng cấu vành sau: (a) $\\mathbb{Z}[x]/(x^2 + 3) \\cong \\mathbb{Z}[i\\sqrt{3}]$; (b) $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $\\mathbb{Z}[x]/(x^2+3) \\cong \\mathbb{Z}[i\\sqrt{3}]$",
        "content": "Xét ánh xạ thế giá trị $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}[i\\sqrt{3}], f(x) \\mapsto f(i\\sqrt{3})$. Đây là đồng cấu vành (do tính chất phép cộng và nhân đa thức). Toàn ánh: với mọi $a + bi\\sqrt{3} \\in \\mathbb{Z}[i\\sqrt{3}]$, chọn $f(x) = a + bx \\in \\mathbb{Z}[x]$ thì $\\varphi(f) = a + bi\\sqrt{3}$. Tính $\\operatorname{Ker}\\varphi$: rõ ràng $(x^2+3) \\subseteq \\operatorname{Ker}\\varphi$ vì $(i\\sqrt{3})^2 + 3 = 0$. Ngược lại, lấy $f(x) \\in \\operatorname{Ker}\\varphi$. Do $x^2+3$ là đa thức monic, chia có dư trong $\\mathbb{Z}[x]$ ta viết $f(x) = (x^2+3)q(x) + (a + bx)$ với $a, b \\in \\mathbb{Z}$. Thay $x = i\\sqrt{3}$ được $0 = a + bi\\sqrt{3} \\Rightarrow a = b = 0 \\Rightarrow f(x) \\in (x^2+3)$. Vậy $\\operatorname{Ker}\\varphi = (x^2+3)$, suy ra $\\mathbb{Z}[x]/(x^2+3) \\cong \\mathbb{Z}[i\\sqrt{3}]$."
      },
      {
        "label": "Ý (b): $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$",
        "content": "Xét $\\psi: \\mathbb{Z} \\to \\mathbb{Z}_3 \\times \\mathbb{Z}_5, n \\mapsto ([n]_3, [n]_5)$. Dễ kiểm tra $\\psi$ là đồng cấu vành. Hạt nhân: $n \\in \\operatorname{Ker}\\psi \\Leftrightarrow 3 \\mid n$ và $5 \\mid n \\Leftrightarrow 15 \\mid n$ (vì $\\gcd(3, 5) = 1$), tức $\\operatorname{Ker}\\psi = 15\\mathbb{Z}$. Do đó $\\mathbb{Z}/15\\mathbb{Z} \\cong \\operatorname{Im}\\psi \\subseteq \\mathbb{Z}_3 \\times \\mathbb{Z}_5$. So sánh lực lượng: $|\\operatorname{Im}\\psi| = |\\mathbb{Z}_{15}| = 15 = |\\mathbb{Z}_3 \\times \\mathbb{Z}_5|$, nên $\\operatorname{Im}\\psi = \\mathbb{Z}_3 \\times \\mathbb{Z}_5$ ($\\psi$ toàn ánh). Vậy $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$."
      }
    ],
    "commonMistakes": "Ở ý (a), quên giải thích tại sao phép chia cho $x^2+3$ thực hiện được ngay trong $\\mathbb{Z}[x]$ (nhờ hệ số cao nhất bằng $1$, tức đa thức monic!).",
    "rubric": [
      "Dựng $\\varphi$, chứng minh toàn ánh và tính chính xác $\\operatorname{Ker}\\varphi = (x^2+3)$ (1,5đ).",
      "Dựng $\\psi$, tính $\\operatorname{Ker}\\psi = 15\\mathbb{Z}$ và chứng minh toàn ánh bằng lực lượng hoặc Bézout (1,5đ)."
    ],
    "thinkingNote": [
      "Tại sao dùng ánh xạ thế $\\varphi(f(x)) = f(i\\sqrt{3})$? Vì trong vành thương $\\mathbb{Z}[x]/(x^2+3)$, lớp của $x$ thỏa $x^2 = -3$, đóng vai trò y hệt số $i\\sqrt{3}$.",
      "Điểm mấu chốt khi chứng minh $\\operatorname{Ker}\\varphi \\subseteq (x^2+3)$ là $x^2 + 3$ có hệ số cao nhất bằng $1$ (**đa thức monic**), nên chia có dư thực hiện được *ngay trong $\\mathbb{Z}[x]$* mà không cần sang $\\mathbb{Q}[x]$."
    ]
  },
  {
    "id": "ex-algo-09",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 4) & K74A Ca 1 (Câu 4)",
    "title": "Chứng minh $I = (x, y)$ cực đại trong $\\mathbb{R}[x, y]$ và $K = (x, 2)$ cực đại trong $\\mathbb{Z}[x]$",
    "statement": "(a) Trong vành đa thức hai biến $\\mathbb{R}[x, y]$, chứng minh $I = \\{xf + yg \\mid f, g \\in \\mathbb{R}[x, y]\\}$ là ideal cực đại. (b) Trong vành $\\mathbb{Z}[x]$, chứng minh $K = \\{xf(x) + 2k \\mid f(x) \\in \\mathbb{Z}[x], k \\in \\mathbb{Z}\\}$ là ideal cực đại.",
    "solutionSteps": [
      {
        "label": "Ý (a): $I = (x, y)$ cực đại trong $\\mathbb{R}[x, y]$",
        "content": "Xét ánh xạ $\\varphi: \\mathbb{R}[x, y] \\to \\mathbb{R}$ xác định bởi $\\varphi(P(x, y)) = P(0, 0)$. Dễ kiểm tra $\\varphi$ là đồng cấu vành và là toàn ánh (với mọi $c \\in \\mathbb{R}$, lấy đa thức hằng $c$). Rõ ràng $I \\subseteq \\operatorname{Ker}\\varphi$. Ngược lại, nếu $P(x, y) \\in \\operatorname{Ker}\\varphi$ thì hệ số tự do $P(0, 0) = 0$, nên mọi đơn thức của $P$ đều chứa ít nhất một biến $x$ hoặc $y$; nhóm các đơn thức chứa $x$ ra ngoài và các đơn thức còn lại chứa $y$, ta viết được $P(x, y) = xf + yg \\in I$. Do đó $\\operatorname{Ker}\\varphi = I$ là ideal, và $\\mathbb{R}[x, y]/I \\cong \\mathbb{R}$ là một trường. Vậy $I$ là ideal cực đại."
      },
      {
        "label": "Ý (b): $K = (x, 2)$ cực đại trong $\\mathbb{Z}[x]$",
        "content": "Xét đồng cấu vành $\\psi: \\mathbb{Z}[x] \\to \\mathbb{Z}_2, h(x) \\mapsto \\overline{h(0)}$. Ánh xạ $\\psi$ toàn ánh (ảnh của $0, 1$ là $\\bar{0}, \\bar{1}$). Hạt nhân: $h(x) \\in \\operatorname{Ker}\\psi \\Leftrightarrow 2 \\mid h(0) \\Leftrightarrow h(0) = 2k \\; (k \\in \\mathbb{Z}) \\Leftrightarrow h(x) = xf(x) + 2k \\in K$. Do đó $K = \\operatorname{Ker}\\psi$ là ideal và $\\mathbb{Z}[x]/K \\cong \\mathbb{Z}_2$ là trường, suy ra $K$ là ideal cực đại của $\\mathbb{Z}[x]$."
      }
    ],
    "commonMistakes": "Chỉ kiểm tra $I \\subseteq \\operatorname{Ker}\\varphi$ mà quên chứng minh bao hàm ngược $\\operatorname{Ker}\\varphi \\subseteq I$.",
    "rubric": [
      "Chứng minh $\\varphi$ toàn cấu, $\\operatorname{Ker}\\varphi = I$ hai chiều và kết luận $I$ cực đại (1,5đ).",
      "Chứng minh $\\psi$ toàn cấu, $\\operatorname{Ker}\\psi = K$ hai chiều và kết luận $K$ cực đại (1,5đ)."
    ]
  },
  {
    "id": "ex-algo-10",
    "chapter": 5,
    "proofKind": "quy-trinh",
    "difficulty": "standard",
    "source": "K73K (Bài 3) & K74A+E Ca 2 (Câu 3b)",
    "title": "Chứng minh $\\mathbb{Z}[i]$ và $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid (suy ra PID) bằng chuẩn $N(\\alpha)$",
    "statement": "Sử dụng hàm chuẩn $N$, chứng minh rằng hai miền nguyên sau là vành Euclid (từ đó suy ra chúng là vành chính): (a) Vành số nguyên Gauss $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$; (b) Vành $\\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $\\mathbb{Z}[i]$ là vành Euclid",
        "content": "$\\mathbb{Z}[i]$ là vành con có đơn vị của trường $\\mathbb{C}$ nên là miền nguyên. Xét hàm $N(a+bi) = a^2 + b^2 \\in \\mathbb{N}$ (nhân tính: $N(\\alpha\\beta) = |\\alpha\\beta|^2 = N(\\alpha)N(\\beta)$). Lấy $\\alpha, \\beta \\in \\mathbb{Z}[i], \\beta \\neq 0$. Trong $\\mathbb{C}$, viết $\\dfrac{\\alpha}{\\beta} = \\dfrac{\\alpha\\bar{\\beta}}{N(\\beta)} = u + vi$ với $u, v \\in \\mathbb{Q}$. Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|u - q_1| \\le \\dfrac{1}{2}$ và $|v - q_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2 i \\in \\mathbb{Z}[i]$ và $r = \\alpha - \\beta q \\in \\mathbb{Z}[i]$. Nếu $r \\neq 0$ thì $N(r) = N(\\beta)N\\left(\\dfrac{\\alpha}{\\beta} - q\\right) = N(\\beta)\\left((u-q_1)^2 + (v-q_2)^2\\right) \\le N(\\beta)\\left(\\dfrac{1}{4} + \\dfrac{1}{4}\\right) = \\dfrac{1}{2}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[i]$ là vành Euclid (nên là PID)."
      },
      {
        "label": "Ý (b): $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid",
        "content": "$\\mathbb{Z}[\\sqrt{2}]$ là vành con có đơn vị của $\\mathbb{R}$ nên là miền nguyên. Xét $N(a+b\\sqrt{2}) = |a^2 - 2b^2| \\in \\mathbb{N}$ (dễ kiểm tra $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$). Với $\\alpha, \\beta \\in \\mathbb{Z}[\\sqrt{2}], \\beta \\neq 0$, nhân liên hợp ta viết $\\dfrac{\\alpha}{\\beta} = u + v\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $q_1, q_2 \\in \\mathbb{Z}$ thỏa $\\varepsilon_1 = u - q_1, \\varepsilon_2 = v - q_2$ có $|\\varepsilon_1|, |\\varepsilon_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2\\sqrt{2}$ và $r = \\alpha - \\beta q$. Vì $0 \\le \\varepsilon_1^2 \\le \\dfrac{1}{4}$ và $0 \\le 2\\varepsilon_2^2 \\le \\dfrac{1}{2}$, suy ra $-\\dfrac{1}{2} \\le \\varepsilon_1^2 - 2\\varepsilon_2^2 \\le \\dfrac{1}{4}$, nên $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\dfrac{1}{2}$. Do đó nếu $r \\neq 0$ thì $N(r) = N(\\beta)|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\dfrac{1}{2}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid (nên là PID)."
      }
    ],
    "commonMistakes": "Dùng bất đẳng thức tam giác thô $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\varepsilon_1^2 + 2\\varepsilon_2^2 \\le \\dfrac{3}{4}$ thì vẫn đúng cho $\\sqrt{2}$, nhưng với $\\sqrt{3}$ bất đẳng thức tam giác cho $\\dfrac{1}{4} + \\dfrac{3}{4} = 1$ (không chặt!). Hãy tập thói quen kẹp hai phía $-\\dfrac{d}{4} \\le \\varepsilon_1^2 - d\\varepsilon_2^2 \\le \\dfrac{1}{4}$!",
    "rubric": [
      "Nêu rõ miền nguyên và tính nhân tính của chuẩn $N$ (0,5đ).",
      "Trình bày đúng quy trình làm tròn và đánh giá $N(r) < N(\\beta)$ cho $\\mathbb{Z}[i]$ (1,25đ).",
      "Trình bày đúng quy trình làm tròn và đánh giá $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\dfrac{1}{2} < 1$ cho $\\mathbb{Z}[\\sqrt{2}]$ (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-11",
    "chapter": 5,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K74K (Bài 3)",
    "title": "Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid và chỉ có hữu hạn ideal chứa $J \\neq (0)$",
    "statement": "Xét miền nguyên $A = \\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $A$ là một vành Euclid; (b) Cho $J$ là một ideal khác $0$ của $A$. Chứng minh rằng chỉ có hữu hạn ideal của $A$ chứa $J$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid",
        "content": "Xét chuẩn $N(a+bi\\sqrt{2}) = a^2 + 2b^2 \\in \\mathbb{N}$ (nhân tính vì $N(\\alpha) = |\\alpha|^2$). Với $\\alpha, \\beta \\in A, \\beta \\neq 0$, viết $\\dfrac{\\alpha}{\\beta} = u + vi\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|u - q_1| \\le \\dfrac{1}{2}, |v - q_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2 i\\sqrt{2} \\in A, r = \\alpha - \\beta q$. Nếu $r \\neq 0$ thì $N(r) = N(\\beta)\\left((u-q_1)^2 + 2(v-q_2)^2\\right) \\le N(\\beta)\\left(\\dfrac{1}{4} + \\dfrac{2}{4}\\right) = \\dfrac{3}{4}N(\\beta) < N(\\beta)$. Vậy $A$ là vành Euclid."
      },
      {
        "label": "Ý (b): Chỉ có hữu hạn ideal chứa $J \\neq (0)$",
        "content": "Vì $A$ là vành Euclid nên $A$ là vành chính (PID). Do $J \\neq (0)$, tồn tại $0 \\neq \\alpha \\in A$ sao cho $J = (\\alpha)$. Nếu $I$ là một ideal của $A$ thỏa $J \\subseteq I$ thì $I = (\\beta)$ với $\\beta \\in A$ nào đó, và $(\\alpha) \\subseteq (\\beta) \\Leftrightarrow \\beta \\mid \\alpha$. Lấy chuẩn, ta có $N(\\beta) \\mid N(\\alpha)$, suy ra $1 \\le N(\\beta) \\le N(\\alpha)$. Viết $\\beta = a + bi\\sqrt{2}$, bất đẳng thức $a^2 + 2b^2 \\le N(\\alpha)$ chỉ có hữu hạn cặp số nguyên $(a, b)$ thỏa mãn. Do đó chỉ có hữu hạn phần tử $\\beta$ có thể là ước của $\\alpha$, kéo theo chỉ có hữu hạn ideal $I = (\\beta)$ chứa $J$."
      }
    ],
    "commonMistakes": "Quên bước $A$ là ED $\\Rightarrow A$ là PID để viết $J = (\\alpha)$ và $I = (\\beta)$.",
    "rubric": [
      "Chứng minh đúng $A$ là vành Euclid với chặn $\\dfrac{3}{4} < 1$ (1,5đ).",
      "Suy ra PID, liên hệ $J \\subseteq I \\Leftrightarrow \\beta \\mid \\alpha$, và chứng minh chỉ có hữu hạn ideal $I$ (1,5đ)."
    ]
  },
  {
    "id": "ex-algo-12",
    "chapter": 5,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 3a)",
    "title": "Chứng minh $\\mathbb{Z}[\\sqrt{3}]$ là vành chính (qua vành Euclid với chuẩn $|a^2 - 3b^2|$)",
    "statement": "Chứng minh rằng vành $\\mathbb{Z}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$ với phép cộng và phép nhân thông thường của các số thực là một vành chính (PID).",
    "solutionSteps": [
      {
        "label": "Bước 1: Miền nguyên và hàm chuẩn",
        "content": "$\\mathbb{Z}[\\sqrt{3}]$ là vành con có đơn vị $1$ của trường $\\mathbb{R}$, nên là miền nguyên. Xét hàm $N: \\mathbb{Z}[\\sqrt{3}] \\setminus \\{0\\} \\to \\mathbb{N}$ định nghĩa bởi $N(a+b\\sqrt{3}) = |a^2 - 3b^2|$. Dễ kiểm tra bằng đồng nhất thức $(a^2-3b^2)(c^2-3d^2) = (ac+3bd)^2 - 3(ad+bc)^2$ rằng $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$."
      },
      {
        "label": "Bước 2: Phép chia Euclid và kẹp hai phía",
        "content": "Lấy $\\alpha, \\beta \\in \\mathbb{Z}[\\sqrt{3}], \\beta \\neq 0$. Trong $\\mathbb{R}$, viết $\\dfrac{\\alpha}{\\beta} = u + v\\sqrt{3}$ với $u, v \\in \\mathbb{Q}$. Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $\\varepsilon_1 = u - q_1$ và $\\varepsilon_2 = v - q_2$ thỏa $|\\varepsilon_1| \\le \\dfrac{1}{2}, |\\varepsilon_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2\\sqrt{3} \\in \\mathbb{Z}[\\sqrt{3}]$ và $r = \\alpha - \\beta q$. Vì $0 \\le \\varepsilon_1^2 \\le \\dfrac{1}{4}$ và $0 \\le 3\\varepsilon_2^2 \\le \\dfrac{3}{4}$, ta có: $$-\\dfrac{3}{4} \\le \\varepsilon_1^2 - 3\\varepsilon_2^2 \\le \\dfrac{1}{4} \\implies |\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\dfrac{3}{4} < 1.$$"
      },
      {
        "label": "Bước 3: Kết luận ED $\\Rightarrow$ PID",
        "content": "Nếu $r \\neq 0$ thì $N(r) = N(\\beta)\\cdot|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\dfrac{3}{4}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[\\sqrt{3}]$ là vành Euclid. Vì mọi vành Euclid đều là vành chính, suy ra $\\mathbb{Z}[\\sqrt{3}]$ là vành chính."
      }
    ],
    "commonMistakes": "Dùng bất đẳng thức tam giác $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\varepsilon_1^2 + 3\\varepsilon_2^2 \\le 1$ làm hỏng phép chứng minh $N(r) < N(\\beta)$!",
    "rubric": [
      "Khẳng định miền nguyên và kiểm tra tính nhân tính của $N(a+b\\sqrt{3}) = |a^2 - 3b^2|$ (0,5đ).",
      "Thực hiện làm tròn và kẹp hai phía chặt chẽ $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\dfrac{3}{4} < 1$ (1,5đ).",
      "Kết luận ED suy ra PID (0,5đ)."
    ]
  },
  {
    "id": "ex-algo-13",
    "chapter": 6,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "K74A+E Ca 2 (Câu 4a) & K73K (Bài 4a)",
    "title": "Chứng minh bất khả quy trên $\\mathbb{Q}[x]$ và $\\mathbb{Z}[x]$: Eisenstein, Đổi biến & Hệ số bất định",
    "statement": "Xét tính bất khả quy trên $\\mathbb{Q}[x]$ (và $\\mathbb{Z}[x]$) của các đa thức sau (giải thích chặt chẽ): (a) $f_1(x) = x^6 - 10x^4 + 5$; (b) $f_2(x) = x^4 - 2025$ và $f_3(x) = x^{2025} + 1$; (c) $p(x) = x^4 + x^2 + 64$ trong $\\mathbb{Z}[x]$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $f_1(x) = x^6 - 10x^4 + 5$ bất khả quy",
        "content": "Chọn số nguyên tố $p = 5$: $5 \\nmid 1$ (hệ số cao nhất), $5 \\mid (-10)$ và $5 \\mid 5$ (mọi hệ số còn lại kể cả các hệ số $0$), và $5^2 = 25 \\nmid 5$. Theo Tiêu chuẩn Eisenstein, $f_1(x)$ bất khả quy trên $\\mathbb{Q}[x]$ (và nguyên bản nên bất khả quy trong $\\mathbb{Z}[x]$)."
      },
      {
        "label": "Ý (b): $f_2$ và $f_3$ đều KHẢ QUY",
        "content": "$f_2(x) = x^4 - 2025 = x^4 - 45^2 = (x^2 - 45)(x^2 + 45)$ khả quy trên $\\mathbb{Q}[x]$. Với $f_3(x) = x^{2025} + 1$, vì $2025$ lẻ nên $f_3(-1) = (-1)^{2025} + 1 = 0$, suy ra $f_3(x) = (x+1)(x^{2024} - x^{2023} + \\dots - x + 1)$ khả quy trên $\\mathbb{Q}[x]$."
      },
      {
        "label": "Ý (c): $p(x) = x^4 + x^2 + 64$ bất khả quy trong $\\mathbb{Z}[x]$",
        "content": "Đa thức $p(x)$ nguyên bản và $p(x) \\ge 64 > 0, \\forall x \\in \\mathbb{R}$ nên không có nhân tử bậc $1$ trong $\\mathbb{Z}[x]$. Giả sử $p(x)$ khả quy trong $\\mathbb{Z}[x]$ thì phải tách thành $p(x) = (x^2 + ax + b)(x^2 + cx + d)$ ($a,b,c,d \\in \\mathbb{Z}$). Đồng nhất hệ số $x^3 \\Rightarrow c = -a$. Khi đó: (1) $b + d - a^2 = 1$; (2) $a(d - b) = 0$; (3) $bd = 64$. Xét 2 trường hợp từ (2): Nếu $a = 0$ thì $b+d = 1, bd = 64 \\Rightarrow t^2 - t + 64 = 0$ có $\\Delta = -255 < 0$ (vô nghiệm). Nếu $a \\neq 0$ thì $b = d \\Rightarrow b^2 = 64 \\Rightarrow b = \\pm 8$. Với $b = 8 \\Rightarrow 16 - a^2 = 1 \\Rightarrow a^2 = 15$ (vô nghiệm nguyên); với $b = -8 \\Rightarrow -16 - a^2 = 1 \\Rightarrow a^2 = -17$ (vô lí). Vậy $p(x)$ bất khả quy trong $\\mathbb{Z}[x]$."
      }
    ],
    "commonMistakes": "Ở ý (c), quên xét trường hợp $b = d = -8$ hoặc chỉ chứng minh vô nghiệm hữu tỉ mà quên xét trường hợp tách thành hai đa thức bậc $2$.",
    "rubric": [
      "Áp dụng đúng Tiêu chuẩn Eisenstein cho $f_1$ với $p = 5$ (0,75đ).",
      "Chỉ ra phân tích chứng tỏ $f_2, f_3$ khả quy (0,75đ).",
      "Chứng minh $p(x)$ vô nghiệm và giải đủ hai trường hợp hệ số bất định bậc 2 (1,5đ)."
    ]
  },
  {
    "id": "ex-th-01",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 3a)",
    "title": "Vành giao hoán có mọi ideal thực sự là ideal nguyên tố $\\Leftrightarrow$ Trường",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. Chứng minh rằng mọi ideal thực sự của $A$ đều là ideal nguyên tố khi và chỉ khi $A$ là một trường.",
    "solutionSteps": [
      {
        "label": "Chiều $(\\Leftarrow)$: $A$ là trường",
        "content": "Nếu $A$ là trường thì $A$ chỉ có duy nhất một ideal thực sự là $I = \\{0\\}$. Vì mọi trường đều là miền nguyên ($ab = 0 \\Rightarrow a = 0$ hoặc $b = 0$), nên $\\{0\\}$ là ideal nguyên tố."
      },
      {
        "label": "Chiều $(\\Rightarrow)$: Bước 1 — $A$ là miền nguyên",
        "content": "Vì $1 \\neq 0$, ideal $I = \\{0\\}$ là một ideal thực sự của $A$. Theo giả thiết, $\\{0\\}$ là ideal nguyên tố, tức $ab = 0 \\Rightarrow a = 0$ hoặc $b = 0$. Vậy $A$ là một miền nguyên."
      },
      {
        "label": "Chiều $(\\Rightarrow)$: Bước 2 — Mọi $a \\neq 0$ đều khả nghịch",
        "content": "Lấy bất kì $a \\in A \\setminus \\{0\\}$, xét ideal chính $J = (a^2)$. Nếu $J = A$ thì $1 \\in (a^2) \\Rightarrow \\exists b \\in A: a^2 b = 1 \\Rightarrow a(ab) = 1$, tức $a$ khả nghịch. Nếu $J \\neq A$ thì $J$ là ideal thực sự nên theo giả thiết $J$ là ideal nguyên tố. Vì $a \\cdot a = a^2 \\in (a^2)$, tính nguyên tố kéo theo $a \\in (a^2)$, tức tồn tại $b \\in A$ sao cho $a = a^2 b \\Leftrightarrow a(1 - ab) = 0$. Do $A$ là miền nguyên và $a \\neq 0$, suy ra $1 - ab = 0 \\Leftrightarrow ab = 1$, nên $a$ cũng khả nghịch! Vậy $A$ là một trường."
      }
    ],
    "commonMistakes": "Quên chứng minh $A$ là miền nguyên trước (nhờ giả thiết $\\{0\\}$ nguyên tố) nên bước rút gọn $a(1-ab) = 0 \\Rightarrow ab = 1$ sẽ thiếu căn cứ!",
    "rubric": [
      "Chứng minh chiều $(\\Leftarrow)$ (0,5đ).",
      "Chỉ ra $\\{0\\}$ thực sự nên nguyên tố $\\Rightarrow A$ miền nguyên (0,75đ).",
      "Xét ideal $(a^2)$ cho $a \\neq 0$, xử lí đủ 2 trường hợp $(a^2) = A$ và $(a^2) \\subsetneq A$ để kết luận $a$ khả nghịch (1,25đ)."
    ]
  },
  {
    "id": "ex-th-02",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 3b)",
    "title": "Trường $F$ có $\\operatorname{char}(F) \\neq 2$ và $F^*$ cyclic $\\Rightarrow F$ hữu hạn",
    "statement": "Chứng minh rằng nếu $F$ là một trường có đặc số khác $2$ ($\\operatorname{char}(F) \\neq 2$) và nhóm nhân $F^* = F \\setminus \\{0\\}$ là nhóm cyclic thì $F$ là trường hữu hạn.",
    "solutionSteps": [
      {
        "label": "Bước 1: Giả sử phản chứng $F$ vô hạn",
        "content": "Giả sử $F$ là trường vô hạn. Khi đó nhóm nhân $F^* = F \\setminus \\{0\\}$ là một nhóm cyclic vô hạn, giả sử $F^* = \\langle g \\rangle = \\{g^k \\mid k \\in \\mathbb{Z}\\}$ với $g^m \\neq g^n$ khi $m \\neq n$."
      },
      {
        "label": "Bước 2: Xét phần tử $-1 \\in F^*$",
        "content": "Vì $\\operatorname{char}(F) \\neq 2$, ta có $1 + 1 \\neq 0$, suy ra $-1 \\neq 1$. Do $-1 \\in F^* = \\langle g \\rangle$, tồn tại số nguyên $k \\neq 0$ sao cho $-1 = g^k$."
      },
      {
        "label": "Bước 3: Dẫn đến mâu thuẫn",
        "content": "Bình phương hai vế ta được $g^{2k} = (-1)^2 = 1 = g^0$. Vì $F^*$ cyclic vô hạn nên $g^{2k} = g^0 \\Rightarrow 2k = 0 \\Rightarrow k = 0$, suy ra $-1 = g^0 = 1$, mâu thuẫn với $\\operatorname{char}(F) \\neq 2$! Vậy $F^*$ phải hữu hạn, kéo theo $F = F^* \\cup \\{0\\}$ là trường hữu hạn."
      }
    ],
    "commonMistakes": "Cố giải bài toán bằng cách xét $\\operatorname{char}(F) = 0$ hay $p$ phức tạp mà quên mất tính chất cực kì gọn: nhóm cyclic vô hạn $\\mathbb{Z}$ KHÔNG có phần tử nào khác đơn vị có cấp hữu hạn (trong khi $-1$ có cấp $2$!).",
    "rubric": [
      "Nhận xét từ $\\operatorname{char}(F) \\neq 2$ suy ra $-1 \\neq 1$ và $(-1)^2 = 1$ (0,75đ).",
      "Lập luận chặt chẽ: nếu $F$ vô hạn thì $F^*$ cyclic vô hạn nên không có phần tử cấp 2, dẫn đến mâu thuẫn (1,75đ)."
    ]
  },
  {
    "id": "ex-th-03",
    "chapter": 6,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì (Bài 2a,b) & K74K (Bài 2)",
    "title": "Đẳng cấu $A[x]/I[x] \\cong (A/I)[x]$ và đặc trưng $I[x]$ là ideal nguyên tố",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$ và $I$ là một ideal của $A$. Đặt $I[x] = \\{f(x) \\in A[x] \\mid \\text{mọi hệ số của } f(x) \\text{ đều thuộc } I\\}$. Chứng minh rằng: (a) $I[x]$ là ideal của $A[x]$; (b) $A[x]/I[x] \\cong (A/I)[x]$; (c) $I[x]$ là ideal nguyên tố của $A[x]$ khi và chỉ khi $I$ là ideal nguyên tố của $A$.",
    "solutionSteps": [
      {
        "label": "Ý (a) & (b): Toàn cấu $\\varphi: A[x] \\to (A/I)[x]$",
        "content": "Định nghĩa $\\varphi: A[x] \\to (A/I)[x]$ bởi $\\varphi\\left(\\sum_{k=0}^n a_k x^k\\right) = \\sum_{k=0}^n \\bar{a}_k x^k$ (với $\\bar{a}_k = a_k + I$). Với $f = \\sum a_k x^k, g = \\sum b_k x^k$: $\\varphi(f+g) = \\sum \\overline{a_k+b_k} x^k = \\varphi(f)+\\varphi(g)$; và hệ số bậc $m$ của $\\varphi(fg)$ là $\\overline{\\sum_{i+j=m} a_i b_j} = \\sum_{i+j=m} \\bar{a}_i \\bar{b}_j$, chính là hệ số bậc $m$ của $\\varphi(f)\\varphi(g)$. Vậy $\\varphi$ là đồng cấu vành. Rõ ràng $\\varphi$ toàn ánh, và $\\operatorname{Ker}\\varphi = \\{f \\in A[x] \\mid \\bar{a}_k = \\bar{0}, \\forall k\\} = I[x]$. Do đó $I[x]$ là ideal và theo Định lí đẳng cấu thứ nhất, $A[x]/I[x] \\cong (A/I)[x]$."
      },
      {
        "label": "Ý (c): Đặc trưng ideal nguyên tố",
        "content": "Ta có chuỗi tương đương: $I[x]$ là ideal nguyên tố của $A[x] \\Leftrightarrow A[x]/I[x]$ là miền nguyên $\\Leftrightarrow (A/I)[x]$ là miền nguyên $\\Leftrightarrow A/I$ là miền nguyên $\\Leftrightarrow I$ là ideal nguyên tố của $A$."
      }
    ],
    "commonMistakes": "Ở ý (c), quên chứng minh hoặc viện dẫn bổ đề trung gian '$B[x]$ là miền nguyên $\\Leftrightarrow B$ là miền nguyên' (nên viết ngắn gọn cả hai chiều của bổ đề này để đạt điểm tối đa).",
    "rubric": [
      "Chứng minh $\\varphi$ là toàn cấu vành và $\\operatorname{Ker}\\varphi = I[x]$ (1,5đ).",
      "Suy ra $A[x]/I[x] \\cong (A/I)[x]$ (0,5đ).",
      "Liên kết qua miền nguyên $(A/I)[x] \\Leftrightarrow A/I$ để kết luận ý (c) (1,0đ)."
    ]
  },
  {
    "id": "ex-th-04",
    "chapter": 6,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 3a)",
    "title": "Vành đa thức $A[x]$ là vành chính (PID) $\\Leftrightarrow A$ là trường",
    "statement": "Cho $A$ là một vành giao hoán có đơn vị $1 \\neq 0$. Chứng minh rằng vành đa thức $A[x]$ là một vành chính (PID) khi và chỉ khi $A$ là một trường.",
    "solutionSteps": [
      {
        "label": "Chiều $(\\Leftarrow)$: $A$ trường $\\Rightarrow A[x]$ PID",
        "content": "Nếu $A$ là trường thì trong $A[x]$ có thuật toán chia có dư theo bậc $\\deg$, nên $A[x]$ là vành Euclid, do đó $A[x]$ là vành chính."
      },
      {
        "label": "Chiều $(\\Rightarrow)$: Cách 1 — Dùng ideal $(a, x)$",
        "content": "Giả sử $A[x]$ là PID. Khi đó $A[x]$ là miền nguyên, suy ra vành con $A$ cũng là miền nguyên. Lấy bất kì $a \\in A \\setminus \\{0\\}$, xét ideal $I = (a, x)$ trong $A[x]$. Do $A[x]$ là PID, tồn tại $d(x) \\in A[x]$ sao cho $(a, x) = (d(x))$. Vì $a \\in (d(x))$ nên $a = d(x)h(x)$; so sánh bậc trong miền nguyên $A[x]$ suy ra $\\deg d = 0$, tức $d \\in A \\setminus \\{0\\}$. Mặt khác $x \\in (d)$ nên $x = d \\cdot q(x)$ với $q(x) \\in A[x]$; so sánh hệ số bậc $1$ của hai vế ta được $1 = d \\cdot q_1$, suy ra $d \\in U(A)$! Do đó $1 \\in (d) = (a, x)$, tức tồn tại $f(x), g(x) \\in A[x]$ sao cho $1 = a f(x) + x g(x)$. Thay $x = 0$, ta thu được $1 = a f(0)$, chứng tỏ $a$ khả nghịch trong $A$. Vậy $A$ là một trường."
      },
      {
        "label": "Cách 2 (cực ngắn qua lý thuyết PID)",
        "content": "Trong miền nguyên $A[x]$, phần tử $x$ là phần tử bất khả quy (vì nếu $x = fg$ thì $\\deg f + \\deg g = 1$, giả sử $\\deg f = 0 \\Rightarrow f \\in A$ và $f \\cdot g_1 = 1 \\Rightarrow f \\in U(A)$). Do $A[x]$ là PID, $(x)$ là ideal cực đại, suy ra $A \\cong A[x]/(x)$ là một trường."
      }
    ],
    "commonMistakes": "Ở Cách 2, nhiều bạn quên chứng minh $x$ bất khả quy trong $A[x]$ (khi chưa biết $A$ là trường, phải kiểm tra hệ số bậc $0$ thực sự khả nghịch nhờ $f \\cdot g_1 = 1$!).",
    "rubric": [
      "Chứng minh chiều $(\\Leftarrow)$ (0,5đ).",
      "Chỉ ra $A$ là miền nguyên từ giả thiết $A[x]$ là PID (0,5đ).",
      "Chứng minh mọi $a \\neq 0$ khả nghịch (Cách 1) hoặc $x$ bất khả quy $\\Rightarrow (x)$ cực đại (Cách 2) (1,5đ)."
    ]
  },
  {
    "id": "ex-th-05",
    "chapter": 6,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 4) & Bài toán mở rộng CLC",
    "title": "Ideal $J = (x_1^2 + \\dots + x_n^2 + 1)$ cực đại trong $\\mathbb{R}[x_1, \\dots, x_n] \\Leftrightarrow n = 1$",
    "statement": "Cho $n \\in \\mathbb{Z}^+$ và $A = \\mathbb{R}[x_1, x_2, \\dots, x_n]$. (a) Chứng minh rằng $J = (x_1^2 + x_2^2 + \\dots + x_n^2 + 1)$ là ideal cực đại của $A$ khi và chỉ khi $n = 1$. (b) Tương tự, chứng minh $J' = (x_1 + x_2 + \\dots + x_n)$ là ideal cực đại của $A$ khi và chỉ khi $n = 1$ (Đề K74 CLC).",
    "solutionSteps": [
      {
        "label": "Ý (a) — Trường hợp $n = 1$",
        "content": "Khi $n = 1$, $A = \\mathbb{R}[x_1]$ là PID và $J = (x_1^2 + 1)$. Vì $x_1^2 + 1$ là đa thức bậc $2$ vô nghiệm thực nên bất khả quy trong $\\mathbb{R}[x_1]$, suy ra $J$ là ideal cực đại (thực tế $\\mathbb{R}[x_1]/(x_1^2+1) \\cong \\mathbb{C}$ là trường)."
      },
      {
        "label": "Ý (a) — Trường hợp $n \\ge 2$",
        "content": "Xét ideal $M = (x_1^2 + 1, x_2, \\dots, x_n)$ của $A$. Rõ ràng $x_1^2 + x_2^2 + \\dots + x_n^2 + 1 = (x_1^2 + 1) + x_2\\cdot x_2 + \\dots + x_n\\cdot x_n \\in M$, nên $J \\subseteq M$. Ta kiểm tra hai bao hàm thực sự: (1) $M \\neq A$: xét đồng cấu thế $x_1 = i, x_2 = \\dots = x_n = 0$ từ $A \\to \\mathbb{C}$, mọi phần tử của $M$ bị gửi về $0$, còn $1 \\mapsto 1 \\neq 0$, nên $1 \\notin M$. (2) $J \\neq M$: giả sử $x_2 \\in J$, tức $x_2 = (x_1^2 + \\dots + x_n^2 + 1)Q$ với $Q \\in A$. So sánh tổng bậc (hoặc bậc theo $x_2$): $\\deg(x_2) = 1$, nhưng vế phải bằng $0$ hoặc có bậc $\\ge 2$, vô lí! Vậy $J \\subsetneq M \\subsetneq A$, nên $J$ không cực đại."
      },
      {
        "label": "Ý (b) — Đề K74 CLC: $J' = (x_1 + \\dots + x_n)$",
        "content": "Khi $n = 1$, $\\mathbb{R}[x_1]/(x_1) \\cong \\mathbb{R}$ là trường nên $J'$ cực đại. Khi $n \\ge 2$, xét $M' = (x_1, x_2, \\dots, x_n)$: rõ ràng $J' \\subseteq M' \\subsetneq A$ (vì $1 \\notin M'$). Ta có $x_1 \\in M' \\setminus J'$, vì nếu $x_1 = (x_1 + \\dots + x_n)Q$ thì so sánh bậc suy ra $Q \\in \\mathbb{R}^*$ hằng số, dẫn đến $x_1 = Q x_1 + Q x_2 + \\dots + Q x_n$ (vô lí vì hệ số $x_2$ bên trái là $0$ còn bên phải là $Q \\neq 0$). Vậy $J' \\subsetneq M' \\subsetneq A$, không cực đại."
      }
    ],
    "commonMistakes": "Quên chứng minh $M \\neq A$ hoặc $J \\neq M$ (nếu chỉ viết $J \\subset M \\subset A$ mà không kiểm tra bao hàm thực sự thì mất nửa số điểm!).",
    "rubric": [
      "Chứng minh chiều $n = 1$ cho cả hai ideal (0,75đ).",
      "Chỉ ra ideal kẹp $M$ cho $n \\ge 2$ và chứng minh chặt chẽ $J \\subsetneq M \\subsetneq A$ (1,5đ).",
      "Trình bày tương tự cho $J' = (x_1 + \\dots + x_n)$ (0,75đ)."
    ]
  },
  {
    "id": "ex-th-06",
    "chapter": 6,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K72 Đề 4",
    "title": "Phân loại vành thương $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$ hoặc $\\mathbb{C}$",
    "statement": "Chứng minh rằng với mọi ideal cực đại $\\mathfrak{m}$ của vành đa thức $\\mathbb{R}[x]$, vành thương $\\mathbb{R}[x]/\\mathfrak{m}$ đẳng cấu với $\\mathbb{R}$ hoặc đẳng cấu với $\\mathbb{C}$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Dạng của ideal cực đại $\\mathfrak{m}$",
        "content": "Vì $\\mathbb{R}$ là trường nên $\\mathbb{R}[x]$ là vành chính (PID). Do đó mọi ideal cực đại $\\mathfrak{m}$ đều có dạng $\\mathfrak{m} = (p(x))$ với $p(x) \\in \\mathbb{R}[x]$ là đa thức bất khả quy. Theo phân loại đa thức bất khả quy trên $\\mathbb{R}[x]$, hoặc $\\deg p = 1$ hoặc $\\deg p = 2$ với $\\Delta < 0$."
      },
      {
        "label": "Bước 2: Trường hợp $\\deg p = 1$",
        "content": "Không mất tổng quát (vì liên kết sinh cùng ideal), giả sử $p(x) = x - c$ ($c \\in \\mathbb{R}$). Xét đồng cấu thế $\\operatorname{ev}_c: \\mathbb{R}[x] \\to \\mathbb{R}, f(x) \\mapsto f(c)$. Rõ ràng $\\operatorname{ev}_c$ toàn ánh và $\\operatorname{Ker}(\\operatorname{ev}_c) = (x - c) = \\mathfrak{m}$. Suy ra $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$."
      },
      {
        "label": "Bước 3: Trường hợp $\\deg p = 2$ với $\\Delta < 0$",
        "content": "Khi đó $p(x)$ có nghiệm phức $z_0 = u + vi \\in \\mathbb{C}$ với $v \\neq 0$. Xét đồng cấu thế $\\operatorname{ev}_{z_0}: \\mathbb{R}[x] \\to \\mathbb{C}, f(x) \\mapsto f(z_0)$. Toàn ánh: mọi $a + bi \\in \\mathbb{C}$ đều viết được là $\\left(a - \\dfrac{bu}{v}\\right) + \\dfrac{b}{v}z_0 = \\operatorname{ev}_{z_0}\\left(\\left(a-\\dfrac{bu}{v}\\right) + \\dfrac{b}{v}x\\right)$. Hạt nhân: $p(x) \\in \\operatorname{Ker}(\\operatorname{ev}_{z_0})$, nên $\\mathfrak{m} = (p(x)) \\subseteq \\operatorname{Ker}(\\operatorname{ev}_{z_0}) \\subsetneq \\mathbb{R}[x]$ (vì $1 \\notin \\operatorname{Ker}$). Do $\\mathfrak{m}$ cực đại, suy ra $\\operatorname{Ker}(\\operatorname{ev}_{z_0}) = \\mathfrak{m}$. Theo Định lí đẳng cấu thứ nhất, $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{C}$."
      }
    ],
    "commonMistakes": "Quên chứng minh $\\operatorname{ev}_{z_0}: \\mathbb{R}[x] \\to \\mathbb{C}$ là TOÀN ÁNH (cần dùng $v = \\operatorname{Im}(z_0) \\neq 0$ để biểu diễn mọi $a+bi$ qua $1$ và $z_0$!).",
    "rubric": [
      "Chỉ ra $\\mathfrak{m} = (p(x))$ với $p$ bất khả quy bậc 1 hoặc bậc 2 ($\\Delta < 0$) (0,75đ).",
      "Chứng minh $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$ khi $\\deg p = 1$ (0,75đ).",
      "Chứng minh $\\operatorname{ev}_{z_0}$ toàn ánh, $\\operatorname{Ker} = \\mathfrak{m}$ và kết luận $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{C}$ (1,5đ)."
    ]
  },
  {
    "id": "ex-th-07",
    "chapter": 5,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 3)",
    "title": "Trong PID: $(a)$ cực đại $\\Leftrightarrow a$ bất khả quy, và $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$",
    "statement": "Cho $A$ là một vành chính (PID) và $0 \\neq a \\in A$. Ký hiệu $(a)$ là ideal chính sinh bởi $a$. Chứng minh rằng: (a) $(a)$ là ideal cực đại khi và chỉ khi $a$ là phần tử bất khả quy; (b) Nếu $a$ không khả nghịch thì $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $(a)$ cực đại $\\Leftrightarrow a$ bất khả quy",
        "content": "Chiều $(\\Rightarrow)$: Giả sử $(a)$ cực đại. Khi đó $(a) \\neq A$ nên $a \\notin U(A)$. Nếu $a = bc$ thì $(a) \\subseteq (b) \\subseteq A$. Do $(a)$ cực đại, hoặc $(b) = A \\Rightarrow b \\in U(A)$, hoặc $(b) = (a) \\Rightarrow b$ liên kết với $a \\Rightarrow c \\in U(A)$ (vì $A$ miền nguyên). Vậy $a$ bất khả quy. Chiều $(\\Leftarrow)$: Giả sử $a$ bất khả quy, suy ra $a \\notin U(A) \\Rightarrow (a) \\neq A$. Xét ideal $I$ sao cho $(a) \\subseteq I \\subseteq A$. Vì $A$ là PID nên $I = (b)$ với $b \\in A$. Từ $(a) \\subseteq (b)$ suy ra $a = bc$. Do $a$ bất khả quy, hoặc $b \\in U(A) \\Rightarrow I = A$, hoặc $c \\in U(A) \\Rightarrow (b) = (a) \\Rightarrow I = (a)$. Vậy $(a)$ cực đại."
      },
      {
        "label": "Ý (b): $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$ (chứng minh tự đủ bằng ACC trong PID)",
        "content": "Rõ ràng $\\{0\\} \\subseteq \\bigcap_{n \\ge 1} (a^n)$. Giả sử phản chứng tồn tại $0 \\neq x \\in \\bigcap_{n \\ge 1} (a^n)$. Khi đó với mọi $n \\ge 1$, tồn tại $b_n \\in A$ sao cho $x = a^n b_n$. Suy ra $a^n b_n = a^{n+1} b_{n+1} \\Rightarrow a^n(b_n - a b_{n+1}) = 0$. Vì $A$ là miền nguyên và $a \\neq 0$, ta có $b_n = a b_{n+1}$, tức $(b_n) \\subseteq (b_{n+1})$. Xét hợp $I = \\bigcup_{n \\ge 1} (b_n)$: đây là một ideal của PID $A$, nên $I = (d)$ với $d \\in A$. Khi đó $d \\in (b_N)$ với một $N$ nào đó, kéo theo $(b_{N+1}) \\subseteq I = (d) \\subseteq (b_N) \\subseteq (b_{N+1})$, tức $(b_N) = (b_{N+1})$. Suy ra $b_{N+1} = u b_N$ ($u \\in A$), thay vào $b_N = a b_{N+1} = a u b_N \\Rightarrow b_N(1 - au) = 0$. Vì $x = a^N b_N \\neq 0$ nên $b_N \\neq 0$, suy ra $au = 1$, mâu thuẫn với giả thiết $a$ không khả nghịch! Vậy $\\bigcap_{n \\ge 1}(a^n) = \\{0\\}$."
      }
    ],
    "commonMistakes": "Ở ý (a), quên kiểm tra $(a) \\neq A$ (tức $a \\notin U(A)$); ở ý (b), quên giải thích $b_N \\neq 0$ trước khi rút gọn $b_N(1-au) = 0$.",
    "rubric": [
      "Chứng minh đủ hai chiều ý (a) (1,25đ).",
      "Chứng minh chặt chẽ ý (b) (bằng dây chuyền tăng $(b_n)$ hoặc số lượng nhân tử bất khả quy trong UFD) (1,25đ)."
    ]
  },
  {
    "id": "ex-th-08",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "K75K Giữa kì thầy Tiến",
    "title": "Bổ đề tránh ideal nguyên tố (Prime Avoidance Lemma)",
    "statement": "Cho $A$ là vành giao hoán có đơn vị, $I$ là một ideal và $P_1, P_2, P_3$ là ba ideal nguyên tố của $A$. Chứng minh rằng nếu $I \\subseteq P_1 \\cup P_2 \\cup P_3$ thì $I \\subseteq P_1$ hoặc $I \\subseteq P_2$ hoặc $I \\subseteq P_3$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Bổ đề cho 2 ideal $I \\subseteq Q_1 \\cup Q_2$",
        "content": "Nếu $I \\not\\subseteq Q_1$ và $I \\not\\subseteq Q_2$, chọn $a \\in I \\setminus Q_1$ và $b \\in I \\setminus Q_2$. Khi đó $a \\in Q_2$ và $b \\in Q_1$. Xét $a + b \\in I \\subseteq Q_1 \\cup Q_2$: nếu $a + b \\in Q_1$ thì $a = (a+b) - b \\in Q_1$ (vô lí); nếu $a + b \\in Q_2$ thì $b = (a+b) - a \\in Q_2$ (vô lí). Vậy $I \\subseteq Q_1$ hoặc $I \\subseteq Q_2$."
      },
      {
        "label": "Bước 2: Chọn bộ ba phần tử tách biệt",
        "content": "Giả sử phản chứng $I \\not\\subseteq P_i$ với mọi $i = 1, 2, 3$. Khi đó theo Bước 1, $I$ không nằm trong hợp của bất kì hai ideal nào (nếu $I \\subseteq P_2 \\cup P_3$ thì $I \\subseteq P_2$ hoặc $I \\subseteq P_3$, vô lí). Do đó tồn tại: $x_1 \\in I \\setminus (P_2 \\cup P_3)$ (suy ra $x_1 \\in P_1$), $x_2 \\in I \\setminus (P_1 \\cup P_3)$ (suy ra $x_2 \\in P_2$), và $x_3 \\in I \\setminus (P_1 \\cup P_2)$ (suy ra $x_3 \\in P_3$)."
      },
      {
        "label": "Bước 3: Xét $z = x_1 + x_2 x_3 \\in I$",
        "content": "Vì $I$ là ideal nên $z = x_1 + x_2 x_3 \\in I \\subseteq P_1 \\cup P_2 \\cup P_3$. Kiểm tra từng ideal: (1) Nếu $z \\in P_1$: do $x_1 \\in P_1 \\Rightarrow x_2 x_3 = z - x_1 \\in P_1$. Vì $P_1$ là **ideal nguyên tố**, suy ra $x_2 \\in P_1$ hoặc $x_3 \\in P_1$ (vô lí!). (2) Nếu $z \\in P_2$: do $x_2 \\in P_2 \\Rightarrow x_2 x_3 \\in P_2 \\Rightarrow x_1 = z - x_2 x_3 \\in P_2$ (vô lí!). (3) Nếu $z \\in P_3$: do $x_3 \\in P_3 \\Rightarrow x_2 x_3 \\in P_3 \\Rightarrow x_1 = z - x_2 x_3 \\in P_3$ (vô lí!). Cả 3 trường hợp đều mâu thuẫn. Vậy tồn tại $i \\in \\{1, 2, 3\\}$ sao cho $I \\subseteq P_i$."
      }
    ],
    "commonMistakes": "Cố xét tổng $x_1 + x_2 + x_3$ thay vì $x_1 + x_2 x_3$ (với $x_1+x_2+x_3$ ta không suy ra được mâu thuẫn vì $x_2+x_3$ có thể rơi vào $P_1$!).",
    "rubric": [
      "Chứng minh trường hợp 2 ideal (0,75đ).",
      "Chọn đúng $x_1, x_2, x_3$ không thuộc hợp hai ideal còn lại (0,75đ).",
      "Xét $z = x_1 + x_2 x_3$ và chỉ ra mâu thuẫn ở cả $P_1, P_2, P_3$ (dùng tính nguyên tố của $P_1$) (1,5đ)."
    ],
    "thinkingNote": [
      "Tại sao lại ghép $z = x_1 + x_2 x_3$? Ta muốn $z \\in I$ nhưng né được cả $P_1, P_2, P_3$.",
      "Nếu $z \\in P_2$, vì $x_2 x_3 \\in P_2$ nên kéo theo $x_1 \\in P_2$ (mâu thuẫn). Tương tự với $P_3$. Còn với $P_1$, vì $x_1 \\in P_1$ nên kéo theo $x_2 x_3 \\in P_1$ — chính lúc này giả thiết **$P_1$ là ideal nguyên tố** mới phát huy tác dụng!"
    ],
    "extension": [
      "**Mở rộng tổng quát (Prime Avoidance cho $n$ ideal):** Kết quả vẫn đúng với $I \\subseteq \\bigcup_{i=1}^n P_i$ miễn là ít nhất $n - 2$ ideal trong số đó là ideal nguyên tố (tức tối đa $2$ ideal không nguyên tố)."
    ]
  },
  {
    "id": "ex-th-09",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §3",
    "title": "Mọi nhóm cấp nguyên tố $p$ đều cyclic và chỉ có hai nhóm con tầm thường",
    "statement": "Cho $G$ là một nhóm hữu hạn có cấp $|G| = p$ là một số nguyên tố. Chứng minh rằng: (a) $G$ chỉ có đúng hai nhóm con là $\\{e\\}$ và $G$; (b) $G$ là nhóm cyclic (đẳng cấu với $\\mathbb{Z}_p$) và mọi phần tử $a \\in G \\setminus \\{e\\}$ đều là phần tử sinh của $G$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Chỉ có hai nhóm con tầm thường",
        "content": "Giả sử $H$ là một nhóm con bất kì của $G$. Theo Định lí Lagrange, $|H|$ là ước dương của $|G| = p$. Vì $p$ là số nguyên tố, chỉ có hai khả năng: $|H| = 1 \\Rightarrow H = \\{e\\}$, hoặc $|H| = p = |G| \\Rightarrow H = G$."
      },
      {
        "label": "Ý (b): $G$ là nhóm cyclic",
        "content": "Vì $p \\ge 2$, tồn tại phần tử $a \\in G \\setminus \\{e\\}$. Xét nhóm con cyclic $H = \\langle a \\rangle \\le G$. Vì $e, a \\in H$ và $a \\neq e$ nên $|H| \\ge 2$. Theo ý (a), bắt buộc $H = G$, tức $G = \\langle a \\rangle$. Điều này đúng với mọi $a \\neq e$, và mọi nhóm cyclic cấp $p$ đều đẳng cấu với $(\\mathbb{Z}_p, +)$."
      }
    ],
    "commonMistakes": "Quên giải thích tại sao tồn tại $a \\neq e$ (nhờ $p \\ge 2$) hoặc quên chỉ ra $|\\langle a \\rangle| \\ge 2$.",
    "rubric": [
      "Áp dụng Định lí Lagrange suy ra $|H| \\in \\{1, p\\}$ (1,0đ).",
      "Chọn $a \\neq e$, chứng minh $\\langle a \\rangle = G$ và kết luận $G \\cong \\mathbb{Z}_p$ (1,0đ)."
    ]
  },
  {
    "id": "ex-th-10",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §2",
    "title": "Mọi nhóm con của nhóm cyclic đều là nhóm cyclic",
    "statement": "Cho $G = \\langle a \\rangle$ là một nhóm cyclic. Chứng minh rằng mọi nhóm con $H$ của $G$ đều là nhóm cyclic. Hơn nữa, nếu $|G| = n < \\infty$ thì ứng với mỗi ước dương $d \\mid n$, tồn tại duy nhất một nhóm con của $G$ có cấp $d$.",
    "solutionSteps": [
      {
        "label": "Phần 1: Mọi nhóm con $H \\le G$ đều cyclic",
        "content": "Nếu $H = \\{e\\}$ thì $H = \\langle e \\rangle$ cyclic. Giả sử $H \\neq \\{e\\}$: tồn tại $a^k \\in H$ với $k \\neq 0$; vì $H$ chứa nghịch đảo nên cả $a^k, a^{-k} \\in H$, suy ra tập $S = \\{t \\in \\mathbb{Z}^+ \\mid a^t \\in H\\} \\neq \\varnothing$. Theo nguyên lí sắp thứ tự tốt, $S$ có phần tử nhỏ nhất $m$. Ta chứng minh $H = \\langle a^m \\rangle$. Rõ ràng $\\langle a^m \\rangle \\subseteq H$. Ngược lại, lấy $a^k \\in H$, chia có dư $k = mq + r$ ($0 \\le r < m$). Khi đó $a^r = a^k (a^m)^{-q} \\in H$. Nếu $r > 0$ thì $r \\in S$ và $r < m$, mâu thuẫn tính nhỏ nhất của $m$. Vậy $r = 0 \\Rightarrow k = mq \\Rightarrow a^k = (a^m)^q \\in \\langle a^m \\rangle$."
      },
      {
        "label": "Phần 2: Tồn tại và duy nhất nhóm con cấp $d \\mid n$",
        "content": "Tồn tại: đặt $q = n/d \\in \\mathbb{Z}^+$, nhóm con $H_d = \\langle a^q \\rangle$ có cấp $\\operatorname{ord}(a^q) = \\dfrac{n}{\\gcd(n, q)} = \\dfrac{n}{q} = d$. Duy nhất: giả sử $K \\le G$ có $|K| = d$. Theo Phần 1, $K = \\langle a^m \\rangle$ với $m \\in \\mathbb{Z}^+$ nhỏ nhất để $a^m \\in K$. Do $a^n = e \\in K$, phép chia có dư cho $m \\mid n$, và $|K| = \\operatorname{ord}(a^m) = \\dfrac{n}{m}$. Từ $\\dfrac{n}{m} = d$ suy ra $m = \\dfrac{n}{d} = q$, nên $K = \\langle a^q \\rangle = H_d$."
      }
    ],
    "commonMistakes": "Quên xử lí trường hợp $H = \\{e\\}$ trước khi chọn $m \\in \\mathbb{Z}^+$ nhỏ nhất.",
    "rubric": [
      "Chứng minh $H = \\langle a^m \\rangle$ bằng nguyên lí sắp thứ tự tốt và phép chia có dư (1,25đ).",
      "Chứng minh tồn tại và duy nhất nhóm con cấp $d \\mid n$ (1,25đ)."
    ]
  },
  {
    "id": "ex-th-11",
    "chapter": 5,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Giáo trình Ch. V §1 (tham khảo nhẹ) & §3–§5",
    "title": "Mọi vành chính (PID) đều là vành Noether và đều là UFD",
    "statement": "Cho $A$ là một vành chính (PID). Chứng minh rằng: (a) $A$ thỏa mãn điều kiện dây chuyền tăng (ACC) trên các ideal (tức $A$ là vành Noether); (b) Mọi phần tử $0 \\neq a \\in A$ không khả nghịch đều có ít nhất một ước bất khả quy, từ đó suy ra mọi PID đều là UFD (vành Gauss).",
    "solutionSteps": [
      {
        "label": "Ý (a): PID thỏa mãn điều kiện dây chuyền tăng (Vành Noether)",
        "content": "Xét dây chuyền tăng các ideal $I_1 \\subseteq I_2 \\subseteq \\dots \\subseteq I_n \\subseteq \\dots$ của $A$. Đặt $I = \\bigcup_{n \\ge 1} I_n$. Dễ kiểm tra $I$ là một ideal của $A$ (vì với $x \\in I_m, y \\in I_k$, đặt $r = \\max(m,k)$ thì $x, y \\in I_r \\Rightarrow x-y \\in I_r \\subseteq I$ và $ax \\in I_m \\subseteq I$). Do $A$ là PID, tồn tại $d \\in A$ sao cho $I = (d)$. Vì $d \\in I = \\bigcup I_n$, tồn tại chỉ số $N$ sao cho $d \\in I_N$. Suy ra với mọi $n \\ge N$: $I_N \\subseteq I_n \\subseteq I = (d) \\subseteq I_N$, tức $I_n = I_N$. Vậy dây chuyền dừng."
      },
      {
        "label": "Ý (b): Sự tồn tại và tính duy nhất của phân tích bất khả quy",
        "content": "(1) Tồn tại phân tích: Giả sử tồn tại $a_0 \\neq 0$ không khả nghịch không thể viết thành tích hữu hạn các phần tử bất khả quy. Khi đó $a_0$ khả quy: $a_0 = b_0 c_0$ với $b_0, c_0 \\notin U(A)$, và ít nhất một trong hai (gọi là $a_1$) cũng không phân tích được; hơn nữa $(a_0) \\subsetneq (a_1)$ (vì $c_0 \\notin U(A)$). Lặp lại quá trình này ta dựng được dây chuyền tăng thực sự vô hạn $(a_0) \\subsetneq (a_1) \\subsetneq (a_2) \\subsetneq \\dots$, mâu thuẫn với ý (a)! (2) Tính duy nhất: Trong PID, mọi phần tử bất khả quy $p$ đều sinh ra ideal cực đại $(p)$, do đó là ideal nguyên tố, tức $p$ là phần tử nguyên tố. Quy nạp theo độ dài phân tích $p_1 \\cdots p_r = q_1 \\cdots q_s$: từ $p_1 \\mid q_1 \\cdots q_s$ suy ra $p_1$ liên kết với một $q_j$, rút gọn trong miền nguyên ta thu được tính duy nhất. Vậy $A$ là UFD."
      }
    ],
    "commonMistakes": "Quên chứng minh $I = \\bigcup_{n \\ge 1} I_n$ thực sự là một ideal (cần dùng tính tăng của dây chuyền để cộng hai phần tử thuộc hai $I_m, I_k$ khác nhau!).",
    "rubric": [
      "Chứng minh $\\bigcup I_n$ là ideal và dây chuyền dừng trong PID (1,0đ).",
      "Dùng ACC chứng minh sự tồn tại phân tích bất khả quy (1,0đ).",
      "Dùng 'bất khả quy $\\Rightarrow$ nguyên tố' trong PID chứng minh tính duy nhất (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-14",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §5.6 (Định lí 5.6.1)",
    "title": "Chứng minh Định lí số dư Trung Hoa cho vành $A/(I \\cap J) \\cong A/I \\times A/J$",
    "statement": "Cho $A$ là một vành giao hoán có đơn vị $1$, và $I, J$ là hai ideal của $A$ thỏa mãn $I + J = A$. Chứng minh rằng: (a) $I \\cap J = IJ$; (b) Tồn tại đẳng cấu vành $A/(I \\cap J) \\cong A/I \\times A/J$. Áp dụng suy ra $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R} \\times \\mathbb{R}$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $I \\cap J = IJ$",
        "content": "Chiều $IJ \\subseteq I \\cap J$ luôn đúng với mọi cặp ideal $I, J$ (vì mỗi phần tử của $IJ$ là tổng hữu hạn $\\sum u_k v_k$ với $u_k \\in I, v_k \\in J$, mà $u_k v_k \\in I$ và $u_k v_k \\in J$). Ngược lại, vì $I + J = A$ nên tồn tại $a \\in I, b \\in J$ sao cho $a + b = 1$. Với mọi $z \\in I \\cap J$, ta có $z = z \\cdot 1 = z(a + b) = za + zb$. Do $z \\in J, a \\in I$ (và $A$ giao hoán) nên $za = az \\in IJ$; do $z \\in I, b \\in J$ nên $zb \\in IJ$. Suy ra $z \\in IJ$. Vậy $I \\cap J = IJ$."
      },
      {
        "label": "Bước 2: Xây dựng đồng cấu $f: A \\to A/I \\times A/J$ và tính $\\operatorname{Ker}(f)$",
        "content": "Xét ánh xạ $f: A \\to A/I \\times A/J$ xác định bởi $f(r) = (r + I, r + J)$. Dễ thấy $f$ là đồng cấu vành (vì mỗi tọa độ là phép chiếu chính tắc, bảo toàn phép cộng, phép nhân và đơn vị $f(1) = (1+I, 1+J)$). Hạt nhân: $\\operatorname{Ker}(f) = \\{r \\in A \\mid r + I = I \\text{ và } r + J = J\\} = \\{r \\in A \\mid r \\in I \\text{ và } r \\in J\\} = I \\cap J$."
      },
      {
        "label": "Bước 3: Chứng minh $f$ toàn ánh và áp dụng Định lí đẳng cấu thứ nhất",
        "content": "Lấy phần tử bất kỳ $(x + I, y + J) \\in A/I \\times A/J$. Đặt $r = xb + ya \\in A$ (với $a \\in I, b \\in J, a + b = 1$). Ta có: $r - x = x(b - 1) + ya = -xa + ya = (y - x)a \\in I \\Rightarrow r + I = x + I$; tương tự $r - y = xb + y(a - 1) = (x - y)b \\in J \\Rightarrow r + J = y + J$. Do đó $f(r) = (x + I, y + J)$, chứng tỏ $f$ là toàn cấu vành. Theo Định lí đẳng cấu thứ nhất cho vành: $A/(I \\cap J) = A/\\operatorname{Ker}(f) \\cong A/I \\times A/J$."
      },
      {
        "label": "Bước 4: Áp dụng cho $\\mathbb{R}[x]/(x^2 - 1)$",
        "content": "Trong $\\mathbb{R}[x]$, xét $I = (x - 1)$ và $J = (x + 1)$. Ta có $\\dfrac{1}{2}(x + 1) - \\dfrac{1}{2}(x - 1) = 1 \\in I + J$, suy ra $I + J = \\mathbb{R}[x]$. Khi đó $IJ = ((x-1)(x+1)) = (x^2 - 1)$. Theo CRT: $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R}[x]/(x-1) \\times \\mathbb{R}[x]/(x+1) \\cong \\mathbb{R} \\times \\mathbb{R}$."
      }
    ],
    "commonMistakes": "Quên chứng minh chiều $I \\cap J \\subseteq IJ$ (chỉ ghi hiển nhiên), hoặc quên kiểm tra $I + J = \\mathbb{R}[x]$ khi áp dụng cho $(x-1)$ và $(x+1)$.",
    "rubric": [
      "Chứng minh chặt chẽ $I \\cap J = IJ$ từ $a + b = 1$ (0,75đ).",
      "Kiểm tra $f$ là đồng cấu vành và tính đúng $\\operatorname{Ker}(f) = I \\cap J$ (0,75đ).",
      "Chứng minh toàn ánh qua $r = xb + ya$ và kết luận đẳng cấu (1,0đ).",
      "Áp dụng đúng cho $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R} \\times \\mathbb{R}$ (0,5đ)."
    ]
  },
  {
    "id": "ex-th-12",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §4.8.1 (Bài 4 & Phần tử lũy linh)",
    "title": "Vành thỏa mãn $a^2 = a$ và Tổng của phần tử khả nghịch với phần tử lũy linh",
    "statement": "(a) Cho $B$ là một vành thỏa mãn $a^2 = a$ với mọi $a \\in B$. Chứng minh rằng $a + a = 0$ với mọi $a \\in B$ và $B$ là vành giao hoán. (b) Cho $A$ là vành giao hoán có đơn vị $1$. Phần tử $x \\in A$ gọi là **lũy linh** nếu tồn tại $n \\in \\mathbb{Z}^+$ sao cho $x^n = 0$. Chứng minh rằng nếu $u \\in U(A)$ là phần tử khả nghịch và $x \\in A$ là phần tử lũy linh thì $u + x$ cũng là phần tử khả nghịch trong $A$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Vành thỏa mãn $a^2 = a$ có $2a = 0$ và giao hoán",
        "content": "Với mọi $a \\in B$, áp dụng tính lũy đẳng cho $a + a$: $a + a = (a + a)^2 = a^2 + a^2 + a^2 + a^2 = a + a + a + a$. Giản ước $a + a$ ở hai vế trong nhóm cộng $(B, +)$ thu được $a + a = 0$, tức $-a = a$ với mọi $a \\in B$. Tiếp theo, với mọi $a, b \\in B$: $a + b = (a + b)^2 = a^2 + ab + ba + b^2 = a + ab + ba + b \\Rightarrow ab + ba = 0$. Do đó $ab = -(ba) = ba$ (vì mọi phần tử bằng đối của chính nó). Vậy $B$ là vành giao hoán."
      },
      {
        "label": "Ý (b): Chứng minh $u + x \\in U(A)$ khi $u \\in U(A)$ và $x^n = 0$",
        "content": "Đặt $y = -u^{-1}x \\in A$. Vì $A$ giao hoán và $x^n = 0$, ta có $y^n = (-u^{-1})^n x^n = 0$, nên $y$ cũng lũy linh. Xét tổng hữu hạn $v = 1 + y + y^2 + \\dots + y^{n-1} \\in A$. Nhân hai vế với $1 - y$: $$(1 - y)(1 + y + y^2 + \\dots + y^{n-1}) = 1 - y^n = 1 - 0 = 1.$$ Suy ra $1 - y$ khả nghịch trong $A$ với nghịch đảo là $v$. Cuối cùng, ta viết $u + x = u(1 + u^{-1}x) = u(1 - y)$. Vì tích hai phần tử khả nghịch là phần tử khả nghịch nên $u + x \\in U(A)$, với $(u + x)^{-1} = u^{-1}(1 + y + \\dots + y^{n-1})$."
      }
    ],
    "commonMistakes": "Ở ý (b), quên dùng tính giao hoán của $A$ khi viết $(-u^{-1}x)^n = (-u^{-1})^n x^n$, hoặc dừng ở trường hợp $1 + x$ mà chưa quy về trường hợp tổng quát $u + x$.",
    "rubric": [
      "Chứng minh đúng $a + a = 0$ (suy ra $-a = a$) từ giả thiết $a^2 = a$ (0,75đ).",
      "Khai triển $(a+b)^2 = a+b$ suy ra $ab = ba$ (0,75đ).",
      "Chứng minh $1 - y \\in U(A)$ bằng tổng cấp số nhân $1 + y + \\dots + y^{n-1}$ (0,75đ).",
      "Phân tích $u + x = u(1 - (-u^{-1}x))$ và dùng tính giao hoán để kết luận $u + x \\in U(A)$ (0,75đ)."
    ]
  },
  {
    "id": "ex-th-13",
    "chapter": 1,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Tờ bài tập Tiên đề chọn — Bổ đề Zorn (Bài 3.11)",
    "title": "Bổ đề Zorn: Mọi không gian vectơ đều có cơ sở và có hệ sinh cực tiểu",
    "statement": "Sử dụng Bổ đề Zorn, chứng minh rằng mọi không gian vectơ $V$ trên trường $K$: (a) đều có ít nhất một cơ sở; (b) đều có ít nhất một hệ sinh cực tiểu (tức hệ sinh mà nếu bỏ đi bất kỳ phần tử nào thì không còn là hệ sinh của $V$).",
    "thinkingNote": [
      "Với không gian hữu hạn chiều, ta chọn dần từng vectơ độc lập tuyến tính; nhưng với không gian **vô hạn chiều** bất kỳ, quá trình chọn vô hạn bước đòi hỏi **Bổ đề Zorn**.",
      "Ở ý (b), thay vì dùng lại Zorn dạng cực tiểu cho tập các hệ sinh (giao dây chuyền các hệ sinh nói chung KHÔNG còn là hệ sinh!), ta dùng ngay kết quả ý (a): chứng minh mọi cơ sở chính là một hệ sinh cực tiểu!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Mọi không gian vectơ $V$ đều có cơ sở",
        "content": [
          "Đặt $X = \\{S \\subseteq V \\mid S \\text{ độc lập tuyến tính}\\}$. Vì $\\varnothing \\in X$ nên $X \\neq \\varnothing$. Sắp thứ tự $X$ bởi quan hệ bao hàm $\\subseteq$.",
          "Gọi $\\mathcal{A} = \\{A_i\\}_{i \\in I}$ là một dây chuyền khác rỗng bất kỳ trong $(X, \\subseteq)$. Đặt $U = \\bigcup_{i \\in I} A_i$.",
          "Ta chứng minh $U \\in X$: lấy hữu hạn vectơ $v_1, \\dots, v_k \\in U$ thỏa $c_1 v_1 + \\dots + c_k v_k = 0$ ($c_j \\in K$).",
          "Với mỗi $j$, tồn tại $i_j \\in I$ sao cho $v_j \\in A_{i_j}$. Vì $\\mathcal{A}$ là dây chuyền, trong hữu hạn tập $A_{i_1}, \\dots, A_{i_k}$ có một tập lớn nhất $A_{i_0}$ chứa tất cả $v_1, \\dots, v_k$.",
          "Do $A_{i_0}$ độc lập tuyến tính, ta suy ra $c_1 = \\dots = c_k = 0$. Vậy $U$ độc lập tuyến tính ($U \\in X$), và hiển nhiên $A_i \\subseteq U, \\forall i \\in I$ nên $U$ là chặn trên của $\\mathcal{A}$.",
          "Theo Bổ đề Zorn, $X$ có phần tử cực đại $B$ (độc lập tuyến tính). Ta chứng minh $\\langle B \\rangle = V$.",
          "Giả sử phản chứng tồn tại $x \\in V \\setminus \\langle B \\rangle$. Khi đó $B \\cup \\{x\\}$ vẫn độc lập tuyến tính (nếu $cx + \\sum c_j b_j = 0$ với $c \\neq 0$ thì $x \\in \\langle B \\rangle$, vô lí; còn $c = 0 \\Rightarrow \\forall c_j = 0$).",
          "Suy ra $B \\cup \\{x\\} \\in X$ và $B \\subsetneq B \\cup \\{x\\}$, mâu thuẫn tính cực đại của $B$. Vậy $B$ là cơ sở của $V$."
        ]
      },
      {
        "label": "Ý (b): Mọi không gian vectơ $V$ đều có hệ sinh cực tiểu",
        "content": [
          "Theo ý (a), $V$ có một cơ sở $B$ (nên $B$ là hệ sinh và độc lập tuyến tính). Ta chứng minh $B$ là hệ sinh cực tiểu của $V$.",
          "Giả sử phản chứng tồn tại tập con thực sự $C \\subsetneq B$ mà $C$ vẫn là hệ sinh của $V$.",
          "Chọn một phần tử $x \\in B \\setminus C$. Vì $C$ là hệ sinh của $V$, vectơ $x$ biểu diễn tuyến tính được qua hữu hạn phần tử của $C$: $x = c_1 v_1 + \\dots + c_k v_k$ ($v_j \\in C$).",
          "Suy ra $x - c_1 v_1 - \\dots - c_k v_k = 0$ là một tổ hợp tuyến tính không tầm thường của các phần tử thuộc $C \\cup \\{x\\} \\subseteq B$.",
          "Điều này chứng tỏ $B$ phụ thuộc tuyến tính, mâu thuẫn với $B$ là cơ sở! Vậy $B$ là hệ sinh cực tiểu của $V$."
        ]
      }
    ],
    "commonMistakes": "Chép nhầm $B \\cap \\{x\\}$ thay vì $B \\cup \\{x\\}$ ở bước phản chứng ý (a); hoặc cố áp dụng Bổ đề Zorn dạng cực tiểu cho tập các hệ sinh ở ý (b) — cách đó KHÔNG áp dụng được vì giao một dây chuyền giảm các hệ sinh không nhất thiết là hệ sinh!",
    "rubric": [
      "Dựng đúng $(X, \\subseteq)$, chứng minh hợp dây chuyền $U \\in X$ là chặn trên (1,25đ).",
      "Áp dụng Bổ đề Zorn và chứng minh phản chứng $B \\cup \\{x\\}$ để kết luận $B$ là cơ sở (1,0đ).",
      "Chứng minh cơ sở $B$ là hệ sinh cực tiểu của $V$ (0,75đ)."
    ]
  },
  {
    "id": "ex-th-14",
    "chapter": 2,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Nguyễn Quang Lộc — Tờ 3 (Câu 1)",
    "title": "Tâm nhóm $Z(G) \\trianglelefteq G$ và chứng minh: nếu $G/Z(G)$ cyclic thì $G$ là nhóm Abel",
    "statement": "Cho nhóm $(G, \\cdot)$ và đặt $Z(G) = \\{a \\in G \\mid xa = ax,\\; \\forall x \\in G\\}$ (tâm của nhóm $G$). (a) Chứng minh $Z(G)$ là nhóm con chuẩn tắc của $G$. (b) Chứng minh rằng nếu nhóm thương $G/Z(G)$ là nhóm cyclic thì $G$ là nhóm Abel.",
    "thinkingNote": [
      "Tại sao $G/Z(G)$ cyclic lại ép cả $G$ giao hoán? Vì khi $G/Z(G) = \\langle gZ(G) \\rangle$, mọi phần tử của $G$ đều tách được thành một lũy thừa của **cùng một phần tử** $g$ nhân với một phần tử nằm trong tâm $Z(G)$ (giao hoán với mọi thứ!).",
      "Hệ quả cực đẹp: không tồn tại nhóm không Abel nào mà $G/Z(G)$ cyclic — đặc biệt mọi nhóm cấp $p^2$ ($p$ nguyên tố) đều là nhóm Abel!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Chứng minh $Z(G) \\trianglelefteq G$",
        "content": [
          "**Chứng minh $Z(G) \\le G$:** Vì $xe = ex = x$ ($\\forall x \\in G$) nên $e \\in Z(G) \\Rightarrow Z(G) \\neq \\varnothing$.",
          "Lấy $a, b \\in Z(G)$ và $x \\in G$ bất kỳ. Từ $xb = bx$, nhân hai vế bên trái và bên phải với $b^{-1}$ ta được $b^{-1}x = xb^{-1}$.",
          "Khi đó $x(ab^{-1}) = (xa)b^{-1} = (ax)b^{-1} = a(xb^{-1}) = a(b^{-1}x) = (ab^{-1})x$, nên $ab^{-1} \\in Z(G)$. Vậy $Z(G) \\le G$.",
          "**Chứng minh chuẩn tắc:** Với mọi $g \\in G$ và $a \\in Z(G)$, ta có $gag^{-1} = agg^{-1} = a \\in Z(G)$. Vậy $Z(G) \\trianglelefteq G$."
        ]
      },
      {
        "label": "Ý (b): Nếu $G/Z(G)$ cyclic thì $G$ Abel",
        "content": [
          "Ký hiệu $Z = Z(G)$. Vì $G/Z$ là nhóm cyclic nên tồn tại $g \\in G$ sao cho $G/Z = \\langle gZ \\rangle = \\{(gZ)^k \\mid k \\in \\mathbb{Z}\\} = \\{g^k Z \\mid k \\in \\mathbb{Z}\\}$.",
          "Lấy hai phần tử bất kỳ $x, y \\in G$. Khi đó $xZ, yZ \\in G/Z$, nên tồn tại $m, n \\in \\mathbb{Z}$ sao cho $xZ = g^m Z$ và $yZ = g^n Z$.",
          "Suy ra tồn tại $c_1, c_2 \\in Z(G)$ sao cho $x = g^m c_1$ và $y = g^n c_2$.",
          "Vì $c_1, c_2 \\in Z(G)$ giao hoán với mọi phần tử của $G$ (kể cả $g^m, g^n$ và với nhau), ta tính:",
          "$xy = (g^m c_1)(g^n c_2) = g^m (c_1 g^n) c_2 = g^m g^n c_1 c_2 = g^{m+n} c_1 c_2$.",
          "$yx = (g^n c_2)(g^m c_1) = g^n (c_2 g^m) c_1 = g^n g^m c_2 c_1 = g^{m+n} c_1 c_2$.",
          "Vậy $xy = yx$ với mọi $x, y \\in G$, chứng tỏ $G$ là nhóm Abel."
        ]
      }
    ],
    "commonMistakes": "Quên chứng minh $b^{-1} \\in Z(G)$ khi kiểm tra $Z(G) \\le G$; hoặc ở ý (b) quên giải thích tại sao $g^m c_1 g^n c_2 = g^{m+n} c_1 c_2$ (nhờ $c_1, c_2 \\in Z(G)$).",
    "extension": [
      "**Hệ quả nâng cao:** Nếu $|G| = pq$ với $p, q$ nguyên tố và $G$ không Abel thì $Z(G) = \\{e\\}$ (vì nếu $|Z(G)| = p$ thì $|G/Z(G)| = q$ nguyên tố nên $G/Z(G)$ cyclic $\\Rightarrow G$ Abel, mâu thuẫn!)."
    ],
    "rubric": [
      "Chứng minh chặt chẽ $Z(G) \\le G$ và $Z(G) \\trianglelefteq G$ (1,25đ).",
      "Biểu diễn $x = g^m c_1, y = g^n c_2$ và chứng minh $xy = yx$ (1,75đ)."
    ]
  },
  {
    "id": "ex-th-15",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "Đề cuối kì K67 (Câu 1), Đề 9 & Tờ 3 thầy Lộc (Câu 3)",
    "title": "Tích hai nhóm con: $AB \\le G \\Leftrightarrow AB = BA$, $AB \\trianglelefteq G$ và $A/(A \\cap B) \\cong AB/B$",
    "statement": "Cho $A, B$ là hai nhóm con của nhóm $(G, \\cdot)$ và đặt $AB = \\{ab \\mid a \\in A, b \\in B\\}$. (a) Chứng minh $AB \\le G \\Leftrightarrow AB = BA$. (b) Giả sử $A, B \\trianglelefteq G$. Chứng minh $AB \\trianglelefteq G$ và tồn tại đẳng cấu nhóm $A/(A \\cap B) \\cong AB/B$ (Định lí đẳng cấu thứ hai).",
    "solutionSteps": [
      {
        "label": "Ý (a): Chứng minh $AB \\le G \\Leftrightarrow AB = BA$",
        "content": [
          "**Chiều thuận ($\\Rightarrow$):** Giả sử $AB \\le G$.",
          "• Chứng minh $AB \\subseteq BA$: Lấy $x \\in AB$. Vì $AB \\le G$ nên $x^{-1} \\in AB$, viết $x^{-1} = a_1 b_1$ ($a_1 \\in A, b_1 \\in B$). Suy ra $x = (x^{-1})^{-1} = b_1^{-1} a_1^{-1} \\in BA$ (vì $b_1^{-1} \\in B, a_1^{-1} \\in A$).",
          "• Chứng minh $BA \\subseteq AB$: Lấy $y = ba \\in BA$ ($b \\in B, a \\in A$). Ta có $y^{-1} = a^{-1} b^{-1} \\in AB$. Vì $AB \\le G$ nên $y = (y^{-1})^{-1} \\in AB$. Vậy $AB = BA$.",
          "**Chiều đảo ($\\Leftarrow$):** Giả sử $AB = BA$. Rõ ràng $e = e \\cdot e \\in AB \\Rightarrow AB \\neq \\varnothing$.",
          "Lấy $x = a_1 b_1, y = a_2 b_2 \\in AB$ ($a_1, a_2 \\in A,\\; b_1, b_2 \\in B$). Ta có $xy^{-1} = a_1 b_1 b_2^{-1} a_2^{-1}$.",
          "Đặt $b_3 = b_1 b_2^{-1} \\in B$. Vì $b_3 a_2^{-1} \\in BA = AB$, tồn tại $a_3 \\in A, b_4 \\in B$ sao cho $b_3 a_2^{-1} = a_3 b_4$.",
          "Khi đó $xy^{-1} = a_1(a_3 b_4) = (a_1 a_3) b_4 \\in AB$ (do $a_1 a_3 \\in A, b_4 \\in B$). Theo tiêu chuẩn nhóm con một bước, $AB \\le G$."
        ]
      },
      {
        "label": "Ý (b) — Phần 1: Chứng minh $AB \\trianglelefteq G$ khi $A, B \\trianglelefteq G$",
        "content": [
          "Vì $B \\trianglelefteq G$ nên với mọi $a \\in A, b \\in B$: $ab = (aba^{-1})a \\in BA$ và $ba = a(a^{-1}ba) \\in AB$, suy ra $AB = BA$. Theo ý (a), $AB \\le G$.",
          "Lấy $g \\in G$ và $ab \\in AB$ ($a \\in A, b \\in B$). Ta có:",
          "$g(ab)g^{-1} = (gag^{-1})(gbg^{-1}) \\in AB$ (vì $A, B \\trianglelefteq G \\Rightarrow gag^{-1} \\in A, gbg^{-1} \\in B$).",
          "Vậy $AB \\trianglelefteq G$."
        ]
      },
      {
        "label": "Ý (b) — Phần 2: Chứng minh $A/(A \\cap B) \\cong AB/B$",
        "content": [
          "Vì $B \\trianglelefteq G$ và $B \\subseteq AB$ nên $B \\trianglelefteq AB$, nhóm thương $AB/B$ xác định tốt.",
          "Xét ánh xạ $\\varphi: A \\to AB/B$ xác định bởi $\\varphi(a) = aB$.",
          "• **Đồng cấu:** $\\varphi(a_1 a_2) = (a_1 a_2)B = (a_1 B)(a_2 B) = \\varphi(a_1)\\varphi(a_2)$ với mọi $a_1, a_2 \\in A$.",
          "• **Toàn ánh:** Mọi phần tử của $AB/B$ có dạng $(ab)B$ với $a \\in A, b \\in B$. Do $b \\in B$ nên $bB = B$, suy ra $(ab)B = a(bB) = aB = \\varphi(a)$.",
          "• **Hạt nhân:** $\\operatorname{Ker}(\\varphi) = \\{a \\in A \\mid aB = B\\} = \\{a \\in A \\mid a \\in B\\} = A \\cap B$.",
          "Áp dụng Định lí đẳng cấu thứ nhất cho nhóm: $A/(A \\cap B) \\cong AB/B$."
        ]
      }
    ],
    "altMethod": {
      "title": "Chứng minh $MN \\le G$ khi $M \\le G, N \\trianglelefteq G$: 1 bước thêm bớt $a_2 a_2^{-1}$ vs Tách 3 điều kiện",
      "lines": [
        "**Cách 1 (Tiêu chuẩn 1 bước thêm bớt — cực gọn):** Lấy $x = a_1 b_1, y = a_2 b_2 \\in MN$, đặt $b_3 = b_1 b_2^{-1} \\in N$. Chèn $a_2^{-1} a_2 = e$ vào giữa: $xy^{-1} = a_1 b_3 a_2^{-1} = (a_1 a_2^{-1})(a_2 b_3 a_2^{-1}) \\in MN$ (vì $a_1 a_2^{-1} \\in M$ và $a_2 b_3 a_2^{-1} \\in N$ do $N \\trianglelefteq G$).",
        "**Cách 2 (Tách 3 điều kiện):** (1) $e = e\\cdot e \\in MN$; (2) Đóng phép nhân: $(a_1 b_1)(a_2 b_2) = (a_1 a_2)(a_2^{-1} b_1 a_2) b_2 \\in MN$; (3) Nghịch đảo: $(ab)^{-1} = b^{-1} a^{-1} = a^{-1}(a b^{-1} a^{-1}) \\in MN$."
      ]
    },
    "commonMistakes": "Ở ý (a), khi chứng minh chiều đảo bằng cách tách $x = a_1 b_1, y = a_2 b_2$, viết nhầm $(a_1 a_3)(b_1 b_2)$ thay vì $(a_1 a_3)(b_3 b_2)$ sau khi thay $b_1 a_2 = a_3 b_3$!",
    "rubric": [
      "Chứng minh đủ hai chiều $AB \\le G \\Leftrightarrow AB = BA$ (1,25đ).",
      "Chứng minh $AB \\trianglelefteq G$ bằng $g(ab)g^{-1} = (gag^{-1})(gbg^{-1})$ (0,75đ).",
      "Xây dựng toàn cấu $\\varphi(a) = aB$, tính $\\operatorname{Ker}(\\varphi) = A \\cap B$ và kết luận đẳng cấu (1,0đ)."
    ]
  },
  {
    "id": "ex-algo-15",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "Đề thi ĐHSP (Câu 7 — Đề 11)",
    "title": "Nhóm đường tròn $\\Omega = \\{z \\in \\mathbb{C} \\mid |z| = 1\\}$: chứng minh $\\Omega \\cong \\mathbb{R}/\\mathbb{Z}$",
    "statement": "Cho tập hợp $\\Omega = \\{z = a + bi \\in \\mathbb{C} \\mid |z| = \\sqrt{a^2 + b^2} = 1\\}$. (a) Chứng minh $\\Omega$ là nhóm con của nhóm nhân $(\\mathbb{C}^*, \\cdot)$. (b) Tìm một nhóm con cyclic cấp $4$ của $\\Omega$. (c) Chứng minh đẳng cấu nhóm $\\mathbb{R}/\\mathbb{Z} \\cong \\Omega$.",
    "thinkingNote": [
      "**Tại sao chọn ánh xạ $f(t) = e^{2\\pi i t}$?** Ta cần xây một toàn cấu nhóm $f: (\\mathbb{R}, +) \\to (\\Omega, \\cdot)$ có $\\operatorname{Ker}(f) = \\mathbb{Z}$.",
      "Điều kiện đồng cấu đòi hỏi phương trình hàm $f(x + y) = f(x)f(y)$ — đặc trưng của hàm mũ $f(t) = e^{i\\omega t} = \\cos(\\omega t) + i\\sin(\\omega t)$ (luôn có môđun $|f(t)| = 1$ nên rơi đúng vào $\\Omega$).",
      "Để tìm hằng số $\\omega$, ta ép điều kiện hạt nhân: $f(t) = 1 \\Leftrightarrow e^{i\\omega t} = 1 \\Leftrightarrow \\omega t = 2k\\pi \\Leftrightarrow t = \\dfrac{2k\\pi}{\\omega}$ ($k \\in \\mathbb{Z}$). Muốn $\\operatorname{Ker}(f) = \\mathbb{Z}$, chỉ cần chọn $\\omega = 2\\pi \\Rightarrow f(t) = e^{2\\pi i t}$!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $\\Omega \\le (\\mathbb{C}^*, \\cdot)$",
        "content": [
          "Vì $|1| = 1$ nên $1 \\in \\Omega \\Rightarrow \\Omega \\neq \\varnothing$.",
          "Với mọi $z_1, z_2 \\in \\Omega$, ta có $|z_1| = |z_2| = 1$, suy ra $|z_1 z_2^{-1}| = \\dfrac{|z_1|}{|z_2|} = \\dfrac{1}{1} = 1 \\Rightarrow z_1 z_2^{-1} \\in \\Omega$.",
          "Theo tiêu chuẩn nhóm con một bước, $\\Omega \\le (\\mathbb{C}^*, \\cdot)$."
        ]
      },
      {
        "label": "Ý (b): Tìm nhóm con cyclic cấp $4$ trong $\\Omega$",
        "content": [
          "Xét tập căn bậc $4$ của đơn vị: $\\Omega_4 = \\{z \\in \\mathbb{C} \\mid z^4 = 1\\} = \\{1, i, -1, -i\\} = \\langle i \\rangle$.",
          "Mọi phần tử của $\\Omega_4$ đều có môđun bằng $1$, và $\\operatorname{ord}(i) = 4$, nên $\\Omega_4 = \\langle i \\rangle$ là nhóm con cyclic cấp $4$ của $\\Omega$."
        ]
      },
      {
        "label": "Ý (c): Chứng minh $\\mathbb{R}/\\mathbb{Z} \\cong \\Omega$",
        "content": [
          "Xét ánh xạ $f: (\\mathbb{R}, +) \\to (\\Omega, \\cdot)$ xác định bởi $f(t) = e^{2\\pi i t} = \\cos(2\\pi t) + i\\sin(2\\pi t)$.",
          "• **Đồng cấu nhóm:** Với mọi $t_1, t_2 \\in \\mathbb{R}$, theo công thức cộng lượng giác (hoặc tính chất hàm mũ phức): $f(t_1 + t_2) = e^{2\\pi i (t_1 + t_2)} = e^{2\\pi i t_1} \\cdot e^{2\\pi i t_2} = f(t_1)f(t_2)$.",
          "• **Toàn ánh:** Lấy bất kỳ $z \\in \\Omega$. Vì $|z| = 1$, dạng lượng giác của $z$ là $z = \\cos\\theta + i\\sin\\theta = e^{i\\theta}$ với $\\theta \\in [0, 2\\pi)$.",
          "Chọn $t = \\dfrac{\\theta}{2\\pi} \\in \\mathbb{R}$, ta có $f(t) = e^{2\\pi i \\cdot \\dfrac{\\theta}{2\\pi}} = e^{i\\theta} = z$. Vậy $f$ toàn ánh ($\\operatorname{Im} f = \\Omega$).",
          "• **Hạt nhân:** $\\operatorname{Ker}(f) = \\{t \\in \\mathbb{R} \\mid e^{2\\pi i t} = 1\\} = \\{t \\in \\mathbb{R} \\mid \\cos 2\\pi t = 1,\\; \\sin 2\\pi t = 0\\} = \\{t \\in \\mathbb{R} \\mid 2\\pi t = 2k\\pi,\\; k \\in \\mathbb{Z}\\} = \\mathbb{Z}$.",
          "Áp dụng Định lí đẳng cấu thứ nhất cho nhóm: $\\mathbb{R}/\\mathbb{Z} = \\mathbb{R}/\\operatorname{Ker}(f) \\cong \\operatorname{Im}(f) = \\Omega$."
        ]
      }
    ],
    "commonMistakes": "Đặt nhầm $f(t) = e^{it}$ (thiếu hệ số $2\\pi$ dẫn đến $\\operatorname{Ker}(f) = 2\\pi\\mathbb{Z} \\neq \\mathbb{Z}$), hoặc viết sai công thức lượng giác $z = r\\cos\\varphi + i\\sin\\varphi$ (thiếu nhân $r$ vào $i\\sin\\varphi$!).",
    "rubric": [
      "Chứng minh $\\Omega \\le \\mathbb{C}^*$ (0,75đ).",
      "Chỉ ra đúng $\\Omega_4 = \\{1, i, -1, -i\\} = \\langle i \\rangle$ (0,75đ).",
      "Dựng đúng $f(t) = e^{2\\pi i t}$, chứng minh đồng cấu, toàn ánh, $\\operatorname{Ker}(f) = \\mathbb{Z}$ và kết luận (1,5đ)."
    ]
  },
  {
    "id": "ex-algo-16",
    "chapter": 2,
    "proofKind": "quy-trinh",
    "difficulty": "standard",
    "source": "Đề thi ĐHSP (Câu 9 — Nhóm ma trận $GL_2(\\mathbb{R})$)",
    "title": "Nhóm ma trận $H = \\left\\{\\binom{a\\;b}{-b\\;a}\\right\\} \\le GL_2(\\mathbb{R})$ nhưng không chuẩn tắc",
    "statement": "Cho nhóm nhân $(GL_2(\\mathbb{R}), \\cdot)$ các ma trận vuông thực cấp $2$ không suy biến và tập con $H = \\left\\{\\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\;\\middle|\\; a, b \\in \\mathbb{R},\\; a^2 + b^2 \\neq 0\\right\\}$. Chứng minh rằng $H$ là một nhóm con của $GL_2(\\mathbb{R})$ nhưng **không** là nhóm con chuẩn tắc của $GL_2(\\mathbb{R})$.",
    "thinkingNote": [
      "**Bẫy phản ví dụ — Tại sao KHÔNG được chọn $b = 0$?** Nếu bạn chọn $b = 0$, ma trận $A = \\begin{pmatrix} a & 0 \\\\ 0 & a \\end{pmatrix} = a I_2$ là ma trận vô hướng nên **nằm trong tâm $Z(GL_2(\\mathbb{R}))$**, giao hoán với mọi $X \\in GL_2(\\mathbb{R})$!",
      "Khi đó $XAX^{-1} = A \\in H$ với mọi $X$, hoàn toàn thất bại trong việc bác bỏ tính chuẩn tắc. Do đó BẮT BUỘC phải chọn $b \\neq 0$ (chọn gọn nhất là $a = 0, b = 1$, tức ma trận quay $90^\\circ$: $A = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$)."
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $H \\le GL_2(\\mathbb{R})$",
        "content": [
          "Với mọi $A = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\in H$, ta có $\\det(A) = a^2 + b^2 \\neq 0$, nên $H \\subseteq GL_2(\\mathbb{R})$.",
          "**Khác rỗng:** Chọn $a = 1, b = 0$ ta có $I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in H$.",
          "**Đóng với $AB^{-1}$:** Lấy $A = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix}$ và $B = \\begin{pmatrix} c & d \\\\ -d & c \\end{pmatrix}$ thuộc $H$.",
          "Ta có $B^{-1} = \\dfrac{1}{c^2 + d^2}\\begin{pmatrix} c & -d \\\\ d & c \\end{pmatrix} = \\begin{pmatrix} c' & d' \\\\ -d' & c' \\end{pmatrix} \\in H$ (với $c' = \\dfrac{c}{c^2+d^2}, d' = \\dfrac{-d}{c^2+d^2}$ thỏa $c'^2 + d'^2 = \\dfrac{1}{c^2+d^2} \\neq 0$).",
          "Tích $AB^{-1} = \\begin{pmatrix} ac' - bd' & ad' + bc' \\\\ -(ad' + bc') & ac' - bd' \\end{pmatrix}$ có đúng dạng thuộc $H$ và $\\det(AB^{-1}) = \\det(A)\\det(B)^{-1} \\neq 0$. Vậy $H \\le GL_2(\\mathbb{R})$."
        ]
      },
      {
        "label": "Bước 2: Chứng minh $H \\not\\trianglelefteq GL_2(\\mathbb{R})$ bằng phản ví dụ",
        "content": [
          "Chọn $A = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} \\in H$ (ứng với $a = 0, b = 1$) và $X = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\in GL_2(\\mathbb{R})$ (có $\\det X = 1 \\neq 0$).",
          "Khi đó $X^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$. Tính liên hợp $XAX^{-1}$:",
          "$XAX^{-1} = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & 1 \\\\ -1 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & 2 \\\\ -1 & 1 \\end{pmatrix}$.",
          "Ma trận kết quả có hai phần tử trên đường chéo chính khác nhau ($-1 \\neq 1$), nên $XAX^{-1} \\notin H$.",
          "Vậy $H$ **không** là nhóm con chuẩn tắc của $GL_2(\\mathbb{R})$."
        ]
      }
    ],
    "extension": [
      "**Nhận xét thú vị:** Thực tế $(H, \\cdot) \\cong (\\mathbb{C}^*, \\cdot)$ qua đẳng cấu $\\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\mapsto a + bi$!"
    ],
    "commonMistakes": "Chọn ma trận đường chéo $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$ ($b = 0$) để thử $XAX^{-1}$, hoặc nhân sai thứ tự $XAX^{-1}$.",
    "rubric": [
      "Chứng minh $H \\subseteq GL_2(\\mathbb{R})$, $I_2 \\in H$ và $AB^{-1} \\in H$ (1,25đ).",
      "Chọn đúng phản ví dụ $A \\in H, X \\in GL_2(\\mathbb{R})$, tính chính xác $XAX^{-1} \\notin H$ và kết luận (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-17",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "Nguyễn Quang Lộc — Tờ 6 (Bài thêm trường con $\\mathbb{Q}[\\sqrt[3]{2}]$)",
    "title": "Chứng minh $\\mathbb{Q}[\\sqrt[3]{2}]$ là trường con của $\\mathbb{R}$ bằng hằng đẳng thức $A^3+B^3+C^3-3ABC$",
    "statement": "Chứng minh rằng tập hợp $\\mathbb{Q}[\\sqrt[3]{2}] = \\{a + b\\sqrt[3]{2} + c\\sqrt[3]{4} \\mid a, b, c \\in \\mathbb{Q}\\}$ là một trường con của trường số thực $\\mathbb{R}$.",
    "thinkingNote": [
      "**Tại sao dùng hằng đẳng thức $A^3 + B^3 + C^3 - 3ABC$?** Với $\\mathbb{Q}[\\sqrt{d}]$, ta trục căn mẫu bậc $2$ bằng $(a + b\\sqrt{d})(a - b\\sqrt{d}) = a^2 - db^2 \\in \\mathbb{Q}$.",
      "Với $\\sqrt[3]{2}$, mẫu số có $3$ hạng tử $A + B + C = a + b\\sqrt[3]{2} + c\\sqrt[3]{4}$. Để khử đồng thời cả $\\sqrt[3]{2}$ và $\\sqrt[3]{4}$ về số hữu tỉ, ta lập tổng các lập phương $A^3 + B^3 + C^3 - 3ABC = a^3 + 2b^3 + 4c^3 - 6abc \\in \\mathbb{Q}$, rồi dùng phân tích $(A+B+C)(A^2+B^2+C^2-AB-BC-CA)$ để trục căn mẫu ngay lập tức!"
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $\\mathbb{Q}[\\sqrt[3]{2}]$ là vành con có đơn vị của $\\mathbb{R}$",
        "content": [
          "Ta có $0 = 0 + 0\\sqrt[3]{2} + 0\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$ và $1 = 1 + 0\\sqrt[3]{2} + 0\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$.",
          "Lấy $x = a + b\\sqrt[3]{2} + c\\sqrt[3]{4}$ và $y = a_1 + b_1\\sqrt[3]{2} + c_1\\sqrt[3]{4}$ thuộc $\\mathbb{Q}[\\sqrt[3]{2}]$ ($a, b, c, a_1, b_1, c_1 \\in \\mathbb{Q}$).",
          "• **Hiệu:** $x - y = (a - a_1) + (b - b_1)\\sqrt[3]{2} + (c - c_1)\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$.",
          "• **Tích** (dùng $(\\sqrt[3]{2})^3 = 2$ và $\\sqrt[3]{2}\\cdot\\sqrt[3]{4} = 2$, $(\\sqrt[3]{4})^2 = 2\\sqrt[3]{2}$):",
          "$xy = (aa_1 + 2bc_1 + 2b_1 c) + (ab_1 + a_1 b + 2cc_1)\\sqrt[3]{2} + (ac_1 + a_1 c + bb_1)\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$."
        ]
      },
      {
        "label": "Bước 2: Chứng minh mọi phần tử $x \\neq 0$ đều có nghịch đảo $x^{-1} \\in \\mathbb{Q}[\\sqrt[3]{2}]$",
        "content": [
          "Đặt $A = a,\\; B = b\\sqrt[3]{2},\\; C = c\\sqrt[3]{4}$ (với $x = A + B + C \\neq 0$).",
          "Áp dụng hằng đẳng thức $A^3 + B^3 + C^3 - 3ABC = (A + B + C)(A^2 + B^2 + C^2 - AB - BC - CA)$:",
          "• Vế trái: $D = A^3 + B^3 + C^3 - 3ABC = a^3 + 2b^3 + 4c^3 - 6abc \\in \\mathbb{Q}$.",
          "• Thừa số thứ hai của vế phải: $A^2 + B^2 + C^2 - AB - BC - CA = (a^2 - 2bc) + (2c^2 - ab)\\sqrt[3]{2} + (b^2 - ac)\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$.",
          "**Kiểm tra mẫu $D \\neq 0$:** Ta biết $A^2 + B^2 + C^2 - AB - BC - CA = \\dfrac{1}{2}\\left[(A-B)^2 + (B-C)^2 + (C-A)^2\\right] \\ge 0$.",
          "Dấu bằng chỉ xảy ra khi $A = B = C \\Leftrightarrow a = b\\sqrt[3]{2} = c\\sqrt[3]{4}$. Vì $1, \\sqrt[3]{2}, \\sqrt[3]{4}$ độc lập tuyến tính trên $\\mathbb{Q}$ (nếu $b \\neq 0$ thì $\\sqrt[3]{2} = a/b \\in \\mathbb{Q}$, vô lí; nếu $c \\neq 0$ thì $\\sqrt[3]{4} = a/c \\in \\mathbb{Q}$, vô lí), nên $a = b = c = 0$, trái với $x \\neq 0$!",
          "Do đó $D \\neq 0$ và $x^{-1} = \\dfrac{1}{x} = \\dfrac{a^2 - 2bc}{D} + \\dfrac{2c^2 - ab}{D}\\sqrt[3]{2} + \\dfrac{b^2 - ac}{D}\\sqrt[3]{4} \\in \\mathbb{Q}[\\sqrt[3]{2}]$.",
          "Vậy $\\mathbb{Q}[\\sqrt[3]{2}]$ là trường con của $\\mathbb{R}$."
        ]
      }
    ],
    "altMethod": {
      "title": "Dùng đẳng cấu vành thương $\\mathbb{Q}[x]/(x^3 - 2) \\cong \\mathbb{Q}[\\sqrt[3]{2}]$",
      "lines": [
        "Đa thức $p(x) = x^3 - 2$ bất khả quy trên $\\mathbb{Q}[x]$ (theo tiêu chuẩn Eisenstein với $p = 2$).",
        "Suy ra $(x^3 - 2)$ là ideal cực đại của $\\mathbb{Q}[x]$, nên $\\mathbb{Q}[x]/(x^3 - 2)$ là một trường.",
        "Xét toàn cấu thế $\\operatorname{ev}_{\\sqrt[3]{2}}: \\mathbb{Q}[x] \\to \\mathbb{Q}[\\sqrt[3]{2}]$ có hạt nhân $(x^3 - 2)$; suy ra $\\mathbb{Q}[\\sqrt[3]{2}] \\cong \\mathbb{Q}[x]/(x^3 - 2)$ là trường!"
      ]
    },
    "commonMistakes": "Quên chứng minh mẫu số $D = a^3 + 2b^3 + 4c^3 - 6abc \\neq 0$ khi $x \\neq 0$ — đây là bước bắt buộc để phép chia cho $D$ hợp lệ!",
    "rubric": [
      "Chứng minh $0, 1, x-y, xy \\in \\mathbb{Q}[\\sqrt[3]{2}]$ (1,0đ).",
      "Áp dụng đúng hằng đẳng thức bậc 3 tìm biểu diễn tường minh của $1/x$ (1,25đ).",
      "Chứng minh chặt chẽ mẫu số $D \\neq 0$ khi $x \\neq 0$ (0,75đ)."
    ]
  },
  {
    "id": "ex-th-16",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Đề K72 CLC và K74A thầy Nguyễn Quang Lộc (Câu 2)",
    "title": "Tổng $I+J$, tích $IJ$ của hai ideal cực đại phân biệt: $IJ = I \\cap J$ và $IJ$ không nguyên tố",
    "statement": "Cho $I, J$ là hai ideal của vành giao hoán có đơn vị $A$. Đặt $I + J = \\{a + b \\mid a \\in I, b \\in J\\}$ và $IJ = \\left\\{\\sum_{k=1}^n a_k b_k \\;\\middle|\\; n \\ge 1,\\; a_k \\in I,\\; b_k \\in J\\right\\}$. (a) Chứng minh $I + J$ và $IJ$ là các ideal của $A$. (b) Giả sử $I, J$ là hai ideal cực đại **phân biệt** của $A$. Chứng minh $IJ = I \\cap J$. (c) Với giả thiết như ở (b), $IJ$ có phải là ideal nguyên tố của $A$ không?",
    "thinkingNote": [
      "Ở ý (b), chìa khóa nằm ở chữ **cực đại phân biệt**: $I \\subsetneq I + J \\subseteq A \\Rightarrow I + J = A \\Rightarrow \\exists i \\in I, j \\in J: i + j = 1_A$. Nhân $x \\in I \\cap J$ với $1_A = i + j$ sẽ đẩy ngay $x$ vào $IJ$!",
      "Ở ý (c), muốn bác bỏ tính nguyên tố của $IJ = I \\cap J$, ta chỉ cần chọn $a \\in I \\setminus J$ và $b \\in J \\setminus I$: khi đó $ab \\in IJ$ nhưng cả $a$ lẫn $b$ đều không nằm trong $I \\cap J = IJ$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Chứng minh $I + J$ và $IJ$ là các ideal của $A$",
        "content": [
          "**Đối với $I + J$:** Có $0 = 0 + 0 \\in I + J$. Với $a_1 + b_1, a_2 + b_2 \\in I + J$ ($a_k \\in I, b_k \\in J$): $(a_1 + b_1) - (a_2 + b_2) = (a_1 - a_2) + (b_1 - b_2) \\in I + J$.",
          "Với mọi $r \\in A$ và $a + b \\in I + J$: $r(a + b) = ra + rb \\in I + J$ (vì $ra \\in I, rb \\in J$). Vậy $I + J$ là ideal của $A$.",
          "**Đối với $IJ$:** Có $0 = 0 \\cdot 0 \\in IJ$. Hiệu hai tổng hữu hạn $\\sum_{k=1}^n a_k b_k - \\sum_{l=1}^m a'_l b'_l = \\sum_{k=1}^n a_k b_k + \\sum_{l=1}^m (-a'_l) b'_l \\in IJ$.",
          "Với mọi $r \\in A$ và $x = \\sum_{k=1}^n a_k b_k \\in IJ$: $rx = \\sum_{k=1}^n (r a_k) b_k \\in IJ$ (vì $r a_k \\in I$). Vậy $IJ$ là ideal của $A$."
        ]
      },
      {
        "label": "Ý (b): Chứng minh $IJ = I \\cap J$ khi $I, J$ cực đại phân biệt",
        "content": [
          "**Chiều $IJ \\subseteq I \\cap J$:** Với mọi $a_k \\in I, b_k \\in J$, vì $I, J$ là ideal nên $a_k b_k \\in I$ và $a_k b_k \\in J \\Rightarrow a_k b_k \\in I \\cap J$. Tổng hữu hạn các phần tử như vậy cũng thuộc $I \\cap J$, nên $IJ \\subseteq I \\cap J$.",
          "**Chiều $I \\cap J \\subseteq IJ$:** Vì $I, J$ là hai ideal cực đại phân biệt nên $J \\not\\subseteq I$, suy ra $I \\subsetneq I + J \\subseteq A$.",
          "Do $I$ cực đại nên bắt buộc $I + J = A$, tức tồn tại $i \\in I$ và $j \\in J$ sao cho $i + j = 1_A$.",
          "Lấy $x \\in I \\cap J$ bất kỳ, ta viết $x = x \\cdot 1_A = x(i + j) = ix + xj$ (dùng $A$ giao hoán).",
          "Vì $i \\in I, x \\in J \\Rightarrow ix \\in IJ$, và vì $x \\in I, j \\in J \\Rightarrow xj \\in IJ$, suy ra $x = ix + xj \\in IJ$.",
          "Vậy $I \\cap J \\subseteq IJ$, kết luận $IJ = I \\cap J$."
        ]
      },
      {
        "label": "Ý (c): $IJ$ KHÔNG là ideal nguyên tố của $A$",
        "content": [
          "Vì $I$ và $J$ là hai ideal cực đại phân biệt nên $I \\not\\subseteq J$ và $J \\not\\subseteq I$.",
          "Chọn $a \\in I \\setminus J$ và $b \\in J \\setminus I$.",
          "Ta có $ab \\in IJ$ (vì $a \\in I, b \\in J$).",
          "Tuy nhiên $a \\notin J \\Rightarrow a \\notin I \\cap J = IJ$, và tương tự $b \\notin I \\Rightarrow b \\notin I \\cap J = IJ$.",
          "Vậy $IJ$ **không** phải là ideal nguyên tố của $A$."
        ]
      }
    ],
    "commonMistakes": "Quên điều kiện $I \\neq J$ (nếu $I = J$ thì $I + J = I \\neq A$ và $I^2 \\subsetneq I$ nói chung!); hoặc quên chứng minh $I \\subsetneq I + J$ trước khi kết luận $I + J = A$.",
    "rubric": [
      "Chứng minh $I + J$ và $IJ$ là các ideal của $A$ (1,0đ).",
      "Chứng minh $I + J = A \\Rightarrow \\exists i+j=1_A$ và chứng minh 2 chiều $IJ = I \\cap J$ (1,25đ).",
      "Chọn $a \\in I \\setminus J, b \\in J \\setminus I$ và chứng minh $IJ$ không nguyên tố (0,75đ)."
    ]
  },
  {
    "id": "ex-th-17",
    "chapter": 3,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Đề K72 CLC và K74A thầy Nguyễn Quang Lộc (Câu 4a)",
    "title": "Đặc trưng trường: $A$ là trường $\\Leftrightarrow$ mọi đồng cấu vành khác $0$ đi từ $A$ đều là đơn cấu",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. Chứng minh rằng $A$ là một trường khi và chỉ khi mọi đồng cấu vành khác $0$ dạng $f: A \\to B$ (với $B$ là vành bất kỳ) đều là đơn cấu.",
    "thinkingNote": [
      "Mấu chốt của cả hai chiều là định lí: $A$ là trường $\\Leftrightarrow A$ chỉ có đúng $2$ ideal là $\\{0\\}$ và $A$.",
      "Ở chiều đảo, muốn ép mọi ideal thực sự $I$ của $A$ phải bằng $\\{0\\}$, ta chế tạo ngay **toàn cấu chính tắc** $\\pi: A \\to A/I$: vì $I \\neq A$ nên $\\pi \\not\\equiv 0$, theo giả thiết $\\pi$ phải là đơn cấu, kéo theo $I = \\operatorname{Ker}(\\pi) = \\{0\\}$!"
    ],
    "solutionSteps": [
      {
        "label": "Chiều thuận ($\\Rightarrow$): $A$ là trường $\\Rightarrow$ mọi đồng cấu vành $f \\not\\equiv 0$ là đơn cấu",
        "content": [
          "Giả sử $A$ là một trường và $f: A \\to B$ là đồng cấu vành khác $0$ (tức $f(x+y) = f(x) + f(y)$, $f(xy) = f(x)f(y)$ với mọi $x, y \\in A$, và tồn tại $x_0 \\in A$ sao cho $f(x_0) \\neq 0_B$).",
          "Ta biết hạt nhân $\\operatorname{Ker}(f) = \\{x \\in A \\mid f(x) = 0_B\\}$ là một ideal của $A$.",
          "Vì $A$ là trường nên $A$ chỉ có đúng hai ideal là $\\{0\\}$ và $A$.",
          "Do $f(x_0) \\neq 0_B$ nên $x_0 \\notin \\operatorname{Ker}(f)$, suy ra $\\operatorname{Ker}(f) \\neq A$.",
          "Bắt buộc $\\operatorname{Ker}(f) = \\{0\\}$, chứng tỏ $f$ là đơn cấu."
        ]
      },
      {
        "label": "Chiều đảo ($\\Leftarrow$): Mọi đồng cấu vành $f \\not\\equiv 0$ là đơn cấu $\\Rightarrow A$ là trường",
        "content": [
          "Lấy $I$ là một ideal thực sự bất kỳ của $A$ ($I \\subsetneq A$).",
          "Xét phép chiếu chính tắc $\\pi: A \\to A/I$ xác định bởi $\\pi(x) = x + I$.",
          "Dễ thấy $\\pi$ là đồng cấu vành; hơn nữa vì $I \\neq A$ nên $1_A \\notin I \\Rightarrow \\pi(1_A) = 1_A + I \\neq 0 + I$, chứng tỏ $\\pi \\not\\equiv 0$.",
          "Theo giả thiết, $\\pi$ là đơn cấu, suy ra $\\operatorname{Ker}(\\pi) = \\{0\\}$. Mặt khác $\\operatorname{Ker}(\\pi) = I$, nên $I = \\{0\\}$.",
          "Vậy $A$ chỉ có đúng hai ideal là $\\{0\\}$ và $A$.",
          "Lấy bất kỳ $x \\in A \\setminus \\{0\\}$ và xét ideal chính $(x) = \\{rx \\mid r \\in A\\}$. Vì $x = 1\\cdot x \\neq 0$ nên $(x) \\neq \\{0\\}$, suy ra $(x) = A$.",
          "Do $1 \\in A = (x)$, tồn tại $y \\in A$ sao cho $yx = 1$, tức $x$ khả nghịch. Vậy $A$ là một trường."
        ]
      }
    ],
    "commonMistakes": "Gõ nhầm điều kiện đồng cấu cộng $f(x+y) = f(x)f(y)$ thay vì $f(x+y) = f(x) + f(y)$; hoặc ở chiều đảo quên chứng minh $\\pi \\not\\equiv 0$ (cần dùng $I \\subsetneq A \\Rightarrow \\exists a \\notin I \\Rightarrow \\pi(a) \\neq \\bar{0}$).",
    "rubric": [
      "Chứng minh chiều thuận dùng $\\operatorname{Ker}(f) \\neq A \\Rightarrow \\operatorname{Ker}(f) = \\{0\\}$ (1,0đ).",
      "Dựng phép chiếu $\\pi: A \\to A/I$, chứng minh $\\pi \\not\\equiv 0$ suy ra $I = \\{0\\}$ (1,25đ).",
      "Xét ideal chính $(x) = A$ cho $x \\neq 0$ để kết luận $x$ khả nghịch $\\Rightarrow A$ là trường (0,75đ)."
    ]
  },
  {
    "id": "ex-algo-18",
    "chapter": 3,
    "proofKind": "quy-trinh",
    "difficulty": "clc",
    "source": "Đề K65 (Câu 3), Đề K68 (Câu 6), Đề 8 & Đề 11",
    "title": "Họ bài Ideal đa thức $B = \\{f \\in R[x] \\mid f(0) \\in I\\}$: $R[x]/B \\cong R/I$ & Phân biệt với $aA[x]$",
    "statement": "Cho $R$ là vành giao hoán có đơn vị $1 \\neq 0$ và $I$ là một ideal của $R$. Đặt $B = \\{f(x) \\in R[x] \\mid f(0) \\in I\\}$. (a) Chứng minh $B$ là ideal của $R[x]$, tồn tại đẳng cấu vành $R[x]/B \\cong R/I$, và $B$ là ideal nguyên tố (tương ứng cực đại) của $R[x]$ $\\Leftrightarrow I$ là ideal nguyên tố (tương ứng cực đại) của $R$. (b) Áp dụng cho $I_1 = \\{f \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\}$ và xét thêm $I_2 = \\{5a + b\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\}$ trong $\\mathbb{Z}[\\sqrt{5}]$. (c) **Phân biệt:** So sánh $B = \\{f \\in A[x] \\mid f(0) \\in aA\\}$ với $J = aA[x] = \\{f \\in A[x] \\mid \\text{mọi hệ số của } f \\in aA\\}$ về tính ideal chính và vành thương.",
    "thinkingNote": [
      "Đây là **bài toán tổng quát** bao trùm tới 4 đề thi ĐHSP (K65, K68, Đề 8, Đề 11)! Chỉ cần nhớ một đồng cấu duy nhất: $\\varphi: R[x] \\to R/I$, $f(x) \\mapsto f(0) + I$.",
      "**Cảnh giác lỗi đề thi cũ:** Nhiều tài liệu chép nhầm rằng $B = \\{f \\in A[x] \\mid f(0) \\in aA\\} = (a, x)$ là ideal chính — **SAI!** Khi $a \\notin U(A)$ (VD: $3 \\in \\mathbb{Z}$), ideal $(3, x)$ KHÔNG phải ideal chính; chỉ có $J = aA[x] = (a)$ (mọi hệ số đều chia hết cho $a$) mới là ideal chính!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Chứng minh $B$ là ideal, $R[x]/B \\cong R/I$ và đặc trưng nguyên tố / cực đại",
        "content": [
          "Xét ánh xạ $\\varphi: R[x] \\to R/I$ xác định bởi $\\varphi(f(x)) = f(0) + I$.",
          "• **Đồng cấu vành:** Với mọi $f, g \\in R[x]$: $\\varphi(f + g) = (f+g)(0) + I = (f(0)+I) + (g(0)+I) = \\varphi(f) + \\varphi(g)$ và $\\varphi(fg) = f(0)g(0) + I = (f(0)+I)(g(0)+I) = \\varphi(f)\\varphi(g)$.",
          "• **Toàn ánh:** Với mọi $r + I \\in R/I$ ($r \\in R$), chọn đa thức hằng $f(x) = r \\in R[x]$ thì $\\varphi(f) = r + I$.",
          "• **Hạt nhân:** $\\operatorname{Ker}(\\varphi) = \\{f(x) \\in R[x] \\mid f(0) + I = I\\} = \\{f(x) \\in R[x] \\mid f(0) \\in I\\} = B$.",
          "Do đó $B = \\operatorname{Ker}(\\varphi)$ là một ideal của $R[x]$, và theo Định lí đẳng cấu thứ nhất: $R[x]/B \\cong R/I$.",
          "Suy ra: $B$ nguyên tố $\\Leftrightarrow R[x]/B$ miền nguyên $\\Leftrightarrow R/I$ miền nguyên $\\Leftrightarrow I$ nguyên tố; và $B$ cực đại $\\Leftrightarrow R[x]/B$ trường $\\Leftrightarrow R/I$ trường $\\Leftrightarrow I$ cực đại."
        ]
      },
      {
        "label": "Ý (b): Ứng dụng cho $I_1 \\subset \\mathbb{Z}[x]$ và $I_2 \\subset \\mathbb{Z}[\\sqrt{5}]$",
        "content": [
          "• **Với $I_1 = \\{f \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\}$:** Áp dụng ý (a) cho $R = \\mathbb{Z}, I = 3\\mathbb{Z}$, ta có $\\mathbb{Z}[x]/I_1 \\cong \\mathbb{Z}/3\\mathbb{Z} = \\mathbb{Z}_3$. Vì $\\mathbb{Z}_3$ là trường nên $I_1$ là **ideal cực đại** của $\\mathbb{Z}[x]$.",
          "• **Với $I_2 = \\{5a + b\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\} \\subset \\mathbb{Z}[\\sqrt{5}]$:** Xét toàn cấu $\\psi: \\mathbb{Z}[\\sqrt{5}] \\to \\mathbb{Z}_5$, $a + b\\sqrt{5} \\mapsto \\bar{a} \\pmod 5$.",
          "Kiểm tra nhân: $\\psi\\big((a+b\\sqrt{5})(c+d\\sqrt{5})\\big) = \\psi\\big((ac+5bd)+(ad+bc)\\sqrt{5}\\big) = \\overline{ac+5bd} = \\overline{ac} = \\bar{a}\\bar{c}$.",
          "Ta có $\\operatorname{Ker}(\\psi) = \\{a + b\\sqrt{5} \\mid 5 \\mid a\\} = I_2$, suy ra $\\mathbb{Z}[\\sqrt{5}]/I_2 \\cong \\mathbb{Z}_5$ là **trường** (lưu ý: **vành thương** $\\mathbb{Z}[\\sqrt{5}]/I_2$ là trường, KHÔNG phải $\\mathbb{Z}[\\sqrt{5}]$ là trường!). Vậy $I_2$ là **ideal cực đại** của $\\mathbb{Z}[\\sqrt{5}]$."
        ]
      },
      {
        "label": "Ý (c): Phân biệt rạch ròi $B = \\{f \\mid f(0) \\in aA\\}$ và $J = aA[x]$",
        "content": [
          "Cho $A$ là miền nguyên và $a \\in A$ khác $0$, không khả nghịch:",
          "• **Tập $B = \\{f \\in A[x] \\mid f(0) \\in aA\\} = (a, x)$:** Có thương $A[x]/B \\cong A/aA$, nhưng **$B$ KHÔNG là ideal chính** (nếu $(a, x) = (d(x))$ thì $d \\mid a \\Rightarrow d \\in A$ và $d \\mid x \\Rightarrow d \\in U(A) \\Rightarrow 1 \\in B \\Rightarrow 1 \\in aA$, mâu thuẫn vì $a \\notin U(A)$).",
          "• **Tập $J = \\{f \\in A[x] \\mid \\text{mọi hệ số } \\in aA\\} = aA[x] = (a)$:** Mọi $f \\in J$ đều đặt được nhân tử chung $a$, $f(x) = a g(x)$ ($g \\in A[x]$), nên **$J$ LÀ ideal chính** sinh bởi $a$.",
          "Vành thương của $J$ là $A[x]/aA[x] \\cong (A/aA)[x]$ (qua toàn cấu rút gọn từng hệ số $\\sum c_k x^k \\mapsto \\sum \\bar{c}_k x^k$), nên $J$ nguyên tố $\\Leftrightarrow (A/aA)[x]$ miền nguyên $\\Leftrightarrow A/aA$ miền nguyên $\\Leftrightarrow aA$ là ideal nguyên tố của $A$."
        ]
      }
    ],
    "commonMistakes": "Hai lỗi chí mạng rất hay chép sai từ tài liệu cũ: (1) viết nhầm 'vì $\\mathbb{Z}_5$ là trường nên $\\mathbb{Z}[\\sqrt{5}]$ là trường' (phải là $\\mathbb{Z}[\\sqrt{5}]/I_2$ là trường!); (2) lẫn lộn giữa $B = (a, x)$ (chỉ hệ số tự do $\\in aA$, không chính) với $J = aA[x]$ (mọi hệ số $\\in aA$, là ideal chính).",
    "rubric": [
      "Chứng minh đúng $\\varphi: R[x] \\to R/I$ toàn cấu, $\\operatorname{Ker}(\\varphi) = B$ và suy ra đẳng cấu + đặc trưng (1,25đ).",
      "Áp dụng chính xác cho $I_1 \\subset \\mathbb{Z}[x]$ và $I_2 \\subset \\mathbb{Z}[\\sqrt{5}]$ (1,0đ).",
      "Phân biệt chuẩn xác $B = (a, x)$ (không chính) và $J = aA[x] = (a)$ (chính, thương $(A/aA)[x]$) (0,75đ)."
    ]
  },
  {
    "id": "ex-th-18",
    "chapter": 6,
    "proofKind": "ly-thuyet",
    "difficulty": "clc",
    "source": "Đề thi ĐHSP (Đề 3 — Câu 4)",
    "title": "Ideal sinh bởi $f(x) = ax^2 + bx + c$ cực đại trong $\\mathbb{R}[x] \\Leftrightarrow \\Delta < 0$ & Xét trong $\\mathbb{C}[x]$",
    "statement": "Cho đa thức bậc hai $f(x) = ax^2 + bx + c$ với $a, b, c \\in \\mathbb{R}$ và $a \\neq 0$. (a) Chứng minh rằng ideal chính $\\langle f(x) \\rangle$ là ideal cực đại của vành đa thức $\\mathbb{R}[x]$ khi và chỉ khi $\\Delta = b^2 - 4ac < 0$. (b) Ideal $\\langle f(x) \\rangle$ trong vành đa thức $\\mathbb{C}[x]$ có phải là ideal cực đại không? Giải thích.",
    "thinkingNote": [
      "Vì $\\mathbb{R}$ và $\\mathbb{C}$ đều là **trường**, nên $\\mathbb{R}[x]$ và $\\mathbb{C}[x]$ là các **vành chính (PID)**.",
      "Trong PID, với $f \\neq 0$: $\\langle f \\rangle$ là ideal cực đại $\\Leftrightarrow f$ là **đa thức bất khả quy**! Mà đa thức bậc $2$ trên trường $K$ bất khả quy $\\Leftrightarrow$ vô nghiệm trong $K$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $\\langle f(x) \\rangle$ cực đại trong $\\mathbb{R}[x] \\Leftrightarrow \\Delta < 0$",
        "content": [
          "Vì $\\mathbb{R}$ là trường nên $\\mathbb{R}[x]$ là vành Euclid, do đó là vành chính (PID).",
          "Trong vành chính $\\mathbb{R}[x]$, với đa thức khác $0$ là $f(x)$, ta có chuỗi tương đương:",
          "$\\langle f(x) \\rangle$ là ideal cực đại của $\\mathbb{R}[x] \\Leftrightarrow f(x)$ là đa thức bất khả quy trên $\\mathbb{R}[x]$.",
          "Vì $\\deg(f) = 2$, mọi phân tích không tầm thường của $f(x)$ trong $\\mathbb{R}[x]$ đều có dạng tích hai đa thức bậc $1$, nên $f(x)$ bất khả quy trên $\\mathbb{R}[x] \\Leftrightarrow f(x)$ không có nghiệm thực.",
          "Mặt khác, phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$) vô nghiệm trên $\\mathbb{R} \\Leftrightarrow \\Delta = b^2 - 4ac < 0$.",
          "Vậy $\\langle f(x) \\rangle$ là ideal cực đại của $\\mathbb{R}[x] \\Leftrightarrow \\Delta < 0$."
        ]
      },
      {
        "label": "Ý (b): Xét $\\langle f(x) \\rangle$ trong $\\mathbb{C}[x]$",
        "content": [
          "**Đáp án: KHÔNG.**",
          "Trên trường số phức $\\mathbb{C}$ (đóng đại số), mọi đa thức bậc $2$ là $f(x) = ax^2 + bx + c$ ($a \\neq 0$) luôn có hai nghiệm phức $z_1, z_2 \\in \\mathbb{C}$ (có thể trùng nhau), nên phân tích được thành:",
          "$f(x) = a(x - z_1)(x - z_2)$ trong $\\mathbb{C}[x]$.",
          "Do $f(x)$ khả quy trên $\\mathbb{C}[x]$, ta có chuỗi bao hàm thực sự $\\langle f(x) \\rangle \\subsetneq \\langle x - z_1 \\rangle \\subsetneq \\mathbb{C}[x]$ (vì $\\deg(x - z_1) = 1 < 2 = \\deg f$ nên $x - z_1 \\notin \\langle f(x) \\rangle$, và $1 \\notin \\langle x - z_1 \\rangle$).",
          "Vậy $\\langle f(x) \\rangle$ **không bao giờ** là ideal cực đại của $\\mathbb{C}[x]$ (với mọi $a \\neq 0, b, c$)."
        ]
      }
    ],
    "commonMistakes": "Ở ý (b), quên giải thích tại sao $\\langle f(x) \\rangle \\subsetneq \\langle x - z_1 \\rangle \\subsetneq \\mathbb{C}[x]$ là bao hàm thực sự (hoặc chỉ nói ngắn gọn 'vì $f$ có nghiệm' mà không kết nối với tính khả quy trong PID $\\mathbb{C}[x]$).",
    "extension": [
      "**Mở rộng:** Khi $\\Delta < 0$, vành thương $\\mathbb{R}[x]/\\langle ax^2 + bx + c \\rangle \\cong \\mathbb{C}$. Khi $\\Delta > 0$ (hai nghiệm thực phân biệt $x_1 \\neq x_2$), theo CRT ta có $\\mathbb{R}[x]/\\langle f(x) \\rangle \\cong \\mathbb{R} \\times \\mathbb{R}$."
    ],
    "rubric": [
      "Liên kết đúng: $\\mathbb{R}[x]$ là PID $\\Rightarrow \\langle f \\rangle$ cực đại $\\Leftrightarrow f$ bất khả quy $\\Leftrightarrow$ vô nghiệm thực $\\Leftrightarrow \\Delta < 0$ (1,5đ).",
      "Chứng minh $\\langle f(x) \\rangle$ không cực đại trong $\\mathbb{C}[x]$ bằng phân tích $a(x-z_1)(x-z_2)$ (1,0đ)."
    ]
  },
{
  "id": "ex-algo-19",
  "chapter": 2,
  "difficulty": "standard",
  "proofKind": "quy-trinh",
  "source": "Đề cuối kì K72A ca 1 / K72K (Câu 1 & Câu 2)",
  "title": "Nhóm cộng $X = \\{\\dfrac{a}{b} \\in \\mathbb{Q} \\mid b \\text{ lẻ}\\}$ không cyclic và đẳng cấu $S_3 / \\langle (1\\;2\\;3) \\rangle \\cong \\mathbb{Z}_2$",
  "statement": "(a) Cho $X = \\left\\{\\dfrac{a}{b} \\in \\mathbb{Q} \\mid a \\in \\mathbb{Z},\\; b \\in \\mathbb{Z}^+ \\text{ lẻ}\\right\\}$. Chứng minh $(X, +)$ là nhóm Abel nhưng KHÔNG là nhóm cyclic. (b) Gọi $A = \\langle \\sigma \\rangle$ với $\\sigma = (1\\;2\\;3) \\in S_3$. Chứng minh $A \\trianglelefteq S_3$ và $S_3/A \\cong \\mathbb{Z}_2$.",
  "thinkingNote": [
    "Ở ý (a), tích hai số nguyên dương lẻ là số nguyên dương lẻ nên $X$ đóng kín dưới phép cộng và trừ, do đó $X \\le (\\mathbb{Q}, +)$.",
    "Để bác bỏ tính cyclic của $X$, giả sử $X = \\langle \\dfrac{p}{q} \\rangle$ với $q$ lẻ, rồi chọn phần tử có mẫu lẻ chia hết cho $3q$ (ví dụ $\\dfrac{1}{3q} \\in X$) để dẫn tới $3 \\mid 1$ (hoặc nếu $p=0$ thì $X=\\{0\\}$, vô lí vì $1 \\in X$).",
    "Ở ý (b), $A = \\{e, (1\\;2\\;3), (1\\;3\\;2)\\}$ có cấp $3$, suy ra chỉ số $[S_3 : A] = 6/3 = 2$, nên $A \\trianglelefteq S_3$ lập tức (hoặc kiểm tra $\\tau \\sigma \\tau^{-1} \\in A$). Nhóm thương $S_3/A$ có cấp $2$ (số nguyên tố) nên bắt buộc đẳng cấu với $\\mathbb{Z}_2$."
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh $(X, +)$ là nhóm giao hoán",
      "content": [
        "Rõ ràng $0 = \\dfrac{0}{1} \\in X$ (vì $1$ là số nguyên dương lẻ), nên $X \\neq \\varnothing$.",
        "Lấy bất kỳ $x = \\dfrac{a}{b}, y = \\dfrac{c}{d} \\in X$ với $a, c \\in \\mathbb{Z}$ và $b, d \\in \\mathbb{Z}^+$ lẻ.",
        "Khi đó $x - y = \\dfrac{ad - bc}{bd} \\in X$ vì $ad - bc \\in \\mathbb{Z}$ và tích $bd$ là số nguyên dương lẻ.",
        "Suy ra $X$ là nhóm con của nhóm cộng Abel $(\\mathbb{Q}, +)$, nên $(X, +)$ là nhóm giao hoán với phần tử trung hòa $0$."
      ]
    },
    {
      "label": "Bước 2: Chứng minh $(X, +)$ không phải nhóm cyclic",
      "content": [
        "Giả sử phản chứng $X$ là nhóm cyclic sinh bởi $x_0 = \\dfrac{p}{q} \\in X$ ($p \\in \\mathbb{Z}$, $q \\in \\mathbb{Z}^+$ lẻ).",
        "Vì $1 = \\dfrac{1}{1} \\in X$ nên $x_0 \\neq 0$, tức $p \\neq 0$.",
        "Vì $q$ là số nguyên dương lẻ nên $3q$ cũng là số nguyên dương lẻ, suy ra phần tử $y = \\dfrac{1}{3q} \\in X$.",
        "Do $X = \\langle x_0 \\rangle$, tồn tại $n \\in \\mathbb{Z}$ sao cho $\\dfrac{1}{3q} = n \\cdot \\dfrac{p}{q}$; nhân hai vế với $3q$ ta được $3np = 1$.",
        "Điều này vô lí vì vế trái $3np$ chia hết cho $3$ còn vế phải $1$ thì không chia hết cho $3$.",
        "Vậy $(X, +)$ không phải là nhóm cyclic."
      ]
    },
    {
      "label": "Bước 3: Chứng minh $A \\trianglelefteq S_3$ và $S_3/A \\cong \\mathbb{Z}_2$",
      "content": [
        "Ta có $\\sigma = (1\\;2\\;3)$ là xích độ dài $3$ nên $\\operatorname{ord}(\\sigma) = 3$ và $A = \\{e, (1\\;2\\;3), (1\\;3\\;2)\\}$ có $|A| = 3$.",
        "Vì $|S_3| = 3! = 6$ nên chỉ số $[S_3 : A] = \\dfrac{6}{3} = 2$.",
        "Mọi nhóm con có chỉ số $2$ đều chuẩn tắc (vì chỉ có 2 lớp ghép trái là $A$ và $S_3 \\setminus A$, trùng với 2 lớp ghép phải), nên $A \\trianglelefteq S_3$.",
        "Xét đồng cấu dấu $\\operatorname{sgn}: S_3 \\to (\\{1, -1\\}, \\cdot)$ hoặc đồng cấu $\\varphi: S_3 \\to (\\mathbb{Z}_2, +)$ đặt $\\varphi(\\tau) = \\bar{0}$ nếu $\\tau$ chẵn và $\\bar{1}$ nếu $\\tau$ lẻ.",
        "Hiển nhiên $\\varphi$ là toàn cấu nhóm với $\\operatorname{Ker}(\\varphi) = A_3 = A$. Theo Định lí đẳng cấu thứ nhất, $S_3/A \\cong \\mathbb{Z}_2$."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.5,
      "criteria": "Chứng minh $X \\le (\\mathbb{Q}, +)$ (0,75đ) và phản chứng không cyclic bằng phần tử $\\dfrac{1}{3q} \\in X$ (0,75đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 1.5,
      "criteria": "Chứng minh $|A|=3 \\Rightarrow [S_3:A]=2 \\Rightarrow A \\trianglelefteq S_3$ (0,75đ) và chứng minh $S_3/A \\cong \\mathbb{Z}_2$ (0,75đ)."
    }
  ],
  "commonMistakes": "Chọn phần tử $y = \\dfrac{1}{2q}$ để phản chứng không cyclic là SAI vì $2q$ chẵn nên $\\dfrac{1}{2q} \\notin X$! Phải chọn mẫu lẻ như $\\dfrac{1}{3q} \\in X$."
},
{
  "id": "ex-algo-20",
  "chapter": 2,
  "difficulty": "clc",
  "proofKind": "quy-trinh",
  "source": "Đề cuối kì K73A ca 1 (Câu 2), K75E hè (Câu 1) & K75A gk cô Thanh",
  "title": "Nhóm ma trận affine $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}\\right\\}$, $H \\trianglelefteq G$ và đẳng cấu $G/H \\cong \\mathbb{R}^*$",
  "statement": "Trong nhóm tuyến tính tổng quát $GL_2(\\mathbb{R})$, xét các tập hợp $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\mid a, b \\in \\mathbb{R},\\; a \\neq 0\\right\\}$ và $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ là nhóm không giao hoán với phép nhân ma trận; (b) $H$ là nhóm con chuẩn tắc của $G$ và $H \\cong (\\mathbb{R}, +)$; (c) $G/H \\cong (\\mathbb{R}^*, \\cdot)$.",
  "thinkingNote": [
    "Mọi ma trận trong $G$ đều có định thức bằng $a \\neq 0$ nên nằm trong $GL_2(\\mathbb{R})$, do đó chỉ cần kiểm tra tiêu chuẩn nhóm con $XY^{-1} \\in G$ (không cần chứng minh lại tính kết hợp!).",
    "Nhìn dạng ma trận $\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}$: khi nhân hai ma trận, góc trên-trái nhân nhau ($a_1 a_2$) và khi $a = 1$ thì góc trên-phải cộng nhau ($b_1 + b_2$). Từ đó lập tức đọc ra hai đồng cấu tự nhiên: $\\varphi\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} = a$ (cho $G/H \\cong \\mathbb{R}^*$) và $\\psi\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} = b$ (cho $H \\cong (\\mathbb{R}, +)$)."
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh $G$ là nhóm không giao hoán",
      "content": [
        "Mọi $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\in G$ đều có $\\det(X) = a \\neq 0$, nên $G \\subseteq GL_2(\\mathbb{R})$.",
        "Hiển nhiên $I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in G$ nên $G \\neq \\varnothing$.",
        "Với $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}, Y = \\begin{pmatrix} c & d \\\\ 0 & 1 \\end{pmatrix} \\in G$, ta có $Y^{-1} = \\begin{pmatrix} c^{-1} & -c^{-1}d \\\\ 0 & 1 \\end{pmatrix}$.",
        "Suy ra $XY^{-1} = \\begin{pmatrix} ac^{-1} & b - ac^{-1}d \\\\ 0 & 1 \\end{pmatrix} \\in G$ vì $ac^{-1} \\neq 0$. Vậy $G \\le GL_2(\\mathbb{R})$ nên $G$ là một nhóm.",
        "Lấy $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}, B = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\in G$: ta có $AB = \\begin{pmatrix} 2 & 2 \\\\ 0 & 1 \\end{pmatrix} \\neq \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix} = BA$, nên $G$ không giao hoán."
      ]
    },
    {
      "label": "Bước 2: Chứng minh $H \\trianglelefteq G$ và $G/H \\cong \\mathbb{R}^*$",
      "content": [
        "Xét ánh xạ $\\varphi: G \\to (\\mathbb{R}^*, \\cdot)$ xác định bởi $\\varphi\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} = a$.",
        "Với mọi $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}, Y = \\begin{pmatrix} c & d \\\\ 0 & 1 \\end{pmatrix} \\in G$, ta có $XY = \\begin{pmatrix} ac & ad + b \\\\ 0 & 1 \\end{pmatrix}$.",
        "Do đó $\\varphi(XY) = ac = \\varphi(X)\\varphi(Y)$, suy ra $\\varphi$ là một đồng cấu nhóm.",
        "Toàn ánh: với mọi $a \\in \\mathbb{R}^*$, chọn $X = \\begin{pmatrix} a & 0 \\\\ 0 & 1 \\end{pmatrix} \\in G$ thì $\\varphi(X) = a$.",
        "Hạt nhân: $\\operatorname{Ker}(\\varphi) = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\in G \\mid a = 1\\right\\} = H$.",
        "Vì hạt nhân của đồng cấu nhóm luôn chuẩn tắc nên $H \\trianglelefteq G$, và theo Định lí đẳng cấu thứ nhất, $G/H \\cong \\mathbb{R}^*$."
      ]
    },
    {
      "label": "Bước 3: Chứng minh $H \\cong (\\mathbb{R}, +)$",
      "content": [
        "Xét ánh xạ $\\psi: H \\to (\\mathbb{R}, +)$ xác định bởi $\\psi\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} = b$.",
        "Với hai phần tử thuộc $H$: $\\begin{pmatrix} 1 & b_1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & b_2 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & b_1 + b_2 \\\\ 0 & 1 \\end{pmatrix}$, nên $\\psi(XY) = b_1 + b_2 = \\psi(X) + \\psi(Y)$.",
        "Hiển nhiên $\\psi$ là song ánh (nghịch đảo $b \\mapsto \\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix}$). Vậy $H \\cong (\\mathbb{R}, +)$."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.0,
      "criteria": "Chứng minh $G \\le GL_2(\\mathbb{R})$ (0,6đ) và chỉ ra phản ví dụ không giao hoán (0,4đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 1.0,
      "criteria": "Chứng minh $H \\trianglelefteq G$ (0,5đ) và dựng đẳng cấu $\\psi: H \\to (\\mathbb{R}, +)$ (0,5đ)."
    },
    {
      "part": "Ý (c)",
      "pts": 1.0,
      "criteria": "Dựng toàn cấu $\\varphi\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} = a$, tính $\\operatorname{Ker}\\varphi = H$ và kết luận $G/H \\cong \\mathbb{R}^*$."
    }
  ],
  "commonMistakes": "Quên kiểm tra điều kiện $\\det(X) = a \\neq 0$ để khẳng định $G \\subseteq GL_2(\\mathbb{R})$, hoặc dùng cách nhân trực tiếp $X H X^{-1}$ dài dòng thay vì dùng $\\operatorname{Ker}(\\varphi) = H$ một công đôi việc."
},
{
  "id": "ex-algo-21",
  "chapter": 5,
  "difficulty": "clc",
  "proofKind": "quy-trinh",
  "source": "Đề cuối kì K73A ca 1 (Câu 3), K73A ca 2 (Câu 3b), K73K & K75E hè",
  "title": "Vành $\\mathbb{Z}[\\sqrt{10}]$ không Euclid & Chứng minh $6$ và $2 - 2i\\sqrt{5}$ không có UCLN trong $\\mathbb{Z}[i\\sqrt{5}]$",
  "statement": "(a) Trong vành $\\mathbb{Z}[\\sqrt{10}] = \\{a + b\\sqrt{10} \\mid a, b \\in \\mathbb{Z}\\}$, chứng minh $2$ là phần tử bất khả quy và suy ra $\\mathbb{Z}[\\sqrt{10}]$ không phải là vành Euclid. (b) Chứng minh hai phần tử $6$ và $2 - 2i\\sqrt{5}$ không có ước chung lớn nhất trong miền nguyên $\\mathbb{Z}[i\\sqrt{5}]$.",
  "thinkingNote": [
    "Ở ý (a), chuẩn $N(a + b\\sqrt{10}) = |a^2 - 10b^2|$ thỏa mãn $N(x) \\equiv a^2 \\pmod{5} \\in \\{0, 1, 4\\}$, do đó KHÔNG tồn tại phần tử nào có chuẩn bằng $2$ hoặc $3$ (vì $\\pm 2 \\not\\equiv a^2 \\pmod 5$)! Từ đó $2$ bất khả quy, nhưng $2 \\mid (\\sqrt{10})^2$ mà $2 \\nmid \\sqrt{10}$ nên $2$ không nguyên tố $\\Rightarrow$ không UFD $\\Rightarrow$ không ED.",
    "Ở ý (b), nếu $d = \\gcd(6, 2 - 2i\\sqrt{5})$ tồn tại thì chuẩn $N(d)$ phải vừa chia hết cho chuẩn của hai ước chung $2$ ($N=4$) và $1 - i\\sqrt{5}$ ($N=6$) $\\Rightarrow 12 \\mid N(d)$, vừa là ước của $N(6) = 36$ và $N(2 - 2i\\sqrt{5}) = 24 \\Rightarrow N(d) \\mid 12$. Suy ra $N(d) = 12$, tức $a^2 + 5b^2 = 12$, phương trình vô nghiệm nguyên!"
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh $2$ bất khả quy trong $\\mathbb{Z}[\\sqrt{10}]$",
      "content": [
        "Xét chuẩn nhân tính $N(a + b\\sqrt{10}) = |a^2 - 10b^2| \\in \\mathbb{N}$ trên miền nguyên $\\mathbb{Z}[\\sqrt{10}]$; $u$ khả nghịch $\\Leftrightarrow N(u) = 1$.",
        "Ta có $N(2) = 4 > 1$ nên $2$ khác $0$ và không khả nghịch.",
        "Giả sử $2 = xy$ với $x, y \\in \\mathbb{Z}[\\sqrt{10}]$ đều không khả nghịch. Khi đó $N(x)N(y) = 4$ và $N(x), N(y) > 1$, suy ra $N(x) = 2$.",
        "Viết $x = a + b\\sqrt{10}$ ($a, b \\in \\mathbb{Z}$), ta có $a^2 - 10b^2 = \\pm 2 \\Rightarrow a^2 \\equiv \\pm 2 \\pmod{5}$.",
        "Vô lí vì số chính phương chia cho $5$ chỉ có thể dư $0, 1$ hoặc $4$. Vậy $2$ là phần tử bất khả quy trong $\\mathbb{Z}[\\sqrt{10}]$."
      ]
    },
    {
      "label": "Bước 2: Suy ra $\\mathbb{Z}[\\sqrt{10}]$ không phải vành Euclid",
      "content": [
        "Ta có $2 \\cdot 5 = 10 = \\sqrt{10} \\cdot \\sqrt{10}$, nên $2 \\mid \\sqrt{10} \\cdot \\sqrt{10}$.",
        "Tuy nhiên $2 \\nmid \\sqrt{10}$ trong $\\mathbb{Z}[\\sqrt{10}]$ (vì nếu $\\sqrt{10} = 2(a + b\\sqrt{10})$ thì $2b = 1$, vô lí với $b \\in \\mathbb{Z}$).",
        "Do đó $2$ là phần tử bất khả quy nhưng KHÔNG nguyên tố trong $\\mathbb{Z}[\\sqrt{10}]$.",
        "Trong mọi vành Euclid (cũng là PID và UFD), mọi phần tử bất khả quy đều phải nguyên tố. Suy ra $\\mathbb{Z}[\\sqrt{10}]$ không phải vành Euclid."
      ]
    },
    {
      "label": "Bước 3: Chứng minh $6$ và $2 - 2i\\sqrt{5}$ không có UCLN trong $\\mathbb{Z}[i\\sqrt{5}]$",
      "content": [
        "Xét chuẩn $N(a + bi\\sqrt{5}) = a^2 + 5b^2$. Ta có $N(6) = 36$ và $N(2 - 2i\\sqrt{5}) = 4 + 20 = 24$.",
        "Giả sử tồn tại $d = \\gcd(6, 2 - 2i\\sqrt{5})$ trong $\\mathbb{Z}[i\\sqrt{5}]$.",
        "Vì $d \\mid 6$ và $d \\mid (2 - 2i\\sqrt{5})$ nên $N(d) \\mid 36$ và $N(d) \\mid 24$, suy ra $N(d) \\mid \\gcd(36, 24) = 12$.",
        "Mặt khác, $6 = 2 \\cdot 3 = (1 + i\\sqrt{5})(1 - i\\sqrt{5})$ và $2 - 2i\\sqrt{5} = 2(1 - i\\sqrt{5})$, nên cả $2$ và $1 - i\\sqrt{5}$ đều là ước chung của $6$ và $2 - 2i\\sqrt{5}$.",
        "Theo định nghĩa UCLN, $2 \\mid d$ và $(1 - i\\sqrt{5}) \\mid d$, suy ra $N(2) = 4 \\mid N(d)$ và $N(1 - i\\sqrt{5}) = 6 \\mid N(d)$, dẫn tới $\\operatorname{lcm}(4, 6) = 12 \\mid N(d)$.",
        "Kết hợp $N(d) \\mid 12$ và $12 \\mid N(d)$, ta bắt buộc có $N(d) = 12$.",
        "Đặt $d = a + bi\\sqrt{5}$ ($a, b \\in \\mathbb{Z}$), ta được $a^2 + 5b^2 = 12$. Thử $b = 0 \\Rightarrow a^2 = 12$ (loại); $|b| = 1 \\Rightarrow a^2 = 7$ (loại); $|b| \\ge 2 \\Rightarrow 5b^2 \\ge 20 > 12$ (loại).",
        "Mâu thuẫn! Vậy $6$ và $2 - 2i\\sqrt{5}$ không có ước chung lớn nhất trong $\\mathbb{Z}[i\\sqrt{5}]$."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.5,
      "criteria": "Chứng minh $a^2 \\equiv \\pm 2 \\pmod 5$ vô nghiệm suy ra $2$ bất khả quy (0,75đ); chỉ ra $2$ không nguyên tố suy ra không Euclid (0,75đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 1.5,
      "criteria": "Kẹp $N(d) \\mid 12$ và $12 \\mid N(d) \\Rightarrow N(d) = 12$ (1,0đ); chứng minh $a^2 + 5b^2 = 12$ vô nghiệm nguyên (0,5đ)."
    }
  ],
  "commonMistakes": "Ở ý (a), quên xét dấu trừ trong $|a^2 - 10b^2| = 2$ (phải xét cả $a^2 - 10b^2 = 2$ và $a^2 - 10b^2 = -2$). Ở ý (b), quên dùng tính chất định nghĩa UCLN ($c \\mid a, c \\mid b \\Rightarrow c \\mid d$) để suy ra $4 \\mid N(d)$ và $6 \\mid N(d)$."
},
{
  "id": "ex-algo-22",
  "chapter": 6,
  "difficulty": "clc",
  "proofKind": "quy-trinh",
  "source": "Đề cuối kì K72 Đề 3 (Câu 3)",
  "title": "Đa thức $p(x) = x^3 + 4x + 2$ bất khả quy trên $\\mathbb{Q}$ và chứng minh $\\mathbb{Q}[u]$ là trường",
  "statement": "Trong vành đa thức $\\mathbb{Q}[x]$, cho đa thức $p(x) = x^3 + 4x + 2$. Gọi $u \\in \\mathbb{C}$ là một nghiệm phức của $p(x)$ và đặt $\\mathbb{Q}[u] = \\{f(u) \\mid f(x) \\in \\mathbb{Q}[x]\\}$. Chứng minh rằng: (a) $p(x)$ bất khả quy trên $\\mathbb{Q}$; (b) $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$; (c) Tồn tại toàn cấu vành $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}[u]$ có $\\operatorname{Ker}(\\varphi) = (p(x))$; (d) $\\mathbb{Q}[u]$ là một trường.",
  "thinkingNote": [
    "Đây là bài mẫu mực kết nối Chương III + Chương V + Chương VI: dùng Eisenstein ($p = 2$) chứng minh $p(x)$ bất khả quy trong $\\mathbb{Q}[x]$ $\\Rightarrow$ vì $\\mathbb{Q}[x]$ là PID nên $(p(x))$ là ideal cực đại $\\Rightarrow$ thương $\\mathbb{Q}[x]/(p(x))$ là trường $\\Rightarrow$ qua toàn cấu tính giá trị $\\varphi(f) = f(u)$ ta suy ngay ra $\\mathbb{Q}[u]$ là trường mà KHÔNG cần tính tay nghịch đảo của $a + bu + cu^2$!"
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh $p(x) = x^3 + 4x + 2$ bất khả quy trên $\\mathbb{Q}$",
      "content": [
        "Áp dụng tiêu chuẩn Eisenstein với số nguyên tố $q = 2$ cho $p(x) = x^3 + 0x^2 + 4x + 2 \\in \\mathbb{Z}[x]$:",
        "• Hệ số bậc cao nhất $a_3 = 1$ không chia hết cho $2$.",
        "• Các hệ số còn lại $a_2 = 0, a_1 = 4, a_0 = 2$ đều chia hết cho $2$.",
        "• Hệ số tự do $a_0 = 2$ không chia hết cho $2^2 = 4$.",
        "Vậy $p(x)$ bất khả quy trong $\\mathbb{Q}[x]$."
      ]
    },
    {
      "label": "Bước 2: Chứng minh $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$",
      "content": [
        "Rõ ràng $0 = 0(u) \\in \\mathbb{Q}[u]$ và $1 = 1(u) \\in \\mathbb{Q}[u]$, nên $\\mathbb{Q}[u] \\neq \\varnothing$.",
        "Lấy bất kỳ $f(u), g(u) \\in \\mathbb{Q}[u]$ với $f, g \\in \\mathbb{Q}[x]$.",
        "Ta có $f(u) - g(u) = (f - g)(u) \\in \\mathbb{Q}[u]$ và $f(u)g(u) = (fg)(u) \\in \\mathbb{Q}[u]$ (vì $f - g, fg \\in \\mathbb{Q}[x]$).",
        "Vậy $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$."
      ]
    },
    {
      "label": "Bước 3: Dựng toàn cấu $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}[u]$ và xác định $\\operatorname{Ker}(\\varphi) = (p(x))$",
      "content": [
        "Xét ánh xạ tính giá trị $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}[u]$ cho bởi $\\varphi(f(x)) = f(u)$.",
        "Với mọi $f, g \\in \\mathbb{Q}[x]$: $\\varphi(f+g) = (f+g)(u) = f(u)+g(u) = \\varphi(f)+\\varphi(g)$ và $\\varphi(fg) = f(u)g(u) = \\varphi(f)\\varphi(g)$, $\\varphi(1) = 1$, nên $\\varphi$ là đồng cấu vành.",
        "Theo định nghĩa $\\mathbb{Q}[u] = \\{f(u) \\mid f \\in \\mathbb{Q}[x]\\}$, $\\varphi$ hiển nhiên toàn ánh, tức là toàn cấu vành.",
        "Tìm hạt nhân: vì $p(u) = 0$ nên $(p(x)) \\subseteq \\operatorname{Ker}(\\varphi)$.",
        "Ngược lại, lấy $f(x) \\in \\operatorname{Ker}(\\varphi)$ (tức $f(u) = 0$). Chia $f(x)$ cho $p(x)$ trong $\\mathbb{Q}[x]$: $f(x) = p(x)q(x) + r(x)$ với $r(x) = 0$ hoặc $\\deg r < 3$.",
        "Nếu $r(x) \\neq 0$, vì $p(x)$ bất khả quy trên $\\mathbb{Q}$ và $\\deg r < \\deg p$ nên $\\gcd(p(x), r(x)) = 1$.",
        "Theo đẳng thức Bézout trong PID $\\mathbb{Q}[x]$, tồn tại $s, t \\in \\mathbb{Q}[x]$ sao cho $s(x)p(x) + t(x)r(x) = 1$. Thay $x = u$ và dùng $p(u) = r(u) = 0$ được $0 = 1$, vô lí!",
        "Do đó $r(x) = 0$, tức $f(x) \\in (p(x))$. Vậy $\\operatorname{Ker}(\\varphi) = (p(x))$."
      ]
    },
    {
      "label": "Bước 4: Kết luận $\\mathbb{Q}[u]$ là trường",
      "content": [
        "Theo Định lí đẳng cấu vành thứ nhất, $\\mathbb{Q}[x]/(p(x)) \\cong \\mathbb{Q}[u]$.",
        "Vì $\\mathbb{Q}[x]$ là vành chính (PID) và $p(x)$ bất khả quy trong $\\mathbb{Q}[x]$, nên $(p(x))$ là ideal cực đại của $\\mathbb{Q}[x]$.",
        "Do đó vành thương $\\mathbb{Q}[x]/(p(x))$ là một trường, kéo theo $\\mathbb{Q}[u]$ là một trường."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.5,
      "criteria": "Áp dụng đúng tiêu chuẩn Eisenstein với $q=2$ suy ra $p(x)$ bất khả quy trên $\\mathbb{Q}$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.5,
      "criteria": "Kiểm tra tiêu chuẩn vành con cho $\\mathbb{Q}[u] \\subseteq \\mathbb{C}$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.5,
      "criteria": "Chứng minh $\\varphi(f)=f(u)$ là toàn cấu vành và $\\operatorname{Ker}\\varphi = (p(x))$."
    },
    {
      "part": "Ý (d)",
      "pts": 0.5,
      "criteria": "Dùng $\\mathbb{Q}[x]$ là PID và $p(x)$ bất khả quy suy ra $(p(x))$ cực đại $\\Rightarrow \\mathbb{Q}[u] \\cong \\mathbb{Q}[x]/(p(x))$ là trường."
    }
  ],
  "commonMistakes": "Nhảy cóc kết luận $\\operatorname{Ker}\\varphi = (p(x))$ mà không chứng minh (cần dùng phép chia Euclid + tính bất khả quy hoặc dùng $\\mathbb{Q}[x]$ PID và $(p(x))$ cực đại, $\\operatorname{Ker}\\varphi \\neq \\mathbb{Q}[x]$)."
},
{
  "id": "ex-th-19",
  "chapter": 5,
  "difficulty": "clc",
  "proofKind": "ly-thuyet",
  "source": "Nâng cao CLC Chương V (PID & Miền nguyên Z[i\\sqrt{6}])",
  "title": "Tương đương bất khả quy $\\Leftrightarrow$ nguyên tố $\\Leftrightarrow$ cực đại trong PID và bác bỏ UFD/PID/ED của $\\mathbb{Z}[i\\sqrt{6}]$",
  "statement": "(a) Chứng minh trong một miền nguyên chính (PID) $A$, với mọi phần tử $p \\neq 0$ không khả nghịch, ba điều kiện sau tương đương: (i) $p$ bất khả quy; (ii) $p$ nguyên tố; (iii) $(p)$ là ideal cực đại của $A$. (b) Xét miền nguyên $\\mathbb{Z}[i\\sqrt{6}] = \\{a + bi\\sqrt{6} \\mid a, b \\in \\mathbb{Z}\\}$ với chuẩn $N(a + bi\\sqrt{6}) = a^2 + 6b^2$: chứng minh $2$ bất khả quy nhưng không nguyên tố trong $\\mathbb{Z}[i\\sqrt{6}]$. (c) Suy ra $\\mathbb{Z}[i\\sqrt{6}]$ không phải UFD, không phải PID và không phải vành Euclid; hỏi ideal $(2)$ có phải ideal nguyên tố của $\\mathbb{Z}[i\\sqrt{6}]$ không?",
  "thinkingNote": [
    "Ở ý (a), vòng tròn $(i) \\Rightarrow (iii) \\Rightarrow (ii) \\Rightarrow (i)$ ngắn gọn nhất: chỉ cần dùng giả thiết PID ở đúng bước đầu $(i) \\Rightarrow (iii)$ (mọi ideal chứa $(p)$ đều có dạng $(d)$).",
    "Ở ý (b), chuẩn $N(2) = 4$ buộc mọi ước không tầm thường của $2$ phải có chuẩn bằng $2$, nhưng $a^2 + 6b^2 = 2$ vô nghiệm nguyên lập tức. Để bác bỏ tính nguyên tố của $2$, khai thác đẳng thức $6 = 2 \\cdot 3 = (-i\\sqrt{6})(i\\sqrt{6})$."
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh vòng tròn tương đương trong PID",
      "content": [
        "• $(i) \\Rightarrow (iii)$: Giả sử $p$ bất khả quy và $I$ là ideal của $A$ thỏa $(p) \\subseteq I \\subseteq A$.",
        "Vì $A$ là PID nên tồn tại $d \\in A$ sao cho $I = (d)$. Do $p \\in (d)$ nên $p = dq$ với $q \\in A$.",
        "Vì $p$ bất khả quy, hoặc $d$ khả nghịch (suy ra $I = (d) = A$), hoặc $q$ khả nghịch (suy ra $d$ liên kết với $p$, nên $I = (d) = (p)$). Vậy $(p)$ là ideal cực đại.",
        "• $(iii) \\Rightarrow (ii)$: Vì $(p)$ là ideal cực đại nên $(p)$ là ideal nguyên tố; theo định nghĩa suy ra $p$ là phần tử nguyên tố.",
        "• $(ii) \\Rightarrow (i)$: Giả sử $p$ nguyên tố và $p = ab$ ($a, b \\in A$). Khi đó $p \\mid a$ hoặc $p \\mid b$.",
        "Không mất tính tổng quát giả sử $p \\mid a$, viết $a = pc$: ta có $p = pcb \\Rightarrow p(1 - cb) = 0 \\Rightarrow cb = 1$ (do $A$ là miền nguyên và $p \\neq 0$), tức $b$ khả nghịch. Vậy $p$ bất khả quy."
      ]
    },
    {
      "label": "Bước 2: Chứng minh $2$ bất khả quy nhưng không nguyên tố trong $\\mathbb{Z}[i\\sqrt{6}]$",
      "content": [
        "Chuẩn $N(a + bi\\sqrt{6}) = a^2 + 6b^2 \\in \\mathbb{N}$ có tính nhân tính $N(xy) = N(x)N(y)$, và $u$ khả nghịch $\\Leftrightarrow N(u) = 1 \\Leftrightarrow u = \\pm 1$.",
        "Ta có $N(2) = 4 > 1$. Giả sử $2 = xy$ với $x, y \\in \\mathbb{Z}[i\\sqrt{6}]$ không khả nghịch; khi đó $N(x)N(y) = 4$ và $N(x), N(y) > 1 \\Rightarrow N(x) = 2$.",
        "Viết $x = a + bi\\sqrt{6}$ ($a, b \\in \\mathbb{Z}$), ta được $a^2 + 6b^2 = 2$. Nếu $b = 0$ thì $a^2 = 2$ (vô nghiệm nguyên); nếu $|b| \\ge 1$ thì $6b^2 \\ge 6 > 2$ (loại).",
        "Vậy $2$ là phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{6}]$.",
        "Mặt khác, ta có $2 \\cdot 3 = 6 = (-i\\sqrt{6})(i\\sqrt{6})$, nên $2 \\mid (-i\\sqrt{6})(i\\sqrt{6})$.",
        "Tuy nhiên $2 \\nmid i\\sqrt{6}$ trong $\\mathbb{Z}[i\\sqrt{6}]$ (vì $\\dfrac{i\\sqrt{6}}{2} = \\dfrac{1}{2}i\\sqrt{6} \\notin \\mathbb{Z}[i\\sqrt{6}]$). Suy ra $2$ KHÔNG phải phần tử nguyên tố."
      ]
    },
    {
      "label": "Bước 3: Kết luận về phân cấp vành và ideal $(2)$",
      "content": [
        "Trong mọi vành Gauss (UFD), mọi phần tử bất khả quy đều phải nguyên tố. Do $2$ bất khả quy nhưng không nguyên tố nên $\\mathbb{Z}[i\\sqrt{6}]$ không phải UFD.",
        "Theo chuỗi bao hàm $\\text{ED} \\subset \\text{PID} \\subset \\text{UFD}$, suy ra $\\mathbb{Z}[i\\sqrt{6}]$ cũng không phải PID và không phải vành Euclid.",
        "Ideal $(2)$ KHÔNG phải ideal nguyên tố của $\\mathbb{Z}[i\\sqrt{6}]$, vì $(-i\\sqrt{6})(i\\sqrt{6}) = 6 \\in (2)$ nhưng $-i\\sqrt{6} \\notin (2)$ và $i\\sqrt{6} \\notin (2)$."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.0,
      "criteria": "Chứng minh đầy đủ vòng tròn $(i) \\Rightarrow (iii) \\Rightarrow (ii) \\Rightarrow (i)$."
    },
    {
      "part": "Ý (b)",
      "pts": 1.2,
      "criteria": "Chứng minh $a^2 + 6b^2 = 2$ vô nghiệm ($2$ bất khả quy) và chỉ ra $2 \\mid (-i\\sqrt{6})(i\\sqrt{6})$ nhưng $2 \\nmid \\pm i\\sqrt{6}$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.8,
      "criteria": "Kết luận không UFD/PID/ED và giải thích $(2)$ không là ideal nguyên tố."
    }
  ],
  "commonMistakes": "Quên điều kiện miền nguyên ($p \\neq 0$ để giản ước $p(1 - cb) = 0 \\Rightarrow cb = 1$) ở chiều $(ii) \\Rightarrow (i)$, hoặc viết nhầm $(i\\sqrt{6})^2 = 6$ thay vì $-6$."
},
{
  "id": "ex-th-20",
  "chapter": 6,
  "difficulty": "clc",
  "proofKind": "ly-thuyet",
  "source": "Nâng cao CLC Chương VI (Bổ đề Gauss & Đồng nhất hệ số trên Z[x])",
  "title": "Chứng minh Bổ đề Gauss, tương đương bất khả quy trên $\\mathbb{Z}[x]$ vs $\\mathbb{Q}[x]$ và bất khả quy của $x^4 - 10x^2 + 1$",
  "statement": "(a) (Bổ đề Gauss) Cho $f(x), g(x) \\in \\mathbb{Z}[x]$ là hai đa thức nguyên bản (ước chung lớn nhất của tất cả các hệ số bằng $1$). Chứng minh tích $f(x)g(x)$ cũng là đa thức nguyên bản. (b) Chứng minh một đa thức nguyên bản $f(x) \\in \\mathbb{Z}[x]$ ($\\deg f \\ge 1$) bất khả quy trên $\\mathbb{Q}[x]$ khi và chỉ khi $f(x)$ bất khả quy trên $\\mathbb{Z}[x]$. (c) Áp dụng ý (b), chứng minh đa thức $h(x) = x^4 - 10x^2 + 1$ bất khả quy trên $\\mathbb{Q}[x]$.",
  "thinkingNote": [
    "Ở ý (a), dùng phản chứng chọn số nguyên tố $p$ chia hết mọi hệ số của $f(x)g(x)$, rồi chọn chỉ số nhỏ nhất $i$ sao cho $p \\nmid a_i$ và chỉ số nhỏ nhất $j$ sao cho $p \\nmid b_j$ để xét hệ số bậc $i + j$ của tích $fg$.",
    "Ở ý (c), $h(x) = x^4 - 10x^2 + 1$ không dùng được tiêu chuẩn Eisenstein trực tiếp hay đổi biến đơn giản, nhưng nhờ ý (b) ta chỉ cần bác bỏ phân tích trên $\\mathbb{Z}[x]$ bằng đồng nhất hệ số rất ngắn gọn!"
  ],
  "solutionSteps": [
    {
      "label": "Bước 1: Chứng minh Bổ đề Gauss",
      "content": [
        "Viết $f(x) = \\sum_{k=0}^m a_k x^k$ và $g(x) = \\sum_{l=0}^n b_l x^l$ trong $\\mathbb{Z}[x]$. Giả sử phản chứng $f(x)g(x)$ không nguyên bản.",
        "Khi đó tồn tại một số nguyên tố $p$ chia hết tất cả các hệ số của $f(x)g(x)$.",
        "Vì $f$ và $g$ đều nguyên bản nên tồn tại chỉ số nhỏ nhất $i$ sao cho $p \\nmid a_i$, và chỉ số nhỏ nhất $j$ sao cho $p \\nmid b_j$.",
        "Xét hệ số $c_{i+j}$ của $x^{i+j}$ trong tích $f(x)g(x)$: $c_{i+j} = a_i b_j + \\sum_{u < i} a_u b_{i+j-u} + \\sum_{v < j} a_{i+j-v} b_v$.",
        "Theo cách chọn cực tiểu của $i, j$, mọi số hạng trong hai tổng đều chia hết cho $p$, và theo giả thiết $p \\mid c_{i+j}$, suy ra $p \\mid a_i b_j$.",
        "Vì $p$ nguyên tố nên $p \\mid a_i$ hoặc $p \\mid b_j$, mâu thuẫn! Vậy $f(x)g(x)$ nguyên bản."
      ]
    },
    {
      "label": "Bước 2: Chứng minh $f$ nguyên bản bất khả quy trên $\\mathbb{Q}[x] \\Leftrightarrow$ bất khả quy trên $\\mathbb{Z}[x]$",
      "content": [
        "Chiều $(\\Rightarrow)$: giả sử $f$ bất khả quy trên $\\mathbb{Q}[x]$ và $f = gh$ trong $\\mathbb{Z}[x]$. Khi đó $\\deg g = 0$ hoặc $\\deg h = 0$ (vì $f$ bất khả quy trên $\\mathbb{Q}[x]$).",
        "Nếu $\\deg g = 0$ thì $g = c \\in \\mathbb{Z}$ là ước chung mọi hệ số của $f$; do $f$ nguyên bản nên $c = \\pm 1$ khả nghịch trong $\\mathbb{Z}[x]$. Vậy $f$ bất khả quy trên $\\mathbb{Z}[x]$.",
        "Chiều $(\\Leftarrow)$: giả sử phản chứng $f$ khả quy trên $\\mathbb{Q}[x]$, tức $f = G(x)H(x)$ với $G, H \\in \\mathbb{Q}[x]$ có $\\deg G, \\deg H \\ge 1$.",
        "Quy đồng mẫu và đặt thừa số chung của các tử số, ta viết được $G(x) = \\dfrac{r_1}{s_1} g(x)$ và $H(x) = \\dfrac{r_2}{s_2} h(x)$ với $g, h \\in \\mathbb{Z}[x]$ nguyên bản và $r_1, r_2, s_1, s_2 \\in \\mathbb{Z}^+$.",
        "Suy ra $s_1 s_2 f(x) = r_1 r_2 g(x) h(x)$. Vì $f$ và $gh$ (theo Bổ đề Gauss) đều nguyên bản nên nội dung hai vế bằng nhau: $s_1 s_2 = r_1 r_2$.",
        "Giản ước ta được $f(x) = \\pm g(x)h(x)$ trong $\\mathbb{Z}[x]$ với $\\deg g, \\deg h \\ge 1$, mâu thuẫn với giả thiết $f$ bất khả quy trên $\\mathbb{Z}[x]$!"
      ]
    },
    {
      "label": "Bước 3: Áp dụng chứng minh $h(x) = x^4 - 10x^2 + 1$ bất khả quy trên $\\mathbb{Q}[x]$",
      "content": [
        "Rõ ràng $h(x) = x^4 - 10x^2 + 1 \\in \\mathbb{Z}[x]$ là đa thức nguyên bản (hệ số bậc cao nhất bằng $1$). Theo ý (b), chỉ cần chứng minh $h(x)$ bất khả quy trên $\\mathbb{Z}[x]$.",
        "• Không có nhân tử bậc $1$: mọi nghiệm hữu tỉ (cũng là nghiệm nguyên) của $h(x)$ phải là ước của $1$, tức $\\pm 1$. Thử $h(1) = h(-1) = -8 \\neq 0$, nên $h(x)$ không có nhân tử bậc $1$ trong $\\mathbb{Z}[x]$.",
        "• Không có nhân tử bậc $2$: giả sử $x^4 - 10x^2 + 1 = (x^2 + ax + b)(x^2 + cx + d)$ với $a, b, c, d \\in \\mathbb{Z}$.",
        "Đồng nhất hệ số: $a + c = 0 \\Rightarrow c = -a$; $bd = 1 \\Rightarrow b = d = 1$ hoặc $b = d = -1$; hệ số $x^2$: $b + d - a^2 = -10 \\Rightarrow a^2 = 2b + 10$.",
        "Thử $b = 1 \\Rightarrow a^2 = 12$ (vô nghiệm nguyên); thử $b = -1 \\Rightarrow a^2 = 8$ (vô nghiệm nguyên).",
        "Vậy $h(x)$ bất khả quy trên $\\mathbb{Z}[x]$, kéo theo $h(x)$ bất khả quy trên $\\mathbb{Q}[x]$."
      ]
    }
  ],
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.7,
      "criteria": "Phản chứng chọn số nguyên tố $p$ và cặp chỉ số nhỏ nhất $(i, j)$ để suy ra $p \\mid a_i b_j$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.7,
      "criteria": "Chứng minh cả 2 chiều; dùng Bổ đề Gauss rút gọn $s_1 s_2 f = r_1 r_2 gh$ về phân tích trong $\\mathbb{Z}[x]$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.6,
      "criteria": "Bác bỏ nhân tử bậc 1 ($\\pm 1$) và bác bỏ nhân tử bậc 2 ($a^2 = 12$ hoặc $a^2 = 8$ vô nghiệm nguyên)."
    }
  ],
  "commonMistakes": "Quên giả thiết đa thức nguyên bản ở chiều $(\\Rightarrow)$ của ý (b) (ví dụ $2x + 2$ bất khả quy trên $\\mathbb{Q}[x]$ nhưng khả quy thành $2(x+1)$ trên $\\mathbb{Z}[x]$!)."
}
];
})();

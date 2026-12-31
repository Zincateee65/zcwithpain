/* ==========================================================================
   MATH211A — Kho Câu hỏi Thi chuẩn Ma trận ĐHSP (K72–K74)
   39 câu thi lớn nhiều ý liên hoàn (3–4 ý/câu) & giàu tính liên chương,
   chia đúng 4 slot chuẩn đề cuối kì 120 phút (2,0 + 3,0 + 3,0 + 2,0 = 10,0đ).
   ========================================================================== */
(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.examBank = [
  {
    "id": "eb-s1-01",
    "slot": 1,
    "points": 2.0,
    "chapter": 1,
    "chapters": [
      1,
      2
    ],
    "source": "Chuẩn K72–K74 (Liên chương Ch. I + II)",
    "title": "Quan hệ tương đương trên $\\mathbb{R}^2$, tập thương hình học và phép toán cảm sinh",
    "statement": "Trên tập $X = \\mathbb{R}^2$ xét quan hệ $\\sim$ xác định bởi: $(x_1, y_1) \\sim (x_2, y_2) \\Leftrightarrow x_1 - y_1 = x_2 - y_2$. (a) Chứng minh $\\sim$ là một quan hệ tương đương trên $\\mathbb{R}^2$; (b) Mô tả hình học lớp tương đương của điểm $(x_0, y_0)$ và tìm một song ánh từ tập thương $\\mathbb{R}^2/{\\sim}$ lên $\\mathbb{R}$; (c) Kiểm tra phép cộng $\\overline{(x_1, y_1)} + \\overline{(x_2, y_2)} := \\overline{(x_1 + x_2, y_1 + y_2)}$ trên $\\mathbb{R}^2/{\\sim}$ có xác định tốt không và chỉ ra nhóm thương $(\\mathbb{R}^2/{\\sim}, +)$ đẳng cấu với $(\\mathbb{R}, +)$.",
    "solutionHint": "(a) Xét ánh xạ $f: \\mathbb{R}^2 \\to \\mathbb{R}$ cho bởi $f(x, y) = x - y$; khi đó $(x_1, y_1) \\sim (x_2, y_2) \\Leftrightarrow f(x_1, y_1) = f(x_2, y_2)$.\n• Phản xạ: $x - y = x - y \\Rightarrow (x, y) \\sim (x, y)$.\n• Đối xứng: $x_1 - y_1 = x_2 - y_2 \\Rightarrow x_2 - y_2 = x_1 - y_1$.\n• Bắc cầu: $x_1 - y_1 = x_2 - y_2$ và $x_2 - y_2 = x_3 - y_3 \\Rightarrow x_1 - y_1 = x_3 - y_3$.\nVậy $\\sim$ là quan hệ tương đương trên $\\mathbb{R}^2$.\n(b) Lớp tương đương $\\overline{(x_0, y_0)} = \\{(x, y) \\in \\mathbb{R}^2 \\mid x - y = x_0 - y_0\\}$ là đường thẳng $y = x - (x_0 - y_0)$ song song với đường phân giác $y = x$.\nÁnh xạ $\\bar{f}: \\mathbb{R}^2/{\\sim} \\to \\mathbb{R}$ đặt $\\bar{f}(\\overline{(x, y)}) = x - y$ là ánh xạ xác định tốt, đơn ánh (vì $x_1 - y_1 = x_2 - y_2 \\Rightarrow \\overline{(x_1, y_1)} = \\overline{(x_2, y_2)}$) và toàn ánh (vì với mọi $t \\in \\mathbb{R}$, $\\bar{f}(\\overline{(t, 0)}) = t$).\n(c) Nếu $(x_1, y_1) \\sim (x'_1, y'_1)$ và $(x_2, y_2) \\sim (x'_2, y'_2)$ thì $(x_1 + x_2) - (y_1 + y_2) = (x_1 - y_1) + (x_2 - y_2) = (x'_1 - y'_1) + (x'_2 - y'_2) = (x'_1 + x'_2) - (y'_1 + y'_2)$, nên phép cộng xác định tốt.\nHơn nữa $\\bar{f}(\\overline{(x_1, y_1)} + \\overline{(x_2, y_2)}) = (x_1 + x_2) - (y_1 + y_2) = \\bar{f}(\\overline{(x_1, y_1)}) + \\bar{f}(\\overline{(x_2, y_2)})$, nên $\\bar{f}$ là đẳng cấu nhóm $(\\mathbb{R}^2/{\\sim}, +) \\cong (\\mathbb{R}, +)$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.5,
        "criteria": "Kiểm tra đủ 3 tính chất phản xạ, đối xứng, bắc cầu."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Mô tả đúng họ đường thẳng song song $y = x - c$ và chứng minh $\\bar{f}$ là song ánh."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Chứng minh phép cộng xác định tốt (không phụ thuộc đại diện) và $\\bar{f}$ là đẳng cấu nhóm."
      }
    ]
  },
  {
    "id": "eb-s1-02",
    "slot": 1,
    "points": 2.0,
    "chapter": 1,
    "chapters": [
      1,
      2
    ],
    "source": "Đề K72 Đề 4 & K74CLC (Liên chương Ch. I + II)",
    "title": "Quan hệ tương đương trên tập con $\\mathcal{P}(\\{1,\\dots,n\\})$ và phân tách chính tắc ánh xạ",
    "statement": "Kí hiệu $X = \\mathcal{P}(\\{1, 2, \\dots, n\\})$ là tập tất cả các tập con của $\\{1, 2, \\dots, n\\}$ ($n \\ge 1$). Trên $X$ xét quan hệ $\\sim$ cho bởi $A \\sim B \\Leftrightarrow |A| = |B|$. (a) Chứng minh $\\sim$ là quan hệ tương đương trên $X$ và xác định lực lượng tập thương $|X/{\\sim}|$; (b) Xét ánh xạ $f: X \\to \\mathbb{Z}$ cho bởi $f(A) = |A|$: viết rõ phân tách chính tắc $f = i \\circ \\bar{f} \\circ \\pi$ (chỉ rõ từng ánh xạ $\\pi, \\bar{f}, i$); (c) Xét phép toán hiệu đối xứng $A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$ trên $X$: kiểm tra $(X, \\triangle)$ có phải là nhóm Abel không (chỉ rõ phần tử trung hòa và phần tử nghịch đảo).",
    "solutionHint": "(a) Phản xạ: $|A| = |A|$; đối xứng: $|A| = |B| \\Rightarrow |B| = |A|$; bắc cầu: $|A|=|B|, |B|=|C| \\Rightarrow |A|=|C|$. Vậy $\\sim$ là quan hệ tương đương.\nVì lực lượng $|A|$ nhận đúng $n+1$ giá trị phân biệt $0, 1, 2, \\dots, n$, nên tập thương có $|X/{\\sim}| = n + 1$ lớp tương đương.\n(b) Ảnh $\\operatorname{Im}(f) = \\{0, 1, \\dots, n\\}$. Phân tách chính tắc $f = i \\circ \\bar{f} \\circ \\pi$ gồm:\n• Toàn ánh chính tắc $\\pi: X \\to X/{\\sim},\\; A \\mapsto \\overline{A}$.\n• Song ánh $\\bar{f}: X/{\\sim} \\to \\{0, 1, \\dots, n\\},\\; \\overline{A} \\mapsto |A|$.\n• Đơn ánh chính tắc (phép nhúng) $i: \\{0, 1, \\dots, n\\} \\hookrightarrow \\mathbb{Z},\\; k \\mapsto k$.\n(c) Với mọi $A, B, C \\in X$: phép toán $\\triangle$ giao hoán ($A \\triangle B = B \\triangle A$) và kết hợp ($(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$, gồm các phần tử thuộc đúng $1$ hoặc cả $3$ tập).\nPhần tử trung hòa là $\\varnothing$ vì $A \\triangle \\varnothing = A$.\nMỗi phần tử $A \\in X$ đều tự nghịch đảo vì $A \\triangle A = \\varnothing$, tức $A^{-1} = A$. Vậy $(X, \\triangle)$ là nhóm Abel cấp $2^n$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.5,
        "criteria": "Chứng minh $\\sim$ tương đương và kết luận $|X/{\\sim}| = n + 1$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Viết đúng cả 3 ánh xạ $\\pi, \\bar{f}, i$ và kiểm tra $i \\circ \\bar{f} \\circ \\pi = f$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Chứng minh $(X, \\triangle)$ là nhóm Abel, chỉ rõ đơn vị $\\varnothing$ và nghịch đảo $A^{-1} = A$."
      }
    ]
  },
  {
    "id": "eb-s1-03",
    "slot": 1,
    "points": 2.0,
    "chapter": 1,
    "chapters": [
      1,
      2
    ],
    "source": "Chuẩn K72–K74 (Phép toán hai ngôi & Nhóm khả nghịch)",
    "title": "Phép toán hai ngôi $a * b = a + b + ab$ trên $\\mathbb{R}$, vị nhóm và đẳng cấu với $(\\mathbb{R}^*, \\cdot)$",
    "statement": "Trên $\\mathbb{R}$ xét phép toán hai ngôi $*$ xác định bởi $a * b = a + b + ab$. (a) Chứng minh $(\\mathbb{R}, *)$ là một vị nhóm giao hoán (nêu rõ phần tử trung hòa $e$); (b) Tìm tập hợp $G$ tất cả các phần tử khả nghịch của vị nhóm $(\\mathbb{R}, *)$ và tính phần tử nghịch đảo $a^{-1}$ của mỗi $a \\in G$; (c) Chứng minh nhóm $(G, *)$ đẳng cấu với nhóm nhân $(\\mathbb{R}^*, \\cdot)$.",
    "solutionHint": "(a) Phép toán $*$ đóng kín trên $\\mathbb{R}$ và giao hoán vì $a + b + ab = b + a + ba$.\nTính kết hợp: $(a * b) * c = (a + b + ab) + c + (a + b + ab)c = a + b + c + ab + bc + ca + abc = a * (b * c)$.\nPhần tử trung hòa: $a * e = a \\Leftrightarrow a + e + ae = a \\Leftrightarrow e(1 + a) = 0$ với mọi $a \\in \\mathbb{R} \\Leftrightarrow e = 0$. Vậy $(\\mathbb{R}, *)$ là vị nhóm giao hoán có đơn vị $e = 0$.\n(b) Phần tử $a \\in \\mathbb{R}$ khả nghịch $\\Leftrightarrow \\exists b \\in \\mathbb{R}$ sao cho $a * b = 0 \\Leftrightarrow a + b + ab = 0 \\Leftrightarrow b(1 + a) = -a$.\nPhương trình có nghiệm $b \\in \\mathbb{R} \\Leftrightarrow a \\neq -1$, khi đó $a^{-1} = \\dfrac{-a}{1 + a}$.\nSuy ra tập các phần tử khả nghịch là $G = \\mathbb{R} \\setminus \\{-1\\}$, và $(G, *)$ là một nhóm Abel.\n(c) Xét ánh xạ $\\varphi: (G, *) \\to (\\mathbb{R}^*, \\cdot)$ xác định bởi $\\varphi(a) = a + 1$.\nVới mọi $a \\in G$ ta có $a \\neq -1 \\Rightarrow \\varphi(a) = a + 1 \\neq 0$, nên $\\varphi$ xác định tốt.\nĐồng cấu: $\\varphi(a * b) = (a + b + ab) + 1 = (a + 1)(b + 1) = \\varphi(a)\\varphi(b)$.\nSong ánh: với mọi $y \\in \\mathbb{R}^*$, phương trình $a + 1 = y$ có nghiệm duy nhất $a = y - 1 \\in \\mathbb{R} \\setminus \\{-1\\} = G$. Vậy $(G, *) \\cong (\\mathbb{R}^*, \\cdot)$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Chứng minh kết hợp, giao hoán và tìm đúng phần tử trung hòa $e = 0$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.7,
        "criteria": "Tìm đúng $G = \\mathbb{R} \\setminus \\{-1\\}$ và công thức $a^{-1} = \\dfrac{-a}{1+a}$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.7,
        "criteria": "Dựng song ánh đồng cấu $\\varphi(a) = a + 1$ suy ra $(G, *) \\cong (\\mathbb{R}^*, \\cdot)$."
      }
    ]
  },
  {
    "id": "eb-s1-04",
    "slot": 1,
    "points": 2.0,
    "chapter": 3,
    "chapters": [
      2,
      3
    ],
    "source": "Đề K72 Đề 3 & K73A Ca 1 (Liên chương Ch. II + III trên Z_12)",
    "title": "Cấu trúc vành và nhóm của $\\mathbb{Z}_{12}$: ước của $0$, đơn vị $\\mathbb{Z}_{12}^*$, nhóm con và nhóm thương",
    "statement": "Xét vành các lớp thặng dư $\\mathbb{Z}_{12} = \\mathbb{Z}/12\\mathbb{Z}$. (a) Tìm tất cả các ước của $0$ (khác $\\overline{0}$) và tất cả các phần tử khả nghịch $U(\\mathbb{Z}_{12}) = \\mathbb{Z}_{12}^*$ trong vành $\\mathbb{Z}_{12}$; (b) Nhóm nhân $\\mathbb{Z}_{12}^*$ có phải là nhóm cyclic không? Chứng minh $\\mathbb{Z}_{12}^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$; (c) Liệt kê tất cả các nhóm con của nhóm cộng $(\\mathbb{Z}_{12}, +)$ và viết đủ các phần tử của nhóm thương $\\mathbb{Z}_{12}/\\langle \\overline{4} \\rangle$.",
    "solutionHint": "(a) Trong $\\mathbb{Z}_{12}$, $\\overline{a}$ khả nghịch $\\Leftrightarrow \\gcd(a, 12) = 1$, nên $\\mathbb{Z}_{12}^* = \\{\\overline{1}, \\overline{5}, \\overline{7}, \\overline{11}\\}$ (4 phần tử).\nCác ước của $0$ khác $\\overline{0}$ là các lớp $\\overline{a} \\neq \\overline{0}$ có $\\gcd(a, 12) > 1$: $\\{\\overline{2}, \\overline{3}, \\overline{4}, \\overline{6}, \\overline{8}, \\overline{9}, \\overline{10}\\}$ (7 phần tử).\n(b) Kiểm tra bình phương mọi phần tử của $\\mathbb{Z}_{12}^*$: $\\overline{1}^2 = \\overline{1}$, $\\overline{5}^2 = \\overline{25} = \\overline{1}$, $\\overline{7}^2 = \\overline{49} = \\overline{1}$, $\\overline{11}^2 = \\overline{121} = \\overline{1}$.\nMọi phần tử khác $\\overline{1}$ đều có cấp $2$ (không có phần tử cấp $4$), nên $\\mathbb{Z}_{12}^*$ KHÔNG cyclic.\nĐặt $\\varphi: \\mathbb{Z}_{12}^* \\to \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ cho bởi $\\varphi(\\overline{1}) = (0,0)$, $\\varphi(\\overline{5}) = (1,0)$, $\\varphi(\\overline{7}) = (0,1)$, $\\varphi(\\overline{11}) = (1,1)$ (vì $\\overline{5}\\cdot\\overline{7} = \\overline{35} = \\overline{11}$): dễ kiểm tra $\\varphi$ là đẳng cấu nhóm, nên $\\mathbb{Z}_{12}^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$.\n(c) Nhóm cyclic $(\\mathbb{Z}_{12}, +)$ có đúng $6$ nhóm con tương ứng với $6$ ước dương của $12$: $\\langle \\overline{0} \\rangle$ (cấp 1), $\\langle \\overline{6} \\rangle$ (cấp 2), $\\langle \\overline{4} \\rangle$ (cấp 3), $\\langle \\overline{3} \\rangle$ (cấp 4), $\\langle \\overline{2} \\rangle$ (cấp 6), và $\\mathbb{Z}_{12}$ (cấp 12).\nVới $H = \\langle \\overline{4} \\rangle = \\{\\overline{0}, \\overline{4}, \\overline{8}\\}$, nhóm thương $\\mathbb{Z}_{12}/H$ có $12/3 = 4$ lớp ghép: $H = \\{\\overline{0}, \\overline{4}, \\overline{8}\\}$, $\\overline{1}+H = \\{\\overline{1}, \\overline{5}, \\overline{9}\\}$, $\\overline{2}+H = \\{\\overline{2}, \\overline{6}, \\overline{10}\\}$, $\\overline{3}+H = \\{\\overline{3}, \\overline{7}, \\overline{11}\\}$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Tìm đủ 4 phần tử khả nghịch và 7 ước của $0$ khác $\\overline{0}$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.7,
        "criteria": "Chứng minh mọi phần tử khác $\\overline{1}$ có cấp 2 $\\Rightarrow$ không cyclic và dựng đẳng cấu $\\mathbb{Z}_{12}^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.7,
        "criteria": "Liệt kê đủ 6 nhóm con của $(\\mathbb{Z}_{12}, +)$ và 4 lớp ghép của $\\mathbb{Z}_{12}/\\langle \\overline{4} \\rangle$."
      }
    ]
  },
  {
    "id": "eb-s1-05",
    "slot": 1,
    "points": 2.0,
    "chapter": 3,
    "chapters": [
      2,
      3
    ],
    "source": "Đề K72 Đề 3 & K74K (Liên chương Ch. II + III: Ideal & Đồng cấu Z_m -> Z_n)",
    "title": "Ideal $n\\mathbb{Z}$, vành thương $5\\mathbb{Z}/15\\mathbb{Z}$ và phân loại đồng cấu nhóm/vành $\\mathbb{Z}_{15} \\to \\mathbb{Z}_{10}$",
    "statement": "(a) Chứng minh $n\\mathbb{Z}$ là ideal của $\\mathbb{Z}$ với mọi $n \\in \\mathbb{N}$ và liệt kê tất cả các phần tử của vành thương $5\\mathbb{Z}/15\\mathbb{Z}$; (b) Tìm tất cả các đồng cấu nhóm cộng $f: (\\mathbb{Z}_{15}, +) \\to (\\mathbb{Z}_{10}, +)$; (c) Trong các đồng cấu nhóm tìm được ở ý (b), những ánh xạ nào là đồng cấu vành (không bắt buộc bảo toàn đơn vị) từ $\\mathbb{Z}_{15}$ vào $\\mathbb{Z}_{10}$?",
    "solutionHint": "(a) Với $n \\in \\mathbb{N}$: $0 = n\\cdot 0 \\in n\\mathbb{Z}$; với $nk_1, nk_2 \\in n\\mathbb{Z}$ thì $nk_1 - nk_2 = n(k_1 - k_2) \\in n\\mathbb{Z}$; với $m \\in \\mathbb{Z}$ thì $m(nk) = n(mk) \\in n\\mathbb{Z}$. Vậy $n\\mathbb{Z}$ là ideal của $\\mathbb{Z}$.\nVành thương $5\\mathbb{Z}/15\\mathbb{Z}$ có $15/5 = 3$ phần tử: $0 + 15\\mathbb{Z}$, $5 + 15\\mathbb{Z}$ và $10 + 15\\mathbb{Z}$.\n(b) Mọi đồng cấu nhóm $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{10}$ hoàn toàn xác định bởi $a = f(\\overline{1}) \\in \\mathbb{Z}_{10}$ thỏa mãn $15a = \\overline{0}$ trong $\\mathbb{Z}_{10}$, tức $\\operatorname{ord}(a) \\mid \\gcd(15, 10) = 5$.\nCác phần tử có cấp chia hết $5$ trong $\\mathbb{Z}_{10}$ là $a \\in \\{\\overline{0}, \\overline{2}, \\overline{4}, \\overline{6}, \\overline{8}\\}$.\nVậy có đúng $5$ đồng cấu nhóm $f_k(\\overline{x}) = \\overline{kx}$ với $k \\in \\{0, 2, 4, 6, 8\\}$.\n(c) Đồng cấu nhóm $f_k$ là đồng cấu vành $\\Leftrightarrow f_k(\\overline{1}\\cdot\\overline{1}) = f_k(\\overline{1})f_k(\\overline{1}) \\Leftrightarrow \\overline{k} = \\overline{k^2}$ trong $\\mathbb{Z}_{10} \\Leftrightarrow 10 \\mid k(k-1)$.\nThử lần lượt $k \\in \\{0, 2, 4, 6, 8\\}$:\n• $k = 0$: $0(-1) = 0$ chia hết cho $10$ (nhận).\n• $k = 2$: $2\\cdot 1 = 2$ (loại); $k = 4$: $4\\cdot 3 = 12$ (loại); $k = 8$: $8\\cdot 7 = 56$ (loại).\n• $k = 6$: $6\\cdot 5 = 30$ chia hết cho $10$ (nhận).\nVậy có đúng $2$ đồng cấu vành là $f_0(\\overline{x}) = \\overline{0}$ và $f_6(\\overline{x}) = \\overline{6x}$ (cả hai đều không bảo toàn đơn vị vì $f_k(\\overline{1}) \\neq \\overline{1}$).",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Chứng minh $n\\mathbb{Z}$ là ideal của $\\mathbb{Z}$ và liệt kê đủ 3 lớp của $5\\mathbb{Z}/15\\mathbb{Z}$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.7,
        "criteria": "Tìm đúng điều kiện $15a = \\overline{0}$ trong $\\mathbb{Z}_{10}$ và liệt kê đủ 5 đồng cấu nhóm."
      },
      {
        "part": "Ý (c)",
        "pts": 0.7,
        "criteria": "Giải điều kiện lũy đẳng $k^2 \\equiv k \\pmod{10}$ và kết luận đúng 2 đồng cấu vành $f_0, f_6$."
      }
    ]
  },
  {
    "id": "eb-s1-06",
    "slot": 1,
    "points": 2.0,
    "chapter": 2,
    "chapters": [
      1,
      2
    ],
    "source": "Đề K72 Đề 4 & K74AE (Phép thế S_n & Đẳng cấu nhóm cổ điển)",
    "title": "Phép thế trong $S_4$, nhóm thương $S_3/A_3 \\cong \\mathbb{Z}_2$ và so sánh $(\\mathbb{R}, +) \\cong (\\mathbb{R}_+^*, \\cdot)$ với $\\mathbb{Q}$",
    "statement": "(a) Cho phép thế $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}$ và $\\tau = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 3 & 4 & 1 \\end{pmatrix}$ trong $S_4$: phân tích $\\sigma, \\tau, \\sigma\\tau$ thành tích các xích rời nhau và tính cấp của từng phép thế; (b) Chứng minh $f: (\\mathbb{R}, +) \\to (\\mathbb{R}_+^*, \\cdot),\\; x \\mapsto 2^x$ là một đẳng cấu nhóm; (c) Nhóm cộng $(\\mathbb{Q}, +)$ có đẳng cấu với nhóm nhân $(\\mathbb{Q}_+^*, \\cdot)$ hay không? Chứng minh.",
    "solutionHint": "(a) Phân tích thành tích các xích rời nhau:\n• $\\sigma = (1\\;3)(2\\;4) \\Rightarrow \\operatorname{ord}(\\sigma) = \\operatorname{lcm}(2, 2) = 2$.\n• $\\tau = (1\\;2\\;3\\;4) \\Rightarrow \\operatorname{ord}(\\tau) = 4$.\n• Tích $\\sigma\\tau$ (thực hiện $\\tau$ trước rồi $\\sigma$): $1 \\mapsto 2 \\mapsto 4$, $4 \\mapsto 1 \\mapsto 3$, $3 \\mapsto 4 \\mapsto 2$, $2 \\mapsto 3 \\mapsto 1$, nên $\\sigma\\tau = (1\\;4\\;3\\;2)$ có cấp $\\operatorname{ord}(\\sigma\\tau) = 4$.\n(b) Với mọi $x, y \\in \\mathbb{R}$: $f(x + y) = 2^{x+y} = 2^x \\cdot 2^y = f(x)f(y)$, nên $f$ là đồng cấu nhóm.\nĐơn ánh: $2^x = 2^y \\Rightarrow x = y$; toàn ánh: với mọi $t \\in \\mathbb{R}_+^*$, chọn $x = \\log_2 t \\in \\mathbb{R}$ thì $f(x) = t$. Vậy $(\\mathbb{R}, +) \\cong (\\mathbb{R}_+^*, \\cdot)$.\n(c) KHÔNG đẳng cấu! Giả sử tồn tại đẳng cấu $\\varphi: (\\mathbb{Q}, +) \\to (\\mathbb{Q}_+^*, \\cdot)$.\nVì $\\varphi$ toàn ánh, tồn tại $r \\in \\mathbb{Q}$ sao cho $\\varphi(r) = 2$.\nXét phần tử $r/2 \\in \\mathbb{Q}$ và đặt $q = \\varphi(r/2) \\in \\mathbb{Q}_+^*$: ta có $q^2 = \\varphi(r/2)\\varphi(r/2) = \\varphi(r/2 + r/2) = \\varphi(r) = 2$.\nĐiều này vô lí vì $\\sqrt{2} \\notin \\mathbb{Q}$. Vậy $(\\mathbb{Q}, +) \\not\\cong (\\mathbb{Q}_+^*, \\cdot)$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.7,
        "criteria": "Phân tích đúng $\\sigma, \\tau, \\sigma\\tau$ thành xích rời nhau và tính đúng cấp $2, 4, 4$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.6,
        "criteria": "Chứng minh $f(x) = 2^x$ là đồng cấu song ánh."
      },
      {
        "part": "Ý (c)",
        "pts": 0.7,
        "criteria": "Phản chứng bằng phương trình $q^2 = 2$ (tính chia hết bởi $2$ trong $(\\mathbb{Q}, +)$ nhưng không có căn bậc hai của $2$ trong $\\mathbb{Q}_+^*$)."
      }
    ]
  },
  {
    "id": "eb-s2-01",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2
    ],
    "source": "Đề K73A Ca 1, K75E hè & K75A gk (Nhóm ma trận affine)",
    "title": "Nhóm ma trận affine $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}\\right\\}$, $H \\trianglelefteq G$, đẳng cấu thương và tâm $Z(G)$",
    "statement": "Trong $GL_2(\\mathbb{R})$, xét $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\mid a, b \\in \\mathbb{R},\\; a \\neq 0\\right\\}$ và $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ là một nhóm không giao hoán với phép nhân ma trận; (b) $H \\trianglelefteq G$ và $H \\cong (\\mathbb{R}, +)$; (c) $G/H \\cong (\\mathbb{R}^*, \\cdot)$; (d) Tìm tâm $Z(G)$ của nhóm $G$.",
    "solutionHint": "(a) Mọi $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\in G$ có $\\det X = a \\neq 0$ nên $G \\subseteq GL_2(\\mathbb{R})$, và $I_2 \\in G$.\nVới $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}, Y = \\begin{pmatrix} c & d \\\\ 0 & 1 \\end{pmatrix} \\in G$, ta có $Y^{-1} = \\begin{pmatrix} c^{-1} & -c^{-1}d \\\\ 0 & 1 \\end{pmatrix}$ và $XY^{-1} = \\begin{pmatrix} ac^{-1} & b - ac^{-1}d \\\\ 0 & 1 \\end{pmatrix} \\in G$ (do $ac^{-1} \\neq 0$). Vậy $G \\le GL_2(\\mathbb{R})$.\nKhông giao hoán: $\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 0 & 1 \\end{pmatrix} \\neq \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}$.\n(b) & (c) Xét $\\varphi: G \\to (\\mathbb{R}^*, \\cdot)$ đặt $\\varphi\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} = a$.\nTa có $\\varphi\\left(\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} c & d \\\\ 0 & 1 \\end{pmatrix}\\right) = \\varphi\\begin{pmatrix} ac & ad+b \\\\ 0 & 1 \\end{pmatrix} = ac = \\varphi(X)\\varphi(Y)$.\n$\\varphi$ toàn ánh vì với mọi $a \\in \\mathbb{R}^*$, $\\varphi\\begin{pmatrix} a & 0 \\\\ 0 & 1 \\end{pmatrix} = a$. Hạt nhân $\\operatorname{Ker}(\\varphi) = H$.\nSuy ra $H \\trianglelefteq G$ và theo Định lí đẳng cấu thứ nhất, $G/H \\cong (\\mathbb{R}^*, \\cdot)$.\nĐẳng cấu $\\psi: H \\to (\\mathbb{R}, +)$ đặt $\\psi\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} = b$ là đồng cấu song ánh vì $\\begin{pmatrix} 1 & b_1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & b_2 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & b_1+b_2 \\\\ 0 & 1 \\end{pmatrix}$. Vậy $H \\cong (\\mathbb{R}, +)$.\n(d) $X = \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\in Z(G) \\Leftrightarrow XY = YX$ với mọi $Y = \\begin{pmatrix} c & d \\\\ 0 & 1 \\end{pmatrix} \\in G \\Leftrightarrow ad + b = cb + d$ với mọi $c \\neq 0, d \\in \\mathbb{R}$.\nChọn $c = 1, d = 1 \\Rightarrow a + b = b + 1 \\Rightarrow a = 1$. Thay $a = 1$ vào được $b = cb$ với mọi $c \\neq 0 \\Rightarrow b = 0$.\nVậy $Z(G) = \\{I_2\\}$ (tâm tầm thường).",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Chứng minh $G \\le GL_2(\\mathbb{R})$ và chỉ ra cặp ma trận không giao hoán."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Chứng minh $H \\trianglelefteq G$ và dựng đẳng cấu $H \\cong (\\mathbb{R}, +)$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Dựng toàn cấu $\\varphi$, chỉ ra $\\operatorname{Ker}\\varphi = H$ và kết luận $G/H \\cong \\mathbb{R}^*$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Giải điều kiện giao hoán $XY = YX$ và kết luận đúng $Z(G) = \\{I_2\\}$."
      }
    ]
  },
  {
    "id": "eb-s2-02",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2,
      3
    ],
    "source": "Tờ bài tập thầy Lộc & Đề K72CLC (Liên chương Ch. II + III)",
    "title": "Nhóm ma trận $H = \\left\\{\\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix}\\right\\}$: nhóm con không chuẩn tắc của $GL_2(\\mathbb{R})$ và trường con đẳng cấu $\\mathbb{C}$",
    "statement": "Xét tập ma trận $H = \\left\\{\\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\mid a, b \\in \\mathbb{R},\\; a^2 + b^2 \\neq 0\\right\\} \\subset GL_2(\\mathbb{R})$ và $R = H \\cup \\{O_2\\} \\subset M_2(\\mathbb{R})$. Chứng minh rằng: (a) $H$ là nhóm con giao hoán của $GL_2(\\mathbb{R})$; (b) $H$ KHÔNG phải là nhóm con chuẩn tắc của $GL_2(\\mathbb{R})$; (c) $(H, \\cdot) \\cong (\\mathbb{C}^*, \\cdot)$; (d) $R$ là một trường con của vành ma trận $M_2(\\mathbb{R})$ đẳng cấu với trường số phức $\\mathbb{C}$.",
    "solutionHint": "(a) Mọi $A = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\in H$ có $\\det A = a^2 + b^2 > 0$ nên $H \\subseteq GL_2(\\mathbb{R})$, và $I_2 \\in H$.\nVới $A = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix}, B = \\begin{pmatrix} c & d \\\\ -d & c \\end{pmatrix} \\in H$, ta có $AB = \\begin{pmatrix} ac - bd & ad + bc \\\\ -(ad + bc) & ac - bd \\end{pmatrix} = BA \\in H$.\nNghịch đảo $A^{-1} = \\dfrac{1}{a^2+b^2}\\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix} \\in H$. Suy ra $H \\le GL_2(\\mathbb{R})$ và $H$ giao hoán.\n(b) Chọn $A = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} \\in H$ (chú ý phải chọn $b \\neq 0$, vì nếu $b = 0$ thì $A = aI_2$ giao hoán với mọi ma trận!) và $X = \\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in GL_2(\\mathbb{R})$.\nTa có $XAX^{-1} = \\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\begin{pmatrix} 1/2 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 2 \\\\ -1/2 & 0 \\end{pmatrix} \\notin H$ (vì $2 \\neq 1/2$). Vậy $H \\not\\trianglelefteq GL_2(\\mathbb{R})$.\n(c) & (d) Xét ánh xạ $\\Phi: \\mathbb{C} \\to R$ xác định bởi $\\Phi(a + bi) = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix}$.\nHiển nhiên $\\Phi$ là song ánh, bảo toàn phép cộng $\\Phi((a+bi)+(c+di)) = \\Phi(a+bi) + \\Phi(c+di)$ và phép nhân $\\Phi((ac-bd)+(ad+bc)i) = \\begin{pmatrix} ac-bd & ad+bc \\\\ -(ad+bc) & ac-bd \\end{pmatrix} = \\Phi(a+bi)\\Phi(c+di)$, với $\\Phi(1) = I_2$.\nDo đó $\\Phi$ là đẳng cấu vành $\\mathbb{C} \\cong R$, suy ra $R$ là trường con của $M_2(\\mathbb{R})$ đẳng cấu với $\\mathbb{C}$, và thu hẹp $\\Phi|_{\\mathbb{C}^*}$ cho đẳng cấu nhóm $(\\mathbb{C}^*, \\cdot) \\cong (H, \\cdot)$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Chứng minh $H \\le GL_2(\\mathbb{R})$ và tính giao hoán."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Chọn $A \\in H$ (có $b \\neq 0$) và $X \\in GL_2(\\mathbb{R})$ chứng tỏ $XAX^{-1} \\notin H$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Dựng đẳng cấu nhóm $\\mathbb{C}^* \\cong H$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Mở rộng thành đẳng cấu vành $\\Phi: \\mathbb{C} \\to R$ và kết luận $R$ là trường con của $M_2(\\mathbb{R})$."
      }
    ]
  },
  {
    "id": "eb-s2-03",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2
    ],
    "source": "Đề K72CLC & K74CLC (Nhóm đường tròn đơn vị & Căn bậc n)",
    "title": "Nhóm $\\Omega = \\{z \\in \\mathbb{C} \\mid |z| = 1\\} \\cong \\mathbb{R}/\\mathbb{Z}$ và đồng cấu lũy thừa trên $\\Omega_{20}$",
    "statement": "Kí hiệu $\\Omega = \\{z \\in \\mathbb{C} \\mid |z| = 1\\}$ và $\\Omega_{20} = \\{z \\in \\mathbb{C} \\mid z^{20} = 1\\}$. (a) Chứng minh $\\Omega$ là nhóm con của $(\\mathbb{C}^*, \\cdot)$ và chứng minh $\\Omega \\cong (\\mathbb{R}/\\mathbb{Z}, +)$; (b) Chứng minh $\\Omega_{20}$ là nhóm cyclic cấp $20$ và tìm tất cả các phần tử sinh của $\\Omega_{20}$; (c) Xét ánh xạ $f: \\Omega_{20} \\to \\Omega_{20}$ cho bởi $f(z) = z^8$: chứng minh $f$ là đồng cấu nhóm, xác định $\\operatorname{Ker}(f)$ và $\\operatorname{Im}(f)$; (d) Chỉ ra một nhóm con $H \\le \\Omega_{20}$ sao cho $\\Omega_{20}/H \\cong \\mathbb{Z}_4$.",
    "solutionHint": "(a) $|1|=1 \\Rightarrow 1 \\in \\Omega$; với $z_1, z_2 \\in \\Omega$ thì $|z_1 z_2^{-1}| = |z_1|/|z_2| = 1 \\Rightarrow z_1 z_2^{-1} \\in \\Omega$, nên $\\Omega \\le (\\mathbb{C}^*, \\cdot)$.\nXét $\\varphi: (\\mathbb{R}, +) \\to (\\Omega, \\cdot)$ đặt $\\varphi(t) = e^{2\\pi i t} = \\cos(2\\pi t) + i\\sin(2\\pi t)$.\nTa có $\\varphi(t_1 + t_2) = e^{2\\pi i(t_1+t_2)} = \\varphi(t_1)\\varphi(t_2)$ (đồng cấu), toàn ánh (mọi $z \\in \\Omega$ viết được $e^{i\\theta} = \\varphi(\\theta/2\\pi)$), và $\\operatorname{Ker}(\\varphi) = \\{t \\in \\mathbb{R} \\mid e^{2\\pi i t} = 1\\} = \\mathbb{Z}$.\nTheo Định lí đẳng cấu thứ nhất, $\\mathbb{R}/\\mathbb{Z} \\cong \\Omega$.\n(b) Các phần tử của $\\Omega_{20}$ là $\\omega_k = e^{2\\pi i k / 20}$ ($k = 0, 1, \\dots, 19$) thỏa $\\omega_k = \\omega_1^k$, nên $\\Omega_{20} = \\langle \\omega_1 \\rangle$ là nhóm cyclic cấp $20$.\nCác phần tử sinh là $\\omega_k$ với $\\gcd(k, 20) = 1$, tức $k \\in \\{1, 3, 7, 9, 11, 13, 17, 19\\}$ (có $\\varphi(20) = 8$ phần tử sinh).\n(c) Vì $\\Omega_{20}$ Abel nên $f(z_1 z_2) = (z_1 z_2)^8 = z_1^8 z_2^8 = f(z_1)f(z_2)$, suy ra $f$ là đồng cấu nhóm.\n$\\omega_k \\in \\operatorname{Ker}(f) \\Leftrightarrow \\omega_k^8 = 1 \\Leftrightarrow 20 \\mid 8k \\Leftrightarrow 5 \\mid 2k \\Leftrightarrow 5 \\mid k$, nên $\\operatorname{Ker}(f) = \\{\\omega_0, \\omega_5, \\omega_{10}, \\omega_{15}\\} = \\Omega_4$ (cấp $4$).\nTheo Định lí đẳng cấu thứ nhất, $|\\operatorname{Im}(f)| = 20/4 = 5$, và $\\operatorname{Im}(f) = \\langle \\omega_1^8 \\rangle = \\langle \\omega_4 \\rangle = \\Omega_5$.\n(d) Cần $|\\Omega_{20}/H| = 4 \\Leftrightarrow |H| = 20/4 = 5$. Chọn $H = \\langle \\omega_4 \\rangle = \\Omega_5 \\trianglelefteq \\Omega_{20}$ (mọi nhóm con của nhóm Abel đều chuẩn tắc).\nVì $\\Omega_{20}$ cyclic nên nhóm thương $\\Omega_{20}/H$ cũng cyclic cấp $4$, do đó $\\Omega_{20}/H \\cong \\mathbb{Z}_4$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Chứng minh $\\Omega \\le \\mathbb{C}^*$ và dùng toàn cấu $t \\mapsto e^{2\\pi i t}$ suy ra $\\mathbb{R}/\\mathbb{Z} \\cong \\Omega$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Chứng minh $\\Omega_{20} = \\langle \\omega_1 \\rangle$ và liệt kê đủ 8 phần tử sinh."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Tìm đúng $\\operatorname{Ker}(f) = \\Omega_4$ và $\\operatorname{Im}(f) = \\Omega_5$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Chọn đúng $H = \\Omega_5 = \\langle \\omega_4 \\rangle$ và giải thích $\\Omega_{20}/H$ cyclic cấp $4$ nên $\\cong \\mathbb{Z}_4$."
      }
    ]
  },
  {
    "id": "eb-s2-04",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2
    ],
    "source": "Đề K72–K74 & Tờ bài tập thầy Lộc (SL_n & ĐL đẳng cấu thứ hai)",
    "title": "Nhóm $SL_n(\\mathbb{Q}) \\trianglelefteq GL_n(\\mathbb{Q})$, tích hai nhóm con $AB$ và Định lí đẳng cấu thứ hai",
    "statement": "(a) Chứng minh $SL_n(\\mathbb{Q}) = \\{A \\in GL_n(\\mathbb{Q}) \\mid \\det A = 1\\}$ là nhóm con chuẩn tắc của $GL_n(\\mathbb{Q})$ và $GL_n(\\mathbb{Q})/SL_n(\\mathbb{Q}) \\cong (\\mathbb{Q}^*, \\cdot)$; (b) Cho $A, B$ là hai nhóm con của một nhóm $G$. Chứng minh $AB$ là nhóm con của $G$ khi và chỉ khi $AB = BA$; (c) Nếu $A \\le G$ và $B \\trianglelefteq G$, chứng minh $AB \\le G$, $A \\cap B \\trianglelefteq A$ và $A/(A \\cap B) \\cong AB/B$.",
    "solutionHint": "(a) Xét ánh xạ $\\det: GL_n(\\mathbb{Q}) \\to (\\mathbb{Q}^*, \\cdot)$. Vì $\\det(XY) = \\det(X)\\det(Y)$ nên $\\det$ là đồng cấu nhóm.\nToàn ánh: với mọi $\\lambda \\in \\mathbb{Q}^*$, ma trận đường chéo $\\operatorname{diag}(\\lambda, 1, \\dots, 1) \\in GL_n(\\mathbb{Q})$ có định thức bằng $\\lambda$.\nHạt nhân $\\operatorname{Ker}(\\det) = SL_n(\\mathbb{Q})$, nên $SL_n(\\mathbb{Q}) \\trianglelefteq GL_n(\\mathbb{Q})$ và $GL_n(\\mathbb{Q})/SL_n(\\mathbb{Q}) \\cong \\mathbb{Q}^*$.\n(b) Chiều $(\\Rightarrow)$: giả sử $AB \\le G$. Với mọi $ba \\in BA$, ta có $(ba)^{-1} = a^{-1}b^{-1} \\in AB \\Rightarrow ba \\in AB$ (do $AB$ đóng nghịch đảo), nên $BA \\subseteq AB$. Ngược lại, mọi $x \\in AB$ có $x^{-1} \\in AB \\Rightarrow x^{-1} = a_1 b_1 \\Rightarrow x = b_1^{-1} a_1^{-1} \\in BA$, nên $AB \\subseteq BA$. Vậy $AB = BA$.\nChiều $(\\Leftarrow)$: giả sử $AB = BA$. Ta có $e = ee \\in AB$. Lấy $a_1 b_1, a_2 b_2 \\in AB$: vì $b_1 b_2^{-1} \\in B$ và $a_2^{-1} \\in A$, ta có $(b_1 b_2^{-1}) a_2^{-1} \\in BA = AB$, tức viết được $a_3 b_3$ ($a_3 \\in A, b_3 \\in B$). Khi đó $(a_1 b_1)(a_2 b_2)^{-1} = a_1 (b_1 b_2^{-1} a_2^{-1}) = (a_1 a_3) b_3 \\in AB$. Vậy $AB \\le G$.\n(c) Vì $B \\trianglelefteq G$ nên với mọi $a \\in A$, $aB = Ba$, suy ra $AB = BA \\Rightarrow AB \\le G$ (và $B \\trianglelefteq AB$).\nXét đồng cấu hợp $\\varphi: A \\to AB/B$ cho bởi $\\varphi(a) = aB$.\nToàn ánh: mọi phần tử của $AB/B$ có dạng $(ab)B = a(bB) = aB = \\varphi(a)$.\nHạt nhân: $\\operatorname{Ker}(\\varphi) = \\{a \\in A \\mid aB = B\\} = \\{a \\in A \\mid a \\in B\\} = A \\cap B$.\nSuy ra $A \\cap B \\trianglelefteq A$ và theo Định lí đẳng cấu thứ nhất, $A/(A \\cap B) \\cong AB/B$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Dùng toàn cấu $\\det$ chứng minh $SL_n(\\mathbb{Q}) \\trianglelefteq GL_n(\\mathbb{Q})$ và $GL_n(\\mathbb{Q})/SL_n(\\mathbb{Q}) \\cong \\mathbb{Q}^*$."
      },
      {
        "part": "Ý (b)",
        "pts": 1.0,
        "criteria": "Chứng minh chặt chẽ cả hai chiều $AB \\le G \\Leftrightarrow AB = BA$."
      },
      {
        "part": "Ý (c)",
        "pts": 1.25,
        "criteria": "Suy ra $AB \\le G$, dựng toàn cấu $\\varphi(a) = aB$, tính $\\operatorname{Ker}(\\varphi) = A \\cap B$ và kết luận đẳng cấu."
      }
    ]
  },
  {
    "id": "eb-s2-05",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2
    ],
    "source": "Đề K72A, K72K & Tờ bài tập CLC (Nhóm phân số mẫu lẻ & Tâm nhóm)",
    "title": "Nhóm phân số mẫu lẻ $(X, +)$ không cyclic nhưng mọi nhóm con hữu hạn sinh đều cyclic, và tiêu chuẩn $G/Z(G)$ cyclic",
    "statement": "(a) Cho $X = \\left\\{\\dfrac{a}{b} \\in \\mathbb{Q} \\mid a \\in \\mathbb{Z},\\; b \\in \\mathbb{Z}^+ \\text{ lẻ}\\right\\}$. Chứng minh $(X, +)$ là nhóm Abel nhưng KHÔNG là nhóm cyclic; (b) Chứng minh mọi nhóm con hữu hạn sinh của $(X, +)$ đều là nhóm cyclic; (c) Với một nhóm $G$ bất kì, kí hiệu $Z(G) = \\{z \\in G \\mid zg = gz,\\; \\forall g \\in G\\}$ là tâm của $G$. Chứng minh $Z(G) \\trianglelefteq G$ và nếu nhóm thương $G/Z(G)$ là nhóm cyclic thì $G$ giao hoán.",
    "solutionHint": "(a) $0 = \\dfrac{0}{1} \\in X$; với $\\dfrac{a}{b}, \\dfrac{c}{d} \\in X$ ($b, d$ lẻ) thì $\\dfrac{a}{b} - \\dfrac{c}{d} = \\dfrac{ad-bc}{bd} \\in X$ vì $bd$ lẻ. Vậy $X \\le (\\mathbb{Q}, +)$ nên $(X, +)$ Abel.\nGiả sử $X = \\langle \\dfrac{p}{q} \\rangle$ ($q$ lẻ). Vì $1 \\in X$ nên $p \\neq 0$. Chọn $y = \\dfrac{1}{3q} \\in X$ (do $3q$ lẻ): tồn tại $n \\in \\mathbb{Z}$ sao cho $\\dfrac{1}{3q} = n\\dfrac{p}{q} \\Rightarrow 3np = 1$, vô lí vì $3 \\nmid 1$. Vậy $X$ không cyclic.\n(b) Xét nhóm con $H = \\langle \\dfrac{a_1}{b_1}, \\dots, \\dfrac{a_k}{b_k} \\rangle \\le X$ ($b_i$ lẻ). Đặt $B = b_1 b_2 \\cdots b_k$ (là số nguyên dương lẻ).\nKhi đó mọi phần tử sinh đều thuộc nhóm cyclic $\\langle \\dfrac{1}{B} \\rangle \\le X$ (vì $\\dfrac{a_i}{b_i} = (a_i \\dfrac{B}{b_i}) \\cdot \\dfrac{1}{B}$).\nSuy ra $H \\le \\langle \\dfrac{1}{B} \\rangle$; vì mọi nhóm con của nhóm cyclic đều cyclic nên $H$ là nhóm cyclic.\n(c) Dễ kiểm tra $e \\in Z(G)$, $z_1 z_2^{-1} \\in Z(G)$ và $g z g^{-1} = z \\in Z(G)$ với mọi $g \\in G, z \\in Z(G)$, nên $Z(G) \\trianglelefteq G$.\nGiả sử $G/Z(G) = \\langle g_0 Z(G) \\rangle$. Lấy bất kì $x, y \\in G$: tồn tại $m, n \\in \\mathbb{Z}$ và $z_1, z_2 \\in Z(G)$ sao cho $x = g_0^m z_1$ và $y = g_0^n z_2$.\nVì $z_1, z_2$ giao hoán với mọi phần tử của $G$ và $g_0^m g_0^n = g_0^{m+n} = g_0^n g_0^m$, ta có $xy = g_0^m z_1 g_0^n z_2 = g_0^{m+n} z_1 z_2 = g_0^n z_2 g_0^m z_1 = yx$. Vậy $G$ Abel.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 1.0,
        "criteria": "Chứng minh $X \\le (\\mathbb{Q}, +)$ và phản chứng không cyclic bằng phần tử $\\dfrac{1}{3q} \\in X$."
      },
      {
        "part": "Ý (b)",
        "pts": 1.0,
        "criteria": "Quy đồng mẫu lẻ $B = b_1\\cdots b_k$ để nhúng $H \\le \\langle 1/B \\rangle$ và suy ra $H$ cyclic."
      },
      {
        "part": "Ý (c)",
        "pts": 1.0,
        "criteria": "Chứng minh $Z(G) \\trianglelefteq G$ và viết $x = g_0^m z_1, y = g_0^n z_2$ để suy ra $xy = yx$."
      }
    ]
  },
  {
    "id": "eb-s2-06",
    "slot": 2,
    "points": 3.0,
    "chapter": 2,
    "chapters": [
      2
    ],
    "source": "Đề K74CLC & Mở rộng nhóm tam giác trên $GL_2(\\mathbb{R})$",
    "title": "Nhóm tam giác trên $T \\le GL_2(\\mathbb{R})$, nhóm con chuẩn tắc $U \\trianglelefteq T$, thương $T/U \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$ và phân tích $T = DU$",
    "statement": "Trong $GL_2(\\mathbb{R})$, xét $T = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & d \\end{pmatrix} \\mid a, b, d \\in \\mathbb{R},\\; ad \\neq 0\\right\\}$, $U = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$ và $D = \\left\\{\\begin{pmatrix} a & 0 \\\\ 0 & d \\end{pmatrix} \\mid ad \\neq 0\\right\\}$. Chứng minh rằng: (a) $T$ là nhóm con không giao hoán của $GL_2(\\mathbb{R})$; (b) $U \\trianglelefteq T$ và $T/U \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$; (c) $D \\le T$, $D \\cap U = \\{I_2\\}$ và $T = DU$; (d) Hỏi $D$ có phải là nhóm con chuẩn tắc của $T$ không?",
    "solutionHint": "(a) Mọi $X = \\begin{pmatrix} a & b \\\\ 0 & d \\end{pmatrix} \\in T$ có $\\det X = ad \\neq 0$, $I_2 \\in T$.\nVới $Y = \\begin{pmatrix} a' & b' \\\\ 0 & d' \\end{pmatrix} \\in T$, ta có $Y^{-1} = \\begin{pmatrix} a'^{-1} & -b'/(a'd') \\\\ 0 & d'^{-1} \\end{pmatrix} \\in T$ và $XY^{-1} \\in T$ (vì tích hai ma trận tam giác trên khả nghịch là tam giác trên khả nghịch). Vậy $T \\le GL_2(\\mathbb{R})$.\nKhông giao hoán: lấy $\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}$ và $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ như nhóm affine.\n(b) Xét $\\varphi: T \\to \\mathbb{R}^* \\times \\mathbb{R}^*$ đặt $\\varphi\\begin{pmatrix} a & b \\\\ 0 & d \\end{pmatrix} = (a, d)$.\nVì $\\begin{pmatrix} a & b \\\\ 0 & d \\end{pmatrix}\\begin{pmatrix} a' & b' \\\\ 0 & d' \\end{pmatrix} = \\begin{pmatrix} aa' & ab'+bd' \\\\ 0 & dd' \\end{pmatrix}$ nên $\\varphi(XY) = (aa', dd') = \\varphi(X)\\varphi(Y)$.\n$\\varphi$ toàn ánh (chọn $\\begin{pmatrix} a & 0 \\\\ 0 & d \\end{pmatrix}$) và $\\operatorname{Ker}(\\varphi) = U$. Do đó $U \\trianglelefteq T$ và $T/U \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$.\n(c) Rõ ràng $D \\le T$ và $D \\cap U = \\{I_2\\}$. Với mọi $X = \\begin{pmatrix} a & b \\\\ 0 & d \\end{pmatrix} \\in T$, ta phân tích $X = \\begin{pmatrix} a & 0 \\\\ 0 & d \\end{pmatrix}\\begin{pmatrix} 1 & b/a \\\\ 0 & 1 \\end{pmatrix} \\in DU$. Vậy $T = DU$.\n(d) $D$ KHÔNG chuẩn tắc trong $T$: lấy $A = \\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix} \\in D$ và $X = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\in T$, ta có $XAX^{-1} = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & -1 \\\\ 0 & 1 \\end{pmatrix} \\notin D$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Chứng minh $T \\le GL_2(\\mathbb{R})$ và chỉ ra phản ví dụ không giao hoán."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Dựng toàn cấu $\\varphi(X) = (a, d)$, tính $\\operatorname{Ker}\\varphi = U$ và kết luận $T/U \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Chứng minh $D \\le T$, $D \\cap U = \\{I_2\\}$ và viết đúng phân tích $X = \\operatorname{diag}(a,d)\\binom{1\\;b/a}{0\\;1}$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Chỉ ra phản ví dụ $XAX^{-1} \\notin D$ để bác bỏ $D \\trianglelefteq T$."
      }
    ]
  },
  {
    "id": "eb-s3-01",
    "slot": 3,
    "points": 3.0,
    "chapter": 5,
    "chapters": [
      3,
      5
    ],
    "source": "Đề K72–K74 (Liên chương Ch. III + V trên vành Gauss Z[i])",
    "title": "Vành số nguyên Gauss $\\mathbb{Z}[i]$: tập đơn vị, vành Euclid, bất khả quy và ideal cực đại $(3)$ vs $(5)$",
    "statement": "Xét vành số nguyên Gauss $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[i]$ là miền nguyên và tìm tất cả các phần tử khả nghịch của nó; (b) Chứng minh $\\mathbb{Z}[i]$ là một vành Euclid theo chuẩn $N(a + bi) = a^2 + b^2$; (c) Chứng minh $3$ là phần tử bất khả quy trong $\\mathbb{Z}[i]$, còn $5$ khả quy; (d) Trong hai ideal $(3)$ và $(5)$ của $\\mathbb{Z}[i]$, ideal nào là ideal cực đại? Xác định số phần tử của vành thương $\\mathbb{Z}[i]/(3)$.",
    "solutionHint": "(a) $\\mathbb{Z}[i]$ là vành con có đơn vị $1$ của trường $\\mathbb{C}$ nên là miền nguyên.\nChuẩn $N(z) = |z|^2 = a^2 + b^2 \\in \\mathbb{N}$ nhân tính; $u$ khả nghịch $\\Leftrightarrow N(u) = 1 \\Leftrightarrow a^2 + b^2 = 1 \\Leftrightarrow u \\in \\{1, -1, i, -i\\}$.\n(b) Với $z_1, z_2 \\in \\mathbb{Z}[i]$ ($z_2 \\neq 0$), viết $z_1/z_2 = u + vi \\in \\mathbb{Q}[i]$. Chọn $m, n \\in \\mathbb{Z}$ sao cho $|u - m| \\le 1/2$ và $|v - n| \\le 1/2$.\nĐặt $q = m + ni \\in \\mathbb{Z}[i]$ và $r = z_1 - q z_2$: ta có $N(r) = N(z_2)\\left((u-m)^2 + (v-n)^2\\right) \\le \\left(\\dfrac{1}{4} + \\dfrac{1}{4}\\right)N(z_2) = \\dfrac{1}{2}N(z_2) < N(z_2)$.\nVậy $\\mathbb{Z}[i]$ là vành Euclid (do đó là PID).\n(c) Với $3$: $N(3) = 9$. Nếu $3 = xy$ không khả nghịch thì $N(x) = N(y) = 3$, tức $a^2 + b^2 = 3$, vô nghiệm nguyên (vì $a^2 + b^2 \\not\\equiv 3 \\pmod 4$). Vậy $3$ bất khả quy.\nVới $5$: $5 = (2 + i)(2 - i)$ với $N(2 \\pm i) = 5 > 1$, nên $5$ khả quy.\n(d) Vì $\\mathbb{Z}[i]$ là PID nên ideal $(p)$ cực đại $\\Leftrightarrow p$ bất khả quy. Suy ra $(3)$ là ideal cực đại, còn $(5)$ không cực đại (cũng không nguyên tố).\nMỗi lớp trong $\\mathbb{Z}[i]/(3)$ có đại diện duy nhất $r_1 + r_2 i$ với $r_1, r_2 \\in \\{0, 1, 2\\}$, nên $\\mathbb{Z}[i]/(3)$ là trường hữu hạn gồm $3^2 = 9$ phần tử.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.5,
        "criteria": "Chứng minh miền nguyên và tìm đúng 4 đơn vị $\\{\\pm 1, \\pm i\\}$."
      },
      {
        "part": "Ý (b)",
        "pts": 1.0,
        "criteria": "Chứng minh phép chia có dư với hệ số $\\dfrac{1}{2} < 1$ bằng chuẩn $N(a+bi) = a^2 + b^2$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Chứng minh $a^2+b^2=3$ vô nghiệm ($3$ bất khả quy) và phân tích $5 = (2+i)(2-i)$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Dùng tính PID kết luận $(3)$ cực đại, $(5)$ không cực đại và $|\\mathbb{Z}[i]/(3)| = 9$."
      }
    ]
  },
  {
    "id": "eb-s3-02",
    "slot": 3,
    "points": 3.0,
    "chapter": 5,
    "chapters": [
      3,
      5
    ],
    "source": "Đề K72 Đề 3 & K74CLC (Liên chương Ch. III + V trên Z[i\\sqrt{2}])",
    "title": "Vành $\\mathbb{Z}[i\\sqrt{2}]$: đơn vị, chứng minh vành Euclid, $5$ bất khả quy và trường thương $\\mathbb{Z}[i\\sqrt{2}]/(5)$",
    "statement": "Cho tập hợp $\\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là miền nguyên và tìm tất cả các phần tử khả nghịch của nó; (b) Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là một vành Euclid theo chuẩn $N(a + bi\\sqrt{2}) = a^2 + 2b^2$; (c) Chứng minh $5$ là phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{2}]$; (d) Chứng minh ideal $I = (5)$ là ideal cực đại của $\\mathbb{Z}[i\\sqrt{2}]$ và vành thương $\\mathbb{Z}[i\\sqrt{2}]/(5)$ là một trường.",
    "solutionHint": "(a) $1 \\in \\mathbb{Z}[i\\sqrt{2}]$; hiệu và tích của hai phần tử $a+bi\\sqrt{2}, c+di\\sqrt{2}$ đều thuộc $\\mathbb{Z}[i\\sqrt{2}]$ (vì $(i\\sqrt{2})^2 = -2 \\in \\mathbb{Z}$), nên là vành con có đơn vị của $\\mathbb{C}$, suy ra là miền nguyên.\nPhần tử $u = a + bi\\sqrt{2}$ khả nghịch $\\Leftrightarrow N(u) = a^2 + 2b^2 = 1 \\Leftrightarrow b = 0, a = \\pm 1$, nên $U(\\mathbb{Z}[i\\sqrt{2}]) = \\{1, -1\\}$.\n(b) Với $z_1, z_2 \\in \\mathbb{Z}[i\\sqrt{2}]$ ($z_2 \\neq 0$), viết $z_1/z_2 = u + vi\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $m, n \\in \\mathbb{Z}$ sao cho $|u - m| \\le 1/2, |v - n| \\le 1/2$.\nĐặt $q = m + ni\\sqrt{2}$ và $r = z_1 - qz_2$: ta có $N(r) = N(z_2)((u-m)^2 + 2(v-n)^2) \\le (\\dfrac{1}{4} + 2\\cdot\\dfrac{1}{4})N(z_2) = \\dfrac{3}{4}N(z_2) < N(z_2)$.\nVậy $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid, do đó là vành chính (PID).\n(c) Ta có $N(5) = 25$. Nếu $5 = xy$ với $x, y$ không khả nghịch thì $N(x) = N(y) = 5$, tức $a^2 + 2b^2 = 5$.\nThử $b = 0 \\Rightarrow a^2 = 5$ (loại); $|b| = 1 \\Rightarrow a^2 = 3$ (loại); $|b| \\ge 2 \\Rightarrow 2b^2 \\ge 8 > 5$ (loại).\nPhương trình vô nghiệm nguyên nên $5$ bất khả quy trong $\\mathbb{Z}[i\\sqrt{2}]$.\n(d) Trong miền nguyên chính (PID) $\\mathbb{Z}[i\\sqrt{2}]$, ideal sinh bởi phần tử bất khả quy luôn là ideal cực đại, nên $(5)$ là ideal cực đại.\nDo đó vành thương $\\mathbb{Z}[i\\sqrt{2}]/(5)$ là một trường (gồm $25$ phần tử).",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Chứng minh miền nguyên và tìm đúng $U(\\mathbb{Z}[i\\sqrt{2}]) = \\{\\pm 1\\}$."
      },
      {
        "part": "Ý (b)",
        "pts": 1.0,
        "criteria": "Chứng minh phép chia Euclid với hệ số $\\dfrac{3}{4} < 1$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.7,
        "criteria": "Chứng minh $a^2 + 2b^2 = 5$ vô nghiệm nguyên $\\Rightarrow 5$ bất khả quy."
      },
      {
        "part": "Ý (d)",
        "pts": 0.7,
        "criteria": "Dùng chuỗi ED $\\subset$ PID kết luận $(5)$ cực đại và thương là trường."
      }
    ]
  },
  {
    "id": "eb-s3-03",
    "slot": 3,
    "points": 3.0,
    "chapter": 5,
    "chapters": [
      3,
      5
    ],
    "source": "Đề K73A Ca 1/2, K73K & K75E hè (Liên chương Ch. III + V)",
    "title": "Miền nguyên $\\mathbb{Z}[\\sqrt{10}]$ không Euclid và bài toán không tồn tại UCLN trong $\\mathbb{Z}[i\\sqrt{5}]$",
    "statement": "(a) Chứng minh $\\mathbb{Z}[\\sqrt{10}] = \\{a + b\\sqrt{10} \\mid a, b \\in \\mathbb{Z}\\}$ là miền nguyên nhưng không phải trường; (b) Chứng minh $2$ là phần tử bất khả quy trong $\\mathbb{Z}[\\sqrt{10}]$; (c) Suy ra $\\mathbb{Z}[\\sqrt{10}]$ không phải là vành Euclid (và cũng không là UFD); (d) Chứng minh hai phần tử $6$ và $2 - 2i\\sqrt{5}$ không có ước chung lớn nhất trong $\\mathbb{Z}[i\\sqrt{5}]$.",
    "solutionHint": "(a) $\\mathbb{Z}[\\sqrt{10}]$ là vành con có đơn vị $1$ của $\\mathbb{R}$ nên là miền nguyên. Với chuẩn $N(a+b\\sqrt{10}) = |a^2 - 10b^2|$, ta có $N(2) = 4 \\neq 1$ nên $2$ không khả nghịch $\\Rightarrow$ không là trường.\n(b) Nếu $2 = xy$ không khả nghịch thì $N(x) = N(y) = 2$, tức $a^2 - 10b^2 = \\pm 2 \\Rightarrow a^2 \\equiv \\pm 2 \\pmod 5$.\nVô lí vì số chính phương modulo $5$ chỉ thuộc $\\{0, 1, 4\\}$. Vậy $2$ bất khả quy.\n(c) Ta có $2 \\cdot 5 = 10 = \\sqrt{10}\\cdot\\sqrt{10}$ nên $2 \\mid (\\sqrt{10})^2$, nhưng $2 \\nmid \\sqrt{10}$ trong $\\mathbb{Z}[\\sqrt{10}]$ (vì $\\sqrt{10} = 2(a+b\\sqrt{10}) \\Rightarrow 2b = 1$, vô lí).\nSuy ra $2$ bất khả quy nhưng không nguyên tố, nên $\\mathbb{Z}[\\sqrt{10}]$ không phải UFD, do đó không phải vành Euclid.\n(d) Trong $\\mathbb{Z}[i\\sqrt{5}]$ với chuẩn $N(a+bi\\sqrt{5}) = a^2 + 5b^2$: giả sử tồn tại $d = \\gcd(6, 2 - 2i\\sqrt{5})$.\nVì $d \\mid 6$ ($N=36$) và $d \\mid (2 - 2i\\sqrt{5})$ ($N=24$) nên $N(d) \\mid \\gcd(36, 24) = 12$.\nMặt khác $2$ ($N=4$) và $1 - i\\sqrt{5}$ ($N=6$) đều là ước chung của $6$ và $2 - 2i\\sqrt{5}$, nên $2 \\mid d$ và $(1 - i\\sqrt{5}) \\mid d \\Rightarrow \\operatorname{lcm}(4, 6) = 12 \\mid N(d)$.\nSuy ra $N(d) = 12 \\Leftrightarrow a^2 + 5b^2 = 12$, vô nghiệm nguyên ($b=0 \\Rightarrow a^2=12$; $|b|=1 \\Rightarrow a^2=7$; $|b|\\ge 2 \\Rightarrow 5b^2 \\ge 20$). Mâu thuẫn!",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.5,
        "criteria": "Chứng minh miền nguyên và chỉ ra phần tử khác $0$ không khả nghịch (như $2$)."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Xét cả hai dấu $a^2 - 10b^2 = \\pm 2 \\Rightarrow a^2 \\equiv \\pm 2 \\pmod 5$ vô nghiệm."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Chỉ ra $2 \\mid (\\sqrt{10})^2$ nhưng $2 \\nmid \\sqrt{10}$ $\\Rightarrow$ không UFD $\\Rightarrow$ không ED."
      },
      {
        "part": "Ý (d)",
        "pts": 1.0,
        "criteria": "Kẹp $N(d) \\mid 12$ và $12 \\mid N(d) \\Rightarrow N(d) = 12$, chứng minh $a^2 + 5b^2 = 12$ vô nghiệm."
      }
    ]
  },
  {
    "id": "eb-s3-04",
    "slot": 3,
    "points": 3.0,
    "chapter": 5,
    "chapters": [
      3,
      5
    ],
    "source": "Đề K72 Đề 4 & K74CLC (Liên chương Ch. III + V trên Z[i\\sqrt{3}])",
    "title": "Vành $\\mathbb{Z}[i\\sqrt{3}]$: phân tích không duy nhất, bác bỏ UFD/PID/ED và tính nguyên tố của ideal $(2)$",
    "statement": "Xét vành $\\mathbb{Z}[i\\sqrt{3}] = \\{a + bi\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[i\\sqrt{3}]$ là miền nguyên và tìm tất cả các phần tử khả nghịch của nó; (b) Chứng minh $2$ và $1 + i\\sqrt{3}$ đều là các phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{3}]$; (c) Từ đẳng thức $4 = 2 \\cdot 2 = (1 + i\\sqrt{3})(1 - i\\sqrt{3})$, chứng minh $\\mathbb{Z}[i\\sqrt{3}]$ không phải là vành Gauss (UFD), do đó không phải PID và không phải ED; (d) Hỏi ideal $I = (2)$ có phải là ideal nguyên tố của $\\mathbb{Z}[i\\sqrt{3}]$ không? Giải thích.",
    "solutionHint": "(a) $\\mathbb{Z}[i\\sqrt{3}]$ là vành con có đơn vị $1$ của $\\mathbb{C}$ nên là miền nguyên.\nChuẩn $N(a+bi\\sqrt{3}) = a^2 + 3b^2$: phần tử $u$ khả nghịch $\\Leftrightarrow a^2 + 3b^2 = 1 \\Leftrightarrow u \\in \\{1, -1\\}$.\n(b) Ta có $N(2) = 4$ và $N(1 + i\\sqrt{3}) = 1 + 3 = 4$.\nNếu một phần tử $p$ có $N(p) = 4$ phân tích thành $p = xy$ không khả nghịch thì $N(x) = N(y) = 2$, tức $a^2 + 3b^2 = 2$.\nPhương trình $a^2 + 3b^2 = 2$ vô nghiệm nguyên ($b = 0 \\Rightarrow a^2 = 2$ loại; $|b| \\ge 1 \\Rightarrow 3b^2 \\ge 3 > 2$ loại). Vậy cả $2$ và $1 + i\\sqrt{3}$ (cũng như $1 - i\\sqrt{3}$) đều bất khả quy.\n(c) Ta có $4 = 2 \\cdot 2 = (1 + i\\sqrt{3})(1 - i\\sqrt{3})$ là hai phân tích thành các phần tử bất khả quy.\nVì $U(\\mathbb{Z}[i\\sqrt{3}]) = \\{\\pm 1\\}$, các phần tử liên kết với $2$ chỉ là $\\pm 2$, không trùng với $1 \\pm i\\sqrt{3}$.\nDo đó $4$ có hai phân tích bất khả quy không liên kết $\\Rightarrow \\mathbb{Z}[i\\sqrt{3}]$ không phải UFD, suy ra không phải PID và không phải ED (theo chuỗi ED $\\subset$ PID $\\subset$ UFD).\n(d) Ideal $(2)$ KHÔNG là ideal nguyên tố: ta có $(1 + i\\sqrt{3})(1 - i\\sqrt{3}) = 4 \\in (2)$, nhưng $1 + i\\sqrt{3} \\notin (2)$ và $1 - i\\sqrt{3} \\notin (2)$ (vì $\\dfrac{1 \\pm i\\sqrt{3}}{2} \\notin \\mathbb{Z}[i\\sqrt{3}]$).",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Chứng minh miền nguyên và tìm đúng $U(\\mathbb{Z}[i\\sqrt{3}]) = \\{\\pm 1\\}$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.8,
        "criteria": "Chứng minh $a^2 + 3b^2 = 2$ vô nghiệm nguyên $\\Rightarrow 2$ và $1 + i\\sqrt{3}$ bất khả quy."
      },
      {
        "part": "Ý (c)",
        "pts": 0.8,
        "criteria": "Chỉ ra $2$ không liên kết với $1 \\pm i\\sqrt{3}$ $\\Rightarrow$ không UFD $\\Rightarrow$ không PID, không ED."
      },
      {
        "part": "Ý (d)",
        "pts": 0.8,
        "criteria": "Chỉ ra $(1+i\\sqrt{3})(1-i\\sqrt{3}) \\in (2)$ nhưng từng thừa số không thuộc $(2)$ $\\Rightarrow (2)$ không nguyên tố."
      }
    ]
  },
  {
    "id": "eb-s3-05",
    "slot": 3,
    "points": 3.0,
    "chapter": 3,
    "chapters": [
      3,
      5
    ],
    "source": "Tờ bài tập thầy Lộc & Đề K72–K74 (Vành ma trận & Ideal trên Z[\\sqrt{5}])",
    "title": "Ideal hai phía trong vành ma trận tam giác trên $R$ và ideal chính cực đại $J = (\\sqrt{5})$ trong $\\mathbb{Z}[\\sqrt{5}]$",
    "statement": "(a) Xét vành ma trận $R = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{R}\\right\\}$ và tập $I = \\left\\{\\begin{pmatrix} 0 & b \\\\ 0 & 0 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$: chứng minh $I$ là ideal hai phía của $R$ và $R/I \\cong \\mathbb{R} \\times \\mathbb{R}$; (b) Xét tập $J = \\{5a + b\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\}$ trong vành $\\mathbb{Z}[\\sqrt{5}]$: chứng minh $J$ là ideal của $\\mathbb{Z}[\\sqrt{5}]$ và $\\mathbb{Z}[\\sqrt{5}]/J \\cong \\mathbb{Z}_5$; (c) Suy ra $J$ là ideal cực đại của $\\mathbb{Z}[\\sqrt{5}]$ và chứng minh $J$ là ideal chính $J = (\\sqrt{5})$.",
    "solutionHint": "(a) Xét ánh xạ $\\varphi: R \\to \\mathbb{R} \\times \\mathbb{R}$ đặt $\\varphi\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} = (a, c)$.\nDễ kiểm tra $\\varphi(X + Y) = \\varphi(X) + \\varphi(Y)$, $\\varphi(XY) = (aa', cc') = \\varphi(X)\\varphi(Y)$ và $\\varphi(I_2) = (1, 1)$, nên $\\varphi$ là đồng cấu vành.\n$\\varphi$ toàn ánh (với $(a, c)$ chọn $\\begin{pmatrix} a & 0 \\\\ 0 & c \\end{pmatrix}$) và $\\operatorname{Ker}(\\varphi) = I$.\nVì hạt nhân của đồng cấu vành luôn là ideal hai phía, ta có $I \\trianglelefteq R$ và $R/I \\cong \\mathbb{R} \\times \\mathbb{R}$.\n(b) Xét ánh xạ $\\psi: \\mathbb{Z}[\\sqrt{5}] \\to \\mathbb{Z}_5$ đặt $\\psi(m + n\\sqrt{5}) = \\overline{m} \\pmod 5$.\nKiểm tra đồng cấu: $\\psi((m_1 + n_1\\sqrt{5})(m_2 + n_2\\sqrt{5})) = \\psi((m_1 m_2 + 5 n_1 n_2) + (m_1 n_2 + m_2 n_1)\\sqrt{5}) = \\overline{m_1 m_2 + 5 n_1 n_2} = \\overline{m_1}\\,\\overline{m_2} = \\psi(x)\\psi(y)$ (và cộng tính hiển nhiên).\n$\\psi$ toàn ánh (vì $\\psi(m) = \\overline{m}$) và $\\operatorname{Ker}(\\psi) = \\{m + n\\sqrt{5} \\mid 5 \\mid m\\} = \\{5a + b\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\} = J$.\nSuy ra $J$ là ideal của $\\mathbb{Z}[\\sqrt{5}]$ và theo Định lí đẳng cấu vành thứ nhất, $\\mathbb{Z}[\\sqrt{5}]/J \\cong \\mathbb{Z}_5$.\n(c) Vì $5$ nguyên tố nên $\\mathbb{Z}_5$ là trường, kéo theo $J$ là ideal cực đại của $\\mathbb{Z}[\\sqrt{5}]$.\nTa có $5a + b\\sqrt{5} = \\sqrt{5}(b + a\\sqrt{5}) \\in (\\sqrt{5})$, ngược lại $(b + a\\sqrt{5})\\sqrt{5} = 5a + b\\sqrt{5} \\in J$. Vậy $J = (\\sqrt{5})$ là ideal chính.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 1.0,
        "criteria": "Dùng toàn cấu $\\varphi(X) = (a, c)$ chứng minh $I$ là ideal hai phía và $R/I \\cong \\mathbb{R} \\times \\mathbb{R}$."
      },
      {
        "part": "Ý (b)",
        "pts": 1.0,
        "criteria": "Dựng toàn cấu $\\psi(m+n\\sqrt{5}) = \\overline{m}$, tính $\\operatorname{Ker}\\psi = J$ và suy ra $\\mathbb{Z}[\\sqrt{5}]/J \\cong \\mathbb{Z}_5$."
      },
      {
        "part": "Ý (c)",
        "pts": 1.0,
        "criteria": "Từ $\\mathbb{Z}_5$ là trường suy ra $J$ cực đại (0,5đ) và chứng minh $J = (\\sqrt{5})$ (0,5đ)."
      }
    ]
  },
  {
    "id": "eb-s3-06",
    "slot": 3,
    "points": 3.0,
    "chapter": 3,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Đề K72–K74 & Tờ bài tập CLC (Liên chương Ch. III + V + VI)",
    "title": "Hai ideal cực đại phân biệt ($IJ = I \\cap J$ không nguyên tố), miền nguyên hữu hạn là trường và $(2, x)$ trong $\\mathbb{Z}[x]$",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. (a) Chứng minh nếu $I, J$ là hai ideal cực đại phân biệt của $A$ thì $I + J = A$ và $IJ = I \\cap J$; (b) Chứng minh tích $IJ$ ở ý (a) KHÔNG phải là ideal nguyên tố của $A$; (c) Chứng minh mọi miền nguyên hữu hạn đều là một trường; (d) Xét ideal $M = (2, x)$ trong vành đa thức $\\mathbb{Z}[x]$: chứng minh $M$ là ideal cực đại nhưng KHÔNG là ideal chính, từ đó suy ra $\\mathbb{Z}[x]$ không phải PID.",
    "solutionHint": "(a) Vì $I, J$ cực đại phân biệt nên $I \\subsetneq I + J \\trianglelefteq A \\Rightarrow I + J = A$.\nSuy ra tồn tại $x \\in I, y \\in J$ sao cho $x + y = 1$. Luôn có $IJ \\subseteq I \\cap J$.\nNgược lại, với mọi $z \\in I \\cap J$: $z = z\\cdot 1 = zx + zy \\in JI + IJ = IJ$. Vậy $IJ = I \\cap J$.\n(b) Vì $I, J$ cực đại phân biệt nên $I \\not\\subseteq J$ và $J \\not\\subseteq I$: chọn $a \\in I \\setminus J$ và $b \\in J \\setminus I$.\nTa có $ab \\in IJ$, nhưng $a \\notin I \\cap J = IJ$ (vì $a \\notin J$) và $b \\notin I \\cap J = IJ$ (vì $b \\notin I$). Vậy $IJ$ không nguyên tố.\n(c) Giả sử $D$ là miền nguyên hữu hạn và lấy $a \\in D \\setminus \\{0\\}$. Xét ánh xạ $L_a: D \\to D$ đặt $L_a(x) = ax$.\nVì $D$ là miền nguyên và $a \\neq 0$ nên $ax = ay \\Rightarrow a(x - y) = 0 \\Rightarrow x = y$, tức $L_a$ đơn ánh.\nDo $D$ hữu hạn nên $L_a$ cũng toàn ánh: tồn tại $b \\in D$ sao cho $ab = 1$. Vậy mọi phần tử khác $0$ đều khả nghịch $\\Rightarrow D$ là trường.\n(d) Xét toàn cấu vành $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_2$ đặt $\\varphi(f(x)) = \\overline{f(0)} \\pmod 2$: có $\\operatorname{Ker}(\\varphi) = \\{f \\in \\mathbb{Z}[x] \\mid 2 \\mid f(0)\\} = (2, x) = M$.\nDo đó $\\mathbb{Z}[x]/M \\cong \\mathbb{Z}_2$ (trường) $\\Rightarrow M$ cực đại.\nGiả sử $M = (g(x))$: từ $g \\mid 2$ suy ra $g = \\pm 1$ hoặc $\\pm 2$. Nếu $g = \\pm 1$ thì $1 \\in M$ (vô lí vì $M \\neq \\mathbb{Z}[x]$); nếu $g = \\pm 2$ thì $2 \\mid x$ (vô lí). Vậy $M$ không chính $\\Rightarrow \\mathbb{Z}[x]$ không là PID.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.75,
        "criteria": "Chứng minh $I + J = A$, chọn $x + y = 1$ để chứng minh $I \\cap J \\subseteq IJ$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.75,
        "criteria": "Chọn $a \\in I \\setminus J, b \\in J \\setminus I$ để chỉ ra $ab \\in IJ$ nhưng $a, b \\notin IJ$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.75,
        "criteria": "Dùng phép nhân $L_a(x) = ax$ đơn ánh trên tập hữu hạn $\\Rightarrow$ toàn ánh $\\Rightarrow \\exists b: ab = 1$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.75,
        "criteria": "Chứng minh $\\mathbb{Z}[x]/(2, x) \\cong \\mathbb{Z}_2$ ($M$ cực đại) và phản chứng $M$ không chính."
      }
    ]
  },
  {
    "id": "eb-s4-01",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Đề K72 Đề 3 Câu 3 (Liên chương Ch. III + V + VI mẫu mực)",
    "title": "Đa thức $p(x) = x^3 + 4x + 2$ bất khả quy trên $\\mathbb{Q}$ và chứng minh $\\mathbb{Q}[u] \\cong \\mathbb{Q}[x]/(p(x))$ là trường",
    "statement": "Trong $\\mathbb{Q}[x]$, cho $p(x) = x^3 + 4x + 2$. Gọi $u \\in \\mathbb{C}$ là một nghiệm của $p(x)$ và đặt $\\mathbb{Q}[u] = \\{f(u) \\mid f(x) \\in \\mathbb{Q}[x]\\}$. Chứng minh rằng: (a) $p(x)$ bất khả quy trên $\\mathbb{Q}$; (b) $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$; (c) Tồn tại toàn cấu vành $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}[u]$ có $\\operatorname{Ker}(\\varphi) = (p(x))$; (d) $\\mathbb{Q}[u]$ là một trường.",
    "solutionHint": "(a) Áp dụng tiêu chuẩn Eisenstein với số nguyên tố $q = 2$ cho $p(x) = x^3 + 0x^2 + 4x + 2 \\in \\mathbb{Z}[x]$: $2 \\nmid 1$, $2 \\mid 0, 4, 2$ và $2^2 = 4 \\nmid 2$. Vậy $p(x)$ bất khả quy trên $\\mathbb{Q}$.\n(b) $0 = 0(u), 1 = 1(u) \\in \\mathbb{Q}[u]$; với $f(u), g(u) \\in \\mathbb{Q}[u]$ ta có $f(u) - g(u) = (f-g)(u) \\in \\mathbb{Q}[u]$ và $f(u)g(u) = (fg)(u) \\in \\mathbb{Q}[u]$, nên $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$.\n(c) Xét ánh xạ tính giá trị $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}[u],\\; f(x) \\mapsto f(u)$: hiển nhiên là toàn cấu vành.\nVì $p(u) = 0$ nên $(p(x)) \\subseteq \\operatorname{Ker}(\\varphi)$. Ngược lại, với $f \\in \\operatorname{Ker}(\\varphi)$, chia Euclid $f = pq + r$ ($r = 0$ hoặc $\\deg r < 3$).\nNếu $r \\neq 0$ thì vì $p$ bất khả quy và $\\deg r < \\deg p$ nên $\\gcd(p, r) = 1 \\Rightarrow \\exists s, t \\in \\mathbb{Q}[x]: sp + tr = 1$. Thay $x = u$ được $0 = 1$ (vô lí). Suy ra $r = 0$, tức $\\operatorname{Ker}(\\varphi) = (p(x))$.\n(d) Theo Định lí đẳng cấu vành thứ nhất, $\\mathbb{Q}[x]/(p(x)) \\cong \\mathbb{Q}[u]$.\nVì $\\mathbb{Q}[x]$ là PID và $p(x)$ bất khả quy nên $(p(x))$ là ideal cực đại $\\Rightarrow \\mathbb{Q}[x]/(p(x))$ là trường $\\Rightarrow \\mathbb{Q}[u]$ là trường.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.5,
        "criteria": "Áp dụng đúng tiêu chuẩn Eisenstein với $q = 2$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.5,
        "criteria": "Kiểm tra tiêu chuẩn vành con cho $\\mathbb{Q}[u] \\subseteq \\mathbb{C}$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.5,
        "criteria": "Chứng minh $\\varphi(f) = f(u)$ là toàn cấu vành và $\\operatorname{Ker}\\varphi = (p(x))$."
      },
      {
        "part": "Ý (d)",
        "pts": 0.5,
        "criteria": "Dùng $\\mathbb{Q}[x]$ PID và $p(x)$ bất khả quy suy ra $(p(x))$ cực đại $\\Rightarrow \\mathbb{Q}[u]$ là trường."
      }
    ]
  },
  {
    "id": "eb-s4-02",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Đề K72 Đề 4 & K73A Ca 1 (Liên chương Ch. III + V + VI trên R[x])",
    "title": "Vành chính $\\mathbb{R}[x]$, ideal cực đại $(ax^2 + bx + c)$ và phân loại thương $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}, \\mathbb{C}$",
    "statement": "Xét vành đa thức $\\mathbb{R}[x]$. (a) Chứng minh $\\mathbb{R}[x]$ là một vành chính (PID); (b) Tìm điều kiện của $a, b, c \\in \\mathbb{R}$ ($a \\neq 0$) để ideal $I = (ax^2 + bx + c)$ là ideal cực đại trong $\\mathbb{R}[x]$ (và hỏi trong $\\mathbb{C}[x]$ ideal này có bao giờ cực đại không?); (c) Chứng minh với mọi ideal cực đại $\\mathfrak{m}$ của $\\mathbb{R}[x]$, vành thương $\\mathbb{R}[x]/\\mathfrak{m}$ đẳng cấu với $\\mathbb{R}$ hoặc $\\mathbb{C}$.",
    "solutionHint": "(a) Nếu $I = \\{0\\}$ thì $I = (0)$. Nếu $I \\neq \\{0\\}$, chọn $g(x) \\in I \\setminus \\{0\\}$ có bậc nhỏ nhất.\nVới mọi $f \\in I$, chia Euclid $f = gq + r$ ($r = 0$ hoặc $\\deg r < \\deg g$). Vì $r = f - gq \\in I$ nên theo tính cực tiểu bậc của $g$, bắt buộc $r = 0 \\Rightarrow f \\in (g)$. Vậy $I = (g)$, nên $\\mathbb{R}[x]$ là PID.\n(b) Vì $\\mathbb{R}[x]$ là PID nên $(ax^2 + bx + c)$ cực đại $\\Leftrightarrow ax^2 + bx + c$ bất khả quy trên $\\mathbb{R} \\Leftrightarrow$ không có nghiệm thực $\\Leftrightarrow \\Delta = b^2 - 4ac < 0$.\nTrong $\\mathbb{C}[x]$, theo Định lí cơ bản của Đại số, mọi đa thức bậc $2$ đều có nghiệm phức nên phân tích được thành tích hai nhân tử bậc $1$; do đó $(ax^2 + bx + c)$ KHÔNG BAO GIỜ là ideal cực đại của $\\mathbb{C}[x]$.\n(c) Vì $\\mathbb{R}[x]$ là PID nên $\\mathfrak{m} = (p(x))$ với $p(x)$ bất khả quy trên $\\mathbb{R}$, suy ra $\\deg p = 1$ hoặc $\\deg p = 2$ ($\\Delta < 0$).\n• Nếu $p(x) = x - \\alpha$ ($\\alpha \\in \\mathbb{R}$): toàn cấu $\\varphi(f) = f(\\alpha)$ từ $\\mathbb{R}[x] \\to \\mathbb{R}$ có $\\operatorname{Ker}\\varphi = (x - \\alpha)$, nên $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$.\n• Nếu $\\deg p = 2, \\Delta < 0$: gọi $z_0 \\in \\mathbb{C} \\setminus \\mathbb{R}$ là một nghiệm phức của $p(x)$. Toàn cấu $\\psi: \\mathbb{R}[x] \\to \\mathbb{C},\\; f \\mapsto f(z_0)$ có $\\operatorname{Ker}\\psi = (p(x))$ (do $p$ bất khả quy bậc 2), nên $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{C}$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Chứng minh $\\mathbb{R}[x]$ là PID bằng phần tử bậc nhỏ nhất và phép chia Euclid."
      },
      {
        "part": "Ý (b)",
        "pts": 0.6,
        "criteria": "Nêu đúng $\\Delta < 0$ trong $\\mathbb{R}[x]$ và giải thích không bao giờ cực đại trong $\\mathbb{C}[x]$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.8,
        "criteria": "Phân loại $\\deg p = 1$ (thương $\\cong \\mathbb{R}$) và $\\deg p = 2, \\Delta < 0$ (thương $\\cong \\mathbb{C}$) qua toàn cấu tính giá trị."
      }
    ]
  },
  {
    "id": "eb-s4-03",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Đề K72–K74 (Đổi biến Eisenstein, phân tích nhân tử & vành thương)",
    "title": "Đổi biến Eisenstein cho $\\Phi_5(x)$, phân tích $x^4 + 4$ trên $\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ và tính chất của $\\mathbb{Q}[x]/(x^4 + 4)$",
    "statement": "(a) Chứng minh đa thức $f(x) = x^4 + x^3 + x^2 + x + 1$ bất khả quy trên $\\mathbb{Q}[x]$; (b) Phân tích đa thức $g(x) = x^4 + 4$ thành tích các đa thức bất khả quy trên $\\mathbb{Q}[x]$, $\\mathbb{R}[x]$ và $\\mathbb{C}[x]$; (c) Vành thương $\\mathbb{Q}[x]/(x^4 + 4)$ có phải là một trường hoặc miền nguyên không? Còn $\\mathbb{Q}[x]/(f(x))$ thì sao? Giải thích.",
    "solutionHint": "(a) Đổi biến $x = y + 1$: vì $f(x) = \\dfrac{x^5 - 1}{x - 1}$ nên $f(y + 1) = \\dfrac{(y + 1)^5 - 1}{y} = y^4 + 5y^3 + 10y^2 + 10y + 5$.\nÁp dụng tiêu chuẩn Eisenstein với $p = 5$: $5 \\nmid 1$, $5 \\mid 5, 10, 10, 5$ và $25 \\nmid 5$, nên $f(y + 1)$ bất khả quy trên $\\mathbb{Q}[y]$.\nVì phép đổi biến $x = y + 1$ là tự đẳng cấu của $\\mathbb{Q}[x]$, suy ra $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$.\n(b) Dùng hằng đẳng thức Sophie Germain:\n$x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.\n• Trên $\\mathbb{Q}[x]$ và $\\mathbb{R}[x]$: cả hai tam thức bậc $2$ đều có $\\Delta' = 1 - 2 = -1 < 0$ (vô nghiệm thực), nên đều bất khả quy trên $\\mathbb{R}[x]$ (và do đó trên $\\mathbb{Q}[x]$). Phân tích là $(x^2 - 2x + 2)(x^2 + 2x + 2)$.\n• Trên $\\mathbb{C}[x]$: $x^2 - 2x + 2 = (x - 1 - i)(x - 1 + i)$ và $x^2 + 2x + 2 = (x + 1 - i)(x + 1 + i)$, nên $x^4 + 4 = (x - 1 - i)(x - 1 + i)(x + 1 - i)(x + 1 + i)$.\n(c) Vì $x^4 + 4$ khả quy trên $\\mathbb{Q}[x]$ nên $(x^4 + 4)$ không nguyên tố, không cực đại: $\\overline{x^2 - 2x + 2} \\cdot \\overline{x^2 + 2x + 2} = \\overline{0}$ là các ước của $0$, nên $\\mathbb{Q}[x]/(x^4 + 4)$ KHÔNG là miền nguyên (và không là trường).\nNgược lại, vì $f(x)$ bất khả quy trong PID $\\mathbb{Q}[x]$ nên $(f(x))$ cực đại $\\Rightarrow \\mathbb{Q}[x]/(f(x))$ là một trường.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.7,
        "criteria": "Đổi biến $x = y + 1$ ra $y^4 + 5y^3 + 10y^2 + 10y + 5$ và áp dụng Eisenstein $p = 5$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.7,
        "criteria": "Phân tích đúng trên $\\mathbb{Q}[x], \\mathbb{R}[x]$ (kiểm tra $\\Delta' < 0$) và trên $\\mathbb{C}[x]$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.6,
        "criteria": "Giải thích đúng $\\mathbb{Q}[x]/(x^4+4)$ có ước của $0$ (không miền nguyên/trường) còn $\\mathbb{Q}[x]/(f(x))$ là trường."
      }
    ]
  },
  {
    "id": "eb-s4-04",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Đề K72 Đề 4 Câu 4a & K74CLC (Liên chương Ch. III + V + VI)",
    "title": "Điều kiện ideal $(a, x)$ chính trong $A[x]$, đặc trưng $A[x]$ là PID $\\Leftrightarrow A$ là trường, và phân cấp $\\mathbb{Z}[x], \\mathbb{Q}[x, y]$",
    "statement": "Cho $A$ là một miền nguyên và $a \\in A$. (a) Chứng minh rằng ideal $I = (a, x)$ là ideal chính của $A[x]$ khi và chỉ khi $a = 0$ hoặc $a$ khả nghịch trong $A$; (b) Từ ý (a), chứng minh $A[x]$ là vành chính (PID) khi và chỉ khi $A$ là một trường; (c) Giải thích vì sao $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x, y]$ là các vành Gauss (UFD) nhưng KHÔNG phải PID và KHÔNG phải vành Euclid.",
    "solutionHint": "(a) Chiều $(\\Leftarrow)$: nếu $a = 0$ thì $(0, x) = (x)$ là ideal chính; nếu $a \\in U(A)$ thì $1 = a^{-1}a \\in (a, x) \\Rightarrow (a, x) = (1) = A[x]$ là ideal chính.\nChiều $(\\Rightarrow)$: giả sử $a \\neq 0$, $a \\notin U(A)$ nhưng $(a, x) = (g(x))$ với $g \\in A[x]$.\nVì $g \\mid a$ trong $A[x]$ và $A$ là miền nguyên nên $\\deg g = 0$, tức $g = c \\in A \\setminus \\{0\\}$.\nLại có $c \\mid x$ trong $A[x]$, tức $x = c \\cdot h(x)$ với $h(x) = b_1 x + b_0 \\Rightarrow c b_1 = 1 \\Rightarrow c \\in U(A)$.\nSuy ra $1 \\in (c) = (a, x)$, nên tồn tại $u, v \\in A[x]$ sao cho $1 = a u(x) + x v(x)$. Thay $x = 0$ được $1 = a u(0) \\Rightarrow a \\in U(A)$, mâu thuẫn!\n(b) Nếu $A$ là trường thì $A[x]$ có phép chia Euclid theo bậc nên là ED $\\Rightarrow$ PID.\nNgược lại, nếu $A[x]$ là PID thì với mọi $a \\in A \\setminus \\{0\\}$, ideal $(a, x)$ phải là ideal chính; theo ý (a) suy ra $a \\in U(A)$. Vậy $A$ là trường.\n(c) Theo định lí Gauss (nếu $D$ là UFD thì $D[x]$ là UFD): $\\mathbb{Z}$ và $\\mathbb{Q}$ là UFD $\\Rightarrow \\mathbb{Z}[x]$ và $\\mathbb{Q}[x, y] = (\\mathbb{Q}[x])[y]$ đều là UFD.\nTuy nhiên $\\mathbb{Z}$ và $\\mathbb{Q}[x]$ đều KHÔNG phải trường (ví dụ $2 \\notin U(\\mathbb{Z})$ và $x \\notin U(\\mathbb{Q}[x])$), nên theo ý (b) cả $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x, y]$ đều KHÔNG là PID (các ideal $(2, x)$ và $(x, y)$ không chính), do đó cũng KHÔNG là vành Euclid.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.8,
        "criteria": "Chứng minh cả 2 chiều; ở chiều $(\\Rightarrow)$ dùng bậc suy ra $g = c \\in A$, rồi $c \\mid x \\Rightarrow c \\in U(A) \\Rightarrow 1 = au(0)$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.6,
        "criteria": "Kết nối ý (a) suy ra $A$ trường $\\Leftrightarrow A[x]$ là PID."
      },
      {
        "part": "Ý (c)",
        "pts": 0.6,
        "criteria": "Dùng định lí Gauss cho UFD và áp dụng ý (b) bác bỏ PID/ED cho $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x, y]$."
      }
    ]
  },
  {
    "id": "eb-s4-05",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      5,
      6
    ],
    "source": "Tờ bài tập thầy Lộc & Đề K72–K74 (Họ ideal đa thức & Q[\\sqrt[3]{2}])",
    "title": "Họ ideal $B = \\{f \\in R[x] \\mid f(0) \\in I\\}$, xét $B_1, B_2$ trong $\\mathbb{Z}[x]$ và trường con $\\mathbb{Q}[\\sqrt[3]{2}]$",
    "statement": "(a) Cho $I$ là ideal của vành giao hoán có đơn vị $R$ và đặt $B = \\{f(x) \\in R[x] \\mid f(0) \\in I\\}$. Chứng minh $B$ là ideal của $R[x]$ và $R[x]/B \\cong R/I$; (b) Áp dụng ý (a) để xác định tính nguyên tố và tính cực đại của $B_1 = \\{f \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\}$ và $B_2 = \\{f \\in \\mathbb{Z}[x] \\mid 6 \\mid f(0)\\}$ trong $\\mathbb{Z}[x]$; (c) Chứng minh $\\mathbb{Q}[\\sqrt[3]{2}] = \\{a + b\\sqrt[3]{2} + c\\sqrt[3]{4} \\mid a, b, c \\in \\mathbb{Q}\\}$ là một trường con của $\\mathbb{R}$ bằng cách xét thương $\\mathbb{Q}[x]/(x^3 - 2)$.",
    "solutionHint": "(a) Xét ánh xạ $\\varphi: R[x] \\to R/I$ đặt $\\varphi(f(x)) = f(0) + I$.\nVới mọi $f, g \\in R[x]$: $\\varphi(f+g) = (f(0)+g(0)) + I = \\varphi(f) + \\varphi(g)$ và $\\varphi(fg) = f(0)g(0) + I = \\varphi(f)\\varphi(g)$, nên $\\varphi$ là đồng cấu vành.\n$\\varphi$ toàn ánh (với $r + I \\in R/I$, chọn đa thức hằng $r \\in R[x]$) và $\\operatorname{Ker}(\\varphi) = \\{f \\in R[x] \\mid f(0) \\in I\\} = B$.\nSuy ra $B$ là ideal của $R[x]$ và theo Định lí đẳng cấu vành thứ nhất, $R[x]/B \\cong R/I$.\n(b) Áp dụng với $R = \\mathbb{Z}$:\n• Với $B_1$ ($I = 3\\mathbb{Z}$): $\\mathbb{Z}[x]/B_1 \\cong \\mathbb{Z}/3\\mathbb{Z} = \\mathbb{Z}_3$ là trường, nên $B_1$ là ideal cực đại (và do đó là ideal nguyên tố).\n• Với $B_2$ ($I = 6\\mathbb{Z}$): $\\mathbb{Z}[x]/B_2 \\cong \\mathbb{Z}_6$ có ước của $0$ ($\\overline{2}\\cdot\\overline{3} = \\overline{0}$), không là miền nguyên, nên $B_2$ KHÔNG nguyên tố và KHÔNG cực đại.\n(c) Đa thức $p(x) = x^3 - 2$ bất khả quy trên $\\mathbb{Q}$ (Eisenstein với $q = 2$). Vì $\\mathbb{Q}[x]$ là PID nên $(x^3 - 2)$ cực đại và $\\mathbb{Q}[x]/(x^3 - 2)$ là trường.\nXét đồng cấu $\\psi: \\mathbb{Q}[x] \\to \\mathbb{R}$ đặt $\\psi(f(x)) = f(\\sqrt[3]{2})$: vì $p(x)$ bất khả quy và $p(\\sqrt[3]{2}) = 0$ nên $\\operatorname{Ker}(\\psi) = (x^3 - 2)$, và $\\operatorname{Im}(\\psi) = \\{a + b\\sqrt[3]{2} + c\\sqrt[3]{4} \\mid a, b, c \\in \\mathbb{Q}\\} = \\mathbb{Q}[\\sqrt[3]{2}]$ (do mọi đa thức chia cho $x^3 - 2$ đều có dư bậc $\\le 2$).\nVậy $\\mathbb{Q}[\\sqrt[3]{2}] \\cong \\mathbb{Q}[x]/(x^3 - 2)$ là một trường con của $\\mathbb{R}$.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.6,
        "criteria": "Dựng toàn cấu $\\varphi(f) = f(0) + I$, tính $\\operatorname{Ker}\\varphi = B$ và suy ra $R[x]/B \\cong R/I$."
      },
      {
        "part": "Ý (b)",
        "pts": 0.6,
        "criteria": "Kết luận đúng $B_1$ cực đại (và nguyên tố) nhờ $\\mathbb{Z}_3$ trường; $B_2$ không nguyên tố/cực đại nhờ $\\mathbb{Z}_6$ có ước của $0$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.8,
        "criteria": "Dùng Eisenstein $q = 2$ cho $x^3 - 2$ và đẳng cấu $\\mathbb{Q}[x]/(x^3 - 2) \\cong \\mathbb{Q}[\\sqrt[3]{2}]$ suy ra trường."
      }
    ]
  },
  {
    "id": "eb-s4-06",
    "slot": 4,
    "points": 2.0,
    "chapter": 6,
    "chapters": [
      3,
      6
    ],
    "source": "Đề K74CLC (Phân loại 9–10 · Liên chương Ch. III + VI)",
    "title": "Vành thương $A[x]/I[x] \\cong (A/I)[x]$, Eisenstein bậc 5 và ideal cực đại trong $\\mathbb{R}[x_1, \\dots, x_n]$",
    "statement": "(a) Cho $I$ là ideal của vành giao hoán có đơn vị $A$. Chứng minh $A[x]/I[x] \\cong (A/I)[x]$, từ đó suy ra nếu $I$ là ideal nguyên tố của $A$ thì $I[x]$ là ideal nguyên tố của $A[x]$ (hỏi $I$ cực đại có kéo theo $I[x]$ cực đại không?); (b) Chứng minh đa thức $f(x) = x^5 - 6x^3 + 12x^2 - 18x + 6$ bất khả quy trên $\\mathbb{Q}[x]$; (c) Chứng minh với mọi $(a_1, \\dots, a_n) \\in \\mathbb{R}^n$, ideal $\\mathfrak{m} = (x_1 - a_1, \\dots, x_n - a_n)$ là ideal cực đại của vành đa thức $n$ biến $\\mathbb{R}[x_1, \\dots, x_n]$.",
    "solutionHint": "(a) Xét ánh xạ $\\varphi: A[x] \\to (A/I)[x]$ đặt $\\varphi(\\sum c_k x^k) = \\sum (c_k + I) x^k$.\nDễ kiểm tra $\\varphi$ là toàn cấu vành với $\\operatorname{Ker}(\\varphi) = \\{\\sum c_k x^k \\mid c_k \\in I,\\; \\forall k\\} = I[x]$. Suy ra $A[x]/I[x] \\cong (A/I)[x]$.\nNếu $I$ nguyên tố thì $A/I$ là miền nguyên $\\Rightarrow (A/I)[x]$ là miền nguyên $\\Rightarrow I[x]$ là ideal nguyên tố của $A[x]$.\nTuy nhiên $I$ cực đại KHÔNG kéo theo $I[x]$ cực đại: khi $I$ cực đại thì $K = A/I$ là trường, nhưng $K[x]$ không phải trường (phần tử $x$ không khả nghịch trong $K[x]$), nên $I[x]$ không cực đại.\n(b) Áp dụng tiêu chuẩn Eisenstein với $p = 3$ (hoặc $p = 2$): với $p = 3$, ta có $3 \\nmid 1$, $3 \\mid 0, -6, 12, -18, 6$ và $3^2 = 9 \\nmid 6$. Vậy $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$.\n(c) Xét ánh xạ tính giá trị $\\psi: \\mathbb{R}[x_1, \\dots, x_n] \\to \\mathbb{R}$ đặt $\\psi(P(x_1, \\dots, x_n)) = P(a_1, \\dots, a_n)$.\n$\\psi$ là toàn cấu vành (vì $\\psi(c) = c$ với mọi hằng số $c \\in \\mathbb{R}$).\nRõ ràng $\\mathfrak{m} \\subseteq \\operatorname{Ker}(\\psi)$. Ngược lại, bằng cách khai triển theo $y_k = x_k - a_k$, mọi đa thức $P(x_1, \\dots, x_n)$ đều viết được dưới dạng $P(a_1, \\dots, a_n) + \\sum_{k=1}^n (x_k - a_k) Q_k$.\nNếu $P \\in \\operatorname{Ker}(\\psi)$ thì $P(a_1, \\dots, a_n) = 0 \\Rightarrow P \\in \\mathfrak{m}$. Vậy $\\operatorname{Ker}(\\psi) = \\mathfrak{m}$, suy ra $\\mathbb{R}[x_1, \\dots, x_n]/\\mathfrak{m} \\cong \\mathbb{R}$ (trường) $\\Rightarrow \\mathfrak{m}$ là ideal cực đại.",
    "rubric": [
      {
        "part": "Ý (a)",
        "pts": 0.7,
        "criteria": "Chứng minh $A[x]/I[x] \\cong (A/I)[x]$, suy ra $I[x]$ nguyên tố và giải thích vì sao $I$ cực đại không kéo theo $I[x]$ cực đại."
      },
      {
        "part": "Ý (b)",
        "pts": 0.5,
        "criteria": "Áp dụng tiêu chuẩn Eisenstein với $p = 2$ hoặc $p = 3$."
      },
      {
        "part": "Ý (c)",
        "pts": 0.8,
        "criteria": "Dựng toàn cấu $\\psi(P) = P(a_1,\\dots,a_n)$, chứng minh $\\operatorname{Ker}\\psi = \\mathfrak{m}$ và suy ra thương $\\cong \\mathbb{R}$."
      }
    ]
  },
{
  "id": "eb-s1-07",
  "slot": 1,
  "points": 2.0,
  "chapter": 1,
  "chapters": [
    1,
    3
  ],
  "source": "Chuẩn K72–K74 (Liên chương Ch. I + III: Xây dựng trường thương Q)",
  "title": "Quan hệ tương đương trên $\\mathbb{Z} \\times \\mathbb{Z}^*$ và xây dựng trường số hữu tỉ $\\mathbb{Q}$",
  "statement": "Trên tập $X = \\mathbb{Z} \\times \\mathbb{Z}^*$ (với $\\mathbb{Z}^* = \\mathbb{Z} \\setminus \\{0\\}$), xét quan hệ $\\sim$ xác định bởi $(a, b) \\sim (c, d) \\Leftrightarrow ad = bc$. (a) Chứng minh $\\sim$ là một quan hệ tương đương trên $X$; (b) Trên tập thương $X/{\\sim}$, chứng minh hai phép toán $\\overline{(a, b)} + \\overline{(c, d)} := \\overline{(ad + bc, bd)}$ và $\\overline{(a, b)} \\cdot \\overline{(c, d)} := \\overline{(ac, bd)}$ xác định tốt (không phụ thuộc cách chọn đại diện); (c) Chứng minh $(X/{\\sim}, +, \\cdot)$ là một trường đẳng cấu với $\\mathbb{Q}$ và chỉ ra đơn cấu vành nhúng $\\mathbb{Z} \\hookrightarrow X/{\\sim}$.",
  "solutionHint": "(a) Kiểm tra 3 tính chất của quan hệ tương đương:\n• Phản xạ: $ab = ba$ nên $(a, b) \\sim (a, b)$.\n• Đối xứng: $(a, b) \\sim (c, d) \\Rightarrow ad = bc \\Rightarrow cb = da \\Rightarrow (c, d) \\sim (a, b)$.\n• Bắc cầu: nếu $ad = bc$ và $cf = de$ ($b, d, f \\neq 0$) thì $adf = bcf = bde \\Rightarrow d(af - be) = 0$. Vì $d \\neq 0$ và $\\mathbb{Z}$ là miền nguyên nên $af = be$, tức $(a, b) \\sim (e, f)$.\n(b) Giả sử $(a, b) \\sim (a', b')$ và $(c, d) \\sim (c', d')$, tức $ab' = ba'$ và $cd' = dc'$.\n• Phép cộng: $(ad + bc)b'd' = (ab')dd' + (cd')bb' = (ba')dd' + (dc')bb' = (a'd' + b'c')bd$, nên $(ad + bc, bd) \\sim (a'd' + b'c', b'd')$.\n• Phép nhân: $(ac)(b'd') = (ab')(cd') = (ba')(dc') = (a'c')(bd)$, nên $(ac, bd) \\sim (a'c', b'd')$.\nVậy cả hai phép toán đều xác định tốt (và $bd \\neq 0$ vì $b, d \\neq 0$).\n(c) Xét ánh xạ $\\Phi: X/{\\sim} \\to \\mathbb{Q}$ đặt $\\Phi(\\overline{(a, b)}) = \\dfrac{a}{b}$.\nÁnh xạ xác định tốt và đơn ánh vì $\\dfrac{a}{b} = \\dfrac{c}{d} \\Leftrightarrow ad = bc \\Leftrightarrow \\overline{(a, b)} = \\overline{(c, d)}$; hiển nhiên toàn ánh lên $\\mathbb{Q}$.\nHơn nữa $\\Phi(\\overline{(a,b)} + \\overline{(c,d)}) = \\dfrac{ad+bc}{bd} = \\dfrac{a}{b} + \\dfrac{c}{d}$ và $\\Phi(\\overline{(a,b)}\\cdot\\overline{(c,d)}) = \\dfrac{ac}{bd} = \\dfrac{a}{b}\\cdot\\dfrac{c}{d}$, nên $\\Phi$ là đẳng cấu vành $\\Rightarrow X/{\\sim} \\cong \\mathbb{Q}$ là trường.\nĐơn cấu nhúng $i: \\mathbb{Z} \\hookrightarrow X/{\\sim}$ cho bởi $i(n) = \\overline{(n, 1)}$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.5,
      "criteria": "Chứng minh phản xạ, đối xứng, bắc cầu (chú ý lập luận $d \\neq 0$ để khử $d$ ở tính bắc cầu)."
    },
    {
      "part": "Ý (b)",
      "pts": 0.75,
      "criteria": "Chứng minh cả phép cộng và phép nhân không phụ thuộc đại diện."
    },
    {
      "part": "Ý (c)",
      "pts": 0.75,
      "criteria": "Dựng đẳng cấu $\\Phi(\\overline{(a,b)}) = a/b$ suy ra trường $\\cong \\mathbb{Q}$ và chỉ rõ phép nhúng $n \\mapsto \\overline{(n, 1)}$."
    }
  ]
},
{
  "id": "eb-s1-08",
  "slot": 1,
  "points": 2.0,
  "chapter": 3,
  "chapters": [
    2,
    3
  ],
  "source": "Chuẩn K72–K74 (Liên chương Ch. II + III: Thặng dư Trung Hoa trên Z_6 vs Z_4)",
  "title": "Vành tích $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$, đẳng cấu $\\mathbb{Z}_6 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_3$ và bác bỏ $\\mathbb{Z}_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$",
  "statement": "Xét vành tích trực tiếp $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$ với phép cộng và nhân từng thành phần. (a) Tìm tất cả các phần tử khả nghịch và các ước của $0$ (khác $0$) trong vành $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$; (b) Chứng minh ánh xạ $\\varphi: \\mathbb{Z}_6 \\to \\mathbb{Z}_2 \\times \\mathbb{Z}_3,\\; \\overline{x}_6 \\mapsto (\\overline{x}_2, \\overline{x}_3)$ là một đẳng cấu vành, từ đó suy ra $\\mathbb{Z}_6^* \\cong \\mathbb{Z}_2^* \\times \\mathbb{Z}_3^*$; (c) Chứng minh $\\mathbb{Z}_4$ và $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ không đẳng cấu với nhau (cả về cấu trúc nhóm cộng lẫn cấu trúc vành).",
  "solutionHint": "(a) Trong vành tích $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$, phần tử $(a, b)$ khả nghịch $\\Leftrightarrow a \\in \\mathbb{Z}_2^* = \\{\\overline{1}\\}$ và $b \\in \\mathbb{Z}_3^* = \\{\\overline{1}, \\overline{2}\\}$.\nDo đó tập đơn vị là $U(\\mathbb{Z}_2 \\times \\mathbb{Z}_3) = \\{(\\overline{1}, \\overline{1}),\\; (\\overline{1}, \\overline{2})\\}$ (2 phần tử).\nCác ước của $0$ khác $(\\overline{0}, \\overline{0})$ là các phần tử khác $0$ có ít nhất một tọa độ bằng $\\overline{0}$: $\\{(\\overline{1}, \\overline{0}),\\; (\\overline{0}, \\overline{1}),\\; (\\overline{0}, \\overline{2})\\}$ (3 phần tử).\n(b) Ánh xạ $\\varphi$ xác định tốt: nếu $\\overline{x}_6 = \\overline{y}_6$ thì $6 \\mid (x - y) \\Rightarrow 2 \\mid (x - y)$ và $3 \\mid (x - y) \\Rightarrow (\\overline{x}_2, \\overline{x}_3) = (\\overline{y}_2, \\overline{y}_3)$.\nDễ kiểm tra $\\varphi(\\overline{x}_6 + \\overline{y}_6) = \\varphi(\\overline{x}_6) + \\varphi(\\overline{y}_6)$, $\\varphi(\\overline{x}_6\\overline{y}_6) = \\varphi(\\overline{x}_6)\\varphi(\\overline{y}_6)$ và $\\varphi(\\overline{1}_6) = (\\overline{1}_2, \\overline{1}_3)$, nên $\\varphi$ là đồng cấu vành.\nHạt nhân: $\\overline{x}_6 \\in \\operatorname{Ker}(\\varphi) \\Leftrightarrow 2 \\mid x$ và $3 \\mid x \\Leftrightarrow 6 \\mid x$ (vì $\\gcd(2, 3) = 1$) $\\Leftrightarrow \\overline{x}_6 = \\overline{0}_6$. Vậy $\\varphi$ đơn ánh.\nDo $|\\mathbb{Z}_6| = |\\mathbb{Z}_2 \\times \\mathbb{Z}_3| = 6$ hữu hạn nên $\\varphi$ là song ánh, tức đẳng cấu vành $\\mathbb{Z}_6 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_3$.\nThu hẹp $\\varphi$ lên tập các phần tử khả nghịch cho đẳng cấu nhóm nhân $\\mathbb{Z}_6^* \\cong \\mathbb{Z}_2^* \\times \\mathbb{Z}_3^*$.\n(c) Về cấu trúc nhóm cộng: $(\\mathbb{Z}_4, +)$ là nhóm cyclic (có phần tử $\\overline{1}$ cấp $4$), trong khi mọi phần tử của $(\\mathbb{Z}_2 \\times \\mathbb{Z}_2, +)$ đều có $2x = (0, 0)$ (cấp $\\le 2$), không có phần tử cấp $4$.\nDo đẳng cấu nhóm bảo toàn cấp phần tử, $(\\mathbb{Z}_4, +) \\not\\cong (\\mathbb{Z}_2 \\times \\mathbb{Z}_2, +)$, kéo theo hai vành cũng không đẳng cấu.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.6,
      "criteria": "Tìm đủ 2 phần tử khả nghịch và 3 ước của $0$ khác $0$ trong $\\mathbb{Z}_2 \\times \\mathbb{Z}_3$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.8,
      "criteria": "Chứng minh $\\varphi$ xác định tốt, đồng cấu, đơn ánh (dùng $\\gcd(2,3)=1$) $\\Rightarrow$ đẳng cấu và suy ra $\\mathbb{Z}_6^* \\cong \\mathbb{Z}_2^* \\times \\mathbb{Z}_3^*$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.6,
      "criteria": "Chỉ ra $\\mathbb{Z}_4$ có phần tử cấp $4$ còn $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ mọi phần tử cấp $\\le 2$ $\\Rightarrow$ không đẳng cấu."
    }
  ]
},
{
  "id": "eb-s2-07",
  "slot": 2,
  "points": 3.0,
  "chapter": 2,
  "chapters": [
    2
  ],
  "source": "Chuẩn K72–K74 CLC (Nhóm Klein V_4, nhóm thay phiên A_4 & đảo Lagrange)",
  "title": "Nhóm Klein $V_4 \\trianglelefteq S_4$, nhóm thương $A_4/V_4 \\cong \\mathbb{Z}_3$ và chứng minh $A_4$ không có nhóm con cấp $6$",
  "statement": "Trong nhóm đối xứng $S_4$, xét tập $V_4 = \\{e,\\; (1\\;2)(3\\;4),\\; (1\\;3)(2\\;4),\\; (1\\;4)(2\\;3)\\}$ và nhóm thay phiên $A_4$ gồm các phép thế chẵn của $S_4$. Chứng minh rằng: (a) $V_4$ là nhóm con giao hoán cấp $4$ của $S_4$ đẳng cấu với $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$; (b) $V_4 \\trianglelefteq S_4$; (c) $V_4 \\trianglelefteq A_4$ và $A_4/V_4 \\cong \\mathbb{Z}_3$; (d) $A_4$ KHÔNG có nhóm con nào cấp $6$ (từ đó thấy chiều đảo Định lí Lagrange nói chung sai).",
  "solutionHint": "(a) Đặt $a = (1\\;2)(3\\;4), b = (1\\;3)(2\\;4), c = (1\\;4)(2\\;3)$. Dễ tính trực tiếp: $a^2 = b^2 = c^2 = e$, $ab = ba = c$, $bc = cb = a$, $ca = ac = b$.\nSuy ra $V_4$ đóng kín dưới phép nhân và nghịch đảo, nên $V_4 \\le S_4$ là nhóm Abel cấp $4$.\nÁnh xạ $e \\mapsto (0,0), a \\mapsto (1,0), b \\mapsto (0,1), c \\mapsto (1,1)$ là đẳng cấu nhóm $V_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$.\n(b) Với mọi $\\tau \\in S_4$ và mọi tích hai chuyển vị rời nhau $\\sigma = (i\\;j)(k\\;l) \\in V_4$, ta có $\\tau\\sigma\\tau^{-1} = (\\tau(i)\\;\\tau(j))(\\tau(k)\\;\\tau(l))$.\nVì $\\tau$ là song ánh nên $\\tau(i), \\tau(j), \\tau(k), \\tau(l)$ đôi một phân biệt, do đó $\\tau\\sigma\\tau^{-1}$ vẫn là tích hai chuyển vị rời nhau, tức thuộc $V_4$. Vậy $V_4 \\trianglelefteq S_4$.\n(c) Mỗi phần tử khác $e$ của $V_4$ là tích của $2$ chuyển vị (phép thế chẵn) nên $V_4 \\subseteq A_4$. Vì $V_4 \\trianglelefteq S_4$ nên $V_4 \\trianglelefteq A_4$.\nTa có $|A_4| = 4!/2 = 12$ và $|V_4| = 4$, suy ra $|A_4/V_4| = 12/4 = 3$ (số nguyên tố) $\\Rightarrow A_4/V_4$ cyclic cấp $3$, tức $A_4/V_4 \\cong \\mathbb{Z}_3$.\n(d) Giả sử phản chứng $A_4$ có nhóm con $H$ cấp $6$. Khi đó chỉ số $[A_4 : H] = 12/6 = 2$, nên $H \\trianglelefteq A_4$ và $|A_4/H| = 2$.\nSuy ra với mọi $x \\in A_4$, $(xH)^2 = H \\Leftrightarrow x^2 \\in H$.\nTrong $A_4$ có $8$ xích độ dài $3$ (dạng $(i\\;j\\;k)$); mỗi xích độ dài $3$ thỏa $x = (x^2)^2$ (vì $x^3 = e \\Rightarrow x = x^4 = (x^2)^2$), nên mọi xích độ dài $3$ đều phải thuộc $H$!\nDo đó $|H| \\ge 1 + 8 = 9 > 6$, vô lí! Vậy $A_4$ không có nhóm con cấp $6$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.6,
      "criteria": "Kiểm tra bảng nhân của $V_4$ và dựng đẳng cấu $V_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.7,
      "criteria": "Chứng minh liên hợp $\\tau(i\\;j)(k\\;l)\\tau^{-1} = (\\tau(i)\\;\\tau(j))(\\tau(k)\\;\\tau(l)) \\in V_4$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.7,
      "criteria": "Chỉ ra $V_4 \\subseteq A_4$, suy ra $V_4 \\trianglelefteq A_4$ và $|A_4/V_4| = 3 \\Rightarrow A_4/V_4 \\cong \\mathbb{Z}_3$."
    },
    {
      "part": "Ý (d)",
      "pts": 1.0,
      "criteria": "Dùng $[A_4:H]=2 \\Rightarrow H \\trianglelefteq A_4 \\Rightarrow x^2 \\in H$ với mọi $x \\in A_4$ $\\Rightarrow$ cả 8 xích độ dài 3 nằm trong $H$ (vô lí)."
    }
  ]
},
{
  "id": "eb-s2-08",
  "slot": 2,
  "points": 3.0,
  "chapter": 2,
  "chapters": [
    2
  ],
  "source": "Chuẩn K72–K74 CLC (Nhóm trực giao O_2(R), SO_2(R) & đẳng cấu đường tròn đơn vị)",
  "title": "Nhóm trực giao $O_2(\\mathbb{R})$, nhóm quay $SO_2(\\mathbb{R}) \\trianglelefteq O_2(\\mathbb{R})$ và đẳng cấu $SO_2(\\mathbb{R}) \\cong \\Omega \\cong \\mathbb{R}/\\mathbb{Z}$",
  "statement": "Xét các tập ma trận $O_2(\\mathbb{R}) = \\{A \\in GL_2(\\mathbb{R}) \\mid A^T A = I_2\\}$ và $SO_2(\\mathbb{R}) = \\{A \\in O_2(\\mathbb{R}) \\mid \\det A = 1\\}$. Chứng minh rằng: (a) $O_2(\\mathbb{R})$ là nhóm con không giao hoán của $GL_2(\\mathbb{R})$; (b) $SO_2(\\mathbb{R}) \\trianglelefteq O_2(\\mathbb{R})$ và $O_2(\\mathbb{R})/SO_2(\\mathbb{R}) \\cong \\mathbb{Z}_2$; (c) Mọi ma trận thuộc $SO_2(\\mathbb{R})$ có dạng $R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ ($\\theta \\in \\mathbb{R}$), từ đó chứng minh $SO_2(\\mathbb{R}) \\cong (\\Omega, \\cdot) \\cong (\\mathbb{R}/\\mathbb{Z}, +)$; (d) Tìm tất cả các phần tử có cấp $2$ trong $SO_2(\\mathbb{R})$.",
  "solutionHint": "(a) $I_2^T I_2 = I_2 \\Rightarrow I_2 \\in O_2(\\mathbb{R})$. Với $A, B \\in O_2(\\mathbb{R})$, ta có $B^{-1} = B^T$ và $(AB^{-1})^T(AB^{-1}) = B A^T A B^T = B I_2 B^T = B B^{-1} = I_2$, nên $AB^{-1} \\in O_2(\\mathbb{R})$. Vậy $O_2(\\mathbb{R}) \\le GL_2(\\mathbb{R})$.\nKhông giao hoán: lấy $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ và $B = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} \\in O_2(\\mathbb{R})$: $AB = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} \\neq \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix} = BA$.\n(b) Với mọi $A \\in O_2(\\mathbb{R})$, $1 = \\det(I_2) = \\det(A^T A) = (\\det A)^2 \\Rightarrow \\det A \\in \\{1, -1\\}$.\nXét đồng cấu $\\det: O_2(\\mathbb{R}) \\to (\\{1, -1\\}, \\cdot)$: toàn ánh (do $\\det I_2 = 1$, $\\det\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -1$) và $\\operatorname{Ker}(\\det) = SO_2(\\mathbb{R})$.\nSuy ra $SO_2(\\mathbb{R}) \\trianglelefteq O_2(\\mathbb{R})$ và $O_2(\\mathbb{R})/SO_2(\\mathbb{R}) \\cong (\\{1, -1\\}, \\cdot) \\cong \\mathbb{Z}_2$.\n(c) Đặt $A = \\begin{pmatrix} a & c \\\\ b & d \\end{pmatrix} \\in SO_2(\\mathbb{R})$. Từ $A^T A = I_2$ và $\\det A = 1$ ta có $a^2 + b^2 = 1$, nên tồn tại $\\theta \\in \\mathbb{R}$ sao cho $a = \\cos\\theta, b = \\sin\\theta$.\nTừ $ac + bd = 0$ và $ad - bc = 1$ giải được $c = -\\sin\\theta, d = \\cos\\theta$, tức $A = R_\\theta$.\nXét $\\varphi: (\\mathbb{R}, +) \\to SO_2(\\mathbb{R})$ đặt $\\varphi(t) = R_{2\\pi t}$: theo công thức cộng lượng giác, $R_{2\\pi(t_1+t_2)} = R_{2\\pi t_1} R_{2\\pi t_2}$ nên $\\varphi$ là toàn cấu nhóm có $\\operatorname{Ker}(\\varphi) = \\mathbb{Z}$.\nTheo Định lí đẳng cấu thứ nhất, $SO_2(\\mathbb{R}) \\cong \\mathbb{R}/\\mathbb{Z}$; kết hợp $\\Omega \\cong \\mathbb{R}/\\mathbb{Z}$ (hoặc trực tiếp $R_\\theta \\mapsto e^{i\\theta}$) suy ra $SO_2(\\mathbb{R}) \\cong \\Omega \\cong \\mathbb{R}/\\mathbb{Z}$.\n(d) $R_\\theta$ có cấp $2 \\Leftrightarrow R_\\theta \\neq I_2$ và $R_\\theta^2 = R_{2\\theta} = I_2 \\Leftrightarrow 2\\theta = 2k\\pi$ nhưng $\\theta \\neq 2m\\pi \\Leftrightarrow \\theta = (2m+1)\\pi$.\nVậy trong $SO_2(\\mathbb{R})$ có duy nhất $1$ phần tử cấp $2$ là $R_\\pi = -I_2 = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.75,
      "criteria": "Chứng minh $O_2(\\mathbb{R}) \\le GL_2(\\mathbb{R})$ và chỉ ra cặp ma trận không giao hoán."
    },
    {
      "part": "Ý (b)",
      "pts": 0.75,
      "criteria": "Dùng toàn cấu $\\det: O_2(\\mathbb{R}) \\to \\{\\pm 1\\}$ suy ra $SO_2(\\mathbb{R}) \\trianglelefteq O_2(\\mathbb{R})$ và thương $\\cong \\mathbb{Z}_2$."
    },
    {
      "part": "Ý (c)",
      "pts": 1.0,
      "criteria": "Biểu diễn được $R_\\theta$ và dựng toàn cấu $t \\mapsto R_{2\\pi t}$ (hoặc $R_\\theta \\mapsto e^{i\\theta}$) suy ra $SO_2(\\mathbb{R}) \\cong \\Omega \\cong \\mathbb{R}/\\mathbb{Z}$."
    },
    {
      "part": "Ý (d)",
      "pts": 0.5,
      "criteria": "Giải $R_{2\\theta} = I_2, R_\\theta \\neq I_2$ và kết luận duy nhất phần tử $-I_2$."
    }
  ]
},
{
  "id": "eb-s2-09",
  "slot": 2,
  "points": 3.0,
  "chapter": 2,
  "chapters": [
    2
  ],
  "source": "Thuần lí thuyết Ch. II (Lagrange, Toàn cấu & Tích trực tiếp trong)",
  "title": "Hệ quả Định lí Lagrange, tính chất toàn cấu nhóm và Định lí tích trực tiếp trong $HK \\cong H \\times K$",
  "statement": "(a) Cho $G$ là nhóm hữu hạn cấp $n$ và $a \\in G$: chứng minh $\\operatorname{ord}(a) \\mid n$, $a^n = e$, và suy ra mọi nhóm cấp nguyên tố $p$ đều là nhóm cyclic đẳng cấu với $\\mathbb{Z}_p$; (b) Cho $f: G \\to H$ là toàn cấu nhóm: chứng minh nếu $G$ cyclic thì $H$ cyclic, và nếu $G$ hữu hạn thì $|H| \\mid |G|$; (c) Cho $H, K$ là hai nhóm con chuẩn tắc của một nhóm $G$ thỏa mãn $H \\cap K = \\{e\\}$: chứng minh $hk = kh$ với mọi $h \\in H, k \\in K$, và chứng minh $HK \\cong H \\times K$.",
  "solutionHint": "(a) Xét nhóm con cyclic $\\langle a \\rangle \\le G$. Ta có $|\\langle a \\rangle| = \\operatorname{ord}(a) = m$.\nTheo Định lí Lagrange, $|\\langle a \\rangle| \\mid |G|$, tức $m \\mid n$. Viết $n = mq$ ($q \\in \\mathbb{Z}^+$), ta được $a^n = (a^m)^q = e^q = e$.\nNếu $|G| = p$ (nguyên tố), chọn $a \\in G \\setminus \\{e\\}$: vì $\\operatorname{ord}(a) \\mid p$ và $\\operatorname{ord}(a) > 1$ nên $\\operatorname{ord}(a) = p = |G| \\Rightarrow G = \\langle a \\rangle$ cyclic $\\Rightarrow G \\cong \\mathbb{Z}_p$.\n(b) Nếu $G = \\langle g \\rangle$ cyclic: với mọi $y \\in H$, do $f$ toàn ánh nên $\\exists x = g^k \\in G$ sao cho $y = f(g^k) = f(g)^k$, suy ra $H = \\langle f(g) \\rangle$ cyclic.\nNếu $G$ hữu hạn: theo Định lí đẳng cấu thứ nhất, $G/\\operatorname{Ker}(f) \\cong \\operatorname{Im}(f) = H$, nên $|H| = |G/\\operatorname{Ker}(f)| = |G| / |\\operatorname{Ker}(f)| \\Rightarrow |H| \\mid |G|$.\n(c) Lấy $h \\in H, k \\in K$, xét giao hoán tử $c = hkh^{-1}k^{-1}$.\n• Vì $K \\trianglelefteq G$ nên $hkh^{-1} \\in K \\Rightarrow c = (hkh^{-1})k^{-1} \\in K$.\n• Vì $H \\trianglelefteq G$ nên $kh^{-1}k^{-1} \\in H \\Rightarrow c = h(kh^{-1}k^{-1}) \\in H$.\nSuy ra $c \\in H \\cap K = \\{e\\} \\Rightarrow hkh^{-1}k^{-1} = e \\Rightarrow hk = kh$.\nXét ánh xạ $\\varphi: H \\times K \\to HK$ đặt $\\varphi(h, k) = hk$.\n• Đồng cấu: $\\varphi((h_1, k_1)(h_2, k_2)) = h_1 h_2 k_1 k_2 = h_1 k_1 h_2 k_2 = \\varphi(h_1, k_1)\\varphi(h_2, k_2)$ (do $h_2 k_1 = k_1 h_2$).\n• Toàn ánh hiển nhiên theo định nghĩa $HK$.\n• Đơn ánh: $(h, k) \\in \\operatorname{Ker}(\\varphi) \\Leftrightarrow hk = e \\Leftrightarrow h = k^{-1} \\in H \\cap K = \\{e\\} \\Leftrightarrow h = e, k = e$.\nVậy $\\varphi$ là đẳng cấu nhóm $H \\times K \\cong HK$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.9,
      "criteria": "Dùng Định lí Lagrange cho $\\langle a \\rangle$ suy ra $\\operatorname{ord}(a) \\mid n$, $a^n = e$ và nhóm cấp $p$ cyclic $\\cong \\mathbb{Z}_p$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.9,
      "criteria": "Chứng minh $H = \\langle f(g) \\rangle$ và dùng ĐL đẳng cấu thứ nhất suy ra $|H| \\mid |G|$."
    },
    {
      "part": "Ý (c)",
      "pts": 1.2,
      "criteria": "Chứng minh $hkh^{-1}k^{-1} \\in H \\cap K = \\{e\\} \\Rightarrow hk = kh$ (0,6đ) và dựng đẳng cấu $(h, k) \\mapsto hk$ (0,6đ)."
    }
  ]
},
{
  "id": "eb-s3-07",
  "slot": 3,
  "points": 3.0,
  "chapter": 5,
  "chapters": [
    3,
    5
  ],
  "source": "Chuẩn K72–K74 (Liên chương Ch. III + V: Vành thực Z[\\sqrt{2}])",
  "title": "Vành thực $\\mathbb{Z}[\\sqrt{2}]$: đơn vị vô hạn, vành Euclid và ideal cực đại $(3)$ vs $(7)$",
  "statement": "Xét tập $\\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[\\sqrt{2}]$ là miền nguyên và có vô số phần tử khả nghịch; (b) Chứng minh $\\mathbb{Z}[\\sqrt{2}]$ là một vành Euclid theo chuẩn $N(a + b\\sqrt{2}) = |a^2 - 2b^2|$; (c) Chứng minh $3$ là phần tử bất khả quy còn $7$ là phần tử khả quy trong $\\mathbb{Z}[\\sqrt{2}]$; (d) Trong hai ideal $(3)$ và $(7)$, ideal nào là ideal cực đại, ideal nào không phải ideal nguyên tố của $\\mathbb{Z}[\\sqrt{2}]$?",
  "solutionHint": "(a) $\\mathbb{Z}[\\sqrt{2}]$ là vành con có đơn vị $1$ của trường $\\mathbb{R}$ nên là miền nguyên.\nXét phần tử $u = 1 + \\sqrt{2} \\in \\mathbb{Z}[\\sqrt{2}]$: vì $(1 + \\sqrt{2})(-1 + \\sqrt{2}) = 1$ nên $u$ khả nghịch.\nDo $u > 1$, các lũy thừa $u^n = (1 + \\sqrt{2})^n$ ($n \\in \\mathbb{Z}$) đôi một phân biệt và đều khả nghịch (nghịch đảo $u^{-n}$). Vậy $U(\\mathbb{Z}[\\sqrt{2}])$ vô hạn.\n(b) Với $z_1, z_2 \\in \\mathbb{Z}[\\sqrt{2}]$ ($z_2 \\neq 0$), viết $z_1/z_2 = u + v\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $m, n \\in \\mathbb{Z}$ sao cho $|u - m| \\le 1/2$ và $|v - n| \\le 1/2$.\nĐặt $q = m + n\\sqrt{2} \\in \\mathbb{Z}[\\sqrt{2}]$ và $r = z_1 - q z_2$: ta có $N(r) = N(z_2)\\cdot |(u - m)^2 - 2(v - n)^2|$.\nVì $0 \\le (u - m)^2 \\le 1/4$ và $0 \\le 2(v - n)^2 \\le 1/2$, hiệu của chúng thỏa mãn $|(u - m)^2 - 2(v - n)^2| \\le \\max(1/4, 1/2) = 1/2 < 1$.\nSuy ra $N(r) \\le \\dfrac{1}{2}N(z_2) < N(z_2)$. Vậy $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid (do đó là PID).\n(c) Với $3$: $N(3) = 9$. Nếu $3 = xy$ không khả nghịch thì $N(x) = 3$, tức $a^2 - 2b^2 = \\pm 3$.\nXét modulo $3$: $a^2 \\equiv 2b^2 \\pmod 3$. Vì số chính phương mod $3$ chỉ là $0$ hoặc $1$, buộc $3 \\mid a$ và $3 \\mid b$, suy ra $9 \\mid (a^2 - 2b^2) = \\pm 3$, vô lí! Vậy $3$ bất khả quy.\nVới $7$: $7 = (3 + \\sqrt{2})(3 - \\sqrt{2})$ với $N(3 \\pm \\sqrt{2}) = 7 > 1$, nên $7$ khả quy.\n(d) Vì $\\mathbb{Z}[\\sqrt{2}]$ là PID nên $(3)$ là ideal cực đại (do $3$ bất khả quy); còn $(7)$ không phải ideal nguyên tố (và không cực đại) vì $(3 + \\sqrt{2})(3 - \\sqrt{2}) = 7 \\in (7)$ nhưng $3 \\pm \\sqrt{2} \\notin (7)$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.6,
      "criteria": "Chứng minh miền nguyên và dùng $(1 + \\sqrt{2})^n$ chỉ ra có vô số đơn vị."
    },
    {
      "part": "Ý (b)",
      "pts": 1.0,
      "criteria": "Chứng minh bất đẳng thức chuẩn $|(u-m)^2 - 2(v-n)^2| \\le \\dfrac{1}{2} < 1$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.8,
      "criteria": "Chứng minh $a^2 - 2b^2 = \\pm 3$ vô nghiệm (xét mod $3$) và phân tích $7 = (3+\\sqrt{2})(3-\\sqrt{2})$."
    },
    {
      "part": "Ý (d)",
      "pts": 0.6,
      "criteria": "Dùng tính PID kết luận $(3)$ cực đại, $(7)$ không nguyên tố."
    }
  ]
},
{
  "id": "eb-s3-08",
  "slot": 3,
  "points": 3.0,
  "chapter": 3,
  "chapters": [
    3,
    5
  ],
  "source": "Chuẩn K72–K74 CLC (Ideal các phần tử lũy linh & Vành hàm liên tục C([0,1]))",
  "title": "Ideal các phần tử lũy linh $N$ của vành giao hoán và ideal cực đại $M_c$ trong vành hàm liên tục $C([0, 1])$",
  "statement": "Cho $A$ là một vành giao hoán có đơn vị $1$. Phần tử $a \\in A$ được gọi là phần tử lũy linh nếu tồn tại số nguyên dương $n$ sao cho $a^n = 0$. (a) Chứng minh tập $N$ tất cả các phần tử lũy linh của $A$ là một ideal của $A$, và vành thương $A/N$ không có phần tử lũy linh nào khác $\\overline{0}$; (b) Xác định tập $N$ trong các vành $\\mathbb{Z}_{12}$ và $\\mathbb{Z}_{36}$; (c) Xét vành $C([0, 1])$ các hàm số thực liên tục trên $[0, 1]$ (với phép cộng và nhân từng điểm): chứng minh $C([0, 1])$ không phải miền nguyên, và với mọi $c \\in [0, 1]$, tập $M_c = \\{f \\in C([0, 1]) \\mid f(c) = 0\\}$ là một ideal cực đại của $C([0, 1])$. ",
  "solutionHint": "(a) Ta có $0^1 = 0 \\Rightarrow 0 \\in N$.\nLấy $a, b \\in N$ sao cho $a^m = 0$ và $b^n = 0$ ($m, n \\ge 1$). Theo khai triển nhị thức Newton (vì $A$ giao hoán):\n$(a - b)^{m + n - 1} = \\sum_{k=0}^{m+n-1} \\binom{m+n-1}{k} a^k (-b)^{m+n-1-k}$.\nTrong mỗi số hạng, hoặc $k \\ge m$ (khi đó $a^k = 0$) hoặc $m + n - 1 - k \\ge n$ (khi đó $b^{m+n-1-k} = 0$), nên tổng bằng $0 \\Rightarrow a - b \\in N$.\nVới mọi $r \\in A$ và $a \\in N$ ($a^m = 0$): $(ra)^m = r^m a^m = 0 \\Rightarrow ra \\in N$. Vậy $N$ là ideal của $A$.\nGiả sử $\\overline{a} = a + N \\in A/N$ là phần tử lũy linh: $\\exists k \\ge 1$ sao cho $\\overline{a}^k = \\overline{0} \\Leftrightarrow a^k \\in N \\Leftrightarrow \\exists l \\ge 1$ sao cho $(a^k)^l = a^{kl} = 0 \\Rightarrow a \\in N \\Rightarrow \\overline{a} = \\overline{0}$.\n(b) Trong $\\mathbb{Z}_m$, $\\overline{a}$ lũy linh $\\Leftrightarrow m \\mid a^n$ (với $n$ đủ lớn) $\\Leftrightarrow a$ chia hết cho mọi ước nguyên tố của $m$.\n• Với $m = 12 = 2^2 \\cdot 3$: $a$ phải chia hết cho $2 \\cdot 3 = 6$, nên $N(\\mathbb{Z}_{12}) = \\{\\overline{0}, \\overline{6}\\}$.\n• Với $m = 36 = 2^2 \\cdot 3^2$: $a$ cũng phải chia hết cho $2 \\cdot 3 = 6$, nên $N(\\mathbb{Z}_{36}) = \\{\\overline{0}, \\overline{6}, \\overline{12}, \\overline{18}, \\overline{24}, \\overline{30}\\}$.\n(c) Không là miền nguyên: chọn hai hàm liên tục khác $0$ là $f(x) = \\max(0, \\dfrac{1}{2} - x)$ và $g(x) = \\max(0, x - \\dfrac{1}{2})$ trên $[0, 1]$; khi đó $f(x)g(x) = 0$ với mọi $x \\in [0, 1]$ nhưng $f \\neq 0, g \\neq 0$.\nXét ánh xạ tính giá trị $\\varphi_c: C([0, 1]) \\to \\mathbb{R}$ cho bởi $\\varphi_c(f) = f(c)$: hiển nhiên là toàn cấu vành (hàm hằng $r$ cho $\\varphi_c(r) = r$) có $\\operatorname{Ker}(\\varphi_c) = M_c$.\nTheo Định lí đẳng cấu vành thứ nhất, $C([0, 1])/M_c \\cong \\mathbb{R}$ (là một trường), nên $M_c$ là ideal cực đại của $C([0, 1])$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.2,
      "criteria": "Chứng minh $N$ là ideal bằng nhị thức Newton $(a-b)^{m+n-1}=0$ (0,7đ) và chứng minh $A/N$ không có phần tử lũy linh khác $0$ (0,5đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 0.8,
      "criteria": "Tìm đúng $N(\\mathbb{Z}_{12}) = \\{\\overline{0}, \\overline{6}\\}$ và $N(\\mathbb{Z}_{36}) = \\langle \\overline{6} \\rangle$ (6 phần tử)."
    },
    {
      "part": "Ý (c)",
      "pts": 1.0,
      "criteria": "Chỉ ra hai hàm liên tục $f, g \\neq 0$ có $fg = 0$ (0,5đ) và dùng toàn cấu $\\varphi_c(f) = f(c)$ suy ra $C([0,1])/M_c \\cong \\mathbb{R}$ (0,5đ)."
    }
  ]
},
{
  "id": "eb-s3-09",
  "slot": 3,
  "points": 3.0,
  "chapter": 3,
  "chapters": [
    3,
    5
  ],
  "source": "Thuần lí thuyết Ch. III + V (Đặc trưng trường, Ideal nguyên tố/cực đại & PID)",
  "title": "Đặc trưng trường qua ideal và đồng cấu, đặc trưng ideal nguyên tố/cực đại qua vành thương và tính chất trong PID",
  "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. (a) Chứng minh ba mệnh đề sau tương đương: (i) $A$ là một trường; (ii) $A$ chỉ có đúng hai ideal là $\\{0\\}$ và $A$; (iii) Mọi đồng cấu vành khác $0$ đi từ $A$ đến một vành bất kì đều là đơn cấu; (b) Chứng minh với ideal thực sự $P, M$ của $A$: $P$ là ideal nguyên tố $\\Leftrightarrow A/P$ là miền nguyên; $M$ là ideal cực đại $\\Leftrightarrow A/M$ là trường; suy ra mọi ideal cực đại đều nguyên tố; (c) Chứng minh trong một miền nguyên chính (PID), mọi ideal nguyên tố khác $\\{0\\}$ đều là ideal cực đại, và chỉ ra phản ví dụ cho thấy điều này sai trong $\\mathbb{Z}[x]$.",
  "solutionHint": "(a) (i) $\\Rightarrow$ (ii): giả sử $A$ là trường và $I$ là ideal khác $\\{0\\}$ của $A$. Lấy $a \\in I \\setminus \\{0\\}$: vì $A$ là trường nên $a^{-1} \\in A \\Rightarrow 1 = a^{-1}a \\in I \\Rightarrow I = A$.\n(ii) $\\Rightarrow$ (iii): xét đồng cấu vành $f: A \\to B$ khác $0$. Vì $\\operatorname{Ker}(f)$ là ideal của $A$ và $f \\neq 0$ nên $\\operatorname{Ker}(f) \\neq A$; theo (ii) bắt buộc $\\operatorname{Ker}(f) = \\{0\\}$, tức $f$ là đơn cấu.\n(iii) $\\Rightarrow$ (i): lấy $a \\in A \\setminus \\{0\\}$, xét toàn cấu chính tắc $\\pi: A \\to A/(a)$. Nếu $(a) \\neq A$ thì $A/(a) \\neq \\{0\\}$ nên $\\pi \\neq 0$; theo (iii) suy ra $\\pi$ đơn cấu $\\Rightarrow (a) = \\operatorname{Ker}(\\pi) = \\{0\\} \\Rightarrow a = 0$ (vô lí!). Vậy $(a) = A \\Rightarrow 1 \\in (a) \\Rightarrow \\exists b \\in A: ab = 1$. Do đó $A$ là trường.\n(b) • $P$ nguyên tố $\\Leftrightarrow (ab \\in P \\Rightarrow a \\in P \\text{ hoặc } b \\in P) \\Leftrightarrow (\\overline{a}\\,\\overline{b} = \\overline{0} \\text{ trong } A/P \\Rightarrow \\overline{a} = \\overline{0} \\text{ hoặc } \\overline{b} = \\overline{0}) \\Leftrightarrow A/P$ là miền nguyên.\n• Theo tương ứng ideal của vành thương, $M$ là ideal cực đại của $A \\Leftrightarrow$ không có ideal nào nằm thực sự giữa $M$ và $A \\Leftrightarrow A/M$ chỉ có đúng hai ideal $\\{\\overline{0}\\}$ và $A/M \\Leftrightarrow A/M$ là trường (theo ý (a)).\n• Mọi trường đều là miền nguyên $\\Rightarrow$ mọi ideal cực đại đều là ideal nguyên tố.\n(c) Giả sử $D$ là PID và $P = (p) \\neq \\{0\\}$ là ideal nguyên tố của $D$. Xét ideal $I = (d)$ thỏa $P \\subseteq I \\subseteq D$.\nVì $p \\in (d)$ nên $p = dq$ ($q \\in D$). Do $P$ nguyên tố nên $d \\in (p)$ hoặc $q \\in (p)$.\n• Nếu $d \\in (p)$ thì $I = (d) \\subseteq (p) = P \\Rightarrow I = P$.\n• Nếu $q \\in (p)$ thì $q = pt \\Rightarrow p = dpt \\Rightarrow p(1 - dt) = 0 \\Rightarrow dt = 1$ (do $p \\neq 0$ và $D$ miền nguyên) $\\Rightarrow d$ khả nghịch $\\Rightarrow I = D$.\nVậy $P$ là ideal cực đại của $D$.\nPhản ví dụ trong $\\mathbb{Z}[x]$ (không phải PID): ideal $(x) \\neq \\{0\\}$ có $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$ là miền nguyên (không phải trường), nên $(x)$ là ideal nguyên tố khác $\\{0\\}$ nhưng KHÔNG cực đại (vì $(x) \\subsetneq (2, x) \\subsetneq \\mathbb{Z}[x]$).",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.0,
      "criteria": "Chứng minh đủ vòng tròn tương đương (i) $\\Rightarrow$ (ii) $\\Rightarrow$ (iii) $\\Rightarrow$ (i)."
    },
    {
      "part": "Ý (b)",
      "pts": 1.0,
      "criteria": "Chứng minh $P$ nguyên tố $\\Leftrightarrow A/P$ miền nguyên, $M$ cực đại $\\Leftrightarrow A/M$ trường và suy ra cực đại $\\Rightarrow$ nguyên tố."
    },
    {
      "part": "Ý (c)",
      "pts": 1.0,
      "criteria": "Chứng minh $P = (p)$ nguyên tố khác $0$ trong PID là cực đại (0,7đ) và nêu phản ví dụ $(x) \\subset \\mathbb{Z}[x]$ (0,3đ)."
    }
  ]
},
{
  "id": "eb-s3-10",
  "slot": 3,
  "points": 3.0,
  "chapter": 3,
  "chapters": [
    3
  ],
  "source": "Chuyên đề Chứng minh Ideal (Phép toán Ideal & Ảnh/Nghịch ảnh qua đồng cấu)",
  "title": "Chứng minh $I \\cap J, I + J, IJ$ là ideal và tính bảo toàn ideal qua nghịch ảnh/ảnh của đồng cấu vành",
  "statement": "Cho $I, J$ là hai ideal của vành giao hoán có đơn vị $A$. (a) Chứng minh $I \\cap J$, $I + J = \\{x + y \\mid x \\in I, y \\in J\\}$ và $IJ = \\left\\{\\sum_{k=1}^m x_k y_k \\mid m \\ge 1,\\; x_k \\in I,\\; y_k \\in J\\right\\}$ đều là các ideal của $A$, và luôn có $IJ \\subseteq I \\cap J \\subseteq I + J$; (b) Cho đồng cấu vành $f: A \\to B$: chứng minh nếu $J$ là ideal của $B$ thì nghịch ảnh $f^{-1}(J) = \\{a \\in A \\mid f(a) \\in J\\}$ là ideal của $A$; hơn nữa, nếu $J$ là ideal nguyên tố của $B$ thì $f^{-1}(J)$ cũng là ideal nguyên tố của $A$; (c) Chứng minh nếu $f: A \\to B$ là toàn cấu vành và $I$ là ideal của $A$ thì ảnh $f(I)$ là ideal của $B$; chỉ ra phản ví dụ khi $f$ không toàn ánh thì $f(I)$ có thể không phải ideal của $B$.",
  "solutionHint": "(a) • $I \\cap J$: $0 \\in I \\cap J$; với $a, b \\in I \\cap J, r \\in A$ thì $a - b, ra$ đều thuộc cả $I$ và $J$, nên thuộc $I \\cap J$.\n• $I + J$: $0 = 0 + 0 \\in I + J$; với $x_1 + y_1, x_2 + y_2 \\in I + J$ và $r \\in A$: $(x_1 + y_1) - (x_2 + y_2) = (x_1 - x_2) + (y_1 - y_2) \\in I + J$ và $r(x_1 + y_1) = rx_1 + ry_1 \\in I + J$.\n• $IJ$: $0 = 0\\cdot 0 \\in IJ$; hiệu hai tổng hữu hạn $\\sum x_k y_k - \\sum x'_j y'_j = \\sum x_k y_k + \\sum (-x'_j) y'_j \\in IJ$; với $r \\in A$, $r\\sum x_k y_k = \\sum (rx_k) y_k \\in IJ$.\n• Bao hàm: mỗi $x_k y_k \\in I$ (vì $x_k \\in I$) và $x_k y_k \\in J$ (vì $y_k \\in J$), nên tổng thuộc $I \\cap J \\Rightarrow IJ \\subseteq I \\cap J$. Mọi $z \\in I \\cap J$ viết được $z = z + 0 \\in I + J \\Rightarrow I \\cap J \\subseteq I + J$.\n(b) Ta có $f(0) = 0 \\in J \\Rightarrow 0 \\in f^{-1}(J)$. Với $a, b \\in f^{-1}(J)$ và $r \\in A$: $f(a - b) = f(a) - f(b) \\in J$ và $f(ra) = f(r)f(a) \\in J$ (vì $J$ là ideal của $B$), nên $a - b, ra \\in f^{-1}(J)$. Vậy $f^{-1}(J)$ là ideal của $A$.\nNếu $J$ nguyên tố trong $B$ (với $f(1_A) = 1_B \\notin J$ nên $1_A \\notin f^{-1}(J)$, tức $f^{-1}(J) \\neq A$): với $ab \\in f^{-1}(J)$, ta có $f(a)f(b) = f(ab) \\in J \\Rightarrow f(a) \\in J$ hoặc $f(b) \\in J \\Rightarrow a \\in f^{-1}(J)$ hoặc $b \\in f^{-1}(J)$. Vậy $f^{-1}(J)$ là ideal nguyên tố.\n(c) Giả sử $f$ toàn ánh: $0 = f(0) \\in f(I)$; với $f(a_1), f(a_2) \\in f(I)$ thì $f(a_1) - f(a_2) = f(a_1 - a_2) \\in f(I)$.\nVới mọi $b \\in B$ và $f(a) \\in f(I)$: do $f$ toàn ánh nên tồn tại $r \\in A$ sao cho $b = f(r)$; khi đó $b f(a) = f(r)f(a) = f(ra) \\in f(I)$ (vì $ra \\in I$). Vậy $f(I)$ là ideal của $B$.\nPhản ví dụ khi $f$ không toàn ánh: xét phép nhúng $i: \\mathbb{Z} \\hookrightarrow \\mathbb{Q}$ và ideal $I = 2\\mathbb{Z}$ của $\\mathbb{Z}$. Khi đó $i(I) = 2\\mathbb{Z}$ KHÔNG phải ideal của $\\mathbb{Q}$ (vì $\\dfrac{1}{2} \\in \\mathbb{Q}, 2 \\in 2\\mathbb{Z}$ nhưng $\\dfrac{1}{2} \\cdot 2 = 1 \\notin 2\\mathbb{Z}$).",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.0,
      "criteria": "Chứng minh $I \\cap J, I + J, IJ$ là ideal (0,7đ) và chuỗi bao hàm $IJ \\subseteq I \\cap J \\subseteq I + J$ (0,3đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 1.0,
      "criteria": "Chứng minh $f^{-1}(J)$ là ideal của $A$ (0,5đ) và bảo toàn tính nguyên tố (0,5đ)."
    },
    {
      "part": "Ý (c)",
      "pts": 1.0,
      "criteria": "Chứng minh $f(I)$ là ideal khi $f$ toàn ánh (0,6đ) và nêu đúng phản ví dụ khi $f$ không toàn ánh (0,4đ)."
    }
  ]
},
{
  "id": "eb-s3-11",
  "slot": 3,
  "points": 3.0,
  "chapter": 3,
  "chapters": [
    3,
    6
  ],
  "source": "Chuyên đề Chứng minh Ideal (Ideal thương, Căn ideal & Phân biệt ideal trong Z[x])",
  "title": "Ideal thương $(I : J)$, căn của ideal $\\sqrt{I}$ và phân biệt $I_1 = (2, x^2)$ với $I_2 = 2\\mathbb{Z}[x]$ trong $\\mathbb{Z}[x]$",
  "statement": "Cho $I, J$ là hai ideal của vành giao hoán có đơn vị $A$. (a) Chứng minh ideal thương $(I : J) = \\{a \\in A \\mid aJ \\subseteq I\\}$ và căn của ideal $\\sqrt{I} = \\{a \\in A \\mid \\exists n \\ge 1,\\; a^n \\in I\\}$ đều là các ideal của $A$ chứa $I$; (b) Tính cụ thể $(12\\mathbb{Z} : 8\\mathbb{Z})$ và $\\sqrt{12\\mathbb{Z}}$ trong vành $\\mathbb{Z}$; (c) Trong vành đa thức $\\mathbb{Z}[x]$, xét hai tập $I_1 = \\left\\{f(x) = \\sum_{k=0}^n a_k x^k \\in \\mathbb{Z}[x] \\mid 2 \\mid a_0 \\text{ và } 2 \\mid a_1\\right\\}$ và $I_2 = \\{f(x) \\in \\mathbb{Z}[x] \\mid \\text{mọi hệ số của } f \\text{ đều chẵn}\\}$. Chứng minh cả $I_1, I_2$ đều là ideal của $\\mathbb{Z}[x]$; chỉ ra $I_2 = (2)$ là ideal chính nguyên tố (không cực đại), còn $I_1 = (2, x^2)$ không phải ideal chính và không phải ideal nguyên tố.",
  "solutionHint": "(a) • Ideal thương $(I : J)$: mọi $x \\in I$ có $xJ \\subseteq I \\Rightarrow I \\subseteq (I : J)$ (nên $0 \\in (I : J)$).\nVới $a, b \\in (I : J)$ và $r \\in A$, với mọi $y \\in J$: $(a - b)y = ay - by \\in I$ và $(ra)y = r(ay) \\in I$, nên $a - b, ra \\in (I : J)$. Vậy $(I : J)$ là ideal của $A$.\n• Căn $\\sqrt{I}$: mọi $x \\in I$ có $x^1 \\in I \\Rightarrow I \\subseteq \\sqrt{I}$.\nVới $a, b \\in \\sqrt{I}$ ($a^m \\in I, b^n \\in I$) và $r \\in A$: khai triển $(a - b)^{m+n-1}$ có mọi số hạng chứa $a^k$ ($k \\ge m$) hoặc $b^l$ ($l \\ge n$) nên đều thuộc $I \\Rightarrow a - b \\in \\sqrt{I}$; và $(ra)^m = r^m a^m \\in I \\Rightarrow ra \\in \\sqrt{I}$. Vậy $\\sqrt{I}$ là ideal của $A$.\n(b) • $(12\\mathbb{Z} : 8\\mathbb{Z}) = \\{a \\in \\mathbb{Z} \\mid 12 \\mid 8a\\} = \\{a \\in \\mathbb{Z} \\mid 3 \\mid 2a\\} = 3\\mathbb{Z}$.\n• $\\sqrt{12\\mathbb{Z}} = \\{a \\in \\mathbb{Z} \\mid \\exists n \\ge 1: 12 \\mid a^n\\} = \\{a \\in \\mathbb{Z} \\mid 2 \\mid a \\text{ và } 3 \\mid a\\} = 6\\mathbb{Z}$.\n(c) • Với $I_2$: hiển nhiên $I_2 = 2\\mathbb{Z}[x] = (2)$ là ideal chính sinh bởi $2$. Qua toàn cấu $\\mathbb{Z}[x] \\to \\mathbb{Z}_2[x]$ (rút gọn hệ số mod $2$), $\\mathbb{Z}[x]/(2) \\cong \\mathbb{Z}_2[x]$ là miền nguyên nhưng không là trường (vì $x$ không khả nghịch), nên $I_2$ là ideal nguyên tố nhưng không cực đại.\n• Với $I_1$: $0 \\in I_1$; nếu $f, g \\in I_1$ thì hai hệ số bậc $0, 1$ của $f - g$ đều chẵn $\\Rightarrow f - g \\in I_1$. Với mọi $h = c_0 + c_1 x + \\dots \\in \\mathbb{Z}[x]$ và $f = a_0 + a_1 x + \\dots \\in I_1$: hệ số tự do của $hf$ là $c_0 a_0$ (chẵn) và hệ số của $x$ là $c_0 a_1 + c_1 a_0$ (chẵn vì $2 \\mid a_0, a_1$), nên $hf \\in I_1$. Vậy $I_1$ là ideal của $\\mathbb{Z}[x]$, và dễ thấy $I_1 = (2, x^2)$.\n$I_1$ không nguyên tố vì $x \\cdot x = x^2 \\in I_1$ nhưng $x \\notin I_1$.\n$I_1$ không chính: giả sử $I_1 = (g(x))$; từ $g \\mid 2$ suy ra $g = \\pm 1$ (loại vì $1 \\notin I_1$) hoặc $g = \\pm 2$ (loại vì $x^2 \\in I_1$ nhưng $2 \\nmid x^2$).",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 1.0,
      "criteria": "Chứng minh $(I : J)$ là ideal (0,5đ) và $\\sqrt{I}$ là ideal bằng nhị thức Newton (0,5đ)."
    },
    {
      "part": "Ý (b)",
      "pts": 0.6,
      "criteria": "Tính đúng $(12\\mathbb{Z} : 8\\mathbb{Z}) = 3\\mathbb{Z}$ và $\\sqrt{12\\mathbb{Z}} = 6\\mathbb{Z}$."
    },
    {
      "part": "Ý (c)",
      "pts": 1.4,
      "criteria": "Chứng minh $I_1, I_2$ là ideal (0,6đ); chứng minh $I_2 = (2)$ chính, nguyên tố không cực đại (0,4đ) và $I_1 = (2, x^2)$ không chính, không nguyên tố (0,4đ)."
    }
  ]
},
{
  "id": "eb-s4-07",
  "slot": 4,
  "points": 2.0,
  "chapter": 6,
  "chapters": [
    2,
    3,
    5,
    6
  ],
  "source": "Tờ bài tập thầy Lộc (Liên chương Ch. II + III + V + VI: Tự đẳng cấu trường Q(i\\sqrt{7}))",
  "title": "Trường thương $\\mathbb{Q}[x]/(x^2 + 7) \\cong \\mathbb{Q}(i\\sqrt{7})$, nhóm tự đẳng cấu $\\operatorname{Aut}(\\mathbb{Q}(i\\sqrt{7}))$ và đa thức bậc 3 bất khả quy",
  "statement": "(a) Chứng minh $p(x) = x^2 + 7$ bất khả quy trên $\\mathbb{Q}[x]$ và $\\mathbb{Q}[x]/(x^2 + 7) \\cong \\mathbb{Q}(i\\sqrt{7}) = \\{a + bi\\sqrt{7} \\mid a, b \\in \\mathbb{Q}\\}$; (b) Tìm tất cả các tự đẳng cấu trường $f: \\mathbb{Q}(i\\sqrt{7}) \\to \\mathbb{Q}(i\\sqrt{7})$ và chứng minh nhóm các tự đẳng cấu $\\operatorname{Aut}(\\mathbb{Q}(i\\sqrt{7})) \\cong \\mathbb{Z}_2$; (c) Chứng minh $q(x) = x^3 - 3x + 1$ bất khả quy trên $\\mathbb{Q}[x]$, từ đó suy ra $\\mathbb{Q}[x]/(q(x))$ là một trường.",
  "solutionHint": "(a) $p(x) = x^2 + 7$ có bậc $2$ và không có nghiệm hữu tỉ (vì $x^2 + 7 > 0$ với mọi $x \\in \\mathbb{R}$), nên bất khả quy trên $\\mathbb{Q}[x]$.\nXét toàn cấu tính giá trị $\\varphi: \\mathbb{Q}[x] \\to \\mathbb{Q}(i\\sqrt{7}),\\; f(x) \\mapsto f(i\\sqrt{7})$: vì $p(x)$ bất khả quy và $p(i\\sqrt{7}) = 0$ nên $\\operatorname{Ker}(\\varphi) = (x^2 + 7)$, suy ra $\\mathbb{Q}[x]/(x^2 + 7) \\cong \\mathbb{Q}(i\\sqrt{7})$.\n(b) Với mọi tự đẳng cấu trường $f: \\mathbb{Q}(i\\sqrt{7}) \\to \\mathbb{Q}(i\\sqrt{7})$: ta có $f(1) = 1 \\Rightarrow f(n) = n$ với mọi $n \\in \\mathbb{Z} \\Rightarrow f(m/n) = m/n$ với mọi $m/n \\in \\mathbb{Q}$, tức $f|_{\\mathbb{Q}} = \\operatorname{id}_{\\mathbb{Q}}$.\nĐặt $\\alpha = i\\sqrt{7}$; vì $\\alpha^2 = -7$ nên $(f(\\alpha))^2 = f(\\alpha^2) = f(-7) = -7$, suy ra $f(\\alpha) = i\\sqrt{7}$ hoặc $f(\\alpha) = -i\\sqrt{7}$.\nDo $f(a + bi\\sqrt{7}) = a + b f(\\alpha)$, chỉ có đúng $2$ tự đẳng cấu trường:\n• $f_1(a + bi\\sqrt{7}) = a + bi\\sqrt{7}$ (đồng nhất $\\operatorname{id}$).\n• $f_2(a + bi\\sqrt{7}) = a - bi\\sqrt{7}$ (liên hợp phức; dễ kiểm tra bảo toàn cộng, nhân và là song ánh).\nNhóm $\\operatorname{Aut}(\\mathbb{Q}(i\\sqrt{7})) = \\{\\operatorname{id}, f_2\\}$ có cấp $2$ nên đẳng cấu với $\\mathbb{Z}_2$.\n(c) $q(x) = x^3 - 3x + 1 \\in \\mathbb{Z}[x]$ có bậc $3$ và hệ số bậc cao nhất bằng $1$, nên bất khả quy trên $\\mathbb{Q}[x] \\Leftrightarrow$ không có nghiệm hữu tỉ.\nCác nghiệm hữu tỉ khả dĩ chỉ có thể là ước của $1$, tức $\\pm 1$. Thử: $q(1) = -1 \\neq 0$ và $q(-1) = 3 \\neq 0$.\nVậy $q(x)$ bất khả quy trên $\\mathbb{Q}[x]$. Vì $\\mathbb{Q}[x]$ là PID nên $(q(x))$ là ideal cực đại $\\Rightarrow \\mathbb{Q}[x]/(q(x))$ là một trường.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.6,
      "criteria": "Chứng minh $x^2 + 7$ bất khả quy trên $\\mathbb{Q}$ và dựng đẳng cấu $\\mathbb{Q}[x]/(x^2+7) \\cong \\mathbb{Q}(i\\sqrt{7})$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.8,
      "criteria": "Chứng minh $f|_{\\mathbb{Q}} = \\operatorname{id}$, giải $(f(i\\sqrt{7}))^2 = -7$, kết luận đúng 2 tự đẳng cấu và $\\operatorname{Aut} \\cong \\mathbb{Z}_2$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.6,
      "criteria": "Kiểm tra không có nghiệm hữu tỉ $\\pm 1$ $\\Rightarrow q(x)$ bậc 3 bất khả quy $\\Rightarrow \\mathbb{Q}[x]/(q(x))$ là trường."
    }
  ]
},
{
  "id": "eb-s4-08",
  "slot": 4,
  "points": 2.0,
  "chapter": 6,
  "chapters": [
    3,
    5,
    6
  ],
  "source": "Đề K73A Ca 1 Câu 4b & Đề K72–K74 (Liên chương Ch. III + V + VI)",
  "title": "Đổi biến Eisenstein cho $x^4 + 4x^3 + 6x^2 + 4x + 3$, BCNN trong $\\mathbb{R}[x]$ và ideal $(x - 1, n)$ trong $\\mathbb{Z}[x]$",
  "statement": "(a) Chứng minh đa thức $f(x) = x^4 + 4x^3 + 6x^2 + 4x + 3$ bất khả quy trên $\\mathbb{Q}[x]$; (b) Cho $f_1, f_2, \\dots, f_n \\in \\mathbb{R}[x]$ nguyên tố cùng nhau từng đôi một: chứng minh bội chung nhỏ nhất của chúng liên kết với tích $f_1 f_2 \\cdots f_n$; (c) Trong vành đa thức $\\mathbb{Z}[x]$, chứng minh với số nguyên dương $n$, ideal $I = (x - 1, n)$ là ideal nguyên tố (và cực đại) khi và chỉ khi $n$ là một số nguyên tố.",
  "solutionHint": "(a) Nhận xét $f(x) = (x + 1)^4 + 2$. Thực hiện phép đổi biến $x = y - 1$, ta được $g(y) = f(y - 1) = y^4 + 2$.\nÁp dụng tiêu chuẩn Eisenstein với số nguyên tố $p = 2$ cho $g(y) = y^4 + 0y^3 + 0y^2 + 0y + 2$: $2 \\nmid 1$, $2 \\mid 0, 0, 0, 2$ và $2^2 = 4 \\nmid 2$, nên $g(y)$ bất khả quy trên $\\mathbb{Q}[y]$.\nVì phép đổi biến $x = y - 1$ là tự đẳng cấu của $\\mathbb{Q}[x]$, suy ra $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$.\n(b) Quy nạp theo $n \\ge 2$:\n• Với $n = 2$: vì $\\gcd(f_1, f_2) = 1$ trong PID $\\mathbb{R}[x]$, tồn tại $u, v \\in \\mathbb{R}[x]$ sao cho $uf_1 + vf_2 = 1$. Giả sử $M$ là một bội chung của $f_1$ và $f_2$ ($M = f_1 q_1 = f_2 q_2$): khi đó $M = M(uf_1 + vf_2) = f_1 f_2 (u q_2 + v q_1)$, nên $f_1 f_2 \\mid M$. Vậy $\\operatorname{lcm}(f_1, f_2) \\sim f_1 f_2$.\n• Bước quy nạp: giả sử đúng đến $k - 1$. Đặt $P = f_1 \\cdots f_{k-1}$. Vì $\\gcd(f_i, f_k) = 1$ với mọi $i \\le k - 1$ nên $\\gcd(P, f_k) = 1$ (do $\\mathbb{R}[x]$ là UFD). Áp dụng trường hợp $n = 2$ cho $P$ và $f_k$ được $\\operatorname{lcm}(f_1, \\dots, f_k) \\sim \\operatorname{lcm}(P, f_k) \\sim P f_k = f_1 \\cdots f_k$.\n(c) Xét toàn cấu vành $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_n$ đặt $\\varphi(h(x)) = \\overline{h(1)} \\pmod n$.\nTa có $h(x) \\in \\operatorname{Ker}(\\varphi) \\Leftrightarrow n \\mid h(1)$. Viết $h(x) = (x - 1)q(x) + h(1)$ (chia cho $x - 1$ trong $\\mathbb{Z}[x]$): $n \\mid h(1) \\Leftrightarrow h(x) \\in (x - 1, n) = I$.\nVậy $\\operatorname{Ker}(\\varphi) = I$, suy ra $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_n$.\nDo đó: $I$ nguyên tố $\\Leftrightarrow \\mathbb{Z}_n$ là miền nguyên $\\Leftrightarrow n$ là số nguyên tố $\\Leftrightarrow \\mathbb{Z}_n$ là trường $\\Leftrightarrow I$ là ideal cực đại.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.6,
      "criteria": "Đổi biến $x = y - 1$ đưa về $y^4 + 2$ và áp dụng đúng Eisenstein với $p = 2$."
    },
    {
      "part": "Ý (b)",
      "pts": 0.7,
      "criteria": "Chứng minh quy nạp theo $n$ dùng đẳng thức Bézout $uf_1 + vf_2 = 1$."
    },
    {
      "part": "Ý (c)",
      "pts": 0.7,
      "criteria": "Dựng toàn cấu $\\varphi(h) = \\overline{h(1)} \\pmod n$ suy ra $\\mathbb{Z}[x]/(x-1, n) \\cong \\mathbb{Z}_n$ và kết luận."
    }
  ]
},
{
  "id": "eb-s4-09",
  "slot": 4,
  "points": 2.0,
  "chapter": 6,
  "chapters": [
    3,
    5,
    6
  ],
  "source": "Thuần lí thuyết Ch. V + VI (PID, Vành đa thức K[x] & Thặng dư Trung Hoa)",
  "title": "Bất khả quy $\\Leftrightarrow$ nguyên tố $\\Leftrightarrow$ cực đại trong PID, đẳng thức Bézout trong $K[x]$ và $K[x]/(fg) \\cong K[x]/(f) \\times K[x]/(g)$",
  "statement": "(a) Chứng minh trong một miền nguyên chính (PID) $A$, với mọi phần tử $p \\neq 0$ không khả nghịch, ba điều kiện sau tương đương: (i) $p$ bất khả quy; (ii) $p$ nguyên tố; (iii) $(p)$ là ideal cực đại của $A$; (b) Cho $K$ là một trường: chứng minh $K[x]$ là vành Euclid (suy ra là PID) và với mọi $f, g \\in K[x]$ không đồng thời bằng $0$, tồn tại $u, v \\in K[x]$ sao cho $uf + vg = \\gcd(f, g)$; (c) Ứng dụng: nếu $f, g \\in K[x]$ nguyên tố cùng nhau ($\\gcd(f, g) = 1$), chứng minh đẳng cấu vành $K[x]/(f(x)g(x)) \\cong K[x]/(f(x)) \\times K[x]/(g(x))$.",
  "solutionHint": "(a) • (i) $\\Rightarrow$ (iii): giả sử $p$ bất khả quy và $(p) \\subseteq I = (d) \\subseteq A$. Khi đó $p = dq$; vì $p$ bất khả quy nên $d$ khả nghịch ($\\Rightarrow I = A$) hoặc $q$ khả nghịch ($\\Rightarrow d \\sim p \\Rightarrow I = (p)$). Vậy $(p)$ cực đại.\n• (iii) $\\Rightarrow$ (ii): $(p)$ cực đại $\\Rightarrow (p)$ nguyên tố $\\Rightarrow p$ là phần tử nguyên tố.\n• (ii) $\\Rightarrow$ (i): đúng trong mọi miền nguyên: nếu $p = ab$ và $p$ nguyên tố thì $p \\mid a$ hoặc $p \\mid b$. Giả sử $p \\mid a$, viết $a = pc \\Rightarrow p = pcb \\Rightarrow cb = 1 \\Rightarrow b$ khả nghịch. Vậy $p$ bất khả quy.\n(b) Vì $K$ là trường, mọi đa thức khác $0$ đều có hệ số bậc cao nhất khả nghịch trong $K$, nên $K[x]$ có phép chia Euclid theo bậc: $\\forall f, g \\in K[x]$ ($g \\neq 0$), $\\exists! q, r \\in K[x]$ sao cho $f = gq + r$ với $r = 0$ hoặc $\\deg r < \\deg g$. Vậy $K[x]$ là vành Euclid, suy ra là PID.\nXét ideal $I = (f, g) = \\{uf + vg \\mid u, v \\in K[x]\\}$: vì $K[x]$ là PID nên $I = (d)$ với $d \\in K[x]$.\nTừ $f, g \\in (d)$ suy ra $d \\mid f$ và $d \\mid g$; ngược lại, vì $d \\in (f, g)$ nên $d = uf + vg$, suy ra mọi ước chung của $f$ và $g$ đều chia hết $d$. Vậy $d = \\gcd(f, g)$ và $uf + vg = \\gcd(f, g)$.\n(c) Xét đồng cấu vành $\\Phi: K[x] \\to K[x]/(f) \\times K[x]/(g)$ đặt $\\Phi(h) = (h + (f),\\; h + (g))$.\n• Toàn ánh: theo ý (b), vì $\\gcd(f, g) = 1$ nên tồn tại $u, v \\in K[x]$ sao cho $uf + vg = 1$. Với bất kì $(h_1 + (f),\\; h_2 + (g))$, chọn $h = h_1 vg + h_2 uf$: ta có $h - h_1 = (h_2 - h_1)uf \\in (f)$ và $h - h_2 = (h_1 - h_2)vg \\in (g)$, nên $\\Phi(h) = (h_1 + (f),\\; h_2 + (g))$.\n• Hạt nhân: $h \\in \\operatorname{Ker}(\\Phi) \\Leftrightarrow f \\mid h$ và $g \\mid h \\Leftrightarrow fg \\mid h$ (vì $\\gcd(f, g) = 1$) $\\Leftrightarrow h \\in (fg)$.\nTheo Định lí đẳng cấu vành thứ nhất, $K[x]/(fg) \\cong K[x]/(f) \\times K[x]/(g)$.",
  "rubric": [
    {
      "part": "Ý (a)",
      "pts": 0.7,
      "criteria": "Chứng minh đủ vòng tròn (i) $\\Rightarrow$ (iii) $\\Rightarrow$ (ii) $\\Rightarrow$ (i)."
    },
    {
      "part": "Ý (b)",
      "pts": 0.6,
      "criteria": "Chứng minh $K[x]$ là ED $\\Rightarrow$ PID và dùng $(f, g) = (d)$ suy ra đẳng thức Bézout."
    },
    {
      "part": "Ý (c)",
      "pts": 0.7,
      "criteria": "Dựng đồng cấu $\\Phi(h) = (h+(f), h+(g))$, dùng $uf + vg = 1$ chứng minh toàn ánh và $\\operatorname{Ker}\\Phi = (fg)$."
    }
  ]
},
{
  "id": "eb-s3-12",
  "slot": 3,
  "points": 3.0,
  "chapter": 5,
  "chapters": [
    3,
    5
  ],
  "source": "Nâng cao CLC Chương V (PID & Miền nguyên Z[i\\sqrt{6}])",
  "title": "Tương đương bất khả quy $\\Leftrightarrow$ nguyên tố $\\Leftrightarrow$ cực đại trong PID và bác bỏ UFD/PID/ED của $\\mathbb{Z}[i\\sqrt{6}]$",
  "statement": "(a) Chứng minh trong một miền nguyên chính (PID) $A$, với mọi phần tử $p \\neq 0$ không khả nghịch, ba điều kiện sau tương đương: (i) $p$ bất khả quy; (ii) $p$ nguyên tố; (iii) $(p)$ là ideal cực đại của $A$. (b) Xét miền nguyên $\\mathbb{Z}[i\\sqrt{6}] = \\{a + bi\\sqrt{6} \\mid a, b \\in \\mathbb{Z}\\}$ với chuẩn $N(a + bi\\sqrt{6}) = a^2 + 6b^2$: chứng minh $2$ bất khả quy nhưng không nguyên tố trong $\\mathbb{Z}[i\\sqrt{6}]$. (c) Suy ra $\\mathbb{Z}[i\\sqrt{6}]$ không phải UFD, không phải PID và không phải vành Euclid; hỏi ideal $(2)$ có phải ideal nguyên tố của $\\mathbb{Z}[i\\sqrt{6}]$ không?",
  "solutionHint": "**Bước 1: Chứng minh vòng tròn tương đương trong PID:**\n• $(i) \\Rightarrow (iii)$: Giả sử $p$ bất khả quy và $I$ là ideal của $A$ thỏa $(p) \\subseteq I \\subseteq A$.\nVì $A$ là PID nên tồn tại $d \\in A$ sao cho $I = (d)$. Do $p \\in (d)$ nên $p = dq$ với $q \\in A$.\nVì $p$ bất khả quy, hoặc $d$ khả nghịch (suy ra $I = (d) = A$), hoặc $q$ khả nghịch (suy ra $d$ liên kết với $p$, nên $I = (d) = (p)$). Vậy $(p)$ là ideal cực đại.\n• $(iii) \\Rightarrow (ii)$: Vì $(p)$ là ideal cực đại nên $(p)$ là ideal nguyên tố; theo định nghĩa suy ra $p$ là phần tử nguyên tố.\n• $(ii) \\Rightarrow (i)$: Giả sử $p$ nguyên tố và $p = ab$ ($a, b \\in A$). Khi đó $p \\mid a$ hoặc $p \\mid b$.\nKhông mất tính tổng quát giả sử $p \\mid a$, viết $a = pc$: ta có $p = pcb \\Rightarrow p(1 - cb) = 0 \\Rightarrow cb = 1$ (do $A$ là miền nguyên và $p \\neq 0$), tức $b$ khả nghịch. Vậy $p$ bất khả quy.\n**Bước 2: Chứng minh $2$ bất khả quy nhưng không nguyên tố trong $\\mathbb{Z}[i\\sqrt{6}]$:**\nChuẩn $N(a + bi\\sqrt{6}) = a^2 + 6b^2 \\in \\mathbb{N}$ có tính nhân tính $N(xy) = N(x)N(y)$, và $u$ khả nghịch $\\Leftrightarrow N(u) = 1 \\Leftrightarrow u = \\pm 1$.\nTa có $N(2) = 4 > 1$. Giả sử $2 = xy$ với $x, y \\in \\mathbb{Z}[i\\sqrt{6}]$ không khả nghịch; khi đó $N(x)N(y) = 4$ và $N(x), N(y) > 1 \\Rightarrow N(x) = 2$.\nViết $x = a + bi\\sqrt{6}$ ($a, b \\in \\mathbb{Z}$), ta được $a^2 + 6b^2 = 2$. Nếu $b = 0$ thì $a^2 = 2$ (vô nghiệm nguyên); nếu $|b| \\ge 1$ thì $6b^2 \\ge 6 > 2$ (loại).\nVậy $2$ là phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{6}]$.\nMặt khác, ta có $2 \\cdot 3 = 6 = (-i\\sqrt{6})(i\\sqrt{6})$, nên $2 \\mid (-i\\sqrt{6})(i\\sqrt{6})$.\nTuy nhiên $2 \\nmid i\\sqrt{6}$ trong $\\mathbb{Z}[i\\sqrt{6}]$ (vì $\\dfrac{i\\sqrt{6}}{2} = \\dfrac{1}{2}i\\sqrt{6} \\notin \\mathbb{Z}[i\\sqrt{6}]$). Suy ra $2$ KHÔNG phải phần tử nguyên tố.\n**Bước 3: Kết luận về phân cấp vành và ideal $(2)$:**\nTrong mọi vành Gauss (UFD), mọi phần tử bất khả quy đều phải nguyên tố. Do $2$ bất khả quy nhưng không nguyên tố nên $\\mathbb{Z}[i\\sqrt{6}]$ không phải UFD.\nTheo chuỗi bao hàm $\\text{ED} \\subset \\text{PID} \\subset \\text{UFD}$, suy ra $\\mathbb{Z}[i\\sqrt{6}]$ cũng không phải PID và không phải vành Euclid.\nIdeal $(2)$ KHÔNG phải ideal nguyên tố của $\\mathbb{Z}[i\\sqrt{6}]$, vì $(-i\\sqrt{6})(i\\sqrt{6}) = 6 \\in (2)$ nhưng $-i\\sqrt{6} \\notin (2)$ và $i\\sqrt{6} \\notin (2)$.",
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
  ]
},
{
  "id": "eb-s4-10",
  "slot": 4,
  "points": 2.0,
  "chapter": 6,
  "chapters": [
    5,
    6
  ],
  "source": "Nâng cao CLC Chương VI (Bổ đề Gauss & Đồng nhất hệ số trên Z[x])",
  "title": "Chứng minh Bổ đề Gauss, tương đương bất khả quy trên $\\mathbb{Z}[x]$ vs $\\mathbb{Q}[x]$ và bất khả quy của $x^4 - 10x^2 + 1$",
  "statement": "(a) (Bổ đề Gauss) Cho $f(x), g(x) \\in \\mathbb{Z}[x]$ là hai đa thức nguyên bản (ước chung lớn nhất của tất cả các hệ số bằng $1$). Chứng minh tích $f(x)g(x)$ cũng là đa thức nguyên bản. (b) Chứng minh một đa thức nguyên bản $f(x) \\in \\mathbb{Z}[x]$ ($\\deg f \\ge 1$) bất khả quy trên $\\mathbb{Q}[x]$ khi và chỉ khi $f(x)$ bất khả quy trên $\\mathbb{Z}[x]$. (c) Áp dụng ý (b), chứng minh đa thức $h(x) = x^4 - 10x^2 + 1$ bất khả quy trên $\\mathbb{Q}[x]$.",
  "solutionHint": "**Bước 1: Chứng minh Bổ đề Gauss:**\nViết $f(x) = \\sum_{k=0}^m a_k x^k$ và $g(x) = \\sum_{l=0}^n b_l x^l$ trong $\\mathbb{Z}[x]$. Giả sử phản chứng $f(x)g(x)$ không nguyên bản.\nKhi đó tồn tại một số nguyên tố $p$ chia hết tất cả các hệ số của $f(x)g(x)$.\nVì $f$ và $g$ đều nguyên bản nên tồn tại chỉ số nhỏ nhất $i$ sao cho $p \\nmid a_i$, và chỉ số nhỏ nhất $j$ sao cho $p \\nmid b_j$.\nXét hệ số $c_{i+j}$ của $x^{i+j}$ trong tích $f(x)g(x)$: $c_{i+j} = a_i b_j + \\sum_{u < i} a_u b_{i+j-u} + \\sum_{v < j} a_{i+j-v} b_v$.\nTheo cách chọn cực tiểu của $i, j$, mọi số hạng trong hai tổng đều chia hết cho $p$, và theo giả thiết $p \\mid c_{i+j}$, suy ra $p \\mid a_i b_j$.\nVì $p$ nguyên tố nên $p \\mid a_i$ hoặc $p \\mid b_j$, mâu thuẫn! Vậy $f(x)g(x)$ nguyên bản.\n**Bước 2: Chứng minh $f$ nguyên bản bất khả quy trên $\\mathbb{Q}[x] \\Leftrightarrow$ bất khả quy trên $\\mathbb{Z}[x]$:**\nChiều $(\\Rightarrow)$: giả sử $f$ bất khả quy trên $\\mathbb{Q}[x]$ và $f = gh$ trong $\\mathbb{Z}[x]$. Khi đó $\\deg g = 0$ hoặc $\\deg h = 0$ (vì $f$ bất khả quy trên $\\mathbb{Q}[x]$).\nNếu $\\deg g = 0$ thì $g = c \\in \\mathbb{Z}$ là ước chung mọi hệ số của $f$; do $f$ nguyên bản nên $c = \\pm 1$ khả nghịch trong $\\mathbb{Z}[x]$. Vậy $f$ bất khả quy trên $\\mathbb{Z}[x]$.\nChiều $(\\Leftarrow)$: giả sử phản chứng $f$ khả quy trên $\\mathbb{Q}[x]$, tức $f = G(x)H(x)$ với $G, H \\in \\mathbb{Q}[x]$ có $\\deg G, \\deg H \\ge 1$.\nQuy đồng mẫu và đặt thừa số chung của các tử số, ta viết được $G(x) = \\dfrac{r_1}{s_1} g(x)$ và $H(x) = \\dfrac{r_2}{s_2} h(x)$ với $g, h \\in \\mathbb{Z}[x]$ nguyên bản và $r_1, r_2, s_1, s_2 \\in \\mathbb{Z}^+$.\nSuy ra $s_1 s_2 f(x) = r_1 r_2 g(x) h(x)$. Vì $f$ và $gh$ (theo Bổ đề Gauss) đều nguyên bản nên nội dung hai vế bằng nhau: $s_1 s_2 = r_1 r_2$.\nGiản ước ta được $f(x) = \\pm g(x)h(x)$ trong $\\mathbb{Z}[x]$ với $\\deg g, \\deg h \\ge 1$, mâu thuẫn với giả thiết $f$ bất khả quy trên $\\mathbb{Z}[x]$!\n**Bước 3: Áp dụng chứng minh $h(x) = x^4 - 10x^2 + 1$ bất khả quy trên $\\mathbb{Q}[x]$:**\nRõ ràng $h(x) = x^4 - 10x^2 + 1 \\in \\mathbb{Z}[x]$ là đa thức nguyên bản (hệ số bậc cao nhất bằng $1$). Theo ý (b), chỉ cần chứng minh $h(x)$ bất khả quy trên $\\mathbb{Z}[x]$.\n• Không có nhân tử bậc $1$: mọi nghiệm hữu tỉ (cũng là nghiệm nguyên) của $h(x)$ phải là ước của $1$, tức $\\pm 1$. Thử $h(1) = h(-1) = -8 \\neq 0$, nên $h(x)$ không có nhân tử bậc $1$ trong $\\mathbb{Z}[x]$.\n• Không có nhân tử bậc $2$: giả sử $x^4 - 10x^2 + 1 = (x^2 + ax + b)(x^2 + cx + d)$ với $a, b, c, d \\in \\mathbb{Z}$.\nĐồng nhất hệ số: $a + c = 0 \\Rightarrow c = -a$; $bd = 1 \\Rightarrow b = d = 1$ hoặc $b = d = -1$; hệ số $x^2$: $b + d - a^2 = -10 \\Rightarrow a^2 = 2b + 10$.\nThử $b = 1 \\Rightarrow a^2 = 12$ (vô nghiệm nguyên); thử $b = -1 \\Rightarrow a^2 = 8$ (vô nghiệm nguyên).\nVậy $h(x)$ bất khả quy trên $\\mathbb{Z}[x]$, kéo theo $h(x)$ bất khả quy trên $\\mathbb{Q}[x]$.",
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
  ]
}
];
})();

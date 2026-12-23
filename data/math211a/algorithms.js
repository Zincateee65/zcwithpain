/* MATH211A — Trụ cột 2: 15 Thuật toán & Quy trình chứng minh chuẩn ĐHSP */
(function () {
  'use strict';
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.algorithms = [
  {
    "id": "alg-01",
    "chapter": 1,
    "title": "Kiểm tra Quan hệ tương đương & Xác định Tập thương $X/{\\sim}$",
    "whenToUse": "Khi đề bài cho quan hệ $x \\sim y$ trên tập $X$ và yêu cầu chứng minh quan hệ tương đương, tìm lớp tương đương $\\bar{x}$ hoặc mô tả tập thương $X/{\\sim}$.",
    "steps": [
      "Bước 1 (Phản xạ): Chứng minh $x \\sim x$ với mọi $x \\in X$.",
      "Bước 2 (Đối xứng): Giả sử $x \\sim y$, chứng minh $y \\sim x$.",
      "Bước 3 (Bắc cầu): Giả sử $x \\sim y$ và $y \\sim z$, suy ra $x \\sim z$.",
      "Bước 4 (Lớp tương đương & Tập thương): Viết tường minh $\\bar{a} = \\{x \\in X \\mid x \\sim a\\}$ và chọn 1 đại diện chuẩn duy nhất cho mỗi lớp để mô tả tập thương $X/{\\sim}$ (hoặc chỉ ra song ánh từ $X/{\\sim}$ tới một tập quen thuộc)."
    ],
    "workedExample": {
      "problem": "Trên tập số phức $\\mathbb{C}$, xét quan hệ hai ngôi $\\sim$ xác định bởi $z_1 \\sim z_2 \\Leftrightarrow z_1 - z_2 \\in \\mathbb{R}$. Chứng minh $\\sim$ là quan hệ tương đương và mô tả tập thương $\\mathbb{C}/{\\sim}$.",
      "solutionLines": [
        "**Phản xạ:** Với mọi $z \\in \\mathbb{C}$, ta có $z - z = 0 \\in \\mathbb{R} \\Rightarrow z \\sim z$.",
        "**Đối xứng:** Nếu $z_1 \\sim z_2$ thì $z_1 - z_2 \\in \\mathbb{R} \\Rightarrow z_2 - z_1 = -(z_1 - z_2) \\in \\mathbb{R} \\Rightarrow z_2 \\sim z_1$.",
        "**Bắc cầu:** Nếu $z_1 \\sim z_2$ và $z_2 \\sim z_3$ thì $z_1 - z_2 \\in \\mathbb{R}$ và $z_2 - z_3 \\in \\mathbb{R}$, cộng lại được $z_1 - z_3 \\in \\mathbb{R} \\Rightarrow z_1 \\sim z_3$.",
        "**Lớp tương đương:** Với $z = a + bi$ ($a, b \\in \\mathbb{R}$), ta có $\\overline{a+bi} = \\{x + bi \\mid x \\in \\mathbb{R}\\}$ — tức là đường thẳng nằm ngang có tung độ $b$.",
        "**Tập thương:** Mỗi lớp ứng duy nhất với một giá trị $b \\in \\mathbb{R}$, nên $\\mathbb{C}/{\\sim} = \\{\\overline{bi} \\mid b \\in \\mathbb{R}\\}$ (tương ứng song ánh với $\\mathbb{R}$)."
      ]
    },
    "commonMistakes": "Nhầm tập thương $X/{\\sim}$ là một tập con của $X$ (thực ra mỗi phần tử của $X/{\\sim}$ là một **lớp** tương đương $\\bar{a}$)."
  },
  {
    "id": "alg-02",
    "chapter": 1,
    "title": "Kiểm tra Phép toán hai ngôi & Hệ tiên đề Nhóm",
    "whenToUse": "Khi đề cho tập $G$ với một phép toán lạ $a * b$ và hỏi $(G, *)$ có phải phép toán hai ngôi / nửa nhóm / vị nhóm / nhóm hay không.",
    "steps": [
      "Bước 1 (Tính đóng): Kiểm tra với mọi $a, b \\in G$ thì $a * b$ xác định duy nhất và $a * b \\in G$.",
      "Bước 2 (Kết hợp): Kiểm tra $(a * b) * c = a * (b * c)$ với mọi $a, b, c \\in G$.",
      "Bước 3 (Phần tử đơn vị HAI PHÍA): Tìm $e \\in G$ thỏa đồng thời $a * e = a$ VÀ $e * a = a$ với mọi $a \\in G$.",
      "Bước 4 (Phần tử nghịch đảo HAI PHÍA): Với mỗi $a \\in G$, tìm $b \\in G$ thỏa đồng thời $a * b = e$ VÀ $b * a = e$."
    ],
    "workedExample": {
      "problem": "Trên tập $\\mathbb{R}^* = \\mathbb{R} \\setminus \\{0\\}$, xét phép toán hai ngôi $a * b = |a|b$. Hỏi $(\\mathbb{R}^*, *)$ có phải là nửa nhóm, vị nhóm hay nhóm không?",
      "solutionLines": [
        "**Tính đóng:** Với mọi $a, b \\in \\mathbb{R}^*$, ta có $|a| > 0$ và $b \\neq 0 \\Rightarrow |a|b \\neq 0$, nên $*$ là phép toán hai ngôi trên $\\mathbb{R}^*$.",
        "**Tính kết hợp:** $(a * b) * c = ||a|b|c = |a||b|c = |a|(|b|c) = a * (b * c)$ với mọi $a, b, c \\in \\mathbb{R}^*$. Suy ra $(\\mathbb{R}^*, *)$ là **nửa nhóm**.",
        "**Kiểm tra đơn vị hai phía:** $e = 1$ là đơn vị trái vì $1 * b = |1|b = b$ ($\\forall b \\in \\mathbb{R}^*$).",
        "Tuy nhiên với $a = -1$, ta có $(-1) * 1 = |-1| \\cdot 1 = 1 \\neq -1$, nên $1$ không là đơn vị phải (mà nếu có đơn vị hai phía thì nó phải bằng đơn vị trái $1$).",
        "**Kết luận:** $(\\mathbb{R}^*, *)$ không có phần tử đơn vị hai phía nên chỉ là nửa nhóm, **không phải** vị nhóm và **không phải** nhóm."
      ]
    },
    "commonMistakes": "Chỉ kiểm tra đơn vị trái $e*a = a$ và nghịch đảo phải $a*a' = e$ rồi vội kết luận là nhóm."
  },
  {
    "id": "alg-03",
    "chapter": 2,
    "title": "Chứng minh Nhóm con bằng Tiêu chuẩn 1 bước",
    "whenToUse": "Khi cần chứng minh $H \\subseteq G$ là một nhóm con của nhóm $(G, \\cdot)$ (hoặc nhóm cộng $(G, +)$).",
    "steps": [
      "Bước 1 (Khác rỗng): Chỉ ra $e \\in H$ (phần tử đơn vị của $G$ thuộc $H$, suy ra $H \\neq \\emptyset$).",
      "Bước 2 (Đóng với $ab^{-1}$): Lấy hai phần tử bất kỳ $a, b \\in H$, chứng minh $ab^{-1} \\in H$ (với nhóm cộng là $a - b \\in H$).",
      "Bước 3 (Kết luận): Theo tiêu chuẩn nhóm con, $H \\le G$."
    ],
    "workedExample": {
      "problem": "Cho nhóm nhân $(\\mathbb{C}^*, \\cdot)$ và số nguyên dương $n$. Chứng minh tập $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$ là nhóm con của $(\\mathbb{C}^*, \\cdot)$.",
      "solutionLines": [
        "**Kiểm tra $H_n \\neq \\emptyset$:** Xét phần tử đơn vị $1 \\in \\mathbb{C}^*$, ta có $1^n = 1 \\in \\mathbb{R}^+ \\Rightarrow 1 \\in H_n$.",
        "**Kiểm tra tính đóng với $zw^{-1}$:** Lấy hai phần tử bất kỳ $z, w \\in H_n$. Khi đó $z^n > 0$ và $w^n > 0$.",
        "Ta tính: $(zw^{-1})^n = z^n (w^n)^{-1} = \\dfrac{z^n}{w^n} > 0$, suy ra $zw^{-1} \\in H_n$.",
        "**Kết luận:** Theo tiêu chuẩn nhóm con một bước, $H_n \\le (\\mathbb{C}^*, \\cdot)$."
      ]
    },
    "commonMistakes": "Quên chứng minh $H \\neq \\emptyset$, hoặc lấy $b^{-1}$ mà không kiểm tra phép toán của $H$ là phép toán cảm sinh từ $G$."
  },
  {
    "id": "alg-04",
    "chapter": 2,
    "title": "Chứng minh Nhóm con chuẩn tắc $H \\trianglelefteq G$",
    "whenToUse": "Khi cần chứng minh $H \\trianglelefteq G$ để xây dựng nhóm thương $G/H$ hoặc áp dụng Định lí đẳng cấu.",
    "steps": [
      "Cách 1 (Trực tiếp bằng liên hợp — hay dùng cho nhóm ma trận): Chứng minh $H \\le G$, sau đó lấy $g \\in G, h \\in H$ bất kỳ và kiểm tra $ghg^{-1} \\in H$.",
      "Cách 2 (Dùng hạt nhân đồng cấu — nhanh và gọn nhất!): Xây dựng một đồng cấu nhóm $\\varphi: G \\to K$ sao cho $H = \\operatorname{Ker}(\\varphi)$; lập tức suy ra $H \\trianglelefteq G$.",
      "Cách 3 (Nhóm Abel hoặc chỉ số 2): Nếu $G$ là nhóm Abel thì mọi nhóm con đều chuẩn tắc; nếu $[G:H] = 2$ (ví dụ $A_n \\trianglelefteq S_n$) thì $H \\trianglelefteq G$."
    ],
    "workedExample": {
      "problem": "Cho nhóm nhân các ma trận vuông khả nghịch $GL_n(\\mathbb{R})$ và tập con $SL_n(\\mathbb{R}) = \\{A \\in GL_n(\\mathbb{R}) \\mid \\det(A) = 1\\}$. Chứng minh $SL_n(\\mathbb{R})$ là nhóm con chuẩn tắc của $GL_n(\\mathbb{R})$.",
      "solutionLines": [
        "**Cách 1 (Dùng hạt nhân đồng cấu — ngắn gọn nhất):** Xét ánh xạ $\\det: GL_n(\\mathbb{R}) \\to (\\mathbb{R}^*, \\cdot)$.",
        "Với mọi $A, B \\in GL_n(\\mathbb{R})$, ta có $\\det(AB) = \\det(A)\\det(B)$, nên $\\det$ là một đồng cấu nhóm.",
        "Hạt nhân của $\\det$ là $\\operatorname{Ker}(\\det) = \\{A \\in GL_n(\\mathbb{R}) \\mid \\det(A) = 1\\} = SL_n(\\mathbb{R})$. Suy ra ngay $SL_n(\\mathbb{R}) \\trianglelefteq GL_n(\\mathbb{R})$.",
        "**Cách 2 (Kiểm tra trực tiếp theo định nghĩa):** $I_n \\in SL_n(\\mathbb{R})$ và với $A, B \\in SL_n(\\mathbb{R})$ thì $\\det(AB^{-1}) = 1 \\Rightarrow SL_n(\\mathbb{R}) \\le GL_n(\\mathbb{R})$.",
        "Với mọi $P \\in GL_n(\\mathbb{R})$ và $A \\in SL_n(\\mathbb{R})$, ta có $\\det(PAP^{-1}) = \\det(P)\\det(A)\\det(P)^{-1} = 1 \\Rightarrow PAP^{-1} \\in SL_n(\\mathbb{R})$. Vậy $SL_n(\\mathbb{R}) \\trianglelefteq GL_n(\\mathbb{R})$."
      ]
    },
    "commonMistakes": "Ngộ nhận $K \\trianglelefteq H$ và $H \\trianglelefteq G \\Rightarrow K \\trianglelefteq G$ (tính chuẩn tắc KHÔNG có tính bắc cầu!)."
  },
  {
    "id": "alg-05",
    "chapter": 2,
    "title": "Chứng minh Đẳng cấu nhóm $G/H \\cong K$ bằng Định lí đẳng cấu thứ nhất",
    "whenToUse": "Mọi bài yêu cầu chứng minh một nhóm thương $G/H$ đẳng cấu với nhóm $K$ (rất hay gặp trong đề K71–K75 CLC).",
    "steps": [
      "Bước 1 (Dựng ánh xạ $\\varphi: G \\to K$): Chọn công thức $\\varphi(g)$ tự nhiên sao cho phần tử thuộc $H$ bị triệt tiêu về đơn vị $e_K$.",
      "Bước 2 (Kiểm tra đồng cấu): Chứng minh $\\varphi(g_1 g_2) = \\varphi(g_1)\\varphi(g_2)$ với mọi $g_1, g_2 \\in G$.",
      "Bước 3 (Chứng minh toàn ánh): Lấy $y \\in K$ bất kỳ, chỉ ra tường minh một phần tử $g \\in G$ sao cho $\\varphi(g) = y$ (suy ra $\\operatorname{Im}\\varphi = K$).",
      "Bước 4 (Tính hạt nhân & Kết luận): Giải $\\varphi(g) = e_K$ để chỉ ra $\\operatorname{Ker}\\varphi = H$. Áp dụng Định lí đẳng cấu thứ nhất: $G/H = G/\\operatorname{Ker}\\varphi \\cong \\operatorname{Im}\\varphi = K$."
    ],
    "workedExample": {
      "problem": "Cho nhóm nhân $(\\mathbb{C}^*, \\cdot)$, nhóm con $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$ và nhóm đường tròn đơn vị $S^1 = \\{u \\in \\mathbb{C}^* \\mid |u| = 1\\}$. Chứng minh $\\mathbb{C}^*/H_n \\cong S^1$.",
      "solutionLines": [
        "**Dựng ánh xạ:** Xét $\\varphi: \\mathbb{C}^* \\to S^1$ xác định bởi $\\varphi(z) = \\dfrac{z^n}{|z|^n}$ (rõ ràng $|\\varphi(z)| = 1$ nên $\\varphi(z) \\in S^1$).",
        "**Chứng minh đồng cấu:** Với mọi $z, w \\in \\mathbb{C}^*$, $\\varphi(zw) = \\dfrac{(zw)^n}{|zw|^n} = \\dfrac{z^n}{|z|^n} \\cdot \\dfrac{w^n}{|w|^n} = \\varphi(z)\\varphi(w)$.",
        "**Chứng minh toàn ánh:** Lấy $u = e^{i\\theta} \\in S^1$ bất kỳ. Chọn $z = e^{i\\theta/n} \\in \\mathbb{C}^*$ (có $|z| = 1$), ta được $\\varphi(z) = e^{i\\theta} = u$. Vậy $\\operatorname{Im}\\varphi = S^1$.",
        "**Xác định hạt nhân:** $z \\in \\operatorname{Ker}\\varphi \\Leftrightarrow \\dfrac{z^n}{|z|^n} = 1 \\Leftrightarrow z^n = |z|^n > 0 \\Leftrightarrow z \\in H_n$.",
        "**Kết luận:** Theo Định lí đẳng cấu thứ nhất cho nhóm, $\\mathbb{C}^*/H_n = \\mathbb{C}^*/\\operatorname{Ker}\\varphi \\cong \\operatorname{Im}\\varphi = S^1$."
      ]
    },
    "commonMistakes": "Quên chứng minh tính toàn ánh ($\\operatorname{Im}\\varphi = K$), hoặc đi xây trực tiếp ánh xạ trên $G/H$ mà quên chứng minh ánh xạ xác định tốt (well-defined)."
  },
  {
    "id": "alg-06",
    "chapter": 3,
    "title": "Tìm Ước của 0 và Phần tử khả nghịch trong $\\mathbb{Z}_n$",
    "whenToUse": "Bài tính toán cơ bản yêu cầu liệt kê ước của $0$, phần tử khả nghịch $U(\\mathbb{Z}_n)$ và tìm nghịch đảo nhân $\\bar{a}^{-1}$ trong $\\mathbb{Z}_n$.",
    "steps": [
      "Bước 1 (Phân loại bằng $\\gcd$): Với $\\bar{a} \\in \\mathbb{Z}_n \\setminus \\{\\bar{0}\\}$: $\\bar{a}$ **khả nghịch** $\\Leftrightarrow \\gcd(a, n) = 1$; $\\bar{a}$ là **ước của 0** $\\Leftrightarrow \\gcd(a, n) > 1$.",
      "Bước 2 (Đếm số lượng): Số phần tử khả nghịch là $\\varphi(n)$; số ước của $0$ (khác $\\bar{0}$) là $n - 1 - \\varphi(n)$.",
      "Bước 3 (Tìm nghịch đảo bằng Euclid mở rộng): Giải $ua + vn = 1 \\Rightarrow \\bar{a}^{-1} = \\bar{u}$ trong $\\mathbb{Z}_n$."
    ],
    "workedExample": {
      "problem": "Trong vành $\\mathbb{Z}_{15}$, hãy liệt kê tất cả các phần tử khả nghịch, các ước của $0$ (khác $\\bar{0}$) và tìm phần tử nghịch đảo của $\\bar{7}$.",
      "solutionLines": [
        "**Phần tử khả nghịch ($\\gcd(a, 15) = 1$):** $U(\\mathbb{Z}_{15}) = \\{\\bar{1}, \\bar{2}, \\bar{4}, \\bar{7}, \\bar{8}, \\overline{11}, \\overline{13}, \\overline{14}\\}$.",
        "Kiểm tra số lượng: $\\varphi(15) = \\varphi(3)\\varphi(5) = 2 \\cdot 4 = 8$ phần tử (khớp).",
        "**Ước của $0$ khác $\\bar{0}$ ($\\gcd(a, 15) > 1$):** $\\{\\bar{3}, \\bar{5}, \\bar{6}, \\bar{9}, \\overline{10}, \\overline{12}\\}$ (đủ $15 - 1 - 8 = 6$ phần tử).",
        "**Tìm $\\bar{7}^{-1}$ bằng thuật toán Euclid:** $15 = 2 \\cdot 7 + 1 \\Rightarrow (-2) \\cdot 7 + 1 \\cdot 15 = 1$.",
        "Lấy lớp modulo $15$: $\\bar{7}^{-1} = \\overline{-2} = \\overline{13}$ (thử lại: $7 \\cdot 13 = 91 = 6 \\cdot 15 + 1 \\equiv 1 \\pmod{15}$)."
      ]
    },
    "commonMistakes": "Bỏ quên $\\bar{0}$ hoặc tính nhầm $\\bar{0}$ là ước của $0$ khi đề yêu cầu 'ước của 0 khác 0', hoặc liệt kê thiếu phần tử chia hết cho 3 hay 5."
  },
  {
    "id": "alg-07",
    "chapter": 3,
    "title": "Chứng minh Ideal hai phía & Đẳng cấu vành $A/I \\cong B$",
    "whenToUse": "Khi cần chứng minh $I$ là ideal của vành $A$ và xác định vành thương $A/I$ (ví dụ $\\mathbb{Z}[x]/(x^2+3) \\cong \\mathbb{Z}[i\\sqrt{3}]$ hoặc vành ma trận tam giác).",
    "steps": [
      "Bước 1 (Chứng minh Ideal): Kiểm tra $0 \\in I$; với mọi $x, y \\in I \\Rightarrow x - y \\in I$; và với mọi $a \\in A, x \\in I \\Rightarrow ax \\in I$ VÀ $xa \\in I$ (nếu $A$ không giao hoán).",
      "Bước 2 (Dựng toàn cấu vành $f: A \\to B$): Kiểm tra $f(x+y) = f(x)+f(y)$, $f(xy) = f(x)f(y)$ (và $f(1_A) = 1_B$ nếu có đơn vị), chứng minh $f$ toàn ánh.",
      "Bước 3 (Tính $\\operatorname{Ker}f = I$ & Kết luận): Chứng minh cả hai chiều $I \\subseteq \\operatorname{Ker}f$ và $\\operatorname{Ker}f \\subseteq I$ (hay dùng phép chia đa thức có dư cho đa thức monic), rồi áp dụng Định lí đẳng cấu thứ nhất: $A/I \\cong B$."
    ],
    "workedExample": {
      "problem": "Chứng minh đẳng cấu vành $\\mathbb{Z}[x]/(x^2 + 3) \\cong \\mathbb{Z}[i\\sqrt{3}]$.",
      "solutionLines": [
        "**Dựng đồng cấu thế:** Xét $f: \\mathbb{Z}[x] \\to \\mathbb{Z}[i\\sqrt{3}]$ cho bởi $f(p(x)) = p(i\\sqrt{3})$. Dễ thấy $f$ bảo toàn phép cộng, phép nhân và $f(1) = 1$.",
        "**Chứng minh toàn ánh:** Với mọi $a + bi\\sqrt{3} \\in \\mathbb{Z}[i\\sqrt{3}]$ ($a, b \\in \\mathbb{Z}$), chọn $p(x) = a + bx \\in \\mathbb{Z}[x]$ thì $f(p) = a + bi\\sqrt{3}$.",
        "**Tính $\\operatorname{Ker}f$ (chiều $\\supseteq$):** Vì $f(x^2 + 3) = (i\\sqrt{3})^2 + 3 = 0$ nên $(x^2 + 3) \\subseteq \\operatorname{Ker}f$.",
        "**Tính $\\operatorname{Ker}f$ (chiều $\\subseteq$):** Với $p(x) \\in \\operatorname{Ker}f$, chia $p(x)$ cho đa thức monic $x^2 + 3$ trong $\\mathbb{Z}[x]$: $p(x) = (x^2 + 3)q(x) + rx + s$ ($r, s \\in \\mathbb{Z}$).",
        "Thay $x = i\\sqrt{3}$ ta có $ri\\sqrt{3} + s = 0 \\Rightarrow r = s = 0 \\Rightarrow p(x) \\in (x^2 + 3)$. Vậy $\\operatorname{Ker}f = (x^2 + 3)$, theo Định lí đẳng cấu vành suy ra $\\mathbb{Z}[x]/(x^2 + 3) \\cong \\mathbb{Z}[i\\sqrt{3}]$."
      ]
    },
    "commonMistakes": "Quên chứng minh chiều $\\operatorname{Ker}f \\subseteq I$ (thường phải dùng phép chia có dư với đa thức monic)."
  },
  {
    "id": "alg-08",
    "chapter": 3,
    "title": "Chứng minh Ideal nguyên tố / Ideal cực đại qua Vành thương",
    "whenToUse": "Khi đề yêu cầu kiểm tra một ideal $I$ trong vành giao hoán có đơn vị $A$ có là ideal nguyên tố hay cực đại không.",
    "steps": [
      "Bước 1 (Dùng đặc trưng vành thương — mạnh nhất!): Xây dựng toàn cấu $f: A \\to B$ có $\\operatorname{Ker}f = I$ để thu được $A/I \\cong B$.",
      "Bước 2 (Kết luận từ $B$): $I$ là **ideal nguyên tố** $\\Leftrightarrow B$ là **miền nguyên**; $I$ là **ideal cực đại** $\\Leftrightarrow B$ là **trường**.",
      "Bước 3 (Bác bỏ cực đại bằng kẹp ideal): Để chứng minh $I$ KHÔNG cực đại, hãy chỉ ra một ideal thực sự $M$ thỏa $I \\subsetneq M \\subsetneq A$ (và nhớ chứng minh rõ $M \\neq I$ và $M \\neq A$)."
    ],
    "workedExample": {
      "problem": "Trong vành đa thức $\\mathbb{Z}[x]$, xét hai ideal $I = (x, 3)$ và $J = (x)$. Hãy xác định mỗi ideal có phải là ideal nguyên tố hay ideal cực đại không.",
      "solutionLines": [
        "**Xét $I = (x, 3)$:** Dựng toàn cấu vành $f_1: \\mathbb{Z}[x] \\to \\mathbb{Z}_3$ bởi $f_1(p(x)) = \\overline{p(0)}$.",
        "Ta có $\\operatorname{Ker}f_1 = \\{p(x) \\in \\mathbb{Z}[x] \\mid 3 \\mid p(0)\\} = (x, 3)$, suy ra $\\mathbb{Z}[x]/(x, 3) \\cong \\mathbb{Z}_3$.",
        "Vì $\\mathbb{Z}_3$ là **trường**, nên $I = (x, 3)$ là **ideal cực đại** (và do đó cũng là ideal nguyên tố).",
        "**Xét $J = (x)$:** Dựng toàn cấu vành $f_2: \\mathbb{Z}[x] \\to \\mathbb{Z}$ bởi $f_2(p(x)) = p(0)$, có $\\operatorname{Ker}f_2 = (x) \\Rightarrow \\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$.",
        "Vì $\\mathbb{Z}$ là **miền nguyên** nhưng không phải trường, nên $J = (x)$ là **ideal nguyên tố nhưng KHÔNG cực đại** (thật vậy $(x) \\subsetneq (x, 3) \\subsetneq \\mathbb{Z}[x]$)."
      ]
    },
    "commonMistakes": "Nhầm rằng mọi ideal nguyên tố đều cực đại (chỉ đúng trong PID với ideal khác $(0)$, hoặc trong vành hữu hạn!)."
  },
  {
    "id": "alg-09",
    "chapter": 3,
    "title": "Áp dụng Định lí số dư Trung Hoa cho Vành (CRT)",
    "whenToUse": "Khi cần tách vành thương $A/(IJ) \\cong A/I \\times A/J$ (như $\\mathbb{Z}_{mn} \\cong \\mathbb{Z}_m \\times \\mathbb{Z}_n$ hoặc $\\mathbb{R}[x]/(x^2-1) \\cong \\mathbb{R} \\times \\mathbb{R}$) hoặc giải hệ phương trình đồng dư.",
    "steps": [
      "Bước 1 (Kiểm tra nguyên tố cùng nhau): Tìm tường minh $a \\in I$ và $b \\in J$ sao cho $a + b = 1$ (chứng tỏ $I + J = A$).",
      "Bước 2 (Chứng minh $I \\cap J = IJ$): Từ $z \\in I \\cap J \\Rightarrow z = z(a+b) = za + zb \\in IJ$.",
      "Bước 3 (Dựng toàn cấu $f: A \\to A/I \\times A/J$): $f(r) = (r+I, r+J)$ có $\\operatorname{Ker}f = I \\cap J$; với $(x+I, y+J)$, chọn nghiệm $r = xb + ya$ thì $f(r) = (x+I, y+J)$.",
      "Bước 4 (Kết luận): $A/(I \\cap J) = A/(IJ) \\cong A/I \\times A/J$."
    ],
    "workedExample": {
      "problem": "Áp dụng Định lí số dư Trung Hoa (CRT), chứng minh đẳng cấu vành $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R} \\times \\mathbb{R}$.",
      "solutionLines": [
        "**Chọn hai ideal:** Trong $\\mathbb{R}[x]$, đặt $I = (x - 1)$ và $J = (x + 1)$.",
        "**Chứng minh $I + J = \\mathbb{R}[x]$:** Ta có $\\dfrac{1}{2}(x + 1) - \\dfrac{1}{2}(x - 1) = 1 \\in I + J$, suy ra $I + J = \\mathbb{R}[x]$.",
        "**Xác định $I \\cap J$:** Vì $I + J = \\mathbb{R}[x]$ nên $I \\cap J = IJ = ((x - 1)(x + 1)) = (x^2 - 1)$.",
        "**Áp dụng CRT:** $\\mathbb{R}[x]/(x^2 - 1) = \\mathbb{R}[x]/(I \\cap J) \\cong \\mathbb{R}[x]/(x - 1) \\times \\mathbb{R}[x]/(x + 1)$.",
        "Mà $\\mathbb{R}[x]/(x - 1) \\cong \\mathbb{R}$ và $\\mathbb{R}[x]/(x + 1) \\cong \\mathbb{R}$ (qua đồng cấu thế $x = 1$ và $x = -1$), nên $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R} \\times \\mathbb{R}$."
      ]
    },
    "commonMistakes": "Quên chứng minh $I + J = A$ bằng cách chỉ ra tường minh $a + b = 1$."
  },
  {
    "id": "alg-10",
    "chapter": 5,
    "title": "Chứng minh Vành Euclid (ED $\\Rightarrow$ PID) bằng hàm chuẩn $N(\\alpha)$",
    "whenToUse": "Chứng minh các vành bậc hai như $\\mathbb{Z}[i]$, $\\mathbb{Z}[\\sqrt{2}]$, $\\mathbb{Z}[i\\sqrt{2}]$, $\\mathbb{Z}[\\sqrt{3}]$ là vành Euclid (từ đó suy ra PID và UFD).",
    "steps": [
      "Bước 1 (Chọn hàm chuẩn nhân tính): Đặt $N(a + b\\sqrt{d}) = |a^2 - d b^2| \\in \\mathbb{N}$ (với $d \\in \\{-1, -2, 2, 3\\}$). Nêu tính nhân tính $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$.",
      "Bước 2 (Chia trong trường thương $\\mathbb{Q}(\\sqrt{d})$): Với $\\alpha, \\beta \\in A$ ($\\beta \\neq 0$), viết $\\dfrac{\\alpha}{\\beta} = x + y\\sqrt{d}$ với $x, y \\in \\mathbb{Q}$.",
      "Bước 3 (Làm tròn nguyên gần nhất): Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|x - q_1| \\le \\dfrac{1}{2}$ và $|y - q_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2\\sqrt{d} \\in A$ và $r = \\alpha - \\beta q \\in A$.",
      "Bước 4 (Đánh giá $N(r) < N(\\beta)$): Tính $N\\left(\\dfrac{\\alpha}{\\beta} - q\\right) = |(x-q_1)^2 - d(y-q_2)^2| \\le \\max\\left(\\dfrac{1}{4}, \\dfrac{|d|}{4}\\right)$ (với $d>0$) hoặc $\\dfrac{1+|d|}{4}$ (với $d<0$). Chỉ ra giá trị này $< 1$, suy ra $N(r) = N(\\beta) N\\left(\\dfrac{\\alpha}{\\beta} - q\\right) < N(\\beta)$!"
    ],
    "workedExample": {
      "problem": "Chứng minh vành $\\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$ là một vành Euclid (ED).",
      "solutionLines": [
        "**Chọn hàm chuẩn:** Định nghĩa $N: \\mathbb{Z}[i\\sqrt{2}] \\to \\mathbb{N}$ bởi $N(a + bi\\sqrt{2}) = a^2 + 2b^2$. Chuẩn có tính nhân tính $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$ và $N(\\alpha) = 0 \\Leftrightarrow \\alpha = 0$.",
        "**Chia trong trường thương $\\mathbb{Q}(i\\sqrt{2})$:** Lấy $\\alpha, \\beta \\in \\mathbb{Z}[i\\sqrt{2}]$ với $\\beta \\neq 0$, viết $\\dfrac{\\alpha}{\\beta} = x + yi\\sqrt{2}$ ($x, y \\in \\mathbb{Q}$).",
        "**Làm tròn nguyên gần nhất:** Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|x - q_1| \\le \\dfrac{1}{2}$ và $|y - q_2| \\le \\dfrac{1}{2}$. Đặt $q = q_1 + q_2 i\\sqrt{2} \\in \\mathbb{Z}[i\\sqrt{2}]$ và $r = \\alpha - \\beta q \\in \\mathbb{Z}[i\\sqrt{2}]$.",
        "**Đánh giá phần dư:** $N\\left(\\dfrac{\\alpha}{\\beta} - q\\right) = (x - q_1)^2 + 2(y - q_2)^2 \\le \\dfrac{1}{4} + 2 \\cdot \\dfrac{1}{4} = \\dfrac{3}{4} < 1$.",
        "**Kết luận:** $N(r) = N(\\beta) \\cdot N\\left(\\dfrac{\\alpha}{\\beta} - q\\right) \\le \\dfrac{3}{4} N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid."
      ]
    },
    "commonMistakes": "Nhầm công thức chặn trên khi $d > 0$: vì có dấu trừ $|(x-q_1)^2 - d(y-q_2)^2|$ nên phải dùng $\\max\\left(\\dfrac{1}{4}, \\dfrac{d}{4}\\right)$, KHÔNG được cộng $\\dfrac{1+d}{4}$ (nếu cộng với $d=3$ sẽ ra $1$, hỏng bất đẳng thức chặt $<1$!)."
  },
  {
    "id": "alg-11",
    "chapter": 5,
    "title": "Chứng minh miền nguyên KHÔNG phải ED / PID / UFD bằng chuẩn $N(\\alpha)$",
    "whenToUse": "Các bài phản ví dụ kinh điển trên $\\mathbb{Z}[i\\sqrt{3}]$, $\\mathbb{Z}[i\\sqrt{5}]$, $\\mathbb{Z}[\\sqrt{10}]$, $\\mathbb{Z}[3i]$.",
    "steps": [
      "Bước 1 (Tìm hai cách phân tích khác nhau): Ví dụ $4 = 2 \\cdot 2 = (1 + i\\sqrt{3})(1 - i\\sqrt{3})$ trong $\\mathbb{Z}[i\\sqrt{3}]$, hoặc $6 = 2 \\cdot 3 = (1 + i\\sqrt{5})(1 - i\\sqrt{5})$ trong $\\mathbb{Z}[i\\sqrt{5}]$.",
      "Bước 2 (Tìm đơn vị $U(A)$): Giải $N(\\alpha) = 1$ để xác định tất cả phần tử khả nghịch (thường chỉ là $\\{\\pm 1\\}$).",
      "Bước 3 (Chứng minh các nhân tử bất khả quy): Nếu $\\alpha = \\beta\\gamma$ với $\\beta, \\gamma \\notin U(A)$ thì $N(\\beta) > 1, N(\\gamma) > 1$ và $N(\\beta)N(\\gamma) = N(\\alpha)$. Kiểm tra phương trình $N(\\beta) = k$ (ví dụ $a^2 + 5b^2 = 2$ hoặc $3$) **vô nghiệm nguyên**!",
      "Bước 4 (Kiểm tra không liên kết & Kết luận): Chỉ ra $2$ không liên kết với $1 \\pm i\\sqrt{5}$ (vì khác chuẩn hoặc thương không thuộc $A$). Vậy $A$ KHÔNG phải UFD $\\Rightarrow$ KHÔNG phải PID $\\Rightarrow$ KHÔNG phải ED."
    ],
    "workedExample": {
      "problem": "Chứng minh miền nguyên $\\mathbb{Z}[i\\sqrt{5}] = \\{a + bi\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\}$ không phải là vành nhân tử hóa duy nhất (UFD), từ đó suy ra không là PID và không là ED.",
      "solutionLines": [
        "**Chỉ ra hai cách phân tích:** Trong $\\mathbb{Z}[i\\sqrt{5}]$, ta có $6 = 2 \\cdot 3 = (1 + i\\sqrt{5})(1 - i\\sqrt{5})$.",
        "**Tìm tập đơn vị:** Dùng chuẩn $N(a + bi\\sqrt{5}) = a^2 + 5b^2$. Giải $N(\\alpha) = 1 \\Leftrightarrow a^2 + 5b^2 = 1 \\Leftrightarrow \\alpha = \\pm 1$, nên $U(\\mathbb{Z}[i\\sqrt{5}]) = \\{\\pm 1\\}$.",
        "**Chứng minh $2, 3, 1 \\pm i\\sqrt{5}$ bất khả quy:** Phương trình $a^2 + 5b^2 = 2$ và $a^2 + 5b^2 = 3$ đều vô nghiệm nguyên.",
        "Do đó không có phần tử nào có chuẩn $2$ hay $3$. Suy ra mọi phần tử có chuẩn $4$ (như $2$), chuẩn $9$ (như $3$) và chuẩn $6$ (như $1 \\pm i\\sqrt{5}$) đều **bất khả quy**.",
        "**Không liên kết & Kết luận:** Vì $N(2) = 4 \\neq 6 = N(1 \\pm i\\sqrt{5})$ nên $2$ không liên kết với $1 \\pm i\\sqrt{5}$. Vậy $\\mathbb{Z}[i\\sqrt{5}]$ không là UFD, kéo theo không là PID và không là ED."
      ]
    },
    "commonMistakes": "Chỉ viết ra $6 = 2\\cdot 3 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ mà QUÊN chứng minh $2, 3, 1\\pm i\\sqrt{5}$ bất khả quy và không liên kết."
  },
  {
    "id": "alg-12",
    "chapter": 6,
    "title": "Chứng minh Đa thức bất khả quy trên $\\mathbb{Q}[x]$ và $\\mathbb{Z}[x]$",
    "whenToUse": "Các bài chứng minh $f(x) \\in \\mathbb{Z}[x]$ bất khả quy trên $\\mathbb{Q}[x]$ (hoặc $\\mathbb{Z}[x]$).",
    "steps": [
      "Bước 1 (Thử Tiêu chuẩn Eisenstein trực tiếp): Tìm số nguyên tố $p$ sao cho $p \\nmid a_n$, $p \\mid a_i$ ($\\forall i < n$) và $p^2 \\nmid a_0$.",
      "Bước 2 (Đổi biến $x \\mapsto x + c$ hoặc đa thức ngược $x^n f(1/x)$): Nếu Eisenstein không khớp trực tiếp (đặc biệt đa thức chia đường tròn $\\Phi_p(x) = x^{p-1} + \\dots + 1$), hãy thử $g(y) = f(y + 1)$ hoặc $f(y - 1)$ rồi áp dụng Eisenstein!",
      "Bước 3 (Bậc 2, 3 — Kiểm tra nghiệm hữu tỉ): Thử mọi nghiệm hữu tỉ dạng $p/q$ ($p \\mid a_0, q \\mid a_n$). Nếu vô nghiệm hữu tỉ thì bất khả quy trên $\\mathbb{Q}[x]$.",
      "Bước 4 (Bậc 4 không có nghiệm hữu tỉ — Hệ số bất định): Giả sử $f(x) = (x^2 + ax + b)(x^2 + cx + d)$ trong $\\mathbb{Z}[x]$ (nhờ Bổ đề Gauss), đồng nhất hệ số và dẫn tới mâu thuẫn."
    ],
    "workedExample": {
      "problem": "Cho số nguyên tố $p$. Chứng minh đa thức chia đường tròn $\\Phi_p(x) = x^{p-1} + x^{p-2} + \\dots + x + 1$ bất khả quy trên $\\mathbb{Q}[x]$.",
      "solutionLines": [
        "**Đổi biến $x = y + 1$:** Từ $\\Phi_p(x) = \\dfrac{x^p - 1}{x - 1}$, thay $x = y + 1$ ta thu được:",
        "$g(y) = \\Phi_p(y + 1) = \\dfrac{(y + 1)^p - 1}{y} = y^{p-1} + \\binom{p}{1}y^{p-2} + \\dots + \\binom{p}{p-2}y + p$.",
        "**Kiểm tra Tiêu chuẩn Eisenstein với số nguyên tố $p$:** Hệ số bậc cao nhất $a_{p-1} = 1$ không chia hết cho $p$.",
        "Mọi hệ số $\\binom{p}{k}$ ($1 \\le k \\le p - 1$) đều chia hết cho $p$, và hệ số tự do $a_0 = p$ không chia hết cho $p^2$.",
        "**Kết luận:** Theo tiêu chuẩn Eisenstein, $g(y)$ bất khả quy trên $\\mathbb{Q}[y]$. Vì phép đổi biến $x = y + 1$ là tự đẳng cấu vành của $\\mathbb{Q}[x]$, suy ra $\\Phi_p(x)$ bất khả quy trên $\\mathbb{Q}[x]$."
      ]
    },
    "commonMistakes": "Kết luận sai cho bậc $\\ge 4$: vô nghiệm trên $\\mathbb{Q}$ KHÔNG suy ra bất khả quy (ví dụ $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$)."
  },
  {
    "id": "alg-13",
    "chapter": 1,
    "title": "Áp dụng Bổ đề Zorn (Chứng minh tồn tại phần tử cực đại / cực tiểu)",
    "whenToUse": "Khi cần chứng minh sự tồn tại của một đối tượng tối đại trong cấu trúc vô hạn (như cơ sở của không gian vectơ tùy ý, ideal cực đại chứa một ideal thực sự, hệ sinh cực tiểu).",
    "steps": [
      "Bước 1 (Xây dựng tập sắp thứ tự $(X, \\subseteq)$): Định nghĩa tập hợp $X$ gồm tất cả các đối tượng thỏa mãn tính chất cần mở rộng (VD: tập các hệ độc lập tuyến tính trong $V$), kiểm tra $X \\neq \\varnothing$ và trang bị quan hệ thứ tự bao hàm $\\subseteq$.",
      "Bước 2 (Lấy dây chuyền bất kỳ): Gọi $\\mathcal{A} = \\{A_i\\}_{i \\in I}$ là một dây chuyền khác rỗng bất kỳ trong $(X, \\subseteq)$.",
      "Bước 3 (Kiểm tra chặn trên $U = \\bigcup_{i \\in I} A_i \\in X$): Chứng minh hợp $U$ vẫn thỏa mãn tính chất của $X$ (mẹo cốt lõi: mọi tập con hữu hạn của $U$ đều nằm gọn trong cùng một $A_{i_0}$ nào đó nhờ tính dây chuyền!). Rõ ràng $A_i \\subseteq U, \\forall i \\in I$ nên $U$ là chặn trên của $\\mathcal{A}$.",
      "Bước 4 (Suy ra phần tử cực đại & phản chứng kết luận): Theo Bổ đề Zorn, $X$ có phần tử cực đại $B$. Dùng phản chứng để chứng tỏ $B$ thỏa mãn yêu cầu đề bài (VD: nếu có $x \\in V \\setminus \\langle B \\rangle$ thì $B \\cup \\{x\\} \\in X$ lớn hơn thực sự $B$, mâu thuẫn tính cực đại)."
    ],
    "workedExample": {
      "problem": "Sử dụng Bổ đề Zorn, chứng minh rằng mọi không gian vectơ $V$ trên trường $K$ đều có ít nhất một cơ sở.",
      "solutionLines": [
        "**Bước 1 — Dựng $(X, \\subseteq)$:** Đặt $X = \\{S \\subseteq V \\mid S \\text{ độc lập tuyến tính}\\}$. Vì $\\varnothing \\in X$ (quy ước tập rỗng độc lập tuyến tính) nên $X \\neq \\varnothing$. Sắp thứ tự $X$ bởi quan hệ bao hàm $\\subseteq$.",
        "**Bước 2 — Lấy dây chuyền:** Gọi $\\mathcal{A} = \\{A_i\\}_{i \\in I}$ là một dây chuyền bất kỳ trong $(X, \\subseteq)$. Xét hợp $U = \\bigcup_{i \\in I} A_i$.",
        "**Bước 3 — Chứng minh $U \\in X$ (chặn trên của $\\mathcal{A}$):** Lấy hữu hạn vectơ $v_1, v_2, \\dots, v_k \\in U$ và giả sử $c_1 v_1 + c_2 v_2 + \\dots + c_k v_k = 0$ ($c_j \\in K$).",
        "Với mỗi $j \\in \\{1, \\dots, k\\}$, tồn tại $i_j \\in I$ sao cho $v_j \\in A_{i_j}$. Vì $\\mathcal{A}$ là dây chuyền (mọi cặp so sánh được) và có hữu hạn chỉ số $i_1, \\dots, i_k$, tồn tại $i_0 \\in \\{i_1, \\dots, i_k\\}$ sao cho $A_{i_j} \\subseteq A_{i_0}$ với mọi $j$, suy ra $v_1, \\dots, v_k \\in A_{i_0}$.",
        "Do $A_{i_0} \\in X$ độc lập tuyến tính, ta suy ra $c_1 = c_2 = \\dots = c_k = 0$. Vậy $U$ độc lập tuyến tính, tức $U \\in X$. Hiển nhiên $A_i \\subseteq U$ với mọi $i \\in I$, nên $U$ là chặn trên của $\\mathcal{A}$ trong $X$.",
        "**Bước 4 — Suy ra cơ sở bằng phản chứng:** Theo Bổ đề Zorn, $X$ có phần tử cực đại $B$ (nên $B$ độc lập tuyến tính). Ta chứng minh $B$ là hệ sinh của $V$.",
        "Giả sử phản chứng tồn tại $x \\in V \\setminus \\langle B \\rangle$. Khi đó tập $B \\cup \\{x\\}$ độc lập tuyến tính (vì nếu $c x + \\sum c_j b_j = 0$ với $c \\neq 0$ thì $x \\in \\langle B \\rangle$, vô lí; còn $c = 0$ kéo theo mọi $c_j = 0$ do $B$ độc lập tuyến tính).",
        "Suy ra $B \\cup \\{x\\} \\in X$ và $B \\subsetneq B \\cup \\{x\\}$, mâu thuẫn với tính cực đại của $B$. Vậy $B$ vừa độc lập tuyến tính vừa là hệ sinh của $V$, tức $B$ là cơ sở của $V$."
      ]
    },
    "thinkingNote": [
      "Tại sao phép hợp $U = \\bigcup A_i$ lại hoạt động trơn tru cho 'độc lập tuyến tính' (hay 'ideal thực sự' không chứa $1$)? Vì cả hai điều kiện này đều có **tính hữu hạn**: một hệ độc lập tuyến tính khi và chỉ khi mọi tập con *hữu hạn* của nó độc lập tuyến tính; một ideal thực sự khi và chỉ khi nó không chứa phần tử đơn vị $1$.",
      "Nhờ tính dây chuyền, bất kỳ tập con hữu hạn nào của $U$ cũng rơi vào cùng một mắt xích $A_{i_0}$ lớn nhất trong hữu hạn mắt xích liên quan!"
    ],
    "commonMistakes": "Viết nhầm phép hợp $B \\cup \\{x\\}$ thành phép giao $B \\cap \\{x\\}$ ở bước phản chứng; hoặc quên giải thích tại sao hữu hạn vectơ $v_1, \\dots, v_k \\in U$ lại cùng thuộc một $A_{i_0}$ (phải dùng giả thiết $\\mathcal{A}$ là dây chuyền!)."
  },
  {
    "id": "alg-14",
    "chapter": 3,
    "title": "Tìm tất cả các tự đẳng cấu trường $f: K \\to K$",
    "whenToUse": "Khi đề bài cho trường mở rộng bậc hai $K = \\mathbb{Q}(\\alpha) = \\{a + b\\alpha \\mid a, b \\in \\mathbb{Q}\\}$ (như $\\mathbb{Q}(\\sqrt{d})$ hoặc $\\mathbb{Q}(i\\sqrt{d})$) và yêu cầu tìm mọi tự đẳng cấu trường $f: K \\to K$.",
    "steps": [
      "Bước 1 (Cố định trường con $\\mathbb{Q}$): Vì $f$ là đẳng cấu trường nên $f(1) = 1$ (chứng minh từ $f(1) = f(1\\cdot 1) = f(1)^2$ và $f(1) \\neq 0$). Dùng tính đồng cấu cộng suy ra $f(n) = n$ ($\\forall n \\in \\mathbb{Z}$), rồi dùng $q \\cdot f(p/q) = f(p) = p$ suy ra $f(r) = r$ với mọi $r \\in \\mathbb{Q}$.",
      "Bước 2 (Biểu diễn $f$ qua ảnh của phần tử sinh $\\alpha$): Với mọi $a, b \\in \\mathbb{Q}$, ta có $f(a + b\\alpha) = f(a) + f(b)f(\\alpha) = a + b f(\\alpha)$. Do đó $f$ được xác định hoàn toàn bởi $f(\\alpha)$.",
      "Bước 3 (Lập phương trình đại số cho $f(\\alpha)$): Tác động $f$ lên phương trình đại số của $\\alpha$ (VD: $\\alpha^2 = -7 \\Rightarrow f(\\alpha)^2 = f(-7) = -7$). Thay $f(\\alpha) = x + y\\alpha$ ($x, y \\in \\mathbb{Q}$), đồng nhất hai vế để giải hệ tìm $(x, y)$.",
      "Bước 4 (Kiểm tra ngược & Kết luận): Xác nhận mỗi công thức tìm được thực sự là một tự đẳng cấu trường (bảo toàn cộng, nhân và là song ánh), rồi liệt kê đầy đủ kết quả."
    ],
    "workedExample": {
      "problem": "Cho trường con $A = \\mathbb{Q}(i\\sqrt{7}) = \\{a + bi\\sqrt{7} \\mid a, b \\in \\mathbb{Q}\\}$ của $\\mathbb{C}$. Tìm tất cả các tự đẳng cấu trường $f: A \\to A$.",
      "solutionLines": [
        "**Bước 1 — Chứng minh $f(r) = r$ với mọi $r \\in \\mathbb{Q}$:** Vì $f$ là đẳng cấu trường nên $f(1) \\neq 0$ và $f(1) = f(1 \\cdot 1) = f(1)^2 \\Rightarrow f(1) = 1$.",
        "Bằng quy nạp theo phép cộng và phần tử đối, ta có $f(n) = n$ với mọi $n \\in \\mathbb{Z}$.",
        "Với mọi $r = \\dfrac{p}{q} \\in \\mathbb{Q}$ ($p, q \\in \\mathbb{Z}, q \\neq 0$): $q \\cdot f\\!\\left(\\dfrac{p}{q}\\right) = f(q)f\\!\\left(\\dfrac{p}{q}\\right) = f(p) = p \\Rightarrow f\\!\\left(\\dfrac{p}{q}\\right) = \\dfrac{p}{q}$.",
        "**Bước 2 — Quy về tìm $f(i\\sqrt{7})$:** Với mọi $a, b \\in \\mathbb{Q}$, ta có $f(a + bi\\sqrt{7}) = f(a) + f(b)f(i\\sqrt{7}) = a + b f(i\\sqrt{7})$.",
        "**Bước 3 — Giải phương trình cho $f(i\\sqrt{7})$:** Ta có $(i\\sqrt{7})^2 = -7$. Tác động $f$ hai vế: $f(i\\sqrt{7})^2 = f\\big((i\\sqrt{7})^2\\big) = f(-7) = -7$.",
        "Đặt $f(i\\sqrt{7}) = x + yi\\sqrt{7}$ với $x, y \\in \\mathbb{Q}$. Thay vào phương trình trên: $(x + yi\\sqrt{7})^2 = -7 \\Leftrightarrow (x^2 - 7y^2) + 2xy\\,i\\sqrt{7} = -7 + 0\\cdot i\\sqrt{7}$.",
        "Vì $x, y \\in \\mathbb{Q}$ và $i\\sqrt{7} \\notin \\mathbb{Q}$, đồng nhất phần thực và phần ảo: $\\begin{cases} 2xy = 0 \\\\ x^2 - 7y^2 = -7 \\end{cases}$.",
        "Nếu $y = 0$ thì $x^2 = -7$ (vô nghiệm trong $\\mathbb{Q}$). Vậy $x = 0$, suy ra $-7y^2 = -7 \\Leftrightarrow y^2 = 1 \\Leftrightarrow y = \\pm 1$.",
        "Do đó $f(i\\sqrt{7}) = i\\sqrt{7}$ hoặc $f(i\\sqrt{7}) = -i\\sqrt{7}$.",
        "**Bước 4 — Kiểm tra ngược & Kết luận:** Cả hai ánh xạ $f_1(a + bi\\sqrt{7}) = a + bi\\sqrt{7}$ (ánh xạ đồng nhất) và $f_2(a + bi\\sqrt{7}) = a - bi\\sqrt{7}$ (phép liên hợp phức) đều dễ dàng kiểm tra là tự đẳng cấu trường của $A$. Vậy có đúng $2$ tự đẳng cấu trường của $A$."
      ]
    },
    "commonMistakes": "Sai dấu kinh điển $(i\\sqrt{7})^2 = 7$ thay vì $-7$, hoặc chép thiếu đơn vị ảo $i$ ở kết luận $f_1(a+bi\\sqrt{7}) = a + b\\sqrt{7}$; ngoài ra hay quên bước chứng minh $f|_{\\mathbb{Q}} = \\operatorname{id}_{\\mathbb{Q}}$."
  },
  {
    "id": "alg-15",
    "chapter": 3,
    "title": "Xác định vành con bé nhất / trường con sinh bởi một tập",
    "whenToUse": "Khi đề bài yêu cầu chứng minh một tập $S$ (như $\\mathbb{Z}[1/6], \\mathbb{Z}[1/10], \\mathbb{Q}(\\sqrt{d})$) là vành con bé nhất (hoặc trường con bé nhất) của $\\mathbb{Q}$ hoặc $\\mathbb{R}$ chứa một tập phần tử sinh cho trước.",
    "steps": [
      "Bước 1 (Chiều 1 — $S$ là vành/trường con chứa tập sinh $E$): Chứng minh $S$ khác rỗng, đóng với phép trừ và phép nhân (thêm nghịch đảo nếu là trường con), và kiểm tra trực tiếp mọi phần tử của $E$ đều nằm trong $S$. Suy ra $R \\subseteq S$ (với $R$ là vành/trường con bé nhất chứa $E$).",
      "Bước 2 (Chiều 2 — Mọi vành/trường con $R$ chứa $E$ đều phải chứa $S$): Xuất phát từ các phần tử trong $E$, dùng phép cộng, trừ, nhân (và chia nếu là trường con) cùng các số nguyên trong $\\mathbb{Z} \\subseteq R$ (hay thuật toán Bézout) để 'chế tạo' ra phần tử sinh cơ bản của $S$ (VD: $\\dfrac{1}{p}, \\dfrac{1}{q}, \\dfrac{1}{pq}$).",
      "Bước 3 (Kết luận hai chiều): Từ $R \\subseteq S$ và $S \\subseteq R$, kết luận $R = S$."
    ],
    "workedExample": {
      "problem": "Chứng minh rằng vành con bé nhất của $\\mathbb{Q}$ chứa $\\mathbb{Z}$ và hai số $\\dfrac{2}{5}, \\dfrac{3}{16}$ là $\\mathbb{Z}\\!\\left[\\dfrac{1}{10}\\right] = \\left\\{\\dfrac{m}{10^k} \\;\\middle|\\; m \\in \\mathbb{Z},\\; k \\in \\mathbb{N}\\right\\}$.",
      "solutionLines": [
        "Gọi $R$ là vành con bé nhất của $\\mathbb{Q}$ chứa $\\mathbb{Z}$ và $\\dfrac{2}{5}, \\dfrac{3}{16}$, và đặt $S = \\mathbb{Z}\\!\\left[\\dfrac{1}{10}\\right]$.",
        "**Chiều 1 — Chứng minh $R \\subseteq S$:** Trước hết $S$ là vành con của $\\mathbb{Q}$ vì $0 = \\dfrac{0}{10^0} \\in S$, và với $\\dfrac{m}{10^k}, \\dfrac{n}{10^l} \\in S$ (giả sử $k \\ge l$) ta có $\\dfrac{m}{10^k} - \\dfrac{n}{10^l} = \\dfrac{m - n\\cdot 10^{k-l}}{10^k} \\in S$ và $\\dfrac{m}{10^k}\\cdot\\dfrac{n}{10^l} = \\dfrac{mn}{10^{k+l}} \\in S$.",
        "Hơn nữa $S$ chứa $\\mathbb{Z}$ (chọn $k = 0$), chứa $\\dfrac{2}{5} = \\dfrac{4}{10^1} \\in S$, và chứa $\\dfrac{3}{16} = \\dfrac{3 \\cdot 5^4}{2^4 \\cdot 5^4} = \\dfrac{1875}{10^4} \\in S$.",
        "Vì $R$ là vành con bé nhất chứa $\\mathbb{Z}, \\dfrac{2}{5}, \\dfrac{3}{16}$, ta suy ra $R \\subseteq S$.",
        "**Chiều 2 — Chứng minh $S \\subseteq R$:** Vì $R$ là vành con chứa $\\mathbb{Z}, \\dfrac{2}{5}, \\dfrac{3}{16}$ nên $R$ đóng với phép nhân và trừ:",
        "• Từ $\\dfrac{3}{16} \\in R$ và $8 \\in \\mathbb{Z} \\subseteq R \\Rightarrow 8 \\cdot \\dfrac{3}{16} = \\dfrac{3}{2} \\in R \\Rightarrow \\dfrac{3}{2} - 1 = \\dfrac{1}{2} \\in R$.",
        "• Từ $\\dfrac{2}{5} \\in R$ và $3 \\in \\mathbb{Z} \\subseteq R \\Rightarrow 3 \\cdot \\dfrac{2}{5} = \\dfrac{6}{5} \\in R \\Rightarrow \\dfrac{6}{5} - 1 = \\dfrac{1}{5} \\in R$.",
        "• Nhân hai kết quả trên: $\\dfrac{1}{2} \\cdot \\dfrac{1}{5} = \\dfrac{1}{10} \\in R$.",
        "Do $R$ đóng với phép nhân và chứa $\\mathbb{Z}$, với mọi $m \\in \\mathbb{Z}, k \\in \\mathbb{N}$ ta có $\\dfrac{m}{10^k} = m \\cdot \\left(\\dfrac{1}{10}\\right)^k \\in R$. Vậy $S \\subseteq R$.",
        "**Kết luận:** Từ $R \\subseteq S$ và $S \\subseteq R$, ta có $R = \\mathbb{Z}\\!\\left[\\dfrac{1}{10}\\right]$."
      ]
    },
    "thinkingNote": [
      "Bí quyết tổng quát cho dạng bài $\\mathbb{Z}[1/m]$: phân tích các mẫu số tối giản ra thừa số nguyên tố ($5 = 5$, $16 = 2^4$) rồi lấy tích các thừa số nguyên tố phân biệt ($m = 2 \\cdot 5 = 10$).",
      "Để 'rút' $\\dfrac{1}{p}$ từ phân số tối giản $\\dfrac{a}{p^r}$, ta nhân với $p^{r-1}$ để hạ mẫu xuống còn $p$ (ra $\\dfrac{a}{p}$), rồi dùng đẳng thức Bézout $ua + vp = 1$ để lấy $u \\cdot \\dfrac{a}{p} + v = \\dfrac{1}{p} \\in R$!"
    ],
    "commonMistakes": "Chỉ chứng minh được $R \\subseteq S$ (kiểm tra các phần tử sinh nằm trong $S$) mà quên chứng minh chiều ngược $S \\subseteq R$, hoặc quên chứng minh $S$ thực sự là một vành con của $\\mathbb{Q}$."
  }
];
})();

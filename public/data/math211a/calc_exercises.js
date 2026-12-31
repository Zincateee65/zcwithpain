/* MATH211A — Trụ cột 4: 16 Bài tập Tính toán (Lời giải trực tiếp tách từng dòng, không gợi ý, không Barem ở Tab 4) */
(function () {
  'use strict';
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.calcExercises = [
  {
    "id": "ex-calc-01",
    "chapter": 2,
    "difficulty": "standard",
    "source": "K74 CLC (Câu 2b) & Chuẩn ĐHSP",
    "title": "Tính cấp phần tử trong $\\mathbb{Z}_{12}, U(\\mathbb{Z}_{15})$ và $\\Omega$",
    "statement": "Tính cấp của các phần tử sau: (a) $\\bar{8}$ trong nhóm cộng $(\\mathbb{Z}_{12}, +)$; (b) $\\bar{2}$ trong nhóm nhân các phần tử khả nghịch $U(\\mathbb{Z}_{15})$; (c) $\\omega = \\cos\\dfrac{3\\pi}{5} + i\\sin\\dfrac{3\\pi}{5}$ trong nhóm nhân $\\Omega = \\{\\cos\\varphi + i\\sin\\varphi \\mid \\varphi \\in \\mathbb{R}\\}$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Cấp của $\\bar{8}$ trong $(\\mathbb{Z}_{12}, +)$",
        "content": "Ta có $\\operatorname{ord}(\\bar{8}) = \\dfrac{12}{\\gcd(12, 8)} = \\dfrac{12}{4} = 3$. Kiểm tra trực tiếp: $1\\cdot\\bar{8}=\\bar{8}$, $2\\cdot\\bar{8}=\\bar{4}$, $3\\cdot\\bar{8}=\\bar{0}$."
      },
      {
        "label": "Ý (b): Cấp của $\\bar{2}$ trong $U(\\mathbb{Z}_{15})$",
        "content": "Tính lũy thừa modulo $15$: $\\bar{2}^1 = \\bar{2}$, $\\bar{2}^2 = \\bar{4}$, $\\bar{2}^3 = \\bar{8}$, $\\bar{2}^4 = \\overline{16} = \\bar{1}$. Vậy $\\operatorname{ord}(\\bar{2}) = 4$."
      },
      {
        "label": "Ý (c): Cấp của $\\omega$ trong $\\Omega$",
        "content": "Với $m \\in \\mathbb{Z}^+$, theo công thức Moivre: $\\omega^m = \\cos\\dfrac{3m\\pi}{5} + i\\sin\\dfrac{3m\\pi}{5} = 1 \\Leftrightarrow \\dfrac{3m\\pi}{5} = 2k\\pi \\; (k \\in \\mathbb{Z}) \\Leftrightarrow 3m = 10k$. Vì $\\gcd(3, 10) = 1$, điều này tương đương $10 \\mid m$. Số nguyên dương nhỏ nhất là $m = 10$, nên $\\operatorname{ord}(\\omega) = 10$."
      }
    ],
    "commonMistakes": "Nhiều bạn quên điều kiện $2k\\pi$ mà chỉ giải $\\dfrac{3m\\pi}{5} = k\\pi$ dẫn đến đáp số sai là $5$ (nhưng $\\omega^5 = \\cos 3\\pi + i\\sin 3\\pi = -1 \\neq 1$).",
    "rubric": [
      "Tính đúng $\\operatorname{ord}(\\bar{8}) = 3$ trong $(\\mathbb{Z}_{12}, +)$ (0,5đ).",
      "Tính đúng $\\operatorname{ord}(\\bar{2}) = 4$ trong $U(\\mathbb{Z}_{15})$ (0,75đ).",
      "Lập luận $\\omega^m = 1 \\Leftrightarrow 3m = 10k$ và chỉ ra $m_{\\min} = 10$ (1,25đ)."
    ]
  },
  {
    "id": "ex-calc-02",
    "chapter": 2,
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §5",
    "title": "Phân tích xích rời nhau, dấu và cấp phần tử trong $S_6$",
    "statement": "Trong nhóm đối xứng $S_6$, xét phép thế $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\\\ 3 & 5 & 4 & 1 & 6 & 2 \\end{pmatrix}$ và $\\tau = (1\\,3\\,5)(2\\,4\\,6)(1\\,2)$. (a) Phân tích $\\sigma$ và $\\tau$ thành tích các xích rời nhau; (b) Tính cấp $\\operatorname{ord}(\\sigma), \\operatorname{ord}(\\tau)$ và dấu $\\operatorname{sgn}(\\sigma), \\operatorname{sgn}(\\tau)$; (c) Tính $\\sigma^{2025}$.",
    "solutionSteps": [
      {
        "label": "Phân tích $\\sigma$",
        "content": "Theo dõi quỹ đạo: $1 \\mapsto 3 \\mapsto 4 \\mapsto 1$ và $2 \\mapsto 5 \\mapsto 6 \\mapsto 2$. Vậy $\\sigma = (1\\,3\\,4)(2\\,5\\,6)$ là tích hai xích rời nhau độ dài $3$."
      },
      {
        "label": "Phân tích $\\tau$",
        "content": "Hợp từ phải sang trái: $1 \\mapsto 2 \\mapsto 4 \\mapsto 4$; $4 \\mapsto 4 \\mapsto 6 \\mapsto 6$; $6 \\mapsto 6 \\mapsto 2 \\mapsto 2$; $2 \\mapsto 1 \\mapsto 1 \\mapsto 3$; $3 \\mapsto 3 \\mapsto 3 \\mapsto 5$; $5 \\mapsto 5 \\mapsto 5 \\mapsto 1$. Suy ra $\\tau = (1\\,4\\,6\\,2\\,3\\,5)$ là một xích độ dài $6$."
      },
      {
        "label": "Cấp, dấu và $\\sigma^{2025}$",
        "content": "$\\operatorname{ord}(\\sigma) = \\operatorname{lcm}(3, 3) = 3$, $\\operatorname{sgn}(\\sigma) = (-1)^2(-1)^2 = 1$ (chẵn). $\\operatorname{ord}(\\tau) = 6$, $\\operatorname{sgn}(\\tau) = (-1)^5 = -1$ (lẻ). Vì $2025 = 3 \\cdot 675$ chia hết cho $\\operatorname{ord}(\\sigma) = 3$, ta có $\\sigma^{2025} = \\operatorname{id}$."
      }
    ],
    "commonMistakes": "Nhầm thứ tự nhân phép thế từ trái sang phải; hoặc tính cấp bằng tổng độ dài xích thay vì $\\operatorname{lcm}$.",
    "rubric": [
      "Phân tích đúng $\\sigma = (1\\,3\\,4)(2\\,5\\,6)$ và $\\tau = (1\\,4\\,6\\,2\\,3\\,5)$ (1,0đ).",
      "Tính đúng cấp và dấu của cả hai phép thế (1,0đ).",
      "Suy ra $\\sigma^{2025} = \\operatorname{id}$ (0,5đ)."
    ]
  },
  {
    "id": "ex-calc-03",
    "chapter": 2,
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §2",
    "title": "Liệt kê tất cả nhóm con của nhóm cyclic $\\mathbb{Z}_{18}$ và $\\Omega_6$",
    "statement": "(a) Liệt kê tất cả các nhóm con của nhóm cộng cyclic $(\\mathbb{Z}_{18}, +)$ kèm cấp của mỗi nhóm con. (b) Tìm tất cả các phần tử sinh của $\\mathbb{Z}_{18}$. (c) Tương tự, liệt kê các nhóm con của nhóm căn bậc $6$ của đơn vị $\\Omega_6 = \\{z \\in \\mathbb{C} \\mid z^6 = 1\\}$.",
    "solutionSteps": [
      {
        "label": "Nhóm con của $\\mathbb{Z}_{18}$",
        "content": "Các ước dương của $18$ là $1, 2, 3, 6, 9, 18$, nên $\\mathbb{Z}_{18}$ có đúng $6$ nhóm con: $\\langle \\bar{0} \\rangle = \\{\\bar{0}\\}$ (cấp 1); $\\langle \\bar{9} \\rangle = \\{\\bar{0}, \\bar{9}\\}$ (cấp 2); $\\langle \\bar{6} \\rangle = \\{\\bar{0}, \\bar{6}, \\overline{12}\\}$ (cấp 3); $\\langle \\bar{3} \\rangle$ (cấp 6); $\\langle \\bar{2} \\rangle$ (cấp 9); $\\langle \\bar{1} \\rangle = \\mathbb{Z}_{18}$ (cấp 18)."
      },
      {
        "label": "Các phần tử sinh của $\\mathbb{Z}_{18}$",
        "content": "$\\bar{k}$ sinh ra $\\mathbb{Z}_{18} \\Leftrightarrow \\gcd(k, 18) = 1$. Có $\\varphi(18) = 6$ phần tử sinh: $\\bar{1}, \\bar{5}, \\bar{7}, \\overline{11}, \\overline{13}, \\overline{17}$."
      },
      {
        "label": "Nhóm con của $\\Omega_6$",
        "content": "Đặt $\\varepsilon = e^{i\\pi/3} = \\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac{\\pi}{3}$, khi đó $\\Omega_6 = \\langle \\varepsilon \\rangle \\cong \\mathbb{Z}_6$. Các ước của $6$ là $1, 2, 3, 6$, ứng với $4$ nhóm con: $\\{1\\}$ (cấp 1); $\\{1, -1\\} = \\langle \\varepsilon^3 \\rangle$ (cấp 2); $\\{1, \\varepsilon^2, \\varepsilon^4\\} = \\Omega_3$ (cấp 3); và $\\Omega_6$ (cấp 6)."
      }
    ],
    "commonMistakes": "Bỏ sót nhóm con tầm thường $\\{\\bar{0}\\}$ hoặc chính $\\mathbb{Z}_{18}$; nhầm $\\langle \\bar{6} \\rangle$ có cấp $6$ (thực ra cấp là $18/6 = 3$).",
    "rubric": [
      "Liệt kê đủ 6 nhóm con của $\\mathbb{Z}_{18}$ kèm cấp (1,0đ).",
      "Chỉ ra đúng 6 phần tử sinh của $\\mathbb{Z}_{18}$ (0,75đ).",
      "Liệt kê đủ 4 nhóm con của $\\Omega_6$ (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-04",
    "chapter": 3,
    "difficulty": "standard",
    "source": "K73K (Bài 2a) & K74A+E (Câu 1a)",
    "title": "Tìm ước của 0 và phần tử khả nghịch trong $\\mathbb{Z}_{15}$ và $\\mathbb{Z}_8$",
    "statement": "(a) Liệt kê tất cả các ước của $0$ và tất cả các phần tử khả nghịch trong vành $\\mathbb{Z}_{15}$. (b) Chỉ ra (kèm giải thích) tất cả các phần tử khả nghịch trong $\\mathbb{Z}_8$ và tìm nghịch đảo nhân của từng phần tử đó.",
    "solutionSteps": [
      {
        "label": "Ý (a): Vành $\\mathbb{Z}_{15}$",
        "content": "Các phần tử khả nghịch ứng với $\\gcd(a, 15) = 1$: $U(\\mathbb{Z}_{15}) = \\{\\bar{1}, \\bar{2}, \\bar{4}, \\bar{7}, \\bar{8}, \\overline{11}, \\overline{13}, \\overline{14}\\}$ (gồm $\\varphi(15) = 8$ phần tử). Các ước của $0$ (khác $\\bar{0}$) ứng với $\\gcd(a, 15) > 1$: $\\{\\bar{3}, \\bar{5}, \\bar{6}, \\bar{9}, \\overline{10}, \\overline{12}\\}$ (chẳng hạn $\\bar{3}\\cdot\\bar{5} = \\bar{0}$, $\\bar{6}\\cdot\\bar{5} = \\bar{0}$, $\\overline{10}\\cdot\\bar{3} = \\bar{0}$)."
      },
      {
        "label": "Ý (b): Vành $\\mathbb{Z}_8$",
        "content": "Vì $\\gcd(a, 8) = 1 \\Leftrightarrow a$ lẻ, tập phần tử khả nghịch là $U(\\mathbb{Z}_8) = \\{\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}\\}$. Thú vị là mọi phần tử khả nghịch đều tự nghịch đảo: $\\bar{1}^2 = \\bar{1}$, $\\bar{3}^2 = \\bar{9} = \\bar{1}$, $\\bar{5}^2 = \\overline{25} = \\bar{1}$, $\\bar{7}^2 = \\overline{49} = \\bar{1}$. Các phần tử $\\bar{2}, \\bar{4}, \\bar{6}$ không khả nghịch (đều là ước của $0$ vì nhân với $\\bar{4}$ bằng $\\bar{0}$)."
      }
    ],
    "commonMistakes": "Đưa $\\bar{0}$ vào danh sách ước của $0$ mà không ghi chú quy ước; quên giải thích tại sao các phần tử còn lại không khả nghịch.",
    "rubric": [
      "Liệt kê đúng 8 phần tử khả nghịch và 6 ước của 0 trong $\\mathbb{Z}_{15}$ (1,25đ).",
      "Chỉ ra đúng $U(\\mathbb{Z}_8) = \\{\\bar{1},\\bar{3},\\bar{5},\\bar{7}\\}$ kèm nghịch đảo và giải thích (1,25đ)."
    ]
  },
  {
    "id": "ex-calc-05",
    "chapter": 3,
    "difficulty": "clc",
    "source": "K74 CLC (Câu 3c)",
    "title": "Tìm phần tử khả nghịch của vành thương $\\mathbb{Z}[\\sqrt{3}]/I$",
    "statement": "Cho vành $\\mathbb{Z}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$ và ideal $I = \\{3a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. Hãy mô tả vành thương $\\mathbb{Z}[\\sqrt{3}]/I$ và tìm tất cả các phần tử khả nghịch của vành thương này.",
    "solutionSteps": [
      {
        "label": "Bước 1: Xác định vành thương bằng Định lí đẳng cấu thứ nhất",
        "content": "Xét ánh xạ $\\psi: \\mathbb{Z}[\\sqrt{3}] \\to \\mathbb{Z}_3$ cho bởi $\\psi(a + b\\sqrt{3}) = \\bar{a}$ (lớp thặng dư modulo $3$). Kiểm tra: $\\psi((a+b\\sqrt{3})+(c+d\\sqrt{3})) = \\overline{a+c} = \\bar{a}+\\bar{c}$ và $\\psi((a+b\\sqrt{3})(c+d\\sqrt{3})) = \\overline{ac + 3bd} = \\overline{ac} = \\bar{a}\\bar{c}$. Vậy $\\psi$ là đồng cấu vành."
      },
      {
        "label": "Bước 2: Tính $\\operatorname{Im}\\psi$ và $\\operatorname{Ker}\\psi$",
        "content": "$\\psi$ là toàn ánh vì với mọi $\\bar{a} \\in \\mathbb{Z}_3$, $\\psi(a + 0\\sqrt{3}) = \\bar{a}$. Hơn nữa $\\operatorname{Ker}\\psi = \\{a + b\\sqrt{3} \\mid 3 \\mid a\\} = \\{3k + b\\sqrt{3} \\mid k, b \\in \\mathbb{Z}\\} = I$. Do đó $\\mathbb{Z}[\\sqrt{3}]/I \\cong \\mathbb{Z}_3$."
      },
      {
        "label": "Bước 3: Liệt kê các phần tử khả nghịch",
        "content": "Vành thương $\\mathbb{Z}[\\sqrt{3}]/I$ có đúng $3$ phần tử là $0 + I$, $1 + I$, $2 + I$ (và đẳng cấu với trường $\\mathbb{Z}_3$). Vậy các phần tử khả nghịch của $\\mathbb{Z}[\\sqrt{3}]/I$ là $1 + I$ và $2 + I$ (tức $-1 + I$)."
      }
    ],
    "commonMistakes": "Cố giải phương trình $(a+b\\sqrt{3})(c+d\\sqrt{3}) - 1 \\in I$ dài dòng rồi quên rút gọn các lớp kề bằng nhau, dẫn đến liệt kê vô hạn đại diện thay vì đúng 2 phần tử $1+I$ và $2+I$.",
    "rubric": [
      "Chứng minh $\\mathbb{Z}[\\sqrt{3}]/I \\cong \\mathbb{Z}_3$ (hoặc rút gọn mọi lớp kề về $0+I, 1+I, 2+I$) (1,5đ).",
      "Kết luận chính xác 2 phần tử khả nghịch là $1+I$ và $2+I$ (1,0đ)."
    ]
  },
  {
    "id": "ex-calc-06",
    "chapter": 5,
    "difficulty": "standard",
    "source": "K74A+E Ca 2 (Câu 3a, 3c)",
    "title": "Tính chuẩn $N(\\alpha)$, phép chia hết và tính trường của thương trong $\\mathbb{Z}[\\sqrt{2}]$",
    "statement": "Trong miền nguyên $A = \\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$ với chuẩn $N(a+b\\sqrt{2}) = |a^2 - 2b^2|$: (a) Chứng minh $4 + \\sqrt{2}$ chia hết cho $5 + 3\\sqrt{2}$ trong $A$; (b) Tìm một phần tử khả nghịch khác $\\pm 1$ trong $A$; (c) Chứng minh vành thương $A/(4+\\sqrt{2})$ không là một trường.",
    "solutionSteps": [
      {
        "label": "Ý (a): Kiểm tra phép chia hết",
        "content": "Ta có $\\dfrac{4+\\sqrt{2}}{5+3\\sqrt{2}} = \\dfrac{(4+\\sqrt{2})(5-3\\sqrt{2})}{5^2 - 2\\cdot 3^2} = \\dfrac{20 - 12\\sqrt{2} + 5\\sqrt{2} - 6}{25 - 18} = \\dfrac{14 - 7\\sqrt{2}}{7} = 2 - \\sqrt{2} \\in \\mathbb{Z}[\\sqrt{2}]$. Vậy $4+\\sqrt{2} = (5+3\\sqrt{2})(2-\\sqrt{2})$, tức $5+3\\sqrt{2} \\mid 4+\\sqrt{2}$."
      },
      {
        "label": "Ý (b): Phần tử khả nghịch khác $\\pm 1$",
        "content": "Xét $u = 1 + \\sqrt{2} \\in A$. Ta có $(1+\\sqrt{2})(-1+\\sqrt{2}) = 2 - 1 = 1$, nên $1+\\sqrt{2} \\in U(A)$ (có chuẩn $N(1+\\sqrt{2}) = |1 - 2| = 1$)."
      },
      {
        "label": "Ý (c): $A/(4+\\sqrt{2})$ không là trường",
        "content": "Từ ý (a) ta có phân tích $4+\\sqrt{2} = (5+3\\sqrt{2})(2-\\sqrt{2})$. Tính chuẩn: $N(5+3\\sqrt{2}) = |25 - 18| = 7 > 1$ và $N(2-\\sqrt{2}) = |4 - 2| = 2 > 1$, nên cả hai nhân tử đều không khả nghịch trong $A$. Suy ra $4+\\sqrt{2}$ khả quy (không nguyên tố). Trong vành thương $A/(4+\\sqrt{2})$, tích hai phần tử khác không $\\overline{5+3\\sqrt{2}} \\cdot \\overline{2-\\sqrt{2}} = \\bar{0}$, nên $A/(4+\\sqrt{2})$ có ước của $0$, không phải miền nguyên và càng không phải trường."
      }
    ],
    "commonMistakes": "Kết luận vội $4+\\sqrt{2}$ khả quy chỉ vì viết được thành tích mà quên kiểm tra cả hai nhân tử đều KHÔNG khả nghịch ($N > 1$).",
    "rubric": [
      "Tính đúng thương $2-\\sqrt{2} \\in A$ (0,75đ).",
      "Chỉ ra phần tử khả nghịch như $1+\\sqrt{2}$ và kiểm tra nghịch đảo (0,5đ).",
      "Kiểm tra $N(5+3\\sqrt{2})=7>1, N(2-\\sqrt{2})=2>1$ và kết luận $A/(4+\\sqrt{2})$ không là trường (1,25đ)."
    ]
  },
  {
    "id": "ex-calc-07",
    "chapter": 5,
    "difficulty": "standard",
    "source": "Giáo trình Ch. V §4",
    "title": "Thuật toán Euclid trong vành số nguyên Gauss $\\mathbb{Z}[i]$",
    "statement": "Trong vành Euclid $\\mathbb{Z}[i]$ với chuẩn $N(a+bi) = a^2 + b^2$: (a) Thực hiện phép chia có dư $\\alpha = 11 + 3i$ cho $\\beta = 1 + 8i$; (b) Tìm một ước chung lớn nhất $d = \\gcd(11+3i, 1+8i)$ và biểu diễn $d$ dưới dạng tổ hợp tuyến tính $d = u\\alpha + v\\beta$ với $u, v \\in \\mathbb{Z}[i]$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Phép chia đầu tiên",
        "content": "Ta có $\\dfrac{11+3i}{1+8i} = \\dfrac{35 - 85i}{65} = \\dfrac{7}{13} - \\dfrac{17}{13}i \\approx 0.54 - 1.31i$. Chọn thương nguyên gần nhất $q_1 = 1 - i$. Khi đó số dư là $r_1 = (11+3i) - (1+8i)(1-i) = (11+3i) - (9+7i) = 2 - 4i$. Kiểm tra chuẩn: $N(r_1) = 4 + 16 = 20 < 65 = N(1+8i)$."
      },
      {
        "label": "Bước 2: Các bước chia tiếp theo",
        "content": "Chia $1+8i$ cho $2-4i$: $\\dfrac{1+8i}{2-4i} = \\dfrac{(1+8i)(2+4i)}{20} = \\dfrac{-30 + 20i}{20} = -1.5 + i$. Chọn $q_2 = -1 + i$, ta có $r_2 = (1+8i) - (2-4i)(-1+i) = (1+8i) - (2+6i) = -1 + 2i$, với $N(r_2) = 5 < 20$. Tiếp theo: $2 - 4i = (-2)(-1 + 2i) + 0$."
      },
      {
        "label": "Bước 3: Kết luận $\\gcd$ và đẳng thức Bézout",
        "content": "Số dư khác $0$ cuối cùng là $d = -1 + 2i$ (hoặc liên kết $1 - 2i$). Truy ngược: $d = r_2 = \\beta - (-1+i)r_1 = \\beta - (-1+i)(\\alpha - (1-i)\\beta) = (1-i)\\alpha + (1 + (-1+i)(1-i))\\beta = (1-i)\\alpha + (1 - 2i)\\beta$."
      }
    ],
    "commonMistakes": "Quên kiểm tra $N(r) < N(\\beta)$ sau khi chọn $q$, hoặc sai dấu khi nhân số phức lúc truy ngược đẳng thức Bézout.",
    "rubric": [
      "Tìm đúng $q_1, r_1$ với $N(r_1) < N(\\beta)$ (0,75đ).",
      "Hoàn tất thuật toán Euclid tìm ra $d = -1+2i$ (hoặc liên kết) (1,0đ).",
      "Biểu diễn đúng $d = u\\alpha + v\\beta$ (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-08",
    "chapter": 6,
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 4)",
    "title": "Phân tích $f(x) = x^4 - x^3 + x^2 - x + 1$ trên $\\mathbb{Q}[x]$ và $\\mathbb{R}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^4 - x^3 + x^2 - x + 1$ thành tích các nhân tử bất khả quy trong: (a) vành đa thức $\\mathbb{Q}[x]$; (b) vành đa thức $\\mathbb{R}[x]$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Bất khả quy trên $\\mathbb{Q}[x]$",
        "content": "Đặt $x = -t$, ta có $g(t) = f(-t) = t^4 + t^3 + t^2 + t + 1 = \\dfrac{t^5 - 1}{t - 1}$. Tiếp tục đổi biến $t = y + 1$: $g(y+1) = \\dfrac{(y+1)^5 - 1}{y} = y^4 + 5y^3 + 10y^2 + 10y + 5$. Áp dụng Tiêu chuẩn Eisenstein với số nguyên tố $p = 5$ ($5 \\nmid 1$, $5 \\mid 5, 10, 10, 5$, $5^2 \\nmid 5$), suy ra $g(y+1)$ bất khả quy trên $\\mathbb{Q}[y]$. Vì phép đổi biến tuyến tính bảo toàn tính bất khả quy, $f(x)$ đã là nhân tử bất khả quy trong $\\mathbb{Q}[x]$."
      },
      {
        "label": "Ý (b): Phân tích trên $\\mathbb{R}[x]$",
        "content": "Cách 1 (đặt ẩn phụ): $f(x) = x^2\\left[\\left(x+\\dfrac{1}{x}\\right)^2 - \\left(x+\\dfrac{1}{x}\\right) - 1\\right]$. Giải $u^2 - u - 1 = 0$ được $u = \\dfrac{1 \\pm \\sqrt{5}}{2}$. Do đó $f(x) = \\left(x^2 - \\dfrac{1+\\sqrt{5}}{2}x + 1\\right)\\left(x^2 - \\dfrac{1-\\sqrt{5}}{2}x + 1\\right)$."
      },
      {
        "label": "Kiểm tra tính bất khả quy của hai nhân tử bậc 2 trên $\\mathbb{R}[x]$",
        "content": "Tính biệt thức: $\\Delta_1 = \\left(\\dfrac{1+\\sqrt{5}}{2}\\right)^2 - 4 = \\dfrac{6+2\\sqrt{5}-16}{4} = \\dfrac{\\sqrt{5}-5}{2} < 0$; $\\Delta_2 = \\left(\\dfrac{1-\\sqrt{5}}{2}\\right)^2 - 4 = \\dfrac{-\\sqrt{5}-5}{2} < 0$. Cả hai đa thức bậc $2$ đều vô nghiệm thực nên bất khả quy trong $\\mathbb{R}[x]$."
      }
    ],
    "commonMistakes": "Chỉ kiểm tra $f(x)$ không có nghiệm hữu tỉ $\\pm 1$ rồi vội kết luận $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$ (SAI vì bậc 4 vẫn có thể tách thành hai bậc 2!).",
    "rubric": [
      "Chứng minh chặt chẽ $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$ (bằng đổi biến + Eisenstein hoặc hệ số bất định) (1,25đ).",
      "Phân tích đúng thành hai nhân tử bậc 2 trên $\\mathbb{R}[x]$ và chỉ ra $\\Delta_1, \\Delta_2 < 0$ (1,25đ)."
    ]
  },
  {
    "id": "ex-calc-09",
    "chapter": 6,
    "difficulty": "standard",
    "source": "K74A+E Ca 2 (Câu 4b)",
    "title": "Phân tích $f(x) = x^8 + x^4 + 1$ trên $\\mathbb{R}[x]$ và $\\mathbb{C}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^8 + x^4 + 1$ thành tích các đa thức bất khả quy trong: (a) $\\mathbb{R}[x]$; (b) $\\mathbb{C}[x]$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Phân tích trên $\\mathbb{R}[x]$",
        "content": "Ta có $x^8 + x^4 + 1 = (x^4+1)^2 - x^4 = (x^4 - x^2 + 1)(x^4 + x^2 + 1)$. Tiếp tục tách từng nhân tử bậc 4: $x^4 + x^2 + 1 = (x^2+1)^2 - x^2 = (x^2 - x + 1)(x^2 + x + 1)$, và $x^4 - x^2 + 1 = (x^2+1)^2 - (\\sqrt{3}x)^2 = (x^2 - \\sqrt{3}x + 1)(x^2 + \\sqrt{3}x + 1)$."
      },
      {
        "label": "Bước 2: Kiểm tra bất khả quy trên $\\mathbb{R}[x]$",
        "content": "Các biệt thức lần lượt là $\\Delta = 1 - 4 = -3 < 0$ (cho $x^2 \\pm x + 1$) và $\\Delta = 3 - 4 = -1 < 0$ (cho $x^2 \\pm \\sqrt{3}x + 1$). Vậy cả 4 nhân tử bậc $2$ đều bất khả quy trên $\\mathbb{R}[x]$."
      },
      {
        "label": "Bước 3: Phân tích trên $\\mathbb{C}[x]$",
        "content": "Giải 4 phương trình bậc 2 trên $\\mathbb{C}$, ta thu được tích $8$ nhân tử bậc $1$: $f(x) = \\prod_{\\varepsilon} (x - \\varepsilon)$ với 8 nghiệm là $\\dfrac{\\pm 1 \\pm i\\sqrt{3}}{2}$ và $\\dfrac{\\pm\\sqrt{3} \\pm i}{2}$ (chính là các nghiệm $e^{\\pm i\\pi/6}, e^{\\pm i\\pi/3}, e^{\\pm 2i\\pi/3}, e^{\\pm 5i\\pi/6}$)."
      }
    ],
    "commonMistakes": "Dừng lại ở $(x^4-x^2+1)(x^2-x+1)(x^2+x+1)$ mà quên rằng $x^4-x^2+1$ còn tách tiếp được trên $\\mathbb{R}[x]$ nhờ hệ số $\\sqrt{3}$.",
    "rubric": [
      "Phân tích đúng thành 4 nhân tử bậc 2 trên $\\mathbb{R}[x]$ và chứng minh $\\Delta < 0$ (1,5đ).",
      "Tìm đủ 8 nhân tử tuyến tính trên $\\mathbb{C}[x]$ (1,0đ)."
    ]
  },
  {
    "id": "ex-calc-10",
    "chapter": 6,
    "difficulty": "standard",
    "source": "K74K (Bài 4b)",
    "title": "Phân tích $f(x) = x^4 - x^3 - 17x^2 + 6x - 24$ trong $\\mathbb{Z}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^4 - x^3 - 17x^2 + 6x - 24$ thành tích các phần tử bất khả quy trong vành $\\mathbb{Z}[x]$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Tìm nghiệm nguyên và chia đa thức",
        "content": "Thử $x = -4$: $f(-4) = 256 + 64 - 272 - 24 - 24 = 0$. Thực hiện phép chia cho $x + 4$, ta được: $f(x) = (x + 4)(x^3 - 5x^2 + 3x - 6)$."
      },
      {
        "label": "Bước 2: Chứng minh $g(x) = x^3 - 5x^2 + 3x - 6$ bất khả quy trong $\\mathbb{Z}[x]$",
        "content": "Vì $\\deg g = 3$, $g$ bất khả quy trên $\\mathbb{Q}[x]$ khi và chỉ khi $g$ không có nghiệm hữu tỉ. Do $g$ monic, nghiệm hữu tỉ phải là ước nguyên của $-6$: $\\pm 1, \\pm 2, \\pm 3, \\pm 6$. Với $x < 0$, mọi hạng tử $x^3, -5x^2, 3x, -6$ đều âm nên $g(x) < 0$. Thử $x > 0$: $g(1)=-7$, $g(2)=-12$, $g(3)=-15$, $g(6)=48$, đều khác $0$."
      },
      {
        "label": "Bước 3: Kết luận trong $\\mathbb{Z}[x]$",
        "content": "Suy ra $g(x)$ bất khả quy trên $\\mathbb{Q}[x]$. Hơn nữa $g(x)$ là đa thức nguyên bản ($\\gcd(1,-5,3,-6)=1$), nên theo Bổ đề Gauss, $g(x)$ bất khả quy trong $\\mathbb{Z}[x]$. Tương tự $x+4$ nguyên bản bậc $1$ nên bất khả quy trong $\\mathbb{Z}[x]$. Vậy $f(x) = (x+4)(x^3-5x^2+3x-6)$ là phân tích cần tìm."
      }
    ],
    "commonMistakes": "Quên bước nêu tính nguyên bản (Bổ đề Gauss) khi chuyển kết luận bất khả quy từ $\\mathbb{Q}[x]$ sang $\\mathbb{Z}[x]$.",
    "rubric": [
      "Tìm đúng nghiệm $x = -4$ và tách $f(x) = (x+4)(x^3-5x^2+3x-6)$ (1,0đ).",
      "Kiểm tra đầy đủ các ứng viên nghiệm hữu tỉ của đa thức bậc 3 (1,0đ).",
      "Nêu rõ tính nguyên bản để kết luận bất khả quy trong $\\mathbb{Z}[x]$ (0,5đ)."
    ]
  },
  {
    "id": "ex-calc-11",
    "chapter": 1,
    "difficulty": "standard",
    "source": "K73K (Bài 2b) & K74 CLC (Câu 1)",
    "title": "Tính ảnh, hạt nhân của đồng cấu $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}$",
    "statement": "Cho ánh xạ $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}$ xác định bởi $f(\\bar{x}) = \\overline{4x}$ (trong đó $\\bar{x}$ là lớp thặng dư modulo $15$ và $\\overline{4x}$ là lớp thặng dư modulo $12$). (a) Chứng minh $f$ được xác định tốt và là một đồng cấu vành; (b) Tìm $\\operatorname{Im}(f)$ và $\\operatorname{Ker}(f)$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $f$ xác định tốt",
        "content": "Giả sử $\\bar{x} = \\bar{y}$ trong $\\mathbb{Z}_{15}$, tức $15 \\mid (x - y)$. Khi đó $60 \\mid 4(x - y)$, mà $12 \\mid 60$ nên $12 \\mid (4x - 4y)$, suy ra $\\overline{4x} = \\overline{4y}$ trong $\\mathbb{Z}_{12}$. Vậy $f$ xác định tốt."
      },
      {
        "label": "Bước 2: Chứng minh $f$ là đồng cấu vành",
        "content": "Với mọi $\\bar{x}, \\bar{y} \\in \\mathbb{Z}_{15}$: $f(\\bar{x}+\\bar{y}) = \\overline{4(x+y)} = \\overline{4x} + \\overline{4y} = f(\\bar{x}) + f(\\bar{y})$. Về phép nhân: $f(\\bar{x})f(\\bar{y}) = \\overline{4x}\\cdot\\overline{4y} = \\overline{16xy} = \\overline{4xy} = f(\\bar{x}\\bar{y})$ (do $16 \\equiv 4 \\pmod{12}$). Vậy $f$ là đồng cấu vành."
      },
      {
        "label": "Bước 3: Tìm $\\operatorname{Im}(f)$ và $\\operatorname{Ker}(f)$",
        "content": "$\\operatorname{Im}(f) = \\{\\overline{4x} \\in \\mathbb{Z}_{12} \\mid x \\in \\mathbb{Z}\\} = \\{\\bar{0}, \\bar{4}, \\bar{8}\\} \\subset \\mathbb{Z}_{12}$. $\\operatorname{Ker}(f) = \\{\\bar{x} \\in \\mathbb{Z}_{15} \\mid 12 \\mid 4x\\} = \\{\\bar{x} \\in \\mathbb{Z}_{15} \\mid 3 \\mid x\\} = \\{\\bar{0}, \\bar{3}, \\bar{6}, \\bar{9}, \\overline{12}\\} \\subset \\mathbb{Z}_{15}$."
      }
    ],
    "commonMistakes": "Quên chứng minh ánh xạ xác định tốt (well-defined) — đây là lỗi mất điểm rất nặng ở bài toán định nghĩa ánh xạ trên tập thương $\\mathbb{Z}_n$.",
    "rubric": [
      "Chứng minh $f$ xác định tốt (0,75đ).",
      "Chứng minh bảo toàn phép cộng và phép nhân nhờ $16 \\equiv 4 \\pmod{12}$ (1,0đ).",
      "Tính đúng $\\operatorname{Im}(f) = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$ và $\\operatorname{Ker}(f) = \\{\\bar{0}, \\bar{3}, \\bar{6}, \\bar{9}, \\overline{12}\\}$ (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-12",
    "chapter": 3,
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §4.8.1 (Bài 9) & §5.6 (CRT)",
    "title": "Đếm số đồng cấu vành từ $\\mathbb{Z}_{12}$ vào $\\mathbb{Z}_{28}$ và giải hệ đồng dư",
    "statement": "(a) Tìm tất cả các đồng cấu vành $f: \\mathbb{Z}_{12} \\to \\mathbb{Z}_{28}$ (xét cả hai trường hợp: đồng cấu vành tổng quát không bắt buộc $f(\\bar{1}) = \\bar{1}$, và đồng cấu vành có đơn vị bảo toàn $1$). (b) Sử dụng đẳng cấu Định lí số dư Trung Hoa $\\mathbb{Z}_{28} \\cong \\mathbb{Z}_4 \\times \\mathbb{Z}_7$, giải hệ đồng dư $x \\equiv 3 \\pmod 4$, $x \\equiv 5 \\pmod 7$ trong $\\mathbb{Z}_{28}$.",
    "solutionSteps": [
      {
        "label": "Bước 1: Xác định điều kiện của $e = f(\\bar{1}) \\in \\mathbb{Z}_{28}$",
        "content": "Giả sử $f: \\mathbb{Z}_{12} \\to \\mathbb{Z}_{28}$ là đồng cấu vành và đặt $e = f(\\bar{1})$. Khi đó $f(\\bar{k}) = ke$ với mọi $k \\in \\mathbb{Z}$. Ánh xạ này xác định tốt và là đồng cấu nhóm cộng khi và chỉ khi $12e = \\bar{0}$ trong $\\mathbb{Z}_{28}$, tức $28 \\mid 12e \\Leftrightarrow 7 \\mid 3e \\Leftrightarrow 7 \\mid e$. Để $f$ bảo toàn phép nhân, cần $f(\\bar{1}\\cdot\\bar{1}) = f(\\bar{1})^2 \\Leftrightarrow e^2 = e$ trong $\\mathbb{Z}_{28}$ (và khi $e^2 = e$ thì $(ke)(me) = kme^2 = (km)e$ luôn đúng)."
      },
      {
        "label": "Bước 2: Liệt kê các nghiệm $e$ cho cả hai quy ước đồng cấu vành",
        "content": "Từ $7 \\mid e$ ta viết $e \\in \\{\\bar{0}, \\bar{7}, \\overline{14}, \\overline{21}\\}$. Thử điều kiện $e^2 \\equiv e \\pmod{28}$: $\\bar{0}^2 = \\bar{0}$ (thỏa); $\\bar{7}^2 = \\overline{49} = \\overline{21} \\neq \\bar{7}$ (loại); $\\overline{14}^2 = \\overline{196} = \\bar{0} \\neq \\overline{14}$ (loại); $\\overline{21}^2 = \\overline{441} = \\overline{21}$ (thỏa, vì $441 = 15 \\cdot 28 + 21$). Vậy có **đúng 2 đồng cấu vành tổng quát**: $f_1(\\bar{k}) = \\bar{0}$ (đồng cấu tầm thường) và $f_2(\\bar{k}) = 21k \\pmod{28}$. Nếu yêu cầu **đồng cấu vành có đơn vị** ($f(\\bar{1}) = \\bar{1}$), vì $\\bar{1}$ không thỏa $7 \\mid 1$ nên **không tồn tại** đồng cấu vành có đơn vị nào (0 đồng cấu)."
      },
      {
        "label": "Bước 3: Giải hệ đồng dư bằng CRT trên $\\mathbb{Z}_{28} \\cong \\mathbb{Z}_4 \\times \\mathbb{Z}_7$",
        "content": "Ta có đẳng thức Bézout $2 \\cdot 4 + (-1) \\cdot 7 = 1$, tức $a = 8 \\in (4)$ và $b = -7 \\equiv 21 \\pmod{28} \\in (7)$ thỏa $a + b = 1$. Nghiệm chung là $x \\equiv 3 \\cdot (-7) + 5 \\cdot 8 = -21 + 40 = 19 \\pmod{28}$. Thử lại: $19 = 4\\cdot 4 + 3 \\equiv 3 \\pmod 4$ và $19 = 2\\cdot 7 + 5 \\equiv 5 \\pmod 7$."
      }
    ],
    "commonMistakes": "Nhầm lẫn giữa đồng cấu nhóm cộng (có $\\gcd(12, 28) = 4$ đồng cấu) với đồng cấu vành (phải thêm điều kiện lũy đẳng $e^2 = e$, chỉ còn 2 đồng cấu tổng quát và 0 đồng cấu bảo toàn đơn vị).",
    "rubric": [
      "Lập đúng hệ điều kiện $12e = \\bar{0}$ và $e^2 = e$ trong $\\mathbb{Z}_{28}$ (0,75đ).",
      "Tìm đủ và đúng 2 đồng cấu tổng quát ($e = \\bar{0}, \\overline{21}$) và kết luận 0 đồng cấu bảo toàn $1$ (0,75đ).",
      "Giải đúng hệ đồng dư $x \\equiv 19 \\pmod{28}$ bằng CRT và kiểm tra lại (0,5đ)."
    ]
  },
  {
    "id": "ex-calc-13",
    "chapter": 2,
    "difficulty": "standard",
    "source": "Đề thi ĐHSP (K64–K74 — Câu 1 nhóm cyclic)",
    "title": "Phần tử sinh của $\\mathbb{Z}_{15}$, cấp của $\\overline{9}$ và các lớp ghép của $\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle$",
    "statement": "Cho nhóm cộng $(\\mathbb{Z}_{15}, +)$. (a) Tìm tất cả các phần tử sinh của $\\mathbb{Z}_{15}$. (b) Tính cấp của phần tử $\\overline{9}$ và liệt kê đầy đủ các phần tử (lớp ghép) của nhóm thương $\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle$.",
    "solutionSteps": [
      {
        "label": "Ý (a): Tìm tất cả các phần tử sinh của $\\mathbb{Z}_{15}$",
        "content": [
          "Nhóm cộng $\\mathbb{Z}_{15} = \\langle \\overline{1} \\rangle$ là nhóm cyclic cấp $15$.",
          "Với mỗi $\\overline{k} = k\\overline{1} \\in \\mathbb{Z}_{15}$, cấp của phần tử là $\\operatorname{ord}(\\overline{k}) = \\dfrac{15}{\\gcd(15, k)}$.",
          "$\\overline{k}$ là phần tử sinh của $\\mathbb{Z}_{15} \\Leftrightarrow \\operatorname{ord}(\\overline{k}) = 15 \\Leftrightarrow \\gcd(15, k) = 1$.",
          "Liệt kê các số nguyên $k \\in \\{0, 1, \\dots, 14\\}$ nguyên tố cùng nhau với $15$ (không chia hết cho $3$ và $5$), ta có đúng $\\varphi(15) = 8$ phần tử sinh:",
          "$\\{\\overline{1},\\; \\overline{2},\\; \\overline{4},\\; \\overline{7},\\; \\overline{8},\\; \\overline{11},\\; \\overline{13},\\; \\overline{14}\\}$."
        ]
      },
      {
        "label": "Ý (b): Tính $\\operatorname{ord}(\\overline{9})$ và liệt kê các lớp ghép của $\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle$",
        "content": [
          "Ta có $\\operatorname{ord}(\\overline{9}) = \\dfrac{15}{\\gcd(15, 9)} = \\dfrac{15}{3} = 5$.",
          "Nhóm con sinh bởi $\\overline{9}$ là $\\langle \\overline{9} \\rangle = \\{\\overline{0},\\; \\overline{9},\\; \\overline{3},\\; \\overline{12},\\; \\overline{6}\\} = \\{\\overline{0},\\; \\overline{3},\\; \\overline{6},\\; \\overline{9},\\; \\overline{12}\\}$ (cấp $5$).",
          "Vì $\\mathbb{Z}_{15}$ là nhóm Abel nên $\\langle \\overline{9} \\rangle \\trianglelefteq \\mathbb{Z}_{15}$. Theo Định lí Lagrange, số phần tử của nhóm thương là:",
          "$|\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle| = \\dfrac{|\\mathbb{Z}_{15}|}{|\\langle \\overline{9} \\rangle|} = \\dfrac{15}{5} = 3$.",
          "Liệt kê đầy đủ $3$ lớp ghép phân biệt của $\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle$:",
          "• $\\overline{0} + \\langle \\overline{9} \\rangle = \\{\\overline{0},\\; \\overline{3},\\; \\overline{6},\\; \\overline{9},\\; \\overline{12}\\}$;",
          "• $\\overline{1} + \\langle \\overline{9} \\rangle = \\{\\overline{1},\\; \\overline{4},\\; \\overline{7},\\; \\overline{10},\\; \\overline{13}\\}$;",
          "• $\\overline{2} + \\langle \\overline{9} \\rangle = \\{\\overline{2},\\; \\overline{5},\\; \\overline{8},\\; \\overline{11},\\; \\overline{14}\\}$."
        ]
      }
    ],
    "commonMistakes": "Tính nhầm $\\operatorname{ord}(\\overline{9}) = \\gcd(15, 9) = 3$ (bị đảo công thức!) hoặc chỉ ghi $\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle = \\{\\overline{0}, \\overline{1}, \\overline{2}\\}$ mà quên viết rõ từng lớp ghép dạng $\\overline{r} + \\langle \\overline{9} \\rangle$.",
    "extension": [
      "Hơn nữa, vì $|\\mathbb{Z}_{15}/\\langle \\overline{9} \\rangle| = 3$ (số nguyên tố) nên nhóm thương này đẳng cấu với $(\\mathbb{Z}_3, +)$."
    ],
    "rubric": [
      "Tìm đủ 8 phần tử sinh của $\\mathbb{Z}_{15}$ kèm lập luận $\\gcd(15, k) = 1$ (0,75đ).",
      "Tính đúng $\\operatorname{ord}(\\overline{9}) = 5$ và viết đủ $\\langle \\overline{9} \\rangle$ (0,5đ).",
      "Tính số lớp ghép bằng 3 và liệt kê tường minh đủ 3 lớp ghép (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-14",
    "chapter": 2,
    "difficulty": "standard",
    "source": "Nguyễn Quang Lộc — Tờ 2 (Câu 7) & Đề thi ĐHSP",
    "title": "Tính cyclic và phần tử sinh của $\\mathbb{Z}_4^*, \\mathbb{Z}_{10}^*, \\mathbb{Z}_{12}^*$; xét $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$",
    "statement": "Ký hiệu $\\mathbb{Z}_n^* = \\{\\overline{a} \\in \\mathbb{Z}_n \\mid \\gcd(a, n) = 1\\}$ với phép nhân $\\overline{a}\\cdot\\overline{b} = \\overline{ab}$. (a) Trong các nhóm $\\mathbb{Z}_4^*, \\mathbb{Z}_{10}^*, \\mathbb{Z}_{12}^*$, những nhóm nào là cyclic? Với mỗi nhóm cyclic, hãy tìm tất cả các phần tử sinh của nó. (b) Tồn tại hay không đẳng cấu nhóm $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$? Giải thích và chỉ rõ ánh xạ nếu có.",
    "thinkingNote": [
      "Định lí đặc trưng $\\mathbb{Z}_n^*$ cyclic $\\Leftrightarrow n \\in \\{2, 4, p^k, 2p^k\\}$ ($p$ nguyên tố lẻ) giúp ta **dự đoán ngay kết quả**: $4 = 4$ (cyclic), $10 = 2 \\cdot 5$ (cyclic), còn $12 = 2^2 \\cdot 3$ và $8 = 2^3$ (không cyclic).",
      "Khi trình bày bài thi, ta luôn **kiểm tra trực tiếp cấp phần tử** để lời giải tự đủ và đạt điểm tuyệt đối."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a) — Xét $\\mathbb{Z}_4^*$ và $\\mathbb{Z}_{10}^*$ (Cyclic)",
        "content": [
          "**Xét $\\mathbb{Z}_4^* = \\{\\overline{1}, \\overline{3}\\}$** (cấp $2$): $\\overline{3}^1 = \\overline{3}$, $\\overline{3}^2 = \\overline{9} = \\overline{1} \\Rightarrow \\operatorname{ord}(\\overline{3}) = 2 = |\\mathbb{Z}_4^*|$.",
          "Vậy $\\mathbb{Z}_4^*$ là **nhóm cyclic**, có duy nhất $1$ phần tử sinh là $\\overline{3}$.",
          "**Xét $\\mathbb{Z}_{10}^* = \\{\\overline{1}, \\overline{3}, \\overline{7}, \\overline{9}\\}$** (cấp $4$): tính lũy thừa modulo $10$:",
          "• $\\overline{3}^1 = \\overline{3},\\; \\overline{3}^2 = \\overline{9},\\; \\overline{3}^3 = \\overline{7},\\; \\overline{3}^4 = \\overline{1} \\Rightarrow \\operatorname{ord}(\\overline{3}) = 4$;",
          "• $\\overline{7}^1 = \\overline{7},\\; \\overline{7}^2 = \\overline{9},\\; \\overline{7}^3 = \\overline{3},\\; \\overline{7}^4 = \\overline{1} \\Rightarrow \\operatorname{ord}(\\overline{7}) = 4$;",
          "• $\\overline{9}^2 = \\overline{81} = \\overline{1} \\Rightarrow \\operatorname{ord}(\\overline{9}) = 2 < 4$.",
          "Vậy $\\mathbb{Z}_{10}^*$ là **nhóm cyclic**, có đúng $\\varphi(4) = 2$ phần tử sinh là $\\overline{3}$ và $\\overline{7}$."
        ]
      },
      {
        "label": "Ý (a) — Xét $\\mathbb{Z}_{12}^*$ (Không cyclic)",
        "content": [
          "**Xét $\\mathbb{Z}_{12}^* = \\{\\overline{1}, \\overline{5}, \\overline{7}, \\overline{11}\\}$** (cấp $4$): tính bình phương modulo $12$:",
          "$\\overline{5}^2 = \\overline{25} = \\overline{1}$, $\\overline{7}^2 = \\overline{49} = \\overline{1}$, $\\overline{11}^2 = \\overline{121} = \\overline{1}$.",
          "Mọi phần tử khác đơn vị đều có cấp $2$, không có phần tử nào cấp $4$. Vậy $\\mathbb{Z}_{12}^*$ **không phải** nhóm cyclic."
        ]
      },
      {
        "label": "Ý (b): Đẳng cấu nhóm $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$",
        "content": [
          "**Tồn tại đẳng cấu.** Ta có $\\mathbb{Z}_8^* = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$ (đơn vị $\\overline{1}$, và $\\overline{3}^2 = \\overline{5}^2 = \\overline{7}^2 = \\overline{1}$, $\\overline{3}\\cdot\\overline{5} = \\overline{7}$).",
          "Nhóm $\\mathbb{Z}_2 \\times \\mathbb{Z}_2 = \\{(\\overline{0},\\overline{0}), (\\overline{1},\\overline{0}), (\\overline{0},\\overline{1}), (\\overline{1},\\overline{1})\\}$ có phần tử trung hòa $(\\overline{0},\\overline{0})$, cả $3$ phần tử khác trung hòa đều có cấp $2$ và $(\\overline{1},\\overline{0}) + (\\overline{0},\\overline{1}) = (\\overline{1},\\overline{1})$.",
          "Định nghĩa song ánh $\\varphi: \\mathbb{Z}_8^* \\to \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ bởi:",
          "$\\varphi(\\overline{1}) = (\\overline{0},\\overline{0})$,\\quad $\\varphi(\\overline{3}) = (\\overline{1},\\overline{0})$,\\quad $\\varphi(\\overline{5}) = (\\overline{0},\\overline{1})$,\\quad $\\varphi(\\overline{7}) = (\\overline{1},\\overline{1})$.",
          "Kiểm tra đồng cấu: với mọi $x, y \\in \\mathbb{Z}_8^*$, dễ thấy $\\varphi(xy) = \\varphi(x) + \\varphi(y)$ (vì $\\varphi(\\overline{1}\\cdot x) = \\varphi(x)$, $\\varphi(x^2) = \\varphi(\\overline{1}) = (\\overline{0},\\overline{0}) = 2\\varphi(x)$, và tích hai phần tử khác nhau bất kỳ trong $\\{\\overline{3}, \\overline{5}, \\overline{7}\\}$ cho phần tử thứ ba, tương ứng tổng hai phần tử khác $(\\overline{0},\\overline{0})$ cho phần tử thứ ba trong $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$).",
          "Vậy $\\varphi$ là đẳng cấu nhóm, tức $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$."
        ]
      }
    ],
    "commonMistakes": "Nói nhầm 'mọi phần tử của $\\mathbb{Z}_8^*$ đều có cấp 2' (SAI — phần tử đơn vị $\\overline{1}$ có cấp $1$, chỉ các phần tử *khác đơn vị* mới có cấp $2$!); hoặc chỉ khẳng định tồn tại đẳng cấu mà không chỉ rõ công thức song ánh $\\varphi$.",
    "rubric": [
      "Xác định đúng $\\mathbb{Z}_4^*$ cyclic (sinh bởi $\\overline{3}$) và $\\mathbb{Z}_{10}^*$ cyclic (sinh bởi $\\overline{3}, \\overline{7}$) (0,75đ).",
      "Chứng minh đúng $\\mathbb{Z}_{12}^*$ không cyclic (0,5đ).",
      "Chỉ ra tường minh song ánh đẳng cấu $\\varphi: \\mathbb{Z}_8^* \\to \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ và kiểm tra bảo toàn phép toán (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-15",
    "chapter": 2,
    "difficulty": "standard",
    "source": "Đề thi ĐHSP (K64–K74 — Câu 2 $\\Omega_{20}$)",
    "title": "Đồng cấu $f(\\omega_k) = \\omega_k^p$ trên $\\Omega_{20}$: tính $\\operatorname{Ker}(f)$ theo $d = \\gcd(20, p)$ và tìm $H$ để $\\Omega_{20}/H \\cong \\mathbb{Z}_4$",
    "statement": "Xét tập các căn bậc $20$ của đơn vị: $\\Omega_{20} = \\{z \\in \\mathbb{C} \\mid z^{20} = 1\\} = \\left\\{\\omega_k = \\cos\\dfrac{2k\\pi}{20} + i\\sin\\dfrac{2k\\pi}{20} \\;\\middle|\\; k = 0, 1, \\dots, 19\\right\\}$. (a) Chứng minh $(\\Omega_{20}, \\cdot)$ là nhóm cyclic cấp $20$. (b) Với $p \\in \\mathbb{Z}$, xét ánh xạ $f: \\Omega_{20} \\to \\Omega_{20}$ cho bởi $f(\\omega_k) = \\omega_k^p$. Chứng minh $f$ là đồng cấu nhóm và tính $\\operatorname{Ker}(f)$ theo $d = \\gcd(20, p)$. (c) Chỉ ra (có giải thích) một nhóm con $H$ của $\\Omega_{20}$ sao cho $\\Omega_{20}/H \\cong (\\mathbb{Z}_4, +)$.",
    "solutionSteps": [
      {
        "label": "Ý (a): $(\\Omega_{20}, \\cdot)$ là nhóm cyclic cấp $20$",
        "content": [
          "Ta có $1 = \\omega_0 \\in \\Omega_{20}$, và nếu $z, w \\in \\Omega_{20}$ thì $(zw^{-1})^{20} = z^{20}/w^{20} = 1$, nên $\\Omega_{20} \\le (\\mathbb{C}^*, \\cdot)$.",
          "Đặt $\\omega = \\omega_1 = \\cos\\dfrac{2\\pi}{20} + i\\sin\\dfrac{2\\pi}{20}$. Theo công thức De Moivre, $\\omega_k = \\omega^k$ với mọi $k = 0, 1, \\dots, 19$, và $20$ phần tử này đôi một phân biệt (góc $\\dfrac{2k\\pi}{20} \\in [0, 2\\pi)$).",
          "Vậy $\\Omega_{20} = \\langle \\omega \\rangle$ là nhóm cyclic cấp $20$."
        ]
      },
      {
        "label": "Ý (b): Chứng minh $f$ đồng cấu và tính $\\operatorname{Ker}(f)$",
        "content": [
          "Với mọi $z_1, z_2 \\in \\Omega_{20}$, vì phép nhân số phức giao hoán nên $f(z_1 z_2) = (z_1 z_2)^p = z_1^p z_2^p = f(z_1)f(z_2)$, suy ra $f$ là đồng cấu nhóm.",
          "Xét hạt nhân: $\\operatorname{Ker}(f) = \\{z \\in \\Omega_{20} \\mid z^p = 1\\}$. Viết $z = \\omega^k$ ($0 \\le k \\le 19$), điều kiện trở thành:",
          "$(\\omega^k)^p = 1 \\Leftrightarrow \\omega^{kp} = 1 \\Leftrightarrow 20 \\mid kp$ (vì $\\operatorname{ord}(\\omega) = 20$).",
          "Đặt $d = \\gcd(20, p)$, viết $p = d p_1$ và $20 = d x$ với $\\gcd(p_1, x) = 1$ (trong đó $x = \\dfrac{20}{d}$).",
          "Khi đó $20 \\mid kp \\Leftrightarrow dx \\mid k d p_1 \\Leftrightarrow x \\mid k p_1 \\Leftrightarrow x \\mid k$ (do $\\gcd(p_1, x) = 1$).",
          "Vậy $\\operatorname{Ker}(f) = \\left\\{\\omega^{m \\cdot \\dfrac{20}{d}} \\;\\middle|\\; m \\in \\mathbb{Z}\\right\\} = \\left\\langle \\omega^{\\dfrac{20}{d}} \\right\\rangle = \\Omega_d$ (nhóm con cyclic cấp $d = \\gcd(20, p)$)."
        ]
      },
      {
        "label": "Ý (c): Chỉ ra nhóm con $H \\le \\Omega_{20}$ sao cho $\\Omega_{20}/H \\cong \\mathbb{Z}_4$",
        "content": [
          "Vì $\\Omega_{20}$ là nhóm cyclic nên mọi nhóm con $H$ đều chuẩn tắc và nhóm thương $\\Omega_{20}/H$ cũng là nhóm cyclic.",
          "Để $\\Omega_{20}/H \\cong \\mathbb{Z}_4$, điều kiện cần và đủ là $|\\Omega_{20}/H| = 4 \\Leftrightarrow |H| = \\dfrac{|\\Omega_{20}|}{4} = \\dfrac{20}{4} = 5$.",
          "Trong nhóm cyclic cấp $20$, nhóm con duy nhất cấp $5$ là $H = \\langle \\omega^{20/5} \\rangle = \\langle \\omega^4 \\rangle = \\{1, \\omega^4, \\omega^8, \\omega^{12}, \\omega^{16}\\} = \\Omega_5$.",
          "**Kiểm chứng trực tiếp qua Định lí đẳng cấu thứ nhất:** Xét toàn cấu $\\varphi: \\Omega_{20} \\to \\mathbb{Z}_4$, $\\omega^k \\mapsto \\overline{k} \\pmod 4$.",
          "$\\varphi$ xác định tốt (vì $\\omega^k = \\omega^m \\Rightarrow 20 \\mid (k-m) \\Rightarrow 4 \\mid (k-m)$), là toàn cấu nhóm, và $\\operatorname{Ker}(\\varphi) = \\{\\omega^k \\mid 4 \\mid k\\} = \\langle \\omega^4 \\rangle = H$. Suy ra $\\Omega_{20}/H \\cong \\mathbb{Z}_4$."
        ]
      }
    ],
    "commonMistakes": "Ở ý (b), quên đặt $d = \\gcd(20, p)$ nên viết sai $20 \\mid kp \\Leftrightarrow 20 \\mid k$; ở ý (c), chọn nhầm $H = \\langle \\omega^5 \\rangle$ (có cấp $4$, dẫn đến thương cấp $5 \\not\\cong \\mathbb{Z}_4$!).",
    "extension": [
      "**Biến thể đề thi K64 & K70:** Chứng minh $\\Omega_{40}/\\Omega_8 \\cong \\Omega_5$ (dùng $z \\mapsto z^8$); hoặc tìm $H \\le \\Omega_{18}$ sao cho $\\Omega_{18}/H \\cong \\mathbb{Z}_3$ (chọn $H = \\Omega_6 = \\langle \\omega^3 \\rangle$)."
    ],
    "rubric": [
      "Chứng minh $\\Omega_{20} = \\langle \\omega_1 \\rangle$ là nhóm cyclic cấp 20 (0,5đ).",
      "Chứng minh $f$ đồng cấu và tính đúng $\\operatorname{Ker}(f) = \\langle \\omega^{20/d} \\rangle = \\Omega_d$ với $d = \\gcd(20, p)$ (0,75đ).",
      "Chọn đúng $H = \\langle \\omega^4 \\rangle = \\Omega_5$ và giải thích chặt chẽ $\\Omega_{20}/H \\cong \\mathbb{Z}_4$ (0,75đ)."
    ]
  },
  {
    "id": "ex-calc-16",
    "chapter": 3,
    "difficulty": "clc",
    "source": "Đề cuối kì ĐHSP (Đề 9 Câu 5) & Tờ 6 thầy Lộc (Câu 9d)",
    "title": "Tìm $n \\in (90, 100)$ để $\\langle x-1, n \\rangle$ nguyên tố trong $\\mathbb{Z}[x]$ & Tìm $m$ bé nhất cho $\\mathbb{Z}[1/m]$ chứa $\\dfrac{5}{18}$",
    "statement": "(a) Tìm tất cả các số nguyên dương $n$ thỏa mãn $90 < n < 100$ sao cho ideal $I = \\langle x - 1, n \\rangle$ là một ideal nguyên tố trong vành đa thức $\\mathbb{Z}[x]$. (b) Tìm số nguyên dương $m$ bé nhất sao cho $\\mathbb{Z}\\!\\left[\\dfrac{1}{m}\\right] = \\left\\{\\dfrac{k}{m^r} \\;\\middle|\\; k \\in \\mathbb{Z},\\; r \\in \\mathbb{N}\\right\\}$ là vành con bé nhất của $\\mathbb{Q}$ chứa $\\mathbb{Z}$ và chứa số $\\dfrac{5}{18}$.",
    "thinkingNote": [
      "Ở ý (a), muốn kiểm tra $\\langle x - 1, n \\rangle$ nguyên tố trong $\\mathbb{Z}[x]$, ta dùng đồng cấu thế $x = 1$ rồi lấy modulo $n$: $\\varphi(f) = \\overline{f(1)} \\in \\mathbb{Z}_n$. Thương $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_n$ là miền nguyên $\\Leftrightarrow n$ nguyên tố!",
      "Ở ý (b), phân tích mẫu số tối giản $18 = 2 \\cdot 3^2$: tập các thừa số nguyên tố của mẫu là $\\{2, 3\\}$, nên số $m$ bé nhất là tích của chúng: $m = 2 \\cdot 3 = 6$ (chỉ cần chứng minh $\\mathbb{Z}[1/6]$ bằng vành con bé nhất $R$, và không có $m < 6$ nào chứa nổi $\\dfrac{5}{18}$)."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Tìm $n \\in (90, 100)$ để $I = \\langle x - 1, n \\rangle$ là ideal nguyên tố của $\\mathbb{Z}[x]$",
        "content": [
          "Xét ánh xạ $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_n$ xác định bởi $\\varphi(f(x)) = \\overline{f(1)} \\pmod n$.",
          "Dễ thấy $\\varphi$ là đồng cấu vành và toàn ánh (vì với mọi $\\overline{c} \\in \\mathbb{Z}_n$, chọn đa thức hằng $f(x) = c$ thì $\\varphi(c) = \\overline{c}$).",
          "Tính hạt nhân: $f(x) \\in \\operatorname{Ker}\\varphi \\Leftrightarrow n \\mid f(1)$. Chia có dư $f(x) = (x - 1)q(x) + f(1)$ trong $\\mathbb{Z}[x]$ suy ra $n \\mid f(1) \\Leftrightarrow f(x) \\in \\langle x - 1, n \\rangle = I$. Vậy $\\operatorname{Ker}\\varphi = I$.",
          "Theo Định lí đẳng cấu thứ nhất cho vành: $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_n$.",
          "Do đó: $I$ là ideal nguyên tố của $\\mathbb{Z}[x] \\Leftrightarrow \\mathbb{Z}[x]/I$ là miền nguyên $\\Leftrightarrow \\mathbb{Z}_n$ là miền nguyên $\\Leftrightarrow n$ là số nguyên tố.",
          "Trong khoảng $90 < n < 100$, các số $91=7\\cdot 13$, $92, 94, 96, 98$ (chẵn), $93=3\\cdot 31$, $95=5\\cdot 19$, $99=9\\cdot 11$ đều là hợp số; chỉ có duy nhất $n = 97$ là số nguyên tố.",
          "**Kết luận ý (a):** $n = 97$."
        ]
      },
      {
        "label": "Ý (b): Tìm $m \\in \\mathbb{Z}^+$ bé nhất sao cho $\\mathbb{Z}[1/m]$ là vành con bé nhất chứa $\\mathbb{Z}$ và $\\dfrac{5}{18}$",
        "content": [
          "Gọi $R$ là vành con bé nhất của $\\mathbb{Q}$ chứa $\\mathbb{Z}$ và $\\dfrac{5}{18}$. Ta chứng minh $R = \\mathbb{Z}\\!\\left[\\dfrac{1}{6}\\right]$, tức giá trị cần tìm là $m = 6$.",
          "**Bước 1 — Chứng minh $R \\subseteq \\mathbb{Z}[1/6]$:** $\\mathbb{Z}[1/6]$ là vành con của $\\mathbb{Q}$ chứa $\\mathbb{Z}$ (ứng với $r = 0$) và chứa $\\dfrac{5}{18} = \\dfrac{10}{36} = \\dfrac{10}{6^2} \\in \\mathbb{Z}[1/6]$. Do $R$ bé nhất nên $R \\subseteq \\mathbb{Z}[1/6]$.",
          "**Bước 2 — Chứng minh $\\mathbb{Z}[1/6] \\subseteq R$:** Vì $\\dfrac{5}{18} \\in R$ và $3 \\in \\mathbb{Z} \\subseteq R$, ta có $3 \\cdot \\dfrac{5}{18} = \\dfrac{5}{6} \\in R$.",
          "Suy ra $1 - \\dfrac{5}{6} = \\dfrac{1}{6} \\in R$. Do $R$ đóng với phép nhân và chứa $\\mathbb{Z}$, với mọi $k \\in \\mathbb{Z}, r \\in \\mathbb{N}$ thì $\\dfrac{k}{6^r} = k \\cdot \\left(\\dfrac{1}{6}\\right)^r \\in R$, tức $\\mathbb{Z}[1/6] \\subseteq R$. Vậy $R = \\mathbb{Z}[1/6]$.",
          "**Bước 3 — Chứng minh $m = 6$ là bé nhất:** Nếu $\\mathbb{Z}[1/m] = \\mathbb{Z}[1/6]$ thì $\\dfrac{1}{6} \\in \\mathbb{Z}[1/m]$, tức tồn tại $k \\in \\mathbb{Z}, r \\in \\mathbb{N}$ sao cho $\\dfrac{1}{6} = \\dfrac{k}{m^r} \\Leftrightarrow m^r = 6k$.",
          "Suy ra $2 \\mid m^r$ và $3 \\mid m^r$. Vì $2$ và $3$ là các số nguyên tố nên $2 \\mid m$ và $3 \\mid m$, kéo theo $6 \\mid m \\Rightarrow m \\ge 6$.",
          "**Kết luận ý (b):** Số nguyên dương bé nhất là $m = 6$."
        ]
      }
    ],
    "commonMistakes": "Ở ý (a), sót hợp số $91 = 7 \\cdot 13$ và nhầm $91$ là số nguyên tố! Ở ý (b), chọn vội $m = 18$ mà quên rằng $\\mathbb{Z}[1/18] = \\mathbb{Z}[1/6]$ (vì cùng tập thừa số nguyên tố $\\{2, 3\\}$) nên $m = 6$ mới là bé nhất!",
    "rubric": [
      "Chứng minh $\\mathbb{Z}[x]/\\langle x-1, n \\rangle \\cong \\mathbb{Z}_n$ và suy ra $n$ nguyên tố, chọn đúng $n = 97$ (1,0đ).",
      "Chứng minh $R = \\mathbb{Z}[1/6]$ hai chiều và chứng tỏ $6 \\mid m \\Rightarrow m_{\\min} = 6$ (1,0đ)."
    ]
  }
];
})();

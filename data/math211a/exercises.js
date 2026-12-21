/* ==========================================================
   MATH211A — Cấu trúc đại số cơ bản (K75 CLC, ĐHSP Hà Nội)
   Ngân hàng 44 Bài tập Chọn lọc 4 Dạng tư duy (Ch I, II, III, V, VI)
   calc (11) • example (9) • algo_proof (13) • theory_proof (11)
   ========================================================== */
(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.exercises = [
  {
    "id": "ex-calc-01",
    "chapter": 2,
    "category": "calc",
    "difficulty": "standard",
    "source": "K74 CLC (Câu 2b) & Chuẩn ĐHSP",
    "title": "Tính cấp phần tử trong $\\mathbb{Z}_{12}, U(\\mathbb{Z}_{15})$ và $\\Omega$",
    "statement": "Tính cấp của các phần tử sau: (a) $\\bar{8}$ trong nhóm cộng $(\\mathbb{Z}_{12}, +)$; (b) $\\bar{2}$ trong nhóm nhân các phần tử khả nghịch $U(\\mathbb{Z}_{15})$; (c) $\\omega = \\cos\\frac{3\\pi}{5} + i\\sin\\frac{3\\pi}{5}$ trong nhóm nhân $\\Omega = \\{\\cos\\varphi + i\\sin\\varphi \\mid \\varphi \\in \\mathbb{R}\\}$.",
    "hints": [
      "Trong $(\\mathbb{Z}_n, +)$, công thức nhanh là $\\operatorname{ord}(\\bar{k}) = \\frac{n}{\\gcd(n, k)}$. Với $\\Omega$, áp dụng công thức Moivre $\\omega^m = \\cos\\frac{3m\\pi}{5} + i\\sin\\frac{3m\\pi}{5} = 1$.",
      "$\\omega^m = 1 \\Leftrightarrow \\frac{3m\\pi}{5} = 2k\\pi \\Leftrightarrow 3m = 10k$. Tìm số nguyên dương $m$ nhỏ nhất chia hết cho $10$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Cấp của $\\bar{8}$ trong $(\\mathbb{Z}_{12}, +)$",
        "content": "Ta có $\\operatorname{ord}(\\bar{8}) = \\frac{12}{\\gcd(12, 8)} = \\frac{12}{4} = 3$. Kiểm tra trực tiếp: $1\\cdot\\bar{8}=\\bar{8}$, $2\\cdot\\bar{8}=\\bar{4}$, $3\\cdot\\bar{8}=\\bar{0}$."
      },
      {
        "label": "Ý (b): Cấp của $\\bar{2}$ trong $U(\\mathbb{Z}_{15})$",
        "content": "Tính lũy thừa modulo $15$: $\\bar{2}^1 = \\bar{2}$, $\\bar{2}^2 = \\bar{4}$, $\\bar{2}^3 = \\bar{8}$, $\\bar{2}^4 = \\overline{16} = \\bar{1}$. Vậy $\\operatorname{ord}(\\bar{2}) = 4$."
      },
      {
        "label": "Ý (c): Cấp của $\\omega$ trong $\\Omega$",
        "content": "Với $m \\in \\mathbb{Z}^+$, theo công thức Moivre: $\\omega^m = \\cos\\frac{3m\\pi}{5} + i\\sin\\frac{3m\\pi}{5} = 1 \\Leftrightarrow \\frac{3m\\pi}{5} = 2k\\pi \\; (k \\in \\mathbb{Z}) \\Leftrightarrow 3m = 10k$. Vì $\\gcd(3, 10) = 1$, điều này tương đương $10 \\mid m$. Số nguyên dương nhỏ nhất là $m = 10$, nên $\\operatorname{ord}(\\omega) = 10$."
      }
    ],
    "commonMistakes": "Nhiều bạn quên điều kiện $2k\\pi$ mà chỉ giải $\\frac{3m\\pi}{5} = k\\pi$ dẫn đến đáp số sai là $5$ (nhưng $\\omega^5 = \\cos 3\\pi + i\\sin 3\\pi = -1 \\neq 1$).",
    "rubric": [
      "Tính đúng $\\operatorname{ord}(\\bar{8}) = 3$ trong $(\\mathbb{Z}_{12}, +)$ (0,5đ).",
      "Tính đúng $\\operatorname{ord}(\\bar{2}) = 4$ trong $U(\\mathbb{Z}_{15})$ (0,75đ).",
      "Lập luận $\\omega^m = 1 \\Leftrightarrow 3m = 10k$ và chỉ ra $m_{\\min} = 10$ (1,25đ)."
    ]
  },
  {
    "id": "ex-calc-02",
    "chapter": 2,
    "category": "calc",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §5",
    "title": "Phân tích xích rời nhau, dấu và cấp phần tử trong $S_6$",
    "statement": "Trong nhóm đối xứng $S_6$, xét phép thế $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\\\ 3 & 5 & 4 & 1 & 6 & 2 \\end{pmatrix}$ và $\\tau = (1\\,3\\,5)(2\\,4\\,6)(1\\,2)$. (a) Phân tích $\\sigma$ và $\\tau$ thành tích các xích rời nhau; (b) Tính cấp $\\operatorname{ord}(\\sigma), \\operatorname{ord}(\\tau)$ và dấu $\\operatorname{sgn}(\\sigma), \\operatorname{sgn}(\\tau)$; (c) Tính $\\sigma^{2025}$.",
    "hints": [
      "Với $\\tau$, nhớ quy ước hợp thành ánh xạ từ phải sang trái: tác động $(1\\,2)$ trước, sau đó $(2\\,4\\,6)$, rồi $(1\\,3\\,5)$.",
      "Cấp của tích các xích rời nhau bằng $\\operatorname{lcm}$ của các độ dài xích. Xích độ dài $l$ có dấu $(-1)^{l-1}$."
    ],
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
    "category": "calc",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §2",
    "title": "Liệt kê tất cả nhóm con của nhóm cyclic $\\mathbb{Z}_{18}$ và $\\Omega_6$",
    "statement": "(a) Liệt kê tất cả các nhóm con của nhóm cộng cyclic $(\\mathbb{Z}_{18}, +)$ kèm cấp của mỗi nhóm con. (b) Tìm tất cả các phần tử sinh của $\\mathbb{Z}_{18}$. (c) Tương tự, liệt kê các nhóm con của nhóm căn bậc $6$ của đơn vị $\\Omega_6 = \\{z \\in \\mathbb{C} \\mid z^6 = 1\\}$.",
    "hints": [
      "Với nhóm cyclic hữu hạn cấp $n$, ứng với mỗi ước dương $d \\mid n$ có duy nhất một nhóm con cấp $d$, sinh bởi $\\overline{n/d}$ trong $\\mathbb{Z}_n$.",
      "Phần tử $\\bar{k}$ sinh ra $\\mathbb{Z}_{18}$ khi và chỉ khi $\\gcd(k, 18) = 1$."
    ],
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
        "content": "Đặt $\\varepsilon = e^{i\\pi/3} = \\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}$, khi đó $\\Omega_6 = \\langle \\varepsilon \\rangle \\cong \\mathbb{Z}_6$. Các ước của $6$ là $1, 2, 3, 6$, ứng với $4$ nhóm con: $\\{1\\}$ (cấp 1); $\\{1, -1\\} = \\langle \\varepsilon^3 \\rangle$ (cấp 2); $\\{1, \\varepsilon^2, \\varepsilon^4\\} = \\Omega_3$ (cấp 3); và $\\Omega_6$ (cấp 6)."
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
    "category": "calc",
    "difficulty": "standard",
    "source": "K73K (Bài 2a) & K74A+E (Câu 1a)",
    "title": "Tìm ước của 0 và phần tử khả nghịch trong $\\mathbb{Z}_{15}$ và $\\mathbb{Z}_8$",
    "statement": "(a) Liệt kê tất cả các ước của $0$ và tất cả các phần tử khả nghịch trong vành $\\mathbb{Z}_{15}$. (b) Chỉ ra (kèm giải thích) tất cả các phần tử khả nghịch trong $\\mathbb{Z}_8$ và tìm nghịch đảo nhân của từng phần tử đó.",
    "hints": [
      "Trong $\\mathbb{Z}_n$: $\\bar{a}$ khả nghịch $\\Leftrightarrow \\gcd(a, n) = 1$; $\\bar{a} \\neq \\bar{0}$ là ước của $0$ $\\Leftrightarrow \\gcd(a, n) > 1$.",
      "Chú ý phần tử $\\bar{0}$ theo giáo trình ĐHSP thường không gọi là ước của $0$ thực sự (ước của $0$ là $a \\neq 0$ có $b \\neq 0$ sao cho $ab = 0$)."
    ],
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
    "category": "calc",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 3c)",
    "title": "Tìm phần tử khả nghịch của vành thương $\\mathbb{Z}[\\sqrt{3}]/I$",
    "statement": "Cho vành $\\mathbb{Z}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$ và ideal $I = \\{3a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. Hãy mô tả vành thương $\\mathbb{Z}[\\sqrt{3}]/I$ và tìm tất cả các phần tử khả nghịch của vành thương này.",
    "hints": [
      "Quan sát $I = (\\sqrt{3})$ vì $\\sqrt{3}(b + a\\sqrt{3}) = 3a + b\\sqrt{3}$. Khi lấy thương theo $I$, ta đồng nhất $\\sqrt{3} \\equiv 0$ và $3 \\equiv 0$.",
      "Xét toàn cấu vành $\\psi: \\mathbb{Z}[\\sqrt{3}] \\to \\mathbb{Z}_3$ xác định bởi $\\psi(a + b\\sqrt{3}) = \\bar{a}$."
    ],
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
    "category": "calc",
    "difficulty": "standard",
    "source": "K74A+E Ca 2 (Câu 3a, 3c)",
    "title": "Tính chuẩn $N(\\alpha)$, phép chia hết và tính trường của thương trong $\\mathbb{Z}[\\sqrt{2}]$",
    "statement": "Trong miền nguyên $A = \\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$ với chuẩn $N(a+b\\sqrt{2}) = |a^2 - 2b^2|$: (a) Chứng minh $4 + \\sqrt{2}$ chia hết cho $5 + 3\\sqrt{2}$ trong $A$; (b) Tìm một phần tử khả nghịch khác $\\pm 1$ trong $A$; (c) Chứng minh vành thương $A/(4+\\sqrt{2})$ không là một trường.",
    "hints": [
      "Ở ý (a), tính thương $\\frac{4+\\sqrt{2}}{5+3\\sqrt{2}}$ bằng cách nhân lượng liên hợp $5 - 3\\sqrt{2}$ rồi kiểm tra kết quả có thuộc $\\mathbb{Z}[\\sqrt{2}]$ không.",
      "Ở ý (c), $A$ là PID (thực tế là ED). $A/(4+\\sqrt{2})$ là trường $\\Leftrightarrow 4+\\sqrt{2}$ là phần tử bất khả quy. Hãy dùng kết quả ý (a) và tính chuẩn $N(4+\\sqrt{2})$!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Kiểm tra phép chia hết",
        "content": "Ta có $\\frac{4+\\sqrt{2}}{5+3\\sqrt{2}} = \\frac{(4+\\sqrt{2})(5-3\\sqrt{2})}{5^2 - 2\\cdot 3^2} = \\frac{20 - 12\\sqrt{2} + 5\\sqrt{2} - 6}{25 - 18} = \\frac{14 - 7\\sqrt{2}}{7} = 2 - \\sqrt{2} \\in \\mathbb{Z}[\\sqrt{2}]$. Vậy $4+\\sqrt{2} = (5+3\\sqrt{2})(2-\\sqrt{2})$, tức $5+3\\sqrt{2} \\mid 4+\\sqrt{2}$."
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
    "category": "calc",
    "difficulty": "standard",
    "source": "Giáo trình Ch. V §4",
    "title": "Thuật toán Euclid trong vành số nguyên Gauss $\\mathbb{Z}[i]$",
    "statement": "Trong vành Euclid $\\mathbb{Z}[i]$ với chuẩn $N(a+bi) = a^2 + b^2$: (a) Thực hiện phép chia có dư $\\alpha = 11 + 3i$ cho $\\beta = 1 + 8i$; (b) Tìm một ước chung lớn nhất $d = \\gcd(11+3i, 1+8i)$ và biểu diễn $d$ dưới dạng tổ hợp tuyến tính $d = u\\alpha + v\\beta$ với $u, v \\in \\mathbb{Z}[i]$.",
    "hints": [
      "Tính thương phức $\\frac{11+3i}{1+8i} = \\frac{(11+3i)(1-8i)}{65} = \\frac{35 - 85i}{65}$, rồi làm tròn phần thực và phần ảo về số nguyên gần nhất.",
      "Lặp lại thuật toán Euclid cho đến khi số dư bằng $0$; số dư khác $0$ cuối cùng là một $\\gcd$ (sai khác nhân tử khả nghịch $\\pm 1, \\pm i$)."
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Phép chia đầu tiên",
        "content": "Ta có $\\frac{11+3i}{1+8i} = \\frac{35 - 85i}{65} = \\frac{7}{13} - \\frac{17}{13}i \\approx 0.54 - 1.31i$. Chọn thương nguyên gần nhất $q_1 = 1 - i$. Khi đó số dư là $r_1 = (11+3i) - (1+8i)(1-i) = (11+3i) - (9+7i) = 2 - 4i$. Kiểm tra chuẩn: $N(r_1) = 4 + 16 = 20 < 65 = N(1+8i)$."
      },
      {
        "label": "Bước 2: Các bước chia tiếp theo",
        "content": "Chia $1+8i$ cho $2-4i$: $\\frac{1+8i}{2-4i} = \\frac{(1+8i)(2+4i)}{20} = \\frac{-30 + 20i}{20} = -1.5 + i$. Chọn $q_2 = -1 + i$, ta có $r_2 = (1+8i) - (2-4i)(-1+i) = (1+8i) - (2+6i) = -1 + 2i$, với $N(r_2) = 5 < 20$. Tiếp theo: $2 - 4i = (-2)(-1 + 2i) + 0$."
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
    "category": "calc",
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 4)",
    "title": "Phân tích $f(x) = x^4 - x^3 + x^2 - x + 1$ trên $\\mathbb{Q}[x]$ và $\\mathbb{R}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^4 - x^3 + x^2 - x + 1$ thành tích các nhân tử bất khả quy trong: (a) vành đa thức $\\mathbb{Q}[x]$; (b) vành đa thức $\\mathbb{R}[x]$.",
    "hints": [
      "Nhận xét $(x+1)f(x) = x^5 + 1$. Với $\\mathbb{Q}[x]$, đặt $x = -t$ thì $f(-t) = t^4 + t^3 + t^2 + t + 1 = \\Phi_5(t)$ là đa thức chia đường tròn bậc $5$!",
      "Với $\\mathbb{R}[x]$, tìm 4 nghiệm phức của $x^5 = -1$ khác $-1$ rồi ghép cặp liên hợp, hoặc chia cho $x^2$ đặt $u = x + \\frac{1}{x}$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Bất khả quy trên $\\mathbb{Q}[x]$",
        "content": "Đặt $x = -t$, ta có $g(t) = f(-t) = t^4 + t^3 + t^2 + t + 1 = \\frac{t^5 - 1}{t - 1}$. Tiếp tục đổi biến $t = y + 1$: $g(y+1) = \\frac{(y+1)^5 - 1}{y} = y^4 + 5y^3 + 10y^2 + 10y + 5$. Áp dụng Tiêu chuẩn Eisenstein với số nguyên tố $p = 5$ ($5 \\nmid 1$, $5 \\mid 5, 10, 10, 5$, $5^2 \\nmid 5$), suy ra $g(y+1)$ bất khả quy trên $\\mathbb{Q}[y]$. Vì phép đổi biến tuyến tính bảo toàn tính bất khả quy, $f(x)$ đã là nhân tử bất khả quy trong $\\mathbb{Q}[x]$."
      },
      {
        "label": "Ý (b): Phân tích trên $\\mathbb{R}[x]$",
        "content": "Cách 1 (đặt ẩn phụ): $f(x) = x^2\\left[\\left(x+\\frac{1}{x}\\right)^2 - \\left(x+\\frac{1}{x}\\right) - 1\\right]$. Giải $u^2 - u - 1 = 0$ được $u = \\frac{1 \\pm \\sqrt{5}}{2}$. Do đó $f(x) = \\left(x^2 - \\frac{1+\\sqrt{5}}{2}x + 1\\right)\\left(x^2 - \\frac{1-\\sqrt{5}}{2}x + 1\\right)$."
      },
      {
        "label": "Kiểm tra tính bất khả quy của hai nhân tử bậc 2 trên $\\mathbb{R}[x]$",
        "content": "Tính biệt thức: $\\Delta_1 = \\left(\\frac{1+\\sqrt{5}}{2}\\right)^2 - 4 = \\frac{6+2\\sqrt{5}-16}{4} = \\frac{\\sqrt{5}-5}{2} < 0$; $\\Delta_2 = \\left(\\frac{1-\\sqrt{5}}{2}\\right)^2 - 4 = \\frac{-\\sqrt{5}-5}{2} < 0$. Cả hai đa thức bậc $2$ đều vô nghiệm thực nên bất khả quy trong $\\mathbb{R}[x]$."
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
    "category": "calc",
    "difficulty": "standard",
    "source": "K74A+E Ca 2 (Câu 4b)",
    "title": "Phân tích $f(x) = x^8 + x^4 + 1$ trên $\\mathbb{R}[x]$ và $\\mathbb{C}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^8 + x^4 + 1$ thành tích các đa thức bất khả quy trong: (a) $\\mathbb{R}[x]$; (b) $\\mathbb{C}[x]$.",
    "hints": [
      "Dùng hằng đẳng thức hiệu hai bình phương liên tiếp: $x^8 + x^4 + 1 = (x^4 + 1)^2 - x^4 = (x^4 - x^2 + 1)(x^4 + x^2 + 1)$.",
      "Tách tiếp $x^4 + x^2 + 1 = (x^2+1)^2 - x^2$ và $x^4 - x^2 + 1 = (x^2+1)^2 - 3x^2$."
    ],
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
        "content": "Giải 4 phương trình bậc 2 trên $\\mathbb{C}$, ta thu được tích $8$ nhân tử bậc $1$: $f(x) = \\prod_{\\varepsilon} (x - \\varepsilon)$ với 8 nghiệm là $\\frac{\\pm 1 \\pm i\\sqrt{3}}{2}$ và $\\frac{\\pm\\sqrt{3} \\pm i}{2}$ (chính là các nghiệm $e^{\\pm i\\pi/6}, e^{\\pm i\\pi/3}, e^{\\pm 2i\\pi/3}, e^{\\pm 5i\\pi/6}$)."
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
    "category": "calc",
    "difficulty": "standard",
    "source": "K74K (Bài 4b)",
    "title": "Phân tích $f(x) = x^4 - x^3 - 17x^2 + 6x - 24$ trong $\\mathbb{Z}[x]$",
    "statement": "Hãy phân tích đa thức $f(x) = x^4 - x^3 - 17x^2 + 6x - 24$ thành tích các phần tử bất khả quy trong vành $\\mathbb{Z}[x]$.",
    "hints": [
      "Đa thức có hệ số cao nhất bằng $1$, nên mọi nghiệm hữu tỉ (nếu có) phải là ước nguyên của $-24$. Hãy thử $x = \\pm 1, \\pm 2, \\pm 3, \\pm 4$.",
      "Sau khi tách nhân tử $(x+4)$, kiểm tra đa thức thương bậc $3$ xem có nghiệm hữu tỉ nào không rồi áp dụng Bổ đề Gauss."
    ],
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
    "category": "calc",
    "difficulty": "standard",
    "source": "K73K (Bài 2b) & K74 CLC (Câu 1)",
    "title": "Tính ảnh, hạt nhân của đồng cấu $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}$",
    "statement": "Cho ánh xạ $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}$ xác định bởi $f(\\bar{x}) = \\overline{4x}$ (trong đó $\\bar{x}$ là lớp thặng dư modulo $15$ và $\\overline{4x}$ là lớp thặng dư modulo $12$). (a) Chứng minh $f$ được xác định tốt và là một đồng cấu vành; (b) Tìm $\\operatorname{Im}(f)$ và $\\operatorname{Ker}(f)$.",
    "hints": [
      "Kiểm tra xác định tốt: nếu $x \\equiv y \\pmod{15}$ thì $4x - 4y = 4(x-y)$ chia hết cho $60$, do đó chia hết cho $12$.",
      "Để kiểm tra $f(\\bar{x}\\bar{y}) = f(\\bar{x})f(\\bar{y})$, cần kiểm tra $\\overline{4xy} = \\overline{16xy}$ trong $\\mathbb{Z}_{12}$ (đúng vì $16 - 4 = 12 \\equiv 0 \\pmod{12}$!)."
    ],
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
    "id": "ex-ex-01",
    "chapter": 2,
    "category": "example",
    "difficulty": "standard",
    "source": "K73 CLC (Câu 1)",
    "title": "Bộ 4 ví dụ cấu trúc đại số kinh điển (Nhóm & Vành)",
    "statement": "Hãy chỉ ra một ví dụ (kèm giải thích ngắn gọn tính đúng đắn) cho mỗi cấu trúc sau: (a) Một nhóm không giao hoán cấp hữu hạn; (b) Một nhóm giao hoán cấp vô hạn; (c) Một vành giao hoán hữu hạn phần tử; (d) Một vành không giao hoán vô hạn phần tử.",
    "hints": [
      "Chọn các ví dụ chuẩn mực, đơn giản nhất trong giáo trình: $S_3$, $(\\mathbb{Z}, +)$, $\\mathbb{Z}_4$ (hoặc $\\mathbb{Z}_2$), $M_2(\\mathbb{R})$.",
      "Với tính không giao hoán, luôn đưa ra một cặp phần tử cụ thể có $ab \\neq ba$ để chứng minh chặt chẽ."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a) và (b): Ví dụ Nhóm",
        "content": "(a) Nhóm đối xứng $S_3$ có cấp $3! = 6$ (hữu hạn) và không giao hoán vì $(12)(23) = (123) \\neq (132) = (23)(12)$. (b) Nhóm cộng số nguyên $(\\mathbb{Z}, +)$ có vô hạn phần tử và giao hoán vì $a + b = b + a, \\forall a, b \\in \\mathbb{Z}$."
      },
      {
        "label": "Ý (c) và (d): Ví dụ Vành",
        "content": "(c) Vành các lớp thặng dư $(\\mathbb{Z}_4, +, \\cdot)$ có $4$ phần tử và giao hoán. (d) Vành ma trận vuông cấp $2$ trên trường thực $M_2(\\mathbb{R})$ có vô hạn phần tử và không giao hoán vì $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\neq \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$."
      }
    ],
    "commonMistakes": "Lấy nhầm $GL_2(\\mathbb{R})$ cho ý (a) (cấp vô hạn!) hoặc chỉ viết tên tập hợp mà quên nêu phép toán.",
    "rubric": [
      "Mỗi ví dụ đúng kèm chỉ rõ phép toán và kiểm chứng ngắn gọn đạt 0,5đ × 4 = 2,0đ."
    ]
  },
  {
    "id": "ex-ex-02",
    "chapter": 2,
    "category": "example",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 2)",
    "title": "Nhóm con chuẩn tắc, tập không phải nhóm con và nhóm con hữu hạn trong $GL_2(\\mathbb{R})$",
    "statement": "Trong nhóm $GL_2(\\mathbb{R})$, xét hai tập $U = \\left\\{\\begin{pmatrix} a & 0 \\\\ 0 & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$ và $V = \\left\\{\\begin{pmatrix} 0 & b \\\\ b & 0 \\end{pmatrix} \\mid b \\in \\mathbb{R}^*\\right\\}$. (a) Chứng minh $U$ là nhóm con chuẩn tắc của $GL_2(\\mathbb{R})$; (b) Hỏi $V$ có phải là nhóm con chuẩn tắc của $GL_2(\\mathbb{R})$ không? Giải thích; (c) Chỉ ra một nhóm con hữu hạn cấp lớn hơn $1$ của $GL_2(\\mathbb{R})$.",
    "hints": [
      "Mọi ma trận trong $U$ có dạng $aI_2$, giao hoán với mọi ma trận $X \\in GL_2(\\mathbb{R})$ nên $X(aI_2)X^{-1} = aI_2 \\in U$.",
      "Với $V$, kiểm tra xem $I_2$ có thuộc $V$ không, hoặc nhân hai ma trận thuộc $V$ với nhau!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $U \\trianglelefteq GL_2(\\mathbb{R})$",
        "content": "Ta có $I_2 = 1\\cdot I_2 \\in U \\Rightarrow U \\neq \\varnothing$. Với mọi $aI_2, bI_2 \\in U$ ($a,b \\in \\mathbb{R}^*$): $(aI_2)(bI_2)^{-1} = (ab^{-1})I_2 \\in U$, nên $U \\le GL_2(\\mathbb{R})$. Với mọi $X \\in GL_2(\\mathbb{R})$ và $aI_2 \\in U$: $X(aI_2)X^{-1} = a(XX^{-1}) = aI_2 \\in U$. Do đó $U \\trianglelefteq GL_2(\\mathbb{R})$."
      },
      {
        "label": "Ý (b): $V$ KHÔNG là nhóm con chuẩn tắc",
        "content": "Thậm chí $V$ không phải là nhóm con của $GL_2(\\mathbb{R})$, vì ma trận đơn vị $I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\notin V$ (hoặc $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}^2 = I_2 \\notin V$). Do đó $V$ không là nhóm con chuẩn tắc."
      },
      {
        "label": "Ý (c): Nhóm con hữu hạn cấp $> 1$",
        "content": "Xét $K = \\{I_2, -I_2\\} \\subset GL_2(\\mathbb{R})$. Dễ thấy $|K| = 2 > 1$ và $K$ đóng với phép nhân và nghịch đảo (vì $(-I_2)^2 = I_2$), nên $K$ là nhóm con cấp $2$ của $GL_2(\\mathbb{R})$."
      }
    ],
    "commonMistakes": "Cố tính $X\\begin{pmatrix} 0 & b \\\\ b & 0 \\end{pmatrix}X^{-1}$ để bác bỏ tính chuẩn tắc của $V$ mà quên chỉ ra điều cốt lõi hơn là $V$ không phải nhóm con.",
    "rubric": [
      "Chứng minh $U \\le GL_2(\\mathbb{R})$ và $XUX^{-1} \\subseteq U$ (1,25đ).",
      "Chỉ ra rõ $V$ không là nhóm con (nêu $I_2 \\notin V$ hoặc tích không đóng) (0,75đ).",
      "Nêu đúng ví dụ nhóm con hữu hạn cấp $> 1$ (như $\\{I_2, -I_2\\}$) và kiểm chứng (0,5đ)."
    ]
  },
  {
    "id": "ex-ex-03",
    "chapter": 3,
    "category": "example",
    "difficulty": "standard",
    "source": "K74A Ca 1 (Câu 1)",
    "title": "Phân biệt nhóm giao hoán / không giao hoán và vành / miền nguyên",
    "statement": "(a) Mỗi nhóm sau có phải nhóm giao hoán không? Tại sao? (i) $GL_2(\\mathbb{R})$; (ii) Nhóm $\\Omega_n = \\{z \\in \\mathbb{C} \\mid z^n = 1\\}$ các căn phức bậc $n$ của đơn vị. (b) Mỗi vành sau có phải miền nguyên không? Tại sao? (i) $\\mathbb{R}[x]$; (ii) $\\mathbb{Z}_{10}$.",
    "hints": [
      "Với $GL_2(\\mathbb{R})$, chỉ cần đưa ra 2 ma trận khả nghịch $A, B$ sao cho $AB \\neq BA$. Với $\\Omega_n$, kế thừa tính giao hoán của phép nhân số phức.",
      "$\\mathbb{R}$ là miền nguyên nên $\\mathbb{R}[x]$ là miền nguyên; $\\mathbb{Z}_{10}$ có ước của $0$ là $\\bar{2}, \\bar{5}$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Tính giao hoán của nhóm",
        "content": "(i) $GL_2(\\mathbb{R})$ **không giao hoán**: lấy $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}, B = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix} \\in GL_2(\\mathbb{R})$ ($\\det A = \\det B = 1 \\neq 0$), có $AB = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\neq \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix} = BA$. (ii) $\\Omega_n$ **là nhóm giao hoán** vì phép nhân trong $\\mathbb{C}$ có tính giao hoán ($z_1 z_2 = z_2 z_1$)."
      },
      {
        "label": "Ý (b): Tính miền nguyên của vành",
        "content": "(i) $\\mathbb{R}[x]$ **là miền nguyên**: là vành giao hoán có đơn vị $1 \\neq 0$, và nếu $f(x), g(x) \\neq 0$ thì hệ số cao nhất $a_n b_m \\neq 0$ (vì $\\mathbb{R}$ là trường), suy ra $f(x)g(x) \\neq 0$. (ii) $\\mathbb{Z}_{10}$ **không là miền nguyên** vì có ước của $0$: $\\bar{2} \\neq \\bar{0}, \\bar{5} \\neq \\bar{0}$ nhưng $\\bar{2}\\cdot\\bar{5} = \\overline{10} = \\bar{0}$."
      }
    ],
    "commonMistakes": "Ở ví dụ bác bỏ giao hoán của $GL_2(\\mathbb{R})$, chọn nhầm ma trận có định thức bằng $0$ (không thuộc $GL_2(\\mathbb{R})$!).",
    "rubric": [
      "Đưa phản ví dụ hợp lệ trong $GL_2(\\mathbb{R})$ (có $\\det \\neq 0$) và giải thích $\\Omega_n$ (1,0đ).",
      "Giải thích đúng $\\mathbb{R}[x]$ là miền nguyên và chỉ ra ước của 0 trong $\\mathbb{Z}_{10}$ (1,0đ)."
    ]
  },
  {
    "id": "ex-ex-04",
    "chapter": 3,
    "category": "example",
    "difficulty": "clc",
    "source": "K71 CLC (Câu 2)",
    "title": "Ideal cực đại nhưng không chính $I = (x, 3)$ và ideal nguyên tố không cực đại trong $\\mathbb{Z}[x]$",
    "statement": "Trong vành đa thức $\\mathbb{Z}[x]$, xét tập $I = \\{f(x) \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\}$. (a) Chứng minh $I$ là ideal của $\\mathbb{Z}[x]$; (b) Chứng minh $I$ là ideal cực đại của $\\mathbb{Z}[x]$; (c) Chứng minh $I$ không phải ideal chính; (d) Nêu một ideal nguyên tố nhưng không cực đại của $\\mathbb{Z}[x]$ và giải thích.",
    "hints": [
      "Xét toàn cấu vành $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_3$ cho bởi $\\varphi(f(x)) = \\overline{f(0)}$. Chứng minh $\\operatorname{Ker}\\varphi = I$ sẽ giải quyết đồng thời ý (a) và (b)!",
      "Ý (c): Giả sử $I = (d(x))$. Do $3 \\in I \\Rightarrow d(x) \\mid 3$ nên $d(x) = \\pm 1$ hoặc $\\pm 3$. Cả hai trường hợp đều dẫn đến mâu thuẫn."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a) và (b): Chứng minh $I$ là ideal cực đại",
        "content": "Xét ánh xạ $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_3, f(x) \\mapsto \\overline{f(0)}$. Dễ kiểm tra $\\varphi(f+g) = \\overline{f(0)+g(0)} = \\varphi(f)+\\varphi(g)$ và $\\varphi(fg) = \\overline{f(0)g(0)} = \\varphi(f)\\varphi(g)$, nên $\\varphi$ là đồng cấu vành. Hơn nữa $\\varphi$ toàn ánh (với mọi $\\bar{a} \\in \\mathbb{Z}_3$, chọn đa thức hằng $a$) và $\\operatorname{Ker}\\varphi = \\{f \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\} = I$. Do đó $I$ là ideal và theo Định lí đẳng cấu thứ nhất, $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_3$ là một trường. Suy ra $I$ là ideal cực đại."
      },
      {
        "label": "Ý (c): $I$ không phải ideal chính",
        "content": "Giả sử $I = (d(x))$ với $d(x) \\in \\mathbb{Z}[x]$. Vì $3 \\in I$ nên $3 = d(x)h(x)$, suy ra $\\deg d = 0$ và $d \\in \\{\\pm 1, \\pm 3\\}$. Nếu $d = \\pm 1$ thì $1 \\in I \\Rightarrow 3 \\mid 1$ (vô lí). Nếu $d = \\pm 3$ thì vì $x \\in I$, tồn tại $q(x) \\in \\mathbb{Z}[x]$ sao cho $x = 3q(x)$, so sánh hệ số của $x$ suy ra $1$ chia hết cho $3$ (vô lí). Vậy $I$ không là ideal chính."
      },
      {
        "label": "Ý (d): Ideal nguyên tố không cực đại",
        "content": "Xét $P = (x) \\subset \\mathbb{Z}[x]$. Ta có $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$ là miền nguyên nhưng không phải trường, nên $(x)$ là ideal nguyên tố nhưng không cực đại (cụ thể $(x) \\subsetneq I \\subsetneq \\mathbb{Z}[x]$)."
      }
    ],
    "commonMistakes": "Kết luận $I$ không chính chỉ vì viết thấy $I = (x, 3)$ có 2 phần tử sinh (chú ý: trong $\\mathbb{Z}$, $(4, 6) = (2)$ có 2 phần tử sinh nhưng vẫn là ideal chính!).",
    "rubric": [
      "Chứng minh $I$ là ideal và $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_3$ là trường $\\Rightarrow I$ cực đại (1,5đ).",
      "Chứng minh phản chứng $I$ không là ideal chính (1,0đ).",
      "Chỉ ra và giải thích được $(x)$ nguyên tố nhưng không cực đại (0,5đ)."
    ]
  },
  {
    "id": "ex-ex-05",
    "chapter": 5,
    "category": "example",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 3c) & K74A Ca 1 (Câu 3b,c)",
    "title": "Phản ví dụ $\\mathbb{Z}[i\\sqrt{3}]$ không phải vành Euclid (và $4+i\\sqrt{3}$ bất khả quy)",
    "statement": "Trong $\\mathbb{C}$, xét vành con $A = \\mathbb{Z}[i\\sqrt{3}] = \\{a + bi\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $u = 4 + i\\sqrt{3}$ là phần tử bất khả quy trong $A$; (b) Chứng minh $A$ không phải là vành nhân tử hoá duy nhất (UFD), từ đó suy ra $A$ không phải là vành Euclid.",
    "hints": [
      "Dùng hàm chuẩn nhân tính $N(a + bi\\sqrt{3}) = a^2 + 3b^2 \\in \\mathbb{N}$. Phần tử $\\alpha \\in A$ khả nghịch $\\Leftrightarrow N(\\alpha) = 1 \\Leftrightarrow \\alpha = \\pm 1$.",
      "Ở ý (a), $N(4+i\\sqrt{3}) = 19$ là số nguyên tố! Ở ý (b), xét phân tích $4 = 2 \\cdot 2 = (1+i\\sqrt{3})(1-i\\sqrt{3})$."
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chuẩn $N$ và phần tử khả nghịch",
        "content": "Đặt $N(a+bi\\sqrt{3}) = |a+bi\\sqrt{3}|^2 = a^2 + 3b^2$. Dễ thấy $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$. Nếu $\\alpha \\in U(A)$ thì $N(\\alpha)N(\\alpha^{-1}) = 1 \\Rightarrow N(\\alpha) = 1 \\Rightarrow a^2 + 3b^2 = 1 \\Rightarrow \\alpha = \\pm 1$."
      },
      {
        "label": "Bước 2: Chứng minh $u = 4 + i\\sqrt{3}$ bất khả quy",
        "content": "Ta có $N(u) = 4^2 + 3\\cdot 1^2 = 19$ (nguyên tố). Nếu $u = \\alpha\\beta$ thì $N(\\alpha)N(\\beta) = 19$, suy ra $N(\\alpha) = 1$ hoặc $N(\\beta) = 1$, tức $\\alpha \\in U(A)$ hoặc $\\beta \\in U(A)$. Vậy $u$ bất khả quy."
      },
      {
        "label": "Bước 3: Chứng minh $\\mathbb{Z}[i\\sqrt{3}]$ không phải UFD và không phải ED",
        "content": "Xét phần tử $4 = 2 \\cdot 2 = (1 + i\\sqrt{3})(1 - i\\sqrt{3})$. Ta có $N(2) = N(1 \\pm i\\sqrt{3}) = 4$. Nếu $2 = \\alpha\\beta$ không tầm thường thì $N(\\alpha) = N(\\beta) = 2$, nhưng phương trình $a^2 + 3b^2 = 2$ vô nghiệm nguyên (vì $b=0 \\Rightarrow a^2=2$ vô nghiệm; $|b|\\ge 1 \\Rightarrow a^2+3b^2 \\ge 3$). Do đó $2$ và $1 \\pm i\\sqrt{3}$ đều bất khả quy. Hơn nữa $2$ không liên kết với $1 \\pm i\\sqrt{3}$ (vì $U(A) = \\{\\pm 1\\}$). Vậy $4$ có hai phân tích bất khả quy không tương đương, nên $A$ không là UFD, suy ra không là PID và không là ED."
      }
    ],
    "commonMistakes": "Chứng minh $A$ không là ED bằng cách chỉ nói 'cách làm tròn chuẩn bị bằng 1 nên không chia được' — lập luận đó KHÔNG đủ vì có thể tồn tại hàm Euclid khác! Phải bác bỏ tính UFD (hoặc PID) mới tuyệt đối chặt chẽ.",
    "rubric": [
      "Xác định đúng $U(A) = \\{\\pm 1\\}$ bằng chuẩn $N$ (0,5đ).",
      "Chứng minh $4+i\\sqrt{3}$ bất khả quy nhờ $N = 19$ nguyên tố (0,75đ).",
      "Chứng minh $2, 1\\pm i\\sqrt{3}$ bất khả quy, không liên kết và kết luận không là UFD $\\Rightarrow$ không là ED (1,75đ)."
    ]
  },
  {
    "id": "ex-ex-06",
    "chapter": 5,
    "category": "example",
    "difficulty": "clc",
    "source": "K73K (Bài 4b)",
    "title": "Phản ví dụ $\\mathbb{Z}[i\\sqrt{5}]$: Hai phần tử $6$ và $2+2i\\sqrt{5}$ không có $\\gcd$",
    "statement": "Trong miền nguyên $A = \\mathbb{Z}[i\\sqrt{5}] = \\{a + bi\\sqrt{5} \\mid a, b \\in \\mathbb{Z}\\}$, chứng minh rằng hai phần tử $6$ và $2 + 2i\\sqrt{5}$ không có ước chung lớn nhất ($\\gcd$). Từ đó suy ra $A$ không phải là UFD.",
    "hints": [
      "Dùng chuẩn $N(a+bi\\sqrt{5}) = a^2 + 5b^2$. Lưu ý $2$ và $1 + i\\sqrt{5}$ đều là ước chung của $6$ và $2+2i\\sqrt{5}$ (vì $6 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ và $2+2i\\sqrt{5} = 2(1+i\\sqrt{5})$).",
      "Giả sử tồn tại $d = \\gcd(6, 2+2i\\sqrt{5})$. Khi đó $2 \\mid d$, $(1+i\\sqrt{5}) \\mid d$, và $d \\mid 6$, $d \\mid (2+2i\\sqrt{5})$. Lấy chuẩn $N$ để ép giá trị của $N(d)$!"
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chỉ ra hai ước chung $2$ và $1+i\\sqrt{5}$",
        "content": "Ta có $6 = 2\\cdot 3 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ và $2 + 2i\\sqrt{5} = 2(1+i\\sqrt{5})$. Do đó cả $2$ và $1+i\\sqrt{5}$ đều là ước chung của $6$ và $2+2i\\sqrt{5}$."
      },
      {
        "label": "Bước 2: Chặn chuẩn $N(d)$",
        "content": "Giả sử tồn tại $d = \\gcd(6, 2+2i\\sqrt{5})$. Theo định nghĩa $\\gcd$: $2 \\mid d \\Rightarrow N(2) = 4 \\mid N(d)$; $(1+i\\sqrt{5}) \\mid d \\Rightarrow N(1+i\\sqrt{5}) = 6 \\mid N(d)$. Suy ra $\\operatorname{lcm}(4, 6) = 12 \\mid N(d)$. Mặt khác $d \\mid 6 \\Rightarrow N(d) \\mid 36$ và $d \\mid (2+2i\\sqrt{5}) \\Rightarrow N(d) \\mid N(2+2i\\sqrt{5}) = 24$. Do đó $N(d) \\mid \\gcd(36, 24) = 12$."
      },
      {
        "label": "Bước 3: Dẫn đến mâu thuẫn",
        "content": "Từ $12 \\mid N(d)$ và $N(d) \\mid 12$ suy ra $N(d) = 12$. Đặt $d = a + bi\\sqrt{5}$ ($a, b \\in \\mathbb{Z}$), ta cần $a^2 + 5b^2 = 12$. Xét các khả năng của $b$: $b = 0 \\Rightarrow a^2 = 12$ (loại); $|b| = 1 \\Rightarrow a^2 = 7$ (loại); $|b| \\ge 2 \\Rightarrow 5b^2 \\ge 20 > 12$ (loại). Phương trình vô nghiệm nguyên! Vậy không tồn tại $\\gcd(6, 2+2i\\sqrt{5})$, suy ra $A$ không phải UFD."
      }
    ],
    "commonMistakes": "Chỉ viết $6 = 2\\cdot 3 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ mà không chứng minh được tại sao $6$ và $2+2i\\sqrt{5}$ không có $\\gcd$.",
    "rubric": [
      "Chỉ ra $2$ và $1+i\\sqrt{5}$ là ước chung (0,5đ).",
      "Suy luận chính xác $12 \\mid N(d)$ và $N(d) \\mid 12 \\Rightarrow N(d) = 12$ (1,25đ).",
      "Chứng minh $a^2+5b^2 = 12$ vô nghiệm nguyên và kết luận (0,75đ)."
    ]
  },
  {
    "id": "ex-ex-07",
    "chapter": 5,
    "category": "example",
    "difficulty": "clc",
    "source": "K73A Ca 1",
    "title": "Phản ví dụ $\\mathbb{Z}[\\sqrt{10}]$ không phải vành Euclid / UFD",
    "statement": "Xét miền nguyên $A = \\mathbb{Z}[\\sqrt{10}] = \\{a + b\\sqrt{10} \\mid a, b \\in \\mathbb{Z}\\}$. Chứng minh rằng $A$ không phải là vành nhân tử hoá duy nhất (UFD), từ đó suy ra $A$ không phải vành chính và không phải vành Euclid.",
    "hints": [
      "Xét chuẩn $N(a + b\\sqrt{10}) = |a^2 - 10b^2|$. Chú ý $10 = 2 \\cdot 5 = \\sqrt{10}\\cdot\\sqrt{10}$ (hoặc $6 = 2\\cdot 3 = (4+\\sqrt{10})(4-\\sqrt{10})$).",
      "Để chứng minh $2$ bất khả quy trong $A$, chỉ cần chứng minh $a^2 - 10b^2 = \\pm 2$ vô nghiệm nguyên bằng cách xét modulo $5$ (hoặc modulo $10$)!"
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $2$ bất khả quy trong $\\mathbb{Z}[\\sqrt{10}]$",
        "content": "Ta có $N(2) = 4$. Nếu $2 = \\alpha\\beta$ với $\\alpha, \\beta \\notin U(A)$ thì $N(\\alpha) = N(\\beta) = 2$, tức tồn tại $a, b \\in \\mathbb{Z}$ sao cho $a^2 - 10b^2 = \\pm 2$. Lấy modulo $5$, suy ra $a^2 \\equiv \\pm 2 \\pmod 5$. Nhưng bình phương số nguyên modulo $5$ chỉ nhận các giá trị $0, 1, 4$ (tức $0, \\pm 1$), mâu thuẫn! Vậy $2$ bất khả quy."
      },
      {
        "label": "Bước 2: Chứng minh $2$ không phải phần tử nguyên tố",
        "content": "Ta có $2 \\mid 10 = \\sqrt{10} \\cdot \\sqrt{10}$. Giả sử $2 \\mid \\sqrt{10}$ trong $A$, tức tồn tại $a, b \\in \\mathbb{Z}$ sao cho $\\sqrt{10} = 2(a + b\\sqrt{10}) = 2a + 2b\\sqrt{10}$. Vì $\\sqrt{10}$ vô tỉ, suy ra $2b = 1$, vô lí với $b \\in \\mathbb{Z}$. Vậy $2 \\nmid \\sqrt{10}$."
      },
      {
        "label": "Bước 3: Kết luận",
        "content": "Trong miền nguyên $A$, phần tử $2$ bất khả quy nhưng không nguyên tố. Do đó $A$ không phải UFD, suy ra $A$ không phải PID và không phải vành Euclid."
      }
    ],
    "commonMistakes": "Quên dấu $\\pm$ trong $a^2 - 10b^2 = \\pm 2$ (vì $N(\\alpha) = |a^2 - 10b^2|$ có trị tuyệt đối!); hoặc nhầm rằng $U(\\mathbb{Z}[\\sqrt{10}]) = \\{\\pm 1\\}$ (thực tế $3+\\sqrt{10}$ khả nghịch vì $9 - 10 = -1$!). Cách chứng minh '$2$ bất khả quy nhưng không nguyên tố' tránh hoàn toàn việc phải tìm $U(A)$!",
    "rubric": [
      "Dùng đồng dư mod $5$ chứng minh $a^2 - 10b^2 = \\pm 2$ vô nghiệm $\\Rightarrow 2$ bất khả quy (1,25đ).",
      "Chứng minh $2 \\mid \\sqrt{10}\\cdot\\sqrt{10}$ nhưng $2 \\nmid \\sqrt{10}$ (0,75đ).",
      "Kết luận $A$ không là UFD $\\Rightarrow$ không là PID, không là ED (0,5đ)."
    ]
  },
  {
    "id": "ex-ex-08",
    "chapter": 5,
    "category": "example",
    "difficulty": "standard",
    "source": "K70A Ca 1",
    "title": "Phản ví dụ $\\mathbb{Z}[3i]$ không phải vành Euclid / UFD",
    "statement": "Xét vành con $A = \\mathbb{Z}[3i] = \\{a + 3bi \\mid a, b \\in \\mathbb{Z}\\}$ của $\\mathbb{C}$. Chứng minh rằng $A$ không phải là vành Euclid.",
    "hints": [
      "Dùng chuẩn $N(a + 3bi) = a^2 + 9b^2$. Xét đẳng thức $10 = 2 \\cdot 5 = (1 + 3i)(1 - 3i)$.",
      "Chứng minh $2$ bất khả quy (phương trình $a^2 + 9b^2 = 2$ vô nghiệm nguyên) nhưng $2$ không nguyên tố trong $A$."
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Chứng minh $2$ bất khả quy trong $\\mathbb{Z}[3i]$",
        "content": "Chuẩn $N(a+3bi) = a^2 + 9b^2$ có tính nhân tính và $\\alpha \\in U(A) \\Leftrightarrow N(\\alpha) = 1 \\Leftrightarrow \\alpha = \\pm 1$. Ta có $N(2) = 4$. Nếu $2 = \\alpha\\beta$ không tầm thường thì $N(\\alpha) = 2 \\Rightarrow a^2 + 9b^2 = 2$, vô nghiệm nguyên. Vậy $2$ bất khả quy."
      },
      {
        "label": "Bước 2: Chứng minh $2$ không nguyên tố",
        "content": "Ta có $2 \\mid 10 = (1+3i)(1-3i)$. Nhưng $\\frac{1 \\pm 3i}{2} = \\frac{1}{2} \\pm \\frac{3}{2}i \\notin \\mathbb{Z}[3i]$, nên $2 \\nmid (1+3i)$ và $2 \\nmid (1-3i)$. Vậy $2$ không phải phần tử nguyên tố."
      },
      {
        "label": "Bước 3: Kết luận",
        "content": "Vì tồn tại phần tử bất khả quy nhưng không nguyên tố, $\\mathbb{Z}[3i]$ không phải là UFD, suy ra không phải PID và không phải vành Euclid."
      }
    ],
    "commonMistakes": "Nhầm lẫn với $\\mathbb{Z}[i]$ (là ED) — sự có mặt của hệ số $3$ làm mất các phần tử có chuẩn $2, 5$, phá vỡ tính UFD.",
    "rubric": [
      "Chứng minh $2$ bất khả quy qua chuẩn $N(a+3bi) = a^2+9b^2$ (1,0đ).",
      "Chỉ ra $2 \\mid (1+3i)(1-3i)$ nhưng $2 \\nmid (1\\pm 3i)$ (1,0đ).",
      "Kết luận không là UFD $\\Rightarrow$ không là ED (0,5đ)."
    ]
  },
  {
    "id": "ex-ex-09",
    "chapter": 6,
    "category": "example",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 3b)",
    "title": "Phản ví dụ $\\mathbb{Q}[x,y,z]$ và $\\mathbb{Z}[x]$ là UFD nhưng không phải PID / ED",
    "statement": "Chứng minh rằng vành đa thức ba biến $\\mathbb{Q}[x, y, z]$ không phải là vành Euclid (và cũng không phải vành chính), dù nó là một vành nhân tử hoá duy nhất (UFD).",
    "hints": [
      "Viết $\\mathbb{Q}[x, y, z] \\cong B[z]$ với $B = \\mathbb{Q}[x, y]$. Nhắc lại định lí: $B[z]$ là PID $\\Leftrightarrow B$ là trường!",
      "Hoặc chỉ ra trực tiếp một ideal không chính, chẳng hạn $I = (x, y) \\subset \\mathbb{Q}[x, y, z]$."
    ],
    "solutionSteps": [
      {
        "label": "Cách 1: Dùng định lí $B[z]$ PID $\\Leftrightarrow B$ trường",
        "content": "Ta có đẳng cấu vành $\\mathbb{Q}[x, y, z] \\cong (\\mathbb{Q}[x, y])[z]$. Nếu $\\mathbb{Q}[x, y, z]$ là vành Euclid thì nó phải là vành chính (PID), suy ra vành hệ số $B = \\mathbb{Q}[x, y]$ phải là một trường. Điều này vô lí vì phần tử $x \\neq 0$ không khả nghịch trong $\\mathbb{Q}[x, y]$ (do $\\deg_x(x\\cdot g) \\ge 1 > 0 = \\deg_x(1)$). Vậy $\\mathbb{Q}[x, y, z]$ không phải PID, nên không phải ED."
      },
      {
        "label": "Cách 2: Chứng minh trực tiếp $I = (x, y)$ không chính",
        "content": "Giả sử $I = (x, y) = (d)$ với $d \\in \\mathbb{Q}[x, y, z]$. Vì $x \\in (d)$ nên $d \\mid x$, suy ra $d \\in \\mathbb{Q}^*$ hoặc $d = cx$ ($c \\in \\mathbb{Q}^*$). Nếu $d \\in \\mathbb{Q}^*$ thì $1 \\in (x, y)$ (vô lí khi thay $x=y=0$). Nếu $d = cx$ thì $x \\mid y$ (vô lí). Vậy $I$ không chính."
      },
      {
        "label": "Tính UFD (Định lí Gauss)",
        "content": "Vì $\\mathbb{Q}$ là trường (nên là UFD), áp dụng liên tiếp Định lí Gauss $3$ lần, các vành $\\mathbb{Q}[x], \\mathbb{Q}[x,y], \\mathbb{Q}[x,y,z]$ đều là UFD."
      }
    ],
    "commonMistakes": "Chỉ khẳng định 'vì có nhiều biến nên không là ED' mà không viện dẫn định lí $B[z]$ PID $\\Rightarrow B$ trường hoặc không chỉ ra một ideal không chính cụ thể.",
    "rubric": [
      "Lập luận chặt chẽ $\\mathbb{Q}[x,y,z]$ không phải PID (theo Cách 1 hoặc Cách 2) (1,5đ).",
      "Suy ra không phải ED (vì ED $\\subset$ PID) và giải thích tính UFD theo Định lí Gauss (0,5đ)."
    ]
  },
  {
    "id": "ex-algo-01",
    "chapter": 1,
    "category": "algo_proof",
    "difficulty": "standard",
    "source": "K74 CLC (Câu 1)",
    "title": "Quan hệ tương đương $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$ trên $\\mathbb{C}$ và Tập thương",
    "statement": "Trên trường số phức $\\mathbb{C}$, xét quan hệ hai ngôi $\\sim$ xác định bởi $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$. Chứng minh $\\sim$ là một quan hệ tương đương trên $\\mathbb{C}$ và mô tả chính xác mỗi lớp tương đương trong tập thương $\\mathbb{C}/{\\sim}$ (cả đại số và hình học).",
    "algoChecklist": [
      "Phản xạ: Kiểm tra $x - x = 0 \\in \\mathbb{R}$ với mọi $x \\in \\mathbb{C}$.",
      "Đối xứng: Từ $x - y \\in \\mathbb{R}$ suy ra $y - x = -(x - y) \\in \\mathbb{R}$.",
      "Bắc cầu: Cộng hai số thực $(x - y) + (y - z) = x - z \\in \\mathbb{R}$.",
      "Mô tả lớp tương đương $\\bar{x}$ bằng cách viết $x = a + bi$ ($a, b \\in \\mathbb{R}$) và nêu ý nghĩa hình học."
    ],
    "hints": [
      "Tận dụng tính đóng của $\\mathbb{R}$ dưới phép cộng và lấy số đối để kiểm tra nhanh 3 tiên đề.",
      "Với $x = a + bi$ và $y = c + di$, điều kiện $x - y \\in \\mathbb{R}$ tương đương với $b - d = 0$, tức $d = b$ (cùng phần ảo)."
    ],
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
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 1)",
    "title": "Khảo sát phép toán $a * b = |a|b$ trên $\\mathbb{R}^*$: Bẫy hệ tiên đề Nhóm",
    "statement": "Trên $\\mathbb{R}^* = \\mathbb{R} \\setminus \\{0\\}$, xét phép toán hai ngôi $a * b = |a|b$. Chứng minh rằng: (a) Phép toán $*$ có tính kết hợp; (b) Tồn tại $e \\in \\mathbb{R}^*$ sao cho $e * a = a, \\forall a \\in \\mathbb{R}^*$ và với mỗi $a \\in \\mathbb{R}^*$ tồn tại $a' \\in \\mathbb{R}^*$ để $a * a' = e$; (c) $(\\mathbb{R}^*, *)$ có phải là một nhóm không? Tại sao?",
    "algoChecklist": [
      "Kiểm tra tính đóng: $a, b \\neq 0 \\Rightarrow |a|b \\neq 0$.",
      "Kiểm tra tính kết hợp: so sánh $(a*b)*c$ với $a*(b*c)$ nhờ $|\\,|a|b\\,| = |a||b|$.",
      "Chỉ ra tường minh $e$ (đơn vị trái) và $a'$ theo $a$ (nghịch đảo phải).",
      "Bác bỏ tính nhóm bằng cách kiểm tra đơn vị phải hoặc tính duy nhất của đơn vị trái."
    ],
    "hints": [
      "Với $e * a = |e|a = a$, có tới hai số thỏa mãn là $e = 1$ và $e = -1$! Chọn $e = 1$, giải $a * a' = |a|a' = 1 \\Rightarrow a' = \\frac{1}{|a|} \\in \\mathbb{R}^*$.",
      "Trong một nhóm, phần tử đơn vị phải là hai phía và duy nhất; thử tính $(-1) * 1$ hoặc nhận xét cả $1$ và $-1$ đều là đơn vị trái."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Tính kết hợp",
        "content": "Với mọi $a, b, c \\in \\mathbb{R}^*$: $(a * b) * c = (|a|b) * c = ||a|b|\\cdot c = |a||b|c$. Mặt khác $a * (b * c) = a * (|b|c) = |a|(|b|c) = |a||b|c$. Vậy $(a * b) * c = a * (b * c)$."
      },
      {
        "label": "Ý (b): Đơn vị trái và nghịch đảo phải",
        "content": "Chọn $e = 1 \\in \\mathbb{R}^*$. Với mọi $a \\in \\mathbb{R}^*$, $1 * a = |1|a = a$. Với mỗi $a \\in \\mathbb{R}^*$, chọn $a' = \\frac{1}{|a|} \\in \\mathbb{R}^*$, ta có $a * a' = |a|\\cdot\\frac{1}{|a|} = 1 = e$."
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
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 1)",
    "title": "Nhóm $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$, hợp $H = \\bigcup H_n$ và $\\mathbb{C}^*/H_n \\cong S^1$",
    "statement": "Với mỗi số nguyên dương $n$, đặt $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\in \\mathbb{R}^+\\}$ (tập các số phức khác $0$ có lũy thừa bậc $n$ là số thực dương). Chứng minh rằng: (a) $H_n$ cùng với phép nhân số phức là một nhóm; (b) $H = \\bigcup_{n \\ge 1} H_n$ là nhóm con của $\\mathbb{C}^*$; (c) $\\mathbb{C}^*/H_n \\cong S^1$, trong đó $S^1 = \\{w \\in \\mathbb{C}^* \\mid |w| = 1\\}$.",
    "algoChecklist": [
      "Dùng tiêu chuẩn nhóm con một bước $zw^{-1} \\in H_n$ (kiểm tra $1 \\in H_n$ trước).",
      "Với hợp $H = \\bigcup_{n\\ge 1} H_n$: lấy $z \\in H_m, w \\in H_k$, nâng lên lũy thừa $mk$ để chứng minh $zw^{-1} \\in H_{mk} \\subseteq H$.",
      "Dựng đồng cấu $\\varphi: \\mathbb{C}^* \\to S^1, z \\mapsto \\frac{z^n}{|z|^n}$ (hoặc $\\left(\\frac{z}{|z|}\\right)^n$).",
      "Chứng minh $\\varphi$ đồng cấu, toàn ánh lên $S^1$, và $\\operatorname{Ker}\\varphi = H_n$ rồi áp dụng Định lí đẳng cấu thứ nhất."
    ],
    "hints": [
      "Ở ý (b), hợp của các nhóm con nói chung không là nhóm con, nhưng ở đây $H_m \\subseteq H_{mk}$ và $H_k \\subseteq H_{mk}$ nên họ $\\{H_n\\}$ có tính định hướng!",
      "Ở ý (c), một số phức $u \\neq 0$ thuộc $\\mathbb{R}^+$ khi và chỉ khi $\\frac{u}{|u|} = 1$. Áp dụng cho $u = z^n$, hãy xét ánh xạ $\\varphi(z) = \\frac{z^n}{|z|^n}$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $H_n \\le \\mathbb{C}^*$",
        "content": "Vì $1^n = 1 \\in \\mathbb{R}^+$ nên $1 \\in H_n \\Rightarrow H_n \\neq \\varnothing$. Với mọi $z, w \\in H_n$, ta có $z^n > 0$ và $w^n > 0$, suy ra $(zw^{-1})^n = \\frac{z^n}{w^n} \\in \\mathbb{R}^+$, tức $zw^{-1} \\in H_n$. Vậy $H_n$ là nhóm con của $\\mathbb{C}^*$, do đó là một nhóm với phép nhân số phức."
      },
      {
        "label": "Ý (b): $H = \\bigcup_{n\\ge 1} H_n \\le \\mathbb{C}^*$",
        "content": "Do $1 \\in H_1 \\subseteq H$ nên $H \\neq \\varnothing$. Lấy bất kì $z, w \\in H$; khi đó tồn tại $m, k \\in \\mathbb{Z}^+$ sao cho $z \\in H_m$ ($z^m > 0$) và $w \\in H_k$ ($w^k > 0$). Xét lũy thừa bậc $mk$: $(zw^{-1})^{mk} = \\frac{(z^m)^k}{(w^k)^m} \\in \\mathbb{R}^+$. Vậy $zw^{-1} \\in H_{mk} \\subseteq H$. Suy ra $H \\le \\mathbb{C}^*$."
      },
      {
        "label": "Ý (c): Đẳng cấu $\\mathbb{C}^*/H_n \\cong S^1$",
        "content": "Xét ánh xạ $\\varphi: \\mathbb{C}^* \\to S^1$ xác định bởi $\\varphi(z) = \\frac{z^n}{|z|^n}$. Ta có $|\\varphi(z)| = \\frac{|z^n|}{|z|^n} = 1$ nên $\\varphi$ đi vào $S^1$. Đồng cấu: $\\varphi(zw) = \\frac{(zw)^n}{|zw|^n} = \\frac{z^n}{|z|^n}\\cdot\\frac{w^n}{|w|^n} = \\varphi(z)\\varphi(w)$. Toàn ánh: với mọi $w = e^{i\\theta} \\in S^1$, chọn $z = e^{i\\theta/n} \\in \\mathbb{C}^*$ thì $|z|=1$ và $\\varphi(z) = e^{i\\theta} = w$. Hạt nhân: $z \\in \\operatorname{Ker}\\varphi \\Leftrightarrow \\frac{z^n}{|z|^n} = 1 \\Leftrightarrow z^n = |z|^n \\in \\mathbb{R}^+ \\Leftrightarrow z \\in H_n$. Theo Định lí đẳng cấu thứ nhất, $\\mathbb{C}^*/H_n \\cong S^1$."
      }
    ],
    "commonMistakes": "Ở ý (c), nhiều bạn đặt $\\varphi(z) = z/|z|$ thì $\\operatorname{Ker}\\varphi = \\mathbb{R}^+ = H_1$ chứ KHÔNG phải $H_n$! Phải nâng lên lũy thừa $n$ mới có $\\operatorname{Ker}\\varphi = H_n$.",
    "rubric": [
      "Chứng minh đúng $H_n \\le \\mathbb{C}^*$ (0,75đ).",
      "Dùng lũy thừa $mk$ chứng minh $H = \\bigcup H_n \\le \\mathbb{C}^*$ (1,0đ).",
      "Xây dựng đúng toàn cấu $\\varphi(z) = z^n/|z|^n$, tính $\\operatorname{Ker}\\varphi = H_n$ và áp dụng Định lí đẳng cấu thứ nhất (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-04",
    "chapter": 2,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 1)",
    "title": "Nhóm ma trận suy biến $G = \\{\\binom{a\\;a}{a\\;a}\\}$ và Đẳng cấu $G \\cong \\mathbb{R}^*$",
    "statement": "Đặt $G = \\left\\{\\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$. (a) Chứng minh $G$ là một nhóm với phép nhân ma trận; (b) $G$ có phải là một nhóm con của $GL_2(\\mathbb{R})$ không? Giải thích; (c) Chứng minh ánh xạ $\\varphi: G \\to \\mathbb{R}^*, \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mapsto 2a$ là một đẳng cấu nhóm.",
    "algoChecklist": [
      "Kiểm tra phép nhân đóng trong $G$: $M(a)M(b) = M(2ab)$ với $2ab \\neq 0$.",
      "Nêu tính kết hợp (thừa hưởng từ phép nhân ma trận), tìm tường minh đơn vị $E = M(1/2)$ và nghịch đảo $M(a)^{-1} = M(1/(4a))$.",
      "Tính $\\det M(a) = 0$ để giải thích $G \\not\\subseteq GL_2(\\mathbb{R})$.",
      "Kiểm tra $\\varphi$ là đồng cấu, đơn ánh và toàn ánh (chú ý hệ số $2$ trong $\\varphi(M(a)) = 2a$)."
    ],
    "hints": [
      "Ký hiệu $M(a) = \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix}$. Tính $M(a)M(b) = \\begin{pmatrix} 2ab & 2ab \\\\ 2ab & 2ab \\end{pmatrix} = M(2ab)$.",
      "Giải $M(2ae) = M(a)$ để tìm đơn vị $e = \\frac{1}{2}$ (KHÔNG phải $I_2$!), và giải $2aa' = \\frac{1}{2}$ để tìm nghịch đảo $a' = \\frac{1}{4a}$."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $G$ là một nhóm với phép nhân ma trận",
        "content": "Ký hiệu $M(a) = \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix}$. Với $a, b \\in \\mathbb{R}^*$, $M(a)M(b) = M(2ab) \\in G$ (vì $2ab \\neq 0$), nên phép nhân đóng trên $G$ và có tính kết hợp (kế thừa từ $M_2(\\mathbb{R})$). Phần tử đơn vị của $G$ là $E = M(\\frac{1}{2}) = \\begin{pmatrix} 1/2 & 1/2 \\\\ 1/2 & 1/2 \\end{pmatrix}$ vì $M(a)M(\\frac{1}{2}) = M(\\frac{1}{2})M(a) = M(a)$. Với mỗi $M(a) \\in G$, phần tử nghịch đảo là $M(\\frac{1}{4a}) \\in G$ vì $M(a)M(\\frac{1}{4a}) = M(\\frac{1}{2}) = E$. Vậy $G$ là nhóm (thậm chí nhóm Abel)."
      },
      {
        "label": "Ý (b): $G$ KHÔNG là nhóm con của $GL_2(\\mathbb{R})$",
        "content": "Với mọi $M(a) \\in G$, ta có $\\det M(a) = a^2 - a^2 = 0$, nên $M(a) \\notin GL_2(\\mathbb{R})$. Vì $G$ thậm chí không là tập con của $GL_2(\\mathbb{R})$, $G$ không thể là nhóm con của $GL_2(\\mathbb{R})$."
      },
      {
        "label": "Ý (c): $\\varphi: G \\to \\mathbb{R}^*$ là đẳng cấu nhóm",
        "content": "Đồng cấu: $\\varphi(M(a)M(b)) = \\varphi(M(2ab)) = 2(2ab) = (2a)(2b) = \\varphi(M(a))\\varphi(M(b))$. Đơn ánh: $\\varphi(M(a)) = \\varphi(M(b)) \\Rightarrow 2a = 2b \\Rightarrow a = b \\Rightarrow M(a) = M(b)$. Toàn ánh: với mọi $y \\in \\mathbb{R}^*$, chọn $a = \\frac{y}{2} \\in \\mathbb{R}^*$ thì $\\varphi(M(y/2)) = y$. Vậy $\\varphi$ là đẳng cấu nhóm."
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
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K74K (Bài 1)",
    "title": "Nhóm ma trận tam giác trên $G$, $H \\trianglelefteq G$ và $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$",
    "statement": "Xét tập $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{R}, ac \\neq 0\\right\\}$ và tập con $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ là một nhóm với phép nhân ma trận; (b) $H$ là nhóm con chuẩn tắc của $G$; (c) $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$.",
    "algoChecklist": [
      "Chứng minh $G \\le GL_2(\\mathbb{R})$ (hoặc kiểm tra trực tiếp đóng, $I_2 \\in G$, nghịch đảo thuộc $G$).",
      "Xây dựng đồng cấu $\\varphi: G \\to \\mathbb{R}^* \\times \\mathbb{R}^*$ gửi $\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mapsto (a, c)$.",
      "Chứng minh $\\varphi$ là toàn cấu nhóm và $\\operatorname{Ker}\\varphi = H$.",
      "Suy ra đồng thời $H = \\operatorname{Ker}\\varphi \\trianglelefteq G$ và $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$ theo Định lí đẳng cấu thứ nhất."
    ],
    "hints": [
      "Tích hai ma trận tam giác trên: $\\begin{pmatrix} a_1 & b_1 \\\\ 0 & c_1 \\end{pmatrix}\\begin{pmatrix} a_2 & b_2 \\\\ 0 & c_2 \\end{pmatrix} = \\begin{pmatrix} a_1 a_2 & a_1 b_2 + b_1 c_2 \\\\ 0 & c_1 c_2 \\end{pmatrix}$ cho thấy đường chéo chính nhân độc lập với nhau!",
      "Ánh xạ $\\varphi\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} = (a, c)$ giải quyết gọn cả ý (b) lẫn ý (c) cùng lúc!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $G \\le GL_2(\\mathbb{R})$",
        "content": "Mọi $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\in G$ có $\\det X = ac \\neq 0$ nên $G \\subseteq GL_2(\\mathbb{R})$. Ta có $I_2 \\in G \\Rightarrow G \\neq \\varnothing$. Với $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix}, Y = \\begin{pmatrix} a' & b' \\\\ 0 & c' \\end{pmatrix} \\in G$, ta có $Y^{-1} = \\begin{pmatrix} 1/a' & -b'/(a'c') \\\\ 0 & 1/c' \\end{pmatrix} \\in G$ và $XY^{-1} = \\begin{pmatrix} a/a' & (bc'-ab')/(a'c') \\\\ 0 & c/c' \\end{pmatrix} \\in G$ (vì $\\frac{ac}{a'c'} \\neq 0$). Vậy $G$ là nhóm."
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
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 2a, c, d)",
    "title": "Nhóm $\\Omega$, nhóm con cyclic $\\Omega_n$ và giao $\\Omega_1 \\cap \\dots \\cap \\Omega_{2025}$",
    "statement": "Cho $\\Omega = \\{\\cos\\varphi + i\\sin\\varphi \\mid \\varphi \\in \\mathbb{R}\\}$ và với mỗi $n \\in \\mathbb{Z}^+$, đặt $\\Omega_n = \\left\\{\\cos\\frac{k\\pi}{n} + i\\sin\\frac{k\\pi}{n} \\mid k \\in \\mathbb{Z}\\right\\}$. Chứng minh rằng: (a) $\\Omega$ là một nhóm với phép nhân số phức; (b) $\\Omega_n$ là một nhóm con cyclic của $\\Omega$; (c) Tập $\\Omega_1 \\cap \\Omega_2 \\cap \\dots \\cap \\Omega_{2025}$ là một nhóm cyclic với phép nhân số phức.",
    "algoChecklist": [
      "Chứng minh $\\Omega \\le \\mathbb{C}^*$ bằng tiêu chuẩn $zw^{-1} \\in \\Omega$ (dùng công thức nhân lượng giác hoặc $|z|=1$).",
      "Chứng minh $\\Omega_n = \\langle \\zeta_n \\rangle$ với $\\zeta_n = \\cos\\frac{\\pi}{n} + i\\sin\\frac{\\pi}{n}$ (cấp $2n$).",
      "Dùng định lí: giao của một họ nhóm con là một nhóm con, và mọi nhóm con của nhóm cyclic đều cyclic.",
      "Có thể tính tường minh giao này bằng $\\Omega_1 = \\{1, -1\\}$ (cấp 2)!"
    ],
    "hints": [
      "Chú ý cẩn thận ký hiệu của đề K74 CLC: $\\Omega_n$ có góc $\\frac{k\\pi}{n}$ (KHÔNG phải $\\frac{2k\\pi}{n}$!), nên $\\Omega_n$ có $2n$ phần tử, sinh bởi $\\zeta_n = \\cos\\frac{\\pi}{n} + i\\sin\\frac{\\pi}{n}$.",
      "Ở ý (c), nhận xét ngay $\\Omega_1 = \\{\\cos(k\\pi) + i\\sin(k\\pi) \\mid k \\in \\mathbb{Z}\\} = \\{1, -1\\}$ nằm trong MỌI $\\Omega_n$ (vì $\\frac{n\\pi}{n} = \\pi$)! Hoặc nhanh hơn nữa: giao là nhóm con của nhóm cyclic $\\Omega_1$ nên chắc chắn cyclic!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $\\Omega \\le \\mathbb{C}^*$",
        "content": "Ta có $1 = \\cos 0 + i\\sin 0 \\in \\Omega \\Rightarrow \\Omega \\neq \\varnothing$. Với mọi $z_1 = \\cos\\varphi_1 + i\\sin\\varphi_1$ và $z_2 = \\cos\\varphi_2 + i\\sin\\varphi_2$ thuộc $\\Omega$: $z_1 z_2^{-1} = \\cos(\\varphi_1 - \\varphi_2) + i\\sin(\\varphi_1 - \\varphi_2) \\in \\Omega$. Vậy $\\Omega$ là nhóm con của $\\mathbb{C}^*$, do đó là một nhóm."
      },
      {
        "label": "Ý (b): $\\Omega_n$ là nhóm con cyclic của $\\Omega$",
        "content": "Đặt $\\zeta_n = \\cos\\frac{\\pi}{n} + i\\sin\\frac{\\pi}{n} \\in \\Omega$. Theo công thức Moivre, với mọi $k \\in \\mathbb{Z}$: $\\zeta_n^k = \\cos\\frac{k\\pi}{n} + i\\sin\\frac{k\\pi}{n}$. Suy ra $\\Omega_n = \\{\\zeta_n^k \\mid k \\in \\mathbb{Z}\\} = \\langle \\zeta_n \\rangle$, chính là nhóm con cyclic sinh bởi $\\zeta_n$ trong $\\Omega$ (có cấp $2n$)."
      },
      {
        "label": "Ý (c): $\\Omega_1 \\cap \\Omega_2 \\cap \\dots \\cap \\Omega_{2025}$ là nhóm cyclic",
        "content": "Vì mỗi $\\Omega_j$ ($1 \\le j \\le 2025$) là nhóm con của $\\Omega$, nên giao $K = \\bigcap_{j=1}^{2025} \\Omega_j$ là một nhóm con của $\\Omega$, và do $K \\subseteq \\Omega_1$, $K$ là nhóm con của nhóm cyclic $\\Omega_1$. Mọi nhóm con của nhóm cyclic đều là nhóm cyclic, nên $K$ là nhóm cyclic. (Hơn nữa, $\\Omega_1 = \\{1, -1\\} \\subseteq \\Omega_j$ với mọi $j$ vì $-1 = \\cos\\frac{j\\pi}{j} + i\\sin\\frac{j\\pi}{j} \\in \\Omega_j$, nên thực tế $K = \\Omega_1 = \\{1, -1\\} = \\langle -1 \\rangle$)."
      }
    ],
    "commonMistakes": "Đọc lướt đề K74 CLC và tưởng $\\Omega_n$ là $\\{e^{2ik\\pi/n}\\}$, dẫn đến tính sai $\\Omega_1 = \\{1\\}$ thay vì $\\{1, -1\\}$ và cấp $\\Omega_n$ là $n$ thay vì $2n$!",
    "rubric": [
      "Chứng minh $\\Omega \\le \\mathbb{C}^*$ (0,75đ).",
      "Chỉ ra phần tử sinh $\\zeta_n = \\cos\\frac{\\pi}{n} + i\\sin\\frac{\\pi}{n}$ và chứng minh $\\Omega_n = \\langle \\zeta_n \\rangle$ (1,0đ).",
      "Chứng minh giao là nhóm con của nhóm cyclic $\\Omega_1$ (hoặc chỉ ra giao bằng $\\{1, -1\\}$) (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-07",
    "chapter": 3,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 2)",
    "title": "Vành ma trận tam giác trên $A$, ideal hai phía $I$, đồng cấu $f: A \\to \\mathbb{Q}$ và tính cực đại",
    "statement": "Xét tập $A = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{Q}\\right\\}$ và $I = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\mid a, b \\in \\mathbb{Q}\\right\\}$. Chứng minh rằng: (a) $A$ là một vành (vành con của $M_2(\\mathbb{Q})$); (b) $I$ là ideal hai phía của $A$; (c) Ánh xạ $f: A \\to \\mathbb{Q}, \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mapsto c$ là đồng cấu vành; (d) Nếu $J$ là ideal của $A$ thỏa $I \\subsetneq J$ thì $J = A$.",
    "algoChecklist": [
      "Chứng minh $A$ là vành con của $M_2(\\mathbb{Q})$: $A \\neq \\varnothing$, đóng với phép trừ và phép nhân.",
      "Chứng minh $I$ là ideal HAI PHÍA: đóng phép trừ, kiểm tra cả $AX \\in I$ (hấp thụ trái) và $XA \\in I$ (hấp thụ phải).",
      "Kiểm tra $f$ bảo toàn cộng và nhân (lưu ý $I = \\operatorname{Ker} f$!).",
      "Ý (d): Lấy $X \\in J \\setminus I$ có $c \\neq 0$, nhân với $c^{-1}$ và trừ phần tử thuộc $I$ để suy ra $I_2 \\in J \\Rightarrow J = A$."
    ],
    "hints": [
      "Vành $A$ KHÔNG giao hoán, nên ở ý (b) nhớ kiểm tra cả tích bên trái lẫn tích bên phải — hoặc dùng ngay ý (c): $I = \\operatorname{Ker} f$ tự động là ideal hai phía!",
      "Ở ý (d), lấy $X = \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\in J \\setminus I$, khi đó $c \\neq 0$. Ta có $\\begin{pmatrix} 0 & 0 \\\\ 0 & c \\end{pmatrix} = X - \\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\in J$, rồi nhân với $\\begin{pmatrix} 0 & 0 \\\\ 0 & 1/c \\end{pmatrix} \\in A$ và cộng $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\in I \\subset J$ để được $I_2 \\in J$!"
    ],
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
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 3a,b) & K73K (Bài 2c)",
    "title": "Đẳng cấu vành $\\mathbb{Z}[i\\sqrt{3}] \\cong \\mathbb{Z}[x]/(x^2+3)$ và $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$",
    "statement": "Sử dụng Định lí đẳng cấu thứ nhất cho vành, chứng minh hai đẳng cấu vành sau: (a) $\\mathbb{Z}[x]/(x^2 + 3) \\cong \\mathbb{Z}[i\\sqrt{3}]$; (b) $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$.",
    "algoChecklist": [
      "Ý (a): Dựng đồng cấu thế giá trị $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}[i\\sqrt{3}], f(x) \\mapsto f(i\\sqrt{3})$.",
      "Chứng minh $\\varphi$ toàn ánh; dùng phép chia có dư cho đa thức monic $x^2+3$ để chứng minh $\\operatorname{Ker}\\varphi = (x^2+3)$.",
      "Ý (b): Dựng đồng cấu $\\psi: \\mathbb{Z} \\to \\mathbb{Z}_3 \\times \\mathbb{Z}_5, n \\mapsto (n \\bmod 3, n \\bmod 5)$.",
      "Tính $\\operatorname{Ker}\\psi = 15\\mathbb{Z}$ và chứng minh $\\psi$ toàn ánh (đếm lực lượng hoặc Định lí số dư Trung Hoa)."
    ],
    "hints": [
      "Ở ý (a), khi chia $f(x) \\in \\mathbb{Z}[x]$ cho đa thức monic $x^2 + 3$, thương và dư $r(x) = a + bx$ vẫn có hệ số nguyên! Từ $f(i\\sqrt{3}) = a + bi\\sqrt{3} = 0$ suy ra $a = b = 0$.",
      "Ở ý (b), thay vì định nghĩa từ $\\mathbb{Z}_{15}$ (phải kiểm tra xác định tốt), hãy định nghĩa $\\psi$ từ $\\mathbb{Z}$ rồi lấy thương $\\mathbb{Z}/\\operatorname{Ker}\\psi = \\mathbb{Z}/15\\mathbb{Z} = \\mathbb{Z}_{15}$!"
    ],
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
    ]
  },
  {
    "id": "ex-algo-09",
    "chapter": 3,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K73 CLC (Câu 4) & K74A Ca 1 (Câu 4)",
    "title": "Chứng minh $I = (x, y)$ cực đại trong $\\mathbb{R}[x, y]$ và $K = (x, 2)$ cực đại trong $\\mathbb{Z}[x]$",
    "statement": "(a) Trong vành đa thức hai biến $\\mathbb{R}[x, y]$, chứng minh $I = \\{xf + yg \\mid f, g \\in \\mathbb{R}[x, y]\\}$ là ideal cực đại. (b) Trong vành $\\mathbb{Z}[x]$, chứng minh $K = \\{xf(x) + 2k \\mid f(x) \\in \\mathbb{Z}[x], k \\in \\mathbb{Z}\\}$ là ideal cực đại.",
    "algoChecklist": [
      "Ý (a): Dựng toàn cấu vành $\\varphi: \\mathbb{R}[x, y] \\to \\mathbb{R}, P(x, y) \\mapsto P(0, 0)$.",
      "Chứng minh $\\operatorname{Ker}\\varphi = I$ (mọi đa thức $P(x, y)$ có $P(0, 0) = 0$ đều nhóm được thành $xf + yg$).",
      "Áp dụng Định lí đẳng cấu thứ nhất: $\\mathbb{R}[x, y]/I \\cong \\mathbb{R}$ là trường $\\Rightarrow I$ cực đại.",
      "Ý (b): Lặp lại quy trình với $\\psi: \\mathbb{Z}[x] \\to \\mathbb{Z}_2, f(x) \\mapsto \\overline{f(0)}$ có $\\operatorname{Ker}\\psi = K$ và thương $\\mathbb{Z}_2$ là trường."
    ],
    "hints": [
      "Mọi đa thức $P(x, y) \\in \\mathbb{R}[x, y]$ đều viết được dưới dạng $P(x, y) = c + x f(x, y) + y g(y)$ với $c = P(0, 0) \\in \\mathbb{R}$.",
      "Tương tự, với $h(x) = a_n x^n + \\dots + a_1 x + a_0 \\in \\mathbb{Z}[x]$, $h(x) \\in K \\Leftrightarrow a_0 = h(0)$ chẵn."
    ],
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
    "category": "algo_proof",
    "difficulty": "standard",
    "source": "K73K (Bài 3) & K74A+E Ca 2 (Câu 3b)",
    "title": "Chứng minh $\\mathbb{Z}[i]$ và $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid (suy ra PID) bằng chuẩn $N(\\alpha)$",
    "statement": "Sử dụng hàm chuẩn $N$, chứng minh rằng hai miền nguyên sau là vành Euclid (từ đó suy ra chúng là vành chính): (a) Vành số nguyên Gauss $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$; (b) Vành $\\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$.",
    "algoChecklist": [
      "Định nghĩa hàm chuẩn $N: A \\setminus \\{0\\} \\to \\mathbb{N}$ ($N(a+bi)=a^2+b^2$ và $N(a+b\\sqrt{2})=|a^2-2b^2|$) và kiểm tra tính nhân tính $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$.",
      "Lấy $\\alpha, \\beta \\in A, \\beta \\neq 0$, viết thương $\\frac{\\alpha}{\\beta} = u + v\\theta$ với $u, v \\in \\mathbb{Q}$ ($\\theta = i$ hoặc $\\sqrt{2}$).",
      "Chọn số nguyên gần nhất $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|u - q_1| \\le \\frac{1}{2}$ và $|v - q_2| \\le \\frac{1}{2}$, đặt $q = q_1 + q_2\\theta \\in A$, $r = \\alpha - \\beta q$.",
      "Đánh giá $N(\\frac{\\alpha}{\\beta} - q) < 1$ ($\\le \\frac{1}{2}$ cho cả hai vành!) suy ra $N(r) < N(\\beta)$."
    ],
    "hints": [
      "Với $\\mathbb{Z}[\\sqrt{2}]$, cẩn thận dấu trừ trong $|(u-q_1)^2 - 2(v-q_2)^2|$: vì $0 \\le \\varepsilon_1^2 \\le \\frac{1}{4}$ và $0 \\le 2\\varepsilon_2^2 \\le \\frac{1}{2}$, hiệu của hai số nằm trong $[0, \\frac{1}{2}]$ luôn có trị tuyệt đối $\\le \\frac{1}{2} < 1$!",
      "Đừng quên chứng minh $\\mathbb{Z}[\\sqrt{2}]$ là miền nguyên trước (vành con có đơn vị của trường $\\mathbb{R}$)."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $\\mathbb{Z}[i]$ là vành Euclid",
        "content": "$\\mathbb{Z}[i]$ là vành con có đơn vị của trường $\\mathbb{C}$ nên là miền nguyên. Xét hàm $N(a+bi) = a^2 + b^2 \\in \\mathbb{N}$ (nhân tính: $N(\\alpha\\beta) = |\\alpha\\beta|^2 = N(\\alpha)N(\\beta)$). Lấy $\\alpha, \\beta \\in \\mathbb{Z}[i], \\beta \\neq 0$. Trong $\\mathbb{C}$, viết $\\frac{\\alpha}{\\beta} = \\frac{\\alpha\\bar{\\beta}}{N(\\beta)} = u + vi$ với $u, v \\in \\mathbb{Q}$. Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|u - q_1| \\le \\frac{1}{2}$ và $|v - q_2| \\le \\frac{1}{2}$. Đặt $q = q_1 + q_2 i \\in \\mathbb{Z}[i]$ và $r = \\alpha - \\beta q \\in \\mathbb{Z}[i]$. Nếu $r \\neq 0$ thì $N(r) = N(\\beta)N\\left(\\frac{\\alpha}{\\beta} - q\\right) = N(\\beta)\\left((u-q_1)^2 + (v-q_2)^2\\right) \\le N(\\beta)\\left(\\frac{1}{4} + \\frac{1}{4}\\right) = \\frac{1}{2}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[i]$ là vành Euclid (nên là PID)."
      },
      {
        "label": "Ý (b): $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid",
        "content": "$\\mathbb{Z}[\\sqrt{2}]$ là vành con có đơn vị của $\\mathbb{R}$ nên là miền nguyên. Xét $N(a+b\\sqrt{2}) = |a^2 - 2b^2| \\in \\mathbb{N}$ (dễ kiểm tra $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$). Với $\\alpha, \\beta \\in \\mathbb{Z}[\\sqrt{2}], \\beta \\neq 0$, nhân liên hợp ta viết $\\frac{\\alpha}{\\beta} = u + v\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $q_1, q_2 \\in \\mathbb{Z}$ thỏa $\\varepsilon_1 = u - q_1, \\varepsilon_2 = v - q_2$ có $|\\varepsilon_1|, |\\varepsilon_2| \\le \\frac{1}{2}$. Đặt $q = q_1 + q_2\\sqrt{2}$ và $r = \\alpha - \\beta q$. Vì $0 \\le \\varepsilon_1^2 \\le \\frac{1}{4}$ và $0 \\le 2\\varepsilon_2^2 \\le \\frac{1}{2}$, suy ra $-\\frac{1}{2} \\le \\varepsilon_1^2 - 2\\varepsilon_2^2 \\le \\frac{1}{4}$, nên $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\frac{1}{2}$. Do đó nếu $r \\neq 0$ thì $N(r) = N(\\beta)|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\frac{1}{2}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid (nên là PID)."
      }
    ],
    "commonMistakes": "Dùng bất đẳng thức tam giác thô $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\varepsilon_1^2 + 2\\varepsilon_2^2 \\le \\frac{3}{4}$ thì vẫn đúng cho $\\sqrt{2}$, nhưng với $\\sqrt{3}$ bất đẳng thức tam giác cho $\\frac{1}{4} + \\frac{3}{4} = 1$ (không chặt!). Hãy tập thói quen kẹp hai phía $-\\frac{d}{4} \\le \\varepsilon_1^2 - d\\varepsilon_2^2 \\le \\frac{1}{4}$!",
    "rubric": [
      "Nêu rõ miền nguyên và tính nhân tính của chuẩn $N$ (0,5đ).",
      "Trình bày đúng quy trình làm tròn và đánh giá $N(r) < N(\\beta)$ cho $\\mathbb{Z}[i]$ (1,25đ).",
      "Trình bày đúng quy trình làm tròn và đánh giá $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\frac{1}{2} < 1$ cho $\\mathbb{Z}[\\sqrt{2}]$ (1,25đ)."
    ]
  },
  {
    "id": "ex-algo-11",
    "chapter": 5,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K74K (Bài 3)",
    "title": "Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid và chỉ có hữu hạn ideal chứa $J \\neq (0)$",
    "statement": "Xét miền nguyên $A = \\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $A$ là một vành Euclid; (b) Cho $J$ là một ideal khác $0$ của $A$. Chứng minh rằng chỉ có hữu hạn ideal của $A$ chứa $J$.",
    "algoChecklist": [
      "Ý (a): Dùng chuẩn $N(a + bi\\sqrt{2}) = a^2 + 2b^2$, làm tròn $u, v$ về số nguyên gần nhất và đánh giá $\\varepsilon_1^2 + 2\\varepsilon_2^2 \\le \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4} < 1$.",
      "Ý (b): Từ $A$ là ED suy ra $A$ là PID và UFD, nên $J = (\\alpha)$ với $\\alpha \\neq 0$ và mọi ideal $I \\supseteq J$ có dạng $I = (\\beta)$ với $\\beta \\mid \\alpha$.",
      "Từ $\\beta \\mid \\alpha$ suy ra $N(\\beta) \\mid N(\\alpha)$ (hoặc dùng sự phân tích duy nhất của $\\alpha$ trong UFD).",
      "Kết luận chỉ có hữu hạn ước $\\beta$ sai khác liên kết (vì $N(\\beta) \\le N(\\alpha)$ chỉ có hữu hạn nghiệm nguyên $(a,b)$), do đó chỉ có hữu hạn ideal $I$."
    ],
    "hints": [
      "Ở ý (b), trong PID: $(\\alpha) \\subseteq (\\beta) \\Leftrightarrow \\beta \\mid \\alpha$. Hơn nữa hai phần tử liên kết sinh ra CÙNG một ideal chính!",
      "Có hai cách đẹp: (Cách 1) Vì $A$ là UFD, $\\alpha$ có hữu hạn nhân tử bất khả quy nên chỉ có hữu hạn ước sai khác liên kết; (Cách 2) $N(\\beta) \\mid N(\\alpha) \\Rightarrow a^2 + 2b^2 \\le N(\\alpha)$ chỉ có hữu hạn cặp nguyên $(a, b)$!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid",
        "content": "Xét chuẩn $N(a+bi\\sqrt{2}) = a^2 + 2b^2 \\in \\mathbb{N}$ (nhân tính vì $N(\\alpha) = |\\alpha|^2$). Với $\\alpha, \\beta \\in A, \\beta \\neq 0$, viết $\\frac{\\alpha}{\\beta} = u + vi\\sqrt{2}$ ($u, v \\in \\mathbb{Q}$). Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|u - q_1| \\le \\frac{1}{2}, |v - q_2| \\le \\frac{1}{2}$. Đặt $q = q_1 + q_2 i\\sqrt{2} \\in A, r = \\alpha - \\beta q$. Nếu $r \\neq 0$ thì $N(r) = N(\\beta)\\left((u-q_1)^2 + 2(v-q_2)^2\\right) \\le N(\\beta)\\left(\\frac{1}{4} + \\frac{2}{4}\\right) = \\frac{3}{4}N(\\beta) < N(\\beta)$. Vậy $A$ là vành Euclid."
      },
      {
        "label": "Ý (b): Chỉ có hữu hạn ideal chứa $J \\neq (0)$",
        "content": "Vì $A$ là vành Euclid nên $A$ là vành chính (PID). Do $J \\neq (0)$, tồn tại $0 \\neq \\alpha \\in A$ sao cho $J = (\\alpha)$. Nếu $I$ là một ideal của $A$ thỏa $J \\subseteq I$ thì $I = (\\beta)$ với $\\beta \\in A$ nào đó, và $(\\alpha) \\subseteq (\\beta) \\Leftrightarrow \\beta \\mid \\alpha$. Lấy chuẩn, ta có $N(\\beta) \\mid N(\\alpha)$, suy ra $1 \\le N(\\beta) \\le N(\\alpha)$. Viết $\\beta = a + bi\\sqrt{2}$, bất đẳng thức $a^2 + 2b^2 \\le N(\\alpha)$ chỉ có hữu hạn cặp số nguyên $(a, b)$ thỏa mãn. Do đó chỉ có hữu hạn phần tử $\\beta$ có thể là ước của $\\alpha$, kéo theo chỉ có hữu hạn ideal $I = (\\beta)$ chứa $J$."
      }
    ],
    "commonMistakes": "Quên bước $A$ là ED $\\Rightarrow A$ là PID để viết $J = (\\alpha)$ và $I = (\\beta)$.",
    "rubric": [
      "Chứng minh đúng $A$ là vành Euclid với chặn $\\frac{3}{4} < 1$ (1,5đ).",
      "Suy ra PID, liên hệ $J \\subseteq I \\Leftrightarrow \\beta \\mid \\alpha$, và chứng minh chỉ có hữu hạn ideal $I$ (1,5đ)."
    ]
  },
  {
    "id": "ex-algo-12",
    "chapter": 5,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K74 CLC (Câu 3a)",
    "title": "Chứng minh $\\mathbb{Z}[\\sqrt{3}]$ là vành chính (qua vành Euclid với chuẩn $|a^2 - 3b^2|$)",
    "statement": "Chứng minh rằng vành $\\mathbb{Z}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$ với phép cộng và phép nhân thông thường của các số thực là một vành chính (PID).",
    "algoChecklist": [
      "Khẳng định $\\mathbb{Z}[\\sqrt{3}]$ là vành con có đơn vị của $\\mathbb{R}$ nên là miền nguyên.",
      "Định nghĩa chuẩn $N(a + b\\sqrt{3}) = |a^2 - 3b^2| \\in \\mathbb{N}$ và kiểm tra tính nhân tính.",
      "Lấy $\\alpha, \\beta \\neq 0$, viết $\\frac{\\alpha}{\\beta} = u + v\\sqrt{3}$ ($u, v \\in \\mathbb{Q}$), làm tròn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $|\\varepsilon_1|, |\\varepsilon_2| \\le \\frac{1}{2}$.",
      "Kẹp hai phía CHÍNH XÁC: $-\\frac{3}{4} \\le \\varepsilon_1^2 - 3\\varepsilon_2^2 \\le \\frac{1}{4} \\Rightarrow |\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\frac{3}{4} < 1$.",
      "Kết luận $\\mathbb{Z}[\\sqrt{3}]$ là vành Euclid, do đó là vành chính (PID)."
    ],
    "hints": [
      "ĐÂY LÀ BẪY CHẾT NGƯỜI: Không được dùng bất đẳng thức tam giác $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\varepsilon_1^2 + 3\\varepsilon_2^2 \\le \\frac{1}{4} + \\frac{3}{4} = 1$ (bằng $1$ không đủ chặt!).",
      "Vì $\\varepsilon_1^2 \\in [0, \\frac{1}{4}]$ và $3\\varepsilon_2^2 \\in [0, \\frac{3}{4}]$, hiệu của chúng nằm trong $[-\\frac{3}{4}, \\frac{1}{4}]$, nên trị tuyệt đối LUÔN $\\le \\frac{3}{4} < 1$!"
    ],
    "solutionSteps": [
      {
        "label": "Bước 1: Miền nguyên và hàm chuẩn",
        "content": "$\\mathbb{Z}[\\sqrt{3}]$ là vành con có đơn vị $1$ của trường $\\mathbb{R}$, nên là miền nguyên. Xét hàm $N: \\mathbb{Z}[\\sqrt{3}] \\setminus \\{0\\} \\to \\mathbb{N}$ định nghĩa bởi $N(a+b\\sqrt{3}) = |a^2 - 3b^2|$. Dễ kiểm tra bằng đồng nhất thức $(a^2-3b^2)(c^2-3d^2) = (ac+3bd)^2 - 3(ad+bc)^2$ rằng $N(\\alpha\\beta) = N(\\alpha)N(\\beta)$."
      },
      {
        "label": "Bước 2: Phép chia Euclid và kẹp hai phía",
        "content": "Lấy $\\alpha, \\beta \\in \\mathbb{Z}[\\sqrt{3}], \\beta \\neq 0$. Trong $\\mathbb{R}$, viết $\\frac{\\alpha}{\\beta} = u + v\\sqrt{3}$ với $u, v \\in \\mathbb{Q}$. Chọn $q_1, q_2 \\in \\mathbb{Z}$ sao cho $\\varepsilon_1 = u - q_1$ và $\\varepsilon_2 = v - q_2$ thỏa $|\\varepsilon_1| \\le \\frac{1}{2}, |\\varepsilon_2| \\le \\frac{1}{2}$. Đặt $q = q_1 + q_2\\sqrt{3} \\in \\mathbb{Z}[\\sqrt{3}]$ và $r = \\alpha - \\beta q$. Vì $0 \\le \\varepsilon_1^2 \\le \\frac{1}{4}$ và $0 \\le 3\\varepsilon_2^2 \\le \\frac{3}{4}$, ta có: $$-\\frac{3}{4} \\le \\varepsilon_1^2 - 3\\varepsilon_2^2 \\le \\frac{1}{4} \\implies |\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\frac{3}{4} < 1.$$"
      },
      {
        "label": "Bước 3: Kết luận ED $\\Rightarrow$ PID",
        "content": "Nếu $r \\neq 0$ thì $N(r) = N(\\beta)\\cdot|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\frac{3}{4}N(\\beta) < N(\\beta)$. Vậy $\\mathbb{Z}[\\sqrt{3}]$ là vành Euclid. Vì mọi vành Euclid đều là vành chính, suy ra $\\mathbb{Z}[\\sqrt{3}]$ là vành chính."
      }
    ],
    "commonMistakes": "Dùng bất đẳng thức tam giác $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\varepsilon_1^2 + 3\\varepsilon_2^2 \\le 1$ làm hỏng phép chứng minh $N(r) < N(\\beta)$!",
    "rubric": [
      "Khẳng định miền nguyên và kiểm tra tính nhân tính của $N(a+b\\sqrt{3}) = |a^2 - 3b^2|$ (0,5đ).",
      "Thực hiện làm tròn và kẹp hai phía chặt chẽ $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\frac{3}{4} < 1$ (1,5đ).",
      "Kết luận ED suy ra PID (0,5đ)."
    ]
  },
  {
    "id": "ex-algo-13",
    "chapter": 6,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "K74A+E Ca 2 (Câu 4a) & K73K (Bài 4a)",
    "title": "Chứng minh bất khả quy trên $\\mathbb{Q}[x]$ và $\\mathbb{Z}[x]$: Eisenstein, Đổi biến & Hệ số bất định",
    "statement": "Xét tính bất khả quy trên $\\mathbb{Q}[x]$ (và $\\mathbb{Z}[x]$) của các đa thức sau (giải thích chặt chẽ): (a) $f_1(x) = x^6 - 10x^4 + 5$; (b) $f_2(x) = x^4 - 2025$ và $f_3(x) = x^{2025} + 1$; (c) $p(x) = x^4 + x^2 + 64$ trong $\\mathbb{Z}[x]$.",
    "algoChecklist": [
      "Kiểm tra nhanh nhân tử bậc 1 (nghiệm hữu tỉ $\\pm 1$ hoặc hằng đẳng thức hiệu bình phương).",
      "Thử Tiêu chuẩn Eisenstein trực tiếp với số nguyên tố $p$ chia hết mọi hệ số trừ $a_n$ và $p^2 \\nmid a_0$.",
      "Nếu bậc 4 vô nghiệm hữu tỉ và không dùng được Eisenstein, giả sử tách thành $(x^2+ax+b)(x^2+cx+d)$ trong $\\mathbb{Z}[x]$ (theo Bổ đề Gauss) rồi đồng nhất hệ số tìm mâu thuẫn."
    ],
    "hints": [
      "$f_1$ khớp Eisenstein trực tiếp với $p = 5$; $f_2 = (x^2-45)(x^2+45)$ và $f_3(-1) = 0$ nên khả quy!",
      "Với $p(x) = x^4 + x^2 + 64$: dễ thấy $p(x) \\ge 64 > 0$ nên vô nghiệm thực. Giả sử $p(x) = (x^2+ax+b)(x^2-ax+c)$ trong $\\mathbb{Z}[x]$, giải hệ $b+c-a^2=1, a(c-b)=0, bc=64$."
    ],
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 3a)",
    "title": "Vành giao hoán có mọi ideal thực sự là ideal nguyên tố $\\Leftrightarrow$ Trường",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. Chứng minh rằng mọi ideal thực sự của $A$ đều là ideal nguyên tố khi và chỉ khi $A$ là một trường.",
    "hints": [
      "Chiều $(\\Leftarrow)$ hiển nhiên vì trường chỉ có duy nhất một ideal thực sự là $\\{0\\}$, và $\\{0\\}$ nguyên tố vì trường là miền nguyên.",
      "Chiều $(\\Rightarrow)$: Đầu tiên $\\{0\\}$ là ideal thực sự nên nguyên tố $\\Rightarrow A$ là miền nguyên! Sau đó lấy $a \\in A \\setminus \\{0\\}$, xét ideal $(a^2)$: nếu $(a^2) \\neq A$ thì $(a^2)$ là ideal nguyên tố, suy ra $a \\cdot a \\in (a^2) \\Rightarrow a \\in (a^2) \\Rightarrow a = a^2 b \\Rightarrow a(1 - ab) = 0$!"
    ],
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
    "category": "theory_proof",
    "difficulty": "challenge",
    "source": "K75 CLC Giữa kì thầy Lộc (Bài 3b)",
    "title": "Trường $F$ có $\\operatorname{char}(F) \\neq 2$ và $F^*$ cyclic $\\Rightarrow F$ hữu hạn",
    "statement": "Chứng minh rằng nếu $F$ là một trường có đặc số khác $2$ ($\\operatorname{char}(F) \\neq 2$) và nhóm nhân $F^* = F \\setminus \\{0\\}$ là nhóm cyclic thì $F$ là trường hữu hạn.",
    "hints": [
      "Giả sử phản chứng $F$ vô hạn. Khi đó $F^* = \\langle a \\rangle$ là nhóm cyclic vô hạn (đẳng cấu với $(\\mathbb{Z}, +)$), nên mọi phần tử khác $1$ của $F^*$ đều có cấp vô hạn!",
      "Nhưng trong trường $F$ có $\\operatorname{char}(F) \\neq 2$, ta có $-1 \\neq 1$ mà $(-1)^2 = 1$! Vậy $\\operatorname{ord}(-1) = 2$ (hữu hạn) — mâu thuẫn ngay lập tức!"
    ],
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "K75 CLC Giữa kì (Bài 2a,b) & K74K (Bài 2)",
    "title": "Đẳng cấu $A[x]/I[x] \\cong (A/I)[x]$ và đặc trưng $I[x]$ là ideal nguyên tố",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$ và $I$ là một ideal của $A$. Đặt $I[x] = \\{f(x) \\in A[x] \\mid \\text{mọi hệ số của } f(x) \\text{ đều thuộc } I\\}$. Chứng minh rằng: (a) $I[x]$ là ideal của $A[x]$; (b) $A[x]/I[x] \\cong (A/I)[x]$; (c) $I[x]$ là ideal nguyên tố của $A[x]$ khi và chỉ khi $I$ là ideal nguyên tố của $A$.",
    "hints": [
      "Xét ánh xạ rút gọn hệ số modulo $I$: $\\varphi: A[x] \\to (A/I)[x]$ gửi $\\sum a_k x^k \\mapsto \\sum \\bar{a}_k x^k$.",
      "Chứng minh $\\varphi$ là toàn cấu vành có $\\operatorname{Ker}\\varphi = I[x]$. Sau đó dùng định lí $B[x]$ là miền nguyên $\\Leftrightarrow B$ là miền nguyên với $B = A/I$!"
    ],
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "K72 CLC (Câu 3a)",
    "title": "Vành đa thức $A[x]$ là vành chính (PID) $\\Leftrightarrow A$ là trường",
    "statement": "Cho $A$ là một vành giao hoán có đơn vị $1 \\neq 0$. Chứng minh rằng vành đa thức $A[x]$ là một vành chính (PID) khi và chỉ khi $A$ là một trường.",
    "hints": [
      "Chiều $(\\Leftarrow)$: Khi $A$ là trường, $A[x]$ là vành Euclid (với hàm bậc $\\deg$), suy ra $A[x]$ là vành chính.",
      "Chiều $(\\Rightarrow)$: Cách 1 (đẹp nhất): $A[x]/(x) \\cong A$. Vì $A[x]$ là miền nguyên nên $A$ là miền nguyên; xét ideal $(a, x)$ với $a \\neq 0$ (hoặc dùng tính cực đại của $(x)$ khi $x$ bất khả quy trong PID!)."
    ],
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
    "category": "theory_proof",
    "difficulty": "challenge",
    "source": "K74 CLC (Câu 4) & Bài toán mở rộng CLC",
    "title": "Ideal $J = (x_1^2 + \\dots + x_n^2 + 1)$ cực đại trong $\\mathbb{R}[x_1, \\dots, x_n] \\Leftrightarrow n = 1$",
    "statement": "Cho $n \\in \\mathbb{Z}^+$ và $A = \\mathbb{R}[x_1, x_2, \\dots, x_n]$. (a) Chứng minh rằng $J = (x_1^2 + x_2^2 + \\dots + x_n^2 + 1)$ là ideal cực đại của $A$ khi và chỉ khi $n = 1$. (b) Tương tự, chứng minh $J' = (x_1 + x_2 + \\dots + x_n)$ là ideal cực đại của $A$ khi và chỉ khi $n = 1$ (Đề K74 CLC).",
    "hints": [
      "Với $n = 1$: $x_1^2 + 1$ bất khả quy trong PID $\\mathbb{R}[x_1]$ (thương đẳng cấu $\\mathbb{C}$), và $x_1$ có thương đẳng cấu $\\mathbb{R}$ — đều là trường!",
      "Với $n \\ge 2$: kẹp một ideal thực sự lớn hơn giữa $J$ và $A$! Cụ thể: $J \\subsetneq (x_1^2 + 1, x_2, \\dots, x_n) \\subsetneq A$, và $J' \\subsetneq (x_1, x_2, \\dots, x_n) \\subsetneq A$."
    ],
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "K72 Đề 4",
    "title": "Phân loại vành thương $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$ hoặc $\\mathbb{C}$",
    "statement": "Chứng minh rằng với mọi ideal cực đại $\\mathfrak{m}$ của vành đa thức $\\mathbb{R}[x]$, vành thương $\\mathbb{R}[x]/\\mathfrak{m}$ đẳng cấu với $\\mathbb{R}$ hoặc đẳng cấu với $\\mathbb{C}$.",
    "hints": [
      "Vì $\\mathbb{R}[x]$ là PID, mọi ideal cực đại có dạng $\\mathfrak{m} = (p(x))$ với $p(x) \\in \\mathbb{R}[x]$ bất khả quy.",
      "Các đa thức bất khả quy trên $\\mathbb{R}[x]$ chỉ có thể có bậc $1$ ($p(x) = x - c$) hoặc bậc $2$ với $\\Delta < 0$ (có nghiệm phức $z_0 \\in \\mathbb{C} \\setminus \\mathbb{R}$). Dùng đồng cấu thế giá trị $\\operatorname{ev}_c$ và $\\operatorname{ev}_{z_0}$!"
    ],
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
        "content": "Khi đó $p(x)$ có nghiệm phức $z_0 = u + vi \\in \\mathbb{C}$ với $v \\neq 0$. Xét đồng cấu thế $\\operatorname{ev}_{z_0}: \\mathbb{R}[x] \\to \\mathbb{C}, f(x) \\mapsto f(z_0)$. Toàn ánh: mọi $a + bi \\in \\mathbb{C}$ đều viết được là $\\left(a - \\frac{bu}{v}\\right) + \\frac{b}{v}z_0 = \\operatorname{ev}_{z_0}\\left(\\left(a-\\frac{bu}{v}\\right) + \\frac{b}{v}x\\right)$. Hạt nhân: $p(x) \\in \\operatorname{Ker}(\\operatorname{ev}_{z_0})$, nên $\\mathfrak{m} = (p(x)) \\subseteq \\operatorname{Ker}(\\operatorname{ev}_{z_0}) \\subsetneq \\mathbb{R}[x]$ (vì $1 \\notin \\operatorname{Ker}$). Do $\\mathfrak{m}$ cực đại, suy ra $\\operatorname{Ker}(\\operatorname{ev}_{z_0}) = \\mathfrak{m}$. Theo Định lí đẳng cấu thứ nhất, $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{C}$."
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "K71 CLC / K70 CLC (Câu 3)",
    "title": "Trong PID: $(a)$ cực đại $\\Leftrightarrow a$ bất khả quy, và $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$",
    "statement": "Cho $A$ là một vành chính (PID) và $0 \\neq a \\in A$. Ký hiệu $(a)$ là ideal chính sinh bởi $a$. Chứng minh rằng: (a) $(a)$ là ideal cực đại khi và chỉ khi $a$ là phần tử bất khả quy; (b) Nếu $a$ không khả nghịch thì $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$.",
    "hints": [
      "Ý (a): Nhớ quy tắc $(a) \\subseteq (b) \\Leftrightarrow b \\mid a$, và $(a) = (b) \\Leftrightarrow a, b$ liên kết; $(b) = A \\Leftrightarrow b \\in U(A)$.",
      "Ý (b): Cách 1 (dùng UFD): mọi phần tử khác $0$ chỉ có hữu hạn nhân tử bất khả quy. Cách 2 (dùng ACC trong PID, không cần UFD!): nếu $0 \\neq x \\in \\bigcap (a^n)$, viết $x = a^n b_n$, chứng minh $(b_1) \\subsetneq (b_2) \\subsetneq \\dots$ là dây chuyền tăng thực sự vô hạn, vô lí trong PID!"
    ],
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
    "category": "theory_proof",
    "difficulty": "challenge",
    "source": "K75K Giữa kì thầy Tiến",
    "title": "Bổ đề tránh ideal nguyên tố (Prime Avoidance Lemma)",
    "statement": "Cho $A$ là vành giao hoán có đơn vị, $I$ là một ideal và $P_1, P_2, P_3$ là ba ideal nguyên tố của $A$. Chứng minh rằng nếu $I \\subseteq P_1 \\cup P_2 \\cup P_3$ thì $I \\subseteq P_1$ hoặc $I \\subseteq P_2$ hoặc $I \\subseteq P_3$.",
    "hints": [
      "Xử lí trước trường hợp $n = 2$ (không cần giả thiết nguyên tố): nếu $I \\subseteq P_1 \\cup P_2$ mà $I \\not\\subseteq P_1, I \\not\\subseteq P_2$, lấy $x_1 \\in I \\setminus P_1$ và $x_2 \\in I \\setminus P_2$ rồi xét $x_1 + x_2 \\in I$!",
      "Với $n = 3$: giả sử không có $P_i$ nào chứa $I$. Theo kết quả $n=2$, có thể chọn $x_1 \\in I \\setminus (P_2 \\cup P_3)$, $x_2 \\in I \\setminus (P_1 \\cup P_3)$, $x_3 \\in I \\setminus (P_1 \\cup P_2)$. Hãy xét phần tử $z = x_1 + x_2 x_3 \\in I$!"
    ],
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
    ]
  },
  {
    "id": "ex-th-09",
    "chapter": 2,
    "category": "theory_proof",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §3",
    "title": "Mọi nhóm cấp nguyên tố $p$ đều cyclic và chỉ có hai nhóm con tầm thường",
    "statement": "Cho $G$ là một nhóm hữu hạn có cấp $|G| = p$ là một số nguyên tố. Chứng minh rằng: (a) $G$ chỉ có đúng hai nhóm con là $\\{e\\}$ và $G$; (b) $G$ là nhóm cyclic (đẳng cấu với $\\mathbb{Z}_p$) và mọi phần tử $a \\in G \\setminus \\{e\\}$ đều là phần tử sinh của $G$.",
    "hints": [
      "Áp dụng Định lí Lagrange: với mọi $H \\le G$, $|H| \\mid p$. Vì $p$ nguyên tố, $|H| = 1$ hoặc $|H| = p$.",
      "Lấy $a \\in G \\setminus \\{e\\}$ (tồn tại vì $p \\ge 2$), xét nhóm con cyclic $H = \\langle a \\rangle$ có $|H| \\ge 2$."
    ],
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
    "category": "theory_proof",
    "difficulty": "standard",
    "source": "Giáo trình Ch. II §2",
    "title": "Mọi nhóm con của nhóm cyclic đều là nhóm cyclic",
    "statement": "Cho $G = \\langle a \\rangle$ là một nhóm cyclic. Chứng minh rằng mọi nhóm con $H$ của $G$ đều là nhóm cyclic. Hơn nữa, nếu $|G| = n < \\infty$ thì ứng với mỗi ước dương $d \\mid n$, tồn tại duy nhất một nhóm con của $G$ có cấp $d$.",
    "hints": [
      "Nếu $H = \\{e\\}$ thì $H = \\langle e \\rangle$. Nếu $H \\neq \\{e\\}$, tồn tại số nguyên dương $k$ sao cho $a^k \\in H$; chọn $m \\in \\mathbb{Z}^+$ nhỏ nhất thỏa $a^m \\in H$ rồi dùng phép chia có dư trong $\\mathbb{Z}$ chứng minh $H = \\langle a^m \\rangle$.",
      "Với $|G| = n$, nếu $d \\mid n$ thì $H = \\langle a^{n/d} \\rangle$ có cấp $d$. Để chứng minh duy nhất: lấy $K \\le G$ có $|K| = d$, viết $K = \\langle a^m \\rangle$ rồi chỉ ra $m = \\frac{n}{d}$ (khi chọn $m$ nhỏ nhất trong $\\{1, \\dots, n\\}$)."
    ],
    "solutionSteps": [
      {
        "label": "Phần 1: Mọi nhóm con $H \\le G$ đều cyclic",
        "content": "Nếu $H = \\{e\\}$ thì $H = \\langle e \\rangle$ cyclic. Giả sử $H \\neq \\{e\\}$: tồn tại $a^k \\in H$ với $k \\neq 0$; vì $H$ chứa nghịch đảo nên cả $a^k, a^{-k} \\in H$, suy ra tập $S = \\{t \\in \\mathbb{Z}^+ \\mid a^t \\in H\\} \\neq \\varnothing$. Theo nguyên lí sắp thứ tự tốt, $S$ có phần tử nhỏ nhất $m$. Ta chứng minh $H = \\langle a^m \\rangle$. Rõ ràng $\\langle a^m \\rangle \\subseteq H$. Ngược lại, lấy $a^k \\in H$, chia có dư $k = mq + r$ ($0 \\le r < m$). Khi đó $a^r = a^k (a^m)^{-q} \\in H$. Nếu $r > 0$ thì $r \\in S$ và $r < m$, mâu thuẫn tính nhỏ nhất của $m$. Vậy $r = 0 \\Rightarrow k = mq \\Rightarrow a^k = (a^m)^q \\in \\langle a^m \\rangle$."
      },
      {
        "label": "Phần 2: Tồn tại và duy nhất nhóm con cấp $d \\mid n$",
        "content": "Tồn tại: đặt $q = n/d \\in \\mathbb{Z}^+$, nhóm con $H_d = \\langle a^q \\rangle$ có cấp $\\operatorname{ord}(a^q) = \\frac{n}{\\gcd(n, q)} = \\frac{n}{q} = d$. Duy nhất: giả sử $K \\le G$ có $|K| = d$. Theo Phần 1, $K = \\langle a^m \\rangle$ với $m \\in \\mathbb{Z}^+$ nhỏ nhất để $a^m \\in K$. Do $a^n = e \\in K$, phép chia có dư cho $m \\mid n$, và $|K| = \\operatorname{ord}(a^m) = \\frac{n}{m}$. Từ $\\frac{n}{m} = d$ suy ra $m = \\frac{n}{d} = q$, nên $K = \\langle a^q \\rangle = H_d$."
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "Giáo trình Ch. V §1 (tham khảo nhẹ) & §3–§5",
    "title": "Mọi vành chính (PID) đều là vành Noether và đều là UFD",
    "statement": "Cho $A$ là một vành chính (PID). Chứng minh rằng: (a) $A$ thỏa mãn điều kiện dây chuyền tăng (ACC) trên các ideal (tức $A$ là vành Noether); (b) Mọi phần tử $0 \\neq a \\in A$ không khả nghịch đều có ít nhất một ước bất khả quy, từ đó suy ra mọi PID đều là UFD (vành Gauss).",
    "hints": [
      "Ý (a): Nếu $I_1 \\subseteq I_2 \\subseteq \\dots$ là dây chuyền tăng các ideal thì $I = \\bigcup_{n \\ge 1} I_n$ cũng là một ideal của $A$, nên $I = (d)$. Phần tử $d$ phải rơi vào một $I_N$ nào đó!",
      "Ý (b): Dùng phản chứng trên tập các phần tử không khả nghịch không phân tích được (xây dây chuyền tăng thực sự các ideal $(a_1) \\subsetneq (a_2) \\subsetneq \\dots$ trái với ACC), kết hợp tính chất trong PID: mọi phần tử bất khả quy đều là phần tử nguyên tố để có tính duy nhất."
    ],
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
    "id": "ex-calc-12",
    "chapter": 3,
    "category": "calc",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §4.8.1 (Bài 9) & §5.6 (CRT)",
    "title": "Đếm số đồng cấu vành từ $\\mathbb{Z}_{12}$ vào $\\mathbb{Z}_{28}$ và giải hệ đồng dư",
    "statement": "(a) Tìm tất cả các đồng cấu vành $f: \\mathbb{Z}_{12} \\to \\mathbb{Z}_{28}$ (xét cả hai trường hợp: đồng cấu vành tổng quát không bắt buộc $f(\\bar{1}) = \\bar{1}$, và đồng cấu vành có đơn vị bảo toàn $1$). (b) Sử dụng đẳng cấu Định lí số dư Trung Hoa $\\mathbb{Z}_{28} \\cong \\mathbb{Z}_4 \\times \\mathbb{Z}_7$, giải hệ đồng dư $x \\equiv 3 \\pmod 4$, $x \\equiv 5 \\pmod 7$ trong $\\mathbb{Z}_{28}$.",
    "hints": [
      "Mọi đồng cấu vành $f: \\mathbb{Z}_{12} \\to \\mathbb{Z}_{28}$ hoàn toàn xác định bởi $e = f(\\bar{1}) \\in \\mathbb{Z}_{28}$. Điều kiện cần và đủ để $f(\\bar{k}) = ke$ là đồng cấu vành: (1) $12e = \\bar{0}$ trong $\\mathbb{Z}_{28}$ (để $f$ xác định tốt trên nhóm cộng); (2) $e^2 = e$ (phần tử lũy đẳng trong $\\mathbb{Z}_{28}$ để bảo toàn phép nhân).",
      "Trong $\\mathbb{Z}_{28} \\cong \\mathbb{Z}_4 \\times \\mathbb{Z}_7$, phần tử lũy đẳng tương ứng với các cặp $(u, v) \\in \\{0, 1\\} \\times \\{0, 1\\}$, tức có 4 phần tử lũy đẳng: $\\bar{0}, \\bar{1}, \\bar{8}, \\overline{21}$. Kiểm tra phần tử nào thỏa $12e \\equiv 0 \\pmod{28}$ (tức $7 \\mid 3e \\Leftrightarrow 7 \\mid e$)."
    ],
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
    "id": "ex-ex-10",
    "chapter": 2,
    "category": "example",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §2.10 SE-I (Bài 1) & §6.5 (Bài 19)",
    "title": "Chứng minh $(\\mathbb{Q}, +)$ không hữu hạn sinh và phản ví dụ đa thức bậc 2 có 4 nghiệm",
    "statement": "(a) Chứng minh rằng nhóm cộng các số hữu tỉ $(\\mathbb{Q}, +)$ **không hữu hạn sinh** (tức không tồn tại tập hữu hạn $S \\subset \\mathbb{Q}$ sao cho $\\mathbb{Q} = \\langle S \\rangle$). (b) Chỉ ra một vành giao hoán có đơn vị $A$ và một đa thức bậc $2$ trong $A[x]$ có **nhiều hơn $2$ nghiệm** phân biệt, đồng thời giải thích vì sao điều này không mâu thuẫn với định lí số nghiệm trên miền nguyên.",
    "hints": [
      "Ý (a): Giả sử phản chứng $\\mathbb{Q} = \\langle \\frac{p_1}{q_1}, \\dots, \\frac{p_n}{q_n} \\rangle$. Mọi phần tử trong $\\langle S \\rangle$ đều viết được dưới dạng phân số có mẫu là $Q = q_1 q_2 \\cdots q_n$. Hãy chọn một số nguyên tố $p$ không chia hết $Q$!",
      "Ý (b): Hãy chọn vành có ước của $0$, chẳng hạn $A = \\mathbb{Z}_8$ (hoặc $\\mathbb{Z}_6$), và xét đa thức $f(x) = x^2 - \\bar{1}$ (hoặc $x^2 - x$)."
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Phản chứng $(\\mathbb{Q}, +)$ không hữu hạn sinh",
        "content": "Giả sử phản chứng tồn tại tập hữu hạn $S = \\left\\{\\frac{p_1}{q_1}, \\frac{p_2}{q_2}, \\dots, \\frac{p_n}{q_n}\\right\\} \\subset \\mathbb{Q}$ ($p_i, q_i \\in \\mathbb{Z}, q_i > 0$) sao cho $\\mathbb{Q} = \\langle S \\rangle$. Đặt $Q = q_1 q_2 \\cdots q_n \\in \\mathbb{Z}^+$. Khi đó mọi phần tử $x \\in \\langle S \\rangle$ có dạng $x = m_1 \\frac{p_1}{q_1} + \\dots + m_n \\frac{p_n}{q_n} = \\frac{m}{Q}$ với $m \\in \\mathbb{Z}$. Chọn một số nguyên tố $p$ không là ước của $Q$ (luôn tồn tại vì tập các số nguyên tố là vô hạn). Nếu $\\frac{1}{p} \\in \\langle S \\rangle$ thì $\\frac{1}{p} = \\frac{m}{Q} \\Rightarrow Q = mp \\Rightarrow p \\mid Q$, vô lí! Vậy $\\frac{1}{p} \\notin \\langle S \\rangle$, suy ra $(\\mathbb{Q}, +)$ không hữu hạn sinh."
      },
      {
        "label": "Ý (b): Phản ví dụ đa thức bậc $2$ có $4$ nghiệm trong $\\mathbb{Z}_8[x]$",
        "content": "Chọn vành giao hoán có đơn vị $A = \\mathbb{Z}_8$ và đa thức bậc $2$ là $f(x) = x^2 - \\bar{1} \\in \\mathbb{Z}_8[x]$. Kiểm tra trực tiếp: $\\bar{1}^2 = \\bar{1}$, $\\bar{3}^2 = \\bar{9} = \\bar{1}$, $\\bar{5}^2 = \\overline{25} = \\bar{1}$, $\\bar{7}^2 = \\overline{49} = \\bar{1}$ trong $\\mathbb{Z}_8$. Do đó $f(x)$ có tới **4 nghiệm phân biệt** là $\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}$. Điều này không mâu thuẫn với định lí số nghiệm tối đa vì $\\mathbb{Z}_8$ **không phải miền nguyên** (có ước của $0$, chẳng hạn $\\bar{2} \\cdot \\bar{4} = \\bar{0}$, nên $(x-\\bar{1})(x+\\bar{1}) = \\bar{0}$ không kéo theo $x = \\bar{1}$ hoặc $x = -\\bar{1}$)."
      }
    ],
    "commonMistakes": "Ở ý (a), nhiều bạn chỉ chứng minh $\\mathbb{Q}$ không cyclic (không sinh bởi 1 phần tử) mà quên trường hợp tổng quát sinh bởi $n$ phần tử hữu hạn.",
    "rubric": [
      "Giả sử hữu hạn sinh và quy đồng mẫu chung $Q = q_1 \\cdots q_n$ chính xác (0,75đ).",
      "Chọn số nguyên tố $p \\nmid Q$ và dẫn tới mâu thuẫn cho $\\frac{1}{p} \\notin \\langle S \\rangle$ (0,5đ).",
      "Nêu phản ví dụ hợp lệ (như $x^2 - \\bar{1}$ trên $\\mathbb{Z}_8$), kiểm tra đủ nghiệm và giải thích đúng vai trò giả thiết miền nguyên (0,75đ)."
    ]
  },
  {
    "id": "ex-algo-14",
    "chapter": 3,
    "category": "algo_proof",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §5.6 (Định lí 5.6.1)",
    "title": "Chứng minh Định lí số dư Trung Hoa cho vành $A/(I \\cap J) \\cong A/I \\times A/J$",
    "statement": "Cho $A$ là một vành giao hoán có đơn vị $1$, và $I, J$ là hai ideal của $A$ thỏa mãn $I + J = A$. Chứng minh rằng: (a) $I \\cap J = IJ$; (b) Tồn tại đẳng cấu vành $A/(I \\cap J) \\cong A/I \\times A/J$. Áp dụng suy ra $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R} \\times \\mathbb{R}$.",
    "algoChecklist": [
      "Bước 1: Khai thác giả thiết $I + J = A$ để viết $1 = a + b$ với $a \\in I, b \\in J$.",
      "Bước 2: Chứng minh $I \\cap J = IJ$ (hai chiều $IJ \\subseteq I \\cap J$ và $z = z\\cdot 1 = za + zb \\in IJ$).",
      "Bước 3: Xây dựng ánh xạ $f: A \\to A/I \\times A/J$, $f(r) = (r+I, r+J)$, kiểm tra đồng cấu và tính $\\operatorname{Ker}(f) = I \\cap J$.",
      "Bước 4: Chứng minh $f$ toàn ánh bằng công thức tường minh $r = xb + ya$ và áp dụng Định lí đẳng cấu thứ nhất cho vành."
    ],
    "hints": [
      "Từ $I + J = A$ và $1 \\in A$, tồn tại $a \\in I$ và $b \\in J$ sao cho $a + b = 1$. Với $z \\in I \\cap J$, nhân $z$ với $1 = a + b$!",
      "Để chứng minh $f(r) = (r+I, r+J)$ toàn ánh lên $(x+I, y+J)$, hãy thử $r = xb + ya$ và rút gọn $r + I = x(1-a) + ya + I = x + I$."
    ],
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
        "content": "Trong $\\mathbb{R}[x]$, xét $I = (x - 1)$ và $J = (x + 1)$. Ta có $\\frac{1}{2}(x + 1) - \\frac{1}{2}(x - 1) = 1 \\in I + J$, suy ra $I + J = \\mathbb{R}[x]$. Khi đó $IJ = ((x-1)(x+1)) = (x^2 - 1)$. Theo CRT: $\\mathbb{R}[x]/(x^2 - 1) \\cong \\mathbb{R}[x]/(x-1) \\times \\mathbb{R}[x]/(x+1) \\cong \\mathbb{R} \\times \\mathbb{R}$."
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
    "category": "theory_proof",
    "difficulty": "clc",
    "source": "Adhikari & Adhikari (2014), §4.8.1 (Bài 4 & Phần tử lũy linh)",
    "title": "Tính chất Vành Boole và Tổng của phần tử khả nghịch với phần tử lũy linh",
    "statement": "(a) Cho $B$ là một vành Boole, tức $a^2 = a$ với mọi $a \\in B$. Chứng minh rằng $a + a = 0$ với mọi $a \\in B$ và $B$ là vành giao hoán. (b) Cho $A$ là vành giao hoán có đơn vị $1$. Phần tử $x \\in A$ gọi là **lũy linh** nếu tồn tại $n \\in \\mathbb{Z}^+$ sao cho $x^n = 0$. Chứng minh rằng nếu $u \\in U(A)$ là phần tử khả nghịch và $x \\in A$ là phần tử lũy linh thì $u + x$ cũng là phần tử khả nghịch trong $A$.",
    "hints": [
      "Ý (a): Khai triển $(a + a)^2 = a + a$ để suy ra $a + a = 0$ (tức $a = -a$), rồi khai triển $(a + b)^2 = a + b$ để suy ra $ab + ba = 0$.",
      "Ý (b): Trước hết chứng minh $1 - y$ khả nghịch khi $y^n = 0$ bằng hằng đẳng thức $(1 - y)(1 + y + y^2 + \\dots + y^{n-1}) = 1 - y^n = 1$. Sau đó viết $u + x = u(1 - (-u^{-1}x))$!"
    ],
    "solutionSteps": [
      {
        "label": "Ý (a): Vành Boole có $2a = 0$ và giao hoán",
        "content": "Với mọi $a \\in B$, áp dụng tính lũy đẳng cho $a + a$: $a + a = (a + a)^2 = a^2 + a^2 + a^2 + a^2 = a + a + a + a$. Giản ước $a + a$ ở hai vế trong nhóm cộng $(B, +)$ thu được $a + a = 0$, tức $-a = a$ với mọi $a \\in B$. Tiếp theo, với mọi $a, b \\in B$: $a + b = (a + b)^2 = a^2 + ab + ba + b^2 = a + ab + ba + b \\Rightarrow ab + ba = 0$. Do đó $ab = -(ba) = ba$ (vì mọi phần tử bằng đối của chính nó). Vậy $B$ là vành giao hoán."
      },
      {
        "label": "Ý (b): Chứng minh $u + x \\in U(A)$ khi $u \\in U(A)$ và $x^n = 0$",
        "content": "Đặt $y = -u^{-1}x \\in A$. Vì $A$ giao hoán và $x^n = 0$, ta có $y^n = (-u^{-1})^n x^n = 0$, nên $y$ cũng lũy linh. Xét tổng hữu hạn $v = 1 + y + y^2 + \\dots + y^{n-1} \\in A$. Nhân hai vế với $1 - y$: $$(1 - y)(1 + y + y^2 + \\dots + y^{n-1}) = 1 - y^n = 1 - 0 = 1.$$ Suy ra $1 - y$ khả nghịch trong $A$ với nghịch đảo là $v$. Cuối cùng, ta viết $u + x = u(1 + u^{-1}x) = u(1 - y)$. Vì tích hai phần tử khả nghịch là phần tử khả nghịch nên $u + x \\in U(A)$, với $(u + x)^{-1} = u^{-1}(1 + y + \\dots + y^{n-1})$."
      }
    ],
    "commonMistakes": "Ở ý (b), quên dùng tính giao hoán của $A$ khi viết $(-u^{-1}x)^n = (-u^{-1})^n x^n$, hoặc dừng ở trường hợp $1 + x$ mà chưa quy về trường hợp tổng quát $u + x$.",
    "rubric": [
      "Chứng minh đúng $a + a = 0$ (suy ra $-a = a$) trong vành Boole (0,75đ).",
      "Khai triển $(a+b)^2 = a+b$ suy ra $ab = ba$ (0,75đ).",
      "Chứng minh $1 - y \\in U(A)$ bằng tổng cấp số nhân $1 + y + \\dots + y^{n-1}$ (0,75đ).",
      "Phân tích $u + x = u(1 - (-u^{-1}x))$ và dùng tính giao hoán để kết luận $u + x \\in U(A)$ (0,75đ)."
    ]
  }
];
})();

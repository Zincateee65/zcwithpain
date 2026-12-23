/* ==========================================================
   MATH211A — Cấu trúc đại số cơ bản (K75 CLC, ĐHSP Hà Nội)
   Kho 9 Đề thi thật K71–K75 (CLC, Hệ A/E, Hệ K Việt hóa)
   ========================================================== */
(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.pastExams = [
  {
    "id": "exam-k75clc-gk",
    "title": "Đề Giữa kì K75 CLC (Thầy Lộc)",
    "cohort": "K75 CLC",
    "term": "Giữa kì",
    "durationMin": 90,
    "totalPoints": 10,
    "notes": "Đề giữa kì đặc trưng tư duy chứng minh sâu của hệ CLC (nhóm con phức, vành đa thức thương, đặc trưng trường và trường hữu hạn).",
    "questions": [
      {
        "label": "Bài 1",
        "points": 3.0,
        "chapter": 2,
        "statement": "Cho tập hợp $H_n = \\{z \\in \\mathbb{C}^* \\mid z^n \\text{ là số thực dương}\\}$ ($n \\in \\mathbb{Z}^+$). Chứng minh rằng: (a) $H_n$ cùng với phép nhân số phức là một nhóm; (b) $H = \\bigcup_{n \\ge 1} H_n$ là nhóm con của $\\mathbb{C}^*$; (c) $\\mathbb{C}^*/H_n$ đẳng cấu với nhóm các số phức có module bằng $1$ ($S^1$).",
        "solutionHint": "(a) $1^n = 1 > 0 \\Rightarrow 1 \\in H_n$; nếu $z, w \\in H_n$ thì $(zw^{-1})^n = z^n/w^n > 0 \\Rightarrow zw^{-1} \\in H_n$. (b) Lấy $z \\in H_m, w \\in H_k$, xét lũy thừa $mk$: $(zw^{-1})^{mk} = (z^m)^k / (w^k)^m > 0 \\Rightarrow zw^{-1} \\in H_{mk} \\subseteq H$. (c) Xét đồng cấu $\\varphi: \\mathbb{C}^* \\to S^1, z \\mapsto z^n / |z|^n$; chứng minh $\\varphi$ toàn ánh (với $e^{i\\theta} \\in S^1$ lấy $z = e^{i\\theta/n}$) và $\\operatorname{Ker}\\varphi = H_n$, rồi áp dụng Định lí đẳng cấu thứ nhất.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $H_n \\le \\mathbb{C}^*$ ($1 \\in H_n$ và $zw^{-1} \\in H_n$)."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Dùng lũy thừa chung $mk$ chứng minh $H = \\bigcup H_n$ đóng dưới $zw^{-1}$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.25,
            "criteria": "Dựng toàn cấu $\\varphi(z) = z^n/|z|^n$, tính $\\operatorname{Ker}\\varphi = H_n$ và suy ra $\\mathbb{C}^*/H_n \\cong S^1$."
          }
        ]
      },
      {
        "label": "Bài 2",
        "points": 4.0,
        "chapter": 6,
        "statement": "Cho $A$ là một vành giao hoán có đơn vị $1 \\neq 0$, và $I$ là một ideal của $A$. (a) Chứng minh $I[x] = \\{f(x) \\in A[x] \\mid \\text{các hệ số của } f(x) \\text{ thuộc } I\\}$ là một ideal của $A[x]$; (b) Chứng minh $A[x]/I[x] \\cong (A/I)[x]$; (c) Cho ideal $J$ của $A[x]$ sinh bởi họ $\\{f_n\\}_{n \\ge 1}$ với $f_n = x^{nk} - 1$ ($k \\in \\mathbb{Z}^+$ cho trước). $J$ có phải là ideal nguyên tố không? Vì sao?",
        "solutionHint": "(a)–(b) Xét đồng cấu rút gọn hệ số $\\varphi: A[x] \\to (A/I)[x], \\sum a_j x^j \\mapsto \\sum \\bar{a}_j x^j$: $\\varphi$ toàn ánh và $\\operatorname{Ker}\\varphi = I[x]$, suy ra $I[x]$ là ideal và $A[x]/I[x] \\cong (A/I)[x]$. (c) Vì $x^k - 1 \\mid x^{nk} - 1$ với mọi $n \\ge 1$, nên $J = (x^k - 1)$. Nếu $k \\ge 2$: $x^k - 1 = (x-1)(x^{k-1}+\\dots+1) \\in J$, nhưng $x-1 \\notin J$ và $x^{k-1}+\\dots+1 \\notin J$ (vì $x^k-1$ monic bậc $k$, mọi đa thức khác $0$ thuộc $(x^k-1)$ đều có bậc $\\ge k$), nên $J$ KHÔNG nguyên tố. Nếu $k = 1$: $J = (x-1)$, khi đó $A[x]/(x-1) \\cong A$, nên $J$ nguyên tố $\\Leftrightarrow A$ là miền nguyên!",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $I[x]$ là ideal của $A[x]$ (đóng hiệu và hấp thụ nhân đa thức)."
          },
          {
            "part": "Ý (b)",
            "pts": 1.5,
            "criteria": "Dựng toàn cấu $\\varphi: A[x] \\to (A/I)[x]$ và chỉ ra $\\operatorname{Ker}\\varphi = I[x]$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.5,
            "criteria": "Rút gọn $J = (x^k - 1)$; phân biệt $k \\ge 2$ (không nguyên tố) và $k = 1$ (nguyên tố $\\Leftrightarrow A$ miền nguyên)."
          }
        ]
      },
      {
        "label": "Bài 3",
        "points": 3.0,
        "chapter": 3,
        "statement": "(a) Chứng minh rằng nếu $A$ là vành giao hoán có đơn vị $1 \\neq 0$, và mọi ideal thực sự của $A$ đều là ideal nguyên tố thì $A$ là trường. (b) Chứng minh rằng nếu $F$ là trường có đặc số khác $2$ và $F^* = F \\setminus \\{0\\}$ là nhóm cyclic thì $F$ hữu hạn.",
        "solutionHint": "(a) $\\{0\\}$ thực sự nên nguyên tố $\\Rightarrow A$ miền nguyên. Với mọi $a \\neq 0$, xét $(a^2)$: nếu $(a^2) = A$ thì $a$ khả nghịch; nếu $(a^2) \\neq A$ thì $(a^2)$ nguyên tố $\\Rightarrow a \\in (a^2) \\Rightarrow a(1 - ab) = 0 \\Rightarrow ab = 1$. (b) Giả sử $F$ vô hạn thì $F^* = \\langle g \\rangle$ cyclic vô hạn (không có phần tử khác $1$ có cấp hữu hạn). Nhưng $\\operatorname{char}(F) \\neq 2 \\Rightarrow -1 \\neq 1$ và $(-1)^2 = 1$, mâu thuẫn!",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.5,
            "criteria": "Chứng minh $A$ miền nguyên từ $(0)$ nguyên tố, rồi xét $(a^2)$ suy ra $a$ khả nghịch."
          },
          {
            "part": "Ý (b)",
            "pts": 1.5,
            "criteria": "Dùng $-1 \\neq 1$ có cấp 2 đối lập với nhóm cyclic vô hạn $F^*$ để suy ra $F$ hữu hạn."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k74clc-ck",
    "title": "Đề Cuối kì K74 CLC",
    "cohort": "K74 CLC",
    "term": "Cuối kì",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Ma trận chuẩn 4 câu – 10 điểm phủ trọn Chương I, II, III, V, VI (Quan hệ tương đương, $\\Omega_n$, $\\mathbb{Z}[\\sqrt{3}]$ PID, đa thức $n$ biến).",
    "questions": [
      {
        "label": "Câu 1",
        "points": 1.0,
        "chapter": 1,
        "statement": "Trên $\\mathbb{C}$, xét quan hệ hai ngôi $\\sim$ như sau: $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$. Chứng minh $\\sim$ là một quan hệ tương đương trên $\\mathbb{C}$. Khi đó mỗi lớp tương đương trong $\\mathbb{C}/{\\sim}$ là gì?",
        "solutionHint": "Kiểm tra 3 tiên đề phản xạ ($x-x=0\\in\\mathbb{R}$), đối xứng ($y-x=-(x-y)\\in\\mathbb{R}$), bắc cầu ($(x-y)+(y-z)=x-z\\in\\mathbb{R}$). Với $x = a + bi$, lớp tương đương $\\bar{x} = \\{u + bi \\mid u \\in \\mathbb{R}\\}$ (đường thẳng nằm ngang song song trục thực đi qua $x$).",
        "rubric": [
          {
            "part": "Chứng minh $\\sim$ tương đương",
            "pts": 0.5,
            "criteria": "Kiểm tra đủ phản xạ, đối xứng, bắc cầu."
          },
          {
            "part": "Mô tả lớp tương đương",
            "pts": 0.5,
            "criteria": "Chỉ ra $\\bar{x} = \\{u + bi \\mid u \\in \\mathbb{R}\\}$."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 4.0,
        "chapter": 2,
        "statement": "Cho $\\Omega = \\{\\cos\\varphi + i\\sin\\varphi \\mid \\varphi \\in \\mathbb{R}\\}$. Với số nguyên dương $n$, đặt $\\Omega_n = \\left\\{\\cos\\dfrac{k\\pi}{n} + i\\sin\\dfrac{k\\pi}{n} \\mid k \\in \\mathbb{Z}\\right\\}$. Chứng minh rằng: (a) Tập $\\Omega$ là một nhóm với phép nhân thông thường của các số phức; (b) Cấp của phần tử $\\omega = \\cos\\dfrac{3\\pi}{5} + i\\sin\\dfrac{3\\pi}{5}$ trong $\\Omega$ bằng $10$; (c) Tập $\\Omega_n$ là một nhóm con cyclic của $\\Omega$; (d) Tập $\\Omega_1 \\cap \\Omega_2 \\cap \\dots \\cap \\Omega_{2025}$ là một nhóm cyclic với phép toán nhân thông thường của các số phức.",
        "solutionHint": "(a) $\\Omega \\le \\mathbb{C}^*$ ($1 \\in \\Omega$, $z_1 z_2^{-1} \\in \\Omega$). (b) $\\omega^m = 1 \\Leftrightarrow \\dfrac{3m\\pi}{5} = 2k\\pi \\Leftrightarrow 10 \\mid m \\Rightarrow m_{\\min} = 10$. (c) $\\Omega_n = \\langle \\cos\\dfrac{\\pi}{n} + i\\sin\\dfrac{\\pi}{n} \\rangle$. (d) Giao là nhóm con của nhóm cyclic $\\Omega_1$ nên cyclic (thực tế giao bằng $\\Omega_1 = \\{1, -1\\}$).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\Omega$ là nhóm con của $\\mathbb{C}^*$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Giải $\\omega^m = 1 \\Leftrightarrow 3m = 10k$ và kết luận $\\operatorname{ord}(\\omega) = 10$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chỉ ra phần tử sinh $\\zeta_n = \\cos\\dfrac{\\pi}{n} + i\\sin\\dfrac{\\pi}{n}$ để $\\Omega_n = \\langle \\zeta_n \\rangle$."
          },
          {
            "part": "Ý (d)",
            "pts": 1.0,
            "criteria": "Lập luận giao là nhóm con của nhóm cyclic $\\Omega_1$ (hoặc tính ra $\\{1, -1\\}$)."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 4.0,
        "chapter": 5,
        "statement": "Cho các tập $\\mathbb{Z}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$ và $I = \\{3a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[\\sqrt{3}]$ là một vành chính với phép cộng và phép nhân thông thường của các số thực; (b) Chứng minh $I$ là một ideal của vành $\\mathbb{Z}[\\sqrt{3}]$; (c) Tìm các phần tử khả nghịch của vành thương $\\mathbb{Z}[\\sqrt{3}]/I$; (d) Cho quy tắc $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}[\\sqrt{3}]$ xác định bởi $\\varphi(f(x)) = f(\\sqrt{3})$. Chứng minh $\\varphi$ là một toàn cấu vành nhưng không phải là một đẳng cấu.",
        "solutionHint": "(a) Chứng minh $\\mathbb{Z}[\\sqrt{3}]$ là vành Euclid với $N(a+b\\sqrt{3}) = |a^2 - 3b^2|$ nhờ kẹp hai phía $-\\dfrac{3}{4} \\le \\varepsilon_1^2 - 3\\varepsilon_2^2 \\le \\dfrac{1}{4}$, suy ra PID. (b) Kiểm tra $I \\neq \\varnothing$, đóng hiệu và hấp thụ (hoặc nhận xét $I = (\\sqrt{3})$). (c) Dựng toàn cấu $\\psi: \\mathbb{Z}[\\sqrt{3}] \\to \\mathbb{Z}_3, a+b\\sqrt{3} \\mapsto \\bar{a}$ có $\\operatorname{Ker}\\psi = I \\Rightarrow \\mathbb{Z}[\\sqrt{3}]/I \\cong \\mathbb{Z}_3$, nên các phần tử khả nghịch là $1+I$ và $2+I$. (d) $\\varphi$ là đồng cấu vành, toàn ánh vì $\\varphi(a+bx) = a+b\\sqrt{3}$, nhưng không đơn ánh vì $x^2 - 3 \\in \\operatorname{Ker}\\varphi \\setminus \\{0\\}$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.25,
            "criteria": "Chứng minh ED với kẹp chặt $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\dfrac{3}{4} < 1 \\Rightarrow$ PID."
          },
          {
            "part": "Ý (b)",
            "pts": 0.75,
            "criteria": "Chứng minh $I$ là ideal của $\\mathbb{Z}[\\sqrt{3}]$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\mathbb{Z}[\\sqrt{3}]/I \\cong \\mathbb{Z}_3$ và nêu đúng $1+I, 2+I$."
          },
          {
            "part": "Ý (d)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\varphi$ toàn cấu và chỉ ra $x^2-3 \\in \\operatorname{Ker}\\varphi \\neq \\{0\\}$."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 1.0,
        "chapter": 6,
        "statement": "Cho $n$ là một số nguyên dương và $A = \\mathbb{R}[x_1, x_2, \\dots, x_n]$ là vành đa thức $n$ biến trên $\\mathbb{R}$. Chứng minh rằng $J = (x_1 + x_2 + \\dots + x_n)A$ là một ideal cực đại của $A$ khi và chỉ khi $n = 1$.",
        "solutionHint": "Nếu $n = 1$: $A/J = \\mathbb{R}[x_1]/(x_1) \\cong \\mathbb{R}$ là trường nên $J$ cực đại. Nếu $n \\ge 2$: xét $M = (x_1, x_2, \\dots, x_n)$. Ta có $J \\subsetneq M \\subsetneq A$ (vì $1 \\notin M$ và $x_1 \\in M \\setminus J$ do so sánh bậc và hệ số $x_2$), nên $J$ không cực đại.",
        "rubric": [
          {
            "part": "Chiều $n = 1$",
            "pts": 0.35,
            "criteria": "Chứng minh $\\mathbb{R}[x_1]/(x_1) \\cong \\mathbb{R}$ là trường."
          },
          {
            "part": "Chiều $n \\ge 2$",
            "pts": 0.65,
            "criteria": "Chỉ ra $J \\subsetneq (x_1, \\dots, x_n) \\subsetneq A$ chặt chẽ."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k73clc-ck",
    "title": "Đề Cuối kì K73 CLC",
    "cohort": "K73 CLC",
    "term": "Cuối kì",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Kiểm tra trực tiếp phản xạ ví dụ, bẫy tập không phải nhóm con trong $GL_2(\\mathbb{R})$, vành $\\mathbb{Z}[i\\sqrt{3}]$ không ED, và ideal cực đại $(x,y)$.",
    "questions": [
      {
        "label": "Câu 1",
        "points": 2.0,
        "chapter": 2,
        "statement": "Chỉ ra ví dụ (không yêu cầu giải thích) cho mỗi cấu trúc sau: (a) Nhóm không giao hoán cấp hữu hạn; (b) Nhóm giao hoán cấp vô hạn; (c) Vành giao hoán hữu hạn phần tử; (d) Vành không giao hoán vô hạn phần tử.",
        "solutionHint": "(a) $S_3$; (b) $(\\mathbb{Z}, +)$; (c) $(\\mathbb{Z}_4, +, \\cdot)$; (d) $M_2(\\mathbb{R})$.",
        "rubric": [
          {
            "part": "4 ví dụ chuẩn",
            "pts": 2.0,
            "criteria": "Mỗi ví dụ đúng, nêu rõ phép toán đạt 0,5đ × 4."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 3.0,
        "chapter": 2,
        "statement": "Trong $GL_2(\\mathbb{R})$, xét $U = \\left\\{\\begin{pmatrix} a & 0 \\\\ 0 & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$ và $V = \\left\\{\\begin{pmatrix} 0 & b \\\\ b & 0 \\end{pmatrix} \\mid b \\in \\mathbb{R}^*\\right\\}$. (a) Chứng minh $U$ chuẩn tắc trong $GL_2(\\mathbb{R})$; (b) Liệu $V$ có chuẩn tắc trong $GL_2(\\mathbb{R})$ không? (c) Chỉ ra một nhóm con hữu hạn cấp lớn hơn $1$ của $GL_2(\\mathbb{R})$.",
        "solutionHint": "(a) $U$ là nhóm con và mọi phần tử $aI_2 \\in U$ giao hoán với mọi $X \\in GL_2(\\mathbb{R})$ nên $X(aI_2)X^{-1} = aI_2 \\in U$. (b) KHÔNG, vì $V$ thậm chí không phải là nhóm con ($I_2 \\notin V$, và $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}^2 = I_2 \\notin V$). (c) $K = \\{I_2, -I_2\\}$ (cấp 2).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.25,
            "criteria": "Chứng minh $U \\le GL_2(\\mathbb{R})$ và $XUX^{-1} \\subseteq U$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chỉ ra $V$ không là nhóm con ($I_2 \\notin V$ hoặc tích không đóng)."
          },
          {
            "part": "Ý (c)",
            "pts": 0.75,
            "criteria": "Nêu đúng ví dụ như $\\{I_2, -I_2\\}$."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 3.0,
        "chapter": 5,
        "statement": "Trong $\\mathbb{C}$, đặt $\\mathbb{Z}[i\\sqrt{3}] = \\{a + bi\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. Hãy chứng minh: (a) $\\mathbb{Z}[i\\sqrt{3}]$ là vành con của $\\mathbb{C}$; (b) $\\mathbb{Z}[i\\sqrt{3}] \\cong \\mathbb{Z}[x]/(x^2 + 3)$; (c) $\\mathbb{Z}[i\\sqrt{3}]$ không phải là vành Euclid.",
        "solutionHint": "(a) Kiểm tra $1 \\in \\mathbb{Z}[i\\sqrt{3}]$, đóng phép trừ và phép nhân. (b) Dựng toàn cấu $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}[i\\sqrt{3}], f \\mapsto f(i\\sqrt{3})$ và dùng phép chia cho đa thức monic $x^2+3$ chỉ ra $\\operatorname{Ker}\\varphi = (x^2+3)$. (c) Xét $4 = 2\\cdot 2 = (1+i\\sqrt{3})(1-i\\sqrt{3})$ với chuẩn $N(a+bi\\sqrt{3}) = a^2+3b^2$: chứng minh $2$ bất khả quy nhưng không nguyên tố $\\Rightarrow$ không UFD $\\Rightarrow$ không ED.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Kiểm tra tiêu chuẩn vành con của $\\mathbb{C}$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Dùng Định lí đẳng cấu thứ nhất với $\\operatorname{ev}_{i\\sqrt{3}}$ và chứng minh $\\operatorname{Ker} = (x^2+3)$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{Z}[i\\sqrt{3}]$ không là UFD nên không là ED."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 2.0,
        "chapter": 3,
        "statement": "Trong $\\mathbb{R}[x, y]$, đặt $I = \\{xf + yg \\mid f, g \\in \\mathbb{R}[x, y]\\}$. Hãy chứng minh: (a) $I$ là ideal của $\\mathbb{R}[x, y]$; (b) $I$ là ideal cực đại của $\\mathbb{R}[x, y]$.",
        "solutionHint": "Xét toàn cấu vành $\\varphi: \\mathbb{R}[x, y] \\to \\mathbb{R}, P(x,y) \\mapsto P(0,0)$. Chứng minh $\\operatorname{Ker}\\varphi = I$, suy ra $I$ là ideal và $\\mathbb{R}[x,y]/I \\cong \\mathbb{R}$ là trường, do đó $I$ là ideal cực đại.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $I$ là ideal (trực tiếp hoặc qua $\\operatorname{Ker}\\varphi$)."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{R}[x,y]/I \\cong \\mathbb{R}$ là trường $\\Rightarrow I$ cực đại."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k72clc-ck",
    "title": "Đề Cuối kì K72 CLC",
    "cohort": "K72 CLC",
    "term": "Cuối kì",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Nổi tiếng với Câu 1 bẫy đơn vị trái + nghịch đảo phải và Câu 4 kết nối trực tiếp toán phổ thông (SGK Toán 6) vào tiên đề vành.",
    "questions": [
      {
        "label": "Câu 1",
        "points": 3.0,
        "chapter": 1,
        "statement": "Xét phép toán hai ngôi $*$ trên $\\mathbb{R}^*$ cho bởi $a * b = |a|b$ ($a, b \\in \\mathbb{R}^*$). Chứng minh rằng: (a) Phép toán $*$ có tính kết hợp; (b) Tồn tại $e \\in \\mathbb{R}^*$ sao cho $e * a = a, \\forall a \\in \\mathbb{R}^*$ và tồn tại $a' \\in \\mathbb{R}^*$ để $a * a' = e$ với mỗi $a \\in \\mathbb{R}^*$; (c) Tập $(\\mathbb{R}^*, *)$ có phải là một nhóm không? Tại sao?",
        "solutionHint": "(a) $(a*b)*c = ||a|b|c = |a||b|c = a*(b*c)$. (b) Chọn $e = 1$ và $a' = 1/|a|$. (c) KHÔNG là nhóm, vì cả $1$ và $-1$ đều là đơn vị trái (hoặc $(-1)*1 = 1 \\neq -1$ nên $e=1$ không phải đơn vị phải).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh tính kết hợp."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chỉ ra $e = 1$ và $a' = 1/|a|$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $(\\mathbb{R}^*, *)$ không là nhóm."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 4.0,
        "chapter": 3,
        "statement": "Xét tập hợp $A = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{Q}\\right\\}$. Chứng minh rằng: (a) $A$ cùng với phép cộng và phép nhân ma trận là một vành; (b) $I = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 0 \\end{pmatrix} \\mid a, b \\in \\mathbb{Q}\\right\\}$ là một ideal (hai phía) của $A$; (c) Ánh xạ $f: A \\to \\mathbb{Q}, \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mapsto c$ là một đồng cấu vành; (d) Nếu $J$ là một ideal của $A$ thỏa $I \\subsetneq J$ thì $J = A$.",
        "solutionHint": "(a) Kiểm tra $A$ là vành con của $M_2(\\mathbb{Q})$. (b) Kiểm tra cả $XM \\in I$ và $MX \\in I$ (vì $A$ không giao hoán!). (c) $f(X+Y)=c+c'$, $f(XY)=cc'$. (d) Lấy $X \\in J \\setminus I$ có $c \\neq 0$, trừ đi phần tử thuộc $I$ rồi nhân với $\\operatorname{diag}(0, c^{-1})$ và cộng $\\operatorname{diag}(1, 0) \\in I \\subset J$ được $I_2 \\in J \\Rightarrow J = A$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $A$ là vành con của $M_2(\\mathbb{Q})$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chứng minh $I$ là ideal hai phía (đủ trái và phải)."
          },
          {
            "part": "Ý (c)",
            "pts": 0.75,
            "criteria": "Chứng minh $f$ là đồng cấu vành."
          },
          {
            "part": "Ý (d)",
            "pts": 1.5,
            "criteria": "Chứng minh $I_2 \\in J \\Rightarrow J = A$."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 2.0,
        "chapter": 6,
        "statement": "(a) Cho $B$ là một vành giao hoán có đơn vị. Chứng minh rằng nếu vành đa thức $B[x]$ là vành chính thì $B$ là một trường; (b) Vành đa thức ba biến $\\mathbb{Q}[x, y, z]$ có phải là vành Euclid không? Hãy giải thích.",
        "solutionHint": "(a) $B[x]$ PID $\\Rightarrow B$ miền nguyên; xét ideal $(a, x) = (d)$ với $a \\neq 0$ suy ra $d \\in U(B) \\Rightarrow 1 = af(x)+xg(x) \\Rightarrow 1 = af(0)$. (b) Viết $\\mathbb{Q}[x,y,z] \\cong (\\mathbb{Q}[x,y])[z]$; nếu là ED thì là PID $\\Rightarrow \\mathbb{Q}[x,y]$ là trường (vô lí vì $x$ không khả nghịch).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.25,
            "criteria": "Chứng minh $B[x]$ PID $\\Rightarrow B$ trường."
          },
          {
            "part": "Ý (b)",
            "pts": 0.75,
            "criteria": "Vận dụng ý (a) suy ra $\\mathbb{Q}[x,y,z]$ không là ED."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 1.0,
        "chapter": 3,
        "statement": "Quy tắc nhân hai số nguyên khác dấu (SGK Toán 6, Kết nối tri thức): nếu $m, n \\in \\mathbb{N}^*$ thì $m \\cdot (-n) = -(m \\cdot n)$. Chứng minh rằng công thức này đúng trong một vành $R$ bất kì (với mọi $m, n \\in R$).",
        "solutionHint": "Trong vành $R$, trước hết chứng minh $m \\cdot 0 = 0$: vì $m \\cdot 0 = m(0+0) = m\\cdot 0 + m\\cdot 0$, cộng hai vế với $-(m\\cdot 0)$ được $m\\cdot 0 = 0$. Sau đó xét $m(-n) + mn = m(-n + n) = m\\cdot 0 = 0$. Theo tính duy nhất của phần tử đối trong nhóm cộng $(R, +)$, suy ra $m(-n) = -(mn)$.",
        "rubric": [
          {
            "part": "Bổ đề $m \\cdot 0 = 0$",
            "pts": 0.4,
            "criteria": "Chứng minh $m \\cdot 0 = 0$ từ tiên đề phân phối và luật giản ước phép cộng."
          },
          {
            "part": "Kết luận $m(-n) = -(mn)$",
            "pts": 0.6,
            "criteria": "Dùng $m(-n) + mn = m(-n+n) = 0$ và tính duy nhất phần tử đối."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k71clc-ck",
    "title": "Đề Cuối kì K71 CLC (trùng bộ K70 CLC / K70 K)",
    "cohort": "K71 CLC",
    "term": "Cuối kì",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Bộ đề kinh điển được dùng lặp lại cho nhiều khóa CLC/K: nhóm ma trận suy biến, ideal $(x,3)$, lý thuyết PID và phân tích $\\Phi_5(-x)$.",
    "questions": [
      {
        "label": "Câu 1",
        "points": 3.0,
        "chapter": 2,
        "statement": "Đặt $G = \\left\\{\\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$. (a) Chứng minh $G$ là một nhóm với phép nhân ma trận; (b) $G$ có là một nhóm con của nhóm $GL_2(\\mathbb{R})$ không? Hãy giải thích; (c) Chứng minh ánh xạ $\\varphi: G \\to \\mathbb{R}^*, \\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mapsto 2a$ là một đẳng cấu nhóm.",
        "solutionHint": "(a) $M(a)M(b) = M(2ab)$, đơn vị $E = M(1/2)$, nghịch đảo $M(1/(4a))$. (b) Không, vì $\\det M(a) = 0$ nên $G \\not\\subseteq GL_2(\\mathbb{R})$. (c) $\\varphi(M(a)M(b)) = \\varphi(M(2ab)) = 4ab = (2a)(2b)$, đơn ánh và toàn ánh.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.25,
            "criteria": "Kiểm tra đóng, kết hợp, đơn vị $M(1/2)$, nghịch đảo $M(1/(4a))$."
          },
          {
            "part": "Ý (b)",
            "pts": 0.75,
            "criteria": "Chỉ ra $\\det M(a) = 0 \\Rightarrow G \\not\\subseteq GL_2(\\mathbb{R})$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\varphi$ đồng cấu, song ánh."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 3.0,
        "chapter": 3,
        "statement": "Trong vành đa thức $\\mathbb{Z}[x]$, xét tập $I = \\{f(x) \\in \\mathbb{Z}[x] \\mid f(0) \\text{ chia hết cho } 3\\}$. Chứng minh rằng: (a) $I$ là một ideal của vành $\\mathbb{Z}[x]$; (b) $I$ là một ideal cực đại; (c) $I$ không phải là một ideal chính.",
        "solutionHint": "(a)–(b) Dùng toàn cấu $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_3, f \\mapsto \\overline{f(0)}$ có $\\operatorname{Ker}\\varphi = I \\Rightarrow \\mathbb{Z}[x]/I \\cong \\mathbb{Z}_3$ là trường. (c) Giả sử $I = (d(x))$: từ $3 \\in I \\Rightarrow d \\in \\{\\pm 1, \\pm 3\\}$, cả hai đều mâu thuẫn với $1 \\notin I$ và $x \\in I$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $I$ là ideal của $\\mathbb{Z}[x]$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_3$ trường $\\Rightarrow I$ cực đại."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh phản chứng $I$ không là ideal chính."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 2.0,
        "chapter": 5,
        "statement": "Cho $A$ là một vành chính và $0 \\neq a \\in A$. Chứng minh rằng: (a) $(a)$ là một ideal cực đại nếu và chỉ nếu $a$ là phần tử bất khả quy; (b) Nếu $a$ không khả nghịch thì $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$.",
        "solutionHint": "(a) Dùng $(a) \\subseteq (b) \\Leftrightarrow b \\mid a$. (b) Nếu $0 \\neq x \\in \\bigcap (a^n)$ thì $x = a^n b_n$ tạo dây chuyền tăng $(b_1) \\subseteq (b_2) \\subseteq \\dots$ dừng tại $N$ kéo theo $a$ khả nghịch (mâu thuẫn), hoặc dùng tính duy nhất của số nhân tử bất khả quy trong UFD.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh đầy đủ hai chiều $(a)$ cực đại $\\Leftrightarrow a$ bất khả quy."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chứng minh chặt chẽ $\\bigcap_{n \\ge 1} (a^n) = \\{0\\}$."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 2.0,
        "chapter": 6,
        "statement": "Hãy phân tích đa thức $f(x) = x^4 - x^3 + x^2 - x + 1$ thành tích các nhân tử bất khả quy trong: (a) vành đa thức $\\mathbb{Q}[x]$; (b) vành đa thức $\\mathbb{R}[x]$.",
        "solutionHint": "(a) Đặt $x = -(y+1)$ thu được $y^4 + 5y^3 + 10y^2 + 10y + 5$ bất khả quy theo Eisenstein ($p=5$), nên $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$. (b) $f(x) = \\left(x^2 - \\dfrac{1+\\sqrt{5}}{2}x + 1\\right)\\left(x^2 - \\dfrac{1-\\sqrt{5}}{2}x + 1\\right)$ với $\\Delta_1, \\Delta_2 < 0$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $f(x)$ bất khả quy trên $\\mathbb{Q}[x]$ bằng đổi biến + Eisenstein."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Phân tích đúng thành hai nhân tử bậc 2 trên $\\mathbb{R}[x]$ và kiểm tra $\\Delta < 0$."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k74a-ca1",
    "title": "Đề Cuối kì K74 Hệ A (Ca 1)",
    "cohort": "K74 Hệ A",
    "term": "Cuối kì (Ca 1)",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Đề chuẩn cấu trúc tham khảo hệ A: nhận diện tính giao hoán/miền nguyên, nhóm cộng ma trận cyclic, $\\mathbb{Z}[i\\sqrt{3}]$ và ideal $(x,2)$.",
    "questions": [
      {
        "label": "Câu 1",
        "points": 2.0,
        "chapter": 3,
        "statement": "(a) Mỗi nhóm dưới đây có phải là nhóm giao hoán hay không? Tại sao? (i) $GL_2(\\mathbb{R})$; (ii) $\\Omega_n = \\{z \\in \\mathbb{C} \\mid z^n = 1\\}$. (b) Mỗi vành dưới đây có là miền nguyên hay không? Tại sao? (i) $\\mathbb{R}[x]$; (ii) $\\mathbb{Z}_{10}$.",
        "solutionHint": "(a) $GL_2(\\mathbb{R})$ không giao hoán (nêu phản ví dụ 2 ma trận $\\det \\neq 0$); $\\Omega_n$ giao hoán. (b) $\\mathbb{R}[x]$ là miền nguyên; $\\mathbb{Z}_{10}$ không là miền nguyên ($\\bar{2}\\cdot\\bar{5} = \\bar{0}$).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Giải thích đúng cho $GL_2(\\mathbb{R})$ và $\\Omega_n$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Giải thích đúng cho $\\mathbb{R}[x]$ và $\\mathbb{Z}_{10}$."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 3.0,
        "chapter": 2,
        "statement": "Trong vành ma trận vuông cấp hai $M_2(\\mathbb{R})$, cho tập con $S = \\left\\{\\begin{pmatrix} a & 0 \\\\ 0 & 2a \\end{pmatrix} \\mid a \\in \\mathbb{Z}\\right\\}$. (a) Chứng minh $S$ là nhóm con của nhóm cộng $M_2(\\mathbb{R})$; (b) Chứng minh $S$ là một nhóm cộng cyclic; (c) $S^* = S \\setminus \\left\\{\\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}\\right\\}$ có là một nhóm đối với phép nhân ma trận hay không? Tại sao?",
        "solutionHint": "(a) $0_2 \\in S$ và hiệu hai phần tử thuộc $S$ vẫn thuộc $S$. (b) $S = \\left\\langle \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix} \\right\\rangle$ theo phép cộng. (c) KHÔNG, vì phép nhân thậm chí không đóng trên $S^*$: $\\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}^2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 4 \\end{pmatrix} \\notin S^*$ (vì $4 \\neq 2\\cdot 1$).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $S \\le (M_2(\\mathbb{R}), +)$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chỉ ra phần tử sinh $\\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chỉ ra phép nhân không đóng trong $S^*$ (hoặc không có đơn vị $I_2$)."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 3.0,
        "chapter": 5,
        "statement": "Trong trường số phức $\\mathbb{C}$ cho tập con $\\mathbb{Z}[i\\sqrt{3}] = \\{a + bi\\sqrt{3} \\mid a, b \\in \\mathbb{Z}\\}$. Chứng minh rằng: (a) $\\mathbb{Z}[i\\sqrt{3}]$ là một vành con của $\\mathbb{C}$; (b) $u = 4 + i\\sqrt{3}$ là một phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{3}]$; (c) $\\mathbb{Z}[i\\sqrt{3}]$ không là một vành Euclid.",
        "solutionHint": "(a) Kiểm tra tiêu chuẩn vành con. (b) $N(u) = 4^2 + 3\\cdot 1^2 = 19$ là số nguyên tố nên $u$ bất khả quy. (c) $4 = 2\\cdot 2 = (1+i\\sqrt{3})(1-i\\sqrt{3})$ chứng tỏ không là UFD $\\Rightarrow$ không là ED.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh vành con của $\\mathbb{C}$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Dùng chuẩn $N(4+i\\sqrt{3}) = 19$ nguyên tố."
          },
          {
            "part": "Ý (c)",
            "pts": 1.25,
            "criteria": "Chứng minh không là UFD suy ra không là ED."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 2.0,
        "chapter": 3,
        "statement": "Trong vành đa thức $\\mathbb{Z}[x]$, xét tập con $I = \\{xf(x) + 2k \\mid f(x) \\in \\mathbb{Z}[x], k \\in \\mathbb{Z}\\}$. Chứng minh rằng: (a) $I$ là một ideal của $\\mathbb{Z}[x]$; (b) $I$ là một ideal cực đại của $\\mathbb{Z}[x]$.",
        "solutionHint": "Xét toàn cấu vành $\\psi: \\mathbb{Z}[x] \\to \\mathbb{Z}_2, h(x) \\mapsto \\overline{h(0)}$ có $\\operatorname{Ker}\\psi = I$, suy ra $I$ là ideal và $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_2$ là trường nên $I$ cực đại.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $I$ là ideal."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_2$ là trường $\\Rightarrow I$ cực đại."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k74ae-ca2",
    "title": "Đề Cuối kì K74 Hệ A + E (Ca 2)",
    "cohort": "K74 Hệ A+E",
    "term": "Cuối kì (Ca 2)",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Bao phủ rất tốt kỹ thuật tính toán $\\mathbb{Z}_8$, đẳng cấu $3\\mathbb{Z}/24\\mathbb{Z} \\cong \\mathbb{Z}_8$, vành Euclid $\\mathbb{Z}[\\sqrt{2}]$ và phân tích $x^8+x^4+1$.",
    "questions": [
      {
        "label": "Câu 1",
        "points": 2.0,
        "chapter": 3,
        "statement": "Cho $\\mathbb{Z}_8$ là vành các lớp thặng dư modulo $8$. (a) Hãy chỉ ra (kèm theo giải thích) các phần tử khả nghịch trong $\\mathbb{Z}_8$; (b) Chứng minh rằng nhóm cộng $\\mathbb{Z}_8$ đẳng cấu với nhóm thương $3\\mathbb{Z}/24\\mathbb{Z}$.",
        "solutionHint": "(a) $U(\\mathbb{Z}_8) = \\{\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}\\}$ (vì $\\gcd(a,8)=1$). (b) Xét toàn cấu nhóm cộng $\\varphi: 3\\mathbb{Z} \\to \\mathbb{Z}_8, 3k \\mapsto \\bar{k}$; có $\\operatorname{Ker}\\varphi = \\{3k \\mid 8 \\mid k\\} = 24\\mathbb{Z}$, suy ra $3\\mathbb{Z}/24\\mathbb{Z} \\cong \\mathbb{Z}_8$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chỉ ra đúng $U(\\mathbb{Z}_8)$ và giải thích."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Dùng Định lí đẳng cấu thứ nhất chứng minh $3\\mathbb{Z}/24\\mathbb{Z} \\cong \\mathbb{Z}_8$."
          }
        ]
      },
      {
        "label": "Câu 2",
        "points": 3.0,
        "chapter": 2,
        "statement": "Cho $M_2(\\mathbb{R})$ là vành ma trận vuông thực cấp $2$; $\\mathbb{R} \\times \\mathbb{R}$ là vành tích trực tiếp. Đặt $G = \\{X \\in M_2(\\mathbb{R}) \\mid \\det(X) > 0\\}$ và $I = \\left\\{\\begin{pmatrix} a & 0 \\\\ 0 & b \\end{pmatrix} \\in M_2(\\mathbb{R}) \\mid a, b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ là nhóm với phép nhân ma trận; (b) $I$ là vành con của $M_2(\\mathbb{R})$; (c) Ánh xạ $\\varphi: I \\to \\mathbb{R} \\times \\mathbb{R}, \\begin{pmatrix} a & 0 \\\\ 0 & b \\end{pmatrix} \\mapsto (a, b)$ là một đẳng cấu vành.",
        "solutionHint": "(a) $G \\le GL_2(\\mathbb{R})$ nhờ $\\det(XY^{-1}) = \\det(X)/\\det(Y) > 0$. (b) Kiểm tra tiêu chuẩn vành con cho ma trận đường chéo. (c) Kiểm tra $\\varphi$ bảo toàn cộng, nhân và là song ánh.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $G \\le GL_2(\\mathbb{R})$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chứng minh $I$ là vành con của $M_2(\\mathbb{R})$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\varphi$ là đẳng cấu vành."
          }
        ]
      },
      {
        "label": "Câu 3",
        "points": 3.0,
        "chapter": 5,
        "statement": "Cho miền nguyên $A = \\mathbb{Z}[\\sqrt{2}] = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. Chứng minh rằng: (a) Trong $A$, phần tử $4 + \\sqrt{2}$ chia hết cho $5 + 3\\sqrt{2}$; (b) Miền nguyên $A$ là một vành Euclid; (c) Vành thương $A/I$ không là một trường với $I = (4 + \\sqrt{2})$.",
        "solutionHint": "(a) $4+\\sqrt{2} = (5+3\\sqrt{2})(2-\\sqrt{2})$. (b) Dùng chuẩn $N(a+b\\sqrt{2}) = |a^2-2b^2|$ với $|\\varepsilon_1^2 - 2\\varepsilon_2^2| \\le \\dfrac{1}{2} < 1$. (c) Do $N(5+3\\sqrt{2}) = 7 > 1$ và $N(2-\\sqrt{2}) = 2 > 1$, $4+\\sqrt{2}$ khả quy nên $(4+\\sqrt{2})$ không cực đại $\\Rightarrow A/I$ không là trường.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Tính đúng thương $2 - \\sqrt{2} \\in A$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{Z}[\\sqrt{2}]$ là vành Euclid."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $4+\\sqrt{2}$ khả quy $\\Rightarrow A/I$ không là trường."
          }
        ]
      },
      {
        "label": "Câu 4",
        "points": 2.0,
        "chapter": 6,
        "statement": "(a) Hãy chỉ ra (kèm theo giải thích) những đa thức nào sau đây là bất khả quy trên $\\mathbb{Q}$: $x^4 - 2025$, $x^6 - 10x^4 + 5$, $x^{2025} + 1$. (b) Hãy phân tích đa thức $x^8 + x^4 + 1$ thành tích các đa thức bất khả quy trên $\\mathbb{R}$.",
        "solutionHint": "(a) Chỉ $x^6 - 10x^4 + 5$ bất khả quy (Eisenstein $p = 5$); $x^4 - 2025 = (x^2-45)(x^2+45)$ và $x^{2025}+1$ có nghiệm $-1$ nên khả quy. (b) $x^8 + x^4 + 1 = (x^2 - \\sqrt{3}x + 1)(x^2 + \\sqrt{3}x + 1)(x^2 - x + 1)(x^2 + x + 1)$ (mọi $\\Delta < 0$).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Phân loại và chứng minh đúng cho cả 3 đa thức."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Phân tích đúng thành 4 đa thức bậc 2 bất khả quy trên $\\mathbb{R}$."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k74k-ck",
    "title": "Đề Cuối kì K74 Hệ K (Việt hóa chuẩn ĐHSP)",
    "cohort": "K74 Hệ K",
    "term": "Cuối kì (Việt hóa)",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Việt hóa chuẩn thuật ngữ giáo trình Dương Quốc Việt – Trương Thị Hồng Thanh từ đề gốc tiếng Anh hệ K74K.",
    "questions": [
      {
        "label": "Bài 1",
        "points": 3.0,
        "chapter": 2,
        "statement": "Cho $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mid a, b, c \\in \\mathbb{R}, ac \\neq 0\\right\\}$. Chứng minh rằng: (a) $G$ là một nhóm với phép nhân ma trận; (b) $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$ là nhóm con chuẩn tắc của $G$; (c) Tồn tại đẳng cấu nhóm $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$.",
        "solutionHint": "(a) $G \\le GL_2(\\mathbb{R})$. (b)–(c) Xét toàn cấu $\\varphi: G \\to \\mathbb{R}^* \\times \\mathbb{R}^*, \\begin{pmatrix} a & b \\\\ 0 & c \\end{pmatrix} \\mapsto (a, c)$ có $\\operatorname{Ker}\\varphi = H$, suy ra $H \\trianglelefteq G$ và $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $G \\le GL_2(\\mathbb{R})$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Chứng minh $H \\trianglelefteq G$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $G/H \\cong \\mathbb{R}^* \\times \\mathbb{R}^*$ bằng Định lí đẳng cấu thứ nhất."
          }
        ]
      },
      {
        "label": "Bài 2",
        "points": 2.5,
        "chapter": 6,
        "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$ và $I$ là ideal của $A$. Đặt $I[x] = \\{f(x) \\in A[x] \\mid \\text{các hệ số của } f(x) \\text{ thuộc } I\\}$. Chứng minh rằng: (a) $I[x]$ là ideal của $A[x]$; (b) Ánh xạ $\\varphi: A[x] \\to (A/I)[x], a_n x^n + \\dots + a_1 x + a_0 \\mapsto \\bar{a}_n x^n + \\dots + \\bar{a}_1 x + \\bar{a}_0$ là một toàn cấu vành; (c) $I$ là ideal nguyên tố của $A$ khi và chỉ khi $I[x]$ là ideal nguyên tố của $A[x]$.",
        "solutionHint": "Chứng minh $\\varphi$ là toàn cấu với $\\operatorname{Ker}\\varphi = I[x] \\Rightarrow A[x]/I[x] \\cong (A/I)[x]$. Do đó $I[x]$ nguyên tố $\\Leftrightarrow (A/I)[x]$ miền nguyên $\\Leftrightarrow A/I$ miền nguyên $\\Leftrightarrow I$ nguyên tố.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Chứng minh $I[x]$ là ideal của $A[x]$."
          },
          {
            "part": "Ý (b)",
            "pts": 0.75,
            "criteria": "Chứng minh $\\varphi$ là toàn cấu vành."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Kết luận qua đặc trưng miền nguyên $A/I$ và $(A/I)[x]$."
          }
        ]
      },
      {
        "label": "Bài 3",
        "points": 2.5,
        "chapter": 5,
        "statement": "Xét miền nguyên $\\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là một vành Euclid; (b) Cho $J$ là một ideal khác $0$ của $\\mathbb{Z}[i\\sqrt{2}]$. Chứng minh rằng chỉ có hữu hạn ideal của $\\mathbb{Z}[i\\sqrt{2}]$ chứa $J$.",
        "solutionHint": "(a) Chuẩn $N(a+bi\\sqrt{2}) = a^2 + 2b^2$ thỏa $\\varepsilon_1^2 + 2\\varepsilon_2^2 \\le \\dfrac{3}{4} < 1$. (b) $\\mathbb{Z}[i\\sqrt{2}]$ là PID nên $J = (\\alpha)$ ($\\alpha \\neq 0$) và mọi $I \\supseteq J$ có dạng $I = (\\beta)$ với $\\beta \\mid \\alpha \\Rightarrow N(\\beta) \\le N(\\alpha)$, chỉ có hữu hạn $\\beta$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.25,
            "criteria": "Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Dùng tính PID và hữu hạn ước $\\beta \\mid \\alpha$ để kết luận."
          }
        ]
      },
      {
        "label": "Bài 4",
        "points": 2.0,
        "chapter": 6,
        "statement": "(a) Thế nào là một phần tử bất khả quy trong miền nguyên? Cho một ví dụ kèm giải thích. (b) Phân tích đa thức $f(x) = x^4 - x^3 - 17x^2 + 6x - 24$ thành tích các phần tử bất khả quy trong $\\mathbb{Z}[x]$.",
        "solutionHint": "(a) Nêu định nghĩa chuẩn ($p \\neq 0, p \\notin U(A)$ và $p = ab \\Rightarrow a \\in U(A)$ hoặc $b \\in U(A)$) và ví dụ số nguyên tố $2$ trong $\\mathbb{Z}$. (b) $f(-4) = 0 \\Rightarrow f(x) = (x+4)(x^3 - 5x^2 + 3x - 6)$; kiểm tra đa thức bậc 3 vô nghiệm hữu tỉ và nguyên bản nên bất khả quy trong $\\mathbb{Z}[x]$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Phát biểu đúng định nghĩa và nêu ví dụ kèm giải thích."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Phân tích đúng $(x+4)(x^3-5x^2+3x-6)$ và chứng minh bất khả quy trong $\\mathbb{Z}[x]$."
          }
        ]
      }
    ]
  },
  {
    "id": "exam-k73k-ck",
    "title": "Đề Cuối kì K73 Hệ K (Việt hóa chuẩn ĐHSP)",
    "cohort": "K73 Hệ K",
    "term": "Cuối kì (Việt hóa)",
    "durationMin": 120,
    "totalPoints": 10,
    "notes": "Việt hóa chuẩn thuật ngữ ĐHSP từ đề gốc tiếng Anh hệ K73K: ma trận quay co giãn, $\\mathbb{Z}_{15}$, $\\mathbb{Z}[i]$ PID, $x^4+x^2+64$ và phản ví dụ $\\gcd$ trong $\\mathbb{Z}[i\\sqrt{5}]$.",
    "questions": [
      {
        "label": "Bài 1",
        "points": 3.0,
        "chapter": 2,
        "statement": "Đặt $G = \\left\\{\\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix} \\mid x, y \\in \\mathbb{R}, x^2 + y^2 \\neq 0\\right\\}$. (a) Chứng minh $G$ đóng với phép nhân ma trận; (b) Chứng minh $G$ là một nhóm giao hoán với phép nhân ma trận; (c) Xét ánh xạ $\\phi: G \\to \\mathbb{R}_+, \\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix} \\mapsto \\sqrt{x^2 + y^2}$. Chứng minh $\\phi$ là một đồng cấu nhóm và tìm $\\operatorname{Ker}(\\phi)$.",
        "solutionHint": "(a)–(b) Tích $\\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix}\\begin{pmatrix} u & v \\\\ -v & u \\end{pmatrix} = \\begin{pmatrix} xu-yv & xv+yu \\\\ -(xv+yu) & xu-yv \\end{pmatrix} \\in G$ (tương ứng phép nhân số phức $x+yi$!), giao hoán, đơn vị $I_2$, nghịch đảo $\\dfrac{1}{x^2+y^2}\\begin{pmatrix} x & -y \\\\ y & x \\end{pmatrix}$. (c) $\\phi(M) = \\sqrt{\\det M}$ nên $\\phi(M_1 M_2) = \\phi(M_1)\\phi(M_2)$; $\\operatorname{Ker}(\\phi) = \\left\\{\\begin{pmatrix} x & y \\\\ -y & x \\end{pmatrix} \\mid x^2 + y^2 = 1\\right\\} = SO_2(\\mathbb{R})$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Tính tích và kiểm tra $(xu-yv)^2+(xv+yu)^2 = (x^2+y^2)(u^2+v^2) \\neq 0$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh kết hợp, giao hoán, đơn vị $I_2$ và nghịch đảo thuộc $G$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh đồng cấu và tìm đúng $\\operatorname{Ker}(\\phi) = \\{M \\in G \\mid x^2 + y^2 = 1\\}$."
          }
        ]
      },
      {
        "label": "Bài 2",
        "points": 3.0,
        "chapter": 3,
        "statement": "(a) Liệt kê tất cả các ước của $0$ trong vành $\\mathbb{Z}_{15}$; (b) Xét $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}$ định nghĩa bởi $f(\\bar{x}) = \\overline{4x}$. Chứng minh $f$ là đồng cấu vành và tìm $\\operatorname{Im}(f)$; (c) Chứng minh vành $\\mathbb{Z}_{15}$ đẳng cấu với vành $\\mathbb{Z}_3 \\times \\mathbb{Z}_5$.",
        "solutionHint": "(a) $\\{\\bar{3}, \\bar{5}, \\bar{6}, \\bar{9}, \\overline{10}, \\overline{12}\\}$. (b) Chứng minh $f$ xác định tốt ($15 \\mid x-y \\Rightarrow 12 \\mid 4(x-y)$), bảo toàn cộng/nhân ($16 \\equiv 4 \\pmod{12}$), $\\operatorname{Im}(f) = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$. (c) Dùng $\\psi: \\mathbb{Z} \\to \\mathbb{Z}_3 \\times \\mathbb{Z}_5$ với $\\operatorname{Ker}\\psi = 15\\mathbb{Z}$ và đếm lực lượng $15$.",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.75,
            "criteria": "Liệt kê đủ 6 ước của 0 trong $\\mathbb{Z}_{15}$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.25,
            "criteria": "Chứng minh xác định tốt, đồng cấu vành và tìm $\\operatorname{Im}(f) = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$."
          },
          {
            "part": "Ý (c)",
            "pts": 1.0,
            "criteria": "Chứng minh $\\mathbb{Z}_{15} \\cong \\mathbb{Z}_3 \\times \\mathbb{Z}_5$."
          }
        ]
      },
      {
        "label": "Bài 3",
        "points": 2.0,
        "chapter": 5,
        "statement": "(a) Chứng minh $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$ là một miền nguyên; (b) Cho $I$ là một ideal của $\\mathbb{Z}[i]$. Chứng minh tồn tại số nguyên Gauss $a + bi$ sao cho $I = (a + bi)\\mathbb{Z}[i]$.",
        "solutionHint": "(a) Vành con có đơn vị của trường $\\mathbb{C}$. (b) Chứng minh $\\mathbb{Z}[i]$ là vành Euclid với $N(a+bi) = a^2+b^2$, suy ra mọi ideal $I$ đều là ideal chính (nếu $I \\neq \\{0\\}$, chọn $\\beta \\in I \\setminus \\{0\\}$ có $N(\\beta)$ nhỏ nhất rồi chia có dư).",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 0.5,
            "criteria": "Chứng minh $\\mathbb{Z}[i]$ là miền nguyên."
          },
          {
            "part": "Ý (b)",
            "pts": 1.5,
            "criteria": "Chứng minh phép chia Euclid và suy ra $I = (\\beta)$."
          }
        ]
      },
      {
        "label": "Bài 4",
        "points": 2.0,
        "chapter": 6,
        "statement": "(a) Chứng minh đa thức $p(x) = x^4 + x^2 + 64$ bất khả quy trong vành đa thức $\\mathbb{Z}[x]$; (b) Chứng minh hai phần tử $6$ và $2 + 2i\\sqrt{5}$ không có ước chung lớn nhất trong miền nguyên $\\mathbb{Z}[i\\sqrt{5}]$.",
        "solutionHint": "(a) $p(x) \\ge 64 > 0$ nên vô nghiệm; đồng nhất hệ số $(x^2+ax+b)(x^2-ax+c)$ dẫn đến $a^2 = 15$ hoặc $a^2 = -17$ hoặc $\\Delta = -255 < 0$, đều vô nghiệm nguyên. (b) Giả sử tồn tại $d = \\gcd(6, 2+2i\\sqrt{5})$, từ ước chung $2$ và $1+i\\sqrt{5}$ ép được $12 \\mid N(d)$ và $N(d) \\mid 12 \\Rightarrow a^2 + 5b^2 = 12$, vô nghiệm nguyên!",
        "rubric": [
          {
            "part": "Ý (a)",
            "pts": 1.0,
            "criteria": "Chứng minh $x^4+x^2+64$ bất khả quy trong $\\mathbb{Z}[x]$."
          },
          {
            "part": "Ý (b)",
            "pts": 1.0,
            "criteria": "Ép $N(d) = 12$ và chỉ ra $a^2 + 5b^2 = 12$ vô nghiệm nguyên."
          }
        ]
      }
    ]
  },
{
  "id": "exam-k72-de3",
  "title": "Đề Cuối kì K72 (Đề 3 — Hệ Chuẩn/CLC)",
  "cohort": "K72",
  "term": "Cuối kì",
  "durationMin": 120,
  "totalPoints": 10,
  "notes": "Ma trận chuẩn 3 câu lớn liên hoàn: Ideal $n\\mathbb{Z}$ & $\\mathbb{Z}_{10}$, vành Euclid $\\mathbb{Z}[i\\sqrt{2}]$, và đa thức bất khả quy $p(x)=x^3+4x+2$ sinh trường $\\mathbb{Q}[u]$.",
  "questions": [
    {
      "label": "Câu 1",
      "points": 4.0,
      "chapter": 3,
      "statement": "Với mỗi số tự nhiên $n$, kí hiệu $n\\mathbb{Z} = \\{nk \\mid k \\in \\mathbb{Z}\\}$. (a) Chứng minh $n\\mathbb{Z}$ là một ideal của $\\mathbb{Z}$; (b) Chỉ ra các phần tử của các vành thương $\\mathbb{Z}_{10} := \\mathbb{Z}/10\\mathbb{Z}$ và $10\\mathbb{Z}/30\\mathbb{Z}$; (c) Tìm tất cả các ước của $0$ trong vành $\\mathbb{Z}_{10}$; (d) Tìm tất cả các nhóm con của nhóm cộng $\\mathbb{Z}_{10}$.",
      "solutionHint": "(a) $0 \\in n\\mathbb{Z}$; $nk_1 - nk_2 = n(k_1-k_2) \\in n\\mathbb{Z}$; $m(nk) = n(mk) \\in n\\mathbb{Z}$. (b) $\\mathbb{Z}_{10} = \\{\\overline{0}, \\overline{1}, \\dots, \\overline{9}\\}$; $10\\mathbb{Z}/30\\mathbb{Z} = \\{0 + 30\\mathbb{Z},\\; 10 + 30\\mathbb{Z},\\; 20 + 30\\mathbb{Z}\\}$ (3 phần tử). (c) Các ước của $0$ (khác $0$) trong $\\mathbb{Z}_{10}$ là các lớp $\\overline{a} \\neq \\overline{0}$ có $\\gcd(a, 10) > 1$: $\\{\\overline{2}, \\overline{4}, \\overline{5}, \\overline{6}, \\overline{8}\\}$. (d) Nhóm cyclic $\\mathbb{Z}_{10}$ có đúng 4 nhóm con tương ứng với các ước dương $1, 2, 5, 10$ của $10$: $\\{\\overline{0}\\}$, $\\langle \\overline{5} \\rangle = \\{\\overline{0}, \\overline{5}\\}$, $\\langle \\overline{2} \\rangle = \\{\\overline{0}, \\overline{2}, \\overline{4}, \\overline{6}, \\overline{8}\\}$, và $\\mathbb{Z}_{10}$.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Chứng minh $n\\mathbb{Z}$ là ideal của $\\mathbb{Z}$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Liệt kê đủ 10 phần tử của $\\mathbb{Z}_{10}$ và 3 lớp của $10\\mathbb{Z}/30\\mathbb{Z}$."
        },
        {
          "part": "Ý (c)",
          "pts": 1.0,
          "criteria": "Tìm đúng 5 ước của $0$ trong $\\mathbb{Z}_{10}$."
        },
        {
          "part": "Ý (d)",
          "pts": 1.0,
          "criteria": "Tìm đủ 4 nhóm con của $(\\mathbb{Z}_{10}, +)$."
        }
      ]
    },
    {
      "label": "Câu 2",
      "points": 2.0,
      "chapter": 5,
      "statement": "Cho vành $\\mathbb{Z}[i\\sqrt{2}] = \\{a + bi\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$. (a) Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là một vành Euclid; (b) Ideal $I = (5)$ sinh bởi $5$ có phải là ideal cực đại của $\\mathbb{Z}[i\\sqrt{2}]$ hay không? Tại sao?",
      "solutionHint": "(a) Dùng chuẩn $N(a+bi\\sqrt{2}) = a^2 + 2b^2$: với $z_1/z_2 = u + vi\\sqrt{2}$, chọn $m, n \\in \\mathbb{Z}$ sao cho $|u-m| \\le 1/2, |v-n| \\le 1/2$, suy ra $N(r) \\le (\\dfrac{1}{4} + 2\\cdot\\dfrac{1}{4})N(z_2) = \\dfrac{3}{4}N(z_2) < N(z_2)$. (b) $5$ là phần tử bất khả quy trong $\\mathbb{Z}[i\\sqrt{2}]$ vì $a^2 + 2b^2 = 5$ vô nghiệm nguyên ($b=0 \\Rightarrow a^2=5$; $|b|=1 \\Rightarrow a^2=3$; $|b|\\ge 2 \\Rightarrow 2b^2 \\ge 8$). Vì $\\mathbb{Z}[i\\sqrt{2}]$ là PID nên $(5)$ là ideal cực đại.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Chứng minh $\\mathbb{Z}[i\\sqrt{2}]$ là vành Euclid bằng chuẩn $N(a+bi\\sqrt{2}) = a^2 + 2b^2$ với hệ số $\\dfrac{3}{4} < 1$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh $a^2 + 2b^2 = 5$ vô nghiệm nguyên $\\Rightarrow 5$ bất khả quy $\\Rightarrow (5)$ cực đại trong PID."
        }
      ]
    },
    {
      "label": "Câu 3",
      "points": 4.0,
      "chapter": 6,
      "statement": "Trong vành đa thức $\\mathbb{Q}[x]$, cho đa thức $p(x) = x^3 + 4x + 2$. Gọi $u$ là một nghiệm phức của $p(x)$ và đặt $\\mathbb{Q}[u] = \\{f(u) \\mid f(x) \\in \\mathbb{Q}[x]\\}$. Chứng minh rằng: (a) $p(x)$ bất khả quy trên $\\mathbb{Q}$; (b) $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$; (c) Tồn tại toàn cấu vành từ $\\mathbb{Q}[x]$ lên $\\mathbb{Q}[u]$; (d) $\\mathbb{Q}[u]$ là một trường.",
      "solutionHint": "(a) Tiêu chuẩn Eisenstein với $q = 2$. (b) Kiểm tra tiêu chuẩn vành con. (c) Toàn cấu tính giá trị $\\varphi(f) = f(u)$ có $\\operatorname{Ker}\\varphi = (p(x))$. (d) $\\mathbb{Q}[x]$ là PID và $p(x)$ bất khả quy $\\Rightarrow (p(x))$ cực đại $\\Rightarrow \\mathbb{Q}[u] \\cong \\mathbb{Q}[x]/(p(x))$ là trường.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Dùng Eisenstein ($q=2$) chứng minh $p(x)$ bất khả quy trên $\\mathbb{Q}$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh $\\mathbb{Q}[u]$ là vành con của $\\mathbb{C}$."
        },
        {
          "part": "Ý (c)",
          "pts": 1.0,
          "criteria": "Dựng toàn cấu $\\varphi(f) = f(u)$ và xác định $\\operatorname{Ker}\\varphi = (p(x))$."
        },
        {
          "part": "Ý (d)",
          "pts": 1.0,
          "criteria": "Suy ra $\\mathbb{Q}[u] \\cong \\mathbb{Q}[x]/(p(x))$ là trường."
        }
      ]
    }
  ]
},
{
  "id": "exam-k72-de4",
  "title": "Đề Cuối kì K72 (Đề 4 — Hệ Chuẩn/CLC)",
  "cohort": "K72",
  "term": "Cuối kì",
  "durationMin": 120,
  "totalPoints": 10,
  "notes": "Phủ trọn 5 chương: Quan hệ tương đương trên tập con, cấp trong $S_4$ & đẳng cấu $\\mathbb{R} \\cong \\mathbb{R}_+^*$, $\\mathbb{R}[x]$ PID & $1+i\\sqrt{3}$ bất khả quy, ideal $(a,x)$ chính và $\\mathbb{R}[x]/\\mathfrak{m}$.",
  "questions": [
    {
      "label": "Câu 1",
      "points": 2.0,
      "chapter": 1,
      "statement": "Kí hiệu $X$ là tập hợp tất cả các tập con của tập $\\{1, 2, \\dots, n\\}$. Trên $X$ xét quan hệ $\\sim$ xác định bởi: $A \\sim B \\Leftrightarrow |A| = |B|$ ($A$ và $B$ có cùng số phần tử). (a) Chứng minh $\\sim$ là quan hệ tương đương trên $X$; (b) Tập thương $X/{\\sim}$ có bao nhiêu phần tử?",
      "solutionHint": "(a) Kiểm tra phản xạ ($|A|=|A|$), đối xứng ($|A|=|B| \\Rightarrow |B|=|A|$), bắc cầu ($|A|=|B|, |B|=|C| \\Rightarrow |A|=|C|$). (b) Số phần tử của một tập con thuộc $\\{0, 1, 2, \\dots, n\\}$ nên có đúng $n + 1$ lớp tương đương phân biệt, tức $|X/{\\sim}| = n + 1$.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Kiểm tra đủ 3 tính chất phản xạ, đối xứng, bắc cầu."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Kết luận $|X/{\\sim}| = n + 1$ và giải thích tương ứng các lực lượng $0, 1, \\dots, n$."
        }
      ]
    },
    {
      "label": "Câu 2",
      "points": 4.0,
      "chapter": 2,
      "statement": "(a) Tính cấp của phép thế $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 1 & 3 & 4 & 2 \\end{pmatrix}$ trong $S_4$; (b) Cho số thực $a > 0, a \\neq 1$. Chứng minh $f: (\\mathbb{R}, +) \\to (\\mathbb{R}_+^*, \\cdot),\\; x \\mapsto a^x$ là một đẳng cấu nhóm; (c) Chứng minh $I = \\{(x^2 - 3)f(x) \\mid f(x) \\in \\mathbb{Q}[x]\\}$ là ideal của $\\mathbb{Q}[x]$; (d) Chứng minh $\\mathbb{Q}[\\sqrt{3}] = \\{a + b\\sqrt{3} \\mid a, b \\in \\mathbb{Q}\\}$ là một trường.",
      "solutionHint": "(a) $\\sigma = (2\\;3\\;4)$ là xích độ dài $3$ nên $\\operatorname{ord}(\\sigma) = 3$. (b) $f(x+y) = a^{x+y} = a^x a^y = f(x)f(y)$, đơn ánh (hàm mũ đơn điệu) và toàn ánh (với $y > 0$ lấy $x = \\log_a y$). (c) Kiểm tra tiêu chuẩn ideal. (d) Vành con giao hoán có đơn vị $1$ của $\\mathbb{R}$, mọi $a+b\\sqrt{3} \\neq 0$ có $a^2 - 3b^2 \\neq 0$ (vì $\\sqrt{3} \\notin \\mathbb{Q}$) nên nghịch đảo $\\dfrac{a - b\\sqrt{3}}{a^2 - 3b^2} \\in \\mathbb{Q}[\\sqrt{3}]$.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 0.75,
          "criteria": "Phân tích $\\sigma = (2\\;3\\;4)$ và suy ra $\\operatorname{ord}(\\sigma) = 3$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh $f$ là đồng cấu và song ánh."
        },
        {
          "part": "Ý (c)",
          "pts": 1.0,
          "criteria": "Chứng minh $I$ là ideal của $\\mathbb{Q}[x]$."
        },
        {
          "part": "Ý (d)",
          "pts": 1.25,
          "criteria": "Chứng minh $\\mathbb{Q}[\\sqrt{3}]$ là trường (chỉ rõ $a^2 - 3b^2 \\neq 0$ nhờ $\\sqrt{3}$ vô tỉ)."
        }
      ]
    },
    {
      "label": "Câu 3",
      "points": 2.0,
      "chapter": 5,
      "statement": "Chứng minh rằng: (a) Vành đa thức $\\mathbb{R}[x]$ là một vành chính; (b) Phần tử $p = 1 + i\\sqrt{3}$ là bất khả quy trong vành $\\mathbb{Z}[i\\sqrt{3}] = \\{m + ni\\sqrt{3} \\mid m, n \\in \\mathbb{Z}\\}$.",
      "solutionHint": "(a) Nếu $I = \\{0\\}$ thì $I = (0)$. Nếu $I \\neq \\{0\\}$, chọn $g(x) \\in I \\setminus \\{0\\}$ có bậc nhỏ nhất; với mọi $f \\in I$, chia Euclid $f = gq + r$ ($r=0$ hoặc $\\deg r < \\deg g$) $\\Rightarrow r = f - gq \\in I \\Rightarrow r = 0 \\Rightarrow I = (g)$. (b) Chuẩn $N(m+ni\\sqrt{3}) = m^2 + 3n^2$, $N(p) = 4$. Nếu $p = uv$ không khả nghịch thì $N(u) = N(v) = 2$, nhưng $m^2 + 3n^2 = 2$ vô nghiệm nguyên.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Chứng minh $\\mathbb{R}[x]$ là PID bằng phần tử bậc nhỏ nhất và phép chia Euclid."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Dùng chuẩn $N(m+ni\\sqrt{3})=m^2+3n^2$ và chứng minh $m^2+3n^2=2$ vô nghiệm nguyên."
        }
      ]
    },
    {
      "label": "Câu 4",
      "points": 2.0,
      "chapter": 6,
      "statement": "(a) Cho $A$ là một miền nguyên và $a \\in A$. Hãy cho biết khi nào ideal $I = (a, x)$ là một ideal chính của vành đa thức $A[x]$; (b) Giả sử $\\mathfrak{m}$ là một ideal cực đại bất kì của vành đa thức $\\mathbb{R}[x]$. Chứng minh rằng vành thương $\\mathbb{R}[x]/\\mathfrak{m}$ đẳng cấu với $\\mathbb{R}$ hoặc $\\mathbb{C}$.",
      "solutionHint": "(a) $I = (a, x)$ là ideal chính $\\Leftrightarrow a = 0$ (khi đó $I = (x)$) hoặc $a \\in U(A)$ khả nghịch (khi đó $I = (1) = A[x]$). Nếu $a \\neq 0$ và $a \\notin U(A)$: giả sử $(a, x) = (g(x))$, từ $g \\mid a$ suy ra $g = c \\in A$ hằng số, từ $c \\mid x$ suy ra $c$ khả nghịch $\\Rightarrow 1 \\in (a, x) \\Rightarrow 1 = af(0)$, mâu thuẫn! (b) Vì $\\mathbb{R}[x]$ là PID nên $\\mathfrak{m} = (p(x))$ với $p(x)$ bất khả quy trên $\\mathbb{R}$; suy ra $\\deg p = 1$ (cho thương $\\cong \\mathbb{R}$) hoặc $\\deg p = 2$ với $\\Delta < 0$ (cho thương $\\cong \\mathbb{C}$).",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Nêu và chứng minh đúng điều kiện $a = 0$ hoặc $a \\in U(A)$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Phân loại $\\mathfrak{m} = (p(x))$ với $\\deg p = 1$ (thương $\\cong \\mathbb{R}$) và $\\deg p = 2, \\Delta < 0$ (thương $\\cong \\mathbb{C}$)."
        }
      ]
    }
  ]
},
{
  "id": "exam-k73a-ca1",
  "title": "Đề Cuối kì K73 Hệ A (Ca 1)",
  "cohort": "K73 A",
  "term": "Cuối kì",
  "durationMin": 120,
  "totalPoints": 10,
  "notes": "Ma trận chuẩn 4 câu (1–3–4–2đ): Ước của 0 trong $\\mathbb{Z}_{12}$, nhóm ma trận affine $G/H \\cong \\mathbb{R}^*$, vành $\\mathbb{Z}[\\sqrt{10}]$ không Euclid và ideal cực đại / BCNN trong $\\mathbb{R}[x]$.",
  "questions": [
    {
      "label": "Câu 1",
      "points": 1.0,
      "chapter": 3,
      "statement": "Tìm tất cả các ước của $0$ trong vành $\\mathbb{Z}_{12}$ các lớp thặng dư modulo $12$.",
      "solutionHint": "Các ước của $0$ (khác $\\overline{0}$) trong $\\mathbb{Z}_{12}$ là các phần tử $\\overline{a} \\neq \\overline{0}$ thỏa $\\gcd(a, 12) > 1$: $\\{\\overline{2}, \\overline{3}, \\overline{4}, \\overline{6}, \\overline{8}, \\overline{9}, \\overline{10}\\}$ (7 phần tử).",
      "rubric": [
        {
          "part": "Tìm đủ 7 ước của 0",
          "pts": 1.0,
          "criteria": "Nêu điều kiện $\\gcd(a, 12) > 1$ (hoặc chỉ ra phần tử nhân bằng $\\overline{0}$) và liệt kê đủ 7 phần tử."
        }
      ]
    },
    {
      "label": "Câu 2",
      "points": 3.0,
      "chapter": 2,
      "statement": "Xét các tập hợp $G = \\left\\{\\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\mid a, b \\in \\mathbb{R},\\; a \\neq 0\\right\\}$ và $H = \\left\\{\\begin{pmatrix} 1 & b \\\\ 0 & 1 \\end{pmatrix} \\mid b \\in \\mathbb{R}\\right\\}$. Chứng minh rằng: (a) $G$ cùng với phép nhân ma trận là một nhóm; (b) $H$ là nhóm con chuẩn tắc của $G$; (c) Ánh xạ $\\varphi: G \\to \\mathbb{R}^*,\\; \\begin{pmatrix} a & b \\\\ 0 & 1 \\end{pmatrix} \\mapsto a$ là một toàn cấu nhóm.",
      "solutionHint": "(a) $G \\le GL_2(\\mathbb{R})$ bằng tiêu chuẩn $XY^{-1} \\in G$. (c) $\\varphi(XY) = ac = \\varphi(X)\\varphi(Y)$ và toàn ánh vì $\\varphi\\begin{pmatrix} a & 0 \\\\ 0 & 1 \\end{pmatrix} = a$. (b) $H = \\operatorname{Ker}(\\varphi) \\trianglelefteq G$.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Chứng minh $G \\le GL_2(\\mathbb{R})$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh $H \\trianglelefteq G$."
        },
        {
          "part": "Ý (c)",
          "pts": 1.0,
          "criteria": "Chứng minh $\\varphi$ là đồng cấu và toàn ánh."
        }
      ]
    },
    {
      "label": "Câu 3",
      "points": 4.0,
      "chapter": 5,
      "statement": "Cho tập $\\mathbb{Z}[\\sqrt{10}] = \\{a + b\\sqrt{10} \\mid a, b \\in \\mathbb{Z}\\}$. Chứng minh rằng: (a) $\\mathbb{Z}[\\sqrt{10}]$ là vành con của $\\mathbb{R}$; (b) $\\mathbb{Z}[\\sqrt{10}]$ là miền nguyên nhưng không phải trường; (c) Phần tử $2$ bất khả quy trong $\\mathbb{Z}[\\sqrt{10}]$; (d) Miền nguyên $\\mathbb{Z}[\\sqrt{10}]$ không phải là vành Euclid.",
      "solutionHint": "(a) Kiểm tra $1 \\in \\mathbb{Z}[\\sqrt{10}]$, đóng phép trừ và phép nhân. (b) Vành con của trường $\\mathbb{R}$ có $1$ nên là miền nguyên; không là trường vì $2$ không khả nghịch ($N(2) = 4 \\neq 1$). (c) Chuẩn $N(a+b\\sqrt{10}) = |a^2 - 10b^2| = 2 \\Rightarrow a^2 \\equiv \\pm 2 \\pmod 5$, vô nghiệm. (d) $2 \\mid (\\sqrt{10})^2$ nhưng $2 \\nmid \\sqrt{10}$, nên $2$ bất khả quy mà không nguyên tố $\\Rightarrow$ không Euclid.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Chứng minh $\\mathbb{Z}[\\sqrt{10}]$ là vành con của $\\mathbb{R}$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh miền nguyên và chỉ ra phần tử khác $0$ không khả nghịch (như $2$)."
        },
        {
          "part": "Ý (c)",
          "pts": 1.0,
          "criteria": "Chứng minh $a^2 - 10b^2 = \\pm 2$ vô nghiệm nguyên $\\Rightarrow 2$ bất khả quy."
        },
        {
          "part": "Ý (d)",
          "pts": 1.0,
          "criteria": "Chỉ ra $2$ không nguyên tố ($2 \\mid 10 = \\sqrt{10}\\cdot\\sqrt{10}$) $\\Rightarrow$ không Euclid."
        }
      ]
    },
    {
      "label": "Câu 4",
      "points": 2.0,
      "chapter": 6,
      "statement": "Cho $\\mathbb{R}[x]$ là vành đa thức một biến với hệ số thực. (a) Tìm tất cả các dạng ideal cực đại của $\\mathbb{R}[x]$; (b) Chứng minh rằng nếu $f_1, f_2, \\dots, f_n \\in \\mathbb{R}[x]$ nguyên tố cùng nhau từng đôi một thì bội chung nhỏ nhất của chúng liên kết với $f_1 f_2 \\cdots f_n$.",
      "solutionHint": "(a) $\\mathbb{R}[x]$ là PID nên mọi ideal cực đại có dạng $(p(x))$ với $p(x)$ bất khả quy trên $\\mathbb{R}$, tức là $(x - a)$ ($a \\in \\mathbb{R}$) hoặc $(x^2 + bx + c)$ với $b^2 - 4c < 0$. (b) Quy nạp theo $n$: với $n = 2$, từ $\\gcd(f_1, f_2) = 1$ tồn tại $uf_1 + vf_2 = 1$; nếu $f_1 \\mid M$ và $f_2 \\mid M$ thì $f_1 f_2 \\mid M$, nên $\\operatorname{lcm}(f_1, f_2) \\sim f_1 f_2$. Bước quy nạp dùng $\\gcd(f_1 \\cdots f_{k-1}, f_k) = 1$.",
      "rubric": [
        {
          "part": "Ý (a)",
          "pts": 1.0,
          "criteria": "Nêu đủ hai dạng $(x - a)$ và $(x^2 + bx + c)$ với $\\Delta < 0$."
        },
        {
          "part": "Ý (b)",
          "pts": 1.0,
          "criteria": "Chứng minh quy nạp theo $n$ dùng tính nguyên tố cùng nhau từng đôi một."
        }
      ]
    }
  ]
}
];
})();

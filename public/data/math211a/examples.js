/* MATH211A — Trụ cột 3: Ví dụ cơ bản & Phản ví dụ kinh điển (5 Chương I, II, III, V, VI) */
(function () {
  'use strict';
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.examples = [
  {
    "id": "exm-15",
    "chapter": 1,
    "kind": "basic",
    "title": "Ví dụ Quan hệ tương đương & Tập thương cơ bản",
    "prompt": "Cho 2 ví dụ đơn giản về quan hệ tương đương và mô tả tập thương tương ứng (trên $\\mathbb{Z}$ và trên $\\mathbb{C}$).",
    "example": "(1) Trên $\\mathbb{Z}$: quan hệ đồng dư modulo $n$ ($n \\ge 2$): $a \\equiv b \\pmod n \\Leftrightarrow n \\mid (a - b)$, tập thương là $\\mathbb{Z}_n = \\{\\bar{0}, \\bar{1}, \\dots, \\overline{n-1}\\}$. (2) Trên $\\mathbb{C}$: $z_1 \\sim z_2 \\Leftrightarrow |z_1| = |z_2|$, mỗi lớp tương đương là một đường tròn tâm $O$ bán kính $r \\ge 0$.",
    "proof": "Cả hai đều dễ kiểm tra 3 tiên đề phản xạ, đối xứng, bắc cầu. Với đồng dư mod $n$, mọi số nguyên chia cho $n$ đều có số dư duy nhất $r \\in \\{0, \\dots, n-1\\}$ nên có đúng $n$ lớp tương đương rời nhau. Với $|z_1|=|z_2|$, mỗi lớp ứng 1-1 với một bán kính $r \\in [0, +\\infty)$ nên $\\mathbb{C}/{\\sim} \\leftrightarrow [0, +\\infty)$."
  },
  {
    "id": "exm-01",
    "chapter": 1,
    "title": "Nửa nhóm có đơn vị trái & nghịch đảo phải nhưng KHÔNG là nhóm",
    "prompt": "Cho ví dụ một tập khác rỗng với phép toán hai ngôi kết hợp, có đơn vị trái và nghịch đảo phải nhưng KHÔNG phải là nhóm.",
    "example": "Tập $\\mathbb{R}^*$ với phép toán $a * b = |a|b$.",
    "proof": "Phép toán kết hợp vì $(a*b)*c = |a||b|c = a*(b*c)$. Số $e = 1$ là đơn vị trái ($1*b = b$) và với mọi $a \\in \\mathbb{R}^*$, $a' = \\dfrac{1}{|a|}$ thỏa $a * a' = |a|\\cdot\\dfrac{1}{|a|} = 1$ (nghịch đảo phải). Tuy nhiên không có đơn vị phải vì $(-1)*e = e \\neq -1$ với $e=1$, nên không phải nhóm.",
    "kind": "counterexample"
  },
  {
    "id": "exm-02",
    "chapter": 2,
    "title": "Nhóm Abel vô hạn, Nhóm Abel hữu hạn & Nhóm không Abel nhỏ nhất",
    "prompt": "Cho ví dụ: (a) một nhóm Abel hữu hạn và vô hạn; (b) nhóm không Abel có cấp nhỏ nhất.",
    "example": "(a) $(\\mathbb{Z}_n, +)$ (hữu hạn, cấp $n$) và $(\\mathbb{Z}, +)$ (vô hạn). (b) Nhóm đối xứng $S_3$ (cấp $6$).",
    "proof": "Mọi nhóm cấp $\\le 5$ đều Abel (cấp $1, 2, 3, 5$ là nguyên tố nên cyclic; cấp $4$ đẳng cấu $\\mathbb{Z}_4$ hoặc $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$). Trong $S_3$ (cấp $6$), $(1\\,2)(1\\,3) = (1\\,3\\,2) \\neq (1\\,2\\,3) = (1\\,3)(1\\,2)$ nên $S_3$ là nhóm không Abel nhỏ nhất.",
    "kind": "basic"
  },
  {
    "id": "exm-16",
    "chapter": 2,
    "kind": "basic",
    "title": "Ví dụ Nhóm cyclic hữu hạn và vô hạn",
    "prompt": "Cho ví dụ về: (a) một nhóm cyclic vô hạn; (b) hai nhóm cyclic hữu hạn cấp $n$ tiêu biểu.",
    "example": "(a) Nhóm cộng số nguyên $(\\mathbb{Z}, +) = \\langle 1 \\rangle = \\langle -1 \\rangle$. (b) Nhóm cộng các lớp thặng dư $(\\mathbb{Z}_n, +) = \\langle \\bar{1} \\rangle$ và nhóm nhân các căn bậc $n$ của đơn vị $\\Omega_n = \\left\\{e^{2k\\pi i/n} \\mid 0 \\le k < n\\right\\} = \\langle e^{2\\pi i/n} \\rangle$.",
    "proof": "Trong $(\\mathbb{Z}, +)$, mọi $m \\in \\mathbb{Z}$ đều viết được dưới dạng $m = m \\cdot 1$. Trong $(\\mathbb{Z}_n, +)$, các phần tử sinh chính là các lớp $\\bar{k}$ với $\\gcd(k, n) = 1$ (có đúng $\\varphi(n)$ phần tử sinh). Hơn nữa $\\mathbb{Z}_n \\cong \\Omega_n$ qua đẳng cấu $\\bar{k} \\mapsto e^{2k\\pi i/n}$."
  },
  {
    "id": "exm-17",
    "chapter": 2,
    "kind": "basic",
    "title": "Ví dụ Nhóm con chuẩn tắc & Nhóm thương đơn giản",
    "prompt": "Cho 3 ví dụ kinh điển về nhóm con chuẩn tắc $H \\trianglelefteq G$ và chỉ rõ nhóm thương $G/H$.",
    "example": "(1) $n\\mathbb{Z} \\trianglelefteq (\\mathbb{Z}, +)$ với $\\mathbb{Z}/n\\mathbb{Z} \\cong \\mathbb{Z}_n$. (2) Nhóm thay phiên $A_n \\trianglelefteq S_n$ ($n \\ge 2$) với $S_n/A_n \\cong (\\mathbb{Z}_2, +)$. (3) $\\operatorname{SL}_n(\\mathbb{R}) \\trianglelefteq \\operatorname{GL}_n(\\mathbb{R})$ với $\\operatorname{GL}_n(\\mathbb{R})/\\operatorname{SL}_n(\\mathbb{R}) \\cong (\\mathbb{R}^*, \\cdot)$.",
    "proof": "(1) $(\\mathbb{Z}, +)$ là nhóm Abel nên mọi nhóm con đều chuẩn tắc. (2) $[S_n : A_n] = 2$ (hoặc $A_n = \\operatorname{Ker}(\\operatorname{sgn})$) nên $A_n \\trianglelefteq S_n$. (3) Xét toàn cấu nhóm $\\det: \\operatorname{GL}_n(\\mathbb{R}) \\to \\mathbb{R}^*$, có $\\operatorname{Ker}(\\det) = \\operatorname{SL}_n(\\mathbb{R})$, áp dụng Định lí đẳng cấu thứ nhất suy ra ngay kết quả."
  },
  {
    "id": "exm-18",
    "chapter": 2,
    "kind": "basic",
    "title": "Ví dụ Đồng cấu nhóm & Đẳng cấu nhóm kinh điển",
    "prompt": "Cho ví dụ về: (a) một đẳng cấu giữa nhóm cộng và nhóm nhân; (b) một đồng cấu không đơn ánh nhưng toàn ánh.",
    "example": "(a) $\\exp: (\\mathbb{R}, +) \\to (\\mathbb{R}_{>0}, \\cdot),\\; x \\mapsto e^x$ là đẳng cấu nhóm. (b) $\\varphi: (\\mathbb{Z}, +) \\to (\\mathbb{Z}_n, +),\\; k \\mapsto \\bar{k}$ là toàn cấu với $\\operatorname{Ker}\\varphi = n\\mathbb{Z} \\neq \\{0\\}$.",
    "proof": "(a) $\\exp(x+y) = e^{x+y} = e^x e^y = \\exp(x)\\exp(y)$, và $\\exp$ là song ánh có ánh xạ ngược là $\\ln$. (b) $\\varphi(a+b) = \\overline{a+b} = \\bar{a} + \\bar{b}$, mọi lớp $\\bar{r} \\in \\mathbb{Z}_n$ đều là ảnh của $r \\in \\mathbb{Z}$, còn $\\operatorname{Ker}\\varphi = \\{k \\in \\mathbb{Z} \\mid n \\mid k\\} = n\\mathbb{Z}$."
  },
  {
    "id": "exm-03",
    "chapter": 2,
    "title": "Nhóm con KHÔNG chuẩn tắc & Tính không bắc cầu của $\\trianglelefteq$",
    "prompt": "Cho ví dụ: (a) một nhóm con không chuẩn tắc; (b) $K \\trianglelefteq H$ và $H \\trianglelefteq G$ nhưng $K \\ntrianglelefteq G$.",
    "example": "(a) $H = \\{e, (1\\,2)\\} \\le S_3$. (b) Trong $D_4$ (hoặc $S_4$): $K = \\{e, (1\\,2)(3\\,4)\\} \\trianglelefteq V_4 \\trianglelefteq A_4$ nhưng $K \\ntrianglelefteq A_4$.",
    "proof": "(a) $(1\\,3)(1\\,2)(1\\,3)^{-1} = (2\\,3) \\notin H$, nên $H \\ntrianglelefteq S_3$. (b) $V_4$ là nhóm Abel nên $K \\trianglelefteq V_4$, và $V_4 \\trianglelefteq A_4$ (đóng dưới liên hợp); nhưng $(1\\,2\\,3)(1\\,2)(3\\,4)(1\\,2\\,3)^{-1} = (2\\,3)(1\\,4) \\notin K$, nên $K \\ntrianglelefteq A_4$.",
    "kind": "counterexample"
  },
  {
    "id": "exm-04",
    "chapter": 2,
    "title": "Nhóm Abel vô hạn KHÔNG hữu hạn sinh",
    "prompt": "Cho ví dụ một nhóm Abel không hữu hạn sinh (và chứng minh vắn tắt).",
    "example": "Nhóm cộng các số hữu tỉ $(\\mathbb{Q}, +)$.",
    "proof": "Giả sử $\\mathbb{Q} = \\langle p_1/q_1, \\dots, p_n/q_n \\rangle$ và đặt $Q = q_1 \\cdots q_n$. Mọi phần tử sinh ra đều có dạng $m/Q$. Chọn số nguyên tố $p \\nmid Q$ thì $1/p \\notin \\langle S \\rangle$, mâu thuẫn!",
    "kind": "counterexample"
  },
  {
    "id": "exm-25",
    "chapter": 2,
    "kind": "counterexample",
    "title": "Nhóm không cyclic nhưng mọi nhóm con cấp hữu hạn đều cyclic",
    "prompt": "Tồn tại hay không một nhóm không phải là nhóm cyclic nhưng mọi nhóm con cấp hữu hạn của nó đều là nhóm cyclic? Hãy chỉ ra ví dụ và chứng minh.",
    "example": "Nhóm cộng các số hữu tỉ $(\\mathbb{Q}, +)$.",
    "proof": [
      "**Nhận xét:** Nhóm như vậy bắt buộc có cấp vô hạn (vì nếu hữu hạn thì chính bản thân nó là nhóm con cấp hữu hạn của nó, buộc phải cyclic — mâu thuẫn).",
      "**Chứng minh $(\\mathbb{Q}, +)$ không cyclic:** Giả sử phản chứng $\\mathbb{Q} = \\langle x \\rangle$ với $x = \\dfrac{p}{q} \\in \\mathbb{Q}$ ($p, q \\in \\mathbb{Z}, q \\neq 0$). Rõ ràng $x \\neq 0$ (nếu $x = 0$ thì $\\langle 0 \\rangle = \\{0\\} \\neq \\mathbb{Q}$).",
      "Khi đó mọi phần tử của $\\mathbb{Q}$ có dạng $kx = \\dfrac{kp}{q}$ ($k \\in \\mathbb{Z}$). Chọn $y = \\dfrac{p}{2q} \\in \\mathbb{Q}$; phương trình $\\dfrac{kp}{q} = \\dfrac{p}{2q} \\Leftrightarrow k = \\dfrac{1}{2} \\notin \\mathbb{Z}$ (vì $p \\neq 0$), mâu thuẫn.",
      "**Chứng minh mọi nhóm con cấp hữu hạn của $(\\mathbb{Q}, +)$ đều cyclic:** Giả sử $K \\le (\\mathbb{Q}, +)$ chứa một phần tử $x \\neq 0$.",
      "Khi đó $K$ chứa tập $\\{nx \\mid n \\in \\mathbb{Z}^+\\}$; vì $nx = mx \\Leftrightarrow (n - m)x = 0 \\Leftrightarrow n = m$ nên tập này vô hạn, suy ra $|K| = \\infty$.",
      "Do đó nhóm con cấp hữu hạn duy nhất của $(\\mathbb{Q}, +)$ là $\\{0\\} = \\langle 0 \\rangle$, hiển nhiên là nhóm cyclic."
    ],
    "thinkingNote": [
      "Đề yêu cầu 'không cyclic' nhưng 'mọi nhóm con hữu hạn đều cyclic': ý tưởng sắc nhất là chọn một nhóm không có phần tử xoắn nào ngoài đơn vị (mọi phần tử khác đơn vị đều có cấp vô hạn), khi đó nhóm con hữu hạn **duy nhất** là $\\{e\\}$!",
      "Nhóm $(\\mathbb{Z}, +)$ có tính chất đó nhưng lại cyclic; mở rộng lên $(\\mathbb{Q}, +)$ thì phá vỡ tính cyclic (thậm chí không hữu hạn sinh) mà vẫn giữ nguyên việc chỉ có duy nhất nhóm con hữu hạn $\\{0\\}$."
    ],
    "extension": [
      "**Biến thể đề thi hay gặp:** Nếu đổi đề thành *'không cyclic nhưng mọi nhóm con **thực sự** cấp hữu hạn đều cyclic'* thì nhóm có thể **hữu hạn**!",
      "Hai ví dụ hữu hạn kinh điển: (1) $(S_3, \\circ)$ cấp $6$ không cyclic (các phần tử chỉ có cấp $1, 2, 3$), mọi nhóm con thực sự có cấp $1, 2, 3$ (đều là $1$ hoặc nguyên tố nên cyclic); (2) $(\\mathbb{Z}_2 \\times \\mathbb{Z}_2, +)$ cấp $4$ không cyclic, mọi nhóm con thực sự có cấp $1$ hoặc $2$ (đều cyclic)."
    ]
  },
  {
    "id": "exm-26",
    "chapter": 2,
    "kind": "counterexample",
    "title": "Nhóm vô hạn $\\Omega = \\bigcup_{n=1}^{\\infty} \\Omega_n$ có mọi phần tử cấp hữu hạn nhưng không cyclic",
    "prompt": "Cho ví dụ một nhóm vô hạn mà **mọi** phần tử của nó đều có cấp hữu hạn, đồng thời chứng minh nhóm đó không phải là nhóm cyclic.",
    "example": "Nhóm các căn bậc $n$ của đơn vị $\\Omega = \\bigcup_{n=1}^{\\infty} \\Omega_n = \\{z \\in \\mathbb{C} \\mid \\exists n \\in \\mathbb{Z}^+: z^n = 1\\}$ với phép nhân số phức.",
    "proof": [
      "**$\\Omega$ là nhóm con của $(\\mathbb{C}^*, \\cdot)$:** Có $1 \\in \\Omega_1 \\subseteq \\Omega$. Nếu $z \\in \\Omega_m$ ($z^m = 1$) và $w \\in \\Omega_k$ ($w^k = 1$) thì $(zw^{-1})^{mk} = (z^m)^k / (w^k)^m = 1$, nên $zw^{-1} \\in \\Omega_{mk} \\subseteq \\Omega$.",
      "**Mọi phần tử đều có cấp hữu hạn:** Với mỗi $z \\in \\Omega$, tồn tại $n \\in \\mathbb{Z}^+$ sao cho $z^n = 1$, suy ra $\\operatorname{ord}(z) \\le n < \\infty$.",
      "**$\\Omega$ có cấp vô hạn:** Giả sử $|\\Omega| = m \\in \\mathbb{Z}^+$. Khi đó $\\Omega_{m+1} \\subseteq \\Omega$ có $|\\Omega_{m+1}| = m + 1 > m = |\\Omega|$, mâu thuẫn.",
      "**$\\Omega$ không cyclic:** Giả sử $\\Omega = \\langle z \\rangle$ với $z \\in \\Omega$. Khi đó $z \\in \\Omega_k$ với một $k \\in \\mathbb{Z}^+$ nào đó, nên $z^k = 1 \\Rightarrow |\\Omega| = \\operatorname{ord}(z) \\le k < \\infty$, mâu thuẫn với $|\\Omega| = \\infty$."
    ],
    "thinkingNote": [
      "Một nhóm cyclic vô hạn bất kỳ đều đẳng cấu với $(\\mathbb{Z}, +)$, nơi **không có phần tử nào khác đơn vị có cấp hữu hạn**. Ngược lại, trong $\\Omega = \\bigcup \\Omega_n$, *mọi* phần tử đều có cấp hữu hạn nhưng cấp của chúng không bị chặn trên — nên một phần tử duy nhất không bao giờ sinh nổi toàn bộ nhóm!"
    ]
  },
  {
    "id": "exm-27",
    "chapter": 2,
    "kind": "counterexample",
    "title": "Hai nhóm cấp 4 không đẳng cấu ($\\mathbb{Z}_4 \\not\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$) và $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$",
    "prompt": "Hai nhóm có cùng cấp $4$ có nhất thiết đẳng cấu với nhau không? Xét đẳng cấu giữa $\\mathbb{Z}_4$, $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ và nhóm nhân $\\mathbb{Z}_8^*$.",
    "example": "Không nhất thiết đẳng cấu: $\\mathbb{Z}_4 \\not\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$, trong khi $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$.",
    "proof": [
      "**Chứng minh $\\mathbb{Z}_4 \\not\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$:** Trong $\\mathbb{Z}_4$, phần tử $\\bar{1}$ có cấp $4$.",
      "Trong $\\mathbb{Z}_2 \\times \\mathbb{Z}_2 = \\{(\\bar{0},\\bar{0}), (\\bar{1},\\bar{0}), (\\bar{0},\\bar{1}), (\\bar{1},\\bar{1})\\}$, phần tử trung hòa $(\\bar{0},\\bar{0})$ có cấp $1$ và cả $3$ phần tử khác đơn vị đều có cấp $2$ (không có phần tử cấp $4$).",
      "Vì đẳng cấu nhóm bảo toàn cấp phần tử, $\\mathbb{Z}_4 \\not\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$.",
      "**Chứng minh $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$:** Ta có $\\mathbb{Z}_8^* = \\{\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}\\}$ với phép nhân modulo $8$; $\\bar{1}$ là đơn vị (cấp $1$), còn $\\bar{3}^2 = \\bar{5}^2 = \\bar{7}^2 = \\bar{1}$ (cả $3$ phần tử khác đơn vị đều có cấp $2$, và $\\bar{3}\\cdot\\bar{5} = \\bar{7}$).",
      "Xét song ánh $\\varphi: \\mathbb{Z}_8^* \\to \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ xác định bởi $\\varphi(\\bar{1}) = (\\bar{0},\\bar{0})$, $\\varphi(\\bar{3}) = (\\bar{1},\\bar{0})$, $\\varphi(\\bar{5}) = (\\bar{0},\\bar{1})$, $\\varphi(\\bar{7}) = (\\bar{1},\\bar{1})$.",
      "Kiểm tra bảng nhân: $\\varphi(\\bar{3}\\cdot\\bar{5}) = \\varphi(\\bar{7}) = (\\bar{1},\\bar{1}) = \\varphi(\\bar{3}) + \\varphi(\\bar{5})$ (và tương tự mọi cặp khác, do cả hai nhóm đều giao hoán và mọi phần tử khác đơn vị đều có bình phương bằng đơn vị). Vậy $\\varphi$ là đẳng cấu nhóm."
    ],
    "extension": [
      "Phân loại nhóm cấp $4$: sai khác đẳng cấu, chỉ có đúng **2 nhóm cấp 4** là $\\mathbb{Z}_4$ (cyclic) và $V_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ (không cyclic). Nhóm $\\mathbb{Z}_{12}^* = \\{\\bar{1}, \\bar{5}, \\bar{7}, \\overline{11}\\}$ cũng đẳng cấu với $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$, còn $\\mathbb{Z}_5^* \\cong \\mathbb{Z}_4$ và $\\mathbb{Z}_{10}^* \\cong \\mathbb{Z}_4$."
    ]
  },
  {
    "id": "exm-19",
    "chapter": 3,
    "kind": "basic",
    "title": "Ví dụ Trường có đặc số $p$ (Trường đặc số $k$)",
    "prompt": "Cho ví dụ về: (a) trường hữu hạn có đặc số nguyên tố $p$; (b) trường hữu hạn đặc số $2$ có $4$ phần tử; (c) trường vô hạn có đặc số $p$. Có tồn tại trường có đặc số $k = 6$ không?",
    "example": "(a) Trường $\\mathbb{Z}_p$ với $p$ nguyên tố (VD: $\\mathbb{Z}_2, \\mathbb{Z}_3, \\mathbb{Z}_5$) có $\\operatorname{char}(\\mathbb{Z}_p) = p$. (b) Trường $\\mathbb{F}_4 = \\mathbb{Z}_2[x]/(x^2+x+1)$ có $4$ phần tử và đặc số $2$. (c) Trường các phân thức hữu tỉ $\\mathbb{Z}_p(x)$ là trường vô hạn có đặc số $p$. Không tồn tại trường có đặc số $6$.",
    "proof": "Đặc số của mọi miền nguyên (và do đó mọi trường) chỉ có thể là $0$ hoặc một số nguyên tố $p$: nếu $\\operatorname{char}(K) = mn$ ($1 < m, n < k$) thì $(m \\cdot 1)(n \\cdot 1) = (mn) \\cdot 1 = 0$, mâu thuẫn vì trường không có ước của $0$. Trong $\\mathbb{Z}_2[x]$, đa thức $x^2+x+1$ bậc $2$ vô nghiệm nên bất khả quy, suy ra $\\mathbb{Z}_2[x]/(x^2+x+1)$ là trường có $2^2 = 4$ phần tử và đặc số $2$."
  },
  {
    "id": "exm-20",
    "chapter": 3,
    "kind": "basic",
    "title": "Ví dụ Vành có đặc số $k$ bất kỳ & Vành thỏa mãn $x^2 = x$",
    "prompt": "Cho ví dụ về: (a) vành có đơn vị với đặc số $k$ bất kỳ ($k \\ge 2$, kể cả hợp số); (b) vành thỏa mãn $x^2 = x$ với mọi phần tử $x$.",
    "example": "(a) Vành lớp thặng dư $(\\mathbb{Z}_k, +, \\cdot)$ có đặc số đúng bằng $k$ (VD: $\\operatorname{char}(\\mathbb{Z}_6) = 6$, $\\operatorname{char}(\\mathbb{Z}_{12}) = 12$). (b) Vành $\\mathbb{Z}_2$ hoặc tích trực tiếp $\\mathbb{Z}_2^n$ (hoặc tập lũy thừa $\\mathcal{P}(X)$ với phép cộng đối xứng $\\Delta$ và phép giao $\\cap$) đều thỏa mãn $x^2 = x$ với mọi phần tử $x$.",
    "proof": "(a) Trong $\\mathbb{Z}_k$, phần tử đơn vị $\\bar{1}$ có cấp cộng đúng bằng $k$ nên $\\operatorname{char}(\\mathbb{Z}_k) = k$ (khi $k$ là hợp số, $\\mathbb{Z}_k$ có ước của $0$ nên không phải miền nguyên/trường). (b) Trong $\\mathbb{Z}_2^n$, mỗi tọa độ thuộc $\\{0, 1\\}$ đều thỏa $x^2 = x$, đồng thời mọi vành thỏa mãn $x^2 = x$ ($\\forall x$) đều giao hoán và có đặc số $2$."
  },
  {
    "id": "exm-21",
    "chapter": 3,
    "kind": "basic",
    "title": "Ví dụ Ideal, Ideal nguyên tố & Ideal cực đại cơ bản",
    "prompt": "Cho ví dụ đơn giản trong $\\mathbb{Z}$ và $\\mathbb{R}[x]$ về: (a) ideal không nguyên tố; (b) ideal nguyên tố không cực đại; (c) ideal cực đại.",
    "example": "(a) $6\\mathbb{Z}$ là ideal của $\\mathbb{Z}$ nhưng không nguyên tố ($2 \\cdot 3 \\in 6\\mathbb{Z}$ mà $2, 3 \\notin 6\\mathbb{Z}$). (b) $(0)$ là ideal nguyên tố của $\\mathbb{Z}$ (vì $\\mathbb{Z}/(0) \\cong \\mathbb{Z}$ là miền nguyên) nhưng không cực đại. (c) $p\\mathbb{Z}$ ($p$ nguyên tố) cực đại trong $\\mathbb{Z}$; $(x^2+1)$ cực đại trong $\\mathbb{R}[x]$.",
    "proof": "Áp dụng tiêu chuẩn thương: $\\mathbb{Z}/p\\mathbb{Z} \\cong \\mathbb{Z}_p$ là trường nên $p\\mathbb{Z}$ cực đại; $\\mathbb{R}[x]/(x^2+1) \\cong \\mathbb{C}$ là trường nên $(x^2+1)$ cực đại. Ngược lại $\\mathbb{Z}/6\\mathbb{Z} = \\mathbb{Z}_6$ có ước của $0$ ($\\bar{2}\\cdot\\bar{3} = \\bar{0}$) nên $6\\mathbb{Z}$ không nguyên tố."
  },
  {
    "id": "exm-05",
    "chapter": 3,
    "title": "Vành giao hoán có ước của $0$ & Vành không giao hoán",
    "prompt": "Cho ví dụ: (a) vành giao hoán có đơn vị nhưng không là miền nguyên; (b) vành có đơn vị không giao hoán.",
    "example": "(a) Vành $\\mathbb{Z}_6$ (hoặc $\\mathbb{Z} \\times \\mathbb{Z}$). (b) Vành ma trận vuông $M_2(\\mathbb{R})$.",
    "proof": "(a) Trong $\\mathbb{Z}_6$, $\\bar{2} \\neq \\bar{0}$ và $\\bar{3} \\neq \\bar{0}$ nhưng $\\bar{2} \\cdot \\bar{3} = \\bar{0}$, nên $\\mathbb{Z}_6$ có ước của $0$. (b) Trong $M_2(\\mathbb{R})$, tích hai ma trận nói chung không giao hoán ($AB \\neq BA$).",
    "kind": "counterexample"
  },
  {
    "id": "exm-06",
    "chapter": 3,
    "title": "Miền nguyên KHÔNG phải Trường (và vai trò giả thiết hữu hạn)",
    "prompt": "Cho ví dụ một miền nguyên không phải trường. Có tồn tại miền nguyên hữu hạn không phải trường không?",
    "example": "Vành số nguyên $\\mathbb{Z}$ (hoặc vành đa thức $\\mathbb{R}[x]$). KHÔNG tồn tại miền nguyên hữu hạn không phải trường.",
    "proof": "$\\mathbb{Z}$ là vành giao hoán có đơn vị $1 \\neq 0$, không có ước của $0$, nhưng $2 \\neq 0$ không có nghịch đảo nhân trong $\\mathbb{Z}$. Mọi miền nguyên hữu hạn đều là trường.",
    "kind": "counterexample"
  },
  {
    "id": "exm-07",
    "chapter": 3,
    "title": "Ideal nguyên tố KHÔNG cực đại & Ideal cực đại KHÔNG chính trong $\\mathbb{Z}[x]$",
    "prompt": "Trong $\\mathbb{Z}[x]$, hãy chỉ ra: (a) một ideal nguyên tố khác $(0)$ nhưng không cực đại; (b) một ideal cực đại nhưng không phải ideal chính.",
    "example": "(a) $P = (x)$. (b) $M = (x, 3) = \\{f(x) \\in \\mathbb{Z}[x] \\mid 3 \\mid f(0)\\}$.",
    "proof": "(a) $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$ là miền nguyên nhưng không phải trường, nên $(x)$ nguyên tố nhưng không cực đại (vì $(x) \\subsetneq (x, 3) \\subsetneq \\mathbb{Z}[x]$). (b) $\\mathbb{Z}[x]/(x, 3) \\cong \\mathbb{Z}_3$ (trường) $\\Rightarrow (x, 3)$ cực đại. Nếu $(x, 3) = (d)$ thì $d \\mid 3 \\Rightarrow d = \\pm 1$ hoặc $\\pm 3$; cả hai đều vô lí ($1 \\notin (x,3)$ và $3 \\nmid x$).",
    "kind": "counterexample"
  },
  {
    "id": "exm-28",
    "chapter": 3,
    "kind": "counterexample",
    "title": "Tích hai ideal cực đại phân biệt $IJ = I \\cap J$ nhưng KHÔNG là ideal nguyên tố",
    "prompt": "Cho $I, J$ là hai ideal cực đại phân biệt của vành giao hoán có đơn vị $A$. Khi đó $IJ = I \\cap J$, nhưng $IJ$ có phải là ideal nguyên tố của $A$ không?",
    "example": "**KHÔNG** bao giờ là ideal nguyên tố. Ví dụ cụ thể trong $\\mathbb{Z}$: lấy $I = 2\\mathbb{Z}$ và $J = 3\\mathbb{Z}$ là hai ideal cực đại phân biệt, khi đó $IJ = I \\cap J = 6\\mathbb{Z}$ không phải ideal nguyên tố ($2 \\cdot 3 \\in 6\\mathbb{Z}$ nhưng $2, 3 \\notin 6\\mathbb{Z}$).",
    "proof": [
      "**Chứng minh tổng quát trong mọi vành giao hoán có đơn vị $A$:** Vì $I$ và $J$ là hai ideal cực đại phân biệt nên $I \\not\\subseteq J$ và $J \\not\\subseteq I$ (nếu $I \\subseteq J \\subsetneq A$ thì do $I$ cực đại suy ra $I = J$, vô lí).",
      "Do đó tồn tại $a \\in I \\setminus J$ và $b \\in J \\setminus I$.",
      "Xét tích $ab$: vì $a \\in I, b \\in J$ nên $ab \\in IJ$.",
      "Tuy nhiên $a \\notin J \\Rightarrow a \\notin I \\cap J = IJ$, và $b \\notin I \\Rightarrow b \\notin I \\cap J = IJ$.",
      "Vậy tồn tại $a, b \\in A$ sao cho $ab \\in IJ$ nhưng $a \\notin IJ$ và $b \\notin IJ$, chứng tỏ $IJ$ **không** là ideal nguyên tố."
    ],
    "thinkingNote": [
      "Tại sao lại chọn $a \\in I \\setminus J$ và $b \\in J \\setminus I$? Vì muốn phá định nghĩa ideal nguyên tố của $IJ = I \\cap J$, ta cần $ab \\in IJ$ (chỉ cần $a \\in I$ và $b \\in J$), đồng thời $a \\notin I \\cap J$ (cần $a \\notin J$) và $b \\notin I \\cap J$ (cần $b \\notin I$)."
    ]
  },
  {
    "id": "exm-29",
    "chapter": 3,
    "kind": "counterexample",
    "title": "Trường con $\\mathbb{Q}[\\sqrt{5}]$ của $\\mathbb{R}$ nhưng KHÔNG là ideal của $\\mathbb{R}$",
    "prompt": "Tập $\\mathbb{Q}[\\sqrt{5}] = \\{a + b\\sqrt{5} \\mid a, b \\in \\mathbb{Q}\\}$ là trường con của $\\mathbb{R}$, vậy nó có phải là một ideal của $\\mathbb{R}$ không?",
    "example": "**KHÔNG** là ideal của $\\mathbb{R}$.",
    "proof": [
      "**Cách 1 (Phản ví dụ trực tiếp):** Lấy $x = 1 \\in \\mathbb{Q}[\\sqrt{5}]$ và $r = \\sqrt{2} \\in \\mathbb{R}$.",
      "Ta có $r \\cdot x = \\sqrt{2} \\notin \\mathbb{Q}[\\sqrt{5}]$ (vì nếu $\\sqrt{2} = a + b\\sqrt{5}$ với $a, b \\in \\mathbb{Q}$ thì $2 = a^2 + 5b^2 + 2ab\\sqrt{5}$; nếu $ab \\neq 0$ suy ra $\\sqrt{5} \\in \\mathbb{Q}$ vô lí, còn nếu $a = 0$ hoặc $b = 0$ thì $\\sqrt{2/5} \\in \\mathbb{Q}$ hoặc $\\sqrt{2} \\in \\mathbb{Q}$, đều vô lí).",
      "Suy ra $\\mathbb{Q}[\\sqrt{5}]$ vi phạm tính hấp thụ nên không là ideal của $\\mathbb{R}$.",
      "**Cách 2 (Cực ngắn bằng tính chất trường):** Vì $\\mathbb{R}$ là một trường nên $\\mathbb{R}$ chỉ có đúng hai ideal là $\\{0\\}$ và $\\mathbb{R}$. Mà $\\{0\\} \\subsetneq \\mathbb{Q}[\\sqrt{5}] \\subsetneq \\mathbb{R}$, nên $\\mathbb{Q}[\\sqrt{5}]$ không thể là ideal của $\\mathbb{R}$!"
    ],
    "thinkingNote": [
      "Mẹo nhớ cực nhanh cho các bài 'vành con/trường con $K$ của trường $F$ có là ideal của $F$ không?': hễ $1 \\in I$ mà $I$ là ideal của $F$ thì $I = F$ ngay lập tức! Vì $\\mathbb{Q}[\\sqrt{5}]$ chứa $1$ nhưng $\\neq \\mathbb{R}$ (chẳng hạn $\\pi \\notin \\mathbb{Q}[\\sqrt{5}]$), nó không bao giờ là ideal của $\\mathbb{R}$."
    ]
  },
  {
    "id": "exm-08",
    "chapter": 5,
    "title": "Vành Euclid (ED) kinh điển không phải Trường",
    "prompt": "Cho ví dụ 3 vành Euclid (do đó là PID và UFD) không phải trường.",
    "example": "$\\mathbb{Z}$, vành số nguyên Gauss $\\mathbb{Z}[i]$, và vành đa thức $K[x]$ trên một trường $K$ (cùng với $\\mathbb{Z}[\\sqrt{2}], \\mathbb{Z}[i\\sqrt{2}], \\mathbb{Z}[\\sqrt{3}]$).",
    "proof": "$\\mathbb{Z}$ là ED với chuẩn $|a|$; $\\mathbb{Z}[i]$ là ED với $N(a+bi) = a^2 + b^2$; $K[x]$ là ED với bậc $\\deg(f)$. Cả ba đều có phần tử khác $0$ không khả nghịch (như $2, 1+i, x$) nên không phải trường.",
    "kind": "basic"
  },
  {
    "id": "exm-22",
    "chapter": 5,
    "kind": "basic",
    "title": "Ví dụ Vành Euclid (ED) đơn giản nhất",
    "prompt": "Cho 4 ví dụ tiêu biểu và dễ nhớ nhất về Vành Euclid (ED) kèm theo hàm chuẩn Euclid $\\delta$ tương ứng.",
    "example": "(1) Vành số nguyên $\\mathbb{Z}$ với $\\delta(a) = |a|$. (2) Vành đa thức một biến $K[x]$ trên một trường $K$ với $\\delta(f) = \\deg(f)$. (3) Mọi trường $K$ đều là vành Euclid với $\\delta(a) = 1$ ($\\forall a \\neq 0$). (4) Vành số nguyên Gauss $\\mathbb{Z}[i]$ với $N(a+bi) = a^2+b^2$.",
    "proof": "(1) Phép chia có dư trong $\\mathbb{Z}$: $a = bq + r$ với $0 \\le r < |b|$. (2) Phép chia đa thức trên trường $K$: $f = gq + r$ với $r = 0$ hoặc $\\deg r < \\deg g$. (3) Trong trường $K$, với mọi $b \\neq 0$ ta luôn chia hết $a = b(b^{-1}a) + 0$. (4) Với $\\alpha, \\beta \\in \\mathbb{Z}[i], \\beta \\neq 0$, làm tròn phần thực và phần ảo của $\\alpha/\\beta$ tới số nguyên gần nhất cho $q \\in \\mathbb{Z}[i]$ thỏa $N(\\alpha - \\beta q) \\le \\dfrac{1}{2}N(\\beta) < N(\\beta)$."
  },
  {
    "id": "exm-23",
    "chapter": 5,
    "kind": "basic",
    "title": "Ví dụ Vành chính (PID) và Vành Gauss (UFD) cơ bản",
    "prompt": "Nêu các ví dụ cơ bản dễ nhớ về Vành chính (PID) và Vành nhân tử hóa duy nhất (UFD).",
    "example": "(1) Các PID cơ bản: $\\mathbb{Z}$, $\\mathbb{Z}[i]$, $\\mathbb{Z}[\\sqrt{2}]$, và $K[x]$ với $K$ là trường ($\\mathbb{Q}[x], \\mathbb{R}[x], \\mathbb{C}[x], \\mathbb{Z}_p[x]$). (2) Các UFD cơ bản: mọi PID ở trên, cùng với $\\mathbb{Z}[x]$ và $K[x, y]$ (là UFD nhưng KHÔNG phải PID).",
    "proof": "Mọi vành Euclid đều là PID (lấy phần tử khác $0$ có chuẩn $\\delta$ nhỏ nhất trong ideal $I \\neq (0)$ làm phần tử sinh của $I$), và mọi PID đều là UFD. Theo Định lí Gauss, nếu $A$ là UFD thì $A[x]$ cũng là UFD, nên $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x, y] = (\\mathbb{Q}[x])[y]$ là UFD."
  },
  {
    "id": "exm-09",
    "chapter": 5,
    "title": "Miền nguyên KHÔNG phải UFD / PID / ED: $\\mathbb{Z}[i\\sqrt{5}]$",
    "prompt": "Cho ví dụ một miền nguyên không phải UFD (và hai phần tử không có $\\gcd$).",
    "example": "Vành $\\mathbb{Z}[i\\sqrt{5}]$, với phân tích $6 = 2 \\cdot 3 = (1 + i\\sqrt{5})(1 - i\\sqrt{5})$.",
    "proof": "Với $N(a+bi\\sqrt{5}) = a^2 + 5b^2$, không có phần tử nào có chuẩn $2$ hay $3$, nên $2, 3, 1\\pm i\\sqrt{5}$ đều bất khả quy và đôi một không liên kết. Hơn nữa $6$ và $2 + 2i\\sqrt{5}$ có các ước chung tối đại là $2$ và $1+i\\sqrt{5}$ không chia hết nhau nên không có $\\gcd$.",
    "kind": "counterexample"
  },
  {
    "id": "exm-10",
    "chapter": 5,
    "title": "Miền nguyên KHÔNG phải ED / UFD: $\\mathbb{Z}[i\\sqrt{3}]$, $\\mathbb{Z}[\\sqrt{10}]$, $\\mathbb{Z}[3i]$",
    "prompt": "Liệt kê các phân tích phản chứng chuẩn cho 3 vành bậc hai hay ra trong đề CLC: $\\mathbb{Z}[i\\sqrt{3}]$, $\\mathbb{Z}[\\sqrt{10}]$ và $\\mathbb{Z}[3i]$.",
    "example": "(1) $\\mathbb{Z}[i\\sqrt{3}]$: $4 = 2 \\cdot 2 = (1+i\\sqrt{3})(1-i\\sqrt{3})$. (2) $\\mathbb{Z}[\\sqrt{10}]$: $6 = 2 \\cdot 3 = (4+\\sqrt{10})(4-\\sqrt{10})$. (3) $\\mathbb{Z}[3i]$: $10 = 2 \\cdot 5 = (1+3i)(1-3i)$.",
    "proof": "Cả 3 trường hợp đều kiểm tra nhanh bằng chuẩn $N(\\alpha)$: trong $\\mathbb{Z}[i\\sqrt{3}]$ không có phần tử chuẩn $2$; trong $\\mathbb{Z}[\\sqrt{10}]$ không có phần tử chuẩn $2$ hay $3$ (xét mod $5$); trong $\\mathbb{Z}[3i]$ không có phần tử chuẩn $2$ hay $5$. Do đó các nhân tử đều bất khả quy và không liên kết $\\Rightarrow$ không là UFD, không là PID, không là ED.",
    "kind": "counterexample"
  },
  {
    "id": "exm-11",
    "chapter": 5,
    "title": "Vành chính (PID) nhưng KHÔNG phải Vành Euclid (ED)",
    "prompt": "Có tồn tại vành chính (PID) nhưng không phải vành Euclid (ED) không? Nêu ví dụ kinh điển.",
    "example": "Vành $\\mathbb{Z}\\left[\\dfrac{1 + i\\sqrt{19}}{2}\\right]$.",
    "proof": "Đây là ví dụ kinh điển chứng minh bao hàm $\\text{ED} \\subsetneq \\text{PID}$ là thực sự: vành này chứng minh được là PID (mọi ideal đều chính) nhưng không tồn tại hàm chuẩn Euclid nào trên nó (vì chỉ có 2 đơn vị $\\pm 1$ và không có phần tử nào có thương đủ nhỏ để phép chia Euclid xảy ra).",
    "kind": "counterexample"
  },
  {
    "id": "exm-24",
    "chapter": 6,
    "kind": "basic",
    "title": "Ví dụ Đa thức bất khả quy cơ bản trên $\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\mathbb{Z}_p$",
    "prompt": "Cho ví dụ minh họa sự phụ thuộc của tính bất khả quy vào trường hệ số $K$ (trên $\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$ và $\\mathbb{Z}_2$).",
    "example": "(1) $f(x) = x^2 - 2$: bất khả quy trên $\\mathbb{Q}[x]$, nhưng khả quy trên $\\mathbb{R}[x]$ ($x^2-2 = (x-\\sqrt{2})(x+\\sqrt{2})$). (2) $g(x) = x^2 + 1$: bất khả quy trên $\\mathbb{R}[x]$, nhưng khả quy trên $\\mathbb{C}[x]$ ($x^2+1 = (x-i)(x+i)$). (3) $h(x) = x^2 + x + 1$: bất khả quy trên $\\mathbb{Z}_2[x]$ (vì $h(0)=h(1)=1 \\neq 0$). (4) $p(x) = x^3 + 2x + 2$: bất khả quy trên $\\mathbb{Q}[x]$ theo Eisenstein với $p=2$.",
    "proof": "Với đa thức bậc $2$ hoặc $3$ trên trường $K$, đa thức bất khả quy khi và chỉ khi nó vô nghiệm trong $K$. Trên $\\mathbb{C}[x]$, chỉ các đa thức bậc $1$ mới bất khả quy; trên $\\mathbb{R}[x]$, các đa thức bất khả quy là bậc $1$ và bậc $2$ có $\\Delta < 0$."
  },
  {
    "id": "exm-12",
    "chapter": 6,
    "title": "Vành nhân tử hoá duy nhất (UFD) nhưng KHÔNG phải PID",
    "prompt": "Cho ví dụ hai vành là UFD nhưng KHÔNG phải PID (và giải thích nhanh).",
    "example": "$\\mathbb{Z}[x]$ và $K[x, y]$ (với $K$ là trường, chẳng hạn $\\mathbb{Q}[x, y]$ hay $\\mathbb{R}[x, y]$).",
    "proof": "Theo Định lí Gauss, $A$ UFD $\\Rightarrow A[x]$ UFD, nên $\\mathbb{Z}[x]$ và $K[x,y]$ đều là UFD. Tuy nhiên $A[x]$ là PID $\\Leftrightarrow A$ là trường; do $\\mathbb{Z}$ và $K[x]$ đều không phải trường nên $\\mathbb{Z}[x]$ (chứa ideal không chính $(x, 2)$) và $K[x, y]$ (chứa ideal không chính $(x, y)$) đều KHÔNG phải PID.",
    "kind": "counterexample"
  },
  {
    "id": "exm-13",
    "chapter": 6,
    "title": "Đa thức bậc $2$ có tới $4$ nghiệm phân biệt (vành có ước của $0$)",
    "prompt": "Cho ví dụ một vành giao hoán có đơn vị $A$ và đa thức bậc $2$ trong $A[x]$ có nhiều hơn $2$ nghiệm.",
    "example": "$f(x) = x^2 - \\bar{1} \\in \\mathbb{Z}_8[x]$ có $4$ nghiệm: $\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}$.",
    "proof": "Kiểm tra trực tiếp: $\\bar{1}^2 = \\bar{3}^2 = \\bar{5}^2 = \\bar{7}^2 = \\bar{1}$ trong $\\mathbb{Z}_8$. Không mâu thuẫn với định lí số nghiệm tối đa vì $\\mathbb{Z}_8$ có ước của $0$ ($\\bar{2} \\cdot \\bar{4} = \\bar{0}$), không phải miền nguyên.",
    "kind": "counterexample"
  },
  {
    "id": "exm-14",
    "chapter": 6,
    "title": "Đa thức bậc $4$ vô nghiệm thực nhưng KHẢ QUY trên $\\mathbb{Q}[x]$",
    "prompt": "Cho ví dụ một đa thức trên $\\mathbb{Q}[x]$ không có nghiệm thực nào (do đó vô nghiệm hữu tỉ) nhưng vẫn khả quy trên $\\mathbb{Q}[x]$.",
    "example": "$f(x) = x^4 + 4$ (hoặc $(x^2 + 1)(x^2 + 2)$).",
    "proof": "Dùng hằng đẳng thức Sophie Germain: $x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2) \\in \\mathbb{Q}[x]$. Cả hai nhân tử đều vô nghiệm thực nhưng $f$ vẫn tách được thành tích hai đa thức bậc $2$ trên $\\mathbb{Q}[x]$.",
    "kind": "counterexample"
  }
];
})();

/* MATH211A — Trụ cột 1: Khái niệm & Định lí cốt lõi (5 Chương I, II, III, V, VI) */
(function () {
  'use strict';
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.math211a = window.QUIZ_DATA.math211a || {};
  window.QUIZ_DATA.math211a.concepts = [
  {
    "id": "c1-equiv-quotient",
    "chapter": 1,
    "title": "Quan hệ tương đương và Tập thương $X/{\\sim}$",
    "type": "definition",
    "statement": "Quan hệ hai ngôi $\\sim$ trên tập $X \\neq \\varnothing$ là **quan hệ tương đương** nếu thỏa mãn 3 tiên đề: (1) Phản xạ: $x \\sim x$; (2) Đối xứng: $x \\sim y \\Rightarrow y \\sim x$; (3) Bắc cầu: $x \\sim y, y \\sim z \\Rightarrow x \\sim z$. Lớp tương đương của $x$ là $\\bar{x} = \\{y \\in X \\mid y \\sim x\\}$, và tập các lớp tương đương gọi là **tập thương** $X/{\\sim}$.",
    "intuition": "Quan hệ tương đương phân hoạch $X$ thành các 'ngăn' rời nhau đôi một (hai lớp hoặc trùng nhau hoặc rời nhau). Tập thương $X/{\\sim}$ là việc 'gộp' mỗi ngăn thành một phần tử mới.",
    "keyProofIdea": "Khi mô tả $X/{\\sim}$ (ví dụ $\\mathbb{C}/{\\sim}$ với $x \\sim y \\Leftrightarrow x - y \\in \\mathbb{R}$), viết $x = a + bi$ rồi chỉ ra $\\bar{x} = \\{t + bi \\mid t \\in \\mathbb{R}\\}$ là đường thẳng nằm ngang song song trục thực ứng với phần ảo $b$ duy nhất.",
    "counterexample": "Quan hệ chia hết $a \\mid b$ trên $\\mathbb{Z}$ là phản xạ, bắc cầu nhưng không đối xứng ($2 \\mid 4$ nhưng $4 \\nmid 2$) nên không phải quan hệ tương đương.",
    "textbookRef": "Chương I, §3 (Quan hệ hai ngôi — Quan hệ tương đương)"
  },
  {
    "id": "c1-maps-canonical",
    "chapter": 1,
    "title": "Ánh xạ, Đơn/Toàn/Song ánh và Phân tách chính tắc",
    "type": "theorem",
    "statement": "Mọi ánh xạ $f: X \\to Y$ đều sinh ra quan hệ tương đương $x_1 \\sim_f x_2 \\Leftrightarrow f(x_1) = f(x_2)$ và phân tách thành $f = \\iota \\circ \\bar{f} \\circ \\pi$, trong đó $\\pi: X \\to X/{\\sim_f}$ là toàn ánh chính tắc, $\\bar{f}: X/{\\sim_f} \\to \\operatorname{Im} f$ là **song ánh** xác định bởi $\\bar{f}(\\bar{x}) = f(x)$, và $\\iota: \\operatorname{Im} f \\hookrightarrow Y$ là đơn ánh chính tắc.",
    "intuition": "Đây là 'bản phác thảo tập hợp' đứng sau Định lí đẳng cấu thứ nhất cho cả Nhóm và Vành: bỏ đi phần dư thừa bị gộp về cùng một ảnh, ta thu được song ánh.",
    "keyProofIdea": "Kiểm tra tính xác định tốt (well-defined) của $\\bar{f}$: $\\bar{x}_1 = \\bar{x}_2 \\Leftrightarrow f(x_1) = f(x_2)$, đồng thời chứng tỏ $\\bar{f}$ là đơn ánh và toàn ánh lên $\\operatorname{Im} f$.",
    "counterexample": "Ánh xạ $f: \\mathbb{R} \\to \\mathbb{R}, x \\mapsto x^2$ không đơn ánh ($f(1)=f(-1)$) và không toàn ánh ($-1 \\notin \\operatorname{Im} f$). Chỉ khi thu hẹp miền giá trị về $[0,+\\infty)$ và lấy thương theo $x \\sim -x$ mới thành song ánh.",
    "textbookRef": "Chương I, §4 (Ánh xạ)"
  },
  {
    "id": "c1-binary-op",
    "chapter": 1,
    "title": "Phép toán hai ngôi, Phần tử đơn vị và Phần tử đối xứng",
    "type": "definition",
    "statement": "Phép toán hai ngôi trên $X$ là ánh xạ $*: X \\times X \\to X, (a,b) \\mapsto a*b$. Phần tử $e \\in X$ là **đơn vị** nếu $e*x = x*e = x, \\forall x \\in X$ (nếu tồn tại thì duy nhất). Khi có đơn vị $e$, $x' \\in X$ là **phần tử đối xứng (nghịch đảo)** của $x$ nếu $x*x' = x'*x = e$.",
    "intuition": "Tính đóng của tập con $H \\subseteq X$ đối với phép toán $*$ thực chất là kiểm tra ánh xạ thu hẹp $*: H \\times H \\to H$ không 'văng' ra ngoài $H$.",
    "keyProofIdea": "Chứng minh tính duy nhất của đơn vị bằng $e_1 = e_1 * e_2 = e_2$; khi có tính kết hợp, nghịch đảo của mỗi phần tử (nếu tồn tại) cũng duy nhất: $x'_1 = x'_1*(x*x'_2) = (x'_1*x)*x'_2 = x'_2$.",
    "counterexample": "Phép trừ trên $\\mathbb{Z}$ không kết hợp: $(5-3)-2 = 0 \\neq 4 = 5-(3-2)$, và không có đơn vị hai phía ($0$ chỉ là đơn vị phải).",
    "textbookRef": "Chương I, §4 & Chương II, §1"
  },
  {
    "id": "c1-order-zorn-zermelo",
    "chapter": 1,
    "title": "Quan hệ thứ tự toàn phần, Dây chuyền, Bổ đề Zorn & Định lí Zermelo",
    "type": "theorem",
    "statement": "Quan hệ thứ tự $\\le$ trên $A$ gọi là **quan hệ thứ tự toàn phần** nếu mọi cặp $x, y \\in A$ đều so sánh được ($x \\le y$ hoặc $y \\le x$); tập $A$ khi đó gọi là **dây chuyền**. Tập $A$ được gọi là **sắp tốt** nếu mọi tập con khác rỗng của $A$ đều có phần tử nhỏ nhất. (1) **Bổ đề Zorn (dạng cực đại):** Nếu $(X, \\le)$ là tập sắp thứ tự mà mọi dây chuyền trong $X$ đều có chặn trên thì $X$ có ít nhất một phần tử cực đại. (2) **Bổ đề Zorn (dạng cực tiểu):** Nếu mọi dây chuyền trong $(X, \\le)$ đều có chặn dưới thì $X$ có ít nhất một phần tử cực tiểu. (3) **Định lí Zermelo:** Mọi tập hợp đều có thể được sắp tốt.",
    "intuition": "Bổ đề Zorn là 'công cụ sinh phần tử tối đại' không cần xây dựng tường minh: hễ mọi chuỗi tăng dần đều có thể 'gộp' lại thành một chặn trên nằm trong $X$ (thường là phép hợp $\\bigcup_{i \\in I} A_i$), thì chắc chắn tồn tại một phần tử cực đại (như cơ sở của không gian vectơ hay ideal cực đại của vành có đơn vị).",
    "keyProofIdea": [
      "**Suy ra dạng cực tiểu từ dạng cực đại bằng cách đổi chiều quan hệ:** Xét quan hệ đối ngẫu $\\le^*$ trên $X$ định nghĩa bởi $a \\le^* b \\Leftrightarrow b \\le a$.",
      "Mọi dây chuyền $C \\subseteq X$ theo $\\le$ cũng là dây chuyền theo $\\le^*$.",
      "Nếu $L$ là chặn dưới của $C$ trong $(X, \\le)$ thì $L$ là chặn trên của $C$ trong $(X, \\le^*)$.",
      "Áp dụng Bổ đề Zorn dạng cực đại cho $(X, \\le^*)$: tồn tại phần tử cực đại $m$ của $(X, \\le^*)$, chính là **phần tử cực tiểu** của $(X, \\le)$."
    ],
    "counterexample": "Trong quan hệ thứ tự bộ phận (không toàn phần), phần tử cực đại **không nhất thiết duy nhất** và không phải phần tử lớn nhất (VD: trên $X = \\{\\{1\\}, \\{2\\}, \\{1,2\\}, \\{1,3\\}\\}$ với $\\subseteq$, cả $\\{1,2\\}$ và $\\{1,3\\}$ đều là phần tử cực đại). Chỉ trong quan hệ thứ tự toàn phần, phần tử cực đại (nếu tồn tại) mới duy nhất và trùng với phần tử lớn nhất.",
    "extension": [
      "Ba mệnh đề kinh điển tương đương nhau trong lý thuyết tập hợp ZF: **Tiên đề chọn (AC) $\\Leftrightarrow$ Bổ đề Zorn $\\Leftrightarrow$ Định lí Zermelo**.",
      "Hai ứng dụng tủ trong đề thi ĐHSP: (i) Chứng minh mọi không gian vectơ đều có cơ sở; (ii) Chứng minh mọi ideal thực sự của vành có đơn vị $1 \\neq 0$ đều nằm trong ít nhất một ideal cực đại."
    ],
    "textbookRef": "Chương I, §3 & Tờ bài tập Tiên đề chọn — Bổ đề Zorn"
  },
  {
    "id": "c2-group-def",
    "chapter": 2,
    "title": "Định nghĩa Nửa nhóm, Vị nhóm, Nhóm và Nhóm Abel",
    "type": "definition",
    "statement": "Cho tập $G \\neq \\emptyset$ cùng phép toán hai ngôi $*$ trên $G$. (1) $(G, *)$ là **nửa nhóm** nếu $*$ có tính kết hợp: $(a*b)*c = a*(b*c)$. (2) $(G, *)$ là **vị nhóm** nếu là nửa nhóm và có phần tử đơn vị $e$ ($a*e = e*a = a$). (3) $(G, *)$ là **nhóm** nếu là vị nhóm và mọi $a \\in G$ đều có phần tử đối xứng $a^{-1} \\in G$ ($a*a^{-1} = a^{-1}*a = e$). (4) Nhóm $G$ gọi là **nhóm Abel (giao hoán)** nếu $a*b = b*a$ với mọi $a, b \\in G$.",
    "intuition": "Nhóm là cấu trúc đại số cơ bản nhất có đủ 'phép nhân ngược' (nghịch đảo), cho phép giải duy nhất mọi phương trình dạng $ax = b$ và $ya = b$ trong $G$.",
    "keyProofIdea": "Luật giản ước luôn đúng trong nhóm: $ab = ac \\Rightarrow b = c$ và $ba = ca \\Rightarrow b = c$. Phần tử đơn vị $e$ và phần tử nghịch đảo $a^{-1}$ luôn duy nhất.",
    "counterexample": "$(\\mathbb{N}, +)$ là vị nhóm nhưng không phải nhóm (thiếu phần tử đối); $(M_n(\\mathbb{R}), \\cdot)$ là vị nhóm nhưng không phải nhóm vì ma trận có $\\det = 0$ không khả nghịch.",
    "textbookRef": "Chương II, §1 (Nửa nhóm và Nhóm)"
  },
  {
    "id": "c2-group-subgroup",
    "chapter": 2,
    "title": "Nhóm và Tiêu chuẩn nhóm con một bước",
    "type": "theorem",
    "statement": "Tập con $H \\subseteq G$ của nhóm $(G, \\cdot)$ là **nhóm con** ($H \\le G$) khi và chỉ khi $H \\neq \\varnothing$ và với mọi $a, b \\in H$ ta có $ab^{-1} \\in H$ (trong ký hiệu cộng: $a - b \\in H$).",
    "intuition": "Thay vì kiểm tra lại cả 4 tiên đề nhóm, tính kết hợp tự động thừa hưởng từ $G$; chỉ cần đảm bảo $H$ khác rỗng (thường kiểm tra $e \\in H$) và đóng dưới $ab^{-1}$.",
    "keyProofIdea": "Từ $H \\neq \\varnothing$ lấy $a \\in H \\Rightarrow e = aa^{-1} \\in H$; suy ra $b^{-1} = eb^{-1} \\in H$; cuối cùng $ab = a(b^{-1})^{-1} \\in H$.",
    "counterexample": "Tập $G = \\left\\{\\begin{pmatrix} a & a \\\\ a & a \\end{pmatrix} \\mid a \\in \\mathbb{R}^*\\right\\}$ là một nhóm với phép nhân ma trận (đơn vị là $\\begin{pmatrix} 1/2 & 1/2 \\\\ 1/2 & 1/2 \\end{pmatrix}$), nhưng KHÔNG là nhóm con của $GL_2(\\mathbb{R})$ vì mọi ma trận trong $G$ đều có định thức bằng $0$ (không thuộc $GL_2(\\mathbb{R})$)!",
    "textbookRef": "Chương II, §1–§2 (Nhóm và Nhóm con)"
  },
  {
    "id": "c2-order-cyclic",
    "chapter": 2,
    "title": "Cấp phần tử và Nhóm cyclic $\\langle a \\rangle$",
    "type": "theorem",
    "statement": "**Cấp của phần tử** $a \\in G$, ký hiệu $\\operatorname{ord}(a)$, là số nguyên dương nhỏ nhất $n$ sao cho $a^n = e$ (nếu không tồn tại thì $\\operatorname{ord}(a) = \\infty$). Khi $\\operatorname{ord}(a) = n$: $a^k = e \\Leftrightarrow n \\mid k$ và $\\operatorname{ord}(a^k) = \\dfrac{n}{\\gcd(n,k)}$. Nhóm $G = \\langle a \\rangle$ gọi là **nhóm cyclic**; mọi nhóm con của nhóm cyclic đều cyclic.",
    "intuition": "Mọi nhóm cyclic vô hạn đẳng cấu với $(\\mathbb{Z}, +)$; mọi nhóm cyclic hữu hạn cấp $n$ đẳng cấu với $(\\mathbb{Z}_n, +)$ và với nhóm căn bậc $n$ của đơn vị $\\Omega_n$.",
    "keyProofIdea": "Chứng minh mọi nhóm con $H \\neq \\{e\\}$ của $G = \\langle a \\rangle$ đều cyclic bằng cách chọn $m \\in \\mathbb{Z}^+$ nhỏ nhất sao cho $a^m \\in H$, rồi dùng phép chia có dư trong $\\mathbb{Z}$ chứng minh $H = \\langle a^m \\rangle$.",
    "counterexample": "Nhóm Klein $V_4 \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ có cấp 4 và giao hoán nhưng không cyclic vì mọi phần tử khác đơn vị đều có cấp $2 < 4$.",
    "textbookRef": "Chương II, §2 (Nhóm cyclic)"
  },
  {
    "id": "c2-normal-quotient",
    "chapter": 2,
    "title": "Nhóm con chuẩn tắc $H \\trianglelefteq G$ và Nhóm thương $G/H$",
    "type": "definition",
    "statement": "Nhóm con $H \\le G$ gọi là **nhóm con chuẩn tắc** ($H \\trianglelefteq G$) nếu $gHg^{-1} = H$ với mọi $g \\in G$ (tương đương $gHg^{-1} \\subseteq H, \\forall g \\in G$, hoặc $gH = Hg, \\forall g \\in G$). Khi đó tập lớp ghép $G/H = \\{gH \\mid g \\in G\\}$ lập thành **nhóm thương** với phép toán $(aH)(bH) = (ab)H$.",
    "intuition": "Chuẩn tắc là điều kiện cần và đủ để phép nhân hai lớp ghép $(aH)(bH) = (ab)H$ không phụ thuộc vào việc chọn đại diện $a, b$. Trong nhóm Abel, mọi nhóm con đều chuẩn tắc.",
    "keyProofIdea": "Cách chứng minh $H \\trianglelefteq G$ nhanh nhất trong đề thi CLC: (1) Trực tiếp kiểm tra $ghg^{-1} \\in H$; hoặc (2) Chỉ ra $H = \\operatorname{Ker}\\varphi$ của một đồng cấu nhóm $\\varphi: G \\to K$; hoặc (3) Chứng minh chỉ số $[G:H] = 2$.",
    "counterexample": "Trong $S_3$, nhóm con $H = \\{\\operatorname{id}, (12)\\}$ không chuẩn tắc vì $(13)(12)(13)^{-1} = (23) \\notin H$.",
    "textbookRef": "Chương II, §3 (Nhóm con chuẩn tắc và Nhóm thương)"
  },
  {
    "id": "c2-lagrange",
    "chapter": 2,
    "title": "Định lí Lagrange và Hệ quả nhóm cấp nguyên tố",
    "type": "theorem",
    "statement": "Nếu $G$ là nhóm hữu hạn và $H \\le G$ thì $|H|$ là ước của $|G|$, cụ thể $|G| = |H| \\cdot [G:H]$. Hệ quả: $\\operatorname{ord}(a) \\mid |G|$ với mọi $a \\in G$, suy ra $a^{|G|} = e$; mọi nhóm cấp nguyên tố $p$ đều là nhóm cyclic (đẳng cấu với $\\mathbb{Z}_p$).",
    "intuition": "Các lớp ghép trái của $H$ đều có cùng lực lượng $|H|$ và phân hoạch $G$, nên tổng lực lượng $|G|$ phải là bội của $|H|$.",
    "keyProofIdea": "Với $|G| = p$ nguyên tố, lấy $a \\in G \\setminus \\{e\\}$. Nhóm con $\\langle a \\rangle$ có cấp $> 1$ và chia hết $p$, nên $|\\langle a \\rangle| = p \\Rightarrow G = \\langle a \\rangle$.",
    "counterexample": "**Đảo của Định lí Lagrange SAI**: nhóm thay phiên $A_4$ có cấp $12$, số $6 \\mid 12$, nhưng $A_4$ KHÔNG có nhóm con cấp $6$.",
    "textbookRef": "Chương II, §3 (Định lí Lagrange)"
  },
  {
    "id": "c2-hom-iso1",
    "chapter": 2,
    "title": "Đồng cấu nhóm và Định lí đẳng cấu thứ nhất",
    "type": "theorem",
    "statement": "Ánh xạ $f: G \\to G'$ là **đồng cấu nhóm** nếu $f(ab) = f(a)f(b), \\forall a,b \\in G$. Khi đó $\\operatorname{Ker} f = \\{x \\in G \\mid f(x) = e'\\} \\trianglelefteq G$, $\\operatorname{Im} f \\le G'$, $f$ đơn cấu $\\Leftrightarrow \\operatorname{Ker} f = \\{e\\}$, và ta có **Định lí đẳng cấu thứ nhất**: $G/\\operatorname{Ker} f \\cong \\operatorname{Im} f$.",
    "intuition": "Để chứng minh $G/H \\cong K$, gần như KHÔNG BAO GIỜ xây trực tiếp song ánh từ $G/H$; hãy xây một **toàn cấu** $f: G \\to K$ có $\\operatorname{Ker} f = H$ rồi áp dụng Định lí đẳng cấu thứ nhất!",
    "keyProofIdea": "4 bước vàng: (1) Chỉ rõ công thức $f: G \\to K$; (2) Kiểm tra $f(ab) = f(a)f(b)$; (3) Chứng minh $f$ toàn ánh ($\\operatorname{Im} f = K$); (4) Tính $\\operatorname{Ker} f = H$ và kết luận $G/H \\cong K$.",
    "counterexample": "Trong $\\mathbb{R}^*$, ánh xạ $f(x) = |x|$ là đồng cấu vào $\\mathbb{R}^+$ với $\\operatorname{Ker} f = \\{1, -1\\}$, nên $\\mathbb{R}^*/\\{1,-1\\} \\cong \\mathbb{R}^+$, nhưng $f$ không phải đẳng cấu vì $\\operatorname{Ker} f \\neq \\{1\\}$.",
    "textbookRef": "Chương II, §4 (Đồng cấu nhóm — Các định lí đẳng cấu)"
  },
  {
    "id": "c2-symmetric-sn",
    "chapter": 2,
    "title": "Nhóm đối xứng $S_n$, Xích rời nhau và Nhóm thay phiên $A_n$",
    "type": "definition",
    "statement": "$S_n$ là nhóm tất cả phép thế trên $\\{1, \\dots, n\\}$ với phép hợp thành, có $|S_n| = n!$. Mọi phép thế đều phân tích duy nhất (sai khác thứ tự) thành tích các **xích rời nhau**; cấp của tích các xích rời nhau có độ dài $l_1, \\dots, l_k$ bằng $\\operatorname{lcm}(l_1, \\dots, l_k)$. Nhóm $A_n = \\{\\sigma \\in S_n \\mid \\operatorname{sgn}(\\sigma) = 1\\}$ là nhóm con chuẩn tắc có $|A_n| = n!/2$.",
    "intuition": "Một xích độ dài $l$ phân tích được thành $l-1$ chuyển trí, nên xích độ dài lẻ là phép thế chẵn và xích độ dài chẵn là phép thế lẻ.",
    "keyProofIdea": "Để tính cấp $\\sigma \\in S_n$: phân tích $\\sigma$ thành các xích rời nhau (các xích rời nhau giao hoán với nhau), rồi lấy bội chung nhỏ nhất của các độ dài xích.",
    "counterexample": "Hai chuyển trí không rời nhau $(12)$ và $(23)$ KHÔNG giao hoán: $(12)(23) = (123) \\neq (132) = (23)(12)$ (quy ước nhân từ phải sang trái).",
    "textbookRef": "Chương II, §5 (Nhóm đối xứng)"
  },
  {
    "id": "c3-ring-domain-field",
    "chapter": 3,
    "title": "Vành, Miền nguyên, Trường và Đặc số $\\operatorname{char}(A)$",
    "type": "definition",
    "statement": "**Vành** $(A, +, \\cdot)$ gồm nhóm Abel $(A,+)$, nửa nhóm $(A,\\cdot)$ và luật phân phối hai phía. Vành giao hoán có đơn vị $1 \\neq 0$ không có ước của $0$ gọi là **miền nguyên**. Miền nguyên mà mọi phần tử khác $0$ đều khả nghịch gọi là **trường**. **Đặc số** $\\operatorname{char}(A)$ là số nguyên dương $n$ nhỏ nhất để $n\\cdot 1 = 0$ (nếu không tồn tại thì $\\operatorname{char}(A) = 0$).",
    "intuition": "Mọi miền nguyên hữu hạn đều là trường (bởi ánh xạ $x \\mapsto ax$ với $a \\neq 0$ là đơn ánh nên cũng là toàn ánh). Đặc số của miền nguyên hoặc bằng $0$ hoặc là một số nguyên tố $p$.",
    "keyProofIdea": "Chứng minh $m(-n) = -(mn)$ trong vành bất kì: dùng phân phối $m(-n) + mn = m(-n+n) = m\\cdot 0 = 0$, kết hợp tính duy nhất của phần tử đối trong nhóm cộng $(R,+)$.",
    "counterexample": "$M_2(\\mathbb{R})$ là vành không giao hoán có ước của $0$; $\\mathbb{Z}$ là miền nguyên nhưng không phải trường; $\\mathbb{Z}_6$ là vành giao hoán có đơn vị nhưng không phải miền nguyên ($\\bar{2}\\cdot\\bar{3} = \\bar{0}$).",
    "textbookRef": "Chương III, §1–§2 (Vành, Miền nguyên và Trường)"
  },
  {
    "id": "c3-units-zerodivisors-zn",
    "chapter": 3,
    "title": "Ước của 0 và Phần tử khả nghịch trong $\\mathbb{Z}_n$",
    "type": "theorem",
    "statement": "Trong vành giao hoán có đơn vị $A$: $a \\neq 0$ là **ước của 0** nếu $\\exists b \\neq 0: ab = 0$; $u \\in A$ là **khả nghịch** nếu $\\exists v \\in A: uv = 1$. Tập các phần tử khả nghịch $U(A)$ lập thành nhóm nhân. Riêng trong $\\mathbb{Z}_n$ ($n \\ge 2$): $\\bar{a}$ khả nghịch $\\Leftrightarrow \\gcd(a, n) = 1$; $\\bar{a} \\neq \\bar{0}$ là ước của $0$ $\\Leftrightarrow \\gcd(a, n) > 1$.",
    "intuition": "Trong $\\mathbb{Z}_n$, mọi phần tử khác $\\bar{0}$ chỉ có đúng hai khả năng: hoặc khả nghịch, hoặc là ước của $0$. Vì vậy $\\mathbb{Z}_n$ là trường $\\Leftrightarrow \\mathbb{Z}_n$ là miền nguyên $\\Leftrightarrow n$ nguyên tố.",
    "keyProofIdea": "Nếu $\\gcd(a,n) = 1$, dùng đồng nhất thức Bézout $ax + ny = 1 \\Rightarrow \\bar{a}\\bar{x} = \\bar{1}$. Nếu $d = \\gcd(a,n) > 1$ với $0 < a < n$, lấy $b = n/d \\in (0, n)$ thì $\\bar{b} \\neq \\bar{0}$ và $\\bar{a}\\bar{b} = \\overline{(a/d)n} = \\bar{0}$.",
    "counterexample": "Trong $\\mathbb{Z}$ (vành vô hạn), số $2$ không khả nghịch nhưng cũng KHÔNG là ước của $0$. Chỉ trong vành hữu hạn thì 'khác 0, không khả nghịch' mới tương đương 'ước của 0'.",
    "textbookRef": "Chương III, §1 (Vành $\\mathbb{Z}_n$)"
  },
  {
    "id": "c3-ideal-quotient-ring",
    "chapter": 3,
    "title": "Ideal (hai phía) và Vành thương $A/I$",
    "type": "definition",
    "statement": "Tập con $I \\subseteq A$ là **ideal (hai phía)** của vành $A$ nếu: (1) $(I, +)$ là nhóm con của $(A, +)$ ($I \\neq \\varnothing$ và $x - y \\in I$); (2) $ax \\in I$ và $xa \\in I$ với mọi $a \\in A, x \\in I$ (tính hấp thụ). Khi đó $A/I = \\{a + I \\mid a \\in A\\}$ lập thành **vành thương** với $(a+I)+(b+I)=(a+b)+I$ và $(a+I)(b+I)=ab+I$.",
    "intuition": "Ideal đóng vai trò của 'nhóm con chuẩn tắc' trong lý thuyết vành: tính hấp thụ $aI \\subseteq I, Ia \\subseteq I$ đảm bảo phép nhân hai lớp kề trong $A/I$ xác định tốt.",
    "keyProofIdea": "Với vành không giao hoán (như vành ma trận tam giác trên $A$ ở đề K72 CLC), BẮT BUỘC kiểm tra cả hấp thụ trái $AX \\subseteq I$ lẫn hấp thụ phải $XA \\subseteq I$!",
    "counterexample": "$\\mathbb{Z}$ là vành con của $\\mathbb{Q}$, nhưng $\\mathbb{Z}$ KHÔNG là ideal của $\\mathbb{Q}$ vì $\\dfrac{1}{2} \\in \\mathbb{Q}, 1 \\in \\mathbb{Z}$ nhưng $\\dfrac{1}{2}\\cdot 1 \\notin \\mathbb{Z}$.",
    "textbookRef": "Chương III, §3 (Ideal và Vành thương)"
  },
  {
    "id": "c3-ring-hom-iso1",
    "chapter": 3,
    "title": "Đồng cấu vành và Định lí đẳng cấu thứ nhất cho Vành",
    "type": "theorem",
    "statement": "Ánh xạ $f: A \\to B$ là **đồng cấu vành** nếu $f(x+y) = f(x)+f(y)$ và $f(xy) = f(x)f(y)$ với mọi $x, y \\in A$ (nếu xét vành có đơn vị, yêu cầu thêm $f(1_A) = 1_B$ khi cần bảo toàn đơn vị). Khi đó $\\operatorname{Ker} f$ là ideal của $A$, $\\operatorname{Im} f$ là vành con của $B$, và $A/\\operatorname{Ker} f \\cong \\operatorname{Im} f$.",
    "intuition": "Muốn chứng minh $A/I \\cong B$ (ví dụ $\\mathbb{Z}[x]/(x^2+3) \\cong \\mathbb{Z}[i\\sqrt{3}]$ hay $A[x]/I[x] \\cong (A/I)[x]$), hãy định nghĩa toàn cấu vành $f: A \\to B$ rồi chứng minh $\\operatorname{Ker} f = I$.",
    "keyProofIdea": "Đặc biệt với đồng cấu thế giá trị $\\operatorname{ev}_\\alpha: A[x] \\to B, f(x) \\mapsto f(\\alpha)$: kiểm tra tính toàn ánh dễ dàng, còn chứng minh $\\operatorname{Ker}(\\operatorname{ev}_\\alpha) = (p(x))$ thường dùng phép chia có dư cho đa thức monic $p(x)$.",
    "counterexample": "Ánh xạ $f: \\mathbb{Z}_{15} \\to \\mathbb{Z}_{12}, \\bar{x} \\mapsto \\overline{4x}$ là đồng cấu vành (vì $15 \\mid 4\\cdot 15$ không đủ — kiểm tra $12 \\mid 4\\cdot 15 = 60$ nên xác định tốt, và $4(xy) \\equiv 16xy \\pmod{12}$ vì $16 \\equiv 4 \\pmod{12}$!), nhưng $f(\\bar{1}) = \\bar{4} \\neq \\bar{1}$ (không bảo toàn đơn vị).",
    "textbookRef": "Chương III, §4 (Đồng cấu vành)"
  },
  {
    "id": "c3-prime-maximal-ideal",
    "chapter": 3,
    "title": "Ideal nguyên tố và Ideal cực đại — Đặc trưng qua Vành thương",
    "type": "theorem",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$ và $I \\subsetneq A$ là ideal thực sự: (1) $I$ là **ideal nguyên tố** ($ab \\in I \\Rightarrow a \\in I$ hoặc $b \\in I$) $\\Leftrightarrow A/I$ là **miền nguyên**; (2) $I$ là **ideal cực đại** ($\\nexists J: I \\subsetneq J \\subsetneq A$) $\\Leftrightarrow A/I$ là **trường**. Suy ra mọi ideal cực đại đều là ideal nguyên tố.",
    "intuition": "Đây là 'vũ khí tối thượng' trong mọi đề thi CLC: thay vì kiểm tra trực tiếp định nghĩa cực đại/nguyên tố, hãy dựng toàn cấu $\\varphi: A \\to K$ có $\\operatorname{Ker}\\varphi = I$ với $K$ là trường (hoặc miền nguyên)!",
    "keyProofIdea": "Ví dụ: chứng minh $I = (x, 3)$ cực đại trong $\\mathbb{Z}[x]$ bằng toàn cấu $\\varphi: \\mathbb{Z}[x] \\to \\mathbb{Z}_3, f(x) \\mapsto \\overline{f(0)}$ có $\\operatorname{Ker}\\varphi = I$, suy ra $\\mathbb{Z}[x]/I \\cong \\mathbb{Z}_3$ là trường.",
    "counterexample": "Trong $\\mathbb{Z}[x]$, ideal $(x)$ là ideal nguyên tố (vì $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$ là miền nguyên), nhưng KHÔNG cực đại (vì $\\mathbb{Z}$ không phải trường, hoặc $(x) \\subsetneq (x,2) \\subsetneq \\mathbb{Z}[x]$).",
    "textbookRef": "Chương III, §3–§4 (Ideal nguyên tố, Ideal cực đại)"
  },
  {
    "id": "c3-prime-avoidance",
    "chapter": 3,
    "title": "Bổ đề tránh ideal nguyên tố (Prime Avoidance Lemma)",
    "type": "theorem",
    "statement": "Cho $A$ là vành giao hoán có đơn vị, $I$ là một ideal và $P_1, P_2, \\dots, P_n$ là các ideal sao cho ít nhất $n - 2$ ideal trong số đó là ideal nguyên tố (đặc biệt đúng khi mọi $P_i$ đều nguyên tố). Nếu $I \\subseteq \\bigcup_{i=1}^n P_i$ thì tồn tại $i$ sao cho $I \\subseteq P_i$.",
    "intuition": "Một ideal không thể bị 'phủ kín' bởi hợp hữu hạn các ideal nguyên tố trừ khi nó nằm lọt hoàn toàn trong một cái trong số đó.",
    "keyProofIdea": "Quy nạp theo $n$ (đã tối giản hợp): giả sử $I \\not\\subseteq \\bigcup_{j \\neq i} P_j$, chọn $x_i \\in I \\setminus \\bigcup_{j \\neq i} P_j$. Với $n=3$, xét $z = x_1 + x_2 x_3 \\in I$ (với $P_1$ nguyên tố): $z \\notin P_1$ (vì $x_2 x_3 \\in P_1 \\Rightarrow x_2 \\in P_1$ hoặc $x_3 \\in P_1$, vô lí) và $z \\notin P_2, P_3$, mâu thuẫn!",
    "counterexample": "Bổ đề SAI nếu không có giả thiết ideal nguyên tố: trong không gian $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$, toàn bộ nhóm cộng là hợp của $3$ nhóm con thực sự (không phải ideal nguyên tố) có cấp $2$.",
    "textbookRef": "Chương III, §3 (Bổ đề nâng cao — Đề giữa kì K75K)"
  },
  {
    "id": "c5-ring-hierarchy",
    "chapter": 5,
    "title": "Sơ đồ bao hàm kinh điển: Trường $\\subsetneq$ ED $\\subsetneq$ PID $\\subsetneq$ UFD $\\subsetneq$ Miền nguyên",
    "type": "hierarchy",
    "statement": "Chuỗi bao hàm nghiêm ngặt giữa các lớp vành giao hoán có đơn vị: $$\\text{Trường (Field)} \\subsetneq \\text{Vành Euclid (ED)} \\subsetneq \\text{Vành chính (PID)} \\subsetneq \\text{Vành Gauss (UFD)} \\subsetneq \\text{Miền nguyên (ID)}.$$ Mọi chiều ngược lại đều SAI và đều có phản ví dụ chuẩn cần thuộc lòng.",
    "intuition": "Đây là 'xương sống' của Chương V: khi đề yêu cầu chứng minh một vành là PID, cách dễ nhất thường là chứng minh nó là ED; ngược lại, muốn chứng minh KHÔNG là ED, chỉ cần chứng minh nó không là PID hoặc không là UFD!",
    "keyProofIdea": "Chiều thuận: Trường $\\Rightarrow$ ED (lấy $\\delta(a)=0$); ED $\\Rightarrow$ PID (lấy phần tử khác 0 có bậc $\\delta$ nhỏ nhất trong ideal $I \\neq \\{0\\}$ rồi chia có dư); PID $\\Rightarrow$ UFD (dùng điều kiện dây chuyền tăng trong PID để chứng minh sự tồn tại phân tích, và bổ đề $p$ bất khả quy $\\Rightarrow p$ nguyên tố cho tính duy nhất).",
    "counterexample": "Bốn phản ví dụ tách từng tầng: (1) $\\mathbb{Z}$ là ED nhưng không là Trường; (2) $\\mathbb{Z}\\left[\\dfrac{1+i\\sqrt{19}}{2}\\right]$ là PID nhưng không là ED; (3) $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x,y]$ là UFD nhưng không là PID; (4) $\\mathbb{Z}[i\\sqrt{3}], \\mathbb{Z}[i\\sqrt{5}], \\mathbb{Z}[\\sqrt{10}]$ là Miền nguyên nhưng không là UFD.",
    "textbookRef": "Chương V, §2–§5 (Tổng hợp cấu trúc vành đặc biệt)"
  },
  {
    "id": "c5-divisibility-irred-prime",
    "chapter": 5,
    "title": "Chia hết, Liên kết, Phần tử bất khả quy vs Phần tử nguyên tố",
    "type": "definition",
    "statement": "Trong miền nguyên $A$, $p \\neq 0$ không khả nghịch gọi là: (1) **Bất khả quy** nếu $p = ab \\Rightarrow a \\in U(A)$ hoặc $b \\in U(A)$; (2) **Nguyên tố** nếu $p \\mid ab \\Rightarrow p \\mid a$ hoặc $p \\mid b$ (tương đương $(p)$ là ideal nguyên tố). Trong mọi miền nguyên: **Nguyên tố $\\Rightarrow$ Bất khả quy**. Chiều ngược lại đúng trong UFD (và PID, ED).",
    "intuition": "'Bất khả quy' là không tách được thành tích hai phần tử không tầm thường; 'nguyên tố' là nếu chia hết tích thì chia hết ít nhất một nhân tử. Trong miền nguyên tổng quát, bất khả quy YẾU hơn nguyên tố!",
    "keyProofIdea": "Để chứng minh một vành $A$ KHÔNG là UFD (suy ra không là PID, không là ED), cách ngắn nhất là tìm một phần tử **bất khả quy nhưng không nguyên tố** (như $2$ trong $\\mathbb{Z}[i\\sqrt{3}]$ hoặc $\\mathbb{Z}[i\\sqrt{5}]$).",
    "counterexample": "Trong $\\mathbb{Z}[i\\sqrt{3}]$, phần tử $2$ là bất khả quy (vì $N(a+bi\\sqrt{3}) = a^2+3b^2 \\neq 2$), nhưng $2 \\mid (1+i\\sqrt{3})(1-i\\sqrt{3}) = 4$ mà $2 \\nmid (1\\pm i\\sqrt{3})$, nên $2$ KHÔNG nguyên tố.",
    "textbookRef": "Chương V, §2 (Quan hệ chia hết trong miền nguyên)"
  },
  {
    "id": "c5-euclidean-domain",
    "chapter": 5,
    "title": "Vành Euclid (ED) và Kỹ thuật hàm chuẩn $N(\\alpha)$",
    "type": "theorem",
    "statement": "Miền nguyên $A$ là **vành Euclid** nếu tồn tại ánh xạ $\\delta: A \\setminus \\{0\\} \\to \\mathbb{N}$ sao cho với mọi $a, b \\in A, b \\neq 0$, tồn tại $q, r \\in A$ thỏa $a = bq + r$ với $r = 0$ hoặc $\\delta(r) < \\delta(b)$. Các vành $\\mathbb{Z}, K[x], \\mathbb{Z}[i], \\mathbb{Z}[\\sqrt{2}], \\mathbb{Z}[i\\sqrt{2}], \\mathbb{Z}[\\sqrt{3}]$ đều là vành Euclid với chuẩn $N(a+b\\sqrt{d}) = |a^2 - db^2|$.",
    "intuition": "Muốn chia có dư $\\alpha$ cho $\\beta \\neq 0$ trong $\\mathbb{Z}[\\sqrt{d}]$, ta tính thương đúng $\\dfrac{\\alpha}{\\beta} = u + v\\sqrt{d} \\in \\mathbb{Q}(\\sqrt{d})$, làm tròn $u, v$ về hai số nguyên gần nhất $q_1, q_2$ sao cho $|u-q_1| \\le \\dfrac{1}{2}, |v-q_2| \\le \\dfrac{1}{2}$, rồi đánh giá $N(\\dfrac{\\alpha}{\\beta} - q) < 1$!",
    "keyProofIdea": "Kiểm tra chặn trên của $N(\\varepsilon_1 + \\varepsilon_2\\sqrt{d})$ với $|\\varepsilon_1|, |\\varepsilon_2| \\le \\dfrac{1}{2}$: với $d = -1$: $\\dfrac{1}{4}+\\dfrac{1}{4} = \\dfrac{1}{2} < 1$; $d = -2$: $\\dfrac{1}{4}+\\dfrac{2}{4} = \\dfrac{3}{4} < 1$; $d = 2$: $\\max(\\dfrac{1}{4}, \\dfrac{2}{4}) = \\dfrac{1}{2} < 1$; $d = 3$: $|\\varepsilon_1^2 - 3\\varepsilon_2^2| \\le \\max(\\dfrac{1}{4}, \\dfrac{3}{4}) = \\dfrac{3}{4} < 1$!",
    "counterexample": "Với $d = -3$, $\\varepsilon_1^2 + 3\\varepsilon_2^2$ có thể đạt $\\dfrac{1}{4} + \\dfrac{3}{4} = 1$, nên cách làm tròn thất bại — và thực tế $\\mathbb{Z}[i\\sqrt{3}]$ KHÔNG là vành Euclid!",
    "textbookRef": "Chương V, §4 (Vành Euclid)"
  },
  {
    "id": "c5-pid-properties",
    "chapter": 5,
    "title": "Vành chính (PID) và Các tính chất đặc trưng cốt lõi",
    "type": "theorem",
    "statement": "Miền nguyên $A$ gọi là **vành chính** nếu mọi ideal của $A$ đều là ideal chính $I = (a)$. Trong PID: (1) Với $0 \\neq a \\in A$, $(a)$ là ideal cực đại $\\Leftrightarrow (a)$ là ideal nguyên tố $\\Leftrightarrow a$ là phần tử bất khả quy; (2) Mọi cặp phần tử khác $0$ đều có $\\gcd(a,b) = au + bv$ (đẳng thức Bézout); (3) Nếu $a \\neq 0$ không khả nghịch thì $\\bigcap_{n \\ge 1}(a^n) = \\{0\\}$.",
    "intuition": "PID là nơi lý thuyết chia hết và lý thuyết ideal khớp hoàn toàn với nhau: 'chia hết' chính là 'chứa ideal ngược chiều' ($a \\mid b \\Leftrightarrow (b) \\subseteq (a)$).",
    "keyProofIdea": "Chứng minh $\\bigcap_{n\\ge 1}(a^n) = \\{0\\}$ trong PID (Đề K71 CLC): giả sử tồn tại $0 \\neq x \\in \\bigcap_{n\\ge 1}(a^n)$. Vì PID là UFD, $x$ chỉ có hữu hạn ($k$) nhân tử bất khả quy; nhưng $a^n \\mid x$ với mọi $n$ và $a$ có ít nhất $1$ nhân tử bất khả quy, suy ra $x$ có ít nhất $n$ nhân tử bất khả quy với mọi $n > k$, vô lí!",
    "counterexample": "Trong vành không phải miền nguyên như $\\mathbb{Z}_6$, phần tử $\\bar{2}$ không khả nghịch nhưng $\\bar{2}^n \\in (\\bar{2})$ mãi không về $0$: $\\bigcap_{n\\ge 1}(\\bar{2}^n) = (\\bar{2}) \\neq \\{\\bar{0}\\}$.",
    "textbookRef": "Chương V, §3 (Vành chính)"
  },
  {
    "id": "c5-ufd-gauss",
    "chapter": 5,
    "title": "Vành nhân tử hoá duy nhất (UFD / Vành Gauss)",
    "type": "definition",
    "statement": "Miền nguyên $A$ là **vành nhân tử hoá duy nhất (UFD)** nếu mọi phần tử $a \\neq 0$ không khả nghịch đều phân tích được thành tích hữu hạn các phần tử bất khả quy $a = p_1 \\cdots p_r$, và sự phân tích là duy nhất sai khác thứ tự và nhân tử liên kết. Trong UFD, mọi phần tử bất khả quy đều là phần tử nguyên tố và mọi cặp phần tử đều tồn tại $\\gcd$.",
    "intuition": "UFD là môi trường tổng quát nhất nơi 'Định lí cơ bản của số học' còn đúng. Định lí Gauss khẳng định: nếu $A$ là UFD thì $A[x]$ cũng là UFD (suy ra $\\mathbb{Z}[x], K[x_1,\\dots,x_n]$ đều là UFD).",
    "keyProofIdea": "Để bác bỏ tính UFD của một vành $A$, chỉ cần chỉ ra một phần tử có hai cách phân tích bất khả quy không liên kết (ví dụ $4 = 2\\cdot 2 = (1+i\\sqrt{3})(1-i\\sqrt{3})$ trong $\\mathbb{Z}[i\\sqrt{3}]$, hoặc $6 = 2\\cdot 3 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ trong $\\mathbb{Z}[i\\sqrt{5}]$).",
    "counterexample": "$\\mathbb{Z}[i\\sqrt{5}]$ có $6 = 2\\cdot 3 = (1+i\\sqrt{5})(1-i\\sqrt{5})$ với bốn nhân tử đều bất khả quy và không đôi một liên kết, nên không là UFD.",
    "textbookRef": "Chương V, §5 (Vành nhân tử hoá duy nhất)"
  },
  {
    "id": "c5-noetherian-light",
    "chapter": 5,
    "title": "Vành Noether (V §1 — Tham khảo nhẹ)",
    "type": "definition",
    "statement": "Vành giao hoán có đơn vị $A$ gọi là **vành Noether** nếu thỏa mãn một trong 3 điều kiện tương đương: (1) Mọi dây chuyền tăng các ideal $I_1 \\subseteq I_2 \\subseteq \\dots$ đều dừng; (2) Mọi tập khác rỗng các ideal của $A$ đều có phần tử cực đại; (3) Mọi ideal của $A$ đều hữu hạn sinh. Mọi vành chính (PID) đều là vành Noether.",
    "intuition": "*(Mục tham khảo nhẹ theo khung K75 CLC)*: Tính chất dây chuyền tăng dừng (ACC) là công cụ ẩn sau chứng minh mọi PID đều phân tích được phần tử thành tích hữu hạn nhân tử bất khả quy.",
    "keyProofIdea": "Chứng minh PID $\\Rightarrow$ Noether: nếu $I_1 \\subseteq I_2 \\subseteq \\dots$ thì $I = \\bigcup_{n\\ge 1} I_n$ là một ideal, nên $I = (a)$. Khi đó $a \\in I_N$ với một $N$ nào đó, kéo theo $I_n = I_N$ với mọi $n \\ge N$.",
    "counterexample": "Vành đa thức vô hạn biến $K[x_1, x_2, x_3, \\dots]$ không phải vành Noether vì dây chuyền $(x_1) \\subsetneq (x_1, x_2) \\subsetneq \\dots$ tăng thực sự vô hạn.",
    "textbookRef": "Chương V, §1 (Vành Noether — đọc tham khảo nhẹ)"
  },
  {
    "id": "c6-poly-def-irred",
    "chapter": 6,
    "title": "Định nghĩa Vành đa thức $A[x]$, Bậc đa thức và Đa thức bất khả quy",
    "type": "definition",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$. (1) **Vành đa thức $A[x]$** gồm các biểu thức hình thức $f(x) = a_0 + a_1 x + \\dots + a_n x^n$ ($a_i \\in A$) với phép cộng và phép nhân chập hệ số; nếu $a_n \\neq 0$ thì $\\deg(f) = n$ gọi là bậc và $a_n$ là hệ số cao nhất (quy ước $\\deg(0) = -\\infty$). (2) **Phép chia có dư:** Với mọi $f, g \\in A[x]$ mà hệ số cao nhất của $g$ **khả nghịch** trong $A$, tồn tại duy nhất $q, r \\in A[x]$ sao cho $f = qg + r$ với $\\deg(r) < \\deg(g)$. (3) **Đa thức bất khả quy:** Phần tử $f \\in A[x]$ khác $0$, không khả nghịch gọi là bất khả quy nếu mọi phân tích $f = gh$ kéo theo $g$ hoặc $h$ khả nghịch trong $A[x]$ (trên trường $K$: $\\deg(f) \\ge 1$ và không tách được thành tích hai đa thức bậc thực sự nhỏ hơn).",
    "intuition": "Đa thức là 'cầu nối' giữa đại số trừu tượng và đại số phổ thông: cần phân biệt rạch ròi giữa **đa thức hình thức** (dãy hệ số) và **hàm đa thức**, đồng thời nhớ điều kiện sống còn của phép chia có dư là hệ số cao nhất của đa thức chia phải khả nghịch!",
    "keyProofIdea": "Trên miền nguyên $A$: $\\deg(fg) = \\deg(f) + \\deg(g)$ và $U(A[x]) = U(A)$. Trên trường $K$: mọi đa thức bậc $1$ đều bất khả quy; đa thức bậc $2$ hoặc $3$ bất khả quy trên $K[x]$ khi và chỉ khi nó không có nghiệm trong $K$.",
    "counterexample": "Đa thức bậc $4$ không có nghiệm trong $\\mathbb{Q}$ vẫn có thể khả quy: ví dụ $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$ khả quy trên $\\mathbb{Q}[x]$ dù vô nghiệm thực! Trên vành có ước của $0$ như $\\mathbb{Z}_4[x]$, $(2x+1)^2 = 4x^2 + 4x + 1 = 1$, nên $2x+1$ khả nghịch dù có bậc $1$!",
    "textbookRef": "Chương VI, §1–§2 & Adhikari (2014), §4.6, §6.3"
  },
  {
    "id": "c6-poly-ring-properties",
    "chapter": 6,
    "title": "Vành đa thức $A[x]$: Tính kế thừa, $A[x]$ PID $\\Leftrightarrow A$ trường, $I[x]$ nguyên tố",
    "type": "theorem",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1 \\neq 0$: (1) $A[x]$ là miền nguyên $\\Leftrightarrow A$ là miền nguyên (và khi đó $\\deg(fg) = \\deg f + \\deg g$, $U(A[x]) = U(A)$); (2) $A[x]$ là vành chính (PID) $\\Leftrightarrow A[x]$ là vành Euclid $\\Leftrightarrow A$ là **trường**; (3) $A[x]/I[x] \\cong (A/I)[x]$, suy ra $I[x]$ là ideal nguyên tố của $A[x] \\Leftrightarrow I$ là ideal nguyên tố của $A$.",
    "intuition": "Đẳng thức $A[x]$ PID $\\Leftrightarrow A$ trường là cầu nối tuyệt đẹp giữa Chương III, V và VI: chỉ cần lấy $a \\in A \\setminus \\{0\\}$ rồi chứng minh ideal $(a, x)$ chính trong $A[x]$ kéo theo $a$ khả nghịch!",
    "keyProofIdea": "Chiều $A[x]$ PID $\\Rightarrow A$ trường: $A[x]$ là miền nguyên $\\Rightarrow A$ là miền nguyên. Với mọi $0 \\neq a \\in A$, xét ideal $I = (a, x) = (d(x))$. Do $a \\in (d)$, $\\deg d = 0$ nên $d \\in A$; do $x = d\\cdot q(x)$ nên $d \\in U(A) \\Rightarrow 1 \\in (a, x) \\Rightarrow 1 = af(x) + xg(x)$. Thay $x = 0$ được $1 = af(0) \\Rightarrow a$ khả nghịch!",
    "counterexample": "Trong $\\mathbb{Z}_4[x]$, $(2x+1)^2 = 4x^2+4x+1 = 1$, nên $2x+1$ khả nghịch dù bậc bằng $1$, và $\\deg((2x)(2x)) = \\deg(0) \\neq 1 + 1$ vì $\\mathbb{Z}_4$ không là miền nguyên!",
    "textbookRef": "Chương VI, §1–§2 (Đề K72 CLC, K74K, K75 CLC gk)"
  },
  {
    "id": "c6-poly-over-rc",
    "chapter": 6,
    "title": "Đa thức trên trường $K[x]$ và Phân tích trên $\\mathbb{C}[x], \\mathbb{R}[x]$",
    "type": "theorem",
    "statement": "Với mọi trường $K$, $K[x]$ là vành Euclid (hàm bậc $\\deg$). Trên $\\mathbb{C}[x]$: mọi đa thức bất khả quy đều có bậc $1$ (Định lí cơ bản của Đại số). Trên $\\mathbb{R}[x]$: mọi đa thức bất khả quy hoặc có bậc $1$, hoặc có bậc $2$ với $\\Delta < 0$. Hệ quả: với mọi ideal cực đại $\\mathfrak{m}$ của $\\mathbb{R}[x]$, $\\mathbb{R}[x]/\\mathfrak{m} \\cong \\mathbb{R}$ hoặc $\\mathbb{C}$.",
    "intuition": "Mọi đa thức hệ số thực có nghiệm phức $z_0 \\notin \\mathbb{R}$ thì cũng có nghiệm liên hợp $\\bar{z}_0$, ghép cặp lại thành nhân tử bậc $2$ thực $(x-z_0)(x-\\bar{z}_0) = x^2 - 2\\operatorname{Re}(z_0)x + |z_0|^2$.",
    "keyProofIdea": "Để phân tích đa thức đối xứng/bậc chẵn trên $\\mathbb{R}[x]$ (như $x^4 - x^3 + x^2 - x + 1$ hoặc $x^8 + x^4 + 1$): tìm nghiệm phức (căn đơn vị) rồi ghép cặp nghiệm liên hợp, hoặc thêm bớt hằng đẳng thức hiệu hai bình phương.",
    "counterexample": "Đa thức $x^4 + 1$ không có nghiệm thực, nhưng **KHẢ QUY** trên $\\mathbb{R}[x]$: $x^4 + 1 = (x^2 - \\sqrt{2}x + 1)(x^2 + \\sqrt{2}x + 1)$! Chỉ đa thức bậc $2, 3$ mới có quy tắc 'vô nghiệm $\\Leftrightarrow$ bất khả quy'.",
    "textbookRef": "Chương VI, §2 & §4 (Đa thức trên $\\mathbb{R}$ và $\\mathbb{C}$)"
  },
  {
    "id": "c6-gauss-lemma-q",
    "chapter": 6,
    "title": "Đa thức trên $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x]$: Bổ đề Gauss & Nghiệm hữu tỉ",
    "type": "theorem",
    "statement": "Đa thức $f(x) \\in \\mathbb{Z}[x]$ gọi là **nguyên bản** nếu $\\gcd$ các hệ số bằng $1$. **Bổ đề Gauss**: tích hai đa thức nguyên bản là nguyên bản; đa thức nguyên bản $f \\in \\mathbb{Z}[x]$ ($\\deg f \\ge 1$) bất khả quy trong $\\mathbb{Z}[x]$ $\\Leftrightarrow$ bất khả quy trong $\\mathbb{Q}[x]$. Nếu $p/q$ ($\\gcd(p,q)=1$) là nghiệm của $a_n x^n + \\dots + a_0 \\in \\mathbb{Z}[x]$ thì $p \\mid a_0$ và $q \\mid a_n$.",
    "intuition": "Bổ đề Gauss cho phép ta chuyển bài toán phân tích/bất khả quy từ $\\mathbb{Q}[x]$ (có phân số rắc rối) sang $\\mathbb{Z}[x]$ (chỉ cần xét hệ số nguyên).",
    "keyProofIdea": "Chú ý sự khác biệt giữa $\\mathbb{Z}[x]$ và $\\mathbb{Q}[x]$: phần tử $2$ là hằng số khả nghịch trong $\\mathbb{Q}[x]$ nhưng là phần tử bất khả quy trong $\\mathbb{Z}[x]$. Do đó $2x + 2 = 2(x+1)$ bất khả quy trong $\\mathbb{Q}[x]$ nhưng **KHẢ QUY** trong $\\mathbb{Z}[x]$!",
    "counterexample": "$f(x) = 3x^2 + 3 = 3(x^2+1)$ bất khả quy trong $\\mathbb{Q}[x]$, nhưng khả quy trong $\\mathbb{Z}[x]$ vì $3$ không khả nghịch trong $\\mathbb{Z}[x]$.",
    "textbookRef": "Chương VI, §3 (Đa thức trên $\\mathbb{Q}$)"
  },
  {
    "id": "c6-eisenstein",
    "chapter": 6,
    "title": "Tiêu chuẩn Eisenstein và Kỹ thuật đổi biến $f(x+c)$",
    "type": "theorem",
    "statement": "Cho $f(x) = a_n x^n + \\dots + a_1 x + a_0 \\in \\mathbb{Z}[x]$ ($n \\ge 1$). Nếu tồn tại số nguyên tố $p$ sao cho: (1) $p \\nmid a_n$; (2) $p \\mid a_i$ với mọi $0 \\le i \\le n-1$; (3) $p^2 \\nmid a_0$, thì $f(x)$ **bất khả quy trên $\\mathbb{Q}[x]$** (và bất khả quy trên $\\mathbb{Z}[x]$ nếu $f$ nguyên bản). Hơn nữa, $f(x)$ bất khả quy $\\Leftrightarrow f(x+c)$ bất khả quy ($c \\in \\mathbb{Z}$).",
    "intuition": "Eisenstein là phép thử nhanh nhất cho bất khả quy trên $\\mathbb{Q}[x]$. Khi $f(x)$ không khớp trực tiếp (như đa thức chia đường tròn $\\Phi_p(x) = x^{p-1} + \\dots + 1$), hãy dịch biến $x \\mapsto x + 1$!",
    "keyProofIdea": "Với $\\Phi_p(x) = \\dfrac{x^p - 1}{x - 1}$ ($p$ nguyên tố), đặt $x = y + 1$: $\\Phi_p(y+1) = \\dfrac{(y+1)^p - 1}{y} = y^{p-1} + \\binom{p}{1}y^{p-2} + \\dots + \\binom{p}{p-2}y + p$. Áp dụng Eisenstein cho số nguyên tố $p$ ngay lập tức!",
    "counterexample": "Eisenstein chỉ là điều kiện ĐỦ, không phải điều kiện cần: $x^2 + 1$ hay $x^4 + x^2 + 64$ bất khả quy trên $\\mathbb{Q}[x]$ dù không có số nguyên tố $p$ nào thỏa mãn trực tiếp Eisenstein (phải dùng phương pháp hệ số bất định hoặc đổi biến).",
    "textbookRef": "Chương VI, §3 (Tiêu chuẩn Eisenstein)"
  },
  {
    "id": "c2-center-conjugacy-cayley",
    "chapter": 2,
    "title": "Tâm $Z(G)$ của nhóm, Lớp liên hợp và Định lí Cayley",
    "type": "theorem",
    "statement": "Tâm của nhóm $G$ là tập $Z(G) = \\{a \\in G \\mid ab = ba \\; \\forall b \\in G\\}$. Khi đó $Z(G)$ luôn là **nhóm con chuẩn tắc** của $G$, và $G$ Abel $\\Leftrightarrow Z(G) = G$. Hơn nữa: (1) Nếu nhóm thương $G/Z(G)$ là cyclic thì $G$ là nhóm Abel; (2) **Định lí Cayley:** Mọi nhóm $G$ đều đẳng cấu với một nhóm con của nhóm đối xứng $\\operatorname{Sym}(G)$ (các song ánh từ $G$ vào $G$).",
    "intuition": "Tâm $Z(G)$ đo mức độ giao hoán của nhóm $G$, còn Định lí Cayley khẳng định mọi nhóm trừu tượng đều có thể hiện thực hoá như một nhóm phép thế thông qua tác động tịnh tiến trái $L_g(x) = gx$.",
    "keyProofIdea": "Với $G/Z(G) = \\langle gZ(G) \\rangle$, mọi $x, y \\in G$ đều viết được dạng $x = g^m z_1$, $y = g^n z_2$ ($z_1, z_2 \\in Z(G)$), suy ra $xy = g^{m+n} z_1 z_2 = yx$. Với Định lí Cayley, xét $\\varphi: G \\to \\operatorname{Sym}(G)$, $\\varphi(g) = L_g$ với $L_g(x) = gx$: kiểm tra $\\varphi$ là đơn cấu nhóm ($\\operatorname{Ker}\\varphi = \\{e\\}$).",
    "counterexample": "Trong $S_3$, tâm $Z(S_3) = \\{e\\}$ (tầm thường) và $S_3/Z(S_3) \\cong S_3$ không cyclic; không được nhầm rằng $Z(G) = \\{e\\}$ suy ra $G$ đơn (ví dụ $S_4$ có $Z(S_4) = \\{e\\}$ nhưng có nhóm con chuẩn tắc $V_4$ và $A_4$).",
    "textbookRef": "Chương II & Bổ sung từ Adhikari & Adhikari (2014), §2.4 (Định lí 2.4.2) & §3.1"
  },
  {
    "id": "c2-cyclic-subgroups-znstar",
    "chapter": 2,
    "title": "Cấu trúc nhóm con của nhóm cyclic $\\mathbb{Z}_n$ & Đặc trưng $\\mathbb{Z}_n^*$ cyclic",
    "type": "theorem",
    "statement": "(1) **Cấu trúc nhóm con của $\\mathbb{Z}_n$:** Với mỗi ước dương $d \\mid n$, nhóm cộng cyclic $(\\mathbb{Z}_n, +)$ có **duy nhất một nhóm con cấp $d$**, đó là $H_d = \\left\\langle \\overline{n/d} \\right\\rangle$. Ngoài ra, $\\bar{k} \\in \\mathbb{Z}_n$ có cấp $\\operatorname{ord}(\\bar{k}) = \\dfrac{n}{\\gcd(n, k)}$, nên $\\mathbb{Z}_n$ có đúng $\\varphi(n)$ phần tử sinh (ứng với $\\gcd(k, n) = 1$). (2) **Định lí đặc trưng $\\mathbb{Z}_n^*$ cyclic:** Nhóm nhân các lớp thặng dư khả nghịch $\\mathbb{Z}_n^* = U(\\mathbb{Z}_n) = \\{\\bar{a} \\in \\mathbb{Z}_n \\mid \\gcd(a, n) = 1\\}$ là nhóm cyclic khi và chỉ khi $n \\in \\{2, 4, p^k, 2p^k\\}$ với $p$ là số nguyên tố lẻ và $k \\in \\mathbb{Z}^+$ (quy ước xét $n \\ge 2$).",
    "intuition": "Nhóm cyclic cấp $n$ có cấu trúc cực kỳ 'trật tự': ứng với mỗi ước $d$ của $n$ có đúng một nhóm con duy nhất cấp $d$. Ngược lại, nhóm nhân $\\mathbb{Z}_n^*$ chỉ cyclic khi $n$ 'đủ đơn giản' ($2, 4, p^k, 2p^k$); từ $n = 8, 12, 15, \\dots$ trở đi, $\\mathbb{Z}_n^*$ bị tách thành tích trực tiếp nhiều nhóm con nên không còn cyclic.",
    "keyProofIdea": [
      "**Chứng minh duy nhất nhóm con cấp $d \\mid n$ của $\\mathbb{Z}_n$:**",
      "Tồn tại: Chọn $k = n/d$, ta có $\\operatorname{ord}(\\bar{k}) = \\dfrac{n}{\\gcd(n, n/d)} = d$, nên $\\langle \\overline{n/d} \\rangle$ là nhóm con cấp $d$.",
      "Duy nhất: Giả sử $K \\le \\mathbb{Z}_n$ và $|K| = d$. Với mọi $\\bar{x} \\in K$, theo Định lí Lagrange $\\operatorname{ord}(\\bar{x}) \\mid d \\Rightarrow d\\bar{x} = \\bar{0} \\Rightarrow n \\mid dx$.",
      "Suy ra $dx = qn \\Rightarrow x = q \\cdot \\dfrac{n}{d} \\Rightarrow \\bar{x} \\in \\langle \\overline{n/d} \\rangle$. Do đó $K \\subseteq \\langle \\overline{n/d} \\rangle$.",
      "Vì $|K| = d = |\\langle \\overline{n/d} \\rangle|$, kết luận $K = \\langle \\overline{n/d} \\rangle$."
    ],
    "counterexample": "$\\mathbb{Z}_8^* = \\{\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}\\}$ có cấp $4$ nhưng **không cyclic** vì $\\bar{3}^2 = \\bar{5}^2 = \\bar{7}^2 = \\bar{1}$ (không có phần tử cấp $4$; $\\mathbb{Z}_8^* \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$). Tương tự $\\mathbb{Z}_{12}^* = \\{\\bar{1}, \\bar{5}, \\bar{7}, \\overline{11}\\} \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ cũng không cyclic.",
    "extension": [
      "Định lí này áp dụng nguyên vẹn cho nhóm căn bậc $n$ của đơn vị $\\Omega_n \\cong \\mathbb{Z}_n$: với mỗi $d \\mid n$, nhóm con duy nhất cấp $d$ của $\\Omega_n$ là $\\langle \\omega^{n/d} \\rangle = \\Omega_d$.",
      "Khi kiểm tra $\\mathbb{Z}_n^*$ có cyclic không trong bài tập tự luận, luôn nêu định lí để định hướng rồi **tính trực tiếp cấp từng phần tử** để khẳng định (hoặc bác bỏ) chặt chẽ."
    ],
    "textbookRef": "Chương II, §2 (Nhóm cyclic — Tờ 2 thầy Nguyễn Quang Lộc)"
  },
  {
    "id": "c2-product-subgroups-iso2",
    "chapter": 2,
    "title": "Tích hai nhóm con $AB$ & Định lí đẳng cấu thứ hai",
    "type": "theorem",
    "statement": "Cho $A, B$ là hai nhóm con của nhóm $(G, \\cdot)$ và đặt $AB = \\{ab \\mid a \\in A, b \\in B\\}$. (1) **Tiêu chuẩn nhóm con của tích:** $AB \\le G \\Leftrightarrow AB = BA$. Đặc biệt, nếu $A \\le G$ và $B \\trianglelefteq G$ thì $AB = BA \\le G$; nếu cả $A, B \\trianglelefteq G$ thì $AB \\trianglelefteq G$. (2) **Định lí đẳng cấu thứ hai:** Nếu $A \\le G$ và $B \\trianglelefteq G$ (hoặc $A, B \\trianglelefteq G$) thì $A \\cap B \\trianglelefteq A$ và có đẳng cấu nhóm: $$A/(A \\cap B) \\cong AB/B.$$",
    "intuition": "Tích $AB$ nói chung chỉ là một tập con, không nhất thiết là nhóm con khi $G$ không Abel. Điều kiện $AB = BA$ cho phép 'đổi chỗ' một phần tử của $B$ qua một phần tử của $A$ (không nhất thiết $ab = ba$, chỉ cần $ba = a'b'$), nhờ đó phép nhân trên $AB$ đóng kín.",
    "keyProofIdea": [
      "**Chứng minh $A/(A \\cap B) \\cong AB/B$ bằng Định lí đẳng cấu thứ nhất:**",
      "Xét ánh xạ $\\varphi: A \\to AB/B$ xác định bởi $\\varphi(a) = aB$.",
      "$\\varphi$ là đồng cấu nhóm vì $\\varphi(a_1 a_2) = (a_1 a_2)B = (a_1 B)(a_2 B) = \\varphi(a_1)\\varphi(a_2)$.",
      "$\\varphi$ toàn ánh vì mọi phần tử của $AB/B$ có dạng $(ab)B = a(bB) = aB = \\varphi(a)$ (do $b \\in B \\Rightarrow bB = B$).",
      "Hạt nhân: $\\operatorname{Ker}\\varphi = \\{a \\in A \\mid aB = B\\} = \\{a \\in A \\mid a \\in B\\} = A \\cap B$.",
      "Theo Định lí đẳng cấu thứ nhất: $A/(A \\cap B) \\cong AB/B$."
    ],
    "counterexample": "Trong $S_3$, lấy $A = \\{\\operatorname{id}, (1\\,2)\\}$ và $B = \\{\\operatorname{id}, (1\\,3)\\}$. Khi đó $|AB| = \\dfrac{|A|\\cdot|B|}{|A\\cap B|} = \\dfrac{2\\cdot 2}{1} = 4$, mà $4 \\nmid 6 = |S_3|$, nên theo Định lí Lagrange $AB$ **không phải** nhóm con của $S_3$ (và thực tế $AB \\neq BA$).",
    "textbookRef": "Chương II, §3–§4 (Đề cuối kì K67, K69 & Tờ 3 thầy Lộc)"
  },
  {
    "id": "c3-finite-domain-boolean",
    "chapter": 3,
    "title": "Miền nguyên hữu hạn là Trường & Vành thỏa mãn $a^2 = a$",
    "type": "theorem",
    "statement": "(1) **Mọi miền nguyên hữu hạn $D$ đều là một trường.** Đặc biệt, $\\mathbb{Z}_n$ là trường $\\Leftrightarrow \\mathbb{Z}_n$ là miền nguyên $\\Leftrightarrow n$ là số nguyên tố. (2) **Vành thỏa mãn $a^2 = a$ với mọi $a \\in B$:** Nếu mọi phần tử của vành $B$ đều thỏa $a^2 = a$ luôn có tính chất $a + a = 0$ (đặc số $2$ nếu $B \\neq \\{0\\}$) và **$B$ là vành giao hoán**.",
    "intuition": "Trong tập hữu hạn, ánh xạ đơn ánh từ $D$ vào chính nó tự động là toàn ánh! Nhờ luật giản ước của miền nguyên, phép nhân trái $L_a(x) = ax$ ($a \\neq 0$) là đơn ánh nên phải nhận giá trị $1$, cho ra phần tử nghịch đảo $a^{-1}$.",
    "keyProofIdea": "(1) Với $a \\in D \\setminus \\{0\\}$, ánh xạ $L_a: D \\to D, x \\mapsto ax$ đơn ánh vì $ax = ay \\Rightarrow a(x-y)=0 \\Rightarrow x=y$. Do $|D| < \\infty$, $L_a$ toàn ánh nên $\\exists b \\in D: ab = 1$. (2) Với vành $B$ thỏa mãn $a^2 = a$ ($\\forall a \\in B$), khai triển $(a+a)^2 = a+a \\Rightarrow a+a=0$ (tức $a = -a$); sau đó khai triển $(a+b)^2 = a+b \\Rightarrow ab + ba = 0 \\Rightarrow ab = -ba = ba$.",
    "counterexample": "Giả thiết hữu hạn trong (1) là bắt buộc: $\\mathbb{Z}$ là miền nguyên vô hạn nhưng KHÔNG phải trường. Trong (2), vành các tập con $(\\mathcal{P}(X), \\triangle, \\cap)$ là một ví dụ kinh điển của vành thỏa mãn $X^2 = X$ nhưng không phải miền nguyên khi $|X| \\ge 2$ (vì $A \\cap (X \\setminus A) = \\emptyset$).",
    "textbookRef": "Chương III & Bổ sung từ Adhikari & Adhikari (2014), §4.1 (Định lí 4.1.6) & §4.8.1 (Bài 4)"
  },
  {
    "id": "c3-crt-rings",
    "chapter": 3,
    "title": "Định lí số dư Trung Hoa cho Vành (Chinese Remainder Theorem)",
    "type": "theorem",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1$ và $I, J$ là hai ideal **nguyên tố cùng nhau** (comaximal), nghĩa là $I + J = A$. Khi đó $I \\cap J = IJ$ và ánh xạ $f: A \\to A/I \\times A/J$, $r \\mapsto (r + I, r + J)$ là toàn cấu vành có $\\operatorname{Ker}(f) = I \\cap J$, suy ra đẳng cấu: $$A/(I \\cap J) = A/(IJ) \\cong A/I \\times A/J.$$ Tổng quát cho $I_1, \\dots, I_k$ đôi một nguyên tố cùng nhau: $A/(I_1 \\cdots I_k) \\cong A/I_1 \\times \\dots \\times A/I_k$.",
    "intuition": "Điều kiện $I + J = A$ nghĩa là tồn tại $a \\in I, b \\in J$ sao cho $a + b = 1$ (tổng quát hóa đẳng thức Bézout $um + vn = 1$ trong $\\mathbb{Z}$). Cặp $(a, b)$ đóng vai trò 'công tắc' để dựng nghiệm chung $r = xb + ya$ thỏa mãn đồng thời $r \\equiv x \\pmod I$ và $r \\equiv y \\pmod J$.",
    "keyProofIdea": "Từ $a + b = 1$ ($a \\in I, b \\in J$): (i) với mọi $z \\in I \\cap J$, ta có $z = za + zb \\in IJ$, nên $I \\cap J = IJ$; (ii) với mọi $(x+I, y+J)$, chọn $r = xb + ya$ thì $r - x = (y-x)a \\in I$ và $r - y = (x-y)b \\in J$, chứng tỏ $f$ toàn ánh; áp dụng Định lí đẳng cấu thứ nhất.",
    "counterexample": "Nếu $I + J \\neq A$ thì đẳng cấu sụp đổ: trong $\\mathbb{Z}$, với $I = (2)$ và $J = (4)$, ta có $I + J = (2) \\neq \\mathbb{Z}$, $I \\cap J = (4) \\neq (8) = IJ$, và $\\mathbb{Z}_4 \\not\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$ (vì $\\mathbb{Z}_4$ có phần tử cấp $4$).",
    "textbookRef": "Chương III & Bổ sung từ Adhikari & Adhikari (2014), §5.6 (Định lí 5.6.1)"
  },
  {
    "id": "c3-ideal-sum-product-comaximal",
    "chapter": 3,
    "title": "Tổng $I + J$, Tích $IJ$ của hai ideal & Hai ideal đối cực đại",
    "type": "theorem",
    "statement": "Cho $I, J$ là hai ideal của vành giao hoán có đơn vị $A$. Đặt $I + J = \\{a + b \\mid a \\in I, b \\in J\\}$ và $IJ = \\left\\{\\sum_{k=1}^n a_k b_k \\mid n \\ge 1,\\; a_k \\in I,\\; b_k \\in J\\right\\}$. Khi đó: (1) $I + J$ là ideal nhỏ nhất chứa cả $I$ và $J$; $IJ$ là ideal của $A$ và luôn có $IJ \\subseteq I \\cap J$. (2) Hai ideal $I, J$ gọi là **đối cực đại (nguyên tố cùng nhau)** nếu $I + J = A$ (tương đương $\\exists i \\in I, j \\in J: i + j = 1_A$). Khi $I + J = A$, ta có $IJ = I \\cap J$. Đặc biệt, hai ideal cực đại phân biệt bất kỳ $I \\neq J$ luôn đối cực đại nên $IJ = I \\cap J$.",
    "intuition": "Lưu ý định nghĩa $IJ$ phải là **tổng hữu hạn** các tích $a_k b_k$ chứ không chỉ tập $\\{ab \\mid a \\in I, b \\in J\\}$ (vì tập các tích đơn nói chung không đóng với phép cộng!). Khi $I, J$ cực đại phân biệt, $I \\subsetneq I + J \\subseteq A$ buộc $I + J = A$, mở khóa ngay $i + j = 1_A$ để chứng minh $I \\cap J \\subseteq IJ$.",
    "keyProofIdea": [
      "**Chứng minh $I + J = A \\Rightarrow IJ = I \\cap J$:**",
      "Chiều $IJ \\subseteq I \\cap J$: Mọi hạng tử $a_k b_k$ đều thuộc $I$ (vì $a_k \\in I$) và thuộc $J$ (vì $b_k \\in J$), nên tổng hữu hạn của chúng thuộc $I \\cap J$.",
      "Chiều $I \\cap J \\subseteq IJ$: Từ $I + J = A$, tồn tại $i \\in I, j \\in J$ sao cho $i + j = 1_A$.",
      "Lấy $x \\in I \\cap J$: viết $x = x \\cdot 1_A = x(i + j) = xi + xj$.",
      "Vì $x \\in J, i \\in I$ (và $A$ giao hoán) nên $xi = ix \\in IJ$; vì $x \\in I, j \\in J$ nên $xj \\in IJ$.",
      "Suy ra $x = ix + xj \\in IJ$, hoàn tất $IJ = I \\cap J$."
    ],
    "counterexample": "Nếu $I, J$ không đối cực đại thì $IJ \\subsetneq I \\cap J$: trong $\\mathbb{Z}$, lấy $I = 2\\mathbb{Z}$ và $J = 2\\mathbb{Z}$ thì $IJ = 4\\mathbb{Z} \\subsetneq 2\\mathbb{Z} = I \\cap J$. Đặc biệt, dù $I, J$ là hai ideal cực đại phân biệt, tích $IJ = I \\cap J$ **không bao giờ** là ideal nguyên tố (chọn $a \\in I \\setminus J, b \\in J \\setminus I$ thì $ab \\in IJ$ nhưng $a, b \\notin IJ$).",
    "textbookRef": "Chương III, §3 (Đề K72 CLC, K74A thầy Lộc)"
  },
  {
    "id": "c6-roots-poly-domain",
    "chapter": 6,
    "title": "Định lí Bézout & Số nghiệm tối đa của đa thức trên Miền nguyên",
    "type": "theorem",
    "statement": "Cho $A$ là vành giao hoán có đơn vị $1$ và $f(x) \\in A[x]$, $a \\in A$. (1) **Định lí số dư (Bézout):** Tồn tại duy nhất $q(x) \\in A[x]$ sao cho $f(x) = (x - a)q(x) + f(a)$; suy ra $(x - a) \\mid f(x) \\Leftrightarrow f(a) = 0$. (2) Nếu $A$ là **miền nguyên** và $f(x) \\neq 0$ có $\\deg f = n$, thì $f$ có **không quá $n$ nghiệm phân biệt** trong $A$. Hệ quả: Hai đa thức bậc $\\le n$ trên miền nguyên trùng nhau tại $n+1$ điểm thì bằng nhau đồng nhất.",
    "intuition": "Tính chất 'đa thức bậc $n$ có tối đa $n$ nghiệm' không phải lúc nào cũng đúng trên vành tùy ý — nó phụ thuộc trực tiếp vào việc $A$ **không có ước của $0$** để tách từng nhân tử $(x - a_i)$.",
    "keyProofIdea": "Quy nạp theo $n = \\deg f$: nếu $a_1$ là một nghiệm thì $f(x) = (x - a_1)q(x)$ với $\\deg q = n - 1$. Nếu $a_2 \\neq a_1$ là nghiệm khác thì $0 = f(a_2) = (a_2 - a_1)q(a_2)$. Vì $A$ là miền nguyên và $a_2 - a_1 \\neq 0$ nên $q(a_2) = 0$; theo giả thiết quy nạp $q$ có tối đa $n - 1$ nghiệm.",
    "counterexample": "Trên vành $\\mathbb{Z}_8$ (có ước của $0$), đa thức bậc $2$ là $f(x) = x^2 - \\bar{1} \\in \\mathbb{Z}_8[x]$ có tới **4 nghiệm** phân biệt là $\\bar{1}, \\bar{3}, \\bar{5}, \\bar{7}$! Trên trường hữu hạn $\\mathbb{Z}_p$, đa thức $x^p - x$ khác $0$ nhưng bằng $0$ tại mọi điểm của $\\mathbb{Z}_p$ (không mâu thuẫn vì $\\mathbb{Z}_p$ chỉ có $p$ phần tử, không phải vô hạn).",
    "textbookRef": "Chương VI & Bổ sung từ Adhikari & Adhikari (2014), §6.5 (Bài 16–21)"
  }
];
})();

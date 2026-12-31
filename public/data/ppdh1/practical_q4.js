(function () {
  window.QUIZ_DATA = window.QUIZ_DATA || {};
  window.QUIZ_DATA.ppdh1 = window.QUIZ_DATA.ppdh1 || {};

  window.QUIZ_DATA.ppdh1.practical = [
  {
    "id": "q4-01",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-01-vase.svg",
    "figureCaption": "Hình minh họa mặt cắt bình gốm tròn xoay.",
    "source": "Đề cuối kỳ K74A+CLC (Đề 12) — Câu 4.2 (Hệ CLC)",
    "title": "Thể tích đất sét làm bình gốm tròn xoay có độ dày 1 cm",
    "statement": "Một bình gốm có mặt trong là mặt tròn xoay sinh bởi đồ thị hàm số $y = \\dfrac{1}{175}x^2 + \\dfrac{3}{35}x + 5$ ($0 \\le x \\le 30$, đơn vị $x, y$ tính theo $\\text{cm}$) khi quay quanh trục $Ox$. Biết thành bình có độ dày không đổi theo phương bán kính là $1\\text{ cm}$ (không tính phần đáy). Tính thể tích đất sét cần dùng để tạo thành bình gốm đó (theo $\\text{cm}^3$).",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Phân tích GT – KL & mô hình hóa mặt cắt)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Các em hãy quan sát hình vẽ mặt cắt dọc của chiếc bình gốm. Bài toán cho biết đối tượng hình học nào, đường sinh mặt trong có phương trình gì và giới hạn trên đoạn nào của trục $Ox$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, mặt trong bình là mặt tròn xoay quanh trục $Ox$ sinh bởi $f(x) = \\dfrac{1}{175}x^2 + \\dfrac{3}{35}x + 5$ trên đoạn $[0; 30]$ (đơn vị $\\text{cm}$). Thành bình dày đều $1\\text{ cm}$ theo phương bán kính và không tính phần đáy.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vậy yêu cầu cần tìm của bài toán là đại lượng nào? Em hiểu độ dày $1\\text{ cm}$ theo phương bán kính trên hình mặt cắt nghĩa là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Bài toán yêu cầu tính thể tích đất sét $V$ ($\\text{cm}^3$) tạo nên phần thành bình. Tại mỗi hoành độ $x \\in [0; 30]$, bán kính mặt ngoài lớn hơn bán kính mặt trong đúng $1\\text{ cm}$, tức là $g(x) = f(x) + 1$.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Quy lạ về quen — Hiệu hai khối tròn xoay)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ta đã biết công thức tích phân tính thể tích khối tròn xoay đặc quanh $Ox$. Làm thế nào để tính thể tích lớp vỏ rỗng (phần đất sét) từ hai khối tròn xoay đặc?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em lấy thể tích khối tròn xoay bọc ngoài $V_{\\text{ngoài}}$ sinh bởi $g(x) = f(x)+1$ trừ đi thể tích phần rỗng bên trong $V_{\\text{trong}}$ sinh bởi $f(x)$: $V = \\pi \\int_0^{30} [g(x)]^2\\,dx - \\pi \\int_0^{30} [f(x)]^2\\,dx$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Rất tốt! Nếu khai triển riêng từng bình phương bậc 4 thì tính rất dài và dễ nhầm. Có cách nào gộp chung dưới một dấu tích phân và rút gọn trước khi lấy nguyên hàm không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ có ạ! Ta gộp thành $\\pi \\int_0^{30} \\big[(f(x)+1)^2 - f(x)^2\\big]\\,dx = \\pi \\int_0^{30} \\big(2f(x)+1\\big)\\,dx$. Biểu thức chỉ còn bậc hai nên tính nguyên hàm rất nhanh!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy thực hiện đầy đủ các bước tính toán và ghi kết luận chính xác.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đặt $f(x) = \\dfrac{1}{175}x^2 + \\dfrac{3}{35}x + 5$ với $0 \\le x \\le 30$. Đường sinh mặt ngoài là $g(x) = f(x) + 1$.<br>Thể tích đất sét tạo nên thành bình (không tính phần đáy) là:<br>$$V = V_{\\text{ngoài}} - V_{\\text{trong}} = \\pi \\int_0^{30} \\big[(f(x)+1)^2 - f(x)^2\\big]\\,dx = \\pi \\int_0^{30} \\big(2f(x) + 1\\big)\\,dx$$<br>$$= \\pi \\int_0^{30} \\left(\\dfrac{2}{175}x^2 + \\dfrac{6}{35}x + 11\\right)dx = \\pi \\left[\\dfrac{2}{525}x^3 + \\dfrac{3}{35}x^2 + 11x\\right]_0^{30}$$<br>$$= \\pi \\left(\\dfrac{720}{7} + \\dfrac{540}{7} + 330\\right) = \\pi(180 + 330) = 510\\pi \\approx 1602{,}21\\text{ (cm}^3\\text{)}.$$<br>Vậy cần dùng $510\\pi \\approx 1602{,}21\\text{ cm}^3$ đất sét.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Ước lượng thực tế, tránh bẫy & mở rộng)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Làm sao ta kiểm tra nhanh kết quả $1602{,}21\\text{ cm}^3$ có hợp lí với thực tế không? Và học sinh thường mắc lỗi sai nghiêm trọng nào ở bài này?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, bình cao $30\\text{ cm}$, bán kính trung bình khoảng $8{,}5\\text{ cm}$ nên diện tích xung quanh xấp xỉ $2\\pi(8{,}5)\\cdot 30 \\approx 1602\\text{ cm}^2$, nhân độ dày $1\\text{ cm}$ ra đúng khoảng $1600\\text{ cm}^3$! Lỗi hay gặp nhất là nhầm $[g(x)]^2 - [f(x)]^2$ thành $[g(x) - f(x)]^2 = 1^2$, ra sai thành $30\\pi$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Chính xác! Nếu thành bình có độ dày tổng quát $d$ theo phương bán kính, em hãy khái quát công thức và đề xuất một câu hỏi thực tế mở rộng.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Công thức tổng quát là $V = \\pi \\int_a^b \\big(2d\\,f(x) + d^2\\big)\\,dx$. Ta có thể mở rộng thêm: tính luôn phần đáy bình là khối trụ đặc dày $1{,}5\\text{ cm}$ tại $x = 0$, hoặc tính khối lượng đất sét biết khối lượng riêng là $1{,}8\\text{ g/cm}^3$.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Một chén sứ tròn xoay có mặt trong sinh bởi $y = \\dfrac{1}{10}x^2 + 3$ ($0 \\le x \\le 10$, cm) quay quanh $Ox$, thành chén dày $0{,}5\\text{ cm}$ theo phương bán kính. Tính thể tích men sứ tạo thành chén."
    },
    "rubric": [
      "B1 (0,5đ): Hệ thống câu hỏi đối thoại GV–HS tách đúng GT–KL, làm rõ ý nghĩa hình học của độ dày $1\\text{ cm}$ theo phương bán kính.",
      "B2 (0,5đ): Dẫn dắt được $V = V_{\\text{ngoài}} - V_{\\text{trong}}$ và mẹo rút gọn hằng đẳng thức $(f+1)^2 - f^2 = 2f + 1$.",
      "B3 (0,5đ): Trình bày lời giải toán học chính xác ($V = 510\\pi \\approx 1602{,}21\\text{ cm}^3$).",
      "B4 (0,5đ): Kiểm tra bằng ước lượng thực tế, cảnh báo lỗi $[g-f]^2$ và khái quát/mở rộng bài toán."
    ]
  },
  {
    "id": "q4-02",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-02-cable.svg",
    "figureCaption": "Hình minh họa đường dây điện từ nhà máy $A$ ra đảo $C$.",
    "source": "Đề cuối kỳ K72A+CLC (Đề 11) — Câu 4.2 (Hệ CLC)",
    "title": "Tối ưu chi phí kéo dây điện từ nhà máy đất liền ra đảo",
    "statement": "Cần kéo đường dây điện từ nhà máy điện tại điểm $A$ trên bờ biển thẳng đến hòn đảo tại điểm $C$. Gọi $B$ là hình chiếu vuông góc của $C$ lên đường bờ biển $AB$, biết $CB = 4\\text{ km}$ và $AB = 10\\text{ km}$. Chi phí lắp đặt mỗi $\\text{km}$ dây điện trên đất liền là $30$ triệu đồng và dưới biển là $50$ triệu đồng. Hỏi phải chọn điểm chuyển tiếp $M$ trên đoạn $AB$ cách $A$ bao nhiêu $\\text{km}$ để tổng chi phí lắp đặt là nhỏ nhất?",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Mô hình hóa hình học & xác định biến động)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát sơ đồ bờ biển và hòn đảo, em hãy tóm tắt giả thiết hình học và đại lượng cần tìm tối ưu.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, tam giác $ABC$ vuông tại $B$ với $CB = 4\\text{ km}$, $AB = 10\\text{ km}$. Điểm $M$ di động trên đoạn $AB$; đường dây đi theo đường gấp khúc $A \\to M \\to C$ gồm đoạn trên bờ $AM$ (đơn giá $30$ triệu/km) và đoạn dưới biển $MC$ (đơn giá $50$ triệu/km).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Cần tìm vị trí điểm $M$ như thế nào, và có ràng buộc gì đối với $M$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta cần tìm khoảng cách $AM$ sao cho tổng chi phí $T = 30\\,AM + 50\\,MC$ đạt giá trị nhỏ nhất, với $M$ nằm trên đoạn $AB$ nên $0 \\le AM \\le 10$.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Chọn ẩn khéo léo & phương pháp đạo hàm)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Để biểu diễn $T$ thành hàm một biến, ta nên đặt ẩn $x$ là $AM$ hay $BM$ để biểu thức căn thức tính $MC$ gọn hơn?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Nên đặt $BM = x$ ($0 \\le x \\le 10$) ạ! Khi đó $AM = 10 - x$ và theo định lí Pythagore trong $\\triangle MBC$ vuông tại $B$, ta có $MC = \\sqrt{x^2 + 16}$, gọn hơn rất nhiều so với $\\sqrt{(10-x)^2+16}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Khi đã có hàm chi phí $C(x) = 30(10 - x) + 50\\sqrt{x^2 + 16}$ liên tục trên đoạn $[0; 10]$, ta dùng công cụ nào để tìm GTNN?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta tính đạo hàm $C'(x)$, giải $C'(x) = 0$ tìm nghiệm thuộc $(0; 10)$, rồi so sánh giá trị của $C(x)$ tại điểm dừng và hai đầu mút $x = 0$, $x = 10$ (hoặc lập bảng biến thiên). Cuối cùng nhớ tính lại $AM = 10 - x$ theo đúng câu hỏi của đề!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải hoàn chỉnh trên bảng.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đặt $BM = x$ ($\\text{km}$), điều kiện $0 \\le x \\le 10$. Khi đó $AM = 10 - x$ và $MC = \\sqrt{x^2 + 16}$.<br>Tổng chi phí lắp đặt (triệu đồng) là:<br>$$C(x) = 30(10 - x) + 50\\sqrt{x^2 + 16} = 300 - 30x + 50\\sqrt{x^2 + 16}, \\quad x \\in [0; 10].$$<br>Đạo hàm: $C'(x) = -30 + \\dfrac{50x}{\\sqrt{x^2 + 16}}$.<br>Giải $C'(x) = 0 \\Leftrightarrow 50x = 30\\sqrt{x^2 + 16} \\Leftrightarrow 5x = 3\\sqrt{x^2 + 16}$ (với $x \\ge 0$)<br>$$\\Leftrightarrow 25x^2 = 9(x^2 + 16) \\Leftrightarrow 16x^2 = 144 \\Leftrightarrow x = 3 \\in [0; 10].$$<br>So sánh các giá trị: $C(0) = 500$; $C(3) = 300 - 90 + 250 = 460$; $C(10) = 50\\sqrt{116} \\approx 538{,}52$.<br>Vậy tổng chi phí nhỏ nhất là $460$ triệu đồng khi $BM = 3\\text{ km}$, tức là chọn điểm $M$ cách $A$ một khoảng $AM = 10 - 3 = 7\\text{ km}$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (So sánh biên, liên hệ Vật lí & mở rộng)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Kết quả $460$ triệu đồng có tốt hơn hai phương án đi thẳng dưới biển hay đi hết đất liền không? Em có nhận ra quy luật Vật lí thú vị nào từ góc $\\alpha = \\widehat{MCB}$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ có ạ: kéo thẳng dưới biển hết $\\approx 538{,}5$ triệu, kéo dọc bờ tới $B$ rồi ra đảo hết $500$ triệu, đều đắt hơn $460$ triệu! Tại điểm tối ưu $x = 3$, $\\sin\\alpha = \\dfrac{3}{5} = \\dfrac{30}{50}$ — đúng bằng tỉ số đơn giá (tương tự định luật khúc xạ ánh sáng Snell)!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Xuất sắc! Vậy nếu bờ biển ngắn hơn, giả sử $AB = 2\\text{ km}$ (nhỏ hơn nghiệm dừng $x_0 = 3\\text{ km}$) thì điểm $M$ tối ưu sẽ ở đâu?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Khi $AB = 2\\text{ km}$, trên $[0; 2]$ ta có $C'(x) < 0$ nên hàm nghịch biến toàn miền; chi phí nhỏ nhất đạt tại biên $x = 2$, tức $M \\equiv A$ — kéo thẳng dây dưới biển từ $A$ ra $C$!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Một người ở vị trí $A$ trên bờ hồ thẳng muốn đi tới đảo $C$ cách bờ $CB = 3\\text{ km}$ ($AB = 8\\text{ km}$), biết vận tốc chạy bộ trên bờ là $10\\text{ km/h}$ và chèo thuyền là $6\\text{ km/h}$. Tìm vị trí $M \\in AB$ để tổng thời gian đi là ngắn nhất."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại giúp HS vẽ đúng tam giác vuông $ABC$, xác định biến động $M \\in AB$ và hàm chi phí.",
      "B2 (0,5đ): Dẫn dắt chọn ẩn khéo léo $x = BM$ (nhắc quy đổi lại $AM = 10 - x$) và dùng đạo hàm trên $[0; 10]$.",
      "B3 (0,5đ): Giải đúng $x = 3\\text{ km}$, kết luận đúng $AM = 7\\text{ km}$ và $C_{\\min} = 460$ triệu đồng.",
      "B4 (0,5đ): Kiểm tra biên, liên hệ định luật Snell và khai thác trường hợp suy biến $AB < 3\\text{ km}$."
    ]
  },
  {
    "id": "q4-03",
    "difficulty": "moderate",
    "type": "polya",
    "track": "K-VI",
    "domain": "Xác suất – Thống kê",
    "isRealWorld": true,
    "source": "Việt hóa chuẩn đề cuối kỳ K74K — Câu 4",
    "title": "Xác suất chọn 3 chiếc tất theo thứ tự không hoàn lại",
    "statement": "Trong một ngăn kéo có $4$ chiếc tất đen, $6$ chiếc tất xanh và $8$ chiếc tất trắng (các chiếc tất có kích cỡ như nhau). Lấy ngẫu nhiên lần lượt từng chiếc một $3$ chiếc tất ra khỏi ngăn kéo theo cách không hoàn lại. Tính xác suất để chiếc thứ nhất màu xanh, chiếc thứ hai màu đen và chiếc thứ ba màu xanh.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Nhận diện phép thử có thứ tự & không hoàn lại)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Các em hãy đọc kĩ đề và cho biết trong ngăn kéo có tổng cộng bao nhiêu chiếc tất? Phép thử lấy $3$ chiếc tất có hai đặc điểm quan trọng nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, tổng số tất là $4 + 6 + 8 = 18$ chiếc. Phép thử lấy lần lượt từng chiếc nên <em>có thứ tự</em> và <em>không hoàn lại</em> (lấy ra không bỏ lại vào ngăn kéo).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Biến cố cần tính xác suất là gì? Cụm từ 'không hoàn lại' ảnh hưởng thế nào đến số lượng tất ở lần rút thứ 2 và thứ 3?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Biến cố $A$: 'Lần 1 xanh, lần 2 đen, lần 3 xanh'. Vì không hoàn lại nên sau lần 1 chỉ còn $17$ chiếc (trong đó còn $5$ xanh, $4$ đen), và sau lần 2 chỉ còn $16$ chiếc (còn $5$ xanh).</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Định hướng quy tắc nhân xác suất có điều kiện)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ta có thể phân tích biến cố $A$ thành giao của $3$ biến cố nối tiếp $E_1, E_2, E_3$ theo từng lần rút không? Khi đó dùng công thức nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ được ạ! Đặt $E_1$: 'Lần 1 xanh', $E_2$: 'Lần 2 đen', $E_3$: 'Lần 3 xanh'. Vì các lần rút phụ thuộc nhau nên ta áp dụng công thức nhân xác suất có điều kiện: $P(A) = P(E_1)\\cdot P(E_2 \\mid E_1)\\cdot P(E_3 \\mid E_1 E_2)$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ngoài công thức nhân xác suất, ta còn có thể giải bằng định nghĩa cổ điển (đếm chỉnh hợp) không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Có ạ! Không gian mẫu là số cách rút có thứ tự $3$ chiếc từ $18$ chiếc: $|\\Omega| = A_{18}^3 = 18 \\times 17 \\times 16$, còn số kết quả thuận lợi là $6 \\times 4 \\times 5$. Em sẽ dùng cách nhân xác suất để giải và dùng cách đếm để kiểm tra lại!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chặt chẽ từng bước.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Tổng số chiếc tất ban đầu là $4 + 6 + 8 = 18$.<br>Gọi $E_1$: 'Chiếc thứ nhất màu xanh'; $E_2$: 'Chiếc thứ hai màu đen'; $E_3$: 'Chiếc thứ ba màu xanh'.<br>• Lần 1: $P(E_1) = \\dfrac{6}{18} = \\dfrac{1}{3}$.<br>• Khi $E_1$ đã xảy ra, còn $17$ chiếc (trong đó $4$ đen, $5$ xanh): $P(E_2 \\mid E_1) = \\dfrac{4}{17}$.<br>• Khi $E_1, E_2$ đã xảy ra, còn $16$ chiếc (trong đó $5$ xanh): $P(E_3 \\mid E_1 E_2) = \\dfrac{5}{16}$.<br>Theo quy tắc nhân xác suất:<br>$$P(A) = \\dfrac{6}{18} \\cdot \\dfrac{4}{17} \\cdot \\dfrac{5}{16} = \\dfrac{120}{4896} = \\dfrac{5}{204} \\approx 0{,}0245 \\text{ (khoảng } 2{,}45\\%).$$</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Kiểm tra chéo & so sánh biến thể)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy kiểm tra lại bằng cách đếm chỉnh hợp. Nếu đề bài bỏ yêu cầu thứ tự — chỉ cần rút được '2 chiếc xanh và 1 chiếc đen' — thì xác suất thay đổi ra sao?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Kiểm tra chéo: $\\dfrac{6 \\times 4 \\times 5}{18 \\times 17 \\times 16} = \\dfrac{120}{4896} = \\dfrac{5}{204}$ (khớp hoàn toàn!). Nếu không yêu cầu thứ tự, chiếc tất đen có thể xuất hiện ở vị trí 1, 2 hoặc 3 nên xác suất tăng gấp $3$ lần: $3 \\times \\dfrac{5}{204} = \\dfrac{5}{68} = \\dfrac{C_6^2 C_4^1}{C_{18}^3}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Còn nếu phép thử là <em>có hoàn lại</em> thì sao?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Khi có hoàn lại, các lần rút độc lập với nhau nên $P = \\dfrac{6}{18} \\cdot \\dfrac{4}{18} \\cdot \\dfrac{6}{18} = \\dfrac{2}{81} \\approx 2{,}47\\%$.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Một hộp có $5$ bi đỏ và $7$ bi xanh. Lấy ngẫu nhiên lần lượt $3$ bi không hoàn lại. Tính xác suất để bi thứ nhất màu đỏ, bi thứ hai màu xanh và bi thứ ba màu đỏ."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại làm rõ 2 đặc trưng 'có thứ tự' và 'không hoàn lại' của phép thử.",
      "B2 (0,5đ): Dẫn dắt được quy tắc nhân xác suất có điều kiện (kèm ý tưởng đối chiếu chỉnh hợp).",
      "B3 (0,5đ): Tính chính xác $P(A) = \\dfrac{5}{204} \\approx 2{,}45\\%$.",
      "B4 (0,5đ): Kiểm tra chéo bằng cách 2 và so sánh với biến thể không thứ tự / có hoàn lại."
    ]
  },
  {
    "id": "q4-04",
    "difficulty": "moderate",
    "type": "polya",
    "track": "A",
    "domain": "Đại số – Giải tích",
    "isRealWorld": true,
    "source": "Đề cuối kỳ K72A+CLC (Đề 11) — Câu 4.1 (Hệ A)",
    "title": "Tốc độ tăng dân số theo mô hình hàm mũ",
    "statement": "Giả sử dân số của một quốc gia sau $t$ năm kể từ năm $2023$ được mô hình hóa bởi công thức $N(t) = 100\\,e^{0{,}012t}$ (triệu người), với $0 \\le t \\le 50$. Hỏi vào năm nào thì tốc độ tăng dân số của quốc gia đó đạt mức $1{,}6$ triệu người/năm?",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Phân biệt dân số $N(t)$ và tốc độ tăng $N'(t)$)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trong bài toán này, biến $t$ được tính từ mốc thời gian nào và nằm trong đoạn nào? Đại lượng $1{,}6$ triệu người/năm là giá trị của dân số hay của một đại lượng khác?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, $t \\in [0; 50]$ là số năm tính từ mốc năm $2023$. Còn $1{,}6$ triệu người/năm không phải dân số $N(t)$ mà là <em>tốc độ tăng dân số</em> tại thời điểm $t$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Đề bài hỏi 'vào năm nào', vậy sau khi tìm được $t$ ta phải làm gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta phải kiểm tra $t \\in [0; 50]$ rồi cộng thêm mốc $2023$ để kết luận năm tương ứng ạ.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Dùng đạo hàm biểu thị tốc độ tức thời)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trong Giải tích, công cụ nào biểu thị tốc độ biến thiên tức thời của hàm số $N(t)$ theo thời gian $t$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đó là đạo hàm $N'(t)$ ạ! Vì $(e^{ku})' = k\\,e^{ku}$ nên ta tính được ngay $N'(t) = 100 \\cdot 0{,}012\\,e^{0{,}012t}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Sau khi thiết lập phương trình $N'(t) = 1{,}6$, em sẽ giải tìm $t$ bằng phép toán nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em cô lập $e^{0{,}012t}$ ở một vế rồi lấy lôgarit tự nhiên ($\\ln$) hai vế để tìm $t$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy thực hiện phép tính và kết luận rõ ràng.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Tốc độ tăng dân số tại thời điểm $t$ (triệu người/năm) là:<br>$$N'(t) = 100 \\cdot 0{,}012\\,e^{0{,}012t} = 1{,}2\\,e^{0{,}012t}.$$<br>Theo giả thiết $N'(t) = 1{,}6$, ta có:<br>$$1{,}2\\,e^{0{,}012t} = 1{,}6 \\Leftrightarrow e^{0{,}012t} = \\dfrac{4}{3} \\Leftrightarrow 0{,}012t = \\ln\\left(\\dfrac{4}{3}\\right)$$<br>$$\\Leftrightarrow t = \\dfrac{\\ln(4/3)}{0{,}012} \\approx \\dfrac{0{,}28768}{0{,}012} \\approx 23{,}97 \\text{ (năm)}.$$<br>Giá trị $t \\approx 23{,}97$ thỏa mãn $0 \\le t \\le 50$. Vì $2023 + 23{,}97 = 2046{,}97$, nên vào cuối năm $2046$ (làm tròn sang đầu năm $2047$), tốc độ tăng dân số đạt mức $1{,}6$ triệu người/năm.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Kiểm chứng ngược & mở rộng mô hình)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hãy thay thử $t = 0$ và $t = 24$ vào $N'(t)$ để kiểm tra tính hợp lí. Em thấy tốc độ tăng $N'(t)$ liên hệ thế nào với quy mô dân số $N(t)$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Tại $t = 0$ (năm 2023), $N'(0) = 1{,}2 < 1{,}6$; tại $t = 24$, $N'(24) = 1{,}2 e^{0{,}288} \\approx 1{,}6005$ triệu người/năm (khớp!). Đặc biệt $N'(t) = 0{,}012\\,N(t)$, tức tốc độ tăng luôn tỉ lệ thuận với dân số hiện tại (mức $1{,}2\\%$/năm).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nếu hỏi sau bao nhiêu năm dân số tăng gấp đôi so với năm $2023$, kết quả có nằm trong miền $[0; 50]$ không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Giải $e^{0{,}012t} = 2 \\Rightarrow t = \\dfrac{\\ln 2}{0{,}012} \\approx 57{,}8$ năm — vượt ngoài miền mô hình $[0; 50]$, cho thấy mô hình mũ chỉ phù hợp trong khung thời gian giới hạn.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Số lượng vi khuẩn trong một mẻ nuôi cấy sau $t$ giờ là $P(t) = 500\\,e^{0{,}25t}$. Hỏi sau bao nhiêu giờ thì tốc độ sinh trưởng của quần thể vi khuẩn đạt $1000$ con/giờ?"
    },
    "rubric": [
      "B1 (0,5đ): Làm rõ mốc $t=0$ ứng với năm 2023 và phân biệt chính xác $N(t)$ với tốc độ tăng $N'(t)$.",
      "B2 (0,5đ): Dẫn dắt đúng việc tính đạo hàm hàm mũ và dùng $\\ln$ để giải tìm $t$.",
      "B3 (0,5đ): Giải chính xác $t \\approx 23{,}97$ năm và quy đổi sang năm $2047$ (cuối 2046).",
      "B4 (0,5đ): Kiểm chứng ngược, rút ra tính chất $N'(t) = 0{,}012N(t)$ và thảo luận giới hạn miền $[0; 50]$."
    ]
  },
  {
    "id": "q4-05",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-05-cylinder.svg",
    "figureCaption": "Hình minh họa bể chứa nước hình trụ không nắp.",
    "source": "Bài toán chuẩn CLC (Sáng tạo — Tối ưu hóa vật liệu hình học)",
    "title": "Tối ưu chi phí xây bể chứa nước hình trụ không nắp có đáy gia cố",
    "statement": "Một khu công nghiệp cần xây một bể chứa nước hình trụ không nắp có thể tích cố định $V = 16\\pi\\text{ m}^3$. Biết chi phí xây phần đáy (cần gia cố chịu lực) là $400$ nghìn đồng/$\\text{m}^2$ và chi phí xây thành xung quanh là $200$ nghìn đồng/$\\text{m}^2$. Tìm bán kính đáy $r$ và chiều cao $h$ của bể để tổng chi phí xây dựng là nhỏ nhất.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Xác định biến hình học & hàm chi phí)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát hình vẽ bể trụ không nắp, các kích thước nào có thể thay đổi và đại lượng nào cố định?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, bán kính đáy $r > 0$ và chiều cao $h > 0$ thay đổi, còn thể tích cố định $V = \\pi r^2 h = 16\\pi\\text{ m}^3$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vì bể không có nắp, tổng chi phí xây dựng gồm những phần diện tích nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Gồm 1 mặt đáy $S_{\\text{đáy}} = \\pi r^2$ (đơn giá $400$ nghìn/$\\text{m}^2$) và mặt xung quanh $S_{\\text{xq}} = 2\\pi r h$ (đơn giá $200$ nghìn/$\\text{m}^2$). Ta cần tìm $r, h$ để $C = 400\\pi r^2 + 400\\pi r h$ nhỏ nhất.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Khử biến theo ràng buộc & chọn công cụ tối ưu)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hàm chi phí $C$ đang chứa cả $r$ và $h$. Làm thế nào đưa về hàm chỉ còn một biến?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Từ $\\pi r^2 h = 16\\pi$, em rút ngay $h = \\dfrac{16}{r^2}$ thế vào $C$, được $C(r) = 400\\pi\\left(r^2 + \\dfrac{16}{r}\\right)$ với $r > 0$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Để tìm GTNN của $f(r) = r^2 + \\dfrac{16}{r}$ trên $(0; +\\infty)$, ta có thể dùng những công cụ nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Cách 1: Khảo sát đạo hàm $C'(r)$ và lập bảng biến thiên trên $(0; +\\infty)$. Cách 2: Tách $\\dfrac{16}{r} = \\dfrac{8}{r} + \\dfrac{8}{r}$ rồi dùng bất đẳng thức AM-GM cho 3 số dương $r^2, \\dfrac{8}{r}, \\dfrac{8}{r}$ để kiểm tra lại!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chi tiết theo phương pháp đạo hàm.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Điều kiện: $r > 0, h > 0$. Từ $V = \\pi r^2 h = 16\\pi \\Rightarrow h = \\dfrac{16}{r^2}$.<br>Tổng chi phí xây dựng (nghìn đồng) là:<br>$$C(r) = 400\\pi r^2 + 200 \\cdot 2\\pi r \\cdot \\dfrac{16}{r^2} = 400\\pi\\left(r^2 + \\dfrac{16}{r}\\right), \\quad r > 0.$$<br>Đạo hàm: $C'(r) = 400\\pi\\left(2r - \\dfrac{16}{r^2}\\right) = 0 \\Leftrightarrow r^3 = 8 \\Leftrightarrow r = 2\\text{ (m)}$.<br>Bảng biến thiên trên $(0; +\\infty)$: $C'(r) < 0$ trên $(0; 2)$ và $C'(r) > 0$ trên $(2; +\\infty)$, nên $C(r)$ đạt GTNN tại $r = 2\\text{ m}$.<br>Khi đó $h = \\dfrac{16}{2^2} = 4\\text{ m}$ và $C_{\\min} = 400\\pi(4 + 8) = 4800\\pi \\approx 15\\,079{,}64$ nghìn đồng ($\\approx 15{,}08$ triệu đồng).</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Đối chiếu AM-GM & phát hiện quy luật)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy kiểm tra kết quả bằng AM-GM và nhận xét tỉ số $h/r$ tại điểm tối ưu!</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Theo AM-GM: $r^2 + \\dfrac{8}{r} + \\dfrac{8}{r} \\ge 3\\sqrt[3]{64} = 12 \\Rightarrow C \\ge 4800\\pi$, dấu bằng khi $r^2 = \\dfrac{8}{r} \\Leftrightarrow r = 2$ (khớp tuyệt đối!). Thú vị là tỉ số $h/r = 4/2 = 2$, bằng đúng tỉ số đơn giá đáy trên thành bên ($400/200 = 2$)!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Đúng rồi! Với đơn giá đáy là $a$, thành bên là $b$, ta luôn có quy luật tổng quát $h/r = a/b$. Nếu bể có thêm nắp (đơn giá $c$), các em thử tìm công thức tỉ số $h/r$ mới nhé.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Xây bể nước hình trụ có nắp thể tích $V = 54\\pi\\text{ m}^3$, đơn giá đáy $300$ nghìn/$\\text{m}^2$, nắp $100$ nghìn/$\\text{m}^2$, thành xung quanh $200$ nghìn/$\\text{m}^2$. Tìm $r, h$ để tổng chi phí nhỏ nhất."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại xác định đúng $r, h > 0$, ràng buộc $V = 16\\pi$ và hàm chi phí không nắp.",
      "B2 (0,5đ): Dẫn dắt khử biến $h = 16/r^2$ và định hướng đạo hàm (kèm kiểm tra AM-GM).",
      "B3 (0,5đ): Giải chính xác $r = 2\\text{ m}, h = 4\\text{ m}$, $C_{\\min} = 4800\\pi$ nghìn đồng.",
      "B4 (0,5đ): Đối chiếu AM-GM, phát hiện quy luật $h/r = a/b$ và đề xuất mở rộng có nắp."
    ]
  },
  {
    "id": "q4-06",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": true,
    "source": "Bài toán chuẩn CLC (Sáng tạo — Mô hình hóa hàm mũ–lôgarit)",
    "title": "Định luật làm nguội Newton và thời gian nguội của nước sôi",
    "statement": "Theo định luật làm nguội Newton, nhiệt độ $T(t)$ (tính bằng $^\\circ\\text{C}$) của một vật đặt trong môi trường có nhiệt độ không đổi $T_0$ sau $t$ phút được cho bởi $T(t) = T_0 + (T_{\\text{đầu}} - T_0)e^{-kt}$ ($k > 0$). Một cốc nước sôi $100^\\circ\\text{C}$ được đặt trong phòng điều hòa có nhiệt độ không đổi $20^\\circ\\text{C}$. Biết sau $5$ phút, nhiệt độ nước giảm còn $60^\\circ\\text{C}$. Hỏi sau bao nhiêu phút kể từ lúc đặt vào phòng thì nhiệt độ nước còn $30^\\circ\\text{C}$?",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Gán chính xác các tham số vào mô hình)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trong công thức $T(t) = T_0 + (T_{\\text{đầu}} - T_0)e^{-kt}$, em hãy gán đúng các số liệu đề bài cho vào từng kí hiệu và chỉ ra ẩn nào chưa biết.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô: nhiệt độ phòng $T_0 = 20^\\circ\\text{C}$, nhiệt độ ban đầu $T_{\\text{đầu}} = 100^\\circ\\text{C}$, và tại $t = 5$ phút ta có $T(5) = 60^\\circ\\text{C}$. Hằng số làm nguội $k > 0$ chưa biết.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Và bài toán yêu cầu ta tìm đại lượng nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Tìm thời gian $t > 0$ (phút) kể từ lúc đặt vào phòng sao cho $T(t) = 30^\\circ\\text{C}$.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Quy về 2 bước liên tiếp & giữ biểu thức chính xác)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ta phải xử lí ẩn trung gian $k$ như thế nào trước khi tìm $t$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em dùng dữ kiện $T(5) = 60$ để tìm $e^{-5k}$ (hoặc $k$), sau đó thay vào phương trình $T(t) = 30$ để giải tìm $t$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Một mẹo tính toán rất hay: liệu có nên bấm máy tính làm tròn số thập phân của $k$ ngay từ bước 1 không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Không nên ạ! Nếu giữ nguyên dạng chính xác $e^{-5k} = \\dfrac{1}{2}$ thì $e^{-kt} = (e^{-5k})^{t/5} = \\left(\\dfrac{1}{2}\\right)^{t/5}$, tránh hoàn toàn sai số làm tròn và giải ra số nguyên cực đẹp!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chi tiết.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thay $T_0 = 20$ và $T_{\\text{đầu}} = 100$ vào mô hình, ta được $T(t) = 20 + 80\\,e^{-kt}$.<br>Vì $T(5) = 60$ nên:<br>$$20 + 80\\,e^{-5k} = 60 \\Leftrightarrow e^{-5k} = \\dfrac{40}{80} = \\dfrac{1}{2}.$$<br>Để nhiệt độ nước còn $30^\\circ\\text{C}$, ta giải:<br>$$20 + 80\\,e^{-kt} = 30 \\Leftrightarrow e^{-kt} = \\dfrac{10}{80} = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3.$$<br>Mặt khác $e^{-kt} = \\left(e^{-5k}\\right)^{t/5} = \\left(\\dfrac{1}{2}\\right)^{t/5}$, suy ra $\\dfrac{t}{5} = 3 \\Leftrightarrow t = 15$ (phút).<br>Vậy sau $15$ phút kể từ lúc đặt vào phòng, nhiệt độ nước còn $30^\\circ\\text{C}$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Kiểm chứng trực giác & tiệm cận ngang)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em có thể kiểm tra kết quả $15$ phút bằng tư duy 'chu kì bán rã' mà không cần dùng công thức lôgarit không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ được ạ! Độ chênh nhiệt độ ban đầu so với phòng là $\\Delta T(0) = 100 - 20 = 80^\\circ\\text{C}$. Cứ sau mỗi $5$ phút, độ chênh giảm đi một nửa: $80 \\xrightarrow{5\\text{p}} 40 \\xrightarrow{5\\text{p}} 20 \\xrightarrow{5\\text{p}} 10^\\circ\\text{C}$ (ứng với $20 + 10 = 30^\\circ\\text{C}$) sau đúng $3 \\times 5 = 15$ phút!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Tuyệt vời! Theo em, vì sao nước không bao giờ nguội xuống dưới $20^\\circ\\text{C}$ theo mô hình này?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Vì $\\lim_{t \\to +\\infty} T(t) = 20^\\circ\\text{C}$ (đường thẳng $T = 20$ là tiệm cận ngang), phản ánh đúng định luật cân bằng nhiệt trong thực tế.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Từ mốc $60^\\circ\\text{C}$ (sau $5$ phút đầu), cần thêm bao nhiêu phút nữa để cốc nước nguội xuống còn $25^\\circ\\text{C}$? (Đáp số: thêm $15$ phút nữa, tổng $20$ phút)."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại gán đúng $T_0 = 20, T_{\\text{đầu}} = 100, T(5) = 60$ và xác định ẩn trung gian $k$.",
      "B2 (0,5đ): Dẫn dắt chiến lược 2 bước và giữ chính xác $e^{-5k} = 1/2$ để tránh sai số làm tròn.",
      "B3 (0,5đ): Giải chính xác tuyệt đối $t = 15$ phút.",
      "B4 (0,5đ): Kiểm chứng bằng quy luật giảm một nửa độ chênh nhiệt độ và liên hệ tiệm cận ngang."
    ]
  },
  {
    "id": "q4-07",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Xác suất – Thống kê",
    "isRealWorld": true,
    "source": "Bài toán chuẩn CLC (Sáng tạo — Công thức Bayes trong y tế, CT GDPT 2018 lớp 12)",
    "title": "Xác suất có điều kiện và công thức Bayes trong xét nghiệm sàng lọc bệnh hiếm",
    "statement": "Tỉ lệ người mắc một căn bệnh hiếm $X$ trong cộng đồng là $1\\%$. Một bộ xét nghiệm nhanh bệnh $X$ có độ nhạy $95\\%$ (nếu người bị bệnh thì xác suất cho kết quả dương tính là $0{,}95$) và độ đặc hiệu $98\\%$ (nếu người không bị bệnh thì xác suất cho kết quả âm tính là $0{,}98$). Chọn ngẫu nhiên một người trong cộng đồng đi làm xét nghiệm và nhận kết quả dương tính. Tính xác suất để người đó thực sự mắc bệnh $X$.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Dịch thuật ngữ y khoa sang xác suất có điều kiện)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Gọi $B$ là biến cố 'người được chọn thực sự mắc bệnh $X$' và $D$ là biến cố 'kết quả xét nghiệm dương tính'. Em hãy dịch tỉ lệ mắc bệnh $1\\%$, độ nhạy $95\\%$ và độ đặc hiệu $98\\%$ sang kí hiệu xác suất.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô: $P(B) = 0{,}01 \\Rightarrow P(\\overline{B}) = 0{,}99$; độ nhạy là $P(D \\mid B) = 0{,}95$; độ đặc hiệu là $P(\\overline{D} \\mid \\overline{B}) = 0{,}98 \\Rightarrow P(D \\mid \\overline{B}) = 1 - 0{,}98 = 0{,}02$ (tỉ lệ dương tính giả).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Rất chuẩn! Thế bài toán hỏi $P(D \\mid B)$ hay $P(B \\mid D)$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đề bài biết trước kết quả là dương tính ($D$) và hỏi khả năng thực sự mắc bệnh ($B$), nên cần tính xác suất ngược $P(B \\mid D)$ ạ!</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Sơ đồ cây, Xác suất toàn phần & Công thức Bayes)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Đề bài cho $P(D \\mid B)$ nhưng yêu cầu tính $P(B \\mid D)$ — công thức nào trong chương trình lớp 12 kết nối hai xác suất điều kiện ngược chiều này?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đó là công thức Bayes: $P(B \\mid D) = \\dfrac{P(B)\\,P(D \\mid B)}{P(D)}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Để tính mẫu số $P(D)$, một ca dương tính có thể rơi vào hai nhánh xung khắc nào trên sơ đồ hình cây?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Nhánh 1 là dương tính thật ($B \\cap D$) và nhánh 2 là dương tính giả ($\\overline{B} \\cap D$). Ta áp dụng công thức xác suất toàn phần: $P(D) = P(B)P(D \\mid B) + P(\\overline{B})P(D \\mid \\overline{B})$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy thay số tính chính xác $P(D)$ và $P(B \\mid D)$.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta có $P(B) = 0{,}01$, $P(\\overline{B}) = 0{,}99$, $P(D \\mid B) = 0{,}95$, $P(D \\mid \\overline{B}) = 0{,}02$.<br>Theo công thức xác suất toàn phần:<br>$$P(D) = 0{,}01 \\cdot 0{,}95 + 0{,}99 \\cdot 0{,}02 = 0{,}0095 + 0{,}0198 = 0{,}0293.$$<br>Theo công thức Bayes:<br>$$P(B \\mid D) = \\dfrac{P(B)\\,P(D \\mid B)}{P(D)} = \\dfrac{0{,}0095}{0{,}0293} = \\dfrac{95}{293} \\approx 0{,}3242 \\text{ (khoảng } 32{,}42\\%).$$<br>Vậy xác suất người có kết quả dương tính thực sự mắc bệnh $X$ là khoảng $32{,}42\\%$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Bảng 10 000 người & Nghịch lí tỉ lệ nền)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nhiều người bất ngờ: xét nghiệm chính xác tới $95\\%$–$98\\%$ mà dương tính rồi xác suất mắc bệnh chỉ có $32{,}4\\%$! Em hãy kiểm tra kết quả bằng cách giả sử xét nghiệm $10\\,000$ người để giải thích trực quan nhé.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Trong $10\\,000$ người: có $100$ người bệnh ($95$ dương tính thật) và $9\\,900$ người khỏe mạnh ($9\\,900 \\times 2\\% = 198$ dương tính giả). Tổng cộng có $95 + 198 = 293$ ca dương tính, nhưng chỉ có $95$ ca thực bệnh $\\Rightarrow \\dfrac{95}{293} \\approx 32{,}42\\%$! Do bệnh quá hiếm ($1\\%$) nên số ca dương tính giả áp đảo.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Chính vì 'nghịch lí tỉ lệ nền' này mà y học luôn yêu cầu xét nghiệm khẳng định lần 2. Nếu người đó xét nghiệm độc lập lần 2 và vẫn dương tính thì xác suất mắc bệnh tăng lên bao nhiêu?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Lúc này xác suất nền cập nhật là $P_1(B) = \\dfrac{95}{293}$, áp dụng Bayes lần 2 ta được $P_2(B \\mid D) \\approx 95{,}8\\%$ — độ tin cậy tăng vọt ạ!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Một dây chuyền sản xuất có $2\\%$ sản phẩm lỗi. Máy kiểm tra tự động phát hiện đúng $98\\%$ sản phẩm lỗi nhưng cũng báo lỗi nhầm $1\\%$ sản phẩm đạt chuẩn. Tính xác suất một sản phẩm bị máy báo lỗi thực sự là sản phẩm lỗi."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại dịch chính xác độ nhạy/độ đặc hiệu sang $P(D|B), P(D|\\overline{B})$ và phân biệt $P(B|D)$ với $P(D|B)$.",
      "B2 (0,5đ): Định hướng dùng công thức xác suất toàn phần và công thức Bayes.",
      "B3 (0,5đ): Tính chính xác $P(D) = 0{,}0293$ và $P(B|D) = \\dfrac{95}{293} \\approx 32{,}42\\%$.",
      "B4 (0,5đ): Kiểm chứng trực quan bằng quần thể $10\\,000$ người và giải thích ý nghĩa xét nghiệm lần 2."
    ]
  },
  {
    "id": "q4-08",
    "difficulty": "advanced",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Đề cuối kỳ K73A+CLC — Câu 4.2 (Hệ CLC)",
    "title": "Giải phương trình vô tỉ bằng kĩ thuật tách ghép hằng số & nhân liên hợp",
    "statement": "Giải phương trình trên tập số thực $\\mathbb{R}$: $$(x - 3)\\sqrt{1 + x} - x\\sqrt{4 - x} = 2x^2 - 6x - 3.$$",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (ĐKXĐ, phân tích cấu trúc & dự đoán nghiệm)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nhìn vào phương trình vô tỉ trên, bước đầu tiên các em cần xác định điều kiện gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, điều kiện xác định là $\\begin{cases} 1 + x \\ge 0 \\\\ 4 - x \\ge 0 \\end{cases} \\Leftrightarrow -1 \\le x \\le 4$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát vế phải $2x^2 - 6x - 3 = 2x(x-3) - 3$ và các hệ số ngoài căn là $(x-3)$ và $-x$. Nếu thử các giá trị nguyên làm căn đẹp trong $[-1; 4]$, em phát hiện được những nghiệm nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thử $x = 0$: $\\text{VT} = -3\\cdot 1 - 0 = -3 = \\text{VP}$. Thử $x = 3$: $\\text{VT} = 0 - 3\\cdot 1 = -3 = \\text{VP}$. Vậy phương trình có hai nghiệm đẹp là $x = 0$ và $x = 3$!</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Tách hằng số $-3$ để làm xuất hiện nhân tử chung $x(x-3)$)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ta thấy vế phải là $2x(x-3) - 3$, đã lộ sẵn nhân tử $x(x-3)$, chỉ còn vướng số $-3$. Em hãy nghĩ xem làm sao phân tích $-3$ để ghép vào $(x-3)\\sqrt{1+x}$ và $-x\\sqrt{4-x}$ sao cho khi nhân liên hợp đều sinh ra đúng nhân tử $x(x-3)$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">A! Em nhận ra $(x - 3) - x = -3$ ạ! Nên nếu chuyển $-3$ sang vế trái (hoặc viết $-3 = (x-3) - x$), ta ghép được ngay:<br>$(x-3)(\\sqrt{1+x} - 1) + x(1 - \\sqrt{4-x}) = 2x(x-3)$!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quá tinh tế! Thử kiểm tra khi nhân liên hợp hai ngoặc đó thì tử số ra gì nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Với $\\sqrt{1+x} - 1 = \\dfrac{x}{\\sqrt{1+x}+1}$, nhân thêm $(x-3)$ ra đúng $x(x-3)$. Với $1 - \\sqrt{4-x} = \\dfrac{x-3}{1+\\sqrt{4-x}}$, nhân thêm $x$ cũng ra đúng $x(x-3)$! Sau khi đặt $x(x-3)$ làm nhân tử chung, ta chỉ cần đánh giá phần ngoặc còn lại khác $0$ trên $[-1; 4]$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày hoàn chỉnh lời giải và lập luận thật chặt chẽ phần chứng minh nhân tử còn lại vô nghiệm.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Điều kiện xác định: $-1 \\le x \\le 4$.<br>Biến đổi tương đương phương trình bằng cách viết $-3 = (x - 3) - x$:<br>$$(x - 3)\\sqrt{1 + x} - x\\sqrt{4 - x} = 2x(x - 3) + (x - 3) - x$$<br>$$\\Leftrightarrow (x - 3)\\big(\\sqrt{1 + x} - 1\\big) + x\\big(1 - \\sqrt{4 - x}\\big) = 2x(x - 3)$$<br>Nhân liên hợp từng biểu thức chứa căn (mẫu đều dương vì $\\sqrt{1+x}+1 \\ge 1$ và $1+\\sqrt{4-x} \\ge 1$):<br>$$(x - 3)\\cdot \\dfrac{x}{\\sqrt{1 + x} + 1} + x\\cdot \\dfrac{x - 3}{1 + \\sqrt{4 - x}} - 2x(x - 3) = 0$$<br>$$\\Leftrightarrow x(x - 3)\\left[\\dfrac{1}{\\sqrt{1 + x} + 1} + \\dfrac{1}{1 + \\sqrt{4 - x}} - 2\\right] = 0.$$<br>Với mọi $x \\in [-1; 4]$, ta có $\\sqrt{1+x} \\ge 0 \\Rightarrow \\dfrac{1}{\\sqrt{1+x}+1} \\le 1$ và $\\sqrt{4-x} \\ge 0 \\Rightarrow \\dfrac{1}{1+\\sqrt{4-x}} \\le 1$.<br>Hơn nữa dấu bằng không thể xảy ra đồng thời (vì $x = -1$ và $x = 4$ không đồng thời xảy ra), suy ra:<br>$$\\dfrac{1}{\\sqrt{1 + x} + 1} + \\dfrac{1}{1 + \\sqrt{4 - x}} < 2 \\quad \\forall x \\in [-1; 4].$$<br>Do đó phương trình tương đương $x(x - 3) = 0 \\Leftrightarrow x = 0$ hoặc $x = 3$ (đều thỏa mãn ĐKXĐ).<br><strong>Kết luận:</strong> Tập nghiệm của phương trình là $S = \\{0; 3\\}$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Đánh giá tính chặt chẽ & khái quát hóa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy kiểm tra xem lập luận dấu '$<$' chặt ở Bước 3 đã tuyệt đối an toàn chưa? Liệu học sinh dễ mắc lỗi gì ở đoạn này?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ chặt ạ, vì dấu bằng thứ nhất xảy ra khi $x = -1$, dấu bằng thứ hai khi $x = 4$, hai điều kiện xung khắc nhau nên tổng hai phân thức nhỏ hơn hẳn $2$. Nếu HS quên giải thích không đồng thời xảy ra dấu bằng thì lời giải sẽ bị trừ điểm chặt chẽ.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Rất sâu sắc! Em hãy rút ra kinh nghiệm sư phạm cho dạng phương trình vô tỉ có nhân tử ẩn ở vế phải như thế này.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Khi thấy vế phải có thể tách thành $k\\cdot A(x)B(x) + c$, ta thử tách hằng số $c$ thành tổ hợp tuyến tính của $A(x)$ và $B(x)$ để ghép với hai căn thức rồi nhân liên hợp — cách này ngắn gọn hơn hẳn so với liên hợp bậc nhất!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Giải phương trình $(x - 2)\\sqrt{x + 2} - x\\sqrt{4 - x} = 2x^2 - 4x - 2$ trên $\\mathbb{R}$."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại xác định ĐKXĐ $[-1; 4]$ và dẫn dắt HS dự đoán đủ 2 nghiệm $x = 0, x = 3$.",
      "B2 (0,5đ): Gợi mở khéo léo phép tách $-3 = (x-3) - x$ để ghép liên hợp tạo nhân tử chung $x(x-3)$.",
      "B3 (0,5đ): Biến đổi chính xác và chứng minh chặt chẽ tổng hai phân thức $< 2$ (chỉ rõ dấu bằng không đồng thời).",
      "B4 (0,5đ): Kiểm tra tính chặt chẽ, chỉ ra sai lầm hay gặp và rút ra kinh nghiệm phương pháp."
    ]
  },
  {
    "id": "q4-09",
    "difficulty": "advanced",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Đề cuối kỳ K71A+CLC — Câu 4.2 (Hệ CLC)",
    "title": "Giải hệ phương trình đại số bằng phương pháp đặt ẩn phụ khối",
    "statement": "Giải hệ phương trình trên tập số thực $\\mathbb{R}$: $$\\begin{cases} x^2 + x^3y - xy^2 + xy - y = 1 \\\\ x^4 + y^2 - xy(2x - 1) = 1 \\end{cases}$$",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Quan sát bậc & phát hiện hằng đẳng thức ẩn)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hệ phương trình này có bậc 4 nên không thể rút thế trực tiếp. Các em hãy khai triển phương trình (2): $x^4 - 2x^2y + y^2 + xy = 1$. Em nhìn thấy hằng đẳng thức quen thuộc nào không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, ba số hạng đầu $x^4 - 2x^2y + y^2$ chính là $(x^2 - y)^2$! Vậy phương trình (2) viết gọn thành $(x^2 - y)^2 + xy = 1$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Tuyệt vời! Hãy kiểm tra xem biểu thức $(x^2 - y)$ có xuất hiện trong phương trình (1) không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em nhóm $x^2 - y$ và đặt $xy$ làm nhân tử chung cho $x^3y - xy^2 = xy(x^2 - y)$, phương trình (1) trở thành $(x^2 - y) + xy(x^2 - y) + xy = 1$!</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Đặt ẩn phụ khối $(u, v)$ & quy về hệ đơn giản)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hai khối biểu thức nào lặp lại trong cả hai phương trình? Nếu đặt ẩn phụ thì hệ mới đơn giản ra sao?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đặt $u = x^2 - y$ và $v = xy$. Hệ trở thành $\\begin{cases} u + uv + v = 1 \\\\ u^2 + v = 1 \\end{cases}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Giải hệ theo $(u; v)$ bằng cách nào nhanh nhất?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Từ phương trình dưới rút $v = 1 - u^2$ thế lên phương trình trên (hoặc trừ hai phương trình vế theo vế) để thu được phương trình tích theo $u$, rồi giải ngược tìm $(x; y)$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy giải cẩn thận tất cả các trường hợp của $(u; v)$ để không bỏ sót nghiệm.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đặt $u = x^2 - y$ và $v = xy$, hệ trở thành:<br>$$\\begin{cases} u + uv + v = 1 \\quad (1) \\\\ u^2 + v = 1 \\quad (2) \\end{cases}$$<br>Thế $v = 1 - u^2$ từ (2) vào (1):<br>$$u + u(1 - u^2) + (1 - u^2) = 1 \\Leftrightarrow -u^3 - u^2 + 2u = 0 \\Leftrightarrow u(u - 1)(u + 2) = 0.$$<br>• <strong>TH1:</strong> $u = 0 \\Rightarrow v = 1 \\Rightarrow y = x^2$ và $x^3 = 1 \\Leftrightarrow x = 1, y = 1$.<br>• <strong>TH2:</strong> $u = 1 \\Rightarrow v = 0 \\Rightarrow y = x^2 - 1$ và $x(x^2 - 1) = 0 \\Leftrightarrow (x; y) \\in \\{(0; -1), (1; 0), (-1; 0)\\}$.<br>• <strong>TH3:</strong> $u = -2 \\Rightarrow v = -3 \\Rightarrow y = x^2 + 2$ và $x^3 + 2x + 3 = 0 \\Leftrightarrow (x + 1)(x^2 - x + 3) = 0 \\Leftrightarrow x = -1, y = 3$ (vì $x^2 - x + 3 > 0$).<br><strong>Kết luận:</strong> Hệ có $5$ nghiệm thực: $(1; 1)$, $(0; -1)$, $(1; 0)$, $(-1; 0)$ và $(-1; 3)$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Thử nghiệm & tìm cách biến đổi gọn hơn)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Thử kiểm tra lại cả $5$ cặp nghiệm vào hệ gốc và cho biết điểm nào học sinh dễ làm sót nhất?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Cả $5$ cặp đều thỏa mãn ạ! Lỗi dễ sót nhất là ở TH2 quên nghiệm $x = -1$ hoặc ở TH3 không chứng minh $x^2 - x + 3 > 0$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Còn một mẹo gọn hơn ở hệ $(u; v)$: nếu lấy (1) trừ (2) vế theo vế ngay từ đầu thì sao?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta được $u - u^2 + uv = 0 \\Leftrightarrow u(1 - u + v) = 0$, tách ngay nhánh $u = 0$ và $v = u - 1$ — rút ngắn thao tác khai triển bậc 3!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Giải hệ phương trình $\\begin{cases} (x^2 + y)^2 - xy = 3 \\\\ x^2 + y - xy(x^2 + y) = 1 \\end{cases}$ bằng cách đặt ẩn phụ $u = x^2 + y, v = xy$."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại giúp HS phát hiện hằng đẳng thức $(x^2 - y)^2 + xy = 1$ từ PT(2).",
      "B2 (0,5đ): Dẫn dắt đặt ẩn phụ khối $u = x^2 - y, v = xy$ và định hướng giải theo $u$.",
      "B3 (0,5đ): Tìm đủ và chính xác cả $5$ cặp nghiệm thực, lập luận chặt ở phương trình bậc ba.",
      "B4 (0,5đ): Thử lại nghiệm, gợi ý cách trừ vế theo vế gọn hơn và đề xuất bài toán tương tự."
    ]
  },
  {
    "id": "q4-10",
    "difficulty": "moderate",
    "type": "polya",
    "track": "K-VI",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Việt hóa đề cuối kỳ K72K+K73K — Câu 4",
    "title": "Giải hệ phương trình đối xứng loại II bằng đánh giá tổng bình phương",
    "statement": "Giải hệ phương trình trên tập số thực $\\mathbb{R}$: $$\\begin{cases} x^3 + 1 = 2(x^2 - x + y) \\\\ y^3 + 1 = 2(y^2 - y + x) \\end{cases}$$",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Nhận dạng hệ đối xứng loại II)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát hai phương trình trong hệ, nếu ta hoán vị vai trò của $x$ và $y$ thì điều gì xảy ra?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, phương trình (1) biến thành phương trình (2) và ngược lại. Đây là <em>hệ phương trình đối xứng loại II</em>!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Mục tiêu của bài toán là tìm tất cả các cặp $(x; y) \\in \\mathbb{R}^2$ thỏa mãn hệ.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Trừ vế theo vế tách $(x-y)$ & đánh giá nhân tử còn lại)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Với hệ đối xứng loại II, phép biến đổi quen thuộc đầu tiên giúp xuất hiện nhân tử chung là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta trừ phương trình (1) cho phương trình (2) vế theo vế để làm xuất hiện nhân tử $(x - y)$ ạ!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Sau khi rút $(x - y)$ ra ngoài, phần còn lại là $Q = x^2 + xy + y^2 - 2x - 2y + 4$. Em dự đoán $Q$ có bằng $0$ được không và làm sao chứng minh?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em thấy bậc hai $x^2 + xy + y^2$ luôn dương và có hằng số $+4$ khá lớn, nên có thể viết $Q$ thành tổng các bình phương cộng một số dương (hoặc coi là tam thức bậc hai theo $x$ rồi tính $\\Delta_x < 0$). Khi đó chỉ còn $x = y$!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chi tiết và tìm đủ các nghiệm thực.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Trừ (1) cho (2) vế theo vế:<br>$$x^3 - y^3 = 2(x^2 - y^2) - 4(x - y) \\Leftrightarrow (x - y)(x^2 + xy + y^2 - 2x - 2y + 4) = 0.$$<br>Xét $Q = x^2 + xy + y^2 - 2x - 2y + 4$:<br>$$Q = \\left(x + \\dfrac{y}{2} - 1\\right)^2 + \\dfrac{3}{4}\\left(y - \\dfrac{2}{3}\\right)^2 + \\dfrac{8}{3} \\ge \\dfrac{8}{3} > 0, \\quad \\forall x, y \\in \\mathbb{R}.$$<br>Suy ra $x = y$. Thay $y = x$ vào phương trình (1):<br>$$x^3 + 1 = 2x^2 \\Leftrightarrow x^3 - 2x^2 + 1 = 0 \\Leftrightarrow (x - 1)(x^2 - x - 1) = 0 \\Leftrightarrow x = 1 \\text{ hoặc } x = \\dfrac{1 \\pm \\sqrt{5}}{2}.$$<br><strong>Kết luận:</strong> Hệ có $3$ nghiệm thực là $(1; 1)$, $\\left(\\dfrac{1+\\sqrt{5}}{2}; \\dfrac{1+\\sqrt{5}}{2}\\right)$ và $\\left(\\dfrac{1-\\sqrt{5}}{2}; \\dfrac{1-\\sqrt{5}}{2}\\right)$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Cách 2 dùng hàm đồng biến & mở rộng)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Thử kiểm tra các nghiệm và suy nghĩ xem ở lớp 12, ta có thể giải nhanh hơn bằng phương pháp hàm đặc trưng không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Với $x = y = 1$: $2 = 2$ (đúng); với $x^2 = x+1$: $x^3 + 1 = x^2 + x + 1 = 2x^2$ (đúng). Dùng hàm đặc trưng: cộng $2x$ hai vế PT(1) và $2y$ hai vế PT(2) ta được $x^3 - 2x^2 + 4x + 1 = 2(x+y) = y^3 - 2y^2 + 4y + 1$. Xét $g(t) = t^3 - 2t^2 + 4t + 1$ có $g'(t) = 3t^2 - 4t + 4 > 0$ nên $g$ đồng biến trên $\\mathbb{R}$, suy ra ngay $x = y$!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Cách dùng hàm đơn điệu cực kì sắc sảo! Ta còn có thể mở rộng sang hệ $3$ ẩn hoán vị vòng quanh theo đúng hàm $g(t)$ đó.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Giải hệ hoán vị vòng quanh $\\begin{cases} x^3 + 1 = 2(x^2 - x + y) \\\\ y^3 + 1 = 2(y^2 - y + z) \\\\ z^3 + 1 = 2(z^2 - z + x) \\end{cases}$ trên $\\mathbb{R}$."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại nhận diện hệ đối xứng loại II và nêu rõ mục tiêu tìm $(x; y) \\in \\mathbb{R}^2$.",
      "B2 (0,5đ): Dẫn dắt trừ vế theo vế tách $(x-y)$ và phương pháp chứng minh $Q > 0$.",
      "B3 (0,5đ): Chứng minh chặt $Q > 0$ và tìm đủ $3$ nghiệm thực (kể cả 2 nghiệm tỉ lệ vàng).",
      "B4 (0,5đ): Kiểm tra nghiệm, khai thác Cách 2 (hàm đồng biến $g(t)$) và đề xuất mở rộng 3 ẩn."
    ]
  },
  {
    "id": "q4-11",
    "difficulty": "moderate",
    "type": "polya",
    "track": "A",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "figure": "data/ppdh1/assets/q4-11-hyperbola.svg",
    "figureCaption": "Hình minh họa tiếp tuyến đồ thị $(H)$ tại điểm $M$.",
    "source": "Đề giữa kỳ K74A (Thầy Đạt) — Câu ứng dụng đạo hàm",
    "title": "Tính chất diện tích không đổi của tam giác tạo bởi tiếp tuyến đồ thị hypebol",
    "statement": "Cho đồ thị $(H)$ của hàm số $y = \\dfrac{a}{x}$ ($a > 0$). Chứng minh rằng tiếp tuyến tại một điểm $M$ bất kì thuộc $(H)$ luôn cắt hai trục tọa độ $Ox, Oy$ tại hai điểm $A, B$ sao cho diện tích tam giác $OAB$ không phụ thuộc vào vị trí điểm $M$.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Phân tích GT – KL trên hình vẽ tọa độ)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát nhánh đồ thị $(H): y = \\dfrac{a}{x}$ ($a > 0$) và tiếp tuyến tại điểm $M(x_0; y_0) \\in (H)$. Điểm $M$ có điều kiện gì cho tọa độ $x_0, y_0$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, vì $M \\in (H)$ nên $x_0 \\ne 0$ và $y_0 = \\dfrac{a}{x_0}$. Tiếp tuyến $d$ tại $M$ cắt $Ox$ tại $A$ và cắt $Oy$ tại $B$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Yêu cầu 'diện tích $\\triangle OAB$ không phụ thuộc vào vị trí $M$' nghĩa là khi tính $S_{\\triangle OAB}$ theo $x_0$ và $a$, ta cần chỉ ra điều gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta cần chứng minh $S_{\\triangle OAB}$ bằng một hằng số chỉ phụ thuộc vào $a$, triệt tiêu hoàn toàn $x_0$!</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Sơ đồ phân tích đi lên)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vì $\\triangle OAB$ vuông tại $O$, diện tích $S_{\\triangle OAB}$ tính theo tọa độ $A(x_A; 0)$ và $B(0; y_B)$ như thế nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ $S_{\\triangle OAB} = \\dfrac{1}{2} OA \\cdot OB = \\dfrac{1}{2}|x_A \\cdot y_B|$ (phải có dấu giá trị tuyệt đối vì $x_0$ có thể âm).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Để tìm được $x_A$ và $y_B$, bước trung gian bắt buộc là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Em viết phương trình tiếp tuyến $d$ tại $M\\left(x_0; \\dfrac{a}{x_0}\\right)$ bằng công thức $y = y'(x_0)(x - x_0) + y_0$, sau đó cho $y = 0$ tìm $x_A$ và cho $x = 0$ tìm $y_B$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy thực hiện phép tính cẩn thận trên bảng.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Lấy $M\\left(x_0; \\dfrac{a}{x_0}\\right) \\in (H)$ với $x_0 \\ne 0$. Ta có $y' = -\\dfrac{a}{x^2} \\Rightarrow y'(x_0) = -\\dfrac{a}{x_0^2}$.<br>Phương trình tiếp tuyến $d$ tại $M$ là:<br>$$y = -\\dfrac{a}{x_0^2}(x - x_0) + \\dfrac{a}{x_0} = -\\dfrac{a}{x_0^2}x + \\dfrac{2a}{x_0}.$$<br>Giao điểm với hai trục tọa độ:<br>• Cho $y = 0 \\Rightarrow x_A = 2x_0 \\Rightarrow A(2x_0; 0)$.<br>• Cho $x = 0 \\Rightarrow y_B = \\dfrac{2a}{x_0} \\Rightarrow B\\left(0; \\dfrac{2a}{x_0}\\right)$.<br>Diện tích tam giác vuông $OAB$ là:<br>$$S_{\\triangle OAB} = \\dfrac{1}{2} OA \\cdot OB = \\dfrac{1}{2}|2x_0|\\cdot\\left|\\dfrac{2a}{x_0}\\right| = 2a.$$<br>Vì $a > 0$ không đổi nên $S_{\\triangle OAB} = 2a$ không phụ thuộc vị trí điểm $M$ (đpcm).</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Khám phá tính chất trung điểm & khái quát hóa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nhìn vào tọa độ $A(2x_0; 0)$, $B(0; 2y_0)$ và $M(x_0; y_0)$, em phát hiện ra tính chất hình học đẹp nào của đoạn thẳng $AB$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ồ! $\\dfrac{x_A + x_B}{2} = x_0$ và $\\dfrac{y_A + y_B}{2} = y_0$, vậy $M$ luôn là <em>trung điểm của đoạn $AB$</em>! Điều này giúp ta dựng tiếp tuyến của hypebol chỉ bằng thước kẻ.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nếu tịnh tiến hệ trục tọa độ sang hàm phân thức bậc nhất trên bậc nhất $y = \\dfrac{ax+b}{cx+d}$ ($ad - bc \\ne 0$), tính chất này còn đúng với hai đường tiệm cận không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ vẫn đúng hoàn toàn ạ! Tiếp tuyến tại $M$ cắt hai tiệm cận tại $A, B$ thì $M$ vẫn là trung điểm $AB$ và diện tích tam giác tạo bởi tiếp tuyến với hai tiệm cận luôn không đổi!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Cho đồ thị $(C): y = \\dfrac{2x - 1}{x - 1}$. Chứng minh tiếp tuyến tại $M \\in (C)$ cắt hai đường tiệm cận tại $A, B$ luôn tạo tam giác $IAB$ có diện tích bằng $2$ (với $I$ là giao điểm hai tiệm cận)."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại xác định đúng $x_0 \\ne 0$, vẽ hình minh họa và làm rõ mục tiêu triệt tiêu $x_0$.",
      "B2 (0,5đ): Dẫn dắt phân tích đi lên: $S = \\dfrac{1}{2}|x_A y_B| \\leftarrow A, B \\leftarrow$ PTTT tại $M$.",
      "B3 (0,5đ): Viết đúng PTTT, tìm $A(2x_0; 0), B(0; 2a/x_0)$ và tính đúng $S = 2a$ (có trị tuyệt đối).",
      "B4 (0,5đ): Phát hiện $M$ là trung điểm $AB$ và khái quát hóa sang hàm $y = \\dfrac{ax+b}{cx+d}$."
    ]
  },
  {
    "id": "q4-12",
    "difficulty": "advanced",
    "type": "polya",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": false,
    "source": "Đề cuối kỳ K70CLC — Câu 4 (Hệ CLC)",
    "title": "Tổng côsin sáu góc nhị diện của tứ diện gần đều",
    "statement": "Cho tứ diện gần đều $ABCD$ (tứ diện có các cặp cạnh đối bằng nhau: $AB = CD = a$, $AC = BD = b$, $AD = BC = c$). Chứng minh rằng tổng côsin của $6$ góc nhị diện tạo bởi các cặp mặt của tứ diện $ABCD$ luôn bằng một hằng số không đổi (cụ thể bằng $2$).",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Nhận diện tính chất 4 mặt bằng nhau & đặc biệt hóa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Từ giả thiết $AB = CD = a$, $AC = BD = b$, $AD = BC = c$, em rút ra nhận xét gì về $4$ mặt của tứ diện $ABCD$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, bốn mặt $\\triangle ABC, \\triangle BCD, \\triangle CDA, \\triangle DAB$ có ba cạnh tương ứng bằng $a, b, c$ nên chúng bằng nhau theo trường hợp c.c.c, suy ra có cùng diện tích $S > 0$!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hãy thử <em>đặc biệt hóa</em> với tứ diện đều ($a = b = c$) để kiểm chứng hằng số $2$ xem nào.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Trong tứ diện đều, mỗi góc nhị diện có $\\cos\\varphi = \\dfrac{1}{3}$, nên tổng $6$ côsin đúng bằng $6 \\times \\dfrac{1}{3} = 2$ ạ!</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Công thức hình chiếu diện tích / Vectơ diện tích mặt)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trong Hình học không gian, định lí nào liên hệ trực tiếp diện tích một mặt đáy với diện tích $3$ mặt bên và côsin các góc nhị diện kề với nó?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đó là <em>công thức hình chiếu diện tích</em> ạ! Nếu chiếu $3$ mặt kề lên mặt $(BCD)$ (khi các góc nhị diện đều nhọn), ta có $S_{BCD} = S_{ABC}\\cos\\varphi_{BC} + S_{ACD}\\cos\\varphi_{CD} + S_{ABD}\\cos\\varphi_{BD}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vì $4$ mặt có cùng diện tích $S > 0$, chia cả hai vế cho $S$ ta thu được điều gì? Và làm sao tận dụng vai trò bình đẳng của cả $4$ mặt?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta được $\\cos\\varphi_{BC} + \\cos\\varphi_{CD} + \\cos\\varphi_{BD} = 1$. Viết tương tự cho cả $4$ mặt rồi cộng vế theo vế, mỗi cạnh xuất hiện đúng $2$ lần nên $2\\sum \\cos\\varphi = 4 \\Rightarrow \\sum \\cos\\varphi = 2$! (Hoặc dùng vectơ pháp tuyến hướng ra ngoài $\\sum_{i=1}^4 \\vec{n}_i = \\vec{0}$ với $|\\vec{n}_i| = S$ thì không cần chứng minh góc nhọn trước!)</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chặt chẽ theo phương pháp hình chiếu diện tích (hoặc vectơ pháp tuyến).</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Vì $AB=CD=a, AC=BD=b, AD=BC=c$ nên $4$ mặt của tứ diện bằng nhau, có cùng diện tích $S > 0$.<br>Gọi $\\vec{n}_1, \\vec{n}_2, \\vec{n}_3, \\vec{n}_4$ lần lượt là $4$ vectơ pháp tuyến hướng ra ngoài của $4$ mặt với $|\\vec{n}_i| = S$. Theo định lí tổng vectơ diện tích mặt của đa diện kín: $\\vec{n}_1 + \\vec{n}_2 + \\vec{n}_3 + \\vec{n}_4 = \\vec{0}$.<br>Bình phương vô hướng hai vế (chú ý góc giữa hai pháp tuyến hướng ra ngoài bù với góc nhị diện $\\varphi_{ij}$, nên $\\vec{n}_i\\cdot\\vec{n}_j = -S^2\\cos\\varphi_{ij}$):<br>$$0 = \\left|\\sum_{i=1}^4 \\vec{n}_i\\right|^2 = \\sum_{i=1}^4 |\\vec{n}_i|^2 + 2\\sum_{1 \\le i < j \\le 4} \\vec{n}_i\\cdot\\vec{n}_j = 4S^2 - 2S^2\\sum_{1 \\le i < j \\le 4}\\cos\\varphi_{ij}.$$<br>Vì $S > 0$, chia hai vế cho $2S^2$ ta được:<br>$$\\cos\\varphi_{AB} + \\cos\\varphi_{CD} + \\cos\\varphi_{AC} + \\cos\\varphi_{BD} + \\cos\\varphi_{AD} + \\cos\\varphi_{BC} = 2 \\text{ (đpcm)}.$$</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Ưu thế phương pháp vectơ & hệ quả đẹp)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">So sánh cách chiếu diện tích với cách bình phương tổng $4$ vectơ pháp tuyến, em thấy cách vectơ có ưu điểm gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Cách vectơ cực ngắn và tự động xử lí được cả trường hợp góc tù mà không cần chứng minh phụ rằng mọi mặt tứ diện gần đều là tam giác nhọn!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Từ hệ $4$ đẳng thức hình chiếu, em có suy ra thêm hệ quả nào về các góc nhị diện tại hai cạnh đối nhau không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Có ạ! Giải hệ $4$ phương trình suy ra ngay các góc nhị diện tại cặp cạnh đối bằng nhau ($\\varphi_{AB}=\\varphi_{CD}$, $\\varphi_{AC}=\\varphi_{BD}$, $\\varphi_{AD}=\\varphi_{BC}$) và tổng $3$ côsin tại một đỉnh bằng $1$.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Chứng minh rằng trong mọi tứ diện gần đều $ABCD$, tổng $3$ góc phẳng tại mỗi đỉnh luôn bằng $180^\\circ$ và mọi mặt của tứ diện đều là tam giác nhọn."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại làm rõ 4 mặt cùng diện tích $S$ và dùng đặc biệt hóa (tứ diện đều) dự đoán hằng số 2.",
      "B2 (0,5đ): Dẫn dắt công thức hình chiếu diện tích hoặc vectơ pháp tuyến hướng ra ngoài.",
      "B3 (0,5đ): Trình bày lập luận chặt chẽ suy ra tổng $6$ côsin bằng $2$.",
      "B4 (0,5đ): So sánh 2 phương pháp và khai thác hệ quả góc nhị diện tại các cặp cạnh đối bằng nhau."
    ]
  },
  {
    "id": "q4-13",
    "difficulty": "moderate",
    "type": "intellectual",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": false,
    "figure": "data/ppdh1/assets/q4-13-equilateral.svg",
    "figureCaption": "Hình minh họa tam giác đều $ABC$.",
    "source": "Đề cuối kỳ K74A+CLC Hè (07/08/2026) — Câu 4.2 (Hệ CLC)",
    "title": "Phân tích cơ hội rèn luyện hoạt động trí tuệ chung: Tính đoạn thẳng vuông góc trong tam giác đều",
    "statement": "Cho tam giác đều $ABC$ cạnh $3a$. Lấy điểm $M$ thuộc cạnh $BC$ sao cho $BM = a$, điểm $N$ thuộc cạnh $AC$ sao cho $CN = 2a$. Qua $N$ kẻ đường thẳng vuông góc với $AM$ cắt $AB$ tại $P$. Tính độ dài đoạn thẳng $NP$ theo $a$.<br><em>Yêu cầu:</em> Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán này.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "1. Lời giải mẫu chuẩn (Phương pháp vectơ — ngắn gọn & chính xác)",
          "content": "Vì $BM = a = \\dfrac{1}{3}BC$ và $CN = 2a \\Rightarrow AN = a = \\dfrac{1}{3}AC$, ta đặt $\\vec{AP} = k\\vec{AB}$ ($0 < k < 1$).<br>Biểu diễn hai vectơ theo hai vectơ gốc $\\vec{AB}, \\vec{AC}$ (có $|\\vec{AB}| = |\\vec{AC}| = 3a$ và $\\vec{AB}\\cdot\\vec{AC} = \\dfrac{9a^2}{2}$):<br>$$\\vec{AM} = \\vec{AB} + \\dfrac{1}{3}\\vec{BC} = \\dfrac{2}{3}\\vec{AB} + \\dfrac{1}{3}\\vec{AC}; \\qquad \\vec{NP} = \\vec{AP} - \\vec{AN} = k\\vec{AB} - \\dfrac{1}{3}\\vec{AC}.$$<br>Vì $NP \\perp AM \\Leftrightarrow \\vec{AM}\\cdot\\vec{NP} = 0$:<br>$$\\left(\\dfrac{2}{3}\\vec{AB} + \\dfrac{1}{3}\\vec{AC}\\right)\\cdot\\left(k\\vec{AB} - \\dfrac{1}{3}\\vec{AC}\\right) = 0 \\Leftrightarrow 6k + \\dfrac{3k}{2} - 1 - 1 = 0 \\Leftrightarrow k = \\dfrac{4}{15} \\Rightarrow AP = \\dfrac{4}{5}a.$$<br>Áp dụng định lí côsin trong $\\triangle ANP$ ($AN = a$, $AP = \\dfrac{4}{5}a$, $\\widehat{A} = 60^\\circ$):<br>$$NP^2 = a^2 + \\dfrac{16}{25}a^2 - 2\\cdot a \\cdot \\dfrac{4}{5}a \\cdot \\dfrac{1}{2} = \\dfrac{21}{25}a^2 \\Rightarrow NP = \\dfrac{\\sqrt{21}}{5}a.$$"
        },
        {
          "label": "2. Rèn luyện thao tác Phân tích (đi lên) và Tổng hợp (suy xuôi)",
          "content": "• <strong>Phân tích đi lên:</strong> Muốn tính $NP$ trong $\\triangle ANP$ đã biết $AN = a$ và $\\widehat{A} = 60^\\circ$ $\\leftarrow$ cần tính $AP$ $\\leftarrow$ cần tìm tỉ số $k = \\dfrac{AP}{AB}$ $\\leftarrow$ khai thác giả thiết vuông góc $NP \\perp AM \\Leftrightarrow \\vec{AM}\\cdot\\vec{NP} = 0$ $\\leftarrow$ biểu diễn $\\vec{AM}, \\vec{NP}$ theo $\\vec{AB}, \\vec{AC}$.<br>• <strong>Tổng hợp suy xuôi:</strong> Khi trình bày lời giải, HS đảo ngược sơ đồ phân tích: từ giả thiết tỉ số cạnh $\\to$ biểu diễn vectơ $\\to$ tích vô hướng bằng $0$ $\\to$ tìm $k$ $\\to$ tính $AP$ $\\to$ định lí côsin ra $NP$."
        },
        {
          "label": "3. Rèn luyện thao tác So sánh và Tương tự hóa",
          "content": "• <strong>So sánh nhiều phương pháp giải:</strong> GV cho HS so sánh $3$ hướng tiếp cận: (1) <em>Vectơ tích vô hướng</em> (thuần đại số, gọn nhẹ); (2) <em>Tọa độ hóa</em> (gắn trục $Oxy$ với $B(0;0), C(3a;0)$); (3) <em>Hình học tổng hợp</em> (dựng đường phụ / tính góc bằng định lí côsin). Qua so sánh, HS nhận ra ưu thế vượt trội của công cụ vectơ khi có đồng thời tỉ số đoạn thẳng và quan hệ vuông góc.<br>• <strong>Tương tự hóa:</strong> Liên hệ với lớp bài toán dùng tích vô hướng tìm vị trí điểm $P$ trên cạnh $AB$ để hai đoạn thẳng vuông góc."
        },
        {
          "label": "4. Rèn luyện thao tác Đặc biệt hóa, Trừu tượng hóa và Khái quát hóa",
          "content": "• <strong>Trừu tượng hóa:</strong> Lược bỏ yếu tố trực quan của tam giác đều để chuyển về hệ cơ sở đại số $\\{\\vec{AB}, \\vec{AC}\\}$ (hoặc chuẩn hóa $a = 1$ rồi nhân lại $a$ ở cuối).<br>• <strong>Đặc biệt hóa:</strong> Kiểm tra khi $M$ là trung điểm $BC$ ($BM = 1{,}5a$): khi đó $AM \\perp BC \\Rightarrow NP \\parallel BC \\Rightarrow NP = a$. Ở đây $BM = a < 1{,}5a$ nên $NP = \\dfrac{\\sqrt{21}}{5}a \\approx 0{,}917a < a$ — hoàn toàn hợp lí!<br>• <strong>Khái quát hóa:</strong> Thay tỉ số $BM = x\\cdot BC$, $AN = y\\cdot AC$ trong tam giác bất kì biết góc $A$ để lập công thức tổng quát cho tỉ số $k = AP/AB$."
        }
      ],
      "extension": "Lưu ý thi tự luận: phải gắn chặt từng thao tác trí tuệ (phân tích, tổng hợp, so sánh, đặc biệt hóa, khái quát hóa) với chi tiết toán học cụ thể của bài, tránh nêu lí thuyết chung chung."
    },
    "rubric": [
      "Lời giải mẫu (0,5đ): Giải đúng $k = 4/15$, $AP = 4a/5$ và $NP = \\dfrac{\\sqrt{21}}{5}a$.",
      "Phân tích – Tổng hợp (0,5đ): Chỉ rõ chuỗi phân tích đi lên tìm $NP \\leftarrow AP \\leftarrow \\vec{AM}\\cdot\\vec{NP}=0$ và quy trình tổng hợp.",
      "So sánh – Tương tự hóa (0,5đ): So sánh tối thiểu 2 cách giải (vectơ vs tọa độ/tổng hợp) làm nổi bật ưu thế công cụ.",
      "Đặc biệt hóa – Khái quát hóa (0,5đ): Kiểm tra bằng trường hợp đặc biệt ($M$ trung điểm $BC$) và đề xuất khái quát hóa tỉ số."
    ]
  },
  {
    "id": "q4-14",
    "difficulty": "moderate",
    "type": "intellectual",
    "track": "K-VI",
    "domain": "Hình học",
    "isRealWorld": false,
    "figure": "data/ppdh1/assets/q4-14-parallelogram.svg",
    "figureCaption": "Hình minh họa hình bình hành $MNPQ$.",
    "source": "Việt hóa chuẩn đề cuối kỳ K71K — Câu 4",
    "title": "Phân tích cơ hội rèn luyện hoạt động trí tuệ chung: Tính tỉ số đoạn thẳng trong hình bình hành",
    "statement": "Cho hình bình hành $MNPQ$. Lấy điểm $R$ trên cạnh $MN$ sao cho $MR = \\dfrac{1}{4}MN$, và gọi $T$ là trung điểm của cạnh $QP$. Đường thẳng $RT$ cắt đường chéo $MP$ tại $S$. Tính tỉ số $\\dfrac{MS}{SP}$.<br><em>Yêu cầu:</em> Phân tích các cơ hội rèn luyện các hoạt động trí tuệ chung cho học sinh thông qua việc giải bài toán này.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "1. Lời giải mẫu (2 cách: Hình học tổng hợp & Vectơ)",
          "content": "<strong>Cách 1 (Hệ quả định lí Thales):</strong><br>Vì $MNPQ$ là hình bình hành nên $MN \\parallel QP$ và $MN = QP \\Rightarrow MR \\parallel PT$.<br>Xét $\\triangle SMR$ và $\\triangle SPT$ có $MR \\parallel PT$, theo hệ quả định lí Thales:<br>$$\\dfrac{MS}{SP} = \\dfrac{MR}{PT} = \\dfrac{\\dfrac{1}{4}MN}{\\dfrac{1}{2}QP} = \\dfrac{1/4}{1/2} = \\dfrac{1}{2}.$$<br><strong>Cách 2 (Phương pháp vectơ — Toán 10):</strong> Đặt $\\vec{MS} = k\\vec{MP} = k(\\vec{MN} + \\vec{MQ})$, dùng điều kiện $R, S, T$ thẳng hàng suy ra $k = \\dfrac{1}{3} \\Rightarrow \\dfrac{MS}{SP} = \\dfrac{1}{2}$."
        },
        {
          "label": "2. Rèn luyện thao tác Phân tích và Tổng hợp",
          "content": "• <strong>Phân tích đi lên:</strong> Muốn tính tỉ số $\\dfrac{MS}{SP}$ trên đường chéo $MP$ $\\leftarrow$ tìm hai tam giác đồng dạng chứa $MS$ và $SP$ ($\\triangle SMR \\sim \\triangle SPT$) $\\leftarrow$ cần quan hệ song song $MR \\parallel PT$ (từ $MN \\parallel QP$) và tỉ số $\\dfrac{MR}{PT}$ $\\leftarrow$ quy cả hai đoạn về $MN$ nhờ $MN = QP$.<br>• <strong>Tổng hợp:</strong> Sắp xếp chuỗi suy luận từ giả thiết hình bình hành $\\to$ song song $\\to$ định lí Thales $\\to$ thay tỉ số $\\to$ kết quả $\\dfrac{1}{2}$."
        },
        {
          "label": "3. Rèn luyện thao tác So sánh và Đặc biệt hóa",
          "content": "• <strong>So sánh hai công cụ giải:</strong> Cách 1 (Thales — cực ngắn, dùng cho THCS/THPT) so với Cách 2 (Vectơ — tổng quát hóa được cho tứ giác bất kì hoặc không gian).<br>• <strong>Đặc biệt hóa (kiểm chứng trực quan):</strong> Xét hình bình hành đặc biệt là hình vuông cạnh $4$: $M(0;0), N(4;0), P(4;4), Q(0;4)$, $R(1;0), T(2;4)$ — kiểm tra nhanh thấy $S$ chia $MP$ đúng tỉ số $1:2$."
        },
        {
          "label": "4. Rèn luyện thao tác Tương tự hóa và Khái quát hóa",
          "content": "• <strong>Khái quát hóa trong mặt phẳng:</strong> Thay $\\dfrac{1}{4}$ và $\\dfrac{1}{2}$ bằng $MR = p\\cdot MN$, $PT = q\\cdot QP$ ($0 < p, q \\le 1$) thì luôn có $\\dfrac{MS}{SP} = \\dfrac{p}{q}$ (không phụ thuộc góc hay tỉ lệ cạnh hình bình hành!).<br>• <strong>Tương tự hóa lên không gian:</strong> Trong hình hộp $ABCD.A'B'C'D'$, lấy $R \\in AB$ ($AR = p\\cdot AB$) và $T \\in C'D'$ ($C'T = q\\cdot C'D'$), tìm tỉ số giao điểm $S$ của $RT$ với đường chéo $AC'$ (vẫn bằng $p/q$)."
        }
      ],
      "extension": "Bài toán rất gọn về tính toán nên khi làm bài thi tự luận cần đào sâu phân tích các thao tác trí tuệ và đề xuất hệ thống câu hỏi tương tự hóa / khái quát hóa."
    },
    "rubric": [
      "Lời giải mẫu (0,5đ): Giải chính xác $\\dfrac{MS}{SP} = \\dfrac{1}{2}$ (ưu tiên có cả cách Thales và cách Vectơ).",
      "Phân tích – Tổng hợp (0,5đ): Mô tả rõ sơ đồ phân tích ngược và bước tổng hợp suy xuôi.",
      "So sánh – Đặc biệt hóa (0,5đ): So sánh 2 phương pháp giải và kiểm chứng bằng hình vuông/tọa độ.",
      "Tương tự hóa – Khái quát hóa (0,5đ): Khái quát ra công thức $p/q$ và tương tự hóa sang hình hộp trong không gian."
    ]
  },
  {
    "id": "q4-15",
    "difficulty": "moderate",
    "type": "intellectual",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": false,
    "figure": "data/ppdh1/assets/q4-15-pyramid.svg",
    "figureCaption": "Hình minh họa hình chóp tứ giác đều $S.ABCD$.",
    "source": "Bài toán chuẩn CLC (Sáng tạo — Hình học không gian lớp 11–12)",
    "title": "Phân tích cơ hội rèn luyện hoạt động trí tuệ chung: Khoảng cách từ tâm đáy đến mặt bên hình chóp đều",
    "statement": "Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$ và cạnh bên bằng $a\\sqrt{2}$. Gọi $O$ là tâm của đáy $ABCD$. Tính khoảng cách từ $O$ đến mặt phẳng $(SCD)$.<br><em>Yêu cầu:</em> Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán này.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "1. Lời giải mẫu (Hình học tổng hợp & đối chiếu Oxyz)",
          "content": "Gọi $M$ là trung điểm $CD$. Vì $S.ABCD$ là hình chóp đều nên $SO \\perp (ABCD)$, $OM \\perp CD$ và $SM \\perp CD \\Rightarrow CD \\perp (SOM) \\Rightarrow (SCD) \\perp (SOM)$ theo giao tuyến $SM$.<br>Kẻ $OH \\perp SM$ ($H \\in SM$), suy ra $OH \\perp (SCD) \\Rightarrow d(O, (SCD)) = OH$.<br>Tính các độ dài: $OM = \\dfrac{a}{2}$, $OC = \\dfrac{a\\sqrt{2}}{2}$, $SO = \\sqrt{SC^2 - OC^2} = \\sqrt{2a^2 - \\dfrac{a^2}{2}} = \\dfrac{a\\sqrt{6}}{2}$.<br>Trong $\\triangle SOM$ vuông tại $O$:<br>$$\\dfrac{1}{OH^2} = \\dfrac{1}{SO^2} + \\dfrac{1}{OM^2} = \\dfrac{4}{6a^2} + \\dfrac{4}{a^2} = \\dfrac{14}{3a^2} \\Rightarrow OH = \\dfrac{a\\sqrt{42}}{14}.$$"
        },
        {
          "label": "2. Rèn luyện Phân tích đi lên và Tổng hợp suy xuôi",
          "content": "• <strong>Phân tích đi lên:</strong> Muốn tính $d(O, (SCD))$ $\\leftarrow$ dựng $OH \\perp (SCD)$ $\\leftarrow$ tìm mặt phẳng qua $O$ vuông góc $(SCD)$ $\\leftarrow$ tìm đường thẳng $CD \\subset (SCD)$ vuông góc với mặt phẳng chứa $SO$ $\\leftarrow$ chọn $M$ là trung điểm $CD$ để $CD \\perp (SOM)$ $\\leftarrow$ kẻ $OH \\perp SM$ và dùng hệ thức lượng trong $\\triangle SOM$.<br>• <strong>Tổng hợp:</strong> Trình bày từ việc gọi $M$, chứng minh $CD \\perp (SOM)$, kẻ $OH \\perp SM$, chứng minh $OH \\perp (SCD)$ rồi tính toán."
        },
        {
          "label": "3. Rèn luyện So sánh (3 cách giải) và Trừu tượng hóa",
          "content": "• <strong>So sánh 3 phương pháp giải:</strong> (1) <em>Dựng trực tiếp $OH$</em> (ngắn nhất, rèn tư duy không gian cổ điển); (2) <em>Phương pháp thể tích</em>: $d(O, (SCD)) = \\dfrac{3V_{O.SCD}}{S_{\\triangle SCD}}$ (không cần dựng chân $H$); (3) <em>Tọa độ hóa $Oxyz$</em> với gốc $O$ (chuyển sang đại số).<br>• <strong>Trừu tượng hóa:</strong> Khai thác tính đối xứng của chóp đều để rút gọn bài toán không gian 3D về tam giác vuông phẳng $\\triangle SOM$."
        },
        {
          "label": "4. Rèn luyện Tương tự hóa và Khái quát hóa",
          "content": "• <strong>Tương tự hóa:</strong> Từ $d(O, (SCD))$, suy ra ngay $d(A, (SCD)) = 2\\,d(O, (SCD)) = \\dfrac{a\\sqrt{42}}{7}$ và $d(AB, SD) = d(A, (SCD))$.<br>• <strong>Khái quát hóa:</strong> Với hình chóp $n$-giác đều có đường cao $h$ và trung đoạn đáy $r$, luôn có công thức bất biến $d(O, \\text{mặt bên}) = \\dfrac{hr}{\\sqrt{h^2 + r^2}}$."
        }
      ],
      "extension": "Giúp HS nhận ra mô-típ kinh điển 'từ chân đường cao $O$, kẻ 2 nét vuông góc ($OM \\perp CD$, $OH \\perp SM$)' như một quy tắc tựa thuật giải trong Hình học không gian."
    },
    "rubric": [
      "Lời giải mẫu (0,5đ): Chứng minh chuẩn $OH \\perp (SCD)$ và tính chính xác $d(O, (SCD)) = \\dfrac{a\\sqrt{42}}{14}$.",
      "Phân tích – Tổng hợp (0,5đ): Trình bày rõ mạch phân tích đi lên dựng $(SOM)$ và quy trình tổng hợp.",
      "So sánh – Trừu tượng hóa (0,5đ): So sánh 3 cách (dựng hình, thể tích, $Oxyz$) và bước quy 3D về 2D.",
      "Tương tự hóa – Khái quát hóa (0,5đ): Mở rộng tính $d(A,(SCD))$, $d(AB,SD)$ và công thức $\\dfrac{hr}{\\sqrt{h^2+r^2}}$."
    ]
  },
  {
    "id": "q4-16",
    "difficulty": "moderate",
    "type": "intellectual",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Tham khảo đề cuối kỳ K74A+CLC Hè (07/08/2026) — Câu 4.1 (Chuẩn hóa CLC)",
    "title": "Phân tích cơ hội rèn luyện hoạt động trí tuệ chung: Chứng minh tam giác cân từ hệ thức lượng giác",
    "statement": "Cho tam giác $ABC$ có độ dài các cạnh đối diện các góc $A, B, C$ lần lượt là $a, b, c$ thỏa mãn đẳng thức: $$\\dfrac{1 + \\cos B}{\\sin B} = \\dfrac{2a + c}{\\sqrt{4a^2 - c^2}}.$$ Chứng minh rằng tam giác $ABC$ cân tại $C$.<br><em>Yêu cầu:</em> Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán này.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "1. Lời giải mẫu chuẩn (Biến đổi tương đương & Định lí côsin)",
          "content": "Điều kiện tồn tại căn thức: $4a^2 - c^2 > 0 \\Leftrightarrow 2a > c$.<br>Vì $B \\in (0^\\circ; 180^\\circ)$ nên $\\sin B > 0$ và $1 + \\cos B > 0$; hai vế đều dương. Bình phương hai vế:<br>$$\\dfrac{(1 + \\cos B)^2}{1 - \\cos^2 B} = \\dfrac{(2a + c)^2}{(2a - c)(2a + c)} \\Leftrightarrow \\dfrac{1 + \\cos B}{1 - \\cos B} = \\dfrac{2a + c}{2a - c}.$$<br>Nhân chéo rút gọn: $(1 + \\cos B)(2a - c) = (1 - \\cos B)(2a + c) \\Leftrightarrow 4a\\cos B = 2c \\Leftrightarrow \\cos B = \\dfrac{c}{2a}$.<br>Mặt khác theo định lí côsin: $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac}$.<br>Do đó $\\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{c}{2a} \\Leftrightarrow a^2 = b^2 \\Leftrightarrow a = b$ (vì $a, b > 0$). Vậy $\\triangle ABC$ cân tại $C$ (đpcm)."
        },
        {
          "label": "2. Rèn luyện Phân tích đi lên và Tổng hợp suy xuôi",
          "content": "• <strong>Phân tích đi lên:</strong> Muốn chứng minh $\\triangle ABC$ cân tại $C$ ($a = b$) $\\leftarrow$ dùng định lí côsin cho $\\cos B$ $\\leftarrow$ rút $\\cos B$ theo $a, c$ từ giả thiết $\\leftarrow$ khử $\\sin B$ và $\\sqrt{4a^2 - c^2}$ bằng cách bình phương hai vế dương.<br>• <strong>Tổng hợp:</strong> Trình bày xuôi chiều từ kiểm tra dấu dương hai vế $\\to$ bình phương rút gọn $\\to$ $\\cos B = \\dfrac{c}{2a}$ $\\to$ định lí côsin $\\to$ $a = b$."
        },
        {
          "label": "3. Rèn luyện So sánh (Nhận diện cấu trúc tương đồng) và Tương tự hóa",
          "content": "• <strong>So sánh cấu trúc hai vế:</strong> Vế trái $\\dfrac{1+\\cos B}{\\sqrt{1-\\cos^2 B}}$ và vế phải $\\dfrac{1 + \\dfrac{c}{2a}}{\\sqrt{1 - (\\dfrac{c}{2a})^2}}$ có <em>cùng dạng hàm số</em> $f(t) = \\sqrt{\\dfrac{1+t}{1-t}}$ đồng biến trên $(-1; 1)$!<br>• <strong>Tương tự hóa (Cách 2 — Hàm đơn điệu):</strong> Chia tử mẫu vế phải cho $2a > 0$ được $f(\\cos B) = f(\\dfrac{c}{2a}) \\Leftrightarrow \\cos B = \\dfrac{c}{2a}$ mà không cần nhân chéo!"
        },
        {
          "label": "4. Rèn luyện Đặc biệt hóa và Khái quát hóa",
          "content": "• <strong>Đặc biệt hóa:</strong> Thử $\\triangle ABC$ đều ($a=b=c=1, B=60^\\circ$) ra $\\text{VT} = \\text{VP} = \\sqrt{3}$; thử tam giác vuông cân tại $C$ ($a=b=1, c=\\sqrt{2}, B=45^\\circ$) ra $\\sqrt{2}+1$ (thỏa mãn!).<br>• <strong>Khái quát hóa (Nhận dạng dấu hiệu hình học):</strong> Đẳng thức $a\\cos B = \\dfrac{c}{2}$ có nghĩa hình chiếu của cạnh $BC$ lên $AB$ bằng đúng nửa $AB$ $\\Rightarrow$ chân đường cao từ $C$ trùng trung điểm $AB$ $\\Rightarrow \\triangle ABC$ cân tại $C$ mà <em>không cần định lí côsin</em>!"
        }
      ],
      "extension": "Nhấn mạnh bước phát hiện ý nghĩa hình học $a\\cos B = c/2$ giúp rút ngắn lời giải và rèn tư duy kết nối Đại số – Hình học."
    },
    "rubric": [
      "Lời giải mẫu (0,5đ): Biến đổi chính xác ra $\\cos B = \\dfrac{c}{2a}$ và suy ra $a = b$ (có điều kiện dương).",
      "Phân tích – Tổng hợp (0,5đ): Mô tả rõ mạch phân tích đi lên và quy trình tổng hợp.",
      "So sánh – Tương tự hóa (0,5đ): Phát hiện cấu trúc hàm đơn điệu $f(\\cos B) = f(c/2a)$ và so sánh với cách bình phương.",
      "Đặc biệt hóa – Khái quát hóa (0,5đ): Thử tam giác đều/vuông cân và phát hiện ý nghĩa hình học $a\\cos B = c/2$."
    ]
  },
  {
    "id": "q4-17",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-17-box.svg",
    "figureCaption": "Hình minh họa cắt bốn góc tấm tôn và gập thành hộp không nắp.",
    "source": "Bài toán sáng tạo mức vừa (Ứng dụng đạo hàm tối ưu hình học — Toán 12)",
    "title": "Cắt bốn góc tấm tôn hình vuông để gập thành hộp không nắp thể tích lớn nhất",
    "statement": "Từ một tấm tôn hình vuông có cạnh bằng $12\\text{ dm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau có cạnh bằng $x$ ($\\text{dm}$), rồi gập phần còn lại thành một chiếc hộp hình hộp chữ nhật không nắp. Tìm độ dài cạnh $x$ để chiếc hộp tạo thành có thể tích lớn nhất và tính thể tích lớn nhất đó.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Trực quan hóa từ hình phẳng sang hình khối 3D)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát hình vẽ tấm tôn hình vuông cạnh $12\\text{ dm}$ và chiếc hộp sau khi gập. Khi cắt bỏ $4$ hình vuông cạnh $x$ ở $4$ góc rồi gập $4$ mép lên, đáy hộp và chiều cao hộp có kích thước là bao nhiêu?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, đáy hộp là hình vuông có cạnh bằng $12 - 2x$ ($\\text{dm}$) và chiều cao của hộp chính bằng $x$ ($\\text{dm}$).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vậy ẩn $x$ cần thỏa mãn điều kiện thực tế nào để có thể gập được hộp?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Phải có $x > 0$ và $12 - 2x > 0 \\Leftrightarrow 0 < x < 6$. Cần tìm $x \\in (0; 6)$ để thể tích $V(x)$ lớn nhất.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Lập hàm thể tích 1 biến & khảo sát cực trị)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Từ kích thước đáy và chiều cao vừa tìm, em hãy viết biểu thức thể tích $V(x)$ của hình hộp.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thể tích là $V(x) = S_{\\text{đáy}} \\cdot h = x(12 - 2x)^2$ với $x \\in (0; 6)$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trên khoảng $(0; 6)$, ta dùng công cụ nào để tìm GTLN của hàm đa thức bậc ba này? Có cách nào không dùng đạo hàm để kiểm tra lại không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta tính $V'(x)$, tìm nghiệm trên $(0; 6)$ và lập bảng biến thiên. Ngoài ra có thể kiểm tra nhanh bằng BĐT AM-GM cho $3$ số dương $4x, 12-2x, 12-2x$ có tổng không đổi bằng $24$!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày đầy đủ lời giải trên bảng.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Điều kiện: $0 < x < 6$.<br>Thể tích của chiếc hộp là:<br>$$V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x, \\quad x \\in (0; 6).$$<br>Đạo hàm: $V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6)$.<br>Giải $V'(x) = 0$ trên $(0; 6)$ được nghiệm duy nhất $x = 2$.<br>Bảng biến thiên: $V'(x) > 0$ trên $(0; 2)$ và $V'(x) < 0$ trên $(2; 6)$, suy ra $V(x)$ đạt GTLN tại $x = 2\\text{ dm}$.<br>Thể tích lớn nhất là: $V_{\\max} = V(2) = 2\\cdot(12 - 4)^2 = 128\\text{ dm}^3$ (tức $128$ lít).</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Đối chiếu AM-GM & khái quát hóa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy kiểm tra lại kết quả $x = 2, V_{\\max} = 128$ bằng BĐT AM-GM xem có trùng khớp không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta có $4V = (4x)(12-2x)(12-2x) \\le \\left(\\dfrac{4x + 12 - 2x + 12 - 2x}{3}\\right)^3 = 8^3 = 512 \\Rightarrow V \\le 128$. Dấu bằng khi $4x = 12 - 2x \\Leftrightarrow x = 2$ (khớp tuyệt đối!).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Nếu thay cạnh tấm tôn bằng số dương $a$ bất kì thì giá trị $x$ tối ưu bằng bao nhiêu phần của $a$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Tương tự, ta luôn có $x = \\dfrac{a}{6}$ và $V_{\\max} = \\dfrac{2a^3}{27}$ ạ!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Từ tấm bìa hình chữ nhật kích thước $16\\text{ dm} \\times 10\\text{ dm}$, cắt bỏ 4 góc vuông cạnh $x$ để gập thành hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại giúp HS xác định đúng đáy $12-2x$, chiều cao $x$ và điều kiện $0 < x < 6$.",
      "B2 (0,5đ): Dẫn dắt lập hàm $V(x) = x(12-2x)^2$ và định hướng khảo sát đạo hàm trên $(0; 6)$.",
      "B3 (0,5đ): Giải chính xác $x = 2\\text{ dm}$ và $V_{\\max} = 128\\text{ dm}^3$.",
      "B4 (0,5đ): Đối chiếu bằng AM-GM và khái quát hóa công thức $x = a/6$ cho cạnh vuông $a$."
    ]
  },
  {
    "id": "q4-18",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-18-parabola-gate.svg",
    "figureCaption": "Hình minh họa cổng chào lễ hội hình parabol.",
    "source": "Bài toán sáng tạo mức vừa (Ứng dụng tích phân tính diện tích thực tiễn — Toán 12)",
    "title": "Tính diện tích và chi phí trang trí cổng chào hình parabol",
    "statement": "Một cổng chào lễ hội có dạng hình parabol, biết khoảng cách giữa hai chân cổng là $4\\text{ m}$ và chiều cao từ mặt đất đến đỉnh cổng là $4\\text{ m}$. Ban tổ chức muốn lắp đặt tấm nền trang trí đèn LED phủ kín toàn bộ mặt cổng (giới hạn bởi parabol và mặt đất) với chi phí $240$ nghìn đồng/$\\text{m}^2$. Tính diện tích mặt cổng và tổng chi phí trang trí.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Gắn hệ trục tọa độ đối xứng để mô hình hóa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Để tính diện tích phần mặt cổng hình parabol bằng tích phân, ta cần gắn hệ trục tọa độ $Oxy$. Theo em, đặt gốc tọa độ $O$ ở đâu thì phương trình parabol gọn nhất?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, nên chọn trục $Ox$ trùng mặt đất, gốc $O$ là trung điểm đoạn nối hai chân cổng và trục $Oy$ hướng lên đi qua đỉnh cổng!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Với cách chọn đó, hai chân cổng và đỉnh cổng có tọa độ là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Hai chân cổng là $A(-2; 0)$, $B(2; 0)$ và đỉnh là $I(0; 4)$. Cần tính diện tích $S$ hình phẳng giới hạn bởi parabol và $Ox$, sau đó nhân đơn giá $240$ nghìn đồng/$\\text{m}^2$.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Tìm phương trình parabol & dùng tích phân hàm chẵn)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Parabol nhận trục $Oy$ làm trục đối xứng và có đỉnh $I(0; 4)$ nên có phương trình rút gọn dạng nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạng $y = ax^2 + 4$ ($a < 0$) ạ! Em thay tọa độ $B(2; 0)$ vào để tìm ngay hệ số $a$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Khi đã có phương trình parabol, ta dùng công thức tích phân nào tính diện tích $S$? Có thể tận dụng tính đối xứng để tính nhanh hơn không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Vì $y = 4 - x^2 \\ge 0$ trên $[-2; 2]$ và là hàm chẵn, nên $S = \\int_{-2}^2 (4 - x^2)\\,dx = 2\\int_0^2 (4 - x^2)\\,dx$, chỉ cần thế cận $0$ và $2$ rất gọn!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày đầy đủ lời giải và kết luận chi phí.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Chọn hệ trục $Oxy$ với $Ox$ trùng mặt đất, $O$ là trung điểm hai chân cổng, $Oy$ qua đỉnh cổng $I(0; 4)$.<br>Parabol có dạng $y = ax^2 + 4$ ($a < 0$). Đi qua $B(2; 0) \\Rightarrow 4a + 4 = 0 \\Leftrightarrow a = -1$. Vậy $(P): y = 4 - x^2$.<br>Diện tích mặt cổng chào là:<br>$$S = \\int_{-2}^{2} (4 - x^2)\\,dx = 2\\int_{0}^{2} (4 - x^2)\\,dx = 2\\left[4x - \\dfrac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\dfrac{8}{3}\\right) = \\dfrac{32}{3} \\approx 10{,}67\\text{ (m}^2\\text{)}.$$<br>Tổng chi phí trang trí đèn LED là:<br>$$T = \\dfrac{32}{3} \\times 240 = 2560\\text{ nghìn đồng} = 2{,}56\\text{ triệu đồng}.$$</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Kiểm chứng bằng công thức Archimedes & mở rộng)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em có biết công thức kinh điển của Archimedes cho diện tích hình phẳng giới hạn bởi cung parabol và dây vuông góc với trục đối xứng không? Hãy dùng nó để kiểm tra kết quả!</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Dạ có ạ! $S_{\\text{parabol}} = \\dfrac{2}{3} \\cdot \\text{đáy} \\cdot \\text{cao} = \\dfrac{2}{3} \\times 4 \\times 4 = \\dfrac{32}{3}\\text{ m}^2$ — khớp chính xác tuyệt đối với tích phân!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Rất tốt! Nếu ban tổ chức chừa một lối đi hình chữ nhật ở chính giữa rộng $2\\text{ m}$, cao $2{,}5\\text{ m}$ không gắn đèn LED, các em hãy kiểm tra xem lối đi có lọt hoàn toàn trong cổng không và tính chi phí còn lại nhé.</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Một vòm cửa hình parabol rộng $6\\text{ m}$, cao $4{,}5\\text{ m}$. Người ta lắp một cánh cửa hình chữ nhật nằm trọn trong vòm, đáy sát mặt đất rộng $4\\text{ m}$ và hai đỉnh trên chạm parabol. Tính diện tích phần kính phía trên cửa."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại dẫn dắt chọn hệ trục $Oxy$ đối xứng hợp lí và xác định tọa độ $A(-2;0), B(2;0), I(0;4)$.",
      "B2 (0,5đ): Hướng dẫn tìm $y = 4 - x^2$ và tận dụng tính chẵn khi lập tích phân.",
      "B3 (0,5đ): Tính chính xác $S = \\dfrac{32}{3}\\text{ m}^2$ và tổng chi phí $2{,}56$ triệu đồng.",
      "B4 (0,5đ): Kiểm chứng bằng công thức Archimedes ($\\dfrac{2}{3}bh$) và đề xuất mở rộng thực tiễn."
    ]
  },
  {
    "id": "q4-19",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Bài toán sáng tạo mức vừa (Hệ phương trình đối xứng loại I — Toán 10)",
    "title": "Giải hệ phương trình đối xứng loại I bằng phương pháp tổng – tích",
    "statement": "Giải hệ phương trình trên tập số thực $\\mathbb{R}$: $$\\begin{cases} x + y + xy = 5 \\\\ x^2 + y^2 = 5 \\end{cases}$$",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Nhận dạng hệ phương trình đối xứng loại I)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Khi ta đổi chỗ hai ẩn $x$ và $y$ cho nhau, mỗi phương trình trong hệ có thay đổi không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, cả hai phương trình đều giữ nguyên không đổi! Đây là <em>hệ phương trình đối xứng loại I</em>.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Trong hệ xuất hiện các biểu thức đối xứng nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Xuất hiện tổng $x + y$, tích $xy$ và tổng bình phương $x^2 + y^2$. Ta cần tìm tất cả các cặp số thực $(x; y)$ thỏa mãn hệ.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Đặt ẩn phụ $S, P$ & điều kiện Viète đảo)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Ta biểu diễn $x^2 + y^2$ theo tổng $S = x + y$ và tích $P = xy$ như thế nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta có $x^2 + y^2 = (x + y)^2 - 2xy = S^2 - 2P$. Hệ biến thành $\\begin{cases} S + P = 5 \\\\ S^2 - 2P = 5 \\end{cases}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Một câu hỏi rất quan trọng: có phải mọi cặp $(S; P)$ tìm được đều sinh ra hai số thực $x, y$ không? Điều kiện bắt buộc là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Không ạ! Theo định lí Viète đảo, $x$ và $y$ là hai nghiệm của phương trình $t^2 - St + P = 0$, nên bắt buộc phải kiểm tra điều kiện $\\Delta = S^2 - 4P \\ge 0$!</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy giải hệ theo $(S; P)$, kiểm tra điều kiện $S^2 - 4P \\ge 0$ và kết luận.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đặt $S = x + y$ và $P = xy$, điều kiện $S^2 - 4P \\ge 0$. Hệ trở thành:<br>$$\\begin{cases} S + P = 5 \\\\ S^2 - 2P = 5 \\end{cases} \\Leftrightarrow \\begin{cases} P = 5 - S \\\\ S^2 + 2S - 15 = 0 \\end{cases} \\Leftrightarrow \\begin{cases} P = 5 - S \\\\ (S - 3)(S + 5) = 0 \\end{cases}$$<br>• <strong>TH1:</strong> $S = 3 \\Rightarrow P = 2$. Kiểm tra $S^2 - 4P = 9 - 8 = 1 \\ge 0$ (thỏa mãn). Khi đó $x, y$ là nghiệm của $t^2 - 3t + 2 = 0 \\Leftrightarrow t = 1$ hoặc $t = 2$, suy ra $(x; y) \\in \\{(1; 2), (2; 1)\\}$.<br>• <strong>TH2:</strong> $S = -5 \\Rightarrow P = 10$. Kiểm tra $S^2 - 4P = 25 - 40 = -15 < 0$ (loại, vô nghiệm thực).<br><strong>Kết luận:</strong> Hệ phương trình có $2$ nghiệm thực là $(1; 2)$ và $(2; 1)$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Cái bẫy $S^2 \\ge 4P$ & cách nhìn hình học)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Thử lại $(1; 2)$ và $(2; 1)$ vào hệ gốc. Qua trường hợp $S = -5, P = 10$, em rút ra bài học gì khi giải hệ đối xứng loại I?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thử $(1; 2)$: $1 + 2 + 2 = 5$ và $1^2 + 2^2 = 5$ (đúng). Trường hợp $S = -5, P = 10$ là minh họa rất rõ tại sao không bao giờ được quên kiểm tra $S^2 \\ge 4P$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Về mặt hình học trên mặt phẳng $Oxy$, hai nghiệm $(1; 2)$ và $(2; 1)$ có ý nghĩa gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Đó là hai giao điểm của đường tròn $x^2 + y^2 = 5$ và hypebol $(x+1)(y+1) = 6$, đối xứng nhau qua đường thẳng $y = x$ ạ!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Giải hệ phương trình $\\begin{cases} x^2 + y^2 + xy = 7 \\\\ x + y = 3 \\end{cases}$ và biện luận số nghiệm khi thay $3$ bằng tham số $m$."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại nhận diện đúng hệ đối xứng loại I và các biểu thức đối xứng sơ cấp.",
      "B2 (0,5đ): Dẫn dắt đặt $S = x+y, P = xy$ và nhấn mạnh điều kiện $S^2 - 4P \\ge 0$.",
      "B3 (0,5đ): Giải đúng $S = 3, P = 2$, loại $S = -5, P = 10$ và kết luận 2 nghiệm $(1;2), (2;1)$.",
      "B4 (0,5đ): Thử lại nghiệm, nhấn mạnh bẫy điều kiện Viète và gợi mở ý nghĩa hình học."
    ]
  },
  {
    "id": "q4-20",
    "difficulty": "moderate",
    "type": "intellectual",
    "track": "CLC",
    "domain": "Đại số – Giải tích",
    "isRealWorld": false,
    "source": "Bài toán sáng tạo mức vừa (Dãy số & Cấp số cộng — Toán 11)",
    "title": "Phân tích cơ hội rèn luyện hoạt động trí tuệ chung: Tìm công sai và tổng cấp số cộng nhờ tính đối xứng",
    "statement": "Cho cấp số cộng $(u_n)$ thỏa mãn $u_1 + u_5 = 16$ và $u_2^2 + u_4^2 = 136$. Tìm công sai $d$ và tính tổng $10$ số hạng đầu $S_{10}$ của cấp số cộng đó.<br><em>Yêu cầu:</em> Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán này.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "1. Lời giải mẫu (Khai thác tính đối xứng quanh số hạng giữa $u_3$)",
          "content": "Theo tính chất cấp số cộng, $u_1 + u_5 = 2u_3 \\Rightarrow 2u_3 = 16 \\Rightarrow u_3 = 8$.<br>Biểu diễn $u_2$ và $u_4$ đối xứng qua $u_3$: $u_2 = 8 - d$ và $u_4 = 8 + d$.<br>Thay vào giả thiết thứ hai:<br>$$(8 - d)^2 + (8 + d)^2 = 136 \\Leftrightarrow 128 + 2d^2 = 136 \\Leftrightarrow d^2 = 4 \\Leftrightarrow d = 2 \\text{ hoặc } d = -2.$$<br>• <strong>TH1 ($d = 2$):</strong> $u_1 = u_3 - 2d = 4 \\Rightarrow S_{10} = \\dfrac{10(2u_1 + 9d)}{2} = 5(8 + 18) = 130$.<br>• <strong>TH2 ($d = -2$):</strong> $u_1 = u_3 - 2d = 12 \\Rightarrow S_{10} = 5(24 - 18) = 30$.<br><strong>Kết luận:</strong> $(d = 2;\\; S_{10} = 130)$ hoặc $(d = -2;\\; S_{10} = 30)$."
        },
        {
          "label": "2. Rèn luyện thao tác Phân tích (đi lên) và Tổng hợp (suy xuôi)",
          "content": "• <strong>Phân tích đi lên:</strong> Muốn tính $S_{10} = \\dfrac{10(2u_1 + 9d)}{2}$ $\\leftarrow$ cần tìm cặp $(u_1, d)$ $\\leftarrow$ khai thác hệ $u_1 + u_5 = 16$ và $u_2^2 + u_4^2 = 136$ $\\leftarrow$ nhận thấy cặp chỉ số $(1, 5)$ và $(2, 4)$ đều đối xứng qua chỉ số $3$ $\\Rightarrow$ tìm $u_3$ trước rồi tìm $d$.<br>• <strong>Tổng hợp:</strong> Trình bày xuôi chiều từ $u_3 = 8$ $\\to$ phương trình khử bậc nhất theo $d$ $\\to$ xét đủ 2 trường hợp $d = \\pm 2$ $\\to$ tính $u_1$ và $S_{10}$."
        },
        {
          "label": "3. Rèn luyện thao tác So sánh (2 chiến lược đặt ẩn)",
          "content": "• <strong>So sánh hai cách giải:</strong><br>  – <em>Cách chuẩn tắc (biểu diễn theo $u_1, d$):</em> $2u_1 + 4d = 16 \\Rightarrow u_1 = 8 - 2d$, thế vào $(u_1+d)^2 + (u_1+3d)^2 = 136$ — giải được nhưng dài và dễ nhầm dấu.<br>  – <em>Cách đặt ẩn đối xứng qua $u_3$:</em> triệt tiêu ngay hạng tử chéo $\\pm 16d$, ra trực tiếp $2d^2 = 8$ chỉ trong 1 dòng! Qua so sánh, HS rèn tư duy tối ưu hóa biểu diễn đại số."
        },
        {
          "label": "4. Rèn luyện thao tác Đặc biệt hóa, Tương tự hóa và Khái quát hóa",
          "content": "• <strong>Đặc biệt hóa (kiểm tra):</strong> Với $d = 2$, dãy là $4, 6, 8, 10, 12$: $4+12=16, 6^2+10^2=136$; với $d = -2$, dãy đảo ngược $12, 10, 8, 6, 4$ nên hai giả thiết bất biến!<br>• <strong>Tương tự hóa:</strong> Chuyển sang cấp số nhân $(v_n)$ biết $v_1 v_5 = 16$ và $v_2 + v_4 = 10$ (đặt đối xứng qua $v_3$: $v_2 = v_3/q, v_4 = v_3 q$).<br>• <strong>Khái quát hóa:</strong> Khi bài toán cấp số cộng có các cặp chỉ số cùng tổng $i + j = 2k$, chọn số hạng tâm $u_k$ luôn khử được hạng tử bậc nhất của công sai $d$."
        }
      ],
      "extension": "Độ khó vừa sức chuẩn Toán 11, giúp sinh viên phân tích rõ nét cả 6 thao tác trí tuệ phổ biến mà không bị sa lầy vào biến đổi cồng kềnh."
    },
    "rubric": [
      "Lời giải mẫu (0,5đ): Tìm đủ 2 trường hợp $d = 2 \\Rightarrow S_{10} = 130$ và $d = -2 \\Rightarrow S_{10} = 30$.",
      "Phân tích – Tổng hợp (0,5đ): Mô tả rõ sơ đồ phân tích đi lên tìm $(u_1, d)$ và quy trình tổng hợp.",
      "So sánh (0,5đ): So sánh cách biểu diễn chuẩn $(u_1, d)$ với cách đặt đối xứng quanh $u_3$.",
      "Đặc biệt hóa – Tương tự hóa – Khái quát hóa (0,5đ): Kiểm tra bằng dãy đảo ngược, tương tự sang CSN và khái quát quy tắc $i+j=2k$."
    ]
  },
  {
    "id": "q4-21",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-21-fence.svg",
    "figureCaption": "Hình minh họa khu vườn hình chữ nhật sát bức tường gạch.",
    "source": "Bài toán sáng tạo mức vừa (Tối ưu diện tích thực tiễn — Toán 10/12)",
    "title": "Rào vườn rau hình chữ nhật sát bức tường gạch để diện tích lớn nhất",
    "statement": "Một bác nông dân có $40\\text{ m}$ lưới rào muốn quây thành một khu vườn trồng rau hình chữ nhật. Để tiết kiệm lưới, bác tận dụng một bức tường gạch thẳng có sẵn làm một cạnh của khu vườn và chỉ rào $3$ mặt còn lại (như hình vẽ). Tìm kích thước chiều rộng $x$ và chiều dài $y$ của khu vườn để diện tích khu vườn là lớn nhất.",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Phân tích giả thiết 3 mặt rào & điều kiện biến)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát hình vẽ khu vườn sát bức tường gạch, em hãy cho biết $40\\text{ m}$ lưới được dùng để rào bao nhiêu cạnh của hình chữ nhật?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, bác chỉ rào $3$ cạnh gồm hai cạnh chiều rộng vuông góc với tường (độ dài $x$) và một cạnh chiều dài song song với tường (độ dài $y$).</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vậy ta có phương trình ràng buộc nào giữa $x$ và $y$? Điều kiện của $x$ là gì?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ràng buộc là $2x + y = 40$ ($\\text{m}$). Vì $x > 0$ và $y = 40 - 2x > 0$ nên $0 < x < 20$. Cần tìm $x, y$ để diện tích $S = xy$ lớn nhất.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Đưa về hàm bậc hai một biến & chọn công cụ tối ưu)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Thế $y = 40 - 2x$ vào công thức diện tích $S = xy$, ta thu được hàm số dạng nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta được hàm số bậc hai $S(x) = x(40 - 2x) = -2x^2 + 40x$ trên khoảng $(0; 20)$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Với tam thức bậc hai có hệ số $a = -2 < 0$, học sinh lớp 10 và lớp 12 có thể tìm GTLN bằng những cách nào?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Lớp 10 dùng đỉnh parabol $x = -\\dfrac{b}{2a}$ hoặc tách hằng đẳng thức $-2(x-10)^2 + 200$ (hoặc BĐT AM-GM cho $2x$ và $y$); lớp 12 dùng đạo hàm $S'(x) = 0$.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải gọn gàng và kết luận rõ kích thước khu vườn.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Gọi $x$ ($\\text{m}$) là chiều rộng vuông góc với tường và $y$ ($\\text{m}$) là chiều dài song song với tường ($x, y > 0$).<br>Vì tổng chiều dài lưới rào $3$ mặt là $40\\text{ m}$ nên $2x + y = 40 \\Rightarrow y = 40 - 2x$ (điều kiện $0 < x < 20$).<br>Diện tích khu vườn là:<br>$$S(x) = x(40 - 2x) = -2x^2 + 40x = -2(x - 10)^2 + 200 \\le 200.$$<br>Dấu bằng xảy ra khi $x = 10\\text{ m} \\in (0; 20)$, suy ra $y = 40 - 2(10) = 20\\text{ m}$.<br>Vậy khu vườn có diện tích lớn nhất là $200\\text{ m}^2$ khi chiều rộng $x = 10\\text{ m}$ và chiều dài song song tường $y = 20\\text{ m}$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (So sánh với rào 4 mặt & khai thác mở rộng)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hãy kiểm tra bằng BĐT AM-GM và so sánh tỉ lệ $y/x$ với trường hợp rào cả $4$ mặt bằng $40\\text{ m}$ lưới!</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Theo AM-GM: $2S = (2x)\\cdot y \\le \\left(\\dfrac{2x+y}{2}\\right)^2 = 20^2 = 400 \\Rightarrow S \\le 200$, dấu bằng khi $2x = y = 20 \\Rightarrow x = 10, y = 20$. Nếu rào đủ $4$ mặt thì hình tối ưu là hình vuông cạnh $10\\text{ m}$ ($S = 100\\text{ m}^2$); nhờ tận dụng bức tường, diện tích tối đa tăng đúng gấp đôi ($200\\text{ m}^2$) và chiều dài gấp đôi chiều rộng!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quá hay! Các em thử nghĩ xem: nếu bác nông dân dùng $40\\text{ m}$ lưới đó để rào $3$ mặt nhưng ngăn thêm $1$ vách lưới ở giữa chia vườn thành $2$ luống bằng nhau ($3x + y = 40$) thì diện tích lớn nhất còn bao nhiêu?</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Dùng $60\\text{ m}$ lưới rào sát tường gạch và ngăn thành $2$ khu hình chữ nhật bằng nhau bởi một hàng rào song song chiều rộng ($3x + y = 60$). Tìm $x, y$ để tổng diện tích lớn nhất."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại phân tích đúng ràng buộc $3$ mặt rào $2x + y = 40$ và điều kiện $0 < x < 20$.",
      "B2 (0,5đ): Dẫn dắt đưa về hàm bậc hai $S(x) = -2x^2 + 40x$ và nêu phương pháp tìm GTLN.",
      "B3 (0,5đ): Giải chính xác $x = 10\\text{ m}, y = 20\\text{ m}$ và $S_{\\max} = 200\\text{ m}^2$.",
      "B4 (0,5đ): Kiểm chứng bằng AM-GM, so sánh với rào $4$ mặt và đề xuất mở rộng ngăn $2$ luống."
    ]
  },
  {
    "id": "q4-22",
    "difficulty": "moderate",
    "type": "polya",
    "track": "CLC",
    "domain": "Hình học",
    "isRealWorld": true,
    "figure": "data/ppdh1/assets/q4-22-river-bridge.svg",
    "figureCaption": "Hình minh họa sơ đồ đo chiều cao tòa tháp bên kia sông.",
    "source": "Bài toán sáng tạo mức vừa (Hệ thức lượng trong tam giác thực tiễn — Toán 10)",
    "title": "Đo chiều cao tòa tháp bên kia sông bằng giác kế từ hai vị trí ngắm",
    "statement": "Để đo chiều cao $CH = h$ của một tòa tháp nằm ở bờ bên kia một con sông (không thể đi trực tiếp sang chân tháp $H$), một nhóm học sinh chọn hai điểm $A$ và $B$ trên bờ bên này sao cho $A, B, H$ thẳng hàng ($B$ nằm giữa $A$ và $H$) và đo được khoảng cách $AB = 20\\text{ m}$. Từ $A$ và $B$, nhóm đo được góc nâng nhìn tới đỉnh tháp $C$ lần lượt là $\\widehat{CAH} = 30^\\circ$ và $\\widehat{CBH} = 45^\\circ$ (bỏ qua chiều cao giác kế). Tính chiều cao $h$ của tòa tháp (làm tròn đến hàng phần trăm).",
    "pedagogicalGuide": {
      "steps": [
        {
          "label": "Bước 1: Hiểu vấn đề (Đọc mô hình hình học từ thực địa)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Quan sát hình vẽ đo đạc qua sông, tại sao nhóm học sinh phải đo góc nâng từ hai điểm $A, B$ thay vì chỉ một điểm?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Thưa thầy/cô, vì có con sông chắn ngang nên không đo trực tiếp được khoảng cách $BH$ tới chân tháp. Nhóm chỉ biết đoạn $AB = 20\\text{ m}$ nằm trên bờ bên này cùng hai góc nâng $\\widehat{CAH} = 30^\\circ$, $\\widehat{CBH} = 45^\\circ$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Mô hình hóa bài toán thành hình học phẳng, ta có những tam giác vuông nào chung cạnh cao $CH = h$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta có hai tam giác vuông tại $H$ là $\\triangle CBH$ (góc nhọn $45^\\circ$) và $\\triangle CAH$ (góc nhọn $30^\\circ$), với $AH - BH = AB = 20\\text{ m}$.</div></div></div>"
        },
        {
          "label": "Bước 2: Lập kế hoạch (Biểu diễn $AH, BH$ theo $h$ qua tỉ số lượng giác)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Vì $AB = AH - BH = 20$, làm thế nào để ta biểu diễn cả $AH$ và $BH$ theo cùng ẩn $h = CH$?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Trong hai tam giác vuông tại $H$, ta dùng $\\cot$ (hoặc $\\tan$): $BH = h\\cot 45^\\circ$ và $AH = h\\cot 30^\\circ$!</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Khi thay vào phương trình $AH - BH = 20$, ta thu được phương trình gì theo $h$? Ngoài cách này, có thể dùng định lí sin trong $\\triangle ABC$ không?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Ta được phương trình bậc nhất $h(\\cot 30^\\circ - \\cot 45^\\circ) = 20 \\Rightarrow h$ ngay lập tức! Ngoài ra cũng có thể tính $\\widehat{ACB} = 45^\\circ - 30^\\circ = 15^\\circ$ rồi dùng định lí sin trong $\\triangle ABC$ để đối chiếu.</div></div></div>"
        },
        {
          "label": "Bước 3: Thực hiện kế hoạch (Trình bày lời giải chi tiết)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Em hãy trình bày lời giải chính xác, trục căn thức ở mẫu và làm tròn kết quả đến hàng phần trăm.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Xét $\\triangle CBH$ vuông tại $H$ có $\\widehat{CBH} = 45^\\circ$ nên là tam giác vuông cân:<br>$$BH = CH \\cdot \\cot 45^\\circ = h.$$<br>Xét $\\triangle CAH$ vuông tại $H$ có $\\widehat{CAH} = 30^\\circ$:<br>$$AH = CH \\cdot \\cot 30^\\circ = h\\sqrt{3}.$$<br>Vì $B$ nằm giữa $A$ và $H$ nên $AB = AH - BH = 20\\text{ m}$, suy ra:<br>$$h\\sqrt{3} - h = 20 \\Leftrightarrow h(\\sqrt{3} - 1) = 20 \\Leftrightarrow h = \\dfrac{20}{\\sqrt{3} - 1} = 10(\\sqrt{3} + 1) \\approx 27{,}32\\text{ (m)}.$$<br>Vậy chiều cao tòa tháp là $10(\\sqrt{3} + 1) \\approx 27{,}32\\text{ m}$.</div></div></div>"
        },
        {
          "label": "Bước 4: Kiểm tra và phản hồi (Đối chiếu định lí sin & hiệu chỉnh thực tế)",
          "content": "<div class=\"essay-dlg\"><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Hãy kiểm tra lại bằng định lí sin trong $\\triangle ABC$ và nhận xét: trong thực tế nếu giác kế đặt trên chân đế cao $1{,}5\\text{ m}$ thì kết quả chiều cao tháp thay đổi ra sao?</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Trong $\\triangle ABC$: $\\widehat{ACB} = 15^\\circ$, theo định lí sin $BC = \\dfrac{20\\sin 30^\\circ}{\\sin 15^\\circ} \\Rightarrow h = BC\\sin 45^\\circ = \\dfrac{10\\sin 45^\\circ}{\\sin 15^\\circ} \\approx 27{,}32\\text{ m}$ (khớp!). Nếu mắt ngắm cao $1{,}5\\text{ m}$ so với mặt đất thì chiều cao thực của tháp phải cộng thêm $1{,}5\\text{ m}$, thành $\\approx 28{,}82\\text{ m}$.</div></div><div class=\"essay-dlg-row is-gv\"><span class=\"dlg-role\">GV</span><div class=\"dlg-msg\">Chính xác! Em hãy khái quát thành công thức đo chiều cao gián tiếp với khoảng cách $d = AB$ và hai góc nâng bất kì $\\alpha < \\beta$.</div></div><div class=\"essay-dlg-row is-hs\"><span class=\"dlg-role\">HS</span><div class=\"dlg-msg\">Công thức tổng quát là $h = \\dfrac{d}{\\cot\\alpha - \\cot\\beta}$ (cộng thêm chiều cao giác kế $h_0$ nếu có) ạ!</div></div></div>"
        }
      ],
      "extension": "Bài toán tương tự phát triển: Từ hai điểm $A, B$ cách nhau $30\\text{ m}$ thẳng hàng với chân ngọn hải đăng, đo được hai góc nâng là $30^\\circ$ và $60^\\circ$, chiều cao giác kế là $1{,}4\\text{ m}$. Tính chiều cao ngọn hải đăng."
    },
    "rubric": [
      "B1 (0,5đ): Đối thoại phân tích đúng mô hình 2 tam giác vuông chung cạnh $CH = h$ và $AH - BH = 20$.",
      "B2 (0,5đ): Dẫn dắt dùng $\\cot 30^\\circ, \\cot 45^\\circ$ (hoặc $\\tan$) biểu diễn $AH, BH$ theo $h$.",
      "B3 (0,5đ): Giải và trục căn thức chính xác $h = 10(\\sqrt{3}+1) \\approx 27{,}32\\text{ m}$.",
      "B4 (0,5đ): Kiểm chứng bằng định lí sin, lưu ý chiều cao giác kế $h_0$ và khái quát công thức $\\dfrac{d}{\\cot\\alpha - \\cot\\beta}$."
    ]
  }
];
})();

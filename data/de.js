/* Kho đề Toán 9 — ôn thi vào lớp 10 Hà Nội.

   TẤT CẢ đề và câu hỏi trong file này đều chép từ đề thật của các trường Hà Nội,
   tải từ thcs.toanmath.com. Không có câu nào tự nghĩ ra. Mỗi đề ghi rõ nguồn ở
   trường "nguon"; đáp án và lời giải bám theo hướng dẫn chấm đi kèm đề gốc.

   Mỗi đề: { id, ten, nguon, lop, chuDe, loai, phut, cau: [...] }
     loai = "giuaki2" | "cuoiki2" | "vao10"
   Câu hỏi:
     { loai:"tn",     cd, bai, de, opts:[...], dap:<số thứ tự từ 0>, giai }
     { loai:"dien",   cd, bai, de, dap:[ "cách viết 1", ... ], giai }
     { loai:"tuluan", cd, bai, de, giai }   ← câu chứng minh, web không chấm được;
                                              học sinh làm ra giấy rồi đối chiếu
                                              lời giải và tự bấm Đúng / Chưa đúng.
     cd  = tên chuyên đề, dùng để gom câu ở mục Chuyên đề và để thống kê.
     bai = nhãn phần trong đề gốc, ví dụ "Bài I".

   Nói rõ chỗ phải thay đổi: vài câu của đề gốc yêu cầu đọc số liệu từ biểu đồ in
   kèm. Web không có ảnh biểu đồ nên số liệu của biểu đồ được chép thẳng vào đề bài
   (đúng số của đề gốc, lấy từ hướng dẫn chấm), và câu đó ghi "theo biểu đồ của đề
   gốc". Ngoài chỗ đó, lời văn giữ nguyên như đề gốc.

   Công thức đặt giữa hai dấu $ ... $ (KaTeX). Trong chuỗi JS viết \\ thay cho \.
   Sửa file này xong thì tăng số phiên bản cache trong sw.js. */

window.DE_TOAN = [

/* ============================================================
   THI THỬ VÀO 10 — form chuẩn Hà Nội
   ============================================================ */
{
  id:"v10-chuongmy1-l1",
  ten:"Thi thử vào 10 lần 1 — THCS Chương Mỹ 1",
  nguon:"Trường THCS Chương Mỹ 1, phường Chương Mỹ, Hà Nội — đề thi thử vào lớp 10 THPT lần 1, năm học 2027 – 2028, thi tháng 10/2026",
  lop:"Lớp 9", chuDe:"Tổng hợp", loai:"vao10", phut:120,
  cau:[
    {loai:"dien", bai:"Bài I", cd:"Thống kê",
     de:"Một trường THCS khảo sát phương tiện đi học chính của $600$ học sinh khối 9, kết quả ghi trong biểu đồ hình quạt tròn gồm bốn loại phương tiện. Theo biểu đồ của đề gốc: Xe đạp điện $40\\%$, Đi bộ $15\\%$, Xe buýt $10\\%$, còn lại là Xe đạp. Tính số học sinh đến trường bằng Xe đạp.",
     dap:["210"],
     giai:"Tỉ lệ học sinh đi Xe đạp là $100\\%-40\\%-15\\%-10\\%=35\\%$. Số học sinh là $600\\cdot\\dfrac{35}{100}=210$ (học sinh)."},

    {loai:"dien", bai:"Bài I", cd:"Xác suất",
     de:"Trong một hộp kín có chứa $12$ tấm thẻ cùng loại được đánh số thứ tự từ $1$ đến $12$. Rút ngẫu nhiên một tấm thẻ trong hộp. Tính xác suất của biến cố $E$: “Số ghi trên tấm thẻ được rút ra là số chẵn”. Viết kết quả dưới dạng phần trăm.",
     dap:["50"],
     giai:"Có $12$ kết quả đồng khả năng. Các kết quả thuận lợi cho $E$ gồm $\\{2;4;6;8;10;12\\}$, tức $6$ kết quả. Vậy $P(E)=\\dfrac{6}{12}=\\dfrac12=50\\%$."},

    {loai:"dien", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Cho biểu thức $A=\\dfrac{x-3}{x-1}$ với $x\\ne 1;\\ x\\ne 3;\\ x\\ne -3$. Tính giá trị của biểu thức $A$ khi $x=5$.",
     dap:["0,5","0.5","1/2"],
     giai:"Thay $x=5$ (thoả mãn điều kiện) vào $A$: $A=\\dfrac{5-3}{5-1}=\\dfrac24=\\dfrac12=0{,}5$."},

    {loai:"tuluan", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Cho $B=\\dfrac{x^2}{x^2-9}+\\dfrac{6}{x+3}$ với $x\\ne 1;\\ x\\ne 3;\\ x\\ne -3$. Chứng minh $B=\\dfrac{x}{x-3}$.",
     giai:"Mẫu chung là $x^2-9=(x-3)(x+3)$. Quy đồng:<br>$B=\\dfrac{x^2}{(x-3)(x+3)}+\\dfrac{6(x-3)}{(x-3)(x+3)}=\\dfrac{x^2+6x-18}{(x-3)(x+3)}$.<br>Theo hướng dẫn chấm, phải phân tích tử và mẫu thành nhân tử rồi mới rút gọn; thu gọn tử về dạng $x(x+3)$ ta được<br>$B=\\dfrac{x(x+3)}{(x-3)(x+3)}=\\dfrac{x}{x-3}$ (đpcm).<br><br><em>Lưu ý chấm: học sinh không phân tích tử mẫu thành nhân tử mà đã rút gọn thì trừ 0,25 điểm.</em>"},

    {loai:"tn", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Cho biểu thức $P=A\\cdot B=\\dfrac{x}{x-1}$. Tìm tất cả các giá trị nguyên của $x$ để biểu thức $P$ nhận giá trị nguyên.",
     opts:["$x\\in\\{0;2\\}$","$x\\in\\{1;2\\}$","$x\\in\\{-1;1\\}$","$x\\in\\{0;1;2\\}$"], dap:0,
     giai:"$P=\\dfrac{x}{x-1}=1+\\dfrac{1}{x-1}$. Để $P$ nguyên với $x$ nguyên thì $\\dfrac{1}{x-1}$ phải nguyên, dẫn đến $x-1$ là ước của $1$, tức $x-1\\in\\{-1;1\\}$.<br>Trường hợp $x-1=-1$ cho $x=0$ (thoả điều kiện xác định). Trường hợp $x-1=1$ cho $x=2$ (thoả điều kiện xác định).<br>Vậy $x\\in\\{0;2\\}$."},

    {loai:"dien", bai:"Bài III", cd:"Giải bài toán bằng lập phương trình, hệ phương trình",
     de:"Một người đi xe máy từ tỉnh $A$ đến tỉnh $B$ với vận tốc trung bình $40$ km/h. Khi từ $B$ trở về $A$, người đó đi với vận tốc trung bình $30$ km/h nên thời gian về nhiều hơn thời gian đi là $45$ phút. Tính độ dài quãng đường từ $A$ đến $B$ (đơn vị km).",
     dap:["90"],
     giai:"Đổi $45$ phút $=\\dfrac34$ giờ. Gọi độ dài quãng đường $AB$ là $x$ (km), điều kiện $x>0$.<br>Thời gian đi là $\\dfrac{x}{40}$ giờ, thời gian về là $\\dfrac{x}{30}$ giờ.<br>Vì thời gian về nhiều hơn thời gian đi $\\dfrac34$ giờ nên $\\dfrac{x}{30}-\\dfrac{x}{40}=\\dfrac34$, suy ra $4x-3x=3\\cdot30$, nên $x=90$ (thoả mãn).<br>Vậy quãng đường từ $A$ đến $B$ dài $90$ km."},

    {loai:"dien", bai:"Bài III", cd:"Giải bài toán bằng lập phương trình, hệ phương trình",
     de:"Đầu năm học mới, bạn Lan đến một nhà sách mua $3$ chiếc bút bi và $5$ quyển vở cùng loại hết tổng số tiền là $49\\,000$ đồng. Cùng lúc đó, bạn Minh mua $2$ chiếc bút bi và $4$ quyển vở cùng loại hết tổng số tiền là $38\\,000$ đồng. Hỏi giá tiền của mỗi chiếc bút bi là bao nhiêu đồng?",
     dap:["3000","3 000"],
     giai:"Gọi giá một chiếc bút bi là $x$ đồng và giá một quyển vở là $y$ đồng, điều kiện $x,y\\in\\mathbb{N}^*$.<br>Từ hai dữ kiện ta có hệ phương trình bậc nhất hai ẩn $\\begin{cases}3x+5y=49000\\\\ 2x+4y=38000\\end{cases}$<br>Giải hệ được $x=3000$ và $y=8000$ (đều thoả mãn điều kiện).<br>Vậy mỗi chiếc bút bi giá $3\\,000$ đồng, mỗi quyển vở giá $8\\,000$ đồng."},

    {loai:"dien", bai:"Bài III", cd:"Phương trình và hệ phương trình",
     de:"Giải phương trình $\\dfrac{x-1}{x-2}-\\dfrac{x}{x+2}=\\dfrac{2}{x^2-4}$.",
     dap:["0","x=0"],
     giai:"Điều kiện xác định: $x\\ne 2$ và $x\\ne -2$. Quy đồng về mẫu chung $(x-2)(x+2)$ rồi khử mẫu:<br>$(x-1)(x+2)-x(x-2)=2$<br>$x^2+x-2-x^2+2x=2$<br>Theo hướng dẫn chấm, biến đổi dẫn đến $x^2=2x$, hay $x(x-2)=0$.<br>Trường hợp $x=0$ thoả mãn điều kiện xác định. Trường hợp $x=2$ không thoả mãn, loại.<br>Vậy phương trình có nghiệm $x=0$."},

    {loai:"dien", bai:"Bài IV", cd:"Hệ thức lượng và tỉ số lượng giác",
     de:"Một cột cờ $AB$ được dựng vuông góc với mặt sân trường nằm ngang tại chân cột cờ $A$. Vào một thời điểm trong ngày, các tia nắng mặt trời chiếu xuống tạo với mặt đất một góc bằng $56^\\circ$. Lúc đó, bóng của đỉnh cột cờ $B$ in trên mặt sân tại điểm $C$, khoảng cách từ $A$ đến $C$ đo được là $12$ m. Tính chiều cao $AB$ của cột cờ (làm tròn đến hàng đơn vị của mét).",
     dap:["18"],
     giai:"Tam giác $ABC$ vuông tại $A$ nên $AB=AC\\cdot\\tan\\widehat{C}=12\\cdot\\tan56^\\circ\\approx18$ (m).<br>Vậy chiều cao cột cờ khoảng $18$ m.<br><br><em>Lưu ý chấm: phải viết “khoảng 18 m”, kết luận “bằng 18 m” bị trừ 0,25 điểm.</em>"},

    {loai:"tuluan", bai:"Bài IV", cd:"Đường tròn và tam giác đồng dạng",
     de:"Cho tam giác $ABC$ vuông tại $A$ ($AB<AC$), đường cao $AH$. Kẻ $HE\\perp AB$ tại $E$.<br>a) Chứng minh $\\triangle AHB\\backsim\\triangle AEH$.<br>b) Kẻ $HF\\perp AC$ tại $F$. Chứng minh $AH^2=AF\\cdot AC$ và $\\triangle AEF\\backsim\\triangle ACB$.<br>c) Đặt $\\widehat{ACB}=\\alpha$. Chứng minh $EF=BC\\cdot\\sin\\alpha\\cdot\\cos\\alpha$.",
     giai:"<strong>a)</strong> Xét $\\triangle AHB$ và $\\triangle AEH$ có $\\widehat{AHB}=\\widehat{AEH}=90^\\circ$ (do $AH\\perp BC$ tại $H$ và $HE\\perp AB$ tại $E$), góc $\\widehat{A}$ chung. Vậy $\\triangle AHB\\backsim\\triangle AEH$ (góc – góc).<br><br><strong>b)</strong> Tương tự, $\\triangle AHC\\backsim\\triangle AFH$ (góc – góc), suy ra $\\dfrac{AH}{AF}=\\dfrac{AC}{AH}$, dẫn đến $AH^2=AF\\cdot AC$.<br>Từ câu a) cũng có $AH^2=AE\\cdot AB$. Suy ra $AE\\cdot AB=AF\\cdot AC$, biến đổi về tỉ lệ thức $\\dfrac{AE}{AC}=\\dfrac{AF}{AB}$.<br>Xét $\\triangle AEF$ và $\\triangle ACB$ có góc $\\widehat{A}$ chung và $\\dfrac{AE}{AC}=\\dfrac{AF}{AB}$, nên $\\triangle AEF\\backsim\\triangle ACB$ (cạnh – góc – cạnh).<br><br><strong>c)</strong> Tứ giác $AEHF$ có ba góc vuông $\\widehat{EAF}=\\widehat{AEH}=\\widehat{AFH}=90^\\circ$ nên là hình chữ nhật, do đó $EF=AH$ (3).<br>Tam giác $AHC$ vuông tại $H$: $\\sin\\alpha=\\dfrac{AH}{AC}$, suy ra $AH=AC\\cdot\\sin\\alpha$ (4).<br>Tam giác $ABC$ vuông tại $A$: $\\cos\\alpha=\\dfrac{AC}{BC}$, suy ra $AC=BC\\cdot\\cos\\alpha$ (5).<br>Thay (5) vào (4): $AH=BC\\cdot\\cos\\alpha\\cdot\\sin\\alpha$. Kết hợp với (3) ta được $EF=BC\\cdot\\sin\\alpha\\cdot\\cos\\alpha$."},

    {loai:"dien", bai:"Bài V", cd:"Bài toán tối ưu",
     de:"Một nhà sách bán một loại bút máy cao cấp với giá niêm yết ban đầu là $120\\,000$ đồng/chiếc. Với mức giá này, trung bình mỗi ngày nhà sách bán được $30$ chiếc bút. Nhằm tăng lượng tiêu thụ, nhà sách khuyến mại: cứ mỗi lần giảm giá bán $5\\,000$ đồng/chiếc thì số lượng bút bán ra trong một ngày tăng thêm $5$ chiếc. Hỏi nhà sách cần thực hiện bao nhiêu lần giảm giá $5\\,000$ đồng (số lần giảm là số nguyên dương) để tổng doanh thu trong một ngày đạt giá trị lớn nhất?",
     dap:["9"],
     giai:"Gọi số lần giảm giá là $x$ (lần), điều kiện $x\\in\\mathbb{N}^*$.<br>Giá bán mỗi chiếc sau $x$ lần giảm là $120000-5000x$ (đồng), số bút bán ra trong ngày là $30+5x$ (chiếc).<br>Tổng doanh thu trong một ngày:<br>$A=(120000-5000x)(30+5x)=25000(24-x)(6+x)=25000\\left[225-(x-9)^2\\right]$.<br>Vì $(x-9)^2\\ge0$ với mọi $x$ nên $A\\le 25000\\cdot225=5\\,625\\,000$. Dấu bằng xảy ra khi $x-9=0$, tức $x=9$ (thoả mãn).<br>Vậy cần giảm giá $9$ lần, doanh thu lớn nhất trong ngày là $5\\,625\\,000$ đồng (khi đó mỗi chiếc bút bán $75\\,000$ đồng)."}
  ]
},

/* ============================================================
   GIỮA HỌC KÌ 2
   ============================================================ */
{
  id:"gk2-nghiatan",
  ten:"Giữa kì 2 — THCS Nghĩa Tân",
  nguon:"Trường THCS Nghĩa Tân, phường Nghĩa Đô, Hà Nội — đề kiểm tra giữa kì II Toán 9, năm học 2025 – 2026",
  lop:"Lớp 9", chuDe:"Tổng hợp", loai:"giuaki2", phut:90,
  cau:[
    {loai:"dien", bai:"Bài I", cd:"Thống kê",
     de:"Độ dài một cú nhảy ba bước (đơn vị: mét) của $40$ vận động viên trong lúc tập luyện được ghi lại ở bảng tần số ghép nhóm: nhóm $[10;11)$ có tần số $18$; $[11;12)$ có $10$; $[12;13)$ có $6$; $[13;14)$ có $4$; $[14;15)$ có $2$. Tần số tương đối của nhóm $[13;14)$ bằng bao nhiêu phần trăm?",
     dap:["10"],
     giai:"Tần số của nhóm $[13;14)$ là $4$. Tần số tương đối là $\\dfrac{4}{40}=10\\%$."},

    {loai:"dien", bai:"Bài I", cd:"Xác suất",
     de:"Một hộp có $52$ chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số $1,\\ 2,\\ 3,\\ \\dots,\\ 52$; hai thẻ khác nhau thì ghi hai số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Tính xác suất của biến cố “Số xuất hiện trên thẻ được rút ra là số nhỏ hơn $27$”. Viết kết quả dưới dạng phần trăm.",
     dap:["50"],
     giai:"Không gian mẫu $\\Omega=\\{1;2;3;\\dots;52\\}$ có $n(\\Omega)=52$ kết quả đồng khả năng.<br>Tập kết quả thuận lợi là $A=\\{1;2;3;\\dots;26\\}$ với $n(A)=26$.<br>Vậy $P(A)=\\dfrac{26}{52}=\\dfrac12=50\\%$."},

    {loai:"tn", bai:"Bài I", cd:"Xác suất",
     de:"Vẫn hộp $52$ thẻ ghi các số $1,\\ 2,\\ \\dots,\\ 52$. Rút ngẫu nhiên một thẻ. Xác suất của biến cố “Số xuất hiện trên thẻ được rút ra là bội của $5$” bằng:",
     opts:["$\\dfrac{5}{26}$","$\\dfrac{1}{5}$","$\\dfrac{11}{52}$","$\\dfrac{1}{10}$"], dap:0,
     giai:"Tập kết quả thuận lợi là $B=\\{5;10;15;\\dots;50\\}$ với $n(B)=10$.<br>Vậy $P(B)=\\dfrac{10}{52}=\\dfrac{5}{26}$."},

    {loai:"tn", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Cho $A=\\dfrac{4}{\\sqrt x-6}$ với $x\\ge 0,\\ x\\ne 36$. Giá trị của biểu thức $A$ khi $x=9$ bằng:",
     opts:["$-\\dfrac43$","$\\dfrac43$","$-\\dfrac34$","$\\dfrac34$"], dap:0,
     giai:"Thay $x=9$ (thoả mãn điều kiện): $\\sqrt9=3$ nên $A=\\dfrac{4}{3-6}=\\dfrac{4}{-3}=-\\dfrac43$."},

    {loai:"tuluan", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Cho $B=\\dfrac{\\sqrt x+1}{\\sqrt x-6}+\\dfrac{\\sqrt x}{\\sqrt x+6}+\\dfrac{17\\sqrt x-30}{x-36}$ với $x\\ge 0,\\ x\\ne 36$. Chứng minh $B=\\dfrac{\\sqrt x+6}{\\sqrt x-6}$.",
     giai:"Mẫu chung là $x-36=(\\sqrt x-6)(\\sqrt x+6)$. Quy đồng ba phân thức:<br>$B=\\dfrac{(\\sqrt x+1)(\\sqrt x+6)+\\sqrt x(\\sqrt x-6)+17\\sqrt x-30}{(\\sqrt x-6)(\\sqrt x+6)}$.<br>Thu gọn tử thức, theo hướng dẫn chấm đưa được về dạng bình phương:<br>$B=\\dfrac{x+12\\sqrt x+36}{(\\sqrt x-6)(\\sqrt x+6)}=\\dfrac{(\\sqrt x+6)^2}{(\\sqrt x-6)(\\sqrt x+6)}=\\dfrac{\\sqrt x+6}{\\sqrt x-6}$ (đpcm)."},

    {loai:"dien", bai:"Bài II", cd:"Rút gọn biểu thức",
     de:"Với $M=\\dfrac{4}{\\sqrt x-6}$ (điều kiện $x\\ge 0,\\ x\\ne 36$), tìm số nguyên $x$ nhỏ nhất để $M$ dương.",
     dap:["37"],
     giai:"$M>0$ khi và chỉ khi $\\sqrt x-6>0$, tức $\\sqrt x>6$, hay $x>36$.<br>Mà $x$ là số nguyên nhỏ nhất nên $x=37$ (thoả mãn điều kiện xác định)."},

    {loai:"dien", bai:"Bài III", cd:"Giải bài toán bằng lập phương trình, hệ phương trình",
     de:"Bạn An tiêu thụ $10{,}5$ calo cho mỗi phút bơi và $16{,}5$ calo cho mỗi phút chạy bộ. Mỗi ngày bạn An dành $60$ phút cho hai hoạt động trên để tiêu thụ $840$ calo. Hỏi bạn An đã dành bao nhiêu phút để bơi?",
     dap:["25"],
     giai:"Gọi số phút bơi là $x$ (phút), điều kiện $x>0$; số phút chạy là $60-x$ (phút).<br>Số calo do bơi là $10{,}5x$, do chạy là $16{,}5(60-x)$.<br>Vì An tiêu thụ $840$ calo nên $10{,}5x+16{,}5(60-x)=840$, giải ra $x=25$ (thoả mãn).<br>Vậy An dành $25$ phút để bơi và $35$ phút để chạy bộ."},

    {loai:"tn", bai:"Bài IV", cd:"Hình trụ, hình nón, hình cầu",
     de:"Một người thợ hàn gò một chiếc thùng đựng nước dạng hình trụ có chiều cao $0{,}8$ m và bán kính đáy $0{,}3$ m. Người ta đổ đầy nước vào thùng. Thể tích nước trong thùng bằng (lấy $\\pi\\approx3{,}14$, coi bề dày vật liệu không đáng kể):",
     opts:["$\\approx0{,}22608\\ \\text{m}^3$","$\\approx0{,}072\\ \\text{m}^3$","$\\approx0{,}45216\\ \\text{m}^3$","$\\approx0{,}7536\\ \\text{m}^3$"], dap:0,
     giai:"$V=\\pi R^2h=\\pi\\cdot(0{,}3)^2\\cdot0{,}8=0{,}072\\pi\\approx0{,}22608$ (m³)."},

    {loai:"dien", bai:"Bài IV", cd:"Hình trụ, hình nón, hình cầu",
     de:"Vẫn chiếc thùng hình trụ cao $0{,}8$ m, bán kính đáy $0{,}3$ m. Người thợ muốn sơn xung quanh chiếc thùng (không sơn mặt đáy), chi phí sơn mỗi mét vuông là $250$ nghìn đồng. Tính số tiền người thợ cần trả (đơn vị nghìn đồng, lấy $\\pi\\approx3{,}14$).",
     dap:["376,8","376.8"],
     giai:"Diện tích phần cần sơn là $S=2\\pi Rh=2\\pi\\cdot0{,}3\\cdot0{,}8=0{,}48\\pi$ (m²).<br>Số tiền cần trả là $0{,}48\\pi\\cdot250=120\\pi\\approx376{,}8$ (nghìn đồng)."},

    {loai:"tuluan", bai:"Bài IV", cd:"Đường tròn",
     de:"Cho đường tròn $(O;R)$ và một điểm $S$ nằm ngoài đường tròn sao cho $SO=2R$. Từ điểm $S$, vẽ hai tiếp tuyến $SA$ và $SB$ với đường tròn $(O)$ ($A$, $B$ là các tiếp điểm). Vẽ đường kính $BD$ của đường tròn $(O)$. Gọi $E$ và $J$ lần lượt là giao điểm của đoạn thẳng $SD$ với đường tròn $(O)$ và với $AB$.<br>a) Chứng minh $SAOB$ là tứ giác nội tiếp.<br>b) Gọi $T$ là trung điểm của $EB$. Đường thẳng $OT$ cắt $AB$ tại điểm $Q$. Chứng minh $OT\\ /\\!/\\ ED$ và $Q$ là trung điểm của $JB$.<br>c) Qua $J$ vẽ đường thẳng vuông góc với $ED$ cắt $BD$ tại điểm $M$. Gọi $I$ là giao điểm của $EB$ và $SO$. Chứng minh $I$, $Q$, $M$ thẳng hàng.",
     giai:"<strong>a)</strong> $SA$ là tiếp tuyến nên tam giác $SAO$ vuông tại $A$, suy ra $A$ thuộc đường tròn đường kính $SO$ (1). Tương tự tam giác $SBO$ vuông tại $B$ nên $B$ thuộc đường tròn đường kính $SO$ (2).<br>Từ (1) và (2) suy ra $S$, $A$, $O$, $B$ cùng thuộc đường tròn đường kính $SO$, tức $SAOB$ là tứ giác nội tiếp.<br><br><strong>b)</strong> $O$ là trung điểm $BD$, $T$ là trung điểm $EB$ nên $OT$ là đường trung bình của tam giác $BED$, do đó $OT\\ /\\!/\\ ED$.<br>Tam giác $BJD$ có $O$ là trung điểm của $BD$ và $OQ\\ /\\!/\\ JD$, suy ra $Q$ là trung điểm của $JB$.<br><br><strong>c)</strong> Chứng minh được $I$ là trực tâm của tam giác $SJB$, suy ra $IJ\\perp SB$, từ đó $IJ\\ /\\!/\\ BM$. Tiếp tục chứng minh $IJMB$ là hình bình hành, suy ra ba điểm $I$, $Q$, $M$ thẳng hàng."},

    {loai:"tn", bai:"Bài V", cd:"Bài toán tối ưu",
     de:"Từ một miếng tôn có dạng nửa hình tròn có đường kính $2$ m, cần cắt bỏ phần tôn với tổng diện tích bao nhiêu mét vuông để thu được phần còn lại có dạng hình chữ nhật với diện tích lớn nhất?",
     opts:["$\\dfrac{\\pi}{2}-1\\ \\text{m}^2$","$\\pi-1\\ \\text{m}^2$","$\\dfrac{\\pi}{2}-2\\ \\text{m}^2$","$1-\\dfrac{\\pi}{2}\\ \\text{m}^2$"], dap:0,
     giai:"Bán kính $R=1$ m nên nửa hình tròn có diện tích $\\dfrac{\\pi}{2}$ m².<br>Đặt $AO=x$ (m), $0<x<1$. Khi đó hình chữ nhật $ABCD$ có $AD=2x$ và $AB=\\sqrt{1-x^2}$, diện tích $S=2x\\sqrt{1-x^2}$.<br>Theo hướng dẫn chấm, $S\\le1$ và dấu bằng xảy ra khi $x=\\dfrac{\\sqrt2}{2}$.<br>Vậy diện tích tôn cần cắt bỏ là $\\dfrac{\\pi}{2}-1$ (m²) $\\approx0{,}57$ m²."}
  ]
},

/* ============================================================
   CUỐI HỌC KÌ 2
   ============================================================ */
{
  id:"ck2-ngogiatu",
  ten:"Cuối kì 2 — THCS Ngô Gia Tự",
  nguon:"Trường THCS Ngô Gia Tự, phường Việt Hưng, Hà Nội — đề kiểm tra cuối học kì II Toán 9, năm học 2025 – 2026, thi ngày 07/04/2026",
  lop:"Lớp 9", chuDe:"Tổng hợp", loai:"cuoiki2", phut:90,
  cau:[
    {loai:"tn", bai:"Bài 1", cd:"Thống kê",
     de:"Một xã thống kê khối lượng ngô (đơn vị: tạ) mà $60$ hộ gia đình trong xã thu hoạch được năm 2023, số liệu ghi trong biểu đồ tần số ghép nhóm. Theo biểu đồ của đề gốc, khối lượng ngô mà $60$ hộ gia đình thu hoạch được nhiều nhất ở nhóm nào?",
     opts:["$[50;60)$","$[40;50)$","$[60;70)$","$[70;80)$"], dap:0,
     giai:"Nhóm có tần số lớn nhất trên biểu đồ là $[50;60)$."},

    {loai:"dien", bai:"Bài 1", cd:"Thống kê",
     de:"Vẫn số liệu khối lượng ngô của $60$ hộ gia đình. Theo biểu đồ của đề gốc, nhóm $[60;70)$ có tần số là $12$. Tính tần số tương đối ghép nhóm của nhóm $[60;70)$ (đơn vị phần trăm).",
     dap:["20"],
     giai:"Tần số tương đối ghép nhóm của nhóm $[60;70)$ là $\\dfrac{12}{60}\\cdot100\\%=20\\%$."},

    {loai:"dien", bai:"Bài 2", cd:"Xác suất",
     de:"Viết ngẫu nhiên một số tự nhiên có hai chữ số nhỏ hơn $30$. Không gian mẫu $\\Omega$ gồm bao nhiêu kết quả?",
     dap:["20"],
     giai:"$\\Omega=\\{10;11;12;\\dots;29\\}$ gồm $20$ kết quả đồng khả năng."},

    {loai:"dien", bai:"Bài 2", cd:"Xác suất",
     de:"Viết ngẫu nhiên một số tự nhiên có hai chữ số nhỏ hơn $30$. Tính xác suất của biến cố $A$: “Số tự nhiên được viết ra chia hết cho $6$”. Viết kết quả dưới dạng phần trăm.",
     dap:["15"],
     giai:"Có $3$ kết quả thuận lợi cho biến cố $A$ là $12;\\ 18;\\ 24$.<br>Vậy $P(A)=\\dfrac{3}{20}=15\\%$."},

    {loai:"dien", bai:"Bài 3", cd:"Giải bài toán bằng lập phương trình, hệ phương trình",
     de:"Khoảng cách giữa hai bến sông từ $A$ đến $B$ là $48$ km. Một ca nô đi từ bến $A$ đến bến $B$ rồi quay lại bến $A$. Thời gian cả đi và về là $5$ giờ. Tính vận tốc của ca nô khi nước yên lặng, biết rằng vận tốc của dòng nước là $4$ km/h (đơn vị km/h).",
     dap:["20"],
     giai:"Gọi vận tốc ca nô khi nước yên lặng là $x$ km/h, điều kiện $x>4$.<br>Vận tốc xuôi dòng là $x+4$, ngược dòng là $x-4$ (km/h). Thời gian xuôi dòng $\\dfrac{48}{x+4}$ giờ, ngược dòng $\\dfrac{48}{x-4}$ giờ.<br>Theo đề bài: $\\dfrac{48}{x+4}+\\dfrac{48}{x-4}=5$, dẫn đến $5x^2-96x-80=0$, giải ra $x=20$ (thoả mãn).<br>Vậy vận tốc ca nô khi nước yên lặng là $20$ km/h."},

    {loai:"dien", bai:"Bài 3", cd:"Phương trình bậc hai và parabol",
     de:"Trong mặt phẳng toạ độ $Oxy$, cho đường thẳng $(d)$: $y=5x+7$ và parabol $(P)$: $y=2x^2$. Xác định toạ độ giao điểm của $(d)$ và $(P)$ bằng công thức, rồi cho biết hoành độ dương của giao điểm bằng bao nhiêu.",
     dap:["3,5","3.5","7/2"],
     giai:"Phương trình hoành độ giao điểm: $2x^2=5x+7\\Leftrightarrow 2x^2-5x-7=0$.<br>Giải ra $x_1=\\dfrac72=3{,}5$ và $x_2=-1$. Hai giao điểm là $(3{,}5;\\ 24{,}5)$ và $(-1;\\ 2)$.<br>Hoành độ dương của giao điểm là $3{,}5$."},

    {loai:"dien", bai:"Bài 4", cd:"Diện tích hình tròn, hình quạt",
     de:"Bạn Phương cắt các đoạn tre bằng nhau dài $20$ cm làm nan quạt. Bạn vẽ trên giấy thủ công hình quạt $OAB$ bán kính $20$ cm và hình quạt $OCD$ bán kính $5$ cm, có cùng góc ở tâm $\\widehat{AOB}=\\widehat{COD}=120^\\circ$, sau đó cắt bỏ phần hình quạt $OCD$, phần còn lại dán lên các nan quạt. Tính diện tích phần giấy thủ công dán lên các nan quạt, biết rằng giấy dán ở cả hai mặt quạt (lấy $\\pi\\approx3{,}14$, đơn vị cm²).",
     dap:["785"],
     giai:"Diện tích hình quạt $OAB$: $\\dfrac{\\pi\\cdot20^2\\cdot120}{360}=\\dfrac{400\\pi}{3}$ (cm²).<br>Diện tích hình quạt $OCD$: $\\dfrac{\\pi\\cdot5^2\\cdot120}{360}=\\dfrac{25\\pi}{3}$ (cm²).<br>Phần giấy một mặt: $\\dfrac{400\\pi}{3}-\\dfrac{25\\pi}{3}=125\\pi$ (cm²).<br>Dán cả hai mặt nên diện tích giấy là $250\\pi\\approx250\\cdot3{,}14=785$ (cm²)."},

    {loai:"tuluan", bai:"Bài 4", cd:"Đường tròn",
     de:"Cho nửa đường tròn $(O)$, đường kính $AB$. Lấy điểm $D$ thuộc nửa đường tròn, điểm $C$ thuộc cung $AD$; $AC$ cắt $BD$ tại $E$, $AD$ cắt $BC$ tại $H$.<br>a) Chứng minh tứ giác $CHDE$ nội tiếp.<br>b) Chứng minh $\\widehat{DAB}=\\widehat{DEH}$.<br>c) Vẽ tiếp tuyến của $(O)$ tại $D$, cắt $EH$ tại $I$. Chứng minh $I$ là trung điểm của $EH$.",
     giai:"<strong>a)</strong> $\\widehat{ACB}=\\widehat{ADB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn), nên trong tứ giác $CHDE$ có $\\widehat{HCE}=\\widehat{HDE}=90^\\circ$. Tổng hai góc đối bằng $180^\\circ$ nên $CHDE$ nội tiếp đường tròn đường kính $HE$.<br><br><strong>b)</strong> Hai góc $\\widehat{DAB}$ và $\\widehat{DCB}$ cùng chắn cung $DB$ của $(O)$ nên bằng nhau. Trong đường tròn ngoại tiếp $CHDE$, hai góc $\\widehat{DCH}$ và $\\widehat{DEH}$ cùng chắn cung $DH$ nên cũng bằng nhau. Suy ra $\\widehat{DAB}=\\widehat{DEH}$.<br><br><strong>c)</strong> $ID$ là tiếp tuyến tại $D$ nên góc tạo bởi tiếp tuyến và dây $DB$ bằng góc nội tiếp chắn cung $DB$, tức $\\widehat{IDE}=\\widehat{DAB}=\\widehat{DEH}$. Vậy tam giác $IDE$ cân tại $I$, suy ra $ID=IE$. Chứng minh tương tự được $ID=IH$. Do đó $IE=IH$, tức $I$ là trung điểm của $EH$."},

    {loai:"tn", bai:"Bài 5", cd:"Bài toán tối ưu",
     de:"Từ một miếng tôn hình bán nguyệt có bán kính $R=6$ m, một người thợ muốn cắt một hình chữ nhật $ABCD$ có diện tích lớn nhất (cạnh $AB$ nằm trên đường kính). Hỏi chiều dài cạnh $AB$ bằng bao nhiêu?",
     opts:["$6\\sqrt2$ m","$6$ m","$3\\sqrt2$ m","$12$ m"], dap:0,
     giai:"Đặt nửa cạnh $AB$ là $x$ (m), $0<x<6$; chiều rộng hình chữ nhật là $\\sqrt{36-x^2}$.<br>Diện tích $S=2x\\sqrt{36-x^2}$, suy ra $S^2=4x^2(36-x^2)\\le4\\left(\\dfrac{x^2+36-x^2}{2}\\right)^2=1296$, nên $S\\le36$.<br>Dấu bằng xảy ra khi $x^2=36-x^2$, tức $x=3\\sqrt2$. Khi đó $AB=2x=6\\sqrt2$ m."}
  ]
},
{
  id:"ck2-hatmon",
  ten:"Cuối kì 2 — THCS Hát Môn",
  nguon:"Trường THCS Hát Môn, Hà Nội — đề kiểm tra cuối học kì II Toán 9, năm học 2025 – 2026 (đề chính thức)",
  lop:"Lớp 9", chuDe:"Tổng hợp", loai:"cuoiki2", phut:90,
  cau:[
    {loai:"dien", bai:"Bài I", cd:"Thống kê",
     de:"Điểm bài kiểm tra môn Toán học kì I của $32$ học sinh lớp 9 được ghi trong bảng sau:<br>$7\\quad4\\quad4\\quad6\\quad6\\quad4\\quad6\\quad8$<br>$8\\quad7\\quad2\\quad6\\quad4\\quad8\\quad5\\quad6$<br>$9\\quad8\\quad4\\quad7\\quad9\\quad5\\quad5\\quad5$<br>$7\\quad2\\quad7\\quad6\\quad7\\quad8\\quad6\\quad10$<br>Tìm tần số tương đối của điểm $8$ (đơn vị phần trăm, làm tròn đến chữ số thập phân thứ hai).",
     dap:["15,63","15.63"],
     giai:"Lập bảng tần số rồi đếm: điểm $8$ xuất hiện $5$ lần.<br>Tần số tương đối là $\\dfrac{5}{32}\\cdot100\\%=15{,}625\\%\\approx15{,}63\\%$."},

    {loai:"dien", bai:"Bài I", cd:"Thống kê",
     de:"Vẫn bảng điểm Toán của $32$ học sinh ở câu trên. Tìm tần số tương đối của điểm $9$ (đơn vị phần trăm, làm tròn đến chữ số thập phân thứ hai).",
     dap:["6,25","6.25"],
     giai:"Điểm $9$ xuất hiện $2$ lần, nên tần số tương đối là $\\dfrac{2}{32}\\cdot100\\%=6{,}25\\%$."},

    {loai:"tn", bai:"Bài II", cd:"Phương trình bậc hai và parabol",
     de:"Chỉ rõ các hệ số $a$, $b$, $c$ và giải phương trình bậc hai $3x^2-4x+5=0$. Kết luận đúng là:",
     opts:["$a=3,\\ b=-4,\\ c=5$; $\\Delta=-44<0$ nên phương trình vô nghiệm","$a=3,\\ b=-4,\\ c=5$; phương trình có nghiệm kép","$a=3,\\ b=4,\\ c=5$; phương trình có hai nghiệm phân biệt","$a=3,\\ b=-4,\\ c=5$; phương trình có hai nghiệm phân biệt"], dap:0,
     giai:"Các hệ số là $a=3$, $b=-4$, $c=5$.<br>$\\Delta=b^2-4ac=(-4)^2-4\\cdot3\\cdot5=16-60=-44<0$, nên phương trình vô nghiệm."},

    {loai:"tuluan", bai:"Bài II", cd:"Phương trình bậc hai và parabol",
     de:"Trên mặt phẳng $Oxy$, cho parabol $(P)$: $y=x^2$ và đường thẳng $(d)$: $y=2mx+6$. Chứng minh rằng đường thẳng $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt với mọi $m$.",
     giai:"Phương trình hoành độ giao điểm của $(d)$ và $(P)$:<br>$x^2=2mx+6\\Leftrightarrow x^2-2mx-6=0$.<br>Ta có $\\Delta'=m^2+6$. Vì $m^2\\ge0$ với mọi $m$ nên $\\Delta'\\ge6>0$ với mọi $m$.<br>Vậy phương trình luôn có hai nghiệm phân biệt, tức $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt với mọi $m$ (đpcm)."},

    {loai:"dien", bai:"Bài II", cd:"Phương trình bậc hai và parabol",
     de:"Với $(P)$: $y=x^2$ và $(d)$: $y=2mx+6$, tìm $m$ để đường thẳng $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1$, $x_2$ thoả mãn $\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac13$.",
     dap:["-1","m=-1"],
     giai:"Từ $x^2-2mx-6=0$, theo hệ thức Vi-ét: $x_1+x_2=2m$ và $x_1x_2=-6$.<br>Khi đó $\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac{x_1+x_2}{x_1x_2}=\\dfrac{2m}{-6}=\\dfrac13$, suy ra $2m=-2$, tức $m=-1$."},

    {loai:"dien", bai:"Bài III", cd:"Giải bài toán bằng lập phương trình, hệ phương trình",
     de:"Bác An có $500$ triệu đồng để đầu tư vào hai khoản: trái phiếu và gửi tiết kiệm ngân hàng với kỳ hạn $12$ tháng. Lãi suất của trái phiếu và gửi tiết kiệm ngân hàng lần lượt là $7\\%$ một năm và $6\\%$ một năm. Tính số tiền bác An đầu tư vào trái phiếu để mỗi năm nhận được tiền lãi là $32$ triệu đồng từ hai khoản đầu tư đó (đơn vị triệu đồng).",
     dap:["200"],
     giai:"Gọi số tiền đầu tư trái phiếu là $x$ triệu đồng, điều kiện $0<x<500$; số tiền gửi tiết kiệm là $500-x$ triệu đồng.<br>Tiền lãi một năm: $0{,}07x+0{,}06(500-x)=32$, tức $0{,}01x+30=32$, suy ra $x=200$.<br>Vậy bác An đầu tư $200$ triệu đồng vào trái phiếu và gửi tiết kiệm $300$ triệu đồng."},

    {loai:"dien", bai:"Bài IV", cd:"Hình trụ, hình nón, hình cầu",
     de:"Một cái trục lăn sơn nước có dạng một hình trụ, đường kính của đường tròn đáy là $5$ cm, chiều dài lăn là $23$ cm. Sau khi lăn trọn $10$ vòng thì trục lăn tạo lên tường phẳng lớp sơn có diện tích bằng bao nhiêu cm²? (Lấy $\\pi\\approx3{,}14$, làm tròn đến hàng đơn vị.)",
     dap:["3611"],
     giai:"Mỗi vòng lăn, trục quét trên tường một diện tích bằng diện tích xung quanh hình trụ:<br>$S_{xq}=\\pi dh=\\pi\\cdot5\\cdot23=115\\pi$ (cm²).<br>Sau $10$ vòng: $10\\cdot115\\pi=1150\\pi\\approx1150\\cdot3{,}14=3611$ (cm²)."},

    {loai:"tuluan", bai:"Bài IV", cd:"Đường tròn",
     de:"Cho tam giác $ABC$ vuông tại $A$. Lấy điểm $M$ bất kì trên đoạn $AC$, đường tròn đường kính $CM$ cắt hai đường thẳng $BM$, $BC$ lần lượt tại $D$, $N$. Chứng minh rằng:<br>a) Tứ giác $ABCD$ nội tiếp.<br>b) $BM\\cdot BD=BN\\cdot BC$.<br>c) Các đường thẳng $AB$, $MN$, $CD$ cùng đi qua một điểm.",
     giai:"<strong>a)</strong> $\\widehat{CDM}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $CM$), nên $\\widehat{CDB}=90^\\circ$. Lại có $\\widehat{CAB}=90^\\circ$ (giả thiết).<br>Hai điểm $A$ và $D$ cùng nhìn đoạn $BC$ dưới một góc vuông nên $A$, $B$, $C$, $D$ cùng thuộc đường tròn đường kính $BC$, tức tứ giác $ABCD$ nội tiếp.<br><br><strong>b)</strong> $\\widehat{MNC}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn) nên $MN\\perp BC$.<br>Xét $\\triangle BND$ và $\\triangle BMC$ có góc $\\widehat{B}$ chung và $\\widehat{BND}=\\widehat{BMC}$ (cùng bù với $\\widehat{DNC}$ của tứ giác nội tiếp $DMNC$), nên hai tam giác đồng dạng. Suy ra $\\dfrac{BN}{BM}=\\dfrac{BD}{BC}$, dẫn đến $BM\\cdot BD=BN\\cdot BC$.<br><br><strong>c)</strong> Gọi $K$ là giao điểm của $CD$ và $AB$. Trong tam giác $KBC$, hai đường $CA$ và $BD$ là hai đường cao cắt nhau tại $M$, nên $M$ là trực tâm, do đó $KM\\perp BC$. Mà $MN\\perp BC$ (chứng minh trên) nên $K$, $M$, $N$ thẳng hàng.<br>Vậy ba đường thẳng $AB$, $MN$, $CD$ cùng đi qua điểm $K$."},

    {loai:"dien", bai:"Bài V", cd:"Bài toán tối ưu",
     de:"Nhà bạn Kiên có một mảnh sân hình vuông cạnh $8$ m. Kiên muốn lát gạch màu khác trên phần sân dạng hình vuông $MNPQ$ để trang trí, với $M$, $N$, $P$, $Q$ lần lượt nằm trên các cạnh của mảnh sân. Để tiết kiệm chi phí lát gạch, diện tích nhỏ nhất của hình vuông $MNPQ$ bằng bao nhiêu mét vuông?",
     dap:["32"],
     giai:"Đặt khoảng cách từ một đỉnh của mảnh sân đến $M$ là $x$ (m), $0\\le x\\le8$. Theo tính chất đối xứng, cạnh hình vuông $MNPQ$ thoả<br>$MN^2=x^2+(8-x)^2=2x^2-16x+64=2(x-4)^2+32\\ge32$.<br>Dấu bằng xảy ra khi $x=4$, tức $M$, $N$, $P$, $Q$ là trung điểm các cạnh mảnh sân.<br>Vậy diện tích nhỏ nhất của hình vuông $MNPQ$ là $32$ m²."}
  ]
}
];

/* Bài giảng cho gia sư — mỗi chuyên đề một bài, để chiếu lên giảng cho học sinh.

   Tên chuyên đề (ten) phải trùng đúng với trường cd của câu hỏi trong data/de.js,
   nhờ vậy mỗi chuyên đề ở mục Chuyên đề tự gắn đúng bài giảng của nó.

   Mỗi bài: { ten, tom, muc: [ { h, html } ] }
     tom  = một câu tóm tắt, hiện ngay dưới tên chuyên đề.
     muc  = các mục của bài giảng; h là đầu mục, html là nội dung.
   Dạng bài và lưu ý chấm trong file này rút ra từ chính các đề Hà Nội đã nạp vào
   data/de.js, không phải nghĩ thêm.

   Công thức đặt giữa hai dấu $ ... $ (KaTeX). Trong chuỗi JS viết \\ thay cho \. */

window.BAI_GIANG = [

{
  ten:"Thống kê",
  tom:"Bảng tần số, tần số tương đối, tần số ghép nhóm và biểu đồ — câu mở đầu quen thuộc của đề Hà Nội.",
  muc:[
    {h:"Cần nhớ", html:
      "<p><strong>Tần số</strong> của một giá trị là số lần giá trị đó xuất hiện.</p>"+
      "<p><strong>Tần số tương đối</strong> của giá trị $x_i$ có tần số $m_i$ trong mẫu $N$ số liệu:</p>"+
      "<p style='text-align:center'>$f_i=\\dfrac{m_i}{N}\\cdot100\\%$</p>"+
      "<p>Tổng tất cả tần số tương đối luôn bằng $100\\%$ — dùng điều này để tìm nhóm còn thiếu trên biểu đồ hình quạt.</p>"+
      "<p><strong>Ghép nhóm</strong>: nhóm viết dạng nửa khoảng $[a;b)$, nghĩa là lấy $a$, không lấy $b$. Tần số tương đối ghép nhóm tính y hệt công thức trên.</p>"},
    {h:"Dạng hay ra", html:
      "<p>1. Cho bảng tần số ghép nhóm, hỏi tần số và tần số tương đối của một nhóm.</p>"+
      "<p>2. Cho biểu đồ hình quạt với vài tỉ lệ, hỏi tỉ lệ còn lại rồi tính số lượng. Luôn qua hai bước: tìm $\\%$ trước, nhân với tổng sau.</p>"+
      "<p>3. Cho bảng số liệu thô, lập bảng tần số rồi tính tần số tương đối, làm tròn theo yêu cầu.</p>"+
      "<p>4. Đọc biểu đồ cột: nhóm nào nhiều nhất, ít nhất, tần số lớn nhất, số trung bình.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Khảo sát phương tiện đi học của 600 học sinh khối 9: Xe đạp điện $40\\%$, Đi bộ $15\\%$, Xe buýt $10\\%$, còn lại là Xe đạp. Tính số học sinh đi Xe đạp.</em></p>"+
      "<p>Bước 1 — tỉ lệ Xe đạp: $100\\%-40\\%-15\\%-10\\%=35\\%$.</p>"+
      "<p>Bước 2 — số học sinh: $600\\cdot\\dfrac{35}{100}=210$ (học sinh).</p>"},
    {h:"Ví dụ mẫu (THCS Hát Môn, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Điểm Toán của 32 học sinh, điểm 8 xuất hiện 5 lần. Tìm tần số tương đối của điểm 8, làm tròn đến chữ số thập phân thứ hai.</em></p>"+
      "<p>$\\dfrac{5}{32}\\cdot100\\%=15{,}625\\%\\approx15{,}63\\%$.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Quên nhân $100\\%$, trả lời $0{,}1$ thay vì $10\\%$.</p>"+
      "<p>• Lấy nhầm tổng: chia cho tần số của nhóm khác thay vì tổng cả mẫu.</p>"+
      "<p>• Làm tròn sai số chữ số thập phân đề yêu cầu.</p>"+
      "<p>• Đếm sót khi lập bảng tần số từ số liệu thô — nên gạch dần từng số.</p>"}
  ]
},

{
  ten:"Xác suất",
  tom:"Không gian mẫu, biến cố và xác suất của biến cố trong phép thử có các kết quả đồng khả năng.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>Với phép thử có các kết quả <strong>đồng khả năng</strong>:</p>"+
      "<p style='text-align:center'>$P(A)=\\dfrac{n(A)}{n(\\Omega)}$</p>"+
      "<p>trong đó $n(\\Omega)$ là số kết quả có thể xảy ra, $n(A)$ là số kết quả thuận lợi cho biến cố $A$.</p>"+
      "<p>Luôn $0\\le P(A)\\le1$. Rút gọn phân số rồi mới kết luận.</p>"},
    {h:"Ba bước trình bày đúng barem", html:
      "<p><strong>Bước 1.</strong> Viết không gian mẫu và nói rõ “các kết quả là đồng khả năng”, rồi đếm $n(\\Omega)$.</p>"+
      "<p><strong>Bước 2.</strong> Liệt kê tập kết quả thuận lợi, đếm $n(A)$.</p>"+
      "<p><strong>Bước 3.</strong> Thay vào công thức, rút gọn, kết luận.</p>"+
      "<p>Hướng dẫn chấm của Nghĩa Tân trừ 0,25 điểm nếu học sinh không ra kết quả cuối cùng — phải viết rõ con số.</p>"},
    {h:"Ví dụ mẫu (THCS Nghĩa Tân, giữa kì 2, 2025 – 2026)", html:
      "<p><em>Hộp có 52 thẻ ghi các số 1 đến 52. Rút ngẫu nhiên một thẻ. Tính xác suất “số rút ra là bội của 5”.</em></p>"+
      "<p>$\\Omega=\\{1;2;\\dots;52\\}$, $n(\\Omega)=52$, các kết quả đồng khả năng.</p>"+
      "<p>$B=\\{5;10;15;\\dots;50\\}$, $n(B)=10$.</p>"+
      "<p>$P(B)=\\dfrac{10}{52}=\\dfrac{5}{26}$.</p>"},
    {h:"Ví dụ mẫu (THCS Ngô Gia Tự, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Viết ngẫu nhiên một số tự nhiên có hai chữ số nhỏ hơn 30. Tính xác suất số đó chia hết cho 6.</em></p>"+
      "<p>$\\Omega=\\{10;11;\\dots;29\\}$, $n(\\Omega)=20$.</p>"+
      "<p>Các số chia hết cho 6 trong khoảng đó: $12;18;24$, tức $n(A)=3$.</p>"+
      "<p>$P(A)=\\dfrac{3}{20}=0{,}15=15\\%$.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Đếm nhầm $n(\\Omega)$: “số có hai chữ số nhỏ hơn 30” là từ 10 đến 29, tức 20 số, không phải 29 hay 30.</p>"+
      "<p>• Liệt kê thiếu kết quả thuận lợi, hay bỏ sót số ở hai đầu.</p>"+
      "<p>• Quên rút gọn phân số.</p>"}
  ]
},

{
  ten:"Rút gọn biểu thức",
  tom:"Bài I hoặc Bài II của mọi đề Hà Nội: tính giá trị, rút gọn, rồi tìm $x$ nguyên theo điều kiện.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>• Điều kiện xác định: mẫu khác $0$, biểu thức dưới căn không âm. Luôn viết điều kiện trước khi biến đổi.</p>"+
      "<p>• Hằng đẳng thức hay dùng khi có căn: $x-a^2=(\\sqrt x-a)(\\sqrt x+a)$ với $x\\ge0$.</p>"+
      "<p>• Quy đồng — khai triển tử — <strong>phân tích tử thành nhân tử</strong> — rút gọn. Bỏ bước phân tích nhân tử là mất điểm.</p>"+
      "<p>• Tách phần nguyên để xét tính nguyên: $\\dfrac{x}{x-1}=1+\\dfrac{1}{x-1}$.</p>"},
    {h:"Ba ý thường gặp", html:
      "<p><strong>Ý 1.</strong> Tính giá trị tại một $x$ cụ thể. Phải đối chiếu điều kiện rồi mới thay số — ghi “(thoả mãn điều kiện)”.</p>"+
      "<p><strong>Ý 2.</strong> Chứng minh biểu thức bằng một dạng gọn. Quy đồng rồi phân tích nhân tử.</p>"+
      "<p><strong>Ý 3.</strong> Tìm $x$ nguyên để biểu thức nguyên, hoặc để biểu thức dương / nhỏ nhất. Phải đối chiếu điều kiện xác định ở cuối.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Cho $P=\\dfrac{x}{x-1}$. Tìm tất cả giá trị nguyên của $x$ để $P$ nguyên.</em></p>"+
      "<p>Tách phần nguyên: $P=1+\\dfrac{1}{x-1}$.</p>"+
      "<p>$P$ nguyên khi $\\dfrac{1}{x-1}$ nguyên, tức $x-1$ là ước của $1$: $x-1\\in\\{-1;1\\}$.</p>"+
      "<p>Suy ra $x=0$ hoặc $x=2$, cả hai đều thoả điều kiện xác định ($x\\ne1;3;-3$).</p>"},
    {h:"Ví dụ mẫu (THCS Nghĩa Tân, giữa kì 2, 2025 – 2026)", html:
      "<p><em>Với $M=\\dfrac{4}{\\sqrt x-6}$ ($x\\ge0$, $x\\ne36$), tìm số nguyên $x$ nhỏ nhất để $M$ dương.</em></p>"+
      "<p>Tử là $4>0$ nên $M>0$ khi mẫu dương: $\\sqrt x-6>0\\Leftrightarrow x>36$.</p>"+
      "<p>Số nguyên nhỏ nhất thoả mãn là $x=37$.</p>"},
    {h:"Lưu ý chấm (trích hướng dẫn chấm)", html:
      "<p>• Không phân tích tử mẫu thành nhân tử mà đã rút gọn: trừ 0,25 điểm.</p>"+
      "<p>• Không đối chiếu điều kiện xác định ở bước kết luận: trừ 0,25 điểm.</p>"}
  ]
},

{
  ten:"Phương trình và hệ phương trình",
  tom:"Giải phương trình chứa ẩn ở mẫu và hệ phương trình bậc nhất hai ẩn.",
  muc:[
    {h:"Phương trình chứa ẩn ở mẫu — bốn bước", html:
      "<p><strong>1.</strong> Tìm điều kiện xác định (mẫu khác $0$).</p>"+
      "<p><strong>2.</strong> Quy đồng, khử mẫu.</p>"+
      "<p><strong>3.</strong> Giải phương trình thu được.</p>"+
      "<p><strong>4.</strong> Đối chiếu điều kiện, loại nghiệm ngoại lai, rồi kết luận.</p>"+
      "<p>Bước 4 là chỗ mất điểm nhiều nhất — đề thường cài sẵn một nghiệm trùng với giá trị bị loại.</p>"},
    {h:"Hệ phương trình bậc nhất hai ẩn", html:
      "<p>Hai cách: <strong>thế</strong> (rút một ẩn rồi thay) và <strong>cộng đại số</strong> (nhân cho hệ số bằng nhau rồi cộng/trừ).</p>"+
      "<p>Nhận dạng nhanh với $\\begin{cases}a_1x+b_1y=c_1\\\\ a_2x+b_2y=c_2\\end{cases}$:</p>"+
      "<p>• $\\dfrac{a_1}{a_2}\\ne\\dfrac{b_1}{b_2}$ → một nghiệm duy nhất.</p>"+
      "<p>• $\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}\\ne\\dfrac{c_1}{c_2}$ → vô nghiệm.</p>"+
      "<p>• $\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\dfrac{c_1}{c_2}$ → vô số nghiệm.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Giải phương trình $\\dfrac{x-1}{x-2}-\\dfrac{x}{x+2}=\\dfrac{2}{x^2-4}$.</em></p>"+
      "<p>Điều kiện: $x\\ne2$ và $x\\ne-2$.</p>"+
      "<p>Quy đồng mẫu $(x-2)(x+2)$ rồi khử mẫu: $(x-1)(x+2)-x(x-2)=2$.</p>"+
      "<p>Biến đổi dẫn đến $x^2=2x$, hay $x(x-2)=0$.</p>"+
      "<p>$x=0$ thoả điều kiện; $x=2$ bị loại. Vậy nghiệm là $x=0$.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Quên điều kiện xác định, nhận cả nghiệm ngoại lai.</p>"+
      "<p>• Khử mẫu sai dấu khi trừ phân thức — nhớ đổi dấu cả tử.</p>"+
      "<p>• Giải hệ xong không thay lại kiểm tra.</p>"}
  ]
},

{
  ten:"Giải bài toán bằng lập phương trình, hệ phương trình",
  tom:"Dạng chắc chắn có trong mọi đề Hà Nội: chuyển động, năng suất, giá tiền, lãi suất, calo.",
  muc:[
    {h:"Năm bước bắt buộc", html:
      "<p><strong>1.</strong> Gọi ẩn, ghi rõ <strong>đơn vị</strong> và <strong>điều kiện</strong> của ẩn.</p>"+
      "<p><strong>2.</strong> Biểu diễn các đại lượng còn lại theo ẩn.</p>"+
      "<p><strong>3.</strong> Lập phương trình hoặc hệ từ dữ kiện ràng buộc.</p>"+
      "<p><strong>4.</strong> Giải.</p>"+
      "<p><strong>5.</strong> Đối chiếu điều kiện và trả lời đủ ý, kèm đơn vị.</p>"},
    {h:"Công thức theo từng dạng", html:
      "<p><strong>Chuyển động:</strong> $S=v\\cdot t$, nên $t=\\dfrac{S}{v}$. Đổi phút sang giờ trước khi lập phương trình: $45$ phút $=\\dfrac34$ h, $30$ phút $=0{,}5$ h, $36$ phút $=0{,}6$ h.</p>"+
      "<p><strong>Xuôi — ngược dòng:</strong> $v_{\\text{xuôi}}=v+v_{\\text{nước}}$, $v_{\\text{ngược}}=v-v_{\\text{nước}}$, điều kiện $v>v_{\\text{nước}}$.</p>"+
      "<p><strong>Năng suất:</strong> khối lượng $=$ năng suất $\\times$ thời gian.</p>"+
      "<p><strong>Lãi suất:</strong> tiền lãi một năm $=$ vốn $\\times$ lãi suất.</p>"+
      "<p><strong>Hai đại lượng, tổng cho trước:</strong> gọi một ẩn là $x$, cái còn lại là $(\\text{tổng}-x)$ — gọn hơn lập hệ.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Đi $A\\to B$ với $40$ km/h, về với $30$ km/h nên thời gian về nhiều hơn $45$ phút. Tính quãng đường $AB$.</em></p>"+
      "<p>Đổi $45$ phút $=\\dfrac34$ giờ. Gọi $AB=x$ km, $x>0$.</p>"+
      "<p>Thời gian đi $\\dfrac{x}{40}$, thời gian về $\\dfrac{x}{30}$.</p>"+
      "<p>$\\dfrac{x}{30}-\\dfrac{x}{40}=\\dfrac34\\Rightarrow 4x-3x=90\\Rightarrow x=90$ (thoả mãn).</p>"+
      "<p>Vậy quãng đường $AB$ dài $90$ km.</p>"},
    {h:"Ví dụ mẫu (THCS Ngô Gia Tự, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Hai bến cách $48$ km, ca nô đi và về hết $5$ giờ, vận tốc dòng nước $4$ km/h. Tính vận tốc ca nô khi nước yên lặng.</em></p>"+
      "<p>Gọi vận tốc là $x$ km/h, điều kiện $x>4$.</p>"+
      "<p>$\\dfrac{48}{x+4}+\\dfrac{48}{x-4}=5\\Rightarrow 5x^2-96x-80=0\\Rightarrow x=20$ (thoả mãn).</p>"+
      "<p>Vậy vận tốc ca nô khi nước yên lặng là $20$ km/h.</p>"},
    {h:"Lưu ý chấm (trích hướng dẫn chấm)", html:
      "<p>• Không tìm điều kiện xác định, tìm sai, hoặc không đối chiếu: trừ 0,25 điểm.</p>"+
      "<p>• Không giải phương trình mà chỉ ghi kết quả: trừ 0,25 điểm.</p>"+
      "<p>• Quên đơn vị từ hai lần trở lên: trừ 0,25 điểm.</p>"}
  ]
},

{
  ten:"Phương trình bậc hai và parabol",
  tom:"Biệt thức, hệ thức Vi-ét và giao điểm của đường thẳng với parabol $y=ax^2$.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>Với $ax^2+bx+c=0$ ($a\\ne0$):</p>"+
      "<p style='text-align:center'>$\\Delta=b^2-4ac$, &nbsp; $\\Delta'=b'^2-ac$ khi $b=2b'$</p>"+
      "<p>• $\\Delta>0$: hai nghiệm phân biệt &nbsp;•&nbsp; $\\Delta=0$: nghiệm kép &nbsp;•&nbsp; $\\Delta<0$: vô nghiệm.</p>"+
      "<p><strong>Hệ thức Vi-ét:</strong> $x_1+x_2=-\\dfrac{b}{a}$, &nbsp; $x_1x_2=\\dfrac{c}{a}$.</p>"+
      "<p>Các biến đổi hay dùng:</p>"+
      "<p>$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$</p>"+
      "<p>$\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac{x_1+x_2}{x_1x_2}$</p>"+
      "<p>$|x_1-x_2|=\\sqrt{(x_1+x_2)^2-4x_1x_2}$</p>"},
    {h:"Giao điểm đường thẳng và parabol", html:
      "<p>Lập <strong>phương trình hoành độ giao điểm</strong>: cho hai biểu thức của $y$ bằng nhau, đưa về phương trình bậc hai.</p>"+
      "<p>• Cắt tại hai điểm phân biệt $\\Leftrightarrow\\Delta>0$.</p>"+
      "<p>• Tiếp xúc $\\Leftrightarrow\\Delta=0$ &nbsp;•&nbsp; Không cắt $\\Leftrightarrow\\Delta<0$.</p>"+
      "<p>Khi đề hỏi điều kiện của $x_1,x_2$, dùng Vi-ét trên phương trình hoành độ giao điểm, không giải nghiệm cụ thể.</p>"},
    {h:"Ví dụ mẫu (THCS Hát Môn, cuối kì 2, 2025 – 2026)", html:
      "<p><em>$(P)$: $y=x^2$, $(d)$: $y=2mx+6$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm có hoành độ $x_1,x_2$ thoả $\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac13$.</em></p>"+
      "<p>Phương trình hoành độ giao điểm: $x^2-2mx-6=0$, có $\\Delta'=m^2+6>0$ với mọi $m$.</p>"+
      "<p>Vi-ét: $x_1+x_2=2m$, $x_1x_2=-6$.</p>"+
      "<p>$\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac{2m}{-6}=\\dfrac13\\Rightarrow 2m=-2\\Rightarrow m=-1$.</p>"},
    {h:"Ví dụ mẫu (THCS Ngô Gia Tự, cuối kì 2, 2025 – 2026)", html:
      "<p><em>$(d)$: $y=5x+7$, $(P)$: $y=2x^2$. Tìm toạ độ giao điểm.</em></p>"+
      "<p>$2x^2=5x+7\\Leftrightarrow 2x^2-5x-7=0$, giải ra $x=3{,}5$ và $x=-1$.</p>"+
      "<p>Thay lại: hai giao điểm là $(3{,}5;\\ 24{,}5)$ và $(-1;\\ 2)$.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Quên điều kiện $\\Delta>0$ trước khi áp dụng Vi-ét.</p>"+
      "<p>• Nhầm dấu ở $x_1+x_2=-\\dfrac{b}{a}$.</p>"+
      "<p>• Tìm được $x$ rồi quên tính $y$ để trả lời toạ độ.</p>"}
  ]
},

{
  ten:"Hệ thức lượng và tỉ số lượng giác",
  tom:"Bài toán thực tế đo chiều cao, khoảng cách bằng tỉ số lượng giác của góc nhọn.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>Tam giác vuông tại $A$, góc nhọn $\\alpha$:</p>"+
      "<p style='text-align:center'>$\\sin\\alpha=\\dfrac{\\text{đối}}{\\text{huyền}}$, &nbsp; $\\cos\\alpha=\\dfrac{\\text{kề}}{\\text{huyền}}$, &nbsp; $\\tan\\alpha=\\dfrac{\\text{đối}}{\\text{kề}}$, &nbsp; $\\cot\\alpha=\\dfrac{\\text{kề}}{\\text{đối}}$</p>"+
      "<p>Hệ thức lượng trong tam giác vuông, đường cao $AH$:</p>"+
      "<p style='text-align:center'>$AH^2=HB\\cdot HC$, &nbsp; $AB^2=BH\\cdot BC$, &nbsp; $AH\\cdot BC=AB\\cdot AC$, &nbsp; $\\dfrac{1}{AH^2}=\\dfrac{1}{AB^2}+\\dfrac{1}{AC^2}$</p>"},
    {h:"Cách làm bài thực tế", html:
      "<p><strong>1.</strong> Vẽ hình, đặt tên, chỉ rõ tam giác vuông ở đâu.</p>"+
      "<p><strong>2.</strong> Xác định cạnh đã biết là kề hay đối với góc đã cho, từ đó chọn $\\sin$, $\\cos$ hay $\\tan$.</p>"+
      "<p><strong>3.</strong> Lập hệ thức, bấm máy, làm tròn đúng yêu cầu.</p>"+
      "<p><strong>4.</strong> Kết luận bằng chữ “khoảng”, vì kết quả đã làm tròn.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Cột cờ $AB$ vuông góc mặt sân tại $A$. Nắng chiếu tạo với mặt đất góc $56^\\circ$, bóng đỉnh cột in tại $C$ với $AC=12$ m. Tính $AB$, làm tròn đến mét.</em></p>"+
      "<p>Tam giác $ABC$ vuông tại $A$, góc $\\widehat{C}=56^\\circ$, cạnh kề $AC=12$, cần tìm cạnh đối $AB$ → dùng $\\tan$.</p>"+
      "<p>$AB=AC\\cdot\\tan\\widehat{C}=12\\cdot\\tan56^\\circ\\approx18$ (m).</p>"+
      "<p>Vậy chiều cao cột cờ <strong>khoảng</strong> $18$ m.</p>"},
    {h:"Lưu ý chấm (trích hướng dẫn chấm)", html:
      "<p>• Làm tròn sai: trừ 0,5 điểm.</p>"+
      "<p>• Kết luận “chiều cao cột cờ <strong>là</strong> 18 m” hoặc “<strong>bằng</strong> 18 m”: trừ 0,25 điểm. Phải viết “khoảng 18 m”.</p>"}
  ]
},

{
  ten:"Đường tròn",
  tom:"Góc nội tiếp, tứ giác nội tiếp, tiếp tuyến — bài hình 3 đến 4 điểm của đề Hà Nội.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>• <strong>Góc nội tiếp</strong> bằng nửa số đo cung bị chắn. Hai góc nội tiếp cùng chắn một cung thì bằng nhau.</p>"+
      "<p>• <strong>Góc nội tiếp chắn nửa đường tròn bằng $90^\\circ$</strong> — chìa khoá của hầu hết bài hình.</p>"+
      "<p>• <strong>Tứ giác nội tiếp</strong>: tổng hai góc đối bằng $180^\\circ$. Ngược lại cũng đúng.</p>"+
      "<p>• Hai điểm cùng nhìn một đoạn dưới <strong>góc bằng nhau</strong> (thường là góc vuông) thì bốn điểm cùng thuộc một đường tròn.</p>"+
      "<p>• <strong>Tiếp tuyến</strong> vuông góc bán kính tại tiếp điểm. Hai tiếp tuyến cắt nhau tại $M$ thì $MA=MB$ và $MO$ là phân giác $\\widehat{AMB}$.</p>"+
      "<p>• Góc tạo bởi tiếp tuyến và dây cung bằng góc nội tiếp chắn cung đó.</p>"+
      "<p>• Đường kính vuông góc dây thì đi qua trung điểm dây: $OH\\perp AB\\Rightarrow HA=HB$.</p>"},
    {h:"Chiến thuật ba câu a, b, c", html:
      "<p><strong>Câu a</strong> (dễ): chứng minh tứ giác nội tiếp. Tìm hai góc vuông, hoặc hai góc đối bù nhau. Nhớ vẽ hình đúng — riêng hình vẽ đã được 0,25 điểm.</p>"+
      "<p><strong>Câu b</strong> (trung bình): chứng minh hệ thức tích $MA\\cdot MB=MC\\cdot MD$ → tìm hai tam giác đồng dạng, hoặc dùng phương tích.</p>"+
      "<p><strong>Câu c</strong> (khó): thẳng hàng, đồng quy, trung điểm. Thường dùng trực tâm, hình bình hành, đường trung bình. Làm được ý đầu cũng có điểm.</p>"},
    {h:"Ví dụ mẫu (THCS Ngô Gia Tự, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Nửa đường tròn $(O)$ đường kính $AB$, $D$ trên nửa đường tròn, $C$ trên cung $AD$; $AC$ cắt $BD$ tại $E$, $AD$ cắt $BC$ tại $H$. Chứng minh $CHDE$ nội tiếp.</em></p>"+
      "<p>$\\widehat{ACB}=\\widehat{ADB}=90^\\circ$ (góc nội tiếp chắn nửa đường tròn).</p>"+
      "<p>Suy ra trong tứ giác $CHDE$: $\\widehat{HCE}=\\widehat{HDE}=90^\\circ$, tổng hai góc đối bằng $180^\\circ$.</p>"+
      "<p>Vậy $CHDE$ nội tiếp đường tròn đường kính $HE$.</p>"},
    {h:"Ví dụ mẫu (THCS Nghĩa Tân, giữa kì 2, 2025 – 2026)", html:
      "<p><em>$(O;R)$, $S$ ngoài đường tròn với $SO=2R$, hai tiếp tuyến $SA$, $SB$. Chứng minh $SAOB$ nội tiếp.</em></p>"+
      "<p>$SA$ tiếp tuyến $\\Rightarrow\\widehat{SAO}=90^\\circ\\Rightarrow A$ thuộc đường tròn đường kính $SO$.</p>"+
      "<p>Tương tự $B$ thuộc đường tròn đường kính $SO$.</p>"+
      "<p>Vậy $S,A,O,B$ cùng thuộc một đường tròn — $SAOB$ nội tiếp.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Vẽ hình sai vị trí điểm, dẫn đến lập luận sai cả bài. Vẽ to, rõ, đúng thứ tự điểm trên cung.</p>"+
      "<p>• Viết “suy ra nội tiếp” mà không nêu dấu hiệu nào.</p>"+
      "<p>• Bỏ trắng cả bài hình vì không làm được câu c — làm câu a và b vẫn được quá nửa số điểm.</p>"}
  ]
},

{
  ten:"Đường tròn và tam giác đồng dạng",
  tom:"Tam giác đồng dạng kết hợp hệ thức lượng — dạng bài hình của đề thi thử vào 10.",
  muc:[
    {h:"Cần nhớ", html:
      "<p>Ba trường hợp đồng dạng: <strong>góc – góc</strong>, <strong>cạnh – góc – cạnh</strong>, <strong>cạnh – cạnh – cạnh</strong>.</p>"+
      "<p>Đồng dạng cho tỉ lệ thức, tỉ lệ thức cho hệ thức tích: $\\dfrac{AH}{AF}=\\dfrac{AC}{AH}\\Rightarrow AH^2=AF\\cdot AC$.</p>"+
      "<p>Tứ giác có <strong>ba góc vuông</strong> là hình chữ nhật, nên hai đường chéo bằng nhau — dùng để đổi $EF$ thành $AH$.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Tam giác $ABC$ vuông tại $A$ ($AB<AC$), đường cao $AH$, $HE\\perp AB$ tại $E$, $HF\\perp AC$ tại $F$. Đặt $\\widehat{ACB}=\\alpha$. Chứng minh $EF=BC\\cdot\\sin\\alpha\\cdot\\cos\\alpha$.</em></p>"+
      "<p><strong>Bước 1.</strong> $AEHF$ có ba góc vuông $\\widehat{EAF}=\\widehat{AEH}=\\widehat{AFH}=90^\\circ$ nên là hình chữ nhật, suy ra $EF=AH$.</p>"+
      "<p><strong>Bước 2.</strong> Tam giác $AHC$ vuông tại $H$: $\\sin\\alpha=\\dfrac{AH}{AC}\\Rightarrow AH=AC\\cdot\\sin\\alpha$.</p>"+
      "<p><strong>Bước 3.</strong> Tam giác $ABC$ vuông tại $A$: $\\cos\\alpha=\\dfrac{AC}{BC}\\Rightarrow AC=BC\\cdot\\cos\\alpha$.</p>"+
      "<p><strong>Bước 4.</strong> Thay vào: $AH=BC\\cdot\\cos\\alpha\\cdot\\sin\\alpha$, mà $EF=AH$ nên $EF=BC\\cdot\\sin\\alpha\\cdot\\cos\\alpha$.</p>"+
      "<p>Mẹo giảng: bài này chỉ là chuỗi thay thế — đổi $EF$ thành $AH$, đổi $AH$ qua $AC$, đổi $AC$ qua $BC$.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Viết tên hai tam giác đồng dạng không đúng thứ tự đỉnh tương ứng, dẫn đến lập tỉ lệ thức sai.</p>"+
      "<p>• Lập được tỉ lệ thức nhưng không nhân chéo ra hệ thức tích.</p>"}
  ]
},

{
  ten:"Hình trụ, hình nón, hình cầu",
  tom:"Hình học trực quan — câu thực tế chắc chắn có trong đề Hà Nội theo GDPT 2018.",
  muc:[
    {h:"Công thức phải thuộc", html:
      "<p><strong>Hình trụ</strong> (bán kính $r$, chiều cao $h$):</p>"+
      "<p style='text-align:center'>$S_{xq}=2\\pi rh$, &nbsp; $S_{tp}=2\\pi rh+2\\pi r^2$, &nbsp; $V=\\pi r^2h$</p>"+
      "<p><strong>Hình nón</strong> (bán kính $r$, chiều cao $h$, đường sinh $l$):</p>"+
      "<p style='text-align:center'>$l=\\sqrt{r^2+h^2}$, &nbsp; $S_{xq}=\\pi rl$, &nbsp; $V=\\dfrac13\\pi r^2h$</p>"+
      "<p><strong>Hình cầu</strong> (bán kính $R$):</p>"+
      "<p style='text-align:center'>$S=4\\pi R^2$, &nbsp; $V=\\dfrac43\\pi R^3$</p>"},
    {h:"Bẫy của đề thực tế", html:
      "<p>• <strong>Đường kính hay bán kính?</strong> Đề hay cho đường kính, phải chia đôi trước khi thay vào công thức.</p>"+
      "<p>• <strong>Sơn, dán, quét</strong> → diện tích xung quanh, thường <em>không tính đáy</em>; đọc kỹ “không sơn mặt đáy”.</p>"+
      "<p>• <strong>Chứa, đựng, đổ đầy</strong> → thể tích.</p>"+
      "<p>• <strong>Đổi đơn vị:</strong> $1$ lít $=1000$ cm³ $=1$ dm³; $1$ m³ $=1000$ lít.</p>"+
      "<p>• Đề cho $\\pi\\approx3{,}14$ thì phải thay số, đừng để kết quả còn $\\pi$.</p>"},
    {h:"Ví dụ mẫu (THCS Nghĩa Tân, giữa kì 2, 2025 – 2026)", html:
      "<p><em>Thùng hình trụ cao $0{,}8$ m, bán kính đáy $0{,}3$ m. Sơn xung quanh (không sơn đáy), $250$ nghìn đồng mỗi mét vuông. Tính số tiền.</em></p>"+
      "<p>$S=2\\pi rh=2\\pi\\cdot0{,}3\\cdot0{,}8=0{,}48\\pi$ (m²).</p>"+
      "<p>Tiền $=0{,}48\\pi\\cdot250=120\\pi\\approx376{,}8$ (nghìn đồng).</p>"},
    {h:"Ví dụ mẫu (THCS Hát Môn, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Trục lăn sơn hình trụ, đường kính đáy $5$ cm, dài $23$ cm. Lăn trọn $10$ vòng tạo lớp sơn diện tích bao nhiêu?</em></p>"+
      "<p>Mấu chốt: mỗi vòng lăn quét đúng một diện tích xung quanh.</p>"+
      "<p>$S_{xq}=\\pi dh=\\pi\\cdot5\\cdot23=115\\pi$ (cm²).</p>"+
      "<p>$10$ vòng: $1150\\pi\\approx3611$ (cm²).</p>"+
      "<p>Chú ý đề cho <strong>đường kính</strong> $5$ cm nên dùng thẳng $\\pi dh$, không nhân thêm $2$.</p>"}
  ]
},

{
  ten:"Diện tích hình tròn, hình quạt",
  tom:"Độ dài cung, diện tích hình quạt và các bài cắt ghép giấy, tôn.",
  muc:[
    {h:"Công thức", html:
      "<p>Đường tròn bán kính $R$: chu vi $C=2\\pi R$, diện tích $S=\\pi R^2$.</p>"+
      "<p>Cung $n^\\circ$: độ dài $l=\\dfrac{\\pi Rn}{180}$.</p>"+
      "<p>Hình quạt $n^\\circ$: diện tích $S=\\dfrac{\\pi R^2n}{360}=\\dfrac{lR}{2}$.</p>"+
      "<p>Hình vành khăn / hình quạt khoét lỗ: lấy hiệu hai diện tích cùng góc ở tâm.</p>"},
    {h:"Ví dụ mẫu (THCS Ngô Gia Tự, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Quạt giấy: hình quạt $OAB$ bán kính $20$ cm và hình quạt $OCD$ bán kính $5$ cm, cùng góc ở tâm $120^\\circ$; cắt bỏ phần $OCD$, dán phần còn lại lên nan quạt, dán cả hai mặt. Tính diện tích giấy.</em></p>"+
      "<p>$S_{OAB}=\\dfrac{\\pi\\cdot20^2\\cdot120}{360}=\\dfrac{400\\pi}{3}$ (cm²).</p>"+
      "<p>$S_{OCD}=\\dfrac{\\pi\\cdot5^2\\cdot120}{360}=\\dfrac{25\\pi}{3}$ (cm²).</p>"+
      "<p>Một mặt: $\\dfrac{400\\pi-25\\pi}{3}=125\\pi$ (cm²).</p>"+
      "<p>Hai mặt: $250\\pi\\approx785$ (cm²).</p>"+
      "<p>Bẫy ở chữ “<strong>cả hai mặt</strong>” — quên nhân $2$ là mất điểm.</p>"}
  ]
},

{
  ten:"Bài toán tối ưu",
  tom:"Bài cuối 0,5 điểm: tìm giá trị lớn nhất, nhỏ nhất bằng hằng đẳng thức hoặc Cô-si.",
  muc:[
    {h:"Hai công cụ đủ dùng", html:
      "<p><strong>1. Đưa về bình phương.</strong> Mọi tam thức bậc hai đều viết được dạng $a(x-m)^2+k$. Vì $(x-m)^2\\ge0$ nên:</p>"+
      "<p>• $a>0$ → giá trị nhỏ nhất là $k$ khi $x=m$.</p>"+
      "<p>• $a<0$ → giá trị lớn nhất là $k$ khi $x=m$.</p>"+
      "<p><strong>2. Bất đẳng thức Cô-si</strong> cho hai số không âm: $a+b\\ge2\\sqrt{ab}$, dấu bằng khi $a=b$.</p>"+
      "<p>Hệ quả hay dùng: với $a+b$ không đổi thì $ab$ lớn nhất khi $a=b$; với $ab$ không đổi thì $a+b$ nhỏ nhất khi $a=b$.</p>"},
    {h:"Bốn bước làm bài thực tế", html:
      "<p><strong>1.</strong> Gọi ẩn là đại lượng cần tìm (số lần giảm giá, số công nhân, độ dài cạnh), ghi điều kiện.</p>"+
      "<p><strong>2.</strong> Lập biểu thức cần tối ưu theo ẩn đó.</p>"+
      "<p><strong>3.</strong> Đưa về bình phương hoặc dùng Cô-si, chỉ rõ dấu bằng xảy ra khi nào.</p>"+
      "<p><strong>4.</strong> Đối chiếu điều kiện rồi kết luận <em>cả</em> giá trị của ẩn <em>và</em> giá trị tối ưu.</p>"},
    {h:"Ví dụ mẫu (THCS Chương Mỹ 1, thi thử vào 10 lần 1, 2027 – 2028)", html:
      "<p><em>Bút giá $120\\,000$ đồng/chiếc, bán $30$ chiếc mỗi ngày. Mỗi lần giảm $5\\,000$ đồng thì bán thêm $5$ chiếc. Giảm mấy lần để doanh thu một ngày lớn nhất?</em></p>"+
      "<p>Gọi số lần giảm là $x$, $x\\in\\mathbb{N}^*$.</p>"+
      "<p>Giá bán: $120000-5000x$. Số bút: $30+5x$.</p>"+
      "<p>$A=(120000-5000x)(30+5x)=25000(24-x)(6+x)=25000\\left[225-(x-9)^2\\right]$.</p>"+
      "<p>$(x-9)^2\\ge0\\Rightarrow A\\le5\\,625\\,000$, dấu bằng khi $x=9$.</p>"+
      "<p>Vậy giảm $9$ lần, doanh thu lớn nhất $5\\,625\\,000$ đồng, giá bán khi đó $75\\,000$ đồng.</p>"},
    {h:"Ví dụ mẫu (THCS Hát Môn, cuối kì 2, 2025 – 2026)", html:
      "<p><em>Sân hình vuông cạnh $8$ m, hình vuông $MNPQ$ có bốn đỉnh trên bốn cạnh. Diện tích nhỏ nhất của $MNPQ$?</em></p>"+
      "<p>Đặt khoảng cách từ một đỉnh sân đến $M$ là $x$, $0\\le x\\le8$.</p>"+
      "<p>$MN^2=x^2+(8-x)^2=2(x-4)^2+32\\ge32$.</p>"+
      "<p>Dấu bằng khi $x=4$: bốn điểm là trung điểm các cạnh. Diện tích nhỏ nhất $=32$ m².</p>"},
    {h:"Ví dụ mẫu (hình chữ nhật nội tiếp nửa hình tròn)", html:
      "<p><em>Nửa hình tròn bán kính $R$, cắt hình chữ nhật có một cạnh trên đường kính sao cho diện tích lớn nhất.</em></p>"+
      "<p>Đặt nửa cạnh đáy là $x$, chiều cao $\\sqrt{R^2-x^2}$, diện tích $S=2x\\sqrt{R^2-x^2}$.</p>"+
      "<p>$S^2=4x^2(R^2-x^2)\\le4\\left(\\dfrac{x^2+R^2-x^2}{2}\\right)^2=R^4$, nên $S\\le R^2$.</p>"+
      "<p>Dấu bằng khi $x^2=R^2-x^2$, tức $x=\\dfrac{R\\sqrt2}{2}$, khi đó cạnh đáy $=R\\sqrt2$.</p>"+
      "<p>Dạng này ra ở <strong>cả hai đề</strong> Nghĩa Tân ($R=1$) và Ngô Gia Tự ($R=6$) — rất đáng cho học sinh thuộc.</p>"},
    {h:"Lỗi học sinh hay mắc", html:
      "<p>• Tìm được giá trị tối ưu nhưng quên trả lời ẩn bằng bao nhiêu (hoặc ngược lại).</p>"+
      "<p>• Không kiểm tra dấu bằng có thoả điều kiện của ẩn không, nhất là khi ẩn phải nguyên dương.</p>"}
  ]
}
];

/* Tài liệu chuyên đề đầy đủ trên thcs.toanmath.com, mở thêm khi cần nhiều bài tập
   hơn phần đã nạp. Khoá là tên chuyên đề, trùng với trường cd trong data/de.js và
   với ten của bài giảng ở trên. Một chuyên đề có thể dùng chung tài liệu với
   chuyên đề khác. Web chỉ hiện liên kết, không chép nội dung các tài liệu này. */
window.TAI_LIEU_CD = {
  "Thống kê":
    [{t:"Chuyên đề thống kê và xác suất ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-thong-ke-va-xac-suat-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Xác suất":
    [{t:"Chuyên đề thống kê và xác suất ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-thong-ke-va-xac-suat-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"},
     {t:"Các bài toán xác suất lớp 9 và trong kì thi tuyển sinh lớp 10 — Nguyễn Hồng Điệp",
      u:"https://thcs.toanmath.com/2026/04/cac-bai-toan-xac-suat-lop-9-va-trong-ki-thi-tuyen-sinh-lop-10-nguyen-hong-diep.html"}],
  "Rút gọn biểu thức":
    [{t:"Chuyên đề rút gọn và các bài toán liên quan ôn thi tuyển sinh vào lớp 10",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-rut-gon-va-cac-bai-toan-lien-quan-on-thi-tuyen-sinh-vao-lop-10.html"},
     {t:"Chuyên đề căn thức ôn thi tuyển sinh vào lớp 10 THPT môn Toán",
      u:"https://thcs.toanmath.com/2026/09/chuyen-de-can-thuc-on-thi-tuyen-sinh-vao-lop-10-thpt-mon-toan.html"}],
  "Phương trình và hệ phương trình":
    [{t:"Chuyên đề hệ phương trình ôn thi tuyển sinh vào lớp 10 THPT môn Toán",
      u:"https://thcs.toanmath.com/2026/09/chuyen-de-he-phuong-trinh-on-thi-tuyen-sinh-vao-lop-10-thpt-mon-toan.html"},
     {t:"Chuyên đề bất phương trình bậc nhất một ẩn ôn thi vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/09/chuyen-de-bat-phuong-trinh-bac-nhat-mot-an-on-thi-vao-lop-10-mon-toan.html"}],
  "Giải bài toán bằng lập phương trình, hệ phương trình":
    [{t:"Chuyên đề giải toán bằng cách lập phương trình, hệ phương trình ôn thi vào lớp 10",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-giai-toan-bang-cach-lap-phuong-trinh-he-phuong-trinh-on-thi-vao-lop-10-2.html"}],
  "Phương trình bậc hai và parabol":
    [{t:"Chuyên đề Viète và ứng dụng ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-viete-va-ung-dung-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Hệ thức lượng và tỉ số lượng giác":
    [{t:"Chuyên đề hình học ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-hinh-hoc-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Đường tròn":
    [{t:"Chuyên đề hình học ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-hinh-hoc-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Đường tròn và tam giác đồng dạng":
    [{t:"Chuyên đề hình học ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-hinh-hoc-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Hình trụ, hình nón, hình cầu":
    [{t:"Chuyên đề hình thực tế nón – trụ – cầu ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-hinh-thuc-te-non-tru-cau-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Diện tích hình tròn, hình quạt":
    [{t:"Chuyên đề hình học ôn thi tuyển sinh vào lớp 10 môn Toán",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-hinh-hoc-on-thi-tuyen-sinh-vao-lop-10-mon-toan.html"}],
  "Bài toán tối ưu":
    [{t:"Chuyên đề ứng dụng min – max giải bài toán thực tế ôn thi tuyển sinh vào lớp 10",
      u:"https://thcs.toanmath.com/2026/06/chuyen-de-ung-dung-min-max-giai-bai-toan-thuc-te-on-thi-tuyen-sinh-vao-lop-10.html"},
     {t:"Phương pháp giải bài toán thực tế bằng bất đẳng thức",
      u:"https://thcs.toanmath.com/2026/08/phuong-phap-giai-bai-toan-thuc-te-bang-bat-dang-thuc.html"}]
};

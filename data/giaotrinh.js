/* Giáo trình trình chiếu — bám sách giáo khoa Toán 9, Kết nối tri thức với cuộc sống,
   TẬP 2 (học kì 2). Tên chương và tên bài lấy đúng theo mục lục sách.

   Dùng để gia sư chiếu lên và giảng: mỗi bài là một chuỗi slide, bấm mũi tên hoặc
   cách để sang slide kế. Nội dung là tóm tắt lý thuyết và ví dụ mẫu do gia sư soạn
   theo chuẩn kiến thức của sách, KHÔNG chép nguyên văn sách giáo khoa.

   Cấu trúc:
     { ch, ten, mau, bai:[ { so, ten, muctieu, slide:[...] } ] }
       ch  = số chương bằng chữ La Mã, ten = tên chương theo mục lục sách.
       mau = tông màu của chương: dai | hinh | so | khac | brand.
     Slide: { t, loai, html }
       t    = tiêu đề slide.
       loai = "yn" (ý niệm mở đầu) | "lt" (lý thuyết) | "vd" (ví dụ mẫu)
              | "lt-tap" (luyện tập tại lớp) | "nho" (khung ghi nhớ)
              | "loi" (lỗi hay mắc).
   Công thức đặt giữa hai dấu $ ... $ (KaTeX). Trong chuỗi JS viết \\ thay cho \. */

window.GIAO_TRINH = [

/* ===================== CHƯƠNG VI ===================== */
{
ch:"VI", mau:"dai",
ten:"Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn",
bai:[

{
so:18, ten:"Hàm số y = ax² (a ≠ 0)",
muctieu:"Nhận ra hàm số $y=ax^2$, lập được bảng giá trị, vẽ và đọc được đồ thị parabol.",
slide:[
 {t:"Bắt đầu từ một câu hỏi", loai:"yn", html:
  "<p>Thả một vật rơi tự do. Quãng đường rơi được sau $t$ giây là</p>"+
  "<p class='ct'>$S=5t^2$</p>"+
  "<p>Sau $1$ giây rơi $5$ m. Sau $2$ giây rơi bao nhiêu? Nhiều gấp đôi chứ?</p>"+
  "<p class='nhan-manh'>Không — rơi $20$ m, gấp bốn. Vì $t$ nằm trong bình phương.</p>"+
  "<p>Đó là điểm khác hẳn hàm số bậc nhất đã học. Hôm nay ta tìm hiểu loại hàm số này.</p>"},

 {t:"Định nghĩa", loai:"lt", html:
  "<p>Hàm số bậc hai khuyết dạng đơn giản nhất:</p>"+
  "<p class='ct'>$y=ax^2\\quad(a\\ne0)$</p>"+
  "<p>$a$ là hệ số, là một số cho trước khác $0$. Điều kiện $a\\ne0$ bắt buộc: nếu $a=0$ thì $y=0$, không còn là hàm bậc hai nữa.</p>"+
  "<p>Tập xác định: mọi số thực $x$.</p>"},

 {t:"Lập bảng giá trị", loai:"vd", html:
  "<p>Với $y=2x^2$, thay lần lượt các giá trị của $x$:</p>"+
  "<table class='bang'><tr><th>$x$</th><td>$-2$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$2$</td></tr>"+
  "<tr><th>$y=2x^2$</th><td>$8$</td><td>$2$</td><td>$0$</td><td>$2$</td><td>$8$</td></tr></table>"+
  "<p>Nhận xét ngay hai điều:</p>"+
  "<p>• Hai giá trị $x$ đối nhau cho cùng một giá trị $y$.</p>"+
  "<p>• Mọi giá trị $y$ đều không âm.</p>"},

 {t:"Đồ thị là một parabol", loai:"lt", html:
  "<p>Nối các điểm lại, ta được đường cong gọi là <strong>parabol</strong>.</p>"+
  "<p>Mọi parabol $y=ax^2$ đều có:</p>"+
  "<p>• <strong>Đỉnh</strong> tại gốc toạ độ $O(0;0)$.</p>"+
  "<p>• <strong>Trục đối xứng</strong> là trục $Oy$.</p>"+
  "<p>Hai điểm có hoành độ đối nhau thì đối xứng nhau qua $Oy$ — nên vẽ nửa bên phải rồi lấy đối xứng là xong nửa bên trái.</p>"},

 {t:"Dấu của a quyết định hình dáng", loai:"nho", html:
  "<div class='doi'>"+
  "<div><p class='dau'>$a>0$</p>"+
  "<p>Parabol quay bề lõm <strong>lên trên</strong>.</p>"+
  "<p>$O$ là điểm <strong>thấp nhất</strong>, $y\\ge0$ với mọi $x$.</p>"+
  "<p>Nghịch biến khi $x<0$, đồng biến khi $x>0$.</p></div>"+
  "<div><p class='dau'>$a<0$</p>"+
  "<p>Parabol quay bề lõm <strong>xuống dưới</strong>.</p>"+
  "<p>$O$ là điểm <strong>cao nhất</strong>, $y\\le0$ với mọi $x$.</p>"+
  "<p>Đồng biến khi $x<0$, nghịch biến khi $x>0$.</p></div>"+
  "</div>"+
  "<p class='nhan-manh'>Mẹo nhớ: $a$ dương thì cười, $a$ âm thì mếu.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Cho hàm số $y=-\\dfrac{1}{2}x^2$. Điểm $A(-4;-8)$ có thuộc đồ thị không?</em></p>"+
  "<p>Thay $x=-4$ vào hàm số:</p>"+
  "<p class='ct'>$y=-\\dfrac12\\cdot(-4)^2=-\\dfrac12\\cdot16=-8$</p>"+
  "<p>Giá trị tìm được bằng đúng tung độ của $A$, nên $A$ thuộc đồ thị.</p>"+
  "<p class='nhan-manh'>Cách làm chung: thay hoành độ vào, so kết quả với tung độ.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Cho $y=3x^2$. Tính $y$ khi $x=-2$; $x=\\dfrac13$.</p>"+
  "<p>2. Parabol $y=ax^2$ đi qua điểm $M(2;-12)$. Tìm $a$ rồi cho biết parabol quay lên hay quay xuống.</p>"+
  "<p>3. Cho $y=5x^2$. Khi $x$ tăng từ $1$ lên $3$ thì $y$ tăng bao nhiêu lần?</p>"},

 {t:"Lỗi hay mắc", loai:"loi", html:
  "<p>• Quên dấu khi bình phương số âm: $(-4)^2=16$, không phải $-16$.</p>"+
  "<p>• Nói parabol $y=ax^2$ có đỉnh ở nơi khác gốc toạ độ. Với dạng này đỉnh luôn là $O$.</p>"+
  "<p>• Nhầm đồng biến — nghịch biến giữa hai nửa trái phải của trục $Oy$.</p>"}
]},

{
so:19, ten:"Phương trình bậc hai một ẩn",
muctieu:"Nhận dạng phương trình bậc hai, giải thành thạo bằng công thức nghiệm và công thức nghiệm thu gọn.",
slide:[
 {t:"Định nghĩa", loai:"lt", html:
  "<p>Phương trình bậc hai một ẩn có dạng</p>"+
  "<p class='ct'>$ax^2+bx+c=0\\quad(a\\ne0)$</p>"+
  "<p>trong đó $x$ là ẩn; $a$, $b$, $c$ là các số cho trước.</p>"+
  "<p class='nhan-manh'>Luôn kiểm tra $a\\ne0$ trước. Nếu đề có tham số $m$ ở hệ số của $x^2$, phải xét riêng trường hợp hệ số đó bằng $0$.</p>"},

 {t:"Hai trường hợp giải nhanh, không cần công thức", loai:"lt", html:
  "<p><strong>Khuyết $c$</strong> — dạng $ax^2+bx=0$: đặt nhân tử chung.</p>"+
  "<p class='ct'>$x(ax+b)=0\\ \\Rightarrow\\ x=0$ hoặc $x=-\\dfrac{b}{a}$</p>"+
  "<p><strong>Khuyết $b$</strong> — dạng $ax^2+c=0$: chuyển vế rồi khai căn.</p>"+
  "<p class='ct'>$x^2=-\\dfrac{c}{a}$</p>"+
  "<p>Có nghiệm khi $-\\dfrac{c}{a}\\ge0$, vô nghiệm khi $-\\dfrac{c}{a}<0$.</p>"},

 {t:"Công thức nghiệm", loai:"nho", html:
  "<p>Với $ax^2+bx+c=0$ $(a\\ne0)$, tính biệt thức</p>"+
  "<p class='ct'>$\\Delta=b^2-4ac$</p>"+
  "<p>• $\\Delta>0$: hai nghiệm phân biệt</p>"+
  "<p class='ct'>$x_{1,2}=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$</p>"+
  "<p>• $\\Delta=0$: nghiệm kép $x_1=x_2=-\\dfrac{b}{2a}$</p>"+
  "<p>• $\\Delta<0$: phương trình vô nghiệm</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Giải phương trình $3x^2-4x+5=0$.</em></p>"+
  "<p>Ở đây $a=3$, $b=-4$, $c=5$.</p>"+
  "<p class='ct'>$\\Delta=(-4)^2-4\\cdot3\\cdot5=16-60=-44$</p>"+
  "<p>Vì $\\Delta<0$ nên phương trình vô nghiệm.</p>"+
  "<p class='nhan-manh'>Câu này lấy từ đề cuối kì 2 của THCS Hát Môn, Hà Nội. Trình bày đủ ba bước: ghi hệ số, tính $\\Delta$, kết luận.</p>"},

 {t:"Công thức nghiệm thu gọn", loai:"lt", html:
  "<p>Khi $b$ là số chẵn, đặt $b=2b'$ để tính nhẹ hơn:</p>"+
  "<p class='ct'>$\\Delta'=b'^2-ac$</p>"+
  "<p>• $\\Delta'>0$: $x_{1,2}=\\dfrac{-b'\\pm\\sqrt{\\Delta'}}{a}$</p>"+
  "<p>• $\\Delta'=0$: nghiệm kép $x=-\\dfrac{b'}{a}$</p>"+
  "<p>• $\\Delta'<0$: vô nghiệm</p>"+
  "<p class='nhan-manh'>Ví dụ $x^2-6x+5=0$ có $b'=-3$, $\\Delta'=9-5=4$, nghiệm $x=3\\pm2$, tức $x=5$ và $x=1$.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. $2x^2-7x+3=0$</p>"+
  "<p>2. $x^2-4x+4=0$</p>"+
  "<p>3. $5x^2-20=0$</p>"+
  "<p>4. $3x^2+6x=0$</p>"+
  "<p>5. Tìm $m$ để $x^2-2x+m=0$ có nghiệm kép.</p>"},

 {t:"Lỗi hay mắc", loai:"loi", html:
  "<p>• Quên dấu âm của $b$ khi thay vào $-b$. Với $b=-4$ thì $-b=4$.</p>"+
  "<p>• Tính $\\Delta$ xong quên kết luận, hoặc $\\Delta<0$ mà vẫn cố khai căn.</p>"+
  "<p>• Dùng $\\Delta'$ khi $b$ lẻ. Chỉ dùng được khi $b$ chẵn.</p>"+
  "<p>• Phương trình chứa ẩn ở mẫu mà quên đặt điều kiện xác định, rồi nhận cả nghiệm bị loại.</p>"}
]},

{
so:20, ten:"Định lí Viète và ứng dụng",
muctieu:"Dùng được hệ thức Viète để tính tổng, tích nghiệm, nhẩm nghiệm và tìm hai số khi biết tổng và tích.",
slide:[
 {t:"Phát hiện thú vị", loai:"yn", html:
  "<p>Giải $x^2-5x+6=0$ được $x_1=2$, $x_2=3$.</p>"+
  "<p>Thử cộng và nhân hai nghiệm:</p>"+
  "<p class='ct'>$x_1+x_2=5\\qquad x_1x_2=6$</p>"+
  "<p class='nhan-manh'>Đúng bằng $-b$ và $c$. Không phải trùng hợp — đó là định lí Viète.</p>"},

 {t:"Định lí Viète", loai:"nho", html:
  "<p>Nếu $ax^2+bx+c=0$ $(a\\ne0)$ có hai nghiệm $x_1$, $x_2$ thì</p>"+
  "<p class='ct'>$x_1+x_2=-\\dfrac{b}{a}\\qquad x_1x_2=\\dfrac{c}{a}$</p>"+
  "<p class='nhan-manh'>Điều kiện bắt buộc: phương trình phải <strong>có nghiệm</strong>, tức $\\Delta\\ge0$. Bài toán tham số luôn phải tìm điều kiện này trước khi dùng Viète.</p>"},

 {t:"Nhẩm nghiệm trong hai trường hợp đặc biệt", loai:"lt", html:
  "<p>• Nếu $a+b+c=0$ thì</p>"+
  "<p class='ct'>$x_1=1,\\qquad x_2=\\dfrac{c}{a}$</p>"+
  "<p>• Nếu $a-b+c=0$ thì</p>"+
  "<p class='ct'>$x_1=-1,\\qquad x_2=-\\dfrac{c}{a}$</p>"+
  "<p class='nhan-manh'>Nhìn đề là cộng nhẩm $a+b+c$ trước. Mất hai giây mà nhiều khi khỏi phải tính $\\Delta$.</p>"},

 {t:"Tìm hai số khi biết tổng và tích", loai:"lt", html:
  "<p>Hai số $u$, $v$ thoả $u+v=S$ và $uv=P$ là hai nghiệm của</p>"+
  "<p class='ct'>$X^2-SX+P=0$</p>"+
  "<p>Có hai số như vậy khi và chỉ khi $S^2-4P\\ge0$.</p>"},

 {t:"Ví dụ mẫu — dạng hay ra thi", loai:"vd", html:
  "<p><em>Cho $x^2-2x+m=0$ có hai nghiệm $x_1$, $x_2$ thoả $\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac13$. Tìm $m$.</em></p>"+
  "<p><strong>Bước 1 — điều kiện có nghiệm.</strong> $\\Delta'=1-m\\ge0$, suy ra $m\\le1$. Thêm $x_1x_2\\ne0$ nên $m\\ne0$.</p>"+
  "<p><strong>Bước 2 — Viète.</strong> $x_1+x_2=2$, $x_1x_2=m$.</p>"+
  "<p><strong>Bước 3 — biến đổi giả thiết.</strong></p>"+
  "<p class='ct'>$\\dfrac{1}{x_1}+\\dfrac{1}{x_2}=\\dfrac{x_1+x_2}{x_1x_2}=\\dfrac{2}{m}=\\dfrac13$</p>"+
  "<p><strong>Bước 4 — giải và đối chiếu.</strong> $m=6$, nhưng $6>1$ nên loại. Phương trình không có $m$ thoả mãn.</p>"+
  "<p class='nhan-manh'>Bước 4 là chỗ mất điểm nhiều nhất: tìm ra $m$ rồi quên đối chiếu điều kiện ở bước 1.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Không giải phương trình, tính $x_1+x_2$ và $x_1x_2$ của $3x^2-7x+2=0$.</p>"+
  "<p>2. Nhẩm nghiệm $2x^2-9x+7=0$.</p>"+
  "<p>3. Tìm hai số có tổng $7$ và tích $12$.</p>"+
  "<p>4. Cho $x^2-mx+m-1=0$. Tìm $m$ để $x_1^2+x_2^2=5$.</p>"},

 {t:"Lỗi hay mắc", loai:"loi", html:
  "<p>• Dùng Viète mà chưa kiểm tra $\\Delta\\ge0$.</p>"+
  "<p>• Nhớ nhầm dấu: tổng là $-\\dfrac{b}{a}$, <em>có dấu trừ</em>; tích là $\\dfrac{c}{a}$, không có dấu trừ.</p>"+
  "<p>• Biểu thức có mẫu là $x_1x_2$ mà quên điều kiện $x_1x_2\\ne0$.</p>"+
  "<p>• Tìm được giá trị tham số rồi quên đối chiếu điều kiện, nhận cả nghiệm phải loại.</p>"}
]},

{
so:21, ten:"Giải bài toán bằng cách lập phương trình",
muctieu:"Chọn ẩn, đặt điều kiện, lập và giải phương trình hoặc hệ, rồi đối chiếu để trả lời đúng câu hỏi của đề.",
slide:[
 {t:"Ba bước, lúc nào cũng vậy", loai:"nho", html:
  "<p><strong>Bước 1.</strong> Chọn ẩn, ghi rõ đơn vị và <strong>điều kiện</strong> của ẩn.</p>"+
  "<p><strong>Bước 2.</strong> Biểu diễn các đại lượng còn lại theo ẩn, rồi lập phương trình hoặc hệ phương trình.</p>"+
  "<p><strong>Bước 3.</strong> Giải, <strong>đối chiếu điều kiện</strong>, rồi trả lời đúng điều đề hỏi.</p>"+
  "<p class='nhan-manh'>Bước 1 và bước 3 mỗi bước thường được 0,25 điểm trong hướng dẫn chấm. Bỏ qua là mất điểm dù đáp số đúng.</p>"},

 {t:"Các dạng thường gặp", loai:"lt", html:
  "<p>• <strong>Chuyển động</strong>: $S=v\\cdot t$. Xuôi dòng $v+v_{\\text{dòng}}$, ngược dòng $v-v_{\\text{dòng}}$.</p>"+
  "<p>• <strong>Năng suất, làm chung làm riêng</strong>: quy về phần công việc làm trong một đơn vị thời gian.</p>"+
  "<p>• <strong>Mua bán, phần trăm, thuế</strong>: lập hệ hai ẩn.</p>"+
  "<p>• <strong>Hình học</strong>: diện tích, chu vi, định lí Pythagore.</p>"+
  "<p>• <strong>Số học</strong>: số có hai chữ số viết là $10a+b$.</p>"},

 {t:"Ví dụ mẫu — lập hệ hai ẩn", loai:"vd", html:
  "<p><em>Bán $1500$ vé gồm hai loại: loại I giá $250$ nghìn, loại II giá $150$ nghìn. Tổng doanh thu $285$ triệu. Hỏi mỗi loại bán được bao nhiêu vé?</em></p>"+
  "<p><strong>Chọn ẩn.</strong> $x$, $y$ là số vé loại I, loại II; $x,y\\in\\mathbb{N}^*$.</p>"+
  "<p><strong>Lập hệ.</strong> Đổi $285$ triệu $=285\\,000$ nghìn đồng.</p>"+
  "<p class='ct'>$\\begin{cases}x+y=1500\\\\ 250x+150y=285000\\end{cases}$</p>"+
  "<p><strong>Giải.</strong> Rút gọn phương trình dưới thành $5x+3y=5700$, thế $y=1500-x$ vào được $2x=1200$, nên $x=600$, $y=900$.</p>"+
  "<p><strong>Trả lời.</strong> $600$ vé loại I và $900$ vé loại II.</p>"+
  "<p class='nhan-manh'>Đề khảo sát tháng 11 của THCS Giảng Võ, Hà Nội, năm học 2026 – 2027.</p>"},

 {t:"Ví dụ mẫu — dẫn tới phương trình bậc hai", loai:"vd", html:
  "<p><em>Hội trường chia thành các dãy ghế đều nhau. Giảm $5$ dãy thì mỗi dãy tăng $12$ ghế; tăng $5$ dãy thì mỗi dãy giảm $4$ ghế. Tổng số ghế không đổi. Hỏi có bao nhiêu ghế?</em></p>"+
  "<p>Gọi $x$ là số dãy, $y$ là số ghế mỗi dãy, $x,y\\in\\mathbb{N}^*$.</p>"+
  "<p class='ct'>$(x-5)(y+12)=xy\\qquad (x+5)(y-4)=xy$</p>"+
  "<p>Khai triển, rút gọn được hệ $\\begin{cases}12x-5y=60\\\\ -4x+5y=20\\end{cases}$</p>"+
  "<p>Cộng vế: $8x=80$, nên $x=10$, $y=12$. Tổng cộng $120$ ghế.</p>"+
  "<p class='nhan-manh'>Đề khảo sát tháng 12 của THCS Trưng Vương, Hà Nội.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Ca nô đi xuôi dòng $48$ km rồi về, hết $5$ giờ. Dòng nước chảy $4$ km/h. Tính vận tốc riêng của ca nô.</p>"+
  "<p>2. Hai người làm chung xong một việc trong $6$ giờ. Làm riêng, người thứ nhất nhanh hơn người thứ hai $5$ giờ. Hỏi mỗi người làm riêng mất bao lâu?</p>"+
  "<p>3. Một mảnh vườn hình chữ nhật có chu vi $60$ m, diện tích $216$ m². Tính các kích thước.</p>"}
]}

]},

/* ===================== CHƯƠNG VII ===================== */
{
ch:"VII", mau:"so",
ten:"Tần số và tần số tương đối",
bai:[

{
so:22, ten:"Bảng tần số và biểu đồ tần số",
muctieu:"Lập được bảng tần số từ dãy số liệu và đọc, vẽ được biểu đồ tần số dạng cột, dạng đoạn thẳng.",
slide:[
 {t:"Tần số là gì", loai:"lt", html:
  "<p><strong>Tần số</strong> của một giá trị là <strong>số lần</strong> giá trị đó xuất hiện trong mẫu dữ liệu.</p>"+
  "<p><strong>Bảng tần số</strong> liệt kê các giá trị khác nhau và tần số của chúng:</p>"+
  "<table class='bang'><tr><th>Giá trị</th><td>$x_1$</td><td>$x_2$</td><td>…</td><td>$x_k$</td></tr>"+
  "<tr><th>Tần số</th><td>$m_1$</td><td>$m_2$</td><td>…</td><td>$m_k$</td></tr></table>"+
  "<p class='nhan-manh'>Trong bảng chỉ ghi các giá trị <strong>khác nhau</strong>, mỗi giá trị một lần. Tổng các tần số bằng cỡ mẫu $N$.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Điểm kiểm tra của $10$ bạn: 7 8 9 8 7 8 10 9 8 7.</em></p>"+
  "<table class='bang'><tr><th>Điểm</th><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr>"+
  "<tr><th>Tần số</th><td>$3$</td><td>$4$</td><td>$2$</td><td>$1$</td></tr></table>"+
  "<p>Kiểm tra: $3+4+2+1=10$, đúng bằng số bạn.</p>"+
  "<p>Điểm $8$ có tần số lớn nhất, nghĩa là nhiều bạn đạt điểm $8$ nhất.</p>"},

 {t:"Biểu đồ tần số", loai:"lt", html:
  "<p>Hai dạng thường dùng:</p>"+
  "<p>• <strong>Dạng cột</strong>: mỗi giá trị một cột, chiều cao bằng tần số.</p>"+
  "<p>• <strong>Dạng đoạn thẳng</strong>: chấm điểm ứng với mỗi giá trị rồi nối các điểm liên tiếp.</p>"+
  "<p>Ba bước vẽ: dựng hai trục → xác định điểm hoặc cột → ghi chú giải và tiêu đề.</p>"+
  "<p class='nhan-manh'>Quên ghi tên trục và tiêu đề là mất điểm trình bày.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Lập bảng tần số cho dãy: 5 6 5 7 6 6 8 5 6 7 7 6.</p>"+
  "<p>2. Giá trị nào có tần số lớn nhất? Cỡ mẫu bằng bao nhiêu?</p>"+
  "<p>3. Vẽ biểu đồ tần số dạng cột cho bảng vừa lập.</p>"}
]},

{
so:23, ten:"Bảng tần số tương đối và biểu đồ tần số tương đối",
muctieu:"Tính được tần số tương đối, lập bảng và đọc biểu đồ cột, biểu đồ hình quạt tròn.",
slide:[
 {t:"Vì sao cần tần số tương đối", loai:"yn", html:
  "<p>Lớp 9A có $8$ bạn thích Toán. Lớp 9B có $12$ bạn. Lớp nào ham Toán hơn?</p>"+
  "<p class='nhan-manh'>Chưa trả lời được — còn phải biết mỗi lớp bao nhiêu người. Nếu 9A có $20$ bạn, 9B có $40$ bạn thì 9A là $40\\%$, 9B chỉ $30\\%$.</p>"+
  "<p>So sánh hai nhóm khác cỡ thì phải dùng tỉ lệ, không dùng số đếm.</p>"},

 {t:"Công thức", loai:"nho", html:
  "<p>Tần số tương đối của giá trị $x_i$ có tần số $m_i$ trong mẫu gồm $N$ số liệu:</p>"+
  "<p class='ct'>$f_i=\\dfrac{m_i}{N}\\cdot100\\%$</p>"+
  "<p>Tần số tương đối còn gọi là <strong>tần suất</strong>.</p>"+
  "<p class='nhan-manh'>Tổng tất cả tần số tương đối luôn bằng $100\\%$. Dùng điều này để tìm phần còn thiếu trên biểu đồ hình quạt.</p>"},

 {t:"Biểu đồ hình quạt tròn", loai:"lt", html:
  "<p>Mỗi giá trị ứng với một hình quạt. Số đo góc ở tâm của hình quạt thứ $i$:</p>"+
  "<p class='ct'>$360^\\circ\\cdot f_i$</p>"+
  "<p>Ba bước: tính góc ở tâm → chia hình tròn → tô màu, ghi tần số tương đối và chú giải.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Khảo sát phương tiện đi học của $600$ học sinh: xe đạp điện $40\\%$, đi bộ $15\\%$, xe buýt $10\\%$, còn lại xe đạp. Tính số học sinh đi xe đạp.</em></p>"+
  "<p><strong>Bước 1 — tìm tỉ lệ còn thiếu.</strong></p>"+
  "<p class='ct'>$100\\%-40\\%-15\\%-10\\%=35\\%$</p>"+
  "<p><strong>Bước 2 — đổi tỉ lệ ra số lượng.</strong></p>"+
  "<p class='ct'>$600\\cdot\\dfrac{35}{100}=210$ (học sinh)</p>"+
  "<p class='nhan-manh'>Luôn hai bước: tìm phần trăm trước, nhân với tổng sau. Đề thi vào 10 Hà Nội rất hay ra dạng này.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Lớp có $32$ bạn, $5$ bạn được điểm $8$. Tính tần số tương đối của điểm $8$, làm tròn đến chữ số thập phân thứ hai.</p>"+
  "<p>2. Biểu đồ quạt có ba phần: $25\\%$, $35\\%$ và phần còn lại. Tính phần còn lại và số đo góc ở tâm của nó.</p>"+
  "<p>3. Trong $80$ lần thử, có $56$ lần lấy được bi đen. Tính tần số tương đối của biến cố đó.</p>"},

 {t:"Lỗi hay mắc", loai:"loi", html:
  "<p>• Quên nhân $100\\%$, trả lời $0{,}15$ thay vì $15\\%$.</p>"+
  "<p>• Chia cho tần số của nhóm khác thay vì chia cho cỡ mẫu $N$.</p>"+
  "<p>• Làm tròn sai so với yêu cầu của đề.</p>"}
]},

{
so:24, ten:"Bảng tần số, tần số tương đối ghép nhóm và biểu đồ",
muctieu:"Ghép nhóm số liệu, lập bảng tần số ghép nhóm và đọc biểu đồ cột liền nhau.",
slide:[
 {t:"Khi nào phải ghép nhóm", loai:"yn", html:
  "<p>Đo chiều cao $100$ học sinh, được $100$ số lẻ khác nhau: 152,3 cm; 158,7 cm; …</p>"+
  "<p class='nhan-manh'>Lập bảng tần số kiểu cũ thì có tới $100$ cột, mỗi cột tần số $1$ — vô nghĩa.</p>"+
  "<p>Giải pháp: gom thành từng khoảng, ví dụ $[150;155)$, $[155;160)$, …</p>"},

 {t:"Cách viết nhóm", loai:"nho", html:
  "<p>Nhóm viết dạng <strong>nửa khoảng</strong> $[a;b)$:</p>"+
  "<p class='ct'>$a\\le x<b$</p>"+
  "<p class='nhan-manh'>Lấy đầu $a$, <strong>không lấy</strong> đầu $b$. Số đúng bằng $b$ được xếp sang nhóm sau. Đây là chỗ học sinh đếm nhầm nhiều nhất.</p>"+
  "<p>Tần số tương đối ghép nhóm tính y hệt công thức cũ: $f_i=\\dfrac{m_i}{N}\\cdot100\\%$.</p>"},

 {t:"Biểu đồ ghép nhóm", loai:"lt", html:
  "<p>Vẽ bằng các cột <strong>liền nhau</strong>, không có khe hở — khác biểu đồ tần số thường.</p>"+
  "<p>Chiều cao mỗi cột là tần số (hoặc tần số tương đối) của nhóm.</p>"+
  "<p>Dạng đoạn thẳng thì lấy giá trị đại diện của nhóm $[a_i;a_{i+1})$ là điểm giữa:</p>"+
  "<p class='ct'>$x_i=\\dfrac{a_i+a_{i+1}}{2}$</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Bảng tần số ghép nhóm khối lượng ngô (gam):</em></p>"+
  "<table class='bang'><tr><th>Nhóm</th><td>$[40;50)$</td><td>$[50;60)$</td><td>$[60;70)$</td><td>$[70;80)$</td></tr>"+
  "<tr><th>Tần số</th><td>$6$</td><td>$14$</td><td>$8$</td><td>$12$</td></tr></table>"+
  "<p>Cỡ mẫu $N=6+14+8+12=40$.</p>"+
  "<p>Nhóm nhiều nhất là $[50;60)$ với $14$ bắp.</p>"+
  "<p>Tần số tương đối của $[60;70)$: $\\dfrac{8}{40}\\cdot100\\%=20\\%$.</p>"+
  "<p class='nhan-manh'>Theo đề cuối kì 2 của THCS Ngô Gia Tự, Hà Nội.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Với bảng trên, tính tần số tương đối của từng nhóm.</p>"+
  "<p>2. Một số liệu đúng bằng $60$ thì xếp vào nhóm nào?</p>"+
  "<p>3. Tìm giá trị đại diện của nhóm $[70;80)$.</p>"}
]}

]},

/* ===================== CHƯƠNG VIII ===================== */
{
ch:"VIII", mau:"khac",
ten:"Xác suất của biến cố trong một số mô hình xác suất đơn giản",
bai:[

{
so:25, ten:"Phép thử ngẫu nhiên và không gian mẫu",
muctieu:"Nhận ra phép thử ngẫu nhiên, liệt kê được không gian mẫu và đếm đúng số kết quả có thể.",
slide:[
 {t:"Phép thử ngẫu nhiên", loai:"lt", html:
  "<p><strong>Phép thử ngẫu nhiên</strong> là hành động mà ta biết trước các kết quả có thể xảy ra, nhưng <strong>không đoán trước</strong> được kết quả nào sẽ xảy ra.</p>"+
  "<p>Ví dụ: tung một đồng xu, gieo một con xúc xắc, rút một tấm thẻ trong hộp.</p>"+
  "<p class='nhan-manh'>Thả hòn đá cho rơi xuống <em>không phải</em> phép thử ngẫu nhiên — kết quả biết chắc rồi.</p>"},

 {t:"Không gian mẫu", loai:"nho", html:
  "<p><strong>Không gian mẫu</strong>, kí hiệu $\\Omega$, là <strong>tập hợp tất cả</strong> các kết quả có thể xảy ra của phép thử.</p>"+
  "<p>Gieo một con xúc xắc:</p>"+
  "<p class='ct'>$\\Omega=\\{1;2;3;4;5;6\\}$, số phần tử $n(\\Omega)=6$</p>"+
  "<p>Tung một đồng xu: $\\Omega=\\{S;N\\}$, $n(\\Omega)=2$.</p>"},

 {t:"Phép thử gồm hai hành động", loai:"lt", html:
  "<p>Tung đồng xu <strong>hai lần</strong>, hoặc gieo <strong>hai</strong> con xúc xắc — dùng bảng hoặc sơ đồ cây để liệt kê cho đủ.</p>"+
  "<p>Tung đồng xu hai lần:</p>"+
  "<p class='ct'>$\\Omega=\\{SS;SN;NS;NN\\}$, $n(\\Omega)=4$</p>"+
  "<p class='nhan-manh'>$SN$ và $NS$ là <strong>hai</strong> kết quả khác nhau, không gộp làm một.</p>"+
  "<p>Gieo hai con xúc xắc: $n(\\Omega)=6\\times6=36$.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Một hộp có $4$ quả cầu đánh số $1$, $2$, $3$, $4$. Lấy lần lượt hai quả, không hoàn lại. Tìm $n(\\Omega)$.</em></p>"+
  "<p>Quả thứ nhất có $4$ cách chọn. Đã lấy ra rồi nên quả thứ hai chỉ còn $3$ cách.</p>"+
  "<p class='ct'>$n(\\Omega)=4\\times3=12$</p>"+
  "<p class='nhan-manh'>Chú ý chữ <strong>không hoàn lại</strong>. Nếu có hoàn lại thì $n(\\Omega)=4\\times4=16$.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Rút một thẻ trong hộp $12$ thẻ đánh số từ $1$ đến $12$. Viết $\\Omega$ và tính $n(\\Omega)$.</p>"+
  "<p>2. Tung đồng xu ba lần. Liệt kê $\\Omega$ bằng sơ đồ cây.</p>"+
  "<p>3. Gieo hai con xúc xắc. Có bao nhiêu kết quả mà tổng số chấm bằng $7$?</p>"}
]},

{
so:26, ten:"Xác suất của biến cố liên quan tới phép thử",
muctieu:"Tính được xác suất của biến cố trong mô hình các kết quả đồng khả năng, và tính xác suất thực nghiệm.",
slide:[
 {t:"Công thức cốt lõi", loai:"nho", html:
  "<p>Khi các kết quả của phép thử là <strong>đồng khả năng</strong>, xác suất của biến cố $E$ là</p>"+
  "<p class='ct'>$P(E)=\\dfrac{n(E)}{n(\\Omega)}$</p>"+
  "<p>$n(E)$ là số kết quả <strong>thuận lợi</strong> cho $E$, $n(\\Omega)$ là tổng số kết quả có thể.</p>"+
  "<p class='nhan-manh'>Luôn có $0\\le P(E)\\le1$. Ra số âm hoặc lớn hơn $1$ là chắc chắn sai.</p>"},

 {t:"Ba bước làm bài", loai:"lt", html:
  "<p><strong>Bước 1.</strong> Mô tả không gian mẫu, tính $n(\\Omega)$.</p>"+
  "<p><strong>Bước 2.</strong> Liệt kê các kết quả thuận lợi cho biến cố, đếm $n(E)$.</p>"+
  "<p><strong>Bước 3.</strong> Chia, rút gọn, và đổi sang dạng đề yêu cầu (phân số hay phần trăm).</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Hộp có $12$ thẻ đánh số từ $1$ đến $12$. Rút ngẫu nhiên một thẻ. Tính xác suất biến cố $E$: “số ghi trên thẻ là số chẵn”, viết dưới dạng phần trăm.</em></p>"+
  "<p><strong>Bước 1.</strong> $n(\\Omega)=12$, các kết quả đồng khả năng.</p>"+
  "<p><strong>Bước 2.</strong> Thuận lợi: $\\{2;4;6;8;10;12\\}$, nên $n(E)=6$.</p>"+
  "<p><strong>Bước 3.</strong></p>"+
  "<p class='ct'>$P(E)=\\dfrac{6}{12}=\\dfrac12=50\\%$</p>"+
  "<p class='nhan-manh'>Đề thi thử vào 10 của THCS Chương Mỹ 1, Hà Nội.</p>"},

 {t:"Xác suất thực nghiệm", loai:"lt", html:
  "<p>Khi không tính được bằng lí thuyết, ta làm thử nhiều lần rồi lấy tỉ lệ:</p>"+
  "<p class='ct'>$P_{\\text{thực nghiệm}}(E)=\\dfrac{\\text{số lần }E\\text{ xảy ra}}{\\text{tổng số lần thử}}$</p>"+
  "<p><em>Mai lấy bi $80$ lần, có $24$ lần được bi trắng. Xác suất thực nghiệm của biến cố “lấy được bi đen”?</em></p>"+
  "<p>Số lần được bi đen: $80-24=56$. Vậy $P=\\dfrac{56}{80}=\\dfrac{7}{10}$.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Hộp $52$ thẻ số từ $1$ đến $52$. Tính xác suất rút được thẻ ghi số là bội của $5$.</p>"+
  "<p>2. Gieo hai con xúc xắc. Tính xác suất tổng số chấm chia hết cho $6$.</p>"+
  "<p>3. Tung đồng xu ba lần. Tính xác suất có đúng hai lần mặt sấp.</p>"},

 {t:"Lỗi hay mắc", loai:"loi", html:
  "<p>• Đếm thiếu kết quả thuận lợi, nhất là khi phép thử gồm hai hành động.</p>"+
  "<p>• Nhầm $n(\\Omega)$ của trường hợp có hoàn lại và không hoàn lại.</p>"+
  "<p>• Đề hỏi phần trăm mà trả lời phân số, hoặc ngược lại.</p>"+
  "<p>• Quên rút gọn phân số.</p>"}
]}

]},

/* ===================== CHƯƠNG IX ===================== */
{
ch:"IX", mau:"hinh",
ten:"Đường tròn ngoại tiếp và đường tròn nội tiếp",
bai:[

{
so:27, ten:"Góc nội tiếp",
muctieu:"Nhận ra góc nội tiếp, dùng được quan hệ giữa góc nội tiếp với cung bị chắn và với góc ở tâm.",
slide:[
 {t:"Định nghĩa", loai:"lt", html:
  "<p><strong>Góc nội tiếp</strong> là góc có đỉnh <strong>nằm trên</strong> đường tròn và hai cạnh chứa hai dây cung.</p>"+
  "<p>Cung nằm bên trong góc gọi là <strong>cung bị chắn</strong>.</p>"+
  "<p class='nhan-manh'>Phân biệt với <strong>góc ở tâm</strong>: đỉnh nằm tại tâm $O$.</p>"},

 {t:"Hai định lí phải thuộc", loai:"nho", html:
  "<p><strong>1.</strong> Số đo góc nội tiếp bằng <strong>nửa</strong> số đo cung bị chắn.</p>"+
  "<p class='ct'>$\\widehat{BAC}=\\dfrac12\\,\\text{sđ}\\overset{\\frown}{BC}$</p>"+
  "<p><strong>2.</strong> Góc nội tiếp bằng <strong>nửa</strong> góc ở tâm cùng chắn một cung.</p>"+
  "<p class='ct'>$\\widehat{BAC}=\\dfrac12\\widehat{BOC}$</p>"},

 {t:"Hai hệ quả dùng suốt trong bài hình", loai:"nho", html:
  "<p>• Các góc nội tiếp <strong>cùng chắn một cung</strong> thì <strong>bằng nhau</strong>.</p>"+
  "<p>• Góc nội tiếp chắn <strong>nửa đường tròn</strong> là <strong>góc vuông</strong>.</p>"+
  "<p class='nhan-manh'>Hệ quả thứ hai là chìa khoá: hễ thấy đường kính, nghĩ ngay tới góc vuông. Ngược lại, hễ có góc vuông nhìn một đoạn thẳng, điểm đó nằm trên đường tròn đường kính đoạn ấy.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Tam giác $ABC$ nhọn, hai đường cao $BE$ và $CF$ cắt nhau tại $H$. Chứng minh bốn điểm $B$, $F$, $E$, $C$ cùng thuộc một đường tròn.</em></p>"+
  "<p>Vì $BE\\perp AC$ nên $\\widehat{BEC}=90^\\circ$.</p>"+
  "<p>Vì $CF\\perp AB$ nên $\\widehat{BFC}=90^\\circ$.</p>"+
  "<p>Hai điểm $E$, $F$ cùng nhìn đoạn $BC$ dưới một góc vuông, nên cùng nằm trên đường tròn đường kính $BC$.</p>"+
  "<p class='nhan-manh'>Vậy $B$, $F$, $E$, $C$ cùng thuộc đường tròn đường kính $BC$, tâm là trung điểm $BC$.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Cho $(O)$, cung $AB$ có số đo $70^\\circ$. Tính góc nội tiếp chắn cung đó.</p>"+
  "<p>2. $AB$ là đường kính của $(O)$, $C$ thuộc đường tròn. Chứng minh tam giác $ABC$ vuông.</p>"+
  "<p>3. Tam giác $ABC$ có đường cao $AD$, $BE$ cắt nhau tại $H$. Chứng minh bốn điểm $C$, $D$, $H$, $E$ cùng thuộc một đường tròn.</p>"}
]},

{
so:28, ten:"Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác",
muctieu:"Dựng và tính được bán kính đường tròn ngoại tiếp, nội tiếp của tam giác.",
slide:[
 {t:"Hai đường tròn, hai tâm khác nhau", loai:"nho", html:
  "<div class='doi'>"+
  "<div><p class='dau'>Ngoại tiếp</p>"+
  "<p>Đi qua <strong>ba đỉnh</strong>.</p>"+
  "<p>Tâm $O$ là giao ba đường <strong>trung trực</strong>.</p>"+
  "<p>Bán kính $R=OA=OB=OC$.</p></div>"+
  "<div><p class='dau'>Nội tiếp</p>"+
  "<p>Tiếp xúc <strong>ba cạnh</strong>.</p>"+
  "<p>Tâm $I$ là giao ba đường <strong>phân giác trong</strong>.</p>"+
  "<p>Bán kính $r$ là khoảng cách từ $I$ tới mỗi cạnh.</p></div>"+
  "</div>"+
  "<p class='nhan-manh'>Nhớ bằng chữ: ngoại — trung trực; nội — phân giác.</p>"},

 {t:"Các trường hợp đặc biệt", loai:"lt", html:
  "<p>• <strong>Tam giác vuông</strong>: tâm đường tròn ngoại tiếp là <strong>trung điểm cạnh huyền</strong>, nên</p>"+
  "<p class='ct'>$R=\\dfrac{\\text{cạnh huyền}}{2}$</p>"+
  "<p>• <strong>Tam giác đều</strong> cạnh $a$:</p>"+
  "<p class='ct'>$R=\\dfrac{a\\sqrt3}{3},\\qquad r=\\dfrac{a\\sqrt3}{6}$</p>"+
  "<p>Hai tâm trùng nhau và $R=2r$.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Tam giác $ABC$ vuông tại $A$, $AB=6$ cm, $AC=8$ cm. Tính bán kính đường tròn ngoại tiếp.</em></p>"+
  "<p>Theo định lí Pythagore:</p>"+
  "<p class='ct'>$BC=\\sqrt{6^2+8^2}=\\sqrt{100}=10$ (cm)</p>"+
  "<p>Tam giác vuông nên tâm là trung điểm cạnh huyền $BC$:</p>"+
  "<p class='ct'>$R=\\dfrac{10}{2}=5$ (cm)</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Tam giác đều cạnh $6$ cm. Tính $R$ và $r$.</p>"+
  "<p>2. Tam giác vuông có hai cạnh góc vuông $5$ cm và $12$ cm. Tính $R$.</p>"+
  "<p>3. Vì sao tâm đường tròn ngoại tiếp tam giác tù nằm ngoài tam giác?</p>"}
]},

{
so:29, ten:"Tứ giác nội tiếp",
muctieu:"Nhận biết tứ giác nội tiếp và dùng dấu hiệu để chứng minh bốn điểm cùng thuộc một đường tròn.",
slide:[
 {t:"Định nghĩa và tính chất", loai:"nho", html:
  "<p><strong>Tứ giác nội tiếp</strong> là tứ giác có bốn đỉnh cùng nằm trên một đường tròn.</p>"+
  "<p>Tính chất: tổng hai góc <strong>đối nhau</strong> bằng $180^\\circ$.</p>"+
  "<p class='ct'>$\\widehat{A}+\\widehat{C}=180^\\circ,\\qquad \\widehat{B}+\\widehat{D}=180^\\circ$</p>"},

 {t:"Ba dấu hiệu để chứng minh", loai:"nho", html:
  "<p><strong>1.</strong> Tổng hai góc đối bằng $180^\\circ$.</p>"+
  "<p><strong>2.</strong> Hai đỉnh kề nhau cùng nhìn một cạnh dưới hai góc <strong>bằng nhau</strong>.</p>"+
  "<p><strong>3.</strong> Bốn đỉnh <strong>cách đều</strong> một điểm — điểm đó là tâm.</p>"+
  "<p class='nhan-manh'>Trong đề Hà Nội, dấu hiệu hay dùng nhất là <em>hai góc vuông cùng nhìn một đoạn thẳng</em> (trường hợp riêng của dấu hiệu 2).</p>"},

 {t:"Ví dụ mẫu — bài quen thuộc của đề Hà Nội", loai:"vd", html:
  "<p><em>Tam giác $ABC$ nhọn, các đường cao $BE$, $CF$ cắt nhau tại $H$. Gọi $I$ là trung điểm $AH$. Chứng minh bốn điểm $A$, $E$, $H$, $F$ cùng thuộc đường tròn tâm $I$.</em></p>"+
  "<p>Vì $CF\\perp AB$ nên tam giác $AFH$ vuông tại $F$.</p>"+
  "<p>Vì $BE\\perp AC$ nên tam giác $AEH$ vuông tại $E$.</p>"+
  "<p>Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền. $I$ là trung điểm $AH$ nên</p>"+
  "<p class='ct'>$IA=IH=IE=IF=\\dfrac{AH}{2}$</p>"+
  "<p>Bốn điểm cách đều $I$, nên cùng thuộc đường tròn tâm $I$ đường kính $AH$.</p>"+
  "<p class='nhan-manh'>Câu a của bài hình trong đề Trưng Vương và đề Giảng Võ đều đúng dạng này.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Tứ giác $ABCD$ nội tiếp có $\\widehat{A}=110^\\circ$. Tính $\\widehat{C}$.</p>"+
  "<p>2. Cho hình chữ nhật. Chứng minh bốn đỉnh của nó cùng thuộc một đường tròn.</p>"+
  "<p>3. Tam giác $ABC$ có hai đường cao $BE$, $CF$. Chứng minh tứ giác $BFEC$ nội tiếp.</p>"}
]},

{
so:30, ten:"Đa giác đều",
muctieu:"Nhận biết đa giác đều, tính được số đo góc và nhận ra phép quay giữ nguyên đa giác đều.",
slide:[
 {t:"Định nghĩa", loai:"lt", html:
  "<p><strong>Đa giác đều</strong> là đa giác có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau.</p>"+
  "<p>Mọi đa giác đều đều có đường tròn ngoại tiếp và đường tròn nội tiếp, <strong>chung một tâm</strong>.</p>"},

 {t:"Công thức tính góc", loai:"nho", html:
  "<p>Với đa giác đều $n$ cạnh:</p>"+
  "<p class='ct'>Tổng các góc trong $=(n-2)\\cdot180^\\circ$</p>"+
  "<p class='ct'>Mỗi góc trong $=\\dfrac{(n-2)\\cdot180^\\circ}{n}$</p>"+
  "<p class='ct'>Góc ở tâm ứng với một cạnh $=\\dfrac{360^\\circ}{n}$</p>"+
  "<p>Ví dụ lục giác đều: mỗi góc trong $120^\\circ$, góc ở tâm $60^\\circ$.</p>"},

 {t:"Phép quay giữ nguyên đa giác đều", loai:"lt", html:
  "<p>Quay đa giác đều $n$ cạnh quanh tâm một góc $\\dfrac{360^\\circ}{n}$ thì hình trùng khít với chính nó.</p>"+
  "<p>Có đúng $n$ phép quay như vậy, ứng với các góc $\\dfrac{360^\\circ}{n}$, $\\dfrac{2\\cdot360^\\circ}{n}$, …, $360^\\circ$.</p>"+
  "<p class='nhan-manh'>Đây là nền của các bài toán hoa văn, gạch lát, họa tiết tròn chia đều.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Tính mỗi góc trong của bát giác đều.</p>"+
  "<p>2. Một đa giác đều có góc ở tâm $45^\\circ$. Hỏi đa giác đó mấy cạnh?</p>"+
  "<p>3. Họa tiết hình tròn chia thành $8$ hình quạt bằng nhau. Mỗi hình quạt có góc ở tâm bao nhiêu độ?</p>"}
]}

]},

/* ===================== CHƯƠNG X ===================== */
{
ch:"X", mau:"brand",
ten:"Một số hình khối trong thực tiễn",
bai:[

{
so:31, ten:"Hình trụ và hình nón",
muctieu:"Nhận ra hình trụ, hình nón và tính thành thạo diện tích xung quanh, thể tích của chúng.",
slide:[
 {t:"Hình trụ", loai:"nho", html:
  "<p>Bán kính đáy $r$, chiều cao $h$:</p>"+
  "<p class='ct'>$S_{xq}=2\\pi rh$</p>"+
  "<p class='ct'>$S_{tp}=2\\pi rh+2\\pi r^2$</p>"+
  "<p class='ct'>$V=\\pi r^2h$</p>"+
  "<p class='nhan-manh'>Diện tích xung quanh trải ra là một hình chữ nhật: chiều dài bằng chu vi đáy $2\\pi r$, chiều rộng bằng $h$.</p>"},

 {t:"Hình nón", loai:"nho", html:
  "<p>Bán kính đáy $r$, chiều cao $h$, đường sinh $l$:</p>"+
  "<p class='ct'>$l=\\sqrt{r^2+h^2}$</p>"+
  "<p class='ct'>$S_{xq}=\\pi rl$</p>"+
  "<p class='ct'>$S_{tp}=\\pi rl+\\pi r^2$</p>"+
  "<p class='ct'>$V=\\dfrac13\\pi r^2h$</p>"+
  "<p class='nhan-manh'>Diện tích xung quanh dùng <strong>đường sinh</strong> $l$, thể tích dùng <strong>chiều cao</strong> $h$. Nhầm hai cái này là lỗi phổ biến nhất.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Thùng nước hình trụ, đường kính đáy $1{,}2$ m, cao $0{,}2$ m. Tính thể tích, lấy $\\pi\\approx3{,}14$.</em></p>"+
  "<p>Bán kính: $r=\\dfrac{1{,}2}{2}=0{,}6$ (m).</p>"+
  "<p class='ct'>$V=\\pi r^2h\\approx3{,}14\\cdot0{,}6^2\\cdot0{,}2=0{,}22608$ (m³)</p>"+
  "<p class='nhan-manh'>Đề cho <strong>đường kính</strong> chứ không phải bán kính — phải chia đôi trước. Đây là cái bẫy quen thuộc.</p>"},

 {t:"Bẫy của đề thực tế", loai:"loi", html:
  "<p>• <strong>Đường kính hay bán kính?</strong> Đề cho đường kính thì chia đôi trước đã.</p>"+
  "<p>• <strong>Sơn, dán, quét</strong> → diện tích xung quanh, thường <strong>không tính đáy</strong>. Đọc kĩ “không sơn mặt đáy”.</p>"+
  "<p>• <strong>Chứa, đựng, đổ đầy</strong> → thể tích.</p>"+
  "<p>• <strong>Đổi đơn vị</strong>: $1$ lít $=1000$ cm³ $=1$ dm³; $1$ m³ $=1000$ lít.</p>"+
  "<p>• Đề cho $\\pi\\approx3{,}14$ thì phải thay số, đừng để kết quả còn $\\pi$.</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Hình trụ $r=5$ cm, $h=12$ cm. Tính $S_{xq}$ và $V$.</p>"+
  "<p>2. Hình nón $r=3$ cm, $h=4$ cm. Tính $l$, $S_{xq}$ và $V$.</p>"+
  "<p>3. Trục lăn sơn hình trụ dài $25$ cm, đường kính $10$ cm. Lăn $10$ vòng thì sơn được diện tích bao nhiêu?</p>"}
]},

{
so:32, ten:"Hình cầu",
muctieu:"Tính được diện tích mặt cầu và thể tích hình cầu, giải bài toán thực tế liên quan.",
slide:[
 {t:"Công thức", loai:"nho", html:
  "<p>Hình cầu bán kính $R$:</p>"+
  "<p class='ct'>$S=4\\pi R^2$</p>"+
  "<p class='ct'>$V=\\dfrac43\\pi R^3$</p>"+
  "<p class='nhan-manh'>Diện tích dùng $R^2$, thể tích dùng $R^3$. Hệ số $4$ và $\\dfrac43$ rất dễ lẫn — nhớ: diện tích là $4\\pi R^2$, thể tích thêm phân số $\\dfrac13$ nữa.</p>"},

 {t:"Mặt cắt", loai:"lt", html:
  "<p>Cắt hình cầu bằng một mặt phẳng, ta luôn được một <strong>hình tròn</strong>.</p>"+
  "<p>Mặt phẳng đi qua tâm cho hình tròn lớn nhất, bán kính bằng $R$.</p>"+
  "<p>Nửa hình cầu: diện tích mặt cong là $2\\pi R^2$, thể tích là $\\dfrac23\\pi R^3$.</p>"},

 {t:"Ví dụ mẫu", loai:"vd", html:
  "<p><em>Quả bóng hình cầu đường kính $20$ cm. Tính diện tích mặt ngoài và thể tích, lấy $\\pi\\approx3{,}14$.</em></p>"+
  "<p>Bán kính: $R=10$ cm.</p>"+
  "<p class='ct'>$S=4\\pi R^2\\approx4\\cdot3{,}14\\cdot100=1256$ (cm²)</p>"+
  "<p class='ct'>$V=\\dfrac43\\pi R^3\\approx\\dfrac43\\cdot3{,}14\\cdot1000\\approx4186{,}7$ (cm³)</p>"},

 {t:"Luyện tại lớp", loai:"lt-tap", html:
  "<p>1. Hình cầu $R=6$ cm. Tính $S$ và $V$.</p>"+
  "<p>2. Một quả cầu có diện tích mặt ngoài $100\\pi$ cm². Tìm bán kính.</p>"+
  "<p>3. Bán cầu bán kính $3$ m. Tính thể tích.</p>"}
]}

]}

];

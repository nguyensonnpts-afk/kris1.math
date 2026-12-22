/* Kho đề Toán.
   Mỗi đề: { id, ten, lop, chuDe, phut, cau: [...] }
   Câu trắc nghiệm: { loai:"tn",   de, opts:[...], dap: <số thứ tự tính từ 0>, giai }
   Câu điền:        { loai:"dien", de, dap:[ "cách viết 1", "cách viết 2" ], giai }
   Công thức đặt giữa hai dấu $ ... $ (KaTeX). Trong chuỗi JS nhớ viết \\ thay cho \.
   Thêm đề mới: chép một khối { ... } rồi sửa, nhớ đặt id không trùng.
   Sửa file này xong thì tăng số phiên bản cache trong sw.js. */
window.DE_TOAN = [
{
  id:"d9-can-hsbn", ten:"Căn bậc hai và hàm số bậc nhất", lop:"Lớp 9", chuDe:"Đại số", phut:25,
  cau:[
    {loai:"tn", de:"Biểu thức $\\sqrt{2x-6}$ xác định khi:", opts:["$x>3$","$x\\ge 3$","$x\\le 3$","$x\\ge -3$"], dap:1,
     giai:"Căn thức xác định khi biểu thức dưới căn không âm: $2x-6\\ge 0\\Leftrightarrow x\\ge 3$."},
    {loai:"tn", de:"Tính $\\sqrt{48}-\\sqrt{27}+\\sqrt{12}$.", opts:["$2\\sqrt3$","$5\\sqrt3$","$3\\sqrt3$","$\\sqrt3$"], dap:2,
     giai:"$\\sqrt{48}=4\\sqrt3$, $\\sqrt{27}=3\\sqrt3$, $\\sqrt{12}=2\\sqrt3$. Vậy tổng là $(4-3+2)\\sqrt3=3\\sqrt3$."},
    {loai:"dien", de:"Tính giá trị của $\\sqrt{9+4\\sqrt5}-\\sqrt5$.", dap:["2"],
     giai:"$9+4\\sqrt5=5+4\\sqrt5+4=(\\sqrt5+2)^2$ nên $\\sqrt{9+4\\sqrt5}=\\sqrt5+2$. Trừ $\\sqrt5$ còn $2$."},
    {loai:"tn", de:"Hàm số $y=(m-2)x+3$ đồng biến trên $\\mathbb{R}$ khi:", opts:["$m<2$","$m=2$","$m\\ne 2$","$m>2$"], dap:3,
     giai:"Hàm bậc nhất đồng biến khi hệ số góc dương: $m-2>0\\Leftrightarrow m>2$."},
    {loai:"dien", de:"Đường thẳng $y=2x-5$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?", dap:["2,5","2.5","5/2"],
     giai:"Giao với trục hoành thì $y=0$: $2x-5=0\\Leftrightarrow x=2,5$."},
    {loai:"dien", de:"Tìm $m$ để hai đường thẳng $y=3x+2$ và $y=(m+1)x-4$ song song với nhau.", dap:["2"],
     giai:"Song song khi hệ số góc bằng nhau và tung độ gốc khác nhau: $m+1=3\\Rightarrow m=2$ (lúc đó $2\\ne -4$, thoả)."},
    {loai:"tn", de:"Hệ số góc của đường thẳng đi qua $A(1;2)$ và $B(3;8)$ là:", opts:["$2$","$3$","$4$","$\\dfrac13$"], dap:1,
     giai:"$a=\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{8-2}{3-1}=3$."},
    {loai:"dien", de:"Cho $f(x)=-2x+7$. Tính $f(-3)$.", dap:["13"],
     giai:"$f(-3)=-2\\cdot(-3)+7=6+7=13$."},
    {loai:"tn", de:"Rút gọn $\\dfrac{\\sqrt x}{\\sqrt x-1}-\\dfrac{1}{\\sqrt x-1}$ với $x\\ge 0,\\ x\\ne 1$.", opts:["$1$","$\\sqrt x$","$\\sqrt x+1$","$\\dfrac{1}{\\sqrt x-1}$"], dap:0,
     giai:"Cùng mẫu nên tử là $\\sqrt x-1$, rút gọn với mẫu $\\sqrt x-1$ được $1$."},
    {loai:"dien", de:"Tìm $x$ biết $\\sqrt{x-1}=3$.", dap:["10"],
     giai:"Bình phương hai vế: $x-1=9\\Rightarrow x=10$ (thoả điều kiện $x\\ge 1$)."}
  ]
},
{
  id:"d9-pt-bac-hai", ten:"Phương trình bậc hai và hệ thức Vi-ét", lop:"Lớp 9", chuDe:"Đại số", phut:30,
  cau:[
    {loai:"tn", de:"Phương trình $x^2-5x+6=0$ có tập nghiệm là:", opts:["$\\{1;6\\}$","$\\{2;3\\}$","$\\{-2;-3\\}$","$\\{-1;-6\\}$"], dap:1,
     giai:"Nhẩm Vi-ét: tổng $5$, tích $6$ nên hai nghiệm là $2$ và $3$."},
    {loai:"dien", de:"Tính biệt thức $\\Delta$ của phương trình $2x^2-7x+3=0$.", dap:["25"],
     giai:"$\\Delta=b^2-4ac=(-7)^2-4\\cdot2\\cdot3=49-24=25$."},
    {loai:"tn", de:"Phương trình $x^2-2(m-1)x+m^2=0$ có nghiệm kép khi:", opts:["$m=\\dfrac12$","$m=-\\dfrac12$","$m=1$","$m=2$"], dap:0,
     giai:"$\\Delta'=(m-1)^2-m^2=-2m+1$. Nghiệm kép khi $\\Delta'=0\\Leftrightarrow m=\\dfrac12$."},
    {loai:"dien", de:"Gọi $x_1,x_2$ là hai nghiệm của $x^2-6x+4=0$. Tính $x_1^2+x_2^2$.", dap:["28"],
     giai:"Vi-ét: $x_1+x_2=6$, $x_1x_2=4$. Vậy $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=36-8=28$."},
    {loai:"tn", de:"Tổng hai nghiệm của phương trình $3x^2+5x-2=0$ bằng:", opts:["$\\dfrac53$","$-\\dfrac53$","$-\\dfrac23$","$\\dfrac23$"], dap:1,
     giai:"$x_1+x_2=-\\dfrac{b}{a}=-\\dfrac53$."},
    {loai:"dien", de:"Tìm $m$ để $x^2+mx+9=0$ có nghiệm kép dương.", dap:["-6"],
     giai:"$\\Delta=m^2-36=0\\Rightarrow m=\\pm6$. Nghiệm kép $x=-\\dfrac m2>0$ nên $m<0$, chọn $m=-6$."},
    {loai:"tn", de:"Phương trình $x^4-5x^2+4=0$ có bao nhiêu nghiệm thực?", opts:["$2$","$3$","$4$","Vô nghiệm"], dap:2,
     giai:"Đặt $t=x^2\\ge 0$: $t^2-5t+4=0$ cho $t=1$ hoặc $t=4$, suy ra $x=\\pm1;\\pm2$ — bốn nghiệm."},
    {loai:"dien", de:"Parabol $y=x^2$ cắt đường thẳng $y=2x+3$ tại hai điểm có hoành độ $x_1<x_2$. Tính $x_2-x_1$.", dap:["4"],
     giai:"Phương trình hoành độ giao điểm: $x^2-2x-3=0$ cho $x=-1$ và $x=3$, hiệu bằng $4$."},
    {loai:"tn", de:"Hệ $\\begin{cases}x+y=5\\\\ xy=6\\end{cases}$ có nghiệm là:", opts:["$(2;3)$ và $(3;2)$","$(1;4)$ và $(4;1)$","$(-2;-3)$","Vô nghiệm"], dap:0,
     giai:"$x,y$ là nghiệm của $t^2-5t+6=0$, tức $t=2$ hoặc $t=3$."},
    {loai:"dien", de:"Mảnh vườn hình chữ nhật có chu vi $34$ m và diện tích $70$ m². Chiều dài mảnh vườn bằng bao nhiêu mét?", dap:["10"],
     giai:"Nửa chu vi $17$ nên hai kích thước là nghiệm của $t^2-17t+70=0$, cho $t=7$ và $t=10$. Chiều dài là $10$ m."}
  ]
},
{
  id:"d9-duong-tron", ten:"Hình học: đường tròn", lop:"Lớp 9", chuDe:"Hình học", phut:25,
  cau:[
    {loai:"tn", de:"Cho đường tròn $(O;5\\text{ cm})$ và dây $AB=8$ cm. Khoảng cách từ $O$ đến $AB$ bằng:", opts:["$3$ cm","$4$ cm","$6$ cm","$\\sqrt{41}$ cm"], dap:0,
     giai:"Hạ $OH\\perp AB$ thì $H$ là trung điểm $AB$, $HA=4$. Vậy $OH=\\sqrt{5^2-4^2}=3$ cm."},
    {loai:"dien", de:"Góc nội tiếp chắn nửa đường tròn có số đo bằng bao nhiêu độ?", dap:["90","90 độ"],
     giai:"Góc nội tiếp bằng nửa cung bị chắn; cung nửa đường tròn là $180^\\circ$ nên góc bằng $90^\\circ$."},
    {loai:"tn", de:"Tứ giác $ABCD$ nội tiếp đường tròn có $\\widehat{A}=70^\\circ$. Số đo $\\widehat{C}$ là:", opts:["$20^\\circ$","$70^\\circ$","$110^\\circ$","$140^\\circ$"], dap:2,
     giai:"Hai góc đối của tứ giác nội tiếp bù nhau: $\\widehat C=180^\\circ-70^\\circ=110^\\circ$."},
    {loai:"dien", de:"Hai tiếp tuyến tại $A$ và $B$ của $(O)$ cắt nhau tại $M$, biết $\\widehat{AMB}=60^\\circ$. Tính $\\widehat{AOB}$ (đơn vị độ).", dap:["120","120 độ"],
     giai:"$MAOB$ có $\\widehat{OAM}=\\widehat{OBM}=90^\\circ$, tổng bốn góc bằng $360^\\circ$ nên $\\widehat{AOB}=360-90-90-60=120^\\circ$."},
    {loai:"tn", de:"Độ dài cung $60^\\circ$ của đường tròn bán kính $6$ cm là:", opts:["$\\pi$ cm","$2\\pi$ cm","$3\\pi$ cm","$6\\pi$ cm"], dap:1,
     giai:"$l=\\dfrac{\\pi Rn}{180}=\\dfrac{\\pi\\cdot6\\cdot60}{180}=2\\pi$ cm."},
    {loai:"dien", de:"Hình quạt tròn có bán kính $4$ cm và góc ở tâm $90^\\circ$. Diện tích hình quạt bằng $k\\pi$ cm². Tìm $k$.", dap:["4"],
     giai:"$S=\\dfrac{\\pi R^2 n}{360}=\\dfrac{\\pi\\cdot16\\cdot90}{360}=4\\pi$ nên $k=4$."},
    {loai:"tn", de:"Cho $(O;R)$ và điểm $M$ ngoài đường tròn với $OM=2R$. Tiếp tuyến $MA$ ($A$ là tiếp điểm) có độ dài:", opts:["$R$","$R\\sqrt2$","$R\\sqrt3$","$2R$"], dap:2,
     giai:"Tam giác $OAM$ vuông tại $A$: $MA=\\sqrt{(2R)^2-R^2}=R\\sqrt3$."},
    {loai:"dien", de:"Tam giác $ABC$ vuông tại $A$ có $AB=6$ cm, $AC=8$ cm. Bán kính đường tròn ngoại tiếp tam giác bằng bao nhiêu cm?", dap:["5"],
     giai:"$BC=\\sqrt{6^2+8^2}=10$. Tâm đường tròn ngoại tiếp là trung điểm cạnh huyền nên $R=\\dfrac{BC}{2}=5$ cm."}
  ]
},
{
  id:"d8-hang-dang-thuc", ten:"Hằng đẳng thức và phân thức", lop:"Lớp 8", chuDe:"Đại số", phut:20,
  cau:[
    {loai:"tn", de:"Khai triển $(x-3)^2$ ta được:", opts:["$x^2-9$","$x^2-6x+9$","$x^2+6x+9$","$x^2-3x+9$"], dap:1,
     giai:"$(a-b)^2=a^2-2ab+b^2$ nên $(x-3)^2=x^2-6x+9$."},
    {loai:"dien", de:"Tính nhanh $101^2-99^2$.", dap:["400"],
     giai:"$a^2-b^2=(a-b)(a+b)=2\\cdot200=400$."},
    {loai:"tn", de:"Phân tích $x^2-4x+4-y^2$ thành nhân tử:", opts:["$(x-2-y)(x-2+y)$","$(x-2)(x+2)-y^2$","$(x-y)^2-4$","$(x+2-y)(x+2+y)$"], dap:0,
     giai:"Nhóm thành $(x-2)^2-y^2$ rồi dùng hiệu hai bình phương."},
    {loai:"dien", de:"Phân thức $\\dfrac{x+1}{x-5}$ xác định khi $x$ khác giá trị nào?", dap:["5"],
     giai:"Mẫu phải khác $0$: $x-5\\ne0\\Leftrightarrow x\\ne5$."},
    {loai:"tn", de:"Rút gọn $\\dfrac{x^2-1}{x+1}$ với $x\\ne-1$:", opts:["$x+1$","$x-1$","$x^2-1$","$1$"], dap:1,
     giai:"$x^2-1=(x-1)(x+1)$, rút gọn với mẫu $x+1$ còn $x-1$."},
    {loai:"dien", de:"Biết $x+y=7$ và $xy=10$. Tính $x^2+y^2$.", dap:["29"],
     giai:"$x^2+y^2=(x+y)^2-2xy=49-20=29$."},
    {loai:"tn", de:"Khai triển $(a+b)^3$ bằng:", opts:["$a^3+b^3$","$a^3+3ab+b^3$","$a^3+3a^2b+3ab^2+b^3$","$a^3-3a^2b+3ab^2-b^3$"], dap:2,
     giai:"Hằng đẳng thức lập phương của một tổng."},
    {loai:"dien", de:"Giải $(x-2)(x+5)=0$ và cho biết nghiệm dương.", dap:["2"],
     giai:"Tích bằng $0$ khi một thừa số bằng $0$: $x=2$ hoặc $x=-5$. Nghiệm dương là $2$."}
  ]
}
];

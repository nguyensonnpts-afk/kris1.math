# Thai Son 's class

Web luyện đề Toán cho lớp gia sư. Một trang HTML tĩnh, không framework, không bước build,
chạy miễn phí trên GitHub Pages. Dữ liệu lưu ngay trên máy người dùng bằng `localStorage`.

## Kho đề

Đề trong `data/de.js` **chép từ đề thật của các trường Hà Nội**, tải từ
[thcs.toanmath.com](https://thcs.toanmath.com/), không có câu nào tự nghĩ ra.
Đáp án và lời giải bám theo hướng dẫn chấm đi kèm đề gốc. Mỗi đề ghi rõ nguồn ở
trường `nguon` và nguồn đó hiện ngay dưới tên đề trên web.

| Đề | Nguồn |
| --- | --- |
| Khảo sát tháng 12 | THCS Trưng Vương, Hà Nội — năm học 2026 – 2027, thi 03/12/2026 |
| Khảo sát tháng 11 | THCS Giảng Võ, Hà Nội — năm học 2026 – 2027, thi 28/11/2026 |
| Thi thử vào 10 lần 1 | THCS Chương Mỹ 1, Hà Nội — năm học 2027 – 2028, thi 10/2026 |
| Giữa kì 2 | THCS Nghĩa Tân, Hà Nội — năm học 2025 – 2026 |
| Cuối kì 2 | THCS Ngô Gia Tự, Hà Nội — năm học 2025 – 2026, thi 07/04/2026 |
| Cuối kì 2 | THCS Hát Môn, Hà Nội — năm học 2025 – 2026, đề chính thức |

Cả sáu đề theo đúng form Hà Nội: 5 bài, từ thống kê — xác suất, rút gọn biểu thức,
lập phương trình, hình tròn, hình trụ — nón — cầu, đến bài tối ưu cuối đề.
Đây cũng là cấu trúc Sở GD&ĐT Hà Nội hướng dẫn cho năm học 2026 – 2027:
Câu I rút gọn biểu thức chứa căn (2,0đ) · Câu II phương trình, bất phương trình và
bài toán lập hệ (2,0đ) · Câu III hình học thực tiễn (2,0đ) · Câu IV hình học phẳng
(3,5đ) · Câu V bất đẳng thức, giá trị lớn nhất — nhỏ nhất (0,5đ).

Hai đề khảo sát là của **đúng năm học em đang học**. Đề Trưng Vương có kèm biểu điểm
chính thức của trường. Đề Giảng Võ được thcs.toanmath.com gõ lại từ ảnh chụp và lời
giải kèm theo do AI soạn, nên lời giải trong kho đã được kiểm tra lại và viết lại —
điều này ghi rõ trong trường `nguon` của đề.

Hai chỗ phải thay đổi so với đề gốc, đã ghi rõ trong file:

- Câu nào bắt đọc số liệu từ biểu đồ in kèm thì số liệu của biểu đồ được chép thẳng
  vào đề bài (đúng số của đề gốc, lấy từ hướng dẫn chấm), và câu đó ghi
  "theo biểu đồ của đề gốc".
- Câu chứng minh (`loai:"tuluan"`) web không chấm máy được: học sinh làm ra giấy,
  đọc lời giải rồi tự chấm Đúng / Chưa đúng; gia sư chấm lại được bất cứ lúc nào.

## Làm được gì

**Học sinh**

- Chọn tên để vào, không cần mật khẩu.
- Bốn mục: Luyện đề, Chuyên đề, Kết quả, Thống kê.
- Làm đề có đồng hồ đếm ngược, thanh tiến độ và bảng số câu.
- Bài làm dở được giữ lại, mở ra là làm tiếp.
- Nộp bài thì chấm ngay, cho điểm trên thang 10 và hiện lời giải từng câu.
- Luyện riêng từng chuyên đề, không tính giờ, trả lời xong thấy ngay lời giải.
- Mở bài giảng của chuyên đề để đọc lại lý thuyết và ví dụ mẫu, kèm liên kết tới
  tài liệu chuyên đề đầy đủ trên thcs.toanmath.com khi cần thêm bài tập.
- Thống kê: tỉ lệ đúng từng chuyên đề, biểu đồ điểm các đề gần đây, gợi ý nên ôn thêm gì.

**Gia sư** (vào bằng mã PIN, mặc định `1234`)

- Bảng điểm cả lớp: số bài, điểm trung bình, điểm cao nhất của từng học sinh.
- **Điểm yếu**: từng em yếu chuyên đề nào (có thanh tỉ lệ), và câu nào cả lớp hay sai
  nhất — kèm tên những em sai câu đó.
- **Giáo trình**: 5 chương, 15 bài (Bài 18 – Bài 32) bám đúng mục lục sách giáo khoa
  **Toán 9 Kết nối tri thức với cuộc sống, tập 2**. Bấm một bài là vào chế độ
  **trình chiếu** toàn màn hình: chữ to đọc được từ cuối lớp, mỗi chương một tông màu,
  chuyển slide bằng `←` `→` hoặc phím cách, `Esc` để thoát. Mỗi bài gồm các slide mở đầu,
  lý thuyết, ghi nhớ, ví dụ mẫu, luyện tại lớp và lỗi hay mắc. Ví dụ lấy từ đề thật
  của các trường Hà Nội đã nạp trong kho. Nội dung do gia sư soạn theo chuẩn kiến thức
  của sách, không chép nguyên văn sách giáo khoa.
- **Bài giảng**: lý thuyết, công thức, ví dụ mẫu và lỗi hay mắc của từng chuyên đề
  ôn thi, gắn với thống kê điểm yếu. Ví dụ đều lấy từ đề thật đã nạp.
- **Sửa câu ngay trên web**: đổi đề bài, phương án, đáp án, lời giải, nhãn chuyên đề.
  Sửa câu của đề mẫu sẽ tạo một bản riêng của lớp, đề gốc trong `data/de.js` giữ nguyên.
- Chấm tay câu tự luận trong bài học sinh đã nộp, điểm tự tính lại.
- Xem lại bài làm của bất kỳ lượt nào, xem toàn bộ đề kèm đáp án và lời giải.
- Soạn đề mới ngay trên web.
- Sao lưu và khôi phục dữ liệu để chuyển sang máy khác.
- Đổi PIN, xoá học sinh, xoá đề tự soạn.

Có cả chế độ nền sáng / tối, hiệu ứng hiện dần khi cuộn, chuyển trang bằng View Transitions,
và tôn trọng `prefers-reduced-motion`. Cài được lên màn hình chính như một app (PWA).

## Màu và chuyển động

Cả web dùng một bộ quy ước, sửa ở khối `:root` trong `index.html` là đổi được hết.

**Màu chuyên đề** — tám màu `--h1`…`--h8`, đã hạ độ rực cho hợp tông kem – xanh rêu
của web, mọi màu cùng một độ đậm nhạt nên không màu nào nhảy lên trước màu nào.
Hàm `mauCD()` xếp tên tất cả chuyên đề theo thứ tự chữ cái rồi chia đều tám màu, nên
bảng màu trải rộng chứ không dồn vào vài màu; cùng một kho đề thì mọi máy cho ra
cùng một màu. Màu này chỉ để **nhận biết** chuyên đề: ô chữ cái đầu trên thẻ, vạch
mảnh mép trên, chip số câu.

**Màu mức làm được** — `vungDiem()` chia bốn mức: giỏi từ 8, khá từ 6,5, đạt từ 5,
còn lại là yếu. Dùng cho mọi chỗ nói "làm tốt hay kém": vòng điểm ở màn xem lại,
huy hiệu điểm trong bảng kết quả, thanh tỉ lệ và số phần trăm ở Thống kê, cột biểu đồ
điểm. Tách bạch như vậy để nhìn thanh là biết cần ôn thêm chỗ nào, không lẫn với
màu nhận biết chuyên đề.

**Nút bấm** giữ một màu chung cho cả web, không nhuộm theo chuyên đề, để học sinh
nhìn là biết đâu là nút chính.

**Chuyển động** — một đường cong `--ease` dùng cho gần hết mọi thứ, thêm `--ease-ra`
cho cái gì xuất hiện và `--ease-vao` cho cái gì biến đi; ba mốc thời gian
`--t-nhanh` 150ms (di chuột, bấm), `--t-vua` 280ms (thẻ, đổi trạng thái),
`--t-cham` 460ms (chuyển màn, hiện nội dung). Không nảy quá đà. Máy nào bật
"giảm chuyển động" thì tắt hết.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Toàn bộ giao diện, CSS và logic |
| `data/de.js` | Kho đề (chép từ đề thật Hà Nội), gán vào `window.DE_TOAN` |
| `data/baigiang.js` | Bài giảng từng chuyên đề, gán vào `window.BAI_GIANG` |
| `data/giaotrinh.js` | Giáo trình trình chiếu theo SGK, gán vào `window.GIAO_TRINH` |
| `assets/sync.js` | Đồng bộ nhiều máy qua Firestore |
| `assets/firebase-config.js` | Cấu hình Firebase, để trống thì tắt đồng bộ |
| `firestore.rules` | Luật bảo mật, dán vào Firebase console |
| `sw.js` | Service worker, cho phép mở web khi mất mạng |
| `manifest.webmanifest` | Thông tin app để cài lên màn hình chính |
| `assets/icons/` | Icon app |

Thư viện duy nhất tải từ ngoài là [KaTeX](https://katex.org/) 0.16.9 (hiển thị công thức)
và font Be Vietnam Pro từ Google Fonts.

## Chạy thử trên máy

Mở thẳng `index.html` bằng trình duyệt cũng xem được, nhưng service worker chỉ chạy khi
có máy chủ. Cách gọn nhất:

```bash
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000`.

## Đưa lên GitHub Pages

1. Đẩy toàn bộ thư mục này lên nhánh `main` của repo.
2. Vào **Settings → Pages**, phần **Source** chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
3. Đợi khoảng một phút, web chạy ở `https://<tên tài khoản>.github.io/<tên repo>/`.

Mỗi lần đẩy lên `main` là web tự cập nhật.

## Thêm đề mới

Có hai cách.

**Cách 1 — soạn ngay trên web.** Vào trang gia sư, mục *Soạn đề mới*. Đề soạn kiểu này chỉ
nằm trên máy đang dùng; muốn đưa sang máy khác thì dùng mục *Sao lưu*.

**Cách 2 — sửa `data/de.js`.** Đề thêm kiểu này có sẵn cho mọi máy. Mỗi đề là một khối:

```js
{
  id:"d9-vi-du",            // không trùng với đề khác
  ten:"Ôn tập chương 3",
  lop:"Lớp 9",
  chuDe:"Đại số",
  phut:25,
  cau:[
    { loai:"tn",   de:"Nghiệm của $x^2=9$ là:",
      opts:["$3$","$-3$","$3$ và $-3$","$0$"], dap:2,   // dap tính từ 0
      giai:"Bình phương của $3$ và $-3$ đều bằng $9$." },

    { loai:"dien", de:"Tính $2^5$.",
      dap:["32"],                                        // nhiều cách viết thì thêm vào mảng
      giai:"Nhân $2$ với chính nó 5 lần." }
  ]
}
```

Công thức đặt giữa hai dấu `$`. Trong chuỗi JavaScript phải viết `\\` thay cho `\`,
ví dụ `$\\sqrt{x}$`.

Câu điền được chấm sau khi bỏ khoảng trắng, bỏ phân biệt hoa thường, đổi dấu phẩy thành
dấu chấm và bỏ đuôi `độ`, `cm`, `m`. Nên vẫn liệt kê sẵn vài cách viết trong `dap`.

**Sửa xong nhớ tăng số phiên bản cache trong `sw.js`** (`lt-toan-v1` → `lt-toan-v2`),
nếu không máy học sinh vẫn hiện bản cũ.

## Bật đồng bộ nhiều máy (Firebase)

Chưa bật thì mỗi máy giữ một kho riêng. Bật rồi thì học sinh làm đề ở nhà xong,
gia sư mở máy nào cũng thấy điểm. Gói miễn phí của Firebase thừa sức cho một lớp.

1. Vào [console.firebase.google.com](https://console.firebase.google.com), **Add project**,
   đặt tên, tắt Google Analytics cho gọn.
2. **Build → Firestore Database → Create database**, chọn **Start in production mode**,
   vùng **asia-southeast1 (Singapore)**.
3. Sang thẻ **Rules**, dán đè toàn bộ nội dung `firestore.rules` ở thư mục gốc repo này,
   bấm **Publish**.
4. Bánh răng **Project settings → General**, cuộn xuống *Your apps*, bấm biểu tượng `</>`
   (Web), đặt tên bất kỳ, **Register app**.
5. Chép khối `firebaseConfig` nó hiện ra, dán vào `assets/firebase-config.js`
   (trong file đã có mẫu sẵn), xoá dòng `window.FB_CONFIG = null;`.
6. Push lên `main`. Xong — thanh trên sẽ hiện chấm xanh *Đã đồng bộ*.

Cách dữ liệu nằm trên Firestore:

| Tài liệu | Chứa gì |
| --- | --- |
| `ktoan/lop` | Đề gia sư tự soạn, và danh sách id đã xoá |
| `ktoan_hs/{mã hs}` | Một học sinh kèm toàn bộ bài em ấy đã làm |

**Không bao giờ gửi lên:** bài đang làm dở, mã PIN, cài đặt nền sáng/tối. Đó là
chuyện riêng của từng máy.

**Khi hai máy cùng sửa:** bài đã nộp thì không đổi nữa nên chỉ việc gộp theo id;
học sinh và đề thì bản có mốc `sua` mới hơn thắng; mục đã xoá được ghi id vào
"bia mộ" để máy khác xoá theo chứ không sống lại.

**Giới hạn đã tính sẵn:** mỗi tài liệu dưới 900 KB (Firestore chặn ở 1 MB), tối đa
20 lần ghi mỗi phút cho mỗi tài liệu, gom thay đổi 1,2 giây rồi mới ghi một lần.

## Giới hạn cần biết

- Chưa có đăng nhập thật. Học sinh vào bằng tên, gia sư bằng PIN. Ai mở được link cũng
  dùng được web, nên đừng lưu thông tin nhạy cảm.
- **Nếu bật Firestore thì điều trên nặng hơn:** ai biết link cũng đọc và ghi được điểm
  của cả lớp. Muốn chặt hơn phải thêm Firebase Authentication.
- Chưa bật Firestore thì dữ liệu chỉ nằm trên máy đang dùng. Chuyển bằng mục
  *Sao lưu* trong trang gia sư.
- Xoá dữ liệu duyệt web của trình duyệt sẽ xoá luôn điểm đã lưu trên máy đó.

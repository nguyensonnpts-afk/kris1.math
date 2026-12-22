# Luyện đề Toán

Web luyện đề Toán cho lớp gia sư. Một trang HTML tĩnh, không framework, không bước build,
chạy miễn phí trên GitHub Pages. Dữ liệu lưu ngay trên máy người dùng bằng `localStorage`.

## Làm được gì

**Học sinh**

- Chọn tên để vào, không cần mật khẩu.
- Làm đề có đồng hồ đếm ngược, thanh tiến độ và bảng số câu.
- Bài làm dở được giữ lại, mở ra là làm tiếp.
- Nộp bài thì chấm ngay, cho điểm trên thang 10 và hiện lời giải từng câu.
- Trang "Kết quả của tôi": số bài, điểm trung bình, điểm cao nhất, lịch sử từng lượt.

**Gia sư** (vào bằng mã PIN, mặc định `1234`)

- Bảng điểm cả lớp: số bài, điểm trung bình, điểm cao nhất của từng học sinh.
- Xem lại bài làm của bất kỳ lượt nào.
- Xem toàn bộ đề kèm đáp án và lời giải.
- Soạn đề mới ngay trên web.
- Sao lưu và khôi phục dữ liệu để chuyển sang máy khác.
- Đổi PIN, xoá học sinh, xoá đề tự soạn.

Có cả chế độ nền sáng / tối, hiệu ứng hiện dần khi cuộn, chuyển trang bằng View Transitions,
và tôn trọng `prefers-reduced-motion`. Cài được lên màn hình chính như một app (PWA).

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Toàn bộ giao diện, CSS và logic |
| `data/de.js` | Kho đề, gán vào `window.DE_TOAN` |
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

## Giới hạn cần biết

- Chưa có đăng nhập thật. Học sinh vào bằng tên, gia sư bằng PIN. Ai mở được link cũng
  dùng được web, nên đừng lưu thông tin nhạy cảm.
- Dữ liệu chỉ nằm trên máy đang dùng, không tự đồng bộ giữa các máy. Chuyển bằng mục
  *Sao lưu* trong trang gia sư.
- Xoá dữ liệu duyệt web của trình duyệt sẽ xoá luôn điểm đã lưu. Nên sao lưu định kỳ.

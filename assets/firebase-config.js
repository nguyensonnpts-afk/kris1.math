/* Cấu hình Firebase.
   Chưa điền thì web vẫn chạy bình thường, chỉ là mỗi máy giữ dữ liệu riêng.

   Cách lấy:
   1. Vào console.firebase.google.com, tạo project (tắt Google Analytics cho gọn).
   2. Build > Firestore Database > Create database > Start in production mode,
      chọn vùng asia-southeast1 (Singapore).
   3. Rules > dán nội dung file firestore.rules ở thư mục gốc > Publish.
   4. Project settings (bánh răng) > General > cuộn xuống "Your apps"
      > bấm biểu tượng </> (Web) > đặt tên bất kỳ > Register app.
   5. Chép phần firebaseConfig nó hiện ra, dán đè vào bên dưới, rồi push lên GitHub.

   Các giá trị này không phải mật khẩu, lộ ra ngoài là bình thường —
   Firestore chặn hay cho phép là dựa vào firestore.rules. */

window.FB_CONFIG = null;

/* Sau khi dán, phần này trông như sau (nhớ xoá dòng null ở trên):

window.FB_CONFIG = {
  apiKey: "AIza...",
  authDomain: "ten-project.firebaseapp.com",
  projectId: "ten-project",
  storageBucket: "ten-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

*/

/* Cấu hình Firebase của project "toan bao linh".

   Mấy giá trị này KHÔNG phải mật khẩu. Firebase vốn thiết kế để chúng nằm
   công khai trong trang web; ai chặn được hay không là do firestore.rules
   quyết định, không phải do giấu apiKey.

   Đặt lại window.FB_CONFIG = null là tắt đồng bộ, web quay về chỉ dùng
   localStorage của từng máy.

   Muốn đổi sang project Firebase khác:
   console.firebase.google.com > Settings > General > cuộn xuống Your apps
   > bấm thẻ app > Config, rồi chép đè khối bên dưới. */

window.FB_CONFIG = {
  apiKey: "AIzaSyDlQFRN1FnOXmyg_O2O1_-O56HPDgSYqVs",
  authDomain: "toan-bao-linh.firebaseapp.com",
  projectId: "toan-bao-linh",
  storageBucket: "toan-bao-linh.firebasestorage.app",
  messagingSenderId: "237815806572",
  appId: "1:237815806572:web:10f2d78ae1b2ea9614f649"
};

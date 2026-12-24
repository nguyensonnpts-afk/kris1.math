/* Service worker: cho phép mở web khi mất mạng.
   QUAN TRỌNG: mỗi lần sửa một file trong data/ hoặc index.html phải tăng
   số ở CACHE (v10 -> v11 ...), nếu không học sinh vẫn thấy bản cũ. */
const CACHE = "lt-toan-v11";
const COT_LOI = [
  "./",
  "./index.html",
  "./data/de.js",
  "./data/baigiang.js",
  "./data/giaotrinh.js",
  "./assets/firebase-config.js",
  "./assets/sync.js",
  "./manifest.webmanifest"
];

/* Chỉ cache mấy nơi này. Mọi địa chỉ khác để trình duyệt tự lo —
   quan trọng nhất là firestore.googleapis.com: đó là kênh đồng bộ,
   đụng vào là hỏng. */
const NGOAI = [
  "https://fonts.googleapis.com/",
  "https://fonts.gstatic.com/",
  "https://cdnjs.cloudflare.com/",
  "https://www.gstatic.com/firebasejs/"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(COT_LOI)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const cungNha = url.origin === location.origin;

  if (!cungNha && !NGOAI.some(p => req.url.startsWith(p))) return;

  // Trang và script của mình: lấy từ mạng trước để luôn thấy bản mới,
  // hỏng mạng thì dùng bản đã lưu.
  if (cungNha) {
    e.respondWith(
      fetch(req)
        .then(res => {
          const ban = res.clone();
          caches.open(CACHE).then(c => c.put(req, ban));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  // Font, KaTeX, SDK Firebase: lấy từ cache trước, nền tự làm mới.
  e.respondWith(
    caches.match(req).then(da => {
      const mang = fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const ban = res.clone();
            caches.open(CACHE).then(c => c.put(req, ban));
          }
          return res;
        })
        .catch(() => da);
      return da || mang;
    })
  );
});

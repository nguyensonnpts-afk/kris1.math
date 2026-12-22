/* Service worker: cho phép mở web khi mất mạng.
   QUAN TRỌNG: mỗi lần sửa data/de.js hoặc index.html phải tăng số ở CACHE
   (lt-toan-v1 -> lt-toan-v2 ...), nếu không học sinh vẫn thấy bản cũ. */
const CACHE = "lt-toan-v1";
const COT_LOI = [
  "./",
  "./index.html",
  "./data/de.js",
  "./manifest.webmanifest"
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

  // Trang và dữ liệu đề: lấy từ mạng trước để luôn thấy bản mới, hỏng thì dùng cache.
  const laTrang = req.mode === "navigate" || /\.(html|js)(\?|$)/.test(new URL(req.url).pathname);
  if (laTrang && new URL(req.url).origin === location.origin) {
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

  // Font và KaTeX: lấy từ cache trước, nền tự làm mới.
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

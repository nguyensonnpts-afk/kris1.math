/* Đồng bộ dữ liệu lớp qua Firebase Firestore.

   Chưa điền assets/firebase-config.js thì file này không làm gì cả,
   web chạy y như cũ với localStorage.

   Cách chia dữ liệu trên Firestore:
     ktoan/lop        — đề gia sư tự soạn, và danh sách id đã xoá ("bia mộ")
     ktoan_hs/{mã hs} — hồ sơ một học sinh kèm toàn bộ bài em ấy đã làm

   Không bao giờ gửi lên: bài đang làm dở, mã PIN, cài đặt nền sáng/tối.
   Những thứ đó chỉ của riêng máy đang dùng.

   Cách gộp khi hai máy cùng sửa:
     - Bài đã làm: không bao giờ đổi sau khi nộp, nên chỉ việc gộp theo id.
     - Học sinh và đề: bản nào có mốc `sua` mới hơn thì thắng.
     - Đã xoá: ghi id vào bia mộ để máy khác xoá theo, không bị "sống lại". */
(function(){
  "use strict";

  var CFG = window.FB_CONFIG, APP = window.SYNC_APP;
  if(!CFG || !CFG.projectId || !APP) return;

  var VER  = "10.12.2", BASE = "https://www.gstatic.com/firebasejs/" + VER + "/";
  var COL  = "ktoan", CDOC = "lop", HCOL = "ktoan_hs";
  var DOI  = 1200;        // gom các thay đổi 1,2 giây rồi mới ghi một lần
  var THU  = 30000;       // thử kết nối lại mỗi 30 giây khi hỏng
  var CO   = 900 * 1024;  // Firestore chặn tài liệu quá 1 MB, mình dừng sớm ở 900 KB
  var GHI  = 20;          // tối đa 20 lần ghi mỗi phút cho mỗi tài liệu

  var F = null, db = null, hen = 0, daSan = false, dangGhi = false;
  var demGhi = {};        // đếm số lần ghi gần đây, theo tài liệu
  var boNghe = [];

  function bao(chu, loai){ try{ APP.trangThai(chu, loai); }catch(e){} }

  /* ---- chặn ghi quá dày, tránh vòng lặp ghi vô tận ---- */
  function quaDay(khoa){
    var gio = Date.now(), d = demGhi[khoa] || [];
    d = d.filter(function(t){ return gio - t < 60000; });
    if(d.length >= GHI){ demGhi[khoa] = d; return true; }
    d.push(gio); demGhi[khoa] = d; return false;
  }

  function quaTo(obj){
    try{ return JSON.stringify(obj).length > CO; }catch(e){ return true; }
  }

  function ghiDoc(khoa, ref, data){
    if(quaDay(khoa)){ console.warn("sync: ghi quá dày, bỏ lượt " + khoa); return Promise.resolve(); }
    if(quaTo(data)){
      console.warn("sync: " + khoa + " quá lớn, không gửi");
      bao("Dữ liệu quá lớn, chưa gửi được", "loi");
      return Promise.resolve();
    }
    return F.setDoc(ref, data, { merge: false });
  }

  /* ---- gửi lên ---- */
  function gui(){
    if(!db || dangGhi) return;
    dangGhi = true;
    var S = APP.doc(), viec = [];

    var bia = S.bia || {};
    viec.push(ghiDoc("lop", F.doc(db, COL, CDOC), {
      decks: S.decks || [],
      bia: { hocsinh: bia.hocsinh || [], decks: bia.decks || [] },
      sua: Date.now()
    }));

    (S.hocsinh || []).forEach(function(h){
      var bai = (S.lanlam || []).filter(function(l){ return l.hsId === h.id; });
      viec.push(ghiDoc("hs:" + h.id, F.doc(db, HCOL, h.id), {
        id: h.id, ten: h.ten, at: h.at || 0, sua: h.sua || h.at || 0, lanlam: bai
      }));
    });

    bao("Đang lưu…", "cho");
    Promise.all(viec).then(function(){
      bao("Đã đồng bộ", "ok");
    }).catch(function(e){
      console.warn("sync: lỗi ghi", e);
      bao("Chưa gửi được, sẽ thử lại", "loi");
    }).then(function(){ dangGhi = false; });
  }

  function hoan(){
    if(!db) return;
    clearTimeout(hen);
    hen = setTimeout(gui, DOI);
  }

  /* ---- nhận về và gộp ---- */
  function gopDanhSach(cuc, xa, moc){
    var theoId = {};
    (cuc || []).forEach(function(x){ theoId[x.id] = x; });
    (xa || []).forEach(function(x){
      var co = theoId[x.id];
      if(!co || (moc(x) > moc(co))) theoId[x.id] = x;
    });
    return Object.keys(theoId).map(function(k){ return theoId[k]; });
  }

  function nhanLop(d){
    if(!d) return;
    var S = APP.doc();
    S.bia = S.bia || {};
    ["hocsinh", "decks"].forEach(function(k){
      var cu = S.bia[k] || [], moi = (d.bia && d.bia[k]) || [];
      S.bia[k] = Object.keys(cu.concat(moi).reduce(function(a, id){ a[id] = 1; return a; }, {}));
    });
    S.decks = gopDanhSach(S.decks, d.decks, function(x){ return x.sua || 0; });
    donBia(S);
    APP.ghi(S);
  }

  function nhanHS(ds){
    var S = APP.doc(), hs = S.hocsinh || [], bai = S.lanlam || [];
    ds.forEach(function(d){
      if(!d || !d.id) return;
      hs = gopDanhSach(hs, [{ id: d.id, ten: d.ten, at: d.at, sua: d.sua || d.at || 0 }],
                       function(x){ return x.sua || x.at || 0; });
      bai = gopDanhSach(bai, d.lanlam || [], function(x){ return x.at || 0; });
    });
    S.hocsinh = hs; S.lanlam = bai;
    donBia(S);
    APP.ghi(S);
  }

  function donBia(S){
    var b = S.bia || {};
    var chetHS = {}, chetDe = {};
    (b.hocsinh || []).forEach(function(id){ chetHS[id] = 1; });
    (b.decks  || []).forEach(function(id){ chetDe[id] = 1; });
    S.hocsinh = (S.hocsinh || []).filter(function(h){ return !chetHS[h.id]; });
    S.lanlam  = (S.lanlam  || []).filter(function(l){ return !chetHS[l.hsId]; });
    S.decks   = (S.decks   || []).filter(function(d){ return !chetDe[d.id]; });
  }

  /* ---- xoá: ghi bia mộ rồi xoá luôn tài liệu trên Firestore ---- */
  function chonBia(loai, id){
    var S = APP.doc();
    S.bia = S.bia || {};
    S.bia[loai] = S.bia[loai] || [];
    if(S.bia[loai].indexOf(id) < 0) S.bia[loai].push(id);
    APP.ghi(S);
    if(db && loai === "hocsinh"){
      F.deleteDoc(F.doc(db, HCOL, id)).catch(function(e){ console.warn("sync: lỗi xoá", e); });
    }
    hoan();
  }

  /* ---- khởi động ---- */
  function batDau(){
    if(daSan) return;
    daSan = true;
    bao("Đang kết nối…", "cho");
    Promise.all([
      import(BASE + "firebase-app.js"),
      import(BASE + "firebase-firestore.js")
    ]).then(function(m){
      var app = m[0].initializeApp(CFG);
      F = m[1];
      db = F.getFirestore(app);

      boNghe.push(F.onSnapshot(F.doc(db, COL, CDOC), function(snap){
        if(snap.exists()) nhanLop(snap.data());
        bao("Đã đồng bộ", "ok");
      }, loi));

      boNghe.push(F.onSnapshot(F.collection(db, HCOL), function(snap){
        var ds = []; snap.forEach(function(d){ ds.push(d.data()); });
        nhanHS(ds);
        bao("Đã đồng bộ", "ok");
      }, loi));

      hoan(); // đẩy dữ liệu đang có trên máy này lên lần đầu
    }).catch(function(e){
      console.warn("sync: không nạp được Firebase", e);
      bao("Ngoại tuyến", "loi");
      daSan = false;
    });
  }

  function loi(e){
    console.warn("sync: mất kết nối", e);
    bao("Ngoại tuyến", "loi");
  }

  window.SYNC = {
    day: hoan,
    xoaHocSinh: function(id){ chonBia("hocsinh", id); },
    xoaDe:      function(id){ chonBia("decks", id); },
    bat: !!CFG
  };

  batDau();
  addEventListener("online", function(){ daSan ? hoan() : batDau(); });
  addEventListener("visibilitychange", function(){ if(!document.hidden) daSan ? hoan() : batDau(); });
  setInterval(function(){ if(navigator.onLine){ daSan ? hoan() : batDau(); } }, THU);
})();

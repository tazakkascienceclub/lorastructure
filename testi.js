/* Testimoni: pengunjung mengirim testimoni tulisan atau video ke Supabase (lihat backend.js).
   Kiriman baru berstatus 'menunggu' dan baru tampil setelah admin mengubahnya menjadi 'disetujui'. */
(function () {
  var I = window.I18N;
  var MAXB = 15 * 1024 * 1024, MAXS = 60;
  var ROLES = ['peserta', 'juri', 'guru', 'santri', 'tamu'];
  var T = {
    id: { title: 'Testimoni', lead: 'Bagikan kesan Anda setelah melihat karya kami. Tulis singkat atau kirim video pendek.', tText: 'Tulis', tVideo: 'Video', name: 'Nama', namePh: 'Nama Anda (boleh nama panggilan)', role: 'Sebagai', roles: ['Peserta lomba', 'Juri', 'Guru atau pembina', 'Santri', 'Tamu'], rate: 'Penilaian', text: 'Testimoni Anda', textPh: 'Tulis kesan, saran, atau pesan Anda…', rec: 'Rekam dengan kamera', pick: 'Pilih atau ambil video', stop: 'Berhenti', redo: 'Ganti video', vHint: 'Maksimal 60 detik dan 15 MB.', send: 'Kirim testimoni', upd: 'Perbarui testimoni', sending: 'Mengirim…', ok: 'Terima kasih! Testimoni Anda sudah terkirim dan akan tampil setelah diperiksa admin.', eText: 'Tulis testimoni minimal 10 karakter.', eVid: 'Rekam atau pilih video dulu.', eBig: 'Video terlalu besar (maksimal 15 MB). Pilih video yang lebih pendek.', eLong: 'Video lebih dari 60 detik. Pilih video yang lebih pendek.', eSend: 'Gagal mengirim. Coba lagi sebentar lagi.', eName: 'Tulis nama minimal 2 huruf.', eCam: 'Kamera tidak bisa dibuka. Pilih video dari perangkat saja.', list: 'Testimoni pengunjung', empty: 'Belum ada testimoni. Jadilah yang pertama.', del: 'Hapus', delMine: 'Hapus testimoni saya', sure: 'Yakin hapus?', offline: 'Testimoni belum bisa dimuat. Periksa koneksi internet lalu muat ulang halaman.', note: 'Testimoni tampil untuk semua pengunjung setelah diperiksa admin. Jangan menulis data pribadi seperti nomor telepon.', loading: 'Memuat…', anon: 'Tanpa nama', mine: 'Testimoni Anda', again: 'Anda sudah mengirim testimoni. Mengirim lagi akan menggantinya.' },
    en: { title: 'Testimonials', lead: 'Share your impression after seeing our work. Write a few lines or send a short video.', tText: 'Write', tVideo: 'Video', name: 'Name', namePh: 'Your name (a nickname is fine)', role: 'As', roles: ['Competition participant', 'Judge', 'Teacher or mentor', 'Student', 'Guest'], rate: 'Rating', text: 'Your testimonial', textPh: 'Write your impression, suggestion or message…', rec: 'Record with camera', pick: 'Choose or take a video', stop: 'Stop', redo: 'Change video', vHint: 'Up to 60 seconds and 15 MB.', send: 'Send testimonial', upd: 'Update testimonial', sending: 'Sending…', ok: 'Thank you! Your testimonial has been sent and will appear after an admin reviews it.', eText: 'Write at least 10 characters.', eVid: 'Record or choose a video first.', eBig: 'The video is too large (15 MB maximum). Choose a shorter one.', eLong: 'The video is longer than 60 seconds. Choose a shorter one.', eSend: 'Sending failed. Please try again shortly.', eName: 'Write a name of at least 2 letters.', eCam: 'The camera could not be opened. Choose a video from your device instead.', list: 'Visitor testimonials', empty: 'No testimonials yet. Be the first.', del: 'Delete', delMine: 'Delete my testimonial', sure: 'Sure?', offline: 'Testimonials could not be loaded. Check your connection and reload the page.', note: 'Testimonials are shown to all visitors after an admin reviews them. Please do not include personal data such as phone numbers.', loading: 'Loading…', anon: 'Anonymous', mine: 'Your testimonial', again: 'You already sent a testimonial. Sending again replaces it.' },
    ar: { title: 'آراء الزوّار', lead: 'شاركنا انطباعك بعد مشاهدة عملنا. اكتب بضعة أسطر أو أرسل مقطع فيديو قصيرًا.', tText: 'كتابة', tVideo: 'فيديو', name: 'الاسم', namePh: 'اسمك (يكفي اسم الشهرة)', role: 'بصفتك', roles: ['مشارك في المسابقة', 'عضو لجنة تحكيم', 'معلم أو مشرف', 'طالب', 'ضيف'], rate: 'التقييم', text: 'رأيك', textPh: 'اكتب انطباعك أو اقتراحك أو رسالتك…', rec: 'التسجيل بالكاميرا', pick: 'اختيار فيديو أو تصويره', stop: 'إيقاف', redo: 'تغيير الفيديو', vHint: 'حتى 60 ثانية و15 ميغابايت.', send: 'إرسال الرأي', upd: 'تحديث الرأي', sending: 'جارٍ الإرسال…', ok: 'شكرًا لك! تم إرسال رأيك وسيظهر بعد مراجعة المشرف.', eText: 'اكتب 10 أحرف على الأقل.', eVid: 'سجّل فيديو أو اخترْ واحدًا أولًا.', eBig: 'الفيديو كبير جدًا (الحد 15 ميغابايت). اختر فيديو أقصر.', eLong: 'مدة الفيديو أكثر من 60 ثانية. اختر فيديو أقصر.', eSend: 'تعذّر الإرسال. حاول مرة أخرى بعد قليل.', eName: 'اكتب اسمًا من حرفين على الأقل.', eCam: 'تعذّر فتح الكاميرا. اختر فيديو من جهازك.', list: 'آراء الزوّار', empty: 'لا توجد آراء بعد. كن أول من يكتب.', del: 'حذف', delMine: 'حذف رأيي', sure: 'متأكد؟', offline: 'تعذّر تحميل الآراء. تحقّق من الاتصال ثم أعد تحميل الصفحة.', note: 'تظهر الآراء لجميع الزوار بعد مراجعة المشرف. لا تكتب بيانات شخصية مثل رقم الهاتف.', loading: 'جارٍ التحميل…', anon: 'بدون اسم', mine: 'رأيك', again: 'سبق أن أرسلت رأيًا. الإرسال مرة أخرى يستبدله.' }
  };
  var S = { ready: false, failed: false, rows: [], unsub: null, mode: 'text', blob: null, url: '', stream: null, rec: null, timer: 0, left: 0, rating: 5, busy: false, msg: '', msgBad: false, sure: '', form: { name: '', role: 'tamu', text: '' } };
  var $ = function (id) { return document.getElementById(id); };
  function t() { return T[I.lang] || T.id; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function withTimeout(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }

  var SEL = 'id,nama,peran,rating,jenis,pesan,video_path,created_at';
  function load() {
    return window.Backend.list('lorastructure_testimoni', SEL, 'created_at.desc', 60).then(function (rows) {
      var vids = rows.filter(function (r) { return r.jenis === 'video' && r.video_path; }).map(function (r) { return r.video_path; });
      return window.Backend.videoUrls(vids).catch(function () { return {}; }).then(function (urls) {
        S.rows = rows.map(function (r) { return { id: r.id, v: { name: r.nama, role: r.peran, rating: r.rating, kind: r.jenis === 'video' ? 'video' : 'text', text: r.pesan || '', src: urls[r.video_path] || '' } }; });
        S.failed = false; renderList();
      });
    });
  }
  function init() {
    if (S.ready || S.initing) return; S.initing = true;
    if (!window.Backend) { S.failed = true; S.initing = false; render(); return; }
    S.ready = true; render();
    load().catch(function () { S.failed = true; renderList(); }).then(function () { S.initing = false; });
  }

  /* ---- video capture ---- */
  function stopStream() { if (S.stream) { S.stream.getTracks().forEach(function (k) { k.stop(); }); S.stream = null; } clearInterval(S.timer); }
  function setBlob(b) { if (S.url) URL.revokeObjectURL(S.url); S.blob = b; S.url = b ? URL.createObjectURL(b) : ''; renderVideoBox(); }
  function startRec() {
    S.msg = ''; var tt = t();
    if (!navigator.mediaDevices || !window.MediaRecorder) { say(tt.eCam, 1); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } }, audio: true }).then(function (st) {
      S.stream = st; setBlob(null);
      var mt = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].filter(function (m) { return MediaRecorder.isTypeSupported(m); })[0] || '';
      var chunks = []; S.rec = new MediaRecorder(st, mt ? { mimeType: mt, videoBitsPerSecond: 1000000 } : undefined);
      S.rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      S.rec.onstop = function () { var ty = S.rec.mimeType || mt || 'video/webm'; stopStream(); S.rec = null; setBlob(new Blob(chunks, { type: ty.split(';')[0] })); };
      S.rec.start(1000); S.left = MAXS; renderVideoBox();
      var live = $('tsLive'); if (live) { live.srcObject = st; live.muted = true; live.play().catch(function () {}); }
      S.timer = setInterval(function () { S.left--; var c = $('tsLeft'); if (c) c.textContent = S.left + ' s'; if (S.left <= 0) stopRec(); }, 1000);
    }).catch(function () { stopStream(); say(tt.eCam, 1); renderVideoBox(); });
  }
  function stopRec() { if (S.rec && S.rec.state !== 'inactive') S.rec.stop(); }
  function onFile(f) {
    var tt = t(); if (!f) return;
    if (f.size > MAXB) { say(tt.eBig, 1); return; }
    var v = document.createElement('video'); v.preload = 'metadata'; var u = URL.createObjectURL(f);
    v.onloadedmetadata = function () { URL.revokeObjectURL(u); if (isFinite(v.duration) && v.duration > MAXS + 1) { say(tt.eLong, 1); return; } say('', 0); setBlob(f); };
    v.onerror = function () { URL.revokeObjectURL(u); say('', 0); setBlob(f); };
    v.src = u;
  }
  function say(m, bad) { S.msg = m; S.msgBad = !!bad; var e = $('tsMsg'); if (e) { e.textContent = m; e.className = 'ts-msg' + (bad ? ' bad' : m ? ' ok' : ''); } }

  /* ---- submit ---- */
  function submit() {
    var tt = t(); if (S.busy) return;
    var name = ($('tsName').value || '').trim().slice(0, 60), role = $('tsRole').value, text = ($('tsText') ? $('tsText').value : '').trim().slice(0, 800);
    S.form = { name: name, role: role, text: text };
    if (name.length < 2) { say(tt.eName, 1); return; }
    if (S.mode === 'text' && text.length < 10) { say(tt.eText, 1); return; }
    if (S.mode === 'video' && !S.blob) { say(tt.eVid, 1); return; }
    if (S.mode === 'video' && S.blob.size > MAXB) { say(tt.eBig, 1); return; }
    S.busy = true; $('tsSend').disabled = true; $('tsSend').textContent = tt.sending; say('', 0);
    var up = S.mode === 'video' ? window.Backend.uploadVideo(S.blob) : Promise.resolve(null);
    up.then(function (path) {
      return window.Backend.insert('lorastructure_testimoni', { nama: name, peran: role, rating: S.rating, jenis: S.mode === 'video' ? 'video' : 'teks', pesan: S.mode === 'text' ? text : null, video_path: path, bahasa: I.lang });
    }).then(function () { S.busy = false; setBlob(null); S.form.text = ''; render(); say(tt.ok, 0); })
      .catch(function () { S.busy = false; say(tt.eSend, 1); var b = $('tsSend'); if (b) { b.disabled = false; b.textContent = tt.send; } });
  }

  /* ---- render ---- */
  function renderVideoBox() {
    var box = $('tsVbox'); if (!box) return; var tt = t(); box.textContent = '';
    if (S.rec) {
      var lv = el('video', 'ts-vid'); lv.id = 'tsLive'; lv.playsInline = true; lv.muted = true; box.appendChild(lv);
      var bar = el('div', 'ts-row'); var left = el('b', 'ts-left', S.left + ' s'); left.id = 'tsLeft'; bar.appendChild(left);
      var sb = el('button', 'btn primary', tt.stop); sb.type = 'button'; sb.onclick = stopRec; bar.appendChild(sb); box.appendChild(bar);
      if (S.stream) { lv.srcObject = S.stream; lv.play().catch(function () {}); }
    } else if (S.blob) {
      var pv = el('video', 'ts-vid'); pv.controls = true; pv.playsInline = true; pv.src = S.url; box.appendChild(pv);
      var b2 = el('button', 'btn ghost', tt.redo); b2.type = 'button'; b2.onclick = function () { setBlob(null); }; box.appendChild(b2);
    } else {
      var row = el('div', 'ts-row'); var rb = el('button', 'btn ghost', tt.rec); rb.type = 'button'; rb.onclick = startRec; row.appendChild(rb);
      var lb = el('label', 'btn ghost', tt.pick); var fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'video/*'; fi.setAttribute('capture', 'user'); fi.className = 'ts-file'; fi.onchange = function () { onFile(fi.files[0]); fi.value = ''; }; lb.appendChild(fi); row.appendChild(lb); box.appendChild(row);
      box.appendChild(el('p', 'ts-hint', tt.vHint));
    }
  }
  function render() {
    var root = $('testiRoot'); if (!root) return; var tt = t();
    $('testiTitle').textContent = tt.title; $('testiLead').textContent = tt.lead; $('testiListTitle').textContent = tt.list;
    root.textContent = '';
    if (!S.ready) {
      var box = el('div', 'ts-card'); box.appendChild(el('p', S.failed ? 'ts-off' : 'ts-hint', S.failed ? tt.offline : tt.loading)); root.appendChild(box); renderList(); return;
    }
    var card = el('form', 'ts-card'); card.noValidate = true; card.onsubmit = function (e) { e.preventDefault(); submit(); };
    var tabs = el('div', 'ts-tabs'); tabs.setAttribute('role', 'tablist');
    [['text', tt.tText], ['video', tt.tVideo]].forEach(function (m) { var b = el('button', '', m[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(S.mode === m[0])); b.onclick = function () { if (S.rec) stopRec(); S.mode = m[0]; say('', 0); render(); }; tabs.appendChild(b); });
    card.appendChild(tabs);
    var g = el('div', 'ts-grid');
    var f1 = el('label', 'ts-f'); f1.appendChild(el('span', '', tt.name)); var ni = el('input'); ni.id = 'tsName'; ni.maxLength = 60; ni.placeholder = tt.namePh; ni.value = S.form.name; f1.appendChild(ni); g.appendChild(f1);
    var f2 = el('label', 'ts-f'); f2.appendChild(el('span', '', tt.role)); var rs = el('select'); rs.id = 'tsRole'; ROLES.forEach(function (r, i) { var o = el('option', '', tt.roles[i]); o.value = r; if (r === S.form.role) o.selected = true; rs.appendChild(o); }); f2.appendChild(rs); g.appendChild(f2);
    card.appendChild(g);
    var st = el('div', 'ts-f'); st.appendChild(el('span', '', tt.rate)); var sr = el('div', 'ts-stars'); sr.setAttribute('role', 'radiogroup');
    for (var i = 1; i <= 5; i++) (function (n) { var b = el('button', n <= S.rating ? 'on' : '', '★'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(n === S.rating)); b.setAttribute('aria-label', n + '/5'); b.onclick = function () { S.rating = n; Array.prototype.forEach.call(sr.children, function (c, k) { c.className = k < n ? 'on' : ''; c.setAttribute('aria-checked', String(k + 1 === n)); }); }; sr.appendChild(b); })(i);
    st.appendChild(sr); card.appendChild(st);
    if (S.mode === 'text') { var f3 = el('label', 'ts-f'); f3.appendChild(el('span', '', tt.text)); var ta = el('textarea'); ta.id = 'tsText'; ta.rows = 5; ta.maxLength = 800; ta.placeholder = tt.textPh; ta.value = S.form.text; f3.appendChild(ta); card.appendChild(f3); }
    else { var vb = el('div', 'ts-f'); vb.appendChild(el('span', '', tt.tVideo)); var bx = el('div', 'ts-vbox'); bx.id = 'tsVbox'; vb.appendChild(bx); card.appendChild(vb); }
    var msg = el('p', 'ts-msg'); msg.id = 'tsMsg'; msg.setAttribute('role', 'status'); card.appendChild(msg);
    var sb = el('button', 'btn primary', tt.send); sb.type = 'submit'; sb.id = 'tsSend'; card.appendChild(sb);
    card.appendChild(el('p', 'ts-hint', tt.note));
    root.appendChild(card);
    if (S.mode === 'video') renderVideoBox();
    say(S.msg, S.msgBad);
    renderList();
  }
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += i <= n ? '★' : '☆'; return s; }
  function renderList() {
    var box = $('testiList'); if (!box) return; var tt = t(); box.textContent = '';
    if (!S.ready) return;
    if (S.failed) { box.appendChild(el('p', 'ts-empty', tt.offline)); return; }
    if (!S.rows.length) { box.appendChild(el('p', 'ts-empty', S.initing ? tt.loading : tt.empty)); return; }
    S.rows.forEach(function (r) {
      var v = r.v, c = el('article', 'ts-item');
      var top = el('div', 'ts-top'); var av = el('i', '', (v.name || '?').trim().charAt(0).toUpperCase() || '?'); top.appendChild(av);
      var who = el('div'); { var nb = el('b', '', v.name || tt.anon); nb.dir = 'auto'; who.appendChild(nb); } var ri = ROLES.indexOf(v.role); who.appendChild(el('span', '', ri >= 0 ? tt.roles[ri] : '')); top.appendChild(who);
      var rt = el('em', '', stars(+v.rating || 0)); rt.setAttribute('aria-label', (+v.rating || 0) + '/5'); top.appendChild(rt); c.appendChild(top);
      if (v.kind === 'video') { if (!v.src) return; var vd = el('video', 'ts-vid'); vd.controls = true; vd.playsInline = true; vd.preload = 'metadata'; vd.src = v.src; c.appendChild(vd); }
      else { var q = el('p', 'ts-q', v.text || ''); q.dir = 'auto'; c.appendChild(q); }
      box.appendChild(c);
    });
  }
  window.Testi = { enter: function () { init(); render(); }, leave: function () { if (S.rec) stopRec(); stopStream(); } };
  I.onChange(function () { if ($('testiRoot')) render(); });
})();

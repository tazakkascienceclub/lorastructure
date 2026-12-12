/* Backend Supabase (REST + Storage, tanpa library tambahan).
   "key" adalah kunci publishable (publik, aman di browser). JANGAN pernah memakai service_role / secret key.
   Keamanan diatur oleh RLS di supabase/lorastructure.sql. */
window.Backend = (function () {
  var CFG = {
    url: 'https://rxfmwgubbmwlyxeefbdk.supabase.co',
    key: 'sb_publishable_NY_Xxj-ag2977RnU194btQ_b7dik8Q_',
    bucket: 'lorastructure-video'
  };
  function headers(extra) {
    var h = { apikey: CFG.key };
    for (var k in extra || {}) h[k] = extra[k];
    return h;
  }
  async function req(url, opt) {
    var r = await fetch(url, opt);
    if (!r.ok) {
      var msg = 'HTTP ' + r.status;
      try { var j = await r.json(); msg = j.message || j.error || msg; } catch (e) {}
      var err = new Error(msg); err.status = r.status; throw err;
    }
    var txt = await r.text();
    return txt ? JSON.parse(txt) : null;
  }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); crypto.getRandomValues(b); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }
  return {
    list: function (table, select, order, limit) {
      return req(CFG.url + '/rest/v1/' + table + '?select=' + encodeURIComponent(select) + '&order=' + order + '&limit=' + (limit || 100), { headers: headers() });
    },
    /* return=minimal: baris baru tidak dibaca balik (testimoni baru belum boleh dibaca publik) */
    insert: function (table, row) {
      return req(CFG.url + '/rest/v1/' + table, { method: 'POST', headers: headers({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }), body: JSON.stringify(row) });
    },
    /* Unggah video ke bucket privat; mengembalikan nama file. Video baru bisa diputar setelah testimoninya disetujui. */
    uploadVideo: async function (blob) {
      var type = (blob.type || 'video/webm').split(';')[0];
      var ext = type === 'video/mp4' ? 'mp4' : type === 'video/quicktime' ? 'mov' : 'webm';
      var name = uuid() + '.' + ext;
      await req(CFG.url + '/storage/v1/object/' + CFG.bucket + '/' + name, { method: 'POST', headers: headers({ 'Content-Type': type, 'x-upsert': 'false' }), body: blob });
      return name;
    },
    /* Tautan putar sementara (1 jam) untuk video testimoni yang sudah disetujui. */
    videoUrls: async function (names) {
      if (!names.length) return {};
      var res = await req(CFG.url + '/storage/v1/object/sign/' + CFG.bucket, { method: 'POST', headers: headers({ 'Content-Type': 'application/json' }), body: JSON.stringify({ expiresIn: 3600, paths: names }) });
      var out = {};
      (res || []).forEach(function (x) { if (x && x.signedURL && !x.error) out[x.path] = CFG.url + '/storage/v1' + x.signedURL; });
      return out;
    }
  };
})();

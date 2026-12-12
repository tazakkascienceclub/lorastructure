(function () {
  var I = { lang: 'id', subs: [] };
  try { var s = localStorage.getItem('lora-lang'); if (s && window.TX[s]) I.lang = s; } catch (e) {}
  I.tx = function () { return window.TX[I.lang]; };
  I.get = function (path, root) {
    return String(path).split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, root || I.tx());
  };
  I.n = function (v, d) {
    var s = (typeof d === 'number') ? Number(v).toFixed(d) : String(v);
    return I.lang === 'id' ? s.replace('.', ',') : s;
  };
  I.onChange = function (fn) { I.subs.push(fn); };
  I.apply = function () {
    var t = I.tx(), root = document.documentElement;
    root.lang = I.lang; root.dir = t.meta.dir; document.title = t.meta.title;
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var v = I.get(el.getAttribute('data-i')); if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-i-aria]').forEach(function (el) {
      var v = I.get(el.getAttribute('data-i-aria')); if (v) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i-title]').forEach(function (el) {
      var v = I.get(el.getAttribute('data-i-title')); if (v) el.setAttribute('title', v);
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === I.lang)); });
    I.subs.forEach(function (fn) { try { fn(I.lang); } catch (e) { console.error(e); } });
  };
  I.set = function (l) {
    if (!window.TX[l]) return; I.lang = l;
    try { localStorage.setItem('lora-lang', l); } catch (e) {}
    I.apply();
  };
  window.I18N = I;
})();

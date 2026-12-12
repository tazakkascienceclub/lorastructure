/* App shell: routing, theme, language, hero, stats, institution, gallery */
(function () {
  var I = window.I18N, D = window.DATA, esc = window.esc;
  var ROUTES = ['beranda', 'artikel', 'tim', 'institusi', 'galeri', 'testimoni', 'dashboard'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* theme */
  function setTheme(t) { document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem('lora-theme', t); } catch (e) {} }
  (function () { var t = 'dark'; try { t = localStorage.getItem('lora-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); } catch (e) {} setTheme(t); })();
  $('themeBtn').addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); });

  /* language buttons + menu */
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { I.set(b.dataset.lang); }); });
  $('menuBtn').addEventListener('click', function () { var o = $('nav').classList.toggle('open'); this.setAttribute('aria-expanded', String(o)); });

  /* router (hash route, no Contact page) */
  var current = null;
  function route() {
    var h = (location.hash || '').replace('#', '').toLowerCase();
    if (ROUTES.indexOf(h) < 0) h = 'beranda';
    if (h === current) return;
    var prev = current; current = h;
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('active', v.dataset.view === h); });
    document.querySelectorAll('#nav a').forEach(function (a) { if (a.dataset.route === h) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('nav').classList.remove('open'); $('menuBtn').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    if (h === 'tim') window.Team.enter(); else window.Team.leave();
    if (h === 'testimoni') window.Testi.enter(); else window.Testi.leave();
    hero.active = h === 'beranda';
    if (h === 'beranda') countStats();
    revealAll();
  }
  window.addEventListener('hashchange', route);

  /* reveal on scroll; content is visible by default when JS does not run */
  var rio;
  function revealAll() {
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!rio) rio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (e) { rio.observe(e); });
  }

  /* home */
  var STATS = { nodes: [13, 0], buildings: [10, 0], dist: [597, 0], marginR2: [61.3, 1], aloha: [11.2, 1], energy: [80, 0] };
  function renderHome() {
    var u = I.get('ui'), a = I.tx().art, p = a.short.split(/:\s(.+)/);
    $('heroTitle').innerHTML = '<em>' + esc(p[0]) + '</em>' + (p[1] ? ': ' + esc(p[1]) : '');
    $('stats').innerHTML = u.stats.map(function (s) { var v = STATS[s[0]]; return '<div class="stat reveal"><b data-to="' + v[0] + '" data-d="' + v[1] + '">' + I.n(v[0], v[1]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('');
    $('about').innerHTML = u.homeAbout.map(function (x) { return '<div class="reveal"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join('');
    $('footTxt').textContent = '© 2026 KMI Pondok Modern Tazakka — Lora Structure';
    revealAll(); statsDone = false; if (current === 'beranda') countStats();
  }
  var statsDone = false;
  function countStats() {
    if (statsDone) return; statsDone = true;
    var els = document.querySelectorAll('#stats b');
    if (reduce) return;
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - k, 3);
      els.forEach(function (el) { var to = +el.dataset.to, d = +el.dataset.d; el.textContent = I.n(to * e, d); });
      if (k < 1) requestAnimationFrame(step); else els.forEach(function (el) { el.textContent = I.n(+el.dataset.to, +el.dataset.d); });
    }
    requestAnimationFrame(step);
  }

  /* hero canvas: LoRa waves + packets travelling from nodes to the command center */
  var hero = { active: true };
  (function () {
    var cv = $('heroCanvas'), ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, t0 = performance.now();
    var P = [[-232, 270], [195, 565], [205, 572], [150, 340], [155, 346], [115, 292], [15, 270], [-35, 260], [70, 370], [110, 335], [72, 236], [-30, 266], [108, 346]];
    var R2 = [10, 276], viaR2 = [1, 2, 4, 5], pk = [];
    function size() { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function map(p) {
      var big = W > 800, s = Math.min(H * (big ? .78 : .5) / 600, W * .5 / 560);
      var cx = big ? W * .8 : W * .55, cy = big ? H * .13 : H * .55 - 300 * s * 0;
      return [cx + p[0] * s * 1, cy + p[1] * s];
    }
    function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
    function frame(now) {
      requestAnimationFrame(frame);
      if (!hero.active || !W) return;
      var t = (now - t0) / 1000; ctx.clearRect(0, 0, W, H);
      var cc = map([0, 0]), r2 = map(R2);
      // chirp waves across the background
      for (var k = 0; k < 4; k++) {
        ctx.beginPath(); ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(103,232,249,' + (.1 + k * .04) + ')';
        for (var x = 0; x <= W; x += 6) {
          var f = 1 + x / W * 3.2, y = H * (.62 + k * .07) + Math.sin(x / 70 * f + t * (1 + k * .35) + k) * (14 + k * 6) * (.4 + x / W);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // expanding rings at the command center
      for (var r = 0; r < 4; r++) {
        var ph = ((t * .35 + r / 4) % 1), rad = ph * Math.min(W, H) * .55;
        ctx.beginPath(); ctx.arc(cc[0], cc[1], rad, 0, 6.283); ctx.strokeStyle = 'rgba(34,211,238,' + (.4 * (1 - ph)) + ')'; ctx.lineWidth = 1.6; ctx.stroke();
      }
      // links
      P.forEach(function (p, i) {
        var q = map(p), via = viaR2.indexOf(i) >= 0;
        ctx.beginPath(); ctx.moveTo(q[0], q[1]); if (via) ctx.lineTo(r2[0], r2[1]); else ctx.lineTo(cc[0], cc[1]);
        ctx.strokeStyle = via ? 'rgba(251,191,36,.35)' : 'rgba(103,232,249,.22)'; ctx.lineWidth = 1; ctx.setLineDash(via ? [5, 5] : []); ctx.stroke(); ctx.setLineDash([]);
      });
      ctx.beginPath(); ctx.moveTo(r2[0], r2[1]); ctx.lineTo(cc[0], cc[1]); ctx.strokeStyle = 'rgba(251,191,36,.7)'; ctx.lineWidth = 2; ctx.stroke();
      // packets
      if (!reduce && Math.random() < .09) pk.push({ i: Math.floor(Math.random() * P.length), t: 0 });
      pk = pk.filter(function (a) { return a.t < 1; });
      pk.forEach(function (a) {
        a.t += .012; var q = map(P[a.i]), via = viaR2.indexOf(a.i) >= 0, x, y;
        if (via) { if (a.t < .5) { var u = a.t * 2; x = q[0] + (r2[0] - q[0]) * u; y = q[1] + (r2[1] - q[1]) * u; } else { var v = a.t * 2 - 1; x = r2[0] + (cc[0] - r2[0]) * v; y = r2[1] + (cc[1] - r2[1]) * v; } }
        else { x = q[0] + (cc[0] - q[0]) * a.t; y = q[1] + (cc[1] - q[1]) * a.t; }
        ctx.beginPath(); ctx.arc(x, y, 3, 0, 6.283); ctx.fillStyle = via ? '#fbbf24' : '#67e8f9'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10; ctx.fill(); ctx.shadowBlur = 0;
      });
      // nodes
      P.forEach(function (p, i) { var q = map(p); ctx.beginPath(); ctx.arc(q[0], q[1], 4.2 + Math.sin(t * 2 + i) * .6, 0, 6.283); ctx.fillStyle = '#e6fbff'; ctx.fill(); });
      ctx.beginPath(); ctx.arc(r2[0], r2[1], 6, 0, 6.283); ctx.fillStyle = '#fbbf24'; ctx.fill();
      ctx.fillStyle = '#22d3ee'; ctx.shadowColor = '#22d3ee'; ctx.shadowBlur = 22; ctx.fillRect(cc[0] - 9, cc[1] - 9, 18, 18); ctx.shadowBlur = 0;
    }
    new ResizeObserver(size).observe(cv); size(); requestAnimationFrame(frame);
  })();

  /* institution */
  var FACTS = {
    id: ['390 m', 'elevasi pusat komando (gedung BLK)', '392–430 m', 'elevasi gedung node', '10', 'gedung dengan node', '13', 'node sensor', '247–597 m', 'jarak node ke CC', '7', 'sistem pemantauan'],
    en: ['390 m', 'command center elevation (BLK building)', '392–430 m', 'node building elevations', '10', 'buildings with nodes', '13', 'sensor nodes', '247–597 m', 'node distance to the CC', '7', 'monitoring systems'],
    ar: ['390 م', 'ارتفاع مركز القيادة (مبنى BLK)', '392–430 م', 'ارتفاعات مباني العقد', '10', 'مبانٍ فيها عقد', '13', 'عقدة استشعار', '247–597 م', 'بعد العقد عن CC', '7', 'أنظمة مراقبة']
  };
  function renderInst() {
    window.InstProfile.render();
    var f = FACTS[I.lang], h = '';
    for (var i = 0; i < f.length; i += 2) h += '<div class="fact reveal"><b>' + esc(f[i]) + '</b><span>' + esc(f[i + 1]) + '</span></div>';
    $('facts').innerHTML = h;
    var a = I.tx().apps; $('chips').innerHTML = ['source', 'reservoir', 'filtration', 'ablution', 'rst', 'panel', 'dorm'].map(function (k) { return '<span class="chip">' + esc(a[k]) + '</span>'; }).join('');
    revealAll();
  }

  /* gallery + lightbox */
  var GI = [['fig1', 'assets/fig1.jpg'], ['fig2', 'assets/fig2.jpg'], ['fig3', 'assets/fig3.jpg'], ['fig4', 'assets/fig4.jpg'], ['logo', 'assets/logo.webp']];
  var filter = 'all', lbItems = [], lbI = 0;
  function renderGallery() {
    var t = I.tx(), u = t.ui, cats = [['all', u.gAll], ['diagram', u.gDiagram], ['map', u.gMap], ['dash', u.gDash], ['logo', u.gLogo]];
    $('filters').innerHTML = cats.map(function (c) { return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (filter === c[0]) + '">' + esc(c[1]) + '</button>'; }).join('');
    var items = GI.filter(function (g) { return filter === 'all' || t.figCat[g[0]] === filter; });
    lbItems = items.map(function (g) { return { src: g[1], cap: t.figs[g[0]] }; });
    $('gallery').innerHTML = items.map(function (g, i) { return '<button type="button" class="gitem' + (g[0] === 'logo' ? ' logo' : '') + '" data-lb-i="' + i + '"><div class="th"><img src="' + g[1] + '" alt="' + esc(t.figs[g[0]]) + '" loading="lazy"></div><p>' + esc(t.figs[g[0]]) + '</p></button>'; }).join('');
  }
  function lbShow(i) {
    lbI = (i + lbItems.length) % lbItems.length; var it = lbItems[lbI];
    $('lbImg').src = it.src; $('lbImg').alt = it.cap; $('lbCap').textContent = it.cap;
  }
  function lbOpen(items, i) { lbItems = items; $('lb').hidden = false; lbShow(i); $('lbClose').focus(); document.body.style.overflow = 'hidden'; }
  function lbClose() { $('lb').hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('.gitem'); if (g) lbOpen(lbItems, +g.dataset.lbI);
    var fl = e.target.closest('#filters button'); if (fl) { filter = fl.dataset.f; renderGallery(); }
    var im = e.target.closest('img[data-lb]'); if (im) { var t = I.tx(); lbOpen([{ src: im.getAttribute('src'), cap: t.figs[im.dataset.lb] }], 0); }
  });
  $('lbClose').onclick = lbClose; $('lbPrev').onclick = function () { lbShow(lbI + (document.dir === 'rtl' ? 1 : -1)); }; $('lbNext').onclick = function () { lbShow(lbI + (document.dir === 'rtl' ? -1 : 1)); };
  $('lb').addEventListener('click', function (e) { if (e.target === $('lb')) lbClose(); });
  document.addEventListener('keydown', function (e) {
    if ($('lb').hidden) return; var rtl = document.dir === 'rtl';
    if (e.key === 'Escape') lbClose(); else if (e.key === 'ArrowRight') lbShow(lbI + (rtl ? -1 : 1)); else if (e.key === 'ArrowLeft') lbShow(lbI + (rtl ? 1 : -1));
  });

  /* boot */
  window.Article.init(); window.Charts.init(); window.Team.init();
  I.onChange(function () { renderHome(); renderInst(); renderGallery(); });
  I.apply();
  route();
  revealAll();
  if (!('IntersectionObserver' in window)) document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); });
})();

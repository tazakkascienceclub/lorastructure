/* Shared article data + text view + PDF viewer */
(function () {
  var I = window.I18N;
  var DATA = {
    nodes: [
      { id: 'N1', app: 'source', bld: 'Pump house', elev: 392, dist: 356, place: 'out', int: 5, rssi: -99.2, m: 27.8 },
      { id: 'N2', app: 'reservoir', bld: 'Reservoir', elev: 430, dist: 597, place: 'out', int: 5, rssi: -108.2, m: 18.8, r2: 28.3 },
      { id: 'N3', app: 'inlet', bld: 'Reservoir', elev: 430, dist: 597, place: 'out', int: 5, rssi: -108.2, m: 18.8, r2: 28.3 },
      { id: 'N4', app: 'ablution', bld: 'Az-Zaky Mosque', elev: 415, dist: 353, place: 'out', int: 5, rssi: -99.1, m: 27.9 },
      { id: 'N5', app: 'rst', bld: 'Az-Zaky Mosque', elev: 415, dist: 353, place: 'in', int: 30, rssi: -109.1, m: 17.9, r2: 37.0 },
      { id: 'N6', app: 'panel', bld: 'Rabithah Building', elev: 410, dist: 313, place: 'in', int: 30, rssi: -107.0, m: 20.0, r2: 39.4 },
      { id: 'N7', app: 'panel', bld: 'Apartment Building', elev: 404, dist: 270, place: 'in', int: 30, rssi: -104.4, m: 22.6 },
      { id: 'N8', app: 'panel', bld: 'Syaikh Rajab Mosque', elev: 406, dist: 262, place: 'in', int: 30, rssi: -103.9, m: 23.1 },
      { id: 'N9', app: 'dorm', bld: 'Makkah Building', elev: 414, dist: 377, place: 'out', int: 5, rssi: -100.2, m: 26.8 },
      { id: 'N10', app: 'dorm', bld: 'Syuriah Building', elev: 407, dist: 306, place: 'out', int: 5, rssi: -96.6, m: 30.4 },
      { id: 'N11', app: 'dorm', bld: 'Indonesia 2 Building', elev: 401, dist: 247, place: 'out', int: 5, rssi: -92.9, m: 34.1 },
      { id: 'N12', app: 'ablution', bld: 'Syaikh Rajab Mosque', elev: 406, dist: 262, place: 'out', int: 5, rssi: -93.9, m: 33.1 },
      { id: 'N13', app: 'filtration', bld: 'Midlo’ah', elev: 415, dist: 371, place: 'out', int: 5, rssi: -100.0, m: 27.0 }
    ],
    t2: [
      { elev: 415, dist: 353, rc: 57.9, node: 'N1', nm: 28.0, fr: 4.7, st: 'alt' },
      { elev: 404, dist: 270, rc: 61.3, node: 'N2', nm: 28.3, fr: 4.1, st: 'sel' },
      { elev: 430, dist: 597, rc: 51.3, node: 'N8', nm: 16.6, fr: 6.1, st: 'alt' }
    ],
    bld: { id: { 'Pump house': 'Rumah pompa' }, ar: { 'Pump house': 'غرفة المضخات', 'Reservoir': 'الخزان' } },
    eq: {
      eq1: ['RSSI = P<sub>t</sub> + G<sub>t</sub> + G<sub>r</sub> − L<sub>c</sub> − PL(d) − L<sub>e</sub>', '(1)'],
      eq2: ['PL(d) = PL(d<sub>0</sub>) + 10 n log<sub>10</sub>(d/d<sub>0</sub>),&nbsp; PL(d<sub>0</sub>) = 20 log<sub>10</sub>(4π d<sub>0</sub> f / c)', '(2)'],
      eq3: ['r<sub>1</sub> = 17.32 √( d<sub>1</sub> d<sub>2</sub> / (f D) )', '(3)']
    },
    refs: [
      'Kabi, J. N., Maina, C. W., Mharakurwa, E. T., and Mathenge, S. W., Low cost, LoRa based river water level data acquisition system, HardwareX, 14 (2023) e00414. https://doi.org/10.1016/j.ohx.2023.e00414',
      'Ramdansyah, N., Utami, S., and Ariwibowo, M. R., Design of LoRa-Based River and Reservoir Water Level Monitoring System Using Firebase at PDAM Bangodua Indramayu Branch, Asian Journal of Engineering, Social and Health, 4(9) (2025) 1575–1585. https://doi.org/10.46799/ajesh.v4i9.656',
      'Lazuardi, F. and Zulhelman, Implementasi Sistem IoT Berbasis LoRa dan ARIMA untuk Optimasi Distribusi Air Bersih, Elektrika, 17(2) (2025). https://doi.org/10.26623/elektrika.v17i2.12654',
      'Rezkika, S. I., et al., Multi-LoRa-Based Automatic Drinking Water Transmission System, Journal of Applied Informatics and Computing, 10(3) (2026) 2520–2533. https://doi.org/10.30871/jaic.v10i3.12862',
      'Bullecer, B. A. S., Jabao, C. J. S., and Yahya, A., Remote Water Quality Monitoring System using Solar-Powered and Long-Range Communication, Mindanao Journal of Science and Technology, 23(2) (2025) 286–310. https://doi.org/10.61310/mjst.v23i2.2501',
      'Imansyah, F., Kaji Terap Sistem Informasi Real Time Parameter Air Baku AMDK (Air Minum Dalam Kemasan) Berbasis Teknologi LoRa Gateway, Jurnal Abdi Insani, 11(1) (2024) 204–217. https://doi.org/10.29303/abdiinsani.v11i1.1343',
      'Aryani, D., Yusril, M., Idris, A., Aminah, N., Raharjo, M. F., and Lumembang, C., Real-Time Data Acquisition and Monitoring of Three Phase Load Balance in Electricity Distribution, EPI International Journal of Engineering, 6(2) (2023) 56–61. https://doi.org/10.25042/epi-ije.082023.01',
      'Kaur, G., Balyan, V., and Gupta, S. H., Experimental analysis of low-duty cycle campus deployed IoT network using LoRa technology, Results in Engineering, 23 (2024) 102844. https://doi.org/10.1016/j.rineng.2024.102844',
      'Haif, H., Arous, A., and Arslan, H., A Decentralized Dynamic Relaying-Based Framework for Enhancing LoRa Networks Performance, IEEE Internet of Things Journal, 11(12) (2024) 22183–22196. https://doi.org/10.1109/JIOT.2024.3379568',
      'Strzoda, A. and Grochla, K., A Nature-Inspired Approach to Energy-Efficient Relay Selection in Low Power Wide Area Networks (LPWAN), Sensors, 24(11) (2024) 3348. https://doi.org/10.3390/s24113348',
      'Savithi, C. and Kaewta, C., Multi-Objective Optimization of Gateway Location Selection in Long-Range Wide Area Networks: A Tradeoff Analysis between System Costs and Bitrate Maximization, Journal of Sensor and Actuator Networks, 13(1) (2024) 3. https://doi.org/10.3390/jsan13010003',
      'Can, B., Uyanık, H., and Ovatman, T., Gateway Placement in LoRaWAN Enabled Sensor Networks, Proceedings of the 12th International Conference on Sensor Networks (SENSORNETS 2023), SciTePress (2023) 93–100. https://doi.org/10.5220/0011777000003399',
      'Wong, A. W.-L., Goh, S. L., Hasan, M. K., and Fattah, S., Multi-Hop and Mesh for LoRa Networks: Recent Advancements, Issues, and Recommended Applications, ACM Computing Surveys, 56 (2024) 136:1–136:43. https://doi.org/10.1145/3638241',
      'Tran, H. P., Jung, W.-S., Yoo, D.-S., and Oh, H., Design and Implementation of a Multi-Hop Real-Time LoRa Protocol for Dynamic LoRa Networks, Sensors, 22(9) (2022) 3518. https://doi.org/10.3390/s22093518',
      'Manalu, I. P., Sigiro, M. T. M., Simatupang, F., Manik, A. A. P., Sitohang, N. G. A., and Pardede, G., Multihop Data Transmission Using LoRa Technology, Piston: Journal of Technical Engineering, 8(2) (2025) 71–83. https://doi.org/10.32493/pjte.v8i2.48926',
      'EBYTE, E220-400T22D User Manual: 433/470 MHz 22 dBm LoRa Wireless Module, Chengdu Ebyte Electronic Technology Co., Ltd., Chengdu (2020).',
      'Azevedo, J. A. and Mendonça, F., A Critical Review of the Propagation Models Employed in LoRa Systems, Sensors, 24(12) (2024) 3877. https://doi.org/10.3390/s24123877',
      'Rappaport, T. S., Wireless Communications: Principles and Practice, 2nd ed., Prentice Hall, Upper Saddle River, NJ (2002).',
      'Anzum, R., Habaebi, M. H., Islam, M. R., Hakim, G. P. N., Khandaker, M. U., Osman, H., Alamri, S., and AbdElrahim, E., A Multiwall Path-Loss Prediction Model Using 433 MHz LoRa-WAN Frequency to Characterize Foliage’s Influence in a Malaysian Palm Oil Plantation Environment, Sensors, 22(14) (2022) 5397. https://doi.org/10.3390/s22145397',
      'Brown, P., Czapiga, K., Jotshi, A., Kanza, Y., Kounev, V., and Suresh, P., Planning Wireless Backhaul Links by Testing Line of Sight and Fresnel Zone Clearance, ACM Transactions on Spatial Algorithms and Systems, 9 (2023) 1–30. https://doi.org/10.1145/3517382',
      'Loh, F., Mehling, N., and Hoßfeld, T., Towards LoRaWAN without Data Loss: Studying the Performance of Different Channel Access Approaches, Sensors, 22(2) (2022) 691. https://doi.org/10.3390/s22020691',
      'Kementerian Komunikasi dan Informatika Republik Indonesia, Keputusan Menteri Komunikasi dan Informatika Nomor 5 Tahun 2024 tentang Standar Teknis Perangkat Telekomunikasi Low Power Wide Area Network (LPWAN) Non-Seluler, Jakarta (2024).'
    ],
    authors: ['Dzaky Aulia Rahman', 'Raihan Nur Pratama', 'Fatta Aldiano Arrahim', 'Zahid Rabbani Asshiddiqi', 'Sarroya Hafidz Dzaky Assajid', 'Muhammad Zikrie Altiyano'],
    pages: 18
  };
  window.DATA = DATA;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  window.esc = esc;
  function bldName(b) { var m = DATA.bld[I.lang]; return (m && m[b]) || b; }
  window.bldName = bldName;
  function placeTxt(n) { var u = I.get('ui'); return u[n.place] + ' / ' + n.int + ' ' + (n.int === 5 ? u.min : u.s); }
  window.placeTxt = placeTxt;

  function table(id) {
    var t = I.tx(), u = t.ui, h = '';
    if (id === 't1') {
      var cap = (I.lang === 'id' ? 'Tabel 1. ' : I.lang === 'ar' ? 'الجدول 1. ' : 'Table 1. ') + u.t1Cap + '.';
      h = '<div class="cap">' + esc(cap) + '</div><div class="tscroll"><table><thead><tr>' +
        [u.tblNode, u.tblApp, u.tblBld, u.tblElev, u.tblDist, u.tblPlace, u.tblRssi, u.tblMargin].map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        DATA.nodes.map(function (n) {
          return '<tr><td><b>' + n.id + '</b></td><td>' + esc(t.apps[n.app]) + '</td><td>' + esc(bldName(n.bld)) + '</td><td class="num">' + n.elev + '</td><td class="num">' + n.dist + '</td><td>' + esc(placeTxt(n)) + '</td><td class="num">' + I.n(n.rssi, 1).replace('-', '−') + '</td><td class="num">' + I.n(n.m, 1) + '</td></tr>';
        }).join('') + '</tbody></table></div><div class="tnote">' + esc(t.tbl.t1note) + '</div>';
    } else if (id === 't2') {
      var d = t.tbl.t2;
      h = '<div class="cap">' + esc(d.cap) + '</div><div class="tscroll"><table><thead><tr>' + d.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        DATA.t2.map(function (r, i) {
          return '<tr><td><b>' + esc(d.names[i]) + '</b></td><td class="num">' + r.elev + ' / ' + r.dist + '</td><td class="num">' + I.n(r.rc, 1) + '</td><td class="num">' + r.node + ' / ' + I.n(r.nm, 1) + '</td><td class="num">' + I.n(r.fr, 1) + '</td><td>' + esc(u[r.st]) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    } else {
      var d3 = t.tbl[id];
      h = '<div class="cap">' + esc(d3.cap) + '</div><div class="tscroll"><table><thead><tr>' + d3.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        d3.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
        (d3.note ? '<div class="tnote">' + esc(d3.note) + '</div>' : '');
    }
    return '<div class="tbl">' + h + '</div>';
  }
  window.tableHTML = table;

  function lat(t) { var m = String(t).match(/^([IVX]+\.)\s(.*)$/); return m ? '<span class="latin">' + m[1] + '</span> ' + esc(m[2]) : esc(t); }
  var tocItems = [];
  function renderText() {
    var t = I.tx(), u = t.ui, a = t.art, out = [], toc = [];
    out.push('<h1>' + esc(a.title) + '</h1>');
    out.push('<p class="byline">' + esc(u.compiledBy) + '</p><ul class="authors">' + DATA.authors.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul><p class="inst">KMI Pondok Modern Tazakka · 2026</p>');
    out.push('<section class="abs" id="abs"><h2>' + esc(u.abstract) + '</h2><p>' + esc(a.abstract) + '</p><p class="kw"><b>' + esc(u.keywords) + ':</b> ' + esc(a.keywords) + '</p></section>');
    toc.push(['abs', u.abstract, 0]);
    a.sections.forEach(function (s) {
      out.push('<h2 class="chap" id="' + s.id + '">' + esc(s.h) + '</h2>'); toc.push([s.id, s.h, 0]);
      var hi = 0;
      s.blocks.forEach(function (b) {
        if (b[0] === 'p') out.push('<p>' + esc(b[1]) + '</p>');
        else if (b[0] === 'h') { hi++; var id = s.id + '-' + hi; out.push('<h3 id="' + id + '">' + lat(b[1]) + '</h3>'); toc.push([id, b[1], 1]); }
        else if (b[0] === 'fig') out.push('<figure class="fig"><img src="assets/' + b[1] + '.jpg" alt="' + esc(t.figs[b[1]]) + '" data-lb="' + b[1] + '" loading="lazy"><figcaption>' + esc(t.figs[b[1]]) + '</figcaption></figure>');
        else if (b[0] === 'tbl') out.push(table(b[1]));
        else if (b[0] === 'eq') { var e = DATA.eq[b[1]]; out.push('<div class="eq"><span>' + e[0] + '</span><i>' + e[1] + '</i></div>'); }
      });
    });
    out.push('<h2 class="chap" id="refs">' + esc(u.references) + '</h2><ol class="refs">' + DATA.refs.map(function (r, i) {
      var m = r.match(/^(.*?)(https:\/\/\S+)$/);
      return '<li><b>[' + (i + 1) + ']</b>' + (m ? esc(m[1]) + '<a href="' + m[2] + '" target="_blank" rel="noopener">' + esc(m[2]) + '</a>' : esc(r)) + '</li>';
    }).join('') + '</ol><a class="backtop" href="#artikel" data-top>↑ ' + esc(u.backTop) + '</a>');
    toc.push(['refs', u.references, 0]);
    document.getElementById('paper').innerHTML = out.join('');
    document.getElementById('toc').innerHTML = '<h4>' + esc(u.toc) + '</h4>' + toc.map(function (x) { return '<a href="#" data-to="' + x[0] + '"' + (x[2] ? ' class="s2"' : '') + '>' + lat(x[1]) + '</a>'; }).join('');
    tocItems = toc.map(function (x) { return x[0]; });
    spy();
  }

  function scrollToId(id) {
    var el = document.getElementById(id); if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  function spy() {
    var links = document.querySelectorAll('#toc a'), cur = 0;
    var y = 130;
    tocItems.forEach(function (id, i) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top - y <= 0) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
    var on = links[cur], toc = document.getElementById('toc');
    if (on && toc && toc.scrollHeight > toc.clientHeight) { var r = on.offsetTop - toc.clientHeight / 2; toc.scrollTop = r; }
  }
  var tick = false;
  window.addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; if (document.getElementById('v-artikel').classList.contains('active') && !document.getElementById('paneText').hidden) spy(); }); }, { passive: true });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('#toc a'); if (a) { e.preventDefault(); scrollToId(a.dataset.to); }
    var top = e.target.closest('[data-top]'); if (top) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  /* PDF viewer (pages are JPG images made with pdftoppm) */
  var pg = 1, zoom = 1;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function showPage(n) {
    pg = Math.max(1, Math.min(DATA.pages, n));
    var img = document.getElementById('pdfImg'); img.src = 'assets/pg-' + pad(pg) + '.jpg'; img.alt = I.get('ui.pdfPage') + ' ' + pg;
    document.getElementById('pdfSel').value = pg;
    document.getElementById('pdfView').scrollTop = 0;
  }
  function setZoom(z) {
    zoom = Math.max(.5, Math.min(3, z));
    document.getElementById('pdfImg').style.width = (zoom * 100) + '%';
    document.getElementById('pdfZoomLbl').textContent = Math.round(zoom * 100) + '%';
  }
  function initPdf() {
    var sel = document.getElementById('pdfSel'); sel.innerHTML = '';
    for (var i = 1; i <= DATA.pages; i++) { var o = document.createElement('option'); o.value = i; o.textContent = i; sel.appendChild(o); }
    document.getElementById('pdfTotal').textContent = DATA.pages;
    sel.onchange = function () { showPage(+sel.value); };
    document.getElementById('pdfPrev').onclick = function () { showPage(pg - 1); };
    document.getElementById('pdfNext').onclick = function () { showPage(pg + 1); };
    document.getElementById('pdfIn').onclick = function () { setZoom(zoom + .25); };
    document.getElementById('pdfOut').onclick = function () { setZoom(zoom - .25); };
    document.getElementById('pdfFit').onclick = function () { setZoom(1); };
    document.getElementById('pdfView').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { showPage(pg + (document.dir === 'rtl' ? -1 : 1)); e.preventDefault(); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { showPage(pg + (document.dir === 'rtl' ? 1 : -1)); e.preventDefault(); }
      if (e.key === '+' || e.key === '=') setZoom(zoom + .25);
      if (e.key === '-') setZoom(zoom - .25);
    });
    showPage(1); setZoom(1);
  }

  /* download: plain file download from this site (no external storage) */
  function toast(msg) { var el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 3200); }
  window.toast = toast;
  function download() {
    var a = document.createElement('a');
    a.href = 'assets/LoRaStructure.pdf'; a.download = 'LoRaStructure-Tazakka.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    toast(I.get('ui').dlOk);
  }

  function setTab(name) {
    var isPdf = name === 'pdf';
    document.getElementById('paneText').hidden = isPdf; document.getElementById('panePdf').hidden = !isPdf;
    document.getElementById('tabText').setAttribute('aria-selected', String(!isPdf)); document.getElementById('tabPdf').setAttribute('aria-selected', String(isPdf));
  }
  window.Article = {
    init: function () {
      renderText(); initPdf();
      document.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { setTab(b.dataset.tab); window.scrollTo({ top: 0 }); }); });
      document.getElementById('dlBtn').addEventListener('click', download);
      I.onChange(renderText);
    }
  };
})();

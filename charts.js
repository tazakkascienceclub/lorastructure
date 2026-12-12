/* Dashboard: interactive SVG charts, calculator, tables */
(function () {
  var I = window.I18N, D = window.DATA, esc = window.esc;
  var S = { power: 22, route: 'direct', calc: { d: 356, n: 4, pt: 22, indoor: false, hi: false, preset: 'N1' }, sort: { k: null, dir: 1 } };
  var tip;
  var NS = 'http://www.w3.org/2000/svg';
  function f(v, d) { return I.n(v, d); }

  function ensureTip() { if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); } }
  function showTip(html, x, y) {
    ensureTip(); tip.innerHTML = html; tip.classList.add('show');
    var w = tip.offsetWidth, h = tip.offsetHeight, vw = window.innerWidth;
    var left = Math.min(Math.max(8, x + 14), vw - w - 8), top = y - h - 12; if (top < 8) top = y + 18;
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hideTip() { if (tip) tip.classList.remove('show'); }

  /* ---------- chart 1: margin per node ---------- */
  function nodeVal(n) { var v = (S.route === 'r2' && n.r2) ? n.r2 : n.m; return v - (22 - S.power); }
  function chart1() {
    var W = 760, H = 330, L = 42, R = 92, T = 20, B = 54, ym = 45, u = I.get('ui');
    var iw = W - L - R, ih = H - T - B, step = iw / 13, bw = step * .62;
    function Y(v) { return T + ih - (v / ym) * ih; }
    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(u.c1Title) + '">';
    for (var g = 0; g <= ym; g += 10) s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/><text x="' + (L - 8) + '" y="' + (Y(g) + 4) + '" text-anchor="end">' + g + '</text>';
    s += '<text x="12" y="' + (T - 6) + '" text-anchor="start">' + esc(u.dB) + '</text>';
    var minV = 1e9, minN = '';
    D.nodes.forEach(function (n, i) {
      var v = nodeVal(n), x = L + step * i + (step - bw) / 2, low = v < 10, r2 = S.route === 'r2' && n.r2;
      if (v < minV) { minV = v; minN = n.id; }
      var tp = '<b>' + n.id + '</b> · ' + esc(I.tx().apps[n.app]) + '<br>' + esc(bldName(n.bld)) + ' · ' + n.dist + ' ' + esc(u.metres) + '<br>' + esc(u.margin) + ': <b>' + f(v, 1) + ' ' + esc(u.dB) + '</b> · ' + esc(r2 ? u.via : u.direct);
      s += '<rect class="bar' + (low ? ' low' : '') + (r2 ? ' r2' : '') + '" data-tip="' + esc(tp) + '" x="' + x.toFixed(1) + '" y="' + Y(v).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (ih - (Y(v) - T)).toFixed(1) + '" rx="4" style="transition-delay:' + (i * 45) + 'ms" tabindex="0"/>';
      s += '<text class="lbl" x="' + (x + bw / 2).toFixed(1) + '" y="' + (Y(v) - 6).toFixed(1) + '" text-anchor="middle">' + f(v, 1) + '</text>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + n.id + '</text>';
      if (r2) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - B + 32) + '" text-anchor="middle" style="fill:var(--warn);font-size:10px">R2</text>';
    });
    s += '<line class="thr" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(10) + '" y2="' + Y(10) + '"/><text class="thr-t" x="' + (W - R + 6) + '" y="' + (Y(10) + 4) + '" text-anchor="start">' + esc(u.threshold) + '</text></svg>';
    return { svg: s, min: minV, node: minN };
  }
  function card1() {
    var u = I.get('ui'), c = chart1();
    return '<div class="card span12" id="c1"><h3>' + esc(u.c1Title) + '</h3><p class="csub">' + esc(u.c1Sub) + '</p><div class="ctrls">' +
      '<div class="seg" role="group" aria-label="' + esc(u.txPower) + '"><button type="button" data-pw="22" aria-pressed="' + (S.power === 22) + '">22 dBm</button><button type="button" data-pw="10" aria-pressed="' + (S.power === 10) + '">10 dBm</button></div>' +
      '<div class="seg" role="group"><button type="button" data-rt="direct" aria-pressed="' + (S.route === 'direct') + '">' + esc(u.routeDirect) + '</button><button type="button" data-rt="r2" aria-pressed="' + (S.route === 'r2') + '">' + esc(u.routeR2) + '</button></div></div>' +
      '<div id="c1svg">' + c.svg + '</div><div class="legend"><span><i style="background:var(--ac)"></i>≥ 10 ' + esc(u.dB) + '</span><span><i style="background:var(--warn)"></i>&lt; 10 ' + esc(u.dB) + '</span><span><i style="border:1.6px dashed var(--text)"></i>' + esc(u.via) + '</span><span><b style="color:var(--ac-text)">' + esc(u.lowest) + ': ' + f(c.min, 1) + ' ' + esc(u.dB) + ' (' + c.node + ')</b></span></div></div>';
  }

  /* ---------- calculator ---------- */
  function calc() {
    var c = S.calc, g = c.hi ? 10 : 8, le = c.indoor ? 10 : 0;
    var plc = 25.17 + 10 * c.n * Math.log10(Math.max(c.d, 1));
    var rssi = c.pt + g - 2 - plc - le, m = rssi + 127;
    var maxPL = c.pt + g - 2 - le + 117, range = Math.pow(10, (maxPL - 25.17) / (10 * c.n));
    return { rssi: rssi, m: m, range: range };
  }
  function card2() {
    var u = I.get('ui'), c = S.calc;
    var opts = '<option value="custom">' + esc(u.presetCustom) + '</option>' + D.nodes.map(function (n) { return '<option value="' + n.id + '"' + (c.preset === n.id ? ' selected' : '') + '>' + esc(u.presetNodes) + ' ' + n.id + ' (' + n.dist + ' ' + esc(u.metres) + ')</option>'; }).join('');
    var ticks = '';
    for (var k = 0; k <= 50; k += 10) { var a = (-180 + k / 50 * 180) * Math.PI / 180; ticks += '<text x="' + (150 + 138 * Math.cos(a)).toFixed(1) + '" y="' + (150 + 138 * Math.sin(a) + 4).toFixed(1) + '" text-anchor="middle" font-size="11">' + k + '</text>'; }
    function arc(a0, a1, col) {
      var r = 112, x0 = 150 + r * Math.cos(a0), y0 = 150 + r * Math.sin(a0), x1 = 150 + r * Math.cos(a1), y1 = 150 + r * Math.sin(a1);
      return '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="16"/>';
    }
    var a10 = (-180 + 10 / 50 * 180) * Math.PI / 180;
    return '<div class="card span7" id="c2"><h3>' + esc(u.c2Title) + '</h3><p class="csub">' + esc(u.c2Sub) + '</p><div class="calc"><div>' +
      '<div class="field"><select id="kPreset" aria-label="' + esc(u.presetNodes) + '">' + opts + '</select></div>' +
      '<div class="field"><label for="kD"><span>' + esc(u.cDist) + '</span><output id="oD">' + c.d + '</output></label><input id="kD" type="range" min="20" max="1200" step="1" value="' + c.d + '"></div>' +
      '<div class="field"><label for="kN"><span>' + esc(u.cN) + '</span><output id="oN">' + f(c.n, 1) + '</output></label><input id="kN" type="range" min="2" max="5" step="0.1" value="' + c.n + '"></div>' +
      '<div class="field"><label for="kP"><span>' + esc(u.cPt) + '</span><output id="oP">' + c.pt + '</output></label><input id="kP" type="range" min="10" max="22" step="1" value="' + c.pt + '"></div>' +
      '<div class="field chk"><label><input id="kI" type="checkbox"' + (c.indoor ? ' checked' : '') + '> ' + esc(u.cIndoor) + '</label></div>' +
      '<div class="field chk"><label><input id="kH" type="checkbox"' + (c.hi ? ' checked' : '') + '> ' + esc(u.cRepeater) + '</label></div></div>' +
      '<div class="gauge-wrap"><svg class="gauge" viewBox="0 0 300 190" role="img" aria-label="' + esc(u.cMargin) + '">' +
      arc(Math.PI, a10, 'var(--warn)') + arc(a10, 0, 'var(--ok)') +
      ticks + '<g class="needle" id="needle" style="transform:rotate(-90deg)"><line x1="150" y1="150" x2="150" y2="52" stroke="var(--text)" stroke-width="4" stroke-linecap="round"/></g><circle cx="150" cy="150" r="9" fill="var(--text)"/>' +
      '<text id="gTxt" x="150" y="184" text-anchor="middle" font-size="22" font-weight="700" style="fill:var(--text)"></text></svg>' +
      '<div class="readout"><div><b id="rRssi"></b><span>' + esc(u.cRssi) + ' (dBm)</span></div><div><b id="rM"></b><span>' + esc(u.cMargin) + ' (dB)</span></div></div>' +
      '<span class="badge" id="rBadge"></span><p class="range-note"><span>' + esc(u.cRange) + ':</span> <b id="rRange" style="direction:ltr;unicode-bidi:isolate"></b></p></div></div></div>';
  }
  function updCalc() {
    var u = I.get('ui'), r = calc(), c = S.calc;
    document.getElementById('oD').textContent = c.d; document.getElementById('oN').textContent = f(c.n, 1); document.getElementById('oP').textContent = c.pt;
    document.getElementById('rRssi').textContent = f(r.rssi, 1).replace('-', '−'); document.getElementById('rM').textContent = f(r.m, 1).replace('-', '−');
    document.getElementById('gTxt').textContent = f(r.m, 1).replace('-', '−') + ' ' + u.dB;
    document.getElementById('rRange').textContent = Math.round(r.range) + ' ' + u.metres;
    var mm = Math.max(0, Math.min(50, r.m)); document.getElementById('needle').style.transform = 'rotate(' + (-90 + mm / 50 * 180) + 'deg)';
    var b = document.getElementById('rBadge'), ok = r.m >= 10; b.className = 'badge ' + (ok ? 'ok' : 'bad'); b.textContent = (ok ? '✓ ' : '! ') + (ok ? u.cFeasible : u.cMarginal);
  }
  function bindCalc() {
    var c = S.calc, $ = function (id) { return document.getElementById(id); };
    function sync() { updCalc(); }
    $('kD').oninput = function () { c.d = +this.value; c.preset = 'custom'; $('kPreset').value = 'custom'; sync(); };
    $('kN').oninput = function () { c.n = +this.value; sync(); };
    $('kP').oninput = function () { c.pt = +this.value; sync(); };
    $('kI').onchange = function () { c.indoor = this.checked; c.preset = 'custom'; $('kPreset').value = 'custom'; sync(); };
    $('kH').onchange = function () { c.hi = this.checked; sync(); };
    $('kPreset').onchange = function () {
      c.preset = this.value; if (this.value !== 'custom') { var n = D.nodes.filter(function (x) { return x.id === c.preset; })[0]; c.d = n.dist; c.indoor = n.place === 'in'; c.n = 4; c.pt = 22; c.hi = false; $('kD').value = c.d; $('kN').value = 4; $('kP').value = 22; $('kI').checked = c.indoor; $('kH').checked = false; }
      sync();
    };
    sync();
  }

  /* ---------- ALOHA vs TDMA ---------- */
  function card3() {
    var u = I.get('ui'), W = 520, H = 320, L = 46, R = 14, T = 30, B = 48, gm = .3, iw = W - L - R, ih = H - T - B;
    function X(g) { return L + g / gm * iw; } function Y(p) { return T + ih - p / 100 * ih; }
    var pts = []; for (var g = 0; g <= gm + 1e-9; g += .005) pts.push((pts.length ? 'L' : 'M') + X(g).toFixed(1) + ' ' + Y(100 * Math.exp(-2 * g)).toFixed(1));
    var s = '<svg class="chart" id="c3svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(u.c3Title) + '">';
    [0, 25, 50, 75, 100].forEach(function (p) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(p) + '" y2="' + Y(p) + '"/><text x="' + (L - 8) + '" y="' + (Y(p) + 4) + '" text-anchor="end">' + p + '</text>'; });
    [0, .05, .1, .15, .2, .25, .3].forEach(function (x) { s += '<text x="' + X(x) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + f(x, 2) + '</text>'; });
    s += '<text x="' + (L + iw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(u.c3Load) + '</text><text x="12" y="' + (T - 4) + '">' + esc(u.c3Succ) + '</text>';
    s += '<line class="tdma-line" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(100) + '" y2="' + Y(100) + '"/>';
    s += '<path class="area" d="' + pts.join(' ') + ' L' + X(gm) + ' ' + Y(0) + ' L' + X(0) + ' ' + Y(0) + 'Z"/><path class="line-path" pathLength="1" style="--len:1" d="' + pts.join(' ') + '"/>';
    var gx = X(.06), gy = Y(88.7);
    s += '<line x1="' + gx + '" x2="' + gx + '" y1="' + Y(0) + '" y2="' + gy + '" stroke="var(--warn)" stroke-dasharray="4 4"/><circle cx="' + gx + '" cy="' + gy + '" r="6" fill="var(--warn)" stroke="var(--bg)" stroke-width="2"/>';
    s += '<text class="thr-t" x="' + (gx + 10) + '" y="' + (gy + 22) + '">' + esc(u.c3Design) + ' → ' + f(88.8, 1) + '%</text>';
    s += '<circle id="hovDot" r="5" fill="var(--ac)" style="display:none"/><rect id="hovRect" x="' + L + '" y="' + T + '" width="' + iw + '" height="' + ih + '" fill="transparent"/></svg>';
    return '<div class="card span5" id="c3"><h3>' + esc(u.c3Title) + '</h3><p class="csub">' + esc(u.c3Sub) + '</p>' + s + '<div class="legend"><span><i style="background:var(--ac)"></i>' + esc(u.c3Aloha) + '</span><span><i style="background:var(--ok)"></i>' + esc(u.c3Tdma) + ' = 100%</span></div></div>';
  }
  function bindC3() {
    var svg = document.getElementById('c3svg'), rect = document.getElementById('hovRect'), dot = document.getElementById('hovDot'); if (!svg) return;
    var u = I.get('ui'), W = 520, H = 320, L = 46, R = 14, T = 30, B = 48, gm = .3, iw = W - L - R, ih = H - T - B;
    rect.addEventListener('pointermove', function (e) {
      var b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, g = Math.max(0, Math.min(gm, (x - L) / iw * gm)), p = 100 * Math.exp(-2 * g);
      dot.style.display = ''; dot.setAttribute('cx', L + g / gm * iw); dot.setAttribute('cy', T + ih - p / 100 * ih);
      showTip('G = <b>' + f(g, 3) + '</b> Erlang<br>' + esc(u.c3Aloha) + ': <b>' + f(p, 1) + '%</b><br>' + esc(u.c3Tdma) + ': <b>100%</b>', e.clientX, e.clientY);
    });
    rect.addEventListener('pointerleave', function () { dot.style.display = 'none'; hideTip(); });
  }

  /* ---------- energy, slots, repeaters ---------- */
  function card4() {
    var u = I.get('ui');
    return '<div class="card span4" id="c4"><h3>' + esc(u.c4Title) + '</h3><p class="csub">' + esc(u.c4Sub) + '</p>' +
      '<div class="elbl"><span>' + esc(u.c4Awake) + '</span><b>' + f(8.4, 1) + ' ' + esc(u.whDay) + '</b></div><div class="ebar hot" data-w="100"><i></i></div>' +
      '<div class="elbl"><span>' + esc(u.c4Tdma) + '</span><b>' + f(1.72, 2) + ' ' + esc(u.whDay) + '</b></div><div class="ebar" data-w="20.5"><i></i></div>' +
      '<p><span class="bigno">≈ 80%</span><br><span class="csub">↓ 344.7 mAh vs 1,680 mAh</span></p><p class="range-note"><b style="color:var(--ac-text);direction:ltr;unicode-bidi:isolate">≈ ' + f(5.3, 1) + '</b> ' + esc(u.c4Days) + '</p></div>';
  }
  function card5() {
    var u = I.get('ui'), r = 70, C = 2 * Math.PI * r;
    return '<div class="card span4" id="c5"><h3>' + esc(u.c5Title) + '</h3><p class="csub">' + esc(u.c5Sub) + '</p><div class="donut-wrap"><svg viewBox="0 0 200 200" width="170" height="170" class="donut" role="img" aria-label="101 / 600"><circle class="donut-bg" cx="100" cy="100" r="' + r + '"/><circle class="donut-arc" data-tip="' + esc('<b>101</b> / 600 ' + u.slots + ' (≈ 17%)') + '" cx="100" cy="100" r="' + r + '" transform="rotate(-90 100 100)" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-off="' + (C * (1 - 101 / 600)).toFixed(1) + '"/><text x="100" y="108" text-anchor="middle" font-size="30" font-weight="700" style="fill:var(--text);font-family:var(--f-disp)">17%</text></svg>' +
      '<div><div class="bigno">101</div><div class="csub">' + esc(u.c5Used) + ' / 600 ' + esc(u.slots) + '</div><div class="bigno" style="color:var(--ok)">499</div><div class="csub">' + esc(u.c5Free) + ' (≈ 83%)</div></div></div></div>';
  }
  function card6() {
    var u = I.get('ui'), W = 420, H = 300, L = 36, R = 8, T = 18, B = 56, ym = 70, iw = W - L - R, ih = H - T - B, t = I.tx().tbl.t2.names;
    function Y(v) { return T + ih - v / ym * ih; }
    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(u.c6Title) + '">';
    [0, 20, 40, 60].forEach(function (g) { s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/><text x="' + (L - 6) + '" y="' + (Y(g) + 4) + '" text-anchor="end">' + g + '</text>'; });
    var gw = iw / 3, bw = gw * .3;
    D.t2.forEach(function (r, i) {
      var x0 = L + gw * i + gw * .16;
      [[r.rc, 'var(--ac)', u.c6a], [r.nm, '#f59e0b', u.c6b]].forEach(function (b, j) {
        var x = x0 + j * (bw + 6), tp = '<b>' + esc(t[i]) + '</b><br>' + esc(b[2]) + ': <b>' + f(b[0], 1) + ' ' + esc(u.dB) + '</b>';
        s += '<rect class="bar' + (r.st === 'sel' ? '' : '') + '" data-tip="' + esc(tp) + '" style="fill:' + b[1] + ';transition-delay:' + (i * 120 + j * 80) + 'ms" x="' + x.toFixed(1) + '" y="' + Y(b[0]).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (ih - (Y(b[0]) - T)).toFixed(1) + '" rx="4" tabindex="0"/><text class="lbl" x="' + (x + bw / 2).toFixed(1) + '" y="' + (Y(b[0]) - 5).toFixed(1) + '" text-anchor="middle">' + f(b[0], 1) + '</text>';
      });
      s += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - B + 18) + '" text-anchor="middle" style="' + (r.st === 'sel' ? 'fill:var(--ac-text);font-weight:700' : '') + '">R' + (i + 1) + (r.st === 'sel' ? ' ★' : '') + '</text>';
    });
    s += '<line class="thr" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(10) + '" y2="' + Y(10) + '"/></svg>';
    return '<div class="card span4" id="c6"><h3>' + esc(u.c6Title) + '</h3><p class="csub">' + esc(u.c6Sub) + '</p>' + s + '<div class="legend"><span><i style="background:var(--ac)"></i>' + esc(u.c6a) + '</span><span><i style="background:#f59e0b"></i>' + esc(u.c6b) + '</span></div></div>';
  }

  /* ---------- tables ---------- */
  function sortedNodes() {
    var a = D.nodes.slice(), k = S.sort.k; if (!k) return a;
    return a.sort(function (x, y) { var vx = x[k], vy = y[k]; if (typeof vx === 'string') return vx.localeCompare(vy, undefined, { numeric: true }) * S.sort.dir; return (vx - vy) * S.sort.dir; });
  }
  function t1HTML() {
    var u = I.get('ui'), t = I.tx(), cols = [['id', u.tblNode], ['app', u.tblApp], ['bld', u.tblBld], ['elev', u.tblElev], ['dist', u.tblDist], ['place', u.tblPlace], ['rssi', u.tblRssi], ['m', u.tblMargin]];
    return '<div class="tscroll"><table id="t1d"><thead><tr>' + cols.map(function (c) { return '<th class="sortable" data-k="' + c[0] + '"' + (S.sort.k === c[0] ? ' data-dir="' + (S.sort.dir > 0 ? 'asc' : 'desc') + '"' : '') + '>' + esc(c[1]) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      sortedNodes().map(function (n) { return '<tr><td><b>' + n.id + '</b></td><td>' + esc(t.apps[n.app]) + '</td><td>' + esc(bldName(n.bld)) + '</td><td class="num">' + n.elev + '</td><td class="num">' + n.dist + '</td><td>' + esc(placeTxt(n)) + '</td><td class="num">' + f(n.rssi, 1).replace('-', '−') + '</td><td class="num">' + f(n.m, 1) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function cardTables() {
    var u = I.get('ui');
    return '<div class="card span12" id="ct"><h3>' + esc(u.dataTables) + ' — ' + esc(u.t1Cap) + '</h3><p class="hint">' + esc(u.sortHint) + '</p><div id="t1wrap">' + t1HTML() + '</div><div style="margin-top:22px">' + window.tableHTML('t2') + '</div><div>' + window.tableHTML('t4') + '</div><p class="hint">' + esc(u.sources) + '</p></div>';
  }
  function cardLim() {
    var u = I.get('ui'), t = I.tx();
    return '<div class="span12 warnbox"><h3>⚠ ' + esc(u.limTitle) + '</h3><p class="csub">' + esc(u.limIntro) + '</p><ul class="lim">' + t.lim.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }

  /* ---------- assemble ---------- */
  var io;
  function observe() {
    if (io) io.disconnect();
    var els = document.querySelectorAll('#dash .chart, #dash .ebar, #dash .donut-arc');
    function draw(el) {
      if (el.classList.contains('chart')) el.classList.add('drawn');
      else if (el.classList.contains('ebar')) el.querySelector('i').style.width = el.dataset.w + '%';
      else el.style.strokeDashoffset = el.dataset.off;
    }
    if (!('IntersectionObserver' in window)) { els.forEach(draw); return; }
    io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { draw(e.target); io.unobserve(e.target); } }); }, { threshold: .15 });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0 && document.getElementById('v-dashboard').classList.contains('active')) draw(el); }); }, 700);
  }
  function render() {
    var u = I.get('ui'), host = document.getElementById('dash');
    var key = u.keyCards.map(function (k) { return '<div class="kcard"><b>' + esc(k[0]) + '</b><strong>' + esc(k[1]) + '</strong><small>' + esc(k[2]) + '</small></div>'; }).join('');
    host.innerHTML = '<h3 class="sub" style="margin-top:8px">' + esc(u.dashKeyTitle) + '</h3><div class="kcards">' + key + '</div><div class="dgrid">' + card1() + card2() + card3() + card4() + card5() + card6() + cardTables() + cardLim() + '</div>';
    bindCalc(); bindC3(); observe();
  }
  function refresh1() { var c = document.getElementById('c1'); if (!c) return; var tmp = document.createElement('div'); tmp.innerHTML = card1(); c.replaceWith(tmp.firstChild); observe(); }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-pw]'), r = e.target.closest('[data-rt]'), th = e.target.closest('#t1d th.sortable');
    if (p) { S.power = +p.dataset.pw; refresh1(); }
    if (r) { S.route = r.dataset.rt; refresh1(); }
    if (th) { var k = th.dataset.k; if (S.sort.k === k) S.sort.dir *= -1; else { S.sort.k = k; S.sort.dir = 1; } document.getElementById('t1wrap').innerHTML = t1HTML(); }
  });
  document.addEventListener('pointermove', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) showTip(el.getAttribute('data-tip'), e.clientX, e.clientY); else if (!(e.target.id === 'hovRect')) hideTip(); });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) { var b = el.getBoundingClientRect(); showTip(el.getAttribute('data-tip'), b.left + b.width / 2, b.top); } });
  document.addEventListener('focusout', hideTip);

  window.Charts = { init: function () { render(); I.onChange(render); }, redraw: render };
})();

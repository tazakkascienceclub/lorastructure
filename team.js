/* Research team: "starting line-up" carousel, 6 s video per person */
(function () {
  var I = window.I18N, DUR = 6000;
  var M = [
    { f: 'raihan', a: 'Raihan Nur', b: 'PRATAMA', c: '#22d3ee' },
    { f: 'zahid', a: 'Zahid Rabbani', b: 'ASSHIDDIQI', c: '#fbbf24' },
    { f: 'fatta', a: 'Fatta Aldiano', b: 'ARRAHIM', c: '#fb7185' },
    { f: 'sarroya', a: 'Sarroya Hafidz Dzaky', b: 'ASSAJID', c: '#a3e635' },
    { f: 'zikrie', a: 'Muhammad Zikrie', b: 'ALTIYANO', c: '#a78bfa' },
    { f: 'dzaky', a: 'Dzaky Aulia', b: 'RAHMAN', c: '#fb923c' }
  ];
  var idx = 0, elapsed = 0, last = 0, paused = false, active = false, raf = 0, vid, stage, slide, bar, parts = [], pctx, pc;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICON = { pause: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>', play: '<svg class="flip" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' };

  function esc(s) { return window.esc(s); }
  /* video with transparent background: colour on top half, alpha (luma) on bottom half, composited in WebGL */
  var VS = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(u.x,u.y*.5)).rgb;float a=texture2D(t,vec2(u.x,.5+u.y*.5)).r;a*=smoothstep(1.,.9,u.y);gl_FragColor=vec4(c*a,a);}';
  var gl, tex, glReady = false, drawn = false;
  function mount(cv, m) {
    glReady = false; drawn = false; gl = null;
    if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); if (vid.parentNode) vid.parentNode.removeChild(vid); }
    vid = document.createElement('video'); vid.muted = true; vid.playsInline = true; vid.preload = 'auto'; vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
    vid.src = 'assets/v/' + m.f + '.mp4';
    try {
      gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
      var mk = function (ty, src) { var sh = gl.createShader(ty); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
      var pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw 0;
      gl.useProgram(pr);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.viewport(0, 0, cv.width, cv.height); glReady = true;
      slide.querySelector('.figure-wrap').appendChild(vid); vid.style.cssText = 'position:absolute;width:2px;height:2px;opacity:0;pointer-events:none';
    } catch (e) {
      /* no WebGL: show the plain video as a framed card */
      glReady = false; vid.className = cv.className + ' vcard'; vid.style.cssText = ''; vid.setAttribute('aria-label', cv.getAttribute('aria-label'));
      cv.parentNode.replaceChild(vid, cv);
    }
    if (!paused && active && !reduce) { var q = vid.play(); if (q && q.catch) q.catch(function () {}); }
  }
  function drawVideo() {
    if (!glReady || !vid || vid.readyState < 2) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!drawn) { drawn = true; gl.canvas.style.backgroundImage = 'none'; }
  }
  function build() {
    var u = I.get('ui'), m = M[idx];
    stage.style.setProperty('--ac', m.c);
    slide.innerHTML = '<div class="info"><span class="tag"><span>' + esc(u.compiler) + '</span></span>' +
      '<div class="nm-small">' + esc(m.a) + '</div><div class="nm-big' + (m.b.length > 8 ? ' l' : '') + '">' + esc(m.b) + '</div>' +
      '<div class="pcard"><dl><dt>' + esc(u.role) + '</dt><dd>' + esc(u.teamRole) + '</dd><dt>' + esc(u.institution) + '</dt><dd>KMI Pondok Modern Tazakka</dd></dl>' +
      '<p><span class="ph">' + esc(u.placeholder) + '</span>' + esc(u.teamProfile) + '</p></div></div>' +
      '<div class="figure-wrap"><canvas class="person a' + (idx + 1) + '" width="720" height="1280" role="img" aria-label="' + esc(m.a + ' ' + m.b) + '" style="background-image:url(assets/v/' + m.f + '.webp)"></canvas></div>';
    mount(slide.querySelector('canvas'), m);
    document.getElementById('tCount').textContent = (idx + 1) + ' / ' + M.length;
    document.querySelectorAll('.thumb').forEach(function (t, i) { t.setAttribute('aria-selected', String(i === idx)); });
    elapsed = 0; bar.style.width = '0%';
  }
  function buildThumbs() {
    var u = I.get('ui');
    document.getElementById('thumbs').innerHTML = M.map(function (m, i) {
      return '<button type="button" class="thumb" role="tab" aria-selected="' + (i === idx) + '" data-i="' + i + '" style="--ac:' + m.c + '" aria-label="' + esc(m.a + ' ' + m.b) + '"><img src="assets/' + m.f + '.webp" alt="" loading="lazy"><span>' + esc(m.a.split(' ')[0]) + '</span></button>';
    }).join('');
    document.getElementById('thumbs').setAttribute('aria-label', u.pick);
  }
  function labels() {
    var u = I.get('ui');
    document.getElementById('tPrev').setAttribute('aria-label', u.prev); document.getElementById('tNext').setAttribute('aria-label', u.next);
    var p = document.getElementById('tPause'); p.innerHTML = paused ? ICON.play : ICON.pause; p.setAttribute('aria-label', paused ? u.play : u.pause);
  }
  function go(i) { idx = (i + M.length) % M.length; build(); }
  function setPaused(p) { paused = p; stage.classList.toggle('paused', p); labels(); if (vid) { if (p) vid.pause(); else if (active && !reduce) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); } } }
  function loop(t) {
    raf = requestAnimationFrame(loop);
    var dt = last ? Math.min(100, t - last) : 0; last = t;
    if (!paused && active) { elapsed += dt; if (elapsed >= DUR) { go(idx + 1); } else bar.style.width = (elapsed / DUR * 100).toFixed(2) + '%'; }
    drawParts(dt); drawVideo();
  }
  /* particles */
  function sizeCanvas() { pc.width = stage.clientWidth * Math.min(2, devicePixelRatio || 1); pc.height = stage.clientHeight * Math.min(2, devicePixelRatio || 1); }
  function initParts() { parts = []; for (var i = 0; i < 70; i++) parts.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .6, v: Math.random() * .045 + .015, o: Math.random() * .6 + .2, p: Math.random() * 6 }); }
  function drawParts(dt) {
    if (!pctx || !active) return;
    var w = pc.width, h = pc.height, col = getComputedStyle(stage).getPropertyValue('--ac').trim() || '#22d3ee';
    pctx.clearRect(0, 0, w, h); pctx.fillStyle = col;
    parts.forEach(function (p) {
      if (!reduce && !paused) { p.y -= p.v * dt / 1000; p.p += dt / 700; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } }
      pctx.globalAlpha = p.o * (.6 + .4 * Math.sin(p.p));
      pctx.beginPath(); pctx.arc((p.x + Math.sin(p.p * .5) * .01) * w, p.y * h, p.r * (w / 900 + .6), 0, 6.283); pctx.fill();
    });
    pctx.globalAlpha = 1;
  }
  function onKey(e) {
    if (!active) return;
    var rtl = document.documentElement.dir === 'rtl', t = e.target;
    if (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName)) return;
    if (e.key === 'ArrowRight') { go(idx + (rtl ? -1 : 1)); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { go(idx + (rtl ? 1 : -1)); e.preventDefault(); }
    else if (e.key === ' ' && !/BUTTON/.test(t.tagName)) { setPaused(!paused); e.preventDefault(); }
  }
  window.Team = {
    init: function () {
      stage = document.getElementById('stage'); slide = document.getElementById('slide'); bar = document.getElementById('progBar'); pc = document.getElementById('stageParticles'); pctx = pc.getContext('2d');
      buildThumbs(); build(); labels(); initParts(); sizeCanvas();
      window.addEventListener('resize', sizeCanvas);
      document.getElementById('tPrev').onclick = function () { go(idx - 1); };
      document.getElementById('tNext').onclick = function () { go(idx + 1); };
      document.getElementById('tPause').onclick = function () { setPaused(!paused); };
      document.getElementById('thumbs').addEventListener('click', function (e) { var b = e.target.closest('.thumb'); if (b) go(+b.dataset.i); });
      document.addEventListener('keydown', onKey);
      I.onChange(function () { buildThumbs(); build(); labels(); });
      raf = requestAnimationFrame(loop);
    },
    enter: function () { active = true; last = 0; sizeCanvas(); go(idx); },
    leave: function () { active = false; if (vid) vid.pause(); }
  };
})();

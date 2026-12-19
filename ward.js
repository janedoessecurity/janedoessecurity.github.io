// The rooms on /ward/: attacks I've tested are in bed, and the rest sit in the waiting room until their turn.
// Original pixel art, drawn like /departments/. Who is where comes from the links in ward.html (so from _data/ward.yml).
// Without JavaScript the pictures stay hidden and every chart is listed.
(function () {
  'use strict';
  var T = 16, OUT = '#1D1626';
  var C = { k: OUT, E: OUT, W: '#FFFFFF', w: '#FFFFFF', g: '#9C94AE', p: '#8F55D6', s: '#7FC3E8', a: '#E0A43A', b: '#4F9FD8', r: '#E5483E', c: '#A8DCF5', t: '#C98D4F', h: '#4A3040', f: '#F0C6A0' };
  // One small drawing per patient, up to 12 wide
  var PATIENT = {
    'password-spraying': ['...kkk.s.s..', '...kkkk.s.s.', '...kk..s.s..', '..gggggg....', '.pppppppp...', '.pWEppWEp...', '.pWEppWEp...', '.pppppppp...', '.pwwwwwwp...', '.pwwwwwwp...', '.pppppppp...'],
    'password-guessing': ['...gggggg...', '..gg....gg..', '..gg....gg..', '.aaaaaaaaaa.', '.aaaaaaaaaa.', '.aWEaaaWEaa.', '.aWEaaaWEaa.', '.aaaaaaaaaa.', '.aaaakkaaaa.', '.aaaakkaaaa.', '.aaaaaaaaaa.'],
    'phishing': ['............', '.....bb.....', '...bbbbb..b.', '..bbbbbbbbb.', '.bWEbbbbbbb.', '.bWEbbbbbbb.', '.bbbbbbbbbb.', '..bbbbbb..b.', '...bbb......', '............', '............'],
    'mfa-fatigue': ['r.kkkkkkkk.r', '..kcccccck..', 'r.kcWEcWEk.r', '..kcWEcWEk..', 'r.kcccccck.r', '..kcrrrrck..', '..kcccccck..', '..kcccccck..', '..kkkkkkkk..', '..kkkwwkkk..', '..kkkkkkkk..'],
    'cookie-theft': ['...tttttt...', '..tttttttt..', '.ttktttttkt.', '.tWEttWEttt.', '.tWEttWEttt.', '.tttttttktt.', '.tktttttttt.', '.ttttkttttt.', '..tttttttt..', '...tttttt...', '............'],
    'consent-abuse': ['..wwwwwwww..', '..wggggggw..', '..wwwwwwww..', '..wEEwwEEw..', '..wEEwwEEw..', '..wwwwwwww..', '..wggggwww..', '..wwwwwwww..', '..wgggwaaw..', '..wwwwwaaw..', '..wwwwwwww..'],
    'impersonation': ['...hhhhhh...', '..hhhhhhhh..', '..hffffffh..', '..kkkffkkk..', '..kWEkkWEk..', '..kkkffkkk..', '..ffffffff..', '..fhhhhhhf..', '.hhhffffhhh.', '...ffffff...', '....ffff....'],
    // outpatients
    'password-reuse': ['...aaaaaa...', '..aaaaaaaa..', '.aaWEaaWEaa.', '.aaWEaaWEaa.', '.aaaaaaaaaa.', '.aaakkkkaaa.', '..aaaaaaaa..', '...aaaaaa...', '.....aa.....', '.....aa.....', '.....aaaa...', '.....aa.....', '.....aaaa...', '.....aa.....'],
    'phantom-account': ['....gggg....', '..ggwwwwgg..', '.gwwwwwwwwg.', '.gwWEwwWEwg.', '.gwEEwwEEwg.', '.gwwwwwwwwg.', '.gwwwkkwwwg.', '.gwpwwwwpwg.', '.gwwpwwpwwg.', '.gwwwppwwwg.', '.gwwwssswwg.', '.gwwwsssWwg.', '.gwwwwwwwwg.', '.gg.ggg.ggg.'],
    'privilege-swelling': ['.a..a..a..a.', '.aaaaaaaaaa.', '.hhhhhhhhhh.', 'hffffffffffh', 'ffffffffffff', 'fffWEffWEfff', 'fffWEffWEfff', 'ffffffffffff', 'ffrffffffrff', '.fffkkkkfff.', '..ffffffff..', '....pppp....', '...pppppp...', '...pppppp...']
  };
  // Blanket, and the colour of the line on the monitor
  var STATE = { treated: ['#12A05C', '#70E5A5'], diagnosed: ['#E0A43A', '#FFD27A'] };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mix(a, b, t) { function v(h, i) { return parseInt(h.substr(i, 2), 16); } return '#' + [1, 3, 5].map(function (i) { return Math.round(v(a, i) + (v(b, i) - v(a, i)) * t).toString(16).padStart(2, '0'); }).join(''); }
  function F(c, top) { return [top || mix(c, '#ffffff', .25), c, mix(c, '#000000', .2)]; }
  var WHITE = F('#e4e0ec', '#ffffff'), WOOD = F('#b87440', '#d8965e'), DARK = F('#2c2e3b', '#454858'), STEEL = F('#8b92a3', '#b7bdca'), PURPLE = F('#7536c4', '#9a63dd'), GREEN = F('#3f9c4c', '#63c060'), RED = F('#d8412b', '#f07a66');
  var WALL = ['#ffffff', '#e9e0f7', '#d5c8ec'], LOW = ['#ffffff', '#e6dcf6', '#c8b8e4'];
  var BODY = ['..oooo..', '.ohhhho.', 'ohhhhhho', 'ohssssho', 'osesseso', '.osssso.', '..osso..', '.otttto.', 'otttttto', 'otTttTto', 'otTttTto', 'osppppso', '.oppppo.', '.op..po.', '.bb..bb.'];
  var NURSE = BODY.slice(); NURSE[0] = '..wrrw..'; NURSE[1] = '.owwwwo.';

  function room(box, withBeds) {
    var links = [].slice.call(box.querySelectorAll('.bed')), cv = box.querySelector('canvas'), button = box.querySelector('.ward-pause');
    var inBed = links.filter(function (a) { return withBeds && !a.classList.contains('bed-waiting'); }), sitting = links.filter(function (a) { return inBed.indexOf(a) < 0; });
    // The floor: a ward of beds, a corridor and the waiting room, or only a waiting room
    var W = withBeds ? Math.max(17, Math.ceil(links.length * 2.3) + 1) : Math.max(12, links.length * 3.6 + 1), HALL = withBeds ? 4 : 0, WAIT = withBeds ? 6 : 0, D = WAIT + (withBeds ? 4 : 5);
    var OX = 12 + D * T, OY = 44;
    cv.width = (W + D) * T + 24; cv.height = (W + D) * T / 2 + 60;
    var out = cv.getContext('2d'), base = document.createElement('canvas'), G = base.getContext('2d'), things = [], live = [];
    base.width = cv.width; base.height = cv.height;

    function P(x, y, z) { return [OX + (x - y) * T, OY + (x + y) * T / 2 - (z || 0)]; }
    function poly(pts, c) {   // crisp convex fill, one column at a time
      G.fillStyle = c;
      var xs = pts.map(function (p) { return p[0]; }), x1 = Math.round(Math.max.apply(0, xs)), n = pts.length;
      for (var x = Math.round(Math.min.apply(0, xs)); x < x1; x++) {
        var cx = x + .5, a = 1e9, b = -1e9;
        for (var i = 0; i < n; i++) {
          var p = pts[i], q = pts[(i + 1) % n];
          if (p[0] === q[0] || cx < Math.min(p[0], q[0]) || cx > Math.max(p[0], q[0])) continue;
          var y = p[1] + (cx - p[0]) / (q[0] - p[0]) * (q[1] - p[1]);
          if (y < a) a = y; if (y > b) b = y;
        }
        var y0 = Math.round(a), y1 = Math.round(b);
        if (y1 > y0) G.fillRect(x, y0, 1, y1 - y0);
      }
    }
    function flat(x, y, w, d, z, c) { poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], c); }
    function onL(y, x0, x1, z0, z1, c) { poly([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)], c); }
    function onR(x, y0, y1, z0, z1, c) { poly([P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1)], c); }
    function box3(x, y, z, w, d, h, c) { onL(y + d, x, x + w, z, z + h, c[1]); onR(x + w, y, y + d, z, z + h, c[2]); flat(x, y, w, d, z + h, c[0]); }
    function sprite(rows, x, y, pal) { rows.forEach(function (row, r) { for (var q = 0; q < row.length; q++) if (pal[row[q]]) { G.fillStyle = pal[row[q]]; G.fillRect(x + q, y + r, 1, 1); } }); }
    function add(k, fn) { things.push({ k: k, fn: fn }); }
    function person(x, y, z, rows, h, s, t) { var p = P(x, y, z); sprite(rows, Math.round(p[0]) - 4, Math.round(p[1]) - 15, { o: OUT, e: OUT, h: h, s: s, t: t, T: mix(t, '#000000', .2), p: '#34384d', b: '#25222e', w: '#ffffff', r: '#d8412b' }); }
    function patient(id, x, y, z, up) { var rows = PATIENT[id] || [], p = P(x, y, z); sprite(rows, Math.round(p[0]) - 6, Math.round(p[1]) - rows.length - (up || 0), C); }

    // ---- furniture ----
    function plant(x, y) { add(x + y + .4, function () { box3(x, y, 0, .4, .4, 5, F('#b5673e')); box3(x - .08, y - .08, 5, .56, .56, 8, GREEN); }); }
    function radiator(y0) { add(-1e5, function () { onR(.02, y0, y0 + 1.2, 2, 9, '#ffffff'); for (var i = 0; i < 8; i++) onR(.03, y0 + .06 + i * .14, y0 + .12 + i * .14, 2.5, 8.5, '#b9b1a2'); }); }
    function windowR(y0) { add(-1e5, function () { onR(.02, y0, y0 + 1.7, 14, 27, '#8d82a6'); onR(.03, y0 + .1, y0 + 1.6, 15.5, 25.5, '#a9dcf0'); onR(.04, y0 + .82, y0 + .88, 15.5, 25.5, '#8d82a6'); }); }
    function cross(x) { add(-1e5, function () { onL(.02, x, x + .9, 16, 29, '#ffffff'); onL(.03, x + .36, x + .54, 18, 27, '#d8412b'); onL(.03, x + .17, x + .73, 21, 24, '#d8412b'); }); }
    function drinks(x, y) { add(x + y + .6, function () { box3(x, y, 0, .7, .7, 22, RED); onL(y + .7, x + .07, x + .47, 8, 20, '#dff4ff'); ['#f2b84b', '#55c995', '#7536c4', '#4f7fd0', '#ef6a5f', '#f2b84b'].forEach(function (c, i) { onL(y + .7, x + .11 + i % 2 * .18, x + .23 + i % 2 * .18, 9 + (i >> 1) * 3.6, 11.5 + (i >> 1) * 3.6, c); }); onL(y + .7, x + .54, x + .63, 12, 16, '#70e5a5'); }); }
    function desk(x, y) {
      add(x + y - .2, function () { person(x + 1, y - .1, 0, BODY, '#5b3f8c', '#e9b98f', '#f2b84b'); });
      add(x + y + 1.3, function () { box3(x, y, 0, 2.2, .7, 10, PURPLE); box3(x + 1.5, y + .15, 10, .4, .3, 7, DARK); flat(x + .3, y + .2, .5, .25, 10, '#fffefa'); onL(y + .7, x + .8, x + 1.3, 3, 8, '#f2b84b'); });
    }
    function tickets(x, y) { add(x + y + .3, function () { box3(x + .1, y + .1, 0, .12, .12, 10, STEEL); box3(x, y, 10, .36, .3, 8, RED); onL(y + .3, x + .08, x + .28, 12, 15, '#ffffff'); }); }
    function bed(x, a) {
      var s = a && STATE[a.className.match(/bed-(\w+)/)[1]], y = .3, colour = s ? s[0] : '#b9c6dc';
      add(-1e5, function () { onL(.02, x + 1.42, x + 2.14, 15, 26, '#1d1626'); onL(.03, x + 1.48, x + 2.08, 16, 25, '#16302c'); if (!s) onL(.04, x + 1.6, x + 1.96, 20, 21, '#4b6a62'); });
      add(x + y + 1.4, function () {
        box3(x, y, 0, 1.3, 2.2, 6, WHITE); box3(x, y - .12, 0, 1.3, .12, 14, WOOD); flat(x + .18, y + .1, .94, .6, 6.5, '#d9c8f2');
        if (a) patient(a.dataset.id, x + .62, y + .75, 10);
        box3(x, y + .9, 6, 1.3, 1.3, a ? 3 : 1, F(colour)); flat(x, y + .9, 1.3, .22, a ? 9.1 : 7.1, '#ffffff');
        box3(x, y + 2.2, 0, 1.3, .1, 8, WOOD); onL(y + 2.31, x + .45, x + .85, 2, 7, '#fffefa');
      });
      if (!s) return;
      add(x + 2.1, function () { box3(x + 1.55, y + .5, 0, .08, .08, 22, STEEL); box3(x + 1.46, y + .46, 15, .26, .14, 6, ['#e6f6fc', '#cdebf7', '#a8cfdf']); onL(y + .61, x + 1.47, x + 1.71, 15, 17.5, s[1]); });
      live.push(function (t) { var at = Math.floor(t / 130 + x * 5) % 17; [0, 0, 1, -1, 4, -3, 0, 0, 0].forEach(function (h, i) { if (i <= at) onL(.05, x + 1.5 + i * .062, x + 1.57 + i * .062, 20 + h, 21.3 + h, s[1]); }); });
    }
    function seat(x, y, a, i) {
      add(x + y, function () { box3(x, y, 5, 1.2, .14, 9, PURPLE); box3(x, y + .14, 0, 1.2, .75, 5, PURPLE); });
      // Waiting patients fidget, one at a time
      live.push(function (t) { patient(a.dataset.id, x + .55, y + .75, 4, Math.floor(t / 260) % (links.length * 5) === i * 5 ? 2 : 0); });
    }

    // ---- who goes where. `spot` is the name plate, `head` is where the arrow points ----
    links.forEach(function (a, i) {
      var b = inBed.indexOf(a), n = sitting.indexOf(a), x, y;
      if (withBeds) bed(.7 + i * 2.3, b < 0 ? null : a);
      if (b >= 0) { x = .7 + i * 2.3; a.spot = P(x + .65, 3.2); a.head = P(x + .62, 1.05, 25); return; }
      var gap = withBeds ? Math.min(2.4, (W - 5) / sitting.length) : 3.6;
      x = (withBeds ? 4.3 : 1.7) + n * gap; y = WAIT + (withBeds ? 1.3 : 1.7);
      seat(x, y, a, i); a.spot = P(x + .6, y + 1.75); a.head = P(x + .55, y + .75, withBeds ? 19 : 22);
    });
    if (withBeds) {
      desk(.7, WAIT + 1.7); drinks(W - 1, WAIT + .25); plant(.3, WAIT + .3); plant(W - .8, D - .8); plant(W - .8, 2.9); tickets(3.5, WAIT + .6);
      windowR(1.1); radiator(1.3); windowR(WAIT + 1); radiator(HALL + .4);
    } else { cross(.5); tickets(.6, 1.6); plant(W - .8, .5); plant(.4, D - .9); drinks(W - 1, 1.8); windowR(1.6); radiator(1.8); }

    // ---- the still picture ----
    box3(-.15, -.15, -7, W + .3, D + .3, 7, ['#8d84a0', '#6d6480', '#585068']);
    var TILES = [['#c9ece2', '#b9e2d6'], ['#f6ecd2', '#eadcb8'], ['#e2d4f7', '#d6c5f1']];
    for (var x = 0; x < W; x++) for (var y = 0; y < D; y++) flat(x, y, Math.min(1, W - x), 1, 0, TILES[withBeds && y < HALL ? 0 : withBeds && y < WAIT ? 1 : 2][(x + y) % 2]);
    box3(-.15, -.15, 0, W + .15, .15, 34, WALL); box3(-.15, 0, 0, .15, D, 34, WALL);
    onL(.005, 0, W, 0, 11, '#a9dccb'); onL(.005, 0, W, 11, 12, '#ffffff'); onR(.005, 0, D, 0, 11, '#8ccab6'); onR(.005, 0, D, 11, 12, '#e9e0f7');
    if (withBeds) [[HALL, 2], [WAIT, 11]].forEach(function (w) { for (var x = 0; x < W; x++) if (x !== w[1]) (function (x) { add(x + w[0] + .5, function () { box3(x, w[0] - .07, 0, Math.min(1, W - x), .14, 8, LOW); }); })(x); });
    things.sort(function (a, b) { return a.k - b.k; }).forEach(function (o) { o.fn(); });

    // ---- every frame ----
    function frame(t) {
      G = out; out.clearRect(0, 0, cv.width, cv.height); out.drawImage(base, 0, 0);
      live.forEach(function (fn) { fn(t); });
      if (withBeds) {   // the nurse does the rounds
        var long = W - 2, u = (t / (long * 1500)) % 2, step = NURSE.slice();
        if (running && Math.floor(t / 180) % 2) { step[13] = '.op.po..'; step[14] = '.bb.bb..'; }
        person(1 + (u < 1 ? u : 2 - u) * long, HALL + .75, 0, step, '#2a2230', '#8d5a3b', '#7fc3e8');
      }
      var on = links.filter(function (a) { return a.getAttribute('aria-current'); })[0];
      if (on) { var p = on.head, py = Math.round(p[1]) - 11 + (running ? Math.floor(t / 300) % 2 : 0), px = Math.round(p[0]); G.fillStyle = OUT; G.fillRect(px - 3, py - 1, 6, 5); for (var i = 0; i < 5; i++) G.fillRect(px - 5 + i, py + 3 + i, 10 - i * 2, 1); G.fillStyle = '#BE83FF'; G.fillRect(px - 2, py, 4, 4); for (i = 0; i < 3; i++) G.fillRect(px - 3 + i, py + 4 + i, 6 - i * 2, 1); }
    }
    var running = !still, seen = true, clock = 4000, last = 0;
    function tick(now) { if (!running || !seen) return; if (now - last > 90) { clock += Math.min(now - last, 200); last = now; frame(clock); } requestAnimationFrame(tick); }
    function sync() { button.textContent = running ? 'Pause' : 'Play'; }
    button.addEventListener('click', function () { running = !running; sync(); if (running) requestAnimationFrame(tick); else frame(clock); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var was = seen; seen = es[es.length - 1].isIntersecting; if (seen && !was) requestAnimationFrame(tick); }).observe(cv);

    // The patients themselves are clickable for a mouse or finger; the links do the same for everyone
    function near(e) {
      var b = cv.getBoundingClientRect(), x = (e.clientX - b.left) * cv.width / b.width, y = (e.clientY - b.top) * cv.height / b.height;
      return links.filter(function (a) { return Math.abs(a.head[0] - x) < 14 && y > a.head[1] - 6 && y < a.head[1] + 34; })[0];
    }
    cv.addEventListener('mousemove', function (e) { cv.style.cursor = near(e) ? 'pointer' : ''; });
    cv.addEventListener('click', function (e) { var a = near(e); if (a) a.click(); });
    links.forEach(function (a) { a.style.left = a.spot[0] / cv.width * 100 + '%'; a.style.top = a.spot[1] / cv.height * 100 + '%'; });
    box.classList.add('is-drawn'); sync(); requestAnimationFrame(tick);
    return function () { frame(clock); };
  }

  // ---- one chart at a time ----
  function group(boxId, chartsId, withBeds) {
    var box = document.getElementById(boxId), beds = [].slice.call(box.querySelectorAll('.bed')), charts = document.getElementById(chartsId), redraw = room(box, withBeds);
    function show(id) {
      if (!beds.some(function (b) { return b.dataset.id === id; })) id = beds[0].dataset.id;
      beds.forEach(function (b) { if (b.dataset.id === id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      [].forEach.call(charts.children, function (c) { if (c.classList.contains('chart')) c.hidden = c.id !== 'chart-' + id; });
      redraw();
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.bed');
      if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(b.dataset.id);
      history.replaceState(null, '', '#chart-' + b.dataset.id);
      document.getElementById('chart-' + b.dataset.id).scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' });
    });
    function fromHash() { show(location.hash.replace('#chart-', '')); }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
  group('ward-room', 'ward-charts', true);
  group('ail-room', 'ail-charts', false);
})();

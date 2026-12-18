// The floor plan on /departments/. Original pixel art, drawn with the same isometric helpers as Doe Corp HQ.
// Without JavaScript the map stays hidden and the list of rooms does the job.
(function () {
  'use strict';
  var map = document.getElementById('dept-map'), cv = document.getElementById('dept-cv');
  if (!map || !cv.getContext) return;
  var T = 16, OX = 170, OY = 40, RW = 5, RD = 4, OUT = '#1d1b26';
  var out = cv.getContext('2d'), base = document.createElement('canvas');
  base.width = cv.width; base.height = cv.height;
  var G = base.getContext('2d');

  // ---- isometric helpers ----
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
  function box(x, y, z, w, d, h, c) { onL(y + d, x, x + w, z, z + h, c[1]); onR(x + w, y, y + d, z, z + h, c[2]); flat(x, y, w, d, z + h, c[0]); }
  function sprite(rows, x, y, pal) { rows.forEach(function (row, r) { for (var q = 0; q < row.length; q++) if (pal[row[q]]) { G.fillStyle = pal[row[q]]; G.fillRect(x + q, y + r, 1, 1); } }); }
  function mix(a, b, t) { function v(h, i) { return parseInt(h.substr(i, 2), 16); } return '#' + [1, 3, 5].map(function (i) { return Math.round(v(a, i) + (v(b, i) - v(a, i)) * t).toString(16).padStart(2, '0'); }).join(''); }
  function F(c, top) { return [top || mix(c, '#ffffff', .25), c, mix(c, '#000000', .2)]; }
  var things = [];
  function add(x, y, fn) { things.push({ k: x + y, fn: fn }); }

  // ---- people ----
  var BODY = ['..oooo..', '.ohhhho.', 'ohhhhhho', 'ohssssho', 'osesseso', '.osssso.', '..osso..', '.otttto.', 'otttttto', 'otTttTto', 'otTttTto', 'osppppso', '.oppppo.', '.op..po.', '.bb..bb.'];
  var LONG = BODY.slice(); LONG[4] = 'hsessesh'; LONG[5] = 'hhsssshh'; LONG[6] = 'hhossohh';
  var HAT = BODY.slice(); HAT[1] = '.oyyyyo.'; HAT[2] = 'yyyyyyyy';
  function person(x, y, z, rows, h, s, t) {
    var p = P(x, y, z);
    sprite(rows, Math.round(p[0]) - 4, Math.round(p[1]) - 15, { o: OUT, e: OUT, h: h, s: s, t: t, T: mix(t, '#000000', .2), p: '#34384d', b: '#25222e', y: '#f2c14b' });
  }

  // ---- furniture ----
  var WHITE = F('#e4e0ec', '#ffffff'), WOOD = F('#9b6b45', '#c08e60'), DARK = F('#2c2e3b', '#454858'), STEEL = F('#8b92a3', '#b7bdca'), PURPLE = F('#7536c4', '#9a63dd'), CRATE = F('#b98a52', '#d4a56c'), GREEN = F('#4f8a45', '#6aa65a');
  function desk(x, y, w, c) { add(x + w / 2, y + .35, function () { box(x, y, 0, w, .7, 9, c); box(x + w - .6, y + .15, 9, .4, .3, 7, DARK); onL(y + .45, x + w - .55, x + w - .25, 10.5, 15, '#86cfee'); flat(x + .25, y + .2, .5, .25, 9, '#fffefa'); }); }
  function plant(x, y) { add(x + .2, y + .2, function () { box(x, y, 0, .4, .4, 5, F('#b5673e')); box(x - .08, y - .08, 5, .56, .56, 8, GREEN); }); }
  function cone(x, y) { add(x + .15, y + .15, function () { box(x, y, 0, .36, .36, 1.5, F('#ee7a2c')); box(x + .1, y + .1, 1.5, .16, .16, 6, F('#ee7a2c')); onL(y + .26, x + .1, x + .26, 3, 5, '#ffffff'); }); }
  function crate(x, y, s) { add(x + s / 2, y + s / 2, function () { box(x, y, 0, s, s, s * 14, CRATE); onL(y + s, x + s * .42, x + s * .58, 0, s * 14, '#8f6738'); }); }
  function bed(x, y, blanket, patient, pal) {
    add(x + .6, y + 1, function () {
      box(x, y, 0, 1.2, 2.1, 6, WHITE); box(x, y - .1, 0, 1.2, .12, 13, WOOD); flat(x + .2, y + .12, .8, .55, 6.5, '#d9c8f2');
      if (patient) { var p = P(x + .6, y + .5, 8); sprite(patient, Math.round(p[0]) - 4, Math.round(p[1]) - 7, pal); }
      box(x, y + .85, 6, 1.2, 1.25, 2, F(blanket));
    });
  }
  function rack(x, y) { add(x + .4, y + .35, function () { box(x, y, 0, .9, .7, 28, F('#3a3d4b', '#555a6c')); for (var z = 4; z < 26; z += 4) onL(y + .7, x + .1, x + .8, z, z + 2.5, '#20232f'); }); }
  function tape(x, y) { for (var i = 0; i < 8; i++) { flat(x + .5 + i * .5, y + 3.4, .25, .16, 0, '#f2c14b'); flat(x + .75 + i * .5, y + 3.4, .25, .16, 0, '#2c2e3b'); } }
  var LOCK = ['..gggg..', '..g..g..', 'aaaaaaaa', 'aWEaaWEa', 'aaaaaaaa', 'aaakkaaa', 'aaaaaaaa'], LOCKPAL = { g: '#9c94ae', a: '#e0a43a', W: '#ffffff', E: OUT, k: OUT };
  var SERVER = ['kkkkkkkk', 'kggggggk', 'kWEggWEk', 'kggggggk', 'kgrrrrgk', 'kggggggk', 'kkkkkkkk'], SERVERPAL = { k: OUT, g: '#8b92a3', W: '#ffffff', E: OUT, r: '#d8433a' };

  // ---- rooms: x, y is the room's back corner. `live` runs on every frame, on top ----
  var ROOMS = {
    identity: { floor: ['#dccdf3', '#d2c0ee'], build: function (x, y) {
      add(-9, 0, function () { onL(.08, x + 1.2, x + 2.8, 11, 25, '#fffefa'); onL(.09, x + 1.6, x + 2.4, 13, 18, '#e0a43a'); onL(.09, x + 1.7, x + 1.85, 18, 22, '#9c94ae'); onL(.09, x + 2.15, x + 2.3, 18, 22, '#9c94ae'); onL(.09, x + 1.7, x + 2.3, 21, 23, '#9c94ae'); });
      add(x + 1.6, y + 1, function () { person(x + 1.5, y + 1.1, 3, LONG, '#5b3f8c', '#e9b98f', '#ffffff'); });
      desk(x + .9, y + 1.4, 1.7, WOOD); bed(x + 3.3, y + .7, '#7fb89a', LOCK, LOCKPAL); plant(x + .4, y + 3);
    } },
    quarantine: { build: function (x, y) {
      crate(x + 1.9, y + 1.1, .9);
      add(x + 2.5, y + 2.1, function () { var g = 'rgba(159,211,234,.38)'; onL(y + 2.4, x + 1.2, x + 3.4, 0, 22, g); onR(x + 3.4, y + .6, y + 2.4, 0, 22, g); [[1.2, 2.3], [3.3, 2.3], [3.3, .5]].forEach(function (c) { box(x + c[0], y + c[1], 0, .12, .12, 22, STEEL); }); });
      add(x + 4.2, y + 2.8, function () { person(x + 4.1, y + 2.8, 0, HAT, '#6b4a2e', '#c98d5f', '#ee7a2c'); }); cone(x + .6, y + 2.8);
    } },
    diagnostics: { floor: ['#cbe8df', '#bfe0d6'], build: function (x, y) {
      add(-9, 0, function () { onL(.1, x + .5, x + 3.6, 9, 27, '#20232f'); });
      add(x + 1.9, y + 1.1, function () { person(x + 1.9, y + 1.2, 3, LONG, '#2b2033', '#f0c6a0', '#a47cf0'); });
      desk(x + 1, y + 1.5, 2, WHITE); rack(x + 3.9, y + .2); plant(x + 4.2, y + 3);
    }, live: function (x, y, t) {
      for (var s = 0; s < 3; s++) for (var i = 0; i < 12; i++) {
        var h = 2 + 8 * Math.abs(Math.sin((i + Math.floor(t / 400)) * (.7 + s * .31) + s)), u = x + .62 + s * 1 + i * .07;
        onL(.1, u, u + .07, 11, 11 + h, ['#70e5a5', '#be83ff', '#86cfee'][s]);
      }
    } },
    icu: { floor: ['#d3e4f3', '#c7dbed'], build: function (x, y) {
      bed(x + .9, y + .7, '#8fb4dc', SERVER, SERVERPAL);
      add(x + 2.5, y + .5, function () { box(x + 2.45, y + .4, 0, .12, .12, 14, STEEL); box(x + 2.1, y + .3, 14, .9, .3, 10, DARK); });
      add(x + 2.8, y + 2, function () { person(x + 2.8, y + 2.1, 0, BODY, '#2a2230', '#8d5a3b', '#7fb89a'); });
      add(x + 4, y + 2, function () { box(x + 3.7, y + 1.6, 0, .8, .8, 9, F('#f2c14b')); box(x + 3.9, y + 1.8, 9, .4, .4, 3, F('#d8433a', '#f07a70')); });
    }, live: function (x, y, t) {
      var shape = [0, 0, 0, 1, -1, 5, -2, 0, 0, 0, 0, 0], at = Math.floor(t / 130) % 18;
      shape.forEach(function (h, i) { if (i <= at) onL(y + .61, x + 2.18 + i * .06, x + 2.25 + i * .06, 17 + h, 18.5 + h, '#70e5a5'); });
    } },
    phish: { floor: ['#f5dfcb', '#efd5bd'], build: function (x, y) {
      add(x + 1.6, y + .9, function () { box(x + .5, y + .4, 0, 2.4, .9, 5, WOOD); box(x + .5, y + .4, 5, 2.4, .9, 15, ['#bfe9f5', '#6fc0de', '#5aa9c9']); onL(y + 1.3, x + .5, x + 2.9, 5, 7, '#e8cf9c'); onL(y + 1.31, x + .8, x + .9, 7, 13, '#4f8a45'); onL(y + 1.31, x + 2.5, x + 2.6, 7, 11, '#4f8a45'); });
      add(x + 2, y + 2.1, function () { person(x + 2, y + 2.2, 3, BODY, '#c2873e', '#f3d0b0', '#4f7fd0'); });
      desk(x + 1.1, y + 2.5, 1.9, PURPLE);
      add(x + 4, y + 1.6, function () { box(x + 3.6, y + 1.2, 0, .9, .8, 8, STEEL); [0, 1, 2].forEach(function (i) { box(x + 3.7 + i * .04, y + 1.3, 8 + i * 1.5, .6, .5, 1.5, ['#fffefa', '#cfc8bb', '#b8b0a2']); }); flat(x + 3.95, y + 1.45, .25, .2, 12.5, '#d8433a'); });
    }, live: function (x, y, t) {
      var u = (t / 5200) % 2, right = u < 1, p = P(x + .85 + (right ? u : 2 - u) * 1.35, y + 1.32, 13 + Math.sin(t / 500));
      var fish = right ? ['a.aaa..', 'aaaaaWa', 'aaaaaaa', 'a.aaa..'] : ['..aaa.a', 'aWaaaaa', 'aaaaaaa', '..aaa.a'];
      sprite(fish, Math.round(p[0]) - 3, Math.round(p[1]) - 2, { a: '#ee7a2c', W: OUT });
    } },
    pathology: { build: function (x, y) {
      add(x + 2, y + 1.3, function () { box(x + .8, y + .9, 0, 2.6, .8, 9, STEEL); box(x + 1.7, y + 1, 9, .7, .6, 5, WHITE); box(x + 1.9, y + 1.1, 14, .3, .3, 5, WHITE); });
      crate(x + 3.7, y + 2.1, .8); cone(x + .7, y + 2.7);
    } },
    occupational: { build: function (x, y) {
      [0, 1, 2].forEach(function (i) { add(x + 1.2, y + 1 + i * .01, function () { box(x + .8, y + .8, i * 4, .8, .8, 2, F('#8f55d6')); box(x + .8, y + .8, i * 4 + 2, .8, .12, 6, F('#8f55d6')); }); });
      add(x + 3.2, y + 1.5, function () { person(x + 3.1, y + 1.6, 0, HAT, '#2a2230', '#8d5a3b', '#f2b84b'); }); crate(x + 3.8, y + .7, .7); cone(x + 1, y + 2.7);
    } },
    discharge: { build: function (x, y) {
      [0, 1, 2].forEach(function (i) { add(x + 1.2 + i, y + 1, function () { box(x + .8 + i, y + .8, 0, .8, .7, 5, F('#7fb89a')); box(x + .8 + i, y + .7, 5, .8, .12, 8, F('#7fb89a')); }); });
      add(x + 2.4, y + 2.4, function () { box(x + 2, y + 2, 0, .8, .7, 6, CRATE); box(x + 2.15, y + 2.15, 6, .3, .3, 5, GREEN); onL(y + 2.35, x + 2.5, x + 2.7, 6, 9, '#fffefa'); }); cone(x + 3.8, y + 2.6);
    } }
  };
  var pins = [].slice.call(map.querySelectorAll('.dept-pin'));
  var rooms = pins.map(function (a, i) {
    var x = (i % 4) * RW, y = i < 4 ? 0 : RD + 2, at = i < 4 ? P(x + 3.5, y + RD + .4) : P(x + RW / 2, y + RD + .55);
    a.style.left = at[0] / cv.width * 100 + '%'; a.style.top = at[1] / cv.height * 100 + '%';
    return { id: a.dataset.id, x: x, y: y, open: a.classList.contains('is-open'), art: ROOMS[a.dataset.id] || { build: function () {} } };
  });

  // ---- the still picture, drawn once ----
  var WALL = ['#f6f1fb', '#e2d8ef', '#c9bcdc'], LOW = ['#fffefa', '#d9cfe6', '#bfb1d2'];
  box(-.15, -.15, -7, 20.3, 10.3, 7, ['#8d84a0', '#6d6480', '#585068']);
  for (var cx = 0; cx < 20; cx++) for (var cy = 4; cy < 6; cy++) flat(cx, cy, 1, 1, 0, (cx + cy) % 2 ? '#f1ead8' : '#e6dcc4');
  rooms.forEach(function (r) {
    var c = r.open && r.art.floor || ['#c9c5cf', '#c0bbc7'];
    for (var i = 0; i < RW; i++) for (var j = 0; j < RD; j++) flat(r.x + i, r.y + j, 1, 1, 0, c[(i + j) % 2]);
    if (!r.open) tape(r.x, r.y);
    r.art.build(r.x, r.y);
  });
  box(-.15, -.15, 0, 20.15, .15, 30, WALL); box(-.15, 0, 0, .15, 10, 30, WALL);
  [[6.2, 8.8]].forEach(function (w) { onL(.02, w[0], w[1], 12, 24, '#8d82a6'); onL(.03, w[0] + .1, w[1] - .1, 13.5, 22.5, '#a9dcf0'); });
  [[1, 3], [7, 9]].forEach(function (w) { onR(.02, w[0], w[1], 12, 24, '#8d82a6'); onR(.03, w[0] + .1, w[1] - .1, 13.5, 22.5, '#a9dcf0'); });
  function wall(x, y, w, d) { add(x + w / 2, y + d / 2, function () { box(x, y, 0, w, d, 9, LOW); }); }
  for (var k = 0; k < 20; k++) [4, 6].forEach(function (y) { if (k % 5 !== 2) wall(k, y - .07, 1, .14); });   // a door in the middle of each room
  [5, 10, 15].forEach(function (x) { [0, 1, 2, 3, 6, 7, 8, 9].forEach(function (y) { wall(x - .07, y, .14, 1); }); });
  things.sort(function (a, b) { return a.k - b.k; }).forEach(function (o) { o.fn(); });

  // ---- every frame: the picture, what moves, and the porter doing the rounds ----
  var hot = null;
  function frame(t) {
    G = out; out.clearRect(0, 0, cv.width, cv.height); out.drawImage(base, 0, 0);
    rooms.forEach(function (r) { if (r.open && r.art.live) r.art.live(r.x, r.y, t); });
    var u = (t / 26000) % 2, x = .8 + (u < 1 ? u : 2 - u) * 18, step = Math.floor(t / 180) % 2, rows = BODY.slice();
    if (running && step) { rows[13] = '.op.po..'; rows[14] = '.bb.bb..'; }
    var cart = x + (u < 1 ? .7 : -1.2);
    if (u >= 1) person(x, 5, 0, rows, '#7a2f2a', '#a8744f', '#8f55d6');
    box(cart, 4.75, 2, .7, .5, 4, STEEL); box(cart + .1, 4.8, 6, .5, .4, 5, DARK);
    if (u < 1) person(x, 5, 0, rows, '#7a2f2a', '#a8744f', '#8f55d6');
    if (hot) {
      var c = [P(hot.x, hot.y), P(hot.x + RW, hot.y), P(hot.x + RW, hot.y + RD), P(hot.x, hot.y + RD), P(hot.x, hot.y)];
      out.strokeStyle = '#7536c4'; out.lineWidth = 2; out.beginPath(); c.forEach(function (p) { out.lineTo(p[0], p[1]); }); out.stroke();
    }
  }

  var pause = document.getElementById('dept-pause'), running = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = true, clock = 4000, last = 0;
  function tick(now) {
    if (running && seen && now - last > 90) { clock += Math.min(now - last, 200); last = now; frame(clock); }
    if (running && seen) requestAnimationFrame(tick);
  }
  function sync() { pause.textContent = running ? 'Pause' : 'Play'; }
  pause.addEventListener('click', function () { running = !running; sync(); if (running) requestAnimationFrame(tick); else frame(clock); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    var was = seen; seen = es[es.length - 1].isIntersecting;
    if (seen && !was && running) requestAnimationFrame(tick);
  }).observe(cv);

  // The whole room is clickable for a mouse; the numbered links do the same for everyone
  function roomAt(e) {
    var b = cv.getBoundingClientRect(), px = (e.clientX - b.left) * cv.width / b.width - OX, py = (e.clientY - b.top) * cv.height / b.height - OY;
    var x = (px / T + py / (T / 2)) / 2, y = (py / (T / 2) - px / T) / 2;
    return rooms.filter(function (r) { return x >= r.x && x < r.x + RW && y >= r.y && y < r.y + RD; })[0] || null;
  }
  function light(r) { if (r === hot) return; hot = r; cv.style.cursor = r ? 'pointer' : ''; if (!running) frame(clock); }
  cv.addEventListener('mousemove', function (e) { light(roomAt(e)); });
  cv.addEventListener('mouseleave', function () { light(null); });
  cv.addEventListener('click', function (e) { var r = roomAt(e); if (r) location.hash = 'dept-' + r.id; });
  pins.forEach(function (a, i) {
    ['mouseenter', 'focus'].forEach(function (n) { a.addEventListener(n, function () { light(rooms[i]); }); });
    ['mouseleave', 'blur'].forEach(function (n) { a.addEventListener(n, function () { light(null); }); });
  });
  map.hidden = false; sync(); frame(clock); if (running) requestAnimationFrame(tick);
})();

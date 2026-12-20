// The floor plan on /departments/. Original pixel art, drawn to match Doe Corp HQ and the rooms on /ward/.
// Everything is laid out from _data/departments.yml: to add a room, edit that file. New kinds of furniture go in FURNITURE below.
// Without JavaScript the map stays hidden and the list of rooms does the job.
(function () {
  'use strict';
  var map = document.getElementById('dept-map'), cv = document.getElementById('dept-cv');
  if (!map || !cv.getContext) return;
  var T = 16, OUT = '#1d1b26';

  // ---- the floor, worked out from its rooms ----
  var rooms = JSON.parse(document.getElementById('dept-data').textContent).filter(function (r) { return r.floor === 0; }).map(function (r) {
    return { id: r.id, x: r.at[0], y: r.at[1], w: r.size[0], d: r.size[1], built: r.state !== 'building', tiles: r.tiles, furniture: r.furniture || [] };
  });
  if (!rooms.length) return;
  function edge(pick, f) { return pick.apply(0, rooms.map(f)); }
  var X0 = edge(Math.min, function (r) { return r.x; }), X1 = edge(Math.max, function (r) { return r.x + r.w; });
  var Y0 = edge(Math.min, function (r) { return r.y; }), Y1 = edge(Math.max, function (r) { return r.y + r.d; });
  function roomOn(x, y) { return rooms.filter(function (r) { return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.d; })[0] || null; }
  function hallRow(y) { return y >= Y0 && y < Y1 && !rooms.some(function (r) { return y >= r.y && y < r.y + r.d; }); }
  function hallCol(x) { return x >= X0 && x < X1 && !rooms.some(function (r) { return x >= r.x && x < r.x + r.w; }); }
  function hall(x, y) { return x >= X0 && x < X1 && y >= Y0 && y < Y1 && (hallRow(y) || hallCol(x)); }
  // What a tile belongs to: a room, the corridor, or an empty plot
  function owner(x, y) { var r = roomOn(x, y); return r ? r.id : hall(x, y) ? 'hall' : ''; }

  var OX = 10 + (Y1 - X0) * T, OY = 44 - (X0 + Y0) * T / 2;
  cv.width = (X1 - X0 + Y1 - Y0) * T + 20; cv.height = (X1 - X0 + Y1 - Y0) * T / 2 + 60;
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

  // ---- furniture: x, y is where it stands. `live` pieces also draw on every frame, on top ----
  var WHITE = F('#e4e0ec', '#ffffff'), WOOD = F('#b87440', '#d8965e'), DARK = F('#2c2e3b', '#454858'), STEEL = F('#8b92a3', '#b7bdca'), PURPLE = F('#7536c4', '#9a63dd'), CRATE = F('#b98a52', '#d4a56c'), GREEN = F('#3f9c4c', '#63c060'), RED = F('#d8412b', '#f07a66');
  var COLOURS = { white: WHITE, wood: WOOD, purple: PURPLE, steel: STEEL }, BLANKETS = { green: '#3fb57a', blue: '#6f9fe0' };
  var TILES = { lavender: ['#e2d4f7', '#d6c5f1'], mint: ['#c9ece2', '#b9e2d6'], blue: ['#cbe3fa', '#b9d6f4'], peach: ['#fbdcc0', '#f5cda9'], concrete: ['#c9c5cf', '#c0bbc7'] };
  var LOOKS = {   // hair style, hair, skin, top
    'kay-twin': [LONG, '#3b2530', '#c98f66', '#ffffff'], analyst: [LONG, '#2b2033', '#f0c6a0', '#a47cf0'], archivist: [BODY, '#6b4a2e', '#f0c6a0', '#e0a43a'], medic: [BODY, '#2a2230', '#8d5a3b', '#7fb89a'], receptionist: [BODY, '#c2873e', '#f3d0b0', '#4f7fd0'],
    'builder-orange': [HAT, '#6b4a2e', '#c98d5f', '#ee7a2c'], 'builder-yellow': [HAT, '#2a2230', '#8d5a3b', '#f2b84b'], porter: [BODY, '#7a2f2a', '#a8744f', '#8f55d6']
  };
  var PATIENTS = {
    padlock: [['..gggg..', '..g..g..', 'aaaaaaaa', 'aWEaaWEa', 'aaaaaaaa', 'aaakkaaa', 'aaaaaaaa'], { g: '#9c94ae', a: '#e0a43a', W: '#ffffff', E: OUT, k: OUT }],
    server: [['kkkkkkkk', 'kggggggk', 'kWEggWEk', 'kggggggk', 'kgrrrrgk', 'kggggggk', 'kkkkkkkk'], { k: OUT, g: '#8b92a3', W: '#ffffff', E: OUT, r: '#d8433a' }]
  };
  var WALLED = -1e6, BEHIND = -1e7;   // things hung on the back walls go behind everything else
  function pane(on, at, a, w) { on(at + .02, a, a + w, 14, 27, '#8d82a6'); on(at + .03, a + .1, a + w - .1, 15.5, 25.5, '#a9dcf0'); on(at + .04, a + w / 2 - .03, a + w / 2 + .03, 15.5, 25.5, '#8d82a6'); }
  function heater(on, at, a, w) { on(at + .02, a, a + w, 2, 9, '#ffffff'); for (var i = .06; i < w - .05; i += .14) on(at + .03, a + i, a + i + .06, 2.5, 8.5, '#b9b1a2'); }
  var FURNITURE = {
    window: function (x, y) { add(BEHIND, 0, function () { pane(onL, y, x, 2.6); }); },
    'window-left': function (x, y) { add(BEHIND, 0, function () { pane(onR, x, y, 2); }); },
    radiator: function (x, y, o) { add(BEHIND, 1, function () { heater(onL, y, x, o.w || 1.4); }); },
    'radiator-left': function (x, y, o) { add(BEHIND, 1, function () { heater(onR, x, y, o.w || 1.2); }); },
    cross: function (x, y) { add(WALLED, 0, function () { onL(y + .03, x, x + .9, 16, 29, '#ffffff'); onL(y + .04, x + .36, x + .54, 18, 27, '#d8412b'); onL(y + .04, x + .17, x + .73, 21, 24, '#d8412b'); }); },
    bin: function (x, y) { add(x + .2, y + .2, function () { box(x, y, 0, .4, .4, 8, STEEL); flat(x + .08, y + .08, .24, .24, 8, '#2c2e3b'); }); },
    'drinks-machine': function (x, y) { add(x + .35, y + .35, function () { box(x, y, 0, .7, .7, 22, RED); onL(y + .7, x + .07, x + .47, 8, 20, '#dff4ff'); ['#f2b84b', '#55c995', '#7536c4', '#4f7fd0', '#ef6a5f', '#f2b84b'].forEach(function (c, i) { onL(y + .7, x + .11 + i % 2 * .18, x + .23 + i % 2 * .18, 9 + (i >> 1) * 3.6, 11.5 + (i >> 1) * 3.6, c); }); onL(y + .7, x + .54, x + .63, 12, 16, '#70e5a5'); }); },
    'lock-poster': function (x, y) { add(WALLED, 0, function () { onL(y + .08, x, x + 1.4, 14, 30, '#7536c4'); onL(y + .09, x + .25, x + 1.15, 16, 22, '#f2b84b'); onL(y + .09, x + .62, x + .78, 17.5, 20.5, OUT); onL(y + .09, x + .34, x + 1.06, 22, 28, '#ffffff'); onL(y + .1, x + .5, x + .9, 22, 26.5, '#7536c4'); }); },
    person: function (x, y, o) { add(x, y - .05, function () { person.apply(0, [x, y, o.seated ? 3 : 0].concat(LOOKS[o.look])); }); },
    desk: function (x, y, o) { var w = o.w || 1.8; add(x + w / 2, y + .35, function () { box(x, y, 0, w, .7, 9, COLOURS[o.colour] || WHITE); box(x + w - .6, y + .15, 9, .4, .3, 7, DARK); onL(y + .45, x + w - .55, x + w - .25, 10.5, 15, '#86cfee'); flat(x + .25, y + .2, .5, .25, 9, '#fffefa'); }); },
    plant: function (x, y) { add(x + .2, y + .2, function () { box(x, y, 0, .4, .4, 5, F('#b5673e')); box(x - .08, y - .08, 5, .56, .56, 8, GREEN); }); },
    cone: function (x, y) { add(x + .15, y + .15, function () { box(x, y, 0, .36, .36, 1.5, F('#ee7a2c')); box(x + .1, y + .1, 1.5, .16, .16, 6, F('#ee7a2c')); onL(y + .26, x + .1, x + .26, 3, 5, '#ffffff'); }); },
    crate: function (x, y, o) { var s = o.size || .8; add(x + s / 2, y + s / 2, function () { box(x, y, 0, s, s, s * 14, CRATE); onL(y + s, x + s * .42, x + s * .58, 0, s * 14, '#8f6738'); }); },
    bed: function (x, y, o) {
      add(x + .6, y + 1, function () {
        box(x, y, 0, 1.2, 2.1, 6, WHITE); box(x, y - .1, 0, 1.2, .12, 14, WOOD); flat(x + .2, y + .12, .8, .55, 6.5, '#d9c8f2');
        if (PATIENTS[o.patient]) { var p = P(x + .6, y + .5, 10); sprite(PATIENTS[o.patient][0], Math.round(p[0]) - 4, Math.round(p[1]) - 7, PATIENTS[o.patient][1]); }
        box(x, y + .85, 6, 1.2, 1.25, 3, F(BLANKETS[o.blanket] || BLANKETS.blue)); flat(x, y + .85, 1.2, .22, 9.1, '#ffffff');
        box(x, y + 2.1, 0, 1.2, .1, 8, WOOD); onL(y + 2.21, x + .4, x + .8, 2, 7, '#fffefa');
      });
    },
    rack: function (x, y) { add(x + .4, y + .35, function () { box(x, y, 0, .9, .7, 28, F('#3a3d4b', '#555a6c')); for (var z = 4; z < 26; z += 4) onL(y + .7, x + .1, x + .8, z, z + 2.5, '#20232f'); }); },
    'glass-cell': function (x, y) { add(x + 1.3, y + 1.6, function () { var g = 'rgba(159,211,234,.38)'; onL(y + 1.9, x, x + 2.2, 0, 22, g); onR(x + 2.2, y + .1, y + 1.9, 0, 22, g); [[0, 1.8], [2.1, 1.8], [2.1, 0]].forEach(function (c) { box(x + c[0], y + c[1], 0, .12, .12, 22, STEEL); }); }); },
    screens: { build: function (x, y) { add(WALLED, 0, function () { onL(y + .1, x, x + 3.1, 9, 27, '#20232f'); }); }, live: function (x, y, t) {
      for (var s = 0; s < 3; s++) for (var i = 0; i < 12; i++) {
        var h = 2 + 8 * Math.abs(Math.sin((i + Math.floor(t / 400)) * (.7 + s * .31) + s)), u = x + .12 + s + i * .07;
        onL(y + .1, u, u + .07, 11, 11 + h, ['#70e5a5', '#be83ff', '#86cfee'][s]);
      }
    } },
    'heart-monitor': { build: function (x, y) { add(x + .4, y + .2, function () { box(x + .35, y + .1, 0, .12, .12, 14, STEEL); box(x, y, 14, .9, .3, 10, DARK); }); }, live: function (x, y, t) {
      var at = Math.floor(t / 130) % 18;
      [0, 0, 0, 1, -1, 5, -2, 0, 0, 0, 0, 0].forEach(function (h, i) { if (i <= at) onL(y + .31, x + .08 + i * .06, x + .15 + i * .06, 17 + h, 18.5 + h, '#70e5a5'); });
    } },
    'red-button': function (x, y) { add(x + .3, y + .4, function () { box(x, y, 0, .8, .8, 9, F('#f2c14b')); box(x + .2, y + .2, 9, .4, .4, 3, F('#d8433a', '#f07a70')); }); },
    'fish-tank': { build: function (x, y) { add(x + 1.1, y + .5, function () { box(x, y, 0, 2.4, .9, 5, WOOD); box(x, y, 5, 2.4, .9, 15, ['#bfe9f5', '#6fc0de', '#5aa9c9']); onL(y + .9, x, x + 2.4, 5, 7, '#e8cf9c'); onL(y + .91, x + .3, x + .4, 7, 13, '#4f8a45'); onL(y + .91, x + 2, x + 2.1, 7, 11, '#4f8a45'); }); }, live: function (x, y, t) {
      var u = (t / 5200) % 2, right = u < 1, p = P(x + .35 + (right ? u : 2 - u) * 1.35, y + .92, 13 + Math.sin(t / 500));
      var fish = right ? ['a.aaa..', 'aaaaaWa', 'aaaaaaa', 'a.aaa..'] : ['..aaa.a', 'aWaaaaa', 'aaaaaaa', '..aaa.a'];
      sprite(fish, Math.round(p[0]) - 3, Math.round(p[1]) - 2, { a: '#ee7a2c', W: OUT });
    } },
    inbox: function (x, y) { add(x + .4, y + .4, function () { box(x, y, 0, .9, .8, 8, STEEL); [0, 1, 2].forEach(function (i) { box(x + .1 + i * .04, y + .1, 8 + i * 1.5, .6, .5, 1.5, ['#fffefa', '#cfc8bb', '#b8b0a2']); }); flat(x + .35, y + .25, .25, .2, 12.5, '#d8433a'); }); },
    'microscope-bench': function (x, y) { add(x + 1.2, y + .4, function () { box(x, y, 0, 2.6, .8, 9, STEEL); box(x + .9, y + .1, 9, .7, .6, 5, WHITE); box(x + 1.1, y + .2, 14, .3, .3, 5, WHITE); }); },
    'stacked-chairs': function (x, y) { [0, 1, 2].forEach(function (i) { add(x + .4, y + .2 + i * .01, function () { box(x, y, i * 4, .8, .8, 2, F('#8f55d6')); box(x, y, i * 4 + 2, .8, .12, 6, F('#8f55d6')); }); }); },
    seats: function (x, y, o) { for (var i = 0; i < (o.count || 3); i++) (function (a) { add(a + .4, y + .3, function () { box(a, y + .1, 0, .8, .7, 5, F('#3fa98a')); box(a, y, 5, .8, .12, 8, F('#3fa98a')); }); })(x + i); },
    'evidence-shelf': function (x, y) { add(x + .8, y + .3, function () {
      box(x, y, 0, 1.7, .5, 24, STEEL);
      for (var r = 0; r < 3; r++) { onL(y + .5, x + .06, x + 1.64, 2 + r * 7.5, 8 + r * 7.5, '#3a3d4b'); for (var i = 0; i < 3; i++) { var a = x + .12 + i * .51; onL(y + .5, a, a + .42, 2 + r * 7.5, 6.5 + r * 7.5, ['#d4a56c', '#b98af0', '#c9b48c'][(r + i) % 3]); onL(y + .51, a + .12, a + .3, 3.5 + r * 7.5, 5 + r * 7.5, '#fffefa'); } }
    }); },
    'filing-cabinet': function (x, y) { add(x + .3, y + .3, function () { box(x, y, 0, .6, .6, 17, F('#8f86a6', '#b9b0cc')); for (var i = 0; i < 3; i++) { onL(y + .6, x + .06, x + .54, 1.5 + i * 5, 5.5 + i * 5, '#a79ebd'); onL(y + .61, x + .2, x + .4, 3.5 + i * 5, 4.5 + i * 5, '#2c2e3b'); } }); },
    'leaving-box': function (x, y) { add(x + .4, y + .4, function () { box(x, y, 0, .8, .7, 6, CRATE); box(x + .15, y + .15, 6, .3, .3, 5, GREEN); onL(y + .35, x + .5, x + .7, 6, 9, '#fffefa'); }); }
  };
  function tape(r) { for (var i = 0; i < (r.w - 1) * 2; i++) { flat(r.x + .5 + i * .5, r.y + r.d - .6, .25, .16, 0, '#f2c14b'); flat(r.x + .75 + i * .5, r.y + r.d - .6, .25, .16, 0, '#2c2e3b'); } }

  // ---- labels: in the corridor if the room opens onto it at the front, otherwise along the front edge ----
  var pins = [].slice.call(map.querySelectorAll('.dept-pin'));
  pins.forEach(function (a) {
    var r = rooms.filter(function (o) { return o.id === a.dataset.id; })[0];
    var at = hallRow(r.y + r.d) ? P(r.x + r.w * .7, r.y + r.d + .4) : P(r.x + r.w / 2, r.y + r.d + .55);
    a.style.left = 'max(' + at[0] / cv.width * 100 + '%, var(--pin))'; a.style.top = at[1] / cv.height * 100 + '%';
    r.pin = a;
  });

  // ---- the still picture, drawn once ----
  var WALL = ['#ffffff', '#e9e0f7', '#d5c8ec'], LOW = ['#ffffff', '#e6dcf6', '#c8b8e4'], live = [], x, y;
  box(X0 - .15, Y0 - .15, -7, X1 - X0 + .3, Y1 - Y0 + .3, 7, ['#8d84a0', '#6d6480', '#585068']);
  for (x = X0; x < X1; x++) for (y = Y0; y < Y1; y++) if (hall(x, y)) flat(x, y, 1, 1, 0, (x + y) & 1 ? '#f6ecd2' : '#eadcb8'); else if (!owner(x, y) && (x + y) & 1) flat(x, y, 1, 1, 0, '#857b99');
  rooms.forEach(function (r) {
    var c = r.built && TILES[r.tiles] || TILES.concrete;
    for (var i = 0; i < r.w; i++) for (var j = 0; j < r.d; j++) flat(r.x + i, r.y + j, 1, 1, 0, c[(i + j) % 2]);
    if (!r.built) tape(r);
    r.furniture.forEach(function (o) {
      var f = FURNITURE[o.is], fx = r.x + o.at[0], fy = r.y + o.at[1];
      if (!f) { console.warn('No furniture called ' + o.is + ' (' + r.id + ')'); return; }
      (f.build || f)(fx, fy, o);
      if (f.live && r.built) live.push(function (t) { f.live(fx, fy, t); });
    });
  });
  // Tall walls along the back, except beside an empty plot
  for (x = X0; x < X1; x++) if (owner(x, Y0)) box(x - (x === X0 ? .15 : 0), Y0 - .15, 0, x === X0 ? 1.15 : 1, .15, 34, WALL);
  for (y = Y0; y < Y1; y++) if (owner(X0, y)) box(X0 - .15, y, 0, .15, 1, 34, WALL);
  // Two-tone paint along the bottom. An unfinished room only has bare plaster
  function painted(x, y) { var r = roomOn(x, y); return r ? r.built : hall(x, y); }
  for (x = X0; x < X1; x++) if (painted(x, Y0)) { onL(Y0 + .005, x, x + 1, 0, 11, '#a9dccb'); onL(Y0 + .005, x, x + 1, 11, 12, '#ffffff'); }
  for (y = Y0; y < Y1; y++) if (painted(X0, y)) { onR(X0 + .005, y, y + 1, 0, 11, '#8ccab6'); onR(X0 + .005, y, y + 1, 11, 12, '#e9e0f7'); }
  // Low walls wherever two different spaces meet, with one door from each room into the corridor
  function wall(x, y, w, d) { add(x + w / 2, y + d / 2, function () { box(x, y, 0, w, d, 9, LOW); }); }
  var doors = {};
  rooms.forEach(function (r) {
    var mx = r.x + Math.floor(r.w / 2), my = r.y + Math.floor(r.d / 2);
    var way = [['h', mx, r.y + r.d, mx, r.y + r.d], ['h', mx, r.y, mx, r.y - 1], ['v', r.x + r.w, my, r.x + r.w, my], ['v', r.x, my, r.x - 1, my]].filter(function (w) { return owner(w[3], w[4]) === 'hall'; })[0];
    if (way) doors[way.slice(0, 3)] = 1;
  });
  for (x = X0; x < X1; x++) for (y = Y0 + 1; y < Y1; y++) if (owner(x, y) !== owner(x, y - 1) && !doors[['h', x, y]]) wall(x, y - .07, 1, .14);
  for (x = X0 + 1; x < X1; x++) for (y = Y0; y < Y1; y++) if (owner(x, y) !== owner(x - 1, y) && !doors[['v', x, y]]) wall(x - .07, y, .14, 1);
  // The long corridor gets a drinks machine and a bin, whatever the rooms are
  var main = Y0; while (main < Y1 && !hallRow(main)) main++;
  if (main < Y1) { FURNITURE['drinks-machine'](X0 + .2, main + .15); FURNITURE.bin(X0 + 1.1, main + .15); }
  things.sort(function (a, b) { return a.k - b.k; }).forEach(function (o) { o.fn(); });

  // ---- every frame: the picture, what moves, and the porter doing the rounds ----
  var hot = null;
  function frame(t) {
    G = out; out.clearRect(0, 0, cv.width, cv.height); out.drawImage(base, 0, 0);
    live.forEach(function (fn) { fn(t); });
    if (walk !== null) porter(t);
    if (hot) {
      var c = [P(hot.x, hot.y), P(hot.x + hot.w, hot.y), P(hot.x + hot.w, hot.y + hot.d), P(hot.x, hot.y + hot.d), P(hot.x, hot.y)];
      out.strokeStyle = '#7536c4'; out.lineWidth = 2; out.beginPath(); c.forEach(function (p) { out.lineTo(p[0], p[1]); }); out.stroke();
    }
  }
  // The porter walks the first corridor that runs the length of the building
  var walk = null, long = X1 - X0 - 2;
  for (y = Y0; y < Y1 && walk === null; y++) if (hallRow(y)) walk = y + (hallRow(y + 1) ? 1 : .5);
  function porter(t) {
    var u = (t / (long * 1444.4)) % 2, x = X0 + .8 + (u < 1 ? u : 2 - u) * long, step = Math.floor(t / 180) % 2, rows = BODY.slice();
    if (running && step) { rows[13] = '.op.po..'; rows[14] = '.bb.bb..'; }
    var cart = x + (u < 1 ? .7 : -1.2);
    if (u >= 1) person.apply(0, [x, walk, 0, rows].concat(LOOKS.porter.slice(1)));
    box(cart, walk - .25, 2, .7, .5, 4, STEEL); box(cart + .1, walk - .2, 6, .5, .4, 5, DARK);
    if (u < 1) person.apply(0, [x, walk, 0, rows].concat(LOOKS.porter.slice(1)));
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
    return roomOn(x, y);
  }
  function light(r) { if (r === hot) return; hot = r; cv.style.cursor = r ? 'pointer' : ''; if (!running) frame(clock); }
  cv.addEventListener('mousemove', function (e) { light(roomAt(e)); });
  cv.addEventListener('mouseleave', function () { light(null); });
  cv.addEventListener('click', function (e) { var r = roomAt(e); if (r) location.hash = 'dept-' + r.id; });
  rooms.forEach(function (r) {
    var a = r.pin;
    ['mouseenter', 'focus'].forEach(function (n) { a.addEventListener(n, function () { light(r); }); });
    ['mouseleave', 'blur'].forEach(function (n) { a.addEventListener(n, function () { light(null); }); });
  });
  map.hidden = false; sync(); frame(clock); if (running) requestAnimationFrame(tick);
})();

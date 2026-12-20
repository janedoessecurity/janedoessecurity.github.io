// The typewriter at /library/. MACHINE is only the drawing; everything below it only deals with the page in it.
window.LibraryTypewriter = (function () {
  'use strict';
  // ---- the drawing ----
  // My Olympia Monica S, drawn from a photograph of it. Keep the same three parts and nothing else changes.
  var MACHINE = {
    size: { w: 260, platen: 24, body: 144 },
    // '_' is a key with nothing to type on it
    rows: ['1234567890___', '_qwertyuiop__', '_asdfghjkl__', '_zxcvbnm,.__'],
    key: function (row, i, n) {
      var shift = row === 3 && (i === 0 || i === n - 1);
      return { x: [48, 43, 46, 53][row] + i * 13 - (shift && !i ? 7 : 0), y: 46 + row * 13, w: shift ? 18 : 11 };
    },
    // Each letter is five rows of five pixels: one base-32 digit per row
    letters: { a: 'ehvhh', b: 'uhuhu', c: 'fgggf', d: 'uhhhu', e: 'vgugv', f: 'vgugg', g: 'fgjhf', h: 'hhvhh', i: 'e444e', j: '722ic', k: 'ikoki', l: 'ggggv', m: 'hrlhh', n: 'hpljh', o: 'ehhhe', p: 'uhugg', q: 'ehlid', r: 'uhuih', s: 'fge1u', t: 'v4444', u: 'hhhhe', v: 'hhha4', w: 'hhlrh', x: 'ha4ah', y: 'ha444', z: 'v248v', 1: '4c44e', 2: 'u1egv', 3: 'u1e1u', 4: 'iiv22', 5: 'vgu1u', 6: 'eguhe', 7: 'v1244', 8: 'ehehe', 9: 'ehf1e', 0: 'ejlpe', ',': '00048', '.': '00004' },
    name: ['.###..#....#...#.#...#.####..#..###.', '#...#.#....#...#.##.##.#...#.#.#...#', '#...#.#.....#.#..#.#.#.#...#.#.#...#', '#...#.#......#...#.#.#.####..#.#####', '#...#.#......#...#...#.#.....#.#...#', '.###..####...#...#...#.#.....#.#...#'],
    model: ['#...#.........#............###', '##.##.....................#...', '#.#.#.###.##..#.###.###....##.', '#...#.#.#.#.#.#.#...#.#......#', '#...#.###.#.#.#.###.####..###.'],
    platen: function (r) {
      // roller and its knobs
      r(17, 12, 8, 10, '#1E1F23'); r(17, 12, 8, 2, '#55575E'); r(235, 12, 8, 10, '#1E1F23'); r(235, 12, 8, 2, '#55575E');
      r(34, 10, 192, 14, '#2B2C31'); r(34, 10, 192, 2, '#44464D');
      // ruler that holds the paper, with its two clips
      r(34, 4, 192, 5, '#DDD6C6'); r(34, 4, 192, 1, '#F7F3EA'); r(34, 9, 192, 1, '#8D8777');
      for (var t = 0; t < 46; t++) r(38 + t * 4, 6, 1, t % 5 ? 1 : 3, '#4A463D');
      [74, 174].forEach(function (x) { r(x, 2, 12, 11, '#1E1F23'); r(x, 2, 12, 2, '#55575E'); });
      // carriage ends
      [24, 224].forEach(function (x) { r(x, 6, 12, 18, '#E9E3D6'); r(x, 6, 12, 1, '#F7F3EA'); r(x + 10, 7, 2, 17, '#CFC8B8'); r(x + 1, 2, 10, 4, '#1E1F23'); r(x + 3, 1, 5, 2, '#3A3B41'); });
      // return lever
      for (var i = 0; i < 25; i++) { var y = 14 - i * 0.5 | 0; r(3 + i, y, 1, 5, '#8F8C88'); r(3 + i, y, 1, 2, '#DAD7D2'); r(3 + i, y + 5, 1, 1, '#5E5B58'); }
      r(26, 1, 3, 9, '#A5A29D');
    },
    body: function (r, down) {
      var CASE = '#E9E3D6', LIGHT = '#F7F3EA', SHADE = '#CFC8B8', EDGE = '#A79F8E', DARK = '#1B1C20', y, i;
      function art(rows, x, y, c) { rows.forEach(function (row, j) { row.split('').forEach(function (p, i) { if (p === '#') r(x + i, y + j, 1, 1, c); }); }); }
      // top cover, with the opening the type comes up through
      for (y = 0; y < 14; y++) { i = 38 - y * 0.5 | 0; r(i, y, 260 - i * 2, 1, '#DCD5C6'); }
      for (y = 0; y < 13; y++) { i = y < 3 ? 8 : 8 + (y - 2) * (y - 2) * 0.42 | 0; r(130 - i - 4, y, i * 2 + 8, 1, LIGHT); r(130 - i, y, i * 2, 1, DARK); }
      r(125, 8, 10, 5, '#8E9299'); r(126, 8, 8, 2, '#D5D8DC'); r(126, 1, 1, 7, '#B9BCC1'); r(133, 1, 1, 7, '#B9BCC1'); r(127, 0, 6, 1, '#B9BCC1');
      if (down) r(129, 0, 2, 11, '#F4F0FA');
      // front of the cover
      r(30, 14, 200, 28, CASE); r(31, 13, 198, 2, LIGHT); r(29, 18, 1, 24, SHADE); r(230, 18, 1, 24, SHADE); r(29, 41, 202, 1, EDGE);
      art(MACHINE.name, 41, 20, '#2A2A2E'); art(MACHINE.model, 41, 29, '#55534F');
      [3, 5, 6, 6, 7, 7, 7, 7, 7, 7, 6, 6, 5, 3].forEach(function (w, j) { r(216 - w, 20 + j, w * 2, 1, '#D8412B'); });
      r(215, 20, 2, 3, CASE); r(215, 25, 2, 9, CASE);
      // sloping sides, then the dark well the keys sit in
      for (y = 42; y < 128; y++) {
        i = 29 - (y - 42) * 0.32 | 0; r(i, y, 260 - i * 2, 1, CASE); r(i, y, 1, 1, LIGHT); r(259 - i, y, 1, 1, SHADE);
        if (y < 119) { i = 42 - (y - 42) * 0.2 | 0; r(i - 1, y, 262 - i * 2, 1, EDGE); r(i, y, 260 - i * 2, 1, '#26282D'); r(i, y, 3, 1, '#3D4148'); r(257 - i, y, 3, 1, '#3D4148'); }
      }
      r(27, 119, 206, 1, LIGHT); r(1, 126, 258, 2, SHADE);
      r(235, 74, 2, 2, '#2A2A2E'); r(235, 79, 2, 2, '#8D8777'); r(235, 84, 2, 2, '#D8412B');
      // base and feet
      r(0, 128, 260, 11, '#59636B'); r(0, 128, 260, 2, '#78838B'); r(1, 137, 258, 3, '#363D43'); r(14, 140, 24, 4, DARK); r(222, 140, 24, 4, DARK);
      MACHINE.rows.forEach(function (row, y) { row.split('').forEach(function (c, i) {
        var k = MACHINE.key(y, i, row.length), on = c !== '_' && c === down, t = k.y + (on ? 2 : 0), g = MACHINE.letters[c];
        r(k.x, k.y + 7, k.w, 5, DARK); r(k.x, t, k.w, 10, '#34363B'); r(k.x, t, k.w, 7, on ? '#BE83FF' : '#4C4E55'); r(k.x, t, k.w, 1, on ? '#DDBEFF' : '#6A6D75');
        if (g) g.split('').forEach(function (bits, j) { for (var b = 0; b < 5; b++) if (parseInt(bits, 32) & 16 >> b) r(k.x + 3 + b, t + 1 + j, 1, 1, on ? '#1D1626' : '#F4F0E6'); });
      }); });
      y = down === ' ' ? 101 : 100;
      r(56, 113, 148, 4, DARK); r(56, y, 148, 15, '#34363B'); r(56, y, 148, 6, down === ' ' ? '#BE83FF' : '#4C4E55'); r(56, y, 148, 1, '#6A6D75');
    }
  };
  function paint(cv, h, draw, arg) {
    cv.width = MACHINE.size.w; cv.height = h;
    var g = cv.getContext('2d');
    draw(function (x, y, w, t, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, t); }, arg);
  }

  // ---- the page ----
  return function (data) {
    var $ = function (id) { return document.getElementById(id); };
    var desk = $('tw-desk'), paper = $('tw-paper'), live = $('tw-live'), go = $('tw-type'), prev = $('tw-prev'), next = $('tw-next'), links = $('tw-links');
    var carriage = desk.querySelector('.tw-carriage'), body = desk.querySelector('.tw-body');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)'), timer = null, at = 0, RECORDS = data.records;
    function day(d) { return new Date(String(d).slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
    function books(v) { return v.books.map(function (id) { return data.books.filter(function (b) { return b.id === id; })[0]; }); }
    function name(b) { return b.title + (b.year ? ' (' + b.year + ')' : ''); }
    function lines() {
      var v = RECORDS[at];
      if (v) return ['RESEARCH VERDICT ' + v.id, books(v).map(name).join('; '), 'Investigated: ' + v.principle, 'Verdict: ' + data.types[v.verdict].name.toUpperCase(), v.because, day(v.date)];
      return ['Awaiting first investigation.', 'The ribbon is installed. The paper is loaded.'];
    }
    function key(c) { paint(body, MACHINE.size.body, MACHINE.body, c); }
    function stop() { clearInterval(timer); timer = null; key(); carriage.style.removeProperty('--cx'); go.textContent = 'Type it out'; }
    function show() {
      stop();
      paper.textContent = '';
      lines().forEach(function (t) { var p = document.createElement('p'); p.textContent = t; paper.appendChild(p); });
      var n = RECORDS.length, v = RECORDS[at];
      prev.hidden = next.hidden = n < 2; prev.disabled = at === 0; next.disabled = at >= n - 1;
      links.textContent = '';
      if (!v) return;
      link('Read the investigation', v.post);
      (v.evidence || []).forEach(function (r) { link('Evidence ' + r, '/evidence/#' + r); });
      books(v).forEach(function (b, i) { link(i ? b.title : 'Back to the book', '#' + b.id); });
    }
    function link(text, to) { var a = document.createElement('a'); a.textContent = text; a.href = to; links.appendChild(a); }
    // Hidden letters stay in the page, so a screen reader always has the full text
    function type() {
      if (timer) { show(); return; }
      if (still.matches) { live.textContent = lines().join('. '); return; }
      var ps = [].slice.call(paper.children).map(function (p) { return { p: p, t: p.textContent, n: 0 }; }), row = 0;
      ps.forEach(function (o) { o.p.textContent = ''; o.on = o.p.appendChild(document.createTextNode('')); o.off = o.p.appendChild(document.createElement('i')); o.off.textContent = o.t; });
      go.textContent = 'Finish';
      timer = setInterval(function () {
        var o = ps[row];
        if (!o) { show(); return; }
        if (o.n >= o.t.length) { row++; key(); carriage.style.setProperty('--cx', '10px'); return; }
        var c = o.t[o.n++];
        o.on.nodeValue = o.t.slice(0, o.n); o.off.textContent = o.t.slice(o.n);
        key(c.toLowerCase());
        carriage.style.setProperty('--cx', 10 - (o.n % 30) * 0.66 + 'px');
      }, 45);
    }
    go.addEventListener('click', type);
    prev.addEventListener('click', function () { at--; show(); live.textContent = lines().join('. '); });
    next.addEventListener('click', function () { at++; show(); live.textContent = lines().join('. '); });
    desk.hidden = false;
    paint(desk.querySelector('.tw-platen'), MACHINE.size.platen, MACHINE.platen);
    show();
    return { open: function (id) { RECORDS.forEach(function (v, i) { if (v.id === id) at = i; }); show(); } };
  };
})();

// The typewriter at /library/. MACHINE is only the drawing; everything below it only deals with the page in it.
window.LibraryTypewriter = (function () {
  'use strict';
  // ---- the drawing ----
  // STAND-IN: a plain portable, to be redrawn from Jane's photograph. Keep the same three parts and nothing else changes.
  var MACHINE = {
    size: { w: 160, platen: 14, body: 78 },
    rows: ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
    key: function (row, i, n) { return { x: 80 - n * 5.5 + i * 11 + [-2, 1, 1, 0][row] | 0, y: 29 + row * 10 }; },
    platen: function (r) {
      r(4, 4, 152, 10, '#2A2530'); r(4, 4, 152, 2, '#4B4454'); r(4, 12, 152, 2, '#15111D');
      r(0, 5, 5, 8, '#8B839C'); r(155, 5, 5, 8, '#8B839C'); r(0, 5, 5, 2, '#C9C4D6'); r(155, 5, 5, 2, '#C9C4D6');
      r(2, 0, 2, 6, '#C9C4D6'); r(2, 0, 9, 2, '#C9C4D6');
      r(26, 3, 108, 1, '#C9C4D6'); [34, 78, 122].forEach(function (x) { r(x, 2, 5, 4, '#5B5568'); });
    },
    body: function (r, down) {
      r(14, 0, 132, 20, '#4B4454'); r(14, 0, 132, 2, '#6D6578'); r(58, 2, 44, 14, '#15111D');
      for (var b = 0; b < 10; b++) r(61 + b * 4, 4 + Math.abs(b - 4.5) / 2, 2, 12, '#8B839C');
      r(8, 18, 144, 56, '#5B5568'); r(8, 18, 144, 2, '#8B839C'); r(8, 72, 144, 4, '#2A2530'); r(12, 24, 136, 46, '#2A2530');
      r(14, 76, 12, 2, '#15111D'); r(134, 76, 12, 2, '#15111D');
      MACHINE.rows.forEach(function (row, y) { row.split('').forEach(function (c, i) {
        var k = MACHINE.key(y, i, row.length), d = c === down ? 1 : 0;
        r(k.x, k.y + 2, 8, 6, '#15111D'); r(k.x, k.y + d, 8, 6, d ? '#BE83FF' : '#F4F0FA'); r(k.x + 3, k.y + 2 + d, 2, 2, '#2A2530');
      }); });
      r(46, 68 + (down === ' ' ? 1 : 0), 68, 4, down === ' ' ? '#BE83FF' : '#F4F0FA');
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
    var desk = $('tw-desk'), paper = $('tw-paper'), live = $('tw-live'), go = $('tw-type'), prev = $('tw-prev'), next = $('tw-next'), post = $('tw-post');
    var carriage = desk.querySelector('.tw-carriage'), body = desk.querySelector('.tw-body');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)'), timer = null, book = null, at = 0;
    function day(d) { return new Date(String(d).slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
    function name(b) { return b.title + (b.year ? ' (' + b.year + ')' : ''); }
    function lines() {
      var v = book.records[at];
      if (v) return ['RESEARCH VERDICT ' + v.id, name(book), 'Investigated: ' + v.principle, 'Verdict: ' + data.types[v.verdict].name.toUpperCase(), v.because, day(v.date)];
      return ['RESEARCH RECORD', name(book), (book.state === 'next' ? 'Testing next: ' : 'Idea to test: ') + book.idea, 'Verdict: none yet'];
    }
    function key(c) { paint(body, MACHINE.size.body, MACHINE.body, c); }
    function stop() { clearInterval(timer); timer = null; key(); carriage.style.removeProperty('--cx'); go.textContent = 'Type it out'; }
    function show() {
      stop();
      paper.textContent = '';
      lines().forEach(function (t) { var p = document.createElement('p'); p.textContent = t; paper.appendChild(p); });
      var n = book.records.length, v = book.records[at];
      prev.hidden = next.hidden = n < 2; prev.disabled = at === 0; next.disabled = at >= n - 1;
      post.hidden = !v; if (v) post.href = v.post;
    }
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
    return { load: function (b) { book = b; at = 0; show(); } };
  };
})();

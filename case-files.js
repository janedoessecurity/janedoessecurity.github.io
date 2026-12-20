// The filing cabinet on /case-files/. Original pixel art. What's in each drawer is in the page (from _data/cases.yml), and this only opens and shuts them.
// Without JavaScript, the list and every case are simply shown.
(function () {
  'use strict';
  var box = document.getElementById('cabinet'), docs = [].slice.call(document.querySelectorAll('#case-docs .case-doc')), room = box.querySelector('.cf-room'), list = document.getElementById('cf-list');
  var buttons = [].slice.call(room.querySelectorAll('[data-drawer]')), G = room.querySelector('canvas').getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WAYS = [].slice.call(box.querySelectorAll('[data-way]')), TOP = 41, HIGH = 38, at = {}, going = 0, open = null;

  // ---- the drawing, two screen pixels to one of these ----
  var INK = '#2A2138', FACE = '#BDB3D2', LIT = '#DDD6EA', SIDE = '#9A8FB5', DEEP = '#6E6688', CARD = '#FBF6E6';
  function r(c, x, y, w, h) { G.fillStyle = c; G.fillRect(x, y, w, h); }
  function front(x, y, w, h, locked) {
    r(INK, x - 1, y - 1, w + 2, h + 2); r(FACE, x, y, w, h); r(LIT, x, y, w, 1); r(LIT, x, y, 1, h); r(SIDE, x, y + h - 2, w, 2); r(SIDE, x + w - 2, y, 2, h);
    r(SIDE, x + 4, y + 4, w - 8, 1); r(LIT, x + 4, y + h - 5, w - 8, 1);
    var m = x + w / 2; r(DEEP, m - 39, y + 11, 78, 16); r(LIT, m - 39, y + 27, 78, 1); r(CARD, m - 37, y + 13, 74, 12);               // the card in its holder
    if (locked) { r('#8A6420', m - 4, y + 30, 8, 7); r('#E0B04A', m - 4, y + 30, 7, 6); r(INK, m - 1, y + 32, 2, 2); r(DEEP, m - 3, y + 28, 1, 2); r(DEEP, m + 2, y + 28, 1, 2); r(DEEP, m - 2, y + 27, 4, 1); }
    else { r(INK, m - 12, y + 30, 24, 4); r('#EFEAF7', m - 11, y + 30, 22, 2); r(DEEP, m - 11, y + 32, 22, 1); }
  }
  function draw() {
    G.clearRect(0, 0, 132, 204);
    r('rgba(42,33,56,.22)', 4, 198, 126, 5);
    r(INK, 8, 26, 116, 174); r(SIDE, 9, 34, 114, 165); r(LIT, 10, 27, 112, 6); r('#EFEAF7', 10, 27, 112, 1); r(DEEP, 9, 33, 114, 1); r(DEEP, 9, 196, 114, 3);
    // on top: a small plant and some paper nobody has filed
    r(INK, 92, 15, 16, 12); r('#B4643E', 93, 16, 14, 10); r('#D08459', 93, 16, 14, 2); r('#8E4A2C', 104, 18, 3, 8);
    [[99, 3, 3, 13], [94, 7, 3, 9], [104, 6, 3, 10], [97, 8, 2, 8], [102, 9, 2, 7]].forEach(function (b, i) { r('#2F6B50', b[0], b[1], b[2], b[3]); r('#4FA27A', b[0], b[1], 1, b[3] - i % 3); });
    r(INK, 24, 20, 32, 7); r(CARD, 25, 21, 30, 2); r('#D8CDB0', 25, 23, 30, 1); r('#E9CF98', 26, 24, 28, 2); r('#8B839C', 48, 19, 2, 5);
    buttons.forEach(function (b, i) {   // whichever is open goes last, in front of the one below
      if (!at[b.dataset.drawer]) front(12, TOP + i * HIGH, 108, HIGH - 2, b.dataset.drawer === 'proof');
    });
    buttons.forEach(function (b, i) {
      var a = at[b.dataset.drawer] || 0, y = TOP + i * HIGH, d = Math.round(a * 13); b.style.top = (y + d) * 2 + 'px'; b.style.zIndex = a ? 2 : 1; if (!a) return;
      r(INK, 11, y - 1, 110, HIGH); r('#3B3150', 12, y, 108, HIGH - 2);
      for (var f = 0; f < 4; f++) { var up = Math.round(a * (3 + f * 2.6)); r('#8A6A35', 13 - f, y + up - 1, 106 + f * 2, 12); r(f % 2 ? '#E9CF98' : '#D8B979', 14 - f, y + up, 104 + f * 2, 12); var t = 18 + (f * 29) % 84; r('#8A6A35', t - 1, y + up - 4, 20, 4); r(f % 2 ? '#F6E4BB' : CARD, t, y + up - 3, 18, 4); }
      var g = Math.round(a * 4); front(12 - g, y + d, 108 + g * 2, HIGH - 2, false);
    });
  }
  function move() { var busy = false; buttons.forEach(function (b) { var k = b.dataset.drawer, to = k === open ? 1 : 0, a = at[k] || 0; if (a !== to) { at[k] = Math.abs(to - a) < .2 || still ? to : a + (to > a ? .2 : -.2); busy = true; } }); draw(); clearTimeout(going); if (busy) going = setTimeout(move, 45); }
  function pull(k) { open = k; buttons.forEach(function (b) { var on = b.dataset.drawer === k; b.setAttribute('aria-expanded', on); document.getElementById('drawer-' + b.dataset.drawer).hidden = !on; }); move(); }
  buttons.forEach(function (b) { b.addEventListener('click', function () { pull(b.dataset.drawer); }); });

  // ---- cabinet or list ----
  function way(w) { room.hidden = w !== 'drawers'; list.hidden = w === 'drawers'; WAYS.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.way === w); }); try { sessionStorage.setItem('case-files', w); } catch (e) {} }
  WAYS.forEach(function (b) { b.addEventListener('click', function () { way(b.dataset.way); }); });
  var kind = document.getElementById('cf-discipline'), step = document.getElementById('cf-progress'), rows = [].slice.call(list.querySelectorAll('tbody tr'));
  function sift() { var n = 0; rows.forEach(function (t) { var ok = (!kind.value || t.dataset.disciplines.split(' ').indexOf(kind.value) >= 0) && (!step.value || t.dataset.progress === step.value); t.hidden = !ok; if (ok) n++; }); document.getElementById('cf-count').textContent = n + (n === 1 ? ' case' : ' cases'); }
  kind.addEventListener('change', sift); step.addEventListener('change', sift);

  // ---- one case out at a time. Old addresses, like #chart-phishing, still find theirs ----
  function wanted() { var h = decodeURIComponent(location.hash.slice(1)), was = h.replace(/^chart-/, ''); return docs.filter(function (d) { return d.id.toLowerCase() === h.toLowerCase() || d.dataset.was === was; })[0]; }
  function take(go) {
    var d = wanted(), it = d || docs[0]; docs.forEach(function (o) { o.hidden = o !== it; });
    [].forEach.call(box.querySelectorAll('a[href^="#"]'), function (a) { var on = a.hash === '#' + it.id, tr = a.closest('tr'); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); if (tr) { if (on) tr.dataset.on = ''; else delete tr.dataset.on; } });
    if (d) buttons.forEach(function (b) { if (document.querySelector('#drawer-' + b.dataset.drawer + ' a[href="#' + d.id + '"]')) pull(b.dataset.drawer); });
    if (d && go) { d.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); d.querySelector('.case-name').focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', function () { take(true); });
  box.addEventListener('click', function (e) { var a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); take(true); } });   // the same one again

  box.querySelector('.cf-ways').hidden = box.querySelector('.cf-pick').hidden = false;
  var q = new URLSearchParams(location.search), mine = 'drawers'; try { mine = sessionStorage.getItem('case-files') || mine; } catch (e) {}
  if (q.get('discipline') && kind.querySelector('option[value="' + CSS.escape(q.get('discipline')) + '"]')) { kind.value = q.get('discipline'); mine = 'list'; } if (q.has('list')) mine = 'list';
  sift(); way(mine); open = 'done'; at.done = 1; pull('done'); take(false); if (wanted()) setTimeout(function () { take(true); }, 60);
})();

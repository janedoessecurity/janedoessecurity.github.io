/* AwareByte's opening credits. The same for every episode: who's in it, their colours and where we see them come from titles: in _data/awarebyte.yml.
   The picture depends only on the time since the start, at(ms), so pausing, starting again and skipping need nothing special. The player owns the clock and the music.
   A beat is 625 ms, because the theme is 96 beats a minute. 4 beats of the office, 4 for each person, then 4 for everybody together: 20 seconds.
   The printer, if there's an `also:`, takes the first 2 of everybody's 4.
   An annual special has `special:` in its episode file: { stamp: "Christmas Special", year: 2026 }. The same 20 seconds, then a paper title card, and a rubber stamp comes down on it. */
(function () {
  'use strict';
  function el(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; [].concat(kids == null ? [] : kids).forEach(function (k) { e.append(k); }); return e; }
  window.AwareTitles = function (T, EP, o) {   // T: the settings. o: { base, ver, calm(), mark() makes the wordmark, stage(who, before) sets up the office behind, push(z) leans in on it }
    var BEAT = 625, OFFICE = 4 * BEAT, EACH = 4 * BEAT, FIRST = OFFICE, LAST = OFFICE + T.cast.length * EACH, LENGTH = LAST + 4 * BEAT, ALSO = T.also ? 2 * BEAT : 0, END = LAST + ALSO, XTRA = EP.special, CARD = LENGTH, STAMP = CARD + 2 * BEAT, FALL = 120, heardAt = -1, box = null, parts = {}, shot = null, wait = [];
    var url = function (id, mood) { return o.base + 'awarebyte/shots/' + id + '-' + mood + '.webp?' + o.ver; };
    // one small thing is different each time, and always the same for the same episode: somebody in the last shot is making their other face
    var pick = String(EP.id).split('').reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) >>> 0; }, 7) % T.cast.length;
    function load() { T.cast.forEach(function (c) { c.faces.forEach(function (m) { var i = new Image(); i.src = url(c.id, m); wait.push(i.decode ? i.decode().catch(function () {}) : 0); }); }); if (document.fonts && document.fonts.load) wait.push(document.fonts.load('40px Caprasimo').catch(function () {})); return Promise.all(wait); }
    function build(into) {
      box = into; shot = null; box.setAttribute('aria-hidden', 'true'); var img = function (c, m) { var i = el('img', c.turn ? 'is-turned' : ''); i.src = url(c.id, m); i.alt = ''; return i; };
      parts.name = el('div', 'abt-mark', o.mark()); parts.starring = el('p', 'abt-star', 'Starring'); parts.people = T.cast.map(function (c) {
        var a = img(c, c.faces[0]), b = img(c, c.faces[1]), set = el('div', 'abt-set', [a, b]), who = el('p', 'abt-who', [c.lead ? el('span', 'abt-lead', c.lead) : '', el('b', '', EP.people[c.id].name), el('span', 'abt-role', EP.people[c.id].role)]), all = el('div', 'abt-shot', [set, who]);
        all.style.setProperty('--c', c.colour); return { all: all, set: set, a: a, b: b, who: who };
      });
      parts.all = el('div', 'abt-all', T.last.map(function (id) { var n = T.cast.findIndex(function (c) { return c.id === id; }), c = T.cast[n]; return img(c, c.faces[n === pick ? 1 : 0]); })); parts.title = el('p', 'abt-title', EP.title); parts.end = el('div', 'abt-end', [parts.all, parts.title]);
      if (T.also) { parts.also = el('div', 'abt-shot abt-also', el('p', 'abt-who', [el('b', '', T.also.name), el('span', 'abt-role', T.also.role)])); }
      if (XTRA) {   // the ink is a filter, so it's worn in the same places every time
        parts.ink = el('div', 'abt-ink', [el('b', '', XTRA.stamp), el('span', '', String(XTRA.year))]); parts.paper = el('div', 'abt-paper', [el('div', 'abt-sheet', [o.mark(), el('p', 'abt-sheet-t', EP.title), parts.ink])]);
        parts.paper.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute"><filter id="abt-worn" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="24" result="fine"/><feColorMatrix in="fine" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.1" result="a"/><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" result="broad"/><feColorMatrix in="broad" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -4 3.1" result="b"/><feComposite in="SourceGraphic" in2="a" operator="in" result="c"/><feComposite in="c" in2="b" operator="in"/></filter></svg>');
      }
      box.append(parts.name, parts.starring); parts.people.forEach(function (p) { box.append(p.all); }); if (parts.also) box.append(parts.also); box.append(parts.end); if (parts.paper) box.append(parts.paper); heardAt = -1;
    }
    var show = function (e, v) { e.style.visibility = v ? 'inherit' : 'hidden'; }, ease = function (k) { k = Math.max(0, Math.min(1, k)); return 1 - Math.pow(1 - k, 3); };
    function at(ms) {
      if (!box) return; var calm = o.calm(), n = Math.floor((ms - FIRST) / EACH), who = n >= 0 && n < T.cast.length ? n : -1, k = who < 0 ? 0 : (ms - FIRST - n * EACH) / EACH;
      // the office moves to the next place while a portrait covers it, so nobody is ever seen being put there
      var want = ms < FIRST - BEAT ? 'office' : null; if (want && shot !== want) { shot = want; o.stage(null); }
      var next = ms < FIRST ? -1 : who >= 0 ? (k < .5 ? who : who + 1) : -1; if (next >= 0 && next < T.cast.length && shot !== next) { shot = next; o.stage(T.cast[next], T.cast[next - 1]); }
      if (T.also && who === T.cast.length - 1 && k >= .5 && shot !== 'also') { shot = 'also'; o.stage(T.also, T.cast[who]); }   // behind the last portrait, so the cut is clean
      var also = ALSO && ms >= LAST && ms < END; o.push(calm ? 1 : ms < FIRST ? 1 + .06 * ms / FIRST : who >= 0 && k < .5 ? 1 + .1 * k : also ? 1 + .04 * (ms - LAST) / ALSO : 1);
      if (parts.also) show(parts.also, also);
      show(parts.name, ms >= .5 * BEAT && ms < 3 * BEAT); parts.name.style.opacity = calm ? 1 : ease((ms - .5 * BEAT) / 400);
      show(parts.starring, ms >= 3 * BEAT && ms < FIRST);
      parts.people.forEach(function (p, i) {
        show(p.all, i === who); if (i !== who) return; var close = k >= .5, turned = k >= .625; p.all.classList.toggle('is-close', close); show(p.set, close); show(p.a, close && !turned); show(p.b, close && turned); show(p.who, k >= .125);
        p.set.style.setProperty('--z', calm ? 1 : turned ? 1.06 : 1 + .03 * (k - .5) / .125);   // a slow lean in, and then it holds still on the look
      });
      if (XTRA) {
        var card = ms >= CARD, down = (ms - STAMP) / FALL, jolt = ms - STAMP - FALL; show(parts.paper, card); show(parts.ink, down >= 0); parts.paper.style.opacity = calm ? 1 : ease((ms - CARD) / 420);
        parts.ink.style.setProperty('--z', calm || down >= 1 ? 1 : 1 + .55 * (1 - down * down)); parts.ink.style.opacity = calm ? 1 : Math.min(1, .25 + .75 * down);
        parts.paper.firstChild.style.setProperty('--y', !calm && jolt > 0 && jolt < 150 ? (1 - jolt / 150) * .7 + 'cqh' : '0');   // the paper gives a little
        if (o.cue) [[CARD, 'special'], [STAMP + FALL - 70, 'stamp']].forEach(function (c) { if (ms >= c[0] && heardAt < c[0] && ms < c[0] + 500) o.cue(c[1]); }); heardAt = ms;
      }
      show(parts.end, ms >= END && (!XTRA || ms < CARD + 420)); show(parts.title, ms >= END + (ALSO ? BEAT / 2 : BEAT)); parts.all.style.setProperty('--z', calm ? 1 : 1 + .035 * ease((ms - END) / 5000));
    }
    return { length: XTRA ? STAMP + 4 * BEAT : LENGTH, load: load, build: build, at: at, clear: function () { if (box) box.removeAttribute('aria-hidden'); if (box) o.push(1); box = null; shot = null; }, said: 'Opening credits. Starring ' + T.cast.map(function (c) { return EP.people[c.id].name; }).join(', ').replace(/, (\w+)$/, ' and $1') + (T.also ? '. ' + T.also.name + ', ' + T.also.role.toLowerCase() : '') + '. This episode: ' + EP.title + (XTRA ? '. ' + XTRA.stamp + ' ' + XTRA.year : '') + '. You can skip them.' };
  };
})();

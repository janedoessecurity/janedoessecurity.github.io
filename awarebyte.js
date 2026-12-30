/* The AwareByte player. It plays whatever episode is in #ab-data, which the page builds from a file in _awarebyte/. There is nothing about any one episode in here.
   The picture is a separate copy of the Doe Corp building in a frame (its "stage", see story.js in the building's own source). The player asks it to place people,
   walk them about and move the camera. Words, questions, emails and controls are ordinary page elements, so they can be read at any size and by a screen reader.
   For sound later on: the player sends out awarebyte:scene, awarebyte:line and awarebyte:end events, and a line can carry any extra fields it likes. */
(function () {
  'use strict';
  var root = document.getElementById('player'), src = document.getElementById('ab-data');
  if (!root || !src) return;
  var EP = JSON.parse(src.textContent), calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var VER = document.currentScript ? document.currentScript.src.split('?')[1] || '' : '';   // so a browser never opens a building it saved before the last change
  var BASE = document.currentScript ? document.currentScript.src.replace(/awarebyte\.js.*$/, '') : '/';

  /* ---------------- small helpers ---------------- */
  function el(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; [].concat(kids == null ? [] : kids).forEach(function (k) { e.append(k); }); return e; }
  function btn(cls, text, label, fn) { var b = el('button', cls, text); b.type = 'button'; if (label) { b.setAttribute('aria-label', label); b.title = label; } b.addEventListener('click', fn); return b; }
  function person(id) { return EP.people[id] || (EP.guests && EP.guests[id]) || { name: id, role: '' }; }
  var list = function (v) { return v == null ? [] : [].concat(v); };
  var NS = 'http://www.w3.org/2000/svg';
  function pixels(rows, cls) {   // a little picture from rows of characters. # is ink, and . is empty
    var s = document.createElementNS(NS, 'svg'), d = ''; rows.forEach(function (r, y) { r.replace(/#+/g, function (m, x) { d += 'M' + x + ' ' + y + 'h' + m.length + 'v1h-' + m.length + 'z'; }); });
    s.setAttribute('viewBox', '0 0 ' + rows[0].length + ' ' + rows.length); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); s.setAttribute('shape-rendering', 'crispEdges');
    var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.append(p); return s;
  }
  var ICONS = {
    house: ['....#....', '...###...', '..#####..', '.#######.', '#########', '.##...##.', '.##...##.', '.##...##.', '.##...##.'],
    car: ['.........', '..#####..', '.#...#.#.', '.#...#..#', '#########', '#########', '#########', '.##...##.', '.##...##.'],
    office: ['.#######.', '.#.#.#.#.', '.#######.', '.#.#.#.#.', '.#######.', '.#.#.#.#.', '.#######.', '.###.###.', '.###.###.'],
    bank: ['....#....', '..#####..', '#########', '.........', '.#.#.#.#.', '.#.#.#.#.', '.#.#.#.#.', '.........', '#########'],
    shop: ['...###...', '..#...#..', '..#...#..', '#########', '#########', '#########', '#########', '#########', '#########'],
    email: ['.........', '#########', '##.....##', '#.#...#.#', '#..#.#..#', '#...#...#', '#.......#', '#########', '.........'],
    phone: ['..#####..', '..#...#..', '..#...#..', '..#...#..', '..#...#..', '..#...#..', '..#####..', '..##.##..', '..#####..'],
    star: ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..#####..', '.##...##.', '.#.....#.'],
    back: ['#.....#', '#...###', '#.#####', '#######', '#.#####', '#...###', '#.....#'], on: ['#.....#', '###...#', '#####.#', '#######', '#####.#', '###...#', '#.....#'],
    again: ['..####.#', '.#....##', '#....###', '#.......', '#.......', '#......#', '.#....#.', '..####..'],
    key: ['.###.........', '#####........', '##.##########', '#####....#.#.', '.###.....#.#.']
  };

  function fake(names) { return el('p', 'ab-fake', list(names).map(function (n) { return el('span', '', n); })); }   // drawn buttons. Nothing on a pretend screen can be pressed, typed in or followed
  /* ---------------- what can be shown over the picture. A new kind is one more function here ---------------- */
  var SHOW = {
    email: function (s) {
      var w = el('div', 'retro-win ab-mail'), body = el('div', 'retro-well ab-mail-in', [el('p', 'ab-mail-h', [el('b', '', 'From: '), s.from]), el('p', 'ab-mail-h', [el('b', '', 'Subject: '), s.subject])]);
      list(s.body).forEach(function (p) { body.append(el('p', '', p)); }); w.append(el('div', 'retro-bar', el('span', '', s.window || 'Inbox')), body); return w;
    },
    document: function (s) {
      var w = el('div', 'retro-win ab-mail'), body = el('div', 'retro-well ab-mail-in'); list(s.body).forEach(function (p) { body.append(el('p', '', p)); });
      w.append(el('div', 'retro-bar', el('span', '', s.title || 'Document')), body); return w;
    },
    // instant messages. lines: [{ from, text }]. me: whose side of the conversation it is
    chat: function (s) {
      var w = el('div', 'retro-win ab-mail'), body = el('div', 'retro-well ab-mail-in ab-chat'); list(s.lines).forEach(function (m) { body.append(el('p', m.from === s.me ? 'is-me' : '', [el('b', '', person(m.from).name + ' '), m.text])); });
      w.append(el('div', 'retro-bar', el('span', '', s.title || 'Messages')), body); return w;
    },
    // a phone's screen: a notification, a sign-in request or a call. The buttons are pictures of buttons and do nothing
    phone: function (s) {
      var pic = s.face ? el('img', 'ab-phone-face') : ''; if (pic) { pic.src = BASE + 'awarebyte/faces/' + s.face + '-neutral.webp?' + VER; pic.alt = ''; }   // `face:` the photograph beside a name. It's the picture that person always uses, which is all it proves
      if (s.lines) {   // `lines:` a conversation on somebody's own phone, in a messaging app. me: whose phone it is
        var chat = el('div', 'ab-phone-in is-chat', el('p', 'ab-phone-who', [pic, el('b', '', s.title), s.status ? el('span', '', s.status) : '']));
        list(s.lines).forEach(function (m) { chat.append(el('p', 'ab-bub' + (m.from === s.me ? ' is-me' : ''), m.text)); }); return el('div', 'ab-phone is-chat', chat);
      }
      var body = el('div', 'ab-phone-in' + (pic ? ' is-ringing' : ''), [el('b', 'ab-phone-app', s.app), pic, el('p', 'ab-phone-t', s.title)]); list(s.body).forEach(function (p) { body.append(el('p', '', p)); }); if (s.buttons) body.append(fake(s.buttons)); return el('div', 'ab-phone', body);
    },
    // any other window: an announcement, calendar invitation, shared file, update, permission request, warning, AI assistant or password manager
    notice: function (s) {
      var w = el('div', 'retro-win ab-mail'), body = el('div', 'retro-well ab-mail-in' + (s.tone ? ' is-' + s.tone : '')); if (s.heading) body.append(el('p', 'ab-notice-h', s.heading)); list(s.body).forEach(function (p) { body.append(el('p', '', p)); });
      list(s.rows).forEach(function (r) { body.append(el('p', 'ab-mail-h', [el('b', '', r[0] + ': '), r[1]])); }); if (s.buttons) body.append(fake(s.buttons)); w.append(el('div', 'retro-bar', el('span', '', s.title || 'Notice')), body); return w;
    },
    // a certificate. was: the title it had first, crossed out. The new one is written in by hand
    certificate: function (s) {
      var title = [s.was ? el('s', '', s.was) : '', s.award ? el('b', s.was ? 'is-pen' : '', s.award) : '']; return el('div', 'ab-cert' + (s.was ? ' is-changed' : ''), el('div', 'ab-cert-in', [el('p', 'ab-cert-k', s.from || 'Doe Corp Excellence Awards'), el('p', 'ab-cert-t', title), el('p', 'ab-cert-n', s.to || ''), el('p', 'ab-cert-s', s.signed || 'Alan')]));
    },
    // Clive's IT support queue. Up to five tickets, and the one the story is about can be marked
    queue: function (s) {
      var t = el('div', 'retro-well ab-queue', list(s.tickets).slice(0, 5).map(function (k) { return el('p', k.mark ? 'is-marked' : '', [el('span', 'ab-q-from', k.from), el('b', '', k.about), el('span', 'ab-q-state', k.state || 'New')]); }));
      return el('div', 'retro-win ab-mail', [el('div', 'retro-bar', el('span', '', s.title || 'IT Support: Clive')), t]);
    },
    picture: function (s) { var i = el('img', 'ab-pic'); i.src = s.src; i.alt = ''; return i; },
    keys: function (s) {
      var row = el('div', 'ab-doors'); row.style.setProperty('--n', s.doors.length);
      s.doors.forEach(function (d, i) {
        var k = el('span', 'ab-key', pixels(ICONS.key, '')); k.dataset.key = d.key || 1;
        var door = el('span', 'ab-door' + (d.open ? ' is-open' : ''), el('span', 'ab-leaf', pixels(ICONS[d.icon] || ICONS.star, 'ab-ico'))); door.style.setProperty('--i', i);
        row.append(el('div', 'ab-way', [door, el('b', '', d.name), k]));
      });
      var w = el('div', 'ab-keys', row); if (s.copied) w.append(el('p', 'ab-copied', [el('span', 'ab-key is-copy', pixels(ICONS.key, '')), 'Somebody has a copy'])); return w;
    }
  };

  /* ---------------- the episode as one list of steps ---------------- */
  // a first scene marked `cold: true` plays before the credits
  var steps = EP.scenes[0].cold ? [] : [{ type: 'title' }], starts = [];
  // a last scene marked `after: true` plays once the closing credits have finished, for whoever stayed
  var AFT = EP.scenes.findIndex(function (s) { return s.after; });
  EP.scenes.forEach(function (s, i) { if (i === 1 && EP.scenes[0].cold) steps.push({ type: 'title' }); if (i === AFT) steps.push({ type: 'credits' }); starts.push(steps.length); steps.push({ type: 'scene', scene: s, n: i }); s.dialogue.forEach(function (d) { steps.push({ type: 'line', line: d, n: i }); }); });
  if (AFT < 0) steps.push({ type: 'credits' });
  var TITLE = steps.findIndex(function (s) { return s.type === 'title'; }), CREDITS = steps.findIndex(function (s) { return s.type === 'credits'; });
  var CLOSING = 9000;   // the series' closing, in milliseconds. The theme is cut to fit it
  // the opening credits, if this set has them. The office behind them is real: these are the places we see it from
  var TITLES = window.AwareTitles && EP.titles ? AwareTitles(EP.titles, EP, { base: BASE, ver: VER, calm: function () { return !!(calm && calm.matches); }, mark: mark, cue: function (n) { cue(n); }, push: function (z) { stageBox.style.transform = z > 1 ? 'scale(' + z.toFixed(4) + ')' : ''; }, stage: function (c, was) {   // set up once while a portrait covers it, and never moved: the slow push in is done to the finished picture, which any phone can manage
    var set = function () {
    if (!c) { setScene(EP.scenes[steps[TITLE + 1].n]); stage.look({ size: 'office', z: 1.16, at: OPEN }, true); return; }
    if (c.look) { if (was) stage.place(was.id, marked(was.id + '-desk')); (c.clear || []).forEach(function (id) { stage.place(id, marked(id + '-desk')); }); for (var j in c.object || {}) thing(j, c.object[j]); var b2 = root.clientWidth > 620 ? 0.8 : 0.35; stage.look({ size: 'close', z: 3.05, at: [c.look[0] - b2, c.look[1] + b2, 11] }, true); return; }   // not a person: the printer, framed like everybody else
    if (was) { stage.place(was.id, marked(was.id + '-desk')); for (var o in was.object || {}) thing(o, Object.keys(EP.objects[o].states)[0]); } else Object.keys(EP.people).forEach(function (id) { if (id !== c.id) stage.place(id, marked(id + '-desk')); });
    var p = EP.spots[c.at].at, by = root.clientWidth > 620 ? 0.8 : 0.35; stage.place(c.id, marked(c.at)); if (stage.mood) stage.mood(c.id, c.mood); for (var k in c.object || {}) thing(k, c.object[k]); stage.look({ size: 'close', z: 3.05, at: [p[0] - by, p[1] + by, 11] }, true);
    }; if (stage.together) stage.together(set); else set();
  } }) : null;
  var titled = null, heard = false, OPEN = [4.3, 3.2, 10]; try { heard = localStorage.getItem('awarebyte-sound') !== 'off'; } catch (e) {} var music = true; try { music = localStorage.getItem('awarebyte-music') !== 'off'; } catch (e) {}   // the theme, at the opening and the closing. Separate from Sound, so the office and the voices can stay   // on, unless the viewer turned it off. It still only starts when they press Watch
  var PACES = [['Normal', 1], ['Relaxed', 1.5], ['Brisk', 0.75], ['My own', 0]], pace = 0;
  try { pace = Math.max(0, PACES.findIndex(function (p) { return p[0] === localStorage.getItem('awarebyte-pace'); })); } catch (e) {}
  var speed = function () { return PACES[pace][1] || 1; };
  // how long something stays up. The site check works out an episode's length with the same sums
  var FLACK, AUTHUR;   // set up below, and only if the episode uses it
  var GAP = 110;   // the breath between two people talking, in milliseconds. `ms:` is when the talking stops, so the quiet end of a recording doesn't hold anybody up. Anything longer is a `hold:` or a `pause:` somebody chose
  function lasts(l) { return l.authur ? (l.text ? 900 + l.text.length * 60 : 0) * speed() + (l.hold || 0) : l.flack ? (l.flack === 'typing' ? l.for || 1800 : l.text ? 900 + l.text.length * 60 : l.flack === 'join' || l.flack === 'report' ? 2600 : 0) * speed() + (l.hold || 0) : l.speaker || l.action ? (900 + String(l.text || l.action).length * 60 + (l.hold || 0)) * speed() : l.caption ? (2600 + Math.max(0, l.caption.length - 40) * 45) * speed() : l.pause || 0; }

  /* ---------------- the player itself ---------------- */
  var screen = document.getElementById('ab-screen'), poster = screen.querySelector('.ab-poster'), stageBox = el('div', 'ab-stage'), over = el('div', 'ab-over'), near = window.AwareShots && EP.set === 'small' ? AwareShots({ base: BASE, ver: VER, calm: function () { return !!(calm && calm.matches); } }) : null, flackBox = el('div', 'ab-flack'), authurBox = el('div', 'ab-flack'), cardBox = el('div', 'ab-card'), where = el('p', 'ab-where');
  var talk = el('div', 'ab-talk retro-well'), face = el('img', 'ab-face'), said = el('div', 'ab-said'), nameEl = el('b', 'ab-name'), text = el('p', 'ab-text'), ask = el('div', 'ab-ask retro-well'), ctrl = el('div', 'ab-ctrl'), told = el('p', 'sr-only');
  var summary = document.getElementById('summary'), sumHome = summary.querySelector('.ab-sum'), frame, stage = null, loading = null, closeups = null;
  var capt = 0, at = 0, playing = false, left = 0, tail = null, track = null, spot = {}, mood = {}, done = false, began = false, waiting = null, last = 0, shot = null, prop = null, asked = null;
  face.alt = ''; face.decoding = 'sync'; face.width = 90; face.height = 106; said.append(nameEl, text); text.setAttribute('aria-live', 'polite'); told.setAttribute('role', 'status');
  var bNext = btn('retro-btn ab-next', 'Next', 'Next line', function () { step(1); }); talk.append(face, said, bNext);
  FLACK = window.Flack ? Flack.scene(flackBox, JSON.parse(document.getElementById('ab-flack').textContent), { guests: EP.guests, chats: EP.chats }) : null; AUTHUR = window.Authur ? Authur.scene(authurBox, JSON.parse(document.getElementById('ab-authur').textContent), { accounts: EP.accounts }) : null;
  var bSkip = btn('retro-btn ab-skip', 'Skip intro', 'Skip the opening credits', function () { seek(TITLE + 1, playing); root.focus({ preventScroll: true }); }); bSkip.hidden = true;
  var bLoud = btn('retro-btn ab-loud', 'Tap for sound', '', function () { unlock(); silent(false); if (stage && stage.sound) stage.sound(heard && playing ? 1 : 0); var l = steps[at].line; if (l && l.audio && playing && !asked && !track) seek(at, true); root.focus({ preventScroll: true }); }); bLoud.hidden = true;
  cardBox.hidden = where.hidden = ask.hidden = true; screen.append(stageBox, near ? near.box : '', flackBox, authurBox, over, where, cardBox, bSkip, bLoud);
  var bPlay = btn('retro-btn ab-play', 'Play', '', function () { toggle(); }), bBack = btn('retro-btn ab-icon', pixels(ICONS.back, ''), 'Previous scene', function () { hop(-1); }), bOn = btn('retro-btn ab-icon', pixels(ICONS.on, ''), 'Next scene', function () { hop(1); }),
    bAgain = btn('retro-btn ab-icon', pixels(ICONS.again, ''), 'Start again', function () { seek(0, true); }), bPace = btn('retro-btn ab-pace', '', '', function () { pace = (pace + 1) % PACES.length; try { localStorage.setItem('awarebyte-pace', PACES[pace][0]); } catch (e) {} sync(); told.textContent = 'Reading speed: ' + PACES[pace][0]; }),
    bFull = btn('retro-btn ab-full', 'Full screen', '', full),
    bSound = btn('retro-btn ab-sound', '', '', function () { heard = !heard; try { localStorage.setItem('awarebyte-sound', heard ? 'on' : 'off'); } catch (e) {} if (heard) unlock(); else { hush(); silent(false); } if (stage && stage.sound) stage.sound(heard && playing ? 1 : 0); if (heard && stage && stage.cue) stage.cue('click'); sync(); told.textContent = heard ? 'Sound on' : 'Sound off'; });
    var bMusic = btn('retro-btn ab-sound ab-music', '', '', function () { music = !music; try { localStorage.setItem('awarebyte-music', music ? 'on' : 'off'); } catch (e) {} if (!music && stage && stage.quiet) stage.quiet(); sync(); told.textContent = music ? 'Music on' : 'Music off'; });
  var bar = el('ol', 'ab-bar'), segs = EP.scenes.map(function (s, i) { var b = btn('ab-seg', el('i'), 'Scene ' + (i + 1) + ': ' + s.name, function () { seek(starts[i], playing || !began); }); bar.append(el('li', '', b)); return b; });
  bar.setAttribute('aria-label', 'Scenes'); ctrl.append(el('div', 'ab-btns', [bPlay, bBack, bOn, bAgain]), bar, el('div', 'ab-btns', EP.set === 'small' ? [bSound, bMusic, bPace, bFull] : [bPace, bFull]));
  root.append(talk, ask, ctrl, told); root.classList.add('is-ready'); summary.hidden = true; talk.hidden = true;
  var start = el('button', 'ab-start', [el('span', 'ab-tri'), 'Watch the episode']); start.type = 'button'; start.addEventListener('click', function () { if (heard) unlock(); play(); }); screen.append(start);

  function load() {
    if (loading) return loading; faces();
    frame = el('iframe'); frame.src = BASE + (EP.set === 'small' ? 'doe-corp-hq/small/?stage=1&' + (EP.office ? 'was=' + EP.office + '&' : '') : 'doe-corp-hq/?embed=1&autoplay=0&stage=1&') + VER; frame.allow = 'autoplay'; frame.title = 'Animated picture of the Doe Corp office'; frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true'); stageBox.append(frame);
    loading = new Promise(function (ok, no) {
      var late = setTimeout(function () { no(Error('slow')); }, 25000);
      (function look() { var w = null; try { w = frame.contentWindow && frame.contentWindow.DoeStage; } catch (e) {} if (!w) return setTimeout(look, 80); w.ready.then(function () { clearTimeout(late); stage = w; if (stage.sound) { stage.sound(0, { rain: !!EP.rain_sound, pack: EP.audio && EP.audio.pack ? BASE + String(EP.audio.pack).replace(/^\//, '') : null }); } if (stage.loaded) return Promise.race([Promise.all([stage.loaded(), titled, closeups].concat(Object.keys(got).map(arrived))), new Promise(function (go) { setTimeout(go, 4000); })]).then(function () { ok(w); }); ok(w); }); })();
    });
    return loading;
  }
  // fetch the faces this episode needs, so nobody's expression arrives after their line
  function faces() { if (EP.set !== 'small') return; if (TITLES) titled = TITLES.load(); if (near) closeups = near.load(EP); var seen = {}; list(EP.cast).forEach(function (id) { if (EP.people[id]) seen[portrait(id)] = 1; }); steps.forEach(function (s) { var l = s.line; if (l && l.speaker && EP.people[l.speaker]) seen[portrait(l.speaker, l.mood)] = 1; }); Object.keys(seen).forEach(picture); }
  // They're kept, so the browser can't throw them away before they're wanted
  var got = {}; function picture(u) { if (!got[u]) { got[u] = new Image(); got[u].src = u; } return got[u]; }
  function here(u) { return got[u] && got[u].complete && got[u].naturalWidth > 0; }
  function arrived(u) { var i = picture(u); return new Promise(function (ok) { if (i.complete) return ok(); i.addEventListener('load', ok); i.addEventListener('error', ok); }); }
  // The small picture is always of whoever is speaking. If the right expression is late, another one of theirs stands in for it, and if there's nothing of theirs yet it waits, empty. It never leaves the last speaker's face up
  var wanted = ''; function portray(who, u) {
    wanted = u; face.hidden = false; var mine = new RegExp('/' + who + '-'), put = function (v) { if (face.src !== v) face.src = v; face.style.visibility = ''; }; picture(u); if (here(u)) return put(u);
    var other = Object.keys(got).find(function (k) { return mine.test(k) && here(k); }); if (other) put(other); else if (!mine.test(face.src)) face.style.visibility = 'hidden';
    arrived(u).then(function () { if (wanted === u) put(u); });
  }
  function fire(name, detail) { root.dispatchEvent(new CustomEvent('awarebyte:' + name, { bubbles: true, detail: detail || {} })); }

  /* ---------------- finding the way between marks on the floor ---------------- */
  var links = {}; Object.keys(EP.spots).forEach(function (k) { (EP.spots[k].to || []).forEach(function (o) { (links[k] = links[k] || []).push(o); (links[o] = links[o] || []).push(k); }); });
  function route(a, b) {
    var far = {}, from = {}, open = [a]; far[a] = 0;
    while (open.length) { open.sort(function (p, q) { return far[p] - far[q]; }); var k = open.shift(); if (k === b) break;
      (links[k] || []).forEach(function (o) { var p = EP.spots[k].at, q = EP.spots[o].at, d = far[k] + Math.hypot(p[0] - q[0], p[1] - q[1]); if (far[o] === undefined || d < far[o]) { far[o] = d; from[o] = k; open.push(o); } }); }
    var out = []; for (var n = from[b]; n && n !== a; n = from[n]) out.unshift(EP.spots[n].at); return out;
  }
  function marked(name, l) { var s = EP.spots[name]; return { at: s.at, sit: s.sit, sofa: s.sofa, inside: s.inside, face: (l && l.face) || s.face }; }

  /* ---------------- doing one step ---------------- */
  function camera(s, jump) { shot = s || shot; if (!stage || !shot) return; var c = {}; for (var k in shot) c[k] = shot[k]; if ((prop || (FLACK && FLACK.isOpen()) || (AUTHUR && AUTHUR.isOpen())) && root.clientWidth > 620) c.beside = true; stage.look(c, jump); }
  function shotOf(c, l, room) {   // of, at, room, ms, and z for an exact distance
    var known = EP.cameras[typeof c === 'object' ? '' : c]; var near = function (r) { return EP.locations && EP.locations[r] ? EP.locations[r].at : undefined; }; if (known) return { size: known.size, room: known.room, at: known.at || near(known.room), ms: known.ms }; var o = typeof c === 'object' ? c : l || {}; return { size: typeof c === 'object' ? c.size : c, room: o.room || room, at: o.at || near(o.room || room), on: o.of ? list(o.of) : undefined, follow: o.follow, z: o.z, ms: o.ms }; }
  function showProp(l) { over.textContent = ''; prop = l && l.show !== 'none' ? l : null; if (!prop) return; var p = SHOW[l.show](l); p.classList.add('ab-prop'); if (l.alt || l.show === 'email') { p.setAttribute('role', 'img'); p.setAttribute('aria-label', l.alt || 'An email from ' + l.from + ': ' + l.subject + '. ' + list(l.body).join(' ')); } over.append(p); fit(); }
  // a long email on a small phone shrinks a little rather than losing its last line
  function fit() { var p = over.firstChild; if (!p) return; p.style.zoom = 1; var room = over.clientHeight - 16, k = room / p.offsetHeight; if (k < 1 && room > 60) p.style.zoom = Math.max(0.6, k); }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(over);
  // the words get as much room as the longest line needs, from the start, so the page underneath never moves while somebody's talking
  var wide = 0; function roomy(again) {
    if (talk.hidden || !talk.clientWidth || (!again && wide === talk.clientWidth)) return; wide = talk.clientWidth; talk.style.minHeight = ''; var t = talk.cloneNode(true), p = t.querySelector('.ab-text'), n = t.querySelector('.ab-name'), tall = 0; t.setAttribute('aria-hidden', 'true'); t.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + talk.offsetWidth + 'px'; t.querySelector('.ab-face').hidden = false; p.removeAttribute('aria-live'); root.append(t);
    var all = steps.map(function (s) { return s.line; }); Object.keys(EP.decisions || {}).forEach(function (k) { EP.decisions[k].answers.forEach(function (a) { all = all.concat(a.then || []); }); }); all.forEach(function (l) { if (!l || !(l.text || l.action)) return; n.textContent = l.speaker ? person(l.speaker).name : ''; p.textContent = l.text || l.action; tall = Math.max(tall, t.offsetHeight); }); t.remove(); talk.style.minHeight = tall + 'px'; root.style.setProperty('--ab-words', tall + 'px');
  }
  if (window.ResizeObserver) new ResizeObserver(function () { roomy(); }).observe(talk); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { roomy(true); });
  // everybody has the same eight moods and one of their own. If a picture is missing, the one from their staff file will do
  function portrait(who, mood) { return EP.set === 'small' ? BASE + 'awarebyte/faces/' + who + '-' + (mood || 'neutral') + '.webp?' + VER : BASE + 'doe-corp-hq/staff/' + who + '-small.webp'; }
  face.addEventListener('error', function () { var m = /faces\/(\w+)-/.exec(face.src); if (m) face.src = BASE + 'doe-corp-hq/staff/' + m[1] + '-small.webp'; });
  // a close shot: `cut: jane` or `cut: [jane, kay]`, left to right. `over: kay` sees them over Kay's shoulder, and `frame: near` leans right in. The next camera step, prop or scene goes back to the office. Faces follow the moods in the script
  function cut(who, how) { if (near) near.show(who ? list(who).map(function (id) { return { id: id, mood: mood[id] }; }) : null, steps[at] && steps[at].n !== undefined ? EP.scenes[steps[at].n].light || EP.light : EP.light, how); }
  function feel(id, m) { mood[id] = m || 'neutral'; if (stage.mood) stage.mood(id, m); if (near) near.mood(id, mood[id]); }
  function say(l) {
    var who = l && l.speaker; if (near) near.talks(null); stage.speaker(who && stage.has(who) ? who : null);
    talk.classList.toggle('is-quiet', !who); nameEl.textContent = who ? person(who).name : ''; text.textContent = !l ? '' : who ? l.text : l.action || '';
    if (who) feel(who, l.mood); if (who && EP.people[who]) portray(who, portrait(who, l.mood)); else { wanted = ''; face.hidden = true; }
  }
  function setScene(s) {
    stage.reset(); spot = {}; mood = {}; if (FLACK) FLACK.reset(); if (AUTHUR) AUTHUR.reset(); showProp(null); say(null); cut(null); where.hidden = true; capt = 0;
    Object.keys(EP.people).forEach(function (id) { spot[id] = id + '-desk'; });
    Object.keys(s.cast || {}).forEach(function (id) { var m = s.cast[id]; if (m === 'away') stage.hide(id); else { stage.place(id, marked(m)); spot[id] = m; } });
    Object.keys(EP.objects).forEach(function (id) { thing(id, (s.objects || {})[id] || Object.keys(EP.objects[id].states)[0]); });
    stage.light(s.light || EP.light || 'day'); if (s.effects) stage.effects(s.effects); camera(shotOf(s.camera || 'wide', null, s.room), true);
  }
  function thing(id, state) { var o = EP.objects[id]; stage.object(id, o.states[state] || {}, o.desk); }
  // does it, and says how long to stay. `now` skips to the end of anything that takes time, for jumping about
  function act(l, room, now) {
    if (l.hold_mug) { if (stage.hold) stage.hold(l.hold_mug, l.empty ? null : 'tea'); return 0; }
    if (l.react) { feel(l.react, l.mood); return 0; }   // somebody says nothing, and you can tell
    if (now && l.speaker) feel(l.speaker, l.mood);
    if (l.cut) { cut(l.cut === 'none' ? null : l.cut, l); if (l.alt && !now) told.textContent = l.alt; return 0; }   // `call:` puts the close shot on a video call, and `alt:` says so for anybody who can't see it
    if (l.card) { if (!now) { cut(null); say(null); showProp(null); stage.speaker(null); note(l.card); } return now ? 0 : (l.ms || 3200 + list(l.card).join(' ').length * 55) * speed(); }   // the picture fades to black, and a few plain words say what happened afterwards
    if (l.speaker || l.action) { if (!now) { say(l); fire('line', { line: l }); speak(l); } return now || l.wait === false ? 0 : (l.audio && l.ms && heard ? Math.max(l.ms + GAP, 700) + (l.hold || 0) + (speed() > 1 ? 500 : 0) : lasts(l)); }
    if (l.caption) { if (!now) { say(null); where.textContent = l.caption; where.hidden = false; told.textContent = l.caption; if (l.wait === false) capt = lasts(l); else tail = function () { where.hidden = true; }; } return now || l.wait === false ? 0 : lasts(l); }   // wait: false lets the scene start underneath it
    if (l.flack) return flack(l, now);
    if (l.authur) { AUTHUR.act(l); camera(null, now); if (now) return 0; if (l.text) { stage.speaker(null); say(null); text.textContent = l.text; } else if (l.alt) told.textContent = l.alt; return lasts(l); }   // somebody's account in AUTHur
    if (l.sound) { if (!now) cue(l.sound); return 0; }
    if (l.pause) { if (!now) { stage.speaker(null); } return now ? 0 : l.pause; }
    if (l.camera) { cut(null); camera(shotOf(l.camera, l, room), now); return 0; }
    if (l.show) { if (l.show !== 'none') cut(null); if (!now && (!prop || prop.show !== l.show)) cue(l.show === 'email' ? 'mail' : l.show === 'keys' ? 'key' : l.show === 'phone' ? 'click' : ''); showProp(l); camera(null, now); return 0; }
    if (l.turn) { stage.face(l.turn, l.face); return 0; }
    if (l.effects) { stage.effects(l.effects); return 0; }
    if (l.object) { thing(l.object, l.state); return 0; }
    if (l.light) { stage.light(l.light); return 0; }   // somebody has touched the switch. The next scene goes back to its own
    if (l.place) { stage.place(l.place, marked(l.to, l)); spot[l.place] = l.to; return 0; }
    if (l.hide) { stage.hide(l.hide); return 0; }
    if (l.move) { if (!now) { stage.speaker(null); if (EP.set === 'small') cue('steps'); } var ms = stage.walk(l.move, route(spot[l.move], l.to), marked(l.to, l), { now: now, speed: l.speed, leave: l.leave }); spot[l.move] = l.to; return l.wait === false ? 0 : ms + 150; }
    return 0;
  }
  // a step in Flack. The words appear in the window and below the picture too, where they're big enough to read on a phone
  function flack(l, now) {
    var was = FLACK.isOpen(); FLACK.act(l); if (was !== FLACK.isOpen()) camera(null, now); if (now) return 0; stage.speaker(null); if (!l.text && l.flack !== 'typing' && l.flack !== 'join' && l.flack !== 'report') return lasts(l);
    say(null); if (FLACK.heard(l) || l.flack === 'reply') { talk.classList.remove('is-quiet'); nameEl.textContent = FLACK.name(l.from) + ', on Flack'; text.textContent = l.text; if (EP.people[l.from]) portray(l.from, BASE + 'doe-corp-hq/staff/' + l.from + '-small.webp'); fire('line', { line: l }); }
    else text.textContent = l.flack === 'typing' ? FLACK.name(l.from) + ' is typing...' : l.flack === 'join' ? FLACK.name(l.from) + ' has joined the conversation.' : l.text || 'This conversation has been reported to Security.';
    return lasts(l);
  }
  var voice = null;   // the line being spoken aloud, if any. It stops whenever the episode does
  function hush() { if (voice) { voice.pause(); voice = null; } }
  var late = 0, idle = 0, until = 0;
  function talking() { return voice && !voice.paused && !voice.ended && voice.currentTime * 1000 < until; }   // still in the middle of their words
  function speak(l) { hush(); late = 0; idle = 0; until = l.ms || 0; if (!l.audio || !heard || !playing) { if (near && playing) near.talks(l.speaker); return; } voice = fetched(l.audio); delete ready[l.audio]; start1(voice); if (near) near.talks(l.speaker, voice); soon(); }
  // the next two recordings are fetched while this one plays, so nobody is late with their line
  var ready = {}; function soon() { var n = 0; for (var i = at + 1; i < steps.length && n < 2; i++) { var a = steps[i].line && steps[i].line.audio; if (!a) continue; n++; if (!ready[a]) ready[a] = fetched(a); } }
  // Some browsers, phones above all, only let a page make a sound if it starts while somebody is pressing something, and they decide it for each player separately. So there are only four, they all start (silently) when Watch is pressed, and then they take turns
  var HUSHED = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==', pool = [], blocked = false;
  function unlock() { while (pool.length < 4) { var n = new Audio(); n.preload = 'auto'; pool.push(n); } ready = {}; pool.forEach(function (a) { if (a.dataset.ok || a === voice) return; a.src = HUSHED; var p = a.play(); if (p) p.then(function () { a.dataset.ok = 1; }, function () {}); }); }
  function fetched(u) { if (ready[u]) return ready[u]; if (!pool.length) unlock(); var busy = Object.keys(ready).map(function (k) { return ready[k]; }), a = pool.find(function (x) { return x !== voice && busy.indexOf(x) < 0; }); if (!a) { var k = Object.keys(ready)[0]; a = ready[k]; delete ready[k]; } a.src = BASE + String(u).replace(/^\//, ''); a.load(); return a; }
  // play() also fails when a line is skipped before it starts. Only forget the recording if it's still the one being spoken
  function start1(a) { a.play().then(function () { silent(false); }, function (e) { if (voice !== a || e.name === 'AbortError') return; voice = null; if (e.name === 'NotAllowedError') silent(true); }); }
  // the browser said no. Say so, and let one press put it right
  function silent(v) { if (v === blocked) return; blocked = v; bLoud.hidden = !v; if (v) told.textContent = 'Your browser is holding the sound back. Press Tap for sound to hear it.'; }
  function cue(n) { if ((n === 'open' || n === 'close') && !music) return; if (n) setTimeout(function () { if (stage && stage.cue && playing && heard) stage.cue(n); }, 60); }   // after the step has started playing, so a sound never comes from a paused episode
  var marks = 0; function mark() { var m = document.querySelector('.ab-home .ab-mark').cloneNode(true), id = 'ab-card-scan-' + (marks = (marks + 1) % 8);   // its own mask, or it goes when another one is hidden
    m.querySelector('mask').id = id; m.querySelector('.ab-mark-b').setAttribute('mask', 'url(#' + id + ')'); return m; }
  function card(kind) {
    if (TITLES) TITLES.clear(); bSkip.hidden = kind !== 'opening';
    cardBox.textContent = ''; cardBox.hidden = !kind; cardBox.className = 'ab-card' + (kind ? ' is-' + kind : ''); if (!kind) return;
    if (kind === 'opening') { TITLES.build(cardBox); TITLES.at(0); told.textContent = TITLES.said; return; }
    cardBox.append(mark());
    if (kind === 'title') cardBox.append(el('p', 'ab-card-t', EP.title));
    else if (EP.set === 'small') { var ul0 = el('ul', 'ab-roll'); list(EP.cast).forEach(function (c) { var p = person(c); ul0.append(el('li', '', [el('span', '', p.role), el('b', '', p.name)])); }); if (EP.special) cardBox.classList.add('is-special'); cardBox.append(el('p', 'ab-card-r', [el('span', '', 'Remember'), EP.remember]), ul0, EP.special && EP.special.goodbye ? el('p', 'ab-card-g', EP.special.goodbye) : '', el('p', 'ab-card-s', 'Doe Corp and everyone in it is fictional. Created by Jane Does Security.')); }
    else { var ul = el('ul', 'ab-roll'); list(EP.cast).forEach(function (c) { var p = person(c); ul.append(el('li', '', [el('span', '', p.role), el('b', '', p.name)])); }); cardBox.append(ul, el('p', 'ab-card-s', 'Doe Corp and everyone in it is fictional. Created by Jane Does Security.')); }
  }
  function note(lines) { cardBox.textContent = ''; cardBox.hidden = false; cardBox.className = 'ab-card is-note'; list(lines).forEach(function (t) { cardBox.append(el('p', 'ab-card-n', t)); }); told.textContent = list(lines).join(' '); }
  function enter(i) {   // start step i, with everything before it already in place
    at = i; tail = null; var s = steps[i]; root.dataset.step = s.type;
    if (s.type === 'title' && TITLES) { cut(null); where.hidden = true; capt = 0; say(null); showProp(null); left = TITLES.length; stage.look({ size: 'office' }, true); card('opening'); cue('open'); }
    else if (s.type === 'title') { setScene(EP.scenes[0]); stage.look({ size: 'building' }, true); card('title'); left = 3200; }
    else if (s.type === 'credits') { say(null); cut(null); showProp(null); if (FLACK) FLACK.reset(); if (AUTHUR) AUTHUR.reset(); card('credits'); left = EP.set === 'small' ? CLOSING : 4200; if (EP.set === 'small') stage.look({ size: 'office', ms: 3000 }); cue(EP.set === 'small' ? 'close' : 'end'); fire('credits'); }
    else { card(null); if (s.type === 'scene') { var on = s.scene.continues && at > 0 && steps[at - 1].n === s.n - 1; if (!on) dip(); setScene(s.scene); left = on ? 0 : EP.set === 'small' ? 450 : 250; /* `continues`: the conversation carries straight on from the scene before, when that is where we came from */ fire('scene', { scene: s.scene.id }); } else if (s.line.decision) { left = Infinity; question(s.line.decision); } else left = act(s.line, EP.scenes[s.n].room); }
    waiting = !PACES[pace][1] && s.type === 'line' && (s.line.speaker || (s.line.action && s.line.wait !== false) || (s.line.caption && s.line.wait !== false) || s.line.card || ((s.line.flack || s.line.authur) && s.line.text)); sync();
  }
  function rebuild(i) {   // put the scene back exactly as it is when step i begins
    var n = steps[i].n; if (n === undefined) return; setScene(EP.scenes[n]); for (var j = starts[n] + 1; j < i; j++) act(steps[j].line, EP.scenes[n].room, true); stage.settle(); camera(null, true);
  }
  function seek(i, go) {
    if (!stage) { began = true; return play(i); }
    hush(); began = true; ended(false); track = null; asked = null; ask.hidden = true; talk.hidden = false; i = Math.max(0, Math.min(steps.length - 1, i));
    if (steps[i].type === 'line') rebuild(i); enter(i); if (go !== undefined) run(go); if (go && !asked) intoView();
  }
  // a soft dip between scenes, so a change of time or place never feels like a jump
  function dip() { if (EP.set !== 'small' || (calm && calm.matches)) return; stageBox.classList.remove('is-dip'); void stageBox.offsetWidth; stageBox.classList.add('is-dip'); }
  function finishStep() { if (tail) { tail(); tail = null; } }
  function step(d) {   // one line forward, or back to the one before
    if (!stage || asked || done) return; if (track) { finishStep(); return branch(); }
    if (d > 0) { finishStep(); stage.settle(); return advance(); }
    var i = at - 1, spoken = function (k) { var l = steps[k].line; return steps[k].type === 'title' || (l && (l.speaker || l.caption || l.action || l.decision || l.card || ((l.flack || l.authur) && l.text))); }; while (i > 0 && !spoken(i)) i--; seek(i);
  }
  function advance() { if (at >= steps.length - 1) return ended(true); enter(at + 1); if (left === 0 && !waiting) tick0(); }
  function tick0() { var guard = 0; while (left <= 0 && !waiting && !done && !asked && guard++ < 50) { finishStep(); if (track) branch(); else { if (at >= steps.length - 1) { ended(true); return; } enter(at + 1); } } }
  function hop(d) { var n = steps[at].n, end = AFT < 0 ? EP.scenes.length : AFT; if (at === TITLE) { if (d > 0) return seek(TITLE + 1); n = TITLE ? 1 : -1; } else if (n === undefined) { if (d > 0 && AFT >= 0) return seek(starts[AFT]); n = end; } if (d < 0 && at - starts[n] > 4) d = 0; var t = n + d; if (done && d < 0) t = EP.scenes.length - 1; if (n < end && t >= end) seek(CREDITS); else if (t >= EP.scenes.length) seek(steps.length - 1); else seek(t < 0 ? 0 : starts[t]); }

  /* ---------------- the question ---------------- */
  function question(id) {
    var q = EP.decisions[id], box = el('div', 'ab-q' + (EP.decisions[id].go ? ' is-advice' : '')); asked = { id: id, q: q, at: at }; cue('question'); stage.speaker(null); ask.textContent = ''; box.append(el('p', 'ab-ask-k', q.label || 'Your turn')); if (q.context) box.append(el('p', 'ab-ask-c', q.context)); box.append(el('h2', '', q.ask)); var h = box.lastChild; h.tabIndex = -1;   // `label` and `context`: a question that asks for advice, and says what is going on first
    var ul = el('div', 'ab-answers'); q.answers.forEach(function (a, i) { ul.append(btn('retro-btn ab-answer', [el('b', '', 'ABCDEF'[i]), el('span', '', a.text)], '', function () { choose(a); })); }); box.append(ul); ask.append(box); ask.hidden = false; talk.hidden = true; sync(); h.focus({ preventScroll: true }); keepInView(); fire('question', { decision: id });
  }
  function choose(a) {
    if (!asked) return; cue('click');
    var q = asked; asked = null; ask.hidden = true; talk.hidden = false; fire('answer', { decision: q.id, correct: !!a.correct });
    track = { q: q, a: a, list: a.then || [], i: 0 }; root.focus({ preventScroll: true }); run(true); if (track.list.length) intoView(); branch(); if (left === 0) tick0();
  }
  function branch() {
    var t = track; if (t.i < t.list.length) { left = act(t.list[t.i++], EP.scenes[steps[t.q.at].n].room); waiting = !PACES[pace][1] && left > 0 && !!text.textContent; sync(); return; }
    track = null; left = Infinity; waiting = null; asked = t.q; var a = t.a, q = t.q, box = el('div', 'ab-q ' + (a.correct ? 'is-right' : 'is-almost')), right = q.q.answers.find(function (x) { return x.correct; }); ask.textContent = ''; stage.speaker(null);
    var h = el('h2', '', a.heading || (a.correct ? 'That’s the one' : a.almost || 'Not quite')); h.tabIndex = -1; box.append(h); String(a.feedback).split(/\n\n+/).forEach(function (para) { box.append(el('p', '', para)); }); var row = el('div', 'ab-btns');
    // with `go:` the viewer has given advice, and every answer leads on to what the character really did. No second try
    if (q.q.go) row.append(btn('retro-btn ab-go', q.q.go, '', function () { carryOn(q); }));
    else if (a.correct) row.append(btn('retro-btn ab-go', 'Carry on', '', function () { carryOn(q); }));
    else row.append(btn('retro-btn ab-go', 'Try another answer', '', function () { asked = null; ask.hidden = true; seek(q.at, true); }), btn('retro-btn', 'Show me the answer', '', function () { asked = q; choose(right); }));
    box.append(row); ask.append(box); ask.hidden = false; talk.hidden = true; sync(); h.focus({ preventScroll: true }); keepInView();
  }
  function carryOn(q) { asked = null; ask.hidden = true; talk.hidden = false; showProp(null); at = q.at; root.focus({ preventScroll: true }); run(true); intoView(); advance(); }
  // bring the player out from under the site's header, and all of it into view when there's room
  function intoView(whole) {
    if (document.fullscreenElement || root.classList.contains('is-full')) return; var h = document.querySelector('.masthead'), top = (h ? h.getBoundingClientRect().bottom : 0) + 8, r = root.getBoundingClientRect(), d = r.top - top;
    if (d < 0 || (whole && r.bottom > innerHeight)) window.scrollBy({ top: d, behavior: calm && calm.matches ? 'auto' : 'smooth' });
  }
  function keepInView() { if (document.fullscreenElement || root.classList.contains('is-full')) return; var r = ask.getBoundingClientRect(); if (r.bottom > innerHeight) ask.scrollIntoView({ block: 'end', behavior: calm && calm.matches ? 'auto' : 'smooth' }); }

  /* ---------------- play, pause and the end ---------------- */
  var clock = 0;
  function run(v) {
    if (voice) { if (!v) voice.pause(); else if (voice.paused && !voice.ended && heard) start1(voice); }   // a line stopped halfway carries on from there
    if (near) near.pause(!v); if (stage) { stage.pause(!v); if (stage.sound) stage.sound(heard && v ? 1 : 0); } if (v === playing) return sync(); playing = v; sync(); if (!v) return;
    var me = ++clock; last = performance.now(); requestAnimationFrame(function tick(now) {
      if (!playing || me !== clock) return; var dt = Math.min(TITLES && steps[at].type === 'title' ? 60000 : 1000, now - last);   // the story keeps up with the voices, and the credits with their music, even on a slow computer
      last = now; if (capt > 0 && (capt -= dt) <= 0) where.hidden = true;   // a new run stops an old clock, so there's only ever one
      if (left !== Infinity && !waiting) { left -= dt; if (left <= 0 && talking()) { if (!voice.currentTime ? idle < 8000 : late < 3000) { if (voice.currentTime) late += dt; else idle += dt; left = 1; } } if (left <= 0) { var spare = Math.min(250, -left); tick0(); if (left !== Infinity && !waiting && !done) left -= spare; }   // a slow computer's long frames don't add up to a slower episode
          // nobody is cut off, if their recording started late: up to 3 s for a slow speaker, and, separately, up to 8 for a busy phone to start the recording at all
        else if (TITLES && steps[at].type === 'title') TITLES.at(TITLES.length - left); }
      paint(); requestAnimationFrame(tick);
    });
  }
  function toggle() { if (!began || !stage) return play(); if (done) { seek(0, true); root.focus({ preventScroll: true }); return; } run(!playing); }
  function play(i) {
    began = true; start.disabled = true; start.classList.add('is-loading'); var words = start.lastChild, turn = 0; words.textContent = 'Opening the office…'; told.textContent = 'Opening the office.';
    var waits = setInterval(function () { words.textContent = WAITS[turn++ % WAITS.length]; }, 1800);   // only ever seen if it's slow. Nothing waits for them
    load().then(function () {
      clearInterval(waits); start.remove(); poster.hidden = true; root.classList.add('is-on'); talk.hidden = false; seek(typeof i === 'number' ? i : 0, true); root.focus({ preventScroll: true }); intoView(true);
    }, function () { clearInterval(waits); start.classList.remove('is-loading'); start.disabled = false; loading = null; stageBox.textContent = ''; start.lastChild.textContent = 'The office didn’t open. Try again?'; });
  }
  var WAITS = ['Connecting to Doe Corp…', 'Waking up the printer…', 'Locating Clive…', 'Preparing an unnecessary meeting…', 'Waiting for Alan to finish speaking…', 'Opening the office…'];
  // the office starts loading as soon as somebody points at Watch, or tabs to it, so there's less to wait for once they press it. It stays still and silent until then
  function warm() { if (began || loading) return; load().then(function (w) { if (!began && w.pause) w.pause(true); }, function () { if (!began) { loading = null; stageBox.textContent = ''; } }); }
  ['pointerenter', 'focus', 'touchstart'].forEach(function (e) { start.addEventListener(e, warm, { once: true, passive: true }); });
  function ended(v) {
    if (v === done) return; done = v; root.classList.toggle('is-done', v);
    if (v) { hush(); run(false); say(null); cut(null); card(null); asked = null; ask.hidden = talk.hidden = true; screen.before(sumHome); told.textContent = 'The end. Here is the summary.'; fire('end'); var h = sumHome.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); var r = root.getBoundingClientRect(); if (r.top < 0) root.scrollIntoView({ block: 'start' }); }
    else summary.append(sumHome);
    sync();
  }
  function full() {
    var el0 = document.fullscreenElement; if (el0) return document.exitFullscreen();
    if (root.requestFullscreen && document.fullscreenEnabled) return root.requestFullscreen().catch(fill); fill();
  }
  function fill() { root.classList.toggle('is-full'); document.documentElement.classList.toggle('ab-held', root.classList.contains('is-full')); sync(); }   // phones that can't give a page the whole screen
  function paint() {
    var n = steps[at].n, i = n === undefined ? (at === TITLE ? (TITLE ? 0 : -1) : AFT < 0 ? EP.scenes.length : AFT) : n; if (AFT >= 0) segs[AFT].parentNode.hidden = !done && at <= CREDITS; segs.forEach(function (b, k) { var f = k < i || done ? 1 : k > i ? 0 : (at - starts[k] + 0.5) / ((k + 1 === AFT ? CREDITS : starts[k + 1] || steps.length - (AFT < 0 ? 1 : 0)) - starts[k]); b.firstChild.style.width = f * 100 + '%'; if (k === i && !done) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function sync() {
    bPlay.textContent = done ? 'Replay' : playing ? 'Pause' : 'Play'; bPace.textContent = 'Pace: ' + PACES[pace][0]; bPace.setAttribute('aria-label', 'Reading speed: ' + PACES[pace][0] + '. Press to change');
    if (waiting && PACES[pace][1]) waiting = null; root.classList.toggle('is-waiting', !!waiting && playing); root.classList.toggle('is-asking', !ask.hidden); bBack.disabled = at === 0 && !done; bOn.disabled = done;
    bSound.textContent = 'Sound: ' + (heard ? 'on' : 'off'); bSound.setAttribute('aria-pressed', String(heard)); bMusic.textContent = 'Music: ' + (music ? 'on' : 'off'); bMusic.setAttribute('aria-pressed', String(music)); bMusic.disabled = !heard;
    bFull.textContent = document.fullscreenElement || root.classList.contains('is-full') ? 'Close' : 'Full screen'; paint();
  }
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) run(false); });
  root.tabIndex = -1;
  root.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; var onBtn = e.target.closest && e.target.closest('button, a');
    if (e.key === ' ' && onBtn) return;
    if (e.key === ' ' || e.key === 'k') toggle(); else if (e.key === 'ArrowRight') e.shiftKey ? hop(1) : step(1); else if (e.key === 'ArrowLeft') e.shiftKey ? hop(-1) : step(-1);
    else if (e.key === 'f') full(); else if (e.key === 'Escape' && root.classList.contains('is-full')) fill(); else if (/^[a-f]$/.test(e.key) && asked && !ask.hidden) { var b = ask.querySelectorAll('.ab-answer')['abcdef'.indexOf(e.key)]; if (!b) return; b.click(); } else return;
    e.preventDefault();
  });
  sync(); window.AwareByte = { seek: seek, credits: function (ms) { if (TITLES && steps[at].type === 'title') { left = TITLES.length - ms; TITLES.at(ms); } }, steps: steps, load: load, state: function () { return { at: at, playing: playing, done: done, asked: asked && asked.id, left: left, waiting: !!waiting, stage: !!stage }; } };
})();

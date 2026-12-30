/* AwareByte's close shots: one or two people, near enough to see what they think. The office stays where it was, underneath.
   The people are cut-outs in awarebyte/shots/, one for each mood, drawn once in the private studio. index.json says where their blink and their open mouth go.
   A mouth moves while that person's recording is playing. It keeps time with the talking, but it isn't matched to the words. */
(function () {
  'use strict';
  function el(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach(function (k) { e.append(k); }); return e; }
  window.AwareShots = function (o) {   // o: { base, ver, calm() }
    var back = el('div', 'abs-back'), box = el('div', 'abs', [back]), folk = {}, TURNED = { jane: 1, alan: 1, clive: 1 }, bits = null, paused = false, talking = null, said = null, from = 0, pics = {}, imgs = {}, due = null; box.hidden = true; box.setAttribute('aria-hidden', 'true');
    var url = function (n) { return o.base + 'awarebyte/shots/' + n + '.webp?' + o.ver; };
    function pic(n) { return pics[n] || (pics[n] = new Promise(function (ok) { var i = imgs[n] = new Image(); i.onload = function () { ok(true); }; i.onerror = function () { ok(false); }; i.src = url(n); })); }
    function has(n) { return imgs[n] && imgs[n].complete && imgs[n].naturalWidth > 0; }
    // the expression asked for or, if it's still on its way, another of theirs that's here
    function nearest(id, m) { if (has(id + '-' + m)) return m; var k = Object.keys(imgs).find(function (n) { return n.indexOf(id + '-') === 0 && n.indexOf('.') < 0 && n !== id + '-behind' && has(n); }); return k ? k.slice(id.length + 1) : null; }
    /** fetches what this episode's close shots need: every mood somebody has while they're in one, and nothing else */
    function load(EP) {
      var want = {}, walk = function (lines, mood, inshot) { (lines || []).forEach(function (l) { var w = l.speaker || l.react; if (w) mood[w] = l.mood || 'neutral'; if (l.cut) inshot = l.cut === 'none' ? [] : [].concat(l.cut); if (l.over) want[l.over + '-behind'] = 1; if (l.camera || (l.show && l.show !== 'none')) inshot = []; inshot.forEach(function (id) { want[id + '-' + (mood[id] || 'neutral')] = 1; }); }); };
      EP.scenes.forEach(function (s) { walk(s.dialogue, {}, []); }); Object.keys(EP.decisions || {}).forEach(function (k) { EP.decisions[k].answers.forEach(function (a) { walk(a.then, {}, []); }); });
      return fetch(o.base + 'awarebyte/shots/index.json?' + o.ver).then(function (r) { return r.json(); }).then(function (j) { bits = j; Object.keys(want).forEach(function (n) { pic(n); if (j[n]) for (var k in j[n]) pic(n + '.' + k); }); return Promise.all(Object.keys(want).slice(0, 8).map(pic)); }).catch(function () { bits = {}; });
    }
    function one(id, m) {   // one person with one expression, with their blink and their open mouth laid over it
      var n = id + '-' + m, face = el('img'); face.decoding = 'sync'; face.src = url(n); face.alt = ''; var f = { all: el('div', 'abs-face', [face]) };
      face.onerror = function () { if (m !== 'neutral') face.src = url(id + '-neutral'); };
      ['brow', 'glance', 'blink', 'talk'].forEach(function (k) { var b = bits && bits[n] && bits[n][k]; if (!b) return; var i = el('img', 'abs-bit'); i.decoding = 'sync'; i.src = url(n + '.' + k); i.alt = ''; i.style.cssText = 'left:' + b[0] + '%;top:' + b[1] + '%;width:' + b[2] + '%'; f[k] = i; f.all.append(i); }); return f;
    }
    function mood(id, m) {
      m = m || 'neutral'; if (due) due.who.forEach(function (w) { if (w.id === id) w.mood = m; }); var p = folk[id]; if (!p || p.mood === m) return; p.mood = m; var use = nearest(id, m) || m; if (p.shown !== use) put(p, id, use);
      if (use !== m) pic(id + '-' + m).then(function (ok) { if (ok && folk[id] === p && p.mood === m && p.shown !== m) put(p, id, m); });
    }
    function put(p, id, m) {   // a change of face is a quick fade over the old one. A new shot is a cut, so whoever is in it already has the right face on
      var was = p.face; p.shown = m; p.face = one(id, m); if (was && performance.now() - p.born < 60) { was.all.remove(); was = null; } if (was) p.face.all.classList.add('is-new'); p.box.append(p.face.all);
      if (was) { was.all.classList.add('is-old'); setTimeout(function () { was.all.remove(); }, o.calm() ? 0 : 200); }
    }
    // How much of themselves each of them gives away. Every so often somebody looks down or away, or lifts an eyebrow. glance and brow: seconds between them, more or less. When they talk, `lift` is how often an eyebrow goes with it
    var WAYS = { kay: { glance: 5, brow: 3, lift: .5 }, alan: { glance: 6, brow: 2.6, lift: .6 }, jane: { glance: 4, brow: 9, lift: .12 }, viktor: { glance: 7, brow: 11, lift: .1 }, barbara: { glance: 8, brow: 6, lift: .2 }, clive: { glance: 5, brow: 8, lift: .15 } }, OTHER = { glance: 6, brow: 6, lift: .2 };
    var soonish = function (s) { return 1000 * s * (.6 + .8 * Math.random()); };
    /** who: [{ id, mood }] from left to right, or null to go back to the office. how.over: somebody whose shoulder we look over. how.frame: near, for a face and nothing else */
    function show(who, light, how) {
      due = null; if (who && !who.every(function (w) { return nearest(w.id, w.mood || 'neutral'); })) {   // somebody's picture hasn't come yet. The office will do until it does
        var mine = due = { who: who }; Promise.all(who.map(function (w) { return pic(w.id + '-' + (w.mood || 'neutral')); })).then(function (ok) { if (due !== mine || ok.indexOf(false) >= 0) return; var t = talking, v = said; show(mine.who, light, how); talking = t; said = v; }); who = null;
      }
      how = how || {}; var key = who ? who.map(function (w) { return w.id; }).join() + (how.over ? '/' + how.over : '') + (how.frame ? ':' + how.frame : '') + (how.flip ? '~' + how.flip : '') + (how.call ? '@call' : '') : ''; if (key && box.dataset.who === key) { who.forEach(function (w) { mood(w.id, w.mood); }); return; }
      Object.keys(folk).forEach(function (id) { folk[id].box.remove(); }); [].forEach.call(box.querySelectorAll('.abs-near, .abs-call'), function (n) { n.remove(); }); folk = {}; talking = null; box.dataset.who = key; box.hidden = !who; if (!who) return;
      box.className = 'abs is-' + (who.length > 1 ? 'two' : 'one') + (how.over ? ' is-over' : '') + (how.frame ? ' is-' + how.frame : '') + (how.call ? ' is-call' : '') + ' is-' + (light || 'day'); void box.offsetWidth; box.classList.add('is-on');
      who.forEach(function (w, i) { var p = folk[w.id] = { born: performance.now(), box: el('div', 'abs-who is-' + w.id + (i ? ' is-right' : ' is-left') + (how.flip === true || (how.flip || []).indexOf(w.id) >= 0 ? ' is-flip' : '')), next: 1500 + Math.random() * 2500, glance: soonish((WAYS[w.id] || OTHER).glance * .6), brow: soonish((WAYS[w.id] || OTHER).brow * .5) }; box.append(p.box); mood(w.id, w.mood); }); if (how.over && has(how.over + '-behind')) { var b = el('div', 'abs-near' + (TURNED[who[0].id] ? ' is-right' : '') + ' is-' + how.over, [el('img')]); b.firstChild.decoding = 'sync'; b.firstChild.src = url(how.over + '-behind'); b.firstChild.alt = ''; b.classList.toggle('is-flipped', !!TURNED[how.over] === !!TURNED[who[0].id]); box.append(b); }
      // `call:` the same close shot, seen on a video call: a plain wall behind them, a name, and drawn buttons that do nothing. Nothing about the person is changed, on purpose. call: { title, status, self: whose own picture is in the corner }
      if (how.call) { var c = how.call === true ? {} : how.call; box.append(el('div', 'abs-call abs-call-top', [el('b', '', [c.title || 'Video call']), el('span', '', [c.status || 'Video call'])]), el('div', 'abs-call abs-call-bar', ['Mute', 'Camera', 'End'].map(function (t) { return el('span', t === 'End' ? 'is-end' : '', [t]); })));
        if (c.self) { var me = el('div', 'abs-call abs-call-self', [el('img')]); me.firstChild.decoding = 'sync'; me.firstChild.src = o.base + 'awarebyte/faces/' + c.self + '-neutral.webp?' + o.ver; me.firstChild.alt = ''; box.append(me); } }
      tick();
    }
    var going = 0; function tick() {   // blinks and mouths. It only runs while there's a close shot to look at
      if (going) return; var last = performance.now(); (function go(now) {
        if (box.hidden) { going = 0; return; } going = requestAnimationFrame(go); var dt = Math.min(100, now - last); last = now; if (paused) return;
        Object.keys(folk).forEach(function (id) {
          var p = folk[id], f = p.face; p.next -= dt; if (p.next < -130) p.next = 2200 + Math.random() * 3600; if (f.blink) f.blink.style.visibility = p.next < 0 && !o.calm() ? 'visible' : 'hidden';
          var way = WAYS[id] || OTHER, me = talking === id, small = !o.calm(); p.glance -= dt; if (p.glance < -(id === 'jane' ? 900 : 620)) p.glance = soonish(way.glance); p.brow -= dt; if (p.brow < -520) p.brow = soonish(me ? way.brow * (1 - way.lift) : way.brow);
          if (f.glance) f.glance.style.visibility = small && p.glance < 0 && p.next > 0 ? 'visible' : 'hidden'; if (f.brow) f.brow.style.visibility = small && p.brow < 0 && p.glance > 0 ? 'visible' : 'hidden';
          var on = false; if (talking === id && !o.calm() && (!said || (!said.paused && !said.ended && said.currentTime > .05))) { var t = said ? said.currentTime : (now - from) / 1000; on = Math.sin(t * 27) + .7 * Math.sin(t * 16.3 + 1) + .4 * Math.sin(t * 5.1) > .1 && (said || t < 2.4); }
          if (f.talk) f.talk.style.visibility = on ? 'visible' : 'hidden';
        });
      })(last);
    }
    return { box: box, load: load, show: show, mood: mood, on: function () { return !box.hidden; }, pause: function (v) { paused = v; box.classList.toggle('is-paused', v); },
      /** who is speaking, and their recording if there is one */
      talks: function (id, voice) { talking = id; said = voice || null; from = performance.now(); Object.keys(folk).forEach(function (k) { folk[k].box.classList.toggle('is-listening', !!id && k !== id && !!folk[id]); }); } };
  };
})();

/* AwareByte's close shots: one or two people, near enough to see what they think. The office stays where it was, underneath.
   The people are cut-outs in awarebyte/shots/, one for each mood, drawn once in the private studio. index.json says where their blink and their open mouth go.
   A mouth moves while that person's recording is playing. It keeps time with the talking, but it isn't matched to the words. */
(function () {
  'use strict';
  function el(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach(function (k) { e.append(k); }); return e; }
  window.AwareShots = function (o) {   // o: { base, ver, calm() }
    var back = el('div', 'abs-back'), box = el('div', 'abs', [back]), folk = {}, bits = null, paused = false, talking = null, said = null, from = 0, pics = {}; box.hidden = true; box.setAttribute('aria-hidden', 'true');
    var url = function (n) { return o.base + 'awarebyte/shots/' + n + '.webp?' + o.ver; };
    function pic(n) { return pics[n] || (pics[n] = new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(true); }; i.onerror = function () { ok(false); }; i.src = url(n); })); }
    /** fetches what this episode's close shots need: every mood somebody has while they're in one, and nothing else */
    function load(EP) {
      var want = {}, walk = function (lines, mood, inshot) { (lines || []).forEach(function (l) { var w = l.speaker || l.react; if (w) mood[w] = l.mood || 'neutral'; if (l.cut) inshot = l.cut === 'none' ? [] : [].concat(l.cut); if (l.camera || (l.show && l.show !== 'none')) inshot = []; inshot.forEach(function (id) { want[id + '-' + (mood[id] || 'neutral')] = 1; }); }); };
      EP.scenes.forEach(function (s) { walk(s.dialogue, {}, []); }); Object.keys(EP.decisions || {}).forEach(function (k) { EP.decisions[k].answers.forEach(function (a) { walk(a.then, {}, []); }); });
      return fetch(o.base + 'awarebyte/shots/index.json?' + o.ver).then(function (r) { return r.json(); }).then(function (j) { bits = j; Object.keys(want).forEach(function (n) { pic(n); if (j[n]) for (var k in j[n]) pic(n + '.' + k); }); }).catch(function () { bits = {}; });
    }
    function one(id, m) {   // one person with one expression, with their blink and their open mouth laid over it
      var n = id + '-' + m, face = el('img'); face.src = url(n); face.alt = ''; var f = { all: el('div', 'abs-face', [face]) };
      face.onerror = function () { if (m !== 'neutral') face.src = url(id + '-neutral'); };
      ['blink', 'talk'].forEach(function (k) { var b = bits && bits[n] && bits[n][k]; if (!b) return; var i = el('img', 'abs-bit'); i.src = url(n + '.' + k); i.alt = ''; i.style.cssText = 'left:' + b[0] + '%;top:' + b[1] + '%;width:' + b[2] + '%'; f[k] = i; f.all.append(i); }); return f;
    }
    function mood(id, m) {
      var p = folk[id]; m = m || 'neutral'; if (!p || p.mood === m) return; var was = p.face; p.mood = m; p.face = one(id, m); if (was) p.face.all.classList.add('is-new'); p.box.append(p.face.all);   // a change of face is a quick fade over the old one. A new shot is a cut
      if (was) { was.all.classList.add('is-old'); pic(id + '-' + m).then(function () { setTimeout(function () { was.all.remove(); }, o.calm() ? 0 : 200); }); }
    }
    /** who: [{ id, mood }] from left to right, or null to go back to the office */
    function show(who, light) {
      var key = who ? who.map(function (w) { return w.id; }).join() : ''; if (key && box.dataset.who === key) { who.forEach(function (w) { mood(w.id, w.mood); }); return; }
      Object.keys(folk).forEach(function (id) { folk[id].box.remove(); }); folk = {}; talking = null; box.dataset.who = key; box.hidden = !who; if (!who) return;
      box.className = 'abs is-' + (who.length > 1 ? 'two' : 'one') + ' is-' + (light || 'day'); void box.offsetWidth; box.classList.add('is-on');
      who.forEach(function (w, i) { var p = folk[w.id] = { box: el('div', 'abs-who is-' + w.id + (i ? ' is-right' : ' is-left')), next: 1500 + Math.random() * 2500 }; box.append(p.box); mood(w.id, w.mood); }); tick();
    }
    var going = 0; function tick() {   // blinks and mouths. It only runs while there's a close shot to look at
      if (going) return; var last = performance.now(); (function go(now) {
        if (box.hidden) { going = 0; return; } going = requestAnimationFrame(go); var dt = Math.min(100, now - last); last = now; if (paused) return;
        Object.keys(folk).forEach(function (id) {
          var p = folk[id], f = p.face; p.next -= dt; if (p.next < -130) p.next = 2200 + Math.random() * 3600; if (f.blink) f.blink.style.visibility = p.next < 0 && !o.calm() ? 'visible' : 'hidden';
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

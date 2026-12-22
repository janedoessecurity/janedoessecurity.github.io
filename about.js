// /about/: turns the badge over, runs the little terminal and makes the tabs work.
// The terminal only knows the commands below. Everything is printed as text, and nothing leaves the page.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  // ——— The badge ———
  var badge = $('id-badge'), turn = $('id-turn');
  function flip() {
    var back = badge.classList.toggle('is-back');
    badge.querySelector('.id-front').setAttribute('aria-hidden', String(back));
    badge.querySelector('.id-back').setAttribute('aria-hidden', String(!back));
    turn.textContent = back ? 'Turn it back' : 'Turn it over';
  }
  badge.classList.add('is-live');
  turn.hidden = false;
  turn.addEventListener('click', flip);
  badge.querySelector('.id-card').addEventListener('click', function () { if (!String(window.getSelection())) flip(); });

  // ——— The terminal ———
  var RUNS = {
    'whoami': ['jane, security engineer'],
    'cat ~/philosophy.txt': ['stay curious · question assumptions · test things'],
    'ls certs/': ['bsc-computer-science', 'msc-cyber-security', 'cissp'],
    'cat hobbies.txt': ['retro computing', 'British workplace humour', 'making new things look thirty years old'],
    'ping jane': ['reply from jane: time=1ms', 'reply from jane: time=1ms', 'reply from jane: time=40min (somebody mentioned logs)', 'Faster than a SYN-ACK. Usually.'],
    'sudo get exception': ['Permission denied.', 'Nice try, Alan.']
  };
  var out = $('ab-out'), tries = $('ab-try'), say = $('ab-say'), turnNo = 0;
  function add(cls, text) { var p = el('p', cls, text); out.appendChild(p); out.scrollTop = out.scrollHeight; return p; }
  function finish(cmd) { RUNS[cmd].forEach(function (t) { add('', t); }); }
  // A new command never waits: whatever was still being typed is finished at once
  var pending = null;
  function run(cmd, then) {
    if (pending) pending();
    var line = add('ab-cmd', ''), n = 0, mine = ++turnNo;
    function done() { pending = null; line.textContent = cmd; line.classList.remove('is-typing'); finish(cmd); }
    if (still) { done(); if (then) then(); return; }
    line.classList.add('is-typing');
    pending = done;
    (function type() {
      if (mine !== turnNo) return;
      if (n < cmd.length) { line.textContent = cmd.slice(0, ++n); setTimeout(type, 45); }
      else setTimeout(function () { if (mine === turnNo) { done(); if (then) then(); } }, 180);
    })();
  }
  Object.keys(RUNS).slice(2).forEach(function (cmd) {
    var b = el('button', '', cmd); b.type = 'button';
    b.addEventListener('click', function () { run(cmd); say.textContent = cmd + ': ' + RUNS[cmd].join('. '); });
    tries.appendChild(b);
  });
  tries.hidden = false;
  if (!still) {
    out.textContent = '';
    run('whoami', function () { setTimeout(function () { if (turnNo === 1) run('cat ~/philosophy.txt'); }, 350); });
  }

  // ——— The tabs ———
  var win = $('ab-win'), bar = $('ab-tabs'), panes = [].slice.call(win.querySelectorAll('.ab-pane')), tabs = [];
  function show(i, focus) {
    tabs.forEach(function (t, n) { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; panes[n].hidden = n !== i; });
    if (focus) tabs[i].focus();
  }
  panes.forEach(function (p, i) {
    var t = el('button', '', p.dataset.tab); t.type = 'button';
    t.id = 'ab-tab-' + i; p.id = 'ab-pane-' + i;
    t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', p.id);
    p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id); p.tabIndex = 0;
    t.addEventListener('click', function () { show(i); });
    bar.appendChild(t); tabs.push(t);
  });
  bar.addEventListener('keydown', function (e) {
    var at = tabs.indexOf(document.activeElement), last = tabs.length - 1;
    var to = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at ? at - 1 : last, Home: 0, End: last }[e.key];
    if (to === undefined || at < 0) return;
    e.preventDefault(); show(to, true);
  });
  // Old links to a heading, like /about/#get-in-touch, open the tab it's on
  function fromAddress(first) {
    var h = location.hash.slice(1), target = h && $(h), i = target ? panes.findIndex(function (p) { return p.contains(target); }) : -1;
    if (i > -1) { show(i); target.scrollIntoView(); } else if (first) show(0);
  }
  win.classList.add('is-tabbed'); bar.hidden = false;
  fromAddress(true);
  window.addEventListener('hashchange', function () { fromAddress(false); });
})();

/* Canary Monitor 98: the window Barry opens. The words come from _data/canary.yml, through canary/data.json. The Barry guide, kept privately, explains how to change them.
     Canary.open(box, data, { state, onSimulate, onAcknowledge, onFile, onClose, onMinimise })
   It's a demonstration. It doesn't listen to anything, contact anything or keep anything: `state` is a plain object that the building owns and forgets when the page closes. */
(function () {
  'use strict';
  if (window.Canary) return;
  const me = document.currentScript, HERE = me ? me.src.replace(/canary\.js.*$/, '') : '/canary/', VER = me ? me.src.split('?')[1] || '' : '', ROOT = HERE.replace(/canary\/$/, '');
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.flat().filter(k => k != null && k !== '')); return e; };
  const btn = (cls, label, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; };
  const img = (src, w, h, cls) => { const i = el('img', cls || ''); i.src = src; i.alt = ''; i.width = w; i.height = h; i.draggable = false; return i; };
  const row = (k, v) => el('div', '', el('dt', '', k), el('dd', '', v)), lamp = (text, kind) => el('span', 'cn-lamp is-' + kind, el('i'), text);
  const link = l => { const a = el('a', '', l.title); a.href = l.url; a.target = /^https?:/.test(l.url) ? '_blank' : '_top'; if (a.target === '_blank') a.rel = 'noopener'; return a; };
  const LAMPS = { monitoring: ['Monitoring', 'ok'], maintenance: ['Maintenance', 'warn'], offline: ['Offline', 'off'], alert: ['Alert', 'bad'] };

  function open(box, data, o) {
    const C = data.canary, dep = C.deployments[data.status] || C.deployments.planned, S = o.state, w = el('section', 'cn'), quiet = dep.lines[S.turn++ % dep.lines.length]; let page = 'main', note = '';
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', C.about.name); w.tabIndex = -1;
    const bar = el('div', 'cn-bar', img(HERE + 'icon.svg', 16, 16), el('span', '', C.about.name), o.onMinimise ? btn('cn-x', 'Minimise', () => o.onMinimise(), '_') : '', btn('cn-x', 'Close', () => o.onClose(), '×'));
    const body = el('div', 'cn-body'), feet = el('div', 'cn-feet'), live = el('p', 'cn-sr'); live.setAttribute('role', 'status'); body.tabIndex = 0; body.setAttribute('role', 'region');
    const list = e => el('dl', 'cn-dl', row('Event', e.event), row('Sensor', C.sensor.Sensor), row('Source', e.source), row('Service', e.service), row('Priority', C.priority), row('Status', e.ack ? 'Acknowledged' : 'Unacknowledged'));
    const pages = {
      main() {
        const e = S.alert, last = S.log[0], look = e ? 'alert' : dep.look;
        const lcd = el('div', 'cn-lcd' + (e ? ' is-alert' : ''), el('small', '', 'Current status'), el('p', '', e ? C.alert_line : quiet), el('small', '', 'Last interaction'), el('p', '', last ? `${last.at}, ${last.service} (demonstration)` : 'None'));
        const out = [el('div', 'cn-top', el('div', 'cn-pic', img(ROOT + 'doe-corp-hq/staff/barry.webp', 324, 384)), el('div', '', el('h2', '', C.about.strapline), el('p', 'cn-lamps', lamp(...LAMPS[look])), lcd))];
        if (e) { const h = el('h3', '', 'Demonstration alert'); h.tabIndex = -1; out.push(el('section', 'cn-well cn-event', h, list(e), el('p', '', C.meaning), el('p', 'cn-small', C.caution), btn('cn-b is-go', '', acknowledge, 'Acknowledge'))); }
        if (note) out.push(el('p', 'cn-note', note));
        out.push(el('section', 'cn-well', el('dl', 'cn-dl', ...Object.entries(C.sensor).map(([k, v]) => row(k, v)), row('Deployment', dep.word), row('Monitoring mode', C.mode))));
        return out; },
      log() { return [el('h2', '', 'Event log'), el('p', 'cn-small', C.demo + ' It’s forgotten when you leave.'), S.log.length ? el('ol', 'cn-log', ...S.log.map(e => el('li', '', el('b', '', `${e.at} ${e.event}`), el('span', '', `${e.source}, ${e.service}`), lamp(e.ack ? 'Acknowledged' : 'Unacknowledged', e.ack ? 'ok' : 'bad')))) : el('p', 'cn-well', C.empty_log)]; },
      about() {
        const more = el('details', 'cn-well', el('summary', '', C.detail_title), ...C.detail.map(d => [el('h3', '', d.title), el('p', '', d.text)]).flat());
        return [el('h2', '', C.honeypot.title), ...C.honeypot.text.map(t => el('p', '', t)), el('p', 'cn-small', C.place), more, el('ul', 'cn-links', ...C.links.map(l => el('li', '', link(l))))]; }
    };
    const NAMES = { main: 'Sensor', log: 'Event log', about: 'About OpenCanary' };
    function show(p, focus) {
      page = p; body.replaceChildren(...pages[p]()); body.scrollTop = 0; body.setAttribute('aria-label', NAMES[p]); if (p !== 'main') note = '';
      const b = [p === 'main' ? btn('cn-b is-go', '', simulate, 'Simulate alert') : btn('cn-b', '', () => show('main', true), '← Sensor')]; if (p === 'main' && S.alert) b[0].disabled = true;
      if (p !== 'log') b.push(btn('cn-b', '', () => show('log', true), 'View event log')); b.push(btn('cn-b', '', () => o.onFile(), 'Personnel file')); if (p !== 'about') b.push(btn('cn-b', '', () => show('about', true), 'About OpenCanary'));
      if (C.article) b.push(link({ title: 'How I built this', url: C.article })), b[b.length - 1].className = 'cn-b';
      b.push(btn('cn-b', '', () => o.onClose(), 'Close')); feet.replaceChildren(...b); if (focus) body.focus({ preventScroll: true });
    }
    function simulate() {
      const e = { ...C.events[S.next++ % C.events.length], at: new Date().toTimeString().slice(0, 5), ack: false }; S.alert = e; S.log.unshift(e); note = ''; show('main'); live.textContent = `Demonstration alert. ${e.event}, ${e.source}, ${e.service}. ${C.priority}.`;
      body.querySelector('.cn-event h3').focus({ preventScroll: true }); body.querySelector('.cn-event').scrollIntoView({ block: 'nearest' }); o.onSimulate(e); }
    function acknowledge() { const e = S.alert; if (!e) return; e.ack = true; S.alert = null; note = C.acknowledged; show('main'); live.textContent = note; feet.firstChild.focus({ preventScroll: true }); o.onAcknowledge(e); }
    w.append(bar, el('p', 'cn-demo', el('b', '', C.mode), C.demo), body, feet, live); show('main'); box.append(w);
    w.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); o.onClose(); } });
    bar.addEventListener('pointerdown', e => {   // drag it by the title bar, where there's room to
      if (e.button || e.target.closest('button') || matchMedia('(max-width:700px),(max-height:520px)').matches) return; const r = w.getBoundingClientRect(), s = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; bar.setPointerCapture(e.pointerId);
      const move = q => { w.style.left = Math.max(0, Math.min(s.width - r.width, q.clientX - s.left - dx)) + 'px'; w.style.top = Math.max(0, Math.min(s.height - 60, q.clientY - s.top - dy)) + 'px'; w.style.right = 'auto'; }, end = () => { for (const [t, f] of [['pointermove', move], ['pointerup', end], ['pointercancel', end]]) bar.removeEventListener(t, f); };
      for (const [t, f] of [['pointermove', move], ['pointerup', end], ['pointercancel', end]]) bar.addEventListener(t, f); });
    return { el: w, title: () => S.alert ? 'alert' : NAMES[page], show };
  }
  let got = null; const load = () => got || (got = fetch(HERE + 'data.json' + (VER ? '?' + VER : '')).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { got = null; throw e; }));
  window.Canary = { load, open };
})();

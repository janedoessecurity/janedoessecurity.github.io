/* Flack 98, Doe Corp's messaging app. One program, used in three places:
     Flack.open(box, data, {...})    the whole app, in a window over the Doe Corp building
     Flack.scene(box, data, {...})   a conversation an AwareByte episode controls, one step at a time
     <div data-flack="kay-jane">     one conversation in a blog post (see _includes/flack/chat.html)
   Every word comes from _data/flack.yml and the staff from _data/staff.yml, through flack/data.json. The Flack guide, kept privately, explains how to add to them.
   It's read only and entirely made up. Nothing is sent anywhere, and links and files in messages are pictures of links and files. */
(function () {
  'use strict';
  if (window.Flack) return;
  const me = document.currentScript, HERE = me ? me.src.replace(/flack\.js.*$/, '') : '/flack/', VER = me ? me.src.split('?')[1] || '' : '';
  const FACES = HERE.replace(/flack\/$/, '') + 'doe-corp-hq/staff/';

  /* ---------------- small helpers ---------------- */
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null && k !== '')); return e; };
  const btn = (cls, label, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; };
  const img = (src, n, cls) => { const i = el('img', cls || ''); i.src = src; i.alt = ''; i.width = i.height = n; i.draggable = false; return i; };
  const hide = e => { e.setAttribute('aria-hidden', 'true'); return e; };
  const keep = (box, k, v) => { try { if (v === undefined) return box.getItem(k); box.setItem(k, v); } catch (e) {} return null; };   // some browsers refuse to remember anything, and that's fine
  const list = v => v == null ? [] : [].concat(v), copy = v => JSON.parse(JSON.stringify(v));
  const PRESENCE = { online: 'Available', away: 'Away', busy: 'Do not disturb', offline: 'Offline' };
  const NS = 'http://www.w3.org/2000/svg';
  const DRAWN = {
    chats: ['#######..', '#.....#..', '#.###.###', '#.....#.#', '#.##..#.#', '#.....#.#', '###.###.#', '..#.#...#', '..#######'],
    people: ['...###...', '..#####..', '..#####..', '...###...', '.........', '..#####..', '.#######.', '#########', '#########'],
    find: ['..####...', '.#....#..', '#......#.', '#......#.', '#......#.', '.#....#..', '..######.', '......###', '.......##'],
    bell: ['....#....', '...###...', '..#####..', '..#####..', '..#####..', '.#######.', '#########', '.........', '...###...'],
    about: ['..#####..', '.##...##.', '#.......#', '#..###..#', '....##...', '...##....', '...##....', '.........', '...##....'],
    back: ['....#....', '...##....', '..###....', '.########', '#########', '.########', '..###....', '...##....', '....#....'],
    pin: ['...###...', '...###...', '...###...', '..#####..', '.#######.', '....#....', '....#....', '....#....', '.........'],
    file: ['######...', '#....##..', '#....###.', '#......#.', '#.####.#.', '#......#.', '#.####.#.', '#......#.', '########.'],
    link: ['.........', '.####....', '#....#...', '#..####..', '#.#..#.#.', '.####..#.', '...#....#', '....####.', '.........'],
    lock: ['...###...', '..#...#..', '..#...#..', '.#######.', '.#######.', '.###.###.', '.###.###.', '.#######.', '.........'],
  };
  function icon(name) {
    const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); let d = ''; DRAWN[name].forEach((r, y) => r.replace(/#+/g, (m, x) => { d += `M${x} ${y}h${m.length}v1h-${m.length}z`; }));
    s.setAttribute('viewBox', '0 0 9 9'); s.setAttribute('class', 'fl-i'); s.setAttribute('shape-rendering', 'crispEdges'); p.setAttribute('d', d); s.append(p); return hide(s);
  }

  // the reactions. Drawn here, so they look the same on everything. Each letter is a colour
  const INKS = { k: '#1D1626', p: '#7945D6', l: '#C9AEF5', y: '#E8AB43', c: '#FFFDF5', g: '#2F9B62', t: '#48A6A0', r: '#C0453D' };
  const REACT = {
    heart: ['.........', '.pp...pp.', 'pllp.pppp', 'plppppppp', 'ppppppppp', '.ppppppp.', '..ppppp..', '...ppp...', '....p....'],
    'thumbs-up': ['....kk...', '...kyk...', '...kyk...', '..kyykkk.', 'kkyyyyyyk', 'kkyyyykk.', 'kkyyyyyk.', 'kkyyyykk.', '..kkkkk..'],
    eyes: ['.........', '.kkk.kkk.', 'kccckccck', 'kccckccck', 'kkkckkkck', 'kkkckkkck', 'kccckccck', '.kkk.kkk.', '.........'],
    party: ['r..t...y.', '..p..r...', 'y...k..t.', '...kyk...', '..kypyk.r', '.kpypyk..', '.kyyyk...', 'kypyk..p.', 'kkkk.....'],
    floppy: ['kkkkkkkk.', 'kpcccckpk', 'kpcckckpk', 'kpccccppk', 'kpppppppk', 'kpcccccpk', 'kpckkkcpk', 'kpcccccpk', 'kkkkkkkkk'],
    clap: ['.y..y..y.', '..y.y.y..', '.........', '..kk.kk..', '.kyykyyk.', '.kyykyyk.', '.kyyyyyk.', '..kyyyk..', '...kkk...'],
    tick: ['.........', '........g', '.......gg', '......gg.', 'g....gg..', 'gg..gg...', '.gggg....', '..gg.....', '.........'],
  };
  function emote(name) {
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 9 9'); s.setAttribute('class', 'fl-emote'); s.setAttribute('shape-rendering', 'crispEdges');
    (REACT[name] || []).forEach((r, y) => r.replace(/([a-z])\1*/g, (m, k, x) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', INKS[k]); p.setAttribute('d', `M${x} ${y}h${m.length}v1h-${m.length}z`); s.append(p); })); return hide(s);
  }
  const drawn = t => String(t).split(/(:[a-z-]+:)/).map(x => REACT[x.slice(1, -1)] && x[0] === ':' ? emote(x.slice(1, -1)) : x);   // :heart: in a message or a status

  /* ---------------- who and what ---------------- */
  // one workspace: the data plus anybody extra an episode brings
  function workspace(data, extra) {
    const w = copy(data.workspace), staff = {}; data.staff.forEach(p => { staff[p.id] = p; }); const guests = { ...w.guests, ...(extra && extra.guests) }, now = {};
    const ws = { w, staff, guests, now, chats: w.chats,
      who(id) { return id === 'flackbot' ? { id, name: 'Flackbot', role: 'Automated assistant', bot: true } : staff[id] || (guests[id] ? { id, external: true, role: 'External guest', ...guests[id] } : { id, name: id, role: '' }); },
      first: id => ws.who(id).name.split(' ')[0],
      chat: id => ws.chats.find(c => c.id === id),
      title: c => c.name ? '#' + c.name : c.title || c.with.map(id => ws.who(id).external ? ws.who(id).name + ' (external)' : ws.first(id)).join(' and '),
      about: c => c.about || c.with.map(id => `${ws.who(id).name}, ${ws.who(id).role}`).join(' · '),
      status: id => now[id] || list(w.people[id])[0] || null,
    };
    for (const [id, c] of Object.entries((extra && extra.chats) || {})) { const n = { id, ...copy(c), messages: copy(c.messages || []) }, at = ws.chats.findIndex(x => x.id === id); if (at < 0) ws.chats.push(n); else ws.chats[at] = n; }
    return ws;
  }
  function face(ws, id, n) {
    const p = ws.who(id); if (p.bot) return img(HERE + 'flackbot.svg', n, 'fl-face');
    if (ws.staff[id]) return img(FACES + id + '-small.webp', n, 'fl-face');
    const s = hide(el('span', 'fl-face is-out', p.name.split(' ').map(x => x[0]).join('').slice(0, 2))); s.style.width = s.style.height = n + 'px'; return s;   // guests have no portrait, so they get their initials
  }
  const light = (ws, id) => { const s = ws.status(id), k = s ? s.presence : 'offline', d = el('i', 'fl-light is-' + k); d.title = PRESENCE[k]; return d; };
  const ext = () => el('span', 'fl-ext', 'External');

  /* ---------------- messages ---------------- */
  // @names and #channels stand out. A channel can be opened where there's somewhere to go
  function words(ws, text, go) {
    return text.split(/([@#][a-z][\w-]*)/).map(t => { const id = t.slice(1);
      if (t[0] === '@' && ws.staff[id]) return el('b', 'fl-at', '@' + ws.first(id));
      if (t[0] === '#' && ws.chat(id)) return go ? btn('fl-chan', `Open the channel ${id}`, () => go(id), t) : el('b', 'fl-at', t);
      return drawn(t); }).flat();
  }
  function card(kind, name, small, note) { return el('div', 'fl-card', icon(kind), el('div', '', el('b', '', name), el('small', '', small), note ? el('span', '', note) : '')); }
  function message(ws, m, o) {
    if (m.system) { const r = el('li', 'fl-sys', img(HERE + 'flackbot.svg', 18), el('p', '', ...words(ws, m.system, o.go)), m.at ? el('time', '', m.at) : ''); r.m = m; return r; }
    const p = ws.who(m.from), main = el('div', 'fl-m'), head = el('p', 'fl-by' + (o.more ? ' fl-sr' : ''), el('b', '', p.name), p.external ? ext() : '', p.bot ? el('span', 'fl-tag', 'App') : '', m.at && !o.more ? el('time', '', m.at) : '');
    main.append(head, el('p', 'fl-t', ...words(ws, m.text, o.go)));
    if (m.file) main.append(card('file', m.file.name, [m.file.kind, m.file.size].filter(Boolean).join(', '), m.file.note));
    if (m.link) main.append(card('link', m.link.title, m.link.site, m.link.about));
    const given = Object.entries(m.react || {}); if (given.length) main.append(el('p', 'fl-re', ...given.map(([e, who]) => { const names = list(who).map(ws.first).join(', '), s = el('span', '', emote(e), hide(el('b', '', String(list(who).length))), el('span', 'fl-sr', `${e} from ${names}`)); s.title = names; return s; })));
    if (m.replies && m.replies.length) {
      const ul = el('ul', 'fl-thread', ...m.replies.map(r => message(ws, r, { go: o.go, menu: o.menu }))), n = m.replies.length; ul.hidden = !o.thread;
      const b = btn('fl-replies', '', () => { ul.hidden = !ul.hidden; b.setAttribute('aria-expanded', String(!ul.hidden)); }, hide(el('span', 'fl-mini', ...[...new Set(m.replies.map(r => r.from))].map(id => face(ws, id, 18)))), `${n} ${n === 1 ? 'reply' : 'replies'}`);
      b.setAttribute('aria-expanded', String(!ul.hidden)); main.append(b, ul);
    }
    const row = el('li', 'fl-msg' + (o.more ? ' is-more' : ''), o.more ? el('time', 'fl-when', m.at || '') : face(ws, m.from, 36), main); row.m = m;
    if (o.menu) {
      const b = btn('fl-dots', `Options for ${ws.first(m.from)}’s message${m.at ? ', ' + m.at : ''}`, () => { const was = main.querySelector(':scope > .fl-acts'); b.setAttribute('aria-expanded', String(!was)); if (was) return was.remove(); head.parentNode.append(o.menu(m, p)); }, hide(el('span', '', '•••')));
      b.setAttribute('aria-expanded', 'false'); row.append(b);
    }
    return row;
  }
  function messages(ws, c, o) {
    const ul = el('ul', 'fl-list'), fresh = c.messages.length - (o.unread || 0); let last = null, day = null;
    c.messages.forEach((m, i) => {
      if (m.day && m.day !== day) { day = m.day; last = null; ul.append(el('li', 'fl-day', el('span', '', m.day))); }
      if (o.unread && i === fresh) { last = null; ul.append(el('li', 'fl-new', el('span', '', 'New'))); }
      ul.append(message(ws, m, { ...o, more: !m.system && last === m.from, thread: o.thread === m })); last = m.system ? null : m.from;
    });
    if (c.typing) ul.append(typing(ws, c.typing, true)); return ul;
  }
  const typing = (ws, id, still) => el('li', 'fl-typing', hide(el('span', 'fl-wave', el('i'), el('i'), el('i'))), `${ws.first(id)} is ${still ? 'still ' : ''}typing...`);
  const exercise = c => c.exercise ? el('p', 'fl-drill', el('b', '', c.exercise.title), ' ', c.exercise.about || '') : '';

  function shell(cls, title) { const w = el('section', 'fl ' + cls), bar = el('div', 'fl-bar', img(HERE + 'icon.svg', 20), el('span', '', title)); w.append(bar); w.bar = bar; return w; }

  /* ---------------- the whole app ----------------
     box: what it sits in. o: { start, onClose, onMinimise, onRead(id), person: [[label, fn(person), applies(person)]], pref, onPref(value) } */
  function open(box, data, o) {
    o = o || {}; const ws = workspace(data), w = shell('fl-app', 'Flack 98'), S = sessionStorage, read = new Set((keep(S, 'flack-read') || '').split(',').filter(Boolean)); let on = null, page = null, live = true;
    const turn = (+keep(S, 'flack-turn') || 0) + 1; keep(S, 'flack-turn', String(turn)); for (const id in ws.w.people) ws.now[id] = ws.w.people[id][(turn - 1) % ws.w.people[id].length];
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Flack 98, Doe Corp’s messages'); w.tabIndex = -1;
    const narrow = () => matchMedia('(max-width:700px),(max-height:520px)').matches, unread = c => read.has(c.id) ? 0 : c.unread || 0;
    const nav = el('nav', 'fl-nav'), main = el('div', 'fl-main'), head = el('div', 'fl-head'), body = el('div', 'fl-body'), foot = el('p', 'fl-foot'), told = el('p', 'fl-sr'), said = el('span'); told.setAttribute('role', 'status'); nav.setAttribute('aria-label', 'Conversations'); body.tabIndex = 0; body.setAttribute('role', 'region');
    const find = el('input', 'fl-find'); find.type = 'search'; find.placeholder = 'Search Flack'; find.setAttribute('aria-label', 'Search Flack'); find.autocomplete = 'off'; find.spellcheck = false; find.maxLength = 60;
    const tool = (i, t, p) => { const b = btn('fl-tool', '', () => go(p), icon(i), el('span', '', t)); b.dataset.page = p; return b; };
    const tools = el('div', 'fl-tools', tool('people', 'Staff', 'people'), tool('bell', 'Notifications', 'prefs'), tool('about', 'About', 'about'), el('label', 'fl-look', icon('find'), find)); tools.setAttribute('role', 'toolbar'); tools.setAttribute('aria-label', 'Flack');
    w.bar.append(btn('fl-x', 'Minimise Flack', () => o.onMinimise && o.onMinimise(), hide(el('span', '', '_'))), btn('fl-x', 'Close Flack', () => o.onClose && o.onClose(), hide(el('span', '', '×'))));
    main.append(head, body); foot.append(hide(el('i', 'fl-plug')), said, el('span', 'fl-end', 'Read only')); w.append(tools, nav, main, foot, told); box.append(w);
    const loading = ws.w.loading; said.textContent = loading[(turn - 1) % loading.length]; setTimeout(() => { said.textContent = `Connected to ${ws.w.about.licensed_to}`; }, 2600);

    /* the list down the side */
    const links = {}; const entry = c => {
      const n = el('span', 'fl-n'), pal = c.with && (c.with.find(id => ws.who(id).external) || c.with[0]);
      const b = btn('fl-chat', '', () => go('chat', c.id), c.with ? face(ws, pal, 22) : hide(el('span', 'fl-hash', c.private ? icon('lock') : '#')), el('span', 'fl-cn', c.name || ws.title(c)), n); links[c.id] = { b, n, c }; return el('li', '', b); };
    const group = (t, cs) => cs.length ? [el('h3', '', t), el('ul', '', ...cs.map(entry))] : [];
    nav.append(el('p', 'fl-ws', 'DOE CORP', el('small', '', ws.w.about.tagline)), ...group('Channels', ws.chats.filter(c => c.name && !c.private)), ...group('Private', ws.chats.filter(c => c.private)), ...group('Direct messages', ws.chats.filter(c => c.with)));
    function marks() { for (const { b, n, c } of Object.values(links)) { const u = unread(c), here = page === 'chat' && on === c.id; n.textContent = u || ''; n.hidden = !u; b.classList.toggle('is-new', !!u); if (here) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); b.setAttribute('aria-label', (c.name ? `${c.private ? 'Private channel' : 'Channel'} ${c.name}` : `Messages between ${ws.title(c)}`) + (u ? `, ${u} unread` : '')); }
      tools.querySelectorAll('[data-page]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.page === page))); }

    /* what each page shows */
    const heading = (t, about, kids) => { const h = el('h2', '', t); h.tabIndex = -1; head.replaceChildren(btn('fl-back', 'Back to the list', () => { w.dataset.pane = 'nav'; const l = links[on]; (l ? l.b : nav.querySelector('button')).focus(); }, icon('back')), el('div', 'fl-ht', h, about ? el('p', '', about) : ''), ...(kids || [])); body.setAttribute('aria-label', t); return h; };
    const menu = (m, p) => {
      const c = ws.chat(on), out = el('div', 'fl-note'), tell = t => { out.replaceChildren(...list(t)); told.textContent = out.textContent; }; out.hidden = true; const show = t => { out.hidden = false; tell(t); };
      const acts = el('div', 'fl-acts'), row = el('div', 'fl-row');
      if (!p.bot) row.append(btn('fl-b', '', () => go('person', p.id), 'View profile'));
      row.append(btn('fl-b', '', () => show(details(m, p, c)), 'Message details'), btn('fl-b', '', async () => { try { await navigator.clipboard.writeText(m.text); show('Copied.'); } catch (e) { show('Your browser didn’t allow copying. You can select the text instead.'); } }, 'Copy text'),
        btn('fl-b is-sec', '', () => show(report(c)), 'Report to Security')); acts.append(row, out); return acts; };
    const pair = (k, v) => el('div', '', el('dt', '', k), el('dd', '', v));
    const details = (m, p) => el('dl', 'fl-dl', pair('Name', p.name), pair('Account', p.account || (p.bot ? 'Flackbot, part of Flack' : `Doe Corp staff, ${p.number}`)), pair('From', p.external ? 'Outside Doe Corp' : 'Inside Doe Corp'), p.joined ? pair('Joined', p.joined) : '', pair('Sent', [dayOf(m), m.at].filter(Boolean).join(', ')));
    const dayOf = m => { let d = ''; for (const x of ws.chat(on).messages) { if (x.day) d = x.day; if (x === m || list(x.replies).includes(m)) return d; } return ''; };
    let polite = 0; const report = c => [el('b', '', c.exercise ? 'Reported to Security' : 'Security had a look'), ...(c.exercise ? [el('p', '', c.exercise.reported), el('ul', '', ...c.exercise.clues.map(x => el('li', '', x)))] : [el('p', '', ws.w.report_ordinary[polite++ % ws.w.report_ordinary.length])]), el('small', '', 'This is a simulation. Nothing was sent.')];
    const row = (id, sub) => btn('fl-person', '', () => go('person', id), face(ws, id, 40), el('span', '', el('b', '', ws.who(id).name), el('small', '', ws.who(id).role)), sub === false ? '' : el('span', 'fl-st', light(ws, id), ...(ws.status(id) ? drawn(ws.status(id).text) : [])));
    const PAGES = {
      chat(id, at) {
        const c = ws.chat(id), n = unread(c), pin = c.messages.find(m => m.pinned), people = c.with || c.members; on = id; keep(S, 'flack-chat', id); heading(ws.title(c), ws.about(c), [people ? el('span', 'fl-mini', ...people.map(x => { const f = face(ws, x, 24); f.title = ws.who(x).name; return f; })) : '']);
        const ul = messages(ws, c, { go: i => go('chat', i), menu, unread: n, thread: at }); body.replaceChildren(exercise(c) || '', ul); if (pin) body.prepend(btn('fl-pin', '', () => jump(pin), icon('pin'), el('span', '', el('b', '', 'Pinned: '), pin.text)));
        if (n) { read.add(id); keep(S, 'flack-read', [...read].join(',')); if (o.onRead) o.onRead(id); }
        if (at) jump(at); else { const f = ul.querySelector('.fl-new'); body.scrollTop = f ? f.offsetTop - 60 : c.exercise ? 0 : body.scrollHeight; } },
      people() { heading('Staff', `Registered users: ${data.staff.length}`); body.replaceChildren(el('ul', 'fl-people', ...data.staff.map(p => el('li', '', row(p.id))))); },
      person(id) {
        const p = ws.who(id), s = ws.status(id), mine = ws.chats.filter(c => (c.with || c.members || []).includes(id) || c.messages.some(m => m.from === id)); heading(p.name, p.role);
        const top = el('div', 'fl-prof', face(ws, id, 84), el('dl', 'fl-dl', p.external ? pair('Account', p.account || 'Guest') : pair('Department', p.department), p.external ? pair('From', 'Outside Doe Corp') : pair('File', p.number), s ? pair('Status', el('span', 'fl-st', light(ws, id), `${PRESENCE[s.presence]}: `, ...drawn(s.text))) : ''));
        const acts = p.external ? [] : list(o.person).filter(a => !a[2] || a[2](p)).map(a => btn('fl-b', '', () => a[1](p), a[0]));
        body.replaceChildren(top, acts.length ? el('div', 'fl-row', ...acts) : '', el('h3', 'fl-h3', 'Conversations'), el('ul', 'fl-hits', ...mine.map(c => el('li', '', btn('fl-hit', '', () => go('chat', c.id), el('b', '', ws.title(c)), el('span', '', ws.about(c))))))); body.scrollTop = 0; },
      search(q) {
        const k = q.toLowerCase(), hits = []; ws.chats.forEach(c => c.messages.forEach(m => [m, ...list(m.replies)].forEach(x => { const t = [x.text || x.system, x.file && x.file.name, x.link && x.link.title].filter(Boolean).join(' '); if ((t + ' ' + (x.from ? ws.who(x.from).name : '')).toLowerCase().includes(k)) hits.push([c, m, x]); })));
        heading('Search', `${hits.length || 'No'} ${hits.length === 1 ? 'message' : 'messages'} for “${q}”`); told.textContent = `${hits.length || 'No'} messages found`;
        body.replaceChildren(hits.length ? el('ul', 'fl-hits', ...hits.slice(0, 40).map(([c, m, x]) => el('li', '', btn('fl-hit', '', () => { find.value = ''; go('chat', c.id, m); }, el('b', '', `${ws.title(c)}${x.from ? ', ' + ws.first(x.from) : ''}`), el('span', '', x.text || x.system))))) : el('p', 'fl-none', 'Nothing found. Clive may have it on a floppy disk.')); body.scrollTop = 0; },
      prefs() {
        heading('Notifications', 'Messages that pop up over the office now and then'); const set = el('fieldset', 'fl-prefs', el('legend', '', 'Tell me about:')), note = el('p', 'fl-note', 'Your administrator has some concerns about this option.'); let v = o.pref ? o.pref() : 'nothing'; note.hidden = v !== 'nothing';
        [['all', 'All messages'], ['direct', 'Direct messages only'], ['mention', 'Mentions only'], ['nothing', 'Nothing']].forEach(([k, t]) => { const i = el('input'); i.type = 'radio'; i.name = 'flack-pref'; i.value = k; i.checked = k === v; i.addEventListener('change', () => { v = k; note.hidden = v !== 'nothing'; if (o.onPref) o.onPref(v); told.textContent = t + (note.hidden ? '' : '. ' + note.textContent); }); set.append(el('label', '', i, t)); });
        body.replaceChildren(set, note, el('p', 'fl-small', 'They only appear inside this picture of the office, never on your own computer. They stop once you’ve seen them all.')); },
      about() {
        const a = ws.w.about; heading('About Flack', ''); body.replaceChildren(el('div', 'fl-about', img(HERE + 'icon.svg', 64), el('div', '', el('p', 'fl-logo', a.name), el('p', '', a.product))), el('dl', 'fl-dl', pair('Version', a.version), pair('Licensed to', a.licensed_to), pair('Registered users', String(data.staff.length))), el('p', 'fl-quote', `“${a.strapline}”`), el('p', 'fl-small', a.licence), el('p', 'fl-note', a.truth)); body.scrollTop = 0; },
    };
    function jump(m) { const r = [...body.querySelectorAll('li')].find(x => x.m === m); if (!r) return; body.scrollTop += r.getBoundingClientRect().top - body.getBoundingClientRect().top - 50; r.classList.remove('is-hit'); void r.offsetWidth; r.classList.add('is-hit'); }
    function go(p, a, b) { if (p !== 'search') find.value = ''; page = p; w.dataset.pane = 'main'; PAGES[p](a, b); marks(); if (p !== 'search') { const h = head.querySelector('h2'); if (live) h.focus({ preventScroll: true }); } }
    find.addEventListener('input', () => { const q = find.value.trim(); if (q.length > 1) go('search', q); else if (page === 'search') { const v = find.value; on ? go('chat', on) : go('people'); find.value = v; find.focus(); } });
    w.addEventListener('keydown', e => { e.stopPropagation(); if (e.key !== 'Escape') return; e.preventDefault(); if (find.value) { find.value = ''; find.dispatchEvent(new Event('input')); } else if (o.onClose) o.onClose(); });
    // drag it by the title bar, where there's room to
    w.bar.addEventListener('pointerdown', e => {
      if (e.button || e.target.closest('button') || narrow()) return; const r = w.getBoundingClientRect(), s = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; w.bar.setPointerCapture(e.pointerId);
      const move = q => { w.style.right = 'auto'; w.style.left = Math.max(0, Math.min(s.width - r.width, q.clientX - s.left - dx)) + 'px'; w.style.top = Math.max(0, Math.min(s.height - 60, q.clientY - s.top - dy)) + 'px'; }, end = () => ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => w.bar.removeEventListener(n, i ? end : move)); w.bar.addEventListener('pointermove', move); w.bar.addEventListener('pointerup', end); w.bar.addEventListener('pointercancel', end);
    });
    live = false; const want = [o.start, keep(S, 'flack-chat'), 'general'].find(id => ws.chat(id)); go('chat', want); if (!o.start && narrow()) w.dataset.pane = 'nav'; live = true;
    return { el: w, ws, chat: (id, m) => go('chat', id, m && ws.chat(id).messages.find(x => x.at === m.at && x.text === m.text)), person: id => go('person', id), title: () => page === 'person' ? head.querySelector('h2').textContent : ws.title(ws.chat(on)),
      status(id, s) { ws.now[id] = { ...ws.status(id), ...s }; if (page === 'people' || page === 'person') PAGES[page](id); } };
  }

  /* ---------------- a small notification ---------------- */
  function toast(box, ws, n, o) {
    o = o || {}; const c = n.chat && ws.chat(n.chat), body = [face(ws, n.from, 34), el('span', '', el('b', '', ws.who(n.from).name), el('span', '', n.text))];
    const t = el('div', 'fl fl-toast', el('div', 'fl-bar', img(HERE + 'icon.svg', 16), el('span', '', 'Flack' + (c ? ', ' + ws.title(c) : '')), o.onClose ? btn('fl-x', 'Dismiss', () => o.onClose(), hide(el('span', '', '×'))) : ''), o.onOpen ? btn('fl-tb', `Open ${c ? ws.title(c) : 'the conversation'}: ${ws.who(n.from).name}, ${n.text}`, () => o.onOpen(), ...body) : el('div', 'fl-tb', ...body)); box.append(t); return t;
  }

  /* ---------------- for episodes ----------------
     Works on its own copy, so nothing an episode does changes the ordinary conversations, and reset() puts everything back. Every step is { flack: what, ... } */
  function scene(box, data, extra) {
    let ws, w, c, pop, wait; const heard = l => l.flack === 'message' || l.flack === 'notify';
    const api = {
      reset() { box.textContent = ''; ws = workspace(data, extra); w = c = pop = wait = null; }, isOpen: () => !!w,
      name: id => ws.who(id).name.split(' ')[0] + (ws.who(id).external ? ' (external)' : ''), heard,
      act(l) {
        const add = m => { if (c) c.messages.push(m); }; if (wait) wait = null; if (pop) { pop.remove(); pop = null; }
        switch (l.flack) {
          case 'open': c = ws.chat(l.chat); if (!l.history && !(c.started)) { c.messages = list((extra && extra.chats && extra.chats[l.chat] || {}).messages).map(copy); delete c.typing; } c.started = true; if (!w) { w = shell('fl-scene', 'Flack 98'); box.append(w); } break;
          case 'close': case 'minimise': if (w) w.remove(); w = null; return;
          case 'message': add({ from: l.from, text: l.text, at: l.at, file: l.file, link: l.link, react: l.react }); break;
          case 'reply': { const m = c && c.messages.filter(x => !x.system).pop(); if (m) (m.replies = m.replies || []).push({ from: l.from, text: l.text, at: l.at }); break; }
          case 'typing': wait = l.from; break;
          case 'react': { const m = c && c.messages.filter(x => !x.system).pop(); if (m) (m.react = m.react || {})[l.emoji] = [...list((m.react || {})[l.emoji]), ...list(l.from)]; break; }
          case 'status': ws.now[l.from] = { presence: 'online', ...ws.status(l.from), ...(l.presence && { presence: l.presence }), ...(l.text && { text: l.text }) }; break;
          case 'system': add({ system: l.text }); break;
          case 'join': add({ system: `${ws.who(l.from).name} has joined${ws.who(l.from).external ? ' as an external guest' : ''}.` }); break;
          case 'report': add({ system: l.text || 'This conversation has been reported to Security.' }); break;
          case 'warning': if (c) c.warning = l.text; break;
          case 'notify': pop = toast(box, ws, l); break;
        }
        if (w && c) draw();
      },
    };
    function draw() {
      const list1 = messages(ws, c, { thread: c.messages.filter(x => x.replies).pop() }), body = el('div', 'fl-body', exercise(c), list1), one = c.with && c.with.map(id => ws.status(id) ? el('span', 'fl-st', light(ws, id), `${ws.first(id)}: `, ...drawn(ws.status(id).text)) : '');
      if (wait) list1.append(typing(ws, wait)); w.replaceChildren(w.bar, el('div', 'fl-head', el('div', 'fl-ht', el('p', 'fl-h2', ws.title(c)), el('p', '', ...(c.about ? [c.about] : one || [])))), c.warning ? el('p', 'fl-warn', el('b', '', 'Security: '), c.warning) : '', body); body.scrollTop = body.scrollHeight;
    }
    api.reset(); return api;
  }

  /* ---------------- in a blog post ---------------- */
  let data = null; const load = () => data || (data = fetch(HERE + 'data.json' + (VER ? '?' + VER : '')).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { data = null; throw e; }));
  function quote(box, d) {
    const ws = workspace(d), c = ws.chat(box.dataset.flack); if (!c) return; const w = shell('fl-quote', 'Flack 98'), body = el('div', 'fl-body', exercise(c), messages(ws, c, {}));
    w.append(el('div', 'fl-head', el('div', 'fl-ht', el('p', 'fl-h2', ws.title(c)), el('p', '', ws.about(c)))), body, el('p', 'fl-foot', 'A fictional conversation at Doe Corp')); box.replaceChildren(w);
  }
  const quotes = () => { const all = document.querySelectorAll('[data-flack]'); if (all.length) load().then(d => all.forEach(b => quote(b, d)), () => {}); };   // if it doesn't load, the plain version underneath stays
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', quotes) : quotes();

  window.Flack = { load, open, scene, toast, workspace };
})();

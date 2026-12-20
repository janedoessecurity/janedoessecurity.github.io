/* AUTHur 98, Doe Corp's identity and access management. One program, used in two places:
     Authur.open(box, data, {...})    the whole app, in a window over the Doe Corp building
     Authur.scene(box, data, {...})   what an AwareByte episode shows, one step at a time
   The accounts come from _data/authur.yml and the people from _data/staff.yml, through authur/data.json. The AUTHur guide, kept privately, explains how to change them.
   It's a demonstration. Nothing here talks to the lab, signs anybody in or can change an account. Who can use what is worked out from groups, never typed in. */
(function () {
  'use strict';
  if (window.Authur) return;
  const me = document.currentScript, HERE = me ? me.src.replace(/authur\.js.*$/, '') : '/authur/', VER = me ? me.src.split('?')[1] || '' : '', ROOT = HERE.replace(/authur\/$/, '');

  /* ---------------- small helpers ---------------- */
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.flat().filter(k => k != null && k !== '')); return e; };
  const btn = (cls, label, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; };
  const img = (src, w, h, cls) => { const i = el('img', cls || ''); i.src = src; i.alt = ''; i.width = w; i.height = h || w; i.draggable = false; return i; };
  const keep = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
  const list = v => v == null ? [] : [].concat(v), plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  const brand = t => { const p = String(t).split('AUTHur'); return p.flatMap((x, i) => i ? [el('span', 'au-brand', el('b', '', 'AUTH'), 'ur'), x] : [x]); };   // the name is always AUTHur, and looks it
  const arthur = n => img(HERE + 'icon.svg', n);

  /* ---------------- what the numbers mean. The colour is only ever a second way of saying it ---------------- */
  const STATUS = { active: ['Active', 'ok'], suspended: ['Suspended', 'warn'], disabled: ['Disabled', 'off'], pending: ['Pending activation', 'warn'], unknown: ['Unknown', 'none'] };
  const MFA = { enrolled: ['Enrolled', 'ok'], 'not-enrolled': ['Not enrolled', 'warn'], unknown: ['Unknown', 'none'] };
  const REVIEW = { reviewed: ['Reviewed', 'ok'], required: ['Review required', 'warn'], overdue: ['Overdue', 'bad'], 'not-assessed': ['Not assessed', 'none'] };
  const EVENTS = { 'signed-in': ['Signed in', 'ok'], failed: ['Failed sign-in', 'bad'], status: ['Account status', 'warn'], method: ['Sign-in method', 'info'], access: ['Access', 'info'] };
  const lamp = ([t, k]) => el('span', 'au-lamp is-' + k, el('i'), t);

  /* ---------------- the directory. Everything below is worked out from the data ---------------- */
  function directory(data) {
    const D = data.iam, people = data.staff.map(p => ({ ...p, ...(D.identities[p.id] || {}) })), by = id => people.find(p => p.id === id);
    // every role somebody has, and where it came from
    const grants = p => [...p.groups.flatMap(g => Object.entries((D.groups[g] || { grants: {} }).grants).map(([app, role]) => ({ app, role, from: g }))), ...list(p.direct).map(d => ({ ...d, from: null }))].map(g => ({ ...g, privileged: !!D.applications[g.app].roles[g.role].privileged, about: D.applications[g.app].roles[g.role].about }));
    const apps = p => [...new Set(grants(p).map(g => g.app))], held = (p, app) => grants(p).filter(g => g.app === app), can = (p, a, r) => grants(p).some(g => g.app === a && g.role === r);
    const T = { status: p => STATUS[p.status] || STATUS.unknown, mfa: p => MFA[p.mfa] || MFA.unknown, review: p => REVIEW[(p.review || {}).state] || REVIEW['not-assessed'], privileged: p => grants(p).some(g => g.privileged), outstanding: p => ['required', 'overdue'].includes((p.review || {}).state), dormant: p => p.last_sign_in ? p.last_sign_in.days >= 90 : null };
    return { D, data, people, by, grants, apps, held, can, T, order: Object.keys(D.applications), users: app => people.filter(p => held(p, app).length) };
  }
  const face = (p, n) => img(ROOT + 'doe-corp-hq/staff/' + p.id + (n > 60 ? '' : '-small') + '.webp', n, Math.round(n * 1.185), 'au-face');
  const appIcon = (id, n) => id === 'flack' ? img(ROOT + 'flack/icon.svg', n) : id === 'authur' ? arthur(n) : img(`${HERE}icons/${id}.svg`, n);
  const pair = (k, ...v) => el('div', '', el('dt', '', k), el('dd', '', ...v)), dl = (...x) => el('dl', 'au-dl', ...x), well = (t, ...k) => el('section', 'au-well', t ? el('h3', '', brand(t)) : '', ...k);
  const says = t => el('div', 'au-arthur', arthur(44), el('p', '', `“${t}”`));
  const tag = (L, id) => { const l = L[id]; if (!l) return ''; const s = el('span', 'au-tag ' + l.tag, l.name); s.title = l.about; return s; };

  // the parts of somebody's record. The app and the episodes both use these
  function parts(X, o) {
    const { D, data, T } = X, L = data.lab, term = id => { const p = el('p', 'au-term', D.terms[id]); p.hidden = true; const b = btn('au-what', 'What’s this?', () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); }, '?'); b.setAttribute('aria-expanded', 'false'); return [b, p]; };
    const asked = (title, id) => { const [b, p] = o.still ? ['', ''] : term(id); return [el('h3', '', title, ' ', b), p]; }, where = g => g.from ? `From the group ${g.from}` : `Given directly${g.why ? '. ' + g.why : ''}`;
    const link = r => { const a = el('a', '', r.title); a.href = r.url; a.target = '_top'; return a; };
    const grant = g => el('li', '', el('b', '', g.role), g.privileged ? el('span', 'au-tag is-warn', 'Privileged') : '', g.from ? '' : el('span', 'au-tag is-info', 'Direct'), el('span', 'au-sub', g.about + '. ' + where(g)));
    return { asked, term, link, grant, where,
      overview(p, more) {
        const ph = list(p.notes); let n = Math.floor(Math.random() * ph.length); const note = el('p', '', ph[n] || 'No notes.');
        return [el('section', 'au-well', dl(pair('Username', p.username || 'Unknown'), pair('Employee ID', p.number), pair('Department', p.department), pair('Employment', p.employment || 'Unknown'), pair('Account', lamp(T.status(p))), pair('Account type', p.type || 'Unknown'), pair('Devices', p.devices.join(', ')))),
          el('section', 'au-well', ...asked('Access review', 'review'), el('p', '', lamp(T.review(p))), p.review && p.review.note ? el('p', '', p.review.note) : '', ...list(p.requests).map(r => el('p', 'au-req', el('b', '', `${r.id}: ${r.role}`), el('span', 'au-sub', `“${r.why}” ${r.state}.`)))),
          well('Administrator’s note', note, more !== false && ph.length > 1 ? btn('au-b', '', () => { note.textContent = ph[n = (n + 1) % ph.length]; }, 'Another note') : '')]; },
      authentication(p) {
        const pol = D.policies[p.policy], m = list(p.methods), used = p.last_sign_in && p.last_sign_in.used, has = k => m.includes(k) ? lamp(['Registered', 'ok']) : lamp(['Not registered', 'off']);
        return [el('section', 'au-well', ...asked('Enrolled, required and used', 'enrolment'), dl(pair('Enrolled', lamp(T.mfa(p))), pair('Required', pol ? `${pol.needs} (${pol.name.toLowerCase()})` : 'Unknown'), pair('Used last time', used ? used.map(k => D.methods[k].name).join(', then ') : 'Unknown'), pair('Last sign-in', p.last_sign_in ? p.last_sign_in.when : 'Unknown. ' + (p.unknown_sign_in || ''))), p.grace ? el('p', 'au-note is-warn', p.grace) : ''),
          well('Ways to sign in', o.still ? dl(...[['Registered', true], ['Not registered', false]].map(([t, y]) => pair(t, Object.keys(D.methods).filter(k => m.includes(k) === y).map(k => D.methods[k].name).join(', ') || 'None'))) : dl(...Object.entries(D.methods).map(([k, v]) => pair(v.name, has(k))))), 
          well('In the real lab', el('p', '', 'The account above is made up. These are the controls it stands for, and how far each has really got:'), el('ul', 'au-list', ...p.controls.map(k => L.controls[k]).filter(Boolean).map(c => el('li', '', c.url ? link({ title: c.name, url: c.url }) : el('b', '', c.name), ' ', tag(L.labels, c.label), el('span', 'au-sub', c.about)))))]; },
      applications(p, go) { return [el('section', 'au-well', ...asked(`${plural(X.apps(p).length, 'application')}`, 'inherited'), el('ul', 'au-list', ...X.order.filter(a => X.held(p, a).length).map(a => el('li', 'au-app', appIcon(a, 28), el('div', '', go ? btn('au-link', '', () => go(a), brand(D.applications[a].name)) : el('b', '', brand(D.applications[a].name)), el('ul', 'au-roles', ...X.held(p, a).map(grant)))))))]; },
      groups(p) { const pr = X.grants(p).filter(g => g.privileged), di = list(p.direct); return [well('Groups', el('ul', 'au-list', ...p.groups.map(g => el('li', '', el('b', '', g), el('span', 'au-sub', D.groups[g].about))))), el('section', 'au-well', ...asked('Privileged roles', 'privileged'), pr.length ? el('ul', 'au-list', ...pr.map(g => el('li', '', el('b', '', brand(`${D.applications[g.app].name}: ${g.role}`)), el('span', 'au-sub', `${g.about}. ${where(g)}`)))) : el('p', '', 'None.')), well('Given directly', di.length ? el('ul', 'au-list', ...di.map(g => el('li', '', el('b', '', brand(`${D.applications[g.app].name}: ${g.role}`)), el('span', 'au-sub', g.why)))) : el('p', '', 'Nothing. Everything comes from a group.'))]; },
      events(es) { return el('ul', 'au-list au-events', ...es.map(e => el('li', '', el('time', '', e.when), lamp(EVENTS[e.kind]), el('span', 'au-sub', e.who ? el('b', '', e.who + ': ') : '', e.text)))); },
    };
  }
  function card(X, p) { return el('div', 'au-card', face(p, 92), el('div', '', el('p', 'au-no', p.number), el('p', 'au-name', p.surname ? `${p.name} ${p.surname}` : p.name), el('p', '', p.role), el('p', 'au-lamps', lamp(X.T.status(p)), lamp(['MFA: ' + X.T.mfa(p)[0].toLowerCase(), X.T.mfa(p)[1]]), X.T.privileged(p) ? lamp(['Privileged', 'warn']) : ''))); }

  /* ---------------- the whole app ----------------
     box: what it sits in. o: { who, page, onClose, onMinimise, person: [[label, fn(person)]], openApp: { flack: fn(person), personnel: fn(person) }, quiet } */
  function open(box, data, o) {
    o = o || {}; const X = directory(data), { D, T, people, by } = X, L = data.lab, P = parts(X, {}), w = el('section', 'au au-win'); w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'AUTHur 98, identity and access management'); w.tabIndex = -1;
    const S = { page: 'overview', who: by(keep('authur-who')) ? keep('authur-who') : 'kay', tab: 'overview', app: null, f: {}, vs: 'viktor', log: 'demo' }; let live = false;
    const bar = el('div', 'au-bar', arthur(22), el('span', '', brand('AUTHur 98')), btn('au-x', 'Minimise AUTHur', () => o.onMinimise && o.onMinimise(), '_'), btn('au-x', 'Close AUTHur', () => o.onClose && o.onClose(), '×'));
    const mode = el('div', 'au-mode'), nav = el('nav', 'au-nav'), body = el('div', 'au-body'), foot = el('div', 'au-foot'), told = el('p', 'au-sr'); nav.setAttribute('aria-label', 'AUTHur'); body.tabIndex = 0; body.setAttribute('role', 'region'); told.setAttribute('role', 'status');
    const NAV = [['overview', 'Overview'], ['directory', 'Directory'], ['applications', 'Applications'], ['groups', 'Groups & roles'], ['authentication', 'Authentication'], ['activity', 'Activity'], ['portal', 'Employee portal'], ['compare', 'Compare access'], ['about', 'About']];
    nav.append(...NAV.map(([k, t]) => { const b = btn('au-n', '', () => { S.app = null; if (k === 'directory') S.f = {}; go(k); }, t); b.dataset.page = k; return b; })); w.append(bar, mode, nav, body, foot, told); box.append(w);
    const turn = Math.floor(Math.random() * D.loading.length); foot.append(el('span', '', D.loading[turn])); setTimeout(() => { const k = !o.quiet && Math.random() < .4; foot.replaceChildren(...(k ? [img(ROOT + 'doe-corp-hq/staff/kay-small.webp', 20, 24), el('span', '', el('b', '', 'Kay: '), `“${D.kay[Math.floor(Math.random() * D.kay.length)]}”`), btn('au-b', 'Dismiss Kay', () => status(), 'Thank you, Kay')] : [])); if (!k) status(); }, 2600);
    const status = () => foot.replaceChildren(el('span', '', `${plural(people.length, 'identity', 'identities')} on file. Read only.`));

    const h = (t, ...more) => { const x = el('h2', '', brand(t)); x.tabIndex = -1; return el('div', 'au-h', x, ...more); };
    const pick = (label, opts, v, fn) => { const s = el('select'); opts.forEach(([k, t]) => { const q = el('option', '', t); q.value = k; s.append(q); }); s.value = v; s.addEventListener('change', () => fn(s.value)); return el('label', 'au-pick', el('span', '', label), s); };
    const who = (label, v, fn) => pick(label, people.map(p => [p.id, p.name]), v, fn);
    const tools = p => el('div', 'au-row', ...list(o.person).map(([t, fn]) => btn('au-b', '', () => fn(p), t)), btn('au-b', '', () => { S.who = p.id; go('portal'); }, 'Their applications'), btn('au-b', '', () => { S.who = p.id; if (S.vs === p.id) S.vs = people.find(q => q !== p).id; go('compare'); }, 'Compare'));
    const tabs = (label, names, on, fn) => { const r = el('div', 'au-tabs', ...names.map(([k, t]) => { const b = btn('au-tab', '', () => { fn(k); }, t); b.setAttribute('aria-pressed', String(k === on)); b.dataset.tab = k; return b; })); r.setAttribute('role', 'group'); r.setAttribute('aria-label', label); return r; };
    const unknown = (f) => people.filter(p => f(p) === null).length;

    const PAGES = {
      overview() {
        const c = (t, n, f, extra) => el('li', '', btn('au-count', '', () => { if (f === 'apps') return go('applications'); S.f = f; go('directory'); }, el('b', '', String(n)), el('span', '', t, extra ? el('small', '', extra) : '')));
        const un = unknown(T.dormant);
        return [h('Overview'), el('ul', 'au-counts', c('Identities', people.length, {}), c('Active accounts', people.filter(p => p.status === 'active').length, { status: 'active' }), c('Disabled accounts', people.filter(p => p.status === 'disabled').length, { status: 'disabled' }), c('Without a second factor', people.filter(p => p.mfa === 'not-enrolled').length, { mfa: 'not-enrolled' }, people.some(p => T.mfa(p) === MFA.unknown) ? 'Some unknown' : ''),
          c('Privileged', people.filter(T.privileged).length, { priv: 'yes' }), c('Dormant', people.filter(p => T.dormant(p)).length, { dormant: 'yes' }, un ? `${un} unknown` : ''), c('Reviews outstanding', people.filter(T.outstanding).length, { review: 'outstanding' }), c('Applications', X.order.length, 'apps')),
          el('section', 'au-well', ...P.asked('Who are you, and what can you do?', 'authz'), el('p', '', 'Pick a number to see who it counts. Pick a person to see what they can open, and why.')), el('p', 'au-small', 'Counted from the demonstration accounts. A zero means none are recorded, which isn’t the same as none existing.')]; },
      directory() {
        const f = S.f, set = k => v => { f[k] = v; rows(); }, any = (o, t) => [['', t], ...Object.entries(o).map(([k, v]) => [k, v[0]])], out = el('div'), q = el('input'); q.type = 'search'; q.value = f.q || ''; q.autocomplete = 'off'; q.maxLength = 40; q.addEventListener('input', () => set('q')(q.value));
        const ok = p => (!f.q || `${p.name} ${p.username} ${p.role} ${p.department} ${p.number}`.toLowerCase().includes(f.q.trim().toLowerCase())) && (!f.dept || p.department === f.dept) && (!f.status || (p.status || 'unknown') === f.status) && (!f.mfa || (p.mfa || 'unknown') === f.mfa) && (!f.priv || T.privileged(p) === (f.priv === 'yes')) && (!f.review || (f.review === 'outstanding' ? T.outstanding(p) : ((p.review || {}).state || 'not-assessed') === f.review)) && (!f.dormant || T.dormant(p) === true);
        const cell = (k, ...v) => { const d = el('td', '', ...v); d.dataset.k = k; return d; };
        const rows = () => { const r = people.filter(ok), filtered = Object.values(f).some(Boolean); told.textContent = plural(r.length, 'identity', 'identities') + ' listed'; const t = el('table', 'au-table', el('thead', '', el('tr', '', ...['Identity', 'Department', 'Account', 'MFA', 'Last sign-in and review'].map(x => { const c = el('th', '', x); c.scope = 'col'; return c; }))), el('tbody', '', ...r.map(p => { const id = el('th', '', btn('au-id', `${p.name}, open the record`, () => record(p.id), face(p, 34), el('span', '', el('b', '', p.name), el('small', '', p.username || 'Unknown')))); id.scope = 'row'; return el('tr', '', id, cell('Department', p.department, el('small', '', plural(X.apps(p).length, 'application'))), cell('Account', lamp(T.status(p)), T.privileged(p) ? lamp(['Privileged', 'warn']) : ''), cell('MFA', lamp(T.mfa(p))), cell('Last sign-in', p.last_sign_in ? p.last_sign_in.when : 'Unknown', lamp(T.review(p)))); })));
          out.replaceChildren(el('p', 'au-small', `${r.length} of ${people.length} shown${f.dormant ? ', dormant only' : ''} `, filtered ? btn('au-link', '', () => { S.f = {}; go('directory'); }, 'Clear filters') : ''), r.length ? t : says(D.arthur.none)); };
        rows(); return [h('Directory'), el('div', 'au-filters', el('label', 'au-pick', el('span', '', 'Search'), q), pick('Department', [['', 'Any'], ...[...new Set(people.map(p => p.department))].map(x => [x, x])], f.dept || '', set('dept')), pick('Account', any(STATUS, 'Any'), f.status || '', set('status')), pick('MFA', any(MFA, 'Any'), f.mfa || '', set('mfa')), pick('Privileged', [['', 'Any'], ['yes', 'Yes'], ['no', 'No']], f.priv || '', set('priv')), pick('Review', [['', 'Any'], ['outstanding', 'Outstanding'], ...Object.entries(REVIEW).map(([k, v]) => [k, v[0]])], f.review || '', set('review'))), out]; },
      record() {
        const p = by(S.who), t = S.tab, B = { overview: () => P.overview(p), authentication: () => P.authentication(p), applications: () => P.applications(p, a => { S.app = a; go('applications'); }), groups: () => P.groups(p),
          activity: () => list(p.events).length ? [well('Recent activity', P.events(p.events)), el('p', 'au-small', 'Made-up events for a made-up account.')] : [says(D.arthur.empty)],
          research: () => { const r = data.research.filter(x => list(x.staff).includes(p.id)); return r.length ? [well('Related on this site', research(r))] : [says(D.arthur.empty)]; } };
        return [el('div', 'au-h', btn('au-b', '', () => go('directory'), '← Directory')), card(X, p), tools(p), tabs(`${p.name}’s record`, [['overview', 'Overview'], ['authentication', 'Authentication'], ['applications', 'Applications'], ['groups', 'Groups & roles'], ['activity', 'Activity'], ['research', 'Related']], t, k => { S.tab = k; go('record', `[data-tab=${k}]`); }), ...B[t]()]; },
      applications() {
        if (!S.app) return [h('Applications'), el('ul', 'au-list', ...X.order.map(a => { const A = D.applications[a]; return el('li', 'au-app', appIcon(a, 32), el('div', '', btn('au-link', '', () => { S.app = a; go('applications'); }, brand(A.name)), el('span', 'au-sub', `${A.about} ${X.users(a).length} of ${people.length} people`))); }))];
        const a = S.app, A = D.applications[a], pol = D.policies[A.policy], lab = A.lab && L.apps[A.lab], opens = A.open && o.openApp && o.openApp[A.open];
        return [el('div', 'au-h', btn('au-b', '', () => { S.app = null; go('applications'); }, '← Applications')), el('div', 'au-card', appIcon(a, 64), el('div', '', el('p', 'au-name', brand(A.name)), el('p', '', brand(A.about)), opens ? btn('au-b is-go', '', () => opens(by(S.who)), 'Open it') : '')),
          el('section', 'au-well', dl(pair('Business owner', by(A.owner).name), pair('Information', A.data), pair('Signing in', `${pol.needs}. ${pol.about}`), lab ? pair('In the real lab', `${lab.name}: ${lab.about} `, tag(L.labels, lab.label)) : pair('In the real lab', 'No equivalent. This one is only in the story'))), well('Worth thinking about', el('p', '', A.consider)),
          el('section', 'au-well', ...P.asked('Who has what', 'least'), ...Object.entries(A.roles).map(([r, v]) => { const us = X.users(a).filter(p => X.can(p, a, r)); return el('div', 'au-rolebox', el('p', '', el('b', '', r), v.privileged ? el('span', 'au-tag is-warn', 'Privileged') : '', el('span', 'au-sub', v.about)), us.length ? el('div', 'au-row', ...us.map(p => btn('au-who', `${p.name}, open the record`, () => record(p.id, 'applications'), face(p, 22), p.name.split(' ')[0]))) : el('p', 'au-sub', 'Nobody.')); }))]; },
      groups() {
        return [h('Groups & roles'), el('section', 'au-well', ...P.asked('Groups', 'inherited'), el('ul', 'au-list', ...Object.entries(D.groups).map(([g, v]) => el('li', '', el('b', '', g), el('span', 'au-sub', v.about), el('p', 'au-chips', ...Object.entries(v.grants).map(([a, r]) => el('span', '', brand(D.applications[a].name), ': ', r))), el('div', 'au-row', ...people.filter(p => p.groups.includes(g)).map(p => btn('au-who', `${p.name}, open the record`, () => record(p.id, 'groups'), face(p, 22), p.name.split(' ')[0]))))))),
          el('section', 'au-well', ...P.asked('Privileged roles', 'privileged'), el('ul', 'au-list', ...X.order.flatMap(a => Object.entries(D.applications[a].roles).filter(([, v]) => v.privileged).map(([r, v]) => el('li', '', el('b', '', brand(`${D.applications[a].name}: ${r}`)), el('span', 'au-sub', `${v.about}. Held by ${X.users(a).filter(p => X.can(p, a, r)).map(p => p.name.split(' ')[0]).join(', ') || 'nobody'}`))))), says(D.arthur.roles)),
          el('section', 'au-well', ...P.asked('Separation of duties', 'separation'), el('ul', 'au-list', ...D.separation.map(s => { const both = people.filter(p => s.roles.every(([a, r]) => X.can(p, a, r))); return el('li', '', el('b', '', s.name), ' ', lamp(both.length ? [`${both.map(p => p.name).join(', ')} can do both`, 'bad'] : ['Nobody can do both', 'ok']), el('span', 'au-sub', s.about)); })))]; },
      authentication() {
        return [h('Authentication'), el('section', 'au-well', ...P.asked('Sign-in rules', 'mfa'), el('ul', 'au-list', ...Object.entries(D.policies).map(([k, v]) => el('li', '', el('b', '', v.name), ' ', lamp(v.enforced ? ['Enforced', 'ok'] : ['Not enforced', 'warn']), el('span', 'au-sub', `${v.needs}. ${v.about}`), el('span', 'au-sub', `Applies to ${plural(X.order.filter(a => D.applications[a].policy === k).length, 'application')}`))))),
          el('section', 'au-well', ...P.asked('Ways to sign in', 'enrolment'), el('ul', 'au-list', ...Object.entries(D.methods).map(([k, v]) => el('li', '', el('b', '', v.name), ' ', v.phishable ? el('span', 'au-tag is-plan', 'Can be phished') : el('span', 'au-tag is-ok', 'Resists phishing'), el('span', 'au-sub', v.about), el('span', 'au-sub', `Registered by ${plural(people.filter(p => list(p.methods).includes(k)).length, 'person', 'people')}`))))),
          well('In the real lab', el('p', '', 'The lab signs people in with Keycloak. This is what has been tested there so far:'), el('ul', 'au-list', ...L.sign_in.map(s => el('li', '', el('b', '', s.name), ' ', tag(L.labels, s.label), el('span', 'au-sub', s.about))))), research(data.research.filter(r => r.kind !== 'AwareByte episode' && r.label === 'tested'))]; },
      activity() {
        const t = tabs('Which events', [['demo', 'Demonstration'], ['lab', 'Lab snapshot']], S.log, k => { S.log = k; go('activity', `[data-tab=${k}]`); });
        if (S.log === 'demo') return [h('Activity'), t, well('Doe Corp, this week', P.events(people.flatMap(p => list(p.events).map(e => ({ ...e, who: p.name.split(' ')[0] }))).sort((a, b) => key(b.when) - key(a.when)))), el('p', 'au-small', 'Made-up events for made-up accounts.')];
        return [h('Activity'), t, ...D.snapshots.flatMap(s => [well(s.title, el('p', '', s.about), el('p', 'au-sub', `From ${s.evidence}. Addresses, clock times and IDs were removed, and the usernames are as they were then.`), el('p', '', P.link({ title: `${s.evidence} in the Evidence Locker`, url: '/evidence/#' + s.evidence }))), ...s.runs.map(r => well(r.name === 'spray' ? 'One password each, across six accounts' : 'Five wrong passwords, one account', el('table', 'au-table is-log', el('thead', '', el('tr', '', ...['Seconds', 'Account', 'What happened'].map(x => el('th', '', x)))), el('tbody', '', ...r.events.map(([a, u, e]) => el('tr', '', el('td', '', String(a)), el('td', '', u), el('td', '', s.words[e]))))))), well('What I learned from it', el('ul', 'au-list', ...s.posts.map(p => el('li', '', P.link(p)))))])]; },
      portal() {
        const p = by(S.who); return [h('Employee portal', who('Signed in as', S.who, v => { S.who = v; go('portal', 'select'); })), says(D.arthur.portal), el('div', 'au-grid', ...X.order.filter(a => X.held(p, a).length).map(a => btn('au-tile', '', () => { S.app = a; go('access'); }, appIcon(a, 48), el('span', '', brand(D.applications[a].name))))), el('p', 'au-small', `${X.apps(p).length} of ${X.order.length} applications. Try somebody else, and see what changes.`)]; },
      access() {   // one person's access to one application, from their portal
        const p = by(S.who), a = S.app, A = D.applications[a], opens = A.open && o.openApp && o.openApp[A.open];
        return [el('div', 'au-h', btn('au-b', '', () => go('portal'), '← Their applications')), el('div', 'au-card', appIcon(a, 64), el('div', '', el('p', 'au-name', brand(A.name)), el('p', '', brand(A.about)), opens ? btn('au-b is-go', '', () => opens(p), 'Open it') : '')), el('section', 'au-well', ...P.asked(`What ${p.name.split(' ')[0]} can do here`, 'inherited'), el('ul', 'au-list', ...X.held(p, a).map(P.grant))), el('section', 'au-well', dl(pair('Business owner', by(A.owner).name), pair('Information', A.data), pair('Signing in', D.policies[A.policy].needs))), well('Worth thinking about', el('p', '', A.consider)), btn('au-b', '', () => go('applications'), 'Everyone’s access to this')]; },
      compare() {
        const a = by(S.who), b = by(S.vs), cell = (p, id, n) => { const g = X.held(p, id), d = el('td', '', ...(g.length ? [g.map(x => x.role).join(', '), g.some(x => x.privileged) ? el('span', 'au-tag is-warn', 'Privileged') : '', g.some(x => !x.from) ? el('span', 'au-tag is-info', 'Direct') : ''] : [el('span', 'au-dim', 'Not assigned')])); d.dataset.k = p.name; return d; };
        const same = id => X.held(a, id).map(g => g.role).sort().join() === X.held(b, id).map(g => g.role).sort().join(), rows = X.order.filter(id => X.held(a, id).length || X.held(b, id).length), shared = rows.filter(id => X.held(a, id).length && X.held(b, id).length);
        return [h('Compare access'), el('div', 'au-filters is-two', who('First', S.who, v => { if (v === S.vs) S.vs = S.who; S.who = v; go('compare', 'select'); }), who('Second', S.vs, v => { if (v === S.who) S.who = S.vs; S.vs = v; go('compare', '.au-pick:nth-child(2) select'); })), el('p', '', `${plural(shared.length, 'application')} in common, ${shared.filter(id => !same(id)).length} of them with different permissions. ${rows.length - shared.length} held by only one of them.`),
          el('table', 'au-table', el('thead', '', el('tr', '', ...['Application', a.name, b.name, ''].map(x => { const c = el('th', '', x || el('span', 'au-sr', 'Same or different')); c.scope = 'col'; return c; }))), el('tbody', '', ...rows.map(id => { const t = el('th', '', brand(D.applications[id].name)); t.scope = 'row'; return el('tr', '', t, cell(a, id), cell(b, id), el('td', 'au-dim', same(id) ? 'Same' : 'Different')); }), el('tr', '', Object.assign(el('th', '', 'Access review'), { scope: 'row' }), ...[a, b].map(p => { const d = el('td', '', lamp(T.review(p))); d.dataset.k = p.name; return d; }), el('td')))), says(D.arthur.compare)]; },
      about() { const A = D.about; return [el('div', 'au-card', arthur(96), el('div', '', el('p', 'au-logo', brand(A.name)), el('p', '', A.product), el('p', 'au-quote', `“${A.tagline}”`))), el('section', 'au-well', dl(pair('Version', A.version), pair('Licensed to', A.licensed_to), pair('Identities', String(people.length))), el('p', '', `“${A.strapline}”`)), says(D.arthur.about), el('p', 'au-note', brand(A.truth)), el('p', 'au-small', A.copyright)]; },
    };
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], key = w => { const [d, t] = w.split(', '), [a, b] = t.split(':'); return DAYS.indexOf(d) * 1440 + +a * 60 + +b; };
    const research = r => r.length ? el('ul', 'au-list', ...r.map(x => el('li', '', P.link(x), ' ', tag(L.labels, x.label), el('span', 'au-sub', x.kind + (x.about ? '. ' + x.about : ''))))) : '';
    function record(id, tab) { S.who = id; if (tab) S.tab = tab; go('record'); }
    function go(p, focus) {
      S.page = p; keep('authur-who', S.who); body.replaceChildren(...PAGES[p]().filter(x => x !== '')); body.scrollTop = 0; const at = { record: 'directory', access: 'portal' }[p] || p;
      nav.querySelectorAll('button').forEach(b => { if (b.dataset.page === at) { b.setAttribute('aria-current', 'page'); if (b.offsetLeft < nav.scrollLeft || b.offsetLeft + b.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = b.offsetLeft - 60; } else b.removeAttribute('aria-current'); });
      const lab = p === 'activity' && S.log === 'lab'; mode.className = 'au-mode' + (lab ? ' is-lab' : ''); mode.replaceChildren(el('b', '', lab ? 'Sanitised lab snapshot' : 'Demonstration mode'), el('span', '', lab ? D.snapshots[0].date : 'Fictional accounts')); const t = body.querySelector('h2,.au-name,.au-logo'); body.setAttribute('aria-label', t ? t.textContent : 'AUTHur');
      if (live) { const f = focus ? body.querySelector(focus) : t; if (f) { if (!focus) f.tabIndex = -1; f.focus({ preventScroll: true }); } }
    }
    w.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape' && o.onClose && e.target.tagName !== 'SELECT') { e.preventDefault(); o.onClose(); } });
    bar.addEventListener('pointerdown', e => {   // drag it by the title bar, where there's room to
      if (e.button || e.target.closest('button') || matchMedia('(max-width:700px),(max-height:520px)').matches) return; const r = w.getBoundingClientRect(), s = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; bar.setPointerCapture(e.pointerId);
      const move = q => { w.style.right = 'auto'; w.style.left = Math.max(0, Math.min(s.width - r.width, q.clientX - s.left - dx)) + 'px'; w.style.top = Math.max(0, Math.min(s.height - 60, q.clientY - s.top - dy)) + 'px'; }, end = () => ['pointermove', 'pointerup', 'pointercancel'].forEach((n, i) => bar.removeEventListener(n, i ? end : move)); bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
    });
    if (by(o.who)) { S.who = o.who; S.page = 'record'; } go(o.page || S.page); live = true;
    return { el: w, title: () => ['record', 'portal', 'access'].includes(S.page) ? by(S.who).name.split(' ')[0] : (NAV.find(n => n[0] === S.page) || ['', ''])[1], show(id, page) { if (by(id)) S.who = id; S.tab = 'overview'; go(page || 'record'); } };
  }

  /* ---------------- for episodes ----------------
     Works on its own copy, so an episode can change an account without changing the directory. Every step is { authur: what, ... } */
  function scene(box, data, extra) {
    let X, w, P; const api = {
      reset() { box.textContent = ''; w = null; const d = JSON.parse(JSON.stringify(data)); for (const [id, v] of Object.entries((extra && extra.accounts) || {})) Object.assign(d.iam.identities[id], v); X = directory(d); P = parts(X, { still: true }); }, isOpen: () => !!w,
      act(l) {
        if (l.authur === 'close') { if (w) w.remove(); w = null; return; }
        if (!w) { w = el('section', 'au au-scene'); box.append(w); } const p = X.by(l.who) || X.people[0], A = { overview: () => P.overview(p, false).slice(0, 2), authentication: () => P.authentication(p).slice(0, 2), applications: () => P.applications(p), groups: () => P.groups(p) };
        const page = { open: () => [card(X, p), ...(A[l.page] || A.overview)()], portal: () => [card(X, p), el('div', 'au-grid', ...X.order.filter(a => X.held(p, a).length).map(a => el('div', 'au-tile', appIcon(a, 40), el('span', '', brand(X.D.applications[a].name)))))],
          signin: () => [card(X, p), well('New sign-in', el('p', '', l.text))], review: () => [card(X, p), well('Access review', el('p', '', lamp(REVIEW.required)), el('p', '', l.text))], request: () => [card(X, p), well('Access request', dl(pair('Asked for', l.role), pair('Reason', `“${l.text}”`), pair('Decision', 'Waiting')))] }[l.authur];
        w.replaceChildren(el('div', 'au-bar', arthur(22), el('span', '', brand('AUTHur 98'))), el('div', 'au-body', ...page().filter(x => x !== ''))); w.style.zoom = 1; const b = w.lastChild, k = (w.clientHeight - 60) / (w.clientHeight - 60 + b.scrollHeight - b.clientHeight); if (k < 1) w.style.zoom = Math.max(.7, k);   // a long record shrinks a little, so its last line isn't lost
      },
    };
    api.reset(); return api;
  }

  let got = null; const load = () => got || (got = fetch(HERE + 'data.json' + (VER ? '?' + VER : '')).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { got = null; throw e; }));
  window.Authur = { load, open, scene, directory };
})();

// The drop-down terminal. Loaded the first time someone opens it (see
// _includes/terminal.html), with the post list from /terminal.json.
//
// It's a pretend shell: commands are looked up in the table below and nothing
// is ever evaluated or sent anywhere. Everything printed goes in as text, never
// as HTML, so typing <script> at it just prints <script>.
(function () {
  'use strict';

  var base = document.currentScript.getAttribute('data-base') || '/';
  var version = document.currentScript.getAttribute('data-version') || '';
  var HOME = '~';
  var DIRS = ['posts', 'volumes'];
  var PAGES = { lab: 'lab/', posts: 'posts/', awarebyte: 'awarebyte/', library: 'library/', cases: 'case-files/', evidence: 'evidence/', archive: 'archive/', tags: 'tags/', about: 'about/', verify: 'verify/', home: '' };

  var data = null, cwd = HOME, opener = null;
  var history = [], at = 0, draft = '';
  try { history = JSON.parse(sessionStorage.getItem('term-history')) || []; } catch (e) {}
  if (!Array.isArray(history)) history = [];
  at = history.length;

  // ——— Build the panel ———

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var panel = el('section', 'term');
  panel.id = 'term';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Terminal');
  var bar = el('div', 'term-bar');
  bar.appendChild(el('span', 'term-title', 'guest@doecorp'));
  bar.appendChild(el('span', 'term-hint', 'esc to close'));
  var shut = el('button', 'term-close', '×');
  shut.type = 'button';
  shut.setAttribute('aria-label', 'Close terminal');
  bar.appendChild(shut);
  var screen = el('div', 'term-screen');
  var out = el('div', 'term-out');
  out.setAttribute('role', 'log');
  out.setAttribute('aria-live', 'polite');
  var form = el('form', 'term-line');
  var ps1 = el('span', 'term-ps1');
  ps1.setAttribute('aria-hidden', 'true');
  var input = el('input', 'term-input');
  input.type = 'text';
  input.maxLength = 200;
  input.setAttribute('aria-label', 'Terminal command. Type help for a list.');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('autocapitalize', 'none');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('enterkeyhint', 'go');
  input.spellcheck = false;
  form.appendChild(ps1);
  form.appendChild(input);
  screen.appendChild(out);
  screen.appendChild(form);
  panel.appendChild(bar);
  panel.appendChild(screen);
  document.body.appendChild(panel);

  function prompt(node) {
    node.textContent = '';
    node.appendChild(el('span', 'prompt-user', 'guest@doecorp'));
    node.appendChild(document.createTextNode(':' + cwd + '$ '));
  }

  // ——— Printing ———

  // print('text', link('label', url), ...) puts the parts on one line
  function print() {
    var row = el('div', 'term-row');
    [].forEach.call(arguments, function (part) {
      row.appendChild(typeof part === 'string' ? document.createTextNode(part) : part);
    });
    if (!row.textContent) row.textContent = '\u00a0';
    out.appendChild(row);
    while (out.childNodes.length > 400) out.removeChild(out.firstChild);
    screen.scrollTop = screen.scrollHeight;
    return row;
  }
  function ok(t) { return el('span', 'term-ok', t); }
  function dim(t) { return el('span', 'term-dim', t); }
  function err(t) { print(el('span', 'term-err', t)); }
  function link(label, url) {
    var a = el('a', '', label);
    a.href = url;
    return a;
  }
  // A command you can also click or tap
  function run(label, cmd) {
    var b = el('button', 'term-run', label);
    b.type = 'button';
    b.addEventListener('click', function () { exec(cmd || label); input.focus(); });
    return b;
  }
  function pad(s, n) { while (s.length < n) s += ' '; return s; }

  // ——— The pretend file system ———

  function volDir(v) { return v.num + '-' + v.name.toLowerCase().replace(/\s+/g, '-'); }

  // Turns what was typed into a path like ['posts', 'some-post'], or null above home
  function resolve(arg) {
    var parts = cwd === HOME ? [] : cwd.slice(2).split('/');
    arg = (arg || '').replace(/^\.\//, '');
    if (/^(~|\/home\/guest)(\/|$)/.test(arg)) { parts = []; arg = arg.replace(/^(~|\/home\/guest)\/?/, ''); }
    else if (arg.charAt(0) === '/') return null;
    var bad = false;
    arg.split('/').forEach(function (p) {
      if (!p || p === '.') return;
      if (p === '..') { if (parts.length) parts.pop(); else bad = true; return; }
      parts.push(p);
    });
    return bad ? null : parts;
  }

  function findPost(name) {
    name = (name || '').toLowerCase().replace(/\.md$/, '').replace(/^\/|\/$/g, '');
    if (!name) return null;
    var exact = data.posts.filter(function (p) { return p.slug === name; });
    if (exact.length) return exact[0];
    var some = data.posts.filter(function (p) { return p.slug.indexOf(name) === 0; });
    return some.length === 1 ? some[0] : null;
  }
  function findVolume(name) {
    name = (name || '').toLowerCase().replace(/^vol\.?/, '');
    return data.volumes.filter(function (v) {
      return volDir(v) === name || v.num === name || v.name.toLowerCase() === name;
    })[0] || null;
  }

  var FILES = {
    'about.txt': function () {
      print('jane, ' + data.role.toLowerCase());
      print(data.about);
      print(link('more about me →', base + 'about/'));
    },
    'focus.txt': function () { print(data.focus); },
    'contact.txt': function () {
      print('email   ', link(data.email, 'mailto:' + data.email));
      print('github  ', link(data.github, 'https://github.com/' + data.github));
    },
    '.motd': function () {
      print('Authorised visitors only. Luckily, that\'s everyone.');
      print('No analytics, no cookies, and nothing you type here leaves your browser.');
    }
  };

  function showPost(p) {
    print(ok('# ' + p.title));
    if (p.subtitle) print(dim(p.subtitle));
    print('');
    print(p.description || '');
    if (p.result) print(dim('result: '), p.result);
    print(link('read the post →', p.url));
  }
  function listPosts(posts) {
    posts.forEach(function (p) { print(dim(p.date + '  '), link(p.slug, p.url)); });
  }
  function go(url) { print(dim('opening ' + url)); window.location.href = url; close(); }

  // ——— Commands ———

  var HELP = [
    ['ls', 'list files (try ls posts)'],
    ['cat', 'read a file, or a post\'s summary'],
    ['cd', 'change folder'],
    ['open', 'go to a post or page, e.g. open lab'],
    ['grep', 'search the posts, e.g. grep mfa'],
    ['status', 'how the Doe Corp build is going'],
    ['whoami', 'who you are in here'],
    ['theme', 'light, dark or system'],
    ['history', 'what you\'ve typed'],
    ['doecorp --history', 'how it\'s going, since the start'],
    ['clear', 'clear the screen'],
    ['exit', 'close the terminal']
  ];

  var CMDS = {
    help: function () {
      HELP.forEach(function (h) {
        var needsArg = h[0] === 'cat' || h[0] === 'open' || h[0] === 'grep';
        print(needsArg ? ok(h[0]) : run(h[0]), pad('', Math.max(1, 10 - h[0].length)), dim(h[1]));
      });
      print('');
      print(dim('Tab completes, ↑ and ↓ go through your history. Not everything is listed.'));
    },
    ls: function (args) {
      var all = args.some(function (a) { return /^-\w*a/.test(a); });
      var target = args.filter(function (a) { return a.charAt(0) !== '-'; })[0];
      var path = resolve(target);
      if (!path) return err('ls: cannot open \'' + target + '\': Permission denied');
      if (!path.length) {
        DIRS.forEach(function (d) { print(run(d + '/', 'ls ~/' + d)); });
        Object.keys(FILES).forEach(function (f) {
          if (all || f.charAt(0) !== '.') print(run(f, 'cat ~/' + f));
        });
        return;
      }
      if (path[0] === 'posts' && path.length === 1) return listPosts(data.posts);
      if (path[0] === 'posts' && path.length === 2 && findPost(path[1])) return listPosts([findPost(path[1])]);
      if (path[0] === 'volumes' && path.length === 1) {
        return data.volumes.forEach(function (v) {
          print(run(volDir(v) + '/', 'ls ~/volumes/' + volDir(v)), '  ', dim(v.sub));
        });
      }
      var vol = path[0] === 'volumes' && path.length === 2 && findVolume(path[1]);
      if (vol) return listPosts(data.posts.filter(function (p) { return p.volume === vol.num; }));
      if (path.length === 1 && own(FILES, path[0])) return print(path[0]);
      err('ls: cannot access \'' + target + '\': No such file or directory');
    },
    cd: function (args) {
      var path = resolve(args[0] || '~');
      if (!path) return err('cd: ' + args[0] + ': Permission denied');
      if (!path.length) cwd = HOME;
      else if (path.length === 1 && DIRS.indexOf(path[0]) > -1) cwd = '~/' + path[0];
      else if (path.length === 2 && path[0] === 'volumes' && findVolume(path[1])) cwd = '~/volumes/' + volDir(findVolume(path[1]));
      else if (path.length === 1 && own(FILES, path[0])) err('cd: ' + args[0] + ': Not a directory');
      else err('cd: ' + args[0] + ': No such file or directory');
    },
    cat: function (args) {
      if (!args.length) return err('cat: which file? Try: cat about.txt');
      args.slice(0, 5).forEach(function (a) {
        if (a === '/etc/motd') return FILES['.motd']();
        if (a === '/etc/passwd') {
          print('root:x:0:0:not you:/root:/usr/sbin/nologin');
          print('jane:x:1000:1000:Jane:/home/jane:/bin/bash');
          print('guest:x:1066:1066:You:/home/guest:/bin/pretend');
          return print(dim('# the passwords are in /etc/shadow, and you can\'t read that one'));
        }
        var path = resolve(a);
        if (!path) return err('cat: ' + a + ': Permission denied');
        if (path.length === 1 && own(FILES, path[0])) return FILES[path[0]]();
        if (!path.length || (path.length === 1 && DIRS.indexOf(path[0]) > -1)) return err('cat: ' + a + ': Is a directory');
        if (path[0] === 'volumes' && path.length === 2 && findVolume(path[1])) return err('cat: ' + a + ': Is a directory');
        var post = (path[0] === 'posts' && path.length === 2) || path[0] === 'volumes' ? findPost(path[path.length - 1])
          : path.length === 1 ? findPost(path[0]) : null;
        if (post) return showPost(post);
        err('cat: ' + a + ': No such file or directory');
      });
    },
    open: function (args) {
      var name = (args[0] || '').toLowerCase().replace(/^[.~]?\/+|\/+$/g, '');
      if (!name) return err('open: what? Try: open lab');
      if (own(PAGES, name)) return go(base + PAGES[name]);
      var last = name.split('/').pop();
      var post = findPost(last);
      if (post) return go(post.url);
      var vol = findVolume(last);
      if (vol) return go(base + 'tags/#' + vol.tag);
      err('open: ' + args[0] + ': not found. Try ls posts, or: ' + Object.keys(PAGES).join(', '));
    },
    grep: function (args) {
      var q = args.filter(function (a) { return !/^-\w+$/.test(a); }).join(' ').toLowerCase();
      if (!q) return err('usage: grep <word>');
      var hits = data.posts.filter(function (p) {
        return [p.title, p.subtitle, p.description, p.result, (p.tags || []).join(' ')].join(' ').toLowerCase().indexOf(q) > -1;
      });
      if (!hits.length) print(dim('no matches in titles, summaries or tags'));
      listPosts(hits);
    },
    status: function () {
      // Read from the lab page itself, so there's only one status to keep up to date
      print(dim('checking the lab page…'));
      return fetch(base + 'lab/').then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var rows = doc.querySelectorAll('.lab-status li');
        if (!rows.length) throw new Error('no status');
        [].forEach.call(rows, function (li) {
          var get = function (c) { var n = li.querySelector(c); return n ? n.textContent.trim() : ''; };
          var state = pad(get('.lab-state'), 13);
          print(pad(get('.lab-step'), 10), li.querySelector('.lab-state-done') ? ok(state) : state, dim(get('.lab-detail'))).classList.add('term-cols');
        });
        var upd = doc.getElementById('labUpdated');
        if (upd) print(dim(upd.textContent.trim()));
        print(link('see the lab →', base + 'lab/'));
      }).catch(function () { err('status: couldn\'t reach the lab page'); });
    },
    whoami: function () {
      print('guest');
      print(dim('# connecting from VLAN 66 (the Attack Lab), which plays the internet'));
    },
    theme: function (args) {
      var t = args[0];
      if (['light', 'dark', 'system'].indexOf(t) < 0) return print('usage: theme ', run('light', 'theme light'), ' | ', run('dark', 'theme dark'), ' | ', run('system', 'theme system'));
      // Press the header button, so it stays in step
      var b = document.querySelector('[data-theme-set="' + t + '"]');
      if (b) b.click();
      print('theme: ' + t);
    },
    history: function () {
      history.forEach(function (h, i) { print(dim(pad(String(i + 1), 4)), h); });
    },
    doecorp: function (args) {
      if (args[0] !== '--history') return CMDS.status(args);
      var r = data.record;   // counted from what's published when the site is built, so nothing here is typed in by hand
      [['Started', r.started], ['Experiments', r.experiments + ' tested and written up'], ['Articles', r.articles], ['AwareByte', r.episodes + ' episodes']].forEach(function (l) { print(dim(pad(l[0], 13)), String(l[1])); });
      r.archive.forEach(function (y, i) { print(dim(pad(i ? '' : 'Archive', 13)), y); });
      print(link('open the archive →', base + 'archive/'));
      print('');
      print('Still learning. Still curious.');
    },
    clear: function () { out.textContent = ''; },
    exit: function () { close(); },

    // Not listed in help
    pwd: function () { print(cwd.replace('~', '/home/guest')); },
    echo: function (args) { print(args.join(' ')); },
    date: function () { print(new Date().toString()); },
    id: function () { print('uid=1066(guest) gid=1066(outside) groups=1066(outside)'); },
    uname: function () { print('DoeCorp 1.0 (a web page pretending to be a shell)'); },
    sudo: function () { err('guest is not in the sudoers file. This incident will be reported.'); print(dim('# it won\'t: this site logs nothing')); },
    rm: function () { err('rm: the volumes are write-protected'); print(link('check for yourself →', base + 'verify/')); },
    ssh: function () { err('ssh: connect to host doecorp port 22: Connection timed out'); print(dim('# default-deny. Admin ports only answer to VLAN 1')); },
    nmap: function () { print('Scan from the lab page instead: type nmap anywhere on it.'); print(link('go to the lab →', base + 'lab/')); },
    'az-5': function () { print('That button is on the lab page. It\'s only a drill.'); print(link('find the button →', base + 'lab/#infrastructure')); },
    vim: function () { print('Opened and closed vim for you. You\'re welcome.'); }
  };
  var ALIAS = { '?': 'help', man: 'help', ll: 'ls', dir: 'ls', less: 'cat', more: 'cat', search: 'grep', about: 'cat about.txt', contact: 'cat contact.txt', motd: 'cat .motd', posts: 'ls ~/posts', volumes: 'ls ~/volumes', lab: 'open lab', library: 'open library', quit: 'exit', logout: 'exit', su: 'sudo', nano: 'vim', vi: 'vim', emacs: 'vim', az5: 'az-5', scram: 'az-5' };

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function exec(text) {
    text = text.trim();
    var echo = el('div', 'term-row term-cmd'), p = el('span');
    prompt(p);
    echo.appendChild(p);
    echo.appendChild(document.createTextNode(text));
    out.appendChild(echo);
    if (text) {
      if (history[history.length - 1] !== text) history.push(text);
      history = history.slice(-50);
      try { sessionStorage.setItem('term-history', JSON.stringify(history)); } catch (e) {}
      var words = text.split(/\s+/), name = words[0].toLowerCase(), args = words.slice(1);
      if (own(ALIAS, name)) {
        var full = ALIAS[name].split(' ');
        name = full[0];
        args = full.slice(1).concat(name === 'status' ? [] : args);
      }
      if (own(CMDS, name)) CMDS[name](args);
      else { err(words[0] + ': command not found'); print(dim('try '), run('help')); }
    }
    at = history.length;
    draft = '';
    prompt(ps1);
    screen.scrollTop = screen.scrollHeight;
  }

  // ——— Tab completion ———

  function options(words) {
    if (words.length === 1) return Object.keys(CMDS).filter(function (c) { return HELP.some(function (h) { return h[0] === c; }); });
    var cmd = words[0].toLowerCase(), typed = words[words.length - 1];
    if (cmd === 'theme') return ['light', 'dark', 'system'];
    var slugs = data.posts.map(function (p) { return p.slug; });
    if (cmd === 'open') return Object.keys(PAGES).concat(slugs);
    if (['cat', 'less', 'more', 'ls', 'cd'].indexOf(cmd) < 0) return [];
    var cut = typed.lastIndexOf('/') + 1, dir = typed.slice(0, cut), path = resolve(dir), names = [];
    if (!path) return [];
    if (!path.length) names = DIRS.map(function (d) { return d + '/'; }).concat(cmd === 'cd' ? [] : Object.keys(FILES));
    else if (path[0] === 'posts' && cmd !== 'cd') names = slugs;
    else if (path[0] === 'volumes' && path.length === 1) names = data.volumes.map(function (v) { return volDir(v) + '/'; });
    else if (path[0] === 'volumes') {
      var vol = findVolume(path[1]);
      if (vol && cmd !== 'cd') names = data.posts.filter(function (p) { return p.volume === vol.num; }).map(function (p) { return p.slug; });
    }
    return names.map(function (n) { return dir + n; });
  }

  // Returns false when there's nothing to complete, so Tab moves focus as normal
  function complete() {
    var words = input.value.replace(/^\s+/, '').split(/\s+/), last = words[words.length - 1];
    if (!input.value.trim()) return false;
    var hits = options(words).filter(function (o) {
      return o.indexOf(last) === 0 && (last || o.charAt(0) !== '.');
    });
    if (!hits.length) return false;
    var common = hits.reduce(function (a, b) {
      var i = 0;
      while (i < a.length && a.charAt(i) === b.charAt(i)) i++;
      return a.slice(0, i);
    });
    if (hits.length > 1 && common === last) { print(dim(hits.join('   '))); return true; }
    words[words.length - 1] = common;
    var next = words.join(' ') + (hits.length === 1 && common.slice(-1) !== '/' ? ' ' : '');
    if (next === input.value) return false;
    input.value = next;
    return true;
  }

  // ——— Opening, closing and keys ———

  function open() {
    if (!panel.hidden) return;
    opener = document.activeElement;
    panel.hidden = false;
    setButton(true);
    input.focus();
    screen.scrollTop = screen.scrollHeight;
  }
  function close() {
    if (panel.hidden) return;
    panel.hidden = true;
    setButton(false);
    if (opener && opener !== document.body && opener.focus) opener.focus();
    opener = null;
  }
  function setButton(on) {
    var b = document.getElementById('term-open');
    if (b) b.setAttribute('aria-expanded', String(on));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value;
    input.value = '';
    exec(text);
  });
  shut.addEventListener('click', close);
  // Clicking empty space puts you back on the prompt, unless you're selecting text
  screen.addEventListener('click', function (e) {
    if (!e.target.closest('a, button') && !String(window.getSelection())) input.focus();
  });
  panel.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
  });
  input.addEventListener('keydown', function (e) {
    if (e.isComposing) return;
    if (e.key === 'Tab' && !e.shiftKey && complete()) e.preventDefault();
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (at === history.length) draft = input.value;
      at = Math.max(0, Math.min(history.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = at === history.length ? draft : history[at];
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') { e.preventDefault(); CMDS.clear(); }
    else if ((e.key === '`' || e.key === '~') && !input.value) { e.preventDefault(); close(); }
  });

  window.jdsTerminal = {
    toggle: function () { if (panel.hidden) open(); else close(); },
    ready: fetch(base + 'terminal.json?v=' + version).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      data = d;
      prompt(ps1);
      print('Doe Corp guest shell. Type ', run('help'), ' to look around.');
    })
  };
})();

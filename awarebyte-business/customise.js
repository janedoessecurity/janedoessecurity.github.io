/* ============================================================================
   AwareByte Studio — interactive personalisation demo (fictional, non-submitting)
   Live storyboard for "How to report a security incident".
   Nothing is sent, uploaded or stored.
   ========================================================================== */
{
  const $ = s => document.querySelector(s);
  const X = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

  const COLOURS = [
    { name:"Sage",     v:"#6f9a7e" }, { name:"Ocean", v:"#2f6f8f" },
    { name:"Indigo",   v:"#4b4b8f" }, { name:"Claret", v:"#8a3b4c" },
    { name:"Aubergine",v:"#6b3f70" }, { name:"Amber",  v:"#b06f2a" },
  ];
  const CH = {
    email:    { label:"email",        ic:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>' },
    phone:    { label:"phone",        ic:'<path d="M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>' },
    teams:    { label:"Teams/Slack",ic:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 20l3-3M16 20l-3-3"/><circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.2" fill="currentColor" stroke="none"/>' },
    inperson: { label:"in person",    ic:'<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c1-5 12-5 13 0"/>' },
  };

  const state = {
    style: "Professional", org: "Ashford & Finch Accountants", colour: COLOURS[0].v,
    logo: "monogram", team: "the IT & Security team", term: "security incident",
    channels: ["email", "phone", "teams"], contact: "security@ashfordfinch.example",
    intro: "Keeping Ashford & Finch safe is everyone's job.",
    closing: "Thank you for helping keep us secure.",
    narration: "Warm", subs: true, scene: 0,
  };

  const initials = org => (org.replace(/[&]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("") || "A").toUpperCase();
  const chList = () => state.channels.map(c => CH[c].label);
  const andList = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " or " + a[a.length - 1];

  // ---- scene frame helpers ------------------------------------------------
  const W = 560, H = 315;
  const doe = () => state.style === "Doe Corp";

  function logoMark(x, y) {
    if (state.logo === "none") return "";
    if (state.logo === "wordmark")
      return `<text x="${x}" y="${y}" font-family="Fraunces, Georgia, serif" font-size="22" font-weight="600" fill="var(--pick)">${X(state.org)}</text>`;
    return `<g><rect x="${x}" y="${y - 26}" width="40" height="40" rx="9" fill="var(--pick)"/><text x="${x + 20}" y="${y + 1}" text-anchor="middle" font-family="Fraunces, serif" font-size="19" font-weight="600" fill="#fff">${X(initials(state.org))}</text></g>`;
  }
  function person(cx, baseY, s, col) {
    return `<g transform="translate(${cx},${baseY}) scale(${s})">
      <ellipse cx="0" cy="6" rx="26" ry="7" fill="rgba(45,26,48,.12)"/>
      <rect x="-20" y="-44" width="40" height="44" rx="18" fill="${col}"/>
      <circle cx="0" cy="-54" r="15" fill="#f0d9c4"/>
      <path d="M-15 -58a15 15 0 0 1 30 0l-4 -2a13 13 0 0 0 -22 0z" fill="#3a2a2a"/></g>`;
  }
  function chip(ic) { return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`; }

  // ---- the six scenes -----------------------------------------------------
  const SCENES = [
    { t: "Title", build() {
      const bg = doe() ? "var(--pick)" : "#faf7f1";
      return { cap: state.intro, svg: `
        <rect width="${W}" height="${H}" fill="${bg}"/>
        ${doe() ? `<rect width="${W}" height="${H}" fill="rgba(45,26,48,.12)"/>${person(150, 250, 1.5, "#f0e2c0")}${person(410, 255, 1.6, "#cbbbe3")}` : `<circle cx="470" cy="60" r="120" fill="var(--pick)" opacity=".10"/><circle cx="70" cy="280" r="90" fill="var(--pick)" opacity=".08"/>`}
        <g transform="translate(46,70)">${logoMark(0, 20)}</g>
        <text x="46" y="170" font-family="Fraunces, serif" font-size="34" font-weight="600" fill="${doe() ? "#fff" : "#2d1a30"}">How to report</text>
        <text x="46" y="210" font-family="Fraunces, serif" font-size="34" font-weight="600" fill="${doe() ? "#fff" : "#2d1a30"}">a ${X(state.term)}</text>
        <text x="47" y="246" font-family="Space Mono, monospace" font-size="14" fill="${doe() ? "rgba(255,255,255,.85)" : "#7b7482"}">for ${X(state.org)}</text>` };
    } },
    { t: "What it is", build() {
      return { cap: `A ${state.term} is anything that looks wrong — a dodgy email, a lost laptop, a click you regret.`, svg: `
        <rect width="${W}" height="${H}" fill="#faf7f1"/>
        <rect x="150" y="70" width="260" height="150" rx="10" fill="#fff" stroke="#e6ddd0"/>
        <rect x="150" y="70" width="260" height="34" rx="10" fill="var(--pick)" opacity=".16"/>
        <rect x="168" y="124" width="150" height="9" rx="4" fill="#d8cfe0"/>
        <rect x="168" y="144" width="200" height="9" rx="4" fill="#e6ddd0"/>
        <rect x="168" y="164" width="120" height="9" rx="4" fill="#e6ddd0"/>
        <g transform="translate(372,186)"><circle r="30" fill="var(--pick)"/><text y="9" text-anchor="middle" font-family="Fraunces,serif" font-size="34" fill="#fff">!</text></g>
        ${doe() ? person(70, 250, 1.2, "#f0e2c0") : ""}` };
    } },
    { t: "Spot it", build() {
      return { cap: `Trust your instincts. Urgency, odd requests and unexpected links are the usual signs.`, svg: `
        <rect width="${W}" height="${H}" fill="#faf7f1"/>
        <rect x="120" y="60" width="300" height="150" rx="10" fill="#fff" stroke="#e6ddd0"/>
        <rect x="120" y="60" width="300" height="32" rx="10" fill="#f3ece0"/>
        <text x="138" y="82" font-family="Space Mono,monospace" font-size="12" fill="#8a5a1e">⚑ urgent: action required</text>
        <rect x="138" y="110" width="180" height="9" rx="4" fill="#e6ddd0"/>
        <rect x="138" y="130" width="230" height="9" rx="4" fill="#e6ddd0"/>
        <rect x="138" y="150" width="90" height="22" rx="5" fill="var(--pick)" opacity=".2"/>
        <g transform="translate(372,196)"><circle r="34" fill="none" stroke="var(--pick)" stroke-width="5"/><line x1="24" y1="24" x2="46" y2="46" stroke="var(--pick)" stroke-width="5" stroke-linecap="round"/></g>` };
    } },
    { t: "Report it", build() {
      const chips = state.channels.map((c, i) => `
        <g transform="translate(${90 + i * 130},150)" color="var(--pick)">
          <rect x="-46" y="-40" width="92" height="80" rx="12" fill="#fff" stroke="#e6ddd0"/>
          <g transform="translate(-11,-28)" color="var(--pick)">${chip(CH[c].ic)}</g>
          <text y="20" text-anchor="middle" font-family="Hanken Grotesk,sans-serif" font-size="12" fill="#26222b">${X(CH[c].label)}</text>
        </g>`).join("");
      return { cap: `Tell ${state.team} straight away — by ${andList(chList())}. Reach them at ${state.contact}.`, svg: `
        <rect width="${W}" height="${H}" fill="#faf7f1"/>
        <text x="46" y="56" font-family="Fraunces,serif" font-size="22" font-weight="600" fill="#2d1a30">Tell ${X(state.team)}</text>
        ${chips || `<text x="46" y="150" font-family="Hanken Grotesk,sans-serif" font-size="15" fill="#7b7482">Choose at least one reporting channel.</text>`}
        <rect x="46" y="238" width="468" height="36" rx="8" fill="var(--pick)" opacity=".12"/>
        <text x="64" y="261" font-family="Space Mono,monospace" font-size="13" fill="var(--pick)">${X(state.contact)}</text>` };
    } },
    { t: "What happens next", build() {
      return { cap: `No blame, ever. Reporting early helps ${state.team} put things right quickly.`, svg: `
        <rect width="${W}" height="${H}" fill="${doe() ? "#f3ece0" : "#faf7f1"}"/>
        <rect x="60" y="80" width="200" height="120" rx="12" fill="#fff" stroke="#e6ddd0"/>
        <path d="M150 120l10 10 18 -20" fill="none" stroke="var(--pick)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(10,20)"/>
        <circle cx="160" cy="130" r="34" fill="none" stroke="var(--pick)" stroke-width="4"/>
        ${doe() ? person(380, 250, 1.7, "#cbbbe3") + person(460, 245, 1.5, "#f0e2c0") : `<rect x="320" y="110" width="170" height="60" rx="10" fill="var(--pick)" opacity=".14"/><text x="405" y="146" text-anchor="middle" font-family="Fraunces,serif" font-size="17" fill="var(--pick)">On it.</text>`}` };
    } },
    { t: "Closing", build() {
      return { cap: state.closing, svg: `
        <rect width="${W}" height="${H}" fill="var(--pick)"/>
        <rect width="${W}" height="${H}" fill="rgba(45,26,48,.14)"/>
        <g transform="translate(46,76)">${state.logo === "none" ? "" : state.logo === "wordmark"
          ? `<text y="16" font-family="Fraunces,serif" font-size="20" font-weight="600" fill="#fff">${X(state.org)}</text>`
          : `<rect y="-18" width="38" height="38" rx="9" fill="#fff"/><text x="19" y="7" text-anchor="middle" font-family="Fraunces,serif" font-size="18" font-weight="600" fill="var(--pick)">${X(initials(state.org))}</text>`}</g>
        <text x="46" y="180" font-family="Fraunces,serif" font-size="27" font-weight="500" fill="#fff" ${""}>${X(state.closing)}</text>
        <text x="47" y="214" font-family="Space Mono,monospace" font-size="13" fill="rgba(255,255,255,.8)">— ${X(state.team)}</text>` };
    } },
  ];

  // ---- render -------------------------------------------------------------
  const screen = $("#pv-screen"), caption = $("#pv-caption"), timeline = $("#pv-timeline"), sbGrid = $("#sb-grid");
  const player = $("#cz-player");

  function frameSVG(i) {
    const s = SCENES[i].build();
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="${X(SCENES[i].t)}">${s.svg}</svg>`;
  }

  function render() {
    player.style.setProperty("--pick", state.colour);
    document.querySelectorAll(".sb-frame").forEach(f => f.style.setProperty("--pick", state.colour));
    screen.innerHTML = frameSVG(state.scene);
    const cap = SCENES[state.scene].build().cap;
    caption.textContent = state.subs ? cap : "";
    caption.style.display = state.subs ? "" : "none";
    // timeline
    timeline.querySelectorAll("button").forEach((b, i) => {
      b.setAttribute("aria-selected", i === state.scene ? "true" : "false");
      b.classList.toggle("is-on", i === state.scene);
    });
    // storyboard grid
    sbGrid.innerHTML = SCENES.map((sc, i) => `
      <figure class="sb-frame" style="--pick:${state.colour}">
        <div class="sb-img">${frameSVG(i)}</div>
        <figcaption><span>${i + 1}</span> ${X(sc.t)}</figcaption>
      </figure>`).join("");
  }

  // ---- build controls -----------------------------------------------------
  // colours
  $("#c-colours").innerHTML = COLOURS.map(c =>
    `<button type="button" class="swatch${c.v === state.colour ? " is-on" : ""}" data-colour="${c.v}" style="--sw:${c.v}" aria-label="${c.name}" title="${c.name}"></button>`).join("");
  // channels
  $("#c-channels").innerHTML = Object.keys(CH).map(k =>
    `<label class="chk"><input type="checkbox" value="${k}"${state.channels.includes(k) ? " checked" : ""}> ${k === "inperson" ? "In person" : k === "teams" ? "Teams / Slack" : k[0].toUpperCase() + k.slice(1)}</label>`).join("");
  // timeline
  timeline.innerHTML = SCENES.map((s, i) =>
    `<button type="button" role="tab" data-scene="${i}"><b>${i + 1}</b><span>${X(s.t)}</span></button>`).join("");

  // ---- wiring -------------------------------------------------------------
  const bind = (id, ev, fn) => $(id).addEventListener(ev, fn);
  bind("#c-org", "input", e => { state.org = e.target.value || "Your organisation"; render(); });
  bind("#c-team", "input", e => { state.team = e.target.value || "your security team"; render(); });
  bind("#c-term", "input", e => { state.term = e.target.value || "security incident"; render(); });
  bind("#c-contact", "input", e => { state.contact = e.target.value || "your security team"; render(); });
  bind("#c-intro", "input", e => { state.intro = e.target.value; render(); });
  bind("#c-closing", "input", e => { state.closing = e.target.value; render(); });
  bind("#c-narration", "change", e => { state.narration = e.target.value; });
  bind("#c-subs", "change", e => { state.subs = e.target.checked; render(); });

  $("#c-colours").addEventListener("click", e => {
    const b = e.target.closest("[data-colour]"); if (!b) return;
    state.colour = b.getAttribute("data-colour");
    $("#c-colours").querySelectorAll(".swatch").forEach(s => s.classList.toggle("is-on", s === b));
    render();
  });
  $("#c-channels").addEventListener("change", () => {
    state.channels = [...$("#c-channels").querySelectorAll("input:checked")].map(i => i.value);
    render();
  });
  document.querySelector(".seg[role]").closest("fieldset").addEventListener("click", e => {
    const b = e.target.closest("[data-style]"); if (!b) return;
    state.style = b.getAttribute("data-style");
    document.querySelectorAll("[data-style]").forEach(x => x.classList.toggle("is-on", x === b));
    $("#style-hint").textContent = state.style === "Doe Corp"
      ? "Character-led storytelling featuring the Doe Corp office." : "Clean, contemporary corporate instruction.";
    render();
  });
  $("#c-logo").addEventListener("click", e => {
    const b = e.target.closest("[data-logo]"); if (!b) return;
    state.logo = b.getAttribute("data-logo");
    $("#c-logo").querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b));
    render();
  });

  // transport
  const go = i => { state.scene = (i + SCENES.length) % SCENES.length; render(); };
  $("#pv-prev").addEventListener("click", () => { stop(); go(state.scene - 1); });
  $("#pv-next").addEventListener("click", () => { stop(); go(state.scene + 1); });
  timeline.addEventListener("click", e => { const b = e.target.closest("[data-scene]"); if (b) { stop(); go(+b.getAttribute("data-scene")); } });

  let timer = null;
  const playBtn = $("#pv-play");
  function stop() { if (timer) { clearInterval(timer); timer = null; playBtn.innerHTML = "&#9654;"; playBtn.setAttribute("aria-label", "Play"); } }
  function play() {
    if (timer) return stop();
    playBtn.innerHTML = "&#10073;&#10073;"; playBtn.setAttribute("aria-label", "Pause");
    timer = setInterval(() => go(state.scene + 1), 2800);
  }
  playBtn.addEventListener("click", play);

  // steps + review + request
  document.querySelectorAll(".cz-steps [data-go]").forEach(li =>
    li.addEventListener("click", () => { const el = document.getElementById(li.getAttribute("data-go")); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }));

  const rmodal = $("#rmodal");
  $("#cz-request").addEventListener("click", () => {
    $("#rsum").innerHTML = [
      ["Video", "How to report a " + state.term], ["Style", state.style], ["Organisation", state.org],
      ["Security team", state.team], ["Report by", andList(chList()) || "—"], ["Contact", state.contact],
      ["Narration", state.narration], ["Subtitles", state.subs ? "On" : "Off"],
    ].map(([k, v]) => `<div><dt>${X(k)}</dt><dd>${X(v)}</dd></div>`).join("");
    rmodal.hidden = false; document.body.style.overflow = "hidden";
    rmodal.querySelector(".modal-close").focus();
  });
  document.addEventListener("click", e => { if (e.target.closest("#rmodal [data-close]")) { rmodal.hidden = true; document.body.style.overflow = ""; } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !rmodal.hidden) { rmodal.hidden = true; document.body.style.overflow = ""; } });

  render();
}

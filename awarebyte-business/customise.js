/* AwareByte Studio: the personalisation demo.
   Draws a six-scene storyboard for "How to report a security incident" from the choices in the form.
   Everything happens in the browser. Nothing is sent, uploaded or stored.

   Each scene is HTML, sized in container units, so the words wrap and scale with the frame.
   Words go in .fr-in and pictures go in .fr-side, and the two never share space: see studio.css.
   To add a scene, add an entry to SCENES. To add a setting, add it to DEFAULTS, the form and a scene. */
{
  const BASE = document.documentElement.dataset.base || "";
  const $ = s => document.querySelector(s);
  const X = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Every colour here takes white text at 4.5 to 1 or better
  const COLOURS = [
    { name: "Violet", v: "#6A3FC0" }, { name: "Ocean", v: "#236079" }, { name: "Indigo", v: "#44448A" },
    { name: "Claret", v: "#8A3B4C" }, { name: "Forest", v: "#2F6B4F" }, { name: "Rust", v: "#9A4E1C" },
  ];
  const CHANNELS = {
    email:    { name: "Email",         say: "email",          ic: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>' },
    phone:    { name: "Phone",         say: "phone",          ic: '<path d="M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>' },
    chat:     { name: "Teams or Slack", say: "Teams or Slack", ic: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>' },
    inperson: { name: "In person",     say: "in person",      ic: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c1-5 12-5 13 0"/>' },
  };
  const DEFAULTS = {
    style: "Professional", org: "Ashford & Finch Accountants", colour: COLOURS[0].v, logo: "monogram",
    team: "the IT & Security team", term: "security incident", channels: ["email", "phone", "chat"],
    contact: "security@ashfordfinch.example", intro: "Keeping Ashford & Finch safe is everyone's job.",
    closing: "Thank you for helping keep us secure.", subs: true,
  };
  // What to say when a box is left empty
  const EMPTY = { org: "Your organisation", team: "your security team", term: "security incident", contact: "", intro: "", closing: "Thank you." };
  const state = { ...DEFAULTS, channels: [...DEFAULTS.channels], scene: 0 };
  const val = k => (state[k] || "").trim() || EMPTY[k];

  const doe = () => state.style === "Doe Corp";
  const initials = org => (org.replace(/&/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("") || "A").toUpperCase();
  const orList = a => a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " or " + a[a.length - 1];
  const said = () => state.channels.map(c => CHANNELS[c].say);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const an = w => /^[aeiou]/i.test(w) ? "an" : "a";

  // ---- pieces of a scene ----------------------------------------------------
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const logo = () => state.logo === "none" ? ""
    : state.logo === "wordmark" ? `<p class="fr-logo fr-logo-name">${X(val("org"))}</p>`
    : `<p class="fr-logo fr-logo-mark" aria-label="${X(val("org"))} logo">${X(initials(val("org")))}</p>`;
  // The people are pictures of the Doe Corp cast. They sit in their own part of the frame.
  const cast = who => `<div class="fr-side fr-cast" aria-hidden="true"><img src="${BASE}/studio/cast/${who}.webp" width="556" height="480" alt="" decoding="sync"></div>`;
  const art = inner => `<div class="fr-side fr-art" aria-hidden="true">${inner}</div>`;

  // ---- the six scenes ---------------------------------------------------------
  const SCENES = [
    { key: "title", name: "Title", who: "kay-happy",
      say: () => val("intro") || `How to report ${an(val("term"))} ${val("term")}.`,
      words: () => `${logo()}<h4>How to report ${an(val("term"))} ${X(val("term"))}</h4><p class="fr-quiet">${X(val("org"))}</p>`,
      art: () => `<i class="a-disc"></i><i class="a-dot"></i>` },

    { key: "what", name: "What counts", who: "alan-sheepish",
      say: () => `${cap(an(val("term")))} ${val("term")} is anything that looks wrong: a message that feels off, a lost laptop, a click you regret.`,
      words: () => `<h4>What counts as ${an(val("term"))} ${X(val("term"))}?</h4><ul class="fr-list"><li>A message that feels off</li><li>A lost laptop or phone</li><li>A click you regret</li></ul>`,
      art: () => `<div class="a-card"><i></i><i></i><i></i><b>!</b></div>` },

    { key: "spot", name: "Spot it", who: "kay-concerned",
      say: () => `Trust your instincts. Urgency, an odd request and a link you didn't expect are the usual signs.`,
      words: () => `<h4>Three signs worth a second look</h4><ul class="fr-list"><li>It&rsquo;s urgent</li><li>The request is unusual</li><li>There&rsquo;s a link you didn&rsquo;t expect</li></ul>`,
      art: () => `<div class="a-card a-mail"><u>Urgent: action required</u><i></i><i></i><s></s></div>` },

    { key: "report", name: "Report it", who: "jane-neutral", wide: true,
      say: () => `Tell ${val("team")} straight away` + (state.channels.length ? `, by ${orList(said())}.` : `.`) + (val("contact") ? ` You can reach them at ${val("contact")}.` : ""),
      words: () => `<h4>Tell ${X(val("team"))}</h4>` +
        (state.channels.length
          ? `<ul class="fr-chips">${state.channels.map(c => `<li>${icon(CHANNELS[c].ic)}<span>${X(CHANNELS[c].name)}</span></li>`).join("")}</ul>`
          : `<p class="fr-quiet">Choose at least one reporting channel.</p>`) +
        (val("contact") ? `<p class="fr-contact">${X(val("contact"))}</p>` : ""),
      art: () => "" },

    { key: "next", name: "What happens next", who: "jane-fond",
      say: () => `Nobody is blamed for reporting. The sooner ${val("team")} knows, the sooner it can be put right.`,
      words: () => `<h4>What happens next</h4><ol class="fr-steps"><li>You report it</li><li>${X(cap(val("team")))} takes a look</li><li>You hear what happened</li></ol><p class="fr-note">Nobody is blamed for reporting.</p>`,
      art: () => `<div class="a-tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>` },

    { key: "close", name: "Closing", who: "kay-fond",
      say: () => val("closing"),
      words: () => `${logo()}<h4>${X(val("closing"))}</h4><p class="fr-quiet">${X(cap(val("team")))}</p>`,
      art: () => `<i class="a-disc"></i><i class="a-dot"></i>` },
  ];

  function frame(i) {
    const s = SCENES[i], side = doe() ? cast(s.who) : (s.wide ? "" : art(s.art()));
    return `<div class="fr fr-${s.key} ${doe() ? "is-doe" : "is-pro"}${side ? "" : " is-wide"}"><div class="fr-in">${s.words()}</div>${side}</div>`;
  }
  // If the words are still too tall for the frame after wrapping, make them a little smaller
  function fit(root) {
    root.querySelectorAll(".fr").forEach(fr => {
      const box = fr.querySelector(".fr-in");
      let k = 1; fr.style.setProperty("--fit", k);
      while (box.scrollHeight > box.clientHeight + 1 && k > .62) { k -= .06; fr.style.setProperty("--fit", k.toFixed(2)); }
    });
  }

  // ---- drawing ------------------------------------------------------------------
  const screen = $("#pv-screen"), caption = $("#pv-caption"), timeline = $("#pv-timeline"), grid = $("#sb-grid"), status = $("#pv-status");

  function brief() {
    return [
      ["Film", `How to report ${an(val("term"))} ${val("term")}`], ["Style", state.style], ["Organisation", val("org")],
      ["Brand colour", (COLOURS.find(c => c.v === state.colour) || {}).name || state.colour],
      ["Logo", { monogram: "Initials", wordmark: "Name", none: "None" }[state.logo]],
      ["They tell", val("team")], ["By", orList(said()) || "No channel chosen"], ["At", val("contact") || "Not given"],
      ["Opening line", val("intro") || "None"], ["Closing line", val("closing")],
    ];
  }

  function render() {
    document.querySelectorAll("#cz-preview, #review").forEach(el => el.style.setProperty("--pick", state.colour));
    screen.innerHTML = frame(state.scene);
    screen.setAttribute("aria-label", `Scene ${state.scene + 1} of ${SCENES.length}: ${SCENES[state.scene].name}`);
    caption.textContent = SCENES[state.scene].say();
    caption.hidden = !state.subs;
    timeline.querySelectorAll("button").forEach((b, i) => {
      if (i === state.scene) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    grid.innerHTML = SCENES.map((s, i) => `<li><figure class="sb-frame">${frame(i)}<figcaption><b>${i + 1}. ${X(s.name)}</b>${state.subs ? `<span>${X(s.say())}</span>` : ""}</figcaption></figure></li>`).join("");
    fit(screen); fit(grid);
    const b = brief();
    $("#brief-list").innerHTML = b.map(([k, v]) => `<div><dt>${X(k)}</dt><dd>${X(v)}</dd></div>`).join("");
    const text = "AwareByte Studio brief\n\n" + b.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nWhat I'd want it to do that it doesn't:\n";
    $("#brief-mail").href = `mailto:${document.querySelector(".brief").dataset.email}?subject=${encodeURIComponent("AwareByte Studio brief")}&body=${encodeURIComponent(text)}`;
    $("#brief-copy").dataset.text = text;
  }

  // ---- the form ------------------------------------------------------------------
  $("#c-colours").innerHTML = COLOURS.map(c =>
    `<label class="swatch" style="--sw:${c.v}"><input type="radio" name="colour" value="${c.v}"${c.v === state.colour ? " checked" : ""}><span class="sr-only">${c.name}</span></label>`).join("");
  $("#c-channels").innerHTML = Object.keys(CHANNELS).map(k =>
    `<label class="chk"><input type="checkbox" value="${k}"${state.channels.includes(k) ? " checked" : ""}> ${CHANNELS[k].name}</label>`).join("");
  timeline.innerHTML = SCENES.map((s, i) => `<button type="button" data-scene="${i}"><b>${i + 1}</b> ${X(s.name)}</button>`).join("");

  const TEXT = { "#c-org": "org", "#c-team": "team", "#c-term": "term", "#c-contact": "contact", "#c-intro": "intro", "#c-closing": "closing" };
  Object.entries(TEXT).forEach(([id, k]) => $(id).addEventListener("input", e => { state[k] = e.target.value; render(); }));
  const HINT = { "Professional": "Clear instruction in your own colours.", "Doe Corp": "The same lesson, told by the staff of Doe Corp from the AwareByte series." };
  $("#cz-form").addEventListener("change", e => {
    const t = e.target;
    if (t.name === "style") { state.style = t.value; $("#style-hint").textContent = HINT[t.value]; }
    else if (t.name === "colour") state.colour = t.value;
    else if (t.name === "logo") state.logo = t.value;
    else if (t.id === "c-subs") state.subs = t.checked;
    else if (t.closest("#c-channels")) state.channels = [...document.querySelectorAll("#c-channels input:checked")].map(i => i.value);
    else return;
    render();
  });
  $("#cz-reset").addEventListener("click", () => {
    Object.assign(state, DEFAULTS, { channels: [...DEFAULTS.channels], scene: 0 });
    Object.entries(TEXT).forEach(([id, k]) => { $(id).value = state[k]; });
    document.querySelectorAll("#cz-form input[type=radio]").forEach(r => { r.checked = [state.style, state.colour, state.logo].includes(r.value); });
    document.querySelectorAll("#c-channels input").forEach(c => { c.checked = state.channels.includes(c.value); });
    $("#c-subs").checked = true; $("#style-hint").textContent = HINT[state.style];
    stop(); render(); $("#c-org").focus();
  });

  // ---- moving between scenes -----------------------------------------------------
  const playBtn = $("#pv-play");
  let timer = null;
  function go(i, quiet) {
    state.scene = (i + SCENES.length) % SCENES.length; render();
    if (!quiet) status.textContent = `Scene ${state.scene + 1} of ${SCENES.length}: ${SCENES[state.scene].name}. ${state.subs ? SCENES[state.scene].say() : ""}`;
  }
  function stop() {
    if (!timer) return;
    clearInterval(timer); timer = null;
    playBtn.classList.remove("is-playing"); playBtn.setAttribute("aria-label", "Play the scenes in turn");
  }
  function play() {
    if (timer) return stop();
    if (state.scene === SCENES.length - 1) go(0, true);
    playBtn.classList.add("is-playing"); playBtn.setAttribute("aria-label", "Pause");
    timer = setInterval(() => { if (state.scene === SCENES.length - 1) stop(); else go(state.scene + 1, true); }, 3500);
  }
  playBtn.addEventListener("click", play);
  $("#pv-prev").addEventListener("click", () => { stop(); go(state.scene - 1); });
  $("#pv-next").addEventListener("click", () => { stop(); go(state.scene + 1); });
  timeline.addEventListener("click", e => { const b = e.target.closest("[data-scene]"); if (b) { stop(); go(+b.dataset.scene); } });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });

  // ---- the brief ------------------------------------------------------------------
  $("#brief-copy").addEventListener("click", async e => {
    const done = $("#brief-done");
    try { await navigator.clipboard.writeText(e.currentTarget.dataset.text); done.textContent = "Copied."; }
    catch { done.textContent = "Couldn't copy from here. Select the list and copy it instead."; }
    setTimeout(() => { done.textContent = ""; }, 5000);
  });

  // ---- which step you're on --------------------------------------------------------
  const links = [...document.querySelectorAll("#cz-steps a")], parts = links.map(a => document.querySelector(a.getAttribute("href")));
  function where() {
    let on = 0;
    parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .45) on = i; });
    links.forEach((a, i) => { if (i === on) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", where, { passive: true }); addEventListener("resize", () => { where(); fit(screen); fit(grid); });

  render(); where();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit(screen); fit(grid); });
}

/* ============================================================================
   AwareByte Studio — catalogue rendering, filtering and detail modal
   ========================================================================== */
{
  const BASE = document.documentElement.dataset.base;   // where this site lives; set once in the layout
  const S = window.AWAREBYTE_STUDIO;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const grid = $("#cat-grid"), count = $("#cat-count"), empty = $("#cat-empty");
  let edition = "all";

  // ---- poster (illustrated thumbnail) ------------------------------------
  function poster(v, large) {
    const doe = edition === "Doe Corp";
    return `<div class="poster poster--${v.accent} ${doe ? "ed--doe" : "ed--pro"}${large ? " poster--lg" : ""}">
      <svg class="poster-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S.glyphs[v.motif]}</svg>
      ${doe ? '<span class="poster-cast" aria-hidden="true"><i></i><i></i><i></i></span>' : ""}
      <span class="poster-dur">${v.mins} min</span>
      <span class="poster-ed">${doe ? "Doe Corp" : "Professional"}</span>
    </div>`;
  }

  // ---- card ---------------------------------------------------------------
  function card(v) {
    return `<article class="vcard"${v.flagship ? ' data-flag="1"' : ""}>
      <button type="button" class="vcard-poster" data-open="${v.id}" aria-label="View details: ${esc(v.title)}">
        ${poster(v)}
      </button>
      <div class="vcard-body">
        <span class="vcard-topic">${esc(v.topic)}</span>
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.blurb)}</p>
        <p class="vcard-meta">${esc(v.audience)} &middot; about ${v.mins} min</p>
        <p class="status${v.flagship ? " is-here" : ""}">${v.flagship ? "Demo you can try" : "Planned"}</p>
        <div class="vcard-actions">
          ${v.flagship ? `<a class="btn btn-primary btn-sm" href="${BASE}/studio/customise/">Personalise it</a>` : ""}
          <button type="button" class="btn btn-ghost btn-sm" data-open="${v.id}">What it covers</button>
        </div>
      </div>
    </article>`;
  }

  // ---- filters ------------------------------------------------------------
  function fillSelect(sel, items) {
    sel.insertAdjacentHTML("beforeend", items.map(i => `<option value="${esc(i)}">${esc(i)}</option>`).join(""));
  }
  const uniq = k => [...new Set(S.videos.map(v => v[k]))].sort();
  fillSelect($("#f-topic"), uniq("topic"));
  fillSelect($("#f-audience"), uniq("audience"));

  function current() {
    const t = $("#f-topic").value, a = $("#f-audience").value, d = $("#f-duration").value;
    return S.videos.filter(v =>
      (!t || v.topic === t) && (!a || v.audience === a) &&
      (!d || (d === "short" ? v.mins < 3 : v.mins >= 3)));
  }

  function render() {
    const list = current();
    grid.innerHTML = list.map(card).join("");
    count.textContent = `${list.length} of ${S.videos.length} templates`;
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
  }

  // ---- modal --------------------------------------------------------------
  const modal = $("#vmodal"), mbody = $("#vmodal-body");
  let lastFocus = null;
  function openModal(id) {
    const v = S.videos.find(x => x.id === id); if (!v) return;
    lastFocus = document.activeElement;
    mbody.innerHTML = `
      <div class="vm-poster">${poster(v, true)}</div>
      <div class="vm-info">
        <span class="vcard-topic">${esc(v.topic)}</span>
        <h2 id="vmodal-title">${esc(v.title)}</h2>
        <p class="vm-blurb">${esc(v.blurb)}</p>
        <dl class="vm-facts">
          <div><dt>Audience</dt><dd>${esc(v.audience)}</dd></div>
          <div><dt>Length</dt><dd>About ${v.mins} minutes</dd></div>
          <div><dt>Status</dt><dd>${v.flagship ? "Demo you can try" : "Planned"}</dd></div>
          <div><dt>Editions</dt><dd>${v.editions.join(" · ")}</dd></div>
        </dl>
        <h4>Learning objectives</h4>
        <ul class="vm-obj">${v.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
        <h4>What you can personalise</h4>
        <div class="vm-chips">${v.customise.map(c => `<span>${esc(c)}</span>`).join("")}</div>
        <h4>Delivery formats <span class="planned-key"><span class="planned-dot"></span>planned</span></h4>
        <div class="vm-chips vm-chips-muted">${S.formats.map(f => `<span>${esc(f)}</span>`).join("")}</div>
        <div class="vm-actions">
          <a class="btn btn-primary" href="${BASE}/studio/customise/">${v.flagship ? "Personalise it" : "Try the demo with the reporting film"}</a>
          <button type="button" class="btn btn-ghost" data-close>Close</button>
        </div>
      </div>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  // ---- events -------------------------------------------------------------
  document.addEventListener("click", e => {
    const open = e.target.closest("[data-open]");
    if (open) { openModal(open.getAttribute("data-open")); return; }
    if (e.target.closest("[data-close]")) { closeModal(); return; }
    const ed = e.target.closest(".ed-toggle button");
    if (ed) {
      edition = ed.getAttribute("data-ed");
      document.querySelectorAll(".ed-toggle button").forEach(b => b.classList.toggle("is-on", b === ed));
      render();
    }
  });
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") return closeModal();
    if (e.key !== "Tab") return;
    const f = [...modal.querySelectorAll("a[href], button")], first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  ["#f-topic", "#f-audience", "#f-duration"].forEach(s => $(s).addEventListener("change", render));
  $("#f-clear").addEventListener("click", () => { $("#f-topic").value = ""; $("#f-audience").value = ""; $("#f-duration").value = ""; render(); });
  $("#cat-reset").addEventListener("click", () => { $("#f-clear").click(); });

  // formats list (planned)
  const fl = $("#format-list");
  if (fl) fl.innerHTML = S.formats.concat(["Accompanying staff email", "White-label licensing"]).map(f => `<li>${esc(f)}</li>`).join("");

  render();
}

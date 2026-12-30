#!/usr/bin/env python3
"""Checks the site before it goes live. Plain Python, nothing to install.
  python3 _tools/check-site.py source        post details, YAML traps, leaks and photo metadata
  python3 _tools/check-site.py built _site   broken links, images and missing page details
It backs up a careful read. It doesn't replace one."""
import hashlib, html.parser, json, pathlib, re, subprocess, sys, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://janedoessecurity.com"

# ---- source ----
LEAKS = {"IP address": r"(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])", "MAC address": r"\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b",
         "email address": r"[\w.+-]+@[\w-]+\.[a-z]{2,}\b", "home folder": r"/home/\w+", "local hostname": r"\b[\w-]+\.(?:local|lan|ts\.net)\b",
         "private key": r"BEGIN [A-Z ]*PRIVATE KEY", "access token": r"\b(?:gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,})"}
FINE = {"ping@janedoessecurity.com", "security@janedoessecurity.com", "/home/jane", "/home/guest", "127.0.0.1", "0.0.0.0",
        "security@ashfordfinch.example"}   # public on purpose; last one is the fictional AwareByte Studio demo contact (.example)
NEEDED = ["title", "date", "description", "tags", "volume", "image", "image_alt"]
BINARY = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff2", ".pdf", ".mp3"}

def tracked():
    out = subprocess.run(["git", "-C", str(ROOT), "ls-files", "-z"], capture_output=True, check=True).stdout
    return [pathlib.Path(p) for p in out.decode().split("\0") if p and (ROOT / p).is_file()]

def front_matter(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    return {k: v.strip().strip("\"'") for k, v in re.findall(r"(?m)^(\w+):[ \t]*(.*)$", m.group(1))} if m else {}

def photo_metadata(data):
    """Camera details (EXIF, XMP) and the hidden second picture some phones add."""
    if data[:2] == b"\xff\xd8":
        for mark, what in ((b"Exif\0\0", "EXIF"), (b"http://ns.adobe.com/xap", "XMP"), (b"MPF\0", "a hidden second image")):
            if mark in data: yield what
    elif data[:8] == b"\x89PNG\r\n\x1a\n":
        at = 8
        while at + 8 <= len(data):
            size, kind = int.from_bytes(data[at:at + 4], "big"), data[at + 4:at + 8]
            if kind == b"eXIf" or (kind == b"iTXt" and b"XML:com.adobe.xmp" in data[at + 8:at + 8 + size]): yield "EXIF or XMP"
            at += 12 + size

def verdicts():
    """Books have their numbers and subjects. A verdict has to point at real books, evidence and a published post, and Jane has to have confirmed it."""
    text = lambda name: (ROOT / "_data" / name).read_text()
    field = lambda block, key: (re.search(rf"(?m)^  {key}:[ \t]*[\"']?(.*?)[\"']?[ \t]*(?:#.*)?$", block) or [0, ""])[1]
    items = lambda block, key: re.findall(r"[^\s,\[\]]+", field(block, key)); keys = lambda name: set(re.findall(r"(?m)^([a-z-]+):", text(name)))
    written = {f"/{p.stem[11:]}/": p for p in (ROOT / "_posts").glob("*.md")}
    cases = set(re.findall(r"(?m)^  - ref: (\S+)", text("cases.yml"))); proof = {e.split()[0] for e in re.split(r"(?m)^- ref: ", text("evidence.yml"))[1:] if "approved: true" in e}
    books, refs, subjects, kinds, ways, seen = {}, set(), keys("subjects.yml"), keys("verdict_types.yml"), keys("methods.yml"), set()
    for b in re.split(r"(?m)^- id: ", text("library.yml"))[1:]:
        name = b.split()[0]; at = f"_data/library.yml: {name}"; ref = field(b, "ref")
        if name in books: yield f"{at} is there twice"
        books[name] = field(b, "year")
        if not re.fullmatch(r"BK-\d{3}", ref): yield f"{at} needs a `ref:` like BK-021"
        elif ref in refs: yield f"{at}: {ref} is already another book's number"
        refs.add(ref)
        for k in ("title", "spine", "colour", "ink", "band", "width", "height"):
            if not field(b, k) and not re.search(rf'(?m)^  {k}: "#', b): yield f"{at} has no `{k}:`"
        if not items(b, "subjects"): yield f"{at} has no `subjects:`"
        for k in items(b, "subjects"):
            if k not in subjects: yield f"{at}: {k} isn't in _data/subjects.yml"
        for k in items(b, "cases"):
            if k not in cases: yield f"{at}: there's no case {k}"
        for k in items(b, "posts"):
            if k not in written: yield f"{at}: there's no published post at {k}"
        if field(b, "status") not in ("", "next"): yield f"{at} has status {field(b, 'status')}. Only `next` goes there; results go in _data/verdicts.yml"
    for v in re.split(r"(?m)^- id: ", text("verdicts.yml"))[1:]:
        name = v.split()[0]; at = f"_data/verdicts.yml: {name}"
        if name in seen: yield f"{at} is used twice"
        seen.add(name)
        for key in ("books", "principle", "method", "investigation", "because", "limits", "date", "post"):
            if not field(v, key): yield f"{at} has no `{key}:`"
        if not re.search(r"(?m)^  findings:[^\n]*\n    - \S", v): yield f"{at} has no findings"
        if field(v, "confirmed") != "true": yield f"{at} isn't confirmed, so it must not be in this public repo yet"
        if field(v, "verdict") not in kinds: yield f"{at}: verdict {field(v, 'verdict') or 'missing'} isn't in _data/verdict_types.yml"
        for k in items(v, "method"):
            if k not in ways: yield f"{at}: method {k} isn't in _data/methods.yml"
        for k in items(v, "books"):
            if k not in books: yield f"{at}: no book called {k}"
            elif not books[k]: yield f"{at}: add the `year:` of {k} to _data/library.yml"
        for k in items(v, "evidence"):
            if k not in proof: yield f"{at}: {k} isn't approved evidence"
        if field(v, "verdict") == "mitigated" and "practical" not in items(v, "method"): yield f"{at}: `mitigated` means a control was tested, so the method has to include practical"
        hit = written.get(field(v, "post"))
        if not hit: yield f"{at}: there's no published post at {field(v, 'post') or '(missing)'}"
        elif "practical" in items(v, "method") and front_matter(hit.read_text()).get("label") != "tested": yield f"{at}: its post isn't labelled tested"
        scan = re.search(r"(?m)^  scan:.*src: ([^,\s}]+)", v)
        if scan and not (ROOT / scan[1].lstrip("/")).is_file(): yield f"{at}: scan {scan[1]} doesn't exist"
        if re.search(r"(?m)^  scan:", v) and not (field(v, "transcript") and re.search(r"(?m)^  scan:.*alt: \S", v)): yield f"{at}: a scan needs `alt:` and a `transcript:`"
        if re.search(r"\bTODO\b", v): yield f"{at} still has a TODO"

def newspaper():
    """An issue of The Monthly Patch is made from its source, so the page, the PDF and the cover have to match it, and nothing unfinished gets out."""
    out = {p.parent.name for p in (ROOT / "library/the-monthly-patch").glob("2*/index.html")}; kept = {p.parent.name for p in (ROOT / "_monthly_patch").glob("*/issue.md")}; seen = {}
    for m in sorted(out ^ kept): yield f"The Monthly Patch {m}: the {'page' if m in out else 'source'} is here without the {'source' if m in out else 'page'}. Publish it again with _tools/monthly-patch.py"
    for m in sorted(out & kept):
        text = (ROOT / f"_monthly_patch/{m}/issue.md").read_text(); page = ROOT / f"library/the-monthly-patch/{m}"; meta = front_matter((page / "index.html").read_text())
        if hashlib.sha256(text.encode()).hexdigest()[:16] != meta.get("source_hash"): yield f"_monthly_patch/{m}/issue.md has changed since the page and PDF were made. Run: python3 _tools/monthly-patch.py publish {m}"
        if re.search(r"\bTODO\b", text): yield f"_monthly_patch/{m}/issue.md still has a TODO"
        for name in (f"the-monthly-patch-{m}.pdf", "cover.webp"):
            if not (page / name).is_file(): yield f"library/the-monthly-patch/{m}/{name} doesn't exist"
        n = meta.get("number")
        if n in seen: yield f"The Monthly Patch {m}: No. {n} is already {seen[n]}"
        seen[n] = m

def source():
    volumes = set(re.findall(r'(?m)^- num: "(\d+)"', (ROOT / "_data/volumes.yml").read_text()))
    types = set(re.findall(r"(?m)^([a-z-]+):", (ROOT / "_data/types.yml").read_text()))
    desks = set(re.findall(r"(?m)^- \{ id: ([\w-]+)", (ROOT / "_data/desks.yml").read_text()))
    labels = set(re.findall(r"(?m)^([a-z-]+):", (ROOT / "_data/labels.yml").read_text()))
    guide = (ROOT / "README.md").read_text()   # the handbook mustn't point at files or headings that have gone
    for name in sorted(set(re.findall(r"`((?:[\w.-]+/)*[\w.-]+\.(?:yml|html|md|js|css|scss|py|svg|png|txt)|(?:[\w.-]+/)+)`", guide))):
        if not (ROOT / name).exists() and name != "_drafts/" and "YYYY" not in name: yield f"README.md: {name} doesn't exist"
    heads = {re.sub(r"[^\w -]", "", h.lower()).replace(" ", "-") for h in re.findall(r"(?m)^#+ (.+)$", guide)}
    for a in re.findall(r"\]\(#([\w-]+)\)", guide):
        if a not in heads: yield f"README.md: no heading for #{a}"
    for n, line in enumerate((ROOT / "_data/evidence.yml").read_text().splitlines(), 1):
        m = re.match(r"\s+label:\s*(\S+)", line)
        if m and m.group(1) not in labels: yield f"_data/evidence.yml:{n}: label {m.group(1)} isn't in _data/labels.yml"
    book = (ROOT / "_data/cases.yml").read_text(); cases, notes = book.split("\ncases:\n")[1].split("\nnotes:\n"); fields = set(re.findall(r"(?m)^([a-z-]+):", (ROOT / "_data/disciplines.yml").read_text())); seen = []
    proof = [e for e in re.split(r"(?m)^- ref: ", (ROOT / "_data/evidence.yml").read_text())[1:] if "approved: true" in e and "label: tested" in e]
    for c in re.split(r"(?m)^  - ref: ", cases)[1:]:
        ref = c.split()[0]; at = f"_data/cases.yml: {ref}"; get = lambda k: (re.search(rf"(?m)^    {k}: (.+)$", c) or [0, ""])[1].split("   #")[0].strip(); step = get("progress"); seen.append(ref)
        if not re.fullmatch(r"CF-\d{3}", ref): yield f"{at} should look like CF-001"
        if step not in ("planned", "in-progress", "tested"): yield f"{at}: progress is planned, in-progress or tested, not {step or 'missing'}"
        for k in ("was", "name", "technique", "official", "tactic", "disciplines"):
            if not get(k): yield f"{at} has no `{k}:`"
        if "TODO" in c: yield f"{at} still has a TODO in it"
        for d in re.findall(r"[\w-]+", get("disciplines")):
            if d not in fields: yield f"{at}: {d} isn't in _data/disciplines.yml"
        for o in re.findall(r"outcome: ([^,}]+)", c):
            if o.strip() not in ("worked", "no effect", "to try"): yield f"{at}: an outcome is worked, no effect or to try, not {o}"
        if step == "planned" and re.search(r"(?m)^    (detected|opened|updated|lab|summary|happened|observations|detection|worked|failed|limitations|next|posts):|outcome:", c): yield f"{at} is planned, so it can't have results yet"
        if step in ("in-progress", "tested"):
            for k in ("opened", "summary"):
                if not get(k): yield f"{at} is {step}, so it needs `{k}:`"
        if step == "tested" and not get("posts"): yield f"{at} is tested, so it needs the post that shows it"
        if (get("detected") == "true" or "outcome: worked" in c) and not any(re.search(rf"attack:.*\b{re.escape(get('technique'))}\b", e) for e in proof): yield f"{at} says something was detected or worked, so it needs approved, tested evidence for {get('technique')} in _data/evidence.yml"
        if get("updated") and get("updated") < get("opened"): yield f"{at}: `updated:` is earlier than `opened:`"
        for u in re.findall(r"/[\w-]+/", get("posts")):
            if not any(f"/{q.stem[11:]}/" == u for q in (ROOT / "_posts").glob("*.md")): yield f"{at}: there's no post at {u}"
    for r in {r for r in seen if seen.count(r) > 1}: yield f"_data/cases.yml: {r} is used twice"
    ills = set(re.findall(r"(?m)^  - id: (\S+)", notes))
    lab = (ROOT / "_data/lab.yml").read_text()   # the status list at the top of /lab/
    for what, label in re.findall(r"(?m)^  - \{ what: ([\w-]+), label: ([\w-]+)", lab):
        if label not in labels: yield f"_data/lab.yml: {what} has label {label}, which isn't in _data/labels.yml"
    if not re.search(r"(?m)^updated: \d{4}-\d\d-\d\d$", lab): yield "_data/lab.yml needs `updated:`"
    for line in re.findall(r"(?m)^  - (.*)$", lab.split("\nlog:\n")[1].split("\nideas:")[0].split("\n#")[0]):
        if not re.match(r"\{ date: \d{4}-\d\d-\d\d, what: \S", line): yield f"_data/lab.yml: each line under `log:` needs a date and then what, not: {line[:50]}"
    for name in re.findall(r"(?m)^  (?:post:|-) (/[\w-]+/)$", (ROOT / "_data/home.yml").read_text()):
        if not any(f"/{p.stem[11:]}/" == name for p in (ROOT / "_posts").glob("*.md")): yield f"_data/home.yml: there's no post at {name}"
    for t in types:
        if not (ROOT / f"_templates/{t}.md").is_file(): yield f"_data/types.yml: {t} has no starter in _templates/"
    beds = set(re.findall(r"(?m)^    was: (\S+)", cases))
    for f in sorted((ROOT / "_awarebyte").glob("*.md")):   # the attacks an episode goes with
        for a in re.findall(r"[\w-]+", (re.search(r"(?m)^attacks:([^#\n]*)", f.read_text()) or [0, ""])[1]):
            if a not in beds | ills: yield f"_awarebyte/{f.name}: attack {a} isn't a `was:` or a note in _data/cases.yml"
    yield from verdicts()
    yield from newspaper()
    for p in tracked():
        data = (ROOT / p).read_bytes()
        if p.suffix.lower() in BINARY:
            for what in photo_metadata(data): yield f"{p}: the picture still contains {what}"
            continue
        text = data.decode("utf-8", "replace")
        if p.name != "check-site.py":
            for n, line in enumerate(text.splitlines(), 1):
                for what, rx in LEAKS.items():
                    for m in re.finditer(rx, line, re.I):
                        if m.group(0).lower() not in FINE: yield f"{p}:{n}: looks like it contains: {what}"
        if p.parts[0] == "_data" or p.name == "_config.yml":
            for n, line in enumerate(text.splitlines(), 1):
                # GitHub's YAML reads a bare on/off/yes/no as true or false, even as a name
                if re.search(r"(?:^[\s-]*|[{,]\s*)(?:on|off|yes|no)\s*:(?:\s|$)", line.split(" #")[0], re.I) and not line.lstrip().startswith("#"):
                    yield f"{p}:{n}: on, off, yes and no can't be used as names in YAML"
        if p.suffix in (".css", ".scss") and p.name not in ("_retro.scss", "_variables.scss"):
            for n, line in enumerate(text.splitlines(), 1):
                for code in re.findall(r"#(?:D6D0E2|C9C4D6|5B5568|8B839C)\b", line, re.I): yield f"{p}:{n}: {code} is a window colour, so use its name from _sass/_retro.scss"
        if p.parts[0] == "_posts":
            meta = front_matter(text)
            for key in NEEDED:
                if not meta.get(key): yield f"{p}: no `{key}:`"
            if meta.get("volume") and meta["volume"] not in volumes: yield f"{p}: volume {meta['volume']} isn't in _data/volumes.yml"
            if meta.get("image") and not (ROOT / meta["image"].lstrip("/")).is_file(): yield f"{p}: image {meta['image']} doesn't exist"
            kind = meta.get("type")
            if kind and kind not in types: yield f"{p}: type {kind} isn't in _data/types.yml"
            if meta.get("desk") not in desks: yield f"{p}: `desk:` should be one from _data/desks.yml: {', '.join(sorted(desks))}"
            if not kind and not meta.get("series"): yield f"Note: {p} has no `type:`"
            if meta.get("label") and meta["label"] not in labels: yield f"{p}: label {meta['label']} isn't in _data/labels.yml"
            if meta.get("label") == "tested" and not meta.get("result"): yield f"{p}: labelled tested, so it needs a `result:`"
            if meta.get("updated") and meta["updated"] < meta.get("date", "")[:10]: yield f"{p}: `updated:` is earlier than `date:`"
            for n, line in enumerate(text.splitlines(), 1):
                if re.search(r"\bTODO\b|https://example\.com", line): yield f"{p}:{n}: still has something from the template to fill in"
            if "doe-corp" in meta.get("tags", ""):
                if not meta.get("phase"): yield f"{p}: lab posts need `phase:`"
                if not meta.get("result"): yield f"Note: {p} has no `result:` yet. Add it when there is one"

# ---- built site ----
class Page(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(); self.ids, self.links, self.noalt, self.twice, self.json, self.meta, self.title, self._in = set(), [], [], [], [], {}, "", None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids: self.twice.append(a["id"])
            self.ids.add(a["id"])
        if tag == "a" and a.get("name"): self.ids.add(a["name"])
        for key in ("href", "src", "data-file"):
            if a.get(key) and not (tag == "link" and a.get("rel") in ("preconnect", "dns-prefetch")): self.links.append(a[key])
        for part in (a.get("srcset") or "").split(","):
            if part.strip(): self.links.append(part.split()[0])
        if tag == "img" and "alt" not in a: self.noalt.append(a.get("src", "?"))
        if tag == "meta": self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "title": self._in = "title"
        if tag == "script" and a.get("type") in ("application/json", "application/ld+json"): self._in = "json"; self.json.append("")
    def handle_data(self, data):
        if self._in == "title": self.title += data
        elif self._in == "json": self.json[-1] += data
    def handle_endtag(self, tag):
        if tag in ("title", "script"): self._in = None

def floor_plan(site):
    """Doe Corp HQ's plan: every link, room and piece of kit it names has to exist."""
    try: plan = json.loads((site / "doe-corp-hq/plan.json").read_text())
    except (OSError, ValueError) as e: yield None, f"the floor plan is missing or broken ({e})"; return
    hq = plan["hq"]; places = hq["rooms"] + hq["equipment"]; ids = {p["id"] for p in places}
    for p in [hq["overview"], *places, *hq["views"]]:
        for l in p.get("links") or []: yield l["url"], None
        if p.get("label") and p["label"] not in plan["labels"]: yield None, f"{p['name']} has label {p['label']}, which isn't in _data/labels.yml"
        if p.get("network") and p["network"] not in hq["networks"]: yield None, f"{p['name']} is on {p['network']}, which isn't a network"
        for k in p.get("kit") or []:
            if k not in plan["kit"]: yield None, f"{p['name']} uses kit {k}, which isn't in _data/hardware.yml"
    steps = [s for v in hq["views"] for s in v.get("steps") or []]
    for i in [i for beat in hq["tour"] for i in beat] + [i for r in hq["rules"] for i in r["draw"]] + [s[k] for s in steps for k in ("from", "to", "via") if s.get(k)]:
        if i not in ids: yield None, f"nothing in the building is called {i}"
    # the technical panels: nothing drawn or claimed without a record behind it
    rec = plan["records"]; refs = lambda k, key="ref": {r[key] for r in rec[k]}; rules = {r["ref"]: r for r in rec["policies"]}
    for r in hq["rules"] + hq["denies"]:
        if r["fw"] not in rules: yield None, f"the building has rule {r['fw']}, which isn't in _data/policies.yml"; continue
        if r.get("ports") and r["ports"] != "admin" and set(re.findall(r"\d+", r["ports"])) != set(re.findall(r"\d+", rules[r["fw"]]["service"])): yield None, f"{r['fw']} has different ports in _data/hq.yml and _data/policies.yml"
        if r.get("ports") == "admin" and set(re.findall(r"\d+", hq["admin_ports"])) != set(re.findall(r"\d+", rules[r["fw"]]["service"])): yield None, f"{r['fw']} doesn't match admin_ports in _data/hq.yml"
    for i, n in hq["networks"].items():
        for a in n.get("assets") or []:
            if a.get("kit") and a["kit"] not in plan["kit"] or not a.get("kit") and a.get("label") not in plan["labels"]: yield None, f"{i} has an asset without a real kit id or label: {a}"
        for t in n.get("telemetry") or []:
            if t not in refs("telemetry", "id"): yield None, f"{i} lists telemetry {t}, which isn't in _data/telemetry.yml"
        for t in n.get("tests") or []:
            if t not in refs("validations"): yield None, f"{i} lists {t}, which isn't in _data/validations.yml"
        if re.search(r"\b\d{1,3}(?:\.\d{1,3}){3}\b", json.dumps(n)): yield None, f"{i} has a network address in it, and this file is public"
    for s in steps:
        if s.get("label") not in plan["labels"]: yield None, f"a Log Trail step needs a label: {s['text']}"
    for a in hq.get("attacks") or []:
        if a["case"] not in refs("cases"): yield None, f"{a['case']} is drawn as an attack, but it isn't a tested case"
        if a["design"]["fw"] not in rules: yield None, f"{a['case']} uses {a['design']['fw']}, which isn't in _data/policies.yml"
        for i in [a["target"], *a["ran"]["draw"], *a["design"]["draw"]]:
            if i not in ids: yield None, f"{a['case']} goes through {i}, which isn't in the building"
    # the staff files: everyone, everything and every label they name has to exist too
    staff = plan["staff"]; who = {p["id"] for p in staff["people"]}; support = staff.get("support") or []; rows = [*staff["sign_in"], *staff["apps"].values(), *staff["controls"].values(), *staff["incidents"], *plan["files"]]
    for r in rows:
        name = r.get("name") or r["title"]
        if r.get("url"): yield r["url"], None
        if r.get("label") and r["label"] not in plan["labels"]: yield None, f"{name} (staff files) has label {r['label']}, which isn't in _data/labels.yml"
        for i in r.get("staff") or []:
            if i not in who: yield None, f"{name} (staff files) names {i}, who isn't in _data/staff.yml"
    for i in [i for talk in staff["conversations"] + (staff.get("rarely") or []) for i, _ in talk] + [i for p in support for i, _ in p["remarks"]] + [c["id"] for p in staff["people"] for c in p.get("colleagues") or []]:
        if i not in who: yield None, f"{i} isn't in _data/staff.yml"
    for p in staff["people"]:
        if " " in p["name"] or p.get("surname") == "Doe": yield None, f"{p['name']} (staff files): `name` is a first name on its own, and nobody's surname is Doe"
    for p in support:
        if p["id"] in who: yield None, f"{p['name']} is in _data/staff.yml twice"
        if any(not 1 <= n <= 10 for n in p["ratings"].values()): yield None, f"{p['name']} (staff files) has a rating that isn't from 1 to 10"
    for p in staff["people"]:
        if gone := [k for k in ("look", "biography", "quote", "strengths", "quirks", "security", "dialogue") if not p.get(k)]: yield None, f"{p['name']} (staff files) needs {', '.join(gone)}"
        if len(p.get("traits") or []) != 3 or any(not 0 <= t["value"] <= 100 for t in p["traits"]): yield None, f"{p['name']} (staff files) should have three traits, from 0 to 100"
    for p in staff["people"] + support:
        if p["room"] not in ids: yield None, f"{p['name']} (staff files) works in {p['room']}, which isn't in the building"
        for kind in ("apps", "controls"):
            for i in p["access"][kind] if "access" in p else p.get(kind) or []:
                if i not in staff[kind]: yield None, f"{p['name']} (staff files): {i} isn't under {kind}: in _data/staff.yml"
        for size in ("", "-small"):
            if not (site / f"doe-corp-hq/staff/{p['id']}{size}.webp").is_file(): yield None, f"{p['name']} has no portrait at doe-corp-hq/staff/{p['id']}{size}.webp"

def janes_office(site):
    """Jane's Office: every object has its words, and every link and book goes somewhere."""
    try: d = json.loads((site / "doe-corp-hq/small/shelves.json").read_text()); page = (site / "doe-corp-hq/small/index.html").read_text()
    except (OSError, ValueError) as e: yield None, f"the shelves are missing or broken ({e})"; return
    drawn = set(re.findall(r"\{id:'([a-z]+)',at:", page)); said = {p["id"] for p in d["places"]}
    for i in sorted(drawn ^ said): yield None, f"{i} is in {'the room but not _data/janes_office.yml' if i in drawn else '_data/janes_office.yml but not the room'}"
    for p in d["places"]:
        if p.get("go"): yield p["go"][1], None
        if p["shows"] not in (None, "writing", "research", "cases", "awareness", "verdicts", "books"): yield None, f"{p['name']} shows {p['shows']}, which isn't a list"
        for i in p["items"]: yield i["url"], None
    for m in d["milestones"]:
        if not (m["date"] and m["title"] and m["url"]): yield None, f"a milestone needs a date, a title and a url that proves it ({m['title']})"
        else: yield m["url"], None
    for y in d["archive"]:
        if not y["label"]: yield None, "a year in _data/archive.yml has no label"
        for f in y["files"]:
            if f.get("image") and not f.get("alt"): yield None, f"{f['file']} on the disk has a picture and no alt text"
            for k in ("url", "image"):
                if f.get(k): yield f[k], None
    try: board = json.loads((site / "doe-corp-hq/small/noticeboard.json").read_text())["posters"]
    except (OSError, ValueError, KeyError) as e: yield None, f"the noticeboard is missing or broken ({e})"; return
    for k in ("id", "number"):
        if len({p[k] for p in board}) != len(board): yield None, f"two posters share the same {k}"
    for p in board:
        for k in ("title", "line", "points", "reviewed", "date"):
            if not p[k]: yield None, f"poster {p['id']} has no {k}"
        if p["retired"] and not p["why"]: yield None, f"poster {p['id']} is retired, but doesn't say why"
        for u in (p["preview"], p["png"], p["pdf"], *(r["url"] for r in p["related"])): yield u, None

class Anything:
    def __contains__(self, _): return True

def private_guide(name):
    """The guides are private, so GitHub can't compare them with the site. On the computer they're kept on, this still does."""
    p = pathlib.Path.home() / "janedoessecurity/awarebyte/guides" / name
    return p.read_text() if p.is_file() else Anything()

SOUNDS = ("sting", "alert", "mail", "click", "key", "question", "mug", "printer", "step", "end", "open", "close", "steps", "kettle", "printing", "jam", "switch", "ping", "ring")   # made by the small office's sound, in small.html
LIGHTS_SMALL = ("rain", "morning", "day", "afternoon", "sunny", "bright", "golden", "autumn", "spring", "late", "evening", "winter", "christmas", "christmas-dark", "november", "dawn", "incident")
MOODS = {"neutral", "happy", "amused", "curious", "concerned", "sheepish", "surprised", "tired", "confused", "frustrated", "disbelief", "focused", "disappointed", "relieved", "fond"}; OWN = {"jane": "keen", "alan": "pitch", "viktor": "deadpan", "clive": "sceptical", "barbara": "disapproving", "kay": "mischief"}   # the faces in awarebyte/faces/

def episodes(site):
    """AwareByte: every person, room, mark, object and state an episode names has to exist, and a published one has to be finished."""
    shown = set().union(*(json.loads((site / f"doe-corp-hq/art/{n}.json").read_text())["sprites"] for n in ("sprites", "cast"))); plan = json.loads((site / "doe-corp-hq/plan.json").read_text())["hq"]
    rooms = {r["id"] for r in plan["rooms"]}; things = {f.get("id") or f["is"] for r in plan["rooms"] for f in r.get("furniture") or []}; listed = (site / "sitemap.xml").read_text() if (site / "sitemap.xml").is_file() else ""
    guide = private_guide("AWAREBYTE_SCENE_GUIDE.md"); seen = set(); office = set(json.loads((site / "doe-corp-hq/small/art/office.json").read_text())["sprites"])
    try: flack_data = json.loads((site / "flack/data.json").read_text())
    except (OSError, ValueError): flack_data = None   # flack() reports it
    for f in sorted((site / "awarebyte").glob("*/index.html")):
        m = re.search(r'<script type="application/json" id="ab-data">(.*?)</script>', f.read_text(), re.S)
        if not m: continue
        try: ep = json.loads(m[1])
        except ValueError: continue   # broken JSON is reported with the rest of the page
        at = f"_awarebyte/{ep['id']}.md"; spots, objects, cameras, live = ep["spots"], ep["objects"], ep["cameras"], ep["status"] == "published"; small = ep.get("set") == "small"; rooms = set(ep.get("locations") or {}) if small else {r["id"] for r in plan["rooms"]}; people = set(ep["people"]) | set(ep["guests"] or {}) | (set(flack_data["workspace"]["guests"]) if flack_data else set()); chats = set(ep["chats"] or {}) | ({c["id"] for c in flack_data["workspace"]["chats"]} if flack_data else set())
        if (small, True) not in seen:   # the marks and objects every episode on this set uses
            seen.add((small, True)); near = {}
            for a, s in spots.items():
                if f"`{a}`" not in guide: yield f"AWAREBYTE_SCENE_GUIDE.md doesn't mention the mark {a}"
                for b in s.get("to") or []:
                    if b not in spots: yield f"_data/awarebyte.yml: {a} leads to {b}, which isn't a mark"
                    near.setdefault(a, set()).add(b); near.setdefault(b, set()).add(a)
            reach, todo = set(), ["kay-desk"]
            while todo:
                k = todo.pop()
                if k not in reach: reach.add(k); todo += near.get(k, ())
            for a in spots.keys() - reach:
                if not small: yield f"_data/awarebyte.yml: nobody can walk to {a}"   # in the small office people find their own way
            for p in ep["people"]:
                if f"{p}-desk" not in spots: yield f"_data/awarebyte.yml: {p} has no mark called {p}-desk"
            for r in rooms:
                if f"`{r}`" not in guide: yield f"AWAREBYTE_SCENE_GUIDE.md doesn't mention the room {r}"
            for c, d in cameras.items():
                if f"`{c}`" not in guide: yield f"AWAREBYTE_SCENE_GUIDE.md doesn't mention the camera {c}"
                if d.get("room") and d["room"] not in rooms: yield f"_data/awarebyte.yml: the camera {c} looks at {d['room']}, which isn't a room"
            for o, d in objects.items():
                if not small and d["room"] not in rooms: yield f"_data/awarebyte.yml: {o} is in {d['room']}, which isn't a room"
                for s, v in d["states"].items():
                    if f"`{s}`" not in guide or f"`{o}`" not in guide: yield f"AWAREBYTE_SCENE_GUIDE.md doesn't mention {o}: {s}"
                    for art in [v.get("art"), v.get("screen"), (v.get("add") or {}).get("art"), *(v.get("swap") or {}), *(v.get("swap") or {}).values()]:
                        if art and art not in (office if small else shown): yield f"_data/awarebyte.yml: {o} ({s}) uses the drawing {art}, which hasn't been made"
                    if not small and (v.get("art") or v.get("is")) and o not in things: yield f"_data/awarebyte.yml: {o} isn't furniture in _data/hq.yml, so its drawing can't be swapped"
        def named(who, where):
            if who not in people: yield f"{at}: {where} names {who}, who isn't in _data/staff.yml or `guests:`"
        def stood(m, where):
            if m not in spots: yield f"{at}: {where} uses the mark {m}, which isn't in _data/awarebyte.yml"
        def state(o, s, where):
            if o not in objects: yield f"{at}: {where} uses the object {o}, which isn't in _data/awarebyte.yml"
            elif s not in objects[o]["states"]: yield f"{at}: {where}: {o} has no state called {s}. It can be {', '.join(objects[o]['states'])}"
        def shot(c, where):
            c = c if isinstance(c, dict) else {"size": c}
            if c.get("size", c.get("camera")) in cameras: return
            sizes = ("office", "wide", "medium", "close", "closer", "object") if small else ("close", "medium", "wide", "building")
            if c.get("size", c.get("camera")) not in sizes: yield f"{at}: {where}: camera is {', '.join(sizes)}, or one of the names under cameras: in _data/awarebyte.yml"
            if c.get("room") and c["room"] not in rooms: yield f"{at}: {where}: there's no room called {c['room']}"
            for who in ([c["of"]] if isinstance(c.get("of"), str) else c.get("of") or []) + ([c["follow"]] if c.get("follow") else []): yield from named(who, where)
        def steps(lines, where, pos, deep=False):
            total = 0
            for n, l in enumerate(lines or [], 1):
                w = f"{where}, step {n}"; kinds = [k for k in ("speaker", "action", "caption", "pause", "sound", "camera", "show", "turn", "effects", "object", "place", "hide", "move", "decision", "flack", "authur", "react", "hold_mug", "cut", "light", "card") if k in l]
                if l.get("over") and (l.get("cut") in (None, "none", l["over"]) or not isinstance(l["cut"], str) or not (site / f"awarebyte/shots/{l['over']}-behind.webp").is_file()): wrong.append(f"{at}: {w}: `over:` goes with a close shot of one other person, and needs awarebyte/shots/{l['over']}-behind.webp")
                if l.get("frame") not in (None, "near"): wrong.append(f"{at}: {w}: `frame:` can only be near")
                if len(kinds) != 1: wrong.append(f"{at}: {w} should do one thing, and does {' and '.join(kinds) or 'nothing the player knows'}"); continue
                k = kinds[0]
                if l.get("mood") or k == "react":
                    who, m = l.get("speaker") or l.get("react"), l.get("mood") or "neutral"
                    if k == "react": wrong.extend(named(who, w))
                    if small and m not in MOODS | {OWN.get(who)}: wrong.append(f"{at}: {w}: {who} has no mood called {m}. It can be {', '.join(sorted(MOODS))}" + (f" or {OWN[who]}" if who in OWN else ""))
                    elif small and who in OWN and not (site / f"awarebyte/faces/{who}-{m}.webp").is_file(): wrong.append(f"{at}: {w}: there's no picture awarebyte/faces/{who}-{m}.webp")
                if k == "hold_mug": wrong.extend(named(l["hold_mug"], w))
                if k == "speaker":
                    wrong.extend(named(l["speaker"], w))
                    if not l.get("text"): wrong.append(f"{at}: {w} has nobody's words in it: add `text:`")
                m2 = pos.setdefault("moods", {}); shot2 = pos.setdefault("shot", [])
                if k in ("speaker", "react"): m2[l[k]] = l.get("mood") or "neutral"
                if k == "camera" or (k == "show" and l["show"] != "none"): shot2[:] = []
                if k == "cut": shot2[:] = [] if l["cut"] == "none" else [l["cut"]] if isinstance(l["cut"], str) else l["cut"]; [wrong.extend(named(x, w)) for x in shot2]
                if k in ("cut", "speaker", "react"): wrong.extend(f"{at}: {w}: {x} is in a close shot looking {m2.get(x, 'neutral')}, and there's no awarebyte/shots/{x}-{m2.get(x, 'neutral')}.webp" for x in shot2 if not (site / f"awarebyte/shots/{x}-{m2.get(x, 'neutral')}.webp").is_file())
                if k == "speaker" and l.get("ms"): total += l["ms"] + 110 + (l.get("hold") or 0)
                elif k == "speaker" or k == "action" and l.get("wait") is not False: total += 900 + len(l.get("text") or l.get("action") or "") * 60 + (l.get("hold") or 0)
                if k == "caption" and l.get("wait") is not False: total += 2600
                if k == "pause": total += l["pause"]
                if k == "card": total += l.get("ms") or 3200 + len(" ".join(l["card"] if isinstance(l["card"], list) else [l["card"]])) * 55
                if k == "light" and l["light"] not in LIGHTS_SMALL: wrong.append(f"{at}: {w}: there's no light called {l['light']}")
                if k == "sound" and l["sound"] not in SOUNDS: wrong.append(f"{at}: {w}: there's no sound called {l['sound']}. There's {', '.join(SOUNDS)}")
                if k == "camera": wrong.extend(shot(l["camera"] if isinstance(l["camera"], dict) else l, w))
                if k == "object": wrong.extend(state(l["object"], l.get("state"), w))
                if k in ("turn", "place", "hide", "move"): wrong.extend(named(l[k], w))
                if k == "turn" and l.get("face") not in ("ne", "se", "sw", "nw"): wrong.append(f"{at}: {w}: face is ne, se, sw or nw")
                if k in ("place", "move"):
                    bad = list(stood(l.get("to"), w)); wrong.extend(bad)
                    if not bad and k == "move" and l.get("wait") is not False and pos.get(l["move"]) in spots: a, b = spots[pos[l["move"]]]["at"], spots[l["to"]]["at"]; total += (abs(a[0] - b[0]) + abs(a[1] - b[1])) / (0.8 if small else 1.9) / (l.get("speed") or 1) * 1000
                    pos[l[k]] = l.get("to")
                if k == "show":
                    if l["show"] not in ("email", "document", "picture", "keys", "chat", "phone", "notice", "certificate", "none"): wrong.append(f"{at}: {w} shows {l['show']}, which the player can't draw")
                    elif l["show"] not in ("none", "email", "chat") and not l.get("alt"): wrong.append(f"{at}: {w} shows something, so it needs `alt:` for people who can't see it")
                    for m2 in l.get("lines") or []: wrong.extend(named(m2.get("from"), w))
                    if re.search(r"https?://|www\.", json.dumps(l)): wrong.append(f"{at}: {w} has a web address in it. Pretend screens use made-up names and no links")
                if k == "flack":
                    f = l["flack"]; t = l.get("text"); says = f in ("message", "reply", "notify", "warning", "system")
                    if f not in FLACK_STEPS: wrong.append(f"{at}: {w}: Flack can't {f}. It can {', '.join(FLACK_STEPS)}"); continue
                    if says and not t: wrong.append(f"{at}: {w} needs `text:`")
                    if f in ("message", "reply", "typing", "react", "status", "join", "notify") and l.get("from") != "flackbot": wrong.extend(named(l.get("from"), w))
                    if (f == "open" or l.get("chat")) and l.get("chat") not in chats: wrong.append(f"{at}: {w} opens the conversation {l.get('chat')}, which isn't in _data/flack.yml or `chats:`")
                    if f == "react" and not l.get("emoji"): wrong.append(f"{at}: {w} needs `emoji:`")
                    if f == "open": pos["flack"] = True
                    elif f in ("close", "minimise"): pos.pop("flack", None)
                    elif f not in ("notify", "status") and not deep and "flack" not in pos: wrong.append(f"{at}: {w} happens in Flack, so open it first with flack: open")
                    if re.search(r"https?://|www\.", json.dumps(l)): wrong.append(f"{at}: {w} has a web address in it. Links in Flack are made up")
                    total += (l.get("for") or 1800) if f == "typing" else 900 + len(t) * 60 if t else 2600 if f in ("join", "report") else 0; total += l.get("hold") or 0
                if k == "authur":
                    f = l["authur"]; t = l.get("text") or ""; total += (900 + len(t) * 60 if t else 0) + (l.get("hold") or 0)
                    if f not in AUTHUR_STEPS: wrong.append(f"{at}: {w}: AUTHur can't {f}. It can {', '.join(AUTHUR_STEPS)}"); continue
                    if f != "close" and l.get("who") not in ep["people"]: wrong.append(f"{at}: {w} looks up {l.get('who')}, who isn't in _data/staff.yml")
                    if f != "close" and not l.get("alt"): wrong.append(f"{at}: {w} shows something, so it needs `alt:` for people who can't see it")
                    if f in ("signin", "review", "request") and not t: wrong.append(f"{at}: {w} needs `text:`")
                    if l.get("page") not in (None, "overview", "authentication", "applications", "groups"): wrong.append(f"{at}: {w}: page is overview, authentication, applications or groups")
                if k == "decision":
                    used.append(l["decision"]); total += 15000
                    if deep or l["decision"] not in (ep["decisions"] or {}): wrong.append(f"{at}: {w} asks {l['decision']}, which isn't under `decisions:`")
            return total
        wrong, used, length, ids = [], [], (32750 if ep.get("special") else 29000) if small else 7400, []   # the opening and the ending
        for p in ep["cast"] or []: wrong.extend(named(p, "`cast:`"))
        for s in ep["scenes"] or []:
            w = f"scene {s.get('id')}"; ids.append(s.get("id")); pos = {p: f"{p}-desk" for p in ep["people"]}
            if s.get("room") not in rooms: wrong.append(f"{at}: {w} is in {s.get('room')}, which isn't {'a place under small: locations: in _data/awarebyte.yml' if small else 'a room in _data/hq.yml'}")
            for p, m2 in (s.get("cast") or {}).items():
                wrong.extend(named(p, w)); wrong.extend([] if m2 == "away" else stood(m2, w)); pos[p] = m2
            for o, v in (s.get("objects") or {}).items(): wrong.extend(state(o, v, w))
            if s.get("camera"): wrong.extend(shot(s["camera"], w))
            lights = LIGHTS_SMALL if small else ("day", "morning", "rain", "golden", "late")
            for lt in (s.get("light"), ep.get("light")):
                if lt and lt not in lights: wrong.append(f"{at}: {w}: light is {', '.join(lights)}")
            length += 250 + steps(s.get("dialogue"), w, pos)
        if len(set(ids)) != len(ids): wrong.append(f"{at}: two scenes have the same id")
        for name, q in (ep["decisions"] or {}).items():
            if name not in used: wrong.append(f"{at}: nothing asks the question {name}")
            if sum(bool(a.get("correct")) for a in q["answers"]) != 1: wrong.append(f"{at}: {name} needs exactly one answer with `correct: true`")
            for n, a in enumerate(q["answers"], 1):
                if not a.get("feedback"): wrong.append(f"{at}: {name}, answer {n} has no feedback")
                steps(a.get("then"), f"{name}, answer {n}", {}, True)
        for key in ("happened", "matters", "do"):
            if not (ep["summary"] or {}).get(key): wrong.append(f"{at}: the summary has no `{key}:`")
        for key in ("topic", "objective", "remember"):
            if not ep.get(key): wrong.append(f"{at} has no `{key}:`")
        unfinished = "TODO" in m[1]; public = f"/awarebyte/{ep['id']}/" in listed
        if (live or not unfinished) and abs(length / 60000 - (ep["duration"] or 0)) > .75: wrong.append(f"{at}: `duration:` says {ep['duration']}, but it plays for about {length / 60000:.1f} minutes")
        if ep["status"] not in ("draft", "published"): wrong.append(f"{at}: status is draft or published")
        if live and unfinished: wrong.append(f"{at} is published and still has a TODO")
        if live and not ep["reviewed"]: wrong.append(f"{at} is published, so it needs `reviewed:`, the date you last checked its advice")
        if live != public: wrong.append(f"{at} is {'published, so it needs `sitemap: true`' if live else 'a draft, so take out `sitemap: true`'}")
        yield from wrong
        if not live: yield f"Note: {at} is a draft{' with a TODO in it' if unfinished else ''}. It plays for about {length / 60000:.1f} minutes"

FLACK_STEPS = ("open", "close", "minimise", "message", "reply", "typing", "react", "status", "system", "join", "report", "warning", "notify")

def flack(site):
    """Flack: everyone who speaks, every channel mentioned and every reaction has to exist, and the numbers have to add up."""
    at = "_data/flack.yml"; code = (site / "flack/flack.js").read_text(); drawn = set(re.findall(r"(?m)^    '?([a-z-]+)'?: \['", code[code.index("const REACT"):code.index("function emote")]))
    try: d = json.loads((site / "flack/data.json").read_text())
    except (OSError, ValueError) as e: yield f"flack/data.json is missing or broken ({e})"; return
    w = d["workspace"]; staff = {p["id"] for p in d["staff"]}; people = staff | set(w["guests"] or {}) | {"flackbot"}; ids = [c["id"] for c in w["chats"]]; names = {c.get("name") for c in w["chats"]}
    for i in {i for i in ids if ids.count(i) > 1}: yield f"{at}: two conversations are called {i}"
    if set(w["people"]) != staff: yield f"{at}: `people:` should have a status for each of the staff, and nobody else"
    for p, ss in w["people"].items():
        for s in ss:
            if s.get("presence") not in ("online", "away", "busy", "offline") or not s.get("text"): yield f"{at}: {p} has a status that needs `text:` and a presence of online, away, busy or offline"
    if re.search(r"https?://|www\.", json.dumps(w)): yield f"{at} has a web address in it. Links in Flack are made up and go nowhere"
    for c in w["chats"]:
        name = f"{at}: {c['id']}"
        if bool(c.get("name")) == bool(c.get("with")): yield f"{name} needs a `name:` if it's a channel, or `with:` if it's direct messages"
        if c.get("name") and c["name"] != c["id"]: yield f"{name}: a channel's id and name have to match, so links to it work"
        if c.get("name") and not c.get("about"): yield f"{name} has no `about:`"
        if (c.get("unread") or 0) > len(c["messages"]): yield f"{name} has more unread messages than messages"
        for p in [*(c.get("with") or []), *(c.get("members") or []), *([c["typing"]] if c.get("typing") else [])]:
            if p not in people: yield f"{name} names {p}, who isn't in _data/staff.yml or `guests:`"
        if not c["messages"]: yield f"{name} has no messages"; continue
        if not c["messages"][0].get("day"): yield f"{name}: the first message needs a `day:`"
        last = ""
        for n, m in enumerate([m for x in c["messages"] for m in [x, *({**r, "reply": 1} for r in x.get("replies") or [])]], 1):
            where = f"{name}, message {n}"; text = m.get("system") or m.get("text") or ""; private = c.get("members") or c.get("with")
            if not text: yield f"{where} has no words"
            if not m.get("system") and m.get("from") not in people: yield f"{where} is from {m.get('from')}, who isn't in _data/staff.yml or `guests:`"
            elif private and not m.get("system") and m["from"] not in [*private, "flackbot"]: yield f"{where} is from {m['from']}, who isn't in this conversation"
            if not re.fullmatch(r"[0-2]\d:[0-5]\d", str(m.get("at"))): yield f'{where} needs a time with quotes, like at: "09:01"'
            elif not m.get("reply"):
                if m.get("day"): last = ""
                if m["at"] < last: yield f"{where} is earlier than the one before it"
                last = m["at"]
            for e, who in (m.get("react") or {}).items():
                if e not in drawn: yield f"{where} has the reaction {e}. It can be {', '.join(sorted(drawn))}"
                for p in who:
                    if p not in people: yield f"{where} has a reaction from {p}, who isn't in _data/staff.yml"
            if m.get("notify") not in (None, "all", "direct", "mention"): yield f"{where}: `notify:` is all, direct or mention"
            for ch in re.findall(r"(?<!\w)#([a-z][\w-]*)", text):
                if ch not in names: yield f"{where} mentions #{ch}, which doesn't exist"
    guide = private_guide("FLACK_GUIDE.md")
    for s in (*FLACK_STEPS, *drawn):
        if f"`{s}`" not in guide and f"flack: {s}" not in guide: yield f"FLACK_GUIDE.md doesn't mention {s}"
    for f in site.rglob("*.html"):
        for i in re.findall(r'data-flack="([^"]*)"', f.read_text()):
            if i not in ids: yield f"/{f.relative_to(site).parent}/: shows the Flack conversation {i}, which isn't in {at}"

AUTHUR_STEPS = ("open", "portal", "signin", "review", "request", "close")

def authur(site):
    """AUTHur: every group, role, rule and person has to exist, nothing secret can be in it, and lab snapshots have to match their evidence."""
    at = "_data/authur.yml"
    try: d = json.loads((site / "authur/data.json").read_text())
    except (OSError, ValueError) as e: yield f"authur/data.json is missing or broken ({e})"; return
    w = d["iam"]; staff = {p["id"]: p for p in d["staff"]}; apps, groups = w["applications"], w["groups"]; guide = private_guide("AUTHUR_GUIDE.md")
    def role(a, r, where):
        if a not in apps: yield f"{at}: {where} uses the application {a}, which doesn't exist"
        elif r not in apps[a]["roles"]: yield f"{at}: {where} gives {a} the role {r}. It can be {', '.join(apps[a]['roles'])}"
    if set(w["identities"]) != set(staff): yield f"{at}: `identities:` should have each of the staff, and nobody else"
    for p in d["staff"]:
        for g in p["groups"]:
            if g not in groups: yield f"_data/staff.yml: {p['name']} is in the group {g}, which isn't in {at}"
    for g, v in groups.items():
        for a, r in v["grants"].items(): yield from role(a, r, f"the group {g}")
    for s in w["separation"]:
        for a, r in s["roles"]: yield from role(a, r, s["name"])
    for a, v in apps.items():
        if v.get("owner") not in staff: yield f"{at}: {a} is owned by {v.get('owner')}, who isn't in _data/staff.yml"
        if v.get("policy") not in w["policies"]: yield f"{at}: {a} has the sign-in rule {v.get('policy')}, which doesn't exist"
        if v.get("lab") and v["lab"] not in d["lab"]["apps"]: yield f"{at}: {a} stands for {v['lab']}, which isn't under apps: in _data/staff.yml"
        if v.get("open") not in (None, "flack", "personnel"): yield f"{at}: {a}: `open:` is flack or personnel"
        if a not in ("flack", "authur") and not (site / f"authur/icons/{a}.svg").is_file(): yield f"{at}: {a} has no icon at authur/icons/{a}.svg"
    for i, v in w["identities"].items():
        name = f"{at}: {i}"
        for key, ok in (("status", ("active", "suspended", "disabled", "pending", "unknown")), ("mfa", ("enrolled", "not-enrolled", "unknown"))):
            if v.get(key) not in (None, *ok): yield f"{name}: `{key}:` is {', '.join(ok)}"
        if v.get("review") and v["review"].get("state") not in ("reviewed", "required", "overdue", "not-assessed"): yield f"{name}: the review's `state:` is reviewed, required, overdue or not-assessed"
        if v.get("policy") not in (None, *w["policies"]): yield f"{name} has the sign-in rule {v['policy']}, which doesn't exist"
        methods, used = v.get("methods") or [], (v.get("last_sign_in") or {}).get("used") or []
        for m in [*methods, *used]:
            if m not in w["methods"]: yield f"{name} uses {m}, which isn't a way to sign in"
        for m in used:
            if m not in methods: yield f"{name} signed in with {m}, and isn't registered for it"
        if v.get("mfa") == "not-enrolled" and set(methods) - {"password"}: yield f"{name} isn't enrolled, but has a second way to sign in"
        if v.get("mfa") == "enrolled" and not set(methods) - {"password"}: yield f"{name} is enrolled, but only has a password"
        for g in v.get("direct") or []:
            yield from role(g.get("app"), g.get("role"), i)
            if not g.get("why"): yield f"{name} was given {g.get('app')} directly, so it needs `why:`"
        for e in v.get("events") or []:
            if e.get("kind") not in ("signed-in", "failed", "status", "method", "access"): yield f"{name} has an event of the kind {e.get('kind')}"
            if not re.fullmatch(r"(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, [0-2]\d:[0-5]\d", str(e.get("when"))): yield f'{name}: an event needs a day and a time, like "Tuesday, 08:51"'
    text = json.dumps(w, ensure_ascii=False)
    for what, rx in {"a token": r"eyJ[\w-]{10,}", "a hash or key": r"\b[0-9a-fA-F]{32,}\b", "a network address": r"\b\d{1,3}(?:\.\d{1,3}){3}\b", "an email address": r"[\w.]+@[\w-]+\.\w+", "a secret": r"(?i)(client_secret|recovery code|private key)\W*[:=]", "the name written wrongly": r"\b(?:Authur|AUTHUR|AuthUr)\b"}.items():
        if m := re.search(rx, text): yield f"{at} looks like it contains {what}: {m[0][:20]}"
    for s in w["snapshots"]:
        f = site / s["file"].lstrip("/"); said = [(r["name"], *e) for r in s["runs"] for e in r["events"]]
        if not f.is_file(): yield f"{at}: {s['evidence']} points at {s['file']}, which doesn't exist"; continue
        real = [(e["run"], e["seconds"], e["user"], e.get("error") or e["type"]) for e in map(json.loads, f.read_text().splitlines())]
        if said != real: yield f"{at}: the events for {s['evidence']} aren't the same as its evidence file"
        for e in {e[3] for e in said} - set(s["words"]): yield f"{at}: {s['evidence']} has no words for {e}"
    for s in AUTHUR_STEPS:
        if f"authur: {s}" not in guide: yield f"AUTHUR_GUIDE.md doesn't mention {s}"

def canary(site):
    """Barry: the real device's status has to mean something here, he has to be drawn and in the building, and nothing from a real network can be in his data."""
    at = "_data/canary.yml"
    try: d = json.loads((site / "canary/data.json").read_text()); plan = json.loads((site / "doe-corp-hq/plan.json").read_text()); drawn = json.loads((site / "canary/sprites.json").read_text())["sprites"]
    except (OSError, ValueError) as e: yield f"canary/data.json or its drawings are missing or broken ({e})"; return
    c = d["canary"]; guide = private_guide("BARRY_GUIDE.md"); looks = ("monitoring", "maintenance", "offline")
    if d["status"] not in c["deployments"]: yield f"_data/hardware.yml: the canary's status is {d['status']}. {at} knows {', '.join(c['deployments'])}"
    for k, v in c["deployments"].items():
        if v.get("look") not in looks or not v.get("word") or not v.get("lines"): yield f"{at}: {k} needs a word, some lines and a look ({', '.join(looks)})"
        if f"`{k}`" not in guide: yield f"BARRY_GUIDE.md doesn't mention {k}"
    for e in c["events"]:
        if not all(e.get(k) for k in ("event", "source", "service")): yield f"{at}: {e.get('event', 'an event')} needs event, source and service"
        if not str(e.get("source")).startswith("DOCORP-"): yield f"{at}: {e.get('source')} should be a made-up name that starts DOCORP-"
    if c["mode"] != "Simulation": yield f"{at}: mode has to stay Simulation. This site never shows real monitoring"
    if not any(o["is"] == "canary" for r in plan["hq"]["rooms"] for o in r.get("furniture") or []): yield "_data/hq.yml: Barry's cage isn't in any room"
    if len(drawn) != 19 or not (site / "canary/sprites.webp").is_file(): yield "canary/ should have 19 drawings. Run art/canary.sh"
    for text in re.findall(r'"((?:[^"\\\\]|\\\\.)*)"', json.dumps(c)):
        if re.search(r"\b\d{1,3}(?:\.\d{1,3}){3}\b|\b(?:[0-9a-fA-F]{2}:){5}[0-9a-fA-F]{2}\b|@[\w-]+\.|\bVLAN \d", text): yield f"{at}: {text[:60]!r} looks like a real network detail"

def records(site):
    """The lab's numbered records: they point at real things, agree with each other, and claim nothing without evidence."""
    try: d = json.loads((site / "lab/records.json").read_text())
    except (OSError, ValueError) as e: yield f"lab/records.json is missing or broken ({e})"; return
    labels, checks = d["labels"], d["checks"]; proof = {e["ref"] for e in d["evidence"] if e.get("approved")}; tested = {e["ref"] for e in d["evidence"] if e.get("approved") and e["label"] == "tested"}
    cases = {c["ref"]: c for c in d["cases"]}; logs = {t["id"] for t in d["telemetry"]}; home = lambda kind: {r["ref"] for r in d[kind]}
    known = proof | set(cases) | home("detections") | home("validations") | home("decisions") | home("policies") | home("exercises")
    need = {"detections": ("DR", "name version label check objective hypothesis attack source events fields logic expected false_positives limitations"), "validations": ("CV", "control objective label scenario expected check"),
            "decisions": ("ADR", "title date status decision why"), "policies": ("FW", "from to service action why label check"), "exercises": ("EX", "name date label scenario real")}
    for kind, (code, keys) in need.items():
        seen = set()
        for r in d[kind]:
            at = f"_data/{kind}.yml: {r.get('ref')}"
            if not re.fullmatch(code + r"-\d{3}", str(r.get("ref"))): yield f"{at} should look like {code}-001"
            if r.get("ref") in seen: yield f"{at} is used twice"
            seen.add(r.get("ref"))
            if gone := [k for k in keys.split() if not r.get(k)]: yield f"{at} needs {', '.join(gone)}"
            if "label" in r and r["label"] not in labels: yield f"{at}: {r['label']} isn't in _data/labels.yml"
            if "check" in r and r["check"] not in checks: yield f"{at}: {r['check']} isn't in _data/validation.yml"
            if re.search(r"\bTODO\b", json.dumps(r)): yield f"{at} still has a TODO"
            for e in (r.get("evidence") or []) + ([r["design"]] if r.get("design") else []):
                if e not in proof: yield f"{at}: {e} isn't approved evidence"
            for c in (r.get("cases") or []) + ([r["case"]] if r.get("case") else []):
                if c not in cases: yield f"{at}: there's no case {c}"
            if r.get("by") and r["by"] not in known: yield f"{at}: there's no {r['by']}"
            for u in r.get("posts") or []:
                if not any(f"/{p.stem[11:]}/" == u.split("#")[0] for p in (ROOT / "_posts").glob("*.md")): yield f"{at}: there's no post at {u}"
            for ref in re.findall(r"\b(?:ADR|DR|CV|FW|EX|EV|CF)-\d{3}\b", json.dumps(r)):
                if ref not in known: yield f"{at} mentions {ref}, which doesn't exist"
            if r.get("check", "not-evaluated") != "not-evaluated":
                if not set(r.get("evidence") or []) & tested: yield f"{at} says it's been tested, so it needs tested evidence"
                if kind == "detections" and not (r.get("tests") and r.get("observed")): yield f"{at} says it's been tested, so it needs `tests:` and `observed:`"
                if kind == "validations" and not (r.get("actual") and r.get("tested") and r.get("limitations")): yield f"{at} says it's been tested, so it needs actual, tested and limitations"
            elif r.get("actual") or r.get("tested") or r.get("observed"): yield f"{at} isn't evaluated, so it can't have results"
            if kind == "exercises" and r.get("measured") and not r.get("timeline"): yield f"{at} has measurements, so it needs the timeline they came from"
    for r in d["detections"]:
        if r.get("source") not in logs: yield f"_data/detections.yml: {r['ref']}: {r.get('source')} isn't in _data/telemetry.yml"
    same = {"worked": "validated", "no effect": "failed", "to try": "not-evaluated"}   # a case and its control test have to tell the same story
    for v in d["validations"]:
        if v.get("case") in cases and v.get("mitigation"):
            o = [c.get("outcome") for c in cases[v["case"]].get("controls") or [] if c["id"] == v["mitigation"]]
            if not o: yield f"_data/validations.yml: {v['ref']}: {v['case']} has no control {v['mitigation']}"
            elif same.get(o[0]) != v["check"]: yield f"_data/validations.yml: {v['ref']} is {v['check']}, but {v['case']} says `{o[0]}` for {v['mitigation']}"
    for c in d["cases"]:
        if c.get("detected") and not any(c["ref"] in (r.get("cases") or []) for r in d["detections"]): yield f"_data/cases.yml: {c['ref']} was detected, so a record in _data/detections.yml should say by what"
    lab = d["lab"]
    if cases.get(lab["featured"], {}).get("progress") != "tested": yield f"_data/lab.yml: featured has to be a tested case, not {lab['featured']}"
    for s in lab["status"]:
        if s.get("label") not in labels or s.get("check") not in checks or not s.get("detail"): yield f"_data/lab.yml: {s.get('what')} needs a label, a check and a detail that exist"
    for s in lab["system"]:
        if not s.get("value") or s.get("label") and s["label"] not in labels: yield f"_data/lab.yml: system line {s.get('what') or s.get('value')} needs a value, and a label that exists"
    for e in lab["log"]:
        if e.get("photo") and not (e.get("alt") and e.get("width") and e.get("height") and (ROOT / e["photo"].lstrip("/")).is_file()): yield f"_data/lab.yml: the photo for {e['date']} needs alt, width, height and a real file"
    for t in d["telemetry"]:
        if t.get("label") not in labels: yield f"_data/telemetry.yml: {t['id']} needs a label from _data/labels.yml"
    for flows in d["topology"].values():
        for p in flows:
            for b in (b for f in p["flows"] for b in f):
                if b.get("label") and b["label"] not in labels: yield f"_data/topology.yml: {b['what']} has label {b['label']}, which isn't in _data/labels.yml"
    for i in d["hardware"]:
        for r in i.get("records") or []:
            if r not in known: yield f"_data/hardware.yml: {i['id']} lists {r}, which doesn't exist"

def built(site):
    pages = {}
    for f in sorted(site.rglob("*.html")):
        pages[f] = page = Page(); page.feed(f.read_text(encoding="utf-8"))
    if len(pages) < 10: yield f"only {len(pages)} pages were built"; return
    try: more = json.loads((site / "canary/data.json").read_text())["canary"]
    except (OSError, ValueError, KeyError): more = {}
    for link in [more.get("article"), *(l["url"] for l in more.get("links") or [])]:
        if link and link.startswith("/") and site / "doe-corp-hq/index.html" in pages: pages[site / "doe-corp-hq/index.html"].links.append(link)
    for link, wrong in floor_plan(site):
        if wrong: yield f"doe-corp-hq/plan.json: {wrong}"
        elif site / "doe-corp-hq/index.html" in pages: pages[site / "doe-corp-hq/index.html"].links.append(link)
    for link, wrong in janes_office(site):
        if wrong: yield f"doe-corp-hq/small/shelves.json: {wrong}"
        elif site / "doe-corp-hq/small/index.html" in pages: pages[site / "doe-corp-hq/small/index.html"].links.append(link)
    yield from records(site); yield from flack(site); yield from authur(site); yield from canary(site)
    if (site / "awarebyte").is_dir(): yield from episodes(site)
    art = site / "doe-corp-hq/art"; stamp = hashlib.sha256(b"".join((art / n).read_bytes() for n in ("cast.json", "cast.webp", "sprites-half.webp", "sprites.json", "sprites.webp"))).hexdigest()[:10]
    if (site / "doe-corp-hq/index.html").read_text().count(f"?v={stamp}'") != 3: yield "doe-corp-hq/index.html was built before its art changed, so returning visitors would see the wrong people. Run build-embed.sh again"
    for f, page in pages.items():
        here = "/" + f.relative_to(site).as_posix().removesuffix("index.html")
        if not page.title.strip(): yield f"{here}: no title"
        if here != "/doe-corp-hq/" and not page.meta.get("description"): yield f"{here}: no description"
        for src in page.noalt: yield f"{here}: no alt text on {src}"
        for i in page.twice: yield f"{here}: two things share the id #{i}"
        for block in page.json:
            try: json.loads(block)
            except ValueError as e: yield f"{here}: broken JSON in the page ({e})"
        for link in dict.fromkeys(page.links):
            url = urllib.parse.urlsplit(urllib.parse.urljoin(SITE + here, link))
            if f"{url.scheme}://{url.netloc}" != SITE: continue   # other sites aren't checked: they'd fail at random
            path = urllib.parse.unquote(url.path); target = site / path.lstrip("/")
            if target.is_dir(): target = target / "index.html"
            elif not target.is_file() and target.with_name(target.name + ".html").is_file(): target = target.with_name(target.name + ".html")
            if not target.is_file(): yield f"{here}: broken link to {link}"
            elif url.fragment and target in pages and urllib.parse.unquote(url.fragment) not in pages[target].ids | {"top"}: yield f"{here}: {link} goes to a heading that doesn't exist"

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "source"
    found = list(dict.fromkeys(built(pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "_site").resolve()) if mode == "built" else source()))
    wrong = [f for f in found if not f.startswith("Note: ")]   # notes are reminders and don't fail the check
    print("\n".join(found + ([] if wrong else [f"Site checks ({mode}): all clear"])))
    sys.exit(bool(wrong))

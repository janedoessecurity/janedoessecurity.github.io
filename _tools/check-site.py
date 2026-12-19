#!/usr/bin/env python3
"""Checks the site before it goes live. Plain Python, nothing to install.
  python3 _tools/check-site.py source        post details, YAML traps, leaks and photo metadata
  python3 _tools/check-site.py built _site   broken links, images and missing page details
It backs up a careful read. It doesn't replace one."""
import html.parser, json, pathlib, re, subprocess, sys, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://janedoessecurity.com"

# ---- source ----
LEAKS = {"IP address": r"(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])", "MAC address": r"\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b",
         "email address": r"[\w.+-]+@[\w-]+\.[a-z]{2,}\b", "home folder": r"/home/\w+", "local hostname": r"\b[\w-]+\.(?:local|lan|ts\.net)\b",
         "private key": r"BEGIN [A-Z ]*PRIVATE KEY", "access token": r"\b(?:gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,})"}
FINE = {"ping@janedoessecurity.com", "security@janedoessecurity.com", "/home/jane", "/home/guest", "127.0.0.1", "0.0.0.0"}   # public on purpose
NEEDED = ["title", "date", "description", "tags", "volume", "image", "image_alt"]
BINARY = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff2", ".pdf"}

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
    """A verdict has to point at a real, published, tested post, and Jane has to have confirmed it."""
    text = lambda name: (ROOT / "_data" / name).read_text()
    field = lambda block, key: (re.search(rf"(?m)^  {key}:[ \t]*[\"']?(.*?)[\"']?[ \t]*(?:#.*)?$", block) or [0, ""])[1]
    books, kinds, seen = {}, set(re.findall(r"(?m)^([a-z-]+):", text("verdict_types.yml"))), set()
    for b in re.split(r"(?m)^- id: ", text("library.yml"))[1:]:
        books[b.split()[0]] = field(b, "year")
        if field(b, "status") not in ("", "next"): yield f"_data/library.yml: {b.split()[0]} has status {field(b, 'status')}. Only `next` goes there; results go in _data/verdicts.yml"
    for v in re.split(r"(?m)^- id: ", text("verdicts.yml"))[1:]:
        name = v.split()[0]; at = f"_data/verdicts.yml: {name}"
        if name in seen: yield f"{at} is used twice"
        seen.add(name)
        for key in ("principle", "experiment", "because", "date", "post"):
            if not field(v, key): yield f"{at} has no `{key}:`"
        if not re.search(r"(?m)^  findings:[^\n]*\n    - \S", v): yield f"{at} has no findings"
        if field(v, "confirmed") != "true": yield f"{at} isn't confirmed, so it must not be in this public repo yet"
        if field(v, "verdict") not in kinds: yield f"{at}: verdict {field(v, 'verdict') or 'missing'} isn't in _data/verdict_types.yml"
        if field(v, "book") not in books: yield f"{at}: no book called {field(v, 'book') or '(missing)'}"
        elif not books[field(v, "book")]: yield f"{at}: add the book's `year:` to _data/library.yml"
        hit = [p for p in (ROOT / "_posts").glob("*.md") if f"/{p.stem[11:]}/" == field(v, "post")]
        if not hit: yield f"{at}: there's no published post at {field(v, 'post') or '(missing)'}"
        elif front_matter(hit[0].read_text()).get("label") != "tested": yield f"{at}: its post isn't labelled tested"
        scan = re.search(r"(?m)^  scan:.*src: ([^,\s}]+)", v)
        if scan and not (ROOT / scan[1].lstrip("/")).is_file(): yield f"{at}: scan {scan[1]} doesn't exist"
        if re.search(r"(?m)^  scan:", v) and not (field(v, "transcript") and re.search(r"(?m)^  scan:.*alt: \S", v)): yield f"{at}: a scan needs `alt:` and a `transcript:`"
        if re.search(r"\bTODO\b", v): yield f"{at} still has a TODO"

def source():
    volumes = set(re.findall(r'(?m)^- num: "(\d+)"', (ROOT / "_data/volumes.yml").read_text()))
    types = set(re.findall(r"(?m)^([a-z-]+):", (ROOT / "_data/types.yml").read_text()))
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
    patients = (ROOT / "_data/ward.yml").read_text().split("\npatients:\n")[1].split("\nailments:\n")[0]
    for who in re.split(r"(?m)^  - id: ", patients)[1:]:
        name, state = who.split()[0], (re.search(r"(?m)^    state: (\S+)", who) or [0, "missing"])[1]
        if state not in ("treated", "diagnosed", "waiting"): yield f"_data/ward.yml: {name} has state {state}, which should be treated, diagnosed or waiting"
        elif state == "waiting" and re.search(r"(?m)^    (symptoms|diagnosis|effects|posts|lab):|outcome:", who): yield f"_data/ward.yml: {name} is waiting, so it can't have results yet"
        elif state != "waiting" and not re.search(r"(?m)^    posts:", who): yield f"_data/ward.yml: {name} is {state}, so it needs the post that shows it"
    yield from verdicts()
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
    # the staff files: everyone, everything and every label they name has to exist too
    staff = plan["staff"]; who = {p["id"] for p in staff["people"]}; rows = [*staff["sign_in"], *staff["apps"].values(), *staff["controls"].values(), *staff["incidents"], *plan["files"]]
    for r in rows:
        name = r.get("name") or r["title"]
        if r.get("url"): yield r["url"], None
        if r.get("label") and r["label"] not in plan["labels"]: yield None, f"{name} (staff files) has label {r['label']}, which isn't in _data/labels.yml"
        for i in r.get("staff") or []:
            if i not in who: yield None, f"{name} (staff files) names {i}, who isn't in _data/staff.yml"
    for i in [i for talk in staff["conversations"] for i, _ in talk] + [c["id"] for p in staff["people"] for c in p.get("colleagues") or []]:
        if i not in who: yield None, f"{i} isn't in _data/staff.yml"
    for p in staff["people"]:
        if p["room"] not in ids: yield None, f"{p['name']} (staff files) works in {p['room']}, which isn't in the building"
        for kind in ("apps", "controls"):
            for i in p["access"][kind]:
                if i not in staff[kind]: yield None, f"{p['name']} (staff files): {i} isn't under {kind}: in _data/staff.yml"
        for size in ("", "-small"):
            if not (site / f"doe-corp-hq/staff/{p['id']}{size}.webp").is_file(): yield None, f"{p['name']} has no portrait at doe-corp-hq/staff/{p['id']}{size}.webp"

def built(site):
    pages = {}
    for f in sorted(site.rglob("*.html")):
        pages[f] = page = Page(); page.feed(f.read_text(encoding="utf-8"))
    if len(pages) < 10: yield f"only {len(pages)} pages were built"; return
    for link, wrong in floor_plan(site):
        if wrong: yield f"doe-corp-hq/plan.json: {wrong}"
        elif site / "doe-corp-hq/index.html" in pages: pages[site / "doe-corp-hq/index.html"].links.append(link)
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

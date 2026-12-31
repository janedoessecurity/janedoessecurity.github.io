#!/usr/bin/env python3
"""The Monthly Patch: one Markdown file in, a web edition, an A4 PDF and a cover out.
  python3 _tools/monthly-patch.py new 2027-02        start an issue, as a private draft
  python3 _tools/monthly-patch.py preview 2027-02    read it in a browser while you write. It says if it's too long
  python3 _tools/monthly-patch.py check 2027-02      the same report, without the browser
  python3 _tools/monthly-patch.py publish 2027-02    put the finished issue in the blog, ready to commit
Drafts live in the private blog-drafts repo. Nothing about an issue is in this public repo until it's published. README.md has the steps."""
import datetime, functools, hashlib, html, http.server, json, os, pathlib, re, shutil, socket, subprocess, sys, tempfile
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://janedoessecurity.com"; HOME = "/library/the-monthly-patch/"
DRAFTS = next((p for p in (ROOT / "_drafts", ROOT.parent / "blog-drafts") if p.is_dir()), ROOT / "_drafts") / "the-monthly-patch"
SOURCES, PAGES = ROOT / "_monthly_patch", ROOT / "library/the-monthly-patch"   # Jekyll leaves the first one alone
SIZES = [11, 10.6, 10.2, 10, 9.8, 9.6, 9.4, 9.2, 9]   # points. Below the last one it isn't comfortable to read on paper, so the words have to go instead
LEADS, PICS = [5.2, 4.9, 4.6, 4.3, 4, 3.7, 3.4], [110, 92, 78, 64, 54]   # how big the lead headline and the cartoon can be, to fill the page
MONTHS = "January February March April May June July August September October November December".split()
# the heading in the file: (class, the label's small print, fewest words, most words)
# Every month: Under the microscope (the main article), In brief, The human factor (the cartoon) and The last byte. The others are for the odd month that earns one
SECTIONS = {"The lead story": ("lead", "", 150, 200), "Under the microscope": ("scope", "", 150, 200), "From the workbench": ("bench", "", 100, 150),
            "In practice": ("practice", "", 45, 90), "The human factor": ("human", "", 75, 100), "In brief": ("brief", "", 90, 130), "Unpatched": ("opinion", "Opinion", 60, 130),
            "Worth reading": ("reading", "", 25, 80), "The last byte": ("byte", "", 10, 25)}
MARK = '<svg class="mp-mark" viewBox="0 0 44 44" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 3h33l5 5v33H3zM12 5v12h18V5zM24 7h4v8h-4zM9 22v17h26V22z"/><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 26h14v10H15z"/><path stroke-width="1.5" d="M13 28.500h4M13 33.500h4M27 28.500h4M27 33.500h4M19 24v4M25 24v4M19 34v4M25 34v4"/></g></svg>'
# The credit under the masthead, on every issue: the words, then the name. Empty the name and it says "Published by Jane Does Security" instead
BYLINE = ("Written and edited by", "Jane Thompson")
# Whether the public site mentions the business at all. It's show_business_links: in _config.yml, the one switch for the whole site
SHOW_BUSINESS = bool(re.search(r"^show_business_links:\s*true\b", (ROOT / "_config.yml").read_text(), re.M))
EPISODE_KIND = "An AwareByte interactive episode"   # the small print under the cartoon's episode link. An issue's own episode_kind: replaces it
class Stop(Exception): pass

def smart(t):   # straight quotes to curly ones
    t = re.sub(r"(^|[\s(\[\u2018\u201c>/])\"", "\\1\u201c", t); t = t.replace('"', "\u201d")
    t = re.sub(r"(^|[\s(\[\u201c>/])'(?=\S)", "\\1\u2018", t); return t.replace("'", "\u2019").replace("...", "\u2026")

def inline(t, refs):
    """**bold**, *italic*, `code`, [text](link), [1] for a source, and CVE numbers, which link to their record."""
    kept = []
    def keep(s): kept.append(s); return f"\0{len(kept) - 1}\0"
    def link(m):
        url = m[2].strip()
        if not re.match(r"(https://|/|mailto:)", url): raise Stop(f"Links start with https:// or /, and this one doesn't: {url}")
        return keep(f'<a href="{html.escape(url)}">') + m[1] + keep("</a>")
    t = re.sub(r"`([^`]+)`", lambda m: keep(f"<code>{html.escape(m[1])}</code>"), t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, t)
    def ref(m):
        ns = [int(n) for n in re.split(r"\s*,\s*", m[1])]; refs.extend(ns)
        return keep('<sup class="mp-ref">' + "".join(f'<a href="#source-{n}" aria-label="Source {n}">{n}</a>' for n in ns) + "</sup>")
    t = re.sub(r"\s?\[(\d+(?:\s*,\s*\d+)*)\]", ref, t)
    t = html.escape(smart(t), quote=False)
    t = re.sub(r"\bCVE-\d{4}-\d{4,}\b", lambda m: m[0] if any(m[0] in k for k in kept) else f'<a href="https://www.cve.org/CVERecord?id={m[0]}">{m[0]}</a>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t); t = re.sub(r"\*(.+?)\*", r"<em>\1</em>", t)
    return re.sub("\0(\\d+)\0", lambda m: kept[int(m[1])], t)

def words(t): return len(re.findall(r"[\w\u2019'-]+", re.sub(r"\[(\d[\d, ]*)\]|!\[[^\]]*\]\([^)]*\)|\]\([^)]*\)", " ", t)))

def read(f):
    text = f.read_text(encoding="utf-8"); m = re.match(r"---\n(.*?)\n---\n(.*)", text, re.S)
    if not m: raise Stop(f"{f.name} should start with its settings, between two lines of ---")
    it = {k: re.sub(r"(^|\s{2,})#.*", "", v).strip().strip("\"'") for k, v in re.findall(r"^(\w+):[ \t]*(.*)$", m[1], re.M)}
    it["month"] = f.parent.name; y, mo = it["month"].split("-"); it["date"] = f"{MONTHS[int(mo) - 1]} {y}"
    try: day = datetime.date.fromisoformat(it["dated"]) if it.get("dated") else datetime.date(int(y), int(mo), 1)   # dated: is the day it comes out. Left empty, it's the first of the month
    except ValueError: raise Stop("dated: should look like 2027-01-01")
    it["day"] = f"{day:%A}, {day.day} {MONTHS[day.month - 1]} {day.year}"; it["iso"] = day.isoformat(); back = day.replace(day=1) - datetime.timedelta(days=1)
    it["review"] = it.get("review") or f"{MONTHS[back.month - 1]} {back.year}"   # review: is the month it looks back on. Left empty, it's the month before
    if not it.get("issue", "").isdigit(): raise Stop("issue: should be a number")
    it["no"] = f"{int(it['issue']):03d}"; body = re.sub(r"<!--.*?-->", "", m[2], flags=re.S); it["raw"] = text; it["body"] = body
    parts = re.split(r"^## +(.+?) *$", body, flags=re.M); it["sections"] = {}
    known = {k.lower(): k for k in [*SECTIONS, "Sources", "Corrections", "Related", "From this research"]}
    for name, words_ in zip(parts[1::2], parts[2::2]):
        if name.lower() not in known: raise Stop(f'"## {name}" isn\'t one of the sections. They are: {", ".join(known.values())}')
        if words_.strip(): it["sections"][known[name.lower()]] = words_.strip()
    it["dir"] = f.parent; it["strip"] = "![" in it["sections"].get("The human factor", ""); it["pics"] = []; it["missing"] = []; it["sources"] = []
    for line in re.findall(r"^\d+\. +(.+)$", it["sections"].get("Sources", ""), re.M):
        s = re.match(r"(.+?): \[(.+?)\]\((\S+?)\)(?:, *(.+))?$", line)
        if not s: raise Stop(f"A source should look like this: 1. Publisher: [Title](https://address), 5 January 2027\nThis one doesn't: {line}")
        it["sources"].append(dict(who=s[1], title=s[2], url=s[3], when=s[4] or ""))
    return it

def strip(text, it, refs):
    """The human factor as a three-panel cartoon. A picture starts a panel, `Name (left): words` is a speech bubble on that side of it,
    a line starting with > is the lesson underneath, and a link alone on a line is where to see more. The words are type, so they can change without a new drawing."""
    panels, moral, see = [], "", ""
    for line in (l.strip() for l in text.split("\n") if l.strip()):
        pic = re.match(r"!\[(.+)\]\((\S+)\)$", line); talk = re.match(r"([A-Z][\w ]*?) *\((left|right)\): *(.+)$", line)
        if pic:
            name = pic[2]
            if "/" in name: raise Stop(f"The picture {name} should be in the same folder as the issue")
            there = (it["dir"] / name).is_file(); (it["pics"] if there else it["missing"]).append(name) if name not in it["pics"] + it["missing"] else None
            panels.append([f'<img src="{html.escape(name)}" alt="{html.escape(smart(pic[1]))}">' if there else f'<p class="mp-wait" title="{html.escape(smart(pic[1]))}">Drawing to come</p>', ""])
        elif talk and panels: panels[-1][1] += f'<p class="mp-say is-{talk[2]}{" is-short" if len(talk[3]) < 8 else ""}"><span class="mp-sr">{html.escape(talk[1])}: </span>{inline(talk[3], refs)}</p>'
        elif line.startswith("> "): moral = f'<p class="mp-moral">{inline(line[2:], refs)}</p>'
        elif re.match(r"\[[^\]]+\]\(\S+\)$", line): see = f'<p class="mp-see">{inline(line, refs)}</p>'   # the old way: one link, typed in full
        else: raise Stop(f"The human factor strip doesn't know what to do with this line: {line[:60]}")
    if it.get("episode"):   # episode:, episode_link: and episode_length: at the top of the issue. Each can change without the others
        to = it.get("episode_link", "")
        if not re.match(r"(https://|/)", to): raise Stop("episode_link: should start with / or https://, like /awarebyte/an-exciting-opportunity/")
        small = " \u00b7 ".join(x for x in (it.get("episode_kind") or EPISODE_KIND, it.get("episode_length", "")) if x)
        see = f'<p class="mp-see"><a href="{html.escape(to)}">Watch <cite>{html.escape(smart(it["episode"]))}</cite>&nbsp;\u2192</a><small>{html.escape(smart(small))}</small></p>'
    last = len(panels) - 1; boxes = "".join(f'<figure class="mp-panel">{art}{said}{"<span class=mp-sign aria-hidden=true>JDS</span>" if n == last else ""}</figure>' for n, (art, said) in enumerate(panels))
    return f'<section class="mp-human mp-strip"><h2 class="mp-label"><span>The human factor</span></h2><div class="mp-panels" style="--panels:{len(panels)}">{boxes}</div>{moral}{see}</section>'

def article(name, text, it, refs, kind=None):
    if name == "The human factor" and it.get("strip"): return strip(text, it, refs)
    small = SECTIONS[name][1]; kind = kind or SECTIONS[name][0]; say = functools.partial(inline, refs=refs); out = [f'<h2 class="mp-label"><span>{name}</span>{f"<small>{small}</small>" if small else ""}</h2>']; stand = ""
    blocks = [b.strip() for b in re.split(r"\n\s*\n", re.sub(r"^(### .+)$", r"\1\n", text, flags=re.M)) if b.strip()]
    if blocks and blocks[0].startswith("### "): out.append(f'<h3 class="mp-head">{say(blocks.pop(0)[4:])}</h3>')
    if blocks and blocks[0].startswith("> "): out.append(f'<p class="mp-stand">{say(re.sub(r"^> ?", "", blocks.pop(0), flags=re.M).replace(chr(10), " "))}</p>')
    if kind == "byte":
        pic = next((m for b in blocks if (m := re.match(r"!\[(.+)\]\((\S+)\)$", b))), None); line = " ".join(b for b in blocks if not b.startswith("!["))
        if pic: out.append(f'<figure><img src="{html.escape(pic[2])}" alt="{html.escape(smart(pic[1]))}">{f"<figcaption>{say(line)}</figcaption>" if line else ""}</figure>'); it["pic"] = pic[2]; it["pics"].append(pic[2]) if pic[2] not in it["pics"] else None
        elif line: out.append(f'<p class="mp-line">{say(line)}</p>')
    else:
        inner = []
        for b in blocks:
            if b.startswith("- "): inner.append("<ul>" + "".join(f"<li>{say(i.replace(chr(10), ' '))}</li>" for i in re.split(r"\n?^- +", b, flags=re.M) if i.strip()) + "</ul>")
            else:
                b = re.sub(r"\s*\n\s*", " ", b); view = re.match(r"My view: *", b)
                inner.append(f'<p class="mp-view"><b>My view.</b> {say(b[view.end():])}</p>' if view else f"<p>{say(b)}</p>")
        out.append(f'<div class="mp-text">{"".join(inner)}</div>')
    return f'<section class="mp-{kind}">{"".join(out)}</section>'

def paper(it, size, byte_below=False, draft=False, lead=3.7, pic=92, pair_side=False):
    """The newspaper, as HTML. Any section can be missing."""
    top = "The lead story" if "The lead story" in it["sections"] else "Under the microscope"   # the main article. Most months that's Under the microscope
    refs = []; made = {n: article(n, it["sections"][n], it, refs, "lead" if n == top else None) for n in SECTIONS if n in it["sections"]}; get = lambda n: made.get(n, "")
    close = get("The last byte") if "![" not in it["sections"].get("The last byte", "![") else ""   # a last byte that's only a line closes the page, right across it
    if close: made["The last byte"] = ""; close = close.replace('class="mp-byte"', 'class="mp-byte mp-close"')
    pair = [get(n) for n in ("Under the microscope", "From the workbench") if n != top]; pair = [p for p in pair if p]
    main = get(top) + (f'<div class="mp-pair{" is-one" if len(pair) == 1 else ""}">{"".join(pair)}</div>' if pair and not pair_side else "") + (get("The last byte") if byte_below else "")
    band = get("The human factor") if it.get("strip") else ""   # a cartoon strip runs across the foot of the page, where a comic belongs
    side = ("".join(pair) if pair_side else "") + "".join(get(n) for n in ("In practice", "In brief", *(() if band else ("The human factor",)), "Unpatched", "Worth reading")) + ("" if byte_below else get("The last byte"))
    it["refs"] = refs; src = "; ".join(f'<span>{n} <a href="#source-{n}">{html.escape(smart(s["who"]))}</a></span>' for n, s in enumerate(it["sources"], 1))
    fix = " ".join(inline(x.strip(), []) for x in re.sub(r"^- ", "", it["sections"].get("Corrections", ""), flags=re.M).split("\n") if x.strip())
    foot = (f"<b>Sources</b> {src}. " if src else "") + (f"<b>Corrections and clarifications</b> {fix} " if fix else "") + f'<b>Read online</b> <a href="{HOME}{it["month"]}/">janedoessecurity.com{HOME}{it["month"]}</a>. <i>&copy; {it["month"][:4]} Jane Does Security.</i> The opinions are my own.'
    return f'''<article class="mp" style="--size:{size};--lead:{lead};--pic:{pic}" lang="en-GB" aria-label="The Monthly Patch, No. {it["no"]}, {it["date"]}">
<header class="mp-mast"><p class="mp-info"><span><time datetime="{it["iso"]}">{it["day"]}</time></span><span>An independent review of cybersecurity, research and curiosities.</span><span class="mp-no">Issue No. {it["no"]}</span></p>
<div class="mp-title">{MARK}<h1>The Monthly Patch</h1></div>
<p class="mp-strap">{f'<span class="mp-by">{html.escape(BYLINE[0])} <b>{html.escape(BYLINE[1])}</b></span>' if BYLINE[1] else "<span>Published by Jane Does Security</span>"}<span class="mp-review">{html.escape(it["review"])} in Review</span><span>One page. Once a month. Subject to change control.</span></p></header>{'<p class="mp-draft">Draft, not for publication</p>' if draft else ""}
<div class="mp-page{" is-wide" if not side else ""}"><div class="mp-main">{main}</div><div class="mp-side">{side}</div></div>{band}{close}
<footer class="mp-foot">{MARK}<p>{foot}</p></footer>
</article>'''

def notes(it):
    """Under the web edition: every source in full."""
    out = ""
    if it["sources"]: out += '<h2 id="sources">Sources</h2>\n<ol>' + "".join(f'<li id="source-{n}">{html.escape(smart(s["who"]))}: <a href="{html.escape(s["url"])}">{html.escape(smart(s["title"]))}</a>{", " + html.escape(s["when"]) if s["when"] else ""}</li>' for n, s in enumerate(it["sources"], 1)) + "</ol>\n"
    if "Related" in it["sections"]: out += "<h2>More from the lab</h2>\n<ul>" + "".join(f"<li>{inline(x, [])}</li>" for x in re.findall(r"^- +(.+)$", it["sections"]["Related"], re.M)) + "</ul>\n"
    # the one place the business is mentioned: under the web edition, labelled, and never on the printed page
    if "From this research" in it["sections"] and SHOW_BUSINESS: out += '<aside class="mp-business"><h2>From this research</h2>\n' + "".join(f"<p>{inline(re.sub(chr(10), ' ', b), [])}</p>" for b in re.split(r"\n\s*\n", it["sections"]["From this research"]) if b.strip()) + '<p class="mp-declare">AwareByte for Business is my own commercial work. The Monthly Patch is written independently of it, and nothing here is paid for.</p></aside>\n'
    if "Corrections" in it["sections"]: out += "<h2>Corrections and clarifications</h2>\n<ul>" + "".join(f"<li>{inline(x, [])}</li>" for x in re.findall(r"^- +(.+)$", it["sections"]["Corrections"], re.M)) + "</ul>\n"
    return f'<div class="mp-notes">{out}</div>' if out else ""

def alone(body, extra=""):
    return f'<!DOCTYPE html><html lang="en-GB"><meta charset="utf-8"><title>The Monthly Patch</title><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="monthly-patch.css">{extra}<body>{body}</body></html>'

def chrome(*args, seconds=60):
    exe = next((e for e in ("chromium", "chromium-browser", "google-chrome", "chrome") if shutil.which(e)), None)
    if not exe: raise Stop("Chromium isn't installed, and it's what prints the PDF")
    with tempfile.TemporaryDirectory() as home:
        r = subprocess.run([exe, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={home}", *args], capture_output=True, text=True, timeout=seconds)
    return r.stdout

# How tall is everything at each size, on a real A4 sheet? `over` is how far the fuller side runs past the foot of the page. Clipped looks for a word or a picture that sticks out sideways
FIT = """<style>.mp{--pt:1.3333px!important;box-shadow:none!important}.mp-desk{width:793.7px;max-width:none}body{margin:0}</style><script>addEventListener('load',async()=>{await document.fonts.ready;const out=[];
let w=-1;for(const a of document.querySelectorAll('.mp')){w++;const m=a.querySelector('.mp-main'),s=a.querySelector('.mp-side'),tall=c=>{const k=[...c.children];return k.reduce((t,e)=>t+e.getBoundingClientRect().height,0)+Math.max(0,k.length-1)*13.33};a.style.minHeight='0';a.querySelector('.mp-page').style.alignItems='start';
const set=(k,v)=>a.style.setProperty(k,v),below=!!m.querySelector('.mp-byte');for(const z of SIZES){set('--size',z);const p=a.querySelector('.mp-page').getBoundingClientRect(),r=a.getBoundingClientRect(),room=1122.5-(r.height-p.height)-Math.max(0,p.height-Math.max(tall(m),tall(s)));
for(const pic of PICS){set('--pic',pic);const side=tall(s);for(const lead of LEADS){set('--lead',lead);out.push({z,w,below,pic,lead,room,main:tall(m),side,clipped:[...a.querySelectorAll('p,h1,h2,h3,li,img')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline'||e.getBoundingClientRect().right>r.right-40).map(e=>(e.textContent||e.alt).slice(0,40))})}}set('--pic',PICS[0]);set('--lead',LEADS[0])}}
document.body.innerHTML='<pre id=fit>'+JSON.stringify(out).replace(/</g,'&lt;')+'</pre>'})</script>"""

def build(f, to, draft=False):
    """Everything an issue needs, in the folder `to`. Returns the issue and what to say about it."""
    it = read(f); to.mkdir(parents=True, exist_ok=True); wrong, tips = [], []
    css = (ROOT / "monthly-patch.css").read_text(); (to / "monthly-patch.css").write_text(css); fonts = to / "library/the-monthly-patch/fonts"; fonts.mkdir(parents=True, exist_ok=True)
    for x in (PAGES / "fonts").glob("*.woff2"): shutil.copy(x, fonts)
    (to / "sheet.css").write_text(css.replace("@container (max-width:859px)", "@container (max-width:1px)"))   # always the printed layout, however narrow the window
    sheet = lambda *a: alone(*a).replace('href="monthly-patch.css"', 'href="sheet.css"')
    # the ways the page can be arranged. With a cartoon across the foot, the microscope and the workbench may move to the narrow column to make room
    plans = [(b, s) for s in ((False, True) if it["strip"] else (False,)) for b in ((False, True) if "![" in it["sections"].get("The last byte", "") else (False,))]
    ways = [paper(it, 9.6, b, draft, pair_side=s) for b, s in plans]
    for name in it["pics"]:
        p = f.parent / name
        if "/" in name or not p.is_file(): raise Stop(f"The picture {name} should be in the same folder as {f.name}")
        shutil.copy(p, to)
    (to / "fit.html").write_text(sheet("".join(f'<div class="mp-desk">{w}</div>' for w in ways), FIT.replace("SIZES", json.dumps(SIZES)).replace("LEADS", json.dumps(LEADS)).replace("PICS", json.dumps(PICS))))
    m = re.search(r'<pre id="fit">(.*?)</pre>', chrome("--virtual-time-budget=8000", "--window-size=1000,2400", "--dump-dom", f"file://{to}/fit.html"), re.S)
    if not m: raise Stop("Chromium didn't measure the page. Try again")
    tries = [dict(r, size=r["z"], over=max(r["main"], r["side"]) - r["room"]) for r in json.loads(html.unescape(m[1]))]
    fits = [t for t in tries if t["over"] <= 0]
    # fill both sides as evenly as possible, in the biggest type that does it
    empty = lambda t: (t["room"] - t["main"]) + (t["room"] - t["side"]) + max(0, t["room"] - min(t["main"], t["side"]) - 40)
    best = min(fits, key=lambda t: empty(t) + (SIZES[0] - t["size"]) * 60 + abs(t["lead"] - 4) * 4 + max(0, 78 - t["pic"]) + plans[t["w"]][1] * 30) if fits else min(tries, key=lambda t: (max(0, t["main"] - t["room"]) + max(0, t["side"] - t["room"]), -t["size"]))
    count = {k: words(re.sub(r"^[#>]+ ?", "", v, flags=re.M)) for k, v in it["sections"].items() if k in SECTIONS}; it["words"] = sum(count.values())
    line = best["size"] * 1.25 * 1.3333; side_words = lambda px, cols: max(5, round(px / line * 7.2 * cols / 5) * 5)
    if not fits:
        for where, tall, cols in (("the main article", best["main"], 2), ("the narrow column (in practice, in brief, unpatched, worth reading)" if it["strip"] else "the narrow column (in practice, in brief, human factor, unpatched, worth reading)", best["side"], 1)):
            if tall > best["room"]: wrong.append(f"Too long for one page. Cut about {side_words(tall - best['room'], cols)} words from {where}")
    else:
        for where, tall, cols in (("the two wide columns", best["main"], 2), ("the narrow column", best["side"], 1)):
            if best["room"] - tall > 60: tips.append(f"There's room for about {side_words(best['room'] - tall - 20, cols)} more words in {where}")
    if best["clipped"]: wrong.append("Something is too wide for its column: " + "; ".join(best["clipped"]))
    todo = len(re.findall(r"\bTODO\b", it["body"] + it.get("title", "") + it.get("description", "")))
    if todo: wrong.append(f"{todo} TODO{'s' if todo > 1 else ''} still to replace")
    for k in ("title", "description"):
        if not it.get(k): wrong.append(f"{k}: is empty")
    if not {"The lead story", "Under the microscope"} & set(count): wrong.append("There's no main article. It goes under ## Under the microscope")
    if it["words"] > 460: tips.append(f"It's {it['words']} words. The paper is meant to be 300 to 400, a two-minute read")
    for n_ in sorted(set(it["refs"])):
        if n_ < 1 or n_ > len(it["sources"]): wrong.append(f"[{n_}] is in the text, but there's no source {n_}")
    for n_ in range(1, len(it["sources"]) + 1):
        if n_ not in it["refs"]: tips.append(f"Source {n_} is listed, but nothing in the text points to it")
    for k in ("The lead story", "Under the microscope"):
        if k in count and not re.search(r"\[\d", it["sections"][k]): wrong.append(f"{k} has no source. Put [1] after the fact it supports")
    for i in re.findall(r"^- +(.+(?:\n(?!- ).+)*)", it["sections"].get("In brief", ""), re.M):
        if not re.search(r"\[\d", i): wrong.append(f'An "In brief" item has no source: {i[:50]}')
    for i in re.findall(r"^- +(.+(?:\n(?!- ).+)*)", it["sections"].get("Worth reading", ""), re.M):
        if "](" not in i: wrong.append(f'A "Worth reading" item has no link: {i[:50]}')
    if it["strip"]:
        for name in it["missing"]: wrong.append(f"The human factor has no drawing yet: {name} isn't in the issue's folder")
        if "\n> " not in "\n" + it["sections"]["The human factor"]: tips.append("The human factor strip has no lesson underneath. Start a line with >")
        if not it.get("episode") and not re.search(r"^\[[^\]]+\]\(\S+\)$", it["sections"]["The human factor"], re.M): tips.append("The human factor strip has no episode link. Fill in episode:, episode_link: and episode_length: at the top")
        if it.get("episode") and not it.get("episode_length"): tips.append("episode_length: is empty, so the episode link doesn't say how long it is")
    for k, c in count.items():
        if k == "The human factor" and it["strip"]: continue   # a cartoon isn't measured in words
        lo, hi = SECTIONS[k][2:]
        if c > hi * 1.15 or c < lo * .8: tips.append(f"{k} is {c} words. The usual length is {lo} to {hi}")
    if re.search(r"\bDoe Corp\b", it["body"]): tips.append("It mentions Doe Corp. Only the Human Factor cartoon borrows the AwareByte cast; the rest of the paper is separate from the fictional company")
    if re.search(r"\u2014", it["body"]): tips.append("There's an em dash in it")
    if "From this research" in it["sections"] and not SHOW_BUSINESS: tips.append("From this research won't be shown: show_business_links is off in _config.yml")
    body = paper(it, best["size"], best["below"], draft, best["lead"], best["pic"], plans[best["w"]][1]); it.update(paper=body, size=best["size"], notes=notes(it))
    # the PDF: links go to the real addresses, and a source number goes straight to its source
    def real(m):
        n = int(m[1]); return f'href="{html.escape(it["sources"][n - 1]["url"])}"' if n <= len(it["sources"]) else m[0]
    pdf_body = re.sub(r'href="/', f'href="{SITE}/', re.sub(r'href="#source-(\d+)"', real, body)); name = f"the-monthly-patch-{it['month']}.pdf"
    (to / "print.html").write_text(alone(pdf_body).replace("<title>The Monthly Patch", f"<title>The Monthly Patch, No. {it['no']}, {it['date']}")); (to / name).unlink(missing_ok=True)
    chrome("--no-pdf-header-footer", "--virtual-time-budget=6000", f"--print-to-pdf={to / name}", f"file://{to}/print.html")
    if not (to / name).is_file(): raise Stop("Chromium didn't make the PDF. Try again")
    pages = len(re.findall(rb"/Type\s*/Page\b(?!s)", (to / name).read_bytes()))
    if pages != 1: wrong.append(f"The PDF has {pages} pages and should have 1")
    # the cover is a picture of the same page, on newsprint
    (to / "cover.html").write_text(sheet(f'<div class="mp-desk" style="width:794px;max-width:none">{body}</div>', "<style>body{margin:0;background:#F6F1E5}.mp{box-shadow:none!important;--pt:1.3339px!important;height:1123px;width:794px!important}</style>"))
    shot = to / "cover.png"; chrome("--virtual-time-budget=6000", "--window-size=794,1123", "--force-device-scale-factor=2", f"--screenshot={shot}", f"file://{to}/cover.html")
    Image.open(shot).convert("RGB").resize((900, 1273), Image.LANCZOS).save(to / "cover.webp", quality=82, method=6); shot.unlink()
    return it, wrong, tips, count

def report(it, wrong, tips, count):
    out = [f"No. {it['no']}, {it['date']}: {it['words']} words, about {max(1, round(it['words'] / 200))} minute{'s' if it['words'] >= 300 else ''} to read, set in {it['size']} point type", "  " + ", ".join(f"{k.lower()} {v}" for k, v in count.items())]
    return "\n".join(out + [f"  FIX   {w}" for w in wrong] + [f"  Note  {t}" for t in tips] + ([] if wrong else ["  Ready to publish"]))

def find(month):
    if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", month): raise Stop("The month looks like this: 2027-02")
    for base in (SOURCES, DRAFTS):   # once an issue is out, the published copy is the one to correct, even if its old draft is still about
        if (base / month / "issue.md").is_file(): return base / month / "issue.md"
    raise Stop(f"There's no issue for {month}. Start one with: python3 _tools/monthly-patch.py new {month}")

def new(month):
    if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", month): raise Stop("The month looks like this: 2027-02")
    if not DRAFTS.parent.is_dir(): raise Stop("There's no private drafts folder here. It should be beside this repo, as blog-drafts")
    out = DRAFTS / month / "issue.md"
    if out.exists() or (SOURCES / month).exists(): raise Stop(f"{month} already exists, so nothing was changed")
    used = [int(read(f)["issue"]) for base in (DRAFTS, SOURCES) if base.is_dir() for f in base.glob("*/issue.md")]
    out.parent.mkdir(parents=True); out.write_text((ROOT / "_templates/monthly-patch.md").read_text().replace("ISSUE", str(max(used, default=0) + 1), 1)); print(f"Started {out}\nIt's private. Write in that file, then: python3 _tools/monthly-patch.py preview {month}")

def publish(month):
    f = find(month); work = pathlib.Path(tempfile.mkdtemp()); it, wrong, tips, count = build(f, work); print(report(it, wrong, tips, count))
    if wrong: raise Stop("Not published. Nothing in the blog was changed")
    keep = SOURCES / month; page = PAGES / month; keep.mkdir(parents=True, exist_ok=True); page.mkdir(parents=True, exist_ok=True)
    when = it.get("published") or str(datetime.date.today()); text = re.sub(r"^status:.*$", "status: published", it["raw"], count=1, flags=re.M); text = re.sub(r"^published:.*$", f"published: {when}", text, count=1, flags=re.M)
    text = re.sub(r"\n?<!--.*?-->", "", text, flags=re.S)   # notes to yourself stay private
    pdf = f"the-monthly-patch-{month}.pdf"; (keep / "issue.md").write_text(text)
    for name in [pdf, "cover.webp", *it["pics"]]: shutil.copy(work / name, page)
    if f.parent != keep:
        for name in it["pics"]: shutil.copy(f.parent / name, keep)
    q = lambda s: json.dumps(s, ensure_ascii=False)
    (page / "index.html").write_text(f'''---
# Made by _tools/monthly-patch.py from _monthly_patch/{month}/issue.md. Change that file and publish again, not this one
layout: monthly-patch
title: {q(f"The Monthly Patch, No. {it['no']}, {it['date']}")}
description: {q(it["description"])}
permalink: {HOME}{month}/
wide: true
month: "{month}"
month_name: {q(it["date"])}
number: "{it["no"]}"
edition: {q(it["title"])}
published: true
date: {when}
cover: {HOME}{month}/cover.webp
pdf: {HOME}{month}/{pdf}
source_hash: {hashlib.sha256(text.encode()).hexdigest()[:16]}
---
{{% raw %}}<div class="mp-desk">{it["paper"]}</div>
{it["notes"]}{{% endraw %}}
''')
    front = PAGES / "index.html"; front.write_text(front.read_text().replace("\nsitemap: false", "", 1)); shutil.rmtree(work)
    print(f"\nPublished to {page.relative_to(ROOT)}/. The Library, the archive and the staff room will pick it up. Nothing is live yet: commit it and put it live as usual."
          + (f"\nThe draft is still in {f.parent}. It won't be used again, so you can delete it. For a correction, edit _monthly_patch/{month}/issue.md and publish again." if f.parent != keep else ""))

def preview(month):
    f = find(month); work = pathlib.Path.home() / ".cache/monthly-patch" / month; seen = {"at": 0, "page": ""}
    def fresh():
        at = max(p.stat().st_mtime for p in [*f.parent.iterdir(), ROOT / "monthly-patch.css"])
        if at != seen["at"]:
            try:
                it, *rest = build(f, work, draft=f.parent.parent == DRAFTS); say = report(it, *rest); body = f'<div class="mp-desk">{it["paper"]}</div>{it["notes"]}'; links = f'<a href="the-monthly-patch-{month}.pdf">Open the PDF</a> &nbsp; <a href="cover.webp">See the cover</a>'
            except Stop as e: say, body, links = f"Can't show it yet. {e}", "", ""
            print(say, flush=True); seen["at"] = at
            seen["page"] = alone(f'<div class="mp-screen"><pre>{html.escape(say)}</pre><p>{links} &nbsp; Save the file, then reload this page.</p></div>{body}', "<style>:root{--text-secondary:#4B4057;--accent-subtle:#EFE6FA}body{margin:0;padding:24px;background:#F7F5FA;font:16px/1.6 system-ui}.mp-screen{max-width:1000px;margin:0 auto 20px}.mp-screen pre{white-space:pre-wrap;font:14px/1.6 monospace}</style>")
        return seen["page"].encode()
    class Desk(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a): super().__init__(*a, directory=str(work))
        def do_GET(self):
            if self.path.split("?")[0] != "/": return super().do_GET()
            page = fresh(); self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(page))); self.end_headers(); self.wfile.write(page)
        def log_message(self, *a): pass
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try: s.connect(("janedoessecurity.com", 9)); mine = s.getsockname()[0]   # which address this computer has at home. Nothing is sent
        except OSError: mine = "127.0.0.1"
    fresh(); server = http.server.HTTPServer((mine, int(os.environ.get("PORT", 8790))), Desk); print(f"\nRead it at http://{mine}:{server.server_port}/ from any computer at home. Ctrl+C stops it.", flush=True)
    try: server.serve_forever()
    except KeyboardInterrupt: print("\nStopped.")

def check(month):
    work = pathlib.Path.home() / ".cache/monthly-patch" / month; f = find(month); it, wrong, tips, count = build(f, work, draft=f.parent.parent == DRAFTS); print(report(it, wrong, tips, count) + f"\n  The PDF and cover are in {work}"); return bool(wrong)

if __name__ == "__main__":
    do = {"new": new, "preview": preview, "check": check, "publish": publish}
    if len(sys.argv) != 3 or sys.argv[1] not in do: sys.exit(__doc__)
    try: sys.exit(do[sys.argv[1]](sys.argv[2]))
    except Stop as e: sys.exit(str(e))

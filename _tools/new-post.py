#!/usr/bin/env python3
"""Start an article from its template, in the private drafts folder.
  python3 _tools/new-post.py experiment "My title"
  python3 _tools/new-post.py awarebyte "My episode"     starts an AwareByte episode, as a draft in _awarebyte/
Types: see _data/types.yml. book-test is an experiment that starts from a book in the library. To publish, move it to _posts/ with the date in front of its name."""
import datetime, pathlib, re, sys, unicodedata
ROOT = pathlib.Path(__file__).resolve().parent.parent
STUDIO = pathlib.Path.home() / "janedoessecurity/awarebyte/templates"   # AwareByte's starter is private
starters = {p.stem: p for where in (STUDIO, ROOT / "_templates") for p in where.glob("*.md")}; kinds = sorted(starters)
if len(sys.argv) != 3 or sys.argv[1] not in kinds:
    sys.exit(f'Usage: python3 _tools/new-post.py TYPE "Title"\nTypes: {", ".join(kinds)}')
kind, title = sys.argv[1], sys.argv[2].strip()
plain = unicodedata.normalize("NFKD", title.replace("\u2019", "").replace("'", "")).encode("ascii", "ignore").decode().lower()
slug = re.sub(r"[^a-z0-9]+", "-", plain).strip("-")
if not slug: sys.exit("That title has no letters or numbers to make an address from")
episode = kind == "awarebyte"; out = ROOT / ("_awarebyte" if episode else "_drafts") / f"{slug}.md"
if not out.parent.is_dir(): sys.exit("There's no _drafts folder here. It's a link to the private blog-drafts repo")
if out.exists(): sys.exit(f"{out.name} already exists, so nothing was changed")
text = starters[kind].read_text()
text = text.replace("TITLE", title.replace("\\", "\\\\").replace('"', '\\"'), 1).replace("DATE", str(datetime.date.today()), 1).replace("SLUG", slug, 1)
out.write_text(text)
print(f"Started {out.parent.name}/{out.name}. Every TODO has to go before it can be published.")
if episode: print(f"Watch it at /awarebyte/{slug}/ while you write. It's a draft, but this repo is public: anyone can read the file once it's pushed.")

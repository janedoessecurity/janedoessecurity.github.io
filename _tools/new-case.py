#!/usr/bin/env python3
"""Open a new case file. It gets the next CF number and starts as planned, with no results.
  python3 _tools/new-case.py "Password reuse" T1110.004
  python3 _tools/new-case.py "Password reuse" T1110.004 identity,human-risk      disciplines are in _data/disciplines.yml"""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent; FILE = ROOT / "_data/cases.yml"
kinds = re.findall(r"(?m)^([a-z-]+):", (ROOT / "_data/disciplines.yml").read_text())
if len(sys.argv) not in (3, 4) or not re.fullmatch(r"T\d{4}(\.\d{3})?", sys.argv[2]): sys.exit(__doc__ + "\nDisciplines: " + ", ".join(kinds))
name, technique = sys.argv[1].strip().replace('"', "'"), sys.argv[2]; picked = (sys.argv[3] if len(sys.argv) == 4 else "identity").split(",")
for k in picked:
    if k not in kinds: sys.exit(f"{k} isn't in _data/disciplines.yml. It can be: {', '.join(kinds)}")
text = FILE.read_text(); short = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
if not short: sys.exit("That name has no letters or numbers in it")
if re.search(rf"(?m)^    was: {re.escape(short)}$|^  - id: {re.escape(short)}$", text): sys.exit(f"There's already something called {short}, so nothing was changed")
last = max(int(n) for n in re.findall(r"(?m)^  - ref: CF-(\d+)", text)); ref = f"CF-{last + 1:03d}"; cut = text.index("# Background notes:")
FILE.write_text(text[:cut] + f'''  - ref: {ref}
    was: {short}
    name: "{name}"
    technique: {technique}
    official: "TODO its name on attack.mitre.org"
    tactic: TODO the TA code it's under
    disciplines: [{", ".join(picked)}]
    progress: planned
    controls:
      - {{ id: TODO, name: TODO }}
''' + text[cut:])
print(f"Opened {ref} in _data/cases.yml, as planned. Fill in the TODOs. Once it's been tested, _templates/case.yml has everything else to add.")

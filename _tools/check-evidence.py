#!/usr/bin/env python3
"""Check the Evidence Locker before a push: every file approved, unchanged, and free of obvious leaks.
It backs up a careful read. It doesn't replace one."""
import hashlib, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
BAD = {"IP address": r"\b(?:\d{1,3}\.){3}\d{1,3}\b", "IPv6 address": r"\b(?:[0-9a-f]{1,4}:){3,}[0-9a-f:]+\b", "MAC address": r"\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b",
       "email": r"[\w.+-]+@[\w-]+\.\w+", "ID": r"\b[0-9a-f]{8}-[0-9a-f]{4}-", "long token": r"\b(?=[A-Za-z_-]*\d)[A-Za-z0-9_-]{32,}\b", "private key": r"PRIVATE KEY",
       "secret": r"\b(?:password|secret|token|api[_-]?key)\s*[=:]\s*\S", "home folder": r"/home/\w+", "local hostname": r"\b[\w-]+\.(?:local|lan|ts\.net)\b", "clock time": r"\b\d\d:\d\d(?::\d\d)?\b"}

def entries(text):
    """Read the simple `key: value` lines this check needs, so it runs on plain Python."""
    items = []
    for block in re.split(r"(?m)^- (?=ref:)", text)[1:]:
        keys = dict(re.findall(r"(?m)^(?:  )?(ref|file|approved|sha256): *[\"']?([^\"'\n#]*?)[\"']? *(?:#.*)?$", block))
        items.append({"file": "", **keys, "approved": keys.get("approved") == "true"})
    return items

def problems(root):
    items = entries((root / "_data/evidence.yml").read_text())
    if not items: yield "no entries found in _data/evidence.yml"
    files = {p.name: p for p in (root / "evidence/files").iterdir()}
    listed = {i["file"]: i for i in items}
    if len({i["ref"] for i in items}) != len(items): yield "two items share a reference"
    for name in listed.keys() - files.keys(): yield f"{name}: listed, but the file is missing"
    for name, path in sorted(files.items()):
        item = listed.get(name)
        if not item or item.get("approved") is not True: yield f"{name}: not approved, so it must not be in the repo"; continue
        data = path.read_bytes(); digest = hashlib.sha256(data).hexdigest()
        if item.get("sha256") != digest: yield f"{name}: changed since it was approved. Read it again, then set sha256: {digest}"
        for n, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
            for what, rx in BAD.items():
                if re.search(rx, line, re.I): yield f"{name}:{n}: looks like it contains: {what}"

if __name__ == "__main__":
    found = list(problems(pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT))
    print("\n".join(found) or "Evidence Locker: all clear"); sys.exit(bool(found))

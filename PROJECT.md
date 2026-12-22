# Project reference

What this site is, how it fits together, and the rules it keeps. Read this first, then the [README](README.md), which has the steps for each job.

## Purpose

Jane's cybersecurity portfolio, blog and place to learn. The tagline is **Identity · Detection · Human Risk**, written exactly like that (`focus:` in `_config.yml`). Identity is sign-in, access and how accounts get compromised. Detection is spotting and investigating attacks. Human risk is social engineering, awareness and building security that works with people. Doe Corp is a fictional company on real equipment, so there's something to attack, watch and defend. The fiction supports the engineering. If something does neither, it doesn't belong.

## What's where

| Place | What it's for |
|---|---|
| Posts | Investigations, research and lessons |
| The lab | The real rack, design, experiments, case files, evidence and build log |
| Doe Corp, on the lab page | The fictional company, seen three ways |
| AwareByte | Short animated episodes about human risk |
| The Library | My books, and what happens when I investigate an idea from one |
| About | Who writes this, and what's real |

Those are the five menu places, plus Doe Corp inside the lab. New features go inside one of them.

**Doe Corp's three views** share one viewer (`_includes/doe-view.html`, `_data/views.yml`):

- **The Office**, `/lab/#doe-corp-hq`: the people. DoeOS is how you use it.
- **Infrastructure**, `/lab/#infrastructure`: the networks and systems, drawn as a building. Opens first.
- **Jane's Office**, `/lab/#janes-office`: the professional side, up close.

Only the view on show is drawn. Add `staff`, `flack`, `authur`, `barry`, `find`, `room`, `view`, `flow` or `attack` to open something, such as `/lab/?staff=kay#doe-corp-hq` or `/lab/?attack=CF-001#infrastructure`.

**How the technical work fits together:**

- **Case Files**, `/case-files/`: what I investigated and what I found, in summary. `_data/cases.yml`
- **Evidence Locker**, `/evidence/`: the files that back it up. `_data/evidence.yml`
- **Posts**: the full explanation, and what I learned.
- **Experiments**, on the lab page: the posts whose results are real.
- **AwareByte**: the human side of the same problem, where there is one.

Jane's Office is the one physical place for security work. There are no departments, and no other building.

## DoeOS

The office is the desktop, and DoeOS is the taskbar, Start menu and windows over it. Flack, AUTHur, the staff files and Barry's monitor are the same programs in both views, not copies. A new program is one `OS.add({...})`, and should wait until a real project or lesson needs it.

## One source for each thing

- People: `_data/staff.yml`. Every program uses the same ids, and first names only.
- Posts: one Markdown file. Lists, tags, the build log, related posts and Jane's Office find it themselves.
- Evidence, attacks, hardware, books: one file each in `_data/`. Name a post there and the link works both ways.
- Decisions (ADR), detections (DR), control tests (CV), firewall rules (FW) and exercises (EX): numbered records, one file each in `_data/`. The ATT&CK table is made from them, so it has no file of its own.
- Human and technical sides: an episode lists its posts under `behind:`, a post or piece of evidence lists `staff:`, and cases in `_data/cases.yml` connect them. Only link what's accurate.

## Honesty

Every claim has a label from `_data/labels.yml`, which says how far it's been built. `_data/validation.yml` says whether it's been shown to work, and the two are never mixed. *Tested* means Jane ran it. A case has three separate statuses, for the investigation, the detection and the mitigation, because spotting an attack isn't stopping it. Never invent a result, number or achievement, and never let a scripted scene look live. AI suggestions aren't results until they've been checked in the lab.

## Privacy and security

- The site is static. It has no accounts, analytics or paid services, and the demos never touch the real lab.
- Never publish passwords, keys, real addresses, device names, locations or anything about real people or employers.
- Evidence is cleaned and approved first. Drafts, scripts and story plans live in private repos.
- Never edit published evidence, or rename lab usernames.

## Look and voice

Retro terminal and late-nineties windows, in lavender, purple and green. Plain words and dry, kind humour, and nobody is mocked for a mistake. The office is rainy, small and finished: no redesigns. The character guide is private.

## Testing

1. `python3 _tools/check-site.py source`, then push a branch. GitHub builds the site and checks links, details, leaks and data.
2. The browser tests for the office, the viewer and the visitor journey are in the private studio repo, with the office's source.
3. Try it on a phone, with a keyboard, and with reduced motion.

## Known limits

- Tested in Chromium at desktop and phone sizes. Not yet on a real phone, Safari or Firefox.
- Without a graphics chip, the office still uses about half the processor. It draws fewer frames on slow computers to keep it there.
- People walking about are a little soft when you zoom right in. Furniture and seated staff are sharp.
- Now and then two people squeeze past each other in the office.
- A failed check doesn't stop GitHub Pages publishing `main`, so use a branch.

## Design freeze

From version 1.0, new work comes from learning, experiments and writing. Fix what's broken, and put other ideas in the private backlog.

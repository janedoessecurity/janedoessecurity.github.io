# janedoessecurity.com

Personal cybersecurity blog built with Jekyll and hosted on GitHub Pages.

Written by Jane, documenting the journey along the way.

## Writing posts

Start one with `python3 _tools/new-post.py experiment "My title"`. It copies the starter from `_templates/` into the private drafts folder. When it's finished, move it to `_posts/` as `YYYY-MM-DD-name.md`. The site check fails while any TODO is left.

| `type:` | For |
|---|---|
| `experiment` | something tested in the lab |
| `case-file` | one incident, from first symptom to fix |
| `research` | AI security, threats, past incidents, how things work |
| `human-risk` | social engineering, awareness, behaviour |
| `build-journal` | the rack and its networks |

Every type uses the same layout. The headings in the starters are suggestions, so delete any that don't fit. All of these are optional, and only show when they're filled in:

- `updated: 2027-01-31` after a real change, and `summary:` for a short introduction in larger text.
- `takeaways:` and `references:` are lists that show after the article.
- Evidence shows by itself when an item in `_data/evidence.yml` lists the post. Related posts are picked from shared tags and ATT&CK codes; `related: [/post-name/]` overrides them.

More front matter and formatting:

- How real is it: `label:` is `tested`, `simulated`, `designed` or `planned`, and shows in the panel under the title. The meanings live in `_data/labels.yml`, and evidence uses the same four. Anywhere else: `{% include label.html id="simulated" %}`. A tested post needs a `result:`.

- Front matter: `title`, `date`, `tags`, and an optional `description` (one or two full sentences) used on the homepage card and in link previews. `pinned: true` puts a post under "Start here".
- Tag a post `doe-corp` and it joins the lab's build log at `/lab/` and gets the Doe Corp note at the end.
- Terminal commands: use a ` ```console ` block with `$ ` prompts. The prompt shows in green and the block gets a small "terminal" label.
- Callouts: put `{: .callout}` on the line straight after a paragraph or blockquote. Add `.callout-terminal` for a green, status-style note.
- Wide diagrams: add `{: .diagram-wide}` after the image.
- Update `updated:` and the status lines in `lab.md` as the build moves on.
- `.well-known/security.txt` expires on 2027-11-30: renew the `Expires:` date before then (keep it under a year ahead).
- Doe Corp case numbers: add `case: 2` (and so on) to a Doe Corp post's front matter and it shows as `DC-002` on the post, its card and the lab build log.
- ATT&CK techniques: link the ID to its page, e.g. `[T1621](https://attack.mitre.org/techniques/T1621/)`, and it shows as a badge automatically.
- Case-file panel: add any of `phase:`, `attack: [T1621, T1110.003]`, `stack: [Keycloak, Loki]`, `result: "one line: what the post found"` (and `case:`) to a post's front matter; the panel under the title builds itself. Lab posts should always have a `result:`.
- Build / Attack / Detect / Defend labels: put `{: .phase-build}`, `{: .phase-attack}`, `{: .phase-detect}` or `{: .phase-defend}` on the line straight after a heading.
- Contents panel: appears automatically on posts with three or more `##` sections; `toc: false` hides it.
- Images: add `{: width="1600" height="1061" loading="lazy"}` after a post image (its real size), so the space is held while it loads. Leave `loading="lazy"` off the first image in a post.
- Series: add `series: aoc-2026` and `series_part: 2` to a post's front matter and it gets the series links under the title. Series and their number of parts live in `_data/series.yml`.
- Small terminal-style asides (e.g. a pun under a heading): `{: .movie-line}` after the paragraph. A section's ATT&CK techniques: `{: .attack-line}`.
- Terminal: the `>_` button, or the backtick key. Commands live in `terminal.js`; posts and volumes come from `terminal.json`, which builds itself, and `status` reads the lab page, so new posts and lab updates need nothing extra.
- Library: the books at `/library/` come from `_data/library.yml`. Move `status: next` to the book being tested; when its post is out, set `status: tested` and add `claim`, `test`, `verdict`, `stamp` and `post`. Real results only.
- Lab Defragmenter (`/lab/`): counts itself from the posts, `planned:` and the status list in `lab.md`, the attacks in `_data/ward.yml` and `_data/library.yml`.
- Kay's reception announcements (`/departments/` and `/lab/`, never posts): lines live in `_data/kay.yml`. Add `?kay` to the address to hear one straight away.
- Evidence Locker (`/evidence/`): entries in `_data/evidence.yml`, files in `evidence/files/`. This repo is public: never commit a file that isn't approved. `python3 _tools/check-evidence.py` checks for leaks, unapproved files and changes since approval. To run it before every push on a new machine, call it from `.git/hooks/pre-push`.
- Security department map (`/departments/`): rooms, their size, position and furniture live in `_data/departments.yml`, and the map lays itself out from that. `departments.js` only changes for a new kind of furniture. A room only opens when there's something real to link to.
- Outpatients on `/ward/`: made-up ailments with real advice, under `ailments` in `_data/ward.yml`. Put one in a post with `{% include ailment-chart.html id="phantom-account" %}`.
- Attack ward (`/ward/`): patients live in `_data/ward.yml` (real results only). Change an attack's `state:` there and the ward, the attack table and the Defragmenter all follow. Put a chart in a post with `{% include patient-chart.html id="password-spraying" %}`. Re-check the codes when ATT&CK gets a new version, and update `checked:`.
- Behind the Pixels (the rack on `/lab/`): see "Looking after the rack" below.
- Homepage: the lab text and the three selected posts live in `_data/home.yml`. The rack picture draws itself from `_data/hardware.yml`.
- Pages to hide from search: `noindex: true` and `sitemap: false` in the front matter.

## Checks before going live

Every push to GitHub runs "Site checks" (`.github/workflows/site-checks.yml`). It builds the site with the same Jekyll as GitHub Pages, then looks for broken links, missing post details, YAML traps, leaks and photo metadata. A failed check doesn't stop GitHub Pages publishing `main`, so try changes on a branch first:

1. `git switch -c my-change`, commit, then `git push -u origin my-change`.
2. Look at the result under Actions on GitHub. The built site is attached to each run as `site`, for trying it out.
3. When it passes, merge the branch into `main` and push.

The first half also runs here without Jekyll: `python3 _tools/check-site.py source`.

## Looking after the rack

The rack on `/lab/` and the stack table on `/lab/architecture/` both come from `_data/hardware.yml`, so each piece of hardware is described once. `architecture.md` is the place for technical detail: the diagram, networks, firewall policy, stack and decisions.

- **Add hardware:** add an entry under `items` with `rack: main` and an `at:`. `{ unit: 5.5, height: 1 }` screws it in, counting down from the top; `{ place: tray, x: 60 }` or `{ place: top, x: 60 }` stands it somewhere (`x` is % across). Give it a `phase`, `kit` and `job` too if it belongs in the stack table.
- **Move or remove it:** change `at:`. Delete `at:` and it moves to the "Planned for this rack" list; delete the entry and it goes from the table too. Empty space becomes "reserved" by itself.
- **Status:** `status:` is `online`, `fitted` or `planned`, and `note:` says more. Update the status list in `lab.md` at the same time.
- **Posts and experiments:** add `{ title: "...", url: /post-name/ }` under the item's `links:`.
- **View Blueprints:** `blueprint:` is the heading to jump to on `/lab/architecture/`: `network-topology`, `firewall-policy`, `the-stack` or `decisions`. Leave it out for no link.
- **New photo:** strip the metadata, check the background and what's on the screen, save it about 1200 and 640 pixels wide in `images/`, then update everything under `photo:`, including `alt`.
- **Another rack or expansion unit:** add an entry under `racks` (`photo` is optional), give its hardware that `rack:`, and put `{% include rack.html id="its-id" %}` in `lab.md`.
- **New drawing:** add it to `ART` in `rack.js`. Until then, an unknown `art:` shows a plain panel. Things that overlap or don't fit are reported in the browser console.
- This repo is public: no IP addresses, serial numbers or locations.

## Design system

- Site colours for light and dark live in `_sass/_variables.scss`. The parts for old-school windows live in `_sass/_retro.scss`, and look the same in both themes.
- New window: `<div class="retro-win"><div class="retro-bar"><span>Title</span></div><div class="retro-well">…</div></div>`.
- Buttons: `class="retro-btn"`, on a button or a link. Status labels: `class="retro-tag is-ok"`, or `is-info`, `is-plan`, `is-warn`, `is-bad`.
- A feature's own stylesheet only covers its layout and artwork. Use the names from `_retro.scss`, such as `var(--w-face)`, and not colour codes.
- `rack.js`, `departments.js` and the pixel patients keep their own palettes, because those are drawings.

## Brand

- Logo: the floppy with `j_` on its label (`images/favicon.svg` dark, `images/logo-light.svg` light; app icons and `logo.png` are rendered from them).
- Phases: Build › Attack › Detect › Defend. Posts set `phase:` to one of these; the tagline matches.
- Titles say what the post is about; the hook goes in `subtitle:` (shown under the title and on the card).
- Link preview cards: `~/janedoessecurity/cards/make_card.py out.png VOL "Title" "Subtitle" Phase` (AoC: `N/4` instead of the phase, for the week strip), then copy to `images/og-<slug>.png` and set `image:`.

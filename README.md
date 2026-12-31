# janedoessecurity.com

An independent cybersecurity publication, built with Jekyll and hosted on GitHub Pages. Written by Jane.

**How to:** [publish a post](#publish-a-post) · [record a lab result](#record-a-lab-result) · [log evidence](#log-evidence) · [keep the lab's records](#keep-the-labs-records) · [add hardware](#add-hardware) · [open a case file](#open-a-case-file) · [change the building](#change-infrastructure-view) · [add to Jane's Office](#add-to-janes-office) · [update the staff files](#update-the-staff-files) · [add a book result](#add-a-book-or-a-verdict-on-one) · [put it live](#put-it-live)

**Look up:** [post settings](#post-settings) · [formatting](#formatting) · [where things live](#where-things-live) · [design system](#design-system) · [brand](#brand) · [yearly jobs](#yearly-jobs)

**This repo is public.** No IP addresses, serial numbers, credentials, locations or real people, in files, photos or commit messages. Real results only.

What it's all for and how it fits together is in [PROJECT.md](PROJECT.md).

## What it's for

Learning, and enjoying it. The lab, the articles and Doe Corp can each stand alone: a small discovery is enough for a post, and an experiment doesn't need an episode.

- **Failure counts.** An experiment that didn't work is still `label: tested`, and its `result` says what happened. Wrong assumptions, abandoned designs and fixes are worth writing up.
- **The lab leads.** The building can show something new once it's real. Until then it's labelled planned or simulated.
- **Keep it easy.** No deadlines or points. If a new idea would make publishing harder, leave it out.

## Copyright

The MIT licence in `LICENSE` covers the parts that came from the Jekyll Now template, by Barry Clark. Everything else is all rights reserved unless a file says otherwise, including AwareByte, Doe Corp, the characters, the artwork and the articles. The noticeboard posters can be used free inside a workplace, unchanged and not for sale. `COPYRIGHT.md` has the details, and credits for other people's work. `copyright-page.md` is the same thing for visitors, at `/copyright/`: change both together.

# How to

## Publish a post

1. Start it: `python3 _tools/new-post.py experiment "My title"`. This puts a starter in `_drafts/`, which is a separate private repo.

   | Type | For |
   |---|---|
   | `experiment` | something tested in the lab |
   | `detection` | a detection rule: what it catches and what it misses |
   | `incident` | one incident, from the first sign to the fix |
   | `research` | AI security, threats, past incidents, how things work |
   | `human-risk` | social engineering, awareness, behaviour |
   | `build-journal` | the rack and its networks |
   | `book-test` | an experiment that starts from a book in the library |
   | `learning` | notes on something you're studying |
   | `opinion` | what you think, and why |

2. Write it. The headings are suggestions, so delete any that don't fit. Fill in or delete every TODO.
3. Make the link preview card: `~/janedoessecurity/cards/make_card.py out.png VOL "Title" "Subtitle" Phase`. Copy it to `images/og-<slug>.png`.
4. Move the post to `_posts/YYYY-MM-DD-name.md`, with the same date in `date:`. The name becomes its address, so don't change it later.
5. Give it a `desk:` from `_data/desks.yml`. That puts it on the front page by itself, newest first. To make it the main story, change `lead:` in `_data/home.yml`. A line under `summaries:` replaces its subtitle there.
6. [Put it live](#put-it-live).

The homepage, post list, tags, volumes, related posts, build log and terminal all update themselves. A post labelled `tested` is added to the experiments on the lab page.

## Open a case file

Everything about an investigation is in `_data/cases.yml`. One entry puts it in the Case Files, on the lab page, at the end of its posts, beside its evidence and in the filing cabinet in Jane's Office.

1. **Open it:** `python3 _tools/new-case.py "Phishing" T1566 email`. It gets the next CF number, starts as planned and adds a few TODOs to fill in. Never change or reuse a number, because it's the address: `/case-files/#CF-001`.
2. **Give it disciplines** from `_data/disciplines.yml`. They're the filter on the page.

The `DC-` numbers on some lab posts are a separate, older series. Leave them alone.

## Record a lab result

1. **Update the case:** in `_data/cases.yml`, change `progress:` to `in-progress` or `tested`, then add what you found. `_templates/case.yml` has every field, ready to copy. Change `updated:` each time.
2. **Keep the statuses honest.** There are three, and they're separate: how far the investigation got (`progress:`), whether a rule caught it (`detected: true`), and whether a control worked (`outcome: worked` under `controls:`). Detected doesn't mean stopped.
3. **Add the evidence:** [log it](#log-evidence) with the same ATT&CK technique, and the two link to each other. The site check refuses "Detected" or "Mitigation tested" without approved evidence labelled tested.
4. **Connect the write-up:** add the post's address to `posts:`. The link works both ways.
5. **Connect an episode**, if one fits: put the case's `was:` name under `attacks:` in the AwareByte episode.
6. In `_data/lab.yml`, update the status list and the `updated:` date. If something happened that has no post, add a line with its date under `log:`.
7. [Put it live](#put-it-live).

The write-up belongs in the post. Keep the case to a summary.

## Log evidence

1. Take out addresses, clock times, IDs, usernames that aren't fictional, and anything secret. Then read the whole file.
2. Save it in `evidence/files/` as `EV-004-short-name.ext`, using the next number.
3. Copy an entry in `_data/evidence.yml` and fill it in. `handling:` says what was removed or changed, and `posts:` links it to its posts. Set `approved: true` only once you've read it.
4. Run `python3 _tools/check-evidence.py`. It prints the `sha256:` to paste in. Run it again until it says all clear.

Never commit a file that isn't approved, because deleting it later doesn't remove it from the history. The check also runs before every push. On a new machine, call it from `.git/hooks/pre-push`.

## Add hardware

The rack and the stack table on the architecture page both come from `_data/hardware.yml`.

1. Copy an entry under `items`, and give it a new `id` and `rack: main`.
2. Say where it goes with `at:`.
   - `{ unit: 5.5, height: 1 }` screws it in, counting down from the top.
   - `{ place: tray, x: 60 }` or `{ place: top, x: 60 }` stands it somewhere. `x` is % across.
   - With no `at:`, it's listed as planned for the rack.
3. Set `status:` to `online`, `fitted` or `planned`, and say more in `note:`.
4. Add `phase`, `kit` and `job` if it belongs in the stack table.
5. Update the status list in `_data/lab.yml` if that has changed too.

Also in that file:

- **Move or remove it:** change `at:`, or delete the entry. Empty space becomes "reserved" by itself.
- **Link a post:** add `{ title: "...", url: /post-name/ }` under `links:`.
- **View Blueprints:** `blueprint:` is the heading to jump to on the architecture page: `network-topology`, `firewall-policy`, `the-stack` or `decisions`. Leave it out for no button.
- **New photo:** strip the metadata, and check the background and what's on the screen. Save it about 1200 and 640 pixels wide in `images/`, then update everything under `photo:`, including `alt`.
- **Another rack:** add it under `racks` (`photo` is optional), give its hardware that `rack:`, and put `{% include rack.html id="its-id" %}` in `lab.md`.
- **New drawing:** add it to `ART` in `rack.js`. Until then, an unknown `art:` shows a plain panel. Things that overlap or don't fit are reported in the browser console.

## Change Infrastructure View

Infrastructure View on the lab page is the systems behind Doe Corp, drawn as a building. It reads its rooms, people, equipment and map views from `_data/hq.yml`. Keep the technical details the same as the architecture page, and only add a view once the lab has something real to show in it.

- **Update a room:** change its `about:`, `label:`, `kit:` or `links:`. Kit status comes from `_data/hardware.yml`.
- **Add a room:** copy an entry and give it an `area:` in free space, plus `floor:`, `walls:` and `furniture:`. It's added to the list and the inspector, and the map grows to fit.
- **Add a building or a floor:** put its rooms on an empty plot. Each room away from the main site gets its own ground, so an upstairs is drawn beside the building, not on top of it.
- **Add a person:** Doe Corp has six staff: Kay, Jane, Clive, Barbara, Alan and Viktor. For a visitor, copy an entry under `people:`, give them a route through the doorways, and add `scenes: [mfa-fatigue]` so they only appear while that scene plays.
- **Add an everyday object:** `furniture:` takes `is: prop` with the name of a drawing. It has no label, because it isn't part of the lab. Under `equipment:`, `aside:` can be a list, and takes turns. The scene guide lists them.
- **Add a view:** `shows: path` draws numbered steps between rooms, and `shows: rules` draws the firewall policy.
- **If the firewall policy changes,** change `rules:` (each with its `fw:` number) and `denies:` as well as the architecture page, `_data/policies.yml` and EV-002.
- **The VLANs view** is what Infrastructure opens on. Every network always has a coloured line round its rooms and a tag, in all three views. `label: operational` makes the line solid, and anything else is dashed. `tag:` is where the tag goes, and `devices:` is its second line. Its legend comes from `networks:`, and picking one lights every room and piece of equipment whose `network:` matches, wherever it is in the building. A network's panel is built from its entry (`trust:`, `roles:`, `assets:`, `logs:`), and its rules, telemetry and tests come from `_data/policies.yml`, `_data/telemetry.yml` and `_data/validations.yml`. Say only what's documented: leave a line out rather than guess. Addresses are never published. `vlan_view:` is the status bar wording.
- **Solid or dashed** is never chosen by hand. A rule's line follows its `label:` in `_data/policies.yml`, and a Log Trail step its own `label:`. Designed, implemented and validated are shown as three separate steps, so changing a `label:` never makes something look tested: only `check:` does, and that needs evidence.
- **Traffic flow** is a button in the Network view, and off until it's pressed. It draws the same rules through the gateway. Its wording is under `flow:`. To link to it: `/lab/?view=network&flow=1#infrastructure`.
- **Show an attack on the building:** once a case is `progress: tested`, copy an entry under `attacks:`. `ran:` is what really happened and is drawn solid, and `design:` is the route it would take in the finished lab, always dashed. Everything else comes from the case and the records that name it. To link to one: `/lab/?attack=CF-001#infrastructure`.
- **What the lab page opens on** is the view with `default: true` in `_data/views.yml`.
- **Flack and AUTHur** aren't on the Infrastructure toolbar. They open from the small office's Start menu, and `?flack=` and `?authur=` links to the building still work.

New kinds of furniture and floor patterns go in the explorer script, with the rest of the building's drawing code in `~/janedoessecurity/doe-corp-hq/`. Run the embed build script there afterwards, and don't edit `doe-corp-hq/index.html` by hand.

The rendered look is in `doe-corp-hq/art/`, made by `~/janedoessecurity/doe-corp-hq/art/build-art.sh`. A room uses it once it has an entry in `ART_ROOMS` in `~/janedoessecurity/doe-corp-hq/art.js`. A new room shows as plain pixel art until then.

### Light, weather and Quiet Company

The selector at the top right of the building has four looks (Monday Morning, Rainy Afternoon, Golden Hour, Working Late), the original daylight, and Automatic, which follows the visitor's clock. It's laid over the finished art, so nothing needs redrawing. Map views, drills and alerts always use the original daylight, and so do demonstrations unless someone picks a look.

**Quiet** leaves just the office, with no labels, captions or chatter. To open the building that way: `/doe-corp-hq/?embed=1&scene=building-tour&autoplay=0&quiet=1&light=rain`. `light` can be `auto`, `day`, `morning`, `rain`, `golden` or `late`.

## Make an AwareByte episode

The guides and blank starters for AwareByte, Flack, AUTHur and Barry are in the private `awarebyte-studio` repo, in `~/janedoessecurity/awarebyte/`. Keep plans and unfinished scripts there.

AwareByte is the animated series at `/awarebyte/`. Each episode is one file in `_awarebyte/`, and the player, summary, transcript and catalogue entry are all made from it. One episode, one lesson.

Episodes are set in the small office (`set: small`), on the light they choose (`light: rain` is the usual). The first six keep the furniture they were made with, because they're under `first_office:`. Its places, marks, cameras and props are under `small:` in `_data/awarebyte.yml`, and the stage that plays them is the end of `~/janedoessecurity/doe-corp-hq/small/small.html`. It never changes the office on the lab page. The series' conventions, the voices and the sounds are in the private `~/janedoessecurity/awarebyte/AWAREBYTE_SERIES_BIBLE.md`. Sound is on once somebody presses Watch, unless they've turned it off before. A spoken line can carry `audio:` (a prepared recording) and `ms:` (its length); without them the words are timed as usual. `mood:` on a line picks the face beside the words, from `awarebyte/faces/`, and how that person stands or sits. `react:` does the same for somebody who isn't speaking. Everything is a finished file: nothing is generated while somebody watches, and no key is ever on the site.

1. **Start:** `python3 _tools/new-post.py awarebyte "My title"`. `_awarebyte/one-size-fits-all.md` is the worked example.
2. **Write the scenes.** The scene guide lists every place, mark, object, state and pretend screen.
3. **Write the question** under `decisions:`. One answer has `correct: true`, and every answer has `feedback:`. Add `then:` to show what would have happened.
4. **Link research** under `behind:`, if there's any. Only link posts that support the lesson, and say what they didn't test. Doe Corp's incidents are fictional, so never present one as a result.
5. **Link it to an attack**, if it goes with one: `attacks: [phishing]`, with the case's `was:` name from `_data/cases.yml`. The case file links to the episode once it's published. If the episode is about a neighbouring problem and not the same one, say so under `differs:`, and that line is shown beside the link.
6. **Watch it** at its own address. `/awarebyte/preview/` shows the front page with every draft on it. Try it on a phone, and with the pace set to "My own".
7. **Run the site checks.** They name anything that doesn't exist, and work out the real length.
8. **Publish:** check the advice and set `reviewed:` to today's date, then `status: published` and `sitemap: true`. To take it down, undo the last two.

A draft isn't listed on the site and asks search engines to stay away, but it isn't secret: once it's pushed, anyone can open its address or read the file in this repo.

**The opening credits** are the same for every episode in the small office, and nothing needs doing to get them. They're `titles:` in `_data/awarebyte.yml`, `awarebyte-titles.js` and the close-ups in `awarebyte/shots/`, cut to the beat of the theme. A first scene marked `cold: true` plays before them.

**An annual special** adds one line, `special: { stamp: "Christmas Special", year: 2027 }`. After the usual credits, a paper title card appears and gets a rubber stamp. It needs `audio_pack: /awarebyte/audio/series-festive` for the sound. `goodbye:` adds a line to the closing credits.

**A teaser, three takeaways and a scene after the credits** are optional, and "An Exciting Opportunity" has all three. `teaser:` is a sentence shown above the player in place of the topic, so the story isn't given away, with "Episode 07 · 8 minutes · Interactive" under it. The topic still goes in the catalogue and above the summary. `takeaways: [{ word: "Verify", text: "..." }]` replaces the summary's list with a word and a sentence each. Keep `summary: do:` as well, because the checks read it. A last scene with `after: true` plays once the closing credits have finished. Keep it under fifteen seconds, with no lesson in it.

In a scene, `sound: open` and `sound: close` are the series theme (twenty and ten seconds of music), not doors: the player uses them for the opening and the closing, and a scene shouldn't. `sound: alert` is a security tool's two pips. The player has a Music button beside Sound, which silences only the theme. `reassure:` (a list of short lines) is shown prominently under the takeaways.

A scene with `continues: true` carries straight on from the one before: no fade and no pause, only a new chapter on the bar. Give it the same cast, light and camera as the scene before ends with. A close shot can mirror somebody with `flip: [clive]` (or `flip: true` for a single), for two people who were both drawn facing the same way. `security-front` is a mark a step back from the Security door.

A question can ask for advice instead of a right answer. Give the decision `go:` (the button's words, such as "See what Viktor did →"), and optionally `label:`, `context:` and a `heading:` on each answer. Every answer then shows its own feedback and one button that carries on with the story: no second try, and nothing changes in the story. Behind the Byte can have `real:` with a `heading`, `about` and `sources` (each `name`, `title`, `url`, `about`) for outside reports the episode draws on.

**A phone conversation, a video call and a note after the story** were added for "A Familiar Face". `show: phone` takes `lines:` and `me:` for a conversation on somebody's own phone, and `face: alan` puts that person's usual photograph beside the name. A close shot becomes a video call with `call: { title: "Alan", status: "Video call", self: barbara }` on the `cut:`, repeated on every cut that stays on the call, and `alt:` on the first one for anybody who can't see it. The caller is drawn exactly as usual: never add a glitch, because the lesson is the check and not the face. `{ card: ["…", "…"], ms: 9000 }` fades the picture to black and shows a few plain words, for what was found out afterwards. `support:` in the front matter is one sentence under the summary's heading, and a decision's `carries:` is the transcript's line about what the character really did. `sound: ping` is a message on a phone and `sound: ring` an incoming call. The printer has a `printing` state, and `barbara-desk` is a place and a camera.

**While it loads,** the Watch button says "Opening the office…" and, if that takes more than a couple of seconds, a few other things (`WAITS` in `awarebyte.js`). Nothing waits for them. The office starts loading when somebody points at Watch or tabs to it.

**Close shots** are a step: `cut: [jane, kay]`, or `cut: jane`. `awarebyte-shots.js` shows them, from the same pictures. The next `camera:` goes back to the office. `over: jane` looks past Jane's shoulder, and `frame: near` leans in. An `action:` with `wait: false` stays up for as long as the `pause:` after it. `ms:` is when the talking stops, not the length of the file.

The catalogue picture is 1200 x 675. `node --experimental-websocket thumbnail.mjs` in `~/janedoessecurity/awarebyte/` photographs a scene. The comment at the top shows how.

Nothing in an episode touches the lab. It plays in its own copy of the building, and the lab page never loads the episode code.

The player adds no third-party code and uses no outside services. The AwareByte wordmark was drawn from Inter ExtraBold (SIL Open Font License 1.1, which allows this), and the artwork was made for this site. Write any other font, sound or picture you add here, with its licence.

## Add to Flack

Flack 98 is Doe Corp's messaging app, opened from the building on the lab page. Its conversations are in `_data/flack.yml`. To add one, copy a block from the blank one kept with the guides.

The Flack guide covers channels, reactions, notifications, security exercises, using it in an episode and showing a conversation in a post.

## Change AUTHur

AUTHur 98 is Doe Corp's identity program: accounts, sign-in methods and who can open what. The accounts are in `_data/authur.yml`, and all of them are made up.

The AUTHur guide covers accounts, applications, groups, lab snapshots and using it in an episode. Never connect it to the real Keycloak.

## Add to Jane's Office

The room at `/lab/#janes-office` fills itself from what's already on the site:

- **A book:** add it to `_data/library.yml`. It gets a spine on the shelf, in its own colours.
- **A post, a case, some research or an episode:** publish it as usual. The notebook, case files, screens and awareness pile show the newest.
- **A verdict:** confirm it in `_data/verdicts.yml`, and it appears on the typewriter.
- **What an object says, or where it leads:** `_data/janes_office.yml`. The site checks say if it's out of step with the room.
- **The room's design is finished,** as of December 2026. New work goes in the lists above, not into more furniture.
- **A new object, such as another certificate:** this has to be drawn first. The steps are in the small office's own README, in the studio repo.

Only true things go in: nothing unearned, and nothing about home or an employer.

## Keep the archive

The disk in Jane's Office and the page at `/archive/` are the same thing, from `_data/archive.yml`. Each December, about an hour is plenty:

1. **Photograph it.** Save real pictures of the pages as they are in `images/archive/<year>/`, 1200 x 750. Never remake an old look.
2. **Add the year** to the end of `_data/archive.yml`, with a label, its files and the name of its tag.
3. **Reflect, if you want to.** `_templates/annual-reflection.md` has the six questions, which are also in the notebook in Jane's Office. Write it privately first. Only the parts anybody may read come here.
4. [Put it live](#put-it-live), then tag it: `git tag -a archive-2027 -m "The site in December 2027"` and `git push origin archive-2027`. That keeps the whole site and its source exactly as it was.

As things happen, not only in December:

- **A milestone:** `_data/milestones.yml` fills the desk drawer. It needs a date and a link to something published that proves it.
- **Looking back:** `looking_back:` in a post's front matter, or on a case, adds a dated note underneath. The original stays as it was.
- **A reading note:** `notes:` on a book in `_data/library.yml`. Add to them and keep the old ones.
- **Retired equipment:** move it to `retired:` in `_data/hardware.yml`. It's listed on the architecture page.
- **`doecorp --history`** in the terminal counts everything itself.

## Add a poster to the noticeboard

The corkboard in the main office opens a noticeboard of security posters, from `_data/posters.yml`.

1. Copy an entry, with the next `number:`. Keep it to three things people can do, and link an episode or a post if one fits.
2. Run the poster maker in the studio repo (it is with the AwareByte guides), from this folder. It makes the picture, the PDF and the preview in `awarebyte/posters/`.
3. Look at each one at full size. Check the advice, and set `reviewed:`.

To take one down, add `retired:` and `why:`. It moves to the older posters and stays available.

## Update the staff files

Clicking someone in either view of Doe Corp opens their file in Personnel Manager 98. It all comes from `_data/staff.yml`.

- **Change a file:** edit the person's entry. The biography, activities and quotes take turns, so add as many as you like. Each person has three `traits:`, and the last one is the joke.
- **Names:** first names only. `surname:` is optional, and only shows in formal records.
- **Change their colours:** edit `look:`. The original drawing changes straight away, and the figures and portraits when they're next rendered.
- **Link a post or evidence to someone:** put `staff: [jane, clive]` in the post's front matter, or on the item in `_data/evidence.yml`. It appears under their incident history.
- **Add an incident:** add it under `incidents:`, with a label and what each person did. Only add what's really on the site.
- **Add a conversation:** add lines under `conversations:`, or `rarely:` for an occasional one. Visitors can turn these off with the Chatter button.
- **Show someone in a post:** `{% include staff.html id="clive" %}` adds a card that opens their file. To link straight to a file: `/lab/?staff=clive#doe-corp-hq`.
- **Add a person:** they need an entry here, someone with the same `id` in the building, and two portraits in `doe-corp-hq/staff/`.

The people are fictional, but the controls are real claims about the lab. When one is built or tested, change its `label:` under `controls:` or `apps:`.

The window itself is the personnel script and stylesheet in `~/janedoessecurity/doe-corp-hq/`, and the portraits come from the portraits script in its `art` folder. Run the embed build script and the small office's build script after changing the window, because both views use it.

## Keep the lab's records

The Lab and Architecture pages fill themselves from small files in `_data/`. Say something once, and every table, case file, rack panel and post that needs it picks it up. Starters for all of them are in `_templates/lab-records.yml`.

| To | Change |
|---|---|
| Add equipment | `_data/hardware.yml`. Use `records:` to list the decisions and tests it goes with |
| Change how far something's been built | `label:` on its line in `_data/lab.yml`, then `updated:` at the top. Move its box in `_data/topology.yml` from target to today |
| Say what you're working on | `now:` in `_data/lab.yml` |
| Record a decision | `_data/decisions.yml`, as ADR-011 and so on |
| Document a detection | `_data/detections.yml`, as DR-003 and so on |
| Record a control test | `_data/validations.yml`, one for each control and scenario |
| Record an incident exercise | `_data/exercises.yml` |
| Add a log source | `_data/telemetry.yml` |
| Add or test a firewall rule | `_data/policies.yml` |
| Update ATT&CK | nothing. The table is built from tested cases, detections and control tests |
| Choose the latest finding, near the top of /lab/ | `featured:` in `_data/lab.yml`. It has to be a tested case |
| Give planned work its engineering question | `question:` on its line under `status:` in `_data/lab.yml` |
| Add or retire a known limitation | `limits:` in `_data/lab.yml`. Take a line out when it stops being true |
| Connect a finding to people | `human:` on the case in `_data/cases.yml`, only where there's something real to say |
| Add a build milestone or a dated photo | `log:` in `_data/lab.yml` |
| Say what's different in a real company | `beyond:` on the case in `_data/cases.yml` |
| Connect it to Doe Corp | `staff:` on the post or evidence, and `behind:` in an AwareByte episode |

**Publish an investigation, in order:** run it, then [log the evidence](#log-evidence), write the post and label it `tested`, update the case in `_data/cases.yml`, add the detection and the control test, and change `updated:` in `_data/lab.yml`.

**Built and proven are different questions.** `label:` says how far something's been built, from `_data/labels.yml`. `check:` says whether anyone has shown that it works, from `_data/validation.yml`. The site checks refuse a result with no tested evidence behind it, and a control test that disagrees with its case.

Numbers never change and are never reused. If a line is missing nothing is shown, so leave out what you don't know.

## Add a book, or a verdict on one

Each book is one entry in `_data/library.yml`. It fills the shelf at `/library/`, the book's catalogue card and the bookcase in Jane's Office.

1. **Add a book:** copy `_templates/book.yml` into `_data/library.yml`, where the book sits on the shelf. Most lines are optional, and a missing one shows nothing.
2. **Change how it looks:** `colour:`, `ink:`, `band:`, `width:` and `height:` draw the spine, on the page and in the office.
3. **Note an idea for later:** add `idea:` or `question:`. Put `status: next` on the one you're looking at next. A book doesn't need either.
4. **Link an investigation:** `cases:` for a case file, `posts:` for an article. The link works both ways.
5. **Give a verdict:** finish the investigation and publish the post (`python3 _tools/new-post.py book-test "My title"`), then add a record to `_data/verdicts.yml`, following the example at the top of that file. Delete the `[]` the first time. Set `confirmed: true` only when it's your own result.
6. **The typewriter:** nothing to do. It shows the newest verdict. A photo of the real typed page is optional: strip its metadata and save it in `images/`.
7. **Jane's Office:** nothing to do. The spine and the verdict appear there too.

A verdict is about one idea, not the whole book. `method:` says whether it was practical testing, reading or analysis, and `limits:` says what it doesn't show. The verdicts are in `_data/verdict_types.yml`, the methods in `_data/methods.yml` and the subjects in `_data/subjects.yml`. The machine is drawn in `typewriter.js`, under `MACHINE`.

There are no subject filters yet: 20 books don't need them. Every book already has its `subjects:` for when they do.

## Publish The Monthly Patch

A one-page newspaper in the Library, at `/library/the-monthly-patch/`. One page, once a month, about two minutes to read. It's independent: nothing about work, and nobody pays to be in it. Until the first issue is published, that page, the Library and the office's copy all show the launch announcement in `_includes/monthly-patch-launch.html`.

Every issue has the same four features, and 300 to 400 words in all:

| Feature | What it is |
|---|---|
| Under the microscope | the main article, 150 to 200 words, with its sources |
| In brief | three items of 30 to 40 words, each with a source |
| The human factor | a three-panel cartoon with the AwareByte cast, one lesson, and a link to its episode |
| The last byte | one dry line, 10 to 25 words |

1. **Start it:** `python3 _tools/monthly-patch.py new YYYY-MM`. The draft is one Markdown file in the private drafts repo, copied from `_templates/monthly-patch.md`. Notes in the file say what goes where.
2. **Write it:** replace every TODO. Number a source under Sources, then cite it with `[1]`. Start your own opinion with `My view:`, so it's kept apart from the facts. The masthead's date and "in Review" month come from the issue's month; `dated:` and `review:` change them.
3. **Draw it:** save one drawing for each panel beside the draft, as `human-factor-1.webp` and so on. Each is 4:3, on white or ivory, with its top third left empty for the speech bubbles. The bubbles and the lesson are typed in the draft, so the words can change without a new drawing. The link under the cartoon comes from three settings at the top of the draft: `episode:` (its title), `episode_link:` (where it goes) and `episode_length:` (like `6 minutes`). A panel without its drawing says "Drawing to come", and the issue can't be published.
4. **See it:** `python3 _tools/monthly-patch.py preview YYYY-MM` shows the page and the PDF, and updates when you save. It opens on a phone on the same network too. It picks the largest type that fits, and says roughly how many words to cut if it doesn't.
5. **Publish it:** `python3 _tools/monthly-patch.py publish YYYY-MM`. It refuses if anything is unfinished, unsourced, undrawn or cut off. Then commit it and [put it live](#put-it-live). The Library, the archive, previous and next, and the copy on the office's side table update themselves.

**The cast:** the Human Factor cartoon is the one place the AwareByte characters appear. The articles stay real: no Doe Corp incidents, and nothing invented.

**The odd extra:** From the workbench, Unpatched, In practice and Worth reading still work when a month earns one. Add the heading, and the preview says whether it fits.

**Following it:** `/library/the-monthly-patch/feed.xml` is a feed of the issues alone. It fills itself in. The notice under every issue is `_includes/monthly-patch-follow.html`; an email edition would be a second item in its list.

**The credit:** "Written and edited by" under the masthead is `BYLINE` at the top of `_tools/monthly-patch.py`, so every issue carries it. Publish an issue again to give it a changed credit.

**The business:** AwareByte for Business is mentioned in one place only, a `## From this research` section in the issue file, and only while `show_business_links` is on in `_config.yml`. It's shown under the web edition with a note that it's my own business, and never on the page or in the PDF. Leave it out unless it has really made something from that month's research. The cartoon's link goes to the episode, not to the business.

**Corrections:** edit `_monthly_patch/YYYY-MM/issue.md`, add a dated line under Corrections, and publish that month again. The page and PDF are made from the same file, so never edit them directly.

## Put it live

A failed check doesn't stop GitHub Pages publishing `main`, so use a branch:

1. `git switch -c my-change`, then commit.
2. `python3 _tools/check-site.py source` catches most mistakes straight away.
3. `git push -u origin my-change`, then look under Actions on GitHub. "Site checks" builds the site with the same Jekyll as GitHub Pages. It looks for broken links, missing details, YAML traps, leaks and photo metadata.
4. To try the built site, download `site` from that run, unzip it, and run `python3 -m http.server` inside it.
5. When it passes, merge it: `git switch main`, `git merge my-change`, `git push`.

If something goes wrong on the live site, `git revert <commit>` and push.

# Look up

## Post settings

Every post needs `title`, `date`, `description`, `tags`, `volume`, `image` and `image_alt`. The rest is optional:

| Setting | What it does |
|---|---|
| `subtitle` | the hook, under the title and on the card |
| `type` | the kind of article, beside the date (`_data/types.yml`) |
| `desk` | the section it belongs to: `threat-research`, `identity`, `human-risk` or `lab` (`_data/desks.yml`). Every post needs one |
| `label` | how real it is: `operational`, `tested`, `in-progress`, `designed`, `planned` or `simulated` (`_data/labels.yml`). A tested post needs a `result` |
| `phase` | `Build`, `Attack`, `Detect` or `Defend`. Lab posts need one |
| `result` | one line saying what the post found. Lab posts should have one |
| `attack` | ATT&CK codes, such as `[T1621, M1032]` |
| `environment` | one line saying what it ran on |
| `stack` | tools used, such as `[Keycloak, Loki]` |
| `case` | `2` shows as DC-002 |
| `summary` | a short introduction in larger text |
| `updated` | `2027-01-31`, after a real change |
| `takeaways`, `references` | lists shown after the article |
| `awarebyte` | one true sentence on what AwareByte for Business is making from this research. Adds "From this research" after the article |
| `related` | `[/post-name/]` chooses the related posts by hand. Otherwise they come from shared tags and ATT&CK codes |
| `series`, `series_part` | joins a series from `_data/series.yml` |
| `toc: false` | hides the contents panel, which shows with three or more `##` headings |
| `noindex: true`, `sitemap: false` | together, hide a page from search |

The tag `doe-corp` puts a post in the lab's build log. Leave out any setting that doesn't apply, and its row isn't shown.

**Elsewhere at Doe Corp**, at the end of a post, fills itself in from whatever names that post. Say it once and the link works in both directions:

| To link a post to | List the post in |
|---|---|
| evidence | `posts:` in `_data/evidence.yml` |
| a case file | `posts:` in `_data/cases.yml` |
| hardware | `links:` in `_data/hardware.yml` |
| a book | `posts:` in `_data/library.yml`, or `post:` in `_data/verdicts.yml` |
| an AwareByte episode | `links:` under `behind:` in the episode |

## Formatting

| To get | Write |
|---|---|
| Terminal block | a ` ```console ` block with `$ ` prompts |
| Callout | `{: .callout}` on the line after a paragraph or quote. Add `.callout-terminal` for a green one |
| Phase label on a heading | `{: .phase-build}`, `{: .phase-attack}`, `{: .phase-detect}` or `{: .phase-defend}` on the next line |
| ATT&CK badge | link the code to its page: `[T1621](https://attack.mitre.org/techniques/T1621/)` |
| A section's ATT&CK line | `{: .attack-line}` after the paragraph |
| Small aside | `{: .movie-line}` after the paragraph |
| Image | `{: width="1600" height="1061" loading="lazy"}` after it, with its real size. Leave `loading` off the first one |
| Wide diagram | `{: .diagram-wide}` after the image |
| Honest label | `{% include label.html id="simulated" %}` |
| Case file | `{% include case-file.html ref="CF-001" %}` |
| Background note | `{% include case-note.html id="password-reuse" %}` |

## Where things live

| Page or feature | Change it in |
|---|---|
| The front page: main story, pictures, summaries and the business notice | `_data/home.yml`. The layout is `index.html` |
| Desks, the sections of the publication | `_data/desks.yml`. A desk with nothing to show stays off the front page |
| Main menu | `_data/menu.yml`. Put new features inside one of these places, and don't add to the list |
| AwareByte for Business | `awarebyte-business/`. See [its brand](#awarebyte-for-business) |
| Lab menu | `_includes/lab-nav.html`. A Markdown page joins it with `parent: /lab/` and `lab_tab: architecture` |
| The lab's System Properties, status list and build log | `_data/lab.yml` |
| Experiments on the lab page | nothing: it lists every post labelled `tested`, after the one under `featured:` |
| Decisions, detections, control tests, exercises, telemetry, firewall rules | [Keep the lab's records](#keep-the-labs-records) |
| Today and target diagrams | `_data/topology.yml` |
| What the status labels mean | `_data/labels.yml` |
| Buttons under the viewer | `_includes/hq-doors.html` |
| Big diagram, networks, firewall matrix, threat model | `architecture.md` |
| Rack and stack table | `_data/hardware.yml` |
| Case Files and background notes | `_data/cases.yml`. Security disciplines are in `_data/disciplines.yml`, and the cabinet is drawn in `case-files.js` |
| Evidence Locker | `_data/evidence.yml` and `evidence/files/` |
| The three views of Doe Corp and what's said about them | `_data/views.yml` |
| Infrastructure View's rooms and equipment | `_data/hq.yml` |
| The office, DoeOS and its programs | the small office's folder in the studio repo. Its plan is there too |
| AwareByte episodes | `_awarebyte/` |
| Flack conversations and statuses | `_data/flack.yml` |
| AUTHur accounts, applications and groups | `_data/authur.yml` |
| Barry the canary and Canary Monitor 98 | `_data/canary.yml`. When the real one is running, see the Barry guide |
| AwareByte wording, floor marks and object states | `_data/awarebyte.yml` |
| Doe Corp staff files | `_data/staff.yml` |
| Library shelf | `_data/library.yml`. Also fills the bookcase in Jane's Office |
| The Monthly Patch | [its own steps](#publish-the-monthly-patch). The design is in `monthly-patch.css`, and the page around it in `_layouts/monthly-patch.html` |
| What's in Jane's Office | `_data/janes_office.yml` |
| The archive, the disk and the desk drawer | [Keep the archive](#keep-the-archive) |
| The noticeboard | `_data/posters.yml` |
| Book verdicts and the typewriter | `_data/verdicts.yml` |
| Kay's announcements | `_data/kay.yml`. Jokes only, never lab status. Add `?kay` to the address to hear one straight away |
| Volumes (the floppies) | `_data/volumes.yml` |
| Terminal (the `>_` button, or the backtick key) | `terminal.js`. Posts, volumes and `status` update themselves |
| Lab Defragmenter | nothing: it counts posts, the status list, attacks and books |
| Starters for new posts | `_templates/` |

## Design system

- The publication is ink on ivory paper with one lavender: the front page, articles, archive, header and footer are in `_sass/_editorial.scss`. A thick rule starts a section and a thin one divides it. No boxes, shadows or round corners.
- Newsreader is for headlines and articles, Inter for labels and the lab's pages, JetBrains Mono for anything technical. The Monthly Patch has its own typefaces, so it always looks like a different paper.
- Site colours for light and dark live in `_sass/_variables.scss`. The parts for old-school windows live in `_sass/_retro.scss`, and look the same in both themes.
- New window: `<div class="retro-win"><div class="retro-bar"><span>Title</span></div><div class="retro-well">…</div></div>`.
- Buttons: `class="retro-btn"`, on a button or a link. Add `retro-btn-main` for the main one in a group. Add `retro-btn-big` to one beside it that should match its size. Coloured tags: `class="retro-tag is-ok"`, or `is-info`, `is-plan`, `is-warn`, `is-bad`.
- A feature's own stylesheet only covers its layout and artwork. Use the names from `_sass/_retro.scss`, such as `var(--w-face)`, and not colour codes.
- `rack.js` and the filing cabinet keep their own palettes, because those are drawings.
- Try changes in light, dark, on a phone, with the keyboard and without JavaScript.

## Brand

- Logo: the floppy with `j_` on its label (`images/favicon.svg` dark, `images/logo-light.svg` light; app icons and `images/logo.png` are rendered from them).
- Phases: Build › Attack › Detect › Defend. The tagline matches.
- Titles say what the post is about, and the hook goes in `subtitle:`.
- Preview cards for Advent of Cyber use `N/4` instead of the phase, for the week strip.

## AwareByte for Business

The commercial site is `awarebyte-business/`, with its own layout, styles, font and logo files. The rules for the logo, colours and type are on its brand page, `awarebyte-business/brand/index.html`.

- **Say what exists.** Anything not built yet is marked planned. No made-up customers, figures or prices.
- **The tagline** is "Security awareness. Without the friction." It's written in `awarebyte-business/index.html`, the layout, the footer include, the brand page and the notice on the front page (`index.html`).
- **The Studio demo** is `awarebyte-business/studio/customise/index.html`, drawn by `awarebyte-business/customise.js`. Each scene is HTML sized in container units: words go in `.fr-in` and pictures in `.fr-side`, which never share space. Add a scene to `SCENES`, and a setting to `DEFAULTS`, the form and a scene. The cast pictures in `awarebyte-business/studio/cast/` are copies, so the folder still moves by itself. The catalogue is `awarebyte-business/studio-data.js`: `flagship: true` marks the one template with a demo, and the rest show as planned.
- **Say what exists.** A filled dot (`status is-here`) is something that works today. An empty one (`status`) is planned. No prices, customers or figures until they're real.
- **Early access** is an email link with three questions in it (`#shape` on the landing page). Nothing is collected on the site.
- **It's kept apart from the public site** by two switches in `_config.yml`. `show_business_links: false` takes every mention of it off the public site: the notice on the front page, the footer, the line under the AwareByte series, and "From this research" under an article or The Monthly Patch. `business_noindex: true` puts `noindex, nofollow` on each of its pages, from `_layouts/awarebyte-business.html`. Its pages are always there at their own address, and each sets `sitemap: false`. There's no line for it in `robots.txt` on purpose: a crawler has to read a page to see `noindex`, and a line there would name the address.
- **To launch it:** set `show_business_links: true`. When it should be found by search as well, set `business_noindex: false` and take `sitemap: false` off its pages.
- **To move it to its own domain:** copy the folder, `_layouts/awarebyte-business.html` and `_includes/awarebyte-business/`. Then set `awarebyte_base: ""` and `awarebyte_parent: "https://janedoessecurity.com"` in `_config.yml`.
- The logos and the stand pictures are made by scripts in the private studio, in its awarebyte-brand folder.

### Before it becomes an application

Today it's static pages: no accounts, no uploads, nothing stored, and it should stay that way until each of these has been designed and reviewed. None of them belongs in this repo.

| When it needs | Decide first |
|---|---|
| Uploaded logos and brand files | where they're kept, who can read them, file types and size limits, scanning, and how they're deleted |
| Accounts | a hosted identity provider over anything home-made, MFA, and what a customer's staff can see |
| More than one customer | every record carries its organisation, checked on the server, and tested by trying to read somebody else's |
| Payments | a hosted checkout, so card details never touch the site |
| Customer information | what's collected and why, how long it's kept, a privacy notice, and UK GDPR registration |

The static site can stay as the public front on its own domain, with the application beside it on a subdomain. Templates, campaigns and research would then share one described format, starting from `awarebyte-business/studio-data.js`.

## Retired pages

`/ward/` and `/departments/` only send people on to the Case Files, so keep them. The pages, their pixel art and their data are in the `v1.0` tag: `git show v1.0:ward.js`.

## Yearly jobs

- Each December, [add the year to the archive](#keep-the-archive).
- Renew `Expires:` in `.well-known/security.txt` before 2027-11-30, keeping it under a year ahead.
- When ATT&CK gets a new version, check the codes in `_data/cases.yml` again and update `checked:`.

## How the four fit together

- **Jane Does Security** is the publication: research, the lab and the portfolio. It builds reputation.
- **The Monthly Patch** is its monthly paper. It builds an audience, and it's independent.
- **AwareByte for Business** is the commercial product. It builds the business, and it's always labelled as mine.
- **Doe Corp** is where ideas are tested and where the episodes are set. Readers find it; it doesn't define the rest.

One piece of research can become several things, in this order, and it can stop at any step:

1. Research it, with sources.
2. Write about it in The Monthly Patch, or as an article.
3. If it can be tried safely, try it in the lab and record the result.
4. If it would help a workplace, make an AwareByte resource from it.

The links go one way at a time and only where they're true: `awarebyte:` on an article, and `## From this research` in an issue. There are no other calls to action for the business in editorial pages.

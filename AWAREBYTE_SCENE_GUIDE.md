# AwareByte scene guide

What an episode can use: places, people, objects and pretend screens, and how to ask for them. To start, publish or check an episode, see "Make an AwareByte episode" in `README.md`.

An episode is one file in `_awarebyte/`. `_awarebyte/one-size-fits-all.md` is the worked example and `_templates/awarebyte.md` is the blank one. The site check fails if an episode names something that doesn't exist, and if this guide is missing a room, mark, object or state.

## Writing a scene

```yaml
- id: by-the-kettle
  name: "By the kettle"
  room: kitchen
  cast: { kay: kettle-left, viktor: kettle-right, clive: away }
  objects: { noticeboard: temporary-poster }
  camera: { size: medium, of: [kay, viktor] }
  dialogue:
    - { speaker: kay, text: "Have you seen the new poster?" }
    - { object: mobile-phone, state: incoming-call }
    - { move: viktor, to: noticeboard }
```

Every scene starts fresh: people at their own desks and objects in their normal state, except where `cast:` and `objects:` say otherwise. If something should still be there in the next scene, say so again.

| Step | What it does |
| --- | --- |
| `{ speaker: kay, text: "..." }` | Somebody speaks. `hold: 500` keeps it up half a second longer |
| `{ pause: 900 }` | Silence, in thousandths of a second |
| `{ caption: "Thursday." }` | Time and place, across the picture |
| `{ action: "Jane smiles.", by: jane }` | Something worth describing in words |
| `{ move: viktor, to: counter }` | Walks there by the doors. Add `wait: false` to carry on meanwhile, `speed: 1.5` to hurry, or `leave: true` to go out of sight on arrival |
| `{ place: viktor, to: counter }`, `{ hide: viktor }` | Appears or disappears at once |
| `{ turn: viktor, face: sw }` | `sw` and `se` face the camera. `ne` and `nw` face away |
| `{ object: telephone, state: ringing }` | Changes an object |
| `{ camera: close, of: [kay, jane] }` | `close`, `medium`, `wide` or `building`. `room: kitchen` looks at a room, and `follow: viktor` goes with somebody |
| `{ show: email, ... }` | A pretend screen over the picture. `show: none` takes it away |
| `{ flack: message, from: kay, text: "..." }` | Something happens in Flack, the staff messaging app. `FLACK_GUIDE.md` lists the steps |
| `{ authur: open, who: kay, alt: "..." }` | Somebody's account in AUTHur, the identity program. `AUTHUR_GUIDE.md` lists the steps |
| `{ decision: next-step }` | Asks the question with that name under `decisions:` |
| `{ effects: { alert: true } }` | The building's own effects: `alert`, `logHot`, `lunch`, `street` and `defended` |

Punchlines land better when the speaker faces the camera, so `turn` them first.

## Places

| Room | What it's good for |
| --- | --- |
| `reception` | Visitors, parcels, phone calls, people who say they're from IT |
| `staff-office` | Desks, PRN-01, the meeting corner, post and lost property |
| `kitchen` | Gossip, things overheard, posters, phones left on tables |
| `hr` | Alan's office. Confident decisions |
| `security` | Jane's console and the alert wall |
| `evidence-locker` | Logs. Nothing comes out |
| `server-room`, `comms` | Clive, racks and the gateway |
| `wiki` | The armchair and the bookshelves |
| `street` | Outside the front door. The van is there when `street` is on |
| `home` | The house. Outside only: there's no interior |

The kitchen and the everyday objects aren't part of the real lab. They have no network and no status label, and shouldn't be given one.

## Where people can stand and sit

People find their own way between marks and always use the doors.

| Where | Marks |
| --- | --- |
| Reception | `kay-desk` (sitting), `beside-kay` (sitting), `behind-counter`, `counter-end`, `counter`, `counter-left`, `reception-floor`, `entrance`, `behind-reception` |
| Staff office | `reception-door`, `office-left`, `office-middle`, `whiteboard-side`, `meeting-1` (sitting), `meeting-2` (sitting), `meeting-end`, `viktor-left`, `printer`, `printer-queue`, `viktor-side`, `viktor-front`, `viktor-desk` (sitting), `office-right`, `kitchen-approach`, `barbara-side`, `barbara-back`, `barbara-desk` (sitting), `office-top`, `wiki-door`, `wiki-corner` |
| Staff kitchen | `kitchen-door`, `noticeboard`, `kitchen-middle`, `kettle-left`, `kettle-right`, `fridge`, `table-left`, `table-right` |
| Alan's office | `alan-door`, `alan-side`, `alan-back`, `alan-desk` (sitting) |
| Security | `jane-desk` (sitting), `jane-back`, `jane-visitor`, `security-floor`, `security-door` |
| Server room | `clive-desk`, `server-aisle` |
| Wiki corner | `wiki-floor` |
| Outside | `outside` |

Handy groups:

| Scene | Marks |
| --- | --- |
| Two people by the kettle | `kettle-left` facing `se`, `kettle-right` facing `sw` |
| A third joins them, or overhears | `table-left`, `table-right` or `kitchen-door` |
| A visitor at the front desk | `counter`, with Kay at `kay-desk` |
| Somebody at Viktor's desk | `viktor-front` or `viktor-side` |
| Somebody at Jane's console | `jane-visitor` or `security-floor` |
| Collecting something from the printer | `printer`, with a queue at `printer-queue` |
| Alan addresses a meeting | `whiteboard-side` facing `se`, with others at `meeting-1`, `meeting-2` and `meeting-end` |
| Clive inspects something | `printer`, `server-aisle` or `fridge` |

To add a mark, give it a place and the marks beside it under `spots:` in `_data/awarebyte.yml`. Keep the line between two marks clear of furniture.

## People

`kay`, `jane`, `clive`, `barbara`, `alan` and `viktor`. Their names, jobs and portraits come from `_data/staff.yml`, and all six can stand, walk and talk anywhere. Keep it to six: visitors come for a scene and leave.

Somebody from outside goes under `guests:` in the episode, and can speak and be in the credits. They don't have a figure or a portrait yet, so use them as a voice on a call, or draw them first.

## Objects and their states

The first state is the normal one.

| Object | What it is | Room | States |
| --- | --- | --- | --- |
| `telephone` | Reception telephone | `reception` | `idle`, `ringing`, `answered` |
| `visitor-badges` | Temporary visitor badges | `reception` | `available`, `issued` |
| `door-reader` | Front door card reader | `reception` | `idle`, `approved`, `denied` |
| `parcel` | Parcel on the front desk | `reception` | `collected`, `awaiting-collection` |
| `printer` | PRN-01, the shared printer | `staff-office` | `idle`, `printing`, `document-waiting`, `fault` |
| `whiteboard` | Meeting corner whiteboard | `staff-office` | `blank`, `meeting-notes`, `confidential` |
| `meeting-screen` | Meeting corner screen | `staff-office` | `off`, `presenting`, `video-call` |
| `viktor-workstation` | Viktor's computer | `staff-office` | `active`, `locked`, `off`, `warning` |
| `barbara-workstation` | Barbara's computer | `staff-office` | `active`, `locked`, `off`, `warning` |
| `spare-workstation` | The spare desk's computer | `staff-office` | `active`, `locked`, `off`, `warning` |
| `alan-workstation` | Alan's computer | `hr` | `active`, `locked`, `off`, `warning` |
| `noticeboard` | Kitchen noticeboard | `kitchen` | `normal`, `new-announcement`, `temporary-poster` |
| `mobile-phone` | A phone left on the kitchen table | `kitchen` | `away`, `unattended`, `notification`, `incoming-call` |
| `usb-stick` | A USB stick nobody recognises | `staff-office` | `away`, `on-floor`, `on-desk`, `with-security` |
| `barry` | Barry the canary, in his cage | `security` | `monitoring`, `alert`, `offline`, `maintenance` |
| `security-console` | Jane's console and the alert wall | `security` | `normal`, `investigating`, `alert` |

PRN-01 is always asset `PRN-01`, department Shared Services, owner disputed, status "Requires attention". Keep it that way in every episode.

Some things are done with people instead of states. A visitor at the door is somebody at `outside` or `entrance`, and a conversation in the kitchen is two people by the kettle. Kay's and Jane's own screens are part of their desks, so they can't be locked yet.

### Add a state or an object

Objects are under `objects:` in `_data/awarebyte.yml`, where the comment explains each setting. A new state for an object that has one already is usually one line: a light, a signal, or a drawing that exists. Then add it to the table here.

A new drawing needs a shape in `props.inc` and a render, in `~/janedoessecurity/doe-corp-hq/art/`:

1. Add the shape, with a name that starts `ab-`. If only episodes show it, add the name to `stage-only.txt` too, and the lab page won't load it.
2. Run `build-art.sh` with the blog's `doe-corp-hq/art` folder and that name. Only that drawing is rendered, and finished art isn't touched.
3. For episode-only drawings, run `pack-cast.py` as well. It puts them in the small sheet that only episodes load.
4. Run `build-embed.sh` again afterwards, so returning visitors get the new art.
5. Permanent objects go under a room's `furniture:` in `_data/hq.yml`, as `is: prop` with an `id:`. If there's writing too small to read, add it to `equipment:` there, and visitors can point at it.

## Things to find

These are on the lab page too. Pointing at one shows its note: the telephone, visitor register, PRN-01, confidential waste, meeting corner, Clive's "Might Need" box, Alan's wall, the poster Viktor turned round, post and lost property, Jane's reading pile, the noticeboard, the kettle notice and Kay's mug. The words are in `_data/hq.yml`.

## Pretend screens

All made up, and all pictures: the buttons do nothing, and there's nowhere to type. Use invented companies, never a real one, and no web addresses. Each one needs `alt:` except `email` and `chat`, which describe themselves.

| Kind | Settings | Use it for |
| --- | --- | --- |
| `email` | `from`, `subject`, `body`, `window` | Email |
| `chat` | `title`, `me`, `lines: [{ from: kay, text: "..." }]` | An AI assistant as a guest, or messages outside work. For staff messages, use Flack |
| `phone` | `app`, `title`, `body`, `buttons` | Notifications, sign-in requests, incoming calls, app permissions |
| `notice` | `title`, `heading`, `body`, `rows: [[When, Friday]]`, `buttons`, `tone: warning` | Announcements, calendar invitations, shared files, updates, security warnings, a password manager |
| `document` | `title`, `body` | Anything printed |
| `keys` | `doors`, `copied` | Passwords as keys and doors |
| `picture` | `src` | Any picture. Check where it came from first |

```yaml
- show: phone
  alt: "Kay's phone asks her to approve a sign-in she didn't start."
  app: "Doe Corp sign-in"
  title: "Is this you signing in?"
  body: ["New device"]
  buttons: ["Approve", "Deny"]
```

A new kind is one more function under `SHOW` in `awarebyte.js`.

## What doesn't exist yet

The inside of the house, figures for visitors, locking Kay's or Jane's screen, sound, and any choice that changes the rest of the story. Draw or build them when an episode needs them.

# Flack guide

Flack 98 is Doe Corp's messaging app. Visitors open it from the building on the lab page, episodes can use it as a prop, and a post can show one conversation. All three use the same program and the same words.

| What | Where |
| --- | --- |
| Conversations, statuses, guests and jokes | `_data/flack.yml` |
| Names, jobs and portraits | `_data/staff.yml`, so there's only one staff list |
| Blank conversations to copy | `_templates/flack.yml` |
| The program and how it looks | `flack/flack.js`, `flack/flack.css` |
| The launchers in the building, for AUTHur too | `apps-hq.js` and `apps-hq.css` in `~/janedoessecurity/doe-corp-hq/`. Run `build-embed.sh` after changing them |

Changing words never needs a build step: edit `_data/flack.yml` and publish. The site check says if something doesn't add up.

Everything in Flack is made up, and nobody can type in it. No web addresses, real companies, real people or passwords. It isn't part of the lab, so it has no status label.

## Add a conversation

Copy one from `_templates/flack.yml` into `chats:`. They're listed in the order you write them.

A **channel** has a `name:` (the same as its `id:`) and an `about:`. Add `private: true` and `members: [barbara, alan]` for a private one. **Direct messages** have `with: [kay, jane]` instead.

| Setting | What it does |
| --- | --- |
| `unread: 2` | The last two messages are new, until the visitor opens it |
| `typing: kay` | "Kay is still typing..." at the end |

## Write messages

```yaml
messages:
  - { day: Monday, at: "09:20", from: kay, text: "The printer isn't working again." }
  - { at: "09:26", from: clive, text: "Which printer?", react: { eyes: [viktor] } }
  - { at: "09:30", system: "Viktor has muted this conversation." }
  - at: "09:31"
    from: alan
    text: "The new policy is ready, @jane. More in #announcements."
    file: { name: "Visitor policy", kind: "Document", size: "2 pages", note: "A line about it." }
    replies:
      - { at: "09:35", from: barbara, text: "Which version?" }
```

- **Who:** `kay`, `jane`, `clive`, `barbara`, `alan`, `viktor`, `flackbot`, or somebody under `guests:`. Guests are always marked External.
- **When:** put quotes round the time. Use `day:` on the first message of each day, with a day's name and not a date.
- **`system:`** is a notice from Flackbot, in place of `from:` and `text:`.
- **`react:`** can be `heart`, `thumbs-up`, `eyes`, `party`, `floppy`, `clap` or `tick`, with who did it. `:heart:` draws one in a message or status.
- **`file:`** and **`link:`** (`title`, `site`, `about`) are pictures of files and links. They don't open.
- **`pinned: true`** keeps a message at the top.
- `@jane` and `#general` light up, and channel names can be clicked.

Keep most of it ordinary, so the jokes have something to stand on. Kay is never the punchline of a security mistake.

## Change a status

Each person has a list under `people:`. A different one shows each time a visitor opens Flack. `presence:` is `online`, `away`, `busy` or `offline`.

## Add a notification

Put `notify:` on a message that's already in a conversation: `all`, `direct` or `mention`. It can then pop up over the building, and clicking it opens the conversation there. Notifications are switched off until a visitor turns them on, come about once a minute and a half, and never repeat in a visit.

## Add a security exercise

An `exercise:` on a conversation labels it as simulated, and decides what "Report to Security" says. Use one when there's something to learn. `other-alan-kay` is the example.

| Setting | What it's for |
| --- | --- |
| `title`, `about` | The label across the top |
| `reported` | What Security says when a visitor reports it |
| `clues` | What gave it away |

Put the pretender under `guests:` with a `name`, `role`, `account` and `joined`. Those show in the message's details. Reporting an ordinary message gets a thank you, from `report_ordinary:`.

## Use Flack in an AwareByte episode

Each step is one line of `dialogue:`, like any other. Flack opens empty, so an episode never shows or changes the ordinary conversations, and every scene starts with it closed.

```yaml
- { flack: notify, from: kay, text: "Are you busy?" }
- { flack: open, chat: kay-jane }
- { flack: message, from: kay, text: "Are you busy?" }
- { flack: typing, from: kay, for: 2000 }
- { flack: message, from: kay, text: "It's probably nothing." }
- { flack: close }
```

| Step | What it does |
| --- | --- |
| `{ flack: open, chat: kay-jane }` | Opens it, or changes conversation. `history: true` keeps the ordinary messages in it |
| `{ flack: close }`, `{ flack: minimise }` | Puts it away. Opening it again carries on where it was |
| `{ flack: message, from: kay, text: "..." }` | A new message. Can also have `at`, `file`, `link` and `react` |
| `{ flack: reply, from: jane, text: "..." }` | A reply to the last message |
| `{ flack: typing, from: kay, for: 2000 }` | Somebody typing, in thousandths of a second |
| `{ flack: react, from: jane, emoji: eyes }` | A reaction to the last message |
| `{ flack: status, from: jane, presence: busy, text: "Hocus Focus" }` | Changes a status |
| `{ flack: join, from: helpful-ian }` | Somebody joins, marked as external if they're a guest |
| `{ flack: system, text: "..." }` | A notice from Flackbot |
| `{ flack: warning, text: "..." }` | A red security warning across the top |
| `{ flack: report }` | "This conversation has been reported to Security." Add `text:` to change it |
| `{ flack: notify, from: kay, text: "..." }` | A notification over the office, with Flack open or closed |

Messages stay up as long as speech does, and `hold: 500` adds half a second. The words also appear under the picture and in the transcript. For a choice, use `decision:` as usual.

People and conversations that belong to one episode go in its front matter:

```yaml
guests:
  helpful-ian: { name: Ian Helpful, role: "Support desk", account: "ian.helpful (guest)" }
chats:
  ian-kay: { with: [helpful-ian, kay] }
```

## Put a conversation in a post

```liquid
{% include flack/chat.html id="kay-jane" %}
```

It's plain text in the feed and without JavaScript, and a Flack window everywhere else. To open Flack in a building you've embedded, add `flack="general"` to `doe-corp-hq.html`. In a link, that's `&flack=general`.

## What doesn't exist yet

Sound, requests for app permissions with buttons to press, and conversations that change while you watch on the lab page. A permission request in an episode can use `show: notice` for now.

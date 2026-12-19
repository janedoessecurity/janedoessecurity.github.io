# AUTHur guide

AUTHur 98 is Doe Corp's identity and access management program: who has an account, how they sign in and what they can open. The name is always written AUTHur, and said "Arthur". Visitors open it from the building on the lab page, and episodes can use it as a prop.

| What | Where |
| --- | --- |
| Accounts, applications, groups, rules, jokes and lab snapshots | `_data/authur.yml` |
| Names, jobs, portraits, devices and who is in which group | `_data/staff.yml`, so there's only one staff list |
| The program, how it looks and its icons | `authur/` |
| The launchers in the building, for Flack too | `apps-hq.js` and `apps-hq.css` in `~/janedoessecurity/doe-corp-hq/`. Run `build-embed.sh` after changing them |

Changing words or accounts never needs a build step: edit `_data/authur.yml` and publish. The site check says if something doesn't add up.

## Keep it safe and honest

- It's a demonstration. It isn't connected to the lab's Keycloak, and mustn't be.
- Never put in a password, hash, code, key, token, address, serial number or real person. The site check looks for the obvious ones.
- "Demonstration mode" is always on show. It changes to "Sanitised lab snapshot" only on the snapshot page.
- If something isn't known, leave it out. AUTHur says "Unknown", and doesn't count it as fine.
- What the real lab can do comes from `sign_in:`, `apps:` and `controls:` in `_data/staff.yml`, with the usual labels. When you test MFA in the lab, change its label there and AUTHur follows.

## Change an account

Each person has an entry under `identities:`, with their id from `_data/staff.yml`.

| Setting | What it can be |
| --- | --- |
| `status` | `active`, `suspended`, `disabled`, `pending` or `unknown`. This is the account. `employment:` is the person |
| `mfa` | `enrolled`, `not-enrolled` or `unknown` |
| `methods` | Any of `password`, `authenticator`, `security-key` and `passkey` |
| `policy` | The sign-in rule: `staff` or `sensitive`, from `policies:` |
| `last_sign_in` | `when`, `days` (how many days ago; 90 or more counts as dormant) and `used`, the methods asked for that time |
| `review` | `state:` is `reviewed`, `required`, `overdue` or `not-assessed`, with a `note` |
| `grace` | Shown when somebody hasn't done what the rule requires yet |
| `requests` | Access they've asked for: `id`, `role`, `why`, `state` |
| `notes` | The administrator's jokes. Personality, and never a security finding |
| `events` | Made-up activity. `kind:` is `signed-in`, `failed`, `status`, `method` or `access` |

Enrolled, required and used are three different things. Somebody can be enrolled and not be asked, so AUTHur shows all three.

## Change what somebody can open

Give it to their group, if everybody in the group needs it. `groups:` says what each group gives: `expenseit: Processor`. Who is in a group is under `access:` in `_data/staff.yml`.

Give it to one person with `direct:`, and say why. AUTHur marks it as direct, because somebody has to remember to take it away.

```yaml
direct: [{ app: sourcebox, role: Reader, why: "Reviews code for security problems." }]
```

Portals, counts, comparisons and "Who has what" are all worked out from those two.

## Add an application

Copy one under `applications:` and draw a 16 x 16 icon at `authur/icons/<id>.svg`. `owner` is somebody's id. `roles` lists what people can be given, and `privileged: true` marks the ones that can change systems or see everybody's activity. `lab:` names the real thing it stands for, from `apps:` in `_data/staff.yml`. `open:` is `flack` or `personnel`, for the two that visitors can open.

`separation:` lists pairs of roles that nobody should hold together. AUTHur works out whether anybody does.

## Add a lab snapshot

1. Clean the log and publish it in the Evidence Locker first, as usual.
2. Add it under `snapshots:` with its `evidence:` number, its `file:`, the date and the events as `[seconds, account, what happened]`.
3. Run the site check. It compares every event with the evidence file, so the two can't drift apart.

Keep the usernames as they were recorded. Don't match them to today's staff, because the accounts were renamed afterwards.

## Use AUTHur in an AwareByte episode

```yaml
- { authur: open, who: kay, page: authentication, alt: "AUTHur shows Kay's account. She has a second factor." }
- { pause: 2500 }
- { authur: close }
```

| Step | What it shows |
| --- | --- |
| `{ authur: open, who: kay }` | Her record. `page:` is `overview`, `authentication`, `applications` or `groups` |
| `{ authur: portal, who: kay }` | The applications she can open |
| `{ authur: signin, who: kay, text: "..." }` | A sign-in notification |
| `{ authur: review, who: viktor, text: "..." }` | Something an access review found |
| `{ authur: request, who: alan, role: "Global Administrator", text: "..." }` | A request, and the reason given |
| `{ authur: close }` | Puts it away. Every scene starts with it closed |

Each one except `close` needs `alt:`, which goes in the transcript. For a choice, use `decision:` as usual.

An episode can change an account for itself, in its front matter. The directory on the lab page isn't affected:

```yaml
accounts:
  kay: { mfa: not-enrolled, methods: [password] }
```

AUTHur can't see passwords, and can't tell whether somebody uses the same one elsewhere. Don't write a scene where it does.

## Link to it

Add `authur="kay"` to `doe-corp-hq.html` in a post, or `&authur=kay` to a link. A page works too, such as `&authur=directory`. Articles appear in AUTHur by themselves if they have the tag `identity`, and under a person if `staff:` names them.

## What doesn't exist yet

Approving or refusing requests, joiners and leavers, service accounts and other identities without a person, and any live connection. The first three have room in the data, and the last one isn't planned.

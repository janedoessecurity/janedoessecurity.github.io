# Barry the canary

Barry is CAN-01, the canary on the wall in Security at Doe Corp HQ. He stands for a real device in the lab: a Raspberry Pi Zero running OpenCanary, a decoy that nobody should ever touch. Click him and Canary Monitor 98 opens.

Everything the window shows is a demonstration. It never listens to a network, and it must never be connected to the real one.

## When the real one is running

1. **Change one word.** In `_data/hardware.yml`, find `id: canary` and change its `status:`.

   | Status | What happens |
   | --- | --- |
   | `planned` | Amber lamp and a tag on the cage. The window says Planned |
   | `fitted` | The same look. The window says Being set up |
   | `online` | Green lamp, no tag. The window says Online |
   | `offline` | Barry is asleep and his lamp is dark |

2. **Link the write-up.** Once the post is published, set `article: /the-post-name/` in `_data/canary.yml`. A "How I built this" button appears in the window. The site check fails if the post doesn't exist.
3. **Change the labels.** Three places say how real he is: `canary:` under `controls:` in `_data/staff.yml`, `barry` under `equipment:` in `_data/hq.yml`, and the `canary` line in `_data/lab.yml`. Use `tested` only once you've set him off yourself and the alert arrived.
4. **Check the facts.** `sensor:` in `_data/canary.yml` has the platform and software, and `honeypot:` says "I am building". The model is also in `_data/hardware.yml`, the diagram and the first build post.
5. **Run the site checks.**

`mode:` stays Simulation, even when the real one is online. The button still only starts a demonstration.

**Keep out of this repo:** addresses, real alerts, which decoys are switched on, and anything else that would help somebody recognise the real one. Real results go through the Evidence Locker, with the private parts taken out.

## Put him in the rack drawing

The rack on the lab page reads the same item in `_data/hardware.yml`. Add `rack: main`, `name`, `art: pi`, `at`, `note` and `purpose` when the device is really there. The comment at the top of that file explains each one.

## Change what he says and shows

| What | Where |
| --- | --- |
| The window, the demonstration alerts and the About page | `_data/canary.yml` |
| His staff file, and what people say about him | `support:` in `_data/staff.yml` |
| What's overheard in the office | `rarely:` in `_data/staff.yml`. Two are picked each time round |
| Messages in Flack | `_data/flack.yml` |
| Where his cage hangs | `{ is: canary }` in `_data/hq.yml`, and his `line:` under `equipment:` |

`/doe-corp-hq/?embed=1&barry=1` opens his window straight away.

An alert means something needs looking into. It doesn't prove an attack or point at a person, so don't write one that does.

## Use him in an AwareByte episode

He's an object, like the telephone:

```yaml
objects: { barry: monitoring }
dialogue:
  - { object: barry, state: alert }
  - { object: barry, state: monitoring }
```

He can be `monitoring`, `alert`, `offline` or `maintenance`. He starts each scene as `monitoring`, because an episode is fiction. He reacts but never speaks, so somebody else has to notice.

His cage can hang in any room: move the furniture line. Use `camera: medium` or wider in Security, because a close shot cuts off his lamp.

## Draw him again

Only if his look has to change. His drawings are a small sheet of their own, so nothing else in the building is touched.

- `~/janedoessecurity/doe-corp-hq/art/canary.sh <blog>/canary` draws Barry, his cage and his lamp, from `canary.cpp`.
- `~/janedoessecurity/doe-corp-hq/art/portraits.sh <blog>/doe-corp-hq/staff barry` draws his portrait.
- `barry-art.js` decides which drawing shows when. `barry-hq.js` has his window and staff file. Run `build-embed.sh` after changing either.

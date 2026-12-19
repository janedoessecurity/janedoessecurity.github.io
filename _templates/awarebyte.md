---
# An AwareByte episode. Everything is in this one file: the player, summary, transcript and catalogue entry are made from it.
# People, places, objects and what they can do: AWAREBYTE_SCENE_GUIDE.md. How to publish: README.md, "Make an AwareByte episode".
title: "TITLE"
status: draft            # draft: only at its own address. published: in the catalogue
number: 2
topic: "TODO one or two words"
# attacks: [phishing]    # links to this episode from the attack table on /lab/, once it's published. Ids are in _data/ward.yml
duration: 2              # minutes. The site check works out the real length and says if this is out
description: "TODO one line for the catalogue. A joke is allowed"
objective: "TODO one thing somebody will understand afterwards. One, not three"
remember: "TODO that one thing, in a sentence short enough to repeat in a lift."
image: /awarebyte/doe-corp.webp      # 1200 x 675. README says how to take one from a scene
image_alt: "TODO what the picture shows"
reviewed:                # the date you last checked the advice. Needed before publishing
cast: [kay, jane]        # for the credits
# guests:                # somebody from outside, only when the story needs them. They have a voice but no figure in the building yet
#   priya: { name: "Priya Shah", role: "External penetration tester" }

scenes:
  # 1. WHAT HAPPENED? Something small and believable goes wrong
  - id: something-happens
    name: "TODO scene name"
    room: kitchen
    cast: { kay: kettle-left, jane: kettle-right }      # everyone else is at their own desk. `away` hides somebody
    objects: { noticeboard: temporary-poster }          # everything else starts in its normal state
    camera: wide
    dialogue:
      - caption: "TODO where and when"
      - { turn: kay, face: se }
      - { speaker: kay, text: "TODO people talk like people. If it sounds like a training manual, cut it." }
      - pause: 900                                      # silence is where most of the jokes are
      - { camera: close, of: [kay, jane] }
      - { speaker: jane, text: "TODO" }

  # 2. WHY DOES IT MATTER TO ME? Show it, then ask
  - id: what-next
    name: "What next?"
    room: kitchen
    cast: { kay: kettle-left, jane: kettle-right }
    objects: { noticeboard: temporary-poster }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - show: phone
        alt: "TODO what the screen shows, for people who can't see it"
        app: "TODO a made-up name"
        title: "TODO"
        body: ["TODO"]
      - { speaker: kay, text: "TODO" }
      - show: none
      - decision: what-next

  # 3. WHAT CAN I DO DIFFERENTLY? And a joke to finish
  - id: afterwards
    name: "Afterwards"
    room: kitchen
    cast: { kay: kettle-left, jane: kettle-right }
    camera: { size: medium, of: [kay, jane] }
    dialogue:
      - { object: noticeboard, state: normal }
      - { speaker: jane, text: "TODO" }

decisions:
  what-next:
    ask: "TODO what should Kay do?"
    answers:
      - text: "TODO a tempting wrong answer"
        feedback: "TODO why people do it, and what goes wrong. Never make anyone feel silly."
        then:                                           # optional: a moment that shows what would happen
          - { speaker: kay, text: "TODO" }
      - text: "TODO the good answer"
        correct: true
        feedback: "TODO why it works"
      - text: "TODO another believable one"
        feedback: "TODO"

summary:
  happened: "TODO"
  matters: "TODO"
  do:
    - "TODO something to do today"

# Optional. Only link research that really supports the episode, and say so if it only covers a neighbouring problem
# behind:
#   intro: "TODO"
#   terms:
#     - { name: "TODO", about: "TODO" }
#   links:
#     - { url: /a-post-on-this-site/, about: "TODO what it shows" }
#   note: "TODO what the research didn't test"
---

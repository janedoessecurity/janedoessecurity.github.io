---
title: "And the Award Goes To…"
status: published
sitemap: true
number: 5
topic: "Reporting culture"
duration: 3
description: "It's Christmas Eve, and Alan has organised the first Doe Corp End-of-Year Excellence Awards, on a budget of fifteen pounds. One of the awards has an unexpected side effect."
objective: "Understand why an organisation should reward people for reporting problems early, and why counting fewer reports can make things less safe."
remember: "Reward reporting, not silence."
image: /awarebyte/and-the-award-goes-to.webp
image_alt: "The Doe Corp office on Christmas Eve, with a tree in the corner and fairy lights along the windows. Kay and Barbara are on the sofa, and Alan, Viktor and Clive are by the kettle. Jane is at her desk."
reviewed: 2026-12-21
cast: [alan, kay, barbara, clive, viktor, jane]
set: small
light: christmas
audio_pack: /awarebyte/audio/series-festive

scenes:
  - id: welcome
    name: "Welcome"
    cold: true
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, kay, barbara, clive] }
    dialogue:
      - { caption: "Christmas Eve. The staff room.", wait: false }
      - { speaker: alan, text: "Welcome, dream team, to the first Doe Corp End-of-Year Excellence Awards!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/01-alan.mp3, ms: 4750 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { speaker: clive, text: "Is there food?", mood: sceptical, audio: /awarebyte/voices/and-the-award-goes-to/02-clive.mp3, ms: 1130, perform: "[hopeful, deadpan] Is there food?" }
      - { cut: barbara }
      - { speaker: barbara, text: "There's a budget. Fifteen pounds.", audio: /awarebyte/voices/and-the-award-goes-to/03-barbara.mp3, ms: 2670 }
      - { cut: alan }
      - { speaker: alan, text: "And every penny of it is in this envelope.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/04-alan.mp3, ms: 3310 }
      - show: notice
        alt: "A certificate. Doe Corp Excellence Awards. Most Connected Employee: Kay."
        title: "Doe Corp Excellence Awards"
        heading: "Most Connected Employee"
        body: "Kay"
      - pause: 1000
      - show: none
      - { cut: kay }
      - { speaker: kay, text: "Oh, Alan! Thank you, lovelies!", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/05-kay.mp3, ms: 2130 }

  - id: categories
    name: "Categories"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, viktor, barbara, clive] }
    dialogue:
      - { speaker: alan, text: "Viktor. Innovation Champion.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/06-alan.mp3, ms: 2270 }
      - { cut: viktor }
      - { speaker: viktor, text: "For what?", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/07-viktor.mp3, ms: 770 }
      - { cut: alan }
      - { speaker: alan, text: "Innovating.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/08-alan.mp3, ms: 760 }
      - { speaker: alan, text: "Barbara. Excellence in Attention to Detail.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/09-alan.mp3, ms: 2980 }
      - { cut: barbara }
      - pause: 700
      - { speaker: barbara, text: "It's spelt correctly. Thank you, Alan.", audio: /awarebyte/voices/and-the-award-goes-to/10-barbara.mp3, ms: 3000, perform: "[surprised approval] It's spelt correctly. Thank you, Alan." }
      - { cut: alan }
      - { speaker: alan, text: "Clive. Lifetime Achievement in Printer Services.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/11-alan.mp3, ms: 3230 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "Is it laminated?", mood: tired, audio: /awarebyte/voices/and-the-award-goes-to/12-clive.mp3, ms: 1290 }
      - { cut: alan }
      - { speaker: alan, text: "Fifteen pounds, Clive.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/13-alan.mp3, ms: 1390 }
      - { speaker: alan, text: "And the printer. Outstanding Issues.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/14-alan.mp3, ms: 2800 }
      - { cut: kay }
      - { speaker: kay, text: "It's had a difficult year.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/15-kay.mp3, ms: 1490 }
      - { cut: alan }
      - { speaker: alan, text: "AI helped me with the categories.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/16-alan.mp3, ms: 2310 }
      - { cut: viktor }
      - { speaker: viktor, text: "It shows.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/17-viktor.mp3, ms: 960, perform: "[dry] It shows." }

  - id: composure
    name: "Composure"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, jane, viktor] }
    dialogue:
      - { speaker: alan, text: "Jane. Excellence in Composure.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/18-alan.mp3, ms: 2460 }
      - { react: jane, mood: neutral }
      - { cut: jane }
      - pause: 700
      - { cut: alan }
      - { speaker: alan, text: "You've remained remarkably calm throughout the year.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/19-alan.mp3, ms: 2700 }
      - { cut: jane, frame: near }
      - { speaker: jane, text: "Outwardly.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/20-jane.mp3, ms: 1060, perform: "[quietly, flat] Outwardly." }
      - { cut: viktor }
      - { speaker: viktor, text: "An important distinction.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/21-viktor.mp3, ms: 1750 }
      - { cut: alan }
      - { speaker: alan, text: "And Visionary Leadership goes to…", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/22-alan.mp3, ms: 2130 }
      - { cut: barbara }
      - { speaker: barbara, text: "Who nominated?", audio: /awarebyte/voices/and-the-award-goes-to/23-barbara.mp3, ms: 980 }
      - { cut: alan }
      - pause: 600
      - { speaker: alan, text: "It was a very strong field.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/24-alan.mp3, ms: 1740 }

  - id: fewest
    name: "The special award"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, barbara, viktor, kay] }
    dialogue:
      - { speaker: alan, text: "And a special award, for the fewest reported security incidents!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/25-alan.mp3, ms: 4240 }
      - { cut: barbara }
      - { speaker: barbara, text: "Does that mean they had fewer incidents, or reported fewer incidents?", audio: /awarebyte/voices/and-the-award-goes-to/26-barbara.mp3, ms: 4690 }
      - { cut: alan }
      - { speaker: alan, text: "Well, according to the spreadsheet…", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/27-alan.mp3, ms: 2300 }
      - { cut: viktor }
      - { speaker: viktor, text: "I could win that by turning my notifications off.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/28-viktor.mp3, ms: 3050 }
      - { cut: kay }
      - { speaker: kay, text: "But Jane told me reporting things was good.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/29-kay.mp3, ms: 2620 }
      - decision: what-to-reward

  - id: what-it-counts
    name: "What it counts"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [jane, alan, kay] }
    dialogue:
      - { cut: jane }
      - { speaker: jane, text: "If we reward fewer reports, we'll get fewer reports. Not fewer problems.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/30-jane.mp3, ms: 5340 }
      - { cut: kay }
      - { speaker: kay, text: "People would just keep quiet.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/31-kay.mp3, ms: 1830 }
      - { cut: jane }
      - { speaker: jane, text: "About mistakes. Odd emails. Anything they weren't sure about. That's exactly what I need to hear.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/32-jane.mp3, ms: 6790 }
      - { cut: barbara }
      - { speaker: barbara, text: "Early. While it's still small.", audio: /awarebyte/voices/and-the-award-goes-to/33-barbara.mp3, ms: 2470 }
      - { cut: jane }
      - { speaker: jane, text: "Even when it turns out to be nothing.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/34-jane.mp3, ms: 1900 }
      - { react: alan, mood: neutral }
      - { cut: alan }
      - pause: 900
      - { speaker: alan, text: "Then I've made the wrong award.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/35-alan.mp3, ms: 2310, perform: "[sincere, a little deflated] Then I've made the wrong award." }
      - pause: 500
      - show: notice
        alt: "A certificate, with a new title written over the old one. Outstanding Contribution to Security Culture: Kay."
        title: "Doe Corp Excellence Awards"
        heading: "Outstanding Contribution to Security Culture"
        body: "Kay"
      - { speaker: alan, text: "Kay. For asking everybody how they were.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/36-alan.mp3, ms: 2670 }
      - show: none
      - { cut: kay }
      - { speaker: kay, text: "Me? I don't know anything about security!", mood: surprised, audio: /awarebyte/voices/and-the-award-goes-to/37-kay.mp3, ms: 2770 }
      - { cut: jane }
      - { speaker: jane, text: "You noticed what my alert missed.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/38-jane.mp3, ms: 2130 }
      - { react: clive, mood: happy }
      - { cut: clive }
      - { speaker: clive, text: "She did.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/39-clive.mp3, ms: 710, perform: "[simply] She did." }

  - id: thorough
    name: "Thorough"
    room: kitchenette
    cast: { alan: away, kay: away, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: kettle }
    camera: { size: medium, of: [jane, viktor] }
    dialogue:
      - { action: "Jane quietly puts her certificate away.", by: jane, wait: false }
      - pause: 1000
      - { cut: viktor }
      - { speaker: viktor, text: "For what it's worth, composure isn't the word I'd have chosen.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/40-viktor.mp3, ms: 3760 }
      - { cut: jane }
      - { speaker: jane, text: "What would you have chosen?", mood: curious, audio: /awarebyte/voices/and-the-award-goes-to/41-jane.mp3, ms: 1290 }
      - { cut: viktor }
      - { speaker: viktor, text: "Thorough.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/42-viktor.mp3, ms: 1230, perform: "[plainly] Thorough." }
      - pause: 900
      - { speaker: viktor, text: "Occasionally inconveniently so.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/43-viktor.mp3, ms: 2570, perform: "[dry, warm underneath] Occasionally inconveniently so." }
      - { react: jane, mood: happy }
      - { cut: jane, frame: near }
      - { action: "Jane smiles. A small one, and real.", by: jane, wait: false }
      - pause: 1300

  - id: a-team
    name: "A team"
    room: printer
    cast: { clive: printer, barbara: barbara-desk, alan: alan-desk, kay: kay-desk, viktor: viktor-desk, jane: jane-desk }
    objects: { printer: fault }
    camera: { size: medium, of: [clive] }
    dialogue:
      - { action: "Clive pins his certificate up beside the printer.", by: clive, wait: false }
      - pause: 900
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { speaker: clive, text: "Apparently we're a team now.", mood: sceptical, audio: /awarebyte/voices/and-the-award-goes-to/44-clive.mp3, ms: 2070, perform: "[wry, to the printer] Apparently we're a team now." }
      - pause: 1200
      - { action: "The printer says nothing.", wait: false }
      - pause: 1000

  - id: christmas-eve
    name: "Christmas Eve"
    room: printer
    cast: { clive: printer, barbara: barbara-desk, alan: alan-desk, kay: kay-desk, viktor: viktor-desk, jane: security-door }
    objects: { printer: fault }
    camera: { size: office }
    dialogue:
      - { caption: "Half past four.", wait: false }
      - { move: barbara, to: door, wait: false }
      - { speaker: barbara, text: "Merry Christmas, Clive.", audio: /awarebyte/voices/and-the-award-goes-to/45-barbara.mp3, ms: 1510 }
      - { speaker: clive, text: "Merry Christmas, Barb.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/46-clive.mp3, ms: 1540 }
      - { move: kay, to: door, wait: false }
      - { speaker: kay, text: "Bye, lovelies! Have a lovely Christmas!", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/47-kay.mp3, ms: 2450 }
      - { move: alan, to: door, wait: false }
      - { speaker: alan, text: "What a year, team!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/48-alan.mp3, ms: 1500 }
      - { move: viktor, to: door, wait: false }
      - { speaker: viktor, text: "Clive.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/49-viktor.mp3, ms: 940 }
      - { speaker: clive, text: "Viktor.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/50-clive.mp3, ms: 670 }
      - { move: jane, to: door, wait: false }
      - { speaker: jane, text: "Night, Clive.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/51-jane.mp3, ms: 1210 }
      - pause: 1500
      - { camera: medium, of: [clive] }
      - { react: clive, mood: tired }
      - { cut: clive, frame: near }
      - pause: 800
      - { speaker: clive, text: "Don't do anything stupid over Christmas.", mood: tired, audio: /awarebyte/voices/and-the-award-goes-to/52-clive.mp3, ms: 2520, perform: "[quietly, fondly, to the printer] Don't do anything stupid over Christmas." }
      - { move: clive, to: door, wait: false }
      - pause: 1600

  - id: lights-off
    name: "Lights off"
    room: printer
    light: christmas-dark
    cast: { clive: away, barbara: away, alan: away, kay: away, viktor: away, jane: away }
    objects: { printer: fault }
    camera: { size: office }
    dialogue:
      - pause: 2200
      - sound: printer
      - pause: 900
      - { speaker: clive, text: "Blinking heck.", mood: tired, audio: /awarebyte/voices/and-the-award-goes-to/53-clive.mp3, ms: 1780, perform: "[from further away, weary, resigned] Blinking heck." }
      - pause: 600

decisions:
  what-to-reward:
    ask: "Which behaviour should Doe Corp recognise and encourage?"
    answers:
      - text: "Reporting the fewest security incidents."
        feedback: "It sounds like a good sign. But the number can go down because people stop reporting, not because less is happening. Then problems are found later, when they're bigger."
        then:
          - { speaker: viktor, text: "Notifications off. I accept the award.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/54-viktor.mp3, ms: 3130 }
      - text: "Promptly reporting suspicious activity and possible mistakes, even when unsure."
        correct: true
        feedback: "Yes. Early reports, near misses and \"I'm not sure, but…\" are how small problems get caught. Most will turn out to be nothing, and that's fine."
      - text: "Resolving suspected incidents privately, without telling anyone."
        feedback: "It comes from a good place: people want to fix their own mistakes. But a problem kept private can't be checked, it might be affecting other people too, and nobody learns from it."
        then:
          - { speaker: clive, text: "I've been doing that for years.", mood: sheepish, audio: /awarebyte/voices/and-the-award-goes-to/55-clive.mp3, ms: 1810 }
          - { speaker: barbara, text: "We know, Clive.", mood: disapproving, audio: /awarebyte/voices/and-the-award-goes-to/56-barbara.mp3, ms: 1470 }

summary:
  happened: "Alan created an award for the fewest reported security incidents. Barbara pointed out that it would reward silence as much as safety."
  matters: "If people think reporting makes them look bad, they stop. Then problems are found later, when they're bigger and harder to fix."
  do:
    - "Report early, including near misses and things you're unsure about. Most turn out to be nothing, and that's fine."
    - "If you lead a team, thank people for reporting. Never count fewer reports as a success on its own."
    - "Own up to mistakes quickly. It's the fastest way to limit the damage."
    - "Notice and value the people who speak up, whatever their job title or personality."

behind:
  intro: "Optional. This one is about people rather than technology, so there's no lab test behind it."
  terms:
    - { name: "Reporting culture", about: "Whether people feel safe telling Security about mistakes and suspicions. It decides how quickly problems are found." }
    - { name: "Perverse incentive", about: "A target that rewards the wrong behaviour. Rewarding fewer reports rewards keeping quiet." }
    - { name: "Near miss", about: "Something that nearly went wrong. Worth reporting, because next time it might not be a miss." }
  links:
    - { url: /watching-sign-ins-password-spray/, about: "The lab work behind Kay's award: a password spray my first alert missed, which people comparing notes would have caught." }
  note: "Doe Corp, its awards and its fifteen-pound budget are made up. Nothing in this episode was tested in my lab: it's about how people behave, which a Raspberry Pi can't show."
---

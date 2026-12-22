---
title: "And the Award Goes To…"
status: published
sitemap: true
number: 5
topic: "Reporting culture"
duration: 5
description: "It's Christmas Eve, and Alan has organised the first Doe Corp End-of-Year Excellence Awards, on a budget of fifteen pounds. One of the awards has an unexpected side effect."
objective: "Understand why an organisation should reward people for reporting problems early, and why counting fewer reports can make things less safe."
remember: "Reward reporting, not silence."
image: /awarebyte/and-the-award-goes-to.webp
image_alt: "The Doe Corp office on Christmas Eve, with a tree in the corner and fairy lights along the windows. Kay and Barbara are on the sofa, and Alan, Viktor and Clive are by the kettle. Jane is at her desk."
reviewed: 2026-12-22
cast: [alan, kay, barbara, clive, viktor, jane]
set: small
light: christmas
audio_pack: /awarebyte/audio/series-festive

# An annual special: the title card and rubber stamp after the credits, and a slower goodbye. Change the year for the next one
special: { stamp: "Christmas Special", year: 2026, goodbye: "Merry Christmas, from everybody at Doe Corp." }

scenes:
  - id: welcome
    name: "Welcome"
    cold: true
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: security-door }
    camera: { size: office }
    dialogue:
      - { caption: "Christmas Eve. The staff room.", wait: false }
      - pause: 2800
      - { camera: medium, of: [alan, kay, barbara, clive], ms: 4200 }
      - { move: jane, to: office-middle, wait: false }
      - pause: 1600
      - { sound: mug }
      - pause: 1600
      - { speaker: alan, text: "Welcome, dream team, to the first Doe Corp End-of-Year Excellence Awards!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/01-alan.mp3, ms: 4750, hold: 300 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 500
      - { speaker: clive, text: "Is there food?", mood: sceptical, audio: /awarebyte/voices/and-the-award-goes-to/02-clive.mp3, ms: 1130, hold: 350, perform: "[hopeful, deadpan] Is there food?" }
      - { cut: barbara }
      - pause: 350
      - { speaker: barbara, text: "There's a budget. Fifteen pounds.", audio: /awarebyte/voices/and-the-award-goes-to/03-barbara.mp3, ms: 2670, hold: 500 }
      - { cut: alan }
      - pause: 300
      - { speaker: alan, text: "And every penny of it is in this envelope.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/04-alan.mp3, ms: 3310, hold: 500 }
      - show: certificate
        alt: "A certificate, with a gold border. Doe Corp Excellence Awards. Most Connected Employee: Kay."
        award: "Most Connected Employee"
        to: "Kay"
      - pause: 1600
      - show: none
      - { react: kay, mood: happy }
      - { cut: kay }
      - pause: 500
      - { speaker: kay, text: "Oh, Alan! Thank you, lovelies!", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/05-kay.mp3, ms: 2130, hold: 500 }

  - id: categories
    name: "Categories"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, viktor, barbara, clive] }
    dialogue:
      - pause: 300
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 300
      - { speaker: clive, text: "You said there'd be refreshments.", mood: sceptical, audio: /awarebyte/voices/and-the-award-goes-to/57-clive.mp3, ms: 2070, hold: 250, perform: "[patient, deadpan] You said there'd be refreshments." }
      - { cut: barbara }
      - pause: 300
      - { speaker: barbara, text: "There's half a packet of digestives.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/58-barbara.mp3, ms: 2000, hold: 350, perform: "[matter of fact] There's half a packet of digestives." }
      - { cut: clive }
      - pause: 700
      - { speaker: clive, text: "Luxury.", mood: amused, audio: /awarebyte/voices/and-the-award-goes-to/59-clive.mp3, ms: 1030, hold: 650, perform: "[dry, quietly pleased] Luxury." }
      - { camera: medium, of: [alan, viktor, barbara, clive] }
      - pause: 200
      - { speaker: alan, text: "Viktor. Innovation Champion.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/06-alan.mp3, ms: 2270, hold: 250 }
      - { cut: viktor }
      - pause: 500
      - { speaker: viktor, text: "For what?", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/07-viktor.mp3, ms: 770, hold: 200 }
      - { cut: alan }
      - pause: 300
      - { speaker: alan, text: "Innovating.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/08-alan.mp3, ms: 760, hold: 300 }
      - { react: viktor, mood: deadpan }
      - { cut: viktor }
      - pause: 550
      - { cut: alan }
      - { speaker: alan, text: "Barbara. Excellence in Attention to Detail.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/09-alan.mp3, ms: 2980, hold: 200 }
      - { cut: barbara }
      - pause: 1000
      - { speaker: barbara, text: "It's spelt correctly. Thank you, Alan.", mood: amused, audio: /awarebyte/voices/and-the-award-goes-to/10-barbara.mp3, ms: 3000, hold: 300, perform: "[surprised approval] It's spelt correctly. Thank you, Alan." }
      - { cut: alan }
      - { speaker: alan, text: "Clive. Lifetime Achievement in Printer Services.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/11-alan.mp3, ms: 3230, hold: 200 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - pause: 500
      - { speaker: clive, text: "Is it laminated?", mood: tired, audio: /awarebyte/voices/and-the-award-goes-to/12-clive.mp3, ms: 1290, hold: 250 }
      - { cut: alan }
      - pause: 300
      - { speaker: alan, text: "Fifteen pounds, Clive.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/13-alan.mp3, ms: 1390, hold: 300 }
      - { speaker: alan, text: "And the printer. Outstanding Issues.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/14-alan.mp3, ms: 2800, hold: 200 }
      - { object: printer, state: fault }
      - { camera: close, room: printer, ms: 700 }
      - pause: 2000
      - { cut: kay }
      - { speaker: kay, text: "It's had a difficult year.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/15-kay.mp3, ms: 1490, hold: 300 }
      - { cut: alan }
      - { speaker: alan, text: "AI helped me with the categories.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/16-alan.mp3, ms: 2310, hold: 250 }
      - { cut: viktor }
      - pause: 400
      - { speaker: viktor, text: "It shows.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/17-viktor.mp3, ms: 960, hold: 700, perform: "[dry] It shows." }

  - id: composure
    name: "Composure"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, jane, viktor] }
    dialogue:
      - { speaker: alan, text: "Jane. Excellence in Composure.", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/18-alan.mp3, ms: 2460, hold: 300 }
      - show: certificate
        alt: "A certificate. Excellence in Composure: Jane."
        award: "Excellence in Composure"
        to: "Jane"
      - pause: 1700
      - show: none
      - { react: jane, mood: neutral }
      - { cut: jane }
      - pause: 700
      - { react: jane, mood: sheepish }
      - pause: 1000
      - { cut: alan }
      - { speaker: alan, text: "You've remained remarkably calm throughout the year.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/19-alan.mp3, ms: 2700, hold: 350 }
      - { react: jane, mood: neutral }
      - { cut: jane, frame: near }
      - pause: 900
      - { speaker: jane, text: "Outwardly.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/20-jane.mp3, ms: 1060, hold: 1000, perform: "[quietly, flat] Outwardly." }
      - { react: viktor, mood: neutral }
      - { cut: viktor }
      - pause: 300
      - { react: viktor, mood: amused }
      - pause: 800
      - { speaker: viktor, text: "An important distinction.", mood: amused, audio: /awarebyte/voices/and-the-award-goes-to/21-viktor.mp3, ms: 1750, hold: 700 }
      - { react: jane, mood: amused }
      - { cut: jane }
      - pause: 1000
      - { cut: alan }
      - { speaker: alan, text: "And Visionary Leadership goes to…", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/22-alan.mp3, ms: 2130, hold: 500 }
      - { cut: barbara }
      - pause: 500
      - { speaker: barbara, text: "Who nominated?", audio: /awarebyte/voices/and-the-award-goes-to/23-barbara.mp3, ms: 980, hold: 400 }
      - { cut: alan }
      - pause: 950
      - { speaker: alan, text: "It was a very strong field.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/24-alan.mp3, ms: 1740, hold: 500 }
      - { react: barbara, mood: disapproving }
      - { cut: barbara }
      - pause: 650

  - id: fewest
    name: "The special award"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, barbara, viktor, kay] }
    dialogue:
      - pause: 300
      - { speaker: alan, text: "And a special award, for the fewest reported security incidents!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/25-alan.mp3, ms: 4240, hold: 400 }
      - { cut: barbara }
      - pause: 800
      - { speaker: barbara, text: "Does that mean they had fewer incidents, or reported fewer incidents?", audio: /awarebyte/voices/and-the-award-goes-to/26-barbara.mp3, ms: 4690, hold: 800 }
      - { cut: alan }
      - pause: 500
      - { speaker: alan, text: "Well, according to the spreadsheet…", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/27-alan.mp3, ms: 2300, hold: 700 }
      - { cut: viktor }
      - { speaker: viktor, text: "I could win that by turning my notifications off.", mood: deadpan, audio: /awarebyte/voices/and-the-award-goes-to/28-viktor.mp3, ms: 3050, hold: 400 }
      - { cut: kay }
      - pause: 500
      - { speaker: kay, text: "But Jane told me reporting things was good.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/29-kay.mp3, ms: 2620, hold: 700 }
      - decision: what-to-reward

  - id: what-it-counts
    name: "What it counts"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [jane, alan, kay] }
    dialogue:
      - { cut: jane }
      - pause: 300
      - { speaker: jane, text: "If we reward fewer reports, we'll get fewer reports. Not fewer problems.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/30-jane.mp3, ms: 5340, hold: 700 }
      - { cut: kay }
      - { speaker: kay, text: "People would just keep quiet.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/31-kay.mp3, ms: 1830, hold: 300 }
      - { cut: jane }
      - { speaker: jane, text: "About mistakes. Odd emails. Anything they weren't sure about. That's exactly what I need to hear.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/32-jane.mp3, ms: 6790, hold: 400 }
      - { cut: barbara }
      - { speaker: barbara, text: "Early. While it's still small.", audio: /awarebyte/voices/and-the-award-goes-to/33-barbara.mp3, ms: 2470, hold: 300 }
      - { cut: jane }
      - { speaker: jane, text: "Even when it turns out to be nothing.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/34-jane.mp3, ms: 1900, hold: 500 }
      - { react: alan, mood: neutral }
      - { cut: alan }
      - pause: 700
      - { react: alan, mood: concerned }
      - pause: 1400
      - { speaker: alan, text: "Then I've made the wrong award.", mood: concerned, audio: /awarebyte/voices/and-the-award-goes-to/35-alan.mp3, ms: 2310, hold: 900, perform: "[sincere, a little deflated] Then I've made the wrong award." }

  - id: right-award
    name: "The right award"
    room: kitchenette
    cast: { alan: kettle, kay: sofa-left, barbara: sofa-right, clive: fridge, viktor: kettle-side, jane: office-middle }
    camera: { size: medium, of: [alan, kay, barbara] }
    dialogue:
      - { action: "Alan crosses something out, and writes something else.", by: alan, wait: false }
      - pause: 900
      - show: certificate
        alt: "A certificate. Its title, Fewest Reported Security Incidents, has been crossed out."
        was: "Fewest Reported Security Incidents"
      - pause: 1200
      - show: certificate
        alt: "Underneath, in pen, it now says: Outstanding Contribution to Security Culture. Kay."
        was: "Fewest Reported Security Incidents"
        award: "Outstanding Contribution to Security Culture"
        to: "Kay"
      - pause: 2100
      - { speaker: alan, text: "Kay. For asking everybody how they were.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/36-alan.mp3, ms: 2670, hold: 600 }
      - show: none
      - { react: kay, mood: surprised }
      - { cut: kay }
      - pause: 700
      - { speaker: kay, text: "Me? I don't know anything about security!", mood: surprised, audio: /awarebyte/voices/and-the-award-goes-to/37-kay.mp3, ms: 2770, hold: 300 }
      - { cut: jane }
      - pause: 300
      - { speaker: jane, text: "You noticed what my alert missed.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/38-jane.mp3, ms: 2130, hold: 300 }
      - { speaker: jane, text: "Everybody thought it was just them. You asked.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/60-jane.mp3, ms: 3110, hold: 600, perform: "[warm, understated] Everybody thought it was just them. You asked." }
      - { react: kay, mood: relieved }
      - { cut: kay }
      - pause: 400
      - { react: kay, mood: fond }
      - pause: 1400
      - { react: clive, mood: happy }
      - { cut: clive }
      - pause: 300
      - { speaker: clive, text: "She did.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/39-clive.mp3, ms: 710, hold: 700, perform: "[simply] She did." }
      - { camera: medium, of: [alan, kay, barbara, clive, viktor, jane] }
      - pause: 900

  - id: thorough
    name: "Thorough"
    room: kitchenette
    cast: { alan: away, kay: away, barbara: away, clive: away, viktor: kettle-side, jane: kettle }
    camera: { size: medium, of: [jane, viktor] }
    dialogue:
      - pause: 800
      - { action: "Jane quietly puts her certificate away.", by: jane, wait: false }
      - pause: 1600
      - { react: jane, mood: neutral }
      - { cut: jane }
      - pause: 1500
      - { cut: viktor }
      - pause: 800
      - { speaker: viktor, text: "For what it's worth, composure isn't the word I'd have chosen.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/40-viktor.mp3, ms: 3760, hold: 500 }
      - { cut: jane }
      - pause: 300
      - { speaker: jane, text: "What would you have chosen?", mood: curious, audio: /awarebyte/voices/and-the-award-goes-to/41-jane.mp3, ms: 1290, hold: 700 }
      - { cut: viktor }
      - pause: 1200
      - { speaker: viktor, text: "Thorough.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/42-viktor.mp3, ms: 1230, hold: 700, perform: "[plainly] Thorough." }
      - { react: jane, mood: neutral }
      - { cut: jane }
      - pause: 1500
      - { react: viktor, mood: neutral }
      - { cut: viktor }
      - pause: 300
      - { speaker: viktor, text: "Occasionally inconveniently so.", mood: amused, audio: /awarebyte/voices/and-the-award-goes-to/43-viktor.mp3, ms: 2570, hold: 600, perform: "[dry, warm underneath] Occasionally inconveniently so." }
      - { react: jane, mood: neutral }
      - { cut: jane, frame: near }
      - pause: 700
      - { action: "Jane smiles. A small one, and real.", by: jane, wait: false }
      - { react: jane, mood: happy }
      - pause: 2700
      - { camera: medium, of: [jane, viktor], ms: 2600 }
      - pause: 1600

  - id: a-team
    name: "A team"
    objects: { printer: fault }
    room: printer
    cast: { clive: printer, barbara: barbara-desk, alan: alan-desk, kay: kay-desk, viktor: viktor-desk, jane: jane-desk }
    camera: { size: medium, of: [clive] }
    dialogue:
      - pause: 400
      - show: certificate
        alt: "A certificate. Lifetime Achievement in Printer Services: Clive."
        award: "Lifetime Achievement in Printer Services"
        to: "Clive"
      - pause: 1700
      - show: none
      - { action: "Clive pins his certificate up beside the printer.", by: clive, wait: false }
      - { object: certificate, state: by-printer }
      - { camera: close, room: printer, ms: 2200 }
      - pause: 1700
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 900
      - { speaker: clive, text: "Apparently we're a team now.", mood: sceptical, audio: /awarebyte/voices/and-the-award-goes-to/44-clive.mp3, ms: 2070, hold: 900, perform: "[wry, to the printer] Apparently we're a team now." }
      - { camera: close, room: printer, ms: 600 }
      - { action: "The printer says nothing.", wait: false }
      - pause: 2000
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 300
      - { react: clive, mood: fond }
      - pause: 1200

  - id: christmas-eve
    name: "Home time"
    objects: { printer: fault, certificate: by-printer }
    room: printer
    cast: { clive: printer, barbara: office-left, alan: alan-desk, kay: beside-kay, viktor: viktor-desk, jane: security-door }
    camera: { size: office }
    dialogue:
      - { caption: "Half past four.", wait: false }
      - pause: 900
      - { move: barbara, to: parcels, wait: false }
      - { camera: medium, of: [clive, barbara], ms: 2600 }
      - pause: 2600
      - { speaker: barbara, text: "Merry Christmas, Clive.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/45-barbara.mp3, ms: 1510, hold: 300 }
      - { action: "Barbara leaves him the last of the digestives.", by: barbara, wait: false }
      - { sound: mug }
      - pause: 1400
      - { react: clive, mood: fond }
      - { cut: clive }
      - pause: 500
      - { speaker: clive, text: "Merry Christmas, Barb.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/46-clive.mp3, ms: 1540, hold: 600 }
      - { react: barbara, mood: fond }
      - { cut: barbara }
      - pause: 1200
      - { move: barbara, to: way-out, leave: true, wait: false }
      - { move: jane, to: office-left, wait: false }
      - { react: kay, mood: mischief }
      - { cut: kay }
      - { speaker: kay, text: "Don't work over Christmas, Jane.", mood: mischief, audio: /awarebyte/voices/and-the-award-goes-to/61-kay.mp3, ms: 2300, hold: 250, perform: "[warm, fond, mock stern] Don't work over Christmas, Jane." }
      - { react: jane, mood: neutral }
      - { cut: jane }
      - { speaker: jane, text: "I won't.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/62-jane.mp3, ms: 560, hold: 500, perform: "[a little too quickly] I won't." }
      - { cut: kay }
      - { speaker: kay, text: "Reading about security doesn't count as working, does it?", mood: mischief, audio: /awarebyte/voices/and-the-award-goes-to/63-kay.mp3, ms: 3600, hold: 400, perform: "[teasing, knowing] Reading about security doesn't count as working, does it?" }
      - { cut: jane }
      - pause: 700
      - { speaker: jane, text: "Exactly.", mood: amused, audio: /awarebyte/voices/and-the-award-goes-to/64-jane.mp3, ms: 1000, hold: 700, perform: "[relieved, quietly amused] Exactly." }
      - { camera: office, ms: 1800 }
      - { move: viktor, to: printer-queue, wait: false }
      - { move: kay, to: way-out, leave: true, wait: false }
      - { speaker: kay, text: "Bye, lovelies! Have a lovely Christmas!", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/47-kay.mp3, ms: 2450, hold: 300 }
      - { move: alan, to: way-out, leave: true, wait: false }
      - pause: 400
      - { speaker: alan, text: "What a year, team!", mood: pitch, audio: /awarebyte/voices/and-the-award-goes-to/48-alan.mp3, ms: 1500, hold: 500 }
      - pause: 300
      - { speaker: viktor, text: "Clive.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/49-viktor.mp3, ms: 940, hold: 500 }
      - { speaker: clive, text: "Viktor.", mood: neutral, audio: /awarebyte/voices/and-the-award-goes-to/50-clive.mp3, ms: 670, hold: 700 }
      - { move: viktor, to: way-out, leave: true, wait: false }
      - pause: 300
      - { move: jane, to: way-out, leave: true, wait: false }
      - pause: 1200
      - { speaker: jane, text: "Night, Clive.", mood: happy, audio: /awarebyte/voices/and-the-award-goes-to/51-jane.mp3, ms: 1210, hold: 1500 }

  - id: lights-off
    name: "Lights off"
    objects: { printer: fault, certificate: by-printer }
    room: printer
    cast: { clive: printer, barbara: away, alan: away, kay: away, viktor: away, jane: away }
    camera: { size: office }
    dialogue:
      - pause: 700
      - { camera: medium, of: [clive], ms: 2600 }
      - pause: 2000
      - { react: clive, mood: tired }
      - { cut: clive, frame: near }
      - pause: 900
      - { speaker: clive, text: "Don't do anything stupid over Christmas.", mood: fond, audio: /awarebyte/voices/and-the-award-goes-to/52-clive.mp3, ms: 2520, hold: 1100, perform: "[quietly, fondly, to the printer] Don't do anything stupid over Christmas." }
      - { camera: office, ms: 2200 }
      - { move: clive, to: door }
      - { action: "Clive turns off the lights.", by: clive, wait: false }
      - pause: 700
      - { sound: switch }
      - { light: christmas-dark }
      - pause: 1500
      - { move: clive, to: way-out, leave: true, wait: false }
      - { action: "Everybody has gone home. Only the tree, the server rack and the printer are still lit.", wait: false }
      - pause: 4700
      - { sound: printer }
      - pause: 2700
      - { speaker: clive, text: "Blinking heck.", mood: tired, audio: /awarebyte/voices/and-the-award-goes-to/53-clive.mp3, ms: 1780, perform: "[from further away, weary, resigned] Blinking heck." }
      - pause: 3200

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

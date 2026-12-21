---
title: "All Quiet"
status: published
sitemap: true
number: 4
topic: "Checking that alerts still work"
duration: 2
description: "It's the last working day before Christmas, and there hasn't been an alert since Tuesday. Everybody's delighted except Clive."
objective: "Understand why silence from a security tool needs checking, and how a harmless test can tell you whether it still works."
remember: "Quiet isn't the same as safe. Check it's still listening."
image: /awarebyte/all-quiet.webp
image_alt: "The Doe Corp office on a dark winter day, with the lamps on. Clive stands by the printer, Jane is beside Viktor, and Barbara, Kay and Alan are at their desks"
reviewed: 2026-12-21
cast: [clive, viktor, kay, jane, alan, barbara]
set: small
light: winter

scenes:
  - id: since-tuesday
    name: "Since Tuesday"
    cold: true
    room: alan-desk
    cast: { clive: printer, alan: behind-counter }
    camera: { size: medium, of: [clive, alan, barbara] }
    dialogue:
      - { caption: "The last working day before Christmas.", wait: false }
      - { speaker: alan, text: "No alerts since Tuesday! It's a Christmas miracle.", mood: pitch, audio: /awarebyte/voices/all-quiet/01-alan.mp3, ms: 3580 }
      - { cut: kay }
      - { speaker: kay, text: "Isn't that lovely, Clive?", mood: happy, audio: /awarebyte/voices/all-quiet/02-kay.mp3, ms: 1710 }
      - { react: clive, mood: sceptical }
      - { cut: clive, frame: near }
      - pause: 1100
      - { speaker: clive, text: "It's never quiet.", mood: sceptical, audio: /awarebyte/voices/all-quiet/03-clive.mp3, ms: 1870, perform: "[suspicious, low] It's never quiet." }

  - id: green
    name: "Green"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [clive, viktor, jane] }
    dialogue:
      - { react: clive, mood: sceptical }
      - { speaker: clive, text: "We get sixty a day. Most of them are the printer.", mood: sceptical, audio: /awarebyte/voices/all-quiet/04-clive.mp3, ms: 3560 }
      - { cut: viktor }
      - { speaker: viktor, text: "The screen is green.", mood: deadpan, audio: /awarebyte/voices/all-quiet/05-viktor.mp3, ms: 1980 }
      - { cut: clive }
      - { speaker: clive, text: "And what does green mean?", mood: sceptical, audio: /awarebyte/voices/all-quiet/06-clive.mp3, ms: 1850 }
      - { cut: viktor }
      - { speaker: viktor, text: "No alerts.", mood: deadpan, audio: /awarebyte/voices/all-quiet/07-viktor.mp3, ms: 1090 }
      - pause: 900
      - { speaker: viktor, text: "Or nobody is telling it anything.", mood: deadpan, audio: /awarebyte/voices/all-quiet/08-viktor.mp3, ms: 2510 }
      - { react: alan, mood: happy }
      - { cut: alan }
      - { speaker: alan, text: "Could we find out in January?", mood: happy, audio: /awarebyte/voices/all-quiet/09-alan.mp3, ms: 1620 }
      - decision: too-quiet

  - id: on-purpose
    name: "On purpose"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [clive, kay, jane, viktor] }
    dialogue:
      - { react: clive, mood: happy }
      - { speaker: clive, text: "Kay, get your password wrong for me, would you?", mood: happy, audio: /awarebyte/voices/all-quiet/10-clive.mp3, ms: 2860 }
      - { cut: kay }
      - { speaker: kay, text: "On purpose?", mood: surprised, audio: /awarebyte/voices/all-quiet/11-kay.mp3, ms: 890 }
      - { cut: clive }
      - { speaker: clive, text: "On purpose. It should come up on Viktor's screen.", mood: happy, audio: /awarebyte/voices/all-quiet/12-clive.mp3, ms: 3290 }
      - { cut: kay }
      - pause: 700
      - { speaker: kay, text: "Done. Three times. I stopped before it locked.", mood: mischief, audio: /awarebyte/voices/all-quiet/13-kay.mp3, ms: 2900 }
      - { cut: jane }
      - { speaker: jane, text: "Very good.", mood: amused, audio: /awarebyte/voices/all-quiet/14-jane.mp3, ms: 870 }
      - { cut: viktor }
      - pause: 1000
      - { speaker: viktor, text: "Still green.", mood: deadpan, audio: /awarebyte/voices/all-quiet/15-viktor.mp3, ms: 1240 }

  - id: no-room
    name: "No room"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [clive, viktor, jane, barbara] }
    dialogue:
      - { speaker: viktor, text: "The log server is full. It stopped listening on Tuesday.", mood: deadpan, audio: /awarebyte/voices/all-quiet/16-viktor.mp3, ms: 3800 }
      - { cut: barbara }
      - { speaker: barbara, text: "Full of what?", audio: /awarebyte/voices/all-quiet/17-barbara.mp3, ms: 930 }
      - { cut: viktor }
      - { speaker: viktor, text: "Low toner.", mood: deadpan, audio: /awarebyte/voices/all-quiet/18-viktor.mp3, ms: 970 }
      - { react: clive, mood: tired }
      - { cut: [clive, barbara] }
      - { speaker: barbara, text: "How many times?", audio: /awarebyte/voices/all-quiet/19-barbara.mp3, ms: 1080 }
      - { cut: viktor }
      - { speaker: viktor, text: "Four million.", mood: deadpan, audio: /awarebyte/voices/all-quiet/20-viktor.mp3, ms: 1030 }
      - { cut: clive, frame: near }
      - pause: 900
      - { speaker: clive, text: "Blinking heck!", mood: tired, audio: /awarebyte/voices/all-quiet/21-clive.mp3, ms: 1490, perform: "[weary disbelief] Blinking heck!" }

  - id: three-days
    name: "Three days"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [clive, viktor, jane] }
    dialogue:
      - { cut: jane }
      - { speaker: jane, text: "So for three days, nobody was watching.", mood: concerned, audio: /awarebyte/voices/all-quiet/22-jane.mp3, ms: 2700 }
      - { cut: kay }
      - { speaker: kay, text: "Did we miss anything?", mood: concerned, audio: /awarebyte/voices/all-quiet/23-kay.mp3, ms: 1120 }
      - { cut: jane }
      - { speaker: jane, text: "We don't know yet. The computers keep their own notes. We'll read those.", mood: neutral, audio: /awarebyte/voices/all-quiet/24-jane.mp3, ms: 4260 }
      - { cut: viktor }
      - { speaker: viktor, text: "I will take Wednesday.", mood: deadpan, audio: /awarebyte/voices/all-quiet/25-viktor.mp3, ms: 1460 }
      - { caption: "Two hours later.", wait: false }
      - { cut: [jane, kay] }
      - { speaker: jane, text: "Nothing nasty in the logs.", mood: happy, audio: /awarebyte/voices/all-quiet/42-jane.mp3, ms: 1540 }
      - { speaker: kay, text: "So it was quiet.", mood: relieved, audio: /awarebyte/voices/all-quiet/27-kay.mp3, ms: 1570 }
      - { speaker: jane, text: "As far as we can see. And now we can.", mood: happy, audio: /awarebyte/voices/all-quiet/43-jane.mp3, ms: 2820 }
      - { react: clive, mood: happy }
      - { cut: clive }
      - { speaker: clive, text: "And if it stops listening again, it'll tell us.", mood: happy, audio: /awarebyte/voices/all-quiet/29-clive.mp3, ms: 2930 }
      - { cut: kay }
      - { speaker: kay, text: "An alarm for when there aren't any alarms?", mood: curious, audio: /awarebyte/voices/all-quiet/30-kay.mp3, ms: 2200 }
      - { cut: viktor }
      - { speaker: viktor, text: "Yes.", mood: deadpan, audio: /awarebyte/voices/all-quiet/31-viktor.mp3, ms: 730 }

  - id: the-folder
    name: "The folder"
    room: alan-desk
    cast: { clive: printer, alan: behind-counter }
    camera: { size: medium, of: [barbara, alan, clive] }
    dialogue:
      - { speaker: barbara, text: "Alan. Clive's new server. The supporting evidence.", audio: /awarebyte/voices/all-quiet/32-barbara.mp3, ms: 4310 }
      - { react: alan, mood: neutral }
      - { cut: alan, over: barbara }
      - { speaker: alan, text: "This is twelve years.", mood: neutral, audio: /awarebyte/voices/all-quiet/33-alan.mp3, ms: 1740 }
      - { cut: barbara }
      - { speaker: barbara, text: "There are tabs.", audio: /awarebyte/voices/all-quiet/34-barbara.mp3, ms: 1090 }
      - { cut: alan }
      - pause: 1200
      - { speaker: alan, text: "Approved.", mood: neutral, audio: /awarebyte/voices/all-quiet/35-alan.mp3, ms: 830, perform: "[quietly sincere] Approved." }
      - { react: clive, mood: tired }
      - { cut: clive, frame: near }
      - pause: 1300
      - { speaker: clive, text: "Right.", mood: tired, audio: /awarebyte/voices/all-quiet/36-clive.mp3, ms: 800, perform: "[moved, hiding it] Right." }

  - id: thats-better
    name: "That's better"
    room: alan-desk
    cast: { clive: printer, alan: alan-desk }
    camera: { size: medium, of: [clive, alan, barbara, kay] }
    dialogue:
      - { action: "There's a coffee on Alan's desk. Clive made it. Neither of them mentions it.", by: clive, wait: false }
      - pause: 1800
      - { speaker: kay, text: "Merry Christmas, everybody!", mood: happy, audio: /awarebyte/voices/all-quiet/37-kay.mp3, ms: 1600 }
      - show: notice
        alt: "The alert screen. One new alert, from the printer. It says low toner."
        title: "Doe Corp alerts"
        heading: "1 new alert"
        body: "PRN-01: Low toner."
        tone: warning
      - pause: 1500
      - show: none
      - { react: clive, mood: happy }
      - { cut: clive, frame: near }
      - { speaker: clive, text: "That's better.", mood: happy, audio: /awarebyte/voices/all-quiet/38-clive.mp3, ms: 1240, perform: "[contented] That's better." }
      - pause: 1300

decisions:
  too-quiet:
    ask: "The alert screen has been silent since Tuesday. What should Clive do?"
    answers:
      - text: "Enjoy it. No alerts means nothing's wrong."
        feedback: "It might. But a screen that's stopped listening looks exactly the same as a quiet day. You can't tell which it is by looking."
        then:
          - { speaker: alan, text: "That's the spirit!", mood: pitch, audio: /awarebyte/voices/all-quiet/39-alan.mp3, ms: 1200 }
          - { speaker: clive, text: "That's what worries me.", mood: sceptical, audio: /awarebyte/voices/all-quiet/40-clive.mp3, ms: 1550 }
      - text: "Set off something harmless on purpose, and see if it shows up."
        correct: true
        feedback: "Yes. It's the same as pressing the button on a smoke alarm. If a harmless test doesn't show up, a real problem might not either."
      - text: "Leave it until January, when everybody's back."
        feedback: "If it has stopped, that's the whole holiday with nobody watching. A test takes a minute, and then everybody can go home knowing."
        then:
          - { speaker: viktor, text: "Attackers do not take Christmas off.", mood: deadpan, audio: /awarebyte/voices/all-quiet/41-viktor.mp3, ms: 2420 }

summary:
  happened: "The alert screen went quiet on Tuesday. The server that collects the logs had filled up, so nothing new was reaching it."
  matters: "A broken alarm and a quiet day look the same. If nobody checks, you find out it was broken when you need it."
  do:
    - "If something you normally see stops turning up, such as a report, a backup email or an alert, say so."
    - "Test alarms with something harmless, and agree it with whoever looks after them first."
    - "Have something tell you when the messages stop, as well as when they're bad."
    - "After a gap, go back and check what was missed."

behind:
  intro: "Optional, and a bit more technical. The story is made up. The worry behind it is one I have about my own lab."
  terms:
    - { name: "Silent failure", about: "Something stops working without saying so. Full disks, expired passwords and changed settings can all stop logs arriving." }
    - { name: "Heartbeat", about: "A small regular message that means \"I'm still here\". You raise the alarm when it's missing." }
    - { name: "Testing a detection", about: "Doing the thing it should notice, safely and with permission, and checking that the alert arrives." }
    - { name: "Coverage", about: "Even a working alert only sees what it was built to see. Quiet can also mean the wrong question is being asked." }
  links:
    - { url: /watching-sign-ins-password-spray/, about: "In my lab, a password spray went straight past my first alert. The screen was quiet, and the attack wasn't." }
    - { url: /is-your-kill-switch-safe-to-press/, about: "More on what a quiet dashboard can and can't tell you." }
  note: "The full log server, the printer's four million messages and the missing three days are invented. My lab has the same weakness: if its logs stop, its screen just goes quiet. I haven't built or tested an alarm for that yet."
---

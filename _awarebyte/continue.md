---
title: "Continue?"
status: published
sitemap: true
number: 6
topic: "Warnings nobody understands"
duration: 3
description: "Everybody at Doe Corp presses Continue. Alan is the first to ask what it means."
objective: "Understand why a warning you can't follow is a reason to stop and ask, and never something to click past."
remember: "If you don't understand it, stop and ask before you click."
image: /awarebyte/continue.webp
preview: /awarebyte/continue-preview.webp   # optional: a closer frame for the homepage. Without it, the homepage uses image
image_alt: "The Doe Corp office on a rainy morning. Alan is at his desk with his laptop, and Viktor stands across from him. Kay and Barbara are at their desks, Clive is by the printer, and Jane is on her way over."
reviewed: 2026-12-22
cast: [viktor, alan, kay, barbara, clive, jane]
set: small
light: rain

scenes:
  # COLD OPEN. Alan is the one who stops
  - id: what-does-it-want
    name: "What does it want?"
    cold: true
    room: alan-desk
    cast: { viktor: alan-front }
    camera: { size: medium, of: [alan, viktor] }
    dialogue:
      - { caption: "Wednesday morning.", wait: false }
      - { speaker: alan, text: "One price list to a new customer. Done by coffee!", mood: pitch, audio: /awarebyte/voices/continue/01-alan.mp3, ms: 3430 }
      - { sound: click }
      - show: notice
        alt: "A warning on Alan's screen. External principal will inherit persistent read access. Continue? The buttons say Continue and Cancel."
        title: "Doe Corp file sharing"
        heading: "Warning"
        body: "External principal will inherit persistent read access. Continue?"
        buttons: ["Continue", "Cancel"]
        tone: warning
      - pause: 2600
      - show: none
      - { react: alan, mood: neutral }
      - { cut: alan }
      - { speaker: alan, text: "What does it want me to do?", mood: neutral, perform: "[honestly puzzled] What does it want me to do?", audio: /awarebyte/voices/continue/02-alan.mp3, ms: 1560 }
      - { react: viktor, mood: deadpan }
      - { cut: viktor }
      - { speaker: viktor, text: "It is accurate.", mood: deadpan, audio: /awarebyte/voices/continue/03-viktor.mp3, ms: 1410 }
      - { cut: alan, over: viktor }
      - { speaker: alan, text: "I'm sure it is. What does it want me to do?", mood: neutral, perform: "[kindly, stressing do] I'm sure it is. What does it want me to DO?", audio: /awarebyte/voices/continue/04-alan.mp3, ms: 3340 }
      - { cut: viktor, frame: near }
      - pause: 900

  # Everybody has a way of not reading it
  - id: everybody-presses-it
    name: "Everybody presses it"
    room: alan-desk
    cast: { viktor: alan-front, clive: printer }
    camera: { size: medium, of: [alan, viktor, barbara, kay] }
    dialogue:
      - { speaker: kay, text: "Oh, that. You just press Continue.", mood: happy, audio: /awarebyte/voices/continue/05-kay.mp3, ms: 2540 }
      - { cut: alan }
      - { speaker: alan, text: "What does it mean?", mood: neutral, audio: /awarebyte/voices/continue/06-alan.mp3, ms: 970 }
      - { react: kay, mood: curious }
      - { cut: kay }
      - { speaker: kay, text: "I thought it was being polite.", mood: curious, audio: /awarebyte/voices/continue/07-kay.mp3, ms: 1520 }
      - { cut: barbara }
      - { speaker: barbara, text: "I've never pressed it. I don't agree to things I can't read.", audio: /awarebyte/voices/continue/08-barbara.mp3, ms: 3730 }
      - { speaker: barbara, text: "I ask Clive.", audio: /awarebyte/voices/continue/09-barbara.mp3, ms: 1010 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - pause: 500
      - { speaker: clive, text: "And I press Continue.", mood: tired, perform: "[a tired confession] And I press Continue.", audio: /awarebyte/voices/continue/10-clive.mp3, ms: 2180 }
      - { cut: none }
      - { camera: { size: close, of: [alan, viktor] } }
      - { speaker: alan, text: "Well, if I can't follow it, I'm not agreeing to it.", mood: neutral, audio: /awarebyte/voices/continue/11-alan.mp3, ms: 3230 }
      - decision: continue

  # What it would have done
  - id: every-price
    name: "Every price"
    room: alan-desk
    cast: { viktor: alan-front, jane: office-middle, clive: printer }
    camera: { size: medium, of: [alan, jane, viktor] }
    dialogue:
      - { speaker: alan, text: "Jane? Is this all right to press?", mood: neutral, audio: /awarebyte/voices/continue/12-alan.mp3, ms: 2220 }
      - { react: jane, mood: concerned }
      - { cut: jane }
      - { speaker: jane, text: "You've picked the whole folder. They could read everything in it.", mood: concerned, audio: /awarebyte/voices/continue/13-jane.mp3, ms: 3630 }
      - { cut: alan }
      - { speaker: alan, text: "Every customer's prices?", mood: neutral, audio: /awarebyte/voices/continue/14-alan.mp3, ms: 1430 }
      - { cut: jane }
      - { speaker: jane, text: "Until somebody remembered to switch it off.", mood: concerned, audio: /awarebyte/voices/continue/15-jane.mp3, ms: 2280 }
      - { cut: alan, frame: near }
      - pause: 700
      - { speaker: alan, text: "That's every negotiation this year.", mood: neutral, perform: "[quiet, entirely serious] That's every negotiation this year.", audio: /awarebyte/voices/continue/16-alan.mp3, ms: 2280 }
      - { cut: jane }
      - { speaker: jane, text: "It's a good job you asked.", mood: happy, audio: /awarebyte/voices/continue/17-jane.mp3, ms: 1390 }

  # Viktor owns up
  - id: who-writes-these
    name: "Who writes these?"
    room: alan-desk
    cast: { viktor: alan-front, jane: office-middle, clive: printer }
    camera: { size: medium, of: [kay, alan, viktor, jane] }
    dialogue:
      - { speaker: kay, text: "Who writes these things?", mood: curious, audio: /awarebyte/voices/continue/18-kay.mp3, ms: 1590 }
      - { react: viktor, mood: neutral }
      - { cut: viktor }
      - pause: 1100
      - { speaker: viktor, text: "I did.", mood: neutral, perform: "[plainly, after a hesitation] I did.", audio: /awarebyte/voices/continue/19-viktor.mp3, ms: 1190 }
      - { react: kay, mood: surprised }
      - { cut: kay }
      - { speaker: kay, text: "The message?", mood: surprised, audio: /awarebyte/voices/continue/20-kay.mp3, ms: 790 }
      - { cut: viktor }
      - { speaker: viktor, text: "The whole tool.", mood: neutral, audio: /awarebyte/voices/continue/21-viktor.mp3, ms: 1160 }
      - { react: kay, mood: surprised }
      - { cut: kay }
      - { speaker: kay, text: "We use that every day! You never said!", mood: surprised, audio: /awarebyte/voices/continue/22-kay.mp3, ms: 2690 }
      - { cut: viktor }
      - { speaker: viktor, text: "It took an afternoon.", mood: deadpan, audio: /awarebyte/voices/continue/23-viktor.mp3, ms: 1630 }
      - pause: 600
      - { speaker: viktor, text: "The message was correct. I did not check that anybody could read it.", mood: neutral, perform: "[honest, a little quieter] The message was correct. I did not check that anybody could read it.", audio: /awarebyte/voices/continue/24-viktor.mp3, ms: 4290 }
      - { cut: jane }
      - { speaker: jane, text: "I could. I never asked if anybody else did.", mood: concerned, audio: /awarebyte/voices/continue/25-jane.mp3, ms: 2800 }

  # What has already gone out
  - id: only-the-manual
    name: "Only the manual"
    room: viktor-desk
    cast: { jane: viktor-front, clive: clive-desk }
    camera: { size: medium, of: [viktor, jane, clive] }
    dialogue:
      - { caption: "Twenty minutes later.", wait: false }
      - { speaker: jane, text: "We've been through what's shared outside. One needs closing.", mood: neutral, audio: /awarebyte/voices/continue/26-jane.mp3, ms: 3380 }
      - { cut: viktor }
      - { speaker: viktor, text: "The printer engineer can read the entire IT folder.", mood: deadpan, audio: /awarebyte/voices/continue/27-viktor.mp3, ms: 3680 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "He only wanted the manual.", mood: tired, audio: /awarebyte/voices/continue/28-clive.mp3, ms: 1950 }
      - { cut: jane }
      - { speaker: jane, text: "The log shows him opening one file. The manual.", mood: neutral, audio: /awarebyte/voices/continue/29-jane.mp3, ms: 3260 }
      - { cut: clive, frame: near }
      - pause: 600
      - { speaker: clive, text: "Blinking heck.", mood: tired, perform: "[a long breath out, relieved and cross with himself] Blinking heck.", audio: /awarebyte/voices/continue/30-clive.mp3, ms: 2430 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is closed now.", mood: neutral, audio: /awarebyte/voices/continue/31-viktor.mp3, ms: 1390 }

  # Kay teaches Viktor
  - id: say-it-to-me
    name: "Say it to me"
    room: kay-desk
    cast: { viktor: beside-kay }
    camera: { size: close, of: [kay, viktor] }
    dialogue:
      - { speaker: kay, text: "Go on, then. Say it to me. What happens if I press it?", mood: happy, audio: /awarebyte/voices/continue/32-kay.mp3, ms: 3130 }
      - { cut: viktor }
      - { speaker: viktor, text: "People outside Doe Corp will be able to read this.", mood: neutral, audio: /awarebyte/voices/continue/33-viktor.mp3, ms: 3260 }
      - { react: kay, mood: happy }
      - { cut: kay }
      - { speaker: kay, text: "Put that.", mood: happy, audio: /awarebyte/voices/continue/34-kay.mp3, ms: 730 }
      - { cut: viktor }
      - pause: 700
      - { speaker: viktor, text: "That is all?", mood: neutral, audio: /awarebyte/voices/continue/35-viktor.mp3, ms: 960 }
      - { react: kay, mood: mischief }
      - { cut: kay }
      - { speaker: kay, text: "Then ask if that's what I want. Nicely.", mood: mischief, audio: /awarebyte/voices/continue/36-kay.mp3, ms: 2800 }
      - show: notice
        alt: "The new warning. People outside Doe Corp will be able to read everything in this folder. Is that what you want? The buttons say No, go back; Yes, share it; and I'm not sure, ask IT."
        title: "Doe Corp file sharing"
        heading: "Before you share"
        body: "People outside Doe Corp will be able to read everything in this folder. Is that what you want?"
        buttons: ["No, go back", "Yes, share it", "I'm not sure. Ask IT"]
      - pause: 3400
      - show: none
      - { camera: { size: medium, of: [kay, viktor, alan] } }
      - { speaker: alan, text: "Now that, I understand!", mood: pitch, audio: /awarebyte/voices/continue/37-alan.mp3, ms: 2010 }
      - { speaker: kay, text: "And if you don't, stop and ask. Alan did.", mood: happy, audio: /awarebyte/voices/continue/38-kay.mp3, ms: 2930 }

  # A quiet moment. Barbara, privately
  - id: an-afternoon
    name: "An afternoon"
    room: viktor-desk
    light: late
    cast: { barbara: viktor-front, kay: away, alan: away, clive: away }
    camera: { size: close, of: [viktor, barbara] }
    dialogue:
      - { speaker: barbara, text: "Viktor. That tool has never once lost me a page.", audio: /awarebyte/voices/continue/39-barbara.mp3, ms: 4110 }
      - { cut: viktor }
      - { speaker: viktor, text: "It took an afternoon.", mood: deadpan, audio: /awarebyte/voices/continue/40-viktor.mp3, ms: 1410 }
      - { cut: barbara }
      - { speaker: barbara, text: "Then it was a good afternoon. Thank you.", perform: "[warm, and entirely matter-of-fact] Then it was a good afternoon. Thank you.", audio: /awarebyte/voices/continue/41-barbara.mp3, ms: 2610 }
      - { react: viktor, mood: neutral }
      - { cut: viktor, frame: near }
      - pause: 1300

  - id: not-mine
    name: "Not mine"
    room: printer
    cast: { clive: printer, viktor: printer-queue }
    objects: { printer: fault }
    camera: { size: medium, of: [clive, viktor] }
    dialogue:
      - { caption: "Thursday.", wait: false }
      - { sound: printer }
      - show: notice
        alt: "The printer's display. It says: Error. Continue?"
        title: "PRN-01"
        heading: "Error"
        body: "Continue?"
        tone: warning
      - pause: 1700
      - show: none
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 700
      - { react: viktor, mood: deadpan }
      - { cut: viktor }
      - { speaker: viktor, text: "That one is not mine.", mood: deadpan, audio: /awarebyte/voices/continue/42-viktor.mp3, ms: 1690 }

decisions:
  continue:
    ask: "Alan doesn't understand the warning. What should he do?"
    answers:
      - text: "Press Continue. Everybody else does, and nothing's happened."
        feedback: "It's what most busy people do. But nothing's happened that anybody has noticed, and that isn't the same. A warning usually appears just before something that's hard to undo."
        then:
          - { speaker: clive, text: "That's what I thought.", mood: tired, audio: /awarebyte/voices/continue/43-clive.mp3, ms: 1240 }
      - text: "Stop, and ask somebody who'll know what it means."
        correct: true
        feedback: "Yes. It takes a minute, and there's nothing silly about it. If you can't tell what you're agreeing to, you can't really agree to it."
      - text: "Press Cancel, and email the folder instead."
        feedback: "Stopping was sensible. But the email sends the same files to the same people, without the warning, and an email is much harder to take back. Find out what the warning was about first."
        then:
          - { speaker: barbara, text: "That is the same mistake, Alan. With a stamp on it.", audio: /awarebyte/voices/continue/44-barbara.mp3, ms: 3730 }

summary:
  happened: "A warning appeared whenever somebody shared files outside Doe Corp. It was correct, and hardly anybody could understand it, so they pressed Continue. Alan asked what it meant, and didn't share every customer's prices."
  matters: "Warnings often come just before something that's hard to undo. If you're used to clicking past them, you'll click past the one that matters."
  do:
    - "If you don't understand a message, stop. Ask IT, or whoever looks after the system, before you press anything."
    - "Before you share a folder, check what else is in it. Share one file if one file is all they need."
    - "Look now and then at what you've shared outside, and close what's finished with."
    - "If you've already pressed it, say so. It can usually be put right, and sooner is easier."
    - "If you write the messages, try them on somebody who doesn't do your job."

behind:
  intro: "Optional, and a bit more technical. The story is made up, and nothing in it has been tested in my lab."
  terms:
    - { name: "Warning fatigue", about: "See the same message often enough and you stop reading it. Fewer, clearer warnings work better than more of them." }
    - { name: "Inherited access", about: "Give somebody a folder and they usually get everything inside it, including whatever is added later." }
    - { name: "Least privilege", about: "Give people only what they need, for as long as they need it. One price list, and not every price." }
    - { name: "Access review", about: "Going back over who can still read what, and closing what's finished with. It's how Jane and Viktor found the engineer." }
    - { name: "What the log shows", about: "Jane says the log shows one file being opened. That's what was recorded, which isn't a promise that nothing else happened." }
  note: "The tool, the warning and the printer engineer are invented. Real sharing screens word this differently, and some let you set a date when access ends."
---

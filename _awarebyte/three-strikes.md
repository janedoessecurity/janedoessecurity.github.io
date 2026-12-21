---
title: "Three Strikes"
status: published
sitemap: true
number: 3
topic: "Locked accounts"
attacks: [password-guessing]
duration: 3
description: "It's payday, and Barbara is locked out of her own account. She does not make typing errors."
objective: "Understand why being locked out is worth reporting, and why borrowing somebody's login isn't the way round it."
remember: "Locked out? Tell somebody. Don't borrow a login."
image: /awarebyte/three-strikes.webp
image_alt: "The Doe Corp office in low golden sunlight. Barbara sits at her desk, with Alan and Clive in front of it. Jane is beside Viktor, and Kay is at reception"
reviewed: 2026-12-21
cast: [barbara, clive, jane, alan, viktor, kay]
set: small
light: golden

scenes:
  - id: payday
    name: "Payday"
    cold: true
    room: alan-desk
    cast: { alan: behind-counter }
    camera: { size: medium, of: [barbara, alan] }
    dialogue:
      - { caption: "Friday afternoon. Payday.", wait: false }
      - { speaker: alan, text: "Happy payday, everybody!", mood: pitch, audio: /awarebyte/voices/three-strikes/01-alan.mp3, ms: 1490 }
      - { cut: barbara }
      - { speaker: barbara, text: "Not until I've sent it, Alan.", audio: /awarebyte/voices/three-strikes/02-barbara.mp3, ms: 1790 }
      - show: notice
        alt: "Barbara's screen. The sign-in failed. It says to check the password and try again."
        title: "Doe Corp sign-in"
        heading: "That didn't work"
        body: "Check your password and try again."
        tone: warning
      - pause: 900
      - { speaker: barbara, text: "It says my password's wrong.", audio: /awarebyte/voices/three-strikes/03-barbara.mp3, ms: 1780 }
      - show: none
      - { cut: alan, over: barbara }
      - { speaker: alan, text: "Perhaps you mistyped it.", mood: happy, audio: /awarebyte/voices/three-strikes/04-alan.mp3, ms: 1660 }
      - { react: barbara, mood: disapproving }
      - { cut: barbara, frame: near }
      - pause: 1100
      - { speaker: barbara, text: "I beg your pardon?", mood: disapproving, audio: /awarebyte/voices/three-strikes/05-barbara.mp3, ms: 1730, perform: "[icily polite] I beg your pardon?" }

  - id: that-step
    name: "That step"
    room: alan-desk
    cast: { alan: behind-counter }
    camera: { size: medium, of: [barbara, alan, kay] }
    dialogue:
      - { speaker: kay, text: "When does payroll have to go, Barbara?", mood: concerned, audio: /awarebyte/voices/three-strikes/06-kay.mp3, ms: 2070 }
      - { speaker: barbara, text: "Four o'clock.", audio: /awarebyte/voices/three-strikes/07-barbara.mp3, ms: 960 }
      - { cut: kay }
      - { speaker: kay, text: "It's twenty past three.", mood: concerned, audio: /awarebyte/voices/three-strikes/08-kay.mp3, ms: 1530 }
      - { cut: alan }
      - { speaker: alan, text: "Use my login! It opens everything.", mood: pitch, audio: /awarebyte/voices/three-strikes/09-alan.mp3, ms: 2650 }
      - { cut: viktor }
      - { speaker: viktor, text: "That is not a feature.", mood: deadpan, audio: /awarebyte/voices/three-strikes/10-viktor.mp3, ms: 1850 }
      - { cut: barbara }
      - { speaker: barbara, text: "I prepare the payments, Alan. You release them.", audio: /awarebyte/voices/three-strikes/11-barbara.mp3, ms: 3120 }
      - { cut: alan }
      - { speaker: alan, text: "So we'd save a step.", mood: happy, audio: /awarebyte/voices/three-strikes/12-alan.mp3, ms: 1460 }
      - { cut: barbara, over: alan }
      - { speaker: barbara, text: "That step is so nobody can pay themselves.", mood: disapproving, audio: /awarebyte/voices/three-strikes/13-barbara.mp3, ms: 2970 }
      - { cut: alan }
      - { speaker: alan, text: "Just this once?", audio: /awarebyte/voices/three-strikes/14-alan.mp3, ms: 1200, perform: "[hopeful] Just this once?" }
      - decision: locked-out

  - id: procedure
    name: "It's procedure"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [barbara, clive, jane] }
    dialogue:
      - { react: clive, mood: sceptical }
      - { speaker: clive, text: "It's locked. Five wrong passwords.", mood: sceptical, audio: /awarebyte/voices/three-strikes/15-clive.mp3, ms: 2920 }
      - { cut: barbara }
      - { speaker: barbara, text: "I've typed it once. Correctly.", audio: /awarebyte/voices/three-strikes/16-barbara.mp3, ms: 2310 }
      - { cut: jane }
      - { speaker: jane, text: "Then the wrong ones weren't you.", mood: curious, audio: /awarebyte/voices/three-strikes/17-jane.mp3, ms: 2010 }
      - { cut: kay }
      - { speaker: kay, text: "But she's put the right one in!", mood: concerned, audio: /awarebyte/voices/three-strikes/18-kay.mp3, ms: 1450 }
      - { cut: jane }
      - { speaker: jane, text: "Once it's locked, it says no to everybody. Even the right password.", mood: neutral, audio: /awarebyte/voices/three-strikes/19-jane.mp3, ms: 4510 }
      - { react: alan, mood: happy }
      - { cut: alan }
      - { speaker: alan, text: "Can't we just turn the lock off?", mood: happy, audio: /awarebyte/voices/three-strikes/20-alan.mp3, ms: 1810 }
      - { cut: jane }
      - { speaker: jane, text: "Then somebody could guess all day.", mood: concerned, audio: /awarebyte/voices/three-strikes/21-jane.mp3, ms: 2070 }
      - { react: clive, mood: sceptical }
      - { cut: [clive, barbara] }
      - { speaker: clive, text: "I can open it. I've got to check it's you first.", mood: sceptical, audio: /awarebyte/voices/three-strikes/22-clive.mp3, ms: 3220 }
      - { speaker: barbara, text: "Clive. I'm sitting in front of you.", audio: /awarebyte/voices/three-strikes/23-barbara.mp3, ms: 2590 }
      - { speaker: clive, text: "It's procedure.", mood: sceptical, audio: /awarebyte/voices/three-strikes/24-clive.mp3, ms: 1150 }
      - pause: 800
      - { speaker: barbara, text: "Quite right.", audio: /awarebyte/voices/three-strikes/25-barbara.mp3, ms: 930, perform: "[approving] Quite right." }
      - { react: clive, mood: happy }
      - pause: 500

  - id: punctual
    name: "Punctual"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [barbara, clive, jane, viktor] }
    dialogue:
      - { caption: "Ten minutes later.", wait: false }
      - { speaker: barbara, text: "It's locked again.", mood: disapproving, audio: /awarebyte/voices/three-strikes/26-barbara.mp3, ms: 1430 }
      - { cut: viktor }
      - { speaker: viktor, text: "Something keeps failing to sign in as her. Every two minutes.", mood: deadpan, audio: /awarebyte/voices/three-strikes/58-viktor.mp3, ms: 4180 }
      - { cut: jane }
      - { speaker: jane, text: "About every two minutes?", mood: curious, audio: /awarebyte/voices/three-strikes/28-jane.mp3, ms: 1740 }
      - { cut: viktor }
      - { speaker: viktor, text: "Exactly every two minutes.", mood: deadpan, audio: /awarebyte/voices/three-strikes/29-viktor.mp3, ms: 1470 }
      - { cut: [jane, barbara] }
      - { speaker: jane, text: "Nobody's that punctual.", mood: keen, audio: /awarebyte/voices/three-strikes/30-jane.mp3, ms: 1720 }
      - { speaker: barbara, text: "I am.", audio: /awarebyte/voices/three-strikes/31-barbara.mp3, ms: 660 }
      - { react: jane, mood: amused }
      - pause: 600
      - { speaker: jane, text: "So it might be a machine. When did you change your password?", mood: keen, audio: /awarebyte/voices/three-strikes/59-jane.mp3, ms: 3820 }
      - { speaker: barbara, text: "This morning.", audio: /awarebyte/voices/three-strikes/33-barbara.mp3, ms: 700 }
      - { cut: viktor }
      - { speaker: viktor, text: "It's coming from the old server.", mood: deadpan, audio: /awarebyte/voices/three-strikes/34-viktor.mp3, ms: 1900 }
      - { react: clive, mood: tired }
      - { cut: kay }
      - { speaker: kay, text: "What does the old server do?", mood: curious, audio: /awarebyte/voices/three-strikes/35-kay.mp3, ms: 1670 }
      - { cut: clive }
      - pause: 500
      - { speaker: clive, text: "I've been trying to establish that.", mood: tired, audio: /awarebyte/voices/three-strikes/36-clive.mp3, ms: 2390, perform: "[wearily] I've been trying to establish that." }

  - id: every-friday
    name: "Every Friday"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [barbara, clive, jane] }
    dialogue:
      - { react: clive, mood: sceptical }
      - { caption: "Clive goes through the old server.", wait: false }
      - { speaker: clive, text: "Found it. There's a job on here that signs in as Barbara.", mood: sceptical, audio: /awarebyte/voices/three-strikes/60-clive.mp3, ms: 4050 }
      - { cut: jane }
      - { speaker: jane, text: "With her old password?", mood: curious, audio: /awarebyte/voices/three-strikes/61-jane.mp3, ms: 1300 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "It's got it saved. It prints a report, every Friday.", mood: tired, audio: /awarebyte/voices/three-strikes/62-clive.mp3, ms: 3800 }
      - { cut: barbara }
      - { speaker: barbara, text: "So that's where they come from.", audio: /awarebyte/voices/three-strikes/38-barbara.mp3, ms: 2100 }
      - { cut: [clive, barbara] }
      - { speaker: clive, text: "You've been getting them?", mood: sceptical, audio: /awarebyte/voices/three-strikes/39-clive.mp3, ms: 1200 }
      - { speaker: barbara, text: "Since 2014. I file them.", audio: /awarebyte/voices/three-strikes/40-barbara.mp3, ms: 2420, perform: "[matter-of-fact] Since 2014. I file them." }
      - { react: clive, mood: tired }
      - { cut: clive, frame: near }
      - pause: 900
      - { speaker: clive, text: "Blinking heck, Barb.", mood: tired, perform: "[weary, fond exasperation] Blinking heck, Barb.", audio: /awarebyte/voices/three-strikes/41-clive.mp3, ms: 1710 }
      - pause: 500
      - { react: clive, mood: happy }
      - { cut: [clive, barbara] }
      - { speaker: clive, text: "I've switched it off.", mood: happy, audio: /awarebyte/voices/three-strikes/64-clive.mp3, ms: 1240 }
      - { cut: viktor }
      - pause: 500
      - { speaker: viktor, text: "Two minutes. No failures.", mood: deadpan, audio: /awarebyte/voices/three-strikes/63-viktor.mp3, ms: 2310 }
      - { react: clive, mood: happy }
      - { cut: [clive, barbara] }
      - { speaker: clive, text: "Try now.", mood: happy, audio: /awarebyte/voices/three-strikes/65-clive.mp3, ms: 840 }
      - pause: 700
      - { speaker: barbara, text: "I'm in.", audio: /awarebyte/voices/three-strikes/43-barbara.mp3, ms: 560 }

  - id: two-minutes-to-four
    name: "Two minutes to four"
    room: alan-desk
    cast: { clive: printer, jane: viktor-front, alan: alan-desk }
    camera: { size: medium, of: [barbara, alan, jane] }
    dialogue:
      - { speaker: barbara, text: "Payroll is ready. Alan? Your own login, please.", audio: /awarebyte/voices/three-strikes/44-barbara.mp3, ms: 3670 }
      - { react: alan, mood: happy }
      - { cut: alan }
      - { speaker: alan, text: "Released! Happy payday, everybody!", mood: pitch, audio: /awarebyte/voices/three-strikes/45-alan.mp3, ms: 2330 }
      - { cut: kay }
      - { speaker: kay, text: "Two minutes to four.", mood: relieved, audio: /awarebyte/voices/three-strikes/46-kay.mp3, ms: 1040 }
      - { cut: [jane, kay] }
      - { speaker: kay, text: "So it was only an old machine?", mood: curious, audio: /awarebyte/voices/three-strikes/47-kay.mp3, ms: 2000 }
      - { speaker: jane, text: "This time. It could've been somebody guessing. That's why you tell us.", mood: happy, audio: /awarebyte/voices/three-strikes/48-jane.mp3, ms: 4350 }
      - { cut: barbara }
      - { speaker: barbara, text: "And one doesn't borrow a login.", audio: /awarebyte/voices/three-strikes/49-barbara.mp3, ms: 2200 }

  - id: evidence
    name: "Supporting evidence"
    room: alan-desk
    cast: { clive: printer, alan: away }
    camera: { size: medium, of: [barbara, clive] }
    dialogue:
      - pause: 400
      - { speaker: barbara, text: "What would a new server cost?", audio: /awarebyte/voices/three-strikes/50-barbara.mp3, ms: 1920 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { speaker: clive, text: "It's in the form. You sent it back. Twice.", mood: sceptical, audio: /awarebyte/voices/three-strikes/51-clive.mp3, ms: 3560 }
      - { cut: barbara }
      - { speaker: barbara, text: "There was no supporting evidence.", audio: /awarebyte/voices/three-strikes/52-barbara.mp3, ms: 2070 }
      - pause: 700
      - { cut: [clive, barbara] }
      - { speaker: barbara, text: "I have twelve years of it in a folder.", audio: /awarebyte/voices/three-strikes/53-barbara.mp3, ms: 2330 }
      - { react: clive, mood: happy }
      - { cut: clive, frame: near }
      - { action: "Clive very nearly smiles.", by: clive, wait: false }
      - pause: 1300

decisions:
  locked-out:
    ask: "Payroll is due in forty minutes, and Barbara is locked out. What should she do?"
    answers:
      - text: "Use Alan's login, just this once. He's offered, and people need paying."
        feedback: "It would get payroll out. But one person could then prepare a payment and release it, and the records would say it was all Alan. And nobody would find out why she was locked out."
        then:
          - { speaker: alan, text: "It's my birthday. With a capital B.", mood: happy, audio: /awarebyte/voices/three-strikes/54-alan.mp3, ms: 2750 }
          - { speaker: barbara, text: "Please stop talking, Alan.", mood: disapproving, audio: /awarebyte/voices/three-strikes/55-barbara.mp3, ms: 2090 }
      - text: "Tell Clive she's locked out, and that she didn't get it wrong."
        correct: true
        feedback: "Yes. The second half matters most. If the wrong passwords weren't hers, somebody or something else is trying them. Clive can open the account, and Jane can find out why it locked."
      - text: "Wait for it to unlock, and keep trying."
        feedback: "Some accounts do unlock by themselves after a while. But whatever locked it could lock it again, and nobody would be looking for the cause."
        then:
          - { speaker: barbara, text: "I shall wait.", audio: /awarebyte/voices/three-strikes/56-barbara.mp3, ms: 970 }
          - { speaker: kay, text: "It's twenty-five past three.", mood: concerned, audio: /awarebyte/voices/three-strikes/57-kay.mp3, ms: 1830 }

summary:
  happened: "Barbara was locked out of her account on payday. The team traced the failures to an old server, and found a scheduled job on it that still had her old password saved."
  matters: "A locked account can be a forgotten device, somebody guessing, or somebody locking you out on purpose. You can't tell which from the message on the screen."
  do:
    - "If you're locked out and it wasn't you, tell IT or Security."
    - "Don't borrow a login, or lend yours. The records would show the wrong person, and checks that need two people would stop working."
    - "Expect to be asked to prove who you are before an account is unlocked. That check protects you."
    - "After changing a password, update it on your phone, tablet and anything else that signs in as you."

behind:
  intro: "Optional, and a bit more technical. The story is made up. The lock is one I've tested in my lab."
  terms:
    - { name: "Account lockout", about: "Too many wrong passwords and the account stops answering, even to the right one. It's good at stopping somebody guessing at one account." }
    - { name: "The catch", about: "Anybody who knows your username can lock you out by getting your password wrong on purpose. Many systems slow the guesses down or unlock by themselves after a while, for that reason." }
    - { name: "Separation of duties", about: "One person prepares a payment and another releases it. A borrowed login quietly turns two people into one." }
    - { name: "Forgotten credentials", about: "Old jobs and devices keep trying a password after it has changed. A scheduled job should have an account of its own, with only the access it needs, and never a person's." }
    - { name: "What the log can't say", about: "A sign-in log shows which account failed, when, and usually where from. It shouldn't show the password that was tried. Regular timing suggests a program, but doesn't prove it, and attackers use programs too. Finding the job, switching it off and seeing the failures stop is what settled it." }
  links:
    - { url: /what-account-lockout-stops/, about: "I set the lab to lock an account after five wrong passwords, then tried it. After the fifth, even the right password was refused." }
    - { url: /watching-sign-ins-password-spray/, about: "The attack that lockout doesn't stop." }
  note: "The lab test used one Raspberry Pi and one fictional account. The old server, the payroll system and the repeated sign-ins from a forgotten job are invented, and I haven't tested them."
---

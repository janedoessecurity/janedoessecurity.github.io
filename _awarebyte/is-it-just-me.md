---
title: "Is It Just Me?"
status: published        # draft: only at its own address, marked as a preview. published: in the catalogue
sitemap: true
number: 2
topic: "Reporting"
attacks: [password-spraying]
duration: 3              # minutes
description: "Somebody tried to sign in as Viktor. They got it wrong, so he isn't worried. Neither is Barbara."
objective: "Understand why one failed sign-in is worth reporting, even though nobody got in."
remember: "If it's odd, report it. It might not be just you."
image: /awarebyte/is-it-just-me.webp
image_alt: "The Doe Corp office on a rainy morning. Kay is at her desk with a hand to her face, Barbara behind her and Jane beside her, while Clive stands at the printer"
reviewed: 2026-12-21
cast: [kay, jane, barbara, clive, viktor, alan]
set: small
light: rain
rain_sound: true

scenes:
  - id: amateurs
    name: "Amateurs"
    cold: true
    room: kay-desk
    cast: { viktor: parcels, clive: printer, alan: away }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, viktor] }
    dialogue:
      - { caption: "Monday morning. Doe Corp.", wait: false }
      - { speaker: kay, text: "Morning, Viktor. You look cross.", mood: happy, audio: /awarebyte/voices/is-it-just-me/01-kay.mp3, ms: 2150 }
      - { cut: viktor }
      - { speaker: viktor, text: "This is my face.", mood: deadpan, audio: /awarebyte/voices/is-it-just-me/02-viktor.mp3, ms: 1440 }
      - { cut: kay, over: viktor }
      - { speaker: kay, text: "Crosser.", mood: amused, audio: /awarebyte/voices/is-it-just-me/03-kay.mp3, ms: 630 }
      - { cut: viktor }
      - { speaker: viktor, text: "Somebody tried to sign in as me. They got the password wrong.", mood: deadpan, audio: /awarebyte/voices/is-it-just-me/04-viktor.mp3, ms: 3520 }
      - pause: 400
      - { speaker: viktor, text: "Amateurs.", mood: deadpan, audio: /awarebyte/voices/is-it-just-me/05-viktor.mp3, ms: 1360, perform: "[dry, flat] Amateurs." }
      - { camera: medium, of: [kay, viktor] }
      - { move: viktor, to: viktor-desk, wait: false }
      - show: phone
        alt: "Kay's phone. A sign-in to her account was stopped at 9:18, because the password was wrong."
        app: "Doe Corp sign-in"
        title: "Was this you?"
        body: ["Sign-in stopped at 9:18.", "The password was wrong."]
      - pause: 1300
      - show: none
      - { cut: kay, frame: near }
      - { speaker: kay, text: "Oh. I've got one as well.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/06-kay.mp3, ms: 1980 }

  - id: nothing-to-report
    name: "Nothing to report"
    room: kay-desk
    cast: { barbara: behind-counter, clive: printer, alan: away }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, barbara] }
    dialogue:
      - { speaker: barbara, text: "Is the printer working?", audio: /awarebyte/voices/is-it-just-me/07-barbara.mp3, ms: 1330 }
      - { speaker: kay, text: "It says it's busy.", mood: curious, audio: /awarebyte/voices/is-it-just-me/08-kay.mp3, ms: 1310 }
      - { cut: barbara }
      - { speaker: barbara, text: "Doing what?", mood: disapproving, audio: /awarebyte/voices/is-it-just-me/09-barbara.mp3, ms: 850 }
      - { cut: kay }
      - { speaker: kay, text: "It won't say.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/10-kay.mp3, ms: 930 }
      - pause: 300
      - { speaker: kay, text: "Barbara, has anybody tried to sign in as you this morning?", mood: curious, audio: /awarebyte/voices/is-it-just-me/11-kay.mp3, ms: 3190 }
      - { cut: barbara }
      - { speaker: barbara, text: "At quarter past nine. They were unsuccessful.", audio: /awarebyte/voices/is-it-just-me/12-barbara.mp3, ms: 3140 }
      - { cut: kay, over: barbara }
      - { speaker: kay, text: "You never said!", mood: surprised, audio: /awarebyte/voices/is-it-just-me/13-kay.mp3, ms: 1040 }
      - { cut: barbara }
      - { speaker: barbara, text: "Nothing happened, Kay. I can't report nothing.", mood: disapproving, audio: /awarebyte/voices/is-it-just-me/14-barbara.mp3, ms: 3540 }
      - decision: nothing-happened

  - id: one-each
    name: "One each"
    room: kay-desk
    cast: { jane: beside-kay, barbara: behind-counter, clive: printer, alan: away }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, jane, barbara] }
    dialogue:
      - { speaker: kay, text: "Jane, somebody's tried to sign in as me. And Barbara. And Viktor.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/15-kay.mp3, ms: 4790 }
      - { cut: jane }
      - { speaker: jane, text: "How many tries?", mood: curious, audio: /awarebyte/voices/is-it-just-me/16-jane.mp3, ms: 1010 }
      - { cut: kay, over: jane }
      - { speaker: kay, text: "One each. It's a bit half-hearted.", mood: curious, audio: /awarebyte/voices/is-it-just-me/17-kay.mp3, ms: 2210 }
      - { react: jane, mood: concerned }
      - { cut: jane, frame: near }
      - pause: 700
      - { speaker: jane, text: "I had one too.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/18-jane.mp3, ms: 1090 }
      - pause: 300
      - { speaker: jane, text: "I thought it was just me.", mood: tired, audio: /awarebyte/voices/is-it-just-me/19-jane.mp3, ms: 1780, perform: "[quietly, a little embarrassed] I thought it was just me." }
      - { cut: [jane, kay] }
      - { speaker: kay, text: "So did everybody, lovely.", mood: happy, audio: /awarebyte/voices/is-it-just-me/20-kay.mp3, ms: 2120, perform: "[warmly] So did everybody, lovely." }
      - pause: 500
      - { speaker: jane, text: "My alert looks for lots of wrong passwords on one account.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/21-jane.mp3, ms: 3250 }
      - { speaker: jane, text: "This is one wrong password, on lots of accounts.", mood: keen, audio: /awarebyte/voices/is-it-just-me/22-jane.mp3, ms: 3520 }
      - { speaker: kay, text: "So nobody stands out.", mood: curious, audio: /awarebyte/voices/is-it-just-me/23-kay.mp3, ms: 1470 }
      - { speaker: jane, text: "Nobody stands out.", mood: keen, audio: /awarebyte/voices/is-it-just-me/24-jane.mp3, ms: 1370 }

  - id: the-gap
    name: "The gap"
    room: kay-desk
    cast: { jane: beside-kay, barbara: behind-counter, clive: printer, alan: away }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, jane, barbara] }
    dialogue:
      - show: notice
        alt: "Kay's list. Barbara 9:15, Jane 9:17, Kay 9:18, Viktor 9:20."
        title: "Kay's list"
        rows: [["9:15", Barbara], ["9:17", Jane], ["9:18", Kay], ["9:20", Viktor]]
      - { speaker: kay, text: "Barbara. Jane. Me. Viktor.", mood: curious, audio: /awarebyte/voices/is-it-just-me/25-kay.mp3, ms: 3330 }
      - pause: 500
      - { speaker: kay, text: "That's the address list. We're in alphabetical order!", mood: surprised, audio: /awarebyte/voices/is-it-just-me/26-kay.mp3, ms: 2930 }
      - { speaker: jane, text: "Then who's sixteen minutes past?", mood: keen, audio: /awarebyte/voices/is-it-just-me/27-jane.mp3, ms: 2230 }
      - show: none
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "That'll be me. I've been busy with the printer.", mood: tired, audio: /awarebyte/voices/is-it-just-me/28-clive.mp3, ms: 3020 }
      - { cut: kay }
      - { speaker: kay, text: "And nineteen minutes past? Between me and Viktor?", mood: curious, audio: /awarebyte/voices/is-it-just-me/29-kay.mp3, ms: 3310 }
      - { cut: barbara }
      - { speaker: barbara, text: "We don't employ anybody between Kay and Viktor.", audio: /awarebyte/voices/is-it-just-me/30-barbara.mp3, ms: 3100 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - pause: 800
      - { speaker: clive, text: "The printer's got an account.", mood: sceptical, audio: /awarebyte/voices/is-it-just-me/31-clive.mp3, ms: 1660 }
      - { cut: jane }
      - { speaker: jane, text: "Under P.", mood: disbelief, audio: /awarebyte/voices/is-it-just-me/32-jane.mp3, ms: 830 }
      - { react: clive, mood: tired }
      - { cut: clive, frame: near }
      - pause: 900
      - { speaker: clive, text: "Blinking heck.", mood: tired, perform: "[slow, quiet disbelief, as it dawns on him] Blinking heck.", audio: /awarebyte/voices/is-it-just-me/33-clive.mp3, ms: 1500 }
      - pause: 500
      - { cut: kay }
      - { speaker: kay, text: "Did it let them in?", mood: concerned, audio: /awarebyte/voices/is-it-just-me/34-kay.mp3, ms: 1050 }
      - { cut: clive }
      - { speaker: clive, text: "It doesn't let me in.", mood: tired, audio: /awarebyte/voices/is-it-just-me/35-clive.mp3, ms: 1690, perform: "[wearily] It doesn't let me in." }

  - id: how-everybody-was
    name: "How everybody was"
    room: kay-desk
    cast: { jane: beside-kay, barbara: behind-counter, clive: printer, alan: away }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, jane, barbara, clive] }
    dialogue:
      - { caption: "Twenty minutes later.", wait: false }
      - { speaker: jane, text: "I've been through the sign-in logs. I can't find one that worked.", mood: happy, audio: /awarebyte/voices/is-it-just-me/63-jane.mp3, ms: 3510 }
      - { speaker: kay, text: "And if one of us had an easy password?", mood: curious, audio: /awarebyte/voices/is-it-just-me/37-kay.mp3, ms: 2260 }
      - { cut: jane }
      - { speaker: jane, text: "One would've been enough. That's why there's a second lock.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/38-jane.mp3, ms: 3200 }
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "I've stopped the printer signing in from outside.", mood: tired, audio: /awarebyte/voices/is-it-just-me/39-clive.mp3, ms: 2750 }
      - { cut: jane }
      - { speaker: jane, text: "Did it ever need to?", mood: curious, audio: /awarebyte/voices/is-it-just-me/40-jane.mp3, ms: 1270 }
      - { cut: clive }
      - { speaker: clive, text: "It's never been outside.", mood: sceptical, audio: /awarebyte/voices/is-it-just-me/41-clive.mp3, ms: 1780 }
      - { cut: [jane, barbara] }
      - { speaker: jane, text: "And my alert looks at everybody together now.", mood: happy, audio: /awarebyte/voices/is-it-just-me/42-jane.mp3, ms: 2550 }
      - { speaker: barbara, text: "Is that documented?", audio: /awarebyte/voices/is-it-just-me/43-barbara.mp3, ms: 1330 }
      - pause: 500
      - { speaker: jane, text: "It will be.", mood: amused, audio: /awarebyte/voices/is-it-just-me/44-jane.mp3, ms: 830 }
      - { cut: [jane, kay] }
      - { speaker: jane, text: "I was watching the accounts. How did you see it?", mood: curious, audio: /awarebyte/voices/is-it-just-me/45-jane.mp3, ms: 2720 }
      - { speaker: kay, text: "I just asked everybody how they were.", mood: happy, audio: /awarebyte/voices/is-it-just-me/46-kay.mp3, ms: 2150, perform: "[simply] I just asked everybody how they were." }
      - { react: jane, mood: happy }
      - pause: 1000
      - { cut: barbara }
      - { speaker: barbara, text: "So I should have reported nothing.", audio: /awarebyte/voices/is-it-just-me/47-barbara.mp3, ms: 2200 }
      - { cut: jane }
      - { speaker: jane, text: "If it's odd, tell me. It might not be just you.", mood: happy, audio: /awarebyte/voices/is-it-just-me/48-jane.mp3, ms: 3330 }

  - id: first
    name: "First"
    room: kay-desk
    cast: { jane: beside-kay, viktor: parcels, alan: office-left }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, jane, viktor, alan] }
    dialogue:
      - { move: alan, to: behind-counter, wait: false }
      - { speaker: alan, text: "Morning, champions! What have I missed?", mood: pitch, audio: /awarebyte/voices/is-it-just-me/49-alan.mp3, ms: 2100 }
      - { speaker: kay, text: "Somebody tried to sign in as all of us.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/50-kay.mp3, ms: 2420 }
      - { cut: alan }
      - pause: 400
      - { speaker: alan, text: "Nobody tried to sign in as me.", audio: /awarebyte/voices/is-it-just-me/51-alan.mp3, ms: 2110, perform: "[hurt, trying to sound casual] Nobody tried to sign in as me." }
      - { react: kay, mood: concerned }
      - { cut: kay }
      - pause: 600
      - { speaker: kay, text: "Oh, Alan.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/52-kay.mp3, ms: 1530, perform: "[sympathetically] Oh, Alan." }
      - { cut: viktor }
      - { speaker: viktor, text: "Try turning your notifications on.", mood: deadpan, audio: /awarebyte/voices/is-it-just-me/53-viktor.mp3, ms: 2260 }
      - { cut: alan }
      - pause: 500
      - sound: mail
      - pause: 500
      - { speaker: alan, text: "Fourteen minutes past nine!", mood: happy, audio: /awarebyte/voices/is-it-just-me/54-alan.mp3, ms: 1960 }
      - pause: 200
      - { speaker: alan, text: "I was first!", mood: pitch, audio: /awarebyte/voices/is-it-just-me/55-alan.mp3, ms: 1210, perform: "[delighted] I was first!" }
      - { cut: viktor }
      - { speaker: viktor, text: "It was alphabetical.", mood: deadpan, audio: /awarebyte/voices/is-it-just-me/56-viktor.mp3, ms: 1620 }
      - { cut: alan, frame: near }
      - { speaker: alan, text: "First, Viktor.", mood: happy, audio: /awarebyte/voices/is-it-just-me/57-alan.mp3, ms: 1650, perform: "[very pleased with himself] First, Viktor." }

decisions:
  nothing-happened:
    ask: "Somebody tried to sign in as Barbara, and got the password wrong. What should she do?"
    answers:
      - text: "Nothing. They didn't get in, so it's over."
        feedback: "It's true that her password did its job. But Barbara can only see her own account. She can't tell whether it was one try, or one of many."
        then:
          - { speaker: barbara, text: "There. Nothing happened.", audio: /awarebyte/voices/is-it-just-me/58-barbara.mp3, ms: 1900 }
          - { speaker: kay, text: "That's what Viktor said.", mood: concerned, audio: /awarebyte/voices/is-it-just-me/59-kay.mp3, ms: 1140 }
      - text: "Tell Security, even though it failed."
        correct: true
        feedback: "Yes. One wrong password might be nothing. Security can check whether it's happening to other people too, and whether any of the tries worked. She doesn't have to be sure."
      - text: "Change her password, and get on with the morning."
        feedback: "It's sensible if the password is weak, or she's used it anywhere else. But a wrong guess doesn't mean somebody knows it, and nobody else would find out it was happening."
        then:
          - { speaker: barbara, text: "I've changed it.", audio: /awarebyte/voices/is-it-just-me/60-barbara.mp3, ms: 980 }
          - { speaker: kay, text: "Who have you told?", mood: curious, audio: /awarebyte/voices/is-it-just-me/61-kay.mp3, ms: 920 }
          - { speaker: barbara, text: "Nobody. It's a password.", mood: disapproving, audio: /awarebyte/voices/is-it-just-me/62-barbara.mp3, ms: 1930 }

summary:
  happened: "Somebody tried one wrong password on every account at Doe Corp. Each person thought it was just them."
  matters: "One failed sign-in looks like nothing. Across a whole company it can be an attack, and it only takes one easy password for it to work."
  do:
    - "Report a sign-in attempt that wasn't you, even if it failed."
    - "You don't have to be sure. Security can check whether it's happening to anybody else."
    - "Go to Security the way you normally would. Don't use a link in the message, because warnings can be faked too."
    - "Use a different, hard-to-guess password for every account, and turn on multi-factor authentication."
    - "If a sign-in code or prompt turns up that you didn't ask for, don't approve or share it. Somebody may already have your password, so report it straight away."

behind:
  intro: "Optional, and a bit more technical. The story is made up. The problem in the middle of it is one I've tested in my lab."
  terms:
    - { name: "Password spraying", about: "Somebody tries one or two likely passwords on many accounts, so no single account looks suspicious." }
    - { name: "Account lockout", about: "Too many wrong passwords and the account stops answering. It counts each account by itself, so one try on each never sets it off." }
    - { name: "Counting across accounts", about: "Jane's new alert. It asks how many different accounts are failing close together, and not how often one account has failed." }
    - { name: "Service accounts", about: "Accounts that belong to a thing, like a printer that emails its scans. They're easily forgotten, so give them long, unique passwords and only the access they need." }
    - { name: "No evidence of", about: "Jane says she can't find a sign-in that worked, not that nobody got in. A log only shows what it was set up to record, so an honest answer says what was checked." }
  links:
    - { url: /watching-sign-ins-password-spray/, about: "My first alert missed a spray across six accounts. This is how I changed what it counts." }
    - { url: /what-account-lockout-stops/, about: "The same spray with lockout switched on. No account locked, and the new alert went off at the fourth." }
  note: "The lab tests used one Raspberry Pi and six fictional accounts. Nobody in the lab gets a message about a failed sign-in, and many real systems don't send one either: the only witness was the log. The printer's account wasn't tested. A slower spray could still get past my alert, and an alert notices a spray without stopping it."
---

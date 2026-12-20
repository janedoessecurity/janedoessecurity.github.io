---
title: "One Size Fits All"
status: published        # draft: only at its own address, marked as a preview. published: in the catalogue
sitemap: true
number: 1
topic: "Passwords"
attacks: [password-spraying, password-reuse]   # links to this episode from the case files. The names are `was:` and the notes' `id:` in _data/cases.yml
differs:                 # said beside those links, when the episode is about a neighbouring problem and not the same one
  password-spraying: "It's about reusing a password, which is a different problem."
  posts: "It's about reusing a password, which this experiment didn't test."
duration: 4              # minutes. The site check says if this is out
description: "Kay's shopping account has been hacked. She isn't worried. It was a very good password."
objective: "Understand why using one password for several accounts is risky, and what to do about it."
remember: "Use a different password for every account."
image: /awarebyte/one-size-fits-all.webp
image_alt: "The Doe Corp office on a rainy morning. Kay is at her desk with Jane beside her, and Viktor waits across the desk for his parcel"
reviewed: 2026-12-19      # the date you last checked the advice. Needed before it can be published
cast: [kay, jane, viktor, alan, barbara]
set: small               # the small office, where the series lives. Its marks, places and cameras are under small: in _data/awarebyte.yml
light: rain              # a wet weekday morning, however late somebody watches it

scenes:
  - id: an-important-notice
    name: "An important notice"
    room: kay-desk
    cast: { jane: beside-kay, viktor: viktor-desk, clive: printer }
    objects: { printer: fault, parcel: awaiting-collection }
    camera: office
    dialogue:
      - caption: "Tuesday morning. Doe Corp."
      - camera: wide
      - pause: 700
      - { speaker: jane, text: "Try printing a badge now.", audio: /awarebyte/voices/one-size-fits-all/01-jane.mp3, ms: 1620 }
      - sound: printer
      - pause: 900
      - { speaker: kay, text: "It says there's a paper jam.", audio: /awarebyte/voices/one-size-fits-all/02-kay.mp3, ms: 1489 }
      - { speaker: jane, text: "There isn't any paper in it.", audio: /awarebyte/voices/one-size-fits-all/03-jane.mp3, ms: 1567 }
      - { speaker: kay, text: "I think that's what it's upset about.", audio: /awarebyte/voices/one-size-fits-all/04-kay.mp3, ms: 1907 }
      - { camera: medium, of: [kay, jane] }
      - show: email
        from: "Purple Parade"
        subject: "An important notice about your account"
        body:
          - "Dear customer,"
          - "Somebody outside our company has seen some of our customers' email addresses and passwords. Yours may be among them."
          - "Please visit our website the way you normally would, and change your password."
      - pause: 3200
      - { speaker: kay, text: "Ooh. Apparently my online shopping account's been hacked.", audio: /awarebyte/voices/one-size-fits-all/05-kay.mp3, ms: 3109 }
      - { speaker: jane, text: "Which shop?", audio: /awarebyte/voices/one-size-fits-all/06-jane.mp3, ms: 967 }
      - { speaker: kay, text: "Purple Parade. They only sell things that are purple.", audio: /awarebyte/voices/one-size-fits-all/07-kay.mp3, ms: 2873 }
      - pause: 900
      - { speaker: jane, text: "That does narrow it down.", audio: /awarebyte/voices/one-size-fits-all/08-jane.mp3, ms: 1437 }
      - show: none
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "I'm not worried. What are they going to do, order me a lamp?", audio: /awarebyte/voices/one-size-fits-all/09-kay.mp3, ms: 3004 }

  - id: a-very-good-password
    name: "A very good password"
    room: kay-desk
    cast: { jane: beside-kay, viktor: office-left }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { move: viktor, to: counter, wait: false }
      - { speaker: jane, text: "Have you used that password anywhere else?", audio: /awarebyte/voices/one-size-fits-all/10-jane.mp3, ms: 2116 }
      - { speaker: kay, text: "It's a very good password.", audio: /awarebyte/voices/one-size-fits-all/11-kay.mp3, ms: 1567 }
      - { speaker: jane, text: "That wasn't quite the question.", audio: /awarebyte/voices/one-size-fits-all/12-jane.mp3, ms: 1933 }
      - { speaker: kay, text: "Well, it took me ages to come up with it.", audio: /awarebyte/voices/one-size-fits-all/13-kay.mp3, ms: 2168 }
      - pause: 1400
      - { speaker: jane, text: "How many places?", audio: /awarebyte/voices/one-size-fits-all/14-jane.mp3, ms: 1332 }
      - { speaker: kay, text: "Would you like them alphabetically?", audio: /awarebyte/voices/one-size-fits-all/15-kay.mp3, ms: 1672 }
      - { camera: close, of: jane }
      - pause: 1400
      - { camera: medium, of: [kay, jane, viktor] }
      - { turn: viktor, face: sw }
      - pause: 900
      - { speaker: viktor, text: "That's quite an extensive deployment strategy.", audio: /awarebyte/voices/one-size-fits-all/16-viktor.mp3, ms: 3370 }
      - { speaker: kay, text: "Thank you, Viktor.", audio: /awarebyte/voices/one-size-fits-all/17-kay.mp3, ms: 1019 }
      - { speaker: viktor, text: "I only came for my parcel.", audio: /awarebyte/voices/one-size-fits-all/18-viktor.mp3, ms: 1855 }
      - { turn: viktor, face: ne }
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "So there's the bank. My email. The garden centre. The other garden centre...", audio: /awarebyte/voices/one-size-fits-all/19-kay.mp3, ms: 4441 }
      - { speaker: jane, text: "What's at the end of the list, Kay?", audio: /awarebyte/voices/one-size-fits-all/20-jane.mp3, ms: 1933 }
      - pause: 1300
      - { speaker: kay, text: "Work.", audio: /awarebyte/voices/one-size-fits-all/21-kay.mp3, ms: 549 }
      - pause: 700
      - { speaker: kay, text: "It's under W.", audio: /awarebyte/voices/one-size-fits-all/22-kay.mp3, ms: 1097 }

  - id: one-key
    name: "One key"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter }
    objects: { parcel: awaiting-collection }
    camera: { size: medium, of: [kay, jane, viktor] }
    dialogue:
      - { speaker: jane, text: "Say you had one key, and it opened your house.", audio: /awarebyte/voices/one-size-fits-all/23-jane.mp3, ms: 2508 }
      - show: keys
        alt: "A purple key, and one front door it opens."
        doors:
          - { name: Home, icon: house, key: 1 }
      - { speaker: kay, text: "I do have one of those.", audio: /awarebyte/voices/one-size-fits-all/24-kay.mp3, ms: 1384 }
      - { speaker: jane, text: "And your car. And this office. And every other door you use.", audio: /awarebyte/voices/one-size-fits-all/25-jane.mp3, ms: 3840 }
      - show: keys
        alt: "The same purple key now fits four doors: home, the car, the office and the bank."
        doors:
          - { name: Home, icon: house, key: 1 }
          - { name: Car, icon: car, key: 1 }
          - { name: Office, icon: office, key: 1 }
          - { name: Bank, icon: bank, key: 1 }
      - { speaker: kay, text: "That would be so convenient.", audio: /awarebyte/voices/one-size-fits-all/26-kay.mp3, ms: 1489 }
      - { speaker: jane, text: "Now somebody copies it. At the garden centre.", audio: /awarebyte/voices/one-size-fits-all/27-jane.mp3, ms: 2743 }
      - show: keys
        alt: "Somebody has a copy of the key. All four doors are standing open."
        copied: true
        doors:
          - { name: Home, icon: house, key: 1, open: true }
          - { name: Car, icon: car, key: 1, open: true }
          - { name: Office, icon: office, key: 1, open: true }
          - { name: Bank, icon: bank, key: 1, open: true }
      - pause: 2200
      - { speaker: kay, text: "Oh.", audio: /awarebyte/voices/one-size-fits-all/28-kay.mp3, ms: 496 }
      - { speaker: jane, text: "It's still a very good key.", audio: /awarebyte/voices/one-size-fits-all/29-jane.mp3, ms: 1567 }
      - { speaker: kay, text: "It's just a very good key for everyone.", audio: /awarebyte/voices/one-size-fits-all/30-kay.mp3, ms: 2116 }
      - { speaker: jane, text: "When a password gets out, people try it in other places. Email. Banks. Work.", audio: /awarebyte/voices/one-size-fits-all/31-jane.mp3, ms: 5198 }
      - show: none
      - { speaker: kay, text: "So they wouldn't be ordering me a lamp.", audio: /awarebyte/voices/one-size-fits-all/32-kay.mp3, ms: 1907 }
      - { turn: viktor, face: sw }
      - { speaker: viktor, text: "Not straight away.", audio: /awarebyte/voices/one-size-fits-all/33-viktor.mp3, ms: 1515 }

  - id: consistency
    name: "Consistency"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: office-middle }
    objects: { parcel: awaiting-collection }
    camera: wide
    dialogue:
      - { move: alan, to: behind-counter }
      - { camera: medium, of: [kay, jane, viktor, alan] }
      - { speaker: alan, text: "Morning, dream team. What are we solving?", audio: /awarebyte/voices/one-size-fits-all/34-alan.mp3, ms: 2116 }
      - { speaker: kay, text: "I've got the same password for everything.", audio: /awarebyte/voices/one-size-fits-all/35-kay.mp3, ms: 2168 }
      - { speaker: alan, text: "I thought we were encouraging people to be more consistent?", audio: /awarebyte/voices/one-size-fits-all/36-alan.mp3, ms: 2769 }
      - { speaker: jane, text: "With some things, Alan.", audio: /awarebyte/voices/one-size-fits-all/37-jane.mp3, ms: 1384 }
      - { speaker: alan, text: "Couldn't we get AI to remember them all?", audio: /awarebyte/voices/one-size-fits-all/38-alan.mp3, ms: 2090 }
      - { speaker: viktor, text: "You want a password manager. We already have one.", audio: /awarebyte/voices/one-size-fits-all/39-viktor.mp3, ms: 3239 }
      - { speaker: alan, text: "Does it have AI?", audio: /awarebyte/voices/one-size-fits-all/40-alan.mp3, ms: 1202 }
      - { camera: close, of: viktor }
      - pause: 1200
      - { speaker: viktor, text: "It has passwords.", audio: /awarebyte/voices/one-size-fits-all/41-viktor.mp3, ms: 1489 }
      - pause: 1000
      - { speaker: alan, text: "Well, mine's completely different from Kay's.", audio: /awarebyte/voices/one-size-fits-all/42-alan.mp3, ms: 2090 }
      - { speaker: jane, text: "Your what is?", audio: /awarebyte/voices/one-size-fits-all/43-jane.mp3, ms: 1280 }
      - { speaker: alan, text: "My password.", audio: /awarebyte/voices/one-size-fits-all/44-alan.mp3, ms: 1071 }
      - pause: 700
      - { speaker: alan, text: "The one I use for everything.", audio: /awarebyte/voices/one-size-fits-all/45-alan.mp3, ms: 1437 }
      - { turn: viktor, face: sw }
      - pause: 1800
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "Alphabetically, Alan?", audio: /awarebyte/voices/one-size-fits-all/46-kay.mp3, ms: 1437 }

  - id: what-kay-does-next
    name: "What should Kay do?"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { speaker: kay, text: "Right. What do I do first?", audio: /awarebyte/voices/one-size-fits-all/47-kay.mp3, ms: 1698 }
      - decision: next-step

  - id: properly
    name: "Doing it properly"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { speaker: kay, text: "Jane, I'd like to report something to Security.", audio: /awarebyte/voices/one-size-fits-all/48-kay.mp3, ms: 2586 }
      - { speaker: jane, text: "I'm sitting next to you.", audio: /awarebyte/voices/one-size-fits-all/49-jane.mp3, ms: 1489 }
      - { speaker: kay, text: "I'd like to do it properly.", audio: /awarebyte/voices/one-size-fits-all/50-kay.mp3, ms: 1515 }
      - pause: 900
      - { speaker: jane, text: "Security. How can I help?", audio: /awarebyte/voices/one-size-fits-all/51-jane.mp3, ms: 1672 }
      - { speaker: kay, text: "My work password might have got out. I'd used it for shopping as well.", audio: /awarebyte/voices/one-size-fits-all/52-kay.mp3, ms: 3109 }
      - { speaker: jane, text: "Thank you for telling us. We'll change that one first, and I'll check your account.", audio: /awarebyte/voices/one-size-fits-all/53-jane.mp3, ms: 4180 }
      - { camera: closer, of: [kay, jane] }
      - pause: 500
      - { speaker: kay, text: "Am I in trouble?", audio: /awarebyte/voices/one-size-fits-all/54-kay.mp3, ms: 1019 }
      - pause: 900
      - { speaker: jane, text: "No. You told me straight away. That's the bit that really helps.", audio: /awarebyte/voices/one-size-fits-all/55-jane.mp3, ms: 3579 }
      - pause: 1600
      - { camera: medium, of: [kay, jane, viktor, alan] }
      - { speaker: viktor, text: "I'll show Alan the password manager.", audio: /awarebyte/voices/one-size-fits-all/56-viktor.mp3, ms: 2769 }
      - { speaker: alan, text: "And then it goes faster?", audio: /awarebyte/voices/one-size-fits-all/57-alan.mp3, ms: 1384 }
      - { speaker: viktor, text: "Then it goes quiet.", audio: /awarebyte/voices/one-size-fits-all/58-viktor.mp3, ms: 1515 }
      - { object: parcel, state: collected }
      - { move: viktor, to: office-left, wait: false }
      - { move: alan, to: office-middle }

  - id: separate-keys
    name: "Separate keys"
    room: kay-desk
    cast: { jane: beside-kay, viktor: viktor-desk, barbara: office-left, alan: kettle }
    camera: { size: medium, of: [kay, jane] }
    dialogue:
      - caption: "Eleven accounts and two cups of tea later."
      - show: keys
        alt: "Work, email, the bank and the shop now each have a key of their own, all in different colours. Every door is shut."
        doors:
          - { name: Work, icon: office, key: 1 }
          - { name: Email, icon: email, key: 2 }
          - { name: Bank, icon: bank, key: 3 }
          - { name: Shop, icon: shop, key: 4 }
      - { speaker: kay, text: "And if one of them gets out now?", audio: /awarebyte/voices/one-size-fits-all/59-kay.mp3, ms: 1672 }
      - { speaker: jane, text: "Then it opens one door. And you change one lock.", audio: /awarebyte/voices/one-size-fits-all/60-jane.mp3, ms: 3004 }
      - { speaker: kay, text: "What about the code it sends to my phone?", audio: /awarebyte/voices/one-size-fits-all/61-kay.mp3, ms: 2090 }
      - show: phone
        alt: "Kay's phone. Purple Parade has sent a sign-in code, and says never to share it."
        app: "Purple Parade"
        title: "Your sign-in code"
        body: ["482 107", "Never share this code with anyone, including us."]
      - { speaker: jane, text: "Turn that on wherever they offer it. It's a second lock.", audio: /awarebyte/voices/one-size-fits-all/62-jane.mp3, ms: 3109 }
      - show: none
      - { move: barbara, to: behind-counter }
      - { speaker: barbara, text: "I did mine in January. There's a spreadsheet.", audio: /awarebyte/voices/one-size-fits-all/63-barbara.mp3, ms: 2403 }
      - pause: 1100
      - { speaker: jane, text: "Of the passwords?", audio: /awarebyte/voices/one-size-fits-all/64-jane.mp3, ms: 1332 }
      - { speaker: barbara, text: "Of the accounts, Jane. I work in finance.", audio: /awarebyte/voices/one-size-fits-all/65-barbara.mp3, ms: 2273 }

  - id: good-news
    name: "Good news"
    room: kay-desk
    cast: { jane: beside-kay, clive: printer-queue }
    objects: { printer: fault }
    camera: office
    dialogue:
      - caption: "Thursday. The printer is still upset."
      - { camera: printer }
      - sound: printer
      - pause: 1200
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "Good news. I've got a different password for everything.", audio: /awarebyte/voices/one-size-fits-all/66-kay.mp3, ms: 2743 }
      - { speaker: jane, text: "Excellent.", audio: /awarebyte/voices/one-size-fits-all/67-jane.mp3, ms: 967 }
      - { speaker: kay, text: "And I've started using a password manager.", audio: /awarebyte/voices/one-size-fits-all/68-kay.mp3, ms: 2116 }
      - { action: "Jane smiles.", by: jane }
      - { speaker: kay, text: "Do you want to know what I've called it?", audio: /awarebyte/voices/one-size-fits-all/69-kay.mp3, ms: 1750 }
      - { camera: close, of: jane }
      - pause: 1800

decisions:
  next-step:
    ask: "Kay's shopping password may be in the wrong hands, and she uses it at work too. What should she do?"
    answers:
      - text: "Change the shopping password. That's the one that got out."
        feedback: "That's a good start, and the shop is safe again. But the old password still opens everything else she used it for, including work."
        then:
          - show: keys
            alt: "The shop has a new key and its door is shut. Work, email and the bank still use the old key, and their doors are open."
            copied: true
            doors:
              - { name: Shop, icon: shop, key: 4 }
              - { name: Work, icon: office, key: 1, open: true }
              - { name: Email, icon: email, key: 1, open: true }
              - { name: Bank, icon: bank, key: 1, open: true }
          - { speaker: kay, text: "There. New password for the shop.", audio: /awarebyte/voices/one-size-fits-all/70-kay.mp3, ms: 1985 }
          - { speaker: jane, text: "And all the other doors?", audio: /awarebyte/voices/one-size-fits-all/71-jane.mp3, ms: 1332 }
      - text: "Change it everywhere she used it, with a different password for each, and tell Security about the work account."
        correct: true
        feedback: "Yes. With a different password for each account, one leak stays one leak. Telling Security early means they can protect her work account straight away."
      - text: "Keep the password, but add this year to the end."
        feedback: "It feels like a new password, but a year on the end is one of the first things people try. And it would still be one password for everything."
        then:
          - { speaker: kay, text: "I've put the year on the end.", audio: /awarebyte/voices/one-size-fits-all/72-kay.mp3, ms: 1489 }
          - { speaker: viktor, text: "Everybody puts the year on the end.", audio: /awarebyte/voices/one-size-fits-all/73-viktor.mp3, ms: 2220 }
          - pause: 800
          - { speaker: kay, text: "At the beginning?", audio: /awarebyte/voices/one-size-fits-all/74-kay.mp3, ms: 1019 }

summary:
  happened: "Kay discovered that a password she had reused across several services may have been exposed."
  matters: "If somebody obtains a reused password from one service, other accounts protected by the same password may also be at risk."
  do:
    - "Use a unique password for every account."
    - "Let an approved password manager remember them."
    - "Turn on multi-factor authentication, such as a code or prompt on your phone, where you can."
    - "If a work password may be exposed, tell Security promptly."

behind:
  intro: "Optional, and a bit more technical. The story above is made up. The two experiments below are real, and they look at neighbouring problems."
  terms:
    - { name: "Password reuse", about: "One password protects several accounts, so a leak in one place puts the others at risk. This is Kay's problem, and it's fixed by having different passwords." }
    - { name: "Credential stuffing", about: "Somebody takes the email addresses and passwords leaked from one service and tries them on others. It only works because of password reuse." }
    - { name: "Password guessing", about: "Somebody tries many passwords against one account. Account lockout is built to stop this." }
    - { name: "Password spraying", about: "Somebody tries one or two likely passwords against many accounts, so no single account looks suspicious." }
  links:
    - { url: /watching-sign-ins-password-spray/, about: "How I learned to spot spraying on the lab's login page." }
    - { url: /what-account-lockout-stops/, about: "What lockout does against guessing, and why spraying gets past it." }
    - { url: "/case-files/#password-reuse", title: "Password reuse", about: "Kay's problem, as a background note. The advice is real, but I haven't tested it in the lab." }
  note: "Neither experiment tested a leaked or reused password, so they aren't evidence for this episode. Doe Corp, its staff and Purple Parade are fictional."
---

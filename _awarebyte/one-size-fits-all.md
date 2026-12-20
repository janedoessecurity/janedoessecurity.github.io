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
      - { speaker: jane, text: "Try printing a badge now." }
      - sound: printer
      - pause: 900
      - { speaker: kay, text: "It says there's a paper jam." }
      - { speaker: jane, text: "There isn't any paper in it." }
      - { speaker: kay, text: "I think that's what it's upset about." }
      - { camera: medium, of: [kay, jane] }
      - show: email
        from: "Purple Parade"
        subject: "An important notice about your account"
        body:
          - "Dear customer,"
          - "Somebody outside our company has seen some of our customers' email addresses and passwords. Yours may be among them."
          - "Please visit our website the way you normally would, and change your password."
      - pause: 3200
      - { speaker: kay, text: "Ooh. Apparently my online shopping account's been hacked." }
      - { speaker: jane, text: "Which shop?" }
      - { speaker: kay, text: "Purple Parade. They only sell things that are purple." }
      - pause: 900
      - { speaker: jane, text: "That does narrow it down." }
      - show: none
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "I'm not worried. What are they going to do, order me a lamp?" }

  - id: a-very-good-password
    name: "A very good password"
    room: kay-desk
    cast: { jane: beside-kay, viktor: office-left }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { move: viktor, to: counter, wait: false }
      - { speaker: jane, text: "Have you used that password anywhere else?" }
      - { speaker: kay, text: "It's a very good password." }
      - { speaker: jane, text: "That wasn't quite the question." }
      - { speaker: kay, text: "Well, it took me ages to come up with it." }
      - pause: 1400
      - { speaker: jane, text: "How many places?" }
      - { speaker: kay, text: "Would you like them alphabetically?" }
      - { camera: close, of: jane }
      - pause: 1400
      - { camera: medium, of: [kay, jane, viktor] }
      - { turn: viktor, face: sw }
      - pause: 900
      - { speaker: viktor, text: "That's quite an extensive deployment strategy." }
      - { speaker: kay, text: "Thank you, Viktor." }
      - { speaker: viktor, text: "I only came for my parcel." }
      - { turn: viktor, face: ne }
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "So there's the bank. My email. The garden centre. The other garden centre..." }
      - { speaker: jane, text: "What's at the end of the list, Kay?" }
      - pause: 1300
      - { speaker: kay, text: "Work." }
      - pause: 700
      - { speaker: kay, text: "It's under W." }

  - id: one-key
    name: "One key"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter }
    objects: { parcel: awaiting-collection }
    camera: { size: medium, of: [kay, jane, viktor] }
    dialogue:
      - { speaker: jane, text: "Say you had one key, and it opened your house." }
      - show: keys
        alt: "A purple key, and one front door it opens."
        doors:
          - { name: Home, icon: house, key: 1 }
      - { speaker: kay, text: "I do have one of those." }
      - { speaker: jane, text: "And your car. And this office. And every other door you use." }
      - show: keys
        alt: "The same purple key now fits four doors: home, the car, the office and the bank."
        doors:
          - { name: Home, icon: house, key: 1 }
          - { name: Car, icon: car, key: 1 }
          - { name: Office, icon: office, key: 1 }
          - { name: Bank, icon: bank, key: 1 }
      - { speaker: kay, text: "That would be so convenient." }
      - { speaker: jane, text: "Now somebody copies it. At the garden centre." }
      - show: keys
        alt: "Somebody has a copy of the key. All four doors are standing open."
        copied: true
        doors:
          - { name: Home, icon: house, key: 1, open: true }
          - { name: Car, icon: car, key: 1, open: true }
          - { name: Office, icon: office, key: 1, open: true }
          - { name: Bank, icon: bank, key: 1, open: true }
      - pause: 2200
      - { speaker: kay, text: "Oh." }
      - { speaker: jane, text: "It's still a very good key." }
      - { speaker: kay, text: "It's just a very good key for everyone." }
      - { speaker: jane, text: "When a password gets out, people try it in other places. Email. Banks. Work." }
      - show: none
      - { speaker: kay, text: "So they wouldn't be ordering me a lamp." }
      - { turn: viktor, face: sw }
      - { speaker: viktor, text: "Not straight away." }

  - id: consistency
    name: "Consistency"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: office-middle }
    objects: { parcel: awaiting-collection }
    camera: wide
    dialogue:
      - { move: alan, to: behind-counter }
      - { camera: medium, of: [kay, jane, viktor, alan] }
      - { speaker: alan, text: "Morning, dream team. What are we solving?" }
      - { speaker: kay, text: "I've got the same password for everything." }
      - { speaker: alan, text: "I thought we were encouraging people to be more consistent?" }
      - { speaker: jane, text: "With some things, Alan." }
      - { speaker: alan, text: "Couldn't we get AI to remember them all?" }
      - { speaker: viktor, text: "You want a password manager. We already have one." }
      - { speaker: alan, text: "Does it have AI?" }
      - { camera: close, of: viktor }
      - pause: 1200
      - { speaker: viktor, text: "It has passwords." }
      - pause: 1000
      - { speaker: alan, text: "Well, mine's completely different from Kay's." }
      - { speaker: jane, text: "Your what is?" }
      - { speaker: alan, text: "My password." }
      - pause: 700
      - { speaker: alan, text: "The one I use for everything." }
      - { turn: viktor, face: sw }
      - pause: 1800
      - { camera: close, of: [kay, jane] }
      - { speaker: kay, text: "Alphabetically, Alan?" }

  - id: what-kay-does-next
    name: "What should Kay do?"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { speaker: kay, text: "Right. What do I do first?" }
      - decision: next-step

  - id: properly
    name: "Doing it properly"
    room: kay-desk
    cast: { jane: beside-kay, viktor: counter, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { speaker: kay, text: "Jane, I'd like to report something to Security." }
      - { speaker: jane, text: "I'm sitting next to you." }
      - { speaker: kay, text: "I'd like to do it properly." }
      - pause: 900
      - { speaker: jane, text: "Security. How can I help?" }
      - { speaker: kay, text: "My work password might have got out. I'd used it for shopping as well." }
      - { speaker: jane, text: "Thank you for telling us. We'll change that one first, and I'll check your account." }
      - { camera: closer, of: [kay, jane] }
      - pause: 500
      - { speaker: kay, text: "Am I in trouble?" }
      - pause: 900
      - { speaker: jane, text: "No. You told me straight away. That's the bit that really helps." }
      - pause: 1600
      - { camera: medium, of: [kay, jane, viktor, alan] }
      - { speaker: viktor, text: "I'll show Alan the password manager." }
      - { speaker: alan, text: "And then it goes faster?" }
      - { speaker: viktor, text: "Then it goes quiet." }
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
      - { speaker: kay, text: "And if one of them gets out now?" }
      - { speaker: jane, text: "Then it opens one door. And you change one lock." }
      - { speaker: kay, text: "What about the code it sends to my phone?" }
      - show: phone
        alt: "Kay's phone. Purple Parade has sent a sign-in code, and says never to share it."
        app: "Purple Parade"
        title: "Your sign-in code"
        body: ["482 107", "Never share this code with anyone, including us."]
      - { speaker: jane, text: "Turn that on wherever they offer it. It's a second lock." }
      - show: none
      - { move: barbara, to: behind-counter }
      - { speaker: barbara, text: "I did mine in January. There's a spreadsheet." }
      - pause: 1100
      - { speaker: jane, text: "Of the passwords?" }
      - { speaker: barbara, text: "Of the accounts, Jane. I work in finance." }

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
      - { speaker: kay, text: "Good news. I've got a different password for everything." }
      - { speaker: jane, text: "Excellent." }
      - { speaker: kay, text: "And I've started using a password manager." }
      - { action: "Jane smiles.", by: jane }
      - { speaker: kay, text: "Do you want to know what I've called it?" }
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
          - { speaker: kay, text: "There. New password for the shop." }
          - { speaker: jane, text: "And all the other doors?" }
      - text: "Change it everywhere she used it, with a different password for each, and tell Security about the work account."
        correct: true
        feedback: "Yes. With a different password for each account, one leak stays one leak. Telling Security early means they can protect her work account straight away."
      - text: "Keep the password, but add this year to the end."
        feedback: "It feels like a new password, but a year on the end is one of the first things people try. And it would still be one password for everything."
        then:
          - { speaker: kay, text: "I've put the year on the end." }
          - { speaker: viktor, text: "Everybody puts the year on the end." }
          - pause: 800
          - { speaker: kay, text: "At the beginning?" }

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

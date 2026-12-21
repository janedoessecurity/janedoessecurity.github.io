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
duration: 3              # minutes. The site check says if this is out
description: "Kay's shopping account has been hacked. She isn't worried. It was a very good password."
objective: "Understand why using one password for several accounts is risky, and what to do about it."
remember: "Use a different password for every account."
image: /awarebyte/one-size-fits-all.webp
image_alt: "The Doe Corp office on a rainy morning. Kay is at her desk with Jane beside her, and Viktor waits at the end of it for his parcel"
reviewed: 2026-12-21      # the date you last checked the advice. Needed before it can be published
cast: [kay, jane, viktor, alan, barbara, clive]
set: small               # the small office, where the series lives. Its marks, places and cameras are under small: in _data/awarebyte.yml
light: rain              # a wet weekday morning, however late somebody watches it
rain_sound: true         # very quiet, underneath everything

scenes:
  # before the credits: the joke, and then the reason we're here
  - id: paper-jam
    name: "Paper jam"
    cold: true
    room: kay-desk
    cast: { jane: beside-kay, viktor: viktor-desk, clive: printer }
    objects: { printer: fault, parcel: awaiting-collection }
    camera: wide
    dialogue:
      - { caption: "Tuesday morning. Doe Corp.", wait: false }
      - sound: printer
      - pause: 350
      - { speaker: jane, text: "Try printing a badge now.", audio: /awarebyte/voices/one-size-fits-all/01-jane.mp3, ms: 1647 }
      - { cut: kay }
      - { speaker: kay, text: "It says there's a paper jam.", mood: curious, audio: /awarebyte/voices/one-size-fits-all/02-kay.mp3, ms: 1686 }
      - { cut: jane }
      - { speaker: jane, text: "There isn't any paper in it.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/03-jane.mp3, ms: 1881 }
      - { cut: [jane, kay] }
      - { speaker: kay, text: "I think that's what it's upset about.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/04-kay.mp3, ms: 1782 }
      - { react: jane, mood: disbelief }
      - pause: 600
      - sound: mail
      - { react: kay, mood: surprised }
      - { cut: kay }
      - { speaker: kay, text: "Ooh. Apparently my online shopping account's been hacked.", mood: surprised, audio: /awarebyte/voices/one-size-fits-all/05-kay.mp3, ms: 3511 }

  - id: an-important-notice
    name: "An important notice"
    room: kay-desk
    cast: { jane: beside-kay, viktor: viktor-desk, clive: printer, barbara: behind-counter }
    objects: { printer: fault, parcel: awaiting-collection }
    camera: { size: medium, of: [kay, jane] }
    dialogue:
      - show: email
        from: "Purple Parade"
        subject: "An important notice about your account"
        body:
          - "Dear customer,"
          - "Somebody outside our company has seen some of our customers' email addresses and passwords. Yours may be among them."
          - "Please visit our website the way you normally would, and change your password."
      - { move: barbara, to: barbara-desk, wait: false }
      - pause: 500
      - { speaker: jane, text: "Which shop?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/06-jane.mp3, ms: 911 }
      - { speaker: kay, text: "Purple Parade. They only sell things that are purple.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/07-kay.mp3, ms: 3174 }
      - { speaker: jane, text: "That does narrow it down.", mood: amused, audio: /awarebyte/voices/one-size-fits-all/08-jane.mp3, ms: 1763 }
      - show: none
      - { cut: kay, over: jane }
      - { speaker: kay, text: "I'm not worried. What are they going to do, order me a lamp?", mood: amused, audio: /awarebyte/voices/one-size-fits-all/09-kay.mp3, ms: 3214 }

  - id: a-very-good-password
    name: "A very good password"
    room: kay-desk
    cast: { jane: beside-kay, viktor: office-left }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { move: viktor, to: parcels, wait: false }
      - { speaker: jane, text: "Have you used that password anywhere else?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/10-jane.mp3, ms: 2508 }
      - { cut: kay }
      - { speaker: kay, text: "It's a very good password.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/11-kay.mp3, ms: 1753 }
      - { cut: jane, over: kay }
      - { speaker: jane, text: "That wasn't quite the question.", mood: amused, audio: /awarebyte/voices/one-size-fits-all/12-jane.mp3, ms: 2351 }
      - { speaker: jane, text: "How many places?", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/14-jane.mp3, ms: 1411 }
      - { cut: kay }
      - { speaker: kay, text: "Would you like them alphabetically?", mood: mischief, audio: /awarebyte/voices/one-size-fits-all/15-kay.mp3, ms: 1802 }
      - { react: jane, mood: disbelief }
      - { cut: jane, frame: near }
      - pause: 800
      - { turn: viktor, face: se }
      - { react: viktor, mood: deadpan }
      - { cut: viktor }
      - pause: 350
      - { speaker: viktor, text: "That's quite an extensive deployment strategy.", mood: deadpan, audio: /awarebyte/voices/one-size-fits-all/16-viktor.mp3, ms: 3004 }
      - { camera: medium, of: [kay, jane, viktor] }
      - { speaker: kay, text: "Thank you, Viktor.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/17-kay.mp3, ms: 1149 }
      - { speaker: viktor, text: "I only came for my parcel.", mood: deadpan, audio: /awarebyte/voices/one-size-fits-all/18-viktor.mp3, ms: 1881 }
      - { turn: viktor, face: sw }
      - { cut: [jane, kay] }
      - { speaker: kay, text: "So there's the bank. My email. The garden centre. The other garden centre...", mood: curious, audio: /awarebyte/voices/one-size-fits-all/19-kay.mp3, ms: 6034 }
      - { speaker: jane, text: "What's at the end of the list, Kay?", audio: /awarebyte/voices/one-size-fits-all/20-jane.mp3, ms: 1841 }
      - { react: kay, mood: sheepish }
      - { cut: kay, frame: near }
      - pause: 700
      - { speaker: kay, text: "Work.", mood: sheepish, audio: /awarebyte/voices/one-size-fits-all/21-kay.mp3, ms: 758 }
      - pause: 250
      - { speaker: kay, text: "It's under W.", mood: sheepish, audio: /awarebyte/voices/one-size-fits-all/22-kay.mp3, ms: 1046 }

  - id: one-key
    name: "One key"
    room: kay-desk
    cast: { jane: beside-kay, viktor: parcels }
    objects: { parcel: awaiting-collection }
    camera: { size: medium, of: [kay, jane, viktor] }
    dialogue:
      - { speaker: jane, text: "Say you had one key, and it opened your house.", mood: keen, audio: /awarebyte/voices/one-size-fits-all/23-jane.mp3, ms: 3161 }
      - show: keys
        alt: "A purple key, and one front door it opens."
        doors:
          - { name: Home, icon: house, key: 1 }
      - { speaker: jane, text: "And your car. And this office. And every other door you use.", audio: /awarebyte/voices/one-size-fits-all/25-jane.mp3, ms: 4395 }
      - show: keys
        alt: "The same purple key now fits four doors: home, the car, the office and the bank."
        doors:
          - { name: Home, icon: house, key: 1 }
          - { name: Car, icon: car, key: 1 }
          - { name: Office, icon: office, key: 1 }
          - { name: Bank, icon: bank, key: 1 }
      - { speaker: kay, text: "That would be so convenient.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/26-kay.mp3, ms: 1832 }
      - { speaker: jane, text: "Now somebody copies it. At the garden centre.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/27-jane.mp3, ms: 3270 }
      - show: keys
        alt: "Somebody has a copy of the key. All four doors are standing open."
        copied: true
        doors:
          - { name: Home, icon: house, key: 1, open: true }
          - { name: Car, icon: car, key: 1, open: true }
          - { name: Office, icon: office, key: 1, open: true }
          - { name: Bank, icon: bank, key: 1, open: true }
      - pause: 400
      - { speaker: kay, text: "Oh.", mood: surprised, audio: /awarebyte/voices/one-size-fits-all/28-kay.mp3, ms: 836 }
      - { speaker: jane, text: "It's still a very good key.", mood: amused, audio: /awarebyte/voices/one-size-fits-all/29-jane.mp3, ms: 1779 }
      - { speaker: kay, text: "It's just a very good key for everyone.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/30-kay.mp3, ms: 2169 }
      - { speaker: jane, text: "When a password gets out, people try it in other places. Email. Banks. Work.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/31-jane.mp3, ms: 6531 }
      - show: none
      - { cut: kay, over: jane }
      - { speaker: kay, text: "So they wouldn't be ordering me a lamp.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/32-kay.mp3, ms: 2038 }
      - { cut: viktor }
      - { speaker: viktor, text: "Not straight away.", mood: deadpan, audio: /awarebyte/voices/one-size-fits-all/33-viktor.mp3, ms: 1306 }

  - id: consistency
    name: "Does it have AI?"
    room: kay-desk
    cast: { jane: beside-kay, viktor: parcels, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: medium, of: [kay, jane, viktor, alan] }
    dialogue:
      - { speaker: alan, text: "Morning, dream team. What are we solving?", mood: pitch, audio: /awarebyte/voices/one-size-fits-all/34-alan.mp3, ms: 2497 }
      - { speaker: kay, text: "I've got the same password for everything.", mood: sheepish, audio: /awarebyte/voices/one-size-fits-all/35-kay.mp3, ms: 2538 }
      - { cut: alan, over: viktor }
      - { speaker: alan, text: "Couldn't we get AI to remember them all?", mood: pitch, audio: /awarebyte/voices/one-size-fits-all/38-alan.mp3, ms: 2273 }
      - { cut: viktor }
      - { speaker: viktor, text: "You want a password manager. We already have one.", audio: /awarebyte/voices/one-size-fits-all/39-viktor.mp3, ms: 3082 }
      - { cut: [alan, viktor] }
      - { speaker: alan, text: "Does it have AI?", mood: happy, audio: /awarebyte/voices/one-size-fits-all/40-alan.mp3, ms: 1117 }
      - { react: viktor, mood: deadpan }
      - pause: 800
      - { speaker: viktor, text: "It has passwords.", mood: deadpan, audio: /awarebyte/voices/one-size-fits-all/41-viktor.mp3, ms: 1567 }
      - pause: 250
      - { speaker: alan, text: "Well, mine's completely different from Kay's.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/42-alan.mp3, ms: 2691 }
      - { cut: jane }
      - { speaker: jane, text: "Your what is?", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/43-jane.mp3, ms: 1646 }
      - { cut: alan }
      - { speaker: alan, text: "My password.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/44-alan.mp3, ms: 1017 }
      - pause: 250
      - { speaker: alan, text: "The one I use for everything.", audio: /awarebyte/voices/one-size-fits-all/45-alan.mp3, ms: 1335 }
      - { react: jane, mood: tired }
      - { cut: jane, frame: near }
      - pause: 700
      - { cut: kay }
      - { speaker: kay, text: "Alphabetically, Alan?", mood: mischief, audio: /awarebyte/voices/one-size-fits-all/46-kay.mp3, ms: 1465 }

  - id: what-kay-does-next
    name: "What should Kay do?"
    room: kay-desk
    cast: { jane: beside-kay, viktor: parcels, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { cut: [jane, kay] }
      - { speaker: kay, text: "Right. What do I do first?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/47-kay.mp3, ms: 2064 }
      - decision: next-step

  - id: properly
    name: "Doing it properly"
    room: kay-desk
    cast: { jane: beside-kay, viktor: parcels, alan: behind-counter }
    objects: { parcel: awaiting-collection }
    camera: { size: close, of: [kay, jane] }
    dialogue:
      - { cut: [jane, kay] }
      - { speaker: kay, text: "Jane, I'd like to report something to Security.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/48-kay.mp3, ms: 2839 }
      - { speaker: jane, text: "I'm standing next to you.", mood: amused, audio: /awarebyte/voices/one-size-fits-all/76-jane.mp3, ms: 1881, perform: "[dryly, quietly] I'm standing next to you." }
      - { cut: kay }
      - { speaker: kay, text: "I'd like to do it properly.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/50-kay.mp3, ms: 1473 }
      - { cut: [jane, kay] }
      - { speaker: jane, text: "Security. How can I help?", audio: /awarebyte/voices/one-size-fits-all/51-jane.mp3, ms: 2194 }
      - { cut: kay, over: jane }
      - { speaker: kay, text: "My work password might have got out. I'd used it for shopping as well.", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/52-kay.mp3, ms: 4210 }
      - { cut: jane, over: kay }
      - { speaker: jane, text: "Thank you for telling us. We'll change that one first, then check nobody's already been in.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/77-jane.mp3, ms: 5143, perform: "[warmly, calm] Thank you for telling us. We'll change that one first, then check nobody's already been in." }
      - pause: 250
      - { cut: kay, frame: near }
      - { speaker: kay, text: "Am I in trouble?", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/54-kay.mp3, ms: 1306 }
      - { cut: [jane, kay] }
      - pause: 500
      - { speaker: jane, text: "No. You told me straight away. That's the bit that really helps.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/55-jane.mp3, ms: 4206 }
      - { react: kay, mood: relieved }
      - pause: 800

  # hardly anybody says anything in this one. It's here because they like each other
  - id: two-cups-of-tea
    name: "Two cups of tea"
    room: kay-desk
    light: afternoon
    cast: { jane: office-left, alan: alan-desk, viktor: alan-front, clive: clive-desk }
    camera: { size: wide, of: [kay, alan, viktor] }
    dialogue:
      - { caption: "Eleven accounts later.", wait: false }
      - { action: "Viktor shows Alan the password manager. Kay has a rest.", by: viktor, wait: false }
      - { react: kay, mood: tired }
      - { react: alan, mood: happy }
      - { hold_mug: jane }
      - pause: 900
      - { camera: medium, of: [kay, jane], ms: 1400 }
      - { move: jane, to: beside-kay }
      - { action: "Jane puts a cup of tea down by Kay's keyboard.", by: jane, wait: false }
      - sound: mug
      - { hold_mug: jane, empty: true }
      - { react: kay, mood: happy }
      - { react: jane, mood: happy }
      - { cut: [jane, kay] }
      - pause: 1500

  - id: separate-keys
    name: "Separate keys"
    room: kay-desk
    light: afternoon
    cast: { jane: beside-kay, viktor: viktor-desk, barbara: behind-counter, alan: kettle }
    camera: { size: medium, of: [kay, jane] }
    dialogue:
      - show: keys
        alt: "Work, email, the bank and the shop now each have a key of their own, all in different colours. Every door is shut."
        doors:
          - { name: Work, icon: office, key: 1 }
          - { name: Email, icon: email, key: 2 }
          - { name: Bank, icon: bank, key: 3 }
          - { name: Shop, icon: shop, key: 4 }
      - { speaker: kay, text: "And if one of them gets out now?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/59-kay.mp3, ms: 1787 }
      - { speaker: jane, text: "Then it opens one door. And you change one lock.", mood: keen, audio: /awarebyte/voices/one-size-fits-all/60-jane.mp3, ms: 3396 }
      - { speaker: kay, text: "What about the code it sends to my phone?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/61-kay.mp3, ms: 2172 }
      - show: phone
        alt: "Kay's phone. Purple Parade has sent a sign-in code, and says never to share it."
        app: "Purple Parade"
        title: "Your sign-in code"
        body: ["482 107", "Never share this code with anyone, including us."]
      - { speaker: jane, text: "Turn that on wherever they offer it. It's a second lock.", mood: keen, audio: /awarebyte/voices/one-size-fits-all/62-jane.mp3, ms: 3448 }
      - show: none
      - { cut: barbara }
      - { speaker: barbara, text: "I did mine in January. There's a spreadsheet.", audio: /awarebyte/voices/one-size-fits-all/63-barbara.mp3, ms: 2816 }
      - { cut: [jane, barbara] }
      - pause: 200
      - { speaker: jane, text: "Of the passwords?", mood: concerned, audio: /awarebyte/voices/one-size-fits-all/64-jane.mp3, ms: 1244 }
      - { speaker: barbara, text: "Of the accounts, Jane. I work in finance.", mood: disapproving, audio: /awarebyte/voices/one-size-fits-all/65-barbara.mp3, ms: 3386 }

  # the takeaway, the smile, and then the printer has the last word
  - id: good-news
    name: "Good news"
    room: kay-desk
    cast: { jane: beside-kay, clive: printer }
    objects: { printer: fault }
    camera: { size: medium, of: [kay, jane] }
    dialogue:
      - { caption: "Thursday.", wait: false }
      - { speaker: kay, text: "Good news. I've got a different password for everything.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/66-kay.mp3, ms: 3498 }
      - { cut: [jane, kay] }
      - { speaker: jane, text: "Excellent.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/67-jane.mp3, ms: 858 }
      - { speaker: kay, text: "And I've started using a password manager.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/68-kay.mp3, ms: 2691 }
      - { react: jane, mood: happy }
      - { cut: jane }
      - { action: "Jane smiles.", by: jane, wait: false }
      - pause: 1000
      - { camera: close, of: clive }
      - { object: printer, state: idle }
      - sound: printing
      - { action: "The printer starts to print.", by: clive, wait: false }
      - pause: 1300
      - { react: clive, mood: happy }
      - { cut: clive }
      - { action: "Clive allows himself a moment.", by: clive, wait: false }
      - pause: 1200
      - sound: jam
      - { object: printer, state: fault }
      - { action: "The printer crunches, and stops.", by: clive, wait: false }
      - pause: 700
      - { react: clive, mood: tired }
      - pause: 1000
      - { speaker: clive, text: "Blinking heck.", mood: tired, audio: /awarebyte/voices/one-size-fits-all/75-clive.mp3, ms: 2478, perform: "[a weary sigh, then muttering under his breath, exhausted] Blinking heck." }

decisions:
  next-step:
    ask: "Kay's shopping password may be in the wrong hands, and she uses it at work too. What should she do?"
    answers:
      - text: "Change the shopping password straight away. That's the one the shop wrote about."
        feedback: "That's a good start, because the old password won't open the shop any more. It still opens everything else she used it for, including work. And a new password doesn't undo anything somebody has already done, so her orders and details need a look too."
        then:
          - show: keys
            alt: "The shop has a new key and its door is shut. Work, email and the bank still use the old key, and their doors are open."
            copied: true
            doors:
              - { name: Shop, icon: shop, key: 4 }
              - { name: Work, icon: office, key: 1, open: true }
              - { name: Email, icon: email, key: 1, open: true }
              - { name: Bank, icon: bank, key: 1, open: true }
          - { speaker: kay, text: "There. New password for the shop.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/70-kay.mp3, ms: 2225 }
          - { speaker: jane, text: "And all the other doors?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/71-jane.mp3, ms: 1567 }
      - text: "Give every account its own new password, starting with work, and tell Security."
        correct: true
        feedback: "Yes. With a different password for each account, one leak stays one leak. Telling Security early means they can protect her work account, and check whether anybody has already been in it."
      - text: "Keep the password, because it's a strong one, and add this year to the end of it."
        feedback: "It feels like a new password, but a year on the end is one of the first things people try. And it would still be one password for everything."
        then:
          - { speaker: kay, text: "I've put the year on the end.", mood: happy, audio: /awarebyte/voices/one-size-fits-all/72-kay.mp3, ms: 1670 }
          - { speaker: viktor, text: "Everybody puts the year on the end.", mood: deadpan, audio: /awarebyte/voices/one-size-fits-all/73-viktor.mp3, ms: 2273 }
          - pause: 800
          - { speaker: kay, text: "At the beginning?", mood: curious, audio: /awarebyte/voices/one-size-fits-all/74-kay.mp3, ms: 869 }

summary:
  happened: "Kay discovered that a password she had reused across several services may have been exposed."
  matters: "If somebody obtains a reused password from one service, other accounts protected by the same password may also be at risk."
  do:
    - "Use a unique password for every account."
    - "Let an approved password manager remember them."
    - "Turn on multi-factor authentication, such as a code or prompt on your phone, where you can."
    - "If a work password may be exposed, tell Security promptly."
    - "A new password stops the old one working. It doesn't undo what somebody has already done, so look for orders, messages or changes you don't recognise, and sign out other devices if you can."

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

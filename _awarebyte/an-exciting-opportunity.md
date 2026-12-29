---
# DRAFT. Words not yet approved, nothing recorded. The readable version, the storyboard and the open decisions are in
# an-exciting-opportunity-production.md. The copy in the blog's _awarebyte/ was pushed as a draft on 29 December 2026, at the user's request, with the five cuts made. Keep the two the same.
# Still to do: lines have no `audio:` or `ms:` until they're recorded, so `duration:` is the unrecorded length. Imogen has no voice yet.
# The scene after the credits (Kay and the dentist) is in the production file. The player can't show one yet.
title: "An Exciting Opportunity"
status: draft
number: 7
topic: "Fake recruiters"
duration: 8              # the unrecorded length, which the site check wants. Set it again once the lines are recorded
description: "Viktor has been headhunted. He would like that kept quiet, and so would whoever did it."
objective: "Understand how a job offer can be a way in, and why telling Security at once matters more than why you were there."
remember: "An exciting opportunity shouldn't become a security incident."
image: /awarebyte/doe-corp.webp
image_alt: "The Doe Corp office."
reviewed:
cast: [viktor, jane, clive, kay, barbara, alan]
set: small
light: rain
guests:
  imogen: { name: "Imogen Vale", role: "Senior Talent Partner, apparently" }

scenes:
  # COLD OPEN. Somebody asks Viktor, at last
  - id: somebody-has-noticed
    name: "Somebody has finally noticed"
    cold: true
    room: technical-desks
    objects: { certificate: by-printer }
    camera: office
    dialogue:
      - { caption: "Tuesday afternoon.", wait: false }
      - { speaker: alan, text: "Quick huddle tomorrow at two, dream team? In person. Bring energy.", mood: pitch, perform: "[bright, to the whole room] Quick huddle tomorrow at two, dream team? In person. Bring energy." }
      - { camera: { size: medium, of: [viktor, clive] } }
      - { sound: mail }
      - show: chat
        title: "Lanyard: messages"
        me: viktor
        lines:
          - { from: imogen, text: "Viktor, I'll be direct. Nine years at one company, and three internal tools still in daily use. People like you don't usually come onto the market." }
          - { from: imogen, text: "My client is Halvering Group. Principal Engineer. Fully remote. The salary is rather more than you'd expect." }
          - { from: imogen, text: "Might you have twenty minutes this week?" }
      - pause: 6500
      - show: none
      - { action: "Viktor reads it. Then he straightens the rubber duck on his desk.", by: viktor, wait: false }
      - pause: 2000
      - { react: clive, mood: tired }
      - { cut: clive }
      - pause: 800
      - { react: kay, mood: happy }
      - { cut: kay }
      - pause: 800
      - { cut: viktor, frame: near }
      - { action: "Nobody is watching. He adjusts his glasses, catches himself in the dark second monitor, and sits up very slightly.", by: viktor, wait: false }
      - pause: 2600
      - { speaker: viktor, text: "Well. Somebody has finally noticed.", mood: amused, perform: "[quietly, to himself, pleased and hiding it] Well. Somebody has finally noticed." }
      - { cut: [viktor, clive] }
      - { speaker: clive, text: "Noticed what?", mood: tired, perform: "[not looking up, mild] Noticed what?" }
      - { react: viktor, mood: deadpan }
      - pause: 1000
      - { speaker: viktor, text: "The printer. It is out of paper.", mood: deadpan, perform: "[a beat too late, level] The printer. It is out of paper." }
      - { speaker: clive, text: "I filled it this morning.", mood: sceptical, perform: "[a weary breath] I filled it this morning." }
      - { cut: none }
      - { camera: { size: close, of: [viktor] } }
      - { sound: key }
      - { action: "Viktor types a reply. Yes. He deletes it. I would be delighted. He deletes that too.", by: viktor, wait: false }
      - pause: 3000
      - show: chat
        title: "Lanyard: messages"
        me: viktor
        lines:
          - { from: imogen, text: "Might you have twenty minutes this week?" }
          - { from: viktor, text: "I may have twenty minutes." }
      - pause: 2400
      - show: none

  # The lie, and Kay's advice about a different one
  - id: the-dentist
    name: "The dentist"
    room: kay-desk
    light: afternoon
    cast: { viktor: counter }
    objects: { certificate: by-printer }
    camera: kay-desk
    dialogue:
      - { caption: "Ten to five.", wait: false }
      - { camera: { size: close, of: [kay, viktor] } }
      - { speaker: viktor, text: "I will be late tomorrow. Dentist.", perform: "[brisk, hoping to keep walking] I will be late tomorrow. Dentist." }
      - { cut: kay }
      - { speaker: kay, text: "Oh, bless. Which one are you with?", mood: curious, perform: "[warm, instantly interested] Oh, bless. Which one are you with?" }
      - { cut: viktor }
      - pause: 1100
      - { speaker: viktor, text: "The one on the high street.", perform: "[after a pause] The one on the high street." }
      - { cut: kay }
      - { speaker: kay, text: "Mr Whitcombe?", mood: happy }
      - { cut: viktor }
      - { speaker: viktor, text: "Yes." }
      - { cut: barbara }
      - { speaker: barbara, text: "Mr Whitcombe retired in March.", perform: "[not looking up, matter-of-fact] Mr Whitcombe retired in March." }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "Viktor straightens the visitors' pen on Kay's desk.", by: viktor, wait: false }
      - pause: 1600
      - { speaker: viktor, text: "His successor.", mood: deadpan, perform: "[evenly] His successor." }
      - { cut: [viktor, kay] }
      - { speaker: kay, text: "Ooh, the new one! What's she like?", mood: surprised, perform: "[delighted] Ooh, the new one! What's she like?" }
      - { speaker: viktor, text: "I have not met her. That is the purpose of the appointment.", mood: deadpan }
      - { react: kay, mood: mischief }
      - { cut: kay, over: viktor }
      - { speaker: kay, text: "Did they text you, or did you ring them? Only my neighbour had a text from a dentist. Lovely logo, proper appointment, the lot. Wasn't a dentist at all.", mood: mischief, perform: "[leaning in, confiding] Did they text you, or did you ring them? Only my neighbour had a text from a dentist. Lovely logo, proper appointment, the lot. Wasn't a dentist at all." }
      - { cut: viktor }
      - { speaker: viktor, text: "It is a dentist, Kay.", mood: neutral, perform: "[patiently] It is a dentist, Kay." }
      - { cut: kay, over: viktor }
      - { speaker: kay, text: "That's what the text said. I'd ring the practice, lovely. The number on their door. Not the one in the message.", mood: concerned, perform: "[kindly, and she means it] That's what the text said. I'd ring the practice, lovely. The number on their door. Not the one in the message." }
      - { cut: viktor }
      - { speaker: viktor, text: "Thank you. I will bear it in mind.", mood: neutral }
      - { cut: none }
      - { camera: kay-desk }
      - { move: viktor, to: way-out, leave: true, wait: false }
      - { sound: close }
      - pause: 1400
      - { camera: { size: close, of: [kay] } }
      - { speaker: kay, text: "Viktor. Teeth.", mood: happy, perform: "[to herself, writing it down] Viktor. Teeth." }
      - show: document
        alt: "Kay's desk diary, open at Wednesday. In her handwriting: Viktor. Teeth. In late."
        title: "Front desk diary"
        body: ["Wednesday", "Viktor. Teeth. In late."]
      - pause: 2200
      - show: none

  # An empty office, and a clock that belongs to somebody else
  - id: the-interview
    name: "The interview"
    room: viktor-desk
    light: dawn
    cast: { viktor: door, kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: office
    dialogue:
      - { caption: "Wednesday. Eight minutes to eight.", wait: false }
      - { sound: open }
      - { action: "The office is empty. Viktor stops, and looks at the Security door. There is light under it, as there always is.", by: viktor, wait: false }
      - pause: 2200
      - { camera: security-door }
      - pause: 1400
      - { camera: viktor-desk }
      - { move: viktor, to: viktor-desk }
      - { action: "He sits down more quietly than usual, opens his laptop and puts in his earphones.", by: viktor, wait: false }
      - pause: 2000
      - show: notice
        alt: "A video call on Viktor's laptop, in a program called Parley Rooms. Halvering Group: first conversation. One other person is in the room: Imogen Vale, of Northmere Search. The time is two minutes to eight."
        title: "Parley Rooms"
        heading: "Halvering Group: first conversation"
        rows: [["In the room", "Imogen Vale, Northmere Search"], ["Time", "07:58"]]
      - pause: 3000
      - show: none
      - { camera: { size: close, of: [viktor] } }
      - { speaker: imogen, text: "Viktor. Thank you for making the time. I know it's early.", perform: "[warm, unhurried] Viktor. Thank you for making the time. I know it's early." }
      - { cut: viktor }
      - { speaker: viktor, text: "It is convenient.", perform: "[low, careful not to be overheard] It is convenient." }
      - { cut: none }
      - { speaker: imogen, text: "I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", perform: "[admiring, sincere] I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?" }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { speaker: viktor, text: "I have some idea.", mood: amused, perform: "[dry, and very pleased] I have some idea." }
      - { action: "One corner of his mouth moves. Nobody is in the room to see it.", by: viktor, wait: false }
      - pause: 1500
      - { cut: none }
      - { speaker: imogen, text: "Halvering want somebody who builds things that last. Principal level, fully remote. And they've asked me not to waste your time on the salary, so I've put it in the chat." }
      - { sound: mail }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "A message arrives. Viktor reads the figure. One eyebrow goes up, and stays up.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "That is optimistic.", mood: deadpan, perform: "[after a pause, controlled] That is optimistic." }
      - { cut: none }
      - { speaker: imogen, text: "It's approved. Now, the panel join us at five past for a short technical conversation, and I'm afraid your video isn't reaching us. Sound's fine. The picture's frozen.", perform: "[easily] It's approved. Now, the panel join us at five past for a short technical conversation, and I'm afraid your video isn't reaching us. Sound's fine. The picture's frozen." }
      - { cut: viktor }
      - { speaker: viktor, text: "It is working here.", mood: neutral }
      - { cut: none }
      - { speaker: imogen, text: "It always is, at your end. Halvering insist on the Parley Companion for anything recorded. It's a thirty-second install. I'll put it in the chat.", perform: "[a small laugh] It always is, at your end. Halvering insist on the Parley Companion for anything recorded. It's a thirty-second install. I'll put it in the chat." }
      - { sound: mail }
      - show: chat
        title: "Parley Rooms: chat"
        me: viktor
        lines:
          - { from: imogen, text: "Parley Companion: install to continue." }
          - { from: imogen, text: "Panel joining in 4 minutes." }
      - pause: 3200
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "This is a work laptop.", mood: neutral, perform: "[hesitating] This is a work laptop." }
      - { cut: none }
      - { speaker: imogen, text: "Oh, of course. If you need to ask your IT department's permission, I can try to find the panel another slot. They're across three time zones, so it may be a few weeks.", perform: "[kindly, as if to somebody junior] Oh, of course. If you need to ask your IT department's permission, I can try to find the panel another slot. They're across three time zones, so it may be a few weeks." }
      - { camera: security-door }
      - { action: "Viktor looks at the Security door, and the light under it. Then back at the screen. Panel joining in 3 minutes.", by: viktor, wait: false }
      - pause: 2600
      - { camera: { size: close, of: [viktor] } }
      - { speaker: imogen, text: "Honestly, most candidates at your level have it already.", perform: "[lightly, in passing] Honestly, most candidates at your level have it already." }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { sound: click }
      - show: notice
        alt: "A warning from the browser. ParleyCompanion isn't commonly downloaded. It could harm your device. Keep it anyway? The buttons say Keep and Discard. Under it: panel joining in 2 minutes."
        title: "Downloads"
        heading: "ParleyCompanion isn't commonly downloaded"
        body: ["It could harm your device. Keep it anyway?", "Panel joining in 2 minutes."]
        buttons: ["Keep", "Discard"]
        tone: warning
      - pause: 3000
      - decision: install
      - { sound: click }
      - show: notice
        alt: "Viktor has pressed Keep. Parley Companion is ready."
        title: "Parley Companion"
        heading: "Parley Companion is ready"
        body: ["Installed at 08:04."]
      - pause: 1800
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "It is installed.", mood: neutral, perform: "[quick, a little proud] It is installed." }
      - pause: 1600
      - show: notice
        alt: "The call window. Imogen Vale has left the room. This room is no longer available."
        title: "Parley Rooms"
        heading: "Imogen Vale has left the room"
        body: ["This room is no longer available."]
      - pause: 3000
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "Hello?", mood: neutral, perform: "[after a silence] Hello?" }
      - pause: 1500
      - { cut: viktor, frame: near }
      - { speaker: viktor, text: "Imogen.", mood: deadpan, perform: "[quieter, already knowing] Imogen." }
      - pause: 2000

  # At the Security door. Nobody sees in
  - id: something-isnt-right
    name: "Something isn't right"
    room: security-door
    light: dawn
    cast: { kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: security-door
    dialogue:
      - { sound: mug }
      - { action: "The Security door, closed, with warm light under it. Behind it, a spoon goes round a mug. A page turns. It is very peaceful.", wait: false }
      - pause: 4200
      - { sound: sting }
      - { action: "A soft chime. The spoon stops.", wait: false }
      - pause: 1800
      - show: notice
        alt: "An alert from Doe Corp's endpoint protection: a program we've never seen before. Device, LAP-07. Signed in, viktor. Program, ParleyCompanion, downloaded at 08:04, publisher unknown. What it's doing: reading sign-ins saved in the browser, and contacting an address first seen today. State: running. The buttons say Isolate device and Look closer."
        title: "Doe Corp endpoint protection"
        heading: "A program we've never seen before"
        rows: [["Device", "LAP-07"], ["Signed in", "viktor"], ["Program", "ParleyCompanion. Downloaded 08:04. Publisher unknown"], ["What it's doing", "Reading sign-ins saved in the browser. Contacting an address first seen today"], ["State", "Running"]]
        buttons: ["Isolate device", "Look closer"]
        tone: warning
      - pause: 5500
      - show: none
      - { sound: open }
      - { hold_mug: jane }
      - { move: jane, to: security-door }
      - { action: "Jane comes out with her mug still in her hand, and stops. Across the office, Viktor is at his desk with his earphones in, pressing the same key again and again.", by: jane, wait: false }
      - pause: 2800
      - { camera: office }
      - { sound: open }
      - { place: clive, to: way-out }
      - { move: clive, to: door }
      - { speaker: clive, text: "Morning.", mood: tired, perform: "[arriving, flat] Morning." }
      - { cut: [clive, jane] }
      - { speaker: clive, text: "I thought he was at the dentist.", mood: tired, perform: "[puzzled, low] I thought he was at the dentist." }
      - { speaker: jane, text: "So did I.", mood: neutral, perform: "[quietly, eyes elsewhere] So did I." }
      - { cut: viktor }
      - { sound: key }
      - pause: 1200
      - { cut: jane }
      - { speaker: jane, text: "Clive. Can you isolate Viktor's laptop?", mood: concerned, perform: "[calm, low] Clive. Can you isolate Viktor's laptop?" }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { speaker: clive, text: "What's he done?", mood: sceptical, perform: "[low] What's he done?" }
      - { cut: jane }
      - { speaker: jane, text: "I'd quite like to know that myself.", mood: amused, perform: "[dry, almost to herself] I'd quite like to know that myself." }
      - { cut: none }
      - { camera: technical-desks }
      - { move: clive, to: clive-desk, speed: 1.3 }
      - { sound: key }
      - { action: "Clive sits down beside Viktor with his coat still on, and types. Four keys.", by: clive, wait: false }
      - pause: 2200
      - show: notice
        alt: "Clive's screen. LAP-07 is isolated from the network. Security tools can still reach it."
        title: "Doe Corp endpoint protection"
        heading: "LAP-07 is isolated from the network"
        body: ["Security tools can still reach it."]
      - pause: 2600
      - show: notice
        alt: "Viktor's screen. No connection. Trying again."
        title: "Parley Rooms"
        heading: "No connection"
        body: ["Trying again…"]
      - pause: 2200
      - show: none
      - { react: clive, mood: tired }
      - { cut: viktor }
      - { speaker: viktor, text: "Come on.", mood: neutral, perform: "[under his breath, to a laptop] Come on." }
      - { cut: [viktor, clive] }
      - { speaker: viktor, text: "Clive. The Wi-Fi is down.", mood: neutral, perform: "[irritated, not turning round] Clive. The Wi-Fi is down." }
      - { speaker: clive, text: "Is it.", mood: tired, perform: "[a breath, giving nothing away] Is it." }
      - { speaker: viktor, text: "It was working a minute ago.", mood: neutral }
      - { speaker: clive, text: "Never had a problem with it before.", mood: tired, perform: "[perfectly straight] Never had a problem with it before." }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { action: "Viktor glares at the ceiling, where the Wi-Fi lives. Clive looks at Jane.", by: clive, wait: false }
      - pause: 1800
      - { cut: jane }
      - { hold_mug: jane, empty: true }
      - { action: "Jane puts her tea down.", by: jane, wait: false }
      - pause: 1400

  # The strongest scene. Keep every pause
  - id: define-installed
    name: "Define installed"
    room: viktor-desk
    light: dawn
    cast: { jane: viktor-front, kay: away, barbara: away, alan: away }
    objects: { certificate: by-printer }
    camera: { size: medium, of: [viktor, jane] }
    dialogue:
      - { speaker: jane, text: "Morning, Viktor.", perform: "[ordinary, friendly] Morning, Viktor." }
      - { cut: viktor }
      - { speaker: viktor, text: "Jane.", perform: "[guarded] Jane." }
      - pause: 1200
      - { speaker: viktor, text: "The dentist was cancelled.", mood: deadpan, perform: "[unprompted, level] The dentist was cancelled." }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Have you installed anything this morning?", mood: neutral, perform: "[level, no accusation in it] Have you installed anything this morning?" }
      - { cut: viktor }
      - { speaker: viktor, text: "No.", mood: neutral, perform: "[too quickly] No." }
      - { cut: jane }
      - pause: 1400
      - { cut: viktor, frame: near }
      - { action: "A long pause. Viktor straightens the duck. Jane waits, which she is very good at.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "Define installed.", mood: deadpan, perform: "[after a long pause, level] Define installed." }
      - { cut: none }
      - { camera: { size: medium, of: [viktor, jane] } }
      - { sound: step }
      - { action: "Jane slowly pulls up a chair.", by: jane, wait: false }
      - pause: 2600
      - { cut: viktor }
      - { speaker: viktor, text: "Is this conversation confidential?", mood: neutral, perform: "[quietly] Is this conversation confidential?" }
      - { cut: jane }
      - { speaker: jane, text: "I'm considerably more interested in what's running on your laptop than where you're planning to work.", mood: fond, perform: "[calm, dry, and kind underneath] I'm considerably more interested in what's running on your laptop than where you're planning to work." }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { react: clive, mood: tired }
      - { cut: clive }
      - { action: "Clive has become extremely interested in his own screen.", by: clive, wait: false }
      - pause: 1500
      - { cut: [viktor, jane] }
      - { speaker: viktor, text: "There was an interview. A recruiter, on Lanyard. The video failed, and she sent a program to repair it. Then she left.", mood: neutral, perform: "[plainly, getting it over with] There was an interview. A recruiter, on Lanyard. The video failed, and she sent a program to repair it. Then she left." }
      - { speaker: jane, text: "When did you run it?", mood: curious }
      - { speaker: viktor, text: "Four minutes past eight.", mood: neutral }
      - { speaker: jane, text: "Thank you. That's the part I couldn't see.", mood: keen, perform: "[warm, meaning it] Thank you. That's the part I couldn't see." }
      - { cut: viktor }
      - { speaker: viktor, text: "The browser warned me. I knew what it meant.", mood: neutral, perform: "[quieter, cross with himself] The browser warned me. I knew what it meant." }
      - { cut: jane }
      - { speaker: jane, text: "I know you did. It wasn't aimed at what you know.", mood: fond, perform: "[gently] I know you did. It wasn't aimed at what you know." }
      - { cut: clive }
      - { speaker: clive, text: "What did she say? To get you to press it.", mood: tired, perform: "[gently curious] What did she say? To get you to press it." }
      - { cut: viktor }
      - { speaker: viktor, text: "That most candidates at my level already had it.", mood: neutral, perform: "[reluctant] That most candidates at my level already had it." }
      - { cut: clive, frame: near }
      - pause: 700
      - { speaker: clive, text: "That'd do it.", mood: tired, perform: "[a breath out, with sympathy] That'd do it." }
      - pause: 900

  # What they know, what they don't, and the lesson before the joke
  - id: the-aftermath
    name: "The aftermath"
    room: viktor-desk
    light: morning
    cast: { jane: viktor-front, clive: it-shelf, kay: away, barbara: away, alan: away }
    objects: { certificate: by-printer, it-shelf: laptop-issued }
    camera: technical-desks
    dialogue:
      - { caption: "Twenty to nine.", wait: false }
      - { move: clive, to: clive-desk }
      - { action: "Clive has taken Viktor's laptop away, closed. He comes back from his shelf with an older, thicker one.", by: clive, wait: false }
      - pause: 2600
      - { react: clive, mood: tired }
      - { cut: [clive, viktor] }
      - { speaker: clive, text: "Yours is going back to nothing. Have this. It's the 2019.", mood: tired, perform: "[practical] Yours is going back to nothing. Have this. It's the 2019." }
      - { cut: jane }
      - { speaker: jane, text: "Right. What we know. It started at four minutes past. It went looking for sign-ins saved in your browser, and it tried to ring home. Clive cut it off at eight minutes past.", mood: neutral, perform: "[businesslike, steady] Right. What we know. It started at four minutes past. It went looking for sign-ins saved in your browser, and it tried to ring home. Clive cut it off at eight minutes past." }
      - { cut: viktor }
      - { speaker: viktor, text: "There are no sign-ins in my browser. They are in the password manager.", mood: neutral, perform: "[precise, a little defensive] There are no sign-ins in my browser. They are in the password manager." }
      - { cut: jane }
      - { speaker: jane, text: "I know. That helped.", mood: happy, perform: "[a small warmth] I know. That helped." }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "I've signed you out of everything, and you'll choose a new password. I can't find a sign-in that isn't you. I'll keep looking for a few days.", mood: neutral }
      - { cut: viktor }
      - { speaker: viktor, text: "And files?", mood: neutral }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Nothing left the laptop that I can see. It had four minutes. I'm going through all four.", mood: neutral, perform: "[careful, exact] Nothing left the laptop that I can see. It had four minutes. I'm going through all four." }
      - { cut: viktor, frame: near }
      - pause: 1100
      - { speaker: viktor, text: "She knew how long I have been here. She knew about the tools.", mood: neutral, perform: "[quietly, the part that stings] She knew how long I have been here. She knew about the tools." }
      - { cut: [jane, viktor] }
      - { speaker: jane, text: "It's on your profile. They read it properly. That's the one part they did properly.", mood: concerned, perform: "It's on your profile. They read it properly. [dry] That's the one part they did properly." }
      - { speaker: viktor, text: "It was a good message.", mood: neutral, perform: "[tired, honest] It was a good message." }
      - { speaker: jane, text: "It was written for you. Mine would've been different.", mood: neutral, perform: "[plainly] It was written for you. Mine would've been different." }
      - { speaker: viktor, text: "What would yours say?", mood: neutral }
      - { speaker: jane, text: "\"Somebody's read your documentation.\"", mood: neutral, perform: "[deadpan, still working] Somebody's read your documentation." }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { action: "Viktor breathes out through his nose. It is nearly a laugh.", by: viktor, wait: false }
      - pause: 1700
      - { speaker: viktor, text: "Kay told me to ring the practice. Not the number in the message.", mood: deadpan, perform: "[dry] Kay told me to ring the practice. Not the number in the message." }
      - { cut: jane }
      - { speaker: jane, text: "The dentist?", mood: curious, perform: "[puzzled] The dentist?" }
      - { cut: viktor }
      - { speaker: viktor, text: "It generalises.", mood: deadpan, perform: "[deadpan] It generalises." }
      - { cut: none }
      - { camera: security-door }
      - pause: 1300
      - { camera: { size: close, of: [viktor, jane] } }
      - { cut: viktor }
      - { speaker: viktor, text: "I should have knocked. At four minutes past.", mood: neutral, perform: "[quietly] I should have knocked. At four minutes past." }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "You'd have had to say why you were here.", mood: fond, perform: "[gently] You'd have had to say why you were here." }
      - { cut: viktor }
      - { speaker: viktor, text: "Yes.", mood: neutral }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "You wouldn't. \"I've run something I shouldn't have\" is all I need. The rest is yours.", mood: fond, perform: "[quiet, matter-of-fact] You wouldn't. I've run something I shouldn't have, is all I need. The rest is yours." }
      - { cut: viktor, frame: near }
      - { action: "He looks at her. She has already gone back to her screen.", by: viktor, wait: false }
      - pause: 1800
      - { cut: [jane, viktor] }
      - { speaker: viktor, text: "An exciting opportunity. And now it is a security incident.", mood: deadpan, perform: "[dry, summing up] An exciting opportunity. And now it is a security incident." }
      - { speaker: jane, text: "It shouldn't have to be both.", mood: fond, perform: "[kindly] It shouldn't have to be both." }
      - { cut: none }
      - { camera: { size: medium, of: [viktor, jane, clive] } }
      - { hold_mug: jane }
      - { action: "Jane picks up her tea. It has gone cold. She drinks it anyway.", by: jane, wait: false }
      - pause: 2200
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "How much were they offering?", mood: tired, perform: "[leaning in, low, can't help himself] How much were they offering?" }
      - { cut: [viktor, clive] }
      - { action: "Viktor looks round the empty office. He leans across and says it very quietly. We don't hear it.", by: viktor, wait: false }
      - pause: 3000
      - { cut: clive, frame: near }
      - pause: 2400
      - { speaker: clive, text: "Blinking heck. Are they still recruiting?", mood: sceptical, perform: "[after a long silence, quietly stunned, then entirely serious] Blinking heck. Are they still recruiting?" }

decisions:
  install:
    ask: "The interviewer says Viktor's video isn't working, and asks him to install a small program to carry on. The panel join in two minutes. What should he do?"
    answers:
      - text: "Install it. It's the interviewer's own software, and there's no time to ask."
        feedback: "It's what most people would do with two minutes and a good impression to protect. But the hurry is the method. Nobody running a real interview loses a good candidate over a rearranged call."
        then:
          - { speaker: clive, text: "Four minutes. It's always four minutes.", mood: tired }
      - text: "Say he can't install anything, offer to carry on in the browser or by phone, and check the company himself before the next call."
        correct: true
        feedback: "Yes. It costs one slightly awkward sentence. A real employer will say \"of course\". And if they vanish when you say no, you've found out what the interview was for."
      - text: "Stop, and install it on his own laptop at home that evening."
        feedback: "Better for Doe Corp: his work accounts wouldn't be on it. But he'd still be running a stranger's program, with his own email, bank and photographs behind it. Keep a job search on your own things, and still don't install what you're sent."
        then:
          - { speaker: viktor, text: "It is in eleven pieces.", mood: deadpan }
          - { speaker: jane, text: "Then it's had a lucky escape.", mood: amused }

summary:
  happened: "A recruiter approached Viktor with a job that suited him exactly. In the interview the video seemed to fail, and he was sent a program to fix it, with a panel a few minutes away. He ran it on his work laptop, and the recruiter vanished. Security saw it start, and IT cut the laptop off four minutes later."
  matters: "The message was written from what his profile says about him, so it didn't look like a scam. And because he was at an interview, saying what had happened meant admitting where he was. That hesitation is what an attacker is counting on. The company she named was real. Its own website had no such job, and a warning about people pretending to recruit for it."
  do:
    - "Check an approach yourself: find the company's own website or switchboard, and ask there. Don't use the details in the message."
    - "Install nothing for an interview on a work device. A real employer can wait while you ask, or use what you already have. Keep your job search on your own things."
    - "If you've run something you shouldn't have, say so straight away. That sentence is enough. You don't have to explain why first."

behind:
  intro: "Optional, and a bit more technical. The story is made up, and nothing in it has been tested in my lab."
  terms:
    - { name: "Social engineering", about: "Getting a person to do something, instead of breaking the technology. Here it's flattery, a clock and a small embarrassment." }
    - { name: "Pretexting", about: "An invented situation that makes a request seem normal. The interview is the pretext. The program is the request." }
    - { name: "Open-source research", about: "What anybody can learn from what you've published about yourself. Everything the recruiter knew was on Viktor's profile." }
    - { name: "Endpoint detection and response", about: "Software on a laptop that reports what programs are doing. It's how Jane knew something had started before anybody told her. It doesn't catch everything, and it didn't stop this one running." }
    - { name: "Isolation", about: "Cutting a device off from the network while the security tools can still reach it. It stops things getting worse. It doesn't undo what has already happened." }
    - { name: "What the logs show", about: "Jane says she can't find a sign-in that isn't Viktor, and that nothing left the laptop that she can see. That's what was recorded, which isn't a promise." }
  note: "Lanyard, Northmere Search, Halvering Group, Parley and the endpoint screen are invented. Real warnings and real tools are worded differently."
---

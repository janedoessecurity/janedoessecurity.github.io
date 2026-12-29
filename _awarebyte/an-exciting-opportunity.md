---
# DRAFT. Words not yet approved, nothing recorded. The readable version, the storyboard and the open decisions are in
# an-exciting-opportunity-production.md. The copy in the blog's _awarebyte/ was pushed as a draft on 29 December 2026, at the user's request, with the five cuts made. Keep the two the same.
# Still to do: lines have no `audio:` or `ms:` until they're recorded, so `duration:` is the unrecorded length. Imogen has no voice yet.
# Refined on 29 December 2026 from the user's second brief: Jane isolates the laptop herself, downloading and opening are separate, and there's a scene after the credits (`after: true`).
title: "An Exciting Opportunity"
status: draft
number: 7
topic: "Fake recruiters"
duration: 8              # the unrecorded length, which the site check wants. Set it again once the lines are recorded
teaser: "Viktor receives an offer that's rather difficult to refuse."   # shown above the player in place of the topic, so the story isn't given away
description: "Viktor receives an offer that's rather difficult to refuse."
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
      - { speaker: alan, text: "Quick huddle tomorrow at two, dream team? In person. Bring energy.", mood: pitch, perform: "[bright, to the whole room] Quick huddle tomorrow at two, dream team? In person. Bring energy.", audio: /awarebyte/voices/an-exciting-opportunity/01-alan.mp3, ms: 4290 }
      - { camera: { size: medium, of: [viktor, clive] } }
      - { sound: mail }
      - show: chat
        title: "Lanyard: messages"
        me: viktor
        lines:
          - { from: imogen, text: "Viktor, I'll be direct. Nine years at one company, and three internal tools still in daily use. People like you don't usually come onto the market." }
          - { from: imogen, text: "My client is Halvering Group. Principal Engineer. Fully remote. The salary is rather more than you'd expect." }
          - { from: imogen, text: "Might you have twenty minutes this week?" }
      - pause: 5000
      - show: none
      - { action: "Viktor reads it. Then he straightens the rubber duck on his desk.", by: viktor, wait: false }
      - pause: 1600
      - { react: clive, mood: tired }
      - { cut: clive }
      - pause: 800
      - { react: kay, mood: happy }
      - { cut: kay }
      - pause: 800
      - { cut: viktor, frame: near }
      - { action: "Nobody is watching. He adjusts his glasses, catches himself in the dark second monitor, and sits up very slightly.", by: viktor, wait: false }
      - pause: 2200
      - { speaker: viktor, text: "Well. Somebody has finally noticed.", mood: amused, perform: "[quietly, to himself, pleased and hiding it] Well. Somebody has finally noticed.", audio: /awarebyte/voices/an-exciting-opportunity/02-viktor.mp3, ms: 3220 }
      - { cut: [viktor, clive] }
      - { speaker: clive, text: "Noticed what?", mood: tired, perform: "[not looking up, mild] Noticed what?", audio: /awarebyte/voices/an-exciting-opportunity/03-clive.mp3, ms: 1100 }
      - { react: viktor, mood: deadpan }
      - pause: 1000
      - { speaker: viktor, text: "The printer. It is out of paper.", mood: deadpan, perform: "[a beat too late, level] The printer. It is out of paper.", audio: /awarebyte/voices/an-exciting-opportunity/04-viktor.mp3, ms: 2270 }
      - { speaker: clive, text: "I filled it this morning.", mood: sceptical, perform: "[a weary breath] I filled it this morning.", audio: /awarebyte/voices/an-exciting-opportunity/05-clive.mp3, ms: 2430 }
      - { cut: none }
      - { camera: { size: close, of: [viktor] } }
      - { sound: key }
      - { action: "Viktor types a reply. Yes. He deletes it. I would be delighted. He deletes that too.", by: viktor, wait: false }
      - pause: 2600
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
      - { speaker: viktor, text: "I will be late tomorrow. Dentist.", perform: "[brisk, hoping to keep walking] I will be late tomorrow. Dentist.", audio: /awarebyte/voices/an-exciting-opportunity/06-viktor.mp3, ms: 2090 }
      - { cut: kay }
      - { speaker: kay, text: "Oh, bless. Which one are you with?", mood: curious, perform: "[warm, instantly interested] Oh, bless. Which one are you with?", audio: /awarebyte/voices/an-exciting-opportunity/07-kay.mp3, ms: 2480 }
      - { cut: viktor }
      - pause: 1100
      - { speaker: viktor, text: "The one on the high street.", perform: "[after a pause] The one on the high street.", audio: /awarebyte/voices/an-exciting-opportunity/08-viktor.mp3, ms: 1730 }
      - { cut: kay }
      - { speaker: kay, text: "Mr Whitcombe?", mood: happy, audio: /awarebyte/voices/an-exciting-opportunity/09-kay.mp3, ms: 740 }
      - { cut: viktor }
      - { speaker: viktor, text: "Yes.", audio: /awarebyte/voices/an-exciting-opportunity/10-viktor.mp3, ms: 660 }
      - { cut: barbara }
      - { speaker: barbara, text: "Mr Whitcombe retired in March.", perform: "[not looking up, matter-of-fact] Mr Whitcombe retired in March.", audio: /awarebyte/voices/an-exciting-opportunity/11-barbara.mp3, ms: 2290 }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "Viktor straightens the visitors' pen on Kay's desk.", by: viktor, wait: false }
      - pause: 1600
      - { speaker: viktor, text: "His successor.", mood: deadpan, perform: "[evenly] His successor.", audio: /awarebyte/voices/an-exciting-opportunity/12-viktor.mp3, ms: 1050 }
      - { cut: [viktor, kay] }
      - { speaker: kay, text: "Ooh, the new one! What's she like?", mood: surprised, perform: "[delighted] Ooh, the new one! What's she like?", audio: /awarebyte/voices/an-exciting-opportunity/13-kay.mp3, ms: 2640 }
      - { speaker: viktor, text: "I have not met her. That is the purpose of the appointment.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/14-viktor.mp3, ms: 3390 }
      - { react: kay, mood: mischief }
      - { cut: kay, over: viktor }
      - { speaker: kay, text: "Did they text you, or did you ring them? Only my neighbour had a text from a dentist. Lovely logo, proper appointment, the lot. Wasn't a dentist at all.", mood: mischief, perform: "[leaning in, confiding] Did they text you, or did you ring them? Only my neighbour had a text from a dentist. Lovely logo, proper appointment, the lot. Wasn't a dentist at all.", audio: /awarebyte/voices/an-exciting-opportunity/15-kay.mp3, ms: 9180 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is a dentist, Kay.", mood: neutral, perform: "[patiently] It is a dentist, Kay.", audio: /awarebyte/voices/an-exciting-opportunity/16-viktor.mp3, ms: 2040 }
      - { cut: kay, over: viktor }
      - { speaker: kay, text: "That's what the text said. I'd ring the practice, lovely. The number on their door. Not the one in the message.", mood: concerned, perform: "[kindly, and she means it] That's what the text said. I'd ring the practice, lovely. The number on their door. Not the one in the message.", audio: /awarebyte/voices/an-exciting-opportunity/17-kay.mp3, ms: 6200 }
      - { cut: viktor }
      - { speaker: viktor, text: "Thank you. I will bear it in mind.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/18-viktor.mp3, ms: 2220 }
      - { cut: none }
      - { camera: kay-desk }
      - { move: viktor, to: way-out, leave: true, wait: false }
      - { sound: close }
      - pause: 1400
      - { camera: { size: close, of: [kay] } }
      - { speaker: kay, text: "Viktor. Teeth.", mood: happy, perform: "[to herself, writing it down] Viktor. Teeth.", audio: /awarebyte/voices/an-exciting-opportunity/19-kay.mp3, ms: 1800 }
      - show: document
        alt: "Kay's desk diary, open at Wednesday. In her handwriting: Viktor. Teeth. In late."
        title: "Front desk diary"
        body: ["Wednesday", "Viktor. Teeth. In late."]
      - pause: 1800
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
      - pause: 1800
      - { camera: security-door }
      - pause: 1100
      - { camera: viktor-desk }
      - { move: viktor, to: viktor-desk }
      - { action: "He sits down more quietly than usual, opens his laptop and puts in his earphones.", by: viktor, wait: false }
      - pause: 1600
      - show: notice
        alt: "A video call on Viktor's laptop, in a program called Parley Rooms. Halvering Group: first conversation. One other person is in the room: Imogen Vale, of Northmere Search. The time is two minutes to eight."
        title: "Parley Rooms"
        heading: "Halvering Group: first conversation"
        rows: [["In the room", "Imogen Vale, Northmere Search"], ["Time", "07:58"]]
      - pause: 2200
      - show: none
      - { camera: { size: close, of: [viktor] } }
      - { speaker: imogen, text: "Viktor. Thank you for making the time. I know it's early.", perform: "[warm, unhurried] Viktor. Thank you for making the time. I know it's early.", audio: /awarebyte/voices/an-exciting-opportunity/20-imogen.mp3, ms: 3820 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is convenient.", perform: "[low, careful not to be overheard] It is convenient.", audio: /awarebyte/voices/an-exciting-opportunity/21-viktor.mp3, ms: 1730 }
      - { cut: none }
      - { speaker: imogen, text: "I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", perform: "[admiring, sincere] I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", audio: /awarebyte/voices/an-exciting-opportunity/22-imogen.mp3, ms: 9080 }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { speaker: viktor, text: "I have some idea.", mood: amused, perform: "[dry, and very pleased] I have some idea.", audio: /awarebyte/voices/an-exciting-opportunity/23-viktor.mp3, ms: 1420 }
      - { action: "One corner of his mouth moves. Nobody is in the room to see it.", by: viktor, wait: false }
      - pause: 1500
      - { cut: none }
      - { speaker: imogen, text: "Halvering want somebody who builds things that last. Principal level, fully remote. And they've asked me not to waste your time on the salary, so I've put it in the chat.", audio: /awarebyte/voices/an-exciting-opportunity/24-imogen.mp3, ms: 9960 }
      - { sound: mail }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "A message arrives. Viktor reads the figure. One eyebrow goes up, and stays up.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "That is optimistic.", mood: deadpan, perform: "[after a pause, controlled] That is optimistic.", audio: /awarebyte/voices/an-exciting-opportunity/25-viktor.mp3, ms: 1530 }
      - { cut: none }
      - { speaker: imogen, text: "It's approved. Now, the panel join us at five past, and I'm afraid your video isn't reaching us. Sound's fine. The picture's frozen.", perform: "[easily] It's approved. Now, the panel join us at five past, and I'm afraid your video isn't reaching us. Sound's fine. The picture's frozen.", audio: /awarebyte/voices/an-exciting-opportunity/26-imogen.mp3, ms: 9050 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is working here.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/27-viktor.mp3, ms: 1070 }
      - { cut: none }
      - { speaker: imogen, text: "It always is, at your end. Halvering insist on the Parley Companion for anything recorded. It takes thirty seconds. I'll put it in the chat.", perform: "[a small laugh] It always is, at your end. Halvering insist on the Parley Companion for anything recorded. It takes thirty seconds. I'll put it in the chat.", audio: /awarebyte/voices/an-exciting-opportunity/28-imogen.mp3, ms: 9820 }
      - { sound: mail }
      - show: chat
        title: "Parley Rooms: chat"
        me: viktor
        lines:
          - { from: imogen, text: "Parley Companion: download and open to continue." }
          - { from: imogen, text: "Panel joining in 4 minutes." }
      - pause: 2400
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "This is a work laptop.", mood: neutral, perform: "[hesitating] This is a work laptop.", audio: /awarebyte/voices/an-exciting-opportunity/29-viktor.mp3, ms: 2080 }
      - { cut: none }
      - { speaker: imogen, text: "Oh, of course. If you need to ask your IT department's permission, I can find the panel another slot. It may be a few weeks.", perform: "[kindly, as if to somebody junior] Oh, of course. If you need to ask your IT department's permission, I can find the panel another slot. It may be a few weeks.", audio: /awarebyte/voices/an-exciting-opportunity/30-imogen.mp3, ms: 7880 }
      - { camera: security-door }
      - { action: "Viktor looks at the Security door, and the light under it. His cursor has stopped over the link. Panel joining in 3 minutes.", by: viktor, wait: false }
      - pause: 2800
      - { camera: { size: closer, of: [viktor] } }
      - { speaker: imogen, text: "Honestly, most candidates at your level have it already.", perform: "[lightly, in passing] Honestly, most candidates at your level have it already.", audio: /awarebyte/voices/an-exciting-opportunity/31-imogen.mp3, ms: 3270 }
      - { cut: viktor, frame: near }
      - { action: "Viktor adjusts his glasses. The cursor moves.", by: viktor, wait: false }
      - pause: 2000
      - { sound: click }
      - show: notice
        alt: "A warning from the browser. ParleyCompanion isn't commonly downloaded. It could harm your device. Keep it anyway? The buttons say Keep and Discard. Under it: panel joining in 2 minutes."
        title: "Downloads"
        heading: "ParleyCompanion isn't commonly downloaded"
        body: ["It could harm your device. Keep it anyway?", "Panel joining in 2 minutes."]
        buttons: ["Keep", "Discard"]
        tone: warning
      - pause: 2400
      - decision: install
      - { sound: click }
      - show: notice
        alt: "Viktor has pressed Keep. The file is saved in his downloads at three minutes past eight. Nothing has run yet."
        title: "Downloads"
        heading: "ParleyCompanion"
        body: ["Saved to Downloads at 08:03.", "Not opened."]
      - pause: 2200
      - show: none
      - { camera: { size: closer, of: [viktor] } }
      - { speaker: imogen, text: "Lovely. Just open it, and we'll be with you.", perform: "[pleased, light] Lovely. Just open it, and we'll be with you.", audio: /awarebyte/voices/an-exciting-opportunity/32-imogen.mp3, ms: 3030 }
      - { cut: viktor, frame: near }
      - { action: "The file sits there. Viktor looks at it for longer than he needs to. Nobody says anything. Panel joining in 1 minute.", by: viktor, wait: false }
      - pause: 2800
      - { sound: click }
      - show: notice
        alt: "Viktor has opened the program, at four minutes past eight. A small window says: Parley Companion. Setting up your camera."
        title: "Parley Companion"
        heading: "Setting up your camera…"
        body: ["Opened at 08:04."]
      - pause: 2200
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "It is open.", mood: neutral, perform: "[quick, a little proud] It is open.", audio: /awarebyte/voices/an-exciting-opportunity/33-viktor.mp3, ms: 740 }
      - pause: 1300
      - show: notice
        alt: "The call window. Imogen Vale has left the room. This room is no longer available."
        title: "Parley Rooms"
        heading: "Imogen Vale has left the room"
        body: ["This room is no longer available."]
      - pause: 2400
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "Hello?", mood: neutral, perform: "[after a silence] Hello?", audio: /awarebyte/voices/an-exciting-opportunity/34-viktor.mp3, ms: 420 }
      - pause: 1200
      - { cut: viktor, frame: near }
      - { speaker: viktor, text: "Imogen.", mood: deadpan, perform: "[quieter, already knowing] Imogen.", audio: /awarebyte/voices/an-exciting-opportunity/35-viktor.mp3, ms: 620 }
      - pause: 1700

  # At the Security door. Nobody sees in. Jane contains it herself
  - id: something-isnt-right
    name: "Something isn't right"
    room: security-door
    light: dawn
    cast: { kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: security-door
    dialogue:
      - { sound: mug }
      - { action: "The Security door, closed, with warm light under it. Behind it, Jane is stirring her tea. A page turns. It is very peaceful.", wait: false }
      - pause: 3400
      - { sound: sting }
      - { action: "A soft chime. The spoon stops.", wait: false }
      - pause: 1800
      - show: notice
        alt: "An alert from Doe Corp's endpoint protection: a program we've never seen before, on LAP-07, signed in as viktor. At 08:03, ParleyCompanion was downloaded, publisher unknown. At 08:04, viktor opened it. Since then it has been reading what the browser keeps, saved sign-ins and open sessions, and contacting an address first seen today. State: running. The buttons say Stop and isolate, and Look closer."
        title: "Doe Corp endpoint protection"
        heading: "A program we've never seen before"
        rows: [["Device", "LAP-07, signed in as viktor"], ["08:03", "ParleyCompanion downloaded. Publisher unknown"], ["08:04", "Opened by viktor"], ["08:04", "Reading what the browser keeps: saved sign-ins and open sessions"], ["08:04", "Contacting an address first seen today"], ["State", "Running"]]
        buttons: ["Stop and isolate", "Look closer"]
        tone: warning
      - pause: 5200
      - { sound: click }
      - show: notice
        alt: "Jane has pressed Stop and isolate. At 08:05 the program was stopped, and LAP-07 was cut off from the network by jane. Security tools can still reach it."
        title: "Doe Corp endpoint protection"
        heading: "LAP-07 is isolated from the network"
        rows: [["08:05", "ParleyCompanion stopped"], ["08:05", "Device isolated by jane"]]
        body: ["Security tools can still reach it."]
      - pause: 2600
      - show: none
      - { sound: open }
      - { hold_mug: jane }
      - { move: jane, to: security-door }
      - { action: "Jane comes out with her tea still in her hand, and stops. Across the office, Viktor is at his desk with his earphones in, pressing the same key again and again.", by: jane, wait: false }
      - pause: 2800
      - { camera: office }
      - { sound: open }
      - { place: clive, to: way-out }
      - { move: clive, to: door }
      - { speaker: clive, text: "Morning.", mood: tired, perform: "[arriving, flat] Morning.", audio: /awarebyte/voices/an-exciting-opportunity/36-clive.mp3, ms: 720 }
      - { cut: [clive, jane] }
      - { speaker: clive, text: "I thought he was at the dentist.", mood: tired, perform: "[puzzled, low] I thought he was at the dentist.", audio: /awarebyte/voices/an-exciting-opportunity/37-clive.mp3, ms: 1810 }
      - { speaker: jane, text: "So did I.", mood: neutral, perform: "[quietly, eyes elsewhere] So did I.", audio: /awarebyte/voices/an-exciting-opportunity/38-jane.mp3, ms: 2420 }
      - { cut: viktor }
      - { sound: key }
      - pause: 900
      - { cut: jane }
      - { speaker: jane, text: "Clive. I've isolated Viktor's laptop. Can you go and collect it?", mood: concerned, perform: "[calm, low] Clive. I've isolated Viktor's laptop. Can you go and collect it?", audio: /awarebyte/voices/an-exciting-opportunity/39-jane.mp3, ms: 4250 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { speaker: clive, text: "What's he done?", mood: sceptical, perform: "[low] What's he done?", audio: /awarebyte/voices/an-exciting-opportunity/40-clive.mp3, ms: 910 }
      - { cut: jane }
      - { speaker: jane, text: "I'd quite like to know that myself.", mood: amused, perform: "[dry, almost to herself] I'd quite like to know that myself.", audio: /awarebyte/voices/an-exciting-opportunity/41-jane.mp3, ms: 2180 }
      - { cut: none }
      - { camera: technical-desks }
      - { move: clive, to: clive-desk, speed: 1.3 }
      - { action: "Clive crosses the office with his coat still on, and sits down at his own desk, beside Viktor. He doesn't take the laptop yet.", by: clive, wait: false }
      - pause: 2200
      - show: notice
        alt: "Viktor's screen. No connection. Trying again."
        title: "Parley Rooms"
        heading: "No connection"
        body: ["Trying again…"]
      - pause: 2200
      - show: none
      - { react: clive, mood: tired }
      - { cut: [viktor, clive] }
      - { speaker: viktor, text: "Clive. The Wi-Fi is down.", mood: neutral, perform: "[irritated, not turning round] Clive. The Wi-Fi is down.", audio: /awarebyte/voices/an-exciting-opportunity/42-viktor.mp3, ms: 2560 }
      - { speaker: clive, text: "Is it.", mood: tired, perform: "[a breath, giving nothing away] Is it.", audio: /awarebyte/voices/an-exciting-opportunity/43-clive.mp3, ms: 1370 }
      - { speaker: viktor, text: "It was working a minute ago.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/44-viktor.mp3, ms: 1590 }
      - { speaker: clive, text: "Never had a problem with it before.", mood: tired, perform: "[perfectly straight] Never had a problem with it before.", audio: /awarebyte/voices/an-exciting-opportunity/45-clive.mp3, ms: 1780 }
      - { react: clive, mood: sceptical }
      - { cut: clive }
      - { action: "Viktor glares at the ceiling, where the Wi-Fi lives. Clive looks at Jane.", by: clive, wait: false }
      - pause: 1400
      - { cut: jane }
      - { hold_mug: jane, empty: true }
      - { action: "Jane puts her tea down.", by: jane, wait: false }
      - pause: 1100

  # The strongest scene. Keep every pause
  - id: define-installed
    name: "Define installed"
    room: viktor-desk
    light: dawn
    cast: { jane: viktor-front, kay: away, barbara: away, alan: away }
    objects: { certificate: by-printer }
    camera: { size: medium, of: [viktor, jane] }
    dialogue:
      - { speaker: jane, text: "Morning, Viktor.", perform: "[ordinary, friendly] Morning, Viktor.", audio: /awarebyte/voices/an-exciting-opportunity/46-jane.mp3, ms: 870 }
      - { cut: viktor }
      - { speaker: viktor, text: "Jane.", perform: "[guarded] Jane.", audio: /awarebyte/voices/an-exciting-opportunity/47-viktor.mp3, ms: 790 }
      - pause: 1200
      - { speaker: viktor, text: "The dentist was cancelled.", mood: deadpan, perform: "[unprompted, level] The dentist was cancelled.", audio: /awarebyte/voices/an-exciting-opportunity/48-viktor.mp3, ms: 1460 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Have you installed anything this morning?", mood: neutral, perform: "[level, no accusation in it] Have you installed anything this morning?", audio: /awarebyte/voices/an-exciting-opportunity/49-jane.mp3, ms: 2340 }
      - { cut: viktor }
      - { speaker: viktor, text: "No.", mood: neutral, perform: "[too quickly] No.", audio: /awarebyte/voices/an-exciting-opportunity/50-viktor.mp3, ms: 390 }
      - { cut: jane }
      - pause: 1200
      - { cut: viktor, frame: near }
      - { action: "A long pause. Viktor straightens the duck. Jane waits, which she is very good at.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "Define installed.", mood: deadpan, perform: "[after a long pause, level] Define installed.", audio: /awarebyte/voices/an-exciting-opportunity/51-viktor.mp3, ms: 1610 }
      - { cut: none }
      - { camera: { size: medium, of: [viktor, jane] } }
      - { sound: step }
      - { action: "Jane slowly pulls up a chair.", by: jane, wait: false }
      - pause: 2200
      - { cut: viktor }
      - { speaker: viktor, text: "Is this conversation confidential?", mood: neutral, perform: "[quietly] Is this conversation confidential?", audio: /awarebyte/voices/an-exciting-opportunity/52-viktor.mp3, ms: 2080 }
      - { cut: jane }
      - { speaker: jane, text: "I'm considerably more interested in what's running on your laptop than where you're planning to work.", mood: fond, perform: "[calm, dry, and kind underneath] I'm considerably more interested in what's running on your laptop than where you're planning to work.", audio: /awarebyte/voices/an-exciting-opportunity/53-jane.mp3, ms: 5100 }
      - { cut: viktor, frame: near }
      - pause: 1200
      - { react: clive, mood: tired }
      - { cut: clive }
      - { action: "Clive has become extremely interested in his own screen.", by: clive, wait: false }
      - pause: 1500
      - { cut: [viktor, jane] }
      - { speaker: viktor, text: "There was an interview. A recruiter, on Lanyard. The video failed, and she sent a program to repair it. I opened it. Then she left.", mood: neutral, perform: "[plainly, getting it over with] There was an interview. A recruiter, on Lanyard. The video failed, and she sent a program to repair it. I opened it. Then she left.", audio: /awarebyte/voices/an-exciting-opportunity/54-viktor.mp3, ms: 7920 }
      - { speaker: jane, text: "I can see it arrive at three minutes past, and you open it at four. I can't see the conversation. What did she ask you to do?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/55-jane.mp3, ms: 7660 }
      - { speaker: viktor, text: "To download it, and to open it. A panel was four minutes away. For some time.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/56-viktor.mp3, ms: 4800 }
      - { speaker: jane, text: "Thank you. That's the part I couldn't see.", mood: keen, perform: "[warm, meaning it] Thank you. That's the part I couldn't see.", audio: /awarebyte/voices/an-exciting-opportunity/57-jane.mp3, ms: 2960 }
      - { cut: viktor }
      - { speaker: viktor, text: "The browser warned me. I knew what it meant.", mood: neutral, perform: "[quieter, cross with himself] The browser warned me. I knew what it meant.", audio: /awarebyte/voices/an-exciting-opportunity/58-viktor.mp3, ms: 2750 }
      - { cut: jane }
      - { speaker: jane, text: "I know you did. It wasn't aimed at what you know.", mood: fond, perform: "[gently] I know you did. It wasn't aimed at what you know.", audio: /awarebyte/voices/an-exciting-opportunity/59-jane.mp3, ms: 3230 }
      - { cut: clive }
      - { speaker: clive, text: "What did she say? To get you to open it.", mood: tired, perform: "[gently curious] What did she say? To get you to open it.", audio: /awarebyte/voices/an-exciting-opportunity/60-clive.mp3, ms: 2710 }
      - { cut: viktor }
      - { speaker: viktor, text: "That most candidates at my level already had it.", mood: neutral, perform: "[reluctant] That most candidates at my level already had it.", audio: /awarebyte/voices/an-exciting-opportunity/61-viktor.mp3, ms: 3070 }
      - { cut: clive, frame: near }
      - pause: 700
      - { speaker: clive, text: "That'd do it.", mood: tired, perform: "[a breath out, with sympathy] That'd do it.", audio: /awarebyte/voices/an-exciting-opportunity/62-clive.mp3, ms: 2200 }
      - pause: 1000
      # It lands. No music, nothing hurried
      - { cut: viktor }
      - { speaker: viktor, text: "Did they get anything?", mood: neutral, perform: "[quietly, the first time he has thought it] Did they get anything?", audio: /awarebyte/voices/an-exciting-opportunity/63-viktor.mp3, ms: 1600 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "I don't know yet.", mood: concerned, perform: "[honest, steady] I don't know yet.", audio: /awarebyte/voices/an-exciting-opportunity/64-jane.mp3, ms: 1400 }
      - { cut: viktor }
      - { speaker: viktor, text: "But you stopped it.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/65-viktor.mp3, ms: 1150 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "We stopped it running. That's different.", mood: concerned, perform: "[gently, not softening it] We stopped it running. That's different.", audio: /awarebyte/voices/an-exciting-opportunity/66-jane.mp3, ms: 2890 }
      - { cut: viktor, frame: near }
      - { action: "Viktor looks at his laptop.", by: viktor, wait: false }
      - pause: 2600
      - { speaker: viktor, text: "Right.", mood: neutral, perform: "[very quietly] Right.", audio: /awarebyte/voices/an-exciting-opportunity/67-viktor.mp3, ms: 680 }
      - pause: 2800

  # Containment has happened. Now the investigation, the repairs, and getting him back to work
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
      - { action: "Clive has collected Viktor's laptop, closed. He comes back from his shelf with an older one. It is very large.", by: clive, wait: false }
      - pause: 2000
      - { react: clive, mood: tired }
      - { cut: [clive, viktor] }
      - { speaker: clive, text: "Jane takes a copy, then I wipe it. Have this. It's the 2019.", mood: tired, perform: "[practical] Jane takes a copy, then I wipe it. Have this. It's the 2019.", audio: /awarebyte/voices/an-exciting-opportunity/68-clive.mp3, ms: 4840 }
      - { react: viktor, mood: deadpan }
      - pause: 900
      - { speaker: clive, text: "It was built to last.", mood: sceptical, perform: "[entirely serious] It was built to last.", audio: /awarebyte/voices/an-exciting-opportunity/69-clive.mp3, ms: 1710 }
      - { cut: jane }
      - { speaker: jane, text: "Right. What we know. The alert caught it starting, at four minutes past. I stopped it and cut the laptop off a minute later.", mood: neutral, perform: "[businesslike, steady] Right. What we know. The alert caught it starting, at four minutes past. I stopped it and cut the laptop off a minute later.", audio: /awarebyte/voices/an-exciting-opportunity/70-jane.mp3, ms: 7570 }
      - { speaker: jane, text: "In between, it went through what your browser keeps, and it tried to ring home.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/71-jane.mp3, ms: 4300 }
      - { cut: viktor }
      - { speaker: viktor, text: "There are no passwords in my browser. They are in the password manager.", mood: neutral, perform: "[precise, a little defensive] There are no passwords in my browser. They are in the password manager.", audio: /awarebyte/voices/an-exciting-opportunity/72-viktor.mp3, ms: 4070 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "That helps. But you were signed in, and the browser remembers that too. Something running as you can borrow it.", mood: concerned, audio: /awarebyte/voices/an-exciting-opportunity/73-jane.mp3, ms: 6510 }
      - { speaker: jane, text: "So I've signed you out of everything, everywhere, and you'll choose a new password. That's done.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/74-jane.mp3, ms: 5610 }
      - { speaker: jane, text: "So far, I can't find a sign-in that wasn't you, or anything that looks like files leaving. That's so far. I'll keep looking for a few days.", mood: neutral, perform: "[careful, exact] So far, I can't find a sign-in that wasn't you, or anything that looks like files leaving. That's so far. I'll keep looking for a few days.", audio: /awarebyte/voices/an-exciting-opportunity/75-jane.mp3, ms: 9230 }
      - { cut: viktor, frame: near }
      - pause: 1100
      - { speaker: viktor, text: "She knew how long I have been here. She knew about the tools.", mood: neutral, perform: "[quietly, the part that stings] She knew how long I have been here. She knew about the tools.", audio: /awarebyte/voices/an-exciting-opportunity/76-viktor.mp3, ms: 3800 }
      - { cut: [jane, viktor] }
      - { speaker: jane, text: "It's on your profile. They read it properly. That's the one part they did properly.", mood: concerned, perform: "It's on your profile. They read it properly. [dry] That's the one part they did properly.", audio: /awarebyte/voices/an-exciting-opportunity/77-jane.mp3, ms: 5110 }
      - { speaker: jane, text: "It was written for you. Mine would've been different.", mood: neutral, perform: "[plainly] It was written for you. Mine would've been different.", audio: /awarebyte/voices/an-exciting-opportunity/78-jane.mp3, ms: 2970 }
      - { speaker: viktor, text: "What would yours say?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/79-viktor.mp3, ms: 1030 }
      - { speaker: jane, text: "\"Somebody's read your documentation.\"", mood: neutral, perform: "[deadpan, still working] Somebody's read your documentation.", audio: /awarebyte/voices/an-exciting-opportunity/80-jane.mp3, ms: 2430 }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { action: "Viktor breathes out through his nose. It is nearly a laugh.", by: viktor, wait: false }
      - pause: 1400
      - { speaker: viktor, text: "Kay told me to ring the practice. Not the number in the message.", mood: deadpan, perform: "[dry] Kay told me to ring the practice. Not the number in the message.", audio: /awarebyte/voices/an-exciting-opportunity/81-viktor.mp3, ms: 3410 }
      - { cut: jane }
      - { speaker: jane, text: "The dentist?", mood: curious, perform: "[puzzled] The dentist?", audio: /awarebyte/voices/an-exciting-opportunity/82-jane.mp3, ms: 1280 }
      - { cut: viktor }
      - { speaker: viktor, text: "It generalises.", mood: deadpan, perform: "[deadpan] It generalises.", audio: /awarebyte/voices/an-exciting-opportunity/83-viktor.mp3, ms: 1200 }
      - { cut: none }
      - { camera: security-door }
      - pause: 1000
      - { camera: { size: close, of: [viktor, jane] } }
      - { cut: viktor }
      - { speaker: viktor, text: "I should have knocked. At four minutes past.", mood: neutral, perform: "[quietly] I should have knocked. At four minutes past.", audio: /awarebyte/voices/an-exciting-opportunity/84-viktor.mp3, ms: 2580 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "You thought you'd have to say why you were here. You wouldn't, to start with. \"I've run something I shouldn't have\" is enough. I'll ask for the rest as I need it.", mood: fond, perform: "[gently, then matter-of-fact] You thought you'd have to say why you were here. You wouldn't, to start with. I've run something I shouldn't have, is enough. I'll ask for the rest as I need it.", audio: /awarebyte/voices/an-exciting-opportunity/85-jane.mp3, ms: 8440 }
      - { cut: viktor, frame: near }
      - { action: "He looks at her. She has already gone back to her screen.", by: viktor, wait: false }
      - pause: 1500
      - { cut: none }
      - { camera: { size: medium, of: [viktor, jane, clive] } }
      - { hold_mug: jane }
      - { action: "Jane picks up her tea. It has gone cold. She drinks it anyway.", by: jane, wait: false }
      - pause: 1800
      - { react: clive, mood: tired }
      - { cut: clive }
      - { speaker: clive, text: "How much were they offering?", mood: tired, perform: "[leaning in, low, can't help himself] How much were they offering?", audio: /awarebyte/voices/an-exciting-opportunity/86-clive.mp3, ms: 1650 }
      - { cut: [viktor, clive] }
      - { action: "Viktor looks round the empty office. He leans across and says it very quietly. We don't hear it.", by: viktor, wait: false }
      - pause: 2600
      - { cut: clive, frame: near }
      - pause: 2400
      - { speaker: clive, text: "Blinking heck. Are they still recruiting?", mood: sceptical, perform: "[after a long silence, quietly stunned, then entirely serious] Blinking heck. Are they still recruiting?", audio: /awarebyte/voices/an-exciting-opportunity/87-clive.mp3, ms: 3000 }
      - pause: 1500

  # AFTER THE CREDITS. For people who stayed. Nothing is explained
  - id: complications
    name: "After the credits"
    after: true
    room: kay-desk
    light: morning
    cast: { kay: door }
    objects: { certificate: by-printer, it-shelf: laptop-issued }
    camera: kay-desk
    dialogue:
      - { caption: "Wednesday morning. 09:04.", wait: false }
      - { sound: open }
      - { move: kay, to: kay-desk }
      - { action: "Kay arrives with her handbag and a coffee. Viktor is at his desk, behind a very large, older laptop.", by: kay, wait: false }
      - pause: 2200
      - { camera: { size: close, of: [kay] } }
      - { speaker: kay, text: "Morning, lovely. How did you get on at the dentist?", mood: happy, perform: "[bright, and really wanting to know] Morning, lovely. How did you get on at the dentist?", audio: /awarebyte/voices/an-exciting-opportunity/88-kay.mp3, ms: 3070 }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "Viktor looks down at the replacement laptop.", by: viktor, wait: false }
      - pause: 3400
      - { speaker: viktor, text: "There were complications.", mood: deadpan, perform: "[after a long pause, level] There were complications.", audio: /awarebyte/voices/an-exciting-opportunity/89-viktor.mp3, ms: 2970 }
      - pause: 1800

decisions:
  install:
    ask: "The interviewer says Viktor's video isn't working, and asks him to download and open a small program to carry on. The panel join in two minutes. What should he do?"
    answers:
      - text: "Keep it and open it. It's the interviewer's own software, and there's no time to ask."
        feedback: "It's what most people would do with two minutes and a good impression to protect. But the hurry is the method. Nobody running a real interview loses a good candidate over a rearranged call."
        then:
          - { speaker: clive, text: "Four minutes. It's always four minutes.", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/90-clive.mp3, ms: 3520 }
      - text: "Say he can't run anything he's been sent, offer to carry on in the browser or by phone, and check the company himself before the next call."
        correct: true
        feedback: "Yes. It costs one slightly awkward sentence. A real employer will say \"of course\". And if they vanish when you say no, you've found out what the interview was for."
      - text: "Stop, and open it on his own laptop at home that evening."
        feedback: "Better for Doe Corp: his work accounts wouldn't be on it. But a personal device doesn't make an unsafe download safe. He'd still be running a stranger's program, with his own email, bank and photographs behind it."
        then:
          - { speaker: viktor, text: "It is in eleven pieces.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/91-viktor.mp3, ms: 2040 }
          - { speaker: jane, text: "Then it's had a lucky escape.", mood: amused, audio: /awarebyte/voices/an-exciting-opportunity/92-jane.mp3, ms: 1810 }

takeaways:
  - { word: "Verify", text: "Check recruitment approaches through independently sourced company contact details." }
  - { word: "Pause", text: "Never let interview pressure persuade you to run unfamiliar software. Using a personal device does not make an unsafe download safe." }
  - { word: "Report", text: "If something goes wrong, contact your security team immediately. You don't need to have all the answers first." }

summary:
  happened: "A recruiter approached Viktor with a job that suited him exactly. In the interview the video seemed to fail, and he was sent a program to fix it, with a panel a few minutes away. He downloaded it, opened it on his work laptop, and the recruiter vanished. Security's alert caught it starting. Jane stopped it and cut the laptop off a minute later, and the investigation is still going on."
  matters: "The message was written from what his profile says about him, so it didn't look like a scam. And because he was at an interview, saying what had happened meant admitting where he was. That hesitation is what an attacker is counting on. The company she named was real. Its own website had no such job, and a warning about people pretending to recruit for it."
  do:
    - "Verify. Check recruitment approaches through independently sourced company contact details."
    - "Pause. Never let interview pressure persuade you to run unfamiliar software. Using a personal device does not make an unsafe download safe."
    - "Report. If something goes wrong, contact your security team immediately. You don't need to have all the answers first."

behind:
  intro: "Optional, and a bit more technical. The story is made up, and nothing in it has been tested in my lab."
  terms:
    - { name: "Social engineering", about: "Getting a person to do something, instead of breaking the technology. Here it's flattery, a clock and a small embarrassment. The interview is the pretext, and everything the recruiter knew was on Viktor's public profile." }
    - { name: "Downloading and opening", about: "Saving a file and running it are two different things. Pressing Keep put the program in Viktor's downloads. Nothing happened until he opened it, a minute later, and that's the moment the alert records." }
    - { name: "Detection", about: "Software on the laptop reports what programs are doing. It's how Jane knew something had started before anybody told her. It doesn't catch everything, and it didn't stop this one starting." }
    - { name: "Containment", about: "Jane stops the program and cuts the laptop off from the network, while her own tools can still reach it. That stops things getting worse. It doesn't undo the minute it had." }
    - { name: "Investigation", about: "Working out what it reached: the laptop's own record, a copy of the laptop, the sign-in logs, and what Viktor could tell her about the conversation, which no log holds. It goes on for days, and \"nothing found so far\" isn't the same as \"nothing happened\"." }
    - { name: "Remediation", about: "Closing what might have been opened. Viktor is signed out everywhere and chooses a new password, and the laptop is wiped and rebuilt, not cleaned." }
    - { name: "Recovery", about: "Getting him back to work safely: a replacement laptop now, his own back once it's rebuilt, and somebody still watching his account." }
    - { name: "Signed-in sessions", about: "A password manager keeps passwords out of the browser, which helps. But while you're signed in, the browser holds proof of that, and a program running as you may be able to copy it. That's why Jane ends his sessions as well as changing the password. A password manager is worth having, and it doesn't protect against a program you've run yourself." }
  note: "Lanyard, Northmere Search, Halvering Group, Parley and the endpoint screen are invented. Real warnings and real tools are worded differently."
---

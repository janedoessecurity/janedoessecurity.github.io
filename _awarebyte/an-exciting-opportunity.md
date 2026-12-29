---
# DRAFT, not published. The copy in the blog's _awarebyte/ must stay the same as this one.
# Third version, 29 December 2026, from the user's third brief: no dentist, Viktor simply comes in early; the lure is a coding assessment, not a video fault;
# one timeline (Tuesday afternoon, then Wednesday 07:45 to 08:40); the question asks for advice and the story then shows what Viktor did.
# Never filmed in Jane's Office: her scenes are at the Security door, as the user confirmed for this episode.
title: "An Exciting Opportunity"
status: draft
number: 7
topic: "Fake recruiters"
duration: 9              # 8.6 minutes with the recordings, by the site check
teaser: "Viktor receives an offer that's rather difficult to refuse."   # shown above the player in place of the topic, so the story isn't given away
description: "Viktor receives an offer that's rather difficult to refuse."
objective: "Understand how a job interview can be a way in, and why telling Security at once matters more than why you were there."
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
  # COLD OPEN. Tuesday afternoon. Two things arrive within a minute of each other, and nobody explains the joke
  - id: somebody-has-noticed
    name: "Somebody has finally noticed"
    cold: true
    room: technical-desks
    light: afternoon
    objects: { certificate: by-printer }
    camera: office
    dialogue:
      - { caption: "Tuesday afternoon.", wait: false }
      - { speaker: alan, text: "Quick huddle tomorrow at two, dream team. In person. Bring energy.", mood: pitch, perform: "[bright, to the whole room] Quick huddle tomorrow at two, dream team. In person. Bring energy.", audio: /awarebyte/voices/an-exciting-opportunity/01-alan.mp3, ms: 4420 }
      - { camera: { size: medium, of: [viktor, clive] } }
      - show: notice
        alt: "Viktor's calendar for Wednesday. Stand-up at half past nine. Stand-up follow-up at ten. Alignment at eleven. Huddle preparation at one. And, new, a quick huddle at two."
        title: "Calendar"
        heading: "Wednesday"
        rows: [["09:30", "Stand-up"], ["10:00", "Stand-up follow-up"], ["11:00", "Alignment"], ["13:00", "Huddle preparation"], ["14:00", "Quick huddle (new)"]]
      - pause: 3200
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
      - { action: "Viktor reads it. Then, quietly, he closes his calendar.", by: viktor, wait: false }
      - pause: 2000
      - { react: clive, mood: tired }
      - { cut: clive }
      - pause: 800
      - { react: kay, mood: happy }
      - { cut: kay }
      - pause: 800
      - { cut: viktor, frame: near }
      - { action: "Nobody is watching. He adjusts his glasses, straightens the rubber duck, catches himself in the dark second monitor, and sits up very slightly.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "Well. Somebody has finally noticed.", mood: amused, perform: "[quietly, to himself, pleased and hiding it] Well. Somebody has finally noticed.", audio: /awarebyte/voices/an-exciting-opportunity/02-viktor.mp3, ms: 3310 }
      - { cut: [viktor, clive] }
      - { speaker: clive, text: "Noticed what?", mood: tired, perform: "[not looking up, mild] Noticed what?", audio: /awarebyte/voices/an-exciting-opportunity/03-clive.mp3, ms: 2490 }
      - { react: viktor, mood: deadpan }
      - pause: 1000
      - { speaker: viktor, text: "The printer. It is out of paper.", mood: deadpan, perform: "[a beat too late, level] The printer. It is out of paper.", audio: /awarebyte/voices/an-exciting-opportunity/04-viktor.mp3, ms: 2380 }
      - { speaker: clive, text: "I filled it this morning.", mood: sceptical, perform: "[a weary breath] I filled it this morning.", audio: /awarebyte/voices/an-exciting-opportunity/05-clive.mp3, ms: 2250 }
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
          - { from: imogen, text: "Wonderful. Tomorrow at 08:00, before your day starts?" }
          - { from: viktor, text: "08:00." }
      - pause: 3400
      - show: none

  # Nobody is asked for an excuse, so nobody gives one. He is early, and so is she
  - id: the-early-start
    name: "The early start"
    room: security-door
    light: dawn
    cast: { viktor: way-out, jane: kettle, kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: office
    dialogue:
      - { caption: "Wednesday. 07:45.", wait: false }
      - { action: "The office is empty. Rain on the windows. The clock on the wall says a quarter to eight, and the only light is the one under the Security door.", wait: false }
      - pause: 2600
      - { sound: open }
      - { move: viktor, to: door }
      - { action: "Viktor comes in, shakes his umbrella once, and looks round an office he expects to have to himself.", by: viktor, wait: false }
      - pause: 1800
      - { sound: mug }
      - { hold_mug: jane }
      - { move: jane, to: security-door }
      - { action: "Jane crosses from the kettle with her tea. Viktor stops.", by: jane, wait: false }
      - pause: 1200
      - { cut: jane }
      - { speaker: jane, text: "You're in early.", mood: neutral, perform: "[mild, passing] You're in early.", audio: /awarebyte/voices/an-exciting-opportunity/06-jane.mp3, ms: 1120 }
      - { cut: viktor }
      - { speaker: viktor, text: "So are you.", mood: neutral, perform: "[a fraction too quickly] So are you.", audio: /awarebyte/voices/an-exciting-opportunity/07-viktor.mp3, ms: 1430 }
      - { cut: jane }
      - { speaker: jane, text: "I'm always in early.", mood: amused, perform: "[plainly] I'm always in early.", audio: /awarebyte/voices/an-exciting-opportunity/08-jane.mp3, ms: 1450 }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { speaker: viktor, text: "Yes. I had forgotten.", mood: deadpan, perform: "[after a pause, level] Yes. I had forgotten.", audio: /awarebyte/voices/an-exciting-opportunity/09-viktor.mp3, ms: 2310 }
      - pause: 1800
      - { cut: none }
      - { camera: security-door }
      - { move: jane, to: jane-desk }
      - { sound: close }
      - { action: "Jane goes into her office. The door closes. She has no reason to think anything of it.", by: jane, wait: false }
      - pause: 1800
      - { camera: viktor-desk }
      - { move: viktor, to: viktor-desk }
      - { action: "Viktor sits down more quietly than usual. He checks that the Security door is shut, straightens his collar in the dark monitor, and puts on his headphones. Two minutes to eight.", by: viktor, wait: false }
      - pause: 3000

  # The flattery is true, which is why it works. Then the clock starts
  - id: the-interview
    name: "The interview"
    room: viktor-desk
    light: dawn
    cast: { kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: viktor-desk
    dialogue:
      - show: notice
        alt: "A video call on Viktor's laptop, in a program called Parley Rooms. Halvering Group: first conversation. One other person is in the room: Imogen Vale, of Northmere Search. The time is eight o'clock."
        title: "Parley Rooms"
        heading: "Halvering Group: first conversation"
        rows: [["In the room", "Imogen Vale, Northmere Search"], ["Time", "08:00"]]
      - pause: 2200
      - show: none
      - { camera: { size: close, of: [viktor] } }
      - { speaker: imogen, text: "Viktor. Thank you for making the time. I know it's early.", perform: "[warm, unhurried] Viktor. Thank you for making the time. I know it's early.", audio: /awarebyte/voices/an-exciting-opportunity/10-imogen.mp3, ms: 3830 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is convenient.", perform: "[low, careful not to be overheard] It is convenient.", audio: /awarebyte/voices/an-exciting-opportunity/11-viktor.mp3, ms: 1720 }
      - { cut: none }
      - { speaker: imogen, text: "I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", perform: "[admiring, sincere] I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", audio: /awarebyte/voices/an-exciting-opportunity/12-imogen.mp3, ms: 9080 }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { speaker: viktor, text: "I have some idea.", mood: amused, perform: "[dry, and very pleased] I have some idea.", audio: /awarebyte/voices/an-exciting-opportunity/13-viktor.mp3, ms: 1470 }
      - { action: "One corner of his mouth moves. Nobody is in the room to see it.", by: viktor, wait: false }
      - pause: 1500
      - { cut: none }
      - { speaker: imogen, text: "Halvering want somebody who builds things that last. Principal level, fully remote. And they've asked me not to waste your time on the salary, so I've put it in the chat.", audio: /awarebyte/voices/an-exciting-opportunity/14-imogen.mp3, ms: 9970 }
      - { sound: mail }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "A message arrives. Viktor reads the figure. One eyebrow goes up, and stays up.", by: viktor, wait: false }
      - pause: 2400
      - { speaker: viktor, text: "That is optimistic.", mood: deadpan, perform: "[after a pause, controlled] That is optimistic.", audio: /awarebyte/voices/an-exciting-opportunity/15-viktor.mp3, ms: 1340 }
      - { cut: none }
      - { speaker: imogen, text: "It's approved. Now, the panel join us at ten past, and they like to begin with something practical. It's a small project with a fault in it. You run it, see where it falls over, and talk them through it.", perform: "[easily] It's approved. Now, the panel join us at ten past, and they like to begin with something practical. It's a small project with a fault in it. You run it, see where it falls over, and talk them through it.", audio: /awarebyte/voices/an-exciting-opportunity/16-imogen.mp3, ms: 11420 }
      - { sound: mail }
      - show: chat
        title: "Parley Rooms: chat"
        me: viktor
        lines:
          - { from: imogen, text: "Halvering practical. Download it, run it, find the fault." }
          - { from: imogen, text: "Panel joining at 08:10." }
      - pause: 3000
      - show: none
      - { sound: click }
      - show: notice
        alt: "Viktor has downloaded the project. It is saved in his downloads at four minutes past eight. It has not been opened or run."
        title: "Downloads"
        heading: "halvering-practical"
        body: ["Saved to Downloads at 08:04.", "Not opened. Not run."]
      - pause: 2600
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "I would normally read it first.", mood: neutral, perform: "[careful] I would normally read it first.", audio: /awarebyte/voices/an-exciting-opportunity/17-viktor.mp3, ms: 2090 }
      - { cut: none }
      - { speaker: imogen, text: "Of course. Most people at your level just run it and see. But do take your time. They join in six minutes.", perform: "[a small, kind laugh] Of course. Most people at your level just run it and see. But do take your time. They join in six minutes.", audio: /awarebyte/voices/an-exciting-opportunity/18-imogen.mp3, ms: 7470 }
      - { cut: viktor }
      - { speaker: viktor, text: "This is a work laptop.", mood: neutral, perform: "[hesitating] This is a work laptop.", audio: /awarebyte/voices/an-exciting-opportunity/19-viktor.mp3, ms: 1840 }
      - { cut: none }
      - { speaker: imogen, text: "Oh, I see. If you need to ask your IT department first, I can find the panel another slot. It may be a few weeks.", perform: "[kindly, as if to somebody junior] Oh, I see. If you need to ask your IT department first, I can find the panel another slot. It may be a few weeks.", audio: /awarebyte/voices/an-exciting-opportunity/20-imogen.mp3, ms: 8450 }
      - { camera: security-door }
      - { action: "Viktor looks at the Security door, and the light under it. Then at the clock. Then he straightens the rubber duck. The cursor has not moved.", by: viktor, wait: false }
      - pause: 3400
      - { camera: { size: closer, of: [viktor] } }
      - pause: 800
      - decision: assessment
      - { cut: viktor, frame: near }
      - pause: 1600
      - { action: "Viktor adjusts his glasses. The cursor moves.", by: viktor, wait: false }
      - pause: 2200
      - { sound: click }
      - show: notice
        alt: "Viktor has run the project, at five minutes past eight. A plain window says: halvering-practical. Running. Fetching what it needs."
        title: "halvering-practical"
        heading: "Running…"
        body: ["Started at 08:05.", "Fetching what it needs."]
      - pause: 2600
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "It is running.", mood: neutral, perform: "[brisk, a little proud] It is running.", audio: /awarebyte/voices/an-exciting-opportunity/21-viktor.mp3, ms: 750 }
      - { cut: none }
      - { speaker: imogen, text: "Lovely. Tell me what you see.", perform: "[pleased, light] Lovely. Tell me what you see.", audio: /awarebyte/voices/an-exciting-opportunity/22-imogen.mp3, ms: 2490 }
      - { cut: viktor, frame: near }
      - pause: 1800
      - { speaker: viktor, text: "Nothing. It does nothing at all.", mood: deadpan, perform: "[puzzled, level] Nothing. It does nothing at all.", audio: /awarebyte/voices/an-exciting-opportunity/23-viktor.mp3, ms: 2020 }
      - pause: 1800

  # At the Security door. Nobody sees in. Stopping it and cutting the laptop off are two separate things
  - id: something-isnt-right
    name: "Something isn't right"
    room: security-door
    light: dawn
    cast: { kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: security-door
    dialogue:
      - { sound: mug }
      - { action: "The Security door, closed, with warm lamplight under it. Behind it, a spoon goes round a mug. It is very peaceful.", wait: false }
      - pause: 3400
      - { sound: sting }
      - { action: "A soft chime. The spoon stops.", wait: false }
      - pause: 2000
      - show: notice
        alt: "An alert from Doe Corp's endpoint protection, at six minutes past eight: unusual activity after a program was run. The device is LAP-07 and the user is viktor. At 08:04, halvering-practical was downloaded from outside Doe Corp. At 08:05, viktor ran it. At 08:05 it fetched and started a second program. At 08:06 that program is reading the browser's sign-in data and contacting an address first seen today. Status: still running, not contained. The buttons say Stop the program, Isolate the device and Look closer."
        title: "Doe Corp endpoint protection · 08:06"
        heading: "Unusual activity after a program was run"
        rows: [["Device", "LAP-07"], ["User", "viktor"], ["08:04", "halvering-practical downloaded from outside Doe Corp"], ["08:05", "Run by viktor"], ["08:05", "It fetched and started a second program"], ["08:06", "Reading the browser's sign-in data"], ["08:06", "Contacting an address first seen today"], ["Status", "Still running. Not contained"]]
        buttons: ["Stop the program", "Isolate the device", "Look closer"]
        tone: warning
      - pause: 6000
      - { sound: click }
      - show: notice
        alt: "Jane has pressed Stop the program. At 08:06 both programs were stopped by jane. The device is still on the network."
        title: "Doe Corp endpoint protection · 08:06"
        heading: "Programs stopped"
        rows: [["08:06", "Both programs stopped by jane"], ["Device", "LAP-07 is still on the network"]]
        buttons: ["Isolate the device", "Look closer"]
      - pause: 2800
      - { sound: click }
      - show: notice
        alt: "Jane has pressed Isolate the device. At 08:07 LAP-07 was isolated from the network by jane. Security tools can still reach it, and nothing else can. Status: contained, under investigation."
        title: "Doe Corp endpoint protection · 08:07"
        heading: "LAP-07 is isolated from the network"
        rows: [["08:07", "Device isolated by jane"], ["Status", "Contained. Under investigation"]]
        body: ["Security tools can still reach it. Nothing else can."]
      - pause: 3000
      - show: none
      - { camera: viktor-desk }
      - show: notice
        alt: "Viktor's screen. The call has gone. No connection. Trying again."
        title: "Parley Rooms"
        heading: "No connection"
        body: ["Trying again…"]
      - pause: 2200
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "Hello?", mood: neutral, perform: "[after a silence] Hello?", audio: /awarebyte/voices/an-exciting-opportunity/24-viktor.mp3, ms: 560 }
      - { sound: key }
      - { action: "Viktor presses the same key several times. He glares at the ceiling, where the Wi-Fi lives.", by: viktor, wait: false }
      - pause: 2000
      - { cut: none }
      - { camera: security-door }
      - { sound: open }
      - { hold_mug: jane }
      - { move: jane, to: security-door }
      - { action: "Jane comes out with her tea still in her hand, and stops. She knows which laptop. She doesn't yet know why.", by: jane, wait: false }
      - pause: 2600
      - { caption: "08:10.", wait: false }
      - { camera: office }
      - { sound: open }
      - { place: clive, to: way-out }
      - { move: clive, to: door }
      - { action: "Clive arrives in his coat, with a paper bag from the bakery.", by: clive, wait: false }
      - pause: 1600
      - { react: clive, mood: tired }
      - { cut: [clive, jane] }
      - { speaker: clive, text: "Morning.", mood: tired, perform: "[arriving, flat] Morning.", audio: /awarebyte/voices/an-exciting-opportunity/25-clive.mp3, ms: 710 }
      - { speaker: jane, text: "Clive, have we got a spare laptop?", mood: neutral, perform: "[calm, low] Clive, have we got a spare laptop?", audio: /awarebyte/voices/an-exciting-opportunity/26-jane.mp3, ms: 2610 }
      - { speaker: clive, text: "Depends who's asking.", mood: sceptical, perform: "[wary] Depends who's asking.", audio: /awarebyte/voices/an-exciting-opportunity/27-clive.mp3, ms: 1460 }
      - { speaker: jane, text: "Viktor.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/28-jane.mp3, ms: 650 }
      - { cut: clive }
      - { action: "Clive looks across the office.", by: clive, wait: false }
      - pause: 1400
      - { speaker: clive, text: "What's wrong with his?", mood: sceptical, perform: "[low] What's wrong with his?", audio: /awarebyte/voices/an-exciting-opportunity/29-clive.mp3, ms: 2250 }
      - { cut: jane }
      - { speaker: jane, text: "I've just isolated it.", mood: concerned, perform: "[quietly] I've just isolated it.", audio: /awarebyte/voices/an-exciting-opportunity/30-jane.mp3, ms: 1670 }
      - { cut: clive, frame: near }
      - { speaker: clive, text: "Ah.", mood: tired, perform: "[a long breath] Ah.", audio: /awarebyte/voices/an-exciting-opportunity/31-clive.mp3, ms: 870 }
      - pause: 1200
      - { cut: viktor }
      - { speaker: viktor, text: "Clive. The Wi-Fi is down.", mood: neutral, perform: "[irritated, calling across, not turning round] Clive. The Wi-Fi is down.", audio: /awarebyte/voices/an-exciting-opportunity/32-viktor.mp3, ms: 2310 }
      - { cut: clive }
      - { speaker: clive, text: "Yes. I've just heard.", mood: tired, perform: "[perfectly straight] Yes. I've just heard.", audio: /awarebyte/voices/an-exciting-opportunity/33-clive.mp3, ms: 1730 }
      - pause: 2000
      - { cut: none }
      - { camera: technical-desks }
      - { move: clive, to: it-shelf, speed: 1.2 }
      - { action: "Clive puts his breakfast down on his desk, still in its bag, and goes to look along his shelf.", by: clive, wait: false }
      - pause: 2000

  # The strongest scene. Keep every pause. Jane learns about the interview here, and not before
  - id: define-unusual
    name: "Define unusual"
    room: viktor-desk
    light: dawn
    cast: { jane: viktor-front, clive: it-shelf, kay: away, barbara: away, alan: away }
    objects: { certificate: by-printer }
    camera: { size: medium, of: [viktor, jane] }
    dialogue:
      - { speaker: jane, text: "Morning, Viktor.", perform: "[ordinary, friendly] Morning, Viktor.", audio: /awarebyte/voices/an-exciting-opportunity/34-jane.mp3, ms: 890 }
      - { cut: viktor }
      - { speaker: viktor, text: "Jane.", perform: "[guarded] Jane.", audio: /awarebyte/voices/an-exciting-opportunity/35-viktor.mp3, ms: 1180 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Have you run anything unusual this morning?", mood: neutral, perform: "[level, no accusation in it] Have you run anything unusual this morning?", audio: /awarebyte/voices/an-exciting-opportunity/36-jane.mp3, ms: 2730 }
      - { cut: viktor }
      - { speaker: viktor, text: "No.", mood: neutral, perform: "[too quickly] No.", audio: /awarebyte/voices/an-exciting-opportunity/37-viktor.mp3, ms: 520 }
      - { cut: jane }
      - pause: 1400
      - { cut: viktor, frame: near }
      - { action: "A long pause. Viktor straightens the rubber duck. Jane waits, which she is very good at.", by: viktor, wait: false }
      - pause: 2800
      - { speaker: viktor, text: "Define unusual.", mood: deadpan, perform: "[after a long pause, level] Define unusual.", audio: /awarebyte/voices/an-exciting-opportunity/38-viktor.mp3, ms: 2410 }
      - { cut: none }
      - { camera: { size: medium, of: [viktor, jane] } }
      - { sound: step }
      - { action: "Jane slowly pulls up a chair.", by: jane, wait: false }
      - pause: 2200
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Where did the file come from?", mood: curious, perform: "[simply] Where did the file come from?", audio: /awarebyte/voices/an-exciting-opportunity/39-jane.mp3, ms: 1650 }
      - { cut: viktor }
      - { speaker: viktor, text: "Is this conversation confidential?", mood: neutral, perform: "[quietly] Is this conversation confidential?", audio: /awarebyte/voices/an-exciting-opportunity/40-viktor.mp3, ms: 2300 }
      - { cut: none }
      - { camera: technical-desks }
      - { action: "Jane glances at Clive.", by: jane, wait: false }
      - pause: 1200
      - { speaker: jane, text: "Clive, how's that spare laptop coming along?", mood: neutral, perform: "[lightly, across the desks] Clive, how's that spare laptop coming along?", audio: /awarebyte/voices/an-exciting-opportunity/41-jane.mp3, ms: 2580 }
      - { speaker: clive, text: "It's in the stores. I may be some time.", mood: tired, perform: "[taking the hint, mild] It's in the stores. I may be some time.", audio: /awarebyte/voices/an-exciting-opportunity/42-clive.mp3, ms: 3220 }
      - { move: clive, to: way-out, leave: true, wait: false }
      - { sound: close }
      - pause: 2200
      - { camera: { size: close, of: [viktor, jane] } }
      - { cut: viktor }
      - { speaker: viktor, text: "I was participating in a technical assessment.", mood: neutral, perform: "[formally] I was participating in a technical assessment.", audio: /awarebyte/voices/an-exciting-opportunity/43-viktor.mp3, ms: 2810 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "For?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/44-jane.mp3, ms: 490 }
      - { cut: viktor, frame: near }
      - pause: 2200
      - { speaker: viktor, text: "Another company.", mood: deadpan, perform: "[it costs him] Another company.", audio: /awarebyte/voices/an-exciting-opportunity/45-viktor.mp3, ms: 2470 }
      - { cut: jane }
      - { speaker: jane, text: "Right.", mood: neutral, perform: "[evenly] Right.", audio: /awarebyte/voices/an-exciting-opportunity/46-jane.mp3, ms: 770 }
      - { cut: viktor }
      - { speaker: viktor, text: "I would prefer it if Alan didn't…", mood: neutral, perform: "[starting carefully] I would prefer it if Alan didn't-", audio: /awarebyte/voices/an-exciting-opportunity/47-viktor.mp3, ms: 3680 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Viktor. I'm considerably more interested in what you've just run than where you're planning to work.", mood: fond, perform: "[calm, dry, and kind underneath] Viktor. I'm considerably more interested in what you've just run than where you're planning to work.", audio: /awarebyte/voices/an-exciting-opportunity/48-jane.mp3, ms: 5550 }
      - { cut: viktor, frame: near }
      - { action: "Viktor's shoulders come down, very slightly.", by: viktor, wait: false }
      - pause: 1500
      - { cut: [viktor, jane] }
      - { speaker: jane, text: "I can see it arrive at four minutes past, and you run it at five. I can't see who sent it, or what they said to you.", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/49-jane.mp3, ms: 6840 }
      - { speaker: viktor, text: "A recruiter, on Lanyard, yesterday. This morning there was an interview, and a practical. A small project with a fault in it. I was to run it, and find the fault before the panel arrived.", mood: neutral, perform: "[plainly, getting it over with] A recruiter, on Lanyard, yesterday. This morning there was an interview, and a practical. A small project with a fault in it. I was to run it, and find the fault before the panel arrived.", audio: /awarebyte/voices/an-exciting-opportunity/50-viktor.mp3, ms: 11010 }
      - { speaker: jane, text: "And did you find it?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/51-jane.mp3, ms: 1440 }
      - { speaker: viktor, text: "It did nothing at all. I assumed that was the fault.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/52-viktor.mp3, ms: 3570 }
      - { speaker: jane, text: "It did quite a lot. Just not where you could see it.", mood: concerned, perform: "[gently] It did quite a lot. Just not where you could see it.", audio: /awarebyte/voices/an-exciting-opportunity/53-jane.mp3, ms: 3940 }
      - { speaker: jane, text: "Did she ask for anything else? A password, a code from your phone?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/54-jane.mp3, ms: 4160 }
      - { speaker: viktor, text: "No. Only that I run it.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/55-viktor.mp3, ms: 2100 }
      - { speaker: jane, text: "Thank you. That's the part I couldn't see.", mood: keen, perform: "[warm, meaning it] Thank you. That's the part I couldn't see.", audio: /awarebyte/voices/an-exciting-opportunity/56-jane.mp3, ms: 3000 }
      - pause: 1000
      # It lands. No music, nothing hurried
      - { cut: viktor }
      - { speaker: viktor, text: "Did they get anything?", mood: neutral, perform: "[quietly, the first time he has thought it] Did they get anything?", audio: /awarebyte/voices/an-exciting-opportunity/57-viktor.mp3, ms: 1710 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "I don't know yet.", mood: concerned, perform: "[honest, steady] I don't know yet.", audio: /awarebyte/voices/an-exciting-opportunity/58-jane.mp3, ms: 1390 }
      - { cut: viktor }
      - { speaker: viktor, text: "But you stopped it.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/59-viktor.mp3, ms: 1500 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "We stopped it running. That's different.", mood: concerned, perform: "[gently, not softening it] We stopped it running. That's different.", audio: /awarebyte/voices/an-exciting-opportunity/60-jane.mp3, ms: 2880 }
      - { cut: viktor, frame: near }
      - { speaker: viktor, text: "Right.", mood: neutral, perform: "[very quietly] Right.", audio: /awarebyte/voices/an-exciting-opportunity/61-viktor.mp3, ms: 1030 }
      - { action: "Viktor looks at his laptop.", by: viktor, wait: false }
      - pause: 2800
      - { speaker: viktor, text: "I have been doing this for nineteen years.", mood: neutral, perform: "[low, to the laptop] I have been doing this for nineteen years.", audio: /awarebyte/voices/an-exciting-opportunity/62-viktor.mp3, ms: 2820 }
      - { cut: jane }
      - { speaker: jane, text: "I know.", mood: neutral, perform: "[quietly] I know.", audio: /awarebyte/voices/an-exciting-opportunity/63-jane.mp3, ms: 1050 }
      - { cut: viktor }
      - { speaker: viktor, text: "I should have known better.", mood: neutral, perform: "[quieter still] I should have known better.", audio: /awarebyte/voices/an-exciting-opportunity/64-viktor.mp3, ms: 1740 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "They knew what mattered to you.", mood: concerned, perform: "[plainly, no comfort in the voice] They knew what mattered to you.", audio: /awarebyte/voices/an-exciting-opportunity/65-jane.mp3, ms: 3730 }
      - { cut: viktor, frame: near }
      - { action: "Viktor looks at her.", by: viktor, wait: false }
      - pause: 1600
      - { cut: jane }
      - { speaker: jane, text: "That's what they went after.", mood: concerned, perform: "[the same, steady] That's what they went after.", audio: /awarebyte/voices/an-exciting-opportunity/66-jane.mp3, ms: 1530 }
      - pause: 2600

  # Contained is not finished. The office fills up round them
  - id: the-aftermath
    name: "The aftermath"
    room: viktor-desk
    light: morning
    cast: { jane: viktor-front, clive: away, kay: way-out, barbara: away, alan: away }
    objects: { certificate: by-printer }
    camera: technical-desks
    dialogue:
      - { caption: "08:40.", wait: false }
      - { sound: open }
      - { move: kay, to: kay-desk, wait: false }
      - { action: "The office is starting to fill up. Kay arrives, and hangs up a wet coat. Viktor's laptop sits closed on his desk, where it will stay.", wait: false }
      - pause: 2600
      - { camera: { size: medium, of: [viktor, jane] } }
      - { cut: jane }
      - { speaker: jane, text: "Right. Where we are. I stopped it about a minute after it started, and your laptop's cut off from everything. It stays that way while I go through it.", mood: neutral, perform: "[businesslike, steady] Right. Where we are. I stopped it about a minute after it started, and your laptop's cut off from everything. It stays that way while I go through it.", audio: /awarebyte/voices/an-exciting-opportunity/67-jane.mp3, ms: 8330 }
      - { speaker: jane, text: "It was reading what your browser keeps. So I've signed you out everywhere, and you'll set a new password.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/68-jane.mp3, ms: 5880 }
      - { cut: viktor }
      - { speaker: viktor, text: "My passwords are in the password manager.", mood: neutral, perform: "[precise, a little defensive] My passwords are in the password manager.", audio: /awarebyte/voices/an-exciting-opportunity/69-viktor.mp3, ms: 2650 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Good. But you were already signed in, and the browser remembers that as well. Something running as you can borrow it.", mood: concerned, audio: /awarebyte/voices/an-exciting-opportunity/70-jane.mp3, ms: 6510 }
      - { speaker: jane, text: "So far, I can't find a sign-in that wasn't you, or anything of ours leaving. That's so far. I'm still looking, and I will be for a few days.", mood: neutral, perform: "[careful, exact] So far, I can't find a sign-in that wasn't you, or anything of ours leaving. That's so far. I'm still looking, and I will be for a few days.", audio: /awarebyte/voices/an-exciting-opportunity/71-jane.mp3, ms: 9480 }
      - { cut: viktor, frame: near }
      - pause: 1100
      - { speaker: viktor, text: "She knew how long I have been here. She knew about the tools.", mood: neutral, perform: "[quietly, the part that stings] She knew how long I have been here. She knew about the tools.", audio: /awarebyte/voices/an-exciting-opportunity/72-viktor.mp3, ms: 4100 }
      - { cut: [jane, viktor] }
      - { speaker: jane, text: "It's on your profile. They read it properly. That's the one part they did properly.", mood: concerned, perform: "It's on your profile. They read it properly. [dry] That's the one part they did properly.", audio: /awarebyte/voices/an-exciting-opportunity/73-jane.mp3, ms: 5130 }
      - { speaker: jane, text: "It was written for you. Mine would've been different.", mood: neutral, perform: "[plainly] It was written for you. Mine would've been different.", audio: /awarebyte/voices/an-exciting-opportunity/74-jane.mp3, ms: 2970 }
      - { speaker: viktor, text: "What would yours say?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/75-viktor.mp3, ms: 1500 }
      - { speaker: jane, text: "\"Somebody's read your documentation.\"", mood: neutral, perform: "[deadpan] Somebody's read your documentation.", audio: /awarebyte/voices/an-exciting-opportunity/76-jane.mp3, ms: 2260 }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { action: "Viktor breathes out through his nose. It is nearly a laugh.", by: viktor, wait: false }
      - pause: 1800
      - { speaker: viktor, text: "I should have knocked.", mood: neutral, perform: "[quietly] I should have knocked.", audio: /awarebyte/voices/an-exciting-opportunity/77-viktor.mp3, ms: 1440 }
      - { cut: none }
      - { camera: security-door }
      - { action: "Jane looks towards her door.", by: jane, wait: false }
      - pause: 1300
      - { camera: { size: close, of: [viktor, jane] } }
      - { cut: viktor }
      - { speaker: viktor, text: "When it happened.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/78-viktor.mp3, ms: 1290 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "You thought you'd have to explain why you were here.", mood: fond, perform: "[gently] You thought you'd have to explain why you were here.", audio: /awarebyte/voices/an-exciting-opportunity/79-jane.mp3, ms: 2720 }
      - { cut: viktor }
      - { speaker: viktor, text: "Yes.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/80-viktor.mp3, ms: 710 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "You could have started with \"I've run something I shouldn't have.\"", mood: neutral, perform: "[matter-of-fact] You could have started with: I've run something I shouldn't have.", audio: /awarebyte/voices/an-exciting-opportunity/81-jane.mp3, ms: 3400 }
      - pause: 1400
      - { speaker: jane, text: "That's enough to get us started.", mood: fond, perform: "[simply] That's enough to get us started.", audio: /awarebyte/voices/an-exciting-opportunity/82-jane.mp3, ms: 1570 }
      - { cut: none }
      - { camera: technical-desks }
      - { hold_mug: jane }
      - { action: "Jane picks up her tea. It has gone cold. She drinks it anyway, and takes it back to her office.", by: jane, wait: false }
      - { move: jane, to: jane-desk, wait: false }
      - pause: 2400
      - { sound: open }
      - { place: barbara, to: way-out }
      - { move: barbara, to: barbara-desk, wait: false }
      - { place: clive, to: way-out }
      - { object: it-shelf, state: laptop-issued }
      - { move: clive, to: clive-desk }
      - { action: "Barbara arrives. Behind her comes Clive, carrying a laptop with both arms. It is very thick.", by: clive, wait: false }
      - pause: 2000
      - { react: clive, mood: tired }
      - { cut: [clive, viktor] }
      - { speaker: clive, text: "There you are. It's the 2019.", mood: tired, perform: "[setting it down, practical] There you are. It's the 2019.", audio: /awarebyte/voices/an-exciting-opportunity/83-clive.mp3, ms: 2560 }
      - { react: viktor, mood: deadpan }
      - { action: "Viktor examines it, without touching it.", by: viktor, wait: false }
      - pause: 1800
      - { speaker: viktor, text: "Does it work?", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/84-viktor.mp3, ms: 1010 }
      - { speaker: clive, text: "It did in 2019.", mood: sceptical, perform: "[entirely serious] It did in 2019.", audio: /awarebyte/voices/an-exciting-opportunity/85-clive.mp3, ms: 2220 }
      - pause: 1500
      - { action: "Clive starts plugging in the charger, which is also very large.", by: clive, wait: false }
      - pause: 1600
      - { speaker: viktor, text: "I was attending a job interview.", mood: neutral, perform: "[evenly, choosing to say it] I was attending a job interview.", audio: /awarebyte/voices/an-exciting-opportunity/86-viktor.mp3, ms: 2250 }
      - { speaker: clive, text: "Oh.", mood: tired, perform: "[mild, still busy with the plug] Oh.", audio: /awarebyte/voices/an-exciting-opportunity/87-clive.mp3, ms: 1490 }
      - pause: 1500
      - { speaker: clive, text: "How much?", mood: tired, perform: "[casual, not looking up] How much?", audio: /awarebyte/voices/an-exciting-opportunity/88-clive.mp3, ms: 870 }
      - { action: "Viktor looks round the office. He leans across and says it very quietly. We don't hear it.", by: viktor, wait: false }
      - pause: 2800
      - { cut: clive, frame: near }
      - { action: "Clive stops what he is doing.", by: clive, wait: false }
      - pause: 2800
      - { speaker: clive, text: "Blinking heck.", mood: sceptical, perform: "[after a long silence, quietly stunned] Blinking heck.", audio: /awarebyte/voices/an-exciting-opportunity/89-clive.mp3, ms: 3540 }
      - pause: 1700
      - { speaker: clive, text: "Are they still recruiting?", mood: sceptical, perform: "[entirely serious] Are they still recruiting?", audio: /awarebyte/voices/an-exciting-opportunity/90-clive.mp3, ms: 1500 }
      - pause: 1500

  # AFTER THE CREDITS. The huddle from the first scene comes back. Nothing is explained
  - id: updating-my-cv
    name: "After the credits"
    after: true
    room: viktor-desk
    light: day
    objects: { certificate: by-printer, it-shelf: laptop-issued }
    camera: office
    dialogue:
      - { caption: "Later that morning.", wait: false }
      - { action: "Everybody is in. Viktor sits behind the 2019, which hums.", by: viktor, wait: false }
      - pause: 2200
      - { camera: { size: medium, of: [viktor] } }
      - { sound: mail }
      - { flack: notify, from: alan, text: "Great news, team! Today's quick huddle has been extended to ninety minutes. Bring ideas!" }
      - pause: 4200
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - { action: "Viktor reads it. He closes his eyes, briefly. Then, slowly, he straightens the rubber duck.", by: viktor, wait: false }
      - pause: 3400
      - { speaker: viktor, text: "I am updating my CV.", mood: deadpan, perform: "[level, to nobody] I am updating my CV.", audio: /awarebyte/voices/an-exciting-opportunity/91-viktor.mp3, ms: 2170 }
      - pause: 1800

# The viewer advises, and the story then shows what Viktor really did. `label`, `context`, `go` and an answer's `heading` are what make it that kind of question
decisions:
  assessment:
    label: "Pause for thought"
    context: "Viktor has been sent a coding assessment during a job interview. He is using his company laptop, and the technical session is about to begin."
    ask: "What would you advise Viktor to do?"
    go: "See what Viktor did →"
    answers:
      - text: "Complete the assessment on his work laptop, because it is part of a professional interview."
        heading: "That's a tempting choice"
        feedback: "A professional-looking interview doesn't establish that the assessment is trustworthy. Running unfamiliar code could compromise your employer's systems.\n\nLet's see what Viktor decided to do."
      - text: "Pause, independently verify the recruitment process, and ask for a safe alternative."
        correct: true
        heading: "Good call"
        feedback: "Pausing and independently verifying the request would help protect both Viktor and Doe Corp.\n\nUnfortunately, Viktor has other ideas."
      - text: "Transfer the assessment to his personal laptop, and run it there instead."
        heading: "Understandable, but still risky"
        feedback: "A personal laptop doesn't make an unsafe assessment safe. Your personal accounts, photographs and information could also be exposed.\n\nLet's see what Viktor decided to do."

takeaways:
  - { word: "Verify", text: "Check unexpected recruitment approaches through independently sourced company contact details." }
  - { word: "Pause", text: "Never allow interview pressure to rush you into running unfamiliar software or code. Moving an unsafe assessment to a personal device doesn't make it safe." }
  - { word: "Report", text: "If something goes wrong, contact your security team immediately. You don't need to have all the answers first." }

summary:
  happened: "A recruiter approached Viktor with a job that suited him exactly. He came in early for the interview, and at 08:04 he was sent a small coding project to run before a panel joined. At 08:05 he ran it on his work laptop. At 08:06 Security's alert caught what it started. Jane stopped it, and by 08:07 the laptop was cut off from the network. The investigation is still going on."
  matters: "The approach was written from what his profile says about him, so it didn't look like a scam, and the assessment looked like an ordinary part of a technical interview. And because he was at an interview, saying what had happened meant admitting where he was. That hesitation is what an attacker is counting on."
  do:
    - "Verify. Check unexpected recruitment approaches through independently sourced company contact details."
    - "Pause. Never allow interview pressure to rush you into running unfamiliar software or code. Moving an unsafe assessment to a personal device doesn't make it safe."
    - "Report. If something goes wrong, contact your security team immediately. You don't need to have all the answers first."

behind:
  intro: "Optional, and a bit more technical. The Doe Corp story is made up. It hasn't been recreated or tested in my lab."
  terms:
    - { name: "Fake recruitment campaigns", about: "Somebody poses as a recruiter or an employer, runs what looks like a real hiring process, and uses it to get something run on the candidate's computer. The job doesn't exist. The interview is the delivery method." }
    - { name: "Social engineering and pretexting", about: "Social engineering is getting a person to do something, instead of breaking the technology. The pretext is the story that makes the request seem normal. Here it's an interview, where being handed a task and a deadline is exactly what you'd expect." }
    - { name: "Open-source intelligence", about: "Everything Imogen knew, the nine years and the three internal tools, was on Viktor's public profile. Nothing was hacked to write that first message. It only had to be read." }
    - { name: "Flattery and urgency", about: "The praise was accurate, which is why it worked. The clock did the rest: a panel in six minutes, and \"a few weeks\" if he stopped to ask. Neither is a technical trick, and both are aimed at an experienced person's pride, not at ignorance." }
    - { name: "Malicious coding assessments", about: "Developers run other people's code all day, and a take-home exercise is a normal part of hiring. A project can do things when it's run, or even while it's being set up, that have nothing to do with the exercise. Receiving it and downloading it did nothing here. Running it did." }
    - { name: "Endpoint detection and response", about: "Software on the laptop reports what programs are doing, and lets Security act on the laptop from a distance. It's how Jane knew something had started before anybody told her. It doesn't catch everything, and it didn't prevent this one starting." }
    - { name: "Stopping and isolating", about: "Two different actions. Stopping ends the programs that are running. Isolating cuts the laptop off from the network, while Security's own tools can still reach it, so nothing more can be sent out or fetched. To Viktor, it looked like the Wi-Fi." }
    - { name: "Signed-in sessions", about: "A password manager keeps passwords out of the browser, which helps. But while you're signed in, the browser holds proof of that, and a program running as you may be able to copy it. That's why Jane ends his sessions as well as having him change his password. A password manager is worth having, and it can't protect you from a program you've run yourself." }
    - { name: "Containment and investigation", about: "Containment stops things getting worse. It doesn't undo the minute the program had. Working out what that minute reached takes days: the laptop's own record, the sign-in logs, and the accounts he could reach. \"Nothing found so far\" isn't the same as \"nothing happened\"." }
    - { name: "What the telemetry can't show", about: "Jane could see a file arrive at 08:04 and run at 08:05. She couldn't see who sent it, what was said, or why he ran it. Only Viktor could tell her that, and what he told her changes where she looks next." }
    - { name: "Why people don't report", about: "Viktor didn't knock on Jane's door because explaining the program meant explaining the interview. Embarrassment is the commonest reason reports arrive late. \"I've run something I shouldn't have\" is a complete report. The rest can follow." }
  real:
    heading: "Inspired by real incidents"
    about: "Doe Corp is fictional. This kind of attack isn't. Security researchers have followed a long-running campaign, usually called Contagious Interview, in which people posing as recruiters or employers ask software developers to download and run a code project during an interview. Researchers link it to North Korea. Nothing from the real campaign is shown or reproduced in this episode."
    sources:
      - { name: "Unit 42, Palo Alto Networks (November 2023)", title: "Hacking Employers and Seeking Employment: Two Job-Related Campaigns Bear Hallmarks of North Korean Threat Actors", url: "https://unit42.paloaltonetworks.com/two-campaigns-by-north-korea-bad-actors-target-job-hunters/", about: "The report that named the campaign. Its advice includes not using a company-issued computer for job interviews." }
      - { name: "FBI public service announcement I-090324-PSA (September 2024)", title: "North Korea Aggressively Targeting Crypto Industry with Well-Disguised Social Engineering Attacks", url: "https://www.ic3.gov/PSA/2024/PSA240903", about: "Lists a \"pre-employment test\" that involves running unknown code, and requests to run code on company-owned devices, as warning signs. Recommends checking who a contact is through a separate channel." }
      - { name: "Microsoft Security Blog (March 2026)", title: "Contagious Interview: Malware delivered through fake developer job interviews", url: "https://www.microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews/", about: "Describes how closely the fake process mirrors a real technical interview, and what an organisation should do if it suspects a compromise: isolate the device, change exposed credentials and review recent access." }
  note: "Lanyard, Northmere Search, Halvering Group, Parley Rooms, the practical and the endpoint screen are invented. Real warnings and real tools are worded differently."
---

---
# DRAFT, not published. The copy in the blog's _awarebyte/ must stay the same as this one.
# Third version, 29 December 2026, from the user's third brief: no dentist, Viktor simply comes in early; the lure is a coding assessment, not a video fault;
# one timeline (Tuesday afternoon, then Wednesday 07:45 to 08:40); the question asks for advice and the story then shows what Viktor did.
# Fourth version, 29 December 2026: tightened. Less narration, less explaining from Jane, no salary or old-laptop jokes, no scene after the credits. It ends on Jane's last line.
# `sound: open` and `sound: close` are the THEME, not doors. Don't use them in a scene.
# Never filmed in Jane's Office: her scenes are at the Security door, as the user confirmed for this episode.
title: "An Exciting Opportunity"
status: draft
number: 7
topic: "Fake recruiters"
duration: 6
teaser: "Viktor receives an offer that's rather difficult to refuse."   # shown above the player in place of the topic, so the story isn't given away
description: "Viktor receives an offer that's rather difficult to refuse."
objective: "Understand that a message written just for you isn't proof of who sent it, that a convincing interview doesn't make unfamiliar code safe, and that Security would rather hear early."
remember: "A personalised message isn't proof of legitimacy."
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
      - { speaker: alan, text: "Quick huddle tomorrow at two, dream team. In person. Bring energy.", mood: pitch, audio: /awarebyte/voices/an-exciting-opportunity/01-alan.mp3, ms: 4420 }
      - { camera: { size: medium, of: [viktor, clive] } }
      - show: notice
        alt: "Viktor's calendar for Wednesday. Stand-up at half past nine. Stand-up follow-up at ten. Alignment at eleven. Huddle preparation at one. And, new, a quick huddle at two."
        title: "Calendar"
        heading: "Wednesday"
        rows: [["09:30", "Stand-up"], ["10:00", "Stand-up follow-up"], ["11:00", "Alignment"], ["13:00", "Huddle preparation"], ["14:00", "Quick huddle (new)"]]
      - pause: 2800
      - { sound: mail }
      - show: chat
        title: "Lanyard: messages"
        me: viktor
        lines:
          - { from: imogen, text: "Viktor, I'll be direct. Nine years at one company, and three internal tools still in daily use. People like you don't usually come onto the market." }
          - { from: imogen, text: "My client is Halvering Group. Principal Engineer. Fully remote. The salary is rather more than you'd expect." }
          - { from: imogen, text: "Might you have twenty minutes this week?" }
      - pause: 4600
      - show: none
      - { cut: viktor, frame: near }
      - { action: "Viktor straightens the rubber duck.", by: viktor, wait: false }
      - pause: 1800
      - { speaker: viktor, text: "Well. Somebody has finally noticed.", mood: amused, audio: /awarebyte/voices/an-exciting-opportunity/02-viktor.mp3, ms: 3310 }
      - { react: clive, mood: tired }
      - { cut: [viktor, clive] }
      - { speaker: clive, text: "Noticed what?", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/03-clive.mp3, ms: 2490 }
      - { react: viktor, mood: deadpan }
      - pause: 1000
      - { speaker: viktor, text: "The printer. It is out of paper.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/04-viktor.mp3, ms: 2380 }
      - { speaker: clive, text: "I filled it this morning.", mood: sceptical, audio: /awarebyte/voices/an-exciting-opportunity/05-clive.mp3, ms: 2250 }
      - { cut: none }
      - { camera: { size: close, of: [viktor] } }
      - { sound: key }
      - show: chat
        title: "Lanyard: reply, not sent"
        me: viktor
        lines:
          - { from: viktor, text: "Yes" }
      - pause: 1300
      - show: chat
        title: "Lanyard: reply, not sent"
        me: viktor
        lines:
          - { from: viktor, text: "I would be delighted" }
      - pause: 1500
      - show: chat
        title: "Lanyard: messages"
        me: viktor
        lines:
          - { from: imogen, text: "Might you have twenty minutes this week?" }
          - { from: viktor, text: "I may have twenty minutes." }
          - { from: imogen, text: "Wonderful. Tomorrow at 08:00, before your day starts?" }
          - { from: viktor, text: "08:00." }
      - pause: 3200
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
      - pause: 1800
      - { move: viktor, to: door }
      - { hold_mug: jane }
      - { move: jane, to: security-door }
      - { cut: jane }
      - { speaker: jane, text: "You're in early.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/06-jane.mp3, ms: 1120 }
      - { cut: viktor }
      - { speaker: viktor, text: "So are you.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/07-viktor.mp3, ms: 1430 }
      - { cut: jane }
      - { speaker: jane, text: "I'm always in early.", mood: amused, audio: /awarebyte/voices/an-exciting-opportunity/08-jane.mp3, ms: 1450 }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { speaker: viktor, text: "Yes. I had forgotten.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/09-viktor.mp3, ms: 2310 }
      - pause: 1500
      - { cut: none }
      - { camera: security-door }
      - { move: jane, to: jane-desk }
      - pause: 900
      - { camera: viktor-desk }
      - { move: viktor, to: viktor-desk }
      - pause: 1200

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
      - { speaker: imogen, text: "Viktor. Thank you for making the time. I know it's early.", audio: /awarebyte/voices/an-exciting-opportunity/10-imogen.mp3, ms: 3830 }
      - { cut: viktor }
      - { speaker: viktor, text: "It is convenient.", audio: /awarebyte/voices/an-exciting-opportunity/11-viktor.mp3, ms: 1720 }
      - { cut: none }
      - { speaker: imogen, text: "I'll be honest, I don't often get to say this. Nine years in one place, and people are still using what you built. Do you know how rare that is?", audio: /awarebyte/voices/an-exciting-opportunity/12-imogen.mp3, ms: 9080 }
      - { react: viktor, mood: amused }
      - { cut: viktor }
      - { speaker: viktor, text: "I have some idea.", mood: amused, audio: /awarebyte/voices/an-exciting-opportunity/13-viktor.mp3, ms: 1470 }
      - pause: 900
      - { cut: none }
      - { speaker: imogen, text: "Halvering want somebody who builds things that last. Principal level, fully remote. And they've asked me not to waste your time on the salary, so I've put it in the chat.", audio: /awarebyte/voices/an-exciting-opportunity/14-imogen.mp3, ms: 9970 }
      - { sound: mail }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - pause: 2200
      - { speaker: viktor, text: "That is optimistic.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/15-viktor.mp3, ms: 1340 }
      - { cut: none }
      - { speaker: imogen, text: "It's approved. Now, the panel join us at ten past, and they like to begin with something practical. It's a small project with a fault in it. You run it, see where it falls over, and talk them through it.", audio: /awarebyte/voices/an-exciting-opportunity/16-imogen.mp3, ms: 11420 }
      - { sound: mail }
      - show: chat
        title: "Parley Rooms: chat"
        me: viktor
        lines:
          - { from: imogen, text: "Halvering practical. Download it, run it, find the fault." }
          - { from: imogen, text: "Panel joining at 08:10." }
      - pause: 2800
      - show: none
      - { sound: click }
      - show: notice
        alt: "Viktor has downloaded the project. It is saved in his downloads at four minutes past eight. It has not been opened or run."
        title: "Downloads"
        heading: "halvering-practical"
        body: ["Saved to Downloads at 08:04.", "Not opened. Not run."]
      - pause: 2400
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "This is a work laptop.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/17-viktor.mp3, ms: 1840 }
      - { cut: none }
      - { speaker: imogen, text: "Oh, I see. If you need to ask your IT department first, I can find the panel another slot. It may be a few weeks.", audio: /awarebyte/voices/an-exciting-opportunity/18-imogen.mp3, ms: 8450 }
      - { camera: security-door }
      - pause: 1600
      - { camera: { size: closer, of: [viktor] } }
      - { action: "Viktor straightens the rubber duck. The cursor has not moved.", by: viktor, wait: false }
      - pause: 2400
      - decision: assessment
      - { cut: viktor, frame: near }
      - { action: "Viktor adjusts his glasses.", by: viktor, wait: false }
      - pause: 2200
      - { sound: click }
      - show: notice
        alt: "Viktor has run the project, at five minutes past eight. A plain window says: halvering-practical. Running. Fetching what it needs."
        title: "halvering-practical"
        heading: "Running…"
        body: ["Started at 08:05.", "Fetching what it needs."]
      - pause: 2400
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "It is running.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/19-viktor.mp3, ms: 750 }
      - { cut: none }
      - { speaker: imogen, text: "Lovely. Tell me what you see.", audio: /awarebyte/voices/an-exciting-opportunity/20-imogen.mp3, ms: 2490 }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { speaker: viktor, text: "Nothing. It does nothing at all.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/21-viktor.mp3, ms: 2020 }
      - pause: 1500

  # At the Security door. Nobody sees in. Stopping it and cutting the laptop off are two separate things
  - id: something-isnt-right
    name: "Something isn't right"
    room: security-door
    light: dawn
    cast: { kay: away, barbara: away, alan: away, clive: away }
    objects: { certificate: by-printer }
    camera: security-door
    dialogue:
      - { caption: "08:06.", wait: false }
      - pause: 2200
      - { sound: alert }
      - pause: 900
      - show: notice
        alt: "An alert from Doe Corp's endpoint protection, at six minutes past eight: unusual activity after a program was run. The device is LAP-07 and the user is viktor. At 08:04, halvering-practical was downloaded from outside Doe Corp. At 08:05, viktor ran it. At 08:05 it fetched and started a second program. At 08:06 that program is reading the browser's sign-in data and contacting an address first seen today. Status: still running, not contained. The buttons say Stop the program, Isolate the device and Look closer."
        title: "Doe Corp endpoint protection · 08:06"
        heading: "Unusual activity after a program was run"
        rows: [["Device", "LAP-07"], ["User", "viktor"], ["08:04", "halvering-practical downloaded from outside Doe Corp"], ["08:05", "Run by viktor"], ["08:05", "It fetched and started a second program"], ["08:06", "Reading the browser's sign-in data"], ["08:06", "Contacting an address first seen today"], ["Status", "Still running. Not contained"]]
        buttons: ["Stop the program", "Isolate the device", "Look closer"]
        tone: warning
      - pause: 5400
      - { sound: click }
      - show: notice
        alt: "Jane has pressed Stop the program. At 08:06 both programs were stopped by jane. The device is still on the network."
        title: "Doe Corp endpoint protection · 08:06"
        heading: "Programs stopped"
        rows: [["08:06", "Both programs stopped by jane"], ["Device", "LAP-07 is still on the network"]]
        buttons: ["Isolate the device", "Look closer"]
      - pause: 2400
      - { sound: click }
      - show: notice
        alt: "Jane has pressed Isolate the device. At 08:07 LAP-07 was isolated from the network by jane. Security tools can still reach it, and nothing else can. Status: contained, under investigation."
        title: "Doe Corp endpoint protection · 08:07"
        heading: "LAP-07 is isolated from the network"
        rows: [["08:07", "Device isolated by jane"], ["Status", "Contained. Under investigation"]]
        body: ["Security tools can still reach it. Nothing else can."]
      - pause: 2800
      - show: none
      - { camera: viktor-desk }
      - show: notice
        alt: "Viktor's screen. The call has gone. No connection. Trying again."
        title: "Parley Rooms"
        heading: "No connection"
        body: ["Trying again…"]
      - pause: 2000
      - show: none
      - { cut: viktor }
      - { speaker: viktor, text: "Hello?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/22-viktor.mp3, ms: 560 }
      - pause: 1200
      - { cut: none }
      - { caption: "08:10.", wait: false }
      - { camera: office }
      - { move: jane, to: security-door }
      - { place: clive, to: way-out }
      - { move: clive, to: door }
      - { react: clive, mood: tired }
      - { cut: [clive, jane] }
      - { speaker: jane, text: "Morning, Clive. Have we got a spare laptop?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/23-jane.mp3, ms: 2480 }
      - { speaker: clive, text: "Morning. Who for?", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/24-clive.mp3, ms: 1560 }
      - { speaker: jane, text: "Viktor.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/25-jane.mp3, ms: 650 }
      - { speaker: clive, text: "What's wrong with his?", mood: sceptical, audio: /awarebyte/voices/an-exciting-opportunity/26-clive.mp3, ms: 2250 }
      - { cut: jane }
      - { speaker: jane, text: "I've just isolated it.", mood: concerned, audio: /awarebyte/voices/an-exciting-opportunity/27-jane.mp3, ms: 1670 }
      - { cut: clive, frame: near }
      - { speaker: clive, text: "Blinking heck. I've only just got in.", mood: tired, perform: "[weary] Blinking heck. I've only just got in.", audio: /awarebyte/voices/an-exciting-opportunity/28-clive.mp3, ms: 3210 }
      - pause: 1300
      - { cut: viktor }
      - { speaker: viktor, text: "Clive. The Wi-Fi is down.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/29-viktor.mp3, ms: 2310 }
      - { cut: clive }
      - { speaker: clive, text: "Yes. I've just heard.", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/30-clive.mp3, ms: 1730 }
      - pause: 1800
      - { cut: none }
      - { camera: technical-desks }
      - { move: clive, to: it-shelf, speed: 1.2 }
      - pause: 800

  # Jane learns about the interview here, and not before. She asks, she listens, and she doesn't lecture
  - id: define-unusual
    name: "Define unusual"
    room: viktor-desk
    light: dawn
    cast: { jane: viktor-front, clive: it-shelf, kay: away, barbara: away, alan: away }
    objects: { certificate: by-printer }
    camera: { size: medium, of: [viktor, jane] }
    dialogue:
      - { speaker: jane, text: "Morning, Viktor.", audio: /awarebyte/voices/an-exciting-opportunity/31-jane.mp3, ms: 890 }
      - { cut: viktor }
      - { speaker: viktor, text: "Jane.", audio: /awarebyte/voices/an-exciting-opportunity/32-viktor.mp3, ms: 1180 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Have you run anything unusual this morning?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/33-jane.mp3, ms: 2730 }
      - { cut: viktor }
      - { speaker: viktor, text: "No.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/34-viktor.mp3, ms: 520 }
      - { cut: jane }
      - pause: 1800
      - { cut: viktor, frame: near }
      - { speaker: viktor, text: "Define unusual.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/35-viktor.mp3, ms: 2410 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Where did the file come from?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/36-jane.mp3, ms: 1650 }
      - { cut: viktor }
      - { speaker: viktor, text: "Is this conversation confidential?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/37-viktor.mp3, ms: 2300 }
      - { cut: none }
      - { camera: technical-desks }
      - { speaker: jane, text: "Clive, how's that spare laptop coming along?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/38-jane.mp3, ms: 2580 }
      - { speaker: clive, text: "It's in the stores. I may be some time.", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/39-clive.mp3, ms: 3220 }
      - { move: clive, to: way-out, leave: true, wait: false }
      - pause: 2000
      - { camera: { size: close, of: [viktor, jane] } }
      - { cut: viktor }
      - { speaker: viktor, text: "I was participating in a technical assessment.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/40-viktor.mp3, ms: 2810 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "For?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/41-jane.mp3, ms: 490 }
      - { cut: viktor, frame: near }
      - pause: 1800
      - { speaker: viktor, text: "Another company.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/42-viktor.mp3, ms: 2470 }
      - { cut: jane }
      - { speaker: jane, text: "Right.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/43-jane.mp3, ms: 770 }
      - { cut: viktor }
      - { speaker: viktor, text: "I would prefer it if Alan didn't…", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/44-viktor.mp3, ms: 3680 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Viktor. I'm considerably more interested in what you've just run than where you're planning to work.", mood: fond, audio: /awarebyte/voices/an-exciting-opportunity/45-jane.mp3, ms: 5550 }
      - pause: 1200
      - { speaker: jane, text: "Who sent you the assessment?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/46-jane.mp3, ms: 1440 }
      - { cut: viktor }
      - { speaker: viktor, text: "A recruiter. She contacted me yesterday.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/47-viktor.mp3, ms: 3050 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "Did she ask for anything else? A password, a code from your phone?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/48-jane.mp3, ms: 4160 }
      - { cut: viktor }
      - { speaker: viktor, text: "No. Only that I run it.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/49-viktor.mp3, ms: 2100 }
      - { cut: jane }
      - { speaker: jane, text: "Okay. Thank you.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/50-jane.mp3, ms: 1350 }
      - pause: 1000
      - { cut: viktor }
      - { speaker: viktor, text: "Did they get anything?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/51-viktor.mp3, ms: 1710 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "I don't know yet.", mood: concerned, audio: /awarebyte/voices/an-exciting-opportunity/52-jane.mp3, ms: 1390 }
      - { cut: viktor }
      - { speaker: viktor, text: "But you stopped it.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/53-viktor.mp3, ms: 1500 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "We stopped it running. That's different.", mood: concerned, audio: /awarebyte/voices/an-exciting-opportunity/54-jane.mp3, ms: 2880 }
      - { cut: viktor, frame: near }
      - pause: 1400
      - { speaker: viktor, text: "I see.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/55-viktor.mp3, ms: 1000 }
      - { cut: jane }
      - { speaker: jane, text: "I've isolated your laptop and signed you out of your accounts. I'll let you know when I know more.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/56-jane.mp3, ms: 4990 }
      - { cut: viktor, frame: near }
      - pause: 1600
      - { speaker: viktor, text: "I have been doing this for nineteen years.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/57-viktor.mp3, ms: 2820 }
      - { cut: jane }
      - { speaker: jane, text: "I know.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/58-jane.mp3, ms: 1050 }
      - pause: 2200

  # The last word is Jane's, and nothing follows it
  - id: written-for-you
    name: "Written for you"
    room: viktor-desk
    light: day
    cast: { jane: viktor-front, clive: it-shelf }
    objects: { certificate: by-printer, it-shelf: laptop-issued }
    camera: technical-desks
    dialogue:
      - { caption: "Later that morning.", wait: false }
      - { move: clive, to: clive-desk }
      - { react: clive, mood: tired }
      - { cut: [clive, viktor] }
      - { speaker: clive, text: "There you go, Viktor. Give me a shout if you need anything.", mood: tired, audio: /awarebyte/voices/an-exciting-opportunity/59-clive.mp3, ms: 3320 }
      - { speaker: viktor, text: "Thank you, Clive.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/60-viktor.mp3, ms: 1180 }
      - { cut: none }
      - { camera: { size: close, of: [viktor, jane] } }
      - pause: 1000
      - { cut: viktor }
      - { speaker: viktor, text: "She knew how long I had worked here. The projects I had worked on. Even the tools I had built.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/61-viktor.mp3, ms: 6120 }
      - { cut: jane, over: viktor }
      - { speaker: jane, text: "How much of that is on your profile?", mood: curious, audio: /awarebyte/voices/an-exciting-opportunity/62-jane.mp3, ms: 1850 }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { speaker: viktor, text: "All of it.", mood: deadpan, audio: /awarebyte/voices/an-exciting-opportunity/63-viktor.mp3, ms: 910 }
      - { cut: jane }
      - { speaker: jane, text: "They do their research. You'd be surprised how much someone can learn from your social media.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/64-jane.mp3, ms: 4850 }
      - { cut: viktor }
      - { speaker: viktor, text: "It was a very convincing message.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/65-viktor.mp3, ms: 2460 }
      - { cut: [jane, viktor] }
      - { speaker: jane, text: "It was written for you. Mine would've been different.", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/66-jane.mp3, ms: 2970 }
      - { speaker: viktor, text: "What would yours say?", mood: neutral, audio: /awarebyte/voices/an-exciting-opportunity/67-viktor.mp3, ms: 1500 }
      - { cut: jane }
      - { speaker: jane, text: "We've read your documentation.", mood: neutral, perform: "[deadpan] We've read your documentation.", audio: /awarebyte/voices/an-exciting-opportunity/68-jane.mp3, ms: 1850 }
      - pause: 2000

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
        feedback: "Pausing would help protect both Viktor and Doe Corp. Checking that the company and the recruiter are real is a sensible precaution, but it doesn't make a particular file safe to run. That's why asking for a safer way to do the assessment matters as well.\n\nUnfortunately, Viktor has other ideas."
      - text: "Transfer the assessment to his personal laptop, and run it there instead."
        heading: "Understandable, but still risky"
        feedback: "A personal laptop doesn't make an unfamiliar assessment safe. Your personal accounts, photographs and information could also be exposed.\n\nLet's see what Viktor decided to do."

takeaways:
  - { word: "Be aware", text: "Information you share publicly can be used to make fraudulent messages and approaches more convincing." }
  - { word: "Pause", text: "Treat unexpected requests to download or run software with caution, even during a seemingly legitimate interview." }
  - { word: "Report", text: "Contact your security team promptly if you suspect something is wrong, even if you've already clicked, downloaded or opened something." }
reassure: ["You don't need to be certain.", "Your security team is here to help."]

summary:
  happened: "A recruiter approached Viktor with a job that suited him exactly. During the interview he was sent a small coding project and asked to run it before a panel joined. He ran it on his work laptop at 08:05. Security's alert caught what it started a minute later, and Jane stopped it and cut the laptop off from the network. The investigation is still going on."
  matters: "Everything the recruiter knew about Viktor was on his public profile, so the approach felt personal and credible. The assessment looked like an ordinary part of a technical interview. Neither of those things showed who she was, or that the project was safe to run."
  do:
    - "Be aware. Information you share publicly can be used to make fraudulent messages and approaches more convincing."
    - "Pause. Treat unexpected requests to download or run software with caution, even during a seemingly legitimate interview."
    - "Report. Contact your security team promptly if you suspect something is wrong, even if you've already clicked, downloaded or opened something."

behind:
  intro: "Optional, and a bit more technical. The Doe Corp story is made up. It hasn't been recreated or tested in my lab."
  terms:
    - { name: "Personalised social engineering", about: "Social engineering is getting a person to do something, instead of breaking the technology. A message written for one person, using true details about them, feels as if it comes from somebody who knows them. It only shows that somebody has read about them." }
    - { name: "Open-source intelligence", about: "Information collected from public sources. Everything Imogen knew, the nine years, the projects and the three internal tools, was on Viktor's professional profile. Nothing was hacked to write that first message. It only had to be read." }
    - { name: "What profiles and social media give away", about: "Employers, job titles, dates, skills, projects, certificates and colleagues are all useful to somebody writing a convincing approach. That isn't a reason to have no profile. It's a reason not to treat accurate details as proof of who is writing." }
    - { name: "Fraudulent recruitment campaigns", about: "Somebody poses as a recruiter or an employer, runs what looks like a real hiring process, and uses it to get something run on the candidate's computer. The job doesn't exist. The interview is the delivery method." }
    - { name: "Malicious coding assessments", about: "Developers run other people's code all day, and a practical exercise is a normal part of hiring. A project can do things when it's run, or even while it's being set up, that have nothing to do with the exercise." }
    - { name: "Downloading and running", about: "Two different things. Viktor received the project in the chat and downloaded it at 08:04, and nothing happened. It did its work when he ran it, at 08:05. The gap between the two is the moment to stop and ask." }
    - { name: "Endpoint detection and response", about: "Software on the laptop reports what programs are doing, and lets Security act on the laptop from a distance. It's how Jane knew something had started before anybody told her. It doesn't catch everything, and it didn't prevent this one starting." }
    - { name: "Device isolation", about: "Isolating cuts the laptop off from the network, while Security's own tools can still reach it, so nothing more can be sent out or fetched. It's separate from stopping the programs that are running. To Viktor, it looked like the Wi-Fi." }
    - { name: "Accounts and signed-in sessions", about: "While you're signed in, the browser holds proof of that, and a program running as you may be able to copy it, with or without your password. That's why Jane signs Viktor out of his accounts as well as cutting off the laptop." }
    - { name: "Containment and investigation", about: "Containment stops things getting worse. It doesn't undo the minute the program had. Working out what that minute reached takes longer: the laptop's own record, the sign-in logs, and the accounts he could reach. That's why Jane says \"I don't know yet\"." }
    - { name: "What an absence of evidence means", about: "Logs record what they were set up to record, on the systems that keep them. Finding nothing suspicious is good news, and it isn't a guarantee that nothing was read. An honest answer is \"nothing found so far\"." }
    - { name: "Why a personal device isn't the safe option", about: "Running an unfamiliar project on your own computer keeps it off the work laptop, but your own accounts, files and saved sign-ins are still there to be taken. And if that computer can reach anything of your employer's, so can the program." }
  real:
    heading: "Inspired by real incidents"
    about: "Doe Corp is fictional. This kind of attack isn't. Security researchers have followed a long-running campaign, usually called Contagious Interview, in which people posing as recruiters or employers ask software developers to download and run a code project during an interview. Separately, in December 2026, 1Password published its account of an incident that began when somebody claiming to be a recruiter gave one of its developers a live coding challenge, which the developer completed on a personal computer. According to that report, the attacker then reached a company device from the personal one. The Doe Corp story is not a reconstruction of either: the details differ, and nothing from a real attack is shown or reproduced here."
    sources:
      - { name: "Unit 42, Palo Alto Networks (November 2023)", title: "Hacking Employers and Seeking Employment: Two Job-Related Campaigns Bear Hallmarks of North Korean Threat Actors", url: "https://unit42.paloaltonetworks.com/two-campaigns-by-north-korea-bad-actors-target-job-hunters/", about: "The report that named Contagious Interview. Its advice includes not using a company-issued computer for job interviews." }
      - { name: "FBI public service announcement I-090324-PSA (September 2024)", title: "North Korea Aggressively Targeting Crypto Industry with Well-Disguised Social Engineering Attacks", url: "https://www.ic3.gov/PSA/2024/PSA240903", about: "Lists a \"pre-employment test\" that involves running unknown code, and requests to run code on company-owned devices, as warning signs." }
      - { name: "Microsoft Security Blog (March 2026)", title: "Contagious Interview: Malware delivered through fake developer job interviews", url: "https://www.microsoft.com/en-us/security/blog/2026/03/11/contagious-interview-malware-delivered-through-fake-developer-job-interviews/", about: "Describes how closely the fake process mirrors a real technical interview, and what to do if a compromise is suspected: isolate the device, change exposed credentials and review recent access." }
      - { name: "1Password (December 2026)", title: "November 2026 security incident: Root cause and remediation", url: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026", about: "The company's own account. It is relevant here because the coding challenge was run on a personal computer, and company resources were still affected. The report does not name who was responsible." }
  note: "Lanyard, Northmere Search, Halvering Group, Parley Rooms, the practical and the endpoint screen are invented. Real warnings and real tools are worded differently."
---

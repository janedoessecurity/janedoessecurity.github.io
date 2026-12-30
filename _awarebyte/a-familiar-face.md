---
# DRAFT, not published. The copy in the private studio's awarebyte/scripts/ must stay the same as this one.
# First version, 30 December 2026, from the user's brief. No recordings yet: the lines are timed from their length until the dialogue is approved.
# The caller on the video call is drawn and voiced exactly as Alan always is, on purpose. Nothing about him gives it away: the lesson is the check, not the face.
# `sound: open` and `sound: close` are the THEME, not doors. Don't use them in a scene.
# Never filmed in Jane's Office: Jane comes out of the Security door and walks over.
title: "A Familiar Face"
status: published
sitemap: true
number: 8
topic: "Deepfakes and payment requests"
duration: 6
teaser: "Barbara receives an urgent request from a very familiar face."   # shown above the player in place of the topic, so the story isn't given away
description: "Barbara receives an urgent request from a very familiar face."
objective: "Understand that a familiar face and voice on a call aren't proof of who is asking, and that an unusual or urgent payment request is checked through a separate, trusted route and the normal approval procedure, then reported, whoever appears to be asking."
remember: "Seeing isn't always believing."
support: "Artificial intelligence can be used to impersonate familiar faces and voices."
image: /awarebyte/a-familiar-face.webp
image_alt: "The Doe Corp office on a rainy morning. Barbara is at her desk by the window, near the printer. Viktor, Kay and Clive are at their desks, and the chair at Alan's desk is empty."
reviewed: 2026-12-30
cast: [barbara, viktor, kay, clive, jane, alan]
set: small
light: rain

scenes:
  # COLD OPEN. Alan is away, and he has told everybody. Nobody remarks on it
  - id: out-of-office
    name: "Out of Office"
    cold: true
    room: alan-desk
    cast: { alan: away }
    objects: { certificate: by-printer }
    camera: office
    dialogue:
      - { caption: "Monday morning.", wait: false }
      - pause: 2600
      - { camera: alan-desk }
      - pause: 2000
      - { flack: open, chat: general }
      - { flack: message, from: alan, at: "07:12", text: "Morning, dream team! Off to the Global Innovation Summit. Looking forward to bringing some exciting ideas back to Doe Corp!" }
      - { flack: react, from: kay, emoji: party }
      - pause: 1200
      - { flack: close }
      - { react: viktor, mood: deadpan }
      - { cut: viktor, frame: near }
      - pause: 2200
      - { cut: none }
      - { camera: office }
      - pause: 1400

  # Her own phone, and a request that hasn't come the way requests come
  - id: an-urgent-request
    name: "An Urgent Request"
    room: barbara-desk
    cast: { alan: away }
    objects: { certificate: by-printer }
    camera: barbara-desk
    dialogue:
      - pause: 2400
      - { sound: ping }
      - show: phone
        alt: "Barbara's own phone, in a messaging app. Three messages under Alan's name and his usual photograph. Barbara, quick one. Are you at your desk? We've agreed a partnership out here at the summit. A really exciting opportunity. It needs 85,000 pounds paid today to secure it. Can you get that moving this morning?"
        title: "Alan"
        status: "online"
        face: alan
        me: barbara
        lines:
          - { from: alan, text: "Barbara, quick one. Are you at your desk?" }
          - { from: alan, text: "We've agreed a partnership out here at the summit. A really exciting opportunity. It needs £85,000 paid today to secure it." }
          - { from: alan, text: "Can you get that moving this morning?" }
      - pause: 6200
      - show: none
      - { cut: barbara }
      - pause: 700
      - { speaker: barbara, text: "That's unusual.", audio: /awarebyte/voices/a-familiar-face/01-barbara.mp3, ms: 1489, mood: neutral }
      - pause: 900
      - { cut: none }
      - { sound: click }
      - show: notice
        alt: "Barbara's finance system. She has searched this week's payment requests. Nothing for 85,000 pounds, nothing raised by Alan, and nothing waiting for approval."
        title: "Doe Corp Finance: payment requests"
        heading: "No matching request"
        rows: [["Searched", "This week, £85,000"], ["Raised by Alan", "None"], ["Waiting for approval", "None"]]
      - pause: 4200
      - show: phone
        alt: "Barbara replies on her phone: Morning, Alan. There's no request for this in the finance system. It will need to go through the normal approval procedure. The answer comes at once: Of course. Easier to explain face to face. Calling you now."
        title: "Alan"
        status: "online"
        face: alan
        me: barbara
        lines:
          - { from: alan, text: "Can you get that moving this morning?" }
          - { from: barbara, text: "Morning, Alan. There's no request for this in the finance system. It will need to go through the normal approval procedure." }
          - { from: alan, text: "Of course. Easier to explain face to face. Calling you now." }
      - pause: 6000
      - show: none
      - { sound: ring }
      - show: phone
        alt: "Barbara's phone rings. An incoming video call, with Alan's name and the photograph he always uses. The buttons say Decline and Answer."
        app: "Incoming video call"
        title: "Alan"
        face: alan
        buttons: ["Decline", "Answer"]
      - pause: 3000
      - { sound: click }
      - show: none
      - pause: 400

  # The whole point of this scene is that there is nothing to spot. He looks and sounds like Alan
  - id: a-familiar-face
    name: "A Familiar Face"
    room: barbara-desk
    cast: { alan: away }
    objects: { certificate: by-printer }
    camera: barbara-desk
    dialogue:
      - { react: alan, mood: happy }
      - { cut: alan, call: { title: "Alan", status: "Video call", self: barbara }, alt: "The video call connects. Alan fills the screen: the navy suit, the red tie, the smile. He looks and sounds exactly as he always does. Barbara's own picture is in the corner." }
      - pause: 1100
      - { speaker: barbara, text: "Morning, Alan. I've just seen your message.", audio: /awarebyte/voices/a-familiar-face/02-barbara.mp3, ms: 2847, mood: neutral }
      - { speaker: alan, text: "Barbara! Thank you for picking up. We've agreed a partnership out here, and it's a really exciting opportunity. It is time-sensitive, though. The payment needs to go today.", audio: /awarebyte/voices/a-familiar-face/03-alan.mp3, ms: 10841, mood: pitch }
      - { speaker: barbara, text: "I can't see anything in the finance system.", audio: /awarebyte/voices/a-familiar-face/04-barbara.mp3, ms: 2847, mood: concerned }
      - { speaker: alan, text: "No, you won't. It all came together very quickly. I know it isn't how we'd normally do things.", audio: /awarebyte/voices/a-familiar-face/05-alan.mp3, ms: 5878, mood: sheepish }
      - { speaker: barbara, text: "For a payment of that size, I'll need to check the approval procedure.", audio: /awarebyte/voices/a-familiar-face/06-barbara.mp3, ms: 4127, mood: neutral }
      - { speaker: alan, text: "Of course. But it really can't wait, Barbara. I'm in sessions all day, so come back to me on here. It's the quickest way to reach me.", audio: /awarebyte/voices/a-familiar-face/07-alan.mp3, ms: 7758, mood: concerned }
      - { cut: barbara }
      - pause: 900
      - { speaker: barbara, text: "Leave it with me. I'll check what's required and come back to you.", audio: /awarebyte/voices/a-familiar-face/08-barbara.mp3, ms: 3605, mood: neutral }
      - { cut: alan, call: { title: "Alan", status: "Video call", self: barbara } }
      - { speaker: alan, text: "Brilliant. Thanks, Barbara.", audio: /awarebyte/voices/a-familiar-face/09-alan.mp3, ms: 1724, mood: happy }
      - pause: 500
      - { sound: click }
      - show: phone
        alt: "The call has ended. It lasted one minute and four seconds."
        app: "Video call"
        title: "Call ended"
        body: ["Alan", "1 minute 4 seconds"]
      - pause: 2200
      - show: none
      - { react: barbara, mood: concerned }
      - { camera: { size: close, of: [barbara] } }
      - pause: 2400
      - decision: payment

  # The procedure, not the payment, is what she prints. The printer has other ideas, and Clive only looks at it
  - id: the-printer
    name: "The Printer"
    room: printer
    cast: { alan: away }
    objects: { certificate: by-printer }
    camera: barbara-desk
    dialogue:
      - pause: 1200
      - { sound: click }
      - show: notice
        alt: "On Barbara's screen, the company's payment approval procedure, open at section four: exceptional and urgent payments. It is a procedure document. There are no account details or payment information in it. She presses Print."
        title: "Doe Corp Finance: procedures"
        heading: "Payment approval procedure"
        rows: [["Section 4", "Exceptional and urgent payments"], ["Length", "Six pages"], ["Contains", "The steps and who approves. No account details"]]
        buttons: ["Print"]
      - pause: 4200
      - { sound: click }
      - show: none
      - { camera: office }
      - { move: viktor, to: kettle, wait: false }
      - pause: 1500
      - { camera: printer }
      - { sound: printer }
      - { object: printer, state: fault }
      - pause: 4200
      - { react: barbara, mood: disapproving }
      - { sound: click }
      - { sound: printer }
      - pause: 4400
      - { speaker: barbara, text: "Oh, for goodness' sake.", audio: /awarebyte/voices/a-familiar-face/10-barbara.mp3, ms: 2038, mood: frustrated }
      - { move: barbara, to: printer }
      - pause: 900
      - { react: clive, mood: tired }
      - { move: clive, to: printer-queue }
      - { react: barbara, mood: neutral }
      - { cut: [clive, barbara] }
      - { speaker: clive, text: "What's it doing now?", audio: /awarebyte/voices/a-familiar-face/11-clive.mp3, ms: 1724, mood: tired }
      - { speaker: barbara, text: "Nothing. Which is rather the problem.", audio: /awarebyte/voices/a-familiar-face/12-barbara.mp3, ms: 2586, mood: neutral }
      - pause: 2000
      - { cut: none }
      - { camera: { size: medium, room: printer } }
      - { move: barbara, to: printer-side, wait: false }
      - { move: clive, to: printer }
      - { turn: clive, face: nw }
      - { hold_mug: viktor }
      - { move: viktor, to: office-left, wait: false }
      - pause: 1400
      - { speaker: barbara, text: "Alan's asked me to arrange an urgent payment. I'm trying to check the approval procedure.", audio: /awarebyte/voices/a-familiar-face/13-barbara.mp3, ms: 5956, mood: neutral }
      - { move: viktor, to: printer-aisle, wait: false }
      - { speaker: clive, text: "I thought he was at that conference.", audio: /awarebyte/voices/a-familiar-face/14-clive.mp3, ms: 2116, mood: sceptical }
      - { speaker: barbara, text: "He is. I've just spoken to him on video.", audio: /awarebyte/voices/a-familiar-face/15-barbara.mp3, ms: 2926, mood: neutral }
      - { move: viktor, to: printer-aisle }
      - pause: 1100
      - { cut: viktor }
      - { speaker: viktor, text: "How did he contact you?", audio: /awarebyte/voices/a-familiar-face/16-viktor.mp3, ms: 1646, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "WhatsApp.", audio: /awarebyte/voices/a-familiar-face/17-barbara.mp3, ms: 914, mood: neutral }
      - { cut: viktor, frame: near }
      - pause: 1500
      - { speaker: viktor, text: "Are you certain it was Alan?", audio: /awarebyte/voices/a-familiar-face/18-viktor.mp3, ms: 1802, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "Viktor, I've worked with the man for twelve years. I know what he looks like.", audio: /awarebyte/voices/a-familiar-face/19-barbara.mp3, ms: 5251, mood: disapproving }
      - pause: 1200

  # The same conversation, without a break. Viktor offers a possibility, not a verdict. Kay knows something nobody else does, because she booked it
  - id: something-doesnt-add-up
    name: "Something Doesn't Add Up"
    continues: true
    room: printer
    cast: { barbara: printer-side, clive: printer, viktor: printer-aisle, alan: away }
    objects: { certificate: by-printer, printer: fault }
    camera: { size: medium, room: printer }
    dialogue:
      - { hold_mug: viktor }
      - { turn: clive, face: se }
      - { cut: viktor }
      - { speaker: viktor, text: "I've been reading about something called deepfakes.", audio: /awarebyte/voices/a-familiar-face/20-viktor.mp3, ms: 3239, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "Deepfakes?", audio: /awarebyte/voices/a-familiar-face/21-barbara.mp3, ms: 1306, mood: neutral }
      - { cut: viktor }
      - { speaker: viktor, text: "They can make someone look and sound like somebody else. Even on a video call.", audio: /awarebyte/voices/a-familiar-face/22-viktor.mp3, ms: 4989, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "But it was him.", audio: /awarebyte/voices/a-familiar-face/23-barbara.mp3, ms: 1489, mood: neutral }
      - { cut: viktor, frame: near }
      - pause: 900
      - { speaker: viktor, text: "That's rather the point.", audio: /awarebyte/voices/a-familiar-face/24-viktor.mp3, ms: 1802, mood: deadpan }
      - { cut: barbara }
      - pause: 2200
      - { cut: none }
      - { camera: { size: medium, of: [kay, barbara, viktor] } }
      - pause: 700
      - { cut: kay }
      - { speaker: kay, text: "Sorry, lovely. Did you say you've just spoken to Alan?", audio: /awarebyte/voices/a-familiar-face/25-kay.mp3, ms: 3161, mood: curious }
      - { cut: barbara }
      - { speaker: barbara, text: "About ten minutes ago.", audio: /awarebyte/voices/a-familiar-face/26-barbara.mp3, ms: 1567, mood: neutral }
      - { cut: none }
      - { camera: kay-desk }
      - show: notice
        alt: "Kay's screen: the travel she booked for Alan. Outbound flight on Monday, departing at ten to nine. Flight time, eight hours and five minutes. It is now twenty to eleven."
        title: "Travel bookings: Alan"
        heading: "Global Innovation Summit"
        rows: [["Booked by", "Kay"], ["Outbound", "Monday, departs 08:50"], ["Flight time", "8 hours 5 minutes"], ["Time now", "10:40"]]
      - pause: 4200
      - show: none
      - { cut: kay }
      - { speaker: kay, text: "That's interesting.", audio: /awarebyte/voices/a-familiar-face/27-kay.mp3, ms: 1306, mood: concerned }
      - { cut: barbara }
      - { speaker: barbara, text: "What is?", audio: /awarebyte/voices/a-familiar-face/28-barbara.mp3, ms: 914, mood: neutral }
      - { cut: kay }
      - { speaker: kay, text: "He's supposed to be somewhere over the Atlantic.", audio: /awarebyte/voices/a-familiar-face/29-kay.mp3, ms: 2508, mood: concerned }
      - { cut: none }
      - { camera: { size: medium, of: [kay, barbara, viktor, clive] } }
      - pause: 2200
      - { cut: kay }
      - { speaker: kay, text: "I booked his flights.", audio: /awarebyte/voices/a-familiar-face/30-kay.mp3, ms: 1411, mood: neutral }
      - { react: clive, mood: sceptical }
      - { cut: clive, frame: near }
      - pause: 1000
      - { speaker: clive, text: "Blinking heck.", audio: /awarebyte/voices/a-familiar-face/31-clive.mp3, ms: 1567, mood: sceptical, perform: "[quietly, in real disbelief] Blinking heck." }
      - pause: 1800

  # Barbara decides. Report first, then ring the number the company already holds. Neither waits for the other
  - id: a-second-opinion
    name: "A Second Opinion"
    continues: true
    room: printer
    cast: { barbara: printer-side, clive: printer, viktor: printer-aisle, alan: away }
    objects: { certificate: by-printer, printer: fault }
    camera: { size: medium, of: [kay, barbara, viktor, clive] }
    dialogue:
      - { hold_mug: viktor }
      - { turn: clive, face: se }
      - { cut: viktor }
      - { speaker: viktor, text: "It may still have been him. Aeroplanes have Wi-Fi.", audio: /awarebyte/voices/a-familiar-face/32-viktor.mp3, ms: 3709, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "Well, nothing's leaving that account until I've established what's going on.", audio: /awarebyte/voices/a-familiar-face/33-barbara.mp3, ms: 4206, mood: neutral }
      - { cut: viktor }
      - { speaker: viktor, text: "Can you contact him independently?", audio: /awarebyte/voices/a-familiar-face/34-viktor.mp3, ms: 2038, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "I've got his number in the company directory.", audio: /awarebyte/voices/a-familiar-face/35-barbara.mp3, ms: 2351, mood: neutral }
      - { cut: kay }
      - { speaker: kay, text: "I'll check his travel arrangements.", audio: /awarebyte/voices/a-familiar-face/36-kay.mp3, ms: 1881, mood: neutral }
      - { cut: barbara }
      - { speaker: barbara, text: "And we need to tell Jane.", audio: /awarebyte/voices/a-familiar-face/37-barbara.mp3, ms: 2194, mood: neutral }
      - { cut: viktor, frame: near }
      - { speaker: viktor, text: "Now.", audio: /awarebyte/voices/a-familiar-face/38-viktor.mp3, ms: 758, mood: neutral }
      - pause: 600
      - { cut: none }
      - { camera: { size: wide, room: barbara-desk } }
      - { turn: clive, face: nw }
      - { move: viktor, to: viktor-desk, wait: false }
      - { move: barbara, to: barbara-desk }
      - { camera: barbara-desk }
      - { flack: open, chat: security }
      - { flack: message, from: barbara, at: "10:42", text: "@jane Reporting a suspicious payment request. A message and a video call on my own phone, both apparently from Alan, asking for an urgent payment outside the approval procedure. I suspect somebody is impersonating him. No payment has been made, and it is on hold." }
      - { flack: react, from: jane, emoji: eyes }
      - { flack: message, from: jane, at: "10:42", text: "Thank you, Barbara. Coming over." }
      - { flack: close }
      - show: notice
        alt: "The Doe Corp staff directory, open at Alan's entry. Barbara rings the mobile number the company holds for him, not the one the messages came from. It rings."
        title: "Doe Corp staff directory"
        heading: "Alan, Managing Director"
        rows: [["Mobile", "The number on file"], ["Calling", "Ringing…"]]
      - pause: 3200
      - show: notice
        alt: "No answer. It goes to voicemail. The payment is still on hold."
        title: "Doe Corp staff directory"
        heading: "Alan, Managing Director"
        rows: [["Mobile", "The number on file"], ["Calling", "No answer. Voicemail"], ["Payment", "On hold"]]
      - pause: 1200
      - { speaker: barbara, text: "Alan, it's Barbara. Ring me on the office number as soon as you can, please.", audio: /awarebyte/voices/a-familiar-face/39-barbara.mp3, ms: 4676, mood: neutral }
      - show: none
      - pause: 600

  # Jane asks one question, and says one thing. Then the printer, which nobody has touched
  - id: the-procedure
    name: "The Procedure"
    continues: true
    room: barbara-desk
    cast: { clive: printer, alan: away }
    objects: { certificate: by-printer, printer: fault }
    camera: barbara-desk
    dialogue:
      - { turn: clive, face: nw }
      - { camera: office }
      - { move: jane, to: security-door }
      - { move: jane, to: barbara-front }
      - { camera: { size: medium, of: [jane, barbara] } }
      - pause: 500
      - { cut: [jane, barbara] }
      - { speaker: jane, text: "Has any money been transferred?", audio: /awarebyte/voices/a-familiar-face/40-jane.mp3, ms: 1881, mood: neutral }
      - { speaker: barbara, text: "Absolutely not.", audio: /awarebyte/voices/a-familiar-face/41-barbara.mp3, ms: 2116, mood: neutral }
      - { speaker: jane, text: "Good. You've done exactly the right thing.", audio: /awarebyte/voices/a-familiar-face/42-jane.mp3, ms: 2586, mood: neutral }
      - pause: 700
      - { speaker: barbara, text: "The worrying thing is, Jane, I genuinely thought it was him.", audio: /awarebyte/voices/a-familiar-face/43-barbara.mp3, ms: 4362, mood: neutral }
      - { cut: jane, over: barbara }
      - pause: 700
      - { speaker: jane, text: "You don't need to be able to spot a deepfake, Barbara. That's why we have the procedure.", audio: /awarebyte/voices/a-familiar-face/44-jane.mp3, ms: 5068, mood: fond }
      - { cut: barbara }
      - pause: 2200
      - { cut: none }
      - { camera: printer }
      - { sound: printing }
      - { object: printer, state: printing }
      - { turn: clive, face: nw }
      - pause: 3000
      - { turn: clive, face: se }
      - { react: clive, mood: happy }
      - { cut: clive }
      - { speaker: clive, text: "There we are.", audio: /awarebyte/voices/a-familiar-face/45-clive.mp3, ms: 1149, mood: happy }
      - { react: barbara, mood: fond }
      - { cut: barbara }
      - { speaker: barbara, text: "Thank you, Clive.", audio: /awarebyte/voices/a-familiar-face/46-barbara.mp3, ms: 1228, mood: fond }
      - { react: clive, mood: sceptical }
      - { cut: clive, frame: near }
      - pause: 800
      - { speaker: clive, text: "I haven't touched it yet.", audio: /awarebyte/voices/a-familiar-face/47-clive.mp3, ms: 1724, mood: sceptical }
      - pause: 2000
      - { card: ["Later that afternoon, Alan confirmed through an independently verified channel that he had never requested the payment.", "No money was transferred."], ms: 9000 }

# The viewer advises Barbara, and the story then shows what she did. This time the character makes the right decision
decisions:
  payment:
    label: "Pause for thought"
    context: "Barbara has just spoken to someone who looks and sounds like Alan. He needs an urgent payment, but the request hasn't followed the usual procedure."
    ask: "What would you advise Barbara to do?"
    go: "See what Barbara did →"
    carries: "Whatever the advice, the story carries on with what Barbara really did."
    answers:
      - text: "Process the payment, because the video call has confirmed Alan's identity and the matter is urgent."
        heading: "That's a tempting choice"
        feedback: "A familiar face and voice can be convincing, but they don't replace established payment controls. Video and audio can both be manipulated."
      - text: "Keep the payment on hold, follow the approval procedure and contact Alan through an independent channel."
        correct: true
        heading: "Good call"
        feedback: "Exactly. An unusual request should be independently verified, and the normal approval process still applies regardless of who appears to be asking."
      - text: "Ask Alan to confirm the payment again in writing, replying through the same WhatsApp conversation."
        heading: "Understandable, but not enough"
        feedback: "Written confirmation might feel reassuring, but using the same conversation means you could still be communicating with the same impersonator."

takeaways:
  - { word: "Pause", text: "Be cautious of unusual or urgent requests, particularly those involving money, sensitive information or changes to established procedures." }
  - { word: "Verify", text: "Contact the person independently using trusted contact details. Follow the normal approval process, regardless of who appears to be asking." }
  - { word: "Report", text: "Report suspicious requests immediately, even if no money has been transferred." }
reassure: ["You don't have to be a deepfake expert to protect your organisation.", "Your security team is here to help."]

summary:
  happened: "While Alan was travelling to a conference, Barbara had a message on her own phone, and then a video call, from somebody who looked and sounded exactly like him, asking for an urgent payment of £85,000. Nothing had been raised in the finance system. She believed it was Alan, and still wouldn't pay without the approval procedure. Viktor raised the possibility of a deepfake, and Kay, who had booked his flights, knew he was supposed to be in the air. Barbara kept the payment on hold, reported it to Jane, and rang the number the company already held for him. Later, Alan confirmed he had never asked for it. No money was transferred."
  matters: "Barbara couldn't tell that the call was false, and neither could anybody watching. What protected the money wasn't spotting a fake. It was a request that had to follow the procedure whoever made it, a check made through a separate route she already trusted, and colleagues who said what they knew."
  do:
    - "Pause. Be cautious of unusual or urgent requests, particularly those involving money, sensitive information or changes to established procedures."
    - "Verify. Contact the person independently using trusted contact details. Follow the normal approval process, regardless of who appears to be asking."
    - "Report. Report suspicious requests immediately, even if no money has been transferred."

behind:
  intro: "Optional, and a bit more technical. The Doe Corp story is made up. It hasn't been recreated or tested in my lab, and no real person's face or voice was imitated to make it: the caller is the same drawing and the same voice as the real Alan."
  terms:
    - { name: "Deepfakes", about: "Pictures, sound or video made or altered with artificial intelligence so that somebody appears to say or do something they didn't. Some are obvious. Some aren't, and they're improving, so there is no reliable list of signs to look for." }
    - { name: "AI-generated and manipulated audio and video", about: "A voice can be imitated from recordings of somebody speaking, and a face from pictures and video of them. Senior people who speak in public leave plenty of both. A call can look and sound right and still not be the person." }
    - { name: "Executive impersonation", about: "Pretending to be somebody senior, because people are quicker to help the person in charge and slower to question them. It's often called CEO fraud. Alan was a good choice: everybody knew he was travelling, and his real messages are enthusiastic and in a hurry too." }
    - { name: "Business email compromise and payment fraud", about: "Fraud that works by impersonating a trusted contact, an executive, a supplier or a colleague, to have money sent or payment details changed. It began with email, and the same trick now arrives by message, telephone and video call. The channel changes. The request doesn't." }
    - { name: "Social engineering", about: "Getting a person to do something, instead of breaking the technology. Nothing at Doe Corp was hacked in this story. Somebody simply asked, convincingly." }
    - { name: "Authority and urgency", about: "The two levers in nearly every payment fraud. Authority makes it awkward to say no, and urgency removes the time to check. Together they're a reason to slow down. A genuine urgent payment survives a ten-minute check." }
    - { name: "Independent verification", about: "Checking a request through a different route from the one it arrived by. Barbara rang Alan herself. Replying in the same conversation, or ringing a number given in it, only reaches whoever sent the request." }
    - { name: "Trusted contact information", about: "Details you held before the request arrived and found for yourself: the staff directory, a supplier's record, a number you've used before. Anything supplied in the message, or on the call, doesn't count." }
    - { name: "Segregation of duties", about: "No one person asks for a payment, approves it, makes it and checks it. It means a fraudster has to fool several people instead of one, and it protects the member of staff as much as the company." }
    - { name: "Dual approval for significant payments", about: "Above a set amount, a second person has to release a payment. It's the reason Barbara couldn't have sent the money alone, however convincing the call had been." }
    - { name: "Established financial controls", about: "The approval procedure isn't there because anybody doubts Barbara or Alan. It's there so that nobody has to decide, in a hurry, whether a face is real. The procedure asks a different question: has this request come the proper way?" }
    - { name: "Reporting attempted fraud and near misses", about: "Barbara reported it before she knew what it was, and although nothing had been paid. An attempt that failed is still worth knowing about: the same people may be trying somebody else, and a callback doesn't have to succeed before Security is told." }
    - { name: "What the flight did and didn't show", about: "Kay knew Alan was supposed to be in the air. That was a reason to doubt the call, and not proof: aeroplanes have Wi-Fi, and travel plans change. It took the independent check to settle it." }
    - { name: "What was and wasn't established", about: "In the story, Alan confirmed that he never asked for the payment, so the request was fraudulent. How the caller's face and voice were produced was never examined, on screen or off. Nobody needed to know in order to stop it." }
  real:
    heading: "Inspired by real incidents"
    about: "Doe Corp is fictional. This kind of fraud isn't. In May 2024 the engineering firm Arup was reported to be the company behind a fraud in Hong Kong earlier that year. According to those reports, a finance employee received a message that claimed to come from the chief financial officer, joined a video conference with what appeared to be the CFO and other colleagues, and afterwards made a number of transfers to five bank accounts: about 200 million Hong Kong dollars, roughly 25 million US dollars. A spokesperson for Arup told reporters that fake voices and images had been used. The reports say he had put aside his initial suspicions, and realised what had happened after checking with the head office. The Doe Corp story is not a reconstruction of that case: the details differ, nothing from a real attack is shown or reproduced, and here the payment was never made."
    sources:
      - { name: "Fortune (17 May 2024)", title: "A deepfake 'CFO' tricked the British design firm behind the Sydney Opera House in $25 million scam", url: "https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/", about: "Quotes Arup's spokesperson confirming that fake voices and images were used, and reports that the employee realised after checking with the UK head office." }
      - { name: "CFO Dive (17 May 2024)", title: "Scammers siphon $25M from engineering firm Arup via AI deepfake 'CFO'", url: "https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-via-ai-deepfake-cfo/716501/", about: "Reports that Arup notified Hong Kong police in January 2024, that the payments went to five bank accounts, and that the company gave no further details while the investigation continued." }
      - { name: "FBI public service announcement I-120324-PSA (3 December 2024)", title: "Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud", url: "https://www.ic3.gov/PSA/2024/PSA241203", about: "Official warning that criminals generate video for real-time video chats with supposed company executives and other authority figures, and use cloned voices to ask for payments. It advises ending the call, finding the contact details yourself and ringing back." }
      - { name: "National Cyber Security Centre, Ireland (25 July 2025)", title: "Protecting Against Business Email Compromise and Payment Fraud", url: "https://ncsc.gov.ie/pdfs/NCSC_BEC_Guidance.pdf", about: "Official guidance. It recommends a call-back check using known contacts, dual approval for payments over a set amount and separation of duties in finance, and says not to assume a call is genuine because the voice sounds familiar." }
  note: "The Global Innovation Summit, the partnership, the amount, the finance system, the staff directory and the travel booking are invented. No real company, executive, bank or payment appears. A real messaging app is named in the dialogue because that is what people call it; the screens shown are drawings, not that app."
---

---
layout: post
title: "Is Your Kill Switch Safe to Press?"
subtitle: "Chernobyl had an emergency shutdown button. Pressing it probably made things worse."
phase: Defend
stack: [Raspberry Pi, Keycloak]
description: "What the Chernobyl disaster can teach incident responders about emergency shutdowns, quiet dashboards and known flaws nobody fixed, and the tests I'm planning for an AZ-5 button in my home lab."
tags: [doe-corp, homelab, incident-response, identity, keycloak]
date: 2026-12-18
volume: "01"
---

> "3.6 roentgen. Not great, not terrible."

I'm watching *Chernobyl*, and this is the scene where it stopped being history and started sounding like work. The dosimeter has reached its maximum reading, and everyone in the room mistakes that number for how bad things really are. Security has its own version of that meter, and I'll come back to it.

That scene is about not knowing how bad it is. But the damage was done a little earlier, when somebody pressed the button that was supposed to make everything safe.

At 01:23:40 on 26 April 1986, someone in the control room of Chernobyl's Unit 4 pressed AZ-5, the emergency shutdown button. It was meant to drop the control rods into the reactor and stop it. Within seconds the power surged, and the reactor was destroyed.

<!--more-->

People died, and many more lost their homes or their health. Nothing that happens to a company's login page belongs on the same scale, and I'm not claiming it does. But the decisions leading up to that button are ones incident responders will recognise, and I'm about to fit an emergency shutdown to my own lab.

## The button that made it worse

The control rods had a design flaw. Each had a graphite section below the part that absorbs neutrons. When a rod started from fully withdrawn, its first movement pushed water out of the bottom of the core and put graphite in its place, which *raised* the reaction there before the rest of the rod could lower it.

Normally that didn't matter much. That night most of the rods were withdrawn and the reactor was unstable at low power. The international review, [INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf), concluded that the most likely final event was the shutdown itself. It also says we may never know for certain, and that this hardly matters: a flaw like that should never have been left in place.

Security has graphite tips too. They're containment steps that look safe and aren't:

- **Pulling the power** on a compromised server, and losing everything that was only in memory.
- **Disabling every account**, including the ones your responders need.
- **Blocking one thing the attacker uses**, and telling them you've noticed before you know what else they have.

You press the button because things are already bad, which is exactly when its side effects are hardest to deal with.

## They already knew

The flaw wasn't a surprise to everyone. It was found in tests in 1983, at the Ignalina plant in Lithuania and at Chernobyl Unit 4 itself, the reactor that exploded. Other plants were told that restrictions would follow. INSAG-7 says they were never imposed, and that "apparently the matter was forgotten".

Anyone who has run a risk register knows that sentence. The finding was real, somebody wrote it down, a fix was promised, and then nobody owned it. A known flaw without an owner and a date is just a well-documented surprise.

## The test that slipped to the night shift

The reactor was being shut down for maintenance, and the plan was to run a safety test on the way. Then Kyiv's grid controller asked for the electricity, so the test waited about nine hours. It had been due on the day shift, and the night shift ran it instead.

By then the power had dropped far below the planned level, to about 30 MW, and only recovered to around 200 MW. The plan called for 700 or more. [They went ahead anyway](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/appendices/chernobyl-accident-appendix-1-sequence-of-events).

The security version is the change window that overruns. The people who planned it go home, the conditions no longer match the plan, some alerts are still muted, and stopping now feels harder than carrying on. The useful control there isn't technical. It's agreeing in advance what would make you stop, and who is allowed to say so.

## 3.6 roentgen

Back to that dosimeter. 3.6 was the most it could show, so 3.6 is what got reported. The real figure was far higher.

The cybersecurity equivalent is **false confidence in security telemetry**. It's like assuming an environment is secure because your EDR or SIEM isn't reporting anything worse, without understanding the limitations of your detection coverage.

"No alerts" can mean nothing is happening. It can also mean the laptop never had the agent installed, the log source died on Tuesday, or nobody wrote a rule for what the attacker is doing. From across the room, they all look the same. So the question to ask of a quiet dashboard is: **what's the highest number this thing can show me?**

I've already done this to myself. My first alert in the lab counted failed sign-ins per account, and [a password spray walked straight past it](/watching-sign-ins-password-spray/). The screen was calm because I was measuring the wrong thing.

## Who tells whom

The explosion was in the early hours of 26 April. The nearby town of Pripyat was evacuated the next day. The wider world found out on 28 April, after [radiation alarms went off at Forsmark](https://sverigesradio.se/artikel/25-years-after-chernobyl-how-sweden-found-out), a nuclear plant in Sweden, and the Soviet Union confirmed an accident that evening.

If your customers, a journalist or a stranger on the internet tell you about your own breach, you've lost control of the story. Worse, the people affected have lost time they could have used to protect themselves.

## It wasn't just the operators

The first international report, in 1986, put most of the weight on the operators. INSAG-7 revised that in 1992. The operators did make serious mistakes, and it says so, but it gave much more weight to the reactor's design and to a poor safety culture throughout the whole system.

We still write the first version of that report all the time. "A user clicked a link" is where a lot of incident reviews stop. The better questions are why one click was enough, and who already knew that it was.

## The button

So, naturally, I've bought one.

It's a replica AZ-5 button for the front of the [Doe Corp](/lab/) rack. The replica is for show. The real work will be done by two big programmable buttons on a keyboard plugged into one of the Pis, which have to be held down together for two seconds so that nobody shuts down a company while dusting.

The button is still in the post, but the drill is ready for it. Shutters drop over every doorway on the lab's pixel-art screen, the lights go red, the staff freeze, and nothing real is touched.

![The lab screen during a drill: a red banner reading "AZ-5 pressed, Doe Corp isolated", the pixel-art office lit red with striped shutters over the doorways, the receptionist asking "Who pressed that?!", and a side panel saying nothing real is cut off.](/images/doe-corp-az5-drill.png){: width="1280" height="400" loading="lazy"}
*The drill. Kay would like a word with whoever pressed it.*

Once it's wired up, the plan is for it to:

1. End every Keycloak session, so stolen ones stop working.
2. Disable the account under attack.
3. Cut the Outside network off from the login page, once my firewall is built.
4. **Leave the server switched on and sending its logs**, because the evidence is the part I can't get back.

Reopening will be a typed command and not a button. Pressing it should be easy. Undoing it should be deliberate.

## What I'm going to test

I don't want to find my graphite tips during a real incident, so I'll go looking for them:

| Test | Question | What would worry me |
|---|---|---|
| **Time to contain** | I run a password spray and press the button. How long from the first alert to the attacker being out? | Minutes spent deciding whether to press it |
| **Graphite tips** | What else did the button break? Can real staff work? Can I still get in? | Locking myself out of my own response |
| **The stolen session** | Does a session taken before the press really stop working afterwards? | An app that keeps trusting its own session after Keycloak has ended it |
| **3.6 roentgen** | I stop the logs reaching Security. Does anything tell me? | A calm, green, completely blind dashboard |
| **The reset** | How long does it take to reopen safely, and how do I know it's safe? | Switching everything back on, attacker included |
| **The night shift** | Could someone else do it from my written instructions alone? | Steps that only exist in my head |

My prediction: all of them will fail. That's the point of running them now, while the only company at risk is fictional.

The one I'd expect to catch people out is the third. Ending a session in the login system doesn't always end it in every app that trusted it.

## Try this without a button

You don't need a lab or a big red button to borrow the idea. Pick the most drastic thing you'd do in an incident, such as disabling an account, isolating a laptop or taking a site offline, and answer four questions:

1. **Who is allowed to do it**, at 1am, without asking anyone?
2. **What else does it break?**
3. **What evidence does it destroy?**
4. **When did you last try it?**

If the answer to the last one is "never", you don't have a kill switch. You have a theory about one.

I'll publish the results once the button is wired up, including whatever breaks.

---

*The history here comes mainly from [INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf), the International Atomic Energy Agency's 1992 report, and the World Nuclear Association's [sequence of events](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/appendices/chernobyl-accident-appendix-1-sequence-of-events). The series is excellent, but it's a drama, so I've used it as a starting point and not as a source. Doe Corp is fictional, and the tests only touch my own systems.*

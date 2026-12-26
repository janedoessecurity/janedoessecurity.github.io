---
layout: post
title: "Is Your Kill Switch Safe to Press?"
subtitle: "Chernobyl had an emergency shutdown button. Under the wrong conditions, it made things worse. What about yours?"
phase: Defend
stack: [Raspberry Pi, Keycloak]
description: "What the Chernobyl disaster can teach incident responders about emergency shutdowns, quiet dashboards and known flaws nobody fixed, and the tests I'm planning for an AZ-5 button in my home lab."
tags: [doe-corp, homelab, incident-response, identity, keycloak]
date: 2026-12-18
desk: threat-research
type: research
label: designed
volume: "01"
dosimeter: "36-roentgen"
image: /images/og-is-your-kill-switch-safe-to-press.png
image_alt: "The pixel-art Doe Corp office during an emergency shutdown drill, under a red banner reading: AZ-5 pressed, Doe Corp isolated."
staff: [jane]
---

> "3.6 roentgen. Not great, not terrible."

I'm watching HBO's *Chernobyl* (great series) and this is the scene that first reminded me of Security incident response.

The dosimeter has reached the limit of what it can measure. Its reading is mistaken for the severity of the incident.

Security has its own version of that dosimeter. But before we get to detection, there's a rather more uncomfortable question: containment.

On 26 April 1986, the emergency shutdown button at Chernobyl's Unit 4 was pressed. Known as AZ-5, it was designed to stop the nuclear reaction. Under the conditions present that night, it likely contributed to the destruction of the reactor.

<!--more-->

Growing up, my community welcomed children affected by the Chernobyl disaster each year. Watching the series as an adult has made me reflect on the events in a different way, particularly the role of engineering, human decision making, and organisational culture.

Don't get me wrong: the human consequences of Chernobyl are incomparable to those of a corporate security incident, but its lessons about engineering, risk and organisational behaviour are remarkably transferable.

## The button that made it worse

The reactor's control rods had a design flaw. Under certain conditions, inserting them could briefly increase reactivity before reducing it.

The very mechanism designed to make the reactor safe could make it more dangerous.

The International Atomic Energy Agency's subsequent investigation, [INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf), identified the emergency shutdown as the likely final trigger, although the precise circumstances remain uncertain.

Security has its own graphite tips:

| Containment action | Unintended consequence |
|---|---|
| Powering off a compromised server | Losing volatile forensic evidence |
| Revoking every user's access | Locking out the incident responders |
| Isolating a compromised endpoint | Losing remote investigative access |
| Blocking malicious infrastructure | Alerting an adversary before the full compromise is understood |
| Applying an emergency network rule | Interrupting critical business services |

None of these actions is inherently wrong. The problem is assuming that a defensive action is safe simply because it is defensive.

**Containment has a blast radius too.**

## They already knew

The shutdown flaw had been identified in 1983. Restrictions were proposed, but according to INSAG-7, they were never implemented:

> "Apparently the matter was forgotten."

Anyone who has experienced a security risk register will recognise the uncomfortable familiarity of that sentence.

A finding was documented and remediation was anticipated but the risk remained.

A known flaw without an owner and a deadline is just a well-documented surprise.

## The test that slipped to the night shift

The safety test had originally been scheduled for earlier in the day. A request from the electricity grid delayed it, and the night shift inherited the task.

By the time the test proceeded, the reactor was operating under [substantially different conditions](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/appendices/chernobyl-accident-appendix-1-sequence-of-events) from those originally intended.

The security equivalent is the change window that overruns. The engineers who planned it have gone home, the environment no longer matches the original assumptions, and stopping feels increasingly inconvenient.

The useful control here isn't necessarily technical.

It's establishing clear abort criteria, and giving people the authority to invoke them.

**A runbook should tell you when to stop, not just how to proceed.**

## 3.6 roentgen

Back to that dosimeter.

Its reading tells us more about the instrument's capabilities than it does about the incident.

In security, a quiet dashboard can mean several things:

- Nothing malicious is happening.
- The endpoint doesn't have an agent installed.
- A log source stopped ingesting events on Tuesday.
- The attacker is doing something your detection rules don't cover.

From across the room, they all look remarkably similar.

I encountered my own version of this at Doe Corp. My initial detection counted failed authentication attempts per account, allowing [a password spray to walk straight past it](/watching-sign-ins-password-spray/).

The dashboard was quiet. The attack wasn't.

Before celebrating the absence of alerts, it's worth understanding what your monitoring infrastructure is incapable of seeing.

## Who tells whom

The wider world learned of the Chernobyl disaster after [radiation alarms were triggered at a nuclear power plant in Sweden](https://sverigesradio.se/artikel/25-years-after-chernobyl-how-sweden-found-out).

The equivalent in incident response is discovering that someone outside your organisation already knows about your breach.

External detection isn't necessarily a failure in itself. What matters is how quickly the organisation acknowledges, investigates and communicates the incident.

Delayed communications cost affected people time they could have used to protect themselves.

Incident communications are a security control, not merely a public relations exercise.

## It wasn't just the operators

The original international assessment placed considerable emphasis on operator error. The revised investigation in 1992 attributed greater significance to the reactor's design and the wider safety culture.

We still write versions of that first report in cybersecurity.

> Root cause: user clicked a phishing link.

That describes an event. It doesn't necessarily explain the failure.

- Why was one click sufficient?
- Which controls were expected to prevent or detect the compromise?
- Were those controls working?
- Were the weaknesses already known?

A good post-incident review examines the system that allowed a mistake to become an incident, rather than simply identifying the person who made it.

## The button

Naturally, I've now bought an AZ-5 button for my home lab.

It's a replica AZ-5 button for the front of the [Doe Corp](/lab/) rack.

The replica is decorative. The actual containment mechanism will use two programmable buttons connected to one of the Raspberry Pis, held simultaneously for two seconds.

Nobody should inadvertently shut down a company while dusting.

The button is still on its way in the post, but the simulation is ready. Shutters descend across the Doe Corp pixel-art office, the lights turn red, and the staff stop what they're doing.

For now, it's entirely cosmetic. No real services are affected.

[View the Doe Corp emergency containment drill](/lab/#infrastructure)

![The lab screen during a drill: a red banner reading "AZ-5 pressed, Doe Corp isolated", the pixel-art office lit red with striped shutters over the doorways, the receptionist asking "Who pressed that?!", and a side panel saying nothing real is cut off.](/images/doe-corp-az5-drill.png){: width="1280" height="400" loading="lazy"}
*Kay would like a word with whoever pressed it.*

Once implemented, the containment workflow will attempt to:

1. Terminate active sessions in Keycloak.
2. Disable the suspected compromised account.
3. Restrict external access to the authentication service once the firewall is implemented.
4. Preserve administrative access, forensic evidence and security telemetry.

The intention is to contain the compromise without compromising the investigation.

Restoration will require a separate, deliberate command.

Pressing the button should be easy. Undoing it shouldn't be.

## Finding my own graphite tips

Before trusting the containment mechanism, I want to understand how it fails.

| Test | What I'm looking for |
|---|---|
| **Time to contain** | Time between detection, the decision to contain and verified containment |
| **Blast radius** | Unintended disruption to legitimate users and administrative access |
| **The stolen session** | Whether an existing application session or access token remains usable after containment |
| **3.6 roentgen** | Whether the loss of security telemetry generates its own alert |
| **Partial failure** | Whether a failed containment action is visibly reported rather than silently ignored |
| **Recovery** | Whether normal service can be restored safely without restoring the attacker's access |
| **The night shift** | Whether someone unfamiliar with the lab could execute the documented runbook |

The test that particularly interests me is session revocation.

Terminating a session at the identity provider doesn't necessarily invalidate an access token already issued to an application, or terminate a session maintained by that application independently.

In other words, Keycloak might tell me that the user has been logged out while the attacker continues using a service that previously authenticated them.

[Keycloak's documentation](https://www.keycloak.org/docs/latest/server_admin/index.html#signing-out-all-active-sessions) acknowledges this distinction.

I'll need to verify containment from the application's perspective, not simply trust the response from the administrative API.

I'd be surprised if everything works on the first attempt.

That's rather the point. The only company at risk here is fictional.

## Try this without a button

You don't need a Raspberry Pi, a replica Soviet control panel or a small workforce of pixelated employees.

Pick the most disruptive action your security team might take during an incident and ask five questions:

1. Who is authorised to initiate it at 1 am?
2. What else does it break?
3. What evidence or visibility might it destroy?
4. How do you independently verify that containment succeeded?
5. When did you last test it?

If the answer to the last question is *never*, you don't have a tested kill switch.

You have a theory about one.

This would also make a useful addition to a tabletop exercise. Rather than focusing solely on how the team responds to an attack, introduce a complication: the containment action itself causes an outage, disrupts security telemetry or locks out the responders. How does the team respond when the response becomes part of the incident?

A tabletop exercise can expose gaps in decision making, ownership and communication. A technical exercise can reveal if the containment mechanism actually behaves as expected. Both have value.

I'll publish the results once the mechanism is operational, including whatever breaks.

---

*Historical sources: [INSAG-7](https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf), the International Atomic Energy Agency's 1992 report, and the World Nuclear Association's [sequence of events](https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/appendices/chernobyl-accident-appendix-1-sequence-of-events). HBO's Chernobyl provided the inspiration rather than the historical evidence. Doe Corp is fictional, and all experiments are confined to my own lab.*

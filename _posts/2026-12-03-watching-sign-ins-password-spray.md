---
layout: post
title: "Catching a Password Spray"
subtitle: "I was counting the wrong thing."
date: 2026-12-03
desk: identity
type: experiment
label: tested
phase: Detect
result: "A per-account rule missed a spray across all six accounts; counting distinct accounts failing together caught it."
attack: [T1110.003, T1110.001]
environment: "Keycloak on a single Raspberry Pi on my home network, before the lab had networks of its own"
stack: [Raspberry Pi, Keycloak]
description: "While the networking kit is in transit, I put Keycloak on a single Raspberry Pi and built a screen that reacts to real sign-ins — then used it to show why catching a password spray needs a different rule from catching a brute-force."
image: /images/og-watching-sign-ins-password-spray.png
image_alt: "Catching a Password Spray. I was counting the wrong thing."
volume: "03"
tags: [doe-corp, homelab, identity, detection, keycloak]
staff: [jane]
---

The networking kit for the [Doe Corp lab](/building-my-home-security-lab/) — the gateway and the switch — is still in transit. Rather than wait, I set up the first piece that doesn't need the network at all: the login system. One Raspberry Pi, [Keycloak](https://www.keycloak.org/) on it, and six fictional staff accounts.

Then I did the thing I actually wanted to do, which was make the logins *visible*.

<!--more-->

A plain log file tells you everything and shows you nothing. So I gave the lab a front desk. The [pixel-art visualiser](/lab/) I'd been using to explain the design now reads Keycloak's event log and reacts to it live, on a little screen next to the Pi. The receptionist — Kay, who *is* Keycloak — greets each member of staff by name when they sign in, and calls out the ones who get their password wrong.

![The lab screen: the pixel-art Doe Corp office, the receptionist at the front desk with a speech bubble reading "Morning, Jim!", and the side panel showing a live sign-in event for Jim Doe.](/images/doe-corp-signin-morning.png){: width="1280" height="400"}
*A normal sign-in. Kay — the receptionist, who is really Keycloak — greets each member of staff by name as they arrive.*


It is, I'll admit, mostly for fun. But building it turned into a genuinely useful detection lesson, and that's the rest of this post.

## The naive rule

The first alert I wrote was the obvious one: **too many failed sign-ins for one account**. Five wrong passwords for `jim.doe` in five minutes, and Security lights up. That catches someone sitting there guessing at a single account — a brute-force — which is exactly what you'd expect to catch.

![The lab screen with a red alert panel titled "ALERT · FAILED SIGN-INS" naming a single account, joan.doe, with five failures in five minutes, and the security analyst reacting.](/images/doe-corp-alert-bruteforce.png){: width="1280" height="400" loading="lazy"}
*The first rule: five wrong passwords for one account trips a brute-force alert. Useful — but it's watching one door at a time.*


It felt complete. It wasn't.

## Why spraying walks straight past it

A **password spray** turns brute-force on its side. Instead of many guesses against one account, the attacker tries *one* likely password against *many* accounts, then waits, then tries the next password against all of them. The logic is simple: most places lock an account after a handful of wrong tries, so staying at one or two guesses per account keeps every counter below the threshold. Spread the attempts across enough people and one weak password is often all it takes to get in.

Here's the problem with my rule, drawn out on the screen. I ran a spray across all six Does — a single wrong password each.

![The lab screen during a spray: the attacker's van parked on the street and the receptionist saying "That's not John's password", while the Security side of the panel stays quiet with no alert.](/images/doe-corp-spray-silent.png){: width="1280" height="400" loading="lazy"}
*A spray in progress — one wrong password against every member of staff. The van's outside and Kay clocks each miss, but no single account has failed enough to trip the alert. Security sees nothing.*


The van showed up. Kay grumbled at each bad guess. And the Security side stayed quiet, because no single account had failed enough times to matter. From where my alert was looking, nothing was wrong. Six accounts each having "one bad login" is, individually, a Tuesday.

The attack was invisible precisely because I was counting the wrong thing.

## Counting the right thing

The fix isn't a bigger number — it's a different question. The brute-force rule asks *"how many times has this account failed?"* The spray rule has to ask *"how many different accounts are failing at once?"*

So I added a second alert that watches the whole login page instead of each account on its own: **several distinct accounts seeing failures inside the same short window**. Same attack as before, one wrong password each — but now:

![The same spray, now with a red alert panel titled "ALERT · PASSWORD SPRAY" reading six accounts hit and the total failures in five minutes, and the analyst saying "A spray — many accounts, few tries each."](/images/doe-corp-spray-alert.png){: width="1280" height="400" loading="lazy"}
*The same attack, with the second rule watching. Counting distinct accounts instead of tries-per-account turns an invisible spray into an obvious one.*


The two rules live side by side and answer to different threats. Keep hammering one account and the per-account rule still trips. Fan out across everyone and the spray rule catches what the first one was built to ignore.

## The takeaway

The lesson travelled further than the toy. **Detecting a brute-force and detecting a spray are not the same job**, even though both are "lots of failed logins." One is a count per account; the other is a count across accounts. A monitoring setup that only does the first has a blind spot shaped exactly like the second — and spraying is one of the most common ways real intrusions start, because it only needs one person to have reused a weak password.

When this moves onto the real segmented lab, that spray rule becomes a proper alert in Loki and Grafana, watching the same Keycloak events. The receptionist was the fun way in. The useful part is the question she made me ask: *am I counting per account, or across the login page?*

A log file would have told me all of this. It just wouldn't have made me *look*.

![The Doe Corp lab on a desk: a 10-inch rack with the wide screen at the top running the pixel-art office mid-alert, a purple LED strip down the middle, and the Raspberry Pi with its fan at the bottom, cables trailing out.](/images/doe-corp-screen-desk.jpg){: width="1600" height="1205" loading="lazy"}
*One Pi, one odd little screen, and a receptionist who notices.*

---

*This ran on a single Pi on my home network — no segmentation yet. Everything here is the [Doe Corp lab](/lab/): fictional company, fictional staff, my own systems. Nothing in it touches a real account.*

---
layout: post
title: "What Account Lockout Really Stops"
subtitle: "It kills the guessing. The spray walks straight past it."
date: 2026-12-03
desk: identity
type: experiment
label: tested
phase: Defend
result: "Lockout ended guessing after five tries but never fired on a spray; the cross-account rule caught it at four accounts."
attack: [T1110.001, T1110.003, M1036, M1032]
environment: "Keycloak on a single Raspberry Pi on my home network, before the lab had networks of its own"
stack: [Raspberry Pi, Keycloak]
description: "I turned on account lockout in the lab and watched it kill a password-guessing attack outright — then watched a spray walk straight past it. A short post on why lockout is necessary but not sufficient, and the trap it quietly sets for you."
image: /images/og-what-account-lockout-stops.png
image_alt: "What Account Lockout Really Stops. It kills the guessing. The spray walks straight past it."
volume: "01"
tags: [doe-corp, homelab, identity, defence, keycloak]
staff: [jane]
awarebyte: "A locked-account campaign for the workplace is planned from this article."
---

[Last time](/watching-sign-ins-password-spray/) I built a front desk for the lab — a screen that watches Keycloak's sign-ins and calls out a password spray. But watching is only half the job. A receptionist who notices a break-in and does nothing is just a very reliable witness. So this time I turned on an actual defence and leaned on it to find out where it holds.

<!--more-->

The defence is the oldest one there is: **account lockout**. Guess wrong too many times and the account stops answering. Keycloak calls it brute-force protection, and switching it on is one toggle plus a threshold — I set mine to lock an account after five failed sign-ins.

## It kills the guessing outright

I pointed the attack at a single account and let it guess. Five wrong passwords for `john.doe`, and on the fifth the door shut.

![The lab screen showing a green panel titled "DEFENDED · ACCOUNT LOCKED" for john.doe, reading "too many failures — blocked even with the right password", with the receptionist noting the account is locked.](/images/doe-corp-locked.png){: width="1280" height="400"}
*Five wrong guesses and `john.doe` locks. After that the account refuses everyone — including the correct password. The guessing attack isn't slowed down; it's over.*


The part that makes it worth having: once the account is locked, **even the right password is refused**. The attacker can finally guess correctly and it changes nothing — the account won't open for anyone until the lockout clears. And Keycloak gives nothing away. A locked account returns the exact same "invalid credentials" message as a plain wrong password, so the attacker can't even tell their guess landed. Good.

If every attack were a brute-force, I could stop reading here.

## The spray walks straight past it

Here's the catch, and it's the same shape as last time. Lockout counts failures **per account**. A password spray is built precisely to keep every per-account counter low: one guess each, fanned across everyone. So I ran the spray again with lockout now switched on — one wrong password against each member of staff.

Not one account locked. Every counter sat at a single failure, nowhere near five. What tripped instead was the *other* rule — the cross-account one from last time, which flags several distinct accounts failing together. By the fourth, Security lit up.

![The same lab screen during a spray, with a red "ALERT · PASSWORD SPRAY" panel reading four accounts hit and four failures in five minutes, "few tries each, so per-account limits miss it", and the analyst saying "A spray — many accounts, few tries each."](/images/doe-corp-spray-vs-lockout.png){: width="1280" height="400" loading="lazy"}
*The same spray, now with lockout switched on. Four accounts failing trips the cross-account rule — but every per-account counter is sitting at one, nowhere near the five-strike lock. Detection caught it; the lock never fired.*


Lockout and detection weren't the same job done twice. Lockout stops someone leaning on one door; detection notices someone trying every door once. Different attacks, different controls, and neither one replaces the other.

## The trap in the lock

There's a sting to lockout that's easy to miss while you're busy thinking about keeping attackers *out*. Because anyone can trigger it with wrong passwords, anyone can trigger it **on purpose**. Five bad guesses at your CEO's username and their account is locked — no password required, no break-in at all. Point that at every account at once and you've shut the whole company out of its own systems without getting into anything. The control that keeps attackers out is also a switch for locking staff out, and the harder you tune it, the easier that switch is to flip.

That's the real lesson of the afternoon: a defence has a cost and a blast radius, and *"turn the number down until it feels safe"* is how you quietly trade a break-in risk for an outage risk.

## So what actually stops a spray?

Lockout doesn't — not on its own. The thing that genuinely beats a spray is making the password not enough: **a second factor**. A reused `Spring2026!` that happens to work is still only one factor; put MFA or a passkey in front of it and a correct-but-sprayed password opens nothing. That's the next thing I want to add to the lab — and the next time Kay the receptionist should get to turn someone away at the door *even when they had the right password*.

For now the shape is clear enough to write down:

- **Lockout** stops guessing against one account. Necessary — and a self-inflicted outage waiting to happen.
- **Detection** notices guessing spread across many accounts. Necessary — and stops nothing by itself.
- **A second factor** is what actually makes a sprayed password worthless.

Three different jobs. The mistake is thinking any one of them is *the* answer.

---

*This ran on a single Pi on my home network — no segmentation yet. Everything here is the [Doe Corp lab](/lab/): fictional company, fictional staff, my own systems. Nothing in it touches a real account.*

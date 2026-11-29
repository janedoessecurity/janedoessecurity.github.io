---
layout: post
title: "Meet Doe Corp: The Company I Built to Hack"
date: 2026-11-28
tags: [doe-corp, identity, social-engineering, homelab, keycloak, detection-engineering]
---

On Monday, Jim Doe approved a login prompt he didn't ask for. It popped up on his phone eleven times while he was trying to eat his lunch, and on the twelfth he tapped "Approve" just to make it stop.

By Tuesday, I owned the company.

Luckily, the company isn't real.

{% include doe-corp-hq.html scene="mfa-fatigue" title="Animated pixel-art scene: an attacker outside Doe Corp sends Jim Doe repeated login prompts until he approves one, walks in as Jim, and gets caught by Security" %}

*Jim's lunch break, as it happened. Press play, or step through it beat by beat.*

Doe Corp is a fictional business I've built in my home lab, complete with staff, a login system and some questionable security habits. Over this series I'm going to attack it the way real attackers go after organisations today: not by smashing through firewalls, but by logging in. Stolen passwords, convincing phishing emails, login prompts approved at the wrong moment, a friendly phone call to the help desk. Then I'll switch sides, dig through the logs, work out how to catch each attack, and fix the hole it came through.

Why "Doe"? Jane Doe is the classic placeholder for an anonymous person, the name you use when you don't know who someone really is. That felt right for a series about identity, where the whole game is convincing a system that you're someone you're not. So everyone who works here is a Doe. Including me.

---

## Why identity?

Hollywood hacking is green text scrolling down a screen and someone muttering "I'm in." Real hacking is increasingly boring to watch, because the attacker doesn't break in. They log in.

To be fair to the exploit crowd, the [2026 Verizon Data Breach Investigations Report](https://helpnetsecurity.com/2026/05/20/verizon-2026-dbir-findings) found that exploited vulnerabilities overtook stolen credentials as the most common way in for the first time, at 31% of breaches. But add up phishing (16%), credential abuse (13%) and pretexting (6%, newly tracked this year) and getting in through people and their logins still accounts for over a third of breaches. Credential abuse also turns up somewhere in the attack chain in 39% of them. Why hunt for a clever exploit when somebody's password is for sale, or when you can simply ask for it nicely?

And "asking nicely" works. In 2023, attackers [reportedly took down large parts of MGM Resorts' systems](https://www.nbcnews.com/tech/security/mgm-las-vegas-hackers-scattered-spider-rcna105238) after a phone call to the IT help desk, using details about an employee found on LinkedIn. No zero-day. No malware to start with. Just a convincing voice, a believable story and someone who wanted to be helpful.

That's the space I want to get better at: identity and social engineering, where technology and human nature meet. Our login systems are usually only as strong as the people and processes around them. I can read about these attacks all day, but I understand things properly when I've built them, broken them and fixed them myself. I've written about some of these attacks before, including [OAuth consent phishing](/oauth-consent-phishing/), [adversary-in-the-middle session theft](/aitm-session-theft/) and [vishing past MFA](/vishing-mfa-fatigue/). This time I want to build them, break things with them and catch them myself. So that's what this series is.

Let me introduce you to the team.

---

## Meet the staff

Every company has people, and every person is an attack surface. Each member of Doe Corp's staff has been hired with a particular weakness in mind. (Any resemblance to your actual colleagues is entirely coincidental. Probably.)

### Joan Doe, CEO
Joan is busy, important and almost always travelling. She approves things from her phone between meetings and has no patience for "security nonsense" that slows her down. Her name at the bottom of an email gets things done fast, which makes her the perfect person for an attacker to pretend to be, and an equally tempting target for a phishing email written just for her.

### John Doe, IT Administrator
John has been here since the beginning and has admin rights to absolutely everything, because removing them always seemed like a job for another day. He's helpful, overworked and reuses one strong password "only for the important stuff". If an attacker gets John's account, they don't need anyone else's.

### Jenny Doe, Finance
Jenny pays the bills. She's careful and sensible, and she's under pressure at month end, which is exactly when an urgent email about a supplier's "new bank details" will land in her inbox. Jenny is the reason invoice fraud is a multi-billion-pound problem.

### Jim Doe, New Starter
Jim joined last week. He's eager to please, still learning who everyone is, and hasn't got round to changing the password IT gave him on day one. He'll approve that login prompt. He'll click that "mandatory training" link. Bless him.

### Jack Doe, Help Desk
Jack resets passwords for a living, and he's good at it: friendly, fast and keen to get people back to work. When someone rings up sounding stressed, saying they're Joan and they're locked out before a board meeting, Jack wants to help. That instinct is his greatest strength and Doe Corp's biggest risk.

### Jane Doe, Security Lead
That's me. I'm trying to keep everyone safe with a sensible set of controls and a lot of optimism. I'm usually one step behind, at least until the end of each post.

---

## The lab

Doe Corp needs somewhere to work. Here's what I'm building:

![Diagram of the Doe Corp lab: on the left, an attacker zone with a Kali Linux virtual machine on a personal laptop and a list of planned attacks (password spraying, phishing, MFA fatigue, session token theft, malicious OAuth apps, help desk pretexting). Attack arrows point into the Doe Corp isolated lab network on the right, which contains Keycloak as the login system for the Doe staff, company apps that sign in via SSO, a Grafana and Loki log collector receiving logs from both, and a dashboard screen that receives alerts](/images/doe-corp-lab.png)

*Doe Corp's entire infrastructure. Yes, it's going to be a Raspberry Pi.*

**Keycloak** is Doe Corp's login system. It's an open-source identity provider: the thing that sits behind "Sign in with…" buttons, checks who you are, asks for your second factor and hands out the tokens that let you into apps. Think of it as a tiny version of Okta or Microsoft Entra ID. Every Doe has an account here, and it's the main target of almost every attack in this series.

**The company apps** are a fake HR portal and a staff wiki: the kind of everyday systems people log into without thinking. They sign people in through Keycloak, just as real company apps do.

**The log collector** (Grafana and Loki) is where the evidence goes. Every login, failure and suspicious pattern ends up here, and this is where I'll write the detection rules that catch each attack.

**The dashboard** is a small screen that reacts when one of those rules fires. It's very satisfying when it works, and I'll show it off properly in a later post.

**The attacker** is me, on a Kali Linux virtual machine on my personal laptop. It sits on the network like any other device, so when it attacks Doe Corp, the logs see it coming from its own address, just as they would a real attacker.

Phase one runs everything on a single Raspberry Pi 5. When my mini rack arrives, each service moves to its own Pi, which will teach me a few things about networking along the way (and will probably be a blog post of its own).

Why a home lab rather than the cloud? It's cheap, it's mine and nothing is hidden behind a managed service. If something breaks, I have to understand why. That's the point.

---

## Rules of engagement

A quick but important bit. Everything in this series follows a few simple rules:

- **Doe Corp only.** Every attack targets my own lab systems and fictional accounts. Nothing else.
- **No real people.** Phishing emails and social engineering scenarios only ever go to made-up Doe Corp staff and test mailboxes I control.
- **Kept apart.** The lab is isolated from the rest of my home network and isn't exposed to the internet.
- **Written for defenders.** I'll explain how each attack works so you can recognise it, detect it and stop it. These aren't step-by-step guides for causing harm, and I'll leave out anything that would only be useful to an attacker.

If you build your own lab and follow along (please do!), the same rule applies: only ever test systems you own or have explicit permission to test.

---

## How each post works

Every episode follows the same pattern:

1. **The story.** A scenario at Doe Corp: an urgent email, a stressed phone call, a login prompt at the worst possible moment. Social engineering is about stories, so every attack starts with one.
2. **Attack.** I run the attack from my Kali machine and show what happens, from the attacker's side.
3. **Detect.** I switch sides and go looking for what the attack left behind. What do the logs show? What pattern gives it away? Then I write a detection rule and watch the dashboard react.
4. **Defend.** I fix the weakness properly, then run the same attack again and show it failing.
5. **Takeaways.** What a real organisation should check, ideally before Monday's coffee.

Attacking teaches you how things break. Detecting and defending teach you how to stop them. I want to get better at all three.

---

## What's coming

Here's the plan, roughly in order (subject to Doe Corp's staff making new and exciting mistakes):

1. **Locking down the lab:** securing the Pi itself, and seeing what an attacker sees when they scan it.
2. **Building Doe Corp's login system:** setting up Keycloak, staff accounts, groups and roles.
3. **Jim's default password:** password spraying, and why account lockout alone won't save you.
4. **"Urgent: your payslip":** phishing Jenny with GoPhish.
5. **Approve, approve, approve:** MFA fatigue, and why Jim tapped yes (the hands-on follow-up to [my vishing post](/vishing-mfa-fatigue/)).
6. **The fake login page:** stealing session tokens, and why passkeys change the game (building what I described in [the AiTM post](/aitm-session-theft/)).
7. **The app that asked for too much:** malicious OAuth consent (putting [consent phishing](/oauth-consent-phishing/) into practice).
8. **"Hi, it's Joan, I'm locked out":** help desk social engineering.
9. **Doe Corp gets Active Directory:** a whole new world of trouble.

---

## Come along for the ride

Doe Corp is open for business. Unfortunately, so is its attack surface.

If there's an identity attack you'd like to see Doe Corp suffer, or a defence you'd like me to test, let me know on [LinkedIn](https://www.linkedin.com/in/jane-thompson-iom-infosec). I'd love to hear what you're building and learning too.

See you in the next post, where we lock the doors before letting the attackers in.

*Jane Doe, Security Lead, Doe Corp (and the human behind JaneDoesSecurity)*

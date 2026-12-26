---
layout: post
title: "Building My Home Security Lab"
subtitle: "I’m building a small company so that I can attack it."
date: 2026-12-01
desk: lab
type: build-journal
label: designed
case: 1
phase: Build
result: "Five networks, a default-deny firewall policy and the kit, all chosen before anything was plugged in."
attack: [T1110.003, T1566, T1621, T1539, T1528, T1684.001]
stack: [UniFi, Raspberry Pi, Keycloak, Grafana, Loki]
description: "The plan for Doe Corp: five networks, a default-deny firewall policy, the kit and the decisions behind it, and the identity attacks I’ll test first."
image: /images/og-building-my-home-security-lab.png
image_alt: "Building My Home Security Lab. I’m building a small company so that I can attack it."
volume: "02"
tags: [doe-corp, homelab, identity, unifi, network-segmentation, raspberry-pi]
staff: [jane, clive]
---

I'm building a small company so that I can attack it.

Doe Corp lives in my home lab: five networks, a login system, a few everyday apps and a security team of one (me). After each attack I'll switch sides to find the evidence, write a detection and fix the weakness.

Before any of that, it needs a design. This post is it: the networks, a default-deny firewall policy, the kit, and the decisions behind them.

<!--more-->

[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a spare laptop running Kali Linux that plays the internet, for attacks mapped to MITRE ATT&CK: password spraying (T1110.003), phishing (T1566), MFA fatigue (T1621), cookie theft (T1539), OAuth abuse (T1528) and help desk impersonation (T1684.001). Doe Corp Servers (VLAN 20): Pi 1 running Keycloak (login, MFA, passkeys) and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices, the only admin access to the lab, and the UniFi controller on my laptop, moving to Pi 2 later. Detection pipeline: Keycloak events and Pi system logs are shipped by Grafana Alloy on Pi 1 to Loki on Pi 2 (TCP 3100, push only), where Grafana alert rules run the detections and drive the dashboard screen. Firewall rules, default deny with only these allowed: Home to all lab networks on TCP 22, 443, 8443 and 3000; Staff to the Doe Corp apps and login on TCP 443 and 8443; Outside to the login page only on TCP 8443; Doe Corp to Loki on TCP 3100, push only. Blocked: all traffic from the lab to Home, and all other traffic from Doe Corp to Security.](/images/doe-corp-lab-v2-light.png){: .diagram-wide .show-light width="2200" height="2048"}](/images/doe-corp-lab-v2-light.png)
[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a spare laptop running Kali Linux that plays the internet, for attacks mapped to MITRE ATT&CK: password spraying (T1110.003), phishing (T1566), MFA fatigue (T1621), cookie theft (T1539), OAuth abuse (T1528) and help desk impersonation (T1684.001). Doe Corp Servers (VLAN 20): Pi 1 running Keycloak (login, MFA, passkeys) and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices, the only admin access to the lab, and the UniFi controller on my laptop, moving to Pi 2 later. Detection pipeline: Keycloak events and Pi system logs are shipped by Grafana Alloy on Pi 1 to Loki on Pi 2 (TCP 3100, push only), where Grafana alert rules run the detections and drive the dashboard screen. Firewall rules, default deny with only these allowed: Home to all lab networks on TCP 22, 443, 8443 and 3000; Staff to the Doe Corp apps and login on TCP 443 and 8443; Outside to the login page only on TCP 8443; Doe Corp to Loki on TCP 3100, push only. Blocked: all traffic from the lab to Home, and all other traffic from Doe Corp to Security.](/images/doe-corp-lab-v2.png){: .diagram-wide .show-dark width="2200" height="2048"}](/images/doe-corp-lab-v2.png)

## The networks

Five networks, each a VLAN:

- **Outside (66):** the attacker, a Kali Linux laptop playing the internet. It can only reach what Doe Corp exposes publicly, which is the login page.
- **Doe Corp Servers (20):** Keycloak, the login system, plus a fake HR portal and staff wiki that sign in through it.
- **Security (40):** where the evidence ends up. Grafana Alloy on Pi 1 ships Keycloak events and system logs to Loki on Pi 2, Grafana alert rules run the detections against them, and a small screen reacts when one fires.
- **Doe Corp Staff (30):** the fictional employees' devices and their own Wi-Fi.
- **Home (1):** my own devices, and the only place the lab is managed from.

Traffic between the networks is **denied by default**. Nothing crosses from one VLAN to another unless I've written a rule to allow it, so every connection in the lab is one I've chosen. Of the rules on top of that, two matter more than the rest:

1. **Nothing in the lab can reach my home network.** Whatever happens to Doe Corp stays in Doe Corp.
2. **Doe Corp can send logs to Security but can't read or delete them.** If an attacker takes over Doe Corp, the evidence should survive. That's true in real companies too.

The full policy, with ports:

| From | To | Allowed | Why |
|---|---|---|---|
| Home (1) | All lab networks | TCP 22, 443, 8443, 3000 | SSH, the apps, Keycloak and Grafana, for managing the lab |
| Staff (30) | Pi 1 (Servers) | TCP 443, 8443 | Staff use the apps and sign in through Keycloak |
| Outside (66) | Pi 1 (Servers) | TCP 8443 | The attacker sees the login page and nothing else |
| Servers (20) | Loki on Pi 2 (Security) | TCP 3100, push only | Logs flow one way into Security |
| Any lab network | Home (1) | Nothing | The lab can never reach my own devices |
| Servers (20) | Rest of Security | Nothing | A compromised Pi 1 can't reach Grafana or the dashboard |

Keycloak runs on its own port (8443, its default for HTTPS) and the apps on 443. That separation is what lets the firewall show Outside the login page without the apps behind it.

Two of these rules need more than a port number, because one port serves things I want to treat differently:

- **Loki takes new logs and answers queries on the same port, 3100.** A firewall rule can't make it write-only, so a small reverse proxy in front of Loki will accept the push endpoint and refuse everything else.
- **Keycloak's admin console shares port 8443 with the login page.** The same approach applies: only Home should reach the admin paths.

The same lab, drawn as a building. Each room is a network and each wall is a firewall rule:

{% include doe-corp-hq.html scene="building-tour" wide=true autoplay=false title="Animated tour of the systems behind Doe Corp, drawn as a building: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}

---

## Why I'm building it

I want more depth in networking and security, and the way I learn best is to build something real and be responsible for every layer of it. Reading about VLANs and firewall rules is one thing. Designing the segmentation myself, writing the rules, then attacking my own design to find where it fails is another. Nothing here is hidden behind a managed service: the network, the servers, the login system and the logging are all mine to set up, break and fix.

Why a company rather than a pile of servers? Because attacks happen to organisations: people with habits, systems that trust each other, and logs that someone has to read. A fictional company gives every attack a realistic target and every defence a reason to exist.

Why "Doe"? Jane Doe is the placeholder for someone whose identity you don't know, which suits a company built for testing identity.

---

## What I'll test first

I'm starting with identity: passwords, MFA and the login system, because that's where a lot of real breaches begin. Each attack is mapped to its [MITRE ATT&CK](https://attack.mitre.org/) technique, so the detections I write can be compared with how the rest of the industry describes the same behaviour.

| Attack | ATT&CK technique | What it tests |
|---|---|---|
| Password spraying | [T1110.003](https://attack.mitre.org/techniques/T1110/003/) Password Spraying | Lockout policy, and spotting one password tried against many accounts |
| Phishing | [T1566](https://attack.mitre.org/techniques/T1566/) Phishing | Whether staff report it, and what a successful phish looks like in the logs |
| MFA fatigue | [T1621](https://attack.mitre.org/techniques/T1621/) Multi-Factor Authentication Request Generation | Push limits, number matching, and alerting on repeated prompts |
| Session cookie theft | [T1539](https://attack.mitre.org/techniques/T1539/) Steal Web Session Cookie | Session lifetime, and spotting a session reused from a new device |
| OAuth consent abuse | [T1528](https://attack.mitre.org/techniques/T1528/) Steal Application Access Token | Which apps users are allowed to grant access to |
| Help desk impersonation | [T1684.001](https://attack.mitre.org/techniques/T1684/001/) Impersonation | How the help desk verifies someone before a reset |

The lab isn't limited to identity. The same setup covers network attacks and segmentation testing, the company's web apps, hardening and detection engineering, and Active Directory once it joins.

---

## The kit

| Item | Job | Notes |
|---|---|---|
| UniFi Gateway Lite | Router and firewall: VLANs, inter-VLAN rules, IDS/IPS | Sits behind my ISP router |
| UniFi Switch Lite 8 PoE | One VLAN per port | PoE for the access point later |
| Raspberry Pi 5 8GB (Pi 1) | Keycloak and the company apps | 64GB microSD, official 27W power supply |
| Raspberry Pi 5 (Pi 2) | Grafana, Loki, and later the UniFi controller | 128GB high-endurance microSD; joins in phase two |
| DeskPi RackMate 2U mount | Holds up to four Pis in the 10-inch rack | Comes with NVMe boards for SSDs later |
| UniFi U6+ | Staff Wi-Fi | Deferred until the Staff phase |
| Spare laptop | Kali Linux (attacker) | Reused, nothing to buy |
| Second spare laptop | Windows Server with Active Directory | Reused; joins later |
| My laptop | The UniFi controller, for now | |

---

## Decisions worth explaining

**Why the Gateway Lite.** I planned around the Cloud Gateway Ultra, but it was sold out everywhere in the UK, and the Cloud Gateway Max was more than this lab needs. The Gateway Lite does the jobs I care about (VLANs, firewall rules between them, IDS/IPS) at a lower price. The catch is that it has no built-in controller, which leads to the next decision.

**Where the controller runs.** UniFi kit is configured through the UniFi Network Application. The Gateway Lite doesn't host it, so it starts on my laptop and will move to Pi 2 (Security) in Docker once that Pi is up. It will never run on Pi 1. Pi 1 is the thing I'm attacking, and the box that controls the network shouldn't be the one I'm deliberately trying to compromise.

**Behind the ISP router, not replacing it.** The gateway plugs into my existing router, so the rest of the household's internet isn't affected when I break something. It does mean double NAT, which is fine for a lab that isn't exposed to the internet.

**Power supplies, not PoE.** The switch could power the Pis over the network cable with PoE HATs, but the official 27W supplies are simpler and cheaper than buying a HAT for every Pi. PoE is saved for the access point.

**A high-endurance card for Pi 2, not an SSD (yet).** Loki writes logs all day, and constant small writes wear out ordinary SD cards. An SSD is the proper fix, but SSD prices are high right now, so Pi 2 starts on a high-endurance card made for dashcams and CCTV, which write all day too. The rack mount has NVMe boards ready for when it moves to an SSD. Its config lives in git, so if the card dies it's a rebuild, not lost work.

**One Pi first.** Phase one runs on a single Pi. More Pis join as the setup proves itself, which also means each move is a chance to check the firewall rules still do what I think they do.

---

## Where it's at

The design is settled and the kit is ordered. The next post covers the build: getting the gateway and controller running, creating the five networks, writing the firewall rules and proving each one actually blocks what it should.

---

## Rules of engagement

- **Doe Corp only.** Every attack targets my own lab systems and fictional accounts.
- **No real people.** Phishing and social engineering only ever go to made-up staff and test mailboxes I control.
- **Kept apart.** The lab is isolated from my home network and isn't exposed to the internet.
- **Written for defenders.** I explain attacks so they can be recognised, detected and stopped, and leave out anything that would only help an attacker.

If you build your own lab and follow along, the same rule applies: only test systems you own or have permission to test.

---

## Next up

The build itself, then locking the lab down before the attacks start: hardening Pi 1, and seeing what an attacker on the Outside network can see when they scan it.

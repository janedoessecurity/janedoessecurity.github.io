---
layout: post
title: "Building My Home Security Lab"
date: 2026-12-01
pinned: true
tags: [doe-corp, homelab, identity, unifi, network-segmentation, raspberry-pi]
---

I'm building a small company so that I can attack it.

Doe Corp is a fictional business that lives in my home lab, with its own network, staff, everyday apps, a login system and a security team (me). I'll attack it the way real attackers go after organisations, then switch sides: find what each attack left in the logs, write a detection for it and fix the weakness.

This first post is the foundation: what I'm building, the kit and the decisions behind it.

<!--more-->

[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a Kali Linux attacker VM on my laptop that plays the internet, for attacks like password spraying, phishing, MFA fatigue, token theft, OAuth abuse and help desk calls. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak (login, MFA, passkeys) and the HR portal and staff wiki, with Pi 3 for Active Directory later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices, the only admin access to the lab, and the UniFi controller on my laptop, moving to Pi 2 later. Firewall rules: Home can manage everything, Staff can reach Doe Corp apps, Outside can reach the login page only, Doe Corp can send logs to Security, nothing in the lab can reach Home, and Doe Corp can't touch the logs.](/images/doe-corp-lab-v2.png){: .diagram-wide}](/images/doe-corp-lab-v2.png)

*Click the diagram to open it full size.*

## The networks

Five networks, each a VLAN:

- **Outside (66):** the attacker, a Kali Linux VM playing the internet. It can only reach what Doe Corp exposes publicly, which is the login page.
- **Doe Corp Servers (20):** Keycloak, the login system, plus a fake HR portal and staff wiki that sign in through it.
- **Security (40):** Grafana and Loki for logs and detection rules, and a small screen that reacts when a rule fires.
- **Doe Corp Staff (30):** the fictional employees' devices and their own Wi-Fi.
- **Home (1):** my own devices, and the only place the lab is managed from.

Two rules matter more than the rest:

1. **Nothing in the lab can reach my home network.** Whatever happens to Doe Corp stays in Doe Corp.
2. **Doe Corp can send logs to Security but can't read or delete them.** If an attacker takes over Doe Corp, the evidence should survive. That's true in real companies too.

The same lab, drawn as a building. Each room is a network and each wall is a firewall rule:

{% include doe-corp-hq.html scene="building-tour" title="Animated pixel-art tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}

---

## Why a company?

Attacks happen to organisations: people with habits, systems that trust each other, and logs that someone has to read. A fictional company gives every attack a realistic target and every defence a reason to exist.

I'm starting with identity: passwords, MFA and the login system, because that's where a lot of real breaches begin. Attackers increasingly log in rather than break in. The lab isn't limited to that, though. The same setup covers network attacks and segmentation testing, the company's web apps, hardening and detection engineering, and Active Directory once it joins.

Why "Doe"? Jane Doe is the placeholder for someone whose identity you don't know. So everyone at Doe Corp is a Doe.

---

## The kit

| Item | Job | Notes |
|---|---|---|
| UniFi Gateway Lite | Router and firewall: VLANs, inter-VLAN rules, IDS/IPS | Sits behind my ISP router |
| UniFi Switch Lite 8 PoE | One VLAN per port | PoE for the access point later |
| Raspberry Pi 5 (Pi 1) | Keycloak and the company apps | Official 27W power supply |
| Raspberry Pi 5 (Pi 2) | Grafana, Loki, and later the UniFi controller | Joins in phase two |
| UniFi U6+ | Staff Wi-Fi | Deferred until the Staff phase |
| Laptop | Kali VM (attacker) and, for now, the UniFi controller | |

---

## Decisions worth explaining

**Why the Gateway Lite.** I planned around the Cloud Gateway Ultra, but it was sold out everywhere in the UK, and the Cloud Gateway Max was more than this lab needs. The Gateway Lite does the jobs I care about (VLANs, firewall rules between them, IDS/IPS) at a lower price. The catch is that it has no built-in controller, which leads to the next decision.

**Where the controller runs.** UniFi kit is configured through the UniFi Network Application. The Gateway Lite doesn't host it, so it starts on my laptop and will move to Pi 2 (Security) in Docker once that Pi is up. It will never run on Pi 1. Pi 1 is the thing I'm attacking, and the box that controls the network shouldn't be the one I'm deliberately trying to compromise.

**Behind the ISP router, not replacing it.** The gateway plugs into my existing router, so the rest of the household's internet isn't affected when I break something. It does mean double NAT, which is fine for a lab that isn't exposed to the internet.

**Power supplies, not PoE.** The switch could power the Pis over the network cable with PoE HATs, but the official 27W supplies are simpler and cheaper than buying a HAT for every Pi. PoE is saved for the access point.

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

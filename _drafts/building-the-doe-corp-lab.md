---
layout: post
title: "Building Doe Corp: Setting Up My Identity Lab"
tags: [doe-corp, homelab, identity, unifi, network-segmentation, raspberry-pi]
---

<!--
DRAFT. Things to fill in as you build are marked [TODO: ...].
Before publishing: search for "TODO", add screenshots, and set a date in the filename when you move it to _posts/.
-->

I'm building a small company so that I can attack it.

Doe Corp is a fictional business that lives in my home lab. It has staff, a login system, a couple of everyday apps and a security team (me). Over this series I'll attack it the way real attackers go after organisations now: by logging in rather than breaking in. Stolen passwords, phishing, login prompts approved at the wrong moment, a convincing call to the help desk. Then I'll switch sides, find what each attack left in the logs, write a detection for it and fix the weakness.

This first post is the foundation: what I'm building, the kit, the decisions behind it, and how the setup actually went.

{% include doe-corp-hq.html scene="building-tour" title="Animated pixel-art tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}

*Doe Corp HQ. Each room is a network and each wall is a firewall rule.*

---

## Why identity?

Most breaches I read about don't start with a clever exploit. They start with someone's login: a reused password, an approved MFA prompt, a help desk reset for the wrong person. I can read about these attacks all day, but I understand them properly once I've built them, broken them and caught them myself.

Why "Doe"? Jane Doe is the placeholder for someone whose identity you don't know, which suits a series about convincing systems you're someone you're not. So everyone at Doe Corp is a Doe.

---

## The plan

![Doe Corp lab plan. A UniFi Gateway Lite, Switch Lite 8 PoE and U6+ access point connect five VLANs. Outside (VLAN 66) holds a Kali Linux VM that plays the internet. Doe Corp Servers (VLAN 20) holds Pi 1 running Keycloak plus an HR portal and staff wiki, with Pi 3 planned later for Active Directory. Security (VLAN 40) holds Pi 2 running Grafana and Loki plus a dashboard screen. Doe Corp Staff (VLAN 30) has a staff Wi-Fi network and test devices. Home (VLAN 1) holds my own devices and is the only place the lab is managed from. The UniFi controller runs on my laptop for now and moves to Pi 2 later. Firewall rules: Home can manage everything, Staff can reach Doe Corp apps, Outside can reach the login page only, Doe Corp can send logs to Security, nothing in the lab can reach Home, and Doe Corp can't touch the logs](/images/doe-corp-lab-v2.png)

Five networks, each a VLAN:

- **Outside (66):** the attacker, a Kali Linux VM playing the internet. It can only reach what Doe Corp exposes publicly, which is the login page.
- **Doe Corp Servers (20):** Keycloak, the login system, plus a fake HR portal and staff wiki that sign in through it.
- **Security (40):** Grafana and Loki for logs and detection rules, and a small screen that reacts when a rule fires.
- **Doe Corp Staff (30):** the fictional employees' devices and their own Wi-Fi.
- **Home (1):** my own devices, and the only place the lab is managed from.

Two rules matter more than the rest:

1. **Nothing in the lab can reach my home network.** Whatever happens to Doe Corp stays in Doe Corp.
2. **Doe Corp can send logs to Security but can't read or delete them.** If an attacker takes over Doe Corp, the evidence should survive. That's true in real companies too.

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

[TODO: Pi 1 RAM once checked (`free -h`), storage choice (microSD or SSD), cooler, and anything else you end up buying.]

---

## Decisions worth explaining

**Why the Gateway Lite.** I planned around the Cloud Gateway Ultra, but it was sold out everywhere in the UK, and the Cloud Gateway Max was more than this lab needs. The Gateway Lite does the jobs I care about (VLANs, firewall rules between them, IDS/IPS) at a lower price. The catch is that it has no built-in controller, which leads to the next decision.

**Where the controller runs.** UniFi kit is configured through the UniFi Network Application. The Gateway Lite doesn't host it, so it starts on my laptop and will move to Pi 2 (Security) in Docker once that Pi is up. It will never run on Pi 1. Pi 1 is the thing I'm attacking, and the box that controls the network shouldn't be the one I'm deliberately trying to compromise.

**Behind the ISP router, not replacing it.** The gateway plugs into my existing router, so the rest of the household's internet isn't affected when I break something. It does mean double NAT, which is fine for a lab that isn't exposed to the internet.

**Power supplies, not PoE.** The switch could power the Pis over the network cable with PoE HATs, but the official 27W supplies are simpler and cheaper than buying a HAT for every Pi. PoE is saved for the access point.

**One Pi first.** Phase one runs on a single Pi. More Pis join as the setup proves itself, which also means each move is a chance to check the firewall rules still do what I think they do.

---

## Setting it up

[TODO: write this section as you go. Note what you did, what you expected and what actually happened. The surprises are the most useful part for readers.]

### 1. Gateway and controller

[TODO: installing the UniFi Network Application on the laptop, adopting the Gateway Lite, firmware updates, first login. Screenshot of the controller once the gateway shows as online.]

### 2. Creating the networks

[TODO: the five VLANs (IDs, subnets, DHCP), and which switch ports carry which VLAN. A table of port → VLAN works well here.]

### 3. Firewall rules

[TODO: the rules that implement "nothing reaches Home", "Outside sees only the login page" and "logs go one way". Show the rules, then show a test proving each one, e.g. a ping or curl from Outside that fails.]

### 4. Pi 1

[TODO: OS install, first boot, SSH keys, updates, which VLAN it landed on. Keep the hardening for the next post.]

### 5. First checks

[TODO: what you tested to convince yourself the segmentation works, and anything that didn't work first time.]

---

## What went wrong

[TODO: honest list of what broke or confused you and how you fixed it. Even small things count, e.g. losing access to the controller after changing a VLAN.]

---

## Rules of engagement

- **Doe Corp only.** Every attack targets my own lab systems and fictional accounts.
- **No real people.** Phishing and social engineering only ever go to made-up staff and test mailboxes I control.
- **Kept apart.** The lab is isolated from my home network and isn't exposed to the internet.
- **Written for defenders.** I explain attacks so they can be recognised, detected and stopped, and leave out anything that would only help an attacker.

If you build your own lab and follow along, the same rule applies: only test systems you own or have permission to test.

---

## Next up

Locking the lab down before the attacks start: hardening Pi 1, and seeing what an attacker on the Outside network can see when they scan it.

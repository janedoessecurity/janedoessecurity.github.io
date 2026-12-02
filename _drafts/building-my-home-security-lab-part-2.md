---
layout: post
title: "Building My Home Security Lab, Part 2: The Build"
case: 2
phase: Build
stack: [UniFi, Raspberry Pi]
description: "[TODO: one or two sentences, e.g. Building the Doe Corp network: five VLANs, default-deny firewall rules, and a test for every rule to prove it blocks what it should.]"
tags: [doe-corp, homelab, identity, unifi, network-segmentation, raspberry-pi]
---

<!--
DRAFT. Things to fill in as you build are marked [TODO: ...].
Sections marked PLAN were written before the build: check each one against what you actually did, and change it where reality differed. The differences are worth keeping in the post.
Before publishing: search for "TODO" and "PLAN", add screenshots, set a date in the filename when you move it to _posts/, and remove "The build" from `planned:` in lab.md.
-->

The [plan for my lab](/building-my-home-security-lab/) is set and the kit has arrived. This post is the build: the gateway and controller, the five networks, the firewall rules, and a test for every rule to prove it does what I think it does.

<!--more-->

The final kit: Pi 1 is a new Raspberry Pi 5 8GB booting from a 64GB microSD card. Pi 2 boots from a 128GB SanDisk High Endurance card, because Loki writes all day and SSD prices are high right now. Both Pis sit in a DeskPi RackMate 2U mount, which has NVMe boards ready for SSDs later.

[TODO: Pi 2's RAM once checked (`free -h`), and anything else you end up buying.]

## What "done" looks like

I set myself a finish line before starting, so I'd know when the build was actually finished and not just working:

1. All five networks exist, and each device lands on the one it should.
2. Every firewall rule from the plan is in place, with nothing extra.
3. **Every rule has a test, and I've watched each test pass.** A rule I haven't tested is a rule I'm only hoping works.
4. I can still manage everything from Home, and only from Home.

---

## Setting it up

[TODO: write this section as you go. Note what you did, what you expected and what actually happened. The surprises are the most useful part for readers.]

### 1. Gateway and controller

[TODO: installing the UniFi Network Application on the laptop, adopting the Gateway Lite, firmware updates, first login. Screenshot of the controller once the gateway shows as online.]

### 2. Creating the networks

<!-- PLAN: subnets follow the VLAN number so an address tells you its network at a glance (10.66.x.x is always Outside). Check none of them clash with your ISP router's own range, usually 192.168.0.x or 192.168.1.x. -->

Each network gets a subnet that matches its VLAN number, so an IP address tells me which network it's on at a glance: anything starting `10.66` is the attacker.

| VLAN | Network | Subnet | Gateway | DHCP |
|---|---|---|---|---|
| 66 | <span class="vlan vlan-outside">Outside</span> | 10.66.0.0/24 | 10.66.0.1 | Yes |
| 20 | <span class="vlan vlan-servers">Doe Corp Servers</span> | 10.20.0.0/24 | 10.20.0.1 | Yes, with a fixed address for each Pi |
| 40 | <span class="vlan vlan-security">Security</span> | 10.40.0.0/24 | 10.40.0.1 | Yes, with a fixed address for each Pi |
| 30 | <span class="vlan vlan-staff">Doe Corp Staff</span> | 10.30.0.0/24 | 10.30.0.1 | Yes |
| 1 | <span class="vlan vlan-home">Home</span> | 10.1.0.0/24 | 10.1.0.1 | Yes |

[TODO: confirm the subnets you actually used, and screenshot the Networks page in the controller.]

<!-- PLAN: one possible port layout. The Kali VM is the open question: it needs to sit on VLAN 66 while the laptop itself is on Home. Options: a USB Ethernet adapter plugged into a VLAN 66 port and given only to the VM, or a tagged port with the VM's network on VLAN 66. The USB adapter is simpler and harder to get wrong. Write up whichever you choose and why. -->

Which switch port carries which network:

| Port | Device | VLAN |
|---|---|---|
| 1 | Gateway (uplink) | All, tagged |
| 2 | Pi 1 | 20 Servers |
| 3 | Pi 2 (phase two) | 40 Security |
| 4 | Laptop: Kali VM | 66 Outside |
| 5 | Laptop: me | 1 Home |
| 6–7 | Spare | |
| 8 | U6+ access point (later) | 30 Staff and 1 Home, tagged |

[TODO: the real port layout, and how you got the Kali VM onto VLAN 66.]

### 3. Firewall rules

[TODO: the rules as you created them in the controller, with a screenshot. Note anything the UniFi interface made easy or awkward.]

### 4. Pi 1

[TODO: OS install with Raspberry Pi Imager (Raspberry Pi OS Lite, 64-bit, SSH key set in the imager), first boot, updates, the fixed address it got on VLAN 20. Keep the hardening for the next post.]

### 5. Proving the rules work

<!-- PLAN: run each test and fill in the Result column. Use harmless checks only: a single curl or nc to one port. Phase one has no Pi 2, so the Loki tests wait until it joins. -->

A firewall rule is only as good as the test that proves it. For each rule I ran one small check from the network it applies to, and wrote down what I expected *before* running it.

| From | To | Check | Expected | Result |
|---|---|---|---|---|
| <span class="vlan vlan-outside">Outside</span> | Pi 1, port 8443 | `curl -k https://10.20.0.x:8443` | Connects (the login page) | [TODO] |
| <span class="vlan vlan-outside">Outside</span> | Pi 1, port 22 | `nc -zv -w 3 10.20.0.x 22` | Blocked | [TODO] |
| <span class="vlan vlan-outside">Outside</span> | Home, my laptop | `ping -c 3 10.1.0.x` | Blocked | [TODO] |
| <span class="vlan vlan-servers">Servers</span> | Home, my laptop | `ping -c 3 10.1.0.x` from Pi 1 | Blocked | [TODO] |
| <span class="vlan vlan-servers">Servers</span> | Outside, the Kali VM | `ping -c 3 10.66.0.x` from Pi 1 | Blocked | [TODO] |
| <span class="vlan vlan-home">Home</span> | Pi 1, port 22 | `ssh` from my laptop | Connects | [TODO] |
| <span class="vlan vlan-home">Home</span> | Gateway admin page | Browser | Connects | [TODO] |
| <span class="vlan vlan-outside">Outside</span> | Gateway admin page | `curl -k https://10.66.0.1` | Blocked | [TODO] |

Tests for the Security network (Pi 1 can push logs to Loki but can't query or delete them) wait for phase two, when Pi 2 joins.

[TODO: anything that didn't match the Expected column, what caused it and how you fixed it. Screenshot of at least one blocked test.]

---

## What went wrong

[TODO: honest list of what broke or confused you and how you fixed it. Even small things count, e.g. losing access to the controller after changing a VLAN.]

---

## Next up

Locking the lab down before the attacks start: hardening Pi 1, and seeing what an attacker on the Outside network can see when they scan it.

---
layout: post
title: "Building My Home Security Lab, Part 2: The Build"
tags: [doe-corp, homelab, identity, unifi, network-segmentation, raspberry-pi]
---

<!--
DRAFT. Things to fill in as you build are marked [TODO: ...].
Before publishing: search for "TODO", add screenshots, and set a date in the filename when you move it to _posts/.
-->

The [plan for my lab](/building-my-home-security-lab/) is set and the kit has arrived. This is how the build went.

<!--more-->

The final kit: Pi 1 is a new Raspberry Pi 5 8GB booting from a 64GB microSD card. Pi 2 boots from a 128GB SanDisk High Endurance card, because Loki writes all day and SSD prices are high right now. Both Pis sit in a DeskPi RackMate 2U mount, which has NVMe boards ready for SSDs later.

[TODO: Pi 2's RAM once checked (`free -h`), and anything else you end up buying.]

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

## Next up

Locking the lab down before the attacks start: hardening Pi 1, and seeing what an attacker on the Outside network can see when they scan it.

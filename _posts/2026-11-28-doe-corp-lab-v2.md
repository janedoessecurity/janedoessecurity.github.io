---
layout: post
title: "Doe Corp: The Lab, Version 2"
date: 2026-11-28 21:00:00 +0000
tags: [doe-corp, homelab, network-segmentation, unifi, identity]
---

Doe Corp is getting a proper network. Here's the full lab plan for my [identity attack and defence series](/meet-doe-corp/): one gateway, one switch, one access point and a small rack of Raspberry Pis, split into five separate networks.

![Doe Corp lab version 2. A UniFi Gateway Lite, Switch Lite 8 PoE and U6+ access point connect five VLANs. Outside (VLAN 66) holds a Kali Linux VM that plays the internet and runs attacks such as password spraying, phishing, MFA fatigue, session token theft, OAuth consent abuse and help desk pretexting. Doe Corp Servers (VLAN 20) holds Pi 1 running Keycloak for SSO, MFA and passkeys plus an HR portal and staff wiki, with Pi 3 planned later for Active Directory. Security (VLAN 40) holds Pi 2 running Grafana and Loki for logs and detection rules, plus a dashboard screen. Doe Corp Staff (VLAN 30) has a DoeCorp-Staff Wi-Fi network and test devices for the fictional staff. Home (VLAN 1) holds personal devices and is the only place the lab is managed from. The UniFi controller runs on my laptop for now and moves to Pi 2 later. Firewall rules: Home can manage everything, Staff can reach Doe Corp apps, Outside can reach the login page only, Doe Corp can send logs to Security, nothing in the lab can reach Home, and Doe Corp can't touch the logs](/images/doe-corp-lab-v2.png)

**The five networks**

- **Outside:** the attacker. It plays the internet and can only see what Doe Corp exposes publicly.
- **Doe Corp Servers:** Keycloak (the login system) and the company apps.
- **Security:** logs, detection rules and a dashboard that reacts to attacks.
- **Doe Corp Staff:** the fictional employees and their own Wi-Fi network.
- **Home:** my own devices, kept well away from the chaos.

**The two rules I care most about**

1. **Nothing in the lab can reach my home network.** Whatever happens to Doe Corp stays in Doe Corp.
2. **Doe Corp can send logs to Security but can't touch them.** If an attacker takes over Doe Corp, they shouldn't be able to delete the evidence. That's true in real companies too.

Phase one runs on a single Pi. The rest joins as the rack fills up. Next up: locking the lab down before the attacks begin.

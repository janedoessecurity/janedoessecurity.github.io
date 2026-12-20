---
layout: page
title: "Lab architecture"
permalink: /lab/architecture/
lede: "The engineering side of Doe Corp: how the networks are laid out, what can reach what, the kit, and why I chose it."
description: "The design of the Doe Corp security lab: five networks, a default-deny firewall policy, the hardware and software, and the decisions behind them."
parent: /lab/
toc: true
lab_tab: architecture
---

{% include label.html id="designed" %} This is how the finished lab will work, and it isn't all running yet. [The lab page]({{ '/lab/' | relative_url }}#where-its-at) shows what's built so far.

## Network topology

[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a spare laptop running Kali Linux that plays the internet. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices and the only admin access to the lab. Logs flow one way from Pi 1 to Loki on Pi 2. Traffic between networks is denied by default.](/images/doe-corp-lab-v2-light.png){: .diagram-wide .show-light width="2200" height="2048"}](/images/doe-corp-lab-v2-light.png)
[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a spare laptop running Kali Linux that plays the internet. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices and the only admin access to the lab. Logs flow one way from Pi 1 to Loki on Pi 2. Traffic between networks is denied by default.](/images/doe-corp-lab-v2.png){: .diagram-wide .show-dark width="2200" height="2048"}](/images/doe-corp-lab-v2.png)

Five networks, each a VLAN, with traffic between them **denied by default**:

| VLAN | Network | Role |
|---|---|---|
| 66 | <span class="vlan vlan-outside">Outside</span> | The attacker: a Kali Linux laptop playing the internet. It only sees the login page. |
| 20 | <span class="vlan vlan-servers">Doe Corp Servers</span> | Keycloak (login, MFA, passkeys), plus an HR portal and staff wiki that sign in through it, and a canary that should never be touched |
| 40 | <span class="vlan vlan-security">Security</span> | Where the evidence ends up: Grafana and Loki, detection rules and a dashboard screen |
| 30 | <span class="vlan vlan-staff">Doe Corp Staff</span> | The fictional employees' devices and Wi-Fi |
| 1 | <span class="vlan vlan-home">Home</span> | My own devices, and the only place the lab is managed from |

## Firewall policy

<div class="fw-matrix-wrap">
<table class="fw-matrix">
  <caption>TCP ports allowed from one network (rows) to another (columns). <strong>admin</strong> means ports 22, 443, 8443 and 3000. Everything else is denied by default.</caption>
  <thead>
    <tr><th scope="col"><span class="fw-corner">from ↓ to →</span></th><th scope="col"><span class="vlan vlan-outside">Outside</span></th><th scope="col"><span class="vlan vlan-servers">Servers</span></th><th scope="col"><span class="vlan vlan-security">Security</span></th><th scope="col"><span class="vlan vlan-staff">Staff</span></th><th scope="col"><span class="vlan vlan-home">Home</span></th></tr>
  </thead>
  <tbody>
    <tr><th scope="row"><span class="vlan vlan-outside">Outside</span></th><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-allow">8443</td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-servers">Servers</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-allow">3100<br><small>push only</small></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-security">Security</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-staff">Staff</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-allow">443 · 8443</td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-home">Home</span></th><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td></tr>
  </tbody>
</table>
</div>

Staff and Outside can only reach Pi 1 inside Servers, and the push into Security can only reach Loki. That means only someone already inside Servers can find the canary. Two rules matter more than the rest: **nothing in the lab can reach my home network**, and **Doe Corp can send logs to Security but can't read or delete them**. The reasoning behind each rule is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}#the-networks). The same policy is in the [Evidence Locker]({{ '/evidence/' | relative_url }}#EV-002) as a file.

## The stack

The planned kit and software. It joins in phases, so each step can be checked before the next one is added.

| Phase | Kit | Job |
|---|---|---|
{% for i in site.data.hardware.items %}{% if i.phase %}| {{ i.phase }} | {{ i.kit }} | {{ i.job }} |
{% endif %}{% endfor %}
## Decisions

The short version. The reasoning is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}).

| Decision | Why |
|---|---|
| The gateway sits behind my home router | Breaking the lab doesn't break the internet at home |
| The UniFi controller never runs on Pi 1 | Pi 1 is the one I attack, so it shouldn't control the network |
| Logs only go one way, from Doe Corp to Security | Someone who takes over Pi 1 can't read or delete the evidence |
| Official power supplies for the Pis, not PoE | Simpler and cheaper than a PoE board for each one |
| Pi 2 starts on a high-endurance microSD card | Constant log writes wear out ordinary cards, and an SSD can come later |
| One Pi first | Each new Pi is a chance to check the firewall rules still hold |

{% include lab-eggs.html %}

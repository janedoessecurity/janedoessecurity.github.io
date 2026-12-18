---
layout: page
title: "Doe Corp: the lab"
permalink: /lab/
lede: Where the Doe Corp build is up to, how it's designed, and every post in order.
updated: 2026-12-18
# Upcoming posts, shown dimmed at the end of the build log. Remove one when its post is published.
planned:
  - The build
  - "Lockdown: what the Outside network can see"
  - "First attack: identity"
---

Doe Corp is one ongoing project, not a set of separate tutorials: each post picks up where the last one left off.

<nav class="lab-doors" aria-label="Explore Doe Corp">
  <a href="{{ '/departments/' | relative_url }}"><b>Departments</b> <span>the floor plan</span></a>
  <a href="{{ '/evidence/' | relative_url }}"><b>Evidence Locker</b> <span>rules and logs</span></a>
  <a href="{{ '/ward/' | relative_url }}"><b>Attack ward</b> <span>patient charts</span></a>
</nav>

## Where it's at

<div class="lab-status">
  <p class="lab-status-cmd">doecorp status</p>
  <ul>
    <li><span class="lab-step">design</span><span class="lab-state lab-state-done">done</span><span class="lab-detail">networks, firewall policy and kit chosen</span></li>
    <li><span class="lab-step">kit</span><span class="lab-state lab-state-done">done</span><span class="lab-detail">gateway, switch, both Pis, rack mount and power supplies are here; a Pi Zero 2 W canary and an emergency shutdown button are on the way</span></li>
    <li><span class="lab-step">build</span><span class="lab-state lab-state-next">started</span><span class="lab-detail">gateway online behind my home router; next: the controller, the five networks, firewall rules, proving each one blocks what it should</span></li>
    <li><span class="lab-step">lockdown</span><span class="lab-state lab-state-planned">planned</span><span class="lab-detail">harden Pi 1, see what the Outside network can see when it scans it</span></li>
    <li><span class="lab-step">attacks</span><span class="lab-state lab-state-planned">planned</span><span class="lab-detail">identity first: password spraying, phishing, MFA fatigue, cookie theft, OAuth consent abuse, help desk impersonation</span></li>
  </ul>
  <p class="lab-progress" id="labProgress" hidden></p>
  <p class="lab-updated" id="labUpdated" data-updated="{{ page.updated | date: '%Y-%m-%d' }}">last updated {{ page.updated | date: "%d %b %Y" }}</p>
  <p class="lab-prompt" aria-hidden="true"><span class="prompt">$</span> <span class="cursor">▌</span></p>
</div>

All the main kit for the first two phases has arrived, and the gateway is online, sitting behind my home router so the lab stays separate from everything else. Next come the controller and the five networks. Until they're up, Keycloak runs on a single Pi for the early experiments. This page will change as each part is built.

{% include defrag.html %}

## Architecture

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

### Firewall policy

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

Staff and Outside can only reach Pi 1 inside Servers, and the push into Security can only reach Loki. That means only someone already inside Servers can find the canary. Two rules matter more than the rest: **nothing in the lab can reach my home network**, and **Doe Corp can send logs to Security but can't read or delete them**. The reasoning behind each rule is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}#the-networks).

The same lab, drawn as a building. Each room is a network and each wall is a firewall rule. The staff wiki room has a reading nook, which is where [the library]({{ '/library/' | relative_url }}) lives. Hold the AZ-5 button for two seconds to run an emergency shutdown drill. The people who look after it all are down the hall, in the [security department]({{ '/departments/' | relative_url }}):
{: #doe-corp-hq}

{% include doe-corp-hq.html scene="building-tour" drill=true wide=true autoplay=false title="Animated pixel-art tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}
{% include kay.html page="lab" %}

## The stack

The planned kit and software. It joins in phases, so each step can be checked before the next one is added.

| Phase | Kit | Job |
|---|---|---|
| One | UniFi Gateway Lite, UniFi Switch Lite 8 PoE | VLANs, inter-VLAN firewall rules, IDS/IPS |
| One | Raspberry Pi 5 8GB (Pi 1), 64GB microSD | Keycloak and the Doe Corp apps |
| One | DeskPi RackMate 2U mount | Holds the Pis in the 10-inch rack, with NVMe boards for later |
| One | Spare laptop | Kali Linux (the attacker) |
| One | My laptop | The UniFi controller, for now |
| Two | Raspberry Pi 5 (Pi 2), 128GB high-endurance microSD | Grafana, Loki and the detection rules; later the UniFi controller |
| Two | Raspberry Pi Zero 2 W | A canary on the Servers network running OpenCanary: fake services no one has any reason to touch. If an attacker gets onto Pi 1 and starts looking around, connecting to it sends an alert to Loki |
| Two | Replica Chernobyl AZ-5 button, 8BitDo Retro keyboard with two big programmable buttons | Doe Corp's emergency shutdown, on the front of the rack. The replica is for show and the keyboard's buttons do the work. It will start with a drill that only changes the rack screen; the plan is for it to end every Keycloak session and disable the account under attack, while Pi 1 stays on and keeps sending its logs |
| Later | UniFi U6+ | Staff Wi-Fi |
| Later | Second spare laptop | Windows Server with Active Directory |
| Later | Raspberry Pi 5 (network sensor) | Zeek and Suricata watching a copy of the traffic between networks, with alerts sent to Loki |
| Later | Cloudflare Zero Trust | A small SASE setup: zero trust access to the staff wiki, plus web filtering for staff devices |
| Later | AI help desk | A chatbot that can reset staff passwords in Keycloak, to attack with prompt injection and then defend |

## Planned attacks

Identity comes first. Each attack is mapped to its [MITRE ATT&CK](https://attack.mitre.org/) technique, and gets a bed and a chart in [the attack ward]({{ '/ward/' | relative_url }}). The rules and logs behind them are in the [Evidence Locker]({{ '/evidence/' | relative_url }}).

| Attack | ATT&CK technique | Status |
|---|---|---|
| Password spraying | [T1110.003](https://attack.mitre.org/techniques/T1110/003/) Password Spraying | Tried early on the single Pi: [caught]({% post_url 2026-12-03-watching-sign-ins-password-spray %}), then [lockout]({% post_url 2026-12-03-what-account-lockout-stops %}). To repeat from Outside once the networks are up |
| Phishing | [T1566](https://attack.mitre.org/techniques/T1566/) Phishing | Planned |
| MFA fatigue | [T1621](https://attack.mitre.org/techniques/T1621/) Multi-Factor Authentication Request Generation | Planned |
| Session cookie theft | [T1539](https://attack.mitre.org/techniques/T1539/) Steal Web Session Cookie | Planned |
| OAuth consent abuse | [T1528](https://attack.mitre.org/techniques/T1528/) Steal Application Access Token | Planned |
| Help desk impersonation | [T1684.001](https://attack.mitre.org/techniques/T1684/001/) Impersonation | Planned |

## Rules of engagement

<div class="scope-card">
  <div class="scope-col scope-in">
    <p class="scope-head">In scope</p>
    <ul>
      <li>Doe Corp lab systems</li>
      <li>Fictional staff accounts</li>
      <li>Test mailboxes I control</li>
    </ul>
  </div>
  <div class="scope-col scope-out">
    <p class="scope-head">Out of scope</p>
    <ul>
      <li>Real people</li>
      <li>My home network</li>
      <li>Anything on the internet</li>
    </ul>
  </div>
  <p class="scope-note">Write-ups are aimed at defenders: no detail that would only help an attacker. <a href="{% post_url 2026-12-01-building-my-home-security-lab %}#rules-of-engagement">More on this</a>.</p>
</div>

## Build log

{% assign lab_posts = site.tags["doe-corp"] | sort: "date" %}
<ol class="post-list">
{% for post in lab_posts %}
  <li>
    {% if post.case %}<span class="case-id">DC-{{ post.case | prepend: "00" | slice: -3, 3 }}</span>{% endif %}
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d %b %Y" }}</time>
  </li>
{% endfor %}
{% assign case_n = lab_posts.size %}
{% for item in page.planned %}
  {% assign case_n = case_n | plus: 1 %}
  <li class="post-planned">
    <span class="case-id">DC-{{ case_n | prepend: "00" | slice: -3, 3 }}</span>
    <span class="planned-title">{{ item }}</span>
    <span class="planned-state">pending</span>
  </li>
{% endfor %}
</ol>

{% include lab-eggs.html %}

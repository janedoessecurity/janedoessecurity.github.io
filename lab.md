---
layout: page
title: "Doe Corp: the lab"
permalink: /lab/
lede: Where the Doe Corp build is up to, how it's designed, and every post in order.
updated: 2026-12-02
---

Doe Corp is one ongoing project, not a set of separate tutorials: each post picks up where the last one left off.

## Where it's at

<div class="lab-status">
  <p class="lab-status-cmd">doecorp status</p>
  <ul>
    <li><span class="lab-step">design</span><span class="lab-state lab-state-done">done</span><span class="lab-detail">networks, firewall policy and kit chosen</span></li>
    <li><span class="lab-step">kit</span><span class="lab-state lab-state-progress">ordered</span><span class="lab-detail">gateway, switch and power supplies</span></li>
    <li><span class="lab-step">build</span><span class="lab-state lab-state-next">next</span><span class="lab-detail">gateway and controller, the five networks, firewall rules, proving each one blocks what it should</span></li>
    <li><span class="lab-step">lockdown</span><span class="lab-state lab-state-planned">planned</span><span class="lab-detail">harden Pi 1, see what the Outside network can see when it scans it</span></li>
    <li><span class="lab-step">attacks</span><span class="lab-state lab-state-planned">planned</span><span class="lab-detail">identity first: password spraying, phishing, MFA fatigue, cookie theft, OAuth consent abuse, help desk impersonation</span></li>
  </ul>
  <p class="lab-updated">last updated {{ page.updated | date: "%d %b %Y" }}</p>
</div>

Nothing is running yet. This page will change as each part is built.

## Architecture

[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Outside (VLAN 66): a Kali Linux attacker VM on my laptop that plays the internet. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak and the HR portal and staff wiki, with Pi 3 for Active Directory later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices and the only admin access to the lab. Logs flow one way from Pi 1 to Loki on Pi 2. Traffic between networks is denied by default.](/images/doe-corp-lab-v2.png){: .diagram-wide}](/images/doe-corp-lab-v2.png)

Five networks, each a VLAN, with traffic between them **denied by default**:

| VLAN | Network | Role |
|---|---|---|
| 66 | Outside | The attacker: a Kali Linux VM playing the internet. It only sees the login page. |
| 20 | Doe Corp Servers | Keycloak (login, MFA, passkeys), plus an HR portal and staff wiki that sign in through it |
| 40 | Security | Where the evidence ends up: Grafana and Loki, detection rules and a dashboard screen |
| 30 | Doe Corp Staff | The fictional employees' devices and Wi-Fi |
| 1 | Home | My own devices, and the only place the lab is managed from |

Two rules matter more than the rest: **nothing in the lab can reach my home network**, and **Doe Corp can send logs to Security but can't read or delete them**. The full firewall policy, with ports, is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}#the-networks).

The same lab, drawn as a building. Each room is a network and each wall is a firewall rule:

{% include doe-corp-hq.html scene="building-tour" wide=true autoplay=false title="Animated pixel-art tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}

## The stack

The planned kit and software. It joins in phases, so each step can be checked before the next one is added.

| Phase | Kit | Job |
|---|---|---|
| One | UniFi Gateway Lite, UniFi Switch Lite 8 PoE | VLANs, inter-VLAN firewall rules, IDS/IPS |
| One | Raspberry Pi 5 (Pi 1) | Keycloak and the Doe Corp apps |
| One | Laptop | Kali Linux VM (the attacker) and, for now, the UniFi controller |
| Two | Raspberry Pi 5 (Pi 2) | Grafana, Loki and the detection rules; later the UniFi controller |
| Later | UniFi U6+ | Staff Wi-Fi |
| Later | Pi 3 | Active Directory |

## Rules of engagement

Every attack targets my own lab systems and fictional accounts. Phishing and social engineering only go to made-up staff and test mailboxes I control. The lab is kept apart from my home network and isn't exposed to the internet. Write-ups are aimed at defenders. [More on this]({% post_url 2026-12-01-building-my-home-security-lab %}#rules-of-engagement).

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
</ol>

Next up: the build itself.

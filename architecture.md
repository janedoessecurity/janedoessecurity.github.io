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

<link rel="stylesheet" href="{{ '/lab.css' | relative_url }}?v={{ site.time | date: '%s' }}" />

## Today and target

Most of this page is the design, and it isn't all running yet. These two views keep what's there today apart from what I'm building towards.

<div class="state-pick" id="state-pick" role="group" aria-label="Choose an architecture" hidden><button type="button" class="retro-btn" data-state="today" aria-pressed="true">Today</button><button type="button" class="retro-btn" data-state="target" aria-pressed="false">Target</button></div>

<section class="state" id="state-today" markdown="1">
<h3>Today</h3>

{% include lab-flows.html show="today" %}
</section>

<section class="state" id="state-target" markdown="1">
<h3>Target</h3>

{% include lab-flows.html show="target" %}
</section>

<ul class="flow-key" aria-label="What the boxes mean"><li class="flow-operational"><span>Operational</span></li><li class="flow-installed"><span>Installed, not set up</span></li><li class="flow-planned"><span>Planned</span></li><li class="flow-simulated"><span>Simulated</span></li><li class="flow-wall"><span>Trust boundary, with what it lets through</span></li></ul>

No boundary has been tested yet. When one has, it gets a record under [control validation]({{ '/lab/' | relative_url }}#control-validation).

## Network topology

{% include label.html id="designed" %} The target in full.

[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Attack Lab, a simulated external zone (VLAN 66): a spare laptop running Kali Linux that plays the internet. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices and the only admin access to the lab. Logs flow one way from Pi 1 to Loki on Pi 2. Traffic between networks is denied by default.](/images/doe-corp-lab-v3-light.png){: .diagram-wide .show-light width="2200" height="2048"}](/images/doe-corp-lab-v3-light.png)
[![Doe Corp lab diagram. The internet comes in through my home router to a UniFi Gateway Lite (firewall, IDS/IPS), then a UniFi Switch Lite 8 PoE, with a U6+ access point planned for later. The switch carries five VLANs. Attack Lab, a simulated external zone (VLAN 66): a spare laptop running Kali Linux that plays the internet. Doe Corp Servers (VLAN 20): Pi 1 running Keycloak and the HR portal and staff wiki, plus a Pi Zero 2 W canary running OpenCanary as a decoy, with Active Directory on another spare laptop later. Security (VLAN 40): Pi 2 running Grafana and Loki with detection rules, and a dashboard screen. Doe Corp Staff (VLAN 30): staff Wi-Fi and test devices, planned for later. Home (VLAN 1): my devices and the only admin access to the lab. Logs flow one way from Pi 1 to Loki on Pi 2. Traffic between networks is denied by default.](/images/doe-corp-lab-v3.png){: .diagram-wide .show-dark width="2200" height="2048"}](/images/doe-corp-lab-v3.png)

Five networks, each a VLAN, with traffic between them **denied by default**:

| VLAN | Network | Role |
|---|---|---|
| 66 | <span class="vlan vlan-outside">Attack Lab / Simulated External Zone</span> | A Kali Linux laptop playing an attacker on the internet. It isn't the real internet, and by design it only sees the login page. |
| 20 | <span class="vlan vlan-servers">Doe Corp Servers</span> | Keycloak (login, MFA, passkeys), plus an HR portal and staff wiki that sign in through it, and a canary that should never be touched |
| 40 | <span class="vlan vlan-security">Security</span> | Where the evidence ends up: Grafana and Loki, detection rules and a dashboard screen |
| 30 | <span class="vlan vlan-staff">Doe Corp Staff</span> | The fictional employees' devices and Wi-Fi |
| 1 | <span class="vlan vlan-home">Home</span> | Two jobs: my own devices, and the only place the lab is managed from |

VLAN 66 is called Outside in earlier write-ups, and in [EV-002]({{ '/evidence/' | relative_url }}#EV-002). It's the same network. The new name makes it clear that it's a simulation inside the lab, and not the real internet.

These are logical networks. The rooms in [Infrastructure View]({{ '/lab/' | relative_url }}#infrastructure) illustrate them, and none of them is a physical security boundary: every one shares the same gateway and switch.

### VLAN 1 does two jobs

- **Household networking.** My own devices. They aren't part of the lab, and [FW-005](#FW-005) is there to stop any lab network reaching them.
- **Authorised administration.** Managing the lab, from here and nowhere else. [FW-001](#FW-001) allows it, outwards only and on the admin ports.

The design separates them with rules, not with a network each. As written, FW-001 allows the whole of Home and not one named admin device.

## Firewall policy

<div class="fw-matrix-wrap">
<table class="fw-matrix">
  <caption>TCP ports allowed from one network (rows) to another (columns). <strong>admin</strong> means ports 22, 443, 8443 and 3000. Everything else is denied by default.</caption>
  <thead>
    <tr><th scope="col"><span class="fw-corner">from ↓ to →</span></th><th scope="col"><span class="vlan vlan-outside">Attack Lab</span></th><th scope="col"><span class="vlan vlan-servers">Servers</span></th><th scope="col"><span class="vlan vlan-security">Security</span></th><th scope="col"><span class="vlan vlan-staff">Staff</span></th><th scope="col"><span class="vlan vlan-home">Home</span></th></tr>
  </thead>
  <tbody>
    <tr><th scope="row"><span class="vlan vlan-outside">Attack Lab</span></th><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-allow">8443</td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-servers">Servers</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-allow">3100<br><small>push only</small></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-security">Security</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-staff">Staff</span></th><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-allow">443 · 8443</td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td><td class="fw-deny"><span aria-hidden="true">✗</span><span class="sr-only">denied</span></td></tr>
    <tr><th scope="row"><span class="vlan vlan-home">Home</span></th><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-allow fw-admin">admin</td><td class="fw-same"><span aria-hidden="true">·</span><span class="sr-only">same network</span></td></tr>
  </tbody>
</table>
</div>

Staff and the Attack Lab can only reach Pi 1 inside Servers, and the push into Security can only reach Loki. That means only someone already inside Servers can find the canary. Two rules matter more than the rest: **nothing in the lab can reach my home network**, and **Doe Corp can send logs to Security but can't read or delete them**. The reasoning behind each rule is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}#the-networks). The same policy is in the [Evidence Locker]({{ '/evidence/' | relative_url }}#EV-002) as a file.

{% include lab-policies.html %}

**Being able to connect isn't the same as being allowed.** Two of these rules need more than a port number. Loki takes new logs and answers questions on the same port, and Keycloak's admin console shares one with the sign-in page. A firewall can't tell those apart, so a proxy has to. The reasoning is in [ADR-007](#ADR-007) and [ADR-009](#ADR-009).

A written rule isn't proof of isolation either. [CV-004]({{ '/lab/' | relative_url }}#CV-004) is the test that would show it.

## The stack

The planned kit and software. It joins in phases, so each step can be checked before the next one is added.

| Phase | Kit | Job |
|---|---|---|
{% for i in site.data.hardware.items %}{% if i.phase %}| {{ i.phase }} | {{ i.kit }} | {{ i.job }} |
{% endif %}{% endfor %}
{% if site.data.hardware.retired.size > 0 %}### Retired equipment

Retired from service. Retained for historical purposes.

| Kit | Job | In service |
|---|---|---|
{% for i in site.data.hardware.retired %}| {% if i.post %}[{{ i.name }}]({{ i.post | relative_url }}){% else %}{{ i.name }}{% endif %} | {{ i.job }}{% if i.note %} {{ i.note }}{% endif %} | {{ i.from | date: "%B %Y" }} to {{ i.until | date: "%B %Y" }} |
{% endfor %}
{% endif %}## Decisions

What I chose, what else I looked at, and what I gave up. The longer story is in [Building My Home Security Lab]({% post_url 2026-12-01-building-my-home-security-lab %}).

{% include lab-decisions.html %}

## Telemetry

A detection rule is only as good as the logs underneath it. Every log goes on the same journey:

<ol class="flow flow-life"><li class="flow-plain"><span>Activity<small>a sign-in</small></span></li><li class="flow-operational"><span>Event<small>Keycloak writes it down</small></span></li><li class="flow-operational"><span>Collection<small>read on the same Pi</small></span></li><li class="flow-planned"><span>Storage<small>planned: Loki on Pi 2</small></span></li><li class="flow-operational"><span>Detection<small>DR-001 and DR-002</small></span></li><li class="flow-operational"><span>Alert<small>the rack screen</small></span></li><li class="flow-plain"><span>Investigation<small>me</small></span></li><li class="flow-simulated"><span>Response<small>a drill, for now</small></span></li></ol>

The weak spot is easy to see. Collection and detection both live on Pi 1, which is the machine I attack. Anyone who takes it over gets the evidence too, and moving the logs to their own network is how I plan to fix that.

{% include lab-telemetry.html %}

## Threat model

The lab's own risks, which are real. Doe Corp's are fictional, and they're in [AwareByte]({{ '/awarebyte/' | relative_url }}).

<details class="rec retro-win"><summary><b>What am I protecting?</b></summary><div class="retro-well rec-in" markdown="1">
- **My home network.** It matters more than anything in the lab.
- **The evidence.** If the logs can be changed, none of my findings mean much.
- **The network controls.** Whoever runs the gateway decides what "separate" means.
- **The sign-in system.** It's fictional staff and test accounts, but the weaknesses are real.
</div></details>
<details class="rec retro-win"><summary><b>What could go wrong?</b></summary><div class="retro-well rec-in" markdown="1">
- Something I attack on purpose becomes a way into my home network.
- Somebody on Pi 1 reads or deletes the logs that would show they were there.
- The controller ends up on the machine being attacked, and the firewall goes with it.
- The logs stop, and a quiet screen looks like a quiet day.
- The containment button cuts off the wrong thing, such as me.
</div></details>
<details class="rec retro-win"><summary><b>What am I trusting?</b></summary><div class="retro-well rec-in" markdown="1">
- My home router, which sits in front of everything.
- The gateway and the switch, to keep the networks apart once they're set up.
- Keycloak, to write down what really happened.
- My own laptop, which the controller will run on at first.
</div></details>
<details class="rec retro-win"><summary><b>How am I reducing the risk?</b></summary><div class="retro-well rec-in" markdown="1">
- **In place:** the lab isn't exposed to the internet, every account is fictional, account lockout is on, and two detection rules are running.
- **Designed:** five networks denied by default ([ADR-008](#ADR-008)), one-way logs ([ADR-007](#ADR-007)), and the controller kept off Pi 1 ([ADR-002](#ADR-002)).
</div></details>
<details class="rec retro-win"><summary><b>How do I know it works?</b></summary><div class="retro-well rec-in" markdown="1">
- Lockout stops guessing, and doesn't stop a spray: [CV-001]({{ '/lab/' | relative_url }}#CV-001) and [CV-002]({{ '/lab/' | relative_url }}#CV-002).
- Both rules catch the attack they were written for: [DR-001]({{ '/lab/' | relative_url }}#DR-001) and [DR-002]({{ '/lab/' | relative_url }}#DR-002).
- For the rest, I don't yet.
</div></details>
<details class="rec retro-win"><summary><b>What remains uncertain?</b></summary><div class="retro-well rec-in" markdown="1">
- Whether the networks will really be separate. The rules are written, and nothing has tried to break them.
- How often the rules would go off on an ordinary day.
- Whether ending a session in Keycloak ends it in the application too.
- Whether I'd notice if the logs stopped.
</div></details>

<script>
(function () {
  var box = document.getElementById('state-pick'); if (!box) return; box.hidden = false;
  function show(id) { ['today', 'target'].forEach(function (s) { document.getElementById('state-' + s).hidden = s !== id; box.querySelector('[data-state=' + s + ']').setAttribute('aria-pressed', String(s === id)); }); }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-state]'); if (b) show(b.dataset.state); });
  show(location.hash === '#state-target' ? 'target' : 'today');
})();
</script>

{% include lab-eggs.html %}

---
layout: page
title: "Doe Corp: the lab"
permalink: /lab/
lede: Where the Doe Corp build is up to, how it's designed, and every post in order.
updated: 2026-12-19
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
    <li><span class="lab-step">attacks</span><span class="lab-state lab-state-planned">planned</span><span class="lab-detail">identity first, launched from the Outside network; {% assign waiting = site.data.ward.patients | where: "state", "waiting" %}{{ site.data.ward.patients.size | minus: waiting.size }} of {{ site.data.ward.patients.size }} tested so far</span></li>
  </ul>
  <p class="lab-progress" id="labProgress" hidden></p>
  <p class="lab-updated" id="labUpdated" data-updated="{{ page.updated | date: '%Y-%m-%d' }}">last updated {{ page.updated | date: "%d %b %Y" }}</p>
  <p class="lab-prompt" aria-hidden="true"><span class="prompt">$</span> <span class="cursor">▌</span></p>
</div>

All the main kit for the first two phases has arrived, and the gateway is online, sitting behind my home router so the lab stays separate from everything else. Next come the controller and the five networks. Until they're up, Keycloak runs on a single Pi for the early experiments. This page will change as each part is built.

{% include defrag.html %}

## Behind the Pixels

Doe Corp may be fictional, but its infrastructure is very real. Explore the physical homelab behind the pixels.

{% include rack.html id="main" %}

<figure class="lab-photo">
  <img src="{{ '/images/lab-buttons-1200.jpg' | relative_url }}" srcset="{{ '/images/lab-buttons-640.jpg' | relative_url }} 640w, {{ '/images/lab-buttons-1200.jpg' | relative_url }} 1200w" sizes="(max-width: 600px) 92vw, 520px" alt="Two big red 8BitDo buttons on a desk, one with a radiation symbol and one with a padlock. Their cable is coiled up and unplugged. Around them are a red joystick, a retro keyboard, a JaneDoesSecurity floppy disk and the corner of the rack" width="1200" height="1180" loading="lazy" />
  <figcaption>{% include label.html id="planned" %} The buttons for Doe Corp&rsquo;s emergency shutdown have arrived, but they aren&rsquo;t wired up yet. First I want to know: <a href="{{ '/is-your-kill-switch-safe-to-press/' | relative_url }}">is your kill switch safe to press?</a></figcaption>
</figure>

## Doe Corp HQ

{% include label.html id="simulated" %} The same lab, drawn as a building. The scenes are scripted, not live. Each room is a network and each wall is a firewall rule. Pick a room to see what it stands for, drag to look around, and switch views to see the firewall policy or follow a sign-in through the logs. The staff wiki room has a reading nook, which is where [the library]({{ '/library/' | relative_url }}) lives. Hold the AZ-5 button for two seconds to run an emergency shutdown drill. The people who look after it all are down the hall, in the [security department]({{ '/departments/' | relative_url }}):

{% include doe-corp-hq.html scene="building-tour" drill=true wide=true autoplay=false title="Animated tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}
{% include kay.html page="lab" %}

## Architecture

The design: five networks, with traffic between them denied by default. Nothing in the lab will be able to reach my home network, and Doe Corp will send its logs to Security without being able to read or delete them.

<nav class="lab-doors" aria-label="Lab architecture">
  <a href="{{ '/lab/architecture/' | relative_url }}#network-topology"><b>Network topology</b> <span>the diagram</span></a>
  <a id="firewall-policy" href="{{ '/lab/architecture/' | relative_url }}#firewall-policy"><b>Firewall policy</b> <span>who can reach what</span></a>
  <a id="the-stack" href="{{ '/lab/architecture/' | relative_url }}#the-stack"><b>The stack</b> <span>kit and software</span></a>
</nav>

## Attacks
{: #planned-attacks}

Identity comes first. Each attack is mapped to its [MITRE ATT&CK](https://attack.mitre.org/) technique, and gets a bed and a chart in [the attack ward]({{ '/ward/' | relative_url }}). The rules and logs behind them are in the [Evidence Locker]({{ '/evidence/' | relative_url }}).

| Attack | ATT&CK technique | Status |
|---|---|---|
{% for a in site.data.ward.patients %}{% assign a_path = a.technique | replace: ".", "/" %}{% if a.state == "waiting" %}{% assign a_label = "planned" %}{% else %}{% assign a_label = "tested" %}{% endif %}| {{ a.full | default: a.name }}{% for e in site.awarebyte %}{% if e.status == "published" and e.attacks contains a.id %}<a class="attack-episode" href="{{ e.url | relative_url }}">AwareByte: {{ e.title }}</a>{% endif %}{% endfor %} | [{{ a.technique }}](https://attack.mitre.org/techniques/{{ a_path }}/) {{ a.official | split: ": " | last }} | {% include label.html id=a_label %} {{ a.lab }} |
{% endfor %}
The same four labels are used across the site:

{% include label-key.html %}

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

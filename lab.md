---
layout: page
title: "Doe Corp: the lab"
permalink: /lab/
lede: A fictional company, running on real equipment. I build it, attack it, and work out how to defend it.
lab_tab: overview
---

## Overview

Doe Corp is a made-up company with made-up staff. The equipment, the experiments and the results are real. It's one ongoing project, so each post picks up where the last one left off.

### Where it's at

{% include lab-status.html %}

## Behind the Pixels

Doe Corp may be fictional, but its infrastructure is very real. Explore the physical homelab behind the pixels.

{% include rack.html id="main" %}

<figure class="lab-photo">
  <img src="{{ '/images/lab-buttons-1200.jpg' | relative_url }}" srcset="{{ '/images/lab-buttons-640.jpg' | relative_url }} 640w, {{ '/images/lab-buttons-1200.jpg' | relative_url }} 1200w" sizes="(max-width: 600px) 92vw, 520px" alt="Two big red 8BitDo buttons on a desk, one with a radiation symbol and one with a padlock. Their cable is coiled up and unplugged. Around them are a red joystick, a retro keyboard, a JaneDoesSecurity floppy disk and the corner of the rack" width="1200" height="1180" loading="lazy" />
  <figcaption>{% include label.html id="in-progress" %} Doe Corp&rsquo;s emergency shutdown buttons. Radiation declares an incident, and the padlock contains it. For now it&rsquo;s a drill: the clock and the saved log are real, but nothing gets cut off. First I want to know: <a href="{{ '/is-your-kill-switch-safe-to-press/' | relative_url }}">is your kill switch safe to press?</a></figcaption>
</figure>

## Doe Corp HQ

{% include label.html id="simulated" %} A small fictional office where everybody is called Doe. Click the staff to see who they are, or click the room at the back to visit Jane&rsquo;s Office, where the things on the shelves lead to the real work.

<div class="doe-corp-hq doe-corp-hq-wide">
    <iframe id="office" src="{{ '/doe-corp-hq/small/' | relative_url }}" title="The Doe Corp office on a rainy day: desks with lamps, a kitchenette with a sofa, and Jane's security room" allow="fullscreen; autoplay" loading="lazy"></iframe>
</div>

[Open the office on its own page]({{ '/doe-corp-hq/small/' | relative_url }}), or go straight to [Jane&rsquo;s Office]({{ '/doe-corp-hq/small/' | relative_url }}#janes-office).

### The original building

{% include label.html id="simulated" %} The first version of Doe Corp, with a room for every part of the lab. The scenes are scripted, not live. Pick a room to see what it stands for, click the staff to meet them, and switch views to see the firewall policy or follow a sign-in through the logs. Hold the AZ-5 button for two seconds to run an emergency shutdown drill.

{% include doe-corp-hq.html name="hq" scene="building-tour" drill=true wide=true autoplay=false title="Animated tour of Doe Corp HQ: each room is a network, each wall is a firewall rule, with reception as the login page, a security room receiving logs through a one-way pipe, the street playing the internet and my home kept behind a fence" %}
{% include kay.html page="lab" %}

{% include hq-doors.html %}

## Architecture

The design: five networks, with traffic between them denied by default. Nothing in the lab will be able to reach my home network, and Doe Corp will send its logs to Security without being able to read or delete them.

<nav class="lab-doors lab-doors-pairs" aria-label="Lab architecture">
  <a href="{{ '/lab/architecture/' | relative_url }}#network-topology"><b>Network topology</b> <span>the diagram and its five networks</span></a>
  <a id="firewall-policy" href="{{ '/lab/architecture/' | relative_url }}#firewall-policy"><b>Firewall policy</b> <span>who can reach what</span></a>
  <a id="the-stack" href="{{ '/lab/architecture/' | relative_url }}#the-stack"><b>The stack</b> <span>hardware and software</span></a>
  <a href="{{ '/lab/architecture/' | relative_url }}#decisions"><b>Decisions</b> <span>and the reasons for them</span></a>
</nav>

## Experiments

Everything here has been run in the lab, and the results are real.

{% include experiments.html %}

### Attacks
{: #planned-attacks}

Each attack is mapped to its [MITRE ATT&CK](https://attack.mitre.org/) technique, and has a patient chart in [the attack ward]({{ '/ward/' | relative_url }}): symptoms, diagnosis and treatment.

{% include attack-table.html %}

### Rules of engagement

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

## Evidence

The files behind the write-ups: detection rules, sanitised logs and configuration. Read them, or download them and check my working.

{% include evidence-list.html %}

## Build log

What happened in the lab, in order.

{% include build-log.html %}

{% include defrag.html %}

{% include lab-eggs.html %}

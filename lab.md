---
layout: page
title: "Doe Corp: The Security Lab"
permalink: /lab/
lede: Fictional company. Real infrastructure.
description: "A physical, rack-mounted security lab, built at home: the architecture, the decisions, the experiments, the detection rules and the evidence behind them."
lab_tab: overview
---

<link rel="stylesheet" href="{{ '/lab.css' | relative_url }}?v={{ site.time | date: '%s' }}" />

## Overview

{% assign rk = site.data.hardware.racks | where: "id", "main" | first %}
<div class="lab-hero">
<div>
<p>I&rsquo;m building a physical, rack-mounted cybersecurity lab to explore how organisations manage identities, detect threats and respond to security incidents.</p>
<p>Built around Raspberry Pi, UniFi and open-source software, the lab supports Doe Corp, a fictional company with its own employees, applications and security problems.</p>
<p>I document the architecture, engineering decisions, experiments and evidence as the environment evolves. Including the things that don&rsquo;t work.</p>
<p class="lab-go"><a class="retro-btn retro-btn-main" href="#behind-the-pixels">Explore the rack</a> <a class="retro-btn retro-btn-big" href="#experiments">View experiments</a> <a class="retro-btn retro-btn-big" href="#doe-corp-hq">Visit Doe Corp</a></p>
</div>
<figure><a href="#behind-the-pixels"><img src="{{ rk.photo.small | relative_url }}" width="640" height="968" alt="My real lab rack, lit purple, with an orange robot on top. Goes to the rack inspector" /></a><figcaption>The real one, {{ rk.photo.taken | date: "%-d %B %Y" }}</figcaption></figure>
</div>

{% include lab-featured.html %}

{% include lab-system.html %}

### Where it's at

{% include lab-status.html %}

{% include lab-limits.html %}

<nav class="lab-jump" aria-label="Straight to the technical parts"><b>Straight to:</b> <a href="{{ '/lab/architecture/' | relative_url }}">network architecture</a> <a href="#detection-engineering">detection engineering</a> <a href="#attack-validation">ATT&amp;CK validation</a> <a href="#control-validation">security controls</a> <a href="#incident-response">incident response</a> <a href="{{ '/evidence/' | relative_url }}">Evidence Locker</a></nav>

## Behind the Pixels

Doe Corp may be fictional, but its infrastructure is very real. The photo is my rack, and the drawing beside it is the same rack with every part clickable.

{% include rack.html id="main" %}

## Doe Corp HQ

Welcome to Doe Corp. A small fictional company with real security problems, a temperamental printer and a surprisingly complicated network.

{% include doe-view.html %}
{% include kay.html page="lab" %}

<details class="fold fold-btn" id="no-animation"><summary class="retro-btn">Explore without the animation</summary>
{% include hq-doors.html %}
</details>

## Architecture

Today it&rsquo;s one Raspberry Pi on my home network, with the gateway online and waiting for its rules. This is how a sign-in becomes an alert:

{% include lab-flows.html show="today" only="Data" %}

The design is five networks, with traffic between them denied by default. Nothing in the lab will be able to reach my home network, and Doe Corp will send its logs to Security without being able to read or delete them.

<nav class="lab-doors" aria-label="Lab architecture">
  <a href="{{ '/lab/architecture/' | relative_url }}#today-and-target"><b>Today and target</b> <span>what's running, and what's planned</span></a>
  <a id="firewall-policy" href="{{ '/lab/architecture/' | relative_url }}#firewall-policy"><b>Firewall policy</b> <span>who can reach what, and why</span></a>
  <a href="{{ '/lab/architecture/' | relative_url }}#decisions"><b>Decisions</b> <span>the options, and what I gave up</span></a>
  <a href="{{ '/lab/architecture/' | relative_url }}#telemetry"><b>Telemetry</b> <span>the logs, and their blind spots</span></a>
  <a href="{{ '/lab/architecture/' | relative_url }}#threat-model"><b>Threat model</b> <span>what could go wrong</span></a>
  <a id="the-stack" href="{{ '/lab/architecture/' | relative_url }}#the-stack"><b>The stack</b> <span>hardware and software</span></a>
</nav>

## Experiments

Everything marked as tested has been run in the lab, and the results are real.

### Every experiment so far

{% include experiments.html %}

<h3 id="attack-validation">ATT&amp;CK validation</h3>

<span id="case-files"></span><span id="planned-attacks"></span>What I tried, what noticed and what stopped it, mapped to [MITRE ATT&CK](https://attack.mitre.org/). Noticing an attack and stopping it are different jobs, so they get different columns. The full records are in the [Case Files]({{ '/case-files/' | relative_url }}).

{% include attack-validation.html %}

### Detection engineering

The rules, how they were tested, and how to get past them. The ones on Pi 1 drive the rack screen. [EV-001]({{ '/evidence/' | relative_url }}#EV-001) is the same logic rewritten to be read, and it runs against [a real log you can download]({{ '/evidence/' | relative_url }}#EV-003).

{% include lab-detections.html %}

### Control validation

A control can be switched on and still not do what you need. The same lockout setting passed one of these and failed the other.

{% include lab-controls.html %}

<h3 id="incident-response">The Big Red Buttons</h3>

Two physical buttons. Two very different decisions.

One declares an incident. The other is intended to contain it.

Before connecting either to anything consequential, I wanted to understand what could go wrong when somebody presses it. So for now it's a drill: the clock and the saved log are real, and nothing gets cut off. The thinking behind it is in [Is Your Kill Switch Safe to Press?]({% post_url 2026-12-18-is-your-kill-switch-safe-to-press %})

<figure class="lab-photo">
  <img src="{{ '/images/lab-buttons-1200.jpg' | relative_url }}" srcset="{{ '/images/lab-buttons-640.jpg' | relative_url }} 640w, {{ '/images/lab-buttons-1200.jpg' | relative_url }} 1200w" sizes="(max-width: 600px) 92vw, 520px" alt="Two big red 8BitDo buttons on a desk, one with a radiation symbol and one with a padlock. Their cable is coiled up and unplugged. Around them are a red joystick, a retro keyboard, a JaneDoesSecurity floppy disk and the corner of the rack" width="1200" height="1180" loading="lazy" />
  <figcaption>Radiation declares an incident, and the padlock contains it.</figcaption>
</figure>

{% include lab-exercises.html %}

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

The rules, logs and configurations behind my investigations. Sanitised where necessary, and available for anyone who wants to check my working.

{% include evidence-list.html %}

## Build log

What happened in the lab, newest first.

{% include build-log.html %}

{% include defrag.html %}

{% include lab-eggs.html %}

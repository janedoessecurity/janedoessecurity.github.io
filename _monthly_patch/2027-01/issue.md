---
issue: 1
title: "The job interview that opened the door"            # what this issue is remembered for, a few words. Shown under its cover
description: "How a fake job interview on a personal computer led into 1Password, three short stories from December 2026, and the first Human Factor cartoon."      # one sentence, for search engines and links
dated: 2026-12-31        # the day it came out. The masthead says Thursday, 31 December 2026
review: December 2026    # the month it looks back on. Said here, because it came out on the last day of that month
published: 2026-12-31
status: published
episode: "An Exciting Opportunity"          # the AwareByte episode the cartoon comes from
episode_link: /awarebyte/an-exciting-opportunity/
episode_length: 6 minutes
---

## Under the microscope
### The job interview that opened the door to 1Password

> What happens when a personal computer isn't quite as separate from the corporate environment as you might think?

On 17 December, 1Password published its root cause analysis of a November security incident that began with a fraudulent job interview. [1]

The attack resembles the Binance incident, in which an engineer downloaded a malicious coding assignment onto their work computer. [2] What interested me about 1Password was that the developer completed the assessment on their personal computer.

The attacker then used SSH to reach the developer's corporate Linux device, which lacked some required security tooling. From there they stole a GitHub token, compromised a production service and took some customer account records. The malicious version was rolled back 24 minutes after going live, and 1Password found no evidence that vault data was accessed. [1]

My view: Two fixes caught my attention. Inbound remote access to corporate devices was already prohibited by policy, and a technical control now enforces it. Linux devices need all the mandated security tooling before they reach sensitive resources, and are being phased out. [1] How many of our controls are technically enforced, and how many rely on everyone having read the policy?

## In brief
- **Left at the door.** Have I Been Pwned says a DoorDash breach exposed more than 273 million customers: names, emails, phone numbers and delivery addresses. DoorDash blames attackers who "used AI tools" and has not said how many people it told. [3]
- **Unwrapped early.** On 24 and 25 December an intruder copied code from two Gemini 4 models out of a Google test environment. The way in was "a vulnerability involving an employee credential". Alphabet has told the US regulator. [4]
- **Old enough to have a mortgage.** Oracle has fixed a flaw that let an attacker run commands on a database server without logging in. Xint, who found it, says it arrived with version 9.2 in 2002. It now has its own website. [5]

## The human factor
![Viktor, in a teal jumper, glasses and a neat beard, with a small, pleased smile.](human-factor-1.webp)
Viktor (right): The recruiter knew everything about me.

![Jane, in a black polo neck with her hair tied back, looks across with a completely straight face.](human-factor-2.webp)
Jane (left): How much of it is on your LinkedIn profile?

![Jane and Viktor side by side. Viktor's smile has gone and he looks away, one eyebrow slightly raised. Jane's expression has not changed.](human-factor-3.webp)
Viktor (right): Ah.

> A personalised message isn't proof of legitimacy.

## The last byte
Somewhere, a security policy is being updated to prohibit something that was already prohibited.

## Sources
1. 1Password: [November 2026 security incident: Root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026), 17 December 2026
2. TechTarget: [Binance details recruiter impersonation behind $6.3B wallet breach](https://www.techtarget.com/news/binance-details-recruiter-impersonation-behind-63b-wallet-breach/873650/), 3 November 2026
3. TechCrunch: [DoorDash data breach leaks over 273M users' addresses](https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/), 7 December 2026
4. Alphabet: [Form 8-K, Item 1.05, Material Cybersecurity Incidents](https://www.sec.gov/Archives/edgar/data/0001652044/000165204426000091/goog-20261224.htm), 29 December 2026
5. Xint: [Oracle24Shell](https://oracle24shell.com/), December 2026

## Corrections

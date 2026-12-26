---
layout: post
title: "Advent of Cyber 2026, Week 1"
subtitle: "Rogue accounts, guessable passwords, phishing, Linux and OSINT."
date: 2026-12-05
desk: human-risk
description: "Week one of TryHackMe's Advent of Cyber: rogue accounts, guessable passwords, phishing, the Linux command line and OSINT, and how each one connects to real-world security and my own home lab."
type: learning
volume: "09"
tags: [advent-of-cyber, tryhackme, identity, phishing, osint]
series: aoc-2026
series_part: 1
aoc_days: [1, 2, 3, 4, 5]
attack: [T1136, T1098.007, T1078, T1110.001, T1110.003, T1110.004, T1566, T1583.001, T1036.007, T1621, T1564.001, T1593.001, T1589, T1591]
image: /images/og-advent-of-cyber-2026-week-1.png
image_alt: "Advent of Cyber 2026, Week 1. Rogue accounts, guessable passwords, phishing, Linux and OSINT."
# keep aoc_days to the days this post really covers - the Pi counts them
---


It's beginning to look a lot like Christmas, which in the cybersecurity world means it's time for another Advent of Cyber (AoC) on TryHackMe.

This year's AoC is Home Alone inspired, with a festive dose of suspicious activity, so expect a few festive and Home Alone puns included (Kevin!) in the posts.

I've decided to document my progress through a series of weekly blog posts, reflecting on the topics covered. Some of the material covers familiar territory, as AoC is beginner friendly, but I think there's value in revisiting the fundamentals. (After all, attackers are still having success exploiting them.)

I've also recently started building my own [cybersecurity home lab](/lab/), which will feature throughout my blog, and a few of this week's topics are things I've been experimenting with.

<!--more-->

![Me in my TryHackMe Advent of Cyber 2026 t-shirt, cropped at the neck, next to the Doe Corp lab rack: the wide screen showing the pixel-art office, a patch panel, the switch and the gateway, with purple LEDs down the side.](/images/advent-of-cyber-2026-lab.jpg){: width="1600" height="1061"}
*Before posting, I ran my own Day 5 checks on this photo. The t-shirt was the only thing that failed: it's telling everyone I'm 127.0.0.1 alone.*

## Day 1 – User Accounts: Making a List and Checking It Twice

Kevin! Who Provisioned That Account?
{: .movie-line}

ATT&CK: [T1136](https://attack.mitre.org/techniques/T1136/) Create Account · [T1098.007](https://attack.mitre.org/techniques/T1098/007/) Additional Local or Domain Groups · [T1078](https://attack.mitre.org/techniques/T1078/) Valid Accounts
{: .attack-line}

The first day involved investigating suspicious user accounts within an Active Directory (AD) environment following a security incident involving the Bandits.

When investigating a potentially rogue account, there are several questions worth asking:

- **When was the account created?** An account created in the middle of the night, coinciding with a known security incident, is certainly worth investigating.
- **What privileges does it have?** Admin privileges in the wrong hands can turn a relatively contained incident into something far more unpleasant.
- **Who does the account belong to?** Can its existence be reconciled against an authoritative source, such as an employee directory?
- **What activity is associated with it?** Have there been unusual authentication attempts, privilege changes or unexpected account modifications?

Father Christmas isn't the only one who should be checking the list. Windows Security Event Logs can provide useful evidence during an identity investigation, for example:

| Event ID | Description |
|---|---|
| 4720 | User account created |
| 4728 | Member added to a security-enabled global group |
| 4732 | Member added to a security-enabled local group, such as Administrators |
| 4625 | Failed logon |
| 4740 | User account locked out |

A 4720 followed shortly by a 4728 or 4732 for the same account is a potential classic "new account, straight into an admin group" pattern.

Failed authentication attempts and account lockouts, however, are commonplace in enterprise environments. A failed logon doesn't automatically mean you've discovered an attacker. Sometimes it's just someone returning from leave who has forgotten their password.

### Beyond the room

This exercise relates closely to identity threat detection and response (ITDR), privileged access management and identity lifecycle management.

Whether investigating traditional AD or a cloud identity provider such as Okta or Microsoft Entra ID, the underlying investigative principles remain similar.

Context is everything and so correlating identity activity with other sources of evidence helps distinguish genuinely suspicious behaviour from the noise of everyday activity.

Lockouts deserve a mention of their own as they're a useful signal and a useful defence, but they don't stop everything. I turned lockout on in my lab and wrote up [what account lockout really stops](/what-account-lockout-stops/), and what walks straight past it. It also reinforces the importance of least privilege - not every elf needs administrative access to the workshop.

## Day 2 – Password Security: All I Want for Christmas Is MFA

Buzz, your password. Woof.
{: .movie-line}

ATT&CK: [T1110.001](https://attack.mitre.org/techniques/T1110/001/) Password Guessing · [T1110.003](https://attack.mitre.org/techniques/T1110/003/) Password Spraying · [T1110.004](https://attack.mitre.org/techniques/T1110/004/) Credential Stuffing
{: .attack-line}

Day two explored password security, particularly how attackers exploit predictable password choices, publicly available information, and credential reuse.

One of the practical exercises involved conducting OSINT on fictional users to identify information that could influence their password choices.

For example, discovering that someone has a dog named Biscuit and graduated in 2019 might lead to a password guess of `Biscuit2019`.

Adding an exclamation mark isn't necessarily going to save the day either.

Some key takeaways:

- Use a password manager (like 1Password) to generate and store long, unique passwords.
- Where a memorable password is required, consider using three random words.
- Prioritise length and unpredictability over predictable complexity patterns.
- Avoid incorporating publicly available personal information into passwords.
- Enable MFA, ideally using phishing resistant authentication methods. (blog post on this coming soon)

### Beyond the room

Attackers don't necessarily need to crack passwords from scratch as previously exposed credentials and commonly used passwords provide a valuable starting point.

Two relevant attack techniques are:

- **Credential stuffing:** reusing compromised username and password combinations on other services.
- **Password spraying:** trying a small number of common passwords against many accounts.

Password reuse means that a breach of one seemingly insignificant service could have consequences elsewhere.

Protecting against credential-based attacks goes beyond educating people. It also involves monitoring for suspicious authentication patterns, blocking known compromised passwords, sensible authentication policies and reducing reliance on passwords through technologies such as passkeys.

Spraying is one I've seen up close in my lab. A detection that counts failures per account misses it completely, because each account only sees one or two wrong guesses. I wrote about [catching a password spray](/watching-sign-ins-password-spray/) by looking across accounts instead.

I'm particularly interested in the shift towards passwordless authentication. Having attended CYBERUK in Glasgow earlier this year, it was encouraging to see the NCSC announce its recommendation to adopt passkeys wherever supported.

Rather than expecting humans to become better at creating passwords, perhaps the better solution is to give them fewer passwords to create in the first place.

## Day 3 – Gone Phishing: Don't Take the Festive Bait

In Home Alone 2, Kevin's ability to check into the Plaza Hotel is an example of social engineering. A convincing story, an assumed identity, and insufficient verification.
{: .movie-line}

ATT&CK: [T1566](https://attack.mitre.org/techniques/T1566/) Phishing · [T1583.001](https://attack.mitre.org/techniques/T1583/001/) Domains · [T1036.007](https://attack.mitre.org/techniques/T1036/007/) Double File Extension · [T1621](https://attack.mitre.org/techniques/T1621/) MFA Request Generation
{: .attack-line}

Phishing is one of my favourite topics because it sits at the intersection of technology, psychology, and human behaviour.

The room explored a number of common techniques:

- **Lookalike domains:** domains that closely resemble legitimate ones, sometimes with only a single character changed.
- **Homograph attacks:** visually similar characters from different alphabets, such as the Latin 'a' and Cyrillic 'а'.
- **Sender spoofing:** impersonating a trusted sender.
- **Thread hijacking:** replying within existing email conversations so malicious messages look legitimate.
- **Double file extensions:** disguising executables with names such as `photo.jpg.exe`.
- **MFA fatigue:** sending authentication prompts again and again until someone approves one.
- **Quishing:** using QR codes to send victims to malicious websites.

Phishing is effective because it doesn't always require sophisticated technical exploitation. Often, it relies on manipulating trust, urgency, curiosity or familiarity.

The festive period provides plenty of opportunities for this. Delivery notifications, gift cards, seasonal discounts and unexpected parcels all make rather convincing pretexts.

### Beyond the room

Phishing shouldn't be treated purely as a security awareness problem.

Whilst awareness plays an important role, it should form part of a layered defence alongside email security controls, domain protection, phishing-resistant authentication, accessible reporting mechanisms and effective incident response.

I also believe phishing simulations should be educational opportunities rather than exercises designed to catch people out. I'm particularly fond of Google's proposed phishing fire drill approach, where an email openly identifies itself as a phishing exercise, helping employees recognise the technique and practise reporting it. I like the idea of combining this with a subsequent simulation to reinforce the learning.

The objective should be to build security confidence, trust and resilience, not to compile a corporate naughty list. We want employees to see Security as an ally, not the Wet Bandits.

MFA fatigue is on my home lab project list. One unfortunate fictional employee at Doe Corp is in for a rather busy afternoon of push notifications.

## Day 4 – Linux Command Line: There's No Place Like /home

Home Alone 2: Lost in the File System.
{: .movie-line}

ATT&CK: [T1564.001](https://attack.mitre.org/techniques/T1564/001/) Hidden Files and Directories
{: .attack-line}

Day four involved navigating a Linux environment using fundamental command-line utilities: moving around with `cd` and `pwd`, finding hidden files with `ls -a`, reading and searching files with `cat` and `grep`, and managing them with `cp`, `mv`, `mkdir` and `chmod`.

Nothing groundbreaking for anyone with existing Linux experience, admittedly, but still an enjoyable little exercise.

No elaborate festive booby traps here, just a terminal and some good old-fashioned fun Linux fundamentals.

### Beyond the room

Command-line proficiency remains a valuable skill across security engineering, incident response and forensic investigations.

Something as simple as identifying hidden files, examining permissions or searching through log files can form part of a much larger investigation.

The basics go a long way in my lab. Watching sign-ins live is, underneath, just following a log file and filtering it:

```bash
tail -f keycloak.log | grep LOGIN_ERROR
```

Everything on the lab's sign-in screen started out as a one-liner like that.

With my ever growing collection of Raspberry Pis, there will be plenty of opportunities to put these skills into practice outside of TryHackMe. Although at this rate, building the home lab may become a hobby in its own right.

## Day 5 – OSINT: He Sees You When You're Posting

If social media existed in 1990, the Home Alone Wet Bandits might have saved themselves a lot of reconnaissance.
{: .movie-line}

ATT&CK: [T1593.001](https://attack.mitre.org/techniques/T1593/001/) Social Media · [T1589](https://attack.mitre.org/techniques/T1589/) Gather Victim Identity Information · [T1591](https://attack.mitre.org/techniques/T1591/) Gather Victim Org Information
{: .attack-line}

The final room of my first week focused on open-source intelligence (OSINT) and the amount of information that can be unintentionally disclosed through publicly available content.

What's really in a photograph?

Potentially quite a lot more than its intended subject.

- House numbers and street signs.
- Travel tickets and boarding passes.
- Documents, whiteboards or handwritten notes in the background.
- Location tags and identifiable landmarks.
- Embedded image metadata, potentially including GPS coordinates.

Even the caption accompanying a photograph can provide useful intelligence. Announcing that you're away on holiday for two weeks, for example, reveals information that extends beyond the photograph itself.

Not quite the sort of Home Alone scenario you'd want to recreate.

### Beyond the room

Whilst this has obvious implications for personal privacy, it is equally relevant to organisational security.

Photographs shared by employees could inadvertently expose internal systems, access badges, office layouts, project names or other sensitive information.

OSINT can also support the reconnaissance phase of targeted social engineering attacks. Individual pieces of information may appear insignificant, but when combined, they can build a surprisingly detailed picture of a person or organisation.

It's a useful reminder to consider not just what we're intentionally sharing, but what else we're revealing in the process.

I practise this on my own blog. The photo at the top of this post started life on my phone, so before it went online I stripped its metadata, location included, and cropped out the packaging (and its barcode) that had sneaked into the background.

## Week 1 – Final Thoughts

An overarching theme from the first week has been the relationship between identity, human behaviour, and security fundamentals.

The topics might initially appear quite different, but they're closely connected:

- Publicly available information can support password guessing and targeted phishing.
- Compromised credentials can provide initial access.
- Excessive privileges can increase the impact of that access.

Understanding these relationships is important when designing effective security controls.

As someone interested in identity security, threat detection, and the human element of cybersecurity, I've enjoyed revisiting these concepts from both an attacker and defender perspective.

Not every learning exercise needs to introduce a new technology or a sophisticated attack technique. There is just as much value in revisiting the fundamentals, regardless of where you are in your cybersecurity career.

The NCSC's Annual Review 2026, published on 3 November, reinforces this point:

> "Most successful attacks continue to exploit familiar weaknesses."

Interestingly, the review identifies that 88% of incidents involving large organisations came from four initial access vectors:

- Exploitation of public-facing applications.
- Phishing.
- Misuse of valid accounts.
- Exploitation of external remote services.

Whilst much of the industry's attention is understandably focused on AI and increasingly sophisticated attack techniques, many of the underlying weaknesses exploited by threat actors remain remarkably familiar.

Knowing how to identify suspicious accounts, recognise social engineering techniques and understand how credentials can be compromised might not sound particularly groundbreaking, but these skills remain highly relevant to modern cyber defence.

In Home Alone, Kevin McCallister demonstrated the value of layered security, although perhaps with some rather unusual compensating controls.
{: .movie-line}

---

*This series documents my personal reflections on TryHackMe's Advent of Cyber 2026, focusing on learning points and defensive applications rather than challenge solutions or flags.*

### Further reading

- [TryHackMe](https://tryhackme.com/)
- [Microsoft – Windows Security Events to Monitor](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor)
- [NCSC – Three Random Words](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words)
- [NCSC – Passkeys Are More Secure Than Traditional Ways to Log In](https://www.ncsc.gov.uk/blogs/passkeys-are-more-secure-than-traditional-ways-to-log-in)
- [NCSC – Annual Review 2026](https://www.ncsc.gov.uk/collection/annual-review-2026)

---
layout: default
title: Forbidden
permalink: /admin/
noindex: true
sitemap: false
---

<section class="blocked" aria-labelledby="blocked-title">
  <div class="blocked-term" aria-hidden="true">
    <p><span class="prompt">$</span> curl -I https://janedoessecurity.com/admin/</p>
    <p class="blocked-err">HTTP/1.1 403 Forbidden</p>
  </div>
  <h1 id="blocked-title">403: wrong network</h1>
  <p>You&rsquo;re coming from VLAN 66, the Outside network. In Doe Corp, admin paths are only reachable from VLAN 1 (Home), so this request stops here.</p>
  <p>Checking <code>robots.txt</code> was a good instinct, though.</p>
  <p class="blocked-links"><a href="{{ '/' | relative_url }}">cd ~</a><a href="{{ '/lab/' | relative_url }}">./lab</a></p>
</section>

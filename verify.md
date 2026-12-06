---
layout: page
title: Verify the volumes
permalink: /verify/
lede: Every floppy on this site, and beside my rack, carries a SHA-256 fingerprint. They're real, and you can check them.
---

Each post here belongs to a volume, one labelled floppy per topic. The short hash on each label, like `sha256:8548…9902`, is the first and last four characters of the SHA-256 of the label text itself.

## Check one by hand

```console
$ echo -n "VOL.01 IDENTITY" | sha256sum
854825994cd793d0cc17737aca7960c0f607494a3ffac6982b1c576b5f739902  -
```

The `-n` matters: without it, `echo` adds a newline and you get a different hash. That's exactly the point of a hash. Change one byte and the whole thing changes.

## Check them all

The label files and a standard checksum file live in [`/volumes/`]({{ '/volumes/SHA256SUMS' | relative_url }}):

```console
$ mkdir volumes && cd volumes
$ curl -sO {{ site.url }}/volumes/SHA256SUMS
$ for f in $(awk '{print $2}' SHA256SUMS); do curl -sO {{ site.url }}/volumes/$f; done
$ sha256sum -c SHA256SUMS
VOL.01-IDENTITY.txt: OK
…
```

## The volumes

| Volume | SHA-256 |
|---|---|
{% for v in site.data.volumes %}| VOL.{{ v.num }} {{ v.name }} | `{{ v.hash }}` |
{% endfor %}

A volume shows on the homepage once it has a post; the rest are reserved.

## What this does and doesn't prove

A matching hash proves the label text hasn't changed since the checksum file was made. On its own it doesn't prove *who* made it: anyone who could change this site could change the checksum file too. That's why software releases sign their checksum files, and it's the next thing I'm adding here.

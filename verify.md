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

## Check who made them

A matching hash only proves the label text hasn't changed since the checksum file was made. It doesn't prove *who* made it: anyone who could change this site could change the checksum file too. So, like a software release, `SHA256SUMS` is signed, with an SSH key I use only for signing.

```console
$ curl -sO {{ site.url }}/volumes/SHA256SUMS.sig
$ curl -sO {{ site.url }}/volumes/allowed_signers
$ ssh-keygen -Y verify -f allowed_signers -I janedoessecurity -n file -s SHA256SUMS.sig < SHA256SUMS
Good "file" signature for janedoessecurity with ED25519 key SHA256:VcUfX4UJhNszlMdbf5Z2I12JRytRiD740HnqeywdDnI
```

`ssh-keygen` comes with OpenSSH, so there's nothing to install.

## Don't just trust this page

The key in [`allowed_signers`]({{ '/volumes/allowed_signers' | relative_url }}) comes from this site, so on its own it has the same problem as the hashes. Check its fingerprint somewhere this site doesn't control:

```console
$ curl -s https://api.github.com/users/janedoessecurity/ssh_signing_keys \
    | grep -o 'ssh-ed25519 [A-Za-z0-9+/=]*' > github_key.pub
$ ssh-keygen -lf github_key.pub
256 SHA256:VcUfX4UJhNszlMdbf5Z2I12JRytRiD740HnqeywdDnI no comment (ED25519)
```

That's the signing key registered on my GitHub account. It should be the same key as the signature above, with fingerprint `SHA256:VcUfX4UJhNszlMdbf5Z2I12JRytRiD740HnqeywdDnI`. If the two ever disagree, trust neither and [tell me](mailto:{{ site.footer-links.email }}).

## Signed commits too

The same key signs every commit to this site's source, so GitHub shows them as **Verified**. Anything committed before 6 December 2026 predates the key and isn't signed.

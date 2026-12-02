# janedoessecurity.com

Personal cybersecurity blog built with Jekyll and hosted on GitHub Pages.

Written by Jane, documenting the journey along the way.

## Writing posts

- Front matter: `title`, `date`, `tags`, and an optional `description` (one or two full sentences) used on the homepage card and in link previews. `pinned: true` puts a post under "Start here".
- Tag a post `doe-corp` and it joins the lab's build log at `/lab/` and gets the Doe Corp note at the end.
- Terminal commands: use a ` ```console ` block with `$ ` prompts. The prompt shows in green and the block gets a small "terminal" label.
- Callouts: put `{: .callout}` on the line straight after a paragraph or blockquote. Add `.callout-terminal` for a green, status-style note.
- Wide diagrams: add `{: .diagram-wide}` after the image.
- Update `updated:` and the status lines in `lab.md` as the build moves on.
- `.well-known/security.txt` expires on 2027-11-30: renew the `Expires:` date before then (keep it under a year ahead).

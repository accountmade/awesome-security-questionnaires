# Contributing

Thanks for helping build the canonical list for the **answerer's side** of security
questionnaires.

## What belongs here

Resources that help a vendor/seller **answer** a security questionnaire: frameworks
and question banks, response tools, trust-center tooling, templates, guides, and
communities. If a resource is built for the *buyer/reviewer* (third-party risk
management, sending assessments out), it belongs on an assessor-side list, not this
one.

## Guidelines

- One entry per line: `- [Name](https://url) - Neutral one-line description.`
- The link must resolve and point to the primary source (official page, not an SEO
  reblog).
- Descriptions are neutral and factual — no "best", "leading", "#1", or marketing
  adjectives.
- Keep entries in the most specific category. Add a new category only if several
  entries need it.
- No duplicate entries across categories.
- Commercial tools are welcome, listed honestly among peers — not ranked, not puffed.

## How to submit

1. Fork the repo.
2. Edit `entries.json` (the source of truth), then run `node build-list.mjs` to
   regenerate `readme.md`. Commit both.
3. Open a pull request describing the resource and why it fits the answerer's side.

Entries that read as self-promotion, or that can't be verified as live, will be
declined.

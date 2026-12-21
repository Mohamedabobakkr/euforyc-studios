# Euforyc

euforyc.co.uk, a live site. Next.js (App Router), TypeScript, on Vercel. A push to `main` is a production release.
`app/(main)` is the studio, `app/(sips)` the café and `app/(skin)` the skin studio.

This repo is public on GitHub, so nothing private goes in it: no keys, customer details, sales figures or drafts.

## Checks

```bash
bash tools/check.sh          # types and unit tests
bash tools/check.sh --full   # plus a build; what GitHub runs
```

Scripts go in `tools/`, because `/scripts/` is git-ignored here.

## Easy to get wrong

- Keep the existing structure and design. Suggest visible changes first; Mohamed decides before they are built.
- Most visitors are on a phone, so look at mobile first.
- Momence is the real booking system. Read from it only.

## Git

Work on a branch, open a pull request and stop there: Mohamed looks at it and merges. Force pushes, hard resets,
rebases, merges and deletions are blocked in `.claude/settings.json`, because lost work on a live site can't be got back.

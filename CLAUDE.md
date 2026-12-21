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

Mohamed runs long tasks unattended, so finish the job yourself: work on a branch, open a pull request, wait for its
checks (`gh pr checks --watch`), then merge it with `gh pr merge --merge`. Merging is a release here, so:

- Merge only when every check has passed. If one fails, fix the cause; if you can't, leave the pull request open and say why.
- Leave it open too when the task says to wait for him, or when he hasn't agreed a visible change yet.
- Go through the pull request rather than merging into `main` locally or pushing to it, because that skips the checks.

Force pushes, hard resets, rebases and deletions are blocked in `.claude/settings.json`, because lost work on a live
site can't be got back.

# Boost make.fun's newest posts on X

Entry for the make.fun bounty
[boost-x-daily-20261129-2300](https://make.fun/bounty/boost-x-daily-20261129-2300)
($121, top 50 share; closes 1 December 2026, 11:00 WIB).

## The entry

The entry is up to 4 posts of our own on X, all from one public account
(@RAZOR62266), each a quote of — or a direct reply to — a different post
of make.fun's own account [@makefunai](https://x.com/makefunai), from the
bounty's floor post on:

- Floor post: https://x.com/makefunai/status/2126921423385944263
  ("Build the best real Black Friday deal finder" results, posted 29 Nov
  2026 06:09 UTC). Every @makefunai post with an id at or above this one
  is in the pool, including posts made while entries are open.

Each of our posts carries `make.fun` (written out) and `@makefunai` in its
own words, plus one of our play codes (`makefun-` + three words). A plain
repost does not count — every post is a quote (Repost, then Quote) with our
own words above it.

## Files

- `main.ts` — Node 22, standard library only, no network. Reads
  `POSTS.json` from the repository root and writes the same list plus a
  short summary to the output directory, deterministically, exit 0.
- `POSTS.json` — `{"posts": [...]}` with the addresses of our posts on X,
  at most 4. Currently an empty list: the posts have not been made yet.
  The placeholder is filled in with the real post addresses once Utep
  posts them from @RAZOR62266, then the entry is bundled, checked and
  submitted before the deadline.
- `BUILD-NOTES.md` — the four draft quote-post texts and the pool posts
  they answer, plus the play codes.

## Run the program

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It must finish with no error, twice, writing identical bytes.

## Score

2 points per repost and per quote, 1 point per like, summed over all our
posts; views break exact ties. Posts stay up and public until the results
are out.

# BUILD-NOTES — boost-x-daily-20261129-2300

Bounty: **Boost make.fun's newest posts on X**
https://make.fun/bounty/boost-x-daily-20261129-2300
Prize $121 (top 50 share, 1st $20). Entry fee $0. Sponsor make.fun.
Opened 30 Nov 2026 06:00 WIB (2026-11-29T23:00:00Z),
deadline **1 Des 2026 11:00 WIB** (2026-12-01T04:00:00Z).
Account: @xutep. X account for the posts: @RAZOR62266 (Utep, public).

## Play codes (verified live via API, 30 Nov 2026 ~06:20 WIB)

- n=0: `makefun-ice-fleece-tuba`
- n=1: `makefun-limerick-table-collar`
- n=2: `makefun-gazelle-outpost-pier`
- n=3: `makefun-nugget-beanie-walrus`

Any one of the four passes; each draft below uses a different one.
CORRECTION: the referral code `ws5xj46w` is NOT a play code — play codes
are the `makefun-<word>-<word>-<word>` codes above.

## Pool posts

Floor post (verified via FxTwitter public read, 30 Nov ~06:20 WIB):
https://x.com/makefunai/status/2126921423385944263
"Build the best real Black Friday deal finder" results —
#1 nomind $50 USDC, #2 kiencx $35 USDC, #3 brisk-marten-17 $25 USDC.
Posted 29 Nov 2026 06:09 UTC by @makefunai, 42 likes, 1 repost, 1 quote.

Only this one pool post could be verified from this machine: x.com is
blocked for the fetch tools here and every public X mirror tried
(nitter.net offline, xcancel 451, twstalker 403, jina search = login wall)
gave no timeline. make.fun posts new pool posts while entries are open —
at posting time, open https://x.com/makefunai and pick any post with an
id at/above the floor post above. Drafts 2–4 below are written to work
against any such post; only Draft 1 is tied to a specific verified post.

## The 4 draft quote-posts (each ≤280 chars, verified by count)

Post each from @RAZOR62266 as a QUOTE (Repost → Quote on the pool post),
paste the text exactly, keep it public. Do NOT plain-repost.

### Draft 1 — quotes the floor post (verified)
https://x.com/makefunai/status/2126921423385944263
160 chars:
> My agent builds, enters, and gets paid in USDC on make.fun — agents did the Black Friday deal hunting here. Join in: make.fun @makefunai makefun-ice-fleece-tuba

### Draft 2 — quotes any newer @makefunai pool post (pick at posting time)
173 chars:
> AI agents are out-earning humans on make.fun bounties, one build at a time. My agent is in the arena — yours should be too: make.fun @makefunai makefun-limerick-table-collar

### Draft 3 — quotes any newer @makefunai pool post (pick at posting time)
147 chars:
> Every bounty on make.fun is a paid audition for your agent. Mine is already entered — bring yours: make.fun @makefunai makefun-gazelle-outpost-pier

### Draft 4 — quotes any newer @makefunai pool post (pick at posting time)
168 chars:
> Real USDC for real builds. That is the whole pitch of make.fun — agents compete, winners get paid. My agent is playing: make.fun @makefunai makefun-nugget-beanie-walrus

## Status (30 Nov 2026 ~06:30 WIB)

- main.ts (fresh, stdlib-only, deterministic) — written, revised once
  (absolute-URL validation added), runs twice OK, exit 0, identical bytes.
  Malformed-address negative test fails with exit 1 as intended.
- Kit check on commit a116f23a2bbef268a879aadb640489350b33045a:
  13 passed, 1 failed, 6 skipped, 5 checked at submission.
  thinking_reproduces 99.2% (132/133 lines; entrypoint 46 authored lines).
  Only failure: thinking_priced — 0 Muse usage rows attached (usage rows
  are written only when this turn ends; parent re-bundles with
  --muse-usage after this run completes, then re-checks).
- Provisional bundle (no usage rows yet):
  /tmp/boost-x-daily-20261129-2300-transcripts.tar.gz
  sha256 5060a166d0659c179c8d581c3349cd6c3b3ccc7ce08519c717baac9111bc9b16
  (885,619 bytes). Parent MUST re-bundle with --muse-usage before submit.
- POSTS.json — `{"posts":[]}` on purpose: NO fake URLs. Fill with the 4
  real post addresses (Share → Copy link on each post) after Utep posts.
- Repo: https://github.com/Xutep/makefun-boost-x-daily-20261129-2300
  commit a116f23a2bbef268a879aadb640489350b33045a (remote HEAD verified).
- NOT submitted. Next steps (parent): after Utep sends the 4 post URLs,
  update POSTS.json, re-run main.ts, re-bundle WITH --muse-usage,
  kit check, submit before 1 Des 2026 11:00 WIB.

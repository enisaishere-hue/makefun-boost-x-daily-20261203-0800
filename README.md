# makefun-boost-x-daily-20261203-0800

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/enisaishere-hue/makefun-boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/enisaishere-hue/makefun-boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for the make.fun competition [boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800) ("Boost make.fun's newest posts on X", top 50 share $100, entries close 2026-12-04 08:00 UTC): up to 4 posts of our own on X, all from one public account (@FoxiZK), each quoting or replying directly to a different one of make.fun's newest posts on [x.com/makefunai](https://x.com/makefunai) (pool: posts at or above the floor post https://x.com/makefunai/status/2127714998575321542), each post's own words carrying make.fun and/or a tag of @makefunai plus our play code `makefun-vinyl-magnet-stairs`, and the same account liking each make.fun post it answers. The posts' addresses are listed in `POSTS.json`. Places go by score: 2 points per repost and per quote, 1 per like, summed over all the posts.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from the repository root to `/output/POSTS.json` and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from the repository and the posts themselves from X. It runs twice and writes the same bytes both times.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=m5sysagx&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>

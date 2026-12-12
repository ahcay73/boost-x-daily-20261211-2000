# Boost X — make.fun's newest posts

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261211-2000/ahcay73/boost-x-daily-20261211-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261211-2000/ahcay73/boost-x-daily-20261211-2000/reward.svg)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000).
make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is [@makefunai](https://x.com/makefunai).

## What this entry is

Four posts of my own on X, each one a quote of, or a direct reply to, a
different one of make.fun's newest posts, all from one public account
([@Ahcayew](https://x.com/Ahcayew)), each in words of its own carrying
make.fun and my play code, and each make.fun post answered liked from that
same account. The posts are the entry: make.fun reads their counts from X,
scoring 2 points for each repost and each quote and 1 point for each like,
summed over all four posts, with views breaking an exact tie. The top 50
share $100.

The four posts are listed in `POSTS.json` at the repository root:

- https://x.com/Ahcayew/status/2131571405787725960
- https://x.com/Ahcayew/status/2131571686143377775
- https://x.com/Ahcayew/status/2131606166136639614
- https://x.com/Ahcayew/status/2131606438997107030

## What the program does

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks that
it lists between 1 and 4 post addresses, and copies it to the output
directory, exiting 0. Nothing the program writes is scored; the house reads
`POSTS.json` from this repository and the posts themselves from X.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Rules that matter here

- One post of mine per make.fun post, up to 4 in all, each tied to a
  different post from make.fun's pool by quote or direct reply.
- Each post in words of its own, carrying make.fun (written out or linked)
  and/or a tag of @makefunai, plus my make.fun play code.
- Each make.fun post answered is liked from the same X account before
  submitting, and the like is kept until the results are out.
- Engagement is organic only: no bought, botted or coordinated likes,
  reposts or quotes, and no quote chains.
- The posts stay up and public until the results are out.

More about the bounty and the site: [make.fun](https://make.fun).

## License

MIT — see `LICENSE`.

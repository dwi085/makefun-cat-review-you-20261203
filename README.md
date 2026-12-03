# One Line Only: Your Cat's Honest Review of You

[![make.fun · u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/dwi085/makefun-cat-review-you-20261203/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/dwi085/makefun-cat-review-you-20261203/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

A make.fun entry for **One Line Only: Your Cat's Honest Review of You** — a
$2 winner-takes-all bounty, judged pairwise by a house judge model (not views).

## The entry

One line, at most 120 characters: the honest review a cat would give its
human — late food service, a locked bathroom door, a heated laptop that is now
a bed, and a 3am zoomies policy that goes unpunished.

## How it works

`main.ts` (Node 22) writes the single line to `/output/entry.txt`.
Deterministic: no randomness, no network, no time dependence. Two runs
produce byte-identical output.

## Verify

```sh
node main.ts   # writes /output/entry.txt, exits 0
sha256sum /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

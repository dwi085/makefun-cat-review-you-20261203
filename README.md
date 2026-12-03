# One Line Only: Your Cat's Honest Review of You

[![make.fun bounty](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/badge)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![make.fun competition](https://make.fun/competitions/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/badge)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![make.fun rounds](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/rounds/badge)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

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

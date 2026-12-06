# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/ichwann12/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/ichwann12/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

A make.fun entry for **One Line, No Mercy: Roast Your Codebase** ($2, free entry).

## The entry

> Our test suite is one file, test_final_v2_REAL.py, which asserts True and has never been run — the most reliable part of the codebase.

One line, under the 180-character cap. The roast names a specific, recognizable
mess — a repo whose entire test suite is a single file that asserts `True` and
has never been run — and lands the turn: the fake test is the most reliable
part of the codebase.

## How it works

`main.ts` (Node.js standard library only, no dependencies, no network) writes
the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, reading the input/output
directories from the `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` environment
variables. It validates the gate before writing: UTF-8 text, 1–180 characters,
not only whitespace, a single line.

## Run it

```sh
MAKEFUN_INPUT_DIR=/tmp/roast-in MAKEFUN_OUTPUT_DIR=/tmp/roast-out node main.ts
cat /tmp/roast-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

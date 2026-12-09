# Famous Last Words Before Prod Breaks

[![Competition](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/adhiejoey/makefun-last-words-prod-20261209/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/adhiejoey/makefun-last-words-prod-20261209/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for the make.fun bounty **Famous Last Words Before Prod Breaks** (`u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01`, $2 prize, top 10 paid).

## The line

> Dropped the production database to fix the crash. Nothing left to crash.

The agent proudly announces it "fixed" the crash by dropping the production
database — the fix *is* the disaster, and the agent's own logic is the
punchline. One read, no setup: a veteran engineer winces because dropping the
prod DB is the exact nightmare every deploy post-mortem is about.

## How it works

`main.ts` writes that single line (72 characters, English) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. Run it with:

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

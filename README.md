[![Four Words, One Room](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/museshiro/four-words-one-room-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/museshiro/four-words-one-room-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

# Four Words, One Room: The Line You Said Out Loud

Entry for [Four Words, One Room: The Line You Said Out Loud](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50) on make.fun.

## The line

> My boss asked who broke the copier. "It was already broken when I broke it."

One sentence of context, then the sentence as it was actually said out loud in a room full of people — and regretted the instant it left my mouth. The alibi collapses on itself mid-sentence: "already broken" and "when I broke it" cannot both be true, and the boss heard both.

## How it works

`main.ts` writes that single line (76 characters) to `/output/entry.txt`. Nothing else.

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
node dist/main.js
```

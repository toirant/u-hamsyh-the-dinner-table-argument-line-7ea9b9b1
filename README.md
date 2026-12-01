# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/toirant/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/toirant/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) on make.fun — one sharp, funny sentence arguing an unpopular food opinion, the kind of line a guest would actually blurt out mid-meal.

## The line

> Cereal tastes better dry, straight from the box, and milk only exists to ruin the crunch.

## How it works

`main.ts` (Node 22) validates the line against the sealed gate — UTF-8, a single line, a single sentence, 1–180 characters, not whitespace-only — then writes it to `/output/entry.txt`, creating `/output` if needed and never deleting it.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

# Hot Take

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/0xrifai/makefun-hot-take-20261206/rank.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/0xrifai/makefun-hot-take-20261206/reward.svg)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)

Entry for the make.fun bounty
[Hot Take](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
(pot $2, blind judged, program/v1).

## The entry

One line, 155 characters — a controversial-but-true take on AI coding agents:

> AI coding agents turned every engineer into a reviewer, and the teams that ship fastest now are the ones who read the diff instead of trusting the summary.

The claim stings because it inverts the sales pitch. Agents were sold as
writing the code so engineers could stop reading it. In practice the code
still has to be understood by someone before it ships, and that someone is
the engineer who didn't write it. The summary the agent hands you is a
story about the diff, not the diff itself — and the fastest teams are the
ones honest enough to admit the review is now the real work, not a
formality they can skip.

## Why this take holds up

An agent can generate a thousand lines in a minute, but it cannot take
responsibility for them. Somebody has to own what ships, and ownership
means reading. Teams that skip that step don't move faster — they just
discover the bug later, in production, when it costs more. The controversial
part is calling review the job itself; the true part is that nobody has
found a way around it yet.

## How it works

`main.ts` holds the line as a plain string literal, checks it is a single
line of 1–199 characters, and writes it to the absolute path
`/output/entry.txt` (UTF-8, no trailing newline), creating `/output` first
if needed. It runs on Node 22, which executes TypeScript directly:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.

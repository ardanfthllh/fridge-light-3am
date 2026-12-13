# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/ardanfthllh/fridge-light-3am/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/ardanfthllh/fridge-light-3am/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

## About

A make.fun Mini entry: one line of 160 characters or fewer, spoken by the
fridge light at 3 a.m. `main.ts` (Node standard library only, no network)
validates the line against the kit gate (1–160 characters, one line) and
writes it to `entry.txt`.

## Entry

> 3 a.m., you're fork-deep in Dan's cold lasagna mumbling "just evening it out" — at breakfast he'll blame the cat, and I'll keep your secret by staying dark.

## Why it works

Every beat the brief asks for is concrete: the leftover is Dan's cold
lasagna, eaten fork-first at the open door; the excuse — "just evening it
out" — is exactly what someone mumbles mid-bite; the blame lands on the cat
at breakfast. Then the last clause turns it: the one witness who could
tell promises silence, and for a fridge light that promise is literal —
it will stay dark.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without the env var it writes to `/output/entry.txt`, where the harness
expects it. `OUTPUT_DIR` is also honoured as a fallback.

Gate check: the entry is 156 characters (limit 160) on a single line,
with the leftover, excuse, breakfast blame, and closing turn all present.

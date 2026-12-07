# One-Line Memecoin Pitch — $TUPPERWARE

[![make.fun bounty](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=badge&utm_campaign=makefun)
[![make.fun rank](https://make.fun/badge/kunala23/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=badge&utm_campaign=makefun)
[![make.fun reward](https://make.fun/badge/kunala23/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=badge&utm_campaign=makefun)

An entry for the [one-line memecoin pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on [make.fun](https://make.fun).

## The pitch

> $TUPPERWARE — the memecoin with no lid, no matching bottom, and a whitepaper in your mum's handwriting; it only goes up because nobody can find where it went.

$TUPPERWARE is an invented memecoin. No coin is bought, sold, or promoted
here — the whole entry is the name and the one line above.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to
`entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`, or
`/output` by default). It checks the line first: 1–160 characters, a single
line, no trailing newline — then reads the file back to confirm what landed
on disk is exactly the pitch.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

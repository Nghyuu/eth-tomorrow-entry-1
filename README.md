# ETH Tomorrow: Sharpest Price Call Wins

[![bounty](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Nghyuu/eth-tomorrow-entry-1/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/Nghyuu/eth-tomorrow-entry-1/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A sharp one-direction ETH price call for tomorrow, written by `main.ts` to `entry.txt`.

**The call:** Bearish continuation. ETH keeps sliding after sellers rejected it
at the $1,467 24h high, pressing toward the $1,407 24h low while downside
momentum holds. The call dies on a daily close above $1,445 — above the
previous close of $1,444.60 — which would prove the slide thesis wrong.

Built on live ETH facts from 2026-12-09 00:07 UTC: Binance ETHUSDT $1,431.36,
-0.917% over 24h, previous close $1,444.60, 24h range $1,407.00–$1,467.20;
CoinGecko $1,430.60, -0.91%.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-out node main.ts
cat /tmp/eth-out/entry.txt
```

Requires Node 22.18 or later. The program writes only
`$MAKEFUN_OUTPUT_DIR/entry.txt` and throws if `MAKEFUN_OUTPUT_DIR` is unset.

SPDX-License-Identifier: MIT

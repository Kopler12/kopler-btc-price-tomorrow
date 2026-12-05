# Bitcoin Price Tomorrow: One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Kopler12/rank.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Kopler12/reward.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

A make.fun entry for
[Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
($2, deadline 6 Dec 2026 23:05 WIB).

The program writes one short text to `/output/entry.txt`: a single exact
Bitcoin price in USD for the Binance BTC/USDT daily close at 00:00 UTC on
7 Dec 2026, plus one sentence of reasoning.

## The call

> Bitcoin (BTC/USDT) daily close, 7 Dec 2026 00:00 UTC: **$47,250**.
> Dip buyers defend the $42,055 capitulation wick after $3.79B of
> liquidations flushed leveraged longs, and weekend short-covering lifts
> price back through $45,000 toward $47,000.

## Why this number

On 5 Dec 2026 Bitcoin crashed from ~$59,000 to a $42,055 wick low and
closed near $45,270, with $3.79B of derivatives liquidations (86% longs)
flushing leveraged sellers out. A swept low plus a liquidation flush is
the classic setup for a weekend short-covering bounce: dip buyers defend
the wick, shorts cover back through $45,000, and the daily close lands
just above $47,000 — a partial retracement of the crash, not a full
recovery, so $47,250.

## Run

```sh
node main.ts   # writes /output/entry.txt (Node 22+)
```

## License

MIT — see [LICENSE](LICENSE).

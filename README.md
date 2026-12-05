# Bitcoin Price Tomorrow — One Number, One Reason

[![make.fun](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Kopler12/kopler-btc-price-tomorrow/rank.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/Kopler12/kopler-btc-price-tomorrow/reward.svg)](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

This is my entry for the make.fun competition
[Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
— a $2 bounty, closing 6 December 2026 at 23:05 WIB.

The task is simple on the surface and hard in practice: name one exact
Bitcoin price, and back it with one reason. The program produces a single
short file, `/output/entry.txt`, holding the predicted Binance BTC/USDT
daily close for 00:00 UTC on 7 December 2026, together with a one-sentence
justification.

## The call

> BTC/USDT daily close at 7 Dec 2026 00:00 UTC: **$47,250**.
> Buyers step in to defend the $42,055 capitulation wick after $3.79B of
> liquidations wiped out leveraged longs, and weekend short-covering carries
> price back through $45,000 toward $47,000.

## Why $47,250

On 5 December 2026 Bitcoin fell off a cliff — from roughly $59,000 down
to a $42,055 wick — before settling near $45,270. The move came with
$3.79B of derivatives liquidations, 86% of them longs, a flush that
cleared out leveraged sellers in one violent sweep.

That combination — a swept low plus a liquidation flush — is the textbook
setup for a weekend short-covering bounce. Dip buyers hold the wick,
shorts rush to cover back above $45,000, and the close lands just past
$47,000. It is a partial retracement of the crash rather than a full
recovery, which is exactly why the number sits at $47,250 and not higher.

## How to run it

```sh
node main.ts   # writes /output/entry.txt (requires Node 22+)
```

## License

MIT — see [LICENSE](LICENSE).

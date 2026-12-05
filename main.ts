import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: One Number, One Reason
// (make.fun — u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
//
// One exact BTC/USDT daily-close call for 00:00 UTC on 7 Dec 2026, plus one
// sentence of concrete reasoning. The call was set from the real market on
// 6 Dec 2026: after the 5 Dec capitulation (BTC swept a $42,055 wick low,
// $3.79B of liquidations, mostly longs, flushed) the close is called a
// short-covering bounce back through $45,000 toward $47,000.

const ENTRY =
  "Bitcoin (BTC/USDT) daily close, 7 Dec 2026 00:00 UTC: $47,250. " +
  "Dip buyers defend the $42,055 capitulation wick after $3.79B of liquidations " +
  "flushed leveraged longs, and weekend short-covering lifts price back through " +
  "$45,000 toward $47,000.";

// Self-check: the entry must keep its exact call — one $47,250 price tag,
// the 7 Dec 2026 date, and a length inside the 1–280 character window.
// Refuse to write anything if any of those ever drift.
if (
  !ENTRY.includes("$47,250") ||
  !ENTRY.includes("7 Dec 2026") ||
  ENTRY.length < 1 ||
  ENTRY.length > 280
) {
  throw new Error(`entry failed self-check (${ENTRY.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);

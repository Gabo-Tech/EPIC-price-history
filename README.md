# Epic Cash, along the price line

A static, seven-language timeline of Epic Cash (EPIC): the price as a line, the
days the network changed as dots. No build step — open `files/index.html`.

Published at https://gabo-tech.github.io/EPIC-price-history/

## What is here

- `files/index.html` — the page, its meta tags and the share card.
- `files/price-data.js` — daily closes in USD, 12 April 2020 to the last close
  (`window.EPIC_START_DAY`, flat `[day, usd]` pairs in `window.EPIC_SERIES`).
  Source: CoinMarketCap daily historical quotes.
- `files/app.js` — events, chart, scroll rail, reader, live price, share, embed.
- `files/i18n.js` + `files/locales/*.js` — English source of truth and six
  translations (es, pt, de, nl, it, ca).
- `files/styles.css` — the whole design, dark by default.
- `.github/workflows/pages.yml` — seeds `files/` from the pinned IPFS snapshot on
  its first run, then publishes the site to GitHub Pages on every push.

## Keeping it current

`price-data.js` stops on the day it was built. On load the page asks CoinGecko
for the last 45 daily closes of `epic-cash` and appends anything newer, so the
line ends on the latest close without a rebuild.

## Embedding

Any page can hold the chart with `?embed=1`. Inside a frame the page drops to
the chart, the rail and the event card, and fits whatever height the frame
gives it.

```html
<iframe src="https://gabo-tech.github.io/EPIC-price-history/?embed=1"
        width="100%" height="420" style="border:0" loading="lazy"
        title="Epic Cash price timeline"></iframe>
```

Add `&lang=es` (or `ca`, `de`, `it`, `nl`, `pt`) for another language.

## Sources

Daily closes: CoinMarketCap. Events: the Epic Cash whitepaper and emission
table, `EpicCash/epic-supply`, the GitHub release notes for 2.15.0 and 3.4.0,
BitMart and CoinEx listing notices, the September 2025 TradeOgre seizure, and
the 2026 whitepaper. Not investment advice.

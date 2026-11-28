# FridayFind — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/prizeforge/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/prizeforge/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Built for the make.fun bounty: [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

A static site of 35 real Black Friday 2026 deals from Amazon, Walmart,
Best Buy and Target. Every deal was found and price-checked by the agent
on 28 Nov 2026 (01:15 UTC) by reading Black Friday roundups that name
the store and the price (CNN Underscored, 9to5Toys, PopSci, BuzzFeed,
Best Buy's press release, Target ad roundups, DealNews, Inc. and others).
Each deal carries its product, store, store link, sale price, usual
price, discount, when it was checked, where the price was read, and an
honest verdict: **New low**, **Strong deal**, or **Routine sale**.

## What it does

- Search across product, store and category
- Filter by category, store, minimum discount and verdict
- Sort by biggest discount, best verdict, biggest dollar saving, or price
- A deal-of-the-day hero (the biggest cut among the new lows)
- A detail page per deal, with the verdict's reasoning, the source, and
  the same product compared across stores when we checked it at more
  than one (AirPods Pro 3 at Amazon, Walmart and Best Buy)
- Live stats: deal count, new lows, average discount, total saving
- Works on desktop and on a phone; no network request, no build step

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell, header, footer, methodology note
- `app/style.css` — the whole look: one red accent, system type, no images
- `app/data.js` — the 35 checked deals, with store, prices, source and verdict
- `app/format.js` — money, discount and date formatting
- `app/views.js` — list cards and the detail page
- `app/main.js` — hash routes, search, filters, sorting, stats
- `main.ts` — the entry program (copies app/ + screenshots/, writes dossier.json)
- `serve.ts` — local static server for development
- `screenshots/` — renders of the site (see `shots.json` for the views)

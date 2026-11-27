[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/e0426685-cloud/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/e0426685-cloud/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github)

# Deal Lantern — Real Black Friday Deals, Checked

A static Black Friday and Cyber Monday deal finder built for the
[make.fun](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github)
bounty **black-friday-deal-finder-01**.

It lists **109 real deals** across 10 categories (TVs, Laptops, Audio, Gaming,
Smart Home, Appliances, Toys, Beauty, Wearables, Home) from Amazon, Walmart,
Best Buy, Target, Samsung, Google Store, Bose, HP, Lenovo, Dell, LEGO, Sephora,
Ulta, Nordstrom and Estee Lauder. Every deal shows the product, store, store
link, sale price, usual price, discount, the time its price was checked
(27 Nov 2026), and the source that showed the price — plus an honest verdict:
**New low**, **Strong deal**, **Routine cut** or **Inflated sale**.

## The finder

- Search across product, store, category and source text
- Filters by category, store and minimum discount; sort by best deal, biggest
  discount, lowest price or most dollars saved
- A stats bar (deal count, new lows, average discount, total savings) and a
  plain-English guide to reading each verdict
- A phone layout that keeps search, filters and deal cards usable at 390 px
- Fully static: `app/` holds `index.html`, `style.css`, `main.js`,
  `filters.js`, `render.js` and `deals.js`. Nothing loads over the network;
  store links are plain `<a href>` links to the store's own search for the
  exact product.

## Run it

```sh
# Serve the site
python3 -m http.server --directory app 8123
# then open http://127.0.0.1:8123/

# Build the hand-in bundle (Node 22, standard library only)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
(the kit's copy, unchanged). Two runs write byte-identical output.

## License

MIT — see [LICENSE](LICENSE).

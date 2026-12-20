# Public company data v1

`v1/companies.public.json` is the versioned, public snapshot for the 29 home companies. `schemaVersion` describes the shape; `dataVersion` identifies this release. Companies are keyed by uppercase ticker, including `BRK.B`. Each entry has a stable site `id`, bilingual `zh` and `en` copy with English field names, and the existing recipe fields (period, parts, weights, receipts, risks and valuation copy where available). No paid content belongs in this file.

## Read in the web site or App

```js
const response = await fetch(new URL('data/v1/companies.public.json', siteRoot), {cache:'no-cache'});
if (!response.ok) throw new Error(`Company data: ${response.status}`);
const { schemaVersion, companies } = await response.json();
if (schemaVersion !== 1) throw new Error('Unsupported company data schema');
const apple = companies['AAPL'];
console.log(apple.en.tags, apple.recipe.parts);
```

Set `siteRoot` to the site base URL including the trailing slash. The website resolves this URL relative to `card-data.js`. The home feed, company cards, following list and comparison use this snapshot. On a failed fetch the site tries the last validated local copy and offers a retry if none is available. The three additional comparison-only companies still use `brews.js`. Market quotes and earnings calendars are separate feeds.

The App can use https://raw.githubusercontent.com/Gingermay-Beginner/SugarShare-site/main/data/v1/companies.public.json and bundle a last-known-good snapshot. Index by ticker, keep the stable `id` for navigation, read two tags per language, and use the original percentages for labels. Recipe weights are for drawing only. UNH uses the v1 legacy recipe with `shares` and `recipe` instead of `parts`.

The optional `recipe.receiptTag` is a short label above the receipt note, in the same language order as `recipe.note`. For example, `["高留存印钞机", ""]` displays only in Chinese. Omit the field or leave a language blank to hide the label. This is independent of the two front-card tags.

## Update

Edit the two card CSVs for copy or `v1/recipes.json` for recipe facts. Update the vessel mapping mirror for name changes. Increment `dataVersion` in the builder on release. Run the following from the repository root and commit the resulting public JSON with its sources.

```sh
python3 scripts/audit-micro-conclusions.py
python3 scripts/build-public-data.py
python3 scripts/build-public-data.py --check
python3 scripts/validate-public-data.py
node tests/brew-consistency.cjs
```

The GitHub workflow runs the importer in check mode and validates the public cards and vessel CSV mirror on pull requests. Publish the reviewed JSON as a versioned static asset after merge. A financial report update should revise recipe facts and period together, record primary filing references and an as-of date, and verify the home, detail and comparison views against the same snapshot. The App can cache by `dataVersion` and retain the last validated version offline. Store paid articles or entitlements in a separately controlled location and endpoint.

`status` is `approved` for the 29 supplied cards. `vessel_type` is assigned from `v1/vessel_types.json`, the sole enum and ticker mapping source. The companion schema and BOM CSV support validation and manual review. The importer rejects missing, duplicate or unknown vessel assignments; it never derives a type from a nickname.

Chinese `micro_conclusion` copy is audited by `scripts/audit-micro-conclusions.py` before export and in PR validation. Its blacklist and overlap checks catch likely jargon; editors still review clarity and whether each sentence describes the business outcome rather than repeating the revenue mechanism.

`v1/receipt_backdrops.csv` owns the six receipt backdrop categories, the short receipt tags and the bilingual receipt lines. The generated `receipt_backdrop` object is available to web and App clients. The receipt UI displays `short_tag` and `note`; `bucket` is taxonomy data. Keep the numeric receipt and its original recipe note in `recipes.json`. The CSV micro conclusion column is reference context and does not overwrite the front card copy.

`v1/receipt_badges.csv` is the editable source for exactly two receipt badges per language. The generated `receipt_backdrop.badges.zh/en` arrays preserve their order. Receipt notes remain sourced from `receipt_backdrops.csv`; changing badges does not alter the sentence or numeric receipt.

`v1/reading_notes.csv` supplies four bilingual fields per ticker in `reading_notes.zh` and `reading_notes.en`. Show `risk` and `distortion` under 饮用须知 (Before You Sip), then `growth` and `balance` under 风味因子 (Flavor Factor). These follow the receipt and sweetness sections. Keep dedicated earnings previews separate.

## Following · 财报前先看什么

Regular cards reuse the detail page’s two Flavor Factor rows. Hide missing
or expired dates. Preheat starts 14 calendar days before the first date of the confirmed or
estimated window and runs through its last day, in Beijing time. Only the
local Devbox can override this for previews. During
preheat the bell and two earnings questions replace the regular rows.
A published review with a local article URL takes priority. Supply optional
bilingual highlights in `review.summary.zh` and `review.summary.en`.
Never infer publication from the scheduled date.

Each preheat card shows two editorial questions in both languages. Each item is
`[[zhTitle, zhQuestion], [enTitle, enQuestion]]`. Use a short metric title
and one plain question. Do not infer a title by splitting prose.
Maintain the first two items in `v1/recipes.json` under `recipe.watch`.
UNH keeps its legacy string for v1 readers and uses `recipe.watch_items`
for structured copy. Additional companies outside the snapshot use
`watchItems` in `brews.js`. The site normalizes these to `brews[id].watchItems`.
During preheat, the first two signals in `earnings-prep.js` take priority.
Calendar dates and their sources come separately from `earnings-follow-data.js`.
Run `node tests/following.cjs` after rebuilding the public snapshot.

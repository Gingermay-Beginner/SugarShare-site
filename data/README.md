# Public company data v1

`v1/companies.public.json` is the versioned, public snapshot for the 29 home companies. `schemaVersion` describes the shape; `dataVersion` identifies this release. Companies are keyed by uppercase ticker, including `BRK.B`. Each entry has a stable site `id`, bilingual `zh` and `en` copy with English field names, and the existing recipe fields (period, parts, weights, receipts, risks and valuation copy where available). No paid content belongs in this file.

## Read in the web site or App

```js
const response = await fetch('/data/v1/companies.public.json');
if (!response.ok) throw new Error(`Company data: ${response.status}`);
const { schemaVersion, companies } = await response.json();
if (schemaVersion !== 1) throw new Error('Unsupported company data schema');
const apple = companies['AAPL'];
console.log(apple.en.tags, apple.recipe.parts);
```

The existing UI still reads `brews.js`; this file is a parallel public contract for web and App integration. Before switching the UI, map its current `menu29` and `brews` readers to this contract and compare rendered home, detail and comparison pages.

## Update

Run `python3 scripts/build-public-data.py <zh-csv> <en-csv>` from the repository root. Omit arguments to use the committed `data/v1/cards_zh.csv` and `cards_en.csv`. Run with `--check` to verify the committed JSON is current. The script joins by ticker, rejects duplicate or missing ticker rows and incomplete copy, requires exactly two tags in each language, and checks the 29 CSV tickers against the current brew source. Review the JSON diff and increment `dataVersion` for a release. Keep `brews.js` and the CSVs aligned until the UI reads the JSON directly.

The GitHub workflow runs the importer in check mode and validates the public cards and vessel CSV mirror on pull requests. Publish the reviewed JSON as a versioned static asset after merge. A financial report update should revise recipe facts and period together, record primary filing references and an as-of date, and verify the home, detail and comparison views against the same snapshot. The App can cache by `dataVersion` and retain the last validated version offline. Store paid articles or entitlements in a separately controlled location and endpoint.

`status` is `approved` for the 29 supplied cards. `vessel_type` is assigned from `v1/vessel_types.json`, the sole enum and ticker mapping source. The companion schema and BOM CSV support validation and manual review. The importer rejects missing, duplicate or unknown vessel assignments; it never derives a type from a nickname.

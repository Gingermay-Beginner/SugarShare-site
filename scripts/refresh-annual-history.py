#!/usr/bin/env python3
"""Ten fiscal years of revenue and net profit, as first reported, for every company card.

Run after a company files its annual report, then run build-public-data.py:
    python3 scripts/refresh-annual-history.py            # all SEC filers
    python3 scripts/refresh-annual-history.py AAPL TRIP  # only these
Amounts are in units of 100 million of the reporting currency, like the older rev/prof fields.
SEC filers come from the XBRL company facts of their 10-K/20-F/40-F. Each year uses the first annual
report that covers it, so later restatements do not rewrite history. BYD and Tencent do not file with
the SEC: their rows are typed in MANUAL from the five-year summaries in their annual reports.
The latest year must reproduce the net margin on the company's receipt, or the script stops.
"""
import concurrent.futures as cf, json, pathlib, sys, urllib.request
from datetime import date
ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT/'data/v1/annual-history.json'
CIK = dict(AAPL=320193, SBUX=829224, KO=21344, MCD=63908, COST=909832, NKE=320187, WMT=104169, NVDA=1045810,
    MSFT=789019, GOOGL=1652044, AMZN=1018724, META=1326801, TSM=1046179, PLTR=1321655, TSLA=1318605, LI=1791706,
    NIO=1736541, RIVN=1874178, NFLX=1065280, DIS=1744489, SPOT=1639920, BABA=1577552, PDD=1737806, V=1403161,
    PYPL=1633917, COIN=1679788, UNH=731766, SHOP=1594805, TRIP=1526520, MO=764180, **{'BRK.B': 1067983})
CURRENCY = dict(TSM='TWD', SPOT='EUR', LI='CNY', NIO='CNY', BABA='CNY', PDD='CNY')
REVENUE = ['Revenues', 'RevenueFromContractWithCustomerExcludingAssessedTax', 'SalesRevenueNet', 'Revenue']
PROFIT = ['NetIncomeLoss', 'ProfitLossAttributableToOwnersOfParent']
# Their receipts use profit left for ordinary shareholders.
ORDINARY = {t: ['NetIncomeLossAvailableToCommonStockholdersBasic'] for t in ('BABA', 'NIO', 'LI')}
COST = ['CostOfRevenue', 'CostOfGoodsAndServicesSold', 'CostOfSales',
        'CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization']
# RMB million: revenue, profit attributable to shareholders, gross profit (None = not in the summary table).
MANUAL = {
  'BYDDY': dict(currency='CNY', source='https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0327/2026032703008.pdf',
    earlier='https://www1.hkexnews.hk/listedco/listconews/sehk/2021/0329/2021032902857_c.pdf', rows={
    2016: (100207.703, 5052.154, 19018.263), 2017: (102650.614, 4066.478, 17935.074), 2018: (121790.925, 2780.194, 18066.764),
    2019: (121778.117, 1614.450, 18075.993), 2020: (153469.184, 4234.267, 27243.591), 2021: (216142.395, 3045.188, 26916.097),
    2022: (424060.635, 16622.448, 65731.123), 2023: (602315.354, 30040.811, 111916.409),
    2024: (777102.455, 40254.346, 151055.839), 2025: (803964.958, 32619.022, 142659.797)}),
  '00700': dict(currency='CNY', source='https://static.www.tencent.com/uploads/2026/03/18/f78591955e05a6db4e31e128bdaefefa.pdf',
    earlier='https://static.www.tencent.com/uploads/2020/04/02/ed18b0a8465d8bb733e338a1abe76b73.pdf', rows={
    2016: (151938, 41095, 84499), 2017: (237760, 71510, 116925), 2018: (312694, 78719, 142120), 2019: (377289, 93310, 167533),
    2020: (482064, 159847, None), 2021: (560118, 224822, None), 2022: (554552, 188243, None), 2023: (609015, 115216, None),
    2024: (660257, 194073, None), 2025: (751766, 224842, None)}),
}
# FY2025 is in the 20-F text (item 5) but not yet in the SEC's structured data. NT$ million.
EXTRA = {'TSM': {2025: (3809054, 1697604, 1527760)}}

def facts(ticker):
    url = f'https://data.sec.gov/api/xbrl/companyfacts/CIK{CIK[ticker]:010d}.json'
    request = urllib.request.Request(url, headers={'User-Agent': 'BobaShares data refresh contact@bobashares.com'})
    return json.load(urllib.request.urlopen(request, timeout=60))['facts']

def annual(data, tags, currency):
    """{fiscal year end: {tag: value}}, taking the earliest annual report for each year."""
    found = {}
    for space in ('us-gaap', 'ifrs-full'):
        for tag in tags:
            for r in data.get(space, {}).get(tag, {}).get('units', {}).get(currency, []):
                if 'start' not in r or not r['form'].startswith(('10-K', '20-F', '40-F')): continue
                days = (date.fromisoformat(r['end']) - date.fromisoformat(r['start'])).days
                if not 340 < days < 385: continue
                cell = found.setdefault(r['end'], {})
                if tag not in cell or r['filed'] < cell[tag][1]: cell[tag] = (r['val'], r['filed'])
    return {end: {tag: v[0] for tag, v in cell.items()} for end, cell in found.items()}

def pick(cell, tags):
    return next((cell[tag] for tag in tags if tag in cell), None)

def trim(value):
    return None if value is None else round(value, 4)

def sec_history(ticker):
    data, currency = facts(ticker), CURRENCY.get(ticker, 'USD')
    revenue, cost = annual(data, REVENUE, currency), annual(data, COST, currency)
    profit = annual(data, ORDINARY.get(ticker, PROFIT), currency)
    rows = {}
    for end, cell in revenue.items():
        # Total revenue is the largest of the overlapping revenue lines (product-only or contract-only are smaller).
        total, net = max(cell.values()), pick(profit.get(end, {}), ORDINARY.get(ticker, PROFIT))
        if total > 0 and net is not None:
            rows[int(end[:4])] = (total/1e8, net/1e8, None if (c := pick(cost.get(end, {}), COST)) is None else c/1e8)
    for year, values in EXTRA.get(ticker, {}).items():
        rows.setdefault(year, tuple(v/100 for v in values))
    return currency, rows

def history(ticker):
    if ticker in MANUAL:
        entry = MANUAL[ticker]
        return entry['currency'], {y: (r/100, p/100, None if g is None else (r-g)/100) for y, (r, p, g) in entry['rows'].items()}
    return sec_history(ticker)

def main(only):
    receipts = {t: r['recipe'] for t, r in json.loads((ROOT/'data/v1/recipes.json').read_text()).items()}
    saved = json.loads(OUT.read_text())['companies'] if OUT.exists() else {}
    tickers = only or [*CIK, *MANUAL]
    with cf.ThreadPoolExecutor(5) as pool: results = dict(zip(tickers, pool.map(history, tickers)))
    problems = []
    for ticker, (currency, rows) in results.items():
        years = sorted(rows)[-10:]
        gaps = [y for y in range(years[0], years[-1]) if y not in rows]
        if gaps: problems.append(f'{ticker}: missing {gaps}')
        cost = [rows[y][2] for y in years]
        recipe = receipts.get(ticker)
        if recipe:
            year = int(recipe['receipt_period'][2:])
            if year not in rows: problems.append(f'{ticker}: no FY{year}, which its receipt shows'); continue
            margin = rows[year][1]/rows[year][0]*100
            if abs(margin-recipe['receipt'][2]) > .06: problems.append(f"{ticker}: FY{year} margin {margin:.2f}% but receipt {recipe['receipt'][2]}")
            # Cost of sales is only comparable when this line is the one the receipt calls cost.
            latest = rows[year][2]
            if latest is None and ticker != '00700' or latest is not None and abs(latest/rows[year][0]*100-recipe['receipt'][0]) > .06:
                cost = [None]*len(years)
        saved[ticker] = dict(reportingCurrency=currency, years=[str(y) for y in years], rev=[trim(rows[y][0]) for y in years],
                             prof=[trim(rows[y][1]) for y in years], cost=[trim(c) for c in cost])
        print(f"{ticker:6}{currency} FY{years[0]}–{years[-1]}  cost {sum(c is not None for c in saved[ticker]['cost'])}/{len(years)}")
    if problems: raise SystemExit('Not saved:\n  '+'\n  '.join(problems))
    OUT.write_text(json.dumps(dict(version=1, unit='100 million of reportingCurrency', basis='As first reported in each annual report',
                                   companies=saved), ensure_ascii=False, indent=1)+'\n')

if __name__ == '__main__': main(sys.argv[1:])

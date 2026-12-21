"""Local/server refresh. Set GURUFOCUS_API_TOKEN outside the repository.
https://www.gurufocus.com/data-api/stocks/indicator-history
"""
import datetime as dt
import json
import math
import os
from pathlib import Path
import sys
import urllib.request

FILE = Path(__file__).resolve().parents[1] / 'data/v1/forward-pe.json'
SYMBOLS = 'AAPL NVDA MSFT KO V GOOGL AMZN COST DIS MCD META MO NFLX NKE PDD PYPL SBUX TSLA TSM UNH WMT 00700 BABA BYDDY SHOP'.split()
METRIC = 'forward_pe_ratio'


def latest(rows, today):
    row = max((r for r in rows if today - dt.timedelta(days=7) <=
               dt.date.fromisoformat(r['date']) <= today),
              key=lambda r: r['date'])
    value = row['value']
    if type(value) not in (int, float) or not math.isfinite(value) or not 0 < value <= 10000:
        raise ValueError('No usable forecast')
    return dict(date=row['date'], value=value)


def refresh():
    token = os.environ.get('GURUFOCUS_API_TOKEN')
    if not token:
        sys.exit('GURUFOCUS_API_TOKEN missing. Existing snapshot unchanged.')
    today = dt.datetime.now(dt.timezone.utc).date()
    start = today - dt.timedelta(days=7)
    data = dict(version=1, provider='GuruFocus', metric=METRIC, companies={})
    if FILE.exists():
        old = json.loads(FILE.read_text())
        if any(old.get(k) != data[k] for k in ('version','provider','metric')):
            sys.exit('Unexpected snapshot format')
        data['companies'] = old['companies']
    companies = data['companies']
    failed = []
    for ticker in SYMBOLS:
        symbol = 'HKSE:00700' if ticker == '00700' else ticker
        url = (f'https://api.gurufocus.com/data/stocks/{symbol}/indicators/{METRIC}'
               f'?start_date={start}&end_date={today}')
        try:
            request = urllib.request.Request(url, headers={'Authorization': token})
            with urllib.request.urlopen(request, timeout=12) as response:
                row = latest(json.load(response), today)
            if row['date'] >= companies.get(ticker, {}).get('date', ''):
                companies[ticker] = row
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
            failed.append(ticker)
            if getattr(exc, 'code', None) in (401,403,429):
                sys.exit(f'Provider HTTP {exc.code}. Snapshot unchanged.')
    if len(failed) == len(SYMBOLS):
        sys.exit('No usable forecasts. Snapshot unchanged.')
    tmp = FILE.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(data, indent=2, sort_keys=True)+'\n')
    tmp.replace(FILE)
    if failed:
        sys.exit('No update for ' + ', '.join(failed))


if __name__ == '__main__':
    refresh()

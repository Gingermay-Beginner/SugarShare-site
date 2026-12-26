"""Daily valuation refresh: carry hand-entered multiples forward with today's price.

Earnings, sales and book value only change when a company reports, so a multiple
entered on date D is rolled forward as  now_today = now_D * price_today / price_D.
Hand-entered values in valuation.js and data/v1/sweetness.v2.json are never edited:
the result goes to data/v1/valuation-live.json, and the page applies an entry only
while the hand-entered value it was derived from is unchanged. After an earnings
report, update the multiple (and its date) by hand as before; the next run rolls
the new value forward.
"""
import datetime as dt
import json
import math
from pathlib import Path
import re
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/v1'
OUT = DATA / 'valuation-live.json'
QUOTE = 'https://qt.gtimg.cn/q='
KLINE = 'https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param={},day,{},{},10,'
# Listings without daily history on the quote service are scaled by a close proxy.
PROXY = {'byddy': 'hk01211'}
BENCH = {'PE': 'usSPY', 'PS': 'usGM', 'HSI': 'hkHSI'}


def get(url):
    with urllib.request.urlopen(url, timeout=40) as r:
        return r.read().decode('gb18030', errors='replace')


def quotes(symbols):
    raw = get(QUOTE + ','.join(sorted(set(symbols))))
    out = {}
    for sym, body in re.findall(r'v_([\w.]+)="([^"]*)"', raw):
        f = body.split('~')
        if len(f) < 31:
            continue
        try:
            price = float(f[3])
            date = dt.date.fromisoformat(re.sub(r'[/ ].*', '', f[30].replace('/', '-', 2))[:10])
        except ValueError:
            continue
        if math.isfinite(price) and price > 0:
            out[sym] = dict(price=price, date=date.isoformat(), code=f[2])
    return out


def close_on(sym, code, day):
    """Close on `day`, or the last close before it within a week."""
    key = sym if sym.startswith('hk') else 'us' + code
    start = (dt.date.fromisoformat(day) - dt.timedelta(days=7)).isoformat()
    rows = json.loads(get(KLINE.format(key, start, day)))['data'][key].get('day') or []
    rows = [r for r in rows if r[0] <= day]
    if not rows:
        raise ValueError(f'no close for {key} on {day}')
    return float(rows[-1][2])


def hand_valuations():
    text = (ROOT / 'valuation.js').read_text()
    default = re.search(r'snapshot, (\d{4}-\d{2}-\d{2})', text).group(1)
    rows = {}
    for m in re.finditer(r"^  (\w+):\s*\{\s*\"?metric\"?\s*:\s*['\"](\w+)['\"]\s*,\s*\"?now\"?\s*:\s*([\d.]+)([^\n]*)", text, re.M):
        if True:
            d = re.search(r"\"?date\"?\s*:\s*['\"](\d{4}-\d{2}-\d{2})", m.group(4))
            rows[m.group(1)] = dict(metric=m.group(2), now=float(m.group(3)), date=d.group(1) if d else default)
    hsi = re.search(r"index:'HSI'.*?value:([\d.]+),date:'(\d{4}-\d{2}-\d{2})'", text, re.S)
    return rows, (dict(value=float(hsi.group(1)), date=hsi.group(2)) if hsi else None)


def roll(value, date, sym, q, base_price=None):
    p0 = base_price or close_on(sym, q[sym]['code'], date)
    return dict(now=round(value * q[sym]['price'] / p0, 2), date=q[sym]['date'], price=q[sym]['price'],
                **{'from': dict(now=value, date=date)})


def refresh():
    caps = json.loads((DATA / 'market-caps.json').read_text())['companies']
    ticker = {k: v['ticker'] for k, v in caps.items()}
    by_ticker = {v: k for k, v in ticker.items()}
    sym = {k: PROXY.get(k) or ('hk' + t if t.isdigit() else 'us' + t) for k, t in ticker.items()}
    hand, hsi = hand_valuations()
    sweet = json.loads((DATA / 'sweetness.v2.json').read_text())
    by_ticker.update(V='visa', KO='cola')
    q = quotes([sym[k] for k in hand if k in sym] + list(BENCH.values()))
    out = dict(version=1, generated=dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'),
               method='Hand-entered multiple × today’s close ÷ close on its date; earnings held until the next hand update.',
               valuations={}, sweetness=dict(from_date=sweet['as_of_date'], companies={}, benchmarks={}), benchmarks={})
    problems = []
    for k, h in hand.items():
        s = sym.get(k)
        if s not in q:
            problems.append(f'{k}: no quote')
            continue
        try:
            if h['metric'] == 'price':
                out['valuations'][k] = dict(now=q[s]['price'], date=q[s]['date'], **{'from': dict(now=h['now'], date=h['date'])})
            else:
                out['valuations'][k] = roll(h['now'], h['date'], s, q)
        except Exception as e:  # keep the rest of the snapshot fresh
            problems.append(f'{k}: {e}')
    for t, c in sweet['companies'].items():
        k = by_ticker.get(t)
        s = sym.get(k)
        if s not in q or not c.get('now'):
            problems.append(f'sweetness {t}: no quote')
            continue
        try:
            r = roll(c['now'], sweet['as_of_date'], s, q, c.get('close_usd') if k not in PROXY else None)
            if k in PROXY:
                r.pop('price')
            out['sweetness']['companies'][t] = r
        except Exception as e:
            problems.append(f'sweetness {t}: {e}')
    for metric, b in sweet['benchmarks'].items():
        if metric in BENCH and BENCH[metric] in q:
            r = roll(b['value'], sweet['as_of_date'], BENCH[metric], q)
            out['sweetness']['benchmarks'][metric] = dict(value=r['now'], date=r['date'], **{'from': dict(value=b['value'], date=sweet['as_of_date'])})
    if hsi and 'hkHSI' in q:
        r = roll(hsi['value'], hsi['date'], 'hkHSI', q)
        out['benchmarks']['HSI'] = dict(value=r['now'], date=r['date'], **{'from': hsi})
    us = [v['date'] for k, v in out['sweetness']['companies'].items()]
    out['sweetness']['as_of_date'] = max(us) if us else None
    if not out['valuations']:
        raise SystemExit('No valuations refreshed; existing snapshot unchanged.')
    OUT.write_text(json.dumps(out, ensure_ascii=False, sort_keys=True, indent=2) + '\n')
    print(f"{len(out['valuations'])} valuations, {len(out['sweetness']['companies'])} sweetness rows")
    for p in problems:
        print('skipped', p)


if __name__ == '__main__':
    refresh()

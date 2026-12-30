"""Refresh the comparison map from Tencent quotes, using US listings only."""
import datetime
import json
import math
from pathlib import Path
import re
import urllib.request

ROOT = Path(__file__).resolve().parents[1] / 'data/v1'
FILE = ROOT / 'market-caps.json'
SOURCE = 'https://qt.gtimg.cn/q='


def parse(line, ticker):
    fields = line.split('~')
    if len(fields) < 63 or fields[35] != 'USD' or fields[2].rsplit('.', 1)[0] != ticker:
        raise ValueError('unexpected listing or currency')
    date = datetime.date.fromisoformat(fields[30][:10]).isoformat()
    price, change, cap, shares = (float(fields[i]) for i in (3, 32, 45, 62))
    if not all(map(math.isfinite, (price, change, cap, shares))) or min(price, shares, cap) <= 0:
        raise ValueError('invalid quote')
    # Field 45 is total cap in USD 100 millions. Field 44 is float cap.
    if not math.isclose(cap * 1e8, price * shares, rel_tol=0.01):
        raise ValueError('price and listed-equivalent share count disagree with cap')
    # Never accept intraday values as final closing prices.
    if fields[30][11:16] < '16:00' or datetime.date.fromisoformat(date).weekday()>=5:
        raise ValueError('not a regular close')
    return dict(ticker=ticker, source=SOURCE+"us"+ticker, date=date, close=price, changePct=change, marketCapUSD=round(cap * 1e8))


def refresh():
    symbols = {c['id']: t for t,c in json.loads((ROOT/'companies.public.json').read_text())['companies'].items() if c['recipe'].get('market')!='HK'}
    symbols.update(ant='ANT', spcx='SPCX', mo='MO', hermes='HESAY', loreal='LRLCY', ntdo='NTDOY')
    saved = json.loads(FILE.read_text())['companies'] if FILE.exists() else {}
    rows = {k:v for k,v in saved.items() if symbols.get(k)==v['ticker']}
    # Preserve the dated HKD conversion until a new matched HK close and FX rate are available.
    if saved.get('tencent',{}).get('ticker')=='00700':
        rows['tencent']=saved['tencent']
    url = SOURCE + ','.join('us'+t for t in symbols.values())
    with urllib.request.urlopen(url,timeout=40) as response:
        raw = response.read().decode('gb18030',errors='replace')
    quotes = dict(re.findall(r'v_us([\w.]+)="([^"]+)"',raw))
    valid = 0
    for key, ticker in symbols.items():
        try:
            row = parse(quotes.get(ticker,''),ticker)
        except ValueError as exc:
            print(ticker,exc)
            continue
        valid += 1
        previous = rows.get(key,{})
        if previous.get('source') and row['date'] <= previous['date']:
            continue
        if previous.get('close') and abs((row['marketCapUSD']/row['close'])/(previous['marketCapUSD']/previous['close'])-1)>0.02:
            print('::warning::Check listing share count before replacing', ticker)
            continue
        if row['date'] >= previous.get('date',''):
            rows[key] = row
    if not valid or not set(symbols).issubset(rows):
        raise ValueError('Incomplete quote coverage: '+str(set(symbols)-set(rows)))
    return rows


if __name__=='__main__':
    raise SystemExit('Run refresh-valuations.py to publish paired data.')

"""Validate all listed cards against their dated financial evidence."""
import datetime as dt
import json
import math
from pathlib import Path
import re
import sys

DATA = Path(__file__).resolve().parents[1] / 'data/v1'


def read(name):
    return json.loads((DATA / (name + '.json')).read_text())


def require(condition, message):
    if not condition:
        raise ValueError(message)


def number(x):
    return type(x) in (int, float) and math.isfinite(x)


def validate(key, row):
    def check(ok, msg):
        require(ok, key + ': ' + msg)
    date = dt.date.fromisoformat(row['date'])
    due = dt.date.fromisoformat(row['review_by'])
    check(date < due and row['ttm_month'], 'missing or expired financial review')
    for field in ('currency', 'quote_currency'):
        check(re.fullmatch('[A-Z]{3}', row[field]), field)
    check(row['quote_currency'] == ('HKD' if row['ticker']=='00700' else 'USD'), 'listing currency')
    for field in ('source', 'filing'):
        check(re.fullmatch(r'https://[^\s"<>]+', row[field]), field)
    for field in ('reason','boundary') + (('secondary_benchmark','nasdaq_note') if row['show_nasdaq_subline'] else ()):
        pair = row[field].split('|')
        check(len(pair)==2 and all(s.strip() for s in pair), field)
    mode = row['mode']
    check(row['metric']=={'M1':'PE','M2':'PE','M3':'PS','PB':'PB','PRICE':'price'}.get(mode), 'wrong metric')
    profit, eps = row['net_millions'], row['eps']
    check(number(profit) and number(eps) and (profit>0)==(eps>0), 'inconsistent TTM')
    if mode in ('M1','M2','M3'):
        check((profit>0)==(mode!='M3'), 'wrong mode for TTM profit')
    if row.get('turned_profitable'):
        check(mode=='M2' and profit>0, 'turnaround requires M2')
    if row.get('watchpoints'):
        check(len(set(row['watchpoints']))==3 and len(row['watch_line'].split('|'))==2, 'watchpoints')
    if mode=='M2':
        check(number(row['ps']) and row['ps']>0 and number(row['ocf_millions']), 'cross-check missing')
    if mode=='M3':
        check(row['now']==row['ps'], 'proxy mismatch')
    if mode=='PRICE':
        check(row['now']==row['close'], 'price mismatch')
    if mode=='M3' and not row['past']:
        check(number(row.get('ttm_sales_usd_millions')) and row['ttm_sales_usd_millions']>0 and
              row['ttm_end']<=row['date'], 'missing trailing sales')
    else:
        check(len(row['past'])==(0 if mode=='PRICE' else 5), 'window')
    for val in [row['close'],row['now']]+[v for v in row['past'] if v is not None]:
        check(number(val) and val>0, 'invalid multiple or price')
    if 'annual' in row:
        fy, net = row['annual']
        check(fy==row['fy'] and number(net), 'annual basis')
        if net<0 and profit>0 and row['metric']=='PE':
            check(mode=='M2', 'turnaround requires M2')
    if 'review' in row:
        rev = row['review']
        check(rev['ttm_end'] <= rev['financials_updated'] <= row['date'] < rev['review_by'], 'review dates')
        check(rev['security_unit'] and rev['basis'] and rev['history_metric']==row['metric'], 'review basis')
        for field in ('net_millions','eps','currency','quote_currency','ticker','mode'):
            check(rev[field]==row[field], 'review mismatch '+field)


def benchmark_at(data, code, day):
    ref = data['benchmarks'].get(code, {})
    if ref.get('date') == day:
        return ref
    return data.get('previous_benchmarks', {}).get(day, {}).get(code, {})


def audit(data, today=None, caps=None, allow_frozen=False):
    cards = read('companies.public')['companies']
    if caps is None:
        caps = read('market-caps')['companies']
    expected = {c['id']:t for t,c in cards.items()}
    expected.update(ant='ANT', spcx='SPCX', mo='MO')
    rows = data['companies']
    require(data['version']==3 and set(rows)==set(expected), 'review every card, including new listings')
    require(set(caps)==set(expected)|{'hermes','ntdo','loreal'}, 'unclassified listing')
    late = []
    for k,r in rows.items():
        validate(k,r)
        t = r['ticker']
        require(expected[k]==t==caps[k]['ticker'], k+' listing mismatch')
        cap = caps[k]
        require(cap['date']==r['date'] and number(cap['marketCapUSD']) and cap['marketCapUSD']>0
                and number(cap['changePct']), k+' market cap date or value mismatch')
        require(not today or r['date']<=today, k+' future close')
        if 'close' in cap:
            require(cap['close']==r['close'], k+' closing price mismatch')
        if k=='tencent':
            require(cap['fxDate']==r['date'] and cap['closeHKD']==r['close']
                    and abs(cap['marketCapHKD']/cap['hkdPerUSD']-cap['marketCapUSD'])<1, 'HK FX mismatch')
        if 'sales_reference' in r:
            a=r['sales_reference']
            require(a['date']==r['date'] and a['ticker']==t and a['marketCapUSD']==cap['marketCapUSD']
                    and a['period_end']==r['operating_signals']['period_end'], k+' sales inputs mismatch')
        if today and r['review_by']<=today:
            late.append(k)
        ref = r['benchmark']
        if r['metric']=='PB':
            require(ref is None, k+' P/B must not use a rating benchmark')
            if r.get('book_reference'):
                book=r['book_reference']
                equity=book['assets_millions']-book['liabilities_millions']-book['noncontrolling_millions']
                require(book['period_end']<=book['date']==r['date'] and book['marketCapUSD']==cap['marketCapUSD']
                        and equity>0 and round(cap['marketCapUSD']/1e6/equity,2)==r['now'],k+' book value mismatch')
            pb=benchmark_at(data,'SP500_PB',r['date'])
            if pb:
                require(pb.get('metric')=='PB' and pb.get('peer') is False and pb.get('date')==r['date']
                        and number(pb.get('value')) and pb['value']>0 and pb.get('source','').startswith('https://')
                        and len(pb.get('title','').split('|'))==2,k+' invalid P/B context')
        if r['metric']=='PE':
            require(ref==('HSI' if k=='tencent' else 'SP500'), k+' benchmark')
        if r['metric']=='PS':
            refs = [('SP500_PS',False)]
            if not r['past']:
                cap=caps[k]
                require(cap['date']==r['date'] and round(cap['marketCapUSD']/1e6/r['ttm_sales_usd_millions'],2)==r['ps'], k+' trailing sales mismatch')
            if ref or r['past']:
                refs.append((ref,True))
            for code,peer in refs:
                b = benchmark_at(data,code,r['date'])
                require(code!=t and b.get('metric')=='PS' and b.get('basis')=='TTM' and
                        b.get('date')==r['date'] and b.get('peer') is peer and
                        number(b.get('value')) and b['value']>0 and b.get('source','').startswith('https://') and
                        len(b.get('title','').split('|'))==2 and all(b['title'].split('|')), k+' invalid P/S reference')
            note = r.get('peer_note','').split('|')
            require(not ref or len(note)==2 and all(x.strip() for x in note), k+' missing peer context')
        elif ref:
            b = benchmark_at(data,ref,r['date'])
            require(b.get('metric')==r['metric'] and b['date']==r['date'] and number(b['value']) and b['value']>0 and
                    b['peer']==(r['metric']=='PS') and b['source'].startswith('https://'), k+' incomparable benchmark')
        if t in cards:
            p = cards[t]['recipe']
            require(re.fullmatch('FY[0-9]{4}',p['receipt_period']), k+' receipt period')
            if p['receipt_period']==f"FY{r['fy']}" and p['receipt'][2]<0 and r['net_millions']>0 and r['metric']=='PE':
                require(r['mode']=='M2', k+' turnaround requires M2')
            # The receipt flag is an offline fallback. A reviewed return to profit supersedes it.
            if not r.get('turned_profitable'):
                require(bool(p.get('ttm_loss'))==(r['net_millions']<0 and p['receipt'][2]>0), k+' receipt warning')
            if 'receipt_inputs_millions' in p:
                a=p['receipt_inputs_millions']
                require(abs(100*a['net']/a['revenue']-p['receipt'][2])<0.11 and p['receipt_source'].startswith('https://'), k+' net margin')
    if late and allow_frozen:
        print('::warning::Frozen pending TTM review: '+', '.join(late))
    else:
        require(not late,'TTM review due: '+', '.join(late))
    print(len(rows),'cards reviewed,',len(caps),'listings checked')


if __name__=='__main__':
    audit(read('valuation-snapshot'), dt.date.today().isoformat() if '--daily' in sys.argv else None)

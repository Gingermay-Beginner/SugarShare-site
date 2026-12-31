"""Collect dated closes and ratios. Only publish complete same-session sets."""
import datetime as dt
import html
import json
import re
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from copy import deepcopy
from zoneinfo import ZoneInfo

from valuation_review import read, require, audit, benchmark_at

BOOK_SOURCES = ('https://www.gurufocus.com/economic_indicators/4240/sp-500-price-to-book-value',
                'https://lense-analytics.com/fundamentals/sp500-pb-ratio')
STOCK = 'https://stockanalysis.com/'
FX = 'https://api.frankfurter.dev/v1/'
DATE = r'[A-Z][a-z]{2} \d{1,2}, \d{4}'


def download(url):
    require(url in BOOK_SOURCES or url.startswith((STOCK, FX, 'https://lense-analytics.com/', 'https://guzhi.suilang.net/')), 'unexpected data source')
    time.sleep(.5)
    return subprocess.check_output(['curl', '-fsSL', '--proto', '=https', '--max-time', '20',
                                    '--retry', '1', url], text=True)


def text(page):
    no_scripts = re.sub(r'<(script|style).*?</\1>', '', page, flags=re.S)
    return ' '.join(html.unescape(re.sub('<[^>]+>', ' ', no_scripts)).split())


def match(pattern, page):
    result = re.search(pattern, page)
    require(result is not None, 'missing ' + pattern[:36])
    return result.group(1)


def day(label):
    return dt.datetime.strptime(label, '%b %d, %Y').date().isoformat()


def exchange_day(now, hk):
    local = now.astimezone(ZoneInfo('Asia/Hong_Kong' if hk else 'America/New_York'))
    # Skip the provisional bar during trading and the first half hour after close.
    return (local - dt.timedelta(hours=16, minutes=30)).date().isoformat()


def series(ticker, ratios, history, last_day):
    hk = ticker == '00700'
    symbol = {'00700':'HKG-0700', 'BYDDY':'OTC-BYDDY'}.get(ticker, ticker)
    for page in (ratios, history):
        require('uid:"'+symbol+'"' in page, ticker+' wrong listing')
    currency = 'HKD' if hk else 'USD'
    require('price:"'+currency+'"' in ratios, ticker+' wrong currency')
    prices = re.findall(r'('+DATE+r') (?:[\d,.]+ ){3}([\d,.]+) [\d,.]+ ([-+\d.]+)% ', text(history))
    date, close, change = next((day(d),float(c.replace(',','')),float(ch)) for d,c,ch in prices if day(d)<=last_day)
    table = text(ratios)
    quote_day = match(r',td:"([\d-]+)"', ratios)
    require(quote_day >= date and close>0, 'old quote')
    # A live quote and the ratios table can be one session apart.
    if quote_day>date:
        prev = float(match(r',cl:([\d.]+)', ratios))
        require(prev==close and date==next(day(d) for d,_,_ in prices if day(d)<quote_day), 'previous close mismatch')
    last = re.search(r'Last Close Price ([\d,.]+)',table)
    if last:
        require(float(last[1].replace(',',''))==close, 'unmatched close')
    elif quote_day==date:
        require(float(match(r',p:([\d.]+),c:',ratios))==close, 'unconfirmed price')
    result = dict(ticker=ticker,date=date,close=close,changePct=change)
    financial = re.search('Last updated: ('+DATE+') Financial data',table)
    if financial:
        result['financials_updated']=day(financial[1])
    for metric in ('PE','PS','PB'):
        found = re.search(r'(?<!Forward )\b'+metric+r' Ratio ([\d,.]+)',table)
        if found:
            result[metric]=float(found[1].replace(',',''))
    if quote_day==date and float(match(r',p:([\d.]+),c:',ratios))==close:
        result['cap']=int(match(r'marketCap:(\d+)',ratios))
    return result


def base(ticker):
    return STOCK+{'00700':'quote/hkg/0700','BYDDY':'quote/otc/BYDDY'}.get(ticker,'stocks/'+ticker.lower())+'/'


def observation(ticker, now, get=download):
    root=base(ticker)
    return series(ticker,get(root+'financials/ratios/'),get(root+'history/'),exchange_day(now,ticker=='00700'))


def index_value(code, page):
    if code=='SP500':
        m=re.search(r'As of market close on (\w+ \d+, \d{4}), the S&P 500 .{0,350}?trailing P/E ratio is ([\d.]+),',page)
        require(m,'missing dated trailing P/E')
        return dt.datetime.strptime(m[1],'%B %d, %Y').date().isoformat(),float(m[2])
    if code=='SP500_PB':
        m=re.search(r'S&P 500 Price to Book Value was ([0-9.]+) as of (\d{4}-\d{2}-\d{2})',page)
        if m:
            return dt.date.fromisoformat(m[2]).isoformat(),float(m[1])
        date=day(match('Updated ('+DATE+') S&P 500 P/B Ratio',page))
        value=float(match(r'S&P 500 P/B Ratio currently stands at ([0-9.]+)x',page))
        require('Last update: '+date in page and value==float(match(r'Last S&P 500 P/B Ratio\s*:\s*([0-9.]+)x',page)), 'conflicting index P/B')
        return date,value
    if code=='SP500_PS':
        require('P/S (TTM)' in page, 'index not TTM')
        return day(match('Updated ('+DATE+') S&P 500 P/S Ratio',page)),float(match(r'S&P 500 P/S Ratio currently stands at ([\d.]+)x',page))
    return match(r'HSI.{0,140}?(\d{4}-\d\d-\d\d)',page),float(match(r'PE\(TTM\) [^0-9]{0,8}([\d.]+)',page))


def streetstats():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as api:
        browser=api.chromium.launch(channel='chrome')
        page=browser.new_page()
        page.goto('https://streetstats.finance/valuation/market',wait_until='domcontentloaded')
        page.get_by_text('As of market close on',exact=False).first.wait_for()
        return page.locator('body').inner_text()


def references(snapshot, observations, rendered=streetstats, get=download):
    refs={}
    for code,ref in snapshot['benchmarks'].items():
        try:
            if code=='SP500_PB':
                for source in BOOK_SOURCES:
                    try:
                        date,value=index_value(code,text(get(source)))
                        require(value>0,'invalid index P/B')
                        refs[code]=dict(ref,date=date,value=value,source=source)
                        break
                    except (ValueError,OSError,subprocess.SubprocessError) as exc:
                        print('::warning::P/B reference unavailable',source,str(exc)[:120])
                continue
            if ref['peer']:
                q=observations[code]
                date,value=q['date'],q['PS']
            else:
                date,value=index_value(code,rendered() if code=='SP500' else text(get(ref['source'])))
            if value>0:
                refs[code]=dict(ref,date=date,value=value)
        except Exception as exc:
            print('::warning::Reference unavailable',code,str(exc)[:120])
    return refs


def capital(q, quote, get=download):
    t=q['ticker']
    date=q['date']
    if 'cap' in q:
        amount=q['cap']
        cap=dict(source=base(t)+'financials/ratios/',marketCapUSD=amount)
        if t=='00700':
            url=FX+date+'?base=USD&symbols=HKD'
            fx=json.loads(get(url))
            require(fx['date']==date and fx['base']=='USD' and fx['amount']==1,'missing matching FX')
            rate=fx['rates']['HKD']
            cap.update(marketCapHKD=amount,fxDate=date,hkdPerUSD=rate,fxSource=url,
                       marketCapUSD=round(amount/rate),closeHKD=q['close'])
    else:
        require(quote and quote['ticker']==t and quote['date']==date and
                abs(quote['changePct']-q['changePct'])<.015 and quote.get('close')==q['close'],
                'no matching close capitalization')
        cap=quote.copy()
    return dict(cap,ticker=t,date=date,changePct=q['changePct'],close=q['close'])


def stage(snapshot, observations, quotes, refs, get=download):
    staged={}
    for k,row in snapshot['companies'].items():
        t=row['ticker']
        try:
            q=observations[t]
            if q['date']<=row['date']:
                continue
            if q.get('financials_updated','')>row['date']:
                raise ValueError('new financial statement needs review')
            cap=capital(q,quotes.get(k),get)
            if row['metric']=='price':
                peers={p['ticker']:observations[p['ticker']] for p in row['sales_reference']['sector']}
                require(all(p.get('cap') and p['date']==q['date'] for p in peers.values()),'missing sector data')
                cap['estimated']=True
                q=dict(q,sector={s:p['cap'] for s,p in peers.items()})
            staged[k]=dict(quote=q,cap=cap,period=row['ttm_month'])
        except (ValueError,KeyError,OSError,subprocess.SubprocessError) as exc:
            print('::warning::Keeping paired values for',t,str(exc)[:100])
    return dict(companies=staged,benchmarks=refs)


def merge(snapshot, caps, batches, today):
    result=deepcopy(snapshot)
    output=deepcopy(caps)
    available={}
    for batch in batches:
        for code,ref in batch['benchmarks'].items():
            if ref['date']<=today:
                available[code,ref['date']]=ref
    used={}
    for k,row in result['companies'].items():
        codes=[row['benchmark']] if row['benchmark'] else []
        if row['metric']=='PS':
            codes.append('SP500_PS')
        candidates=[b['companies'][k] for b in batches if k in b['companies']]
        for entry in sorted(candidates,key=lambda e:e['quote']['date'],reverse=True):
            q=entry['quote']
            d=q['date']
            if q['ticker']!=row['ticker'] or q.get('financials_updated','')>row['date']:
                continue
            if not row['date']<d<=today or entry['period']!=row['ttm_month'] or today>=row['review_by']:
                continue
            if any((code,d) not in available for code in codes):
                continue
            metric=row['metric']
            value=q.get('close' if metric=='price' else metric)
            if not value or not q.get('PS') and metric!='price':
                continue
            if metric=='PS' and q.get('PE'):
                print('::warning::Profitability review required',k)
                continue
            cap=entry['cap']
            require(cap['ticker']==row['ticker'] and cap['date']==d and cap['close']==q['close'],
                    k+' inconsistent staged quote')
            if metric=='PB' and row.get('book_reference'):
                book=row['book_reference']
                equity=book['assets_millions']-book['liabilities_millions']-book['noncontrolling_millions']
                calculated=round(cap['marketCapUSD']/1e6/equity,2)
                if abs(calculated-value)>.02:
                    print('::warning::Book value review required',k)
                    continue
                value=calculated
                book.update(date=d,marketCapUSD=cap['marketCapUSD'])
            if metric=='PS' and not row['past']:
                calculated=round(cap['marketCapUSD']/1e6/row['ttm_sales_usd_millions'],2)
                if abs(calculated-value)>.02:
                    print('::warning::Trailing sales review required',k)
                    continue
                value=calculated
            if metric=='price':
                sales=row['sales_reference']
                sales.update(date=d,marketCapUSD=cap['marketCapUSD'],source=cap['source'])
                for peer in sales['sector']:
                    peer.update(date=d,marketCapUSD=q['sector'][peer['ticker']])
            else:
                row['ps']=value if metric=='PS' else q['PS']
            row.update(close=q['close'],now=value,date=d)
            if 'review' in row:
                row['review']['close_usd']=q['close']
            if 'basis' in row and row['basis']=='close / reported rounded EPS':
                row.pop('basis')
            output[k]=cap
            break
        # Optional context can arrive later without holding up the company close.
        if row['metric']=='PB':
            key=('SP500_PB',row['date'])
            if key in available:
                used[key]=available[key]
        for code in codes:
            d=row['date']
            used[code,d]=benchmark_at(snapshot,code,d) or available[code,d]
    history={}
    for (code,d),ref in sorted(used.items()):
        if d>=result['benchmarks'][code]['date']:
            result['benchmarks'][code]=ref
    for (code,d),ref in used.items():
        if d!=result['benchmarks'][code]['date']:
            history.setdefault(d,{})[code]=ref
    if history:
        result['previous_benchmarks']=history
    else:
        result.pop('previous_benchmarks',None)
    audit(result,today,output,allow_frozen=True)
    return result,output


def daily(folder):
    from pathlib import Path
    import runpy
    now=dt.datetime.now(dt.timezone.utc)
    today=now.date().isoformat()
    snapshot=read('valuation-snapshot')
    market=read('market-caps')
    tickers={r['ticker'] for r in snapshot['companies'].values()}
    tickers.update(k for k,b in snapshot['benchmarks'].items() if b['peer'])
    tickers.update(p['ticker'] for r in snapshot['companies'].values() for p in r.get('sales_reference',{}).get('sector',[]))
    def collect(t):
        try:
            return observation(t,now)
        except Exception as exc:
            print('::warning::No confirmed close for',t,str(exc)[:90])
    with ThreadPoolExecutor(3) as pool:
        obs={q['ticker']:q for q in pool.map(collect,sorted(tickers)) if q}
    require(obs,'No closing prices available')
    refs=references(snapshot,obs)
    get_quotes=runpy.run_path(str(Path(__file__).with_name('refresh-market-caps.py')))['refresh']
    try:
        quotes=get_quotes()
    except (OSError,ValueError) as exc:
        print('::warning::Missing fallback quotes',exc)
        quotes={}
    folder=Path(folder)
    folder.mkdir(parents=True,exist_ok=True)
    batch=stage(snapshot,obs,quotes,refs)
    if not batch['companies'] and not refs:
        raise ValueError('No usable observations or benchmarks')
    # Cache unpaired observations outside the published site while indexes catch up.
    (folder/(now.strftime('%Y%m%d%H%M%S')+'.json')).write_text(json.dumps(batch))
    batches=[]
    for p in sorted(folder.glob('*.json')):
        if p.stem[:8]<(now-dt.timedelta(days=8)).strftime('%Y%m%d'):
            p.unlink()
        else:
            batches.append(json.loads(p.read_text()))
    for k,q in quotes.items():
        if k not in snapshot['companies'] and q['date']<=today:
            market['companies'][k]=q
    candidate,caps=merge(snapshot,market['companies'],batches,today)
    for k,r in candidate['companies'].items():
        if r['date']==snapshot['companies'][k]['date'] and (today>=r['review_by'] or
                obs.get(r['ticker'],{}).get('date',r['date'])>r['date'] or
                (now.date()-dt.date.fromisoformat(r['date'])).days>4):
            print('::warning::',k,'still at',r['date'],'check inputs, benchmarks and financial review')
    print('Updated',sum(v['date']!=snapshot['companies'][k]['date'] for k,v in candidate['companies'].items()),'paired listings')
    return candidate,caps

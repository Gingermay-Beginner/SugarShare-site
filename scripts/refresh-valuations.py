"""Import a complete reviewed snapshot. Never extrapolate an index P/E from ETF prices."""
import argparse
from copy import deepcopy
import datetime as dt
import json
from pathlib import Path
import tempfile
import urllib.request
from valuation_review import DATA, audit, read, require, number


def apply_turnaround(previous, row):
    """A new positive TTM needs a fresh P/E series, never relabel old sales multiples."""
    if not previous.get('watchpoints') or not number(row.get('net_millions')):
        return
    row.pop('turned_profitable', None)
    if row['net_millions'] <= 0:
        return
    first = previous['mode'] == 'M3' and previous['net_millions'] <= 0
    same_period = previous.get('turned_profitable') and previous['ttm_month'] == row['ttm_month']
    if not (first or same_period):
        return
    require(row['metric'] == 'PE' and row['eps'] > 0 and row['benchmark'] == 'SP500',
            row['ticker'] + ' needs reviewed P/E and benchmark after a turnaround')
    if first:
        require(row['past'] != previous['past'],
                row['ticker'] + ' needs fresh P/E history and current multiple')
    if row.get('boundary') == previous.get('boundary') and first:
        row['boundary'] = row.get('watch_line') or previous['watch_line']
    if 'review' in row:
        require(row['review']['history_metric'] == 'PE' and row['review']['mode'] == row['mode'],
                row['ticker'] + ' inconsistent turnaround review')
        row['review']['mode'] = 'M2'
    row.update(mode='M2', turned_profitable=True, status='Needs Audit',
               watchpoints=previous['watchpoints'], watch_line=row.get('watch_line') or previous['watch_line'],
               reason='近 12 个月刚转为盈利，还要看利润能否持续。|Earnings over the past 12 months turned positive. Watch whether profits hold up.')
    row.pop('peer_note', None)


def refresh(candidate, today, dest=DATA/'valuation-snapshot.json', caps=None, daily_run=False):
    current = read('valuation-snapshot')
    candidate = deepcopy(candidate)
    for key, row in candidate['companies'].items():
        apply_turnaround(current['companies'].get(key, {}), row)
    audit(candidate, today, caps, allow_frozen=daily_run)
    for key, row in candidate['companies'].items():
        if daily_run and today>=row['review_by']:
            require(row==current['companies'][key], key+' expired review changed')
        require(current['companies'][key]['date'] <= row['date'] <= today, key+' date regression or future date')
    if caps is not None:
        market=read('market-caps')
        market['companies']=caps
        with tempfile.NamedTemporaryFile('w',dir=dest.parent,delete=False) as f:
            json.dump(market,f,sort_keys=True,indent=2)
            f.write('\n')
        Path(f.name).replace(dest.parent/'market-caps.json')
    if current == candidate:
        return
    with tempfile.NamedTemporaryFile('w',dir=dest.parent,delete=False) as f:
        json.dump(candidate,f,ensure_ascii=False,indent=2)
        f.write('\n')
    Path(f.name).replace(dest)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--input',help='Reviewed v3 JSON file or trusted HTTPS feed')
    parser.add_argument('--cache',default='.valuation-cache')
    args=parser.parse_args()
    src=args.input
    today=dt.date.today().isoformat()
    if not src:
        from valuation_daily import daily
        candidate,caps=daily(args.cache)
    elif src.startswith('https://'):
        with urllib.request.urlopen(src,timeout=40) as resp:
            require(resp.url.startswith('https://'),'insecure feed redirect')
            candidate=json.load(resp)
    else:
        candidate=json.loads(Path(src).read_text())
    if src:
        caps=candidate.pop('market_caps',None)
    refresh(candidate,today,caps=caps,daily_run=not src)

"""Import a complete reviewed snapshot. Never extrapolate an index P/E from ETF prices."""
import argparse
import datetime as dt
import json
from pathlib import Path
import tempfile
import urllib.request
from valuation_review import DATA, audit, read, require


def refresh(candidate, today, dest=DATA/'valuation-snapshot.json'):
    current = read('valuation-snapshot')
    audit(candidate, today)
    for key, row in candidate['companies'].items():
        require(current['companies'][key]['date'] <= row['date'] <= today, key+' date regression or future date')
    if current == candidate:
        return
    with tempfile.NamedTemporaryFile('w',dir=dest.parent,delete=False) as f:
        json.dump(candidate,f,ensure_ascii=False,indent=2)
        f.write('\n')
    Path(f.name).replace(dest)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--input',help='Reviewed v3 JSON file or trusted HTTPS feed')
    src=parser.parse_args().input
    today=dt.date.today().isoformat()
    if not src:
        audit(read('valuation-snapshot'),today)
        print('::warning::No reviewed feed configured. Retaining dated valuations.')
    elif src.startswith('https://'):
        with urllib.request.urlopen(src,timeout=40) as resp:
            require(resp.url.startswith('https://'),'insecure feed redirect')
            refresh(json.load(resp),today)
    else:
        refresh(json.loads(Path(src).read_text()),today)

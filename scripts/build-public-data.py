#!/usr/bin/env python3
"""Build versioned public company data from the current brew source and bilingual CSVs."""
import csv, json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parents[1]
ARGS=[arg for arg in sys.argv[1:] if arg != '--check']
ZH = pathlib.Path(ARGS[0]) if len(ARGS)>0 else ROOT/'data/v1/cards_zh.csv'
EN = pathlib.Path(ARGS[1]) if len(ARGS)>1 else ROOT/'data/v1/cards_en.csv'
FIELDS = ['ticker','company_name','drink_nickname','tags','micro_conclusion','business_logic']
def read(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        rows=list(csv.DictReader(f))
    if len(rows)!=29 or any(set(row)!=set(FIELDS) or any(not row[k].strip() for k in FIELDS) for row in rows):
        raise ValueError(f'{path}: expected 29 complete rows with {FIELDS}')
    result={}
    for row in rows:
        key=row['ticker'].strip().upper()
        if key in result: raise ValueError(f'{path}: duplicate {key}')
        result[key]={k:v.strip() for k,v in row.items()}
    return result
zh,en=read(ZH),read(EN)
if zh.keys()!=en.keys(): raise ValueError('Chinese and English ticker sets differ')
for lang, rows in [('zh',zh),('en',en)]:
    nicknames=[row['drink_nickname'].casefold() for row in rows.values()]
    if len(nicknames)!=len(set(nicknames)): raise ValueError(f'{lang}: duplicate drink nickname')
    for ticker,row in rows.items():
        if not re.fullmatch(r'[A-Z]+(?:\.[A-Z]+)?',ticker): raise ValueError(f'{lang}: invalid ticker {ticker}')
        if len([x for x in re.split(r'\s*·\s*',row['tags']) if x])!=2: raise ValueError(f'{lang}: {ticker} requires exactly two tags')
source=(ROOT/'brews.js').read_text()
match=re.search(r'const menu29\s*=\s*\{',source)
if not match: raise ValueError('menu29 missing')
start=match.end()-1; depth=0; quote=None; escape=False; end=None
for i in range(start,len(source)):
    c=source[i]
    if quote:
        if escape: escape=False
        elif c=='\\': escape=True
        elif c==quote: quote=None
    elif c in ('"',"'",'`'): quote=c
    elif c=='{': depth+=1
    elif c=='}':
        depth-=1
        if depth==0: end=i+1; break
if end is None: raise ValueError('menu29 block unclosed')
js='JSON.stringify('+source[start:end]+')'
menu=json.loads(subprocess.check_output(['node','-e','process.stdout.write('+js+')'],text=True))
by_ticker={v['ticker'].upper():(k,v) for k,v in menu.items()}
if set(by_ticker)!=set(zh): raise ValueError(f'CSV/source mismatch: missing={set(zh)-set(by_ticker)}, extra={set(by_ticker)-set(zh)}')
field_map={'company_name':'name','drink_nickname':'nickname','tags':'tags','micro_conclusion':'takeaway','business_logic':'pitch'}
vessels=json.loads((ROOT/'data/v1/vessel_types.json').read_text())
codes=[item['code'] for item in vessels['types']]
if len(codes)!=13 or len(set(codes))!=13 or any(not re.fullmatch(r'[a-z]+(?:_[a-z]+)*',c) for c in codes): raise ValueError('vessel type definitions must contain 13 unique codes')
rows=vessels['mappings']
if len(rows)!=29 or len({row['ticker'] for row in rows})!=29: raise ValueError('vessel mapping must have 29 unique tickers')
vessel_by_ticker={row['ticker']:row['vessel_type'] for row in rows}
if set(vessel_by_ticker)!=set(zh) or any(code not in codes for code in vessel_by_ticker.values()): raise ValueError('vessel mapping does not match the 29 cards or allowed codes')
companies={}
for ticker in zh:
    id,brew=by_ticker[ticker]
    if '--check' in sys.argv:
        for csv_field,brew_field in field_map.items():
            expected=[zh[ticker][csv_field],en[ticker][csv_field]]
            if brew.get(brew_field)!=expected: raise ValueError(f'{ticker}: UI {brew_field} differs from source CSV')
    for csv_field,brew_field in field_map.items():
        brew[brew_field]=[zh[ticker][csv_field],en[ticker][csv_field]]
    tags=[x.strip() for x in re.split(r'\s*·\s*',zh[ticker]['tags'])]
    tags_en=[x.strip() for x in re.split(r'\s*·\s*',en[ticker]['tags'])]
    if len(tags)!=2 or len(tags_en)!=2: raise ValueError(f'{ticker}: expected exactly two tags per language')
    companies[ticker]={'id':id,'ticker':ticker,'status':'approved','vessel_type':vessel_by_ticker[ticker],**{lang:{'company_name':row['company_name'],'drink_nickname':row['drink_nickname'],'tags':re.split(r'\s*·\s*',row['tags']),'micro_conclusion':row['micro_conclusion'],'business_logic':row['business_logic']} for lang,row in [('zh',zh[ticker]),('en',en[ticker])]},'recipe':brew['legacy'] if 'legacy' in brew else {k:v for k,v in brew.items() if k not in ('ticker','name','nickname','tags','takeaway','pitch')}}
out={'schemaVersion':1,'dataVersion':'2026-12-20.2','source':'Current brews.js recipe plus bilingual MVP card CSVs','companies':companies}
path=ROOT/'data/v1/companies.public.json'
rendered=json.dumps(out,ensure_ascii=False,indent=2)+'\n'
if '--check' in sys.argv:
    if not path.exists() or path.read_text()!=rendered: raise ValueError('generated companies.public.json is stale; run build-public-data.py')
else:
    path.write_text(rendered)
print(f'validated {len(companies)} companies; wrote {path.relative_to(ROOT)}')

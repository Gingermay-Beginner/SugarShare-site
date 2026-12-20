#!/usr/bin/env python3
"""Build versioned public company data from the recipes and bilingual CSVs."""
import csv, json, pathlib, re, sys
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
recipes=json.loads((ROOT/'data/v1/recipes.json').read_text())
if set(recipes)!=set(zh) or len({x['id'] for x in recipes.values()})!=29:
    raise ValueError('Recipe IDs and CSV tickers must match the 29 companies')
vessels=json.loads((ROOT/'data/v1/vessel_types.json').read_text())
codes=[item['code'] for item in vessels['types']]
if len(codes)!=13 or len(set(codes))!=13 or any(not re.fullmatch(r'[a-z]+(?:_[a-z]+)*',c) for c in codes): raise ValueError('vessel type definitions must contain 13 unique codes')
rows=vessels['mappings']
if len(rows)!=29 or len({row['ticker'] for row in rows})!=29: raise ValueError('vessel mapping must have 29 unique tickers')
vessel_by_ticker={row['ticker']:row['vessel_type'] for row in rows}
if set(vessel_by_ticker)!=set(zh) or any(code not in codes for code in vessel_by_ticker.values()): raise ValueError('vessel mapping does not match the 29 cards or allowed codes')
companies={}
for ticker in zh:
    id=recipes[ticker]['id']
    recipe=recipes[ticker]['recipe']
    if ticker=='UNH':
        # Preserve the original v1 legacy recipe fields for existing clients.
        pair=lambda key:[row[key] for row in (zh[ticker],en[ticker])]
        recipe=dict(recipe,name='|'.join(pair('company_name')),ticker=ticker,nickname=pair('drink_nickname'),
                    tags=pair('tags'),takeaway=pair('micro_conclusion'),intro='|'.join(pair('business_logic')))
    tags=[x.strip() for x in re.split(r'\s*·\s*',zh[ticker]['tags'])]
    tags_en=[x.strip() for x in re.split(r'\s*·\s*',en[ticker]['tags'])]
    if len(tags)!=2 or len(tags_en)!=2: raise ValueError(f'{ticker}: expected exactly two tags per language')
    companies[ticker]={'id':id,'ticker':ticker,'status':'approved','vessel_type':vessel_by_ticker[ticker],**{lang:{'company_name':row['company_name'],'drink_nickname':row['drink_nickname'],'tags':re.split(r'\s*·\s*',row['tags']),'micro_conclusion':row['micro_conclusion'],'business_logic':row['business_logic']} for lang,row in [('zh',zh[ticker]),('en',en[ticker])]},'recipe':recipe}
out={'schemaVersion':1,'dataVersion':'2026-12-20.3','source':'recipes.json and bilingual card CSVs','companies':companies}
path=ROOT/'data/v1/companies.public.json'
rendered=json.dumps(out,ensure_ascii=False,indent=2)+'\n'
if '--check' in sys.argv:
    if not path.exists() or path.read_text()!=rendered: raise ValueError('generated companies.public.json is stale; run build-public-data.py')
else:
    path.write_text(rendered)
print(f'validated {len(companies)} companies; wrote {path.relative_to(ROOT)}')

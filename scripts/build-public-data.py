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
    if len(rows)<30 or any(set(row)!=set(FIELDS) or any(not row[k].strip() for k in FIELDS) for row in rows):
        raise ValueError(f'{path}: expected at least 30 complete rows with {FIELDS}')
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
        if not re.fullmatch(r'(?:[A-Z]+(?:\.[A-Z]+)?|[0-9]{5})',ticker): raise ValueError(f'{lang}: invalid ticker {ticker}')
        if len([x for x in re.split(r'\s*·\s*',row['tags']) if x])!=2: raise ValueError(f'{lang}: {ticker} requires exactly two tags')
recipes=json.loads((ROOT/'data/v1/recipes.json').read_text())
if set(recipes)!=set(zh) or len({x['id'] for x in recipes.values()})!=len(zh):
    raise ValueError('Recipe IDs and CSV tickers must match the company list')
vessels=json.loads((ROOT/'data/v1/vessel_types.json').read_text())
codes=[item['code'] for item in vessels['types']]
if len(codes)!=13 or len(set(codes))!=13 or any(not re.fullmatch(r'[a-z]+(?:_[a-z]+)*',c) for c in codes): raise ValueError('vessel type definitions must contain 13 unique codes')
rows=vessels['mappings']
if len(rows)!=len(zh) or len({row['ticker'] for row in rows})!=len(zh): raise ValueError('vessel mapping must have unique tickers for every company')
vessel_by_ticker={row['ticker']:row['vessel_type'] for row in rows}
if set(vessel_by_ticker)!=set(zh) or any(code not in codes for code in vessel_by_ticker.values()): raise ValueError('vessel mapping does not match the cards or allowed codes')
BACKDROP_FIELDS=['ticker','company_name_zh','bucket_zh','bucket_en','short_tag_zh','short_tag_en','micro_conclusion_zh','receipt_line_zh','receipt_line_en']
with (ROOT/'data/v1/receipt_backdrops.csv').open(encoding='utf-8-sig',newline='') as f:
    reader=csv.DictReader(f)
    if reader.fieldnames!=BACKDROP_FIELDS: raise ValueError('Invalid receipt backdrop columns')
    backdrop_rows=list(reader)
if len(backdrop_rows)!=len(zh) or any(any(not row[k].strip() for k in BACKDROP_FIELDS) for row in backdrop_rows):
    raise ValueError('Expected complete receipt backdrops')
backdrops={row['ticker']:row for row in backdrop_rows}
if len(backdrops)!=len(zh) or set(backdrops)!=set(zh): raise ValueError('Receipt backdrops must cover each ticker exactly once')
for ticker,row in backdrops.items():
    if row['company_name_zh']!=zh[ticker]['company_name']: raise ValueError(f'{ticker}: backdrop company name differs')
BADGE_FIELDS=['ticker','company_name_zh','company_name_en','badge1_zh','badge2_zh','badge1_en','badge2_en']
with (ROOT/'data/v1/receipt_badges.csv').open(encoding='utf-8-sig',newline='') as f:
    reader=csv.DictReader(f)
    if reader.fieldnames!=BADGE_FIELDS: raise ValueError('Invalid receipt badge columns')
    badge_rows=list(reader)
if len(badge_rows)!=len(zh) or any(any(not row[k].strip() for k in BADGE_FIELDS) for row in badge_rows):
    raise ValueError('Expected complete receipt badge rows')
badges={row['ticker']:row for row in badge_rows}
if len(badges)!=len(zh) or set(badges)!=set(zh): raise ValueError('Receipt badges must cover each ticker exactly once')
for ticker,row in badges.items():
    if row['company_name_zh']!=zh[ticker]['company_name'] or row['company_name_en']!=en[ticker]['company_name'] and (ticker,row['company_name_en'])!=('GOOGL','Alphabet / Google'):
        raise ValueError(f'{ticker}: badge company name differs')
note_keys=('risk','distortion','growth','balance')
with (ROOT/'data/v1/reading_notes.csv').open(encoding='utf-8-sig',newline='') as f:
    notes=list(csv.DictReader(f))
if len(notes)!=len(zh) or {row['ticker'] for row in notes}!=set(zh):
    raise ValueError('Reading notes must cover each ticker once')
reading_notes={}
for row in notes:
    if None in row or any(not (value or '').strip() for value in row.values()):
        raise ValueError('Incomplete reading notes: '+row['ticker'])
    reading_notes[row['ticker']]={lang:{key:row[key+'_'+lang].strip() for key in note_keys} for lang in ('zh','en')}
# Ten years of revenue and profit, from scripts/refresh-annual-history.py.
history=json.loads((ROOT/'data/v1/annual-history.json').read_text())['companies']
if not set(zh)<=set(history): raise ValueError('Annual history is missing '+', '.join(sorted(set(zh)-set(history))))
for ticker,row in history.items():
    size=len(row['years'])
    if size<3 or any(len(row[k])!=size for k in ('rev','prof','cost')) or [int(y) for y in row['years']]!=list(range(int(row['years'][0]),int(row['years'][0])+size)):
        raise ValueError(f'{ticker}: annual history needs consecutive years and matching lists')
companies={}
for ticker in zh:
    id=recipes[ticker]['id']
    recipe={k:v for k,v in recipes[ticker]['recipe'].items() if k!='receiptTag'}
    if ticker=='UNH':
        # Preserve the original v1 legacy recipe fields for existing clients.
        pair=lambda key:[row[key] for row in (zh[ticker],en[ticker])]
        recipe=dict(recipe,name='|'.join(pair('company_name')),ticker=ticker,nickname=pair('drink_nickname'),
                    tags=pair('tags'),takeaway=pair('micro_conclusion'),intro='|'.join(pair('business_logic')))
    recipe.update(history[ticker])
    tags=[x.strip() for x in re.split(r'\s*·\s*',zh[ticker]['tags'])]
    tags_en=[x.strip() for x in re.split(r'\s*·\s*',en[ticker]['tags'])]
    if len(tags)!=2 or len(tags_en)!=2: raise ValueError(f'{ticker}: expected exactly two tags per language')
    companies[ticker]={'id':id,'ticker':ticker,'status':'approved','vessel_type':vessel_by_ticker[ticker],'receipt_backdrop':{'badges':{lang:[badges[ticker]['badge1_'+lang],badges[ticker]['badge2_'+lang]] for lang in ('zh','en')},'bucket':{'zh':backdrops[ticker]['bucket_zh'],'en':backdrops[ticker]['bucket_en']},'short_tag':{'zh':backdrops[ticker]['short_tag_zh'],'en':backdrops[ticker]['short_tag_en']},'note':{'zh':backdrops[ticker]['receipt_line_zh'],'en':backdrops[ticker]['receipt_line_en']}},**{lang:{'company_name':row['company_name'],'drink_nickname':row['drink_nickname'],'tags':re.split(r'\s*·\s*',row['tags']),'micro_conclusion':row['micro_conclusion'],'business_logic':row['business_logic']} for lang,row in [('zh',zh[ticker]),('en',en[ticker])]},'recipe':recipe}
    companies[ticker]['reading_notes']=reading_notes[ticker]
out={'schemaVersion':1,'dataVersion':'2026-12-26.5','source':'recipes.json and bilingual card CSVs','companies':companies}
path=ROOT/'data/v1/companies.public.json'
rendered=json.dumps(out,ensure_ascii=False,indent=2)+'\n'
if '--check' in sys.argv:
    if not path.exists() or path.read_text()!=rendered: raise ValueError('generated companies.public.json is stale; run build-public-data.py')
else:
    path.write_text(rendered)
print(f'validated {len(companies)} companies; wrote {path.relative_to(ROOT)}')

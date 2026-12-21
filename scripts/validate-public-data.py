#!/usr/bin/env python3
"""Dependency-free validation of the public JSON and vessel mapping mirrors."""
import csv,json,pathlib,re
root=pathlib.Path(__file__).resolve().parents[1]/'data/v1'
public=json.loads((root/'companies.public.json').read_text())
vessels=json.loads((root/'vessel_types.json').read_text())
schema=json.loads((root/'vessel_type.schema.json').read_text())
codes={item['code'] for item in vessels['types']}
assert public['schemaVersion']==vessels['schemaVersion']==1
assert len(codes)==13 and codes==set(schema['properties']['mappings']['items']['properties']['vessel_type']['enum'])
assert all(re.fullmatch(r'[a-z]+(?:_[a-z]+)*',code) for code in codes)
assert len(vessels['mappings'])==len(public["companies"])
mapping={row['ticker']:row['vessel_type'] for row in vessels['mappings']}
assert len(mapping)==len(public["companies"]) and set(mapping)==set(public['companies'])
assert all(re.fullmatch(r'(?:[A-Z]+(?:\.[A-Z]+)?|[0-9]{5})',ticker) and code in codes for ticker,code in mapping.items())
for ticker,card in public['companies'].items():
    assert card['ticker']==ticker and card['status']=='approved' and card['vessel_type']==mapping[ticker]
    for lang in ('zh','en'):
        assert all(isinstance(card['receipt_backdrop'][key][lang],str) and card['receipt_backdrop'][key][lang].strip() for key in ('bucket','short_tag','note'))
        assert len(card['receipt_backdrop']['badges'][lang])==2 and all(card['receipt_backdrop']['badges'][lang])
        notes=card['reading_notes'][lang]
        assert all(isinstance(notes[key],str) and notes[key].strip() for key in ('risk','distortion','growth','balance'))
        copy=card[lang]
        assert len(copy['tags'])==2 and all(copy['tags'])
        assert all(isinstance(copy[key],str) and copy[key].strip() for key in ('company_name','drink_nickname','micro_conclusion','business_logic'))
with (root/'vessel_type_mapping_29.csv').open(encoding='utf-8-sig',newline='') as f:
    rows=list(csv.DictReader(f))
assert len(rows)==len(public["companies"]) and {row['ticker'] for row in rows}==set(mapping)
for row in rows:
    card=public['companies'][row['ticker']]
    assert row['vessel_type']==card['vessel_type']
    for lang in ('zh','en'):
        assert row['company_name_'+lang]==card[lang]['company_name']
        assert row['drink_nickname_'+lang]==card[lang]['drink_nickname']
print('validated schema fields, public cards, vessel mappings and CSV mirror')

with (root/'receipt_backdrops.csv').open(encoding='utf-8-sig',newline='') as f:
    backdrop_rows=list(csv.DictReader(f))
assert len(backdrop_rows)==len(public["companies"]) and {row['ticker'] for row in backdrop_rows}==set(public['companies'])
for row in backdrop_rows:
    entry=public['companies'][row['ticker']]['receipt_backdrop']
    for lang in ('zh','en'):
        assert entry['bucket'][lang]==row['bucket_'+lang]
        assert entry['short_tag'][lang]==row['short_tag_'+lang]
        assert entry['note'][lang]==row['receipt_line_'+lang]
print('validated receipt backdrops')

with (root/'receipt_badges.csv').open(encoding='utf-8-sig',newline='') as f:
    badge_rows=list(csv.DictReader(f))
assert len(badge_rows)==len(public["companies"]) and {row['ticker'] for row in badge_rows}==set(public['companies'])
for row in badge_rows:
    entry=public['companies'][row['ticker']]['receipt_backdrop']['badges']
    for lang in ('zh','en'):
        assert entry[lang]==[row['badge1_'+lang],row['badge2_'+lang]]
print('validated bilingual dual-badge receipts')

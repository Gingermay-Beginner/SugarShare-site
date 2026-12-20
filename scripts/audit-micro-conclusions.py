#!/usr/bin/env python3
"""Audit Chinese micro conclusions before publishing card data."""
import csv,pathlib,sys
root=pathlib.Path(__file__).resolve().parents[1]
path=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'data/v1/cards_zh.csv'
BANNED_JARGON=('大盘','底盘','景气','换机','起盘','弹性','容错','续费率','毛利','叙事','变现','履约')
AMBIGUOUS_VERBS=('改写','重塑','演进','重构')
OVERLAP=('订阅','抽成','广告','换电','拼团','保费')
def audit(text,logic):
    return ([f'BANNED_JARGON:{word}' for word in BANNED_JARGON if word in text]
          + [f'AMBIGUOUS_VERB:{word}' for word in AMBIGUOUS_VERBS if word in text]
          + [f'LOGIC_OVERLAP:{word}' for word in OVERLAP if word in text and word in logic])
with path.open(encoding='utf-8-sig',newline='') as f:
    rows=list(csv.DictReader(f))
issues=[(row['ticker'],audit(row['micro_conclusion'],row['business_logic'])) for row in rows]
issues=[(ticker,found) for ticker,found in issues if found]
for ticker,found in issues: print(f'{ticker}: {", ".join(found)}')
print(f'{len(rows)} rows audited; {len(issues)} flagged')
if issues: sys.exit(1)

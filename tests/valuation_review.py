import copy
import json
import tempfile
import runpy
import sys
import unittest
from pathlib import Path

scripts=Path(__file__).resolve().parents[1]/'scripts'
sys.path.insert(0,str(scripts))
from valuation_review import read, audit, validate

refresh=runpy.run_path(str(scripts/'refresh-valuations.py'))['refresh']
snapshot=read('valuation-snapshot')
latest=max(r['date'] for r in snapshot['companies'].values())


class ReviewTests(unittest.TestCase):
    def test_invalid_inputs(self):
        row=snapshot['companies']['pltr']
        validate('example',row)
        for change in [dict(metric='PS'),dict(date=row['review_by']),dict(net_millions=-1),
                       dict(reason=''),dict(review=dict(row['review'],eps=-1)),dict(past=[])]:
            with self.assertRaises(ValueError):
                validate('example',dict(row,**change))

    def test_turnaround(self):
        row=copy.deepcopy(snapshot['companies']['aapl'])
        row['annual']=[row['fy'],-1]
        with self.assertRaisesRegex(ValueError,'turnaround requires M2'):
            validate('example',row)
        row['mode']='M2'
        validate('example',row)
        row['ps']=None
        with self.assertRaisesRegex(ValueError,'cross-check missing'):
            validate('example',row)

    def test_ev_recovery(self):
        for key in ('li','nio','rivn'):
            candidate=copy.deepcopy(snapshot)
            # Keep synthetic test data within its review window regardless of today's quotes.
            for item in candidate['companies'].values():
                item['review_by']='2099-01-01'
            r=candidate['companies'][key]
            if r['mode']!='M3':
                continue
            r.update(net_millions=10,eps=0.5,ocf_millions=8)
            with self.assertRaisesRegex(ValueError,'needs reviewed P/E'):
                refresh(candidate,r['date'])
            r.update(metric='PE',mode='M1',benchmark='SP500',now=25,ttm_month="Dec '26")
            if 'review' in r:
                r['review'].update(net_millions=10,eps=0.5,history_metric='PE',mode='M1')
            with self.assertRaisesRegex(ValueError,'fresh P/E history'):
                refresh(candidate,r['date'])
            r.update(past=[None]*5,excluded_fy=[])
            # A synthetic turnaround needs its own same-day market observation.
            if r['date']!=candidate['benchmarks']['SP500']['date']:
                candidate.setdefault('previous_benchmarks',{}).setdefault(r['date'],{})['SP500']=dict(
                    candidate['benchmarks']['SP500'],date=r['date'])
            with tempfile.TemporaryDirectory() as folder:
                dest=Path(folder)/'test.json'
                refresh(candidate,latest,dest)
                result=json.loads(dest.read_text())['companies'][key]
                self.assertEqual(result['mode'],'M2')
                self.assertTrue(result['turned_profitable'])
                self.assertNotIn('peer_note',result)
                r['ocf_millions']=None
                with self.assertRaisesRegex(ValueError,'cross-check missing'):
                    refresh(candidate,latest,dest)
                self.assertEqual(json.loads(dest.read_text())['companies'][key],result)

    def test_all_market_dates(self):
        caps=read('market-caps')['companies']
        for k in snapshot['companies']:
            with self.subTest(k=k), self.assertRaisesRegex(ValueError,'market cap date'):
                audit(snapshot,caps={**caps,k:dict(caps[k],date='2000-01-01')})

    def test_late_benchmark(self):
        from valuation_daily import merge
        import datetime as dt
        k='aapl'
        fixture=copy.deepcopy(snapshot)
        row=fixture['companies'][k]
        row['review_by']='2099-01-01'
        day=(dt.date.fromisoformat(latest)+dt.timedelta(days=1)).isoformat()
        caps=read('market-caps')['companies']
        quote=dict(ticker=row['ticker'],date=day,close=200,PE=25,PS=8)
        cap=dict(caps[k],date=day,close=200)
        first=dict(companies={k:dict(quote=quote,cap=cap,period=row['ttm_month'])},benchmarks={})
        old,unchanged=merge(fixture,caps,[first],day)
        self.assertEqual(old['companies'][k],row)
        self.assertEqual(unchanged,caps)
        ref=dict(snapshot['benchmarks']['SP500'],date=day)
        second=dict(companies={},benchmarks={'SP500':ref})
        new,paired=merge(fixture,caps,[first,second],day)
        self.assertEqual(new['companies'][k]['date'],day)
        self.assertEqual(paired[k],cap)
        self.assertEqual(new['companies'][k]['now'],25)
        self.assertEqual(new['companies']['msft'],snapshot['companies']['msft'])

    def test_close_and_trading_day(self):
        from valuation_daily import series, exchange_day
        import datetime as dt
        live=dt.datetime(2026,12,30,15,tzinfo=dt.timezone.utc)
        self.assertEqual(exchange_day(live,False),'2026-12-29')
        self.assertEqual(exchange_day(live,True),'2026-12-30')
        quote='uid:"MSFT" price:"USD" ,td:"2026-12-30",cl:461.84,p:465,c:3,marketCap:10000 '
        table=quote+'Last Close Price 461.84 PE Ratio 24.28 Forward PE Ratio 19 PS Ratio 9.90 '
        hist=quote+'Dec 30, 2026 462 465 460 465 465 0.7% 100 Dec 29, 2026 465 465 459 461.84 461.84 -0.41% 100'
        result=series('MSFT',table,hist,'2026-12-29')
        self.assertEqual(result['PE'],24.28)
        self.assertNotIn('cap',result)
        with self.assertRaises(ValueError):
            series('MSFT',table,hist,'2026-12-30')
        with self.assertRaises(ValueError):
            series('AAPL',table,hist,'2026-12-29')

    def test_cap_only_after_close(self):
        from valuation_daily import capital
        quote=dict(date='2026-12-29',ticker='00700',close=348.2,changePct=-1.02,cap=3173964000000)
        with self.assertRaises(ValueError):
            capital(quote,None,lambda url:'{"date":"2026-12-28"}')
        result=capital(quote,None,lambda url:'{"date":"2026-12-29","base":"USD","amount":1,"rates":{"HKD":7.8377}}')
        self.assertEqual(result['marketCapUSD'],round(quote['cap']/7.8377))

    def test_source_period(self):
        from valuation_daily import index_value
        self.assertEqual(index_value('SP500','As of market close on December 29, 2026, the S&P 500 is up. The forward P/E ratio is 18.00, and the trailing P/E ratio is 20.48,'),('2026-12-29',20.48))
        self.assertEqual(index_value('SP500_PS','Last update: 2026-12-29 P/S (TTM) Updated Dec 28, 2026 S&P 500 P/S Ratio currently stands at 3.37x'),('2026-12-28',3.37))

    def test_book_context(self):
        from valuation_daily import index_value, merge
        self.assertEqual(index_value('SP500_PB','S&P 500 Price to Book Value was 5.088 as of 2026-12-29'),('2026-12-29',5.088))
        page='Last S&P 500 P/B Ratio : 4.90x Last update: 2026-12-28 Updated Dec 28, 2026 S&P 500 P/B Ratio currently stands at 4.90x'
        self.assertEqual(index_value('SP500_PB',page),('2026-12-28',4.9))
        with self.assertRaises(ValueError):
            index_value('SP500_PB',page.replace('at 4.90x','at 4.88x'))
        old=copy.deepcopy(snapshot)
        ref=old['benchmarks']['SP500_PB']
        day=old['companies']['brkb']['date']
        ref['date']='2000-01-01'
        batch=dict(companies={},benchmarks={'SP500_PB':dict(ref,date=day)})
        merged,_=merge(old,read('market-caps')['companies'],[batch],latest)
        self.assertEqual(merged['benchmarks']['SP500_PB']['date'],day)

    def test_coverage(self):
        audit(snapshot)
        for field in ('aapl','shop','rivn'):
            candidate=copy.deepcopy(snapshot)
            del candidate['companies'][field]
            with self.assertRaises(ValueError):
                audit(candidate)

    def test_sales_benchmarks(self):
        for code in ('GEMI','SP500_PS'):
            for change in (dict(date='2000-01-01'),dict(metric='PE'),dict(basis='Run-Rate'),
                           dict(value=0),dict(peer=code=='SP500_PS')):
                candidate=copy.deepcopy(snapshot)
                candidate['benchmarks'][code].update(change)
                with self.assertRaises(ValueError):
                    audit(candidate)

    def test_expiry_and_benchmark(self):
        with self.assertRaises(ValueError):
            audit(snapshot,'2099-01-01')
        candidate=copy.deepcopy(snapshot)
        candidate['benchmarks']['SP500']['date']='2000-01-01'
        with self.assertRaises(ValueError):
            refresh(candidate,snapshot['companies']['aapl']['date'])


if __name__=='__main__':
    unittest.main()

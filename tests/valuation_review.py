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
            with tempfile.TemporaryDirectory() as folder:
                dest=Path(folder)/'test.json'
                refresh(candidate,r['date'],dest)
                result=json.loads(dest.read_text())['companies'][key]
                self.assertEqual(result['mode'],'M2')
                self.assertTrue(result['turned_profitable'])
                self.assertNotIn('peer_note',result)
                r['ocf_millions']=None
                with self.assertRaisesRegex(ValueError,'cross-check missing'):
                    refresh(candidate,r['date'],dest)
                self.assertEqual(json.loads(dest.read_text())['companies'][key],result)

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

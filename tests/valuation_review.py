import copy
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

    def test_coverage(self):
        audit(snapshot)
        for field in ('aapl','shop','rivn'):
            candidate=copy.deepcopy(snapshot)
            del candidate['companies'][field]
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

const assert=require('node:assert/strict');
const fs=require('node:fs');
const [row,values]=new Function(fs.readFileSync('valuation.js','utf8')+';return [forwardPeRow,valuations]')();
const data={version:1,provider:'GuruFocus',metric:'forward_pe_ratio',companies:{AAPL:{date:'2026-12-20',value:20}}};
const today=Date.UTC(2026,11,21);
assert.equal(row(data,'AAPL',today).value,20);
assert.equal(row(data,'KO',today),null);
assert.equal(row(data,'AAPL',today+8*86400000),null);
assert.equal(row(data,'AAPL',today-2*86400000),null);
for(const value of [null,0,-3,Infinity,'20']){
  data.companies.AAPL.value=value;
  assert.equal(row(data,'AAPL',today),null);
}
const file='data/v1/forward-pe.json';
if(fs.existsSync(file)){
  const snap=JSON.parse(fs.readFileSync(file));
  const tickers=Object.fromEntries(Object.entries(require('../data/v1/companies.public.json').companies).map(([t,c])=>[c.id,t]));
  Object.assign(tickers,{tencent:'00700',mo:'MO'});
  const ids=Object.keys(values).filter(id=>values[id].metric==='PE');
  for(const id of ids)assert.ok(row(snap,tickers[id],Date.now()),id);
  console.log(ids.length+' P/E cards with recent forecasts');
}

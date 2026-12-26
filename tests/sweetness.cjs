const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=JSON.parse(fs.readFileSync('data/v1/sweetness.v2.json','utf8'));
const render=new Function('snapshot',fs.readFileSync('valuation.js','utf8')+
  '\nsweetnessSnapshot=snapshot;return historicalValuation;')(data);
for(const lang of [0,1]){
  const tr=text=>text.split('|')[lang];
  const tx=render('tencent','00700',tr);
  assert.doesNotMatch(tx,/标普|S&P 500|streetstats|stocks\/00700/);
  for(const value of ['11.38','9.88','14.9','21.6',tr('过去 5 个财年末|Past 5 fiscal year-ends'),'18.44','15%','quote/hkg/0700/',tr('恒生指数|Hang Seng Index')])assert.ok(tx.includes(value),value);
  assert.deepEqual([...tx.matchAll(/receipt-tag candidate">([^<]+)/g)].map(m=>m[1]),[tr('微糖|Mild'),tr('标准糖|Balanced')]);
  for(const [ticker,id,count] of [['AAPL','aapl',1],['NVDA','nvda',1],['COST','cost',2],['TSM','tsm',2],['RIVN','rivn',0],['AMZN','amzn',2],['MSFT','msft',2],['KO','cola',1],['TSLA','tsla',1]]){
    const html=render(id,ticker,tr);
    assert.doesNotMatch(html,/待复核|[Pp]ending|receipt-tag locked|undefined|NaN/);
    assert.equal((html.match(/receipt-tag candidate/g)||[]).length,count);
    assert.equal((html.match(/class="sugar-rule /g)||[]).length,3);
    assert.match(html,/sugar-rule current-tube/);
    if(id==='msft'||id==='cola'){
      const selected=[...html.matchAll(/receipt-tag candidate">([^<]+)/g)].map(m=>m[1]);
      assert.deepEqual(selected,[['微糖','标准糖','全糖'],['Mild','Balanced','Full']][lang].slice(id==='msft'?0:2,id==='msft'?2:3));
    }
    if(id==='tsla')assert.ok(html.includes(tr(data.expectations.TSLA.line)));
    if(data.companies[ticker])assert.match(html,/Needs Audit/);
    if(!count)assert.doesNotMatch(html,/class="tag receipt-tag/);
  }
}
const all=new Function('snapshot',fs.readFileSync('valuation.js','utf8')+
  '\nsweetnessSnapshot=snapshot;return {screenSugar,valuations,sugarComparison};')(data);
const cards=require('../data/v1/companies.public.json').companies;
const zh=s=>s.split('|')[0];
for(const [id,base] of Object.entries(all.valuations)){
  const ticker=Object.keys(cards).find(t=>cards[t].id===id)??(id==='tencent'?'00700':id.toUpperCase());
  const result=all.screenSugar(id,ticker,zh);
  if(base.metric!=='PE'||base.benchmark){
    assert.notEqual(result.benchmark?.title,'标普 500');
    continue;
  }
  const row=data.companies[ticker];
  assert.ok(row,ticker);
  if(row.close_usd!=null)assert.equal(row.now,Number((row.close_usd/row.ttm_eps_usd).toFixed(2)),ticker);
  assert.equal(result.date,data.as_of_date);
  assert.equal(result.benchmark.date,data.as_of_date);
  assert.equal(result.benchmark.value,data.benchmarks.PE.value);
  assert.equal(result.own,row.anchor_self_hist,ticker);
  assert.equal(result.external,row.anchor_benchmark,ticker);
  assert.deepEqual(result.candidates,row.sweetness_candidate_tiers,ticker);
  assert.ok(result.candidates.length,ticker);
  const delta=Math.round((row.now/data.benchmarks.PE.value-1)*100);
  if(delta)assert.ok(all.sugarComparison(result,zh).includes((delta>0?'高':'低')+'约 '+Math.abs(delta)+'%'),ticker);
  for(const lang of [0,1])assert.doesNotMatch(render(id,ticker,s=>s.split('|')[lang]),/undefined|NaN|2026-12-11/);
}
const apple=data.companies.AAPL;
apple.as_of_date='2000-01-01';
assert.equal(all.screenSugar('aapl','AAPL',zh).benchmark,null);
delete apple.as_of_date;
const reference=data.benchmarks.PE;
delete data.benchmarks.PE;
assert.doesNotMatch(render('msft','MSFT',zh),/标普 500|receipt-tag candidate/);
data.benchmarks.PE=reference;
const card=()=>render('aapl','AAPL',s=>s.split('|')[0]);
apple.sweetness_candidate_tiers=[];
assert.match(card(),/receipt-tag candidate">全糖/);
apple.sweetness_candidate_tiers=['Mild'];
assert.doesNotMatch(card(),/receipt-tag candidate/);
apple.sweetness_candidate_tiers=['Full'];
Object.assign(apple,{sweetness_status:'Locked',sweetness_tier:'Full'});
assert.doesNotMatch(card(),/receipt-tag locked/);
data.basis='Continuous history';
Object.assign(apple,{rule_type:'continuous',history_percentile:0.83,history_sufficient:true,basis_matched:true,exceptions_cleared:true});
assert.match(card(),/receipt-tag locked/);
apple.history_percentile=0.1;
assert.doesNotMatch(card(),/receipt-tag locked/);
console.log('Sweetness tiers, audit states and comparisons passed');

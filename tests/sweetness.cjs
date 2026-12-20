const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=JSON.parse(fs.readFileSync('data/v1/sweetness.v2.json','utf8'));
const render=new Function('snapshot',fs.readFileSync('valuation.js','utf8')+
  '\nsweetnessSnapshot=snapshot;return historicalValuation;')(data);
for(const lang of [0,1]){
  const tr=text=>text.split('|')[lang];
  const tx=render('tencent','00700',tr);
  assert.doesNotMatch(tx,/标普|S&P 500|streetstats|stocks\/00700/);
  for(const value of ['11.38','9.88','14.88','21.63','18.44','15%','quote/hkg/0700/',tr('恒生指数|Hang Seng Index')])assert.ok(tx.includes(value),value);
  assert.deepEqual([...tx.matchAll(/receipt-tag candidate">([^<]+)/g)].map(m=>m[1]),[tr('微糖|Mild'),tr('标准糖|Balanced')]);
  for(const [ticker,id,count] of [['AAPL','aapl',1],['NVDA','nvda',1],['COST','cost',2],['TSM','tsm',2],['RIVN','rivn',0],['AMZN','amzn',2],['MSFT','msft',2],['KO','cola',2],['TSLA','tsla',1]]){
    const html=render(id,ticker,tr);
    assert.doesNotMatch(html,/待复核|[Pp]ending|receipt-tag locked|undefined|NaN/);
    assert.equal((html.match(/receipt-tag candidate/g)||[]).length,count);
    assert.equal((html.match(/class="sugar-rule /g)||[]).length,3);
    assert.match(html,/sugar-rule current-tube/);
    if(id==='msft'||id==='cola'){
      const selected=[...html.matchAll(/receipt-tag candidate">([^<]+)/g)].map(m=>m[1]);
      assert.deepEqual(selected,[['微糖','标准糖','全糖'],['Mild','Balanced','Full']][lang].slice(id==='msft'?0:1,id==='msft'?2:3));
    }
    if(id==='tsla')assert.ok(html.includes(tr(data.expectations.TSLA.line)));
    if(data.companies[ticker])assert.match(html,/Needs Audit/);
    if(!count)assert.doesNotMatch(html,/class="tag receipt-tag/);
  }
}
const apple=data.companies.AAPL;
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

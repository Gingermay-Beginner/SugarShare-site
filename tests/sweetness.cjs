const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=require('../data/v1/valuation-snapshot.json');
const words=require('../data/v1/valuation-i18n.json');
const api=new Function('data','words',fs.readFileSync('valuation.js','utf8')+`
installValuationData(data,words);
return {sugarRulers,screenSugar,historicalValuation,sweetnessIndex,valuationHelp,sweetnessTitle,screenLabel};
`)(data,words);
const positions=['Low','Mid','High'];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)
  assert.equal(api.sweetnessIndex(positions[a],positions[b]),[[0,1,null],[1,2,3],[null,3,4]][a][b]);
for(const [key,entry] of Object.entries(words)){
  assert.ok(entry.zh&&entry.en,key);
  assert.deepEqual(entry.en.match(/\{\w+\}/g)?.sort(),entry.zh.match(/\{\w+\}/g)?.sort(),key);
}
for(const lang of [0,1]){
  const tr=s=>s.split('|')[lang];
  for(const [id,r] of Object.entries(data.companies)){
    const s=api.screenSugar(id,r.ticker,tr);
    const html=api.historicalValuation(id,r.ticker,tr);
    assert.doesNotMatch(html,/Needs Audit|待复核|undefined|NaN|\{\w+\}/,id);
    assert.ok(html.includes(r.now.toFixed(2))&&html.includes(r.date),id);
    assert.equal((html.match(/<h4>/g)||[]).length,3);
    assert.ok(html.includes('popovertarget="sugar-help"'));
    assert.ok(html.includes(api.screenLabel(s,tr))&&html.includes(api.sweetnessTitle(s,tr)));
    assert.equal((html.match(/receipt-tag (candidate|locked)/g)||[]).length,Number(s.level!==null));
    assert.equal(html.includes('class="pe-tabs"'),r.metric==='PE');
    if(s.conflict||r.metric!=='PE'||s.thin)assert.equal(s.level,null);
    if(r.mode==='M2')assert.ok(html.includes(r.ps.toFixed(2))&&html.includes(tr(r.reason)));
    if(r.show_nasdaq_subline)assert.ok(html.includes(tr(r.secondary_benchmark)));
    if(id==='tencent')assert.doesNotMatch(html,/标普|S&P 500|streetstats/);
    if(id==='aapl')assert.ok(html.includes(String(Math.round(r.now))));
  }
}
const tr=s=>s.split('|')[1];
const apple=data.companies.aapl,original={...apple};
const screen=()=>api.screenSugar('aapl','AAPL',tr);
Object.assign(apple,{status:'Locked',now:10,past:[1,2,3,4,5]});
assert.equal(screen().conflict,true);
assert.equal(screen().level,null);
assert.equal(screen().locked,false);
Object.assign(apple,{now:40,past:[1,2,null,null,null]});
assert.deepEqual(screen().reliability,['rel.insufficient']);
Object.assign(apple,{past:[1,2,3,4,5]});
assert.equal(screen().locked,false);
apple.date='2000-01-01';
assert.equal(screen().level,null);
Object.assign(apple,original);
console.log(Object.keys(data.companies).length+' bilingual valuation cards and all nine anchor combinations passed');

// Exercise the comparison entry point before any company has been opened.
async function compare(lang){
  const window={},document={documentElement:{lang},currentScript:{src:'https://example.org/app/comparison.js'},baseURI:'https://example.org/app/'};
  const fetch=async path=>({ok:true,json:async()=>String(path).endsWith('valuation-i18n.json')?words:data});
  const source=['brews.js','valuation.js','comparison.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
  new Function('window','document','fetch','cards',source+'\ninstallCards(cards);')(window,document,fetch,require('../data/v1/companies.public.json'));
  const targets=Object.keys(data.companies).map(brew=>({isConnected:true,closest:()=>({dataset:{brew}})}));
  const cmp=window.SugarComparison;
  assert.match(cmp.details(['aapl','shop'],(_,html)=>html,String),/data-compare-sugar/);
  cmp.loadValues({querySelectorAll:()=>targets},String);
  await new Promise(resolve=>setImmediate(resolve));
  for(const target of targets){
    const id=target.closest().dataset.brew;
    assert.ok(target.innerHTML?.includes('popovertarget="sugar-help-'+id+'"'),id);
    assert.doesNotMatch(target.innerHTML,/undefined|NaN/);
  }
}
Promise.all(['zh','en'].map(compare)).then(()=>console.log('Both comparison views passed'));

// The history ruler distinguishes the lower tail, the historical band and the upper tail.
const cola=api.sugarRulers({valid:[22.94,25,28.83],now:28,mode:'M1',metric:'PE',reason:'test',points:[]},'PE',tr,String,5);
const range=cola.split('sugar-rule range-tube')[1].split('</div>')[0];
assert.match(range,/below-range.*<i><\/i>.*after-end/);
assert.equal((cola.match(/below-range/g)||[]).length,(range.match(/below-range/g)||[]).length);

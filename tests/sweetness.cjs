const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=require('../data/v1/valuation-snapshot.json');
const words=require('../data/v1/valuation-i18n.json');
const api=new Function('data','words',fs.readFileSync('valuation.js','utf8')+`
installValuationData(data,words);
return {sweetnessScaleFor,sugarRulers,screenSugar,historicalValuation,sweetnessIndex,valuationHelp,sweetnessTitle,screenLabel};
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
    assert.doesNotMatch(html,/这杯|基底|配料|连续历史分位|有效财年末|年度样本|代理口径|这档甜度|this cup|proxy basis|valid year-ends|annual samples?|(?:continuous|consecutive) historical percentiles?/i,id);
    assert.ok(html.includes(tr('现在的估值算高吗？|Is the current valuation high?')));
    assert.equal(html.includes(tr('按当前利润算，大概要等几年？|How many years would it take at current earnings?')),r.mode==='M1');
    assert.doesNotMatch(html,/市场对这家公司的预期|market’s expectations|估值预期说明/);
    const sweetness=html.split('<article class="own-history sweetness">')[1];
    assert.ok(sweetness.split('<h2>')[0].includes(`<small class="metric-date">${r.date}</small>`),id);
    if(r.metric!=='price'){
      assert.doesNotMatch(html,/渐隐为超出范围|beyond scale|range-tube over/);
      assert.match(html,/--slots:(3[0-9]|4[0-5]);/);
      if(!s.thin)assert.match(html,/history-high/);
    }
    const headings=[...html.matchAll(/<h4>(.*?)<\/h4>/g)].map(m=>m[1]);
    assert.deepEqual(headings,lang?['Why this read','How to read this tier','Which numbers this uses']:
      [s.locked?'为什么这样判断':'为什么先不拍板','怎么理解这档估值','用的是哪份数据']);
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
assert.match(fs.readFileSync('brew.css','utf8'),/\.sugar-rule\.external\{--tube-tint:#e8eae9\}/);
assert.equal((range.match(/below-range/g)||[]).length,22);
assert.equal((range.match(/after-end/g)||[]).length,1);

const drawGuides=(valid,thin=false)=>api.sugarRulers({valid,thin,now:28,mode:'M1',metric:'PE',reason:'test',points:[],own:'High',external:'High',benchmark:{title:'Market',value:20}},'PE',tr,String,5);
const guides=drawGuides([22.94,25,28.83]);
assert.deepEqual([...guides.matchAll(/--first:([\d.]+);--last:([\d.]+)/g)].map(m=>[+m[1],+m[2]]),
  [[0,27.5/30],[22.5/30,28.5/30],[0,19.5/30]]);
assert.match(guides,/sugar-rule external".*?<div class="track" style="--first:0;--last:0.65"/);
assert.deepEqual([...guides.matchAll(/class="sugar-guide ([\w-]+)" style="--at:([\d.]+)"/g)].map(m=>[m[1],Number(m[2])]),
  [['history-low',22.5/30],['history-high',28.5/30],['benchmark-guide',19.5/30]]);
assert.match(drawGuides([22,25,400]),/sugar-guide history-high/);
for(const [max,step] of [[20,1],[45,1],[45.01,2],[90,2],[114.74,3],[135,3],[136,5],[226,10],[451,20],[1697,50]]){
  const {unit,slots}=api.sweetnessScaleFor(max,max,true);
  assert.equal(unit,step);
  assert.ok(slots>=30&&slots<=45&&unit*slots>=max);
}
const nvda=api.sugarRulers({valid:[37.98,47.93,50.65,58.55,114.74],now:15.24,mode:'M1',metric:'PE',own:'Low',benchmark:{title:'S&P 500',value:20.59}},'PE',tr,String,5);
assert.match(nvda,/1 pearl ≈ 3 years/);
assert.match(nvda,/--slots:39;/);
assert.equal((nvda.match(/class="sugar-guide /g)||[]).length,3);
assert.doesNotMatch(nvda,/beyond scale|range-tube over/);
assert.doesNotMatch(drawGuides([22],true),/sugar-guide history-/);

const summaryFor=now=>api.sugarRulers({valid:[18,22,30],now,mode:'M1',metric:'PE',reason:'test',points:[],own:'High',benchmark:{title:'S&P 500',value:20.59}},'PE',tr,String,5);
assert.match(summaryFor(27.75),/about 35% above the S&amp;P 500/);
assert.match(summaryFor(18),/about 13% below the S&amp;P 500/);
assert.match(summaryFor(20.59),/close to the S&amp;P 500/);

// Multiples share a common scale without clipping, including outliers and fractions.
for(const [metric,now,low,high,step] of [
  ['PE',22.16,31.77,51.61,1.5],['PE',110.42,59.36,758.99,20],
  ['PS',4.95,2.55,14.22,.4],['PS',.77,1.06,7.67,.2],
  ['PS',.35,1.01,8.86,.25],['PS',2.96,2.73,10.24,.3],['PB',1.64,1.3,1.51,.05]
]){
  const scale=api.sweetnessScaleFor(Math.max(now,high),now,false);
  assert.equal(scale.unit,step);
  assert.ok(scale.unit*scale.slots>=Math.max(now,high));
  const chart=api.sugarRulers({valid:[low,low,high],now,metric,mode:'M2',reason:'test'},metric,tr,String,5);
  assert.ok(chart.includes('1 pearl ≈ '+step+'×'));
  assert.match(chart,/history-high/);
}
for(const lang of [0,1]){
  const local=t=>t.split('|')[lang];
  const chart=(now,low,high,ref)=>api.sugarRulers({
    mode:'M1',metric:'PE',now,valid:[low,low,high],benchmark:{title:'S&P 500',value:ref},own:'Mid'
  },'PE',local,String,5);
  const msft=chart(24.36,20.72,37.69,20.59);
  assert.match(msft,/data-shared="history-low benchmark-guide"/);
  assert.ok(msft.includes(local('同一格内的数值：历史下限、S&amp;P 500|Values sharing a two-tone mark: historical low + S&amp;P 500')));
  assert.equal((msft.match(/class="sugar-guide /g)||[]).length,2);
  assert.match(chart(20.02,21.76,32.32,20.59),/data-shared="benchmark-guide current"/);
  assert.match(chart(10.87,10.44,53.15,20.59),/data-shared="history-low current"/);
  const same=chart(20.3,20.1,20.9,20.6);
  assert.equal((same.match(/class="sugar-guide /g)||[]).length,1);
  assert.match(same,/data-shared="history-low history-high benchmark-guide current"/);
  assert.doesNotMatch(chart(27.75,22.94,28.83,20.59),/data-shared/);
}

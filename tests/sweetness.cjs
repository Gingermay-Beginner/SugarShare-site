const assert=require('node:assert/strict');
const fs=require('node:fs');
const data=require('../data/v1/valuation-snapshot.json');
const words=require('../data/v1/valuation-i18n.json');
const api=new Function('data','words','previewingPass',fs.readFileSync('valuation.js','utf8')+`
installValuationData(data,words);
return {salesCup,salesReference,salesScenario,operatingSignals,sweetnessScaleFor,sugarRulers,screenSugar,historicalValuation,sweetnessIndex,valuationHelp,sweetnessTitle,screenLabel};
`)(data,words,()=>pass);
let pass=true;
{
  const date=data.companies.rivn.date;
  const refs=data.benchmarks.SP500_PS.date===date?data.benchmarks:data.previous_benchmarks[date];
  const ref=refs.SP500_PS;
  for(const change of [{date:'2000-01-01'},{metric:'PE'},{basis:'annualized'},{peer:true},{value:0},null]){
    refs.SP500_PS=change&&{...ref,...change};
    const screen=api.screenSugar('rivn','RIVN',s=>s.split('|')[0]);
    assert.equal(screen.marketPS,null);
    assert.equal(screen.benchmark.peer,true);
    assert.equal(screen.level,null);
  }
  refs.SP500_PS=ref;
}
{
  const row=data.companies.brkb;
  const saved=data.benchmarks.SP500_PB;
  const ref={...saved,date:row.date,metric:'PB',peer:false,value:5.088};
  for(const lang of [0,1]){
    const tr=text=>text.split('|')[lang];
    for(const invalid of [null,{metric:'PE'},{peer:true},{date:'2001-01-01'},{value:0}]){
      data.benchmarks.SP500_PB={...ref,...invalid};
      const result=api.screenSugar('brkb',row.ticker,tr);
      const html=api.historicalValuation('brkb',row.ticker,tr);
      assert.equal(result.level,null);
      assert.equal(result.external,'NA');
      assert.equal(result.conflict,false);
      assert.equal(!!result.marketPB,!invalid);
      assert.ok(html.includes(invalid?tr('暂无同日数据|No same-day data'):'5.09×'));
      assert.equal(html.includes(ref.source),!invalid);
    }
  }
  data.benchmarks.SP500_PB=saved;
}
const positions=['Low','Mid','High'];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)
  assert.equal(api.sweetnessIndex(positions[a],positions[b]),[[0,1,null],[1,2,3],[null,3,4]][a][b]);
for(const [key,entry] of Object.entries(words)){
  assert.ok(entry.zh&&entry.en,key);
  assert.deepEqual(entry.en.match(/\{\w+\}/g)?.sort(),entry.zh.match(/\{\w+\}/g)?.sort(),key);
}
for(const lang of [0,1]){
  const tr=s=>s.split('|')[lang];
  for(const id of ['li','nio','rivn']){
    const prev=data.companies[id];
    if(prev.mode!=='M3')continue;
    data.companies[id]={...prev,turned_profitable:true,mode:'M2',metric:'PE',now:25,
      net_millions:10,eps:0.5,ocf_millions:8,benchmark:'SP500',past:Array(5).fill(null),
      reason:'近 12 个月刚转为盈利。|Earnings turned positive.'};
    const recovered=api.historicalValuation(id,prev.ticker,tr);
    assert.ok(recovered.includes(tr(data.companies[id].reason)));
    assert.ok(recovered.includes(tr(prev.watch_line)));
    assert.ok(recovered.includes(tr('经营现金流|operating cash flow')));
    assert.doesNotMatch(recovered,/compact-multiple|暂无有效 P\/E|No valid P\/E|GM is a mature/);
    data.companies[id]=prev;
  }
  // Optional editorial fields cannot determine the size of a P/S headline.
  const original=data.companies.trip;
  const message=data.messages.ps_loss;
  try{
    data.companies.trip={...original,watch_line:null,watchpoints:null};
    delete data.messages.ps_loss;
    const compact=api.historicalValuation('trip',original.ticker,tr).split('</article>')[0];
    assert.ok(compact.includes('class="valuation-metric compact-multiple"'));
    assert.ok(compact.includes(tr(original.boundary)));
    assert.doesNotMatch(compact,/undefined|null/);
  }finally{data.companies.trip=original;data.messages.ps_loss=message}
  const spot=api.historicalValuation('spot','SPOT',tr);
  assert.ok(spot.includes(tr('过去 5 年中有 3 年亏损，只有 2 年的市盈率可供比较，暂不定档。|The company lost money in 3 of the past 5 years.')));
  assert.ok(spot.includes(tr('亏损年份 |Loss years ')+'FY2023, FY2022, FY2021'));
  assert.doesNotMatch(spot,/这些年份缺少可比数据|No comparable figures for/);
  const verified=data.companies.spot.loss_fy;
  data.companies.spot.loss_fy=verified.slice(1);
  assert.equal(api.screenSugar('spot','SPOT',tr).reason,tr(data.messages.thin).replace('{years}',5).replace('{n}',2));
  data.companies.spot.loss_fy=verified;
  for(const [id,r] of Object.entries(data.companies)){
    const s=api.screenSugar(id,r.ticker,tr);
    const html=api.historicalValuation(id,r.ticker,tr);
    assert.doesNotMatch(html,/Needs Audit|待复核|undefined|NaN|\{\w+\}/,id);
    assert.ok(html.includes(s.salesRef?s.salesRef.multiple.toFixed(1)+"×":r.now.toFixed(2))&&html.includes(r.date),id);
    assert.doesNotMatch(html,/这杯|基底|配料|连续历史分位|有效财年末|年度样本|代理口径|这档甜度|this cup|proxy basis|valid year-ends|annual samples?|(?:continuous|consecutive) historical percentiles?/i,id);
    assert.equal(/class="sugar-question"><small[^>]*>[^<]+<\/small><button[^>]*class="sugar-status"/.test(html),s.level!==null,id);
    assert.equal(/class="receipt-badges sugar-levels"><b>[^<]+<\/b><button[^>]*class="sugar-status"/.test(html),s.level===null,id);
    assert.doesNotMatch(html,/替代参照|营收参照|Alternative measure|Sales reference|先看营收倍数/);
    if(s.family==='assets')assert.equal(api.screenLabel(s,tr),tr('市净率参照|P/B reference'));
    if(s.thin&&s.metric==='PE')assert.equal(api.screenLabel(s,tr),tr('待核对|Pending review'));

    assert.equal(html.match(/class="sugar-status"/g)?.length,1,id);
    assert.ok(html.includes(tr('现在的估值算高吗？|Is the current valuation high?')));
    assert.equal(html.includes(tr('按当前利润算，大概要等几年？|How many years would it take at current earnings?')),r.metric==='PE');
    assert.doesNotMatch(html,/市场对这家公司的预期|market’s expectations|估值预期说明/);
    const header=html.split('</article>')[0];
    assert.equal(header.includes('class="book-value-dots"'),r.metric==='PB');
    if(r.metric==='PB'){
      const book=r.book_reference;
      const market=book.marketCapUSD/1e6;
      const unit=10000*Math.max(1,Math.ceil(Math.max(book.assets_millions,market)/2000000));
      const grids=header.split('class="book-value-dots"')[1].match(/<svg[^>]*>[\s\S]*?<\/svg>/g);
      assert.deepEqual(grids.map(svg=>svg.match(/<circle /g)?.length||0),[book.assets_millions,market].map(n=>Math.round(n/unit)));
      assert.equal(grids[0].match(/class="liability"/g).length,Math.round(book.assets_millions/unit)-Math.round((book.assets_millions-book.liabilities_millions)/unit));
      assert.ok(header.includes(book.period_end)&&header.includes(book.date));
      assert.ok(!header.includes('165 元')&&!header.includes('$165'));
      assert.ok(header.includes('class="valuation-metric compact-multiple"'));
      assert.ok(header.includes('<strong>'+tr('市净率|P/B')+' '+r.now.toFixed(2)+'×</strong>'));
      assert.ok(header.includes(tr('市值是净资产的几倍|Price per Dollar of Book Value')));
    }
    const expected=id==='ant'?['经营指标|Operating Metrics','赚钱进度|Path to Profitability']:
      r.metric==='PS'?['市销率（P/S）|Price-to-Sales Ratio (P/S)','市值是收入的几倍|Price per Dollar of Sales']:
      r.metric==='PE'?['市盈率（P/E）|Price-to-Earnings Ratio (P/E)','回本年数|Payback Years']:null;
    if(expected){
      assert.ok(header.includes(`<small class="metric-term">${tr(expected[0])}</small>`),id);
      assert.ok(header.includes(`<h2>${tr(expected[1])}</h2>`),id);
    }
    if(id==='ant'){
      assert.ok(header.includes(`<small class="metric-date">${r.operating_signals.period_end} <button class="info" type="button" popovertarget="signals-source"`));
      assert.ok(!header.includes(r.date)&&!header.includes(r.now.toFixed(2)));
      assert.doesNotMatch(header,/收盘价|Closing price|<footer>/);
    }
    else assert.doesNotMatch(header,/赚钱进度|Path to Profitability/);
    const sweetness=html.split('<article class="own-history sweetness">')[1];
    assert.ok(sweetness.split('<h2>')[0].includes(`<small class="metric-date">${r.date}</small>`),id);
    assert.equal(html.includes('class="operating-signals"'),id==='ant');
    if(id==='ant'){
      const order=['sales-equation','sales-scenario','sales-check','sales-context'].map(cls=>html.indexOf('class="'+cls+'"'));
      assert.ok(order.every((pos,i)=>pos>=0&&(!i||pos>order[i-1])));
      assert.ok(html.includes(tr('新增算力成本|extra cost of computing')));
      assert.deepEqual(s.reliability,['rel.proxy']);
      assert.equal(api.screenLabel(s,tr),tr('市销率参照|P/S reference'));
      const card=s.proxyCard;
      assert.equal(card.ticker,r.ticker);
      assert.equal(card.as_of_price_date,r.date);
      assert.equal(card.close_price_usd,r.close);
      assert.equal(card.valuation_mode,'mode_3_no_pe');
      assert.equal(card.sweetness.status,'Pending');
      assert.equal(card.valuation_detail_placement,'expandable_or_paid_tier');
      assert.deepEqual(card.ps_reference.basis_options,['TTM','Run-Rate']);
      assert.equal(card.ps_reference.default_basis,'TTM');
      pass=false;
      const free=api.historicalValuation(id,r.ticker,tr);
      pass=true;
      assert.match(free,/preview-fade[\s\S]*sales-pass[\s\S]*topping-toggle[\s\S]*plus-stem/);
      const opening=html=>html.match(/<span class="sales-step">[\s\S]*?<small class="sales-intro">[^<]+<\/small>/)[0];
      assert.equal(opening(free),opening(sweetness));
      assert.doesNotMatch(free,/畅饮卡|Boba Pass/);
      assert.ok(free.includes(s.salesRef.multiple.toFixed(1)+'×'));
      assert.doesNotMatch(free,/sales-graphics|sales-tabs|sales-scenario|sales-cup/);
      const panel='<details class="sales-method">';
      for(const html of [free,sweetness]){
        assert.ok(html.includes(panel));
        assert.ok(html.split(panel)[1].trimStart().startsWith('<summary>'+tr('估值依据 · 市销率|Valuation details · P/S')+'</summary>'));
      }
      assert.ok(free.split(panel)[1].split('</details>')[0].includes('sales-pass'));
      assert.doesNotMatch(sweetness,/sales-pass|preview-fade/);
      const [front,detail]=sweetness.split(panel);
      const method=front.split('<div popover id="method"')[1].split('<footer>')[0];
      assert.ok(method.includes(tr(r.ps_caveat)));
      const status=api.valuationHelp(r,s,tr);
      assert.ok(status.includes(s.reason)&&status.includes(tr(r.boundary)));
      assert.doesNotMatch(status,/ps-inputs/);
      assert.ok(!method.includes(s.reason)&&!method.includes(tr(r.boundary)));
      assert.ok(method.includes(s.salesRef.multiple.toFixed(1)+'×')&&!method.includes('USD '+r.close));
      for(const popup of [method,api.valuationHelp(r,s,tr,'sugar-help-ant')]){
        const inputs=popup.split('class="ps-inputs">')[1].split('</time></span>')[0];
        assert.equal(inputs.split('<time>').length,3);
        assert.ok(inputs.includes(tr(`${s.salesRef.cap} 万亿美元|$${s.salesRef.cap}T`)+'</span><time>'+r.date));
        assert.ok(inputs.includes(tr('352.82 亿美元|$35.282B')+'</span><time>'+card.ps_reference.period_end));
      }
      assert.equal(sweetness.split(tr(r.ps_caveat)).length,2);
      assert.ok(detail.includes('<small class="sugar-disclaimer">'+tr('仅供参考，不构成投资建议。数据以最新披露为准。|For reference only. Not investment advice. Based on the latest disclosures.')+'</small>'));
      assert.ok(front.includes('<b>'+tr('暂不定档|Unrated')+'</b>')&&front.includes(tr(r.sweetness.anchor_note)));
      assert.doesNotMatch(front,/sales-graphics|sales-cup|sales-scenario/);
      assert.ok(detail.includes(tr(r.sweetness.disclaimer))&&!detail.includes(r.date)&&detail.includes(card.ps_reference.period_end));
      assert.ok(detail.includes(tr('别再扣一次|don’t subtract it again')));
      assert.ok(sweetness.split('class="sales-note">')[1].split('</small>')[0].includes(tr('2026-09-30|Sep 30, 2026')));
      assert.ok(detail.includes(s.salesRef.multiple.toFixed(1)+'×')&&detail.includes('Nebius')&&detail.includes('CoreWeave'));
      assert.deepEqual([...detail.matchAll(/class="sales-step"><span aria-hidden="true">(\d+)<\/span>([^<]+)/g)].map(m=>m[1]+m[2]),[
        '01'+tr('现在贵不贵？|Is the stock expensive today?'),
        '02'+tr('收入涨了，还贵吗？|Still expensive if sales grow?'),
        '03'+tr('还要注意哪些风险？|What risks should you watch for?')
      ]);
      const risks=detail.split('<section class="sales-risks">')[1].split('</section>')[0];
      assert.equal(risks.match(/<h3>/g).length,2);
      assert.ok(risks.includes('class="sales-check"')&&risks.includes('class="sales-context"'));
      const costs=detail.split('class="cost-examples"')[1].split('</table>')[0];
      assert.equal(costs.split('icons/lucide/').length,7);
      assert.ok(costs.includes(tr('折旧与摊销|Depreciation and amortization'))&&costs.includes(tr('模型研发|Model research')));
      assert.doesNotMatch(costs,/%/);
      assert.doesNotMatch(detail,/cost-shares/);
      assert.ok(detail.includes(tr('单看市销率，很难判断哪家更贵|P/S alone can’t tell you which stock is more expensive')));
      assert.doesNotMatch(detail,/sales-bar|12\.7×|3\.2×/);
      assert.doesNotMatch(detail,/金额均为美元|All amounts in USD/);
      for(const label of ['近一年收入<span class="sales-unit">（美元）</span>|12-month sales','年化收入<span class="sales-unit">（美元）</span>|Annualized sales']){
        assert.equal(detail.split('<small>'+tr(label)+'</small>').length,3);
      }
      assert.ok(detail.includes('<label for="sales-growth">'+tr('收入增长幅度|Revenue growth')+'</label>'));
      assert.ok(detail.includes(tr('市销率降了，不代表公司就赚钱了。|A lower P/S ratio doesn’t mean the company is profitable.')));
      assert.ok(detail.includes(tr('年化倍数降了，不代表公司就赚钱了。|A lower run-rate multiple doesn’t mean the company is profitable.')));
      assert.ok(detail.includes(tr('方块大小会自动调整|Cubes resize to fit')));
      assert.ok(detail.includes(tr('过去一年营收的 2 倍|2× the previous year’s revenue')));
      const changed=structuredClone(r);
      changed.operating_signals.compute.due_12m_usd_millions=35282;
      assert.equal(api.salesReference(changed,tr).billsRatio,1);
      delete changed.operating_signals.compute;
      assert.equal(api.salesReference(changed,tr).billsRatio,null);
      assert.ok(html.includes(tr('1 个方块 ≈ 1 倍营收|1 cube ≈ 1× revenue')));
      const dots=svg=>svg.match(/class="pe-dot" transform="[^"]+"/g);
      const ttmCup=api.salesCup(s.salesRef.multiple),runCup=api.salesCup(s.salesRef.run.multiple);
      const full=dots(ttmCup),run=dots(runCup);
      assert.ok(html.includes(ttmCup));
      assert.equal(full.length,Math.ceil(Number(s.salesRef.multiple.toFixed(1))));
      const rowCounts=new Map();
      for(const dot of full){
        const y=dot.match(/translate\([^ ]+ ([^)]+)/)[1];
        rowCounts.set(y,(rowCounts.get(y)||0)+1);
      }
      assert.ok(Math.max(...rowCounts.values())-Math.min(...rowCounts.values())<=1);
      assert.equal(run.length,Math.ceil(Number(s.salesRef.run.multiple.toFixed(1))));
      const side=svg=>Number(svg.match(/<rect [^>]*width="([.0-9]+)"/)[1]);
      assert.ok(side(runCup)>side(ttmCup));
      assert.equal(s.salesRef.run.sales,16956*4);
      assert.equal(s.salesRef.run.multiple,r.sales_reference.marketCapUSD/1e6/(16956*4));
      assert.ok(html.includes(s.salesRef.run.multiple.toFixed(1)+'×')&&html.includes(tr('Q3 营收|Q3 revenue')));
      const revenue=r.operating_signals.revenue;
      for(const q of [null,0,-1,Infinity,40000]){
        const operating_signals={...r.operating_signals,revenue:{...revenue,quarter_usd_millions:q}};
        assert.equal(api.salesReference({...r,operating_signals},tr).run,null);
      }
      assert.match(detail,/<b>[\d.]+×<\/b><span>≈<\/span><b>[^<]+<\/b><span>÷<\/span><b>[^<]+<\/b>/);
      assert.ok(detail.includes('<b class="sales-result"></b><span>≈</span><b>'+tr(`${s.salesRef.cap} 万亿|$${s.salesRef.cap}T`)+'</b><span>÷</span><b class="sales-adjusted"></b>'));
      assert.equal(detail.split(tr('只看股价，很难判断一家公司贵不贵。公司还没稳定赚钱，先看看按现在的股价，每 1 元收入对应多少元市值。|The share price alone tells you little about how expensive a stock is. Since the company isn’t consistently profitable yet, see how much market value each dollar of revenue represents at today’s share price.')).length,2);
      assert.ok(detail.includes(tr('现在的股价，需要多高的收入来支撑？|How much revenue would it take to support today’s stock price?')));
      assert.equal(detail.split(tr('市值 = 股价 × 总股数。|Market cap = share price × shares outstanding.')).length,2);
      assert.ok(detail.includes(tr('假设股价和总股数不变，看看收入增长后，市销率会怎么变。|If the share price and share count stay the same, how does revenue growth affect P/S?')));
      assert.ok(detail.includes(tr('假设股价和总股数不变，看看年化收入增长后，年化倍数会怎么变。|If the share price and share count stay the same, how does growth in annualized revenue affect the run-rate multiple?')));
      for(const basis of [s.salesRef,s.salesRef.run]){
        for(const [growth,factor,drop] of [[0,1,0],[50,1.5,33.3],[100,2,50],[300,4,75]]){
          const trial=api.salesScenario(basis.multiple,basis.sales,growth);
          assert.equal(trial.sales,basis.sales*factor);
          assert.equal(trial.target,(basis.multiple/factor).toFixed(1));
          assert.equal(trial.drop,drop);
        }
      }
      assert.equal(sweetness.split('class="ps-inputs"').length,2);
      const ref=r.sales_reference;
      r.sales_reference={...ref,sector:ref.sector.map(p=>({...p,date:'2000-01-01'}))};
      assert.doesNotMatch(api.historicalValuation(id,r.ticker,tr),/CoreWeave|Nebius/);
      r.sales_reference={...ref,date:'2000-01-01'};
      assert.equal(api.screenSugar(id,r.ticker,tr).salesRef,null);
      const salesFallback=api.historicalValuation(id,r.ticker,tr);
      assert.ok(!salesFallback.includes(tr(r.sweetness.anchor_note))&&!salesFallback.includes('sales-graphics'));
      r.sales_reference=ref;
      const signals=r.operating_signals;
      assert.ok(header.includes(lang?'+1,127% <small>YoY</small>':'<small>同比</small> +1,127%'));
      assert.equal((html.match(/<figcaption><strong>[^<]+[？?]<\/strong><small>[^<]+<\/small>/g)||[]).length,3);
      assert.ok(html.includes('class="signal-pair"')&&html.includes(lang?'1.38':'13.82')&&html.includes(lang?'16.96':'169.56'));
      assert.equal((html.match(/class="signal-pair"/g)||[]).length,2);
      const counts=output=>Array.from(output.matchAll(/<div class="signal-dots"[^>]*>(.*?)<\/div>/g),m=>
        [m[1].match(/<i[ >]/g).length,(m[1].match(/class="filled"/g)||[]).length]);
      assert.deepEqual(counts(html),[[100,29],[100,86]]);
      assert.ok(html.includes(lang?'$900.9B':'9,009 亿美元'));
      assert.ok(html.includes(lang?'≈ 2× <small>the past year’s revenue</small>':'<small>≈ 近一年收入的</small> 2 倍'));
      assert.ok(html.includes(lang?'35.28':'352.82'));
      assert.ok(!html.split('id="signals-source"')[0].includes(lang?'900.9':'9,009'));
      assert.ok(html.includes('2025.10–2026.09')&&html.includes('2026.10–2027.09'));
      assert.doesNotMatch(html.split('id="signals-source"')[0],/2025.10–2026.09|2026.10–2027.09/);
      const dec=api.operatingSignals({...r,operating_signals:{...signals,period_end:'2026-12-31'}},tr);
      assert.ok(dec.includes('2026.01–2026.12')&&dec.includes('2027.01–2027.12'));
      const partial=structuredClone(signals);
      delete partial.revenue.prior_calendar_year_usd_millions;
      delete partial.compute.total_committed_usd_millions;
      delete partial.channel;
      const fallback=api.operatingSignals({...r,operating_signals:partial},tr);
      assert.deepEqual(counts(fallback),[[100,29],[100,86]]);
      assert.doesNotMatch(fallback,/NaN|undefined|the past year’s revenue|≈ 近一年收入的/);
      assert.doesNotMatch(html,/负担重|Heavy/);
      assert.equal((html.match(/data-level=/g)||[]).length,3);
      assert.ok(html.includes(signals.period_end)&&html.includes(signals.source));
      assert.ok(html.includes('1,127%')&&html.includes('29.4% → 85.5%')&&!html.includes('44%')&&html.includes(lang?'$70.7B':'707 亿美元'));
      assert.doesNotMatch(html,/bar_pct|progressbar|44% commission/);
      partial.gross_margin.cost_of_revenue_usd_millions=null;
      assert.doesNotMatch(api.operatingSignals({...r,operating_signals:partial},tr),/data-level="margin"|NaN/);
      for(const incomplete of [null,{...signals,compute:null},{...signals,source:'stale'}])
        assert.equal(api.operatingSignals({...r,operating_signals:incomplete},tr),'');
    }
    assert.doesNotMatch(sweetness,/数据不足|Insufficient|偏暖溢价/);
    assert.equal(s.family,({PE:'earnings',PS:'sales',PB:'assets',price:s.salesRef?'sales':null})[r.metric]);
    if(r.mode==='M3'){
      assert.equal(s.level,null);
      assert.equal(api.screenLabel(s,tr),tr('市销率参照|P/S reference'));
      assert.ok(sweetness.includes('<b>'+api.sweetnessTitle(s,tr)+'</b>'));
      assert.doesNotMatch(sweetness,/暂无有效 P\/E|No valid P\/E/);
      assert.equal(s.external,'NA');
      assert.equal(s.marketPS.date,r.date);
      assert.ok(sweetness.includes('<h3>'+tr(data.benchmarks.SP500_PS.title)+'</h3>'));
      assert.equal((sweetness.match(/class="sugar-rule external"/g)||[]).length,r.benchmark?2:1);
      if(!r.benchmark){
        assert.equal(id,'spcx');
        assert.ok(sweetness.includes(tr(r.reason)));
        assert.doesNotMatch(sweetness,/range-tube|可比较的年份|Years we can compare|0 years/);
      }else{
      assert.equal(s.benchmark.peer,true);
      assert.equal(s.benchmark.basis,'TTM');
      assert.ok(sweetness.includes(tr(r.peer_note))&&sweetness.includes(s.benchmark.source));
      assert.ok(sweetness.includes(s.benchmark.title+tr(' · 同行参考| · Peer comparison')));
      assert.doesNotMatch(sweetness,/尚未纳入|No comparable peer/);
      }
      assert.ok(sweetness.includes(r.ps.toFixed(2)+'×'));
      assert.doesNotMatch(html,/pe-cup|sales-method|回本年数|Payback Years/);
      if(r.metric==='PS'){
        assert.ok(header.includes('<strong>'+tr('市销率|P/S')+' '+r.ps.toFixed(2)+'×</strong>'));
        if(r.net_millions<0)assert.ok(header.includes('<small>'+tr(data.messages.ps_loss)+'</small>'));
        assert.ok(header.includes('<p>'+tr(r.watch_line||r.boundary)+'</p>'));
        if(['trip','coin'].includes(id)){
          assert.ok(header.includes('popovertarget="sugar-help"'));
          assert.ok(sweetness.includes(r.review?.ttm_end??r.ttm_end??tr('2026 年 9 月|Sep 2026')));
        }
      }
      if(['li','nio','rivn'].includes(id)){
        assert.equal(new Set(r.watchpoints).size,3);
        assert.ok(header.includes(tr(r.watch_line)));
        assert.ok(header.includes(tr({li:'每辆车的毛利|gross profit per car',nio:'换电|battery swap',rivn:'R2|R2'}[id])));
        assert.ok(header.includes('popovertarget="sugar-help"'));
        assert.ok(sweetness.includes(tr('股价日期 · |Share price on ')));
        assert.ok(sweetness.includes(tr('近 12 个月营收和净利润截至 |Revenue and net income for the 12 months ended ')+(r.review?.ttm_end??r.ttm_end)));
      }
      if(id==='rivn'){
        assert.equal(s.valid.length,4);
        assert.ok(sweetness.includes(tr(r.peer_note))&&html.includes(tr(r.boundary)));
        assert.ok(sweetness.includes('2.73× – 10.24×'));
      }else if(!s.benchmark)assert.doesNotMatch(sweetness,/external-tube|同行参考|Peer comparison/);
    }
    if(r.metric!=='price'){
      assert.ok(sweetness.includes('class="sugar-summary"')&&sweetness.indexOf('class="sugar-summary"')<sweetness.indexOf('<figure class="timeline"'));
      assert.doesNotMatch(html,/渐隐为超出范围|beyond scale|range-tube over/);
      assert.match(html,/--slots:(3[0-9]|4[0-5]);/);
      if(!s.thin)assert.match(html,/history-high/);
    }
    const headings=[...html.matchAll(/<h4>(.*?)<\/h4>/g)].map(m=>m[1]);
    if(id==='ant')assert.deepEqual(headings,[tr('接下来看什么？|What to watch'),tr('钱主要花在哪？|Where does the money go?')]);
    else assert.deepEqual(headings,lang?['Why this read','How to read this tier','Which numbers this uses']:
      [s.locked?'为什么这样判断':'为什么先不拍板','怎么理解这档估值','用的是哪份数据']);
    assert.equal((html.match(/<h4>/g)||[]).length,id==='ant'?2:3);
    assert.ok(html.includes('popovertarget="sugar-help"'));
    assert.ok(html.includes(api.screenLabel(s,tr))&&(id==='ant'||html.includes(api.sweetnessTitle(s,tr))));
    assert.equal((html.match(/receipt-tag (candidate|locked)/g)||[]).length,Number(s.level!==null));
    assert.equal(html.includes('class="pe-tabs"'),r.metric==='PE');
    if(s.conflict||r.metric!=='PE'||s.thin)assert.equal(s.level,null);
    if(r.metric==='PE'){
      assert.ok(header.includes(tr('按当前利润算，大概要等几年？|How many years would it take at current earnings?')),id);
      assert.ok(header.includes('<strong>'+tr('约 '+Math.round(r.now)+' 年|≈ '+Math.round(r.now)+' years')+'</strong><span>P/E '+r.now.toFixed(2)+'× · TTM'),id);
      assert.equal(header.includes('class="pe-risk"'),s.mode==='M2',id);
    }
    if(r.mode==='M2'){
      assert.ok(header.includes(r.ps.toFixed(2))&&header.includes(tr(r.reason)),id);
      assert.ok(header.includes(tr('经营现金流|operating cash flow')),id);
      assert.equal(header.split(tr('盈利波动较大|Volatile earnings')).length,2,id);
    }
    if(r.show_nasdaq_subline)assert.ok(html.includes(tr(r.secondary_benchmark)));
    if(id==='tencent')assert.doesNotMatch(html,/标普|S&P 500|streetstats/);
    if(id==='aapl')assert.ok(html.includes(String(Math.round(r.now))));
  }
}
const tr=s=>s.split('|')[1];
const apple=data.companies.aapl,original={...apple};
const screen=()=>api.screenSugar('aapl','AAPL',tr);
apple.annual=[apple.fy,-1];
assert.equal(screen().mode,'M2');
assert.equal(screen().locked,false);
assert.match(api.historicalValuation('aapl','AAPL',tr),/turned profitable/);
Object.assign(apple,original);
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
  const ids=['aapl','nvda','msft','amzn','googl','meta'];
  const allowed=id=>ids.includes(id);
  for(const mode of ['pass','free','launch']){
    window.SugarDevbox={comparison:()=>mode};
    for(let count=2;count<=6;count++){
      const raw=['invalid','aapl',...ids.slice(0,count)].join(',');
      assert.deepEqual(cmp.resultIds(raw,allowed),ids.slice(0,Math.min(count,mode==='pass'?5:2)));
    }
  }
  const scroller=()=>({scrollLeft:0,addEventListener(type,fn){assert.equal(type,'scroll');this.fire=fn}});
  const heading=scroller(),charts=scroller();
  cmp.syncColumns(heading,charts);
  charts.scrollLeft=640;charts.fire();assert.equal(heading.scrollLeft,640);
  heading.scrollLeft=105;heading.fire();assert.equal(charts.scrollLeft,105);
  assert.match(cmp.metricBar(75,0,100,'cap'),/metric-track cap.*--size:75%.*<i><\/i>/);
  const notes=cmp.details(['msft','amzn'],(i,html)=>'<div>'+html+'</div>',String);
  const questions=[...notes.matchAll(/<h3 class="compare-question">(.*?)<\/h3>/g)].map(m=>m[1]);
  assert.equal(questions.length,4);
  assert.equal(new Set(questions).size,4);
  assert.doesNotMatch(notes,/No comparable data|暂无可比数据/);
  const pair=[{years:[2024,2025],rev:[100,125],prof:[1,-10]},{years:[2024,2025],rev:[100,150],prof:[2,30]}];
  const fiveRows=cmp.financialRows([...pair,null,...pair],'2025',v=>v,String,(_,text)=>text);
  assert.equal((fiveRows.match(/metric-track/g)||[]).length,8);
  assert.equal((fiveRows.match(/>—</g)||[]).length,2);
  const differentYears=[pair[0],{years:[2023,2024],rev:[110,125]}];
  const defaults=cmp.financialFilters(differentYears,'','USD',false);
  assert.equal(defaults.year,'2024');
  assert.match(defaults.controls,/revYear.*2024.*revUnit.*USD/);
  assert.match(defaults.controls,lang==='en'?/Fiscal year.*Currency/:/财年.*币种/);
  const changed=cmp.financialFilters(differentYears,'2025','CNY',false);
  assert.equal(changed.year,'2025');
  assert.deepEqual(changed.years,['2023','2024','2025']);
  assert.match(changed.controls,/selected>2025.*selected>CNY/);
  const annual=years=>({years,rev:years.map(y=>y-2000)});
  const shared=(a,b,y='')=>cmp.financialFilters([annual(a),annual(b)],y,'USD',false);
  const example=shared([2022,2023,2024,2025,2026],[2021,2022,2023,2024,2025]);
  assert.deepEqual(example.years,['2022','2023','2024','2025','2026']);
  assert.equal(example.year,'2025');
  const history=[2019,2020,2021,2022,2023,2024,2025];
  const five=shared(history,[...history].reverse(),'2021');
  assert.deepEqual(five.years,['2021','2022','2023','2024','2025']);
  assert.equal(five.year,'2021');
  assert.match(cmp.financialRows([annual(history),annual(history)],five.year,v=>v,String,(_,text)=>text),/5.0%/);
  assert.equal(shared([2020],[2025]).year,'2025');
  assert.deepEqual(cmp.financialFilters([annual([2024]),{years:[2024,2025],rev:[0,null]}],'','USD',false).years,['2024']);
  assert.match(cmp.financialFilters(pair,'','USD').controls,/revYear/);
  const msft={receiptPeriod:'FY2026',years:[2025,2026],rev:[2817.24,3318.39],prof:[1018.32,1337.49],per100:[32.1,27.6,40.3]};
  const amazon={receiptPeriod:'FY2025',years:[2022,2025],rev:[5139.83,7169.24],prof:[-27.22,776.7],per100:[49.7,39.5,10.8]};
  const selected=cmp.financialFilters([msft,amazon],'2026','USD');
  assert.equal(selected.year,'2026');
  assert.match(selected.controls,/selected>2026/);
  assert.equal(cmp.marginForYear('msft',msft,selected.year),msft);
  assert.equal(cmp.marginForYear('amzn',amazon,selected.year).per100,null);
  const results=cmp.financialRows([msft,amazon],selected.year,v=>v*2,String,(_,text)=>text);
  assert.equal(results.split('>—<').length-1,2);
  assert.doesNotMatch(results,/NaN|Infinity|metric-track/);
  assert.deepEqual(cmp.marginForYear('msft',msft,'2025').per100,[31.2,32.7,36.1]);
  assert.equal(cmp.marginForYear('amzn',amazon,'2025'),amazon);
  assert.equal(cmp.marginForYear('amzn',amazon,'2022').per100[2],-0.5);
  assert.equal(cmp.marginForYear('other',msft,'2025').per100,null);
  assert.equal(cmp.marginForYear('other',msft,'2025').netMargin,36.1);
  assert.match(cmp.financialFilters([], '', 'USD',true).controls,/revUnit/);
  assert.equal(cmp.convertMoney(5,'USD','CNY',7),35);
  assert.equal(cmp.convertMoney(35,'CNY','USD',7),5);
  assert.equal(cmp.convertMoney(35,'CNY','CNY',7),35);
  const dated=marketCapUSDDate=>({marketCapUSDDate});
  assert.equal(cmp.sharedCapDate([dated('2026-12-29'),dated('2026-12-29')]),'2026-12-29');
  assert.equal(cmp.sharedCapDate([dated('2026-12-29'),dated('2026-12-24')]),'');
  assert.equal(cmp.sharedCapDate([dated('2026-12-29'),null]),'');
  const metrics=()=>cmp.financialRows(pair,'2025',v=>v*2,String,
    (i,html,cls)=>`<div data-brew="${['msft','amzn'][i]}" class="compare-cell${cls}">${html}</div>`);
  assert.deepEqual([...metrics().matchAll(/data-brew="(.*?)"/g)].map(m=>m[1]),['msft','amzn','msft','amzn']);
  assert.match(metrics(),/metric-track growth.*?--size:50%/);
  assert.match(metrics(),/metric-track negative.*?--zero:25%;--start:0%;--size:25%/);
  assert.match(metrics(),/metric-track profit.*?--start:25%;--size:75%/);
  assert.equal(metrics().split('<i></i>').length-1,4);
  pair[0].prof[1]=0;
  assert.equal(metrics().split('<i></i>').length-1,3);
  pair[0].rev[0]=0;
  pair[0].prof[1]=null;
  assert.doesNotMatch(metrics(),/metric-track|NaN|Infinity/);
  assert.match(cmp.details(['aapl','shop'],(_,html)=>html,String),/data-compare-sugar/);
  cmp.loadValues({querySelectorAll:()=>targets},String);
  await new Promise(resolve=>setImmediate(resolve));
  for(const target of targets){
    const id=target.closest().dataset.brew;
    assert.ok(target.innerHTML?.includes('popovertarget="sugar-help-'+id+'"'),id);
    assert.doesNotMatch(target.innerHTML,/undefined|NaN|<p><\/p>/);
    if(['ant','spcx'].includes(id))assert.match(target.innerHTML,/<strong>P\/S [0-9.]+×/);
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
  assert.ok(msft.includes(local('同一格内的数值：历史下限、S&amp;P 500|Values in the same slot: historical low + S&amp;P 500')));
  assert.equal((msft.match(/class="sugar-guide /g)||[]).length,2);
  assert.doesNotMatch(chart(20.02,21.76,32.32,20.59),/data-shared/);
  assert.doesNotMatch(chart(10.87,10.44,53.15,20.59),/data-shared/);
  const byd=chart(14.06,19.05,239.47,20.59);
  assert.doesNotMatch(byd,/data-shared|two-tone/);
  assert.ok(byd.includes(local('历史下限、当前值|historical low + current value')));
  assert.doesNotMatch(chart(20.3,20.1,20.9,30),/data-shared/);
  const same=chart(20.3,20.1,20.9,20.6);
  assert.equal((same.match(/class="sugar-guide /g)||[]).length,1);
  assert.match(same,/data-shared="history-low history-high benchmark-guide"/);
  assert.doesNotMatch(chart(27.75,22.94,28.83,20.59),/data-shared/);
}

// The lesson stays ahead of the expandable analysis for both tiers.
{
  const page=fs.readFileSync('brew-page.js','utf8');
  const setup=new Function('salesLesson','bindSalesScenario','showToppingRequired',
    page.slice(page.indexOf('function setupSales('),page.indexOf('    setupSales(salesTarget);'))+'return setupSales;'
  )('lesson',()=>{},()=>{});
  for(const paid of [false,true]){
    const order=['analysis'];
    const panel={
      insertAdjacentHTML(where,html){order.splice(where==='beforebegin'?0:1,0,html)},
      querySelector(selector){return selector==='.sales-pass'&&!paid?{addEventListener(){}}:null}
    };
    setup({querySelector:()=>panel,insertAdjacentHTML:(_,html)=>order.push(html)});
    assert.deepEqual(order,['lesson','analysis']);
    assert.equal(panel.open,false);
  }
}

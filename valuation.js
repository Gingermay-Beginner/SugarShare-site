// Load the dictionary and the complete dated set together. Never mix generations.
let valuations={}, sweetnessSnapshot, valuationWords;
function installValuationData(data,words){
  if(data?.version!==3||!data.companies||!data.benchmarks||!words?.['sweet.mild'])throw Error('Incomplete valuation feed');
  if(!data.messages||/[<>]/.test(JSON.stringify([data,words])))throw Error('Invalid valuation text');
  const safeURL=url=>typeof url==='string'&&/^https:\/\/[^\s"<>]+$/.test(url);
  for(const ref of [...Object.values(data.benchmarks),...Object.values(data.previous_benchmarks||{}).flatMap(Object.values)]){
    if(!safeURL(ref.source)||typeof ref.title!=='string')throw Error('Invalid benchmark');
  }
  for(const [id,row] of Object.entries(data.companies)){
    if(!Number.isFinite(row.now)||row.now<=0||!Array.isArray(row.past)||!row.reason||!row.boundary||
       !/^[A-Za-z0-9.]+$/.test(row.ticker)||![row.source,row.filing].every(safeURL)||
       !Object.hasOwn({M1:'PE',M2:'PE',M3:'PS',PRICE:'price',PB:'PB'},row.mode)||
       !/^\d{4}-\d{2}-\d{2}$/.test(row.date)||!Number.isInteger(row.fy)||
       (row.metric==='PE'&&(!(row.net_millions>0)||!(row.eps>0))))throw Error('Invalid valuation '+id);
  }
  valuations=data.companies;
  sweetnessSnapshot=data;
  valuationWords=words;
}
async function loadSweetness(url='./data/v1/valuation-snapshot.json'){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000);
  const key='boba-valuation-v3:'+new URL(url,document.baseURI).href;
  try{
    const pair=await Promise.all([url,String(url).replace('valuation-snapshot.json','valuation-i18n.json')].map(async path=>{
      const res=await fetch(path,{cache:'no-cache',signal:controller.signal});
      if(!res.ok)throw Error('Valuation HTTP '+res.status);
      return res.json();
    }));
    installValuationData(...pair);
    try{localStorage.setItem(key,JSON.stringify(pair))}catch{}
  }catch(error){
    try{installValuationData(...JSON.parse(localStorage.getItem(key)))}catch{console.warn('Valuation unavailable',error)}
  }finally{clearTimeout(timeout)}
}
function word(key,tr,params={}){
  const entry=valuationWords[key];
  return entry[tr('zh|en')].replace(/\{(\w+)\}/g,(_,k)=>params[k]??'—');
}
const sweetnessScale=['sweet.mild','sweet.30','sweet.half','sweet.70','sweet.full'];
function sweetnessIndex(own,external){
  const order=['Low','Mid','High'],a=order.indexOf(own),b=order.indexOf(external);
  return a<0||b<0||Math.abs(a-b)===2?null:a+b;
}
function sweetnessTitle(screen,tr){return word(sweetnessScale[screen.level]??'sweet.unrated',tr)}
function screenLabel(s,tr){
  if(s.reliability.includes('rel.proxy')){
    const sales=s.family==='sales';
    const key=sales?'rel.ps':'rel.pb';
    // Older cached dictionaries have only the generic proxy label.
    return valuationWords[key]?word(key,tr):tr(sales?'市销率参照|P/S reference':'市净率参照|P/B reference');
  }
  return s.reliability.map(key=>word(key,tr)).join(' · ');
}
function trailingSales({revenue={},gross_margin:margin}){
  const annual=revenue?.prior_calendar_year_usd_millions;
  const prevYtd=margin?.prior_year_revenue_usd_millions,ytd=margin?.revenue_usd_millions;
  return [annual,prevYtd,ytd].every(n=>Number.isFinite(n)&&n>=0)&&annual>=prevYtd
    ?annual-prevYtd+ytd:null;
}
function salesReference(row,tr){
  const ref=row.sales_reference,data=row.operating_signals;
  if(!ref||row.mode!=='PRICE'||row.currency!=='USD'||!(row.net_millions<0)||
    ref.ticker!==row.ticker||ref.date!==row.date||!data||data.source!==row.filing||
    !/^\d{4}-\d{2}-\d{2}$/.test(ref.period_end)||ref.period_end!==data.period_end||ref.period_end>ref.date||
    !Number.isFinite(ref.marketCapUSD)||ref.marketCapUSD<=0||!/^https:\/\/[^\s"<>]+$/.test(ref.source))return null;
  const sales=trailingSales(data);
  if(!(sales>0))return null;
  const multiple=ref.marketCapUSD/1e6/sales;
  const cap=Number((ref.marketCapUSD/1e12).toFixed(2));
  const sector=(Array.isArray(ref.sector)?ref.sector:[]).filter(p=>p&&p.date===row.date&&p.period_end===data.period_end&&
    /^[A-Z]{1,6}$/.test(p.ticker)&&p.ticker!==row.ticker&&/^[A-Za-z0-9 .-]+$/.test(p.name)&&
    [p.marketCapUSD,p.ttm_sales_usd_millions].every(x=>Number.isFinite(x)&&x>0))
    .map(p=>({name:p.name,multiple:p.marketCapUSD/1e6/p.ttm_sales_usd_millions,
      url:'https://stockanalysis.com/stocks/'+p.ticker.toLowerCase()+'/'}));
  const q=data.revenue?.quarter_usd_millions;
  const quarter=['03-31','06-30','09-30','12-31'].indexOf(ref.period_end.slice(5))+1;
  const run=quarter&&Number.isFinite(q)&&q>0&&q<=sales
    ?{sales:q*4,multiple:ref.marketCapUSD/1e6/(q*4),quarter,q}:null;
  const due=data.compute?.due_12m_usd_millions;
  const billsRatio=data.compute?.minimum_purchase_required===true&&Number.isFinite(due)&&due>0
    ?Number((due/sales).toFixed(2)):null;
  return {multiple,sales,cap,sector,run,billsRatio,periodEnd:ref.period_end,
    basis:tr(`市销率 ≈ 估算市值 ÷ 近 12 个月营收|P/S ≈ estimated market cap ÷ 12-month sales`),
    capDate:ref.date,
    source:ref.source};
}
function salesBasisLines(ref,tr){
  const cap=tr(`${ref.cap} 万亿美元|$${ref.cap}T`);
  const sales=tr(`${ref.sales/100} 亿美元|$${ref.sales/1000}B`);
  return `<span class="ps-inputs"><span>${tr('估算市值|Est. market cap')}</span><span>${cap}</span><time>${ref.capDate}</time><span>${tr('近 12 个月营收|12-month sales')}</span><span>${sales}</span><time>${ref.periodEnd}</time></span>`;
}
// Keep the raw price series separate from the derived, localized Mode 3 card.
function proxyValuationCard(row,ref,tr){
  const {sweetness,valuation_mode,valuation_detail_placement}=row;
  if(!ref||valuation_mode!=='mode_3_no_pe'||sweetness?.status!=='Pending'||
    valuation_detail_placement!=='expandable_or_paid_tier'||row.close!==row.now||
    ![sweetness.badge,sweetness.headline,sweetness.anchor_note,sweetness.disclaimer,row.ps_caveat]
      .every(v=>typeof v==='string'&&v.split('|').length===2&&v.split('|').every(t=>t.trim())))return null;
  return {
    ticker:row.ticker,as_of_price_date:row.date,close_price_usd:row.close,valuation_mode,
    sweetness:{status:sweetness.status,badge:tr(sweetness.badge),headline:tr(sweetness.headline),
      anchor_note:tr(sweetness.anchor_note),disclaimer:tr(sweetness.disclaimer)},
    valuation_detail_placement,
    ps_reference:{basis_options:ref.run?['TTM','Run-Rate']:['TTM'],default_basis:'TTM',
      period_end:ref.periodEnd,caveat:tr(row.ps_caveat)}
  };
}
const salesToppingIcon=`<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg>`;
function salesOpening(tr){
  return `<span class="sales-step"><span aria-hidden="true">01</span>${tr('现在贵不贵？|Is the stock expensive today?')}</span>
      <h3>${tr('市值是收入的多少倍？|How much per dollar of sales?')}</h3>
      <small class="sales-term">${tr('市销率（P/S）|Price-to-Sales Ratio (P/S)')}</small>
      <small class="sales-intro">${tr('只看股价，很难判断一家公司贵不贵。公司还没稳定赚钱，先看看按现在的股价，每 1 元收入对应多少元市值。|The share price alone tells you little about how expensive a stock is. Since the company isn’t consistently profitable yet, see how much market value each dollar of revenue represents at today’s share price.')}</small>`;
}
function salesDetails(ref,tr){
  const pass=typeof previewingPass==='function'&&previewingPass();
  const content=pass?salesGraphics(ref,tr):`
      <section class="sales-preview preview-fade">${salesOpening(tr)}</section>
      <button type="button" class="sales-pass" aria-haspopup="dialog">
        <span class="topping-toggle">${salesToppingIcon}<span>${tr('加料看市销率分析|Unlock the P/S deep dive')}</span></span>
      </button>`;
  return `<div class="sales-detail">
    <strong>${tr('滚动市销率|TTM P/S')} ≈ ${ref.multiple.toFixed(1)}×</strong>
    <details class="sales-method">
      <summary>${tr('估值依据 · 市销率|Valuation details · P/S')}</summary>
      ${content}
    </details>
  </div>`;
}
function salesScenario(multiple,sales,growth){
  const factor=1+growth/100;
  return {sales:sales*factor,target:(multiple/factor).toFixed(1),drop:Number(((1-1/factor)*100).toFixed(1))};
}
function salesAmount(n,en){
  return en?`$${(n/1000).toFixed(2)}B`:`${Number((n/100).toFixed(2))} 亿`;
}
function valuationCup(dots){
  return `<svg class="pe-cup" viewBox="16 38 168 204" aria-hidden="true">
      <g fill="currentColor">${dots}</g>
      <path d="M24 46H176L161.35 220Q160 236 144 236H56Q40 236 38.65 220Z M21 46H179" stroke="var(--ink-2)" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>`;
}
function salesCup(value){
  const count=Number(value.toFixed(1));
  const n=Math.ceil(count);
  // Keep each row centered and place the extra cubes near the wider rim.
  const rows=Math.max(1,Math.round(Math.sqrt(n*180/116)));
  const columns=Math.floor(n/rows);
  const lowerRows=rows-n%rows;
  const lowerCount=columns*lowerRows;
  const pitch=Math.min(180/rows,108/columns,
    lowerRows===rows?Infinity:114/(columns+1-lowerRows*16/95));
  const r=pitch*.46;
  const dots=Array.from({length:n},(_,i)=>{
    const upper=i>=lowerCount;
    const width=upper?columns+1:columns;
    const index=upper?i-lowerCount:i;
    const row=(upper?lowerRows:0)+Math.floor(index/width);
    const x=100+(index%width-(width-1)/2)*pitch;
    const y=231-(row+.5)*pitch;
    const portion=Math.min(1,count-i);
    const square=`<rect x="-${r}" y="-${r}" width="${2*r}" height="${2*r}" rx="${r*.32}"/>`;
    const shape=portion===1?square:`<g fill="none" stroke="currentColor">${square}</g><svg x="-${r}" y="-${r}" viewBox="-${r} -${r} ${2*r*portion} ${2*r}" width="${2*r*portion}" height="${2*r}" overflow="hidden">${square}</svg>`;
    return `<g class="pe-dot" transform="translate(${x} ${y})">${shape}</g>`;
  }).join('');
  return valuationCup(dots);
}
function salesGraphics(ref,tr){
  const {multiple,sales,cap,sector,run}=ref;
  const en=tr('zh|en')==='en';
  const amount=n=>salesAmount(n,en);
  const bases=[{sales,multiple},...(run?[run]:[])];
  const peers=sector.map(p=>p.name);
  const bills=ref.billsRatio>0
    ?tr(`截至 ${ref.periodEnd}，未来一年要付的采购和租赁款约为过去一年营收的 ${ref.billsRatio} 倍。|As of ${ref.periodEnd}, purchase and lease payments due over the next year were about ${ref.billsRatio}× the previous year’s revenue.`)
    :tr('未来一年要付多少，以公司披露为准。|Check the company’s disclosures for payments due over the next year.');
  const heading=tr('现在的股价，需要多高的收入来支撑？|How much revenue would it take to support today’s stock price?');
  const marketCap=tr(`${cap} 万亿|$${cap}T`);
  const salesLabels=i=>`<small class="sales-result-label">${i?tr('年化倍数|Run-rate multiple'):tr('市销率|P/S')}</small>
          <small>${tr('市值<span class="sales-unit">（美元）</span>|Market cap')}</small>
          <small>${i?tr('年化收入<span class="sales-unit">（美元）</span>|Annualized sales'):tr('近一年收入<span class="sales-unit">（美元）</span>|12-month sales')}</small>`;
  return `<div class="sales-graphics">
    <section>
      ${salesOpening(tr)}
      ${run?`<div class="sales-tabs" role="group" aria-label="${tr('营收怎么算|How revenue is calculated')}">
        <button type="button" aria-pressed="true">${tr('滚动 TTM|TTM')}</button>
        <button type="button" aria-pressed="false">${tr('年化 Run-Rate|Run Rate')}</button>
      </div>`:''}
      <div class="sales-cup">${salesCup(multiple)}</div>
      <small class="sales-key">${tr('1 个方块 ≈ 1 倍营收|1 cube ≈ 1× revenue')}</small>
      <small class="sales-hint">${tr('方块大小会自动调整，倍数看下方数字。|Cubes resize to fit. See the multiple below.')}</small>
      <div class="sales-readout" aria-live="polite">
      ${bases.map((basis,i)=>`<div class="sales-basis" data-multiple="${basis.multiple}" aria-hidden="${i!==0}">
        <div class="sales-equation">
          ${salesLabels(i)}
          <b>${basis.multiple.toFixed(1)}×</b><span>≈</span><b>${marketCap}</b><span>÷</span><b>${amount(basis.sales)}</b>
        </div>
        <small class="sales-note">${i?tr(`${ref.periodEnd.slice(0,4)} 年 Q${run.quarter} 营收 ${amount(run.q)}美元 × 4，仅作年化演算，不代表预测。|Q${run.quarter} revenue for ${ref.periodEnd.slice(0,4)} (${amount(run.q)}) × 4. This is an illustration, not a forecast.`):tr(`截至 ${ref.periodEnd} 的过去 12 个月实际营收。|Actual sales for the 12 months ended ${new Date(ref.periodEnd+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}.`)}</small>
      </div>`).join('')}
      </div>
    </section>
    <section class="sales-scenario" lang="${en?'en':'zh'}">
      <span class="sales-step"><span aria-hidden="true">02</span>${tr('收入涨了，还贵吗？|Still expensive if sales grow?')}</span>
      <h3>${heading}</h3>
      <small>${tr('市值 = 股价 × 总股数。|Market cap = share price × shares outstanding.')}</small>
      <div class="sales-guides">
        ${bases.map((_,i)=>`<small aria-hidden="${i!==0}">${i?tr('假设股价和总股数不变，看看年化收入增长后，年化倍数会怎么变。|If the share price and share count stay the same, how does growth in annualized revenue affect the run-rate multiple?'):tr('假设股价和总股数不变，看看收入增长后，市销率会怎么变。|If the share price and share count stay the same, how does revenue growth affect P/S?')}</small>`).join('')}
      </div>
      <div class="sales-trials">
        ${bases.map((basis,i)=>`<div class="sales-trial" data-sales="${basis.sales}" data-multiple="${basis.multiple}" aria-hidden="${i!==0}">
          ${salesLabels(i)}
          <b class="sales-result"></b><span>≈</span><b>${marketCap}</b><span>÷</span><b class="sales-adjusted"></b>
          <small class="sales-drop"></small><small>${tr('不变|Unchanged')}</small><small class="sales-growth"></small>
        </div>`).join('')}
      </div>
      <input id="sales-growth" type="range" min="0" max="300" step="5" value="100">
      <div class="sales-limits"><span aria-hidden="true">0%</span><label for="sales-growth">${tr('收入增长幅度|Revenue growth')}</label><span aria-hidden="true">+300%</span></div>
      <div class="sales-guides">
        ${bases.map((_,i)=>`<small aria-hidden="${i!==0}">${i?tr('年化倍数降了，不代表公司就赚钱了。|A lower run-rate multiple doesn’t mean the company is profitable.'):tr('市销率降了，不代表公司就赚钱了。|A lower P/S ratio doesn’t mean the company is profitable.')}</small>`).join('')}
      </div>
    </section>
    <section class="sales-risks">
      <span class="sales-step"><span aria-hidden="true">03</span>${tr('还要注意哪些风险？|What risks should you watch for?')}</span>
      <h3>${tr('收入增长还要过哪两关？|What else needs to go right?')}</h3>
      <div class="sales-check">
        <div>${tr('<b>算力承诺：</b>新增收入能覆盖新增算力成本吗？|<b>Compute commitments.</b> Can extra revenue cover the extra cost of computing? ')}${bills}${tr('即使增长放缓，也得按合同付款。| Payments still come due if growth slows.')}</div>
        <div>${tr('<b>渠道分成：</b>如果公司公布的收入已经扣了平台分成，算利润时就别再扣一次。|<b>Platform fees.</b> If reported revenue already excludes the platform’s cut, don’t subtract it again when calculating profit.')}</div>
      </div>
      ${peers.length?costComparison(peers,tr):''}
    </section>
    </div>`;
}
function costComparison(peers,tr){
  const rows=[
    ['cpu',tr('算力与基础设施|Compute and infrastructure'),'server',tr('折旧与摊销|Depreciation and amortization')],
    ['flask-conical',tr('模型研发|Model research'),'zap',tr('电费与机房租金|Power and rent')],
    ['receipt-text',tr('渠道分成|Platform fees'),'cloud-cog',tr('机房运维|Data center upkeep')]
  ];
  const cell=(icon,label)=>`<td><div><img src="./icons/lucide/${icon}.svg" width="18" height="18" alt="">${label}</div></td>`;
  return `<div class="sales-context">
    <h3>${tr('同样做 AI，为什么不能直接比市销率？|Why can’t we compare AI stocks on P/S alone?')}</h3>
    <h4>${tr('钱主要花在哪？|Where does the money go?')}</h4>
    <table class="cost-examples" aria-label="${tr('两类业务的开支举例|Examples of costs by business model')}">
      <thead><tr>
        <th scope="col">${tr('模型服务|AI model services')}<small>Anthropic</small></th>
        <th scope="col">${tr('云算力租赁|Compute rentals')}<small>${peers.join(' / ')}</small></th>
      </tr></thead>
      <tbody>${rows.map(([a,b,c,d])=>`<tr>${cell(a,b)}${cell(c,d)}</tr>`).join('')}</tbody>
    </table>
    <small>${tr('同样是 100 元收入，两种生意最后能留下的钱可能不同。单看市销率，很难判断哪家更贵。|With the same $100 in revenue, these businesses may keep different amounts as profit. P/S alone can’t tell you which stock is more expensive.')}</small>
  </div>`;
}
function bindSalesScenario(panel){
  if(!panel)return;
  const slider=panel.querySelector('input');
  const trials=panel.querySelectorAll('.sales-trial');
  function update(){
    const growth=slider.valueAsNumber;
    const change=growth?'+'+growth+'%':'0%';
    trials.forEach(trial=>{
      const result=salesScenario(Number(trial.dataset.multiple),Number(trial.dataset.sales),growth);
      trial.querySelector('.sales-adjusted').textContent=salesAmount(result.sales,panel.lang==='en');
      trial.querySelector('.sales-result').textContent=result.target+'×';
      trial.querySelector('.sales-growth').textContent=change;
      trial.querySelector('.sales-drop').textContent=result.drop?'−'+result.drop+'%':'0%';
      if(trial.getAttribute('aria-hidden')==='false'){
        slider.setAttribute('aria-valuetext',change+', '+trial.querySelector('.sales-result-label').textContent+' '+result.target+'×');
      }
    });
  }
  const root=panel.closest('.sales-graphics');
  const buttons=root.querySelectorAll('.sales-tabs button');
  const bases=root.querySelectorAll('.sales-basis');
  const cup=root.querySelector('.sales-cup');
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    buttons.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(i===j)));
    bases.forEach((basis,j)=>basis.setAttribute('aria-hidden',String(i!==j)));
    trials.forEach((trial,j)=>trial.setAttribute('aria-hidden',String(i!==j)));
    panel.querySelectorAll('.sales-guides').forEach(group=>{
      group.querySelectorAll('small').forEach((guide,j)=>guide.setAttribute('aria-hidden',String(i!==j)));
    });
    updatePePanel(cup,salesCup(Number(bases[i].dataset.multiple)));
    update();
  }));
  slider.addEventListener('input',update);
  update();
}
function screenSugar(id,ticker,tr){
  const row=valuations[id];
  if(row.ticker!==ticker)throw Error('Mismatched listing '+id);
  const {metric,date,now,fy,excluded_fy:excluded=[]}=row;
  const turnaround=metric==='PE'&&row.net_millions>0&&(row.turned_profitable||(row.annual?.[0]===fy&&row.annual[1]<0));
  const mode=turnaround?'M2':row.mode;
  const points=[],valid=[],lossYears=[];
  row.past.forEach((v,i)=>{
    if(metric==='PE'&&v===null&&row.loss_fy?.includes(fy-i))lossYears.push(fy-i);
    if(Number.isFinite(v)&&v>0&&!excluded.includes(fy-i)){
      points.push('FY'+(fy-i)+' · '+v.toFixed(2)+'×');valid.push(v);
    }
  });
  valid.sort((a,b)=>a-b);
  const thin=valid.length<3,rank=valid.filter(v=>v<now).length/valid.length;
  const own=thin?'NA':rank<=.25?'Low':rank>=.75?'High':'Mid';
  const comparable=ref=>ref&&ref.date===date&&ref.metric===metric&&ref.value>0&&Number.isFinite(ref.value)?
    {...ref,title:tr(ref.title)}:null;
  const dated=key=>comparable(sweetnessSnapshot.benchmarks[key])||
    comparable(sweetnessSnapshot.previous_benchmarks?.[date]?.[key]);
  const candidate=dated(row.benchmark);
  const benchmark=metric!=='PS'||(candidate?.peer===true&&candidate.basis==='TTM'&&row.benchmark!==ticker)?candidate:null;
  // Market context only. Never use the index as a peer or a rating input.
  const indexPS=dated('SP500_PS');
  const marketPS=metric==='PS'&&indexPS?.basis==='TTM'&&indexPS.peer===false?indexPS:null;
  const indexPB=metric==='PB'?dated('SP500_PB'):null;
  const marketPB=indexPB?.peer===false?indexPB:null;
  const ratio=benchmark?now/benchmark.value:null;
  const external=!benchmark||benchmark.peer?'NA':ratio<=.8?'Low':ratio>=1.25?'High':'Mid';
  const conflict=(own==='High'&&external==='Low')||(own==='Low'&&external==='High');
  const level=metric==='PE'&&['M1','M2'].includes(mode)?sweetnessIndex(own,external):null;
  const p=row.history_percentile;
  const locked=row.status==='Locked'&&mode==='M1'&&level!==null&&own===external&&row.rule_type==='continuous'&&
    row.history_sufficient===true&&row.basis_matched===true&&row.exceptions_cleared===true&&
    Number.isFinite(p)&&p>=0&&p<=1&&(p<.25?'Low':p>.75?'High':'Mid')===own&&
    ![.25,.75].includes(p)&&![.25,.75].includes(rank)&&![.8,1.25].includes(ratio)&&row.confirmed_level===level;
  const refSales=salesReference(row,tr);
  const proxyCard=proxyValuationCard(row,refSales,tr);
  const salesRef=proxyCard?refSales:null;
  // The valuation basis is independent of volatility and rating readiness.
  const family=salesRef?'sales':({PE:'earnings',PS:'sales',PB:'assets',price:null})[metric];
  const reliability=locked?['rel.locked']:mode==='M3'||mode==='PB'||salesRef?['rel.proxy']:
    thin||!benchmark?['rel.insufficient']:mode==='M2'?['rel.prelim','rel.volatile']:['rel.prelim'];
  const msg=sweetnessSnapshot.messages;
  const thinReason=lossYears.length&&valid.length+lossYears.length===row.past.length&&msg.thin_losses
    ?msg.thin_losses.replaceAll('{losses}',lossYears.length):msg.thin;
  const reason=tr(row.turned_profitable&&turnaround?row.reason:turnaround?'上一财年亏损，最近 12 个月刚转为盈利，还要看利润能否持续。|The company lost money last fiscal year but turned profitable over the past 12 months. Watch whether profits hold up.':locked?msg.locked:conflict?msg.conflict:mode==='PRICE'||!row.past.length?row.reason:
    thin?thinReason:metric==='PE'&&!benchmark?msg.missing:row.reason).replace('{n}',valid.length).replace('{years}',row.past.length);
  return {family,mode,metric,level,conflict,thin,valid,points,lossYears,peerNote:benchmark?.peer?tr(row.peer_note??'业务阶段不同，不能只凭倍数判断贵贱。|Different business stages limit direct comparisons.'):null,now,date,own,external,benchmark,marketPS,marketPB,locked,reason,reliability,excluded,salesRef,proxyCard,turnaround};
}
function anchorSummary(s,tr,years){
  if(s.marketPB)return tr('主要看自身历史，标普 500 只作参考。市净率低于大盘，也不一定便宜。|Start with the company’s own P/B history. The S&P 500 adds context, but a lower P/B doesn’t necessarily mean the stock is cheap.');
  if(s.metric==='PS'){
    const reason=!years?s.reason:s.thin?tr('可比较的年份还不够。|There are too few comparable years.'):
      s.peerNote||tr('还没有能直接比较的同业市销率。|No peer P/S is available for a direct comparison yet.');
    return reason+(s.marketPS?tr('标普 500 只作大盘参考。| The S&P 500 is for context only.'):'');
  }
  if(s.metric!=='PE'||s.thin||s.conflict||!s.benchmark||s.benchmark.peer)return s.reason;
  const delta=(s.now/s.benchmark.value-1)*100;
  const pct=Math.round(Math.abs(delta));
  const benchmark=s.benchmark.title.replace(/(\d)$/, '$1 ');
  const comparison=word(!pct?'read.near':delta>0?'read.above':'read.below',tr,{benchmark:tr('zh|en')==='zh'?benchmark:s.benchmark.title,pct});
  const position=tr({Low:'偏低|low',Mid:'处于中间水平|mid-range',High:'偏高|high'}[s.own]);
  return word('read.anchors',tr,{years,self_label:position,comparison});
}
function historyMedian(values){
  const middle=values.length/2;
  return (values[Math.floor(middle)]+values[Math.ceil(middle)-1])/2;
}
function sugarRangeLabel(metric,periods,tr){
  if(metric==='price')return tr('近期股价区间|Recent price range');
  return tr(`过去 ${periods} 年区间|Past ${periods} years`);
}
// Choose one zero-based scale for every visible row. The payback cup is independent.
function sweetnessScaleFor(maximum,current,years){
  const target=years?45:40;
  const magnitude=Math.floor(Math.log10(maximum/target));
  const base=10**(years?Math.max(0,magnitude):magnitude);
  const steps=years?[1,2,3,5,10]:[1,1.25,1.5,2,2.5,3,4,5,6,8,10];
  const unit=steps.map(n=>Number((n*base).toPrecision(4))).find(n=>maximum<=target*n)??10*base;
  const slots=Math.min(45,Math.max(30,Math.ceil(maximum/unit),Math.ceil(current/unit)+2));
  return {unit,slots};
}
function sugarRulers(screen,metric,tr,format,periods){
  const {valid,now,marketPS}=screen;
  const benchmark=screen.marketPB||marketPS||screen.benchmark;
  const peer=marketPS&&screen.benchmark?.peer?screen.benchmark:null;
  const low=valid[0]??now,high=valid.at(-1)??now;
  const isPE=metric==='PE'&&screen.mode==='M1';
  const ref=benchmark?.value;
  const maximum=Math.max(now,ref??0,peer?.value??0,screen.thin?0:high);
  const {unit,slots}=sweetnessScaleFor(maximum,now,isPE);
  const filledCount=value=>Math.min(slots,Math.max(1,Math.ceil(value/unit-1e-9)));
  const belowCount=Math.min(filledCount(high)-1,Math.floor(low/unit+1e-9));
  const pearlCenter=index=>(index+.5)/slots;
  const ruler=(to,kind)=>{
    const filled=filledCount(to);
    const first=kind==='range-tube'?pearlCenter(Math.max(0,belowCount)):0;
    const tint=` style="--first:${first};--last:${pearlCenter(filled-1)}"`;
    const dots=Array.from({length:slots},(_,i)=>{
      if(kind==='range-tube' && i<belowCount)return '<i class="below-range"></i>';
      return i<filled?'<i></i>':'<i class="after-end"></i>';
    }).join('');
    return `<div class="sugar-rule ${kind}" aria-hidden="true"><div class="track"${tint}>${dots}</div></div>`;
  };
  // Merge coincident references at the pearl center. The benchmark spans all rows.
  const currentIndex=filledCount(now)-1;
  const refs=new Map();
  function add(index,kind){
    if(!refs.has(index))refs.set(index,[]);
    refs.get(index).push(kind);
  }
  if(!screen.thin){
    add(belowCount,'history-low');
    add(filledCount(high)-1,'history-high');
  }
  if(benchmark)add(filledCount(ref)-1,'benchmark-guide');
  let historyGuides='',marketGuide='';
  const sharedNotes=[];
  const labels={'history-low':tr('历史下限|historical low'),'history-high':tr('历史上限|historical high'),
    'benchmark-guide':ref!=null?benchmark.title:'',current:tr('当前值|current value')};
  for(const [index,kinds] of refs){
    const market=kinds.includes('benchmark-guide');
    const same=index===currentIndex;
    const split=market&&kinds.length>1;
    const names=same?[...kinds,'current']:kinds;
    if(names.length>1){
      const group=names.map(k=>labels[k]).join(tr('、| + ')).replaceAll('&','&amp;').replaceAll('<','&lt;');
      sharedNotes.push(tr('同一格内的数值：|Values in the same slot: ')+group);
    }
    const marker=`<span aria-hidden="true" class="sugar-guide ${market?'benchmark-guide':kinds[0]}" style="--at:${pearlCenter(index)}"${split?' data-shared="'+kinds.join(' ')+'"':''}></span>`;
    if(market)marketGuide=marker;
    else historyGuides+=marker;
  }
  const step=Number(unit.toPrecision(4));
  const measure=tr({PE:'当前值|Current',PS:'当前市销率|Current P/S',PB:'当前市净率|Current P/B'}[metric]);
  const summary=anchorSummary(screen,tr,periods);
  return `<div class="sugar-summary">${summary.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
    <figure class="timeline" style="--slots:${slots};--years:${slots}">
    <div class="line sugar-heading"><h3>${measure}</h3><strong>${isPE?tr('约 |About '):''}${format(now)}</strong></div>
    <div class="sugar-rulers">
    <div class="sugar-history-span">
    ${ruler(now,'current-tube')}
    ${!valid.length?'':screen.thin?`<div class="line sugar-heading"><h3>${tr('可比较的年份|Years we can compare')}</h3></div>${screen.points.map(point=>`<div class="line sugar-heading"><h3>${point}</h3></div>`).join('')}`:`
    <div class="line sugar-heading"><h3>${sugarRangeLabel(metric,periods,tr)}</h3><strong>${format(low)} – ${format(high)}</strong></div>
    ${ruler(high,'range-tube')}
    ${historyGuides}`}
    </div>
    ${[peer,benchmark].filter(Boolean).map(item=>`<div class="line sugar-heading"><h3>${item.title}${item.peer?tr(' · 同行参考| · Peer comparison'):''}</h3><strong>≈ ${format(item.value)}</strong></div>
    ${ruler(item.value,'external')}`).join('')}${marketGuide}
    </div>
    ${benchmark||metric==='PS'?'':metric==='PB'?`<div class="line sugar-heading"><h3>${tr('标普 500 市净率|S&P 500 P/B')}</h3><strong>${tr('暂无同日数据|No same-day data')}</strong></div>`:`<div class="line sugar-heading"><h3>${tr('外部参照|Benchmark')}</h3><strong>${tr('暂无可比数据|No comparable data')}</strong></div>`}
    <figcaption>${tr('1 颗珍珠 ≈ |1 pearl ≈ ')}${isPE?step+tr(' 年|'+(step===1?' year':' years')):step+'×'}${sharedNotes.map(note=>'<br>'+note).join('')}</figcaption>
  </figure>`;
}

function valuationPearls(years){
  const top=46,bot=236,k=16/190,xl=y=>40-(bot-y)*k,xr=y=>160+(bot-y)*k,H=bot-top-8;
  const full=Math.floor(years+1e-9),frac=years-full,n=full+(frac>.05?1:0);
  const rowsFor=(r,step)=>{const d=2*r+1.5,rows=[];let row=0,c=0;while(c<n&&row<80){const cy=bot-3-r-row*step,L=xl(cy)+r+3,R=xr(cy)-r-3,off=row%2?d/2:0;const cnt=Math.min(n-c,Math.max(1,Math.floor((R-L-off)/d)+1));rows.push(cnt);c+=cnt;row++}return rows};
  let lo=1,hi=50;
  for(let it=0;it<30;it++){const r=(lo+hi)/2,rows=rowsFor(r,(2*r+1.5)*.88);const h=2*r+(rows.length-1)*(2*r+1.5)*.88;if(h<=H)lo=r;else hi=r}
  const r=lo,d=2*r+1.5,rows=rowsFor(r,d*.88),step=rows.length>1?Math.min(d,(H-2*r)/(rows.length-1)):0;
  const ps=[];rows.forEach((cnt,ri)=>{const cy=bot-3-r-ri*step,L=xl(cy)+r+3,R=xr(cy)-r-3,w=(cnt-1)*d,x0=(L+R-w)/2;for(let q=0;q<cnt;q++)ps.push({x:x0+q*d,y:cy,r,h:1})});
  if(frac>.05)ps[n-1].h=frac;
  return ps;
};

function peCaptions(tr){
  return [
    tr('按最近 12 个月的净利润计算|Based on the past 12 months’ earnings'),
    tr('按上一完整财年的净利润计算|Based on last fiscal year’s earnings'),
    tr('按未来 12 个月的预计净利润计算|Based on the next 12 months’ estimated earnings')
  ];
}
function pePanel(value,caption,tr,status='',mode=null){
  const years=value?.toFixed(2);
  const unit=Math.max(1,Math.ceil(value/500));
  const dots=status?'<text x="100" y="147" text-anchor="middle" font-size="36" fill="var(--ink-2)">—</text>':valuationPearls(value/unit).map(({x,y,r,h})=>{
    const shape=h===1?`<circle r="${r}"/>`:
      `<circle r="${r}" fill="none" stroke="currentColor"/><svg x="-${r}" y="-${r}" width="${2*r*h}" height="${2*r}" overflow="hidden"><circle cx="${r}" cy="${r}" r="${r}"/></svg>`;
    return `<g class="pe-dot" transform="translate(${x} ${y})">${shape}</g>`;
  }).join('');
  return `<div class="pe-caption"><span>${caption}</span>${peCaptions(tr).map(text=>`<span aria-hidden="true">${text}</span>`).join('')}</div>
    ${valuationCup(dots)}
    <div class="pe-result">${status?'<strong>'+status+'</strong>':'<strong>'+word('read.standard',tr,{payback_yrs:Math.round(value)})+'</strong><span>P/E '+years+'×'+(mode?' · TTM':'')+'</span>'}</div>
    ${status?'':`<div class="pe-legend"><span class="pe-key">${tr('杯子 = 市值|Cup = market cap')}</span>
      <span class="pe-key pearl">${tr('1 颗珍珠 ≈ '+unit+' 年净利润|1 pearl ≈ '+unit+(unit===1?' year':' years')+' of earnings')}</span></div>`}
    <small class="pe-disclaimer">${tr("假设利润不变，实际回本时间仅供参考|Assumes flat earnings. Payback is an estimate.")}</small>`;
}
function peTabs(now,tr,mode){
  const labels=[[1,'静态|Last FY'],[0,'滚动 TTM|TTM']];
  return `<div class="pe-tabs" role="group" aria-label="${tr('市盈率怎么算|How P/E is calculated')}">${labels.map(([i,label])=>`<button type="button" data-pe="${i}" aria-pressed="${i===0}">${tr(label)}</button>`).join('')}</div>
    <div class="pe-output" aria-live="polite">${pePanel(now,peCaptions(tr)[0],tr,'',mode)}</div>
    <div popover id="pe-dates" aria-labelledby="pe-dates-title">
      <button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="pe-dates" popovertargetaction="hide"></button>
      <strong id="pe-dates-title">${tr('数据日期不同|Different data dates')}</strong>
      <p></p>
    </div>`;
}
function updatePePanel(output,html){
  const old=[...output.querySelectorAll('.pe-dot')];
  output.innerHTML=html;
  if(!output.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=output.querySelector('.pe-cup > g');
  const dots=[...layer.querySelectorAll('.pe-dot')];
  const count=Math.max(old.length,dots.length);
  const pose=(x,y,scale)=>`translate(${x}px,${y}px) scale(${scale})`;
  for(let i=0;i<count;i++){
    const before=old[i],after=dots[i],node=after||before;
    const start=(before||after).transform.baseVal.getItem(0).matrix;
    const end=node.transform.baseVal.getItem(0).matrix;
    const radius=Number(node.firstElementChild.getAttribute('r'));
    const size=dot=>radius?Number(dot.firstElementChild.getAttribute('r')):Number(dot.querySelector('rect').getAttribute('width'));
    const ratio=before?size(before)/size(node):0;
    const delay=75*(after?i:count-i)/count;
    if(!after){
      node.removeAttribute('class');
      layer.append(node);
    }
    const motion=node.animate([
      {transform:pose(start.e,start.f-(before?0:9),ratio),opacity:before?1:0},
      {transform:pose(end.e,end.f+(after?0:5),after?1:0),opacity:after?1:0}
    ],{duration:after?340:200,delay,easing:'cubic-bezier(.22,.72,.28,1)',fill:'backwards'});
    if(!after)motion.onfinish=()=>node.remove();
    if(radius&&before&&after&&node.children.length>1){
      const width=el=>Number(el.children[1]?.getAttribute('width')??2*el.firstElementChild.getAttribute('r'));
      node.children[1].animate([{width:width(before)/ratio+'px'},{width:width(node)+'px'}],{duration:340,easing:'ease-out'});
    }
  }
}
function forwardPeRow(data,ticker,now=Date.now()){
  if(data?.version!==1 || data.provider!=='GuruFocus' || data.metric!=='forward_pe_ratio')return null;
  const row=data.companies?.[ticker];
  if(!Number.isFinite(row?.value)||row.value<=0||row.value>10000)return null;
  const time=Date.parse(row.date+'T00:00:00Z');
  if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==row.date||
     time>now||now-time>=8*86400000)return null;
  return row;
}
async function loadForwardPe(){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),4500);
  try{
    const response=await fetch('./data/v1/forward-pe.json',{signal:controller.signal,cache:'no-cache'});
    if(!response.ok)throw Error('Forward P/E unavailable');
    return await response.json();
  }finally{clearTimeout(timeout)}
}
function bindPeTabs(id,ticker,tr){
  const tabs=document.querySelector('.pe-tabs');
  if(!tabs)return;
  const output=document.querySelector('.pe-output');
  const ttm=output.innerHTML;
  const label=tabs.parentElement.querySelector('.card-lesson > span');
  const defaultLabel=label?.textContent;
  function syncLesson(value){
    if(!label)return;
    const n=Number(value?.toFixed(2));
    if(!Number.isFinite(n) || n<=0){label.textContent=defaultLabel;return}
    label.textContent=tr(`市盈率 ${n} 倍，要等 ${n} 年回本吗？|Does ${n}× P/E mean ${n} years to break even?`);
    if(label.scrollWidth>label.clientWidth || label.offsetHeight>24)
      label.textContent=tr(`${n} 倍，要等 ${n} 年回本吗？|${n}× P/E = ${n} years?`);
  }
  const show=(html,value)=>{
    updatePePanel(output,html);
    syncLesson(value);
  };
  const {date,now}=screenSugar(id,ticker,tr);
  syncLesson(now);
  const stamp=tabs.parentElement.querySelector(".metric-date");
  function showDate(value,label){
    stamp.textContent=value;
    if(!date || value===date)return;
    const info=document.createElement('button');
    info.type='button';
    info.className='info';
    info.setAttribute('popovertarget','pe-dates');
    info.setAttribute('aria-label',tr('查看数据日期|See data dates'));
    stamp.append(info);
    document.querySelector('#pe-dates p').textContent=label+' '+value+' · '+tr('滚动市盈率|TTM P/E')+' '+date;
  }
  let caps,forecast,revision=0;
  // The two default buttons fill the row until this ticker has a valid forecast.
  loadForwardPe().then(data=>{
    forecast=forwardPeRow(data,ticker);
    if(!forecast || !tabs.isConnected)return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.pe='2';
    button.setAttribute('aria-pressed','false');
    button.textContent=tr('动态|Forward');
    tabs.append(button);
  }).catch(()=>{/* Optional feed is absent on public or offline builds. */});
  tabs.addEventListener('click',async event=>{
    const button=event.target.closest('button[data-pe]');
    if(!button||button.getAttribute('aria-pressed')==='true')return;
    const request=++revision;
    output.style.minHeight=output.getBoundingClientRect().height+'px';
    for(const item of tabs.children)item.setAttribute('aria-pressed',String(item===button));
    stamp.textContent=button.dataset.pe==='0'?date:'';
    if(button.dataset.pe==='0'){show(ttm,now);return}
    if(button.dataset.pe==='2'){
      const caption=peCaptions(tr)[2];
      const row=forecast;
      showDate(row.date,tr('动态市盈率|Forward P/E'));
      show(pePanel(row.value,caption,tr),row.value);
      const note=output.querySelector('small');
      const source=document.createElement('a');
      source.href='https://www.gurufocus.com/term/forward-pe-ratio/'+(ticker==='00700'?'HKSE:00700':encodeURIComponent(ticker));
      source.target='_blank';
      source.rel='noopener noreferrer';
      source.textContent='GuruFocus';
      note.replaceChildren(source,tr(' · 预测可能变化，实际回本时间仅供参考| · Forecasts may change. Payback is an estimate.'));
      return;
    }
    syncLesson(null);
    const [fy,profit]=valuations[id].annual||[];
    const basis=peCaptions(tr)[1];
    const missing=pePanel(null,basis,tr,tr('暂无数据|No data'));
    if(!(profit>0) || fy!==valuations[id].fy){show(missing);return}
    output.querySelector('.pe-result').textContent=tr('加载中…|Loading…');
    try{
      caps??=fetch('./data/v1/market-caps.json').then(r=>r.json());
      const row=(await caps).companies[id];
      if(request!==revision)return;
      if(!row?.date || row.date!==date || row.ticker!==ticker || !Number.isFinite(row.marketCapUSD) || row.marketCapUSD<=0){
        show(missing);
        return;
      }
      showDate(row.date,tr('市值|Market cap'));
      const multiple=row.marketCapUSD/profit;
      show(pePanel(multiple,basis,tr),multiple);
    }catch{
      caps=null;
      if(request===revision)show(missing);
    }
  });
}

function salesPeriodEnd(row,tr){
  const end=row.review?.ttm_end??row.ttm_end;
  if(end)return end;
  // Some snapshots only identify the reporting month. Don't infer a day.
  const match=/^([A-Z][a-z]{2}) '(\d{2})$/.exec(row.ttm_month);
  if(!match)return '';
  const month='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').indexOf(match[1])+1;
  return month?tr(`20${match[2]} 年 ${month} 月|${match[1]} 20${match[2]}`):'';
}
function valuationHelp(row,s,tr,id='sugar-help'){
  const w=k=>word(k,tr),label=screenLabel(s,tr),title=sweetnessTitle(s,tr);
  const method={PE:tr('近 12 个月市盈率|TTM P/E'),PS:tr('近 12 个月市销率|TTM P/S'),PB:tr('市净率|P/B'),price:tr('收盘价|Close')}[row.metric];
  const salesStatus=s.salesRef&&id==='sugar-help';
  const count=s.valid.length;
  const end=row.metric==='PS'&&salesPeriodEnd(row,tr);
  const period=!row.past.length?'':' · '+word('help.window',tr,{
    years:row.past.length,count,unit:tr(count===1?'份年报|annual':'份年报|annuals')
  });
  const date=tr('zh|en')==='zh'?s.date:new Date(s.date+'T00:00:00Z').toLocaleDateString('en-US',{
    month:'short',day:'numeric',year:'numeric',timeZone:'UTC'
  });
  return `<button type="button" class="sugar-status" popovertarget="${id}">${label}</button>
    <div popover class="valuation-help${salesStatus?' sales-status':''}" id="${id}" aria-labelledby="${id}-title">
    <button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="${id}" popovertargetaction="hide"></button>
    ${salesStatus?`<strong id="${id}-title">${tr('为什么暂不定档？|Why is this unrated?')}</strong>
    <p>${s.reason}</p>
    <h4>${tr('接下来看什么？|What to watch')}</h4><p>${tr(row.boundary)}</p>`:`
    <strong id="${id}-title">${s.proxyCard?title:label+' · '+title}</strong>
    <h4>${w(s.locked?'help.confirmed':'help.reason')}</h4><p>${s.reason}${s.metric==='PS'?tr('市销率只反映市场愿意为收入付多少，不能单凭它定甜度。| P/S shows what investors pay for sales. It cannot determine a sweetness rating on its own.'):''}</p>
    <h4>${w('help.boundary')}</h4><p>${tr(row.boundary)}</p>
    <h4>${w('help.basis')}</h4><p>${s.salesRef?salesBasisLines(s.salesRef,tr):(end?tr('股价日期 · |Share price on ')+date+'<br>'+tr('近 12 个月营收和净利润截至 |Revenue and net income for the 12 months ended ')+end+tr('。|.')+'<br>'+method+period:method+period+' · '+date)}</p>`}
    <small>${w('help.footer')}</small></div>`;
}
function metricHeader(term,period){
  return `<div class="metric-meta"><small class="metric-term">${term}</small><small class="metric-date">${period??''}</small></div>`;
}
function operatingSignals(row,tr){
  const data=row.operating_signals;
  if(row.metric!=='price'||!data||data.source!==row.filing||!/^\d{4}-\d{2}-\d{2}$/.test(data.period_end)
    ||typeof data.summary!=='string'||!data.summary.includes('|'))return '';
  const {revenue,compute,gross_margin:margin,period_end:end}=data;
  const year=end.slice(0,4),month=Number(end.slice(5,7));
  const growth=revenue?.quarter_yoy_pct,due=compute?.due_12m_usd_millions;
  if(![3,6,9,12].includes(month)||!end.endsWith(month===6||month===9?'30':'31')||
     ![growth,due].every(Number.isFinite)||growth<=0||due<=0||
     revenue.level!=='high'||compute.minimum_purchase_required!==true)return '';
  const quarter=month/3;
  const number=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
  const amounts=[revenue.prior_year_quarter_usd_millions,revenue.quarter_usd_millions];
  const comparable=amounts.every(n=>Number.isFinite(n)&&n>0)
    &&Math.round((amounts[1]/amounts[0]-1)*100)===growth;
  const zh=tr('zh|en')==='zh';
  const usd=n=>number(n/(zh?100:1000));
  const pair=(values,labels)=>`<div class="signal-pair">${values.map((amount,i)=>`<div><b>${usd(amount)}</b><i style="height:${60*amount/Math.max(...values)}px"></i><span>${labels[i]}</span></div>`).join('')}</div>`;
  const chart=comparable?pair(amounts,[year-1,year]):'';
  const total=compute.total_committed_usd_millions;
  const trailing=trailingSales(data);
  const hasRatio=trailing>0&&Number.isFinite(due/trailing);
  const periodRange=offset=>{
    const stamp=index=>Math.floor(index/12)+'.'+String(index%12+1).padStart(2,'0');
    const start=Number(year)*12+month+offset;
    return `${stamp(start)}–${stamp(start+11)}`;
  };
  const contractsChart=hasRatio?pair([trailing,due],[
    tr('收入|Revenue'),tr('账单|Bills')
  ]):'';
  const totalNote=Number.isFinite(total)&&total>=due?
    tr(`采购和租赁承诺总额约 ${usd(total)} 亿美元，主要涉及算力和基础设施。|Purchase and lease commitments total about $${usd(total)}B, mainly for computing and infrastructure.`):'';
  const dots=count=>`<div class="signal-dots" aria-hidden="true">${'<i></i>'.repeat(100-count)}${'<i class="filled"></i>'.repeat(count)}</div>`;
  const marginDots=values=>`<div class="margin-dots" aria-hidden="true">${values.map((pct,i)=>
    `<div>${dots(Math.round(pct))}<span>${year-1+i}</span></div>`).join('')}</div>`;
  const signal=(level,visual,question,term,value)=>`<figure data-level="${level}">
    ${visual}<figcaption><strong>${tr(question)}</strong><small>${tr(term)}</small>${value?`<b>${value}</b>`:''}</figcaption>
  </figure>`;
  const revenueTerm=comparable?
    `${"一二三四"[quarter-1]}季度营收（亿美元）|Q${quarter} revenue (USD billions)`:
    `营收增速 · ${year} 年${"一二三四"[quarter-1]}季度|Revenue growth · Q${quarter} ${year}`;
  const grossPct=(sales,cost)=>Number.isFinite(sales)&&sales>0&&Number.isFinite(cost)&&cost>=0
    ?100*(sales-cost)/sales:null;
  const prior=grossPct(margin?.prior_year_revenue_usd_millions,margin?.prior_year_cost_of_revenue_usd_millions);
  const current=grossPct(margin?.revenue_usd_millions,margin?.cost_of_revenue_usd_millions);
  const marginFigure=Number.isFinite(prior)&&Number.isFinite(current)?
    signal('margin',prior>=0&&current>=0?marginDots([prior,current]):'','扣掉直接成本剩多少？|What’s left after direct costs?',
      `毛利率 · ${year} 年前 ${month} 个月|Gross margin · First\u00a0${month}\u00a0months of ${year}`,
      `${prior.toFixed(1)}% → ${current.toFixed(1)}%`):'';
  const amountDue=tr(`${usd(due)} 亿美元|$${usd(due)}B`);
  return `<div class="operating-signals">
    <p>${tr(data.summary)}</p>
    ${signal('high',chart,'收入增长有多快？|How fast are sales growing?',revenueTerm,tr(`<small>同比</small> +${number(growth)}%|+${number(growth)}% <small>YoY</small>`))}
    ${marginFigure}
    ${signal('minimum',contractsChart,'未来一年要付多少？|What’s due in the next 12 months?',hasRatio?'采购和租赁承诺（亿美元）|Purchase and lease commitments (USD billions)':'采购和租赁承诺|Purchase and lease commitments',
      hasRatio?tr(`<small>≈ 近一年收入的</small> ${number(due/trailing)} 倍|≈ ${number(due/trailing)}× <small>the past year’s revenue</small>`):amountDue)}
    <div id="signals-source" popover>
      <button type="button" class="dialog-close" popovertarget="signals-source" popovertargetaction="hide" aria-label="${tr('关闭|Close')}"></button>
      <strong>${tr('数据来源|Source')}</strong>
      <p>${tr('财报数据截至 |Reporting period ended ')}${end}</p>
      <p>${tr(`毛利率对比两年同期的累计数据，按（营收 − 营业成本）÷ 营收计算，尚未扣除研发等费用。|Gross margin compares the same year-to-date periods. It equals revenue less cost of revenue, divided by revenue, before R&D and other operating expenses.`)}</p>
      <p>${totalNote} ${tr(`${periodRange(0)} 需付约 ${amountDue}。部分算力即使用不完也要付费。|Payments due in ${periodRange(0)} total about ${amountDue}. Some capacity must be paid for even if unused.`)}</p>
      ${hasRatio?`<p>${tr(`${periodRange(-12)} 的收入为 ${usd(trailing)} 亿美元。这里只比较金额大小，能否按时付款还要看手头的现金和现金流。|Revenue totaled $${usd(trailing)}B in ${periodRange(-12)}. This comparison shows scale only. The ability to pay also depends on cash on hand and cash flow.`)}</p>`:''}
      <a href="${row.filing}">${tr('查看招股书|View prospectus')}</a>
    </div></div>`;
}
function bookValueDots(row,tr){
  const book=row.book_reference;
  if(!book||book.date!==row.date||row.currency!=='USD'||!/^\d{4}-\d{2}-\d{2}$/.test(book.period_end)||book.period_end>row.date)return '';
  const {assets_millions:assets,liabilities_millions:debt,noncontrolling_millions:other}=book;
  const market=book.marketCapUSD/1e6,equity=assets-debt,owners=equity-other;
  if(![assets,debt,other,market].every(n=>Number.isFinite(n)&&n>=0)||owners<=0||
     (market/owners).toFixed(2)!==row.now.toFixed(2))return '';
  const money=n=>tr((n/100).toLocaleString('en-US',{maximumFractionDigits:2})+' 亿美元|$'+(n/1000).toLocaleString('en-US',{maximumFractionDigits:2})+'B');
  const unit=10000*Math.max(1,Math.ceil(Math.max(assets,market)/2000000));
  const rows=Math.ceil(Math.max(assets,market)/(10*unit));
  const grid=(label,amount,date,split)=>{
    const dots=Array.from({length:Math.round(amount/unit)},(_,i)=>
      `<circle ${i>=split?'class="liability" ':''}cx="${5+i%10*10}" cy="${rows*10-5-Math.floor(i/10)*10}" r="3.6"/>`).join('');
    return `<div><svg aria-hidden="true" viewBox="0 0 100 ${rows*10}">${dots}</svg>
      <span>${label}</span><b>${money(amount)}</b><time>${date}</time></div>`;
  };
  return `<div class="book-value-dots">
    ${grid(tr('总资产|Total assets'),assets,book.period_end,Math.round(equity/unit))}
    ${grid(tr('市值|Market cap'),market,row.date,Infinity)}
    <small>${tr('1 个点 ≈ |1 dot ≈ ')}${money(unit)}</small>
    <div class="book-split"><span>${tr('净资产|Total equity')}</span><b>${money(equity)}</b>
      <span class="liability">${tr('负债|Liabilities')}</span><b>${money(debt)}</b></div>
    <small>${tr('市净率按归属股东的净资产 |P/B uses shareholders’ equity of ')}<span style="white-space:nowrap;font-size:inherit">${money(owners)}</span>${tr('计算。|.')}</small>
  </div>`;
}
function historicalValuation(id,ticker,tr){
  const row=valuations[id],s=screenSugar(id,ticker,tr);
  const {mode,metric,now,date,valid,benchmark,level,family}=s;
  const value=now.toFixed(2),price=metric==='price',pe=family==='earnings';
  const name={M1:'read.pe',M2:'read.pe',M3:'mode.3',PB:'mode.pb',PRICE:'mode.price'}[mode];
  const w=(k,args)=>word(k,tr,args);
  const card=s.proxyCard;
  const help=valuationHelp(row,s,tr);
  const labels=level==null?'<b>'+sweetnessTitle(s,tr)+'</b>':
    '<div class="sugar-scale">'+sweetnessScale.map((k,i)=>'<span class="tag receipt-tag'+(i===level?s.locked?' locked':' candidate':'')+'">'+w(k)+'</span>').join('')+'</div>';
  const checks=[];
  if(mode==='M2'){
    if(row.ps>0)checks.push(tr('市销率 |P/S ')+row.ps.toFixed(2)+'×');
    if(Number.isFinite(row.ocf_millions)){
      const cash=row.ocf_millions;
      const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
      const amount=Math.abs(cash)>=100
        ?tr(fmt(cash/100)+' 亿'+({USD:'美元',CNY:'元'}[row.currency]||row.currency)+'|'+row.currency+' '+fmt(cash/1000)+'B')
        :tr(fmt(cash)+' 百万 '+row.currency+'|'+row.currency+' '+fmt(cash)+'M');
      checks.push(tr('近 12 个月经营现金流 |TTM operating cash flow ')+'<span style="white-space:nowrap">'+amount+'</span>');
    }
  }
  const secondary=row.show_nasdaq_subline===true&&row.secondary_benchmark?
    '<small>'+w('read.secondary',{secondary_benchmark:tr(row.secondary_benchmark),nasdaq_note:tr(row.nasdaq_note)})+'</small>':'';
  const proxy=benchmark?.peer?'TTM':'';
  const signals=operatingSignals(row,tr);
  const term=signals?tr('经营指标|Operating Metrics'):metric==='PS'?tr('市销率（P/S）|Price-to-Sales Ratio (P/S)'):w(name);
  const title=signals?tr('赚钱进度|Path to Profitability'):
    metric==='PS'?tr('市值是收入的几倍|Price per Dollar of Sales'):
    pe?tr('回本年数|Payback Years'):
    family==='assets'?tr('市值是净资产的几倍|Price per Dollar of Book Value'):tr('收盘价|Closing price');
  const headerDate=signals?`${row.operating_signals.period_end} <button class="info" type="button" popovertarget="signals-source" aria-label="${tr('数据来源|Source')}"></button>`:date;
  const salesCard=s.family==='sales'&&metric==='PS';
  const lossNote=salesCard&&row.net_millions<0&&sweetnessSnapshot.messages.ps_loss;
  const bookChart=metric==='PB'?bookValueDots(row,tr):'';
  const note=bookChart?'':metric==='PB'?'账面净资产 = 总资产 − 全部负债|Book value = total assets − total liabilities':(salesCard&&row.watch_line)||row.boundary;
  const main=signals?'':
    pe?peTabs(now,tr,mode):
    salesCard||metric==='PB'?`<div class="valuation-metric compact-multiple"><strong>${tr(salesCard?'市销率|P/S':'市净率|P/B')} ${value}×</strong>${lossNote?'<small>'+tr(lossNote)+'</small>':''}</div>`:
    '<div class="valuation-metric"><strong>'+(price?'USD '+value:w('read.proxy',{proxy_metric:'P/S',proxy_val:value}))+'</strong></div>';
  const fmt=x=>pe&&mode==='M1'?Number(x.toFixed(2))+tr(' 年| yrs'):x.toFixed(2)+'×';
  const missing=row.past.flatMap((v,i)=>(v==null||s.excluded.includes(row.fy-i))&&!s.lossYears.includes(row.fy-i)?['FY'+(row.fy-i)]:[]);
  const delta=benchmark&&!benchmark.peer?(now/benchmark.value-1)*100:null;
  const method=pe?tr('股价除以过去 12 个月每股收益。|Share price divided by trailing 12-month earnings per share.'):
    metric==='PS'?tr('市值除以过去 12 个月收入。收入不等于利润。|Market cap divided by trailing sales. Sales are not profit.'):tr(row.boundary);
  return `<article class="valuation-summary"${mode==='M2'?' data-volatile':''}>
    ${metricHeader(term,salesCard&&salesPeriodEnd(row,tr)?headerDate+` <button type="button" class="info" popovertarget="sugar-help" aria-label="${tr('查看股价和财报日期|View price and financial reporting dates')}"></button>`:headerDate)}
    <div class="line"><h2>${title}</h2></div>
    ${pe?'<small class="pe-subtitle">'+w('read.payback')+'</small>':''}
    ${main}${bookChart}${signals||(pe||!note?'':'<p>'+tr(note)+'</p>')}
    ${mode==='M2'?`<div class="pe-risk"><strong>${tr('盈利波动较大|Volatile earnings')}</strong>
      <p>${s.turnaround?s.reason:tr(row.reason)}${row.turned_profitable&&row.watch_line?' '+tr(row.watch_line):''}</p>
      <small>${checks.length?checks.join('<br>'):tr('还要结合市销率和经营现金流判断。|Check P/S and operating cash flow as well.')}</small></div>`:''}</article>
    <article class="own-history sweetness">
    ${metricHeader(w('read.relative'),date)}
    <div class="line"><h2>${tr('甜度|Sweetness')}</h2><button class="info" popovertarget="method" aria-label="${tr('怎么算的、数据来自哪里|Calculation and sources')}"></button></div>
    <div class="sugar-question"><small class="pe-subtitle">${w('read.question')}</small>${level==null?'':help}</div>
    <div popover id="method" aria-labelledby="method-title">
    <div id="method-title">${s.salesRef?tr('市销率怎么算？|How is P/S calculated?'):tr('如何理解估值|Understanding the valuation')}</div><div class="method-body">
    ${s.salesRef?`<strong>${tr('滚动市销率|Trailing P/S')} ≈ ${s.salesRef.multiple.toFixed(1)}×</strong>
    <p>${s.salesRef.basis}</p><p>${salesBasisLines(s.salesRef,tr)}</p>
    <p>${card.ps_reference.caveat}</p>`:`<strong>${sweetnessTitle(s,tr)}</strong><p>${metric==='PS'?anchorSummary(s,tr,row.past.length):s.reason}</p><p>${method}</p>
    <p>${date} · ${price?'USD '+value:metric[0]+'/'+metric[1]+' '+value+'×'}</p>`}
    ${!valid.length?'':'<p>'+tr('可比较的年份|Years we can compare')+' · '+s.points.join(' / ')+'</p>'}
    ${valid.length>=3?'<p>'+tr('中位数 |Median ')+historyMedian(valid).toFixed(2)+'×</p>':''}
    ${s.lossYears.length?'<p>'+tr('亏损年份 |Loss years ')+s.lossYears.map(y=>'FY'+y).join(', ')+'</p>':''}
    ${missing.length?'<p>'+tr('这些年份缺少可比数据 |No comparable figures for ')+missing.join(', ')+'</p>':''}
    ${benchmark?'<p>'+benchmark.title+' · '+benchmark.date+' · '+benchmark.value+'× '+(delta==null?proxy:(delta>0?'+':'')+delta.toFixed(1)+'%')+'</p>':''}
    ${s.marketPB?`<p>${s.marketPB.title} · ${s.marketPB.date} · ≈ ${s.marketPB.value.toFixed(2)}×</p>`:''}
    ${s.marketPS?`<p>${s.marketPS.title} · TTM · ${s.marketPS.date} · ${s.marketPS.value.toFixed(2)}×</p>`:''}
    ${pe?'<details class="rating-method"><summary>'+tr('计算方法与评级依据|How the rating works')+'</summary><p>'+tr('把现在的市盈率和往年比。如果比现在低的年份不超过四分之一，就算偏低。达到四分之三，就算偏高。再和市场比，不超过市场的 80% 算偏低，达到 125% 算偏高。其余情况算居中。两项一高一低时暂不定档。|Count how often the year-end P/E was below today’s. If it happened a quarter of the time or less, today’s P/E is low. If it happened at least three quarters of the time, it’s high. Compared with the market, 80% or less is low and 125% or more is high. Values in between are in the middle. If one comparison is high and the other low, we leave the company unrated.')+'</p></details>':''}
    <footer>${tr('来源|Sources')} · <a href="${row.filing}">${tr('公司披露|Filing')}</a> · <a href="${s.salesRef?.source??row.source}">Stock Analysis</a>
    ${benchmark?' · <a href="'+benchmark.source+'">'+benchmark.title+'</a>':''}${s.marketPS?` · <a href="${s.marketPS.source}">LENSE Analytics</a>`:''}${s.marketPB?` · <a href="${s.marketPB.source}">${s.marketPB.title}</a>`:''}</footer></div></div>
    <div class="receipt-badges sugar-levels">${labels}${level==null?help:''}</div>
    ${card?`<div class="sugar-summary">${card.sweetness.anchor_note}</div>`:''}
    ${card?salesDetails(s.salesRef,tr):price?'<p>'+s.reason+'</p>':sugarRulers(s,metric,tr,fmt,row.past.length)}
    ${secondary}
    <small class="sugar-disclaimer">${card?.sweetness.disclaimer??w('help.footer')}</small></article>`;
}

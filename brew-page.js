const query=new URLSearchParams(location.search);
const en=query.get('lang')==='en';
const id=Object.hasOwn(brews,query.get('id'))?query.get('id'):'aapl';
const card=brews[id];
const tr=text=>text.split('|')[Number(en)];
const homePath=en?'./en/index.html':'./index.html';
const name=tr(card.name);
document.documentElement.lang=en?'en':'zh-CN';
document.title=name+' · '+tr(card.title);
const tabs={taste:'识味|Recipe',check:'查账与避坑|Profit & risks',price:'甜度与复查|Valuation'};
const english=en;
const items=tr(card.recipe).split('、');
const ingredients=items.map((item,i)=>{
  const flavor=card.shares.length?tr(['主料|Base','经典|Classic','小料|Extras'][i]):tr('收入来源|Revenue source');
  const [label,detail]=id==='aapl'?[
    ['iPhone',tr('手机销售|Handset sales')],
    [item,'App Store & iCloud'],
    [tr('其他硬件|Other devices'),item]
  ][i]:[item,''];
  return [label,card.shares[i],'var(--c'+[5,2,4][i]+')',flavor+'。'+detail];
});
const profit=card.net??card.op;
const loss=profit<0;
const metric=loss?tr('净亏损|Net loss'):card.net?tr('净利润|Net profit'):tr('营业利润|Operating profit');
// Income statement amounts in millions, except Netflix (thousands).
// Allocate the remainder after rounding to the displayed $0.10 precision.
const [filing,sales,costItems,remainder]={
  aapl:['320193/000032019326000026/aapl-20260926.htm',478834,[['产品与服务|Cost of sales',245232],['研发|R&D',45765]],'其他净支出|Other net costs'],
  tsla:['1318605/000162828026003952/tsla-20251231.htm',94827,[['销售成本|Cost of sales',77733],['研发|R&D',6411]],'其他净支出|Other net costs'],
  sbux:['829224/000082922426000162/sbux-20260927.htm',37910.6,[['产品配送|Goods & delivery',12235.2],['门店运营|Store ops',17189.8]],'其他净支出|Other net costs'],
  cost:['909832/000090983226000093/cost-20260830.htm',303154,[['商品成本|Merchandise',264279]],'销售及管理|SG&A'],
  nflx:['1065280/000119312526159306/d69076dars.pdf#page=49',45183036,[['营收成本|Cost of sales',23275329],['销售营销|Marketing',3301306]],'技术及管理|Tech & admin'],
  visa:['1403161/000140316126000126/q42026earningsrelease.htm',12139,[['人事|Personnel',1871],['营销|Marketing',711]],'其他营业费用|Other ops'],
  cola:['21344/000162828026010047/ko-20251231.htm',47941,[['商品成本|Cost of goods',18397],['销售及管理|SG&A',14521]],'其他净支出|Other net costs']
}[id]??[null,100,[[card.labels[0],card.receipt[0]]],card.labels[1]];
const rows=costItems.map(([title,value],i)=>[tr(title),Math.round(value*1000/sales),i?'var(--c4)':'#e1ddd6']);
const kept=Math.round(profit*10);
rows.push([tr(remainder),1000-kept-rows.reduce((sum,row)=>sum+row[1],0),costItems.length===1?'var(--c4)':'var(--c3)'],[metric,kept,'var(--c2)']);
let spent=0;
const dotRows=loss?rows.slice(0,-1):rows;
const totalTenths=loss?1000-kept:1000;
const dots=dotRows.map(([,amount,color])=>{
  const before=Math.round(spent*100/totalTenths);
  spent+=amount;
  return `<i style="background:${color}"></i>`.repeat(Math.round(spent*100/totalTenths)-before);
}).join('');
const receiptLines=rows.map(([label,amount,color],i)=>
  `<div class="line"><b><i style="background:${color}"></i>${label}</b><strong>${i===rows.length-1&&!loss?'':'−'}$${(Math.abs(amount)/10).toFixed(1)}</strong></div>`
).join('');
const risks=tr(card.risks).split('/').map((risk,i)=>{
  const red=i<(card.red??1);
  return `<div class="risk${red?'':' amber'}"><b>${red?tr('重点风险|Key risk'):tr('留意|Watch')}</b><p>${risk}</p></div>`;
}).join('');
const watch=tr(card.watch).split('/').map(item=>`<h3>${item}</h3>`).join('');
const hasDetail=!['nflx','visa'].includes(id);
const forwardPE={aapl:37.3,cost:48,nflx:17}[id];
const basePE=forwardPE??20;
const [sweetness,headline]=tr(card.price).split(' · ');
function multipleRow(label,value,past=false){
  const count=Math.round(value);
  return `<div class="${past?'past':''}"><div class="line"><b>${label}</b><strong>${value.toFixed(1)}×</strong></div><div class="track" aria-hidden="true" style="--years:${count};width:${96*value/basePE}%">${'<i></i>'.repeat(count)}</div></div>`;
}
document.querySelector('main').innerHTML=`
<header><a id="home" href="${homePath}#learn">‹ ${tr('首页|Home')}</a><span>${card.ticker}</span></header>
<nav hidden>${Object.entries(tabs).map(([key,title])=>`<a href="#${key}">${tr(title)}</a>`).join('')}</nav>
<section id="taste">
  <article><h2>${name}</h2><p class="flavors">${(card.receipt?tr(card.title).split(' · '):companyTags[id]?.[Number(en)]?.split('|') ?? tr(card.title).split(' · ')).map(s=>`<span class="tag">${s}</span>`).join('')}</p>
  <div class="mix"></div>
  ${card.shares.length?'':'<p><small>'+tr('颜色仅区分业务，不代表占比。|Colors identify businesses, not revenue shares.')+'</small></p>'}
  <aside style="font-weight:400">${tr(card.intro)}</aside></article>
  <a class="next" href="#check">${tr('翻面看利润、风险和估值 ↻|Flip for profits, risks & valuation ↻')}</a>
</section>
<section id="check" hidden>
  <article style="border-style:dashed"><h1>${en?`$${Math.abs(profit).toFixed(1)} ${metric.toLowerCase()} on $100 in sales`:`卖 100 元，${metric} ${Math.abs(profit).toFixed(1)} 元`}</h1>
  <small>${card.period}${card.revenue?' · '+tr('营收约 |Revenue ≈ ')+'$'+card.revenue+'B':''}</small>
  ${loss?'<small>'+tr(' · 点阵按总净支出分配| · Dots show shares of total net costs')+'</small>':''}
  <div class="bill"><div class="dots" aria-hidden="true">${dots}</div><div class="key">
  <div class="line"><b>${tr('营收|Revenue')}</b><strong>$100</strong></div>
  ${receiptLines}</div></div>
  <details><summary>${tr('怎么看这张小票？|How to read the receipt')}</summary><p>${tr(card.note)}</p>
  <small>${card.net?tr('其他净支出含剩余费用、税和其他损益。|Other net costs include remaining expenses, taxes and other gains or losses.') :tr('小票算到营业利润，未扣利息和所得税。|Operating profit is before interest and income taxes.')} ${loss?'':tr('圆点按整元近似。|Dots are rounded to whole dollars.')} <a href="${card.source||'https://www.sec.gov/Archives/edgar/data/'+filing}">${tr('查看财报|View filing')}</a></small></details></article>
  <article><h2>${tr('体检红黄灯|Risk check')}</h2>${risks}</article>
  <a class="next" href="#price">${tr('看看价格甜度|Check the valuation')} →</a>
</section>
<section id="price" hidden>
  <article><div class="line"><h2>${tr('价格甜度|Valuation')}</h2><span class="tag">${sweetness}</span></div>
  <h1>${headline}</h1><p>${tr(card.view)}</p>
  ${loss?'<p>'+tr('仍处于亏损期，市盈率不适用。|Earnings are negative, so P/E is not meaningful.')+'</p>':`<figure class="timeline"><h3>${forwardPE?tr('远期市盈率示例|Forward P/E example'):tr('假设市盈率为 20 倍，非公司实际估值|Illustration only · assumed 20× P/E')}</h3>
  <div class="plot">${multipleRow(tr('起点|Starting P/E'),basePE)}<div id="scenario"></div></div>
  <figcaption>${tr('假设股价不变，每颗珍珠约为 1 倍市盈率。|Price held constant. Each pearl represents about 1× earnings.')}</figcaption></figure>
  <details><summary>${tr('每股收益增长，市盈率怎么变？|What if earnings per share grow?')}</summary>
  <div class="actions">${[5,10,20].map(rate=>`<button data-growth="${rate}" aria-pressed="${rate===10}">+${rate}%</button>`).join('')}</div><output></output></details>`}</article>
  <article><h2>${tr('下次财报，盯这两件事|Two checks for next quarter')}</h2>${watch}</article>
  ${hasDetail?`<a class="next" href="${homePath}#c-${id}">${tr('查看详细数据|Explore the full card')} →</a>`:''}
  <a href="${homePath}#learn">‹ ${tr('返回公司列表|Back to companies')}</a>
</section>
<footer>${card.period} · SugarShare · ${tr('教学示例，数据按所示期间列示，估值非实时。|Illustrative figures for the periods shown. Valuations are not live.')}</footer>`;

function updateScenario(rate){
  const pe=basePE/(1+rate/100);
  document.querySelector('#scenario').innerHTML=multipleRow(tr('每股收益|EPS')+' +'+rate+'%',pe,true);
  document.querySelector('#price output').textContent=basePE+' ÷ '+(1+rate/100).toFixed(2)+' ≈ '+pe.toFixed(1)+'×';
  document.querySelectorAll('[data-growth]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.growth)===rate));
}
document.querySelectorAll('[data-growth]').forEach(button=>button.onclick=()=>updateScenario(Number(button.dataset.growth)));
if(!loss)updateScenario(10);

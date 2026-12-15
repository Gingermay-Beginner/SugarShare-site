const query=new URLSearchParams(location.search);
const english=query.get('lang')==='en';
const en=english;
const local=pair=>pair[Number(en)];
const tr=text=>local(text.split('|'));
const requestedId=query.get('id');
const nvdaPage=!!document.querySelector('#nvdaMargins');
const id=nvdaPage?'nvda':Object.hasOwn(brews,requestedId)?requestedId:'aapl';
const card=brews[id];
const entry=menu28[id];
const name=tr(card.name);
const homePath=en?'./en/index.html':'./index.html';
document.documentElement.lang=en?'en':'zh-CN';
document.title=name+' · '+(entry?local(entry.nickname):tr(card.title));
function percent(i){
  if(!entry)return card.shares[i]+'%';
  const p=entry.parts[i].percent;
  if(p.startsWith('<'))return (en?'<':'低于 ')+p.slice(1);
  if(p.startsWith('≤'))return p;
  if(p.includes('–')||p.endsWith('+'))return p;
  return (en?'~':'约 ')+p;
}
const ingredients=card.shares.map((share,i)=>{
  const part=entry?.parts[i];
  const label=part?(en?part.short:part.label[0]):tr(card.recipe).split('、')[i];
  const flavor=share===Math.max(...card.shares)?tr('茶底|Base'):share>=15?tr('配料|Blend'):tr('小料|Extras');
  return [label,share,brewColors[i],flavor];
});
const profit=entry?entry.receipt[2]:card.net;
const loss=profit<0;
const metric=loss?tr('净亏损|Net loss'):tr('净赚|Net profit');
const rows=entry?entry.receipt:card.receipt;
const labels=entry?[tr('营业成本|Cost of sales'),tr('开支与税费|Ops & tax'),metric]:[...card.labels.map(tr),metric];
const colors=['#e1ddd6','var(--c4)',loss?'var(--up)':'var(--c2)'];
const money=x=>en?'$'+Math.abs(x):Math.abs(x)+' 元';
// Losses are shown separately. The two expense groups fill the grid in proportion to total spend.
let used=0;
const dots=rows.map((amount,i)=>{
  if(loss&&i===2)return '';
  const before=Math.round(used);
  used+=amount*100/(loss?100-profit:100);
  return `<i style="background:${colors[i]}"></i>`.repeat(Math.round(used)-before);
}).join('');
const receiptLines=rows.map((amount,i)=>
  `<div class="line"><b><i style="background:${colors[i]}"></i>${labels[i]}</b><strong>${i===2&&!loss?'':'−'}${money(amount)}</strong></div>`
).join('');
const risks=entry?entry.risks.map(({red,text})=>{
  const [title,copy]=local(text);
  return `<div class="risk${red?'':' amber'}"><b>${title}</b><p>${copy}</p></div>`;
}).join(''):tr(card.risks).split('/').map((risk,i)=>{
  const red=i<(card.red??1);
  return `<div class="risk${red?'':' amber'}"><b>${red?tr('重点风险|Key risk'):tr('留意|Watch')}</b><p>${risk}</p></div>`;
}).join('');
const watch=entry?entry.watch.map(pair=>{
  const [title,copy]=local(pair);
  return `<h3>${title}</h3><p>${copy}</p>`;
}).join(''):tr(card.watch).split('/').map(item=>`<h3>${item}</h3>`).join('');
const [valuationLabel,headline]=entry?[local(entry.valuationLabel),'']:tr(card.price).split(' · ');
const extra=key=>document.getElementById(key)?.innerHTML||'';
const [riskQuestion,riskFocus,riskNote,alertTitle,alertCase,alertNote]=local(brewPreviews[id]);
const riskPreview=extra('nvdaRivals') || `<details><summary>${riskQuestion}</summary>
  <h3>${riskFocus}</h3><p>${riskNote}</p></details>`;
const watchAlert=`<details><summary>${tr('异动提醒|Performance alerts')}</summary>
  <div class="risk alert-heading"><b>${alertTitle}</b><span>${tr('模拟消息|Simulated alert')}</span></div>
  <p>${alertCase}</p><h3>${tr('这意味着什么？|What does that mean?')}</h3><p>${alertNote}</p>
</details>`;
const forwardPE={aapl:37.3,cost:48,nflx:17}[id];
const basePE=forwardPE??20;
function multipleRow(label,value,past=false){
  const count=Math.round(value);
  return `<div class="${past?'past':''}"><div class="line"><b>${label}</b><strong>${value.toFixed(1)}×</strong></div><div class="track" aria-hidden="true" style="--years:${count};width:${96*value/basePE}%">${'<i></i>'.repeat(count)}</div></div>`;
}
document.querySelector('main').innerHTML=`
<header><a id="home" href="${homePath}#learn">‹ ${tr('首页|Home')}</a><span>${card.ticker}</span><a id="flipBack" hidden href="#taste" aria-label="${tr('翻回正面|Flip back')}" title="${tr('翻回正面|Flip back')}">
<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
  <path d="M4 4h20M6 4l2 19q.1 1 1.5 1h9q1.4 0 1.5-1l2-19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <g fill="currentColor"><circle cx="11" cy="18" r="1.45"/><circle cx="14" cy="20.5" r="1.45"/><circle cx="17" cy="17" r="1.45"/></g>
</svg></a></header>
<section id="taste">
  <article><h2>${name}</h2>${entry?`<p class="drink-name">${local(entry.nickname)}</p>`:''}<p class="flavors">${detailTags(id)}</p>
  <div class="mix"></div>
  <aside style="font-weight:400">${entry?local(entry.pitch):tr(card.intro)}</aside></article>
  <a class="next" href="#check">${tr('翻面看风险、利润和估值 ↻|Flip for risks, profit & valuation ↻')}</a>
</section>
<section id="check" hidden>
  <article><h2>${tr('饮用须知|Before You Sip')}</h2>${risks}
    ${riskPreview}
  </article>
  <div id="price">
  <article><h1>${en?`${money(profit)} ${metric.toLowerCase()} on $100 in sales`:profit===0?'每卖 100 元，刚好保本':`每卖 100 元，${loss?'净亏':'净赚'} ${money(profit)}`}</h1>
  ${!entry||loss?`<small>${[!entry&&card.period,loss&&tr('点阵按总支出分配|Dots show shares of total spending')].filter(Boolean).join(' · ')}</small>`:''}
  <div class="bill"><div class="dots" aria-hidden="true">${dots}</div><div class="key">
  <div class="line"><b>${tr('营收|Revenue')}</b><strong>${money(100)}</strong></div>
  ${receiptLines}</div></div>
  <p>${entry?local(entry.note):tr(card.note)}</p>
  ${!entry?`<a href="${card.source}">${tr('查看财报|View filing')}</a>`:''}
  ${extra('nvdaMargins')}
  </article>
  <article><div class="line"><h2>${tr('这杯贵不贵？|Is It Pricey?')}</h2><span class="tag">${valuationLabel}</span></div>
  ${headline?`<h1>${headline}</h1>`:''}${nvdaPage?'':`<p>${entry?local(entry.view):tr(card.view)}</p>`}
  ${nvdaPage?extra('nvdaTimeline'):loss?'<p>'+tr('仍处于亏损期，市盈率不适用。|Earnings are negative, so P/E is not meaningful.')+'</p>':`<figure class="timeline"><h3>${forwardPE?tr('远期市盈率示例|Forward P/E example'):tr('假设市盈率为 20 倍，非公司实际估值|Illustration only · assumed 20× P/E')}</h3>
  <div class="plot">${multipleRow(tr('起点|Starting P/E'),basePE)}<div id="scenario"></div></div>
  <figcaption>${tr('假设股价不变，每颗珍珠约为 1 倍市盈率。|Price held constant. Each pearl represents about 1× earnings.')}</figcaption></figure>
  <details><summary>${tr('每股收益增长，市盈率怎么变？|What if earnings per share grow?')}</summary>
  <p>${tr('假设股价不变，每股收益增长 10%，同样的钱就能买到更多利润。如果增速只有 5%，市盈率会差多少？|If the share price stays flat and earnings per share grow by 10%, each dollar buys more profit. What happens if earnings grow by only 5%?')}</p>
  <div hidden><div class="actions">${[5,10,20].map(rate=>`<button data-growth="${rate}" aria-pressed="${rate===10}">+${rate}%</button>`).join('')}</div><output></output></div></details>`}
  ${extra('nvdaHistory')}
  </article>
  <article><h2>${tr('下次财报，盯这两件事|Two checks for next quarter')}</h2>${watch}${watchAlert}</article>
  <a class="next" href="#taste">${tr('翻回正面 ↻|Flip back ↻')}</a>
  </div>
</section>
<footer>SugarShare · ${tr('教学示例 · 配方比例为约数，估值非实时。|For learning only · Approximate mix, not live valuations.')}</footer>`;

function updateScenario(rate){
  const pe=basePE/(1+rate/100);
  document.querySelector('#scenario').innerHTML=multipleRow(tr('每股收益|EPS')+' +'+rate+'%',pe,true);
  document.querySelector('#price output').textContent=basePE+' ÷ '+(1+rate/100).toFixed(2)+' ≈ '+pe.toFixed(1)+'×';
  document.querySelectorAll('[data-growth]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.growth)===rate));
}
document.querySelectorAll('[data-growth]').forEach(button=>button.onclick=()=>updateScenario(Number(button.dataset.growth)));
if(document.querySelector('#scenario'))updateScenario(10);

document.querySelectorAll('#check article > details').forEach(preview=>{
  const tail=preview.querySelector(':scope > p:last-of-type');
  if(tail && !tail.querySelector('a,button')) tail.classList.add('preview-fade');
  preview.insertAdjacentHTML('beforeend',`<button type="button" class="topping-toggle">
<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg><span>${tr('未加料 · 解锁后查看|No topping yet · Unlock to view')}</span></button>
<small class="topping-status" role="status" hidden></small>`);
  const status=preview.querySelector('.topping-status');
  preview.querySelector('.topping-toggle').onclick=()=>{
    status.hidden=false;
    status.textContent=tr('加料支付暂未开放，未产生扣费。|Payments are not available yet. You haven’t been charged.');
  };
  preview.addEventListener('toggle',()=>{if(!preview.open)status.hidden=true});
});

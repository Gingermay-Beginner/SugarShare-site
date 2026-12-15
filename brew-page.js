const query=new URLSearchParams(location.search);
const english=query.get('lang')==='en';
const en=english;
const local=pair=>pair[Number(en)];
const tr=text=>local(text.split('|'));
const requestedId=query.get('id');
const nvdaPage=!!document.querySelector('#nvdaMargins');
const id=nvdaPage?'nvda':Object.hasOwn(brews,requestedId)?requestedId:'aapl';
document.documentElement.dataset.brew=id;
const card=brews[id];
const entry=menu28[id];
const name=tr(card.name);
const homePath=en?'./en/index.html':'./index.html';
document.documentElement.lang=en?'en':'zh-CN';
document.title=name+' · '+(entry?local(entry.nickname):tr(card.title));
const financials=brewFinancials(id,en);
function percent(i){
  const value=financials.pie[i][2];
  return entry && /^[\d.]+%$/.test(value)?(en?'~':'约 ')+value:value;
}
const ingredients=financials.pie.map(([label,share],i)=>{
  const flavor=share===Math.max(...financials.pie.map(p=>p[1]))?tr('茶底|Base'):share>=15?tr('配料|Blend'):tr('小料|Extras');
  return [en&&entry?entry.parts[i].short:label,share,recipeColors[i],flavor];
});
const rows=financials.per100;
const profit=rows[2];
const loss=profit<0;
const metric=loss?tr('净亏损|Net loss'):tr('净赚|Net profit');
const labels=[...financials.per100Labels,metric];
const colors=['#e1ddd6','var(--c4)',loss?'var(--receipt-loss)':'var(--c2)'];
const money=x=>en?'$'+Math.abs(x):Math.abs(x)+' 元';
const dots=receiptCounts(rows).map((count,i)=>
  `<i style="background:${colors[i]}"></i>`.repeat(count)
).join('');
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
const valuationLabel=nvdaPage?local(entry.valuationLabel):'';
const extra=key=>document.getElementById(key)?.innerHTML||'';
const [riskQuestion,riskFocus,riskNote,alertTitle,alertCase,alertNote]=local(brewPreviews[id]);
const riskPreview=extra('nvdaRivals') || `<details><summary>${riskQuestion}</summary>
  <h3>${riskFocus}</h3><p>${riskNote}</p></details>`;
const watchAlert=`<details><summary>${tr('异动提醒|Performance alerts')}</summary>
  <div class="risk alert-heading"><b>${alertTitle}</b><span>${tr('模拟消息|Simulated alert')}</span></div>
  <p>${alertCase}</p><h3>${tr('这意味着什么？|What does that mean?')}</h3><p>${alertNote}</p>
</details>`;
// Lucide refresh-cw · LICENSE-lucide.txt
const flipIcon=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-inline-start:5px" aria-hidden="true">
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>`;
document.querySelector('main').innerHTML=`
<header><a id="home" href="${homePath}#learn" aria-label="${tr('返回首页|Back to home')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a><span>${card.ticker}</span><a id="flipBack" hidden href="#taste" aria-label="${tr('翻回正面|Flip back')}" title="${tr('翻回正面|Flip back')}">
<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
  <path d="M4 4h20M6 4l2 19q.1 1 1.5 1h9q1.4 0 1.5-1l2-19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <g fill="currentColor"><circle cx="11" cy="18" r="1.45"/><circle cx="14" cy="20.5" r="1.45"/><circle cx="17" cy="17" r="1.45"/></g>
</svg></a></header>
<section id="taste">
  <article><h2>${name}</h2>${entry?`<p class="drink-name">${local(entry.nickname)}</p>`:''}<p class="flavors">${detailTags(id)}</p>
  <div class="mix"></div>
  <aside style="font-weight:400">${entry?local(entry.pitch):tr(card.intro)}</aside></article>
  <a class="next" href="#check">${tr('翻面看风险、利润和估值|Flip for risks, profit & valuation')}${flipIcon}</a>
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
  <p>${financials.per100Note}</p>
  ${!entry?`<a href="${card.source}">${tr('查看财报|View filing')}</a>`:''}
  ${extra('nvdaMargins')}
  </article>
  ${nvdaPage?`<article><div class="line"><h2>${tr('这杯贵不贵？|Is It Pricey?')}</h2><span class="tag">${valuationLabel}</span></div>
  ${extra('nvdaTimeline')}${extra('nvdaHistory')}</article>`:historicalValuation(id,card.ticker,tr)}
  <article><h2>${tr('下次财报，盯这两件事|Two checks for next quarter')}</h2>${watch}${watchAlert}</article>
  <a class="next" href="#taste">${tr('翻回正面|Flip back')}${flipIcon}</a>
  </div>
</section>
<footer>SugarShare · ${tr('教学示例 · 配方比例为约数，估值非实时。|For learning only · Approximate mix, not live valuations.')}</footer>`;

document.querySelectorAll('#check article > details').forEach(preview=>{
  const tail=preview.querySelector(':scope > p:last-of-type');
  if(tail && !tail.querySelector('a,button')) tail.classList.add('preview-fade');
  addToppingPrompt(preview);
});

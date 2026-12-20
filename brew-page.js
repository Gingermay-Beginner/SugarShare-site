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
const entry=menu29[id]?.legacy ? null : menu29[id];
const frontCopy=menu29[id] ?? card;
const drinkName=frontCopy.nickname ? local(frontCopy.nickname) : tr(card.title);
const takeaway=frontCopy.takeaway ? local(frontCopy.takeaway) : '';
const name=tr(card.name);
const homePath=en?'./en/index.html':'./index.html';
document.documentElement.lang=en?'en':'zh-CN';
document.title=name+' · '+drinkName;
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
const metric=id==='tencent'?tr('经调整净赚|Adjusted profit'):loss?tr('净亏损|Net loss'):tr('净赚|Net profit');
const labels=[...financials.per100Labels,metric];
const colors=['#e1ddd6','var(--c4)',loss?'var(--receipt-loss)':'var(--c2)'];
const money=x=>en?(id==='tencent'?'¥':'$')+Math.abs(x):Math.abs(x)+' 元';
const dots=receiptCounts(rows).map((count,i)=>
  `<i style="background:${colors[i]}"></i>`.repeat(count)
).join('');
const receiptLines=rows.map((amount,i)=>
  `<div class="line"><b><i style="background:${colors[i]}"></i>${labels[i]}</b><strong>${i===2&&!loss?'':'−'}${money(amount)}</strong></div>`
).join('');
const notes=frontCopy.readingNotes?.[en?'en':'zh'];
const readingRow=(key,label,style='')=>{
  const text=notes[key].replaceAll('&','&amp;').replaceAll('<','&lt;');
  return `<div class="reading-row ${style}"><b>${label}</b><p>${text}</p></div>`;
};
const risks=notes?.risk&&notes.distortion?
  readingRow('risk',tr('最怕哪件事翻车|What could go wrong?'),'risk')+
  readingRow('distortion',tr('账面容易出现什么假象|What could skew the numbers?'),'risk amber'):
  entry?entry.risks.map(({red,text})=>{
  const [title,copy]=local(text);
  return `<div class="risk${red?'':' amber'}"><b>${title}</b><p>${copy}</p></div>`;
}).join(''):tr(card.risks).split('/').map((risk,i)=>{
  const red=i<(card.red??1);
  return `<div class="risk${red?'':' amber'}"><b>${red?tr('重点风险|Key risk'):tr('留意|Watch')}</b><p>${risk}</p></div>`;
}).join('');
const watch=flavorFactors(id,en).map(([label,,key])=>readingRow(key,label,key)).join('');
const earningsPrep=window.SugarEarningsPrep?.get(id,en);
const rehearsalUrl=new URL('./apple-earnings-rehearsal.html',location.href);
if(en)rehearsalUrl.searchParams.set('lang','en');
if(query.get('from')==='following')rehearsalUrl.searchParams.set('from','following');
if(/^[0-5]$/.test(query.get('pearls')||''))rehearsalUrl.searchParams.set('pearls',query.get('pearls'));
const rehearsalHref=rehearsalUrl.pathname+rehearsalUrl.search;
if(id==='aapl' && location.hash==='#earnings-review')location.replace(rehearsalHref);
const extra=key=>document.getElementById(key)?.innerHTML||'';
const [riskQuestion,riskFocus,riskNote,alertTitle,alertCase,alertNote]=local(brewPreviews[id]??[])??[];
const riskPreview=!riskQuestion?'':extra('nvdaRivals') || `<details><summary>${riskQuestion}</summary>
  <h3>${riskFocus}</h3><p>${riskNote}</p></details>`;
const watchAlert=!alertTitle?'':`<details><summary>${tr('异动提醒|Performance alerts')}</summary>
  <div class="risk alert-heading"><b>${alertTitle}</b><span>${tr('模拟消息|Simulated alert')}</span></div>
  <p>${alertCase}</p><h3>${tr('这意味着什么？|What does that mean?')}</h3><p>${alertNote}</p>
</details>`;
// Lucide refresh-cw · LICENSE-lucide.txt
const flipIcon=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>`;
document.querySelector('main').innerHTML=`
<header><a id="home" href="${homePath}#learn" aria-label="${tr('返回首页|Back to home')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a><h1 class="company-title${name.length>14?' long-name':''}"><span>${name}</span><small>${card.ticker}</small></h1></header>
<section id="taste">
  <article><div class="detail-card-title"><h2 class="drink-name">${drinkName}</h2><div class="card-corner-actions"><a id="flipFront" class="card-flip" href="#check" aria-label="${tr('翻到背面|Flip to back')}" title="${tr('翻到背面|Flip to back')}">${flipIcon}</a></div></div><p class="flavors">${detailTags(id)}</p>
  ${takeaway?`<p class="front-takeaway">${takeaway}</p>`:''}
  <div class="mix"></div>
  <aside style="font-weight:400">${frontCopy.pitch?local(frontCopy.pitch):tr(card.intro)}</aside></article>
  ${earningsPrep?`<div class="card-primary-actions"><a class="next earnings-preview-action" data-earnings-link href="#earnings-watch"><img class="seasonal-fruit" src="./icons/seasonal-strawberry.svg?v=original163" alt="" aria-hidden="true"><span class="primary-action-copy"><strong>${tr('财报看点|Earnings preview')}</strong><small>${tr('应季上新|Seasonal special')}</small></span></a><a class="next" href="#check"><span class="primary-action-copy"><strong>${tr('公司详情|Company details')}</strong><small>${tr('利润 · 估值 · 风险|Profit · value · risks')}</small></span></a></div>`:`<a class="next" href="#check">${tr('利润 · 估值 · 风险|Profit · value · risks')}</a>`}
</section>
<section id="check" hidden>
  <div id="price">
  <article class="profit-receipt"><div class="detail-card-title"><h2>${en?`${money(profit)} ${metric.toLowerCase()} on ${money(100)} in sales`:profit===0?'每卖 100 元，刚好保本':`每卖 100 元，${loss?'净亏':metric} ${money(profit)}`}</h2><a id="flipBack" class="card-flip" href="#taste" aria-label="${tr('翻回正面|Flip back')}" title="${tr('翻回正面|Flip back')}">${flipIcon}</a></div>
  ${!entry||loss?`<small>${[!entry&&card.period,loss&&tr('点阵按总支出分配|Dots show shares of total spending')].filter(Boolean).join(' · ')}</small>`:''}
  <div class="bill ss-receipt"><div class="dots" aria-hidden="true">${dots}</div><div class="key">
  <div class="line"><b>${tr('营收|Revenue')}</b><strong>${money(100)}</strong></div>
  ${receiptLines}</div></div>
  <p class="receipt-note"></p>
  ${!entry&&card.source?`<a href="${card.source}">${tr('查看财报|View filing')}</a>`:''}
  ${extra('nvdaMargins') || `<details><summary>${tr('小票里的利润怎么变？|What moves profit?')}</summary>
    <h3>${tr('如果每卖 100 元，成本多 1 元呢？|What if costs rise by $1 per $100 in sales?')}</h3>
    <p>${en?`Suppose sales, taxes and other expenses stay the same. For ${name}, a $1 increase in costs would bring the result to ${profit<1?'a net loss of':'net earnings of'} ${money(Number((profit-1).toFixed(2)))} per $100 in sales.`:`假设营收、税费和其他开支不变，${name}每卖 100 元，成本多出 1 元，最后就会${profit<1?'净亏':'净赚'} ${money(Number((profit-1).toFixed(2)))}。对照下季小票，看看是哪笔支出变了。`}</p></details>`}
  </article>
  ${valuations[id]?historicalValuation(id,card.ticker,tr,extra('nvdaHistory')):`<article><h2>${tr('甜度|Sweetness')}</h2><p>${tr('缺少可比的历史估值，暂不定档。|Comparable valuation history is unavailable.')}</p></article>`}
  <article class="sip-notes"><h2>${tr('饮用须知|Before You Sip')}</h2>${risks}${riskPreview}</article>
  <article class="flavor-changes" ${earningsPrep?'':'id="earnings-watch" tabindex="-1"'}><h2>${tr('风味因子|Flavor Factor')}</h2>${watch}${earningsPrep?'':watchAlert}</article>
  ${earningsPrep?`<article id="earnings-watch" tabindex="-1"><h2>${tr('财报看点|Earnings preview')}</h2>${SugarEarningsPrep.render(id,en)}${watchAlert}</article>`:''}
  <a class="next" href="#taste">${tr('翻回正面|Flip back')}${flipIcon}</a>
  </div>
</section>
<footer>${tr('奶茶看公司|Boba Shares')} · ${tr('教学示例 · 配方比例为约数，估值非实时。|For learning only · Approximate mix, not live valuations.')}</footer>`;

const receiptArticle=document.querySelector('#price .profit-receipt');
receiptArticle.querySelector('.receipt-note').textContent=financials.per100Note;
const receiptBadges=(menu29[id]?.receiptBackdrop??card.receiptBackdrop)?.badges?.[en?'en':'zh'] ?? [];
if(receiptBadges.length){
  const row=document.createElement('div');
  row.className='receipt-badges';
  for(const badge of receiptBadges){
    const label=document.createElement('span');
    label.className='tag receipt-tag';
    label.textContent=badge;
    row.append(label);
  }
  receiptArticle.querySelector('.detail-card-title').after(row);
}

document.querySelector('#method')?.insertAdjacentHTML('afterbegin',
  `<button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="method" popovertargetaction="hide"></button>`);

document.querySelectorAll('#check article > details').forEach(preview=>{
  if(!toppingPreviewsEnabled){
    // NVIDIA's chart setup still needs the nodes, even while the section is hidden.
    preview.hidden=true;
    return;
  }
  const tail=preview.querySelector(':scope > p:last-of-type');
  if(tail && !tail.querySelector('a,button')) tail.classList.add('preview-fade');
  addToppingPrompt(preview);
});

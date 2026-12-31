const query=new URLSearchParams(location.search);
const english=query.get('lang')==='en';
const en=english;
const local=pair=>pair[Number(en)];
const tr=text=>local(text.split('|'));
const requestedId=query.get('id');
const nvdaPage=document.documentElement.hasAttribute('data-nvda');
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
  const role=entry?.parts[i].role ?? card.roles?.[i];
  const flavor=role?local(role):share===Math.max(...financials.pie.map(p=>p[1]))?tr('茶底|Base'):share>=15?tr('配料|Blend'):tr('小料|Extras');
  return [en&&entry?entry.parts[i].short:label,share,recipeColors[i],flavor];
});
const rows=financials.per100;
const receiptBasis=financials.receiptBasis;
const basisInfo=receiptBasis==='US GAAP'?tr('这张小票按美国公认会计准则（US GAAP）编制的财报计算。|This receipt uses figures reported under U.S. generally accepted accounting principles (US GAAP).'):'';
const receiptDate=en?financials.receiptPeriod:financials.receiptPeriod.replace(/^FY(\d{4})$/, '$1 财年');
const filingLabel=tr('查看财报|View filing');
const filingLink=financials.receiptFiling?`<a href="${financials.receiptFiling}">${filingLabel}</a>`:'';
const receiptStamp=receiptDate+(basisInfo||filingLink
  ? ` <button type="button" class="info" popovertarget="receipt-basis" aria-label="${filingLink?filingLabel:tr('查看会计准则|Accounting standard')}"></button>`:'');
const profit=rows[2];
const historyMarkup=annualHistory(financials,en);
const historyPeriod=historyMarkup?tr(`${financials.years[0]}–${financials.years.at(-1)} 财年|FY${financials.years[0]}–${financials.years.at(-1)}`):'';
const loss=profit<0;
const metric=loss?tr('净亏损|Net loss'):tr('净赚|Net profit');
const labels=[...financials.per100Labels,metric];
const colors=['var(--receipt-gray,#e1ddd6)','var(--c4)',loss?'var(--receipt-loss)':'var(--c2)'];
const money=x=>en?(id==='tencent'?'¥':'$')+Math.abs(x):Math.abs(x)+' 元';
const dots=receiptCounts(rows).map((count,i)=>
  `<i style="background:${colors[i]}"></i>`.repeat(count)
).join('');
const receiptLines=rows.map((amount,i)=>
  `<div class="line"><b><i style="background:${colors[i]}"></i>${labels[i]}</b><strong>${i===2&&!loss?'':'−'}${money(amount)}</strong></div>`
).join('');
const notes=frontCopy.readingNotes?.[en?'en':'zh'];
function channelExposure(){
  const data=valuations[id]?.operating_signals;
  const share=data?.channel?.ytd_marketplace_revenue_pct;
  const period=data?.period_end;
  const month=Number(period?.slice(5,7));
  return Number.isFinite(share)&&share>=0&&share<=100&&data.source===valuations[id].filing&&/^\d{4}-\d{2}-\d{2}$/.test(period)&&month>=1&&month<=12?
    tr(`${period.slice(0,4)} 年前 ${month} 个月，约 ${share}% 的营收来自云平台。|Cloud marketplaces accounted for about ${share}% of revenue in the first ${month} months of ${period.slice(0,4)}. `):'';
}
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
function cardLesson(path,label){
  const href=path+'&company='+encodeURIComponent(id)+(query.get('from')==='following'?'&via=following':'');
  return `
  <!-- Lucide Lightbulb (filled) and ChevronRight, see icons/lucide/LICENSE. -->
  <a class="card-lesson" href="${href}">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path fill="var(--boba-color-cream,#ffe39a)" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
      <path d="M9 18h6"/>
      <path d="M10 22h4"/>
    </svg>
    <span>${label}</span>
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  </a>`;
}
document.querySelector('main').innerHTML=`
<header><a id="home" href="${homePath}#learn" aria-label="${tr('返回首页|Back to home')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a><h1 class="company-title${name.length>14?' long-name':''}"><span>${name}</span><small>${card.ticker}</small></h1></header>
<section id="taste">
  <article><div class="detail-card-title"><h2 class="drink-name">${drinkName}</h2></div><p class="flavors">${detailTags(id)}</p>
  ${takeaway?`<p class="front-takeaway">${takeaway}</p>`:''}
  ${id==='tencent'?'<small>'+financials.pieTitle+'</small>':''}
  <div class="mix"></div>
  <aside style="font-weight:400">${frontCopy.pitch?local(frontCopy.pitch):tr(card.intro)}</aside></article>
  ${earningsPrep?`<a class="earnings-jump" data-earnings-link href="#earnings-watch"><img src="./icons/seasonal-strawberry.svg" width="19" height="21" alt="">${tr('财报看点|Earnings preview')} ↓</a>`:''}
</section>
<section id="check">
  <div id="price">
  <article class="profit-receipt">${metricHeader(tr('净利率|Net margin'),receiptStamp)}
  ${basisInfo||filingLink?`<div popover id="receipt-basis" aria-label="${receiptDate}"><button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="receipt-basis" popovertargetaction="hide"></button><strong>${[receiptDate,basisInfo?'':receiptBasis].filter(Boolean).join(' · ')}</strong>${basisInfo?`<p>${basisInfo}</p>`:''}${filingLink}</div>`:''}
  <div class="detail-card-title"><h2>${en?`${money(profit)} ${metric.toLowerCase()} on ${money(100)} in sales`:profit===0?'每卖 100 元，刚好保本':`每卖 100 元，${loss?'净亏':metric} ${money(profit)}`}</h2></div>
  <template id="loss-note"></template>
  ${id==='mo'?'<small>'+tr('营收含消费税，净利润为集团合计数。|Sales include excise taxes. Net profit covers the whole group.')+'</small>':''}
  <div class="bill ss-receipt">${receiptMatrix(rows,`<div class="dots" aria-hidden="true">${dots}</div>`,en)}<div class="key">
  <div class="line"><b>${tr('营收|Revenue')}</b><strong>${money(100)}</strong></div>
  ${receiptLines}</div></div>
  <p class="receipt-note"></p>
  ${cardLesson('earnings-knowledge.html?topic=profit&from=receipt'+(en?'&lang=en':''),tr('毛利和净利润有什么区别？|What’s the difference between gross and net profit?'))}
  </article>
  ${historyMarkup?`<article class="annual-history">${metricHeader(tr('营收与净利润|Revenue & Net Profit'),historyPeriod+` <button type="button" class="info" popovertarget="years-basis" aria-label="${tr('查看数据说明|How these figures are calculated')}"></button>`)}
  <div popover id="years-basis" aria-labelledby="years-basis-title"><button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="years-basis" popovertargetaction="hide"></button><strong id="years-basis-title">${tr('数字从哪来|Where these numbers come from')}</strong>
  <p>${tr('折线表示各财年的净利率，柱高表示金额。|The line shows each year’s net margin. Bar heights show amounts.')}</p>
  ${id==='ant'?`<p>${tr('数据来自招股书的合并利润表，按截至 12 月 31 日的完整财年统计。|Figures come from the consolidated statements of operations in the IPO prospectus. Each fiscal year ends December 31.')}</p>
  <p>${tr('净亏损包含部分融资协议重新估值产生的非现金损失，不能直接当作当年花掉的现金。|Net losses include noncash losses from revaluing financing agreements. Cash used during the year can differ substantially.')}</p>
  <a href="${financials.receiptFiling}" target="_blank" rel="noopener noreferrer">${tr('查看招股书|View prospectus')}</a>`:`<p>${tr('每年的数字取自最先披露该年业绩的年报，后来重列的不回改。|Each year uses the first annual report that covered it. Later restatements aren’t applied.')}</p>
  <p>${tr('减值、投资重估、税改等一次性项目，可能让某一年的利润偏离平常。|One-off items such as write-downs, investment revaluations or tax changes can distort a single year.')}</p>`}
  ${id==='byddy'?`<p>${tr('2020 年及以前的数据来自香港财报，2021 年起按内地会计准则计算，营收的算法略有变化。|Figures through 2020 come from Hong Kong reports. The switch to mainland Chinese accounting rules in 2021 slightly changed how revenue was calculated.')}</p>`:''}</div>
  <h2><button type="button" class="history-toggle" aria-expanded="false" aria-controls="history-body">${tr('这些年赚了多少|Over the Years')}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2>
  <div id="history-body" hidden>${historyMarkup}</div></article>`:''}
  <template id="valuation-slot"></template>
  <article class="sip-notes"><h2>${tr('饮用须知|Before You Sip')}</h2>${risks}</article>
  <article class="flavor-changes" ${earningsPrep?'':'id="earnings-watch" tabindex="-1"'}><h2>${tr('风味因子|Flavor Factor')}</h2>${watch}</article>
  ${earningsPrep?`<article id="earnings-watch" tabindex="-1"><h2>${tr('财报看点|Earnings preview')}</h2>${SugarEarningsPrep.render(id,en)}</article>`:''}
  </div>
</section>
<footer>${tr('奶茶看公司|Boba Shares')} · ${tr('教学示例 · 配方比例为约数，估值非实时。|For learning only · Approximate mix, not live valuations.')}</footer>`;

const historyRoot=document.querySelector('.annual-history');
bindAnnualHistory(historyRoot,financials,en);
const historyToggle=historyRoot?.querySelector('.history-toggle');
const historyBody=historyRoot?.querySelector('#history-body');
function setHistoryOpen(open){
  historyBody.hidden=!open;
  historyToggle.setAttribute('aria-expanded',String(open));
}
historyToggle?.addEventListener('click',()=>{
  historyToggle.dataset.manual='true';
  setHistoryOpen(historyBody.hidden);
});
const receiptArticle=document.querySelector('#price .profit-receipt');
const receiptNote=receiptArticle.querySelector('.receipt-note');
receiptNote.textContent=financials.per100Note;
const scrollingDots=receiptArticle.querySelector('.receipt-stack.scrollable');
if(scrollingDots){
  const summary=document.createElement('div');
  summary.className='receipt-summary';
  const key=receiptArticle.querySelector('.key');
  key.before(summary);
  summary.append(key,receiptNote);
}
const receiptBadges=financials.receiptBadges;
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

// Only these parts depend on the dated valuation feed. Never rebuild the front.
function renderDetailValuation(){
  // A slow quote response must not undo a reader's choice.
  const row=valuations[id];
  if(historyToggle&&!historyToggle.dataset.manual){
    setHistoryOpen(row?.ticker!==card.ticker||screenSugar(id,card.ticker,tr).mode!=='M1');
  }
  const risk=document.querySelector('.sip-notes .reading-row.risk p');
  const exposure=channelExposure();
  if(risk && exposure)risk.prepend(exposure);
  const note=document.getElementById('loss-note');
  const lossText=profit>0&&(valuations[id]?valuations[id].net_millions<0:financials.ttmLoss)?'<small>'+tr('上个财年盈利，近 12 个月亏损。|Profitable last fiscal year, loss over the latest 12 months.')+'</small>':'';
  if(lossText)note.insertAdjacentHTML('beforebegin',lossText);
  note.remove();
  const slot=document.getElementById('valuation-slot');
  const markup=valuations[id]?.ticker===card.ticker?historicalValuation(id,card.ticker,tr):`<article><small class="metric-term">${tr('相对估值|Relative valuation')}</small><h2>${tr('甜度|Sweetness')}</h2><p>${tr('缺少可比的历史估值，暂不定档。|Comparable valuation history is unavailable.')}</p></article>`;
  slot.insertAdjacentHTML('beforebegin',markup);
  slot.remove();
  const paybackArticle=document.querySelector('#price .valuation-summary');
  if(paybackArticle){
    paybackArticle.id='payback';
    if(row?.metric==='PB')paybackArticle.insertAdjacentHTML('beforeend',cardLesson(en?'en/pb.html?from=book':'pb.html?from=book',
      tr('市净率是怎么算的？|How is P/B calculated?')));
    if(valuations[id]?.metric==='PE')paybackArticle.insertAdjacentHTML('beforeend',cardLesson(en?'en/pe.html?from=payback':'pe.html?from=payback',
      tr('市盈率和回本年数有什么关系？|How does P/E relate to payback?')));
  }
  const salesPanel=document.querySelector('.sales-detail');
  const salesTarget=salesPanel||(valuations[id]?.metric==='PS'?paybackArticle:null);
  if(salesTarget){
    const lesson=(en?'en/ps.html':'ps.html')+'?from=sales'+(salesPanel?'&section=taste':'');
    const salesLesson=cardLesson(lesson,tr('市销率是怎么算的？|How does price-to-sales work?'));
    function setupSales(target,open=false){
      const details=target.querySelector('.sales-method');
      if(!details){
        target.insertAdjacentHTML('beforeend',salesLesson);
        return;
      }
      details.insertAdjacentHTML('beforebegin',salesLesson);
      details.open=open;
      details.querySelector('.sales-pass')?.addEventListener('click',showToppingRequired);
      const scenario=details.querySelector('.sales-scenario');
      if(scenario)bindSalesScenario(scenario);
    }
    setupSales(salesTarget);
    if(salesPanel)document.addEventListener('pass-preview-change',()=>{
      const current=document.querySelector('.sales-detail');
      if(!current||!!current.querySelector('.sales-graphics')===previewingPass())return;
      const s=screenSugar(id,card.ticker,tr);
      if(!s.proxyCard)return;
      const open=current.querySelector('.sales-method').open;
      current.outerHTML=salesDetails(s.salesRef,tr);
      setupSales(document.querySelector('.sales-detail'),open);
    });
  }
  bindPeTabs(id,card.ticker,tr);
  document.querySelector('#method')?.insertAdjacentHTML('afterbegin',
    `<button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="method" popovertargetaction="hide"></button>`);
}

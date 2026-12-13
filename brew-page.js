const query=new URLSearchParams(location.search);
const en=query.get('lang')==='en';
const id=Object.hasOwn(brews,query.get('id'))?query.get('id'):'aapl';
const card=brews[id];
const tr=text=>text.split('|')[Number(en)];
const home=en?'./en/index.html':'./index.html';
const name=tr(card.name);
document.documentElement.lang=en?'en':'zh-CN';
document.title=name+' · '+tr(card.title);
const tabs={taste:'识味|Recipe',check:'查账与避坑|Profit & risks',price:'甜度与复查|Valuation'};
const ingredients=tr(card.recipe).split('、').map((item,i)=>
  `<li style="--stripe:var(--c${card.shares.length?[5,2,4][i]:5})">${item}${card.shares.length?`<b>≈ ${card.shares[i]}%</b>`:''}</li>`).join('');
const profit=card.net??card.op;
const metric=card.net?tr('净利润|Net profit'):tr('营业利润|Operating profit');
const dots=Array.from({length:100},(_,i)=>`<i style="background:${i<Math.round(profit)?'var(--c5)':'var(--surface-2)'}"></i>`).join('');
const risks=tr(card.risks).split('/').map((risk,i)=>{
  const red=i<(card.red??1);
  return `<p class="flag" style="--lamp:${red?'#c96961':'#d3a33a'}"><b>${red?tr('重点风险|Key risk'):tr('留意|Watch')}</b> · ${risk}</p>`;
}).join('');
const watch=tr(card.watch).split('/').map(item=>`<li>${item}</li>`).join('');
const hasDetail=!['nflx','visa'].includes(id);
document.querySelector('main').innerHTML=`
<header><a href="${home}#learn">‹ ${tr('公司|Companies')}</a><b>${card.ticker}</b><a id="language">${tr('English|中文')}</a></header>
<nav>${Object.entries(tabs).map(([key,title])=>`<a href="#${key}">${tr(title)}</a>`).join('')}</nav>
<section id="taste">
  <article><h2>${name}</h2><p class="flavors">${tr(card.title).split(' · ').map(s=>`<span class="tag">${s}</span>`).join('')}</p>
  <div class="mix">${brewCup(id,name+' · '+tr(card.recipe))}<ul>${ingredients}</ul></div>
  <p><small>${card.shares.length?card.period+' · '+tr('营收构成|Revenue mix'):tr('列出收入来源，杯中颜色不表示占比。|Revenue sources shown without percentage splits.')}</small></p>
  <aside>${tr(card.intro)}</aside></article>
  <a class="next" href="#check">${tr('翻面看利润与风险|See profit and risks')} →</a>
</section>
<section id="check" hidden>
  <article><h2>${tr('每收 100 美元，能留下多少？|What stays from $100?')}</h2>
  <small>${card.period}${card.revenue?' · '+tr('营收约 |Revenue ≈ ')+'$'+card.revenue+'B':''}</small>
  <div class="bill"><div class="dots" aria-hidden="true">${dots}</div><div class="key">
  <div class="line">${tr('营收|Revenue')}<b>$100</b></div>
  <div class="line">${card.net?tr('其余净支出|Net outflows'):tr('营业成本及费用|Operating costs')}<b>$${(100-profit).toFixed(1)}</b></div>
  <div class="line">${metric}<b>$${profit.toFixed(1)}</b></div></div></div>
  <p>${tr(card.note)}</p></article>
  <article><h2>${tr('体检红黄灯|Risk check')}</h2>${risks}</article>
  <a class="next" href="#price">${tr('看看价格甜度|Check the valuation')} →</a>
</section>
<section id="price" hidden>
  <article><small>${tr('价格甜度 · 估值示例|Valuation snapshot')}</small><h2>${tr(card.price)}</h2><p>${tr(card.view)}</p></article>
  <article><h2>${tr('下次财报，盯这两件事|Two checks for next quarter')}</h2><ol>${watch}</ol></article>
  ${hasDetail?`<a class="next" href="${home}#c-${id}">${tr('查看详细数据|Explore the full card')} →</a>`:''}
  <a href="${home}#learn">‹ ${tr('返回公司列表|Back to companies')}</a>
</section>
<footer>SugarShare · ${tr('教学示例，数据按所示期间列示，估值非实时。|Illustrative figures for the periods shown. Valuations are not live.')}</footer>`;
function showScreen(){
  const step=Object.hasOwn(tabs,location.hash.slice(1))?location.hash.slice(1):'taste';
  document.querySelectorAll('section').forEach(section=>section.hidden=section.id!==step);
  document.querySelectorAll('nav a').forEach(link=>link.toggleAttribute('aria-current',link.hash==='#'+step));
  document.querySelector('#language').href='?id='+id+(en?'':'&lang=en')+'#'+step;
  window.scrollTo(0,0);
}
addEventListener('hashchange',showScreen);
showScreen();

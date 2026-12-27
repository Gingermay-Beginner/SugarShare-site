// "Over the years": a cup of 100 pearls for the chosen year, above a row of cups that share one scale.
const historyMoney=(value,currency,en)=>{
  const n=Math.abs(value);
  const show=x=>x.toLocaleString('en-US',{maximumFractionDigits:x>=100?0:x>=10?1:2});
  if(en){
    const unit={USD:'$',CNY:'¥',EUR:'€',TWD:'NT$'}[currency];
    return unit+(n>=10000?show(n/10000)+'T':n>=10?show(n/10)+'B':show(n*100)+'M');
  }
  const unit={USD:'美元',CNY:'元',EUR:'欧元',TWD:'新台币'}[currency];
  return n>=10000?show(n/10000)+' 万亿'+unit:n>=1?show(n)+' 亿'+unit:show(n*10000)+' 万'+unit;
};
const historyMargin=(profit,revenue)=>Math.round(profit/revenue*1000)/10;

// One big cup holds 100 pearls, one for each $1 of every $100 in sales, as on the receipt.
// Gold pearls sink to the bottom: what was kept. Pink pearls: what was lost.
const pearlSpots=(()=>{
  const rows=[7,7,8,8,8,8,8,9,9,9,9,10],spots=[];
  rows.forEach((n,row)=>{
    const y=231.5-row*15.3,half=59.5+(242-y)*.0838-11,step=Math.min(16,2*half/(n-1));
    for(let i=0;i<n;i++)spots.push([100+(i-(n-1)/2)*step,y]);
  });
  return spots;
})();
const spillSpots=[[60,45],[76,44],[92,45],[108,44],[124,45],[140,44],[84,31],[100,30],[116,31],[92,17],[108,17]];
function pearlCup(margin,tall){
  const loss=margin<0,n=Math.min(100,Math.abs(margin)),whole=Math.floor(n),part=n-whole;
  const kind=loss?'lost':'kept';
  const pearls=pearlSpots.map(([x,y],i)=>`<circle class="pearl${i<whole?' '+kind:''}" style="--i:${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.9"/>`).join('');
  const [px,py]=pearlSpots[whole]??[];
  const partial=part>.04&&px?`<svg x="${px-6.9}" y="${py-6.9}" width="${13.8*part}" height="13.8" viewBox="0 0 ${13.8*part} 13.8"><circle class="pearl ${kind}" style="--i:${whole}" cx="6.9" cy="6.9" r="6.9"/></svg>`:'';
  const spill=margin<-100?spillSpots.map(([x,y],i)=>`<circle class="pearl lost" style="--i:${100+i}" cx="${x}" cy="${y}" r="6.9"/>`).join(''):'';
  return `<svg class="pearl-cup${loss?' in-loss':''}" viewBox="10 ${tall?4:44} 180 ${tall?242:202}" aria-hidden="true">
    <path class="pearl-tea" d="M25.5 53H174.5L160 226Q158.7 242 143 242H57Q41.3 242 40 226Z"/>
    ${pearls}${partial}${spill}
    <path class="pearl-glass" d="M25.5 53L40 226Q41.3 242 57 242H143Q158.7 242 160 226L174.5 53M21 53H179"/></svg>`;
}
const historyPer100=m=>(Math.abs(m)>=1000?Math.round(Math.abs(m)):Math.abs(m)).toLocaleString('en-US');
function annualHistory(data,en){
  const {years,rev,prof,reportingCurrency:currency}=data;
  if(!years||years.length<3||![...rev,...prof].every(Number.isFinite)||rev.some(v=>v<=0))return '';
  const tr=(zh,english)=>en?english:zh;
  const margins=rev.map((v,i)=>historyMargin(prof[i],v));
  // The row of years: one cup each on a shared scale and waterline.
  const room=92,peak=Math.max(...rev),deepest=Math.max(0,...prof.map(v=>-v)),scale=room/(peak+deepest);
  const water=4+peak*scale,height=water+deepest*scale+2;
  const cup=(sales,net)=>{
    const h=Math.max(3,sales*scale),y=water-h,half=at=>7+2.6*at/Math.max(h,40),r=net<0?0:Math.min(3,h/3);
    const body=to=>`M${13-half(to)} ${water-to}L${13-half(r)} ${water-r}Q${13-half(0)} ${water} ${13-half(0)+r} ${water}H${13+half(0)-r}Q${13+half(0)} ${water} ${13+half(r)} ${water-r}L${13+half(to)} ${water-to}`;
    const gold=Math.min(h,Math.max(0,net)*scale),pink=Math.max(0,-net)*scale,b=Math.min(3,pink/3);
    return `<svg viewBox="0 0 26 ${height.toFixed(1)}" width="26" height="${height.toFixed(1)}" aria-hidden="true"><g class="year-cup" style="transform-origin:0 ${water}px">
      <path class="year-sales" d="${body(h)}Z"/>${gold>0?`<path class="year-profit" d="${gold>r?body(gold)+'Z':`M6 ${water-gold}H20V${water}H6Z`}"/>`:''}
      ${pink?`<path class="year-loss" d="M6 ${water}V${water+pink-b}Q6 ${water+pink} ${6+b} ${water+pink}H${20-b}Q20 ${water+pink} 20 ${water+pink-b}V${water}Z"/>`:''}
      ${h>7?`<path class="year-glass" d="${body(h)}M${13-half(h)-1.6} ${y}H${13+half(h)+1.6}"/>`:''}</g></svg>`;
  };
  const last=years.length-1;
  const columns=years.map((year,i)=>`<button type="button" class="year" data-year="${i}" style="--i:${i}" aria-pressed="${i===last}" aria-label="${historyLine(data,i,en).join(' ')}">${cup(rev[i],prof[i])}<span>${year}</span></button>`).join('');
  const kept=m=>(m<0?'−\u2060':'')+tr(historyPer100(m)+' 元','$'+historyPer100(m));
  const times=rev[last]/rev[0],change=Math.round(Math.abs(times-1)*100),n=times>=10?Math.round(times):Math.round(times*10)/10;
  const growth=times>=2?tr(`营收变成 ${years[0]} 年的 ${n} 倍`,`Sales are ${n}× what they were in ${years[0]}`):
    tr(`营收比 ${years[0]} 年${times>=1?'多':'少'} ${change}%`,`Sales are ${times>=1?'up':'down'} ${change}% since ${years[0]}`);
  const summary=growth+tr(`。每卖 100 元的净利润，从 ${kept(margins[0])}变成 ${kept(margins[last])}。`,`. Net profit per $100 of sales went from ${kept(margins[0])} to ${kept(margins[last])}.`);
  const losses=prof.some(v=>v<0);
  return `<div class="years-hero" aria-live="polite">${historyReadout(data,last,en)}</div>
    <div class="years-chart" role="group" aria-label="${tr('选择财年','Choose a fiscal year')}" style="--count:${years.length};--water:${water.toFixed(1)}px">${columns}</div>
    <div class="years-legend"><span class="sales">${tr('杯高 = 营收','Cup height = revenue')}</span><span class="profit">${tr('净利润','Net profit')}</span>${losses?`<span class="loss">${tr('净亏损','Net loss')}</span>`:''}</div>
    <p class="years-summary">${summary}</p>`;
}
function historyLine({years,rev,prof,reportingCurrency:currency},i,en){
  const m=historyMargin(prof[i],rev[i]),loss=m<0,amount=Math.abs(m).toLocaleString('en-US');
  return en?[`FY${years[i]}`,`${loss?'Lost':'Kept'} $${amount} on every $100 in sales`,`Revenue ${historyMoney(rev[i],currency,en)} · Net ${prof[i]<0?'loss':'profit'} ${historyMoney(prof[i],currency,en)}`]:
    [`${years[i]} 财年`,`每卖 100 元，${loss?'净亏':'净赚'} ${amount} 元`,`营收 ${historyMoney(rev[i],currency,en)} · 净${prof[i]<0?'亏损':'利润'} ${historyMoney(prof[i],currency,en)}`];
}
function historyReadout(data,i,en){
  const {years,rev,prof,reportingCurrency:currency}=data;
  const m=historyMargin(prof[i],rev[i]),loss=prof[i]<0,amount=historyPer100(m),cups=Math.round(-m/100);
  const item=(label,value)=>`<div><dt>${label}</dt><dd>${historyMoney(value,currency,en)}</dd></div>`;
  const key=m<-100?(en?'Too much for one cup.':'一杯装不下。')+(cups>1?(en?` It would fill ${cups}.`:`要&nbsp;${cups}&nbsp;杯。`):''):(en?'1 pearl = $1':'1 颗珍珠 = 1 元');
  return `<div class="years-cup">${pearlCup(m,prof.some((v,j)=>v<-rev[j]))}</div>
    <div class="years-facts"><small>${en?'FY'+years[i]:years[i]+' 财年'}</small>
      <p class="years-kept${loss?' loss':''}"><span>${en?(loss?'Lost':'Kept'):(loss?'每卖 100 元，净亏':'每卖 100 元，净赚')}</span><strong>${en?'$'+amount:amount+'<em> 元</em>'}</strong>${en?'<span>on every $100 in sales</span>':''}</p>
      <dl>${item(en?'Revenue':'营收',rev[i])}${item(loss?(en?'Net loss':'净亏损'):(en?'Net profit':'净利润'),prof[i])}</dl>
      <small class="years-key${loss?' loss':''}">${key}</small></div>`;
}
function bindAnnualHistory(root,data,en){
  if(!root)return;
  const chart=root.querySelector('.years-chart'),hero=root.querySelector('.years-hero');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let now=data.years.length-1;
  function show(i){
    if(i===now||!data.years[i])return;
    const before=[...hero.querySelectorAll('.pearl-cup>.pearl')].map(p=>p.getAttribute('class'));
    now=i;
    [...chart.children].forEach((item,j)=>item.setAttribute('aria-pressed',j===i));
    hero.innerHTML=historyReadout(data,i,en);
    if(!still)hero.querySelectorAll('.pearl-cup>.pearl').forEach((p,j)=>{if(p.getAttribute('class')!==before[j])p.classList.add('drop')});
  }
  chart.addEventListener('click',event=>{
    const button=event.target.closest('[data-year]');
    if(button)show(Number(button.dataset.year));
  });
  // Slide a finger along the row to run through the years.
  chart.addEventListener('pointermove',event=>{
    if(!event.buttons)return;
    const box=chart.getBoundingClientRect();
    show(Math.min(data.years.length-1,Math.max(0,Math.floor((event.clientX-box.left)/box.width*data.years.length))));
  });
  // Pour the cups once, when the card is first seen.
  if(!('IntersectionObserver' in window)||still)return;
  const seen=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    seen.disconnect();
    chart.classList.add('pour');
    hero.querySelectorAll('.pearl').forEach(p=>p.classList.add('drop'));
  },{threshold:.05});
  seen.observe(hero);
}

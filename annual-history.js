// "Over the years": one cup per fiscal year on a shared scale and waterline.
// Cup height is revenue. The gold fill is what was left as net profit, so fullness is the net margin.
// A loss continues the same cup below the waterline in pink, as on the receipt.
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

function annualHistory(data,en){
  const {years,rev,prof,reportingCurrency:currency}=data;
  if(!years||years.length<3||![...rev,...prof].every(Number.isFinite)||rev.some(v=>v<=0))return '';
  const tr=(zh,english)=>en?english:zh;
  const margins=rev.map((v,i)=>historyMargin(prof[i],v));
  const top=6,room=132,peak=Math.max(...rev),deepest=Math.max(0,...prof.map(v=>-v));
  const scale=room/(peak+deepest),water=top+peak*scale,height=water+deepest*scale+3;
  const cup=(revenue,profit)=>{
    const h=Math.max(2.5,revenue*scale),y=water-h,fill=Math.min(h,Math.max(0,profit)*scale),loss=Math.max(0,-profit)*scale;
    // The wall leans outward from 8.5 at the base to 12 at the rim. Short cups stay nearly straight.
    const half=at=>8.5+3.5*at/Math.max(h,48),r=loss?0:Math.min(3,h/3);
    const wall=(from,to)=>`M${16-half(to)} ${water-to}L${16-half(from)} ${water-from}H${16+half(from)}L${16+half(to)} ${water-to}Z`;
    const body=`M${16-half(h)} ${y}L${16-half(r)} ${water-r}Q${16-8.5} ${water} ${16-8.5+r} ${water}H${16+8.5-r}Q${16+8.5} ${water} ${16+half(r)} ${water-r}L${16+half(h)} ${y}Z`;
    const below=Math.min(3,loss/3);
    return `<svg viewBox="0 0 32 ${height.toFixed(1)}" aria-hidden="true"><g class="year-cup" style="transform-origin:0 ${water}px">
      <path class="year-sales" d="${body}"/>${fill>0?`<path class="year-profit" d="${fill>r&&h>4?`M${16-half(fill)} ${water-fill}L${16-half(r)} ${water-r}Q${16-8.5} ${water} ${16-8.5+r} ${water}H${16+8.5-r}Q${16+8.5} ${water} ${16+half(r)} ${water-r}L${16+half(fill)} ${water-fill}Z`:wall(0,fill)}"/>`:''}
      <path class="year-glass" d="${body}"/>${h>6?`<path class="year-lid" d="M${16-half(h)-1.5} ${y}H${16+half(h)+1.5}"/>`:''}
      ${loss?`<path class="year-loss" d="M7.5 ${water}V${water+loss-below}Q7.5 ${water+loss} ${7.5+below} ${water+loss}H${24.5-below}Q24.5 ${water+loss} 24.5 ${water+loss-below}V${water}Z"/>`:''}</g></svg>`;
  };
  const percent=m=>(m<0?'−':'')+(Math.abs(m)>=10?Math.round(Math.abs(m)):Math.abs(m))+'%';
  const last=years.length-1;
  const columns=years.map((year,i)=>`<button type="button" class="year${margins[i]<0?' loss':''}" data-year="${i}" style="--i:${i}" aria-pressed="${i===last}" aria-label="${historyLine(data,i,en).join(' ')}">
    ${cup(rev[i],prof[i])}<span>${year.slice(2)}</span><b>${percent(margins[i])}</b></button>`).join('');
  const amount=m=>Math.abs(m).toLocaleString('en-US');
  const kept=m=>m<0?tr(`净亏 ${amount(m)} 元`,`a $${amount(m)} loss`):tr(`净赚 ${amount(m)} 元`,`$${amount(m)} in profit`);
  const losses=prof.filter(v=>v<0).length;
  const summary=tr(
    `${years[0]} 到 ${years[last]} 财年，营收从 ${historyMoney(rev[0],currency,en)}变为 ${historyMoney(rev[last],currency,en)}。每卖 100 元，从${kept(margins[0])}变为${kept(margins[last])}。`,
    `From FY${years[0]} to FY${years[last]}, revenue went from ${historyMoney(rev[0],currency,en)} to ${historyMoney(rev[last],currency,en)}. Every $100 in sales went from ${kept(margins[0])} to ${kept(margins[last])}.`)+
    (losses&&losses<years.length?tr(`其中 ${losses} 年亏损。`,` ${losses} of the ${years.length} years ended in a loss.`):losses?tr('每年都亏损。',' Every year ended in a loss.'):'');
  return `<div class="years-readout" aria-live="polite">${historyReadout(data,last,en)}</div>
    <div class="years-chart" role="group" aria-label="${tr('选择财年','Choose a fiscal year')}" style="--count:${years.length};--water:${(water/height*100).toFixed(2)}%">${columns}</div>
    <div class="years-legend"><span class="sales">${tr('杯高 = 营收','Cup height = revenue')}</span>${losses<years.length?`<span class="profit">${tr('杯里 = 净利润','Filled = net profit')}</span>`:''}${losses?`<span class="loss">${tr('杯底下 = 净亏损','Below the cup = net loss')}</span>`:''}</div>
    <p class="years-summary">${summary}</p>`;
}
function historyLine({years,rev,prof,reportingCurrency:currency},i,en){
  const m=historyMargin(prof[i],rev[i]),loss=m<0,amount=Math.abs(m).toLocaleString('en-US');
  return en?[`FY${years[i]}`,`${loss?'Lost':'Kept'} $${amount} on every $100 in sales`,`Revenue ${historyMoney(rev[i],currency,en)} · Net ${prof[i]<0?'loss':'profit'} ${historyMoney(prof[i],currency,en)}`]:
    [`${years[i]} 财年`,`每卖 100 元，${loss?'净亏':'净赚'} ${amount} 元`,`营收 ${historyMoney(rev[i],currency,en)} · 净${prof[i]<0?'亏损':'利润'} ${historyMoney(prof[i],currency,en)}`];
}
function historyReadout(data,i,en){
  const [year,margin,amounts]=historyLine(data,i,en);
  return `<small>${year}</small><strong>${margin}</strong><span>${amounts}</span>`;
}
function bindAnnualHistory(root,data,en){
  if(!root)return;
  const chart=root.querySelector('.years-chart'),readout=root.querySelector('.years-readout');
  chart.addEventListener('click',event=>{
    const button=event.target.closest('[data-year]');
    if(!button)return;
    for(const item of chart.children)item.setAttribute('aria-pressed',item===button);
    readout.innerHTML=historyReadout(data,Number(button.dataset.year),en);
  });
  // Pour the cups once, when the row is first seen.
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const seen=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    seen.disconnect();
    chart.classList.add('pour');
  },{threshold:.05});
  seen.observe(chart);
}

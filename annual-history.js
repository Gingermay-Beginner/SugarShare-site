// Revenue and net income share a zero baseline. Margin is a separate label.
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
  const peak=Math.max(...rev,...prof),deepest=Math.max(0,...prof.map(v=>-v));
  const water=100*peak/(peak+deepest);
  const bar=(value,kind)=>`<i class="year-${kind}" style="--bar-height:${100*Math.abs(value)/(peak+deepest)}%"></i>`;
  const cup=(sales,net)=>`<span class="year-pair${net>sales?' separate':''}" aria-hidden="true">${bar(sales,'sales')}${bar(net,net<0?'loss':'profit')}</span>`;
  const percent=m=>(m<0?'−':'')+(Math.abs(m)>=10?Math.round(Math.abs(m)):Math.abs(m));
  const last=years.length-1;
  // Keep a linear margin scale independent of the dollar bars. Each button
  // draws the two half-segments meeting at its own selectable point.
  const low=Math.min(...margins),high=Math.max(...margins);
  const middle=(low+high)/2,span=Math.max(10,high-low);
  const positions=margins.map(m=>24+(middle-m)*34/span);
  const trend=i=>{
    const y=positions[i];
    const left=i===0?'':`M0 ${(positions[i-1]+y)/2}L50 ${y}`;
    const right=i===last?'':`M50 ${y}L100 ${(positions[i+1]+y)/2}`;
    return `<span class="margin-trend" aria-hidden="true" style="--point:${y}px;--bar-top:${(peak-Math.max(rev[i],prof[i]))/(peak+deepest)}"><svg viewBox="0 0 100 48" preserveAspectRatio="none"><path d="${left}${right}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
  };
  const columns=years.map((year,i)=>`<button type="button" class="year${prof[i]<0?' loss':''}" data-year="${i}" style="--i:${i}${prof[i]<0?`;--short-bar:${100*Math.min(rev[i],-prof[i])/(peak+deepest)}%`:''}" aria-pressed="${i===last}" aria-label="${historyLine(data,i,en).join(' ')}">
    <b>${percent(margins[i])}</b>${trend(i)}${cup(rev[i],prof[i])}<span>${year}</span></button>`).join('');
  const amount=m=>Math.abs(m).toLocaleString('en-US');
  const kept=m=>m<0?tr(`净亏 ${amount(m)} 元`,`a $${amount(m)} loss`):tr(`净赚 ${amount(m)} 元`,`$${amount(m)} in profit`);
  const losses=prof.filter(v=>v<0).length;
  const period=tr(`${years[0]} 到 ${years[last]} 财年`,`FY${years[0]}–FY${years[last]}`);
  const lossNote=losses===years.length?tr('每年都亏损','Losses every year'):
    losses?tr(`其中 ${losses} 年亏损`,`Losses in ${losses} of ${years.length} years`):'';
  const sales=i=>`<span class="year-amount">${historyMoney(rev[i],currency,en)}</span>`;
  const result=i=>`<span class="year-amount">${kept(margins[i])}</span>`;
  const summary=`<span>${period}${lossNote?' · '+lossNote:''}</span>
    <span><b>${tr('营收：','Revenue: ')}</b>${tr(`从 ${sales(0)} 变为 ${sales(last)}。`,`From ${sales(0)} to ${sales(last)}.`)}</span>
    <span><b>${tr('净利率：','Net margin: ')}</b>${tr(`每卖 100 元，从${result(0)}变为${result(last)}。`,`From ${result(0)} to ${result(last)} per $100 in sales.`)}</span>`;
  return `<div class="years-readout" aria-live="polite">${historyReadout(data,last,en)}</div>
    <div class="years-legend">
      <span class="sales">${tr('营收','Revenue')}</span>
      <span class="profit">${tr('净利润','Net profit')}</span>
      <span class="loss">${tr('净亏损','Net loss')}</span>
      <span>${tr('净利率 (%)','Net margin (%)')}</span>
    </div>
    <div class="years-chart" role="group" aria-label="${tr('选择财年','Choose a fiscal year')}" style="--count:${years.length};--water:${water}%">${columns}</div>
    <p class="years-summary">${summary}</p>`;
}
function historyLine({years,rev,prof,reportingCurrency:currency},i,en){
  const m=historyMargin(prof[i],rev[i]),loss=m<0,amount=Math.abs(m).toLocaleString('en-US');
  return en?[`FY${years[i]}`,`${loss?'Lost':'Kept'} $${amount} on every $100 in sales`,`Revenue ${historyMoney(rev[i],currency,en)} · Net ${prof[i]<0?'loss':'profit'} ${historyMoney(prof[i],currency,en)}`]:
    [`${years[i]} 财年`,`每卖 100 元，${loss?'净亏':'净赚'} ${amount} 元`,`营收 ${historyMoney(rev[i],currency,en)} · 净${prof[i]<0?'亏损':'利润'} ${historyMoney(prof[i],currency,en)}`];
}
function historyReadout(data,i,en){
  const {years,rev,prof,reportingCurrency:currency}=data;
  const item=(label,value)=>`<div><span>${label}</span><strong>${value}</strong></div>`;
  const net=prof[i]<0?(en?'Net loss':'净亏损'):(en?'Net profit':'净利润');
  const margin=historyMargin(prof[i],rev[i]);
  const money=value=>historyMoney(value,currency,en);
  return `<small>${en?'FY'+years[i]:years[i]+' 财年'}</small>${item(en?'Revenue':'营收',money(rev[i]))}${item(net,money(prof[i]))}${item(en?'Net margin':'净利率',margin+'%')}`;
}
function bindAnnualHistory(root,data,en){
  if(!root)return;
  const chart=root.querySelector('.years-chart'),readout=root.querySelector('.years-readout');
  let selected=data.years.length-1, gesture=null;
  function selectYear(index){
    if(index===selected)return;
    chart.children[selected].setAttribute('aria-pressed','false');
    chart.children[index].setAttribute('aria-pressed','true');
    selected=index;
    readout.innerHTML=historyReadout(data,index,en);
  }
  chart.addEventListener('click',event=>{
    const button=event.target.closest('[data-year]');
    if(button)selectYear(Number(button.dataset.year));
  });
  chart.addEventListener('pointerdown',event=>{
    if(event.isPrimary&&event.button===0)gesture={id:event.pointerId,x:event.clientX,y:event.clientY,sliding:false};
  });
  chart.addEventListener('pointermove',event=>{
    if(gesture?.id!==event.pointerId||!event.buttons)return;
    if(!gesture.sliding){
      const dx=Math.abs(event.clientX-gesture.x),dy=Math.abs(event.clientY-gesture.y);
      if(Math.max(dx,dy)<6)return;
      if(dy>=dx){gesture=null;return}
      chart.setPointerCapture(event.pointerId);
      gesture.sliding=true;
    }
    const box=chart.getBoundingClientRect(),count=data.years.length;
    const i=Math.floor((event.clientX-box.left)*count/box.width);
    selectYear(Math.max(0,Math.min(count-1,i)));
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    chart.addEventListener(type,event=>{
      if(event.pointerId===gesture?.id&&(type!=='lostpointercapture'||event.target===chart))gesture=null;
    });
  }
  // Pour the cups once, when the row is first seen.
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  chart.classList.add('await-pour');
  const seen=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    seen.disconnect();
    chart.classList.replace('await-pour','pour');
  },{threshold:.05});
  seen.observe(chart);
}

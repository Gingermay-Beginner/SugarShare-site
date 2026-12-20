if(english){
  document.documentElement.lang='en';
  document.querySelectorAll('[data-en]').forEach(node=>node.firstChild.textContent=node.dataset.en);
  document.querySelector('.info').setAttribute('aria-label','Calculation details');
  document.querySelector('#price svg').setAttribute('aria-label','FY2025 quarterly gross margins: 78.4%, 75.1%, 74.6%, 73.0%');
}
const yearEnds=valuations.nvda.past.slice().reverse();
const position=years=>years/120*100+'%';
document.querySelector('#nvda-plot').innerHTML=historyPlot(
  yearEnds.slice().sort((a,b)=>a-b),14,x=>Math.round(x)+tr(' 年| yrs'),tr,'','PE',
  {current:tr('英伟达现在|NVIDIA today'),title:tr('美股大盘 · 标普 500|S&P 500'),value:23}
);
document.querySelector('#history-bars').innerHTML=yearEnds.map((years,index)=>
  `<div class="history-row"><span>${2022+index}</span><div class="history-pearls" aria-hidden="true" style="width:${position(years)}"></div><b>${years.toFixed(1)} ${english?'yrs':'年'}</b></div>`
).join('');
const pearlRows=new ResizeObserver(entries=>{
  for(const {target,contentRect:{width}} of entries){
    if(!width)continue;
    const count=Math.min(80,Math.max(2,1+Math.round((width-11)/8.5)));
    target.innerHTML=Array.from({length:count},(_,i)=>`<i style="left:calc((100% - 11px) * ${i/(count-1)})"></i>`).join('');
  }
});
document.querySelectorAll('.history-pearls').forEach(row=>pearlRows.observe(row));
const choices=document.querySelectorAll('[data-growth]');
function calculate(selected){
  choices.forEach(button=>button.setAttribute('aria-pressed',button===selected));
  const growth=Number(selected.dataset.growth);
  const years=14/(1+growth/100);
  const extra=years-14/1.5;
  if(english){
    const result=growth===50?'As expected':growth===10?'Below expectations':'No earnings growth';
    document.querySelector('output').textContent=years.toFixed(1)+' years · '+result;
    document.querySelector('#gap').textContent=extra===0
      ? 'At 50% growth, the same price buys 9.3 years of earnings instead of 14.'
      : 'That’s '+extra.toFixed(1)+' more years than the expected 9.3. The same price buys less profit.';
    return;
  }
  const outcome=growth===50?'增长符合预期':growth===10?'增长低于预期':'利润没有增长';
  document.querySelector('output').textContent=`约 ${years.toFixed(1)} 年 · ${outcome}`;
  document.querySelector('#gap').textContent=extra===0
    ? '利润如期增长，同样的买价从约 14 年降到约 9.3 年。'
    : `比原先预想的 9.3 年多约 ${extra.toFixed(1)} 年。同样的买价，能换来的利润少于预期。`;
}
choices.forEach(button=>button.onclick=()=>calculate(button));
calculate(choices[1]);

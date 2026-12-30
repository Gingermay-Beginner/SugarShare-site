(()=>{
  const en=document.documentElement.lang==='en';
  const slider=document.querySelector('#sales');
  // The shop starts with 20 units of sales and a market cap of 100 (in ten thousands).
  function update(){
    const growth=slider.valueAsNumber;
    const sales=20+growth/5;
    const multiple=Number((100/sales).toFixed(2));
    const drop=Number((100*growth/(100+growth)).toFixed(1));
    const revenue=en?'$'+sales*10+'K':sales+' 万元';
    const change=(growth?'+':'')+growth+'%';
    document.querySelector('#amount').textContent=revenue;
    document.querySelector('#op').textContent=Math.abs(multiple*sales-100)<1e-8?'=':'≈';
    document.querySelector('#result').textContent=multiple+'×';
    document.querySelector('.sales-growth').textContent=change;
    document.querySelector('.sales-drop').textContent=drop?'−'+drop+'%':'0%';
    slider.setAttribute('aria-valuetext',change+', '+revenue+(en?', P/S ':', 市销率 ')+multiple+'×');
  }
  slider.addEventListener('input',update);
  update();
})();

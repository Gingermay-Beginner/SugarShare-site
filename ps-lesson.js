(()=>{
  const en=document.documentElement.lang==='en';
  const slider=document.querySelector('#sales');
  const money=n=>en?'$'+(n===100?'1M':n*10+'K'):n+' 万元';
  function update(){
    const sales=slider.valueAsNumber;
    const multiple=Number((100/sales).toFixed(2));
    const op=Math.abs(multiple*sales-100)<1e-8?'=':'≈';
    document.querySelector('#amount').value=money(sales);
    slider.setAttribute('aria-valuetext',money(sales));
    document.querySelector('#result').textContent=money(100)+' ÷ '+money(sales)+' '+op+' '+multiple+(en?'×':' 倍');
  }
  slider.addEventListener('input',update);
  update();
})();

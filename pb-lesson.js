(()=>{
  const params=new URLSearchParams(location.search);
  if(params.get('from')==='book'){
    const example=Array.from(document.querySelectorAll('template[data-company]'))
      .find(item=>item.dataset.company===params.get('company'));
    if(example)example.replaceWith(example.content);
  }
  // The shop has 100 units of assets, including 40 units financed by liabilities.
  document.querySelector('.asset-grid svg').innerHTML=Array.from({length:100},(_,i)=>
    `<circle ${i<40?'class="liability" ':''}cx="${5+i%10*10}" cy="${5+Math.floor(i/10)*10}" r="3.6"/>`).join('');
  const slider=document.getElementById('price');
  const en=document.documentElement.lang==='en';
  const cup=document.getElementById('book-cup');
  function drawCup(count){
    // Keep each pearl 16px across and leave only 4px above and below the stack.
    const rows=Math.ceil(Math.sqrt(count*1.25));
    const height=24+(rows-1)*18;
    cup.setAttribute('viewBox',`-70 ${-79-height/2} 140 158`);
    const perRow=Array.from({length:rows},(_,i)=>Math.floor((count+i)/rows));
    const base=Math.max(...perRow.map((n,i)=>n*9+3-.08*(12+i*18)));
    const rim=base+.08*height;
    const outline=`M${-rim} ${-height} L${-base-.64} -8 Q${-base} 0 ${8-base} 0 H${base-8} Q${base} 0 ${base+.64} -8 L${rim} ${-height} Z`;
    let pearls='';
    perRow.forEach((row,j)=>{
      for(let i=0;i<row;i++){
        pearls+=`<circle cx="${(2*i-row+1)*9}" cy="${-12-j*18}" r="8"/>`;
      }
    });
    cup.innerHTML=`<path d="${outline}" stroke="var(--ink2)" stroke-width="2" fill="var(--glass)"/>
      ${pearls}<path d="M${-rim-3} ${-height} H${rim+3}" stroke="var(--ink2)" stroke-width="3" stroke-linecap="round"/>`;
  }
  function update(){
    const price=slider.valueAsNumber;
    drawCup(Math.round(price/60*10));
    const market=en?(price>=100?'$'+price/100+'M':'$'+price*10+'K'):price+' 万元';
    document.getElementById('per-unit').textContent=en?'$'+price/60:price/60+' 元';
    const multiple=price/60+(en?'×':' 倍');
    document.getElementById('market').textContent=market;
    document.getElementById('multiple').textContent=multiple;
    slider.setAttribute('aria-valuetext',market+(en?', P/B ':'，市净率 ')+multiple);
  }
  slider.addEventListener('input',update);
  update();
})();

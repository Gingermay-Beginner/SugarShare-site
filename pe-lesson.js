(()=>{
const en=document.documentElement.lang==='en';
const $=id=>document.getElementById(id);
const cupD=(lt,rt,top,lb,rb,bot,r)=>{const kx=(x0,x1)=>x1+(x0-x1)*r/(bot-top);const f=v=>(+v).toFixed(1);
  return `M${f(lt)} ${f(top)} L${f(rt)} ${f(top)} L${f(kx(rt,rb))} ${f(bot-r)} Q${f(rb)} ${f(bot)} ${f(rb-r)} ${f(bot)} L${f(lb+r)} ${f(bot)} Q${f(lb)} ${f(bot)} ${f(kx(lt,lb))} ${f(bot-r)} Z`};
const rim=(x0,x1,y,w)=>`<line x1="${(x0-3).toFixed(1)}" x2="${(x1+3).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink2)" stroke-width="${w||3}" stroke-linecap="round"/>`;
function layout(years){
  const full=Math.floor(years),fraction=years-full;
  const count=full+(fraction>.05?1:0);
  const gap=1.5,top=51,bottom=232;
  // Try the largest pearls first. Staggered rows have half a pitch of
  // horizontal offset, so their vertical distance keeps the same edge gap.
  const pearls=[];
  for(let rows=3;rows<=count;rows++){
    const sizes=Array.from({length:rows},(_,i)=>Math.floor((count+i)/rows));
    const offsets=[0];
    for(let i=1;i<rows;i++){
      offsets.push(offsets[i-1]+(sizes[i]===sizes[i-1]?1:Math.sqrt(3)/2));
    }
    const pitch=(bottom-top+gap)/(1+offsets[rows-1]);
    const r=(pitch-gap)/2;
    const centers=offsets.map(offset=>bottom-r-offset*pitch);
    if(sizes.some((size,i)=>size*pitch-gap+7>120+32*(236-centers[i])/190))continue;
    sizes.forEach((size,i)=>{
      for(let j=0;j<size;j++){
        pearls.push({x:100+(j-(size-1)/2)*pitch,y:centers[i],r,h:1});
      }
    });
    break;
  }
  if(fraction>.05)pearls[count-1].h=fraction;
  return pearls;
}
const pearlCup=(n,aria,id)=>{const top=46,bot=236,shape=cupD(24,176,top,40,160,bot,16);const ps=n>0?layout(n):[];
  const g=ps.filter(p=>p.r>.3).map((p,i)=>{const cw=(2*p.r*p.h).toFixed(1);return `<clipPath id="${id}k${i}"><rect x="${(p.x-p.r-1).toFixed(1)}" y="0" width="${(+cw+1).toFixed(1)}" height="300"/></clipPath><g clip-path="url(#${id}k${i})"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}" fill="var(--pearl)"/></g>`}).join('');
  return `<svg viewBox="-6 34 212 212" ${aria?`role="img" aria-label="${aria}"`:'aria-hidden="true"'}><path d="${shape}" fill="var(--glass)"/><g>${g}</g><path d="${shape}" fill="none" stroke="var(--ink2)" stroke-width="2.5"/>${rim(24,176,top,3.5)}</svg>`};

const back=$('tbBack');
if(new URL(back.href).hash==='#payback'){
  const link=$('case-link');
  link.href=back.href;
  link.firstChild.textContent=(en?'Back to payback years':'返回公司卡片');
  link.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    back.click();
  });
}
const slider=$('earn');
const shares=50000,price=20,marketCap=price*shares;
function update(){
  const profit=Number(slider.value);
  const netIncome=profit*10000;
  const eps=netIncome/shares;
  const multiple=marketCap/netIncome;
  const rounded=Number(multiple.toFixed(1));
  const sign=Math.abs(rounded-multiple)>1e-8?'≈':'=';
  const amount=en?'$'+netIncome/1000+'K':profit+' 万元';
  const years=rounded+(en?' years':' 年');
  const ratio=rounded+(en?'×':' 倍');
  $('earnV').textContent=amount;
  slider.setAttribute('aria-valuetext',amount);
  $('yrsV').textContent=(sign==='≈'?'≈ ':'')+years;
  $('whole').textContent=$('share').textContent=ratio;
  $('eps').textContent=en?'$'+eps:eps+' 元';
  document.querySelectorAll('.pe-sign').forEach(el=>el.textContent=sign);
  $('cup').innerHTML=pearlCup(multiple,years,'dynamic');
}
slider.addEventListener('input',update);
update();
})();

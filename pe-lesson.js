(()=>{
const en=document.documentElement.lang==='en';
const $=id=>document.getElementById(id);
const cupD=(lt,rt,top,lb,rb,bot,r)=>{const kx=(x0,x1)=>x1+(x0-x1)*r/(bot-top);const f=v=>(+v).toFixed(1);
  return `M${f(lt)} ${f(top)} L${f(rt)} ${f(top)} L${f(kx(rt,rb))} ${f(bot-r)} Q${f(rb)} ${f(bot)} ${f(rb-r)} ${f(bot)} L${f(lb+r)} ${f(bot)} Q${f(lb)} ${f(bot)} ${f(kx(lt,lb))} ${f(bot-r)} Z`};
const rim=(x0,x1,y,w)=>`<line x1="${(x0-3).toFixed(1)}" x2="${(x1+3).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--ink2)" stroke-width="${w||3}" stroke-linecap="round"/>`;
const layout=(years,m)=>{
  const top=46,bot=236,k=16/190,xl=y=>40-(bot-y)*k,xr=y=>160+(bot-y)*k,H=bot-top-8;
  const full=Math.floor(years+1e-9),frac=years-full,n=full+(frac>.05?1:0);
  const rowsFor=(r,step)=>{const d=2*r+1.5,rows=[];let row=0,c=0;while(c<n&&row<80){const cy=bot-3-r-row*step,L=xl(cy)+r+3,R=xr(cy)-r-3,off=row%2?d/2:0;const cnt=Math.min(n-c,Math.max(1,Math.floor((R-L-off)/d)+1));rows.push(cnt);c+=cnt;row++}return rows};
  let lo=3,hi=70;
  for(let it=0;it<30;it++){const r=(lo+hi)/2,rows=rowsFor(r,(2*r+1.5)*.88);const h=2*r+(rows.length-1)*(2*r+1.5)*.88;if(h<=H)lo=r;else hi=r}
  const r=lo,d=2*r+1.5,rows=rowsFor(r,d*.88),step=rows.length>1?Math.min(d,(H-2*r)/(rows.length-1)):0;
  const ps=[];rows.forEach((cnt,ri)=>{const cy=bot-3-r-ri*step,L=xl(cy)+r+3,R=xr(cy)-r-3,w=(cnt-1)*d,x0=(L+R-w)/2;for(let q=0;q<cnt;q++)ps.push({x:x0+q*d,y:cy,r,h:1})});
  if(frac>.05)ps[n-1].h=frac;
  return ps;
};
const pearlCup=(n,aria,id)=>{const top=46,bot=236,shape=cupD(24,176,top,40,160,bot,16);const ps=n>0?layout(n,0):[];
  const g=ps.filter(p=>p.r>.3).map((p,i)=>{const cw=(2*p.r*p.h).toFixed(1);return `<clipPath id="${id}k${i}"><rect x="${(p.x-p.r-1).toFixed(1)}" y="0" width="${(+cw+1).toFixed(1)}" height="300"/></clipPath><g clip-path="url(#${id}k${i})"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(1)}" fill="var(--pearl)"/></g>`}).join('');
  return `<svg viewBox="-6 34 212 212" ${aria?`role="img" aria-label="${aria}"`:'aria-hidden="true"'}><path d="${shape}" fill="var(--glass)"/><g>${g}</g><path d="${shape}" fill="none" stroke="var(--ink2)" stroke-width="2.5"/>${rim(24,176,top,3.5)}</svg>`};

document.querySelectorAll('[data-cup]').forEach((el,i)=>{
  el.innerHTML=pearlCup(Number(el.dataset.cup),'','example'+i);
});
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
  const ratio=' '+sign+' '+rounded+(en?'×':' 倍');
  $('earnV').textContent=amount;
  slider.setAttribute('aria-valuetext',amount);
  $('yrsV').textContent=(sign==='≈'?'≈ ':'')+years;
  $('whole').textContent=(en?'$'+marketCap/1e6+'M':marketCap/1e4+' 万元')+' ÷ '+amount+ratio;
  $('share').textContent=(en?'$'+price+' ÷ $':price+' 元 ÷ ')+eps+(en?'':' 元')+ratio;
  $('cup').innerHTML=pearlCup(multiple,years,'dynamic');
}
slider.addEventListener('input',update);
update();
})();

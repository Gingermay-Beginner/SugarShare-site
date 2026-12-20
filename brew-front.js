function detailPearls(){
  const params=new URLSearchParams(location.search);
  const supplied=params.get('pearls');
  // Direct links predating the home card count.
  const defaults={nvda:5,aapl:4,tsla:1,sbux:2,cost:3,nflx:0,visa:0,cola:2};
  const company=typeof id==='undefined'?'nvda':id;
  const count=/^[0-5]$/.test(supplied)?Number(supplied):(typeof card==='undefined'?defaults[company]:card.pearls??defaults[company]);
  return Array.from({length:count},(_,i)=>{
    const rowSize=Math.min(count,4);
    const x=i===4?61:60+(i-(rowSize-1)/2)*12;
    const y=[155,152,156,153,140][i];
    return `<circle cx="${x}" cy="${y}" r="5"/>`;
  }).join('');
}
const glassStroke=1.85;
const rimBand=4;
document.querySelector('.mix').innerHTML=`
<svg viewBox="-2 13 150 180" role="img" aria-label="${document.querySelector('.company-title span').textContent}${english?' revenue mix':'分层奶茶杯'}">
<defs>
<path id="glass" d="M17 44 Q60 28 103 44 L92 157 C91 168 29 168 28 157Z"/>
<clipPath id="cup"><use href="#glass"/></clipPath>
<mask id="body-line-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="190">
<rect width="120" height="190" fill="#fff"/>
<path id="body-mask-rim" fill="#000" stroke="#000" stroke-width="${rimBand+2*glassStroke}"/>
<path id="body-mask-lid" fill="#000" stroke="#000" stroke-width="${glassStroke}"/>
</mask>
<mask id="base-line-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="190">
<rect width="120" height="190" fill="#fff"/><path id="base-mask-lid" fill="#000" stroke="#000" stroke-width="${glassStroke}"/>
</mask>
</defs>
<ellipse cx="60" cy="167" rx="32" ry="3" fill="#222" opacity=".07"/>
<g id="tumbler">
<use href="#glass" fill="#fff"/>
<g clip-path="url(#cup)">
<g id="layers" stroke="#fff" stroke-width="1"></g>
<path id="surface" fill="var(--c4)" stroke="#fff" stroke-width=".8"/>
<g id="boba">${detailPearls()}</g>

</g>
<!-- Draw opaque surfaces first, then masked outlines; fills never paint over visible edges. -->
<g fill="#fff" stroke-linecap="round" stroke-linejoin="round">
<path id="rim" fill="#fff" stroke="#fff" stroke-width="${rimBand+2*glassStroke}"/>
<ellipse id="opening" cx="60" cy="44.5" rx="41" ry="0" fill="#fff"/>
<path id="lid-top" fill="#fff"/>
</g>
<use href="#glass" stroke="var(--cup-ink)" stroke-width="${glassStroke}" fill="none" mask="url(#body-line-mask)"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<g mask="url(#base-line-mask)">
<path id="rim-outline" stroke="var(--cup-ink)" stroke-width="${rimBand+2*glassStroke}"/>
<path id="rim-edge" stroke="#fff" stroke-width="${rimBand}"/>
</g>
<path id="lid-shoulder" fill="none" stroke="var(--cup-ink)" stroke-width="${glassStroke}"/>
<path id="lid-bottom" fill="none" stroke="var(--cup-ink)" stroke-width="${glassStroke}"/>
<ellipse id="lid-face" cx="60" cy="34.5" rx="35" ry="0" fill="none" stroke="var(--cup-ink)" stroke-width="1.3"/>
<path id="rim-upper-edge" fill="none" stroke="var(--cup-ink)" stroke-width="${glassStroke}"/>
</g>

</g>
<g stroke="#454845" stroke-width=".75" stroke-dasharray="1.3 1.9" fill="none">
${'<path/>'.repeat(ingredients.length)}
</g>
<g fill="#333">${'<circle r="1.3"/>'.repeat(ingredients.length)}</g>
</svg>
<div class="ingredients" style="grid-template-rows:repeat(${ingredients.length},1fr)"></div>
`;
const layers=[];
for(const [index,[name,share,color,description]] of ingredients.entries()){

  const layer=document.createElementNS('http://www.w3.org/2000/svg','path');
  layer.setAttribute('fill',color);
  document.querySelector('#layers').prepend(layer);
  layers.push(layer);
  const [flavor,detail]=description.split('。');
  document.querySelector('.ingredients').insertAdjacentHTML('afterbegin',
    `<button type="button" data-layer="${index}" aria-haspopup="dialog" aria-controls="layerNote"><small>${ingredients.length>3?"":flavor}${share==null?'':(ingredients.length>3?'':' · ')+percent(index)}</small><b>${name}</b>${detail?'<small>'+detail+'</small>':''}</button>`);
}

document.querySelector('#surface').setAttribute('fill',ingredients.at(-1)[2]);
document.querySelector('.ingredients').style.gridTemplateRows='repeat('+ingredients.length+',1fr)';
const home=document.querySelector('#home');
const homeView=new URLSearchParams(location.search).get('from')==='following'?'following':'learn';
home.href=(english?'./en/index.html#':'./index.html#')+homeView;
if(homeView==='following')home.setAttribute('aria-label',english?'Back to following':'返回我关注的');
const front=document.querySelector('#taste');
const back=document.querySelector('#check');
const price=document.querySelector('#price');
const screens=[front,back];
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let originCard;
try{
  const saved=JSON.parse(sessionStorage.getItem('brew-origin'));
  sessionStorage.removeItem('brew-origin');
  if(homeView!=='following' && saved && Date.now()-saved.time<15000 && saved.url.split('#')[0]===document.referrer){
    originCard=saved;
    home.href=saved.url;
    home.onclick=event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      history.back();
    };
  }
}catch{}
let current;
function positionScreen(){
  const target=['#earnings-watch'].includes(location.hash)?document.querySelector(location.hash):location.hash==='#price'?price:null;
  window.scrollTo(0,target?Math.max(0,window.scrollY+target.getBoundingClientRect().top-document.querySelector('main > header').offsetHeight-12):0);

}
function showScreen(){
  current=['#price','#check','#earnings-watch'].includes(location.hash)?back:front;
  screens.forEach(screen=>screen.hidden=screen!==current);
  document.querySelector('#flipBack').hidden=current===front;
  front.dispatchEvent(new Event('visibilitychange'));
  positionScreen();
}

let flipping=false;
async function navigate(hash){
  if(flipping) return;
  flipping=true;
  const turn=!reduceMotion.matches && (current===front || hash==='#taste');
  const direction=current===front?1:-1;
  if(turn){
    await current.animate([
      {transform:'perspective(1100px) rotateY(0)'},
      {transform:`perspective(1100px) rotateY(${direction*90}deg) scale(.94)`}
    ],{duration:240,easing:'ease-in'}).finished;
  }
  history.replaceState(null,'',hash);
  showScreen();
  if(turn){
    await current.animate([
      {transform:`perspective(1100px) rotateY(${-direction*90}deg) scale(.94)`},
      {transform:'perspective(1100px) rotateY(0) scale(1)'}
    ],{duration:320,easing:'ease-out'}).finished;
  }
  flipping=false;
}
document.querySelector('main').addEventListener('click',event=>{
  const link=event.target.closest('a.next,#flipBack,#flipFront,[data-earnings-link]');
  if(!link || !["#taste","#check","#price","#earnings-watch"].includes(link.hash) || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  navigate(link.hash);
});
let press;
front.addEventListener('pointerdown',event=>{press={x:event.clientX,y:event.clientY}});
front.addEventListener('pointermove',event=>{
  if(press && Math.hypot(event.clientX-press.x,event.clientY-press.y)>6) press=null;
});
front.addEventListener('pointercancel',()=>press=null);
front.addEventListener('click',event=>{
  if(press && !event.target.closest('a,button,.mix svg')) navigate('#check');
  press=null;
});
window.addEventListener('hashchange',showScreen);
window.addEventListener('pageshow',()=>requestAnimationFrame(positionScreen));
showScreen();
if(['#earnings-watch'].includes(location.hash))document.fonts?.ready.then(()=>{if(['#earnings-watch'].includes(location.hash))positionScreen()});
if(originCard && current===front && !reduceMotion.matches){
  const rect=front.getBoundingClientRect();
  const dx=originCard.left+originCard.width/2-rect.left-rect.width/2;
  const dy=originCard.top+originCard.height/2-rect.top-rect.height/2;
  front.animate([
    {transform:`translate(${dx}px,${dy}px) scale(${originCard.width/rect.width},${originCard.height/rect.height})`},
    {transform:'none'}
  ],{duration:300,easing:'cubic-bezier(.14,.85,.22,1)'});
}

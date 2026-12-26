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
  const showRole=ingredients.length<=3 || !!entry?.parts[index].role;
  document.querySelector('.ingredients').insertAdjacentHTML('afterbegin',
    `<button type="button" data-layer="${index}" aria-haspopup="dialog" aria-controls="layerNote"><small>${showRole?flavor:""}${share==null?'':(showRole?' · ':'')+percent(index)}</small><b>${name}</b>${detail?'<small>'+detail+'</small>':''}</button>`);
}

document.querySelector('#surface').setAttribute('fill',ingredients.at(-1)[2]);
document.querySelector('.ingredients').style.gridTemplateRows='repeat('+ingredients.length+',1fr)';
const home=document.querySelector('#home');
const homeView=new URLSearchParams(location.search).get('from')==='following'?'following':'learn';
home.href=(english?'./en/index.html#':'./index.html#')+homeView;
if(homeView==='following')home.setAttribute('aria-label',english?'Back to following':'返回我关注的');
const front=document.querySelector('#taste');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let originCard;
try{
  const saved=JSON.parse(sessionStorage.getItem('brew-origin'));
  sessionStorage.removeItem('brew-origin');
  if(homeView!=='following' && saved && Date.now()-saved.time<30000 && saved.target===location.href && new URL(saved.url).origin===location.origin){
    originCard=saved;
    home.href=saved.url;
    // Record only geometry, including when the browser's Back gesture is used.
    window.addEventListener('pagehide',()=>{
      const {url,target,top}=saved;
      try{
        sessionStorage.setItem('brew-return',JSON.stringify({url,target,top,time:Date.now()}));
      }catch{}
    });
    home.onclick=event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      history.back();
    };
  }
}catch{}
const detailAnchors=['#price','#check','#earnings-watch'];
detailAnchors.push('#payback');
function positionScreen(){
  if(location.hash==='#taste')return window.scrollTo(0,0);
  if(!detailAnchors.includes(location.hash))return;
  const target=document.querySelector(location.hash);
  if(!target)return;
  const header=document.querySelector('main > header');
  window.scrollTo(0,Math.max(0,window.scrollY+target.getBoundingClientRect().top-header.offsetHeight-12));
}
document.querySelector('[data-earnings-link]')?.addEventListener('click',event=>{
  if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  event.preventDefault();
  history.replaceState(history.state,'','#earnings-watch');
  positionScreen();
  document.querySelector('#earnings-watch')?.focus({preventScroll:true});
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.card-lesson'))return;
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  history.replaceState({...history.state,lessonScroll:window.scrollY},'');
});
window.addEventListener('hashchange',positionScreen);
const lessonScroll=history.state?.lessonScroll;
const returningFromLesson=Number.isFinite(lessonScroll) && performance.getEntriesByType('navigation')[0]?.type==='back_forward';
const positionInitialScreen=()=>returningFromLesson?window.scrollTo(0,lessonScroll):positionScreen();
positionInitialScreen();
if(returningFromLesson||detailAnchors.includes(location.hash))document.fonts?.ready.then(positionInitialScreen);
if(originCard && !detailAnchors.includes(location.hash) && !reduceMotion.matches && front.animate){
  const face=front.querySelector('article');
  const rect=face.getBoundingClientRect();
  // Start the flip at the visible preview, even on a fast cached navigation.
  let start=originCard;
  if(pendingCup?.isConnected){
    start=pendingCup.getBoundingClientRect();
    pendingCup.getAnimations().forEach(animation=>animation.cancel());
    pendingCup.style.transform='none';
  }
  // Both layers follow the same path. Only their angle and opacity differ.
  const timing={duration:320,easing:'cubic-bezier(.28,.34,.48,1)'};
  function frames(box,outgoing){
    return [0,.36,.54,1].map((t,i)=>{
      const width=start.width+(rect.width-start.width)*t;
      const height=start.height+(rect.height-start.height)*t;
      const x=start.left+(rect.left-start.left)*t-box.left+(width-box.width)/2;
      const y=start.top+(rect.top-start.top)*t-box.top+(height-box.height)/2;
      const angle=outgoing?[0,-16,-22,-22][i]:[22,16,10,0][i];
      // Keep the visible edges aligned as the two rotating faces overlap.
      const faceWidth=width/Math.cos(angle*Math.PI/180);
      return {
        offset:t,opacity:outgoing?[1,1,0,0][i]:pendingCup?[0,1,1,1][i]:1,
        transform:`translate3d(${x}px,${y}px,0) perspective(1200px) rotateY(${angle}deg) scale(${faceWidth/box.width},${height/box.height})`
      };
    });
  }
  if(pendingCup){
    const turn=pendingCup.animate(frames(originCard,true),{...timing,fill:'forwards'});
    turn.onfinish=()=>pendingCup.remove();
  }
  face.animate(frames(rect,false),timing);
  document.querySelector('#check').animate([{opacity:0},{opacity:1}],{duration:195,delay:120,fill:'backwards'});
}else{
  pendingCup?.remove();
}

detailValuationReady.then(()=>{
  renderDetailValuation();
  if(returningFromLesson || ['#payback','#earnings-watch'].includes(location.hash))positionInitialScreen();
}).catch(error=>console.error('Could not render valuation',error));

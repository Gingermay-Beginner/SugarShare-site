const companyTags = {
  popmart: ['潮玩造星厂|盲盒生意|爆款驱动','Toy star maker|Blind boxes|Hit-driven'],
  mxbc: ['平价茶饮|加盟网络|原料供应商','Budget tea|Franchise chain|Supply network'],
  laopu: ['古法金饰|品牌溢价|金价敏感','Gold jewelry|Premium brand|Gold exposure'],
  tencent: ['社交巨头|游戏大厂|广告平台','Social giant|Game publisher|Ad platform'],
  xiaomi: ['手机起家|智能家居|电车新军','Smartphones|Smart homes|EV newcomer'],
  meituan: ['外卖平台|本地生活|配送网络','Food delivery|Local services|Courier network'],
  mt: ['高端白酒|品牌溢价|宴请消费','Premium spirits|Brand power|Banquet demand'],
  dfe: ['智能电表|电网设备|招标驱动','Smart meters|Grid hardware|Tender-driven'],
  guomai: ['民办高校|学费收入|物联网','Private college|Tuition income|IoT services'],
  spcx: ['火箭发射|卫星上网|重资产','Rocket launches|Satellite internet|Asset-heavy'],
  mo: ['烟草巨头|品牌定价|监管敏感','Tobacco giant|Pricing power|Regulated'],
};
function companyLabels(id){
  const lang=Number(document.documentElement.lang==='en');
  const tags=(menu29[id] ?? brews[id])?.tags;
  return tags ? tags[lang].split(' · ') : companyTags[id][lang].split('|');
}
function detailTags(id, className='tag'){
  return companyLabels(id).map(label=>`<span class="${className}">${label}</span>`).join('');
}
function homeTags(id){
  const names=(menu29[id] ?? brews[id]).nickname;
  const name=names[Number(document.documentElement.lang==='en')];
  return `<span class="drink-name">${name}</span><div class="flavor-tags">${detailTags(id,'flavor-tag')}</div>`;
}

function brewLink(id,count=0){
  const en=document.documentElement.lang==='en';
  const prefix=en?'../':'./';
  if(id!=='nvda'&&!Object.hasOwn(brews,id))return '';
  const path=id==='nvda'?'nvda-b.html?':'brew.html?id='+id+'&';
  return prefix+path+'pearls='+count+(en?'&lang=en':'')+'#taste';
}
// Keep the cup visible during document navigation and asynchronous data loading.
function cupPreview(card){
  const svg=card.querySelector('.cupsvg');
  if(!svg)return;
  const copy=svg.cloneNode(true);
  const shapes=svg.querySelectorAll('path,circle,rect,ellipse,line,polyline,polygon');
  copy.querySelectorAll('path,circle,rect,ellipse,line,polyline,polygon').forEach((shape,i)=>{
    const style=getComputedStyle(shapes[i]);
    shape.style.fill=style.fill;
    shape.style.stroke=style.stroke;
  });
  return new XMLSerializer().serializeToString(copy);
}
function showCupPreview(){
  if(!document.documentElement.hasAttribute('data-company-detail') ||
     matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let saved;
  try{saved=JSON.parse(sessionStorage.getItem('brew-origin'))}catch{return}
  if(!saved?.preview || saved.target!==location.href || Date.now()-saved.time>30000)return;
  return animateCupPreview(saved);
}
const cupZoomMs=180;
let openingCup=false;
function cupZoomTarget({left,top,width,height},continued=false){
  const scale=Math.min(continued?2.2:1.46,(innerWidth-48)/width,(innerHeight-32)/height);
  const progress=continued?1:.9;
  const dx=(innerWidth/2-left-width/2)*progress;
  const dy=(innerHeight/2-top-height/2)*progress;
  return `translate3d(${dx}px,${dy}px,0) scale(${scale})`;
}
// Keep moving during navigation. Both documents use the same handoff time.
function continueCupZoom(element,saved){
  // Leave room to keep growing on a cold navigation. The real face interrupts this immediately.
  const duration=1500;
  const elapsed=Math.max(0,Date.now()-saved.handoff);
  if(!Number.isFinite(elapsed) || elapsed>=duration)return;
  return element.animate([{transform:cupZoomTarget(saved)},{transform:cupZoomTarget(saved,true)}],
    {duration,delay:-elapsed,easing:'cubic-bezier(.15,.83,.31,.87)',fill:'forwards'});
}
function animateCupPreview(saved){
  const {left,top,width,height}=saved;
  const preview=document.createElement('div');
  preview.setAttribute('aria-hidden','true');
  Object.assign(preview.style,{
    boxSizing:'border-box',position:'fixed',pointerEvents:'none',zIndex:'20',display:'grid',placeItems:'center',
    left:left+'px',top:top+'px',width:width+'px',height:height+'px',
    background:'#f8fbf5',border:'1px solid #e8ebe6',borderRadius:'12px'
  });
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(saved.preview);
  image.style.cssText='width:80%;height:72%;object-fit:contain';
  preview.append(image);
  document.body.append(preview);
  preview.style.transform=cupZoomTarget(saved,true);
  continueCupZoom(preview,saved);
  const clear=()=>preview.remove();
  window.addEventListener('pagehide',clear,{once:true});
  setTimeout(clear,30000);
  return preview;
}
const pendingCup=showCupPreview();
const cupLinkSelector='a.lc[href*="nvda-b.html"],a.lc[href*="brew.html"]';
let pressedCup;
function releaseCup(){
  pressedCup?.motion.cancel();
  pressedCup=null;
}
function pressCup(event){
  if(openingCup || !event.isPrimary || event.pointerType==='mouse' || event.button!==0 ||
     event.target.closest('button,[data-home-follow]'))return;
  const card=event.target.closest(cupLinkSelector);
  if(!card?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  releaseCup();
  const tile=card.closest('.home-follow-card')||card;
  const motion=tile.animate([{transform:'scale(1)'},{transform:'scale(1.055)'}],
    {duration:85,easing:'ease-out',fill:'forwards'});
  pressedCup={card,motion};
}
function openCupCard(event){
  const card=event.target.closest(cupLinkSelector);
  if(!card || event.defaultPrevented || event.target.closest('button,[data-home-follow]') ||
     event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  if(openingCup){event.preventDefault();return}
  warmCupDocument(card);
  const start=pressedCup?.card===card?getComputedStyle(pressedCup.motion.effect.target).transform:'none';
  releaseCup();
  const {left,top,width,height}=card.getBoundingClientRect();
  const target=card.href;
  const saved={left,top,width,height,url:location.href,target,time:Date.now()};
  function remember(){
    try{sessionStorage.setItem('brew-origin',JSON.stringify(saved))}catch{}
  }
  if(!card.animate || matchMedia('(prefers-reduced-motion: reduce)').matches){remember();return}
  // Animate the existing tile first. Serializing the SVG and writing storage can wait.
  const tile=card.closest('.home-follow-card')||card;
  const zoom=tile.animate([{transform:start,zIndex:7},{transform:cupZoomTarget(saved),zIndex:7}],
    {duration:cupZoomMs,easing:'cubic-bezier(.25,.34,.62,.65)',fill:'forwards'});
  let continuation;
  event.preventDefault();
  openingCup=true;
  const reset=()=>{
    openingCup=false;
    continuation?.cancel();
    zoom.cancel();
  };
  window.addEventListener('pagehide',reset,{once:true});
  const navigate=()=>{
    if(!openingCup || location.href!==saved.url){reset();return}
    saved.handoff=Date.now();
    continuation=continueCupZoom(tile,saved);
    try{saved.preview=cupPreview(card)}catch{}
    remember();
    location.assign(target);
  };
  zoom.finished.then(navigate,navigate);
}
const drinkGroups=[
  ['日常口粮杯','Everyday Staples',['aapl','sbux','cola','mcd','cost','nke','wmt']],
  ['高能算力杯','AI & Core Tech',['nvda','msft','googl','meta','amzn','tsm','pltr','ant']],
  ['跨界特调杯','Mobility & Clean Energy',['tsla','byddy','li','nio','rivn']],
  ['多巴胺气泡杯','Social & Streaming',['nflx','dis','spot','baba','pdd']],
  ['笔笔抽成杯','Transaction Tolls',['visa','shop','pypl','coin']]
];
// Editorial homepage debuts, in Beijing calendar days. Only featured additions go here.
const featuredDebuts={ant:'2026-12-26'};
function orderDrinkGroup(ids,calendar,today=calendar?.todayISO()){
  if(!today)return ids;
  const age=date=>(Date.parse(today)-Date.parse(date))/86400000;
  const candidates=[];
  for(const id of ids){
    const debut=age(featuredDebuts[id]);
    const event=calendar.companies[id];
    const review=event?.review;
    // An estimate alone never implies that a report or its write-up is live.
    const published=age(review?.publishedOn);
    if(debut>=0 && debut<7)candidates.push({id,priority:0,days:debut});
    else if(review?.published && review.url?.startsWith('./') && published>=0 && published<3)
      candidates.push({id,priority:1,days:published});
    else if(calendar.isPreheat(id,today))
      candidates.push({id,priority:2,days:Math.max(0,-age(event.start))});
  }
  const first=candidates.sort((a,b)=>a.priority-b.priority || a.days-b.days)
    .slice(0,2).map(item=>item.id);
  return first.concat(ids.filter(id=>!first.includes(id)));
}
function returnCupCard(grid){
  let saved;
  try{
    saved=JSON.parse(sessionStorage.getItem('brew-return'));
    if(!saved)return false;
    sessionStorage.removeItem('brew-return');
  }catch{return false}
  if(saved.url!==location.href || Date.now()-saved.time>8000)return false;
  const link=Array.from(grid.querySelectorAll('a.lc')).find(a=>a.href===saved.target);
  if(!link)return false;
  const card=link.closest('.home-follow-card')||link;
  const delta=card.getBoundingClientRect().top-saved.top;
  if(Math.abs(delta)>1)window.scrollTo({top:window.scrollY+delta,behavior:'instant'});
  if(!card.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return true;
  const rect=card.getBoundingClientRect();
  const dx=(innerWidth/2-rect.left-rect.width/2)*.68;
  const dy=(innerHeight/2-rect.top-rect.height/2)*.6;
  const zoom=Math.min(1.55,(innerWidth-24)/rect.width);
  const frame=(t,angle)=>({
    transform:`translate3d(${dx*t}px,${dy*t}px,0) perspective(1200px) rotateY(${angle}deg) scale(${1+(zoom-1)*t})`,
    zIndex:5
  });
  card.animate([frame(1,0),{...frame(.58,24),offset:.42},frame(0,0)],
    {duration:280,easing:'cubic-bezier(.24,.06,.26,1)'});
  return true;
}
// Warm only shared, versioned presentation assets. Financial data stays fresh.
const warmedCups=new Set();
function canWarmDetail(){
  return typeof navigator!=='undefined' && !navigator.connection?.saveData &&
    !/2g/.test(navigator.connection?.effectiveType) && /^https?:$/.test(location.protocol);
}
// Warm only HTML for tiles that settle in view. Never execute code or request valuations here.
function warmCupDocument(card){
  if(!canWarmDetail())return;
  const url=new URL(card.href);
  url.hash='';
  if(url.origin!==location.origin || warmedCups.has(url.href))return;
  warmedCups.add(url.href);
  fetch(url,{mode:'same-origin',priority:'low'}).then(response=>{
    if(!response.ok)throw Error('Detail unavailable');
    return response.arrayBuffer();
  }).catch(()=>warmedCups.delete(url.href));
}
function watchVisibleCups(grid,signal){
  if(!canWarmDetail() || !window.IntersectionObserver)return;
  const waiting=new Map();
  const observer=new IntersectionObserver(entries=>{
    for(const {target,intersectionRatio} of entries){
      clearTimeout(waiting.get(target));
      waiting.delete(target);
      if(intersectionRatio<.5)continue;
      waiting.set(target,setTimeout(()=>{
        waiting.delete(target);
        if(!signal.aborted && !document.hidden)warmCupDocument(target);
        observer.unobserve(target);
      },250));
    }
  },{threshold:.5});
  grid.querySelectorAll(cupLinkSelector).forEach(card=>observer.observe(card));
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    waiting.forEach(timer=>clearTimeout(timer));
  },{once:true});
}
let detailWarmed=false;
function warmDetailAssets(){
  if(detailWarmed || !canWarmDetail())return;
  detailWarmed=true;
  const base=new URL(brewLink('aapl'),document.baseURI);
  for(const file of ['brew.css?v=signals420','earnings-type.css?v=thin170','receipt.css?v=receipt351',
    'brew-page.js?v=fast399','brew-front.js?v=fast288','ingredient-notes.js?v=claude337','nvda-cup.js?v=turn260']){
    const link=document.createElement('link');
    link.rel='prefetch';
    link.href=new URL(file,base).href;
    link.as=file.includes('.css?')?'style':'script';
    document.head.append(link);
  }
}
let menuEvents;
function renderDrinkMenu(container,renderCard){
  menuEvents?.abort();
  menuEvents=new AbortController();
  const {signal}=menuEvents;
  container.addEventListener('pointerdown',pressCup,{passive:true,signal});
  window.addEventListener('pointercancel',releaseCup,{passive:true,signal});
  window.addEventListener('pointerup',()=>{
    const press=pressedCup;
    if(press)setTimeout(()=>{if(pressedCup===press)releaseCup()},100);
  },{passive:true,signal});
  window.addEventListener('pagehide',releaseCup,{signal});
  signal.addEventListener('abort',releaseCup);
  const menuTop=()=>sidebar.getBoundingClientRect().top;
  const en=document.documentElement.lang==='en';
  const rail=document.createElement('div');
  rail.className='drink-rail';
  rail.setAttribute('role','group');
  rail.setAttribute('aria-label',en?'Drink categories':'饮品分类');
  const grid=document.createElement('div');
  const sections=[];
  grid.id='drink-list';
  grid.setAttribute('role','region');
  const today=window.SugarEarnings?.todayISO();
  const buttons=drinkGroups.map((group,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.id='drink-group-'+index;
    const section=document.createElement('div');
    section.className='drink-section';
    section.id='drink-section-'+index;
    section.setAttribute('role','region');
    section.setAttribute('aria-labelledby',button.id);
    button.setAttribute('aria-controls',section.id);
    if(index){
      const title=document.createElement('h2');
      title.textContent=group[Number(en)];
      section.append(title);
    }
    const cards=document.createElement('div');
    cards.className='list-grid';
    cards.innerHTML=orderDrinkGroup(group[2].filter(id=>brews[id]),window.SugarEarnings,today).map(id=>window.SugarFollow?SugarFollow.homeCard(id,renderCard(id),en):renderCard(id)).join('');
    section.append(cards);
    sections.push(section);
    grid.append(section);
    const label=document.createElement('span');
    label.textContent=group[Number(en)];
    button.append(label);
    button.onclick=()=>jump(index);
    rail.append(button);
    return button;
  });
  let current=-1;
  // Feed scrolling only updates the highlight. The category rail scrolls independently.
  function select(index){
    if(current===index)return;
    current=index;
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    try{sessionStorage.setItem('drink-group',String(index))}catch{}
  }
  function jump(index){
    const y=sections[index].getBoundingClientRect().top-menuTop();
    window.scrollTo({top:index?window.scrollY+y:0,behavior:'instant'});
    select(index);
  }
  function sync(){
    if(signal.aborted||!grid.getClientRects().length)return;
    const line=menuTop()+Math.min(160,innerHeight*.22);
    let index=0;
    while(index+1<sections.length&&sections[index+1].getBoundingClientRect().top<=line)index++;
    select(index);
  }
  let saved=0;
  try{saved=Number(sessionStorage.getItem('drink-group'))}catch{}
  const sidebar=document.createElement('div');
  sidebar.className='drink-sidebar';
  sidebar.append(document.getElementById('toggleSearch'),rail);
  container.replaceChildren(sidebar,grid);
  enableMenuTilt(grid,signal,en);
  const warm=()=>{warmDetailAssets();watchVisibleCups(grid,signal)};
  if(document.readyState==='complete')warm();
  else window.addEventListener('load',warm,{once:true,signal});
  const nav=document.querySelector('.bottom');
  const resize=new ResizeObserver(()=>{
    sidebar.style.setProperty('--nav-height',nav.offsetHeight+'px');
    if(!rail.clientHeight)return;
    const count=Math.max(1,Math.min(buttons.length,Math.floor((rail.clientHeight+3)/(en?120:108))));
    rail.style.setProperty('--visible',count);
    sync();
  });
  resize.observe(nav);
  resize.observe(rail);
  signal.addEventListener('abort',()=>resize.disconnect());
  requestAnimationFrame(()=>{
    if(signal.aborted||!grid.getClientRects().length)return;
    if(!returnCupCard(grid)&&!window.scrollY&&saved&&sections[saved])jump(saved);
    sync();
    window.addEventListener('scroll',sync,{passive:true,signal});
    window.addEventListener('pageshow',()=>requestAnimationFrame(()=>{
      if(signal.aborted||!grid.getClientRects().length)return;
      returnCupCard(grid);
      sync();
    }),{signal});
  });
}
function brewOnlyCard(id,cupSVG,growth){
  const en=document.documentElement.lang==='en';
  const card=brews[id];
  const name=card.name.split('|')[Number(en)];
  return `<a class="lc lc-${id}" href="${brewLink(id,growth.count)}"><div class="lc-top"><div><b>${name}</b><br><span class="tag">${en?'US':'美股'} · ${card.ticker}</span></div></div>
    ${cupSVG(id,108,{uniformSize:true,full:true,hideRiskBadge:true,recipeOnly:{name,growth}})}${homeTags(id)}</a>`;
}

function addMenuSearch(pool,en){
  for(const [id,entry] of Object.entries(menu29)){
    const existing=pool.find(item=>item.id===id);
    if(existing){
      existing.keys+=' '+entry.name.join(' ')+' '+entry.ticker+' '+(entry.aliases??[]).join(' ');
      continue;
    }
    pool.push({id,name:entry.name[Number(en)],mkt:(en?'US':'美股')+' · '+entry.ticker,
      keys:entry.name.join(' ')+' '+entry.ticker+' '+id,does:entry.pitch[Number(en)],seen:''});
  }
}
// Lucide icons, see LICENSE-lucide.txt
const searchGlyph=`<svg aria-hidden="true" class="s-ic" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>`;
const closeGlyph=`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg>`;
const nextGlyph=`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6" /> </svg>`;
const addGlyph=`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg>`;

// Move the selection as one unit so long names never cross the add button.
function animateCompareSelection(render){
  const slots=document.getElementById('compareOptions');
  const action=document.getElementById('compareJump');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || !slots.offsetWidth)return render();
  const center=()=>slots.getBoundingClientRect().left+slots.offsetWidth/2;
  const before=center();
  const wasHidden=action.hidden;
  slots.getAnimations().forEach(animation=>animation.cancel());
  render();
  const timing={duration:260,easing:'cubic-bezier(.2,.75,.3,1)'};
  const offset=before-center();
  if(offset)slots.animate([{transform:'translateX('+offset+'px)'},{transform:'translateX(0)'}],timing);
  if(wasHidden&&!action.hidden)action.animate([{opacity:0,transform:'translateX('+offset+'px)'},{opacity:1,transform:'translateX(0)'}],timing);
}

let motionIntroSeen=false;
const nativeMotion=window.location?.protocol==='capacitor:' || window.Capacitor?.isNativePlatform?.()===true;
const motionIntroKey=nativeMotion?'sugarshare-motion-choice-v2':'sugarshare-motion-intro-v1';
const motionRecoveryKey='sugarshare-motion-recovery-v1';
function readMotionFlag(key){
  try{if(localStorage.getItem(key)==='1')return true}catch{}
  try{
    if(sessionStorage.getItem(key)==='1'){
      saveMotionFlag(key,true);
      return true;
    }
  }catch{}
  return false;
}
function saveMotionFlag(key,value){
  try{
    if(value)localStorage.setItem(key,'1');
    else localStorage.removeItem(key);
  }catch{
    try{if(value)sessionStorage.setItem(key,'1')}catch{}
    if(value)return;
  }
  try{sessionStorage.removeItem(key)}catch{}
}
function offerMenuMotion(signal,en,onEnable,key=motionIntroKey){
  if(motionIntroSeen || readMotionFlag(key))return false;
  const dialog=document.createElement('dialog');
  if(!dialog.showModal||document.querySelector('dialog[open]'))return;
  const recovering=key===motionRecoveryKey;
  dialog.id='motion-intro';
  dialog.setAttribute('aria-labelledby','motion-title');
  dialog.setAttribute('aria-describedby','motion-copy');
  dialog.innerHTML=`<button type="button" class="dialog-close" aria-label="${en?'Close':'关闭'}"></button>
    <div class="motion-mark" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><g transform="rotate(24 12 12)"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></g><path d="M3 10q0-5 5-7M21 14q0 5-5 7"/></svg></div>
    <h2 id="motion-title" tabindex="-1" autofocus>${recovering?(en?'Resume tilt effects?':'恢复倾斜动效？'):(en?'Make your tea move?':'晃一晃，珍珠跳起来！')}</h2>
    <p id="motion-copy">${recovering?(en?'No motion detected. Tap Enable motion to try again.':'暂未检测到手机动作，点「开启」重试。'):(en?'Allow motion access to see the tea and pearls sway when you tilt your phone.':'允许访问手机的动作与方向。')}</p>
    <div><button type="button">${en?'Not now':'暂不'}</button>
    <button type="button" class="enable">${en?'Enable motion':'开启'}</button></div>`;
  document.body.append(dialog);
  const dismiss=(enable=false)=>{
    // On iOS the page may be replaced during launch. Only a choice counts.
    if(nativeMotion){
      motionIntroSeen=true;
      saveMotionFlag(motionIntroKey,true);
      if(recovering)saveMotionFlag(motionRecoveryKey,!enable);
    }
    dialog.close();
    dialog.remove();
  };
  dialog.oncancel=event=>{event.preventDefault();dismiss()};
  dialog.querySelectorAll('button:not(.enable)').forEach(item=>item.onclick=()=>dismiss());
  dialog.querySelector('.enable').onclick=()=>{
    dismiss(true);
    // Keep the native request in this same tap, before any asynchronous work.
    return onEnable();
  };
  signal.addEventListener('abort',()=>dialog.remove(),{once:true});
  dialog.showModal();
  if(!nativeMotion){
    motionIntroSeen=true;
    saveMotionFlag(key,true);
  }
  return true;
}

// Roll toward the low wall. Stagger a crowded row instead of clipping its edge.
function pearlRoller(group,detail=false){
  const balls=Array.from(group.querySelectorAll('circle'),node=>({
    node,x:Number(node.getAttribute('cx')),y:Number(node.getAttribute('cy'))
  }));
  const row=Math.min(4,balls.length);
  const wall=detail?23:19, floor=detail?155:157, gap=detail?10.6:9.6;
  return (roll,pitch)=>{
    const side=Math.sign(roll), amount=Math.min(1,Math.abs(roll)*1.35);
    balls.forEach(({node,x,y},i)=>{
      const rank=side>0?row-1-i:i;
      const upper=i>=row||rank===3;
      const slot=i>=row ? .5 : rank===3 ? 2.5 : rank;
      const dx=(60+side*(wall-slot*gap)-x)*amount;
      const lift=upper ? 4*amount*(1-amount)*4 : 0;
      const dy=(floor-(upper?gap:0)-y)*amount-lift-Math.max(-.35,pitch)*2.8;
      node.setAttribute('transform',`translate(${dx} ${dy})`);
    });
  };
}

// One sensor and one settling animation for the visible menu cups.
// A saved grant only lets us try listening. The OS still controls sensor access.
const motionKey='sugarshare-motion-granted';
let motionMemory=false;
function hasMotionGrant(){
  return motionMemory || readMotionFlag(motionKey);
}
async function requestCupMotion(){
  let granted=false;
  try{granted=await window.DeviceOrientationEvent.requestPermission()==='granted'}catch{}
  motionMemory=granted;
  saveMotionFlag(motionKey,granted);
  return granted;
}
const motionOffKey='sugarshare-motion-off';
function motionEnabled(){
  const sensor=window.DeviceOrientationEvent;
  return !!sensor && !readMotionFlag(motionOffKey) && (!sensor.requestPermission || hasMotionGrant());
}
// Pass the offset only to the language-switch navigation, even if storage is blocked.
function switchLanguage(link){
  try{localStorage.setItem('sugarshare-lang',link.dataset.lang)}catch{}
  const target=new URL(link.href);
  target.hash='know';
  target.searchParams.set('langScroll',Math.max(0,window.scrollY));
  link.href=target.href;
}
function takeLanguageScroll(){
  const url=new URL(location.href);
  if(!url.searchParams.has('langScroll'))return 0;
  const y=Number(url.searchParams.get('langScroll'));
  url.searchParams.delete('langScroll');
  history.replaceState(history.state,'',url.href);
  return url.hash==='#know' && Number.isFinite(y) && y>0 ? y : 0;
}
function setupPreferences(){
  const toggle=document.getElementById('tilt-setting');
  const hint=document.getElementById('tilt-hint');
  const intro=hint.textContent;
  const cup=document.querySelector('.more-brand .brand-cup');
  let inView=false,origin;
  function tiltBrand(e){
    if(!Number.isFinite(e.gamma) || !Number.isFinite(e.beta))return;
    origin??={x:e.gamma,y:e.beta};
    const clamp=n=>Math.max(-1,Math.min(1,n));
    cup.setAttribute('transform',`translate(0 ${-3*clamp((e.beta-origin.y)/22)}) rotate(${10*clamp((e.gamma-origin.x)/18)} 58 60)`);
  }
  function syncBrand(){
    if(!cup)return;
    if(inView && !document.hidden && toggle.getAttribute('aria-checked')==='true'){
      window.addEventListener('deviceorientation',tiltBrand);
    }else{
      window.removeEventListener('deviceorientation',tiltBrand);
      origin=null;
      cup.removeAttribute('transform');
    }
  }
  if(cup && window.IntersectionObserver){
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncBrand()}).observe(cup.ownerSVGElement);
    document.addEventListener('visibilitychange',syncBrand);
  }
  const en=document.documentElement.lang==='en';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // The preference survives reloads. Live orientation belongs to this foreground session.
  let live=false,waiting=false,requesting=false,timer;
  const supported=()=>window.isSecureContext && window.DeviceOrientationEvent && window.IntersectionObserver;
  function refresh(){
    const unavailable=!supported();
    toggle.disabled=!!(unavailable || reduced.matches || requesting);
    toggle.setAttribute('aria-checked',String(!toggle.disabled && live && motionEnabled()));
    syncBrand();
    hint.textContent=unavailable ? (en?'Motion is unavailable on this device.':'当前设备或浏览器不支持动效。') :
      reduced.matches ? (en?'Reduce Motion is on in system settings.':'系统已开启「减少动态效果」。') :
      waiting ? (en?'Checking motion…':'正在检测手机动效…') :
      !live && motionEnabled() ? (en?'Tap to enable motion.':'需要点按启用') : intro;
  }
  function received(e){
    if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma)||document.hidden||!motionEnabled())return;
    live=true;
    waiting=false;
    clearTimeout(timer);
    window.removeEventListener('deviceorientation',received);
    refresh();
  }
  function probe(){
    clearTimeout(timer);
    window.removeEventListener('deviceorientation',received);
    live=waiting=false;
    if(!document.hidden && supported() && !reduced.matches && motionEnabled()){
      waiting=true;
      window.addEventListener('deviceorientation',received);
      // Keep listening after timeout so a late first sample restores motion automatically.
      timer=setTimeout(()=>{waiting=false;refresh()},1800);
    }
    refresh();
  }
  toggle.onclick=async()=>{
    if(requesting)return;
    const enable=!live;
    requesting=true;
    toggle.disabled=true;
    saveMotionFlag(motionIntroKey,true);
    motionIntroSeen=true;
    if(enable && window.DeviceOrientationEvent.requestPermission && !await requestCupMotion()){
      requesting=false;
      window.dispatchEvent(new Event('cup-motion-change'));
      hint.textContent=en?'Allow motion access in your device settings and try again.':'请在设备设置中允许动作与方向访问后重试。';
      return;
    }
    requesting=false;
    if(nativeMotion && enable)saveMotionFlag(motionRecoveryKey,false);
    saveMotionFlag(motionOffKey,!enable);
    window.dispatchEvent(new Event('cup-motion-change'));
  };
  reduced.addEventListener('change',probe);
  document.addEventListener('visibilitychange',probe);
  window.addEventListener('pageshow',probe);
  window.addEventListener('cup-motion-change',probe);
  probe();
  return refresh;
}
function enableMenuTilt(grid,signal,en){
  const sensor=window.DeviceOrientationEvent;
  const available=!!(window.isSecureContext && sensor && window.IntersectionObserver);
  if(!available)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const visible=new Set();
  let neutral=null,frame=0,x=0,z=0,liquid=0,velocity=0,lastTick=0,rollOffset=0,goalX=0,goalZ=0;
  function prompt(key){
    if(signal.aborted || document.hidden || reduced.matches || readMotionFlag(motionOffKey))return;
    return offerMenuMotion(signal,en,async()=>{
      const allowed=!sensor.requestPermission || await requestCupMotion();
      if(signal.aborted)return;
      if(!allowed)return toast(en?'Allow motion access in settings.':'请在设置中允许动作感应。');
      window.dispatchEvent(new Event('cup-motion-change'));
      toast(en?'Tilt your phone to try it.':'试试倾斜手机。');
    },key);
  }
  if(nativeMotion && !reduced.matches && !readMotionFlag(motionOffKey)){
    // A previous WebView grant may not survive a cold launch. Check real samples first.
    const recovery=hasMotionGrant();
    const key=recovery?motionRecoveryKey:motionIntroKey;
    if(!motionIntroSeen && !readMotionFlag(key)){
      let pending;
      function stop(){
        clearTimeout(pending);
        window.removeEventListener('deviceorientation',sample);
        document.removeEventListener('visibilitychange',begin);
      }
      function sample(e){
        if(!document.hidden && Number.isFinite(e.beta) && Number.isFinite(e.gamma))stop();
      }
      function begin(){
        clearTimeout(pending);
        if(document.hidden)return;
        if(motionIntroSeen || readMotionFlag(motionOffKey)){stop();return}
        if(!recovery && sensor.requestPermission){stop();prompt(key);return}
        window.addEventListener('deviceorientation',sample);
        pending=setTimeout(()=>{stop();prompt(key)},1800);
      }
      signal.addEventListener('abort',stop,{once:true});
      document.addEventListener('visibilitychange',begin);
      begin();
    }
  }else if(!nativeMotion && !motionEnabled()){
    prompt(motionIntroKey);
  }
  // Both moving groups stay clipped inside the fixed outline and rim.
  const cups=Array.from(grid.querySelectorAll('.menu-cup'),body=>({
    drink:body.querySelector('.menu-liquid'),pearls:pearlRoller(body.querySelector('.menu-pearls'))
  }));
  function paint({drink,pearls}){
    const slope=-.25*limit(liquid);
    drink.setAttribute('transform',`matrix(1 ${slope} 0 1 0 ${2.5*z-60*slope})`);
    pearls(rollOffset,z);
  }
  function tick(now){
    // Damped surface motion with short steps for both 60 and 120 Hz displays.
    const dt=lastTick?Math.min((now-lastTick)/1000,.05):1/60;
    lastTick=now;
    const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps;
    for(let i=0;i<steps;i++){
      x+=(goalX-x)*(1-Math.exp(-32*h));
      z+=(goalZ-z)*(1-Math.exp(-14*h));
      velocity+=((x-liquid)*324-19*velocity)*h;
      liquid+=velocity*h;
      rollOffset+=(limit(liquid)-rollOffset)*(1-Math.exp(-8*h));
    }
    const moving=Math.abs(goalX-x)+Math.abs(goalZ-z)+Math.abs(x-liquid)+Math.abs(velocity)/18+Math.abs(limit(liquid)-rollOffset)>.002;
    if(!moving){
      x=liquid=rollOffset=goalX;
      z=goalZ;
      velocity=lastTick=0;
    }
    visible.forEach(paint);
    frame=moving?requestAnimationFrame(tick):0;
  }
  const limit=n=>Math.max(-1,Math.min(1,n));
  function orient(e){
    if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
    const rotation=screen.orientation?.angle??window.orientation??0;
    const a=rotation*Math.PI/180;
    const roll=e.gamma*Math.cos(a)+e.beta*Math.sin(a);
    const pitch=e.beta*Math.cos(a)-e.gamma*Math.sin(a);
    if(neutral?.rotation!==rotation)neutral={rotation,roll,pitch};
    const nextX=limit((roll-neutral.roll)/18),nextZ=limit((pitch-neutral.pitch)/22);
    if(Math.hypot(nextX-goalX,nextZ-goalZ)<.025)return;
    goalX=nextX;goalZ=nextZ;
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function shake(e){
    const a=e.acceleration;
    if(!a)return;
    const angle=(screen.orientation?.angle??window.orientation??0)*Math.PI/180;
    const lateral=(a.x??0)*Math.cos(angle)+(a.y??0)*Math.sin(angle);
    if(!Number.isFinite(lateral)||Math.abs(lateral)<.9)return;
    velocity=-14*limit(lateral/6);
    rollOffset=limit(rollOffset-.25*limit(lateral/6));
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function sync(){
    window.removeEventListener('devicemotion',shake);
    window.removeEventListener('deviceorientation',orient);
    if(!signal.aborted && motionEnabled() && !document.hidden && !reduced.matches && visible.size){
      window.addEventListener('deviceorientation',orient);
      window.addEventListener('devicemotion',shake);
    }else{
      cancelAnimationFrame(frame);
      frame=x=z=liquid=velocity=lastTick=rollOffset=goalX=goalZ=0;
      neutral=null;
      visible.forEach(paint);
    }
  }
  const items=new Map(cups.map(c=>[c.drink.ownerSVGElement,c]));
  const observer=new IntersectionObserver(entries=>{
    if(signal.aborted)return;
    for(const entry of entries){
      const c=items.get(entry.target);
      if(entry.isIntersecting){visible.add(c);paint(c)}
      else visible.delete(c);
    }
    sync();
  });
  items.forEach((_,svg)=>observer.observe(svg));
  window.addEventListener('cup-motion-change',sync,{signal});
  window.addEventListener('pageshow',sync,{signal});
  document.addEventListener('visibilitychange',sync,{signal});
  reduced.addEventListener('change',sync,{signal});
  signal.addEventListener('abort',()=>{observer.disconnect();sync()},{once:true});
}

function showSearchDialog(panel){
  const viewport=window.visualViewport;
  if(viewport){
    const fit=()=>{
      panel.style.setProperty('--search-height',viewport.height+'px');
      panel.style.setProperty('--search-offset',viewport.offsetTop+'px');
    };
    fit();
    viewport.addEventListener('resize',fit);
    viewport.addEventListener('scroll',fit);
    panel.addEventListener('close',()=>{
      viewport.removeEventListener('resize',fit);
      viewport.removeEventListener('scroll',fit);
    },{once:true});
  }
  panel.showModal();
}

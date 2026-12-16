const companyTags = {
  wmt: ['零售巨头|薄利多销|供应链高手','Retail giant|Thin margins|Supply chain scale'],
  tsm: ['晶圆代工龙头|先进制程|重资产','Chip foundry|Advanced nodes|Capital intensive'],
  pltr: ['数据分析平台|政府大单|AI 高预期','Data analytics|Public contracts|High AI hopes'],
  li: ['家庭 SUV|爆款依赖|智能驾驶','Family SUVs|Hit-driven|Smart driving'],
  nio: ['高端电车|换电网络|持续亏损','Premium EVs|Battery swaps|Ongoing losses'],
  rivn: ['电动皮卡|量产爬坡|现金消耗大','Electric trucks|Scaling up|High cash burn'],
  spot: ['音乐流媒体|会员订阅|版权成本高','Music streaming|Subscriptions|Costly royalties'],
  baba: ['电商平台|云计算|出海扩张','E-commerce|Cloud computing|Global expansion'],
  pdd: ['低价电商|商家推广|跨境生意','Value shopping|Merchant ads|Cross-border sales'],
  pypl: ['数字钱包|交易抽成|竞争激烈','Digital wallet|Transaction fees|Fierce rivalry'],
  coin: ['加密交易平台|手续费生意|强周期','Crypto exchange|Trading fees|Highly cyclical'],
  nflx: ["追剧订阅杯|会员续费|广告变现","Streaming|Subscriptions|Ad sales"],
  visa: ["过路费杯|支付网络|轻资产","Payment tolls|Card network|Asset-light"],
  nvda: ['AI 算力军火商|高爆发成长|高波动','AI chip supplier|Rapid growth|High volatility'],
  aapl: ['生态霸主|现金奶牛|高用户黏性','Ecosystem leader|Cash cow|Loyal users'],
  msft: ['企业软件收租人|现金奶牛|AI 重仓玩家','Software rent collector|Cash cow|Big AI bets'],
  googl: ['互联网广告巨头|流量收割机|AI 转型中','Online ad giant|Traffic magnet|AI transition'],
  amzn: ['全球电商巨头|云计算印钞机|重资产玩家','E-commerce giant|Cloud cash cow|Asset-heavy'],
  cost: ['会员制超市之王|薄利多销|高续费率','Warehouse club king|Thin margins|High renewals'],
  popmart: ['潮玩造星厂|盲盒生意|爆款驱动','Toy star maker|Blind boxes|Hit-driven'],
  mxbc: ['平价茶饮|加盟网络|原料供应商','Budget tea|Franchise chain|Supply network'],
  laopu: ['古法金饰|品牌溢价|金价敏感','Gold jewelry|Premium brand|Gold exposure'],
  tencent: ['社交巨头|游戏大厂|广告平台','Social giant|Game publisher|Ad platform'],
  xiaomi: ['手机起家|智能家居|电车新军','Smartphones|Smart homes|EV newcomer'],
  meituan: ['外卖平台|本地生活|配送网络','Food delivery|Local services|Courier network'],
  byd: ['电车大厂|自产电池|出海扩张','EV maker|Battery maker|Global expansion'],
  mt: ['高端白酒|品牌溢价|宴请消费','Premium spirits|Brand power|Banquet demand'],
  dfe: ['智能电表|电网设备|招标驱动','Smart meters|Grid hardware|Tender-driven'],
  guomai: ['民办高校|学费收入|物联网','Private college|Tuition income|IoT services'],
  meta: ['社交平台|广告生意|AI 推荐','Social networks|Ad revenue|AI feeds'],
  tsla: ['电动汽车|储能业务|自动驾驶','EVs|Energy storage|Self-driving tech'],
  ant: ['大模型|企业服务|算力投入','AI models|Enterprise AI|Compute costs'],
  spcx: ['火箭发射|卫星上网|重资产','Rocket launches|Satellite internet|Asset-heavy'],
  brkb: ['保险起家|多元经营|长期投资','Insurance roots|Conglomerate|Long-term bets'],
  mo: ['烟草巨头|品牌定价|监管敏感','Tobacco giant|Pricing power|Regulated'],
  cola: ['饮料巨头|浓缩液生意|全球分销','Beverage giant|Concentrates|Global reach'],
  mcd: ['快餐连锁|加盟收租|全球门店','Fast food|Franchise rents|Global chain'],
  sbux: ['咖啡连锁|会员体系|门店运营','Coffee chain|Loyalty program|Store operations'],
  nke: ['运动品牌|球鞋生意|明星代言','Sportswear|Sneakers|Star athletes'],
  unh: ['医疗保险|健康服务|赔付敏感','Health insurance|Care services|Claims costs'],
  dis: ['娱乐帝国|主题乐园|流媒体','Entertainment|Theme parks|Streaming']
};
function companyLabels(id){
  const tags=companyTags[id==='byddy'?'byd':id];
  return tags[Number(document.documentElement.lang==='en')].split('|');
}
function detailTags(id, className='tag'){
  return companyLabels(id).map(label=>`<span class="${className}">${label}</span>`).join('');
}
function homeTags(id){
  const names=menu28[id]?.nickname ?? ['养生草本杯','The Herbal Care Brew'];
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
const drinkGroups=[
  ['日常口粮杯','Everyday Staples',['aapl','sbux','cola','mcd','cost','nke','wmt']],
  ['高能算力杯','AI & Core Tech',['nvda','msft','googl','amzn','meta','tsm','pltr']],
  ['跨界特调杯','Mobility & Clean Energy',['tsla','byddy','li','nio','rivn']],
  ['多巴胺气泡杯','Social & Streaming',['nflx','dis','spot','baba','pdd']],
  ['笔笔抽成杯','Transaction Tolls',['visa','pypl','coin']],
  ['养生草本杯','Care & Herbal',['unh']],
  ['其他','Other',['brkb']]
];
let menuEvents;
function renderDrinkMenu(container,renderCard){
  menuEvents?.abort();
  menuEvents=new AbortController();
  const {signal}=menuEvents;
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
    cards.innerHTML=group[2].map(renderCard).join('');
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
  function reveal(button){
    const top=button.offsetTop;
    const bottom=top+button.offsetHeight;
    if(top<rail.scrollTop-1)rail.scrollTop=top;
    else if(bottom>rail.scrollTop+rail.clientHeight+1)rail.scrollTop=bottom-rail.clientHeight;
  }
  function select(index){
    if(current===index)return;
    current=index;
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    reveal(buttons[index]);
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
  enableMenuTilt(grid,sidebar,signal,en);
  const nav=document.querySelector('.bottom');
  const resize=new ResizeObserver(()=>{
    sidebar.style.setProperty('--nav-height',nav.offsetHeight+'px');
    if(!rail.clientHeight)return;
    const count=Math.max(1,Math.min(buttons.length,Math.floor((rail.clientHeight+3)/(en?120:108))));
    rail.style.setProperty('--visible',count);
    sync();
    if(current>=0)reveal(buttons[current]);
  });
  resize.observe(nav);
  resize.observe(rail);
  signal.addEventListener('abort',()=>resize.disconnect());
  requestAnimationFrame(()=>{
    if(signal.aborted||!grid.getClientRects().length)return;
    if(!window.scrollY&&saved&&sections[saved])jump(saved);
    sync();
    window.addEventListener('scroll',sync,{passive:true,signal});
    window.addEventListener('pageshow',sync,{signal});
  });
}
function brewOnlyCard(id,cupSVG){
  const en=document.documentElement.lang==='en';
  const card=brews[id];
  const name=card.name.split('|')[Number(en)];
  const label=en?'Revenue growth unavailable':'营收增速数据不足';
  return `<a class="lc" href="${brewLink(id)}"><div class="lc-top"><div><b>${name}</b><br><span class="tag">${en?'US':'美股'} · ${card.ticker}</span></div></div>
    ${cupSVG(id,108,{uniformSize:true,full:true,hideRiskBadge:true,recipeOnly:{name,growth:{count:0,label}}})}${homeTags(id)}</a>`;
}

function addMenuSearch(pool,en){
  for(const [id,entry] of Object.entries(menu28)){
    const existing=pool.find(item=>item.id===id);
    if(existing){
      existing.keys+=' '+entry.name.join(' ')+' '+entry.ticker;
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
function offerMenuMotion(button,signal,en,showRetry){
  const key='sugarshare-motion-intro-v1';
  if(motionIntroSeen)return false;
  try{if(localStorage.getItem(key))return false}catch{}
  try{if(sessionStorage.getItem(key))return false}catch{}
  const dialog=document.createElement('dialog');
  if(!dialog.showModal||document.querySelector('dialog[open]'))return;
  dialog.id='motion-intro';
  dialog.setAttribute('aria-labelledby','motion-title');
  dialog.setAttribute('aria-describedby','motion-copy');
  dialog.innerHTML=`<button type="button" class="dialog-close" aria-label="${en?'Close':'关闭'}"></button>
    <div class="motion-mark" aria-hidden="true">${button.querySelector('svg').outerHTML}</div>
    <h2 id="motion-title" tabindex="-1" autofocus>${en?'Make your tea move?':'晃一晃，珍珠跳起来！'}</h2>
    <p id="motion-copy">${en?'Allow motion access to see the tea and pearls sway when you tilt your phone.':'允许访问手机的动作与方向。'}</p>
    <div><button type="button">${en?'Not now':'暂不'}</button>
    <button type="button" class="enable">${en?'Enable motion':'开启'}</button></div>`;
  document.body.append(dialog);
  const dismiss=()=>{
    dialog.close();
    dialog.remove();
  };
  const later=()=>{dismiss();showRetry()};
  dialog.oncancel=event=>{event.preventDefault();later()};
  dialog.querySelectorAll('button:not(.enable)').forEach(item=>item.onclick=later);
  dialog.querySelector('.enable').onclick=()=>{
    dismiss();
    // Keep the native request in this same tap, before any asynchronous work.
    button.click();
  };
  signal.addEventListener('abort',()=>dialog.remove(),{once:true});
  dialog.showModal();
  // Record display now, even if the page reloads before the user responds.
  motionIntroSeen=true;
  try{localStorage.setItem(key,'1')}catch{try{sessionStorage.setItem(key,'1')}catch{}}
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
  try{return sessionStorage.getItem(motionKey)==='1'}catch{return motionMemory}
}
async function requestCupMotion(){
  let granted=false;
  try{granted=await window.DeviceOrientationEvent.requestPermission()==='granted'}catch{}
  motionMemory=granted;
  try{
    if(granted)sessionStorage.setItem(motionKey,'1');
    else sessionStorage.removeItem(motionKey);
  }catch{}
  return granted;
}
function enableMenuTilt(grid,sidebar,signal,en){
  const sensor=window.DeviceOrientationEvent;
  const available=!!(window.isSecureContext && sensor && window.IntersectionObserver);
  const touch=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches;
  if(!available&&!touch)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const visible=new Set();
  let allowed=available&&(hasMotionGrant() || !sensor.requestPermission),neutral=null,frame=0,x=0,z=0,liquid=0,velocity=0,lastTick=0,rollOffset=0,goalX=0,goalZ=0;
  let retry,received=false,probeTimer;
  if(!allowed || sensor?.requestPermission){
    const btn=document.createElement('button');
    retry=btn;
    btn.type='button';
    btn.className='menu-tilt';
    btn.title=en?'Enable motion for tea and pearls':'开启动效，倾斜手机让茶液与珍珠晃动';
    btn.setAttribute('aria-label',btn.title);
    btn.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><g transform="rotate(24 12 12)"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></g><path d="M3 10q0-5 5-7M21 14q0 5-5 7"/></svg>';
    btn.append(en?'Tilt':'开启动效');
    if(!en)btn.classList.add('zh');
    const showRetry=()=>{
      if(!signal.aborted && !allowed && !btn.isConnected)sidebar.prepend(btn);
    };
    btn.onclick=async()=>{
      if(!window.isSecureContext)return toast(en?'Open this page over HTTPS to enable motion.':'请用 HTTPS 打开此页，再开启动效。');
      if(!available)return toast(en?'Motion is unavailable in this browser.':'当前浏览器不支持动作感应。');
      if(reduced.matches){
        showRetry();
        return toast(en?'Reduce Motion is on.':'系统已开启减少动态效果。');
      }
      btn.disabled=true;
      allowed=await requestCupMotion();
      btn.disabled=false;
      if(signal.aborted)return;
      if(!allowed){
        showRetry();
        return toast(en?'Allow motion access in browser settings, then retry.':'请在浏览器设置中允许动作感应，再重试。');
      }
      btn.remove();
      received=false;
      sync();
      toast(en?'Motion enabled. Tilt your phone.':'动效已开启，试试倾斜手机。');
    };
    if(!allowed){
      const offered=available && !reduced.matches && offerMenuMotion(btn,signal,en,showRetry);
      if(!offered)showRetry();
    }
  }
  if(!available)return;
  const logoCup=document.querySelector('.topbar .brand-cup');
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
    // Only the cup moves behind the stationary chart badge.
    logoCup?.setAttribute('transform',`translate(0 ${-3*z}) rotate(${10*x} 58 60)`);
    visible.forEach(paint);
    frame=moving?requestAnimationFrame(tick):0;
  }
  const limit=n=>Math.max(-1,Math.min(1,n));
  function orient(e){
    if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
    if(!received){
      received=true;
      clearTimeout(probeTimer);
      retry?.remove();
    }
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
  function sync(){
    clearTimeout(probeTimer);
    window.removeEventListener('deviceorientation',orient);
    if(available && sensor.requestPermission && hasMotionGrant()){
      allowed=true;
      if(!received)retry?.remove();
    }
    if(!signal.aborted && allowed && !document.hidden && !reduced.matches && visible.size){
      window.addEventListener('deviceorientation',orient);
      if(retry&&!received)probeTimer=setTimeout(()=>{
        if(!received&&!signal.aborted)sidebar.prepend(retry);
      },1800);
    }else{
      cancelAnimationFrame(frame);
      frame=x=z=liquid=velocity=lastTick=rollOffset=goalX=goalZ=0;
      neutral=null;
      logoCup?.removeAttribute('transform');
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
  window.addEventListener('pageshow',()=>{received=false;sync()},{signal});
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

const bobaPassIcon=`<svg width="56" height="46" viewBox="0 0 56 46" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g transform="rotate(-9 28 23)">
    <rect x="4" y="7" width="48" height="32" rx="6" fill="#addecf"/>
    <path fill="#fff" d="M11 15h14l-1.6 15q-.1 2-2.3 2h-6.2q-2.2 0-2.3-2Z"/>
    <path d="M9.5 15h17"/>
    <g fill="#262726" stroke="none">
      <circle cx="15.8" cy="27.8" r="1.45"/><circle cx="20.2" cy="27.8" r="1.45"/><circle cx="18" cy="24.3" r="1.45"/>
    </g>
    <path d="M38 23c-2.1-2.7-3.1-4-5-4a4 4 0 0 0 0 8c3.6 0 6.4-8 10-8a4 4 0 0 1 0 8c-1.9 0-2.9-1.3-5-4Z"/>
  </g>
</svg>`;
function passBannerBenefits(){
  return document.documentElement.lang==='en'
      ?'Deep dives · Compare up to 5 companies'
      :'免费加料，最多对比 5 家公司';
}
// iOS owns the banner's eligibility, trial title and purchase handler.
// Its legacy renderer rewrites the subtitle on every DOM change, so keep
// that node intact and supply the current benefits in a separate element.
function setupPassBanner(root){
  function render(){
    const card=root.querySelector(':scope > #passBanner');
    if(!card||card.querySelector('.pass-benefits'))return;
    const title=card.querySelector('b');
    const subtitle=title?.nextElementSibling;
    if(!subtitle||!card.firstElementChild.matches('svg'))return;
    const benefits=document.createElement('small');
    benefits.className='pass-benefits';
    benefits.textContent=passBannerBenefits();
    subtitle.style.display='none';
    subtitle.after(benefits);
    card.firstElementChild.outerHTML=bobaPassIcon;
    card.classList.add('pass-offer');
  }
  render();
  new MutationObserver(render).observe(root,{childList:true});
}
// Public pages only show the pass offer. No local flag grants access.
function previewingPass(){return window.SugarDevbox?.comparison()==='pass'}

// The preview never requests a purchase or grants an entitlement.
function showToppingRequired(){
  if(document.querySelector('#topping-required[open]'))return;
  const en=document.documentElement.lang==='en';
  const t=(zh,enText)=>en?enText:zh;
  const dialog=document.createElement('dialog');
  dialog.id='topping-required';
  dialog.setAttribute('aria-labelledby','topping-title');
  const icon=art=>`<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#191a19" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
  const benefits=[
    [icon(`<g fill="#191a19">
      <circle cx="14" cy="8.5" r="5"/>
      <circle cx="8" cy="19" r="5"/>
      <circle cx="20" cy="19" r="5"/>
    </g>`),
     t('免费加料','Toppings included'),t('看懂业务风险、利润变化和估值假设','Explore risks, profits and valuation.')],
    [icon(`<g class="cheers-left">
        <path fill="#fff" d="M1.5 5h9L9.5 22q-.1 1.5-1.5 1.5H4q-1.4 0-1.5-1.5Z"/>
        <path fill="#191a19" stroke="none" d="M2.65 10h6.7l-.68 12q0 .7-.67.7H4q-.67 0-.67-.7Z"/>
        <path d="M.6 5h10.8"/>
      </g><g class="cheers-right">
        <path fill="#fff" d="M17.5 9h9l-1 13q-.1 1.5-1.5 1.5h-4q-1.4 0-1.5-1.5Z"/>
        <path fill="#191a19" stroke="none" d="M18.7 14h6.6l-.6 8q0 .7-.7.7h-4q-.7 0-.7-.7Z"/>
        <path d="M16.5 9h11"/>
      </g>`),
     t('完整对比','Full comparisons'),t('最多对比 5 家公司的营收、增速和净利润','Compare up to 5 companies.')],
    [icon(`<g transform="translate(14 14) scale(.94 .87) translate(-12 -13.75)">
      <path fill="#191a19" d="M12 7C5 5 1 9 2.3 15.2C3.4 20.6 8.6 26 12 26s8.6-5.4 9.7-10.8C23 9 19 5 12 7Z"/>
      <path fill="#fff" stroke-width="1.4" d="M8.8 6Q7 4 5.4 3.6Q8.6 3 10.8 4.7L12 1.5l1.6 3.2Q15.5 3.3 18 4l-2.8 2.6L18.6 9q-3 .8-5.1-.3L12 11l-1.8-2.4Q8 10 5.4 9Z"/>
      <path stroke="#fff" stroke-width="1.5" d="M6.6 13v1m5.4 0v1m5.4-2v1m-8.2 3.5v1m5.6-1v1M12 21v.8"/>
    </g>`),
     t('财报更新提醒','Earnings review alerts'),t('关注的公司有新财报解读时，收到提醒','Get alerts when we review companies you follow.')]
  ];
  dialog.innerHTML=`
    <div class="pass-sheet">
    <button class="dialog-close" type="button" aria-label="${t('关闭','Close')}"></button>
    <div class="pass-glass">
      <div class="pass-brand" aria-hidden="true">
        <svg width="23" height="25" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path d="M1 2h18M3 2l1.5 16q.2 2 2 2h7q1.8 0 2-2L17 2"/>
          <g fill="currentColor" stroke="none"><circle cx="8" cy="15" r="1.5"/><circle cx="12" cy="15" r="1.5"/><circle cx="10" cy="11.5" r="1.5"/></g>
        </svg>
      </div>
      <h2 id="topping-title" tabindex="-1" autofocus>${t('畅饮卡','Boba Pass')}</h2>
      <svg class="pass-infinity" aria-hidden="true" viewBox="0 0 34 18" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M17 9C13 4 11 2 8.5 2a7 7 0 0 0 0 14C15 16 19 2 25.5 2a7 7 0 0 1 0 14C23 16 21 14 17 9Z"/></svg>
    </div>
    <ul>${benefits.map(([graphic,title,copy])=>`<li>${graphic}<b>${title}</b><span>${copy}</span></li>`).join('')}</ul>
    <fieldset aria-label="${t('订阅周期','Billing period')}">
      <div class="pass-plans">
        <label><input type="radio" name="period" value="month" checked><span>${t('月卡','Monthly')}</span><strong>US$3.99</strong></label>
        <label><input type="radio" name="period" value="year"><span>${t('年卡','Yearly')}</span><strong>US$29.99</strong></label>
      </div>
      <output aria-live="polite" aria-atomic="true">
        <span data-period="month">${t('每月 US$3.99，月卡和年卡权益相同','US$3.99 per month · Same benefits as yearly')}</span>
        <span data-period="year" aria-hidden="true">${t('约 US$2.50/月，比连续买 12 个月省 US$17.89','About US$2.50/mo · Save US$17.89 over 12 monthly payments')}</span>
      </output>
    </fieldset>
    <button class="pass-coming" type="button" disabled>${t('开通畅饮卡','Get Boba Pass')}</button>
    <button class="pass-free" type="button">${t('继续免费试喝','Continue with Free Sip')}</button>
    <p class="pass-legal">${t('订阅会自动续订，费用从你的 Apple 账户扣，可以随时在 Apple 账户的订阅设置里取消。','The subscription renews automatically and is charged to your Apple account. Cancel any time in your Apple account’s subscription settings.')}
      <span class="pass-legal-links">
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">${t('使用条款','Terms of use')}</a>
        <a href="${location.pathname.includes('/en/')?'../':'./'}privacy.html">${t('隐私说明','Privacy')}</a>
        <button type="button" disabled>${t('恢复购买','Restore purchases')}</button>
      </span>
    </p></div>`;
  function updatePeriod(){
    const period=dialog.querySelector('input:checked').value;
    for(const note of dialog.querySelectorAll('output [data-period]')){
      note.setAttribute('aria-hidden',String(note.dataset.period!==period));
    }
  }
  dialog.onchange=updatePeriod;
  updatePeriod();
  dialog.querySelectorAll('.dialog-close,.pass-free').forEach(button=>button.onclick=()=>dialog.close());
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.querySelector('.pass-sheet').getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
  // iOS appends renewal text and controls after StoreKit responds.
  // Move the original controls so Restore keeps its native callback.
  const legalObserver=new MutationObserver(()=>{
    const legal=dialog.querySelector(':scope > .pass-legal');
    if(!legal)return;
    legalObserver.disconnect();
    dialog.querySelector('.pass-sheet .pass-legal').replaceWith(legal);
    const actions=legal.querySelectorAll(':scope > a, :scope > button');
    if(actions.length!==3||legal.firstChild?.nodeType!==Node.TEXT_NODE)return;
    const links=document.createElement('span');
    links.className='pass-legal-links';
    links.append(...actions);
    legal.replaceChildren(legal.firstChild,links);
  });
  legalObserver.observe(dialog,{childList:true});
  dialog.onclose=()=>{legalObserver.disconnect();dialog.remove()};
  document.body.append(dialog);
  document.dispatchEvent(new CustomEvent('pass-dialog-preview',{detail:dialog}));
  dialog.showModal();
  followPassTilt(dialog);
}

// Use the existing motion preference. Opening a pass never requests permission.
function followPassTilt(dialog){
  if(typeof motionEnabled!=='function' || !window.isSecureContext)return;
  const card=dialog.querySelector('.pass-glass');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=n=>Math.max(-1,Math.min(1,n));
  let center,frame=0,last=0,x=0,y=0,roll=0,pitch=0,kick=0;
  function tick(now){
    frame=0;
    const dt=last?Math.min(now-last,64):16;
    last=now;
    const blend=1-Math.exp(-dt/85);
    x+=(clamp(roll+kick)-x)*blend;
    y+=(pitch-y)*blend;
    kick*=Math.exp(-dt/95);
    card.style.transform='perspective(650px) rotateX('+(-y*7)+'deg) rotateY('+(x*10)+'deg) rotateZ('+(-3+x*3)+'deg)';
    card.style.setProperty('--glint-x',(50-x*54)+'%');
    card.style.setProperty('--glint-y',(45+y*45)+'%');
    card.style.setProperty('--glint',Math.min(.35,Math.hypot(x,y)*.55));
    if(Math.abs(x-roll)+Math.abs(y-pitch)+Math.abs(kick)>.002)frame=requestAnimationFrame(tick);
    else last=0;
  }
  function orient(e){
    if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
    const angle=screen.orientation?.angle??window.orientation??0;
    if(center?.angle!==angle)center={angle,beta:e.beta,gamma:e.gamma};
    const a=angle*Math.PI/180,b=e.beta-center.beta,g=e.gamma-center.gamma;
    const u=clamp((g*Math.cos(a)+b*Math.sin(a))/20);
    const v=clamp((b*Math.cos(a)-g*Math.sin(a))/24);
    if(Math.hypot(u-roll,v-pitch)<.025)return;
    roll=u;pitch=v;
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function shake(e){
    const a=(screen.orientation?.angle??window.orientation??0)*Math.PI/180;
    const lateral=(e.acceleration?.x??0)*Math.cos(a)+(e.acceleration?.y??0)*Math.sin(a);
    if(!Number.isFinite(lateral)||Math.abs(lateral)<1.2)return;
    kick=-clamp(lateral/8)*.7;
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function stop(){
    window.removeEventListener('deviceorientation',orient);
    window.removeEventListener('devicemotion',shake);
    cancelAnimationFrame(frame);
    center=null;frame=last=x=y=roll=pitch=kick=0;
    for(const key of ['transform','--glint-x','--glint-y','--glint'])card.style.removeProperty(key);
  }
  function sync(){
    stop();
    if(!dialog.open || document.hidden || reduced.matches || !motionEnabled())return;
    window.addEventListener('deviceorientation',orient);
    window.addEventListener('devicemotion',shake);
  }
  const controller=new AbortController();
  const options={signal:controller.signal};
  window.addEventListener('cup-motion-change',sync,options);
  document.addEventListener('visibilitychange',sync,options);
  reduced.addEventListener('change',sync,options);
  dialog.addEventListener('close',()=>{controller.abort();stop()},{once:true});
  sync();
}

// Capture before search closes or a legacy company sheet changes the route.
function interceptLegacyLink(event){
  if(event.type==='auxclick' && event.button!==1)return;
  const link=event.target.closest('a[href],[data-go]');
  if(!link)return;
  let company=link.dataset.go;
  if(!company){
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin)return;
    const oldPage=/-(?:payback|check|bet|peers|valuation)\.html$/.test(url.pathname);
    company=/^#c-([^/]+)(?:\/(?:price|bet))?$/.exec(url.hash)?.[1];
    if(!oldPage && !company)return;
  }
  if(company && typeof brewLink==='function' && brewLink(company))return;
  event.preventDefault();
  event.stopPropagation();
  showToppingRequired();
}
document.addEventListener('click',interceptLegacyLink,true);
document.addEventListener('auxclick',interceptLegacyLink,true);

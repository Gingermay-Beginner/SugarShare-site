// Local developer previews never alter the editorial schedule or publish financial results.
(() => {
 // Capacitor serves bundled pages from localhost too; require a regular HTTP dev server.
 const localPreview=window.location?.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname);
 if(!localPreview){
  window.SugarDevbox={read:()=>({enabled:false,persistent:false}),phaseFor:()=>undefined,comparison:()=> 'launch'};
  return;
 }
 const modes=['launch','free','eligible','trial','pass','expired'];
 const KEY='sugarshare-devbox-v1',phases=['regular','preheat','released'];
 const defaults={enabled:false,compareMode:'launch',aaplPhase:'released'};
 let state,persistent=true;
 function load(){
 state={...defaults};
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&typeof saved==='object'){state.enabled=saved.enabled===true;if(modes.includes(saved.compareMode))state.compareMode=saved.compareMode;if(phases.includes(saved.aaplPhase))state.aaplPhase=saved.aaplPhase;}}catch{persistent=false}
 }
 load();
 const read=()=>({...state,persistent});
 const phaseFor=id=>state.enabled&&id==='aapl'?state.aaplPhase:undefined;
 function save(patch){state={...state,...patch};try{localStorage.setItem(KEY,JSON.stringify(state));persistent=true}catch{persistent=false}return read()}
 const scenario=()=>state.enabled?state.compareMode:'launch';
 const comparison=()=>({eligible:'free',trial:'pass',expired:'free'})[scenario()]||scenario();
 window.SugarDevbox={read,phaseFor,comparison};
 function syncPreview(){
   const before=JSON.stringify(state);
   load();
   if(before!==JSON.stringify(state))document.dispatchEvent(new Event('pass-preview-change'));
 }
 window.addEventListener?.('storage',e=>{if(e.key===KEY||e.key===null)syncPreview()});
 window.addEventListener?.('pageshow',e=>{if(e.persisted)syncPreview()});
 document.addEventListener(document.documentElement?.hasAttribute('data-company-detail')?'company-rendered':'DOMContentLoaded',()=>{
  const en=document.documentElement.lang==='en',t=(zh,english)=>en?english:zh;
  // Local simulation only. Native apps supply their own banner and StoreKit offer.
  const trialTitle=t('免费试用 7 天','Try 7 days free');
  document.addEventListener('pass-dialog-preview',({detail:dialog})=>{
    if(scenario()!=='eligible')return;
    dialog.querySelector('.pass-coming').textContent=trialTitle;
    dialog.querySelector('.pass-legal').prepend(t('Dev Box 模拟试用 · 不会扣款。','Dev Box simulated trial · No charge. '));
  });
  const companyURL=hash=>(en?'../':'./')+'brew.html?id=aapl&pearls=4'+(en?'&lang=en':'')+hash;
  const preferences=document.querySelector('#v-know .preferences');
  if(preferences){
   const row=document.createElement('div');row.className='pref-row';
   row.innerHTML='<svg class="lucide devbox-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">'+"<path d=\"m7 11 2-2-2-2\" /><path d=\"M11 13h4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" />"+'</svg>'+`<div><b id="devbox-label">Devbox</b><span id="devbox-hint" class="devbox-hint">${t('开发预览，仅本机有效','Local development previews')}</span></div><button class="devbox-switch" type="button" role="switch" id="devbox-setting" aria-checked="false" aria-labelledby="devbox-label" aria-describedby="devbox-hint"></button>`;
   preferences.append(row);
   const panel=document.createElement('section');panel.className='devbox-panel';panel.id='devbox-panel';
   panel.innerHTML=`<h3>Devbox</h3>
    <label for="devbox-compare">${t('畅饮卡状态','Boba Pass status')}</label>
    <div class="devbox-select"><select id="devbox-compare">
      <option value="launch">${t('网页默认版','Web default')}</option>
      <option value="free">${t('免费版 · 无试用','Free · No trial')}</option>
      <option value="eligible">${t('免费版 · 可试用 7 天（模拟）','Free · 7-day trial (mock)')}</option>
      <option value="trial">${t('试用中 · 全部权益','Trial · Full access')}</option>
      <option value="pass">${t('已订阅 · 畅饮卡','Subscribed · Boba Pass')}</option>
      <option value="expired">${t('已到期 · 回到免费版','Expired · Back to free')}</option>
    </select></div>
    <p id="devbox-access" class="devbox-caption" role="status"></p>
    <div class="devbox-links">
      <a href="#learn">${t('查看公司列表','View company list')} →</a>
      <button type="button" id="devbox-offer">${t('预览订阅弹窗','Preview subscription sheet')} →</button>
      <a href="#compare-results/aapl,nvda,msft,amzn,googl">${t('预览公司对比','Preview company comparison')} →</a>
      <a href="${en?'../':'./'}brew.html?id=ant${en?'&lang=en':''}#taste">${t('预览市销率深度分析','Preview the P/S deep dive')} →</a>
    </div>
    <label for="devbox-phase">${t('苹果财报阶段','Apple earnings phase')}</label><div class="devbox-select"><select id="devbox-phase"><option value="regular">${t('常规 · 原版观察信号','Regular · Signals')}</option><option value="preheat">${t('预热 · 展开问题与小知识','Pre-earnings · Questions')}</option><option value="released">${t('财报后 · 原版观察信号','After earnings · Signals')}</option></select></div><p class="devbox-caption">${t('仅本机模拟，不会购买或扣款。关闭 Devbox 恢复默认。','Local simulation only. No purchases or charges. Turn Devbox off to reset the preview.')}</p><div class="devbox-links"><a href="${companyURL('#taste')}">${t('看苹果正面','Preview Apple front')}</a><a href="${companyURL('#earnings-watch')}">${t('看苹果财报区','Preview Apple earnings section')}</a><a href="${en?'../':'./'}apple-earnings-rehearsal.html${en?'?lang=en':''}">${t('打开财报演练','Open earnings rehearsal')}</a></div><p class="devbox-status" role="status"></p>`;
   preferences.after(panel);
   const toggle=row.querySelector('button'),select=panel.querySelector('#devbox-phase'),compare=panel.querySelector('#devbox-compare'),status=panel.querySelector('.devbox-status');
   const list=document.getElementById('v-learn');
   panel.querySelector('#devbox-offer').addEventListener('click',showToppingRequired);
   function renderAccess(){
     const free=comparison()==='free',paid=comparison()==='pass';
     panel.querySelector('#devbox-access').textContent=paid
       ?t('无横幅 · 最多 5 家 · 完整分析','No banner · Up to 5 companies · Full analysis')
       :free?t('显示横幅 · 最多 2 家 · 渐变预览','Banner visible · Up to 2 companies · Faded preview')
       :t('无横幅 · 最多 2 家 · 网页默认内容','No banner · Up to 2 companies · Default web content');
     list.querySelector('[data-devbox-offer]')?.remove();
     if(!free||list.querySelector('#passBanner'))return;
     const card=document.createElement('button');
     card.type='button';
     card.id='passBanner';
     card.dataset.devboxOffer='';
     card.setAttribute('aria-haspopup','dialog');
     card.className='pass-offer';
     card.innerHTML=bobaPassIcon+'<span><b></b><small class="pass-benefits"></small></span><span aria-hidden="true"></span>';
     card.querySelector('.pass-benefits').textContent=passBannerBenefits();
     card.querySelector('b').textContent=scenario()==='eligible'?trialTitle:t('畅饮卡','Boba Pass');
     card.addEventListener('click',showToppingRequired);
     list.prepend(card);
   }
   const update=()=>{renderAccess();toggle.setAttribute('aria-checked',String(state.enabled));panel.hidden=!state.enabled;select.value=state.aaplPhase;compare.value=state.compareMode;status.textContent=persistent?'':t('当前无法保存，设置仅在本页有效。','Storage unavailable; settings apply to this page only.');};
   document.addEventListener('pass-preview-change',update);
   const changePreview=patch=>{
     save(patch);update();
     document.dispatchEvent(new Event('pass-preview-change'));
   };
   toggle.addEventListener('click',()=>changePreview({enabled:!state.enabled}));
   compare.addEventListener('change',()=>{if(modes.includes(compare.value))changePreview({compareMode:compare.value})});
   select.addEventListener('change',()=>{if(phases.includes(select.value)){save({aaplPhase:select.value});update()}});
   update();
  }
  const id=document.documentElement.dataset.brew,phase=phaseFor(id);
  if(phase){
   const header=document.querySelector('main.nv>header');if(!header)return;
   const banner=document.createElement('div');banner.className='devbox-banner';
   const label={regular:t('常规','Regular'),preheat:t('预热','Pre-earnings'),released:t('财报后','After earnings')}[phase];
   banner.innerHTML=`<span>Devbox · ${label} · ${t('数值未更新','Amounts unchanged')}</span><a href="${en?'./en/':'./'}index.html#know">${t('设置','Settings')}</a>`;
   header.after(banner);
  }
 });
})();

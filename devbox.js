// Local developer previews never alter the editorial schedule or publish financial results.
(() => {
 // Capacitor serves bundled pages from localhost too; require a regular HTTP dev server.
 const localPreview=window.location?.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname);
 if(!localPreview){
  window.SugarDevbox={read:()=>({enabled:false,persistent:false}),phaseFor:()=>undefined,comparison:()=> 'launch'};
  return;
 }
 const modes=['launch','free','pass'];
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
 const comparison=()=>state.enabled?state.compareMode:'launch';
 window.SugarDevbox={read,phaseFor,comparison};
 function syncPreview(){
   const before=comparison();
   load();
   if(before!==comparison())document.dispatchEvent(new Event('pass-preview-change'));
 }
 window.addEventListener?.('storage',e=>{if(e.key===KEY||e.key===null)syncPreview()});
 window.addEventListener?.('pageshow',e=>{if(e.persisted)syncPreview()});
 document.addEventListener(document.documentElement?.hasAttribute('data-company-detail')?'company-rendered':'DOMContentLoaded',()=>{
  const en=document.documentElement.lang==='en',t=(zh,english)=>en?english:zh;
  const companyURL=hash=>(en?'../':'./')+'brew.html?id=aapl&pearls=4'+(en?'&lang=en':'')+hash;
  const preferences=document.querySelector('#v-know .preferences');
  if(preferences){
   const row=document.createElement('div');row.className='pref-row';
   row.innerHTML='<svg class="lucide devbox-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">'+"<path d=\"m7 11 2-2-2-2\" /><path d=\"M11 13h4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" />"+'</svg>'+`<div><b id="devbox-label">Devbox</b><span id="devbox-hint" class="devbox-hint">${t('开发预览，仅本机有效','Local development previews')}</span></div><button class="devbox-switch" type="button" role="switch" id="devbox-setting" aria-checked="false" aria-labelledby="devbox-label" aria-describedby="devbox-hint"></button>`;
   preferences.append(row);
   const panel=document.createElement('section');panel.className='devbox-panel';panel.id='devbox-panel';
   panel.innerHTML=`<h3>Devbox</h3>
    <label for="devbox-compare">${t('版本预览','Plan preview')}</label>
    <select id="devbox-compare">
      <option value="launch">${t('1.0 · 默认版','1.0 · Default')}</option>
      <option value="free">${t('1.1 · 免费版','1.1 · Free')}</option>
      <option value="pass">${t('1.1 · 畅饮卡','1.1 · Boba Pass')}</option>
    </select>
    <div class="devbox-links"><a href="#compare-results/aapl,nvda,msft,amzn,googl">${t('预览公司对比','Preview company comparison')} →</a></div><label for="devbox-phase">${t('苹果财报阶段','Apple earnings phase')}</label><select id="devbox-phase"><option value="regular">${t('常规 · 原版观察信号','Regular · original watch signals')}</option><option value="preheat">${t('预热 · 展开问题与小知识','Pre-earnings · questions and lessons')}</option><option value="released">${t('财报后 · 原版观察信号','After earnings · original watch signals')}</option></select><p class="devbox-caption">${t('只预览页面状态，金额仍沿用现有内容。关闭 Devbox 即恢复正式配置。','Preview states only; amounts remain unchanged. Turn Devbox off to restore editorial settings.')}</p><div class="devbox-links"><a href="${companyURL('#taste')}">${t('看苹果正面','Preview Apple front')}</a><a href="${companyURL('#earnings-watch')}">${t('看苹果财报区','Preview Apple earnings section')}</a><a href="${en?'../':'./'}apple-earnings-rehearsal.html${en?'?lang=en':''}">${t('打开财报演练','Open earnings rehearsal')}</a></div><p class="devbox-status" role="status"></p>`;
   preferences.after(panel);
   const toggle=row.querySelector('button'),select=panel.querySelector('#devbox-phase'),compare=panel.querySelector('#devbox-compare'),status=panel.querySelector('[role="status"]');
   const update=()=>{toggle.setAttribute('aria-checked',String(state.enabled));panel.hidden=!state.enabled;select.value=state.aaplPhase;compare.value=state.compareMode;status.textContent=persistent?'':t('当前无法保存，设置仅在本页有效。','Storage unavailable; settings apply to this page only.');};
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

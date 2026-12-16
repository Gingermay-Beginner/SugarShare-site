const toppingIcon=`<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg>`;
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
function addToppingPrompt(preview){
  const en=document.documentElement.lang==='en';
  const button=document.createElement('button');
  button.type='button';
  button.className='topping-toggle';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML=`${toppingIcon}<span>${en?'No topping yet · Unlock to view':'未加料 · 解锁后查看'}</span>`;
  button.onclick=()=>showToppingRequired();
  preview.append(button);
}

// The preview never requests a purchase or grants an entitlement.
function showToppingRequired(){
  if(document.querySelector('#topping-required[open]'))return;
  const en=document.documentElement.lang==='en';
  const t=(zh,enText)=>en?enText:zh;
  const dialog=document.createElement('dialog');
  dialog.id='topping-required';
  dialog.setAttribute('aria-labelledby','topping-title');
  dialog.setAttribute('aria-describedby','topping-copy');
  const icon=art=>`<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#262726" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
  const benefits=[
    [toppingIcon,
     t('每杯都能加料','Toppings for every company'),t('拆解业务风险、利润变化和估值假设','Explore risks, profit trends and growth scenarios.')],
    [icon(`<g class="cheers-left">
        <path fill="#fff" d="M1.5 5h9L9.5 22q-.1 1.5-1.5 1.5H4q-1.4 0-1.5-1.5Z"/>
        <path fill="#c4aff7" stroke="none" d="M2.65 10h6.7l-.68 12q0 .7-.67.7H4q-.67 0-.67-.7Z"/>
        <path d="M.6 5h10.8"/>
      </g><g class="cheers-right">
        <path fill="#fff" d="M17.5 9h9l-1 13q-.1 1.5-1.5 1.5h-4q-1.4 0-1.5-1.5Z"/>
        <path fill="#c4aff7" stroke="none" d="M18.7 14h6.6l-.6 8q0 .7-.7.7h-4q-.7 0-.7-.7Z"/>
        <path d="M16.5 9h11"/>
      </g>`),
     t('两家公司，完整对比','Full side-by-side comparisons'),t('再比营收、增速和利润','Compare revenue, growth and earnings too.')],
    [icon(`<g transform="translate(14 14) scale(.94 .87) translate(-12 -13.75)">
      <path fill="#ffa6b7" d="M12 7C5 5 1 9 2.3 15.2C3.4 20.6 8.6 26 12 26s8.6-5.4 9.7-10.8C23 9 19 5 12 7Z"/>
      <path fill="#a8dfc9" stroke-width="1.4" d="M8.8 6Q7 4 5.4 3.6Q8.6 3 10.8 4.7L12 1.5l1.6 3.2Q15.5 3.3 18 4l-2.8 2.6L18.6 9q-3 .8-5.1-.3L12 11l-1.8-2.4Q8 10 5.4 9Z"/>
      <path stroke-width="1.5" d="M6.6 13v1m5.4 0v1m5.4-2v1m-8.2 3.5v1m5.6-1v1M12 21v.8"/>
    </g>`),
     t('财报上新，及时提醒','Fresh earnings alerts'),t('关注你喜欢的公司，追踪指标变化，回看往季表现','Follow companies, track key changes and revisit past quarters.')]
  ];
  dialog.innerHTML=`
    <button class="dialog-close" type="button" autofocus aria-label="${t('关闭','Close')}"></button>
    ${bobaPassIcon}
    <h2 id="topping-title">${t('畅饮卡','Boba Pass')}</h2>
    <p id="topping-copy">${t('一张卡，解锁所有公司的加料内容','One pass unlocks every topping.')}</p>
    <ul>${benefits.map(([graphic,title,copy])=>`<li>${graphic}<b>${title}</b><span>${copy}</span></li>`).join('')}</ul>
    <fieldset>
      <legend>${t('畅饮卡 · 试定价格（美元）','Boba Pass · Preview prices (USD)')}</legend>
      <div class="pass-plans">
        <label><input type="radio" name="period" value="month" checked><span>${t('月卡','Monthly')}</span><strong>$4.99</strong></label>
        <label><input type="radio" name="period" value="year"><span>${t('年卡','Yearly')}</span><strong>$39.99</strong></label>
      </div>
      <output aria-live="polite"></output>
    </fieldset>
    <small>${t('方案预览，暂未开放订阅，不会扣费。','Preview only. Subscriptions are not open. No charge.')}</small>
    <button class="pass-free" type="button">${t('继续免费试喝','Continue with Free Sip')}</button>
    <p class="pass-included">${t('免费保留所有公司基础内容、前三项对比和小知识','Free Sip includes all company basics, the first three comparisons and all lessons.')}</p>`;
  function updatePeriod(){
    const yearly=dialog.querySelector('input:checked').value==='year';
    dialog.querySelector('output').textContent=yearly
      ? t('约 $3.33/月，比连续买 12 个月省 $19.89','About $3.33/mo · Save $19.89 over 12 monthly payments')
      : t('每月 $4.99，月卡和年卡权益相同','$4.99 per month · Same benefits as yearly');
  }
  dialog.onchange=updatePeriod;
  updatePeriod();
  dialog.querySelectorAll('button').forEach(button=>button.onclick=()=>dialog.close());
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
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

const toppingIcon=`<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg>`;
function addToppingPrompt(preview){
  const en=document.documentElement.lang==='en';
  const button=document.createElement('button');
  button.type='button';
  button.className='topping-toggle';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML=`${toppingIcon}<span>${en?'No topping yet · Unlock to view':'未加料 · 解锁后查看'}</span>`;
  button.onclick=()=>showToppingRequired(preview.querySelector('summary,h2')?.textContent);
  preview.append(button);
}

// The preview never requests a purchase or grants an entitlement.
function showToppingRequired(topic){
  if(document.querySelector('#topping-required[open]'))return;
  const en=document.documentElement.lang==='en';
  const t=(zh,enText)=>en?enText:zh;
  const dialog=document.createElement('dialog');
  dialog.id='topping-required';
  dialog.setAttribute('aria-labelledby','topping-title');
  dialog.setAttribute('aria-describedby','topping-copy');
  const benefits=[
    [t('每杯都能加料','Toppings for every company'),t('拆解业务风险、利润变化和估值假设','Explore risks, profit trends and growth scenarios.')],
    [t('两家公司，完整对比','Full side-by-side comparisons'),t('再比营收、增速和利润','Compare revenue, growth and earnings too.')],
    [t('关注的公司，持续跟踪','Follow companies over time'),t('看财报更新、关键指标异动和历史记录','Track earnings, metric alerts and past results.')]
  ];
  dialog.innerHTML=`
    <button class="dialog-close" type="button" autofocus aria-label="${t('关闭','Close')}"></button>
    ${toppingIcon}
    <h2 id="topping-title">${t('畅饮卡','Boba Pass')}</h2>
    <p id="topping-copy">${t('一张卡，解锁所有公司的加料内容','One pass unlocks every topping.')}</p>
    <p class="pass-topic" hidden></p>
    <ul>${benefits.map(([title,copy])=>`<li><b>${title}</b><span>${copy}</span></li>`).join('')}</ul>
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
  if(typeof topic==='string' && topic.trim()){
    const line=dialog.querySelector('.pass-topic');
    line.textContent=t('包含「'+topic.trim()+'」','Includes “'+topic.trim()+'”');
    line.hidden=false;
  }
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

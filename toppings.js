const toppingIcon=`<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg>`;
function addToppingPrompt(preview){
  const tr=pair=>pair.split('|')[document.documentElement.lang==='en'?1:0];
  preview.insertAdjacentHTML('beforeend',`<button type="button" class="topping-toggle">
${toppingIcon}<span>${tr('未加料 · 解锁后查看|No topping yet · Unlock to view')}</span></button>
<small class="topping-status" role="status" hidden></small>`);
  const status=preview.querySelector('.topping-status');
  preview.querySelector('.topping-toggle').onclick=()=>{
    status.hidden=false;
    status.textContent=tr('加料支付暂未开放，未产生扣费。|Payments are not available yet. You haven’t been charged.');
  };
  preview.addEventListener('toggle',()=>{if(!preview.open)status.hidden=true});
}

function showToppingRequired(){
  if(document.querySelector('#topping-required[open]'))return;
  const en=document.documentElement.lang==='en';
  const dialog=document.createElement('dialog');
  dialog.id='topping-required';
  dialog.setAttribute('aria-labelledby','topping-title');
  dialog.setAttribute('aria-describedby','topping-copy');
  dialog.innerHTML=`${toppingIcon}
    <h2 id="topping-title">${en?'Topping required':'这部分需要加料'}</h2>
    <p id="topping-copy">${en?'No topping yet · Unlock to view':'未加料 · 解锁后查看'}</p>
    <button type="button" autofocus>${en?'Got it':'知道了'}</button>`;
  dialog.querySelector('button').onclick=()=>dialog.close();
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

function addToppingPrompt(preview){
  const tr=pair=>pair.split('|')[document.documentElement.lang==='en'?1:0];
  preview.insertAdjacentHTML('beforeend',`<button type="button" class="topping-toggle">
<svg width="46" height="46" viewBox="0 0 50 48" fill="none" stroke="#262726" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="#fff" d="M4 18L8 38Q8.7 42 13 42H31Q35.3 42 36 38L40 18"/><g fill="#262726" stroke="none"><circle cx="12" cy="16" r="3.2"/><circle cx="20" cy="11" r="3.2"/><circle cx="11" cy="24.5" r="3.2"/><circle cx="19.5" cy="20.8" r="3.2"/><circle cx="27" cy="25" r="3.2"/><circle cx="14" cy="33.4" r="3.2"/><circle cx="22" cy="35.5" r="3.2"/><circle cx="30.2" cy="33" r="3.2"/><circle cx="19" cy="28.2" r="3.2"/><circle cx="25.5" cy="17" r="3.2"/></g><circle cx="39" cy="15" r="9.5" fill="#262726" stroke="white"/><path d="M35 15h8" stroke="white"/><path class="plus-stem" d="M39 11v8" stroke="white"/></svg><span>${tr('未加料 · 解锁后查看|No topping yet · Unlock to view')}</span></button>
<small class="topping-status" role="status" hidden></small>`);
  const status=preview.querySelector('.topping-status');
  preview.querySelector('.topping-toggle').onclick=()=>{
    status.hidden=false;
    status.textContent=tr('加料支付暂未开放，未产生扣费。|Payments are not available yet. You haven’t been charged.');
  };
  preview.addEventListener('toggle',()=>{if(!preview.open)status.hidden=true});
}

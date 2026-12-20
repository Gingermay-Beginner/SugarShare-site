/* Local-only following. Shared by the two menus and company detail pages. */
function setupFollowing(){
  'use strict';
  const KEY='sugarshare-following-v1';
  const catalog=Object.keys(brews);
  const clean=value=>Array.isArray(value)?[...new Set(value.filter(id=>typeof id==='string'&&catalog.includes(id)))]:[];
  let ids=[], persistent=true, saveFailed=false;
  function read(){
    try{const raw=localStorage.getItem(KEY);if(raw!==null)ids=clean(JSON.parse(raw));else ids=[];}
    catch{persistent=false;}
    return [...ids];
  }
  read();
  function toggle(id){
    if(!catalog.includes(id))return false;
    if(persistent)read();
    ids=ids.includes(id)?ids.filter(item=>item!==id):[...ids,id];
    try{localStorage.setItem(KEY,JSON.stringify(ids));persistent=true;}catch{persistent=false;}
    saveFailed=!persistent;
    window.dispatchEvent(new CustomEvent('sugarshare-following-change'));
    return ids.includes(id);
  }
  // ISO dates use one time zone everywhere; no guessed release times.
  const todayISO=window.SugarEarnings.todayISO;
  function schedule(id,today=todayISO()){
    const event=window.SugarEarnings?.companies[id];
    if(!event?.start||!event.end)return {kind:'unknown',sort:'9999',event};
    if(event.end<today)return {kind:'elapsed',sort:'9999',event};
    return {kind:event.confirmed?'confirmed':'estimated',sort:event.start,event};
  }
  function sorted(list,today=todayISO()){
    return clean(list).sort((a,b)=>schedule(a,today).sort.localeCompare(schedule(b,today).sort)||a.localeCompare(b));
  }
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
  function homeCard(id,markup,en=false){
    const on=ids.includes(id),name=brews[id].name.split('|')[Number(en)];
    const label=(on?(en?'Unfollow ':'取消关注'):(en?'Follow ':'关注'))+name;
    return `<div class="home-follow-card">${markup}<button type="button" class="home-follow-toggle" data-home-follow="${escape(id)}" data-home-follow-lang="${en?'en':'zh'}" aria-pressed="${on}" aria-label="${escape(label)}" title="${escape(label)}">${heart}</button></div>`;
  }
  function syncHomeButtons(){
    document.querySelectorAll('[data-home-follow]').forEach(button=>{
      const id=button.dataset.homeFollow,en=button.dataset.homeFollowLang==='en',on=ids.includes(id);
      const label=(on?(en?'Unfollow ':'取消关注'):(en?'Follow ':'关注'))+brews[id].name.split('|')[Number(en)];
      button.setAttribute('aria-pressed',String(on));button.setAttribute('aria-label',label);button.title=label;
    });
  }
  window.addEventListener('sugarshare-following-change',syncHomeButtons);
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-home-follow]');
    if(!button)return;
    event.preventDefault();
    const id=button.dataset.homeFollow,en=button.dataset.homeFollowLang==='en',on=toggle(id);
    let message=document.getElementById('home-follow-message');
    if(!message){message=document.createElement('div');message.id='home-follow-message';message.className='vh';message.setAttribute('role','status');document.body.append(message);}
    const name=brews[id].name.split('|')[Number(en)];
    message.textContent=persistent?(on?(en?`Following ${name}.`:`已关注${name}。`):(en?`Unfollowed ${name}.`:`已取消关注${name}。`)):(en?'Storage unavailable. This change lasts for this page visit only.':'当前无法保存，此次关注变更仅在本次页面内有效。');
  });
  function init({root,renderCup,en=false,link}){
    const t=(zh,english)=>en?english:zh;
    const companyName=id=>brews[id].name.split('|')[Number(en)];
    let filter='all',query='',editingHeart=false;
    root.innerHTML=`<header class="following-head"><h1>${t('我关注的','Following')}</h1><button type="button" class="follow-add">＋ ${t('关注公司','Follow')}</button></header>
      <p class="follow-local" role="status"></p><div class="follow-filters" role="group" aria-label="${t('筛选关注公司','Filter followed companies')}"><button type="button" data-follow-filter="all" aria-pressed="true">${t('全部','All')}</button><button type="button" data-follow-filter="upcoming" aria-pressed="false">${t('待发财报','Upcoming')}</button><button type="button" data-follow-filter="updated" aria-pressed="false">${t('已有更新','Updated')}</button></div>
      <p class="follow-count" aria-live="polite"></p><div class="follow-list"></div>
      <dialog class="follow-picker" aria-labelledby="follow-picker-title"><header><h2 id="follow-picker-title">${t('想关注哪家公司？','Which companies would you like to follow?')}</h2><button type="button" class="follow-close" aria-label="${t('关闭','Close')}">×</button></header><p>${t('不用登录，先从熟悉的公司开始。','No sign-in needed. Start with a company you know.')}</p><input type="search" aria-label="${t('搜索公司名称或代码','Search company name or ticker')}" placeholder="${t('搜索公司名称或代码','Company name or ticker')}" autocomplete="off"><div class="follow-choices" aria-live="polite"></div><button type="button" class="follow-done">${t('完成','Done')}</button></dialog><p class="follow-message" role="status"></p>
      <dialog class="follow-picker follow-date-dialog" aria-labelledby="follow-date-title">
        <header><h2 id="follow-date-title"></h2><form method="dialog"><button class="follow-close" aria-label="${t('关闭','Close')}">×</button></form></header>
        <div class="follow-date-details"></div>
      </dialog>`;
    const find=s=>root.querySelector(s),picker=find('dialog');
    function choices(){
      const focused=document.activeElement?.dataset.followToggle;
      const scroller=find('.follow-choices'),scrollTop=scroller.scrollTop;
      const matches=catalog.filter(id=>(brews[id].name+' '+brews[id].ticker).toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
      find('.follow-choices').innerHTML=matches.map(id=>`<div class="follow-choice"><div><b>${escape(companyName(id))}</b><small>${escape(brews[id].ticker)}</small></div><button type="button" data-follow-toggle="${id}" aria-pressed="${ids.includes(id)}" aria-label="${escape(t('关注','Follow ')+companyName(id))}">${ids.includes(id)?t('已关注 ✓','Following ✓'):t('＋ 关注','＋ Follow')}</button></div>`).join('')||`<p>${t('没有找到这家公司，试试股票代码。','No companies found. Try a ticker symbol.')}</p>`;
      scroller.scrollTop=scrollTop;
      if(focused)scroller.querySelector(`[data-follow-toggle="${focused}"]`)?.focus({preventScroll:true});
    }
    function dateParts(status){
      if(status.kind==='unknown'||status.kind==='elapsed')return [t('日期待定','Date pending'),t('下次财报','Next results')];
      const e=status.event;
      const fmt=value=>{const [,m,d]=value.split('-');return en?`${Number(m)}/${Number(d)}`:`${Number(m)}月${Number(d)}日`;};
      const sameMonth=e.start.slice(0,7)===e.end.slice(0,7);
      const range=e.start===e.end?fmt(e.start):!en&&sameMonth?`${Number(e.start.slice(5,7))}月${Number(e.start.slice(8))}–${Number(e.end.slice(8))}日`:`${fmt(e.start)}–${fmt(e.end)}`;
      return [range,status.kind==='confirmed'?t('已官宣','Confirmed'):t('预计财报期','Est. earnings window')];
    }
    function hasUpdate(id){const u=window.SugarEarnings?.companies[id]?.review;return !!(u&&u.published&&u.url&&/^\.\//.test(u.url));}
    function upcoming(status){
      return status.kind==='confirmed'||status.kind==='estimated';
    }
    function updateCount(count){
      find('.follow-count').textContent=t(`${count} 家公司 · 按财报日期排列 · 北京时间`,`${count} ${count===1?'company':'companies'} · Ordered by earnings date · Beijing time`);
    }
    function showSaveError(){
      find('.follow-local').textContent=saveFailed?t('无法保存，此次关注变更仅在本次访问中有效。','Could not save changes. They’ll last only for this visit.'):'';
    }
    function render(){
      find('.follow-message').textContent='';
      showSaveError();
      const list=sorted(ids).filter(id=>filter==='all'||(filter==='upcoming'?upcoming(schedule(id))&&!hasUpdate(id):hasUpdate(id)));
      updateCount(list.length);
      find('.follow-list').innerHTML=list.map(id=>{
        const status=schedule(id),[date,kind]=dateParts(status),event=status.event;
        const updated=hasUpdate(id),review=updated?event.review:null;
        const preview=!updated&&window.SugarEarnings.isPreheat(id);
        const label=updated?t('本季有什么变化','What changed this quarter'):
          preview?t('财报前先看什么','What to watch before earnings'):t('风味因子','Flavor Factor');
        const items=brews[id].watchItems;
        const watch=updated?[]:preview?
          (window.SugarEarningsPrep?.get(id,en)?.signals.slice(0,2)??items.slice(0,2).map(pair=>pair[Number(en)])):
          flavorFactors(id,en);
        const summary=review?.summary?.[en?'en':'zh'];
        const destination=new URL(link(id),location.href);destination.searchParams.set('from','following');
        const url=destination.pathname+destination.search+destination.hash;
        const dateInfo=status.sort!=='9999'&&(event.source||event.checked)
          ?`<button type="button" class="follow-date-info" data-date-info="${id}" aria-haspopup="dialog" aria-label="${escape(companyName(id)+' · '+t('财报日期说明','Earnings date details'))}"><span aria-hidden="true">i</span></button>`:'';
        const updateLink=updated?`<div class="follow-actions"><a href="${escape(review.url)}">${t('查看本季变化','Read the update')} <span aria-hidden="true">→</span></a></div>`:'';
        return `<article class="follow-card" data-company="${id}"><div class="follow-cup"><a href="${escape(url)}" aria-label="${escape(t('了解','Read about ')+companyName(id))}">${renderCup(id)}</a>${!updated&&upcoming(status)?`<time datetime="${escape(event.start)}">${date}</time><small>${kind}${dateInfo}</small>`:''}</div><div class="follow-content"><div class="follow-identity"><a href="${escape(url)}"><h2>${escape(companyName(id))}</h2><span>${escape(brews[id].ticker)}</span></a><button type="button" class="follow-heart" aria-pressed="true" data-follow-remove="${id}" aria-label="${escape(t('取消关注','Unfollow ')+companyName(id))}" title="${escape(t('取消关注','Unfollow'))}">${heart}</button></div><span class="follow-state${preview?' follow-watch-label':''}" role="status">${label}</span><div class="follow-watch">${summary?`<p>${escape(summary)}</p>`:''}${watch.map(([title,copy])=>`<p>${title?`<b>${escape(title)}</b>`:''}${escape(copy)}</p>`).join('')}</div>${updateLink}</div></article>`;
      }).join('')||`<div class="follow-empty">${heart}<h2>${!ids.length?t('先关注一家熟悉的公司','Start with a company you know'):filter==='updated'?t('还没有已发布的财报解读','No published earnings updates yet'):t('暂时没有已确认或预计的排期','No upcoming dates available yet')}</h2><p>${!ids.length?t('把想了解的公司放在这里，下次不用重新找。','Keep companies here so you can find them again next quarter.'):t('关注列表会保留，日期和解读确认后再更新。','Your follows stay here. Dates and analysis appear once confirmed.')}</p><button type="button" class="follow-add">${!ids.length?t('＋ 关注公司','＋ Follow a company'):t('管理关注公司','Manage following')}</button></div>`;
      if(picker.open)choices();
    }
    function showPicker(){query='';find('input').value='';choices();picker.showModal();find('input').focus();}
    root.addEventListener('click',e=>{
      const info=e.target.closest('[data-date-info]');
      if(info){
        const id=info.dataset.dateInfo,status=schedule(id),event=status.event;
        const [date,kind]=dateParts(status);
        find('#follow-date-title').textContent=companyName(id)+' · '+t('财报日期','Earnings date');
        find('.follow-date-details').innerHTML=`<p>${date} · ${kind}</p>
          ${status.kind==='estimated'?`<p>${t('预计日期，以公司官宣为准。','Estimated dates are subject to company confirmation.')}</p>`:''}
          ${event.checked?`<p>${t('核对日期：','Last checked: ')}${escape(event.checked)}</p>`:''}
          ${event.source?`<a href="${escape(event.source)}" target="_blank" rel="noopener noreferrer">${t('日期来源','Date source')} ↗</a>`:''}`;
        find('.follow-date-dialog').showModal();
        return;
      }
      const add=e.target.closest('.follow-add');if(add){showPicker();return;}
      if(e.target.closest('.follow-close,.follow-done')){picker.close();return;}
      const f=e.target.closest('[data-follow-filter]');if(f){filter=f.dataset.followFilter;root.querySelectorAll('[data-follow-filter]').forEach(b=>b.setAttribute('aria-pressed',b===f));render();return;}
      const b=e.target.closest('[data-follow-toggle],[data-follow-remove]');
      if(!b)return;
      const id=b.dataset.followToggle||b.dataset.followRemove;
      if(!b.dataset.followRemove){toggle(id);return;}
      // Persist immediately, but leave the card and keyboard focus in place until the next list render.
      let on;
      editingHeart=true;
      try{on=toggle(id)}finally{editingHeart=false}
      showSaveError();
      const state=b.closest('.follow-card').querySelector('.follow-state');
      state.dataset.original??=state.textContent;
      state.textContent=on?state.dataset.original:t('已取消关注，点空心爱心可恢复','Unfollowed. Tap the heart to follow again.');
      b.setAttribute('aria-pressed',String(on));
      const action=on?t('取消关注','Unfollow'):t('重新关注','Follow again');
      b.title=action;
      b.setAttribute('aria-label',action+(en?' ':'')+companyName(id));
      updateCount(root.querySelectorAll('.follow-heart[aria-pressed="true"]').length);
    });
    find('input').addEventListener('input',e=>{query=e.target.value;choices();});
    for(const dialog of [picker,find('.follow-date-dialog')])dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
    window.addEventListener('sugarshare-following-change',()=>{if(!editingHeart)render()});
    render();return render;
  }
  window.SugarFollow={init,homeCard,toggle,read,sorted,schedule,isFollowing:id=>ids.includes(id),isPersistent:()=>persistent};
  window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){read();window.dispatchEvent(new CustomEvent('sugarshare-following-change'));}});
  // Detail pages already declare their company on <html>.
  document.addEventListener(document.documentElement?.hasAttribute('data-company-detail')?'company-rendered':'DOMContentLoaded',()=>{
    const id=document.documentElement.dataset.brew;
    if(!id||!catalog.includes(id)||!document.querySelector('main.nv > header'))return;
    const en=document.documentElement.lang==='en';
    const button=document.createElement('button');button.type='button';button.className='detail-follow';
    document.querySelector('main.nv > header').append(button);
    const update=()=>{const on=ids.includes(id);button.innerHTML=heart+`<span>${on?(en?'Following':'已关注'):(en?'Follow':'关注')}</span>`;button.setAttribute('aria-pressed',on);button.setAttribute('aria-label',(on?(en?'Unfollow ':'取消关注'):(en?'Follow ':'关注'))+brews[id].name.split('|')[Number(en)]);button.title=button.getAttribute('aria-label');};
    const note=document.createElement('p');note.className='detail-follow-message';note.setAttribute('role','status');document.querySelector('main.nv > header').after(note);note.classList.add('detail-follow-status');
    button.onclick=()=>{const on=toggle(id);note.textContent=persistent?(on?(en?'Following.':'已关注。'):(en?'Unfollowed.':'已取消关注。')):(en?'Storage unavailable. This follow lasts for this page visit only.':'当前无法保存，关注仅在本次页面内有效。');};
    window.addEventListener('sugarshare-following-change',update);update();
  });
}
if(typeof companyDataReady==='undefined')setupFollowing();
else companyDataReady.then(setupFollowing).catch(showCardError);

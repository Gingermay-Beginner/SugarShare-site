// Resolve relative to this script so /en/ and GitHub Pages project paths share one feed.
const companyDataURL=new URL('data/v1/companies.public.json',document.currentScript.src);
const companyDataFallback='https://raw.githubusercontent.com/Gingermay-Beginner/SugarShare-site/main/data/v1/companies.public.json';
async function fetchCompanyData(url){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const response=await fetch(url,{cache:'no-cache',signal:controller.signal});
    if(!response.ok)throw Error('Company data HTTP '+response.status);
    const data=await response.json();
    installCards(data);
    return data;
  }finally{clearTimeout(timeout)}
}
const companyDataReady=(async()=>{
  const key='boba-cards:'+companyDataURL.pathname;
  // Reuse only the current tab's recent, validated homepage feed on a matching tap.
  const detail=document.documentElement.hasAttribute('data-company-detail');
  if(detail){
    try{
      const from=JSON.parse(sessionStorage.getItem('brew-origin'));
      const stamp=JSON.parse(sessionStorage.getItem(key+':home'));
      const age=Date.now()-stamp.time;
      if(from?.target===location.href && age>=0 && age<60000 && from.time>=stamp.time){
        const data=JSON.parse(localStorage.getItem(key));
        if(data?.dataVersion===stamp.version){
          installCards(data);
          return data.dataVersion;
        }
      }
    }catch{} // Missing storage or invalid data falls through to the network.
  }
  try{
    let data;
    try{data=await fetchCompanyData(companyDataURL)}
    catch(primaryError){
      console.warn('Trying public company data fallback',primaryError);
      data=await fetchCompanyData(companyDataFallback);
    }
    try{
      localStorage.setItem(key,JSON.stringify(data));
      if(!detail)sessionStorage.setItem(key+':home',JSON.stringify({version:data.dataVersion,time:Date.now()}));
    }catch{}
    return data.dataVersion;
  }catch(error){
    let saved;
    try{saved=JSON.parse(localStorage.getItem(key))}catch{}
    if(!saved)throw error;
    installCards(saved);
    console.warn('Using saved company data',saved.dataVersion,error);
    return saved.dataVersion;
  }
})();
function showCardError(error){
  console.error(error);
  if(!document.body){
    document.addEventListener('DOMContentLoaded',()=>showCardError(error),{once:true});
    return;
  }
  if(document.getElementById('company-load-error'))return;
  const en=document.documentElement.lang==='en'||new URLSearchParams(location.search).get('lang')==='en';
  const box=document.createElement('div');
  box.id='company-load-error';
  box.setAttribute('role','alert');
  box.style.cssText='position:fixed;inset:0;z-index:99999;background:white;display:grid;place-content:center;justify-items:center;gap:16px';
  box.textContent=en?'Could not load company cards.':'公司卡片加载失败，请检查网络。';
  const retry=document.createElement('button');
  retry.textContent=en?'Retry':'重新加载';
  retry.style.cssText='background:#191a19;color:white;border-radius:24px;padding:10px 24px';
  retry.onclick=()=>location.reload();
  box.append(retry);
  document.body.append(box);
}
async function loadCardDetail(files){
  try{
    await companyDataReady;
    // Classic scripts share bindings and must execute in their original order.
    await Promise.all(files.map(src=>new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.async=false;
      script.src=src;
      script.onload=resolve;
      script.onerror=()=>reject(Error('Could not load '+src));
      document.head.append(script);
    })));
    if(!document.querySelector('#taste .mix svg'))throw Error('Incomplete company card');
    document.dispatchEvent(new Event('company-rendered'));
  }catch(error){showCardError(error)}
}

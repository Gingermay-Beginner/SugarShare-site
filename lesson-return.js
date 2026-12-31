// Leave the More and earnings-preview routes unchanged.
(()=>{
  const params=new URLSearchParams(location.search);
  const company=params.get('company');
  const payback=params.get('from')==='payback' && document.documentElement.dataset.lesson==='pe';
  const sales=params.get('from')==='sales' && document.documentElement.dataset.lesson==='ps';
  const book=params.get('from')==='book' && document.documentElement.dataset.lesson==='pb';
  const valuation=payback||sales||book;
  const receipt=params.get('from')==='receipt' && params.get('topic')==='profit';
  if(!company || !/^[a-z0-9_-]+$/i.test(company) || !(valuation||receipt))return;
  const back=document.querySelector(valuation?'#tbBack':'#back');
  if(!back)return;
  const en=document.documentElement.lang.startsWith('en');
  const root=new URL('.',document.currentScript.src);
  const target=new URL(company==='nvda'?'nvda-b.html':'brew.html',root);
  target.searchParams.set('id',company);
  if(en)target.searchParams.set('lang','en');
  if(params.get('via')==='following')target.searchParams.set('from','following');
  target.hash=sales&&params.get('section')==='taste'?'taste':valuation?'payback':'price';
  back.href=target.href;
  back.ariaLabel=sales||book?(en?'Back to company':'返回公司详情'):payback?(en?'Back to payback years':'返回回本年数'):(en?'Back to company receipt':'返回公司小票');
  const previous=document.referrer && new URL(document.referrer);
  if(previous && previous.origin===location.origin && /\/(brew|nvda-b)\.html$/.test(previous.pathname) && history.length>1){
    back.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      history.back();
    });
  }
})();

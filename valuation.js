// Load the dictionary and the complete dated set together. Never mix generations.
let valuations={}, sweetnessSnapshot, valuationWords;
function installValuationData(data,words){
  if(data?.version!==3||!data.companies||!data.benchmarks||!words?.['sweet.mild'])throw Error('Incomplete valuation feed');
  if(!data.messages||/[<>]/.test(JSON.stringify([data,words])))throw Error('Invalid valuation text');
  const safeURL=url=>typeof url==='string'&&/^https:\/\/[^\s"<>]+$/.test(url);
  for(const ref of Object.values(data.benchmarks)){
    if(!safeURL(ref.source)||typeof ref.title!=='string')throw Error('Invalid benchmark');
  }
  for(const [id,row] of Object.entries(data.companies)){
    if(!Number.isFinite(row.now)||row.now<=0||!Array.isArray(row.past)||!row.reason||!row.boundary||
       !/^[A-Za-z0-9.]+$/.test(row.ticker)||![row.source,row.filing].every(safeURL)||
       !Object.hasOwn({M1:'PE',M2:'PE',M3:'PS',PRICE:'price',PB:'PB'},row.mode)||
       !/^\d{4}-\d{2}-\d{2}$/.test(row.date)||!Number.isInteger(row.fy)||
       (row.metric==='PE'&&(!(row.net_millions>0)||!(row.eps>0))))throw Error('Invalid valuation '+id);
  }
  valuations=data.companies;
  sweetnessSnapshot=data;
  valuationWords=words;
}
async function loadSweetness(url='./data/v1/valuation-snapshot.json'){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000);
  const key='boba-valuation-v3:'+new URL(url,document.baseURI).href;
  try{
    const pair=await Promise.all([url,String(url).replace('valuation-snapshot.json','valuation-i18n.json')].map(async path=>{
      const res=await fetch(path,{cache:'no-cache',signal:controller.signal});
      if(!res.ok)throw Error('Valuation HTTP '+res.status);
      return res.json();
    }));
    installValuationData(...pair);
    try{localStorage.setItem(key,JSON.stringify(pair))}catch{}
  }catch(error){
    try{installValuationData(...JSON.parse(localStorage.getItem(key)))}catch{console.warn('Valuation unavailable',error)}
  }finally{clearTimeout(timeout)}
}
function word(key,tr,params={}){
  const entry=valuationWords[key];
  return entry[tr('zh|en')].replace(/\{(\w+)\}/g,(_,k)=>params[k]??'—');
}
const sweetnessScale=['sweet.mild','sweet.30','sweet.half','sweet.70','sweet.full'];
function sweetnessIndex(own,external){
  const order=['Low','Mid','High'],a=order.indexOf(own),b=order.indexOf(external);
  return a<0||b<0||Math.abs(a-b)===2?null:a+b;
}
function sweetnessTitle(screen,tr){return word(sweetnessScale[screen.level]??'sweet.unrated',tr)}
function screenLabel(s,tr){
  return s.reliability.map(key=>word(key,tr)).join(' · ');
}
function screenSugar(id,ticker,tr){
  const row=valuations[id];
  if(row.ticker!==ticker)throw Error('Mismatched listing '+id);
  const {mode,metric,date,now,fy,excluded_fy:excluded=[]}=row;
  const points=[],valid=[];
  row.past.forEach((v,i)=>{
    if(Number.isFinite(v)&&v>0&&!excluded.includes(fy-i)){
      points.push('FY'+(fy-i)+' · '+v.toFixed(2)+'×');valid.push(v);
    }
  });
  valid.sort((a,b)=>a-b);
  const thin=valid.length<3,rank=valid.filter(v=>v<now).length/valid.length;
  const own=thin?'NA':rank<=.25?'Low':rank>=.75?'High':'Mid';
  const ref=sweetnessSnapshot.benchmarks[row.benchmark];
  const benchmark=ref&&ref.date===date&&ref.metric===metric&&ref.value>0&&Number.isFinite(ref.value)?
    {...ref,title:tr(ref.title)}:null;
  const ratio=benchmark?now/benchmark.value:null;
  const external=!benchmark||benchmark.peer?'NA':ratio<=.8?'Low':ratio>=1.25?'High':'Mid';
  const conflict=(own==='High'&&external==='Low')||(own==='Low'&&external==='High');
  const level=metric==='PE'&&['M1','M2'].includes(mode)?sweetnessIndex(own,external):null;
  const p=row.history_percentile;
  const locked=row.status==='Locked'&&mode==='M1'&&level!==null&&own===external&&row.rule_type==='continuous'&&
    row.history_sufficient===true&&row.basis_matched===true&&row.exceptions_cleared===true&&
    Number.isFinite(p)&&p>=0&&p<=1&&(p<.25?'Low':p>.75?'High':'Mid')===own&&
    ![.25,.75].includes(p)&&![.25,.75].includes(rank)&&![.8,1.25].includes(ratio)&&row.confirmed_level===level;
  const reliability=locked?['rel.locked']:mode==='M3'||mode==='PB'?['rel.proxy']:
    thin||!benchmark?['rel.insufficient']:mode==='M2'?['rel.prelim','rel.volatile']:['rel.prelim'];
  const msg=sweetnessSnapshot.messages;
  const reason=tr(locked?msg.locked:conflict?msg.conflict:mode==='PRICE'?row.reason:
    thin?msg.thin:metric==='PE'&&!benchmark?msg.missing:row.reason).replace('{n}',valid.length);
  return {mode,metric,level,conflict,thin,valid,points,now,date,own,external,benchmark,locked,reason,reliability,excluded};
}
function anchorSummary(s,tr){
  const pos=key=>tr({Low:'偏低|low',Mid:'居中|mid-range',High:'偏高|high'}[key]);
  if(s.metric!=='PE'||s.thin||!s.benchmark)return s.reason;
  const label=pos(s.own);
  return word('read.anchors',tr,{self_label:label[0].toUpperCase()+label.slice(1),primary_benchmark:s.benchmark.title,ext_label:pos(s.external)});
}
function historyMedian(values){
  const middle=values.length/2;
  return (values[Math.floor(middle)]+values[Math.ceil(middle)-1])/2;
}
function sugarRangeLabel(metric,periods,tr){
  if(metric==='price')return tr('近期股价区间|Recent price range');
  return tr(`过去 ${periods} 年区间|Past ${periods} years`);
}
function sugarRulers(screen,metric,tr,format,periods){
  const {valid,now,benchmark}=screen;
  const low=valid[0]??now,high=valid.at(-1)??now;
  const isPE=metric==='PE'&&screen.mode==='M1';
  const ref=benchmark?.value;
  const focus=Math.max(now,ref??0);
  const origin=isPE&&focus>52?Math.floor(Math.min(low,now,ref??Infinity)/10)*10:0;
  const ceiling=Math.max(focus,Math.min(high,Math.max(low*1.25,focus*1.8)));
  const span=ceiling-origin;
  const base=10**Math.floor(Math.log10(span/40));
  const unit=isPE?([1,2,5,10,20,50,100].find(x=>span<=48*x)??Math.ceil(span/48)):
    [1,1.25,1.5,2,2.5,3,4,5,6,8,10].map(x=>x*base).find(x=>x*40>=span);
  const slots=Math.max(24,Math.ceil(span/unit),Math.ceil((now-origin)/unit)+2);
  const end=origin+unit*slots;
  const ruler=(from,to,kind)=>{
    const dots=Array.from({length:slots},(_,i)=>{
      const start=origin+i*unit;
      if(kind==='range-tube' && start+unit<=from)return '<i class="below-range"></i>';
      return start<to?'<i></i>':'<i class="after-end"></i>';
    }).join('');
    return `<div class="sugar-rule ${kind}${to>end?' over':''}" aria-hidden="true"><div class="track">${dots}</div></div>`;
  };
  const step=Number(unit.toPrecision(4));
  const measure=tr({PE:'当前值|Current',PS:'当前市销率|Current P/S',PB:'当前市净率|Current P/B'}[metric]);
  const summary=screen.conflict?screen.reason:screen.metric==='PE'?anchorSummary(screen,tr):screen.reason;
  return `<figure class="timeline" style="--slots:${slots};--years:${slots};--position:${(now-origin)/(end-origin)}">
    <div class="line sugar-heading"><h3>${measure}</h3><strong>${isPE?tr('约 |About '):''}${format(now)}</strong></div>
    <div class="sugar-rulers">
    ${ruler(origin,now,'current-tube')}
    ${screen.thin?`<div class="line sugar-heading"><h3>${tr('有效财年末|Valid year-ends')}</h3></div>${screen.points.map(point=>`<div class="line sugar-heading"><h3>${point}</h3></div>`).join('')}`:`
    <div class="line sugar-heading"><h3>${sugarRangeLabel(metric,periods,tr)}</h3><strong>${format(low)} – ${format(isPE?Number(high.toFixed(1)):high)}</strong></div>
    ${ruler(low,high,'range-tube')}`}
    ${benchmark?`<div class="line sugar-heading"><h3>${benchmark.title}${benchmark.peer?tr(' · 同业代理| · Peer proxy'):''}</h3><strong>≈ ${format(ref)}</strong></div>
    ${ruler(origin,ref,'external')}`:''}
    </div>
    ${benchmark?'':`<div class="line sugar-heading"><h3>${tr('外部参照|Benchmark')}</h3><strong>${tr('暂无可比数据|No comparable data')}</strong></div>`}
    <figcaption>${tr('1 颗珍珠 ≈ |1 pearl ≈ ')}${isPE?step+tr(' 年|'+(step===1?' year':' years')):step+'×'}${origin?' · '+tr('起点 |From ')+format(origin):''}${high>end?tr(' · 渐隐为超出范围| · Fade = beyond scale'):''}</figcaption>
    <div class="sugar-summary">${summary.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
  </figure>`;
}

function valuationPearls(years){
  const top=46,bot=236,k=16/190,xl=y=>40-(bot-y)*k,xr=y=>160+(bot-y)*k,H=bot-top-8;
  const full=Math.floor(years+1e-9),frac=years-full,n=full+(frac>.05?1:0);
  const rowsFor=(r,step)=>{const d=2*r+1.5,rows=[];let row=0,c=0;while(c<n&&row<80){const cy=bot-3-r-row*step,L=xl(cy)+r+3,R=xr(cy)-r-3,off=row%2?d/2:0;const cnt=Math.min(n-c,Math.max(1,Math.floor((R-L-off)/d)+1));rows.push(cnt);c+=cnt;row++}return rows};
  let lo=1,hi=50;
  for(let it=0;it<30;it++){const r=(lo+hi)/2,rows=rowsFor(r,(2*r+1.5)*.88);const h=2*r+(rows.length-1)*(2*r+1.5)*.88;if(h<=H)lo=r;else hi=r}
  const r=lo,d=2*r+1.5,rows=rowsFor(r,d*.88),step=rows.length>1?Math.min(d,(H-2*r)/(rows.length-1)):0;
  const ps=[];rows.forEach((cnt,ri)=>{const cy=bot-3-r-ri*step,L=xl(cy)+r+3,R=xr(cy)-r-3,w=(cnt-1)*d,x0=(L+R-w)/2;for(let q=0;q<cnt;q++)ps.push({x:x0+q*d,y:cy,r,h:1})});
  if(frac>.05)ps[n-1].h=frac;
  return ps;
};

function peCaptions(tr){
  return [
    tr('按最近 12 个月的净利润计算|Based on the past 12 months’ earnings'),
    tr('按上一完整财年的净利润计算|Based on last fiscal year’s earnings'),
    tr('按未来 12 个月的预计净利润计算|Based on the next 12 months’ estimated earnings')
  ];
}
function pePanel(value,caption,tr,status='',mode=null){
  const years=value?.toFixed(2);
  const unit=Math.max(1,Math.ceil(value/500));
  const dots=status?'<text x="100" y="147" text-anchor="middle" font-size="36" fill="var(--ink-2)">—</text>':valuationPearls(value/unit).map(({x,y,r,h})=>{
    const shape=h===1?`<circle r="${r}"/>`:
      `<circle r="${r}" fill="none" stroke="currentColor"/><svg x="-${r}" y="-${r}" width="${2*r*h}" height="${2*r}" overflow="hidden"><circle cx="${r}" cy="${r}" r="${r}"/></svg>`;
    return `<g class="pe-dot" transform="translate(${x} ${y})">${shape}</g>`;
  }).join('');
  return `<div class="pe-caption"><span>${caption}</span>${peCaptions(tr).map(text=>`<span aria-hidden="true">${text}</span>`).join('')}</div>
    <svg class="pe-cup" viewBox="16 38 168 204" aria-hidden="true">
      <g fill="currentColor">${dots}</g>
      <path d="M24 46H176L161.35 220Q160 236 144 236H56Q40 236 38.65 220Z M21 46H179" stroke="var(--ink-2)" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>
    <div class="pe-result">${status?'<strong>'+status+'</strong>':mode==='M2'?'<strong>'+word('read.volatile',tr,{pe:years})+'</strong>':'<strong>'+word('read.standard',tr,{payback_yrs:Math.round(value)})+'</strong><span>P/E '+years+'×'+(mode?' · TTM':'')+'</span>'}</div>
    ${status?'':`<div class="pe-legend"><span class="pe-key">${tr('杯子 = 市值|Cup = market cap')}</span>
      <span class="pe-key pearl">${tr('1 颗珍珠 ≈ '+unit+' 年净利润|1 pearl ≈ '+unit+(unit===1?' year':' years')+' of earnings')}</span></div>`}
    <small class="pe-disclaimer">${tr("假设利润不变，实际回本时间仅供参考|Assumes flat earnings. Payback is an estimate.")}</small>`;
}
function peTabs(now,tr,mode){
  const labels=[[1,'静态|Last FY'],[0,'滚动 TTM|TTM']];
  return `<div class="pe-tabs" role="group" aria-label="${tr('市盈率口径|P/E basis')}">${labels.map(([i,label])=>`<button type="button" data-pe="${i}" aria-pressed="${i===0}">${tr(label)}</button>`).join('')}</div>
    <div class="pe-output" aria-live="polite">${pePanel(now,peCaptions(tr)[0],tr,'',mode)}</div>
    <div popover id="pe-dates" aria-labelledby="pe-dates-title">
      <button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="pe-dates" popovertargetaction="hide"></button>
      <strong id="pe-dates-title">${tr('数据日期不同|Different data dates')}</strong>
      <p></p>
    </div>`;
}
function updatePePanel(output,html){
  const old=[...output.querySelectorAll('.pe-dot')];
  output.innerHTML=html;
  if(!output.animate || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=output.querySelector('.pe-cup > g');
  const dots=[...layer.querySelectorAll('.pe-dot')];
  const count=Math.max(old.length,dots.length);
  const pose=(x,y,scale)=>`translate(${x}px,${y}px) scale(${scale})`;
  for(let i=0;i<count;i++){
    const before=old[i],after=dots[i],node=after||before;
    const start=(before||after).transform.baseVal.getItem(0).matrix;
    const end=node.transform.baseVal.getItem(0).matrix;
    const radius=Number(node.firstElementChild.getAttribute('r'));
    const ratio=before?Number(before.firstElementChild.getAttribute('r'))/radius:0;
    const delay=75*(after?i:count-i)/count;
    if(!after){
      node.removeAttribute('class');
      layer.append(node);
    }
    const motion=node.animate([
      {transform:pose(start.e,start.f-(before?0:9),ratio),opacity:before?1:0},
      {transform:pose(end.e,end.f+(after?0:5),after?1:0),opacity:after?1:0}
    ],{duration:after?340:200,delay,easing:'cubic-bezier(.22,.72,.28,1)',fill:'backwards'});
    if(!after)motion.onfinish=()=>node.remove();
    if(before&&after&&node.children.length>1){
      const width=el=>Number(el.children[1]?.getAttribute('width')??2*el.firstElementChild.getAttribute('r'));
      node.children[1].animate([{width:width(before)/ratio+'px'},{width:width(node)+'px'}],{duration:340,easing:'ease-out'});
    }
  }
}
function forwardPeRow(data,ticker,now=Date.now()){
  if(data?.version!==1 || data.provider!=='GuruFocus' || data.metric!=='forward_pe_ratio')return null;
  const row=data.companies?.[ticker];
  if(!Number.isFinite(row?.value)||row.value<=0||row.value>10000)return null;
  const time=Date.parse(row.date+'T00:00:00Z');
  if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==row.date||
     time>now||now-time>=8*86400000)return null;
  return row;
}
async function loadForwardPe(){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),4500);
  try{
    const response=await fetch('./data/v1/forward-pe.json',{signal:controller.signal,cache:'no-cache'});
    if(!response.ok)throw Error('Forward P/E unavailable');
    return await response.json();
  }finally{clearTimeout(timeout)}
}
function bindPeTabs(id,ticker,tr){
  const tabs=document.querySelector('.pe-tabs');
  if(!tabs)return;
  const output=document.querySelector('.pe-output');
  const ttm=output.innerHTML;
  const label=tabs.parentElement.querySelector('.card-lesson > span');
  const defaultLabel=label?.textContent;
  function syncLesson(value){
    if(!label)return;
    const n=Number(value?.toFixed(2));
    if(!Number.isFinite(n) || n<=0){label.textContent=defaultLabel;return}
    label.textContent=tr(`市盈率 ${n} 倍，要等 ${n} 年回本吗？|Does ${n}× P/E mean ${n} years to break even?`);
    if(label.scrollWidth>label.clientWidth || label.offsetHeight>24)
      label.textContent=tr(`${n} 倍，要等 ${n} 年回本吗？|${n}× P/E = ${n} years?`);
  }
  const show=(html,value)=>{
    updatePePanel(output,html);
    syncLesson(value);
  };
  const {date,now}=screenSugar(id,ticker,tr);
  syncLesson(now);
  const stamp=tabs.parentElement.querySelector(".line small");
  function showDate(value,label){
    stamp.textContent=value;
    if(!date || value===date)return;
    const info=document.createElement('button');
    info.type='button';
    info.className='info';
    info.setAttribute('popovertarget','pe-dates');
    info.setAttribute('aria-label',tr('查看数据日期|See data dates'));
    info.textContent='ⓘ';
    stamp.append(info);
    document.querySelector('#pe-dates p').textContent=label+' '+value+' · '+tr('滚动市盈率|TTM P/E')+' '+date;
  }
  let caps,forecast,revision=0;
  // The two default buttons fill the row until this ticker has a valid forecast.
  loadForwardPe().then(data=>{
    forecast=forwardPeRow(data,ticker);
    if(!forecast || !tabs.isConnected)return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.pe='2';
    button.setAttribute('aria-pressed','false');
    button.textContent=tr('动态|Forward');
    tabs.append(button);
  }).catch(()=>{/* Optional feed is absent on public or offline builds. */});
  tabs.addEventListener('click',async event=>{
    const button=event.target.closest('button[data-pe]');
    if(!button||button.getAttribute('aria-pressed')==='true')return;
    const request=++revision;
    output.style.minHeight=output.getBoundingClientRect().height+'px';
    for(const item of tabs.children)item.setAttribute('aria-pressed',String(item===button));
    stamp.textContent=button.dataset.pe==='0'?date:'';
    if(button.dataset.pe==='0'){show(ttm,now);return}
    if(button.dataset.pe==='2'){
      const caption=peCaptions(tr)[2];
      const row=forecast;
      showDate(row.date,tr('动态市盈率|Forward P/E'));
      show(pePanel(row.value,caption,tr),row.value);
      const note=output.querySelector('small');
      const source=document.createElement('a');
      source.href='https://www.gurufocus.com/term/forward-pe-ratio/'+(ticker==='00700'?'HKSE:00700':encodeURIComponent(ticker));
      source.target='_blank';
      source.rel='noopener noreferrer';
      source.textContent='GuruFocus';
      note.replaceChildren(source,tr(' · 预测可能变化，实际回本时间仅供参考| · Forecasts may change. Payback is an estimate.'));
      return;
    }
    syncLesson(null);
    const [fy,profit]=valuations[id].annual||[];
    const basis=peCaptions(tr)[1];
    const missing=pePanel(null,basis,tr,tr('暂无数据|No data'));
    if(!(profit>0) || fy!==valuations[id].fy){show(missing);return}
    output.querySelector('.pe-result').textContent=tr('加载中…|Loading…');
    try{
      caps??=fetch('./data/v1/market-caps.json').then(r=>r.json());
      const row=(await caps).companies[id];
      if(request!==revision)return;
      if(!row?.date || row.ticker!==ticker || !Number.isFinite(row.marketCapUSD) || row.marketCapUSD<=0){
        show(missing);
        return;
      }
      showDate(row.date,tr('市值|Market cap'));
      const multiple=row.marketCapUSD/profit;
      show(pePanel(multiple,basis,tr),multiple);
    }catch{
      caps=null;
      if(request===revision)show(missing);
    }
  });
}

function valuationHelp(row,s,tr,id='sugar-help'){
  const w=k=>word(k,tr),label=screenLabel(s,tr),title=sweetnessTitle(s,tr);
  const method={PE:'P/E · TTM',PS:'P/S · TTM',PB:'P/B',price:tr('收盘价|Close')}[row.metric];
  const period=row.metric==='price'?'':tr(' · 5 年窗口，'+s.valid.length+' 个有效财年末| · 5 years, '+s.valid.length+' valid year-ends');
  return `<button type="button" class="sugar-status" popovertarget="${id}">${label}
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg></button>
    <div popover class="valuation-help" id="${id}" aria-labelledby="${id}-title">
    <button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="${id}" popovertargetaction="hide"></button>
    <strong id="${id}-title">${label} · ${title}</strong>
    <h4>${w('help.reason')}</h4><p>${s.reason}</p>
    <h4>${w('help.boundary')}</h4><p>${tr(row.boundary)}</p>
    <h4>${w('help.basis')}</h4><p>${method}${period} · ${s.date}</p>
    <small>${w('help.footer')}</small></div>`;
}
function historicalValuation(id,ticker,tr){
  const row=valuations[id],s=screenSugar(id,ticker,tr);
  const {mode,metric,now,date,valid,benchmark,level}=s;
  const value=now.toFixed(2),price=metric==='price',pe=metric==='PE';
  const name={M1:'mode.1',M2:'mode.2',M3:'mode.3',PB:'mode.pb',PRICE:'mode.price'}[mode];
  const w=(k,args)=>word(k,tr,args),summary=anchorSummary(s,tr);
  const labels=level==null?'<b>'+sweetnessTitle(s,tr)+'</b>':
    '<div class="sugar-scale">'+sweetnessScale.map((k,i)=>'<span class="tag receipt-tag'+(i===level?s.locked?' locked':' candidate':'')+'">'+w(k)+'</span>').join('')+'</div>';
  const cross=mode==='M2'&&row.ps>0?w('read.cross',{ps:row.ps.toFixed(2)})+
    (Number.isFinite(row.ocf_millions)?' '+tr('近 12 个月经营现金流 |TTM operating cash flow ')+row.currency+' '+row.ocf_millions.toLocaleString('en-US')+tr(' 百万| million'):''):'';
  const secondary=row.show_nasdaq_subline===true&&row.secondary_benchmark?
    '<small>'+w('read.secondary',{secondary_benchmark:tr(row.secondary_benchmark),nasdaq_note:tr(row.nasdaq_note)})+'</small>':'';
  const proxy=row.peer_scope&&row.peer_range?w('read.peer',{peer_scope:tr(row.peer_scope),peer_range:tr(row.peer_range)}):tr(row.peer_note??'|');
  const main=pe?peTabs(now,tr,mode):
    '<div class="valuation-metric"><strong>'+(price?'USD '+value:metric==='PB'?'P/B '+value+'×':w('read.proxy',{proxy_metric:'P/S',proxy_val:value}))+'</strong></div>';
  const fmt=x=>pe&&mode==='M1'?Number(x.toFixed(2))+tr(' 年| yrs'):x.toFixed(2)+'×';
  const missing=row.past.flatMap((v,i)=>v==null||s.excluded.includes(row.fy-i)?['FY'+(row.fy-i)]:[]);
  const delta=benchmark&&!benchmark.peer?(now/benchmark.value-1)*100:null;
  const method=pe?tr('股价除以过去 12 个月每股收益。|Share price divided by trailing 12-month earnings per share.'):
    metric==='PS'?tr('市值除以过去 12 个月收入。收入不等于利润。|Market cap divided by trailing sales. Sales are not profit.'):tr(row.boundary);
  return `<article class="valuation-summary"${mode==='M2'?' data-volatile':''}>
    <small class="metric-term">${w(name)}</small>
    <div class="line"><h2>${pe?tr(mode==='M2'?'盈利波动较大|Volatile earnings':'回本年数|Payback Years'):tr(price?'收盘价|Closing price':'估值参照|Valuation reference')}</h2><small>${date}</small></div>
    ${main}<p>${pe?summary:proxy+' '+tr(row.boundary)}</p>${secondary}
    ${cross?'<p>'+tr(row.reason)+'</p><small>'+cross+'</small>':''}</article>
    <article class="own-history sweetness">
    <small class="metric-term">${tr('相对估值|Relative valuation')}</small>
    <div class="line"><h2>${tr('甜度|Sweetness')}</h2><button class="info" popovertarget="method" aria-label="${tr('计算口径与来源|Method and source')}">ⓘ</button></div>
    <small class="pe-subtitle">${tr('市场对这家公司的预期有多高？|How high are the market’s expectations?')}</small>
    <div popover id="method" aria-labelledby="method-title">
    <div id="method-title">${tr('甜度解读|Understanding sweetness')}</div><div class="method-body">
    <strong>${sweetnessTitle(s,tr)}</strong><p>${s.reason}</p><p>${method}</p>
    <p>${date} · ${price?'USD '+value:metric[0]+'/'+metric[1]+' '+value+'×'}</p>
    ${price?'':'<p>'+tr('过去 5 年有效样本|Valid year-ends in five years')+' · '+s.points.join(' / ')+'</p>'}
    ${valid.length>=3?'<p>'+tr('中位数 |Median ')+historyMedian(valid).toFixed(2)+'×</p>':''}
    ${missing.length?'<p>'+tr('无有效倍数或不可比，已剔除 |Missing or incomparable, excluded ')+missing.join(', ')+'</p>':''}
    ${benchmark?'<p>'+benchmark.title+' · '+benchmark.date+' · '+benchmark.value+'× '+(delta==null?proxy:(delta>0?'+':'')+delta.toFixed(1)+'%')+'</p>':''}
    ${pe?'<details class="rating-method"><summary>'+tr('计算方法与评级依据|How the rating works')+'</summary><p>'+tr('严格低于当前市盈率的年末样本占比不超过 25% 为偏低，至少 75% 为偏高。相对基准不超过 0.8 倍为偏低，至少 1.25 倍为偏高。两项相反时暂不定档。|The share of year-ends strictly below current P/E is low at ≤25% and high at ≥75%. Relative to the benchmark, ≤0.8 is low and ≥1.25 is high. Opposite signals are unrated.')+'</p></details>':''}
    <footer>${tr('来源|Sources')} · <a href="${row.filing}">${tr('公司披露|Filing')}</a> · <a href="${row.source}">Stock Analysis</a>
    ${benchmark?'<a href="'+benchmark.source+'">'+benchmark.title+'</a>':''}</footer></div></div>
    <div class="receipt-badges sugar-levels">${labels}${valuationHelp(row,s,tr)}</div>
    ${price?'<p>'+s.reason+'</p>':sugarRulers(s,metric,tr,fmt,5)}
    <small class="sugar-disclaimer">${w('help.footer')}</small></article>`;
}

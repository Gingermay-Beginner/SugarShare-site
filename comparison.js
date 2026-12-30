// The preview is presentation-only. No subscription or payment state is changed.
window.SugarComparison=(()=>{
  const en=document.documentElement.lang==='en';
  const t=(zh,english)=>en?english:zh;
  const tr=text=>text.split('|')[Number(en)];
  const feed=new URL('data/v1/valuation-snapshot.json',document.currentScript.src);
  let loading;
  const unavailable=t('暂无可比数据','No comparable data');
  function mode(){
    return typeof previewingPass==='function'&&previewingPass()?'pass':window.SugarDevbox.comparison();
  }
  function limit(){return mode()==='pass'?5:2}
  function resultIds(raw,allowed){
    return [...new Set(raw.split(','))].filter(allowed).slice(0,limit());
  }
  function syncColumns(heading,charts){
    for(const [source,target] of [[heading,charts],[charts,heading]]){
      source.addEventListener('scroll',()=>{
        if(Math.abs(target.scrollLeft-source.scrollLeft)>.5)target.scrollLeft=source.scrollLeft;
      },{passive:true});
    }
  }
  function preview(){
    return `<section class="compare-lock">
      <h2>${t('营收与同比增速','Revenue and year-over-year growth')}</h2>
      <div class="compare-teaser">${t('逐年对比最多 5 家公司的营收和净利润','Compare annual revenue and net income for up to 5 companies.')}</div>
      <button class="topping-toggle" type="button" aria-haspopup="dialog">${bobaPassIcon}<strong>${t('畅饮卡 · 解锁完整对比','Boba Pass · Unlock full comparison')} →</strong></button>
      <p>${t('还可对比甜度、饮用须知、风味因子和历史趋势','Also compare sweetness, risks, flavor factors and historical trends.')}</p>
    </section>`;
  }
  function attach(root){
    root.querySelector('.compare-lock button').onclick=showToppingRequired;
  }
  function details(ids,cell,esc){
    const rows=(heading,render)=>'<h2>'+heading+'</h2>'+ids.map((id,i)=>cell(i,render(id)||unavailable,' compare-note')).join('');
    const questions=(heading,items)=>{
      const titles=[...new Set(items.flatMap(list=>list.map(([title])=>title)))];
      const answers=title=>items.map((list,i)=>{
        const text=list.find(([question])=>question===title)?.[1];
        return cell(i,text?esc(text):unavailable,' compare-note compare-answer');
      }).join('');
      return '<h2>'+heading+'</h2>'+(titles.length?titles.map(title=>
        '<h3 class="compare-question">'+esc(title)+'</h3>'+answers(title)
      ).join(''):answers(''));
    };
    const risks=ids.map(id=>{
      const notes=(menu29[id]??brews[id])?.readingNotes?.[en?'en':'zh'];
      return [
        [t('最怕哪件事翻车','What could go wrong?'),notes?.risk||tr(brews[id]?.risks||'')],
        [t('账面容易出现什么假象','What could skew the numbers?'),notes?.distortion]
      ];
    });
    return rows(t('甜度','Sweetness'),id=>brews[id]?'<div data-compare-sugar>'+t('加载中…','Loading…')+'</div>':'')+
      questions(t('饮用须知','Before You Sip'),risks)+
      questions(t('风味因子','Flavor Factor'),ids.map(id=>brews[id]?flavorFactors(id,en):[]));
  }
  function loadValues(root,esc){
    const targets=root.querySelectorAll('[data-compare-sugar]');
    if(!targets.length)return;
    loading??=loadSweetness(feed);
    loading.then(()=>{
      for(const target of targets){
        if(!target.isConnected)continue;
        const id=target.closest('[data-brew]').dataset.brew;
        const base=valuations[id];
        if(!base||base.ticker!==brews[id]?.ticker){target.textContent=unavailable;continue}
        const screen=screenSugar(id,brews[id].ticker,tr);
        const {date,valid,salesRef}=screen;
        const now=salesRef?.multiple??screen.now;
        const format=value=>!screen.family?'$'+value.toFixed(2):value.toFixed(2)+'×';
        const tier=sweetnessTitle(screen,tr);
        const metric=salesRef?'P/S':{PE:'P/E',PS:'P/S',PB:'P/B',price:t('股价','Price')}[base.metric];
        target.innerHTML='<b>'+esc(tier)+'</b>'+
          valuationHelp(base,screen,tr,'sugar-help-'+id)+
          '<p><strong>'+metric+' '+format(now)+'</strong><br>'+esc(date)+'</p>'+
          (!valid.length?'':screen.thin?'<p>'+screen.points.join('<br>')+'</p>':valid.length?'<p>'+sugarRangeLabel(base.metric,base.past.length,tr)+'<br><strong>'+format(valid[0])+' – '+format(valid.at(-1))+'</strong></p>':'');
      }
    });
  }
  const capsURL=new URL('market-caps.json',feed);
  let caps={};
  async function refreshCaps(){
    try{
      const response=await fetch(capsURL,{cache:'no-cache'});
      if(!response.ok)throw Error(response.status);
      const {companies}=await response.json();
      caps=Object.fromEntries(Object.entries(companies).filter(([,q])=>Number.isFinite(q.marketCapUSD)&&q.marketCapUSD>0&&Number.isFinite(q.changePct)));
    }catch(error){console.warn('Using map examples where available',error)}
  }
  function sharedCapDate(rows){
    const date=rows[0]?.marketCapUSDDate;
    return date&&rows.every(row=>row?.marketCapUSDDate===date)?date:'';
  }
  function company(id,all){
    const q=caps[id];
    // The legacy Tencent example is in CNY. Never scale it as a USD quote.
    if(!q)return id==='tencent'?null:all[id];
    return {...all[id],id,name:brews[id]?.name.split('|')[Number(en)]??all[id]?.name,
      ticker:q.ticker,marketCapUSDDate:q.date,cap:q.marketCapUSD/1e8,region:'gl',chg:q.changePct,quoteDate:q.date};
  }
  // A single scale for all blocks. Companies below the readable area
  // threshold are rendered as text-sized pills outside the area encoding.
  function layout(rows,width,scale){
    const items=rows.map(c=>({c,area:scale*c.cap})).sort((a,b)=>b.area-a.area);
    // Pick row breaks that keep labels readable and avoid long thin strips.
    const n=items.length, best=Array(n+1).fill(Infinity),next=[];
    best[n]=0;
    for(let i=n-1;i>=0;i--){
      let sum=0;
      for(let j=i;j<n;j++){
        sum+=items[j].area;
        const h=sum/width;
        if(items[j].area/h<64&&j>i)break;
        const cost=best[j+1]+(h<48?1e4:0)+items.slice(i,j+1).reduce((a,item)=>a+Math.log(item.area/(h*h))**2,0);
        if(cost<best[i]){best[i]=cost;next[i]=j+1}
      }
    }
    const tiles=[];
    let height=0;
    for(let i=0;i<n;i=next[i]){
      const row=items.slice(i,next[i]);
      const sum=row.reduce((a,item)=>a+item.area,0);
      const h=Math.max(48,sum/width);
      let x=0;
      for(const {c,area} of row){
        const w=width*area/sum;
        tiles.push({c,x,y:height,w,h});
        x+=w;
      }
      height+=h;
    }
    return {tiles,height};
  }
  function draw(el,groups,all,tickers,selection,color,pct,esc){
    const width=el.clientWidth;
    if(!width)return;
    const [lead,...rest]=Object.values(groups);
    const first=lead.map(row=>row[0]);
    const others=[...new Set([...rest.flat().map(row=>row[0]),...(brews.tencent?['tencent']:[]),...drinkGroups.flatMap(g=>g[2]).filter(id=>brews[id])])].filter(id=>!first.includes(id));
    const canvas=document.createElement('canvas').getContext('2d');
    const font=getComputedStyle(el).fontFamily;
    const lookup=id=>company(id,all)??{id,name:brews[id].name.split('|')[Number(en)]};
    const largest=Math.max(1,...first.concat(others).map(id=>lookup(id).cap||0));
    const scale=width*145/largest;
    const sectors=[
      [Object.keys(groups)[0],first],
      [t('AI 与芯片','AI & chips'),['ant','tsm','pltr']],
      [t('航天与卫星','Space & satellites'),['spcx']],
      [t('零售与电商','Retail & e-commerce'),['wmt','cost','baba','pdd','shop']],
      [t('金融与支付','Finance & payments'),['brkb','visa','pypl','coin']],
      [t('食品、饮料与烟草','Food, beverages & tobacco'),['cola','mcd','sbux','mo']],
      [t('社交、影音与游戏','Social, media & gaming'),['tencent','nflx','dis','spot','ntdo']],
      [t('美妆与时尚','Beauty & fashion'),['hermes','loreal','nke']],
      [t('医疗健康','Health care'),['unh']],
      [t('新能源汽车','Electric vehicles'),['byddy','li','nio','rivn']]
    ];
    const remaining=new Set([...first,...others]);
    const describe=c=>[c.name,c.id==='tencent'?'HK · 00700':c.ticker||tickers[c.id],c.marketCapUSDDate?'$'+(c.cap/10).toFixed(1)+'B':'',Number.isFinite(c.chg)?pct(c.chg):'',c.quoteDate].filter(Boolean).join(' · ');
    let html='';
    function section(label,ids){
      const sorted=ids.filter(id=>remaining.delete(id)).map(lookup).sort((a,b)=>(b.cap||0)-(a.cap||0));
      const rows=sorted.filter(c=>c.cap*scale>=2700);
      if(rows.reduce((sum,c)=>sum+c.cap*scale,0)<width*48)rows.length=0;
      const small=sorted.slice(rows.length);
      if(!sorted.length)return;
      html+=`<section class="map-sector"><h2>${esc(label)}</h2>`;
      const {tiles,height}=layout(rows,width,scale);
      if(tiles.length)html+=`<div class="map-blocks" style="height:${height}px">`;
      for(const {c,x,y:top,w,h} of tiles){
        const symbol=c.ticker||brews[c.id]?.ticker||tickers[c.id];
        const size=Math.max(12,Math.min(20,Math.floor(Math.sqrt(w*h)/5)));
        const measure=(text,px)=>{canvas.font='700 '+px+'px '+font;return canvas.measureText(text).width};
        const name=c.name||symbol;
        const text=measure(name,12)<=w-16?name:symbol;
        let px=size;
        while(px>10&&measure(text,px)>w-14)px--;
        const change=Number.isFinite(c.chg)?pct(c.chg):'';
        const show=change&&h>=60&&measure(change,11)<=w-14;
        const title=describe(c);
        html+=`<button type="button" class="tile" data-id="${c.id}" aria-pressed="${selection.has(c.id)}" title="${esc(title)}" aria-label="${esc(title)}" style="left:${x+1}px;top:${top+1}px;width:${w-2}px;height:${h-2}px;background:${color(c.chg)}"><span class="n" style="font-size:${px}px">${esc(text)}</span>${show?`<span class="p" style="font-size:${Math.max(11,px*.7)}px">${change}</span>`:''}</button>`;
      }
      if(tiles.length)html+='</div>';
      if(small.length){
        const buttons=small.map(c=>{
          const title=esc(describe(c));
          return `<button type="button" class="tile map-pill" data-id="${c.id}" aria-pressed="${selection.has(c.id)}" title="${title}" aria-label="${title}" style="background:${color(c.chg)}"><span class="n">${esc(c.name)}</span>${Number.isFinite(c.chg)?`<span class="p">${pct(c.chg)}</span>`:''}</button>`;
        });
        html+=`<div class="map-pills">${buttons.join('')}</div>`;
      }
      html+='</section>';
    }
    for(const [label,ids] of sectors)section(label,ids);
    if(remaining.size)section(t('其他','Other'),[...remaining]);
    el.innerHTML=html;
    const dates=[...new Set(Object.values(caps).map(q=>q.date))].sort();
    document.getElementById('dayChip').textContent=dates.length?(dates.length===1?dates[0]:dates[0]+' – '+dates.at(-1)):t('示例市值','Sample market caps');
  }
  // Historical cost of revenue, USD millions. Match the FY revenue before using it.
  // https://www.microsoft.com/investor/reports/ar24/index.html
  // https://www.microsoft.com/investor/reports/ar25/index.html
  // https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm
  const annualCosts={
    msft:{2022:[198270,62650],2023:[211915,65863],2024:[245122,74114],2025:[281724,87831]},
    amzn:{2022:[513983,288831],2023:[574785,304739],2024:[637959,326288]}
  };
  function marginForYear(id,card,year){
    const receipt=card.receiptPeriod||card.period;
    if(!year||receipt==='FY'+year)return card;
    const i=card.years?.map(String).indexOf(year)??-1;
    const revenue=card.rev?.[i],profit=card.prof?.[i];
    const result={...card,receiptPeriod:'FY'+year,ttmLoss:false,per100:null};
    if(i<0||!Number.isFinite(revenue)||revenue<=0||!Number.isFinite(profit))return result;
    const net=Math.round(profit/revenue*1000);
    result.netMargin=net/10;
    const cost=card.cost?.[i];
    const costs=Number.isFinite(cost)?[revenue*100,cost*100]:annualCosts[id]?.[year];
    if(costs&&Math.abs(revenue*100-costs[0])<0.001){
      const share=Math.round(costs[1]/costs[0]*1000);
      result.per100=[share/10,(1000-net-share)/10,net/10];
    }
    return result;
  }
  function financialFilters(cards,year,unit){
    const series=cards.map(c=>new Map((c?.years||[]).flatMap((y,i)=>Number.isFinite(c.rev?.[i])?[[String(y),c.rev[i]]]:[])));
    const years=[...new Set(series.flatMap(m=>[...m.keys()]))].sort((a,b)=>Number(a)-Number(b)).slice(-5);
    if(!years.includes(year)){
      year=years.filter(y=>series.every(m=>m.has(y))).at(-1)||years.at(-1)||'';
    }
    const select=(label,id,values,current)=>`<label>${label}<span class="native-select"><select id="${id}">${values.map(v=>`<option${v===current?' selected':''}>${v}</option>`).join('')}</select><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></label>`;
    const annual=years.length?select(t('财年','Fiscal year'),'revYear',years,year):'';
    const currency=select(t('币种','Currency'),'revUnit',['USD','CNY'],unit);
    return {series,years,year,controls:`<div class="rev-controls">${annual}${currency}</div>`};
  }
  // Units per US dollar. ECB euro reference rate and Taiwan dollar close, 2026-12-24.
  const perUSD={EUR:1/1.0695,TWD:33.054};
  function convertMoney(value,from,to,rate){
    if(from===to)return value;
    const units={...perUSD,USD:1,CNY:rate};
    return value/units[from]*units[to];
  }
  function metricBar(value,low,high,kind){
    const span=high-low;
    const zero=span?-low/span*100:0;
    const end=span?(value-low)/span*100:0;
    return `<div class="metric-track ${value<0?'negative':kind}" aria-hidden="true" style="--zero:${zero}%;--start:${Math.min(zero,end)}%;--size:${Math.abs(end-zero)}%">${value===0?'':'<i></i>'}</div>`;
  }
  function financialRows(cards,year,profitInUnit,formatProfit,cell){
    const indices=cards.map(card=>card?.years?.map(String).indexOf(year)??-1);
    function row(title,kind,read,format){
      const values=cards.map((card,i)=>indices[i]<0?null:read(card,indices[i]));
      const available=values.filter(Number.isFinite);
      const comparable=available.length>=2;
      const low=Math.min(0,...available);
      const high=Math.max(0,...available);
      return '<h2>'+title+'</h2>'+values.map((value,i)=>{
        const text=Number.isFinite(value)?format(value):'—';
        const bar=comparable&&Number.isFinite(value)?metricBar(value,low,high,kind):'';
        return cell(i,`<strong class="compare-value">${text}</strong>${bar}`, " compare-metric");
      }).join('');
    }
    return row(t('营收同比增速','Revenue growth · YoY'),'growth',(card,i)=>{
      const prior=card.years.map(Number).indexOf(Number(year)-1);
      if(!(card.rev?.[prior]>0)||!Number.isFinite(card.rev[i]))return null;
      return (card.rev[i]/card.rev[prior]-1)*100;
    },v=>v.toFixed(1)+'%')+row(t('净利润','Net profit'),'profit',(card,i)=>
      Number.isFinite(card.prof?.[i])?profitInUnit(card.prof[i],card):null,formatProfit);
  }
  return {sharedCapDate,mode,limit,resultIds,syncColumns,preview,attach,details,loadValues,refreshCaps,company,draw,layout,metricBar,financialRows,financialFilters,convertMoney,marginForYear};
})();

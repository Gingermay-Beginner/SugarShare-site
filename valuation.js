// Stock Analysis snapshot, 2026-12-15. Historical samples newest first. Null means unavailable.
const valuations = {
  tencent: {
    metric:'PE', now:11.38, date:'2026-12-18', fy:2025, past:[21.63,18.44,21.63,14.88,15.79],
    source:'https://stockanalysis.com/quote/hkg/0700/financials/ratios/',
    benchmark:{index:'HSI',title:'恒生指数|Hang Seng Index',value:9.88,date:'2026-12-18',
      source:'https://guzhi.suilang.net/i/HSI/',
      note:'恒指采用蛋卷／雪球的周频滚动市盈率，非更新日沿用最近一期。腾讯按滚动利润估值，与小票的 2024 年经调整利润口径不同。|Hang Seng trailing P/E uses weekly Xueqiu data carried forward between updates. Tencent’s trailing earnings differ from the adjusted FY2024 earnings on the receipt.'}
  },
  aapl: {"metric": "PE", "now": 36.59, "past": [37.66, 33.85, 36.95, 27.6, 24.22], "fy": 2026},
  amzn: {"metric": "PE", "now": 20.59, "past": [31.77, 38.94, 51.61, null, 50.68], "fy": 2025},
  ant: {"metric": "price", "now": 127.54, "past": [123.21, 121.64, 116.2, 118.47, 116.8, 115.68, 126.0, 121.04, 111.78, 110.76, 106.45, 91.88, 82.79, 81.91, 87.64], "start": "2026-11-23", "end": "2026-12-14"},
  baba: {"metric": "PE", "now": 11.88, "past": [18.99, 17.11, 16.43, 24.84, 29.92], "fy": 2026},
  brkb: {"metric": "PB", "now": 1.57, "past": [1.51, 1.5, 1.36, 1.42, 1.3], "fy": 2025},
  byddy: {"metric": "PE", "now": 14.11, "past": [26.15, 19.54, 19.05, 39.21, 239.47], "fy": 2025},
  coin: {"metric": "PS", "now": 4.43, "past": [8.86, 9.88, 14.22, 2.55, 6.93], "fy": 2025},
  cost: {"metric": "PE", "now": 46.67, "past": [45.45, 51.65, 53.7, 38.33, 40.31], "fy": 2026},
  dis: {"metric": "PE", "now": 23.25, "past": [17.83, 16.45, 35.07, 63.0, 54.68], "fy": 2026},
  googl: {"metric": "PE", "now": 13.89, "past": [28.61, 23.21, 23.79, 19.09, 25.28], "fy": 2025},
  cola: {"metric": "PE", "now": 27.54, "past": [22.94, 25.23, 23.78, 28.83, 26.18], "fy": 2025},
  li: {"metric": "PS", "now": 0.74, "past": [1.06, 1.21, 2.15, 3.03, 7.67], "fy": 2025},
  mcd: {"metric": "PE", "now": 22.53, "past": [25.42, 25.26, 25.4, 31.25, 26.55], "fy": 2025},
  meta: {"metric": "PE", "now": 22.82, "past": [27.52, 23.7, 23.28, 13.6, 23.77], "fy": 2025},
  mo: {"metric": "PE", "now": 15.61, "past": [13.97, 7.89, 8.79, 14.25, 35.33], "fy": 2025},
  msft: {"metric": "PE", "now": 22.36, "past": [20.72, 36.31, 37.69, 34.99, 26.41], "fy": 2026},
  nflx: {"metric": "PE", "now": 16.86, "past": [36.18, 43.74, 39.4, 29.21, 52.16], "fy": 2025},
  nio: {"metric": "PS", "now": 0.37, "past": [1.01, 1.01, 2.4, 2.26, 8.86], "fy": 2025},
  nke: {"metric": "PE", "now": 16.18, "past": [22.03, 27.78, 25.17, 31.91, 30.94], "fy": 2026},
  nvda: {"metric": "PE", "now": 13.04, "past": [37.98, 47.93, 50.65, 114.74, 58.55], "fy": 2026},
  pdd: {"metric": "PE", "now": 9.4, "past": [11.51, 8.74, 22.96, 22.55, 59.75], "fy": 2025},
  pltr: {"metric": "PS", "now": 58.15, "past": [94.66, 60.12, 16.79, 7.01, 23.68], "fy": 2025},
  pypl: {"metric": "PE", "now": 10.21, "past": [10.44, 20.63, 15.59, 33.57, 53.15], "fy": 2025},
  rivn: {"metric": "PS", "now": 2.71, "past": [4.49, 2.73, 5.07, 10.24, 1697.34], "fy": 2025},
  shop: {"metric":"PE","now":101.66,"date":"2026-12-18","past":[170.23,68.05,758.99,null,59.36],"fy":2025},
  sbux: {"metric": "PE", "now": 46.85, "past": [42.79, 51.06, 29.34, 25.35, 29.46], "fy": 2026},
  spcx: {"metric": "price", "now": 147.95, "past": [146.95, 144.76, 139.22, 137.98, 135.13, 128.2, 132.01, 138.74, 139.87, 137.5, 137.92, 133.59, 127.44, 125.81, 133.35], "start": "2026-11-23", "end": "2026-12-14"},
  spot: {"metric": "PS", "now": 5.85, "past": [5.93, 5.57, 2.5, 1.22, 4.08], "fy": 2025},
  tsla: {"metric": "PE", "now": 404.48, "past": [394.22, 181.82, 52.66, 30.91, 192.54], "fy": 2025},
  tsm: {"metric": "PE", "now": 21.68, "past": [23.68, 24.07, 18.05, 11.71, 26.92], "fy": 2025},
  unh: {"metric": "PE", "now": 19.29, "past": [24.8, 32.32, 21.76, 24.62, 27.36], "fy": 2025},
  visa: {"metric": "PE", "now": 34.52, "past": [28.76, 33.04, 27.76, 27.39, 24.93], "fy": 2026},
  wmt: {"metric": "PE", "now": 46.4, "past": [43.37, 40.57, 28.68, 33.22, 28.36], "fy": 2026},
};

function historyMedian(values){
  const middle=values.length/2;
  return (values[Math.floor(middle)]+values[Math.ceil(middle)-1])/2;
}

// Annual points can screen the two anchors, but never establish a locked tier.
let sweetnessSnapshot;
async function loadSweetness(url='./data/v1/sweetness.v2.json'){
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),3500);
  const live=fetch(String(url).replace('sweetness.v2.json','valuation-live.json'),{cache:'no-cache',signal:controller.signal})
    .then(r=>r.ok?r.json():null).catch(()=>null);
  try{
    const response=await fetch(url,{cache:'no-cache',signal:controller.signal});
    if(!response.ok)throw Error(response.status);
    const data=await response.json();
    if(data.version===2 && /^\d{4}-\d{2}-\d{2}$/.test(data.as_of_date))sweetnessSnapshot=data;
  }catch(error){console.warn('Sweetness snapshot unavailable',error)}
  try{applyLiveValuations(await live)}catch(error){console.warn('Daily valuations unavailable',error)}
  clearTimeout(timeout);
}

// Daily roll-forward from scripts/refresh-valuations.py. Each entry applies only while the
// hand-entered value it was derived from is unchanged, so hand edits always win.
let liveValuationsApplied=false;
function applyLiveValuations(live){
  if(liveValuationsApplied || live?.version!==1)return;
  liveValuationsApplied=true;
  const day=/^\d{4}-\d{2}-\d{2}$/;
  for(const [id,v] of Object.entries(live.valuations??{})){
    const base=valuations[id];
    if(base && base.now===v.from?.now && (base.date??'2026-12-15')===v.from.date && Number.isFinite(v.now) && v.now>0 && day.test(v.date))
      Object.assign(base,{now:v.now,date:v.date});
  }
  const hsi=live.benchmarks?.HSI,bench=valuations.tencent?.benchmark;
  if(bench && hsi && bench.value===hsi.from?.value && bench.date===hsi.from.date && day.test(hsi.date))
    Object.assign(bench,{value:hsi.value,date:hsi.date});
  const s=live.sweetness,snap=sweetnessSnapshot;
  if(!snap || !s || s.from_date!==snap.as_of_date || !day.test(s.as_of_date))return;
  const rows=Object.entries(s.companies??{}).filter(([t,v])=>snap.companies?.[t]?.now===v.from?.now && v.date===s.as_of_date);
  const refs=Object.entries(s.benchmarks??{}).filter(([m,v])=>snap.benchmarks?.[m]?.value===v.from?.value && v.date===s.as_of_date);
  if(!rows.length)return;
  // Companies not rolled forward keep their own snapshot date, so they don't mix dates.
  for(const [t,c] of Object.entries(snap.companies??{}))
    if(!rows.some(([r])=>r===t))c.as_of_date??=snap.as_of_date;
  for(const [t,v] of rows){
    const c=snap.companies[t];
    c.now=v.now;
    // Keep the shown "close ÷ EPS" calculation in step with the rolled value.
    if(c.close_usd!=null && Number.isFinite(v.price))c.close_usd=v.price;
  }
  for(const [m,v] of refs)snap.benchmarks[m].value=v.value;
  for(const [m,b] of Object.entries(snap.benchmarks??{}))
    if(!refs.some(([r])=>r===m))b.as_of_date??=snap.as_of_date;
  // Editorial lines still show only if the new readings match the ones they were written for.
  for(const copy of Object.values(snap.expectations??{}))if(copy.date===snap.as_of_date)copy.date=s.as_of_date;
  snap.as_of_date=s.as_of_date;
}
// Legacy feed keys validate the two inputs. Only the matrix determines the displayed level.
const sweetnessNames=Object.freeze({
  LIGHT:'微糖|Light', THIRTY:'三分糖|30% Sweet', HALF:'半糖|Half (50%)',
  SEVENTY:'七分糖|70% Sweet', FULL:'全糖|Full (100%)',
  UNRATED_SPLIT:'暂不定档|Unrated (Split)', UNRATED:'暂不定档|Unrated'
});
const sweetnessScale=['LIGHT','THIRTY','HALF','SEVENTY','FULL'];
const sweetnessMatrix={
  Low: {Low:0,Mid:1,High:null},
  Mid: {Low:1,Mid:2,High:3},
  High:{Low:null,Mid:3,High:4}
};
function sweetnessIndex(own,external){
  return sweetnessMatrix[own]?.[external]??null;
}
function sweetnessTitle(screen,tr){
  return tr(sweetnessNames[sweetnessScale[screen.level]??(screen.conflict?'UNRATED_SPLIT':'UNRATED')]);
}
const sugarLevels=['Mild','Balanced','Full'];
function screenSugar(id,ticker,tr){
  const base=valuations[id],metric=base.metric;
  const sample=sweetnessSnapshot?.companies?.[ticker];
  const ref=base.benchmark ?? sweetnessSnapshot?.benchmarks?.[metric];
  const auditing=sample?.sweetness_status==='Needs Audit' && sample.sweetness_tier==='Pending';
  const approved=sample?.sweetness_status==='Locked' && sugarLevels.includes(sample.sweetness_tier);
  const confirmed=sample?.metric_type===metric &&
    (!sample.as_of_date || sample.as_of_date===sweetnessSnapshot.as_of_date) &&
    (!ref?.as_of_date || ref.as_of_date===sweetnessSnapshot.as_of_date) && Number.isFinite(sample.now) && sample.now>0 &&
    Number.isFinite(ref?.value) && ref.value>0 && (auditing || approved);
  const current=confirmed?sample:null;
  const date=current?sweetnessSnapshot.as_of_date:base.date??'2026-12-15';
  const now=current?.now??base.now;
  const past=base.past.map((v,i)=>current?.excluded_fy?.includes(base.fy-i)?null:v);
  const valid=past.filter(Number.isFinite).sort((a,b)=>a-b);
  const rank=valid.filter(x=>x<now).length/valid.length;
  const own=metric==='price'||!valid.length?'NA':rank<=0.25?'Low':rank>=0.75?'High':'Mid';
  const benchmark=base.benchmark?{...base.benchmark,title:tr(base.benchmark.title)}:
    current && metric==='PE' && ref.basis==='S&P 500 trailing P/E'?
      {value:ref.value,title:tr('标普 500|S&P 500'),date,source:ref.source}:
    current&&metric==='PS'&&id==='rivn'?{value:ref.value,title:'GM',peer:true,date}:null;
  const ratio=benchmark?now/benchmark.value:null;
  const external=!benchmark||benchmark.peer?'NA':ratio<=0.8?'Low':ratio>=1.25?'High':'Mid';
  const aligned=current && current.sample_size===valid.length && own===current.anchor_self_hist && external===current.anchor_benchmark;
  const matching=['Low','Mid','High'].flatMap((v,i)=>[own,external].includes(v)?[sugarLevels[i]]:[]);
  const rule=current?.rule_type??'annual';
  // Annual observations can never grant a lock, even with matching anchors.
  const mode=sample?.valuation_mode;
  const eligible=((!mode || mode==='M1') && ![.25,.75].includes(rank) &&
    ![.25,.75].includes(current?.history_percentile) && ![.8,1.25].includes(ratio));
  const locked=!!(eligible && approved && aligned && benchmark?.date===date && !benchmark?.note && rule==='continuous' && metric==='PE' &&
    sweetnessSnapshot.basis==='Continuous history' && current.history_sufficient===true &&
    current.basis_matched===true && current.exceptions_cleared===true &&
    Number.isFinite(current.history_percentile) && current.history_percentile>=0 && current.history_percentile<=1 &&
    (current.history_percentile<=0.25?'Low':current.history_percentile>=0.75?'High':'Mid')===own &&
    own===external && matching[0]===current.sweetness_tier);
  const proposed=current?.sweetness_candidate_tiers;
  const screened=auditing && aligned && external!=='NA' && rule!=='proxy' &&
    Array.isArray(proposed) && matching.length===proposed.length && matching.every(t=>proposed.includes(t));
  // Keep derived UI estimates separate from the candidate list used to validate editorial copy.
  const recorded=locked||screened?matching:[];
  const missingCandidates=!sample || (auditing && aligned && (proposed==null || (Array.isArray(proposed)&&!proposed.length)));
  const derived=missingCandidates && rule!=='proxy' && own!=='NA' && external!=='NA';
  const conflict=matching.includes('Mild') && matching.includes('Full');
  const candidates=mode && (mode==='M3' || !aligned)?[]:derived?matching:recorded;
  const level=candidates.length && rule!=='proxy' && metric==='PE'?sweetnessIndex(own,external):null;
  const reason=locked?tr('连续历史与同期大盘的判断一致。|Continuous history and the same-date benchmark agree.'):
    aligned && typeof current.sweetness_audit_reason==='string'?tr(current.sweetness_audit_reason):
    tr('仅有年度样本，无法确认连续历史分位。|Annual samples alone cannot establish a continuous historical percentile.');
  // Editorial copy applies only to the snapshot and readings it was checked against.
  const copy=sweetnessSnapshot?.expectations?.[ticker];
  const expectation=copy?.date===date && copy.own===own && copy.external===external &&
    Array.isArray(copy.candidates) && copy.candidates.join()===recorded.join() &&
    typeof copy.line==='string' ? tr(copy.line) : null;
  return {mode,level,conflict,now,valid,date,own,external,benchmark,candidates,reason,expectation,excluded:current?.excluded_fy,
    rule,locked,derived,audit:!!current && !locked};
}

function sugarExplanation({benchmark,own,external,now,valid},tr){
  if(benchmark?.index==='HSI' && valid.length===5 && now<valid[0] && external==='Mid' && benchmark.value<now)
    return tr('同样一元利润，腾讯现在比过去五个财年末都便宜，但比恒生指数贵一点。|A dollar of Tencent earnings costs less than at any of the last five fiscal year-ends, but a little more than the Hang Seng average.');
  if(benchmark?.peer)return tr('公司尚未盈利，和通用汽车所处的阶段不同，不能只看市销率判断贵不贵。|Rivian is unprofitable and at a different stage from GM, so P/S alone can’t tell us whether it’s expensive.');
  if(!benchmark)return tr({
    Low:'现在的估值比过去多数年份低，但缺少可比的同行数据，还不能说便宜。|The multiple is below most past year-ends, but without comparable peers that alone doesn’t mean it’s cheap.',
    Mid:'估值在过去几年的中间位置，缺少同行数据，暂时只能和自己比。|The multiple sits near the middle of its historical range, with no comparable peer data.',
    High:'现在的估值比过去多数年份高，缺少同行数据，还看不出是不是整个行业都涨了。|The multiple is above most past year-ends, but there’s no peer data to tell if this is industry-wide.'
  }[own]);
  const history=tr({Low:'同样一元利润，市场愿意付的钱比过去少|Investors pay less per dollar of earnings than usual',Mid:'市场为每元利润付的钱和往年差不多|Investors pay about as much per dollar of earnings as usual',High:'同样一元利润，市场愿意付的钱比过去多|Investors pay more per dollar of earnings than usual'}[own]);
  if(own===external)return tr({
    Low:'同样一元利润，现在的价格比往年和大盘都低，还得看利润能不能稳住。|Each dollar of earnings costs less than usual and less than the market average, provided profits hold up.',
    Mid:'同样一元利润，现在的价格和往年、大盘都差不多。|The price per dollar of earnings is close to both past levels and the market average.',
    High:'同样一元利润，市场愿意付的钱比往年和大盘都多，业绩稍差就容易让人失望。|Investors pay more per dollar of earnings than usual and more than the market average, leaving little room for disappointment.'
  }[own]);
  return history+tr({Low:'，也低于大盘。| and less than the market average.',Mid:'，但和大盘差不多。| but close to the market average.',High:'，也高于大盘。| and more than the market average.'}[external]);
}

function sugarComparison({now,benchmark,own},tr){
  const ref=benchmark.value;
  const delta=ref?Math.round((now/ref-1)*100):0;
  const position=tr({Low:'偏低|low',Mid:'居中|mid-range',High:'偏高|high'}[own]);
  const relative=delta===0?tr('与大盘接近|near the market'):
    tr(delta>0?'比大盘高约 |about ':'比大盘低约 |about ')+Math.abs(delta)+'%'+tr(delta>0?'| above market':'| below market');
  return tr('当前估值在自身历史中|The multiple is ')+position+tr('| relative to its history')+tr('，| and ')+relative+tr('。|.');
}

// Show the current value once and mark it separately inside each comparison.
function screenLabel({mode,locked},tr){
  if(locked)return tr('双锚一致|Both measures agree');
  if(mode==='M3')return tr('代理参照|Peer proxy');
  if(mode==='M2')return tr('初筛参考 · 盈利波动|Preliminary · Volatile earnings');
  return tr('初筛参考|Preliminary');
}
function pilotSummary(screen,periods,tr){
  const {mode,benchmark,valid,now,own}=screen;
  if(!mode)return null;
  if(!valid.length)return tr("缺少可比样本。|No comparable samples.");
  const position=tr({High:'偏高|high',Mid:'居中|mid-range',Low:'偏低|low'}[own]);
  if(mode==='M3')return tr(`市销率在过去 ${periods} 年的有效样本中${position}。${benchmark?'通用汽车与 Rivian 处于不同发展阶段，仅作参照。':''}|P/S is ${position} among the available year-ends over the past ${periods} years.${benchmark?' GM is at a different stage of development and is shown for context only.':''}`);
  const history=valid.length===periods && now>valid.at(-1)?
    tr(`当前市盈率高于过去 ${periods} 个财年末的最高值|P/E exceeds all ${periods} previous fiscal year-end readings`):
    tr(`当前市盈率在过去 ${periods} 年的 ${valid.length} 个有效样本中${position}|P/E is ${position} relative to ${valid.length} valid year-ends over the past ${periods} years`);
  if(!benchmark)return history+tr('。|.');
  if(mode==='M2'){
    const relative=tr({Low:'偏低|low',Mid:'居中|mid-range',High:'偏高|high'}[screen.external]);
    return history+tr(`，与${benchmark.title} 相比${relative}。| and ${relative} compared with the ${benchmark.title}.`);
  }
  const pct=Math.round((now/benchmark.value-1)*100);
  const name=benchmark.title;
  if(!pct)return history+tr(`，与${name}接近。| and close to the ${name}.`);
  return history+tr(`，比${name} ${pct>0?'高':'低'}约 ${Math.abs(pct)}%。| and is about ${Math.abs(pct)}% ${pct>0?'above':'below'} the ${name}.`);
}
function sugarRangeLabel(metric,periods,tr){
  if(metric==='price')return tr('近期股价区间|Recent price range');
  return tr(`过去 ${periods} 年区间|Past ${periods} years`);
}
function sugarRulers(screen,metric,tr,format,periods){
  const {valid,now,benchmark}=screen;
  const low=valid[0],high=valid[valid.length-1];
  const isPE=metric==='PE';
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
      return start+unit>from&&start<to?'<i></i>':'<i class="before-low"></i>';
    }).join('');
    return `<div class="sugar-rule ${kind}${to>end?' over':''}" aria-hidden="true"><div class="track">${dots}</div></div>`;
  };
  const step=Number(unit.toPrecision(4));
  const measure=tr({PE:'当前值|Current',PS:'当前市销率|Current P/S',PB:'当前市净率|Current P/B'}[metric]);
  const summary=pilotSummary(screen,periods,tr) || screen.expectation || sugarExplanation(screen,tr);
  return `<figure class="timeline" style="--slots:${slots};--years:${slots};--position:${(now-origin)/(end-origin)}">
    <div class="line sugar-heading"><h3>${measure}</h3><strong>${isPE?tr('约 |About '):''}${format(now)}</strong></div>
    <div class="sugar-rulers">
    ${ruler(origin,now,'current-tube')}
    <div class="line sugar-heading"><h3>${sugarRangeLabel(metric,periods,tr)}</h3><strong>${format(isPE?Number(low.toFixed(1)):low)} – ${format(isPE?Number(high.toFixed(1)):high)}</strong></div>
    ${ruler(low,high,'range-tube')}
    ${benchmark?`<div class="line sugar-heading"><h3>${benchmark.title}${benchmark.peer?tr(' · 同业代理| · Peer proxy'):''}</h3><strong>≈ ${format(ref)}</strong></div>
    ${ruler(origin,ref,'external')}`:''}
    </div>
    ${benchmark?'':`<div class="line sugar-heading"><h3>${tr('外部参照|Benchmark')}</h3><strong>${tr('暂无可比数据|No comparable data')}</strong></div>`}
    <figcaption>${tr('1 颗珍珠 ≈ |1 pearl ≈ ')}${isPE?step+tr(' 年|'+(step===1?' year':' years')):step+'×'}${origin?' · '+tr('起点 |From ')+format(origin):''}${high>end?tr(' · 渐隐为超出范围| · Fade = beyond scale'):''}</figcaption>
    <div class="sugar-summary">${summary.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
  </figure>`;
}


// Annual net profit from the USD comparison series in index.html, converted from $100M to USD.
const annualProfitUSD={
  shop:[2025,1231000000],
  "aapl": [
    2026,
    132175000000
  ],
  "meta": [
    2025,
    60458000000
  ],
  "tsla": [
    2025,
    3794000000
  ],
  "mo": [
    2025,
    6947000000
  ],
  "cola": [
    2025,
    13107000000
  ],
  "mcd": [
    2025,
    8563000000
  ],
  "sbux": [
    2026,
    2526700000
  ],
  "cost": [
    2026,
    9226000000
  ],
  "nke": [
    2026,
    3108000000
  ],
  "dis": [
    2026,
    9899000000
  ],
  "amzn": [
    2025,
    77670000000
  ],
  "googl": [
    2025,
    132170000000
  ],
  "msft": [
    2026,
    133749000000
  ],
  "unh": [
    2025,
    12056000000
  ]
};
// Same tapered cup and staggered packing as the P/E lesson.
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
function pePanel(value,caption,tr,status=''){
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
    <div class="pe-result">${status?`<strong>${status}</strong>`:`<strong>${tr('约 '+years+' 年|≈ '+years+' years')}</strong><span>${tr('市盈率 |P/E ')}${years}×</span>`}</div>
    ${status?'':`<div class="pe-legend"><span class="pe-key">${tr('杯子 = 市值|Cup = market cap')}</span>
      <span class="pe-key pearl">${tr('1 颗珍珠 ≈ '+unit+' 年净利润|1 pearl ≈ '+unit+(unit===1?' year':' years')+' of earnings')}</span></div>`}
    <small class="pe-disclaimer">${tr("假设利润不变，实际回本时间仅供参考|Assumes flat earnings. Payback is an estimate.")}</small>`;
}
function peTabs(now,tr){
  const labels=[[1,'静态|Last FY'],[0,'滚动 TTM|TTM']];
  return `<div class="pe-tabs" role="group" aria-label="${tr('市盈率口径|P/E basis')}">${labels.map(([i,label])=>`<button type="button" data-pe="${i}" aria-pressed="${i===0}">${tr(label)}</button>`).join('')}</div>
    <div class="pe-output" aria-live="polite">${pePanel(now,peCaptions(tr)[0],tr)}</div>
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
    const [fy,profit]=annualProfitUSD[id]||[];
    const basis=peCaptions(tr)[1];
    const missing=pePanel(null,basis,tr,tr('暂无数据|No data'));
    if(!profit || fy!==valuations[id].fy){show(missing);return}
    output.querySelector('.pe-result').textContent=tr('加载中…|Loading…');
    try{
      caps??=fetch('./data/v1/market-caps.json').then(r=>r.json());
      const row=(await caps).companies[id];
      if(request!==revision)return;
      if(!row?.date || !Number.isFinite(row.marketCapUSD) || row.marketCapUSD<=0){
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

function historicalValuation(id,ticker,tr){
  const {metric,past,fy,start,end}=valuations[id];
  const screen=screenSugar(id,ticker,tr);
  const {now,valid,date,benchmark,reason,excluded}=screen;
  const prices=metric==='price';
  const format=x=>prices?'$'+x.toFixed(2):x.toFixed(2)+'×';
  const metricName=tr({PE:'滚动市盈率|Trailing P/E',PS:'市销率|Price to sales',PB:'市净率|Price to book',price:'收盘价（美元）|Closing price (USD)'}[metric]);
  const inputs=sweetnessSnapshot?.companies?.[ticker];
  const stockRoot='https://stockanalysis.com/stocks/'+ticker.toLowerCase()+'/';
  const calculation=benchmark && inputs?.close_usd && inputs?.ttm_eps_usd ?
    '<br><a href="'+stockRoot+'history/">'+tr('收盘价|Close')+' $'+inputs.close_usd.toFixed(2)+'</a> ÷ <a href="'+stockRoot+'statistics/">'+tr('滚动每股收益|TTM EPS')+' $'+inputs.ttm_eps_usd.toFixed(2)+'</a> ≈ '+format(now):'';
  const url=valuations[id].source??'https://stockanalysis.com/'+(id==='byddy'?'quote/otc/BYDDY':'stocks/'+ticker.toLowerCase())+(prices?'/history/':'/financials/ratios/');

  const basis=tr({PE:'股价除以过去十二个月每股收益，按利润不变折算成年数，珍珠取整。实际回本时间会有差异。|Price divided by trailing twelve-month earnings per share, expressed as years at flat earnings. Pearls are rounded. Actual payback may differ.',PS:'盈利波动或可比年份较少，用市值除以过去十二个月的收入。收入不等于利润。|With uneven earnings history, compare market cap to trailing sales. Sales are not profit.',PB:'市值除以股东权益。|Market cap divided by shareholders’ equity.',price:'仅比较美元收盘价。|USD closing prices only.'}[metric]);
  const dates=prices?start+' – '+end:'FY'+(fy-4)+' – FY'+fy;
  const missing=prices?'':past.map((v,i)=>v===null?'FY'+(fy-i):'').filter(Boolean).join(', ');


  const candidateLabel=sweetnessTitle(screen,tr);
  const ruleName=tr({premium:'结构性溢价|Structural premium',cyclical:'周期性盈利|Cyclical earnings',proxy:'代理估值|Proxy valuation',continuous:'连续历史分位|Continuous history'}[screen.rule]??'年度初筛|Annual screen');
  const volatile=screen.mode==='M2',proxy=screen.mode==='M3';
  const status=screen.conflict?tr('两项分歧|Mixed signals'):screen.mode?screenLabel(screen,tr):prices?tr('历史估值数据不足|Insufficient valuation history'):
    screen.locked?tr('双锚一致|Both measures agree'):
    tr({premium:'常驻溢价|Persistent premium',cyclical:'盈利周期波动|Cyclical earnings',proxy:'代理参照|Peer proxy'}[screen.rule]??
      (benchmark?'初筛参考|Preliminary': '仅供历史对照|History only'));
  const statusTag=(screen.mode&&!screen.locked)||status===tr('初筛参考|Preliminary')?`
    <button type="button" class="sugar-status" popovertarget="sugar-help">${status}<svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="8" cy="8" r="7"/><path d="M8 4.5v4M8 11.4v.1"/></svg></button>
    <div popover id="sugar-help" aria-labelledby="sugar-help-title">
      <button type="button" class="dialog-close" aria-label="${tr('关闭|Close')}" popovertarget="sugar-help" popovertargetaction="hide"></button>
${screen.mode?`      <strong id="sugar-help-title">${status}</strong>
      <p>${proxy||volatile?reason:tr('财年末的数据看不到年内的起伏，甜度只作初筛参考。|Year-end readings miss changes during the year. This rating is preliminary.')}</p>
      <p>${proxy?tr('市销率只反映每元营收对应的估值，无法推算回本时间。|P/S measures valuation per dollar of sales. It cannot estimate payback.'):tr('正式定档还需要连续的历史数据和同口径的外部参照。|Confirmation requires continuous history and a comparable benchmark.')}</p>
      <small>${metricName} · ${date}<br>${dates} · ${valid.length}${tr(' 个有效财年末| valid year-ends')}</small>
`:`      <strong id="sugar-help-title">${tr('什么是初筛参考？|What does preliminary mean?')}</strong>
      <p>${tr('我们把当前估值和过去几个财年末的估值、'+benchmark.title+'做了对比。年末数据看不到年内的起伏，所以甜度只能作参考，还没正式定档。|We compare today’s valuation with past fiscal year-ends and the '+benchmark.title+'. Year-end snapshots miss swings during the year, so the sweetness rating isn’t final.')}</p>
`}    </div>`:`<span class="sugar-status">${status}</span>`;
  const badges=screen.level==null?`<b>${candidateLabel}</b>`:
    `<div class="sugar-scale">${sweetnessScale.map((label,i)=>
      `<span class="tag receipt-tag${screen.level===i?screen.locked?' locked':' candidate':''}">${tr(sweetnessNames[label])}</span>`).join('')}</div>`;
  const auditLabel=screen.locked?'Locked':screen.audit?'Needs Audit':screen.derived?tr('双标尺初筛|Preliminary comparison'):tr('无评级记录|Unrated');
  const display=x=>metric==='PE'?Number(x.toFixed(2))+tr(' 年| yrs'):format(x);
  const multiple=now.toFixed(2);
  const meaning=tr({
    PE:`过去一年公司每赚 1 元，市场就愿意出约 ${multiple} 元。|Investors paid about $${multiple} for every $1 the company earned over the past year.`,
    PS:`过去一年公司每卖出 1 元，市场就给它约 ${multiple} 元的估值。|The market valued each $1 of sales over the past year at about $${multiple}.`,
    PB:`公司每有 1 元账面净资产，市场就给它约 ${multiple} 元的估值。|The market valued each $1 of net assets on the books at about $${multiple}.`,
    price:'目前只有收盘价，缺少可比的估值倍数。|Only closing prices are available. No comparable valuation multiple is available.'
  }[metric]);
  return `<article class="valuation-summary"${volatile?' data-volatile':''}>
  ${proxy?`<small class="metric-term">${tr('市销率（P/S）|Price-to-sales ratio (P/S)')}</small>
  <div class="line"><h2>${tr('暂无有效市盈率|No meaningful P/E')}</h2><small>${date}</small></div>
  <div class="valuation-metric"><strong>${format(now)}</strong> ${metricName}</div>
  <p>${meaning}</p><small>${tr('公司仍在亏损。先看每辆车的生产成本有没有降，以及手里的现金还能支撑多久。|Rivian is still losing money. Watch production cost per vehicle and how long its cash could last.')}</small>`:`
  ${metric==='PE'?'<small class="metric-term">'+tr('市盈率（P/E）|Price-to-earnings ratio (P/E)')+'</small>':''}
  <div class="line"><h2>${volatile?tr('盈利波动较大|Volatile earnings'):tr('回本年数|Payback Years')}</h2><small>${date}</small></div>
  ${metric==='PE'?peTabs(now,tr):`
  <small class="pe-subtitle">${tr('当前指标无法折算成回本年数。|This measure cannot be converted into payback years.')}</small>
  ${prices?'':`<div class="valuation-metric"><strong>${format(now)}</strong> ${metricName}</div>`}
  <p>${meaning}</p>`}
  ${volatile?`<p>${tr('投资损益会影响净利润。还要看市销率，以及经营活动带来了多少现金。|Investment gains and losses can distort earnings. Check price-to-sales and operating cash flow too.')}</p>`:''}` }
  </article>
  <article class="own-history sweetness">
  <small class="metric-term">${tr('相对估值|Relative valuation')}</small>
  <div class="line"><h2>${tr('甜度|Sweetness')}</h2><button class="info" popovertarget="method" aria-label="${tr('计算口径与来源|Method and source')}">ⓘ</button></div>
  <small class="pe-subtitle">${tr('市场对这家公司的预期有多高？|How high are the market’s expectations?')}</small>
  <div popover id="method" aria-labelledby="method-title">
    <div id="method-title">${tr('甜度解读|Understanding sweetness')}</div>
    <div class="method-body">
      <strong>${candidateLabel}</strong>
      ${screen.conflict?`<p>${tr('自身历史和外部基准的判断相反，暂不定档。|The two readings point in opposite directions, so no level is assigned.')}</p>`:''}
      ${screen.level===1||screen.level===3?`<p>${tr('三分糖和七分糖表示两把标尺相差一档，百分比只表示甜度。|30% and 70% mean the two readings are one level apart. The percentages describe sweetness only.')}</p>`:''}
      <p>${benchmark&&!benchmark.peer?sugarComparison(screen,tr):prices?basis:reason.replaceAll('&','&amp;').replaceAll('<','&lt;')}</p>
      <dl>
        <dt>${metricName}<span>${date}</span></dt><dd>${format(now)}</dd>
        <dt>${tr('历史中位数|Historical median')}<span>${dates} · ${valid.length}${tr(' 个样本| samples')}</span></dt><dd>${format(historyMedian(valid))}</dd>
        <dt>${tr('自身历史|Own history')}</dt><dd>${tr({Low:'偏低|Low',Mid:'居中|Mid',High:'偏高|High',NA:'无可比数据|No comparable data'}[screen.own])}</dd>
        ${benchmark?`<dt>${benchmark.title}<span>${benchmark.date}</span></dt><dd>${tr({Low:'偏低|Low',Mid:'居中|Mid',High:'偏高|High',NA:'代理参照|Proxy'}[screen.external])}</dd>`:''}
      </dl>
      <details class="rating-method">
        <summary>${tr('计算方法与评级依据|How the rating works')}</summary>
        <b>${prices?status:ruleName} · ${auditLabel}</b>
        ${benchmark&&!benchmark.peer&&!prices?`<p>${reason.replaceAll('&','&amp;').replaceAll('<','&lt;')}</p>`:''}
        ${prices?'':`<p>${basis}${calculation}</p>`}
        <p>${prices?'':tr('年度初筛按当前倍数高于多少个财年末样本计算。占比不超过 25% 为偏低，至少 75% 为偏高。与大盘相比，倍数比值不超过 0.8 为偏低，至少 1.25 为偏高。其余居中。正式定档还需连续历史分位、两项同向且口径一致，并排除异常。|Annual screen: a multiple above 25% or fewer of the samples is low, and above at least 75% is high. Relative to the market, ratios ≤0.8 are low and ≥1.25 are high. Other readings are mid-range. Confirmation requires continuous history, aligned comparable readings and no exceptions.')}</p>
        <p>${missing?missing+tr(' 缺少有效倍数，已剔除。| excluded because the multiple was unavailable.'):''}</p>
        <p>${excluded?.length?tr('已剔除上市初期极端值。|IPO-period outlier excluded.')+' FY'+excluded.join(', '):''}</p>
        <p>${benchmark?.note?tr(benchmark.note):benchmark?.peer?tr('亏损期改用市销率。|Using P/S during losses.'):''}</p>
      </details>
      <footer>${tr('来源|Sources')}
  ${benchmark&&date===benchmark.date?`<a href="${benchmark.source??(benchmark.peer?'https://stockanalysis.com/stocks/gm/financials/ratios/':'https://streetstats.finance/valuation/market')}" target="_blank" rel="noopener">${benchmark.title}</a>`:''}
  <a href="${url}" target="_blank" rel="noopener">Stock Analysis · ${ticker}</a></footer>
    </div>
  </div>
  <div class="receipt-badges sugar-levels">${badges}${statusTag}</div>
  ${prices?`<p>${tr('缺少可比的财年末估值，近期股价不能代替估值。|Recent prices alone cannot establish a historical valuation range.')}</p>`:
    sugarRulers(screen,metric,tr,display,past.length)}
  <small class="sugar-disclaimer">${tr('估值预期水位参考，非买卖建议。|Valuation context only. Not a recommendation to buy or sell.')}</small>
  </article>`;
}

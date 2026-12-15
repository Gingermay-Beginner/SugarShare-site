// Stock Analysis snapshot, 2026-12-15. Historical samples newest first. Null means unavailable.
const valuations = {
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
  sbux: {"metric": "PE", "now": 46.85, "past": [42.79, 51.06, 29.34, 25.35, 29.46], "fy": 2026},
  spcx: {"metric": "price", "now": 147.95, "past": [146.95, 144.76, 139.22, 137.98, 135.13, 128.2, 132.01, 138.74, 139.87, 137.5, 137.92, 133.59, 127.44, 125.81, 133.35], "start": "2026-11-23", "end": "2026-12-14"},
  spot: {"metric": "PS", "now": 5.85, "past": [5.93, 5.57, 2.5, 1.22, 4.08], "fy": 2025},
  tsla: {"metric": "PE", "now": 404.48, "past": [394.22, 181.82, 52.66, 30.91, 192.54], "fy": 2025},
  tsm: {"metric": "PE", "now": 21.68, "past": [23.68, 24.07, 18.05, 11.71, 26.92], "fy": 2025},
  unh: {"metric": "PE", "now": 19.29, "past": [24.8, 32.32, 21.76, 24.62, 27.36], "fy": 2025},
  visa: {"metric": "PE", "now": 34.52, "past": [28.76, 33.04, 27.76, 27.39, 24.93], "fy": 2026},
  wmt: {"metric": "PE", "now": 46.4, "past": [43.37, 40.57, 28.68, 33.22, 28.36], "fy": 2026},
};

// Each note explains what can move the denominator, independently of share price.
const valuationNotes={
  aapl:'看服务收入能否抵消换机放缓对利润的影响。|Can services earnings offset slower phone upgrades?',
  amzn:'留意云业务赚的钱能否覆盖新机房的折旧。|Can cloud profits keep up with depreciation on new data centers?',
  baba:'看电商补贴退坡后，订单和利润能否一起稳住。|Watch orders and profits as shopping subsidies wind down.',
  brkb:'投资涨跌会影响账面利润。比较每元净资产的标价时，也要看保险业务是否赚钱。|Investment swings affect earnings. Check underwriting profits alongside the price paid per dollar of book value.',
  byddy:'看海外销售扣除运费和关税后，每辆车能留下多少钱。|Check profit per car after overseas shipping and tariffs.',
  coin:'交易收入随行情波动，收入中有多少能靠订阅和服务持续赚到？|Trading is cyclical. How much revenue can subscriptions and services sustain?',
  cola:'如果提价让顾客少买，利润还能增长吗？|Can earnings keep growing if higher prices hurt volume?',
  cost:'续费率如果下滑，会员费还能支撑多少利润？|How much profit can membership fees sustain if renewals dip?',
  dis:'乐园和流媒体能否补上传统电视减少的利润？|Can parks and streaming offset lost TV earnings?',
  googl:'AI 搜索增加的广告收入，能否覆盖生成答案的成本？|Can new search ads pay for AI answers?',
  li:'汽车降价能带动销量，也可能让每辆车赚得更少。|Discounts may lift deliveries while cutting profit per car.',
  mcd:'看低价套餐带来的新客能否补回少赚的差价。|Can new visits make up for discounts on value meals?',
  meta:'看广告利润增长能否跟上新设备的折旧。|Can ad profits keep pace with equipment depreciation?',
  mo:'如果卷烟销量继续下滑，提价能补回多少利润？|How much of the profit lost to falling volume can pricing recover?',
  msft:'企业愿意为多少个 AI 账号续费，会影响前期投入多久能赚回来。|AI subscription renewals affect how quickly upfront spending pays off.',
  nflx:'广告收入能否补回用户改订低价套餐后少付的订阅费？|Can ads offset the fees lost when viewers switch to cheaper plans?',
  nio:'多卖一辆车能分摊多少换电站成本，决定收入增长能否带来减亏。|Can more deliveries spread swap station costs enough to narrow losses?',
  nke:'折扣清货会暂时压低利润。接下来要看正价销售能否恢复。|Clearance sales can depress earnings. Watch full-price sales.',
  nvda:'利润快速增长会压低市盈率。接下来要看大客户的采购能否持续。|Fast earnings growth can lower P/E. Watch whether large customers keep ordering.',
  pdd:'看补贴增加后，商家推广收入能否覆盖多花的钱。|Can merchant ad revenue cover higher subsidies?',
  pltr:'看试点项目能否转成长期合同，带来持续收入。|Watch whether pilots become long-term contracts with recurring sales.',
  pypl:'交易额增加时，也要看每笔支付留下的手续费。|Check fees retained per payment as volume grows.',
  rivn:'早期收入很少，会把市销率拉得很高。看量产后每辆车还亏多少。|Tiny early sales inflated P/S. Check losses per vehicle as production grows.',
  sbux:'如果门店利润暂时偏低，市盈率就会显得高。留意老店客流。|Weak store profits can lift P/E. Watch traffic at existing stores.',
  spot:'订阅收入里有多少要付给版权方，决定涨价能留下多少利润。|Royalty costs determine how much of each price increase Spotify keeps.',
  tsla:'车价下调会压低每股收益，即使股价没涨，市盈率也可能上升。|Price cuts can lower earnings per share and lift P/E even at a flat share price.',
  tsm:'新厂刚投产时折旧高，留意订单能否填满产能。|New plants add depreciation. Watch how quickly orders fill capacity.',
  unh:'每收一笔保费，赔付越多，能留下的利润就越少。|Higher medical costs leave less profit per premium dollar.',
  visa:'跨境支付的增速会影响每笔交易能赚多少。|Cross-border volume affects the fees earned per transaction.',
  wmt:'如果顾客买更多低利润食品，销售额上涨也可能只多赚一点。|A shift toward low-margin groceries could limit profit growth.'
};

function historyMedian(values){
  const middle=values.length/2;
  return (values[Math.floor(middle)]+values[Math.ceil(middle)-1])/2;
}

function historyPlot(valid,now,format,tr,period,metric,benchmark){
  const years=metric==='PE', low=valid[0], high=valid[valid.length-1];
  const middle=benchmark?.value??historyMedian(valid);
  const reference=Math.max(now,middle);
  // Trim only years shared by every row. Keep one scale across all three tubes.
  const origin=years&&reference>52?Math.floor(Math.min(now,middle,low)/10)*10:0;
  const span=reference-origin;
  const yearStep=[1,2,5,10,20,50,100].find(step=>span<=52*step)??Math.ceil(span/52);
  const slots=years?Math.min(52,Math.max(29,Math.ceil(span/yearStep),Math.ceil((low-origin)/yearStep)+9,Math.min(42,Math.ceil((high-origin)/yearStep)))):29;
  const target=Math.min(Math.max(reference,high),reference*1.75)/slots;
  const base=10**Math.floor(Math.log10(target));
  const unit=years?yearStep:[1,1.25,1.5,2,2.5,3,4,5,6,8,10].map(k=>k*base).find(v=>v>=target);
  const limit=origin+slots*unit;
  const row=(title,value,kind,caption=format(value))=>{
    const range=kind==='range-tube', clipped=value>limit;
    const count=clipped?slots+1:Math.max(1,Math.round((value-origin)/unit));
    const dots=Array.from({length:count},(_,i)=>range&&origin+(i+1)*unit<low?'<i class="before-low"></i>':'<i></i>').join('');
    return `<div><div class="line"><span>${title}</span><strong>${caption}</strong></div>
      <div class="${clipped?'past':''}${origin?' trimmed-start':''}" aria-hidden="true"><div class="track ${kind}" style="--years:${count}">${dots}</div></div></div>`;
  };
  const step=Number(unit.toPrecision(4));
  const key=years?tr('1 颗珍珠 = '+step+' 年|1 pearl = '+step+(step===1?' year':' years')):tr('一颗珍珠约代表 |1 pearl ≈ ')+(metric==='price'?'$'+step:step+'×');
  return `<div class="plot" style="--slots:${slots}">${row(benchmark?.current??'2026-12-15',now,'current-ratio')}${row(benchmark?.title??period+tr('中位数| · median'),middle,'')}${row(benchmark?tr('近五个财年末区间|5 fiscal year-ends'):tr('自身历史区间|Historical range'),high,'range-tube',format(low)+' – '+format(high))}</div>
  <figcaption>${origin?tr('从第 '+origin+' 年起 · |Starts at '+origin+' years · '):''}${key}${low>origin+unit?tr(' · 末行实心段为历史区间| · Range in solid dots'):''}${Math.max(high,reference)>limit?tr('，渐隐表示超出上限| · Fade = beyond scale'):''}</figcaption>`;
}

function historicalValuation(id, ticker, tr){
  const {metric,now,past,fy,start,end}=valuations[id];
  const prices=metric==='price';
  const valid=past.filter(Number.isFinite).sort((a,b)=>a-b);
  const n=valid.length;
  const median=historyMedian(valid);
  const plotFormat=x=>metric==='PE'?Number(x.toFixed(2))+tr(' 年| yrs'):format(x);
  const format=x=>prices?'$'+x.toFixed(2):x.toFixed(2)+'×';
  const metricName=tr({PE:'滚动市盈率|Trailing P/E',PS:'市销率|Price to sales',PB:'市净率|Price to book',price:'收盘价（美元）|Closing price (USD)'}[metric]);
  const period=prices?tr('前 15 个交易日|Previous 15 sessions'):tr('近五个财年末|Last 5 fiscal year-ends');
  const url='https://stockanalysis.com/'+(id==='byddy'?'quote/otc/BYDDY':'stocks/'+ticker.toLowerCase())+(prices?'/history/':'/financials/ratios/');
  const delta=(now/median-1)*100;
  const diff=Math.abs(delta).toFixed(1)+'%';
  const label=prices?tr('估值历史不足|Limited history'):delta>0?tr('高于中位数|Above median'):delta<0?tr('低于中位数|Below median'):tr('持平|At median');
  const intro=prices?tr('缺少可比的财年末估值。这里只比较近期股价，不能据此判断贵不贵。|Comparable year-end valuations are unavailable. Recent share prices alone cannot tell you if the stock is expensive.'):
    tr('与自身过去的'+n+'个可比财年末相比，'+metricName+'比中位数'+(delta>0?'高约 ':delta<0?'低约 ':'持平')+(delta===0?'':diff)+'。|The current multiple is '+(delta===0?'equal to':diff+(delta>0?' above':' below'))+' the median of '+n+' comparable fiscal year-ends.');
  const note=prices?'':tr(valuationNotes[id]);
  const basis=tr({PE:'股价除以过去十二个月每股收益，按利润不变折算成年数，珍珠取整。实际回本时间会有差异。|Price divided by trailing twelve-month earnings per share, expressed as years at flat earnings. Pearls are rounded. Actual payback may differ.',PS:'盈利波动或可比年份较少，用市值除以过去十二个月的收入。收入不等于利润。|With uneven earnings history, compare market cap to trailing sales. Sales are not profit.',PB:'市值除以股东权益。|Market cap divided by shareholders’ equity.',price:'仅比较美元收盘价。|USD closing prices only.'}[metric]);
  const dates=prices?start+' – '+end:'FY'+(fy-4)+' – FY'+fy;
  const missing=prices?'':past.map((v,i)=>v===null?'FY'+(fy-i):'').filter(Boolean).join(', ');
  const growth=tr({PE:'每股收益|earnings per share',PS:'每股营收|sales per share',PB:'每股净资产|book value per share',price:'股价|share price'}[metric]);
  return `<article class="own-history"><div class="line"><h2>${tr('这杯贵不贵？|Is It Pricey?')}</h2><span class="tag">${label}</span></div>
  <p>${intro}</p><figure class="timeline">
  <h3>${metric==='PE'?tr('回本年限对比|Payback timeline'):metricName}<button class="info" popovertarget="method" aria-label="${tr('计算口径与来源|Method and source')}">ⓘ</button></h3>
  <div popover id="method"><small>${dates} · ${basis} ${prices?'':tr('每个财年末取一次，区间不含年内波动。|One observation per fiscal year-end. Intrayear extremes are excluded.')} ${missing?missing+tr(' 缺少有效倍数，已剔除。| excluded because the multiple was unavailable.'):''}
  <a href="${url}" target="_blank" rel="noopener">Stock Analysis · ${ticker}</a></small></div>
  ${historyPlot(valid,now,plotFormat,tr,period,metric)}</figure>
  ${note?'<p>'+note+'</p>':''}
  ${prices?'':`<details><summary>${tr('历史估值与增长情景|Valuation history &amp; growth')}</summary>
  <h3>${tr('过去五年，估值怎么变？|How has the multiple changed?')}</h3>
  ${past.map((v,i)=>`<div class="line ratio-year"><span>FY${fy-i}</span><b>${v===null?'—':format(v)}</b></div>`).join('')}
  <h3>${tr('如果增长放慢呢？|What if growth slows?')}</h3>
  <p>${tr('假设股价不变，'+growth+'增长 10%，倍数会降到 '+format(now/1.1)+'。如果只增长 5%，同样的买价对应 '+format(now/1.05)+'。|At a fixed share price, 10% growth in '+growth+' would bring the multiple to '+format(now/1.1)+'. At 5% growth it would be '+format(now/1.05)+'.')}</p></details>`}
  </article>`;
}

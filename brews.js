// Revenue shares are percentages. An empty share list means qualitative ingredients.
const brews = {
  aapl: {
    ticker:'AAPL', name:'苹果|Apple', title:'稳健主食杯 · 生态粘性强|Everyday staple · Sticky ecosystem',
    intro:'买了 iPhone 和 Mac，照片存在 iCloud，应用从 App Store 下载。设备隔几年才换，订阅费却可以月月收。|People replace their iPhones and Macs every few years. In between, iCloud subscriptions and App Store purchases keep bringing in money.',
    recipe:'iPhone、服务、Mac / iPad / 穿戴与家居|iPhone、Services、Mac, iPad, wearables & home', shares:[53,26,21],
    period:'FY2026', revenue:478.8, net:27.6,
    note:'净利润约 1322 亿美元。服务毛利率约 76%，设备约 39%。服务只占约四分之一收入，却带来约四成毛利。|Net income was about $132.2B. Services earned a 76% gross margin versus 39% for devices, producing roughly 40% of gross profit on a quarter of sales.',
    risks:'iPhone 占收入过半，换机推迟会拖累全年销售。/平台规则变化可能压低应用抽成。/增长一旦放慢，市场愿意付的溢价可能缩水。|Delayed upgrades hit over half the revenue base./Platform rules could cut commissions./Slower growth could shrink the premium.',
    price:'偏暖 · 换机和续费能撑多久？|Warm · Will upgrades and renewals hold up?',
    view:'2026 年 11 月下旬，远期市盈率约 37.3 倍。这个价格看重稳定的现金流，服务增长能否抵消换机放缓很重要。|At about 37.3× forward earnings in late November 2026, the price relies on steady cash flow. Can services offset slower upgrades?',
    watch:'服务收入与付费订阅能否一起增长？/新机上市后，大中华区销售和换机需求是否回升？|Are service sales and paid subscriptions both growing?/Did the launch lift upgrades and Greater China sales?'
  },
  tsla:{
    ticker:'TSLA',name:'特斯拉|Tesla',title:'高能故事特调杯 · 情绪起伏大|Story-driven blend · Big swings',
    intro:'今天的大头是卖车，储能也在长。市场还为自动驾驶和机器人付钱，这些新业务离稳定赚钱还有多远？|Cars pay most of the bills and storage is growing. The share price also reflects hopes for self-driving cars and robots.',
    recipe:'汽车、发电与储能、服务及其他|Automotive、Energy、Services & other',shares:[73.3,13.5,13.2],
    period:'FY2025',revenue:94.8,net:4,
    note:'汽车收入下降约 10%，储能与发电收入增长约 27%。小业务跑得快，汽车降价对整杯利润的影响仍然很大。|Auto revenue fell about 10% while energy grew about 27%. A small price cut on cars can still outweigh rapid storage growth.',
    risks:'降价换销量，单车利润可能先受损。/自动驾驶或机器人推迟落地，预期会快速调整。/竞争车型增多，新车更难保住定价。|Discounts can erode profit per car./Delays in autonomy or robotics can reset expectations./More rivals make pricing harder.',red:2,
    price:'高甜度 · 新业务要兑现多少？|High expectations · What must new businesses deliver?',
    view:'只按汽车生意看，很难解释市场给的溢价。和过去的估值对照时，分开看已交付的车与仍在试验的新业务。|The premium stretches beyond car sales. When comparing past valuations, separate delivered vehicles from technology still in trials.',
    watch:'交付量增长时，汽车毛利率守住了吗？/储能收入增长多少？自动驾驶有多少实际付费使用？|Did auto margins hold as deliveries grew?/How fast is storage growing, and are customers paying for autonomy?'
  },
  sbux:{
    ticker:'SBUX',name:'星巴克|Starbucks',title:'经典门店口粮杯 · 依赖同店热度|Coffeehouse classic · Traffic matters',
    intro:'一家店今天多赚了钱，是因为来了更多客人，还是因为每杯卖得贵了？咖啡、茶饮和餐食要先付清人工与房租。|Did a café sell more cups or charge more per order? Drinks and food need to cover staff and rent before the store turns a profit.',
    recipe:'饮品、其他产品、食品|Beverages、Other products、Food',shares:[59,21,20],period:'FY2026',revenue:37.9,net:6.7,
    note:'北美占收入约 76%。老店每天能多接几单，往往比单看新开多少家店更能说明经营有没有恢复。|North America accounts for about 76% of sales. Orders per existing store help show whether the recovery is real.',
    risks:'客流或客单价下滑，人工、租金和原料支出很难同步降下来。/咖啡和茶饮竞争激烈，推新要能带来回头客。/海外门店恢复速度可能落后。|Traffic can fall faster than labor, rent and supply costs./New drinks need to win repeat visits./Overseas recovery may lag.',
    price:'修复预期 · 老店能多卖几杯？|Recovery hopes · More cups per store?',
    view:'把过去几年的利润率和估值放在一起看。如果提价撑住了销售额，进店人数却继续减少，盈利修复就更难。|Compare margins and valuations across years. If higher prices mask fewer visits, restoring profits gets harder.',
    watch:'北美及重点市场的同店销售和交易笔数是否同时回升？/出杯效率提高后，门店营业利润率改善了吗？|Are comparable sales and transactions both recovering?/Is faster service lifting store margins?'
  },
  cost:{
    ticker:'COST',name:'开市客|Costco',title:'会员制精算杯 · 续费定乾坤|Membership blend · Renewals matter',
    intro:'把商品价格压低，让会员一年回来很多次。到了续费日，顾客觉得省下的钱超过了年费，就有理由继续交钱。|Low prices keep members coming back. If their savings beat the annual fee, they have a reason to renew.',
    recipe:'商品销售、会员费|Merchandise、Membership fees',shares:[98,2],period:'FY2026',revenue:303.2,op:3.9,
    note:'营业利润约 117 亿美元。会员费收入相当于营业利润的约 50.6%，这个比值没有扣除服务会员的成本。|Operating profit was about $11.7B. Fee revenue equaled 50.6% of operating profit, before accounting for the cost of serving members.',
    risks:'示例远期市盈率约 48 倍，增长稍慢就可能影响溢价。/美加续费率约 92.3%，也要看新增会员。/年费提价的影响消退后，增长更靠客流。|At roughly 48× forward earnings, slower growth can hurt the premium./US and Canada renewals are around 92.3%. New signups matter too./After fee hikes fade, growth needs more visits.',
    price:'偏甜 · 为什么愿意多付？|Premium · Why pay extra?',
    view:'会员每年续费，让收入更容易预测。估值越高，越需要看到老会员留下来，也有新人加入。|Renewals make revenue easier to predict. A high multiple needs both loyal members and new households.',
    watch:'美加续费率与付费会员数怎么变？/剔除年费提价后，会员费收入与同店销售还在增长吗？|How are renewals and paid memberships moving?/Are fees and comparable sales growing beyond price increases?'
  },
  nflx:{
    ticker:'NFLX',name:'奈飞|Netflix',title:'追剧订阅气泡杯 · 内容换利润|Streaming fizz · Content economics',
    intro:'一部剧拍好后，可以给全球会员看。愿意续订的人越多，每个会员分摊的内容成本就越低。广告套餐又多了一笔收入。|One show can reach members worldwide. More renewals spread its cost across more viewers, and ad plans add a second revenue stream.',
    recipe:'流媒体订阅、广告收入|Streaming subscriptions、Advertising',shares:[],period:'FY2025',revenue:45.2,op:29.5,
    note:'2016 年每 100 美元收入留下约 4.3 美元营业利润。到 2025 年是 29.5 美元，2026 年 9 月当季约 31.3 美元。|Operating profit per $100 rose from $4.30 in 2016 to $29.50 in 2025. The September 2026 quarter reached $31.30.',
    risks:'爆款断档，拍片的钱依然要花。/短视频和 YouTube 抢占观看时间，提价可能赶走会员。/业绩指引稍变，股价可能大幅波动。|Production bills continue between hits./YouTube and short videos compete for time and limit pricing power./Guidance changes can move the stock sharply.',
    price:'偏淡 · 内容成本是关键|Cooler · Watch content costs',
    view:'示例远期市盈率约 17 倍，过去五年平均约 32 倍。若新剧成本上升或会员流失，预期利润也会变。|The example forward multiple is about 17× versus a five-year average near 32×. More expensive shows or lost members can change expected earnings.',
    watch:'营业利润率指引能否覆盖新增内容摊销？/会员增长和广告收入能否同步提高？|Can margins absorb rising content amortization?/Are memberships and ad revenue growing together?'
  },
  visa:{
    ticker:'V',name:'Visa|Visa',title:'刷卡过路费杯 · 轻资产高利润|Payment tolls · Asset-light margins',
    intro:'你刷卡买奶茶，银行负责发卡和授信，Visa 帮商家与银行传递交易信息、清算款项，按支付和处理服务收费。|When you pay for tea, a bank issues the card and provides credit. Visa connects banks and merchants and earns fees for processing payments.',
    recipe:'支付服务、跨境交易、增值服务|Payment services、Cross-border transactions、Value-added services',shares:[],period:'2026 Q3 · Sep',op:61.2,
    note:'2026 年 9 月当季营业利润率约 61.2%，接近十年均值 63.2%。发卡行通常承担持卡人的信用风险。|The September 2026 quarter was close to the ten-year operating margin average of 63.2%. Issuers generally bear cardholder credit risk.',
    risks:'消费放缓或出境旅行减少会拖慢交易增长。/实时转账可能绕开卡网络，监管也会影响费率。/基数增大，维持高增速更难。|Weaker spending or travel slows volume./Instant transfers can bypass card networks and regulation can affect fees./Growth is harder on a larger base.',
    price:'看稳定性 · 每笔能收多少？|Steady growth · What does each payment earn?',
    view:'用自身历史估值作参照，重点看交易量和费率能否持续。跨境交易减少时，总笔数增加也可能补不回来。|Compare with Visa’s own history. More transactions may not offset a decline in higher-value cross-border activity.',
    watch:'全球支付额和跨境交易量谁增长更快？/监管和新支付方式有没有改变网络费率？|Which is growing faster, payments or cross-border volume?/Are regulations or alternative networks changing fees?'
  },
  cola:{
    ticker:'KO',name:'可口可乐|Coca-Cola',title:'百年经典甜茶杯 · 防御型消费|Classic sweet tea · Defensive demand',
    intro:'把浓缩液和糖浆卖给装瓶伙伴，再借全球渠道把汽水、果汁、茶和水送进货架。品牌影响顾客愿意为一瓶多付多少钱。|Bottlers buy concentrates and syrups. A global network puts soda, juice, tea and water on shelves, where the brand helps set the price.',
    recipe:'浓缩液业务、成品饮料|Concentrates、Finished drinks',shares:[59,41],period:'FY2025',revenue:47.9,net:27.3,
    note:'另看营业利润率，2026 年 9 月当季约 30%，十年平均约 25%。营业利润还要扣除利息、税等才到净利润。|Separately, operating margin was around 30% in the September 2026 quarter versus a ten-year average near 25%. Interest and taxes affect net income.',
    risks:'控糖趋势可能影响传统汽水销量。/汇率、糖和包装成本会影响利润。/成熟市场销量增长空间有限。|Lower sugar consumption can hurt classic soda sales./Currencies, sugar and packaging affect margins./Mature markets limit volume growth.',
    price:'防御溢价 · 涨价后还买几箱？|Defensive premium · Will buyers keep buying?',
    view:'需求稳定时市场常愿意多付一些。和高波动科技公司对照，看看这份溢价有多少靠稳定销量，又有多少靠提价。|Steady demand can earn a premium. Compare with a volatile tech business and ask how much growth comes from volume versus pricing.',
    watch:'全球销量、提价和产品组合各带来多少增长？/扣除汇率影响，营业利润率还在改善吗？|How much growth comes from cases sold versus price and mix?/Are margins improving after currency effects?'
  }
};

function brewCup(id, label, pearls=0) {
  const shares=brews[id].shares;
  let level=163;
  const stripes=(shares.length?shares:[100]).map((share,i)=>{
    const height=share*1.05;
    level-=height;
    return `<rect x="15" y="${level}" width="90" height="${height+.1}" fill="var(--c${[5,2,4][i]})"/>`;
  }).join('');
  const boba=Array.from({length:pearls},(_,i)=>
    `<circle cx="${60+(i-(pearls-1)/2)*11}" cy="${i%2?151:155}" r="4.5" fill="#A295B9"/>`).join('');
  return `<svg class="cupsvg" role="img" aria-label="${label}" viewBox="0 0 120 174">
    <title>${label}</title><defs><clipPath id="glass-${id}"><path d="M18 44H102L92 155Q91 164 83 164H37Q29 164 28 155Z"/></clipPath></defs>
    <g clip-path="url(#glass-${id})"><rect width="120" height="170" fill="white"/>${stripes}${boba}</g>
    <path d="M15 44H105 M18 44L28 155Q29 164 37 164H83Q91 164 92 155L102 44" stroke="#262726" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`;
}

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
    recipe:'支付服务、跨境交易、增值服务|Payment services、Cross-border transactions、Value-added services',shares:[],period:'FY2026 Q4 · Sep',revenue:12.139,op:59.8,
    note:'2026 年 9 月当季营业利润率约 59.8%。发卡行通常承担持卡人的信用风险。|Operating margin was 59.8% in the September 2026 quarter. Issuers generally bear cardholder credit risk.',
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
  },
  "msft": {
    "name": "微软|Microsoft",
    "title": "企业全能杯 · 云与办公双引擎|Cloud & Office",
    "intro": "一手攥着全球企业和个人离不开的办公软件与订阅，一手做云计算与 AI 基建，商业模式稳健且抗打。|Microsoft sells Microsoft 365, Azure cloud services, Windows and Xbox. Businesses subscribe to its office software for their staff, and pay to run their apps on Azure.",
    "recipe": "办公与商业、智能云、个人计算|Productivity、Cloud、Personal computing",
    "shares": [
      42.2,
      41.5,
      16.3
    ],
    "period": "FY2026",
    "revenue": 331.839,
    "net": 40.3,
    "receipt": [
      32.1,
      27.6,
      40.3
    ],
    "labels": [
      "营收成本|Cost of revenue",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.microsoft.com/investor/reports/ar26/",
    "pearls": 4,
    "note": "2026 财年每 100 美元收入，约 32.1 美元是营收成本，约 27.6 美元是其余费用和调整的净额，约 40.3 美元是净利润。净利润包含营业外项目。|In fiscal 2026, out of every $100 of revenue, about $32.1 was cost of revenue, about $27.6 was other expenses and adjustments (net), and about $40.3 was net profit. Net profit includes non-operating items.",
    "red": 1,
    "risks": "AI 算力与云基建资本开支庞大，短期折旧与投入节奏会考验利润释放斜率/企业 IT 预算与 AI 工具付费转化节奏若放缓，会影响增速预期/游戏等个人计算业务存在阶段性波动|AI hardware adds depreciation./Customers may resist paid upgrades./Gaming demand fluctuates.",
    "price": "云与办公 · 云收入能跟上投入吗？|Cloud & Office · Can cloud sales keep up with spending?",
    "view": "作为大盘核心科技权重，市场通常给予较高确定性溢价，需结合自身历史估值区间与云/AI 增速兑现度来衡量“甜度”是否偏高。|Cloud capacity earns a premium only if customers keep paying for new seats and AI features as depreciation rises.",
    "watch": "Azure 与微软云整体增速及 AI 贡献度/企业订阅续费、席位扩张与资本开支指引|Track Azure growth and AI usage./Compare paid seats with capital spending.",
    "ticker": "MSFT"
  },
  "googl": {
    "name": "谷歌（Alphabet）|Google (Alphabet)",
    "title": "流量印钞杯 · 转型看点足|Search in transition",
    "intro": "靠搜索和 YouTube 庞大的用户注意力收广告费，同时云业务也在快速长个子，现金流很猛，但正处于 AI 重塑搜索习惯的关口。|Google Search and YouTube help you find information and watch videos. Alphabet, the company behind them, makes most of its money from ads, and also sells cloud services and subscriptions.",
    "recipe": "搜索等广告、谷歌云、订阅平台及设备、YouTube 广告、联盟及其他|Search & other ads、Google Cloud、Subscriptions & devices、YouTube ads、Network & other",
    "shares": [56, 15, 12, 10, 7],
    "period": "FY2025",
    "revenue": 402.836,
    "net": 32.8,
    "receipt": [
      40.3,
      26.9,
      32.8
    ],
    "labels": [
      "营收成本|Cost of revenue",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm",
    "pearls": 4,
    "note": "2025 年每 100 美元收入，约 40.3 美元是营收成本，包括流量分成、内容授权和数据中心折旧等；其余费用及调整净额约 26.9 美元，净利润约 32.8 美元。|In 2025, out of every $100 of revenue, about $40.3 was cost of revenue, including payments to partners for traffic, content licenses and data center depreciation. Other expenses and adjustments were about $26.9 (net), and net profit was about $32.8.",
    "red": 2,
    "risks": "AI 对话与新入口可能分流传统搜索流量与广告变现模式/巨额 AI 算力与基础设施资本开支会拉高折旧与现金支出压力/全球反垄断与监管合规仍是不确定变量|Chatbots compete for searches./Servers raise depreciation./Antitrust rules may change distribution.",
    "price": "搜索转型 · AI 搜索能留住广告吗？|Search in transition · Can AI search retain advertisers?",
    "view": "相比过去几年搜索监管担忧较重时的折价状态，当前利润率处于历史偏高水位，看“甜度”重点看高利润率与 AI 变现能否延续。|AI answers cost money to generate. Compare revenue per search with serving costs and the margin earned by Cloud.",
    "watch": "搜索与 YouTube 广告增速及 AI 变现表现/Google Cloud 增速与营业利润率、资本开支节奏|Check Search and YouTube ad growth./Compare Cloud margins with investment.",
    "ticker": "GOOGL"
  },
  "amzn": {
    "name": "亚马逊|Amazon",
    "title": "云与广告双料杯 · 投入周期长|Cloud & ads",
    "intro": "表面是全球最大线上商城之一，真正赚钱的“高能小料”其实是 AWS 云计算和站内广告，现在又在 AI 基建上猛踩油门。|Amazon sells goods itself, charges fees to sellers on its marketplace, and rents computing power and storage to businesses through AWS.",
    "recipe": "线上商店、卖家服务、AWS 云服务、广告与订阅、实体店及其他|Online stores、Seller services、AWS、Ads & subscriptions、Stores & other",
    "shares": [38, 24, 18, 16, 4],
    "period": "FY2025",
    "revenue": 716.924,
    "net": 10.8,
    "receipt": [
      49.7,
      39.5,
      10.8
    ],
    "labels": [
      "销售成本|Cost of sales",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm",
    "pearls": 4,
    "note": "2025 年每 100 美元净销售额中，约 49.7 美元是销售成本（含进货和部分运输成本），约 39.5 美元是其余支出及调整的净额，约 10.8 美元是净利润。净利润包含营业外项目。|In 2025, out of every $100 of net sales, about $49.7 was cost of sales (including the goods themselves and some shipping), about $39.5 was other spending and adjustments (net), and about $10.8 was net profit. Net profit includes non-operating items.",
    "red": 2,
    "risks": "资本开支大幅攀升导致自由现金流承压，市场对“砸钱换增长”的回报周期高度敏感/零售业务受宏观消费与促销节奏影响，增速起伏会带来预期差/云计算与广告竞争持续加剧|New capacity consumes cash./Discounts squeeze retail margins./Cloud and ad rivals compete on price.",
    "price": "云与广告 · 云利润能撑起扩建吗？|Cloud & ads · Can AWS fund expansion?",
    "view": "利润率虽处高位但自由现金流受重金投入拖累，甜度评估要同时看“利润兑现”与“资本开支强度”是否匹配。|AWS can lift earnings while new data centers drain cash. Compare operating profit with free cash flow.",
    "watch": "AWS 营收增速与营业利润率/广告增速、零售履约效率与资本开支指引|Track AWS sales and operating margin./Check ads, fulfillment costs and spending.",
    "ticker": "AMZN"
  },
  "meta": {
    "name": "Meta|Meta",
    "title": "社交广告杯 · 效率敏感度高|Social ads",
    "intro": "靠 Facebook、Instagram、WhatsApp 等“应用全家桶”吸纳海量用户时长，再用 AI 算法帮广告主精准投广告，赚钱效率高，但对广告景气和 AI 烧钱很敏感。|Ads on social platforms. Revenue grew about 22% in 2025, while net profit dipped slightly, partly because of a higher income tax expense.",
    "recipe": "广告、应用其他、现实实验室|Ads、Other apps、Reality Labs",
    "shares": [
      97.6,
      1.3,
      1.1
    ],
    "period": "FY2025",
    "revenue": 200.966,
    "net": 30.1,
    "receipt": [
      18,
      51.9,
      30.1
    ],
    "labels": [
      "营收成本|Cost of revenue",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm",
    "pearls": 4,
    "note": "每 100 美元收入约有 18 美元是下方标注的直接成本，51.9 美元是其余成本、费用及调整净额，30.1 美元是净利润。|Out of every $100 of revenue, about $18 is the direct cost labeled below, $51.9 is other costs, expenses and adjustments, and $30.1 is net profit.",
    "red": 1,
    "risks": "营收高度依赖数字广告预算，宏观经济或广告主缩减预算时波动明显/AI 基建与前沿技术投入规模大，市场会盯着投入产出比/隐私政策、青少年保护与欧美监管规则持续收紧|Ad budgets can shrink./AI spending may outrun returns./Privacy rules restrict targeting.",
    "price": "社交广告 · AI 推荐值多少钱？|Social ads · Do AI recommendations pay off?",
    "view": "经历了此前的大幅估值修复后，当前甜度更看重“广告量价齐升 + 费用控制”能否持续，需对照自身历史区间判断当前预期是否偏满。|Better targeting can lift ad prices. Check whether those gains cover new servers and research.",
    "watch": "广告展示量与单价变化、日活、时长粘性/全年资本开支与运营费用指引|Compare impressions and price per ad./Check spending guidance and engagement.",
    "ticker": "META"
  },
  "ant": {
    "name": "Anthropic|Anthropic",
    "title": "前沿 AI 杯 · 高增速高烧钱|Frontier AI",
    "intro": "主打 Claude 系列大模型与企业/开发者 AI 服务的头部 AI 公司，营收暴增但目前仍处于高投入、尚未实现稳定盈利的阶段。|AI model services. Only the full years in the prospectus are compared. The 2025 GAAP net loss was about $41.97B, of which about $34.31B came from changes in the fair value of convertible notes and similar instruments.",
    "recipe": "美国、海外|US、International",
    "shares": [
      73.3,
      26.7
    ],
    "period": "FY2025",
    "revenue": 4.585,
    "net": -915.3,
    "receipt": [
      60.5,
      954.8,
      -915.3
    ],
    "labels": [
      "服务客户的营收成本|Cost of serving customers",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    "pearls": 5,
    "note": "每 100 美元收入对应约 915.3 美元 GAAP 净亏损。百格图显示总净支出的构成。亏损包含金融工具公允价值变动。|Every $100 of revenue came with about $915.3 of GAAP net loss. The 100-square grid shows what the total net spending was made of. The loss includes changes in the fair value of financial instruments.",
    "red": 2,
    "risks": "尚未实现稳定盈利，且背负长期巨额算力承诺，商业化变现速度必须跟上支出/大模型技术迭代极快、竞争惨烈，护城河仍在动态验证中/刚上市不久，高成长预期下的股价波动会非常剧烈|Long compute contracts consume cash./New models can displace Claude./Growth expectations amplify price swings.",
    "price": "前沿 AI · 收入能追上算力支出吗？|Frontier AI · Can sales catch up with compute bills?",
    "view": "典型的高预期/高甜度成长标的，不能用传统成熟公司“多少年回本”去硬套，更多是市场在给未来几年营收爆发与 AI 格局定调。|With negative earnings, compare recurring sales with compute commitments and the cost of each model request.",
    "watch": "季度营收增速与年化经常性、运行收入节奏/算力成本控制、毛利率变化与企业客户留存|Track revenue and repeat contracts./Check compute costs and client retention.",
    "ticker": "ANT"
  },
  "spcx": {
    "name": "SpaceX|SpaceX",
    "title": "硬核跨界杯 · 重资产高梦想|Space & AI",
    "intro": "把商业发射、星链（Starlink）卫星通信以及 AI 算力业务揉在一起的太空与科技巨头，既卖“太空运力/网络”，也承接前沿算力需求。|SpaceX launches payloads for customers, sells satellite internet through Starlink, and also runs xAI and X.",
    "recipe": "卫星连接、航天、人工智能|Starlink、Space、AI",
    "shares": [
      61,
      21.9,
      17.1
    ],
    "period": "FY2025",
    "revenue": 18.674,
    "net": -26.4,
    "receipt": [
      50.6,
      75.8,
      -26.4
    ],
    "labels": [
      "营收成本|Cost of revenue",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm",
    "pearls": 5,
    "note": "2025 年每 100 美元收入对应约 26.4 美元合并净亏损。百格图显示总净支出的构成。合并净亏损与卫星连接分部的营业利润是不同口径。|In 2025, every $100 of revenue came with about $26.4 of combined net loss. The 100-square grid shows what the total net spending was made of. The combined net loss and the Connectivity segment's operating profit are measured differently.",
    "red": 2,
    "risks": "资本开支极其庞大，重资产扩张节奏一旦放缓或遇阻，现金流与预期都会受影响/发射任务进度、技术路线与卫星、太空监管存在工程与政策不确定性/市场给予的远期成长预期较高，波动幅度大|Satellite deployment requires cash./Launch delays disrupt service./High expectations leave little room for setbacks.",
    "price": "航天与 AI · 星链能养活新业务吗？|Space & AI · Can Starlink fund expansion?",
    "view": "属于高预期赛道，对比自身上市后交易区间与大盘均值，看甜度重点看星链现金流造血与新业务商业化进度。|Compare cash from Starlink subscriptions with launches, new satellites and AI infrastructure.",
    "watch": "星链用户规模与利润贡献、发射与算力业务增速/季度资本开支与自由现金流状况|Check subscribers and segment profit./Compare capital spending with cash flow.",
    "ticker": "SPCX"
  },
  "brkb": {
    "name": "伯克希尔·哈撒韦|Berkshire Hathaway",
    "title": "稳健压舱杯 · 现金储备极厚|Insurance float",
    "intro": "不像单做一款产品的公司，而是靠保险收保费攒出“浮存金”，再搭配铁路、能源、制造业和庞大现金储备一起运转的“商业航母”。|Insurance, railroads and many other businesses. 2025 revenue was close to the year before, while net profit fell. Changes in the value of its stock holdings count toward reported net profit, which can make profit swing more than revenue.",
    "recipe": "商品与服务、保费、铁路与能源、投资收入、租赁|Goods & services、Premiums、Rail & energy、Investment income、Leasing",
    "shares": [53.7, 23.9, 13.4, 6.3, 2.7],
    "period": "FY2025",
    "revenue": 371.444,
    "net": 18,
    "receipt": [
      43.1,
      38.9,
      18
    ],
    "labels": [
      "商品及服务销售成本|Cost of goods and services sold",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm",
    "pearls": 2,
    "note": "每 100 美元收入约有 43.1 美元是下方标注的直接成本，38.9 美元是其余成本、费用及调整净额，18 美元是净利润。|Out of every $100 of revenue, about $43.1 is the direct cost labeled below, $38.9 is other costs, expenses and adjustments, and $18 is net profit.",
    "red": 1,
    "risks": "保险定价周期进入竞争加剧或费率走软阶段时，承保利润增速可能放缓/铁路、能源与制造业受宏观经济周期影响，现金流与利润会随景气波动/巨额现金储备如何高效配置、以及高层交接后的治理延续性也是长期观察点|Low premiums squeeze underwriting./Rail and energy follow the economy./Idle cash can depress returns.",
    "price": "稳健压舱 · 浮存金用得好吗？|Insurance float · How well is float invested?",
    "view": "更看重账面价值/内在价值与历史估值中枢的对比，偏防御与稳健复利，适合作为高波动成长股的“压舱对照杯”。|Investment gains can swing reported profit. Check underwriting, operating earnings and book value over several years.",
    "watch": "保险综合成本率（如 2025 年财险综合成本率 87.1%）与浮存金变化/铁路、能源营业利润与巨额现金储备动向|Check combined ratio and float./Track rail earnings and cash deployment.",
    "ticker": "BRK.B"
  },
  "mo": {
    "name": "奥驰亚|Altria",
    "title": "高分红老味杯 · 销量下滑靠提价|Dividends",
    "intro": "以传统卷烟为主、分红派息极为慷慨的老牌公司，靠品牌粘性和涨价稳住利润，但传统烟草销量长期萎缩，正在寻找无烟品类的接力棒。|Tobacco. In 2025, smokeable products such as cigarettes and cigars were about 88% of net revenue. E-vapor and other products were so small that they round to zero and aren't shown separately.",
    "recipe": "可燃烟草、口含产品|Smokeables、Oral products",
    "shares": [
      88,
      12
    ],
    "period": "FY2025",
    "revenue": 23.279,
    "net": 29.8,
    "receipt": [
      24,
      46.2,
      29.8
    ],
    "labels": [
      "销售成本（消费税另计）|Cost of sales (excise taxes counted separately)",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/764180/000076418026000017/mo-20251231.htm",
    "pearls": 1,
    "note": "每 100 美元收入约有 24 美元是下方标注的直接成本，46.2 美元是其余成本、费用及调整净额，29.8 美元是净利润。|Out of every $100 of revenue, about $24 is the direct cost labeled below, $46.2 is other costs, expenses and adjustments, and $29.8 is net profit.",
    "red": 2,
    "risks": "传统卷烟销量持续下滑，仅靠涨价能撑多久存在天花板/无烟业务面临激烈竞争与监管变数，此前也曾撤回过 2028 年无烟营收目标/烟草行业政策与健康控烟趋势是长期结构性逆风|Cigarette sales keep falling./New products face regulation./Smoking restrictions curb demand.",
    "price": "高分红 · 提价能补回销量吗？|Dividends · Can pricing offset falling volumes?",
    "view": "小白看它往往更看重“股息吸引力”与历史估值/股息率分位，属于典型的低增长、高派息型标的。|A high dividend yield depends on cash from a shrinking cigarette business. Can higher prices offset fewer packs sold?",
    "watch": "传统卷烟销量降幅与提价幅度/无烟产品营收增速与整体利润率能否守住|Compare prices with shipment declines./Watch smoke-free sales and margins.",
    "ticker": "MO"
  },
  "mcd": {
    "name": "麦当劳|McDonald's",
    "title": "加盟收租杯 · 性价比拉锯战|Franchises",
    "intro": "虽然大家都叫它汉堡店，但公司很大一部分收入和利润其实来自向加盟商收特许经营费和租金，轻资产属性很强，但最近也在拼“性价比留客”。|Company-run and franchised restaurants. In 2025, about 62% of the company's revenue came from franchised restaurants, including rent and royalties.",
    "recipe": "加盟收入、直营销售、其他|Franchises、Company stores、Other",
    "shares": [
      61.6,
      36,
      2.4
    ],
    "period": "FY2025",
    "revenue": 26.885,
    "net": 31.9,
    "receipt": [
      40.5,
      27.6,
      31.9
    ],
    "labels": [
      "直营餐厅及加盟物业成本|Company-run restaurant and franchised property costs",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm",
    "pearls": 2,
    "note": "每 100 美元收入约有 40.5 美元是下方标注的直接成本，27.6 美元是其余成本、费用及调整净额，31.9 美元是净利润。|Out of every $100 of revenue, about $40.5 is the direct cost labeled below, $27.6 is other costs, expenses and adjustments, and $31.9 is net profit.",
    "red": 1,
    "risks": "美国及部分市场客流与同店销售承压（如 2026 年 Q3 全球同店销售增 1.5%、美国微跌 0.2%），推超值套餐虽然能稳客流，但会考验门店利润率/餐饮外卖与竞品分流激烈/海外汇率波动会影响报表数字|Promotions can compress margins./Rivals draw diners away./Refinancing may increase interest.",
    "price": "加盟收租 · 套餐能带回客流吗？|Franchises · Can value meals restore traffic?",
    "view": "属于稳健消费股，甜度评估要看当前估值相比自身历史均值是否偏高，以及同店增速能否重新加快。|Franchise fees depend on restaurant sales. Discounting only helps if repeat visits make up for thinner margins.",
    "watch": "全球与美国同店销售、客流与客单价变化/加盟商盈利健康度与分红、回购节奏|Compare visits with average checks./Track franchisee profits and payouts.",
    "ticker": "MCD"
  },
  "nke": {
    "name": "耐克|Nike",
    "title": "运动潮牌杯 · 正处于调整期|Retail reset",
    "intro": "全球运动鞋服龙头，品牌辨识度极高，但前几年过度依赖直营与部分经典鞋款后，正经历产品焕新、渠道调整与利润率修复的阶段。|Sportswear and sneakers. Fiscal 2026 revenue was close to the year before but still below fiscal 2024. Footwear brings in about 64% of revenue.",
    "recipe": "鞋类、服装、装备及其他|Footwear、Apparel、Other",
    "shares": [
      63.6,
      29,
      7.4
    ],
    "period": "FY2026",
    "revenue": 46.398,
    "net": 6.7,
    "receipt": [
      57.1,
      36.2,
      6.7
    ],
    "labels": [
      "营收成本|Cost of revenue",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/320187/000032018726000088/nke-20260531.htm",
    "pearls": 1,
    "note": "每 100 美元收入约有 57.1 美元是下方标注的直接成本，36.2 美元是其余成本、费用及调整净额，6.7 美元是净利润。|Out of every $100 of revenue, about $57.1 is the direct cost labeled below, $36.2 is other costs, expenses and adjustments, and $6.7 is net profit.",
    "red": 2,
    "risks": "营收与直营渠道（尤其是数字渠道）仍面临下滑压力，大中华区等市场复苏偏慢/营业利润率处于历史偏低水平，新品接力与促销去库存仍需时间/运动鞋服赛道的跑鞋与潮流竞品分流明显|Direct sales may fall./Clearance hurts margins./Running brands compete for attention.",
    "price": "渠道调整 · 新品能减少打折吗？|Retail reset · Can new shoes sell at full price?",
    "view": "基本面还在“调口味、去库存”的爬坡期，看甜度不能只看单季毛利跳升，更要看主营收入止跌回升与营业利润率回暖的可持续性。|Look for full-price sales and sustained margin recovery before treating a strong quarter as a turnaround.",
    "watch": "营收增速与 NIKE Direct 、 批发渠道表现/毛利率与营业利润率能否稳步回到历史中枢|Compare direct and wholesale growth./Track gross and operating margins.",
    "ticker": "NKE"
  },
  "unh": {
    "name": "联合健康|UnitedHealth",
    "title": "医疗巨无霸杯 · 赔付率定生死|Medical costs",
    "intro": "美国最大的医疗健康集团之一，一边收保费做健康保险（UnitedHealthcare），一边做医疗服务、药房与健康数据（Optum），体量巨大但对医疗费用和医保政策极其敏感。|UnitedHealthcare sells health insurance. Optum provides medical care, pharmacy benefit management and health data services.",
    "recipe": "保费、产品销售、医疗服务、投资及其他|Premiums、Products、Services、Investments & other",
    "shares": [79, 12, 8, 1],
    "period": "FY2025",
    "revenue": 447.567,
    "net": 2.7,
    "receipt": [
      81.5,
      15.8,
      2.7
    ],
    "labels": [
      "医疗成本和产品成本|Medical and product costs",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/731766/000073176626000062/unh-20251231.htm",
    "pearls": 3,
    "note": "按 2025 年年报，每 100 美元收入中，约 81.5 美元是医疗和产品成本，约 15.8 美元是其余支出及调整（含运营费用、利息和税等），约 2.7 美元是归普通股股东的净利润。|Based on the 2025 annual report, out of every $100 of revenue, about $81.5 was medical and product costs, about $15.8 was other spending and adjustments (including operating costs, interest and taxes), and about $2.7 was net profit for common shareholders.",
    "red": 2,
    "risks": "医疗赔付率（MCR，如 2026 年 Q3 约 88.4%）一旦高于预期，利润会被迅速挤压/美国联邦医疗保险（Medicare）、州医疗补助（Medicaid）报销政策与监管变化会直接影响收入与利润/医疗服务成本通胀与部分亏损合同调整需要持续消化|Higher claims squeeze margins./Government rates can change./Optum may recover slowly.",
    "price": "医疗保险 · 保费能覆盖医疗账单吗？|Medical costs · Can premiums cover claims?",
    "view": "经历此前医疗成本与政策扰动带来的估值波动后，当前甜度看重“赔付率控制 + 盈利修复兑现”是否符合预期。|Small changes in claims can erase much of the margin. Compare premium increases with medical spending.",
    "watch": "医疗赔付率（MCR）与参保人数变化/Optum 各板块利润修复与全年盈利指引|Track medical costs and membership./Check Optum profits and guidance.",
    "ticker": "UNH"
  },
  "dis": {
    "name": "迪士尼|Disney",
    "title": "IP 乐园杯 · 乐园顶梁柱|Parks & media",
    "intro": "手握无数经典 IP，既有主题乐园和邮轮度假，也有影视流媒体和体育转播；现在真正撑起利润大头的往往是线下“体验/乐园”，而不是拍电影。|Entertainment, sports and experiences. Fiscal 2026 revenue was about $102.3B, and the Experiences segment earned more operating profit than Entertainment or Sports.",
    "recipe": "娱乐、体验、体育|Entertainment、Experiences、Sports",
    "shares": [
      44.9,
      38.7,
      16.4
    ],
    "period": "FY2026",
    "revenue": 102.344,
    "net": 9.7,
    "receipt": [
      62,
      28.3,
      9.7
    ],
    "labels": [
      "服务及产品成本|Cost of services and products",
      "其余支出及调整|Other net costs"
    ],
    "source": "https://www.sec.gov/Archives/edgar/data/1744489/000174448926000066/dis-20261003.htm",
    "pearls": 3,
    "note": "每 100 美元收入约有 62 美元是下方标注的直接成本，28.3 美元是其余成本、费用及调整净额，9.7 美元是净利润。|Out of every $100 of revenue, about $62 is the direct cost labeled below, $28.3 is other costs, expenses and adjustments, and $9.7 is net profit.",
    "red": 2,
    "risks": "主题乐园与邮轮扩建资本开支高，若消费景气放缓或门票、客流承压，现金流与利润弹性会受考验/体育转播版权成本持续攀升，而传统有线电视订户仍在流失/影视内容票房与流媒体盈利稳定性仍需持续验证|Expansion relies on steady traffic./Sports rights are expensive./Film and streaming returns fluctuate.",
    "price": "IP 乐园 · 乐园能撑住内容投入吗？|Parks & media · Can parks fund new content?",
    "view": "从过去几年流媒体巨亏阵痛走到盈利改善阶段，甜度评估更看重“体验板块稳健增长 + 流媒体与体育利润释放”能否抵消内容与资本开支压力。|Check whether park and streaming profits can cover construction, content and sports rights.",
    "watch": "体验（Experiences）板块营收、利润与客流、预订情况/娱乐、流媒体利润率、体育版权成本与自由现金流指引|Check bookings and park profits./Compare streaming margins, rights costs and cash flow.",
    "ticker": "DIS"
  }
};

const brewColors=['#BDB4D0','#DCC59C','#B5C0C9','#D99AA0','#B89C84'];
function brewBands(id){
  const {shares,recipe}=brews[id];
  const count=recipe.split('|')[0].split('、').length;
  const bands=shares.length?[...shares]:Array(count).fill(100/count);
  // Preserve the printed shares while keeping Meta's two small slices visible.
  if(id==='meta'){
    bands[0]-=4.5;
    bands[1]+=2.25;
    bands[2]+=2.25;
  }
  return bands.map(value=>value*100/bands.reduce((a,b)=>a+b,0));
}
function brewCup(id, label, pearls=0) {
  const shares=brewBands(id);
  let level=163;
  const stripes=(shares.length?shares:[100]).map((share,i)=>{
    const height=share*1.05;
    level-=height;
    return `<rect x="15" y="${level}" width="90" height="${height+.1}" fill="${brewColors[i]}"/>`;
  }).join('');
  const boba=Array.from({length:pearls},(_,i)=>
    `<circle cx="${60+(i-(pearls-1)/2)*11}" cy="${i%2?151:155}" r="4.5" fill="#A295B9"/>`).join('');
  return `<svg class="cupsvg" role="img" aria-label="${label}" viewBox="0 0 120 174">
    <title>${label}</title><defs><clipPath id="glass-${id}"><path d="M18 44H102L92 155Q91 164 83 164H37Q29 164 28 155Z"/></clipPath></defs>
    <g clip-path="url(#glass-${id})"><rect width="120" height="170" fill="white"/>${stripes}${boba}</g>
    <path d="M15 44H105 M18 44L28 155Q29 164 37 164H83Q91 164 92 155L102 44" stroke="#262726" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`;
}

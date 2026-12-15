// Bilingual copy from 28杯文案. Percent labels retain ranges.
// Weights are only used to size the illustration. Receipt = costs, expenses, net.
const menu28 = {
  aapl: {
    ticker: "AAPL",
    name: ["苹果","Apple"],
    nickname: ["生态奶盖鲜奶茶","The Ecosystem Cream Latte"],
    tags: ["稳健主食杯 · 生态粘性强","Steady Staple · Ecosystem Lock-In"],
    pitch: ["先卖设备，再靠应用商店和订阅持续收费。用户换机慢一点，服务收入还能帮忙稳住利润。","Sells everyday devices like iPhones and Macs first, then collects high-margin recurring fees from the App Store, iCloud, and subscriptions—steady overall, though not immune to slowdowns."],
    parts: [
      {"label":["iPhone","iPhone"],"short":"iPhone","percent":"53%","weight":53,"copy":["整杯的茶底。新机上市后，用户是立刻换机还是把旧手机再用一年，直接影响当年的销售。","The base brew. Each launch tests whether owners upgrade now or keep their phones another year."]},
      {"label":["服务","Services"],"short":"Services","percent":"26%","weight":26,"copy":["利润丰厚的奶盖。用户按月买 iCloud 空间，开发者也会为部分应用交易付佣金。","A rich layer of cream. Customers pay for iCloud storage each month and developers pay commissions on eligible sales."]},
      {"label":["Mac、iPad 与穿戴设备","Mac, iPad & Wearables"],"short":"Mac, iPad & Wearables","percent":"21%","weight":21,"copy":["让口味更完整的配料。手表、平板和电脑共用照片与应用，换掉整套设备就更麻烦。","The finishing toppings. Shared photos and apps make switching an entire set of devices more work."]}
    ],
    risks: [{"red":true,"text":[["换机依赖","新机吸引力减弱，整年销售都会受影响。"],["iPhone Concentration","Over half of revenue still ties to iPhone, so softer upgrade cycles can slow the whole business."]]},{"red":false,"text":[["平台监管","应用商店抽成规则变化可能压低利润。"],["App Store & Regulatory Pressure","Global antitrust rulings and platform rule shifts could trim high-margin service fees."]]},{"red":false,"text":[["规模效应","体量越大，维持原有增速越难。"],["Mega-Cap Valuation Sensitivity","At massive scale, slower top-line growth can trigger valuation pullbacks."]]}],
    receipt: [53,19,28],
    note: ["高毛利服务能缓冲硬件成本波动。","High-margin services help cushion hardware cost swings and keep profit retention solid."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["市场愿意为稳定性多付钱，估值在自身历史区间偏高。","Trades at a steady-quality premium versus the ~23-year market payback benchmark and sits toward the warmer end of its own historical range."],
    watch: [[["服务增长","订阅和应用商店收入能否稳步增长？"],["Services Growth","Watch if subscription and App Store growth stays resilient; steady expansion supports margins, while a sharp slowdown pressures valuation."]],[["换机需求","大中华区销量和新机订单有没有回暖？"],["iPhone & Greater China Demand","Watch upgrade momentum and China sales; stronger traction lifts top-line growth, while weakness drags overall pace."]]]
  },
  sbux: {
    ticker: "SBUX",
    name: ["星巴克","Starbucks"],
    nickname: ["经典门店现调杯","The Storefront Classic Brew"],
    tags: ["经典门店杯 · 依赖同店热度","Storefront Staple · Traffic-Driven"],
    pitch: ["门店每天能卖多少杯、每单收多少钱，决定这家咖啡连锁能赚多少。","Runs coffee and tea shops worldwide selling drinks and food—familiar everywhere, though store labor, rent, and customer traffic directly shape how much money sticks."],
    parts: [
      {"label":["饮品","Beverages"],"short":"Beverages","percent":"59%","weight":59,"copy":["门店的招牌茶底。早高峰能多做几杯拿铁或冷萃，直接影响一天的流水。","The signature brew. How many lattes and cold brews a store serves during the morning rush matters for daily sales."]},
      {"label":["其他收入","Other Revenue"],"short":"Other Revenue","percent":"21%","weight":21,"copy":["可以带回家的茶包。顾客还会买包装咖啡和杯子，授权门店也会交费。","A take-home sachet. Packaged coffee, mugs and fees from licensed stores bring in extra sales."]},
      {"label":["食品","Food"],"short":"Food","percent":"20%","weight":20,"copy":["配咖啡的小点心。点单时多加一份三明治，客流不变也能提高每单收入。","A pastry on the side. A breakfast sandwich lifts the average ticket without another customer walking in."]}
    ],
    risks: [{"red":true,"text":[["门店成本","客流下降，房租和排班成本却很难同步下降。"],["Sticky Store Costs & Traffic","Fixed rent, wages, and ingredient costs squeeze profits whenever same-store traffic or ticket size softens."]]},{"red":false,"text":[["同行竞争","咖啡和茶饮品牌打折，顾客容易转去别家。"],["Fierce Coffee & Tea Competition","Rivals and specialty chains compete for daily visits, requiring constant menu innovation."]]},{"red":false,"text":[["区域分化","不同市场的门店恢复速度不一。"],["Uneven Regional Recovery","Key overseas and domestic markets can recover at different speeds, creating uneven momentum."]]}],
    receipt: [71,21,8],
    note: ["租金和人工会吃掉相当一部分销售收入。","Store-level labor, ingredients, and rent keep net margin modest compared with asset-light tech."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["对照大盘和自身近年水平，现有定价需要老店恢复盈利。","Evaluated against market averages and its own multi-year range around store-recovery and margin-rebound expectations."],
    watch: [[["同店销售","增长来自更多订单还是提价？"],["Same-Store Sales & Traffic","Watch if customer visits and comparable sales improve; rising traffic helps operating leverage, while weak traffic hurts store margins."]],[["门店利润","出杯提速有没有降低每单成本？"],["Store Margin & Execution","Watch whether store efficiency and menu initiatives lift operating profit; steady execution rebuilds confidence, while cost creep weighs on earnings."]]]
  },
  cola: {
    ticker: "KO",
    name: ["可口可乐","Coca-Cola"],
    nickname: ["百年经典甜茶杯","The Century Classic Fizz"],
    tags: ["百年甜茶杯 · 抗跌稳健派","Defensive Classic · Pricing Power"],
    pitch: ["靠品牌和装瓶网络把饮料卖到世界各地。销量和每瓶售价一起决定收入。","Uses iconic brands and a massive global distribution network to sell beverage concentrates and drinks—steady and defensive, though built for slow compounding rather than fireworks."],
    parts: [
      {"label":["碳酸饮料","Sparkling Soft Drinks"],"short":"Sparkling drinks","percent":"68%","weight":68,"copy":["招牌气泡底。装瓶商买浓缩液，在当地加水、装瓶和配送，品牌方靠全球渠道扩大销量。","The signature fizz. Bottlers buy concentrate, add water and distribute locally, extending the reach of each brand."]},
      {"label":["果汁、乳品与植物饮料","Juice, Dairy & Plant-Based"],"short":"Juice, dairy & plants","percent":"16%","weight":16,"copy":["换口味的果奶层。早餐果汁和乳饮料让品牌进入汽水较少出现的消费场景。","A fruity milk layer. Juice and dairy drinks reach breakfast tables where soda is less common."]},
      {"label":["水、运动饮料、茶与咖啡","Hydration, Sports, Tea & Coffee"],"short":"Water, tea & more","percent":"16%","weight":16,"copy":["清爽的补水层。运动补水和通勤提神带来不同于聚餐的购买需求。","A refreshing splash. Workouts and morning commutes create demand outside regular mealtimes."]}
    ],
    risks: [{"red":true,"text":[["控糖趋势","消费者减少含糖饮料，经典产品可能失去销量。"],["Health & Sugar Shifts","Changing consumer tastes and lower-sugar habits can weigh on traditional sugary drink volumes over time."]]},{"red":false,"text":[["汇率与原料","美元走强或包装涨价会挤压利润。"],["FX & Input Cost Swings","Currency moves and packaging/ingredient costs can create quarterly noise in reported results."]]},{"red":false,"text":[["成熟市场","销量增长慢，提价也有上限。"],["Mature Growth Pace","As a global staple, explosive growth is rare—returns lean more defensive than high-octane."]]}],
    receipt: [39,37,24],
    note: ["品牌议价能力和装瓶分工有助于保留利润。","Strong brand pricing helps keep net margin healthy for a consumer staple."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["稳定需求常带来高于大盘的溢价，和自身常见水平较接近。","Often carries a defensive quality cushion versus broad market benchmarks and sits near its typical historical staple range."],
    watch: [[["量价拆分","提价后实际卖出的箱数有没有减少？"],["Unit Case Volume vs. Pricing","Watch how volume growth and price/mix balance out; healthy volume plus disciplined pricing supports steady earnings, while volume drops signal demand fatigue."]],[["汇率影响","剔除汇率后营业利润率是否稳定？"],["Currency & Operating Margin","Watch foreign-exchange headwinds and operating margin stability; steady margins protect cash flow, while FX/cost spikes trim near-term gains."]]]
  },
  mcd: {
    ticker: "MCD",
    name: ["麦当劳","McDonald's"],
    nickname: ["加盟收租汉堡杯","The Franchise Royalty Cup"],
    tags: ["加盟收租杯 · 性价比拉锯战","Franchise Cash Cow · Value Tug-of-War"],
    pitch: ["让加盟商经营大部分餐厅，自己收租金和特许费。套餐既得让顾客觉得划算，也得让店主赚钱。","Looks like a burger chain on every corner, yet much of its profit comes from collecting royalties and rent from franchisees—asset-light in structure, though currently balancing value deals with margins."],
    parts: [
      {"label":["加盟餐厅","Franchised Restaurants"],"short":"Franchises","percent":"62%","weight":62,"copy":["持续回甘的浓缩糖浆。加盟商经营门店，麦当劳收租金和按销售额计算的特许权使用费。","A syrup with a lasting finish. Franchisees run the stores and pay rent and royalties linked to sales."]},
      {"label":["直营餐厅","Company-Operated Sales"],"short":"Company stores","percent":"36%","weight":36,"copy":["自己现调的茶底。顾客付的整笔餐费都计入收入，食材和店员工资也由公司承担。","The house brew. The full check counts as revenue, while the company pays for food and labor."]},
      {"label":["其他收入","Other Revenues"],"short":"Other","percent":"2%","weight":2,"copy":["杯沿的一点糖。部分加盟商还会为门店技术和支持服务付费。","A dusting of sugar. Some franchisees also pay for restaurant technology and support."]}
    ],
    risks: [{"red":true,"text":[["低价拉客","套餐降价可能先压缩门店利润。"],["Value vs. Margin Tug-of-War","Pushy value combos help bring back budget-conscious diners, but aggressive discounting can pressure restaurant margins."]]},{"red":false,"text":[["客流争夺","外卖和其他快餐店都在抢同一顿饭。"],["Consumer Traffic & Delivery Rivals","Tighter household budgets and food-delivery competition test same-store traffic."]]},{"red":false,"text":[["债务与汇率","融资成本和海外收入折算会影响利润。"],["Debt & FX Sensitivity","Refinancing debt at higher rates and currency swings can affect net earnings."]]}],
    receipt: [43,25,32],
    note: ["加盟商负担日常运营，租金和特许费让总部留存更多利润。","Heavy franchising gives McDonald's much higher profit retention than typical restaurant chains."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["加盟模式带来一定溢价，能否维持要看客流和门店盈利。","Priced with a franchise-quality premium against market averages and its own historical range, contingent on traffic stabilizing."],
    watch: [[["同店销售","美国与全球老店的订单是否回升？"],["Global & U.S. Comparable Sales","Watch same-store sales and guest counts; improving traffic signals value deals are working, while sluggish traffic keeps pressure on growth."]],[["加盟商经营","总部营业利润率和店主盈利是否同步改善？"],["Operating Margin & Franchise Health","Watch whether operating margins hold up alongside franchisee profitability; balanced margins support durable cash flow."]]]
  },
  cost: {
    ticker: "COST",
    name: ["开市客","Costco"],
    nickname: ["会员精算奶盖杯","The Membership Precision Cup"],
    tags: ["会员精算杯 · 续费定乾坤","Membership Engine · Renewal-Driven"],
    pitch: ["薄利卖货让顾客常来，靠会员愿意年年续费维持稳定收入。","Keeps product prices razor-thin to pack warehouses with shoppers, while a huge share of operating profit comes from annual membership fees and high renewal rates."],
    parts: [
      {"label":["商品销售","Net Sales"],"short":"Net Sales","percent":"98%","weight":98,"copy":["大容量的茶底。食品、日用品和汽油卖得多，进货成本也高，单件赚得薄。","A big pour of tea. Groceries, household goods and fuel sell in volume but leave little profit per item."]},
      {"label":["会员费","Membership Fees"],"short":"Membership Fees","percent":"2%","weight":2,"copy":["小份却浓郁的奶盖。年费换来进店资格，老会员愿不愿意续费决定明年能收回多少。","A small, rich cap. Annual fees buy access to the warehouse. Renewals determine how much comes back next year."]}
    ],
    risks: [{"red":true,"text":[["估值偏高","增长略低于预期，溢价就可能收缩。"],["Rich Valuation Expectations","High multiples leave little room for a growth stumble compared with broader market payback norms."]]},{"red":false,"text":[["会员流失","续费率下降要靠更多新客填补。"],["Renewal & Sign-Up Pace","Any dip in renewal rates or new member sign-ups would challenge the core profit model."]]},{"red":false,"text":[["老店放缓","同店销量走弱会拖累扩张效果。"],["Comp Sales Moderation","As scale grows, keeping strong comparable sales without relying only on price hikes takes steady execution."]]}],
    receipt: [87,10,3],
    note: ["商品利润薄，会员费对盈利格外重要。","Classic low-margin, ultra-high-turnover warehouse retail backed by sticky membership fees."],
    sweet: ["高甜","High Sweetness"],
    view: ["相对大盘溢价明显，也靠近自身历史高位，对增长要求高。","Often trades at a steep premium above market norms and near the upper end of its own historical range due to high predictability."],
    watch: [[["会员变化","续费率和新增付费会员能否同时提高？"],["Membership Renewal & Sign-Ups","Watch renewal rates and new member growth; high renewals keep the profit engine humming, while slippage flags churn risk."]],[["同店与年费","剔除涨价后，销售和会费还能增长多少？"],["Comparable Sales & Fee Growth","Watch monthly/quarterly comp sales and membership fee trends; steady gains validate the premium multiple."]]]
  },
  nke: {
    ticker: "NKE",
    name: ["耐克","Nike"],
    nickname: ["运动潮牌调杯","The Sneaker Reset Brew"],
    tags: ["运动潮牌杯 · 正处于调整期","Brand Reset · Margin Rebuild"],
    pitch: ["把运动鞋服卖给零售商，也自己开店。清旧库存的同时，还得让新品重新卖出原价。","A global athletic-wear icon working through a reset after leaning too hard on classic franchises and direct channels—focused on fresh product energy and margin recovery."],
    parts: [
      {"label":["批发","Wholesale"],"short":"Wholesale","percent":"59%","weight":59,"copy":["成批出杯的茶底。零售商先下单进货，库存堆高时下一季就可能少订。","The batch brew. Retail partners order ahead and may cut next season’s orders if stock piles up."]},
      {"label":["耐克直营","Nike Direct"],"short":"Nike Direct","percent":"38%","weight":38,"copy":["门店现调的浓茶。官网和自营店直接收款，也要承担配送、获客和清库存的费用。","A direct pour. Nike collects the retail price online and in stores but pays for shipping, marketing and markdowns."]},
      {"label":["匡威","Converse"],"short":"Converse","percent":"3%","weight":3,"copy":["复古风味的小料。经典帆布鞋有自己的客群，销量也受潮流更替影响。","A retro topping. Classic canvas shoes have a distinct audience whose tastes change with fashion."]}
    ],
    risks: [{"red":true,"text":[["折扣清货","销售放慢又要打折，利润会受双重挤压。"],["Top-Line & Margin Reset","Sluggish revenue and compressed margins show the turnaround is still in progress rather than finished."]]},{"red":false,"text":[["品牌竞争","新兴跑鞋品牌可能抢走货架和顾客。"],["Crowded Athletic Rivals","Faster-moving running and lifestyle competitors are contesting shelf space and attention."]]},{"red":false,"text":[["渠道疲软","中国市场和直营销售恢复慢会拖累收入。"],["China & Direct Channel Softness","Uneven demand in key markets like Greater China and digital channels slows recovery."]]}],
    receipt: [57,37,6],
    note: ["折扣、广告和渠道调整会压低每单利润。","Profit retention sits below past peak years while discounts, product mix shifts, and brand spending weigh on results."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["处于业务调整期，估值回到过去水平需要销量和利润率一起恢复。","Reflects a transition phase where valuation depends on whether margins and sales can climb back toward historical norms."],
    watch: [[["渠道结构","批发订单和直营收入是否止跌？"],["Revenue Trend & Direct/Wholesale Mix","Watch if top-line declines stabilize and new footwear launches gain traction; returning growth signals the reset is taking hold."]],[["利润率","减少折扣后，毛利率和营业利润率是否改善？"],["Gross & Operating Margin","Watch whether margins expand sustainably past promotional noise; margin recovery is key to earnings rebound."]]]
  },
  wmt: {
    ticker: "WMT",
    name: ["沃尔玛","Walmart"],
    nickname: ["低价量贩大桶茶","The Everyday Value Jug"],
    tags: ["低价量贩杯 · 抗跌走量王","Scale Value · Traffic Magnet"],
    pitch: ["用低价杂货吸引家庭频繁采购，靠庞大的采购和配送规模摊薄成本。","Uses unmatched buying scale and everyday low prices to win grocery and household spending—resilient when budgets tighten, though operating on thin retail margins."],
    parts: [
      {"label":["美国零售","Walmart U.S."],"short":"Walmart US","percent":"68%","weight":68,"copy":["大桶茶的主底。生鲜杂货让顾客经常回店，也带动其他商品销售。","The main brew. Frequent grocery trips can lead to purchases elsewhere in the store."]},
      {"label":["国际零售","Walmart International"],"short":"International","percent":"18%","weight":18,"copy":["各地特调的果茶。海外门店按当地需求选品，汇率变化会影响折成美元后的收入。","A local blend. Overseas stores adapt to local tastes and exchange rates change reported dollar sales."]},
      {"label":["山姆会员店","Sam's Club"],"short":"Sam’s Club","percent":"14%","weight":14,"copy":["凭会员卡续杯的浓茶。大包装商品吸引家庭囤货，会员年费提供另一笔收入。","A members-only refill. Bulk purchases draw households in, while annual fees add recurring income."]}
    ],
    risks: [{"red":true,"text":[["利润薄","运费和工资小幅上涨就可能吃掉利润。"],["Thin Retail Margins","Low net margin leaves little cushion if wage, supply-chain, or grocery-mix pressures rise."]]},{"red":false,"text":[["零售竞争","线上比价和快速配送增加投入压力。"],["E-Commerce & Retail Rivals","Intense competition in online delivery, ads, and general merchandise keeps pricing sharp."]]},{"red":false,"text":[["消费结构","顾客转买低毛利必需品，汇率也会影响海外收入。"],["FX & Consumer Mix Shifts","Currency swings and shifts toward lower-margin groceries can temper profit growth."]]}],
    receipt: [75,22,3],
    note: ["每单赚得少，周转速度尤其关键。","Classic low-margin, high-volume retail where scale and efficiency turn small pennies per dollar into big cash flows."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["稳定客流和采购规模让市场愿意给出高于大盘的价格。","Market rewards its defensive grocery traffic and scale, placing it above broad market payback averages and near the upper end of its own historical range."],
    watch: [[["同店客流","杂货和线上订单是否带来更多回头客？"],["Comparable Sales & Grocery/E-Commerce Traffic","Watch U.S. comp sales and online/advertising momentum; steady traffic confirms everyday-value appeal."]],[["营业利润","利润能否比销售增长得更快？"],["Operating Income Growth","Watch whether operating profit grows alongside or faster than sales despite thin retail margins."]]]
  },
  nvda: {
    ticker: "NVDA",
    name: ["英伟达","NVIDIA"],
    nickname: ["高能算力抹茶杯","The High-Octane AI Matcha"],
    tags: ["高能算力杯 · 波动剧烈","High Volatility · AI Powerhouse"],
    pitch: ["英伟达是 AI 时代的“算力军火商”。科技巨头扩建机房时，订单增长很快，市场预期一变，股价也容易大起大落。","Acts as the main hardware and software supplier for AI data centers—huge earnings power when AI builds out fast, but sharp swings when expectations shift."],
    parts: [
      {"label":["数据中心 / AI 芯片","Data Center / AI Chips"],"short":"Data Center / AI Chips","percent":"88%","weight":88,"copy":["决定这杯奶茶主味的浓厚茶底。云厂商搭建 AI 数据中心，既要买 GPU 训练和运行模型，也要买高速网络设备把芯片连起来。英伟达的增长和业绩波动，大多来自这块业务。","The heavy base flavor that defines the drink. Cloud providers buy GPUs to train and run models and fast networking to connect them. Most of the company’s growth and swings ride on this."]},
      {"label":["游戏显卡","Gaming GPUs"],"short":"Gaming GPUs","percent":"9%","weight":9,"copy":["经典老配方。玩家升级电脑时会换显卡，让游戏画面更细腻、更流畅。这块业务相对稳健，对整体业绩的影响远小于数据中心。","The classic foundation. Gamers upgrade graphics cards for smoother play. This steadier business moves the overall needle much less than data centers."]},
      {"label":["专业图形与汽车等","Pro & Auto"],"short":"Pro & Auto","percent":"3%","weight":3,"copy":["占比不大的一份小料。设计师用专业显卡做三维建模，车厂用车载计算平台处理摄像头信号，能看出英伟达正在哪些领域做长线布局。","A smaller side topping. Designers use professional GPUs for 3D modeling and automakers use onboard computing to process camera feeds. These are longer-term bets."]}
    ],
    risks: [{"red":true,"text":[["大客户集中","少数云厂商推迟扩建，订单就可能跟着放缓。"],["Customer Concentration","Heavy reliance on a handful of Big Tech and cloud buyers means spending slowdowns can cool orders fast."]]},{"red":true,"text":[["预期过高","即使利润还在涨，增速低于预期也可能引发回调。"],["High Expectations Risk","When growth expectations are priced high, even good growth that misses whisper targets can spark sharp pullbacks."]]},{"red":false,"text":[["自研芯片","客户把部分计算任务交给自研芯片，可能减少采购。"],["Custom Chips & Competition","Cloud rivals' custom silicon and fast product transitions test long-term share."]]}],
    receipt: [25,19,56],
    note: ["议价能力和数据中心业务占比让每笔销售留下更多利润。","High pricing power and data-center mix give it unusually strong profit retention for chip hardware."],
    sweet: ["高甜","High Sweetness"],
    view: ["按高利润折算的年数较短，市场对未来增长的要求依然很高。","Sits below the ~23-year market payback benchmark in raw years at peak earnings, yet carries high growth expectations relative to its own volatile history."],
    watch: [[["客户预算","云厂商的资本开支和订单指引还在增加吗？"],["Big Tech AI CapEx & Orders","Watch cloud giants' capital spending plans and order commentary; continued expansion supports demand, while cuts cool sentiment."]],[["新品交付","新架构放量时毛利率能否守住？"],["Gross Margin & New Architecture Ramp","Watch gross margin and next-gen chip rollout; holding high margins signals strong pricing power."]]]
  },
  msft: {
    ticker: "MSFT",
    name: ["微软","Microsoft"],
    nickname: ["企业级全能奶盖杯","The Enterprise Cloud Cream Latte"],
    tags: ["企业全能杯 · 云与办公双引擎","Steady Staple · Cloud & AI Engine"],
    pitch: ["企业为办公软件按期付费，也按用量租云服务。把 AI 加进工作流程后，客户是否愿意多付钱很关键。","Pairs must-have workplace software and subscriptions with cloud computing and AI tools—durable enterprise stickiness, paired with massive AI spending."],
    parts: [
      {"label":["智能云","Intelligent Cloud"],"short":"Intelligent Cloud","percent":"42%","weight":42,"copy":["越泡越浓的茶底。企业租用 Azure 算力和存储，用量越大，账单通常越高。","A brew that gets stronger as it steeps. Azure customers generally pay more as they use more computing power and storage."]},
      {"label":["办公与商业应用","Productivity & Business Processes"],"short":"Productivity","percent":"38%","weight":38,"copy":["绵密的奶盖。企业按员工人数采购 Microsoft 365，增聘员工或升级套餐都会增加订阅费。","A smooth cream cap. Hiring staff or upgrading Microsoft 365 plans adds paid seats or raises revenue per seat."]},
      {"label":["个人计算","More Personal Computing"],"short":"Personal computing","percent":"20%","weight":20,"copy":["随季节变化的小料。电脑厂商购买 Windows 授权，玩家购买 Xbox 游戏和订阅，换机和新作上市影响销量。","Seasonal toppings. PC makers license Windows and gamers buy Xbox titles and subscriptions, so upgrade cycles and releases matter."]}
    ],
    risks: [{"red":true,"text":[["基建折旧","机房先投入，新增收入可能赶不上折旧。"],["Heavy AI CapEx & Depreciation","Huge data-center spending raises depreciation and tests how fast AI revenue scales to match."]]},{"red":false,"text":[["付费转化","企业试用 AI 后未必愿意全面采购。"],["Enterprise & AI Monetization Pace","Slower corporate IT budgets or slower AI add-on adoption can temper growth expectations."]]},{"red":false,"text":[["消费周期","电脑换机与游戏销量会起伏。"],["PC & Gaming Cyclicality","Consumer hardware and gaming swings add moderate noise."]]}],
    receipt: [31,34,35],
    note: ["软件订阅利润较厚，云基础设施投资会逐步计入成本。","Strong enterprise margins support healthy net profit despite heavy AI and data-center investment."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["企业续约稳定带来溢价，在自身历史区间处于中上水平。","Commands a quality premium over broad market benchmarks and sits in the upper-middle part of its own historical valuation range."],
    watch: [[["云增长","Azure 的新增收入有多少来自 AI？"],["Azure & Cloud Growth","Watch cloud growth and AI contribution; strong acceleration backs the AI thesis, while deceleration draws scrutiny."]],[["投入与订单","企业新签合同能否跟上机房支出？"],["CapEx vs. Enterprise Bookings","Watch capital spending alongside commercial bookings/RPO; healthy backlog supports long-term visibility."]]]
  },
  googl: {
    ticker: "GOOGL",
    name: ["谷歌","Google"],
    nickname: ["搜索广告与云双拼杯","The Search & Cloud Twin Brew"],
    tags: ["流量印钞杯 · 转型看点足","Cash Engine · AI Search Shift"],
    pitch: ["搜索和视频吸引注意力，广告主为触达用户买单。AI 改变搜索习惯，也改变每次回答的成本。","Turns massive search and YouTube attention into big cash flow while scaling cloud computing—strong profitability today, with AI reshaping how people search."],
    parts: [
      {"label":["搜索及其他","Google Search & Other"],"short":"Search","percent":"57%","weight":57,"copy":["招牌浓茶底。用户搜商品时，商家竞价购买搜索结果旁的广告位，点击量和单价共同决定收入。","The signature base. Merchants bid for ads beside search results. Click volume and price per click both matter."]},
      {"label":["YouTube 广告与订阅","YouTube Ads & Subscriptions"],"short":"YouTube","percent":"13%","weight":13,"copy":["双味奶盖。广告主买视频曝光，观众也能付费去广告，平台还要与创作者分成。","A two-flavor cap. Advertisers buy exposure and viewers can pay to skip ads. Creators share in the proceeds."]},
      {"label":["谷歌云","Google Cloud"],"short":"Cloud","percent":"13%","weight":13,"copy":["正在加浓的一层。企业为算力、数据工具和 Workspace 付费，迁入更多业务会带动用量。","A strengthening layer. Moving more work to Google Cloud increases demand for computing, data tools and Workspace."]},
      {"label":["广告联盟及其他","Google Network & Other"],"short":"Network & other","percent":"17%","weight":17,"copy":["混合小料。网站接入广告网络后能分得广告费，应用商店和硬件也贡献收入。","Mixed toppings. Partner sites share advertising proceeds, while app sales and devices add other revenue."]}
    ],
    risks: [{"red":true,"text":[["搜索替代","用户直接看 AI 摘要，可能减少广告点击。"],["AI Search Disruption Risk","New AI assistants and answer engines could challenge traditional search ad clicks or pricing over time."]]},{"red":true,"text":[["机房投入","更多计算需求推高设备与电力开支。"],["Surging AI Infrastructure Spend","Heavy data-center CapEx raises long-term cost and return-on-investment questions."]]},{"red":false,"text":[["反垄断","默认搜索协议或广告规则可能改变。"],["Antitrust & Regulatory Scrutiny","Ongoing global regulatory and search-distribution cases create headline and business risk."]]}],
    receipt: [41,30,29],
    note: ["广告贡献利润，云业务扩张和 AI 运算也要花钱。","High operating margins keep net profit strong even as AI infrastructure ramps up."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["广告利润支撑估值，搜索转型和监管限制了溢价。","Reflects strong current margins weighed against AI-search and regulatory uncertainty relative to market benchmarks and its own history."],
    watch: [[["广告增长","搜索和 YouTube 收入能否同步提升？"],["Search & YouTube Growth","Watch ad and subscription growth momentum; steady expansion shows search and video remain resilient."]],[["云与投入","云收入增长能否覆盖新增机房支出？"],["Cloud Growth & CapEx Pace","Watch Google Cloud growth/margins and CapEx guidance; durable cloud gains help offset search transition risk."]]]
  },
  amzn: {
    ticker: "AMZN",
    name: ["亚马逊","Amazon"],
    nickname: ["电商底盘 + 云与广告双料杯","The Cloud & Ad Double-Topping"],
    tags: ["云与广告双料杯 · 投入周期长","Heavy CapEx · Cloud & Ad Profit"],
    pitch: ["购物平台聚集顾客和商家，云服务与广告贡献利润，物流和机房则需要提前投入。","Looks like an everything-store on the outside, while AWS cloud and advertising drive much of the profit—and massive AI/data-center spending is front and center."],
    parts: [
      {"label":["北美零售","North America Retail"],"short":"N. America retail","percent":"56%","weight":56,"copy":["本土大杯茶底。自营商品按售价入账，第三方卖家则支付佣金、仓储费和配送费。","The home-market base. Amazon records its own sales at retail prices and collects commissions and fulfillment fees from marketplace sellers."]},
      {"label":["国际零售","International Retail"],"short":"Global retail ex-US","percent":"21%","weight":21,"copy":["因地调味的第二层。海外订单越集中，仓库和配送路线的固定成本越容易摊薄。","A regional blend. Denser orders help spread the fixed cost of overseas warehouses and delivery routes."]},
      {"label":["AWS 云服务","AWS Cloud"],"short":"AWS","percent":"23%","weight":23,"copy":["浓缩的利润奶盖。企业按需租服务器、数据库和存储，机房利用率直接影响利润。","A concentrated cream cap. Customers rent servers, databases and storage on demand. How busy the data centers stay affects margins."]}
    ],
    risks: [{"red":true,"text":[["现金压力","仓库和机房扩建会占用现金。"],["Massive CapEx & Cash Flow Strain","Huge AI and fulfillment capital spending pressures free cash flow and tests return timelines."]]},{"red":true,"text":[["消费放缓","订单减少时，配送网络仍有固定成本。"],["Consumer & Retail Sensitivity","Shifts in consumer spending and retail competition can swing growth and fulfillment efficiency."]]},{"red":false,"text":[["双线竞争","云服务降价和广告竞争都会影响利润。"],["Cloud & Ad Competition","Rivals push hard in cloud infrastructure and digital ad budgets."]]}],
    receipt: [51,39,10],
    note: ["零售成本高，云服务和广告改善整体利润。","Retail scale keeps overall net margin modest compared with pure software, though AWS and ads lift operating profitability."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["市场给云业务增长一定溢价，也会衡量大笔投入后的现金回报。","Market balances strong operating profit and AWS growth against heavy capital spending relative to market averages and its own history."],
    watch: [[["云业务","AWS 销售额和营业利润能否一起增长？"],["AWS Growth & Operating Profit","Watch cloud growth and operating income; strong AWS momentum anchors the valuation case."]],[["现金流","扣掉设备与仓库投入后还剩多少钱？"],["CapEx & Free Cash Flow","Watch capital spending plans and cash flow trajectory; investors watch closely to see spending pay off."]]]
  },
  meta: {
    ticker: "META",
    name: ["Meta","Meta"],
    nickname: ["社交流量 + AI 投放引擎杯","The Social Ad Algorithm Cup"],
    tags: ["社交广告杯 · 效率敏感度高","Ad Powerhouse · Spend-Sensitive"],
    pitch: ["让用户免费刷内容，再用推荐系统帮广告主找到潜在顾客。广告效果决定商家愿意出多少钱。","Turns daily time spent on Instagram, Facebook, and WhatsApp into targeted ad revenue—high-margin ad cash flow, though sensitive to ad budgets and heavy AI spending."],
    parts: [
      {"label":["应用广告","Family of Apps Ads"],"short":"App ads","percent":"97%","weight":97,"copy":["整杯的浓茶底。商家买 Facebook 和 Instagram 的广告位，展示次数和平均单价决定收入。","The main brew. Ad impressions and average prices on Facebook and Instagram determine how much advertisers spend."]},
      {"label":["其他应用收入与现实实验室","Family of Apps Other & Reality Labs"],"short":"Other & Reality Labs","percent":"3%","weight":3,"copy":["试验口味的小料。企业为部分 WhatsApp 商业消息付费，Quest 头显和智能眼镜还需要持续研发。","Experimental toppings. Businesses pay for some WhatsApp messages, while Quest headsets and smart glasses require ongoing research."]}
    ],
    risks: [{"red":true,"text":[["预算周期","经济降温时商家可能先砍广告。"],["Ad Budget Cyclicality","Because revenue is heavily ad-driven, economic slowdowns or tighter ad budgets can hit growth quickly."]]},{"red":false,"text":[["长期投入","AI 设备和虚拟现实研发可能迟迟收不回成本。"],["AI & Reality Labs Spending","Large AI infrastructure and hardware investments require sustained returns to keep investors comfortable."]]},{"red":false,"text":[["隐私监管","数据使用和青少年保护规则影响广告投放。"],["Privacy & Youth/Global Rules","Stricter privacy rules and global regulations can affect ad targeting and product rollouts."]]}],
    receipt: [19,45,36],
    note: ["广告利润要支撑算法、机房和新设备研发。","High ad margins generate strong net profit even with hefty R&D and AI outlays."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["广告赚钱能力强，持续增加的资本开支也限制了估值空间。","Reflects strong ad profitability weighed against high AI/CapEx outlays relative to market norms and its own historical swings."],
    watch: [[["广告效率","展示量、平均单价和用户参与度是否同步提高？"],["Ad Impressions, Ad Price & Engagement","Watch user engagement and ad pricing/volume; healthy ad demand drives top-line growth."]],[["费用指引","新一轮设备和运营预算增长多快？"],["CapEx & Expense Guidance","Watch full-year CapEx and operating expense targets; discipline around spending shapes free cash flow."]]]
  },
  tsm: {
    ticker: "TSM",
    name: ["台积电","TSMC"],
    nickname: ["芯片代工总底座杯","The Foundry Master Brew"],
    tags: ["晶圆代工杯 · 算力制造底座","Foundry Moat · Chip Cycle-Linked"],
    pitch: ["客户设计芯片，台积电把设计变成一片片晶圆。能按时交付多少合格芯片，决定昂贵的工厂能赚多少。","Manufactures advanced chips for top tech and AI designers without competing against them—a huge manufacturing moat, while still tied to chip cycles and heavy fab spending."],
    parts: [
      {"label":["高性能计算与 AI","High-Performance Computing / AI"],"short":"HPC / AI","percent":"55%+","weight":55,"copy":["加浓的茶底。AI 和服务器芯片用到先进制程，订单越满，昂贵的生产线越能摊薄成本。","An extra-strong brew. AI and server orders keep advanced production lines busy and spread their fixed costs."]},
      {"label":["智能手机","Smartphones"],"short":"Phones","percent":"30%","weight":30,"copy":["经典底味。手机品牌在新机发布前备货，处理器订单跟着换机周期走。","The familiar base note. Phone brands stock up before launches, tying processor orders to upgrade cycles."]},
      {"label":["物联网、汽车等","IoT, Auto & Other"],"short":"IoT, auto & more","percent":"15%","weight":15,"copy":["多口味小料。车载控制器和联网设备也要芯片，让工厂接到更多种类的订单。","Assorted toppings. Vehicle controllers and connected devices broaden the mix of chip orders."]}
    ],
    risks: [{"red":true,"text":[["地区风险","出口限制或供应中断会影响交货。"],["Geopolitics & Export Controls","Cross-border tensions, trade rules, and overseas fab expansion add complexity and cost."]]},{"red":true,"text":[["行业周期","扩厂耗资巨大，需求下滑会留下闲置产能。"],["Semiconductor CapEx & Cycles","Building advanced fabs takes massive CapEx, and downturns in end-device demand can lower fab utilization."]]},{"red":false,"text":[["制程执行","大客户延期或良率不佳都会推迟回报。"],["Customer & Tech Execution","Keeping advanced-node yields sharp for major customers is essential to protect pricing power."]]}],
    receipt: [44,14,42],
    note: ["先进工艺有定价优势，但设备折旧也很大。","Leading-edge process scale and high fab utilization support top-tier semiconductor profit retention."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["先进制程和 AI 需求让估值处于历史区间上半段。","Supported by foundry dominance and AI chip demand, trading near the upper half of its historical range while remaining sensitive to chip cycles."],
    watch: [[["先进制程","先进工艺收入占比上升时毛利率如何？"],["Gross Margin & Advanced-Node Share","Watch gross margin and 3nm/advanced-node mix; strong utilization keeps margins elevated."]],[["扩产计划","AI 和手机订单能否消化新增产能？"],["CapEx & AI/Smartphone Demand","Watch annual CapEx plans and customer demand signals across AI and smartphones."]]]
  },
  pltr: {
    ticker: "PLTR",
    name: ["Palantir","Palantir"],
    nickname: ["高热度数据 AI 浓缩杯","The High-Heat Data Shot"],
    tags: ["高甜度数据杯 · 预期拉满型","High Sweetness · Narrative-Driven"],
    pitch: ["把企业和政府分散的数据连接起来，让一线团队用软件做决策。试点能否变成长合同决定增长。","Builds data and AI software platforms for governments and businesses—fast-moving AI momentum, paired with a rich valuation that leaves little margin for disappointment."],
    parts: [
      {"label":["美国商业客户","U.S. Commercial"],"short":"US commercial","percent":"40%+","weight":40,"copy":["增长快的浓缩液。企业把试点扩到更多部门，软件合同才会从小单变成大单。","A growing shot of espresso. A pilot becomes a larger contract when more departments adopt the software."]},
      {"label":["政府客户","Government"],"short":"Government","percent":"50%+","weight":50,"copy":["慢煮的厚茶底。政府项目合同期长，但审批和验收时间会让季度收入忽高忽低。","A slow-steeped base. Long public contracts can produce uneven quarterly sales as approvals and milestones shift."]},
      {"label":["海外商业客户","International Commercial"],"short":"Overseas business","percent":"≤10%","weight":10,"copy":["异地调配的小料。海外企业上线系统前常要适配本地数据规则，落地速度影响签约。","A regional topping. Local data rules can lengthen deployment and delay international deals."]}
    ],
    risks: [{"red":true,"text":[["高预期","新客户增长稍慢，估值就可能明显回落。"],["Rich Valuation / High Expectations","High multiples mean even solid growth can trigger sharp pullbacks if growth decelerates."]]},{"red":false,"text":[["合同节奏","大单签约推迟会影响整个季度。"],["Lumpy Contract Timing","Large government or enterprise deals can shift across quarters and create revenue lumpiness."]]},{"red":false,"text":[["软件竞争","云厂商也在推出类似的 AI 工具。"],["AI Software Competition","Tech giants and data rivals compete aggressively for enterprise AI budgets."]]}],
    receipt: [19,59,22],
    note: ["软件能重复销售，但部署与拓客仍需要人力。","Software gross margins are high, while stock-based compensation, R&D, and sales expenses shape net profit."],
    sweet: ["高甜","High Sweetness"],
    view: ["相比大盘和自身历史，定价都很高，需要持续快速增长。","Sits well above typical market payback averages and near the high end of its own valuation history, pricing in rapid continued growth."],
    watch: [[["美国商业客户","客户数量和收入是否同时加速？"],["U.S. Commercial Growth & Customer Count","Watch commercial revenue growth and deal expansion; continued acceleration supports the growth story."]],[["老客扩单","老客户花的钱和利润率能否一起提高？"],["Net Dollar Retention & Margins","Watch customer expansion and operating/GAAP margin progress relative to expectations."]]]
  },

  tsla: {
    ticker: "TSLA",
    name: ["特斯拉","Tesla"],
    nickname: ["高能故事特调杯","The Story & EV Special"],
    tags: ["故事特调杯 · 情绪起伏大","High Volatility · Story & EVs"],
    pitch: ["卖车支撑当下收入，市场还在为储能和自动驾驶的未来付钱。","Sells electric cars and energy storage while carrying big market bets on self-driving and robotics—swings often come more from future expectations than today's car sales."],
    parts: [
      {"label":["汽车","Automotive"],"short":"Automotive","percent":"73%","weight":73,"copy":["主打茶底。每交付一辆车都带来收入，降价能拉动订单，也可能压低单车利润。","The main pour. A price cut may attract orders but reduce profit on each delivery."]},
      {"label":["发电与储能","Energy Generation & Storage"],"short":"Energy","percent":"13%","weight":13,"copy":["加速起味的第二层。家庭和电网买电池把电存起来，项目交付时间影响季度收入。","A fast-growing layer. Homes and utilities buy batteries to store electricity. Project handovers shape quarterly sales."]},
      {"label":["服务及其他","Services & Other"],"short":"Services & other","percent":"13%","weight":13,"copy":["用车后的续杯。维修、充电和二手车交易让交车之后仍有生意可做。","A refill after delivery. Repairs, charging and used-car sales bring in money after a new car leaves the lot."]}
    ],
    risks: [{"red":true,"text":[["价格战","降价换销量可能压低每辆车的利润。"],["EV Price Wars & Margin Pressure","Price competition and incentives directly squeeze automotive gross and net margins."]]},{"red":true,"text":[["自动驾驶预期","量产和商业化推迟会改变市场定价。"],["High Autonomy/AI Expectations","Valuation embeds big hopes for autonomy and robotics, so delays can spark sharp swings."]]},{"red":false,"text":[["全球竞争","更多车型上市会分走订单。"],["Fierce Global EV Rivals","Legacy automakers and low-cost EV makers intensify competition worldwide."]]}],
    receipt: [82,10,8],
    note: ["制造成本高，销量增长未必能抵消降价。","Auto price cuts and manufacturing costs keep net margin thinner than in peak EV margin years."],
    sweet: ["高甜","High Sweetness"],
    view: ["估值高于传统车企和大盘，未来业务要兑现更多利润。","Trades at a much higher multiple than traditional automakers or broad market averages, swinging widely across its own history on growth and AI narratives."],
    watch: [[["交付与毛利","剔除监管积分后，汽车毛利率守得住吗？"],["Deliveries & Auto Gross Margin ex-Credits","Watch vehicle deliveries and core auto margins; stabilizing margins ease price-war fears."]],[["新业务","储能交付和自动驾驶商业化到哪一步了？"],["Energy Storage & Autonomy Milestones","Watch storage growth and autonomy/robotaxi progress; execution shapes long-term sentiment."]]]
  },
  byddy: {
    ticker: "BYDDY",
    name: ["比亚迪","BYD"],
    nickname: ["全链自产新能源杯","The Vertical EV Milk Tea"],
    tags: ["全链制造杯 · 销量大拼成本","Cost Scale · Fierce EV Price War"],
    pitch: ["从电池到整车自己做，靠大量生产和供应链协同控制成本，再把车卖到更多市场。","Makes its own batteries, chips, and core EV/plug-in hybrid parts across a huge lineup—massive scale and cost control, set against brutal EV price competition."],
    parts: [
      {"label":["汽车及相关产品","Autos & Related Products"],"short":"Auto & parts","percent":"78%","weight":78,"copy":["自产原料调出的茶底。电池等零件自己生产，订单多时更容易摊薄工厂成本。","A house-made base. Producing batteries and parts in-house can spread factory costs over more cars when orders rise."]},
      {"label":["手机零件与组装","Handset Components & Assembly"],"short":"Electronics","percent":"21%","weight":21,"copy":["另一层老配方。消费电子品牌按订单采购零件和组装服务，旺季随新机发布变化。","A familiar second layer. Device brands order parts and assembly services around new phone launches."]},
      {"label":["其他业务","Other Businesses"],"short":"Other","percent":"1%","weight":1,"copy":["零星小料。其余业务合并列示，单个小项目的起落对整家公司影响有限。","A sprinkle of extras. Smaller activities are grouped together, so one project has limited impact on total sales."]}
    ],
    risks: [{"red":true,"text":[["价格竞争","同行不断降价会压缩单车利润。"],["Relentless EV Price Competition","Ongoing price cuts across domestic and export EV markets test per-vehicle profit."]]},{"red":false,"text":[["出海壁垒","关税和本地建厂都可能增加成本。"],["Overseas Tariffs & Expansion Hurdles","Export growth faces tariffs, local rules, and overseas ramp-up costs."]]},{"red":false,"text":[["研发速度","新技术更新快，投入少了可能丢订单。"],["R&D & Tech Pace","Keeping pace in smart driving and battery tech requires continuous heavy spending."]]}],
    receipt: [81,14,5],
    note: ["自产能节约采购成本，降价则会让出部分收益。","High-volume auto manufacturing keeps net margin single-digit amid aggressive pricing."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["市场主要按规模制造业定价，海外增长决定能否获得更多溢价。","Priced more like a scale manufacturer with growth optionality than a pure software multiple, fluctuating with EV margin and export news."],
    watch: [[["销量","每月新能源车销量和出口占比是否提高？"],["Monthly NEV Sales & Export Share","Watch total EV/hybrid sales and overseas exports; growing exports help diversify beyond price wars."]],[["单车收益","毛利率与每辆车赚的钱有没有同步改善？"],["Gross Margin & Per-Car Profit","Watch gross margin trends; holding margins amid price cuts shows cost-control strength."]]]
  },
  li: {
    ticker: "LI",
    name: ["理想汽车","Li Auto"],
    nickname: ["家用大车特调杯","The Family SUV Cream Cup"],
    tags: ["家用车型杯 · 拼爆款与交付","Family Niche · EV Competition"],
    pitch: ["围绕家庭出行设计大空间车型，新车卖得好还得按时交付，研发投入才有机会收回来。","Focuses on spacious family SUVs with range-extended and battery-electric options—clear family positioning, though fierce EV competition tests volume and margins."],
    parts: [
      {"label":["整车销售","Vehicle Sales"],"short":"Vehicles","percent":"95%+","weight":95,"copy":["全杯的主茶底。新车型能否按时交给家庭用户，决定积累的订单何时变成收入。","The dominant brew. Deliveries to families determine when orders for a new model turn into sales."]},
      {"label":["其他销售与服务","Other Sales & Services"],"short":"Services & other","percent":"<5%","weight":5,"copy":["交车后的续杯。路上的车越多，充电、配件和售后服务的潜在客户就越多。","A refill after delivery. Each car on the road adds a potential customer for charging, accessories and maintenance."]}
    ],
    risks: [{"red":true,"text":[["同类竞争","家庭 SUV 的选择越来越多，容易陷入价格战。"],["Intense Family/SUV EV Rivalry","Competing models and price promos challenge order momentum and vehicle gross margins."]]},{"red":false,"text":[["爆款依赖","主力车型换代不顺会留下销售空档。"],["Hit-Model Dependence","Results depend heavily on whether new family models and trims hit strong demand."]]},{"red":false,"text":[["新业务开支","智能驾驶和充电网络都要先花钱。"],["Smart-Driving & Charging Spend","Heavy R&D and charging network investments weigh on near-term cash flow."]]}],
    receipt: [80,15,5],
    note: ["车型组合和促销力度会影响每辆车能留下多少钱。","Auto pricing pressure and model mix shifts keep net margin in single digits."],
    sweet: ["低甜","Low Sweetness"],
    view: ["相比新能源车热潮时的高位，市场对新车表现更谨慎。","Trades at a cautious multiple relative to high-growth tech and past peak EV multiples as investors weigh margin and volume pressure."],
    watch: [[["订单与交付","月度交付能否跟上新增订单？"],["Weekly/Monthly Deliveries & Order Momentum","Watch delivery pace and new-model demand; steady volume recovery supports scale."]],[["汽车毛利","促销和研发投入后还剩多少利润？"],["Vehicle Gross Margin & R&D Spend","Watch vehicle margins and operating expenses; margin stability is key to earnings recovery."]]]
  },
  nio: {
    ticker: "NIO",
    name: ["蔚来","NIO"],
    nickname: ["换电服务尝鲜杯","The Battery-Swap Experimental Cup"],
    tags: ["换电特色杯 · 重投入拼翻身","Swap Ecosystem · Heavy Cash Burn"],
    pitch: ["卖电动车，也提供换电服务。路上的车要足够多，才有机会分摊服务网络的开支。","Pairs premium and mass-market EVs with a signature battery-swap network—distinctive service experience, but heavy spending and losses remain key watchpoints."],
    parts: [
      {"label":["整车销售","Vehicle Sales"],"short":"Vehicles","percent":"85%+","weight":85,"copy":["主力茶底。交付量提高能摊薄制造成本，促销让利则可能抵消这部分好处。","The main brew. More deliveries spread manufacturing costs, but discounts can offset the gains."]},
      {"label":["其他销售与服务","Other Sales & Services"],"short":"Services & other","percent":"10–15%","weight":12.5,"copy":["可反复续杯的配料。换电、充电和售后服务能持续收费，站点要有足够多的车来用才能分摊成本。","A refillable layer. Swap stations and chargers earn fees but need enough visits to cover their costs."]}
    ],
    risks: [{"red":true,"text":[["持续亏损","现金消耗过快会增加融资压力。"],["Ongoing Losses & Cash Burn","High R&D and operating expenses keep net income in loss territory, making funding and efficiency crucial."]]},{"red":true,"text":[["同行竞争","车型增多可能逼迫公司让价。"],["Crowded EV Market","Fierce competition makes scaling profitable volume difficult."]]},{"red":false,"text":[["换电利用率","站点铺得快，使用次数未必跟得上。"],["Swap Network Cost vs. Value","Battery-swap stations differentiate the brand but require substantial capital and utilization."]]}],
    receipt: [90,35,-25],
    note: ["制造、研发和换电投入合计超过收入，差额就是亏损。","Heavy R&D, swap-station buildouts, and vehicle costs leave bottom-line profitability negative."],
    sweet: ["低甜","Low Sweetness"],
    view: ["亏损期没有可用的盈利回本年数，市场更关注收入和减亏进度。","Because bottom-line profits are negative, valuation leans on sales/turnaround hopes rather than earnings payback, sitting far below past hype peaks."],
    watch: [[["整车经营","交付量和车辆毛利率能否同时上升？"],["Total Deliveries & Vehicle Margin","Watch monthly deliveries and gross margin; higher volume and better margins are needed to narrow losses."]],[["现金储备","运营开支降了多少，现金还能支撑多久？"],["Operating Expenses & Cash Position","Watch R&D/SG&A discipline and cash runway; cost control is vital for sentiment."]]]
  },
  rivn: {
    ticker: "RIVN",
    name: ["Rivian","Rivian"],
    nickname: ["户外电动皮卡杯","The Adventure Truck Fizz"],
    tags: ["户外皮卡杯 · 扩量与控本考","Adventure EV · Scaling & Burn"],
    pitch: ["卖电动皮卡、SUV 和商用货车。下一代车型能否顺利量产，决定每辆车分摊多少工厂成本。","Builds rugged electric trucks and SUVs with a strong outdoor identity—cool product appeal, but scaling production profitably while cutting cash burn is still an uphill climb."],
    parts: [
      {"label":["整车与监管积分","Vehicle Sales & Regulatory Credits"],"short":"Vehicles & credits","percent":"90%+","weight":90,"copy":["两味混合的茶底。除了交付皮卡和货车，公司还能向需要达标的车企出售监管积分。","A blended base. Alongside trucks and vans, Rivian sells credits to automakers that need them for compliance."]},
      {"label":["软件、服务及其他","Software, Services & Other"],"short":"Software & more","percent":"<10%","weight":10,"copy":["试调的小料。车队维护和充电带来后续收入，软件合作能否扩大还看项目落地。","An experimental topping. Fleet service and charging bring repeat business, while software partnerships depend on project delivery."]}
    ],
    risks: [{"red":true,"text":[["现金消耗","持续亏损会缩短现金可用时间。"],["Continued Net Losses & Cash Burn","High fixed manufacturing and R&D costs keep losses heavy until volume scales much higher."]]},{"red":false,"text":[["新车量产","工厂改造延期可能推迟交付。"],["Execution on Next-Gen Models","Hitting cost and timeline targets on newer, more affordable models is critical."]]},{"red":false,"text":[["需求波动","利率和购车预算影响高价车型订单。"],["EV Demand & Macro Sensitivity","Higher rates or softer EV demand can slow order growth."]]}],
    receipt: [95,50,-45],
    note: ["生产和运营支出超过销售收入，扩大产量还需控制成本。","Scaling manufacturing and R&D against modest current volume keeps bottom-line results in loss."],
    sweet: ["低甜","Low Sweetness"],
    view: ["市场热度低于上市初期，尚未盈利时要看何时能减少亏损。","Trades well below early-IPO hype levels as the market prices execution risk and path to profitability rather than near-term earnings."],
    watch: [[["产量与交付","本季交车数能否支持全年生产计划？"],["Quarterly Deliveries & Production Guidance","Watch unit deliveries and output targets; steady scaling helps spread fixed costs."]],[["毛利与现金","单车成本和现金消耗是否同步下降？"],["Gross Profit Path & Cash Burn","Watch gross margin progress and free cash flow burn; reducing cash drain is key."]]]
  },
  nflx: {
    ticker: "NFLX",
    name: ["奈飞","Netflix"],
    nickname: ["追剧订阅气泡杯","The Binge Subscription Fizz"],
    tags: ["追剧订阅杯 · 内容换利润","Streaming Leader · Margin Rebound"],
    pitch: ["把一部剧卖给全球观众看，靠持续更新内容留住会员，再从含广告套餐多赚一笔。","Turns global memberships and a growing ad tier into rising profits—scale and pricing power now lift margins, though content spending never stops."],
    parts: [
      {"label":["会员月费","Monthly Memberships"],"short":"Memberships","percent":"85%+","weight":85,"copy":["每月续杯的茶底。一部剧可以给全球会员看，热门剧完结后观众还愿意续订，制作费才更容易摊薄。","A monthly refill. A series reaches viewers worldwide. Keeping them after the finale spreads production costs over more months."]},
      {"label":["广告及其他","Advertising & Other"],"short":"Ads & other","percent":"10–15%","weight":12.5,"copy":["新加的气泡。选择含广告套餐的观众交月费，广告主也为接触这些观众付钱。","A new splash of fizz. Ad-tier viewers pay a monthly fee and advertisers pay to reach them."]}
    ],
    risks: [{"red":true,"text":[["内容开支","剧集反响不好，制作成本也已经花出去了。"],["Relentless Content Spending","Keeping viewers hooked requires continuous hits and heavy ongoing content outlays."]]},{"red":false,"text":[["注意力竞争","短视频和其他平台在争夺观看时间。"],["Attention & Streaming Rivals","YouTube, short video, and rival streamers compete fiercely for every hour of screen time."]]},{"red":false,"text":[["涨价上限","月费提高可能让更多用户退订。"],["Price-Hike Ceiling","Pushing subscription prices higher tests subscriber tolerance and churn."]]}],
    receipt: [53,22,25],
    note: ["同一部作品覆盖的付费观众越多，成本越容易摊薄。","Rising scale and pricing have lifted net profit retention substantially from earlier years."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["盈利改善支撑定价，市场也在衡量未来内容投入。","After major valuation swings over past years, pricing now reflects stronger profitability weighed against content and competition risks."],
    watch: [[["用户与广告","会员增长和广告收入是否彼此带动？"],["Membership Growth & Ad Revenue","Watch paid member additions and ad-tier traction; steady growth supports top-line expansion."]],[["投入回报","内容预算增加后营业利润率能否维持？"],["Operating Margin & Content Spend","Watch operating margin guidance and content cash flow; margin durability underpins the model."]]]
  },
  dis: {
    ticker: "DIS",
    name: ["迪士尼","Disney"],
    nickname: ["IP 乐园混合杯","The Theme Park & IP Brew"],
    tags: ["IP 乐园杯 · 乐园顶梁柱","IP & Parks · Mixed Media Shift"],
    pitch: ["把故事做成电影、剧集、乐园和商品。同一个角色能吸引观众多次消费。","Combines iconic characters and theme parks with streaming and TV sports—physical parks and experiences often carry the profit load while media transitions."],
    parts: [
      {"label":["娱乐","Entertainment"],"short":"Entertainment","percent":"45%","weight":45,"copy":["一茶多泡的底味。一部作品可以先卖电影票，再带动流媒体订阅，还能授权电视台播放。","A base steeped several times. A film can sell tickets, attract streaming subscribers and earn TV licensing fees."]},
      {"label":["乐园与体验","Experiences"],"short":"Experiences","percent":"39%","weight":39,"copy":["厚实的奶盖。游客除了买门票，也会付住宿、餐饮和纪念品的钱，邮轮还带来船票收入。","A thick cream cap. Park guests pay for rooms, food and souvenirs as well as tickets. Cruises add fares."]},
      {"label":["体育","Sports"],"short":"Sports","percent":"16%","weight":16,"copy":["限时供应的特调。ESPN 靠转播吸引订户和广告主，买下赛事版权也要先花一大笔钱。","A limited-time blend. Live games attract ESPN subscribers and advertisers but require expensive rights deals."]}
    ],
    risks: [{"red":true,"text":[["重投入","拍片和扩建乐园往往要提前多年花钱。"],["Heavy CapEx & Content Costs","Expanding parks/cruises and funding hits requires huge ongoing capital and content cash."]]},{"red":true,"text":[["电视转型","传统电视订户减少，体育版权却越来越贵。"],["Linear TV & Sports Rights Pressure","Traditional TV cord-cutting and rising sports rights costs weigh on legacy media economics."]]},{"red":false,"text":[["出游波动","家庭预算和电影票房都会起伏。"],["Consumer Travel & Box-Office Swings","Discretionary park spending and hit-or-miss releases create periodic swings."]]}],
    receipt: [64,27,9],
    note: ["乐园贡献利润，内容制作和版权采购也消耗资金。","Heavy content costs, sports rights, and park operations keep net margin moderate."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["乐园和流媒体盈利改善，与传统电视下滑及投入压力相抵。","Reflects streaming profit progress and strong parks balanced against media headwinds and heavy CapEx relative to its own history."],
    watch: [[["乐园表现","收入和营业利润是否同步增长？"],["Experiences Revenue & Operating Income","Watch theme-park/cruise demand and profits; parks remain a key cash and profit anchor."]],[["流媒体表现","扭亏后是否带来更多自由现金流？"],["Streaming Profitability & Free Cash Flow","Watch direct-to-consumer profit trends and free cash flow generation."]]]
  },
  spot: {
    ticker: "SPOT",
    name: ["Spotify","Spotify"],
    nickname: ["听歌订阅气泡杯","The Playlist Audio Fizz"],
    tags: ["听歌订阅杯 · 高流水薄净利","Audio Leader · Royalty Squeeze"],
    pitch: ["用免费听歌吸引用户，再靠会员和广告赚钱。每首歌都涉及版权分成，流水高未必留下得多。","Leads global music and podcast streaming with huge user reach—strong subscriber growth, though music rights payouts keep margins tighter than software peers."],
    parts: [
      {"label":["付费订阅","Premium Subscriptions"],"short":"Premium Subscriptions","percent":"88%","weight":88,"copy":["月月续杯的主茶。用户为免广告和离线收听付费，平台还要把一部分钱分给版权方。","A monthly refill. Listeners pay for offline and ad-free audio. Rights holders take a share of the proceeds."]},
      {"label":["广告支持","Ad-Supported"],"short":"Ad-Supported","percent":"12%","weight":12,"copy":["免费的试饮杯。免费用户收听时带来广告收入，其中一部分人以后会升级为会员。","A free tasting cup. Free listeners generate ad sales and some later upgrade to paid plans."]}
    ],
    risks: [{"red":true,"text":[["版权成本","唱片公司分成提高会压低毛利。"],["Label Royalty & Licensing Costs","Record labels hold strong bargaining power, limiting how much of every dollar stays as profit."]]},{"red":false,"text":[["竞争加剧","其他音乐平台和 AI 音频争夺收听时间。"],["Audio & AI Competition","Apple, YouTube, and new AI audio tools compete for listener time and subscriptions."]]},{"red":false,"text":[["提价流失","会员涨价可能加快退订。"],["Price Hike & Churn Risk","Raising subscription prices helps margins but risks slowing subscriber adds or raising churn."]]}],
    receipt: [69,21,10],
    note: ["版权分成占去大笔收入，提价效果取决于用户留存。","Music licensing/royalty costs keep gross and net margins tighter than typical software subscriptions."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["用户规模和盈利改善带来高于大盘的溢价。","Market rewards improved profitability and user scale, placing valuation above broad averages and near the upper half of its recent history."],
    watch: [[["用户转化","月活跃用户和付费会员各增长多少？"],["Monthly Active Users & Paid Subscribers","Watch user and subscriber additions; steady net adds confirm global streaming demand."]],[["利润变化","毛利率改善有没有转化为营业利润？"],["Gross Margin & Operating Profit","Watch gross margin expansion and operating income; margin gains show pricing power sticking."]]]
  },
  baba: {
    ticker: "BABA",
    name: ["阿里巴巴","Alibaba"],
    nickname: ["电商与云转型杯","The Commerce & Cloud Blend"],
    tags: ["电商云端杯 · 估值重塑期","E-Commerce & Cloud · Valuation Reset"],
    pitch: ["用电商连接商家和消费者，靠推广和交易服务收费，同时投入云计算和国际业务。","Combines major Chinese e-commerce platforms with cloud computing and international commerce—huge scale, while fierce competition and macro sentiment keep valuation cautious."],
    parts: [
      {"label":["淘宝天猫与核心电商","Taobao & Tmall / Core Commerce"],"short":"Core commerce","percent":"45%+","weight":45,"copy":["老牌浓茶底。商家为推广和交易服务付费，成交越活跃，投放意愿通常也越强。","The classic base. Merchants pay for promotions and transaction services. Strong sales can encourage more ad spending."]},
      {"label":["云智能","Cloud Intelligence"],"short":"Cloud","percent":"12–15%","weight":13.5,"copy":["加浓的第二层。企业租用算力训练模型、运行应用，真正用掉多少资源决定账单。","A strengthening layer. Customers rent computing power to train models and run apps, paying according to usage."]},
      {"label":["国际及其他商业","International & Other Commerce"],"short":"Global & other","percent":"40%","weight":40,"copy":["跨地区混合小料。海外购物和物流服务带来订单，跨境配送和拉新也会增加费用。","A regional mix. International retail and logistics bring orders but require shipping and customer acquisition spending."]}
    ],
    risks: [{"red":true,"text":[["国内竞争","补贴和低价竞争会影响平台收费。"],["Fierce Domestic E-Commerce Rivals","Competing platforms pressure merchant take-rates, user retention, and marketing spend."]]},{"red":true,"text":[["消费环境","需求和市场情绪偏弱会压低定价。"],["Macro & Sentiment Headwinds","Domestic consumption pace and cross-border/regulatory headlines heavily influence valuation."]]},{"red":false,"text":[["新业务投入","海外扩张和 AI 设备占用资金。"],["International & AI Investment Drag","Expanding overseas commerce and AI cloud requires sustained spending before full payback."]]}],
    receipt: [60,28,12],
    note: ["核心电商的利润要覆盖物流和新业务投入。","Intense price/merchant competition and growth investments keep net margin below earlier peak years."],
    sweet: ["低甜","Low Sweetness"],
    view: ["相比美国科技公司和自身高位，价格反映了更谨慎的增长预期。","Trades at a discounted multiple versus U.S. tech benchmarks and below its historical highs as the market prices competitive and macro caution."],
    watch: [[["电商与云","核心交易收入和 AI 云需求是否增长？"],["Core Commerce Growth & Cloud AI Demand","Watch customer management/commerce momentum and cloud growth; stabilizing core share is key."]],[["回报能力","营业利润率和回购规模怎样变化？"],["Operating Margin & Buybacks/Cash Return","Watch profit margins and shareholder returns; disciplined spending supports sentiment."]]]
  },
  pdd: {
    ticker: "PDD",
    name: ["拼多多","PDD"],
    nickname: ["极致性价比气泡杯","The Value-Deal Bubble Cup"],
    tags: ["高效率拼购杯 · 性价比拼杀","High Efficiency · Fierce Rivalries"],
    pitch: ["用低价商品吸引消费者，让商家为推广和成交付费。扩展海外市场也需要承担更多履约成本。","Built rapid scale on low-price group deals and cross-border shopping—high operating efficiency, facing intense competition and shifting global trade rules."],
    parts: [
      {"label":["在线营销与交易服务","Online Marketing & Transaction Services"],"short":"Platform services","percent":"90%+","weight":90,"copy":["浓缩的平台茶底。商家为曝光和成交服务付费，平台记的是服务费，整笔货款归商家结算。","A concentrated base. Merchants pay to reach shoppers and process sales. Platform fees are only part of the order value."]},
      {"label":["商品销售","Merchandise Sales"],"short":"Direct sales","percent":"<10%","weight":10,"copy":["少量现调配料。自营商品按售价入账，公司也要负担进货和库存成本。","A small house-made topping. Direct sales include the full selling price and carry inventory costs."]}
    ],
    risks: [{"red":true,"text":[["平台竞争","争夺低价用户需要持续补贴。"],["Aggressive E-Commerce Competition","Heavy subsidies, promos, and rival platforms can compress growth and margins quickly."]]},{"red":true,"text":[["贸易政策","关税和跨境包裹规则会改变履约成本。"],["Cross-Border Trade & Tariff Shifts","Global e-commerce faces shifting customs, tariff, and compliance rules across markets."]]},{"red":false,"text":[["商家扶持","降低收费或增加补贴会减少当期利润。"],["Merchant Support & Reinvestment","Supporting merchants and defending share can raise costs and slow near-term profit growth."]]}],
    receipt: [38,37,25],
    note: ["平台服务能留下利润，促销和海外拓展也会消耗利润。","An asset-light marketplace model has supported strong profit retention, though merchant subsidies and competition can shift margins."],
    sweet: ["低甜","Low Sweetness"],
    view: ["相对大盘和过去高位，估值折价反映了竞争与跨境风险。","Trades at a low earnings multiple relative to market payback norms and past highs as investors price competition and trade uncertainty."],
    watch: [[["收入动能","商家投入和海外订单能否带动收入？"],["Revenue Growth & Merchant/Global Momentum","Watch top-line growth and international/domestic resilience; slowing growth quickly shifts sentiment."]],[["现金与利润","增加补贴后，营业利润率和现金储备怎样变化？"],["Operating Margin & Cash Reserves","Watch operating margins and cash deployment; margin swings show competitive intensity."]]]
  },
  visa: {
    ticker: "V",
    name: ["Visa","Visa"],
    nickname: ["刷卡过路费招牌杯","The Tollbooth Classic Brew"],
    tags: ["过路费杯 · 轻资产高利润","Tollbooth Moat · Spending-Linked"],
    pitch: ["刷卡时，银行发卡并提供授信，Visa 负责把支付信息送到各方，再收取网络服务费。","Runs the global payment network rather than lending money or issuing cards—collects a small toll on card swipes, giving it high margins tied to consumer spending."],
    parts: [
      {"label":["数据处理与服务","Data Processing & Service"],"short":"Processing & service","percent":"70%+","weight":70,"copy":["每笔都添一点的茶底。银行等机构为接入支付网络和处理交易付费，交易笔数和金额都会影响收入。","A drop per payment. Banks pay to access the network and process transactions. Both payment volume and transaction count matter."]},
      {"label":["跨境交易","International Transactions"],"short":"Cross-border","percent":"25–30%","weight":27.5,"copy":["跨境消费的加料。用本国银行卡在海外购物，可能产生跨境处理和换汇服务费。","An overseas extra. Using a domestic card abroad can generate cross-border processing and currency conversion fees."]},
      {"label":["其他收入","Other Revenue"],"short":"Other","percent":"5%","weight":5,"copy":["配套的小料。银行和商家会购买反欺诈、身份验证和数据分析服务，客户激励会抵减收入。","Supporting toppings. Banks buy fraud detection and analytics services. Client incentives reduce reported revenue."]}
    ],
    risks: [{"red":true,"text":[["消费放缓","购物和出境旅行减少会拖累手续费。"],["Consumer & Cross-Border Slowdowns","Weaker consumer spending or softer cross-border travel directly slows payment volume growth."]]},{"red":false,"text":[["替代渠道","实时转账和费率监管都可能影响收费。"],["Alternative Rails & Fee Rules","Real-time payments, digital wallets, and interchange/regulatory rules pose long-term fee pressure."]]},{"red":false,"text":[["规模成熟","交易基数大，维持高速增长越来越难。"],["Mature Scale Pace","Massive global card penetration naturally moderates top-line growth rates."]]}],
    receipt: [20,30,50],
    note: ["同一张网络能处理更多交易，新增一笔的成本较低。","An asset-light network model without loan-book credit risk produces standout profit retention."],
    sweet: ["偏甜","Warm Sweetness"],
    view: ["稳定现金流带来溢价，整体接近自身常见估值区间。","Trades at a steady quality premium near its historical range, reflecting durable cash flow rather than explosive growth."],
    watch: [[["交易增长","支付总额与跨境交易额谁增长更快？"],["Payments Volume & Cross-Border Volume","Watch total swipe volume and cross-border growth; cross-border strength supports higher-margin fees."]],[["收费能力","新规落地后营业利润率是否稳定？"],["Operating Margin & Regulatory Updates","Watch margin stability and payment fee/regulatory headlines."]]]
  },
  pypl: {
    ticker: "PYPL",
    name: ["PayPal","PayPal"],
    nickname: ["数字钱包搅动杯","The Digital Wallet Stir"],
    tags: ["老牌钱包杯 · 份额与利润拉锯","Payments Legacy · Fierce Wallet Rivals"],
    pitch: ["让消费者用数字钱包结账，也为商家处理后台付款。订单从哪条通道进来，会影响每笔赚多少。","An early digital-payments pioneer with huge checkout reach—still processes massive payment volume, but faces stiff competition from Apple Pay, big tech, and payment processors."],
    parts: [
      {"label":["交易收入","Transaction Revenues"],"short":"Transactions","percent":"90%+","weight":90,"copy":["结账时加的茶底。商家接受线上付款时支付手续费，不同结账方式的费率各不相同。","The checkout base. Merchants pay fees to accept online payments. Rates vary by checkout method."]},
      {"label":["增值及其他服务","Value Added & Other"],"short":"Other services","percent":"<10%","weight":10,"copy":["钱包里的小料。商家服务费、信贷和利息收入受借款需求与利率影响。","Wallet extras. Merchant services, credit and interest income respond to borrowing demand and rates."]}
    ],
    risks: [{"red":true,"text":[["结账竞争","手机钱包和其他支付按钮会分流用户。"],["Wallet & Checkout Competition","Big-tech wallets and rival checkout buttons pressure branded checkout share and take-rates."]]},{"red":false,"text":[["费率压力","低费率业务占比提高可能摊薄利润。"],["Take-Rate & Mix Pressure","Mix shifts toward lower-margin processing can weigh on gross margin if not offset by value-add fees."]]},{"red":false,"text":[["转型进度","产品改版需要转化成实际支付次数。"],["Execution & Turnaround Pace","Re-accelerating branded checkout growth takes consistent product execution."]]}],
    receipt: [58,28,14],
    note: ["处理付款要付通道费用，交易金额增长未必等于利润增长。","Transaction costs and competition keep net margin well below pure network tollbooths."],
    sweet: ["低甜","Low Sweetness"],
    view: ["估值低于过去高点，市场仍在等核心结账业务恢复。","Trades at a modest multiple well below past peak valuations and typical high-multiple fintech peers while proving a turnaround."],
    watch: [[["支付规模","总支付额和自有品牌结账量是否同步增长？"],["Total Payment Volume & Branded Checkout","Watch payment volume and branded checkout growth; healthier branded share supports margins."]],[["盈利质量","交易利润和自由现金流有没有改善？"],["Transaction Margin & Free Cash Flow","Watch transaction margin dollars and free cash flow generation."]]]
  },
  coin: {
    ticker: "COIN",
    name: ["Coinbase","Coinbase"],
    nickname: ["加密牛熊气泡杯","The Crypto Cycle Fizz"],
    tags: ["币圈周期杯 · 牛熊波动剧烈","Crypto Cycle · High Swing"],
    pitch: ["给个人和机构提供加密资产交易及托管服务，行情冷热会迅速传到手续费收入上。","Operates a major crypto trading and custody platform—earnings surge when crypto trading is hot and cool sharply when crypto markets quiet down."],
    parts: [
      {"label":["交易收入","Transaction Revenue"],"short":"Trading","percent":"60%+","weight":60,"copy":["随行情冒泡的茶底。个人和机构买卖加密资产时交手续费，交易清淡时这笔收入也会降温。","A base that fizzes with trading. Retail and institutional users pay fees on trades, so quiet markets bring in less."]},
      {"label":["订阅与服务","Subscription & Services"],"short":"Subscriptions & services","percent":"30–40%","weight":35,"copy":["另一层缓冲奶盖。托管、质押和稳定币相关收入受资产规模和利率影响。","A cushioning cream cap. Custody, staking and stablecoin income vary with assets on the platform and interest rates."]}
    ],
    risks: [{"red":true,"text":[["市场周期","行情转冷时交易量和手续费可能一起下滑。"],["Crypto Market Boom-Bust Cycles","Trading volumes and asset prices swing sharply with crypto cycles, making earnings unpredictable."]]},{"red":true,"text":[["监管变化","新规则会影响可提供的产品和服务。"],["Crypto Regulation & Policy Shifts","Evolving global crypto rules and compliance costs can reshape products and fees."]]},{"red":false,"text":[["费率竞争","其他交易所降费会削弱定价能力。"],["Fee & Exchange Competition","Rivals and fee pressure test trading take-rates over time."]]}],
    receipt: [15,65,20],
    note: ["交易活跃时固定成本更容易摊薄，冷清时则相反。","High operating leverage means profits expand fast in strong crypto quarters and shrink fast when volume cools."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["利润随行情波动，景气高点的低倍数容易让价格显得便宜。","Valuation swings widely with crypto cycles and underlying earnings; cyclical profits mean low P/E at peaks and high P/E in troughs."],
    watch: [[["收入结构","交易量走弱时，订阅和服务能否弥补缺口？"],["Trading Volume & Subscription/Services Revenue","Watch transaction volume alongside recurring subscription/service income; service growth helps cushion cycle dips."]],[["政策与情绪","监管变化后，客户资金和交易热度如何变化？"],["Regulatory & Market Sentiment","Watch crypto policy developments and overall market activity."]]]
  },
  brkb: {
    ticker: "BRK.B",
    name: ["伯克希尔·哈撒韦","Berkshire Hathaway"],
    nickname: ["保险浮存金 + 实业压舱杯","The Vault & Anchor Brew"],
    tags: ["稳健压舱杯 · 现金储备极厚","Cash Fortress · Diversified Anchor"],
    pitch: ["保险提供可以长期运用的资金，铁路、能源和制造企业持续经营，管理层决定现金下一步投向哪里。","Combines insurance float, railroads, energy, and manufacturing with a massive cash pile—built for steady resilience and downside protection rather than fast tech hype."],
    parts: [
      {"label":["保险与投资","Insurance & Investments"],"short":"Insurance","percent":"25–30%","weight":27.5,"copy":["慢慢浸出的茶底。保费先收、赔款后付，中间可用于投资的资金叫浮存金，承保亏损会抵消部分收益。","A slow-steeped base. Premiums arrive before claims are paid. That float can earn investment income, though underwriting losses can offset it."]},
      {"label":["铁路、能源与公用事业","Railroad, Energy & Utilities"],"short":"Rail & utilities","percent":"15–20%","weight":17.5,"copy":["厚实的第二层。BNSF 按货运服务收费，能源公司供电收款，轨道和电网都需要持续维护。","A substantial second layer. BNSF collects freight charges and utilities sell power. Tracks and grids need ongoing investment."]},
      {"label":["制造、服务与零售","Manufacturing, Service & Retailing"],"short":"Industry & retail","percent":"50%+","weight":50,"copy":["多种原料拼成的大杯。工业零件、消费品和零售门店面向不同客户，需求周期也不完全同步。","A large mixed pour. Industrial parts, consumer products and stores serve different buyers whose spending cycles can diverge."]}
    ],
    risks: [{"red":true,"text":[["承保与周期","巨灾赔付和货运需求下降都会影响利润。"],["Insurance & Cyclical Exposure","Catastrophes, softer insurance pricing, or slower rail/industrial activity can dent operating profit."]]},{"red":false,"text":[["资金配置","现金规模大，找到合适项目和顺利交班都很重要。"],["Huge Cash Deployment & Succession","Putting a massive cash reserve to work at attractive returns—and sustaining culture across leadership transitions—are long-term watchpoints."]]},{"red":false,"text":[["账面波动","持股涨跌会让净利润偏离主营表现。"],["Market Mark-to-Market Noise","Accounting swings on stock holdings can make quarterly net income look erratic."]]}],
    receipt: [75,7,18],
    note: ["投资市值变化会影响净利润，判断实业表现还要看经营利润。","Operating profit and cash flow tell the real story better than headline net income, which swings with equity mark-to-market moves."],
    sweet: ["适中","Balanced Sweetness"],
    view: ["可结合自身历史市净率和经营利润衡量定价，单季净利润容易失真。","Trades around its historical book/operating-earnings range as a defensive anchor rather than a high-multiple growth stock."],
    watch: [[["保险与现金","承保是否盈利，现金储备怎样变化？"],["Insurance Underwriting & Cash Pile","Watch insurance combined ratio/underwriting profit and cash/T-bill levels; disciplined underwriting anchors resilience."]],[["实业经营","铁路、能源和制造业务的经营利润是否改善？"],["Rail, Energy & Operating Earnings","Watch operating earnings across rail, energy, and industrial units for real economic health."]]]
  }
};

const brews = {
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
};
for(const [key,entry] of Object.entries(menu28)){
  brews[key]={
    ticker:entry.ticker, name:entry.name.join('|'),
    shares:entry.parts.map(part=>part.weight),
    pearls:({msft:4,googl:4,amzn:4,meta:4,brkb:2,mcd:2,nke:1,dis:3})[key]
  };
}

const brewColors=['#BDB4D0','#DCC59C','#B5C0C9','#D99AA0','#B89C84'];
function brewBands(id){
  const {shares}=brews[id];
  const total=shares.reduce((a,b)=>a+b,0);
  return shares.map(value=>value*100/total);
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

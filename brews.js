// Bilingual front copy from the MVP card CSVs. Percent labels retain ranges.
// Weights are only used to size the illustration. Receipt = costs, expenses, net.
const menu29 = {
  aapl: {
    ticker: "AAPL",
    name: ["苹果","Apple"],
    nickname: ["生态霸主奶盖","Walled-Garden Cheese Foam"],
    tags: ["订阅抽成 · 现金奶牛","Sub & Cut · Cash Cow"],
    takeaway: ["老客留存稳，但体量太大很难再猛冲","Steady hardware base; services pick up the slack when upgrades slow."],
    pitch: ["先靠手机与电脑占住入口，再借应用商店抽成和云订阅持续收钱。","It hooks buyers with iPhones and Macs, then collects recurring App Store cuts and cloud fees."],
    period: "FY2026",
    parts: [
      {"label":["iPhone","iPhone"],"short":"iPhone","weight":53,"copy":["整杯的茶底。新机上市后，用户是立刻换机还是把旧手机再用一年，直接影响当年的销售。","The base brew. Each launch tests whether owners upgrade now or keep their phones another year."]},
      {"label":["服务","Services"],"short":"Services","weight":26,"copy":["利润丰厚的奶盖。用户按月买 iCloud 空间，开发者也会为部分应用交易付佣金。","A rich layer of cream. Customers pay for iCloud storage each month and developers pay commissions on eligible sales."]},
      {"label":["Mac","Mac"],"short":"Mac","copy":["醇厚的咖啡底味。个人和企业购买电脑，换机节奏影响销量。","A shot of espresso. Computer sales depend on when people and businesses replace their Macs."],"weight":8},
      {"label":["穿戴、家居及配件","Wearables, home & accessories"],"short":"Wearables & more","copy":["搭配主茶的珍珠。手表、耳机和家居设备让用户在手机之外继续购买苹果产品。","Pearls that pair with the tea. Watches, earphones and home devices give iPhone owners more reasons to shop with Apple."],"weight":7},
      {"label":["iPad","iPad"],"short":"iPad","copy":["清爽的果冻。学生、家庭和创作者购买平板，新品和开学季会影响需求。","A scoop of jelly. New models and back-to-school shopping can shift tablet demand."],"weight":6}
    ],
    risks: [{"red":true,"text":[["换机依赖","新机吸引力减弱，整年销售都会受影响。"],["iPhone Concentration","Over half of revenue still ties to iPhone, so softer upgrade cycles can slow the whole business."]]},{"red":false,"text":[["平台监管","应用商店抽成规则变化可能压低利润。"],["App Store & Regulatory Pressure","Global antitrust rulings and platform rule shifts could trim high-margin service fees."]]},{"red":false,"text":[["规模效应","体量越大，维持原有增速越难。"],["Mega-Cap Valuation Sensitivity","At massive scale, slower top-line growth can trigger valuation pullbacks."]]}],
    receipt: [51.2,21.2,27.6],
    note: ["高毛利服务能缓冲硬件成本波动。","High-margin services help cushion hardware cost swings and keep profit retention solid."],
    valuationLabel: ["估值偏高", "Above usual range"],
    view: ["市场愿意为稳定性多付钱，估值在自身历史区间偏高。","Trades at a steady-quality premium versus the ~23-year market payback benchmark and sits toward the warmer end of its own historical range."],
    watch: [[["服务增长","订阅和应用商店收入能否稳步增长？"],["Services Growth","Watch if subscription and App Store growth stays resilient; steady expansion supports margins, while a sharp slowdown pressures valuation."]],[["换机需求","大中华区销量和新机订单有没有回暖？"],["iPhone & Greater China Demand","Watch upgrade momentum and China sales; stronger traction lifts top-line growth, while weakness drags overall pace."]]]
  },
  sbux: {
    ticker: "SBUX",
    name: ["星巴克","Starbucks"],
    nickname: ["门店现调拿铁","House-Pour Latte"],
    tags: ["直营门店 · 会员体系","Store-Operated · Loyalty App"],
    takeaway: ["客流一涨利润跳得快，但门店固定开支重","Foot traffic drives margins; fixed rent and labor weigh heavy."],
    pitch: ["靠门店每天卖咖啡和茶饮赚钱，单店出杯量决定付完房租人工还剩多少。","It sells daily coffee and tea in company stores, where cup volume dictates what’s left after rent and wages."],
    period: "FY2026",
    parts: [
      {"label":["直营门店","Company-operated stores"],"short":"Company stores","weight":81.6,"copy":["门店的招牌茶底。早高峰能多做几杯拿铁或冷萃，直接影响一天的流水。","The signature brew. How many lattes and cold brews a store serves during the morning rush matters for daily sales."]},
      {"label":["授权门店","Licensed stores"],"short":"Licensed stores","copy":["交给伙伴冲泡的茶。合作方负责开店，星巴克收取授权费并向门店销售原料。","Tea brewed by partners. Operators run the stores and pay Starbucks for licenses and supplies."],"weight":12.2},
      {"label":["其他渠道","Other channels"],"short":"Other channels","copy":["带回家的茶包。超市里的包装咖啡和即饮产品也能带来收入。","A take-home blend. Packaged coffee and ready-to-drink products reach shoppers beyond the cafés."],"weight":6.2}
    ],
    risks: [{"red":true,"text":[["门店成本","客流下降，房租和排班成本却很难同步下降。"],["Sticky Store Costs & Traffic","Fixed rent, wages, and ingredient costs squeeze profits whenever same-store traffic or ticket size softens."]]},{"red":false,"text":[["同行竞争","咖啡和茶饮品牌打折，顾客容易转去别家。"],["Fierce Coffee & Tea Competition","Rivals and specialty chains compete for daily visits, requiring constant menu innovation."]]},{"red":false,"text":[["区域分化","不同市场的门店恢复速度不一。"],["Uneven Regional Recovery","Key overseas and domestic markets can recover at different speeds, creating uneven momentum."]]}],
    receipt: [32.3,61,6.7],
    costLabel: "商品及配送成本|Products & distribution",
    note: ["租金和人工会吃掉相当一部分销售收入。","Store-level labor, ingredients, and rent keep net margin modest compared with asset-light tech."],
    valuationLabel: ["关注门店复苏", "Store recovery"],
    view: ["对照大盘和自身近年水平，现有定价需要老店恢复盈利。","Evaluated against market averages and its own multi-year range around store-recovery and margin-rebound expectations."],
    watch: [[["同店销售","增长来自更多订单还是提价？"],["Same-Store Sales & Traffic","Watch if customer visits and comparable sales improve; rising traffic helps operating leverage, while weak traffic hurts store margins."]],[["门店利润","出杯提速有没有降低每单成本？"],["Store Margin & Execution","Watch whether store efficiency and menu initiatives lift operating profit; steady execution rebuilds confidence, while cost creep weighs on earnings."]]]
  },
  cola: {
    ticker: "KO",
    name: ["可口可乐","Coca-Cola"],
    nickname: ["百年经典甜茶","Classic Heritage Sweet Tea"],
    tags: ["浓缩液授权 · 全球分销","Concentrate Licensing · Global Bottling"],
    takeaway: ["抗跌能力强、不容易断粮，但体量太大增速慢","Defensive staple built to weather swings, though growth runs slow."],
    pitch: ["把浓缩液卖给装瓶厂铺货进大街小巷，靠品牌与渠道稳收钱。","It sells syrup concentrate to local bottlers who distribute drinks everywhere, trading speed for steady scale."],
    period: "FY2025",
    parts: [
      {"label":["浓缩液业务","Concentrates"],"short":"Concentrates","weight":59,"copy":["招牌气泡底。装瓶商买浓缩液，在当地加水、装瓶和配送，品牌方靠全球渠道扩大销量。","The signature fizz. Bottlers buy concentrate, add water and distribute locally, extending the reach of each brand."]},
      {"label":["成品饮料业务","Finished beverages"],"short":"Finished beverages","copy":["调好就能喝的整杯。公司把成品饮料卖给零售商或分销商，也要负担更多生产和运输成本。","The ready-to-drink cup. Selling finished drinks to retailers and distributors also brings manufacturing and shipping costs."],"weight":41}
    ],
    risks: [{"red":true,"text":[["控糖趋势","消费者减少含糖饮料，经典产品可能失去销量。"],["Health & Sugar Shifts","Changing consumer tastes and lower-sugar habits can weigh on traditional sugary drink volumes over time."]]},{"red":false,"text":[["汇率与原料","美元走强或包装涨价会挤压利润。"],["FX & Input Cost Swings","Currency moves and packaging/ingredient costs can create quarterly noise in reported results."]]},{"red":false,"text":[["成熟市场","销量增长慢，提价也有上限。"],["Mature Growth Pace","As a global staple, explosive growth is rare—returns lean more defensive than high-octane."]]}],
    receipt: [38.4,34.3,27.3],
    note: ["品牌议价能力和装瓶分工有助于保留利润。","Strong brand pricing helps keep net margin healthy for a consumer staple."],
    valuationLabel: ["稳定溢价", "Stability premium"],
    view: ["稳定需求常带来高于大盘的溢价，和自身常见水平较接近。","Often carries a defensive quality cushion versus broad market benchmarks and sits near its typical historical staple range."],
    watch: [[["量价拆分","提价后实际卖出的箱数有没有减少？"],["Unit Case Volume vs. Pricing","Watch how volume growth and price/mix balance out; healthy volume plus disciplined pricing supports steady earnings, while volume drops signal demand fatigue."]],[["汇率影响","剔除汇率后营业利润率是否稳定？"],["Currency & Operating Margin","Watch foreign-exchange headwinds and operating margin stability; steady margins protect cash flow, while FX/cost spikes trim near-term gains."]]]
  },
  mcd: {
    ticker: "MCD",
    name: ["麦当劳","McDonald's"],
    nickname: ["加盟收租套餐","Franchise Rent Combo"],
    tags: ["加盟收租 · 全球门店","Franchise Rent · Global Footprint"],
    takeaway: ["轻资产收钱省心，但还得看门店有没有人逛","Asset-light cash collection, still tied to daily store traffic."],
    pitch: ["前端由加盟商开店收钱，麦当劳再向店主收租金并按销售额抽成。","Franchisees run the grills and take the order, while McDonald’s collects rent and a cut of sales."],
    period: "FY2025",
    parts: [
      {"label":["加盟餐厅","Franchised Restaurants"],"short":"Franchises","weight":61.6,"copy":["持续回甘的浓缩糖浆。加盟商经营门店，麦当劳收租金和按销售额计算的特许权使用费。","A syrup with a lasting finish. Franchisees run the stores and pay rent and royalties linked to sales."]},
      {"label":["直营餐厅","Company-Operated Sales"],"short":"Company stores","weight":36,"copy":["自己现调的茶底。顾客付的整笔餐费都计入收入，食材和店员工资也由公司承担。","The house brew. The full check counts as revenue, while the company pays for food and labor."]},
      {"label":["其他收入","Other Revenues"],"short":"Other","weight":2.4,"copy":["杯沿的一点糖。部分加盟商还会为门店技术和支持服务付费。","A dusting of sugar. Some franchisees also pay for restaurant technology and support."]}
    ],
    risks: [{"red":true,"text":[["低价拉客","套餐降价可能先压缩门店利润。"],["Value vs. Margin Tug-of-War","Pushy value combos help bring back budget-conscious diners, but aggressive discounting can pressure restaurant margins."]]},{"red":false,"text":[["客流争夺","外卖和其他快餐店都在抢同一顿饭。"],["Consumer Traffic & Delivery Rivals","Tighter household budgets and food-delivery competition test same-store traffic."]]},{"red":false,"text":[["债务与汇率","融资成本和海外收入折算会影响利润。"],["Debt & FX Sensitivity","Refinancing debt at higher rates and currency swings can affect net earnings."]]}],
    receipt: [40.5,27.6,31.9],
    costLabel: "直营及加盟物业成本|Store & property costs",
    note: ["加盟商负担日常运营，租金和特许费让总部留存更多利润。","Heavy franchising gives McDonald's much higher profit retention than typical restaurant chains."],
    valuationLabel: ["加盟溢价", "Franchise premium"],
    view: ["加盟模式带来一定溢价，能否维持要看客流和门店盈利。","Priced with a franchise-quality premium against market averages and its own historical range, contingent on traffic stabilizing."],
    watch: [[["同店销售","美国与全球老店的订单是否回升？"],["Global & U.S. Comparable Sales","Watch same-store sales and guest counts; improving traffic signals value deals are working, while sluggish traffic keeps pressure on growth."]],[["加盟商经营","总部营业利润率和店主盈利是否同步改善？"],["Operating Margin & Franchise Health","Watch whether operating margins hold up alongside franchisee profitability; balanced margins support durable cash flow."]]]
  },
  cost: {
    ticker: "COST",
    name: ["开市客","Costco"],
    nickname: ["会员精算囤货桶","Bulk-Run Club Jug"],
    tags: ["会员费 · 薄利多销","Membership Fee · Razor-Thin Margin"],
    takeaway: ["续卡稳、容错高，但卖货单件几乎不赚钱","Modest top-line pace; near-total renewals anchor wide error margin."],
    pitch: ["卖货只赚微薄毛利，靠低价吸引高频囤货，让老会员年年掏钱续卡。","It sells staples near cost to pull shoppers back, earning real profit from annual membership renewals."],
    period: "FY2026",
    parts: [
      {"label":["商品销售","Net Sales"],"short":"Net Sales","weight":98.1,"copy":["大容量的茶底。食品、日用品和汽油卖得多，进货成本也高，单件赚得薄。","A big pour of tea. Groceries, household goods and fuel sell in volume but leave little profit per item."]},
      {"label":["会员费","Membership Fees"],"short":"Membership Fees","weight":1.9,"copy":["小份却浓郁的奶盖。年费换来进店资格，老会员愿不愿意续费决定明年能收回多少。","A small, rich cap. Annual fees buy access to the warehouse. Renewals determine how much comes back next year."]}
    ],
    risks: [{"red":true,"text":[["估值偏高","增长略低于预期，溢价就可能收缩。"],["Rich Valuation Expectations","High multiples leave little room for a growth stumble compared with broader market payback norms."]]},{"red":false,"text":[["会员流失","续费率下降要靠更多新客填补。"],["Renewal & Sign-Up Pace","Any dip in renewal rates or new member sign-ups would challenge the core profit model."]]},{"red":false,"text":[["老店放缓","同店销量走弱会拖累扩张效果。"],["Comp Sales Moderation","As scale grows, keeping strong comparable sales without relying only on price hikes takes steady execution."]]}],
    receipt: [87.2,9.8,3],
    costLabel: "商品成本|Merchandise",
    note: ["商品利润薄，会员费对盈利格外重要。","Classic low-margin, ultra-high-turnover warehouse retail backed by sticky membership fees."],
    valuationLabel: ["高预期", "High expectations"],
    view: ["相对大盘溢价明显，也靠近自身历史高位，对增长要求高。","Often trades at a steep premium above market norms and near the upper end of its own historical range due to high predictability."],
    watch: [[["会员变化","续费率和新增付费会员能否同时提高？"],["Membership Renewal & Sign-Ups","Watch renewal rates and new member growth; high renewals keep the profit engine humming, while slippage flags churn risk."]],[["同店与年费","剔除涨价后，销售和会费还能增长多少？"],["Comparable Sales & Fee Growth","Watch monthly/quarterly comp sales and membership fee trends; steady gains validate the premium multiple."]]]
  },
  nke: {
    ticker: "NKE",
    name: ["耐克","Nike"],
    nickname: ["运动潮牌特饮","Streetwear Drops Special"],
    tags: ["鞋服品牌 · 新品驱动","Brand Power · Hit-Driven"],
    takeaway: ["品牌底子厚，但缺爆款时难守原价","When classics cool, fresh launches must defend full-price margins."],
    pitch: ["靠卖运动鞋和服装赚钱，借品牌溢价与爆款迭代吸引顾客原价买单。","It sells athletic shoes and apparel, relying on brand hype and new drops to keep buyers paying full price."],
    period: "FY2026",
    parts: [
      {"label":["耐克品牌鞋类","Nike footwear"],"short":"Nike footwear","copy":["主打茶底。跑鞋和运动鞋既卖给零售商，也通过自营店和官网直接卖给消费者。","The base brew. Nike sells shoes through retail partners, its stores and its website."],"weight":63.6},
      {"label":["耐克品牌服装","Nike apparel"],"short":"Nike apparel","copy":["搭配茶底的奶盖。运动服和休闲服的销量会随季节、赛事和潮流变化。","A layer of foam. Demand for sportswear shifts with seasons, events and fashion."],"weight":29},
      {"label":["装备、匡威及其他","Equipment, Converse & other"],"short":"Gear & other","copy":["混合小料。运动装备和匡威等业务补充耐克品牌的鞋服收入。","A mix of extras. Equipment and Converse add sales beyond Nike-branded shoes and apparel."],"weight":7.4}
    ],
    risks: [{"red":true,"text":[["折扣清货","销售放慢又要打折，利润会受双重挤压。"],["Top-Line & Margin Reset","Sluggish revenue and compressed margins show the turnaround is still in progress rather than finished."]]},{"red":false,"text":[["品牌竞争","新兴跑鞋品牌可能抢走货架和顾客。"],["Crowded Athletic Rivals","Faster-moving running and lifestyle competitors are contesting shelf space and attention."]]},{"red":false,"text":[["渠道疲软","中国市场和直营销售恢复慢会拖累收入。"],["China & Direct Channel Softness","Uneven demand in key markets like Greater China and digital channels slows recovery."]]}],
    receipt: [57.1,36.2,6.7],
    note: ["折扣、广告和渠道调整会压低每单利润。","Profit retention sits below past peak years while discounts, product mix shifts, and brand spending weigh on results."],
    valuationLabel: ["关注复苏", "Recovery watch"],
    view: ["处于业务调整期，估值回到过去水平需要销量和利润率一起恢复。","Reflects a transition phase where valuation depends on whether margins and sales can climb back toward historical norms."],
    watch: [[["渠道结构","批发订单和直营收入是否止跌？"],["Revenue Trend & Direct/Wholesale Mix","Watch if top-line declines stabilize and new footwear launches gain traction; returning growth signals the reset is taking hold."]],[["利润率","减少折扣后，毛利率和营业利润率是否改善？"],["Gross & Operating Margin","Watch whether margins expand sustainably past promotional noise; margin recovery is key to earnings rebound."]]]
  },
  wmt: {
    ticker: "WMT",
    name: ["沃尔玛","Walmart"],
    nickname: ["低价量贩大桶茶","Everyday Value Mega Jug"],
    tags: ["供应链压价 · 薄利多销","Supply Chain · High Volume"],
    takeaway: ["靠规模和回头客扛得住，但单件利润极薄","Tiny margin per basket; sheer scale and repeat trips build the moat."],
    pitch: ["用超大采购量压低进价，靠便宜的食品日用品留住高频回头客走量。","Massive buying power keeps wholesale costs low, drawing repeat grocery shoppers to win on volume."],
    parts: [
      {"label":["美国零售","Walmart U.S."],"short":"Walmart US","percent":"68%","weight":68,"copy":["大桶茶的主底。生鲜杂货让顾客经常回店，也带动其他商品销售。","The main brew. Frequent grocery trips can lead to purchases elsewhere in the store."]},
      {"label":["国际零售","Walmart International"],"short":"International","percent":"18%","weight":18,"copy":["各地特调的果茶。海外门店按当地需求选品，汇率变化会影响折成美元后的收入。","A local blend. Overseas stores adapt to local tastes and exchange rates change reported dollar sales."]},
      {"label":["山姆会员店","Sam's Club"],"short":"Sam’s Club","percent":"14%","weight":14,"copy":["凭会员卡续杯的浓茶。大包装商品吸引家庭囤货，会员年费提供另一笔收入。","A members-only refill. Bulk purchases draw households in, while annual fees add recurring income."]}
    ],
    risks: [{"red":true,"text":[["利润薄","运费和工资小幅上涨就可能吃掉利润。"],["Thin Retail Margins","Low net margin leaves little cushion if wage, supply-chain, or grocery-mix pressures rise."]]},{"red":false,"text":[["零售竞争","线上比价和快速配送增加投入压力。"],["E-Commerce & Retail Rivals","Intense competition in online delivery, ads, and general merchandise keeps pricing sharp."]]},{"red":false,"text":[["消费结构","顾客转买低毛利必需品，汇率也会影响海外收入。"],["FX & Consumer Mix Shifts","Currency swings and shifts toward lower-margin groceries can temper profit growth."]]}],
    receipt: [75,22,3],
    note: ["每单赚得少，周转速度尤其关键。","Classic low-margin, high-volume retail where scale and efficiency turn small pennies per dollar into big cash flows."],
    valuationLabel: ["规模溢价", "Scale premium"],
    view: ["稳定客流和采购规模让市场愿意给出高于大盘的价格。","Market rewards its defensive grocery traffic and scale, placing it above broad market payback averages and near the upper end of its own historical range."],
    watch: [[["同店客流","杂货和线上订单是否带来更多回头客？"],["Comparable Sales & Grocery/E-Commerce Traffic","Watch U.S. comp sales and online/advertising momentum; steady traffic confirms everyday-value appeal."]],[["营业利润","利润能否比销售增长得更快？"],["Operating Income Growth","Watch whether operating profit grows alongside or faster than sales despite thin retail margins."]]]
  },
  nvda: {
    ticker: "NVDA",
    name: ["英伟达","Nvidia"],
    nickname: ["算力军火抹茶","AI-Compute Matcha Shot"],
    tags: ["AI 算力 · 高波动","AI Chips · High Volatility"],
    takeaway: ["顺风时爆发力极强，但预期一降温抖得也凶","Rips higher when spending booms, swings hard when expectations blink."],
    pitch: ["靠卖核心芯片与算力底座接大厂建机房订单，周期顺风时赚钱极快。","It sells core AI chips and compute gear to cloud giants building data centers during hardware build-outs."],
    period: "FY2025",
    parts: [
      {"label":["数据中心 / AI 芯片","Data Center / AI Chips"],"short":"Data Center / AI Chips","weight":88,"copy":["决定这杯奶茶主味的浓厚茶底。云厂商搭建 AI 数据中心，既要买 GPU 训练和运行模型，也要买高速网络设备把芯片连起来。英伟达的增长和业绩波动，大多来自这块业务。","The heavy base flavor that defines the drink. Cloud providers buy GPUs to train and run models and fast networking to connect them. Most of the company’s growth and swings ride on this."]},
      {"label":["游戏显卡","Gaming GPUs"],"short":"Gaming GPUs","weight":9,"copy":["经典老配方。玩家升级电脑时会换显卡，让游戏画面更细腻、更流畅。这块业务相对稳健，对整体业绩的影响远小于数据中心。","The classic foundation. Gamers upgrade graphics cards for smoother play. This steadier business moves the overall needle much less than data centers."]},
      {"label":["专业图形与汽车等","Pro & Auto"],"short":"Pro & Auto","weight":3,"copy":["占比不大的一份小料。设计师用专业显卡做三维建模，车厂用车载计算平台处理摄像头信号，能看出英伟达正在哪些领域做长线布局。","A smaller side topping. Designers use professional GPUs for 3D modeling and automakers use onboard computing to process camera feeds. These are longer-term bets."]}
    ],
    risks: [{"red":true,"text":[["大客户集中","少数云厂商推迟扩建，订单就可能跟着放缓。"],["Customer Concentration","Heavy reliance on a handful of Big Tech and cloud buyers means spending slowdowns can cool orders fast."]]},{"red":true,"text":[["预期过高","即使利润还在涨，增速低于预期也可能引发回调。"],["High Expectations Risk","When growth expectations are priced high, even good growth that misses whisper targets can spark sharp pullbacks."]]},{"red":false,"text":[["自研芯片","客户把部分计算任务交给自研芯片，可能减少采购。"],["Custom Chips & Competition","Cloud rivals' custom silicon and fast product transitions test long-term share."]]}],
    receipt: [25,19,56],
    note: ["议价能力和数据中心业务占比让每笔销售留下更多利润。","High pricing power and data-center mix give it unusually strong profit retention for chip hardware."],
    valuationLabel: ["高预期", "High expectations"],
    view: ["按高利润折算的年数较短，市场对未来增长的要求依然很高。","Sits below the ~23-year market payback benchmark in raw years at peak earnings, yet carries high growth expectations relative to its own volatile history."],
    watch: [[["客户预算","云厂商的资本开支和订单指引还在增加吗？"],["Big Tech AI CapEx & Orders","Watch cloud giants' capital spending plans and order commentary; continued expansion supports demand, while cuts cool sentiment."]],[["新品交付","新架构放量时毛利率能否守住？"],["Gross Margin & New Architecture Ramp","Watch gross margin and next-gen chip rollout; holding high margins signals strong pricing power."]]]
  },
  msft: {
    ticker: "MSFT",
    name: ["微软","Microsoft"],
    nickname: ["企业全能奶盖","Enterprise All-In Cheese Foam"],
    tags: ["软件订阅 · 现金奶牛","Cloud & SaaS · Cash Cow"],
    takeaway: ["老客户难替换，但重金投入会拉扯利润节奏","High switching costs lock buyers in; heavy AI spend tugs on cash."],
    pitch: ["靠企业长期订阅办公软件和租用云服务赚钱，用惯了很难替换。","It rents office software and cloud servers to businesses on long subscriptions that are painful to replace."],
    period: "FY2026",
    parts: [
      {"label":["办公与商业应用","Productivity & Business Processes"],"short":"Productivity","weight":42.2,"copy":["绵密的奶盖。企业按员工人数采购 Microsoft 365，增聘员工或升级套餐都会增加订阅费。","A smooth cream cap. Hiring staff or upgrading Microsoft 365 plans adds paid seats or raises revenue per seat."]},
      {"label":["智能云","Intelligent Cloud"],"short":"Intelligent Cloud","weight":41.5,"copy":["越泡越浓的茶底。企业租用 Azure 算力和存储，用量越大，账单通常越高。","A brew that gets stronger as it steeps. Azure customers generally pay more as they use more computing power and storage."]},
      {"label":["个人计算","More Personal Computing"],"short":"Personal computing","weight":16.3,"copy":["随季节变化的小料。电脑厂商购买 Windows 授权，玩家购买 Xbox 游戏和订阅，换机和新作上市影响销量。","Seasonal toppings. PC makers license Windows and gamers buy Xbox titles and subscriptions, so upgrade cycles and releases matter."]}
    ],
    risks: [{"red":true,"text":[["基建折旧","机房先投入，新增收入可能赶不上折旧。"],["Heavy AI CapEx & Depreciation","Huge data-center spending raises depreciation and tests how fast AI revenue scales to match."]]},{"red":false,"text":[["付费转化","企业试用 AI 后未必愿意全面采购。"],["Enterprise & AI Monetization Pace","Slower corporate IT budgets or slower AI add-on adoption can temper growth expectations."]]},{"red":false,"text":[["消费周期","电脑换机与游戏销量会起伏。"],["PC & Gaming Cyclicality","Consumer hardware and gaming swings add moderate noise."]]}],
    receipt: [32.1,27.6,40.3],
    note: ["软件订阅利润较厚，云基础设施投资会逐步计入成本。","Strong enterprise margins support healthy net profit despite heavy AI and data-center investment."],
    valuationLabel: ["估值偏高", "Above usual range"],
    view: ["企业续约稳定带来溢价，在自身历史区间处于中上水平。","Commands a quality premium over broad market benchmarks and sits in the upper-middle part of its own historical valuation range."],
    watch: [[["云增长","Azure 的新增收入有多少来自 AI？"],["Azure & Cloud Growth","Watch cloud growth and AI contribution; strong acceleration backs the AI thesis, while deceleration draws scrutiny."]],[["投入与订单","企业新签合同能否跟上机房支出？"],["CapEx vs. Enterprise Bookings","Watch capital spending alongside commercial bookings/RPO; healthy backlog supports long-term visibility."]]]
  },
  googl: {
    ticker: "GOOGL",
    name: ["谷歌","Google"],
    nickname: ["搜索广告双拼杯","Search & Cloud Duo"],
    tags: ["搜索广告 · 云计算","Search Ads · Cloud Infra"],
    takeaway: ["老牌广告很能打，但搜索入口正被 AI 抢戏","Massive ad cash base; AI is now redrawing how people search."],
    pitch: ["靠搜索和 YouTube 聚拢高频流量，再向商家收广告费并出租云服务。","It pulls daily traffic through Search and YouTube, charging marketers for ads while renting cloud power."],
    period: "FY2025",
    parts: [
      {"label":["搜索及其他","Google Search & Other"],"short":"Search","weight":56,"copy":["招牌浓茶底。用户搜商品时，商家竞价购买搜索结果旁的广告位，点击量和单价共同决定收入。","The signature base. Merchants bid for ads beside search results. Click volume and price per click both matter."]},
      {"label":["谷歌云","Google Cloud"],"short":"Cloud","weight":15,"copy":["正在加浓的一层。企业为算力、数据工具和 Workspace 付费，迁入更多业务会带动用量。","A strengthening layer. Moving more work to Google Cloud increases demand for computing, data tools and Workspace."]},
      {"label":["订阅、平台与设备","Subscriptions, platforms & devices"],"short":"Subscriptions & more","copy":["三拼小料。会员订阅、应用商店分成和硬件销售都算在这里，包括 YouTube 订阅。","A trio of toppings. This includes YouTube subscriptions, app store fees and device sales."],"weight":12},
      {"label":["YouTube 广告","YouTube ads"],"short":"YouTube ads","copy":["视频上的奶盖。广告主为视频曝光付费，平台还要与创作者分成。","The video topping. Advertisers pay to reach viewers and YouTube shares revenue with creators."],"weight":10},
      {"label":["广告联盟及其他","Network & other"],"short":"Network & other","copy":["最后一勺混合小料。合作网站展示谷歌广告，平台与网站分成，这一层还包括其他业务和调整。","A final spoonful. Google shares ad revenue with partner sites. This layer also includes other operations and adjustments."],"weight":7}
    ],
    risks: [{"red":true,"text":[["搜索替代","用户直接看 AI 摘要，可能减少广告点击。"],["AI Search Disruption Risk","New AI assistants and answer engines could challenge traditional search ad clicks or pricing over time."]]},{"red":true,"text":[["机房投入","更多计算需求推高设备与电力开支。"],["Surging AI Infrastructure Spend","Heavy data-center CapEx raises long-term cost and return-on-investment questions."]]},{"red":false,"text":[["反垄断","默认搜索协议或广告规则可能改变。"],["Antitrust & Regulatory Scrutiny","Ongoing global regulatory and search-distribution cases create headline and business risk."]]}],
    receipt: [40.3,26.9,32.8],
    note: ["广告贡献利润，云业务扩张和 AI 运算也要花钱。","High operating margins keep net profit strong even as AI infrastructure ramps up."],
    valuationLabel: ["关注搜索转型", "Search transition"],
    view: ["广告利润支撑估值，搜索转型和监管限制了溢价。","Reflects strong current margins weighed against AI-search and regulatory uncertainty relative to market benchmarks and its own history."],
    watch: [[["广告增长","搜索和 YouTube 收入能否同步提升？"],["Search & YouTube Growth","Watch ad and subscription growth momentum; steady expansion shows search and video remain resilient."]],[["云与投入","云收入增长能否覆盖新增机房支出？"],["Cloud Growth & CapEx Pace","Watch Google Cloud growth/margins and CapEx guidance; durable cloud gains help offset search transition risk."]]]
  },
  amzn: {
    ticker: "AMZN",
    name: ["亚马逊","Amazon"],
    nickname: ["算力广告双拼杯","Cloud & Ad Duo"],
    tags: ["云计算 · 重资产履约","AWS Cloud · Heavy Logistics"],
    takeaway: ["高利润业务能扛压，但重资产物流拖累弹性","Retail brings the crowd; cloud and ads generate the fat profits."],
    pitch: ["线上卖货建立高频入口，真正赚厚利润靠出租云服务器和卖广告。","It runs a huge online store for reach, then makes its thickest margins renting servers and selling ads."],
    // FY2025 product and service sales (USD millions), rounded after grouping: 269287, 172162, 128725, 68635+49619, 22561+5935.
    // https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm
    period: "FY2025",
    parts: [
      {"label":["线上商店","Online stores"],"short":"Online stores","copy":["整杯的茶底。顾客买亚马逊自营的商品，亚马逊把商品售价计入收入。","The tea base. When Amazon sells its own inventory online, it counts the full selling price as revenue."],"weight":38},
      {"label":["第三方卖家服务","Third-party seller services"],"short":"Seller services","copy":["卖家点的加料。商家在平台开店，按成交付佣金，还可付费让亚马逊仓储、打包和配送。","Toppings for sellers. Merchants pay commissions on sales and can pay Amazon to store, pack and ship orders."],"weight":24},
      {"label":["AWS 云服务","AWS Cloud"],"short":"AWS","weight":18,"copy":["浓缩的云服务夹层。企业按需租服务器、数据库和存储，机房利用率直接影响利润。","A rich middle layer. Customers rent servers, databases and storage on demand. How busy the data centers stay affects margins."]},
      {"label":["广告与订阅","Ads & subscriptions"],"short":"Ads & subscriptions","copy":["双拼奶盖。品牌花钱争取商品曝光，会员定期付费享受 Prime 配送和影音服务。","A double topping. Brands pay for visibility, while Prime members pay for delivery and streaming benefits."],"weight":16},
      {"label":["实体店及其他","Physical stores & other"],"short":"Stores & other","copy":["杯口的一点小料。顾客在 Whole Foods 等门店挑选商品，此外还有授权等收入。","A sprinkle of extras. This includes purchases made in stores such as Whole Foods, along with other revenue such as licensing fees."],"weight":4}
    ],
    risks: [{"red":true,"text":[["现金压力","仓库和机房扩建会占用现金。"],["Massive CapEx & Cash Flow Strain","Huge AI and fulfillment capital spending pressures free cash flow and tests return timelines."]]},{"red":true,"text":[["消费放缓","订单减少时，配送网络仍有固定成本。"],["Consumer & Retail Sensitivity","Shifts in consumer spending and retail competition can swing growth and fulfillment efficiency."]]},{"red":false,"text":[["双线竞争","云服务降价和广告竞争都会影响利润。"],["Cloud & Ad Competition","Rivals push hard in cloud infrastructure and digital ad budgets."]]}],
    receipt: [49.7,39.5,10.8],
    costLabel: "销售成本|Cost of sales",
    note: ["零售成本高，云服务和广告改善整体利润。","Retail scale keeps overall net margin modest compared with pure software, though AWS and ads lift operating profitability."],
    valuationLabel: ["增长溢价", "Growth premium"],
    view: ["市场给云业务增长一定溢价，也会衡量大笔投入后的现金回报。","Market balances strong operating profit and AWS growth against heavy capital spending relative to market averages and its own history."],
    watch: [[["云业务","AWS 销售额和营业利润能否一起增长？"],["AWS Growth & Operating Profit","Watch cloud growth and operating income; strong AWS momentum anchors the valuation case."]],[["现金流","扣掉设备与仓库投入后还剩多少钱？"],["CapEx & Free Cash Flow","Watch capital spending plans and cash flow trajectory; investors watch closely to see spending pay off."]]]
  },
  meta: {
    ticker: "META",
    name: ["Meta","Meta"],
    nickname: ["社交广告气泡杯","Social Ad Fizz"],
    tags: ["流量变现 · AI 推荐","Attention Engine · AI Targeting"],
    takeaway: ["刷屏习惯很牢，但市场预算一缩水立刻受影响","Sticky daily habits, yet directly exposed to ad-budget swings."],
    pitch: ["让用户免费刷社交应用，靠算法把商家的广告精准推给可能买单的人。","People scroll social apps for free while advertisers pay Meta’s algorithms to reach likely buyers."],
    period: "FY2025",
    parts: [
      {"label":["应用广告","Family of Apps Ads"],"short":"App ads","weight":97.6,"copy":["整杯的浓茶底。商家买 Facebook 和 Instagram 的广告位，展示次数和平均单价决定收入。","The main brew. Ad impressions and average prices on Facebook and Instagram determine how much advertisers spend."]},
      {"label":["其他应用收入","Other app revenue"],"short":"Other app revenue","copy":["一小勺糖浆。企业会为部分 WhatsApp 商业消息付费，用户也可订阅认证服务。","A dash of syrup. Businesses pay for certain WhatsApp messages and users can subscribe to verification."],"weight":1.3},
      {"label":["现实实验室","Reality Labs"],"short":"Reality Labs","copy":["试验口味的小料。头显和智能眼镜能带来销售收入，研发这些设备仍要花钱。","An experimental topping. Headsets and smart glasses generate sales while development still costs money."],"weight":1.1}
    ],
    risks: [{"red":true,"text":[["预算周期","经济降温时商家可能先砍广告。"],["Ad Budget Cyclicality","Because revenue is heavily ad-driven, economic slowdowns or tighter ad budgets can hit growth quickly."]]},{"red":false,"text":[["长期投入","AI 设备和虚拟现实研发可能迟迟收不回成本。"],["AI & Reality Labs Spending","Large AI infrastructure and hardware investments require sustained returns to keep investors comfortable."]]},{"red":false,"text":[["隐私监管","数据使用和青少年保护规则影响广告投放。"],["Privacy & Youth/Global Rules","Stricter privacy rules and global regulations can affect ad targeting and product rollouts."]]}],
    receipt: [18,51.9,30.1],
    note: ["广告利润要支撑算法、机房和新设备研发。","High ad margins generate strong net profit even with hefty R&D and AI outlays."],
    valuationLabel: ["关注投入回报", "Return on spending"],
    view: ["广告赚钱能力强，持续增加的资本开支也限制了估值空间。","Reflects strong ad profitability weighed against high AI/CapEx outlays relative to market norms and its own historical swings."],
    watch: [[["广告效率","展示量、平均单价和用户参与度是否同步提高？"],["Ad Impressions, Ad Price & Engagement","Watch user engagement and ad pricing/volume; healthy ad demand drives top-line growth."]],[["费用指引","新一轮设备和运营预算增长多快？"],["CapEx & Expense Guidance","Watch full-year CapEx and operating expense targets; discipline around spending shapes free cash flow."]]]
  },
  tsm: {
    ticker: "TSM",
    name: ["台积电","TSMC"],
    nickname: ["制程原浆罐","Leading-Edge Base Tank"],
    tags: ["先进制程 · 重资产","Leading-Edge Nodes · CapEx-Heavy"],
    takeaway: ["芯片下单旺时接单猛，但建厂买设备得先扛重金","Big upside on chip cycles, but factories demand cash upfront."],
    pitch: ["芯片设计公司出图纸，台积电靠先进制程产能收钱帮它们把芯片造出来。","Chip designers hand over the blueprints, and TSMC gets paid to manufacture the silicon at massive scale."],
    parts: [
      {"label":["高性能计算与 AI","High-Performance Computing / AI"],"short":"HPC / AI","percent":"55%+","weight":55,"copy":["加浓的茶底。AI 和服务器芯片用到先进制程，订单越满，昂贵的生产线越能摊薄成本。","An extra-strong brew. AI and server orders keep advanced production lines busy and spread their fixed costs."]},
      {"label":["智能手机","Smartphones"],"short":"Phones","percent":"30%","weight":30,"copy":["经典底味。手机品牌在新机发布前备货，处理器订单跟着换机周期走。","The familiar base note. Phone brands stock up before launches, tying processor orders to upgrade cycles."]},
      {"label":["物联网、汽车等","IoT, Auto & Other"],"short":"IoT, auto & more","percent":"15%","weight":15,"copy":["多口味小料。车载控制器和联网设备也要芯片，让工厂接到更多种类的订单。","Assorted toppings. Vehicle controllers and connected devices broaden the mix of chip orders."]}
    ],
    risks: [{"red":true,"text":[["地区风险","出口限制或供应中断会影响交货。"],["Geopolitics & Export Controls","Cross-border tensions, trade rules, and overseas fab expansion add complexity and cost."]]},{"red":true,"text":[["行业周期","扩厂耗资巨大，需求下滑会留下闲置产能。"],["Semiconductor CapEx & Cycles","Building advanced fabs takes massive CapEx, and downturns in end-device demand can lower fab utilization."]]},{"red":false,"text":[["制程执行","大客户延期或良率不佳都会推迟回报。"],["Customer & Tech Execution","Keeping advanced-node yields sharp for major customers is essential to protect pricing power."]]}],
    receipt: [44,14,42],
    note: ["先进工艺有定价优势，但设备折旧也很大。","Leading-edge process scale and high fab utilization support top-tier semiconductor profit retention."],
    valuationLabel: ["估值偏高", "Above usual range"],
    view: ["先进制程和 AI 需求让估值处于历史区间上半段。","Supported by foundry dominance and AI chip demand, trading near the upper half of its historical range while remaining sensitive to chip cycles."],
    watch: [[["先进制程","先进工艺收入占比上升时毛利率如何？"],["Gross Margin & Advanced-Node Share","Watch gross margin and 3nm/advanced-node mix; strong utilization keeps margins elevated."]],[["扩产计划","AI 和手机订单能否消化新增产能？"],["CapEx & AI/Smartphone Demand","Watch annual CapEx plans and customer demand signals across AI and smartphones."]]]
  },
  pltr: {
    ticker: "PLTR",
    name: ["Palantir","Palantir"],
    nickname: ["数据浓缩罐","Gov-AI Concentrate Tank"],
    tags: ["政府大单 · 高预期","Gov Contracts · Priced for Perfection"],
    takeaway: ["大单绑定度高，但市场期待太满容错空间小","Hype and expectations are packed tight, leaving narrow room to miss."],
    pitch: ["向政府和企业售卖数据分析与 AI 决策软件，靠大单绑定长期合作。","It sells data-analytics and AI decision software to governments and enterprises via sticky multi-year deals."],
    parts: [
      {"label":["美国商业客户","U.S. Commercial"],"short":"US commercial","percent":"40%+","weight":40,"copy":["增长快的浓缩液。企业把试点扩到更多部门，软件合同才会从小单变成大单。","A growing shot of espresso. A pilot becomes a larger contract when more departments adopt the software."]},
      {"label":["政府客户","Government"],"short":"Government","percent":"50%+","weight":50,"copy":["慢煮的厚茶底。政府项目合同期长，但审批和验收时间会让季度收入忽高忽低。","A slow-steeped base. Long public contracts can produce uneven quarterly sales as approvals and milestones shift."]},
      {"label":["海外商业客户","International Commercial"],"short":"Overseas business","percent":"≤10%","weight":10,"copy":["异地调配的小料。海外企业上线系统前常要适配本地数据规则，落地速度影响签约。","A regional topping. Local data rules can lengthen deployment and delay international deals."]}
    ],
    risks: [{"red":true,"text":[["高预期","新客户增长稍慢，估值就可能明显回落。"],["Rich Valuation / High Expectations","High multiples mean even solid growth can trigger sharp pullbacks if growth decelerates."]]},{"red":false,"text":[["合同节奏","大单签约推迟会影响整个季度。"],["Lumpy Contract Timing","Large government or enterprise deals can shift across quarters and create revenue lumpiness."]]},{"red":false,"text":[["软件竞争","云厂商也在推出类似的 AI 工具。"],["AI Software Competition","Tech giants and data rivals compete aggressively for enterprise AI budgets."]]}],
    receipt: [19,59,22],
    note: ["软件能重复销售，但部署与拓客仍需要人力。","Software gross margins are high, while stock-based compensation, R&D, and sales expenses shape net profit."],
    valuationLabel: ["高预期", "High expectations"],
    view: ["相比大盘和自身历史，定价都很高，需要持续快速增长。","Sits well above typical market payback averages and near the high end of its own valuation history, pricing in rapid continued growth."],
    watch: [[["美国商业客户","客户数量和收入是否同时加速？"],["U.S. Commercial Growth & Customer Count","Watch commercial revenue growth and deal expansion; continued acceleration supports the growth story."]],[["老客扩单","老客户花的钱和利润率能否一起提高？"],["Net Dollar Retention & Margins","Watch customer expansion and operating/GAAP margin progress relative to expectations."]]]
  },

  tsla: {
    ticker: "TSLA",
    name: ["特斯拉","Tesla"],
    nickname: ["高能故事特调","High-Voltage Story Blend"],
    tags: ["电动车 · 自动驾驶","EV & Storage · Autonomy Bet"],
    takeaway: ["卖车储能有底子，但股价常提前透支远期故事","Hardware pays the bills today; valuation rides on distant bets."],
    pitch: ["靠卖电动车与储能设备收钱，同时布局自动驾驶和机器人软件生态。","It makes money selling EVs and energy storage while pitching future autonomy and robotics software."],
    period: "FY2025",
    parts: [
      {"label":["汽车","Automotive"],"short":"Automotive","weight":73.3,"copy":["主打茶底。每交付一辆车都带来收入，降价能拉动订单，也可能压低单车利润。","The main pour. A price cut may attract orders but reduce profit on each delivery."]},
      {"label":["发电与储能","Energy Generation & Storage"],"short":"Energy","weight":13.5,"copy":["加速起味的第二层。家庭和电网买电池把电存起来，项目交付时间影响季度收入。","A fast-growing layer. Homes and utilities buy batteries to store electricity. Project handovers shape quarterly sales."]},
      {"label":["服务及其他","Services & Other"],"short":"Services & other","weight":13.2,"copy":["用车后的续杯。维修、充电和二手车交易让交车之后仍有生意可做。","A refill after delivery. Repairs, charging and used-car sales bring in money after a new car leaves the lot."]}
    ],
    risks: [{"red":true,"text":[["价格战","降价换销量可能压低每辆车的利润。"],["EV Price Wars & Margin Pressure","Price competition and incentives directly squeeze automotive gross and net margins."]]},{"red":true,"text":[["自动驾驶预期","量产和商业化推迟会改变市场定价。"],["High Autonomy/AI Expectations","Valuation embeds big hopes for autonomy and robotics, so delays can spark sharp swings."]]},{"red":false,"text":[["全球竞争","更多车型上市会分走订单。"],["Fierce Global EV Rivals","Legacy automakers and low-cost EV makers intensify competition worldwide."]]}],
    receipt: [82,14,4],
    note: ["制造成本高，销量增长未必能抵消降价。","Auto price cuts and manufacturing costs keep net margin thinner than in peak EV margin years."],
    valuationLabel: ["高预期", "High expectations"],
    view: ["估值高于传统车企和大盘，未来业务要兑现更多利润。","Trades at a much higher multiple than traditional automakers or broad market averages, swinging widely across its own history on growth and AI narratives."],
    watch: [[["交付与毛利","剔除监管积分后，汽车毛利率守得住吗？"],["Deliveries & Auto Gross Margin ex-Credits","Watch vehicle deliveries and core auto margins; stabilizing margins ease price-war fears."]],[["新业务","储能交付和自动驾驶商业化到哪一步了？"],["Energy Storage & Autonomy Milestones","Watch storage growth and autonomy/robotaxi progress; execution shapes long-term sentiment."]]]
  },
  byddy: {
    ticker: "BYDDY",
    name: ["比亚迪","BYD"],
    nickname: ["全链新能源饮","Full-Stack EV Brew"],
    tags: ["自产电池 · 出海扩张","In-House Batteries · Global Push"],
    takeaway: ["自研控本有优势，但价格战会压薄单车利润","Vertical scale cuts costs, but price wars squeeze per-car profit."],
    pitch: ["电池和不少核心零件自己造，靠规模放量降成本并向全球卖车。","It builds its own batteries and key parts to lower unit costs as it scales EV sales worldwide."],
    parts: [
      {"label":["汽车及相关产品","Autos & Related Products"],"short":"Auto & parts","percent":"78%","weight":78,"copy":["自产原料调出的茶底。电池等零件自己生产，订单多时更容易摊薄工厂成本。","A house-made base. Producing batteries and parts in-house can spread factory costs over more cars when orders rise."]},
      {"label":["手机零件与组装","Handset Components & Assembly"],"short":"Electronics","percent":"21%","weight":21,"copy":["另一层老配方。消费电子品牌按订单采购零件和组装服务，旺季随新机发布变化。","A familiar second layer. Device brands order parts and assembly services around new phone launches."]},
      {"label":["其他业务","Other Businesses"],"short":"Other","percent":"1%","weight":1,"copy":["零星小料。其余业务合并列示，单个小项目的起落对整家公司影响有限。","A sprinkle of extras. Smaller activities are grouped together, so one project has limited impact on total sales."]}
    ],
    risks: [{"red":true,"text":[["价格竞争","同行不断降价会压缩单车利润。"],["Relentless EV Price Competition","Ongoing price cuts across domestic and export EV markets test per-vehicle profit."]]},{"red":false,"text":[["出海壁垒","关税和本地建厂都可能增加成本。"],["Overseas Tariffs & Expansion Hurdles","Export growth faces tariffs, local rules, and overseas ramp-up costs."]]},{"red":false,"text":[["研发速度","新技术更新快，投入少了可能丢订单。"],["R&D & Tech Pace","Keeping pace in smart driving and battery tech requires continuous heavy spending."]]}],
    receipt: [81,14,5],
    note: ["自产能节约采购成本，降价则会让出部分收益。","High-volume auto manufacturing keeps net margin single-digit amid aggressive pricing."],
    valuationLabel: ["关注海外增长", "Overseas growth"],
    view: ["市场主要按规模制造业定价，海外增长决定能否获得更多溢价。","Priced more like a scale manufacturer with growth optionality than a pure software multiple, fluctuating with EV margin and export news."],
    watch: [[["销量","每月新能源车销量和出口占比是否提高？"],["Monthly NEV Sales & Export Share","Watch total EV/hybrid sales and overseas exports; growing exports help diversify beyond price wars."]],[["单车收益","毛利率与每辆车赚的钱有没有同步改善？"],["Gross Margin & Per-Car Profit","Watch gross margin trends; holding margins amid price cuts shows cost-control strength."]]]
  },
  li: {
    ticker: "LI",
    name: ["理想汽车","Li Auto"],
    nickname: ["家用大车特调","Family-SUV House Blend"],
    tags: ["家庭 SUV · 爆款依赖","Extended-Range · Hit-Reliant"],
    takeaway: ["家用定位准，但同类新车一多单车利润承压","Sharp niche positioning; rising rivals pressure per-vehicle margins."],
    pitch: ["专注卖大空间家庭 SUV 赚钱，靠产品定位切中家用需求拉动销量。","It focuses on spacious family SUVs, winning households with targeted cabin features and range options."],
    parts: [
      {"label":["整车销售","Vehicle Sales"],"short":"Vehicles","percent":"95%+","weight":95,"copy":["全杯的主茶底。新车型能否按时交给家庭用户，决定积累的订单何时变成收入。","The dominant brew. Deliveries to families determine when orders for a new model turn into sales."]},
      {"label":["其他销售与服务","Other Sales & Services"],"short":"Services & other","percent":"<5%","weight":5,"copy":["交车后的续杯。路上的车越多，充电、配件和售后服务的潜在客户就越多。","A refill after delivery. Each car on the road adds a potential customer for charging, accessories and maintenance."]}
    ],
    risks: [{"red":true,"text":[["同类竞争","家庭 SUV 的选择越来越多，容易陷入价格战。"],["Intense Family/SUV EV Rivalry","Competing models and price promos challenge order momentum and vehicle gross margins."]]},{"red":false,"text":[["爆款依赖","主力车型换代不顺会留下销售空档。"],["Hit-Model Dependence","Results depend heavily on whether new family models and trims hit strong demand."]]},{"red":false,"text":[["新业务开支","智能驾驶和充电网络都要先花钱。"],["Smart-Driving & Charging Spend","Heavy R&D and charging network investments weigh on near-term cash flow."]]}],
    receipt: [80,15,5],
    note: ["车型组合和促销力度会影响每辆车能留下多少钱。","Auto pricing pressure and model mix shifts keep net margin in single digits."],
    valuationLabel: ["预期谨慎", "Cautious outlook"],
    view: ["相比新能源车热潮时的高位，市场对新车表现更谨慎。","Trades at a cautious multiple relative to high-growth tech and past peak EV multiples as investors weigh margin and volume pressure."],
    watch: [[["订单与交付","月度交付能否跟上新增订单？"],["Weekly/Monthly Deliveries & Order Momentum","Watch delivery pace and new-model demand; steady volume recovery supports scale."]],[["汽车毛利","促销和研发投入后还剩多少利润？"],["Vehicle Gross Margin & R&D Spend","Watch vehicle margins and operating expenses; margin stability is key to earnings recovery."]]]
  },
  nio: {
    ticker: "NIO",
    name: ["蔚来","NIO"],
    nickname: ["换电补能特调","Battery-Swap Signature"],
    tags: ["高端电车 · 换电网络","Premium EV · Swap Network"],
    takeaway: ["差异化体验有辨识度，但重投入期还没跨过盈亏线","Unique refill experience, still deep in heavy-investment burn."],
    pitch: ["卖高端电动车并提供几分钟换电服务，靠差异化补能体验留住车主。","It sells premium EVs backed by quick battery-swap stations, trading upfront network costs for loyalty."],
    parts: [
      {"label":["整车销售","Vehicle Sales"],"short":"Vehicles","percent":"85%+","weight":85,"copy":["主力茶底。交付量提高能摊薄制造成本，促销让利则可能抵消这部分好处。","The main brew. More deliveries spread manufacturing costs, but discounts can offset the gains."]},
      {"label":["其他销售与服务","Other Sales & Services"],"short":"Services & other","percent":"10–15%","weight":12.5,"copy":["可反复续杯的配料。换电、充电和售后服务能持续收费，站点要有足够多的车来用才能分摊成本。","A refillable layer. Swap stations and chargers earn fees but need enough visits to cover their costs."]}
    ],
    risks: [{"red":true,"text":[["持续亏损","现金消耗过快会增加融资压力。"],["Ongoing Losses & Cash Burn","High R&D and operating expenses keep net income in loss territory, making funding and efficiency crucial."]]},{"red":true,"text":[["同行竞争","车型增多可能逼迫公司让价。"],["Crowded EV Market","Fierce competition makes scaling profitable volume difficult."]]},{"red":false,"text":[["换电利用率","站点铺得快，使用次数未必跟得上。"],["Swap Network Cost vs. Value","Battery-swap stations differentiate the brand but require substantial capital and utilization."]]}],
    receipt: [90,35,-25],
    note: ["制造、研发和换电投入合计超过收入，差额就是亏损。","Heavy R&D, swap-station buildouts, and vehicle costs leave bottom-line profitability negative."],
    valuationLabel: ["关注减亏", "Loss reduction"],
    view: ["亏损期没有可用的盈利回本年数，市场更关注收入和减亏进度。","Because bottom-line profits are negative, valuation leans on sales/turnaround hopes rather than earnings payback, sitting far below past hype peaks."],
    watch: [[["整车经营","交付量和车辆毛利率能否同时上升？"],["Total Deliveries & Vehicle Margin","Watch monthly deliveries and gross margin; higher volume and better margins are needed to narrow losses."]],[["现金储备","运营开支降了多少，现金还能支撑多久？"],["Operating Expenses & Cash Position","Watch R&D/SG&A discipline and cash runway; cost control is vital for sentiment."]]]
  },
  rivn: {
    ticker: "RIVN",
    name: ["Rivian","Rivian"],
    nickname: ["越野电车特饮","Off-Road EV Special"],
    tags: ["电动皮卡 · 现金消耗大","Electric Trucks · Cash Burn"],
    takeaway: ["调性鲜明好记，但销量没爬起来前烧钱压力大","Strong brand identity; survival hinges on scaling factory output."],
    pitch: ["靠卖户外定位的电动皮卡和 SUV 收钱，核心在于提量摊薄工厂开销。","It sells adventure-focused electric trucks and SUVs, racing to lift volume and spread fixed plant costs."],
    parts: [
      {"label":["整车与监管积分","Vehicle Sales & Regulatory Credits"],"short":"Vehicles & credits","percent":"90%+","weight":90,"copy":["两味混合的茶底。除了交付皮卡和货车，公司还能向需要达标的车企出售监管积分。","A blended base. Alongside trucks and vans, Rivian sells credits to automakers that need them for compliance."]},
      {"label":["软件、服务及其他","Software, Services & Other"],"short":"Software & more","percent":"<10%","weight":10,"copy":["试调的小料。车队维护和充电带来后续收入，软件合作能否扩大还看项目落地。","An experimental topping. Fleet service and charging bring repeat business, while software partnerships depend on project delivery."]}
    ],
    risks: [{"red":true,"text":[["现金消耗","持续亏损会缩短现金可用时间。"],["Continued Net Losses & Cash Burn","High fixed manufacturing and R&D costs keep losses heavy until volume scales much higher."]]},{"red":false,"text":[["新车量产","工厂改造延期可能推迟交付。"],["Execution on Next-Gen Models","Hitting cost and timeline targets on newer, more affordable models is critical."]]},{"red":false,"text":[["需求波动","利率和购车预算影响高价车型订单。"],["EV Demand & Macro Sensitivity","Higher rates or softer EV demand can slow order growth."]]}],
    receipt: [95,50,-45],
    note: ["生产和运营支出超过销售收入，扩大产量还需控制成本。","Scaling manufacturing and R&D against modest current volume keeps bottom-line results in loss."],
    valuationLabel: ["关注减亏", "Loss reduction"],
    view: ["市场热度低于上市初期，尚未盈利时要看何时能减少亏损。","Trades well below early-IPO hype levels as the market prices execution risk and path to profitability rather than near-term earnings."],
    watch: [[["产量与交付","本季交车数能否支持全年生产计划？"],["Quarterly Deliveries & Production Guidance","Watch unit deliveries and output targets; steady scaling helps spread fixed costs."]],[["毛利与现金","单车成本和现金消耗是否同步下降？"],["Gross Profit Path & Cash Burn","Watch gross margin progress and free cash flow burn; reducing cash drain is key."]]]
  },
  nflx: {
    ticker: "NFLX",
    name: ["奈飞","Netflix"],
    nickname: ["追剧气泡饮","Binge-Watch Subscription Fizz"],
    tags: ["会员续费 · 广告变现","Member Retention · Ad Tier"],
    takeaway: ["留存稳能撑底，但没新剧就容易流失","Low churn holds the floor, but content spend never stops."],
    pitch: ["靠观众每月续费和商家投广告赚钱，不断投入新内容留住观看时间。","It collects monthly fees and ad dollars from viewers, constantly funding new shows to keep them watching."],
    parts: [
      {"label":["会员月费","Monthly Memberships"],"short":"Memberships","percent":"85%+","weight":85,"copy":["每月续杯的茶底。一部剧可以给全球会员看，热门剧完结后观众还愿意续订，制作费才更容易摊薄。","A monthly refill. A series reaches viewers worldwide. Keeping them after the finale spreads production costs over more months."]},
      {"label":["广告及其他","Advertising & Other"],"short":"Ads & other","percent":"10–15%","weight":12.5,"copy":["新加的气泡。选择含广告套餐的观众交月费，广告主也为接触这些观众付钱。","A new splash of fizz. Ad-tier viewers pay a monthly fee and advertisers pay to reach them."]}
    ],
    risks: [{"red":true,"text":[["内容开支","剧集反响不好，制作成本也已经花出去了。"],["Relentless Content Spending","Keeping viewers hooked requires continuous hits and heavy ongoing content outlays."]]},{"red":false,"text":[["注意力竞争","短视频和其他平台在争夺观看时间。"],["Attention & Streaming Rivals","YouTube, short video, and rival streamers compete fiercely for every hour of screen time."]]},{"red":false,"text":[["涨价上限","月费提高可能让更多用户退订。"],["Price-Hike Ceiling","Pushing subscription prices higher tests subscriber tolerance and churn."]]}],
    receipt: [53,22,25],
    note: ["同一部作品覆盖的付费观众越多，成本越容易摊薄。","Rising scale and pricing have lifted net profit retention substantially from earlier years."],
    valuationLabel: ["关注盈利改善", "Profit growth"],
    view: ["盈利改善支撑定价，市场也在衡量未来内容投入。","After major valuation swings over past years, pricing now reflects stronger profitability weighed against content and competition risks."],
    watch: [[["用户与广告","会员增长和广告收入是否彼此带动？"],["Membership Growth & Ad Revenue","Watch paid member additions and ad-tier traction; steady growth supports top-line expansion."]],[["投入回报","内容预算增加后营业利润率能否维持？"],["Operating Margin & Content Spend","Watch operating margin guidance and content cash flow; margin durability underpins the model."]]]
  },
  dis: {
    ticker: "DIS",
    name: ["迪士尼","Disney"],
    nickname: ["IP 乐园全家福","IP & Park Sampler"],
    tags: ["主题乐园 · 经典 IP","Theme Parks · Franchise IP"],
    takeaway: ["线下乐园能扛利润，但影视内容砸钱周期长","Parks carry the profit load; studios demand heavy upfront spend."],
    pitch: ["把同一个 IP 拆成电影、流媒体和乐园，靠门票与周边反复变现。","It turns one franchise into movies, streams, and park rides, monetizing fans via tickets and merch."],
    period: "FY2026",
    parts: [
      {"label":["娱乐","Entertainment"],"short":"Entertainment","weight":44.9,"copy":["一茶多泡的底味。一部作品可以先卖电影票，再带动流媒体订阅，还能授权电视台播放。","A base steeped several times. A film can sell tickets, attract streaming subscribers and earn TV licensing fees."]},
      {"label":["乐园与体验","Experiences"],"short":"Experiences","weight":38.7,"copy":["厚实的奶盖。游客除了买门票，也会付住宿、餐饮和纪念品的钱，邮轮还带来船票收入。","A thick cream cap. Park guests pay for rooms, food and souvenirs as well as tickets. Cruises add fares."]},
      {"label":["体育","Sports"],"short":"Sports","weight":16.4,"copy":["限时供应的特调。ESPN 靠转播吸引订户和广告主，买下赛事版权也要先花一大笔钱。","A limited-time blend. Live games attract ESPN subscribers and advertisers but require expensive rights deals."]}
    ],
    risks: [{"red":true,"text":[["重投入","拍片和扩建乐园往往要提前多年花钱。"],["Heavy CapEx & Content Costs","Expanding parks/cruises and funding hits requires huge ongoing capital and content cash."]]},{"red":true,"text":[["电视转型","传统电视订户减少，体育版权却越来越贵。"],["Linear TV & Sports Rights Pressure","Traditional TV cord-cutting and rising sports rights costs weigh on legacy media economics."]]},{"red":false,"text":[["出游波动","家庭预算和电影票房都会起伏。"],["Consumer Travel & Box-Office Swings","Discretionary park spending and hit-or-miss releases create periodic swings."]]}],
    receipt: [62,28.3,9.7],
    costLabel: "服务及产品成本|Services & products",
    note: ["乐园贡献利润，内容制作和版权采购也消耗资金。","Heavy content costs, sports rights, and park operations keep net margin moderate."],
    valuationLabel: ["关注业务转型", "Business transition"],
    view: ["乐园和流媒体盈利改善，与传统电视下滑及投入压力相抵。","Reflects streaming profit progress and strong parks balanced against media headwinds and heavy CapEx relative to its own history."],
    watch: [[["乐园表现","收入和营业利润是否同步增长？"],["Experiences Revenue & Operating Income","Watch theme-park/cruise demand and profits; parks remain a key cash and profit anchor."]],[["流媒体表现","扭亏后是否带来更多自由现金流？"],["Streaming Profitability & Free Cash Flow","Watch direct-to-consumer profit trends and free cash flow generation."]]]
  },
  spot: {
    ticker: "SPOT",
    name: ["Spotify","Spotify"],
    nickname: ["听歌气泡饮","Audio Stream Fizz"],
    tags: ["付费订阅 · 版权成本高","Paid Subs · Label Royalties"],
    takeaway: ["双线收钱顺，但上游版权分成压着毛利","Dual revenue flows smoothly, yet music labels cap gross margins."],
    pitch: ["让用户选听广告或付会员费两头收钱，再将大头收入分给音乐版权方。","It lets listeners pick free ads or paid plans, then passes a large share of revenue back to rights holders."],
    parts: [
      {"label":["付费订阅","Premium Subscriptions"],"short":"Premium Subscriptions","percent":"88%","weight":88,"copy":["月月续杯的主茶。用户为免广告和离线收听付费，平台还要把一部分钱分给版权方。","A monthly refill. Listeners pay for offline and ad-free audio. Rights holders take a share of the proceeds."]},
      {"label":["广告支持","Ad-Supported"],"short":"Ad-Supported","percent":"12%","weight":12,"copy":["免费的试饮杯。免费用户收听时带来广告收入，其中一部分人以后会升级为会员。","A free tasting cup. Free listeners generate ad sales and some later upgrade to paid plans."]}
    ],
    risks: [{"red":true,"text":[["版权成本","唱片公司分成提高会压低毛利。"],["Label Royalty & Licensing Costs","Record labels hold strong bargaining power, limiting how much of every dollar stays as profit."]]},{"red":false,"text":[["竞争加剧","其他音乐平台和 AI 音频争夺收听时间。"],["Audio & AI Competition","Apple, YouTube, and new AI audio tools compete for listener time and subscriptions."]]},{"red":false,"text":[["提价流失","会员涨价可能加快退订。"],["Price Hike & Churn Risk","Raising subscription prices helps margins but risks slowing subscriber adds or raising churn."]]}],
    receipt: [69,21,10],
    note: ["版权分成占去大笔收入，提价效果取决于用户留存。","Music licensing/royalty costs keep gross and net margins tighter than typical software subscriptions."],
    valuationLabel: ["盈利改善溢价", "Profit growth premium"],
    view: ["用户规模和盈利改善带来高于大盘的溢价。","Market rewards improved profitability and user scale, placing valuation above broad averages and near the upper half of its recent history."],
    watch: [[["用户转化","月活跃用户和付费会员各增长多少？"],["Monthly Active Users & Paid Subscribers","Watch user and subscriber additions; steady net adds confirm global streaming demand."]],[["利润变化","毛利率改善有没有转化为营业利润？"],["Gross Margin & Operating Profit","Watch gross margin expansion and operating income; margin gains show pricing power sticking."]]]
  },
  baba: {
    ticker: "BABA",
    name: ["阿里巴巴","Alibaba"],
    nickname: ["电商生态全家福","E-Com & Cloud Mix"],
    tags: ["电商平台 · 云计算","Marketplace · Cloud Pivot"],
    takeaway: ["国内基本盘稳，但国内外抢单竞争都很激烈","Broad domestic base facing fierce rivals at home and abroad."],
    pitch: ["靠电商平台向商家收推广和服务费，并出租云服务器打造第二曲线。","It charges merchants promo and service fees on its marketplaces while renting cloud capacity to firms."],
    parts: [
      {"label":["淘宝天猫与核心电商","Taobao & Tmall / Core Commerce"],"short":"Core commerce","percent":"45%+","weight":45,"copy":["老牌浓茶底。商家为推广和交易服务付费，成交越活跃，投放意愿通常也越强。","The classic base. Merchants pay for promotions and transaction services. Strong sales can encourage more ad spending."]},
      {"label":["云智能","Cloud Intelligence"],"short":"Cloud","percent":"12–15%","weight":13.5,"copy":["加浓的第二层。企业租用算力训练模型、运行应用，真正用掉多少资源决定账单。","A strengthening layer. Customers rent computing power to train models and run apps, paying according to usage."]},
      {"label":["国际及其他商业","International & Other Commerce"],"short":"Global & other","percent":"40%","weight":40,"copy":["跨地区混合小料。海外购物和物流服务带来订单，跨境配送和拉新也会增加费用。","A regional mix. International retail and logistics bring orders but require shipping and customer acquisition spending."]}
    ],
    risks: [{"red":true,"text":[["国内竞争","补贴和低价竞争会影响平台收费。"],["Fierce Domestic E-Commerce Rivals","Competing platforms pressure merchant take-rates, user retention, and marketing spend."]]},{"red":true,"text":[["消费环境","需求和市场情绪偏弱会压低定价。"],["Macro & Sentiment Headwinds","Domestic consumption pace and cross-border/regulatory headlines heavily influence valuation."]]},{"red":false,"text":[["新业务投入","海外扩张和 AI 设备占用资金。"],["International & AI Investment Drag","Expanding overseas commerce and AI cloud requires sustained spending before full payback."]]}],
    receipt: [60,28,12],
    note: ["核心电商的利润要覆盖物流和新业务投入。","Intense price/merchant competition and growth investments keep net margin below earlier peak years."],
    valuationLabel: ["预期谨慎", "Cautious outlook"],
    view: ["相比美国科技公司和自身高位，价格反映了更谨慎的增长预期。","Trades at a discounted multiple versus U.S. tech benchmarks and below its historical highs as the market prices competitive and macro caution."],
    watch: [[["电商与云","核心交易收入和 AI 云需求是否增长？"],["Core Commerce Growth & Cloud AI Demand","Watch customer management/commerce momentum and cloud growth; stabilizing core share is key."]],[["回报能力","营业利润率和回购规模怎样变化？"],["Operating Margin & Buybacks/Cash Return","Watch profit margins and shareholder returns; disciplined spending supports sentiment."]]]
  },
  pdd: {
    ticker: "PDD",
    name: ["拼多多","PDD Holdings"],
    nickname: ["低价气泡饮","Ultra-Value Group Fizz"],
    tags: ["商家推广 · 跨境生意","Merchant Ads · Cross-Border"],
    takeaway: ["国内效率高，但出海受贸易规则变动影响大","Peak domestic efficiency; overseas growth tracks shifting trade rules."],
    pitch: ["靠低价拼团吸引海量买家，再向商家收推广费和交易服务费。","It pulls bargain hunters with group-buy pricing and earns revenue from merchant ads and transaction fees."],
    parts: [
      {"label":["在线营销与交易服务","Online Marketing & Transaction Services"],"short":"Platform services","percent":"90%+","weight":90,"copy":["浓缩的平台茶底。商家为曝光和成交服务付费，平台记的是服务费，整笔货款归商家结算。","A concentrated base. Merchants pay to reach shoppers and process sales. Platform fees are only part of the order value."]},
      {"label":["商品销售","Merchandise Sales"],"short":"Direct sales","percent":"<10%","weight":10,"copy":["少量现调配料。自营商品按售价入账，公司也要负担进货和库存成本。","A small house-made topping. Direct sales include the full selling price and carry inventory costs."]}
    ],
    risks: [{"red":true,"text":[["平台竞争","争夺低价用户需要持续补贴。"],["Aggressive E-Commerce Competition","Heavy subsidies, promos, and rival platforms can compress growth and margins quickly."]]},{"red":true,"text":[["贸易政策","关税和跨境包裹规则会改变履约成本。"],["Cross-Border Trade & Tariff Shifts","Global e-commerce faces shifting customs, tariff, and compliance rules across markets."]]},{"red":false,"text":[["商家扶持","降低收费或增加补贴会减少当期利润。"],["Merchant Support & Reinvestment","Supporting merchants and defending share can raise costs and slow near-term profit growth."]]}],
    receipt: [38,37,25],
    note: ["平台服务能留下利润，促销和海外拓展也会消耗利润。","An asset-light marketplace model has supported strong profit retention, though merchant subsidies and competition can shift margins."],
    valuationLabel: ["估值折价", "Valuation discount"],
    view: ["相对大盘和过去高位，估值折价反映了竞争与跨境风险。","Trades at a low earnings multiple relative to market payback norms and past highs as investors price competition and trade uncertainty."],
    watch: [[["收入动能","商家投入和海外订单能否带动收入？"],["Revenue Growth & Merchant/Global Momentum","Watch top-line growth and international/domestic resilience; slowing growth quickly shifts sentiment."]],[["现金与利润","增加补贴后，营业利润率和现金储备怎样变化？"],["Operating Margin & Cash Reserves","Watch operating margins and cash deployment; margin swings show competitive intensity."]]]
  },
  visa: {
    ticker: "V",
    name: ["Visa","Visa"],
    nickname: ["刷卡过路费招牌","Toll-Road House Special"],
    tags: ["支付网络 · 轻资产","Card Rails · Asset-Light"],
    takeaway: ["不扛放贷坏账，但消费降温或费率监管会卡上限","Carries no loan default risk; faces spending and fee-cap limits."],
    pitch: ["帮银行与商家传递刷卡信息并收服务费，大家刷得越多它抽得越多。","It routes card payment data between banks and merchants, taking a small fee every time someone swipes."],
    parts: [
      {"label":["数据处理与服务","Data Processing & Service"],"short":"Processing & service","percent":"70%+","weight":70,"copy":["每笔都添一点的茶底。银行等机构为接入支付网络和处理交易付费，交易笔数和金额都会影响收入。","A drop per payment. Banks pay to access the network and process transactions. Both payment volume and transaction count matter."]},
      {"label":["跨境交易","International Transactions"],"short":"Cross-border","percent":"25–30%","weight":27.5,"copy":["跨境消费的加料。用本国银行卡在海外购物，可能产生跨境处理和换汇服务费。","An overseas extra. Using a domestic card abroad can generate cross-border processing and currency conversion fees."]},
      {"label":["其他收入","Other Revenue"],"short":"Other","percent":"5%","weight":5,"copy":["配套的小料。银行和商家会购买反欺诈、身份验证和数据分析服务，客户激励会抵减收入。","Supporting toppings. Banks buy fraud detection and analytics services. Client incentives reduce reported revenue."]}
    ],
    risks: [{"red":true,"text":[["消费放缓","购物和出境旅行减少会拖累手续费。"],["Consumer & Cross-Border Slowdowns","Weaker consumer spending or softer cross-border travel directly slows payment volume growth."]]},{"red":false,"text":[["替代渠道","实时转账和费率监管都可能影响收费。"],["Alternative Rails & Fee Rules","Real-time payments, digital wallets, and interchange/regulatory rules pose long-term fee pressure."]]},{"red":false,"text":[["规模成熟","交易基数大，维持高速增长越来越难。"],["Mature Scale Pace","Massive global card penetration naturally moderates top-line growth rates."]]}],
    receipt: [20,30,50],
    note: ["同一张网络能处理更多交易，新增一笔的成本较低。","An asset-light network model without loan-book credit risk produces standout profit retention."],
    valuationLabel: ["稳定溢价", "Stability premium"],
    view: ["稳定现金流带来溢价，整体接近自身常见估值区间。","Trades at a steady quality premium near its historical range, reflecting durable cash flow rather than explosive growth."],
    watch: [[["交易增长","支付总额与跨境交易额谁增长更快？"],["Payments Volume & Cross-Border Volume","Watch total swipe volume and cross-border growth; cross-border strength supports higher-margin fees."]],[["收费能力","新规落地后营业利润率是否稳定？"],["Operating Margin & Regulatory Updates","Watch margin stability and payment fee/regulatory headlines."]]]
  },
  pypl: {
    ticker: "PYPL",
    name: ["PayPal","PayPal"],
    nickname: ["数字钱包搅动饮","Digital Wallet Shaker"],
    tags: ["交易抽成 · 竞争激烈","Checkout Take Rate · Fierce Rivals"],
    takeaway: ["结账盘子成熟，但正被新钱包分流抢份额","Mature checkout button under pressure from newer phone wallets."],
    pitch: ["在网上替商家完成结账收款，并从每笔交易中抽取一笔手续费。","It processes online checkouts for merchants and takes a transaction fee on every payment it completes."],
    parts: [
      {"label":["交易收入","Transaction Revenues"],"short":"Transactions","percent":"90%+","weight":90,"copy":["结账时加的茶底。商家接受线上付款时支付手续费，不同结账方式的费率各不相同。","The checkout base. Merchants pay fees to accept online payments. Rates vary by checkout method."]},
      {"label":["增值及其他服务","Value Added & Other"],"short":"Other services","percent":"<10%","weight":10,"copy":["钱包里的小料。商家服务费、信贷和利息收入受借款需求与利率影响。","Wallet extras. Merchant services, credit and interest income respond to borrowing demand and rates."]}
    ],
    risks: [{"red":true,"text":[["结账竞争","手机钱包和其他支付按钮会分流用户。"],["Wallet & Checkout Competition","Big-tech wallets and rival checkout buttons pressure branded checkout share and take-rates."]]},{"red":false,"text":[["费率压力","低费率业务占比提高可能摊薄利润。"],["Take-Rate & Mix Pressure","Mix shifts toward lower-margin processing can weigh on gross margin if not offset by value-add fees."]]},{"red":false,"text":[["转型进度","产品改版需要转化成实际支付次数。"],["Execution & Turnaround Pace","Re-accelerating branded checkout growth takes consistent product execution."]]}],
    receipt: [58,28,14],
    note: ["处理付款要付通道费用，交易金额增长未必等于利润增长。","Transaction costs and competition keep net margin well below pure network tollbooths."],
    valuationLabel: ["关注复苏", "Recovery watch"],
    view: ["估值低于过去高点，市场仍在等核心结账业务恢复。","Trades at a modest multiple well below past peak valuations and typical high-multiple fintech peers while proving a turnaround."],
    watch: [[["支付规模","总支付额和自有品牌结账量是否同步增长？"],["Total Payment Volume & Branded Checkout","Watch payment volume and branded checkout growth; healthier branded share supports margins."]],[["盈利质量","交易利润和自由现金流有没有改善？"],["Transaction Margin & Free Cash Flow","Watch transaction margin dollars and free cash flow generation."]]]
  },
  coin: {
    ticker: "COIN",
    name: ["Coinbase","Coinbase"],
    nickname: ["牛熊气泡水","Cycle-Sparkling Water"],
    tags: ["手续费 · 强周期","Trading Fees · High Beta"],
    takeaway: ["牛市赚得快，但行情一冷清收入掉得也快","Huge torque in bull runs; revenue shrinks fast when volume cools."],
    pitch: ["帮用户买卖和保管加密资产，行情越火热收到的交易手续费越多。","It lets users buy, sell, and store crypto, earning hefty fees when trading heats up and less in lulls."],
    parts: [
      {"label":["交易收入","Transaction Revenue"],"short":"Trading","percent":"60%+","weight":60,"copy":["随行情冒泡的茶底。个人和机构买卖加密资产时交手续费，交易清淡时这笔收入也会降温。","A base that fizzes with trading. Retail and institutional users pay fees on trades, so quiet markets bring in less."]},
      {"label":["订阅与服务","Subscription & Services"],"short":"Subscriptions & services","percent":"30–40%","weight":35,"copy":["另一层缓冲奶盖。托管、质押和稳定币相关收入受资产规模和利率影响。","A cushioning cream cap. Custody, staking and stablecoin income vary with assets on the platform and interest rates."]}
    ],
    risks: [{"red":true,"text":[["市场周期","行情转冷时交易量和手续费可能一起下滑。"],["Crypto Market Boom-Bust Cycles","Trading volumes and asset prices swing sharply with crypto cycles, making earnings unpredictable."]]},{"red":true,"text":[["监管变化","新规则会影响可提供的产品和服务。"],["Crypto Regulation & Policy Shifts","Evolving global crypto rules and compliance costs can reshape products and fees."]]},{"red":false,"text":[["费率竞争","其他交易所降费会削弱定价能力。"],["Fee & Exchange Competition","Rivals and fee pressure test trading take-rates over time."]]}],
    receipt: [15,65,20],
    note: ["交易活跃时固定成本更容易摊薄，冷清时则相反。","High operating leverage means profits expand fast in strong crypto quarters and shrink fast when volume cools."],
    valuationLabel: ["周期敏感", "Cycle-sensitive"],
    view: ["利润随行情波动，景气高点的低倍数容易让价格显得便宜。","Valuation swings widely with crypto cycles and underlying earnings; cyclical profits mean low P/E at peaks and high P/E in troughs."],
    watch: [[["收入结构","交易量走弱时，订阅和服务能否弥补缺口？"],["Trading Volume & Subscription/Services Revenue","Watch transaction volume alongside recurring subscription/service income; service growth helps cushion cycle dips."]],[["政策与情绪","监管变化后，客户资金和交易热度如何变化？"],["Regulatory & Market Sentiment","Watch crypto policy developments and overall market activity."]]]
  },
  brkb: {
    ticker: "BRK.B",
    name: ["伯克希尔·哈撒韦","Berkshire Hathaway"],
    nickname: ["保费底料桶","Premium Float Jug"],
    tags: ["多元实业 · 长期投资","Diverse Ops · Long-Term Capital"],
    takeaway: ["多业务分散抗跌，适合做稳健对照但难暴涨","Built to stay resilient across cycles—a classic defensive benchmark."],
    pitch: ["把收来暂未赔付的保费拿去投资，同时靠铁路、能源与制造实业赚钱。","It invests collected insurance premiums before claims come due while running rail, energy, and factory arms."],
    period: "FY2025",
    parts: [
      {"label":["商品与服务","Goods & services"],"short":"Goods & services","weight":53.7,"copy":["多种原料拼成的大杯。工业零件、消费品和零售门店面向不同客户，需求周期也不完全同步。","A large mixed pour. Industrial parts, consumer products and stores serve different buyers whose spending cycles can diverge."]},
      {"label":["保险保费","Insurance premiums"],"short":"Insurance premiums","copy":["先泡好的茶底。保险公司先收保费再赔款，赔付成本决定承保业务能否赚钱。","A brew made in advance. Insurers collect premiums before paying claims. Claim costs affect underwriting profit."],"weight":23.9},
      {"label":["铁路、能源与公用事业","Railroad, Energy & Utilities"],"short":"Rail & utilities","weight":13.4,"copy":["厚实的第二层。BNSF 按货运服务收费，能源公司供电收款，轨道和电网都需要持续维护。","A substantial second layer. BNSF collects freight charges and utilities sell power. Tracks and grids need ongoing investment."]},
      {"label":["投资收入","Investment income"],"short":"Investment income","copy":["慢慢浸出的茶香。持有债券和股票会收到利息和股息，和市场价格涨跌要分开看。","A slow infusion. Bonds pay interest and shares can pay dividends, separately from changes in market prices."],"weight":6.3},
      {"label":["租赁","Leasing"],"short":"Leasing","copy":["续杯的小料。客户租用设备，租期和使用率影响租金收入。","A refill. Customers rent equipment, so utilization and contract length affect rental revenue."],"weight":2.7}
    ],
    risks: [{"red":true,"text":[["承保与周期","巨灾赔付和货运需求下降都会影响利润。"],["Insurance & Cyclical Exposure","Catastrophes, softer insurance pricing, or slower rail/industrial activity can dent operating profit."]]},{"red":false,"text":[["资金配置","现金规模大，找到合适项目和顺利交班都很重要。"],["Huge Cash Deployment & Succession","Putting a massive cash reserve to work at attractive returns—and sustaining culture across leadership transitions—are long-term watchpoints."]]},{"red":false,"text":[["账面波动","持股涨跌会让净利润偏离主营表现。"],["Market Mark-to-Market Noise","Accounting swings on stock holdings can make quarterly net income look erratic."]]}],
    receipt: [43.1,38.9,18],
    costLabel: "商品及服务成本|Goods & services",
    note: ["投资市值变化会影响净利润，判断实业表现还要看经营利润。","Operating profit and cash flow tell the real story better than headline net income, which swings with equity mark-to-market moves."],
    valuationLabel: ["关注经营利润", "Operating earnings"],
    view: ["可结合自身历史市净率和经营利润衡量定价，单季净利润容易失真。","Trades around its historical book/operating-earnings range as a defensive anchor rather than a high-multiple growth stock."],
    watch: [[["保险与现金","承保是否盈利，现金储备怎样变化？"],["Insurance Underwriting & Cash Pile","Watch insurance combined ratio/underwriting profit and cash/T-bill levels; disciplined underwriting anchors resilience."]],[["实业经营","铁路、能源和制造业务的经营利润是否改善？"],["Rail, Energy & Operating Earnings","Watch operating earnings across rail, energy, and industrial units for real economic health."]]]
  },
  unh: {
      "ticker": "UNH",
      "nickname": [
          "养生草本汤",
          "Herbal Care Tonic"
      ],
      "tags": [
          "医疗保险 · 赔付敏感",
          "Health Insurance · MCR-Sensitive"
      ],
      "takeaway": [
          "刚需客群极大，但看病赔付一高就直接咬利润",
          "Massive essential demand; medical payout ratios bite straight into profit."
      ],
      "name": [
          "联合健康",
          "UnitedHealth"
      ],
      "pitch": [
          "一边向参保人收保费，一边提供看病配药服务，靠控费能力赚差价。",
          "It collects premiums while delivering care and pharmacy services, keeping whatever sits below medical costs."
      ],
      "legacy": {
          "name": "联合健康|UnitedHealth",
          "nickname": [
              "养生草本汤",
              "Herbal Care Tonic"
          ],
          "tags": [
              "医疗保险 · 赔付敏感",
              "Health Insurance · MCR-Sensitive"
          ],
          "takeaway": [
              "刚需客群极大，但看病赔付一高就直接咬利润",
              "Massive essential demand; medical payout ratios bite straight into profit."
          ],
          "title": "医疗巨无霸杯 · 赔付率定生死|Medical costs",
          "intro": "一边向参保人收保费，一边提供看病配药服务，靠控费能力赚差价。|It collects premiums while delivering care and pharmacy services, keeping whatever sits below medical costs.",
          "recipe": "保费、产品销售、医疗服务、投资及其他|Premiums、Products、Services、Investments & other",
          "shares": [
              79,
              12,
              8,
              1
          ],
          "period": "FY2025",
          "revenue": 447.567,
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
          "view": "经历此前医疗成本与政策扰动带来的估值波动后，当前估值取决于“赔付率控制 + 盈利修复兑现”是否符合预期。|Small changes in claims can erase much of the margin. Compare premium increases with medical spending.",
          "watch": "医疗赔付率（MCR）与参保人数变化/Optum 各板块利润修复与全年盈利指引|Track medical costs and membership./Check Optum profits and guidance.",
          "ticker": "UNH"
      }
  },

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
    "note": "每 100 美元收入对应约 915.3 美元 GAAP 净亏损。点阵显示总净支出的构成。亏损包含金融工具公允价值变动。|Every $100 of revenue came with about $915.3 of GAAP net loss. The 100-dot grid shows what the total net spending was made of. The loss includes changes in the fair value of financial instruments.",
    "red": 2,
    "risks": "尚未实现稳定盈利，且背负长期巨额算力承诺，商业化变现速度必须跟上支出/大模型技术迭代极快、竞争惨烈，护城河仍在动态验证中/刚上市不久，高成长预期下的股价波动会非常剧烈|Long compute contracts consume cash./New models can displace Claude./Growth expectations amplify price swings.",
    "price": "前沿 AI · 收入能追上算力支出吗？|Frontier AI · Can sales catch up with compute bills?",
    "view": "市场对增长的预期很高，不能用传统成熟公司“多少年回本”去硬套，更多是市场在给未来几年营收爆发与 AI 格局定调。|With negative earnings, compare recurring sales with compute commitments and the cost of each model request.",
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
    "note": "2025 年每 100 美元收入对应约 26.4 美元合并净亏损。点阵显示总净支出的构成。合并净亏损与卫星连接分部的营业利润是不同口径。|In 2025, every $100 of revenue came with about $26.4 of combined net loss. The 100-dot grid shows what the total net spending was made of. The combined net loss and the Connectivity segment's operating profit are measured differently.",
    "red": 2,
    "risks": "资本开支极其庞大，重资产扩张节奏一旦放缓或遇阻，现金流与预期都会受影响/发射任务进度、技术路线与卫星、太空监管存在工程与政策不确定性/市场给予的远期成长预期较高，波动幅度大|Satellite deployment requires cash./Launch delays disrupt service./High expectations leave little room for setbacks.",
    "price": "航天与 AI · 星链能养活新业务吗？|Space & AI · Can Starlink fund expansion?",
    "view": "属于高预期赛道，对比自身上市后交易区间与大盘均值，判断估值时重点看星链现金流造血与新业务商业化进度。|Compare cash from Starlink subscriptions with launches, new satellites and AI infrastructure.",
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

};
for(const [key,entry] of Object.entries(menu29)){
  brews[key]=entry.legacy ? {...entry.legacy} : {
    ticker:entry.ticker, name:entry.name.join('|'),
    shares:entry.parts.map(part=>part.weight),
    pearls:({msft:4,googl:4,amzn:4,meta:4,brkb:2,mcd:2,nke:1,dis:3})[key]
  };
}

const brewColors=['#BDB4D0','#DCC59C','#B5C0C9','#D99AA0','#B89C84'];
const recipeColors=['tea','foam','top','extra','finish'].map((key,i)=>`var(--${key},${brewColors[i]})`);
function brewBands(id){
  const {shares}=brews[id];
  const total=shares.reduce((a,b)=>a+b,0);
  return shares.map(value=>value*100/total);
}

// The menu, recipe dialog and comparison all use these rows in bottom-to-top order.
// A range describes the label. Its representative weight is only for drawing.
function brewFinancials(id,en){
  const card=brews[id], entry=menu29[id]?.legacy ? null : menu29[id];
  const lang=Number(en), translate=s=>s.split('|')[lang];
  const period=entry?.period||card.period;
  const labels=entry?entry.parts.map(p=>p.label[lang]):translate(card.recipe).split('、');
  const bands=brewBands(id);
  const pie=labels.map((label,i)=>{
    const part=entry?.parts[i];
    const percent=part?.percent??(card.shares[i]+'%');
    const display=percent.startsWith('<')&&!en?'低于 '+percent.slice(1):percent;
    return [label,bands[i],display];
  });
  const per100Labels=entry?[translate(entry.costLabel||'营业成本|Cost of sales'),translate('开支与税费等|Other costs & tax')]:card.labels.map(translate);
  return {
    pie,period,per100Labels,per100:entry?.receipt??card.receipt,
    pieTitle:period?period+translate(' · 营收占比（约数）| · Revenue mix (rounded)'):translate('营收占比估算，层厚为示意|Estimated revenue mix. Layer sizes are approximate.'),
    per100Note:entry?entry.note[lang]:translate(card.note)
  };
}

// A loss is a separate result, not a third slice of total spending.
function receiptCounts([cost,expenses,profit]){
  const first=Math.round(profit<0?100*cost/(cost+expenses):cost);
  const second=profit<0?100:Math.round(cost+expenses);
  return [first,second-first,100-second];
}

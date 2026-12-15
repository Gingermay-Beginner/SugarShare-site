// Each row pairs a risk preview with a hypothetical alert. Chinese first, then English.
const brewPreviews = {
  nvda: [
    ['谁在分走英伟达的订单？','谷歌 TPU 和亚马逊 Trainium','看自研芯片能否从内部使用，扩展到更多外部客户的大规模训练任务。','毛利率低于预期','假设英伟达本季毛利率为 73%，低于此前预计的 74%–75%。','每卖 100 美元，毛利就比预期下限少 1 美元。接下来要看，是生产成本涨了，还是芯片卖价降了。'],
    ['Who could win orders?','Google TPU and Amazon Trainium','Watch whether customers outside Google and Amazon start using these chips for large training runs.','Gross margin below guidance','Suppose NVIDIA reports a 73% gross margin after forecasting 74%–75%.','For every $100 in sales, NVIDIA would earn $1 less in gross profit than the low end of its forecast. Check whether production costs rose or selling prices fell.']
  ],
  aapl: [
    ['换机潮能持续多久？','先看旧机折抵力度','如果要用更高的折抵价才能让用户换机，就要看多卖出的手机能否补回优惠成本。','服务收入增长放缓','假设服务收入同比增速从 15% 降到 9%。','服务收入仍在增长。再看是付费用户增加得慢了，还是每人平均花得少了。'],
    ['Will iPhone upgrades last?','Check trade-in offers','If it takes bigger trade-in credits to persuade people to upgrade, can extra sales cover the cost?','Services growth slows','Suppose annual growth in services revenue slips from 15% to 9%.','Sales are still rising. Check whether fewer people are joining or spending per customer has fallen.']
  ],
  sbux: [
    ['新店会分走老店的顾客吗？','看附近老店的订单','如果新店排长队，附近老店却少卖了同样多的咖啡，这个街区的生意可能没变大。','客单价涨，订单减少','假设同店平均每单多卖 3%，订单数却同比少了 5%。','单价上涨没能抵消订单流失。留意常客是否减少了到店次数。'],
    ['Are new stores stealing sales?','Check nearby cafés','If a busy new café takes as many orders as nearby stores lose, total neighborhood sales may barely change.','Bigger tickets, fewer orders','Suppose comparable stores earn 3% more per order but take 5% fewer orders year over year.','Higher spending per visit would fall short of covering lost orders. Check how often regulars return.']
  ],
  cola: [
    ['无糖饮料能带来新顾客吗？','看总销量','老顾客从原味换成无糖，销量也会涨在无糖那一栏。要看整个品牌多卖了多少。','提价后销量回落','假设平均售价同比涨了 5%，销量却少了 3%。','收入可能仍在涨。再看促销结束后，顾客是否还愿意按新价格买。'],
    ['Do sugar-free drinks attract new buyers?','Look at total volume','Regular customers switching to zero sugar can lift that line alone. Check volume across the entire brand.','Higher prices, lower volume','Suppose average prices rise 5% and volume falls 3% year over year.','Revenue could still rise. Check whether customers keep buying at the new prices after promotions end.']
  ],
  mcd: [
    ['低价套餐能赚回来吗？','看顾客有没有加点','如果原本买正价套餐的人改买优惠餐，又很少加点饮料和小食，门店可能更忙却赚得更少。','优惠期间客流停滞','假设推出优惠餐后，同店客流同比持平，平均每单少收 4%。','订单没有增加，折扣却压低了销售额。接下来要看新客会不会回头。'],
    ['Do value meals pay off?','Check the extras','If regulars switch to deals and skip drinks and sides, a busier restaurant could earn less.','Traffic stalls during deals','Suppose comparable traffic stays flat and average spending falls 4% year over year during a promotion.','Discounts would cut sales without adding visits. Watch whether new customers come back.']
  ],
  cost: [
    ['会员涨价后还愿意续吗？','分开看新老会员','新店能带来一批新会员，掩盖老会员流失。要看第一批按新价续费的人留下了多少。','会员续费率下滑','假设同一地区的续费率从 93% 降至 91%。','每 100 名到期会员里，少了 2 人续费。再看下一批到期会员是否也有同样变化。'],
    ['Will members pay a higher fee?','Separate new and renewing members','New warehouses can mask departures. Track the first group asked to renew at the higher price.','Renewals dip','Suppose the renewal rate in one market slips from 93% to 91%.','Two fewer people renew per 100 memberships due. See whether the next group follows suit.']
  ],
  nke: [
    ['库存会变成折扣压力吗？','看积压的是哪一季的鞋','新品备货和过季款积压是两回事。过季款越多，清库存时越可能需要大幅打折。','库存跑赢销售','假设库存同比增加 12%，销售额只涨了 2%。','货比销售额涨得快。接下来看看打折款是否变多，毛利率有没有跟着下降。'],
    ['Will inventory force markdowns?','Check the age of the shoes','Stocking up for a launch differs from holding last season’s shoes. Older stock may need deeper discounts.','Inventory outpaces sales','Suppose inventory rises 12% year over year while sales grow just 2%.','Stock is building faster than sales. Check for more markdowns and a drop in gross margin.']
  ],
  wmt: [
    ['购物车装满了，利润呢？','看食品和日用品的搭配','如果顾客只买低利润的食品，少买服装和家居用品，销售额增长也可能只多赚一点。','到店更勤，每单更小','假设同店交易次数同比增加 4%，平均每单少花 3%。','多出的交易大多被客单价下滑抵消。看看顾客有没有把大件商品留到以后再买。'],
    ['Do fuller carts mean more profit?','Check the mix','If shoppers stick to low-margin groceries and skip clothing and home goods, higher sales may add little profit.','More visits, smaller baskets','Suppose comparable transactions rise 4% while spending per transaction falls 3% year over year.','Smaller baskets offset most of the extra visits. Check whether shoppers are delaying big purchases.']
  ],
  msft: [
    ['AI 助手能让企业多付钱吗？','试用结束后看续订','先看试点团队是否继续付费，再看企业愿不愿意为其他部门也买账号。','云业务增速放缓','假设 Azure 收入同比增速从 30% 降至 24%，机房投入仍在增加。','机房建好后，设备成本要逐年计入开支。要看客户用量能否跟上新增容量。'],
    ['Will businesses pay for AI?','Watch renewals after pilots','Check whether pilot teams keep paying and whether employers buy licenses for other departments.','Cloud growth slows','Suppose Azure revenue growth slows from 30% to 24% year over year as data center spending rises.','Equipment costs hit earnings over several years. Watch how quickly customers use the new capacity.']
  ],
  googl: [
    ['AI 直接回答，广告怎么办？','看每次搜索能赚多少','用户直接读完答案就离开，可能少点广告。还要算上生成答案的额外成本。','搜索广告增长落后','假设搜索广告收入同比涨 3%，YouTube 广告收入涨 12%。','两类广告相差 9 个百分点。先看搜索广告点击量和每次点击的价格，判断差距从哪来。'],
    ['What if AI answers replace clicks?','Look at earnings per search','People who get an instant answer may click fewer ads. Generating that answer also costs money.','Search ads lag','Suppose search ad revenue rises 3% year over year while YouTube ad revenue grows 12%.','That is a nine-point gap. Check search ad clicks and the price advertisers pay per click.']
  ],
  amzn: [
    ['建机房会占用多少现金？','看花完钱还剩多少','客户按用量付费，服务器却要提前买。对照经营现金流和设备支出，看扩建后还能剩下多少钱。','AWS 增收却少赚','假设 AWS 收入同比增长 15%，营业利润却下降 5%。','每卖 100 美元的云服务，留下的营业利润更少了。看看设备折旧和客户折扣各占多少。'],
    ['How much cash goes into cloud capacity?','Check what is left','Customers pay as they go, but servers cost money upfront. Compare operating cash flow with equipment spending.','AWS earns less on higher sales','Suppose AWS sales rise 15% year over year but operating profit drops 5%.','Each $100 of cloud sales would yield less operating profit. Check depreciation and customer discounts.']
  ],
  meta: [
    ['多放广告会赶走用户吗？','看每个人刷多久','如果每刷几条就遇到广告，用户可能提前退出。把广告展示次数和人均使用时长放在一起看。','广告单价下滑','假设广告展示量同比增加 10%，平均广告价格下降 8%。','更多展示只能换来很少的收入增长。再看是商家出价降低，还是低价广告占比上升。'],
    ['Could more ads drive people away?','Watch time per user','Frequent ads could shorten visits. Compare ad impressions with time spent per person.','Ad prices slip','Suppose ad impressions rise 10% and average price per ad falls 8% year over year.','Extra impressions would add little revenue. Check for weaker bids or a shift toward cheaper placements.']
  ],
  tsm: [
    ['新制程多久能赚钱？','看一片晶圆能用多少颗芯片','刚投产时，合格芯片越少，每颗分摊的成本就越高。还要看新厂接到多少订单。','先进制程占比升，毛利率降','假设先进制程收入占比从 65% 升至 70%，毛利率却从 55% 降至 52%。','新工艺占比上升，毛利率仍少了 3 个百分点。看看新厂折旧和生产损耗是否上升。'],
    ['When will new chips pay off?','Count usable chips per wafer','Fewer working chips per wafer raise the cost of each good chip. New factories also need enough orders.','Advanced chips gain, margins fall','Suppose advanced nodes rise from 65% to 70% of revenue while gross margin falls from 55% to 52%.','Margin drops three points despite the shift. Check new factory depreciation and production losses.']
  ],
  pltr: [
    ['签了大单，收入何时到账？','看合同执行进度','多年合同通常分阶段交付。先看客户实际启用了哪些项目，再看当季确认了多少收入。','客户增长快过收入','假设美国商业客户数同比增长 40%，对应收入增长 20%。','新客户可能先从小项目开始。下季要看试点能否变成金额更大的长期合同。'],
    ['When will big contracts turn into sales?','Check milestones','Multi-year deals often roll out in stages. Compare projects that went live with revenue recognized this quarter.','Customers outpace sales','Suppose US commercial customers grow 40% and US commercial revenue grows 20% year over year.','New clients may start small. Watch whether pilots turn into larger, longer contracts.']
  ],
  tsla: [
    ['降价多卖车，划算吗？','算每辆车的毛利','如果单车毛利下降两成，就得多卖四分之一的车才能赚回原来的毛利。','交付增加，毛利率下滑','假设交付量同比增加 8%，扣除监管积分收入后的汽车毛利率从 18% 降至 15%。','看看单车成本降了多少，能否抵消降价带来的损失。'],
    ['Do price cuts pay off?','Check gross profit per car','A 20% drop in gross profit per car takes 25% more sales volume to offset.','More cars, thinner margins','Suppose deliveries rise 8% year over year but auto gross margin excluding regulatory credits falls from 18% to 15%.','Check whether lower costs per vehicle can offset price cuts.']
  ],
  byddy: [
    ['海外卖得贵就赚得多吗？','算上运费和关税','先扣掉运输、关税和当地经销商的费用，再比较国内外卖一辆车能赚多少。','出口增速落后','假设汽车总销量同比增长 20%，出口量只增长 5%。','海外销量增长较慢。看看是船期推迟，还是当地经销商减少了补货。'],
    ['Are overseas sales more profitable?','Include freight and tariffs','Deduct shipping, duties and dealer fees before comparing profit per car across markets.','Exports lag','Suppose total vehicle sales rise 20% year over year and exports grow just 5%.','Check whether shipping delays or smaller dealer orders explain slower export growth.']
  ],
  li: [
    ['新车会抢走老款订单吗？','对照全系销量','如果新车多卖的数量刚好抵消老款的下滑，整个品牌并没有多卖车。','新订单少于交付','假设当月交付 4 万辆，只收到 3 万辆净新增订单。','待交付订单少了 1 万辆。要看下个月新订单能不能补上。'],
    ['Are new models taking sales from older ones?','Count the whole lineup','A strong launch may simply replace lost sales of older models.','Orders trail deliveries','Suppose monthly deliveries reach 40,000 cars but net new orders total 30,000.','The backlog shrinks by 10,000 cars. Watch whether new orders catch up next month.']
  ],
  nio: [
    ['换电站建得越多越好吗？','看每站每天换几次电','站点增加后，如果每站服务的车变少，每次换电分摊的租金和设备成本就可能上升。','多卖车，毛利率却下降','假设交付量同比增加 15%，整车毛利率从 12% 跌至 9%。','每卖 100 元的车少留 3 元毛利。再看优惠力度和电池成本。'],
    ['Do more swap stations pay off?','Check daily swaps per station','Fewer visits per station can spread rent and equipment costs over fewer swaps.','Vehicle margin drops','Suppose deliveries rise 15% year over year but vehicle margin slips from 12% to 9%.','That leaves $3 less gross profit per $100 of vehicle sales. Check discounts and battery costs.']
  ],
  rivn: [
    ['新车量产最怕卡在哪？','看返工和交付','车下了生产线还要通过质检。返工越多，交付越慢，现金也越晚收回。','产量超过交付量','假设本季生产 1.5 万辆，交付 1.2 万辆。','两者相差 3,000 辆。下季先看在途车辆能否交付，再判断是否有库存积压。'],
    ['What could slow a launch?','Watch rework','Cars must pass inspection. Rework delays deliveries and cash collection.','Production tops deliveries','Suppose Rivian builds 15,000 vehicles and delivers 12,000 in a quarter.','Check whether cars in transit account for the 3,000 gap before assuming inventory is piling up.']
  ],
  nflx: [
    ['低价广告套餐划算吗？','算上每户广告收入','如果老用户转到低价套餐，新增广告收入要先补回少收的订阅费。','广告收入增长放缓','假设广告收入同比增速从 30% 降到 15%。','看看是观看时长增长变慢，还是广告主愿意为每次展示支付的钱变少。'],
    ['Do cheaper ad plans pay off?','Add ad revenue per household','When members switch down, ads must first cover lost subscription fees.','Ad growth slows','Suppose annual ad revenue growth slows from 30% to 15%.','Check viewing hours and how much advertisers pay for each impression.']
  ],
  dis: [
    ['乐园扩建能收回成本吗？','看游客多留了多久','新项目如果能让游客多住一晚，酒店和餐饮就有机会一起增收。','乐园增收却少赚','假设乐园收入同比涨 6%，营业利润却降 4%。','看看人工和维护成本涨了多少，再看新项目是否带来更多游客。'],
    ['Will park expansions pay off?','Watch length of stay','An extra night at the resort could lift both hotel and dining sales.','Park profit slips','Suppose park revenue rises 6% year over year but operating profit falls 4%.','Check labor and maintenance costs alongside attendance at new attractions.']
  ],
  spot: [
    ['会员涨价能留下多少人？','看下个续费日','价格上调后，先看多少人转回免费版，再算留下的会员多付了多少钱。','付费用户增长落后','假设月活用户同比增长 12%，付费用户只增长 5%。','新增听众更多地留在免费版。下一步看试用结束后的付费比例。'],
    ['Will listeners stay after a price hike?','Check the next renewal','Compare lost subscriptions with the extra money paid by members who stay.','Paid growth lags','Suppose monthly users rise 12% year over year while paying subscribers grow 5%.','The paid share would shrink. Check how many trial users start paying.']
  ],
  baba: [
    ['补贴能换来回头客吗？','看优惠券到期后','对照领券前后的购买次数。如果优惠一停订单就消失，下一轮拉客还得继续花钱。','云收入增长放缓','假设云业务收入同比增速从 18% 降至 10%。','看外部客户的用量和单价，分清是需求放慢，还是降价让收入少增了。'],
    ['Can coupons win repeat buyers?','Check orders after expiry','If orders disappear with the coupons, winning customers back may take another round of spending.','Cloud growth slows','Suppose annual cloud revenue growth falls from 18% to 10%.','Compare external customer usage with unit prices to separate weaker demand from discounts.']
  ],
  pdd: [
    ['商家还愿意花钱推广吗？','算一笔获客账','商家扣掉推广费、运费和退款后还能赚钱，才更愿意继续买广告。','推广收入增速落后','假设在线营销收入同比增长 4%，交易服务收入增长 16%。','看商家是否缩减广告预算，再检查交易服务收费有没有变化。'],
    ['Will merchants keep buying ads?','Check profit per order','Merchants have more reason to advertise when sales cover promotion, shipping and refunds.','Ad growth lags','Suppose marketing revenue rises 4% year over year and transaction services grow 16%.','Check merchant ad budgets and any changes in transaction fees.']
  ],
  visa: [
    ['付款时还会走银行卡吗？','看钱从哪里扣','手机支付也可能走银行卡网络。要看有多少交易改成银行账户之间直接转账。','跨境消费增长放缓','假设跨境支付额同比增长 3%，整体支付额增长 8%。','跨境支付增长落后 5 个百分点。再看出境旅行和海外网购哪一项放慢了。'],
    ['Are payments bypassing cards?','Follow the funding source','A phone payment can still use a card. Check how many payments move directly between bank accounts.','Cross-border volume lags','Suppose cross-border volume grows 3% year over year versus 8% overall.','The gap is five points. Compare overseas travel with international online shopping.']
  ],
  pypl: [
    ['结账时还会选 PayPal 吗？','看付款按钮的使用率','商家用 PayPal 处理付款，顾客却可能选别的钱包。两种交易给平台留下的收入不同。','品牌结账增长落后','假设 PayPal 品牌结账金额同比增长 2%，总支付额增长 9%。','看看增长主要来自哪类商家，以及每处理 100 美元支付能留下多少收入。'],
    ['Do shoppers still pick PayPal?','Watch the checkout button','PayPal can process a purchase even if shoppers choose another wallet. The fees can differ.','Branded checkout lags','Suppose branded checkout volume rises 2% year over year versus 9% overall.','Check which merchants drove growth and revenue earned per $100 processed.']
  ],
  coin: [
    ['交易冷清时靠什么赚钱？','拆开看订阅和服务','部分服务收入也会随利率和资产价格变化。看看交易减少时，哪些收入还能保持稳定。','交易收入回落','假设交易收入同比减少 2 亿美元，订阅与服务收入增加 1 亿美元。','这两项合计少了 1 亿美元。再看交易量和平均手续费各变了多少。'],
    ['What pays the bills when trading slows?','Break down services','Some services also depend on rates and asset prices. Check which revenues hold up when trading cools.','Trading revenue falls','Suppose transaction revenue falls $200 million year over year while subscriptions and services gain $100 million.','Together they bring in $100 million less. Check volume and average fees.']
  ],
  brkb: [
    ['股价上涨会掩盖承保亏损吗？','把保险单独拿出来看','先从保费里扣掉赔款和经营费用，再看投资收益，才能看清保险本身赚不赚钱。','承保转亏','假设上季承保盈利，本季每收 100 美元保费，赔款和费用合计 103 美元。','每 100 美元保费亏了 3 美元。看看是一次大灾，还是日常理赔成本普遍上涨。'],
    ['Can stock gains hide insurance losses?','Separate underwriting','Subtract claims and expenses from premiums before counting investment gains.','Underwriting turns negative','Suppose a profitable quarter is followed by $103 in claims and expenses per $100 of premiums.','That is a $3 loss per $100. Look for a single catastrophe or a broader rise in claims.']
  ],
  ant: [
    ['模型用得越多越赚钱吗？','看每次调用的成本','对照模型降价和算力成本下降的速度，看看服务同一批客户还能留下多少钱。','调用增长快过收入','假设同一模型用量翻倍，收入只增长 50%。','单位用量收入下降四分之一。要看计算成本能否同步下降。'],
    ['Does heavier usage pay off?','Check cost per request','Compare price cuts with savings on computing costs for the same customers.','Usage outpaces revenue','Suppose usage of one model doubles but revenue grows 50%.','Revenue per unit falls 25%. Check whether computing costs fall as quickly.']
  ],
  spcx: [
    ['星链新增用户能覆盖成本吗？','看设备补贴','如果终端打折卖，先算要收多少个月的服务费才能补回设备优惠。','星链用户增长放缓','假设星链本季净增 30 万用户，上季净增 50 万。','新增用户少了 20 万。再看是设备供应跟不上，还是更多老用户停订。'],
    ['Can Starlink cover hardware discounts?','Check terminal subsidies','Estimate how many months of service profit it takes to cover a terminal discount.','Starlink adds fewer users','Suppose Starlink adds 300,000 net subscribers after 500,000 last quarter.','That is 200,000 fewer additions. Check equipment supply and cancellations.']
  ],
  mo: [
    ['提价还能抵消销量下降吗？','看每包多收多少钱','如果顾客转向低价品牌，标价涨幅可能高于每包实际多收的钱。','销量降幅超过提价幅度','假设卷烟销量同比减少 8%，平均售价上涨 5%。','两项合起来销售额约少 3.4%。看看其他产品能否补上。'],
    ['Can pricing offset lower volume?','Check revenue per pack','Switching to cheaper brands can make average prices rise less than list prices.','Volume falls faster than prices rise','Suppose cigarette volume falls 8% year over year and average prices rise 5%.','Sales would fall about 3.4%. Check whether other products cover the gap.']
  ],
  unh: [
    ['看病费用涨了，保费能跟上吗？','看下次续保','医疗费用可能马上增加，保费却要等续保才能调整。间隔越长，利润压力越大。','医疗赔付率上升','假设医疗赔付率从 85% 升至 88%。','每收 100 美元保费，多付出 3 美元医疗费。再看就诊次数和单次费用。'],
    ['Can premiums keep up with care costs?','Check renewal dates','Medical bills can rise before premiums reset. Longer delays put more pressure on profit.','Medical cost ratio rises','Suppose the medical cost ratio rises from 85% to 88%.','That adds $3 in medical costs per $100 of premiums. Check visit counts and cost per visit.']
  ]
};

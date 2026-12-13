// In recipe order, from the bottom of the cup up. Chinese | English.
const ingredientNotes={
 nvda:[
 '现在的收入主力。云厂商搭建 AI 数据中心，既要买 GPU 训练和运行模型，也要买高速网络设备把芯片连起来。英伟达每收 100 美元，约 88 美元来自这里。|The main business today. Cloud providers buy GPUs to train and run AI models, plus fast networking to connect them. This accounts for about $88 of every $100 in sales.',
 '游戏显卡曾是最大的收入来源。玩家升级电脑，想让画面更细腻、游戏更流畅，就可能换一张 GeForce 显卡。随着数据中心迅速做大，游戏现在只占约一成。|Gaming used to be the biggest business. PC gamers buy GeForce cards for sharper graphics and smoother play. As data centers grew, gaming shrank to about a tenth of sales.',
 '设计师用专业显卡做三维建模，车厂用车载计算平台处理摄像头信号、辅助驾驶。以后搭载这些芯片的车型越多，汽车业务越有机会做大。这里的 3% 是多项业务合计。|Designers use professional GPUs for 3D models. Carmakers use onboard computers to process camera feeds for driver assistance. More models shipping with these chips could lift auto sales. The 3% covers several businesses combined.'],
 aapl:[
 '消费者买新手机，苹果就收到一笔设备收入。它占了一半以上，所以大家多用一年旧手机，也会影响全年销售。|A new iPhone brings in a hardware sale. With over half of sales here, an extra year between upgrades matters.',
 '用户每月买 iCloud 空间，开发者也会为部分应用交易付佣金。即使手机没换，苹果也能持续收钱。|Customers pay for iCloud storage and developers pay commissions on eligible purchases. These payments can continue between phone upgrades.',
 '电脑、平板、手表和耳机都算在这里。一个人买了手机后再配一副耳机，第二笔销售就记在这一层。|This includes computers, tablets, watches and accessories. If an iPhone buyer adds AirPods, the headphones go here.'],
 tsla:[
 '消费者买车或租车是最大收入来源。降价能带来订单，但每辆车能留下多少钱还要看制造成本。|Drivers buy or lease cars. Discounts can lift orders, but profit per vehicle also depends on production costs.',
 '家庭买 Powerwall，电力公司买 Megapack，在用电高峰放电。大项目集中交付时，这一层的收入会跳升。|Households buy Powerwall and utilities buy Megapack to store power for peak demand. Large deliveries can make quarterly sales uneven.',
 '车主付费充电、维修，特斯拉也卖二手车。路上行驶的车越多，潜在服务需求越大。|Charging, repairs and used cars bring in sales beyond new vehicles. A larger fleet creates more demand for service.'],
 sbux:[
 '顾客买拿铁、冷萃和茶饮。饮品占一半以上，早高峰能多接几单，对销售额很重要。|Lattes, cold brew and tea account for over half of sales. Serving more people during the morning rush matters.',
 '这一层包括包装咖啡和杯子等商品。顾客不点现做饮料，也可能把一袋咖啡豆带回家。|Packaged coffee and merchandise such as mugs give customers something to take home beyond a freshly made drink.',
 '面包、三明治等餐食大约占五分之一。买咖啡时顺手加一份早餐，门店每单就多收一笔。|Bakery items and sandwiches account for about a fifth. Adding breakfast to a coffee order raises the average ticket.'],
 cost:[
 '会员买食品、日用品和汽油，贡献了几乎全部收入。商品进价也高，所以卖得多不等于每件赚得多。|Groceries, household goods and fuel make up nearly all sales. Buying that inventory takes most of the proceeds.',
 '会员每年交费，换取进店购物的资格。年费只占很小一层，却能年年续收，关键看老会员愿不愿留下。|Shoppers pay annually for access. Fees are a small slice of sales, but renewals make them a recurring source of income.'],
 nflx:[
 '观众按月付费看剧。好内容既能吸引新会员，也能让看完一部剧的人下个月继续订阅。|Viewers pay monthly. A strong lineup attracts new members and gives them reasons to stay after a show ends.',
 '广告主付钱，在带广告的套餐里触达观众。同一位观众可以同时带来订阅费和广告收入。|Advertisers pay to reach viewers on ad-supported plans. One viewer can generate both subscription and advertising revenue.'],
 visa:[
 '银行等机构为使用 Visa 网络和处理交易付费。可以把它想成支付通道，消费金额和交易笔数都会影响收入。|Banks pay for network access and processing. Both payment volume and the number of transactions matter.',
 '用本国银行的卡在海外购物，可能产生跨境处理和换汇服务费。出境旅行的冷热会影响这块收入。|Using a home-issued card abroad can generate cross-border and currency conversion fees. Travel demand matters here.',
 '银行和商家还会购买反欺诈、身份验证和数据分析服务，帮助识别可疑付款。|Banks and merchants also pay for fraud screening, authentication and analytics to spot suspicious payments.'],
 cola:[
 '装瓶商向可口可乐买浓缩液或糖浆，在当地加水、装瓶、配送。品牌方因此能借助各地伙伴扩大销量。|Bottlers buy concentrate or syrup, then mix and distribute drinks locally. Partners help the brand reach more stores.',
 '公司也直接卖装好的饮料。整瓶卖出的收入更高，同时还要负担包装和运输等成本。|The company also sells finished drinks. It books the full beverage sale and bears packaging and delivery costs.'],
 msft:[
 '企业按员工人数购买 Microsoft 365 等订阅。多招一个人、多开一个账号，微软就可能多收一份订阅费。|Businesses buy Microsoft 365 subscriptions by seat. Hiring another employee can mean another paid license.',
 '企业租用 Azure 的算力和存储，也购买服务器软件。客户用得越多，微软越需要提前建设数据中心。|Customers rent Azure computing and storage and buy server software. Growing demand also requires new data centers.',
 '电脑厂商购买 Windows 授权，玩家购买 Xbox 游戏和订阅。这块更受换机周期和新游戏发布影响。|PC makers license Windows and players pay for Xbox games and subscriptions. Upgrade cycles and game releases matter.'],
 googl:[
 '用户搜商品时，商家为出现在搜索结果附近的广告付费。搜索习惯变化会直接影响最大的一笔收入。|Merchants pay to appear near relevant searches. A shift in how people search affects the largest revenue stream.',
 '企业付费使用云计算、数据工具和 Workspace。客户把更多工作搬上云，使用量就可能增加。|Businesses pay for cloud infrastructure, data tools and Workspace. Moving more work online can increase usage.',
 '用户订阅 YouTube Premium、购买应用或 Pixel 设备。这些钱主要来自用户消费。|YouTube Premium subscriptions, app purchases and Pixel devices bring in money directly from users.',
 '广告主付费在视频中展示广告，YouTube 再与符合条件的创作者分成。观看时长和广告单价都重要。|Advertisers pay for video placements. YouTube shares proceeds with eligible creators, so watch time and ad prices matter.',
 '外部网站和应用也能接入谷歌广告系统。谷歌把部分广告费分给这些合作伙伴，这层还含其他净额。|Partner sites and apps use Google to sell ads and receive a share of the fees. This slice also includes other net items.'],
 amzn:[
 '亚马逊先采购商品，再卖给顾客。自营订单按商品售价记收入，还要扣掉进货和配送成本。|Amazon buys inventory and resells it. The full selling price counts as revenue, before inventory and delivery costs.',
 '第三方商家自己卖货，付给亚马逊佣金、仓储和配送费。这层只记服务费，不能按整件商品的售价算。|Independent sellers pay commissions, storage and shipping fees. Amazon records its fees here, rather than the full value of the goods.',
 '企业按需租用服务器、数据库和存储空间。AWS 收入占比不到两成，但对营业利润的贡献更大。|Companies rent servers, databases and storage on demand. AWS accounts for under a fifth of sales and a larger share of operating profit.',
 '卖家为商品推广付广告费，消费者为 Prime 等服务付订阅费。这一层把两种收入合在一起。|Sellers pay to promote listings and shoppers pay for subscriptions such as Prime. This slice combines both.',
 '顾客在 Whole Foods 等实体门店购物也给亚马逊带来收入。这里还包含其他小业务。|Purchases at physical stores such as Whole Foods contribute here, alongside other smaller activities.'],
 meta:[
 '商家付费在 Facebook 和 Instagram 上投放广告。几乎所有收入都靠广告，所以广告主削减预算时影响很大。|Businesses pay to advertise on Facebook and Instagram. Almost all revenue depends on ad budgets.',
 '企业通过 WhatsApp 给客户发送某些商业消息要付费，这里也包括付费认证等服务。目前只占很小一部分。|Paid WhatsApp business messages and verification subscriptions contribute here. These services are still a small slice.',
 '消费者购买 Quest 头显和智能眼镜等产品。设备销售还小，研发投入却很大，卖得更多也未必马上盈利。|Customers buy Quest headsets and smart glasses. Sales are small relative to research costs, so growth may take time to translate into profit.'],
 ant:[
 '这一层按客户地区划分。美国企业和开发者为 Claude 订阅或按调用量付费，是主要收入来源。|This is a geographic split. US customers account for most revenue through Claude subscriptions and usage fees.',
 '美国以外的客户也能订阅 Claude 或把模型接入自己的应用。海外收入增长能降低对单一市场的依赖。|Customers outside the US subscribe to Claude or integrate it into apps. International growth spreads demand across markets.'],
 spcx:[
 '家庭和企业购买星链终端，再按月支付上网费。设备卖一次，网络服务可以持续收费。|Households and businesses buy Starlink terminals and pay monthly for internet access. Service fees can recur for years.',
 '政府和企业付费把卫星或货物送入太空。发射安排和任务交付进度会影响这一层收入。|Governments and companies pay to launch satellites and cargo. Mission schedules affect when sales arrive.',
 '这里包括 xAI 和 X 的相关收入，例如模型服务和广告。训练模型、建设算力设施也需要大量投入。|This includes xAI and X activities such as model services and ads. Training models and building computing capacity require substantial investment.'],
 brkb:[
 '旗下制造商、经销商和零售商向客户卖商品和服务。这些日常生意合起来占收入的一半以上。|Manufacturers, distributors and retailers sell goods and services. Together these everyday businesses account for more than half of revenue.',
 '投保人先交保费，保险公司以后再赔付。两者之间暂时可用的钱叫浮存金，未来还要承担赔付责任。|Policyholders pay before claims are settled. Funds held in the meantime are called float, and future claims still have to be paid.',
 '货主付钱让铁路公司运货，家庭和企业向公用事业公司买电。这些业务都需要持续维护基础设施。|Shippers pay rail freight charges and utility customers pay for power. Both businesses need ongoing infrastructure investment.',
 '债券带来利息，持有股票可以收到股息。股价涨跌还可能影响净利润，和这笔经常性收入要分开看。|Bonds pay interest and stocks can pay dividends. Changes in stock prices can also move net income separately.',
 '客户付租金使用车辆和设备。租期结束后资产还值多少钱，也会影响这门生意能赚多少。|Customers pay to use vehicles and equipment. The assets’ resale value after a lease also affects profitability.'],
 mo:[
 '经销商采购卷烟等传统产品，这是最大的收入来源。销量减少时，提价能否补上缺口很关键。|Distributors buy cigarettes and other combustible products. The key question is how far higher prices can offset falling volumes.',
 '经销商也采购口含烟草和尼古丁袋等产品。这个品类规模小，销售还受到监管和竞争影响。|Distributors also buy oral tobacco and nicotine pouches. This smaller category faces regulatory and competitive pressure.'],
 mcd:[
 '加盟商经营餐厅，向麦当劳支付租金和特许经营费。顾客付给加盟店的钱，只有一部分成为麦当劳的收入。|Franchisees pay rent and royalties. Only part of what customers spend at franchised restaurants reaches McDonald’s as revenue.',
 '顾客在直营店买套餐，整笔餐费都记为公司收入。公司也要承担食材和店员工资。|A meal at a company-operated store counts in full as revenue. The company also pays for food and staff.',
 '加盟商还可能为门店使用的技术平台和支持服务付费。这些收入和日常的租金、特许经营费分开列。|Franchisees can also pay for technology platforms and support. These fees are separate from rent and royalties.'],
 nke:[
 '消费者和零售商购买耐克运动鞋。鞋类超过六成，新鞋能否按原价卖出去对利润尤其重要。|Shoppers and retailers buy Nike footwear. With shoes accounting for over 60% of sales, selling new styles at full price matters.',
 '球衣、运动裤和训练服都算在这里。服装能让同一位顾客在买鞋之外再多买一件。|Jerseys, training shirts and pants give customers more to buy alongside shoes.',
 '这一层合并了运动装备、Converse 等业务。Converse 的鞋也归在这里，前面的鞋类只算耐克品牌。|This combines equipment, Converse and other items. Converse shoes appear here because the footwear category covers the Nike brand.'],
 unh:[
 '个人、雇主和政府项目支付保费。联合健康需要承担约定的医疗费用，所以保费收入大，最后留下的利润可能很薄。|Individuals, employers and public programs pay premiums. Covering medical bills can leave a thin profit on a large revenue base.',
 '药房业务向患者或保险计划提供处方药。卖药时收到的钱计入产品收入，还要扣掉采购药品的成本。|Pharmacies supply prescriptions to patients and health plans. Product sales include amounts that go toward buying the drugs.',
 '医疗机构和保险计划会为诊疗、数据分析和管理服务付费。这里看的是提供服务收的钱。|Care delivery, data analysis and administration generate fees from patients, providers and health plans.',
 '收到保费到支付医疗账单之间，公司可以持有债券等资产赚取利息。这一层还包括其他收入。|Investments can earn interest while funds await claim payments. This slice also includes other income.'],
 dis:[
 '观众订阅 Disney+、买电影票，平台也会购买内容授权。热门作品能同时带来几种收入。|Viewers subscribe to Disney+ and buy cinema tickets. Platforms also pay licensing fees, so a hit can earn money several ways.',
 '游客购买乐园门票、酒店住宿和邮轮行程，也会买周边。客流和每人花多少钱共同影响这块收入。|Visitors buy park tickets, hotel stays, cruises and merchandise. Attendance and spending per guest both matter.',
 'ESPN 等业务向发行平台、订户和广告主收费。热门赛事能吸引观众，转播权本身也很贵。|ESPN earns fees from distributors, subscribers and advertisers. Popular games attract audiences but broadcast rights are expensive.']
};

(()=>{
  const notes=ingredientNotes[typeof id==='undefined'?'nvda':id];
  const period=typeof card==='undefined'?'FY2025':card.period;
  const dialog=document.createElement('dialog');
  dialog.id='layerNote';
  dialog.setAttribute('aria-labelledby','layerName');
  dialog.setAttribute('aria-describedby','layerText');
  dialog.innerHTML=`<header><small></small><button type="button" autofocus aria-label="${english?'Close':'关闭'}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
  <h2 id="layerName"></h2><p id="layerText"></p>`;
  document.body.append(dialog);
  document.querySelectorAll('.ingredients button').forEach(button=>{
    button.onclick=()=>{
      const index=Number(button.dataset.layer);
      const [name,share,color]=ingredients[index];
      const measure=share==null?(english?'Revenue source':'收入来源'):(english?share+'% of revenue':'营收占比 '+share+'%');
      dialog.style.setProperty('--layer-color',color);
      dialog.querySelector('small').textContent=period+' · '+measure;
      dialog.querySelector('h2').textContent=name;
      dialog.querySelector('p').textContent=notes[index].split('|')[Number(english)];
      dialog.showModal();
    };
  });
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  };
})();

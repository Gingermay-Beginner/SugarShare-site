const menu29 = Object.create(null);
const brews = {
  "ant": {
    "name": "Anthropic|Anthropic",
    "nickname": ["前沿算力杯", "Frontier Compute Brew"],
    "tags": ["云渠道 · 算力承诺", "Cloud Channels · Compute Commitments"],
    "takeaway": ["市场预期高，收入一旦放缓，长期合约就会成为负担。", "Expectations are high. Long-term contracts could weigh on profits if revenue growth slows."],
    "intro": "靠企业与开发者调用模型起量，再借订阅与云渠道变现，但高算力支出与渠道分成决定留存|Businesses and developers drive model usage. Subscriptions and cloud distribution bring in revenue, but heavy compute costs and partner fees determine how much Anthropic keeps.",
    "recipe": "按量收费、订阅收费|Usage fees、Subscriptions",
    "shares": [82.8, 17.2],
    "roles": [["茶底", "Base"], ["奶盖", "Cream"]],
    "period": "FY2025",
    "revenue": 4.585,
    "receipt": [60.5, 954.8, -915.3],
    "labels": ["营业成本|Cost of revenue", "其他费用及损益|Other net expenses"],
    "receiptBasis": "US GAAP",
    "receiptBackdrop": {
      "badges": {"zh":["机房账单","倒贴阶段"],"en":["Data Center Bills","Cash Drain"]},
      "bucket": {"zh":"重投入桶","en":"Heavy-Spend"},
      "short_tag": {"zh":"研发重投入型","en":"Heavy Research Spending"},
      "receipt_line": {
        "zh":"算力成本占了大头，收入增长一旦放缓，利润空间就更容易被挤压。",
        "en":"Computing accounts for most of the cost of serving customers. Slower revenue growth could put more pressure on margins."
      }
    },
    "source": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    "pearls": 5,
    readingNotes:{
      zh:{
        risk:'如果云平台调整销售规则，Claude 可能更难吸引新客户，已签约的算力费用却很难马上降下来。',
        distortion:'2025 年约 82% 的净亏损来自可转换票据等融资工具的重新估价。这部分亏损不代表当年花掉了等额现金。',
        growth:'企业客户是否用得更多，付费订阅能否持续增加？',
        balance:'每收 100 元，为客户运行 Claude 的成本有没有下降？'
      },
      en:{
        risk:'Changes to cloud marketplace rules could slow new sales of Claude while Anthropic still has to pay for computing capacity it booked in advance.',
        distortion:'Revaluing convertible notes and other financing agreements accounted for about 82% of the 2025 net loss. That portion was a noncash loss.',
        growth:'Are businesses using Claude more, and are paid subscriptions growing?',
        balance:'Is Anthropic spending less to serve customers for every $100 of revenue?'
      }
    },
    watchItems: [[["营收增长", "付费客户和收入还能继续快速增长吗？"], ["Revenue growth", "Can paying customers and revenue keep growing quickly?"]], [["算力成本", "每收入一元，花在算力上的钱有没有变少？"], ["Compute costs", "Is Anthropic spending less on computing per dollar of revenue?"]]],
    // FY2023–25, IPO prospectus. Keep in sync with data/v1/annual-history.json.
    "reportingCurrency": "USD",
    "years": ["2023", "2024", "2025"],
    "rev": [0.41, 3.86, 45.85],
    "prof": [-15.31, -83.09, -419.65],
    "cost": [null, null, null],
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
    "receiptBackdrop": {"badges":{"zh":["制造开支","倒贴阶段"],"en":["Manufacturing Costs","Cash Drain"]}},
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
    readingNotes:{
      zh:{growth:'星链用户和订阅收入有没有一起增长',balance:'经营赚到的现金够不够买设备、建基础设施'},
      en:{growth:'Are Starlink subscribers and subscription revenue growing together?',balance:'Does operating cash flow cover equipment and infrastructure spending?'}
    },
    watchItems: [[["星链用户", "星链用户增加时，利润也在增长吗？"], ["Starlink subscribers", "Are Starlink profits growing along with subscriber numbers?"]], [["现金流", "扣除设备和建设投入后，还剩多少现金？"], ["Cash flow", "How much cash remains after spending on equipment and construction?"]]],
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
    "receiptBackdrop": {"badges":{"zh":["消费税","钱包稳健"],"en":["Excise Taxes","Steady Cash"]}},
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
    readingNotes:{
      zh:{growth:'无烟产品收入的增长能不能补上卷烟收入的缺口',balance:'卖烟赚到的现金够不够支付股息'},
      en:{growth:'Can smoke-free sales growth offset lost cigarette revenue?',balance:'Does cash from operations cover dividend payments?'}
    },
    watchItems: [[["卷烟销量", "提价能弥补卷烟销量下滑带来的收入损失吗？"], ["Cigarette sales", "Can higher prices offset revenue lost to lower cigarette sales?"]], [["无烟产品", "无烟产品收入增长时，整体利润率能守住吗？"], ["Smoke-free products", "Can overall margins hold as smoke-free sales grow?"]]],
    // From data/v1/annual-history.json
    "reportingCurrency": "USD",
    "years": ["2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    "rev": [257.44, 255.76, 253.64, 251.1, 261.53, 260.13, 250.96, 244.83, 240.18, 232.79],
    "prof": [142.39, 102.22, 69.63, -12.93, 44.67, 24.75, 57.64, 81.3, 112.64, 69.47],
    "cost": [77.65, 75.31, 73.73, 70.85, 78.18, 71.19, 64.42, 62.18, 60.77, 55.97],
    "ticker": "MO"
  },

};
function flavorFactors(id,en){
  const notes=(menu29[id]??brews[id]).readingNotes?.[en?'en':'zh'];
  if(!notes?.growth||!notes.balance)return [];
  return [
    [en?'Can growth continue?':'能不能继续增长',notes.growth,'growth'],
    [en?'Is spending outpacing revenue?':'收入和支出有没有失衡',notes.balance,'balance']
  ];
}

// Adapt the public v1 contract to the existing bilingual rendering helpers.
function installCards(snapshot){
  const companies=Object.entries(snapshot?.companies??{});
  if(snapshot?.schemaVersion!==1 || !snapshot.dataVersion || companies.length<29)
    throw Error('Unsupported or incomplete company data');
  const menu=Object.create(null), cards=Object.create(null);
  for(const [ticker,{id,ticker:code,zh,en,recipe,reading_notes:readingNotes,receipt_backdrop:receiptBackdrop}] of companies){
    const validCopy=c=>c && ['company_name','drink_nickname','business_logic','micro_conclusion'].every(k=>typeof c[k]==='string'&&c[k].trim())
      && Array.isArray(c.tags)&&c.tags.length===2&&c.tags.every(tag=>typeof tag==='string'&&tag.trim());
    if(!receiptBackdrop || ['zh','en'].some(lang=>!receiptBackdrop.bucket?.[lang]||!receiptBackdrop.short_tag?.[lang]||!receiptBackdrop.note?.[lang]||receiptBackdrop.badges?.[lang]?.length!==2||receiptBackdrop.badges[lang].some(b=>typeof b!=='string'||!b.trim())))
      throw Error('Invalid receipt backdrop '+ticker);
    const legacy=id==='unh';
    const shares=legacy?recipe.shares:recipe.parts?.map(p=>p.weight);
    if(ticker!==code || !/^[a-z0-9]+$/.test(id) || menu[id] || !validCopy(zh)||!validCopy(en)
      || !shares?.length || !shares.every(n=>Number.isFinite(n)&&n>0) || recipe.receipt?.length!==3)
      throw Error('Invalid company record '+ticker);
    const pair=k=>[zh[k],en[k]];
    const copy={ticker,readingNotes,name:pair('company_name'),nickname:pair('drink_nickname'),
      tags:pair('tags').map(tags=>tags.join(' · ')),takeaway:pair('micro_conclusion'),pitch:pair('business_logic')};
    menu[id]=legacy?{...copy,legacy:recipe,receiptBackdrop}:{...recipe,...copy,receiptBackdrop};
    cards[id]={...(legacy?recipe:{}),watchItems:recipe.watch_items??recipe.watch,receiptBackdrop,ticker,name:copy.name.join('|'),shares,
      pearls:recipe.pearls??({msft:4,googl:4,amzn:4,meta:4,brkb:2,mcd:2,nke:1,dis:3})[id]};
  }
  Object.assign(menu29,menu);
  Object.assign(brews,cards);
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
  const history=entry??card;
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
  const backdrop=menu29[id]?.receiptBackdrop ?? card.receiptBackdrop;
  const locale=en?'en':'zh';
  const receiptPeriod=entry?.receipt_period??card.receipt_period??period;
  const filing=(entry??card).receipt_filing;
  const url=filing?.period===receiptPeriod?filing.url:(!filing&&!entry&&card.period===receiptPeriod?card.source:null);
  const receiptFiling=typeof url==='string' && /^https:\/\/[^\s"<>]+$/.test(url)?url:null;
  const per100Labels=entry?[translate(entry.costLabel||'营业成本|Cost of sales'),translate('开支与税费等|Other costs & tax')]:card.labels.map(translate);
  return {
    ...(history?.years?{years:history.years,rev:history.rev,prof:history.prof,cost:history.cost,reportingCurrency:history.reportingCurrency}:{}),
    pie,period,receiptPeriod,receiptFiling,receiptBasis:card.receiptBasis??entry?.accounting_basis,
    receiptBadges:backdrop?.badges?.[locale] ?? [],
    ttmLoss:entry?.ttm_loss??card.ttm_loss,per100Labels,per100:entry?.receipt??card.receipt,
    pieTitle:period?period+translate(' · 营收占比（约数）| · Revenue mix (rounded)'):translate('营收占比估算，层厚为示意|Estimated revenue mix. Layer sizes are approximate.'),
    per100Note:backdrop?.receipt_line?.[locale] ?? backdrop?.note?.[locale] ?? (entry?entry.note[lang]:translate(card.note))
  };
}

// The first 100 dots always represent revenue. Losses extend below that grid.
function receiptCounts([cost,expenses,profit]){
  const first=Math.min(100,Math.round(cost));
  const second=profit<0?100:Math.round(cost+expenses);
  return [first,second-first,100-second];
}

function receiptMatrix(rows,grid,en){
  if(rows[2]>=0)return grid;
  const count=Math.max(1,Math.round(-rows[2]));
  const scroll=count>100;
  const label=en?'Revenue and loss dots':'营收与亏损点阵';
  const attrs=scroll?` tabindex="0" role="region" aria-label="${label}"`:'';
  return `<div class="receipt-stack${scroll?' scrollable':''}"${attrs}>${grid}
    <div class="loss-grid" aria-hidden="true">${'<i></i>'.repeat(count)}</div>
  </div>`;
}

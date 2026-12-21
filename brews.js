const menu29 = Object.create(null);
const brews = {
  // Search and comparison card restored from the bilingual FY2024 Tencent example.
  tencent: {
    ticker:'00700', name:'腾讯控股|Tencent', title:"社交广告游戏奶盖杯|Social-Ad & Game Milk-Cap",
    tags:["生态变现 · 算力投入", "Ecosystem Monetization · Compute Spend"],
    takeaway:["游戏和广告带来收入，但 AI 和算力投入增长过快会挤压现金流。", "Games and ads bring in revenue, but rapid growth in AI and computing costs can squeeze cash flow."],
    intro:"用户每天用微信和 QQ 聊天、社交，腾讯靠游戏内购、广告、支付和云服务赚钱。|People use WeChat and QQ to stay in touch. Tencent earns money from in-game purchases, ads, payments and cloud services.",
    recipe:'增值服务、金融科技及企业服务、其他、营销服务|Value-Added Services、FinTech & Business Services、Other、Marketing Services',
    layerRoles:['茶底|Base','小料|Mix-ins','边角料|Extras','奶盖|Cream'],
    layerShort:['增值服务|Value-added','金融科技及企业服务|FinTech & business','其他|Other','营销服务|Marketing'],
    shares:[48,32,2,18],period:'FY2024',pearls:3,
    receipt:[47,19,34],labels:['营业成本|Cost of sales','开支与税费等|Other costs & tax'],
    note:'按 2024 年经调整利润粗算，每收 100 元，扣掉服务器、带宽、版权等成本和各项开支后，约留下 34 元。|On an adjusted basis in 2024, Tencent kept about ¥34 of every ¥100 after server, bandwidth, licensing and other costs.',
    receiptBackdrop:{badges:{zh:['游戏与会员','经调整利润'],en:['Games & memberships','Adjusted earnings']}},
    readingNotes:{
      "zh": {
        "risk": "新游戏接不上、广告主削减预算，或监管收紧，都可能拖慢收入增长。",
        "distortion": "预付算力费用会先减少现金流，投资涨跌会影响净利润。用港元股价和人民币利润算市盈率时，还要看汇率。",
        "growth": "玩家花的钱稳不稳？广告收入在涨吗，视频号能带来更多广告收入吗？",
        "balance": "买芯片和增加算力的支出有没有超出预期？营业利润率能否稳住？"
      },
      "en": {
        "risk": "Gaps between game launches, smaller ad budgets or tighter rules could slow revenue growth.",
        "distortion": "Prepaying for computing capacity reduces cash flow upfront. Investment gains and losses affect net income. Exchange rates matter when comparing a price in HKD with earnings in RMB.",
        "growth": "Is player spending holding steady? Are ad sales growing, including ads on Weixin Channels?",
        "balance": "Is Tencent spending more than expected on chips and computing capacity? Can operating margins hold up?"
      }
    },
    watchItems: [[["游戏和会员", "游戏和会员收入还能继续增长吗？"], ["Games and memberships", "Can gaming and membership revenue keep growing?"]], [["广告收入", "广告收入能跟上商家的投放需求吗？"], ["Ad revenue", "Is ad revenue keeping pace with advertiser demand?"]]],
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
    readingNotes:{
      zh:{growth:'付费客户和收入有没有一起增长',balance:'每收一元，花在算力上的钱有没有变少'},
      en:{growth:'Are paying customer numbers and revenue growing together?',balance:'Is compute spending falling per dollar of revenue?'}
    },
    watchItems: [[["营收增长", "付费客户和收入还能继续快速增长吗？"], ["Revenue growth", "Can paying customers and revenue keep growing quickly?"]], [["算力成本", "每收入一元，花在算力上的钱有没有变少？"], ["Compute costs", "Is Anthropic spending less on computing per dollar of revenue?"]]],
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
    ...(entry?.years?{years:entry.years,rev:entry.rev,prof:entry.prof}:{}),
    pie,period,per100Labels,per100:entry?.receipt??card.receipt,
    pieTitle:period?period+translate(' · 营收占比（约数）| · Revenue mix (rounded)'):translate('营收占比估算，层厚为示意|Estimated revenue mix. Layer sizes are approximate.'),
    per100Note:(menu29[id]?.receiptBackdrop ?? card.receiptBackdrop)?.note?.[en?'en':'zh'] ?? (entry?entry.note[lang]:translate(card.note))
  };
}

// A loss is a separate result, not a third slice of total spending.
function receiptCounts([cost,expenses,profit]){
  const first=Math.round(profit<0?100*cost/(cost+expenses):cost);
  const second=profit<0?100:Math.round(cost+expenses);
  return [first,second-first,100-second];
}

// Additional companies outside the 28-drink menu.
const ingredientNotes={
 tencent:[
 '这是最浓的茶底。玩家买游戏道具，用户为视频、音乐等会员服务付费。|The base comes from in-game purchases and subscriptions to services such as video and music.',
 '这是第二层茶。商家为收款付手续费，企业也会购买云服务。|Merchants pay processing fees and businesses buy cloud services.',
 '这一层靠广告添味。品牌付费在微信等平台展示广告。|Brands pay to place ads on WeChat and other platforms.',
 '杯顶的少量配料，合并了上述三类以外的收入。|A small topping covers revenue outside the three main categories.'],
 ant:[
 '这一层按客户地区划分。美国企业和开发者为 Claude 订阅或按调用量付费，是主要收入来源。|This is a geographic split. US customers account for most revenue through Claude subscriptions and usage fees.',
 '美国以外的客户也能订阅 Claude 或把模型接入自己的应用。海外收入增长能降低对单一市场的依赖。|Customers outside the US subscribe to Claude or integrate it into apps. International growth spreads demand across markets.'],
 spcx:[
 '家庭和企业购买星链终端，再按月支付上网费。设备卖一次，网络服务可以持续收费。|Households and businesses buy Starlink terminals and pay monthly for internet access. Service fees can recur for years.',
 '政府和企业付费把卫星或货物送入太空。发射安排和任务交付进度会影响这一层收入。|Governments and companies pay to launch satellites and cargo. Mission schedules affect when sales arrive.',
 '这里包括 xAI 和 X 的相关收入，例如模型服务和广告。训练模型、建设算力设施也需要大量投入。|This includes xAI and X activities such as model services and ads. Training models and building computing capacity require substantial investment.'],
 mo:[
 '经销商采购卷烟等传统产品，这是最大的收入来源。销量减少时，提价能否补上缺口很关键。|Distributors buy cigarettes and other combustible products. The key question is how far higher prices can offset falling volumes.',
 '经销商也采购口含烟草和尼古丁袋等产品。这个品类规模小，销售还受到监管和竞争影响。|Distributors also buy oral tobacco and nicotine pouches. This smaller category faces regulatory and competitive pressure.'],
 unh:[
 '个人、雇主和政府项目支付保费。联合健康需要承担约定的医疗费用，所以保费收入大，最后留下的利润可能很薄。|Individuals, employers and public programs pay premiums. Covering medical bills can leave a thin profit on a large revenue base.',
 '药房业务向患者或保险计划提供处方药。卖药时收到的钱计入产品收入，还要扣掉采购药品的成本。|Pharmacies supply prescriptions to patients and health plans. Product sales include amounts that go toward buying the drugs.',
 '医疗机构和保险计划会为诊疗、数据分析和管理服务付费。这里看的是提供服务收的钱。|Care delivery, data analysis and administration generate fees from patients, providers and health plans.',
 '收到保费到支付医疗账单之间，公司可以持有债券等资产赚取利息。这一层还包括其他收入。|Investments can earn interest while funds await claim payments. This slice also includes other income.'],
};

(()=>{
  const dialog=document.createElement('dialog');
  dialog.id='layerNote';
  dialog.className='recipe-overview';
  dialog.setAttribute('aria-labelledby','layerName');
  dialog.innerHTML=`<header><h2 id="layerName">${english?"Revenue mix":"营收占比"} · ${financials.period||(english?"Estimate":"估算")}</h2><button type="button" autofocus aria-label="${english?'Close':'关闭'}" class="dialog-close"></button></header>`;
  ingredients.forEach(([name,share,color],i)=>{
    const row=document.createElement('div');
    row.style.setProperty('--layer-color',color);
    const label=document.createElement('strong');
    const part=entry?.parts[i];
    const title=part?local(part.label):name;
    label.textContent=title+(english?' ('+percent(i)+')':'（'+percent(i)+'）');
    const copy=document.createElement('p');
    copy.textContent=part?local(part.copy):tr(ingredientNotes[id][i]);
    row.append(label,copy);
    dialog.append(row);
  });
  document.body.append(dialog);
  document.querySelectorAll('.ingredients button').forEach(button=>{
    button.onclick=()=>{
      dialog.showModal();
      dialog.scrollTop=0;
    };
  });
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  };
})();

// Additional companies outside the 28-drink menu.
const ingredientNotes={
 ant:[
 '茶底是按量收费。企业可以直接接入 Claude API，也可以通过云平台使用。比如用它做客服，处理的文字越多，通常费用越高。|Usage fees form the base. Companies can access Claude directly through its API or through a cloud platform. For a support chatbot, longer exchanges generally cost more.',
 '奶盖是订阅费。个人或团队按期付费，在套餐额度内使用 Claude。订阅者愿不愿意续费，决定了这部分收入能否持续。|Subscriptions are the cream on top. People and teams pay a recurring fee to use Claude within plan limits. Renewals keep that revenue coming in.'],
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
    const title=part?local(part.label):financials.pie[i][0];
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

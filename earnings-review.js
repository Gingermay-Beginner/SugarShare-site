/* Rehearsal only: previous quarterly figures stand in for a newly released report. */
(() => {
  const source='https://www.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf';
  const raw={current:{revenue:114477,services:31573,serviceCost:7593,cost:59657,opex:19189,other:504,tax:5424,net:30711},prior:{revenue:102466,services:28750,serviceCost:7106,cost:54125,opex:15914,other:377,tax:5338,net:27466}};
  const ratio=(value,total)=>value/total*100;
  const f=value=>value.toFixed(2);
  const netMargin=p=>ratio(p.net,p.revenue),serviceMargin=p=>ratio(p.services-p.serviceCost,p.services),serviceShare=p=>ratio(p.services,p.revenue);
  function render(id,en=false){
    if(id!=='aapl')return '';
    const t=(zh,english)=>en?english:zh,c=raw.current,p=raw.prior;
    const row=(label,value,max,unit,prior=false,attrs='')=>`<div class="er-row${prior?' er-prior':''}"><div class="er-row-heading"><span>${label}</span><strong ${attrs?'data-er-value':''}>${f(value)}${unit}</strong></div><div class="er-track"><i ${attrs?'data-er-bar':''} style="width:${value/max*100}%"></i></div></div>`;
    const pair=(fn,unit='%')=>row(t('对照期（演练）','Comparison (rehearsal)'),fn(p),100,unit,true)+row(t('本次财报（演练）','New results (rehearsal)'),fn(c),100,unit);
    const gross=100-ratio(c.cost,c.revenue),op=gross-ratio(c.opex,c.revenue),other=ratio(c.other,c.revenue),tax=ratio(c.tax,c.revenue),net=netMargin(c);
    const steps=[
      [t('收入','Revenue'),0,100,'100.00',''],
      [t('扣营业成本','Less cost of sales'),gross,100,'−'+f(ratio(c.cost,c.revenue)),'er-deduct'],
      [t('毛利','Gross profit'),0,gross,f(gross),''],
      [t('扣经营开支','Less operating costs'),op,gross,'−'+f(ratio(c.opex,c.revenue)),'er-deduct'],
      [t('营业利润','Operating profit'),0,op,f(op),''],
      [t('加其他净收入','Plus other income'),op,op+other,'+'+f(other),'er-add'],
      [t('扣所得税','Less income tax'),net,op+other,'−'+f(tax),'er-deduct'],
      [t('净利润','Net profit'),0,net,f(net),'er-final']
    ];
    return `<article id="earnings-review" class="earnings-review" tabindex="-1" data-review-lang="${en?'en':'zh'}"><div class="er-header"><h2>${t('本次财报演练','Earnings rehearsal')}</h2><span>${t("内容演练","Rehearsal")}</span></div><p class="er-period">${t('演练场景：假设本次财报刚刚公布','Scenario: suppose the upcoming results have just been released')}</p><div class="er-historical">${t('本次财报解读演练：借用FY2026 Q4及其同比数据，模拟本次财报发布后的解读。数字不代表FY2027 Q1实际业绩，也不是预测。','Earnings rehearsal: FY2026 Q4 and its comparative figures stand in for newly released results. These are not FY2027 Q1 actuals or a forecast.')}</div><div class="er-body"><section class="er-chart er-comparison"><h3>${t('收入更多，每100元也赚更多吗？','More revenue. More profit per $100?')}</h3><p class="er-sub">${t('模拟同比对照 · 数字借用上次报表','Simulated comparison · Figures borrowed from the previous report')}</p><div class="er-tabs" role="group" aria-label="${t('选择比较口径','Choose comparison')}"><button type="button" data-er-mode="revenue" aria-pressed="true">${t('收入金额','Revenue')}</button><button type="button" data-er-mode="margin" aria-pressed="false">${t('每100元净赚','Profit per $100')}</button></div><div class="er-bars">${row(t('对照期（演练）','Comparison (rehearsal)'),p.revenue/(en?1000:100),en?120:1200,t('亿美元','B USD'),true,'value')}${row(t('本次财报（演练）','New results (rehearsal)'),c.revenue/(en?1000:100),en?120:1200,t('亿美元','B USD'),false,'value')}</div><p class="er-scale" data-er-scale>${t('共同刻度：0–1,200亿美元','Shared scale: $0–120 billion')}</p><p class="er-insight" data-er-insight aria-live="polite">${t('收入同比增加11.7%，收进来的钱更多了。','Revenue rose 11.7% year over year.')}</p></section><details class="er-more"><summary>${t('再看利润怎么留下、服务占比怎么变','Explore profit and the Services mix')}</summary><section class="er-chart"><h3>${t('100元收入，怎样走到26.83元净利润？','From $100 of revenue to $26.83 of net profit')}</h3><p class="er-sub">${t('演练数据 · 每100元收入 · 原始报表为GAAP口径','Rehearsal data · Per $100 · Source figures are GAAP')}</p><div class="er-bridge">${steps.map(([label,start,end,number,cl])=>`<div class="er-bridge-row ${cl}"><span>${label}</span><div class="er-bridge-track"><i style="left:${start}%;width:${end-start}%"></i></div><strong>${number}</strong></div>`).join('')}</div><p class="er-scale">${t('共同刻度0–100元 · 细小金额不放大 · 分项舍入可能有0.01元尾差','Shared $0–100 scale; small amounts are not enlarged. Rounded lines may differ by $0.01.')}</p><p class="er-insight">${t('毛利还要承担经营开支、其他收支与税，才到净利润。','Gross profit still needs to cover operating costs, other items and tax.')}</p></section><section class="er-chart"><h3>${t('服务自身更赚钱，份量却略降','Services margin rose; its revenue share fell')}</h3><div class="er-mix"><section><h4>${t('服务自己的毛利率','Services gross margin')}</h4>${pair(serviceMargin)}<p class="er-sub">${t('分母：服务收入；扣除服务直接成本。','Services revenue is the denominator; direct Services costs are deducted.')}</p></section><section><h4>${t('占全公司收入的比例','Share of total revenue')}</h4>${pair(serviceShare)}<p class="er-sub">${t('分母：全公司收入；分子：服务收入。','Total revenue is the denominator; Services revenue is the numerator.')}</p></section></div><p class="er-scale">${t('每组共用0–100%刻度；两组指标的分母不同','Each pair uses a 0–100% scale. The two measures have different denominators.')}</p><p class="er-insight">${t('经营开支同比增加20.58%，高于收入11.72%的增幅；整体营业利润率从31.65%降至31.13%。','Operating costs grew 20.58%, faster than revenue at 11.72%. Company-wide operating margin moved from 31.65% to 31.13%.')}</p></section></details><p class="er-oneoff">${t('演练中还要单看：整体毛利率47.9%，其中关税退款带来约1个百分点的有利影响；不能直接当成长期经营改善。','Also separate: reported gross margin was 47.9%, including about one percentage point of benefit from tariff refunds. That is not evidence of a lasting operating improvement.')} <a href="https://www.apple.com/newsroom/2026/11/apple-reports-fourth-quarter-results/" target="_blank" rel="noopener noreferrer">${t('公司公告','Company release')} ↗</a></p><p class="er-source"><a href="${source}" target="_blank" rel="noopener noreferrer">${t('借用数据来源：FY2026 Q4财务报表 · 第1页','Borrowed figures: FY2026 Q4 statements · Page 1')} ↗</a><span>${t('比率由报表金额计算 · “元”仅作统一比例尺，不是汇率换算','Ratios calculated from reported amounts. Per-$100 figures are a common scale, not a currency conversion.')}</span></p><a class="er-next" data-earnings-link href="#earnings-watch">${t('回看这次演练要验证的两个问题','Return to the two questions this rehearsal checks')} →</a></div></article>`;
  }
  function init(root){
    if(!root)return;
    const en=root.dataset.reviewLang==='en',t=(zh,english)=>en?english:zh;
    root.addEventListener('click',event=>{
      const button=event.target.closest('[data-er-mode]');if(!button)return;
      const margin=button.dataset.erMode==='margin';
      const values=margin?[netMargin(raw.prior),netMargin(raw.current)]:[raw.prior.revenue/(en?1000:100),raw.current.revenue/(en?1000:100)],max=margin?100:en?120:1200;
      root.querySelectorAll('[data-er-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      root.querySelectorAll('[data-er-value]').forEach((v,i)=>v.textContent=f(values[i])+(margin?t('元',' dollars'):t('亿美元','B USD')));
      root.querySelectorAll('[data-er-bar]').forEach((bar,i)=>bar.style.width=values[i]/max*100+'%');
      root.querySelector('[data-er-scale]').textContent=margin?t('共同刻度：每100元收入中的0–100元','Shared scale: $0–100 of net profit per $100 of revenue'):t('共同刻度：0–1,200亿美元','Shared scale: $0–120 billion');
      root.querySelector('[data-er-insight]').textContent=margin?t('每100元净赚26.80 → 26.83元，比例几乎没变。','Net profit per $100 moved from $26.80 to $26.83: almost unchanged.'):t('收入同比增加11.7%，收进来的钱更多了。','Revenue rose 11.7% year over year.');
    });
  }
  window.SugarEarningsReview={render,init,raw};
})();

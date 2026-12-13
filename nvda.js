function renderNvidia(root, {english, step, tabs, cup, layers, amounts, onShelf}) {
  const t = (zh, en) => english ? en : zh;
  const [cost, other, profit] = amounts;
  const row = (title, body) => `<div class="nv-row"><strong>${title}</strong><p>${body}</p></div>`;
  const next = (path, label) => `<a class="nv-next" href="#c-nvda/${path}">${label} →</a>`;
  const intro = `
    <header class="nv-head"><div><small>NVIDIA · NVDA</small>
    <h2>${t('AI 时代的「算力军火商」','The chip supplier behind the AI boom')}</h2>
    ${t('高速成长 · 技术护城河深 · 高波动','Fast growth · High switching costs · Volatile')}</div>${cup}</header>
    <p>${t('AI 掀起淘金热，英伟达卖铲子。科技巨头建数据中心，找它买芯片和网络设备。开发者用惯了它的 CUDA 工具，也更难换到别家。','In the AI gold rush, NVIDIA sells the shovels. Tech giants buy its chips and networking gear for data centers. Developers who rely on its CUDA tools face a costly switch.')}</p>
    <section class="nv-risk"><h3>${t('喝前须知 · 这杯很甜，先看三个坑','Before you sip · Three risks')}</h3>
    ${row(t('太依赖几个大金主','A few big spenders'),t('几家大客户只要把机房建设往后推，芯片订单就可能跟着推迟。','If major customers delay building data centers, chip orders could slip too.'))}
    ${row(t('客户也在抢生意','Customers compete, too'),t('谷歌、亚马逊一边买芯片，一边自己造。自研芯片能接下的任务越多，留给英伟达的订单就可能越少。','Google and Amazon design chips of their own. Each workload they move in-house could mean fewer orders for NVIDIA.'))}
    ${row(t('赚得太好，也容易看走眼','Peak profits can fool you'),t('如果今年恰好是利润高峰，拿这一年的利润算，股价就容易显得便宜。','If earnings are at a peak, using them to judge the price can make shares look cheap.'))}</section>
    <aside>${t('这杯最怕什么？AI 依然很火，但大客户觉得手里的芯片暂时够用了。','The biggest worry? AI stays popular, but customers decide they have enough chips for now.')}</aside>
    <h3>${t('配料表 · 钱从哪里来？','Ingredients · Who pays?')}</h3>${layers}
    <p>${t('每 100 美元收入，约 88 美元来自数据中心，包括算力芯片和网络设备。游戏显卡这个老本行，如今只占约 9 美元。','Data centers account for about $88 of every $100 in sales, including chips and networking. Gaming, once the main business, contributes about $9.')}</p>
    <section class="nv-ticket"><h3>${t('利润小票 · 超高糖','Profit receipt · Extra sweet')}</h3>
    ${[[t('营业收入','Sales'),100],[t('产品成本','Cost of sales'),-cost],[t('其余净支出（含研发、税费）','Other net costs incl. R&D and tax'),-other],[t('净利润','Net income'),profit]].map(([label,value])=>`<div>${label}<b>${value<0?'−':''}$${Math.abs(value)}</b></div>`).join('')}</section>
    <small>${t('配料与小票按','Rounded figures from')} <a href="https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2025/">${t('英伟达 2025 财年业绩','NVIDIA FY2025 results')}</a> ${t('估算，单位为美元。','(USD).')}</small>
    <details><summary>${t('招牌秘方 · 客户为什么难换芯片？','Secret recipe · Why is switching hard?')}</summary>
    ${t('不少团队花了多年，用 CUDA 写程序、调性能。换芯片时，部分代码要重写，速度和稳定性也得重新验证。这些转换成本就是英伟达的一道护城河。','Teams spend years tuning software with CUDA. Switching chips can mean rewriting code and retesting speed and reliability. That cost helps protect NVIDIA’s business.')}</details>
    ${next('price',t('这么赚钱，这杯贵不贵？','How pricey is this cup?'))}`;

  const price = `
    <small>${t('价格温度计 · 教学示例，非实时行情','Valuation · Illustrative figures')}</small>
    <h2>${t('每赚 1 块，市场愿意付多少？','What does $1 of earnings cost?')}</h2>
    <p>${t('用股价除以过去 12 个月的每股利润，就是滚动市盈率。','Divide the share price by earnings per share over the last 12 months to get the trailing P/E.')}</p>
    <div class="nv-scale">${t('英伟达','NVIDIA')} <b>14×</b><div style="width:60.87%"></div>S&P 500 <b>23×</b><div></div></div>
    <aside>${t('倍数低于大盘，但利润能守住吗？如果正赶上利润高峰，这杯看起来就会格外便宜。','Below the market, but can profits hold up? Peak earnings can make the price look unusually low.')}</aside>
    <details><summary>${t('用一家奶茶店算一下','Try the tea shop example')}</summary>${t('花 1,400 万买下一年赚 100 万的店，相当于付了 14 倍利润。如果明年只赚 50 万，同样的买价就是 28 倍。','Pay $14 million for a shop earning $1 million and you pay 14 times earnings. If profits fall to $500,000, that same price is 28 times earnings.')}</details>
    <h3>${t('调一调 · 股价不变，利润变了呢？','Hold the price steady. Change profits.')}</h3>
    <section class="nv-model"><output aria-live="polite"></output>
    <div class="nv-pearls" aria-hidden="true"></div>
    <small>${t('每颗珍珠代表一年的每股利润，末颗按比例填充。','Each pearl represents one year of earnings per share. The last can be fractional.')}</small>
    <input type="range" min="50" max="200" step="5" value="100" aria-label="${t('每股利润相对基准的百分比','Earnings per share as a percentage of baseline')}">
    <div class="nv-options">${[50,100,150,200].map((n,i)=>`<button data-profit="${n}">${t(['减半','不变','增五成','翻倍'][i],['Half','Same','+50%','Double'][i])}</button>`).join('')}</div></section>
    <p>${t('这里假设每股利润变化，只看倍数怎么变。实际回报还取决于买卖价格和分红。','This exercise varies earnings per share. Your return also depends on trading prices and dividends.')}</p>
    ${next('bet',t('这杯在赌什么？','What needs to go right?'))}`;

  const watch = `
    <h2>${t('这杯在赌什么？','What needs to go right?')}</h2>
    ${row(t('AI 的胃口还会变大','Demand keeps growing'),t('科技巨头愿意继续扩建机房，新增预算也能变成芯片订单。','Tech giants keep building data centers and that spending translates into chip orders.'))}
    ${row(t('招牌依然够硬','Customers stick around'),t('即使大客户自己做芯片，关键任务仍愿意交给英伟达。','Customers still choose NVIDIA for key workloads even as they build their own chips.'))}
    ${row(t('这杯还能保持高甜度','Margins hold up'),t('竞争加剧时，英伟达仍有能力守住售价，消化新品带来的成本。','NVIDIA can defend prices and absorb the costs of new products as competition grows.'))}
    <h3>${t('下次财报，盯紧两个信号','Two checks for next quarter')}</h3>
    ${row(t('大客户还愿意砸钱吗？','Are customers still spending?'),t('看微软、谷歌、亚马逊和 Meta 的资本开支计划。多家一起下调预算，订单可能承压。即使预算增加，也要看有多少花在芯片上。','Compare spending plans from Microsoft, Google, Amazon and Meta. Broad cuts could hurt orders. If budgets rise, check how much goes to chips.'))}
    ${row(t('英伟达还能保持这么甜吗？','Can NVIDIA keep its edge?'),t('对照数据中心收入增速和公司毛利率。收入增长、毛利率稳定是好信号。如果增速放缓、毛利率连降，留意降价压力和新品成本。','Check data center growth alongside company gross margin. Growth with steady margins is encouraging. Slower growth and falling margins call for a closer look at pricing and launch costs.'))}
    <aside>${t('一句话记住这杯：英伟达靠算力赚钱，最值得追问的是，大客户下一笔预算会花在哪家的芯片上？','Remember this cup by asking one question. Whose chips will customers spend their next dollar on?')}</aside>
    <button class="btn" ${onShelf?'data-nav="jar"':'data-add="nvda"'}>${onShelf?t('查看奶茶架','View shelf'):t('加入自选 · 放上奶茶架','Add to my shelf')}</button>
    <a class="nv-next" href="./nvda-check.html">${t('查看财报复查清单','Open earnings checklist')} →</a>`;

  root.innerHTML = tabs + `<article class="card nv" id="card-nvda">${[intro,price,watch][step]}</article>`;
  if(step !== 1) return;
  const slider = root.querySelector('.nv-model input');
  const buttons = root.querySelectorAll('[data-profit]');
  function update() {
    const percent = Number(slider.value);
    const multiple = 1400 / percent;
    slider.setAttribute('aria-valuetext', percent + '%');
    root.querySelector('output').textContent = t('每股利润','EPS') + ' × ' + percent/100 + ' → ' + Number(multiple.toFixed(1)) + '×';
    root.querySelector('.nv-pearls').innerHTML = Array.from({length:Math.ceil(multiple)},(_,i)=>
      `<i style="--fill:${Math.min(1,multiple-i)*100}%"></i>`).join('');
    buttons.forEach(button=>button.setAttribute('aria-pressed',button.dataset.profit===slider.value));
  }
  slider.oninput = update;
  buttons.forEach(button=>button.onclick=()=>{ slider.value=button.dataset.profit; update(); });
  update();
}

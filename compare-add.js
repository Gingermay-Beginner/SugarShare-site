/* 「拿尺子比一比」的添加按钮：读者输入公司名或股票代码，从下面的预设名单里加一行。
   名单是静态的：动态市盈率 = 股价 ÷ 分析师预估的明年每股净赚，数据日期见 PE_ASOF。
   页面需要：makeStraws（能重复调用）、一个 .addco 区块（input + button + datalist + 提示）。 */
(function () {
  const PE_ASOF = { zh: '2026 年 12 月 11 日', en: 'December 11, 2026' };
  // [代码, 中文名, English name, 拼音和别名, 动态市盈率]
  const LIST = [
    ['NVDA','英伟达','NVIDIA','yingweida ywd nvidia',8.83],['GOOGL','谷歌','Google','guge alphabet goog google',19.57],['MSFT','微软','Microsoft','weiruan microsoft',21.18],
    ['META','Meta','Meta','meta facebook lianshu',21.15],['AMZN','亚马逊','Amazon','yamaxun ymx amazon',25.48],['COST','好市多','Costco','haoshiduo kaishike costco',45.58],
    ['0700','腾讯','Tencent','tengxun tx tencent 00700 700',10.67],['002594','比亚迪（A 股）','BYD (A-share)','biyadi byd 002594 1211 01211',14.1],['AAPL','苹果','Apple','pingguo apple',35.97],['TSLA','特斯拉','Tesla','tesila tsl tesla',164.19],
    ['WMT','沃尔玛','Walmart','woerma wem walmart',39.98],['TGT','塔吉特','Target','tajite target',17.06],['HD','家得宝','Home Depot','jiadebao homedepot',22.42],
    ['BABA','阿里巴巴','Alibaba','alibaba albb ali 9988',10.33],['NTES','网易','NetEase','wangyi netease 9999',11.29],['PDD','拼多多','PDD','pinduoduo pdd temu',7.5],
    ['JD','京东','JD.com','jingdong jd',7.21],['BIDU','百度','Baidu','baidu bd',16.39],['AMD','AMD','AMD','amd chaowei',27.9],['AVGO','博通','Broadcom','botong broadcom',17.76],
    ['TSM','台积电','TSMC','taijidian tjd tsmc 2330',15.95],['INTC','英特尔','Intel','yingteer intel',39.21],['ORCL','甲骨文','Oracle','jiaguwen oracle',11.4],
    ['NFLX','奈飞','Netflix','naifei netflix',17.28],['PLTR','Palantir','Palantir','palantir',78.01],['LLY','礼来','Eli Lilly','lilai elililly lilly',29.41],
    ['JNJ','强生','Johnson & Johnson','qiangsheng johnson jnj',24.14],['UNH','联合健康','UnitedHealth','lianhejiankang unitedhealth',15.04],['PG','宝洁','Procter & Gamble','baojie procter',24.4],
    ['KO','可口可乐','Coca-Cola','kekoukele coke cocacola cola',27.14],['PEP','百事','PepsiCo','baishi pepsi',15.82],['MCD','麦当劳','McDonald’s','maidanglao mcdonalds',21.31],
    ['SBUX','星巴克','Starbucks','xingbake starbucks',32.07],['NKE','耐克','Nike','naike nike',28.15],['DIS','迪士尼','Disney','dishini disney',17.28],
    ['BRK.B','伯克希尔·哈撒韦','Berkshire Hathaway','bokexier berkshire brkb',24.17],['MO','奥驰亚','Altria','aochiya altria',12.77],['V','Visa','Visa','visa',28.57],
    ['MA','万事达','Mastercard','wanshida mastercard',29.72],['JPM','摩根大通','JPMorgan Chase','mogendatong jpmorgan',12.14]];
  const norm = s => (s || '').toString().toLowerCase().replace(/[\s.·\-]/g, '');
  const find = q => {
    const n = norm(q); if (!n) return null;
    return LIST.find(c => norm(c[0]) === n || norm(c[1]) === n || norm(c[2]) === n)
      || LIST.find(c => norm(c[1]).includes(n) || norm(c[2]).includes(n) || c[3].split(' ').some(a => a && norm(a) === n));
  };
  window.tgAddCompare = function (o) {
    const { box, hs, rows, max, draw, lang } = o;
    const zh = lang !== 'en';
    const inp = box.querySelector('input'), btn = box.querySelector('button'), msg = box.querySelector('.addmsg'), dl = box.querySelector('datalist');
    dl.innerHTML = LIST.map(c => `<option value="${zh ? c[1] : c[2]}">${c[0]}</option>`).join('');
    let R = rows.slice(), M = max;
    const redraw = () => draw(hs, R, M);
    const add = () => {
      const c = find(inp.value);
      if (!c) { msg.textContent = zh ? `名单里还没有「${inp.value.trim()}」。现在能加的是美股和中概股里常见的几十家，可以从下拉里选。` : `“${inp.value.trim()}” isn’t on the list yet. You can add dozens of common US-listed companies; pick one from the dropdown.`; return; }
      const name = zh ? c[1] : c[2];
      if (R.some(r => r.who === name)) { msg.textContent = zh ? `${name} 已经在上面了。` : `${name} is already shown.`; return; }
      R.push({ y: c[4], who: name, how: (zh ? '你加的 · ' : 'You added · ') + c[0], t: 'add', v: String(Math.round(c[4])), add: 1 });
      const CAP = Math.max(max, 60); M = Math.max(M, Math.min(CAP, Math.ceil((c[4] + 2) / 10) * 10));
      redraw();
      msg.textContent = zh ? `按 ${PE_ASOF.zh}的动态市盈率，${name}约 ${Math.round(c[4])} 年${c[4] > CAP ? '，太长了，图里只画到 ' + M + ' 年' : ''}。` : `On forward P/E as of ${PE_ASOF.en}, ${name} is about ${Math.round(c[4])} years${c[4] > CAP ? '; too long to draw in full, so the picture stops at ' + M : ''}.`;
      inp.value = '';
    };
    btn.addEventListener('click', add);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    hs.addEventListener('click', e => {
      const b = e.target.closest('.rm'); if (!b) return;
      R.splice(+b.dataset.i, 1); M = Math.max(max, ...R.filter(r => r.add).map(r => Math.min(Math.max(max, 60), Math.ceil((r.y + 2) / 10) * 10)));
      redraw(); msg.textContent = '';
    });
  };
})();

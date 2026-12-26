// Run from the site root with node tests/brew-consistency.cjs
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const read = file => readFileSync(file,'utf8');
const data = (read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n');
const home = read('home.js');
// Literal overlap is testable. Review meaning separately against the receipt and front copy.
function phrases(text){
  const value=text.normalize('NFKC').toLowerCase();
  return [...Array.from(value.matchAll(/(?=([\p{Script=Han}]{2}))/gu),m=>m[1]),
    ...(value.match(/[a-z]{2,}/g)??[])];
}
const walletLabels=new Map([
  ['印钞机','Cash Machine'],['钱包稳健','Steady Cash'],['薄利走量','Thin-Margin Volume'],
  ['钱包波动','Choppy Wallet'],['投入摊薄','Spend Drag'],['钱包吃紧','Squeezed Wallet'],['倒贴阶段','Cash Drain']
]);
for(const [lang,file] of ['index.html','en/index.html'].entries()){
  const html = read(file);
  const constants = html.match(/const CARDS = \{[\s\S]*?\n};/)[0];
  const compare = html.match(/function compareCard\(id\)\{[\s\S]*?\n}/)[0];
  const menu = home.slice(home.indexOf('const drinkGroups='),home.indexOf('function returnCupCard'));
  const lib = new Function(data+'\n'+constants+'\n'+compare+'\n'+menu+
    '\nreturn {brews,menu29,brewFinancials,brewBands,receiptCounts,receiptMatrix,compareCard,drinkGroups,orderDrinkGroup}')();
  for(const [rows,counts,red] of [
    [[40,35,25],[40,35,25],0],[[40,60,0],[40,60,0],0],
    [[40,80,-20],[40,60,0],20],[[105,12,-17],[100,0,0],17],
    [[60.5,954.8,-915.3],[61,39,0],915]
  ]){
    assert.deepEqual(lib.receiptCounts(rows),counts);
    const matrix=lib.receiptMatrix(rows,'grid',lang);
    assert.equal(matrix.split('<i></i>').length-1,red);
    assert.equal(matrix.includes('scrollable'),red>100);
    assert.doesNotMatch(matrix,/loss-hint|上下滑动查看更多|Scroll to see more/);
    if(red>100)assert.match(matrix,/^<div class="receipt-stack scrollable"[^>]*>grid\s*<div class="loss-grid"/);
  }
  const baba=lib.compareCard('baba');
  assert.ok(['2023','2024','2025'].every(y=>baba.years.includes(y)&&lib.compareCard('shop').years.includes(y)));
  assert.equal(baba.reportingCurrency,'CNY');
  assert.equal(baba.rev[baba.years.indexOf('2025')],9963.47);
  assert.match(html,/\.rev-history\{background:transparent;/);
  const ids = Object.keys(lib.brews);
  // These checks catch missing or swapped translations. Compare meaning in review.
  for(const id of ids){
    const card=lib.menu29[id]??lib.brews[id];
    if(!card.nickname&&!card.tags)continue;
    for(const key of ['nickname','tags']){
      const pair=card[key];
      assert.equal(pair?.length,2,id+' '+key);
      assert.match(pair[0],/\p{Script=Han}/u,id+' '+key+' zh');
      assert.doesNotMatch(pair[1],/\p{Script=Han}/u,id+' '+key+' en');
      assert.match(pair[1],/[A-Za-z]/,id+' '+key+' en');
    }
    for(const labels of card.tags)assert.equal(labels.split(' · ').filter(label=>label.trim()).length,2,id);
  }
  const listed=lib.drinkGroups.flatMap(group=>group[2]);
  assert.equal(listed.length,new Set(listed).size);
  for(const id of ['unh','brkb','trip']){
    assert.ok(!listed.includes(id));
    assert.ok(lib.brews[id] && lib.compareCard(id).name);
  }
  // Preserve exact symbol priority even when another travel company uses "trip" as an alias.
  const search=new Function('menu29','en',home.slice(home.indexOf('function addMenuSearch'),home.indexOf('const searchGlyph'))+
    `const CARDS={ctrip:{}}, SEARCH_POOL=[{id:'ctrip',name:'Trip.com',keys:'ctrip trip tcom',mkt:'TCOM',does:'',seen:''}];
    addMenuSearch(SEARCH_POOL,en);`+html.slice(html.indexOf('const normQ='),html.indexOf('let searchQ='))+
    'return searchCompanies;')(lib.menu29,Boolean(lang));
  for(const q of ['Trip Adviser','Tripadvisor','TRIP','猫途鹰','maotuying'])assert.equal(search(q)[0]?.id,'trip',q);
  assert.equal(search('TCOM')[0]?.id,'ctrip');
  const env={};
  new Function('window',read('earnings-follow-data.js'))(env);
  const calendar=env.SugarEarnings;
  calendar.companies={tsm:{start:"2027-01-11",end:"2027-01-15"}};
  const tech=lib.drinkGroups.find(group=>group[1]==='AI & Core Tech')[2];
  const order=date=>lib.orderDrinkGroup(tech,calendar,date);
  assert.deepEqual(order('2026-12-26').slice(0,2),['ant','nvda']);
  assert.deepEqual(order('2026-12-28').slice(0,2),['ant','tsm']);
  assert.deepEqual(order('2027-01-01').slice(0,2),['ant','tsm']);
  assert.deepEqual(order('2027-01-02').slice(0,2),['tsm','nvda']);
  const review={published:true,url:'./review.html',publishedOn:'2026-12-28'};
  calendar.companies.pltr={review};
  assert.deepEqual(order('2026-12-30'),['ant','pltr','nvda','msft','googl','meta','amzn','tsm']);
  assert.deepEqual(order('2026-12-31').slice(0,2),['ant','tsm']);
  review.published=false;
  assert.deepEqual(order('2026-12-30').slice(0,2),['ant','tsm']);
  assert.deepEqual(order('2026-12-25'),tech);
  assert.deepEqual(lib.drinkGroups.find(group=>group[1]==='Transaction Tolls')[2],['visa','shop','pypl','coin']);
  const renderHome=new Function('document','brews','menu29',home.slice(0,home.indexOf('function cupPreview'))+
    '\nreturn {homeTags,brewLink,companyLabels}')({documentElement:{lang:lang?'en':'zh-CN'}},lib.brews,lib.menu29);
  for(const id of listed){
    assert.ok(lib.brews[id],id);
    assert.doesNotMatch(renderHome.homeTags(id),/undefined/,id);
  }
  const ant=renderHome.homeTags('ant');
  assert.ok(ant.includes(lang?'Frontier Compute Brew':'前沿算力杯'));
  const claude=lib.brews.ant, locale=lang?'en':'zh';
  assert.ok(claude.takeaway[lang] && claude.intro.split('|')[lang]);
  const badges=lang?['Cloud Channels','Compute Commitments']:['云渠道','算力承诺'];
  const receipt=lib.brewFinancials('ant',Boolean(lang));
  assert.equal(receipt.receiptPeriod,'FY2025');
  assert.equal(receipt.receiptBasis,'US GAAP');
  assert.deepEqual(receipt.receiptBadges,lang?['Data Center Bills','Cash Drain']:['机房账单','倒贴阶段']);
  assert.equal(receipt.per100Note,claude.receiptBackdrop.receipt_line[locale]);
  const length=lang?receipt.per100Note.split(/\s+/).length:receipt.per100Note.replace(/\p{P}/gu,'').length;
  assert.ok(lang?length>=14&&length<=26:length>=18&&length<=30);
  assert.doesNotMatch(receipt.per100Note,/渠道分成|channel cuts|机房租赁|cloud leases/i);
  assert.equal(receipt.per100.reduce((sum,value)=>sum+Math.round(value*10),0),1000);
  assert.deepEqual(claude.tags[lang].split(' · '),badges);
  for(const field of ['risk','distortion','growth','balance'])assert.ok(claude.readingNotes[locale][field]);
  assert.deepEqual(claude.shares,[3796,789].map(n=>Number((100*n/4585).toFixed(1))));
  assert.equal(claude.receipt[2],Number((-41965*100/4585).toFixed(1)));
  assert.equal(ant.match(/class="flavor-tag"/g).length,2);
  assert.equal(renderHome.brewLink('ant'),lang?'../brew.html?id=ant&pearls=0&lang=en#taste':'./brew.html?id=ant&pearls=0#taste');
  for(const id of ids){
    const detail=lib.brewFinancials(id,Boolean(lang));
    assert.match(detail.receiptFiling,/^https:\/\//,id+' missing filing for '+detail.receiptPeriod);
    assert.equal(detail.receiptFiling,lib.brewFinancials(id,!lang).receiptFiling,id);
    const filingYear=detail.receiptFiling.match(/-(20\d{2})\d{4}(?:x20f)?\.htm$/);
    if(filingYear)assert.equal(detail.receiptPeriod,'FY'+filingYear[1],id);
    const badges=detail.receiptBadges;
    assert.equal(badges.length,2,id);
    assert.ok(badges.every(label=>label.trim()),id);
    const front=lib.menu29[id]??lib.brews[id];
    const nickname=front.nickname?.[lang]??front.title?.split('|')[lang]??'';
    const frontTerms=new Set([nickname,...renderHome.companyLabels(id),front.takeaway?.[lang]??''].flatMap(phrases));
    const overlap=badges.flatMap(phrases).filter(term=>frontTerms.has(term));
    assert.deepEqual(overlap,[],id+' '+locale+' repeated receipt terms: '+overlap.join(', '));
    const wallet=lib.brewFinancials(id,false).receiptBadges[1];
    assert.ok(walletLabels.has(wallet),id);
    assert.equal(badges[1],lang?walletLabels.get(wallet):wallet,id);
    const card=lib.compareCard(id);
    const bands=lib.brewBands(id);
    assert.deepEqual(card.pie,detail.pie,id);
    assert.deepEqual(card.pie.map(p=>p[1]),bands,id);
    assert.ok(Math.abs(bands.reduce((a,b)=>a+b)-100)<1e-6,id);
    assert.ok(card.pie.length<=5&&card.pie.every(([label,weight,text])=>label&&weight>0&&text.includes('%')),id);
    for(const p of lib.menu29[id]?.parts??[])assert.ok(p.short&&p.copy[lang],id);
    assert.deepEqual(card.per100,detail.per100,id);
    assert.deepEqual(card.per100Labels,detail.per100Labels,id);
    assert.ok(Math.abs(card.per100.reduce((a,b)=>a+b)-100)<0.001,id);
    const counts=lib.receiptCounts(card.per100);
    assert.equal(counts.reduce((a,b)=>a+b),100,id);
    assert.ok(counts.every(n=>Number.isInteger(n)&&n>=0),id);
    if(card.per100[2]<0)assert.equal(counts[2],0,id);
  }
  assert.deepEqual(lib.brewBands('amzn'),[38,24,18,16,4]);
  console.log(file,listed.length,'home cards,',ids.length,'company recipes and receipts passed');
}
const snapshot=JSON.parse(read('data/v1/companies.public.json'));
const boot=new Function(read('brews.js')+'\nreturn {installCards,menu29,brews}')();
assert.throws(()=>boot.installCards({...snapshot,schemaVersion:2}));
const broken=structuredClone(snapshot);
broken.companies.UNH.zh.tags=[];
assert.throws(()=>boot.installCards(broken));
assert.equal(Object.keys(boot.menu29).length,0);
snapshot.companies.AAPL.zh.micro_conclusion='Edited in public JSON';
boot.installCards(snapshot);
assert.equal(boot.menu29.aapl.takeaway[0],'Edited in public JSON');
for(const {id,zh,en} of Object.values(snapshot.companies)){
  assert.deepEqual(boot.menu29[id].tags,[zh,en].map(copy=>copy.tags.join(' · ')));
  assert.equal(boot.brews[id].name,zh.company_name+'|'+en.company_name);
}

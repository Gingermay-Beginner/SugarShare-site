// Run from the site root with node tests/brew-consistency.cjs
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const read = file => readFileSync(file,'utf8');
const data = (read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n');
const home = read('home.js');
for(const [lang,file] of ['index.html','en/index.html'].entries()){
  const html = read(file);
  const constants = html.match(/const CARDS = \{[\s\S]*?\n};/)[0];
  const compare = html.match(/function compareCard\(id\)\{[\s\S]*?\n}/)[0];
  const menu = home.slice(home.indexOf('const drinkGroups='),home.indexOf('function returnCupCard'));
  const lib = new Function(data+'\n'+constants+'\n'+compare+'\n'+menu+
    '\nreturn {brews,menu29,brewFinancials,brewBands,receiptCounts,compareCard,drinkGroups,orderDrinkGroup}')();
  const baba=lib.compareCard('baba');
  assert.deepEqual(baba.years,lib.compareCard('shop').years);
  assert.equal(baba.reportingCurrency,'CNY');
  assert.equal(baba.rev[baba.years.indexOf('2025')],9963.47);
  assert.match(html,/\.rev-history\{background:transparent;/);
  const ids = Object.keys(lib.brews);
  const listed=lib.drinkGroups.flatMap(group=>group[2]);
  assert.equal(listed.length,new Set(listed).size);
  for(const id of ['unh','brkb']){
    assert.ok(!listed.includes(id));
    assert.ok(lib.brews[id] && lib.compareCard(id).name);
  }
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
    '\nreturn {homeTags,brewLink}')({documentElement:{lang:lang?'en':'zh-CN'}},lib.brews,lib.menu29);
  for(const id of listed){
    assert.ok(lib.brews[id],id);
    assert.doesNotMatch(renderHome.homeTags(id),/undefined/,id);
  }
  const ant=renderHome.homeTags('ant');
  assert.ok(ant.includes(lang?'Claude’s House Blend':'前沿算力杯'));
  const claude=lib.brews.ant, locale=lang?'en':'zh';
  assert.ok(claude.takeaway[lang] && claude.intro.split('|')[lang]);
  const badges=lang?['Compute Commitments','Spend-Diluting']:['算力承诺','投入摊薄'];
  assert.deepEqual(claude.receiptBackdrop.badges[locale],badges);
  assert.deepEqual(claude.tags[lang].split(' · '),badges);
  for(const field of ['risk','distortion','growth','balance'])assert.ok(claude.readingNotes[locale][field]);
  assert.deepEqual(claude.shares,[3796,789].map(n=>Number((100*n/4585).toFixed(1))));
  assert.equal(claude.receipt[2],Number((-41965*100/4585).toFixed(1)));
  assert.equal(ant.match(/class="flavor-tag"/g).length,2);
  assert.equal(renderHome.brewLink('ant'),lang?'../brew.html?id=ant&pearls=0&lang=en#taste':'./brew.html?id=ant&pearls=0#taste');
  for(const id of ids){
    const detail=lib.brewFinancials(id,Boolean(lang));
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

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
  const menu = home.match(/const drinkGroups=\[[\s\S]*?\n\];/)[0];
  const lib = new Function(data+'\n'+constants+'\n'+compare+'\n'+menu+
    '\nreturn {brews,menu29,brewFinancials,brewBands,receiptCounts,compareCard,drinkGroups}')();
  const baba=lib.compareCard('baba');
  assert.deepEqual(baba.years,lib.compareCard('shop').years);
  assert.equal(baba.reportingCurrency,'CNY');
  assert.equal(baba.rev[baba.years.indexOf('2025')],9963.47);
  assert.match(html,/\.rev-history\{background:transparent;/);
  const ids = Object.keys(lib.brews);
  const listed=lib.drinkGroups.flatMap(group=>group[2]);
  assert.equal(listed.length,new Set(listed).size);
  for(const id of listed)assert.ok(lib.brews[id],id);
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

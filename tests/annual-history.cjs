// Run from the site root with node tests/annual-history.cjs
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const read=file=>readFileSync(file,'utf8');
const lib=new Function(read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n'+read('annual-history.js')+
  '\nreturn {brews,brewFinancials,annualHistory,historyMoney,historyReadout}')();
const saved=JSON.parse(read('data/v1/annual-history.json')).companies;
const covered=Object.keys(lib.brews).filter(id=>id!=='spcx');
assert.equal(covered.length,34);
for(const id of covered){
  const data=lib.brewFinancials(id,false),n=data.years?.length;
  assert.ok(n>=(id==='ant'?3:5)&&n<=10,id+' years');
  for(const key of ['rev','prof','cost'])assert.equal(data[key].length,n,id+' '+key);
  data.years.forEach((y,i)=>i&&assert.equal(Number(y),Number(data.years[i-1])+1,id+' consecutive'));
  // The latest years must agree with the receipt shown on the same page.
  const i=data.years.indexOf(data.receiptPeriod.slice(2));
  assert.notEqual(i,-1,id+' receipt year');
  assert.ok(Math.abs(data.prof[i]/data.rev[i]*100-data.per100[2])<=.06,id+' margin differs from its receipt');
  if(data.cost[i]!=null)assert.ok(Math.abs(data.cost[i]/data.rev[i]*100-data.per100[0])<=.06,id+' cost differs from its receipt');
  for(const en of [false,true]){
    const html=lib.annualHistory(data,en);
    const readout=lib.historyReadout(data,n-1,en);
    assert.doesNotMatch(readout,/每卖|every \$100/);
    assert.equal(readout.split('<strong>').length-1,3);
    data.years.forEach((year,j)=>{
      const pct=Math.round(data.prof[j]/data.rev[j]*1000)/10;
      assert.ok(lib.historyReadout(data,j,en).includes(`<span>${en?'Net margin':'净利率'}</span><strong>${pct}%</strong>`),id+' '+year);
    });
    assert.equal(html.split('data-year=').length-1,n,id);
    const points=[...html.matchAll(/class="margin-trend"[^>]+--point:([\d.]+)px/g)].map(m=>Number(m[1]));
    assert.equal(points.length,n,id);
    const margins=data.prof.map((v,j)=>Math.round(v/data.rev[j]*1000));
    points.forEach((y,j)=>{
      assert.ok(y>=6.99&&y<=41.01,id);
      if(j)assert.ok(Math.sign(y-points[j-1])===Math.sign(margins[j-1]-margins[j]),id);
    });
    assert.doesNotMatch(html,/NaN|undefined|Infinity|null/,id);
    if(en)assert.doesNotMatch(html,/\p{Script=Han}/u,id);
    const legend=html.match(/class="years-legend">([\s\S]*?)<\/div>/)[1];
    assert.deepEqual([...legend.matchAll(/<span class="(\w+)">([^<]+)<\/span>/g)].map(m=>m.slice(1)),
      [['sales',en?'Revenue':'营收'],['profit',en?'Net profit':'净利润'],['loss',en?'Net loss':'净亏损']],id);
    assert.deepEqual([...html.matchAll(/<i class="year-(profit|loss)"/g)].map(m=>m[1]),
      data.prof.map(v=>v<0?'loss':'profit'),id+' actual results');
  }
}
assert.equal(lib.annualHistory(lib.brewFinancials('spcx',false),false),'');
const ant=lib.brewFinancials('ant',false);
assert.deepEqual(ant.years,['2023','2024','2025']);
assert.deepEqual(ant.rev,[0.41,3.86,45.85]);
assert.deepEqual(ant.prof,[-15.31,-83.09,-419.65]);
assert.equal(ant.receiptFiling,saved.ANT.source);
for(const k of ['years','rev','prof','cost','reportingCurrency'])assert.deepEqual(ant[k],saved.ANT[k]);
// Altria lives in brews.js, so keep its copy in step with the data file.
for(const key of ['years','rev','prof','cost','reportingCurrency'])assert.deepEqual(lib.brews.mo[key],saved.MO[key]);
assert.equal(lib.historyMoney(38090.54,'TWD',true),'NT$3.81T');
assert.equal(lib.historyMoney(38090.54,'TWD',false),'3.81 万亿新台币');
assert.equal(lib.historyMoney(.05,'USD',true),'$5M');
assert.match(lib.historyReadout(lib.brewFinancials('trip',false),4,false),/2020 财年.*营收.*净亏损.*2\.89 亿美元/);
// Compare: currencies other than USD and CNY convert, and every company has a margin for a shared year.
const context={window:{}};
const cmp=new Function('window','localStorage','document','location',read('comparison.js')+'\nreturn window.SugarComparison;')({}, {getItem:()=>null}, {documentElement:{lang:'en'},currentScript:{src:'http://x/'}}, {hostname:'x',search:''});
assert.ok(Math.abs(cmp.convertMoney(330.54,'TWD','USD',7)-10)<1e-9);
assert.ok(Math.abs(cmp.convertMoney(10,'EUR','CNY',7)-74.865)<1e-9);
for(const id of covered)for(const year of ['2022','2023','2024','2025']){
  const card=cmp.marginForYear(id,lib.brewFinancials(id,false),year);
  if(id==='ant'&&year==='2022'){assert.equal(card.per100,null);assert.equal(card.netMargin,undefined);continue}
  assert.ok(Number.isFinite(card.per100?.[2]??card.netMargin),id+' '+year);
  if(card.per100)assert.ok(Math.abs(card.per100.reduce((a,b)=>a+b)-100)<.11,id+' '+year);
}
// History follows the receipt, before valuation and sweetness.
const page=read('brew-page.js'),spots=['class="profit-receipt"','<article class="annual-history">','<template id="valuation-slot">','<article class="sip-notes">'].map(x=>page.indexOf(x));
assert.ok(spots.every((x,i)=>x>0&&(!i||x>spots[i-1])),'detail card order');
console.log('annual history ok for '+covered.length+' companies');

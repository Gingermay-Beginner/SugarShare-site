// Run from the site root with node tests/annual-history.cjs
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const read=file=>readFileSync(file,'utf8');
const lib=new Function(read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n'+read('annual-history.js')+
  '\nreturn {brews,brewFinancials,annualHistory,historyMoney,historyMargin,historyReadout}')();
const saved=JSON.parse(read('data/v1/annual-history.json')).companies;
const covered=Object.keys(lib.brews).filter(id=>!['ant','spcx'].includes(id));
assert.equal(covered.length,33);
for(const id of covered){
  const data=lib.brewFinancials(id,false),n=data.years?.length;
  assert.ok(n>=5&&n<=10,id+' years');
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
    assert.equal(readout.split('<dd>').length-1,2);
    // Every year draws its own margin: one pearl per 1 of 100, a clipped pearl for the fraction.
    data.years.forEach((_,k)=>{
      const cup=lib.historyReadout(data,k,en),m=lib.historyMargin(data.prof[k],data.rev[k]),kind=m<0?'lost':'kept';
      const full=(cup.match(new RegExp('<circle class="pearl '+kind+'"','g'))||[]).length;
      const part=Number(cup.match(/<svg x="[^"]+" y="[^"]+" width="([\d.]+)"/)?.[1]??0)/13.8;
      const drawn=m<-100?100:full-(part?1:0)+part;
      assert.ok(Math.abs(drawn-Math.min(100,Math.abs(m)))<.06,id+' '+data.years[k]+' pearls '+drawn+' vs '+m);
      assert.doesNotMatch(cup,/NaN|undefined/,id);
      assert.ok(!new RegExp('pearl '+(m<0?'kept':'lost')).test(cup),id+' wrong color');
    });
    assert.equal(html.split('data-year=').length-1,n,id);
    assert.doesNotMatch(html,/NaN|undefined|Infinity|null/,id);
    if(en)assert.doesNotMatch(html,/\p{Script=Han}/u,id);
    assert.equal(/class="loss">/.test(html),data.prof.some(v=>v<0),id+' legend');
    assert.deepEqual([...html.matchAll(/<path class="year-(profit|loss)"/g)].map(m=>m[1]),
      data.prof.filter(Boolean).map(v=>v<0?'loss':'profit'),id+' actual results');
  }
}
for(const id of ['ant','spcx'])assert.equal(lib.annualHistory(lib.brewFinancials(id,false),false),'');
// Altria lives in brews.js, so keep its copy in step with the data file.
for(const key of ['years','rev','prof','cost','reportingCurrency'])assert.deepEqual(lib.brews.mo[key],saved.MO[key]);
assert.equal(lib.historyMoney(38090.54,'TWD',true),'NT$3.81T');
assert.equal(lib.historyMoney(38090.54,'TWD',false),'3.81 万亿新台币');
assert.equal(lib.historyMoney(.05,'USD',true),'$5M');
assert.match(lib.historyReadout(lib.brewFinancials('trip',false),4,false),/2020 财年.*营收.*净亏损.*2\.89 亿美元/s);
// Compare: currencies other than USD and CNY convert, and every company has a margin for a shared year.
const context={window:{}};
const cmp=new Function('window','localStorage','document','location',read('comparison.js')+'\nreturn window.SugarComparison;')({}, {getItem:()=>null}, {documentElement:{lang:'en'},currentScript:{src:'http://x/'}}, {hostname:'x',search:''});
assert.ok(Math.abs(cmp.convertMoney(330.54,'TWD','USD',7)-10)<1e-9);
assert.ok(Math.abs(cmp.convertMoney(10,'EUR','CNY',7)-74.865)<1e-9);
for(const id of covered)for(const year of ['2022','2023','2024','2025']){
  const card=cmp.marginForYear(id,lib.brewFinancials(id,false),year);
  assert.ok(Number.isFinite(card.per100?.[2]??card.netMargin),id+' '+year);
  if(card.per100)assert.ok(Math.abs(card.per100.reduce((a,b)=>a+b)-100)<.11,id+' '+year);
}
// Payback and sweetness come first (today), then the years behind them, then the risks ahead.
const page=read('brew-page.js'),spots=['class="profit-receipt"','<template id="valuation-slot">','<article class="annual-history">','<article class="sip-notes">'].map(x=>page.indexOf(x));
assert.ok(spots.every((x,i)=>x>0&&(!i||x>spots[i-1])),'detail card order');
console.log('annual history ok for '+covered.length+' companies');

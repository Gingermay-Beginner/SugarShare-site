// Apple pre-earnings content must link to the existing card, not publish past results.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8'),window={};
new Function('window',read('earnings-follow-data.js'))(window);
const {isPreheat}=window.SugarEarnings;
for(const [id,before,first,last,after] of [
 ['tsm','2026-12-27','2026-12-28','2027-01-15','2027-01-16'],
 ['aapl','2027-01-11','2027-01-12','2027-01-30','2027-01-31'],
 ['nflx','2027-01-07','2027-01-08','2027-01-22','2027-01-23']
]){
 assert.equal(isPreheat(id,before),false);
 assert.equal(isPreheat(id,first),true);
 assert.equal(isPreheat(id,last),true);
 assert.equal(isPreheat(id,after),false);
}
assert.equal(isPreheat('tencent','2027-01-11'),false);
window.SugarEarnings.todayISO=()=>'2027-01-12';
new Function('window',read('earnings-prep.js'))(window);
for(const en of [false,true]){
 const prep=window.SugarEarningsPrep.get('aapl',en),markup=window.SugarEarningsPrep.render('aapl',en);
 assert.equal(prep.signals.length,2);assert.equal(prep.flow.length,5);
 assert.match(markup,/FY2027 Q1/);assert.doesNotMatch(markup,/26\.83|1144\.77|FY2026 Q4/,'Historical results must not appear as future actuals');
 assert.match(markup,en?/company confirmation/:/待公司官宣/);
 assert.equal(window.SugarEarningsPrep.get('msft',en),null);
}
assert.equal(window.SugarEarningsPrep.render('msft'), '');
for(const day of ['2027-01-11','2027-01-31']){window.SugarEarnings.todayISO=()=>day;for(const en of [false,true]){assert.equal(window.SugarEarningsPrep.get('aapl',en),null);assert.equal(window.SugarEarningsPrep.render('aapl',en),'');}}
window.SugarEarnings.todayISO=()=>'2027-01-12';
const context={window:{...window,addEventListener(){},dispatchEvent(){}},document:{addEventListener(){}},localStorage:{getItem:()=> '["aapl"]'},URL,Intl,Date};
vm.createContext(context);vm.runInContext((read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n')+read('earnings-follow-data.js')+read('following.js'),context);
context.window.SugarEarnings.todayISO=()=>'2027-01-12';
for(const en of [false,true]){
 const nodes={};const root={querySelector:s=>nodes[s]??=( {addEventListener(){}}),addEventListener(){}};
 context.location={href:'http://localhost/index.html'};
 context.window.SugarFollow.init({root,en,renderCup:()=>'',link:()=>'/brew.html?id=aapl#taste'});
 const output=nodes['.follow-list'].innerHTML;
 assert.match(output,/from=following#taste/);
 assert.doesNotMatch(output,/follow-actions|看财报前问题|Read the earnings questions/);
 assert.match(output,en?/iPhone revenue, year over year/:/iPhone收入同比/);
 assert.equal(context.window.SugarEarnings.companies.aapl.review,null);
}
for(const file of ['index.html','en/index.html','brew.html','nvda-b.html']){
 const s=read(file);assert.match(s,/earnings-prep\.js/);assert.match(s,/earnings-prep\.css/);
}
assert.match(read('brew-page.js'),/id="earnings-watch"/);assert.match(read('brew-page.js'),/data-earnings-link/);
assert.match(read('brew-front.js'),/\['#price','#check','#earnings-watch'\]/);
assert.match(read('brew-front.js'),/querySelector\(location.hash\)/);
console.log('Apple prep: bilingual shared signals, direct card anchors, all screens wired, and historical results excluded passed.');

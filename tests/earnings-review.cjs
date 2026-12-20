const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8'),window={};new Function('window',read('earnings-review.js'))(window);
const review=window.SugarEarningsReview;
assert.equal(review.render('msft'),'');
for(const period of Object.values(review.raw)){
 assert.equal(period.revenue-period.cost-period.opex+period.other-period.tax,period.net);
}
assert.equal(review.raw.current.iphone,57583);assert.equal(review.raw.prior.iphone,49025);
for(const en of [false,true]){
 const html=review.render('aapl',en);assert.match(html,/FY2026 Q4/);assert.match(html,en?/Earnings rehearsal/:/本次财报演练/);
 assert.match(html,/26\.83/);assert.match(html,en?/Scenario: suppose/:/演练场景/);assert.doesNotMatch(html,/er-historical|模拟同比对照/);
 assert.match(html,/17\.5%/);assert.match(html,/9\.8%/);assert.match(html,/75\.95%/);assert.match(html,/75\.28%/);
 assert.match(html,/topic=yoy/);assert.match(html,/topic=profit/);assert.ok(html.indexOf('er-answers')<html.indexOf('er-more'));
 assert.match(html,/href="#earnings-watch"/);assert.match(html,/rel="noopener noreferrer"/);
 // More charts are nested inside a wrapper, outside the existing article > details paywall selector.
 assert.match(html,/<div class="er-body">/);assert.doesNotMatch(html,/addToppingPrompt|已更新|published:true/);
 const attrs={},values=[{},{}],bars=[{style:{}},{style:{}}],nodes={'[data-er-value]':values,'[data-er-bar]':bars};
 const b={dataset:{erMode:'margin'},setAttribute(k,v){attrs[k]=v}};
 const labels={};const root={dataset:{reviewLang:en?'en':'zh'},addEventListener(k,fn){this[k]=fn},querySelectorAll:s=>s==='[data-er-mode]'?[b]:nodes[s],querySelector:s=>labels[s]??={}};
 review.init(root);root.click({target:{closest:()=>b}});
 assert.equal(attrs['aria-pressed'],'true');assert.match(values[0].textContent,/26\.80/);assert.match(values[1].textContent,/26\.83/);
 assert.ok(Math.abs(parseFloat(bars[1].style.width)-26.827223)<1e-5);
 b.dataset.erMode='revenue';root.click({target:{closest:()=>b}});
 assert.match(values[1].textContent,en?/114\.48B USD/:/1144\.77亿美元/);
 assert.ok(Math.abs(parseFloat(bars[1].style.width)-95.3975)<1e-5);
}
assert.doesNotMatch(read('brew-page.js'),/SugarEarningsReview\?\.render/);
assert.match(read('brew-page.js'),/apple-earnings-rehearsal\.html/);
assert.match(read('brew-page.js'),/location\.replace\(rehearsalHref\)/,'Old card anchors must redirect');
assert.doesNotMatch(read('brew.html'),/earnings-review\.js/);
const page=read('apple-earnings-rehearsal.html');
assert.match(page,/SugarEarningsReview\.render\('aapl',en\)/);
assert.match(page,/card\.hash='earnings-watch'/);
assert.match(page,/return-card/);
for(const script of page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1]);
const ledger={};new Function('window',read('earnings-follow-data.js'))(ledger);assert.equal(ledger.SugarEarnings.companies.aapl.review,null);
console.log('Historical review: quarterly accounting, bilingual charts, shared scales, deep links and no new-results flag passed.');

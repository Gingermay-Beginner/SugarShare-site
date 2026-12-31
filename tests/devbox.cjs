// Local preview phases must never overwrite editorial data or published-review flags.
const assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync('devbox.js','utf8')+fs.readFileSync('earnings-prep.js','utf8');
function boot(saved,blocked=false,location={protocol:'http:',hostname:'localhost'}){
 const window={location};
 new Function('window',fs.readFileSync('earnings-follow-data.js','utf8'))(window);
 window.SugarEarnings.todayISO=()=>'2027-01-12';
 const editorial=window.SugarEarnings.companies.aapl;
 new Function('window','document','localStorage',source)(window,{addEventListener(){}},{getItem(){if(blocked)throw Error('blocked');return saved},setItem(){}});
 return {window,editorial};
}
for(const phase of ['regular','preheat','released']){
 const {window,editorial}=boot(JSON.stringify({enabled:true,aaplPhase:phase}));
 assert.equal(window.SugarDevbox.phaseFor('aapl'),phase);
 assert.equal(window.SugarDevbox.phaseFor('msft'),undefined);
 for(const en of [false,true])assert.equal(Boolean(window.SugarEarningsPrep.get('aapl',en)),phase==='preheat');
 assert.equal(editorial.phase,undefined);assert.equal(editorial.review,null);
}
const off=boot(JSON.stringify({enabled:false,aaplPhase:'released'})).window;
assert.equal(off.SugarDevbox.phaseFor('aapl'),undefined);
assert.ok(off.SugarEarningsPrep.get('aapl'));
for(const saved of [null,'{broken','false','{"enabled":true,"aaplPhase":"invalid"}'])assert.doesNotThrow(()=>boot(saved));
assert.equal(boot(null,true).window.SugarDevbox.read().persistent,false);
console.log('Devbox: local phase overrides, disabled fallback, bilingual prep and editorial boundaries passed.');
for(const mode of ['launch','free','pass','invalid']){
  const preview=enabled=>boot(JSON.stringify({enabled,compareMode:mode})).window.SugarDevbox.comparison();
  assert.equal(preview(false),'launch');
  assert.equal(preview(true),mode==='invalid'?'launch':mode);
}
for(const [compareMode,expected] of Object.entries({eligible:'free',expired:'free',trial:'pass'})){
  const saved=JSON.stringify({enabled:true,compareMode});
  assert.equal(boot(saved).window.SugarDevbox.comparison(),expected);
  assert.equal(boot(saved,false,{protocol:'capacitor:',hostname:'localhost'}).window.SugarDevbox.comparison(),'launch');
}
for(const location of [{protocol:'capacitor:',hostname:'localhost'},{protocol:'https:',hostname:'localhost'},{protocol:'https:',hostname:'example.com'}]){
 const app=boot(JSON.stringify({enabled:true,aaplPhase:'preheat',compareMode:'free'}),false,location).window;
 assert.equal(app.SugarDevbox.phaseFor('aapl'),undefined);
 assert.equal(app.SugarDevbox.comparison(),'launch');
}

const isPass=new Function('window','const document={addEventListener(){}};'+fs.readFileSync('toppings.js','utf8')+'\nreturn previewingPass()');
const passState=JSON.stringify({enabled:true,compareMode:'pass'});
assert.equal(isPass(boot(passState).window),true);
assert.equal(isPass(boot(JSON.stringify({enabled:false,compareMode:'pass'})).window),false);
for(const location of [{protocol:'capacitor:',hostname:'localhost'},{protocol:'https:',hostname:'example.com'},{protocol:'http:',hostname:'example.com'}]){
  assert.equal(isPass(boot(passState,false,location).window),false);
}

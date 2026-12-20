// Run from the site root: node tests/following.cjs
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
const KEY='sugarshare-following-v1';
function session({initial,blocked=false}={}){
  const data=new Map(initial===undefined?[]:[[KEY,initial]]),listeners={};
  const ctx={URL,Intl,Date,CustomEvent:class{constructor(type){this.type=type}},document:{addEventListener(){},querySelectorAll(){return []}},window:{addEventListener(type,fn){(listeners[type]??=[]).push(fn)},dispatchEvent(e){for(const fn of listeners[e.type]??[])fn(e)}}};
  ctx.localStorage={getItem(k){if(blocked)throw Error('blocked');return data.get(k)??null},setItem(k,v){if(blocked)throw Error('blocked');data.set(k,v)}};
  vm.createContext(ctx);vm.runInContext((read('brews.js')+'\ninstallCards('+read('data/v1/companies.public.json')+');\n')+read('earnings-follow-data.js')+read('following.js'),ctx);
  return {api:ctx.window.SugarFollow,data,listeners,ctx};
}
let s=session();
assert.deepEqual(Array.from(s.api.read()),[],'First visit must not pre-follow demo companies');
assert.equal(s.api.toggle('aapl'),true);assert.equal(s.api.toggle('aapl'),false);
s.api.toggle('nflx');s.api.toggle('nvda');
assert.equal(s.api.toggle('unknown'),false);
assert.deepEqual(Array.from(session({initial:s.data.get(KEY)}).api.read()),['nflx','nvda']);
assert.deepEqual(Array.from(session({initial:'["aapl","aapl","invalid",null,3]'}).api.read()),['aapl']);
assert.doesNotThrow(()=>session({initial:'{broken json'}));
const damaged=session({initial:'{broken json'});damaged.api.toggle('aapl');assert.equal(damaged.api.isPersistent(),true);
const noStorage=session({blocked:true});assert.equal(noStorage.api.toggle('aapl'),true);assert.equal(noStorage.api.isPersistent(),false);assert.equal(noStorage.api.isFollowing('aapl'),true);noStorage.api.toggle('aapl');assert.equal(noStorage.api.isFollowing('aapl'),false);
// Read another tab's writes before mutating, and handle external clear events.
s=session();s.api.toggle('aapl');s.data.set(KEY,'["aapl","msft"]');s.api.toggle('nflx');assert.deepEqual(Array.from(s.api.read()),['aapl','msft','nflx']);s.data.delete(KEY);s.listeners.storage[0]({key:null});assert.equal(s.api.isFollowing('aapl'),false);
assert.deepEqual(Array.from(s.api.sorted(['nvda','aapl','nflx','tsm'],'2026-12-17')),['tsm','nflx','aapl','nvda']);
assert.equal(s.api.schedule('nflx','2027-01-22').kind,'confirmed');assert.equal(s.api.schedule('nflx','2027-01-23').kind,'elapsed');
assert.equal(s.api.schedule('msft','2026-12-17').kind,'estimated');assert.equal(s.api.schedule('nvda','2026-12-17').kind,'unknown');
assert.equal(s.api.schedule('aapl','2027-01-30').kind,'estimated');assert.equal(s.api.schedule('aapl','2027-01-31').kind,'elapsed');
assert.equal(s.api.schedule('pypl','2026-12-17').kind,'estimated','Call-only confirmation must not become release confirmation');
const records=s.ctx.window.SugarEarnings.companies;
for(const record of Object.values(records)){assert.equal(record.review,null,'Never import preview updates');assert.match(record.source,/^https:\/\//);assert.ok(record.start<=record.end);}
for(const f of ['index.html','en/index.html']){
 const h=read(f);assert.match(h,/id="v-following"/);assert.match(h,/data-v="following"/);assert.match(h,/const renderFollowing=SugarFollow.init/);
 assert.match(h,/if\(v==="following"\)renderFollowing/);assert.match(h,/renderCup:id=>CARDS\[id\]\?cupSVG/);
 // Check every inline script's syntax without executing page setup.
 for(const m of h.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
}
assert.match(read('brew-front.js'),/get\('from'\)==='following'/);
console.log('Following: persistence, corrupted/blocked storage, cross-tab changes, date order/expiry, source boundaries and bilingual wiring passed.');
for(const en of [false,true]){
  const {api,ctx}=session({initial:'["aapl"]'});
  ctx.location={href:'https://example.org/'};
  ctx.menu29={};
  const nodes={},state={dataset:{},textContent:'Upcoming'};
  const heart={dataset:{followRemove:'aapl'},closest:()=>({querySelector:()=>state}),setAttribute(k,v){this[k]=v}};
  const root={
    querySelector(k){return nodes[k]??={addEventListener(){}}},
    querySelectorAll(){return heart['aria-pressed']==='true'?[heart]:[]},
    addEventListener(k,fn){this[k]=fn}
  };
  const render=api.init({root,en,renderCup:()=>'',link:()=>'/brew.html#taste'});
  const initial=nodes['.follow-list'].innerHTML;
  const tap=()=>root.click({target:{closest:s=>s.includes('[data-follow-remove]')?heart:null}});
  tap();
  assert.equal(api.isFollowing('aapl'),false);
  assert.equal(heart['aria-pressed'],'false');
  assert.match(state.textContent,en?/Unfollowed/:/已取消关注/);
  assert.equal(nodes['.follow-list'].innerHTML,initial);
  tap();
  assert.equal(api.isFollowing('aapl'),true);
  assert.equal(heart['aria-pressed'],'true');
  assert.equal(state.textContent,'Upcoming');
  tap();render();
  assert.match(nodes['.follow-list'].innerHTML,/follow-empty/);
}
console.log('Unfollow in place, restore, and remove on revisit passed in both languages.');

for(const en of [false,true]){
  const {api,ctx}=session();
  const markup=api.homeCard('aapl','<a class="lc" href="brew.html">Apple</a>',en);
  assert.match(markup,/<\/a><button/,'Follow must be a sibling of the card link');
  assert.match(markup,/aria-pressed="false"/);
  const attrs={};
  const button={dataset:{homeFollow:'aapl',homeFollowLang:en?'en':'zh'},setAttribute(k,v){attrs[k]=v}};
  ctx.document.querySelectorAll=()=>[button];
  api.toggle('aapl');assert.equal(attrs['aria-pressed'],'true');assert.match(attrs['aria-label'],en?/Unfollow Apple/:/取消关注苹果/);
  api.toggle('aapl');assert.equal(attrs['aria-pressed'],'false');assert.match(attrs['aria-label'],en?/Follow Apple/:/关注苹果/);
}
console.log('Home follow actions: separate card link and synchronized bilingual toggle state passed.');

// All catalog entries, including search-only cards, need two titled questions.
for(const en of [false,true]){
  const ids=vm.runInContext('Object.keys(brews)',s.ctx);
  const {api,ctx}=session({initial:JSON.stringify(ids)});
  ctx.location={href:'https://example.org/'};
  const nodes={};
  const root={querySelector(k){return nodes[k]??={addEventListener(){}}},addEventListener(){}};
  const render=api.init({root,en,renderCup:()=>'',link:()=>'/brew.html#taste'});
  for(const preheat of [false,true]){
    ctx.window.SugarEarnings.todayISO=()=>preheat?'2098-12-18':'2098-12-17';
    for(const id of ids)ctx.window.SugarEarnings.companies[id]={start:'2099-01-01',end:'2099-01-01'};
    if(preheat)vm.runInContext(read('earnings-prep.js'),ctx);
    render();
    const markup=nodes['.follow-list'].innerHTML;
    assert.equal((markup.match(/follow-watch-label/g)||[]).length,preheat?ids.length:0);
    assert.equal((markup.match(/>风味因子<|>Flavor Factor</g)||[]).length,preheat?0:ids.length);
    const cards=[...nodes['.follow-list'].innerHTML.matchAll(/data-company="([^"]+)".*?class="follow-watch">(.*?)<\/div>/gs)];
    assert.equal(cards.length,ids.length);
    for(const [,id,body] of cards){
      const rows=[...body.matchAll(/<p><b>([^<]+)<\/b>([^<]+)<\/p>/g)];
      assert.equal(rows.length,2,id);
      for(const [,title,question] of rows){
        assert.ok(title.trim(),id);
        assert.ok(question.trim(),id);
        if(preheat)assert.match(question,en?/^[^?]+\?$/:/^[^？]+？$/,id);
      }
    }
  }
}
console.log('Following: two titled questions per company, both languages and preheat passed.');

for(const en of [false,true]){
  const {api,ctx}=session({initial:'["aapl","ant"]'});
  ctx.location={href:'https://example.org/'};
  const nodes={},root={querySelector(k){return nodes[k]??={addEventListener(){},showModal(){this.open=true}}},addEventListener(k,fn){this[k]=fn}};
  const event=ctx.window.SugarEarnings.companies.aapl;
  event.start=event.end='2099-01-01';
  ctx.window.SugarEarnings.todayISO=()=>'2098-12-18';
  const render=api.init({root,en,renderCup:()=>'',link:()=>'/brew.html#taste'});
  const html=nodes['.follow-list'].innerHTML;
  assert.match(html,/data-date-info="aapl"/);
  assert.doesNotMatch(html,/data-date-info="ant"|follow-actions|follow-asof|follow-source|Explore the company|看公司与观察指标/);
  root.click({target:{closest:selector=>selector==='[data-date-info]'?{dataset:{dateInfo:'aapl'}}:null}});
  assert.ok(nodes['.follow-date-dialog'].open);
  const details=nodes['.follow-date-details'].innerHTML;
  assert.ok(details.includes(event.checked)&&details.includes(event.source));
  assert.match(details,en?/company confirmation/:/以公司官宣为准/);
  assert.match(html,en?/What to watch before earnings/:/财报前先看什么/);
  assert.match(html,en?/Flavor Factor/:/风味因子/);
  event.start=event.end='2001-01-01';
  render();
  assert.doesNotMatch(nodes['.follow-list'].innerHTML,/follow-watch-label|<time/);
  event.review={published:true,url:'./review.html',summary:{zh:'本季摘要',en:'Quarterly summary'}};
  render();
  assert.match(nodes['.follow-list'].innerHTML,en?/Quarterly summary/:/本季摘要/);
  assert.match(nodes['.follow-list'].innerHTML,en?/Read the update/:/查看本季变化/);
}

for(const en of [false,true]){
  const {api,ctx}=session({blocked:true});
  ctx.location={href:'https://example.org/'};
  const nodes={},root={querySelector(k){return nodes[k]??={addEventListener(){}}},addEventListener(){}};
  api.init({root,en,renderCup:()=>'',link:()=>'/brew.html#taste'});
  assert.doesNotMatch(root.innerHTML,/关注几家公司|Follow a few companies/);
  assert.equal(nodes['.follow-local'].textContent,'');
  api.toggle('aapl');
  assert.match(nodes['.follow-local'].textContent,en?/Could not save/:/无法保存/);
  ctx.localStorage.setItem=()=>{};
  api.toggle('aapl');
  assert.equal(nodes['.follow-local'].textContent,'');
}

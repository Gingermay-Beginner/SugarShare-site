const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('home.js','utf8');
const preview=source.slice(source.indexOf('function showCupPreview'),source.indexOf('const drinkGroups'));
for(const file of ['brew.html','nvda-b.html']){
  const html=fs.readFileSync(file,'utf8');
  assert.ok(html.indexOf('<body>')<html.indexOf('home.js?v=zoom338'));
  assert.ok(html.indexOf('home.js?v=zoom338')<html.indexOf('card-data.js'));
  for(const lang of ['zh','en']){
    const target='https://example.org/'+file+'?pearls=2&lang='+lang+'#taste';
    let now=1000,saved;
    const storage={getItem:()=>saved,setItem:(_,value)=>{saved=value}};
    function visit(detail,reduced=false){
      const layers=[],events={},visited=[];
      const context={
        Date:{now:()=>now},sessionStorage:storage,innerWidth:390,innerHeight:844,
        window:{addEventListener:(name,fn)=>{events[name]=fn}},
        document:{documentElement:{hasAttribute:()=>detail},body:{append:el=>layers.push(el)},
          createElement:()=>({style:{},setAttribute(){},append(){},remove(){layers.pop()},animate(_,timing){this.timing=timing},getAnimations(){return [{finished:{then:fn=>events.finish=fn}}]}})},
        location:{assign:url=>visited.push(url),href:detail?target:'https://example.org/'},matchMedia:()=>({matches:reduced}),
        getComputedStyle:()=>({transform:"scale(1.05)"}),cupPreview:()=>'<svg/>',Image:class{style={}},setTimeout(){}
      };
      vm.runInNewContext(preview,context);
      const motions=[];
      const card={href:target,closest:()=>null,animate(frames,timing){
        const motion={frames,timing,effect:{target:this},cancel(){this.cancelled=true},finished:{then:fn=>events.finish=fn}};
        motions.push(motion);
        return motion;
      },getBoundingClientRect:()=>({left:55,top:85,width:150,height:200})};
      const event={preventDefault(){events.blocked=true},button:0,isPrimary:true,pointerType:'touch',target:{closest:q=>q.startsWith('a.')?card:null}};
      return {layers,events,visited,motions,press:()=>context.pressCup(event),cancel:context.releaseCup,click:()=>context.openCupCard(event)};
    }
    const home=visit(false);
    home.press();
    assert.equal(home.motions[0].timing.duration,85);
    home.cancel();
    assert.ok(home.motions[0].cancelled);
    assert.equal(home.visited.length,0);
    home.press();
    home.click();
    assert.equal(home.motions[2].timing.duration,180);
    assert.equal(home.motions[2].frames[0].transform,'scale(1.05)');
    assert.equal(saved,undefined);
    assert.equal(home.events.blocked,true);
    assert.equal(home.visited.length,0);
    home.click();
    assert.equal(home.motions.length,3);
    home.events.finish();
    assert.deepEqual(home.visited,[target]);
    home.events.pagehide();
    assert.equal(home.layers.length,0);
    now+=90;
    assert.equal(visit(true).layers[0].style.transform,home.motions[2].frames[1].transform);
    now+=8000;
    const slow=visit(true).layers[0];
    assert.ok(slow.style.transform.includes('scale('));
    assert.equal(slow.timing,undefined);
    assert.equal(visit(true,true).layers.length,0);
    const reduced=visit(false,true);
    reduced.press();
    reduced.click();
    assert.equal(reduced.motions.length,0);
    assert.equal(reduced.layers.length,0);
    assert.ok(!reduced.events.blocked);
  }
}
console.log('Bilingual cup navigation, slow data, back cleanup and reduced motion passed');

// A stalled valuation feed must not block either company's front.
async function checkIndependentFront(){
  const loader=fs.readFileSync('card-data.js','utf8');
  const context={
    companyDataReady:Promise.resolve(),detailValuationReady:new Promise(()=>{}),
    Event,showCardError:error=>{throw error},
    document:{createElement:()=>({}),head:{append:script=>script.onload()},
      querySelector:selector=>selector==='#taste .mix svg',
      dispatchEvent:event=>{context.rendered=event.type}}
  };
  vm.runInNewContext(loader.slice(loader.indexOf('async function loadCardDetail')),context);
  for(const file of ['brew.html','nvda-b.html']){
    context.rendered=null;
    const html=fs.readFileSync(file,'utf8');
    const call=html.match(/<script>(loadCardDetail\(.*?\);)<\/script>/)[1];
    const pending=vm.runInNewContext(call,context);
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(context.rendered,'company-rendered',file);
    await pending;
  }
}
checkIndependentFront().catch(error=>{console.error(error);process.exitCode=1});

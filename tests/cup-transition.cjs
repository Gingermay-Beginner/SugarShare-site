const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('home.js','utf8');
const preview=source.slice(source.indexOf('function showCupPreview'),source.indexOf('const drinkGroups'));
for(const file of ['brew.html','nvda-b.html']){
  const html=fs.readFileSync(file,'utf8');
  assert.ok(html.indexOf('<body>')<html.indexOf('home.js?v=history465'));
  assert.ok(html.indexOf('home.js?v=history465')<html.indexOf('card-data.js'));
  for(const lang of ['zh','en']){
    const target='https://example.org/'+file+'?pearls=2&lang='+lang+'#taste';
    let now=1000,saved;
    const storage={getItem:()=>saved,setItem:(_,value)=>{saved=value}};
    function visit(detail,reduced=false){
      const layers=[],events={};
      const context={
        Date:{now:()=>now},sessionStorage:storage,
        window:{addEventListener:(name,fn)=>{events[name]=fn}},
        document:{documentElement:{hasAttribute:()=>detail},body:{append:el=>layers.push(el)},
          createElement:()=>({style:{},setAttribute(){},append(){},remove(){layers.pop()}})},
        location:{href:detail?target:'https://example.org/'},matchMedia:()=>({matches:reduced}),
        cupPreview:()=>'<svg/>',Image:class{style={}},setTimeout(){}
      };
      vm.runInNewContext(preview,context);
      const card={href:target,animate(){assert.fail('No zoom before navigation')},
        getBoundingClientRect:()=>({left:55,top:85,width:150,height:200})};
      const event={preventDefault(){assert.fail('Use native navigation')},button:0,target:{closest:q=>q.startsWith('a.')?card:null}};
      return {layers,events,click:()=>context.openCupCard(event)};
    }
    visit(false).click();
    assert.equal(JSON.parse(saved).target,target);
    const detail=visit(true);
    assert.equal(detail.layers[0].style.width,'150px');
    assert.equal(detail.layers[0].style.transform,undefined);
    detail.events.pagehide();
    assert.equal(detail.layers.length,0);
    assert.equal(visit(true,true).layers.length,0);
    now+=16000;
    assert.equal(visit(true).layers.length,0);
    visit(false,true).click();
    assert.equal(JSON.parse(saved).preview,null);
  }
}
console.log('Direct navigation, original card bounds, cleanup and reduced motion passed');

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

async function checkFeedReuse(){
  const loader=fs.readFileSync('card-data.js','utf8');
  const store=new Map();
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const href='https://example.org/brew.html?id=aapl#taste';
  let now=10000,requests=0;
  const visit=detail=>vm.runInNewContext(loader+'\ncompanyDataReady',{
    URL,AbortController,setTimeout,clearTimeout,console,Date:{now:()=>now},
    document:{currentScript:{src:'https://example.org/card-data.js'},documentElement:{hasAttribute:()=>detail}},
    location:{href},sessionStorage:storage,localStorage:storage,
    installCards:data=>{if(!data?.dataVersion)throw Error('bad data')},
    fetch:async()=>({ok:true,json:async()=>({dataVersion:String(++requests)})})
  });
  assert.equal(await visit(false),'1');
  store.set('brew-origin',JSON.stringify({target:href,time:now}));
  assert.equal(await visit(true),'1','recent matching tap reuses home data');
  store.set('boba-cards:/data/v1/companies.public.json','{"dataVersion":"other"}');
  assert.equal(await visit(true),'2','different version must refresh');
  await visit(false);
  now+=60001;
  store.set('brew-origin',JSON.stringify({target:href,time:now}));
  assert.equal(await visit(true),'4','expired home data must refresh');
  await visit(false);
  store.delete('brew-origin');
  assert.equal(await visit(true),'6','direct links must refresh');
}
checkFeedReuse().catch(error=>{console.error(error);process.exitCode=1});

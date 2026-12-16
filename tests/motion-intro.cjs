const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=require('node:fs').readFileSync('home.js','utf8');
const data=new Map();
const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
function visit(en=false,permission='granted'){
  const ui={},enable={},later={},close={},listeners={};
  const sidebar={prepend(button){ui.retry=button}};
  const document={
    body:{append(d){ui.dialog=d}},
    querySelector:()=>null,addEventListener(){},
    createElement:tag=>tag==='dialog'?{
      showModal(){this.open=true},close(){this.open=false},remove(){delete ui.dialog},
      setAttribute(){},querySelector:()=>enable,querySelectorAll:()=>[later,close]
    }:{
      append(){},setAttribute(){},classList:{add(){}},querySelector:()=>({outerHTML:'<svg/>'}),
      click(){ui.pending=this.onclick()},remove(){delete ui.retry}
    }
  };
  const window={isSecureContext:true,IntersectionObserver:true,
    DeviceOrientationEvent:{requestPermission:async()=>permission},
    addEventListener(k,f){listeners[k]=f},removeEventListener(k){delete listeners[k]}};
  const ctx={document,window,localStorage:storage,sessionStorage:storage,navigator:{maxTouchPoints:1},
    matchMedia:()=>({matches:false,addEventListener(){}}),IntersectionObserver:class{},
    clearTimeout,cancelAnimationFrame(){},toast(){}};
  vm.runInNewContext(source.slice(source.indexOf('let motionIntroSeen')),ctx);
  ctx.enableMenuTilt({querySelectorAll:()=>[]},sidebar,new AbortController().signal,en);
  return {ui,enable,close,later};
}
(async()=>{
  for(const action of ['close','later','granted','denied','reload']){
    data.clear();
    const {ui,enable,close,later}=visit(false,action);
    assert(ui.dialog.open && !ui.retry);
    if(action==='close')close.onclick();
    if(action==='later')later.onclick();
    if(['granted','denied'].includes(action)){
      enable.onclick();
      assert(!ui.dialog && !ui.retry);
      await ui.pending;
    }
    if(action!=='reload'){
      assert(!ui.dialog);
      assert.equal(!!ui.retry,action!=='granted');
    }
    for(const en of [false,true,false]){
      const next=visit(en).ui;
      assert(!next.dialog);
      assert.equal(!!next.retry,action!=='granted');
    }
  }
  console.log('Motion intro and retry are mutually exclusive across visits and languages');
})();

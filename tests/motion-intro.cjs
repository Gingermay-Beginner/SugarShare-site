const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=require('node:fs').readFileSync('home.js','utf8');
const data=new Map();
const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
function visit(en=false,permission='granted'){
  const ui={},enable={},later={},close={},listeners={};
  const document={
    body:{append(d){ui.dialog=d}},
    querySelector:()=>null,addEventListener(){},
    createElement:tag=>tag==='dialog'?{
      showModal(){this.open=true},close(){this.open=false},remove(){delete ui.dialog},
      setAttribute(){},querySelector:()=>enable,querySelectorAll:()=>[later,close]
    }:assert.fail('Unexpected motion button')
  };
  const window={isSecureContext:true,IntersectionObserver:true,
    DeviceOrientationEvent:{requestPermission:async()=>permission},
    addEventListener(k,f){listeners[k]=f},removeEventListener(k){delete listeners[k]}};
  const ctx={document,window,localStorage:storage,sessionStorage:{getItem:()=>null,removeItem(){}},navigator:{maxTouchPoints:1},
    matchMedia:()=>({matches:false,addEventListener(){}}),IntersectionObserver:class{},
    clearTimeout,cancelAnimationFrame(){},toast(){}};
  vm.runInNewContext(source.slice(source.indexOf('let motionIntroSeen')),ctx);
  ctx.enableMenuTilt({querySelectorAll:()=>[]},new AbortController().signal,en);
  const toggle={setAttribute(k,v){this[k]=v}},hint={textContent:'Tilt'};
  document.documentElement={lang:en?'en':'zh-CN'};
  document.getElementById=id=>id==='tilt-setting'?toggle:hint;
  ctx.Event=Event;
  window.dispatchEvent=e=>listeners[e.type]?.();
  ctx.setupPreferences()();
  return {ui,enable,close,later,toggle,hint,granted:ctx.hasMotionGrant()};
}
(async()=>{
  for(const action of ['close','later','granted','denied','reload']){
    data.clear();
    const {ui,enable,close,later}=visit(false,action);
    assert(ui.dialog.open && !ui.retry);
    if(action==='close')close.onclick();
    if(action==='later')later.onclick();
    if(['granted','denied'].includes(action)){
      const pending=enable.onclick();
      assert(!ui.dialog && !ui.retry);
      await pending;
    }
    if(action!=='reload'){
      assert(!ui.dialog);
      assert.equal(data.has('sugarshare-motion-granted'),action==='granted');
    }
    for(const en of [false,true,false]){
      const {ui:next,granted}=visit(en);
      assert.equal(granted,action==='granted');
      assert(!next.dialog);
      assert(!next.retry);
    }
  }
  data.clear();
  const initial=visit(true);
  assert(initial.ui.dialog.open);
  initial.later.onclick();
  const denied=visit(true,'denied');
  await denied.toggle.onclick();
  assert.equal(denied.toggle['aria-checked'],'false');
  assert.match(denied.hint.textContent,/settings/);
  const settings=visit();
  await settings.toggle.onclick();
  assert.equal(settings.toggle['aria-checked'],'true');
  const next=visit(true);
  assert.equal(next.toggle['aria-checked'],'true');
  await next.toggle.onclick();
  const back=visit();
  assert.equal(back.toggle['aria-checked'],'false');
  assert(!back.ui.dialog);
  console.log('Manual enable, denial, disable and language changes passed');
  console.log('Motion dialog once across sessions, no sidebar button');
})();

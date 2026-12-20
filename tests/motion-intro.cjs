const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=require('node:fs').readFileSync('home.js','utf8');
const data=new Map();
const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
function visit(en=false,permission='granted'){
  const ui={},enable={},later={},close={},listeners={};
  let timeout;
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
    setTimeout(f){timeout=f},clearTimeout(){timeout=null},cancelAnimationFrame(){},toast(){}};
  vm.runInNewContext(source.slice(source.indexOf('let motionIntroSeen')),ctx);
  ctx.enableMenuTilt({querySelectorAll:()=>[]},new AbortController().signal,en);
  const toggle={setAttribute(k,v){this[k]=v}},hint={textContent:'Tilt'};
  document.documentElement={lang:en?'en':'zh-CN'};
  document.getElementById=id=>id==='tilt-setting'?toggle:hint;
  ctx.Event=Event;
  window.dispatchEvent=e=>listeners[e.type]?.();
  ctx.setupPreferences()();
  return {ui,enable,close,later,toggle,hint,timeout:()=>timeout?.(),sample:(beta=0,gamma=0)=>listeners.deviceorientation?.({beta,gamma}),resume:()=>listeners.pageshow(),granted:ctx.hasMotionGrant()};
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
  assert.equal(settings.toggle['aria-checked'],'false');
  settings.sample();
  assert.equal(settings.toggle['aria-checked'],'true');
  const next=visit(true);
  assert.equal(next.toggle['aria-checked'],'false');
  next.sample(null,null);
  next.timeout();
  assert.match(next.hint.textContent,/Tap to enable/);
  await next.toggle.onclick();
  assert.equal(next.toggle['aria-checked'],'false');
  next.sample();
  assert.equal(next.toggle['aria-checked'],'true');
  next.resume();
  assert.equal(next.toggle['aria-checked'],'false');
  next.timeout();
  next.sample(12,3);
  assert.equal(next.toggle['aria-checked'],'true');
  await next.toggle.onclick();
  const back=visit();
  assert.equal(back.toggle['aria-checked'],'false');
  assert(!back.ui.dialog);
  console.log('Manual enable, denial, disable and language changes passed');
  console.log('Motion dialog once across sessions, no sidebar button');
})();

// Replay a cold start where the saved grant is valid, then shake without tilting.
{
  const saved=new Map([['sugarshare-motion-granted','1']]);
  const events=new EventTarget(), frames=new Map(), transforms={};
  const window=Object.assign(events,{isSecureContext:true,IntersectionObserver:true,DeviceOrientationEvent:{requestPermission:assert.fail}});
  const signal=new AbortController();
  let observer,frame=0;
  const ctx={window,document:new EventTarget(),screen:{},localStorage:{getItem:k=>saved.get(k)},
    sessionStorage:{getItem:()=>null},matchMedia:()=>({matches:false,addEventListener(){}}),
    IntersectionObserver:class{constructor(callback){observer=callback}disconnect(){}observe(target){observer([{target,isIntersecting:true}])}},
    requestAnimationFrame(fn){frames.set(++frame,fn);return frame},cancelAnimationFrame(id){frames.delete(id)}};
  vm.runInNewContext(source.slice(source.indexOf('let motionIntroSeen')),ctx);
  const drink={ownerSVGElement:{},setAttribute(k,v){transforms.liquid=v}};
  const pearl={getAttribute:k=>k==='cx'?60:157,setAttribute(k,v){transforms.pearl=v}};
  const body={querySelector:q=>q==='.menu-liquid'?drink:{querySelectorAll:()=>[pearl]}};
  ctx.enableMenuTilt({querySelectorAll:()=>[body]},signal.signal,true);
  const start={...transforms};
  const shake=()=>events.dispatchEvent(Object.assign(new Event('devicemotion'),{acceleration:{x:5,y:0}}));
  shake();
  for(const [id,fn] of [...frames]){frames.delete(id);fn(16)}
  assert.notEqual(transforms.liquid,start.liquid);
  assert.notEqual(transforms.pearl,start.pearl);
  saved.set('sugarshare-motion-off','1');
  events.dispatchEvent(new Event('cup-motion-change'));
  shake();
  assert.equal(frames.size,0);
  assert.deepEqual(transforms,start);
  signal.abort();
}

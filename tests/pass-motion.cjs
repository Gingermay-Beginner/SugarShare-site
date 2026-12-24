const assert=require('node:assert/strict');
const vm=require('node:vm');
const document=new EventTarget(),dialog=new EventTarget(),reduced=new EventTarget();
const window=Object.assign(new EventTarget(),{isSecureContext:true});
const style={setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}};
dialog.open=true;
dialog.querySelector=()=>({style});
let enabled=false,frame,now=0;
const ctx={document,window,AbortController,screen:{orientation:{angle:0}},matchMedia:()=>reduced,
  motionEnabled:()=>enabled,requestAnimationFrame(fn){frame=fn;return 1},cancelAnimationFrame(){frame=null}};
vm.runInNewContext(require('node:fs').readFileSync('toppings.js','utf8'),ctx);
ctx.followPassTilt(dialog);
function tilt(gamma){window.dispatchEvent(Object.assign(new Event('deviceorientation'),{gamma,beta:35}))}
function settle(){
  for(let i=0;i<100&&frame;i++){const cb=frame;frame=null;cb(now+=16)}
  assert(!frame);
}
tilt(0);tilt(15);assert(!frame);
enabled=true;window.dispatchEvent(new Event('cup-motion-change'));
tilt(0);assert(!frame);tilt(15);settle();
assert(style['--glint']>0);assert.match(style.transform,/rotateY\([1-9]/);
document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));
assert(!style.transform);tilt(25);assert(!frame);
document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));
tilt(25);assert(!frame);
window.dispatchEvent(Object.assign(new Event('devicemotion'),{acceleration:{x:6}}));
assert(frame);settle();assert(style['--glint']<.01);
reduced.matches=true;reduced.dispatchEvent(new Event('change'));
tilt(0);tilt(10);assert(!frame);
reduced.matches=false;reduced.dispatchEvent(new Event('change'));
tilt(0);tilt(10);assert(frame);
dialog.open=false;dialog.dispatchEvent(new Event('close'));
assert(!frame);assert(!style.transform);tilt(-10);assert(!frame);
console.log('Pass tilt, glint, shake, motion preferences and cleanup passed');

(() => {
  const svg = document.querySelector('.mix svg');
  const cup = document.querySelector('#tumbler');
  const rim = svg.querySelector('#rim');
  const rimOutline = svg.querySelector('#rim-outline');
  const rimUpperEdge = svg.querySelector('#rim-upper-edge');
  const bodyMaskRim = svg.querySelector('#body-mask-rim');
  const bodyMaskLid = svg.querySelector('#body-mask-lid');
  const baseMaskLid = svg.querySelector('#base-mask-lid');
  const lidTop = svg.querySelector('#lid-top');
  const lidShoulder = svg.querySelector('#lid-shoulder');
  const lidBottomEdge = svg.querySelector('#lid-bottom');
  const lidFace = svg.querySelector('#lid-face');
  const rimEdge = svg.querySelector('#rim-edge');
  const opening=svg.querySelector('#opening');
  const glass = svg.querySelector('#glass');
  const rollPearls=pearlRoller(document.querySelector('#boba'),true);
  let rollOffset=0;
  const surface = document.querySelector('#surface');
  const lines = svg.querySelectorAll('g[stroke-dasharray] path');
  const anchors = svg.querySelectorAll('g[fill="#333"] circle');
  const shares=typeof brewBands==='function'?brewBands(id):ingredients.map(item=>item[1]);
  const thicknesses=shares.map(share=>share*1.056);
  let height=166;
  const guides=thicknesses.map((thickness,i)=>{
    const y=height-thickness/2;
    height-=thickness;
    return [94-(y-60)*.09,y,103+((ingredients.length-1)/2-i)*147/ingredients.length];
  }).reverse();
  // Center each leader on its label even when a long name wraps.
  const labels=Array.from(document.querySelectorAll('.ingredients button'));
  function alignGuides(){
    if(turning)return;
    const bounds=svg.getBoundingClientRect();
    if(!bounds.width)return;
    const view=svg.viewBox.baseVal;
    labels.forEach((label,i)=>{
      const rect=label.getBoundingClientRect();
      guides[i][2]=view.y+(rect.top+rect.height/2-bounds.top)*view.height/bounds.height;
    });
    draw();
  }
  const layoutObserver=new ResizeObserver(alignGuides);
  layoutObserver.observe(svg);
  labels.forEach(label=>layoutObserver.observe(label));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(-1, Math.min(1, value));
  let target=0, tilt=0, water=0, speed=0, frame=0, last=0;
  let startX=null, startY=0, requested=false;
  let z=0, targetZ=0, neutral=null;
  const shadow=svg.querySelector('ellipse');
  let idleTimer, rippleStart=null, wave=0, dragged=false;
  function pauseRipple(){
    clearTimeout(idleTimer);
    rippleStart=null;
    wave=0;
  }
  function scheduleRipple(){
    clearTimeout(idleTimer);
    if(reduced.matches || front.hidden || document.hidden || frame || startX!==null) return;
    idleTimer=setTimeout(()=>{
      rippleStart=performance.now();
      frame=requestAnimationFrame(animate);
    },5000+Math.random()*3000);
  }

  function draw(){
    const angle=tilt*8;
    const depth=8*Math.max(0,z);
    const scale=1/(1-z*.105);
    shadow.setAttribute('rx',32*scale);
    shadow.setAttribute('cy',108+(55+depth*.6)*scale);
    // Project every circular cross-section with the same viewing angle.
    const ratio=depth/44;
    function arc(radius,front){
      return `A${radius} ${radius*ratio} 0 0 ${front?0:1}`;
    }
    const lip=ratio>0
      ? `M16 44.5 ${arc(44,false)} 104 44.5 ${arc(44,false)} 16 44.5Z`
      : 'M16 44.5H104';
    // A rounded shoulder has one continuous silhouette, with an inset concentric top ring.
    const lidY=34.5,lidBottom=41.5+Math.sqrt(44*44-42*42)*ratio,lidDepth=42*ratio;
    // Use the same rounded shoulder at every angle, including the settled frame.
    const ellipseK=.55228475,topDepth=39*ratio;
    const shoulderY=lidY+3,shoulderDepth=3+topDepth;
    const mixPoint=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
    // Split the rounded arc into two matching curves, then blend from a flat crown.
    const p0=[18,shoulderY],p1=[18,shoulderY-shoulderDepth*ellipseK];
    const p2=[60-42*ellipseK,lidY-topDepth],p3=[60,lidY-topDepth];
    const a=mixPoint(p0,p1,.25),b=mixPoint(p1,p2,.25),c=mixPoint(p2,p3,.25);
    const d=mixPoint(a,b,.25),e=mixPoint(b,c,.25),f=mixPoint(d,e,.25);
    const rounded=[a,d,f,e,c,p3];
    const flat=[[18,lidY+3-3*ellipseK],[21-3*ellipseK,lidY],[21,lidY],
      [21+9*ellipseK,lidY],[47,lidY],[60,lidY]];
    const turn=Math.min(1,ratio/.06),blend=turn*turn*(3-2*turn);
    const points=flat.map((point,i)=>mixPoint(point,rounded[i],blend));
    const point=p=>p.join(' '),mirror=p=>[120-p[0],p[1]];
    const shoulder=`M18 ${lidBottom}V${shoulderY}
      C${points.slice(0,3).map(point).join(' ')}
      C${points.slice(3,6).map(point).join(' ')}
      C${[points[4],points[3],points[2]].map(mirror).map(point).join(' ')}
      C${[points[1],points[0],p0].map(mirror).map(point).join(' ')}V${lidBottom}`;
    const lower=`M102 ${lidBottom}
      C102 ${lidBottom+lidDepth*ellipseK} ${60+42*ellipseK} ${lidBottom+lidDepth} 60 ${lidBottom+lidDepth}
      C${60-42*ellipseK} ${lidBottom+lidDepth} 18 ${lidBottom+lidDepth*ellipseK} 18 ${lidBottom}`;
    const lidShape=shoulder+lower.replace(/^M102[^C]+/,'')+'Z';
    lidTop.setAttribute('d',lidShape);
    bodyMaskLid.setAttribute('d',lidShape);
    baseMaskLid.setAttribute('d',lidShape);
    lidShoulder.setAttribute('d',shoulder);
    lidBottomEdge.setAttribute('d',lower);
    const reveal=Math.min(1,ratio/.05),visibility=reveal*reveal*(3-2*reveal);
    lidBottomEdge.style.opacity=0;
    // Trim the lip's front arc to the two raised-lid contact points.
    const edgeDepth=44*ratio,joinWidth=Math.sqrt(44*44-42*42);
    const joinK=4/3*Math.tan((Math.PI/2-Math.acos(42/44))/4);
    rimUpperEdge.setAttribute('d',`M18 ${lidBottom}
      C${18+joinK*joinWidth} ${lidBottom+joinK*42*ratio} ${60-joinK*44} ${41.5+edgeDepth} 60 ${41.5+edgeDepth}
      C${60+joinK*44} ${41.5+edgeDepth} ${102-joinK*joinWidth} ${lidBottom+joinK*42*ratio} 102 ${lidBottom}`);
    lidFace.setAttribute('ry',35*ratio);
    lidFace.style.opacity=visibility;
    rim.setAttribute('d',lip);
    rimOutline.setAttribute('d',lip);
    bodyMaskRim.setAttribute('d',lip);
    rimEdge.setAttribute('d',lip);
    opening.setAttribute('ry',41*ratio);
    surface.style.display=depth>0?'':'none';
    // Match the tangents at both corners as the base tilts towards the viewer.
    const bend=depth*.55;
    glass.setAttribute('d',`M17 44H103L92.88 148
      C92.1 156 86.5 ${162-bend*.65} 78 162
      C69.5 ${162+bend*.65} 50.5 ${162+bend*.65} 42 162
      C33.5 ${162-bend*.65} 27.9 156 27.12 148Z`);
    const transform=new DOMMatrix().translate(60,108).rotate(angle).scale(scale).translate(-60,-108);
    cup.setAttribute('transform',transform.toString());
    rollPearls(rollOffset,z);
    const slope=water*8+speed*5;
    const shear=`matrix(1 ${-slope/43} 0 1 0 ${60*slope/43})`;
    surface.setAttribute('transform',shear);
    let level=164;
    for(const [index, layer] of layers.entries()){
      level-=thicknesses[index];
      const y=level+2;
      const radius=43-(y-44)*11/113;
      const left=60-radius, right=60+radius;
      // A small, volume-balanced wave along the top layer only.
      const edge=wave && index===layers.length-1
        ? `M${left} ${y} C${60-radius*.45} ${y-wave} ${60+radius*.45} ${y+wave} ${right} ${y}`
        : `M${left} ${y} ${arc(radius,true)} ${right} ${y}`;
      layer.setAttribute('transform',shear);
      layer.setAttribute('d',edge+` H110 V180 H10 V${y}Z`);
      if(index===layers.length-1) surface.setAttribute('d',edge+` ${arc(radius,true)} ${left} ${y}Z`);
    }


    guides.forEach(([x,y,end],index)=>{
      const guideY=y+(index?22*ratio:0)-slope*(x-60)/43;
      const {x:left,y:top}=transform.transformPoint({x,y:guideY});
      anchors[index].setAttribute('cx',left);
      anchors[index].setAttribute('cy',top);
      lines[index].setAttribute('d','M'+left+' '+top+' H109 L133 '+end+' H147');
    });
  }
  let sway=0, bob=0;
  let entranceStart=null, tapping=false;
  // Card geometry is optional. Start the cup clock on its first visible frame.
  let entrancePending=!front.hidden && !reduced.matches;
  function animate(now){
    if(entrancePending){
      if(document.hidden || front.hidden || reduced.matches){frame=0;return}
      entrancePending=false;
      entranceStart=last=now;
    }
    const dt=Math.min(2, (now-last)/16.67 || 1);
    last=now;
    if(rippleStart!==null){
      const t=Math.min(1,Math.max(0,now-rippleStart)/1550);
      wave=4*Math.sin(Math.PI*t)**2*Math.sin(2*Math.PI*t);
      if(t===1) pauseRipple();
    }
    const aim=clamp(target+sway), depthAim=clamp(targetZ+bob);
    sway*=Math.pow(.87,dt);
    bob*=Math.pow(.87,dt);
    if(entranceStart!==null){
      const elapsed=Math.max(0,now-entranceStart);
      const attack=tapping?115:210, settle=tapping?540:820;
      const peakTilt=tapping ? .42:1.22, peakDepth=tapping ? .36:1.32;
      if(elapsed<attack){
        const rise=1-(1-elapsed/attack)**2;
        z=peakDepth*rise;
        tilt=peakTilt*rise;
      }else{
        const t=Math.min(1,(elapsed-attack)/settle);
        const envelope=(1-t*t)**3;
        const phase=t*2*Math.PI;
        tilt=peakTilt*Math.cos(phase)*envelope;
        z=peakDepth*(.55+.45*Math.cos(phase))*envelope;
        // Gradually hand off to the phone position sampled during the entrance.
        tilt+=aim*(1-envelope);
        z+=depthAim*(1-envelope);
        if(t===1) entranceStart=null;
      }
    }else{
      z+=(depthAim-z)*(1-Math.pow(.84,dt));
      tilt+=(aim-tilt)*(1-Math.pow(.8,dt));
    }
    speed=(speed+(tilt-water)*.085*dt)*Math.pow(.85,dt);
    water+=speed*dt;
    rollOffset+=(clamp(water)-rollOffset)*(1-Math.pow(.87,dt));
    if(rippleStart===null && entranceStart===null && Math.abs(sway)+Math.abs(bob)+Math.abs(targetZ-z)+Math.abs(target-tilt)+Math.abs(target-water)+Math.abs(speed)+Math.abs(target-rollOffset)<.003){
      z=targetZ;
      rollOffset=water=tilt=target;
      sway=bob=speed=frame=0;
      scheduleRipple();
    }else frame=requestAnimationFrame(animate);
    draw();
  }
  function move(value,forward=0){
    pauseRipple();
    targetZ=clamp(forward);
    target=clamp(value);
    if(!frame) frame=requestAnimationFrame(animate);
  }
  svg.onpointerdown=event=>{
    if(!event.isPrimary || event.button!==0 || reduced.matches)return;
    pauseRipple();
    sway=bob=0;
    entrancePending=false;
    dragged=false;
    entranceStart=null;
    startY=event.clientY;
    startX=event.clientX;
    svg.setPointerCapture(event.pointerId);
  };
  svg.onpointermove=event=>{
    if(startX===null || !event.isPrimary)return;
    if(Math.hypot(event.clientX-startX,event.clientY-startY)>6)dragged=true;
    if(dragged)move((event.clientX-startX)/65,(startY-event.clientY)/75);
  };
  svg.onlostpointercapture=event=>{
    if(!event.isPrimary || startX===null)return;
    startX=null;
    move(0);
  };
  function orient(event){
    if(!Number.isFinite(event.gamma)||!Number.isFinite(event.beta))return;
    receiving=true;


    const rotation=screen.orientation?.angle ?? window.orientation ?? 0;
    const angle=rotation*Math.PI/180;
    const pitch=event.beta*Math.cos(angle)-event.gamma*Math.sin(angle);
    const roll=event.gamma*Math.cos(angle)+event.beta*Math.sin(angle);
    if(neutral?.rotation!==rotation) neutral={pitch,roll,rotation};
    const x=clamp((roll-neutral.roll)/18), y=clamp((pitch-neutral.pitch)/22);
    if(startX===null && Math.hypot(x-target,y-targetZ)>.025) move(x,y);
  }
  // Sideways shakes can have acceleration without a change in orientation.
  function shake(event){
    if(startX!==null || !event.acceleration)return;
    const {x,y,z}=event.acceleration;
    const a=(screen.orientation?.angle ?? window.orientation ?? 0)*Math.PI/180;
    const lateral=(x??0)*Math.cos(a)+(y??0)*Math.sin(a);
    if(Math.abs(lateral)<.9 && Math.abs(z??0)<1.2)return;
    if(Math.abs(lateral)>=.9)sway=-.85*clamp(lateral/6);
    if(Math.abs(z)>=1.2)bob=.75*clamp(z/7);
    pauseRipple();
    if(!frame)frame=requestAnimationFrame(animate);
  }
  function stopSensors(){
    window.removeEventListener('deviceorientation',orient);
    window.removeEventListener('devicemotion',shake);
    receiving=false;
    neutral=null;
    sway=bob=0;
  }
  // Measuring transformed labels mid-turn also skews the ingredient leaders.
  let turning=typeof mobileCardTurn!=='undefined' && mobileCardTurn;
  if(turning){
    const resume=()=>{
      turning=null;
      alignGuides();
      syncMotion();
    };
    turning.finished.then(resume,resume);
  }
  function syncMotion(){
    if(turning)return;
    pauseRipple();
    if(front.hidden || document.hidden || reduced.matches){
      stopSensors();
      if(front.hidden || reduced.matches) entrancePending=false;
      cancelAnimationFrame(frame);
      entranceStart=null;
      startX=null;
      rollOffset=target=targetZ=tilt=z=water=speed=frame=0;
      draw();
      return;
    }
    if(entrancePending && !frame) frame=requestAnimationFrame(animate);
    scheduleRipple();
    if(!front.hidden && !reduced.matches && window.isSecureContext && window.DeviceOrientationEvent){
      if(motionEnabled()){
        window.addEventListener('deviceorientation',orient);
        window.addEventListener('devicemotion',shake);
      }else stopSensors();
    }
  }
  let receiving=false;
  svg.addEventListener('pointerup',async event=>{
    if(!event.isPrimary || startX===null || reduced.matches)return;
    if(!dragged && Math.hypot(event.clientX-startX,event.clientY-startY)<=6){
      // Nudge the cup, then let the liquid and pearls settle independently.
      tapping=true;
      entranceStart=performance.now();
      move(0);
      return;
    }
    if(readMotionFlag(motionOffKey) || receiving || requested || reduced.matches || event.pointerType!=='touch' || startX===null ||
       Math.hypot(event.clientX-startX,event.clientY-startY)<8 ||
       !window.isSecureContext || !window.DeviceOrientationEvent?.requestPermission) return;
    requested=true;
    try{
      await requestCupMotion();
      syncMotion();
    }catch{ /* Dragging remains available without sensor access. */ }
  });
  front.addEventListener('visibilitychange',syncMotion);
  document.addEventListener('visibilitychange',syncMotion);
  reduced.addEventListener('change',syncMotion);
  window.addEventListener('pageshow',syncMotion);
  window.addEventListener('pagehide',stopSensors);
  draw();
  syncMotion();
})();

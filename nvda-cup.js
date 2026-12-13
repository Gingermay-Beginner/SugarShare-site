(() => {
  const svg = document.querySelector('.mix svg');
  const cup = document.querySelector('#tumbler');
  const rim = svg.querySelector('#rim');
  const rimEdge = svg.querySelector('#rim-edge');
  const opening=svg.querySelector('#opening');
  const glass = svg.querySelector('#glass');
  const pearls = document.querySelector('#boba');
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
  const layoutObserver=new ResizeObserver(()=>{
    const bounds=svg.getBoundingClientRect();
    if(!bounds.width)return;
    const view=svg.viewBox.baseVal;
    labels.forEach((label,i)=>{
      const rect=label.getBoundingClientRect();
      guides[i][2]=view.y+(rect.top+rect.height/2-bounds.top)*view.height/bounds.height;
    });
    draw();
  });
  layoutObserver.observe(svg);
  labels.forEach(label=>layoutObserver.observe(label));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(-1, Math.min(1, value));
  let target=0, tilt=0, water=0, speed=0, frame=0, last=0;
  let startX=null, startY=0, requested=false;
  let z=0, targetZ=0, neutral=null;
  const shadow=svg.querySelector('ellipse');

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
    rim.setAttribute('d',lip);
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
    pearls.setAttribute('transform','translate('+water*4+' '+(-2+depth*.25)+')');
    const slope=water*8+speed*5;
    const shear=`matrix(1 ${-slope/43} 0 1 0 ${60*slope/43})`;
    surface.setAttribute('transform',shear);
    let level=164;
    for(const [index, layer] of layers.entries()){
      level-=thicknesses[index];
      const y=level+2;
      const radius=43-(y-44)*11/113;
      const left=60-radius, right=60+radius;
      const edge=`M${left} ${y} ${arc(radius,true)} ${right} ${y}`;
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
  let entranceStart=null;
  function animate(now){
    const dt=Math.min(2, (now-last)/16.67 || 1);
    last=now;
    if(entranceStart!==null){
      const elapsed=Math.max(0,now-entranceStart);
      const attack=210, settle=820;
      if(elapsed<attack){
        const rise=1-(1-elapsed/attack)**2;
        z=1.32*rise;
        tilt=1.22*rise;
      }else{
        const t=Math.min(1,(elapsed-attack)/settle);
        const envelope=(1-t*t)**3;
        const phase=t*2*Math.PI;
        tilt=1.22*Math.cos(phase)*envelope;
        z=1.32*(.55+.45*Math.cos(phase))*envelope;
        if(t===1) entranceStart=null;
      }
    }else{
      z+=(targetZ-z)*(1-Math.pow(.84,dt));
      tilt+=(target-tilt)*(1-Math.pow(.8,dt));
    }
    speed=(speed+(tilt-water)*.085*dt)*Math.pow(.85,dt);
    water+=speed*dt;
    if(entranceStart===null && Math.abs(targetZ-z)+Math.abs(target-tilt)+Math.abs(target-water)+Math.abs(speed)<.003){
      z=targetZ;
      water=tilt=target;
      speed=frame=0;
    }else frame=requestAnimationFrame(animate);
    draw();
  }
  function move(value,forward=0){
    targetZ=clamp(forward);
    target=clamp(value);
    if(!frame) frame=requestAnimationFrame(animate);
  }
  svg.onpointerdown=event=>{
    entranceStart=null;
    startY=event.clientY;
    startX=event.clientX;
    svg.setPointerCapture(event.pointerId);
  };
  svg.onpointermove=event=>{
    if(startX!==null) move((event.clientX-startX)/65,(startY-event.clientY)/75);
  };
  svg.onlostpointercapture=()=>{startX=null;move(0)};
  function orient(event){
    if(entranceStart!==null) return;
    if(event.gamma===null || event.beta===null) return;

    const rotation=screen.orientation?.angle ?? window.orientation ?? 0;
    const angle=rotation*Math.PI/180;
    const pitch=event.beta*Math.cos(angle)-event.gamma*Math.sin(angle);
    const roll=event.gamma*Math.cos(angle)+event.beta*Math.sin(angle);
    if(neutral?.rotation!==rotation) neutral={pitch,roll,rotation};
    if(startX===null) move((roll-neutral.roll)/30,(neutral.pitch-pitch)/28);
  }
  function syncMotion(){
    neutral=null;
    if(front.hidden && entranceStart!==null){
      entranceStart=null;
      move(0);
    }
    window.removeEventListener('deviceorientation',orient);
    if(!front.hidden && !reduced.matches && window.isSecureContext && window.DeviceOrientationEvent){
      if(!DeviceOrientationEvent.requestPermission || granted) window.addEventListener('deviceorientation',orient);
    }
  }
  let granted=false;
  svg.addEventListener('pointerup',async event=>{
    if(requested || reduced.matches || event.pointerType!=='touch' || startX===null ||
       Math.hypot(event.clientX-startX,event.clientY-startY)<8 ||
       !window.isSecureContext || !window.DeviceOrientationEvent?.requestPermission) return;
    requested=true;
    try{
      granted=await DeviceOrientationEvent.requestPermission()==='granted';
      syncMotion();
    }catch{ /* Dragging remains available without sensor access. */ }
  });
  front.addEventListener('visibilitychange',syncMotion);
  window.addEventListener('pageshow',syncMotion);
  window.addEventListener('pagehide',()=>window.removeEventListener('deviceorientation',orient));
  if(originCard && !front.hidden && !reduced.matches){
    entranceStart=performance.now();
    animate(entranceStart);
  }else draw();
})();

(() => {
  const canvas=document.querySelector("#signal-globe"), ctx=canvas.getContext("2d");
  if (!ctx) return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const names={profile:"Candidate matching",rag:"Vector retrieval",library:"Java API flow",grounding:"Claim evaluation"};
  const points=Array.from({length:100},(_,i)=>{
    const y=1-2*(i+.5)/100, r=Math.sqrt(1-y*y), a=i*2.399963;
    return [Math.cos(a)*r,y,Math.sin(a)*r];
  });
  const links=[];
  points.forEach((p,i)=>points.forEach((q,j)=>{
    if(j>i && Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<.43) links.push([i,j]);
  }));
  let width=0,height=0,angle=.35,frame=0,visible=true,last=0,tilt=0;
  function resize() {
    cancelAnimationFrame(frame); frame=0;
    const rect=canvas.getBoundingClientRect(), dpr=Math.min(devicePixelRatio||1,2);
    width=rect.width; height=rect.height;
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw(0);
  }
  function draw(now) {
    frame=0;
    if(!width || !height) return;
    const dt=last?Math.min(now-last,50):0;
    last=now;
    if(!motion.matches) angle+=dt*.00032;
    ctx.clearRect(0,0,width,height);
    const radius=Math.min(height*.39,width*.32), cx=width*.5, cy=height*.5;
    const cos=Math.cos(angle),sin=Math.sin(angle), t=.22+tilt;
    const projected=points.map(([x,y,z])=>{
      const a=x*cos+z*sin, b=z*cos-x*sin;
      return [cx+a*radius,cy+(y*Math.cos(t)-b*Math.sin(t))*radius,b];
    });
    ctx.strokeStyle="#00f0ff50";ctx.lineWidth=.8;
    for(const [a,b] of links) {
      const p=projected[a],q=projected[b];
      if(p[2]+q[2]<-.5) continue;
      ctx.globalAlpha=Math.max(.16,(p[2]+q[2]+2)/4);
      ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();
    }
    ctx.globalAlpha=1;
    projected.forEach(([x,y,z],i)=>{
      ctx.fillStyle=i%7===0?"#00ff88":"#64efff";
      ctx.globalAlpha=Math.max(.18,(z+1)/2);
      ctx.beginPath();ctx.arc(x,y,i%7===0?2.4:1.45,0,Math.PI*2);ctx.fill();
    });
    ctx.globalAlpha=1;
    ctx.strokeStyle="#00f0ff65";ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(cx,cy,radius*1.44,radius*.34,-.22,0,Math.PI*2);ctx.stroke();
    const a=angle*2;
    const x=radius*1.44*Math.cos(a), y=radius*.34*Math.sin(a);
    ctx.fillStyle="#00ff88";ctx.beginPath();
    ctx.arc(cx+x*Math.cos(-.22)-y*Math.sin(-.22),cy+x*Math.sin(-.22)+y*Math.cos(-.22),3,0,Math.PI*2);ctx.fill();
    if(visible && !document.hidden && !motion.matches && !document.querySelector("dialog[open]")) frame=requestAnimationFrame(draw);
  }
  function start() { if(!frame && visible && !document.hidden && !document.querySelector("dialog[open]")) frame=requestAnimationFrame(draw); }
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible) start();
    else {cancelAnimationFrame(frame);frame=0;last=0;}
  });
  observer.observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  canvas.parentElement.addEventListener("pointermove",e=>{
    if(motion.matches) return;
    const r=canvas.parentElement.getBoundingClientRect();
    tilt=((e.clientY-r.top)/r.height-.5)*.6;
  },{passive:true});
  canvas.parentElement.addEventListener("pointerleave",()=>{tilt=0;});
  document.querySelectorAll("[data-preview]").forEach(b=>b.addEventListener("click",()=>{
    document.querySelector("#signal-label").textContent=names[b.dataset.preview];
    angle+=.65;
    if(motion.matches) draw(0);
  }));
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;} else start();
  });
  new MutationObserver(()=>{
    if(document.querySelector("dialog[open]")) {cancelAnimationFrame(frame);frame=0;last=0;}
    else start();
  }).observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"]});
  motion.addEventListener("change",()=>{cancelAnimationFrame(frame);frame=0;last=0;start();});
})();

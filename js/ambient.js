(() => {
  const canvas = document.querySelector("#ambient");
  const ctx = canvas.getContext("2d",{alpha:true});
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0, height = 0, points = [], frame = 0, last = 0, time = 0;
  let pointer = null, velocity = 0, previousScroll = scrollY;
  function resize() {
    width = innerWidth; height = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1,1.5);
    canvas.width = Math.round(width*dpr);
    canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const n = Math.min(92,Math.max(28,Math.round(width*height/15000)));
    points = Array.from({length:n},(_,i) => ({
      x: ((i*137.508)%1000)/1000*width,
      y: ((i*317.317+83)%1000)/1000*height,
      phase: i*2.399,
      speed: .35+(i%7)*.08
    }));
    if (reduced.matches) draw(0);
  }
  function draw(now) {
    const dt = last ? Math.min(32,now-last) : 0;
    last = now; time += dt * .001;
    velocity *= .93;
    ctx.clearRect(0,0,width,height);
    const positions = points.map(p => {
      let x = p.x + Math.sin(time*p.speed+p.phase)*15;
      let y = p.y + Math.cos(time*p.speed*.7+p.phase)*13 + Math.sin(time*.3+p.phase)*velocity;
      if (pointer) {
        const dx=x-pointer.x, dy=y-pointer.y, d=Math.hypot(dx,dy);
        if (d < 115 && d > .1) { x += dx/d*(115-d)*.16; y += dy/d*(115-d)*.16; }
      }
      return [x,y];
    });
    const limit = width < 760 ? 100 : 145;
    for (let i=0;i<positions.length;i++) {
      const [x,y] = positions[i];
      for (let j=i+1;j<positions.length;j++) {
        const [a,b] = positions[j], d = Math.hypot(x-a,y-b);
        if (d < limit) {
          ctx.strokeStyle = "rgba(0,240,255," + ((1-d/limit)*.28) + ")";
          ctx.lineWidth = .7;
          ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(a,b); ctx.stroke();
        }
      }
      ctx.fillStyle = i%4 ? "rgba(0,240,255,.42)" : "rgba(0,255,136,.5)";
      ctx.beginPath(); ctx.arc(x,y,i%4 ? 1.2 : 1.8,0,Math.PI*2); ctx.fill();
    }
    if (!reduced.matches && !document.hidden && !document.querySelector("dialog[open]")) frame = requestAnimationFrame(draw);
    else { frame=0; last=0; }
  }
  function start() { if (!frame && !document.hidden && !document.querySelector("dialog[open]")) frame=requestAnimationFrame(draw); }
  addEventListener("resize",resize,{passive:true});
  addEventListener("pointermove",event => { if (event.pointerType !== "touch") pointer={x:event.clientX,y:event.clientY}; },{passive:true});
  document.documentElement.addEventListener("pointerleave",() => { pointer=null; });
  addEventListener("scroll",() => {
    velocity = Math.max(-28,Math.min(28,(scrollY-previousScroll)*.35));
    previousScroll=scrollY;
  },{passive:true});
  document.addEventListener("visibilitychange",() => {
    if (document.hidden) { cancelAnimationFrame(frame); frame=0; last=0; }
    else start();
  });
  reduced.addEventListener("change",() => { cancelAnimationFrame(frame); frame=0; last=0; start(); });
  new MutationObserver(() => {
    if (document.querySelector("dialog[open]")) { cancelAnimationFrame(frame); frame=0; last=0; }
    else start();
  }).observe(document.body,{subtree:true,attributes:true,attributeFilter:["open"]});
  resize(); start();
})();

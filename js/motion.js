(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine) and (hover: hover)");
  const laser = document.querySelector(".scroll-laser");
  let scrollFrame = 0;
  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    laser.style.setProperty("--progress",max > 0 ? scrollY/max : 0);
    scrollFrame=0;
  }
  addEventListener("scroll",() => { if (!scrollFrame) scrollFrame=requestAnimationFrame(progress); },{passive:true});
  addEventListener("resize",progress,{passive:true});
  progress();

  if ("IntersectionObserver" in window) {
    const items = document.querySelectorAll(".section-heading,.project,.skill-card,.journey-card,.contact .container");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); }
    }),{threshold:.08});
    items.forEach((item,i) => {
      item.classList.add("reveal");
      item.style.setProperty("--delay",(i%3)*65 + "ms");
      observer.observe(item);
    });
    document.documentElement.classList.add("reveal-ready");
  }

  const cards = document.querySelectorAll(".project,.skill-card");
  cards.forEach(card => {
    let frame = 0, point;
    card.addEventListener("pointermove",event => {
      if (reduced.matches || !fine.matches) return;
      point = [event.clientX,event.clientY];
      if (frame) return;
      frame=requestAnimationFrame(() => {
        frame=0;
        const rect=card.getBoundingClientRect();
        const x=(point[0]-rect.left)/rect.width, y=(point[1]-rect.top)/rect.height;
        card.style.setProperty("--px",x*100+"%");
        card.style.setProperty("--py",y*100+"%");
        card.style.setProperty("--rx",(0.5-y)*5+"deg");
        card.style.setProperty("--ry",(x-0.5)*5+"deg");
      });
    });
    card.addEventListener("pointerleave",() => {
      cancelAnimationFrame(frame); frame=0;
      card.style.setProperty("--rx","0deg"); card.style.setProperty("--ry","0deg");
    });
  });

  let magnetic;
  document.addEventListener("pointermove",event => {
    if (reduced.matches || !fine.matches) return;
    const button = event.target.closest(".button,.terminal-trigger,.lab-button");
    if (magnetic && magnetic !== button) {
      magnetic.style.setProperty("--mx","0px"); magnetic.style.setProperty("--my","0px");
    }
    magnetic = button;
    if (!button) return;
    const r = button.getBoundingClientRect();
    button.style.setProperty("--mx",((event.clientX-r.left)/r.width-.5)*5+"px");
    button.style.setProperty("--my",((event.clientY-r.top)/r.height-.5)*5+"px");
  },{passive:true});
  document.addEventListener("pointerleave",() => {
    if (magnetic) {
      magnetic.style.setProperty("--mx","0px"); magnetic.style.setProperty("--my","0px");
      magnetic=null;
    }
  },true);
  const cursor = document.querySelector(".cursor-dot");
  const layer = document.querySelector("#ripple-layer");
  let x=0,y=0,cx=0,cy=0,cursorFrame=0,visible=false,hover=null;
  function cursorTick() {
    cx += (x-cx)*.22; cy += (y-cy)*.22;
    cursor.style.transform = "translate3d("+cx+"px,"+cy+"px,0)";
    cursorFrame = visible && !reduced.matches && fine.matches && Math.hypot(x-cx,y-cy) > .1 ? requestAnimationFrame(cursorTick) : 0;
  }
  document.addEventListener("pointermove",event => {
    if (event.pointerType === "touch" || reduced.matches || !fine.matches) return;
    x=event.clientX; y=event.clientY;
    if (!visible) { cx=x; cy=y; visible=true; cursor.classList.add("visible"); document.documentElement.classList.add("cursor-active"); }
    const interactive = event.target.closest("a,button,select,summary,[role=button]");
    hover=interactive;
    cursor.classList.toggle("magnetic",Boolean(interactive));
    if (interactive) {
      const r=interactive.getBoundingClientRect();
      x += (r.left+r.width/2-x)*.12; y += (r.top+r.height/2-y)*.12;
    }
    if (!cursorFrame) cursorFrame=requestAnimationFrame(cursorTick);
  },{passive:true});
  document.documentElement.addEventListener("pointerleave",() => {
    visible=false; cursor.classList.remove("visible"); document.documentElement.classList.remove("cursor-active"); cancelAnimationFrame(cursorFrame); cursorFrame=0;
  });
  document.addEventListener("pointerdown",event => {
    if (reduced.matches || event.pointerType === "touch") return;
    const burst=document.createElement("div");
    burst.className="click-burst";
    burst.style.left=event.clientX+"px"; burst.style.top=event.clientY+"px";
    for (let i=0;i<8;i++) {
      const dot=document.createElement("i"), a=i*Math.PI/4;
      dot.style.setProperty("--dx",Math.cos(a)*30+"px");
      dot.style.setProperty("--dy",Math.sin(a)*30+"px");
      burst.append(dot);
    }
    layer.append(burst);
    burst.addEventListener("animationend",() => burst.remove(),{once:true});
    setTimeout(() => burst.remove(),700);
  },{passive:true});
})();

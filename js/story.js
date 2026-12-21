(() => {
  const escape = s => String(s).replace(/[&<>"']/g,c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let sceneId = 0;
  const box = (x,y,w,h,fill="#10222c",stroke="#287582",r=9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const txt = (x,y,s,size=12,color="#a8d4dc") => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${escape(s)}</text>`;
  const line = (d,color="#00f0ff",extra="") => `<path d="${d}" fill="none" stroke="${color}" ${extra}/>`;
  const dot = (x,y,r=3,c="#00f0ff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function artwork(type, input, output, index) {
    const id = "scene-" + (++sceneId);
    let art = "";
    if (type === "document") {
      art = `<g transform="translate(245 64) rotate(-7 115 125)">` +
        box(0,0,220,260,"#102630","#2c7886") + box(13,13,194,234,"#142f39","#204a55",5) +
        dot(36,40,12,"#248b9b") + box(58,30,109,7,"#68d9e1","none",3) +
        box(58,43,72,5,"#42717b","none",2) +
        Array.from({length:8},(_,i) => box(29,71+i*18,[153,134,162,105,150,127,159,91][i],5,i===3?"#00ff88":"#477482","none",2)).join("") +
        `<rect class="scene-scan" x="15" y="63" width="190" height="2" fill="#00f0ff"/></g>`;
    } else if (type === "vectors") {
      art = `<g transform="translate(350 192)">` +
        [34,66,98].map(r => `<ellipse rx="${r}" ry="${r*.48}" fill="none" stroke="#255865" transform="rotate(-20)"/>`).join("") +
        Array.from({length:48},(_,i) => {
          const a=i*2.399, r=12+Math.sqrt(i)*11;
          return dot(Math.cos(a)*r,Math.sin(a)*r*.78, i%5===0?4:2.5,i%3===0?"#00ff88":"#00f0ff");
        }).join("") + `<circle class="scene-orbit" r="105" fill="none" stroke="#00f0ff" stroke-dasharray="2 15"/></g>`;
    } else if (type === "database") {
      art = `<g transform="translate(244 80)">` +
        [2,1,0].map(i => `<g transform="translate(0 ${i*57})">` +
          `<path d="M0 25v35c0 28 205 28 205 0V25" fill="#12333e" stroke="#2c8794"/><ellipse cx="102.5" cy="25" rx="102.5" ry="24" fill="#18505c" stroke="#45cad1"/>` +
          dot(178,54,3,"#00ff88") + `</g>`).join("") + `</g>`;
    } else if (type === "camera") {
      art = box(224,62,250,244,"#122932","#36a2b0") +
        `<g transform="translate(349 180)" fill="none" stroke="#57c7d2" stroke-width="1.6">
        <ellipse cy="-13" rx="42" ry="54"/><path d="M-37 28Q0 54 37 28 M-63 89Q-55 52-23 41 M63 89Q55 52 23 41 M-27 -20q12 -9 23 0 M5 -20q12 -9 23 0 M0 -15l-7 26 13 0 M-15 24q15 9 30 0"/>
        <path d="M-73 -81h24m-24 0v24 M73 -81H49m24 0v24 M-73 91h24m-24 0V67 M73 91H49m24 0V67" stroke="#00ff88"/></g>` +
        `<rect class="scene-scan" x="230" y="74" width="238" height="2" fill="#00f0ff"/>`;
    } else if (type === "matrix") {
      art = box(230,69,235,237,"#102832","#287582") + txt(248,94,"COMPARISON GRID",11,"#00f0ff") +
        Array.from({length:25},(_,i) => box(249+(i%5)*40,110+Math.floor(i/5)*36,32,28,
          [0,6,12,18,24].includes(i)?"#147d70":i%4===0?"#174c57":"#16343e","#28606b",4)).join("");
    } else if (type === "model") {
      art = `<g transform="translate(349 188)">` +
        [34,62,90].map((r,i) => `<circle class="scene-ring ring-${i}" r="${r}" fill="none" stroke="${i===1?"#00ff88":"#00f0ff"}" stroke-width="${i===0?2:1.3}" stroke-dasharray="${i===0?"none":i===1?"4 7":"20 9"}"/>`).join("") +
        `<path d="M0 -27L25 -13V15L0 29 -25 15V-13Z" fill="#176071" stroke="#00f0ff"/><path d="M-25 -13L0 1 25 -13 M0 1v28" fill="none" stroke="#76f6ff"/></g>`;
    } else if (type === "api") {
      art = box(223,75,252,220,"#102630","#2c7886") + txt(242,100,"REQUEST GATEWAY",11,"#00f0ff") +
        [0,1,2].map((n) => box(241,117+n*50,215,38,"#15323c","#2e6370",5) +
          txt(252,141+n*50,["HTTP","ROUTE","SERVICE"][n],12,n===1?"#00ff88":"#a8d4dc") +
          dot(439,136+n*50,4,n===1?"#00ff88":"#00f0ff")).join("");
    } else if (type === "dashboard") {
      art = box(216,72,268,230,"#102630","#2c7886") + box(216,72,268,32,"#173b46","#2c7886",6) +
        [0,1,2].map(n=>dot(230+n*13,88,3,n===0?"#00ff88":"#3b8391")).join("") +
        txt(235,128,"WORKSPACE",11,"#00f0ff") +
        [0,1,2].map((n)=>box(235+n*78,143,67,44,"#17434d","#2c6976",4)).join("") +
        [0,1,2].map(n=>box(235,202+n*24,226-n*30,8,n===0?"#00ff88":"#3d7985","none",3)).join("");
    } else {
      art = box(226,71,245,234,"#102630","#2c7886") + txt(245,98,"RESULT / REVIEW",11,"#00f0ff") +
        [0,1,2].map(n=>box(244,115+n*55,208,43,"#15333b","#28616b",6) +
          dot(260,136+n*55,8,n===2?"#d5a554":"#00ff88") +
          line(n===2?`M256 ${136+n*55}h8`:`M256 ${136+n*55}l3 3 6 -7`,"#09221d",'stroke-width="2"') +
          box(277,130+n*55,142-n*17,5,"#50828b","none",2) +
          box(277,140+n*55,92,4,"#315963","none",2)).join("");
    }
    return `<svg class="story-art" viewBox="0 0 700 370" role="img" aria-label="Illustration of ${escape(input)} becoming ${escape(output)}">
      <defs>
        <radialGradient id="${id}-glow"><stop stop-color="#00eaff" stop-opacity=".19"/><stop offset="1" stop-color="#071217" stop-opacity="0"/></radialGradient>
        <pattern id="${id}-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#1a5260" stroke-opacity=".55"/></pattern>
      </defs>
      <rect width="700" height="370" fill="#09151b"/><rect width="700" height="370" fill="url(#${id}-grid)"/>
      <ellipse cx="350" cy="190" rx="330" ry="190" fill="url(#${id}-glow)"/>
      <g opacity=".75" stroke="#34818b" fill="none"><path d="M18 45V18h28 M654 18h28v27 M18 325v27h28 M654 352h28v-27"/></g>
      ${txt(29,39,"SYSTEM VIEW / 0"+(index+1),10,"#5e9ba5")}
      ${line("M137 181H235 M465 181H562","#00f0ff",'class="scene-wire" stroke-width="1.5"')}
      <g class="scene-side">${box(28,145,112,70,"#10242d","#28636e",7)}${txt(38,164,"INPUT",9,"#00f0ff")}
        ${txt(38,185,input.length>14?input.slice(0,13)+"…":input,11)}
        ${dot(128,203,3,"#00ff88")}</g>
      <g class="scene-main">${art}</g>
      <g class="scene-side">${box(560,145,112,70,"#10242d","#28636e",7)}${txt(570,164,"OUTPUT",9,"#00f0ff")}
        ${txt(570,185,output.length>14?output.slice(0,13)+"…":output,11)}
        ${dot(660,203,3,"#00ff88")}</g>
      ${txt(29,340,"GPC / ENGINEERING LAB",10,"#5e9ba5")}
      ${txt(603,340,"FIG. 0"+(index+1),10,"#5e9ba5")}
    </svg>`;
  }
  function mount(host,key,dialog) {
    const stages = projectStories[key];
    let active=0, playing=false, timer=0, frame=0, lock=0;
    const controller=new AbortController(), opts={signal:controller.signal};
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    host.innerHTML = `<div class="story-heading"><div><div class="case-kicker">INTERACTIVE SYSTEM TOUR</div><h3>Follow the <em>flow.</em></h3></div>
      <p>Scroll through the system, or play the guided walkthrough.</p></div>
      <div class="story-layout"><div class="story-console">
        <div class="story-console-head"><span><i></i> SYSTEM VISUALIZER</span><span class="story-index"></span></div>
        <div class="story-scene"></div><div class="story-caption"></div>
        <div class="story-console-foot"><div class="story-controls">
          <button data-story-prev aria-label="Previous stage">←</button><button data-story-play>▶ Play</button><button data-story-next aria-label="Next stage">→</button>
        </div><span class="story-state" role="status"></span></div>
        <div class="story-progress" aria-hidden="true"><i></i></div>
      </div>
      <div class="story-chapters">${stages.map(([title,description,input,output],i)=>`
        <article class="story-chapter" data-stage="${i}"><button class="chapter-select" aria-label="Go to stage ${i+1}: ${escape(title)}"><span>0${i+1}</span><b>${escape(title)}</b><i>↗</i></button>
        <p>${escape(description)}</p><div class="chapter-io"><span>IN · ${escape(input)}</span><span>OUT · ${escape(output)}</span></div>
        <details class="stage-notes"><summary>Engineering detail</summary><h4>${escape(stageNotes[key][i][0])}</h4><p>${escape(stageNotes[key][i][1])}</p></details></article>`).join("")}</div></div>`;
    const scene=host.querySelector(".story-scene"), chapters=[...host.querySelectorAll("[data-stage]")];
    const prev=host.querySelector("[data-story-prev]"), next=host.querySelector("[data-story-next]"), play=host.querySelector("[data-story-play]");
    function select(i) {
      if (i===active && scene.firstChild) return;
      active=i;
      const [, ,input,output,type]=stages[i];
      scene.innerHTML=artwork(type,input,output,i);
      host.querySelector(".story-index").textContent="0"+(i+1)+" / 0"+stages.length;
      host.querySelector(".story-state").textContent="Stage "+(i+1)+" of "+stages.length;
      host.querySelector(".story-caption").textContent=input+" → "+output;
      host.querySelector(".story-progress i").style.width=((i+1)/stages.length*100)+"%";
      chapters.forEach((c,n)=>{
        c.classList.toggle("current",n===i);
        const b=c.querySelector("button");
        if (n===i) b.setAttribute("aria-current","step"); else b.removeAttribute("aria-current");
      });
      prev.disabled=i===0; next.disabled=i===stages.length-1;
    }
    function stop() { playing=false; clearTimeout(timer); play.textContent="▶ Play"; play.setAttribute("aria-pressed","false"); }
    function go(i) {
      if (i<0 || i>=stages.length) return;
      select(i);
      const mobile=matchMedia("(max-width: 760px)").matches;
      const offset=mobile ? Math.min(host.querySelector(".story-console").getBoundingClientRect().height+74,innerHeight*.63) : 105;
      const top=dialog.scrollTop+chapters[i].getBoundingClientRect().top-dialog.getBoundingClientRect().top-offset;
      lock=performance.now()+900;
      dialog.scrollTo({top,behavior:reduced.matches?"instant":"smooth"});
    }
    function schedule() {
      timer=setTimeout(()=>{
        if (!playing) return;
        if (active===stages.length-1) { stop(); return; }
        go(active+1); schedule();
      },4200);
    }
    play.addEventListener("click",()=>{
      if (playing) { stop(); return; }
      playing=true; play.textContent="Ⅱ Pause"; play.setAttribute("aria-pressed","true");
      if (active===stages.length-1) go(0);
      else go(active);
      schedule();
    },opts);
    prev.addEventListener("click",()=>{stop();go(active-1);},opts);
    next.addEventListener("click",()=>{stop();go(active+1);},opts);
    chapters.forEach((c,i)=>c.querySelector("button").addEventListener("click",()=>{stop();go(i);},opts));
    function sync() {
      frame=0;
      if (performance.now()<lock) return;
      const rect=dialog.getBoundingClientRect();
      const mobile=matchMedia("(max-width: 760px)").matches;
      const line=rect.top+(mobile?Math.min(host.querySelector(".story-console").getBoundingClientRect().height+90,innerHeight*.65):innerHeight*.38);
      const area=host.getBoundingClientRect();
      if (area.top>line || area.bottom<line) { if (playing && area.bottom<rect.top) stop(); return; }
      let i=0;
      chapters.forEach((c,n)=>{if(c.getBoundingClientRect().top<=line) i=n;});
      select(i);
    }
    dialog.addEventListener("scroll",()=>{if(!frame) frame=requestAnimationFrame(sync);},{...opts,passive:true});
    dialog.addEventListener("wheel",()=>{lock=0;stop();},{...opts,passive:true});
    dialog.addEventListener("touchstart",()=>{lock=0;stop();},{...opts,passive:true});
    select(0);
    return ()=>{stop();controller.abort();cancelAnimationFrame(frame);};
  }
  document.querySelectorAll("[data-project]").forEach((card,index)=>{
    const visual=card.querySelector(".project-visual");
    const strip=document.createElement("span");
    strip.className="preview-sequence";
    strip.setAttribute("aria-hidden","true");
    strip.innerHTML='<i></i><b>FLOW / 04 STAGES</b>';
    strip.style.setProperty("--sequence-delay",(-index*.65)+"s");
    visual?.append(strip);
    const copy=card.querySelector(".project-copy");
    if(copy && !copy.querySelector(".case-link")) {
      const link=document.createElement("span");
      link.className="case-link"; link.textContent="Explore system tour ↗"; copy.append(link);
    }
  });
  window.PortfolioStory={mount};
})();

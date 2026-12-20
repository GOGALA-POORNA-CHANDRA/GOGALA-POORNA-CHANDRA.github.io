(() => {
  const section = document.querySelector(".journey");
  const sticky = section.querySelector(".journey-sticky");
  const viewport = section.querySelector(".journey-viewport");
  const track = section.querySelector(".journey-track");
  const meter = section.querySelector(".journey-meter i");
  const count = section.querySelector("#journey-count");
  const cards = [...track.children];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let distance = 0, enabled = false, queued = false;
  const clamp = n => Math.max(0,Math.min(1,n));
  function measure() {
    const header = document.querySelector(".site-header").offsetHeight;
    distance = Math.max(0,track.scrollWidth - viewport.clientWidth);
    enabled = !reduced.matches && innerWidth > 760 && sticky.offsetHeight < innerHeight - header - 12 && distance > 0;
    section.classList.toggle("journey-scroll",enabled);
    section.style.setProperty("--journey-top",header + "px");
    section.style.height = enabled ? (sticky.offsetHeight + distance) + "px" : "";
    update();
  }
  function update() {
    queued = false;
    const header = document.querySelector(".site-header").offsetHeight;
    const progress = enabled ? clamp((header - section.getBoundingClientRect().top) / distance) :
      clamp(viewport.scrollLeft / Math.max(1,track.scrollWidth - viewport.clientWidth));
    track.style.transform = enabled ? "translate3d(" + (-distance * progress) + "px,0,0)" : "";
    meter.style.width = ((1 + progress * (cards.length-1)) / cards.length * 100) + "%";
    const index = Math.min(cards.length, Math.floor(progress * (cards.length-1) + .5) + 1);
    count.textContent = String(index).padStart(2,"0") + " / " + String(cards.length).padStart(2,"0");
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener("scroll",queue,{passive:true});
  viewport.addEventListener("scroll",queue,{passive:true});
  addEventListener("resize",measure,{passive:true});
  reduced.addEventListener("change",measure);
  section.querySelectorAll("details").forEach(detail => detail.addEventListener("toggle",measure));
  track.addEventListener("focusin",event => {
    const card = event.target.closest(".journey-card");
    if (!enabled || !card) return;
    const index = cards.indexOf(card);
    const progress = clamp((card.offsetLeft - cards[0].offsetLeft) / distance);
    if (index >= 0) {
      const top = scrollY + section.getBoundingClientRect().top - document.querySelector(".site-header").offsetHeight;
      scrollTo({top:top+distance*progress,behavior:"instant"});
    }
  });
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(sticky);
  measure();
})();

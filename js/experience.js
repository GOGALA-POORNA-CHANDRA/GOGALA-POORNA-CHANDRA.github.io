(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const filters = [...document.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-category]")];
  filters.forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projects.forEach(project => {
      project.hidden = selected !== "all" && project.dataset.category !== selected;
    });
  }));

  const hero = document.querySelector(".hero");
  const scene = document.querySelector(".hero-scene");
  hero.addEventListener("pointermove", event => {
    if (reduced.matches || event.pointerType === "touch") return;
    const box = hero.getBoundingClientRect();
    scene.style.setProperty("--mx", ((event.clientX - box.left) / box.width - .5) * 12 + "px");
    scene.style.setProperty("--my", ((event.clientY - box.top) / box.height - .5) * 8 + "px");
  });
  hero.addEventListener("pointerleave", () => {
    scene.style.setProperty("--mx", "0px");
    scene.style.setProperty("--my", "0px");
  });

  if ("IntersectionObserver" in window && !reduced.matches) {
    const targets = document.querySelectorAll(".section-heading,.profile-layout,.profile-facts,.timeline-item,.education-layout,.languages");
    targets.forEach(element => element.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    document.documentElement.classList.add("motion-ready");
    targets.forEach(element => observer.observe(element));
  }
})();

(() => {
  const tabs = [...document.querySelectorAll(".focus-tabs [role=tab]")];
  function selectTab(tab, focus) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab, false));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + tabs.length - 1) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next], true);
    });
  });
})();

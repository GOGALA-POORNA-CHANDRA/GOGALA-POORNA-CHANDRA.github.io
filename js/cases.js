(() => {
  const dialog = document.querySelector("#case-dialog");
  const sources = {
    grounding: "grounded-or-not", recharge: "Mobile_Prepaid_Recharge",
    vehicle: "Vehicle_Service_Management", vision: "Emotion_Age_Gender_prediction"
  };
  const tabs = ["Overview","Architecture","Challenges","Code & demo"];
  let current, active = 0, selectedNode = 0, returnFocus, runs = 0, disposeStory;
  const esc = text => String(text).replace(/[&<>"']/g,c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const artwork = key => "assets/project-" + key + ".svg";
  function highlight(code) {
    const fragment = document.createDocumentFragment();
    const pattern = /(#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|return|if|raise|for|in|not|public|class|new|void|import|from|True|False|None)\b|\b\d+(?:\.\d+)?\b)/g;
    let last = 0;
    for (const match of code.matchAll(pattern)) {
      fragment.append(document.createTextNode(code.slice(last,match.index)));
      const span = document.createElement("span"), word = match[0];
      span.className = word.startsWith("#") || word.startsWith("//") ? "token-comment" : /^["']/.test(word) ? "token-string" : /^\d/.test(word) ? "token-number" : "token-key";
      span.textContent = word;
      fragment.append(span);
      last = match.index + word.length;
    }
    fragment.append(document.createTextNode(code.slice(last)));
    return fragment;
  }
  function open(key) {
    if (!projectData[key]) return;
    if (!dialog.open) returnFocus = document.activeElement;
    disposeStory?.();
    current = key; active = 0; selectedNode = 0; runs = 0;
    const project = projectData[key];
    dialog.innerHTML = `
      <div class="case-top"><div class="container case-top-inner"><span class="case-kicker">&lt; GPC / PROJECT EXPERIENCE &gt;</span><div class="case-top-actions"><button class="case-next" data-next-project>Next project →</button><button class="case-close" data-case-close>Close <span>×</span></button></div></div></div>
      <div class="container case-body">
        <div class="case-title-wrap"><div class="case-title-copy"><div class="case-kicker">${esc(project.category)} · PROJECT ${String(Object.keys(projectData).indexOf(key)+1).padStart(2,"0")} / ${String(Object.keys(projectData).length).padStart(2,"0")}</div><h2 id="case-title">${esc(project.title)}</h2>
        <p class="case-intro">${esc(project.intro)}</p></div>
        <div class="case-title-art" aria-hidden="true"><img src="${artwork(key)}" alt=""></div></div>
        <section class="story-tour" aria-label="Project system tour"></section>
        <section class="case-notebook"><div class="case-kicker">ENGINEERING NOTEBOOK</div><h3>Inside the build.</h3>
        <div class="case-tabs" role="tablist" aria-label="Case study sections">${tabs.map((tab,i) => `<button id="case-tab-${i}" role="tab" aria-controls="case-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-case-tab="${i}"><span>0${i+1}</span> ${tab}</button>`).join("")}</div>
        <div id="case-panel" class="case-panel" role="tabpanel" aria-labelledby="case-tab-0" tabindex="0"></div></section>
      </div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("dialog-open");
    render();
    disposeStory = window.PortfolioStory.mount(dialog.querySelector(".story-tour"),key,dialog);
    dialog.querySelector("[data-case-close]").focus();
    const url = new URL(location.href);
    url.searchParams.set("project",key);
    history.replaceState(null,"",url);
  }
  function close() { if (dialog.open) dialog.close(); }
  dialog.addEventListener("close", () => {
    disposeStory?.(); disposeStory = null;
    document.body.classList.remove("dialog-open");
    const url = new URL(location.href);
    url.searchParams.delete("project");
    history.replaceState(null,"",url);
    returnFocus?.focus({preventScroll:true});
  });
  function selectTab(index, focus = false) {
    active = index;
    dialog.querySelectorAll("[data-case-tab]").forEach((button,i) => {
      button.setAttribute("aria-selected",String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    const panel = dialog.querySelector("#case-panel");
    panel.setAttribute("aria-labelledby","case-tab-" + index);
    render();
    if (focus) dialog.querySelector("#case-tab-" + index).focus();
  }
  function diagram(project) {
    const nodes = project.nodes.map(([name],i) => {
      const x = 12 + i*166;
      const words = name.split(" ");
      const lines = words.length > 1 && name.length > 12 ? [words.slice(0,-1).join(" "),words.at(-1)] : [name];
      return `<g class="diagram-node ${i === selectedNode ? "selected" : ""}" data-node="${i}" role="button" tabindex="0" aria-label="${esc(name)}" aria-pressed="${i === selectedNode}" transform="translate(${x} 35)">
        <rect width="145" height="76" rx="10"/><text x="72.5" y="${lines.length === 1 ? 43 : 36}" text-anchor="middle">${lines.map((line,j) => `<tspan x="72.5" dy="${j ? 16 : 0}">${esc(line)}</tspan>`).join("")}</text>
        <text class="node-number" x="12" y="17">0${i+1}</text></g>`;
    }).join("");
    const lines = [0,1,2].map(i => `<path class="diagram-line" d="M${157+i*166} 73 H${178+i*166}"/>`).join("");
    return `<div class="diagram-box"><svg viewBox="0 0 680 145" role="group" aria-label="Conceptual system architecture">${lines}${nodes}</svg>
      <div class="node-detail" role="status"><strong>${esc(project.nodes[selectedNode][0])}</strong><p>${esc(project.nodes[selectedNode][1])}</p></div></div>`;
  }
  function render() {
    const project = projectData[current], panel = dialog.querySelector("#case-panel");
    if (active === 0) {
      const source = sources[current] ? `<a class="text-link" href="https://github.com/GOGALA-POORNA-CHANDRA/${sources[current]}" target="_blank" rel="noreferrer">View source on GitHub ↗</a>` : "";
      const stats = current === "profile" ? [["8","AI capabilities"],[project.nodes.length,"System components"]] : [[project.nodes.length,"System components"],[project.stack.length,"Technologies"]];
      panel.innerHTML = `<div class="case-overview"><div class="case-art"><img src="${artwork(current)}" alt="Technical illustration for ${esc(project.title)}"></div>
        <div><h3>Project overview</h3><p>${esc(project.intro)}</p><div class="case-stats">${stats.map(([n,label]) => `<div class="case-stat"><strong>${n}</strong><small>${label}</small></div>`).join("")}<div class="case-stat"><strong id="run-count">${runs}</strong><small>Demo runs</small></div></div>${source}</div></div>
        ${current === "profile" ? '<div class="challenge"><h4>AI capabilities</h4><p>Resume extraction · Job extraction · Bidirectional matching · Skill gaps · Duplicate detection · Mock interviews · Answer evaluation · Support chatbot</p></div>' : ""}
        <div class="tags">${project.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>`;
      const lab = document.createElement("div");
      lab.className = "case-lab";
      panel.append(lab);
      window.PortfolioLab.mount(lab,current);
    } else if (active === 1) {
      panel.innerHTML = `<h3>System architecture</h3><p>Conceptual data flow. Select a component to inspect its responsibility.</p>` + diagram(project);
    } else if (active === 2) {
      panel.innerHTML = `<h3>Engineering challenges</h3>` + project.challenges.map(([title,problem,solution],i) => `
        <article class="challenge"><div class="case-kicker">CHALLENGE 0${i+1}</div><h4>${esc(title)}</h4><p>${esc(problem)}</p><div class="solution"><strong>Approach</strong><p>${esc(solution)}</p></div></article>`).join("");
    } else {
      panel.innerHTML = `<h3>Code & interactive demo</h3><p>Illustrative code and a local simulation of the workflow.</p>
        <div class="code-box"><div class="code-head"><span>${esc(project.language)} · Example</span><button data-copy>Copy code</button></div><pre><code></code></pre><span class="copy-status" role="status"></span></div>
        <p>${esc(project.demo)}</p><div class="case-lab"></div>`;
      panel.querySelector("code").append(highlight(project.code));
      window.PortfolioLab.mount(panel.querySelector(".case-lab"),current);
    }
  }
  dialog.addEventListener("lab:run", () => {
    runs++;
    const count = dialog.querySelector("#run-count");
    if (count) count.textContent = String(runs);
  });
  dialog.addEventListener("click", async event => {
    if (event.target.closest("[data-next-project]")) {
      const keys = Object.keys(projectData);
      open(keys[(keys.indexOf(current)+1)%keys.length]);
      return;
    }
    const closeButton = event.target.closest("[data-case-close]");
    if (closeButton) { close(); return; }
    const tab = event.target.closest("[data-case-tab]");
    if (tab) { selectTab(Number(tab.dataset.caseTab)); return; }
    const node = event.target.closest("[data-node]");
    if (node) { selectNode(Number(node.dataset.node)); return; }
    if (event.target.closest("[data-copy]")) {
      const status = dialog.querySelector(".copy-status");
      try { await navigator.clipboard.writeText(projectData[current].code); status.textContent = "Copied to clipboard."; }
      catch { status.textContent = "Copy unavailable. Select the code to copy it."; }
    }
  });
  function selectNode(index) {
    selectedNode = index;
    dialog.querySelectorAll("[data-node]").forEach((node,i) => {
      node.classList.toggle("selected",i === index);
      node.setAttribute("aria-pressed",String(i === index));
    });
    const detail = dialog.querySelector(".node-detail");
    detail.replaceChildren();
    const title = document.createElement("strong"), p = document.createElement("p");
    title.textContent = projectData[current].nodes[index][0];
    p.textContent = projectData[current].nodes[index][1];
    detail.append(title,p);
  }
  dialog.addEventListener("keydown", event => {
    const tab = event.target.closest("[data-case-tab]");
    if (tab) {
      let next;
      if (event.key === "ArrowRight") next = (active+1)%tabs.length;
      if (event.key === "ArrowLeft") next = (active+tabs.length-1)%tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length-1;
      if (next !== undefined) { event.preventDefault(); selectTab(next,true); }
    }
    const node = event.target.closest("[data-node]");
    if (node && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); selectNode(Number(node.dataset.node)); }
  });
  document.querySelectorAll("[data-project]").forEach(card => card.addEventListener("click", () => open(card.dataset.project)));
  window.PortfolioCases = { open, close };
  const initial = new URL(location.href).searchParams.get("project");
  if (initial && projectData[initial]) open(initial);
})();

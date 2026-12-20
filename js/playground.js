(() => {
  const icons = {
    profile: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8v-2a7 7 0 0 1 14 0v2"/>',
    rag: '<path d="M4 5h12v14H4z M8 9h5 M8 12h5 M8 15h3 M18 8h2v12h-9"/>',
    library: '<path d="M4 5h4v15H4z M10 4h4v16h-4z M16 6l4-1 3 14-4 1z"/>',
    grounding: '<path d="M5 12l4 4L19 6 M4 4h16v16H4z"/>',
    recharge: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 17h4"/>',
    vehicle: '<path d="M14 5a5 5 0 0 0-6 7L3 17l4 4 5-5a5 5 0 0 0 6-7l-4 3-3-3z"/>',
    vision: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>';
  const flows = {
    profile: ["Resume","LLM","JSON"], rag: ["Query","Vector search","Context"],
    library: ["HTTP","Spring API","MySQL"], grounding: ["Answer","Claims","Verdicts"],
    recharge: ["Client","REST API","Database"], vehicle: ["Dashboard","Service","MySQL"],
    vision: ["Frame","CNN","Labels"]
  };
  function flow(key) {
    return '<div class="lab-flow" aria-label="Workflow: ' + flows[key].join(" to ") + '">' +
      flows[key].map((label,i) => (i ? '<span class="flow-edge" aria-hidden="true"></span>' : '') +
        '<span class="flow-node"><i>' + String(i+1).padStart(2,"0") + '</i>' + label + '</span>').join("") + '</div>';
  }
  const names = { profile: "ProfileOnBoarder", rag: "RAG workspace", library: "Library API", grounding: "Grounded or Not", recharge: "Prepaid API", vehicle: "Service workflow", vision: "Vision pipeline" };
  const option = (value, text, selected) => `<option value="${value}" ${String(value) === String(selected) ? "selected" : ""}>${text}</option>`;
  const action = text => `<button class="lab-button" data-lab-run>${text} <span>↗</span></button>`;
  const select = (label, choices, value) => `<label class="lab-label">${label}<select data-lab-select>${choices.map(([v,t]) => option(v,t,value)).join("")}</select></label>`;
  const result = '<div class="lab-result" data-lab-result role="status"></div>';
  const candidates = [
    { name: "Aarav R.", skills: ["Java","Spring Boot","SQL","Git"] },
    { name: "Meera S.", skills: ["React","Java","SQL","Git"] },
    { name: "Rohan K.", skills: ["Python","SQL","Git"] }
  ];
  const required = ["Java","Spring Boot","SQL","Git"];
  const passages = [
    { text: "Built Spring Boot REST APIs with Java and MySQL.", terms: ["java","spring","backend","api","mysql"] },
    { text: "Used LangChain and ChromaDB for resume retrieval.", terms: ["ai","rag","langchain","chroma","retrieval"] },
    { text: "Developed React dashboards for service bookings.", terms: ["react","frontend","dashboard","service"] }
  ];
  const policy = ["The plan includes 30 days of access.", "The plan includes domestic calls."];
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9\s]/g,"").replace(/\s+/g," ").trim();
  function mount(target, key) {
    let value = "0";
    let step = 0;
    let balance = 499;
    const shell = content => `<div class="lab-app"><div class="lab-rail"><span class="lab-icon">${icon(key)}</span><span class="lab-rail-mark">⌘</span><span class="lab-rail-mark">▦</span></div><div class="lab-main"><div class="lab-title"><strong>${names[key]}</strong><span class="sample-pill"><i></i> SAMPLE</span></div><div class="lab-content">${content}</div></div></div>`;
    const heading = (kicker, title, description) => `<div class="lab-kicker">${kicker}</div><h3>${title}</h3><p class="lab-description">${description}</p>`;
    function render() {
      let content;
      if (key === "profile") {
        const person = candidates[Number(value)];
        content = heading("CANDIDATE MATCHING","Talent workspace","Compare a sample candidate with a Java backend role.") +
          select("Candidate", candidates.map((c,i) => [i,c.name]),value) +
          '<div class="lab-chips">' + person.skills.map(s => `<span>${s}</span>`).join("") + '</div>' + action("Run match") + result;
      } else if (key === "rag") {
        content = heading("RETRIEVAL PIPELINE","Resume search","Retrieve sample passages for a query.") +
          select("Query",[["0","Java backend"],["1","Generative AI retrieval"],["2","React frontend"]],value) + action("Retrieve context") + result;
      } else if (key === "library") {
        content = heading("GET /books/{id}","Library API","Inspect a sample REST response.") +
          select("Book ID",[["0","1 · Clean Code"],["1","2 · Design Patterns"],["2","3 · Not found"]],value) + action("Send GET") + result;
      } else if (key === "grounding") {
        content = heading("CLAIM CHECKER","Answer grounding","Compare claims with a fixed sample policy.") +
          '<div class="lab-policy"><small>REFERENCE POLICY</small><p>' + policy.join(" ") + '</p></div>' +
          '<label class="lab-label">Answer<textarea data-lab-answer rows="2"></textarea></label>' + action("Check claims") + result;
      } else if (key === "recharge") {
        content = heading("RECHARGE API","Plan manager","Simulate a recharge with demo credits.") +
          '<div class="lab-policy"><small>DEMO BALANCE</small><p>₹' + balance + '</p></div>' +
          select("Plan",[["0","₹199 · 28 days"],["1","₹299 · 30 days"],["2","₹399 · 56 days"]],value) + action("Recharge") + result;
      } else if (key === "vehicle") {
        content = heading("SERVICE WORKFLOW","Booking status","Advance a sample booking through its lifecycle.") +
          '<div class="lab-policy"><small>BOOKING VS104</small><p>' + ["Received","Assigned","In service","Completed"][step] + '</p></div>' + action(step === 3 ? "Reset booking" : "Advance status") + result;
      } else {
        content = heading("VISION PIPELINE","Frame processing","Inspect the stages of a sample vision workflow.") +
          select("Stage",[["0","Capture frame"],["1","Preprocess"],["2","Model inference"],["3","Display labels"]],value) + action("Inspect stage") + result;
      }
      target.innerHTML = shell(content.replace('<p class="lab-description">','<p class="lab-description">').replace('</p>','</p>' + flow(key)));
      if (key === "grounding") target.querySelector("[data-lab-answer]").value = "The plan includes 30 days of access. The plan includes unlimited international calls.";
    }
    function run() {
      const output = target.querySelector("[data-lab-result]");
      output.replaceChildren();
      const add = (title, text) => {
        const row = document.createElement("div");
        const strong = document.createElement("strong");
        const span = document.createElement("span");
        strong.textContent = title;
        span.textContent = text;
        row.append(strong, span);
        output.append(row);
      };
      if (key === "profile") {
        const person = candidates[Number(value)];
        const matched = required.filter(s => person.skills.includes(s));
        add(Math.round(matched.length / required.length * 100) + "% match", matched.length + " of " + required.length + " required skills");
        add("Matched skills", matched.join(", ") || "None");
      } else if (key === "rag") {
        const term = ["backend","ai","frontend"][Number(value)];
        const hits = passages.filter(p => p.terms.includes(term));
        hits.forEach(p => add("Sample keyword match",p.text));
      } else if (key === "library") {
        const books = [{id:1,title:"Clean Code"},{id:2,title:"Design Patterns"}];
        add(Number(value) === 2 ? "404 Not Found" : "200 OK", Number(value) === 2 ? '{"error":"Book not found"}' : JSON.stringify(books[Number(value)]));
      } else if (key === "grounding") {
        const claims = target.querySelector("[data-lab-answer]").value.match(/[^.!?]+[.!?]?/g) || [];
        if (!claims.length) add("No claims","Enter an answer to check.");
        claims.forEach(c => add(policy.some(p => normalize(p) === normalize(c)) ? "Supported" : "Not found",c.trim()));
      } else if (key === "recharge") {
        const price = [199,299,399][Number(value)];
        if (balance < price) add("Insufficient balance","Reload the preview to reset demo credits.");
        else { balance -= price; render(); target.querySelector("[data-lab-result]").textContent = "Recharge recorded. Demo balance ₹" + balance + "."; }
      } else if (key === "vehicle") {
        step = (step + 1) % 4;
        render();
        target.querySelector("[data-lab-result]").textContent = "Status updated.";
      } else {
        add("Stage " + (Number(value)+1),["OpenCV captures a camera frame.","Resize and normalize the facial crop.","Pass the prepared input to the model.","Draw estimated labels and bounding boxes."][Number(value)]);
      }
      target.dispatchEvent(new CustomEvent("lab:run",{bubbles:true}));
    }
    target.addEventListener("change", e => {
      if (e.target.matches("[data-lab-select]")) {
        value = e.target.value;
        if (key !== "grounding") target.querySelector("[data-lab-result]")?.replaceChildren();
        if (key === "profile") {
          target.querySelector(".lab-chips").innerHTML = candidates[Number(value)].skills.map(s => `<span>${s}</span>`).join("");
        }
      }
    });
    target.addEventListener("click", e => { if (e.target.closest("[data-lab-run]")) run(); });
    render();
  }
  window.PortfolioLab = { mount };
  const hero = document.querySelector("#app-preview");
  const buttons = [...document.querySelectorAll("[data-preview]")];
  let current;
  function show(key) {
    if (key === current) return;
    current = key;
    // Replace the host to remove listeners belonging to the previous lab.
    const host = document.createElement("div");
    host.className = "lab-host";
    hero.replaceChildren(host);
    mount(host,key);
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.preview === key)));
    document.querySelector("#app-address").textContent = key + " / local preview";
    document.querySelector("#preview-count").textContent = String(buttons.findIndex(b => b.dataset.preview === key)+1).padStart(2,"0") + " / " + String(buttons.length).padStart(2,"0");
  }
  buttons.forEach(button => button.addEventListener("click", () => show(button.dataset.preview)));
  show("profile");
})();

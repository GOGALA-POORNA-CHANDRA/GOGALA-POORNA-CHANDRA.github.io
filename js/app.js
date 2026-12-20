(() => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  const command = document.querySelector("#command-dialog");
  const input = document.querySelector("#command-input");
  const list = document.querySelector("#command-list");
  const terminal = document.querySelector("#terminal-panel");
  const terminalInput = document.querySelector("#terminal-input");
  const output = document.querySelector("#terminal-output");
  const cards = [...document.querySelectorAll("[data-project]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  let results = [], selected = 0;
  document.querySelector("#year").textContent = new Date().getFullYear();
  function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); }
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click",closeMenu));

  const notice = document.createElement("div");
  notice.className = "related-notice";
  notice.hidden = true;
  const noticeText = document.createElement("span");
  const clear = document.createElement("button");
  clear.textContent = "Clear skill filter ×";
  notice.append(noticeText,clear);
  document.querySelector(".project-grid").before(notice);
  function clearRelated() {
    notice.hidden = true;
    cards.forEach(card => card.classList.remove("related","muted-project"));
  }
  clear.addEventListener("click",clearRelated);
  function filterProjects(category) {
    clearRelated();
    filters.forEach(button => {
      const active = button.dataset.filter === category;
      button.classList.toggle("active",active);
      button.setAttribute("aria-pressed",String(active));
    });
    cards.forEach(card => { card.hidden = category !== "all" && card.dataset.category !== category; });
  }
  filters.forEach(button => button.addEventListener("click",() => filterProjects(button.dataset.filter)));
  function related(skill) {
    filterProjects("all");
    const aliases = { "Spring Data JPA": "JPA", "Prompt engineering": "Prompt engineering", "REST APIs": "REST", "Generative AI": "Generative AI" };
    const term = (aliases[skill] || skill).toLowerCase();
    let matches = 0;
    cards.forEach(card => {
      const match = projectData[card.dataset.project].stack.some(s => s.toLowerCase() === term);
      if (match) matches++;
      card.classList.toggle("related",match);
      card.classList.toggle("muted-project",!match);
    });
    noticeText.textContent = matches ? matches + " related project" + (matches === 1 ? "" : "s") + " · " + skill : "No featured projects list " + skill + ".";
    notice.hidden = false;
    go("projects");
  }
  document.querySelectorAll("[data-skill]").forEach(button => button.addEventListener("click",() => related(button.dataset.skill)));
  function go(section) {
    closeMenu();
    const element = document.getElementById(section);
    if (element) {
      history.replaceState(null,"","#" + section);
      element.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    }
  }
  function toggleTerminal(force) {
    const open = force === undefined ? terminal.hidden : force;
    terminal.hidden = !open;
    if (open) terminalInput.focus();
  }
  function openPalette() {
    closeMenu();
    if (document.querySelector("#case-dialog").open) window.PortfolioCases?.close();
    input.value = "";
    selected = 0;
    if (!command.open) command.showModal();
    renderCommands();
    input.focus();
  }
  const commands = [
    { name:"Projects", hint:"Navigate to the project workspace", run:() => go("projects") },
    { name:"Skills", hint:"Explore the technical stack", run:() => go("skills") },
    { name:"Journey", hint:"Experience and education", run:() => go("journey") },
    { name:"About", hint:"Meet the developer", run:() => go("about") },
    { name:"Contact", hint:"Email and social links", run:() => go("contact") },
    { name:"Playground", hint:"Try the interactive lab", run:() => go("playground") },
    { name:"Whoami", hint:"Open the portfolio terminal", run:() => toggleTerminal(true) },
    { name:"Terminal", hint:"Toggle terminal mode", run:() => toggleTerminal() },
    ...Object.entries(projectData).map(([key,p]) => ({ name:p.title, hint:"Open case study", run:() => window.PortfolioCases.open(key) }))
  ];
  function renderCommands() {
    const query = input.value.trim().toLowerCase();
    results = commands.filter(c => (c.name + " " + c.hint).toLowerCase().includes(query));
    selected = Math.min(selected,Math.max(0,results.length-1));
    list.replaceChildren();
    if (!results.length) { list.textContent = "No matching commands."; return; }
    results.forEach((item,i) => {
      const button = document.createElement("button");
      button.className = i === selected ? "selected" : "";
      const name = document.createElement("strong"), hint = document.createElement("span");
      name.textContent = item.name; hint.textContent = item.hint;
      button.append(name,hint);
      button.addEventListener("click",() => execute(i));
      list.append(button);
    });
  }
  function execute(i) {
    const item = results[i];
    if (!item) return;
    command.close();
    item.run();
  }
  document.querySelectorAll("[data-command]").forEach(button => button.addEventListener("click",openPalette));
  document.querySelectorAll("[data-terminal]").forEach(button => button.addEventListener("click",() => toggleTerminal()));
  document.querySelector("[data-close-command]").addEventListener("click",() => command.close());
  document.querySelector("[data-close-terminal]").addEventListener("click",() => toggleTerminal(false));
  input.addEventListener("input",() => { selected = 0; renderCommands(); });
  command.addEventListener("keydown",event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!results.length) return;
      selected = (selected + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
      renderCommands();
      list.children[selected]?.scrollIntoView({block:"nearest"});
    }
    if (event.key === "Enter" && event.target === input) { event.preventDefault(); execute(selected); }
  });
  document.addEventListener("keydown",event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openPalette(); }
    if (event.key === "Escape") closeMenu();
  });
  const terminalCommands = "help · whoami · projects · skills · journey · contact · lab · open <project> · clear · exit";
  function line(text) {
    const p = document.createElement("p"); p.textContent = text; output.append(p); output.scrollTop = output.scrollHeight;
  }
  document.querySelector("#terminal-form").addEventListener("submit",event => {
    event.preventDefault();
    const raw = terminalInput.value.trim();
    terminalInput.value = "";
    if (!raw) return;
    line("guest@portfolio:~$ " + raw);
    const [commandName,...args] = raw.toLowerCase().split(/\s+/);
    if (commandName === "help") line(terminalCommands);
    else if (commandName === "whoami") line("Gogala Poorna Chandra · Generative AI and Java Backend Engineer");
    else if (commandName === "clear") output.replaceChildren();
    else if (commandName === "exit") toggleTerminal(false);
    else if (commandName === "open") {
      const key = args.join(" ");
      const match = Object.entries(projectData).find(([id,p]) => id === key || p.title.toLowerCase() === key);
      if (match) { toggleTerminal(false); window.PortfolioCases.open(match[0]); }
      else line("Project not found. Type projects for the list.");
    } else if (commandName === "projects") {
      line(Object.entries(projectData).map(([id,p]) => id + " · " + p.title).join("\n"));
      toggleTerminal(false); go("projects");
    } else if (["skills","journey","contact","about","lab"].includes(commandName)) {
      toggleTerminal(false); go(commandName === "lab" ? "playground" : commandName);
    } else line("Unknown command. Type help.");
  });
})();

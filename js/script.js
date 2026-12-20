const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
function closeMenu() {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.querySelector("#year").textContent = new Date().getFullYear();

const projectData = {
  profile: {
    kicker: "FREELANCE PROJECT · PYTHON / DJANGO / OPENAI API",
    title: "ProfileOnBoarder",
    intro: "AI-enabled recruitment platform work focused on turning candidate and job information into structured data and useful hiring workflows.",
    blocks: [
      ["PROJECT OVERVIEW", "Worked on AI capabilities for a recruitment platform. The workflow uses LLM-powered processing to extract information, compare profiles with job requirements and support candidate evaluation."],
      ["WHAT I IMPLEMENTED", ["Resume extraction into structured information", "Job-description extraction into structured requirements", "Candidate-to-job matching with relevance scores and reasons", "Skill-gap analysis and recommendations", "Duplicate candidate/profile detection", "Mock interview question generation", "Candidate answer evaluation and scoring", "AI support chat workflow"]],
      ["LLM INTEGRATION", ["Prompt-driven requests using the OpenAI API", "Structured JSON-style outputs for application workflows", "Database-stored prompts and response parsing", "Retry handling for model/API response failures", "API call logging with token and cost information"]],
      ["ENGINEERING FLOW", "Input document or user request → prompt construction → LLM API call → structured response parsing → application workflow / persistence. The exact flow varies by feature."],
      ["TECHNOLOGIES", ["Python", "Django", "OpenAI API", "Prompt engineering", "JSON response handling", "Relational database"]],
      ["MY CONTRIBUTION", "Implemented application-facing AI workflows and integrated LLM responses into recruitment features. The freelance work connected structured model responses to candidate and hiring workflows."]
    ]
  },
  library: {
    kicker: "BACKEND PROJECT · JAVA / SPRING BOOT",
    title: "Library Management System",
    intro: "A Java backend application built to practise REST API development, persistence and common backend application concerns.",
    blocks: [
      ["PROJECT OVERVIEW", "A backend-focused library management application built with Spring Boot and a relational database. The project is organized around API endpoints, application logic and persistent data access."],
      ["WHAT I IMPLEMENTED", ["REST API endpoints for application operations", "Layered backend structure using Spring Boot", "Data persistence using JPA / Hibernate", "JWT-based authentication", "Request validation", "Centralized exception handling"]],
      ["BACKEND DESIGN", "HTTP request → controller → service/business logic → repository/data access → MySQL. This separation keeps request handling, application logic and persistence concerns organized."],
      ["TECHNOLOGIES", ["Java", "Spring Boot", "REST APIs", "JPA / Hibernate", "MySQL", "JWT", "Validation", "Exception handling", "Postman"]],
      ["WHAT THIS PROJECT DEMONSTRATES", "Building API-driven backend functionality, connecting Java application logic to a relational database, and handling common concerns such as authentication, validation and errors."]
    ]
  },
  recharge: {
    kicker: "FULL STACK PROJECT · FEB — APR 2025",
    title: "Mobile Prepaid Management System",
    intro: "A React and Spring Boot application for managing prepaid plans, recharges and account history.",
    blocks: [
      ["PROJECT OVERVIEW", "Built a full stack application with distinct user and admin modules. React provides the dashboard; Spring Boot exposes REST APIs backed by MySQL."],
      ["WHAT I IMPLEMENTED", ["User registration and login with JWT authentication", "Role based access for admins and users", "Plan management and recharge operations", "Balance tracking and transaction history", "Reusable React components and dashboard updates"]],
      ["TECHNOLOGIES", ["React", "Java", "Spring Boot", "REST APIs", "MySQL", "JWT"]],
      ["ENGINEERING FOCUS", "Connected frontend state and backend APIs while keeping user and admin responsibilities organized."]
    ]
  },
  vehicle: {
    kicker: "FULL STACK PROJECT · FEB — APR 2025",
    title: "Vehicle Service Management System",
    intro: "A full stack application for booking vehicle services and tracking progress through a React dashboard.",
    blocks: [
      ["PROJECT OVERVIEW", "The application supports customer bookings and service history alongside admin workflows for approving bookings, assigning technicians and updating progress."],
      ["FEATURES", ["User and admin modules with role based access", "Service booking and status tracking", "Invoice generation and payment tracking", "Feedback management and service history", "JWT authentication and REST API integration"]],
      ["TECHNOLOGIES", ["React", "Java", "Spring Boot", "MySQL", "JWT", "REST APIs"]],
      ["ENGINEERING FOCUS", "Connected the React dashboard to modular Spring Boot APIs and persistent service records."]
    ]
  },
  rag: {
    kicker: "HANDS-ON IMPLEMENTATION · GENERATIVE AI",
    title: "RAG Resume Extraction",
    intro: "A hands-on Retrieval-Augmented Generation workflow exploring how resume documents can be processed and relevant context retrieved for an LLM.",
    blocks: [
      ["GOAL", "Explore a retrieval-based approach to resume information extraction, where relevant document context is retrieved before being passed to a language model."],
      ["WORKFLOW", ["Load and process resume document text", "Split content into smaller chunks", "Generate embeddings for text chunks", "Store and index vectors in ChromaDB", "Run semantic similarity retrieval for relevant context", "Pass retrieved context to an LLM through a LangChain workflow"]],
      ["WHY RAG", "Instead of relying only on a model's general knowledge, retrieval supplies relevant source context at query time. This helps ground the generated response in the resume content that was indexed."],
      ["TECHNOLOGIES", ["Python", "LangChain", "ChromaDB", "Embeddings", "OpenAI API", "Semantic search"]],
      ["SCOPE", "This is presented as a hands-on implementation/learning build, not as a formally deployed production product."]
    ]
  },
  grounding: {
    kicker: "OPEN SOURCE · PYTHON",
    title: "Grounded or Not",
    intro: "A Python tool that checks individual claims in an AI answer against a reference policy.",
    blocks: [
      ["HOW IT WORKS", "The checker splits an answer into claims, normalizes text and compares each claim with sentences in the reference policy."],
      ["VERDICTS", ["Supported when a claim matches the policy", "Not found when the checker cannot find a matching sentence", "Mixed answers receive a result for each claim"]],
      ["DESIGN", "The project separates text normalization, claim checking and answer checking into small functions. Its tests cover supported, unsupported and mixed answers."],
      ["LIMITATION", "The current checker uses text matching. Paraphrases and contradictions need more advanced handling."],
      ["TECHNOLOGIES", ["Python", "unittest", "Text processing"]]
    ]
  },
  vision: {
    kicker: "COMPUTER VISION · NOV 2024 — APR 2025",
    title: "Multimodal Facial Analysis",
    intro: "A computer vision project exploring facial-expression recognition and age-gender classification using deep-learning tools.",
    blocks: [
      ["PROJECT OVERVIEW", "Worked with the FER2013 facial expression dataset and computer-vision tooling to explore facial emotion recognition alongside age-gender classification."],
      ["WHAT I WORKED ON", ["Image and dataset preprocessing", "Facial image handling with OpenCV", "Deep-learning model workflow using TensorFlow and Keras", "Model training and evaluation activities", "Exploration of emotion and age-gender classification outputs"]],
      ["TECHNOLOGIES", ["Python", "FER2013", "TensorFlow", "Keras", "OpenCV", "NumPy", "Pandas"]],
      ["LEARNING OUTCOME", "Integrated live OpenCV frames with CNN predictions and on-screen bounding boxes. Used Pandas and NumPy for dataset preparation and explored augmentation across lighting and facial angles."]
    ]
  }
};

const modal = document.querySelector("#project-modal");
let previousFocus;
function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  previousFocus = document.activeElement;
  const sources = {
    recharge: "Mobile_Prepaid_Recharge",
    vehicle: "Vehicle_Service_Management",
    vision: "Emotion_Age_Gender_prediction",
    grounding: "grounded-or-not"
  };
  document.querySelector("#modal-kicker").textContent = project.kicker;
  document.querySelector("#modal-title").textContent = project.title;
  document.querySelector("#modal-intro").textContent = project.intro;
  const content = document.querySelector("#modal-content");
  content.replaceChildren();
  if (sources[key]) {
    const link = document.createElement("a");
    link.className = "source-link";
    link.href = "https://github.com/GOGALA-POORNA-CHANDRA/" + sources[key];
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "View source on GitHub ↗";
    content.append(link);
  }
  project.blocks.forEach(([heading, value]) => {
    const block = document.createElement("section");
    block.className = "detail-block";
    const title = document.createElement("h3");
    title.textContent = heading;
    block.append(title);
    if (heading === "TECHNOLOGIES") {
      const tags = document.createElement("div");
      tags.className = "detail-tags";
      value.forEach(item => {
        const tag = document.createElement("span");
        tag.textContent = item;
        tags.append(tag);
      });
      block.append(tags);
    } else if (Array.isArray(value)) {
      const list = document.createElement("ul");
      value.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      block.append(list);
    } else {
      const p = document.createElement("p");
      p.textContent = value;
      block.append(p);
    }
    content.append(block);
  });
  modal.querySelector(".modal-panel").scrollTop = 0;
  document.querySelectorAll("body > header, body > main, body > footer").forEach(element => { element.inert = true; });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.querySelectorAll("body > header, body > main, body > footer").forEach(element => { element.inert = false; });
  previousFocus?.focus();
}
document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
    if (modal.classList.contains("open")) closeProject();
  }
  if (event.key === "Tab" && modal.classList.contains("open")) {
    const controls = [...modal.querySelectorAll("button, a[href]")];
    if (event.shiftKey && document.activeElement === controls[0]) {
      event.preventDefault(); controls.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
      event.preventDefault(); controls[0].focus();
    }
  }
});

const progress = document.querySelector(".progress");
let pending = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  pending = false;
}
addEventListener("scroll", () => {
  if (!pending) { pending = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
updateProgress();
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach(link => {
        const active = link.hash === "#" + entry.target.id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-20% 0px -65% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => navObserver.observe(section));
}

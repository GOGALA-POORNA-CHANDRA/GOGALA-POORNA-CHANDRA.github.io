const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navItems.forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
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
      ["MY CONTRIBUTION", "Implemented application-facing AI workflows and integrated LLM responses into recruitment features. This is a freelance project; the details shown describe the feature scope worked on, not a claim of independently operating a large-scale production AI platform."]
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
    kicker: "BACKEND PROJECT · JAVA / SPRING BOOT",
    title: "Mobile Prepaid Recharge System",
    intro: "A modular prepaid recharge application with separate user and admin modules and dedicated controllers within one application.",
    blocks: [
      ["PROJECT OVERVIEW", "A Spring Boot application organized into distinct user-facing and admin-facing modules. The modules have their own controllers while remaining part of the same application."],
      ["WHAT I IMPLEMENTED", ["Separated user and admin responsibilities into distinct modules", "Organized request handling through dedicated controllers", "Built backend functionality using Spring Boot", "Connected application functionality with MySQL", "Exposed REST-style backend operations"]],
      ["APPLICATION STRUCTURE", "Client request → relevant user/admin controller → application logic → database interaction. The user and admin areas are modular parts of one application; they are not presented as independently deployed microservices."],
      ["TECHNOLOGIES", ["Java", "Spring Boot", "REST APIs", "MySQL"]],
      ["ENGINEERING FOCUS", "Practising modular organization, controller responsibilities, backend request handling and relational database integration."]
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
  vision: {
    kicker: "ACADEMIC PROJECT · COMPUTER VISION",
    title: "Facial Emotion & Age-Gender Classification",
    intro: "A computer vision project exploring facial-expression recognition and age-gender classification using deep-learning tools.",
    blocks: [
      ["PROJECT OVERVIEW", "Worked with the FER2013 facial expression dataset and computer-vision tooling to explore facial emotion recognition alongside age-gender classification."],
      ["WHAT I WORKED ON", ["Image and dataset preprocessing", "Facial image handling with OpenCV", "Deep-learning model workflow using TensorFlow and Keras", "Model training and evaluation activities", "Exploration of emotion and age-gender classification outputs"]],
      ["TECHNOLOGIES", ["Python", "FER2013", "TensorFlow", "Keras", "OpenCV", "NumPy", "Pandas"]],
      ["LEARNING OUTCOME", "Built familiarity with image-based data preparation, deep-learning workflows and the practical steps involved in training and evaluating computer-vision models."]
    ]
  }
};

const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalKicker = document.querySelector("#modal-kicker");
const modalIntro = document.querySelector("#modal-intro");
const modalContent = document.querySelector("#modal-content");

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalIntro.textContent = project.intro;
  modalContent.replaceChildren();
  project.blocks.forEach(([heading, content]) => {
    const block = document.createElement("section");
    block.className = "detail-block";
    const title = document.createElement("h3");
    title.textContent = heading;
    block.append(title);
    if (Array.isArray(content)) {
      const list = document.createElement("ul");
      content.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      block.append(list);
    } else {
      const p = document.createElement("p");
      p.textContent = content;
      block.append(p);
    }
    if (heading === "TECHNOLOGIES") {
      block.classList.add("full");
      const tags = document.createElement("div");
      tags.className = "detail-tags";
      (Array.isArray(content) ? content : [content]).forEach(item => {
        const tag = document.createElement("span");
        tag.textContent = item;
        tags.append(tag);
      });
      block.replaceChildren(title, tags);
    }
    modalContent.append(block);
  });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".modal-close").focus();
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

const revealTargets = document.querySelectorAll(".section-head,.about-main,.stat-card,.skill-card,.experience,.project-card,.edu-card");
revealTargets.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("visible"));
}

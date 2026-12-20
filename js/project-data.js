const projectData = {
  profile: {
    title: "ProfileOnBoarder", category: "Generative AI · Freelance",
    intro: "An AI recruitment platform that turns resumes and job descriptions into structured profiles, matching insights and interview workflows.",
    stack: ["Python","Django","OpenAI API","MySQL","LLMs","Prompt engineering","Generative AI"],
    nodes: [
      ["Django API","Receives resume and job inputs and coordinates recruitment workflows."],
      ["Prompt layer","Builds task specific prompts for extraction, matching and evaluation."],
      ["OpenAI API","Returns structured model responses for the requested task."],
      ["Validation & storage","Validates JSON outputs and stores application records in MySQL."]
    ],
    challenges: [
      ["Structured extraction","Free form resumes and job descriptions vary in format.","Define expected JSON fields and validate the model response before using it in the application."],
      ["Reliable API calls","Model requests can fail or return incomplete responses.","Handle errors and retries, batch requests where appropriate, and track tokens and cost."],
      ["Useful matching","A score alone gives recruiters little context.","Return candidate and job relevance with explanations, skill gaps and learning recommendations."]
    ],
    code: `def validate_profile(data):
    required = ("name", "skills")
    if not isinstance(data, dict):
        raise ValueError("Expected an object")
    if any(key not in data for key in required):
        raise ValueError("Missing profile fields")
    if not isinstance(data["skills"], list):
        raise ValueError("Skills must be a list")
    return data`,
    language: "Python", demo: "Match a sample candidate against a Java role."
  },
  rag: {
    title: "RAG Resume Extraction", category: "Generative AI · Hands on practice",
    intro: "A retrieval workflow that embeds resume chunks, finds relevant context in ChromaDB and supplies it to an LLM.",
    stack: ["Python","LangChain","ChromaDB","Embeddings","OpenAI API","RAG","Generative AI"],
    nodes: [
      ["Resume loader","Extracts document text and splits it into manageable chunks."],
      ["Embeddings","Converts chunks and queries into vectors for similarity search."],
      ["ChromaDB","Stores vectors and retrieves chunks relevant to a query."],
      ["LLM response","Uses retrieved context in a LangChain prompt for extraction."]
    ],
    challenges: [
      ["Context boundaries","A long resume can exceed a useful prompt size.","Split text into chunks with overlap so relevant details remain available."],
      ["Relevant retrieval","A query may retrieve loosely related content.","Inspect retrieved chunks and adjust query phrasing and retrieval settings."],
      ["Grounded answers","An LLM can generate details absent from the resume.","Provide retrieved context and ask the model to report missing information."]
    ],
    code: `def retrieve_context(vector_store, query):
    documents = vector_store.similarity_search(
        query, k=3
    )
    return "\\n".join(
        document.page_content for document in documents
    )`,
    language: "Python", demo: "Choose a question to retrieve matching sample resume passages."
  },
  grounding: {
    title: "Grounded or Not", category: "Generative AI · Evaluation",
    intro: "A Python checker that compares claims in an AI answer with a reference policy and reports support for each claim.",
    stack: ["Python","Text processing","unittest","Generative AI"],
    nodes: [
      ["Answer input","Accepts an answer and the reference policy text."],
      ["Sentence split","Separates the answer into individual claims."],
      ["Normalize","Normalizes case, spacing and punctuation for matching."],
      ["Verdicts","Reports supported or not found for each claim."]
    ],
    challenges: [
      ["Consistent comparison","Case and punctuation can obscure an exact match.","Normalize text before comparing claims with policy sentences."],
      ["Mixed answers","One answer may contain both supported and unsupported claims.","Evaluate each sentence independently and return individual verdicts."],
      ["Paraphrases","Text matching can miss equivalent meanings.","The current checker reports not found for unmatched wording. Semantic comparison is a possible extension."]
    ],
    code: `def normalize(text):
    return " ".join(text.lower().strip(" .!?").split())

def check_claim(claim, policy):
    sentences = {normalize(s) for s in policy}
    return "supported" if normalize(claim) in sentences else "not_found"`,
    language: "Python", demo: "Check sample claims against a small reference policy."
  },
  library: {
    title: "Library Management System", category: "Java · Spring Boot",
    intro: "A layered Spring Boot REST API for library CRUD operations, backed by MySQL with validation and exception handling.",
    stack: ["Java","Spring Boot","Spring MVC","JPA","Hibernate","MySQL","REST","Postman"],
    nodes: [
      ["REST controller","Maps HTTP requests and validates incoming data."],
      ["Service layer","Implements library application logic."],
      ["JPA repository","Uses Spring Data JPA and Hibernate for persistence."],
      ["MySQL","Stores library records across requests."]
    ],
    challenges: [
      ["Separation of concerns","Request handling and business logic can become tightly coupled.","Use controller, service and repository layers with clear responsibilities."],
      ["Invalid requests","Malformed input can reach persistence code.","Validate input at the API boundary and handle exceptions consistently."],
      ["Endpoint validation","CRUD behavior needs to be checked across operations.","Exercise endpoints and error responses using Postman."]
    ],
    code: `@GetMapping("/{id}")
public ResponseEntity<Book> getBook(@PathVariable Long id) {
    return service.findById(id)
        .map(ResponseEntity::ok)
        .orElseGet(() -> ResponseEntity.notFound().build());
}`,
    language: "Java", demo: "Look up a sample book by ID."
  },
  recharge: {
    title: "Mobile Prepaid Recharge", category: "Java · Spring Boot",
    intro: "A modular application for customer and prepaid recharge operations using Spring Boot REST APIs and MySQL.",
    stack: ["Java","Spring Boot","MySQL","REST","React","JWT"],
    nodes: [
      ["Client","Presents plans, balance and recharge history."],
      ["REST API","Routes customer and recharge operations."],
      ["Recharge logic","Coordinates plan selection and account updates."],
      ["MySQL","Persists plans, customers and transaction history."]
    ],
    challenges: [
      ["Module boundaries","Admin and customer operations have different responsibilities.","Separate request handling by module and keep shared logic in services."],
      ["Account data","A recharge changes both balance and history.","Coordinate related persistence operations in the service layer."],
      ["Access control","Users and administrators need different permissions.","Use role based access and JWT authentication in the full stack version."]
    ],
    code: `@PostMapping("/recharges")
public ResponseEntity<Recharge> recharge(
        @Valid @RequestBody RechargeRequest request) {
    Recharge result = service.recharge(request);
    return ResponseEntity.status(201).body(result);
}`,
    language: "Java", demo: "Calculate a sample recharge from a demo balance."
  },
  vehicle: {
    title: "Vehicle Service Management", category: "Java · Full stack",
    intro: "A React and Spring Boot application for service bookings, technician assignment, status tracking and invoices.",
    stack: ["Java","Spring Boot","React","MySQL","JWT","REST"],
    nodes: [
      ["React dashboard","Displays bookings and status for users and administrators."],
      ["Spring API","Handles authenticated service requests."],
      ["Service logic","Coordinates booking, technician assignment and invoices."],
      ["MySQL","Persists service records and history."]
    ],
    challenges: [
      ["Role based views","Customers and service managers need different actions.","Separate user and admin modules and enforce access through the backend."],
      ["Status tracking","A booking moves through several service stages.","Represent status changes in the backend and update the dashboard from API responses."],
      ["Service records","Bookings, invoices and feedback need consistent links.","Model related records in MySQL and expose focused REST operations."]
    ],
    code: `public Booking advance(Booking booking) {
    ServiceStatus next = booking.getStatus().next();
    booking.setStatus(next);
    return repository.save(booking);
}`,
    language: "Java", demo: "Advance a sample service booking."
  },
  vision: {
    title: "Multimodal Facial Analysis", category: "Machine learning · Computer vision",
    intro: "A computer vision application exploring live facial emotion, age and gender classification with deep learning.",
    stack: ["Python","TensorFlow","Keras","OpenCV","NumPy","Pandas","FER2013"],
    nodes: [
      ["Camera frames","OpenCV captures and prepares live image frames."],
      ["Preprocessing","Prepares facial crops and model inputs."],
      ["CNN models","Runs trained models on prepared inputs."],
      ["Display","Draws bounding boxes and prediction labels on the frame."]
    ],
    challenges: [
      ["Input preparation","Frames and training images can differ in size and lighting.","Resize and preprocess inputs consistently and explore data augmentation."],
      ["Live inference","Each frame needs processing before display.","Keep capture, preprocessing and prediction steps organized in the frame loop."],
      ["Dataset scope","FER2013 contains facial expression labels.","Use appropriate datasets for each classification task and treat predictions as model estimates."]
    ],
    code: `def prepare_face(face, size):
    image = cv2.resize(face, size)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    return gray.astype("float32") / 255.0`,
    language: "Python", demo: "Inspect the stages of a sample vision pipeline."
  }
};

const projectStories = {
  profile: [
    ["Capture the evidence","A resume and a job description enter the workspace. The service prepares text for the extraction tasks.","Resume + job description","Prepared text","document"],
    ["Extract structured profiles","Task prompts request fields for skills, experience and requirements. The response is checked before it becomes application data.","Text + task prompt","Validated profile JSON","model"],
    ["Compare the two profiles","The matching workflow compares candidate evidence with role requirements and surfaces skill gaps for review.","Candidate + role","Match and gap report","matrix"],
    ["Turn insights into actions","Recruiters can use the structured results for interview questions, answer evaluation and support conversations.","Match report","Recruitment workspace","dashboard"]
  ],
  rag: [
    ["Prepare the resume","The loader extracts text and splits it into overlapping passages so a relevant detail can survive a chunk boundary.","Resume document","Text chunks","document"],
    ["Encode the passages","An embedding model turns each chunk into a vector. ChromaDB stores the vectors alongside their source text.","Text chunks","Vector collection","vectors"],
    ["Retrieve relevant context","The query is embedded in the same space. Similarity search selects passages that are close to the query vector.","Query vector","Relevant passages","vectors"],
    ["Extract from context","LangChain puts retrieved passages into the prompt so the language model can answer using the supplied resume evidence.","Retrieved passages","Context based answer","model"]
  ],
  grounding: [
    ["Read the answer and policy","The checker accepts an answer and reference policy text as the evidence to compare.","Answer + policy","Text inputs","document"],
    ["Separate the claims","Sentence splitting turns the answer into individual claims that can be checked independently.","Answer text","Claim list","document"],
    ["Normalize for comparison","The checker normalizes case and spacing, then compares each claim with normalized policy sentences.","Claims + policy","Comparison results","matrix"],
    ["Inspect each verdict","Each claim receives a supported or not found result. Exact text comparison can miss paraphrases.","Comparison results","Claim verdicts","verdict"]
  ],
  library: [
    ["Receive an HTTP request","A Spring controller maps the requested library operation and validates incoming fields where applicable.","HTTP request","Controller input","api"],
    ["Apply library rules","The service layer handles the requested operation and keeps application logic separate from request handling.","Controller input","Service operation","model"],
    ["Persist the record","A Spring Data JPA repository uses Hibernate to read or write library records in MySQL.","Service operation","Database record","database"],
    ["Return the response","The controller returns the result or an appropriate error response. Postman can exercise the endpoints.","Record or error","HTTP response","verdict"]
  ],
  recharge: [
    ["Choose a recharge plan","The client presents plans and sends the selected recharge request to the backend.","Plan selection","Recharge request","dashboard"],
    ["Route the request","The Spring Boot API receives the request and routes it to the recharge service, with role based access in the application.","Authenticated request","Service input","api"],
    ["Update account records","The service coordinates the recharge, balance changes and transaction history stored in MySQL.","Plan + account","Updated records","database"],
    ["Show the transaction","The client receives the recharge result and can display the updated account history.","Recharge result","Updated dashboard","verdict"]
  ],
  vehicle: [
    ["Create a service booking","The customer dashboard collects booking information and sends it to the Spring API.","Booking details","Booking request","dashboard"],
    ["Assign the work","Backend service logic coordinates the booking and technician assignment through focused operations.","Booking request","Assigned work","api"],
    ["Track the service","Status changes and related service records are stored in MySQL and exposed through the API.","Status update","Stored service record","database"],
    ["Review the outcome","The dashboard displays the current status and linked invoice information for the relevant role.","Service record","Service overview","dashboard"]
  ],
  vision: [
    ["Capture a frame","OpenCV reads a camera frame and identifies the image region to prepare for analysis.","Camera frame","Face crop","camera"],
    ["Prepare model input","The crop is resized and normalized to match the input expected by the trained model.","Face crop","Input tensor","vectors"],
    ["Run inference","CNN models process the prepared image and return estimates for the classification tasks.","Input tensor","Model estimates","model"],
    ["Render the frame","The application draws bounding boxes and estimated labels on the display frame. Predictions remain model estimates.","Model estimates","Annotated frame","camera"]
  ]
};

const stageNotes = {
  profile: [
    ["Input boundary","Treat the resume and role description as separate inputs so extracted evidence can be traced to its source."],
    ["Structured output","Define the expected fields for each task and validate the returned JSON before downstream matching."],
    ["Matching logic","Compare required skills with candidate evidence and retain missing skills for the gap report."],
    ["Human review","Use the report to inform interview preparation. Recruiters should review model generated suggestions."]
  ],
  rag: [
    ["Chunk boundaries","Overlapping passages preserve context when a sentence or skill description crosses a split."],
    ["Vector storage","Store the chunk text with its embedding so a retrieved vector can be mapped back to evidence."],
    ["Retrieval scope","Embed the query with the same model used for the collection and inspect the top matching passages."],
    ["Grounding","Include the retrieved passages in the prompt and report when the source lacks the requested information."]
  ],
  grounding: [
    ["Reference boundary","The policy provides the comparison set. The checker can only report support present in that text."],
    ["Claim granularity","Checking sentences independently lets the report identify which part of a mixed answer was unsupported."],
    ["Normalization","Lowercase and whitespace normalization reduce formatting differences while keeping the comparison easy to inspect."],
    ["Limit of matching","An exact normalized match cannot establish support for every paraphrase. Review not found results in context."]
  ],
  library: [
    ["Controller boundary","Map the HTTP method and resource path to a controller action. Validate request data before passing it onward."],
    ["Service boundary","Keep library operations in the service so controllers focus on HTTP concerns."],
    ["Persistence mapping","JPA repositories expose record operations while Hibernate handles object and relational mapping."],
    ["Response handling","Return an appropriate status for success or missing records and inspect error paths with Postman."]
  ],
  recharge: [
    ["Client boundary","The dashboard sends a selected plan to the API and uses the response to update its view."],
    ["Access boundary","Role based access distinguishes customer and administrator operations. JWT carries authentication context."],
    ["Related writes","A recharge affects account state and transaction history. Coordinating the writes helps keep those records consistent."],
    ["Visible state","Present the recharge result and refreshed history so the customer can see the outcome."]
  ],
  vehicle: [
    ["Booking input","Capture the requested service and customer details before handing the booking to the backend."],
    ["Assignment boundary","Keep technician assignment in backend logic so the dashboard can request a change through the API."],
    ["Status transitions","Track the booking state alongside its service record and expose the current value through the API."],
    ["Linked records","Connect the service outcome to the invoice and show the relevant information in the role based view."]
  ],
  vision: [
    ["Frame acquisition","OpenCV supplies image frames for processing. Lighting and camera position can affect the input."],
    ["Input shape","Resize and normalize the crop consistently with the preprocessing expected by the trained model."],
    ["Inference boundary","Pass the prepared tensor to the appropriate model and interpret the output as a prediction."],
    ["Display layer","Overlay the estimated labels and bounding box on the frame. Predictions can be incorrect and should be treated as estimates."]
  ]
};

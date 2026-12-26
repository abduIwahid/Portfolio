import { projectSchema } from '@/lib/validation/content';

export type Project = {
  slug: string;
  name: string;
  category: 'Machine Learning' | 'Applied AI' | 'Web Engineering' | 'Database Systems';
  kind: string;
  summary: string;
  problem: string;
  role: string;
  status: string;
  tag?: string;
  featured: boolean;
  stack: string[];
  highlights: string[];
  approach: { title: string; body: string }[];
  evidence: { label: string; value: string; note: string; source?: string }[];
  limitations: string[];
  repo?: string;
  demo?: string;
  accent: 'orange' | 'ink' | 'paper';
};

export const projects: Project[] = [
  {
    slug: 'apna-kiryana', name: 'Apna Kiryana', category: 'Applied AI', kind: 'Hackathon · Conversational commerce',
    summary: 'A WhatsApp ordering system for a kiryana and wholesale store, built in one day at HackSphere \'26 Round 2. Customers order by WhatsApp text, voice note, or a photo of a handwritten list; the system reads the order, checks live stock, applies bulk pricing and credit limits, and replies on WhatsApp, while risky orders (500 kg of sugar, duplicates, large credit from a new number) are stopped and routed to the owner. The model only reads; every price and rule is computed in code.',
    problem: 'A kiryana and wholesale shop takes its orders on WhatsApp, in whatever form the customer finds easiest: a typed message, a voice note, or a photo of a handwritten list, in English, Roman Urdu or Urdu. Each order has to be read, matched to real stock, priced at the right bulk rate, and checked against the customer\'s credit before it is promised. A wrong guess on quantity or price is the shop\'s money, so the system is not allowed to guess at all.',
    role: 'Team lead, Team AXIONS (with Abdul Moiz), GDG On Campus CUI Attock.', status: 'Built at HackSphere \'26 Round 2, GDG On Campus CUI Attock, 5 Dec 2026. Placed 10th.', featured: true,
    stack: ['Python', 'Groq', 'Whisper', 'Next.js', 'Supabase', 'Green API'],
    highlights: ['WhatsApp orders accepted in three forms: typed text, voice notes transcribed with Whisper, and photos of handwritten lists read by a vision model', 'Local units understood: dedh is 1.5, a paao is 250 g, a darjan is 12; orders can be placed in English, Roman Urdu or Urdu', 'Live stock with exact-price substitutes: when the ordered milk was out of stock, the system offered the alternative and stated the exact Rs 20 saving', 'Risk rules in code: quantity sanity, duplicates within 2 minutes, a credit-limit gate that routes large credit from a new number to the owner, and complaints sent straight to the owner', 'Owner dashboard with a decision queue; a confirmed order can be edited by chat and reissued as invoice v2'],
    approach: [
      { title: 'The models read', body: 'Three models only read: gpt-oss-20b extracts the order from text, Whisper large-v3 transcribes voice notes, and a vision model reads handwritten list photos. Each returns structured items; none of them touches a price.' },
      { title: 'The code decides', body: 'Matching against the catalogue, live stock, bulk pricing, per-customer credit limits and the final total are computed in deterministic Python, so every figure on the receipt is exact and auditable.' },
      { title: 'Risk stops at the owner', body: 'Quantity sanity checks, duplicate detection within 2 minutes, and the credit gate all run before confirmation. Anything doubtful is not guessed: it is routed to the owner\'s decision queue with the reason attached.' }
    ],
    evidence: [
      { label: 'Tests', value: '47/47 engine tests', note: 'The ordering engine\'s regression suite passes end to end: extraction, matching, pricing, edits and every risk rule.' },
      { label: 'Verified order', value: 'Rs 1,450 confirmed', note: '2 kg Super Kernel Basmati rice plus milk, confirmed live; the out-of-stock milk was substituted with the exact Rs 20 saving stated to the customer.' },
      { label: 'Verified edit', value: 'Rs 1,870, invoice v2', note: 'The same order edited by chat (rice raised to 5 kg, eggs removed) and reissued as a second invoice version.' },
      { label: 'Channel', value: 'WhatsApp, live', note: 'Orders arrive and are answered on WhatsApp via the Green API; the owner sees them in a dashboard with a decision queue.' }
    ],
    limitations: ['One store with a small seeded catalogue (6 products, 10 customers); it is a one-day hackathon build, not a multi-store platform.', 'The WhatsApp ordering store is held in memory per session, so a server cold start resets an in-progress WhatsApp conversation.', 'Product-photo recognition is less reliable than handwritten lists; a photo of a list is the dependable input.'],
    repo: 'https://github.com/abduIwahid/apna-kiryana', demo: 'https://apna-kiryana.vercel.app', accent: 'orange'
  },

  {
    slug: 'planbanao', name: 'Plan Banao', category: 'Applied AI', kind: 'Hackathon V2 · Agent system',
    summary: 'An agent system built in one day at MTM Hackathon \'26 that reads a pack of scattered messages: emails, WhatsApp texts and notices in English and Roman Urdu, and produces a complete, validated plan for a 4-hour hackathon: venue, schedule, food, judging and budget. The language model only reads; every decision and figure is computed and checked in code.',
    problem: 'Event details arrive scattered across messages that contradict and update each other. A useful plan has to reconcile them, respect every hard constraint, and stay valid when a plausible-sounding message is wrong.',
    role: 'Team lead and presenter, Team AXIONS (with Abdul Moiz and Jawad Hassan), GDG On Campus CUI Attock.', status: 'Built at MTM Hackathon \'26 (V2), GDG On Campus CUI Wah, 18 Nov 2026.', featured: true,
    stack: ['Python', 'Groq', 'JavaScript', 'Vercel'],
    highlights: ['One command runs the whole system: the model extracts structured facts, and all planning arithmetic is deterministic code', 'Six-check validator: budget, venue fit, food, judges, schedule, coverage; a message that would break a passing check is rejected with the reason printed', 'Transactional updates: a new message is merged into a copy of the fact base first and rolled back if the plan would become invalid', 'The same engine ported to a full web app: plan dashboard, what-if simulator, agent chat and clickable decision evidence'],
    approach: [
      { title: 'The model reads', body: 'One extraction call turns raw message text into structured facts, each with its source message and date. A later message from the same sender supersedes the earlier one, and item names are matched flexibly so a correction replaces an entry instead of double-counting it.' },
      { title: 'The code decides', body: 'Teams, judges needed, people to feed, the cheapest venue that fits, the food tier, a schedule that sums exactly to the event length, and the full budget are computed in plain code, so every figure is exact and auditable.' },
      { title: 'Checks guard the plan', body: 'Six validation checks run after every build. An update that breaks a previously passing check, or imposes a quantity below a hard requirement, is rejected, the plan stays valid, and the reason is printed in the trace.' }
    ],
    evidence: [
      { label: 'Sample pack result', value: 'Rs 547,400 of Rs 650,000', note: 'Plan produced from the brief\'s sample pack (177 people, Hall A); all six validation checks pass.' },
      { label: 'Runtime', value: '≈5 seconds', note: 'Full run against the brief\'s 2-minute limit; updates use at most 2 model calls against a limit of 5.' },
      { label: 'Tests', value: '23/23 offline checks', note: 'Regression suite runs against a stub model: sample pack, budget change, the same change twice, and the plausible-but-wrong message (rejected, plan unchanged).' },
      { label: 'Model', value: 'gpt-oss-20b via Groq', note: 'One small model for every call, as the brief\'s small-model bonus required.' }
    ],
    limitations: ['On the unseen judging pack the venue check failed honestly (5 of 6): the step-free access requirement did not textually match the venue\'s ramp-access wording, so a cheaper non-compliant hall was selected and the validator flagged it.', 'The system plans one event shape: a single-day hackathon. It is a one-day hackathon build, not a general event-planning platform.'],
    repo: 'https://github.com/abduIwahid/planbanao', demo: 'https://planbanao.vercel.app', accent: 'orange'
  },

  {
    slug: 'medisight-ai', name: 'WhyRisk', category: 'Machine Learning', kind: 'ML engineering · Internship',
    summary: 'A live explainable healthcare risk platform with three LightGBM risk models — diabetes (70,692 BRFSS records), heart disease (BRFSS, AUC 0.8385) and kidney disease (400-record UCI CKD dataset, shown with a small-data warning) — with patient-level SHAP explanations and role-based access for patients, doctors, and admins.',
    problem: 'Healthcare prediction work is not only about producing a score. Models need reproducible experiments, understandable feature contributions, and clear boundaries around what a prediction can and cannot say.',
    role: 'Designed and built as Machine Learning Intern (Remote) at Ezitech Institute (Eziline Software House); maintained and improved since.', status: 'Built during internship, Jul–Sep 2026. Live and actively maintained.', featured: true,
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'MLflow', 'FastAPI', 'Next.js', 'TypeScript', 'Supabase', 'Docker'],
    highlights: ['Model training and benchmarking across seven de-identified healthcare dataset domains', 'SHAP-based explanation workflow exposed through a FastAPI service', 'Experiment tracking with MLflow and an interface for reviewing model behaviour', 'MLOps-oriented drift monitoring and retraining workflow documented in the project'],
    approach: [
      { title: 'Prepare and compare', body: 'The workflow organizes dataset-specific preprocessing and classifier benchmarking, rather than treating different clinical prediction tasks as one interchangeable problem.' },
      { title: 'Track experiments', body: 'MLflow provides a record of model runs so evaluation can be compared and revisited instead of relying on notebook state.' },
      { title: 'Expose explanations', body: 'SHAP is used to inspect feature contributions. Explanations describe model behaviour; they are not clinical reasoning or proof of causality.' },
      { title: 'Serve the workflow', body: 'A FastAPI service connects model operations to a Next.js interface, with Supabase used for application data and supporting functionality.' }
    ],
    evidence: [
      { label: 'Evaluation', value: '0.8222 AUC–ROC', note: 'LightGBM diabetes risk model on a held-out test split (BRFSS, 70,692 records); the live model card documents the full evaluation.' },
      { label: 'Score check', value: '0.8222, not 0.83', note: "Not the internship's 0.83. That was the best across seven datasets. This 0.8222 is the live model alone, on its held-out test split." },
      { label: 'Datasets', value: '7 domains', note: 'De-identified healthcare dataset domains described in project documentation.' },
      { label: 'Reproducibility', value: 'MLflow', note: 'Experiment tracking is part of the documented stack.' }
    ],
    limitations: ['Results depend on the dataset, target definition, split strategy, and class balance; a single score should not be generalized across clinical use cases.', 'The system is a technical project, not a certified medical device or a substitute for professional judgement.', 'Dataset-level details and evaluation protocols should be reviewed in the repository before using results for research conclusions.'],
    repo: 'https://github.com/abduIwahid/WhyRisk', demo: 'https://whyrisk.vercel.app/welcome', accent: 'orange'
  },

  {
    slug: 'digitnet', name: 'DigitNet', category: 'Machine Learning', kind: 'Neural network \u00b7 From scratch',
    summary: 'A neural network written entirely by hand in NumPy, no TensorFlow, no scikit-learn, that reads handwritten digits live in the browser. Draw with the mouse, or in the air on your webcam, and watch every layer think. 98.97% on MNIST, plus a \'not a digit\' class that rejects scribbles instead of guessing.',
    problem: 'Digit recognition is usually taught as a library call, and a standard classifier answers everything: draw a meaningless scribble and it still names a digit, confidently. Both hide what a neural network actually is, and what it does not know.',
    role: 'Network core, training pipeline and web integration; semester project team with Saeed Shah (demo) and Adan (report and testing).', status: 'Programming for AI (AIC270) semester project, COMSATS Attock, live demo, Nov 2026.', featured: true,
    stack: ['Python', 'NumPy', 'JavaScript', 'MediaPipe Hands'],
    highlights: ['Hand-written backpropagation, no ML libraries', '98.97% MNIST test accuracy', '\'Not a digit\' rejection class: 95.8% of unseen junk drawings refused', 'Live neuron visualisation and webcam air-writing'],
    approach: [
      { title: 'No libraries, by hand', body: 'The forward pass, softmax cross-entropy loss and backpropagation are implemented directly in NumPy: matrix multiplies, He initialisation and mini-batch gradient descent, with nothing between the mathematics and the code.' },
      { title: 'Taught the way MNIST was made', body: 'Every drawing is preprocessed exactly like the dataset: cropped to its bounding box, fitted into a 20\u00d720 box and centred by mass. Training on shifted and rotated copies lifted accuracy on simulated hand-drawn digits from 66% to 98.7%.' },
      { title: 'Allowed to say no', body: 'An eleventh output class is trained on tens of thousands of synthetic non-digit drawings: random strokes, shapes and half-erased digits, so the network can answer "not a digit" instead of forcing a guess, and the demo refuses any answer below 85% confidence.' }
    ],
    evidence: [
      { label: 'Test accuracy', value: '98.97% on MNIST', note: '9,897 of the 10,000 held-out test digits classified correctly by the retrained ensemble; when it answers, it is right 99.94% of the time, and low-confidence drawings get a \'not sure\' instead of a guess.' },
      { label: 'Rejection', value: '95.8% of junk refused', note: 'Held-out non-digit drawings the model never trained on; only 0.12% of real digits are wrongly rejected.' },
      { label: 'Parameters', value: '109,451', note: '784 \u2192 128 \u2192 64 \u2192 11 fully connected network; the same trained weights run in Python and in the browser demo.' },
      { label: 'Training set', value: '189,000 images', note: '165,000 augmented digit images plus 24,000 synthetic non-digit drawings, trained for 12 epochs of mini-batch SGD.' }
    ],
    limitations: ['Digits only: the network reads 0\u20139. Letters (EMNIST) are a documented extension, not part of this build.', 'Softmax confidence is not certainty: a small share of unusual scribbles still passes the rejection class and the confidence gate, which is why the demo always shows the full probability bars instead of hiding them.'],
    repo: 'https://github.com/abduIwahid/handwritten-digit-recognition', demo: 'https://drawdigits.vercel.app', accent: 'ink'
  },
  {
    slug: 'relief-planner', name: 'Relief Planner', category: 'Applied AI', kind: 'Hackathon · Optimization',
    summary: 'A relief-distribution planner built in one day at HackSphere \'26 Round 1, placed 7th of 20+ teams with 88.5/100 and qualified for Round 2. A small language model extracts the operation\'s constraints from the brief; the plan itself, trucks, routes and warehouse allocation, is computed entirely in deterministic Python and passes eight self-checks before it is shown.',
    problem: 'A relief operation is briefed in prose: how many people, which warehouses, how many trucks, what each area needs. Turning that into a distribution plan by hand is slow arithmetic under pressure, and a plausible-sounding plan can still break a hard limit. The planner has to respect every constraint in the brief and show that it did.',
    role: 'Team lead, Team AXIONS (with Abdul Moiz), GDG On Campus CUI Attock.', status: 'Built at HackSphere \'26 Round 1, CUI Attock, 4 Dec 2026. Placed 7th of 20+ teams (88.5/100).', featured: false,
    stack: ['Python', 'Groq'],
    highlights: ['One command runs the whole system: python relief-system/run.py takes a brief file and produces the plan', 'Python standard library only; the model reads the brief in JSON mode and every figure in the plan is computed in code', 'Eight self-checks run on every plan before it is shown', 'Placed 7th of 20+ teams with 88.5/100 and qualified for Round 2'],
    approach: [
      { title: 'The model reads', body: 'gpt-oss-20b via Groq, in JSON mode, extracts the operation\'s constraints from the brief: people, warehouses, trucks, and what each area needs. It returns structure only.' },
      { title: 'The code plans', body: 'Truck allocation, routes, and warehouse assignment are computed in deterministic Python from the standard library. The arithmetic is exact and can be re-run and audited.' },
      { title: 'Checks before it is shown', body: 'Eight self-checks run on every plan. A plan that fails one is not presented as valid.' }
    ],
    evidence: [
      { label: 'Result', value: '7th of 20+ teams, 88.5/100', note: 'HackSphere \'26 Round 1, GDG On Campus CUI Attock, 4 Dec 2026; the score qualified the team for Round 2.' },
      { label: 'Plan quality', value: '22/25', note: 'Judges\' score for the distribution plan itself.' },
      { label: 'AI integration', value: '22/25', note: 'Judges\' score for how the model is integrated: it reads, the code decides.' },
      { label: 'Integrity', value: '15/15 on efficiency and integrity', note: 'Full marks for efficiency and integrity; wrong-message handling scored 14/15, UI 8/10, presentation 7.5/10.' }
    ],
    limitations: ['Built for one brief format in a one-day round; a differently structured brief would need the extraction step revisited.', 'The live demo needs its Groq key configured before the extraction step can run.'],
    repo: 'https://github.com/abduIwahid/combits-hackathon-2026', demo: 'https://combits-hackathon-2026.vercel.app', accent: 'orange'
  },

  {
    slug: 'evently', name: 'Evently', category: 'Applied AI', kind: 'Product · Event photo delivery',
    summary: 'A photo-delivery product for event photographers. Guests scan a QR code at the venue, take one selfie, and receive only the photos they appear in. Faces are indexed when the photographer uploads the gallery; the guest selfie is turned into a face descriptor on the phone itself and never uploaded, so guests find their photos without scrolling through thousands of strangers.',
    problem: 'A large event produces roughly 1,000 to 10,000 photos and 200 to 500 guests. Delivery today is one Drive or WhatsApp dump: every guest scrolls through everything, most find nothing, and many never look at all. The photographer gets no value back either: guests see the photos with no brand, no credit, and no path to book the studio for their own events, even though every guest is a future client.',
    role: 'Designed and built end to end as a personal product (solo).', status: 'Live, Dec 2026. Full demo live, including the indexing worker and guest selfie matching.', featured: false,
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'pgvector', 'face-api.js'],
    highlights: ['Guests need no account and no app: scan the venue QR, take one selfie, get a personal gallery', 'The guest selfie never leaves the phone as an image; only its 128-number face descriptor is sent, and guest descriptors are not stored after the search', 'Every guest gallery carries the photographer\'s brand and a WhatsApp booking button, so delivery doubles as marketing', 'Events expire on the retention the photographer chose (30, 60 or 90 days) and then purge photos and face data in full', 'Bulk gallery upload with on-device resizing, so uploads stay fast on venue connections'],
    approach: [
      { title: 'Index once, at upload', body: 'When the photographer uploads a gallery, a worker detects every face in every photo and stores the descriptors in PostgreSQL with pgvector. The expensive work happens once, before any guest arrives.' },
      { title: 'The selfie stays on the phone', body: 'The guest page computes the face descriptor in the browser with face-api.js. The photo itself is never uploaded and never stored; the server only compares numbers and returns the matching photos with short-lived signed links.' },
      { title: 'Precision over recall', body: 'The match threshold is tuned so a guest never receives someone else\'s photos. A missed photo is a retry; a wrong photo delivered is a privacy failure, so the tuning prefers missing.' }
    ],
    evidence: [
      { label: 'Live product', value: 'evently-abdu1wahid.vercel.app', note: 'Photographer sign-up, brand settings, event creation with a printable QR standee, and bulk upload are live, and guest selfie matching works end to end; a public demo event is open for guests to try.' },
      { label: 'Privacy', value: 'Selfie never stored', note: 'Only the 128-number descriptor leaves the guest phone, and it is not kept after the search completes.' },
      { label: 'Retention', value: '30/60/90-day expiry', note: 'Events purge their photos and face data automatically at the retention the photographer selected.' }
    ],
    limitations: ['The indexing worker runs locally on demand rather than as a hosted always-on service, so a freshly uploaded gallery is indexed when the worker runs rather than the instant it uploads.', 'Match quality depends on photo quality and group size; the threshold is a starting point (0.6) that gets tuned on a consented test set before any real event.', 'The source repository is private while the product is in development; the live site is the public evidence.'],
    demo: 'https://evently-abdu1wahid.vercel.app', accent: 'ink'
  },

  {
    slug: 'tabletap', name: 'TableTap', category: 'Web Engineering', kind: 'Product · Restaurant ordering',
    summary: 'A QR ordering system for restaurants. Every table gets its own QR code; guests open the menu on their phone, order without an app or account, call a waiter with one tap, and see the bill on the phone. The kitchen works from a live display (New, Cooking, Ready), and the owner runs tables, menu, stock and settings from one dashboard.',
    problem: 'Small and mid-size restaurants run on paper menus, shouted orders and a waiter bottleneck. Guests wait to order, wait to ask for the bill, and wait again to pay. Owners have no live view of orders, no stock visibility, and no systematic way to collect reviews.',
    role: 'Designed and built end to end as a personal product (solo).', status: 'In development, Dec 2026. Owner side built; guest ordering is the next phase.', tag: 'In Progress', featured: false,
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    highlights: ['Per-table QR codes with printable tent cards; the guest session token is hashed server-side, so a photographed QR cannot expose the seated table\'s bill', 'Orders land as unconfirmed: the kitchen must confirm before anything is cooked, stocked out or billed, which closes the prank-order hole', 'Menu with categories, photos, availability and dish-level stock with low-stock thresholds; edits are live for guests with no publish step', 'Payment is the restaurant\'s own Raast, JazzCash or Easypaisa handle shown as a QR with the exact total, labelled honestly as the shop\'s payment ID rather than a gateway'],
    approach: [
      { title: 'Guests never get accounts', body: 'Scanning the table QR mints a short-lived, hashed session for that table only. Ordering, waiter calls, the bill and the review all happen inside that one phone page.' },
      { title: 'The kitchen confirms first', body: 'A new order is a request, not a fact. Kitchen staff confirm it before it moves to Cooking and Ready, and only confirmed orders touch stock or the bill.' },
      { title: 'Money is computed on the server', body: 'Prices, totals and stock changes are server-side and integer-PKR; the phone only displays them. The same stock discipline runs in the owner dashboard.' }
    ],
    evidence: [
      { label: 'Phase 1', value: 'Owner side built', note: 'Owner auth, onboarding, settings (logo, address, WiFi, payment handle, review link), tables with QR tent cards, menu and stock management, and the dashboard home; production build and lint pass.' },
      { label: 'Session security', value: 'Hashed table tokens', note: 'The QR carries an unguessable table slug; the session token itself is stored hashed, so a photo of the QR code cannot be replayed against another table.' }
    ],
    limitations: ['Not deployed yet: guest ordering, the kitchen display and WhatsApp alerts are later phases. Phase 1 is verified locally (build, lint, smoke tests), not in production.', 'There is no payment-gateway integration by design; online payment is the restaurant\'s own payment handle shown as a QR code.', 'The source repository is private while the product is in development.'],
    accent: 'orange'
  },

  {
    slug: 'face-attendance', name: 'Face Attendance', category: 'Applied AI', kind: 'Computer vision · Attendance',
    summary: 'A face-recognition attendance system for classrooms. A student registers with a live photo; to mark attendance they take a selfie on their phone, and the record is written only when the face matches the registered photo and live GPS is within the class radius set by the teacher. Proxy attendance fails by design.',
    problem: 'Roll calls eat class time, and paper or plain QR systems make proxy attendance trivial: a friend can sign or scan for someone who is not there. An attendance record is only worth anything if it proves the student was physically present.',
    role: 'Designed and built end to end (solo).', status: 'Live, Nov 2026. Demo database currently paused (free-tier inactivity); restore pending.', tag: 'Demo Paused', featured: false,
    stack: ['Next.js', 'TypeScript', 'Supabase', 'face-api.js', 'Geolocation API'],
    highlights: ['Two proofs for one record: a face match (128-dimension descriptors, euclidean threshold 0.6, decided on the server) and live GPS inside the teacher\'s class radius, 100 m by default', 'Exactly-one-face rule on both registration and verification selfies', 'One PRESENT per student per day, enforced by the database, not just the interface', 'Location is judged on an accuracy-aware effective distance, so indoor GPS drift does not fail students who are actually in the room', 'Teacher log with PRESENT and FAILED rows, date filters, student management with real deletion, and an Excel (.xlsx) export'],
    approach: [
      { title: 'Descriptor on the phone, decision on the server', body: 'The browser computes the face descriptor with face-api.js; the server compares it against the registered descriptor and makes the match decision, so the threshold cannot be tampered with from the client.' },
      { title: 'Location with its error bars', body: 'GPS is sampled several times and judged on effective distance (raw distance minus the reported accuracy), with a hard accuracy cap. A student inside the room with a drifting indoor fix still passes; a student outside does not.' },
      { title: 'Consent and deletion are features', body: 'Consent is asked before the camera opens, registration photos sit in a private bucket, and a teacher can delete a student\'s record, photo and history completely.' }
    ],
    evidence: [
      { label: 'Verified on device', value: 'PRESENT confirmed', note: 'End-to-end test on a real phone: registration, selfie match and GPS radius produced a PRESENT record after the accuracy-aware GPS fix.' },
      { label: 'Tests', value: '35/35 checks', note: 'The build test suite passed at the Phase 3 close, covering registration, verification, the teacher log and exports.' },
      { label: 'Export', value: 'Excel attendance log', note: 'Teachers filter the log by date and download it as an .xlsx file.' }
    ],
    limitations: ['No liveness check in v1: a photograph of a face may pass the match, which is documented here rather than hidden.', 'The demo database (Supabase free tier) is currently paused for inactivity, so sign-in and attendance writes are unavailable until it is restored; the site itself still loads.', 'Rate limits are in-memory per instance in v1, so they reset when the serverless instance does.'],
    repo: 'https://github.com/abduIwahid/face-attendence', demo: 'https://face-attendance-ai.vercel.app', accent: 'paper'
  },

  {
    slug: 'study-hub', name: 'Study Hub', category: 'Web Engineering', kind: 'FA24-BAI',
    summary: 'The course-resource platform for my whole BS AI cohort: 93 files across 6 courses with search, filters, PWA support and AI-generated summaries, quizzes and viva questions for every document.',
    problem: 'Course materials can be scattered across multiple sources. Study Hub provides a single searchable place for students to find and revisit resources.',
    role: 'Personal/academic project; included in the owner-provided CV.', status: 'All Course Materials are Available', featured: true,
    stack: ['JavaScript', 'PWA', 'GitHub API', 'Gemini API'],
    highlights: ['Resources organized across six courses', 'Search, type filters, favorites, and recently viewed items', 'PWA support and password-protected admin workflow', 'Optional AI-generated study summaries, quizzes, and viva questions'],
    approach: [{ title: 'Organize course content', body: 'A searchable resource catalogue gives course material consistent metadata and a simpler discovery flow.' }, { title: 'Support revision', body: 'Study helpers can turn selected material into summaries and practice prompts; generated content should be checked against the source material.' }],
    evidence: [{ label: 'Coverage', value: '6 courses · 93 files', note: 'The full FA24-BAI fifth-semester course set, with AI summaries, quizzes and viva questions pre-generated for the files.' }],
    limitations: ['AI-generated summaries or questions may contain errors and require review.', 'Resource availability depends on the configured content source and repository access.', 'Do not expose administrative credentials or private course materials in a public deployment.'],
    repo: 'https://github.com/abduIwahid/fa24-bai', demo: 'https://fa24-bai.vercel.app', accent: 'paper'
  },

  {
    slug: 'nearsend', name: 'NearSend', category: 'Web Engineering', kind: 'Browser-to-browser file transfer',
    summary: 'Private nearby file sharing designed to move files between devices without accounts, cloud uploads, or share links.',
    problem: 'Moving a file from a phone to a laptop often involves sending it through an inbox or uploading it to a third-party service. NearSend explores a direct browser-to-browser path.',
    role: 'Personal project; public repository and live application.', status: 'File-Sharing Web Application', featured: false,
    stack: ['JavaScript', 'WebRTC', 'WebSocket', 'Node.js', 'PWA', 'Vercel'],
    highlights: ['Device discovery and pairing for devices on a shared Wi-Fi network or hotspot', 'WebRTC data channels for direct transfer after signalling', 'QR-based pairing and multi-file transfer interface', 'Signalling service coordinates peers; file transfer is designed to happen peer-to-peer'],
    approach: [
      { title: 'Discover and pair', body: 'The signalling layer helps devices find a room and exchange connection details. A QR code can make pairing more convenient.' },
      { title: 'Establish a peer connection', body: 'WebRTC negotiates a data channel between browsers where network conditions permit it.' },
      { title: 'Transfer chunks', body: 'File bytes move through the peer connection rather than being uploaded to a portfolio-owned file store.' }
    ],
    evidence: [
      { label: 'Account', value: 'Not required', note: 'No user account is part of the current flow.' },
      { label: 'Transfer path', value: 'WebRTC', note: 'Peer-to-peer after signalling; network topology can affect connectivity.' },
      { label: 'Server role', value: 'Signalling', note: 'The server helps establish the connection rather than storing file contents.' }
    ],
    limitations: ['Direct connectivity depends on browser support, firewall/NAT behaviour, and network conditions; some environments may need additional connectivity infrastructure.', 'Do not send sensitive files over an untrusted device or network without independently evaluating the security model.', 'The application should be tested on the actual device/browser pair before relying on it for a critical transfer.'],
    repo: 'https://github.com/abduIwahid/NearSend', demo: 'https://share-any-file.vercel.app', accent: 'orange'
  },

  {
    slug: 'predictly', name: 'Predictly', category: 'Applied AI', kind: 'Property intelligence · Web app',
    summary: 'A real-estate valuation dashboard that combines market context with transparent, local image-quality signals.',
    problem: 'Property estimates are easy to present as precise even when inputs are incomplete. Predictly separates its estimate from image-derived signals and makes the supporting context visible.',
    role: 'Personal project; implementation and limitations are described in the public repository.', status: 'Real-Estate Valuation Web App', featured: false,
    stack: ['Python', 'Flask', 'Pillow', 'JavaScript', 'Leaflet'],
    highlights: ['Property estimates for Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan', 'Local image analysis for brightness, colour richness, contrast, and sharpness', 'PDF report, historical-trend views, map exploration, and mortgage estimate', 'Comparable listings and amenity adjustments are presented as contextual features, not independently verified market data'],
    approach: [
      { title: 'Capture the property context', body: 'The interface gathers location and property details to build a structured estimate request.' },
      { title: 'Inspect image quality', body: 'Pillow-based image processing calculates visual properties such as brightness and sharpness. These are image signals, not a learned property-valuation model.' },
      { title: 'Present a range of context', body: 'Maps, trend views, and a report help users inspect the estimate and its assumptions in one place.' }
    ],
    evidence: [
      { label: 'Image analysis', value: 'Local processing', note: 'Pillow-based image features; no external vision API is required for this analysis.' },
      { label: 'Coverage', value: '6 cities', note: 'Cities listed in the project README.' },
      { label: 'Report', value: 'PDF export', note: 'The app includes a property report workflow.' }
    ],
    limitations: ['The visual features are not a trained computer-vision valuation model.', 'Comparable listings and market context may be illustrative or mocked; the estimate should not be treated as a certified appraisal.', 'Property prices change over time and require verified, current market data for real decisions.'],
    repo: 'https://github.com/abduIwahid/Predictly', demo: 'https://predict-home.vercel.app', accent: 'paper'
  },

  {
    slug: 'customer-churn-prediction', name: 'Customer Churn Prediction', category: 'Machine Learning', kind: 'Classification · Coursework',
    summary: 'A supervised-learning study comparing classification approaches for identifying customers who may leave a service.',
    problem: 'Retention teams need useful risk signals, but classifying churn requires more than selecting a model with a high headline accuracy. Precision, recall, F1, class balance, and the decision threshold all matter.',
    role: 'Team coursework project; model experimentation and analysis are represented in the public repository.', status: 'Customer Churn Prediction', featured: false,
    stack: ['Python', 'Pandas', 'NumPy', 'scikit‑learn', 'Matplotlib', 'Seaborn'],
    highlights: ['Data cleaning and exploratory analysis', 'Compared Logistic Regression, Random Forest, and an MLP classifier', 'Explored clustering as a complementary unsupervised view of customer groups', 'Selected Logistic Regression for the reported baseline result'],
    approach: [
      { title: 'Understand the data', body: 'Inspect feature types, missingness, distributions, and the churn label before fitting models.' },
      { title: 'Build baselines', body: 'Compare a linear model with tree-based and neural approaches to understand trade-offs in performance and interpretability.' },
      { title: 'Evaluate the right things', body: 'Report accuracy alongside F1 and other class-sensitive metrics so the model is not judged on a single number.' },
      { title: 'Keep the output actionable', body: 'The project is an educational prediction workflow; it does not claim to be a production retention platform.' }
    ],
    evidence: [
      { label: 'Accuracy', value: '84%', note: 'Owner-confirmed CV figure; verify exact split and evaluation setup in the repository before direct comparisons.' },
      { label: 'F1 score', value: '71%', note: 'Owner-confirmed CV figure; F1 depends on the positive class and decision threshold.' },
      { label: 'Selected baseline', value: 'Logistic Regression', note: 'Reported as the selected model in the CV.' }
    ],
    limitations: ['The reported values need to be interpreted in the context of the data split and class distribution.', 'A coursework result is not evidence of production performance or causal drivers of churn.', 'Clustering is exploratory and should not be interpreted as ground-truth customer segments without validation.',
      'The earlier hosted demo is offline; the repository holds the full analysis and results.'],
    repo: 'https://github.com/abduIwahid/Churnex', accent: 'ink'
  },

  {
    slug: 'smart-doctor-connect', name: 'Smart Doctor Connect', category: 'Applied AI', kind: 'Hackathon · Healthcare',
    summary: 'A healthcare-assistance concept developed for the Mind to Machine 2026 AI hackathon.',
    problem: 'Healthcare information and service discovery can be fragmented. The project explores a more accessible digital entry point for people seeking assistance.',
    role: 'Hackathon participant project; implementation details and team contribution should be read from the repository.', status: 'Hackathon project', featured: false,
    stack: ['Web development', 'AI-assisted workflows'],
    highlights: ['Built as part of the Mind to Machine 2026 event at COMSATS Wah', 'Healthcare-oriented user flow and service concept', 'Public repository and live demo available for review'],
    approach: [{ title: 'Prototype the workflow', body: 'The project was developed in a hackathon setting, prioritizing a demonstrable user journey and working prototype.' }],
    evidence: [{ label: 'Context', value: 'MTM V1', note: 'Mind to Machine AI Hackathon (V1), May 2026.' }],
    limitations: ['A hackathon prototype is not a clinically validated healthcare product.', 'Specific model, data, and safety claims should only be made after reviewing the implementation and event deliverables.'],
    repo: 'https://github.com/abduIwahid/Smart-Doctor-Connect', demo: 'https://smartdoctor-ai.vercel.app', accent: 'ink'
  },

  {
    slug: 'freelance-marketplace-database', name: 'Freelance Marketplace Database', category: 'Database Systems', kind: 'Relational database · Coursework',
    summary: 'A relational database design for a freelance marketplace, with normalized entities and SQL-side business logic.',
    problem: 'A marketplace has connected workflows for accounts, skills, projects, bids, and payments. The schema needs to represent these relationships while limiting duplication and preserving integrity.',
    role: 'Academic database project; source files document schema and SQL features.', status: 'Semester Project', featured: false,
    stack: ['MySQL', 'SQL', 'ERD', 'Normalization', 'Views', 'Triggers', 'Stored procedures'],
    highlights: ['Marketplace entities for users, freelancers, clients, projects, bids, and payments', 'Schema design and normalization work', 'SQL views and procedural database features documented in the repository'],
    approach: [{ title: 'Model relationships', body: 'Separate entity responsibilities and represent relationships explicitly, including skills and project participation.' }, { title: 'Enforce integrity', body: 'Use keys and constraints to keep records consistent, and SQL-side features to package recurring operations.' }],
    evidence: [{ label: 'Core', value: 'Relational schema', note: 'MySQL project repository.' }],
    limitations: ['This is a database coursework project rather than a deployed commercial marketplace.', 'Operational security, payment compliance, and production scale are outside the demonstrated scope.'],
    repo: 'https://github.com/abduIwahid/Freelance-MarketPlace-Management-System', accent: 'paper'
  },

  {
    slug: 'inventory-management-system', name: 'Inventory Management System', category: 'Web Engineering', kind: 'Java · Desktop application',
    summary: 'A Java Swing inventory-management interface for products, stock, sales, and suppliers.',
    problem: 'Small inventory workflows need a clear way to review items and update stock-related records without navigating raw data files.',
    role: 'Academic Java project; repository contains the application source.', status: 'Semester Project', featured: false,
    stack: ['Java', 'Swing', 'NetBeans', 'File persistence', 'MySQL schema'],
    highlights: ['Desktop GUI for inventory-oriented workflows', 'Object-oriented Java class structure', 'Text-file persistence in the application, with a separate MySQL script for database practice'],
    approach: [{ title: 'Build the user flow', body: 'Swing forms expose the core inventory operations through a desktop interface.' }, { title: 'Persist the records', body: 'The current application uses text-file persistence; the separate SQL script is not presented as an integrated database backend.' }],
    evidence: [{ label: 'Interface', value: 'Java Swing', note: 'Desktop GUI project.' }],
    limitations: ['The MySQL script is separate and should not be assumed to be connected to the desktop application.', 'Production concerns such as multi-user concurrency, authorization, backups, and audit logs are not claimed.'],
    repo: 'https://github.com/abduIwahid/Inventory-Management-System', accent: 'ink'
  }
];

projectSchema.array().parse(projects);

export const featuredProjects = projects.filter((project) => project.featured);
export function getProject(slug: string): Project | undefined { return projects.find((project) => project.slug === slug); }

export const personalInfo = {
  name: "Vismaya S",
  monogram: "VS",
  systemTitle: "VISMAYA ORBIT // SYSTEM 01",
  headline: "Full Stack Developer & AI Engineer",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Travancore Engineering College",
    location: "Kerala, India",
    focus: "Full Stack Architecture & Intelligent Systems",
  },
  mission: "Architecting resilient, full-stack digital environments and intelligent computational systems at the intersection of modern engineering and AI.",
  bio: "I am a Computer Science and Engineering undergraduate at Travancore Engineering College with an uncompromising passion for both robust software engineering and emerging AI technologies. My journey spans from foundational computer science and systems programming in C and Java to modern reactive web architectures in the MERN stack and Spring Boot, alongside applied explorations into Machine Learning, RAG, and LLM concepts.",
  coordinates: "9.17° N, 76.85° E // KERALA, IN",
  status: "OPEN TO HIGH-IMPACT OPPORTUNITIES",
  email: "mayarajsand05@gmail.com",
  socials: {
    linkedin: "https://linkedin.com/in/vismaya-s-493454331",
    github: "https://github.com/Vismayas05",
  },
};

export const coreDisciplines = [
  {
    id: "fullstack",
    label: "Full Stack Development",
    icon: "Layers",
    summary: "Architecting end-to-end web applications with robust server-side logic and responsive, modern client interfaces.",
    competencies: ["React Ecosystem", "Node.js & Express", "Spring Boot", "RESTful Architecture", "Tailwind CSS"],
  },
  {
    id: "ai",
    label: "AI Engineering & Concepts",
    icon: "Cpu",
    summary: "Applying machine learning principles, exploring retrieval-augmented generation (RAG), and designing LLM-assisted workflows.",
    competencies: ["Machine Learning Foundations", "RAG & LLM Concepts", "Python AI Tooling", "Vector Retrieval Concepts"],
  },
  {
    id: "database",
    label: "Database & Systems Architecture",
    icon: "Database",
    summary: "Designing structured relational schemas and flexible NoSQL document stores with clean data normalization.",
    competencies: ["PostgreSQL", "MongoDB", "MySQL", "Data Modeling", "API Integration"],
  },
];

export const skillsData = {
  frontend: {
    title: "Frontend Engineering",
    description: "Component-driven, responsive user interfaces built with performance and modern accessibility standards.",
    items: [
      { name: "React", description: "Hooks, component lifecycle, virtual DOM, context architecture" },
      { name: "JavaScript (ES6+)", description: "Async/await, closures, modern syntax, DOM manipulation" },
      { name: "HTML5", description: "Semantic markup, modern document structure, accessibility" },
      { name: "CSS3", description: "Flexbox, CSS Grid, keyframes, transitions, responsive design" },
      { name: "Tailwind CSS", description: "Utility-first design system, bespoke cosmic palettes, responsive layouts" },
    ],
  },
  backend: {
    title: "Backend Engineering",
    description: "Resilient server-side systems, RESTful API design, and enterprise-grade backend microservices.",
    items: [
      { name: "Node.js", description: "Non-blocking event loop, server runtimes, middleware orchestration" },
      { name: "Spring Boot", description: "Enterprise Java framework, dependency injection, REST controllers" },
      { name: "Python", description: "Scripting, algorithmic processing, data manipulation, backend logic" },
      { name: "Java", description: "Object-oriented architecture, strong typing, backend service design" },
      { name: "C", description: "Low-level memory awareness, pointers, computational foundations" },
    ],
  },
  languages: {
    title: "Programming Languages",
    description: "Core languages applied across full-stack systems, algorithmic problem solving, and computational research.",
    items: [
      { name: "JavaScript", description: "Primary full-stack language across client and runtime engines" },
      { name: "Python", description: "AI experimentation, data scripts, and backend automation" },
      { name: "Java", description: "Robust OOP design, typed enterprise services, and algorithms" },
      { name: "C", description: "System fundamentals, computational efficiency, and algorithms" },
    ],
  },
  databases: {
    title: "Databases & Storage",
    description: "Structured relational models and flexible document databases engineered for integrity and efficiency.",
    items: [
      { name: "PostgreSQL", description: "Advanced relational schemas, complex joins, ACID compliance" },
      { name: "MongoDB", description: "NoSQL document store, BSON modeling, aggregation pipelines" },
      { name: "MySQL", description: "Relational database management, indexing, schema design" },
    ],
  },
  aiConcepts: {
    title: "AI & Foundational Concepts",
    description: "Bridging core computer science principles with modern machine intelligence paradigms.",
    items: [
      { name: "Machine Learning Concepts", description: "Supervised/unsupervised patterns, feature representations, model training principles" },
      { name: "RAG Concepts", description: "Retrieval-Augmented Generation, external knowledge grounding, semantic search context" },
      { name: "LLM Concepts", description: "Prompt engineering, tokenization, contextual inference, AI assistant architecture" },
    ],
  },
  tools: {
    title: "Tools & Workflow",
    description: "Professional software development lifecycle tools, version control, and development workflows.",
    items: [
      { name: "Git", description: "Branching strategies, version control, commit history hygiene" },
      { name: "GitHub", description: "Repository stewardship, collaboration, project tracking" },
      { name: "Vite", description: "Next-generation frontend tooling, rapid HMR, optimized builds" },
      { name: "RESTful APIs", description: "Stateless client-server communication, JSON schemas, HTTP verbs" },
    ],
  },
};

export const featuredProjects = [
  {
    id: "stockmate",
    title: "StockMate 2.0",
    tagline: "Full-Stack Inventory Management SaaS",
    category: "Full Stack SaaS",
    description: "An enterprise-grade inventory orchestration platform engineered for real-time stock telemetry, automated reconciliation, and seamless supply-chain tracking. Features multi-warehouse monitoring, transactional logging, and responsive stock dashboards.",
    architecturalHighlights: [
      "Real-time stock level monitoring with dynamic state reconciliation",
      "Robust RESTful API design for multi-entity transactional workflows",
      "Responsive analytics dashboard optimized for inventory velocity tracking",
      "Normalized relational schema for stock items, suppliers, and transaction records",
    ],
    tech: ["React", "Node.js", "Express", "Database", "REST APIs", "Tailwind CSS"],
    github: "https://github.com/Vismayas05",
    demo: "#",
    status: "Completed / Production Ready",
    colorScheme: "from-amber-600/30 to-gold/20",
    badge: "01 // SAAS PLATFORM",
    visualType: "inventory-matrix",
  },
  {
    id: "ordo",
    title: "Ordo",
    tagline: "Smart Task Planner & Productivity System",
    category: "Productivity Engineering",
    description: "An intuitive productivity ecosystem designed for adaptive task prioritization, deep workflow focus, and intelligent schedule management. Features cognitive workflow segmentation, deadline tracking, and dynamic visual priority matrices.",
    architecturalHighlights: [
      "Adaptive priority calculation algorithm for intelligent task sequencing",
      "Modern reactive user interface with zero-latency state synchronization",
      "Structured categorization by cognitive load, deadlines, and project milestones",
      "Mobile-responsive ergonomics designed for focused task execution",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Reactive State", "Web Storage"],
    github: "https://github.com/Vismayas05",
    demo: "#",
    status: "Active Deployment",
    colorScheme: "from-emerald-700/30 to-gold/20",
    badge: "02 // PRODUCTIVITY ECOSYSTEM",
    visualType: "task-polyhedron",
  },
  {
    id: "ako",
    title: "AKO",
    tagline: "AI-Powered Study Assistant",
    category: "AI Engineering & EdTech",
    description: "A cognitive learning assistant leveraging machine learning principles, dynamic comprehension assistance, and intelligent knowledge retrieval. Enables students to assimilate complex computational concepts through context-aware queries and interactive concept maps.",
    architecturalHighlights: [
      "Dynamic prompt orchestration for targeted academic comprehension",
      "Integration of RAG principles for grounded conceptual information retrieval",
      "Interactive concept-mapping interface built with modern React",
      "Python backend service handling intelligent query processing",
    ],
    tech: ["Python", "Machine Learning Concepts", "RAG & LLM Concepts", "React", "REST APIs"],
    github: "https://github.com/Vismayas05",
    demo: "#",
    status: "R&D Prototype",
    colorScheme: "from-purple-800/30 to-gold/20",
    badge: "03 // AI ASSISTANT",
    visualType: "neural-synapse",
  },
];

export const experienceData = [
  {
    period: "Internship",
    role: "MERN Full Stack Intern",
    organization: "ICT Academy of Kerala",
    badge: "ENGINEERING INTERNSHIP",
    description: "Immersive full-stack engineering internship focused on architecting end-to-end web applications with MongoDB, Express, React, and Node.js. Developed scalable REST APIs, handled database schemas, and built responsive client-side interfaces adhering to modern web standards.",
    highlights: [
      "Engineered robust RESTful backend routes and controllers in Node.js and Express",
      "Built reactive, mobile-first frontend interfaces with reusable React components",
      "Designed normalized MongoDB collections and integrated secure CRUD operations",
    ],
  },
  {
    period: "Social Stewardship",
    role: "NSS Unit 704 Volunteer",
    organization: "National Service Scheme (NSS Unit 704)",
    badge: "COMMUNITY LEADERSHIP",
    description: "Actively dedicated to community welfare initiatives, environmental programs, and social impact projects. Demonstrated teamwork, civic responsibility, and project execution across rural and institutional outreach initiatives.",
    highlights: [
      "Co-organized institutional social drives and community empowerment camps",
      "Fostered collaborative team coordination and logistical problem-solving under tight deadlines",
      "Promoted civic awareness and educational campaigns across local communities",
    ],
  },
  {
    period: "Campus Engagement",
    role: "Technical Coordinator & Event Lead",
    organization: "Travancore Engineering College",
    badge: "CAMPUS LEADERSHIP",
    description: "Spearheaded technical events, coding symposiums, and student engagement activities within the Department of Computer Science & Engineering. Facilitated collaborative environments for student builders.",
    highlights: [
      "Coordinated campus hackathons, technical paper sessions, and coding competitions",
      "Mentored junior peers in fundamental programming concepts and full-stack basics",
      "Facilitated cross-functional collaboration between students, faculty, and industry speakers",
    ],
  },
];

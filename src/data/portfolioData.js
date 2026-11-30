export const personalProfile = {
  name: "Vismaya S.",
  monogram: "VS",
  role: "Computer Science and Engineering Student",
  focus: "Full Stack Development • AI Engineering",
  heroSubtitle: "FULL STACK DEVELOPER | AI ENGINEERING",
  heroIntro: "Building intelligent applications through code, creativity and engineering.",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Travancore Engineering College",
    year: "Third Year",
    location: "Kerala, India",
  },
  portrait: "/portrait.jpg",
  portraitCutout: "/portrait-cutout.png",
  portraitFallback: "/portrait-placeholder.svg",
  aboutText: [
    "I am a Computer Science and Engineering student exploring the intersection of Full Stack Development and AI Engineering, with a focus on building practical applications and understanding the systems behind them.",
    "My development work centers around full-stack web applications, investigating how client interfaces communicate with robust backends and databases. Simultaneously, I am exploring generative AI patterns, including retrieval-augmented generation (RAG) and LLM application workflows.",
    "I value writing clean code, solving structural engineering problems, and actively participating in student technical communities and leadership initiatives.",
  ],
  interests: [
    "Full Stack Development",
    "AI Engineering & LLM Workflows",
    "Modern Web Technologies",
    "Cloud Security & DevSecOps",
  ],
  coordinates: "8.89° N, 76.61° E // KERALA, INDIA",
  status: "THIRD YEAR CS UNDERGRADUATE",
  email: "mayarajsand05@gmail.com",
  socials: {
    linkedin: "https://linkedin.com/in/vismaya-s-493454331",
    github: "https://github.com/Vismayas05",
  },
};

export const technicalSkills = {
  // Category 1: Technologies Worked With (Practical Implementation)
  practical: [
    {
      group: "Programming Languages",
      items: ["Java", "Python", "JavaScript", "C"],
    },
    {
      group: "Frontend Development",
      items: ["React", "JavaScript", "HTML5", "CSS3", "Vite", "Tailwind CSS"],
    },
    {
      group: "Backend & Systems",
      items: ["Node.js", "Spring Boot", "Git", "GitHub"],
    },
    {
      group: "Databases",
      items: ["PostgreSQL", "MongoDB", "MySQL"],
    },
  ],

  // Category 2: Areas of Active Exploration & Technical Interests
  exploring: {
    group: "Active Technical Explorations",
    items: [
      "AI Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "LLM Applications",
      "Machine Learning Fundamentals",
      "Cloud Security",
      "DevSecOps",
    ],
  },

  // Category 3: Academic Computer Science Foundations
  coursework: {
    group: "Academic Computer Science Foundations",
    items: [
      "Data Structures and Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
  },
};

export const projects = [
  {
    id: "stockmate",
    number: "01",
    title: "StockMate 2.0",
    fullTitle: "StockMate 2.0 — Full-Stack Inventory Management SaaS",
    tagline: "Precision inventory control and catalog management for modern operations",
    category: "Full Stack Development",
    type: "Inventory Management Application",
    description:
      "StockMate 2.0 is a full-stack inventory management web application engineered to help businesses manage product catalogs, monitor inventory levels, and streamline purchase and sales operations. Built with a Spring Boot backend, PostgreSQL database, and a React frontend.",
    techStack: ["React", "Vite", "Spring Boot", "Java", "PostgreSQL", "Supabase", "Tailwind CSS"],
    highlights: [
      "Product cataloging and category organization",
      "Real-time stock level monitoring",
      "Purchase and sales transaction logging",
      "Low-stock threshold alerts",
      "Operational reporting metrics",
      "Responsive user interface across devices",
    ],
    liveUrl: "https://stokemate-2-0.vercel.app",
    githubUrl: "https://github.com/Vismayas05/stokemate-2.0",
    previewSvg: "/projects/stockmate.svg",
    deploymentStatus: "LIVE DEPLOYED",
    isLive: true,
    note: null,
    contribution: null,
  },
  {
    id: "ordo",
    number: "02",
    title: "Ordo",
    fullTitle: "Ordo — Smart Task Planner and Productivity Application",
    tagline: "Structured daily scheduling with autonomous client-side storage",
    category: "Web Development",
    type: "Productivity & Task Management",
    description:
      "Ordo is a smart task planner designed to help individuals prioritize daily activities, organize schedules, and maintain focus. Built around a clean, distraction-free interface that supports countdown timers, task reminders, and structured activity planning.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "LocalStorage"],
    highlights: [
      "Daily task sequencing and visual prioritization",
      "Activity schedule tracking",
      "Integrated countdown focus timer",
      "Task reminder notifications",
      "Autonomous client-side data persistence",
      "Zero external backend dependencies",
    ],
    liveUrl: "https://ordo-sooty.vercel.app",
    githubUrl: "https://github.com/Vismayas05/Ordo",
    previewSvg: "/projects/ordo.svg",
    deploymentStatus: "LIVE DEPLOYED",
    isLive: true,
    note: "Operates using browser LocalStorage. Designed as an autonomous client-side application with zero external server dependencies.",
    contribution: null,
  },
  {
    id: "ako",
    number: "03",
    title: "AKO",
    fullTitle: "AKO — AI-Powered Academic Study Assistant",
    tagline: "RAG-driven document intelligence for academic material revision",
    category: "AI Engineering",
    type: "AI-Powered Study Assistant",
    description:
      "AKO is a collaborative engineering project designed to help students comprehend and revise academic materials by processing uploaded study documents. Capabilities in progress include automated summary extraction, flashcard synthesis, and context-grounded Q&A.",
    techStack: ["React", "Vite", "Tailwind CSS", "Retrieval-Augmented Generation (RAG)", "Large Language Models (LLMs)"],
    highlights: [
      "Academic document (PDF) parsing",
      "Automated summary generation from lecture materials",
      "Study flashcard generation",
      "Contextual revision quiz generator",
      "RAG-based grounded question answering",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/mebishp/Ako.git",
    previewSvg: "/projects/ako.svg",
    deploymentStatus: "ACADEMIC PROTOTYPE",
    isLive: false,
    note: "Active collaborative engineering project. Source repository is public; public deployment is currently in staging.",
    contribution:
      "Two-person collaborative project. My responsibility: Frontend UI architecture (React, Vite, Tailwind CSS). Backend document ingestion, vector embeddings, and RAG/LLM pipeline are developed by my project partner.",
  },
  {
    id: "weather-dashboard",
    number: "04",
    title: "Weather Dashboard",
    fullTitle: "Weather Dashboard — Real-Time Meteorological Telemetry",
    tagline: "Dynamic atmospheric monitoring and forecasting interface",
    category: "Frontend & API Integration",
    type: "Meteorological Dashboard",
    description:
      "Weather Dashboard is a responsive climate tracking web application that connects with live meteorological APIs to provide real-time weather analytics, multi-day forecasting, atmospheric pressure metrics, and interactive trajectory graphs.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
    highlights: [
      "Real-time geographical temperature telemetry",
      "Dynamic multi-day forecast visualization",
      "Atmospheric humidity, wind vector, and UV metrics",
      "Location-based auto-detection and query search",
      "Responsive layout optimized for performance",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/Vismayas05/Weather-dashboard.git",
    previewSvg: "/projects/weather-dashboard.svg",
    deploymentStatus: "REPOSITORY ACTIVE",
    isLive: false,
    note: "Public repository active on GitHub with live API consumption architecture.",
    contribution: null,
  },
];

export const internshipsAndLearning = {
  internship: {
    organization: "ICT Academy of Kerala — Technopark",
    program: "MERN Full Stack Development Internship",
    duration: "One month",
    grade: "Grade: A",
    details:
      "Professional full-stack development internship conducted at Technopark Trivandrum. Engineered responsive web applications utilizing MongoDB, Express.js, React, and Node.js.",
  },
  learningExperiences: [
    {
      organization: "Retechnox",
      program: "AI and Data Science Learning Experience",
      date: "June 2025",
      details:
        "Applied exploration of machine learning algorithms, data science methodologies, and supervised learning paradigms.",
    },
    {
      organization: "Acmegrade",
      program: "Machine Learning Programme",
      date: "June–July 2025",
      details:
        "Fundamental and applied machine learning principles, feature engineering, and predictive model evaluation.",
    },
    {
      organization: "Techmaghi",
      program: "Data Science with Python Workshop",
      date: "November 2024",
      affiliation: "Associated with IIT Hyderabad",
      details:
        "Hands-on technical workshop covering Python computational libraries, Pandas, NumPy, and data manipulation fundamentals.",
    },
  ],
};

export const leadershipAndExtracurriculars = [
  {
    category: "Community Leadership",
    title: "National Service Scheme (NSS Unit 704)",
    roles: ["Student Volunteer", "Rudhirasena Regional Coordinator"],
    details:
      "Coordinated campus and regional blood donation camps, social service drives, and community health awareness initiatives. Led student volunteer coordination across outreach activities.",
  },
  {
    category: "Technical Community",
    title: "Hacktura Cyber Community",
    roles: ["Technical Member & Community Participant"],
    details:
      "Active participation in technical community workshops, cyber security awareness sessions, and collaborative problem-solving discussions.",
  },
  {
    category: "Oratory & Debate",
    title: "Mathrubhumi Speak for India",
    roles: ["Block-Level Winner", "Advanced to Zonal Round"],
    details:
      "Participated in the state-wide collegiate debate and oratory competition, securing first place at the block level and qualifying for zonal rounds.",
  },
  {
    category: "Student Coordination",
    title: "Campus Coordination & Ambassador Roles",
    roles: ["Student Coordinator at Elythra", "Campus Ambassador"],
    details:
      "Organized departmental technical events, inter-collegiate project symposiums, and student workshops. Represented campus initiatives to student cohorts.",
  },
];

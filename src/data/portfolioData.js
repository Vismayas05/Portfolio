export const personalProfile = {
  name: "Vismaya S",
  monogram: "VS",
  role: "Computer Science & Engineering Student",
  focus: "Full Stack Development • AI Engineering",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Travancore Engineering College",
    year: "3rd Year",
    location: "Kollam, Kerala, India",
  },
  bio: "I am a Computer Science and Engineering student at Travancore Engineering College interested in developing meaningful digital products and exploring modern technologies. I enjoy working on frontend experiences, full-stack applications and AI-powered solutions — understanding how systems operate behind the scenes, solving real problems, and continuously improving my engineering craft.",
  interests: [
    "Full Stack Development",
    "Artificial Intelligence & AI Engineering",
    "Machine Learning",
    "Web Application Development",
    "Cybersecurity, Cloud Security & DevSecOps",
  ],
  coordinates: "8.89° N, 76.61° E // KOLLAM, KERALA",
  status: "3RD YEAR CS UNDERGRADUATE",
  email: "mayarajsand05@gmail.com",
  socials: {
    linkedin: "https://linkedin.com/in/vismaya-s-493454331",
    github: "https://github.com/Vismayas05",
  },
};

export const technicalSkills = {
  languages: {
    category: "Programming Languages",
    items: ["C", "Python", "Java", "JavaScript"],
  },
  frontend: {
    category: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
  },
  backend: {
    category: "Backend Development",
    items: ["Node.js", "Spring Boot"],
  },
  databases: {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  aiMl: {
    category: "AI & Machine Learning",
    items: [
      "Machine Learning Fundamentals",
      "AI Application Development",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain Concepts",
      "LLM Application Integration",
    ],
  },
  tools: {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Visual Studio Code", "Jupyter Notebook"],
  },
  coreCs: {
    category: "Core Computer Science",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Software Engineering Principles",
    ],
  },
};

export const projects = [
  {
    id: "stockmate",
    title: "StockMate 2.0",
    category: "Full-Stack Inventory SaaS",
    tagline: "Enterprise-grade inventory management and real-time stock orchestration",
    description: "StockMate 2.0 is a full-stack inventory management application designed to help businesses manage product catalogs, monitor inventory levels, and organize inventory-related operations with precision.",
    tech: {
      frontend: ["React", "Vite", "Tailwind CSS"],
      backend: ["Java", "Spring Boot"],
      database: ["PostgreSQL", "Supabase"],
    },
    features: [
      "User authentication with session controls & role access",
      "Comprehensive product & multi-category inventory tracking",
      "Real-time stock monitoring with low-stock & expiry notifications",
      "Purchase and sales transaction management",
      "Operational reporting, light & dark theme custom styling",
    ],
    contribution: "Engineered full-stack features connecting reactive frontend interfaces with Spring Boot backend services and Supabase database schemas.",
    links: {
      live: "https://stokemate-2-0.vercel.app",
      github: "https://github.com/Vismayas05/stokemate-2.0",
    },
    status: "Active Deployment",
  },
  {
    id: "ordo",
    title: "Ordo",
    category: "Productivity & Activity Planner",
    tagline: "Smart task planner designed to foster consistency without taking away user control",
    description: "Ordo is a smart task planning application designed to help users organize daily activities, manage schedules, and overcome procrastination. Built on the core philosophy that software should assist users rather than dictate their routines.",
    tech: {
      frontend: ["React", "JavaScript", "CSS"],
      storage: ["LocalStorage Architecture"],
    },
    features: [
      "Daily task management and visual priority sequencing",
      "Activity tracking with countdown reminders & focus mode",
      "Stress-aware scheduling concepts and smart schedule suggestions",
      "Responsive ergonomics designed for distraction-free task execution",
    ],
    contribution: "Sole designer and developer. Conceived the user-centric task planning philosophy and implemented the complete reactive client.",
    links: {
      live: "https://ordo-sooty.vercel.app",
      github: "https://github.com/Vismayas05/Ordo",
    },
    status: "Active Deployment",
  },
  {
    id: "ako",
    title: "AKO",
    category: "AI-Powered Study Assistant",
    tagline: "Cognitive study companion transforming study materials into interactive learning aids",
    description: "AKO is an AI-powered study assistant designed to help students prepare for examinations by transforming uploaded documents into targeted summaries, flashcards, quiz assessments, and grounded Q&A.",
    tech: {
      frontend: ["React", "Vite", "Tailwind CSS"],
      aiConcepts: ["Retrieval-Augmented Generation (RAG)", "Large Language Models", "Document Q&A"],
    },
    features: [
      "Document/PDF ingestion interface with dynamic concept parsing",
      "AI-driven summary generation and automated flashcards",
      "Practice quiz generation based on ingested academic content",
      "RAG-based contextual study assistance and interactive explanations",
    ],
    contribution: "Frontend Developer in a two-person college engineering collaboration. Engineered the component-based UI and document interaction workflows.",
    links: {
      live: null,
      github: null,
    },
    status: "Active R&D Prototype",
  },
];

export const internshipsAndLearning = {
  internships: [
    {
      role: "MERN Full Stack Development Intern",
      organization: "ICT Academy of Kerala",
      location: "Technopark, Kerala",
      duration: "1 Month",
      grade: "Grade: A",
      details: "Intensive full-stack development internship focused on building full-stack applications with MongoDB, Express, React, and Node.js.",
    },
  ],
  learningExperiences: [
    {
      program: "AI & Data Science Learning Program",
      organization: "ReTechnox",
      date: "June 2025",
      details: "Applied study in artificial intelligence paradigms, data science methodologies, and computational analytics.",
    },
    {
      program: "Machine Learning Learning Program",
      organization: "Acmegrade",
      date: "June – July 2025",
      details: "Foundational and practical machine learning principles, supervised/unsupervised models, and feature engineering.",
    },
    {
      program: "Data Science with Python Workshop",
      organization: "Techmaghi (Associated with IIT Hyderabad)",
      date: "November 2024",
      details: "Hands-on Python computational workshop covering NumPy, Pandas, data exploration, and algorithmic analysis.",
    },
  ],
};

export const leadershipAndActivities = [
  {
    category: "Volunteering & Social Stewardship",
    title: "National Service Scheme (NSS Unit 704)",
    roles: ["NSS Unit 704 Volunteer", "Rudhirasena Regional Coordinator"],
    details: "Actively coordinated institutional blood donation drives, anti-drug awareness campaigns, community outreach programs, and youth mobilization initiatives.",
  },
  {
    category: "Debate & Communication",
    title: "Mathrubhumi Speak for India",
    roles: ["Block-Level Winner", "Zonal-Level Qualifier"],
    details: "Competed in the prestigious state-wide oratory and socio-political debate tournament, winning at the block level and advancing to the zonal rounds.",
  },
  {
    category: "Campus Coordination",
    title: "Student Leadership & Technical Events",
    roles: ["Student Coordinator at Elythra", "Campus Ambassador"],
    details: "Steered college technical symposiums, hackathons, and departmental initiatives. Passionate about bringing student builders together.",
  },
  {
    category: "Community Concept",
    title: "Hacktura",
    roles: ["Kerala Cyber Community Concept"],
    details: "Collaborative tech initiative centered on cybersecurity discussions, CTFs, technical meetups, hackathons, and continuous community learning.",
  },
];

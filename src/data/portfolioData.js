export const personalProfile = {
  name: "Vismaya S",
  monogram: "VS",

  role: "Computer Science & Engineering Student",

  focus: "Full Stack Development | AI Engineering",

  heroSubtitle: "Full Stack Development | AI Engineering",

  heroIntro:
    "Computer Science and Engineering student focused on building practical full-stack applications using React, Node.js, Spring Boot, and modern databases, while exploring AI engineering, RAG systems, and intelligent software solutions.",

  cvUrl: "/Vismaya-S-CV.pdf",
  cvFilename: "Vismaya-S-CV.pdf",

  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Travancore Engineering College, Oyur",
    year: "2024 – 2028",
    cgpa: "9.17 (Till Semester 4)",
    location: "Kerala, India",
  },

  educationHistory: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Travancore Engineering College, Oyur",
      duration: "2024 – 2028",
      score: "CGPA: 9.17 (Till Semester 4)",
      status: "Current Undergraduate",
    },
    {
      degree: "Higher Secondary Education",
      institution: "Government HSS, Kuzhimathicadu",
      duration: "2023",
      score: "95.95%",
      status: "Completed",
    },
  ],

  portrait: "/portrait.jpg",
  portraitFallback: "/portrait-placeholder.svg",

  aboutText: [
    "I am a Computer Science and Engineering student with a strong interest in Full Stack Development and AI Engineering. I enjoy building practical web applications using React, Node.js, Spring Boot, and modern database technologies.",

    "My technical interests include responsive frontend development, backend architecture, REST API integration, database management, and AI-powered applications. I am actively exploring Retrieval-Augmented Generation (RAG), LangChain, Large Language Models, and the Google Gemini API.",

    "Beyond technical development, I actively participate in student communities, campus initiatives, volunteering activities, and leadership opportunities. I value continuous learning, collaboration, problem-solving, and building technology that solves practical problems.",
  ],

  interests: [
    "Full Stack Development",
    "AI Engineering & Generative AI",
    "RAG & LLM Applications",
    "Backend Development & API Architecture",
    "Cybersecurity & Cloud Security",
    "Modern Software Architecture",
  ],

  email: "mayarajsand05@gmail.com",
  phone: "+91-8606417377",

  socials: {
    linkedin: "https://linkedin.com/in/vismaya-s-493454331",
    github: "https://github.com/Vismayas05",
  },
};

export const technicalSkills = {
  practical: [
    {
      group: "Programming Languages",
      items: [
        "JavaScript",
        "TypeScript",
        "Java",
        "Python",
        "C",
      ],
    },
    {
      group: "Frontend Development",
      items: [
        "React",
        "HTML & CSS",
        "Vite",
        "Tailwind CSS",
        "Material UI",
      ],
    },
    {
      group: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "REST APIs",
      ],
    },
    {
      group: "Databases & Developer Tools",
      items: [
        "MySQL",
        "MongoDB",
        "Mongoose",
        "PostgreSQL",
        "Git & GitHub",
        "VS Code",
      ],
    },
  ],

  exploring: {
    group: "AI, Generative AI & Emerging Technologies",
    items: [
      "AI Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "Google Gemini API",
      "FastAPI",
      "LLM Applications",
      "Cybersecurity",
      "Cloud Security",
      "DevSecOps",
    ],
  },

  coursework: {
    group: "Relevant Coursework",
    items: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Software Engineering",
    ],
  },

  softSkills: {
    group: "Core Competencies",
    items: [
      "Communication",
      "Problem Solving",
      "Self-learning",
      "Presentation",
      "Teamwork",
      "Adaptability",
      "Leadership",
      "Coordination",
    ],
  },
};

export const projects = [
  {
    id: "stockmate",
    number: "01",
    title: "StockMate 2.0",
    fullTitle: "StockMate 2.0 — Inventory Management System",
    tagline: "Full-stack inventory operations, stock automation, and alert tracking",
    category: "Full Stack Development",
    type: "Inventory Management Application",

    description:
      "A full-stack inventory management application featuring product management, search and filtering, purchase and sales management, automatic stock updates, and inventory alerts.",

    techStack: [
      "React",
      "Vite",
      "Spring Boot",
      "PostgreSQL",
      "Supabase",
      "REST API",
      "Tailwind CSS",
    ],

    highlights: [
      "Product management and cataloging",
      "Dynamic search and filtering",
      "Purchase and sales workflow management",
      "Automatic stock level updates",
      "Low-inventory threshold alerts",
      "Responsive user interface",
    ],

    liveUrl: "https://stokemate-2-0.vercel.app",
    githubUrl: "https://github.com/Vismayas05/stokemate-2.0.git",

    deploymentStatus: "LIVE DEPLOYED",
    isLive: true,

    note: null,
    contribution: "Full-stack development and application integration.",
  },

  {
    id: "ako",
    number: "02",
    title: "AKO",
    fullTitle: "AKO — AI Study Companion",
    tagline: "AI-powered academic learning assistant using document-based retrieval",
    category: "AI Engineering",
    type: "AI-Powered Study Assistant",

    description:
      "An AI-powered study assistant that helps students learn from academic documents through document uploads, retrieval-based AI chat, flashcard generation, quizzes, and structured summaries.",

    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "FastAPI",
      "LangChain",
      "RAG",
    ],

    highlights: [
      "Academic document upload workflows",
      "Retrieval-based AI question answering",
      "Document summarization",
      "Automated flashcard generation",
      "Interactive quiz generation",
    ],

    liveUrl: null,
    githubUrl: "https://github.com/mebishp/Ako.git",

    deploymentStatus: "REPOSITORY ACTIVE",
    isLive: false,

    note: "Collaborative AI engineering project.",
    contribution:
      "Responsible for frontend development, creating responsive user interfaces and integrating frontend workflows with the application's AI-powered document learning features.",
  },

  {
    id: "ordo",
    number: "03",
    title: "Ordo",
    fullTitle: "Ordo — Smart Task Planner and Activity Management App",
    tagline: "Structured task scheduling and productivity management",
    category: "Web Development",
    type: "Productivity & Task Management",

    description:
      "A task planning application featuring task scheduling, priority management, countdown alerts, task overrun notifications, and productivity insights.",

    techStack: [
      "React",
      "JavaScript",
      "CSS",
      "LocalStorage",
    ],

    highlights: [
      "Structured task scheduling",
      "Visual priority management",
      "Integrated countdown alerts",
      "Task overrun notifications",
      "Productivity insights",
      "Client-side persistence",
    ],

    liveUrl: "https://ordo-sooty.vercel.app",
    githubUrl: "https://github.com/Vismayas05/Ordo.git",

    deploymentStatus: "LIVE DEPLOYED",
    isLive: true,

    note: "Operates using browser LocalStorage without external server dependencies.",
    contribution: null,
  },

  {
    id: "weather-dashboard",
    number: "04",
    title: "Weather Dashboard",
    fullTitle: "Modern Weather Dashboard",
    tagline: "Real-time global weather information using API integration",
    category: "Frontend & API Integration",
    type: "Weather Application",

    description:
      "A responsive weather application that fetches weather information for cities worldwide, displaying temperature, humidity, and wind speed through asynchronous API integration and error handling.",

    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "OpenWeatherMap API",
    ],

    highlights: [
      "Worldwide city weather lookup",
      "Temperature and humidity information",
      "Wind speed information",
      "Asynchronous REST API integration",
      "Network and invalid-city error handling",
      "Responsive interface",
    ],

    liveUrl: null,
    githubUrl: "https://github.com/Vismayas05/Weather-dashboard.git",

    deploymentStatus: "REPOSITORY ACTIVE",
    isLive: false,

    note: "Public GitHub repository available.",
    contribution: null,
  },
];

export const internshipsAndLearning = {
  internship: {
    organization: "ICT Academy of Kerala, Technopark",
    program: "MERN Full Stack Development Intern",
    duration: "1 Month",
    grade: "A Grade",

    details:
      "Completed practical training in HTML, CSS, JavaScript, ReactJS, Node.js, Express.js, and MongoDB. Gained experience in frontend and backend development, REST API integration, React state management, and database operations.",
  },

  learningExperiences: [
    {
      organization: "Acmegrade",
      program: "Machine Learning Intern",
      date: "June – July 2025 · Online",

      details:
        "Explored machine learning concepts, algorithms, data modelling, preprocessing techniques, and basic model building.",
    },

    {
      organization: "Retechnox Technologies LLP",
      program: "AI and Data Science Intern",
      date: "June 2025 · 5 Days, Online",

      details:
        "Gained exposure to AI tools, data analysis techniques, and practical applications of artificial intelligence and data science.",
    },

    {
      organization: "Techmaghi",
      program: "Data Science with Python Workshop",
      date: "November 2024",
      affiliation: "Associated with IIT Hyderabad",

      details:
        "Learned Python libraries including NumPy, Pandas, and Matplotlib for data analysis, visualization, and preprocessing.",
    },
  ],
};

export const campusAndWorkExperience = [
  {
    role: "Student Coordinator",
    organization: "Elythra Edufyi Tech Solutions",
    type: "Part-time",
    duration: "January 2026 – Present",

    details:
      "Coordinated student activities and supported student engagement initiatives.",
  },

  {
    role: "Campus Ambassador",
    organization: "Alpha Innovation",
    type: "Part-time",
    duration: "December 2025 – Present",

    details:
      "Assisted in campus outreach, student engagement, and promotional activities.",
  },

  {
    role: "Campus Ambassador",
    organization: "Retechnox Technologies",
    type: "Full-time",
    duration: "August 2025 – Present",

    details:
      "Supported campus outreach, brand promotion, and student engagement initiatives.",
  },

  {
    role: "Marketing Intern",
    organization: "Corizo Edutech Private Limited",
    type: "Part-time",
    duration: "June 2025 – July 2025",

    details:
      "Assisted with marketing, communication, and promotional activities.",
  },
];

export const certifications = [
  {
    title: "MERN Full Stack Development Internship (A Grade)",
    issuer: "ICT Academy of Kerala — Technopark",
    date: "1 Month Intensive",
    scope: "HTML, CSS, JavaScript, ReactJS, Node.js, Express.js, MongoDB",
  },

  {
    title: "Machine Learning Internship Certification",
    issuer: "Acmegrade",
    date: "June – July 2025",
    scope: "ML algorithms, data modelling, preprocessing, predictive models",
  },

  {
    title: "AI and Data Science Internship Certification",
    issuer: "Retechnox Technologies LLP",
    date: "June 2025",
    scope: "Applied AI workflows and data analysis techniques",
  },

  {
    title: "Data Science with Python Workshop",
    issuer: "Techmaghi (Associated with IIT Hyderabad)",
    date: "November 2024",
    scope: "NumPy, Pandas, Matplotlib data analysis and visualization",
  },
];

export const achievementsAndLeadership = [
  {
    category: "Academic Distinction",
    title: "B.Tech CSE — CGPA 9.17 & HSE 95.95%",

    roles: [
      "Semester 4 CGPA: 9.17",
      "Higher Secondary: 95.95%",
    ],

    details:
      "Achieved a CGPA of 9.17 through Semester 4 in Computer Science and Engineering at Travancore Engineering College, building upon 95.95% in Higher Secondary Education.",
  },

  {
    category: "Oratory & Debate",
    title: "Mathrubhumi Speak for India",

    roles: [
      "Block-Level Winner",
      "Zonal Round Qualifier",
    ],

    details:
      "Selected as the Block-Level Winner and subsequently participated in the Zonal Round of the state-wide collegiate debate competition.",
  },

  {
    category: "Community Leadership",
    title: "National Service Scheme (NSS Unit 704)",

    roles: [
      "Student Volunteer",
      "Rudhirasena Regional Coordinator",
    ],

    details:
      "Actively participated in NSS volunteering and community initiatives, including blood donation awareness and social service activities. Served as the Rudhirasena Regional Coordinator for the Kollam–Pathanamthitta region, coordinating regional-level activities and initiatives.",
  },

  {
    category: "Technical Community",
    title: "Hacktura Cyber Community",

    roles: [
      "Technical Community Member",
      "Cybersecurity Community Participant",
    ],

    details:
      "Participates in cybersecurity awareness activities, collaborative technical sessions, workshops, and peer learning within the Hacktura Cyber community.",
  },
];
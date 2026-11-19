export const personalProfile = {
  name: "Vismaya S.",
  monogram: "VS",
  role: "Computer Science and Engineering Student",
  focus: "Full Stack Development • AI Engineering",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Travancore Engineering College",
    year: "Third Year",
    location: "Kerala, India",
  },
  portrait: "/portrait.jpg",
  portraitFallback: "/portrait-placeholder.svg",
  aboutText: [
    "I am a Computer Science and Engineering student interested in developing meaningful digital products and exploring modern technologies. I enjoy working on frontend experiences, full-stack applications, and AI-powered solutions.",
    "I am interested in understanding how technology works behind the scenes, solving problems, and continuously improving my development skills.",
    "My interests include Full Stack Development, Artificial Intelligence, Machine Learning, and modern web technologies. I am also exploring areas such as Cybersecurity, Cloud Security, and DevSecOps.",
  ],
  interests: [
    "Full Stack Development",
    "Artificial Intelligence & Machine Learning",
    "Modern Web Technologies",
    "Cybersecurity, Cloud Security & DevSecOps",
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
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  aiMl: {
    category: "AI and Machine Learning",
    items: [
      "Machine Learning Fundamentals",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain Concepts",
      "LLM-based Applications",
    ],
  },
  tools: {
    category: "Tools & Environment",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
  coursework: {
    category: "Academic Coursework",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Software Engineering",
    ],
  },
};

export const projects = [
  {
    id: "stockmate",
    number: "01",
    title: "StockMate 2.0",
    category: "Full Stack Development",
    type: "Inventory Management Application",
    description: "StockMate 2.0 is a full-stack inventory management application designed to help businesses manage products, monitor stock, and organize inventory-related activities with precision.",
    techStack: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
    ],
    scopeAndFeatures: [
      "User authentication and authorization",
      "Product and inventory management",
      "Real-time stock tracking",
      "Purchase and sales management",
      "Low-stock and expiry alerts",
      "Operational reporting",
      "User settings and responsive interface",
    ],
    links: {
      live: "https://stokemate-2-0.vercel.app",
      github: "https://github.com/Vismayas05/stokemate-2.0",
    },
    note: null,
  },
  {
    id: "ordo",
    number: "02",
    title: "Ordo",
    fullTitle: "Ordo — Smart Task Planner and Activity Management App",
    category: "Web Development",
    type: "Productivity and Task Management",
    description: "Ordo is a smart task planner designed to help users organize daily activities, manage schedules, prioritize tasks, and improve time management. The concept focuses on helping users manage procrastination, distractions, and missed tasks through structured scheduling and reminders.",
    techStack: ["React", "JavaScript", "CSS", "LocalStorage"],
    scopeAndFeatures: [
      "Daily task management and visual priority sequencing",
      "Schedule planning and activity tracking",
      "Countdown and task reminders",
      "Focus mode for deep productivity",
      "Smart scheduling suggestions",
      "User-controlled task management (assists without dictating routines)",
    ],
    links: {
      live: "https://ordo-sooty.vercel.app",
      github: "https://github.com/Vismayas05/Ordo",
    },
    note: "Ordo operates using browser LocalStorage. It is designed as an autonomous client-side productivity tool with zero external backend or authentication dependencies.",
  },
  {
    id: "ako",
    number: "03",
    title: "AKO",
    category: "AI Engineering",
    type: "AI-Powered Study Assistant",
    description: "AKO is a collaborative college project designed to help students understand and revise academic materials more efficiently by transforming uploaded study documents into useful learning resources.",
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLMs)",
    ],
    scopeAndFeatures: [
      "PDF and academic document processing",
      "AI-generated summaries of study materials",
      "Automated flashcard generation",
      "Quiz generation for exam revision",
      "RAG-based contextual question answering",
      "AI-powered interactive explanations",
    ],
    contribution: "Two-person college project. I handle frontend development (React, Vite, Tailwind CSS, component UI architecture), while my project partner handles backend development.",
    links: {
      live: null,
      github: "https://github.com/mebishp/Ako.git",
    },
    note: "Active college engineering project. Source code available on GitHub; public deployment is currently in staging.",
  },
];

export const internshipsAndLearning = {
  internship: {
    organization: "ICT Academy of Kerala — Technopark",
    program: "MERN Full Stack Development Internship",
    duration: "One month",
    grade: "Grade: A",
    details: "Immersive professional full-stack development internship conducted at Technopark, building responsive web applications using MongoDB, Express, React, and Node.js.",
  },
  learningExperiences: [
    {
      organization: "Retechnox",
      program: "AI and Data Science Learning Experience",
      date: "June 2025",
      details: "Applied exploration of artificial intelligence paradigms, data science methodologies, and machine learning workflows.",
    },
    {
      organization: "Acmegrade",
      program: "Machine Learning Programme",
      date: "June–July 2025",
      details: "Fundamental and applied machine learning principles, feature representation, supervised learning, and algorithmic model evaluation.",
    },
    {
      organization: "Techmaghi",
      program: "Data Science with Python Workshop",
      date: "November 2024",
      affiliation: "Associated with IIT Hyderabad",
      details: "Hands-on computational workshop covering Python data libraries, data manipulation with Pandas and NumPy, and data science foundations.",
    },
  ],
};

export const leadershipAndExtracurriculars = [
  {
    category: "Community Stewardship",
    title: "National Service Scheme (NSS Unit 704)",
    roles: ["NSS Unit 704 Volunteer", "Rudhirasena Regional Coordinator"],
    details: "Active volunteer coordinating blood donation camps, anti-drug awareness activities, social service drives, and community outreach programs.",
  },
  {
    category: "Oratory & Debate",
    title: "Mathrubhumi Speak for India",
    roles: ["Block-Level Winner", "Advanced to Zonal Level"],
    details: "Participated in the state-wide oratory competition, securing victory at the block level and qualifying for the zonal rounds.",
  },
  {
    category: "Campus Coordination",
    title: "Student Leadership & Technical Events",
    roles: ["Student Coordinator at Elythra", "Campus Ambassador Roles"],
    details: "Organizing and coordinating technical symposiums, hackathons, and departmental events. Active participation in technical student communities.",
  },
];

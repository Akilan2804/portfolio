// Single source of truth for all portfolio content.
// Update any field below to change text, links, or images across the site.

export const portfolioData = {
  header: {
    taglineTop: "BUILDING RELIABLE",
    taglineBottom: "FULL-STACK APPLICATIONS",
    monogramLeft: "A",
    monogramRight: "A",
    portfolioLabel: "PORTFOLIO",
    year: "2026",
    resumeUrl: "/Akilan_A_Resume.pdf", // Place your PDF in public/Akilan_A_Resume.pdf
    navLinks: [
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Internships", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Contact", href: "#contact" },
    ],
  },

  hero: {
    firstName: "AKILAN",
    lastName: "A",
    role: "JAVA FULL STACK DEVELOPER",
    summary:
      "Fresher full-stack developer with a strong foundation in Java, Spring Boot, REST APIs, SQL/NoSQL databases, and React.js.",
    // Leave blank to show the placeholder inside the green circle; add "/photo.jpg" once placed in public/
    photoUrl: "",
    photoAlt: "Akilan A portrait",
  },

  projects: {
    heading: "SELECTED PROJECTS",
    intro:
      "Full-stack applications built with Java, Spring Boot, REST APIs, databases, and React.",
    items: [
      {
        number: "01",
        title: "PENNYWISE",
        category: "Personal & Family Finance Platform",
        tech: ["Java", "Spring Boot", "MySQL", "REST APIs", "React.js", "Spring AI"],
        highlights: [
          "Modular Spring Boot and MySQL backend with JWT refresh-token rotation, role-based access, Flyway, Redis rate limiting, and OpenAPI.",
          "React and Capacitor app for web, Android, and iOS with transactions, budgets, savings goals, CSV exports, and shared family workspaces.",
          "Integrated Spring AI finance assistant with consent-controlled, authorization-scoped retrieval and confirm-before-action.",
        ],
        imageUrl: "", // Add screenshot path (e.g. "/projects/pennywise.png")
        githubUrl: "", // Add GitHub repository URL
        liveUrl: "", // Add live demo URL
      },
      {
        number: "02",
        title: "WATCH COMPASS",
        category: "Interactive Movie Discovery Platform",
        tech: ["React.js", "HTML5 Canvas", "PostgreSQL", "Supabase Auth", "REST APIs"],
        highlights: [
          "Full-screen HTML5 Canvas mosaic of 10K–50K movie posters at 60 FPS with fisheye magnification and adaptive CPU/RAM/GPU performance.",
          "Industry and era filters loading 8,000+ films from TMDB, hover inspector card with trailers, and a Decision Compass mood picker.",
          "JWT cookie authentication via Supabase Auth, per-account PostgreSQL library, and API security with Zod, Helmet, and rate limiting.",
        ],
        imageUrl: "", // Add screenshot path
        githubUrl: "", // Add GitHub repository URL
        liveUrl: "", // Add live demo URL
      },
      {
        number: "03",
        title: "FLOW OPS",
        category: "B2B SaaS Workflow Management",
        tech: ["React.js", "Tailwind CSS", "REST APIs", "RBAC", "Full Stack"],
        highlights: [
          "Full-stack platform to design, execute, and monitor operational workflows with trackable stages, tasks, and approvals.",
          "Role-based access control with separate Admin, Manager, and Employee views plus progress, due-date, and priority dashboards.",
          "Designed the client/API/data architecture, built REST endpoints, and created a responsive Tailwind CSS interface.",
        ],
        imageUrl: "", // Add screenshot path
        githubUrl: "", // Add GitHub repository URL
        liveUrl: "", // Add live demo URL
      },
      {
        number: "04",
        title: "IOV CYBERSECURITY",
        category: "Internet of Vehicles Threat Assessment",
        tech: ["Security Analysis", "V2X Trust", "Data Validation"],
        highlights: [
          "Developed a framework to assess Internet of Vehicles vulnerabilities to DoS, spoofing, and data injection attacks and their impact on V2X trust.",
          "Proposed practical mitigations for communication security and vehicle-to-everything data validation.",
        ],
        imageUrl: "", // Add screenshot path
        githubUrl: "", // Add GitHub repository URL
        liveUrl: "", // Add live demo URL
      },
    ],
  },

  // Ordered with Java, Spring Boot, REST APIs, Databases, and React first (no invented percentages).
  skills: {
    heading: "SKILLS & TOOLKIT",
    groups: [
      {
        icon: "coffee",
        label: "JAVA & BACKEND",
        items: ["Java (Advanced)", "Spring Boot", "JDBC", "REST API Development", "JWT Authentication", "Node.js"],
      },
      {
        icon: "database",
        label: "DATABASES",
        items: ["MySQL", "PostgreSQL", "MongoDB", "Supabase", "SQL"],
      },
      {
        icon: "layout",
        label: "FRONTEND",
        items: ["React.js", "JavaScript", "HTML5 Canvas API", "Tailwind CSS", "HTML", "CSS", "Responsive UI"],
      },
      {
        icon: "wrench",
        label: "TOOLS & DEPLOY",
        items: ["Git", "GitHub", "VS Code", "Eclipse", "Vercel", "Render"],
      },
      {
        icon: "cpu",
        label: "CORE CS & OTHER",
        items: ["OOP", "DBMS", "Data Structures & Algorithms", "Python (Basics)"],
      },
    ],
  },

  impact: {
    heading: "INTERNSHIP & ACADEMIC SNAPSHOT",
    stats: [
      { value: "4", label: "INTERNSHIPS COMPLETED" },
      { value: "4", label: "FULL-STACK & TECH PROJECTS" },
      { value: "7.6", label: "B.E. CSE CGPA (2026)" },
    ],
    quote: {
      // Leave blank to show a clearly marked placeholder; add your preferred quote anytime.
      text: "",
      author: "",
    },
  },

  internships: {
    heading: "INTERNSHIP EXPERIENCE",
    intro: "Hands-on industry and training internships across backend APIs, React UI, and full-stack development.",
    items: [
      {
        company: "Garuda Aerospace",
        role: "AI Engineer Intern",
        highlights: [
          "Worked on the backend of a drone delivery system for delivery requests, mission tracking, and real-time drop confirmation.",
          "Built validated REST endpoints to create, assign, and update delivery requests and track each mission stage.",
          "Tested the backend with the flight controller and servo drop, and debugged coordinate-monitoring issues.",
        ],
      },
      {
        company: "Infosys Foundation",
        role: "UI Development Intern",
        highlights: [
          "Built responsive React.js front-end tools using reusable components and media queries for mobile, tablet, and desktop.",
          "Handled form state and validation in React with semantic HTML accessibility practices.",
        ],
      },
      {
        company: "Infinity Cosmos Technologies (VORTEX)",
        role: "Full Stack Intern",
        highlights: [
          "Built a responsive full-stack application in a 15-day internship using HTML, CSS, JavaScript, React, and MySQL with Git.",
          "Designed MySQL tables and SQL queries, and connected the React front end for CRUD operations.",
        ],
      },
      {
        company: "System Tron",
        role: "Intern",
        highlights: [
          "Cleaned and summarized datasets with Pandas, built small Flask/Django web apps, and wrote Python automation scripts.",
        ],
      },
    ],
  },

  educationAndCerts: {
    educationHeading: "EDUCATION",
    education: [
      {
        degree: "B.E. Computer Science",
        institution: "Agni College of Technology, Chennai",
        detail: "CGPA: 7.6 / 10",
        year: "2026",
      },
      {
        degree: "Class XII & Class X",
        institution: "Higher Secondary & Secondary Education",
        detail: "Class XII: 67%  ·  Class X: 65%",
        year: "",
      },
    ],
    certsHeading: "CERTIFICATIONS",
    certifications: [
      {
        title: "Java Programming & Front-End Development",
        issuer: "LinkedIn Learning",
      },
      {
        title: "UI Development",
        issuer: "Infosys Foundation",
      },
      {
        title: "JavaScript",
        issuer: "Infosys Springboard",
      },
    ],
  },

  contact: {
    heading: "LET'S CONNECT",
    availability: "I'm a 2026 Computer Science fresher open to entry-level Java Full Stack Developer roles.",
    email: "akilanarumugam2811@gmail.com",
    phone: "+91 6384589298",
    github: "https://github.com/Akilan2804",
    githubDisplay: "github.com/Akilan2804",
    linkedin: "", // Add your LinkedIn profile URL
    location: "Chennai, India",
    ctaText: "LET'S BUILD SOMETHING GREAT TOGETHER",
  },
};

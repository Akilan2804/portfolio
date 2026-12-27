// Single source of truth for all portfolio content.
// Update any field below to change text, links, or images across the site.

export const portfolioData = {
  header: {
    taglineTop: "BUILDING RELIABLE",
    taglineBottom: "FULL-STACK APPLICATIONS",
    monogramLeft: "A",
    monogramRight: "K",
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
    name: "AKILAN A",
    role: "JAVA FULL STACK DEVELOPER",
    summary:
      "Fresher full-stack developer with a strong foundation in Java, Spring Boot, REST APIs, SQL/NoSQL databases, and React.js.",
    photoUrl: "/photo.jpg",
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
        tech: ["Java 21", "Spring Boot 3", "React + TypeScript", "Tailwind CSS v4", "PostgreSQL", "Capacitor"],
        highlights: [
          "Architected a full-stack personal and family finance platform using Spring Boot 3 (Java 21), React + TypeScript, Tailwind CSS v4, and PostgreSQL (Supabase), with Capacitor mobile support for Android and iOS.",
          "Implemented secure authentication and session management featuring BCrypt password hashing, short-lived JWT access tokens, rotating HttpOnly refresh tokens with reuse revocation, email verification, password reset, and active device session revocation.",
          "Enforced record-level privacy and role-based access control (RBAC) across personal and shared family workspaces (Owner, Manager, Contributor, Viewer), ensuring private records remain isolated at the repository query layer unless explicitly shared.",
          "Built core financial tracking and planning modules using integer minor-unit arithmetic (MoneyUtils) for transactions (CRUD, soft delete/restore, CSV import/export, attachments), category budgets with threshold alerts, savings goals, and scheduled recurring transactions.",
          "Integrated an opt-in AI Finance Assistant with explicit user consent controls, authorized-data-only retrieval, and source-period disclosure (OpenAI / deterministic fallback).",
          "Configured CI/CD, observability, and production security with GitHub Actions (oxlint, tsc, vite build, npm audit, mvn test), Flyway migrations, IP rate limiting, structured request logging (X-Request-Id), security headers (CSP, X-Frame-Options), and cloud deployment on Render + Vercel.",
        ],
        imageUrl: "/projects/pennywise-logo.jpg",
        screenshots: [
          "/projects/pennywise-1.png",
          "/projects/pennywise-2.png",
          "/projects/pennywise-3.png",
          "/projects/pennywise-4.png",
          "/projects/pennywise-5.png",
        ],
        githubUrl: "https://github.com/Akilan2804/Penny-Wise",
        liveUrl: "https://penny-wise-two-rho.vercel.app",
      },
      {
        number: "02",
        title: "WATCH COMPASS",
        category: "Full-Stack Movie, TV & Anime Discovery Platform",
        tech: ["React.js", "HTML5 Canvas", "Express 5", "PostgreSQL", "Supabase Auth", "TMDB & AniList"],
        highlights: [
          "Engineered a full-stack discovery platform integrating TMDB v3 and AniList GraphQL APIs with Express 5 and node-cache to deliver multi-filter search across Movies, TV Shows, Anime, 7+ regional cinema industries, and 9 streaming platforms (Netflix, Prime Video, Disney+, Apple TV, Crunchyroll, HBO Max, Paramount+, ZEE5, SonyLIV).",
          "Built an interactive HTML5 2D Canvas fisheye poster universe featuring a pre-rounded sprite atlas (10,000 slots), time-sliced background rendering (10k–50k mosaic tiles), hardware-aware GPU/CPU quality scaling, and live title inspection across 8,100+ unique films.",
          "Implemented cross-device authentication and cloud persistence using Supabase Auth, PostgreSQL (library_entries & user_requests with Row-Level Security), and dual HttpOnly cookie + Bearer JWT session handling for real-time My List synchronization across desktop and mobile browsers.",
          "Developed a role-protected Requests & Owner Inbox system (/requests, /api/requests) with Zod validation, owner-only RBAC (403 enforcement), and resilient fallback storage.",
          "Optimized performance and production security via React.lazy route code-splitting (reducing the main JS bundle from 501 kB to 321.7 kB / 104.8 kB gzipped), Helmet headers, strict CORS allowlisting, and express-rate-limit (0 npm audit vulnerabilities).",
        ],
        imageUrl: "/projects/watch-compass-logo.jpg",
        screenshots: [
          "/projects/watch-compass-1.jpg",
          "/projects/watch-compass-2.png",
          "/projects/watch-compass-3.jpg",
          "/projects/watch-compass-4.jpg",
          "/projects/watch-compass-5.jpg",
        ],
        githubUrl: "https://github.com/Akilan2804/Watch-Compass",
        liveUrl: "https://watch-compass-web.vercel.app",
      },
      {
        number: "03",
        title: "FLOW OPS",
        category: "Full-Stack B2B SaaS Operations & Workforce Platform",
        tech: ["Spring Boot 3", "React + TypeScript", "PostgreSQL", "Supabase Auth", "JWT / RBAC", "Docker"],
        highlights: [
          "Architected and deployed a multi-tenant B2B SaaS platform with role-based access control (Admin, Manager, Employee) for managing projects, Kanban tasks, leave/approval workflows, timesheets, and team analytics.",
          "Built a Spring Boot 3 REST API secured with stateless JWT authentication (Supabase Auth + JWKS/HS256 verification), organization-level data isolation, and HikariCP connection pooling on PostgreSQL.",
          "Engineered a responsive React + TypeScript frontend with code-splitting (React.lazy + Vite manualChunks), stale-while-revalidate caching, automatic JWT refresh/retry, and real-time in-app notifications via Supabase postgres_changes plus Slack webhook alerts.",
          "Optimized backend analytics by consolidating multiple COUNT queries into GROUP BY aggregations and tuned JVM/Tomcat memory limits for stable Docker deployment on Render alongside Vercel static hosting.",
        ],
        imageUrl: "/projects/flow-ops-logo.jpg",
        imageStyle: { transform: "translateY(8%) scale(1.06)" },
        previewStyle: { backgroundColor: "#ffffff" },
        screenshots: [
          "/projects/flow-ops-1.jpg",
          "/projects/flow-ops-2.jpg",
          "/projects/flow-ops-3.jpg",
          "/projects/flow-ops-4.jpg",
          "/projects/flow-ops-5.jpg",
        ],
        githubUrl: "https://github.com/Akilan2804/FlowOps",
        liveUrl: "https://flowops-web.vercel.app",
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
      { value: "3", label: "FULL-STACK & TECH PROJECTS" },
      { value: "7.6", label: "B.E. CSE CGPA (2026)" },
    ],
    quote: {
      text: "CHOOSE AN IDEA IN YOUR LIFE. MAKE THAT IDEA YOUR LIFE. THINK ABOUT IT!",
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
    location: "Chennai, India",
    ctaText: "LET'S BUILD SOMETHING GREAT TOGETHER",
  },
};

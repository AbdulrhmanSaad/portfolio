// All the text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Abdelrahman Saad",
  role: "Software Engineer | .NET Backend Developer",
  location: "Nasr City, Cairo, Egypt",
  email: "abdurhmansaad6@gmail.com",
  // Leave empty to hide the phone number from the site.
  phone: "",
  cvUrl: "/Abdelrahman_Saad_CV.pdf",
  links: {
    github: "https://github.com/AbdulrhmanSaad",
    linkedin: "https://www.linkedin.com/in/abdulrahman-saad-617aa8222",
    codeforces: "https://codeforces.com/profile/abdulrahman5",
  },
  about:
    "I'm a backend-focused Software Engineer with a Bachelor's degree in Computer and Information Sciences from Ain Shams University. I build scalable, secure services with C#, ASP.NET Core and SQL Server, and I enjoy designing distributed systems: microservices, event-driven messaging, multi-tenancy and clean architecture. Today I build enterprise backend services for a healthcare SaaS platform, with a strong focus on testing, performance and code quality.",
};

export const education = {
  degree: "Bachelor of Computer and Information Sciences",
  school: "Faculty of Computer and Information Sciences, Ain Shams University",
  major: "Information Systems",
  duration: "2020 – 2024",
  grade: "GPA 3.34 / 4.0",
};

export const experience = [
  {
    company: "Meccano",
    role: "Software Engineer",
    duration: "Feb 2026 – Present",
    points: [
      "Engineered enterprise backend services for a Healthcare SaaS platform using ASP.NET Core Web API.",
      "Applied enterprise patterns including Multi-Tenancy, API Versioning, Rate Limiting, Localization and Caching.",
      "Containerized the application with Docker and wrote unit and integration tests to ensure code quality.",
    ],
  },
  {
    company: "Egyptian Armed Forces",
    role: "Backend .NET Developer",
    duration: "Nov 2024 – Dec 2025",
    points: [
      "Developed and maintained internal systems using .NET (Framework/Core) and SQL Server.",
      "Improved system performance, database query reliability and data handling.",
      "Ensured the reliability and security of sensitive enterprise data.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    title: "YuMed",
    description:
      "Distributed Healthcare & EMR platform built as autonomous microservices",
    technologies: [
      "C#",
      ".NET Aspire",
      "ASP.NET Core",
      "YARP",
      "RabbitMQ",
      "Quartz.NET",
      "Redis",
      "SQL Server",
      "Docker",
      "xUnit",
    ],
    features: [
      "Orchestrated with .NET Aspire behind a YARP API Gateway",
      "Identity, Catalog, Booking, Patient EMR, Media and Notification services",
      "Event-driven messaging with RabbitMQ and scheduled jobs with Quartz.NET",
      "Dynamic query filtering, FHIR alignment and multi-tenant data isolation",
      "xUnit integration journeys, NBomber load tests and Stryker mutation testing",
    ],
  },
  {
    title: "Library Management System",
    description:
      "RESTful API for books, authors, members and borrowing transactions",
    technologies: [
      ".NET 10",
      "ASP.NET Core",
      "CQRS",
      "MediatR",
      "EF Core",
      "SQL Server",
      "JWT",
      "xUnit",
    ],
    githubUrl: "https://github.com/AbdulrhmanSaad/LibraryManagement",
    features: [
      "Clean Architecture with API, Core and Infrastructure layers",
      "CQRS with MediatR commands, queries and handlers per feature",
      "JWT authentication with refresh and revoke tokens",
      "Activity audit logs, unit and integration tests, and a Postman collection",
    ],
  },
  {
    title: "Foody",
    description:
      "Food e-commerce web app with cart, orders and Stripe payments",
    technologies: [
      "C#",
      "ASP.NET MVC",
      "Entity Framework",
      "LINQ",
      "SQL Server",
      "Bootstrap",
      "Stripe",
    ],
    demoUrl: "http://foody.runasp.net/",
    githubUrl: "https://github.com/AbdulrhmanSaad/Foody",
    features: [
      "Product & category management with role-based access control",
      "Shopping cart with real-time updates and secure Stripe checkout",
      "Order tracking from creation to fulfillment",
      "Admin dashboard for inventory, user permissions and orders",
    ],
  },
  {
    title: "Lost Person Finder",
    description:
      "Graduation project: Android app that finds missing persons with facial recognition",
    technologies: ["Kotlin", "Flask", "TensorFlow", "Azure", "MySQL"],
    githubUrl: "https://github.com/AbdulrhmanSaad/Lost-Person-Finder",
    features: [
      "Android app that uploads and searches photos of missing persons",
      "Real-time communication with a Flask REST API",
      "Deep-learning facial recognition for image matching",
      "Automated push notifications and Azure Blob image storage",
    ],
  },
  {
    title: "Belshifa",
    description:
      "Windows Forms medicine ordering application with an Oracle database",
    technologies: ["C#", "Windows Forms", "Oracle", "SQL"],
    githubUrl:
      "https://github.com/AbdulrhmanSaad/Belshifa_Medicine_Ordering_Application",
    features: [
      "User registration and secure login",
      "Search medicines, add them to a cart and place orders",
      "Admin panel to manage medicines and view all orders",
    ],
  },
  {
    title: "Talabk",
    description: "Android food ordering app",
    technologies: ["Java", "Android"],
    githubUrl: "https://github.com/AbdulrhmanSaad/Talabk",
    features: [
      "Browse menus and add meals to a cart",
      "Place and review food orders",
      "Native Android UI",
    ],
  },
];

// The icon key picks an icon in app/page.tsx: code | globe | database | layers | wrench | server
export const skills: Record<string, { icon: string; items: string[] }> = {
  "Languages & Frameworks": {
    icon: "code",
    items: [
      "C#",
      ".NET 8/9",
      "ASP.NET Core",
      "ASP.NET MVC",
      "Web API",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  "Databases & ORMs": {
    icon: "database",
    items: [
      "SQL Server",
      "Oracle",
      "MongoDB",
      "Redis",
      "Firebase",
      "EF Core",
      "LINQ",
    ],
  },
  "Concepts & Architecture": {
    icon: "layers",
    items: [
      "OOP",
      "SOLID",
      "Clean Architecture",
      "Microservices",
      "Multi-Tenancy",
      "CQRS",
      "JWT",
      "RESTful APIs",
    ],
  },
  "Tools & DevOps": {
    icon: "wrench",
    items: [
      "Git & GitHub",
      "Docker",
      ".NET Aspire",
      "RabbitMQ",
      "Quartz.NET",
      "xUnit",
      "Postman",
      "Visual Studio",
      "SSMS",
    ],
  },
};

export const achievements = [
  {
    title: "1st Place – University Algorithm Competition",
    detail:
      "Solved Big Integer Multiplication with the Karatsuba algorithm, achieving a 277.5x speedup over the naive approach.",
    url: "https://drive.google.com/file/d/1hRQTtfWBh2FcfzB_83NMJcMvMRf4RliJ/view",
  },
  {
    title: "Competitive Programming",
    detail: "Problem solving on Codeforces.",
    url: "https://codeforces.com/profile/abdulrahman5",
  },
];

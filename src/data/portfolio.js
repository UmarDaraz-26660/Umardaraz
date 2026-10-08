export const profile = {
  name: "Umar Daraz",
  title: "Full Stack Web Developer",
  subtitle: "MERN Stack · Software Engineer",
  tagline:
    "I build and ship production web applications — from database schema to deployed URL.",
  email: "umar26660@gmail.com",
  phone: "+92 318 4929544",
  linkedin: "https://www.linkedin.com/in/umar-daraz-97a343384",
  github: "https://github.com/UmarDaraz-26660",
  location: "Sargodha, Pakistan",
  resumeFile: "/Umar-Daraz-Resume.pdf",
};



export const about = {
  summary:
    "Software Engineering graduate who went from intern to full-time developer at Soriic Pvt Ltd in under a year. I've shipped live production apps — a full SaaS platform, a restaurant POS system, and multiple client websites — handling everything from REST API design to deployment on Vercel, Railway, and cPanel. Lately I've been pairing that with AI and automation tooling (OpenAI API, N8N, chatbots) to ship faster and add more value.",
  highlights: [
    { label: "Live production apps shipped", value: "5" },
    { label: "Intern → full-time", value: "1 year" },
    { label: "Tech stack", value: "MERN + SQL" },
  ],
};

export const experience = [
  {
    role: "Full Stack Developer (Employee)",
    company: "Soriic Pvt Ltd · Remote",
    companyUrl: "https://soriic.com",
    period: "Jan 2026 – May 2026",
    points: [
      "Transitioned from intern to full-time developer based on strong performance during the internship period.",
      "Took ownership of full-stack features end-to-end, from API design to deployment in production environments.",
      "Collaborated cross-functionally with designers and backend engineers to integrate REST APIs with React frontends.",
      "Debugged performance bottlenecks and optimized application load times across multiple live projects.",
      "Delivered the Final Year Design Challenge project (LeadGen AI) as the primary full-stack contributor.",
    ],
  },
  {
    role: "Full Stack Developer Intern (Design Challenge)",
    company: "Soriic Pvt Ltd · On-site",
    companyUrl: "https://soriic.com",
    period: "Aug 2025 – Dec 2025",
    points: [
      "Designed, developed, and maintained production-ready web applications using the MERN stack.",
      "Assisted in integrating frontend interfaces with backend APIs and databases.",
      "Gained hands-on experience in deployment workflows via cPanel, Vercel, and Railway.",
      "Built foundational skills in debugging, testing, and production-grade development practices.",
    ],
  },
];

// deploy log — signature element data, drawn from real deployment history
export const deployLog = [
  { target: "pizzaghar.pk", host: "cPanel", status: "live" },
  { target: "raizahmedmuhammadtechnicalservicesllc.com", host: "cPanel", status: "live" },
  // { target: "edenfoodsheadoffice.com", host: "cPanel", status: "live" },
  // { target: "mapleleaffoodscanada.com", host: "cPanel", status: "live" },
  { target: "umardaraz.vercel.app", host: "vercel", status: "live" },
  { target: "leadgen-ai", host: "Vercel + Railway", status: "live" },
  { target: "PAK DECORES", host: "Vercel", status: "live" },
];

export const projects = [
  {
    slug: "leadgen-ai",
    name: "LeadGen AI",
    image: "/images/leadgen.png",
    type: "Full Stack SaaS Platform · Final Year Project",
    tagline:
      "End-to-end lead generation and email marketing SaaS — from scraping to campaign analytics.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Auth0", "SMTP"],
    live: null,
    hasCaseStudy: true,
    summary:
      "A full-stack lead generation and email marketing SaaS platform handling end-to-end workflows from lead capture to campaign delivery, with multi-tenant Auth0 authentication and per-user analytics.",
    points: [
      "Implemented Auth0-based authentication with user-specific data isolation and role management for secure multi-tenant access.",
      "Developed lead scraping and enrichment modules that collect company details, emails, websites, and contact information at scale.",
      "Engineered bulk/single email validation with MX record verification, disposable-email detection, and CSV upload support.",
      "Created automated email campaign management with SMTP configuration, campaign tracking, and detailed reporting dashboards.",
      "Designed analytics dashboards providing per-user insights across leads, campaigns, validation runs, and data exports.",
    ],
  },
  {
    slug: "pizzaghar-pos",
    name: "PizzaGhar POS",
    image: "/images/pizzaghar-pos2.png",
    type: "Restaurant Point of Sale System",

    tagline: "A live production POS system managing orders, inventory, and billing.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    live: "https://pizzaghar.pk",
    hasCaseStudy: true,

    summary:
      "A full-stack restaurant POS system managing orders, inventory, and billing for a live production environment, with a responsive UI and real-time order status updates.",
    points: [
      "Built a responsive, mobile-friendly UI using React.js with real-time order status updates.",
      "Designed and optimized a MySQL database schema; exposed RESTful APIs via Node.js and Express.js.",
      "Deployed to production (pizzaghar.pk) with cPanel hosting and managed ongoing maintenance.",
    ],
  },
  {
    slug: "raiz-ahmed-technical-services",
    name: "Riaz Ahmad Muhammad Technical Services LLC",
    image: "/images/riazahmad.png",
    type: "Corporate Website",
    tagline: "Professional corporate website for a UAE-based technical services company.",
    stack: ["React.js", "Tailwind CSS","Node.js"],
    live: "https://www.raizahmedmuhammadtechnicalservicesllc.com/",
    hasCaseStudy: false,
    summary:
      "Designed and developed a modern corporate website for Riaz Ahmed Muhammad Technical Services LLC, showcasing the company's technical expertise, service offerings, and completed projects while strengthening its online presence.",
    points: [
    "Built a clean and responsive multi-page website highlighting technical services including HVAC, plumbing, electrical, tiling, false ceiling, painting, and maintenance solutions.",
    "Developed reusable React components with Tailwind CSS to deliver a fast, mobile-friendly, and consistent user experience across all devices.",
    "Optimized performance and SEO through efficient component architecture, image optimization, lazy loading, and structured content for improved search visibility."
    ],
  },

  // {
  //   slug: "maple-leaf-services",
  //   name: "Maple Leaf Services",
  //   image: "/images/maple-leaf-services.png",
  //   type: "Corporate Website",
  //   tagline: "Structured services site with reusable component architecture.",
  //   stack: ["React.js"],
  //   live: "https://mapleleaffoodservices.com",
  //   hasCaseStudy: false,
  //   summary:
  //     "Built a structured corporate website covering services, about, and contact pages for a professional services brand.",
  //   points: [
  //     "Ensured fast performance, accessible design, and a clean UI consistent with corporate branding guidelines.",
  //     "Developed reusable React components to maintain design consistency across all pages.",
  //   ],
  // },



  {
  slug: "quran-learn",
  name: "Quran Learn",
  image: "/images/QL.png",

  type: "Role-Based Quran Learning Management System",
  tagline: "A full-stack LMS with dashboards for admins, teachers, students, and parents.",
  stack: ["React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS", "JWT Authentication"],
  live: null,
  github: "https://github.com/UmarDaraz-26660/Quran-Learn-Web-Application",
  hasCaseStudy: true,
  summary:
    "A full-stack Quran Learning Management System with secure role-based access for Admins, Teachers, Students, and Parents, covering attendance, scheduling, results, and fee verification in one platform.",
  points: [
    "Developed a full-stack Quran Learning Management System with secure role-based access for Admins, Teachers, Students, and Parents.",
    "Implemented JWT authentication, bcrypt password encryption, and role-based authorization for secure user management.",
    "Built dashboards for attendance, scheduling, PTMs, results, fee verification, teacher approvals, and student progress tracking.",
    "Designed RESTful APIs and an optimized MySQL database, with a responsive React.js and Tailwind CSS interface using reusable components.",
  ],
},









  {
  slug: "pak-decores",
  name: "Pak Decores",
  image: "/images/pak-decores.png",
  type: "Business Website · Luxury Interior & Furniture Manufacturer",
  tagline: "A brand showcase site for a luxury interior and furniture manufacturer.",
  stack: ["React.js", "Tailwind CSS"],
  live: "https://frontend-omega-cyan-93.vercel.app/",
  hasCaseStudy: false,
  summary:
    "Designed and built a business website for a luxury interior and furniture manufacturer, showcasing product lines and brand identity with a clean, premium-feeling interface.",
  points: [
    "Built a responsive React.js frontend styled with Tailwind CSS for consistent presentation across devices.",
    "Structured product/brand showcase sections to reflect the manufacturer's luxury positioning.",
    "Optimized page performance and navigation for a smooth browsing experience.",
  ],
},












 {
  slug: "personal-portfolio",
  name: "Personal Developer Portfolio",
  image: "/images/portfolio.png",
  type: "Portfolio Website",
  tagline: "A premium dark-mode developer portfolio built with React and Framer Motion.",
  stack: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
  live: "https://umardaraz.vercel.app/",
  hasCaseStudy: false,
  summary:
    "Designed and developed a fully responsive personal portfolio SPA showcasing projects, skills, and experience with advanced animations and a developer-themed aesthetic.",
  points: [
    "Built a multi-route SPA using React Router v6 with dedicated case study pages for three production projects.",
    "Engineered advanced UI interactions including a 3D tilt hero with mouse-tracking, laser scanner effect, and scroll-triggered reveal animations using Framer Motion.",
    "Optimized performance through lazy loading, image optimization, and a scalable CSS variable design system for consistent dark-mode theming.",
  ],
},



];

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "C++", "Python"],
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Deployment",
    items: ["Vercel", "Railway", "Netlify", "cPanel", "Shared Hosting"],
  },
  {
    category: "AI & Automation",
    items: [
      "OpenAI API",
      "Prompt Engineering",
      "N8N",
      "AI Chatbot Dev",
      "Lovable (No-Code AI)",
      "AI Content & Video Generation",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman" , "Google Anti-gravity"],
  },
];

export const education = [
  {
    degree: "B.S. Software Engineering",
    school: "Superior University · Sargodha, Pakistan",
    period: "2022 – 2026",
  },
];

export const achievements = [
  "Passed the National Skill Competency Test conducted by the Higher Education Commission (HEC) of Pakistan.",
  "Completed the One Million Prompters initiative, gaining practical skills in prompt engineering for AI systems, under the Dubai Centre for Artificial Intelligence and Dubai Future Foundation.",
  "N8N Automation Basics Certificate — Data Crumbs.",
  "Winner of Naat Competition (multiple times) and active participant in university leadership and extracurricular activities.",
];

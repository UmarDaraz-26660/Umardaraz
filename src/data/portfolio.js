export const profile = {
  name: "Umar Daraz",
  title: "Full Stack Web Developer",
  subtitle: "MERN Stack · Software Engineer",
  tagline:
    "I build and ship production web applications — from database schema to deployed URL.",
  email: "umar26660@gmail.com",
  phone: "+92 318 4929544",
  linkedin: "https://www.linkedin.com/in/umar-daraz-97a343384 ",
  github: "https://github.com/UmarDaraz-26660",
  location: "Sargodha, Pakistan",
  resumeFile: "/Umar-Daraz-resume.pdf",
};

export const about = {
  summary:
    "Results-driven Software Engineering graduate with comprehensive expertise in full-stack web development, frontend engineering, backend development, database management, and AI-powered application development. Experienced in designing, developing, deploying, and maintaining scalable web applications through industry employment (Ashtech Digital Solutions, Soriic Pvt Ltd), competitive national programs (ISPR), and real-world production projects. Proficient in React.js, TypeScript, Node.js, Express.js, Prisma, MySQL, PostgreSQL, Redis, RESTful API development, authentication systems, and modern deployment platforms.",
  highlights: [
    { label: "Industry experience", value: "1+ Years" },
    { label: "Production apps", value: "10+" },
    { label: "Core engineering stack", value: "MERN + SQL" },
    { label: "Full-stack delivery", value: "End-to-End" },
  ],
};

export const education = [
  {
    degree: "B.S. Software Engineering",
    school: "Superior University · Sargodha, Pakistan",
    period: "2022 – 2026",
    grade: "CGPA: 3.88 / 4.0",
    details: "Graduated with academic excellence, specialized in full-stack web engineering, system architecture, database design, and software quality assurance.",
  },
  {
    degree: "F.Sc Pre-Engineering",
    school: "Superior College · Jauharabad, Pakistan",
    period: "2021 – 2022",
    grade: "Marks: 1040 / 1100",
    details: "Pre-Engineering studies with distinction in higher mathematics and physical sciences.",
  },
  {
    degree: "Matriculation (Science)",
    school: "Govt. High School No. 04 · Jauharabad, Pakistan",
    period: "2019 – 2020",
    grade: "Marks: 1022 / 1100",
    details: "Foundational sciences and computer studies with high academic standing.",
  },
];

export const experience = [
  {
    role: "Full Stack Web Developer",
    company: "Ashtech Digital Solutions",
    location: "On-site",
    period: "Sep 2026 – Dec 2026",
    isCurrent: false,
    points: [
      "Developed and maintained full-stack web applications for client projects using React.js, Node.js, Express.js, and relational databases.",
      "Designed and integrated RESTful APIs with responsive React frontends, ensuring secure, scalable, and maintainable code.",
      "Deployed and maintained applications in production, debugging issues, and optimizing performance across live projects.",
    ],
  },
  {
    role: "Admission Office Associate",
    company: "Superior University · Sargodha, Pakistan",
    location: "On-site",
    period: "Aug 2026 – Nov 2026",
    points: [
      "Assisted prospective students with admission inquiries, program guidance, and application procedures.",
      "Processed and verified admission applications and supporting documents with accuracy and confidentiality.",
      "Coordinated with academic departments and the administration to ensure smooth enrollment and record management.",
    ],
  },
  {
    role: "ISPR Summer Internship Program",
    company: "Inter-Services Public Relations (ISPR), Pakistan Armed Forces",
    companyUrl: "https://ispr.gov.pk",
    location: "Army Cantonment (On-site, Virtual Sessions)",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Selected for ISPR's flagship national youth development program, connecting participants across 21 cities of Pakistan via structured virtual sessions.",
      "Joined a national cohort of 6,000+ students in interactive sessions with International Relations scholars, the Director General ISPR, and other senior personalities.",
      "Building professional communication, public engagement, and presentation skills on national affairs and media literacy.",
      "Gained exposure to large-scale, cross-regional collaboration and structured discourse on current national issues.",
    ],
  },
  {
    role: "Full Stack Developer Employee",
    company: "Soriic Pvt Ltd",
    companyUrl: "https://soriic.com",
    location: "Remote",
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
    company: "Soriic Pvt Ltd",
    companyUrl: "https://soriic.com",
    location: "On-site",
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
  { target: "sbs-pos.vercel.app", host: "Vercel + Render", status: "live" },
  { target: "citrus-finance-portal", host: "Railway", status: "live" },
  { target: "pizzaghar.pk", host: "cPanel", status: "live" },
  { target: "raizahmedmuhammadtechnicalservicesllc.com", host: "cPanel", status: "live" },
  { target: "umardaraz.vercel.app", host: "vercel", status: "live" },
  { target: "lead-gen-ai-fyp.vercel.app", host: "Vercel + Aiven", status: "live" },
  { target: "PAK DECORES", host: "Vercel", status: "live" },
];

export const projects = [
  {
    slug: "sbs-pos",
  name: "SBS POS — Saeed Battery Service",
  image: "/images/sbslogin.webp",
  type: "Full-Stack Battery Shop POS, Inventory & Accounting System",
  tagline:
  "Live production POS managing battery sales, acid & scrap stock, workshop charging slips, ledgers, and WhatsApp PDF invoicing.",
  stack: ["React 19", "TypeScript", "Node.js", "Express.js", "Prisma", "MySQL", "Redis"],
  live: "https://sbs-pos.vercel.app/#/dashboard",
  hasCaseStudy: true,
  summary:
  "A cloud-hosted production POS and accounting platform built for Saeed Battery Service & Power Solution, featuring real-time inventory, acid & scrap tracking, charging slips, credit party ledgers, multi-wallet balances, counter privacy mode, and WhatsApp PDF sharing.",
  points: [
    "Engineered a full-stack React 19 + TypeScript and Node.js + Express + Prisma POS backed by TiDB Cloud MySQL and Upstash Redis sessions.",
    "Built specialized modules for Sales, Purchases, Inventory, Acid stock (with per-litre cost tracking), Scrap battery buybacks, Workshop Charging slips, Expenses, and Labour wages.",
    "Implemented Party credit ledgers, multi-wallet cash/bank tracking with negative-balance protection, PKT timezone handling, and a Dashboard Hide/Show privacy toggle for counter use.",
    "Added client-side PDF generation (jsPDF + html2canvas) to share Sale Invoices, Charging Slips, and Party Statements directly to WhatsApp.",
    "Deployed on Vercel + Render with a same-origin API proxy for seamless cross-browser session cookies and full JSON database backup/restore support.",
  ],
  },
{
  slug: "dar-e-arqam-portal",
    name: "Dar-e-Arqam School Portal",
      image: "/images/darearqamlogin.webp",
        type: "Multi-Branch School LMS & Academic ERP · Team Project (Ashtech Digital Solutions)",
          tagline:
  "Enterprise multi-branch school LMS, Academic ERP, HR/Payroll, and double-entry accounting across 4 role-based portals.",
    stack: ["React 18", "TypeScript", "Node.js", "Express.js", "MySQL 8.0", "Tailwind CSS", "JsPDF"],
      live: null,
        hasCaseStudy: true,
          summary:
  "Developed collaboratively as part of the Ashtech Digital Solutions engineering team for Dar-e-Arqam Schools — unifying Head Office Secretariat governance, campus-isolated Branch Admin ERP, Teacher classroom tools, and a Parent/Student portal with multi-child switching.",
    points: [
      "Collaborated on a 4-portal multi-tenant architecture (Head Office Secretariat, Branch Admin, Teacher, and Parent/Student) engineered for nationwide campus scale.",
      "Built full-stack features across React 18 + TypeScript and modular Node.js/Express REST APIs backed by MySQL 8.0 with idempotent startup auto-migrations.",
      "Implemented campus-isolated admissions (inquiry, merit lists, kinship sibling enrollment, bulk Excel import, inter-branch migration, and session rollover) and HR/payroll with itemized allowances.",
      "Contributed to double-entry accounting vouchers (CRV/CPV/BRV/BPV/JV), fee challans with configurable late-fine policies, Trial Balance & P&L, daily cash closing, and Head Office royalty settlement.",
      "Engineered official printable PDF and Excel reporting suites (including the Dar-e-Arqam School Evaluation Report and term report cards) using jsPDF and ExcelJS.",
    ],
  },
{
  slug: "citrus-city-residencia",
    name: "Citrus City Residencia",
      image: "/images/citrus-city.webp",
        type: "Enterprise Real Estate ERP & Financial Management System",
          tagline:
  "A full-scale real estate ERP managing plot allotments, installment recovery, accounting, and transfers.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS", "Cloudflare R2"],
      live: "https://citrusfinanceportal.up.railway.app/login",
        hasCaseStudy: true,
          summary:
  "An enterprise property management ERP built for Citrus City Residencia, featuring spatial plot inventory, dynamic installment schedules, double-entry accounting vouchers, maker-checker ownership transfers, and audit-logged operations.",
    points: [
      "Architected and developed an enterprise Property Management ERP for Citrus City Residencia, centralizing spatial plot inventories, customer KYC, and multi-block records.",
      "Engineered customer registration with automated unique registration numbering, dynamic installment payment plan generation (monthly/quarterly/half-yearly), and document uploads.",
      "Implemented dual-step maker-checker workflows for plot ownership transfers, cancellations, and refund settlements with comprehensive audit trails.",
      "Built double-entry financial accounting modules including voucher creation, installment matching, bank deposit slips, balance sheets, and trial balances.",
      "Integrated interactive spatial plot status registry (Available, Booked, Reserved, Token) with batch Excel synchronization.",
      "Generated professional client-side PDF documents and executive reporting suites using jsPDF for payment plans, receipts, and financial statements.",
    ],
  },



{
  slug: "citrus-pave",
    name: "CitrusPave Management System",
      image: "/images/pavlogin.webp",
        type: "Paver Plant Manufacturing, Inventory & Accounting ERP · Ashtech Digital Solutions",
          tagline:
  "Offline-ready manufacturing, BOM batch production, inventory, and double-entry accounting ERP for a paver plant.",
    stack: ["React 18", "TypeScript", "Node.js", "Express.js", "Prisma", "SQLite", "Tailwind CSS"],
      live: null,
        hasCaseStudy: true,
          summary:
  "A portable, zero-install enterprise ERP developed at Ashtech Digital Solutions for Citrus Paver Plant — tracking raw material silos, BOM batch manufacturing, curing yard maturity, sales dispatches, payroll, and an immutable double-entry general ledger.",
    points: [
      "Engineered a TypeScript monorepo ERP combining React 18, TanStack Query, Express.js, Prisma ORM, and embedded SQLite for zero-maintenance offline single-PC plant operation.",
      "Built the 4-stage plant production workflow covering Raw Materials Inward, BOM Press Production batches, Curing Yard tracking, and Site Dispatches with gate passes.",
      "Implemented double-entry accounting modules including Chart of Accounts, Vouchers, General Ledger, Customer & Supplier Aging, Financial Statements, Trial Balance, Period Close, and Payroll.",
      "Created an executive dashboard with real-time funds breakdown, stock valuation, monthly profit/margin KPIs, daily production vs. dispatch charts (Recharts), and raw material silo restock alerts.",
      "Added Decimal.js precision arithmetic, SQLite accounting triggers, single-PC lock-file protection, and verified automated database backup/restore with rollback safeguards.",
    ],
  },

{
  slug: "leadgen-ai",
    name: "LeadGen AI",
      image: "/images/leadgen.webp",
        type: "Full Stack SaaS Platform · Final Year Project",
          tagline:
  "Live B2B lead generation, email verification, and Gmail OAuth outreach SaaS — from Google Maps scraping to campaign analytics.",
    stack: ["React 18", "TypeScript", "Node.js", "Express 5", "PostgreSQL", "Auth0", "Gmail API", "Stripe"],
      live: "https://lead-gen-ai-fyp.vercel.app/",
        hasCaseStudy: true,
          summary:
  "A live, multi-tenant B2B lead generation and email outreach SaaS platform (BSSE Final Year Project) featuring parallel Google Maps scraping, MX/disposable email validation, Gmail API OAuth 2.0 campaigns with anti-spam pacing, trending hashtag discovery, Stripe billing, and unified activity analytics.",
    points: [
      "Built and deployed a responsive obsidian dark-mode SaaS platform (React 18, TypeScript, Tailwind CSS, shadcn/ui, Recharts) backed by Express 5 and Aiven PostgreSQL (SSL).",
      "Implemented persistent Auth0 multi-tenant authentication with refresh tokens, per-user data isolation, display name profile settings, and a first-time Welcome onboarding flow.",
      "Engineered parallel Google Maps lead scraping & website email extraction via SerpAPI alongside single/bulk email validation (MX records, disposable-domain checks, CSV uploads).",
      "Integrated Gmail API OAuth 2.0 (HTTPS port 443) with encrypted token storage, gmail.send scope validation, and upgraded email sequences featuring 10s min delay, random jitter, batch caps, and per-recipient delivery logs.",
      "Added a Trending Hashtag Generator (live suggestions & platform filters), unified Activity Reports, date/search-grouped CSV exports, Stripe Checkout webhooks, and Google API Privacy/Terms disclosures.",
    ],
  },
{
  slug: "pizzaghar-pos",
    name: "PizzaGhar POS",
      image: "/images/pizzaghar-pos2.webp",
        type: "Restaurant Point of Sale System",
          tagline: "A live production POS system managing orders, inventory, and billing.",
            stack: ["React.js", "Node.js", "Express.js", "MySQL"],
              live: "https://pizzaghar.pk",
                hasCaseStudy: true,
                  summary:
  "A full-stack restaurant POS system managing orders, inventory, and billing for a live production environment, with a responsive UI and real-time order status updates.",
    points: [
      "Developed a full-stack restaurant POS system managing orders, inventory, and billing for a live production environment.",
      "Built a responsive, mobile-friendly UI using React.js with real-time order status updates.",
      "Designed and optimized a MySQL database schema; exposed RESTful APIs via Node.js and Express.js.",
      "Deployed to production (pizzaghar.pk) with cPanel hosting and managed ongoing maintenance.",
    ],
  },
{
  slug: "quran-learn",
    name: "Quran Learn",
      image: "/images/QL.webp",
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
  slug: "raiz-ahmed-technical-services",
    name: "Riaz Ahmad Muhammad Technical Services LLC",
      image: "/images/riazahmad.webp",
        type: "Corporate Website",
          tagline: "Professional corporate website for a UAE-based technical services company.",
            stack: ["React.js", "Tailwind CSS", "Node.js"],
              live: "https://www.raizahmedmuhammadtechnicalservicesllc.com/",
                hasCaseStudy: false,
                  summary:
  "Designed and developed a modern corporate website for Riaz Ahmad Muhammad Technical Services LLC, showcasing the company's technical expertise, service offerings, and completed projects while strengthening its online presence.",
    points: [
      "Designed and developed a modern corporate website for Riaz Ahmad Muhammad Technical Services LLC, showcasing the company's technical expertise, service offerings, and completed projects while strengthening its online presence.",
      "Built a clean and responsive multi-page website highlighting technical services including HVAC, plumbing, electrical, tiling, false ceiling, painting, and maintenance solutions.",
      "Developed reusable React components with Tailwind CSS to deliver a fast, mobile-friendly, and consistent user experience across all devices.",
      "Optimized performance and SEO through efficient component architecture, image optimization, lazy loading, and structured content for improved search visibility.",
    ],
  },
{
  slug: "pak-decores",
    name: "Pak Decores",
      image: "/images/pak-decores.webp",
        type: "Business Website · Luxury Interior & Furniture Manufacturer",
          tagline: "A brand showcase site for a luxury interior and furniture manufacturer.",
            stack: ["React.js", "Tailwind CSS"],
              live: "https://frontend-omega-cyan-93.vercel.app/",
                hasCaseStudy: false,
                  summary:
  "Designed and built a business website for a luxury interior and furniture manufacturer, showcasing product lines and brand identity with a clean, premium-feeling interface.",
    points: [
      "Designed and built a business website for a luxury interior and furniture manufacturer, showcasing product lines and brand identity with a clean, premium-feeling interface.",
      "Built a responsive React.js frontend styled with Tailwind CSS for consistent presentation across devices.",
      "Structured product/brand showcase sections to reflect the manufacturer's luxury positioning.",
      "Optimized page performance and navigation for a smooth browsing experience.",
    ],
  },
{
  slug: "personal-portfolio",
    name: "Personal Developer Portfolio",
      image: "/images/portfolio.webp",
        type: "Personal Portfolio Website · Developer Work",
          tagline: "A premium dark-mode developer portfolio built with React and Framer Motion.",
            stack: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
              live: "https://umardaraz.vercel.app/",
                hasCaseStudy: false,
                  summary:
  "Designed and developed a fully responsive personal portfolio SPA showcasing projects, skills, and experience with advanced animations and a developer-themed aesthetic.",
    points: [
      "Designed and developed a fully responsive personal portfolio SPA to showcase projects, skills, and professional experience with a premium dark-mode UI and developer-themed aesthetic.",
      "Built a multi-route application using React Router v6 with dedicated case study pages for production projects.",
      "Engineered advanced UI interactions including a 3D tilt hero with mouse-tracking via Framer Motion, a laser scanner animation, and scroll-triggered reveal effects for a polished user experience.",
    ],
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "C++", "Python"],
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Vite", "TanStack Query"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Prisma ORM", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    category: "Deployment",
    items: ["Vercel", "Render", "Railway", "Docker", "Netlify", "cPanel"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    category: "AI & Automation",
    items: [
      "OpenAI API",
      "Prompt Engineering",
      "N8N",
      "AI Chatbot Dev",
      "Lovable (No-Code AI)",
      "Google Anti-gravity",
      "AI Content & Video Generation",
    ],
  },
];

export const achievements = [
  {
    title: "National Skill Competency Test — HEC",
    description: "Passed the National Skill Competency Test conducted by the Higher Education Commission (HEC) of Pakistan.",
    badge: "HEC Pakistan",
  },
  {
    title: "ISPR Summer Internship Program Certificate",
    description: "Successfully completed the flagship national youth development program certificate from Inter-Services Public Relations (ISPR), Pakistan Armed Forces.",
    badge: "ISPR Armed Forces",
  },
  {
    title: "N8N Automation Basics Certificate",
    description: "Certified in building autonomous automation workflows and API integrations via Data Crumbs.",
    badge: "Data Crumbs",
  },
  {
    title: "Naat Competition Winner & University Leadership",
    description: "Winner of Naat Competition (multiple times) and active participant in university leadership and extracurricular activities.",
    badge: "University Honors",
  },
  {
    title: "One Million Prompters Initiative",
    description: "Gained practical skills in prompt engineering for AI systems under the Dubai Centre for Artificial Intelligence and Dubai Future Foundation.",
    badge: "Dubai Future Foundation",
  },
];

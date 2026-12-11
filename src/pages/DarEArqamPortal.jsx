import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "Dar-e-Arqam School Portal",
  image: "/images/dasdashboard.webp",
  type: "Multi-Branch School LMS & Academic ERP · Team Project (Ashtech Digital Solutions)",
  stack: [
    "React 18",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MySQL 8.0",
    "Tailwind CSS",
    "Docker",
    "JWT Authentication",
  ],
  live: null,
  heroTagline:
    "An enterprise multi-branch Learning Management System (LMS), Academic ERP, HR/Payroll, and double-entry accounting platform engineered as a team project at Ashtech Digital Solutions for Dar-e-Arqam Schools across regional zones and nationwide campuses.",
  sections: [
    {
      heading: "The problem",
      body: "Operating a nationwide school network spanning hundreds of campuses across regional zones requires coordinating deeply interconnected workflows — centralized curriculum and examination governance at Head Office, campus-level admissions with sibling kinship discounts, faculty HR and payroll, double-entry accounting, and daily classroom operations for teachers, parents, and students. Relying on fragmented tools and manual reporting between branches and Head Office led to data silos, delayed royalty and fee reconciliations, and inconsistent visibility into academic quality across campuses.",
    },
    {
      heading: "My role (Team Project · Ashtech Digital Solutions)",
      body: "I contributed as a Full Stack Web Developer on the Ashtech Digital Solutions engineering team building the platform from the ground up. Working collaboratively across the React + TypeScript frontend and Node.js/Express + MySQL backend, I helped architect and implement campus-isolated ERP modules, multi-role authentication (supporting institutional email and 13-digit CNIC login), finance and HR/payroll workflows (branch due-date/late-fine policies, itemized salary allowances, self-healing auto-migrations), official PDF/Excel reporting (including the Dar-e-Arqam School Evaluation Report), and multi-tenant scale hardening.",
    },
    {
      heading: "Multi-portal architecture & key modules",
      points: [
        "Head Office Secretariat (/head-office): Role-scoped dashboards for Super Admin and departmental directors (General Secretariat, Regional Controller, Quality, Academic, Finance, and Exam Controller) covering regional zones, mandated fee schedules, campus accreditation, central curriculum, confidential examination paper distribution, quality inspections, consolidated audits, and Head Office double-entry treasury.",
        "Branch Admin Portal (/branch-admin): Campus-isolated admissions pipeline (Inquiry → Merit List → Kinship Sibling Enrollment → Bulk Excel Import → Inter-Branch Migration → Session Rollover), Faculty & Staff HR/Loans/Payroll with itemized allowances, Timetable & Relief Substitution, Examinations & Result Compilation, Fee Challans with configurable late-fine policies, Double-Entry Vouchers (CRV/CPV/BRV/BPV/JV), Trial Balance & P&L, Daily Cash Closing, and Head Office Royalty Settlement.",
        "Teacher Portal (/teacher): Daily class attendance, student leave approvals, weekly timetable & relief duties, syllabus tracking, study materials, homework assignments & grading, exam invigilation duties, and subject marksheet entry.",
        "Parent & Student Portal (/portal): Multi-child Sibling Switcher (ChildSwitcher), academic dashboard, attendance history, fee challans & payment slip uploads, leave requests, study materials/lectures, homework submissions, official term report cards, and campus/Head Office notice boards.",
      ],
    },
    {
      heading: "Technical architecture & decisions",
      body: "We built the frontend as a React 18 + TypeScript + Vite + Tailwind CSS SPA with route-level lazy loading so each portal loads only what its role requires. The backend is a modular Node.js and Express REST API organized into 19+ domain modules backed by MySQL 8.0 (InnoDB) with Joi validation, JWT authentication, and Cloudinary media storage. Shared isomorphic utilities (kinship fee calculations and report scoping) live in a shared package consumed by both client and server so business rules stay identical on both sides. Both services are containerized with Docker for streamlined deployment, with client-side PDF and spreadsheet exports powered by jsPDF, jsPDF-AutoTable, and ExcelJS.",
    },
    {
      heading: "Engineering challenges & solutions",
      body: "Designing strict multi-tenant isolation for a 700-branch scale was a core challenge: every query, voucher, student record, and report had to stay strictly scoped to its branch while still allowing Head Office directors to roll up regional and national analytics safely. On the financial and database side, preventing duplicate fee payment postings and keeping production schemas consistent across releases required transactional safeguards and idempotent, self-healing startup migrations (autoMigrate.js) that verify and patch columns and Chart of Accounts heads automatically on boot.",
    },
    {
      heading: "Result",
      body: "Delivered a unified, production-hardened multi-branch LMS and Academic ERP that consolidates Head Office governance, branch administration, teacher workflows, and parent-student engagement into one platform — engineered collaboratively at Ashtech Digital Solutions for nationwide campus rollout.",
    },
  ],
};

export default function DarEArqamPortal() {
  return <CaseStudyLayout data={data} />;
}

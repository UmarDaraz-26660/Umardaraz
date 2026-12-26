import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "SBS POS — Saeed Battery Service",
  image: "/images/sbsdashboard.webp",
  type: "Full-Stack Battery Shop POS, Inventory & Accounting System",
  stack: [
    "React 19",
    "TypeScript",
    "Node.js",
    "Express.js",
    "Prisma",
    "MySQL (TiDB Cloud)",
    "Redis",
    "TanStack Query",
  ],
  live: "https://sbs-pos.vercel.app/#/dashboard",
  heroTagline:
    "A live production Point of Sale, inventory, workshop charging, and financial ledger system engineered for Saeed Battery Service & Power Solution — featuring real-time counter privacy controls, WhatsApp PDF invoicing, and cloud-hosted MySQL + Redis sessions.",
  sections: [
    {
      heading: "The problem",
      body: "A busy automotive battery and power-solution business juggles far more than simple retail checkout: tracking new battery stock alongside per-litre acid inventory and costs, buying back and valuing old scrap batteries, issuing workshop charging slips, managing credit accounts (parties) and customer/supplier ledgers, tracking shop expenses and labour wages, and balancing multiple cash/bank wallets. Managing these interconnected workflows on paper or disconnected tools caused stock discrepancies, missed credit recoveries, and slow invoicing at the counter.",
    },
    {
      heading: "My role",
      body: "I engineered and shipped the full-stack production application end-to-end — migrating the business from an early local HTML prototype into a cloud-hosted React 19 + TypeScript frontend and Node.js + Express + Prisma backend backed by TiDB Cloud MySQL and Upstash Redis, complete with full JSON backup/restore migration, WhatsApp PDF sharing, and Vercel + Render deployment.",
    },
    {
      heading: "Key modules & features I built",
      points: [
        "Interactive Executive Dashboard: Clickable KPI cards, sales/revenue charts, alert rows, and a counter privacy Hide/Show toggle so sensitive shop balances stay hidden when customers are standing at the desk.",
        "Sales, Purchases & Inventory Management: Complete POS billing with per-litre acid cost baked into product and purchase unit pricing, automatic stock updates, and real-time low-stock alerts.",
        "Specialized Battery Shop Modules: Dedicated workflows for Acid stock tracking (with negative-stock prevention), Scrap battery buybacks & stock, Workshop Charging slips, Shop Expenses, and Labour wage records.",
        "Parties, Ledgers & Multi-Wallet Accounting: Customer and supplier credit tracking, detailed Party Statements, double-checked wallet balances (preventing negative balances), and PKT timezone-accurate daily reporting.",
        "WhatsApp PDF Invoicing & Statements: Client-side PDF generation (jsPDF + html2canvas) allowing staff to send Sale Invoices, Charging Slips, and Party Statements directly to customers on WhatsApp.",
        "One-Click JSON Backup & Restore: Full database export and restore utility supporting seamless migration of products, invoices, purchases, parties, ledgers, wallets, acid, scrap, charging slips, and labour records.",
      ],
    },
    {
      heading: "Technical architecture & decisions",
      body: "The frontend runs on React 19, TypeScript, Vite, and TanStack Query with a responsive glassmorphism UI, dark/light theming, and an animated energy canvas login experience. The backend is an Express + TypeScript REST API using Prisma ORM over TiDB Cloud (MySQL) for relational integrity, Zod for strict request validation, Helmet for security headers, and express-session backed by Upstash Redis (ioredis + connect-redis) for resilient session management. Deploying the frontend on Vercel with a same-origin /api/* rewrite to the Render backend keeps session cookies first-party across Chrome, Safari, Brave, and mobile browsers without third-party cookie issues.",
    },
    {
      heading: "Engineering challenges & solutions",
      body: "Two real-world production challenges stood out: first, cross-origin session cookies between Vercel and Render get blocked by modern browsers (especially Safari and Brave); proxying /api/* through Vercel's rewrite rules kept cookies strictly same-origin with proper CORS and clean TanStack Query cache resets on sign-out. Second, real shop operations require strict financial and stock guardrails — preventing negative wallet balances or acid stock, factoring per-litre acid cost accurately into unit pricing, and locking all business timestamps to Pakistan Standard Time (PKT) so daily sales and ledgers never split across UTC midnight.",
    },
    {
      heading: "Result",
      body: "SBS POS is live in production at sbs-pos.vercel.app, powering day-to-day counter billing, workshop charging, scrap and acid inventory, credit ledgers, and instant WhatsApp PDF receipts for Saeed Battery Service & Power Solution.",
    },
  ],
};

export default function SBSPOS() {
  return <CaseStudyLayout data={data} />;
}

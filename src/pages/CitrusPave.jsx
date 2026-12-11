import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "CitrusPave Management System",
  image: "/images/pavdashboard.webp",
  type: "Paver Plant Manufacturing, Inventory & Accounting ERP · Ashtech Digital Solutions",
  stack: [
    "React 18",
    "TypeScript",
    "Node.js",
    "Express.js",
    "Prisma",
    "SQLite",
    "Tailwind CSS",
    "TanStack Query",
  ],
  live: null,
  heroTagline:
    "A zero-install, offline-ready manufacturing, inventory, and double-entry accounting ERP engineered at Ashtech Digital Solutions for Citrus Paver Plant — unifying raw material silos, BOM batch production, curing yard tracking, site dispatches, and an immutable general ledger.",
  sections: [
    {
      heading: "The problem",
      body: "Running a concrete paver manufacturing plant involves tightly coupled physical and financial operations: tracking raw material silos (cement, sand, crush aggregate, and oxide pigments), recording hydraulic press production batches with Bill of Materials (BOM) consumption, monitoring curing yard maturity, managing customer quotations and truck dispatches, and maintaining strict double-entry accounts across cash, banks, suppliers, and payroll. Furthermore, plant offices often operate with unreliable internet and without dedicated IT staff, making cloud-only or complex multi-service database setups impractical. Citrus Paver Plant needed a self-contained, zero-maintenance ERP that could run reliably on a single office PC while delivering full manufacturing and accounting rigor.",
    },
    {
      heading: "My role (Ashtech Digital Solutions)",
      body: "Developed as part of the engineering team at Ashtech Digital Solutions inside a TypeScript monorepo (apps/web, apps/api, and packages/shared). I worked across the full stack — building React 18 + TypeScript operational dashboards and accounting views, Express.js + Prisma REST endpoints, SQLite transactional workflows, sales/quotation and dispatch modules, expandable bank/cash balances, customer aging and ledger screens, and automated verification and reliability hardening.",
    },
    {
      heading: "Key modules & features",
      points: [
        "Executive Plant Dashboard: Live overview of Available Funds (Cash in Hand + expandable per-bank balances), Customer Dues vs. Supplier Bills, Total Stock Value (Raw Materials vs. Finished Pavers), Monthly Net Profit & Operating Margin, 7/14-day Daily Production vs. Site Dispatches charts (Recharts), and Raw Material Silos restock alerts.",
        "4-Stage Plant Production Workflow: End-to-end tracking across Raw Materials Inward, Press Production (BOM batch manufacturing for hydraulic press & vibro molds), Curing Yard maturity tracking, and Site Dispatches with verified gate passes.",
        "Sales, Quotations & Dispatches: Complete order-to-dispatch flow with quotations, clickable sales orders, dispatch details drawer, and real-time finished-goods stock deduction.",
        "Double-Entry General Ledger & Accounts: Full Chart of Accounts, Accounting Vouchers, General Ledger, Customer & Supplier Aging, Financial Statements, Trial Balance, Period Close Manager, and Payroll & Staff management.",
        "Immutable Stock & Audit Integrity: SQLite accounting triggers, Decimal.js arbitrary-precision math to eliminate floating-point rounding drift, and dedicated CLI verification scripts for ledger balance, stock integrity, and audit-chain consistency.",
        "Zero-Install Portable Single-PC Deployment: Bundled portable Node.js runtime (runtime/node.exe) and embedded SQLite database with one-click Windows desktop launcher, single-PC lock-file protection, and safe automated backup/restore with rollback safeguards.",
      ],
    },
    {
      heading: "Technical architecture & decisions",
      body: "The system is structured as an npm workspaces TypeScript monorepo sharing domain types and numeric/validation utilities across @inventory/web, @inventory/api, and @inventory/shared. Choosing SQLite with Prisma ORM paired with a unified Express.js server (serving both the API and compiled Vite React bundle on localhost:5000) eliminated external database administration entirely — the entire plant ERP can be copied to a new PC or USB drive and launched immediately. On the frontend, TanStack Query and TanStack Virtual keep heavy ledgers and tables responsive without flicker, while Zod, Helmet, Pino structured logging, and Vitest/Supertest tests keep the API hardened.",
    },
    {
      heading: "Engineering challenges & solutions",
      body: "Ensuring accounting and inventory accuracy under local SQLite concurrency — especially when recording BOM production batches, partial dispatches, and multi-line vouchers — required careful transaction boundaries, Decimal.js arithmetic, and database-level accounting triggers. To protect plant data against operator mistakes or machine failures, we engineered a single-PC lock file to prevent simultaneous multi-PC corruption and built a verified backup/restore workflow that snapshots the live database before restoring and automatically rolls back if post-restore integrity checks fail.",
    },
    {
      heading: "Result",
      body: "Delivered a complete, self-contained manufacturing and accounting ERP tailored for Citrus Paver Plant — replacing manual registers and spreadsheets with real-time visibility from raw material silos all the way to Trial Balance and Net Profit, with zero cloud dependency or IT overhead.",
    },
  ],
};

export default function CitrusPave() {
  return <CaseStudyLayout data={data} />;
}

import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "Citrus City Residencia",
  image: "/images/CitrusDashboard.webp",
  type: "Enterprise Real Estate ERP & Financial Management System",
  stack: [
    "React.js",
    "Node.js",
    "Express.js",
    "MySQL 8.0",
    "Tailwind CSS",
    "Cloudflare R2",
    "JWT Authentication",
    "jsPDF",
  ],
  live: "https://citrus-finance-portal-production-49a4.up.railway.app/login",
  heroTagline:
    "A full-scale property management ERP and double-entry financial accounting platform engineered for a premier real estate housing society — handling plot allotments, multi-year installment recovery, maker-checker transfers, and audit-governed accounting.",
  sections: [
    {
      heading: "The problem",
      body: "Modern real estate housing developments manage hundreds of acres subdivided into thousands of residential and commercial plots across multiple blocks. Operating these societies requires orchestrating complex, multi-year customer installment plans, tracking down payments and surcharges, executing legal ownership transfers, and maintaining strict double-entry financial accounting with bank reconciliation. Citrus City Residencia, a premier housing development project in Sargodha, previously relied on disconnected spreadsheets and manual physical registers. This led to data fragmentation, delayed payment reconciliations, lack of maker-checker governance on file transfers, and zero real-time visibility into overall project cash flows and plot availability. They required an enterprise-grade, desktop-first ERP platform to centralize and automate their entire operational and financial lifecycle.",
    },
    {
      heading: "My role",
      body: "I served as the lead full-stack software engineer on the project under Ashtech Digital Solutions. I was responsible for the end-to-end technical execution: architecting the normalized MySQL database schema, implementing transactional Express.js REST APIs with robust error handling, designing the responsive React.js frontend interface with Tailwind CSS, integrating Cloudflare R2 object storage for customer KYC documents, and implementing a client-side vector PDF generation engine for instant generation of payment plan certificates, receipts, and financial statements.",
    },
    {
      heading: "Key modules & features I built",
      points: [
        "Executive Dashboard: Real-time command-center displaying key performance indicators including total registrations, active customers, total receivables, collected funds formatted in PKR Crores/Millions, bank-wise deposit breakdowns, and live activity streams.",
        "Customer Registration & Plot Allotment: Complete workflow capturing customer identity, CNIC, contacts, nominee information, and plot specifications with auto-generated unique registration numbers (e.g., C248787001).",
        "Dynamic Installment Payment Plan Engine: Automatically computes multi-year installment schedules (monthly, quarterly, half-yearly) based on down payments, price configurations, and percentage/fixed discounts with custom rebate logic.",
        "Dual-Step Maker-Checker Transfer Management: Enforced strict governance for plot ownership transfers where staff draft transfer applications and designated authorities review, verify, and approve them before ownership mutations commit to the database.",
        "Financial Voucher & Double-Entry Accounting: Engineered a comprehensive accounting module supporting Cash Receipts, Bank Receipts, Journal Vouchers, automated installment reconciliation, deposit bank tracking, and immutable audit logs for cancellations and adjustments.",
        "Interactive Spatial Plot Map Registry: Geographical inventory visualization with color-coded plot statuses (Available, Booked, Reserved, Transferred), block and road boundary configurations, and high-speed batch Excel import for rapid catalog synchronization.",
        "KYC Document Management: Integrated Cloudflare R2 S3-compatible cloud storage with pre-signed upload handling for secure storage of buyer CNIC scans, applicant photographs, and payment deposit proofs.",
        "High-Speed Workstation Productivity: Implemented dedicated keyboard shortcuts (Alt+D for Dashboard, Alt+R for Registration, Alt+P for Payment Plan, Alt+E for Receipts, etc.) optimized for office data-entry operators.",
        "Reporting & Analytics Engine: Developed comprehensive reporting suites exportable to PDF and Excel, including block-wise summary reports, booking detail logs, customer ledger statements of accounts, and trial balances.",
      ],
    },
    {
      heading: "Technical architecture & decisions",
      body: "MySQL 8.0 with connection pooling was chosen as the persistence layer to enforce ACID transaction guarantees — critical during installment receipts, ledger updates, and plot status mutations where partial writes or race conditions would corrupt financial data. Express.js REST APIs with stateless JWT authentication and role-based access control (RBAC) ensure that sensitive financial edits and transfer approvals remain strictly restricted to authorized officers. On the frontend, React powered by Vite provides instantaneous desktop workstation performance, while Tailwind CSS allowed for a clean, dense enterprise UI layout. For media assets and document attachments, Cloudflare R2 was integrated via the AWS S3 SDK to eliminate egress bandwidth costs while providing enterprise-grade availability.",
    },
    {
      heading: "Engineering challenges & solutions",
      body: "A primary technical hurdle was preventing financial discrepancies and date-shift issues across multi-year recurring payment plans when handling partial payments, retrospective adjustments, or booking cancellations. I solved this by strictly segregating non-financial customer edits (contact info, address, nominee) from financial edits. Financial adjustments trigger automated validation routines that re-balance subsequent installment schedules while preserving existing verified receipts. Another challenge was generating complex, pixel-perfect, printable legal certificates and multi-page statements of accounts on low-spec office workstations without server bottlenecks; this was solved by engineering client-side PDF templates using jsPDF and jsPDF-AutoTable.",
    },
    {
      heading: "Result & business impact",
      body: "Citrus City Residencia ERP successfully eliminated paper registers and fragmented spreadsheets across the housing society's headquarters. The system now manages active plot registries, processes daily installment collections, enforces strict maker-checker accountability on transfers, and provides executive leadership with instantaneous insight into financial health and operational performance.",
    },
  ],
};

export default function CitrusCityResidencia() {
  return <CaseStudyLayout data={data} />;
}


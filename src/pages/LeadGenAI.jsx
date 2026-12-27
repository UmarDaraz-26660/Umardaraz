import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "LeadGen AI",
  image: "/images/leadgen2.webp",
  type: "Full Stack SaaS Platform · Final Year Project",
  stack: [
    "React 18",
    "TypeScript",
    "Node.js",
    "Express 5",
    "PostgreSQL (Aiven)",
    "Auth0",
    "Gmail API OAuth",
    "Stripe",
  ],
  live: "https://lead-gen-ai-fyp.vercel.app/",
  heroTagline:
    "A live, multi-tenant B2B lead generation and email outreach SaaS platform that takes a user from Google Maps scraping and email verification to Gmail API OAuth campaigns and unified activity analytics — built as my BSSE Final Year Project.",
  sections: [
    {
      heading: "The problem",
      body: "Small teams doing outbound lead generation typically stitch together several disconnected tools — a business scraper, a spreadsheet for email validation, a separate email sender, and manual reporting — with no unified view of what's working. LeadGen AI collapses that entire workflow into one multi-tenant SaaS platform: capture leads, validate addresses, launch paced outreach campaigns via Gmail OAuth, generate trending hashtags, and export grouped reports, with every user's data strictly isolated.",
    },
    {
      heading: "My role",
      body: "I was the primary full-stack contributor on the project, owning the architecture end-to-end — from the PostgreSQL schema, Express 5 REST API, credential encryption, and Gmail OAuth 2.0 integration through to the obsidian dark-mode React + TypeScript frontend and live production deployment on Vercel and Aiven PostgreSQL.",
    },
    {
      heading: "Key features I built",
      points: [
        "Multi-Tenant Auth0 Authentication: Persistent sessions with localStorage and refresh tokens, dynamic Vercel callback URIs, strict per-user data isolation, profile display-name settings, and a first-time Welcome onboarding dialog.",
        "Parallel Google Maps Lead Scraper: Powered by SerpAPI (google_maps) with parallel website crawling to extract business details, websites, and clean contact emails at scale.",
        "Upgraded Single & Bulk Email Validator: Syntax checking, DNS MX record verification, disposable-domain filtering, and CSV upload support for existing lead lists.",
        "Gmail API OAuth 2.0 Outreach & Email Sequences: Sends campaigns over HTTPS port 443 with encrypted OAuth tokens, gmail.send scope validation, anti-spam pacing (10s minimum delay, random jitter, batch caps), campaign date filters, and per-recipient delivery logs.",
        "Trending Hashtag Generator: Live hashtag suggestions powered by Google Trends with platform filters, automatic fallback, and search history.",
        "Unified Activity Reports & Grouped CSV Exports: Visual Recharts dashboards, a unified Activity Reports view, and an Export Data workspace with date-wise and search-wise grouping and CSV downloads.",
        "SaaS Billing & Compliance: Integrated Stripe Checkout and webhook handlers for subscriptions, plus dedicated Privacy Policy and Terms of Service pages with Google API disclosures.",
      ],
    },
    {
      heading: "Technical decisions",
      body: "Aiven-hosted PostgreSQL (with SSL connection handling) provided the relational integrity needed across leads, validation runs, email sequences, per-recipient logs, and per-user analytics. On the frontend, React 18, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, Recharts, and Three.js delivered a fast, responsive obsidian dark-mode SaaS interface across mobile, tablet, and desktop. Auth0 offloaded identity and token refresh management while backend encryption (crypto.js) secured stored OAuth credentials.",
    },
    {
      heading: "Challenges & solutions",
      body: "Two major production hurdles shaped the architecture. First, raw web scraping quickly triggered anti-bot blocks and rate limits — integrating Google SERP API with parallel backend website extraction solved reliability and speed. Second, deploying email outreach to cloud hosting exposed outbound SMTP port blocks (465/587) and spam-filter risks. I solved this by migrating campaign delivery to the Gmail API over HTTPS port 443 with strict OAuth gmail.send scope verification, encrypted token storage, and built-in anti-spam pacing (10s minimum intervals, random jitter, and batch limits).",
    },
    {
      heading: "Result",
      body: "LeadGen AI is live in production at lead-gen-ai-fyp.vercel.app with the full lead-capture-to-outreach workflow running end-to-end in a multi-tenant cloud environment. It shipped as my BSSE Final Year Design Challenge flagship deliverable and carried directly into a full-time engineering role at Soriic Pvt Ltd.",
    },
  ],
};

export default function LeadGenAI() {
  return <CaseStudyLayout data={data} />;
}

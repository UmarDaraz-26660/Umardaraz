import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "LeadGen AI",
  image: "/images/leadgen2.png",
  type: "Full Stack SaaS Platform · Final Year Design Challenge",
  stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Auth0", "SMTP"],
  live: null,
  heroTagline:
    "A multi-tenant SaaS platform that takes a user from raw company data to a delivered, tracked email campaign — built as the primary full-stack contributor on a final year design challenge.",
  sections: [
    {
      heading: "The problem",
      body: "Small teams doing outbound lead generation typically stitch together several disconnected tools — a scraper, a spreadsheet for validation, and a separate email sender — with no shared view of what's working. LeadGen AI was built to collapse that workflow into a single platform: capture leads, validate them, run campaigns, and see the results, all in one place, with each user's data kept fully isolated from every other user.",
    },
    {
      heading: "My role",
      body: "I was the primary full-stack contributor on the project, owning the system end-to-end — from database schema and API design through to the deployed application. I worked cross-functionally with designers and backend engineers to make sure the React frontend and the Express APIs stayed in sync as the feature set grew.",
    },
    {
      heading: "Key features I built",
      points: [
        "Auth0-based authentication with user-specific data isolation and role management, so every account's leads and campaigns stay walled off in a multi-tenant environment.",
        "Lead scraping and enrichment modules that pull company details, emails, websites, and contact information at scale.",
        "Bulk and single email validation with MX record verification and disposable-email detection, plus CSV upload support for teams with existing lead lists.",
        "Automated email campaign management with SMTP configuration, delivery tracking, and reporting dashboards.",
        "Per-user analytics dashboards summarizing leads, campaigns, validation runs, and data exports in one view.",
      ],
    },
    {
      heading: "Technical decisions",
      body: "PostgreSQL was the right fit here over a document store, since leads, validation runs, campaigns, and per-user analytics all have clear relational structure and needed to support reliable joins for the reporting dashboards. Auth0 handled authentication so the team could focus engineering time on the product's actual differentiators — scraping, validation, and campaign delivery — rather than reimplementing auth and session management.",
    },
    {
      heading: "Challenges",
      body: "The main challenge was lead scraping at scale. Raw web scraping quickly ran into anti-bot protections, IP bans, and rate limits when querying company information. To build a robust collection pipeline, I integrated the Google SERP API to reliably extract search engine results, allowing the platform to programmatically gather accurate business listings, websites, and contact endpoints without interruption.",
    },
    {
      heading: "Result",
      body: "LeadGen AI shipped as the team's Final Year Design Challenge deliverable, with the full lead-to-campaign workflow working end-to-end in a multi-tenant environment. It became the flagship project that carried directly into a full-time offer at Soriic Pvt Ltd.",
    },
  ],
};

export default function LeadGenAI() {
  return <CaseStudyLayout data={data} />;
}

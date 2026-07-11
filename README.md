# Umar Daraz — Portfolio

A single-page React portfolio with two dedicated case study pages, built with React + Vite + Tailwind CSS v4 + React Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy `dist/` to Vercel, Netlify, or any static host.

## What's inside

- `src/data/portfolio.js` — all your resume content lives here. Edit this file to update text anywhere on the site.
- `src/components/` — Hero, About, Experience, Projects, Skills, Contact, Nav, Footer, and the shared CaseStudyLayout.
- `src/pages/` — HomePage (the single-page scroll) plus `LeadGenAI.jsx` and `PizzaGharPOS.jsx` (full case studies at `/projects/leadgen-ai` and `/projects/pizzaghar-pos`).
- `public/Umar-Daraz-Resume.pdf` — powers the "Download Resume" button. Replace this file to update the download.
- `public/fonts/` — self-hosted font files (Space Grotesk, Inter, JetBrains Mono).

## Adding real screenshots

Every project card and case study page currently shows a placeholder box labeled "screenshot — [project name]". To add real screenshots:

1. Drop image files into `src/assets/images/`
2. In `ProjectCard.jsx` and `CaseStudyLayout.jsx`, replace the placeholder `<div>` block with an `<img src={...} />` tag
3. Recommended aspect ratio: 16:9 (matches the current placeholder sizing)

## Deploying

Recommended: Vercel or Netlify (both handle Vite + React Router out of the box). Remember to configure the SPA fallback (redirect all routes to `index.html`) so the case study routes work on refresh — both Vercel and Netlify do this automatically for Vite projects.

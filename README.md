<div align="center">

# Rohit Ramesh Ambre — Portfolio

**A modern, animated, fully responsive developer portfolio built with Next.js 15 and React 19.**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[Live Demo](https://rohitambre.dev) · [Report a Bug](../../issues) · [Request a Feature](../../issues)

</div>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Environment Variables](#environment-variables)
- [Contact](#contact)

---

## About

A personal portfolio for a Software Engineer specialising in **backend systems, REST APIs, cloud infrastructure and applied GenAI**.

The site is built as a single scrolling experience with a 3D particle hero, scroll-linked animations, a command palette, an AI assistant, dark/light theming and full SEO metadata. All content lives in typed data files, so updating the portfolio never requires touching component code.

## Features

- **3D animated hero** — WebGL particle field via React Three Fiber, lazy-loaded and disabled under `prefers-reduced-motion`
- **Scroll-driven motion** — parallax, staggered reveals and shared-layout transitions with Framer Motion
- **Command palette** — `⌘K` / `Ctrl+K` to jump to any section, project, or action
- **AI portfolio assistant** — chat widget that answers questions about skills, experience and projects
- **Dark / light theme** — system-aware, persisted, with zero flash on load
- **Fully responsive** — mobile-first, tested from 320px to ultrawide
- **SEO ready** — JSON-LD structured data, Open Graph images, sitemap, robots and web manifest
- **Accessible** — semantic landmarks, ARIA tab patterns, keyboard navigation and skip links
- **Content-driven** — every section rendered from typed data in `src/data/`
- **Security headers** — CSP-adjacent headers configured in `next.config.ts`

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, React Server Components) |
| Language | TypeScript 5 (strict mode) |
| UI | React 19, Tailwind CSS v4, Radix UI primitives |
| Animation | Framer Motion 12, GSAP |
| 3D | Three.js, React Three Fiber |
| Icons | Lucide React |
| Theming | next-themes |
| Command Menu | cmdk |
| Analytics | Vercel Analytics, Speed Insights |
| Hosting | Vercel |

> **Note:** Tailwind CSS v4 uses CSS-first configuration. There is no `tailwind.config.js` — all design tokens, utilities and keyframes are defined in `src/app/globals.css`.

## Getting Started

### Prerequisites

- **Node.js** 18.18 or later
- **npm** 9 or later

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/roxgg2/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimised production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript type checking without emitting |
| `node scripts/generate-resume-pdf.mjs` | Regenerate the resume PDF in `public/` |

## Project Structure

```
.
├── public/                     # Static assets
│   ├── projects/               # Project card images
│   ├── portrait.svg            # Profile image
│   └── rohit-ambre-resume.pdf  # Downloadable resume
├── scripts/
│   └── generate-resume-pdf.mjs # Resume PDF generator
├── src/
│   ├── app/
│   │   ├── api/chat/           # AI assistant route handler
│   │   ├── globals.css         # Tailwind v4 tokens, utilities, keyframes
│   │   ├── layout.tsx          # Root layout, fonts, providers
│   │   ├── page.tsx            # Homepage section composition
│   │   ├── manifest.ts         # Web app manifest
│   │   ├── opengraph-image.tsx # Dynamic OG image
│   │   ├── robots.ts           # robots.txt
│   │   └── sitemap.ts          # sitemap.xml
│   ├── components/
│   │   ├── chat/               # AI assistant widget
│   │   ├── layout/             # Navbar, footer, command menu
│   │   ├── motion/             # Reusable animation primitives
│   │   ├── sections/           # Hero, About, Skills, Experience, Projects, Contact
│   │   ├── three/              # WebGL hero canvas
│   │   └── ui/                 # Buttons, badges, cards
│   ├── data/                   # ← All editable content lives here
│   │   ├── site.ts             # Identity, socials, nav, hero stats
│   │   ├── skills.ts           # Technical skills by category
│   │   ├── experience.ts       # Work and education timeline
│   │   └── projects.ts         # Project cards and metrics
│   └── lib/                    # Utilities, SEO helpers
├── next.config.ts              # Next.js config and security headers
└── tsconfig.json
```

## Customization

All content is data-driven. Edit these four files to make the portfolio your own — no component changes needed.

### Identity and contact — `src/data/site.ts`

```ts
export const siteConfig = {
  name: "Your Name",
  role: "Software Engineer",
  headline: "Your headline",
  email: "you@example.com",
  location: "City, Country",
  resumeUrl: "/your-resume.pdf",
};
```

Also contains `socialLinks`, `navLinks`, `heroStats` and the typewriter phrases.

### Skills — `src/data/skills.ts`

```ts
{
  name: "FastAPI",
  category: "Backend",
  blurb: "High-performance async APIs with Pydantic validation.",
}
```

Categories are defined in the `skillCategories` array at the top of the file and drive the filter tabs.

### Experience — `src/data/experience.ts`

Each entry supports `role`, `company`, `location`, `period`, `type`, `responsibilities` and `achievements`.

### Projects — `src/data/projects.ts`

```ts
{
  title: "Project Name",
  tagline: "One-line summary",
  description: "Longer description shown on the card",
  stack: ["FastAPI", "Next.js", "Docker"],
  highlights: ["Key point one", "Key point two"],
  metrics: [{ label: "Accuracy", value: "92%" }],
  image: "/projects/your-image.svg",
}
```

### Replacing images

| Asset | Location | Notes |
| --- | --- | --- |
| Profile photo | `public/portrait.svg` | `.png`, `.jpg` and `.webp` also work — update the `src` in `hero.tsx` and `about.tsx` if you change the filename |
| Project images | `public/projects/` | Reference the new path in the `image` field in `src/data/projects.ts` |

### Replacing the resume

1. Save your resume as a PDF.
2. Drop it into `public/`.
3. Point `resumeUrl` in `src/data/site.ts` at the new filename.

## Deployment

Deploy free on the [Vercel](https://vercel.com) Hobby plan.

1. Push the repository to GitHub.
2. Sign in to Vercel with your GitHub account.
3. Click **Add New → Project** and import this repository.
4. Vercel auto-detects Next.js — no build configuration required.
5. Add the `NEXT_PUBLIC_SITE_URL` environment variable (see below).
6. Click **Deploy**.

Every push to `main` triggers an automatic redeploy. A custom domain can be connected later at no extra cost.

<details>
<summary>Other hosting options</summary>

- **Netlify** — works with the official Next.js runtime plugin
- **Cloudflare Pages** — supported via `@cloudflare/next-on-pages`
- **Self-hosted** — `npm run build && npm run start` behind a reverse proxy, or containerise with Docker

</details>

## Environment Variables

Create a `.env.local` file in the project root:

```bash
# Public site URL — used for SEO metadata, sitemap and Open Graph tags
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional — enables the OpenAI-backed portfolio assistant.
# Without it, the assistant falls back to built-in local answers.
OPENAI_API_KEY=sk-...
```

> Never commit `.env.local`. It is already covered by `.gitignore`.

## Contact

**Rohit Ramesh Ambre** — Software Engineer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/rohit-ambre-b0b518260/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/roxgg2)

---

<div align="center">

Built with Next.js and deployed on Vercel.

</div>

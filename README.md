
<h1 align="center">Ali Ayman — Full-Stack Developer</h1>

<p align="center">
  Personal portfolio of <strong>Ali Ayman</strong> (علي أيمن), a Full-Stack Developer from Egypt
  building products end to end — from pixel-perfect interfaces to robust backend systems.
</p>

<p align="center">
  <a href="https://3liaymn.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-3liaymn.vercel.app-2ea44f?style=for-the-badge" alt="Live demo" /></a>
  <img src="https://img.shields.io/badge/Framework-Next.js%2016-black?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/i18n-EN%20%7C%20AR-8e44ad?style=for-the-badge" alt="English and Arabic" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
</p>

---

## About

I'm a Full-Stack Developer who enjoys turning ideas into practical, well-crafted digital products. I care about clean, maintainable code, intuitive user experiences, and solving problems with thoughtful engineering — from architecture to deployment.

This site is my portfolio: a hand-crafted, paper-and-sketch styled single-page experience with an interactive skills orbit, a services sheet, selected projects with full case-study pages, and complete English/Arabic (LTR/RTL) support.

> علي أيمن — مطوّر Full-Stack يبني المنتجات من البداية إلى النهاية، من واجهات دقيقة في تفاصيلها إلى أنظمة خلفية متينة.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/hero-en.jpg" alt="Hero section (English)" width="420" /><br /><sub><b>Hero — English</b></sub></td>
    <td align="center"><img src="docs/screenshots/hero-ar.jpg" alt="Hero section (Arabic, RTL)" width="420" /><br /><sub><b>Hero — Arabic (RTL)</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/about-en.jpg" alt="About section" width="420" /><br /><sub><b>About</b></sub></td>
    <td align="center"><img src="docs/screenshots/skills-en.jpg" alt="Skills orbit board" width="420" /><br /><sub><b>Skills — interactive orbit</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/services-en.jpg" alt="Services section" width="420" /><br /><sub><b>Services</b></sub></td>
    <td align="center"><img src="docs/screenshots/work-en.jpg" alt="Selected projects" width="420" /><br /><sub><b>Selected Projects</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/connect-en.jpg" alt="Contact section" width="420" /><br /><sub><b>Connect</b></sub></td>
    <td align="center"><img src="docs/screenshots/project-ahl-elkhair.jpg" alt="Ahl Elkhair project page" width="420" /><br /><sub><b>Project page — Ahl Elkhair App</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/project-thanaweya.jpg" alt="Thanaweya Amma Results project page" width="420" /><br /><sub><b>Project page — Thanaweya Amma Results</b></sub></td>
    <td align="center"><img src="public/images/og/ali-ayman-og.jpg" alt="Social sharing card" width="420" /><br /><sub><b>Social sharing card (Open Graph)</b></sub></td>
  </tr>
</table>

## Features

- **Bilingual EN/AR** with full LTR/RTL switching, server-rendered per locale (`/en`, `/ar`), persisted in a `lang` cookie; root `/` redirects to the saved/default (Arabic) locale.
- **Hand-crafted paper aesthetic** — custom cursor trail, sketch borders/underlines, sticky-note ornaments, and an interactive tech-orbit skills board (hover a planet to read it out).
- **Full project case studies** — statically generated pages per project and locale with overview, tech stack, highlights, features, authentication/authorization, security, architecture, and gallery.
- **Ask AI entry point** in the navbar (chat experience in progress, with a friendly "coming soon" dialog for now).
- **SEO & AI discoverability, done properly:**
  - Per-locale metadata (`metadataBase`, title templates, descriptions) and per-route canonical + `hreflang` (EN/AR/`x-default`)
  - Open Graph/Twitter cards with a real, optimized personal photo (1200×630, ~61KB static asset)
  - Structured data (JSON-LD): `Person`, `ProfilePage`, `WebSite`, `CreativeWork`, `BreadcrumbList`
  - `sitemap.xml` with localized alternates, image entries, and real per-project `lastModified` dates (`updatedAt`)
  - `robots.txt` explicitly allowing search and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, Meta, …)
  - `/llms.txt` machine-readable site summary, auto-generated from the same content data
  - Google Search Console ownership verification meta tag
- **Performance-conscious:** SSG for all pages, `next/image` everywhere with responsive `sizes`, static sitemap/robots/llms routes, and fonts loaded per language (Arabic display fonts only download on the Arabic locale).

## Selected Projects

| Project | Description | Links |
| --- | --- | --- |
| **Ahl Elkhair App** | Full-stack charity management platform with Google OAuth, role-based access control (RBAC), account-activation workflows, and PostgreSQL Row-Level Security. Built with React, TypeScript, and Supabase. | [Case study](https://3liaymn.vercel.app/en/project/ahl-elkhair-app) · [GitHub](https://github.com/Dev3li/Ahl-Elkhair-App) |
| **Thanaweya Amma Results** | Full-stack web app for checking Egyptian General Secondary Education results by seat number — React 19 + TypeScript frontend, Express/Prisma/PostgreSQL (Neon) API, rate limiting and Zod validation, Arabic RTL UI. | [Case study](https://3liaymn.vercel.app/en/project/thanaweya-amma-results) · [Live demo](https://natigtakth3.vercel.app/) · [GitHub](https://github.com/Dev3li/natiga) |

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router, SSG), React 19, JavaScript (JSX) |
| Styling | Tailwind CSS v4, CSS custom theme in `src/app/globals.css` |
| i18n | i18next + react-i18next, custom server/client instances, cookie-persisted locale |
| Fonts | Plus Jakarta Sans Variable, Caveat Variable, Cairo Variable (self-hosted) · Marhey + Aref Ruqaa for the Arabic hero name (build-time self-hosted, Arabic locale only) |
| Analytics | Vercel Analytics |
| Deployment | Vercel |

## Routes

| Route | Description |
| --- | --- |
| `/` | Redirects to the saved locale (default: `/ar`) |
| `/en`, `/ar` | Localized home page (Hero, About, Skills, Services, Work, Connect) |
| `/{locale}/project/{slug}` | Project case-study page (statically generated for every locale × project) |
| `/sitemap.xml` | Localized sitemap with image entries and real `lastModified` dates |
| `/robots.txt` | Crawl rules for search engines and AI crawlers + sitemap reference |
| `/llms.txt` | Machine-readable summary for AI assistants |

## Getting Started

**Prerequisites:** Node.js 20.9+ and pnpm (or npm).

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev          # http://localhost:3000

# Production build + run
pnpm build
pnpm start
```

With npm, replace `pnpm` with `npm` (`npm install`, `npm run dev`, …).

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL used for metadata/sitemap/robots. Defaults to `https://3liaymn.vercel.app`. Set this when attaching a custom domain. |

## Editing Content

All copy lives in **`src/locales/en.json`** and **`src/locales/ar.json`** — one source of truth for both languages: meta text, hero, about, skills, services, projects, and socials. The UI renders from these files on the server, so the site stays in sync automatically.

When you update a project, bump its `updatedAt` date (ISO `YYYY-MM-DD`) in both locale files — it flows into the sitemap `lastModified` and the project's `dateModified` structured data.

## Project Structure

```
src/
  app/
    (root)/                 # "/" locale redirect (+ its root layout)
    (localized)/[locale]/   # html layout, home, project/[slug], 404
    llms.txt/route.js       # generated AI-readable site summary
    robots.js               # robots.txt (search + AI crawlers)
    sitemap.js              # localized sitemap with images + dates
  components/               # Navbar, Footer, CursorTrail, JsonLd, SketchImage, ...
  lib/
    seo.js                  # SITE_URL, alternates, project data, JSON-LD builders
    i18n/                   # locale config + server translation helper
  locales/                  # en.json / ar.json — all site content
  sections/                 # Hero, About, Skills, Services, Work, Connect
  views/                    # ProjectDetail case-study composition, Chat
public/
  images/og/                # optimized social/profile photo (1200×630)
  images/projects/          # project screenshots
docs/screenshots/           # screenshots used in this README
```

## Deployment (Vercel)

1. Push the repository to GitHub.
2. In Vercel: **Add New → Project** and import the repository — Vercel detects Next.js automatically, no settings changes needed.
3. Deploy. If you attach a custom domain later, set `NEXT_PUBLIC_SITE_URL` accordingly.

## Contact

| Channel | Link |
| --- | --- |
| GitHub | [github.com/Dev3li](https://github.com/Dev3li) |
| LinkedIn | [linkedin.com/in/ali-ayman-359262409](https://www.linkedin.com/in/ali-ayman-359262409/) |
| Facebook | [facebook.com/Alidev.code](https://www.facebook.com/Alidev.code/) |
| Email | [aliayman.code@gmail.com](mailto:aliayman.code@gmail.com) |
| WhatsApp | [wa.me/201013795711](https://wa.me/201013795711) |

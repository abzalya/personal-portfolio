# Personal Portfolio Website — Abzal Amirbay

## Project Overview
Personal portfolio combining photography and coding in one site. Minimal, clean, black & white design inspired by Squarespace. See `Personal Website.pdf` for the original spec and screenshots.

## Tech Stack
- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **CSS Modules** (co-located `.module.css` per component/page)
- **MDX** via `next-mdx-remote/rsc` + `gray-matter` for content
- No Tailwind, no external CSS framework, no icon libraries

## Site Routes
```
/                              → Split-screen landing (Photography | Code)
/photography                   → Hero + gallery grid
/photography/projects          → 2-column project thumbnails
/photography/projects/[slug]   → Project detail (hero, gallery, prev/next)
/photography/blog              → Blog listing
/photography/blog/[slug]       → Blog post (MDX rendered)
/photography/contact           → Email + Instagram
/coding                        → Full CV page
```

## Key Directories
- `content/photography/projects/*.mdx` — photography project data (frontmatter + optional body)
- `content/blog/*.mdx` — blog posts
- `content/coding/cv.json` — CV structured data
- `public/images/photography/` — all photography images (hero, gallery, project folders)
- `src/lib/content.ts` — content reading utilities (getProjects, getBlogPosts, getCvData, etc.)
- `src/lib/types.ts` — TypeScript interfaces (Project, BlogPost, CvData)
- `src/components/` — reusable components (PhotographyNav, Footer, ImageGrid, ProjectCard, ProjectNav, BlogPostCard, InstagramIcon)

## Content System
- **Projects**: one `.mdx` file per project in `content/photography/projects/`. Filename = URL slug. Frontmatter has title, description, thumbnail, heroImage, images array, order.
- **Blog**: one `.mdx` file per post in `content/blog/`. Filename = URL slug. Frontmatter has title, date, excerpt.
- **CV**: single JSON file at `content/coding/cv.json` with experience, education, skills, projects arrays.
- **Gallery images** on photography home are hardcoded in `src/app/photography/page.tsx`.

## Architecture Decisions
- All pages are server components (no "use client" needed)
- `photography/layout.tsx` wraps all /photography/* routes with nav + footer
- `coding/page.tsx` has its own inline header (links back to / and /photography)
- Instagram links are placeholder `href="#"` in three places: PhotographyNav, Footer, contact page
- Placeholder images generated with Pillow — swap with real photos

## Commands
```
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run start     # Start production server
```

## Style
- Design: minimal, generous whitespace, black & white, Helvetica
- CSS variables defined in `src/app/globals.css` (:root block)
- No gradients, no animations beyond subtle hover transitions
- Responsive: grids collapse to 1-column at 768px, landing page stacks vertically

# Personal website

`GUIDE.txt` explains how to add projects, posts, images and CV entries. Update it when a route, component or content field changes.

## Commands
- `npm run dev`: dev server on http://localhost:3000
- `npx tsc --noEmit`: type check, the only quick check. There is no linter and there are no tests.
- `npm run build`: production build. Run it before publishing, because it also renders every page.

## Commits
- Never put a whole job in one big commit. Make one commit for each step that stands on its own.

## Gotchas
- Every page is rendered at build time from the files in `content/`. On a production server, a content edit shows only after a new build.
- `src/lib/content.ts` reads files with `fs`, so only server components can use it. There are no client components yet.
- Frontmatter and `cv.json` are cast to types, not checked. A missing `thumbnail` or `heroImage` passes the type check and shows up only on the page.
- The gallery on `/photography` is a list in `src/app/photography/page.tsx`, not in `content/`.
- `globals.css` removes list bullets, link colours and underlines everywhere. New text styles have to add them back.

## Design decisions
From the original spec (`Personal Website.pdf`):
- Black and white, Helvetica, no gradients.
- Gallery grids have 3 columns, the projects page has 2.

From the first version:
- CSS Modules only, one file next to each page or component. No Tailwind, CSS framework or icon library. The one icon is an inline SVG.
- Colours come from the variables in `globals.css`, never from a value in a page or component. Nearly all spacing does too.
- Plenty of white space. The only motion is a small transition on hover.
- One breakpoint, 768px. Below it, grids become one column and the landing page stacks.

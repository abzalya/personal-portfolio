# Personal website

`README.md` is the user's short guide, and `GUIDE.txt` has every field. Update both when a route, component or content field changes.

## Commands
- `npm run dev`: dev server on http://localhost:3000
- `npx tsc --noEmit`: type check, the only quick check. There is no linter and there are no tests.
- `npm run build`: production build. Run it before publishing, because it also renders every page.

## Gotchas
- Every page is rendered at build time from the files in `content/`. On a production server, a content edit shows only after a new build.
- `src/lib/content.ts` reads files with `fs`, so only server components can use it. The client components are `TabbedPanel` and the parts in `components/Photographs`.
- Frontmatter is cast to types, not checked. A missing `thumbnail` or `heroImage` passes the type check and shows up only on the page.
- The photo projects and the blog are hidden on purpose: `show` in `content/site.json`. Turn them on only when the user asks.
- The photographs on `/photographs` are a list in `content/photographs.json`. The photo projects at `/photography/projects` are `.mdx` files.
- `globals.css` is an unchanged copy of `assets/identity.css` from the skill `abzal-identity`. Put additions in `site.css`.

## Design decisions
The design is the skill `abzal-identity`. Its specs for Home, Photographs and CV decide what is on those pages. It replaces the old spec in `Personal Website.pdf`.
- Use the class names of the identity as they are. No CSS Modules, no Tailwind, no CSS framework, no icon library, no font package.
- Colours and spacing come from the variables in `globals.css`, never from a value in a page or component.
- Nothing moves. The breakpoint is 620px.
- CV facts come only from the page "CV bank" in Notion.

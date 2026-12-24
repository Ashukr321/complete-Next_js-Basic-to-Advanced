![Logo](https://i.pinimg.com/originals/4a/2b/e7/4a2be73b1e2efb44355436c40bf496dd.png)
# Complete Next Js Basic To Advanced 🚀 🔥

Next.js 15 study notes, from the first page to deployment, with a website to read them. Each note explains one topic with code, interview questions with answers and a practice use case.

**Start here:** [all notes and the core path](notes/README.md)

## Topics

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="notes/diagrams/mind-map-dark.svg">
  <img src="notes/diagrams/mind-map-light.svg" alt="Mind map of all sections; the table below links to each one" width="960">
</picture>

| # | Section | Notes |
|---|---|---|
| 1 | [Setup and project basics](notes/01-setup-and-project-basics/README.md) | 1–4 |
| 2 | [Routing fundamentals](notes/02-routing-fundamentals/README.md) | 5–13 |
| 3 | [Layouts and metadata](notes/03-layouts-and-metadata/README.md) | 14–18 |
| 4 | [Navigation](notes/04-navigation/README.md) | 19–22 |
| 5 | [Special files: templates, loading, errors](notes/05-special-files/README.md) | 23–29 |
| 6 | [Advanced routing](notes/06-advanced-routing/README.md) | 30–34 |
| 7 | [Route handlers and middleware](notes/07-route-handlers-and-middleware/README.md) | 35–46 |
| 8 | [Rendering: the most important section](notes/08-rendering/README.md) | 47–58 |
| 9 | [Server and client composition](notes/09-server-and-client-composition/README.md) | 59–65 |
| 10 | [Data fetching](notes/10-data-fetching/README.md) | 66–72 |
| 11 | [Server Actions and forms](notes/11-server-actions-and-forms/README.md) | 73–82 |
| 12 | [Authentication with Clerk](notes/12-authentication-with-clerk/README.md) | 83–91 |
| 13 | [Deployment](notes/13-deployment/README.md) | 92 |
| 14 | [Next.js versions and features](notes/14-nextjs-versions/README.md) | 93–100 (extra) |
| 15 | [Go in Next.js](notes/15-go-in-nextjs/README.md) | 101–105 (extra) |

## Run the website 🧑‍💻

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Ashukr321/complete-Next_js-Basic-to-Advanced.git
cd complete-Next_js-Basic-to-Advanced/website
npm install
npm run dev
```

Open http://localhost:3000. The site has search, dark and light themes, and page zoom. For tests, Docker and Vercel, see the [website README](website/README.md).

## Files and folders

| Path | What it holds |
|---|---|
| [`notes/`](notes/README.md) | 105 notes in 15 numbered folders, each folder with its own index |
| [`notes/diagrams/`](notes/diagrams) | Light and dark SVG of each diagram, and Archify's licence files |
| [`diagrams/`](diagrams) | Text source of 10 flow diagrams and the mind map |
| [`diagrams/build.mjs`](diagrams/build.mjs) | Turns those sources into the SVGs |
| [`website/src/app/`](website/src/app) | Pages, layouts, error pages, sitemap and the route that serves note images |
| [`website/src/components/`](website/src/components) | Navbar, sidebar, search, theme toggle, page zoom and Markdown |
| [`website/src/lib/`](website/src/lib) | Reads the notes and holds the site settings |
| [`website/src/tests/unit/`](website/src/tests/unit) | Tests for the notes, diagrams and page zoom |
| [`website/public/`](website/public) | App icons and the offline service worker |
| [`website/Dockerfile`](website/Dockerfile), [`docker-compose.yml`](website/docker-compose.yml) | Run the site in Docker |

## What changed (December 2026)

| Change | Files or folders | Details |
|---|---|---|
| Added | `notes/` | Notes for all 92 lectures, plus section 14 on Next.js versions and section 15 on Go in Next.js |
| Added | `website/` | Next.js 16 site with search, themes, offline support and page zoom |
| Added | `diagrams/`, `notes/diagrams/` | Flow diagrams and a clickable mind map |
| Updated | `README.md` | Rewritten for the new structure |
| Removed | `chapter1/` to `chapter7/` | Old practice projects, replaced by the notes |
| Removed | `cookies/`, `myapp1/`, `rendering1/`, `renderingdemo/`, `routehandler/`, `routehandlerdemo/`, `shadcnapp/` | Old practice projects, replaced by the notes |
| Removed | `.gitignore` in the root | `website/` has its own |

The removed files are still in the Git history.

## Author

- [@Ashutosh kumar](https://github.com/Ashukr321)
## 🔗 Links
[![portfolio](https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white)](https://modern-portfolio-phi-rouge.vercel.app/)
[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ashutosh-kumar-7ba1a6211/)
[![instagram](https://img.shields.io/badge/instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/ashukr321/)


## Acknowledgements

 * Ashutosh kumar  for creating and maintaining this repository.
 * Diagrams are made with [Archify](https://github.com/tt-a1i/archify) (Apache-2.0).

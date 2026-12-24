# Next.js 15 Notes website

Turns the markdown in `../notes` into a docs site. Notes are read at build time, so edit the `.md` files and rebuild.

```bash
npm install
npm run dev
```

| Command                     | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| `npm run build`             | Production build                                |
| `npm start`                 | Serve that build                                |
| `npm run test:unit`         | Check the content loader against the real notes |
| `docker compose up --build` | Build and run in Docker                         |

**Diagrams:** edit `../diagrams/*.txt`, clone [Archify](https://github.com/tt-a1i/archify) outside this repo, then run `node ../diagrams/build.mjs <clone>`. If a flow's width changes, update `width` in its note.

**Vercel:** import the repo, set Root Directory to `website`, keep "Include source files outside of the Root Directory" on, and set `NEXT_PUBLIC_APP_URL`.

**Other notes folder:** set `CONTENT_DIR` when building.

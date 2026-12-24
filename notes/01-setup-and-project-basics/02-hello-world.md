# 2. Hello World

**Priority:** Next · **Video:** [3:12](https://www.youtube.com/watch?v=xiSuX0f1mEI)

> **Remember:** Run `npx create-next-app@latest`, then `npm run dev`; the home page is `app/page.tsx`.

## What is it?

The smallest working Next.js app: one component, exported as default from `app/page.tsx`, shown at `/`.

## How it works

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

```tsx
// src/app/page.tsx
export default function Home() {
  return <h1>Hello World</h1>;
}
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server with instant refresh |
| `npm run build` | Optimised production build |
| `npm start` | Serves that build; run `build` first |

**Watch out:** the page component must be a **default export**, or Next.js reports an error.

## Interview questions

**Q1. What is the difference between `next dev`, `next build` and `next start`?**

`dev` compiles on demand with hot reload, `build` creates the optimised output and pre-renders static pages, and `start` serves that output.

**Q2. Why should you not measure performance in dev mode?**

Dev renders pages on each request, skips optimisations and does not prefetch links, so it is slower and hides static or cached behaviour.

**Q3. Which file renders the `/` route?**

`app/page.tsx`, wrapped by `app/layout.tsx`.

**Q4. What does Fast Refresh do?**

It applies your edit in the browser without a full reload and keeps component state when possible.

## Practice use case

**Starting a client project.** Scaffold it, deploy the empty app on day one, and every later change is tested in a real environment.

**Try it:** create an app, replace the home page with your name, then run a production build and open it with `npm start`.

---

[← Introduction](../01-setup-and-project-basics/01-introduction.md) · [Section](README.md) · [Project Structure →](../01-setup-and-project-basics/03-project-structure.md)

# 3. Project Structure

**Priority:** Next · **Video:** [4:19](https://www.youtube.com/watch?v=L0g87N0piT0)

> **Remember:** `app/` holds routes, `public/` holds static files, and `layout.tsx` wraps `page.tsx`.

## What is it?

The files and folders that `create-next-app` generates, and the job of each.

## How it works

```text
my-app/
├─ public/            static files, served from /
├─ src/app/
│  ├─ layout.tsx      root layout: <html>, <body>, shared UI
│  ├─ page.tsx        the / route
│  └─ globals.css     global styles
├─ next.config.ts     Next.js settings
├─ package.json       scripts and dependencies
├─ tsconfig.json      TypeScript settings and the @/ alias
├─ .next/             generated output, never commit
└─ node_modules/      installed packages, never commit
```

When you open `/`, Next.js renders `layout.tsx` and passes `page.tsx` into it as `children`.

A file at `public/logo.png` is available at `/logo.png`; do not write `/public` in the URL.

## Interview questions

**Q1. What is the role of `layout.tsx` compared with `page.tsx`?**

The layout is the shared shell and receives `children`. The page is the unique content of one URL.

**Q2. Where do static assets go, and how do you reference them?**

In `public/`, referenced from the root: `/logo.png`.

**Q3. What is the `.next` folder?**

Generated build output and cache. It is safe to delete, is recreated on the next run, and belongs in `.gitignore`.

**Q4. Is the `src` folder required?**

No. It is an optional way to separate app code from config files.

**Q5. Why commit `package-lock.json` but not `node_modules`?**

The lock file pins exact versions so every machine installs the same tree; `node_modules` is large and can be recreated from it.

## Practice use case

**Joining an existing codebase.** Knowing the structure lets you find any screen: read the URL, follow the same folders in `app/`, open `page.tsx`.

**Try it:** put an image in `public/`, show it on the home page, and explain each root file aloud without notes.

---

[← Hello World](../01-setup-and-project-basics/02-hello-world.md) · [Section](README.md) · [Before We Start →](../01-setup-and-project-basics/04-before-we-start.md)

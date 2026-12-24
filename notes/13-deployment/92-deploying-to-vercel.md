# 92. Deploying Next.js Apps to Vercel

**Priority:** Next · **Video:** [2:44](https://www.youtube.com/watch?v=eJBQqzXmTeM)

> **Remember:** Push to GitHub, import in Vercel, add env variables; later pushes redeploy.

## What is it?

Making the app available on the internet. Vercel is the company behind Next.js and its platform supports the features without configuration.

## How it works

1. Run `npm run build` locally and fix all errors.
2. Push the code to GitHub.
3. In Vercel choose **Add New → Project** and import the repository.
4. Add the environment variables from `.env.local`.
5. Deploy and open the URL.

| Event | Result |
|---|---|
| Push to `main` | New production deployment |
| Push to another branch or a pull request | Preview deployment with its own URL |
| A bad release | Roll back to an earlier deployment |

**Checklist before going live**
- [ ] The production build passes
- [ ] Environment variables are set for Production and Preview
- [ ] No secret has the `NEXT_PUBLIC_` prefix
- [ ] Production keys are used for auth and payments
- [ ] The database accepts connections from the host and migrations have run

**Watch out:** `NEXT_PUBLIC_` values are inserted **at build time**. After changing one, you must redeploy.

**Other hosts:** `next start` on any Node.js server, a Docker image with `output: "standalone"`, or a static export with `output: "export"`, which has no server features.

## Interview questions

**Q1. How do you deploy a Next.js app to Vercel?**

Connect the Git repository, set the environment variables and deploy; each push then deploys automatically.

**Q2. What is a preview deployment?**

A separate live URL for each branch or pull request, for review before merging.

**Q3. It works locally but fails in production. What do you check?**

Missing environment variables, letter case in file names (Linux is case-sensitive), build-time data fetching, database access and the server logs.

**Q4. Can Next.js run without Vercel?**

Yes, on a Node.js server or in Docker. With several instances you must provide a shared cache yourself.

**Q5. What do you lose with a static export?**

Everything that needs a server: Server Actions, middleware, dynamic rendering, ISR and default image optimisation.

## Practice use case

**Portfolio for job applications.** A live link next to the GitHub repository lets an interviewer try your project directly.

**Try it:** deploy the practice app, open it on your phone, then push a small change and watch it update.

---

[← Customizing Clerk Components](../12-authentication-with-clerk/91-customizing-clerk-components.md) · [Section](README.md) · [Next.js Version History →](../14-nextjs-versions/93-version-history.md)

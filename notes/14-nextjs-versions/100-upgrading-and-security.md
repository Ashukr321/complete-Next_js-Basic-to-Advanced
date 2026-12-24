# 100. Upgrading and Security Updates

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/support-policy)

> **Remember:** Upgrade one major at a time with codemods, and install security patches quickly.

## What is it?

How to move between versions safely, and why staying on an old patch is a real risk.

## How it works

**Upgrade steps**
1. Create a branch and make sure the tests and build pass.
2. Read the upgrade guide of the target version.
3. Run the codemod:

```bash
npx @next/codemod@canary upgrade latest
```

4. Fix what remains, then build and test.
5. Check a preview deployment before you merge.

**Checklist from 15 to 16**
- [ ] Node.js 20.9 or newer
- [ ] Await every `params`, `searchParams`, `cookies()` and `headers()`
- [ ] `middleware.ts` renamed to `proxy.ts`
- [ ] `default.tsx` in every parallel slot
- [ ] `next lint` replaced by ESLint
- [ ] Second argument in `revalidateTag`
- [ ] Custom webpack settings moved to Turbopack

**Serious security problems to know**

| When | Problem | Fixed in |
|---|---|---|
| March 2025 | CVE-2025-29927: middleware could be skipped | 14.2.25, 15.2.3 |
| December 2025 | CVE-2025-66478 ("React2Shell"): remote code execution through Server Components | 15.0.5, 15.1.9, 15.2.6, 15.3.6, 15.4.8, 15.5.7, 16.0.7 |
| September 2026 | Remote code execution in `ImageResponse` on Node.js, 16.2.0 and later | 16.3.6 |
| October 2026 | Remote code execution in some `"use cache"` functions and in SVG image optimisation | 15.5.28, 16.4.1 |
| December 2026 | Several high-severity problems, such as denial of service | 15.5.31, 16.5.2 |

**The rule:** use the newest patch of a supported major. A patch such as 16.5.2 → 16.5.3 should not need code changes.

## Interview questions

**Q1. How do you upgrade a large Next.js app?**

One major at a time, in a branch, with codemods, the official guide, automated tests and a preview deployment.

**Q2. What is a codemod?**

A script that rewrites source code automatically, for example adding `await` before `params`.

**Q3. What was React2Shell?**

A critical flaw from December 2025 that let attackers run code on servers using React Server Components. The fix was to upgrade, and the team advised changing secrets.

**Q4. What did CVE-2025-29927 teach about authentication?**

Do not rely on middleware alone. Check permission again where data is read or changed.

**Q5. How do you learn about vulnerabilities in your project?**

`npm audit`, automated dependency pull requests, and the security posts on the Next.js blog.

## Practice use case

**Maintaining a client website.** A monthly routine: run `npm audit`, install the newest patch, build, check the preview and deploy. When a critical advisory appears, do it the same day.

**Try it:** run `npm view next version` and `npm ls next` in your project and compare the results.

---

[← Latest Features: 16.3 to 16.5 and Next.js 17](99-latest-features.md) · [Section](README.md) · [Go Support in Next.js →](../15-go-in-nextjs/101-go-support.md)

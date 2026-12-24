# 96. Next.js 15 Features

**Priority:** Core · **Source:** [Next.js](https://nextjs.org/blog/next-15)

> **Remember:** Request APIs became async, caching became opt-in, and React 19 arrived.

## What is it?

The version taught in this course (October 2024). Two breaking changes matter most: **await request data** and **choose caching yourself**.

## How it works

**1. Async request APIs**

```tsx
// Version 14
const { id } = params;
const theme = cookies().get("theme");

// Version 15
const { id } = await params;
const theme = (await cookies()).get("theme");
```

This covers `params`, `searchParams`, `cookies()`, `headers()` and `draftMode()`. A codemod does most of the work:

```bash
npx @next/codemod@canary next-async-request-api .
```

**2. Caching off by default**

| | 14 | 15 |
|---|---|---|
| `fetch()` | Cached | Not cached |
| GET Route Handler | Cached | Not cached |
| Client router cache for pages | Cached | Not cached |

**3. Features by release**

| Version | Added |
|---|---|
| 15.0 | Turbopack for dev **stable**, `<Form>`, `next.config.ts`, `instrumentation.js` stable |
| 15.1 | React 19 stable, `after()` stable, experimental `forbidden()` and `unauthorized()` |
| 15.2 | New error overlay, streaming metadata, experimental View Transitions |
| 15.3 | Turbopack builds (alpha), `useLinkStatus`, `onNavigate` |
| 15.4 | Turbopack builds pass all integration tests |
| 15.5 | Turbopack builds (beta), Node.js middleware **stable**, typed routes **stable**, `next lint` deprecated |

**`after()`** runs work once the response has been sent, so the user does not wait:

```ts
import { after } from "next/server";

export async function POST(request: Request) {
  const order = await createOrder(await request.json());
  after(() => sendConfirmationEmail(order));
  return Response.json(order, { status: 201 });
}
```

## Interview questions

**Q1. What are the biggest breaking changes in version 15?**

Request APIs are async, and `fetch`, GET Route Handlers and the client router cache are no longer cached by default.

**Q2. Why did the team change the caching defaults?**

Implicit caching surprised developers with old data. Opt-in caching is easier to understand.

**Q3. What does `after()` do?**

It schedules work, such as logging or email, to run after the response is finished.

**Q4. Which React version does version 15 use?**

React 19: a release candidate in 15.0 and stable from 15.1. The Pages Router can also use React 18.

**Q5. What is the advantage of `next.config.ts`?**

Type checking and autocomplete for configuration.

## Practice use case

**Checkout API.** Create the order, answer immediately and send the email with `after()`.

**Try it:** take a version 14 snippet with `params` and `cookies()`, and convert it by hand before running the codemod.

---

[← Next.js 14 Features](95-nextjs-14.md) · [Section](README.md) · [Next.js 16 Features →](97-nextjs-16.md)

# 84. Clerk Setup

**Priority:** Skim · **Video:** [2:59](https://www.youtube.com/watch?v=GXIjfcYeDog)

> **Remember:** Add keys to the env file, add Clerk middleware, and put `<ClerkProvider>` in the root layout.

## What is it?

Connecting Clerk, a hosted authentication service, to your app.

## How it works

```bash
npm install @clerk/nextjs
```

```bash
# .env.local, never commit this file
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

```ts
// src/middleware.ts (src/proxy.ts in Next.js 16)
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // copy the current matcher from Clerk's quickstart; this is a simple version
    "/((?!_next|.*\\..*).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
```

```tsx
// app/layout.tsx
import { ClerkProvider } from "@clerk/nextjs";

<html lang="en">
  <body>
    <ClerkProvider>{children}</ClerkProvider>
  </body>
</html>
```

**Changed since the course:** the video may show `<ClerkProvider>` around `<html>`. Current Clerk versions require it **inside** `<body>`.

## Interview questions

**Q1. What does each part of the setup do?**

The keys identify your Clerk app, the middleware reads the session on each request, and the provider gives it to client components.

**Q2. Which key may appear in the browser?**

Only the publishable key, which has the `NEXT_PUBLIC_` prefix. The secret key must stay on the server.

**Q3. A secret key was committed to GitHub. What do you do?**

Rotate it immediately. Deleting the commit is not enough, since it may already be copied.

## Practice use case

**Starting a SaaS product.** Working sign-up with Google login on the first day instead of weeks.

**Try it:** set up Clerk in your practice app and confirm that `.env.local` is in `.gitignore`.

---

[← Authentication](../12-authentication-with-clerk/83-authentication.md) · [Section](README.md) · [Sign in and Sign out →](../12-authentication-with-clerk/85-sign-in-and-sign-out.md)

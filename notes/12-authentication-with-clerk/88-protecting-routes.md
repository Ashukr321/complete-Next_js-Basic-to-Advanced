# 88. Protecting Routes

**Priority:** Core · **Video:** [3:59](https://www.youtube.com/watch?v=O4LhNvL5N28)

> **Remember:** Match protected routes in middleware, and also check again where data is read or changed.

## What is it?

Stopping users who are not signed in from reaching private pages, data and actions. Use **several layers**.

## How it works

| Layer | Purpose |
|---|---|
| Middleware | Early redirect, better experience |
| Page | Blocks rendering |
| Data function and Server Action | The real security |

**Middleware, as in the course:**

```ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtected = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (isProtected(request)) await auth.protect();
});
```

**Changed since the course:** Clerk has deprecated `createRouteMatcher()` and recommends checking as close to the resource as possible.

**Page:**

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  await auth.protect(); // redirects guests to sign-in
  return <h1>Dashboard</h1>;
}
```

**Data and actions:**

```ts
"use server";
import { auth } from "@clerk/nextjs/server";

export async function deleteNote(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Not signed in");
  await db.note.deleteMany({ where: { id, ownerId: userId } });
}
```

The last function checks two things: that someone is signed in, and that the record is **theirs**.

## Interview questions

**Q1. How do you protect a route in Next.js?**

An early check in middleware, a check in the page, and always a check where data is read or changed.

**Q2. Why is middleware alone not enough?**

A wrong matcher can leave paths open, Server Actions are separate entry points, and CVE-2025-29927 showed that it could be bypassed.

**Q3. Is a check in the layout enough?**

No. Layouts do not re-run on client navigation between their pages.

**Q4. The user is signed in and opens another user's invoice by changing the id. Which check is missing?**

The ownership check, which is authorization. The flaw is called IDOR.

**Q5. What is defence in depth?**

Several independent layers, so that one mistake does not expose data.

## Practice use case

**Customer portal.** Guests are sent to sign-in, customers see only their own invoices, and each download endpoint repeats the check.

**Try it:** protect `/dashboard`, then call its action or API as a guest and confirm that it is refused.

---

[← Conditional UI Rendering](../12-authentication-with-clerk/87-conditional-ui-rendering.md) · [Section](README.md) · [Read Session and User Data →](../12-authentication-with-clerk/89-read-session-and-user-data.md)

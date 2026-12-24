# 89. Read Session and User Data

**Priority:** Next · **Video:** [5:04](https://www.youtube.com/watch?v=lUqOhq3YxnQ)

> **Remember:** Server: `await auth()`, `await currentUser()`. Client: `useAuth()`, `useUser()`.

## What is it?

Getting the current user in your own code, for example to load their data or greet them.

## How it works

```tsx
// Server Component
import { auth, currentUser } from "@clerk/nextjs/server";

export default async function Page() {
  const { userId } = await auth();
  if (!userId) return <p>Please sign in.</p>;

  const user = await currentUser();
  return <h1>Hello {user?.firstName}</h1>;
}
```

```tsx
// Client Component
"use client";
import { useUser } from "@clerk/nextjs";

export function Greeting() {
  const { isLoaded, isSignedIn, user } = useUser();
  if (!isLoaded) return <p>Loading…</p>;
  if (!isSignedIn) return <p>Please sign in.</p>;
  return <p>Hello {user.firstName}</p>;
}
```

| | Returns | Cost |
|---|---|---|
| `auth()` | `userId`, session claims | Reads the token, fast |
| `currentUser()` | Full user profile | A request to Clerk |

**Watch out:** do not pass the complete `currentUser()` object to a client component. Select the fields you need.

## Interview questions

**Q1. What is the difference between `auth()` and `currentUser()`?**

`auth()` reads the session token and gives the id quickly. `currentUser()` loads the full profile from Clerk's API.

**Q2. Why check `isLoaded` on the client?**

The session is not known at first. Without the check, signed-in users briefly see the signed-out view.

**Q3. Can the server trust a `userId` sent by the client in a form?**

No. Always take it from the session on the server.

## Practice use case

**Personal dashboard.** `userId` is used to query the orders of the current user, and the name appears in the greeting.

**Try it:** show the name in a server page and in a client component.

---

[← Protecting Routes](../12-authentication-with-clerk/88-protecting-routes.md) · [Section](README.md) · [Role Based Access Control →](../12-authentication-with-clerk/90-role-based-access-control.md)

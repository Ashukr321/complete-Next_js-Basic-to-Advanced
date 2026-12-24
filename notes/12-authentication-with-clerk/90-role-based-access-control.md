# 90. Role Based Access Control

**Priority:** Next · **Video:** [11:12](https://www.youtube.com/watch?v=aY5Mq-3UemY)

> **Remember:** Store a role on the user, expose it in the session, check it on the server.

## What is it?

**RBAC** gives permissions through roles, such as `admin` or `moderator`, instead of to each user individually.

## How it works

1. **Store** the role in the user's `publicMetadata` in the Clerk dashboard: `{ "role": "admin" }`. The browser can read it but not change it.
2. **Expose** it: under Sessions → Customize session token, add `{ "metadata": "{{user.public_metadata}}" }`.
3. **Type** it:

```ts
// types/globals.d.ts
export {};

export type Roles = "admin" | "moderator";

declare global {
  interface CustomJwtSessionClaims {
    metadata: { role?: Roles };
  }
}
```

4. **Check** it on the server:

```ts
// src/lib/roles.ts
import "server-only";
import { auth } from "@clerk/nextjs/server";
import type { Roles } from "@/types/globals"; // adjust to your folder

export async function hasRole(role: Roles) {
  const { sessionClaims } = await auth();
  return sessionClaims?.metadata?.role === role;
}
```

```tsx
// app/admin/page.tsx
if (!(await hasRole("admin"))) redirect("/");
```

```ts
// app/admin/actions.ts
"use server";
import { clerkClient } from "@clerk/nextjs/server";
import { hasRole } from "@/lib/roles";

export async function makeModerator(userId: string) {
  if (!(await hasRole("admin"))) throw new Error("Not authorised");
  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role: "moderator" },
  });
}
```

**Watch out:** the role is part of the session token, so a change takes effect only after the token is refreshed, usually within about a minute.

## Interview questions

**Q1. How do you implement RBAC in Next.js with Clerk?**

Role in `publicMetadata`, exposed through a session claim, checked on the server in pages, data functions and actions.

**Q2. Why not store the role in `unsafeMetadata`?**

Users can change it from the browser and could make themselves admin.

**Q3. What is the difference between role-based and permission-based checks?**

Roles ask "is this an admin?", permissions ask "may this user delete posts?". Permissions stay flexible as the number of roles grows.

**Q4. You remove a user's admin role, but they still have access. Why?**

The old token is still valid until it is refreshed. For critical actions, check the current role at its source.

**Q5. How is the first admin created?**

Manually in the dashboard or with a seed script, never through a public endpoint.

## Practice use case

**News portal.** Authors write, moderators approve comments, and admins manage users.

**Try it:** build `/admin` for admins only, then try the page and the action with a normal account.

---

[← Read Session and User Data](../12-authentication-with-clerk/89-read-session-and-user-data.md) · [Section](README.md) · [Customizing Clerk Components →](../12-authentication-with-clerk/91-customizing-clerk-components.md)

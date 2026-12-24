# 85. Sign in and Sign out

**Priority:** Skim · **Video:** [3:05](https://www.youtube.com/watch?v=Qm-1PwZeUhU)

> **Remember:** Clerk supplies sign-in, sign-out and user button components.

## What is it?

Ready-made UI for the common auth actions.

## How it works

```tsx
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

<SignInButton mode="modal" />
<SignUpButton />
<UserButton />
```

| Component | Shows |
|---|---|
| `<SignInButton>` | Starts sign-in, as a page or modal |
| `<SignUpButton>` | Starts registration |
| `<SignOutButton>` | Ends the session |
| `<UserButton>` | Avatar menu with account and sign-out |
| `<SignIn>`, `<SignUp>` | Complete forms for your own pages |

For your own sign-in page, use an optional catch-all route, because Clerk has several steps under it:

```tsx
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return <SignIn />;
}
```

## Interview questions

**Q1. Why does the sign-in page use `[[...sign-in]]`?**

The flow has sub-paths, such as verification steps, and one page must handle them all.

**Q2. What should happen on sign-out?**

The session is ended, the cookie removed, cached private data cleared and the user sent to a public page.

**Q3. Should an error say "wrong password" or "user not found"?**

Use one general message, so attackers cannot find out which emails exist.

## Practice use case

**Navbar of a web app.** Guests see "Sign in"; members see their avatar menu.

**Try it:** add these buttons to your navbar and complete a full sign-up, sign-out and sign-in.

---

[← Clerk Setup](../12-authentication-with-clerk/84-clerk-setup.md) · [Section](README.md) · [Profile Settings →](../12-authentication-with-clerk/86-profile-settings.md)

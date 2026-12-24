# 87. Conditional UI Rendering

**Priority:** Skim · **Video:** [1:36](https://www.youtube.com/watch?v=ZIqa2hS0X6k)

> **Remember:** Hiding UI is for convenience only; it is not security.

## What is it?

Showing different elements to guests and signed-in users.

## How it works

```tsx
import { Show, SignInButton, UserButton } from "@clerk/nextjs";

<Show when="signed-out">
  <SignInButton />
</Show>
<Show when="signed-in">
  <UserButton />
</Show>
<Show when={{ role: "org:admin" }}>
  <AdminLink />
</Show>
```

The role check in the last example refers to Clerk **organization** roles, not the custom metadata role of lecture 90.

**Changed since the course:** older Clerk versions, as in the video, use `<SignedIn>`, `<SignedOut>` and `<Protect>`. From the Core 3 release, `<Show>` replaces them. Use the form that matches your installed version.

**Watch out:** hidden elements do not protect the page or the action behind them.

## Interview questions

**Q1. How do you render UI by login state with Clerk?**

With `<Show when="signed-in">` and `<Show when="signed-out">`, or `<SignedIn>` and `<SignedOut>` in older versions.

**Q2. The admin link is hidden. Is `/admin` safe?**

No. Anyone can type the URL or call the API. The server must check access.

**Q3. What is the purpose of hiding UI then?**

Clarity: users see only what they can use.

## Practice use case

**Navbar and article pages.** Guests see "Sign up to comment"; members see the comment box.

**Try it:** hide a link from guests, then open its URL directly to prove that it is still reachable.

---

[← Profile Settings](../12-authentication-with-clerk/86-profile-settings.md) · [Section](README.md) · [Protecting Routes →](../12-authentication-with-clerk/88-protecting-routes.md)

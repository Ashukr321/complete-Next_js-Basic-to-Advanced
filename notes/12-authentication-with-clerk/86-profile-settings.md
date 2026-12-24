# 86. Profile Settings

**Priority:** Skim · **Video:** [3:09](https://www.youtube.com/watch?v=DmuwoBrYuIE)

> **Remember:** Clerk supplies a user profile component.

## What is it?

A complete account page where users manage their name, email, password, connected accounts and active devices.

## How it works

```tsx
// app/user-profile/[[...user-profile]]/page.tsx
import { UserProfile } from "@clerk/nextjs";

export default function Page() {
  return <UserProfile />;
}
```

`<UserButton>` opens the same content in a modal, so a separate page is optional.

Data that belongs to **your** app, such as a delivery address, should be stored in your own database with the Clerk user id as the key.

## Interview questions

**Q1. Where do you store application-specific user data?**

In your own database, linked by the auth provider's user id.

**Q2. How do you keep your users table in sync with Clerk?**

Use webhooks for created, updated and deleted events, and verify their signature.

**Q3. Why show active sessions to users?**

They can notice and end an unknown login.

## Practice use case

**Account page of a subscription service.** Clerk manages identity and security; your own section shows plan and invoices.

**Try it:** add the profile page and change your display name.

---

[← Sign in and Sign out](../12-authentication-with-clerk/85-sign-in-and-sign-out.md) · [Section](README.md) · [Conditional UI Rendering →](../12-authentication-with-clerk/87-conditional-ui-rendering.md)

# 83. Authentication

**Priority:** Next · **Video:** [2:26](https://www.youtube.com/watch?v=X3CHpXpeQ0c)

> **Remember:** Authentication = who you are; session = staying signed in; authorization = what you may do.

## What is it?

Three separate ideas that are often mixed up:

| Concept | Question | Example |
|---|---|---|
| **Authentication** | Who are you? | Password, Google login, passkey |
| **Session** | Are you still signed in? | A cookie sent with each request |
| **Authorization** | May you do this? | Only admins delete products |

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/session-authentication-dark.svg">
  <img src="../diagrams/session-authentication-light.svg" alt="Flow of authentication with a session" width="810">
</picture>

<details>
<summary>Text version</summary>

1. The user proves their identity.
2. The server creates a session and sets an `httpOnly` cookie.
3. Each request includes the cookie, and the server verifies it.
4. Before each sensitive operation, the server checks permission.

</details>

| Session type | Advantage | Disadvantage |
|---|---|---|
| Database session | Can be ended at once | A lookup per request |
| Stateless token (JWT) | No lookup | Hard to cancel before it expires |

Services such as Clerk handle passwords, email verification, social login and sessions for you.

## Interview questions

**Q1. What is the difference between authentication and authorization?**

The first confirms identity; the second decides what that identity may do.

**Q2. What is the difference between 401 and 403?**

401 means not signed in. 403 means signed in but not allowed.

**Q3. JWT or database sessions?**

JWTs avoid a lookup but are hard to revoke. Database sessions can be revoked at once. Short-lived tokens with a refresh step combine both.

**Q4. Build auth yourself or use a service?**

A service or proven library is safer and faster in most cases. Consider cost, data location and dependence on the vendor.

## Practice use case

**Any app with accounts.** In an online school, students sign in (authentication), stay signed in (session), and only teachers can grade (authorization).

**Try it:** for an app you know, name one example of each concept.

---

[← Form Component](../11-server-actions-and-forms/82-form-component.md) · [Section](README.md) · [Clerk Setup →](../12-authentication-with-clerk/84-clerk-setup.md)

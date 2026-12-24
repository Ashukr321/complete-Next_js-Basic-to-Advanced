# 12. Authentication with Clerk

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 83 | [Authentication](83-authentication.md) | Authentication = who you are; session = staying signed in; authorization = what you may do. | Next |
| [ ] | 84 | [Clerk Setup](84-clerk-setup.md) | Add keys to the env file, add Clerk middleware, and put `<ClerkProvider>` in the root layout. | Skim |
| [ ] | 85 | [Sign in and Sign out](85-sign-in-and-sign-out.md) | Clerk supplies sign-in, sign-out and user button components. | Skim |
| [ ] | 86 | [Profile Settings](86-profile-settings.md) | Clerk supplies a user profile component. | Skim |
| [ ] | 87 | [Conditional UI Rendering](87-conditional-ui-rendering.md) | Hiding UI is for convenience only; it is not security. | Skim |
| [ ] | 88 | [Protecting Routes](88-protecting-routes.md) | Match protected routes in middleware, and also check again where data is read or changed. | **Core** |
| [ ] | 89 | [Read Session and User Data](89-read-session-and-user-data.md) | Server: `await auth()`, `await currentUser()`. Client: `useAuth()`, `useUser()`. | Next |
| [ ] | 90 | [Role Based Access Control](90-role-based-access-control.md) | Store a role on the user, expose it in the session, check it on the server. | Next |
| [ ] | 91 | [Customizing Clerk Components](91-customizing-clerk-components.md) | Only needed when branding matters. | Skim |

**Section practice:** Protect `/dashboard`, and make `/admin` available to admins only.

[← All sections](../README.md)

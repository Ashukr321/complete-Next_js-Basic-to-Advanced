# 91. Customizing Clerk Components

**Priority:** Skim · **Video:** [6:40](https://www.youtube.com/watch?v=AocT--scISg)

> **Remember:** Only needed when branding matters.

## What is it?

Changing the look of Clerk's screens to match your product, through the `appearance` prop.

## How it works

```tsx
<ClerkProvider
  appearance={{
    variables: { colorPrimary: "#0f766e", borderRadius: "0.5rem" },
    elements: { card: "shadow-none border" }, // CSS classes, e.g. Tailwind
  }}
>
```

| Level | Use for |
|---|---|
| `variables` | Colours, fonts, corner radius |
| `elements` | Classes on single parts |
| Themes | A complete preset, such as dark |
| Custom flow with Clerk hooks | Full control, most work |

Set it on the provider for all components or on one component, such as `<SignIn appearance={…} />`.

**Changed since the course:** in Clerk Core 3, `appearance.layout` was renamed `appearance.options`.

## Interview questions

**Q1. How do you customise Clerk's UI?**

With the `appearance` prop: `variables` for global design values and `elements` for single parts.

**Q2. When do you build a custom flow?**

Only when the design or steps cannot be reached with `appearance`, because you then handle all states and errors yourself.

**Q3. What must you check after changing colours?**

Text contrast, visible focus and dark mode.

## Practice use case

**White-label product.** Each client's sign-in page uses its own brand colour.

**Try it:** match the sign-in card to your app's primary colour.

---

[← Role Based Access Control](../12-authentication-with-clerk/90-role-based-access-control.md) · [Section](README.md) · [Deploying Next.js Apps to Vercel →](../13-deployment/92-deploying-to-vercel.md)

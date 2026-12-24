# 16. Multiple Root Layouts

**Priority:** Skim · **Video:** [3:26](https://www.youtube.com/watch?v=KZC6TRG3Mks)

> **Remember:** Use route groups, each with its own root layout, for areas such as marketing and auth.

## What is it?

Two or more completely separate page shells in one app, each with its own `<html>` and `<body>`.

## How it works

```text
app/
├─ (marketing)/
│  ├─ layout.tsx     <html><body> + marketing header
│  └─ page.tsx       → /
└─ (auth)/
   ├─ layout.tsx     <html><body> + centred card
   └─ login/page.tsx → /login
```

Remove `app/layout.tsx`; every route must then sit in a group that has a root layout.

**Watch out:** moving between two root layouts causes a **full page load**, so client state is lost.

## Interview questions

**Q1. How do you create multiple root layouts?**

Delete `app/layout.tsx` and give each top-level route group its own layout with `<html>` and `<body>`.

**Q2. What is the cost?**

Navigation between them is a full page reload.

**Q3. When is one root layout plus nested layouts better?**

Almost always, when only the header or sidebar differs. Use several roots only when `<html>`, global styles or providers differ.

## Practice use case

**Marketing site plus app.** The public site uses large animated styles; the product uses a dense UI with its own theme and providers. They never load each other's CSS.

**Try it:** split `/` and `/login` into two root layouts and watch the network tab when you move between them.

---

[← Nested Layouts](../03-layouts-and-metadata/15-nested-layouts.md) · [Section](README.md) · [Routing Metadata →](../03-layouts-and-metadata/17-routing-metadata.md)

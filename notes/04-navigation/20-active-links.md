# 20. Active Links

**Priority:** Next · **Video:** [3:57](https://www.youtube.com/watch?v=aJjMeCUvZ0E)

> **Remember:** Call `usePathname()` in a client component and compare it with the link's `href`.

## What is it?

Highlighting the menu item for the page the user is on.

## How it works

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <nav>
      {links.map(({ href, label }) => {
        const active =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={active ? "font-bold" : ""}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
```

**Watch out:** `startsWith("/")` is true for every path, so handle Home separately. `usePathname()` does not include the query string.

## Interview questions

**Q1. How do you highlight the active link?**

Read `usePathname()` in a client component and compare it with each `href`.

**Q2. Why must the navbar be a client component? Does that make the whole layout client?**

Hooks need the client. Only the navbar becomes client code; the layout that renders it stays on the server.

**Q3. `/products` should stay active on `/products/5`. How?**

Match the exact path or a prefix that ends with a slash, so `/products-old` does not match.

**Q4. What does `aria-current="page"` add?**

It tells screen reader users which link is the current page.

## Practice use case

**Dashboard sidebar.** "Orders" stays highlighted on the list page and on every order detail page.

**Try it:** build this navbar and test it on `/`, `/products` and `/products/1`.

---

[← Link Component](../04-navigation/19-link-component.md) · [Section](README.md) · [params and searchParams →](../04-navigation/21-params-and-searchparams.md)

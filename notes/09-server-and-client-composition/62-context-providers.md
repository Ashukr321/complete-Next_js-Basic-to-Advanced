# 62. Context Providers

**Priority:** Next · **Video:** [5:09](https://www.youtube.com/watch?v=ebOgXUPG3_k)

> **Remember:** Context needs a client component: make a provider and pass `children` through it.

## What is it?

React context shares values such as a theme without passing props. Server Components do not support context, so the provider must be a Client Component.

## How it works

```tsx
// src/components/theme-provider.tsx
"use client";
import { createContext, useContext, useState } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
} | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
```

```tsx
// app/layout.tsx
<body>
  <ThemeProvider>{children}</ThemeProvider>
</body>
```

**Key point:** pages inside the provider **remain Server Components**, because they pass through as `children` and are not imported by it.

Place providers as deep as possible, so the static parts of the layout stay outside them.

## Interview questions

**Q1. Why can context not be used in a Server Component?**

Context depends on client-side React state and re-rendering, which Server Components do not have.

**Q2. Does wrapping the app in a provider turn every page into a Client Component?**

No. Components passed as `children` keep their type.

**Q3. How do Server Components share data without context?**

Call the same function where it is needed; `fetch` is deduplicated and `cache()` covers other calls.

**Q4. What is the danger of a global store on the server?**

A module-level variable can be shared between users' requests. Create the store per request inside a provider.

## Practice use case

**Theme, cart and notification toasts.** A cart provider wraps the shop section so the header badge and product buttons share one state.

**Try it:** build this provider and confirm that a page inside it can still be `async`.

---

[← Third Party Packages](../09-server-and-client-composition/61-third-party-packages.md) · [Section](README.md) · [Client-only Code →](../09-server-and-client-composition/63-client-only-code.md)

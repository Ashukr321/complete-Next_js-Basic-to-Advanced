# 23. Templates

**Priority:** Skim · **Video:** [3:51](https://www.youtube.com/watch?v=yfww2kplO-k)

> **Remember:** `template.tsx` gets a new instance on navigation, so state resets; a layout keeps it.

## What is it?

A file that wraps `children` exactly like a layout, but is **remounted** when the user navigates between its child routes.

## How it works

```tsx
// app/(auth)/template.tsx
"use client";
import { useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const [note, setNote] = useState("");
  return (
    <>
      <input value={note} onChange={(e) => setNote(e.target.value)} />
      {children}
    </>
  );
}
```

| | Layout | Template |
|---|---|---|
| On navigation | Stays mounted | Remounts |
| State | Kept | Reset |
| Effects | Do not re-run | Run again |

If both exist, the order is `layout` → `template` → `page`.

## Interview questions

**Q1. What is the difference between a layout and a template?**

A layout persists across navigation. A template gets a new key, so its state, effects and DOM are created again.

**Q2. When do you need a template?**

For enter animations, page-view effects or a form that must reset on each navigation.

**Q3. Which should be the default choice?**

A layout. It does less work and keeps state.

## Practice use case

**Multi-step sign-up.** Each step should start with an empty feedback box and play an entry animation.

**Try it:** put the same input in a layout and a template, type in both, navigate and compare.

---

[← Navigating Programmatically](../04-navigation/22-navigating-programmatically.md) · [Section](README.md) · [Loading UI →](../05-special-files/24-loading-ui.md)

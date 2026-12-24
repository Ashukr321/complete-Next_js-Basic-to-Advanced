"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
    function toggle() {
        const dark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
            // Storage can be blocked; the theme still changes for this visit.
        }
    }
    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="hover:bg-hover rounded-md p-2"
        >
            <Moon className="size-4 dark:hidden" aria-hidden />
            <Sun className="hidden size-4 dark:block" aria-hidden />
        </button>
    );
}

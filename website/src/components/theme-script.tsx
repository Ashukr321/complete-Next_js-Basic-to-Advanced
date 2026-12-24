"use client";

// Dark is the default; only a saved "light" choice changes it.
const restore = `try{document.documentElement.classList.toggle("dark",localStorage.getItem("theme")!=="light")}catch{}`;

/**
 * Runs while the HTML is parsed, so a saved setting applies before the first paint.
 * next/script queues its code until the Next.js runtime loads, which flashes on slow devices.
 * The type differs on the client because React warns about executable script tags.
 */
export function InlineScript({ code }: { code: string }) {
    return (
        <script
            type={
                typeof window === "undefined" ? "text/javascript" : "text/plain"
            }
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: code }}
        />
    );
}

export const ThemeScript = () => <InlineScript code={restore} />;

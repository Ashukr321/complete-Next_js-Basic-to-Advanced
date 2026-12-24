"use client";

import { useEffect } from "react";

export function ServiceWorker() {
    useEffect(() => {
        if (process.env.NODE_ENV !== "production") return;
        if (!("serviceWorker" in navigator)) return;
        navigator.serviceWorker
            .register("/sw.js")
            .then(() => navigator.serviceWorker.ready)
            .then((registration) => {
                // The first page loads before the worker controls it, so hand over its files.
                const files = performance
                    .getEntriesByType("resource")
                    .map((entry) => entry.name)
                    .filter((url) =>
                        url.startsWith(`${location.origin}/_next/static/`),
                    );
                registration.active?.postMessage([location.href, ...files]);
            })
            .catch((error) =>
                console.warn("Offline support is unavailable", error),
            );
    }, []);
    return null;
}

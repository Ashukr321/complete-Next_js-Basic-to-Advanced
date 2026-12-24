import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <main className="grid min-h-dvh place-content-center gap-3 px-4 text-center">
            <p className="text-accent text-sm font-semibold">404</p>
            <h1 className="text-3xl font-bold tracking-tight">
                Page not found
            </h1>
            <p className="text-muted">
                This topic does not exist or has moved.
            </p>
            <Link
                href="/"
                className="bg-foreground text-background mx-auto mt-3 rounded-lg px-4 py-2 text-sm font-medium"
            >
                See all topics
            </Link>
        </main>
    );
}

"use client";

import Link from "next/link";

export default function ErrorPage({ retry }: { retry: () => void }) {
    return (
        <main className="grid min-h-dvh place-content-center gap-3 px-4 text-center">
            <h1 className="text-3xl font-bold tracking-tight">
                This page could not be shown
            </h1>
            <p className="text-muted">
                Try again, or go back to the list of topics.
            </p>
            <div className="mt-3 flex justify-center gap-3 text-sm font-medium">
                <button
                    type="button"
                    onClick={() => retry()}
                    className="bg-foreground text-background rounded-lg px-4 py-2"
                >
                    Try again
                </button>
                <Link
                    href="/"
                    className="border-border rounded-lg border px-4 py-2"
                >
                    See all topics
                </Link>
            </div>
        </main>
    );
}

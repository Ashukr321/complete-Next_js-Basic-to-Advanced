import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { assetUrl, docUrl, getContent } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
    const { categories, docs } = getContent();
    return (
        <div className="px-4 py-8 sm:px-8 sm:py-12">
            <p className="bg-hover inline-block rounded-full px-2.5 py-0.5 text-xs font-medium">
                {docs.length} topics · {categories.length} categories
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                {SITE.name}
            </h1>
            <p className="text-muted mt-4 max-w-2xl text-lg">
                {SITE.description}
            </p>
            {docs[0] && (
                <Link
                    href={docUrl(docs[0])}
                    className="bg-foreground text-background mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
                >
                    Start reading <ArrowRight className="size-4" aria-hidden />
                </Link>
            )}
            <div className="border-border mt-10 overflow-x-auto rounded-2xl border">
                {["light", "dark"].map((theme) => (
                    // <object> keeps the links inside the SVG clickable.
                    <object
                        key={theme}
                        type="image/svg+xml"
                        data={assetUrl(`diagrams/mind-map-${theme}.svg`)}
                        aria-label="Mind map of all sections"
                        className={`mx-auto aspect-960/540 w-full max-w-[1200px] min-w-[860px] ${theme === "light" ? "dark:hidden" : "hidden dark:block"}`}
                    />
                ))}
            </div>
            <div className="border-border mt-10 grid gap-4 border-t pt-10 md:grid-cols-2 xl:grid-cols-3">
                {categories.map((category) => (
                    <section
                        key={category.slug}
                        className="bg-card border-border rounded-2xl border p-5"
                    >
                        <h2 className="font-semibold">{category.title}</h2>
                        <ul className="mt-3 space-y-1.5 text-sm">
                            {category.docs.map((doc) => (
                                <li key={doc.slug}>
                                    {/* This page links to every note; prefetching them all would be wasteful. */}
                                    <Link
                                        href={docUrl(doc)}
                                        prefetch={false}
                                        className="text-muted hover:text-foreground transition-colors"
                                    >
                                        {doc.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}

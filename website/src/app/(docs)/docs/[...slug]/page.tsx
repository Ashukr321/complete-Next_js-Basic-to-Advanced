import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { assetUrl, docUrl, getContent, getDoc } from "@/lib/content";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return getContent().docs.map((doc) => ({ slug: doc.slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const doc = getDoc((await params).slug.join("/"));
    if (!doc) return {};
    const title =
        doc.slug === doc.category.slug
            ? doc.title
            : `${doc.title} — ${doc.category.title}`;
    const description = doc.description || SITE.description;
    return {
        title,
        description,
        alternates: { canonical: docUrl(doc) },
        openGraph: {
            type: "article",
            siteName: SITE.name,
            title,
            description,
            url: docUrl(doc),
        },
    };
}

const caption = (asset: string) =>
    asset
        .split("/")
        .at(-1)!
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ");

export default async function DocPage({ params }: Props) {
    const slug = (await params).slug.join("/");
    const { docs } = getContent();
    const index = docs.findIndex((doc) => doc.slug === slug);
    if (index < 0) notFound();
    const doc = docs[index];
    const previous = docs[index - 1];
    const next = docs[index + 1];
    const hasCategoryPage = docs.some(({ slug }) => slug === doc.category.slug);
    const isCategoryPage = doc.slug === doc.category.slug;

    return (
        <article className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
            <nav aria-label="Breadcrumb">
                <ol className="text-muted flex flex-wrap items-center gap-1.5 text-sm">
                    <li>
                        <Link href="/" className="hover:text-foreground">
                            {SITE.name}
                        </Link>
                    </li>
                    {!isCategoryPage && (
                        <Crumb>
                            {hasCategoryPage ? (
                                <Link
                                    href={`/docs/${doc.category.slug}`}
                                    className="hover:text-foreground"
                                >
                                    {doc.category.title}
                                </Link>
                            ) : (
                                doc.category.title
                            )}
                        </Crumb>
                    )}
                    {doc.group && doc.group !== doc.title && (
                        <Crumb>{doc.group}</Crumb>
                    )}
                    <Crumb current>{doc.title}</Crumb>
                </ol>
            </nav>

            <h1 className="mt-4 text-3xl font-bold tracking-tight wrap-break-word sm:text-4xl">
                {doc.title}
            </h1>

            <Markdown doc={doc} />

            {doc.images.map((image) => (
                <figure key={image} className="mt-8">
                    {/* eslint-disable-next-line @next/next/no-img-element -- sizes of note images are unknown */}
                    <img
                        src={assetUrl(image)}
                        alt={caption(image)}
                        className="border-border mx-auto max-w-full rounded-lg border bg-white"
                    />
                    <figcaption className="text-muted mt-2 text-center text-sm first-letter:uppercase">
                        {caption(image)}
                    </figcaption>
                </figure>
            ))}

            {doc.visuals.map((visual) => (
                <section key={visual} className="mt-8">
                    <iframe
                        src={assetUrl(visual)}
                        title={caption(visual)}
                        sandbox="allow-scripts"
                        loading="lazy"
                        className="border-border h-[70vh] w-full rounded-lg border bg-white"
                    />
                    <a
                        href={assetUrl(visual)}
                        target="_blank"
                        rel="noopener"
                        className="text-accent mt-2 inline-block text-sm hover:underline"
                    >
                        Open full screen
                    </a>
                </section>
            ))}

            <nav
                aria-label="Previous and next topic"
                className="border-border mt-10 grid gap-4 border-t pt-6 sm:grid-cols-2"
            >
                {previous && (
                    <Link
                        href={docUrl(previous)}
                        className="border-border hover:bg-hover rounded-xl border p-4 transition-colors"
                    >
                        <span className="text-muted flex items-center gap-1 text-sm">
                            <ArrowLeft className="size-4" aria-hidden />{" "}
                            Previous
                        </span>
                        <span className="mt-1 block font-medium">
                            {previous.title}
                        </span>
                    </Link>
                )}
                {next && (
                    <Link
                        href={docUrl(next)}
                        className="border-border hover:bg-hover rounded-xl border p-4 text-right transition-colors sm:col-start-2"
                    >
                        <span className="text-muted flex items-center justify-end gap-1 text-sm">
                            Next <ArrowRight className="size-4" aria-hidden />
                        </span>
                        <span className="mt-1 block font-medium">
                            {next.title}
                        </span>
                    </Link>
                )}
            </nav>
        </article>
    );
}

function Crumb({
    children,
    current,
}: {
    children: React.ReactNode;
    current?: boolean;
}) {
    return (
        <li
            className="aria-[current]:text-foreground flex items-center gap-1.5"
            aria-current={current ? "page" : undefined}
        >
            <ChevronRight className="size-3.5" aria-hidden />
            {children}
        </li>
    );
}

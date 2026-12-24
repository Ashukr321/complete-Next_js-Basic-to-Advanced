import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { getContent, resolveHref, type Doc } from "@/lib/content";

export function Markdown({ doc }: { doc: Doc }) {
    const content = getContent();
    return (
        <div className="prose prose-neutral dark:prose-invert prose-a:text-accent prose-code:before:content-none prose-code:after:content-none prose-pre:border prose-pre:border-border prose-pre:bg-card prose-pre:text-foreground mt-6 max-w-none wrap-break-word">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                    // The page already has its H1.
                    h1: ({ children }) => <h2>{children}</h2>,
                    a: ({ href = "", children }) => {
                        const url = resolveHref(doc, href, content);
                        if (!url) return <span>{children}</span>;
                        if (url.startsWith("/docs/"))
                            return <Link href={url}>{children}</Link>;
                        const newTab =
                            /^https?:/.test(url) || url.startsWith("/content/");
                        return (
                            <a
                                href={url}
                                {...(newTab && {
                                    target: "_blank",
                                    rel: "noopener",
                                })}
                            >
                                {children}
                            </a>
                        );
                    },
                    img: ({ src, alt = "", width, height }) => {
                        const url =
                            typeof src === "string"
                                ? resolveHref(doc, src, content)
                                : undefined;
                        if (!url) return alt;
                        return (
                            // eslint-disable-next-line @next/next/no-img-element -- sizes of note images are unknown
                            <img
                                src={url}
                                alt={alt}
                                width={width}
                                height={height}
                            />
                        );
                    },
                    // GitHub picks the dark source by media query; the site has its own theme class.
                    picture: ({ node }) => {
                        const find = (name: string) =>
                            node?.children.find(
                                (child) =>
                                    child.type === "element" &&
                                    child.tagName === name,
                            );
                        const [light, dark] = [find("img"), find("source")];
                        if (light?.type !== "element") return null;
                        const { src, alt, width } = light.properties;
                        const darkSrc =
                            dark?.type === "element" && dark.properties.srcSet;
                        return (
                            <div
                                className="not-prose border-border my-6 overflow-x-auto rounded-lg border"
                                tabIndex={0}
                            >
                                {[
                                    [src, "dark:hidden"],
                                    [darkSrc, "hidden dark:block"],
                                ].map(([file, theme]) => (
                                    // eslint-disable-next-line @next/next/no-img-element -- an SVG needs no optimization
                                    <img
                                        key={String(theme)}
                                        src={resolveHref(
                                            doc,
                                            String(file),
                                            content,
                                        )}
                                        alt={String(alt ?? "")}
                                        loading="lazy"
                                        // Shrinks a little to fit; below that it scrolls so labels stay readable.
                                        style={{
                                            width: Number(width),
                                            minWidth: Number(width) * 0.85,
                                        }}
                                        className={`mx-auto ${theme}`}
                                    />
                                ))}
                            </div>
                        );
                    },
                    table: ({ children }) => (
                        <div className="overflow-x-auto" tabIndex={0}>
                            <table>{children}</table>
                        </div>
                    ),
                }}
            >
                {doc.body}
            </ReactMarkdown>
        </div>
    );
}

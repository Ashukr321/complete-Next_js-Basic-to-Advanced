import { Shell } from "@/components/shell";
import { getContent } from "@/lib/content";

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Only what the sidebar and search need is sent to the browser, not the note bodies.
    const nav = getContent().categories.map(({ slug, title, docs }) => ({
        slug,
        title,
        docs: docs.map(({ slug, title, group }) => ({ slug, title, group })),
    }));
    return <Shell nav={nav}>{children}</Shell>;
}

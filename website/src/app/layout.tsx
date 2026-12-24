import type { Metadata, Viewport } from "next";
import { ZoomScript } from "@/components/page-zoom";
import { ServiceWorker } from "@/components/service-worker";
import { ThemeScript } from "@/components/theme-script";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: SITE.name, template: `%s | ${SITE.name}` },
    description: SITE.description,
    keywords: [
        "Next.js 15",
        "App Router",
        "React Server Components",
        "Server Actions",
        "Next.js interview questions",
        "Next.js notes",
    ],
    openGraph: {
        type: "website",
        siteName: SITE.name,
        title: SITE.name,
        description: SITE.description,
        url: "/",
    },
    twitter: { card: "summary" },
    appleWebApp: { capable: true, title: SITE.shortName },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark antialiased" suppressHydrationWarning>
            <body>
                <ThemeScript />
                <ZoomScript />
                {children}
                <ServiceWorker />
            </body>
        </html>
    );
}

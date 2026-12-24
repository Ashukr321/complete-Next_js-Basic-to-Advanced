"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PanelLeft, Search } from "lucide-react";
import { PageZoom } from "@/components/page-zoom";
import { SearchPalette, useIsMac } from "@/components/search-palette";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export type NavDoc = { slug: string; title: string; group?: string };
export type NavCategory = { slug: string; title: string; docs: NavDoc[] };

const isTyping = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"));

export function Shell({
    nav,
    children,
}: {
    nav: NavCategory[];
    children: React.ReactNode;
}) {
    const [desktopOpen, setDesktopOpen] = useState(true);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const isMac = useIsMac();

    const toggleSidebar = useCallback(() => {
        if (window.matchMedia("(min-width: 1024px)").matches)
            setDesktopOpen((open) => !open);
        else setDrawerOpen((open) => !open);
    }, []);

    const closeDrawer = useCallback(() => {
        setDrawerOpen(false);
        toggleRef.current?.focus();
    }, []);

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            const { code, shiftKey, altKey } = event;
            const mod = event.ctrlKey || event.metaKey;
            if (altKey) return;
            if (mod && code === "KeyK") {
                event.preventDefault();
                setDrawerOpen(false);
                setSearchOpen(true);
            } else if (mod && !shiftKey && code === "KeyB") {
                event.preventDefault();
                toggleSidebar();
            } else if (!mod && code === "Slash" && !isTyping(event.target)) {
                event.preventDefault();
                if (shiftKey) toggleSidebar();
                else {
                    setDrawerOpen(false);
                    setSearchOpen(true);
                }
            } else if (code === "Escape" && drawerOpen) {
                closeDrawer();
            }
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [closeDrawer, drawerOpen, toggleSidebar]);

    return (
        <div className="flex min-h-dvh">
            <a
                href="#content"
                className="bg-foreground text-background sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Skip to content
            </a>
            <button
                type="button"
                aria-label="Close menu"
                tabIndex={-1}
                onClick={closeDrawer}
                className={`fixed inset-0 z-40 bg-black/60 transition-[opacity,visibility] duration-300 lg:hidden ${drawerOpen ? "visible opacity-100" : "invisible opacity-0"}`}
            />
            <Sidebar
                nav={nav}
                desktopOpen={desktopOpen}
                drawerOpen={drawerOpen}
                onClose={closeDrawer}
                onNavigate={() => setDrawerOpen(false)}
            />
            <div className="min-w-0 flex-1">
                <header className="bg-background/90 border-border sticky top-0 z-30 flex h-14 items-center gap-3 border-b px-4 backdrop-blur sm:px-6">
                    <button
                        ref={toggleRef}
                        type="button"
                        onClick={toggleSidebar}
                        aria-label="Toggle sidebar"
                        title={`Toggle sidebar (${isMac ? "⌘" : "Ctrl"} B)`}
                        aria-controls="sidebar"
                        className="hover:bg-hover rounded-md p-2"
                    >
                        <PanelLeft className="size-4" aria-hidden />
                    </button>
                    <button
                        type="button"
                        onClick={() => setSearchOpen(true)}
                        className="border-border bg-card text-muted hover:bg-hover flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg border px-3 text-sm sm:max-w-64"
                    >
                        <Search className="size-4 shrink-0" aria-hidden />
                        <span className="truncate">Search topics…</span>
                        <kbd className="border-border bg-hover ml-auto rounded border px-1.5 font-mono text-xs whitespace-nowrap max-sm:hidden">
                            {isMac ? "⌘" : "Ctrl"} K
                        </kbd>
                    </button>
                    <PageZoom />
                    <ThemeToggle />
                </header>
                <main
                    id="content"
                    tabIndex={-1}
                    className="[zoom:var(--zoom,100%)] outline-none"
                >
                    {children}
                </main>
            </div>
            <SearchPalette
                nav={nav}
                open={searchOpen}
                onOpenChange={setSearchOpen}
            />
        </div>
    );
}

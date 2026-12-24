"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronRight, X } from "lucide-react";
import type { NavCategory } from "@/components/shell";
import { SITE } from "@/lib/site";

export function Sidebar({
    nav,
    desktopOpen,
    drawerOpen,
    onClose,
    onNavigate,
}: {
    nav: NavCategory[];
    desktopOpen: boolean;
    drawerOpen: boolean;
    onClose: () => void;
    onNavigate: () => void;
}) {
    const closeRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (drawerOpen) closeRef.current?.focus();
    }, [drawerOpen]);

    return (
        // "visibility" is part of the transition, so the panel hides only after it has closed.
        <aside
            id="sidebar"
            aria-label="Topics"
            className={`bg-sidebar fixed inset-y-0 left-0 z-50 w-64 overflow-hidden transition-[translate,width,visibility] duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:shrink-0 lg:translate-x-0 ${
                drawerOpen
                    ? "visible translate-x-0"
                    : "invisible -translate-x-full"
            } ${desktopOpen ? "lg:visible lg:w-64" : "lg:invisible lg:w-0"}`}
        >
            <div className="border-border flex h-full w-64 flex-col border-r">
                <div className="flex h-14 shrink-0 items-center gap-2 px-4">
                    <Link
                        href="/"
                        onClick={onNavigate}
                        className="flex items-center gap-2 font-semibold tracking-tight"
                    >
                        <BookOpen className="text-accent size-5" aria-hidden />
                        {SITE.name}
                    </Link>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className="hover:bg-hover ml-auto rounded-md p-2 lg:hidden"
                    >
                        <X className="size-4" aria-hidden />
                    </button>
                </div>
                <nav
                    aria-label="Topics"
                    className="flex-1 overflow-y-auto pb-6"
                >
                    {nav.map((category) => (
                        <CategorySection
                            key={category.slug}
                            category={category}
                            onNavigate={onNavigate}
                        />
                    ))}
                </nav>
            </div>
        </aside>
    );
}

function CategorySection({
    category,
    onNavigate,
}: {
    category: NavCategory;
    onNavigate: () => void;
}) {
    const pathname = usePathname();
    const isActive = category.docs.some((d) => pathname === `/docs/${d.slug}`);
    const [toggled, setToggled] = useState<{ open: boolean; at: string }>();
    // The category of a newly opened page always expands, even if it was closed before.
    const open =
        toggled && (!isActive || toggled.at === pathname)
            ? toggled.open
            : isActive;
    const listId = `nav-${category.slug}`;

    return (
        <div className="border-border border-b px-2 py-1">
            <button
                type="button"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setToggled({ open: !open, at: pathname })}
                className="hover:bg-hover flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium"
            >
                {category.title}
                <ChevronRight
                    className={`size-4 shrink-0 transition-transform duration-300 ${open ? "rotate-90" : ""}`}
                    aria-hidden
                />
            </button>
            <div
                id={listId}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
                <ul className="border-border ml-3 min-h-0 overflow-hidden border-l pl-2">
                    {category.docs.map((doc, i) => {
                        const active = pathname === `/docs/${doc.slug}`;
                        const newGroup =
                            doc.group &&
                            doc.group !== category.docs[i - 1]?.group;
                        return (
                            <li key={doc.slug}>
                                {newGroup && (
                                    <p className="text-muted px-2 pt-3 pb-1 text-xs font-semibold tracking-wide uppercase">
                                        {doc.group}
                                    </p>
                                )}
                                <Link
                                    href={`/docs/${doc.slug}`}
                                    onClick={onNavigate}
                                    aria-current={active ? "page" : undefined}
                                    className={`block rounded-md px-2 py-1.5 text-sm -outline-offset-2 transition-colors ${active ? "bg-hover text-foreground font-medium" : "text-muted hover:bg-hover hover:text-foreground"}`}
                                >
                                    {doc.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

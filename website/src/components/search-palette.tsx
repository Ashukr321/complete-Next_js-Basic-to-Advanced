"use client";

import { useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import type { NavCategory } from "@/components/shell";

const noSubscription = () => () => {};
export const useIsMac = () =>
    useSyncExternalStore(
        noSubscription,
        () => /Mac|iPhone|iPad/.test(navigator.platform),
        () => false,
    );

/** Every typed word must appear; matches in the title rank first. */
export function filterTopics(
    _value: string,
    search: string,
    [title = "", ...rest]: string[] = [],
) {
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    const inTitle = title.toLowerCase();
    const all = [title, ...rest].join(" ").toLowerCase();
    if (!words.every((word) => all.includes(word))) return 0;
    return words.every((word) => inTitle.includes(word)) ? 1 : 0.5;
}

export function SearchPalette({
    nav,
    open,
    onOpenChange,
}: {
    nav: NavCategory[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const router = useRouter();
    return (
        <Command.Dialog
            open={open}
            onOpenChange={onOpenChange}
            label="Search topics"
            filter={filterTopics}
            loop
            overlayClassName="fixed inset-0 z-50 bg-black/60"
            contentClassName="bg-card border-border fixed top-[12vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border shadow-2xl"
        >
            <div className="border-border flex items-center gap-2 border-b px-4">
                <Search className="text-muted size-4 shrink-0" aria-hidden />
                <Command.Input
                    placeholder="Search topics…"
                    className="h-12 w-full bg-transparent outline-none"
                />
            </div>
            <Command.List className="max-h-[55vh] overflow-y-auto p-2">
                <Command.Empty className="text-muted py-8 text-center text-sm">
                    No topics found.
                </Command.Empty>
                {nav.map((category) => (
                    <Command.Group
                        key={category.slug}
                        heading={category.title}
                        className="[&_[cmdk-group-heading]]:text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium"
                    >
                        {category.docs.map((doc) => (
                            <Command.Item
                                key={doc.slug}
                                value={doc.slug}
                                keywords={[
                                    doc.title,
                                    doc.group ?? "",
                                    category.title,
                                ]}
                                onSelect={() => {
                                    onOpenChange(false);
                                    router.push(`/docs/${doc.slug}`);
                                }}
                                className="data-[selected=true]:bg-hover flex cursor-pointer items-center justify-between gap-4 rounded-md px-2 py-2 text-sm"
                            >
                                <span>{doc.title}</span>
                                <span className="text-muted shrink-0 text-xs">
                                    {doc.group ?? category.title}
                                </span>
                            </Command.Item>
                        ))}
                    </Command.Group>
                ))}
            </Command.List>
        </Command.Dialog>
    );
}

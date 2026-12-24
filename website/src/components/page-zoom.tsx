"use client";

import { useSyncExternalStore } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { InlineScript } from "@/components/theme-script";

const MIN = 70;
const MAX = 160;
const DEFAULT = 100;
const STEP = 10;

export function nextZoom(zoom: number, action: "in" | "out" | "reset") {
    if (action === "reset") return DEFAULT;
    return action === "in"
        ? Math.min(MAX, zoom + STEP)
        : Math.max(MIN, zoom - STEP);
}

// The CSS variable is the single source of truth, so zoom works even when storage is blocked.
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
const readZoom = () =>
    parseInt(document.documentElement.style.getPropertyValue("--zoom")) ||
    DEFAULT;

function change(action: Parameters<typeof nextZoom>[1]) {
    const zoom = nextZoom(readZoom(), action);
    document.documentElement.style.setProperty("--zoom", `${zoom}%`);
    try {
        localStorage.setItem("zoom", String(zoom));
    } catch {
        // Storage can be blocked; the zoom still changes for this visit.
    }
    listeners.forEach((listener) => listener());
}

const restore = `try{const z=Number(localStorage.getItem("zoom"));if(z>=${MIN}&&z<=${MAX}&&z%${STEP}===0)document.documentElement.style.setProperty("--zoom",z+"%")}catch{}`;

export const ZoomScript = () => <InlineScript code={restore} />;

export function PageZoom() {
    const zoom = useSyncExternalStore(subscribe, readZoom, () => DEFAULT);
    // aria-disabled keeps keyboard focus on the button when a limit is reached.
    const button =
        "hover:bg-hover flex h-full items-center rounded-md px-2 -outline-offset-2 aria-disabled:cursor-default aria-disabled:opacity-40";
    return (
        <div
            role="group"
            aria-label="Page zoom"
            className="border-border bg-card ml-auto flex h-8 shrink-0 items-center rounded-lg border max-[375px]:hidden"
        >
            <button
                type="button"
                onClick={() => change("out")}
                aria-disabled={zoom === MIN}
                aria-label="Zoom out"
                title="Zoom out"
                className={button}
            >
                <ZoomOut className="size-4" aria-hidden />
            </button>
            {/* Only visually hidden on phones, so screen readers still announce changes. */}
            <output className="w-10 text-center text-xs tabular-nums max-sm:sr-only">
                {zoom}%
            </output>
            <button
                type="button"
                onClick={() => change("in")}
                aria-disabled={zoom === MAX}
                aria-label="Zoom in"
                title="Zoom in"
                className={button}
            >
                <ZoomIn className="size-4" aria-hidden />
            </button>
            <button
                type="button"
                onClick={() => change("reset")}
                aria-label="Reset zoom"
                title="Reset zoom"
                className={button}
            >
                <RotateCcw className="size-4" aria-hidden />
            </button>
        </div>
    );
}

import { expect, it } from "vitest";
import { nextZoom } from "@/components/page-zoom";

it("steps by 10%, stops at both limits and resets to 100%", () => {
    expect(nextZoom(100, "in")).toBe(110);
    expect(nextZoom(100, "out")).toBe(90);
    expect(nextZoom(160, "in")).toBe(160);
    expect(nextZoom(70, "out")).toBe(70);
    expect(nextZoom(160, "reset")).toBe(100);
    expect(nextZoom(70, "reset")).toBe(100);
});

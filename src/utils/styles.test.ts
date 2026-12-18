import { describe, it, expect } from "vitest";
import { cn, cardSurface, mutedText, subtleSurface } from "@/utils/styles";

describe("style utilities", () => {
  it("cn joins classes and filters falsy values", () => {
    expect(cn("a", "b", false, null, undefined, "c")).toBe("a b c");
    expect(cn("base", true && "conditional")).toBe("base conditional");
    expect(cn("base", false && "conditional")).toBe("base");
  });

  it("cardSurface returns correct classes for light mode", () => {
    const result = cardSurface(false);
    expect(result).toContain("rounded-3xl");
    expect(result).toContain("border");
    expect(result).toContain("bg-white");
    expect(result).toContain("border-slate-200/70");
    expect(result).toContain("text-slate-900");
    expect(result).toContain("shadow-[0_8px_30px_rgb(75,85,246,0.04)]");
  });

  it("cardSurface returns correct classes for dark mode", () => {
    const result = cardSurface(true);
    expect(result).toContain("bg-[#1b1d26]");
    expect(result).toContain("border-white/10");
    expect(result).toContain("text-white");
  });

  it("cardSurface accepts extra classes", () => {
    const result = cardSurface(false, "p-4 custom-class");
    expect(result).toContain("p-4");
    expect(result).toContain("custom-class");
  });

  it("mutedText returns correct color for light/dark", () => {
    expect(mutedText(false)).toBe("text-slate-500");
    expect(mutedText(true)).toBe("text-slate-400");
  });

  it("subtleSurface returns correct classes", () => {
    const light = subtleSurface(false);
    expect(light).toContain("bg-[#f6f7fc]");
    expect(light).toContain("border-slate-200/70");

    const dark = subtleSurface(true);
    expect(dark).toContain("bg-white/5");
    expect(dark).toContain("border-white/10");
  });
});
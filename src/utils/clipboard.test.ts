import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { copyText } from "@/utils/clipboard";

describe("clipboard utility", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses navigator.clipboard.writeText when available", async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: mockWriteText },
      writable: true,
    });

    const result = await copyText("test content");
    expect(result).toBe(true);
    expect(mockWriteText).toHaveBeenCalledWith("test content");
  });

  it("falls back to execCommand when clipboard API fails", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      writable: true,
    });

    const mockExecCommand = vi.fn().mockReturnValue(true);
    vi.spyOn(document, "execCommand").mockImplementation(mockExecCommand);

    const result = await copyText("fallback content");
    expect(result).toBe(true);
    expect(mockExecCommand).toHaveBeenCalledWith("copy");
  });

  it("returns false when both methods fail", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      writable: true,
    });
    vi.spyOn(document, "execCommand").mockReturnValue(false);

    const result = await copyText("failing content");
    expect(result).toBe(false);
  });
});
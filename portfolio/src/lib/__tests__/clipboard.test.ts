import { describe, expect, it, vi } from "vitest";
import { copyTextToClipboard } from "@/lib/clipboard";

describe("copyTextToClipboard", () => {
  it("writes text to the clipboard and returns true on success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);

    const copied = await copyTextToClipboard("jonnykimbk@gmail.com", {
      writeText,
    });

    expect(copied).toBe(true);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith("jonnykimbk@gmail.com");
  });

  it("returns false when the clipboard write rejects", async () => {
    const writeText = vi
      .fn()
      .mockRejectedValue(new Error("Clipboard permission denied"));

    const copied = await copyTextToClipboard("jonnykimbk@gmail.com", {
      writeText,
    });

    expect(copied).toBe(false);
    expect(writeText).toHaveBeenCalledTimes(1);
  });

  it("returns false when the clipboard API is unavailable", async () => {
    const originalNavigator = globalThis.navigator;
    vi.stubGlobal("navigator", {});

    try {
      const copied = await copyTextToClipboard("jonnykimbk@gmail.com");
      expect(copied).toBe(false);
    } finally {
      vi.stubGlobal("navigator", originalNavigator);
    }
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const GLOBALS_CSS_PATH = resolve(process.cwd(), "src/app/globals.css");

function extractThemeBlock(css: string, selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`));
  if (!match) {
    throw new Error(`Missing CSS block for selector: ${selector}`);
  }

  const tokens: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const tokenMatch = line.match(/(--[a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/);
    if (tokenMatch) {
      tokens[tokenMatch[1]] = tokenMatch[2].toLowerCase();
    }
  }
  return tokens;
}

function hexToRelativeLuminance(hex: string): number {
  const channels = [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)].map(
    (part) => {
      const srgb = Number.parseInt(part, 16) / 255;
      return srgb <= 0.03928
        ? srgb / 12.92
        : Math.pow((srgb + 0.055) / 1.055, 2.4);
    }
  );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = hexToRelativeLuminance(foregroundHex);
  const l2 = hexToRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("design system WCAG AA contrast", () => {
  const css = readFileSync(GLOBALS_CSS_PATH, "utf-8").replace(/\r\n/g, "\n");
  const darkTokens = extractThemeBlock(css, ':root,\n[data-theme="dark"]');
  const lightTokens = extractThemeBlock(css, '[data-theme="light"]');

  it.each([
    ["dark", darkTokens],
    ["light", lightTokens],
  ])("meets WCAG AA >= 4.5:1 for all text and accent pairs in %s theme", (_name, tokens) => {
    const surfaces = [
      tokens["--surface"],
      tokens["--surface-elevated"],
      tokens["--surface-subtle"],
    ];

    for (const surface of surfaces) {
      expect(contrastRatio(tokens["--foreground"], surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(tokens["--muted"], surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(tokens["--accent"], surface)).toBeGreaterThanOrEqual(4.5);
    }

    expect(
      contrastRatio(tokens["--accent-foreground"], tokens["--accent"])
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(tokens["--accent-foreground"], tokens["--accent-hover"])
    ).toBeGreaterThanOrEqual(4.5);
  });
});

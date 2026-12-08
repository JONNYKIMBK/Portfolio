import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const THEMES = ["dark", "light"] as const;

test.describe("Portfolio accessibility audit", () => {
  for (const theme of THEMES) {
    test(`has zero critical or serious axe violations in ${theme} theme`, async ({
      page,
      context,
      baseURL,
    }) => {
      if (!baseURL) {
        throw new Error("baseURL must be configured in playwright.config.ts");
      }

      await context.addCookies([
        {
          name: "portfolio_theme",
          value: theme,
          url: baseURL,
        },
      ]);

      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const blockingViolations = results.violations.filter(
        (violation) =>
          violation.impact === "critical" || violation.impact === "serious",
      );

      expect(
        blockingViolations,
        blockingViolations
          .map(
            (violation) =>
              `${violation.id} (${violation.impact}): ${violation.help} [${violation.nodes
                .map((node) => node.target.join(" "))
                .join(", ")}]`,
          )
          .join("\n"),
      ).toEqual([]);
    });
  }
});

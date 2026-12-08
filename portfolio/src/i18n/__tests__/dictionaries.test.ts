import { describe, expect, it } from "vitest";
import { MILESTONE_IDS, SKILL_CATEGORY_IDS } from "@/data/profile";
import { PROJECT_SLUGS } from "@/data/projects";
import { DICTIONARIES, getDictionary } from "@/i18n/dictionaries";
import { SUPPORTED_LANGS } from "@/lib/preferences";

function collectShapeKeys(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return [prefix];
  }
  if (value !== null && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .flatMap((key) =>
        collectShapeKeys(
          (value as Record<string, unknown>)[key],
          prefix ? `${prefix}.${key}` : key
        )
      );
  }
  return [prefix];
}

function collectLeafStrings(value: unknown): string[] {
  if (typeof value === "string") {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectLeafStrings(item));
  }
  if (value !== null && typeof value === "object") {
    return Object.values(value as Record<string, unknown>).flatMap((entry) =>
      collectLeafStrings(entry)
    );
  }
  return [];
}

describe("i18n dictionaries", () => {
  it("provides dictionaries for every supported language", () => {
    for (const lang of SUPPORTED_LANGS) {
      expect(getDictionary(lang)).toBe(DICTIONARIES[lang]);
    }
  });

  it("maintains identical key structure between es and en", () => {
    expect(collectShapeKeys(DICTIONARIES.es)).toEqual(
      collectShapeKeys(DICTIONARIES.en)
    );
  });

  it("keeps non-empty strings and matching array lengths across locales", () => {
    for (const lang of SUPPORTED_LANGS) {
      const strings = collectLeafStrings(DICTIONARIES[lang]);
      expect(strings.length).toBeGreaterThan(0);
      for (const text of strings) {
        expect(text.trim().length).toBeGreaterThan(0);
      }
    }

    expect(DICTIONARIES.es.experience.softSkills.length).toBe(
      DICTIONARIES.en.experience.softSkills.length
    );

    for (const id of MILESTONE_IDS) {
      expect(DICTIONARIES.es.experience.milestones[id].highlights?.length).toBe(
        DICTIONARIES.en.experience.milestones[id].highlights?.length
      );
    }
  });

  it("aligns professional role, IPESMI status, and Kimche highlights without retired items", () => {
    expect(DICTIONARIES.es.hero.role).toBe("Desarrollador Full Stack");
    expect(DICTIONARIES.en.hero.role).toBe("Full Stack Software Engineer");
    expect(DICTIONARIES.es.experience.milestones.kimche.highlights).toHaveLength(
      3
    );
    expect(DICTIONARIES.en.experience.milestones.kimche.highlights).toHaveLength(
      3
    );
    expect(DICTIONARIES.es.experience.milestones.ipesmi.subtitle).toContain(
      "Inconcluso"
    );
    expect(DICTIONARIES.en.experience.milestones.ipesmi.subtitle).toContain(
      "Incomplete"
    );

    const forbiddenPatterns = [
      /\bsenior\b/i,
      /\bssr\b/i,
      /contador p[uú]blico/i,
      /\bunam\b/i,
      /portugu[eé]s/i,
      /en curso/i,
      /in progress/i,
      /\bquiz\b/i,
      /\bpokedex\b/i,
      /\bredux\b/i,
      /\bfirebase\b/i,
    ];

    for (const lang of SUPPORTED_LANGS) {
      const joined = collectLeafStrings(DICTIONARIES[lang]).join("\n");
      for (const pattern of forbiddenPatterns) {
        expect(joined).not.toMatch(pattern);
      }
    }
  });

  it("covers every milestone and stack category in both locales without orphan entries", () => {
    const expectedMilestones = [...MILESTONE_IDS].sort();
    const expectedCategories = [...SKILL_CATEGORY_IDS].sort();

    for (const lang of SUPPORTED_LANGS) {
      expect(
        Object.keys(DICTIONARIES[lang].experience.milestones).sort()
      ).toEqual(expectedMilestones);
      expect(Object.keys(DICTIONARIES[lang].stack.categories).sort()).toEqual(
        expectedCategories
      );
    }
  });

  it("covers every project slug in both locales without orphan entries", () => {
    const expectedSlugs = [...PROJECT_SLUGS].sort();

    for (const lang of SUPPORTED_LANGS) {
      const itemSlugs = Object.keys(DICTIONARIES[lang].projects.items).sort();
      expect(itemSlugs).toEqual(expectedSlugs);

      for (const slug of PROJECT_SLUGS) {
        expect(
          DICTIONARIES[lang].projects.items[slug].description.trim().length
        ).toBeGreaterThan(0);
        expect(
          DICTIONARIES[lang].projects.items[slug].imageAlt.trim().length
        ).toBeGreaterThan(0);
      }
    }
  });
});

import { existsSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  getContactEmail,
  getHeroContacts,
  HERO_CONTACT_IDS,
  MILESTONE_IDS,
  PROFILE,
  SKILL_CATEGORY_IDS,
} from "@/data/profile";
import {
  getFeaturedProject,
  getPreviousProjects,
  getProjectBySlug,
  PROJECT_SLUGS,
  PROJECTS,
} from "@/data/projects";
import { SUPPORTED_LANGS } from "@/lib/preferences";

const RETIRED_TECHNOLOGIES = [
  "PHP",
  "Laravel",
  "Vue",
  "Nuxt",
  "Vuetify",
  "PrestaShop",
  "Redux",
  "Redux Toolkit",
  "AWS Amplify",
  "Firebase",
] as const;

function isHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function assertLocalImageExists(imageUrl: string): void {
  expect(imageUrl.startsWith("/images/")).toBe(true);
  expect(imageUrl).not.toContain("postimg");

  const assetPath = resolve(process.cwd(), "public", imageUrl.slice(1));
  expect(existsSync(assetPath)).toBe(true);
  expect(statSync(assetPath).size).toBeGreaterThan(0);
}

describe("profile data", () => {
  it("contains valid identity, local avatar asset, CV links per language, skills, and contact channels", () => {
    expect(PROFILE.name).toBe("Jonathan Kim");
    expect(PROFILE.location).toBe("Posadas, Misiones, Argentina");
    expect(PROFILE.currentCompany).toBe("Kimche");
    assertLocalImageExists(PROFILE.avatarUrl);
    expect(getContactEmail()).toBe("jonnykimbk@gmail.com");
    expect(PROFILE.cvUrl.es).toBe(
      "https://drive.google.com/file/d/1yQyp-fHjKJSGt6QrYtERDz6HOYCBu5oa/view"
    );
    expect(PROFILE.cvUrl.en).toBe(
      "https://drive.google.com/file/d/1xcha0U4QZyzAgTMpXHeB8jlUM0KZVk2j/view"
    );

    for (const lang of SUPPORTED_LANGS) {
      expect(isHttpsUrl(PROFILE.cvUrl[lang])).toBe(true);
    }

    expect(PROFILE.technicalSkills.length).toBeGreaterThan(0);
    expect(new Set(PROFILE.technicalSkills).size).toBe(
      PROFILE.technicalSkills.length
    );

    expect(PROFILE.contacts.length).toBeGreaterThan(0);
    const contactIds = PROFILE.contacts.map((c) => c.id);
    expect(new Set(contactIds).size).toBe(contactIds.length);

    for (const channel of PROFILE.contacts) {
      expect(channel.label.trim().length).toBeGreaterThan(0);
      const validHref = channel.external
        ? isHttpsUrl(channel.href)
        : channel.href.startsWith("mailto:");
      expect(validHref).toBe(true);
    }
  });

  it("groups technical skills into all expected categories without duplicates", () => {
    const categoryIds = PROFILE.skillGroups.map((group) => group.id);
    expect(categoryIds).toEqual([...SKILL_CATEGORY_IDS]);

    const flattened = PROFILE.skillGroups.flatMap((group) => group.skills);
    expect(new Set(flattened).size).toBe(flattened.length);
    expect(PROFILE.technicalSkills).toEqual(flattened);

    for (const group of PROFILE.skillGroups) {
      expect(group.skills.length).toBeGreaterThan(0);
    }

    for (const retired of RETIRED_TECHNOLOGIES) {
      expect(PROFILE.technicalSkills).not.toContain(retired);
    }
  });

  it("exposes structured milestones and hero quick links in deterministic order", () => {
    expect(PROFILE.milestones.map((m) => m.id)).toEqual([...MILESTONE_IDS]);

    for (const milestone of PROFILE.milestones) {
      expect(["experience", "education"]).toContain(milestone.kind);
      for (const retired of RETIRED_TECHNOLOGIES) {
        expect(milestone.tags).not.toContain(retired);
      }
    }

    expect(getHeroContacts().map((channel) => channel.id)).toEqual([
      ...HERO_CONTACT_IDS,
    ]);
  });
});

describe("projects data", () => {
  it("curates 3 projects with dollar-blue as the single featured project", () => {
    expect(PROJECTS).toHaveLength(3);

    const slugs = PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(PROJECTS.length);
    expect(slugs).toEqual([...PROJECT_SLUGS]);

    const featured = PROJECTS.filter((project) => project.featured);
    expect(featured).toHaveLength(1);
    expect(getFeaturedProject().slug).toBe("dollar-blue");
    expect(getFeaturedProject().period).toBe("05/2023");
    expect(getFeaturedProject().updatedAt).toBe("12/2026");

    const previous = getPreviousProjects();
    expect(previous).toHaveLength(2);
    expect(previous.map((project) => project.slug)).toEqual([
      "rick-and-morty",
      "devs-learning",
    ]);
  });

  it("ensures every project has valid metadata, non-empty stack without retired tech, HTTPS links, and local image assets", () => {
    for (const project of PROJECTS) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.period.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      for (const retired of RETIRED_TECHNOLOGIES) {
        expect(project.stack).not.toContain(retired);
      }
      expect(isHttpsUrl(project.deployUrl)).toBe(true);
      expect(isHttpsUrl(project.repoUrl)).toBe(true);
      assertLocalImageExists(project.imageUrl);
      expect(project.imageWidth).toBeGreaterThan(0);
      expect(project.imageHeight).toBeGreaterThan(0);
      expect(getProjectBySlug(project.slug)).toEqual(project);
    }
  });

  it("keeps public/images free of orphan assets", () => {
    const referencedAssets = [
      PROFILE.avatarUrl,
      ...PROJECTS.map((project) => project.imageUrl),
    ]
      .map((url) => url.replace(/^\/images\//, ""))
      .sort();

    const actualAssets = readdirSync(
      resolve(process.cwd(), "public/images")
    ).sort();

    expect(actualAssets).toEqual(referencedAssets);
  });
});

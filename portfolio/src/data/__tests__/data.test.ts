import { describe, expect, it } from "vitest";
import { PROFILE } from "@/data/profile";
import {
  getFeaturedProject,
  getPreviousProjects,
  getProjectBySlug,
  PROJECT_SLUGS,
  PROJECTS,
} from "@/data/projects";
import { SUPPORTED_LANGS } from "@/lib/preferences";

function isHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

describe("profile data", () => {
  it("contains valid identity, CV links per language, skills, and contact channels", () => {
    expect(PROFILE.name.trim().length).toBeGreaterThan(0);
    expect(PROFILE.location.trim().length).toBeGreaterThan(0);
    expect(isHttpsUrl(PROFILE.avatarUrl)).toBe(true);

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
});

describe("projects data", () => {
  it("preserves all 5 projects with dollar-blue as the single featured project", () => {
    expect(PROJECTS).toHaveLength(5);

    const slugs = PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(PROJECTS.length);
    expect(slugs).toEqual([...PROJECT_SLUGS]);

    const featured = PROJECTS.filter((project) => project.featured);
    expect(featured).toHaveLength(1);
    expect(getFeaturedProject().slug).toBe("dollar-blue");
    expect(getFeaturedProject().period).toBe("05/2023");
    expect(getFeaturedProject().updatedAt).toBe("12/2026");

    const previous = getPreviousProjects();
    expect(previous).toHaveLength(4);
    expect(previous.map((project) => project.slug)).toEqual([
      "rick-and-morty",
      "quiz",
      "devs-learning",
      "pokedex",
    ]);
  });

  it("ensures every project has valid metadata, non-empty stack, and HTTPS links", () => {
    for (const project of PROJECTS) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.period.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(isHttpsUrl(project.deployUrl)).toBe(true);
      expect(isHttpsUrl(project.repoUrl)).toBe(true);
      expect(isHttpsUrl(project.imageUrl)).toBe(true);
      expect(getProjectBySlug(project.slug)).toEqual(project);
    }
  });
});

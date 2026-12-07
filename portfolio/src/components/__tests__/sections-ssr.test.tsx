import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { SUPPORTED_LANGS } from "@/lib/preferences";

function escapeHtmlText(text: string): string {
  return text.replace(/&/g, "&amp;");
}

describe("portfolio sections SSR markup", () => {
  it.each(SUPPORTED_LANGS)(
    "renders Hero with h1, value proposition, localized CV URL, and quick links in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const html = renderToStaticMarkup(
        <HeroSection lang={lang} hero={dict.hero} />
      );

      expect(html).toContain("<h1");
      expect(html).toContain(PROFILE.name);
      expect(html).toContain(PROFILE.location);
      expect(html).toContain(dict.hero.projectsCta);
      expect(html).toContain(`href="${PROFILE.cvUrl[lang]}"`);
      expect(html).toContain('href="#projects"');
      expect(html).toContain("GitHub");
      expect(html).toContain("LinkedIn");
      expect(html).toContain("Email");
    }
  );

  it.each(SUPPORTED_LANGS)(
    "renders structured Experience milestones and categorized Stack in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const experienceHtml = renderToStaticMarkup(
        <ExperienceSection experience={dict.experience} />
      );
      const stackHtml = renderToStaticMarkup(<StackSection stack={dict.stack} />);

      expect(experienceHtml).toContain('id="experience"');
      expect(experienceHtml).toContain(escapeHtmlText(dict.experience.title));
      for (const milestone of PROFILE.milestones) {
        expect(experienceHtml).toContain(
          escapeHtmlText(dict.experience.milestones[milestone.id].title)
        );
      }

      expect(stackHtml).toContain('id="stack"');
      for (const group of PROFILE.skillGroups) {
        expect(stackHtml).toContain(
          escapeHtmlText(dict.stack.categories[group.id])
        );
        for (const skill of group.skills) {
          expect(stackHtml).toContain(escapeHtmlText(skill));
        }
      }
    }
  );

  it("renders Projects and Contact sections with safe external link attributes", () => {
    const dict = getDictionary("es");
    const projectsHtml = renderToStaticMarkup(
      <ProjectsSection projects={dict.projects} />
    );
    const contactHtml = renderToStaticMarkup(
      <ContactSection contact={dict.contact} />
    );

    expect(projectsHtml).toContain('id="projects"');
    expect(projectsHtml).toContain("Dollar-blue");
    expect(projectsHtml).toContain('rel="noopener noreferrer"');

    expect(contactHtml).toContain('id="contact"');
    expect(contactHtml).toContain("WhatsApp");
    expect(contactHtml).toContain("mailto:jonnykimbk@gmail.com");
  });
});

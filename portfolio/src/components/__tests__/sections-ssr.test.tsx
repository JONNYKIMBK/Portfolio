import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { getContactEmail, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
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
      expect(html).toContain(dict.hero.availability);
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
        const milestoneCopy = dict.experience.milestones[milestone.id];
        expect(experienceHtml).toContain(escapeHtmlText(milestoneCopy.title));
        for (const highlight of milestoneCopy.highlights ?? []) {
          expect(experienceHtml).toContain(escapeHtmlText(highlight));
        }
      }
      expect(experienceHtml).toContain("120 GB");
      expect(experienceHtml).toContain("USD 500");
      expect(experienceHtml).toContain("MongoDB");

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

  it.each(SUPPORTED_LANGS)(
    "renders Projects showcase with featured dollar-blue, earlier projects, and localized next/image alts in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const projectsHtml = renderToStaticMarkup(
        <ProjectsSection projects={dict.projects} />
      );

      expect(projectsHtml).toContain('id="projects"');
      expect(projectsHtml).toContain(dict.projects.featuredBadge);
      expect(projectsHtml).toContain(dict.projects.featuredHeading);
      expect(projectsHtml).toContain(dict.projects.previousHeading);
      expect(projectsHtml).toContain('rel="noopener noreferrer"');
      expect(projectsHtml).not.toContain("postimg.cc");
      expect(projectsHtml).not.toContain("Quiz");
      expect(projectsHtml).not.toContain("Pokedex");

      for (const project of PROJECTS) {
        expect(projectsHtml).toContain(escapeHtmlText(project.title));
        expect(projectsHtml).toContain(
          `alt="${escapeHtmlText(dict.projects.items[project.slug].imageAlt)}"`
        );
        expect(projectsHtml).toContain(encodeURIComponent(project.imageUrl));
        expect(projectsHtml).toContain(`width="${project.imageWidth}"`);
        expect(projectsHtml).toContain(`height="${project.imageHeight}"`);
      }
    }
  );

  it.each(SUPPORTED_LANGS)(
    "renders Contact with direct email, accessible copy control, external channels, and Footer in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const email = getContactEmail();
      const contactHtml = renderToStaticMarkup(
        <ContactSection contact={dict.contact} />
      );
      const footerHtml = renderToStaticMarkup(
        <Footer profileName={PROFILE.name} footer={dict.footer} />
      );

      expect(contactHtml).toContain('id="contact"');
      expect(contactHtml).toContain(email);
      expect(contactHtml).toContain(`href="mailto:${email}"`);
      expect(contactHtml).toContain(dict.contact.copyEmailLabel);
      expect(contactHtml).toContain(
        `aria-label="${dict.contact.copyEmailAriaLabel}"`
      );
      expect(contactHtml).toContain('aria-live="polite"');
      expect(contactHtml).toContain('role="status"');
      expect(contactHtml).toContain("LinkedIn");
      expect(contactHtml).toContain("GitHub");
      expect(contactHtml).toContain("WhatsApp");

      expect(footerHtml).toContain("<footer");
      expect(footerHtml).toContain(PROFILE.name);
      expect(footerHtml).toContain(dict.footer.builtWith);
      expect(footerHtml).toContain(dict.footer.backToTop);
      expect(footerHtml).toContain('href="#top"');
      expect(footerHtml).toContain('aria-label="GitHub"');
      expect(footerHtml).toContain('aria-label="LinkedIn"');
      expect(footerHtml).toContain('rel="noopener noreferrer"');
    }
  );
});

import { cookies } from "next/headers";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { readPreferencesFromCookies } from "@/lib/preferences";
import { buildPersonJsonLd, serializeJsonLd } from "@/lib/seo";

export default async function HomePage() {
  const { lang, theme } = readPreferencesFromCookies(await cookies());
  const dict = getDictionary(lang);
  const personJsonLd = serializeJsonLd(buildPersonJsonLd(lang));

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground focus:shadow-lg"
      >
        {dict.skipToContent}
      </a>

      <Navbar
        profileName={PROFILE.name}
        lang={lang}
        theme={theme}
        nav={dict.nav}
        controls={dict.controls}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-4 pb-20 outline-none sm:px-6 md:gap-20"
      >
        <HeroSection lang={lang} hero={dict.hero} />
        <ExperienceSection experience={dict.experience} />
        <StackSection stack={dict.stack} />
        <ProjectsSection projects={dict.projects} />
        <ContactSection contact={dict.contact} />
      </main>

      <Footer profileName={PROFILE.name} footer={dict.footer} />
    </div>
  );
}

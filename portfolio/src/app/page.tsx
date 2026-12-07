import { cookies } from "next/headers";
import { ArrowUp } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { readPreferencesFromCookies } from "@/lib/preferences";

export default async function HomePage() {
  const { lang, theme } = readPreferencesFromCookies(await cookies());
  const dict = getDictionary(lang);

  return (
    <div className="flex min-h-screen flex-col">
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

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-xs text-muted sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span translate="no" className="font-medium text-foreground">
              {PROFILE.name}
            </span>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <span>{dict.footer.builtWith}</span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-foreground"
          >
            <span>{dict.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

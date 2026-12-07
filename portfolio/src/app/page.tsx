import { cookies } from "next/headers";
import { ArrowUpRight, Code2, FileText, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getFeaturedProject, getPreviousProjects } from "@/data/projects";
import { getDictionary } from "@/i18n/dictionaries";
import { readPreferencesFromCookies } from "@/lib/preferences";

export default async function HomePage() {
  const { lang } = readPreferencesFromCookies(await cookies());
  const dict = getDictionary(lang);
  const featuredProject = getFeaturedProject();
  const previousProjects = getPreviousProjects();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-12 md:py-16">
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="text-lg text-[var(--accent)]">{dict.hero.role}</p>
            <p className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          </div>
          <a
            href={PROFILE.cvUrl[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--accent)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{dict.hero.cvLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <nav aria-label={dict.nav.ariaLabel} className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          <a href="#summary" className="hover:text-[var(--foreground)]">
            {dict.nav.summary}
          </a>
          <a href="#projects" className="hover:text-[var(--foreground)]">
            {dict.nav.projects}
          </a>
          <a href="#contact" className="hover:text-[var(--foreground)]">
            {dict.nav.contact}
          </a>
        </nav>
      </header>

      <main className="flex flex-col gap-16">
      <section id="summary" className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight">{dict.summary.title}</h2>
        <div className="space-y-3 text-base leading-relaxed text-[var(--muted)]">
          {dict.summary.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="grid gap-6 pt-2 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{dict.summary.technicalSkillsTitle}</span>
            </h3>
            <ul className="flex flex-wrap gap-2">
              {PROFILE.technicalSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              {dict.summary.softSkillsTitle}
            </h3>
            <ul className="list-inside list-disc space-y-1.5 text-sm text-[var(--muted)]">
              {dict.summary.softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className="space-y-8">
        <h2 className="text-2xl font-semibold tracking-tight">{dict.projects.title}</h2>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
            {dict.projects.featuredHeading}
          </h3>
          <article className="rounded-xl border border-[var(--accent)]/50 bg-[var(--surface-elevated)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h4 className="text-xl font-semibold">{featuredProject.title}</h4>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {dict.projects.featuredBadge}
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--muted)]">
                {featuredProject.period}
                {featuredProject.updatedAt
                  ? ` · ${dict.projects.updatedLabel} ${featuredProject.updatedAt}`
                  : ""}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {dict.projects.items[featuredProject.slug].description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {featuredProject.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-xs text-[var(--muted)]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
              <a
                href={featuredProject.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.projects.deployLabel}: ${featuredProject.title}`}
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                <span>{dict.projects.deployLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.projects.repoLabel}: ${featuredProject.title}`}
                className="inline-flex items-center gap-1 text-[var(--foreground)] hover:underline"
              >
                <span>{dict.projects.repoLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
            {dict.projects.previousHeading}
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {previousProjects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-semibold">{project.title}</h4>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {project.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {dict.projects.items[project.slug].description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-xs text-[var(--muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 pt-2 text-sm font-medium">
                  <a
                    href={project.deployUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.projects.deployLabel}: ${project.title}`}
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    <span>{dict.projects.deployLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.projects.repoLabel}: ${project.title}`}
                    className="inline-flex items-center gap-1 text-[var(--foreground)] hover:underline"
                  >
                    <span>{dict.projects.repoLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </main>

      <footer id="contact" className="space-y-4 border-t border-[var(--border)] pt-8">
        <h2 className="text-xl font-semibold tracking-tight">{dict.contact.title}</h2>
        <ul className="flex flex-wrap gap-4">
          {PROFILE.contacts.map((channel) => (
            <li key={channel.id}>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm font-medium transition-colors hover:border-[var(--accent)]"
              >
                <span>{channel.label}</span>
                {channel.external ? (
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

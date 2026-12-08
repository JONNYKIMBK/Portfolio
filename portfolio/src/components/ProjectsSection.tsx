import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { getFeaturedProject, getPreviousProjects } from "@/data/projects";
import type { Dictionary } from "@/i18n/dictionaries";

interface ProjectsSectionProps {
  projects: Dictionary["projects"];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featuredProject = getFeaturedProject();
  const previousProjects = getPreviousProjects();
  const featuredCopy = projects.items[featuredProject.slug];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="space-y-8"
    >
      <div className="space-y-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {projects.eyebrow}
        </p>
        <h2
          id="projects-heading"
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {projects.title}
        </h2>
      </div>

      <div className="space-y-3">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {projects.featuredHeading}
        </h3>

        <article className="group overflow-hidden rounded-2xl border border-accent/40 bg-surface-elevated transition-[border-color,box-shadow,translate] duration-200 ease-out hover:border-accent/70 hover:shadow-md motion-safe:hover:-translate-y-0.5">
          <div className="grid lg:grid-cols-12 lg:items-stretch">
            <div className="flex items-center justify-center border-b border-border/80 bg-surface-subtle/60 p-3 sm:p-4 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
                <Image
                  src={featuredProject.imageUrl}
                  alt={featuredCopy.imageAlt}
                  width={featuredProject.imageWidth}
                  height={featuredProject.imageHeight}
                  sizes="(max-width: 1023px) calc(100vw - 3.5rem), 480px"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-6 lg:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{projects.featuredBadge}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted">
                    {featuredProject.period}
                    {featuredProject.updatedAt
                      ? ` · ${projects.updatedLabel} ${featuredProject.updatedAt}`
                      : ""}
                  </span>
                </div>

                <h4
                  translate="no"
                  className="mt-3 text-2xl font-semibold tracking-tight text-foreground"
                >
                  {featuredProject.title}
                </h4>

                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {featuredCopy.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {featuredProject.stack.map((tech) => (
                    <li
                      key={tech}
                      translate="no"
                      className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-4 text-sm">
                <a
                  href={featuredProject.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${projects.deployLabel}: ${featuredProject.title}`}
                  className="group/link inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 font-semibold text-accent-foreground transition-[background-color,scale] duration-200 ease-out hover:bg-accent-hover motion-safe:active:scale-[0.98]"
                >
                  <span>{projects.deployLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={featuredProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${projects.repoLabel}: ${featuredProject.title}`}
                  className="group/link inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 font-medium text-foreground transition-[color,border-color,scale] duration-200 ease-out hover:border-accent hover:text-accent motion-safe:active:scale-[0.98]"
                >
                  <span>{projects.repoLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="space-y-3">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {projects.previousHeading}
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          {previousProjects.map((project) => {
            const itemCopy = projects.items[project.slug];

            return (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated transition-[border-color,box-shadow,translate] duration-200 ease-out hover:border-border-strong hover:shadow-sm motion-safe:hover:-translate-y-0.5"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-subtle">
                  <Image
                    src={project.imageUrl}
                    alt={itemCopy.imageAlt}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    sizes="(max-width: 639px) calc(100vw - 2rem), 480px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4
                        translate="no"
                        className="text-base font-semibold tracking-tight text-foreground"
                      >
                        {project.title}
                      </h4>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                        {project.period}
                      </span>
                    </div>

                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                      {itemCopy.description}
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          translate="no"
                          className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 border-t border-border/70 pt-3 text-xs font-medium">
                    <a
                      href={project.deployUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${projects.deployLabel}: ${project.title}`}
                      className="group/link inline-flex items-center gap-1 text-accent transition-colors duration-200 hover:text-accent-hover hover:underline"
                    >
                      <span>{projects.deployLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${projects.repoLabel}: ${project.title}`}
                      className="group/link inline-flex items-center gap-1 text-foreground transition-colors duration-200 hover:text-accent hover:underline"
                    >
                      <span>{projects.repoLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

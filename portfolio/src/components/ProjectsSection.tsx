import { ArrowUpRight, Sparkles } from "lucide-react";
import { getFeaturedProject, getPreviousProjects } from "@/data/projects";
import type { Dictionary } from "@/i18n/dictionaries";

interface ProjectsSectionProps {
  projects: Dictionary["projects"];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featuredProject = getFeaturedProject();
  const previousProjects = getPreviousProjects();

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

        <article className="rounded-xl border border-accent/40 bg-surface-elevated p-5 transition-colors hover:border-accent/70 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h4
                translate="no"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                {featuredProject.title}
              </h4>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{projects.featuredBadge}</span>
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-muted">
              {featuredProject.period}
              {featuredProject.updatedAt
                ? ` · ${projects.updatedLabel} ${featuredProject.updatedAt}`
                : ""}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {projects.items[featuredProject.slug].description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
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

          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            <a
              href={featuredProject.deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projects.deployLabel}: ${featuredProject.title}`}
              className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-hover hover:underline"
            >
              <span>{projects.deployLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={featuredProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${projects.repoLabel}: ${featuredProject.title}`}
              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent hover:underline"
            >
              <span>{projects.repoLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>

      <div className="space-y-3">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {projects.previousHeading}
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          {previousProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface-elevated p-5 transition-colors hover:border-border-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4
                    translate="no"
                    className="text-lg font-semibold tracking-tight text-foreground"
                  >
                    {project.title}
                  </h4>
                  <span className="font-mono text-xs tabular-nums text-muted">
                    {project.period}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {projects.items[project.slug].description}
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

              <div className="mt-5 flex flex-wrap gap-4 border-t border-border/70 pt-3.5 text-sm font-medium">
                <a
                  href={project.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${projects.deployLabel}: ${project.title}`}
                  className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-hover hover:underline"
                >
                  <span>{projects.deployLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${projects.repoLabel}: ${project.title}`}
                  className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent hover:underline"
                >
                  <span>{projects.repoLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

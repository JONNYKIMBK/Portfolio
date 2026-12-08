import { Briefcase, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

interface ExperienceSectionProps {
  experience: Dictionary["experience"];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="space-y-8"
    >
      <div className="space-y-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {experience.eyebrow}
        </p>
        <h2
          id="experience-heading"
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {experience.title}
        </h2>
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {experience.intro}
        </p>
      </div>

      <ol className="grid gap-4">
        {PROFILE.milestones.map((milestone) => {
          const copy = experience.milestones[milestone.id];
          const isWork = milestone.kind === "experience";

          return (
            <li
              key={milestone.id}
              className="rounded-xl border border-border bg-surface-elevated p-5 transition-[border-color,box-shadow] duration-200 ease-out hover:border-border-strong hover:shadow-sm sm:p-6"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {copy.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">
                    {copy.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end sm:pt-0.5">
                  <span className="font-mono text-xs font-medium tabular-nums text-muted">
                    {copy.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted">
                    {isWork ? (
                      <Briefcase
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                    ) : (
                      <GraduationCap
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{experience.kindLabels[milestone.kind]}</span>
                  </span>
                </div>
              </div>

              <div className="mt-3 max-w-3xl space-y-2.5">
                <p className="text-pretty text-sm leading-relaxed text-muted">
                  {copy.summary}
                </p>

                {copy.highlights && copy.highlights.length > 0 ? (
                  <ul className="space-y-1.5 pt-0.5 text-sm leading-relaxed text-muted">
                    {copy.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {milestone.tags.length > 0 ? (
                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {milestone.tags.map((tag) => (
                      <li
                        key={tag}
                        translate="no"
                        className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-elevated px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {experience.softSkillsTitle}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {experience.softSkills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-foreground"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

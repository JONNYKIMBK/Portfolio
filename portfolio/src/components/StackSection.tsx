import { Cloud, Database, Layers, Server } from "lucide-react";
import { PROFILE, type SkillCategoryId } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

interface StackSectionProps {
  stack: Dictionary["stack"];
}

function CategoryIcon({ category }: { category: SkillCategoryId }) {
  switch (category) {
    case "frontendMobile":
      return <Layers className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "backend":
      return <Server className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "dataTesting":
      return <Database className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "cloudAi":
      return <Cloud className="h-4 w-4 text-accent" aria-hidden="true" />;
  }
}

export function StackSection({ stack }: StackSectionProps) {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="space-y-8">
      <div className="space-y-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {stack.eyebrow}
        </p>
        <h2
          id="stack-heading"
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {stack.title}
        </h2>
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {stack.intro}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PROFILE.skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-border bg-surface-elevated p-5 transition-[border-color,box-shadow] duration-200 ease-out hover:border-border-strong hover:shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
                <CategoryIcon category={group.id} />
                <span>{stack.categories[group.id]}</span>
              </h3>
              <span className="font-mono text-xs tabular-nums text-muted">
                {group.skills.length}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  translate="no"
                  className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

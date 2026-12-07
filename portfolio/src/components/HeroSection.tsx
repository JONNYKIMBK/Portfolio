import { ArrowRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { getHeroContacts, PROFILE } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Lang } from "@/lib/preferences";

interface HeroSectionProps {
  lang: Lang;
  hero: Dictionary["hero"];
}

export function HeroSection({ lang, hero }: HeroSectionProps) {
  const quickLinks = getHeroContacts();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border py-14 sm:py-20"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <p className="font-mono font-medium uppercase tracking-[0.16em] text-accent">
          {hero.role}
        </p>
        <span aria-hidden="true" className="hidden text-border-strong sm:inline">
          /
        </span>
        <p className="inline-flex items-center gap-1.5 text-muted">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{PROFILE.location}</span>
        </p>
        <span aria-hidden="true" className="hidden text-border-strong sm:inline">
          /
        </span>
        <p className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          <span>{hero.availability}</span>
        </p>
      </div>

      <h1
        id="hero-heading"
        translate="no"
        className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
      >
        {PROFILE.name}
      </h1>

      <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
        {hero.valueProposition}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          <span>{hero.projectsCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          href={PROFILE.cvUrl[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>{hero.cvLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <ul
        aria-label={hero.quickLinksLabel}
        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/70 pt-6"
      >
        {quickLinks.map((channel) => (
          <li key={channel.id}>
            <a
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <SocialIcon id={channel.id} className="h-4 w-4" />
              <span>{channel.label}</span>
              {channel.external ? (
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

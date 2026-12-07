import { ArrowUpRight } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { PROFILE } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

interface ContactSectionProps {
  contact: Dictionary["contact"];
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8"
    >
      <div className="space-y-2.5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {contact.eyebrow}
        </p>
        <h2
          id="contact-heading"
          className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {contact.title}
        </h2>
        <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {contact.description}
        </p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-3">
        {PROFILE.contacts.map((channel) => (
          <li key={channel.id}>
            <a
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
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

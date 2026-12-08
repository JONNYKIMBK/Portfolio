import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SocialIcon } from "@/components/SocialIcon";
import { getContactEmail, PROFILE } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

interface ContactSectionProps {
  contact: Dictionary["contact"];
}

export function ContactSection({ contact }: ContactSectionProps) {
  const email = getContactEmail();
  const externalChannels = PROFILE.contacts.filter((channel) => channel.external);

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

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent">
            <SocialIcon id="email" className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">
              {contact.emailLabel}
            </p>
            <a
              href={`mailto:${email}`}
              translate="no"
              className="block break-all font-mono text-sm font-medium text-foreground transition-colors hover:text-accent hover:underline"
            >
              {email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:justify-end">
          <CopyEmailButton
            email={email}
            copyLabel={contact.copyEmailLabel}
            copyAriaLabel={contact.copyEmailAriaLabel}
            copiedLabel={contact.emailCopiedLabel}
            copiedAnnouncement={contact.emailCopiedAnnouncement}
            errorAnnouncement={contact.emailCopyErrorAnnouncement}
          />
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-[background-color,scale] duration-200 ease-out hover:bg-accent-hover motion-safe:active:scale-[0.98]"
          >
            <span>{contact.sendEmailLabel}</span>
          </a>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-3">
        {externalChannels.map((channel) => (
          <li key={channel.id}>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-[color,border-color,scale] duration-200 ease-out hover:border-accent hover:text-accent motion-safe:active:scale-[0.98]"
            >
              <SocialIcon id={channel.id} className="h-4 w-4" />
              <span>{channel.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

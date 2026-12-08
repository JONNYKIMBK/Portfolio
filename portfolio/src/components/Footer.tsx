import { ArrowUp } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { PROFILE } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";

interface FooterProps {
  profileName: string;
  footer: Dictionary["footer"];
}

export function Footer({ profileName, footer }: FooterProps) {
  const socialLinks = PROFILE.contacts.filter(
    (channel) => channel.id === "github" || channel.id === "linkedin"
  );

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-xs text-muted sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span translate="no" className="font-medium text-foreground">
            {profileName}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span>{footer.builtWith}</span>
        </div>

        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-2">
            {socialLinks.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={channel.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <SocialIcon id={channel.id} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 font-medium text-muted transition-colors duration-200 hover:text-foreground"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

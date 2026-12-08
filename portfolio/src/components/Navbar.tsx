"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Lang, Theme } from "@/lib/preferences";
import { PreferenceControls } from "@/components/PreferenceControls";

interface NavbarProps {
  profileName: string;
  lang: Lang;
  theme: Theme;
  nav: Dictionary["nav"];
  controls: Dictionary["controls"];
}

export function Navbar({
  profileName,
  lang,
  theme,
  nav,
  controls,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "#experience", label: nav.experience },
    { href: "#stack", label: nav.stack },
    { href: "#projects", label: nav.projects },
    { href: "#contact", label: nav.contact },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#top"
          title={nav.homeAriaLabel}
          className="group inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-colors duration-200 hover:text-accent"
        >
          <span
            aria-hidden="true"
            translate="no"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface-elevated font-mono text-xs font-semibold text-accent transition-colors duration-200 group-hover:border-accent/60"
          >
            JK
          </span>
          <span translate="no" className="truncate">
            {profileName}
          </span>
        </a>

        <div className="flex items-center gap-3 md:gap-5">
          <nav
            aria-label={nav.ariaLabel}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <PreferenceControls
            initialLang={lang}
            initialTheme={theme}
            labels={controls}
          />

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? nav.closeMenuLabel : nav.openMenuLabel}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-foreground md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-menu"
          className="overscroll-contain border-t border-border bg-surface/95 px-4 py-3 backdrop-blur-md md:hidden"
        >
          <nav aria-label={nav.ariaLabel} className="mx-auto flex max-w-5xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

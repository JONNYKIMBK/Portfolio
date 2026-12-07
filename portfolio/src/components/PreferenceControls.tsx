"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  applyClientLang,
  applyClientTheme,
  SUPPORTED_LANGS,
  type Lang,
  type Theme,
} from "@/lib/preferences";

interface PreferenceControlsProps {
  initialLang: Lang;
  initialTheme: Theme;
  labels: Dictionary["controls"];
}

export function PreferenceControls({
  initialLang,
  initialTheme,
  labels,
}: PreferenceControlsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticLang, setOptimisticLang] = useOptimistic<Lang, Lang>(
    initialLang,
    (_current, nextLang) => nextLang
  );
  const [theme, setTheme] = useState<Theme>(initialTheme);

  const handleLanguageChange = (nextLang: Lang) => {
    if (nextLang === optimisticLang) {
      return;
    }

    applyClientLang(nextLang);

    startTransition(() => {
      setOptimisticLang(nextLang);
      router.refresh();
    });
  };

  const handleThemeToggle = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyClientTheme(nextTheme);

    startTransition(() => {
      router.refresh();
    });
  };

  const isDark = theme === "dark";

  return (
    <div className="flex items-center gap-2">
      <div
        role="group"
        aria-label={labels.languageGroupLabel}
        aria-busy={isPending}
        className="inline-flex items-center rounded-lg border border-border bg-surface-elevated p-0.5"
      >
        {SUPPORTED_LANGS.map((option) => {
          const isActive = optimisticLang === option;
          const ariaLabel =
            option === "es" ? labels.switchToSpanish : labels.switchToEnglish;

          return (
            <button
              key={option}
              type="button"
              translate="no"
              aria-pressed={isActive}
              aria-label={ariaLabel}
              onClick={() => handleLanguageChange(option)}
              className={`rounded-md px-2 py-1 font-mono text-xs font-medium uppercase tracking-wide transition-colors ${
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleThemeToggle}
        aria-label={
          isDark ? labels.switchToLightTheme : labels.switchToDarkTheme
        }
        title={isDark ? labels.switchToLightTheme : labels.switchToDarkTheme}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors hover:border-border-strong hover:text-foreground"
      >
        {isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

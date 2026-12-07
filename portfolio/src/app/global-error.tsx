"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import {
  DEFAULT_LANG,
  DEFAULT_THEME,
  type Lang,
  readPreferencesFromCookieHeader,
  type Theme,
} from "@/lib/preferences";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const subscribeNoop = () => () => {};

function readDocumentCookieSafely(): string {
  try {
    return document.cookie;
  } catch {
    return "";
  }
}

function getClientLang(): Lang {
  return readPreferencesFromCookieHeader(readDocumentCookieSafely()).lang;
}

function getClientTheme(): Theme {
  return readPreferencesFromCookieHeader(readDocumentCookieSafely()).theme;
}

function getServerLang(): Lang {
  return DEFAULT_LANG;
}

function getServerTheme(): Theme {
  return DEFAULT_THEME;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const lang = useSyncExternalStore(subscribeNoop, getClientLang, getServerLang);
  const theme = useSyncExternalStore(
    subscribeNoop,
    getClientTheme,
    getServerTheme
  );
  const dict = getDictionary(lang);

  return (
    <html lang={lang} data-theme={theme}>
      <head>
        <title>{`${dict.error.title} | ${PROFILE.name}`}</title>
      </head>
      <body className="min-h-screen bg-surface text-foreground antialiased selection:bg-accent/25 selection:text-foreground">
        <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-4 py-16 sm:px-6">
          <div
            role="alert"
            className="w-full max-w-lg rounded-2xl border border-border bg-surface-elevated p-8 shadow-sm sm:p-10"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                translate="no"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle font-mono text-xs font-semibold text-accent"
              >
                JK
              </span>
              <span translate="no" className="text-sm font-semibold text-foreground">
                {PROFILE.name}
              </span>
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {dict.error.eyebrow}
            </p>
            <h1 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {dict.error.title}
            </h1>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
              {dict.error.description}
            </p>

            {error?.digest ? (
              <p className="mt-4 font-mono text-xs text-muted">
                ID: <span translate="no">{error.digest}</span>
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{dict.error.retryLabel}</span>
              </button>

              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{dict.error.backHomeLabel}</span>
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

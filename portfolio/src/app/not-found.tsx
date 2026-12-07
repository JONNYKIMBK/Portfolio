import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowLeft } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { readPreferencesFromCookies } from "@/lib/preferences";

export default async function NotFound() {
  const { lang } = readPreferencesFromCookies(await cookies());
  const dict = getDictionary(lang);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface-elevated p-8 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5">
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
          <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 font-mono text-xs font-semibold text-accent">
            {dict.notFound.code}
          </span>
        </div>

        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {dict.notFound.eyebrow}
        </p>
        <h1 className="mt-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {dict.notFound.title}
        </h1>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {dict.notFound.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.notFound.backHomeLabel}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

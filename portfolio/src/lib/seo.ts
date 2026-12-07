import type { Metadata } from "next";
import { getContactEmail, PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import type { Lang } from "@/lib/preferences";

export const SITE_URL = "https://jonathan-kim-portfolio.vercel.app";
export const SITE_HOST = new URL(SITE_URL).host;

const OG_LOCALES: Record<Lang, string> = {
  es: "es_AR",
  en: "en_US",
};

const OG_STACK_PRIORITY = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "AWS",
] as const;

export const OG_FEATURED_STACK: readonly string[] = OG_STACK_PRIORITY.filter(
  (skill) => PROFILE.technicalSkills.includes(skill)
);

export interface PersonJsonLd {
  "@context": "https://schema.org";
  "@type": "Person";
  "@id": string;
  name: string;
  url: string;
  image: string;
  jobTitle: string;
  description: string;
  email: string;
  homeLocation: {
    "@type": "Place";
    name: string;
  };
  worksFor: {
    "@type": "Organization";
    name: string;
  };
  sameAs: string[];
  knowsAbout: string[];
}

export function buildSiteMetadata(lang: Lang): Metadata {
  const dict = getDictionary(lang);
  const alternateLocale = (Object.keys(OG_LOCALES) as Lang[])
    .filter((code) => code !== lang)
    .map((code) => OG_LOCALES[code]);

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    creator: PROFILE.name,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: PROFILE.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: OG_LOCALES[lang],
      alternateLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export function buildPersonJsonLd(lang: Lang): PersonJsonLd {
  const dict = getDictionary(lang);
  const sameAs = PROFILE.contacts
    .filter((channel) => channel.id === "linkedin" || channel.id === "github")
    .map((channel) => channel.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.avatarUrl}`,
    jobTitle: dict.hero.role,
    description: dict.meta.description,
    email: `mailto:${getContactEmail()}`,
    homeLocation: {
      "@type": "Place",
      name: PROFILE.location,
    },
    worksFor: {
      "@type": "Organization",
      name: PROFILE.currentCompany,
    },
    sameAs,
    knowsAbout: [...PROFILE.technicalSkills],
  };
}

export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "null").replace(/</g, "\\u003c");
}

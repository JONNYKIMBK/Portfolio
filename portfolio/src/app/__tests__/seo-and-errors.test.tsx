import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ErrorPage from "@/app/error";
import GlobalError from "@/app/global-error";
import NotFound from "@/app/not-found";
import OpenGraphImage, {
  alt as ogAlt,
  contentType as ogContentType,
  size as ogSize,
} from "@/app/opengraph-image";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getContactEmail, PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import {
  DEFAULT_LANG,
  PREFERENCE_COOKIES,
  SUPPORTED_LANGS,
} from "@/lib/preferences";
import {
  buildPersonJsonLd,
  buildSiteMetadata,
  OG_FEATURED_STACK,
  serializeJsonLd,
  SITE_URL,
} from "@/lib/seo";

const cookieValues = new Map<string, string>();

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: (name: string) => {
      const value = cookieValues.get(name);
      return value !== undefined ? { value } : undefined;
    },
  })),
}));

describe("SEO routes and metadata", () => {
  it("generates a valid sitemap containing the canonical site URL", () => {
    const entries = sitemap();

    expect(entries).toHaveLength(1);
    expect(entries[0]?.url).toBe(SITE_URL);
    expect(entries[0]?.lastModified).toBeInstanceOf(Date);
    expect(entries[0]?.priority).toBe(1);
  });

  it("generates robots rules allowing crawling and referencing the sitemap", () => {
    const config = robots();

    expect(config.rules).toEqual({
      userAgent: "*",
      allow: "/",
    });
    expect(config.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(config.host).toBe(SITE_URL);
  });

  it.each(SUPPORTED_LANGS)(
    "builds localized metadata with metadataBase, canonical, OpenGraph, and Twitter card in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const metadata = buildSiteMetadata(lang);

      expect(metadata.metadataBase).toEqual(new URL(SITE_URL));
      expect(metadata.title).toBe(dict.meta.title);
      expect(metadata.description).toBe(dict.meta.description);
      expect(metadata.alternates?.canonical).toBe("/");
      expect(metadata.openGraph).toMatchObject({
        type: "website",
        url: "/",
        siteName: PROFILE.name,
        title: dict.meta.title,
        description: dict.meta.description,
        locale: lang === "es" ? "es_AR" : "en_US",
        alternateLocale: [lang === "es" ? "en_US" : "es_AR"],
      });
      expect(metadata.twitter).toMatchObject({
        card: "summary_large_image",
        title: dict.meta.title,
        description: dict.meta.description,
      });
    }
  );

  it.each(SUPPORTED_LANGS)(
    "builds schema.org Person JSON-LD strictly from profile data in %s",
    (lang) => {
      const dict = getDictionary(lang);
      const jsonLd = buildPersonJsonLd(lang);

      expect(jsonLd["@context"]).toBe("https://schema.org");
      expect(jsonLd["@type"]).toBe("Person");
      expect(jsonLd["@id"]).toBe(`${SITE_URL}/#person`);
      expect(jsonLd.name).toBe(PROFILE.name);
      expect(jsonLd.url).toBe(SITE_URL);
      expect(jsonLd.image).toBe(`${SITE_URL}${PROFILE.avatarUrl}`);
      expect(jsonLd.jobTitle).toBe(dict.hero.role);
      expect(jsonLd.description).toBe(dict.meta.description);
      expect(jsonLd.email).toBe(`mailto:${getContactEmail()}`);
      expect(jsonLd.homeLocation).toEqual({
        "@type": "Place",
        name: PROFILE.location,
      });
      expect(jsonLd.worksFor).toEqual({
        "@type": "Organization",
        name: PROFILE.currentCompany,
      });
      expect(jsonLd.sameAs).toEqual([
        "https://www.linkedin.com/in/jonathan-kim-bk/",
        "https://github.com/JONNYKIMBK",
      ]);
      expect(jsonLd.knowsAbout).toEqual(PROFILE.technicalSkills);
      expect(jsonLd.knowsAbout).not.toContain("Redux");
      expect(jsonLd.knowsAbout).not.toContain("Vue");
    }
  );

  it("escapes < characters safely when serializing JSON-LD", () => {
    const serialized = serializeJsonLd({
      bio: "</script><script>alert(1)</script>",
    });

    expect(serialized).not.toContain("<");
    expect(serialized).toContain("\\u003c/script>");
    expect(JSON.parse(serialized)).toEqual({
      bio: "</script><script>alert(1)</script>",
    });
  });
});

describe("Open Graph dynamic image", () => {
  it("exposes valid metadata and generates a PNG response", async () => {
    expect(ogSize).toEqual({ width: 1200, height: 630 });
    expect(ogContentType).toBe("image/png");
    expect(ogAlt).toContain(PROFILE.name);
    expect(OG_FEATURED_STACK.length).toBeGreaterThan(0);
    for (const skill of OG_FEATURED_STACK) {
      expect(PROFILE.technicalSkills).toContain(skill);
    }

    const response = OpenGraphImage();
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("image/png");

    const bytes = new Uint8Array(await response.arrayBuffer());
    expect(bytes.byteLength).toBeGreaterThan(5000);
    expect(Array.from(bytes.slice(0, 8))).toEqual([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
  });
});

describe("error and 404 pages", () => {
  it.each(SUPPORTED_LANGS)(
    "renders localized 404 page with heading and home link in %s",
    async (lang) => {
      cookieValues.clear();
      cookieValues.set(PREFERENCE_COOKIES.lang, lang);

      const dict = getDictionary(lang);
      const element = await NotFound();
      const html = renderToStaticMarkup(element);

      expect(html).toContain("<main");
      expect(html).toContain("<h1");
      expect(html).toContain(dict.notFound.code);
      expect(html).toContain(dict.notFound.title);
      expect(html).toContain(dict.notFound.backHomeLabel);
      expect(html).toContain('href="/"');
    }
  );

  it("renders route error page with alert role, retry action, home link, and digest", () => {
    const dict = getDictionary(DEFAULT_LANG);
    const error = Object.assign(new Error("Boom"), { digest: "err-1234" });
    const html = renderToStaticMarkup(
      <ErrorPage error={error} reset={() => undefined} />
    );

    expect(html).toContain('role="alert"');
    expect(html).toContain("<h1");
    expect(html).toContain(dict.error.title);
    expect(html).toContain(dict.error.retryLabel);
    expect(html).toContain(dict.error.backHomeLabel);
    expect(html).toContain("err-1234");
    expect(html).toContain('href="/"');
  });

  it("renders global error page with standalone html/body, dark fallback, and recovery actions", () => {
    const dict = getDictionary(DEFAULT_LANG);
    const error = Object.assign(new Error("Fatal"), { digest: "global-99" });
    const html = renderToStaticMarkup(
      <GlobalError error={error} reset={() => undefined} />
    );

    expect(html).toContain(`<html lang="${DEFAULT_LANG}" data-theme="dark"`);
    expect(html).toContain(`<title>${dict.error.title} | ${PROFILE.name}</title>`);
    expect(html).toContain("<body");
    expect(html).toContain('role="alert"');
    expect(html).toContain(dict.error.title);
    expect(html).toContain(dict.error.retryLabel);
    expect(html).toContain(dict.error.backHomeLabel);
    expect(html).toContain("global-99");
    expect(html).toContain('href="/"');
  });
});

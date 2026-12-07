import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyClientLang,
  applyClientTheme,
  buildLangCookie,
  buildPreferenceCookie,
  buildThemeCookie,
  DEFAULT_LANG,
  DEFAULT_THEME,
  isValidLang,
  isValidTheme,
  parseCookieHeader,
  parseLang,
  parseTheme,
  PREFERENCE_COOKIE_MAX_AGE,
  PREFERENCE_COOKIES,
  readPreferencesFromCookieHeader,
  readPreferencesFromCookies,
  THEME_SURFACE_COLORS,
  writeClientPreferenceCookie,
} from "@/lib/preferences";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("preferences helpers", () => {
  it("validates supported languages and themes", () => {
    expect(isValidLang("es")).toBe(true);
    expect(isValidLang("en")).toBe(true);
    expect(isValidLang("fr")).toBe(false);
    expect(isValidLang(null)).toBe(false);

    expect(isValidTheme("dark")).toBe(true);
    expect(isValidTheme("light")).toBe(true);
    expect(isValidTheme("blue")).toBe(false);
    expect(isValidTheme(undefined)).toBe(false);
  });

  it("normalizes valid values and falls back to defaults for invalid input", () => {
    expect(parseLang(" EN ")).toBe("en");
    expect(parseLang("es")).toBe("es");
    expect(parseLang("pt")).toBe(DEFAULT_LANG);
    expect(parseLang("")).toBe(DEFAULT_LANG);
    expect(parseLang(undefined)).toBe(DEFAULT_LANG);

    expect(parseTheme(" LIGHT ")).toBe("light");
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("sepia")).toBe(DEFAULT_THEME);
    expect(parseTheme(null)).toBe(DEFAULT_THEME);
  });

  it("parses cookie headers keeping the first occurrence and ignoring prototype keys", () => {
    const parsed = parseCookieHeader(
      `${PREFERENCE_COOKIES.lang}=en; ${PREFERENCE_COOKIES.lang}=es; ${PREFERENCE_COOKIES.theme}=light; token=abc=def; broken=%E0%A4%A; __proto__=polluted; constructor=bad; prototype=bad; invalidEntry`
    );

    expect(parsed[PREFERENCE_COOKIES.lang]).toBe("en");
    expect(parsed[PREFERENCE_COOKIES.theme]).toBe("light");
    expect(parsed.token).toBe("abc=def");
    expect(parsed.broken).toBe("%E0%A4%A");
    expect(Object.prototype.hasOwnProperty.call(parsed, "__proto__")).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(parsed, "constructor")).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(parsed, "prototype")).toBe(false);
    expect(parsed.invalidEntry).toBeUndefined();
    expect(parseCookieHeader(null)).toEqual({});
  });

  it("reads preferences from a cookie store with per-field fallbacks", () => {
    const store = new Map<string, { value: string }>([
      [PREFERENCE_COOKIES.lang, { value: "en" }],
      [PREFERENCE_COOKIES.theme, { value: "invalid" }],
    ]);

    expect(readPreferencesFromCookies(store)).toEqual({
      lang: "en",
      theme: DEFAULT_THEME,
    });
  });

  it("reads preferences from raw cookie header strings", () => {
    expect(
      readPreferencesFromCookieHeader(
        `${PREFERENCE_COOKIES.lang}=en; ${PREFERENCE_COOKIES.theme}=light`
      )
    ).toEqual({
      lang: "en",
      theme: "light",
    });

    expect(readPreferencesFromCookieHeader(undefined)).toEqual({
      lang: DEFAULT_LANG,
      theme: DEFAULT_THEME,
    });
  });

  it("builds SameSite=Lax cookies and rejects invalid names or maxAge values", () => {
    expect(buildLangCookie("en")).toBe(
      `${PREFERENCE_COOKIES.lang}=en; Path=/; Max-Age=${PREFERENCE_COOKIE_MAX_AGE}; SameSite=Lax`
    );
    expect(buildThemeCookie("light", { secure: true, maxAge: 3600.9 })).toBe(
      `${PREFERENCE_COOKIES.theme}=light; Path=/; Max-Age=3600; SameSite=Lax; Secure`
    );
    expect(buildPreferenceCookie("custom", "a b")).toContain("custom=a%20b");
    expect(buildPreferenceCookie("custom", "a b")).toContain("SameSite=Lax");

    expect(() => buildPreferenceCookie("bad;name", "en")).toThrow();
    expect(() => buildPreferenceCookie("bad=name", "en")).toThrow();
    expect(() => buildPreferenceCookie("valid", "en", { maxAge: -1 })).toThrow();
    expect(() => buildPreferenceCookie("valid", "en", { maxAge: Number.NaN })).toThrow();
    expect(() =>
      buildPreferenceCookie("valid", "en", { maxAge: Number.POSITIVE_INFINITY })
    ).toThrow();
  });

  it("writes client cookies with Secure only on HTTPS and no-ops during SSR", () => {
    expect(() => writeClientPreferenceCookie(PREFERENCE_COOKIES.lang, "en")).not.toThrow();

    const mockDocument = { cookie: "" };
    vi.stubGlobal("document", mockDocument);
    vi.stubGlobal("window", { location: { protocol: "http:" } });

    writeClientPreferenceCookie(PREFERENCE_COOKIES.lang, "en");
    expect(mockDocument.cookie).toBe(
      `${PREFERENCE_COOKIES.lang}=en; Path=/; Max-Age=${PREFERENCE_COOKIE_MAX_AGE}; SameSite=Lax`
    );

    vi.stubGlobal("window", { location: { protocol: "https:" } });
    writeClientPreferenceCookie(PREFERENCE_COOKIES.theme, "light");
    expect(mockDocument.cookie).toBe(
      `${PREFERENCE_COOKIES.theme}=light; Path=/; Max-Age=${PREFERENCE_COOKIE_MAX_AGE}; SameSite=Lax; Secure`
    );
  });

  it("applies language and theme updates to document attributes, meta theme-color, and cookies", () => {
    const setAttribute = vi.fn();
    const mockDocument = {
      cookie: "",
      documentElement: {
        lang: "es",
        dataset: { theme: "dark" } as Record<string, string>,
      },
      querySelector: vi.fn(() => ({ setAttribute })),
    };

    vi.stubGlobal("document", mockDocument);
    vi.stubGlobal("window", { location: { protocol: "http:" } });

    applyClientLang("en");
    expect(mockDocument.documentElement.lang).toBe("en");
    expect(mockDocument.cookie).toContain(`${PREFERENCE_COOKIES.lang}=en`);

    applyClientTheme("light");
    expect(mockDocument.documentElement.dataset.theme).toBe("light");
    expect(mockDocument.cookie).toContain(`${PREFERENCE_COOKIES.theme}=light`);
    expect(setAttribute).toHaveBeenCalledWith(
      "content",
      THEME_SURFACE_COLORS.light
    );
  });
});

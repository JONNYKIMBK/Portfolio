export const SUPPORTED_LANGS = ["es", "en"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];

export const SUPPORTED_THEMES = ["dark", "light"] as const;
export type Theme = (typeof SUPPORTED_THEMES)[number];

export interface UserPreferences {
  lang: Lang;
  theme: Theme;
}

export interface CookieStoreLike {
  get(name: string): { value: string } | undefined;
}

export interface CookieBuildOptions {
  maxAge?: number;
  secure?: boolean;
}

export const DEFAULT_LANG: Lang = "es";
export const DEFAULT_THEME: Theme = "dark";

export const PREFERENCE_COOKIES = {
  lang: "portfolio_lang",
  theme: "portfolio_theme",
} as const;

export type PreferenceCookieName =
  (typeof PREFERENCE_COOKIES)[keyof typeof PREFERENCE_COOKIES];

export const PREFERENCE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const COOKIE_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const FORBIDDEN_COOKIE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function isValidLang(value: unknown): value is Lang {
  return typeof value === "string" && (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function isValidTheme(value: unknown): value is Theme {
  return typeof value === "string" && (SUPPORTED_THEMES as readonly string[]).includes(value);
}

export function parseLang(value: string | null | undefined): Lang {
  if (!value) {
    return DEFAULT_LANG;
  }

  const normalized = value.trim().toLowerCase();
  return isValidLang(normalized) ? normalized : DEFAULT_LANG;
}

export function parseTheme(value: string | null | undefined): Theme {
  if (!value) {
    return DEFAULT_THEME;
  }

  const normalized = value.trim().toLowerCase();
  return isValidTheme(normalized) ? normalized : DEFAULT_THEME;
}

export function parseCookieHeader(cookieHeader: string | null | undefined): Record<string, string> {
  if (!cookieHeader) {
    return {};
  }

  const result: Record<string, string> = {};

  for (const part of cookieHeader.split(";")) {
    const separatorIndex = part.indexOf("=");
    if (separatorIndex <= 0) {
      continue;
    }

    const rawName = part.slice(0, separatorIndex).trim();
    const rawValue = part.slice(separatorIndex + 1).trim();
    if (
      !rawName ||
      FORBIDDEN_COOKIE_KEYS.has(rawName) ||
      Object.prototype.hasOwnProperty.call(result, rawName)
    ) {
      continue;
    }

    try {
      result[rawName] = decodeURIComponent(rawValue);
    } catch {
      result[rawName] = rawValue;
    }
  }

  return result;
}

export function readPreferencesFromCookies(cookieStore: CookieStoreLike): UserPreferences {
  const langValue = cookieStore.get(PREFERENCE_COOKIES.lang)?.value;
  const themeValue = cookieStore.get(PREFERENCE_COOKIES.theme)?.value;

  return {
    lang: parseLang(langValue),
    theme: parseTheme(themeValue),
  };
}

export function readPreferencesFromCookieHeader(
  cookieHeader: string | null | undefined
): UserPreferences {
  const parsed = parseCookieHeader(cookieHeader);

  return {
    lang: parseLang(parsed[PREFERENCE_COOKIES.lang]),
    theme: parseTheme(parsed[PREFERENCE_COOKIES.theme]),
  };
}

export function buildPreferenceCookie(
  name: string,
  value: string,
  options: CookieBuildOptions = {}
): string {
  if (!COOKIE_NAME_PATTERN.test(name)) {
    throw new Error(`Invalid cookie name: "${name}"`);
  }

  const rawMaxAge = options.maxAge ?? PREFERENCE_COOKIE_MAX_AGE;
  if (!Number.isFinite(rawMaxAge) || rawMaxAge < 0) {
    throw new Error(`Invalid cookie maxAge: ${String(rawMaxAge)}`);
  }

  const maxAge = Math.floor(rawMaxAge);
  const segments = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "SameSite=Lax",
  ];

  if (options.secure) {
    segments.push("Secure");
  }

  return segments.join("; ");
}

export function buildLangCookie(lang: Lang, options: CookieBuildOptions = {}): string {
  return buildPreferenceCookie(PREFERENCE_COOKIES.lang, lang, options);
}

export function buildThemeCookie(theme: Theme, options: CookieBuildOptions = {}): string {
  return buildPreferenceCookie(PREFERENCE_COOKIES.theme, theme, options);
}

export const THEME_SURFACE_COLORS: Record<Theme, string> = {
  dark: "#090d16",
  light: "#f8fafc",
};

export function writeClientPreferenceCookie(
  name: PreferenceCookieName,
  value: Lang | Theme
): void {
  if (typeof document === "undefined") {
    return;
  }

  const secure = typeof window !== "undefined" && window.location.protocol === "https:";
  document.cookie = buildPreferenceCookie(name, value, { secure });
}

export function applyClientLang(lang: Lang): void {
  writeClientPreferenceCookie(PREFERENCE_COOKIES.lang, lang);
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = lang;
  }
}

export function applyClientTheme(theme: Theme): void {
  writeClientPreferenceCookie(PREFERENCE_COOKIES.theme, theme);
  if (typeof document === "undefined") {
    return;
  }

  if (document.documentElement) {
    document.documentElement.dataset.theme = theme;
  }

  const themeColorMeta = document.querySelector?.('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", THEME_SURFACE_COLORS[theme]);
  }
}

import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { cookies } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "@/i18n/dictionaries";
import {
  readPreferencesFromCookies,
  THEME_SURFACE_COLORS,
} from "@/lib/preferences";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = readPreferencesFromCookies(await cookies());
  const dict = getDictionary(lang);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { theme } = readPreferencesFromCookies(await cookies());

  return {
    themeColor: THEME_SURFACE_COLORS[theme],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { lang, theme } = readPreferencesFromCookies(await cookies());

  return (
    <html
      lang={lang}
      data-theme={theme}
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-accent/25 selection:text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

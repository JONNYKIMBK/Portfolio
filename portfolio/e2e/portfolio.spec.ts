import { expect, test } from "@playwright/test";

const CURATED_PROJECTS = [
  {
    title: "Dollar-blue",
    deployUrl: "https://dollar-blue.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/dollar-blue",
  },
  {
    title: "Rick & Morty",
    deployUrl: "https://rick-morty-jonnykims-projects.vercel.app/",
    repoUrl: "https://github.com/JONNYKIMBK/rick-morty",
  },
  {
    title: "Devs Learning",
    deployUrl: "https://devs-learning-5hal.vercel.app/",
    repoUrl: "https://github.com/Jonatan-R-Villalva/Devs-Learning",
  },
] as const;

const CV_URLS = {
  es: "https://drive.google.com/file/d/1yQyp-fHjKJSGt6QrYtERDz6HOYCBu5oa/view",
  en: "https://drive.google.com/file/d/1xcha0U4QZyzAgTMpXHeB8jlUM0KZVk2j/view",
} as const;

test.describe("Portfolio critical user flows", () => {
  test("renders initial Spanish dark experience with main sections and no uncaught page errors", async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (error) => {
      pageErrors.push(error);
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(
      page.getByRole("heading", { level: 1, name: /Jonathan Kim/i }),
    ).toBeVisible();

    for (const sectionId of ["experience", "stack", "projects", "contact"]) {
      await expect(page.locator(`#${sectionId}`)).toBeVisible();
    }

    expect(pageErrors).toEqual([]);
  });

  test("navigates across sections via desktop navbar or mobile menu", async ({
    page,
  }, testInfo) => {
    await page.goto("/");

    if (testInfo.project.name === "mobile") {
      const openButton = page.getByRole("button", {
        name: "Abrir menú de navegación",
      });
      await expect(openButton).toBeVisible();
      await expect(openButton).toHaveAttribute("aria-expanded", "false");

      await openButton.click();

      const closeButton = page.getByRole("button", {
        name: "Cerrar menú de navegación",
      });
      await expect(closeButton).toHaveAttribute("aria-expanded", "true");
      const mobileMenu = page.locator("#mobile-nav-menu");
      await expect(mobileMenu).toBeVisible();

      await mobileMenu.getByRole("link", { name: "Proyectos" }).click();
      await expect(page).toHaveURL(/#projects$/);
      await expect(mobileMenu).toBeHidden();
      await expect(openButton).toHaveAttribute("aria-expanded", "false");

      await openButton.click();
      await expect(mobileMenu).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(mobileMenu).toBeHidden();
      await expect(openButton).toBeFocused();
      return;
    }

    const desktopNav = page.getByRole("navigation", {
      name: "Navegación principal",
    });
    await expect(desktopNav).toBeVisible();

    const navTargets = [
      { label: "Experiencia", hash: /#experience$/ },
      { label: "Stack", hash: /#stack$/ },
      { label: "Proyectos", hash: /#projects$/ },
      { label: "Contacto", hash: /#contact$/ },
    ];

    for (const { label, hash } of navTargets) {
      await desktopNav.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(hash);
    }
  });

  test("persists theme and language preferences in cookies across page reload", async ({
    page,
    context,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Cambiar a tema claro" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page
      .getByRole("button", { name: "EN — Cambiar idioma a inglés" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("link", { name: "Resume (EN)" })).toBeVisible();

    const cookies = await context.cookies();
    expect(
      cookies.find((cookie) => cookie.name === "portfolio_theme")?.value,
    ).toBe("light");
    expect(
      cookies.find((cookie) => cookie.name === "portfolio_lang")?.value,
    ).toBe("en");

    await page.reload();

    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("link", { name: "Resume (EN)" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "EN — Switch language to English" }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page
      .getByRole("button", { name: "ES — Switch language to Spanish" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("link", { name: "CV (ES)" })).toBeVisible();
  });

  test("exposes curated project links and localized Drive CV links", async ({
    page,
  }) => {
    await page.goto("/");

    for (const project of CURATED_PROJECTS) {
      const deployLink = page.getByRole("link", {
        name: `Deploy: ${project.title}`,
      });
      await expect(deployLink).toHaveAttribute("href", project.deployUrl);
      await expect(deployLink).toHaveAttribute("target", "_blank");
      await expect(deployLink).toHaveAttribute("rel", "noopener noreferrer");

      const repoLink = page.getByRole("link", {
        name: `GitHub: ${project.title}`,
      });
      await expect(repoLink).toHaveAttribute("href", project.repoUrl);
      await expect(repoLink).toHaveAttribute("target", "_blank");
      await expect(repoLink).toHaveAttribute("rel", "noopener noreferrer");
    }

    const spanishCvLink = page.getByRole("link", { name: "CV (ES)" });
    await expect(spanishCvLink).toHaveAttribute("href", CV_URLS.es);
    await expect(spanishCvLink).toHaveAttribute("target", "_blank");
    await expect(spanishCvLink).toHaveAttribute("rel", "noopener noreferrer");

    await page
      .getByRole("button", { name: "EN — Cambiar idioma a inglés" })
      .click();

    const englishCvLink = page.getByRole("link", { name: "Resume (EN)" });
    await expect(englishCvLink).toHaveAttribute("href", CV_URLS.en);
    await expect(englishCvLink).toHaveAttribute("target", "_blank");
    await expect(englishCvLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("copies email address with accessible status feedback", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");

    const copyButton = page.getByRole("button", {
      name: "Copiar email al portapapeles",
    });
    await copyButton.scrollIntoViewIfNeeded();
    await copyButton.click();

    await expect(
      page.getByRole("button", { name: "Copiado" }),
    ).toBeVisible();
    await expect(page.getByRole("status")).toHaveText(
      "Dirección de email copiada al portapapeles.",
    );

    const clipboardText = await page.evaluate(() =>
      navigator.clipboard.readText(),
    );
    expect(clipboardText).toBe("jonnykimbk@gmail.com");
  });

  test("renders localized 404 page and serves valid PNG opengraph image", async ({
    page,
  }) => {
    const notFoundResponse = await page.goto("/route-that-does-not-exist");
    expect(notFoundResponse?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "No encontramos esta página" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Volver al inicio" }),
    ).toHaveAttribute("href", "/");

    const ogResponse = await page.request.get("/opengraph-image");
    expect(ogResponse.status()).toBe(200);
    expect(ogResponse.headers()["content-type"]).toContain("image/png");

    const body = await ogResponse.body();
    expect(body.byteLength).toBeGreaterThan(1000);
    expect(Array.from(body.subarray(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });
});

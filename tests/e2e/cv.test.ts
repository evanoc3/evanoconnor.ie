import { expect, test } from "@playwright/test";

import { successfulNavigation, validateLinkTags, validateMetaTags, validateSitemap } from "#tests/utils/e2e-test-utils.ts";


const PX_PER_MM = 96 / 25.4;
const A4_WIDTH_PX = 210 * PX_PER_MM;
const A4_HEIGHT_PX = 297 * PX_PER_MM;


test.describe("/cv/", () => {

  test.beforeEach(async ({ page }) => {
    await successfulNavigation(page, "/cv/");
  });

  test("has the correct metadata", async ({ page }) => {
    await expect(page).toHaveTitle(/CV/);

    await validateMetaTags(page, {
      description: "CV for Evan O'Connor"
    });

    await validateLinkTags(page, {
      canonicalLinkValue: "/cv/$"
    });
  });

  test("has a valid sitemap", async ({ page }) => {
    await validateSitemap(page);
  });

  test("has the back button (with JS enabled)", async ({ page }) => {
    const backButton = page.getByRole("button", { name: "Back" });
    await expect(backButton).toBeVisible();
  });

  test("shows the email address that its link points to", async ({ page }) => {
    const emailLink = page.getByRole("link", { name: "evan@evanoconnor.ie" });
    await expect(emailLink).toHaveAttribute("href", "mailto:evan@evanoconnor.ie");
  });

  test("shows a centered A4 page on wide screens", async ({ page }) => {
    const viewportWidth = 1280;
    await page.setViewportSize({ width: viewportWidth, height: 900 });

    const main = (await page.getByRole("main").boundingBox())!;
    expect(main.width).toBeCloseTo(A4_WIDTH_PX, 0);
    expect(main.height).toBeCloseTo(A4_HEIGHT_PX, 0);
    expect(main.x).toBeCloseTo((viewportWidth - A4_WIDTH_PX) / 2, 0);
  });

  test("leaves space below the A4 page on wide screens", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    const spaceBelowMain = await page.getByRole("main").evaluate((main) => {
      const mainBottom = main.getBoundingClientRect().bottom + window.scrollY;
      return document.documentElement.scrollHeight - mainBottom;
    });
    expect(spaceBelowMain).toBeGreaterThan(50);
  });

  test("fits the width of narrow screens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    const main = (await page.getByRole("main").boundingBox())!;
    expect(main.x).toBe(0);
    expect(main.width).toBe(390);
  });

  test("only shows the A4 page when printed", async ({ page }) => {
    const backButton = page.getByRole("button", { name: "Back" });
    const printButton = page.getByRole("button", { name: "Print" });
    await expect(backButton).toBeVisible();
    await expect(printButton).toBeVisible();

    await page.emulateMedia({ media: "print" });

    await expect(backButton).toBeHidden();
    await expect(printButton).toBeHidden();
    await expect(page.locator("body")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

    const main = page.getByRole("main");
    await expect(main).toHaveCSS("box-shadow", "none");

    const mainBox = (await main.boundingBox())!;
    expect(mainBox.x).toBe(0);
    expect(mainBox.y).toBe(0);
    expect(mainBox.width).toBeCloseTo(A4_WIDTH_PX, 0);
    expect(mainBox.height).toBeCloseTo(A4_HEIGHT_PX, 0);
  });

  test("has a dark background in dark theme on narrow screens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });

    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(24, 24, 27)");
  });

  test("prints in the light theme's colours when using dark theme", async ({ page }) => {
    const heading = page.getByRole("heading", { level: 1 });
    const getHeadingColour = () => heading.evaluate((element) => getComputedStyle(element).color);

    await page.emulateMedia({ colorScheme: "light", media: "print" });
    const lightPrintColour = await getHeadingColour();

    await page.emulateMedia({ colorScheme: "dark", media: "screen" });
    await expect(heading).not.toHaveCSS("color", lightPrintColour);

    await page.emulateMedia({ colorScheme: "dark", media: "print" });
    await expect(heading).toHaveCSS("color", lightPrintColour);
  });

  test("prints on a single sheet", async ({ page }) => {
    const pdf = await page.pdf({ preferCSSPageSize: true });
    const pageObjects = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g);
    expect(pageObjects).toHaveLength(1);
  });

  test.describe("with JS disabled", () => {
    test.use({ javaScriptEnabled: false });

    test("has the home link", async ({ page }) => {
      const homeLink = page.getByRole("link", { name: "Home" });
      await expect(homeLink).toBeVisible();
      await expect(homeLink).toHaveAttribute("href", "/");
    });

    test("the back button is hidden", async ({ page }) => {
      const backButton = page.getByRole("button", { name: "Back" });
      await expect(backButton).toBeHidden();
    });
  });

});

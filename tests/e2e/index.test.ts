import { expect, test } from "@playwright/test";

import { successfulNavigation, validateLinkTags, validateMetaTags, validateSitemap } from "#tests/utils/e2e-test-utils.ts";


test.describe("/", () => {

  test.beforeEach(async ({ page }) => {
    await successfulNavigation(page, "/");
  });

  test("has the correct metadata", async ({ page }) => {
    await expect(page).toHaveTitle(/Homepage/);

    await validateMetaTags(page, {
      description: "Homepage of Evan O'Connor's personal website",
    });

    await validateLinkTags(page, {
      canonicalLinkValue: "/$"
    });
  });

  test("has a valid sitemap", async ({ page }) => {
    await validateSitemap(page);
  });

  test("footer is visible (with JS enabled)", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
  });

  test.describe("with JS disabled", () => {
    test.use({ javaScriptEnabled: false });

    test("footer is hidden", async ({ page }) => {
      const footer = page.locator("footer");
      await expect(footer).toBeHidden();
    });
  });

});

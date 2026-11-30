const { test, expect } = require("@playwright/test");

const widths = [320, 390, 768, 1024, 1440];

test.describe("public brand experience", () => {
  test("homepage keeps its public shell and search available", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("body[data-hp='1']")).toBeVisible();
    await expect(page.locator("body > header")).toBeVisible();
    await expect(page.locator("body > footer")).toBeVisible();
    await expect(page.locator("#srch")).toHaveCount(1);
    await expect(page.locator("body > header img.lg-l")).toBeVisible();
  });

  test("homepage and certificates page do not overflow supported viewports", async ({ page }) => {
    for (const path of ["/", "/certificates.html"]) {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 850 });
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        const dimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth
        }));
        expect(
          dimensions.document,
          `${path} overflows at ${width}px: ${JSON.stringify(dimensions)}`
        ).toBeLessThanOrEqual(dimensions.viewport + 1);
      }
    }
  });

  test("certificates page publishes exactly four owner-confirmed text cards", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/certificates.html");
    const cards = page.locator("#spg > .sp-certs-track > .sp-c.sp-text:not([aria-hidden='true'])");
    await expect(cards).toHaveCount(4);
    await expect(page.locator("#spg img")).toHaveCount(0);
    const text = await cards.allTextContents();
    expect(text.join(" ")).toContain("IBM");
    expect(text.join(" ")).toContain("Google");
    expect(text.join(" ")).toContain("CalArts");
  });
});

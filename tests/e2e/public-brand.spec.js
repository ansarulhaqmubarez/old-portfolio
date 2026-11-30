const { test, expect } = require("@playwright/test");

const widths = [320, 390, 768, 1024, 1440];

test.describe("public brand experience", () => {
  test("homepage keeps its public shell and search available", async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator("html[data-hp='1']")).toBeVisible();
    expect(pageErrors, "homepage JavaScript errors").toEqual([]);
    await expect(page.locator("body > header")).toBeVisible();
    await expect(page.locator("body > footer")).toBeVisible();
    await expect(page.locator("#srch")).toHaveCount(1);
    await expect(page.locator("body > header img.lg-l")).toBeVisible();
  });

  test("homepage and certificates page do not overflow supported viewports", async ({ page }) => {
    for (const path of ["/", "/certificates.html"]) {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 850 });
        await page.goto(path, { waitUntil: "domcontentloaded" });
        const dimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
          offenders: [...document.querySelectorAll("body *")].map(el => ({ tag: el.tagName, id: el.id, className: String(el.className || "").slice(0,100), left: Math.round(el.getBoundingClientRect().left), right: Math.round(el.getBoundingClientRect().right), width: Math.round(el.getBoundingClientRect().width) })).filter(x => x.right > document.documentElement.clientWidth + 1 || x.left < -1).slice(0,12)
        }));
        expect(
          dimensions.document,
          `${path} overflows at ${width}px: ${JSON.stringify(dimensions)}`
        ).toBeLessThanOrEqual(dimensions.viewport + 1);
      }
    }
  });

  test("certificates page publishes exactly four owner-confirmed text cards", async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/certificates.html");
    const state = await page.evaluate(() => ({
      page: document.body.dataset.page,
      hasSite: !!window.SITE,
      certs: Array.isArray(window.SITE && window.SITE.certs) ? window.SITE.certs.map(c => ({ id: c.id, public: c.public, img: c.img })) : null,
      cardsRoot: document.querySelector("#spg") ? document.querySelector("#spg").innerHTML : null
    }));
    console.log("CERTIFICATE_DIAGNOSTIC", JSON.stringify(state));
    console.log("CERTIFICATE_PAGE_ERRORS", JSON.stringify(pageErrors));
    expect(state.page).toBe("certs");
    expect(state.certs && state.certs.filter(c => c.public === true).length).toBe(4);
    const cards = page.locator("#spg .sp-c.sp-text:not([aria-hidden='true'])");
    await expect(cards).toHaveCount(4);
    await expect(page.locator("#spg img")).toHaveCount(0);
    const text = await cards.allTextContents();
    expect(text.join(" ")).toContain("IBM");
    expect(text.join(" ")).toContain("Google");
    expect(text.join(" ")).toContain("CalArts");
  });
});

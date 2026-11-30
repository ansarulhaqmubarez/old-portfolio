const { test, expect } = require("@playwright/test");

test("certificates page displays exactly the four approved text credentials", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/certificates.html");
  await expect(page.locator("#site-header .bar")).toBeVisible();
  await expect(page.locator("#site-footer .ft-grid")).toBeVisible();
  const cards = page.locator("#spg .sp-text:not([aria-hidden='true'])");
  await expect(cards).toHaveCount(4);
  await expect(page.locator("#spg")).toContainText("Introduction to HTML, CSS, & JavaScript");
  await expect(page.locator("#spg")).toContainText("Introduction to AI");
  await expect(page.locator("#spg")).toContainText("Cybersecurity");
  await expect(page.locator("#spg")).toContainText("Fundamentals of Graphic Design");
  await expect(page.locator("#spg .sp-text img")).toHaveCount(0);
});

test("public inner header and footer do not overlap or overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/certificates.html");
  await expect(page.locator("#site-header .bar")).toBeVisible();
  await expect(page.locator("#nvdBtn")).toBeVisible();
  await expect(page.locator("#site-footer .ft-grid")).toBeVisible();
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    header: document.querySelector("#site-header").getBoundingClientRect().width
  }));
  expect(metrics.document).toBeLessThanOrEqual(metrics.viewport + 1);
  expect(metrics.header).toBeLessThanOrEqual(metrics.viewport + 1);
});

test("homepage uses personal portfolio metadata and has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page).toHaveTitle(/انصارالحق مبارز|Ansarulhaq Mubarez/);
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(metrics.document).toBeLessThanOrEqual(metrics.viewport + 1);
});

test("public header and footer stay within the viewport on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/about.html");
  await expect(page.locator("#site-header .bar")).toBeVisible();
  await expect(page.locator("#site-footer .ft-grid")).toBeVisible();
  const boxes = await page.locator("#site-header .bar > *:visible").evaluateAll(nodes => nodes.map(n => {
    const r = n.getBoundingClientRect(); return { left:r.left, right:r.right, top:r.top, bottom:r.bottom };
  }));
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const overlap = boxes[i].left < boxes[j].right && boxes[i].right > boxes[j].left &&
      boxes[i].top < boxes[j].bottom && boxes[i].bottom > boxes[j].top;
    expect(overlap, "header groups must not overlap").toBe(false);
  }
});

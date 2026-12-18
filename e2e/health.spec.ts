import { expect, type Page, test } from "@playwright/test";

// @backend: butuh app-backend berjalan di API_URL; dilewati di CI repo ini.
test("status API tampil dari backend asli @backend", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("API terhubung")).toBeVisible();
});

const horizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test("status API terhubung tampil tanpa gulir horizontal", async ({ page }) => {
  await page.route("**/api/health", (route) =>
    route.fulfill({ status: 200, json: { status: "ok" } }),
  );
  await page.goto("/");
  await expect(page.getByText("API terhubung")).toBeVisible();
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

test("kegagalan API tampil tanpa gulir horizontal", async ({ page }) => {
  await page.route("**/api/health", (route) =>
    route.fulfill({
      status: 503,
      json: { statusCode: 503, message: "Database tidak tersedia" },
    }),
  );
  await page.goto("/");
  await expect(page.getByText("API tidak tersedia")).toBeVisible();

  const retry = await page
    .getByRole("button", { name: "Coba lagi" })
    .boundingBox();
  expect(retry?.height).toBeGreaterThanOrEqual(44);
  expect(retry?.width).toBeGreaterThanOrEqual(44);

  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

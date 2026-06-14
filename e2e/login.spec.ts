import { test, expect } from "@playwright/test";

test("login works", async ({ page }) => {
  await page.goto("http://localhost:5173/auth/login");

  await expect(page.locator('input[type="email"]')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toBeVisible();

  await page.locator('input[type="email"]').fill("test@test.com");
  await page.locator('input[type="password"]').fill("123456");

  await page.getByRole("button", { name: /sign in/i }).click();
  await page.pause();
  await expect(page).toHaveURL("http://localhost:5173/");
});

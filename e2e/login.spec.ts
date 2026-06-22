import { test, expect } from "@playwright/test";

test("login works", async ({ page }) => {
  await page.goto("/auth/login");

  const emailInput = page.getByLabel(/email/i);
  const passwordInput = page.getByLabel(/password/i);

  await expect(emailInput).toBeVisible();
  await expect(passwordInput).toBeVisible();

  await emailInput.fill("test@test.com");
  await passwordInput.fill("123456");

  await page.getByRole("button", { name: /sign in/i }).click();

  await expect(page).toHaveURL("/");
});

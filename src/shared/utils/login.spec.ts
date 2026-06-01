import { test, expect } from "@playwright/test";

test("user can login and gets redirected", async ({ page }) => {
  await page.goto("http://localhost:5173/login");
  await page.getByLabel("Email").fill("test@test.com");
  await page.getByLabel("Password").fill("123456");
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).toHaveURL("http://localhost:5173/");
});

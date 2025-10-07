import type { Page } from "@playwright/test";

export async function login(page: Page, username: string, password: string) {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  await page.fill("input[name='username']", username);
  await page.fill("input[name='password']", password);
  await page.click("button[type='submit']");
}

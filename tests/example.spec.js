import { test, expect } from '@playwright/test';


test(' Amazon Login', async ({page}) => {
  await page.goto('https://www.amazon.com');
  await expect(page).toHaveTitle(/Amazon/);
});

await page.locator('hmenu-item').click();

await page.getByLabel('Email or phone number').fill('your-email@example.com');
await page.getByRole('button',{name:'continue'}).click();



test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

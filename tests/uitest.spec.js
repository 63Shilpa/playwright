import { test, expect } from '@playwright/test';


test(' UI Testing Automation', async ({page}) => {
  test.setTimeout(12000);
  await page.goto('http://www.uitestingplayground.com/');
  await expect(page).toHaveTitle(/UI Test/);
});

// test('attribute', async ({ page }) => {
//   await page.goto('http://www.uitestingplayground.com');
//   await page.locator('#navbarSupportedContent').click();
//   await page.getByRole('link', { name: 'Home' }).click();
//   await page.getByRole('link', { name: 'Resources' }).click();
//   await page.getByRole('link', { name: 'Class Attribute' }).click();
//   await page.getByText('<button').click();
// });
  


test('Dynamic id',async({page})=>{
    test.setTimeout(12000);
    await page.goto('http://www.uitestingplayground.com');
    await page.getByRole('link', { name: 'Dynamic ID' }).click();
     await page.getByText('Button with Dynamic ID').click();

 });

 test('Progress Bar',async({page})=>{
    test.setTimeout(12000);
    await page.goto('http://www.uitestingplayground.com');
    await page.getByRole('link', { name: 'Progress Bar' }).click();
    await page.locator('.btn.btn-primary.btn-test').click();
    await page.locator('.btn.btn-info.btn-test').click();
    await page.locator('.btn.btn-info.btn-test').click();

 });

 test('Shadow DOM',async({page})=>{
    test.setTimeout(12000);
    await page.goto('http://www.uitestingplayground.com');
    await page.getByRole('link', { name: 'Shadow DOM' }).click();
    await page.locator('#editField').click();
  await page.locator('#editField').fill('ghjk');
 });

 test('test', async ({ page }) => {
    test.setTimeout(12000);
  await page.goto('http://www.uitestingplayground.com/');
  await page.getByRole('link', { name: 'Auto Wait' }).click();
  await page.getByRole('button', { name: 'Button' }).click();
  await page.getByLabel('Choose an element type:').selectOption('input');
  await page.locator('#target').click();
  await page.locator('#target').fill('hjsxx.hjk');
  await page.getByLabel('Choose an element type:').selectOption('textarea');
  await page.locator('#target').click();
  await page.locator('#target').fill('hi');
  await page.getByLabel('Choose an element type:').selectOption('select');
  await page.getByLabel('Choose an element type:').selectOption('label');
  await page.getById('This is a Label').click();
});
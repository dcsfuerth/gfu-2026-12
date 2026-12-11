import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/start');
  await page.getByRole('button', { name: '[+]' }).click();
  await page.getByRole('button', { name: '[-]' }).click();
  await page.getByRole('button', { name: '[C]' }).click();
});
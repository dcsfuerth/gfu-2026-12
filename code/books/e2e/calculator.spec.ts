import { expect, test } from '@playwright/test';

test.describe('Rechner', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/calc');
  });

  // Die Felder haben (noch) kein Label → <input type="number"> hat die Rolle "spinbutton"
  const feldX = (page: import('@playwright/test').Page) => page.getByRole('spinbutton').nth(0);
  const feldY = (page: import('@playwright/test').Page) => page.getByRole('spinbutton').nth(1);

  test('addiert zwei Zahlen', async ({ page }) => {
    await feldX(page).fill('5');
    await feldY(page).fill('3');
    await page.getByRole('button', { name: '[+]' }).click();
    await expect(page.getByText('result: 8')).toBeVisible();
  });

  test('subtrahiert zwei Zahlen', async ({ page }) => {
    await feldX(page).fill('5');
    await feldY(page).fill('8');
    await page.getByRole('button', { name: '[-]' }).click();
    await expect(page.getByText('result: -3')).toBeVisible();
  });

  test('rechnet mit Dezimalzahlen', async ({ page }) => {
    await feldX(page).fill('1.5');
    await feldY(page).fill('2.25');
    await page.getByRole('button', { name: '[+]' }).click();
    await expect(page.getByText('result: 3.75')).toBeVisible();
  });

  test('leere Felder zählen als 0', async ({ page }) => {
    await feldX(page).fill('');
    await feldY(page).fill('4');
    await page.getByRole('button', { name: '[+]' }).click();
    await expect(page.getByText('result: 4')).toBeVisible();
  });

  test('[C] setzt Felder und Ergebnis zurück', async ({ page }) => {
    await feldX(page).fill('7');
    await feldY(page).fill('2');
    await page.getByRole('button', { name: '[+]' }).click();
    await expect(page.getByText('result: 9')).toBeVisible();

    await page.getByRole('button', { name: '[C]' }).click();
    await expect(feldX(page)).toHaveValue('0');
    await expect(feldY(page)).toHaveValue('0');
    await expect(page.getByText('result: 0')).toBeVisible();
  });
});

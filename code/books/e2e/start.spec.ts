import { expect, test } from '@playwright/test';

// Startseite: Zähler aus dem NgRx-Store, angezeigt per async-Pipe
test.describe('Startseite (NgRx-Zähler)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/start');
  });

  test('zeigt Begrüßung und Zähler 0', async ({ page }) => {
    await expect(page.getByText('Willkommen bei den Büchern')).toBeVisible();
    await expect(page.getByText('Zähler: 0')).toBeVisible();
  });

  test('[+] und [-] ändern den Zähler über den Store', async ({ page }) => {
    await page.getByRole('button', { name: '[+]' }).click();
    await page.getByRole('button', { name: '[+]' }).click();
    await expect(page.getByText('Zähler: 2')).toBeVisible();

    await page.getByRole('button', { name: '[-]' }).click();
    await expect(page.getByText('Zähler: 1')).toBeVisible();
  });

  test('[C] setzt den Zähler zurück', async ({ page }) => {
    await page.getByRole('button', { name: '[-]' }).click();
    await expect(page.getByText('Zähler: -1')).toBeVisible();

    await page.getByRole('button', { name: '[C]' }).click();
    await expect(page.getByText('Zähler: 0')).toBeVisible();
  });

  test('Store-Zustand überlebt die Navigation innerhalb der App', async ({ page }) => {
    await page.getByRole('button', { name: '[C]' }).click();
    await page.getByRole('button', { name: '[+]' }).click();
    await page.getByRole('link', { name: 'Rechner' }).click();
    await page.getByRole('link', { name: 'Start' }).click();
    await expect(page.getByText('Zähler: 1')).toBeVisible();
  });
});

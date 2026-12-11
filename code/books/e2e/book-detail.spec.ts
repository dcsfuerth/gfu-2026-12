import { expect, test } from '@playwright/test';
import { mockBookApi } from './fixtures/books';

test.describe('Buchdetails & Route-Guard', () => {
  test.beforeEach(async ({ page }) => {
    await mockBookApi(page);
  });

  test('Klick auf die ISBN öffnet die erlaubte Detailseite', async ({ page }) => {
    await page.goto('/books');
    await page.getByRole('link', { name: '1234567891' }).click();

    await expect(page).toHaveURL(/\/book\/1234567891$/);
    await expect(page.getByText('Details zum Buch mit der ISBN: 1234567891')).toBeVisible();
    // Das Buch wird per json-Pipe ausgegeben
    await expect(page.getByText('"titel": "Angular 22"')).toBeVisible();
  });

  test('Klick auf die ISBN öffnet nicht die verbotene Detailseite', async ({ page }) => {
    await page.goto('/books');
    await page.getByRole('link', { name: '1234567890' }).click();
    await expect(page).toHaveURL(/\/books$/);
    await expect(page.getByText('Details zum Buch')).toHaveCount(0);
  });

  test('Direktaufruf: bookGuard lässt (derzeit) jede ISBN durch', async ({ page }) => {
    await page.goto('/book/1234567891');
    await expect(page).toHaveURL(/\/book\/1234567891$/);
    await expect(page.getByText('"titel": "Angular 22"')).toBeVisible();
  });

  test('unbekannte ISBN: Überschrift ja, aber keine Buchdaten', async ({ page }) => {
    await page.goto('/book/0000000000');
    await expect(page.getByText('Details zum Buch mit der ISBN: 0000000000')).toBeVisible();
    await expect(page.getByText('"titel"')).toHaveCount(0);
  });
});

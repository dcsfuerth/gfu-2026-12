import { expect, test } from '@playwright/test';
import { mockBookApi } from './fixtures/books';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await mockBookApi(page);
    await page.goto('/');
  });

  test('leitet / auf /start um', async ({ page }) => {
    await expect(page).toHaveURL(/\/start$/);
    await expect(page.getByRole('heading', { name: 'Hello, books' })).toBeVisible();
  });

  test('zeigt die drei Links der Navigation', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Start' })).toHaveAttribute('href', '/');
    await expect(page.getByRole('link', { name: 'Books' })).toHaveAttribute('href', '/books');
    await expect(page.getByRole('link', { name: 'Rechner' })).toHaveAttribute('href', '/calc');
  });

  test('navigiert zur Bücherliste und markiert den Link aktiv', async ({ page }) => {
    const books = page.getByRole('link', { name: 'Books' });
    await books.click();
    await expect(page).toHaveURL(/\/books$/);
    await expect(books).toHaveClass(/active/);
    await expect(page.getByRole('link', { name: 'Rechner' })).not.toHaveClass(/active/);
  });

  test('navigiert zum Rechner', async ({ page }) => {
    await page.getByRole('link', { name: 'Rechner' }).click();
    await expect(page).toHaveURL(/\/calc$/);
    await expect(page.getByText('result: 0')).toBeVisible();
  });

  test('unbekannte Route zeigt keinen Inhalt (keine Wildcard-Route)', async ({ page }) => {
    await page.goto('/gibt-es-nicht');
    await expect(page.getByRole('heading', { name: 'Hello, books' })).toBeVisible();
    await expect(page.getByText('Willkommen bei den Büchern')).toHaveCount(0);
  });
});

import { expect, test } from '@playwright/test';
import { MOCK_BOOKS, mockBookApi } from './fixtures/books';

test.describe('Bücherliste', () => {
  let requests: string[];

  test.beforeEach(async ({ page }) => {
    requests = await mockBookApi(page);
    await page.goto('/books');
  });

  test('zeigt Kopfzeile und alle Bücher', async ({ page }) => {
    await expect(page.getByRole('row')).toHaveCount(1 + MOCK_BOOKS.length);
    for (const spalte of ['ISBN', 'Titel', 'Preis', 'Cover', 'Rating']) {
      await expect(page.getByRole('columnheader', { name: spalte })).toBeVisible();
    }
    await expect(page.getByRole('cell', { name: 'Angular 21', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Angular 22', exact: true })).toBeVisible();
  });

  test('formatiert Preise als EUR und färbt sie (< 15 € grün)', async ({ page }) => {
    const guenstig = page.getByText('€14.00');
    const teuer = page.getByText('€18.99');
    await expect(guenstig).toHaveCSS('background-color', 'rgb(0, 128, 0)');
    await expect(teuer).toHaveCSS('background-color', 'rgb(255, 0, 0)');
  });

  test('ISBN ist ein Link zur Detailseite', async ({ page }) => {
    await expect(page.getByRole('link', { name: '1234567890' })).toHaveAttribute('href', '/book/1234567890');
  });

  test('Cover-Spalte lässt sich aus- und einblenden', async ({ page }) => {
    const ausblenden = page.getByRole('button', { name: 'Cover ausblenden' });
    await expect(page.getByRole('columnheader', { name: 'Cover' })).toBeVisible();

    await ausblenden.click();
    await expect(page.getByRole('columnheader', { name: 'Cover' })).toHaveCount(0);
    await expect(page.getByRole('img')).toHaveCount(0);

    await page.getByRole('button', { name: 'Cover einblenden' }).click();
    await expect(page.getByRole('columnheader', { name: 'Cover' })).toBeVisible();
  });

  test('Rating-Komponente: [+] und [-] ändern die Sterne', async ({ page }) => {
    const ersteZeile = page.getByRole('row').nth(1);
    const rating = ersteZeile.getByRole('cell').last();
    await expect(rating).toContainText('4.0');

    await ersteZeile.getByRole('button', { name: '[+]' }).click();
    await expect(rating).toContainText('4.1');

    await ersteZeile.getByRole('button', { name: '[-]' }).click();
    await ersteZeile.getByRole('button', { name: '[-]' }).click();
    await expect(rating).toContainText('3.9');
  });

  test('Suche: Hinweis bei weniger als 3 Zeichen', async ({ page }) => {
    const hinweis = page.getByText('Bitte geben Sie den Suchbegriff mit >=3 Zeichen ein');
    const suche = page.getByRole('textbox');

    await suche.fill('An');
    await expect(hinweis).toBeVisible();

    await suche.fill('Angular');
    await expect(hinweis).toHaveCount(0);
  });

  test('Suche filtert über das Backend (titel_like)', async ({ page }) => {
    await page.getByRole('textbox').fill('22');

    await expect(page.getByText("Filter nach '22'")).toBeVisible();
    await expect(page.getByRole('row')).toHaveCount(2);
    await expect(page.getByRole('cell', { name: 'Angular 22', exact: true })).toBeVisible();

    // Der Suchaufruf ist tatsächlich beim (gemockten) Backend angekommen
    await expect.poll(() => requests).toContain('/books?titel_like=22');
  });

  test('zeigt Leerzustand, wenn nichts gefunden wird', async ({ page }) => {
    await page.getByRole('textbox').fill('Vue');
    await expect(page.getByText('Keine Bücher vorhanden')).toBeVisible();
  });
});

test('Bücherliste: Leerzustand bei leerem Backend', async ({ page }) => {
  await mockBookApi(page, []);
  await page.goto('/books');
  await expect(page.getByText('Keine Bücher vorhanden')).toBeVisible();
});

import { Page } from '@playwright/test';

/** Gleiche Struktur wie src/app/books/book.ts und src/app/db/db.json */
export interface MockBook {
  isbn: string;
  titel: string;
  price: number;
  coverUrl: string;
  stars: number;
}

export const MOCK_BOOKS: MockBook[] = [
  { isbn: '1234567890', titel: 'Angular 21', price: 14, coverUrl: 'https://example.org/ng21.jpg', stars: 4 },
  { isbn: '1234567891', titel: 'Angular 22', price: 18.99, coverUrl: 'https://example.org/ng22.jpg', stars: 4.5 },
];

const API = 'http://localhost:3000';
const CORS = { 'Access-Control-Allow-Origin': '*' };

/**
 * Fängt alle Aufrufe an den json-server ab:
 *   GET /books                 → Liste
 *   GET /books?titel_like=...  → gefilterte Liste (Suche)
 *   GET /books/:isbn           → Einzelbuch
 * Liefert die Liste der abgefangenen URLs zurück (z. B. für expect.poll).
 */
export async function mockBookApi(page: Page, books: MockBook[] = MOCK_BOOKS): Promise<string[]> {
  const requests: string[] = [];

  await page.route(
    (url) => url.origin === API && url.pathname.startsWith('/books'),
    (route) => {
      const url = new URL(route.request().url());
      requests.push(url.pathname + url.search);

      const isbn = url.pathname.split('/')[2];
      if (isbn) {
        const book = books.find((b) => b.isbn === isbn);
        return route.fulfill({ status: book ? 200 : 404, json: book ?? {}, headers: CORS });
      }

      const suche = (url.searchParams.get('titel_like') ?? '').toLowerCase();
      const treffer = books.filter((b) => b.titel.toLowerCase().includes(suche));
      return route.fulfill({ json: treffer, headers: CORS });
    },
  );

  return requests;
}

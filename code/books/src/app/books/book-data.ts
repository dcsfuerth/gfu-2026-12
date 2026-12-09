import { Injectable, Service } from '@angular/core';
import { Book } from './book';

// @Injectable({ providedIn: 'root' }) // NG21
@Service() // NG22+
export class BookData {

  getBooks(): Book[] {
    return [
      { isbn: '1234567890', titel: 'Angular 21', price: 14, coverUrl: 'https://m.media-amazon.com/images/I/71rUdxFkaCL._AC_UY218_.jpg', stars: 4.0 },
      { isbn: '1234567891', titel: 'Angular 22', price: 18.99, coverUrl: 'https://m.media-amazon.com/images/I/71xR-hhRjmL._AC_UY218_.jpg', stars: 4.5 },
    ];
  }

  getBook(isbn: string): Book | undefined {
    return this.getBooks().find((buch) => buch.isbn === isbn);
  }

}

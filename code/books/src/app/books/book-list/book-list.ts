import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [JsonPipe],
  selector: 'book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  buecher = [
    { isbn: '1234567890', titel: 'Angular 21', price: 14.99 },
    { isbn: '1234567891', titel: 'Angular 22', price: 18.99 },
  ];

  loescheBuch(buch: any) {}
}

import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgStyle, FormsModule],
  selector: 'book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html'
})
export class BookList {
  buecher = [
    { isbn: '1234567890', titel: 'Angular 21', price: 14.99, coverUrl: 'https://m.media-amazon.com/images/I/71rUdxFkaCL._AC_UY218_.jpg' },
    { isbn: '1234567891', titel: 'Angular 22', price: 18.99, coverUrl: 'https://m.media-amazon.com/images/I/71xR-hhRjmL._AC_UY218_.jpg' },
  ];

  coverVisible = true;
  buecherLeer = [];
  imageWidth = 25;
  suchwert: string = '';

  toggleCover() {
    this.coverVisible = !this.coverVisible;
  }

  loescheBuch(buch: any) { }
}

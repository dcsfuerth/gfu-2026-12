import { CurrencyPipe, JsonPipe, NgStyle } from '@angular/common';
import { ChangeDetectorRef, Component, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '../book';
import { BookFilterPipe } from '../book-filter-pipe';

@Component({
  imports: [NgStyle, FormsModule, CurrencyPipe, JsonPipe, BookFilterPipe],
  selector: 'book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html'
  // changeDetection: ChangeDetectionStrategy.Eager,
})
export class BookList implements OnInit, OnChanges, OnDestroy {

  buecher: Array<Book> = [
    { isbn: '1234567890', titel: 'Angular 21', price: 14, coverUrl: 'https://m.media-amazon.com/images/I/71rUdxFkaCL._AC_UY218_.jpg', stars: 4.0 },
    { isbn: '1234567891', titel: 'Angular 22', price: 18.99, coverUrl: 'https://m.media-amazon.com/images/I/71xR-hhRjmL._AC_UY218_.jpg', stars: 4.5 },
  ];

  coverVisible = true;
  buecherLeer = [];
  imageWidth = 25;
  suchwert: string = '';

  constructor(changeDetectorRef: ChangeDetectorRef) {
    console.log('BookList.constructor()');
    // changeDetectorRef.markForCheck();
  }

  ngOnInit() {
    console.log('BookList.ngOnInit()');
  }

  ngOnChanges() {
    console.log('BookList.ngOnChanges()');
  }

  ngOnDestroy() {
    console.log('BookList.ngOnDestroy()');
  }

  toggleCover() {
    this.coverVisible = !this.coverVisible;
  }

  loescheBuch(buch: any) { }
}

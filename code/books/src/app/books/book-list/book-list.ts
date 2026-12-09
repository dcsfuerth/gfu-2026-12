import { CurrencyPipe, JsonPipe, NgStyle } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Rating } from '../../shared/rating/rating';
import { Book } from '../book';
import { BookData } from '../book-data';
import { BookFilterPipe } from '../book-filter-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgStyle, FormsModule, CurrencyPipe, JsonPipe, BookFilterPipe, Rating, RouterLink],
  // selector: 'book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList implements OnInit, OnChanges, OnDestroy {

  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  buecher: Array<Book> = [];

  coverVisible = true;
  imageWidth = 25;
  suchwert: string = '';

  private bookData: BookData;

  constructor() {
    console.log('BookList.constructor()');
    this.bookData = inject(BookData);
  }

  private changeRating(isbn: string, delta: number, minStars: number = 1, maxStars: number = 5) {
    const buch = this.buecher.find((buch) => buch.isbn === isbn);
    if (buch) {
      buch.stars = Math.max(1, Math.min(5, buch.stars + delta));
      buch.stars = parseFloat(buch.stars.toFixed(1));
    }
  }

  up(isbn: string) {
    console.log('BookList.up()', isbn);
    this.changeRating(isbn, 0.1);
  }
  down(isbn: string) {
    console.log('BookList.down()', isbn);
    this.changeRating(isbn, -0.1);
  }

  async ngOnInit() {
    console.log('BookList.ngOnInit()');
    // todo laden der Bücher aus dem Service
    // this.buecher = this.bookData.getBooks();

    // this.bookData.getBooks().then((buecherAusBackend) => {
    //   console.log('BookList.ngOnInit() buecherAusBackend', buecherAusBackend);
    //   this.buecher = buecherAusBackend;
    //   this.changeDetectorRef.markForCheck();
    // });

    this.buecher = await this.bookData.getBooksAsync();
    this.changeDetectorRef.markForCheck();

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
}

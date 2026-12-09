import { ChangeDetectorRef, Component, inject, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookData } from '../book-data';
import { Book } from '../book';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'books-book-detail',
  styleUrl: './book-detail.css',
  templateUrl: './book-detail.html',
})
export class BookDetail implements OnInit, OnChanges, OnDestroy {

  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  isbn: string | null = null;

  buch: Book | undefined = undefined;

  private activeRoute = inject(ActivatedRoute);
  private bookData = inject(BookData);

  constructor() {
    console.log('BookDetail.constructor()');
    const isbn = this.activeRoute.snapshot.paramMap.get('isbn');
    console.log('BookDetail.constructor() isbn', isbn);
    this.isbn = isbn;
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('BookDetail.ngOnChanges()', changes);
  }

  ngOnDestroy(): void {
    console.log('BookDetail.ngOnDestroy()');
  }

  async ngOnInit(): Promise<void> {
    const book = await this.bookData.getBook(this.isbn ?? '');
    console.log('BookDetail.ngOnInit() book', book);
    this.buch = book;
    this.changeDetectorRef.markForCheck();
  }
}

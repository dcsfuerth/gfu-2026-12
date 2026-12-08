import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {

  buecher = [];

  loescheBuch(buch: any) { }

}

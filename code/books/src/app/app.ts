import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookList } from './books/book-list/book-list';
import { Calculator } from './shared/calculator/calculator';

@Component(
  {
    imports: [RouterOutlet, BookList, Calculator],
    selector: 'books-root',
    styleUrl: './app.css',
    templateUrl: './app.html'
  }
)
export class App {
  protected readonly title: string = 'Bücher';
}

import { Routes } from '@angular/router';
import { BookList } from './books/book-list/book-list';
import { Calculator } from './shared/calculator/calculator';
import { Start } from './books/start/start';
import { BookDetail } from './books/book-detail/book-detail';
import { bookGuard } from './books/book-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'start', pathMatch: 'full' },
  { path: 'start', component: Start },
  { path: 'books', component: BookList },
  { path: 'book/:isbn', component: BookDetail, canActivate: [bookGuard] },

  { path: 'calc', component: Calculator }

];

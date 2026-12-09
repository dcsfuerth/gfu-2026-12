import { Pipe, PipeTransform } from '@angular/core';
import { Book } from './book';

// books | bookFilter: suchwert
// => bookFilter(books, suchwert)

@Pipe({
  name: 'bookFilter',
})
export class BookFilterPipe implements PipeTransform {
  transform(books: Book[], suchwert: string = ''): Book[] {
    const suchwertLower = suchwert.toLowerCase().trimStart();
    return books.filter((buch) => { return buch.titel.toLowerCase().includes(suchwertLower); });
  }
}

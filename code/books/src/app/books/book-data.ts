import { inject, Service } from '@angular/core';
import { Book } from './book';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment.development';

// @Injectable({ providedIn: 'root' }) // NG21
@Service() // NG22+
export class BookData {

  private readonly BASE_URL = environment.backendUrl;

  private httpClient = inject(HttpClient);

  async getBooksAsync(): Promise<Book[]> {
    const result = await this.getBooks()
    return result;
  }

  getBooks(): Promise<Book[]> {
    const result = firstValueFrom(this.getBooksAsObservable());
    return result;
  }

  getBooksAsObservable(): Observable<Book[]> {
    return of([]);
    //    return this.httpClient.get<Book[]>(this.BASE_URL);
  }

  async getBook(isbn: string): Promise<Book | undefined> {
    const url = `${this.BASE_URL}/${isbn}`;
    return await firstValueFrom(this.httpClient.get<Book>(url));
  }

  searchBook(suchwert: string): Observable<Book[]> {

    console.log({ suchwert });

    if (!suchwert || suchwert.length < 3) {
      return of([]);
    }

    const url = `${this.BASE_URL}?titel_like=${suchwert}`;
    console.log({ url });  // "url":url
    return this.httpClient.get<Book[]>(url);
  }

  async deleteBook(isbn: string): Promise<Book | undefined> {
    const url = `${this.BASE_URL}/${isbn}`;
    return await firstValueFrom(this.httpClient.delete<Book>(url));
  }




}

import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { filter, map, of, Subject, timer } from 'rxjs';

@Component({
  imports: [AsyncPipe, JsonPipe],
  styleUrl: './start.css',
  templateUrl: './start.html',
})
export class Start {
  protected obs1$ = timer(0, 500);

  constructor() {

    const observer = {
      next: (value: any) => console.log('NEXT:', value), // Daten
      error: (err: any) => console.error('ERROR:', err), // Fehler
      complete: () => console.log('COMPLETE') // Fertig
    };

    // this.obs1$.subscribe((wert) => { console.log(wert) });
    // this.obs1$.subscribe(observer);

    const obs2$ = this.obs1$.pipe(
      filter((x) => x % 2 === 0), // nur gerade
    )

    const obs3$ = obs2$.pipe(
      map((x) => x * 10) // ver-10-fachen
    );

    const mySubject$ = new Subject();
    mySubject$.next(42);
    mySubject$.subscribe(console.log);

    // mySubject$.pipe(filter((x) => x % 2 === 0));
    mySubject$.next(43);


    // obs3$.subscribe(observer);


  }

}

import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { filter, map, Observable, ReplaySubject, Subject, Subscription, takeUntil, timer } from 'rxjs';

@Component({
  imports: [AsyncPipe, JsonPipe],
  styleUrl: './start.css',
  templateUrl: './start.html',
})
export class Start {
  protected obs1$ = timer(0, 500);

  destroy$ = new Subject();

  obs3$: Observable<number> | null = null;

  mySubs$: Subscription[] = [];
  constructor() {

    const observer = {
      next: (value: any) => console.log('NEXT:', value), // Daten
      error: (err: any) => console.error('ERROR:', err), // Fehler
      complete: () => console.log('COMPLETE') // Fertig
    };

    // const obs2$ = this.obs1$.pipe(
    //   filter((x) => x % 2 === 0), // nur gerade
    // )

    // this.obs3$ = obs2$.pipe(
    //   map((x) => x * 10), // ver-10-fachen
    //   // takeUntil(this.destroy$)
    // );

    // this.obs3$.subscribe(console.log);

    const mySubject$ = new ReplaySubject(30000);
    mySubject$.next(41);
    mySubject$.next(42);
    mySubject$.next(43);
    mySubject$.next(44);

    mySubject$.subscribe(console.log);

    // this.mySubs$.push(this.obs1$.subscribe(console.log));
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    // this.mySubs$.forEach(s => s.unsubscribe);
    // this.destroy$.next('hes dead jim');
  }


}

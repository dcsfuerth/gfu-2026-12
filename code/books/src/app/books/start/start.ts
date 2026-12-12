import { createAction, createReducer, on, Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { of } from 'rxjs';
import { increment, decrement, reset } from './state';
import { Book } from '../book';

@Component({
  imports: [AsyncPipe],
  styleUrl: './start.css',
  templateUrl: './start.html',
})
export class Start {

  count$ = of(0);

  anzahl = signal(0);
  buch = signal<Book | null>(null);

  plus() {
    const action = increment();
    this.store.dispatch(action);
  }
  minus() {
    const action = decrement();
    this.store.dispatch(action);
  }
  clear() {
    const action = reset();
    this.store.dispatch(action);
  }

  constructor(private store: Store<{ count: number }>) {
    this.count$ = store.select((state) => state.count);

    effect(() => {
      console.log('counter value', this.anzahl());
    });
  }

  plusSignal() {
    this.anzahl.set(this.anzahl() + 1);
  }
  minusSignal() {
    this.anzahl.update((alterWert) => alterWert - 1);
  }
  clearSignal() {
    this.anzahl.set(0);
  }

}

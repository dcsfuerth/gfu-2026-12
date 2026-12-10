import { createAction, createReducer, on, Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { increment, decrement, reset } from './state';

@Component({
  imports: [AsyncPipe],
  styleUrl: './start.css',
  templateUrl: './start.html',
})
export class Start {
  count$ = of(0);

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
  }



}

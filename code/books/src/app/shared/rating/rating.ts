import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, EventEmitter, input, Input, OnChanges, output, Output, SimpleChanges } from '@angular/core';

@Component({
  imports: [DecimalPipe],
  selector: 'rating',
  styleUrl: './rating.css',
  templateUrl: './rating.html',
})
export class Rating implements OnChanges {

  stars = input<number>(42);

  prozent = computed(() => this.stars() / 5 * 100);

  @Input()
  id = '???';

  @Output()
  ratingPlus: EventEmitter<string> = new EventEmitter<string>();

  ratingPlusSignal = output<string>();

  @Output()
  ratingMinus: EventEmitter<string> = new EventEmitter<string>();

  constructor() {
    effect(() => { console.log('stars wurde gesetzt', this.stars()) })
  }

  plus() {
    console.log('Rating.plus()', this.id);
    this.ratingPlus.emit(this.id);
    this.ratingPlusSignal.emit(this.id);
  }
  minus() {
    console.log('Rating.minus()', this.id);
    this.ratingMinus.emit(this.id);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Rating.ngOnChanges()', changes);
  }

}

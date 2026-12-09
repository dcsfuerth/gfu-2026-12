import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  imports: [DecimalPipe],
  selector: 'rating',
  styleUrl: './rating.css',
  templateUrl: './rating.html',
})
export class Rating implements OnChanges {

  @Input()
  stars = 42;

  @Input()
  id = '???';

  @Output()
  ratingPlus: EventEmitter<string> = new EventEmitter<string>();

  @Output()
  ratingMinus: EventEmitter<string> = new EventEmitter<string>();

  plus() {
    console.log('Rating.plus()', this.id);
    this.ratingPlus.emit(this.id);
  }
  minus() {
    console.log('Rating.minus()', this.id);
    this.ratingMinus.emit(this.id);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Rating.ngOnChanges()', changes);
  }

}

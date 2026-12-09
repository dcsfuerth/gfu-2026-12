import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [DecimalPipe],
  selector: 'rating',
  styleUrl: './rating.css',
  templateUrl: './rating.html',
})
export class Rating {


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
}

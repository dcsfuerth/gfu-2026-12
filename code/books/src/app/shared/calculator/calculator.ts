import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';

interface CalculatorModel {
  x: number | null;
  y: number | null;
}

const initialModel: CalculatorModel = { x: 0, y: 0 };

@Component({
  imports: [FormField],
  selector: 'calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  protected readonly model = signal<CalculatorModel>({ ...initialModel });

  protected readonly calcForm = form(this.model, (path) => {
    required(path.x, { message: 'Bitte x eingeben.' });
    required(path.y, { message: 'Bitte y eingeben.' });
  });

  protected readonly result = signal(0);

  add() {
    const { x, y } = this.model();
    this.result.set((x ?? 0) + (y ?? 0));
  }

  subtract() {
    const { x, y } = this.model();
    this.result.set((x ?? 0) - (y ?? 0));
  }

  clear() {
    this.calcForm().reset({ ...initialModel });
    this.result.set(0);
  }
}

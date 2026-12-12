import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Calculator } from './calculator';

describe('Calculator', () => {
  let component: Calculator;
  let fixture: ComponentFixture<Calculator>;
  let element: HTMLElement;

  const input = (id: string) => element.querySelector<HTMLInputElement>(`#${id}`)!;
  const button = (label: string) =>
    [...element.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)!;
  const type = (id: string, value: string) => {
    input(id).value = value;
    input(id).dispatchEvent(new Event('input'));
  };
  const resultText = () =>
    [...element.querySelectorAll('p')].find((p) => p.textContent?.startsWith('result:'))!
      .textContent!.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Calculator],
    }).compileComponents();

    fixture = TestBed.createComponent(Calculator);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('addiert die Eingaben aus dem Signal Form', async () => {
    type('calc-x', '5');
    type('calc-y', '3');
    button('[+]').click();
    await fixture.whenStable();
    expect(resultText()).toBe('result: 8');
  });

  it('subtrahiert die Eingaben', async () => {
    type('calc-x', '5');
    type('calc-y', '8');
    button('[-]').click();
    await fixture.whenStable();
    expect(resultText()).toBe('result: -3');
  });

  it('zeigt bei leerem Feld eine Fehlermeldung und rechnet mit 0', async () => {
    type('calc-x', '');
    type('calc-y', '4');
    await fixture.whenStable();
    expect(input('calc-x').classList).toContain('invalid');
    expect(element.querySelector('#calc-x-error')?.textContent).toContain('Bitte x eingeben.');

    button('[+]').click();
    await fixture.whenStable();
    expect(resultText()).toBe('result: 4');
  });

  it('[C] setzt Felder, Status und Ergebnis zurück', async () => {
    type('calc-x', '');
    type('calc-y', '2');
    button('[+]').click();
    button('[C]').click();
    await fixture.whenStable();
    expect(input('calc-x').value).toBe('0');
    expect(input('calc-y').value).toBe('0');
    expect(input('calc-x').classList).not.toContain('invalid');
    expect(resultText()).toBe('result: 0');
  });
});

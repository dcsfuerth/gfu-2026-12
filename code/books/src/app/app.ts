import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component(
  {
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    selector: 'books-root',
    styleUrl: './app.css',
    templateUrl: './app.html'
  }
)
export class App {
  protected readonly title: string = 'Bücher';
}

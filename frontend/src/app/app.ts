import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Asd} from './shared/components/asd/asd';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Asd],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}

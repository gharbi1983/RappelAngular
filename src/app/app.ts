import { Rappel } from './rappel/rappel';
import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Rappel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


}

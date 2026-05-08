import { Rappel } from './rappel/rappel';
import { Component } from '@angular/core';
import { Rappel1 } from './rappel1/rappel1';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Rappel1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


}

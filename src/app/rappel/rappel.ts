import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rappel',
  imports: [FormsModule],
  templateUrl: './rappel.html',
  styleUrl: './rappel.css',
})
export class Rappel {

   name: string = '';
  email: string = '';

  savedName: string = '';
  savedEmail: string = '';

  saveData() {

    this.savedName = this.name;
    this.savedEmail = this.email;
  }
}

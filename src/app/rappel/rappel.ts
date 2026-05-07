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
  operand1:number=0;
  operand2:number=0;


  savedName: string = '';
  savedEmail: string = '';
  somme:number=0;

  saveData() {

    this.savedName = "bonjour Mr :"+this.name;
    this.savedEmail = this.email;
  }

  Somme(){
    this.somme=this.operand1+this.operand2
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rappel1',
  imports: [FormsModule],
  templateUrl: './rappel1.html',
  styleUrl: './rappel1.css',
})
export class Rappel1 {
nom : string="";
prenom:string="";
age:string="";
email:string="";

affichNom : string="";
affichPrenom:string="";
affichAge:string="";
affichEmail:string="";
message:string="";

afficher(){
  this.message="Bonjour ci-dessous vos information";
  this.affichAge=this.age;
  this.affichEmail=this.email;
  this.affichNom=this.nom;
  this.affichPrenom=this.prenom;
}




}

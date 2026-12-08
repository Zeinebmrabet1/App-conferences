import { Component,input } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
 x= input.required<string>();
 confirmeForm = new FormGroup({
  FN: new FormGroup('',Validators.required),
  LN: new FormGroup('',Validators.required),
  email: new FormGroup('',[Validators.required, Validators.email]),
 });
 show(){
  console.log(this.confirmeForm.value);

 }
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CanDeactivate } from '@angular/router';
import { CanComponentDeactivate } from '../guards/unsaved-guard';
import { HideemailPipe } from '../../hideemail-pipe';


@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule,CommonModule,HideemailPipe],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements CanComponentDeactivate {
ischanged!:FormGroup
submitted = false;
 email = 'umarqadri@gmail.com';

constructor(private fb:FormBuilder){
  this.ischanged=this.fb.group({
    name:['',[Validators.required]],
    Phone:['',[Validators.maxLength(11),Validators.required]],
    address:['',[Validators.required]]
  })
}
   canDeactivate(): boolean{
   if (this.ischanged.dirty && !this.submitted) {
      return confirm('You have unsaved changes. Leave page?');
    }
    return true;
  
}
submit(){
  if (this.ischanged.invalid){
     console.table(this.ischanged)
 return alert("Form not submitted")

  }
  else{
     console.table(this.ischanged)
    return alert("Submitted")
    
  }
 
  }

}

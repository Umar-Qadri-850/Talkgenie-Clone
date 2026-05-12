import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServ } from '../../authServ';


@Component({
  selector: 'app-auth',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
 
  isLogin: boolean = true;//for toggle purpose
  isloginform!:FormGroup//login form using reactiveModule
  isSignup!:FormGroup
 constructor(private fb:FormBuilder,private authe:AuthServ,private router:Router){//constructor for form group,authservice,and router
  this.isloginform=this.fb.group({
    email:['',[Validators.email,Validators.required]],//checks that if the text is email
    password:['',[Validators.minLength(6),Validators.required]]//checks that minlength>=6
  })
   this.isSignup=this.fb.group({
    Fname:['',[Validators.required]],
    email:['',[Validators.email,Validators.required]],
    password:['',[Validators.minLength(6),Validators.required]],
    confirmPassword:['',[Validators.minLength(6),Validators.required]]
  })
  
 }
 loginsubmit(){//for login form
  if(this.isloginform.invalid){
    return
  }else{
    this.authe.login(this.isloginform.value).subscribe({
      next:res=>{
      this.authe.savetoken(res.token)//saves token in local storage initialized in authServ
      this.router.navigate(['/home/overview'])//navigates to home page
      }
    })
  }
  
 }
 signupSubmit(){
if(this.isSignup.invalid){
    return
  }else{
    console.log(this.isSignup)
  }
}
 toggleForm(){
  this.isLogin=!this.isLogin//to toggle bw login and signup
 }
  
}

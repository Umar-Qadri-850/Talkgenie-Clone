import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServ {
   private api='http://localhost:3000/login'//takes url api from backend
   constructor(private http:HttpClient){}
   login(data:any):Observable<any>{
   return this.http.post(this.api,data)//returns data and api
   }
   savetoken(token:string){
    localStorage.setItem('token',token)//generates the token and save's it in localstorage
   }
   gettoken(){
    localStorage.getItem('token')//for retrival of token
   }
   logout(){
    localStorage.removeItem('token')//if token exist it should be removed from localstorage
   }
   isloggedin():boolean{
    return !!localStorage.getItem('token')//returns a boolean value indicationg that if its true or false
   }
}

import { Inject, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServ } from '../../authServ';


export const authenticsGuardGuard: CanActivateFn = (route, state) => {
  const authentic=inject(AuthServ)
  const router=inject(Router)
  if(authentic.isloggedin()){//checks if the user is logged in 
  return true;
  }
  else{
    router.navigate(['/auth'])//if not logged in then navigate it directly toauth page
  
  }
  return false
};

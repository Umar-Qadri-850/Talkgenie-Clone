import { Injectable } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';


export interface CanComponentDeactivate {
  canDeactivate: () => boolean;
}


export const unsavedGuard: CanDeactivateFn<CanComponentDeactivate> = (component, currentRoute, currentState, nextState) => {
 
  if (component.canDeactivate) {
  return component.canDeactivate();
}

return true;
  
  
  
  
};

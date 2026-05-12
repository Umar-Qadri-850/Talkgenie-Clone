import { Routes } from '@angular/router';
import { Auth } from './auth/auth';


import { Home } from './home/home';
import { Agents } from './agents/agents';
import { authenticsGuardGuard } from './guards/authentics-guard-guard';

export const routes: Routes = [
    {path:'auth',component:Auth},

    { 
        path:'home',
        canActivate:[authenticsGuardGuard],
        loadChildren: ()=> import('./home/home.routes').then(x=>x.homeRoutes)
    },
     
    {path:'',redirectTo:'auth',pathMatch:'full'},
    {path:'**',redirectTo:'auth',}
];

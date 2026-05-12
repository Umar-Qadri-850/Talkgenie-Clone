import { Routes } from '@angular/router';
import { Home } from './home';
import { unsavedGuard } from '../guards/unsaved-guard';

export const homeRoutes: Routes = [
    {
        path:'',
        component: Home,
        title:'home',
        children: [

            {
                path: 'agents',
                loadComponent: () =>
                import('../agents/agents').then(c=>c.Agents),
                title:'Agents'
                
            },
            {
                path:'overview',
               loadComponent: () =>
                import('../overview/overview').then(c=>c.Overview),
               title:'Overview'
                
            },
            {
                path:'knoweledge',
               loadComponent: () =>
                import('../knoweledge/knoweledge').then(c=>c.Knoweledge),
               title:'Knowledge'
                
            },
            {
                path:'contact',
               loadComponent: () =>
                import('../contact/contact').then(c=>c.Contact),
               title:'Contact'
                
            },
            {
                path:'phone',
               loadComponent: () =>
                import('../phone/phone').then(c=>c.Phone),
               title:'Phone',
               children:[
                {
                     path:'telephone',
               loadComponent: () =>
                import('../phone/telephone/telephone').then(c=>c.Telephone),
               title:'Phone',
                },
                 {
                     path:'address',
               loadComponent: () =>
                import('../phone/address/address').then(c=>c.Address),
               title:'Phone',
                },
               ]
                
            },
            {
                path:'voice',
               loadComponent: () =>
                import('../voice/voice').then(c=>c.Voice),
               title:'Voice'
                
            },
            {
                path:'custom',
               loadComponent: () =>
                import('../custom/custom').then(c=>c.Custom),
               title:'Custom'
                
            },
            {
                path:'conversition',
               loadComponent: () =>
                import('../conversition/conversition').then(c=>c.Conversition),
               title:'Conversation'
                
            },
                 {
                     path:'form',
                     canDeactivate:[unsavedGuard],
               loadComponent: () =>
                import('../form/form').then(c=>c.Form),
               title:'Form',
                },

            
        ]
    }
];

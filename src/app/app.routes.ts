import { Routes } from '@angular/router';
import { Conferencelist } from './components/conferencelist/conferencelist';
import { Friendslist } from './components/friendslist/friendslist';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './error-page/error-page';
import { Notifications } from './components/notifications/notifications';
import { Inscription } from './components/inscription/inscription';


export const routes: Routes = [
    { path: 'conflist', component: Conferencelist, children: [{path:'inscription/:x',loadComponent: () => import('./components/inscription/inscription').then(m => m.Inscription)},]},
    { path: 'friends', loadComponent: () => import('./components/friendslist/friendslist').then(m => m.Friendslist) },
    { path: 'notifications', component:Notifications },
    { path: 'profil', component: Profile },
    { path: '**', component: ErrorPage }
];

import { Routes } from '@angular/router';
import { Conferencelist } from './components/conferencelist/conferencelist';
import { Friendslist } from './components/friendslist/friendslist';
import { Profile } from './components/profile/profile';
import { ErrorPage } from './error-page/error-page';
import { Notifications } from './components/notifications/notifications';


export const routes: Routes = [
    { path: 'conflist', component: Conferencelist },
    { path: 'friends', component: Friendslist },
    { path: 'notifications', component:Notifications },
    { path: 'profil', component: Profile },
    { path: '**', component: ErrorPage }
];

import { Component, signal } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Friendslist } from './components/friendslist/friendslist';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { Conferencelist } from './components/conferencelist/conferencelist';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Header,
    Footer,
    Friendslist,
    Notifications,
    Profile,
    Conferencelist,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projetA');
}
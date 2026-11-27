import { Component, signal  } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {

  notiflist = signal([
    'Une nouvelle conférence est disponible.',
    'Sami vous a envoyé une invitation.'
  ])
  show=signal(false)

showNotif() {
  this.show.set(!this.show())

}

}
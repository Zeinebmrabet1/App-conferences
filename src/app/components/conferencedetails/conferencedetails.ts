import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-conf-details',
  standalone: true,
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css'
})
export class Conferencedetails {

  conference = input<any>();

  closeDetails = output<string>();

  sendData() {
    this.closeDetails.emit('Retour');
  }
}
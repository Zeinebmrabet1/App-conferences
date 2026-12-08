import { Component, inject } from '@angular/core';
import { Conference } from '../../Models/conference';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ConfS } from '../../services/conf-s';

@Component({
  selector: 'app-conferencelist',
  imports: [
    DatePipe,
    UpperCasePipe,
    NgClass,
    Conferencedetails,
    FormsModule,
    RouterLink,
    RouterOutlet
     
  ],
  templateUrl: './conferencelist.html',
  styleUrl: './conferencelist.css',
})
export class Conferencelist {

  service = inject(ConfS);

  conferences: Conference[] = this.service.listConf;

  today = new Date();
  searchTerm = '';

  register(conf: Conference) {
    if (conf.nbrParticipants < conf.maxParticipants) {
      conf.nbrParticipants++;
    }
  }

  selectedConf: Conference | null = null;

  recupere(c: Conference) {
    this.selectedConf = c;
  }
}
import { Component } from '@angular/core';
import { Conference } from '../../Models/conference';
import { DatePipe,NgClass,UpperCasePipe } from '@angular/common';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-conferencelist',
  imports: [
    DatePipe,
    UpperCasePipe,NgClass,Conferencedetails,
      FormsModule
  ],
  templateUrl: './conferencelist.html',
  styleUrl: './conferencelist.css',
})
export class Conferencelist {

  conferences: Conference[] = [

  {

   id: 1,

   title: 'Angular 21 Conference',

   description: 'Les nouveautés d’Angular 21 : signals, zoneless et contrôle de flux natif.',

   date: new Date(2027, 10, 15),

   place: 'Tunis',

   maxParticipants: 100,

   nbrParticipants: 75,

  },

  {

   id: 2,

   title: 'Signals Workshop',

   description: 'Atelier pratique sur la gestion d’état réactive avec les signals.',

   date: new Date(2027, 10, 30),

   place: 'Ariana',

   maxParticipants: 30,

   nbrParticipants: 24,

  },

  {

   id: 3,

   title: 'Web Conference',

   description: 'Panorama des technologies web modernes.',

   date: new Date(2027, 10, 20),

   place: 'Sousse',

   maxParticipants: 50,

   nbrParticipants: 50,

  },

  {

   // Conférence passée : elle ne doit PAS apparaître (filtre « à venir »)

   id: 4,

   title: 'TypeScript Day',

   description: 'Édition 2025, déjà terminée.',

   date: new Date(2025, 4, 10),

   place: 'Monastir',

   maxParticipants: 80,

   nbrParticipants: 80,

  },

 ];
 today=new Date();
 searchTerm = '';
 showData(message: string) {
    console.log(message);
 }
 register(conf: Conference) {
  if (conf.nbrParticipants < conf.maxParticipants) {
    conf.nbrParticipants++;
  }
}
}

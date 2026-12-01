import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-conf-details',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css'
})
export class Conferencedetails {

  recivedConf = input<Conference | null>(null);

}
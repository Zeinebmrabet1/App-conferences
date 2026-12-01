import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfS } from '../../services/conf-s';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  service=inject(ConfS);
length=this.service.size();
  links=[
    {name:"Accueil"},
    {name:"Profil"},
    {name:"Conférences"},
    {name:"Détail"},
    {name:"Amis"},
    {name:"Notifications"}
  ]

  
}

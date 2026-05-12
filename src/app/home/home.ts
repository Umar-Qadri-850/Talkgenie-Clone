import { Component, NgModule, ViewEncapsulation } from '@angular/core';
import { AuthServ } from '../../authServ';
import { Router, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterOutlet, RouterLinkActive,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  encapsulation: ViewEncapsulation.None
})
export class Home {
  constructor(private authe: AuthServ, private router: Router) {

  }
  collapsed = false;

  toggleSidebar() {
    this.collapsed = !this.collapsed;
  }
  show = false;

  logout() {
    this.authe.logout();//if the persons logout it navigates to login page
    this.router.navigate(['/auth'])
  }
}

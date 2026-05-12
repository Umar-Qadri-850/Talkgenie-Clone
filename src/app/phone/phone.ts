import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-phone',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './phone.html',
  styleUrl: './phone.css',
})
export class Phone {

}

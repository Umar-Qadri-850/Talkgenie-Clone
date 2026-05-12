import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-telephone',
  imports: [CommonModule],
  templateUrl: './telephone.html',
  styleUrl: './telephone.css',
})
export class Telephone {
 isPurchased = true; // default Purchased open

  showPurchased() {
    this.isPurchased = true;
  }

  showImported() {
    this.isPurchased = false;
  }
}

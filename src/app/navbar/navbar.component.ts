import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterLink,RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  
  // Track collapsed state for accessibility on mobile
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Optional: set active route manually for now (no router yet)
  active = 'home';
  setActive(tab: 'home' | 'new' | 'shop' | 'upcoming') {
    this.active = tab;
    // Collapse menu after clicking a link on mobile
    this.isMenuOpen = false;
  }

}

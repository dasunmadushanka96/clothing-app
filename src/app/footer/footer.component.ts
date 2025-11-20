import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule,RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  
 currentYear = new Date().getFullYear();

  // Replace with your real handles/number
  brandProfiles = {
    whatsapp: 'https://wa.me/9477XXXXXXX',
    facebook: 'https://www.facebook.com/HeshDFashions',
    instagram: 'https://www.instagram.com/HeshDFashions',
    linkedin: 'https://www.linkedin.com/company/HeshDFashions',
    email: 'mailto:hello@heshd.example'
  };

  // Optional: newsletter handler (no backend here)
  onSubscribe(emailInput: HTMLInputElement) {
    const email = emailInput.value.trim();
    if (!email) return;
    // You can integrate later; for now just clear and show a friendly note.
    emailInput.value = '';
    alert(`Thanks! We'll keep you posted at ${email}.`);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


type GalleryItem = {
  id: string;
  title: string;
  code: string;
  src: string;
};


@Component({
  selector: 'app-newarrivals',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './newarrivals.component.html',
  styleUrl: './newarrivals.component.css'
})
export class NewarrivalsComponent {

  
 // Animated headline phrases (above the page)
  phrases = [
    'HeshD Gallery — New Arrivals',
    'Crafted in monochrome elegance',
    'First come • First serve',
    'WhatsApp us to tailor your fit'
  ];
  activePhrase = 0;

  // All images use the same source (requested) — update as you add more
  readonly IMG_SRC = 'assests/6.webp'; // NOTE: “assets”, not “assests”

  items: GalleryItem[] = Array.from({ length: 12 }).map((_, i) => ({
    id: `GL-${(i + 1).toString().padStart(2, '0')}`,
    title: `Design ${i + 1}`,
    code: `HD-GL-${(2025).toString()}-${(i + 1).toString().padStart(4, '0')}`,
    src: this.IMG_SRC
  }));

  // Ripple coordinates per item
  hover: Record<string, { x: number; y: number }> = {};

  // Toast state
  toast = { show: false, text: 'Copied!' };
  toastTimer: any;

  constructor() {
    // Cycle headline phrases
    setInterval(() => {
      this.activePhrase = (this.activePhrase + 1) % this.phrases.length;
    }, 2400);
  }

  // Track mouse for ripple center
  onCardMove(e: MouseEvent, id: string) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.hover[id] = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  // Copy unique code
  async copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      this.showToast('Copied!');
    } catch {
      this.showToast('Copy failed');
    }
  }

  showToast(text: string) {
    this.toast.text = text;
    this.toast.show = true;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toast.show = false), 1300);
  }


}

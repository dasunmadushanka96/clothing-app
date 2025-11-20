import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';


type Slide = {
  src: string;
  title: string;
  code: string;     // unique code
};


@Component({
  selector: 'app-upcoming',
  imports: [CommonModule,RouterModule],
  templateUrl: './upcoming.component.html',
  styleUrl: './upcoming.component.css'
})
export class UpcomingComponent {


// Intro phrases above the page
  phrases = [
    'Upcoming designs of HeshD',
    'First come • First serve',
    'Custom fit • Monochrome elegance',
    'WhatsApp us to reserve yours'
  ];
  activePhrase = 0;

  // Replace with your actual upcoming images
  slides: Slide[] = [
    { src: 'assests/6.webp', title: 'Velvet Fold Dress', code: 'HD-UP-0001' },
    { src: 'assests/2.webp', title: 'Satin Curve Top',   code: 'HD-UP-0002' },
    { src: 'assests/3.webp', title: 'Structured Midi',   code: 'HD-UP-0003' },
    { src: 'assests/4.webp', title: 'Leaf Edge Jacket',  code: 'HD-UP-0004' },
    { src: 'assests/5.webp', title: 'A-Line Harmony',    code: 'HD-UP-0005' },
    { src: 'assests/1.webp', title: 'Drape Day Dress',   code: 'HD-UP-0006' }
  ];

  index = 0;
  paused = false;
  intervalId: any;

  // Toast state for “Copied!”
  toast = { show: false, text: 'Copied!' };
  toastTimer: any;

  // Water-drop hover vars for the card
  hover = { x: 0, y: 0 };

  // Replace with your WhatsApp ordering/contact number (E.164 without +)
  whatsapp = 'https://wa.me/9477XXXXXXX';

  ngOnInit(): void {
    this.startHeadlineCycle();
    this.preloadImages();
    this.startAuto();
  }

  ngOnDestroy(): void {
    this.stopAuto();
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  // Headline cycle
  startHeadlineCycle() {
    setInterval(() => {
      this.activePhrase = (this.activePhrase + 1) % this.phrases.length;
    }, 2400);
  }

  // Slideshow auto
  startAuto() {
    this.intervalId = setInterval(() => {
      if (!this.paused) this.next();
    }, 3500);
  }
  stopAuto() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  next() {
    this.index = (this.index + 1) % this.slides.length;
  }
  prev() {
    this.index = (this.index - 1 + this.slides.length) % this.slides.length;
  }

  // Pause/resume on user interaction
  pause() { this.paused = true; }
  resume() { this.paused = false; }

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
    this.toastTimer = setTimeout(() => (this.toast.show = false), 1400);
  }

  // Helpful link builders
  waReserveLink(slide: Slide): string {
    const msg = `Reserve upcoming: ${slide.title} (${slide.code}) - first come first serve`;
    return `${this.whatsapp}?text=${encodeURIComponent(msg)}`;
    // or: '/new-arrivals' if you change route names
  }

  // Water drop hover coordinates
  onCardMove(e: MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.hover.x = e.clientX - rect.left;
    this.hover.y = e.clientY - rect.top;
  }

  // Preload images for smoothness
  preloadImages() {
    this.slides.forEach(s => { const img = new Image(); img.src = s.src; });
  }


}

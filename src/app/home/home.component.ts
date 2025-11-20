import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GomecardsComponent } from '../gomecards/gomecards.component';


type PanelState = {
  currentIndex: number;
  src: string;
  nextSrc?: string;
  animating: boolean;
};


@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule,GomecardsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnDestroy, OnInit {


  /** Replace these with your actual assets */
  readonly images: string[] = [
    'assests/1.webp',
    'assests/4.webp',
    'assests/3.webp',
    'assests/2.webp',
    'assests/2.webp',
    'assests/1.webp',
    'assests/3.webp',
    'assests/5.webp',

  ];

  /** Four window panels */
  panels: PanelState[] = [
    { currentIndex: 0, src: this.images[0], animating: false },
    { currentIndex: 1, src: this.images[1], animating: false },
    { currentIndex: 2, src: this.images[2], animating: false },
    { currentIndex: 3, src: this.images[3], animating: false }
  ];

  /** Control the sequential cycle: 0 -> 1 -> 2 -> 3 -> repeat */
  private activePanel = 0;
  private imageCursor = 4; // next image index to use (we already used first 4)
  private intervalId: any;
  private readonly STEP_MS = 4200;   // time between panel switches
  private readonly ANIM_MS = 700;    // duration of the circular reveal animation

  ngOnInit(): void {
    this.preloadImages(this.images);
    this.startCycle();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  /** Preload to avoid flickering during transitions */
  private preloadImages(urls: string[]) {
    urls.forEach(url => {
      const img = new Image();
      img.src = url;
    });
  }

  private startCycle() {
    // Kick off immediately, then interval
    this.animatePanel(this.activePanel);
    this.intervalId = setInterval(() => {
      this.activePanel = (this.activePanel + 1) % this.panels.length;
      this.animatePanel(this.activePanel);
    }, this.STEP_MS);
  }

  private animatePanel(panelIndex: number) {
    const panel = this.panels[panelIndex];

    // Decide next image sequentially across the 8 sources
    const nextIndex = this.imageCursor % this.images.length;
    const nextSrc = this.images[nextIndex];
    this.imageCursor++;

    // Prepare overlay with next image and start animation
    panel.nextSrc = nextSrc;
    panel.animating = true;

    // After animation ends, swap current image and clean up
    setTimeout(() => {
      panel.currentIndex = nextIndex;
      panel.src = nextSrc;
      panel.nextSrc = undefined;
      panel.animating = false;
    }, this.ANIM_MS);
  }


}

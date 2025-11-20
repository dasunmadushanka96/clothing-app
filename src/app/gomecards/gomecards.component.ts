import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-gomecards',
  imports: [CommonModule,RouterModule],
  templateUrl: './gomecards.component.html',
  styleUrl: './gomecards.component.css'
})
export class GomecardsComponent {

  // Add these to your existing HomeComponent
hover = {
  shop: { x: 0, y: 0, tx: 0, ty: 0 },
  new:  { x: 0, y: 0, tx: 0, ty: 0 }
};

onHover(event: MouseEvent, which: 'shop' | 'new') {
  const el = event.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  // Save mouse position (for ripple center in CSS)
  this.hover[which].x = x;
  this.hover[which].y = y;

  // Parallax translate based on distance from center
  const dx = x - rect.width / 2;
  const dy = y - rect.height / 2;
  const intensity = 0.04; // tune for more/less push
  this.hover[which].tx = dx * intensity;
  this.hover[which].ty = dy * intensity;
}

onLeave(which: 'shop' | 'new') {
  this.hover[which].tx = 0;
  this.hover[which].ty = 0;
}

}

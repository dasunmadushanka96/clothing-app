import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';
type DressType = 'Satin' | 'Velvet' | 'Cotton' | 'Denim';

type Product = {
  id: string;
  code: string;               // unique code (copyable)
  title: string;
  name: string;               // optional alternate name
  color: string;
  dressType: DressType;
  sizes: Size[];
  priceLkr: number;           // price in LKR
  imgFront: string;
  imgBack: string;
  imgSide: string;
  inStock: number;
};


@Component({
  selector: 'app-shop',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css'
})
export class ShopComponent {


  /** --- Animated headline phrases --- */
  phrases = [
    'Be bold with HeshD',
    'Signature lines, effortless style',
    'Define your monochrome moment',
    'Ready-to-wear, made to move'
  ];
  activePhrase = 0;

  /** --- Filters --- */
  sizeOptions: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];
  selectedSizes = new Set<Size>();
  maxPriceLkr = 12000;           // slider selectable
  searchText = '';

  /** --- Currency: approx conversion (adjust as needed) --- */
  readonly USD_PER_LKR = 1 / 300; // ~ $1 = LKR 300

  /** --- Sample data (12 items to fit 3x4) --- */
  products: Product[] = [
    {
      id: 'top-001',
      code: 'HD-2025-0001',
      title: 'Minimal Pleat Blouse',
      name: 'Pleat Blouse',
      color: 'Navy Blue',
      dressType: 'Satin',
      sizes: ['S', 'M', 'L'],
      priceLkr: 6900,
      imgFront: 'assests/5.webp',
      imgBack: 'assests/2.webp',
      imgSide: 'assests/3.webp',
      inStock: 1
    },
    {
      id: 'jacket-002',
      code: 'HD-2025-0002',
      title: 'Leaf Edge Jacket',
      name: 'Leaf Jacket',
      color: 'Black/White',
      dressType: 'Velvet',
      sizes: ['M', 'L', 'XL'],
      priceLkr: 11800,
      imgFront: 'assests/1.webp',
      imgBack: 'assests/2.webp',
      imgSide: 'assests/3.webp',
      inStock: 3
    },
    {
      id: 'top-003',
      code: 'HD-2025-0003',
      title: 'Soft Drape Top',
      name: 'Drape Top',
      color: 'Black',
      dressType: 'Satin',
      sizes: ['S', 'M'],
      priceLkr: 5400,
      imgFront: 'assests/1.webp',
      imgBack: 'assests/2.webp',
      imgSide: 'assests/3.webp',
      inStock: 2
    },
    {
      id: 'shirt-004',
      code: 'HD-2025-0004',
      title: 'Monochrome Paisley Shirt',
      name: 'Paisley Shirt',
      color: 'Black/White',
      dressType: 'Cotton',
      sizes: ['M', 'L', 'XL', 'XXL'],
      priceLkr: 7500,
      imgFront: 'assests/1.webp',
      imgBack: 'assests/2.webp',
      imgSide: 'assests/3.webp',
      inStock: 4
    },
    // --- add 8 more items to make total 12 ---
    { id: 'skirt-005', code: 'HD-2025-0005', title: 'Structured Midi Skirt', name: 'Midi Skirt', color: 'Charcoal', dressType: 'Satin', sizes: ['S', 'M', 'L'], priceLkr: 6200, imgFront: 'assests/5.webp', imgBack: 'assests/2.webp', imgSide: 'assests/3.webp', inStock: 2 },
    { id: 'pant-006', code: 'HD-2025-0006', title: 'Tailored Tapered Pants', name: 'Tapered Pants', color: 'Black', dressType: 'Cotton', sizes: ['M', 'L', 'XL'], priceLkr: 8200, imgFront: 'assests/4.webp', imgBack: 'assests/2.webp', imgSide: 'assests/3.webp', inStock: 1 },
    { id: 'dress-007', code: 'HD-2025-0007', title: 'Velvet Wrap Dress', name: 'Wrap Dress', color: 'Navy Blue', dressType: 'Velvet', sizes: ['S', 'M', 'L'], priceLkr: 9800, imgFront: 'assests/6.webp', imgBack: 'assests/2.webp', imgSide: 'assests/3.webp', inStock: 5 },
    { id: 'top-008', code: 'HD-2025-0008', title: 'Silk-Feel Shell Top', name: 'Shell Top', color: 'Ivory', dressType: 'Satin', sizes: ['S', 'M'], priceLkr: 5600, imgFront: 'assests/5.webp', imgBack: 'assets/shop/top-008-back.webp', imgSide: 'assets/shop/top-008-side.webp', inStock: 3 },
    { id: 'shirt-009', code: 'HD-2025-0009', title: 'Crisp Button Shirt', name: 'Button Shirt', color: 'White', dressType: 'Cotton', sizes: ['M', 'L', 'XL'], priceLkr: 6800, imgFront: 'assests/4.webp', imgBack: 'assets/shop/shirt-009-back.webp', imgSide: 'assets/shop/shirt-009-side.webp', inStock: 6 },
    { id: 'jacket-010', code: 'HD-2025-0010', title: 'Structured Blazer', name: 'Blazer', color: 'Black', dressType: 'Velvet', sizes: ['L', 'XL', 'XXL'], priceLkr: 13200, imgFront: 'assests/3.webp', imgBack: 'assets/shop/jacket-010-back.webp', imgSide: 'assets/shop/jacket-010-side.webp', inStock: 1 },
    { id: 'skirt-011', code: 'HD-2025-0011', title: 'Pleated Mini Skirt', name: 'Mini Skirt', color: 'Black', dressType: 'Satin', sizes: ['S', 'M'], priceLkr: 5200, imgFront: 'assests/6.webp', imgBack: 'assets/shop/skirt-011-back.webp', imgSide: 'assets/shop/skirt-011-side.webp', inStock: 2 },
    { id: 'dress-012', code: 'HD-2025-0012', title: 'A-Line Day Dress', name: 'Day Dress', color: 'Black/White', dressType: 'Cotton', sizes: ['S', 'M', 'L'], priceLkr: 8400, imgFront: 'assests/5.webp', imgBack: 'assets/shop/dress-012-back.webp', imgSide: 'assets/shop/dress-012-side.webp', inStock: 4 },
  ];

  /** --- Modal --- */
  modalOpen = false;
  view: 'front' | 'back' | 'side' = 'front';
  zoom = 1;
  zoomOrigin = { x: 50, y: 50 }; // percentage for transform-origin
  selected?: Product;

  /** --- Social/Profile links (replace with your brand handles) --- */
  brandProfiles = {
    facebook: 'https://www.facebook.com/HeshDFashions',     // TODO: replace
    instagram: 'https://www.instagram.com/HeshDFashions',   // TODO: replace
    linkedin: 'https://www.linkedin.com/company/HeshDFashions', // TODO: replace
    whatsappOrder: 'https://wa.me/9477XXXXXXX'              // TODO: replace phone (E.164)
  };

  /** --- Headline animation rotation --- */
  constructor() {
    setInterval(() => {
      this.activePhrase = (this.activePhrase + 1) % this.phrases.length;
    }, 2800);
  }

  /** --- Filtering logic --- */
  get filtered(): Product[] {
    const text = this.searchText.trim().toLowerCase();
    return this.products.filter(p => {
      const matchSize = this.selectedSizes.size
        ? p.sizes.some(s => this.selectedSizes.has(s))
        : true;

      const matchPrice = p.priceLkr <= this.maxPriceLkr;

      const fields = [
        p.title, p.name, p.color, p.dressType, ...p.sizes
      ].join(' ').toLowerCase();

      const matchText = text
        ? fields.includes(text)
        : true;

      return matchSize && matchPrice && matchText;
    }).slice(0, 12); // default 3x4
  }

  /** --- UI handlers --- */
  toggleSize(s: Size) {
    if (this.selectedSizes.has(s)) this.selectedSizes.delete(s);
    else this.selectedSizes.add(s);
  }

  usd(amountLkr: number): string {
    const usd = amountLkr * this.USD_PER_LKR;
    return `$${usd.toFixed(2)}`;
  }

  /** --- Modal control --- */
  openModal(p: Product) {
    this.selected = p;
    this.view = 'front';
    this.zoom = 1;
    this.modalOpen = true;
  }
  closeModal() {
    this.modalOpen = false;
    this.selected = undefined;
    this.zoom = 1;
  }
  setView(v: 'front' | 'back' | 'side') {
    this.view = v;
    this.zoom = 1;
  }

  /** Zoom by wheel; transform-origin follows cursor */
  onZoom(event: WheelEvent) {
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.15 : 0.15;
    this.zoom = Math.min(3, Math.max(1, this.zoom + delta));
  }
  onImageMove(event: MouseEvent) {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    this.zoomOrigin = { x, y };
  }

  /** Copy code to clipboard */
  async copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      alert('Product code copied! Share via WhatsApp to order (COD available).');
    } catch {
      console.warn('Clipboard failed');
    }
  }

  /** Share: prefer Web Share API, fallback to links */
  shareProduct(p: Product) {
    const url = window.location.href; // Or your product URL
    const text = `Check out ${p.title} (${p.code}) at HeshD Fashions.`;
    // Web Share API
    // @ts-ignore
    if (navigator.share) {
      // @ts-ignore
      navigator.share({ title: p.title, text, url });
    } else {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    }
  }


  /** Build WhatsApp order link with encoded message */
  waOrderLink(p: Product): string {
    const msg = `Order ${p.title} (${p.code}) - COD`;
    const encoded = encodeURIComponent(msg);
    return `${this.brandProfiles.whatsappOrder}?text=${encoded}`;
  }



}

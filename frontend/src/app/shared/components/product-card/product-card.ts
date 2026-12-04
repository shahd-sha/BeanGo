import { Component, ElementRef, OnInit, inject, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartItem, Product, toCartItem } from '@core';
import { TndPipe } from '../../pipes/tnd.pipe';

type Size = 'small' | 'medium' | 'large';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, TndPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard implements OnInit {
  /** Shared by every card, so only one card is active at a time. */
  private static readonly activeEl = signal<HTMLElement | null>(null);

  /** While true (after an arrow click) hover is ignored until the mouse really moves. */
  private static hoverLocked = false;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly product = input.required<Product>();
  readonly variant = input<'drinks' | 'bakeries' | 'ice-cream'>('bakeries');
  readonly added = output<CartItem>();
  readonly size = signal<Size | null>(null);

  readonly sizes = [
    { key: 'small', label: 'Small', icon: '/assets/images/small.png' },
    { key: 'medium', label: 'Medium', icon: '/assets/images/medium.png' },
    { key: 'large', label: 'Large', icon: '/assets/images/large.png' },
  ] as const;

  ngOnInit(): void {
    // Drinks start on the medium cup.
    if (this.variant() === 'drinks') {
      this.size.set('medium');
    }
  }

  price(): number {
    const base = Number(this.product().prix) || 0;
    const size = this.size();
    if (this.variant() !== 'drinks' || !size) {
      return base;
    }
    if (size === 'medium') return base + 1;
    if (size === 'large') return base + 2;
    return base;
  }

  toggleSize(next: Size): void {
    this.size.update((current) => (current === next ? null : next));
  }

  addToCart(): void {
    this.added.emit(toCartItem(this.product(), this.size() ?? undefined, this.price()));
  }

  isActive(): boolean {
    return ProductCard.activeEl() === this.host.nativeElement;
  }

  activate(): void {
    if (ProductCard.hoverLocked) return;
    ProductCard.activeEl.set(this.host.nativeElement);
  }

  deactivate(): void {
    if (ProductCard.hoverLocked) return;
    if (this.isActive()) ProductCard.activeEl.set(null);
  }

  /** A real mouse movement ends the lock; scrolling under a still cursor does not. */
  onMouseMove(event: MouseEvent): void {
    if (ProductCard.hoverLocked && (event.movementX || event.movementY)) {
      ProductCard.hoverLocked = false;
      this.activate();
    }
  }

  /** Click / tap on the card itself. */
  select(): void {
    ProductCard.hoverLocked = false;
    this.activate();
  }

  /** Makes the neighbouring card the active one and scrolls it to the centre. */
  goTo(direction: 'prev' | 'next'): void {
    const el = this.host.nativeElement;
    const target = direction === 'prev' ? el.previousElementSibling : el.nextElementSibling;
    if (!target) return;
    ProductCard.hoverLocked = true;
    ProductCard.activeEl.set(target as HTMLElement);
    target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}
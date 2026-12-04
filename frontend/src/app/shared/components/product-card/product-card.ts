import { Component, input, output, signal } from '@angular/core';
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
export class ProductCard {
  readonly product = input.required<Product>();
  readonly variant = input<'drinks' | 'bakeries' | 'ice-cream'>('bakeries');
  readonly added = output<CartItem>();
  readonly size = signal<Size | null>(null);

  readonly sizes = [
    { key: 'small', label: 'Small', icon: '/assets/images/small.png' },
    { key: 'medium', label: 'Medium', icon: '/assets/images/medium.png' },
    { key: 'large', label: 'Large', icon: '/assets/images/large.png' },
  ] as const;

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
}
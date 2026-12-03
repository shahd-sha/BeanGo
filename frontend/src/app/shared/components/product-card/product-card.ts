import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartItem, Product, toCartItem } from '@core';
import { TndPipe } from '../../pipes/tnd.pipe';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, TndPipe],
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly variant = input<'drinks' | 'bakeries' | 'ice-cream'>('bakeries');
  readonly added = output<CartItem>();
  readonly selected = signal(false);
  readonly size = signal<'small' | 'medium' | 'large' | null>(null);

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

  toggleSize(next: 'small' | 'medium' | 'large'): void {
    this.size.update((current) => (current === next ? null : next));
  }

  addToCart(): void {
    this.added.emit(toCartItem(this.product(), this.size() ?? undefined, this.price()));
  }
}

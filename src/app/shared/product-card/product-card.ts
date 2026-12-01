import { Component, inject, input, signal } from '@angular/core';
import { toCartItem } from '../../core/models/cart-item';
import { Product } from '../../core/models/product';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  private readonly cart = inject(CartService);

  readonly product = input.required<Product>();
  readonly variant = input<'drinks' | 'bakeries' | 'ice-cream'>('bakeries');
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

  formattedPrice(): string {
    const value = this.price();
    return Number.isInteger(value) ? `${value}` : value.toFixed(2);
  }

  toggleSize(next: 'small' | 'medium' | 'large'): void {
    this.size.update((current) => (current === next ? null : next));
  }

  addToCart(): void {
    this.cart.add(toCartItem(this.product(), this.size() ?? undefined, this.price()));
  }
}

//partage le panier
import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {
  //signal() : crée un état réactif.
  readonly items = signal<CartItem[]>([]); //Stocke les articles du panier
  readonly isOpen = signal(false); //Indique si le panier est ouvert
  readonly instructions = signal('');//Stocke les instructions du client
  readonly points = signal(10); //Stocke les points

  readonly total = computed(() => //Calcule le prix total
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  readonly count = computed(() => //Calcule le nombre total d'articles
    this.items().reduce((sum, item) => sum + item.quantity, 0),
  );

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  add(item: CartItem): void {
    this.items.update((items) => {
      const existing = items.find((entry) => entry.id === item.id);
      if (!existing) {
        return [...items, { ...item }];
      }
      return items.map((entry) =>
        entry.id === item.id ? { ...entry, quantity: entry.quantity + item.quantity } : entry,
      );
    });
    this.open();
  }

  updateQuantity(id: string, change: number): void {
    this.items.update((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  remove(id: string): void {
    this.items.update((items) => items.filter((item) => item.id !== id));
  }

  clear(): void {
    this.items.set([]);
    this.instructions.set('');
  }
}

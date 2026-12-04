import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService, CartService, OrderService } from '@core';
import { TndPipe } from '@shared/pipes/tnd.pipe';

@Component({
  selector: 'app-cart-drawer',
  imports: [FormsModule, RouterLink, TndPipe],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
  encapsulation: ViewEncapsulation.None,
})
export class CartDrawer {
  readonly cart = inject(CartService);
  private readonly orders = inject(OrderService);
  readonly auth = inject(AuthService);
  
  readonly guestName = signal<string>('');

  async placeOrder(): Promise<void> {
    const items = this.cart.items();
    if (!items.length) {
      return;
    }

    // Vérifier si l'utilisateur non authentifié a saisi un nom
    if (!this.auth.user() && !this.guestName().trim()) {
      alert('Please enter your name before placing the order.');
      return;
    }

    try {
      await this.orders.create({
        customer: this.auth.user()?.fullName || this.guestName().trim() || 'Guest',
        description: this.cart.instructions(),
        fulfillment: 'On Site',
        items: items.map((item) => ({
          productId: /^[0-9a-f-]{36}$/i.test(item.productId) ? item.productId : undefined,
          name: item.name,
          size: item.size,
          unitPrice: item.price,
          quantity: item.quantity,
        })),
      });
      alert('Your BeanGo order is on its way!');
      this.cart.clear();
      this.guestName.set(''); // Réinitialiser le nom
      this.cart.close();
    } catch {
      alert('The order could not be sent. Check that the API is running.');
    }
  }
}

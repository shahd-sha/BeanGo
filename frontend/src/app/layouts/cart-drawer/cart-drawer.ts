import { Component, ViewEncapsulation, inject } from '@angular/core';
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
  private readonly auth = inject(AuthService);

  async placeOrder(): Promise<void> {
    const items = this.cart.items();
    if (!items.length) {
      return;
    }
    try {
      await this.orders.create({
        customer: this.auth.user()?.fullName,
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
      this.cart.close();
    } catch {
      alert('The order could not be sent. Check that the API is running.');
    }
  }
}

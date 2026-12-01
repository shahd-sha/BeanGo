import { Component, ViewEncapsulation, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [FormsModule, RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrl: '../../../styles/cart.css',
  encapsulation: ViewEncapsulation.None,
})
export class CartDrawer {
  readonly cart = inject(CartService);

  placeOrder(): void {
    if (!this.cart.items().length) {
      return;
    }
    alert('Your BeanGo order is on its way!');
    this.cart.clear();
    this.cart.close();
  }
}

import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';

interface KitchenOrder {
  product: string;
  number: number;
  status: OrderStatus;
  items: number;
  customer: string;
  description: string;
  fulfillment: 'On Site' | 'Delivery';
}

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.html',
  styleUrl: '../../../styles/admin-orders.css',
  encapsulation: ViewEncapsulation.None,
})
export class AdminOrdersPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly statuses: { value: OrderStatus; text: string; color: string }[] = [
    { value: 'new', text: 'New order', color: '#DBEAFE' },
    { value: 'preparing', text: 'Preparing', color: '#FEF3C7' },
    { value: 'ready', text: 'Ready', color: '#D1FAE5' },
    { value: 'delivered', text: 'Delivered', color: '#FCE7F3' },
  ];

  readonly orders = signal<KitchenOrder[]>([
    { product: 'Caramel Coffee', number: 3001, status: 'new', items: 1, customer: 'Ines Bouguerra', description: 'Hot, medium size, with whipped cream', fulfillment: 'Delivery' },
    { product: 'Strawberry Smoothie', number: 3002, status: 'new', items: 2, customer: 'Mehdi Gharbi', description: 'Cold, large size, with protein boost', fulfillment: 'On Site' },
    { product: 'Vanilla Ice Cream', number: 3003, status: 'new', items: 3, customer: 'Sana Kacem', description: 'Small cups, with chocolate chips', fulfillment: 'Delivery' },
    { product: 'Chocolate Donuts', number: 3004, status: 'new', items: 4, customer: 'Walid Mbarek', description: 'Glazed, extra sprinkles, standard size', fulfillment: 'On Site' },
    { product: 'Mocha Frappe', number: 3005, status: 'new', items: 1, customer: 'Nour Mejri', description: 'Cold, large, with caramel drizzle', fulfillment: 'Delivery' },
    { product: 'Maple Donuts', number: 3006, status: 'new', items: 2, customer: 'Firas Ayadi', description: 'Standard, with nuts and icing sugar', fulfillment: 'On Site' },
    { product: 'Espresso', number: 3007, status: 'new', items: 1, customer: 'Karim Hammami', description: 'Hot, small, double shot', fulfillment: 'On Site' },
    { product: 'Mango Smoothie', number: 3008, status: 'new', items: 2, customer: 'Rim Frikha', description: 'Cold, large, with chia seeds', fulfillment: 'Delivery' },
    { product: 'Chocolate Ice Cream', number: 3009, status: 'new', items: 3, customer: 'Adem Baccar', description: 'Medium cones, with crushed almonds', fulfillment: 'On Site' },
    { product: 'Cappuccino', number: 3010, status: 'new', items: 1, customer: 'Marwa Sliti', description: 'Hot, medium, with cinnamon sprinkle', fulfillment: 'Delivery' },
    { product: 'Glazed Donuts', number: 3011, status: 'new', items: 4, customer: 'Oussama Jaziri', description: 'Standard size, with chocolate topping', fulfillment: 'On Site' },
    { product: 'Latte', number: 3012, status: 'new', items: 2, customer: 'Saida Ben Amor', description: 'Hot, large, with oat milk', fulfillment: 'Delivery' },
  ]);

  statusColor(status: OrderStatus): string {
    return this.statuses.find((item) => item.value === status)?.color ?? '#DBEAFE';
  }

  updateStatus(number: number, status: string): void {
    this.orders.update((orders) =>
      orders.map((order) =>
        order.number === number ? { ...order, status: status as OrderStatus } : order,
      ),
    );
  }

  async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigateByUrl('/');
  }
}

import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, KitchenOrder, OrderService, OrderStatus } from '@core';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
  encapsulation: ViewEncapsulation.None,
})
export class AdminOrdersPage implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly ordersApi = inject(OrderService);
  private readonly router = inject(Router);

  readonly loadError = signal<string | null>(null);

  readonly statuses: { value: OrderStatus; text: string; color: string }[] = [
    { value: 'new', text: 'New order', color: '#DBEAFE' },
    { value: 'preparing', text: 'Preparing', color: '#FEF3C7' },
    { value: 'ready', text: 'Ready', color: '#D1FAE5' },
    { value: 'delivered', text: 'Delivered', color: '#FCE7F3' },
  ];

  readonly orders = signal<KitchenOrder[]>([]);

  async ngOnInit(): Promise<void> {
    try {
      this.orders.set(await this.ordersApi.list());
    } catch {
      this.loadError.set('Les commandes n’ont pas pu être chargées. Vérifiez que l’API est démarrée.');
    }
  }

  statusColor(status: OrderStatus): string {
    return this.statuses.find((item) => item.value === status)?.color ?? '#DBEAFE';
  }

  async updateStatus(id: string, status: string): Promise<void> {
    const next = status as OrderStatus;
    const previous = this.orders();
    this.orders.update((orders) =>
      orders.map((order) => (order.id === id ? { ...order, status: next } : order)),
    );
    try {
      await this.ordersApi.updateStatus(id, next);
    } catch {
      this.orders.set(previous);
      this.loadError.set('Le statut n’a pas pu être enregistré.');
    }
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }

  goToProducts(): void {
    void this.router.navigateByUrl('/admin/products');
  }
}

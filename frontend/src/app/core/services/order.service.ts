import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '@env';

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';
export type Fulfillment = 'On Site' | 'Delivery';

export interface KitchenOrder {
  id: string;
  product: string;
  number: number;
  status: OrderStatus;
  items: number;
  customer: string;
  description: string;
  fulfillment: Fulfillment;
}

export interface CreateOrderItem {
  productId?: string;
  name: string;
  size?: string;
  unitPrice: number;
  quantity: number;
}

export interface CreateOrder {
  customer?: string;
  description?: string;
  fulfillment: Fulfillment;
  items: CreateOrderItem[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);

  list(): Promise<KitchenOrder[]> {
    return firstValueFrom(this.http.get<KitchenOrder[]>(`${environment.apiUrl}/orders`));
  }

  create(order: CreateOrder): Promise<KitchenOrder> {
    return firstValueFrom(this.http.post<KitchenOrder>(`${environment.apiUrl}/orders`, order));
  }

  updateStatus(id: string, status: OrderStatus): Promise<KitchenOrder> {
    return firstValueFrom(this.http.patch<KitchenOrder>(`${environment.apiUrl}/orders/${id}`, { status }));
  }
}

import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthToken } from '../common/jwt-auth.guard';
import { CreateOrderDto, UpdateOrderDto } from './order.dto';
import { OrderItem } from './order-item.entity';
import { Order } from './order.entity';

export interface OrderView {
  id: string;
  number: number;
  status: Order['status'];
  product: string;
  items: number;
  customer: string;
  description: string;
  fulfillment: Order['fulfillment'];
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    @InjectRepository(OrderItem) private readonly items: Repository<OrderItem>,
  ) {}

  async findAll(): Promise<OrderView[]> {
    const rows = await this.orders.find({ order: { number: 'ASC' } });
    return rows.map((row) => this.toView(row));
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orders.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException('Commande introuvable.');
    }
    return order;
  }

  async create(dto: CreateOrderDto, user?: AuthToken): Promise<OrderView> {
    if (!dto.items.length) {
      throw new BadRequestException('La commande ne contient aucun article.');
    }
    const raw = await this.orders
      .createQueryBuilder('order')
      .select('MAX(order.number)', 'max')
      .getRawOne<{ max: string | null }>();
    const order = this.orders.create({
      number: Number(raw?.max ?? 3000) + 1,
      status: 'new',
      customer: dto.customer?.trim() || user?.fullName || 'Guest',
      description: dto.description?.trim() ?? '',
      fulfillment: dto.fulfillment,
      userId: user?.sub ?? null,
      items: dto.items.map((item) =>
        this.items.create({
          productId: item.productId ?? null,
          productName: item.name,
          size: item.size ?? null,
          unitPrice: item.unitPrice.toFixed(2),
          quantity: item.quantity,
        }),
      ),
    });
    return this.toView(await this.orders.save(order));
  }

  async update(id: string, dto: UpdateOrderDto): Promise<OrderView> {
    const order = await this.findOne(id);
    order.status = dto.status;
    return this.toView(await this.orders.save(order));
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.orders.remove(order);
  }

  private toView(order: Order): OrderView {
    const lines = order.items ?? [];
    return {
      id: order.id,
      number: order.number,
      status: order.status,
      product: lines[0]?.productName ?? 'Order',
      items: lines.reduce((sum, line) => sum + line.quantity, 0),
      customer: order.customer,
      description: order.description,
      fulfillment: order.fulfillment,
    };
  }
}

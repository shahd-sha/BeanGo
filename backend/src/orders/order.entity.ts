import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { OrderItem } from './order-item.entity';

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';
export type Fulfillment = 'On Site' | 'Delivery';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  number!: number;

  @Column({ default: 'new' })
  status!: OrderStatus;

  @Column()
  customer!: string;

  @Column({ default: '' })
  description!: string;

  @Column()
  fulfillment!: Fulfillment;

  @Column({ type: 'uuid', nullable: true })
  userId!: string | null;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true, eager: true })
  items!: OrderItem[];
}

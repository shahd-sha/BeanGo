import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { OrderItem } from '../orders/order-item.entity';
import { Order } from '../orders/order.entity';
import { Product } from '../products/product.entity';
import { User } from '../users/user.entity';
import { CATEGORIES, DEMO_ORDERS, PRODUCTS } from './catalog.data';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly config: ConfigService,
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Category) private readonly categories: Repository<Category>,
    @InjectRepository(Product) private readonly products: Repository<Product>,
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    @InjectRepository(OrderItem) private readonly orderItems: Repository<OrderItem>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedAdmin();
    if ((await this.products.count()) > 0) {
      return;
    }

    const savedCategories = new Map<string, Category>();
    for (const entry of CATEGORIES) {
      const category = await this.categories.save(this.categories.create(entry));
      savedCategories.set(entry.slug, category);
    }

    for (const [slug, items] of Object.entries(PRODUCTS)) {
      const category = savedCategories.get(slug);
      if (!category) {
        continue;
      }
      await this.products.save(
        items.map((item) =>
          this.products.create({
            name: item.name,
            description: item.description,
            image: item.image,
            price: item.prix.toFixed(2),
            category,
          }),
        ),
      );
    }

    for (const demo of DEMO_ORDERS) {
      const order = this.orders.create({
        number: demo.number,
        status: 'new',
        customer: demo.customer,
        description: demo.description,
        fulfillment: demo.fulfillment,
        userId: null,
        items: [
          this.orderItems.create({
            productId: null,
            productName: demo.product,
            size: null,
            unitPrice: '0.00',
            quantity: demo.items,
          }),
        ],
      });
      await this.orders.save(order);
    }

    this.logger.log('Catalogue et commandes de démonstration chargés.');
  }

  private async seedAdmin(): Promise<void> {
    const email = this.config.get<string>('ADMIN_EMAIL', 'beango@gmail.com').toLowerCase();
    const existing = await this.users.findOne({ where: { email } });
    if (existing) {
      return;
    }
    const password = this.config.get<string>('ADMIN_PASSWORD', 'beango');
    await this.users.save(
      this.users.create({
        fullName: 'BeanGo Admin',
        email,
        phone: '',
        passwordHash: await bcrypt.hash(password, 10),
        role: 'admin',
      }),
    );
    this.logger.log(`Administrateur créé : ${email}`);
  }
}
